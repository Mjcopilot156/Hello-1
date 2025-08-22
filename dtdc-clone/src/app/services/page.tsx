export default function ServicesPage() {
	return (
		<div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
			<h1 className="text-3xl font-semibold tracking-tight">Services</h1>
			<div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
				{[
					{ title: "Domestic Express", desc: "Fast deliveries across the country." },
					{ title: "International Shipping", desc: "Reliable door-to-door international." },
					{ title: "E-commerce Logistics", desc: "Integrated fulfillment and returns." },
					{ title: "B2B Freight", desc: "Bulk and heavy cargo solutions." },
					{ title: "Priority & Same Day", desc: "Urgent shipments handled with care." },
					{ title: "Temperature Controlled", desc: "Cold-chain for sensitive goods." },
				].map((s) => (
					<div key={s.title} className="rounded-xl border border-black/[.08] dark:border-white/[.14] p-6">
						<h3 className="text-lg font-semibold">{s.title}</h3>
						<p className="mt-2 text-gray-600 dark:text-gray-300">{s.desc}</p>
					</div>
				))}
			</div>
		</div>
	);
}