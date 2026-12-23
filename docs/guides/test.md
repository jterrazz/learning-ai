# Test

Prove your change in seconds, with no key and no bill: the tests never call a model.

## Run the tests

```sh
make test
```

## One example

The model says a transaction is `GROCERIES`. Does the right transaction get it?

The test does not need a model for that question. It gives `GetAccountsUseCase` a false
agent that always answers `GROCERIES`, and checks where the category lands. The same answer
each time, so a failure is always yours. It is in
`src/application/use-cases/accounts/__tests__/get-accounts.use-case.test.ts`.

This works because the use case asks a port, and does not know who answers.

## What is proved

| Tested                                                        | Not tested                                |
| ------------------------------------------------------------- | ----------------------------------------- |
| The accounts, the currency filter, where each category lands  | Whether the model chooses well            |
| The settings, and that a missing key or a bad port is refused | The prompts, the server and its addresses |

To judge a prompt, run the service with a key and read the answers. A model can answer the
same question in two ways, so one good answer proves little.

## Add yours

Put the test in a `__tests__/` folder beside the code it tests. The `test` environment has
its own settings, in `config/test.yml`, with a key that opens nothing.

## Next

- [Develop](develop.md) has the other checks.
- [Architecture](../concepts/architecture.md) shows the ports you can replace in a test.
