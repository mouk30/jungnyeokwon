import { ArrowUpRight } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <p className="text-xs font-bold tracking-widest text-[#B84A24]">
        404 · 찾을 수 없는 페이지
      </p>
      <h1 className="mt-3 text-3xl font-black tracking-tight text-[#16243B] sm:text-5xl">
        찾으시는 페이지가 없습니다.
      </h1>
      <p className="mt-4 max-w-lg text-base text-[#4B5565]">
        주소를 다시 확인하거나 매거진 홈에서 건강정보와 제품 주의사항을 찾아보세요.
      </p>
      <div className="mt-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 bg-[#16243B] px-6 py-3.5 text-sm font-bold text-[#F2B94B] transition-colors hover:bg-[#B84A24] hover:text-white"
        >
          <span>매거진 홈으로 돌아가기</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
