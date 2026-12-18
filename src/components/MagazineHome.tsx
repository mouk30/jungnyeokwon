import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  ARTICLES,
  ARTICLE_MAP,
  CATEGORIES,
  ArticleCategory,
  ProstateSubtopic,
} from '../data/articles';

interface MagazineHomeProps {
  onNavigate: (path: string) => void;
}

const HERO_IMAGE = '/src/assets/images/hero_vibrant_men_1797568151408.jpg';

const PROSTATE_SUBTOPICS: ('전체' | ProstateSubtopic)[] = [
  '전체',
  '기초와 통계',
  '증상과 진단',
  '약물과 수술',
  '음식과 생활',
  '관리와 FAQ',
];

export function MagazineHome({ onNavigate }: MagazineHomeProps) {
  const [selectedCategory, setSelectedCategory] = useState<'전체' | ArticleCategory>('전체');
  const [selectedSubtopic, setSelectedSubtopic] = useState<'전체' | ProstateSubtopic>('전체');
  const [checkedHabits, setCheckedHabits] = useState<Record<string, boolean>>({});

  const filteredArticles = ARTICLES.filter((article) => {
    if (selectedCategory !== '전체' && article.category !== selectedCategory) {
      return false;
    }
    if (
      selectedCategory === '전립선 건강' &&
      selectedSubtopic !== '전체' &&
      article.subtopic !== selectedSubtopic
    ) {
      return false;
    }
    return true;
  });

  const completedHabitsCount = Object.values(checkedHabits).filter(Boolean).length;

  const toggleHabit = (id: string) => {
    setCheckedHabits((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleTopicStripClick = (cat: ArticleCategory) => {
    setSelectedCategory(cat);
    if (cat !== '전립선 건강') {
      setSelectedSubtopic('전체');
    }
    const journalEl = document.getElementById('journal');
    if (journalEl) {
      journalEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCategorySelect = (cat: '전체' | ArticleCategory) => {
    setSelectedCategory(cat);
    if (cat !== '전립선 건강') {
      setSelectedSubtopic('전체');
    }
  };

  const leadArticle = ARTICLE_MAP['prostate-hypertrophy-meaning'] || ARTICLE_MAP['walking'];
  const secondaryArticles = [
    ARTICLE_MAP['prostate-good-foods-and-recipes'] || ARTICLE_MAP['balanced-meal'],
    ARTICLE_MAP['walking'] || ARTICLE_MAP['sleep-rhythm'],
  ];

  const habitsList = [
    {
      id: 'move',
      num: '01',
      title: '힘있게 움직이기',
      desc: '햇살 좋은 시간대에 내 몸에 맞는 걸음 속도와 동선을 정해보세요.',
    },
    {
      id: 'meal',
      num: '02',
      title: '한 끼 구성 살피기',
      desc: '오늘 먹은 식사에 단백질과 채소가 균형 있게 들어갔나요?',
    },
    {
      id: 'rest',
      num: '03',
      title: '제때 회복 남기기',
      desc: '잠들기 전 화면을 끄고 내일 상쾌한 기상 시간을 정해보세요.',
    },
  ];

  return (
    <div>
      {/* Bright Sunlit Editorial Cover Hero */}
      <section
        aria-labelledby="hero-title"
        className="relative bg-[#F9F4E8] text-[#16243B]"
      >
        {/* Mobile portrait: uncropped sunlit men clearly visible with zero text overlay */}
        <div className="relative aspect-[16/10] w-full overflow-hidden md:hidden">
          <img
            src={HERO_IMAGE}
            alt="밝은 햇살 아래 환하게 웃으며 활기차게 걷는 중장년 남성들을 표현한 편집 이미지"
            className="h-full w-full object-cover object-[72%_18%]"
            referrerPolicy="no-referrer"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#F9F4E8] to-transparent" />
        </div>

        {/* Desktop full-bleed bright sunlit cover + airy ivory readability gradient */}
        <div className="relative mx-auto max-w-[1440px] md:min-h-[580px] lg:min-h-[640px]">
          <div className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block">
            <img
              src={HERO_IMAGE}
              alt="밝은 햇살 아래 환하게 웃으며 활기차게 걷는 중장년 남성들을 표현한 편집 이미지"
              className="h-full w-full object-cover object-[72%_18%]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F9F4E8] via-[#F9F4E8]/92 via-42% to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F9F4E8]/70 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col justify-center px-4 pb-10 pt-3 sm:px-6 md:min-h-[580px] md:py-20 lg:min-h-[640px] lg:px-8">
            <div className="max-w-xl">
              <p className="text-xs font-extrabold tracking-widest text-[#B84A24]">
                남성활력건강 매거진 · 4060 액티브 라이프스타일
              </p>
              <h1
                id="hero-title"
                className="mt-4 text-4xl font-black leading-[1.2] tracking-tight text-[#16243B] sm:text-5xl lg:text-6xl"
              >
                다시, 힘차게.
                <br />
                <span className="text-[#B84A24]">활기찬 지금의 나답게.</span>
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#384457] sm:text-lg">
                햇빛 아래 힘있게 걷고, 균형 있게 먹고, 제때 회복하는 일.
                <br className="hidden sm:inline" />
                건강하고 활기찬 40대 이후의 일상을 위한 생활 가이드와 제품 주의사항을
                명쾌하게 정리했습니다.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="https://bitmon02.shop/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[54px] items-center gap-2.5 bg-[#B84A24] px-8 py-4 text-base font-extrabold text-white shadow-md transition-colors hover:bg-[#983A1A] sm:text-lg"
                >
                  <span>정력원 둘러보기</span>
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href="/products"
                  onClick={(e) => handleLink(e, '/products')}
                  className="inline-flex min-h-[54px] items-center gap-1.5 border border-[#16243B]/30 bg-white/90 px-6 py-4 text-sm font-bold text-[#16243B] transition-colors hover:border-[#B84A24] hover:text-[#B84A24] sm:text-base"
                >
                  <span>제품 주의사항 먼저 보기</span>
                </a>
              </div>

              <p className="mt-6 text-xs text-[#596475]">
                표지 인물: AI 생성 편집 이미지 · 실제 후기나 의료 효과의 증거가 아닙니다.
              </p>
            </div>
          </div>
        </div>

        {/* Topic Strip: 전립선 건강 · 운동 · 영양 · 회복 · 생활안전 */}
        <div className="border-t border-[#E6DEC8] bg-[#16243B] text-white">
          <div className="mx-auto grid max-w-[1200px] grid-cols-2 divide-x divide-white/15 sm:grid-cols-5">
            {[
              { num: '01', label: '전립선 건강 20선', cat: '전립선 건강' as ArticleCategory },
              { num: '02', label: '운동 · 움직임', cat: '움직임' as ArticleCategory },
              { num: '03', label: '영양 · 식사구성', cat: '식사와 영양' as ArticleCategory },
              { num: '04', label: '회복 · 수면리듬', cat: '수면과 회복' as ArticleCategory },
              { num: '05', label: '생활 · 복용안전', cat: '생활과 안전' as ArticleCategory },
            ].map((topic) => (
              <button
                key={topic.num}
                type="button"
                onClick={() => handleTopicStripClick(topic.cat)}
                className="group flex items-center justify-between px-4 py-4 text-left transition-colors hover:bg-white/10 sm:px-5"
              >
                <span className="flex items-baseline gap-2">
                  <span className="tabular-nums text-xs font-bold text-[#F2B94B]">
                    {topic.num}
                  </span>
                  <span className="text-sm font-semibold text-white group-hover:text-[#F2B94B]">
                    {topic.label}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#F2B94B]"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 01 / Editor's Selection — Asymmetric 3-Tier Editorial Layout */}
      <section
        aria-labelledby="picks-title"
        className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#E6DEC8] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#B84A24]">
              01 · 오늘 먼저 읽을 이야기
            </p>
            <h2
              id="picks-title"
              className="mt-2 text-2xl font-extrabold tracking-tight text-[#16243B] sm:text-3xl"
            >
              움직임과 영양, 회복의 순서
            </h2>
          </div>
          <p className="text-sm text-[#4B5565]">
            특정 제품이 아닌 매일의 활기찬 생활 과업에서 출발한 가이드입니다.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Dominant Lead Story */}
          <article className="group lg:col-span-7">
            <a
              href={`/articles/${leadArticle.slug}`}
              onClick={(e) => handleLink(e, `/articles/${leadArticle.slug}`)}
              className="block overflow-hidden bg-[#F4EFE4]"
            >
              <img
                src={leadArticle.imageSrc}
                alt={leadArticle.imageAlt}
                className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />
            </a>
            <p className="mt-2.5 text-xs text-[#647082]">
              AI 생성 편집 이미지 · 실제 체험이나 의료 효과의 증거가 아닙니다.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-[#B84A24]">
              <span>{leadArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-[#4B5565]">
                {leadArticle.readTime}분 읽기
              </span>
            </div>
            <h3 className="mt-2 text-2xl font-extrabold leading-snug tracking-tight text-[#16243B] sm:text-3xl">
              <a
                href={`/articles/${leadArticle.slug}`}
                onClick={(e) => handleLink(e, `/articles/${leadArticle.slug}`)}
                className="hover:text-[#B84A24]"
              >
                {leadArticle.title}
              </a>
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#4B5565]">
              {leadArticle.excerpt}
            </p>
            <a
              href={`/articles/${leadArticle.slug}`}
              onClick={(e) => handleLink(e, `/articles/${leadArticle.slug}`)}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#B84A24] hover:underline"
            >
              <span>이야기 읽기</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>

          {/* Secondary Stacked Features */}
          <div className="flex flex-col divide-y divide-[#E6DEC8] border-t border-[#E6DEC8] lg:col-span-5 lg:border-t-0">
            {secondaryArticles.map((article, idx) => (
              <article
                key={article.slug}
                className={`group ${idx === 0 ? 'pb-8 pt-6 lg:pt-0' : 'pt-8'}`}
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-start">
                  <a
                    href={`/articles/${article.slug}`}
                    onClick={(e) => handleLink(e, `/articles/${article.slug}`)}
                    className="block overflow-hidden bg-[#F4EFE4] sm:col-span-5"
                  >
                    <img
                      src={article.imageSrc}
                      alt={article.imageAlt}
                      className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      referrerPolicy="no-referrer"
                    />
                  </a>
                  <div className="sm:col-span-7">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#B84A24]">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums text-[#4B5565]">
                        {article.readTime}분 읽기
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#16243B]">
                      <a
                        href={`/articles/${article.slug}`}
                        onClick={(e) => handleLink(e, `/articles/${article.slug}`)}
                        className="hover:text-[#B84A24]"
                      >
                        {article.title}
                      </a>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#4B5565]">
                      {article.excerpt}
                    </p>
                    <a
                      href={`/articles/${article.slug}`}
                      onClick={(e) => handleLink(e, `/articles/${article.slug}`)}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#B84A24] hover:underline"
                    >
                      <span>이야기 읽기</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mediterranean Navy + Golden Sun Habit Check Band */}
      <section
        id="habits"
        aria-labelledby="habit-title"
        className="bg-[#16243B] text-white"
      >
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold tracking-wider text-[#F2B94B]">
                작은 건강습관 실천
              </p>
              <h2
                id="habit-title"
                className="mt-2 text-2xl font-extrabold leading-snug text-white sm:text-3xl"
              >
                오늘의 활력 리듬,
                <br />
                한 가지부터 체크하기
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                생활상의 실천 예시입니다. 의학적 점수나 진단을 매기지 않으며,
                체크 결과는 서버로 전송되지 않습니다.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid gap-4 sm:grid-cols-3">
                {habitsList.map((habit) => {
                  const checked = !!checkedHabits[habit.id];
                  return (
                    <button
                      key={habit.id}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleHabit(habit.id)}
                      className={`flex flex-col justify-between border p-5 text-left transition-colors ${
                        checked
                          ? 'border-[#F2B94B] bg-[#1F3454]'
                          : 'border-white/20 bg-white/5 hover:border-[#F2B94B]/60'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="tabular-nums text-xl font-extrabold text-[#F2B94B]">
                          {habit.num}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-6 w-6 items-center justify-center border ${
                            checked
                              ? 'border-[#F2B94B] bg-[#F2B94B] text-[#16243B]'
                              : 'border-white/40 bg-transparent'
                          }`}
                        >
                          {checked && <Check className="h-4 w-4 stroke-[3]" />}
                        </span>
                      </div>
                      <div className="mt-5">
                        <div className="text-base font-bold text-white">
                          {habit.title}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                          {habit.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p
                role="status"
                aria-live="polite"
                className="mt-4 text-xs text-slate-200"
              >
                {completedHabitsCount > 0
                  ? `오늘 ${completedHabitsCount}가지 실천을 표시했습니다. 체크는 현재 화면에만 남으며 건강 평가에 사용되지 않습니다.`
                  : '오늘 해본 일을 가볍게 눌러 체크해보세요. 개인 건강정보를 수집하지 않습니다.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Prostate Health Core Briefing Band */}
      <section
        id="prostate"
        aria-labelledby="prostate-briefing-title"
        className="border-t border-[#E6DEC8] bg-[#F4EFE4]"
      >
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E6DEC8] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#B84A24]">
                전립선 건강 스페셜 · 핵심 가이드
              </p>
              <h2
                id="prostate-briefing-title"
                className="mt-2 text-2xl font-extrabold tracking-tight text-[#16243B] sm:text-3xl"
              >
                중년 이후 꼭 알아야 할 전립선 건강 기준
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleTopicStripClick('전립선 건강')}
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 bg-[#16243B] px-6 py-3 text-sm font-bold text-[#F2B94B] transition-colors hover:bg-[#B84A24] hover:text-white"
            >
              <span>전립선 건강 칼럼 20편 보기</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Factual Stats Strip */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="border border-[#E6DEC8] bg-white p-5">
              <div className="text-xs font-bold text-[#B84A24]">중장년 유병 분포</div>
              <div className="mt-1.5 text-2xl font-black text-[#16243B]">
                50대 40% · 60대 70%
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5565]">
                방광 아래 요도를 감싸는 전립선은 나이가 들며 커질 수 있으며 50대 이상에서 배뇨 불편이 흔해집니다.
              </p>
            </div>
            <div className="border border-[#E6DEC8] bg-white p-5">
              <div className="text-xs font-bold text-[#B84A24]">국내 진료 환자 추이</div>
              <div className="mt-1.5 text-2xl font-black text-[#16243B]">
                2024년 약 158만 명
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5565]">
                건강보험심사평가원 통계상 2020년 약 130만 명 대비 5년 새 약 21% 증가했습니다.
              </p>
            </div>
            <div className="border border-[#E6DEC8] bg-white p-5">
              <div className="text-xs font-bold text-[#B84A24]">감별 검사의 중요성</div>
              <div className="mt-1.5 text-2xl font-black text-[#16243B]">
                증상만으론 구분 불가
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5565]">
                전립선비대증은 암으로 변하지 않지만, 2023년 남성 암 발생 1위인 전립선암과 증상이 겹쳐 확인이 필요합니다.
              </p>
            </div>
          </div>

          {/* 4 Essential Reminders */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              {
                num: '기억 01',
                title: '크기가 크다고 모두 치료가 필요한 것은 아닙니다',
                desc: '전립선 크기·증상 불편 정도·요속·잔뇨량·방광 기능·합병증 위험을 함께 보고 대기관찰·약물·시술을 결정합니다.',
              },
              {
                num: '기억 02',
                title: '약물과 비약물 치료는 장단점을 함께 살핍니다',
                desc: '알파차단제는 기립저혈압·백내장 수술 고지, 5알파환원효소억제제는 PSA 저하, 감기약 항히스타민제는 요폐에 주의합니다.',
              },
              {
                num: '기억 03',
                title: '식습관·운동·저녁 수분 조절이 일상을 지킵니다',
                desc: '붉은 육류·고지방·카페인·술·저녁 7시 이후 수분을 줄이고, 걷기·근력운동·변비 예방으로 배뇨 부담을 낮춥니다.',
              },
              {
                num: '기억 04',
                title: '혈뇨·고열·급성 요폐 시 즉시 병원을 찾으세요',
                desc: '오래 방치하면 요폐·반복 요로감염·방광결석·신장 기능 저하 위험이 커지며 건강기능식품은 치료제를 대신할 수 없습니다.',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="border border-[#E6DEC8] bg-white/80 p-5"
              >
                <div className="text-xs font-extrabold text-[#B84A24]">{item.num}</div>
                <h3 className="mt-1 text-base font-bold text-[#16243B]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5565]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / The Journal — Interactive Filter + Editorial Index Rows */}
      <section
        id="journal"
        aria-labelledby="journal-title"
        className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#E6DEC8] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#B84A24]">
              02 · 전체 매거진 목록
            </p>
            <h2
              id="journal-title"
              className="mt-2 text-2xl font-extrabold tracking-tight text-[#16243B] sm:text-3xl"
            >
              전립선 건강 20선과 생활관리 가이드
            </h2>
          </div>
          <p className="text-sm text-[#4B5565]">
            전립선 건강 집중 칼럼 20편과 일상의 생활관리 8편, 총 {ARTICLES.length}편
          </p>
        </div>

        {/* Category Filter Controls + Count */}
        <div className="border-b border-[#E6DEC8] py-4">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="기사 주제 선택">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                const count =
                  category === '전체'
                    ? ARTICLES.length
                    : ARTICLES.filter((a) => a.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleCategorySelect(category)}
                    className={`min-h-[42px] whitespace-nowrap px-4 py-2 text-xs font-bold transition-colors ${
                      active
                        ? 'bg-[#16243B] text-[#F2B94B]'
                        : 'bg-transparent text-[#4B5565] hover:bg-[#F4EFE4] hover:text-[#16243B]'
                    }`}
                  >
                    {category} ({count})
                  </button>
                );
              })}
            </div>
            <span
              role="status"
              aria-live="polite"
              className="tabular-nums text-xs font-semibold text-[#4B5565]"
            >
              {filteredArticles.length}편의 칼럼
            </span>
          </div>

          {selectedCategory === '전립선 건강' && (
            <div
              className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#E6DEC8]/70 pt-3"
              role="group"
              aria-label="전립선 건강 세부 주제 선택"
            >
              <span className="mr-1 text-xs font-bold text-[#16243B]">세부 주제:</span>
              {PROSTATE_SUBTOPICS.map((sub) => {
                const active = selectedSubtopic === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSubtopic(sub)}
                    className={`min-h-[34px] whitespace-nowrap border px-3 py-1 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#B84A24] bg-[#B84A24] text-white'
                        : 'border-[#E6DEC8] bg-white text-[#4B5565] hover:border-[#B84A24] hover:text-[#B84A24]'
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="divide-y divide-[#E6DEC8]">
          {filteredArticles.map((article, idx) => (
            <article
              key={article.slug}
              className="group grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-center sm:gap-6"
            >
              <div className="flex flex-wrap items-center gap-2.5 sm:col-span-3">
                <span className="tabular-nums text-xl font-black text-[#B8C0CC] group-hover:text-[#B84A24]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-xs font-bold text-[#B84A24]">
                  {article.category}
                </span>
                {article.subtopic && (
                  <span className="text-xs font-medium text-[#647082]">
                    · {article.subtopic}
                  </span>
                )}
              </div>

              <div className="sm:col-span-8">
                <h3 className="text-lg font-bold text-[#16243B] group-hover:text-[#B84A24] group-hover:underline">
                  <a
                    href={`/articles/${article.slug}`}
                    onClick={(e) => handleLink(e, `/articles/${article.slug}`)}
                  >
                    {article.title}
                  </a>
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5565]">
                  {article.excerpt}
                </p>
              </div>

              <div className="hidden justify-end sm:col-span-1 sm:flex">
                <a
                  href={`/articles/${article.slug}`}
                  onClick={(e) => handleLink(e, `/articles/${article.slug}`)}
                  aria-label={`${article.title} 읽기`}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#E6DEC8] text-[#16243B] transition-colors group-hover:border-[#B84A24] group-hover:bg-[#B84A24] group-hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 03 / Product Information Safety Bridge */}
      <section
        aria-labelledby="product-bridge-title"
        className="border-t border-[#E6DEC8] bg-[#F4EFE4]"
      >
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-wider text-[#B84A24]">
                03 · 제품정보 확인 가이드
              </p>
              <h2
                id="product-bridge-title"
                className="mt-2 text-2xl font-extrabold leading-snug text-[#16243B] sm:text-3xl"
              >
                제품명보다 먼저,
                <br />
                확인할 정보를 읽어보세요.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4B5565]">
                첨부된 제품 자료의 명칭과 식별 사진을 건강 기사와 분리해 안내합니다.
                가격·할인·구매 유도 없이 실물 표시 확인과 안전 주의사항만 정리했습니다.
              </p>
            </div>

            <div className="border border-[#E6DEC8] bg-white p-6 sm:p-8 lg:col-span-7">
              <h3 className="text-lg font-bold text-[#16243B]">
                안전한 판단을 위한 확인 순서
              </h3>
              <ol className="mt-4 divide-y divide-[#E6DEC8]">
                <li className="flex items-baseline gap-4 py-3 text-sm">
                  <span className="tabular-nums font-bold text-[#B84A24]">01</span>
                  <span>정확한 제품명과 제조업체·제형 표시를 확인합니다.</span>
                </li>
                <li className="flex items-baseline gap-4 py-3 text-sm">
                  <span className="tabular-nums font-bold text-[#B84A24]">02</span>
                  <span>성분·제품 분류·허가사항을 공식 자료와 대조합니다.</span>
                </li>
                <li className="flex items-baseline gap-4 py-3 text-sm">
                  <span className="tabular-nums font-bold text-[#B84A24]">03</span>
                  <span>현재 복용약과 건강 상태를 의사·약사에게 알립니다.</span>
                </li>
              </ol>
              <div className="mt-6">
                <a
                  href="/products"
                  onClick={(e) => handleLink(e, '/products')}
                  className="inline-flex items-center gap-2 bg-[#16243B] px-6 py-3.5 text-sm font-bold text-[#F2B94B] transition-colors hover:bg-[#B84A24] hover:text-white"
                >
                  <span>제품 설명 · 주의사항 읽기</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <aside className="mt-10 border border-[#E6DEC8] bg-white px-6 py-5 text-xs leading-relaxed text-[#4B5565] sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <strong className="mr-2 font-bold text-[#16243B]">정보 이용 안내</strong>
              이 매거진은 일반 건강정보를 제공합니다. 음식·영양제·생활습관이 특정
              질환을 치료하거나 성기능 효과를 보장한다고 안내하지 않습니다.
            </div>
            <a
              href="/principles"
              onClick={(e) => handleLink(e, '/principles')}
              className="mt-3 inline-flex shrink-0 items-center gap-1 font-bold text-[#B84A24] hover:underline sm:mt-0"
            >
              <span>매거진소개 보기</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </aside>
        </div>
      </section>
    </div>
  );
}
