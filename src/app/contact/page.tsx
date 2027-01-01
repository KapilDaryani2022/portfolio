import type { Metadata } from "next";

import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Contact | Kapil Daryani",
  description:
    "Get in touch with Kapil Daryani, Frontend Engineer in Ahmedabad, about projects, job opportunities or freelance work in React.js, Next.js and React Native.",
  alternates: {
    canonical: "/contact",
  },
};

const channels = [
  {
    label: "Email",
    value: "kapildaryani5802@gmail.com",
    href: "mailto:kapildaryani5802@gmail.com",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  },
  {
    label: "Based in",
    value: "Ahmedabad, India",
    icon: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kapildaryani/" },
  { label: "GitHub", href: "https://github.com/KapilDaryani2022" },
  { label: "Instagram", href: "https://www.instagram.com/kapil_daryani05/" },
];

export default function ContactPage() {
  return (
    <main className="listing-page contact-page">
      <section className="pp-hero">
        <div className="container">
          <p className="pp-eyebrow">{"< Say hello />"}</p>
          <h1>
            Let&apos;s <span>connect</span>
          </h1>
          <p className="pp-intro">
            My inbox is always open for chats about web development, product ideas, or just
            to say hi. I&apos;ll try my best to get back to you!
          </p>
        </div>
      </section>

      <section className="contact-main">
        <div className="container">
          <div className="contact-layout">
            <aside className="contact-info">
              <ul className="contact-channels">
                {channels.map((channel) => {
                  const content = (
                    <>
                      <span className="contact-channel__icon">
                        <svg
                          viewBox="0 0 24 24"
                          width="20"
                          height="20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          {channel.icon}
                        </svg>
                      </span>
                      <span>
                        <small>{channel.label}</small>
                        {channel.value}
                      </span>
                    </>
                  );
                  return (
                    <li key={channel.label}>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={channel.href.startsWith("http") ? "_blank" : undefined}
                          rel="noreferrer"
                        >
                          {content}
                        </a>
                      ) : (
                        <div>{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
              <div className="contact-socials">
                <p className="case-label">Find me online</p>
                <div>
                  {socials.map((social) => (
                    <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                      {social.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </aside>

            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
