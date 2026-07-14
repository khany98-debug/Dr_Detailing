import Link from "next/link";

export default function NotFound() {
  return (
    <section className="site-shell flex min-h-screen flex-col items-start justify-center py-32">
      <p className="eyebrow">404 · Not found</p>
      <h1 className="display-lg mt-8 max-w-[10ch]">This road ends here.</h1>
      <p className="text-readable mt-7 max-w-lg text-base leading-8">
        The page may have moved, but the detailing work is still right where it should
        be.
      </p>
      <Link
        href="/"
        className="gold-button mt-9 inline-flex min-h-12 items-center rounded-full px-6 text-[0.68rem] font-bold tracking-[0.12em] uppercase"
      >
        Return home
      </Link>
    </section>
  );
}
