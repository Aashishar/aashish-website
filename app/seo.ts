import type { Metadata } from "next";

const siteName = "Aashish Aryal";

export function pageMetadata({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title: `${title} | ${siteName}`,
      description,
      url: path,
      siteName,
      locale: "en_NP",
      images: [
        {
          url: "/me.jpg",
          width: 492,
          height: 507,
          alt: `${siteName}, mobile app developer in Nepal`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteName}`,
      description,
      images: ["/me.jpg"],
    },
  };
}
