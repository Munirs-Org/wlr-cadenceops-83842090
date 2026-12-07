import type { Metadata } from "next";
import ContactHero from "../components/contact-hero";
import ContactSplitForm from "../components/contact-split-form";
import ContactBentoCards from "../components/contact-bento-cards";
import ContactFaqLinks from "../components/contact-faq-links";
import ContactCta from "../components/contact-cta";

export const metadata: Metadata = {
  title: "Contact Cadenceops by CadenceOps - Official Site",
  description:
    "Discover contact cadenceops with CadenceOps. Featuring verified standards, dedicated quality, and client care. Visit our pages online today.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactSplitForm />
      <ContactBentoCards />
      <ContactFaqLinks />
      <ContactCta />
    </>
  );
}
