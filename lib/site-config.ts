// 아래 값들을 실제 회사 정보로 수정해 사용하세요.

/** 배포된 사이트의 절대 URL (SEO, OG, sitemap용). 예: https://www.example.com */
const siteUrl =
  typeof process !== "undefined" && process.env.NEXT_PUBLIC_SITE_URL
    ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")
    : "https://devficial.com";

export const siteConfig = {
  /** SEO·OG 이미지 등 절대 URL에 사용 */
  siteUrl,
  companyName: "Devficial",
  description: "고객의 성공을 위한 맞춤 솔루션과 전문 서비스를 제공합니다.",
  /** 검색엔진·소셜 공유용 키워드 */
  keywords: [
    "맞춤 솔루션",
    "기술 구축",
    "컨설팅",
    "비즈니스 파트너",
    "시스템 구축",
    "유지보수",
    "개발",
  ],
  address: "서울특별시 강남구 테헤란로 123",
  /** Google Maps embed URL 또는 카카오/네이버 지도 iframe src */
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3165.299260650859!2d127.027636!3d37.497942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca2012d5c39cf%3A0x7e11eca1405bf29b!2z7ISc7Jq47Yq567OE7Iuc!5e0!3m2!1sko!2skr!4v1234567890",
  /** 대중교통 안내 (오시는 길 페이지) */
  transitInfo: "지하철 2호선 역삼역 1번 출구에서 도보 5분",
};
