import { useEffect, useState, useCallback } from 'react';
import { ARTICLE_MAP } from './data/articles';
import {
  DEFAULT_HERO_IMAGE,
  DEFAULT_SITE_URL,
  HOME_DESCRIPTION,
  SITE_NAME,
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildHomeJsonLd,
} from './data/seoMeta';
import { Header, NavSection } from './components/Header';
import { Footer } from './components/Footer';
import { MagazineHome } from './components/MagazineHome';
import { ArticlePage } from './components/ArticlePage';
import { ProductsPage } from './components/ProductsPage';
import { PrinciplesPage } from './components/PrinciplesPage';
import { SourcesPage } from './components/SourcesPage';
import { NotFoundPage } from './components/NotFoundPage';

type RouteState =
  | { type: 'home'; hash?: string }
  | { type: 'article'; slug: string }
  | { type: 'products'; query: string }
  | { type: 'principles' }
  | { type: 'sources' }
  | { type: 'not-found' };

function getCanonicalOrigin(): string {
  const configured = import.meta.env.VITE_RESOLVED_SITE_URL as string | undefined;
  if (configured && configured.trim()) {
    return configured.replace(/\/+$/, '');
  }
  return DEFAULT_SITE_URL;
}

function upsertMetaTag(
  attr: 'name' | 'property',
  key: string,
  content: string
): void {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string | null): void {
  const existing = document.querySelector('link[rel="canonical"]');
  if (!href) {
    if (existing) existing.remove();
    return;
  }
  if (existing) {
    existing.setAttribute('href', href);
  } else {
    const link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', href);
    document.head.appendChild(link);
  }
}

function upsertJsonLd(items: Record<string, unknown>[]): void {
  const existing = document.getElementById('seo-json-ld');
  if (items.length === 0) {
    if (existing) existing.remove();
    return;
  }
  const script =
    existing ||
    (() => {
      const s = document.createElement('script');
      s.id = 'seo-json-ld';
      s.type = 'application/ld+json';
      document.head.appendChild(s);
      return s;
    })();
  script.textContent = JSON.stringify(items.length === 1 ? items[0] : items);
}

function getCanonicalPathForLocation(url: URL): string | null {
  const pathname = url.pathname.replace(/\/+$/, '') || '/';
  if (pathname === '/index.html') return '/';
  if (pathname === '/products.html') return '/products';
  if (pathname === '/principles.html') return '/principles';
  if (pathname === '/sources.html') return '/sources';
  if (pathname.endsWith('.html') && !pathname.startsWith('/articles/')) {
    const slug = pathname.slice(1, -5);
    if (ARTICLE_MAP[slug]) return `/articles/${slug}`;
  }
  return null;
}

