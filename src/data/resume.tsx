import { Icons } from "@/components/icons";
import { FolderGit2Icon, HomeIcon } from "lucide-react";

/**
 * 포트폴리오에 표시되는 모든 내용은 이 파일에서 관리합니다.
 * 프로젝트 상세 페이지와 PDF(/print)는 각 프로젝트의 `brief` 를 그대로 보여 줍니다.
 */

type Social = {
  name: string;
  url: string;
  icon: (typeof Icons)[keyof typeof Icons];
  /** 하단 독(Dock)에 아이콘으로 노출할지 여부. url 이 비어 있으면 어디에도 노출되지 않습니다. */
  navbar: boolean;
};

type Project = {
  /** 주소에 쓰이는 이름: /projects/<slug> */
  slug: string;
  title: string;
  tagline: string;
  dates: string;
  team: string;
  role: string;
  technologies: readonly string[];
  /** 소개 영상이 있으면 상세 페이지에 링크로 표시합니다 */
  video?: string;
  /** PDF(/print)에 들어가는 요약 */
  brief: {
    overview: string;
    /** 표지의 프로젝트 썸네일 */
    cover: string;
    /** phones: 세로 앱 화면 여러 장 / wide: 가로 이미지 두 장 / side: 가로 이미지 한 장 + 흐름 */
    layout: "phones" | "wide" | "side";
    images: readonly { src: string; alt: string }[];
    stats: readonly { value: string; label: string }[];
    flow?: readonly string[];
    roles: readonly string[];
    cases: readonly { title: string; problem: string; solution: string }[];
  };
};

const EMAIL = "jacika37@naver.com";

const social: Record<string, Social> = {
  GitHub: {
    name: "GitHub",
    url: "https://github.com/geunhwa37",
    icon: Icons.github,
    navbar: true,
  },
  Email: {
    name: "이메일",
    url: `mailto:${EMAIL}`,
    icon: Icons.email,
    navbar: true,
  },
};

