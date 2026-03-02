# React SSR from Scratch

A minimal React server-side rendering setup built with [Bun](https://bun.sh). No frameworks, no bundler config files, just the fundamentals: server rendering, HTML streaming, and client hydration.

## Stack

- **Bun** - runtime, HTTP server, and JS bundler
- **React 19** - `renderToReadableStream` on the server, `hydrateRoot` on the client
- **Tailwind CSS v4** - styling via `@tailwindcss/cli`

## Project Structure

```
src/
  server.tsx              Bun HTTP server, SSR, static files, client + CSS build
  client.tsx              Client entry point, calls hydrateRoot
  App.tsx                 HTML shell wrapping both components
  styles.css              Tailwind entry point
  components/
    ServerMessage.tsx      Displays data fetched during SSR
    Counter.tsx            Interactive counter (proves hydration works)
```

## How It Works

1. `server.tsx` runs `Bun.build()` and `@tailwindcss/cli` at startup to produce the client JS bundle and CSS in `public/`.
2. On each request, the server calls `getData()`, renders `<App>` to a readable stream via `renderToReadableStream`, and returns it as HTML.
3. The HTML includes a `<script>` tag that serializes the server data into `window.__INITIAL_DATA__` and loads the client bundle.
4. The client bundle calls `hydrateRoot` with the same data, attaching event listeners to the existing DOM.
5. The `Counter` component becomes interactive. Click the buttons to verify hydration is working.

## Getting Started

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API

`GET /api/data` returns the server data as JSON:

```json
{ "message": "Hello from the server!", "timestamp": "...", "requestCount": 1 }
```
