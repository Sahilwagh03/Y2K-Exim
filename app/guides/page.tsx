import type { Metadata } from "next";
import GuidesClient from "@/components/pages/GuidesClient";
import { COMPANY_CONTACT } from "@/constants/contact";

export const metadata: Metadata = {
  title: "Free Export Guides from our Reels | Y2K Exim",
  description:
    "Free step-by-step export guides from Y2K Exim's Instagram reels: export documents, packing, CBM, IGST refund, onion powder export and more.",
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    title: "Free Export Guides | Y2K Exim",
    description: "Reel mein jo guide boli thi, yahan milegi. Free PDF guides for exporters.",
    url: "https://www.y2kexim.com/guides",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function GuidesPage() {
  return <GuidesClient whatsappUrl={COMPANY_CONTACT.whatsappUrl} />;
}
