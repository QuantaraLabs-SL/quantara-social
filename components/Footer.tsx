import Link from "next/link";
import { contact } from "@/lib/content";

export function Footer() {
  return (
    <footer>
      <Link className="brand" href="/">
        <img src="/assets/q.webp" alt="" />
        Quantara<span>Social</span>
      </Link>
      <a href={`mailto:${contact.email}`}>{contact.email}</a>
      <Link href="/privacy">Privacy</Link>
      <a href={contact.labsUrl}>Quantara Labs</a>
    </footer>
  );
}
