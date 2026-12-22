import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icon";
import { SiteHeader } from "@/components/landing/site-header";
import {
  buttonPrimary,
  container,
  eyebrow,
  sectionTitle,
  textLink,
} from "@/components/landing/styles";
import ctaPhoto from "@/assets/images/cta-wedding-band.jpg";
import sampleCouplePhoto from "@/assets/images/hero-couple.jpg";
import heroPhoto from "@/assets/images/landing-hero-couple.jpg";

// The sample wedding page lives at /<slug>, like every real wedding.
const SAMPLE_WEDDING_HREF = "/arjun-and-meera";

const features: { icon: IconName; title: string; body: string }[] = [
  { icon: "event", title: "Events & venues", body: "Haldi to reception, with times and maps." },
  { icon: "group", title: "Guest list", body: "Groups, personal invite links and WhatsApp sharing." },
  { icon: "photoLibrary", title: "Photo albums", body: "Every event in its own private album." },
  { icon: "qrCode", title: "Guest uploads", body: "Guests scan a QR code and share their photos." },
  { icon: "checklist", title: "Planning tools", body: "Checklist, vendors and budget in one place." },
  { icon: "videocam", title: "Live stream", body: "Relatives abroad can watch the ceremony live." },
];

const steps = [
  {
    title: "Create your wedding",
    body: "Add your dates, ceremonies and venues in minutes to open your private family space.",
  },
  {
    title: "Invite your family and guests",
    body: "Share one link over WhatsApp. Guests see the schedule and leave wishes with no app or login.",
  },
  {
    title: "Collect and share the memories",
    body: "Gather guest photos by QR code and keep every ceremony album neatly organised.",
  },
];

const sampleEvents = [
  { name: "Haldi", detail: "13 Feb · Brunton Boatyard" },
  { name: "Wedding", detail: "14 Feb · Fort Kochi Mandap" },
  { name: "Reception", detail: "14 Feb · Bolgatty Palace" },
];

const privacyPoints = [
  "Albums stay private until you approve access",
  "Guest photos are checked before they appear",
  "All wedding data is deleted 30 days after the wedding",
];

