import Link from "next/link";

export default function Home() {
	return (
		<section className="relative">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
				<div className="grid md:grid-cols-2 gap-10 items-center">
					<div>
						<h1 className="text-4xl md:text-6xl font-bold tracking-tight">
							Delivering trust, on time, every time
						</h1>
						<p className="mt-5 text-lg text-gray-600 dark:text-gray-300 max-w-prose">
							End-to-end courier and logistics solutions for businesses and individuals. Track shipments in real time and book pickups in minutes.
						</p>
						<div className="mt-8 flex flex-col sm:flex-row gap-3">
							<Link
								href="/track"
								className="inline-flex items-center justify-center rounded-md bg-blue-600 px-5 py-3 text-white font-medium shadow hover:bg-blue-700 transition-colors"
							>
								Track Shipment
							</Link>
							<Link
								href="/pickup"
								className="inline-flex items-center justify-center rounded-md border border-black/[.08] dark:border-white/[.14] px-5 py-3 font-medium hover:bg-black/[.04] dark:hover:bg-white/[.08] transition-colors"
							>
								Book a Pickup
							</Link>
						</div>
					</div>
					<div className="h-72 md:h-[22rem] rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600"></div>
				</div>
			</div>
		</section>
	);
}
