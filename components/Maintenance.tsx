import Image from "next/image";
import { contact } from "@/lib/menu-data";

export default function Maintenance() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink px-5 py-16 text-cream">
      <section className="w-full max-w-xl text-center" aria-labelledby="maintenance-title">
        <Image
          src="/images/logo.png"
          alt="Bar Vegas"
          width={160}
          height={132}
          className="mx-auto h-auto w-32"
          priority
        />
        <p className="mt-8 font-display text-lg tracking-[0.2em] text-gold">BAR VEGAS · SKOKI</p>
        <h1 id="maintenance-title" className="mt-4 font-display text-4xl sm:text-5xl">
          Przerwa techniczna
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-cream/80">
          Pracujemy nad naszą stroną. Zapraszamy ponownie wkrótce!
        </p>
        <p className="mt-4 text-base text-cream/80">
          Skontaktuj się z nami telefonicznie lub odwiedź nas na Facebooku.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <a href={contact.phoneHref} className="rounded-sm bg-gold px-6 py-3 font-display text-lg text-ink transition hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
            Zadzwoń: {contact.phone}
          </a>
          <a href={contact.facebook} className="rounded-sm border border-gold px-6 py-3 font-display text-lg text-gold transition hover:bg-gold hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
            Facebook
          </a>
        </div>
      </section>
    </main>
  );
}
