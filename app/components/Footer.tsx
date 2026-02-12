import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--card-border)] bg-[var(--card)]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-[var(--text-muted)]">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-[var(--accent)]">{siteConfig.companyName}</span>. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/contact"
              className="text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
            >
              문의하기
            </Link>
            <Link
              href="/location"
              className="text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
            >
              오시는 길
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
