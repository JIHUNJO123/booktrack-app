# BookTrack 📚

BookTrack은 개인 독서 관리를 위한 React 기반 웹 애플리케이션입니다. 읽고 싶은 책, 읽고 있는 책, 읽은 책을 체계적으로 관리하고 읽기 진행률을 추적할 수 있습니다.

## 🚀 주요 기능

### 📖 책 관리
- **책 추가**: 제목, 저자, 총 페이지 수를 입력하여 새로운 책을 컬렉션에 추가
- **읽기 상태 관리**: "읽고 싶음", "읽는 중", "읽음" 상태로 책 분류
- **진행률 표시**: 각 책의 읽기 진행률을 시각적으로 확인

### 🔍 검색 및 필터링
- **실시간 검색**: 책 제목이나 저자명으로 실시간 검색
- **즉시 필터링**: 검색어 입력 시 즉시 결과 업데이트

### 💫 사용자 경험
- **반응형 디자인**: 데스크톱과 모바일 모두 최적화
- **직관적 UI**: 깔끔하고 사용하기 쉬운 인터페이스
- **모달 폼**: 편리한 책 추가 기능

## 🛠️ 기술 스택

- **Frontend**: React 18, JavaScript (ES6+)
- **State Management**: React Hooks (useState, useEffect)
- **Styling**: CSS3, Flexbox, Grid
- **API**: JSON Server (Mock API)
- **Development**: Create React App

## 📦 설치 및 실행

### 사전 요구사항
- Node.js (v14 이상)
- npm 또는 yarn

### 설치
```bash
# 저장소 클론
git clone https://github.com/your-username/booktrack-app.git
cd booktrack-app

# 의존성 설치
npm install

# JSON Server 글로벌 설치 (API 서버용)
npm install -g json-server
```

### 실행
```bash
# API 서버 실행 (포트 3001)
json-server --watch db.json --port 3001

# 새 터미널에서 React 앱 실행 (포트 3000)
npm start
```

애플리케이션이 http://localhost:3000에서 실행됩니다.

## 📁 프로젝트 구조

```
src/
├── App.js                 # 메인 애플리케이션 컴포넌트
├── App.css               # 전역 스타일시트
├── components/
│   ├── Header.js         # 헤더 컴포넌트
│   ├── SearchBar.js      # 검색 바 컴포넌트
│   ├── BookList.js       # 책 목록 컨테이너
│   ├── BookCard.js       # 개별 책 카드
│   ├── AddBookForm.js    # 책 추가 모달 폼
│   └── ProgressBar.js    # 진행률 표시 바
└── data/
    └── constants.js      # 상수 정의 (책 상태 등)
```

## 🎯 주요 컴포넌트

### App.js
- 애플리케이션의 중심 컴포넌트
- 전역 상태 관리 (books, searchTerm, isFormVisible)
- API 호출 로직 (GET, POST, PATCH)
- 자식 컴포넌트 간 데이터 및 이벤트 핸들러 전달

### BookCard.js
- 개별 책 정보 표시
- 상태 변경 드롭다운
- 읽기 진행률 표시

### AddBookForm.js
- 모달 기반 책 추가 폼
- 폼 검증 및 제출 처리
- 제어된 컴포넌트 패턴 사용

## 🔄 API 엔드포인트

- `GET /books` - 모든 책 목록 조회
- `POST /books` - 새 책 추가
- `PATCH /books/:id` - 책 정보 수정 (상태 변경)

## 🎨 스타일링

- **카드 기반 레이아웃**: 각 책을 카드 형태로 표시
- **그리드 시스템**: 반응형 그리드로 책 목록 배치
- **색상 팔레트**: 모던하고 깔끔한 색상 조합
- **애니메이션**: 부드러운 호버 효과 및 전환

## 🧪 개발 과정에서 학습한 주요 개념

- **React Hooks**: useState, useEffect를 활용한 상태 관리
- **컴포넌트 설계**: 재사용 가능하고 단일 책임을 갖는 컴포넌트
- **상태 끌어올리기**: 여러 컴포넌트가 공유하는 상태의 관리
- **비동기 처리**: async/await를 사용한 API 호출
- **폼 처리**: 제어된 컴포넌트를 통한 사용자 입력 관리
- **PropTypes**: 컴포넌트 props의 타입 검증

## 📈 향후 개선 계획

- [ ] 사용자 인증 시스템 추가
- [ ] 책 리뷰 및 평점 기능
- [ ] 읽기 목표 설정 및 통계
- [ ] 책 카테고리 및 태그 시스템
- [ ] 다크 테마 지원
- [ ] 오프라인 지원 (PWA)

## 🤝 기여하기

1. 프로젝트 포크
2. 기능 브랜치 생성 (`git checkout -b feature/새기능`)
3. 변경사항 커밋 (`git commit -am '새기능 추가'`)
4. 브랜치 푸시 (`git push origin feature/새기능`)
5. Pull Request 생성

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 있습니다.

---

📚 Happy Reading! 📚
