# ShopSphere Customer Support

A Vite + React frontend converted from the original ShopSphere HTML chat. Includes a custom shopping bag logo, reusable SVG icons, responsive styling, and the original support API integration.

## Run locally

Requirements: Node.js 18+ (Node.js 22 LTS recommended), npm, and your existing support backend.

```sh
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

## Connect the backend

The existing backend must expose the original endpoint:

```http
GET /api/v1/query?question=How%20long%20does%20a%20refund%20take%3F
```

Expected JSON response:

```json
{ "answer": "Your backend's answer here" }
```

Vite proxies `/api` to `http://localhost:8080` by default, suitable for a typical local Spring Boot server. Start the backend separately. To change the backend origin, copy `.env.example` to `.env` and edit `BACKEND_URL`, then restart Vite. The frontend uses relative URLs to avoid cross-origin requests during local development.

Without a running backend, the interface still opens but sending a question shows the support-service error message. No API keys or mock policy answers are included.

## Build for production

```sh
npm run build
npm run preview
```

The production output is `dist/`. To deploy, either serve the contents of `dist/` from your backend's static resources (for Spring Boot, `src/main/resources/static/`) or use a hosting/reverse proxy configuration that forwards `/api` to your backend. The Vite development proxy is not bundled into the static production build. `npm run preview` is for local testing only.

## Source structure

```text
public/logo.svg
src/
  App.jsx
  main.jsx
  styles.css
  components/
    ChatHeader.jsx
    ChatMessage.jsx
    QuickQuestions.jsx
    ChatComposer.jsx
    Icon.jsx
  services/
    chatApi.js
index.html
vite.config.js
package.json
.env.example
```

The original welcome text, four quick questions, loading indicator, response field, and error fallback have been preserved. React state and effects replace manual DOM manipulation. Messages remain plain text and a single request can run at a time.
