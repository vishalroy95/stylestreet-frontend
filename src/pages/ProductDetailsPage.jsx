import { useMemo, useState } from "react";
import {
  Check,
  ChevronRight,
  MessageCircle,
  Minus,
  PackageCheck,
  Plus,
  RotateCcw,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";
import ProductGallery from "../components/products/ProductGallery";
import ProductCard from "../components/products/ProductCard";
import { getProductById, products } from "../data/products";
import { createWhatsAppOrderMessage, openWhatsApp } from "../utils/whatsapp";
import PageMeta from "../components/common/PageMeta";

const colorStyles = {
  Black: "#202020",
  White: "#f8f8f5",
  Olive: "#66704b",
  Sand: "#c9b89a",
  "Sky Blue": "#9dc8df",
  Indigo: "#283b69",
  "Washed Blue": "#7998b6",
  Wine: "#722f37",
  Emerald: "#285f46",
  Sage: "#9aaa8a",
  Rust: "#a65332",
  "Vintage Blue": "#617c98",
  Charcoal: "#464646",
  Cream: "#eee6d6",
  Forest: "#244b35",
  Tan: "#a8794f",
  Rose: "#c98b95",
  "Powder Blue": "#b4ccdc",
  "Light Blue": "#9ebed4",
  Ecru: "#e6dfcf",
  Cobalt: "#2457a7",
  Ivory: "#f2eee2",
  Navy: "#202c4c",
  Khaki: "#9b8b63",
  Stone: "#9e9587",
  "Forest Green": "#244b35",
};

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = getProductById(id);
  if (!product) return <NotFoundProduct />;
  return (
    <>
      <PageMeta title={product.name} description={product.description} />
      <ProductDetailsContent key={id} product={product} />
    </>
  );
}

