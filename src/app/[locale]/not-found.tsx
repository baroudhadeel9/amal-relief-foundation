import Link from "next/link";

export default function LocaleNotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="text-xs font-bold tracking-widest uppercase text-sage">404</p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">
        Page Not Found · الصفحة غير موجودة
      </h1>
      <p className="mt-4 text-base text-muted">
        The requested page could not be found. Return to the Amal Relief and Renewal Foundation homepage in English or Arabic.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/en"
          className="inline-flex min-h-[44px] items-center rounded-md bg-forest px-6 py-2.5 text-sm font-semibold text-white hover:bg-forest-deep"
        >
          English Home
        </Link>
        <Link
          href="/ar"
          className="inline-flex min-h-[44px] items-center rounded-md border border-sand-border bg-white px-6 py-2.5 text-sm font-semibold text-forest hover:bg-cream"
        >
          الرئيسية (العربية)
        </Link>
      </div>
    </section>
  );
}
