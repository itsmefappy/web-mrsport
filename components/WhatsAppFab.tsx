import { whatsappUrl } from "@/config/site";

export default function WhatsAppFab() {
  return <a className="float-wa" href={whatsappUrl("Halo MR Sport, saya ingin konsultasi jersey custom.")} aria-label="Chat WhatsApp MR Sport Apparel">☏ <span>Chat WhatsApp</span></a>;
}
