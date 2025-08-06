# 🌐 노드-엣지 시각화 도구

D3.js를 사용한 인터랙티브한 네트워크 그래프 시각화 도구입니다.

## ✨ 주요 기능

- **JSON 데이터 업로드**: 사용자 정의 JSON 파일을 업로드하여 네트워크 그래프 생성
- **인터랙티브 조작**: 노드 드래그, 줌 인/아웃, 호버 효과
- **반응형 디자인**: 다양한 화면 크기에 대응
- **실시간 시각화**: Force-directed 레이아웃으로 동적인 그래프 표현
- **툴팁 정보**: 노드에 마우스 오버 시 상세 정보 표시
- **노드/엣지 추가 도구**: 웹 인터페이스를 통한 데이터 편집
- **동적 UI**: 노드 타입 선택에 따른 자동 UI 변경

## 🚀 사용법

### 1. 웹페이지 실행
```bash
# 로컬 서버 실행 (Python 3)
python3 -m http.server 8000

# 또는 Node.js 사용
npx http-server
```

브라우저에서 `http://localhost:8000`으로 접속하세요.

### 2. 데이터 형식

JSON 파일은 다음 형식을 따라야 합니다:

#### **노드 (Nodes)**
```json
{
  "nodes": [
    {
      "type": "Company", // 기업
      "companyID": "string",            // 회사를 구분하는 고유 식별자 (예: COMP_TESLA_1)
      "companyName": "string",          // 회사의 공식 명칭
      "companyIndustry": "string",      // 회사의 주요 산업 분야
      "companyLocation": "string"       // 회사의 소재지
    },
    {
      "type": "Person", // 사람
      "personID": "string",             // 개인 고유 식별자
      "personName": "string",           // 이름
      "personRole": "string",           // 직책 (예: CEO, CMO)
      "personContact": "string",        // 이메일 등 연락처
      "personType": "string"            // 내부/외부 인력 구분 (Internal/External)
    },
    {
      "type": "Event", // 사건
      "eventID": "string",              // 사건 고유 식별자
      "eventName": "string",            // 사건 이름
      "eventType": "string",            // 사건 유형 (예: Cyber Attack)
      "eventStatus": "string",          // 사건 상태 (Ongoing/Concluded/Planned)
      "eventStartdate": "datetime",     // 시작 시점
      "eventEnddate": "datetime",       // 종료 시점
      "eventLocation": "string",        // 위치
      "eventDescription": "string"      // 사건 상세 설명
    },
    {
      "type": "Risk", // 리스크
      "riskID": "string",               // 리스크 고유 식별자
      "riskName": "string",             // 리스크 이름
      "riskCategory": "string",         // 유형 (Financial/Strategic/Operational/Competitive/Regulatory)
      "riskStatus": "string",           // 상태 (Identified/Mitigating/Resolved)
      "riskLevel": 1,                   // 파급 효과 (1~5)
      "riskLikelihood": 1,              // 발생 확률 (1~5)
      "riskStakeholder": "string",      // 책임자 ID
      "riskAssessmentDate": "date",     // 마지막 평가일
      "riskDescription": "string"       // 상세 설명
    }
  ]
}
```

#### **엣지 (Edges)**
```json
{
  "edges": [
    {
      "from": "string", // 시작 노드 ID
      "to": "string",   // 도착 노드 ID
      "edgeType": "string", // 관계 타입
      "properties": {
        // 엣지 타입별 속성
      }
    }
  ]
}
```

#### **지원하는 엣지 타입들**

| 엣지 타입 | 설명 | 시작 노드 | 도착 노드 | 주요 속성 |
|-----------|------|-----------|-----------|-----------|
| **Compete** | 경쟁 관계 | Company | Company | competeID, competeLevel, competeDescription |
| **Cause** | 유발 관계 | Company/Person | Event | causeID, causeDate, causeLevel, causeDescription |
| **Facilitate** | 촉진 관계 | Event | Event/Risk | facilitateRiskID, facilitateRiskLevel, facilitateRiskDescription |
| **Mitigate** | 완화 관계 | Event | Event/Risk | mitigateRiskID, mitigateRiskLevel, mitigateRiskDescription |
| **Damage** | 손해 관계 | Risk | Company | companyDamageID, companyDamageLevel, companyDamageDescription |
| **Transact** | 거래 관계 | Company | Company | transactID, transactDescription |
| **Collaborate** | 협력 관계 | Company | Company | collaborateID, collaborateLevel, collaborateDescription |
| **Employ** | 고용 관계 | Company | Person | employID, employStartdate, employEnddate, employRole, employDescription |
| **Linked** | 연결 관계 | Person | Person | linkedID, linkedType, linkedDescription |
| **Profit** | 이익 관계 | Risk | Company | companyProfitID, companyProfitImpact, companyProfitDescription |

### 3. 인터랙션

- **노드 드래그**: 노드를 마우스로 드래그하여 위치 변경
- **줌**: 마우스 휠로 확대/축소
- **호버**: 노드/Edge에 마우스를 올리면 기본 정보 표시
- **클릭**: 노드/Edge를 클릭하면 상세 Property 정보가 우측 패널에 표시
- **샘플 데이터**: "샘플 데이터 로드" 버튼으로 예제 확인

## 📁 파일 구조

```
risk01/
├── index.html          # 메인 HTML 파일
├── script.js           # JavaScript 시각화 로직
├── add.html            # 노드-엣지 추가 도구
├── add.js              # 추가 도구 JavaScript 로직
├── sample-data.json    # 샘플 데이터 파일
├── chai1.json          # Chai Card 사례 데이터
└── README.md          # 프로젝트 설명서
```

## 🎨 시각화 특징

- **노드**: 원형으로 표현, 타입별로 다른 색상 적용
  - 🟢 Company (회사): 녹색
  - 🔵 Event (이벤트): 파란색  
  - 🔴 Risk (리스크): 빨간색
  - 🟣 Person (사람): 보라색
- **엣지**: 선으로 표현, 관계 타입별로 다른 색상 적용
  - 🟠 Compete (경쟁): 주황색
  - 🟣 Cause (유발): 보라색
  - 🔵 Facilitate (촉진): 청록색
  - 🟢 Mitigate (완화): 녹색
  - 🔴 Damage (손해): 빨간색
  - 🔵 Transact (거래): 회색
  - 🟤 Collaborate (협력): 갈색
  - 🟡 Employ (고용): 노란색
  - 🔴 Linked (연결): 분홍색
  - 🟢 Profit (이익): 녹색
- **레이아웃**: Force-directed 알고리즘으로 자동 배치
- **인터랙션**: 노드/Edge 클릭 시 상세 Property 정보 표시
- **툴팁**: 호버 시 설명 정보 표시

## 🔧 기술 스택

- **D3.js v7**: 데이터 시각화 라이브러리
- **HTML5/CSS3**: 반응형 웹 디자인
- **Vanilla JavaScript**: 순수 자바스크립트

## 📝 예제 데이터

프로젝트에 포함된 예제 데이터:
- `sample-data.json`: 중국 신에너지차 시장 관련 데이터
- `chai1.json`: Chai Card 관련 리스크 분석 데이터

## 🤝 기여하기

1. 이 저장소를 포크하세요
2. 새로운 기능 브랜치를 만드세요 (`git checkout -b feature/amazing-feature`)
3. 변경사항을 커밋하세요 (`git commit -m 'Add some amazing feature'`)
4. 브랜치에 푸시하세요 (`git push origin feature/amazing-feature`)
5. Pull Request를 생성하세요

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 