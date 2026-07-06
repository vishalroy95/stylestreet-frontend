import { useState } from "react";
import toast from "react-hot-toast";
import {
  ArrowRight,
  ChevronDown,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { CONTACT_DETAILS, STORE_ADDRESS } from "../constants/site";
import { createWhatsAppUrl, openWhatsApp } from "../utils/whatsapp";
import PageMeta from "../components/common/PageMeta";

const contactItems = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: CONTACT_DETAILS.phoneDisplay,
    detail: "Fastest way to reach us",
    href: createWhatsAppUrl(),
  },
  {
    icon: Phone,
    title: "Phone",
    value: CONTACT_DETAILS.phoneDisplay,
    detail: "Call during business hours",
    href: `tel:${CONTACT_DETAILS.phoneHref}`,
  },
  {
    icon: Mail,
    title: "Email",
    value: CONTACT_DETAILS.email,
    detail: "We reply within one business day",
    href: `mailto:${CONTACT_DETAILS.email}`,
  },
  {
    icon: MapPin,
    title: "Store Address",
    value: STORE_ADDRESS.line,
    detail: "Visit our local boutique",
    href: "#store-location",
  },
  {
    icon: Clock3,
    title: "Business Hours",
    value: CONTACT_DETAILS.businessHours,
    detail: "Sunday by appointment",
  },
];

