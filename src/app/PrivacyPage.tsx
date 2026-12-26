import { Link } from 'react-router'
import {
  PRIVACY_SECTIONS,
  PRIVACY_SUMMARY,
  PRIVACY_TITLE,
  PRIVACY_UPDATED,
} from '@/lib/privacy'

const PAGE_URL = 'https://devtools.fadeltd.dev/privacy'
const LINK_CLASS =
  'inline-flex min-h-11 items-center text-fg underline underline-offset-2 hover:no-underline md:min-h-0'

export default function PrivacyPage() {
  const title = `${PRIVACY_TITLE} — devtools`

  return (
    <div className="h-full overflow-y-auto scroll-thin p-4 md:p-6">
      <title>{title}</title>
      <meta name="description" content={PRIVACY_SUMMARY} />
      <link rel="canonical" href={PAGE_URL} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={PRIVACY_SUMMARY} />
      <meta property="og:url" content={PAGE_URL} />

      <article className="max-w-prose text-[13px] leading-relaxed text-muted">
        <h1 className="text-[15px] font-semibold text-fg">{PRIVACY_TITLE}</h1>
        <p className="mt-1 text-fg">{PRIVACY_SUMMARY}</p>

        {PRIVACY_SECTIONS.map(({ heading, paragraphs, links }) => (
          <section key={heading} className="mt-6">
            <h2 className="font-medium text-fg">{heading}</h2>
            {paragraphs.map((text) => (
              <p key={text} className="mt-2">
                {text}
              </p>
            ))}
            {links !== undefined && (
              <p className="mt-2 flex flex-wrap gap-x-4">
                {links.map(({ label, href }) =>
                  href.startsWith('/') ? (
                    <Link key={href} to={href} className={LINK_CLASS}>
                      {label}
                    </Link>
                  ) : (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={LINK_CLASS}
                    >
                      {label}
                    </a>
                  ),
                )}
              </p>
            )}
          </section>
        ))}

        <p className="mt-6 border-t border-border pt-3 text-[12px] text-faint">
          Last updated <time dateTime={PRIVACY_UPDATED}>{PRIVACY_UPDATED}</time>
        </p>
      </article>
    </div>
  )
}