const faqs = [
  {
    q: "Is it free?",
    a: "Yes. Creating your wedding page, planning your events, inviting guests and sharing photos is free for families.",
  },
  {
    q: "Do guests need to sign up?",
    a: "No. Guests open your WhatsApp link in their browser. No app download, no password and no account.",
  },
  {
    q: "How many photos can I upload?",
    a: "Every wedding gets a free storage allowance that comfortably covers the albums for each ceremony, including photos your guests upload.",
  },
  {
    q: "What happens after the wedding?",
    a: "Your photos stay available for 30 days after the wedding. We remind you a week before, so you can download every album as a ZIP. Then everything is deleted.",
  },
  {
    q: "Who can see our photos?",
    a: "Only people with your wedding link. Private albums, such as Family or Friends, open only after you approve the request.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <SiteHeader />

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="py-12 md:py-16">
          <div className={`${container} grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16`}>
            <div className="flex flex-col items-start gap-6 lg:col-span-6">
              <span className={eyebrow}>Plan · Celebrate · Share</span>
              <h1 className="font-display text-display-xl-mobile text-balance text-charcoal md:text-display-xl">
                Your wedding, beautifully in one place.
              </h1>
              <p className="max-w-prose font-body text-body-lg text-pretty text-on-surface-variant">
                Plan every event, manage your guests and share every photo with family, all from
                one private link.
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link href="/register" className={`${buttonPrimary} px-8 py-4`}>
                  Create your wedding, it&apos;s free
                </Link>
                <Link href={SAMPLE_WEDDING_HREF} className={textLink}>
                  See a sample wedding page →
                </Link>
              </div>
            </div>

            <div className="relative pb-6 pl-6 lg:col-span-6">
              <div className="aspect-[3/4] overflow-hidden rounded-md border border-outline bg-sand">
                <Image
                  src={heroPhoto}
                  alt="Indian wedding couple walking in a sunlit Kerala heritage courtyard"
                  placeholder="blur"
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1152px) 540px, (min-width: 1024px) 45vw, 100vw"
                  className="size-full object-cover"
                />
              </div>

              {/* Floating guest-view preview */}
              <div className="absolute bottom-0 left-0 flex w-52 flex-col gap-2 rounded-md border border-outline bg-panel p-2">
                <div className="flex items-center justify-between px-1">
                  <span className="font-body text-label-md font-medium text-muted-grey">Guest view</span>
                  <span className="h-1 w-6 rounded-full bg-outline" aria-hidden="true" />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-outline-variant bg-charcoal">
                  <Image
                    src={sampleCouplePhoto}
                    alt=""
                    sizes="200px"
                    className="size-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-charcoal/65 p-2 text-center">
                    <span className="font-display text-headline-sm font-medium text-ivory">Arjun &amp; Meera</span>
                    <span className="font-body text-body-sm text-ivory">14 Feb 2027 · Kochi</span>
                  </div>
                </div>
                <div className="flex items-center justify-between px-1 pb-1">
                  <span className="font-body text-body-sm text-charcoal">3 events · 6 albums</span>
                  <Link
                    href={SAMPLE_WEDDING_HREF}
                    className="border-b border-champagne font-body text-label-md font-medium text-on-surface-variant hover:text-charcoal"
                  >
                    Open
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t border-outline-variant py-16 md:py-24">
          <div className={`${container} flex flex-col gap-12`}>
            <div className="flex flex-col items-center gap-2 text-center">
              <span className={eyebrow}>Features</span>
              <h2 className={sectionTitle}>Everything your wedding needs</h2>
            </div>
            <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <article
                  key={f.title}
                  className="flex h-full flex-col gap-4 rounded-md border border-outline bg-sand p-8"
                >
                  <Icon name={f.icon} className="size-7 text-charcoal" />
                  <h3 className="font-display text-headline-md font-medium text-charcoal">{f.title}</h3>
                  <p className="font-body text-body-md text-pretty text-on-surface-variant">{f.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="border-t border-outline-variant py-16 md:py-24">
          <div className={`${container} flex flex-col gap-12`}>
            <div className="flex flex-col items-center gap-2 text-center">
              <span className={eyebrow}>How it works</span>
              <h2 className={sectionTitle}>Three simple steps</h2>
            </div>
            <ol className="grid grid-cols-1 gap-12 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="flex flex-col gap-2 border-t border-champagne pt-6">
                  <span className="font-display text-display-md tabular-nums text-charcoal" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-headline-md font-medium text-charcoal">{s.title}</h3>
                  <p className="font-body text-body-md text-pretty text-on-surface-variant">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Sample wedding showcase */}
        <section id="showcase" className="border-y border-outline bg-sand py-16 md:py-24">
          <div className={`${container} flex flex-col items-center gap-12`}>
            <div className="flex w-full max-w-4xl flex-col items-center">
              <div className="w-full overflow-hidden rounded-lg border border-outline bg-panel">
                {/* Browser bar */}
                <div className="flex items-center justify-between border-b border-outline bg-ivory px-6 py-2">
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-outline" />
                    <span className="size-2.5 rounded-full bg-outline" />
                    <span className="size-2.5 rounded-full bg-outline" />
                  </div>
                  <span className="truncate font-body text-body-sm text-on-surface-variant">
                    makemywedding.com/arjun-and-meera
                  </span>
                  <span className="w-10" aria-hidden="true" />
                </div>

                <div className="bg-ivory">
                  <div className="flex items-center justify-between border-b border-outline-variant px-6 py-4 md:px-8">
                    <span className="font-display text-headline-sm font-medium text-charcoal">Arjun &amp; Meera</span>
                    <div className="hidden items-center gap-6 font-body text-label-md font-medium text-on-surface-variant sm:flex">
                      <span>Events</span>
                      <span>Gallery</span>
                      <span>Share photos</span>
                      <span>Wishes</span>
                    </div>
                  </div>

                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-charcoal md:aspect-[2/1]">
                    <Image
                      src={sampleCouplePhoto}
                      alt="Sample wedding page for Arjun and Meera"
                      sizes="(min-width: 896px) 896px, 100vw"
                      className="size-full object-cover"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-charcoal/55 p-8 text-center">
                      <span className="font-body text-label-eyebrow font-medium uppercase text-ivory">
                        We are getting married
                      </span>
                      <span className="font-display text-display-md-mobile text-ivory md:text-display-md">
                        Arjun &amp; Meera
                      </span>
                      <span className="font-body text-body-sm text-ivory">14 February 2027 · Kochi</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-3 md:p-8">
                    {sampleEvents.map((e) => (
                      <div key={e.name} className="rounded-md border border-outline bg-sand p-4">
                        <p className="font-display text-headline-sm font-medium text-charcoal">{e.name}</p>
                        <p className="font-body text-body-sm text-on-surface-variant">{e.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mx-auto h-2 w-4/5 rounded-b-md bg-outline" aria-hidden="true" />
            </div>

            <div className="flex flex-col items-center gap-4 text-center">
              <h2 className="font-display text-headline-lg font-medium text-balance text-charcoal">
                Every wedding gets its own beautiful page
              </h2>
              <Link href={SAMPLE_WEDDING_HREF} className={textLink}>
                View sample →
              </Link>
            </div>
          </div>
        </section>

        {/* Privacy */}
        <section id="privacy" className="py-16 md:py-24">
          <div className={`${container} grid grid-cols-1 items-start gap-12 md:grid-cols-12`}>
            <div className="flex flex-col gap-2 md:col-span-5">
              <span className={eyebrow}>Privacy</span>
              <h2 className={sectionTitle}>Private by default</h2>
            </div>
            <ul className="flex flex-col gap-6 md:col-span-7">
              {privacyPoints.map((point) => (
                <li key={point} className="flex items-start gap-4 border-b border-outline-variant pb-6">
                  <Icon name="check" className="mt-0.5 size-5 shrink-0 text-charcoal" />
                  <span className="font-body text-body-lg text-charcoal">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-outline-variant py-16 md:py-24">
          <div className="mx-auto flex w-full max-w-4xl flex-col gap-12 px-6 md:px-8">
            <div className="flex flex-col items-center gap-2 text-center">
              <span className={eyebrow}>FAQ</span>
              <h2 className={sectionTitle}>Questions</h2>
            </div>
            <div className="flex flex-col border-t border-outline">
              {faqs.map((item, i) => (
                <details key={item.q} className="group border-b border-outline" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 [&::-webkit-details-marker]:hidden">
                    <span className="font-display text-headline-sm font-medium text-charcoal md:text-headline-md">
                      {item.q}
                    </span>
                    <Icon
                      name="add"
                      className="size-5 shrink-0 text-on-surface-variant transition-transform duration-200 ease-out group-open:rotate-45"
                    />
                  </summary>
                  <p className="pb-6 pr-12 font-body text-body-md text-pretty text-on-surface-variant">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final call to action */}
        <section className="relative w-full overflow-hidden bg-charcoal">
          <Image
            src={ctaPhoto}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/65" aria-hidden="true" />
          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 py-24 text-center md:px-8">
            <h2 className="font-display text-display-md-mobile text-balance text-ivory md:text-display-md">
              Start planning your wedding today
            </h2>
            <Link href="/register" className={`${buttonPrimary} px-8 py-4`}>
              Create your wedding
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-outline bg-ivory">
        <div className={`${container} flex flex-col items-center justify-between gap-6 py-12 md:flex-row`}>
          <span className="font-display text-headline-md font-medium text-charcoal">Make My Wedding</span>
          <nav aria-label="Footer" className="flex items-center gap-8">
            <a href="#features" className="font-body text-body-sm text-on-surface-variant transition-colors duration-200 hover:text-charcoal">
              Features
            </a>
            <a href="#privacy" className="font-body text-body-sm text-on-surface-variant transition-colors duration-200 hover:text-charcoal">
              Privacy
            </a>
            <a href="#faq" className="font-body text-body-sm text-on-surface-variant transition-colors duration-200 hover:text-charcoal">
              FAQ
            </a>
          </nav>
          <p className="font-body text-body-sm text-on-surface-variant">Made with love in Kerala</p>
        </div>
      </footer>
    </div>
  );
}
