import { serve } from '@hono/node-server';
import type { LoggerPort } from '@jterrazz/telemetry';
import { Hono } from 'hono';

import type {
    ServerConfiguration,
    ServerPort,
} from '../../../application/ports/inbound/server.port.js';
import type { AccountRepositoryPort } from '../../../application/ports/outbound/persistence/account-repository.port.js';
import { createAccountsRouter } from './accounts/accounts.routes.js';
import type { GetAccountsController } from './accounts/get-accounts.controller.js';
import { createHealthCheckRouter } from './health/health.routes.js';

export class HonoServerAdapter implements ServerPort {
    private readonly app: Hono;
    private server: null | ReturnType<typeof serve> = null;

    constructor(
        private readonly logger: LoggerPort,
        private readonly getAccountsController: GetAccountsController,
        private readonly accountsRepository: AccountRepositoryPort,
    ) {
        this.app = new Hono();
        this.registerRoutes();
    }

    async request(
        path: string,
        options?: { body?: object | string; headers?: Record<string, string>; method?: string },
    ): Promise<Response> {
        const init: RequestInit = {
            ...(options?.body ? { body: JSON.stringify(options.body) } : {}),
            ...(options?.headers === undefined ? {} : { headers: options.headers }),
            ...(options?.method === undefined ? {} : { method: options.method }),
        };
        return await this.app.request(path, init);
    }

    async start(config: ServerConfiguration): Promise<void> {
        return await new Promise((resolve) => {
            this.logger.debug('Starting server', { host: config.host, port: config.port });

            this.server = serve(this.app, (info) => {
                this.logger.debug('Server listening', { host: config.host, port: info.port });
                resolve();
            });
        });
    }

    async stop(): Promise<void> {
        if (!this.server) {
            return;
        }

        this.logger.info('Stopping server');
        await this.server.close();
        this.server = null;
        this.logger.info('Server stopped');
    }

    private registerRoutes(): void {
        this.app.route('/', createHealthCheckRouter(this.accountsRepository));
        this.app.route('/accounts', createAccountsRouter(this.getAccountsController));
    }
}
