import Link from "next/link";

export default function Footer() {
	return (
		<footer className="border-t border-black/[.08] dark:border-white/[.12] py-10 mt-16">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600 dark:text-gray-300">
					<p className="text-center sm:text-left">© {new Date().getFullYear()} ShipTrack. All rights reserved.</p>
					<div className="flex items-center gap-4">
						<Link href="/about" className="hover:underline">About</Link>
						<Link href="/contact" className="hover:underline">Contact</Link>
						<Link href="/" className="hover:underline">Privacy</Link>
					</div>
				</div>
			</div>
		</footer>
	);
}