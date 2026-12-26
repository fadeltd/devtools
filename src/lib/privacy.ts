import { VISIBLE_TOOLS } from '@/lib/registry'

/**
 * The privacy page's text, as data: src/app/PrivacyPage.tsx renders it for
 * visitors and scripts/seo.ts prerenders it for crawlers, so the two cannot
 * say different things. Every sentence is a claim about how the site behaves.
 * If a change makes one false, change it here in the same commit and bump
 * PRIVACY_UPDATED.
 */
export interface PrivacySection {
  readonly heading: string
  readonly paragraphs: readonly string[]
  /** Site-relative hrefs stay in the app; absolute ones open a new tab. */
  readonly links?: ReadonlyArray<{ readonly label: string; readonly href: string }>
}

export const PRIVACY_TITLE = 'Privacy'
export const PRIVACY_UPDATED = '2026-12-26'
export const PRIVACY_SUMMARY =
  'Everything you type, paste or open here is processed in your browser and never uploaded. There are no accounts, no analytics, no ads and no cookies.'

// From the registry, so a new tool that saves nothing is listed without an edit here.
const UNSAVED = new Intl.ListFormat('en', { type: 'conjunction' }).format(
  VISIBLE_TOOLS.filter((t) => t.store.kind === 'none').map((t) => t.title),
)

export const PRIVACY_SECTIONS: readonly PrivacySection[] = [
  {
    heading: 'What you put into a tool',
    paragraphs: [
      'The tools are JavaScript that runs on your device. The site has no backend, so there is nowhere for your input to be sent. A Content Security Policy also tells your browser to block the page from connecting to any other site.',
    ],
  },
  {
    heading: 'What is saved in your browser',
    paragraphs: [
      'So that your work is still there when you come back, most tools save their last input and options in this browser, using localStorage or IndexedDB. That can include a file you opened. Your pinned tools, the sidebar state and a count of how often you open each tool are saved too; the count only orders the Recent list in search. None of it is sent anywhere or synced between devices.',
      `These tools save nothing you enter, because they handle credentials: ${UNSAVED}. ID Generator saves its options but never the values it generates, and QR Code never saves a Wi-Fi password.`,
      'Every other tool saves whatever you give it, including a secret if you paste one. On a shared computer, clear your data when you are done.',
      'The site also keeps a copy of its own code in your browser so that it works offline. That copy contains none of your input.',
    ],
  },
  {
    heading: 'Deleting it',
    paragraphs: [
      'Settings shows where each tool saves its data and has a button that deletes all saved inputs and preferences. Clearing this site’s data in your browser settings removes the same things, plus the offline copy.',
    ],
    links: [{ label: 'Open Settings', href: '/settings' }],
  },
  {
    heading: 'Share links',
    paragraphs: [
      'Diff and List can make a link to share, and it goes nowhere unless you copy it. A Diff link contains both texts, and a List link contains your steps, including any second list you compare against, but not your main input. The content sits after the # in the address, a part browsers do not send to the server. Anyone who has the link can read it, and so can any app you paste it into.',
    ],
  },
  {
    heading: 'What the host can see',
    paragraphs: [
      'The site is hosted on Cloudflare. As with any website, loading it sends Cloudflare your IP address, your browser’s user agent and the address of the page or file requested, such as /json. Cloudflare processes this to deliver and protect the site, and gives the site’s owner traffic statistics. It never includes what you put into a tool.',
      'Cloudflare also asks browsers that support Network Error Logging to tell it when a connection to the site fails. Those reports go to a Cloudflare address and describe the failed request, not your input.',
    ],
    links: [{ label: 'Cloudflare’s privacy policy', href: 'https://www.cloudflare.com/privacypolicy/' }],
  },
  {
    heading: 'Links to other sites',
    paragraphs: [
      'The site links to GitHub for its source code and release notes. Nothing is loaded from GitHub unless you follow a link, and GitHub’s own privacy policy applies once you do.',
    ],
  },
  {
    heading: 'Checking this, and asking questions',
    paragraphs: [
      'You do not have to take this on trust. The source code is public, and your browser’s network panel shows every request the page makes. If something here looks wrong or unclear, open an issue on GitHub. Issues are public, so leave out anything sensitive.',
    ],
    links: [
      { label: 'Source code', href: 'https://github.com/fadeltd/devtools' },
      { label: 'Open an issue', href: 'https://github.com/fadeltd/devtools/issues' },
    ],
  },
]
