# 🌐 노드-엣지 시각화 도구

D3.js를 사용한 인터랙티브한 네트워크 그래프 시각화 도구입니다.

## ✨ 주요 기능

- **JSON 데이터 업로드**: 사용자 정의 JSON 파일을 업로드하여 네트워크 그래프 생성
- **인터랙티브 조작**: 노드 드래그, 줌 인/아웃, 호버 효과
- **반응형 디자인**: 다양한 화면 크기에 대응
- **실시간 시각화**: Force-directed 레이아웃으로 동적인 그래프 표현
- **툴팁 정보**: 노드에 마우스 오버 시 상세 정보 표시

## 🚀 사용법

### 1. 웹페이지 실행
```bash
# 로컬 서버 실행 (Python 3)
python -m http.server 8000

# 또는 Node.js 사용
npx http-server
```

브라우저에서 `http://localhost:8000`으로 접속하세요.

### 2. 데이터 형식

JSON 파일은 다음 형식을 따라야 합니다:

```json
{
  "nodes": [
    {
      "type": "Company|Event|Risk",
      "companyID": "회사ID (Company 타입)",
      "companyName": "회사명 (Company 타입)",
      "companyIndustry": "산업 (Company 타입)",
      "companyLocation": "위치 (Company 타입)",
      "eventID": "이벤트ID (Event 타입)",
      "eventName": "이벤트명 (Event 타입)",
      "eventType": "이벤트타입 (Event 타입)",
      "eventStatus": "상태 (Event 타입)",
      "eventStartdate": "시작일 (Event 타입)",
      "eventEnddate": "종료일 (Event 타입)",
      "eventLocation": "위치 (Event 타입)",
      "eventDescription": "설명 (Event 타입)",
      "riskID": "리스크ID (Risk 타입)",
      "riskName": "리스크명 (Risk 타입)",
      "riskCategory": "카테고리 (Risk 타입)",
      "riskStatus": "상태 (Risk 타입)",
      "riskLevel": "리스크레벨 (Risk 타입)",
      "riskLikelihood": "발생가능성 (Risk 타입)",
      "riskStakeholder": "관련자 (Risk 타입)",
      "riskAssessmentDate": "평가일 (Risk 타입)",
      "riskDescription": "설명 (Risk 타입)"
    }
  ],
  "edges": [
    {
      "from": "시작노드ID",
      "to": "도착노드ID",
      "edgeType": "Compete|Cause|Facilitate|Mitigate|Damage",
      "properties": {
        "속성명": "속성값"
      }
    }
  ]
}
```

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
├── sample-data.json    # 샘플 데이터 파일
└── README.md          # 프로젝트 설명서
```

## 🎨 시각화 특징

- **노드**: 원형으로 표현, 타입별로 다른 색상 적용
  - 🟢 Company (회사): 녹색
  - 🔵 Event (이벤트): 파란색  
  - 🔴 Risk (리스크): 빨간색
- **엣지**: 선으로 표현, 관계 타입별로 다른 색상 적용
  - 🟠 Compete (경쟁): 주황색
  - 🟣 Cause (원인): 보라색
  - 🔵 Facilitate (촉진): 청록색
  - 🟢 Mitigate (완화): 녹색
  - 🔴 Damage (손해): 빨간색
- **레이아웃**: Force-directed 알고리즘으로 자동 배치
- **인터랙션**: 노드/Edge 클릭 시 상세 Property 정보 표시

## 🔧 기술 스택

- **D3.js v7**: 데이터 시각화 라이브러리
- **HTML5/CSS3**: 반응형 웹 디자인
- **Vanilla JavaScript**: 순수 자바스크립트

## 📝 예제 데이터

프로젝트에 포함된 `sample-data.json`은 한국 주요 도시들의 연결 관계를 보여주는 예제입니다.

## 🤝 기여하기

1. 이 저장소를 포크하세요
2. 새로운 기능 브랜치를 만드세요 (`git checkout -b feature/amazing-feature`)
3. 변경사항을 커밋하세요 (`git commit -m 'Add some amazing feature'`)
4. 브랜치에 푸시하세요 (`git push origin feature/amazing-feature`)
5. Pull Request를 생성하세요

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 