const projects: Project[] = [
  {
    slug: "medical-monitoring",
    title: "현대해상 기업 연계 프로젝트",
    tagline: "의료광고 위험 탐지 · AI 모니터링 시스템",
    dates: "",
    team: "",
    role: "팀장 · 위험 탐지 로직 · 대시보드",
    technologies: ["STT", "AI 요약"],
    brief: {
      overview:
        "보험 심사 담당자가 의료광고와 콘텐츠를 수작업으로 확인하던 부담을 줄이기 위한 AI 모니터링 시스템입니다. 팀장으로서 현업 인터뷰를 주도해 심사 흐름과 위험 판단 기준을 파악하고, 의료광고 위험 탐지 로직과 STT·AI 요약 보고서, 분석 결과 대시보드를 구현했습니다. 시장 테스트에서 분석 시간을 약 80% 단축할 수 있다는 평가를 받았으며 최종발표회 대상을 수상했습니다.",
      cover: "/projects/medical-monitoring/overview.svg",
      layout: "side",
      images: [
        {
          src: "/projects/medical-monitoring/overview.svg",
          alt: "의료광고 분석과 AI 보고서 제공 흐름을 정리한 개념도",
        },
      ],
      stats: [
        { value: "대상", label: "기업 연계 프로젝트 최종발표회" },
        { value: "약 80%", label: "분석 시간 단축 평가 (시장 테스트)" },
      ],
      flow: [
        "현업 인터뷰로 심사 흐름 파악",
        "의료광고 · 콘텐츠 분석",
        "STT · 위험 요인 탐지",
        "AI 요약 보고서 · 대시보드 제공",
        "심사 담당자 피드백 반영",
      ],
      roles: [
        "팀장으로서 현업 인터뷰 주도 및 요구사항 구체화",
        "의료광고 위험 요인 탐지 핵심 로직 구현",
        "STT · AI 요약 보고서 기능 구현",
        "분석 결과 대시보드 제공 및 시장 테스트 피드백 반영",
      ],
      cases: [
        {
          title: "기술 구현과 현업의 판단 기준 사이의 간극",
          problem:
            "기능을 구현하더라도 분석 결과가 실제 보험 심사 흐름과 위험 판단 기준에 맞는지 검증이 필요했습니다.",
          solution:
            "현업 인터뷰로 심사 흐름과 판단 기준을 구체화하고, 중간 결과물을 심사 담당자와 반복 검증하며 분석 로직과 결과 제공 방식을 보완했습니다.",
        },
        {
          title: "영상과 외부 정보를 일일이 확인하는 수작업",
          problem:
            "의료 트렌드와 위험 요인을 파악하기 위해 심사자가 의료광고와 콘텐츠를 직접 확인해야 했습니다.",
          solution:
            "STT와 위험 요인 분석, AI 요약 보고서를 대시보드로 제공하는 모니터링 시스템을 구현했습니다. 시장 테스트에서 분석 시간을 약 80% 단축할 수 있다는 평가를 받았습니다.",
        },
      ],
    },
  },
  {
    slug: "runway",
    title: "RunWay",
    tagline: "모든 러너를 위한 나만의 페이스메이커",
    dates: "2026.10 – 2026.11",
    team: "7인",
    role: "인프라 · CI/CD",
    technologies: [
      "Jenkins",
      "Docker Compose",
      "Nginx",
      "AWS EC2",
      "PostgreSQL",
      "Redis",
      "Prometheus",
      "Grafana",
      "Loki",
    ],
    video: "/projects/runway/film.mp4",
    brief: {
      overview:
        "코스 추천과 심박 예측으로 페이스를 안내하는 모바일·워치 러닝 서비스입니다. 언어와 빌드 도구가 다른 다섯 영역(백엔드·모바일·워치·AI·Route)을 EC2 한 대에서 Docker Compose로 운영했고, 그 기반 전체를 맡았습니다.",
      cover: "/projects/runway/recommended-course.png",
      layout: "phones",
      images: [
        {
          src: "/projects/runway/recommended-course.png",
          alt: "추천 코스 화면",
        },
        {
          src: "/projects/runway/pace-plan.png",
          alt: "구간별 페이스 플랜 화면",
        },
        { src: "/projects/runway/watch-coaching.png", alt: "워치 코칭 화면" },
        { src: "/projects/runway/group-run.png", alt: "그룹런 화면" },
      ],
      stats: [
        { value: "5개", label: "CI/CD 대상 영역" },
        { value: "4개", label: "전용 빌드 에이전트" },
        { value: "31건", label: "인프라 커밋 (팀 내 최다)" },
      ],
      flow: [
        "MR 생성",
        "변경 영역 판별",
        "영역별 검사",
        "master 병합",
        "이미지 빌드 · 교체",
        "readiness 검사 (실패 시 이전 이미지로 복구)",
      ],
      roles: [
        "다섯 영역의 Jenkins CI/CD 파이프라인 구축",
        "배포 전후 상태 검사와 실패 시 자동 복구",
        "DB·업로드 파일 암호화 백업과 복원 검증",
        "Prometheus · Grafana · Loki 모니터링 구성",
      ],
      cases: [
        {
          title: "영역이 다섯 개인 저장소의 CI",
          problem:
            "영역마다 빌드 도구가 달라 에이전트 하나에서는 버전이 충돌하고, MR마다 전부 검사하면 팀 전체가 기다려야 했습니다.",
          solution:
            "영역별 전용 빌드 에이전트를 분리하고, 변경된 영역만 검사해 GitLab MR에 영역별 결과가 보이게 했습니다.",
        },
        {
          title: "실패하면 되돌릴 곳이 없는 배포",
          problem:
            "서버가 한 대라 새 버전이 기동에 실패하면 그대로 서비스 중단이었습니다.",
          solution:
            "교체 전후로 readiness를 검사하고, 통과하지 못하면 이전 이미지로 자동 복구합니다. AI 서비스는 이미지·모델·설정을 한 묶음으로 되돌립니다.",
        },
        {
          title: "복원해 본 적 없는 백업",
          problem:
            "백업 파일이 쌓여 있어도 실제로 복원되는지는 필요한 순간에야 알 수 있었습니다.",
          solution:
            "매일 GPG로 암호화해 백업하고, 임시 컨테이너에 실제로 복원해 보는 검증 스크립트를 함께 만들었습니다.",
        },
      ],
    },
  },
  {
    slug: "starlight-news",
    title: "별빛뉴스",
    tagline: "지식 그래프 기반 뉴스 탐색·추천 서비스",
    dates: "2026.08 – 2026.09",
    team: "6인",
    role: "백엔드 (FastAPI)",
    technologies: [
      "Python",
      "FastAPI",
      "Neo4j",
      "Vector Index",
      "pytest",
      "Docker",
    ],
    brief: {
      overview:
        "여러 언론사의 기사를 사건 단위로 묶어 지식 그래프로 탐색하는 뉴스 서비스입니다. Spring Boot · FastAPI · AI Worker 세 부분 중, 그래프 적재와 추천 계산을 담당하는 FastAPI 서비스를 처음부터 만들었습니다.",
      cover: "/projects/starlight/today-trends.png",
      layout: "wide",
      images: [
        {
          src: "/projects/starlight/today-trends.png",
          alt: "오늘의 트렌드 그래프 화면",
        },
        {
          src: "/projects/starlight/presentation-kg-merge.png",
          alt: "같은 사건을 하나로 합치는 과정 (팀 발표 자료)",
        },
      ],
      stats: [
        { value: "71 / 79", label: "FastAPI 서비스 커밋" },
        { value: "85개", label: "pytest 테스트 케이스" },
        { value: "11개", label: "매주 평가하는 가중치 조합" },
      ],
      roles: [
        "AI 분석 결과를 Neo4j 지식 그래프로 적재",
        "콘텐츠 기반 + 협업 필터링 개인화 추천",
        "주간 추천 가중치 재튜닝 평가 (NDCG@10)",
        "사용자 행동 그래프 동기화 API",
      ],
      cases: [
        {
          title: "같은 사건이 기사 수만큼 생긴다",
          problem:
            "AI가 기사마다 뽑은 사건을 그대로 넣으면 중복이 생기고, 벡터 인덱스는 커밋 전 데이터를 보지 못해 한 기사 안에서도 중복됐습니다.",
          solution:
            "벡터 유사도와 행위자·대상 충돌 검사로 기존 사건에 병합하고, 같은 트랜잭션의 새 사건은 메모리에서 직접 비교했습니다.",
        },
        {
          title: "재시도할 때마다 AI 추론이 다시 돈다",
          problem:
            "응답이 유실되어 재요청이 오면 건당 수 초에서 수십 초가 걸리는 CPU 추론을 처음부터 다시 했습니다.",
          solution:
            "Neo4j에 이미 적재된 결과가 있으면 그대로 돌려주고 추론을 건너뜁니다.",
        },
        {
          title: "처음 정한 값에 고정된 추천 가중치",
          problem:
            "콘텐츠 0.7 : 협업 0.3은 시작값일 뿐, 기록이 쌓인 뒤에도 맞는 비율인지 확인할 방법이 없었습니다.",
          solution:
            "매주 최근 20%를 정답으로 숨겨 11개 조합의 NDCG@10을 비교합니다. 평가는 트랜잭션 롤백으로 끝내 운영 데이터를 건드리지 않습니다.",
        },
      ],
    },
  },
  {
    slug: "roki",
    title: "R0-Ki",
    tagline: "AI 순찰 로봇 관제 플랫폼",
    dates: "2026.07 – 2026.08",
    team: "7인",
    role: "백엔드 (Spring Boot)",
    technologies: [
      "Java 21",
      "Spring Boot",
      "JPA",
      "MySQL",
      "Flyway",
      "MQTT",
      "SSE",
      "JWT",
    ],
    brief: {
      overview:
        "아파트 단지를 자율 순찰하는 로봇과 관리자용 관제 웹입니다. Frontend · Backend · IoT · AI 네 파트 중 백엔드에서, 로봇과 서버가 만나는 MQTT·REST 구간을 맡았습니다.",
      cover: "/projects/roki/zone-editor-desktop.png",
      layout: "side",
      images: [
        {
          src: "/projects/roki/zone-editor-desktop.png",
          alt: "구역과 순찰 경로를 등록하는 관제 웹 화면",
        },
      ],
      stats: [
        { value: "2종", label: "인증 (관리자 JWT · 로봇 토큰)" },
        { value: "3종", label: "탐지 이벤트 API (응급 · 일괄 · 차량)" },
        { value: "10초", label: "MQTT 자동 재연결 주기" },
      ],
      flow: [
        "순찰 시작 요청 (관제 웹 → REST)",
        "START_PATROL 발행 (서버 → MQTT)",
        "ACK 수신 (로봇 → 서버)",
        "위치 · 상태 수신 (MQTT → DB)",
        "도착지 도달 시 자동 종료",
      ],
      roles: [
        "로봇 · 이벤트 · 순찰 REST API",
        "관리자 JWT와 로봇 서비스 토큰 인증 분리",
        "MQTT 명령 발행과 위치·상태·ACK 수신 처리",
        "불법 주차 SMS 알림 (커밋 후 비동기 발송)",
      ],
      cases: [
        {
          title: "브로커가 꺼져 있으면 서버 전체가 뜨지 않는다",
          problem:
            "MQTT 최초 연결에 실패하면 예외가 나면서 애플리케이션 전체가 기동에 실패했습니다.",
          solution:
            "연결에 실패해도 부팅은 계속하고, 백그라운드에서 10초마다 다시 연결하도록 바꿨습니다.",
        },
        {
          title: "관리자가 누르지 않으면 순찰이 끝나지 않는다",
          problem:
            "순찰이 끝난 시점은 로봇만 알아, 사람이 종료를 누르지 않으면 이력이 열린 채 남았습니다.",
          solution:
            "로봇의 위치 메시지를 받을 때마다 도착지 도달을 확인해 순찰을 자동으로 종료합니다.",
        },
        {
          title: "요청마다 회원을 조회해 소속 단지를 알아낸다",
          problem:
            "로봇 관리 API가 요청마다 회원을 DB에서 조회해 소속 단지를 확인했습니다.",
          solution:
            "JWT에 단지 ID를 담아 인증 정보에서 바로 꺼내 쓰고, 로봇은 별도 서비스 토큰으로 인증을 분리했습니다.",
        },
      ],
    },
  },
];

