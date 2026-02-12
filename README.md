This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 관리자 페이지 (문의 관리)

- 경로: `/admin`
- 접수된 문의를 조회·삭제할 수 있습니다.
- 환경 변수 `ADMIN_PASSWORD`를 설정한 뒤, 해당 비밀번호로 로그인하면 이용할 수 있습니다.
- `.env` 파일에 예: `ADMIN_PASSWORD=원하는비밀번호` 추가

### 검색 노출 (SEO)

- **메타데이터**: 제목·설명·키워드·Open Graph·Twitter 카드 설정됨.
- **sitemap**: `/sitemap.xml` 에서 페이지 목록 제공.
- **robots**: `/robots.txt` 로 크롤러 허용, `/admin`, `/api` 차단.
- **구조화 데이터**: Organization JSON-LD 적용.
- 배포 후 **Google Search Console**·**네이버 서치어드바이저**에 사이트 등록 후, `lib/site-config.ts` 의 `verification` 에 검증 코드를 넣으면 소유 확인이 가능합니다.
- 배포 URL을 `.env`에 `NEXT_PUBLIC_SITE_URL=https://실제도메인.com` 으로 설정하면 OG·sitemap URL이 올바르게 생성됩니다. (참고: `.env.example`)
- SNS 공유 시 썸네일 이미지를 쓰려면 `public/og.png` (권장 크기 1200×630)를 추가하면 됩니다.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
