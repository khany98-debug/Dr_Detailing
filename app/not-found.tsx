import Link from "next/link";

export default function NotFound() {
  return (
    <section className="site-shell flex min-h-screen flex-col items-start justify-center py-32">
      <p className="eyebrow">404 · Not found</p>
      <h1 className="display-lg mt-8 max-w-[10ch]">This road ends here.</h1>
      <p className="mt-7 max-w-lg text-base leading-8 text-white/52">
        The page may have moved, but the detailing work is still right where it should
        be.
      </p>
      <Link
        href="/"
        className="mt-9 inline-flex min-h-12 items-center rounded-full bg-white px-6 text-[0.68rem] font-bold tracking-[0.12em] text-black uppercase"
      >
        Return home
      </Link>
    </section>
  );
}
