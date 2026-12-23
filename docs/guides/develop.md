# Develop

Run the service, try another model and check your work before you propose it.

## Run it

You need Node 24.

```sh
make install
OPENROUTER_API_KEY=your-key npm run dev
```

The service answers on <http://localhost:3000> and restarts when you save a file.

| Address                  | What it gives                                             |
| ------------------------ | --------------------------------------------------------- |
| `/`                      | The number of accounts, in total and by country. No model |
| `/accounts`              | Every account, with its transactions sorted by the model  |
| `/accounts?currency=eur` | The same, for one currency. Capitals do not matter        |

No key? `NODE_ENV=test npm run dev` starts with a false one. `/` works, and `/accounts`
fails when it reaches the model.

## Change the model

Open `config/default.yml` and change one line:

```yaml
outbound:
    intelligence:
        agents:
            transaction-categorizer:
                provider: openrouter
                model: google/gemini-2.5-flash-lite
```

Any model name OpenRouter knows works here. You can add a `fallback`, with its own
`provider` and `model`, for the evening when the first one is overloaded.

## Where a setting comes from

Later lines win:

1. `config/default.yml`, always read.
2. `config/development.yml` or `config/test.yml`, chosen by `NODE_ENV`. Without it, you get
   `development`, which logs more and formats the logs for reading.
3. `config/local.yml`, if you create one. Git ignores it, so your key can live there.
4. Two variables: `OPENROUTER_API_KEY`, and `LOG_LEVEL`.

The service checks the result with Zod before it starts. A missing key stops it at once
and names `apiKey`, rather than failing on your first request.

The `http` settings are checked but not used yet: the service always listens on port 3000.

## Check it before you propose it

| Command      | What it does                                  |
| ------------ | --------------------------------------------- |
| `make fix`   | Repairs what can be repaired without you      |
| `make build` | Builds the service into `dist/`               |
| `make lint`  | Checks the types, the code and its formatting |
| `make test`  | Runs the tests. No key, no network            |
| `make check` | `build`, `lint` and `test`, in this order     |

CI runs the same three for each pull request and each push to `main`. After a build,
`npm start` runs the result.

## Next

- [Add an agent](add-an-agent.md) gives the model a second task.
- [Test](test.md) explains how to prove your change for free.
