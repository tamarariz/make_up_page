import { createClient } from "next-sanity";

import { apiVersion, dataset, hasSanityConfig, projectId } from "./env";

export const sanityClient = hasSanityConfig
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: process.env.NODE_ENV === "production",
      token: process.env.SANITY_API_READ_TOKEN
    })
  : null;
