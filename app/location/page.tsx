import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "오시는 길",
  description: `${siteConfig.companyName} 위치 안내. 주소: ${siteConfig.address}. ${siteConfig.transitInfo}`,
  openGraph: {
    title: `오시는 길 | ${siteConfig.companyName}`,
    url: `${siteConfig.siteUrl}/location`,
  },
  alternates: {
    canonical: `${siteConfig.siteUrl}/location`,
  },
};

export default function LocationPage() {
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
          오시는 길
        </h1>
        <p className="mt-2 text-[var(--text-muted)]">
          찾아오시는 길을 안내합니다.
        </p>

        <div className="mt-10 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--card-border)] bg-[var(--card)] shadow-[var(--shadow-card)]">
          <div className="relative aspect-[16/10] w-full bg-[var(--background)]">
            <iframe
              src={siteConfig.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="회사 위치 지도"
              className="absolute inset-0"
            />
          </div>
          <div className="border-t border-[var(--card-border)] p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[var(--foreground)]">
              주소
            </h2>
            <p className="mt-2 text-[var(--text-muted)]">{siteConfig.address}</p>
            <p className="mt-4 text-sm text-[var(--text-muted)]">
              지도 앱에서 위 주소를 검색하시면 찾아오실 수 있습니다.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-[var(--radius-xl)] border border-[var(--card-border)] bg-[var(--accent-soft)]/30 p-6">
          <h3 className="font-semibold text-[var(--foreground)]">대중교통</h3>
          <p className="mt-2 text-[var(--text-muted)]">
            {siteConfig.transitInfo}
          </p>
        </div>
      </div>
    </div>
  );
}
