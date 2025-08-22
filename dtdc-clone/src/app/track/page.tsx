"use client";

import { useState } from "react";

type Event = { code: string; label: string; when: string; location: string };

type TrackResponse = { id: string; status: string; events: Event[] };

export default function TrackPage() {
	const [trackingId, setTrackingId] = useState("");
	const [data, setData] = useState<TrackResponse | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError(null);
		setData(null);
		if (!trackingId.trim()) {
			setError("Please enter a tracking ID");
			return;
		}
		setLoading(true);
		try {
			const res = await fetch(`/api/track?id=${encodeURIComponent(trackingId)}`);
			if (!res.ok) throw new Error("Failed to fetch");
			const json = (await res.json()) as TrackResponse;
			setData(json);
		} catch {
			setError("Unable to load tracking details. Try again.");
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12">
			<h1 className="text-3xl font-semibold tracking-tight">Track Shipment</h1>
			<p className="mt-2 text-gray-600 dark:text-gray-300">Enter your tracking ID to view the latest status.</p>
			<form onSubmit={onSubmit} className="mt-6 flex gap-3">
				<input
					type="text"
					placeholder="Tracking ID"
					value={trackingId}
					onChange={(e) => setTrackingId(e.target.value)}
					className="flex-1 rounded-md border border-black/[.08] dark:border-white/[.14] bg-transparent px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
				/>
				<button type="submit" className="rounded-md bg-blue-600 text-white px-5 py-3 font-medium hover:bg-blue-700 disabled:opacity-60" disabled={loading}>
					{loading ? "Tracking..." : "Track"}
				</button>
			</form>
			{error && <p className="mt-4 text-sm text-red-600">{error}</p>}
			{data && (
				<div className="mt-8 rounded-xl border border-black/[.08] dark:border-white/[.14]">
					<div className="px-5 py-4 border-b border-black/[.06] dark:border-white/[.10] flex items-center justify-between">
						<div>
							<p className="text-sm text-gray-600 dark:text-gray-300">Tracking ID</p>
							<p className="font-medium">{data.id}</p>
						</div>
						<span className="inline-flex items-center rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-medium dark:bg-blue-950 dark:text-blue-200">{data.status.replaceAll("_", " ")}</span>
					</div>
					<ul className="divide-y divide-black/[.06] dark:divide-white/[.10]">
						{data.events.map((ev) => (
							<li key={ev.when} className="px-5 py-4 flex items-start justify-between gap-4">
								<div>
									<p className="font-medium">{ev.label}</p>
									<p className="text-sm text-gray-600 dark:text-gray-300">{new Date(ev.when).toLocaleString()}</p>
								</div>
								<p className="text-sm text-gray-600 dark:text-gray-300">{ev.location}</p>
							</li>
						))}
					</ul>
				</div>
			)}
		</div>
	);
}