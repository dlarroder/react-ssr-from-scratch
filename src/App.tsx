import { Counter } from "./components/Counter.tsx";
import { ServerMessage } from "./components/ServerMessage.tsx";

export interface AppData {
	message: string;
	timestamp: string;
	requestCount: number;
}

export function App({ data }: { data: AppData }) {
	return (
		<html lang="en">
			<head>
				<meta charSet="UTF-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1.0" />
				<title>React SSR from Scratch</title>
				<link rel="stylesheet" href="/public/styles.css" />
			</head>
			<body className="min-h-screen bg-gray-50">
				<div id="root">
					<div className="mx-auto max-w-xl px-4 py-16">
						<header className="mb-10 text-center">
							<h1 className="text-3xl font-bold tracking-tight text-gray-900">
								React SSR from Scratch
							</h1>
							<p className="mt-2 text-gray-500">
								Server-rendered with Bun, hydrated on the client
							</p>
						</header>
						<div className="space-y-6">
							<ServerMessage
								message={data.message}
								timestamp={data.timestamp}
								requestCount={data.requestCount}
							/>
							<Counter />
						</div>
					</div>
				</div>
				<script
					// biome-ignore lint/security/noDangerouslySetInnerHtml: required to inject serialized server data for client hydration
					dangerouslySetInnerHTML={{
						__html: `window.__INITIAL_DATA__ = ${JSON.stringify(data)};`,
					}}
				/>
				<script type="module" src="/public/client.js" />
			</body>
		</html>
	);
}
