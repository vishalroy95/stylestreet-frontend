import { useEffect } from "react";
import { createPortal } from "react-dom";

export default function ModalShell({
  children,
  onClose,
  labelledBy,
  panelClassName = "",
}) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] grid items-end sm:place-items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
    >
      <button
        className="absolute inset-0 animate-[fadeIn_.2s_ease-out] bg-black/55 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close modal"
      />
      <div
        className={`relative z-10 max-h-[94dvh] w-full animate-[modalIn_.25s_ease-out] overflow-hidden rounded-t-[1.75rem] bg-white shadow-[0_24px_80px_rgba(0,0,0,.24)] sm:max-h-[calc(100vh-3rem)] sm:rounded-3xl ${panelClassName}`}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
