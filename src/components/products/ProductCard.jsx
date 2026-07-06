import { useState } from "react";
import { Eye, MessageCircle, Star } from "lucide-react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import {
  createWhatsAppOrderMessage,
  createWhatsAppUrl,
} from "../../utils/whatsapp";
import SmartImage from "../ui/SmartImage";
import QuickViewModal from "./QuickViewModal";

export default function ProductCard({ product }) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const whatsappUrl = createWhatsAppUrl(createWhatsAppOrderMessage(product));
  const badges = [
    product.isNew && "New",
    product.isTrending && "Trending",
    product.discount > 0 && `${product.discount}% Off`,
  ].filter(Boolean);

  return (
    <>
      <article className="group flex h-full flex-col rounded-2xl bg-white transition duration-300 md:hover:-translate-y-1 md:hover:shadow-[0_18px_45px_rgba(0,0,0,.07)]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-stone-100">
          <Link to={`/product/${product.id}`} className="block h-full">
            <SmartImage
              src={product.images[0]}
              alt={product.name}
              containerClassName="h-full w-full"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
          </Link>
          <div className="absolute top-3 left-3 flex max-w-[calc(100%-4rem)] flex-wrap gap-1.5">
            {badges.slice(0, 2).map((badge, index) => (
              <span
                key={badge}
                className={`rounded-full px-2.5 py-1 text-[9px] font-bold tracking-wider uppercase ${index === 0 ? "bg-charcoal text-white" : "bg-white text-charcoal"}`}
              >
                {badge}
              </span>
            ))}
          </div>
          <button
            onClick={() => setQuickViewOpen(true)}
            className="absolute right-2.5 bottom-2.5 left-2.5 flex min-h-11 translate-y-2 items-center justify-center gap-2 rounded-full bg-white/95 px-3 text-xs font-semibold opacity-0 shadow-lg backdrop-blur transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100 max-md:translate-y-0 max-md:opacity-100 sm:right-3 sm:bottom-3 sm:left-3"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye size={15} /> Quick View
          </button>
        </div>
        <div className="flex flex-1 flex-col px-1 pt-4 pb-2 sm:p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[9px] font-medium tracking-[.14em] text-black/40 uppercase sm:text-[10px]">
              {product.category}
            </p>
            <span className="flex items-center gap-1 text-xs font-medium">
              <Star size={12} className="fill-accent text-accent" />
              {product.rating}
            </span>
          </div>
          <Link to={`/product/${product.id}`} className="min-h-12">
            <h3 className="mt-2 line-clamp-2 text-sm font-medium group-hover:text-accent sm:text-base">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1.5 text-sm font-semibold sm:mt-2 sm:text-base">
            ₹{product.price.toLocaleString("en-IN")}{" "}
            {product.oldPrice && (
              <span className="ml-1 text-[10px] font-normal text-black/35 line-through sm:ml-2 sm:text-sm">
                ₹{product.oldPrice.toLocaleString("en-IN")}
              </span>
            )}
          </p>
          <div className="mt-3 flex min-h-7 flex-wrap gap-1.5">
            {product.sizes.slice(0, 4).map((size) => (
              <span
                key={size}
                className="grid min-w-7 place-items-center rounded-md border border-black/10 px-1.5 py-1 text-[10px] text-black/55"
              >
                {size}
              </span>
            ))}
            {product.sizes.length > 4 && (
              <span className="py-1 text-[10px] text-black/40">
                +{product.sizes.length - 4}
              </span>
            )}
          </div>
          <div className="mt-3 grid gap-2 sm:mt-4 sm:grid-cols-2">
            <Link
              to={`/product/${product.id}`}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-black/15 px-2 text-[10px] font-semibold hover:border-charcoal sm:px-3 sm:text-[11px]"
            >
              View Details
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => toast.success("Opening WhatsApp...")}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-charcoal px-2 text-[10px] font-semibold text-white hover:bg-accent sm:px-3 sm:text-[11px]"
            >
              <MessageCircle size={14} /> Buy Now
            </a>
          </div>
        </div>
      </article>
      {quickViewOpen && (
        <QuickViewModal
          product={product}
          onClose={() => setQuickViewOpen(false)}
        />
      )}
    </>
  );
}
