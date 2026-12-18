import { ARTICLES, ARTICLE_MAP } from './articles.ts';
import { PRODUCTS } from './products.ts';
import { SOURCES } from './sources.ts';

export interface RouteSeoData {
  path: string;
  title: string;
  description: string;
  robots: string;
  canonicalPath: string | null;
  ogType: 'website' | 'article';
  imagePath: string;
  jsonLd: Record<string, unknown>[];
  initialHtml: string;
}

export const SITE_NAME = '정력원 | 남성활력건강 매거진';
export const HOME_DESCRIPTION =
  '정력원은 40~60대 중년 남성의 활력과 건강한 일상을 다루는 남성활력건강 매거진입니다. 매일 꾸준히 실천할 수 있는 걷기와 근력 운동, 균형 잡힌 식사와 저염 식습관, 수면 리듬과 저녁 회복 루틴 등 중장년층에 꼭 필요한 생활 건강 정보를 알기 쉽게 정리합니다. 또한 WHO·NIA·FDA·식약처 등 공식 출처를 바탕으로 15종 제품 식별 정보와 라벨 확인법, 복용약 상호작용 주의사항을 광고나 판매 유도 없이 투명하고 정확하게 안내해 드립니다.';
export const DEFAULT_SITE_URL = 'https://jungnyeokwon.com';
export const DEFAULT_HERO_IMAGE = '/src/assets/images/hero_vibrant_men_1797568151408.jpg';

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildHomeJsonLd(origin: string): Record<string, unknown>[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${origin}/`,
      inLanguage: 'ko',
      description: HOME_DESCRIPTION,
    },
  ];
}

export function buildArticleJsonLd(
  origin: string,
  slug: string
): Record<string, unknown>[] {
  const article = ARTICLE_MAP[slug];
  if (!article) return [];
  const canonicalUrl = `${origin}/articles/${article.slug}`;
  const imageUrl = `${origin}${article.imageSrc}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '홈',
          item: `${origin}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: '매거진',
          item: `${origin}/#journal`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.title,
          item: canonicalUrl,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      image: [imageUrl],
      inLanguage: 'ko',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      publisher: {
        '@type': 'Organization',
        name: '정력원',
      },
    },
  ];
}

