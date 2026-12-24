export const KO_WORK: Record<string, { title: string; description: string }> = {
  "Milana Premium": {
    title: "풀스택 AI 엔지니어 (계약직, 원격)",
    description:
      "생산공장 3곳을 운영하는 의류 제조 기업에서 상품, 구매, 판매, 재고, 생산계획·원가, 재무 등 ERP 6개 영역을 담당합니다. 재고 예약 계획의 DB 조회를 테스트 데이터 기준 280회에서 12회로 줄였고, API와 DB 계약을 유지한 채 6개 영역을 정리해 회귀 테스트 712건으로 확인했습니다. 패션 트렌드 예측 플랫폼 MILANA Intelligence의 수집, 분석, 추천 서비스도 개발합니다.",
  },
  "Braintrust Network": {
    title: "풀스택 엔지니어 (검증 인재 네트워크, 프리랜서)",
    description:
      "운영 SaaS의 API 응답시간을 200ms에서 50ms로 75% 단축했습니다 (Redis, 쿼리 최적화). Docker, GitHub Actions, AWS로 배포를 자동화해 배포 주기를 약 60% 줄였습니다.",
  },
  "Devex LLC": {
    title: "풀스택 강의 총괄",
    description:
      "7개월간 NestJS·Next.js 프로젝트를 5건 이상 출시하며 DB 설계, 배포, 코드 리뷰를 맡았습니다. 수강생 20명 이상을 지도했고, 3명이 3개월 안에 개발자로 취업했습니다.",
  },
  "Sejong University": {
    title: "웹 개발 조교",
    description:
      "직접 쓴 Docker·API 실습 가이드가 수강생 50명 이상 과목의 정식 교재로 채택되었습니다.",
  },
  "NovaTech Solutions": {
    title: "소프트웨어 개발자 (원격)",
    description:
      "Express.js, PostgreSQL, MySQL로 SaaS와 고객사 웹 서비스를 개발했습니다. 페이지 로딩 시간을 25% 단축했습니다.",
  },
};

export const KO_PROJECTS: Record<string, string> = {
  "Milana ERP":
    "의류 공장 3곳의 업무 시스템입니다. 여러 명이 동시에 써도 재고가 틀리지 않도록 예약을 트랜잭션으로 처리하고, 같은 입고는 한 번만 반영합니다. 재고 계획의 DB 조회는 테스트 데이터 기준 최대 280회에서 12회로 줄었습니다.",
  "MILANA Intelligence":
    "시장의 유행 신호를 모아 근거와 함께 만들 상품을 추천합니다. 모든 결정은 담당자가 승인해야 다음 단계로 넘어갑니다. 사내 파일럿이며, 수집, 분석, 추천 서비스를 개발합니다.",
  "PosBoss":
    "식당 주문·계산 시스템입니다. 첫 버전은 우즈베키스탄 식당에서 6,000건 이상의 주문을 처리했습니다. 이후 인터넷 없이도 주문을 받도록 다시 만들고, 규격이 공개되지 않은 국내 카드 단말기를 연동했습니다.",
  "PasarHalal Korea":
    "여러 매장이 함께 입점하는 할랄 식료품 온라인 장터입니다. 고객은 한 곳에서 결제하고, 매장은 상품과 가격을 각자 관리합니다. 첫 유료 고객사에 납품했습니다.",
  "MedAccess AI":
    "출처와 함께 답하는 의료진 보조 도구입니다. 영상 모델은 별도 이미지 1,511장에서 첫 번째 예측 정확도 74.2%, 상위 3개 안 96.6%를 기록했습니다. 5인 팀을 이끌었습니다.",
  "Fishlinic":
    "4인 팀을 이끌어 만든 스마트 어항입니다. AI 에이전트가 센서 값을 보고 조치를 제안하며, 실행 전에 사용자에게 확인합니다.",
};

export const KO_LANGUAGES: Record<string, string> = {
  "English": "C1",
  "Korean": "일상 회화 (KIIP 3단계)",
  "Russian": "중급",
  "Turkish": "이중언어",
  "Uzbek": "모국어",
};

const MONTH_MAP: Record<string, string> = {
  Jan: "1월", Feb: "2월", Mar: "3월", Apr: "4월",
  May: "5월", Jun: "6월", Jul: "7월", Aug: "8월",
  Sept: "9월", Sep: "9월", Oct: "10월", Nov: "11월", Dec: "12월",
  July: "7월", June: "6월", March: "3월", April: "4월",
  August: "8월", February: "2월", January: "1월",
};

export function formatDateKo(dateStr: string): string {
  const parts = dateStr.trim().split(" ");
  if (parts.length === 2) {
    const [month, year] = parts;
    return `${year}년 ${MONTH_MAP[month] ?? month}`;
  }
  // Year-only (e.g. "2024") — just append 년
  if (parts.length === 1 && /^\d{4}$/.test(parts[0])) {
    return `${parts[0]}년`;
  }
  return dateStr;
}

export function formatPeriodKo(start: string, end?: string | null): string {
  return `${formatDateKo(start)} - ${end ? formatDateKo(end) : "현재"}`;
}
