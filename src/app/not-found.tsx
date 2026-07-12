import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-narrow flex min-h-[76svh] flex-col justify-center pt-32 text-center">
      <p className="eyebrow mx-auto">404</p>
      <h1 className="section-heading mt-4">This page is out of frame.</h1>
      <p className="subheading mx-auto mt-5 max-w-xl">The link may have moved, but the portfolio and booking pages are still close by.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/portfolio" className="button-base button-dark focus-ring">View Portfolio</Link>
        <Link href="/contact" className="button-base button-outline focus-ring">Book</Link>
      </div>
    </section>
  );
}
