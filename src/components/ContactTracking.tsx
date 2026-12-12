"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params: { method: string }) => void;
  }
}

// Only the action name is measured. Never include a field value or the link URL.
export function trackContact(method: "email" | "phone" | "copy_email" | "form") {
  const event = method === "form" ? "generate_lead" : "contact_intent";
  window.gtag?.("event", event, { method });
}

export default function ContactTracking() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      if (link?.protocol === "mailto:") trackContact("email");
      if (link?.protocol === "tel:") trackContact("phone");
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
