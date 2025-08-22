export default function RatesPage() {
	return (
		<div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
			<h1 className="text-3xl font-semibold tracking-tight">Rates</h1>
			<div className="mt-6 overflow-x-auto rounded-lg border border-black/[.08] dark:border-white/[.14]">
				<table className="min-w-full text-left text-sm">
					<thead className="bg-black/[.04] dark:bg-white/[.08]">
						<tr>
							<th className="px-4 py-3">Service</th>
							<th className="px-4 py-3">Weight</th>
							<th className="px-4 py-3">Zone A</th>
							<th className="px-4 py-3">Zone B</th>
						</tr>
					</thead>
					<tbody>
						{[
							["Domestic Express", "Up to 500g", "₹80", "₹120"],
							["International", "Up to 500g", "$18", "$25"],
						].map((row, idx) => (
							<tr key={idx} className="border-t border-black/[.06] dark:border-white/[.10]">
								{row.map((cell) => (
									<td key={cell} className="px-4 py-3">{cell}</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}