import { useState } from "react";
import { Menu, MessageCircle, Search, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { navLinks } from "../../data/navigation";
import SearchOverlay from "../common/SearchOverlay";
import { BRAND_NAME } from "../../constants/site";
import { createWhatsAppUrl } from "../../utils/whatsapp";

const linkClass = ({ isActive }) =>
  `text-sm font-medium hover:text-accent ${isActive ? "text-accent" : "text-charcoal"}`;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur">
        <div className="bg-charcoal px-4 py-2 text-center text-[10px] tracking-wide text-white sm:text-xs">
          Free delivery on orders above ₹1,999
        </div>
        <div className="container-page flex h-16 items-center justify-between gap-3 sm:h-18 sm:gap-6">
          <Link
            to="/"
            className="text-xl font-bold tracking-tight sm:text-2xl"
            aria-label={`${BRAND_NAME} home`}
          >
            Style<span className="text-accent">Street</span>
          </Link>
          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <NavLink key={link.label} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full hover:bg-accent-light"
              aria-label="Search products"
            >
              <Search size={20} />
            </button>
            <a
              href={createWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="grid h-11 w-11 place-items-center rounded-full bg-[#1f9d55] text-white hover:bg-[#188447] sm:hidden"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle size={20} />
            </a>
            <a
              href={createWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="hidden min-h-11 items-center gap-2 rounded-full bg-charcoal px-5 py-2 text-sm font-medium text-white hover:-translate-y-0.5 hover:bg-accent sm:flex"
            >
              <MessageCircle size={17} /> WhatsApp
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="grid h-11 w-11 place-items-center rounded-full hover:bg-accent-light lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            id="mobile-navigation"
            className="container-page grid animate-[slideDown_.2s_ease-out] gap-1 border-t border-black/5 py-3 shadow-[0_18px_30px_rgba(0,0,0,.08)] lg:hidden"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-11 items-center rounded-xl px-4 text-sm font-medium hover:bg-accent-light ${isActive ? "bg-accent-light text-accent" : ""}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <a
              href={createWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-charcoal px-4 py-3 text-sm font-medium text-white hover:bg-accent"
            >
              <MessageCircle size={17} /> Order on WhatsApp
            </a>
          </nav>
        )}
      </header>
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </>
  );
}
