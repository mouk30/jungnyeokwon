import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { PRODUCTS } from '../data/products';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

interface SearchEntry {
  title: string;
  category: string;
  keywords: string;
  url: string;
}

export function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const entries = useMemo<SearchEntry[]>(() => {
    const articleEntries: SearchEntry[] = ARTICLES.map((a) => ({
      title: a.title,
      category: a.category,
      keywords: `${a.title} ${a.category} ${a.excerpt} ${a.lead}`,
      url: `/articles/${a.slug}`,
    }));

    const productEntries: SearchEntry[] = PRODUCTS.map((p) => ({
      title: `${p.name} — ${p.group}`,
      category: '제품 주의사항',
      keywords: `${p.name} ${p.group} ${p.label} ${p.description}`,
      url: `/products?q=${encodeURIComponent(p.name)}`,
    }));

    const infoEntries: SearchEntry[] = [
      {
        title: '제품 설명과 주의사항 전체 보기',
        category: '제품정보',
        keywords: '제품 설명 주의사항 라벨 확인 식약처',
        url: '/products',
      },
      {
        title: '정력원 매거진소개와 편집 원칙',
        category: '사이트 안내',
        keywords: '매거진소개 출처 광고 제외 정보 한계 운영 책임 편집원칙',
        url: '/principles',
      },
      {
        title: '공식 출처와 확인 범위',
        category: '참고 자료',
        keywords: 'WHO NIA FDA 식약처 의약품안전나라',
        url: '/sources',
      },
    ];

    return [...articleEntries, ...productEntries, ...infoEntries];
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const matches = useMemo(() => {
    const normalized = query.toLocaleLowerCase('ko-KR').replace(/\s+/g, ' ').trim();
    if (!normalized) return entries.slice(0, 8);
    return entries.filter((entry) =>
      entry.keywords.toLocaleLowerCase('ko-KR').includes(normalized)
    );
  }, [entries, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#16243B]/65 px-4 pt-16 backdrop-blur-xs sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl border border-[#E6DEC8] bg-[#FDFBF7] p-6 shadow-2xl sm:p-8">
        <div className="flex items-center justify-between gap-4 border-b border-[#E6DEC8] pb-4">
          <h2
            id="search-dialog-title"
            className="text-xl font-bold tracking-tight text-[#16243B]"
          >
            어떤 정보가 궁금하신가요?
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="검색 닫기"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#D9CEB8] text-[#16243B] transition-colors hover:border-[#B84A24] hover:text-[#B84A24]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5">
          <label
            htmlFor="journal-search-input"
            className="block text-xs font-medium text-[#4B5565]"
          >
            기사 제목, 주제 또는 제품명을 입력하세요. (입력 정보는 서버로 전송되지 않습니다)
          </label>
          <div className="relative mt-2">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id="journal-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="예: 걷기, 수면, 비닉스, 프로코밀"
              autoComplete="off"
              className="w-full border border-[#D9CEB8] bg-white py-3 pl-10 pr-4 text-sm text-[#16243B] placeholder:text-slate-400 focus:border-[#B84A24] focus:outline-none"
            />
          </div>
        </div>

        <p
          role="status"
          aria-live="polite"
          className="mt-3 text-xs font-medium text-[#4B5565] tabular-nums"
        >
          {matches.length > 0
            ? `${matches.length}개의 콘텐츠를 찾았습니다.`
            : '검색 결과가 없습니다. 걷기, 식사, 수면, 제품명 등의 단어로 다시 검색해보세요.'}
        </p>

        <div className="mt-4 max-h-[46vh] divide-y divide-[#E6DEC8] overflow-y-auto border-t border-[#E6DEC8]">
          {matches.map((item) => (
            <a
              key={`${item.url}-${item.title}`}
              href={item.url}
              onClick={(e) => {
                e.preventDefault();
                onClose();
                onNavigate(item.url);
              }}
              className="group flex items-center justify-between gap-4 py-3.5 transition-colors hover:bg-[#F4EFE4]/70"
            >
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#B84A24]">
                  {item.category}
                </div>
                <div className="mt-0.5 truncate text-sm font-bold text-[#16243B] group-hover:underline">
                  {item.title}
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B84A24]"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
