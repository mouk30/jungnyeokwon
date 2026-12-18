import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Minus,
  ZoomIn,
  X,
  ArrowUpRight,
  ImageOff,
} from 'lucide-react';
import { PRODUCTS, ProductItem } from '../data/products';
import { SOURCE_MAP } from '../data/sources';

interface ProductsPageProps {
  initialQuery?: string;
  onNavigate: (path: string) => void;
}

type GroupFilter = '전체' | ProductItem['group'];

const GROUPS: GroupFilter[] = [
  '전체',
  '제품 표시 확인',
  '성분·분류 확인',
  '외용 제품 확인',
];

export function ProductsPage({ initialQuery = '', onNavigate }: ProductsPageProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedGroup, setSelectedGroup] = useState<GroupFilter>('전체');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [lightboxProduct, setLightboxProduct] = useState<ProductItem | null>(null);

  useEffect(() => {
    setSearchQuery(initialQuery);
    if (initialQuery) {
      const normalized = initialQuery.toLocaleLowerCase('ko-KR').trim();
      const firstMatch = PRODUCTS.find((p) =>
        `${p.name} ${p.group}`.toLocaleLowerCase('ko-KR').includes(normalized)
      );
      if (firstMatch) {
        setOpenIds((prev) => ({ ...prev, [firstMatch.id]: true }));
      }
    }
  }, [initialQuery]);

  useEffect(() => {
    if (!lightboxProduct) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxProduct(null);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [lightboxProduct]);

  const filteredProducts = useMemo(() => {
    const normalized = searchQuery.toLocaleLowerCase('ko-KR').replace(/\s+/g, ' ').trim();
    return PRODUCTS.filter((product) => {
      const groupMatch = selectedGroup === '전체' || product.group === selectedGroup;
      const queryMatch =
        !normalized ||
        `${product.name} ${product.group} ${product.label}`
          .toLocaleLowerCase('ko-KR')
          .includes(normalized);
      return groupMatch && queryMatch;
    });
  }, [searchQuery, selectedGroup]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
        <span className="font-semibold text-[#B84A24]">제품정보</span>
      </nav>

      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-bold tracking-wider text-[#B84A24]">
          제품 설명 및 안전 안내 · 판매 페이지 아님
        </p>
        <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight text-[#16243B] sm:text-4xl lg:text-5xl">
          제품 설명과
          <br />
          주의사항을 읽는 기준
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5565] sm:text-lg">
          첨부 자료에 등장하는 제품 명칭과 식별 사진을 정리했습니다. 판매를 권하거나
          효능을 비교하지 않고, 사용 전에 반드시 확인할 정보와 주의사항을 안내합니다.
        </p>
      </header>

      {/* Two-Column Scope Clarification */}
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="border border-[#E6DEC8] bg-[#F4EFE4] p-6">
          <h2 className="text-lg font-extrabold text-[#16243B]">
            이 페이지에서 다루는 정보
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4B5565]">
            제품명과 첨부 자료에서 추출한 제품 식별 사진, 실물 표시에서 확인할
            항목, 일반적인 안전 주의입니다. 가격·할인·판매처·구매 링크·후기·평점은
            제공하지 않습니다.
          </p>
        </div>

        <div className="border border-[#E6DEC8] bg-[#F4EFE4] p-6">
          <h2 className="text-lg font-extrabold text-[#16243B]">
            광고 자료와 공식 정보의 차이
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4B5565]">
            원본 설명서와 개별 국내 허가정보가 제공되지 않아 성분·함량·복용법을
            확정해 적지 않았습니다. 첨부 이미지 속 배너·배송·특가 문구는 제외하고
            제품 식별 사진만 표시했습니다.
          </p>
        </div>
      </div>

      {/* FDA / Consultation Warning Box */}
      <aside className="mt-6 border border-[#B84A24]/30 bg-[#B84A24]/5 p-6">
        <h2 className="text-base font-extrabold text-[#B84A24]">
          복용약이 있다면 먼저 상담하세요
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#16243B]">
          성기능 관련 의약품 성분은 질산염 계열 약물과 상호작용해 혈압을 위험하게
          낮출 수 있습니다. 이 경고는 특정 첨부 제품의 성분을 확정한 것이 아닙니다.
          현재 복용약과 제품 실물 정보를 의사·약사에게 보여주세요.
        </p>
        <a
          href={SOURCE_MAP['fda-alert'].url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#B84A24] underline underline-offset-4 hover:text-[#983A1A]"
        >
          <span>FDA의 미표시 성분 안전 공지 읽기</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </aside>

      {/* Search & Group Filter Bar */}
      <div className="mt-10 flex flex-col gap-4 border-y border-[#E6DEC8] py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <label
            htmlFor="product-search-input"
            className="shrink-0 text-xs font-bold text-[#16243B]"
          >
            제품명으로 찾기
          </label>
          <div className="relative w-full max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="product-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="예: 카마그라, 비닉스, ICOS, 프로코밀"
              autoComplete="off"
              className="w-full border border-[#D9CEB8] bg-white py-2.5 pl-9 pr-4 text-sm text-[#16243B] placeholder:text-slate-400 focus:border-[#B84A24] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="확인 분류 필터">
            {GROUPS.map((group) => {
              const active = selectedGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedGroup(group)}
                  className={`min-h-[38px] whitespace-nowrap px-3 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#16243B] text-[#F2B94B]'
                      : 'text-[#4B5565] hover:bg-[#F4EFE4] hover:text-[#16243B]'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
          <span
            role="status"
            aria-live="polite"
            className="tabular-nums text-xs font-semibold text-[#4B5565]"
          >
            {filteredProducts.length}개 항목
          </span>
        </div>
      </div>

      {/* Product List — Thumbnails Visible Even When Collapsed */}
      <section aria-label="첨부 제품 안내 목록" className="divide-y divide-[#E6DEC8] border-b border-[#E6DEC8]">
        {filteredProducts.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#4B5565]">
            일치하는 항목이 없습니다. 한글 또는 영문 제품명을 다시 입력해보세요.
          </div>
        ) : (
          filteredProducts.map((product) => {
            const isOpen = !!openIds[product.id];
            return (
              <div key={product.id} className="bg-white/60 transition-colors">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`product-panel-${product.id}`}
                  onClick={() => toggleItem(product.id)}
                  className="flex w-full items-center gap-4 px-2 py-4 text-left transition-colors hover:bg-[#F4EFE4]/70 sm:gap-6 sm:px-4 sm:py-5"
                >
                  {/* Thumbnail: Always visible in collapsed state, object-contain on neutral light card */}
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-[#E6DEC8] bg-white p-1.5 sm:h-[88px] sm:w-[88px] sm:p-2">
                    {product.imageSrc ? (
                      <img
                        src={product.imageSrc}
                        alt={product.imageAlt}
                        className="h-full w-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center text-slate-400">
                        <ImageOff className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                        <span className="mt-1 text-[10px] font-semibold leading-tight">
                          미제공
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Category + Product Name */}
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-[#B84A24]">
                      {product.group}
                    </div>
                    <div className="mt-1 break-words text-lg font-extrabold text-[#16243B] sm:text-xl">
                      {product.name}
                    </div>
                    <div className="mt-0.5 text-xs text-[#4B5565]">
                      {product.imageSrc
                        ? '첨부 제품 식별 사진 포함 · 눌러서 상세 확인'
                        : '제품 이미지 미제공 · 눌러서 필요 자료 확인'}
                    </div>
                  </div>

                  {/* Expand / Collapse Icon */}
                  <span
                    aria-hidden="true"
                    className={`flex h-10 w-10 shrink-0 items-center justify-center border transition-colors ${
                      isOpen
                        ? 'border-[#16243B] bg-[#16243B] text-[#F2B94B]'
                        : 'border-[#D9CEB8] bg-white text-[#16243B]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {/* Expanded Panel */}
                {isOpen && (
                  <div
                    id={`product-panel-${product.id}`}
                    className="border-t border-[#E6DEC8] bg-[#FDFBF7] px-4 py-6 sm:px-6 sm:py-8"
                  >
                    <div className="grid gap-6 md:grid-cols-12 md:items-start">
                      {/* Larger Image + Zoom Lightbox Trigger OR Explicit Missing Notice */}
                      <div className="md:col-span-4">
                        {product.imageSrc ? (
                          <div className="border border-[#E6DEC8] bg-white p-4">
                            <div className="flex h-52 items-center justify-center">
                              <img
                                src={product.imageSrc}
                                alt={product.imageAlt}
                                className="max-h-full max-w-full object-contain"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#E6DEC8] pt-3">
                              <span className="text-[11px] leading-snug text-[#4B5565]">
                                제품 식별용 첨부 이미지
                              </span>
                              <button
                                type="button"
                                onClick={() => setLightboxProduct(product)}
                                className="inline-flex shrink-0 items-center gap-1 border border-[#D9CEB8] bg-[#FDFBF7] px-2.5 py-1.5 text-xs font-bold text-[#16243B] transition-colors hover:border-[#B84A24] hover:text-[#B84A24]"
                              >
                                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>크게 보기</span>
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center border border-dashed border-[#D9CEB8] bg-white p-6 text-center">
                            <ImageOff className="h-8 w-8 text-slate-400" aria-hidden="true" />
                            <div className="mt-3 text-sm font-bold text-[#16243B]">
                              제품 이미지 미제공
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-[#4B5565]">
                              {product.missingNotice}
                            </p>
                          </div>
                        )}
                        <p className="mt-2 text-[11px] leading-relaxed text-[#647082]">
                          {product.sourceNote}
                        </p>
                      </div>

                      {/* Product Description + Check & Caution */}
                      <div className="space-y-5 md:col-span-8">
                        <div>
                          <p className="text-xs font-bold tracking-wider text-[#B84A24]">
                            {product.label}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-[#16243B]">
                            {product.description}
                          </p>
                        </div>

                        <dl className="divide-y divide-[#E6DEC8] border border-[#E6DEC8] bg-white p-5 text-sm">
                          <div className="pb-4">
                            <dt className="font-bold text-[#B84A24]">확인할 정보</dt>
                            <dd className="mt-1.5 leading-relaxed text-[#283345]">
                              {product.check}
                            </dd>
                          </div>
                          <div className="pt-4">
                            <dt className="font-bold text-[#B84A24]">주의사항</dt>
                            <dd className="mt-1.5 leading-relaxed text-[#283345]">
                              {product.caution}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </section>

      {/* Four Verification Steps */}
      <section className="mt-14 border border-[#E6DEC8] bg-white p-6 sm:p-8">
        <p className="text-xs font-bold tracking-wider text-[#B84A24]">
          실물 라벨 대조 절차
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-[#16243B]">
          사용 전에 확인할 네 가지
        </h2>
        <ol className="mt-6 divide-y divide-[#E6DEC8]">
          {[
            '실물 제품의 정확한 명칭과 제조업체를 확인합니다.',
            '국내 의약품이라면 의약품안전나라의 동일 제품 정보를 확인합니다.',
            '공식 설명서에서 용도·금기·상호작용·부작용을 확인합니다.',
            '기저질환과 복용 중인 약을 알리고 의사·약사와 상담합니다.',
          ].map((step, i) => (
            <li key={step} className="flex items-baseline gap-4 py-3.5 text-sm">
              <span className="tabular-nums font-extrabold text-[#B84A24]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-[#16243B]">{step}</span>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href="https://nedrug.mfds.go.kr/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#16243B] px-5 py-3 text-sm font-bold text-[#F2B94B] transition-colors hover:bg-[#B84A24] hover:text-white"
          >
            <span>식약처 의약품안전나라</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-[#4B5565]">
          묶음 패키지 자료는 개별 구성품을 검증할 수 없어 별도 패키지 상품 정보로
          게시하지 않았으며, 제품 식별 사진은 AI 생성 생활 이미지와 별개로 첨부된
          원본 이미지에서 광고 문구를 제외해 추출했습니다. 제품명만으로 정품·허가·안전성을
          보증하지 않습니다.
        </p>
      </section>

      {/* Lightbox Modal for Larger Product Image */}
      {lightboxProduct && lightboxProduct.imageSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#16243B]/75 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxProduct(null);
          }}
        >
          <div className="w-full max-w-lg border border-[#E6DEC8] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-[#E6DEC8] pb-4">
              <div>
                <p className="text-xs font-bold text-[#B84A24]">
                  {lightboxProduct.group}
                </p>
                <h3
                  id="lightbox-title"
                  className="mt-0.5 text-xl font-extrabold text-[#16243B]"
                >
                  {lightboxProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxProduct(null)}
                aria-label="크게 보기 닫기"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D9CEB8] text-[#16243B] hover:border-[#B84A24] hover:text-[#B84A24]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-5 flex h-80 items-center justify-center bg-white p-2">
              <img
                src={lightboxProduct.imageSrc}
                alt={lightboxProduct.imageAlt}
                className="max-h-full max-w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="mt-4 border-t border-[#E6DEC8] pt-3 text-xs leading-relaxed text-[#4B5565]">
              {lightboxProduct.sourceNote}. 실제 성분·함량·허가 여부는 실물 라벨과
              식약처 공식 자료로 확인하세요.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
