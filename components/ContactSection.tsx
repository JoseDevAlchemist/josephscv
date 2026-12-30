import { contact } from "@/lib/projects";

export function ContactSection({ id }: { id?: string }) {
  return (
    <section className="section contact-section" id={id}>
      <div className="container">
        <h2>Have a project in mind? Let&apos;s talk.</h2>
        <div className="button-row">
          <a
            className="button button-primary"
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <a
            className="button"
            href={contact.telegram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Telegram
          </a>
          <a className="button" href={`mailto:${contact.email}`}>
            Email
          </a>
        </div>
        <p className="contact-details">
          {contact.phoneDisplay}
          <br />
          {contact.email}
        </p>
      </div>
    </section>
  );
}
