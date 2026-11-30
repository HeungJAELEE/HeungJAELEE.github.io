window.PROJECT_DEMOS = window.PROJECT_DEMOS || [];

window.PROJECT_DEMOS.push(
  {
    id: "welding-vision-ai",
    code: "DX01",
    group: "dx",
    templateName: "팀 PoC·AI 평가형",
    title: "용접 Vision AI 판정기준",
    fullTitle: "용접 실기품 Vision AI 판정기준 설계",
    stage: "EDUCATION PoC",
    stageTone: "pilot",
    category: "제조 Vision AI",
    period: "팀 교육 프로젝트",
    context: "현장 촬영조건 차이와 미검출 위험을 반영한 모델 평가",
    lead: "단일 정확도 수치 대신 현장 촬영 이미지의 미검출(FN) 차단과 작업자 재검토 구간을 분리하는 판정기준 설계",
    summary: {
      problem: "공개 학습 데이터와 현장 촬영 이미지 간 조명·배경·거리 편차로 인해 정제 데이터셋 점수 단독의 현장 적용성 입증 한계",
      role: "프로젝트 기획, AI 모델링, 직접 촬영 실기품 Sample 평가 및 Threshold별 미검출·과검출 운영기준 수립",
      outcome: "FastAPI·PWA 통합 시연 구현(팀) 및 제한 평가셋 내 Recall·FPR 교차 분석 기반 미검출 우선 판정기준(Threshold 0.40) 도출"
    },
    metrics: [
      ["현장성 Sample Recall", "15.84% → 85.15%"],
      ["Threshold 0.40", "FN 0 · Recall 100%"],
      ["재검토 부담", "FPR 16.30%"]
    ],
    limitation: "기재 수치는 프로젝트 내 제한된 평가셋 기준 결과임(독립 양산 라인 배포 성적 및 현장 전체 무결점 성능과 구분)",
    asset: {
      src: "./assets/welding-vision-domain-gap.jpg",
      alt: "학습 이미지와 현장 촬영 이미지의 조명, 배경, 거리 차이를 비교한 자료",
      caption: "모델 점수보다 먼저 확인한 학습환경과 현장환경의 차이"
    },
    sections: [
      {
        kind: "flow",
        title: "팀 프로젝트 전체 흐름",
        intro: "현장 촬영 분포 진단부터 모델 비교·판정 API·사용자 웹 화면까지 연계한 시연 파이프라인",
        items: [
          ["01", "문제 정의", "학습환경과 현장 촬영조건의 차이 확인"],
          ["02", "데이터 구성", "현장성 Sample과 증강조건 분리"],
          ["03", "모델 비교", "검출 성능과 오검출 양상 비교"],
          ["04", "판정기준", "Threshold별 FN·Recall·FPR 확인"],
          ["05", "API 연결", "FastAPI /predict로 추론 결과 전달"],
          ["06", "PWA 시연", "촬영·판정·결과 확인 흐름 통합"]
        ]
      },
      {
        kind: "ownership",
        title: "팀 역할 및 담당 업무 분장",
        intro: "팀 공동 시연 범위와 본인 직접 수행 영역(AI 모델링·판정기준 설계) 담당 범위",
        columns: [
          ["TEAM OBJECTIVE", "용접 실기품 스마트폰 촬영 및 웹 기반 AI 판정·위치 확인 교육용 PoC 구현"],
          ["MY RESPONSIBILITY", "전체 기획, AI 모델 학습·경량 앙상블 선정, 현장성 Sample 평가 및 Threshold 미검출 기준 수립"],
          ["TEAM INTERFACE", "FastAPI·PWA 담당 팀원과 모델 추론 출력 규격 정렬 및 재검토 대상 판정 정보 연동"]
        ]
      },
      {
        kind: "architecture",
        title: "데이터와 판정이 연결되는 구조",
        intro: "입력 이미지 추론부터 판정 기준 분기·API·사용자 재확인 화면까지의 데이터 연결 구조",
        items: [
          ["INPUT", "현장성 이미지", "조명·배경·거리 차이가 포함된 Sample"],
          ["MODEL", "검출 모델", "객체 위치와 Confidence 산출"],
          ["DECISION", "판정기준", "Threshold별 미검출과 과검출 균형 확인"],
          ["API", "FastAPI", "예측결과를 구조화해 화면에 전달"],
          ["USER", "PWA", "촬영결과와 재검토 대상을 확인"]
        ]
      },
      {
        kind: "split",
        title: "왜 Recall만 높이지 않았는가",
        intro: "실제 불량 유출(FN) 차단과 정상품 과검출(FP) 재확인 공수의 균형 관리 기준",
        panels: [
          ["놓치면 안 되는 위험", ["FN과 Recall로 미검출 위험 확인", "현장성 Sample에서 성능 하락 여부 확인", "불확실한 결과는 사용자 재검토 대상으로 유지"]],
          ["함께 관리한 부담", ["FPR로 정상품 과검출 부담 확인", "Threshold를 낮출 때 늘어나는 재검토량 확인", "PoC 결과와 생산 적용 Gate를 분리"]]
        ]
      },
      {
        kind: "evidence",
        title: "직접 확인한 결과",
        intro: "최종 발표자료 기준 모델 평가 결과 및 FastAPI·PWA 통합 시연 화면",
        assets: [
          {
            src: "./assets/welding-vision-app-results.webp",
            alt: "용접 Vision AI 모델 평가와 PWA 판정 결과 화면",
            caption: "모델 평가결과와 FastAPI·PWA 시연 화면"
          }
        ]
      },
      {
        kind: "outputs",
        title: "결과물",
        intro: "팀 통합 시연 산출물 및 본인 설계 모델 평가·판정 기준 요약",
        items: [
          ["AI 모델 평가표", "현장성 Sample과 Threshold별 FN·Recall·FPR 비교"],
          ["판정기준", "미검출 우선 조건과 재검토가 필요한 과검출 범위"],
          ["FastAPI 연동", "모델 추론결과를 PWA에 전달하는 팀 시연 흐름"],
          ["발표자료", "문제·실험·결과·적용한계를 정리한 팀 보고자료"]
        ]
      }
    ]
  },
  {
    id: "giga-press-dx",
    code: "DX02",
    group: "dx",
    templateName: "팀 PoC·가상공장형",
    title: "GIGA Press 가상공장 확장",
    fullTitle: "GIGA Press 가상공장 확장 시나리오",
    stage: "EDUCATION PoC",
    stageTone: "pilot",
    category: "Digital Twin",
    period: "2026 · 약 2주",
    context: "10인 교육 팀 프로젝트",
    lead: "가상설비 신호의 PLC·OPC UA·SCADA·SQLite 이력 통합 연동 및 설비 확장 전 병목 검토용 의사결정 보조 시나리오 설계",
    summary: {
      problem: "설비 동작·제어 신호·관제 화면·생산이력 분산으로 인해 공정 확장 시나리오의 동일 데이터 기준 비교 곤란",
      role: "10인 팀 전체 기획·통합 아키텍처 설계, OPC UA 데이터 수집·Tag 의미 정렬, 생산지표 및 분석모델 연결 구조 정의",
      outcome: "Factory I/O–PLC–OPC UA–SCADA–SQLite–Web 통합 시연 완료(팀) 및 T자 분기 구간 약 1초 정체 병목 후보 도출"
    },
    metrics: [
      ["팀 구성", "10명"],
      ["프로젝트", "약 2주"],
      ["병목 후보", "T자 분기 약 1초"]
    ],
    limitation: "교육용 가상공정 PoC 시연 결과 기준(실공장 Layout 대조·MTTR·폐루프 자동제어 및 양산 생산성 효과는 범위 외 분리)",
    asset: {
      src: "./assets/giga-press-team-demo.jpg",
      alt: "Factory I/O, PLC, SCADA와 데이터 분석 화면으로 구성된 팀 프로젝트 시연",
      caption: "가상설비부터 제어·모니터링·이력데이터까지 연결한 팀 시연"
    },
    sections: [
      {
        kind: "flow",
        title: "팀 프로젝트 전체 흐름",
        intro: "가상공정 구동 및 제어·관제·이력 저장 계층 간 단일 공정 상태 Tag 공유 파이프라인",
        items: [
          ["01", "가상공정 구성", "Factory I/O로 설비·물류 흐름 표현"],
          ["02", "PLC 제어", "Ladder와 공정 Sequence 연결"],
          ["03", "OPC 연결", "Tag와 상태값을 상위 시스템에 전달"],
          ["04", "SCADA 감시", "설비상태와 생산흐름 모니터링"],
          ["05", "이력 저장", "SQLite에 생산·상태데이터 축적"],
          ["06", "확장 검토", "Cycle·Buffer·가동률과 병목 후보 확인"]
        ]
      },
      {
        kind: "ownership",
        title: "팀 역할 및 담당 업무 분장",
        intro: "10인 팀 통합 구현 목표와 본인 직접 수행 범위(기획·OPC UA 데이터 계약·분석 연계) 구분",
        columns: [
          ["TEAM OBJECTIVE", "가상설비·PLC·SCADA·이력 DB 연동을 통한 공장 확장 전 생산흐름 검토용 교육 PoC 구축"],
          ["MY RESPONSIBILITY", "전체 기획, OPC UA 수집 구간, Tag·상태 의미 체계, 생산지표·분석모델 연결 아키텍처 및 최종 보고서 총괄"],
          ["TEAM INTERFACE", "분과별 Ladder·Factory I/O·SCADA 간 동일 공정 이벤트 공유를 위한 입출력 규격 및 통합 검증 순서 조율"]
        ]
      },
      {
        kind: "architecture",
        title: "설비신호와 분석이 연결되는 구조",
        intro: "PLC 실시간 제어권 보호를 위한 제어 경로–읽기 전용 AI 분석 경로 분리 아키텍처",
        items: [
          ["TWIN", "Factory I/O", "가상설비와 물류동작 생성"],
          ["CONTROL", "PLC", "Sequence·Interlock·상태 제어"],
          ["CONNECT", "OPC UA", "Tag와 상태데이터 전달"],
          ["OBSERVE", "SCADA·SQLite", "감시화면과 생산이력 저장"],
          ["ADVISE", "분석모델", "확장 시나리오 후보를 계산해 검토자에게 제시"]
        ]
      },
      {
        kind: "split",
        title: "왜 제어와 분석을 분리했는가",
        intro: "설비 안전 인터록 유지와 엔지니어 검토 책임 명확화를 위한 제어·분석 권한 분리 원칙",
        panels: [
          ["실시간 제어경로", ["PLC가 Sequence와 Interlock을 유지", "SCADA는 상태를 감시", "기본 동작은 분석모델 없이도 유지"]],
          ["분석·검토경로", ["SQLite 이력으로 Cycle·Buffer·가동률 확인", "분석결과는 확장 후보로 제시", "엔지니어 검토 후 다음 시험조건 결정"]]
        ]
      },
      {
        kind: "evidence",
        title: "구성도와 직접 확인한 결과",
        intro: "발표자료 기준 제어–관제–이력–분석 연계 아키텍처 구성도",
        assets: [
          {
            src: "./assets/giga-press-report-process-flow.svg",
            alt: "Factory I/O, PLC, OPC UA, SCADA, SQLite와 분석 흐름을 연결한 구성도",
            caption: "제어경로와 분석·검토경로를 구분한 데이터 흐름"
          }
        ]
      },
      {
        kind: "outputs",
        title: "결과물",
        intro: "팀 통합 시연 결과물 및 본인 담당 데이터 구조·확장 검토 산출물",
        items: [
          ["가상공장 시연", "Factory I/O·PLC·OPC UA·SCADA 정상 통신"],
          ["데이터 구조", "Tag·설비상태·생산지표와 SQLite 이력 연결"],
          ["확장 검토안", "Cycle Time·이송·Buffer·가동률 기반 병목 후보"],
          ["최종 보고서", "팀 역할·구성·검증결과·미반영 범위를 정리"]
        ]
      }
    ]
  },
  {
    id: "robot-json-omniverse",
    code: "DX03",
    group: "dx",
    templateName: "팀 프로젝트·로봇 연동형",
    title: "Indy7 Digital Twin",
    fullTitle: "Indy7 Digital Twin 구현·AX 전환",
    stage: "INTEGRATED DEMO",
    stageTone: "pilot",
    category: "Robot Digital Twin",
    period: "팀 교육 프로젝트",
    context: "Indy7 HMI·Controller·MQTT·PLC·Web Twin 연동",
    lead: "Indy7 Teaching JSON의 PC-HMI 해석·원본보존 편집 및 Robot Controller 실행상태·읽기 전용 FK Web Twin 연동 구현",
    summary: {
      problem: "Teaching 좌표·프로그램·I/O의 티치펜던트 및 개별 파일 분산으로 인해 PC 통합 편집·실행이력 추적·3D Twin 연동 곤란",
      role: "전체 기획 및 Robot A·B·C 작업 시퀀스·인계조건 수립, Teaching JSON Round-trip·PC-HMI·Controller·FK Web Twin 직접 구현",
      outcome: "QR 투입~Robot A·B·C·Vision 물리 Cell 통합 시연 완료(팀) 및 후속 공개 코드 내 PC-HMI·Controller·MQTT·읽기 전용 Web Twin 구축"
    },
    metrics: [],
    limitation: "완료 범위는 물리 Cell 팀 시연 및 Teaching JSON·PC-HMI·읽기 전용 Web Twin 구현 기준(Omniverse·Isaac Sim 및 AI 제어는 차기 확장 과제)",
    asset: {
      src: "./assets/indy7-web-twin-read-only.png",
      alt: "Indy7 로봇 상태와 좌표를 보여주는 읽기 전용 Web Digital Twin 화면",
      caption: "Controller 상태를 읽어 로봇 위치를 표시하는 Web Twin"
    },
    sections: [
      {
        kind: "flow",
        title: "팀 프로젝트 전체 흐름",
        intro: "QR 식별부터 Robot A·B·C 공정 이송 및 Vision 판정까지 이어지는 팀 물리 Cell 시퀀스",
        items: [
          ["01", "QR 확인", "제품 ID와 작업정보 조회"],
          ["02", "Robot A", "투입위치에서 검사위치로 이송"],
          ["03", "Vision 1", "첫 번째 상태 확인"],
          ["04", "Robot B", "다음 검사·작업위치로 이송"],
          ["05", "Vision 2", "후속 상태 확인"],
          ["06", "Robot C", "최종 위치로 이송하고 이력 연결"]
        ]
      },
      {
        kind: "ownership",
        title: "팀 역할 및 담당 업무 분장",
        intro: "팀 물리 Cell 통합 범위와 본인 직접 구현 영역(Robot Job·JSON·HMI·Controller·Twin) 구분",
        columns: [
          ["TEAM OBJECTIVE", "QR·Robot·Vision·PLC·DB 통합 연동을 통한 자동차 부품 조립·검사 상태 추적 시연 완성"],
          ["MY RESPONSIBILITY", "전체 기획, Robot A·B·C 작업 프로그램, Teaching JSON 파서·편집기, PC-HMI·Controller 연동 및 FK 기반 Web Twin 직접 구현"],
          ["TEAM INTERFACE", "Vision·PLC·DB 분과 연동용 로봇 상태·작업완료 신호 계약 정의 및 전후 공정 인계조건 정렬"]
        ]
      },
      {
        kind: "architecture",
        title: "Teaching부터 Twin까지의 연동 구조",
        intro: "단일 Controller 물리 명령 경로와 읽기 전용 Web Twin 시각화 계층을 분리한 시스템 구조",
        items: [
          ["EDIT", "PC-HMI", "Teaching JSON 조회·편집·검증"],
          ["EXECUTE", "Controller", "검증된 Job과 좌표 실행"],
          ["PUBLISH", "MQTT", "좌표·상태·작업결과 전달"],
          ["STORE", "DB·PLC Bridge", "공정신호와 실행이력 연결"],
          ["VIEW", "Web Twin", "FK 계산으로 로봇 자세를 읽기 전용 표시"]
        ]
      },
      {
        kind: "split",
        title: "왜 JSON과 읽기 전용 Twin을 선택했는가",
        intro: "티치펜던트 호환성 보존(JSON Round-trip) 및 무권한 원격 제어 차단을 위한 설계 기준",
        panels: [
          ["Teaching JSON", ["Pendant 안의 좌표를 구조화해 PC에서 검토", "Job·좌표·메타정보를 같은 형식으로 보존", "Controller 반영 전 검증단계를 유지"]],
          ["Read-only Twin", ["실행상태를 시각화하되 제어권은 갖지 않음", "MQTT 상태를 FK 자세로 변환", "실제 Controller와 화면 책임을 분리"]]
        ]
      },
      {
        kind: "evidence",
        title: "직접 구현한 화면",
        intro: "공개 저장소 및 팀 시연 자료 기준 HMI·Controller·읽기 전용 Web Twin 구현 화면",
        assets: [
          {
            src: "./assets/indy7-web-twin-read-only.png",
            alt: "MQTT로 받은 Indy7 좌표를 FK 자세로 표현하는 읽기 전용 Web Twin",
            caption: "실제 제어권과 분리한 읽기 전용 상태 시각화"
          }
        ]
      },
      {
        kind: "outputs",
        title: "결과물",
        intro: "팀 통합 시연 결과 및 본인 직접 구현 소프트웨어 산출물",
        items: [
          ["Robot Job", "Robot A·B·C의 작업순서와 인계신호"],
          ["Teaching JSON", "좌표·프로그램 정보를 PC에서 조회·편집하는 구조"],
          ["PC-HMI·Controller", "검증 후 로봇 실행으로 이어지는 연동화면"],
          ["Web Digital Twin", "MQTT 상태를 FK 기반 자세로 표시하는 읽기 전용 화면"]
        ]
      }
    ]
  }
);
