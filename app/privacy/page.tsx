/**
 * /privacy: what this website collects and what it keeps in a visitor's browser.
 *
 * Keep this page true to the code. `npm run test:privacy` fails when this page,
 * its cookies section or a footer link to it goes missing, and when Google
 * Fonts, analytics or a donation link without a named company is added.
 *
 * The donation wording follows content/site.ts → donate, so it changes by
 * itself when the donation platform is connected. The board should read this
 * page before launch: it speaks in the organization's name.
 */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { isReal } from "@/content/seo";

const description = `What the ${site.name} website collects and what it keeps in your browser.`;

export const metadata: Metadata = {
  title: "Privacy and cookies",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { title: `Privacy and cookies | ${site.name}`, description, url: "/privacy" },
  twitter: { title: `Privacy and cookies | ${site.name}`, description },
};

// How donations are wired up right now (see app/donate/DonateWidget.tsx).
const d = site.donate;
const company = isReal(d.provider) ? d.provider.trim() : "the donation company we use";
const Company = company[0].toUpperCase() + company.slice(1); // for the start of a sentence
// The company's form loads inside this site: in the pop-up once it opens, and on /donate.
const embedded = Boolean(d.embedCode.trim() || d.embedUrl);
// The company's own site opens in a new tab; nothing of theirs loads here.
const linked =
  !embedded && [d.primaryUrl, d.monthlyUrl, ...d.options.map((option) => option.url)].some((url) => url.startsWith("http"));

const donation = embedded
  ? [
      `Donations are handled by ${company}, not by this site. Its form loads when the donation pop-up or the Donate page opens, and not before.`,
      `From then on ${company} receives your IP address and whatever you type into its form, and it takes the payment.`,
    ]
  : linked
    ? [
        `Donations are handled by ${company}, not by this site. When you press the button to give, its own site opens in a new tab. Nothing is loaded from ${company} before that.`,
        `${Company} receives the details you give there and takes the payment.${d.amountParam ? " The amount you picked here is passed along in the link." : ""}`,
      ]
    : [
        "Online giving is not open on this site yet. The Donate buttons let you pick an amount, but no payment form loads and the amount is not sent anywhere.",
      ];

const sections: { id?: string; heading: string; body: string[] }[] = [
  {
    heading: "What this site collects",
    body: [
      "You can read this site without giving us any information. It has no contact form, no sign-up and no accounts.",
      ...donation,
      "If you email us, we receive your email address and what you write.",
      "Like every website, the company that hosts this one (Vercel) receives your IP address and the page you open, so it can send the page to you.",
    ],
  },
  {
    id: "cookies",
    heading: "Cookies and browser storage",
    body: [
      "This site’s own code sets no cookies and keeps nothing in your browser. It does not use analytics, advertising or tracking pixels.",
      embedded
        ? `The fonts and photos come from this site itself. So do the scripts, apart from the donation form, which comes from ${company}. ${Company} may set its own cookies when its form loads.`
        : "The fonts, photos and scripts come from this site itself.",
      ...(linked ? [`${Company} may set its own cookies when its site opens.`] : []),
      "The share buttons are plain links. Nothing is loaded from WhatsApp, Facebook or X until you press one. Then that company’s site opens. It has its own privacy rules and may set its own cookies.",
      "You can clear or block cookies in your browser settings.",
    ],
  },
  // Shown once the site takes donations, because only then is anything collected.
  ...(embedded || linked
    ? [
        {
          heading: "Your choices",
          body: ["You can ask us what we hold about you, ask us to correct it, or ask us to delete it."],
        },
      ]
    : []),
];

export default function PrivacyPage() {
  return (
    <>
      {site.showPreviewBanner && (
        <div className="bg-ink px-4 py-2 text-center text-xs text-white/80">
          Preview site · Text in [brackets] is placeholder content
        </div>
      )}

      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/brand/mark.svg" alt="" width={44} height={44} unoptimized className="h-11 w-11" />
            <span className="font-display text-base font-semibold leading-tight sm:text-lg">
              {site.shortName}
              <span className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                for Ukraine
              </span>
            </span>
          </Link>
          <Link href="/" className="text-sm font-medium text-muted transition-colors hover:text-ink">
            ← Home
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <article className="mx-auto max-w-2xl px-4 pt-12 pb-20 sm:px-6 md:pt-16 md:pb-24">
          <h1 className="text-balance font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Privacy and cookies
          </h1>
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 id={section.id} className="mt-10 scroll-mt-6 font-display text-2xl font-semibold">
                {section.heading}
              </h2>
              {section.body.map((text) => (
                <p key={text} className="mt-4 leading-relaxed text-muted">
                  {text}
                </p>
              ))}
            </section>
          ))}
          <section>
            <h2 className="mt-10 font-display text-2xl font-semibold">Contact</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Email{" "}
              {isReal(site.email) ? (
                <a href={`mailto:${site.email}`} className="font-semibold text-ua-blue hover:underline">
                  {site.email}
                </a>
              ) : (
                site.email
              )}
              .
            </p>
          </section>
        </article>
      </main>

      <footer className="bg-night text-white/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm sm:px-6">
          <Link href="/" className="font-semibold text-white/80 hover:text-white">
            ← Back to {site.name}
          </Link>
          <Link href="/privacy#cookies" className="underline underline-offset-2 hover:text-white">
            Privacy and cookies
          </Link>
        </div>
      </footer>
    </>
  );
}
