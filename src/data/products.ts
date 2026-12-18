export interface ProductItem {
  id: string;
  name: string;
  label: string;
  group: '제품 표시 확인' | '성분·분류 확인' | '외용 제품 확인';
  imageSrc: string | null;
  imageAlt: string;
  sourceNote: string;
  missingNotice?: string;
  description: string;
  check: string;
  caution: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'kamagra',
    name: '카마그라',
    label: '첨부 이미지의 제품명',
    group: '제품 표시 확인',
    imageSrc: '/images/products/kamagra.webp',
    imageAlt: '첨부 자료에 포함된 카마그라(KAMAGRA Oral Jelly) 제품 패키지 식별 이미지',
    sourceNote: '첨부 패키지 이미지에서 제품 식별 영역만 추출 (광고·배송·가격 문구 제외)',
    description:
      '첨부 자료에서 카마그라(KAMAGRA Oral Jelly) 명칭과 포장 이미지를 확인할 수 있습니다. 명칭만으로 제조업체·성분·함량·국내 허가 제품을 특정할 수 없습니다.',
    check:
      '실물 포장의 영문 제품명과 제조업체, 제형을 확인하고 동일 제품의 공식 설명서와 대조하세요.',
    caution:
      '다른 브랜드의 복용법이나 사용 시간을 이 제품에 대신 적용하지 마세요. 의약품 성분 여부와 현재 복용약을 의사·약사에게 확인하세요.',
  },
  {
    id: 'vinix',
    name: '비닉스',
    label: '광고 자료에 표기된 명칭',
    group: '제품 표시 확인',
    imageSrc: '/images/products/vinix.webp',
    imageAlt: '첨부 자료에 포함된 비닉스(Vinix) 제품 패키지 및 필름 파우치 식별 이미지',
    sourceNote: '첨부 패키지 이미지에서 제품 식별 영역만 추출 (광고·배송·가격 문구 제외)',
    description:
      '첨부 자료에는 비닉스(Vinix) 제품 포장 이미지와 명칭이 확인됩니다. 홍보 이미지의 표기를 공식 성분·함량·허가 확인으로 대신하지 않습니다.',
    check:
      '실물 라벨의 정확한 제품명·성분·제조업체와 식약처 의약품안전나라 허가 정보를 함께 확인하세요.',
    caution:
      '제형에 관한 홍보 문구로 흡수 속도나 효과 발현 시간을 추정하지 마세요. 사용 결정은 확인된 설명서와 전문가 상담을 기준으로 합니다.',
  },
  {
    id: 'sentrip',
    name: '센트립',
    label: '광고 자료에 표기된 명칭',
    group: '제품 표시 확인',
    imageSrc: '/images/products/sentrip.webp',
    imageAlt: '첨부 자료에 포함된 센트립(SENTRIP) 제품 패키지 식별 이미지',
    sourceNote: '첨부 패키지 이미지에서 제품 식별 영역만 추출 (광고·배송·가격 문구 제외)',
    description:
      '첨부 자료 이미지에서 센트립(SENTRIP) 제품 패키지가 확인됩니다. 본 가이드는 홍보 이미지의 함량이나 제품 형태를 검증된 허가정보로 제시하지 않습니다.',
    check:
      '정확한 한글·영문명, 업체명, 성분, 제형이 일치하는 공식 제품정보를 확인하세요.',
    caution:
      '비닉스 등 다른 제품과의 효과·용량을 비교하지 않습니다. 여러 성기능 제품을 임의로 함께 사용하지 마세요.',
  },
  {
    id: 'priligy',
    name: '프릴리지',
    label: '첨부 이미지의 제품명',
    group: '제품 표시 확인',
    imageSrc: '/images/products/priligy.webp',
    imageAlt: '첨부 자료에 포함된 프릴리지(PRILIGY 60mg) 용기 식별 이미지',
    sourceNote: '첨부 패키지 이미지에서 제품 식별 영역만 추출 (1+1 배지·배너 문구 제외)',
    description:
      '참고 목록에 프릴리지 명칭이 포함되어 있습니다. 이 자료만으로 국가별 허가 제품과 실물 포장의 일치 여부를 확인할 수 없습니다.',
    check:
      '제품의 정확한 명칭과 제조업체, 허가 관할, 공식 사용상 주의사항을 확인하세요.',
    caution:
      '항우울제 등을 포함해 복용 중인 모든 약과 음주 습관을 상담 시 알려주세요. 이 페이지는 복용량·복용 시점을 안내하지 않습니다.',
  },
  {
    id: 'viagra',
    name: 'Viagra / 비아그라',
    label: '첨부 이미지의 제품명',
    group: '제품 표시 확인',
    imageSrc: '/images/products/viagra.webp',
    imageAlt: '첨부 자료에 포함된 비아그라(Viagra) 용기 식별 이미지',
    sourceNote: '첨부 패키지 이미지에서 제품 식별 영역만 추출 (광고·배송·가격 문구 제외)',
    description:
      '첨부 자료 이미지에서 Viagra 표기 용기를 확인할 수 있습니다. 알려진 브랜드명만으로 첨부된 제품의 진품 여부나 국내 허가·유통 상태를 보증하지 않습니다.',
    check:
      '제품 식별정보가 일치하는 공식 설명서와 국내 허가정보를 확인하세요.',
    caution:
      '질산염 계열 약물을 복용하는 경우 성기능 관련 의약품을 임의로 추가하지 말고 의사·약사에게 반드시 확인하세요.',
  },
  {
    id: 'icos-max',
    name: 'ICOS MAX',
    label: '광고 이미지의 영문 표기',
    group: '성분·분류 확인',
    imageSrc: '/images/products/icos-max.webp',
    imageAlt: '첨부 자료에 포함된 ICOS MAX 병 제품 식별 이미지',
    sourceNote: '첨부 패키지 이미지에서 제품 식별 영역만 추출 (광고·배송·가격 문구 제외)',
    description:
      '첨부 이미지에 ICOS MAX 명칭과 병 형태가 보입니다. 홍보 자료의 정품·흡수력 표현은 검증된 정보로 사용하지 않습니다.',
    check:
      '일반식품·건강기능식품·의약품 등 실제 제품 분류와 전성분을 확인하세요.',
    caution:
      '캡슐이나 식물성 원료라는 이유로 안전성을 판단하지 마세요. 복용약과 성분 중복 가능성을 전문가에게 확인하세요.',
  },
  {
    id: 'cockstar',
    name: 'Cockstar / 콕스타',
    label: '첨부 이미지의 제품명',
    group: '성분·분류 확인',
    imageSrc: '/images/products/cockstar.webp',
    imageAlt: '첨부 자료에 포함된 Cockstar Plus(콕스타) 병 제품 식별 이미지',
    sourceNote: '첨부 패키지 이미지에서 제품 식별 영역만 추출 (광고·배송·가격 문구 제외)',
    description:
      '첨부 이미지에서 COCKSTAR Plus 표기 용기가 확인됩니다. 제품 성분·제조업체·공식 분류에 관한 검증 자료는 제공되지 않았습니다.',
    check:
      '실물 표시와 공식 성분·주의사항을 확보한 뒤 제품 분류를 확인하세요.',
    caution:
      '상품명이나 라벨 문구를 질병 치료·예방 효과로 해석하지 마세요. 출처가 불명확한 제품은 사용을 보류하고 상담하세요.',
  },
  {
    id: 'vimax-viagra',
    name: 'Vimax Viagra',
    label: '첨부 이미지의 제품명',
    group: '성분·분류 확인',
    imageSrc: '/images/products/vimax-viagra.webp',
    imageAlt: '첨부 자료에 포함된 Vimax 및 Viagra 100mg 용기 식별 이미지',
    sourceNote: '첨부 패키지 이미지에서 제품 식별 영역만 추출 (배경·배너·광고 문구 제외)',
    description:
      'Vimax Viagra는 참고 자료 목록에 있는 표기입니다. 다른 브랜드명과 비슷하더라도 동일한 성분·허가·효과를 가진 제품으로 단정하지 않습니다.',
    check:
      '포장에 기재된 정확한 제품명과 제조업체, 전성분부터 확인하세요.',
    caution:
      '유사 이름의 다른 제품에 대한 설명서나 사용량을 대신 적용하지 마세요.',
  },
  {
    id: 'adrenin',
    name: 'Adrenin / 아드레닌',
    label: '첨부 이미지의 제품명',
    group: '성분·분류 확인',
    imageSrc: '/images/products/adrenin.webp',
    imageAlt: '첨부 자료에 포함된 Adrenin(아드레닌) 병 제품 식별 이미지',
    sourceNote: '첨부 패키지 이미지에서 제품 식별 영역만 추출 (광고·배송·가격 문구 제외)',
    description:
      '첨부 이미지에서 ADRENIN 표기 용기가 확인됩니다. 이 이름만으로 특정 성분이나 호르몬 관련 작용을 추정하지 않습니다.',
    check:
      '전성분·제품 분류·제조업체와 공식 설명서를 확인하세요.',
    caution:
      '혈압·심혈관 질환 또는 복용약이 있다면 알려진 제품처럼 생각하고 임의로 사용하지 마세요.',
  },
  {
    id: 'pepe-gel',
    name: '페페 G스팟젤',
    label: '첨부 이미지의 젤 제품',
    group: '외용 제품 확인',
    imageSrc: '/images/products/pepe-gel.webp',
    imageAlt: '첨부 자료에 포함된 페페 지스팟젤(G-SPOT PEPE) 용기 및 상자 식별 이미지',
    sourceNote: '첨부 이미지에서 제품 영역만 추출 (상단 홍보 배지·배너 제외)',
    description:
      '첨부 이미지에서 G-SPOT PEPE 표기 용기와 상자가 확인됩니다. 실제 용도와 적용 부위는 공식 제품 표시로 확인해야 합니다.',
    check:
      '윤활·화장품·기타 제품 분류, 전성분, 사용 부위, 보호기구와의 호환성을 확인하세요.',
    caution:
      '민감한 피부나 점막에 쓰는 제품은 표시된 사용 부위를 벗어나 사용하지 마세요. 자극이 생기면 사용을 중단하고 필요 시 진료를 받으세요.',
  },
  {
    id: 'aphrod-f',
    name: '아프로드-F',
    label: '첨부 이미지의 제품명',
    group: '성분·분류 확인',
    imageSrc: '/images/products/aphrod-f.webp',
    imageAlt: '첨부 자료에 포함된 아프로드-F(Aphrod-F) 상자 및 갈색 병 식별 이미지',
    sourceNote: '첨부 이미지에서 제품 식별 영역만 추출 (광고·배송·가격 문구 제외)',
    description:
      '첨부 이미지에 Aphrod-F 상자와 병이 확인됩니다. 명칭이나 포장 색상으로 적합성이나 효과를 판단하지 않습니다.',
    check:
      '실물 표시의 분류·전성분·사용 대상과 공식 주의사항을 확인하세요.',
    caution:
      '다른 사람에게 알리지 않고 제품을 음식이나 음료에 섞어 주지 마세요. 사용은 당사자의 동의와 확인된 표시사항을 전제로 합니다.',
  },
  {
    id: 'yohimbin-d8',
    name: '요힘빈 D-8',
    label: '첨부 이미지의 제품명',
    group: '성분·분류 확인',
    imageSrc: '/images/products/yohimbin-d8.webp',
    imageAlt: '첨부 자료에 포함된 요힘빈 D-8(D8 YOHIMBINUM) 병 및 상자 식별 이미지',
    sourceNote: '첨부 이미지에서 제품 식별 영역만 추출 (광고·배송·가격 문구 제외)',
    description:
      '첨부 이미지에 D8 YOHIMBINUM 표기 병과 상자가 확인됩니다. 상품명과 실제 성분·함량이 일치하는지는 별도 확인이 필요합니다.',
    check:
      '성분명과 함량, 제품 분류, 심혈관·약물 관련 주의사항을 공식 자료로 확인하세요.',
    caution:
      '천연·허브 등 광고 표현만으로 안전하다고 판단하지 마세요. 건강 상태와 복용약을 확인하기 전 임의로 사용하지 마세요.',
  },
  {
    id: 'spanish-fly',
    name: '스페니쉬 플라이',
    label: '첨부 이미지의 제품명',
    group: '성분·분류 확인',
    imageSrc: '/images/products/spanish-fly.webp',
    imageAlt: '첨부 자료에 포함된 스페니쉬 플라이(SPANISCHE FLIEGE) 상자 및 병 식별 이미지',
    sourceNote: '첨부 이미지에서 제품 식별 영역만 추출 (광고·배송·가격 문구 제외)',
    description:
      '첨부 이미지에 SPANISCHE FLIEGE 표기가 확인됩니다. 동일·유사 이름을 쓰는 제품을 하나의 성분이나 품질로 묶어 설명하지 않습니다.',
    check:
      '정확한 제품명·업체·전성분과 공식 용도를 먼저 확인하세요.',
    caution:
      '상대방의 동의 없이 음식이나 음료에 첨가하지 마세요. 제품명만으로 안전한 섭취 가능성을 판단할 수 없습니다.',
  },
  {
    id: 'dooz',
    name: 'DOOZ',
    label: '첨부 이미지의 외용 스프레이',
    group: '외용 제품 확인',
    imageSrc: '/images/products/dooz.webp',
    imageAlt: '첨부 자료에 포함된 DOOZ 88000 SPRAY 상자 및 금색 용기 식별 이미지',
    sourceNote: '첨부 이미지에서 제품 식별 영역만 추출 (광고·배송·가격 문구 제외)',
    description:
      '첨부 이미지에 DOOZ 88000 SPRAY 표기 상자와 용기가 확인됩니다. 실물 상세 표시가 확인되지 않아 성분·용도·사용 방법을 확정하지 않습니다. 다른 외용 제품과 같은 성분이나 사용법으로 설명하지 않습니다.',
    check:
      '적용 부위·성분·사용 방법·파트너 접촉 관련 주의사항을 해당 제품의 공식 표시에서 확인하세요.',
    caution:
      '외용제도 자극과 알레르기 등을 고려해야 합니다. 임의로 사용 횟수를 늘리거나 다른 제품과 섞지 마세요. 증상이 생기면 사용을 중단하고 상담하세요.',
  },
  {
    id: 'procomil',
    name: '프로코밀',
    label: '첨부 이미지의 외용 크림',
    group: '외용 제품 확인',
    imageSrc: '/images/products/procomil.webp',
    imageAlt: '첨부 자료에 포함된 프로코밀(PROCOMIL CREAM) 상자 및 파우치 식별 이미지',
    sourceNote: '첨부 이미지에서 제품 식별 영역만 추출 (광고·배송·가격 문구 제외)',
    description:
      '첨부 이미지에 PROCOMIL CREAM 상자와 개별 포장 형태가 확인됩니다. 실물 상세 표시가 확인되지 않아 성분·용도·사용 방법을 확정하지 않습니다. 다른 외용 제품과 같은 성분이나 사용법으로 설명하지 않습니다.',
    check:
      '적용 부위·성분·사용 방법·파트너 접촉 관련 주의사항을 해당 제품의 공식 표시에서 확인하세요.',
    caution:
      '외용제도 자극과 알레르기 등을 고려해야 합니다. 임의로 사용 횟수를 늘리거나 다른 제품과 섞지 마세요. 증상이 생기면 사용을 중단하고 상담하세요.',
  },
];
