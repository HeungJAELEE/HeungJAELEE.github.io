window.PROJECT_DEMOS = window.PROJECT_DEMOS || [];

window.PROJECT_DEMOS.push(
  {
    id: "ontology-construction",
    code: "AI01",
    group: "ai",
    templateName: "개인 제품·지식검색형",
    title: "제조 지식 검색 LLM WIKI",
    fullTitle: "제조 지식 검색 LLM WIKI",
    stage: "LOCAL PROTOTYPE",
    stageTone: "pilot",
    category: "Knowledge Graph·RAG",
    period: "개인 프로젝트 · 공개 Snapshot 기준",
    context: "제조지식 원장·그래프·검색·초안생성",
    lead: "분산 제조문서의 Markdown·YAML 관계 그래프 연결 및 증분 RAG·Reranker 기반 엔지니어 검토용 문서 초안 생성 로컬 프로토타입 구현",
    summary: {
      problem: "공정·설비·품질 기술문서의 폴더·용어 분산으로 인해 과거 사례 역추적 및 보고서·Spec 재정리 공수 반복 발생",
      role: "Markdown·YAML 기준 문서, Graphfy 관계망 시각화, ChromaDB·BGE-M3 증분 RAG·Reranker 및 Gemma 12B 초안 생성·검토 Gate 직접 구축",
      outcome: "분산 제조지식의 관계망 그래프 연결 및 원문 근거 기반 엔지니어링 검토 초안 3건 로컬 생성·검증 완료"
    },
    metrics: [
      ["연결구조", "문서 → 그래프 → 검색"],
      ["검증 초안", "3건"],
      ["실행범위", "Local CUDA"]
    ],
    limitation: "로컬 CUDA 환경 프로토타입 검증 기준 — 생성 초안은 엔지니어 수치 대조 전 자동 확정되지 않으며 전사 운영 배포와 구분",
    asset: {
      src: "./assets/heungtology-graphfy-connected.webp",
      alt: "분리된 제조지식 노드가 공통 관계로 연결된 Graphfy 그래프 화면",
      caption: "문서 목록을 공정·설비·품질 관계로 연결한 그래프"
    },
    sections: [
      {
        kind: "flow",
        title: "문서가 답변으로 이어지는 흐름",
        intro: "기준 문서 정합성 유지 하에 관계 탐색·증분 색인·재정렬을 거쳐 검토용 초안을 도출하는 파이프라인",
        items: [
          ["01", "지식 등록", "Markdown·YAML에 출처와 상태 기록"],
          ["02", "관계 연결", "공정·설비·품질·문서 관계 생성"],
          ["03", "증분 색인", "변경된 자료만 분할·Embedding"],
          ["04", "질문 검색", "BGE·Chroma로 관련 근거 회수"],
          ["05", "재정렬", "질문과 근거의 관련도를 다시 비교"],
          ["06", "초안·검토", "로컬 모델 초안 후 엔지니어 Gate"]
        ]
      },
      {
        kind: "architecture",
        title: "지식·검색·생성 구조",
        intro: "정본 기준 문서(Markdown)·관계 탐색(Graphfy)·벡터 색인(Chroma)·초안 생성(LLM) 계층별 책임 분리 구조",
        items: [
          ["SOURCE", "Markdown·YAML", "지식내용·출처·상태의 기준"],
          ["RELATION", "Graphfy", "공정·설비·문서 관계 탐색"],
          ["INDEX", "BGE·Chroma", "질문과 가까운 근거 검색"],
          ["RERANK", "근거 재정렬", "후보의 관련도와 우선순위 조정"],
          ["DRAFT", "Gemma 12B", "근거 기반 초안을 만들고 검토 대기"]
        ]
      },
      {
        kind: "split",
        title: "왜 그래프와 RAG를 함께 사용했는가",
        intro: "단순 문장 유사도 검색의 공정 인과관계 누락 보완을 위한 Graph 탐색 + RAG 근거 회수 병행 구조",
        panels: [
          ["Graph가 답하는 것", ["어떤 설비와 공정이 연결되는가", "표준·시험·결과가 어떤 관계인가", "한 변경이 어디까지 영향을 주는가"]],
          ["RAG가 답하는 것", ["질문과 가까운 원문은 무엇인가", "답변에 붙일 직접 근거는 무엇인가", "초안에 사용할 문맥의 범위는 어디까지인가"]]
        ]
      },
      {
        kind: "evidence",
        title: "검색 파이프라인과 확인결과",
        intro: "공개 저장소 아키텍처 도식 및 로컬 실행 기준 Graphfy 관계망 연결 화면",
        assets: [
          {
            src: "./assets/heungtology-rag-pipeline.svg",
            alt: "제조문서를 증분 색인하고 검색, 재정렬, 로컬 모델 초안으로 연결하는 RAG 파이프라인",
            caption: "원문 보존·증분 색인·근거회수·초안생성을 분리한 흐름"
          },
          {
            src: "./assets/heungtology-graphfy-connected.webp",
            alt: "공정, 설비, 품질 지식이 공통 관계로 연결된 Graphfy 화면",
            caption: "분리된 지식을 공통 제조관계로 연결한 그래프"
          }
        ]
      },
      {
        kind: "outputs",
        title: "결과물",
        intro: "로컬 검색 코어 구성요소 및 엔지니어 검토용 생성 초안 산출물",
        items: [
          ["제조지식 원장", "Markdown·YAML 기반 내용·출처·상태 기록"],
          ["관계 그래프", "공정·설비·품질·문서 연결구조"],
          ["증분 RAG", "변경된 자료만 색인하고 근거를 검색·재정렬"],
          ["검토 초안", "LFP 분석 1건과 SIB 사양 초안 2건"]
        ]
      },
      {
        kind: "gates",
        title: "다음 적용 Gate",
        intro: "로컬 지식검색 프로토타입의 현업 운영 전환 시 필수 통과 Gate",
        items: [
          ["근거", "답변 주장마다 원문과 상태를 추적할 수 있는가", "필수"],
          ["검토", "엔지니어가 근거와 초안을 함께 확인했는가", "필수"],
          ["승인", "승인 전 초안이 운영문서로 사용되지 않는가", "필수"],
          ["운영", "업데이트·권한·실패복구가 검증됐는가", "후속"]
        ]
      }
    ]
  },
  {
    id: "ai-authority-evidence-plane",
    code: "AI02",
    group: "ai",
    templateName: "개인 제품·실행안전형",
    title: "AX 전환 AI Agent 플랫폼",
    fullTitle: "AX 전환 AI Agent 플랫폼",
    stage: "LOCAL FOUNDATION",
    stageTone: "pilot",
    category: "Manufacturing Agent",
    period: "2026.08 Snapshot",
    context: "근거·권한·승인·중단조건을 분리한 로컬 Foundation",
    lead: "분산 MES·PLC·품질·표준 데이터의 출처·근거 정합화 및 엔지니어 승인·설비 상태 재확인(Readback) 기반 의사결정 보조 아키텍처 설계",
    summary: {
      problem: "시스템별 시간·Lot·Tag·품질기준 불일치에 따른 수작업 대조 반복 및 AI 분석 결과의 실행 권한·근거 추적 경계 모호",
      role: "제품 정의, 읽기 전용 데이터 연계 구조, 공정·품질·생산 독립 분석 합성, 제어·분석 권한 분리 및 승인·Readback·복구 Gate 직접 설계",
      outcome: "문서 생성 4종·Validator 구현 및 13개 구조 영역·111개 구현단위·1,837개 검증 항목·47개 Node.js 검증 기반 로컬 설계 Foundation 확립"
    },
    metrics: [
      ["문서기능", "4개 + Validator"],
      ["구현설계", "13영역 · 111단위"],
      ["검증연결", "1,837 Binding · 47 Check"]
    ],
    limitation: "현재 완료 범위는 상세 아키텍처 및 로컬 계획 검증 단계임(상시 Runtime·승인 UI·실설비 PLC/MES Adapter 연동은 후속 구현 과제)",
    asset: {
      src: "./assets/agent-os-evidence-workflow.svg",
      alt: "제조 요청을 근거 확인, 분석, 권한 검토, 사람 승인, 제한 실행과 결과 Readback으로 연결한 흐름",
      caption: "분석결과가 바로 실행되지 않도록 근거·권한·승인을 사이에 둔 흐름"
    },
    sections: [
      {
        kind: "flow",
        title: "요청이 실행안으로 바뀌는 흐름",
        intro: "출처 근거 고정 → 다관점 분석 → 권한 판정 → 엔지니어 승인 → 제한 실행·상태 재확인(Readback) 표준 시퀀스",
        items: [
          ["01", "업무요청", "문제·대상·시간·Lot·완료조건 확인"],
          ["02", "근거조회", "표준·품질·설비·생산 Source 연결"],
          ["03", "분석", "공정·품질·생산 관점의 후보 도출"],
          ["04", "권한판정", "읽기·제안·승인·실행 범위 구분"],
          ["05", "사람 승인", "근거·영향·중단조건 검토"],
          ["06", "실행·Readback", "제한 실행 후 실제 결과 재확인"]
        ]
      },
      {
        kind: "architecture",
        title: "데이터·분석·실행의 책임 구조",
        intro: "원천 데이터 조회·도메인 맥락·독립 분석·승인 권한·실행 결과 감사(Readback) 5계층 분리 구조",
        items: [
          ["SOURCE", "MES·PLC·품질·표준", "시간·Lot·Tag·기준 데이터"],
          ["CONTEXT", "Ontology·Wiki", "공정관계와 적용범위 해석"],
          ["ANALYZE", "제조 분석", "이상·원인후보·대응안 생성"],
          ["AUTHORITY", "권한·승인", "실행주체·범위·중단조건 확인"],
          ["EVIDENCE", "Readback·Audit", "실제 결과와 근거를 다시 연결"]
        ]
      },
      {
        kind: "split",
        title: "왜 분석과 실행을 분리했는가",
        intro: "무권한 설비 변경 방지를 위한 읽기 전용 분석 Plane과 승인 기반 제한 실행 Plane 분리 원칙",
        panels: [
          ["분석 Plane", ["여러 Source의 시간·Lot·Tag를 맞춤", "가능한 원인과 대응안을 비교", "근거와 불확실성을 함께 표시"]],
          ["권한·실행 Plane", ["사람 승인 전 제안상태 유지", "허용된 Adapter와 범위만 실행", "결과를 authoritative Source에서 Readback"]]
        ]
      },
      {
        kind: "ownership",
        title: "직접 설계한 범위",
        intro: "확정된 로컬 설계·검증 Foundation 범위와 차기 운영 Runtime 구현 과제 경계",
        columns: [
          ["PRODUCT", "제조 현장 이슈의 공정·품질·생산 다관점 분석 및 근거 연결형 작업 제안 제품 범위 정의"],
          ["FOUNDATION", "데이터 계약, 도메인 규칙 구조, 출력 Validator, 권한·승인·복구 조건 및 1,837개 검증 Binding 설계"],
          ["NEXT RUNTIME", "상시 실행 Runtime, 엔지니어 승인 UI, PLC·MES 현장 Adapter 및 실설비 Readback 검증의 후속 단계 분리"]
        ]
      },
      {
        kind: "evidence",
        title: "근거·권한·실행 흐름",
        intro: "읽기 전용 근거 조회부터 인간 승인 및 설비·MES 상태 재확인까지 이어지는 아키텍처 도식",
        assets: [
          {
            src: "./assets/agent-os-evidence-workflow.svg",
            alt: "제조 요청이 근거조회, 분석, 승인, 제한실행, 결과 Readback으로 이어지는 시스템 흐름",
            caption: "근거 없는 실행과 승인 없는 자동화를 막는 기본 구조"
          }
        ]
      },
      {
        kind: "outputs",
        title: "결과물",
        intro: "현재 로컬 환경에서 구현·검증 완료된 설계 및 코드 산출물 요약",
        items: [
          ["문서작성 기능", "제조 보고서·포트폴리오·표준서·AX 표준서 4개 Route"],
          ["Validator", "구조·필수항목·금지표현과 출력계약 검사"],
          ["구현설계", "13개 영역과 111개 구현단위의 책임·입출력 정의"],
          ["검증 Binding", "1,837개 연결과 Node.js 24 기반 47개 점검"]
        ]
      },
      {
        kind: "gates",
        title: "운영 전환 Gate",
        intro: "로컬 설계 Foundation의 실공장 제조 Runtime 전환 전 필수 검증 Gate",
        items: [
          ["Identity", "누가 어떤 권한으로 요청·승인·실행했는가", "미검증"],
          ["Adapter", "PLC·MES 연결이 허용범위와 실패모드를 지키는가", "미구현"],
          ["Readback", "실행 결과를 실제 시스템에서 다시 확인하는가", "미검증"],
          ["Recovery", "중단·Rollback·재시도 조건이 현장에서 재현되는가", "미검증"]
        ]
      }
    ]
  }
);
