import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "문의하기",
  description: `${siteConfig.companyName}에 문의하세요. 이름, 이메일, 연락처, 문의 내용을 남겨 주시면 빠르게 답변드립니다.`,
  openGraph: {
    title: `문의하기 | ${siteConfig.companyName}`,
    url: `${siteConfig.siteUrl}/contact`,
  },
  alternates: {
    canonical: `${siteConfig.siteUrl}/contact`,
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