export const DATA = {
  name: "이근화",
  initials: "근화",
  // 배포 주소가 정해지면 .env 의 NEXT_PUBLIC_SITE_URL 로 지정하세요.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://geunhwa37.github.io/portfolio",
  role: "Backend · Infra Developer",
  description:
    "API부터 배포 파이프라인까지, 서비스가 실제로 돌아가는 구간을 직접 만드는 백엔드 개발자입니다.",
  summary:
    "SSAFY 15기에서 세 번의 팀 프로젝트를 하며 백엔드 API(Spring Boot), 그래프 적재와 추천(FastAPI · Neo4j), CI/CD와 운영(Jenkins · Docker)을 차례로 맡았습니다. 기능이 돌아가는 데서 멈추지 않고 **실패했을 때 어떻게 되는지**를 함께 설계하려고 합니다.",
  // public/ 에 사진을 넣고 경로를 적으면 이니셜 대신 사진이 표시됩니다. 예: "/me.jpg"
  avatarUrl: "",
  skills: [
    {
      category: "Backend",
      items: [
        "Java",
        "Spring Boot",
        "JPA",
        "Python",
        "FastAPI",
        "JWT",
        "MQTT",
        "SSE",
      ],
    },
    {
      category: "Data",
      items: [
        "Neo4j (Cypher · Vector Index)",
        "MySQL",
        "PostgreSQL",
        "Redis",
        "Flyway",
      ],
    },
    {
      category: "Infra",
      items: [
        "Docker Compose",
        "Jenkins",
        "Nginx",
        "AWS EC2",
        "Prometheus",
        "Grafana",
        "Loki",
      ],
    },
    {
      category: "Test · 협업",
      items: ["JUnit 5", "pytest", "GitLab", "Jira"],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "홈" },
    { href: "/projects", icon: FolderGit2Icon, label: "프로젝트" },
  ],
  contact: {
    email: EMAIL,
    social,
  },
  awards: [
    {
      title: "특화 프로젝트 우수상 (1위)",
      organization: "삼성 청년 SW·AI 아카데미 (SSAFY)",
      date: "2026.09.28",
    },
    {
      title: "공통 프로젝트 우수상 (2위)",
      organization: "삼성 청년 SW·AI 아카데미 (SSAFY)",
      date: "2026",
    },
    {
      title: "미래내일 일경험 우수사례 공모전 우수상",
      organization: "고용노동부 · 고용노동부 장관상",
      date: "2025.11.24",
    },
    {
      title: "현대해상 기업 연계 프로젝트 최종발표회 대상",
      organization: "의료광고 위험 탐지 · AI 모니터링 시스템",
      date: "",
    },
  ],
  education: [
    {
      school: "삼성 청년 SW·AI 아카데미 (SSAFY) 15기",
      href: "https://www.ssafy.com",
      degree: "공통 · 특화 · 자율 프로젝트 3회 수행",
      period: "2026",
    },
    {
      school: "부산대학교",
      href: "https://www.pusan.ac.kr",
      // 전공·기간은 비워 두면 화면에 표시되지 않습니다.
      degree: "",
      period: "",
    },
  ],
  projects,
};
