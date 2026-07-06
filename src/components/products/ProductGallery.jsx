import SmartImage from "../ui/SmartImage";

export default function ProductGallery({
  product,
  selectedImage,
  onSelectImage,
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-[76px_minmax(0,1fr)] sm:gap-4">
      <div className="order-2 flex gap-3 overflow-x-auto pb-1 sm:order-1 sm:flex-col sm:overflow-visible">
        {product.images.map((image, index) => (
          <button
            key={image}
            onClick={() => onSelectImage(index)}
            className={`h-20 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-stone-100 transition sm:h-24 sm:w-full ${selectedImage === index ? "border-charcoal" : "border-transparent hover:border-black/20"}`}
            aria-label={`View image ${index + 1}`}
          >
            <SmartImage
              src={image}
              alt={`${product.name} view ${index + 1}`}
              containerClassName="h-full w-full"
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
      <div className="order-1 aspect-[4/5] overflow-hidden rounded-3xl bg-stone-100 sm:order-2">
        <SmartImage
          key={product.images[selectedImage]}
          src={product.images[selectedImage]}
          alt={product.name}
          loading="eager"
          containerClassName="h-full w-full"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
