import { MessageCircle } from "lucide-react";
import toast from "react-hot-toast";
import { openWhatsApp } from "../../utils/whatsapp";
import { useLocation } from "react-router-dom";

const enquiryMessage =
  "Hello, I want to know more about your clothing collection.";

export default function FloatingWhatsApp() {
  const { pathname } = useLocation();
  if (pathname.startsWith("/product/")) return null;

  const handleClick = () => {
    toast.success("Opening WhatsApp...");
    openWhatsApp(enquiryMessage);
  };

  return (
    <button
      onClick={handleClick}
      className="fixed right-4 bottom-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#1f9d55] text-white shadow-[0_12px_35px_rgba(22,101,52,.35)] hover:-translate-y-1 hover:bg-[#188447] sm:right-6 sm:bottom-6"
      aria-label="Chat with StyleStreet on WhatsApp"
    >
      <MessageCircle size={25} />
    </button>
  );
}
