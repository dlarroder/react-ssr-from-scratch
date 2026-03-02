import classNames from "classnames";

interface ServerMessageProps {
	message: string;
	timestamp: string;
	requestCount: number;
}

export function ServerMessage({
	message,
	timestamp,
	requestCount,
}: ServerMessageProps) {
	return (
		<div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
			<h2 className="mb-4 text-lg font-semibold text-gray-900">
				Server-Rendered Data
			</h2>
			<div className="space-y-3">
				<Row label="Message" value={message} />
				<Row label="Server Timestamp" value={timestamp} mono />
				<Row
					label="Request Count"
					value={`#${requestCount}`}
					className="font-semibold text-pink-600"
				/>
			</div>
			<p className="mt-4 text-xs text-gray-400">
				This data was fetched on the server and streamed as HTML. View the page
				source to confirm.
			</p>
		</div>
	);
}

function Row({
	label,
	value,
	mono,
	className,
}: {
	label: string;
	value: string;
	mono?: boolean;
	className?: string;
}) {
	return (
		<div className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3">
			<span className="text-sm font-medium text-gray-500">{label}</span>
			<span
				className={classNames(
					"text-sm text-gray-900",
					{ "font-mono": mono },
					className,
				)}
			>
				{value}
			</span>
		</div>
	);
}
