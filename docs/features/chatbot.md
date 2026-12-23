# Chatbot (keyword list)

Lourd Zion matches a visitor's message against a list of keywords and replies with the prepared answer. No AI service, key or cost.
It replaced a Groq AI version on 2026-12-23 at the owner's request.

## Files
| File | Role |
|---|---|
| `api/_lib/responses.ts` | **The message list: edit this** |
| `api/_lib/matcher.ts` | Picks the best answer |
| `api/_lib/rate-limit.ts` | Spam protection |
| `api/chat.ts` | Controller for `POST /api/chat` |
| `src/app/services/chat.service.ts` | Browser side of the request |
| `src/app/components/chatbot/` | Chat window |

## Add an answer
Add an entry to `RESPONSES`:

```ts
{ keywords: ['salary', 'rate'], answer: 'Please ask Jobert through the Contact section.' },
```

Whole words and phrases match. Longer phrases score higher; `boost` makes an entry win.
The answers are written text: when `portfolio-data.ts` changes, update them too.

## Rate limit
- 10 messages a minute and 100 a day per address (server).
- 2 seconds between messages (chat window).
- Counts are in memory, so each Vercel instance counts on its own. It slows spam but is not a hard guarantee.

## Run and test
`npm start` runs the site and `/api/chat` together. `npm test` runs 7 tests.
