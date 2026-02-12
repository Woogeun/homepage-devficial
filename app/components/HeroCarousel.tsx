"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const SLIDES = [
  {
    src: "https://picsum.photos/seed/hero1/1200/700",
    alt: "함께 성장하는 파트너",
    title: siteConfig.companyName,
    subtitle: "함께 성장하는 파트너",
  },
  {
    src: "https://picsum.photos/seed/hero2/1200/700",
    alt: "맞춤 솔루션",
    title: "맞춤 솔루션",
    subtitle: "고객 니즈에 맞춘 전문 서비스",
  },
  {
    src: "https://picsum.photos/seed/hero3/1200/700",
    alt: "신뢰와 파트너십",
    title: "신뢰와 파트너십",
    subtitle: "지속적인 성장을 약속합니다",
  },
];

const AUTOPLAY_MS = 5000;

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);

  const goTo = useCallback((i: number) => {
    setIndex((prev) => (i + SLIDES.length) % SLIDES.length);
  }, []);

  const next = useCallback(() => goTo(index + 1), [index, goTo]);
  const prev = useCallback(() => goTo(index - 1), [index, goTo]);

  useEffect(() => {
    const id = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [index, next]);

  return (
    <section className="relative overflow-hidden bg-[var(--background)]">
      <div className="relative aspect-[16/9] w-full min-h-[280px] sm:min-h-[360px] md:min-h-[420px]">
        {SLIDES.map((slide, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-700 ease-out"
            style={{
              opacity: i === index ? 1 : 0,
              pointerEvents: i === index ? "auto" : "none",
            }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="object-cover"
              sizes="100vw"
              priority={i === 0}
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[var(--foreground)]/70 via-[var(--foreground)]/20 to-transparent"
              aria-hidden
            />
            <div className="absolute inset-0 flex flex-col items-center justify-end px-4 pb-12 sm:pb-16 text-center text-white">
              <p className="text-sm font-medium uppercase tracking-widest text-white/90">
                Welcome
              </p>
              {i === 0 ? (
                <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl drop-shadow-sm">
                  {slide.title}
                </h1>
              ) : (
                <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl drop-shadow-sm">
                  {slide.title}
                </h2>
              )}
              <p className="mt-2 text-lg text-white/90 sm:text-xl">
                {slide.subtitle}
              </p>
              {i === 0 && (
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-[var(--radius-pill)] bg-white px-8 py-3.5 text-base font-medium text-[var(--foreground)] shadow-[var(--shadow-soft)] transition-all duration-200 hover:bg-white/95 hover:shadow-[var(--shadow-card)] active:scale-[0.98]"
                  >
                    문의하기
                  </Link>
                  <Link
                    href="/location"
                    className="inline-flex items-center justify-center rounded-[var(--radius-pill)] border-2 border-white/80 bg-white/10 px-8 py-3.5 text-base font-medium text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/20 active:scale-[0.98]"
                  >
                    오시는 길
                  </Link>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 이전/다음 버튼 */}
      <button
        type="button"
        onClick={prev}
        className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-[var(--foreground)] shadow-[var(--shadow-soft)] transition-all duration-200 hover:bg-white hover:shadow-[var(--shadow-card)] active:scale-95 sm:left-4"
        aria-label="이전 슬라이드"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-[var(--foreground)] shadow-[var(--shadow-soft)] transition-all duration-200 hover:bg-white hover:shadow-[var(--shadow-card)] active:scale-95 sm:right-4"
        aria-label="다음 슬라이드"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* 인디케이터 */}
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2 sm:bottom-6">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            className="h-2.5 w-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--foreground)]/30"
            style={{
              backgroundColor: i === index ? "white" : "rgba(255,255,255,0.5)",
              transform: i === index ? "scale(1.2)" : "scale(1)",
            }}
            aria-label={`슬라이드 ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
}
