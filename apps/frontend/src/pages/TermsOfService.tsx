import { Link } from "react-router-dom";

const sections = [
	{
		title: "1. About this archive",
		content: (
			<>
				<p>
					Novice Ink. Writer&apos;s Club is an archival reconstruction that
					preserves selected stories, profiles, and materials from the original
					club website. It is not currently an active writing-submission or
					editorial service. Submission guidelines and submission forms shown on
					the site are historical interface elements; submissions are not
					received or reviewed.
				</p>
				<p>
					References to Christiana High School or the original club describe the
					archive&apos;s history and do not, by themselves, imply that the
					school currently operates, sponsors, or endorses this website.
				</p>
			</>
		)
	},
	{
		title: "2. Agreement and accounts",
		content: (
			<>
				<p>
					By accessing or using this website, you agree to these Terms. If you
					do not agree, do not use account or community features. You must
					provide accurate information when creating an account and keep your
					sign-in credentials private. You are responsible for activity carried
					out through your account.
				</p>
				<p>
					An account is for the site&apos;s available features, including
					viewing archived material, maintaining a profile, and participating in
					comments. We may restrict or suspend access when reasonably needed to
					protect users, the archive, or the service.
				</p>
			</>
		)
	},
	{
		title: "3. Respectful use and comments",
		content: (
			<>
				<p>
					Do not use the website to break the law, interfere with its operation,
					access another person&apos;s account, impersonate someone, or post
					content that is abusive, threatening, deceptive, or infringes another
					person&apos;s rights. Do not attempt to bypass access controls or
					overload the service.
				</p>
				<p>
					Comments must be relevant and respectful. You remain responsible for
					what you post. We may remove comments or restrict accounts when
					necessary to maintain a safe and useful archive, but we do not promise
					to review every comment before it appears.
				</p>
			</>
		)
	},
	{
		title: "4. Creative work and archived material",
		content: (
			<>
				<p>
					Creators retain rights they hold in their original work. By adding
					profile details, images, or comments through an available feature, you
					allow the site operator a non-exclusive, worldwide, royalty-free
					permission to host, display, and reproduce that material as needed to
					run and maintain the website. This permission ends when the material
					is removed, except for copies reasonably retained in backups or where
					continued retention is needed for legitimate operational or legal
					reasons.
				</p>
				<p>
					Archived stories and historical profile material may have been
					collected or published before this reconstruction. These Terms do not
					change ownership of that work or replace any permissions that apply to
					it. The current website does not accept new story submissions.
				</p>
			</>
		)
	},
	{
		title: "5. Third-party services and availability",
		content: (
			<>
				<p>
					The website relies on third-party services for hosting, data storage,
					email delivery, and some images or fonts. Those providers may have
					their own terms, privacy notices, and service availability. The
					website is provided on an &quot;as available&quot; basis; we do not
					guarantee uninterrupted access, that every archived item is complete,
					or that information will always remain available.
				</p>
			</>
		)
	},
	{
		title: "6. Disclaimers and limits",
		content: (
			<p>
				To the extent permitted by applicable law, the website and its content
				are provided without warranties of any kind. The site operator is not
				liable for indirect, incidental, special, or consequential loss arising
				from use of the website. Nothing in these Terms excludes liability that
				cannot lawfully be excluded.
			</p>
		)
	},
	{
		title: "7. Changes and contact",
		content: (
			<>
				<p>
					These Terms may be updated as the archive or its features change. The
					updated date below indicates the latest revision. Continued use after
					an update means you accept the revised Terms.
				</p>
				<p>
					For questions about these Terms or a request concerning archived
					material, contact the site maintainer through the project&apos;s
					published contact channel. The on-site contact form is currently
					inactive.
				</p>
			</>
		)
	}
];

export default function TermsOfService() {
	return (
		<div className="min-h-screen bg-[#111c0f] px-5 py-14 text-white md:py-20">
			<article className="mx-auto max-w-4xl">
				<header className="mb-12 border-b border-green-300/20 pb-8">
					<h1 className="font-alike-angular text-4xl font-semibold text-yellow-300 md:text-5xl">
						Terms of Service
					</h1>
					<p className="mt-4 font-alike-angular text-sm text-white/55">
						Last updated December 22, 2026
					</p>
					<p className="mt-6 max-w-3xl font-alike-angular leading-7 text-white/75">
						These terms explain the ground rules for using this archive and its
						account and comment features. Please read them together with our{" "}
						<Link
							to="/privacy-policy"
							className="text-green-200 underline decoration-green-200/50 underline-offset-4 hover:text-yellow-300"
						>
							Privacy Policy
						</Link>
						.
					</p>
				</header>

				<div className="space-y-9">
					{sections.map(section => (
						<section
							key={section.title}
							aria-labelledby={`terms-${section.title}`}
							className="space-y-3"
						>
							<h2
								id={`terms-${section.title}`}
								className="font-alike-angular text-xl font-semibold text-green-200 md:text-2xl"
							>
								{section.title}
							</h2>
							<div className="space-y-3 font-alike-angular leading-7 text-white/75">
								{section.content}
							</div>
						</section>
					))}
				</div>

				<div className="mt-14 border-t border-green-300/20 pt-6 font-alike-angular text-sm text-white/55">
					Review our{" "}
					<Link
						to="/privacy-policy"
						className="text-green-200 underline underline-offset-4 hover:text-yellow-300"
					>
						Privacy Policy
					</Link>{" "}
					for details about information handled by the site.
				</div>
			</article>
		</div>
	);
}