export function buildBreadcrumbJsonLd(
  origin: string,
  label: string,
  path: string
): Record<string, unknown>[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '홈',
          item: `${origin}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: label,
          item: `${origin}${path}`,
        },
      ],
    },
  ];
}

function renderNavHeaderHtml(): string {
  return `<header><nav aria-label="주요 메뉴"><a href="/">정력원</a> · <a href="/#journal">매거진</a> · <a href="/#habits">건강습관</a> · <a href="/products">제품정보</a> · <a href="/principles">매거진소개</a></nav></header>`;
}

function renderFooterHtml(): string {
  return `<footer><nav aria-label="사이트 안내"><a href="/principles">매거진소개 · 운영 안내</a> · <a href="/sources">공식 출처</a> · <a href="/products">제품 주의사항</a></nav></footer>`;
}

export function getAllIndexableRouteSeo(origin: string): RouteSeoData[] {
  const routes: RouteSeoData[] = [];

  // Home /
  routes.push({
    path: '/',
    title: SITE_NAME,
    description: HOME_DESCRIPTION,
    robots: 'index,follow,max-image-preview:large',
    canonicalPath: '/',
    ogType: 'website',
    imagePath: DEFAULT_HERO_IMAGE,
    jsonLd: buildHomeJsonLd(origin),
    initialHtml: `${renderNavHeaderHtml()}<main><h1>다시, 힘차게. 활기찬 지금의 나답게.</h1><p>햇빛 아래 힘있게 걷고, 균형 있게 먹고, 제때 회복하는 일. 건강하고 활기찬 40대 이후의 일상을 위한 생활 가이드와 전립선 건강 정보, 제품 주의사항을 명쾌하게 정리했습니다.</p><section><h2>중년 이후 꼭 알아야 할 전립선 건강 기준</h2><p>건강보험심사평가원 통계 기준 2024년 약 158만 명이 진료받은 전립선비대증의 원인·증상·검사·약물과 비약물 치료·식습관·생활 관리를 20편의 칼럼으로 정리했습니다.</p></section><section><h2>전립선 건강 20선과 생활관리 가이드</h2><ul>${ARTICLES.map(
      (a) =>
        `<li><a href="/articles/${escapeHtml(a.slug)}">${escapeHtml(a.title)}</a> — ${escapeHtml(a.excerpt)}</li>`
    ).join('')}</ul></section><section><h2>제품정보 확인 가이드</h2><p>첨부된 제품 자료의 명칭과 식별 사진을 건강 기사와 분리해 안내합니다. <a href="/products">제품 설명 · 주의사항 읽기</a></p></section></main>${renderFooterHtml()}`,
  });

  // /products
  routes.push({
    path: '/products',
    title: '제품 설명과 주의사항 | 정력원',
    description:
      '첨부된 15종 제품의 명칭과 식별 사진, 사용 전 확인할 라벨 표시 항목과 복용약 상호작용 주의사항을 판매 유도 없이 안내합니다.',
    robots: 'index,follow,max-image-preview:large',
    canonicalPath: '/products',
    ogType: 'website',
    imagePath: DEFAULT_HERO_IMAGE,
    jsonLd: buildBreadcrumbJsonLd(origin, '제품정보', '/products'),
    initialHtml: `${renderNavHeaderHtml()}<main><h1>제품 설명과 주의사항을 읽는 기준</h1><p>첨부 자료에 등장하는 제품 명칭과 식별 사진을 정리했습니다. 판매를 권하거나 효능을 비교하지 않고, 사용 전에 반드시 확인할 정보와 주의사항을 안내합니다.</p><ul>${PRODUCTS.map(
      (p) =>
        `<li><h2>${escapeHtml(p.name)}</h2><p>${escapeHtml(p.description)}</p><p>${escapeHtml(p.caution)}</p></li>`
    ).join('')}</ul></main>${renderFooterHtml()}`,
  });

  // /principles
  routes.push({
    path: '/principles',
    title: '매거진소개와 편집 원칙 | 정력원',
    description:
      '정력원 남성활력건강 매거진의 소개와 공식 출처 기준, 광고 배제 원칙, AI 이미지 구분 및 정보의 한계를 공개합니다.',
    robots: 'index,follow,max-image-preview:large',
    canonicalPath: '/principles',
    ogType: 'website',
    imagePath: DEFAULT_HERO_IMAGE,
    jsonLd: buildBreadcrumbJsonLd(origin, '매거진소개', '/principles'),
    initialHtml: `${renderNavHeaderHtml()}<main><h1>정보는 차분하게, 근거는 분명하게.</h1><p>무엇을 담고 무엇을 제외했는지, 정력원 매거진의 편집 기준과 정보의 한계를 공개합니다.</p><section><h2>중장년의 생활에서 출발합니다</h2><p>이 매거진은 음식·움직임·수면·생활과 안전을 중심으로 구성했습니다.</p></section><section><h2>건강정보와 제품 안내를 분리합니다</h2><p>건강 기사는 일반적인 생활관리 정보를 다루며, 제품 광고 배너와 판매 링크, 가격·할인·후기·평점은 게시하지 않습니다.</p></section><section><h2>원출처와 적용 범위를 함께 읽습니다</h2><p><a href="/sources">WHO·NIA·FDA·식약처 공식 출처 보기</a></p></section></main>${renderFooterHtml()}`,
  });

  // /sources
  routes.push({
    path: '/sources',
    title: '공식 출처와 적용 범위 | 정력원',
    description:
      'WHO, NIA, FDA, 식약처 의약품안전나라 등 정력원 매거진이 인용한 공식 기관 자료의 원문 링크, 확인 날짜 및 적용 범위를 안내합니다.',
    robots: 'index,follow,max-image-preview:large',
    canonicalPath: '/sources',
    ogType: 'website',
    imagePath: DEFAULT_HERO_IMAGE,
    jsonLd: buildBreadcrumbJsonLd(origin, '공식 출처', '/sources'),
    initialHtml: `${renderNavHeaderHtml()}<main><h1>건강정보의 출처를 직접 확인하세요.</h1><p>2026년 12월 18일 확인한 공식 자료입니다. 각 자료의 대상과 관할, 적용 범위를 함께 안내합니다.</p><ul>${SOURCES.map(
      (s) =>
        `<li><h2><a href="${escapeHtml(s.url)}">${escapeHtml(s.org)} · ${escapeHtml(s.title)}</a></h2><p>${escapeHtml(s.scope)}</p></li>`
    ).join('')}</ul></main>${renderFooterHtml()}`,
  });

  // 8 Articles
  for (const article of ARTICLES) {
    const path = `/articles/${article.slug}`;
    routes.push({
      path,
      title: `${article.title} | 정력원`,
      description: article.excerpt,
      robots: 'index,follow,max-image-preview:large',
      canonicalPath: path,
      ogType: 'article',
      imagePath: article.imageSrc,
      jsonLd: buildArticleJsonLd(origin, article.slug),
      initialHtml: `${renderNavHeaderHtml()}<main><article><p>${escapeHtml(article.category)}</p><h1>${escapeHtml(article.title)}</h1><p>${escapeHtml(article.lead)}</p><img src="${escapeHtml(article.imageSrc)}" alt="${escapeHtml(article.imageAlt)}" /><ul>${article.summary
        .map((pt) => `<li>${escapeHtml(pt)}</li>`)
        .join('')}</ul>${article.sections
        .map(
          (sec) =>
            `<section><h2>${escapeHtml(sec.heading)}</h2>${sec.paragraphs
              .map((p) => `<p>${escapeHtml(p)}</p>`)
              .join('')}</section>`
        )
        .join('')}<aside><h2>주의할 점과 상담이 필요한 때</h2><p>${escapeHtml(article.caution)}</p></aside></article></main>${renderFooterHtml()}`,
    });
  }

  return routes;
}

export function getNotFoundRouteSeo(): RouteSeoData {
  return {
    path: '/404.html',
    title: '페이지를 찾을 수 없습니다 | 정력원',
    description:
      '요청한 페이지가 없습니다. 정력원 매거진 홈에서 건강정보와 제품 주의사항을 찾아보세요.',
    robots: 'noindex, nofollow',
    canonicalPath: null,
    ogType: 'website',
    imagePath: DEFAULT_HERO_IMAGE,
    jsonLd: [],
    initialHtml: `${renderNavHeaderHtml()}<main><h1>찾으시는 페이지가 없습니다.</h1><p>주소를 다시 확인하거나 매거진 홈에서 건강정보와 제품 주의사항을 찾아보세요. <a href="/">매거진 홈으로 돌아가기</a></p></main>${renderFooterHtml()}`,
  };
}
