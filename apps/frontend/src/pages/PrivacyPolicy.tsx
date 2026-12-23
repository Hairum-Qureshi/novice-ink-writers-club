import { Link } from "react-router-dom";

const sections = [
	{
		title: "1. Who this notice covers",
		content: (
			<p>
				This notice describes information handled by Novice Ink. Writer&apos;s
				Club when you visit this archival website or use its account and comment
				features. It reflects the application code and services currently
				configured in the project. The site is an archival reconstruction, not
				an active story-submission or newsletter service.
			</p>
		)
	},
	{
		title: "2. Information the site handles",
		content: (
			<ul className="list-disc space-y-3 pl-6 marker:text-green-200/70">
				<li>
					<strong className="text-white">Account details:</strong> first and
					last name, email address, password (stored as a cryptographic hash),
					account verification and role, and account timestamps.
				</li>
				<li>
					<strong className="text-white">Profile information:</strong>{" "}
					biography, grade and gender selections, profile image, and profile
					backdrop. Some profiles and stories are preserved as historical
					archive material.
				</li>
				<li>
					<strong className="text-white">Comments:</strong> the text you post,
					the account associated with it, the story it refers to, and creation
					or edit timestamps.
				</li>
				<li>
					<strong className="text-white">Archived stories:</strong> existing
					story titles, descriptions, genre, text, author display name, and
					publication timestamps. The current story-submission form is inactive;
					it does not send its fields or selected file to the site.
				</li>
				<li>
					<strong className="text-white">Sign-in and security data:</strong> the
					site uses essential, HTTP-only cookies for access, refresh, and
					session tokens. Short-lived verification and password-reset data, as
					well as refresh-token hashes, are used by the server to authenticate
					sessions and protect accounts.
				</li>
				<li>
					<strong className="text-white">Connection information:</strong> your
					browser and the hosting/network services needed to deliver the site
					may process technical request details, such as an IP address, browser
					headers, and request time. The project does not define a universal
					logging or retention period for its hosting providers.
				</li>
			</ul>
		)
	},
	{
		title: "3. What the site uses it for",
		content: (
			<ul className="list-disc space-y-2 pl-6 marker:text-green-200/70">
				<li>Create and maintain accounts and profiles.</li>
				<li>
					Verify email addresses and send requested password-reset emails.
				</li>
				<li>Provide sign-in sessions and protect the service from misuse.</li>
				<li>
					Display archived material and associate comments with their authors.
				</li>
				<li>Store profile images and backdrops selected by account holders.</li>
			</ul>
		)
	},
	{
		title: "4. Service providers and external content",
		content: (
			<>
				<p>
					The project is configured to use Neon-hosted PostgreSQL for account,
					comment, and archive data; Redis for session and short-lived
					authentication data; Resend for verification and password-reset
					emails; and an S3-compatible image-storage endpoint for uploaded
					profile images and backdrops. These providers process information to
					deliver the features described above, under their own service terms
					and privacy practices.
				</p>
				<p>
					The site also loads Google Fonts and may display images from external
					services, including Dicebear-generated avatars and the configured
					default backdrop image. When your browser requests these resources,
					the relevant provider may receive technical connection information
					such as your IP address. Provider locations and retention depend on
					the deployment and provider settings.
				</p>
				<p>
					The application source does not configure advertising trackers or
					analytics tools, and it does not use browser local storage or session
					storage for account data. Hosting, network, or provider-level
					diagnostic logs may still exist outside the application code.
				</p>
			</>
		)
	},
	{
		title: "5. Who can see information",
		content: (
			<p>
				Profiles, comments, and archived stories can be viewed by people who
				have signed in to the site, and by the site operator and service
				providers where needed to run it. Do not put sensitive personal
				information in a profile, comment, or other content you choose to share.
				The current contact and newsletter forms are inactive and are not
				configured to deliver messages or subscriptions.
			</p>
		)
	},
	{
		title: "6. Cookies",
		content: (
			<p>
				The site uses essential authentication cookies to keep you signed in and
				manage sessions. They are set as HTTP-only cookies and are not available
				to ordinary page scripts. Production cookies are configured as secure
				and cross-site; development cookies use a less restrictive setting. The
				application does not configure advertising or analytics cookies.
			</p>
		)
	},
	{
		title: "7. Retention and account deletion",
		content: (
			<>
				<p>
					Account information is kept while an account is active. Unverified,
					non-legacy accounts are scheduled for deletion after they are more
					than one day old. Authentication codes and reset/session records are
					short-lived. The project does not specify a single retention period
					for provider backups, diagnostic logs, or every archival record.
				</p>
				<p>
					Account holders can request account deletion through the profile
					feature where available. The application&apos;s deletion flow removes
					the account and associated comments and uploaded profile images when
					the operation completes. Archived story records may be retained
					separately from an active account; deletion of an account does not
					necessarily remove historical archive material or copies held in
					provider backups.
				</p>
			</>
		)
	},
	{
		title: "8. Your choices and requests",
		content: (
			<>
				<p>
					You can update profile details through profile settings and use the
					account deletion feature where available. For a question, correction,
					or request involving information that you cannot manage yourself,
					contact the site maintainer through the project&apos;s published
					contact channel. The on-site contact form is currently inactive.
				</p>
				<p>
					Depending on where you live, privacy laws may give you additional
					rights. The site operator can review requests in light of applicable
					law and the historical nature of the archive.
				</p>
			</>
		)
	},
	{
		title: "9. Security and updates",
		content: (
			<>
				<p>
					The application uses measures such as password hashing, protected
					session cookies, and expiring authentication tokens. No online service
					can promise absolute security, and the security and availability of
					third-party providers are also subject to their controls.
				</p>
				<p>
					This notice may change when the application or its providers change.
					We will update the date below when we revise it.
				</p>
			</>
		)
	}
];

export default function PrivacyPolicy() {
	return (
		<div className="min-h-screen bg-[#111c0f] px-5 py-14 text-white md:py-20">
			<article className="mx-auto max-w-4xl">
				<header className="mb-12 border-b border-green-300/20 pb-8">
					<h1 className="font-alike-angular text-4xl font-semibold text-yellow-300 md:text-5xl">
						Privacy Policy
					</h1>
					<p className="mt-4 font-alike-angular text-sm text-white/55">
						Last updated December 22, 2026
					</p>
					<p className="mt-6 max-w-3xl font-alike-angular leading-7 text-white/75">
						This notice explains what information this archival website handles,
						why it is used, and the choices available to you. Please also review
						our{" "}
						<Link
							to="/terms-of-service"
							className="text-green-200 underline decoration-green-200/50 underline-offset-4 hover:text-yellow-300"
						>
							Terms of Service
						</Link>
						.
					</p>
				</header>

				<div className="space-y-9">
					{sections.map(section => (
						<section
							key={section.title}
							aria-labelledby={`privacy-${section.title}`}
							className="space-y-3"
						>
							<h2
								id={`privacy-${section.title}`}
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
					Read the{" "}
					<Link
						to="/terms-of-service"
						className="text-green-200 underline underline-offset-4 hover:text-yellow-300"
					>
						Terms of Service
					</Link>{" "}
					for the rules that apply when using the site.
				</div>
			</article>
		</div>
	);
}