const faqs = [
  {
    question: "How can I place an order?",
    answer:
      "Choose a product, select the available size and color, then tap “Order on WhatsApp.” We will confirm stock, delivery details, and your order personally in the chat.",
  },
  {
    question: "Can I confirm size before ordering?",
    answer:
      "Absolutely. Send us your usual size or measurements on WhatsApp, and our team will help you choose the most suitable fit before confirming your order.",
  },
  {
    question: "Is cash on delivery available?",
    answer:
      "Cash on delivery availability depends on your delivery location and order value. Message us with your PIN code, and we will confirm the available payment options.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Local orders typically arrive within 1–3 business days. Delivery timelines for other locations are shared clearly on WhatsApp before you confirm.",
  },
  {
    question: "Can I exchange products?",
    answer:
      "Eligible unworn products can be exchanged according to our exchange policy. Contact us promptly with your order details, and our team will guide you through the process.",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleChange = (event) =>
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (!form.phone.trim()) {
      toast.error("Please enter your phone number");
      return;
    }
    if (!form.message.trim()) {
      toast.error("Please enter a message");
      return;
    }
    const message = [
      `Hello StyleStreet!`,
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Message: ${form.message}`,
      "",
      "Please get back to me when convenient.",
    ].join("\n");
    toast.success("Opening WhatsApp chat...");
    openWhatsApp(message);
  };

  return (
    <>
      <PageMeta
        title="Contact Us"
        description="Contact StyleStreet for product sizing, availability, delivery, and easy WhatsApp ordering."
      />
      <section className="container-page py-4 sm:py-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-charcoal px-6 py-16 text-white sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <div className="absolute -top-28 -right-20 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />
          <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full border border-white/10" />
          <div className="relative max-w-3xl">
            <p className="text-xs font-semibold tracking-[.26em] text-[#d9c18a] uppercase">
              We’re here to help
            </p>
            <h1 className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-6xl lg:text-7xl">
              Get in Touch
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
              Have a question about size, availability, or delivery? Chat with
              us directly on WhatsApp.
            </p>
            <a
              href={createWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#1f9d55] px-6 py-3 text-sm font-semibold text-white hover:bg-[#188447]"
            >
              <MessageCircle size={18} /> Start a conversation
            </a>
          </div>
        </div>
      </section>

      <section className="container-page section-space">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {contactItems.map((item) => (
            <ContactCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section className="container-page pb-14 sm:pb-20">
        <div className="grid overflow-hidden rounded-[2rem] border border-black/8 lg:grid-cols-[.85fr_1.15fr]">
          <div className="bg-accent-light p-7 sm:p-10 lg:p-12">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-white text-accent shadow-sm">
              <Send size={21} />
            </div>
            <p className="eyebrow mt-7">Send an enquiry</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Tell us how we can help
            </h2>
            <p className="mt-4 text-sm leading-7 text-black/55">
              Complete the form and we’ll open WhatsApp with your message ready
              to send. Nothing is submitted to a server.
            </p>
            <div className="mt-8 rounded-2xl bg-white/70 p-5">
              <p className="text-xs font-semibold">Quick response promise</p>
              <p className="mt-2 text-xs leading-5 text-black/45">
                During business hours, we usually reply within a few minutes.
              </p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="p-7 sm:p-10 lg:p-12">
            <div className="grid gap-5">
              <Field
                label="Your name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
              <Field
                label="Phone number"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter your WhatsApp number"
              />
              <label>
                <span className="text-sm font-semibold">Message</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Ask about sizing, stock, delivery, or anything else..."
                  className="mt-2 w-full resize-none rounded-2xl border border-black/10 px-4 py-3 text-sm outline-none transition placeholder:text-black/30 focus:border-charcoal"
                />
              </label>
              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-4 text-sm font-semibold text-white hover:bg-accent"
              >
                <MessageCircle size={18} /> Continue on WhatsApp
              </button>
              <p className="text-center text-[11px] text-black/40">
                Your details remain in your browser until WhatsApp opens.
              </p>
            </div>
          </form>
        </div>
      </section>

      <section id="store-location" className="container-page pb-14 sm:pb-20">
        <div className="mb-7">
          <p className="eyebrow">Come say hello</p>
          <h2 className="page-title">Store Location</h2>
        </div>
        <div className="relative grid min-h-[390px] place-items-center overflow-hidden rounded-[2rem] bg-[#e9e6df]">
          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "linear-gradient(#b9b4aa 1px, transparent 1px), linear-gradient(90deg, #b9b4aa 1px, transparent 1px)",
              backgroundSize: "46px 46px",
            }}
          />
          <div className="absolute top-[22%] left-[18%] h-1/2 w-[70%] rotate-[-8deg] rounded-full border-[18px] border-white/70" />
          <div className="relative max-w-sm rounded-3xl bg-white p-7 text-center shadow-2xl shadow-black/10">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-charcoal text-white">
              <MapPin size={24} />
            </div>
            <h3 className="mt-5 text-xl font-semibold">StyleStreet Boutique</h3>
            <p className="mt-2 text-sm leading-6 text-black/50">
              Fashion Market, New Delhi, India
            </p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-charcoal"
            >
              Get directions <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#faf9f7]">
        <div className="container-page section-space">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Good to know</p>
            <h2 className="page-title">Frequently asked questions</h2>
            <p className="mt-4 text-sm leading-6 text-black/55">
              A few quick answers before you message us.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-3xl divide-y divide-black/8 rounded-3xl border border-black/8 bg-white px-5 sm:px-8">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group py-6"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold">
                  <span>{faq.question}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-stone-100">
                    <ChevronDown
                      size={16}
                      className="transition group-open:rotate-180"
                    />
                  </span>
                </summary>
                <p className="max-w-2xl pt-4 text-sm leading-7 text-black/55">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-accent px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <Sparkles className="mx-auto text-white/70" size={24} />
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
            Still have a question?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
            Our team is ready with friendly, personal help—just like visiting
            your local boutique.
          </p>
          <a
            href={createWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-charcoal hover:bg-charcoal hover:text-white"
          >
            <MessageCircle size={18} /> Start WhatsApp Chat
          </a>
        </div>
      </section>
    </>
  );
}

function ContactCard({ icon: Icon, title, value, detail, href }) {
  const content = (
    <>
      <div className="grid h-11 w-11 place-items-center rounded-full bg-accent-light text-accent transition group-hover:bg-accent group-hover:text-white">
        <Icon size={20} />
      </div>
      <h3 className="mt-5 text-sm font-semibold">{title}</h3>
      <p className="mt-2 break-words text-sm text-black/65">{value}</p>
      <p className="mt-1 text-xs leading-5 text-black/40">{detail}</p>
    </>
  );
  return href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="group rounded-2xl border border-black/8 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5"
    >
      {content}
    </a>
  ) : (
    <article className="group rounded-2xl border border-black/8 p-5">
      {content}
    </article>
  );
}

function Field({ label, ...props }) {
  return (
    <label>
      <span className="text-sm font-semibold">{label}</span>
      <input
        {...props}
        className="mt-2 w-full rounded-2xl border border-black/10 px-4 py-3 text-sm outline-none transition placeholder:text-black/30 focus:border-charcoal"
      />
    </label>
  );
}
