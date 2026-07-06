import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  HeartHandshake,
  MessageCircle,
  Shirt,
  Sparkles,
  Star,
  Tags,
  TrendingUp,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageMeta from "../components/common/PageMeta";
import { createWhatsAppUrl } from "../utils/whatsapp";
import SmartImage from "../components/ui/SmartImage";

const values = [
  {
    icon: BadgeCheck,
    title: "Premium Quality",
    text: "Thoughtfully selected fabrics and finishes made to feel good and last.",
  },
  {
    icon: TrendingUp,
    title: "Latest Trends",
    text: "Fresh, wearable styles curated for modern Indian wardrobes.",
  },
  {
    icon: MessageCircle,
    title: "Easy Ordering",
    text: "Choose your favourite and complete your order in a simple WhatsApp chat.",
  },
  {
    icon: HeartHandshake,
    title: "Friendly Support",
    text: "Real, personal guidance for sizing, styling, and every order question.",
  },
  {
    icon: Clock3,
    title: "Fast Response",
    text: "Quick replies and clear updates from selection through local delivery.",
  },
  {
    icon: Tags,
    title: "Affordable Pricing",
    text: "Premium-looking fashion at honest prices designed for everyday life.",
  },
];

const stats = [
  { value: "500+", label: "Happy Customers" },
  { value: "100+", label: "Products" },
  { value: "20+", label: "Categories" },
  { value: "4.8", label: "Customer Rating", icon: Star },
];

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us"
        description="Discover StyleStreet's mission to make premium fashion personal, affordable, and easy to order through WhatsApp."
      />
      <section className="container-page py-4 sm:py-6">
        <div className="relative min-h-[520px] overflow-hidden rounded-[2rem] bg-charcoal sm:min-h-[610px]">
          <SmartImage
            src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1800&q=85"
            alt="StyleStreet modern fashion collection"
            loading="eager"
            containerClassName="absolute inset-0 h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/15" />
          <div className="relative flex min-h-[520px] max-w-3xl flex-col justify-center px-6 text-white sm:min-h-[610px] sm:px-12 lg:px-20">
            <p className="text-xs font-semibold tracking-[.26em] text-[#d9c18a] uppercase">
              Meet StyleStreet
            </p>
            <h1 className="mt-5 text-4xl leading-tight font-semibold tracking-[-.04em] sm:text-6xl lg:text-7xl">
              Fashion Made Simple
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
              StyleStreet brings premium, comfortable, and affordable clothing
              with easy WhatsApp ordering.
            </p>
            <Link
              to="/products"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-charcoal hover:bg-accent hover:text-white"
            >
              Discover our collection <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page section-space">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-stone-100">
              <SmartImage
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=85"
                alt="StyleStreet boutique interior"
                containerClassName="h-full w-full"
              />
            </div>
            <div className="absolute -right-3 -bottom-5 max-w-48 rounded-2xl bg-white p-5 shadow-xl sm:right-6">
              <Sparkles size={20} className="text-accent" />
              <p className="mt-3 text-sm font-semibold">Curated with care</p>
              <p className="mt-1 text-xs leading-5 text-black/45">
                Modern fashion with a personal boutique touch.
              </p>
            </div>
          </div>
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="page-title">
              A better way to find your everyday style
            </h2>
            <div className="mt-7 space-y-5 text-base leading-8 text-black/60">
              <p>
                StyleStreet began with a straightforward belief: modern clothing
                should look refined, feel comfortable, and remain within reach.
                We curate versatile pieces that fit real wardrobes—from
                effortless daily essentials to looks made for memorable
                occasions.
              </p>
              <p>
                Quality sits at the heart of every selection. We pay attention
                to fabric, finish, fit, and wearability, balancing current
                trends with pieces you will reach for beyond a single season.
              </p>
              <p>
                Our WhatsApp-first approach brings the warmth of a trusted local
                boutique online. Instead of navigating a complicated checkout,
                you can ask questions, receive sizing help, confirm
                availability, and place your order directly with a real person.
              </p>
            </div>
            <div className="mt-8 grid gap-4 border-t border-black/8 pt-7 sm:grid-cols-2">
              <StoryPoint
                icon={Shirt}
                title="Wearable curation"
                text="Selected for comfort and versatility"
              />
              <StoryPoint
                icon={Users}
                title="Personal service"
                text="A local store experience, wherever you are"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-accent-light">
        <div className="container-page py-14 sm:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white text-accent shadow-sm">
              <Sparkles size={22} />
            </div>
            <p className="eyebrow mt-6">Our mission</p>
            <h2 className="mt-4 text-2xl leading-snug font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              “To make fashion shopping easy, personal, and accessible through
              direct WhatsApp ordering.”
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-black/55 sm:text-base">
              Less friction, more conversation—and style that feels genuinely
              yours.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page section-space">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Made around you</p>
          <h2 className="page-title">Why customers love us</h2>
          <p className="mt-4 text-sm leading-6 text-black/55 sm:text-base">
            The details that turn a simple purchase into a better fashion
            experience.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <ValueCard key={value.title} {...value} />
          ))}
        </div>
      </section>

      <section className="container-page pb-14 sm:pb-20">
        <div className="overflow-hidden rounded-[2rem] bg-charcoal text-white">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map(({ value, label, icon: Icon }, index) => (
              <div
                key={label}
                className={`px-4 py-9 text-center sm:py-12 ${index % 2 ? "border-l border-white/10" : ""} ${index > 1 ? "border-t border-white/10 lg:border-t-0 lg:border-l" : ""}`}
              >
                <p className="flex items-center justify-center gap-2 text-3xl font-semibold tracking-tight sm:text-5xl">
                  {value}
                  {Icon && (
                    <Icon size={22} className="fill-accent text-accent" />
                  )}
                </p>
                <p className="mt-2 text-xs text-white/50 sm:text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pb-16 sm:pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#b4975a] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div className="absolute -top-24 -left-16 h-64 w-64 rounded-full border border-white/15" />
          <div className="absolute -right-16 -bottom-28 h-72 w-72 rounded-full border border-white/15" />
          <div className="relative">
            <p className="text-xs font-semibold tracking-[.24em] text-white/70 uppercase">
              Your next look is waiting
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Ready to upgrade your wardrobe?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
              Explore our latest collection or chat with us for personal
              recommendations.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-charcoal hover:bg-charcoal hover:text-white"
              >
                Shop Collection <ArrowRight size={17} />
              </Link>
              <a
                href={createWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/50 px-6 py-3 text-sm font-semibold hover:bg-white hover:text-charcoal"
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function StoryPoint({ icon: Icon, title, text }) {
  return (
    <div className="flex gap-3">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-light text-accent">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="mt-1 text-xs leading-5 text-black/45">{text}</p>
      </div>
    </div>
  );
}

function ValueCard({ icon: Icon, title, text }) {
  return (
    <article className="group rounded-2xl border border-black/8 p-6 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-xl hover:shadow-black/5">
      <div className="grid h-11 w-11 place-items-center rounded-full bg-accent-light text-accent transition group-hover:bg-accent group-hover:text-white">
        <Icon size={20} />
      </div>
      <h3 className="mt-5 font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-black/55">{text}</p>
    </article>
  );
}
