import { BrandEmblem } from './Header';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-[#E6DEC8] bg-[#16243B] text-slate-200">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-flex items-center gap-2.5 text-xl font-black tracking-tight text-white"
            >
              <BrandEmblem />
              <span>정력원</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              40~60대 남성의 일상을 위한 활력·건강 매거진.
              <br />
              공식 출처 기반의 생활관리 정보와 제품 주의사항을 판매 유도 없이 정리합니다.
            </p>
          </div>

          <nav
            aria-label="사이트 안내"
            className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium"
          >
            <a
              href="/principles"
              onClick={(e) => handleNav(e, '/principles')}
              className="whitespace-nowrap text-slate-200 transition-colors hover:text-[#F2B94B]"
            >
              매거진소개 · 운영 안내
            </a>
            <a
              href="/sources"
              onClick={(e) => handleNav(e, '/sources')}
              className="whitespace-nowrap text-slate-200 transition-colors hover:text-[#F2B94B]"
            >
              공식 출처
            </a>
            <a
              href="/products"
              onClick={(e) => handleNav(e, '/products')}
              className="whitespace-nowrap text-slate-200 transition-colors hover:text-[#F2B94B]"
            >
              제품 주의사항
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <span>JUNGNYEOKWON · MEN&apos;S VITALITY JOURNAL</span>
          <span>일반 건강정보 제공 · 개인별 진단과 처방을 대신하지 않습니다.</span>
        </div>
      </div>
    </footer>
  );
}
