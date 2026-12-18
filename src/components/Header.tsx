import { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export type NavSection = 'magazine' | 'habits' | 'products' | 'principles';

const EXTERNAL_SITE_URL = 'https://bitmon02.shop/';

interface HeaderProps {
  activeNav: NavSection;
  onNavigate: (path: string) => void;
}

export function BrandEmblem() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M4 5H11L16 12L11 19H4L9 12L4 5Z"
        fill="#B84A24"
      />
      <path
        d="M13 5H17L22 12L17 19H13L18 12L13 5Z"
        fill="#E5A93B"
      />
    </svg>
  );
}

export function Header({ activeNav, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  const navItems: { key: NavSection; label: string; href: string }[] = [
    { key: 'magazine', label: '매거진', href: '/#journal' },
    { key: 'habits', label: '건강습관', href: '/#habits' },
    { key: 'products', label: '제품정보', href: '/products' },
    { key: 'principles', label: '매거진소개', href: '/principles' },
  ];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#F2B94B] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#16243B]"
      >
        본문 바로가기
      </a>
      <header className="sticky top-0 z-40 border-b border-[#E6DEC8] bg-[#FDFBF7]/95 text-[#16243B] backdrop-blur-sm">
        <div className="mx-auto flex min-h-[72px] max-w-[1200px] items-center justify-between gap-3 px-4 py-2 sm:min-h-[80px] sm:gap-6 sm:px-6 lg:px-8">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label="정력원 매거진 홈"
            className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xl font-black tracking-tight text-[#16243B] transition-colors hover:text-[#B84A24] sm:text-2xl"
          >
            <BrandEmblem />
            <span>정력원</span>
          </a>

          <nav className="hidden items-center gap-6 md:flex lg:gap-8" aria-label="주요 메뉴">
            {navItems.map((item) => {
              const isActive = item.key === activeNav;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative shrink-0 whitespace-nowrap py-2.5 text-[15px] font-bold transition-colors lg:text-base ${
                    isActive
                      ? 'text-[#B84A24]'
                      : 'text-[#4B5565] hover:text-[#16243B]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#B84A24]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={EXTERNAL_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap bg-[#B84A24] px-4 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#983A1A] sm:min-h-[50px] sm:gap-2 sm:px-6 sm:py-3 sm:text-base"
            >
              <span>정력원 둘러보기</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#D9CEB8] bg-white text-[#16243B] transition-colors hover:border-[#B84A24] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav"
            aria-label="모바일 메뉴"
            className="border-t border-[#E6DEC8] bg-[#F4EFE4] px-4 py-3 md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#E6DEC8]">
              {navItems.map((item) => {
                const isActive = item.key === activeNav;
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[48px] items-center justify-between py-2.5 text-base font-bold ${
                      isActive ? 'text-[#B84A24]' : 'text-[#16243B]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
