import { NextResponse } from "next/server";

const SAMPLE_EVENTS = [
	{ code: "PICKED_UP", label: "Picked up from origin facility" },
	{ code: "IN_TRANSIT", label: "In transit" },
	{ code: "OUT_FOR_DELIVERY", label: "Out for delivery" },
	{ code: "DELIVERED", label: "Delivered" },
];

export async function GET(request: Request) {
	const { searchParams } = new URL(request.url);
	const id = searchParams.get("id");
	if (!id) {
		return NextResponse.json({ error: "Missing id" }, { status: 400 });
	}
	const seed = Array.from(id).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
	const idx = seed % SAMPLE_EVENTS.length;
	const events = SAMPLE_EVENTS.slice(0, idx + 1).map((e, i) => ({
		...e,
		when: new Date(Date.now() - (idx - i) * 6 * 60 * 60 * 1000).toISOString(),
		location: i === idx ? "Destination City" : "Hub " + (i + 1),
	}));
	return NextResponse.json({ id, status: SAMPLE_EVENTS[idx].code, events });
}