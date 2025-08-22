"use client";

import { useState } from "react";

type PickupForm = {
	name: string;
	phone: string;
	pickup: string;
	destination: string;
};

export default function PickupPage() {
	const [form, setForm] = useState<PickupForm>({ name: "", phone: "", pickup: "", destination: "" });
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState<string | null>(null);
	const [error, setError] = useState<string | null>(null);

	function update<K extends keyof PickupForm>(key: K, value: string) {
		setForm((f) => ({ ...f, [key]: value }));
	}

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		setMessage(null);
		setError(null);
		if (!form.name || !/^\+?[0-9\-\s]{7,15}$/.test(form.phone) || !form.pickup || !form.destination) {
			setError("Please complete all fields with valid details.");
			return;
		}
		setLoading(true);
		await new Promise((r) => setTimeout(r, 900));
		setLoading(false);
		setMessage("Pickup request submitted. We'll contact you shortly.");
		setForm({ name: "", phone: "", pickup: "", destination: "" });
	}

	return (
		<div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12">
			<h1 className="text-3xl font-semibold tracking-tight">Book a Pickup</h1>
			<p className="mt-2 text-gray-600 dark:text-gray-300">Fill in the details to schedule a pickup.</p>
			<form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
				<input value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Name" className="rounded-md border border-black/[.08] dark:border-white/[.14] bg-transparent px-4 py-3" />
				<input value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="Phone" className="rounded-md border border-black/[.08] dark:border-white/[.14] bg-transparent px-4 py-3" />
				<input value={form.pickup} onChange={(e) => update("pickup", e.target.value)} placeholder="Pickup Address" className="sm:col-span-2 rounded-md border border-black/[.08] dark:border-white/[.14] bg-transparent px-4 py-3" />
				<input value={form.destination} onChange={(e) => update("destination", e.target.value)} placeholder="Destination Address" className="sm:col-span-2 rounded-md border border-black/[.08] dark:border-white/[.14] bg-transparent px-4 py-3" />
				<button disabled={loading} className="sm:col-span-2 rounded-md bg-blue-600 text-white px-5 py-3 font-medium hover:bg-blue-700 disabled:opacity-60">{loading ? "Submitting..." : "Submit"}</button>
			</form>
			{error && <p className="mt-4 text-sm text-red-600">{error}</p>}
			{message && <p className="mt-4 text-sm text-green-600">{message}</p>}
		</div>
	);
}