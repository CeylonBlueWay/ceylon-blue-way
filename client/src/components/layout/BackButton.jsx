import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function BackButton({ to, label = "Back", className = "" }) {
  return (
    <Link
      to={to}
      className={`group inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-[#102B46]/80 py-1.5 pl-1.5 pr-4 text-sm font-semibold text-white shadow-lg shadow-[#071827]/20 backdrop-blur-md transition-all duration-200 hover:-translate-x-0.5 hover:border-[#D5AD65]/70 hover:bg-[#102B46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5AD65] focus-visible:ring-offset-2 focus-visible:ring-offset-[#102B46] ${className}`}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#D5AD65] transition-colors group-hover:bg-[#D5AD65] group-hover:text-[#102B46]">
        <ArrowLeft size={17} strokeWidth={2.25} aria-hidden="true" />
      </span>
      <span>{label}</span>
    </Link>
  );
}

export default BackButton;
