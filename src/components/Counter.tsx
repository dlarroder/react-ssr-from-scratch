import { useState } from "react";

export function Counter() {
	const [count, setCount] = useState(0);

	return (
		<div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
			<h2 className="mb-4 text-lg font-semibold text-gray-900">
				Interactive Counter
			</h2>
			<div className="flex items-center gap-4">
				<button
					type="button"
					onClick={() => setCount((c) => c - 1)}
					className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-lg font-bold text-gray-700 transition-colors hover:bg-gray-200 active:bg-gray-300"
				>
					-
				</button>
				<span className="min-w-12 text-center text-3xl font-bold tabular-nums text-gray-900">
					{count}
				</span>
				<button
					type="button"
					onClick={() => setCount((c) => c + 1)}
					className="flex h-10 w-10 items-center justify-center rounded-lg bg-pink-600 text-lg font-bold text-white transition-colors hover:bg-pink-700 active:bg-pink-800"
				>
					+
				</button>
			</div>
			<p className="mt-4 text-xs text-gray-400">
				This counter is server-rendered as HTML, then hydrated on the client to
				become interactive.
			</p>
		</div>
	);
}
