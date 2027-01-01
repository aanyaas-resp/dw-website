import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions | Digital World",
  description: "Terms for using the Digital World website and contacting our team.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions">
      <section>
        <h2 className="font-serif text-2xl text-zinc-900">Using this website</h2>
        <p className="mt-2">
          This website shares general information about Digital World and its services. We may
          update or remove content at any time. Website information is not a service agreement;
          project scope, fees, delivery dates, and other commitments must be confirmed separately
          in writing.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-2xl text-zinc-900">Enquiries and submitted details</h2>
        <p className="mt-2">
          When you submit an enquiry form, the website opens WhatsApp with a pre-filled message
          containing the details you entered. Review the message before choosing whether to send
          it. WhatsApp’s own terms and privacy practices apply once you open that service.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-2xl text-zinc-900">Content and third-party links</h2>
        <p className="mt-2">
          Website content may not be copied or reused without permission. Client names, logos, and
          other third-party materials remain the property of their respective owners. Links to
          external websites are provided for convenience; Digital World does not control those
          websites or their content.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-2xl text-zinc-900">Contact</h2>
        <p className="mt-2">
          For questions about these terms, email{" "}
          <a className="text-pink-brand underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </section>
    </LegalPage>
  );
}
