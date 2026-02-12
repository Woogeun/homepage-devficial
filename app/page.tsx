import type { Metadata } from "next";
import Link from "next/link";
import HeroCarousel from "./components/HeroCarousel";
import ScrollReveal from "./components/ScrollReveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "소개 & 서비스",
  description: `${siteConfig.companyName} - ${siteConfig.description} 회사 소개, 맞춤 솔루션, 기술 구축, 장기 파트너십.`,
  openGraph: {
    title: `${siteConfig.companyName} | 소개 & 서비스`,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
  },
};

const services = [
  {
    title: "맞춤 솔루션",
    description: "고객 니즈에 맞춘 솔루션과 전문 컨설팅으로 비즈니스 성장을 지원합니다.",
    icon: "🎯",
  },
  {
    title: "기술 구축",
    description: "검증된 기술과 방법론으로 안정적이고 확장 가능한 시스템을 제공합니다.",
    icon: "⚡",
  },
  {
    title: "장기 파트너십",
    description: "지속적인 유지보수와 개선으로 오랜 신뢰 관계를 이어갑니다.",
    icon: "🤝",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero: 3장 이미지 캐러셀 */}
      <HeroCarousel />

      {/* 회사 소개 */}
      <ScrollReveal>
        <section className="border-t border-[var(--card-border)] bg-[var(--card)] px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--accent)]">
              About Us
            </h2>
            <h3 className="mt-2 text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
              회사 소개
            </h3>
            <p className="mt-6 text-lg leading-relaxed text-[var(--text-muted)]">
              저희는 고객의 비즈니스 가치를 높이는 데 앞장서고 있습니다.
              검증된 역량과 신뢰할 수 있는 파트너십으로 다양한 산업 분야에서
              성과를 만들어 왔으며, 앞으로도 고객과 함께 성장하겠습니다.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* 주요 서비스 */}
      <ScrollReveal delay={0}>
        <section className="px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--accent)]">
              Services
            </h2>
            <h3 className="mt-2 text-center text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
              주요 서비스 · 사업 영역
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-center text-[var(--text-muted)]">
              고객 니즈에 맞춘 세 가지 핵심 영역을 제공합니다.
            </p>
            <div className="mt-14 grid gap-6 sm:grid-cols-3">
              {services.map((item, i) => (
                <ScrollReveal key={i} delay={i * 80}>
                  <article
                    className="rounded-[var(--radius-xl)] border border-[var(--card-border)] bg-[var(--card)] p-8 shadow-[var(--shadow-soft)] transition-all duration-200 hover:shadow-[var(--shadow-card)] hover:border-[var(--accent)]/20"
                  >
                    <div className="text-3xl">{item.icon}</div>
                    <h4 className="mt-5 text-xl font-semibold text-[var(--foreground)]">
                      {item.title}
                    </h4>
                    <p className="mt-3 text-[var(--text-muted)] leading-relaxed">
                      {item.description}
                    </p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* CTA */}
      <ScrollReveal>
        <section className="border-t border-[var(--card-border)] bg-[var(--accent-soft)]/50 px-4 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-3xl rounded-[var(--radius-xl)] border border-[var(--accent)]/10 bg-[var(--card)] p-10 text-center shadow-[var(--shadow-soft)]">
            <h2 className="text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
              궁금한 점이 있으신가요?
            </h2>
            <p className="mt-3 text-[var(--text-muted)]">
              편하게 문의해 주시면 빠르게 답변드리겠습니다.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center justify-center rounded-[var(--radius-pill)] bg-[var(--accent)] px-8 py-3.5 text-base font-medium text-white transition-all duration-200 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
            >
              문의하기
            </Link>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
