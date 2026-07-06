import { MessageCircle, Star, X } from "lucide-react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import {
  createWhatsAppOrderMessage,
  createWhatsAppUrl,
} from "../../utils/whatsapp";
import ModalShell from "../common/ModalShell";
import SmartImage from "../ui/SmartImage";

export default function QuickViewModal({ product, onClose }) {
  const whatsappUrl = createWhatsAppUrl(createWhatsAppOrderMessage(product));

  return (
    <ModalShell
      onClose={onClose}
      labelledBy="quick-view-title"
      panelClassName="max-w-4xl"
    >
      <button
        onClick={onClose}
        className="absolute top-3 right-3 z-20 grid h-11 w-11 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur hover:bg-charcoal hover:text-white sm:top-4 sm:right-4"
        aria-label="Close quick view"
      >
        <X size={19} />
      </button>
      <div className="grid max-h-[94dvh] overflow-y-auto md:grid-cols-2 sm:max-h-[calc(100vh-3rem)]">
        <div className="h-64 bg-stone-100 sm:h-80 md:h-auto md:min-h-[560px]">
          <SmartImage
            src={product.images[0]}
            alt={product.name}
            loading="eager"
            containerClassName="h-full w-full"
          />
        </div>
        <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
          <p className="eyebrow">
            {product.category} · {product.gender}
          </p>
          <h2
            id="quick-view-title"
            className="mt-3 text-2xl font-semibold tracking-tight sm:text-4xl"
          >
            {product.name}
          </h2>
          <div className="mt-4 flex items-center gap-3">
            <span className="flex items-center gap-1 text-sm font-semibold">
              <Star size={14} className="fill-accent text-accent" />
              {product.rating}
            </span>
            <span className="text-xs text-emerald-700">
              ● {product.stockStatus}
            </span>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="text-xl font-semibold">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            <span className="text-sm text-black/35 line-through">
              ₹{product.oldPrice.toLocaleString("en-IN")}
            </span>
            {product.discount > 0 && (
              <span className="rounded-full bg-accent-light px-2.5 py-1 text-[10px] font-bold text-accent">
                {product.discount}% OFF
              </span>
            )}
          </div>
          <p className="mt-5 text-sm leading-6 text-black/55">
            {product.description}
          </p>
          <div className="mt-6">
            <p className="text-xs font-semibold">Available sizes</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <span
                  key={size}
                  className="rounded-lg border border-black/10 px-2.5 py-1.5 text-xs"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-5">
            <p className="text-xs font-semibold">Colors</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <span
                  key={color}
                  className="rounded-full bg-stone-100 px-3 py-1.5 text-xs text-black/60"
                >
                  {color}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-charcoal px-5 text-sm font-semibold hover:bg-charcoal hover:text-white"
            >
              View Details
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => toast.success("Opening WhatsApp...")}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1f9d55] px-5 text-sm font-semibold text-white hover:bg-[#188447]"
            >
              <MessageCircle size={17} /> Buy on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
