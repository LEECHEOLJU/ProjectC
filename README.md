# 🍽️ 점심 메뉴 추천 게임

회사 부서에서 점심 메뉴를 재미있게 선정할 수 있는 웹 기반 게임입니다!

## ✨ 주요 기능

### 🎮 게임 모드
- **룰렛 모드**: 화려한 룰렛을 돌려 메뉴를 선택
- **슬롯머신 모드**: 3개의 릴이 순차적으로 멈추는 긴장감
- **카드 플립 모드**: 카드를 하나씩 뒤집으며 선택

### 📋 메뉴 관리
- **60개 이상의 한국 직장인 점심 메뉴** 예시 제공
  - 한식 (김치찌개, 된장찌개, 비빔밥, 삼겹살 등)
  - 중식 (짜장면, 짬뽕, 탕수육 등)
  - 일식 (초밥, 돈까스, 라멘 등)
  - 양식 (파스타, 피자, 스테이크 등)
  - 분식 & 아시안 메뉴
- **직접 메뉴 추가** 가능
- **카테고리별 필터링**으로 쉬운 선택
- 최소 2개부터 최대 50개까지 메뉴 등록

### 👥 참여 설정
- 2명부터 20명까지 참여 인원 설정
- 인원에 맞는 게임 진행

### 🎨 사용자 경험
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모두 지원
- **부드러운 애니메이션**: Tailwind CSS 기반의 세련된 UI
- **사운드 이펙트**: 게임 진행 중 사운드 피드백
- **축하 효과**: 결과 발표 시 컨페티 애니메이션

### 📊 통계 & 히스토리
- 게임 결과 자동 저장 (LocalStorage)
- 총 게임 수, 선택된 메뉴 종류 통계
- 최다 선택 메뉴 분석
- 메뉴별 선택 빈도 차트
- 게임 기록 상세 보기
- 히스토리 전체 삭제 기능

### 🚀 편의 기능
- **빠른 시작**: 랜덤 메뉴로 즉시 게임 시작
- **같은 메뉴로 다시 뽑기**: 결과가 마음에 안들 때
- **사운드 토글**: 소리 끄기/켜기

## 🛠️ 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: CSS Animations & Transitions
- **Storage**: LocalStorage API
- **Audio**: Web Audio API

## 📦 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

개발 서버는 [http://localhost:3000](http://localhost:3000)에서 실행됩니다.

## 🌐 Vercel 배포

이 프로젝트는 Vercel에 최적화되어 있습니다.

### 배포 방법

1. **GitHub에 푸시**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Vercel 연결**
   - [Vercel](https://vercel.com)에 로그인
   - "New Project" 클릭
   - GitHub 리포지토리 선택
   - 자동으로 Next.js 프로젝트 감지 및 배포

3. **자동 배포**
   - main 브랜치에 푸시할 때마다 자동 배포
   - Preview 배포: PR 생성 시 자동으로 미리보기 배포

### 환경 변수 (필요 시)
현재는 환경 변수가 필요하지 않지만, 향후 추가 기능을 위해 Vercel 대시보드에서 설정 가능합니다.

## 📁 프로젝트 구조

```
lunch-menu-game/
├── app/
│   ├── globals.css         # 글로벌 스타일
│   ├── layout.tsx          # 루트 레이아웃
│   └── page.tsx            # 메인 페이지 (게임 로직)
├── components/
│   ├── Setup.tsx           # 게임 설정 화면
│   ├── Roulette.tsx        # 룰렛 애니메이션
│   ├── SlotMachine.tsx     # 슬롯머신 애니메이션
│   ├── CardFlip.tsx        # 카드 플립 애니메이션
│   ├── Result.tsx          # 결과 화면
│   └── History.tsx         # 히스토리 & 통계
├── lib/
│   ├── types.ts            # TypeScript 타입 정의
│   ├── constants.ts        # 상수 및 메뉴 데이터
│   └── utils.ts            # 유틸리티 함수
└── public/                 # 정적 파일
```

## 🎯 사용 방법

1. **메뉴 선택**
   - "예시 메뉴 보기"를 클릭하여 60개 이상의 메뉴 확인
   - 카테고리별로 필터링하여 원하는 메뉴 선택
   - 또는 "메뉴 직접 추가"로 커스텀 메뉴 입력

2. **참여 인원 설정**
   - 슬라이더를 이용해 2~20명 중 선택

3. **게임 시작**
   - "게임 시작" 버튼 클릭
   - 또는 "랜덤 메뉴로 빠른 시작"으로 즉시 시작

4. **결과 확인**
   - 애니메이션이 끝나면 선택된 메뉴 확인
   - "같은 메뉴로 다시 뽑기" 또는 "새로운 게임 시작"

5. **기록 보기**
   - 우측 상단 "게임 기록" 버튼으로 통계 확인

## 🎨 커스터마이징

### 메뉴 추가/수정
`lib/constants.ts` 파일에서 `KOREAN_LUNCH_MENUS` 배열을 수정하여 메뉴를 추가하거나 변경할 수 있습니다.

```typescript
export const KOREAN_LUNCH_MENUS: MenuItem[] = [
  { id: '1', name: '새로운메뉴', category: '한식', emoji: '🍜' },
  // ...
];
```

### 애니메이션 시간 조정
`lib/constants.ts`의 `ANIMATION_DURATION`에서 애니메이션 시간을 조정할 수 있습니다.

### 색상 및 스타일
`tailwind.config.ts`와 `app/globals.css`에서 색상과 애니메이션을 커스터마이징할 수 있습니다.

## 🔧 개발 팁

- **타입 안정성**: TypeScript로 작성되어 타입 체크 제공
- **상태 관리**: React Hooks 사용 (useState, useEffect)
- **로컬 스토리지**: 브라우저 새로고침 후에도 히스토리 유지
- **반응형**: Tailwind의 `md:`, `lg:` 등을 활용한 반응형 디자인

## 📝 라이선스

MIT License - 자유롭게 사용, 수정, 배포 가능합니다.

## 🤝 기여

이슈와 PR은 언제나 환영합니다!

## 🎉 즐기세요!

맛있는 점심 되세요! 🍽️
