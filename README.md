# FC GROWTH — 유소년 축구교실 공식 홈페이지

네이버 플레이스 등 외부 채널에서 유입되는 잠재 학부모를 위한 모바일 우선 반응형 원페이지 사이트입니다.
운영 시스템(Football Center)과 별개로 동작하는 정적 사이트이며, GitHub Pages로 배포됩니다.

**배포 주소** — https://joodh010627-cmd.github.io/FC-Growth/

## 특징

- **모바일 퍼스트 반응형** — 375px 기준으로 설계하고 md/lg 브레이크포인트에서 데스크톱 레이아웃으로 확장
- **메인 컬러 `#006039`** — 딥 그린 · 페이퍼 화이트 · 뮤티드 골드의 3색 팔레트
- **인터랙션** — 스크롤 리빌, 히어로 패럴랙스, 숫자 카운트업, 프로그램/FAQ 아코디언, 요일별 시간표 탭, 시설 스냅 캐러셀, 풀스크린 모바일 메뉴
- **이미지 에셋 없음** — 크레스트·축구공·피치 라인 모두 인라인 SVG로 그려 외부 이미지 의존성과 로딩 지연이 없습니다

## 광고 · 파트너 노출

홈페이지 구축의 대가로 두 가지 노출 슬롯이 상시 포함됩니다.

| 슬롯 | 위치 | 파일 |
| --- | --- | --- |
| 인라인 광고 배너 | 히어로 바로 아래 | `src/components/sections/AdBanner.tsx` (`AdInline`) |
| 대형 광고 배너 (신입학 기념 축구용품 할인) | 프로그램 섹션 다음 | `src/components/sections/AdBanner.tsx` (`AdFeature`) |
| Archive+ 버튼 | 헤더 · 모바일 메뉴 · 하단 CTA 바 · 푸터 | `src/components/layout/ArchivePanel.tsx` |
| Archive+ 섹션 | 본문 중단 다크 밴드 | `src/components/sections/ArchiveSection.tsx` |

두 광고 배너 모두 `AD` 라벨을 노출해 센터 콘텐츠와 시각적으로 구분됩니다.
광고 링크(`SPONSOR_URL`)는 현재 `#ad` 플레이스홀더이므로, 광고주 랜딩 URL이 정해지면
`src/components/sections/AdBanner.tsx` 상단 상수만 교체하면 됩니다.

## 콘텐츠 수정

문구·시간표·코치진·FAQ 등 운영자가 바꿀 만한 값은 전부 `src/data/site.ts` 한 곳에 모여 있습니다.
전화번호, 주소, 카카오 채널, 인스타그램, 네이버 플레이스 링크는 현재 플레이스홀더이므로 실제 값으로 교체가 필요합니다.

```ts
export const SITE = {
  phone: '010-0000-0000',        // ← 실제 번호
  kakao: 'https://pf.kakao.com/', // ← 채널 URL
  naverPlace: 'https://map.naver.com/',
  address: '경기도 성남시 분당구 ...',
};
```

## 예약·문의 폼

GitHub Pages는 정적 호스팅이라 서버가 없습니다. 폼은 입력값을 상담 신청 텍스트로 조립한 뒤
**전화 걸기 / 카카오톡으로 보내기 / 복사하기** 로 연결합니다. 입력값은 전송 전까지 브라우저 밖으로 나가지 않습니다.
추후 실제 접수 백엔드가 필요하면 `src/components/sections/Contact.tsx`의 `onSubmit`만 교체하면 됩니다.

## 개발

```bash
npm install
npm run dev        # http://localhost:5173/FC-Growth/
npm run typecheck
npm run build
npm run deploy     # dist → gh-pages 브랜치
```

## 기술 스택

React 18 · TypeScript · Vite 5 · Tailwind CSS 3 · gh-pages
