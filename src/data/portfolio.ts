import {
  BookOpen,
  Code2,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Server,
  TerminalSquare,
  UserRound,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const navItems = [
  { label: 'About me', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Archiving', href: '#archiving' },
  { label: 'Projects', href: '#projects' },
  { label: 'Career', href: '#career' },
]

export type ProfileItem = {
  label: string
  value: string | string[]
  href?: string
  icon: LucideIcon
}

export const profileItems: ProfileItem[] = [
  {
    label: '이름',
    value: '김연호',
    icon: UserRound,
  },
  {
    label: '위치',
    value: 'Seoul, Korea',
    icon: MapPin,
  },
  {
    label: '이메일',
    value: 'kyh0703@nate.com',
    href: 'mailto:kyh0703@nate.com',
    icon: Mail,
  },
  {
    label: '학력',
    value: [
      '학점은행제 / 컴퓨터공학(학사)',
      '서일대학교 / 소프트웨어과(전문학사)',
    ],
    icon: GraduationCap,
  },
]

export const skillGroups = [
  {
    title: 'Language',
    icon: Languages,
    skills: ['C++', 'Go', 'TypeScript', 'JavaScript', 'Python', 'Rust'],
  },
  {
    title: 'Frontend',
    icon: Code2,
    skills: ['React', 'Next.js', 'React Flow', 'Yjs', 'Vite', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Go', 'gRPC', 'Kafka', 'NestJS', 'Spring Framework', 'REST API'],
  },
  {
    title: 'DevOps',
    icon: TerminalSquare,
    skills: ['Kubernetes', 'ArgoCD', 'Helm', 'Docker', 'Harbor', 'GitLab CI'],
  },
  {
    title: 'Infra / Data',
    icon: Wrench,
    skills: ['Linux', 'AWS', 'MongoDB', 'SQL', 'Ceph', 'Ansible'],
  },
]

export type Certificate = {
  title: string
  issuer: string
  issuedAt?: string
  description?: string
  credentialUrl?: string
  logoSrc?: string
  logoAlt?: string
}

export const certificates: Certificate[] = [
  {
    title: 'AWS Certified Solutions Architect - Associate',
    issuer: 'AWS',
    issuedAt: '2022.12',
    credentialUrl:
      'https://www.credly.com/badges/09892086-1381-46b2-bf2d-b67c96fef65f',
    logoSrc: '/certificates/aws-solutions-architect-associate.png',
    logoAlt: 'AWS Certified Solutions Architect - Associate badge',
  },
  {
    title: 'Certified Kubernetes Application Developer (CKAD)',
    issuer: 'CNCF',
    issuedAt: '2022.07',
    credentialUrl:
      'https://www.credly.com/badges/d01db81e-fc4f-489b-bd4f-3439d9fe33aa',
    logoSrc: '/certificates/ckad.png',
    logoAlt: 'Certified Kubernetes Application Developer badge',
  },
  {
    title: 'Certified Kubernetes Administrator (CKA)',
    issuer: 'CNCF',
    issuedAt: '2022.05',
    credentialUrl:
      'https://www.credly.com/badges/fdcd089e-c598-4c77-8383-73de53513b4b',
    logoSrc: '/certificates/cka.png',
    logoAlt: 'Certified Kubernetes Administrator badge',
  },
  {
    title: 'SQL 개발자',
    issuer: '한국데이터산업진흥원',
    issuedAt: '2019.12',
  },
  {
    title: '정보처리기사',
    issuer: '한국산업인력공단',
    issuedAt: '2017.05',
  },
  {
    title: '워드프로세서 1급',
    issuer: '대한상공회의소',
    issuedAt: '2012.11',
  },
]

export const archives = [
  {
    title: 'Personal GitHub',
    href: 'https://github.com/kyh0703',
    description:
      '개인 학습과 실험 코드를 관리하는 저장소입니다. 기술 탐색, 문제 해결 기록, 커밋 흐름을 확인할 수 있습니다.',
    icon: Code2,
  },
  {
    title: 'Product GitHub',
    href: 'https://github.com/overthinker1127',
    description:
      '만들어진 제품과 배포 가능한 프로젝트를 관리하는 저장소입니다. 구현 결과와 제품 단위의 코드 구성을 확인할 수 있습니다.',
    icon: Code2,
  },
  {
    title: 'Blog',
    href: 'https://kyh0703.github.io',
    description:
      '학습 내용과 문제 해결 과정을 기록합니다. 기술 선택의 이유와 운영 경험을 정리합니다.',
    icon: BookOpen,
  },
]

export const projects = [
  {
    slug: 'ipron-ne-msa-contact-center',
    title: 'IPRON-NE MSA 기반 차세대 콜센터 솔루션',
    period: '2018.03 - 현재',
    role: '브리지텍 / 핵심 프로젝트',
    summary:
      '모놀리식 IPCC 콜센터 시스템을 Kubernetes 기반 MSA 구조로 전환한 차세대 콜센터 솔루션',
    points: [
      'Go 기반 IPCC/IPT 콜 중개 서비스 개발',
      'gRPC 기반 내부 서비스 통신 구조 설계',
      'Kafka 이벤트 스트리밍으로 실시간 콜 이벤트 처리와 서비스 간 느슨한 결합 구현',
    ],
    stacks: ['Go', 'C++', 'Kubernetes', 'Kafka', 'MongoDB', 'gRPC'],
    links: {
      demo: 'https://www.bridgetec.co.kr/business/service/cloud.jsp',
    },
    detail: {
      problem:
        '기존 콜센터 시스템은 모놀리식 구조로 운영되어 서비스 확장, 배포, 기능 변경의 부담이 컸습니다.',
      solution: [
        'Kubernetes 기반 서비스 배포와 운영 구조 구성',
        'Go와 gRPC 기반 콜 중개 서비스 개발',
        'Kafka 기반 이벤트 스트리밍 아키텍처 도입',
      ],
      outcomes: [
        '서비스 확장성과 유지보수성 개선',
        '실시간 콜 이벤트 처리 구조 확보',
        '기술 문서와 내부 공유를 병행해 팀 내 지식 공유 기반 마련',
      ],
      responsibilities: [
        'IPCC/IPT 콜 중개 서비스 개발',
        '내부 서비스 간 통신 구조 설계',
        '콜 이벤트 처리 흐름과 서비스 연동 구조 구현',
      ],
    },
  },
  {
    slug: 'msa-infra-cicd',
    title: '엔터프라이즈급 CI/CD 파이프라인 및 MSA 인프라',
    period: '2018.03 - 현재',
    role: '브리지텍 / 인프라 자동화',
    summary:
      'IPRON-NE 제품의 Kubernetes 기반 MSA 인프라와 GitOps 배포 체계를 구축한 프로젝트',
    points: [
      'ArgoCD와 Helm Chart 기반 GitOps 배포 파이프라인 구축',
      'Ansible 기반 Kubernetes 클러스터 프로비저닝 자동화',
      'Harbor, Ceph, GitLab CI 기반 운영 인프라 구성',
    ],
    stacks: ['Kubernetes', 'ArgoCD', 'Helm', 'Harbor', 'Ceph', 'Ansible'],
    links: {},
    detail: {
      problem:
        'MSA 전환 과정에서 수동 배포와 클러스터 구성 작업이 반복되어 배포 속도와 운영 안정성에 부담이 있었습니다.',
      solution: [
        'ArgoCD와 Helm Chart 기반 GitOps 배포 체계 구축',
        'Ansible 기반 클러스터 프로비저닝 자동화',
        'Ceph 스토리지와 Harbor 프라이빗 레지스트리 구성',
      ],
      outcomes: [
        '배포 시간을 30분에서 5분으로 단축',
        'Kubernetes 클러스터 프로비저닝 시간을 4시간에서 30분으로 단축',
        'PersistentVolume 관리 자동화와 컨테이너 이미지 관리 효율 개선',
      ],
      responsibilities: [
        'MSA 인프라 설계와 구축',
        'GitLab CI 기반 빌드, 테스트, 배포 자동화 구성',
        '운영 인프라 구성과 자동화 스크립트 작성',
      ],
    },
  },
  {
    slug: 'ipron-legacy-refactoring',
    title: 'IPRON 레거시 시스템 리팩토링 및 성능 최적화',
    period: '2018.03 - 현재',
    role: '브리지텍 / C++ 레거시 개선',
    summary:
      '5만 라인 이상 C++ 기반 PBX/IPCC 레거시 코드베이스를 개선하고 운영 안정성을 높인 프로젝트',
    points: [
      '코드 중복 제거와 구조 개선으로 유지보수성 개선',
      '메모리 프로파일링 기반 누수 지점 개선',
      'PBX 실시간 모니터링 기능 개발',
    ],
    stacks: ['C++', 'SQL', 'Linux', 'IPC', 'SIP'],
    links: {
      demo: 'https://www.bridgetec.co.kr/business/contactcenter/ipron.jsp',
    },
    detail: {
      problem:
        'PBX/IPCC 핵심 시스템의 레거시 코드가 커지면서 유지보수성과 장애 대응 속도에 부담이 있었습니다.',
      solution: [
        '5만 라인 이상 C++ 코드베이스 리팩토링',
        '메모리 프로파일링 기반 메모리 누수 개선',
        'DR/HA 아키텍처와 PBX 실시간 모니터링 기능 설계',
      ],
      outcomes: [
        '평균 메모리 사용량을 2GB에서 1.6GB로 개선',
        '장애 인지 시간을 평균 30분에서 3분으로 단축',
        '주요 기능의 회귀 검증 기반 마련',
      ],
      responsibilities: [
        'IPT, IPCC 기능 설계와 SIP 기반 통신 시스템 유지보수',
        '실시간 콜 이벤트 푸시 서버 개발',
        '단위 테스트 확대와 성능 개선 작업 수행',
      ],
    },
  },
  {
    slug: 'pjsip-call-test-automation',
    title: '콜 시험 자동화 도구 및 CI/CD 통합',
    period: '2018.03 - 현재',
    role: '브리지텍 / 테스트 자동화',
    summary:
      'PJSIP 기반 자동 콜 시험 도구를 설계하고 GitLab CI에 통합해 릴리스 전 통화 시나리오를 자동 검증한 프로젝트',
    points: [
      '스크립트 기반 자동 콜 시험 도구 설계 및 배포',
      '20개 이상 시나리오 기반 음성 통화 품질 자동 테스트 프레임워크 구축',
      'GitLab CI 통합으로 릴리스 전 회귀 결함 탐지 범위 확대',
    ],
    stacks: ['PJSIP', 'C++', 'GitLab CI'],
    links: {},
    detail: {
      problem:
        '콜센터 시스템은 코드 변경 후 실제 통화 흐름을 반복 확인해야 해 QA 수동 테스트 비용이 컸습니다.',
      solution: [
        'PJSIP 라이브러리 기반 자동 콜 시험 도구 설계',
        '시나리오 기반 통화 품질 자동 검증 프레임워크 구성',
        'GitLab CI 파이프라인에 자동 콜 시험 단계 통합',
      ],
      outcomes: [
        'QA 수동 테스트 시간을 평균 1시간에서 20분으로 단축',
        '릴리스 전 20개 이상 통화 시나리오 자동 검증',
        '반복 테스트 부담과 콜 시나리오 검증 시간 감소',
      ],
      responsibilities: [
        '자동 콜 시험 도구 설계와 배포',
        'CI 파이프라인 연동',
        '실제 통화 기반 디버깅 자동화',
      ],
    },
  },
  {
    slug: 'realtime-flow-editor',
    title: 'ICC-IFC 웹 기반 실시간 협업 플로우 에디터',
    period: '2018.03 - 현재',
    role: '브리지텍 / 프론트엔드 확장',
    summary:
      '레거시 데스크톱 시나리오 IDE를 React와 Next.js 기반 웹 협업 플로우 에디터로 전환한 프로젝트',
    points: [
      'Next.js 기반 웹 애플리케이션 구조와 화면 라우팅 설계',
      'Yjs CRDT 기반 실시간 다중 사용자 동시 편집 구현',
      'React Flow 기반 드래그 앤 드롭 시나리오 설계 기능 구현',
    ],
    stacks: ['React', 'Next.js', 'Yjs', 'React Flow', 'TypeScript'],
    links: {},
    detail: {
      problem:
        '레거시 데스크톱 시나리오 IDE는 접근성과 협업성이 낮아 복잡한 콜 시나리오 설계 작업에 제약이 있었습니다.',
      solution: [
        'Next.js 기반 웹 애플리케이션 구조 설계',
        'Yjs 기반 실시간 협업 편집 기능 구현',
        'React Flow 기반 드래그 앤 드롭 플로우 설계 인터페이스 구현',
      ],
      outcomes: [
        '시나리오 설계 도구의 웹 접근성 개선',
        '다중 사용자 동시 편집 기반 마련',
        '복잡한 콜 시나리오를 시각적으로 구성할 수 있는 편집 경험 제공',
      ],
      responsibilities: [
        '화면 라우팅과 상태 흐름 구성',
        'CRDT 기반 협업 편집 기능 구현',
        '플로우 에디터 UI와 상호작용 구현',
      ],
    },
  },
  {
    slug: 'ipron-saas-cloud',
    title: '아이프론 SaaS 클라우드 서비스',
    period: '2025',
    role: '사내 공모전 / 최우수상',
    summary:
      '아이프론 클라우드 SaaS 서비스를 기획부터 MVP 출시까지 주도한 프로젝트',
    points: [
      'Next.js 프론트엔드와 NestJS 백엔드 API 서버 단독 개발',
      '3개월 내 SaaS MVP 출시',
      '멀티테넌시 구조로 다중 고객사 환경과 데이터 격리 지원',
    ],
    stacks: ['React', 'Next.js', 'NestJS', 'TypeScript'],
    links: {
      demo: 'https://www.iproncloud.kr',
    },
    detail: {
      problem:
        '기존 구축형 콜센터 솔루션을 클라우드 기반 SaaS 모델로 확장하기 위한 빠른 MVP 검증이 필요했습니다.',
      solution: [
        'Next.js 기반 프론트엔드와 NestJS 기반 API 서버 개발',
        '클라우드 기반 멀티테넌시 구조 설계',
        'AI 기반 개발 워크플로우를 활용한 MVP 개발 속도 개선',
      ],
      outcomes: [
        '3개월 내 MVP 출시',
        '사내 공모전 최우수상 수상',
        '다중 고객사 환경과 데이터 격리 구조 지원',
      ],
      responsibilities: [
        '서비스 기획부터 개발, 배포까지 주도',
        '프론트엔드와 백엔드 API 서버 단독 개발',
        '멀티테넌시 데이터 구조 설계',
      ],
    },
  },
  {
    slug: 'cgo-binding-generator',
    title: 'C++/Go Binding Generator',
    period: '개인 프로젝트',
    role: '개발 자동화',
    summary:
      'libclang 기반 C API 분석으로 Go 연동용 C wrapper를 생성하는 CLI 도구',
    points: [
      'C API 분석을 통한 Go 연동용 wrapper 생성',
      'C/C++ 라이브러리 연동 시 반복 wrapper 작성 자동화',
      'Rust와 libclang 기반 CLI 구현',
    ],
    stacks: ['Rust', 'libclang', 'C++', 'Go'],
    links: {
      readme: 'https://github.com/overthinker1127/cgo-gen',
    },
    detail: {
      problem:
        'C/C++ 라이브러리를 Go에서 연동할 때 C wrapper 작성이 반복되고 유지보수 비용이 발생했습니다.',
      solution: [
        'libclang 기반 C API 분석',
        'Go 연동용 C wrapper 생성 CLI 개발',
        '반복 wrapper 작성 작업 자동화',
      ],
      outcomes: [
        'C/C++ 라이브러리 연동 반복 작업 감소',
        'Go 바인딩 생성 흐름 표준화',
        '개인 제품형 개발 도구로 GitHub 공개',
      ],
      responsibilities: [
        'CLI 구조 설계',
        'libclang 기반 API 분석 로직 구현',
        'wrapper 생성 로직 개발',
      ],
    },
  },
]

export const careers = [
  {
    company: '브리지텍',
    badge: 'BT',
    period: '2018.03 - 현재',
    role: '과장 / 기술연구소',
    description:
      'C++ 기반 VoIP/IPCC 콜센터 솔루션, Kubernetes 기반 MSA 인프라, Go/gRPC/Kafka 기반 실시간 이벤트 처리 서비스를 개발했습니다.',
    highlights: [
      'PBX 실시간 모니터링 기능으로 장애 인지 시간을 평균 30분에서 3분으로 단축',
      'ArgoCD와 Helm Chart 기반 GitOps 배포 체계로 배포 시간을 30분에서 5분으로 단축',
      'PJSIP 기반 자동 콜 시험 도구를 GitLab CI에 통합해 QA 수동 테스트 시간을 평균 1시간에서 20분으로 단축',
    ],
  },
  {
    company: '스파이더아이앤씨',
    badge: 'SI',
    period: '2018.01 - 2018.03',
    role: '프리랜서 / 개발',
    description:
      'Spring Framework 기반 출입통제 시스템 관리자 웹 애플리케이션을 설계하고 개발했습니다.',
    highlights: [
      'REST API 설계로 프론트엔드와 백엔드 간 데이터 통신 구조 구현',
      '디바이스 관리, 사용자 권한 관리, 출입 이력 관리 기능 구현',
      '대시보드 개발로 실시간 출입 현황 모니터링 기능 제공',
    ],
  },
  {
    company: '(주)누리솔루션',
    badge: 'NS',
    period: '2017.06 - 2017.10',
    role: '대리 / 개발팀',
    description:
      '소기업 및 SOHO 대상 기업 신용평가 통계 모니터링 시스템을 개발했습니다.',
    highlights: [
      'Pro-C 기반 데이터 처리 로직 개발 및 최적화',
      'SQL 쿼리 작성과 인덱스 최적화',
      '데이터 무결성 검증 프로세스 구축',
    ],
  },
  {
    company: '(주)미래손',
    badge: 'MS',
    period: '2015.12 - 2017.06',
    role: '사원 / 상품개발팀',
    description:
      '통신, 알림, 결제, 통계 서비스를 중심으로 백엔드와 운영 모니터링 기능을 개발했습니다.',
    highlights: [
      'KT MPBX 통계 및 장애 알람 서비스 개발',
      '드림라인 CDR 통계 서비스와 TPS 500 이상 외부 연동 서비스 개발',
      'Node.js, Express 기반 선불폰 카드 REST API 결제 서비스 개발',
    ],
  },
]

export const contactLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/kyh0703',
  },
  {
    label: 'Blog',
    href: 'https://kyh0703.github.io',
  },
]
