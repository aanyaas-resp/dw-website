import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Digital World",
  description: "How Digital World handles information submitted through this website.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <section>
        <h2 className="font-serif text-2xl text-zinc-900">Information you provide</h2>
        <p className="mt-2">
          You may choose to provide your name, email address, phone number, and project details
          through an enquiry form or by contacting us directly. Please do not include sensitive
          personal information in an enquiry.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-2xl text-zinc-900">How enquiries are handled</h2>
        <p className="mt-2">
          Submitting an enquiry form opens WhatsApp with a pre-filled message containing the
          details you entered. Opening that link shares its contents with WhatsApp; the message
          is sent to Digital World only if you choose to send it in WhatsApp. WhatsApp processes
          information under its own privacy policy.
        </p>
        <p className="mt-3">
          The website does not send enquiry form submissions to a Digital World website database.
          If you use an email or phone link, your email or calling application and its provider
          handle that communication.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-2xl text-zinc-900">Use of information and external websites</h2>
        <p className="mt-2">
          Information you send to us is used to respond to your enquiry and discuss requested
          services. This website also links to third-party websites and social platforms. Their
          privacy policies govern information you provide directly to them.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-2xl text-zinc-900">Contact</h2>
        <p className="mt-2">
          For privacy questions, email{" "}
          <a className="text-pink-brand underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </section>
    </LegalPage>
  );
}
