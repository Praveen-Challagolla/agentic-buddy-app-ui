# Buddy AI

A React chat interface for the Buddy AI chat API.

## Requirements

- Node.js and npm
- A backend that accepts `POST /api/chat` and returns JSON in the form
  `{ "answer": "..." }`

## Development

```bash
npm install
npm start
```

The app runs at [http://localhost:3000](http://localhost:3000). Configure
`REACT_APP_CHAT_API_URL` in the environment when the API is not available at
`/api/chat`. For example, create a local `.env` file:

```env
REACT_APP_CHAT_API_URL=https://api.example.com/chat
```

Keep secrets on the server; variables prefixed with `REACT_APP_` are embedded
in the browser build.

## Checks and production build

```bash
npm test -- --watchAll=false
npm run build
```

The production bundle is generated in `build/`. Deploy the contents of that
directory to a static host and configure the backend URL for the deployment.

## Source layout

- `src/App.js` is the application entry component.
- `src/features/chat/ChatPage.js` owns chat state and request handling.
- `src/features/chat/components/` contains the chat UI components.
- `src/features/chat/services/chatApi.js` owns HTTP communication.