function parseLocation(urlString: string): RouteState {
  const url = new URL(urlString, window.location.origin);
  const pathname = url.pathname.replace(/\/+$/, '') || '/';
  const hash = url.hash;

  if (pathname === '/' || pathname === '/index.html') {
    return { type: 'home', hash };
  }
  if (pathname === '/products' || pathname === '/products.html') {
    return { type: 'products', query: url.searchParams.get('q') || '' };
  }
  if (pathname === '/principles' || pathname === '/principles.html') {
    return { type: 'principles' };
  }
  if (pathname === '/sources' || pathname === '/sources.html') {
    return { type: 'sources' };
  }

  if (pathname.startsWith('/articles/')) {
    const slug = pathname.replace('/articles/', '');
    if (ARTICLE_MAP[slug]) {
      return { type: 'article', slug };
    }
  } else if (pathname.endsWith('.html')) {
    const slug = pathname.slice(1, -5);
    if (ARTICLE_MAP[slug]) {
      return { type: 'article', slug };
    }
  }

  return { type: 'not-found' };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseLocation(window.location.href)
  );

  useEffect(() => {
    const url = new URL(window.location.href);
    const normalizedPath = getCanonicalPathForLocation(url);
    if (normalizedPath) {
      window.history.replaceState({}, '', normalizedPath + url.search + url.hash);
    }
  }, []);

  const navigate = useCallback((path: string) => {
    const url = new URL(path, window.location.origin);
    const normalizedPath = getCanonicalPathForLocation(url);
    const targetPathname = normalizedPath || url.pathname;
    const nextRoute = parseLocation(url.href);
    window.history.pushState({}, '', targetPathname + url.search + url.hash);
    setRoute(nextRoute);

    if (url.hash) {
      const targetId = url.hash.slice(1);
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const handlePop = () => {
      setRoute(parseLocation(window.location.href));
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  useEffect(() => {
    const origin = getCanonicalOrigin();
    let title = SITE_NAME;
    let description = HOME_DESCRIPTION;
    let robots = 'index,follow,max-image-preview:large';
    let canonicalUrl: string | null = `${origin}/`;
    let ogType: 'website' | 'article' = 'website';
    let imagePath = DEFAULT_HERO_IMAGE;
    let jsonLd: Record<string, unknown>[] = buildHomeJsonLd(origin);

    if (route.type === 'article') {
      const article = ARTICLE_MAP[route.slug];
      if (article) {
        title = `${article.title} | 정력원`;
        description = article.excerpt;
        canonicalUrl = `${origin}/articles/${article.slug}`;
        ogType = 'article';
        imagePath = article.imageSrc;
        jsonLd = buildArticleJsonLd(origin, article.slug);
      }
    } else if (route.type === 'products') {
      title = '제품 설명과 주의사항 | 정력원';
      description =
        '첨부된 15종 제품의 명칭과 식별 사진, 사용 전 확인할 라벨 표시 항목과 복용약 상호작용 주의사항을 판매 유도 없이 안내합니다.';
      canonicalUrl = `${origin}/products`;
      robots = route.query.trim()
        ? 'noindex, follow'
        : 'index,follow,max-image-preview:large';
      jsonLd = buildBreadcrumbJsonLd(origin, '제품정보', '/products');
    } else if (route.type === 'principles') {
      title = '매거진소개와 편집 원칙 | 정력원';
      description =
        '정력원 남성활력건강 매거진의 소개와 공식 출처 기준, 광고 배제 원칙, AI 이미지 구분 및 정보의 한계를 공개합니다.';
      canonicalUrl = `${origin}/principles`;
      jsonLd = buildBreadcrumbJsonLd(origin, '매거진소개', '/principles');
    } else if (route.type === 'sources') {
      title = '공식 출처와 적용 범위 | 정력원';
      description =
        'WHO, NIA, FDA, 식약처 의약품안전나라 등 정력원 매거진이 인용한 공식 기관 자료의 원문 링크, 확인 날짜 및 적용 범위를 안내합니다.';
      canonicalUrl = `${origin}/sources`;
      jsonLd = buildBreadcrumbJsonLd(origin, '공식 출처', '/sources');
    } else if (route.type === 'not-found') {
      title = '페이지를 찾을 수 없습니다 | 정력원';
      description =
        '요청한 페이지가 없습니다. 정력원 매거진 홈에서 건강정보와 제품 주의사항을 찾아보세요.';
      robots = 'noindex, nofollow';
      canonicalUrl = null;
      jsonLd = [];
    }

    const imageUrl = `${origin}${imagePath}`;
    document.title = title;
    upsertMetaTag('name', 'description', description);
    upsertMetaTag('name', 'robots', robots);
    upsertCanonical(canonicalUrl);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:type', ogType);
    upsertMetaTag('property', 'og:image', imageUrl);
    if (canonicalUrl) {
      upsertMetaTag('property', 'og:url', canonicalUrl);
    }
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', imageUrl);
    upsertJsonLd(jsonLd);
  }, [route]);

  const activeNav: NavSection =
    route.type === 'products'
      ? 'products'
      : route.type === 'principles' || route.type === 'sources'
      ? 'principles'
      : route.type === 'home' && route.hash === '#habits'
      ? 'habits'
      : 'magazine';

  return (
    <div className="flex min-h-screen flex-col bg-[#FDFBF7] text-[#16243B]">
      <Header activeNav={activeNav} onNavigate={navigate} />

      <main id="main" className="flex-1">
        {route.type === 'home' && <MagazineHome onNavigate={navigate} />}
        {route.type === 'article' && ARTICLE_MAP[route.slug] && (
          <ArticlePage article={ARTICLE_MAP[route.slug]} onNavigate={navigate} />
        )}
        {route.type === 'products' && (
          <ProductsPage initialQuery={route.query} onNavigate={navigate} />
        )}
        {route.type === 'principles' && <PrinciplesPage onNavigate={navigate} />}
        {route.type === 'sources' && <SourcesPage onNavigate={navigate} />}
        {route.type === 'not-found' && <NotFoundPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
