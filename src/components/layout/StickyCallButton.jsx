
import { Phone } from "lucide-react";

function StickyCallButton({
  phoneNumber = "",
  label = "Call our team",
}) {
  const hasPhoneNumber = Boolean(phoneNumber);

  return (
    <a
      href={hasPhoneNumber ? `tel:${phoneNumber}` : "/contact"}
      aria-label={
        hasPhoneNumber
          ? `Call our team at ${phoneNumber}`
          : "Contact our team"
      }
      className="group fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-xl border border-blue-400/30 bg-brand-blue px-4 py-3 text-white shadow-xl shadow-blue-950/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300/50 sm:bottom-7 sm:right-7"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-brand-blue">
        <Phone size={19} strokeWidth={2.3} />
      </span>

      <span className="flex flex-col text-left">
        <span className="text-[10px] font-semibold tracking-wider text-blue-100">
          NEED ASSISTANCE?
        </span>

        <span className="text-sm font-bold">
          {hasPhoneNumber ? label : "Contact our team"}
        </span>
      </span>
    </a>
  );
}

export default StickyCallButton;
