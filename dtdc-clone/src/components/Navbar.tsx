"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
	{ href: "/track", label: "Track" },
	{ href: "/pickup", label: "Book Pickup" },
	{ href: "/services", label: "Services" },
	{ href: "/rates", label: "Rates" },
	{ href: "/locations", label: "Locations" },
	{ href: "/about", label: "About" },
	{ href: "/contact", label: "Contact" },
];

export default function Navbar() {
	const pathname = usePathname();
	return (
		<header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-black/[.08] dark:bg-black/60 dark:border-white/[.12]">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="flex h-16 items-center justify-between">
					<Link href="/" className="flex items-center gap-2 text-xl font-semibold tracking-tight">
						<span className="inline-block h-7 w-7 rounded bg-blue-600"></span>
						<span>ShipTrack</span>
					</Link>
					<nav className="hidden md:flex items-center gap-2">
						{NAV_LINKS.map((link) => {
							const isActive = pathname === link.href;
							return (
								<Link
									key={link.href}
									href={link.href}
									className={
										"rounded-md px-3 py-2 text-sm font-medium transition-colors " +
										(isActive
											? "bg-black/[.04] dark:bg-white/[.10]"
											: "hover:bg-black/[.04] dark:hover:bg-white/[.08]")
									}
								>
									{link.label}
								</Link>
							);
						})}
					</nav>
				</div>
			</div>
		</header>
	);
}