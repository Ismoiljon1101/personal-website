export const KO_WORK: Record<string, { title: string; description: string }> = {
  "Milana Premium": {
    title: "풀스택 AI 엔지니어 (계약직, 원격)",
    description:
      "직원 약 1,500명, 공장 3곳 규모의 의류 제조·수출 기업입니다. 2026년 9월 우즈베키스탄 대통령이 이 중 Eco Cotton 공장을 방문했습니다. 사내 ERP(DB 테이블 150개 이상, API 700개 이상)의 상품, 구매·입고, 판매, 재고, 생산계획·원가, 재무 영역을 개발합니다. 재고 예약 계획의 DB 조회를 테스트 데이터 기준 280회에서 12회로 줄였고, 같은 입고가 재고에 두 번 반영되는 문제를 막았습니다. 경영진용 대시보드를 개발했고, 임원용 모바일 앱 개발을 책임지며 패션 트렌드 예측 파일럿도 만들고 있습니다. 합류 후 750건 이상을 커밋했습니다.",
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
    "공장 3곳의 주문부터 재단, 봉제, 출고까지 관리하는 사내 시스템입니다. 6개 영역을 맡고 있습니다. 재고 계획에서 테스트 데이터 기준 최대 280번이던 DB 조회를 12번으로 줄였습니다.",
  "MILANA Intelligence":
    "패션 트렌드 자료를 모아 무엇을 만들지 추천하는 사내 파일럿입니다. 추천은 담당자가 승인해야 다음 단계로 넘어갑니다. 수집, 분석, 예측, 추천 서비스와, 원단 사진이나 스케치로 옷 시안을 만드는 디자인 스튜디오를 개발합니다.",
  "PosBoss":
    "혼자 만든 식당 주문·계산 시스템입니다. 첫 버전은 우즈베키스탄 식당에서 주문 6,000건 이상을 처리했습니다. 인터넷이 끊겨도 돌아가도록 다시 만들었고, 설명서가 없는 국내 카드 단말기도 연동했습니다.",
  "PasarHalal Korea":
    "여러 할랄 식료품 매장이 함께 입점하는 온라인몰입니다. 매장마다 상품과 가격을 따로 관리합니다. 고객사 의뢰로 개발해 납품했습니다.",
  "MedAccess AI":
    "답의 출처를 보여 주는 진료 보조 도구입니다. 피부 영상 1,511장 시험에서 첫 번째 답이 맞은 비율은 74.2%였습니다. 5인 팀을 이끌었습니다.",
  "Fishlinic":
    "4인 팀을 이끌어 만든 스마트 어항입니다. AI가 센서 값을 보고 조치를 제안하고, 실행 전에 사용자에게 묻습니다.",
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
