import Link from "next/link";

import { hasSanityConfig } from "@/sanity/env";
import StudioEntry from "./StudioEntry";

export default function StudioPage() {
  if (!hasSanityConfig) {
    return (
      <section className="container-narrow flex min-h-[80svh] flex-col justify-center pt-32">
        <p className="eyebrow">Sanity Studio</p>
        <h1 className="section-heading mt-4">CMS credentials are not configured yet.</h1>
        <p className="subheading mt-5">
          Add the Sanity environment variables from <code>.env.example</code>, restart the dev server, and this route will load the editable Studio.
        </p>
        <Link href="/" className="button-base button-dark focus-ring mt-8 w-fit">
          Back to Site
        </Link>
      </section>
    );
  }

  return <StudioEntry />;
}
