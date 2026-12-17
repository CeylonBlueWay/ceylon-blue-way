import Navbar from "./Navbar";
import WhatsAppWidget from "./WhatsAppWidget";

function PageLayout({ children, hideNavOnScroll = false }) {
  return (
    <main className="min-h-screen">
      <div
        className="relative isolate min-h-screen bg-fixed bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/background.jpeg')" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#102B46]/75 backdrop-blur-sm"
        />
        <div className="relative z-10">
          <Navbar hideOnScroll={hideNavOnScroll} />
          {children}
        </div>
      </div>
      <WhatsAppWidget />
    </main>
  );
}

export default PageLayout;
