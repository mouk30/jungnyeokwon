import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { ARTICLES, ArticleItem } from '../data/articles';
import { SOURCE_MAP } from '../data/sources';

interface ArticlePageProps {
  article: ArticleItem;
  onNavigate: (path: string) => void;
}

export function ArticlePage({ article, onNavigate }: ArticlePageProps) {
  const sameCategory = ARTICLES.filter(
    (item) => item.category === article.category && item.slug !== article.slug
  );
  const otherArticles = ARTICLES.filter(
    (item) => item.slug !== article.slug && !sameCategory.includes(item)
  );
  const related = [...sameCategory, ...otherArticles].slice(0, 2);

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
        <a
          href="/#journal"
          onClick={(e) => handleNav(e, '/#journal')}
          className="hover:text-[#B84A24] hover:underline"
        >
          매거진
        </a>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-[#B84A24]">{article.category}</span>
      </nav>

      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-bold tracking-wider text-[#B84A24]">
          매거진 · {article.category}
          {article.subtopic ? ` · ${article.subtopic}` : ''}
        </p>
        <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight text-[#16243B] sm:text-4xl lg:text-5xl">
          {article.title}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#4B5565] sm:text-lg">
          {article.lead}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4B5565]">
          <span>생활관리 가이드</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{article.readTime}분 읽기</span>
          <span aria-hidden="true">·</span>
          <span>자료 확인 2026.12.18</span>
          <span aria-hidden="true">·</span>
          <span>전문 의료인 검토 미실시</span>
        </div>
      </header>

      <figure className="mt-8 overflow-hidden">
        <div className="bg-[#F4EFE4]">
          <img
            src={article.imageSrc}
            alt={article.imageAlt}
            className="max-h-[480px] w-full object-cover object-[50%_20%]"
            referrerPolicy="no-referrer"
          />
        </div>
        <figcaption className="mt-2.5 text-xs text-[#647082]">
          AI 생성 편집 이미지 · 실제 체험이나 의료 효과의 증거가 아닙니다.
        </figcaption>
      </figure>

      <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
        <nav
          aria-label="기사 목차"
          className="border-t-2 border-[#16243B] pt-4 lg:sticky lg:top-24 lg:col-span-3"
        >
          <h2 className="text-xs font-extrabold tracking-wider text-[#16243B]">
            이 글의 순서
          </h2>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:gap-y-0 lg:divide-y lg:divide-[#E6DEC8]">
            {article.sections.map((section, idx) => (
              <a
                key={section.heading}
                href={`#part-${idx + 1}`}
                className="py-2 text-xs font-medium text-[#4B5565] transition-colors hover:text-[#B84A24]"
              >
                {section.heading}
              </a>
            ))}
            <a
              href="#practice"
              className="py-2 text-xs font-medium text-[#4B5565] transition-colors hover:text-[#B84A24]"
            >
              작은 실천
            </a>
            <a
              href="#caution"
              className="py-2 text-xs font-medium text-[#4B5565] transition-colors hover:text-[#B84A24]"
            >
              주의사항
            </a>
            <a
              href="#references"
              className="py-2 text-xs font-medium text-[#4B5565] transition-colors hover:text-[#B84A24]"
            >
              참고 자료
            </a>
          </div>
        </nav>

        <article className="max-w-2xl lg:col-span-9">
          {/* Summary Box with hairline border */}
          <div className="border border-[#E6DEC8] bg-[#F4EFE4] p-6 sm:p-7">
            <h2 className="text-sm font-extrabold text-[#B84A24]">먼저 알아둘 점</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#16243B]">
              {article.summary.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="mt-10 space-y-10">
            {article.sections.map((section, idx) => (
              <section
                key={section.heading}
                id={`part-${idx + 1}`}
                className="scroll-mt-24"
              >
                <h2 className="text-xl font-extrabold tracking-tight text-[#16243B] sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-[1.85] text-[#283345]">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Practice Checklist */}
          <section
            id="practice"
            className="mt-12 scroll-mt-24 border border-[#E6DEC8] bg-white p-6 sm:p-7"
          >
            <h2 className="text-lg font-extrabold text-[#16243B]">
              생활에 적용하는 작은 실천
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[#283345]">
              {article.practice.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[#4B5565]">
              실천 항목은 편집상의 예시입니다. 개인별 의료 지시가 아닙니다.
            </p>
          </section>

          {/* Warning Box */}
          <aside
            id="caution"
            className="mt-8 scroll-mt-24 border border-[#B84A24]/30 bg-[#B84A24]/5 p-6 sm:p-7"
          >
            <h2 className="text-base font-extrabold text-[#B84A24]">
              주의할 점과 상담이 필요한 때
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#16243B]">
              {article.caution}
            </p>
          </aside>

          {/* Official Sources */}
          <section
            id="references"
            className="mt-10 scroll-mt-24 border-t border-[#E6DEC8] pt-8"
          >
            <h2 className="text-lg font-extrabold text-[#16243B]">
              공식 출처와 적용 범위
            </h2>
            <div className="mt-4 space-y-4">
              {article.sources.map((sid) => {
                const src = SOURCE_MAP[sid];
                if (!src) return null;
                return (
                  <div key={src.id} className="border-b border-[#E6DEC8] pb-4">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-bold text-[#B84A24] underline underline-offset-4 hover:text-[#983A1A]"
                    >
                      <span>
                        {src.org} · {src.title}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <div className="mt-1 text-xs text-[#647082]">
                      자료 날짜: {src.date}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B5565]">
                      {src.scope}
                    </p>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-[#4B5565]">
              이 글은 원출처의 일반 정보를 한국어로 재구성했습니다. 의료인의 개인별
              진단과 처방을 대신하지 않습니다.
            </p>
          </section>
        </article>
      </div>

      {/* Related Articles */}
      <section className="mt-16 border-t border-[#E6DEC8] pt-10">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-extrabold text-[#16243B]">함께 읽을 이야기</h2>
          <a
            href="/#journal"
            onClick={(e) => handleNav(e, '/#journal')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B84A24] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>목록으로</span>
          </a>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {related.map((rel) => (
            <a
              key={rel.slug}
              href={`/articles/${rel.slug}`}
              onClick={(e) => handleNav(e, `/articles/${rel.slug}`)}
              className="group flex items-start justify-between gap-4 border border-[#E6DEC8] bg-white p-5 transition-colors hover:border-[#B84A24]"
            >
              <div>
                <div className="text-xs font-semibold text-[#B84A24]">
                  {rel.category}
                </div>
                <div className="mt-1 text-base font-bold text-[#16243B] group-hover:text-[#B84A24]">
                  {rel.title}
                </div>
              </div>
              <ArrowUpRight
                className="mt-1 h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#B84A24]"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
