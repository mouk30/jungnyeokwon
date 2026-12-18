import { ArrowUpRight } from 'lucide-react';
import { SOURCES } from '../data/sources';

interface SourcesPageProps {
  onNavigate: (path: string) => void;
}

export function SourcesPage({ onNavigate }: SourcesPageProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <nav aria-label="현재 위치" className="flex items-center gap-2 text-xs text-[#4B5565]">
        <a
          href="/"
          onClick={(e) => handleNav(e, '/')}
          className="hover:text-[#B84A24] hover:underline"
        >
          홈
        </a>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-[#B84A24]">공식 출처</span>
      </nav>

      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-bold tracking-wider text-[#B84A24]">
          참고 문헌 및 적용 범위
        </p>
        <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight text-[#16243B] sm:text-4xl lg:text-5xl">
          건강정보의 출처를
          <br />
          직접 확인하세요.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5565] sm:text-lg">
          2026년 12월 18일 확인한 공식 자료입니다. 각 자료의 대상과 관할, 적용 범위를
          함께 안내합니다.
        </p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-3">
          <p className="text-xs font-extrabold tracking-wider text-[#16243B]">
            주요 공식 기관
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#4B5565]">
            기관의 원문은 새 창에서 열립니다.
            <br />
            국외 자료는 한국 제품의 허가 근거가 아닙니다.
          </p>
        </div>

        <div className="max-w-2xl divide-y divide-[#E6DEC8] border-t border-[#E6DEC8] lg:col-span-9">
          {SOURCES.map((source) => (
            <section key={source.id} className="py-7">
              <p className="text-xs font-bold text-[#B84A24]">{source.org}</p>
              <h2 className="mt-1.5 text-xl font-extrabold text-[#16243B]">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-[#B84A24]"
                >
                  <span>{source.title}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </h2>
              <div className="mt-1.5 text-xs text-[#647082]">
                자료 날짜: {source.date}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B5565]">
                {source.scope}
              </p>
            </section>
          ))}

          <aside className="mt-6 border border-[#B84A24]/30 bg-[#B84A24]/5 p-6">
            <h2 className="text-base font-extrabold text-[#B84A24]">
              첨부 자료의 위치
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#16243B]">
              제공된 정력원 자료 이미지는 제품명과 제품 식별 사진, 독자가 확인할 정보의
              범위를 파악하는 자료입니다. 공식 허가·성분·효과의 증거로 사용하지
              않았습니다. 본문의 의학적 근거는 위 공식 출처입니다.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
