import Link from "next/link";

export default function NotFound() {
	return (
		<div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-24 text-center">
			<h1 className="text-6xl font-bold tracking-tight">404</h1>
			<p className="mt-4 text-lg text-gray-600 dark:text-gray-300">The page you are looking for does not exist.</p>
			<div className="mt-8">
				<Link href="/" className="inline-flex rounded-md bg-blue-600 px-5 py-3 text-white font-medium hover:bg-blue-700">Go Home</Link>
			</div>
		</div>
	);
}