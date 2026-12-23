# Add an agent

Give the model a new task, such as guessing a merchant's name from a description. You will
write three small files and connect them.

The `example` agent, which defines a word, is the shortest one to copy. Its files are named
at each step.

## Do it

1. **Say what you need.** Create a port in `src/application/ports/outbound/agents/`: one
   `run` method, with what goes in and what comes out. Do not mention a model, so a test
   can answer in its place.

    Copy `src/application/ports/outbound/agents/example.agent.ts`.

2. **Write the prompt** in its own file. It holds two functions: one for the role you give
   the model, one for the task with its data. You can then read a change to the prompt on
   its own.

    Copy `src/infrastructure/outbound/agents/example/example.prompt.ts`.

3. **Make the call.** The adapter gives the prompt to `generateText`, with a Zod schema for
   the answer. Prefer a list of allowed values to free text when you can: the model cannot
   leave the list.

    Copy `src/infrastructure/outbound/agents/example/example.ts`.

4. **Choose its model** in `config/default.yml`, under `agents`:

    ```yaml
    merchant-finder:
        provider: openrouter
        model: google/gemini-2.5-flash-lite
    ```

    Add the same name in `src/infrastructure/inbound/configuration/node-config.adapter.ts`,
    where the settings are checked, and in
    `src/application/ports/inbound/configuration.port.ts`, where their type is.

5. **Connect it** in `src/di/container.ts`. Ask for your model by its name,
   `intelligence.model('merchant-finder')`, then give the agent to the use case that needs
   it.

## See it work

```sh
make check
OPENROUTER_API_KEY=your-key npm run dev
```

Call the address that uses your agent.

## If it goes wrong

| You see                                        | It means                                       | Do this                                      |
| ---------------------------------------------- | ---------------------------------------------- | -------------------------------------------- |
| The service stops at once and names your agent | It is in the settings check, not in the config | Add it to `config/default.yml`               |
| The call fails on the answer's shape           | The model answered outside your schema         | Say the shape in the prompt, with an example |

## Next

- [Test](test.md) proves the code around your agent without calling it.
- [Architecture](../concepts/architecture.md) explains why the three parts are apart.
