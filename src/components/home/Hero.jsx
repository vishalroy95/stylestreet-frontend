import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { createWhatsAppUrl } from "../../utils/whatsapp";
import Button from "../ui/Button";
import SmartImage from "../ui/SmartImage";

export default function Hero() {
  return (
    <section className="container-page py-4 sm:py-6">
      <div className="grid overflow-hidden rounded-[2rem] bg-[#f3efe7] lg:min-h-[650px] lg:grid-cols-[1.05fr_.95fr]">
        <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16 xl:px-20">
          <p className="eyebrow">New season · Curated for you</p>
          <h1 className="mt-5 max-w-2xl text-4xl leading-[1.08] font-semibold tracking-[-.04em] sm:text-6xl xl:text-7xl">
            Upgrade Your Everyday Style
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-black/60 sm:text-lg">
            Discover premium outfits made for comfort, confidence, and modern
            fashion.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/products">
              Shop Collection <ArrowRight size={18} />
            </Button>
            <a
              href={createWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-charcoal px-6 text-sm font-semibold hover:bg-white"
            >
              <MessageCircle size={18} /> Order on WhatsApp
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-5 gap-y-3">
            {[
              "Premium Fabric",
              "Easy WhatsApp Ordering",
              "Fast Local Delivery",
            ].map((item) => (
              <span
                key={item}
                className="flex items-center gap-2 text-xs font-medium text-black/60"
              >
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-accent">
                  <Check size={12} strokeWidth={3} />
                </span>
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="relative min-h-[380px] overflow-hidden sm:min-h-[420px] lg:min-h-full">
          <SmartImage
            src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1100&q=85"
            alt="Model wearing the latest StyleStreet fashion collection"
            loading="eager"
            containerClassName="absolute inset-0 h-full w-full"
            className="transition duration-700 hover:scale-[1.02]"
          />
          <div className="absolute right-5 bottom-5 rounded-2xl bg-white/90 px-5 py-4 shadow-xl backdrop-blur">
            <p className="text-[10px] tracking-[.2em] text-black/45 uppercase">
              Just dropped
            </p>
            <p className="mt-1 font-semibold">The Everyday Edit</p>
          </div>
        </div>
      </div>
    </section>
  );
}
