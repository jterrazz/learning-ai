import type { LoggerPort } from '@jterrazz/telemetry';
import { generateText, Output } from 'ai';
import type { LanguageModel } from 'ai';
import { z } from 'zod';

import type { TransactionCategorizerAgentPort } from '../../../../application/ports/outbound/agents/transaction-categorizer.agent.js';
import { TransactionCategory } from '../../../../domain/transaction.entity.js';
import type { Transaction } from '../../../../domain/transaction.entity.js';
import { buildPrompt, buildSystemPrompt } from './transaction-categorizer.prompt.js';

export class TransactionCategorizerAgentAdapter implements TransactionCategorizerAgentPort {
    static readonly SCHEMA = z.object({
        categories: z.record(z.string(), z.enum(TransactionCategory)),
    });

    readonly name = 'TransactionCategorizerAgent';

    constructor(
        private readonly model: LanguageModel,
        private readonly logger: LoggerPort,
    ) {}

    async run(transactions: Transaction[]): Promise<Record<string, TransactionCategory>> {
        if (transactions.length === 0) {
            return {};
        }

        this.logger.info(`Categorizing ${transactions.length} transactions`);

        const result = await generateText({
            model: this.model,
            output: Output.object({ schema: TransactionCategorizerAgentAdapter.SCHEMA }),
            prompt: buildPrompt({
                transactionsJson:
                    TransactionCategorizerAgentAdapter.buildTransactionsJson(transactions),
            }),
            system: buildSystemPrompt(),
        });

        return result.output.categories;
    }

    // Data prep only — map to flat records, JSON.stringify. No prose.
    private static buildTransactionsJson(transactions: Transaction[]): string {
        return JSON.stringify(
            transactions.map((t) => ({
                amount: t.amount,
                currency: t.currency,
                description: t.description,
                id: t.id,
            })),
        );
    }
}
