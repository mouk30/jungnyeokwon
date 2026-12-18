export interface SourceItem {
  id: string;
  org: string;
  title: string;
  date: string;
  url: string;
  scope: string;
}

export const SOURCES: SourceItem[] = [
  {
    id: 'who-activity',
    org: '세계보건기구 WHO',
    title: 'Physical activity',
    date: '2026-11-04',
    url: 'https://www.who.int/news-room/fact-sheets/detail/physical-activity',
    scope: '일반 성인과 노년층의 신체활동·좌식 생활에 관한 공중보건 정보입니다. 개인별 운동 처방은 아닙니다.',
  },
  {
    id: 'who-guideline',
    org: '세계보건기구 WHO · NCBI Bookshelf',
    title: 'WHO Guidelines on Physical Activity and Sedentary Behaviour — Executive summary',
    date: '2020',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK566048/',
    scope: '성인·65세 이상·만성질환자 등 대상별 활동량 권고입니다. 자신의 기능과 건강 상태에 따라 조정해야 합니다.',
  },
  {
    id: 'who-diet',
    org: '세계보건기구 WHO',
    title: 'Healthy diet',
    date: '2026-01-26',
    url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet',
    scope: '균형·다양성·절제와 나트륨 등에 관한 일반 식사 원칙입니다. 질환별 식사 처방과 구분합니다.',
  },
  {
    id: 'nia-sleep',
    org: '미국 국립노화연구소 NIA',
    title: 'Sleep and Older Adults',
    date: '2025-02-06',
    url: 'https://www.nia.nih.gov/health/sleep/sleep-and-older-adults',
    scope: '성인과 노년층 수면·생활습관·상담 시점에 관한 안내입니다. 수면 질환의 진단이나 약물 처방은 제공하지 않습니다.',
  },
  {
    id: 'fda-alert',
    org: '미국 식품의약국 FDA',
    title: 'Erectus Plus may be harmful due to hidden drug ingredients',
    date: '2026-05-29',
    url: 'https://www.fda.gov/drugs/medication-health-fraud-notifications/erectus-plus-may-be-harmful-due-hidden-drug-ingredients',
    scope: 'Erectus Plus라는 특정 제품의 미표시 성분 검사 결과를 다룬 미국 안전 공지입니다. 첨부 자료의 제품에 같은 성분이 있다는 근거가 아닙니다.',
  },
  {
    id: 'mfds',
    org: '대한민국 식품의약품안전처',
    title: '의약품안전나라 · 의약품통합정보시스템',
    date: '공식 조회 창구',
    url: 'https://nedrug.mfds.go.kr/',
    scope: '국내 의약품 제품명·업체명·허가사항 확인 창구입니다. 본 사이트는 첨부 제품 개별 허가사항을 검증 완료한 것으로 표시하지 않습니다.',
  },
  {
    id: 'kdca-prostate',
    org: '질병관리청 국가건강정보포털',
    title: '전립선비대증 건강정보 (개요·진단·치료·생활습관)',
    date: '2026-12-18 확인',
    url: 'https://health.kdca.go.kr/',
    scope: '전립선비대증의 정의, 원인, 증상, 검사, 약물·비약물 치료, 합병증 및 자가 관리에 관한 국가 공식 건강정보입니다. 개인별 진료와 처방을 대신하지 않습니다.',
  },
  {
    id: 'foodsafety-prostate',
    org: '식품의약품안전처 식품안전나라',
    title: '전립선 건강 개선 및 기능성 원료 안내',
    date: '2026-12-18 확인',
    url: 'https://www.foodsafetykorea.go.kr/',
    scope: '전립선 건강 유지에 도움을 줄 수 있는 건강기능식품 기능성 정보와 일상적 식사·수분 조절 원칙을 다루며, 질병 치료 목적 의약품과 구분합니다.',
  },
  {
    id: 'hira-stats',
    org: '건강보험심사평가원',
    title: '국민관심질병통계 (전립선증식증 진료 인원 현황)',
    date: '2020~2024년 집계',
    url: 'https://www.hira.or.kr/',
    scope: '의료기관을 방문해 진료받은 건강보험 청구 기준 통계이며, 미진료 인원은 포함되지 않습니다.',
  },
  {
    id: 'ncc-cancer',
    org: '보건복지부 · 중앙암등록본부(국립암센터)',
    title: '2023년 국가암등록통계 (전립선암 발생 현황)',
    date: '2023년 통계',
    url: 'https://www.cancer.go.kr/',
    scope: '국내 암 발생 통계 자료로, 전립선비대증과 증상이 겹칠 수 있는 전립선암 감별 필요성을 안내할 때 참고합니다.',
  },
  {
    id: 'kua-urology',
    org: '대한비뇨의학회',
    title: '전립선비대증 인식 설문조사 및 비뇨의학 안내',
    date: '2022년 설문조사',
    url: 'https://www.urology.or.kr/',
    scope: '국내 50~70대 남성 대상 인식 조사 및 비뇨의학과 진료 기준 참고 자료입니다.',
  },
];

export const SOURCE_MAP: Record<string, SourceItem> = Object.fromEntries(
  SOURCES.map((source) => [source.id, source])
);
