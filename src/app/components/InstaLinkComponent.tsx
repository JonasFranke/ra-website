import { SiInstagram } from "@icons-pack/react-simple-icons";
import Link from "next/link";

export default function InstaLinkComponent() {
  return (
    <Link
      href="https://instagram.com/raumausstattung.franke"
      target="_blank"
      rel="noopener noreferrer"
    >
      <SiInstagram
        title="Instagram"
        className="fill-foreground hover:fill-muted-foreground transition duration-100"
        size={32}
      />
    </Link>
  );
}
