export default function ContactPage() {
	return (
		<div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
			<h1 className="text-3xl font-semibold tracking-tight">Contact Us</h1>
			<p className="mt-2 text-gray-600 dark:text-gray-300">We&apos;d love to hear from you.</p>
			<form className="mt-6 grid grid-cols-1 gap-4">
				<input placeholder="Name" className="rounded-md border border-black/[.08] dark:border-white/[.14] bg-transparent px-4 py-3" />
				<input placeholder="Email" type="email" className="rounded-md border border-black/[.08] dark:border-white/[.14] bg-transparent px-4 py-3" />
				<textarea placeholder="Message" rows={5} className="rounded-md border border-black/[.08] dark:border-white/[.14] bg-transparent px-4 py-3" />
				<button className="rounded-md bg-blue-600 text-white px-5 py-3 font-medium hover:bg-blue-700">Send</button>
			</form>
			<div className="mt-8 text-gray-600 dark:text-gray-300 text-sm">
				<p>Support: support@example.com</p>
				<p>Phone: +91 98765 43210</p>
			</div>
		</div>
	);
}