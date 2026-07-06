import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import ScrollToTop from "../common/ScrollToTop";
import FloatingWhatsApp from "../common/FloatingWhatsApp";
import { Toaster } from "react-hot-toast";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 2600,
          style: { borderRadius: "14px", padding: "12px 16px" },
        }}
      />
    </div>
  );
}
