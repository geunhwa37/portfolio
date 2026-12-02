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
  /** 메인 카드에는 담당 작업과 직접 연결되는 기술만 추려 표시합니다. */
  card: {
    summary: string;
    technologies: readonly string[];
  };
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
    scope?: readonly { area: string; description: string }[];
    technologyUsage?: readonly { tools: string; purpose: string }[];
    reflection?: { result: string; learning: string; improvement: string };
    operations?: readonly { title: string; description: string }[];
    references?: readonly { label: string; url: string }[];
    cases: readonly {
      title: string;
      problem: string;
      solution: string;
      decision?: string;
      steps?: readonly string[];
      flow?: readonly string[];
      result?: string;
      verification?: string;
      limitation?: string;
      comparison?: {
        caption: string;
        columns: readonly string[];
        rows: readonly (readonly string[])[];
        note: string;
      };
      references?: readonly { label: string; url: string }[];
    }[];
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
    slug: "runway",
    title: "RunWay",
    tagline: "모든 러너를 위한 나만의 페이스메이커",
    dates: "2026.10 – 2026.11",
    team: "7인",
    role: "인프라",
    card: {
      summary: "변경 영역별 CI와 배포·복구 자동화, 백업·모니터링 운영 환경 구축",
      technologies: ["Jenkins", "Docker Compose", "AWS EC2", "Nginx", "Prometheus", "Grafana"],
    },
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
        "코스 경사와 예상 심박을 바탕으로 구간별 페이스를 안내하는 모바일·워치 러닝 서비스입니다. 휴대폰에서 러닝을 계획하고 기록하며, Galaxy Watch로 운동 중 페이스와 진동·음성 코칭을 확인할 수 있습니다.",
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
        { value: "5개", label: "CI 검사 대상 영역" },
        { value: "4개", label: "전용 빌드 에이전트" },
        { value: "3개", label: "서버 서비스 (백엔드 · AI · Route)" },
      ],
      flow: [
        "MR 생성",
        "변경 영역 판별",
        "영역별 테스트 · 빌드",
        "master 병합",
        "서버 이미지 배포 / 모바일 · 워치 APK 보관",
        "서버 상태 검사 (실패 시 이전 버전 복구)",
      ],
      roles: [
        "백엔드 · 모바일 · 워치 · AI · Route 변경 영역별 Jenkins CI 구성",
        "모바일 · 워치 APK 빌드와 배포용 산출물 관리",
        "배포 전후 상태 검사와 실패 시 자동 복구",
        "DB·업로드 파일 암호화 백업과 복원 검증",
        "Prometheus · Grafana · Loki 모니터링 구성",
      ],
      scope: [
        {
          area: "CI",
          description:
            "다섯 영역의 변경 파일 판별, 영역별 테스트·빌드, GitLab MR 결과 연동",
        },
        {
          area: "서버 배포",
          description:
            "EC2 · Docker Compose 기반 백엔드·AI·Route 실행 및 서비스별 상태 검사·복구",
        },
        {
          area: "모바일 · 워치",
          description:
            "전용 에이전트에서 앱 검사·APK 빌드, master 배포용 산출물 보관",
        },
        {
          area: "운영",
          description:
            "DB·업로드 파일 암호화 백업과 격리 복원 검사, 지표·로그 수집 환경 구성",
        },
      ],
      references: [
        {
          label: "서비스 README",
          url: "https://lab.ssafy.com/s15-final/S15P31E105/-/blob/master/README.md",
        },
        {
          label: "인프라 운영 README",
          url: "https://lab.ssafy.com/s15-final/S15P31E105/-/blob/master/infra/README.md",
        },
      ],
      technologyUsage: [
        {
          tools: "Jenkins · GitLab",
          purpose: "변경 영역별 검사와 MR 결과 연동",
        },
        {
          tools: "EC2 · Docker Compose · Nginx",
          purpose: "서버 서비스 실행과 배포·복구",
        },
        {
          tools: "PostgreSQL/PostGIS · Redis",
          purpose: "데이터 서비스 실행 환경과 영속화 구성",
        },
        {
          tools: "Prometheus · Grafana · Alloy · Loki",
          purpose: "운영 지표와 가공된 로그 수집",
        },
      ],
      cases: [
        {
          title: "변경 범위에 맞춰 실행하는 통합 CI",
          problem:
            "하나의 저장소에 빌드 환경이 다른 다섯 영역이 함께 있었습니다. 모든 MR에서 전체를 검사하면 변경과 무관한 빌드까지 실행하게 됩니다.",
          solution:
            "영역별 전용 에이전트를 구성하고, 변경 파일에 따라 검사 대상을 선택했습니다. 모바일은 변경 종류에 따라 테스트·JS 번들·APK 빌드를 구분하고, 공통 설정 변경은 관련 영역을 함께 검사하도록 했습니다.",
          result:
            "필요한 검사를 선택하면서도 공통 변경의 영향을 확인할 수 있도록 구성했습니다. 검사 결과는 GitLab MR에 영역별로 표시해 실패 지점을 구분할 수 있게 했습니다.",
          references: [
            {
              label: "통합 CI 코드",
              url: "https://lab.ssafy.com/s15-final/S15P31E105/-/blob/master/infra/jenkins/Jenkinsfile.ci",
            },
            {
              label: "CI 테스트",
              url: "https://lab.ssafy.com/s15-final/S15P31E105/-/tree/master/infra/jenkins/tests",
            },
          ],
        },
        {
          title: "상태 검사와 이전 버전 복구를 포함한 배포",
          problem:
            "단일 EC2에서 서비스를 교체하므로 컨테이너 실행만으로 배포 성공을 판단하기 어려웠습니다. 새 버전이 준비되지 않았을 때 이전 버전으로 돌아갈 절차도 필요했습니다.",
          solution:
            "교체 전후에 이미지와 서비스 준비 상태를 검사하고, 실패하면 이전 버전으로 복구하도록 구성했습니다. AI 서비스는 실행 이미지뿐 아니라 모델과 설정도 함께 복구하도록 관리했습니다.",
          result:
            "기동 실패·이미지 불일치·복구 실패를 재현하는 모의 테스트를 구성했습니다. 이미지 복구가 DB 마이그레이션까지 되돌리지는 않으므로, 스키마 변경의 하위 호환성은 별도로 고려해야 합니다.",
          references: [
            {
              label: "배포·복구 코드",
              url: "https://lab.ssafy.com/s15-final/S15P31E105/-/blob/master/infra/backend/deploy.sh",
            },
            {
              label: "배포 테스트",
              url: "https://lab.ssafy.com/s15-final/S15P31E105/-/blob/master/infra/backend/tests/test_deploy.py",
            },
          ],
        },
      ],
      operations: [
        {
          title: "암호화 백업과 격리 복원 검사",
          description:
            "DB·업로드 파일을 암호화해 백업하고, 임시 PostgreSQL 컨테이너에서 복원 상태를 검사하도록 구성했습니다. 운영 데이터와 분리된 환경에서 복원 가능성을 확인하도록 했습니다.",
        },
        {
          title: "운영 지표와 로그 수집",
          description:
            "Prometheus·Grafana로 컨테이너의 CPU·메모리 지표를 확인하고, Alloy·Loki로 로그를 수집했습니다. 요청·응답 원문 대신 상태 코드와 경고 등 필요한 항목을 추려 수집하도록 구성했습니다.",
        },
      ],
      reflection: {
        result:
          "다섯 개발 영역의 CI와 서버 배포·복구를 연결하고, 백업·모니터링까지 포함한 운영 기반을 구성했습니다.",
        learning:
          "서비스 실행 여부에 더해, 배포 실패 후 복구와 백업 데이터 복원까지 확인 대상으로 삼았습니다.",
        improvement:
          "단일 서버 교체 방식의 중단 가능성과 DB 스키마 변경의 하위 호환성을 함께 고려하는 배포 전략이 다음 개선 과제입니다.",
      },
    },
  },
  {
    slug: "starlight-news",
    title: "별빛뉴스",
    tagline: "지식 그래프 기반 뉴스 탐색·추천 서비스",
    dates: "2026.08 – 2026.09",
    team: "6인",
    role: "백엔드",
    card: {
      summary: "기사 분석·지식 그래프 적재 파이프라인 구축과 개인화 추천·평가 구현",
      technologies: ["Python", "FastAPI", "Neo4j", "Cypher", "Vector Index", "pytest"],
    },
    technologies: [
      "Python",
      "FastAPI",
      "Neo4j",
      "Cypher",
      "Vector Index",
      "pytest",
      "Docker",
    ],
    brief: {
      overview:
        "여러 언론사의 기사를 사건 단위로 통합하고, 사건·인물·기관 사이의 관계를 그래프로 탐색하는 뉴스 서비스입니다. 사용자의 읽기·탐색 기록을 개인 지식 그래프로 축적하고 관심 뉴스를 추천합니다.",
      cover: "/projects/starlight/today-trends.png",
      layout: "wide",
      images: [
        {
          src: "/projects/starlight/today-trends.png",
          alt: "오늘의 트렌드 그래프 화면",
        },
        {
          src: "/projects/starlight/service-home.png",
          alt: "별빛뉴스 서비스 홈 화면",
        },
      ],
      stats: [
        { value: "71 / 79", label: "FastAPI 서비스 커밋" },
        { value: "85개", label: "pytest 테스트 케이스" },
        { value: "11개", label: "매주 평가하는 가중치 조합" },
      ],
      roles: [
        "기사 입력부터 AI 분석·사건 통합·Neo4j 적재까지 분석 파이프라인 구축",
        "콘텐츠·협업 필터링 개인화 추천 구현",
        "소비 이력 기반 Holdout 평가와 가중치 재튜닝",
        "사용자 관심·열람 이력의 그래프 동기화",
      ],
      scope: [
        {
          area: "분석 파이프라인",
          description:
            "기사 분석 요청부터 AI 추론 결과 검증·변환·적재까지 처리 흐름 구성",
        },
        {
          area: "지식 그래프",
          description:
            "동일 사건 병합, 관련 사건의 Story 구성, 기사 단위 트랜잭션 처리",
        },
        {
          area: "개인화 추천",
          description:
            "콘텐츠·협업 필터링 결합, 관심 분야·최근성·읽기 이력 반영",
        },
        {
          area: "추천 평가",
          description: "소비 이력 기반 Holdout 평가와 가중치 재튜닝",
        },
      ],
      technologyUsage: [
        {
          tools: "Python · FastAPI",
          purpose: "분석 파이프라인과 그래프·추천 API",
        },
        {
          tools: "Neo4j · Cypher",
          purpose: "뉴스 지식 그래프와 사용자 행동 관계 저장",
        },
        { tools: "Vector Index", purpose: "유사 사건 검색과 콘텐츠 기반 추천" },
        { tools: "pytest", purpose: "사건 병합·추천 계산·예외 처리 검증" },
      ],
      references: [
        {
          label: "GitLab README",
          url: "https://lab.ssafy.com/s15-bigdata-recom-sub1/S15P21E206/-/blob/master/README.md",
        },
        {
          label: "분석 파이프라인 코드",
          url: "https://lab.ssafy.com/s15-bigdata-recom-sub1/S15P21E206/-/blob/master/backend/fastapi/app/articles/service.py",
        },
        {
          label: "추천 평가 코드",
          url: "https://lab.ssafy.com/s15-bigdata-recom-sub1/S15P21E206/-/blob/master/backend/fastapi/app/recommendations/service.py",
        },
      ],
      cases: [
        {
          title: "기사 분석 결과를 공용 지식 그래프로 연결하기",
          problem:
            "AI가 추출한 그래프는 기사 내부의 정보였습니다. 여러 기사에서 같은 사건이 반복되거나, 표현이 비슷한 다른 사건이 섞일 수 있어 분석 결과를 그대로 저장하기 어려웠습니다.",
          solution:
            "AI 분석 결과를 서비스 스키마에 맞춰 검증·변환하고, 벡터 유사도와 사건의 주체·대상을 비교해 기존 Event와 병합했습니다. 같은 트랜잭션에서 생성된 Event는 메모리 후보 목록에서 직접 비교했습니다. 기사 전체의 적재는 하나의 트랜잭션으로 묶었습니다.",
          result:
            "기사별 분석 결과를 공용 그래프로 연결하는 처리 흐름을 구성했습니다. 동일 사건의 중복 생성과 잘못된 병합을 제어하고, 적재 중 실패하면 해당 기사의 변경을 취소해 부분 그래프가 남지 않게 했습니다.",
          references: [
            {
              label: "사건 병합 코드",
              url: "https://lab.ssafy.com/s15-bigdata-recom-sub1/S15P21E206/-/blob/master/backend/fastapi/app/articles/repository.py",
            },
            {
              label: "사건 병합 테스트",
              url: "https://lab.ssafy.com/s15-bigdata-recom-sub1/S15P21E206/-/blob/master/backend/fastapi/tests/articles/test_merge_event_node.py",
            },
          ],
        },
        {
          title: "사용자 행동에 맞춰 추천을 계산하고 평가하기",
          problem:
            "사용자가 읽은 내용과 비슷한 뉴스만 추천하면 관심 범위가 좁아질 수 있습니다. 콘텐츠·협업 추천을 결합하더라도 초기 가중치가 적절한지 확인할 기준이 필요했습니다.",
          solution:
            "읽은 Event의 임베딩으로 사용자 취향을 계산하고, 유사한 사용자의 소비 이력을 결합했습니다. 최근 이력 일부를 정답으로 숨겨 11개 가중치 조합을 NDCG@10으로 평가했습니다. 평가에 사용한 이력은 종료 시 롤백하고, 데이터가 부족하면 기존 가중치를 유지하도록 구성했습니다.",
          result:
            "추천 계산부터 가중치 평가·조정까지 이어지는 체계를 구현했습니다. 평가 절차의 동작과 예외 상황을 테스트했으며, 실제 추천 품질의 개선 폭은 이용 기록을 통한 추가 검증이 필요합니다.",
          references: [
            {
              label: "추천·평가 코드",
              url: "https://lab.ssafy.com/s15-bigdata-recom-sub1/S15P21E206/-/blob/master/backend/fastapi/app/recommendations/service.py",
            },
            {
              label: "추천 평가 테스트",
              url: "https://lab.ssafy.com/s15-bigdata-recom-sub1/S15P21E206/-/blob/master/backend/fastapi/tests/recommendations/test_retune.py",
            },
          ],
        },
      ],
      operations: [
        {
          title: "재요청 처리",
          description:
            "분석이 완료된 기사는 저장된 결과를 반환해 AI 재추론을 생략했습니다.",
        },
        {
          title: "신규 사용자 대응",
          description:
            "소비 이력이 없으면 관심 분야의 인기·최신 사건을 기준으로 추천했습니다.",
        },
        {
          title: "반복 노출 제어",
          description:
            "같은 Story의 후보를 정리하되, 추천 수가 부족하면 기존 후보를 활용하도록 구성했습니다.",
        },
      ],
      reflection: {
        result:
          "기사 분석 파이프라인과 지식 그래프 적재, 사용자 행동 기반 추천을 하나의 서비스 흐름으로 연결했습니다.",
        learning:
          "유사도 점수만으로 사건의 동일성을 판단하기보다 주체·대상과 트랜잭션의 가시성을 함께 고려했습니다. 추천에서는 계산 로직과 평가 절차를 구분하고, 데이터 부족이나 평가 실패 시 기존 설정을 유지하는 기준을 마련했습니다.",
        improvement:
          "실제 기사와 이용 기록을 바탕으로 사건 병합의 정확도와 추천 품질을 측정해 판단 기준을 보완하고 싶습니다.",
      },
    },
  },
  {
    slug: "roki",
    title: "R0-Ki",
    tagline: "AI 순찰 로봇 관제 플랫폼",
    dates: "2026.07 – 2026.08",
    team: "7인",
    role: "백엔드",
    card: {
      summary: "MQTT 로봇 연동과 순찰 상태 관리, 탐지 이벤트·알림 처리 구현",
      technologies: ["Java 21", "Spring Boot", "JPA", "MySQL", "MQTT", "SSE"],
    },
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
        "아파트 단지를 자율 순찰하며 이상 상황을 탐지하는 로봇과 관리자용 관제 서비스입니다. 관리자는 웹에서 순찰을 제어하고, 로봇의 위치·상태와 탐지 이벤트를 실시간으로 확인합니다.",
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
        "도착지 도달 → 정지 요청 → 성공 ACK 후 완료",
      ],
      roles: [
        "로봇 · 이벤트 · 순찰 REST API",
        "관리자 JWT와 로봇 서비스 토큰 인증 분리",
        "MQTT 명령 발행과 위치·상태·ACK 수신 처리",
        "불법 주차 SMS 알림 (커밋 후 비동기 발송)",
      ],
      scope: [
        {
          area: "로봇 연동",
          description:
            "MQTT로 순찰 명령을 전달하고 위치·상태·ACK를 처리해, 로봇의 동작을 서버 상태와 실시간 관제에 연결했습니다.",
        },
        {
          area: "순찰·탐지 API",
          description:
            "순찰 시작·종료와 이력 조회, 응급·일괄·차량 탐지 이벤트 접수 API를 구현했습니다.",
        },
        {
          area: "인증·접근 제어",
          description:
            "관리자는 JWT의 소속 단지 정보로 접근 범위를 확인하고, 로봇 요청은 별도 서비스 토큰으로 인증했습니다.",
        },
        {
          area: "입주민 알림",
          description:
            "불법 주차 판정에 따른 알림을 저장한 뒤, 커밋 이후 별도 워커에서 SMS를 발송하도록 구성했습니다.",
        },
      ],
      technologyUsage: [
        {
          tools: "Java · Spring Boot",
          purpose: "관제 REST API와 순찰·탐지 이벤트의 상태 전이 처리",
        },
        {
          tools: "MQTT · SSE",
          purpose:
            "서버와 로봇 사이의 명령·텔레메트리 교환, 관제 화면 실시간 갱신",
        },
        {
          tools: "JPA · MySQL · Flyway",
          purpose: "로봇·순찰·이벤트 이력 저장과 데이터베이스 스키마 관리",
        },
        {
          tools: "Spring Security · JWT",
          purpose: "관리자와 로봇 인증 분리, 관리자 소속 단지에 따른 접근 제어",
        },
      ],
      cases: [
        {
          title: "정지 요청과 실제 순찰 완료를 구분하기",
          problem:
            "서버가 정지 명령을 보냈다는 사실만으로 로봇이 멈췄다고 판단할 수 없습니다. 도착지에 닿자마자 완료 처리하면 로봇의 실제 동작과 순찰 이력이 어긋날 수 있습니다.",
          solution:
            "도착 시 순찰을 정지 요청 상태로 두고, 해당 로봇과 commandId가 일치하는 성공 ACK를 받은 뒤 완료를 확정했습니다. 명령 정보를 먼저 커밋한 다음 MQTT로 발행해 빠르게 도착한 ACK가 저장된 명령을 찾을 수 있게 했습니다.",
          result:
            "자동 종료와 수동 중지를 실제 정지 응답에 맞춰 처리하고, 완료 확정 후 요약 생성을 요청하도록 연결했습니다. ACK 실패 시에는 완료로 확정하지 않고 재시도 가능한 상태를 유지합니다.",
          flow: [
            "도착 감지",
            "정지 요청 저장·커밋",
            "STOP 발행",
            "성공 ACK 확인",
            "완료 확정",
          ],
          references: [
            {
              label: "순찰 명령·트랜잭션 처리",
              url: "https://lab.ssafy.com/s15-webmobile3-sub1/S15P11E103/-/blob/master/backend/src/main/java/com/oneloop/patrol/service/PatrolCommandService.java",
            },
            {
              label: "ACK 상태 전이",
              url: "https://lab.ssafy.com/s15-webmobile3-sub1/S15P11E103/-/blob/master/backend/src/main/java/com/oneloop/patrol/service/PatrolCommandAckService.java",
            },
          ],
        },
        {
          title: "탐지 이벤트 저장과 문자 발송의 처리 경계 분리",
          problem:
            "불법 주차 이벤트를 저장하는 트랜잭션 안에서 문자를 보내면, 저장이 취소돼도 문자는 발송될 수 있습니다. 외부 문자 API의 지연이나 실패가 이벤트 저장에 영향을 주지 않도록 처리 경계를 나눌 필요가 있었습니다.",
          solution:
            "탐지 이벤트와 발송 대기 알림을 같은 트랜잭션에서 저장하고, 커밋 이후 별도 비동기 워커에서 SMS를 발송했습니다. 발송 결과는 별도 트랜잭션으로 기록하고, 성공한 경우에만 탐지 이벤트의 처리 완료 이력을 남겼습니다.",
          result:
            "저장이 확정된 알림에 대해서만 발송을 시도하고, 문자 API 호출 중 오류가 나면 이벤트 이력은 유지한 채 발송 실패를 기록하도록 구성했습니다. 발송 성공 여부와 이벤트 처리 상태를 연결해 관리자가 결과를 확인할 수 있게 했습니다.",
          flow: [
            "이벤트·알림 저장",
            "트랜잭션 커밋",
            "비동기 SMS 발송",
            "성공·실패 기록",
          ],
          references: [
            {
              label: "알림 저장·발송 요청",
              url: "https://lab.ssafy.com/s15-webmobile3-sub1/S15P11E103/-/blob/master/backend/src/main/java/com/oneloop/notification/service/NotificationService.java",
            },
            {
              label: "커밋 이후 비동기 실행",
              url: "https://lab.ssafy.com/s15-webmobile3-sub1/S15P11E103/-/blob/master/backend/src/main/java/com/oneloop/notification/event/NotificationRequestedEventListener.java",
            },
            {
              label: "발송 결과·처리 이력 기록",
              url: "https://lab.ssafy.com/s15-webmobile3-sub1/S15P11E103/-/blob/master/backend/src/main/java/com/oneloop/notification/service/NotificationStatusService.java",
            },
          ],
        },
      ],
      operations: [
        {
          title: "통신이 끊긴 순찰의 상태 처리",
          description:
            "상태 heartbeat가 제한 시간을 넘기면 로봇을 OFFLINE, 순찰을 FAILED로 처리합니다. 재연결 후에도 주행 중이면 정지 명령을 다시 보내도록 구성했습니다.",
        },
        {
          title: "MQTT 최초 연결 실패·재연결 대응",
          description:
            "브로커에 처음 연결하지 못해도 서버 기동을 이어가고, 10초마다 연결을 재시도합니다. 연결 복구 시 위치·상태·ACK 토픽을 다시 구독합니다.",
        },
        {
          title: "로봇 메시지 검증",
          description:
            "스키마 버전과 필수 필드, MQTT 토픽과 payload의 로봇 식별자를 검증합니다. ACK는 저장된 명령과 로봇이 일치할 때 처리합니다.",
        },
      ],
      reflection: {
        result:
          "관제 웹의 요청을 로봇 명령으로 전달하고, 로봇의 위치·상태·탐지 결과를 다시 관제와 이력으로 연결하는 백엔드를 구현했습니다.",
        learning:
          "로봇 연동에서는 명령 발행과 실제 동작 완료가 서로 다른 시점이라는 점을 배웠습니다. ACK와 트랜잭션 경계를 기준으로 서버가 확정할 수 있는 상태를 구분하는 데 집중했습니다.",
        improvement:
          "명령 발행과 DB 저장 사이의 장애 구간을 더 줄이기 위해 Outbox 방식을 검토하고, 메시지 지연·중복·유실을 재현하는 통합 검증을 보강하고 싶습니다.",
      },
      references: [
        {
          label: "프로젝트 README",
          url: "https://lab.ssafy.com/s15-webmobile3-sub1/S15P11E103/-/blob/master/README.md",
        },
        {
          label: "백엔드 구조·처리 흐름",
          url: "https://lab.ssafy.com/s15-webmobile3-sub1/S15P11E103/-/blob/master/backend/README.md",
        },
        {
          label: "즉시 ACK·동시 순찰 요청 테스트 코드",
          url: "https://lab.ssafy.com/s15-webmobile3-sub1/S15P11E103/-/blob/master/backend/src/test/java/com/oneloop/patrol/service/PatrolCommandTransactionIntegrationTest.java",
        },
      ],
    },
  },
{
  "slug": "medical-monitoring",
  "title": "현대해상 기업 연계 프로젝트",
  "tagline": "의료광고 영상 분석 · 병원별 모니터링 지원",
  "dates": "2025.08 – 2025.09",
  "team": "2인",
  "role": "풀스택 · 팀장",
  "technologies": [
    "Java",
    "Spring Boot",
    "PostgreSQL",
    "pg_trgm",
    "YouTube Data API v3",
    "Whisper API",
    "GPT-4o-mini"
  ],
  "card": {
    "summary": "의료용어 오인식 보정과 병원별 분석을 연결한 의료광고 모니터링 시스템 구축",
    "technologies": [
      "Spring Boot",
      "PostgreSQL",
      "pg_trgm",
      "Whisper API",
      "GPT-4o-mini"
    ]
  },
  "brief": {
    "overview": "의료광고 영상을 수작업으로 확인하던 보험 심사 담당자를 위한 분석·모니터링 시스템입니다. 영상의 음성을 텍스트로 변환하고 의료용어와 병원을 식별해, 병원별 검토 우선순위와 근거 영상·요약, 의료 키워드 트렌드를 제공합니다.",
    "cover": "/projects/medical-monitoring/dashboard.png",
    "layout": "side",
    "images": [
      {
        "src": "/projects/medical-monitoring/dashboard.png",
        "alt": "Hi-MediLens 실제 메인 대시보드 · 영상 모니터링과 의료 키워드 트렌드"
      }
    ],
    "stats": [
      {
        "value": "대상 (1위)",
        "label": "로컬 AI 메이커스랩"
      },
      {
        "value": "우수상 (고용노동부 장관상)",
        "label": "2025년 미래내일 일경험 우수사례 공모전 · 청년 프로젝트 부문"
      },
      {
        "value": "약 80%",
        "label": "분석 시간 단축 가능성에 대한 현업 평가"
      }
    ],
    "flow": [
      "의료광고 영상 수집",
      "Whisper 음성 변환",
      "의료용어 보정·병원 식별",
      "병원별 집계·문맥 요약",
      "모니터링·트렌드 대시보드"
    ],
    "roles": [
      "현업 인터뷰와 분석 기준·개발 우선순위 구체화",
      "영상 수집·STT·의료용어 보정 파이프라인 구성",
      "병원 식별과 모니터링 우선순위 집계",
      "키워드 문맥 기반 AI 요약과 결과 대시보드 구현"
    ],
    "scope": [
      {
        "area": "요구사항·팀 조율",
        "description": "팀장으로서 현업 인터뷰를 진행하고, 심사 과정에 필요한 데이터와 분석 기준을 정리해 개발 우선순위를 조정했습니다."
      },
      {
        "area": "영상·텍스트 분석",
        "description": "의료 시드·관심 키워드로 영상을 수집하고, STT 변환과 사전 기반 의료용어 보정·탐지를 연결했습니다."
      },
      {
        "area": "병원 식별·집계",
        "description": "의료기관 사전으로 병원을 식별하고, 관심 치료법 언급 영상 수·비율과 조회수·최근 증가 추이를 병원별로 집계했습니다."
      },
      {
        "area": "요약·대시보드",
        "description": "탐지 표현의 문맥을 활용한 영상 요약과 병원 상세, 근거 영상 목록, 의료 키워드 트렌드를 제공했습니다."
      }
    ],
    "technologyUsage": [
      {
        "tools": "Spring Boot · Spring Scheduler",
        "purpose": "수집 일정과 분석 처리 흐름 구성, 결과 조회 API"
      },
      {
        "tools": "YouTube Data API v3",
        "purpose": "의료 시드·관심 키워드 기반 영상과 메타데이터 수집"
      },
      {
        "tools": "Whisper API",
        "purpose": "영상 음성을 텍스트로 변환하고 긴 입력을 구간별로 분할 처리"
      },
      {
        "tools": "PostgreSQL · pg_trgm",
        "purpose": "표준 의료용어·병원 사전 저장과 문자열 유사도 검색"
      },
      {
        "tools": "GPT-4o-mini",
        "purpose": "키워드가 탐지된 문장과 주변 문맥을 바탕으로 영상 내용 요약"
      }
    ],
    "cases": [
      {
        "title": "STT의 의료용어 오인식을 표준 명칭으로 연결하기",
        "problem": "의료용어가 잘못 인식되거나 띄어쓰기가 달라지면 같은 치료법을 서로 다른 표현으로 집계하게 됩니다. 관심 키워드의 정확 일치만으로는 관련 영상을 충분히 찾기 어려웠습니다.",
        "solution": "KCD 질병명과 HIRA 의료행위 자료로 표준 사전을 구성했습니다. STT에서 1~4개 어절의 N-gram 후보를 만들고 공백을 제거한 뒤 pg_trgm으로 유사 용어를 검색했습니다. 기준을 충족한 후보의 탐지 구간이 겹치면 가장 긴 용어를 우선 선택했습니다.",
        "result": "원문의 다양한 표현을 표준 의료용어로 연결해 영상별 키워드 탐지와 기간별 집계에 활용했습니다. 원본 STT와 영상 ID를 함께 저장해 분석 결과의 근거를 확인할 수 있도록 구성했습니다.",
        "flow": [
          "STT 원문",
          "N-gram 후보 생성",
          "사전 유사도 비교",
          "겹치는 구간 정리",
          "표준 용어 집계"
        ]
      },
      {
        "title": "흩어진 영상 정보를 병원별 모니터링으로 묶기",
        "problem": "병원명은 채널·영상마다 다르게 표기될 수 있고, 영상 수만 비교하면 업로드가 많은 병원이 과도하게 부각될 수 있습니다. 담당자가 집계 결과와 판단 근거를 함께 확인할 구조가 필요했습니다.",
        "solution": "HIRA 의료기관 사전의 병원명·주소·기관 ID를 활용했습니다. 제목·설명·채널명에서 정확 일치를 먼저 찾고, 유사도 후보를 지역·주소 정보로 확인했습니다. 최근 30일 관심 치료법 언급 영상 수를 기준으로 정렬하고 비율·조회수·증가 추이를 보조 지표로 제공했습니다.",
        "result": "병원별 관심 치료법과 관련 영상·AI 요약을 함께 확인할 수 있게 했습니다. 집계값을 검토 대상의 우선순위로 제시하고, 전체 의료 키워드 트렌드는 별도 분석으로 구성했습니다.",
        "flow": [
          "병원명 후보 탐색",
          "의료기관 식별",
          "관심 키워드 집계",
          "모니터링 우선순위",
          "근거 영상 확인"
        ]
      }
    ],
    "operations": [
      {
        "title": "표준 사전과 관심 목록의 역할 분리",
        "description": "KCD·HIRA는 오인식 보정과 용어 표준화에 사용하고, 현업이 제공한 관심 질병·치료법과 보험·광고 표현은 모니터링 집계 기준으로 사용했습니다."
      },
      {
        "title": "키워드 문맥 중심의 AI 요약",
        "description": "긴 STT 전체 대신 질병·시술·관심 표현이 탐지된 문장과 앞뒤 문맥을 추출해 요약 입력을 구성했습니다. 병원 상세에서 탐지 표현과 원본 영상을 함께 확인하도록 연결했습니다."
      },
      {
        "title": "모니터링과 트렌드 분석 구분",
        "description": "병원별 검토 우선순위와 별도로, 전체 영상에서 표준화된 질병·치료법의 일·주·월별 언급량과 증가율을 집계하고 주요 키워드 TOP 10을 시각화했습니다."
      }
    ],
    "reflection": {
      "result": "로컬 AI 메이커스랩 대상(1위)과 2025년 미래내일 일경험 우수사례 공모전 청년 프로젝트 부문 우수상(고용노동부 장관상)을 수상했습니다. 개인 평가에서는 팀 동료평가 우수자로 선정됐습니다. 현업 검증에서는 수작업 분석 시간을 약 80% 단축할 수 있다는 평가를 받았습니다.",
      "learning": "영상 요약과 집계를 활용하려면 먼저 의료용어의 표기 차이를 정리하고 병원을 일관되게 식별해야 했습니다. 현업이 확인할 근거까지 제공하는 방향으로 분석 흐름을 구성했습니다.",
      "improvement": "새롭게 증가한 의료 키워드를 현업이 검토해 관심 목록에 반영하는 절차와, 의료용어 보정·병원 식별의 정확도를 점검할 평가 데이터를 보강하고 싶습니다."
    }
  }
},

  {
    slug: "peek-pick",
    title: "Peek&Pick",
    tagline: "외국인을 위한 다국어 쇼핑 지원 서비스",
    dates: "2025.05 – 2025.07",
    team: "5인",
    role: "풀스택",
    technologies: [
      "Java 17",
      "Spring Boot",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Elasticsearch",
      "Nori",
      "Spring AI",
      "pgvector",
      "OpenAI API",
      "Google Maps API",
      "JPA",
      "HNSW",
      "RRF",
      "RAGAS"
    ],
    card: {
      summary: "상품 검색 품질·속도 비교와 Hybrid Search 기반 RAG 상담 개선",
      technologies: [
        "Spring Boot",
        "React",
        "Elasticsearch",
        "Spring AI",
        "PostgreSQL",
        "RAGAS"
      ]
    },
    brief: {
      overview: "한국 상품의 언어 장벽과 정보 부족을 줄이는 외국인 대상 쇼핑 지원 서비스입니다. 바코드로 상품을 조회하고, 다국어 검색·리뷰 요약·AI 상담을 통해 상품을 비교하고 선택할 수 있습니다.",
      cover: "/projects/peek-pick/cover.png",
      layout: "side",
      images: [
        {
          src: "/projects/peek-pick/cover.png",
          alt: "Peek&Pick 프로젝트 대표 이미지 · 팀 README 자료"
        }
      ],
      stats: [],
      flow: [
        "바코드 스캔·상품 검색",
        "다국어 상품·리뷰 확인",
        "AI 상품 추천·서비스 상담",
        "주변 편의점 탐색"
      ],
      roles: [
        "Elasticsearch 기반 다국어 상품 검색과 검색 개선·검증",
        "BM25·벡터 Hybrid Search와 RRF, RAGAS 평가·출처 검증 기반 RAG 개선",
        "포인트 적립·쿠폰 교환과 주변 편의점 지도"
      ],
      scope: [
        {
          area: "상품 검색",
          description: "다국어 검색을 구현하고, DB 최적화와 Elasticsearch의 검색 품질·응답 시간을 비교했습니다."
        },
        {
          area: "AI 챗봇",
          description: "상품·FAQ 상담을 개발하고 Hybrid Search, RAGAS 평가, 출처 검증을 적용했습니다."
        },
        {
          area: "포인트·지도",
          description: "포인트 적립·쿠폰 교환과 주변 편의점 조회를 구현했습니다."
        }
      ],
      technologyUsage: [
        {
          tools: "Java · Spring Boot",
          purpose: "검색·상담·포인트 API"
        },
        {
          tools: "React · TypeScript",
          purpose: "사용자 화면과 API 연동"
        },
        {
          tools: "PostgreSQL",
          purpose: "상품·FAQ·포인트 원본 데이터 관리"
        },
        {
          tools: "Elasticsearch",
          purpose: "한국어·다국어 상품 검색과 키워드·벡터 검색 통합"
        },
        {
          tools: "Spring AI · RAGAS",
          purpose: "RAG 답변 생성과 검색·답변 품질 평가"
        }
      ],
      cases: [
        {
          title: "DB 최적화와 비교해 Elasticsearch 선택",
          problem: "LIKE 검색에서 ‘사과 주스’는 0건이었고, ‘주스’에는 젤리·디저트가 먼저 나왔습니다. 여러 단어를 처리하고 관련 상품을 우선 보여줄 필요가 있었습니다.",
          solution: "기존 DB·GIN 인덱스로 최적화한 DB·ES를 비교했습니다. ES에는 Nori·AND 검색과 상품명 가중치를 적용해 한국어 표현을 처리하고 관련도순으로 정렬했습니다.",
          result: "‘사과 주스’로 사과 음료를 찾고, ‘주스’와 ‘주스를’에서 같은 상위 결과를 확인했습니다. DB 최적화의 효과를 확인하면서 검색 품질과 동시 요청 실험 결과를 근거로 ES를 선택했습니다.",
          references: [
            {
              label: "검색 품질 검토",
              url: "https://github.com/geunhwa37/search-study/blob/main/docs/comparison/quality-review.md"
            },
            {
              label: "k6 실험 조건·결과",
              url: "https://github.com/geunhwa37/search-study/blob/main/docs/comparison/k6-100k/README.md"
            }
          ],
          comparison: {
            caption: "검색 API 로컬 비교 · 복제 데이터 10만 개 · k6 20 VUs",
            columns: [
              "비교 대상",
              "p95 응답 시간",
              "성공 처리량"
            ],
            rows: [
              [
                "기존 DB",
                "565.3ms",
                "68건/초"
              ],
              [
                "최적화 DB",
                "32.9ms",
                "1,777건/초"
              ],
              [
                "Elasticsearch",
                "12.7ms",
                "2,344건/초"
              ]
            ],
            note: "로컬 PC · 복제 10만 건 · 검색어 8개 · 20 VUs · 준비 3초 / 측정 10초. DB와 ES의 검색 조건·결과 수는 다릅니다. p50은 최적화 DB 5.4ms, ES 7.3ms로 DB가 낮았습니다."
          }
        },
        {
          title: "RAG의 상품 검색과 답변 근거성 개선",
          problem: "벡터 검색은 의미가 비슷해도 브랜드·상품명이 다른 상품을 찾을 수 있었습니다. 답변이 검색 문서에 없는 정보를 생성할 가능성도 있어 검색과 생성을 함께 개선했습니다.",
          solution: "BM25와 벡터 검색 결과를 RRF로 통합해 정확한 키워드와 의미를 함께 반영했습니다. 문서 정보만 사용하도록 프롬프트를 보강하고, 답변의 출처 ID가 실제 검색 결과에 있는지 검증했습니다.",
          result: "상품·FAQ 근거를 연결한 상담 구조를 구성했습니다. 근거가 부족할 때는 확인 불가를 안내하고, 사용자가 추천 근거를 확인할 수 있도록 출처를 제공했습니다.",
          references: [
            {
              label: "기존 pgvector 챗봇 코드",
              url: "https://github.com/Peek-Pick/peek-pick-backend/blob/main/src/main/java/org/beep/sbpp/chatbot/service/ChatbotServiceImpl.java"
            }
          ],
          verification: "같은 상품·FAQ 질문으로 RAGAS 평가를 진행해 검색 문맥과 답변의 근거성을 나눠 확인하고, 응답 지연과 확인 불가 비율을 함께 점검했습니다."
        }
      ],
      reflection: {
        result: "상품 검색과 AI 상담을 중심으로 풀스택 개발과 검색·답변 품질 검증을 수행했습니다.",
        learning: "검색 엔진은 속도만으로 선택할 수 없었습니다. 결과의 관련성과 DB 최적화 효과, 색인 동기화·운영 비용을 함께 살피는 기준을 세웠습니다.",
        improvement: "동의어·상품 종류를 구분하는 평가 질문을 보강해 검색 품질과 응답 지연을 지속적으로 확인하려 합니다."
      },
      references: [
        {
          label: "백엔드 GitHub",
          url: "https://github.com/Peek-Pick/peek-pick-backend"
        },
        {
          label: "프론트엔드 GitHub",
          url: "https://github.com/Peek-Pick/peek-pick-frontend"
        },
        {
          label: "검색 구현·검증 GitHub",
          url: "https://github.com/geunhwa37/search-study"
        },
        {
          label: "사용자 화면 시연",
          url: "https://youtu.be/p_8_L8ORM1Y"
        }
      ]
    }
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
      projectSlug: "starlight-news",
      badge: "특화 우수상 (1위)",
      ribbonLabel: "SSAFY 특화",
      organization: "삼성 청년 SW·AI 아카데미 (SSAFY)",
      date: "2026.09.28",
    },
    {
      title: "공통 프로젝트 우수상 (2위)",
      projectSlug: "roki",
      badge: "공통 우수상 (2위)",
      ribbonLabel: "SSAFY 공통",
      organization: "삼성 청년 SW·AI 아카데미 (SSAFY)",
      date: "2026.08.10",
    },
    {
      title: "2025년 미래내일 일경험 우수사례 공모전 우수상",
      projectSlug: "medical-monitoring",
      badge: "우수상 · 고용노동부 장관상",
      ribbonLabel: "미래내일",
      organization: "청년 프로젝트 부문 · 고용노동부 장관상",
      date: "2025.11.24",
    },
    {
      title: "로컬 AI 메이커스랩 대상 (1위)",
      projectSlug: "medical-monitoring",
      badge: "로컬 AI 메이커스랩 대상 (1위)",
      ribbonLabel: "AI 메이커스랩",
      organization: "의료광고 위험 탐지 · AI 모니터링 시스템",
      date: "2025.09.26",
    },
  ],
  education: [
    {
      school: "삼성 청년 SW·AI 아카데미 (SSAFY) 15기",
      href: "https://www.ssafy.com",
      degree: "공통 · 특화 · 자율 프로젝트 3회 수행",
      period: "2026.01 – 2026.12",
    },
    {
      school: "신세계아이앤씨",
      href: "",
      degree: "웹 풀스택 · AI 플랫폼 활용 리테일 서비스 개발",
      period: "2024.12 – 2025.07",
    },
    {
      school: "부산대학교",
      href: "https://www.pusan.ac.kr",
      degree: "",
      period: "2020.03 – 2025.02",
    },
  ],
  projects,
};
