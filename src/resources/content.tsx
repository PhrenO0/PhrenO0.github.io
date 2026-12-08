import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "준상",
  lastName: "오",
  name: "오준상",
  role: "AI 서비스 기획 · 프로덕트",
  avatar: "/images/avatar.svg",
  email: "phren0219@gmail.com",
  location: "Asia/Seoul",
  languages: ["한국어", "English"],
  locale: "ko",
};

const newsletter: Newsletter = {
  display: false,
  title: <>뉴스레터</>,
  description: <></>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/PhrenO0",
    essential: true,
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com/@by.phren",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "홈",
  title: "오준상 — 포트폴리오",
  description: "AI로 먼저 만들어 내보내고, 실제 사용 기록으로 다음 판단을 정하는 기획자 오준상의 포트폴리오",
  headline: <>오준상</>,
  featured: {
    display: false,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">GSA</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          전국 2위
        </Text>
      </Row>
    ),
    href: "/work/gsa",
  },
  subline: <>AI로 먼저 만들어 내보내고, 실제 사용 기록으로 다음 판단을 정합니다</>,
};

const about: About = {
  path: "/about",
  label: "소개",
  title: "소개 – 오준상",
  description: "AI 서비스를 기획하고 AI 코딩 에이전트로 만들어 운영하는 오준상",
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "소개",
    description: (
      <>
        출발점은 영상이었습니다. 교회 청년부 영상팀을 맡아 활동했고, 2022년 남양주 지방선거 캠프 콘텐츠팀에서 숏폼 영상을 만들었습니다. 높은 조회수가 실제로 사람을 움직이는지 궁금해지면서 자연스레 서비스 기획과 캠페인 설계로 넘어왔습니다.
        <br /><br />
        미디어커뮤니케이션과 도시계획·부동산학을 함께 공부하며 온라인의 메시지와 오프라인의 공간을 나란히 읽는 연습을 해 왔습니다. 지금은 서비스를 기획하고 사람들에게 닿게 하는 캠페인까지 맡고 있습니다.
        <br /><br />
        Microsoft AI School에서 세 번의 팀 프로젝트를 거쳤고, 지금은 AI 코딩 에이전트로 서비스를 만들어 실제 학생들에게 내보내고 있습니다. 온라인 잔디광장과 말랑이 소개팅이 그렇게 나온 결과물입니다. 기능을 늘리기 전에 사용자가 어느 화면에서 왜 멈추는지부터 보고, 데이터 기준과 입출력 구조를 먼저 맞추려 합니다.
        <br /><br />
        결과가 기대보다 작거나 수상하지 못한 작업도 무엇이 부족했는지 숫자로 남겨 다음 기획의 기준으로 씁니다.
      </>
    ),
  },
  work: {
    display: true,
    title: "경험",
    experiences: [
      {
        company: "Google Student Ambassador 2기 · 중앙대 서울캠퍼스",
        timeframe: "2026.08 – 2026.12 (수료)",
        role: "3인 팀 팀장",
        achievements: [
          <>Google 팀 상 3개: 2nd Top Performance Team(Phase 1 전국 2위), Special Recognition Team, Best Vibe Coding Team</>,
          <>Phase 1: 캠퍼스 일상 소재로 방향을 바꿔 인스타그램 24건 합산 조회 482,621회, 오프라인 캠페인과 예산 145만 원 정산</>,
          <>Phase 2: 학생 AI 활용 수준별 3개 타깃으로 재설계해 교내 게임 공모전(12팀 접수), 온라인 잔디광장, 말랑이 소개팅 운영, 팀 콘텐츠 총 조회 284.3만 회</>,
        ],
        images: [],
      },
      {
        company: "온라인 잔디광장 · 말랑이 소개팅",
        timeframe: "2026.10 – 2026.12",
        role: "개인 기획 · AI 코딩 에이전트로 구현과 운영",
        achievements: [
          <>온라인 잔디광장: 중앙대 캠퍼스 3D 멀티플레이 웹, 공개 이후 순방문자 1,781명(11/27), 총 입장 3,959회(11/30)</>,
          <>말랑이 소개팅: 학교 메일 인증 27명, 성격 테스트 완료 183회, 매칭 34쌍 중 대화 시작 25쌍(11/30)</>,
        ],
        images: [],
      },
      {
        company: "카카오 AI TOP 100 [2026] 온라인 예선",
        timeframe: "2026.10.31",
        role: "개인전 · 5시간",
        achievements: [
          <>카카오톡 CS 에이전트 제작: 관계자 페르소나 AI 챗봇 10개에게 물어 문서에 없던 배송, 환불 기준을 응대 규칙으로 옮김</>,
        ],
        images: [],
      },
      {
        company: "토스 포리너 브릿지 크루 2기 · TOSSTO",
        timeframe: "2026.08",
        role: "9팀 팀장",
        achievements: [
          <>일본인 관광객 대상 토스 비지터카드 콘텐츠 26건 발행, 인스타그램·X·Threads를 인지·신뢰·전환 역할로 운영</>,
          <>실사 정보형 릴스(최고 1,762회)가 AI 상황극(257회)보다 반응이 높아 실사 중심으로 전환</>,
          <>팀 Threads 계정 팔로워 2,568명, 합산 조회 34만 회</>,
        ],
        images: [],
      },
      {
        company: "Microsoft AI School 9기",
        timeframe: "2025.12 – 2026.06",
        role: "수료 · AdGuard 팀장 · 회랑 3D/UI 담당",
        achievements: [
          <>AdGuard: 광고 심의부터 대체 문구 추천까지 5단계, 법령 근거 1,069개로 정리</>,
          <>회랑: 3D 공간 기억법 학습 서비스, 프론트·3D 저장소 커밋 팀 내 최다</>,
        ],
        images: [],
      },
      {
        company: "리피스(Re:Piece) 예비창업 팀",
        timeframe: "2026.09 – 현재",
        role: "코파운더 · 프로덕트 리드",
        achievements: [
          <>모두의창업 2기 팀에서 PSST 사업계획서와 판매, 대여, 옥션 웹 시안(10차) 담당</>,
          <>검수한 지식 안에서만 답하는 상담 챗봇 내부 시안, 확신이 낮은 질문은 담당자에게 넘기는 기준 설계 중</>,
        ],
        images: [],
      },
      {
        company: "시야체크 AI",
        timeframe: "2026.09 – 10",
        role: "팀 고민중독 팀장 · 기획과 구현",
        achievements: [<>공연장 도면을 3D로 바꿔 두 좌석 시야를 비교하는 MVP, 과학기술정보통신부 주최 2026 AI 활용 아이디어 공모전 출품(미수상)</>],
        images: [],
      },
      {
        company: "KDT 해커톤 「오늘도 안녕」",
        timeframe: "2026.07 – 08",
        role: "6인 팀 팀장·PM",
        achievements: [<>사람마다 기준을 따로 두는 판정으로 바꿔 비대칭 오차 0.29 → 0.05, 예선 탈락</>],
        images: [],
      },
      {
        company: "‘우리함께’ 외국인 유학생 멘토링",
        timeframe: "2025.09 – 12",
        role: "멘토",
        achievements: [<>멘티 5명과 10회 모임</>],
        images: [],
      },
      {
        company: "남양주 지방선거 캠프 콘텐츠팀",
        timeframe: "2022",
        role: "숏폼 기획·촬영·제작",
        achievements: [<>후보 홍보 숏폼 기획·제작, 최고 조회 약 10만 회</>],
        images: [],
      },
      {
        company: "교회 청년부 영상팀",
        timeframe: "",
        role: "영상팀장",
        achievements: [<>행사·수련회 홍보 영상 기획부터 촬영·편집까지</>],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "학력 · 자격",
    institutions: [
      {
        name: "중앙대학교",
        description: <>미디어커뮤니케이션학부 재학 · 도시계획·부동산학 복수전공</>,
      },
      {
        name: "Microsoft Certified: Azure AI Fundamentals (AI-900)",
        description: <>2026.05 취득</>,
      },
      {
        name: "수상",
        description: (
          <>
            Google Student Ambassador Best Vibe Coding Team(2026.12) · Special Recognition Team(2026.10) · 2nd Top Performance Team(2026.10)<br />
            A.INUS AI 광고 공모전 영상 부문 본상(2025.11, 팀장) · 2025 구리시 숏폼 영상 공모전 우수상(2025.09)
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "일하는 방식과 성격",
    skills: [
      {
        title: "강점: 끝까지 파고듭니다",
        description: <>한 번 붙잡은 문제는 풀릴 때까지 끝까지 파고듭니다. AdGuard에서 중간이 끊긴 법령 근거를 다시 나눈 일도 그 성향에서 나왔습니다.</>,
        tags: [],
        images: [],
      },
      {
        title: "약점: 오래 붙잡습니다",
        description: <>그만큼 한 구간을 혼자 오래 붙잡고 있다가 팀 일정의 병목이 될 때가 있습니다. 그래서 작업 전에 먼저 포기할 기준부터 정합니다. 회랑에서는 그래픽 화질을 내려놓고 좌표 정확도 하나에 집중했습니다.</>,
        tags: [],
        images: [],
      },
      {
        title: "멈추는 지점부터",
        description: <>기능 목록을 세우기 전에 사용자가 왜 다음 행동으로 넘어가지 못하는지부터 봅니다. 경고만 띄우고 끝나는 화면이라면 바로 고쳐 쓸 수정안까지 범위에 넣습니다.</>,
        tags: [],
        images: [],
      },
      {
        title: "만들어서 확인",
        description: <>가설을 오래 다듬기보다 작동하는 화면이나 콘텐츠를 먼저 내놓고 반응을 봅니다. 숫자가 기대와 다르면 반응이 확인된 쪽으로 방향을 바꿉니다.</>,
        tags: [
          { name: "Figma", icon: "figma" },
          { name: "Next.js", icon: "nextjs" },
        ],
        images: [],
      },
      {
        title: "쓸 수 있는 스택",
        description: (
          <>
            개인 프로젝트: Cloudflare Workers, D1, Durable Objects, Gemini API, Three.js, Vite, Tesseract.js(OCR), Next.js, GitHub Pages
            <br />
            팀 프로젝트: Azure OpenAI, Azure AI Search, RAG, GraphRAG, FastAPI
            <br />
            데이터: R 회귀분석, pandas, YouTube Data API, 서울시 상권분석서비스
            <br />
            AI 작업 도구: Claude Code, Codex, Gemini(Antigravity, AI Studio), NotebookLM
          </>
        ),
        tags: [],
        images: [],
      },
      {
        title: "모르는 것도 적기",
        description: <>집계하지 못한 지표와 어긋난 가설도 그대로 적어 둡니다. 무엇을 확인했고 무엇을 아직 모르는지 분명해야 팀이 다음 판단을 정확히 내릴 수 있습니다.</>,
        tags: [],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "글",
  title: "글",
  description: "",
};

const work: Work = {
  path: "/work",
  label: "프로젝트",
  title: "프로젝트 – 오준상",
  description: "오준상이 기획하고 만든 프로젝트",
};

const gallery: Gallery = {
  path: "/gallery",
  label: "작업물",
  title: "작업물 – 오준상",
  description: "캠페인과 광고 작업에서 만든 이미지",
  images: [
    { src: "/images/p/gsa-poster.png", alt: "GSA 사인업 포스터", orientation: "vertical" },
    { src: "/images/p/ainus.jpg", alt: "Every Masterpiece Needs Wings", orientation: "horizontal" },
    { src: "/images/p/toss-1.jpg", alt: "TOSSTO 카드뉴스", orientation: "vertical" },
    { src: "/images/p/musinsa.jpg", alt: "피드백샌드백 키 비주얼", orientation: "horizontal" },
    { src: "/images/p/gsa-game.jpg", alt: "게임 공모전 포스터", orientation: "vertical" },
    { src: "/images/p/toss-banner.png", alt: "TOSSTO X 배너", orientation: "horizontal" },
    { src: "/images/p/toss-2.jpg", alt: "TOSSTO 카드뉴스", orientation: "vertical" },
    { src: "/images/p/gsa-puang.png", alt: "캠퍼스 마스코트 캠페인", orientation: "horizontal" },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
