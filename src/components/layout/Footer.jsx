import { Camera, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import {
  BRAND_NAME,
  CONTACT_DETAILS,
  SOCIAL_LINKS,
  STORE_ADDRESS,
} from "../../constants/site";
import { createWhatsAppUrl } from "../../utils/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="container-page grid gap-9 py-12 sm:grid-cols-2 sm:py-14 lg:grid-cols-4 lg:gap-10">
        <div>
          <Link
            to="/"
            className="text-2xl font-bold"
            aria-label={`${BRAND_NAME} home`}
          >
            Style<span className="text-accent">Street</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/65">
            Curated everyday fashion with an effortless ordering experience,
            delivered through WhatsApp.
          </p>
          <div className="mt-5 flex gap-2">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Follow StyleStreet on Instagram"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 hover:border-accent hover:text-accent"
            >
              <Camera size={18} />
            </a>
            <a
              href={createWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with StyleStreet on WhatsApp"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 hover:border-accent hover:text-accent"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
        <FooterColumn
          title="Quick Links"
          links={[
            ["Shop All", "/products"],
            ["About Us", "/about"],
            ["Contact", "/contact"],
            ["New Arrivals", "/products?collection=new"],
          ]}
        />
        <FooterColumn
          title="Categories"
          links={[
            ["Men", "/products?category=men"],
            ["Women", "/products?category=women"],
            ["New Arrivals", "/products?collection=new"],
            ["Sale", "/products?sale=true"],
          ]}
        />
        <div>
          <h3 className="font-semibold">Get in touch</h3>
          <div className="mt-5 grid gap-4 text-sm text-white/65">
            <p className="flex gap-3">
              <MapPin size={18} className="shrink-0 text-accent" />{" "}
              {STORE_ADDRESS.line}
            </p>
            <a
              href={`tel:${CONTACT_DETAILS.phoneHref}`}
              className="flex min-h-7 items-center gap-3 hover:text-white"
            >
              <Phone size={18} className="text-accent" />{" "}
              {CONTACT_DETAILS.phoneDisplay}
            </a>
            <a
              href={`mailto:${CONTACT_DETAILS.email}`}
              className="flex min-h-7 items-center gap-3 hover:text-white"
            >
              <Mail size={18} className="text-accent" /> {CONTACT_DETAILS.email}
            </a>
          </div>
          <a
            href={createWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:-translate-y-0.5 hover:bg-white hover:text-charcoal"
          >
            <MessageCircle size={17} /> Start an order
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/45">
        © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-4 grid text-sm text-white/65 sm:mt-5 sm:gap-1">
        {links.map(([label, to]) => (
          <li key={label}>
            <Link
              to={to}
              className="flex min-h-10 items-center hover:translate-x-1 hover:text-accent"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
