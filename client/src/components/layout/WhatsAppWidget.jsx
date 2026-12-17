import { FaWhatsapp } from "react-icons/fa";

const whatsappUrl =
  "https://wa.me/94763903381?text=Hello%20Ceylon%20Blue%20Way%2C%20I%20would%20like%20to%20discuss%20your%20products.";

function WhatsAppWidget() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Ceylon Blue Way on WhatsApp"
      className="fixed bottom-5 right-4 z-[60] flex items-center gap-2 text-[#102B46] sm:right-6"
    >
      <span className="flex h-12 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium shadow-[0_4px_18px_rgba(0,0,0,0.22)]">
        <span className="h-2.5 w-2.5 rounded-full bg-[#46c95b]" />
        Message Us
      </span>

      <span className="flex h-16 w-16 items-center justify-center rounded-full border-[5px] border-white/90 bg-[#46c95b] text-white shadow-[0_5px_20px_rgba(0,0,0,0.25)] transition-transform hover:scale-105">
        <FaWhatsapp size={34} />
      </span>
    </a>
  );
}

export default WhatsAppWidget;