function ProductDetailsContent({ product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  const relatedProducts = useMemo(() => {
    const sameCategory = products.filter(
      (item) => item.id !== product.id && item.category === product.category,
    );
    const closestMatches = products.filter(
      (item) =>
        item.id !== product.id &&
        item.category !== product.category &&
        item.gender === product.gender,
    );
    const remaining = products.filter(
      (item) =>
        item.id !== product.id &&
        item.category !== product.category &&
        item.gender !== product.gender,
    );
    return [...sameCategory, ...closestMatches, ...remaining].slice(0, 4);
  }, [product]);

  const handleOrder = () => {
    if (product.sizes.length && !selectedSize) {
      toast.error("Please select a size");
      return;
    }
    if (product.colors.length && !selectedColor) {
      toast.error("Please select a color");
      return;
    }
    const message = createWhatsAppOrderMessage(
      product,
      selectedSize,
      selectedColor,
      quantity,
      window.location.href,
    );
    toast.success("Opening WhatsApp...");
    openWhatsApp(message);
  };

  const handleShare = async () => {
    const shareData = {
      title: product.name,
      text: product.name,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(window.location.href);
    } else {
      const input = document.createElement("textarea");
      input.value = window.location.href;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    toast.success("Product link copied");
  };

  return (
    <>
      <section className="container-page py-6 sm:py-10">
        <nav
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-black/45"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="hover:text-charcoal">
            Home
          </Link>
          <ChevronRight size={13} />
          <Link to="/products" className="hover:text-charcoal">
            Products
          </Link>
          <ChevronRight size={13} />
          <span className="max-w-48 truncate text-charcoal">
            {product.name}
          </span>
        </nav>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <ProductGallery
            product={product}
            selectedImage={selectedImage}
            onSelectImage={setSelectedImage}
          />
          <div className="lg:py-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">
                  {product.category} · {product.gender}
                </p>
                <h1 className="mt-3 text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
                  {product.name}
                </h1>
              </div>
              <button
                onClick={handleShare}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-black/10 hover:border-charcoal hover:bg-charcoal hover:text-white"
                aria-label={`Share ${product.name}`}
              >
                <Share2 size={19} />
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1.5 text-sm font-semibold">
                <Star size={16} className="fill-accent text-accent" />
                {product.rating}
              </span>
              <span className="h-4 w-px bg-black/10" />
              <span
                className={`flex items-center gap-1.5 text-xs font-semibold ${product.stockStatus === "In Stock" ? "text-emerald-700" : "text-amber-700"}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {product.stockStatus}
              </span>
              {product.isNew && (
                <span className="rounded-full bg-accent-light px-3 py-1 text-[10px] font-bold tracking-wider text-accent uppercase">
                  New arrival
                </span>
              )}
            </div>
            <div className="mt-6 flex items-center gap-3">
              <span className="text-2xl font-semibold">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-base text-black/35 line-through">
                ₹{product.oldPrice.toLocaleString("en-IN")}
              </span>
              <span className="rounded-full bg-charcoal px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                {product.discount}% off
              </span>
            </div>
            <p className="mt-6 border-t border-black/8 pt-6 leading-7 text-black/60">
              {product.description}
            </p>
            <div className="mt-5 rounded-2xl bg-[#faf9f7] p-4 text-sm">
              <span className="font-semibold">Fabric:</span>
              <span className="ml-2 text-black/55">{product.fabric}</span>
            </div>

            <OptionHeader title="Select size" selected={selectedSize} />
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => {
                    setSelectedSize(size);
                  }}
                  className={`min-w-12 rounded-xl border px-3 py-3 text-sm font-medium transition ${selectedSize === size ? "border-charcoal bg-charcoal text-white" : "border-black/10 hover:border-charcoal"}`}
                >
                  {size}
                </button>
              ))}
            </div>

            <OptionHeader title="Select color" selected={selectedColor} />
            <div className="mt-3 flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => {
                    setSelectedColor(color);
                  }}
                  className={`flex items-center gap-2 rounded-full border px-3 py-2.5 text-xs font-medium transition ${selectedColor === color ? "border-charcoal bg-stone-50" : "border-black/10 hover:border-charcoal"}`}
                >
                  <span
                    className="h-5 w-5 rounded-full border border-black/10 shadow-inner"
                    style={{ backgroundColor: colorStyles[color] || "#b5a898" }}
                  />
                  {color}
                  {selectedColor === color && <Check size={13} />}
                </button>
              ))}
            </div>

            <div className="mt-7">
              <p className="text-sm font-semibold">Quantity</p>
              <div className="mt-3 inline-flex items-center rounded-full border border-black/10">
                <button
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  className="grid h-11 w-11 place-items-center hover:text-accent"
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span className="min-w-9 text-center text-sm font-semibold">
                  {quantity}
                </span>
                <button
                  onClick={() =>
                    setQuantity((value) => Math.min(10, value + 1))
                  }
                  className="grid h-11 w-11 place-items-center hover:text-accent"
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <button
              onClick={handleOrder}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#1f9d55] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-emerald-900/10 hover:bg-[#188447]"
            >
              <MessageCircle size={20} />
              Order on WhatsApp
            </button>
            <p className="mt-3 text-center text-xs text-black/40">
              You’ll be redirected to WhatsApp to confirm availability and
              delivery.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <MiniBenefit
                icon={Truck}
                title="Local delivery"
                text="Fast & reliable"
              />
              <MiniBenefit
                icon={RotateCcw}
                title="Easy assistance"
                text="Help before ordering"
              />
              <MiniBenefit
                icon={PackageCheck}
                title="Quality checked"
                text="Packed with care"
              />
              <MiniBenefit
                icon={ShieldCheck}
                title="Private ordering"
                text="Secure conversation"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10 border-y border-black/5 bg-[#faf9f7]">
        <div className="container-page grid gap-5 py-12 md:grid-cols-3">
          <InfoCard
            icon={Truck}
            title="Delivery Info"
            text="Fast local delivery with order updates shared directly through WhatsApp. Delivery timing and charges are confirmed before dispatch."
          />
          <InfoCard
            icon={Sparkles}
            title="Wash Care"
            text="Use a gentle cold wash with similar colors. Avoid harsh bleach and refer to the garment label for the best long-term care."
          />
          <InfoCard
            icon={MessageCircle}
            title="Easy WhatsApp Ordering"
            text="Select your options, send the pre-filled message, and our team will personally confirm stock, payment, and delivery details."
          />
        </div>
      </section>

      <section className="container-page section-space pb-28 lg:pb-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">You may also like</p>
            <h2 className="page-title">Related products</h2>
          </div>
          <Link
            to={`/products?category=${encodeURIComponent(product.category.toLowerCase())}`}
            className="hidden text-sm font-semibold hover:text-accent sm:block"
          >
            View category
          </Link>
        </div>
        <div className="mt-9 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/95 px-4 py-3 shadow-[0_-8px_30px_rgba(0,0,0,.08)] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-lg items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] text-black/45">Total price</p>
            <p className="font-semibold">
              ₹{(product.price * quantity).toLocaleString("en-IN")}
            </p>
          </div>
          <button
            onClick={handleOrder}
            className="flex min-h-12 flex-[1.6] items-center justify-center gap-2 rounded-full bg-[#1f9d55] px-4 text-sm font-semibold text-white"
          >
            <MessageCircle size={18} /> Order on WhatsApp
          </button>
        </div>
      </div>
    </>
  );
}

function OptionHeader({ title, selected }) {
  return (
    <div className="mt-7 flex items-center justify-between">
      <p className="text-sm font-semibold">{title}</p>
      {selected && (
        <span className="text-xs text-black/45">Selected: {selected}</span>
      )}
    </div>
  );
}

function MiniBenefit({ icon: Icon, title, text }) {
  return (
    <div className="flex gap-3 rounded-xl border border-black/8 p-3">
      <Icon size={18} className="mt-0.5 shrink-0 text-accent" />
      <div>
        <p className="text-xs font-semibold">{title}</p>
        <p className="mt-1 text-[10px] text-black/45">{text}</p>
      </div>
    </div>
  );
}

function InfoCard({ icon: Icon, title, text }) {
  return (
    <article className="rounded-2xl bg-white p-6">
      <div className="grid h-11 w-11 place-items-center rounded-full bg-accent-light text-accent">
        <Icon size={20} />
      </div>
      <h3 className="mt-5 font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-black/55">{text}</p>
    </article>
  );
}

function NotFoundProduct() {
  return (
    <section className="container-page section-space text-center">
      <PackageCheck size={40} className="mx-auto text-black/25" />
      <h1 className="mt-5 text-3xl font-semibold">Product not found</h1>
      <p className="mt-3 text-black/50">
        This item may no longer be available.
      </p>
      <Link
        to="/products"
        className="mt-7 inline-flex rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white"
      >
        Browse products
      </Link>
    </section>
  );
}
