# Learning AI

A small bank API that asks a language model to sort its transactions. Read it to see where
a model fits in an ordinary TypeScript service, without taking it over.

## Why it exists

Most examples of AI code stop at one call: a prompt goes in, a text comes out. Then you
put it in a real service, and the questions start. Where does the prompt live? What if the
model invents a category? How do you test the rest without paying for a call?

This playground answers them on something tiny: two accounts, three transactions, four
categories. You can read all of it in one sitting.

## How it works

You ask for the accounts. The service collects their transactions, asks the model for a
category for each, and sends everything back.

```text
GET /accounts
      │
      ▼
accounts and transactions
      │   from memory, all invented
      ▼
the model picks a category
      │   GROCERIES, SALARY,
      │   COFFEE or OTHER
      ▼
the answer, as JSON
```

The model may only choose from the list. Any other word is refused before it reaches your
data.

## Try it

You need Node 24. This first part calls no model, so it needs no key:

```sh
npm ci
NODE_ENV=test npm run dev
```

In another terminal:

```sh
curl http://localhost:3000/
```

The service counts its two invented accounts (it answers on one line, spread out here):

```json
{
    "detail": "Health check passed successfully",
    "message": "OK",
    "numberOfAccounts": 2,
    "numberOfAccountsByCountry": { "GB": 1, "DE": 1 },
    "timestamp": "2026-12-23T09:00:00.000Z"
}
```

Now with a model. Stop the service, and start it with a key from
[OpenRouter](https://openrouter.ai), one account for many models:

```sh
OPENROUTER_API_KEY=your-key npm run dev
```

```sh
curl "http://localhost:3000/accounts?currency=eur"
```

One account comes back. Its transaction, "Coffee", now has a `category`, which the model
chose.

## Find your way

| You want to                         | Read                                          |
| ----------------------------------- | --------------------------------------------- |
| Follow one request, prompt included | [Architecture](docs/concepts/architecture.md) |
| Give the model another task         | [Add an agent](docs/guides/add-an-agent.md)   |
| Run it, or change the model         | [Develop](docs/guides/develop.md)             |
| Test without calling a model        | [Test](docs/guides/test.md)                   |
| See every page                      | [The map](docs/README.md)                     |

More projects, with the story behind each, are on [jterrazz.com](https://jterrazz.com).
