interface PrinciplesPageProps {
  onNavigate: (path: string) => void;
}

const PRINCIPLE_SECTIONS = [
  {
    id: 'principle-1',
    title: '중장년의 생활에서 출발합니다',
    paragraphs: [
      '이 매거진은 정력원이라는 브랜드명을 사용하는 건강정보 사이트입니다. 음식·움직임·수면·생활과 안전을 중심으로 구성했습니다. 특정 제품 사용이나 성기능 결과로 일상의 건강을 설명하지 않습니다.',
      '참고 자료는 독자가 궁금해하는 주제 범위를 파악하는 데만 사용했습니다. 제목·본문·구성과 디자인은 새롭게 제작했습니다.',
    ],
  },
  {
    id: 'principle-2',
    title: '건강정보와 제품 안내를 분리합니다',
    paragraphs: [
      '건강 기사는 일반적인 생활관리 정보를 다룹니다. 첨부 제품은 별도의 제품정보 페이지에서 자료의 범위와 식별 사진, 확인사항, 주의사항만 설명합니다. 제품 광고 배너와 판매 링크, 가격·할인·후기·평점은 게시하지 않습니다.',
      '이 제작본에는 제휴·구매 링크가 없습니다. 브랜드 명칭을 사용하는 사이트를 독립적인 의료기관이나 의약품 허가기관처럼 표현하지 않습니다. 운영자의 판매 이해관계가 있는 경우 공개 전에 별도로 고지해야 합니다.',
    ],
  },
  {
    id: 'principle-3',
    title: '원출처와 적용 범위를 함께 읽습니다',
    paragraphs: [
      'WHO·NIA·FDA·식약처 등 직접 열어 확인한 공식 자료를 출처로 연결했습니다. 국가·대상·자료의 범위를 구분하고, 성분에 관한 일반 정보와 첨부 제품 자체의 검증을 혼동하지 않습니다.',
      '자료 확인일은 2026년 12월 18일입니다. 전문가 검토일이나 임상 검증일이 아닙니다. 기사별 참고 자료에는 원문과 자료 날짜, 적용 범위를 표시했습니다.',
    ],
  },
  {
    id: 'principle-4',
    title: '확인하지 않은 정보를 만들지 않습니다',
    paragraphs: [
      '첨부 제품의 원본 설명서와 개별 국내 허가자료가 제공되지 않았습니다. 성분·함량·효능·복용법·정품 여부를 확정한 정보는 게시하지 않았습니다. 전문 의료인의 검토도 실시하지 않았습니다.',
      '저자·의료인·검토자의 이름과 자격, 체험담·시험 결과를 임의로 만들지 않습니다. 의료인이 개인의 건강 상태를 직접 평가해야 하는 문제를 온라인 기사로 대신 판단하지 않습니다.',
    ],
  },
  {
    id: 'principle-5',
    title: '운영 책임과 정보 수정',
    paragraphs: [
      '운영 주체와 연락처는 제공받지 않았습니다. 공개 운영 전 운영자명·연락 경로·수정 요청 방법을 등록해야 합니다. 현재 문의 폼이나 개인정보를 전송하는 기능은 제공하지 않습니다.',
      '기사 검색과 생활습관 체크는 현재 브라우저 화면에서만 작동합니다. 사이트 자체 코드는 입력 내용이나 체크 결과를 서버로 전송하거나 저장하지 않습니다. 호스팅 서비스의 로그·분석 정책은 운영자가 별도로 확인해야 합니다.',
    ],
  },
  {
    id: 'principle-6',
    title: '시각 자료와 의료정보의 한계',
    paragraphs: [
      '표지 인물·운동·식사·휴식 사진은 AI로 제작한 편집 이미지입니다. 실제 제품 사진, 사용 후기, 의료 효과의 증거로 사용하지 않습니다. 제품정보 페이지의 식별 이미지는 첨부 자료에서 광고 문구와 배지를 제외하고 추출한 패키지 사진입니다.',
      '지속되는 증상, 약물 사용 결정, 개인별 식사·운동 제한이 필요한 경우에는 의사나 약사와 상담하세요. 심각하거나 급격한 이상 증상이 있으면 지역의 응급 의료서비스를 이용하세요.',
    ],
  },
];

export function PrinciplesPage({ onNavigate }: PrinciplesPageProps) {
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
        <span className="font-semibold text-[#B84A24]">매거진소개</span>
      </nav>

      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-bold tracking-wider text-[#B84A24]">
          매거진소개 · 편집 기준 · 정보의 한계 공개
        </p>
        <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight text-[#16243B] sm:text-4xl lg:text-5xl">
          정보는 차분하게,
          <br />
          근거는 분명하게.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5565] sm:text-lg">
          무엇을 담고 무엇을 제외했는지, 이 매거진의 편집 기준과 정보의 한계를
          공개합니다.
        </p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
        <nav
          aria-label="매거진소개 목차"
          className="border-t-2 border-[#16243B] pt-4 lg:sticky lg:top-24 lg:col-span-3"
        >
          <h2 className="text-xs font-extrabold tracking-wider text-[#16243B]">
            매거진소개 기준
          </h2>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:gap-y-0 lg:divide-y lg:divide-[#E6DEC8]">
            {PRINCIPLE_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="py-2 text-xs font-medium text-[#4B5565] transition-colors hover:text-[#B84A24]"
              >
                {sec.title}
              </a>
            ))}
          </div>
        </nav>

        <div className="max-w-2xl divide-y divide-[#E6DEC8] border-t border-[#E6DEC8] lg:col-span-9">
          {PRINCIPLE_SECTIONS.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-24 py-8">
              <h2 className="text-xl font-extrabold tracking-tight text-[#16243B] sm:text-2xl">
                {sec.title}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-[1.85] text-[#283345]">
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
