import { renderToReadableStream } from "react-dom/server";
import { App, type AppData } from "./App.tsx";

const buildResult = await Bun.build({
	entrypoints: ["./src/client.tsx"],
	outdir: "./public",
	target: "browser",
});

if (!buildResult.success) {
	console.error("Client build failed:", buildResult.logs);
	process.exit(1);
}

const cssResult = Bun.spawnSync([
	"bunx",
	"@tailwindcss/cli",
	"-i",
	"./src/styles.css",
	"-o",
	"./public/styles.css",
	"--minify",
]);

if (cssResult.exitCode !== 0) {
	console.error("Tailwind build failed:", cssResult.stderr.toString());
	process.exit(1);
}

let requestCount = 0;

function getData(): AppData {
	requestCount++;
	return {
		message: "Hello from the server!",
		timestamp: new Date().toISOString(),
		requestCount,
	};
}

const server = Bun.serve({
	port: 3000,
	async fetch(req) {
		const { pathname } = new URL(req.url);

		if (pathname.startsWith("/public/")) {
			const file = Bun.file("." + pathname);
			if (await file.exists()) return new Response(file);
			return new Response("Not found", { status: 404 });
		}

		if (pathname === "/api/data") {
			return Response.json(getData());
		}

		const data = getData();
		const stream = await renderToReadableStream(<App data={data} />);
		return new Response(stream, {
			headers: { "Content-Type": "text/html; charset=utf-8" },
		});
	},
});

console.info(`Listening on http://localhost:${server.port}`);
