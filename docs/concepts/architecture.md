# The model is one supplier among others

A database gives this service its accounts. A model gives it categories. The code treats
both the same way, so you can change or fake either without touching the rest.

## Follow one request

You call `GET /accounts?currency=eur`.

```text
GET /accounts?currency=eur
          │
          ▼
the use case   get-accounts
   │  1. the accounts in EUR
   │  2. their transactions
   │  3. one call to the model
   ▼
"Coffee", -20 EUR  ──▶  COFFEE
          │
          ▼
        JSON
```

1. **The server reads the address.** Hono receives it, and `eur` becomes `EUR`.
2. **The use case collects.** `GetAccountsUseCase` asks for the accounts, then for the
   transactions of each.
3. **The model sorts.** Every transaction goes in a single call. With no transaction,
   there is no call and nothing to pay.
4. **The use case puts the categories back.** A transaction the model forgot stays without
   one.

## What the model is told, and what it is not

It receives an amount, a currency, a description and an identifier. It does not receive the
account number or the date: it can sort a coffee without them, and what is not sent cannot
leak.

It must answer in one shape, checked with Zod:

```json
{ "categories": { "3e63fcd0-19bb-4cfd-bb5c-5a6e4f7bf76a": "COFFEE" } }
```

A category outside `GROCERIES`, `SALARY`, `COFFEE` and `OTHER` makes the call fail. The
prompt asks for this shape, and the schema enforces it. A prompt alone is a wish.

## An agent is a task with a name

This code calls "agent" one task given to a model. Each has three parts, kept apart
because they change for different reasons:

| Part        | Says                                        | Where                                    |
| ----------- | ------------------------------------------- | ---------------------------------------- |
| The port    | What the service needs, with no word on AI  | `src/application/ports/outbound/agents/` |
| The prompt  | What the model is asked                     | `*.prompt.ts`, beside the adapter        |
| The adapter | How the call is made and its answer checked | `src/infrastructure/outbound/agents/`    |

The model's name is in none of them. It is in `config/default.yml`, so trying another one
changes a line of settings and no code.

There are two agents. `transaction-categorizer` serves `/accounts`. `example` writes the
definition of a word: it is wired and ready to read, but no address calls it yet.

## Where everything is

| Folder                | Holds                                                               |
| --------------------- | ------------------------------------------------------------------- |
| `src/domain/`         | An account, a transaction and the four categories                   |
| `src/application/`    | The use case, and the ports it needs                                |
| `src/infrastructure/` | The server, the settings, the agents and the stores in memory       |
| `src/di/`             | `container.ts`, the only place that says which adapter fills a port |
| `src/index.ts`        | The start: read the settings, open the server                       |

The model comes from
[`@jterrazz/intelligence`](https://github.com/jterrazz/package-intelligence), and the call
is the ordinary `generateText` of the [AI SDK](https://ai-sdk.dev).

## Where it stops

The accounts live in memory and are invented. Nothing you do is saved, and there is no
sign-in. This is a place to learn, not a bank.

## Next

- [Add an agent](../guides/add-an-agent.md) builds the three parts yourself.
- [Test](../guides/test.md) shows what this separation buys.
