import { config } from "@/config/client";
import { Phone } from "lucide-react";

export function PhoneBar() {
  return (
    <a
      href={`tel:${config.phoneRaw}`}
      className="md:hidden fixed bottom-0 left-0 right-0 z-[100] flex items-center justify-center gap-3 font-sans font-bold text-white tracking-widest uppercase text-sm"
      style={{
        height: "56px",
        background: "var(--accent)",
      }}
      aria-label={`Call ${config.phone}`}
    >
      <Phone className="w-5 h-5" />
      CALL {config.phone}
    </a>
  );
}
