import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/layout.css';
import '@/styles/components.css';
import '@/styles/material.css';
import '@/styles/pages/home.css';
import '@/styles/pages/about.css';
import '@/styles/pages/services.css';
import '@/styles/pages/research.css';
import '@/styles/pages/careers.css';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata = {
  title: {
    default: 'NANUMSPACE | AI 기반 임상시험 혁신기업',
    template: '%s | NANUMSPACE',
  },
  description:
    '나눔스페이스는 디지털 기술과 의학 전문성을 통합해 글로벌 헬스케어 혁신을 이끄는 AI 기반 임상시험(CRO) 전문기업입니다.',
  icons: { icon: `${BASE_PATH}/favicon.svg` },
};

export const viewport = {
  themeColor: '#0b0e14',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@latest/dist/web/variable/pretendardvariable.css"
        />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
