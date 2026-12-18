export type ArticleCategory =
  | '전립선 건강'
  | '움직임'
  | '식사와 영양'
  | '수면과 회복'
  | '생활과 안전';

export type ProstateSubtopic =
  | '기초와 통계'
  | '증상과 진단'
  | '약물과 수술'
  | '음식과 생활'
  | '관리와 FAQ';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface ArticleItem {
  slug: string;
  category: ArticleCategory;
  subtopic?: ProstateSubtopic;
  title: string;
  excerpt: string;
  readTime: number;
  imageSrc: string;
  imageAlt: string;
  lead: string;
  summary: string[];
  sections: ArticleSection[];
  practice: string[];
  caution: string;
  sources: string[];
}
