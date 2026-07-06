import {
  ArrowRight,
  BadgeCheck,
  Camera,
  MapPin,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Star,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import Hero from "../components/home/Hero";
import ProductCard from "../components/products/ProductCard";
import Button from "../components/ui/Button";
import SmartImage from "../components/ui/SmartImage";
import SectionHeading from "../components/ui/SectionHeading";
import {
  categories,
  collections,
  galleryImages,
  reviews,
} from "../data/homeData";
import { products } from "../data/products";
import PageMeta from "../components/common/PageMeta";

const benefits = [
  {
    icon: MessageCircle,
    title: "Easy WhatsApp Orders",
    text: "Order in a few friendly messages—no complicated checkout.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Clothing",
    text: "Carefully selected fabrics, finishes, and dependable fits.",
  },
  {
    icon: Ruler,
    title: "Size Assistance",
    text: "Personal guidance to help you choose your best size.",
  },
  {
    icon: Zap,
    title: "Fast Response",
    text: "Quick replies from a real person who knows the collection.",
  },
  {
    icon: MapPin,
    title: "Local Delivery",
    text: "Fast and reliable delivery throughout the local area.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Conversation",
    text: "Your order details stay private within your WhatsApp chat.",
  },
];

export default function HomePage() {
  return (
    <>
      <PageMeta
        title="Premium Fashion & Clothing"
        description="Shop premium, comfortable, and affordable clothing from StyleStreet with easy WhatsApp ordering."
      />
      <Hero />

      <section className="container-page section-space">
        <SectionHeading
          eyebrow="Find your look"
          title="Shop by category"
          description="Curated collections for every mood, moment, and wardrobe."
          linkText="Explore all"
        />
        <div className="mt-9 grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
      </section>

      <section className="bg-[#faf9f7]">
        <div className="container-page section-space">
          <SectionHeading
            eyebrow="Freshly added"
            title="New arrivals"
            description="Eight new reasons to refresh your wardrobe."
            linkText="Shop all arrivals"
            to="/products?collection=new"
          />
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-12 sm:py-16">
        <div className="relative overflow-hidden rounded-[2rem] bg-charcoal px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
          <div className="absolute -top-28 -right-20 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />
          <div className="absolute right-4 bottom-0 hidden text-[12rem] leading-none font-bold text-white/[.025] lg:block">
            20%
          </div>
          <div className="relative max-w-2xl">
            <p className="text-xs font-semibold tracking-[.24em] text-accent uppercase">
              Limited time offer
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Flat 20% Off on Summer Collection
            </h2>
            <p className="mt-4 text-sm leading-6 text-white/60 sm:text-base">
              Lighter fabrics, effortless silhouettes, and standout summer
              style—now at a better price.
            </p>
            <Button to="/products?sale=true" variant="light" className="mt-7">
              Explore Sale <ArrowRight size={17} />
            </Button>
          </div>
        </div>
      </section>

      <section className="container-page section-space pt-8">
        <SectionHeading
          eyebrow="Dress for the moment"
          title="Trending collections"
          description="Four distinct moods. One wardrobe that does it all."
        />
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((collection) => (
            <CollectionCard key={collection.name} collection={collection} />
          ))}
        </div>
      </section>

      <section className="bg-accent-light">
        <div className="container-page section-space">
          <SectionHeading
            eyebrow="The StyleStreet difference"
            title="Why choose us"
            description="Great clothes are only half the experience. We make everything around them feel just as good."
            centered
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <BenefitCard key={benefit.title} {...benefit} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page section-space">
        <SectionHeading
          eyebrow="Loved locally"
          title="What our customers say"
          description="Real words from people building wardrobes they love."
          centered
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>
      </section>

      <section className="border-t border-black/5">
        <div className="container-page section-space">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Style inspiration"
              title="Follow our street"
              description="New drops, outfit ideas, and a little behind the scenes."
            />
            <a
              href="#instagram-gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold hover:text-accent"
            >
              <Camera size={18} /> @stylestreet
            </a>
          </div>
          <div
            id="instagram-gallery"
            className="mt-9 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
          >
            {galleryImages.map((image, index) => (
              <a
                key={image}
                href="#instagram-gallery"
                aria-label={`View StyleStreet Instagram post ${index + 1}`}
                className="group relative aspect-square overflow-hidden rounded-xl"
              >
                <SmartImage
                  src={image}
                  alt={`StyleStreet fashion inspiration ${index + 1}`}
                  containerClassName="h-full w-full"
                  className="transition duration-500 group-hover:scale-110"
                />
                <span className="absolute inset-0 grid place-items-center bg-black/0 text-white opacity-0 transition group-hover:bg-black/35 group-hover:opacity-100">
                  <Camera size={24} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function CategoryCard({ category }) {
  return (
    <Link
      to={`/products?category=${encodeURIComponent(category.name.toLowerCase())}`}
      className="group"
    >
      <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-stone-100">
        <SmartImage
          src={category.image}
          alt={category.name}
          containerClassName="h-full w-full"
          className="transition duration-500 group-hover:scale-105"
        />
      </div>
      <h3 className="mt-3 font-semibold group-hover:text-accent">
        {category.name}
      </h3>
      <p className="mt-1 text-xs text-black/50">{category.description}</p>
    </Link>
  );
}

function CollectionCard({ collection }) {
  return (
    <Link
      to={`/products?collection=${encodeURIComponent(collection.name.toLowerCase())}`}
      className="group relative min-h-[430px] overflow-hidden rounded-3xl bg-stone-200"
    >
      <SmartImage
        src={collection.image}
        alt={collection.name}
        containerClassName="absolute inset-0 h-full w-full"
        className="transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <p className="text-xs text-white/70">{collection.subtitle}</p>
        <div className="mt-2 flex items-center justify-between">
          <h3 className="text-2xl font-semibold">{collection.name}</h3>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-charcoal transition group-hover:bg-accent group-hover:text-white">
            <ArrowRight size={18} />
          </span>
        </div>
      </div>
    </Link>
  );
}

function BenefitCard({ icon: Icon, title, text }) {
  return (
    <article className="rounded-2xl border border-black/5 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5">
      <div className="grid h-11 w-11 place-items-center rounded-full bg-accent-light text-accent">
        <Icon size={21} />
      </div>
      <h3 className="mt-5 font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-black/55">{text}</p>
    </article>
  );
}

function ReviewCard({ review }) {
  return (
    <article className="rounded-3xl border border-black/8 p-7 sm:p-8">
      <div className="flex gap-1 text-accent" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} size={15} fill="currentColor" />
        ))}
      </div>
      <blockquote className="mt-5 text-base leading-7 text-black/65">
        “{review.text}”
      </blockquote>
      <div className="mt-7 border-t border-black/8 pt-5">
        <p className="font-semibold">{review.name}</p>
        <p className="mt-1 text-xs text-black/40">
          {review.location} · Verified customer
        </p>
      </div>
    </article>
  );
}
