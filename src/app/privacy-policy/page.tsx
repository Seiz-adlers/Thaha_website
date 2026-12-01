import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Thaha Enterprises handles the information you share when you contact us.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" image="material/grey-cobble-stock" accent="granite" pattern="bands" />
      <section className="py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl space-y-8 text-[1.02rem] leading-relaxed text-stone [&_h2]:display [&_h2]:text-3xl [&_h2]:text-ink">
            <p>This policy explains what information {site.name} receives when you contact us through this website, and how it is used.</p>
            <div>
              <h2>Information you share</h2>
              <p className="mt-3">
                When you send an enquiry, the details you enter (such as your name, phone number, email, project location and requirements) are passed to us
                through WhatsApp or email. This website does not store enquiry details on its own servers.
              </p>
            </div>
            <div>
              <h2>How we use it</h2>
              <p className="mt-3">We use your details only to respond to your enquiry, prepare quotations and carry out the work you request. We do not sell or share your information with third parties for marketing.</p>
            </div>
            <div>
              <h2>Third-party services</h2>
              <p className="mt-3">Messages sent through WhatsApp or email are also subject to the privacy policies of those services.</p>
            </div>
            <div>
              <h2>Contact</h2>
              <p className="mt-3">
                For any question about your information, or to ask us to delete it, email{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-ink underline underline-offset-2">{site.email}</a> or call {site.phone}.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
