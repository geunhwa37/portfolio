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
    scope?: readonly { area: string; description: string }[];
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
        "거리·목표 시간·선호 환경에 맞는 코스를 고르고, 코스 경사와 예상 심박을 바탕으로 구간별 페이스를 안내하는 모바일·워치 러닝 서비스입니다. 휴대폰은 러닝 경로와 기록을 관리하고, Galaxy Watch는 심박·케이던스 측정과 진동·음성 코칭을 제공합니다. 7인 팀에서 인프라와 CI/CD를 담당해 다섯 개발 영역의 검사를 Jenkins로 통합하고, EC2에서 실행되는 서버 서비스의 배포·상태 확인·실패 시 복구와 백업·모니터링 환경을 구성했습니다.",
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
      cases: [
        {
          title: "서로 다른 다섯 개발 영역을 변경 범위에 맞게 검사하기",
          problem:
            "한 저장소 안에 백엔드·모바일·워치·AI·Route가 함께 있어 빌드 도구와 검사 방법이 달랐습니다. 모든 MR에서 전체를 검사하면 변경과 무관한 작업까지 실행되고, 영역별 결과를 구분하기도 어려웠습니다.",
          decision:
            "검사 환경은 영역별 전용 에이전트로 분리하고, 실행 여부는 변경 파일로 결정했습니다. 다만 공통 Jenkins 설정이나 앱 공통 서명처럼 여러 영역에 영향을 주는 변경은 관련 영역을 함께 검사하도록 했습니다.",
          solution:
            "변경 영역을 판별하는 통합 Jenkins CI를 구성했습니다. MR 코드와 대상 브랜치를 합친 상태로 필요한 영역을 검사하고, 통합 결과와 영역별 결과를 GitLab에 전달합니다.",
          flow: [
            "MR · 대상 브랜치 확인",
            "변경 파일로 검사 대상 판별",
            "전용 에이전트에서 테스트 · 빌드",
            "영역별 결과를 GitLab MR에 전달",
          ],
          steps: [
            "백엔드·모바일·워치·AI 전용 에이전트 네 개를 구성했습니다. Route는 AI 에이전트를 공유합니다.",
            "모바일 테스트 파일만 바뀌면 타입·린트·전체 테스트를 실행하고, JS·TS 소스 변경은 JS 번들까지 검사합니다. 네이티브·의존성·빌드 설정 변경에는 APK 빌드를 포함합니다.",
            "선택된 영역은 에이전트가 허용하는 범위에서 병렬로 검사합니다. 같은 노드를 공유하는 AI·Route는 순서대로 실행합니다.",
            "대기 중 같은 MR에 새 커밋이 올라오면 이전 커밋 검사를 중단하고, JUnit 실패도 해당 영역의 MR 상태에 반영합니다.",
          ],
          result:
            "변경과 관련된 검사만 실행하면서 어떤 영역에서 실패했는지 MR에서 구분할 수 있도록 했습니다. 앱 변경도 종류에 맞춰 APK 빌드 여부를 결정하도록 구성했습니다.",
          verification:
            "통합 Jenkinsfile의 변경 분기와 영역별 결과 처리를 확인할 수 있습니다. 모바일·워치·Route CI 동작을 검사하는 저장소 테스트를 함께 구성했습니다.",
          references: [
            {
              label: "통합 MR 파이프라인",
              url: "https://lab.ssafy.com/s15-final/S15P31E105/-/blob/master/infra/jenkins/Jenkinsfile.ci",
            },
            {
              label: "CI 검증 코드",
              url: "https://lab.ssafy.com/s15-final/S15P31E105/-/tree/master/infra/jenkins/tests",
            },
          ],
        },
        {
          title: "상태 검사에 실패한 배포를 이전 버전으로 복구하기",
          problem:
            "EC2 한 대에서 서비스를 운영하므로 새 컨테이너가 실행됐다는 사실만으로 배포 성공을 판단할 수 없었습니다. 잘못된 이미지, 기동 실패, 준비되지 않은 API를 배포 과정에서 감지하고 이전 버전으로 복구할 경로가 필요했습니다.",
          decision:
            "새 버전 교체 전후와 복구 후에 서비스 상태를 확인하도록 했습니다. 특히 AI는 이미지와 모델·설정이 함께 맞아야 동작하므로 복구 단위를 이미지 하나로 한정하지 않았습니다.",
          solution:
            "배포 전 기존 이미지와 실행 정보를 확보하고, 새 버전 교체 후 이미지 ID·컨테이너 상태·서비스 준비 상태를 검사합니다. 검사 실패나 배포 중단 시 이전 버전으로 복구하고 복구한 서비스도 다시 검사합니다.",
          flow: [
            "배포 전 검사 · 이전 버전 확보",
            "새 이미지로 서비스 교체",
            "이미지 · 실행 상태 · readiness 확인",
            "성공 시 버전 기록 / 실패 시 이전 버전 복구",
          ],
          steps: [
            "백엔드는 readiness의 200/UP 응답과 업무 HTTP 서버 응답을 함께 확인합니다. 검사 중 컨테이너가 재시작되면 이전 프로세스의 응답으로 통과하지 않도록 시작 시각도 비교합니다.",
            "AI는 이전 이미지·모델 파일·체크섬·공개 실행 설정을 함께 보존해 복구합니다.",
            "Route는 준비 상태 응답뿐 아니라 샘플 코스 추천 요청의 결과까지 검사합니다.",
            "배포 스크립트의 종료·중단 경로에 복구 처리를 연결하고, 복구 실패는 성공으로 기록하지 않도록 했습니다.",
          ],
          result:
            "서비스별 배포 성공 기준과 실패 시 복구 경로를 코드로 명시했습니다. 이미지 교체 이후 실제 준비 상태를 확인하고, 이전 버전 복구까지 배포 흐름에 포함했습니다.",
          verification:
            "백엔드·AI 배포 테스트에서 새 버전 기동 실패, 이미지 불일치, 이전 버전 복구, 복구 자체의 실패 등을 재현하도록 구성했습니다. 테스트 코드는 Docker 동작을 모의하므로 실제 운영 장애 기록과는 구분합니다.",
          limitation:
            "단일 서버에서 서비스를 교체하는 방식이며, 이미지 복구는 DB 마이그레이션을 되돌리지 않습니다. 스키마 변경은 이전 애플리케이션 버전과의 호환성을 따로 고려해야 합니다.",
          references: [
            {
              label: "백엔드 배포 · 복구",
              url: "https://lab.ssafy.com/s15-final/S15P31E105/-/blob/master/infra/backend/deploy.sh",
            },
            {
              label: "서비스 상태 검사",
              url: "https://lab.ssafy.com/s15-final/S15P31E105/-/blob/master/infra/backend/check.sh",
            },
            {
              label: "백엔드 배포 테스트",
              url: "https://lab.ssafy.com/s15-final/S15P31E105/-/blob/master/infra/backend/tests/test_deploy.py",
            },
            {
              label: "AI 배포 테스트",
              url: "https://lab.ssafy.com/s15-final/S15P31E105/-/blob/master/infra/ai/tests/test_deploy.py",
            },
          ],
        },
      ],
      operations: [
        {
          title: "암호화 백업과 격리 복원 검사",
          description:
            "DB·업로드 이미지를 매일 GPG로 암호화해 백업하고 보관 정책을 적용했습니다. 임시 PostgreSQL 컨테이너에서 복원과 앱 역할·PostGIS·Flyway 정보를 검사하도록 구성했습니다. Jenkins 설정도 별도 백업하며, DB와 이미지 파일 백업이 동일 시점을 보장하는 것은 아닙니다.",
        },
        {
          title: "운영 지표와 로그 수집",
          description:
            "Prometheus·Grafana로 컨테이너 CPU·메모리 등 지표를 확인하고, Alloy·Loki로 가공된 로그를 수집하도록 구성했습니다. 요청·응답 원문 대신 요청 방식·상태 코드와 경고 등급·로거 이름을 남기도록 수집 범위를 제한했습니다.",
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
