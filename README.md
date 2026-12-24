# 데스크 AI 랩

> 책상 위를 바꾸는 작은 AI 기기들 · 솔직 비교와 구매 링크

책상 위 AI 가젯과 데스크테리어를 카드형으로 비교해 보는 한국어 큐레이션 블로그입니다.
정적 HTML/CSS/JS로만 만들어졌고, 빌드 도구 없이 GitHub Pages에서 바로 돌아갑니다.

- **라이브 사이트**: <https://leehee-dotcom.github.io/ai-desk-lab/>
- **저장소**: <https://github.com/leehee-dotcom/ai-desk-lab>

---

## 수록 제품 (2026년 12월 기준)

| 제품 | 카테고리 | 한국어 지원 | 구독료 | 참고가 |
| --- | --- | --- | --- | --- |
| 플라우드 노트 프로 (Plaud Note Pro) | AI 녹음기 | O · 112개 언어 | 월 300분 무료 · 초과 시 유료 | 공식 25.9만 원대 |
| 사운드코어 워크 (Anker Soundcore Work) | AI 녹음기 | O · 150개+ 언어 | 월 300분 무료 · 업그레이드 옵션 | 20만 원대 |
| 에일릭 (Eilik) | 데스크 로봇 | 음성 없음 (표정·동작 반응) | 없음 | 국내 공식 22.9만 원 |
| 에모 (EMO) | 데스크 로봇 | O · 한국어 음성 (펌웨어 3.0+) | 없음 | 직구 $279~ |
| 루이 (LOOI) | 데스크 로봇 | X · 영어 중심 | 없음 (무료 AI 대화 하루 약 20분) | 직구 $179~ |
| 디붐 디투 프로 (Divoom Ditoo Pro) | 데스크테리어 | 앱 지원 | 없음 | 10만 원대 |

가격·사양은 제조사 공식몰과 국내 판매처의 공개 정보를 정리한 **참고가**입니다.
직접 사용해 본 후기가 아니며, 가격은 할인·환율에 따라 달라질 수 있습니다.
제품 사진은 각 제조사 공식 스토어·브랜드 페이지에서 제공하는 실제 제품 이미지를 내려받아 16:10으로 정리해 저장소에 포함했습니다(핫링크 아님). 출처는 카드 하단과 사이트 푸터에 표기합니다.

| 제품 | 이미지 출처 |
| --- | --- |
| Plaud Note Pro | Plaud 공식 스토어 (global.plaud.ai) |
| Anker 사운드코어 워크 | 앤커코리아 공식몰 (ankerkorea.co.kr) |
| 에일릭 (Eilik) | 에너자이즈랩 코리아 공식몰 (kr.energizelab.com) |
| EMO | LivingAI 공식 스토어 (living.ai) |
| LOOI | LOOI 공식 스토어 (looirobot.com) |
| Divoom Ditoo Pro | Divoom 공식 스토어 (divoom.com) |

---

## 폴더 구조

```
ai-desk-lab/
├── index.html                 # 페이지 뼈대 (헤더·필터 UI·비교표 영역)
├── .nojekyll                  # GitHub Pages에서 Jekyll 처리 생략
├── README.md
└── assets/
    ├── css/style.css          # 라이트/다크 모드, 반응형 그리드, 카드·표 스타일
    ├── js/config.js           # ★ 제품 정보·가격·제휴 링크를 모아 둔 중앙 설정 파일
    ├── js/app.js              # 카드 렌더링·필터·정렬·검색·비교표 그리기
    └── img/
        ├── logo.svg
        ├── product-plaud.jpg
        ├── product-soundcore.jpg
        ├── product-eilik.jpg
        ├── product-emo.jpg
        ├── product-looi.jpg
        └── product-divoom.jpg
```

---

## 로컬에서 확인하기

`index.html`을 브라우저로 열거나, 간단한 정적 서버를 띄우면 됩니다.

```bash
cd ai-desk-lab
python3 -m http.server 8000
# http://localhost:8000
```

---

## 제품 정보·가격 바꾸기

모든 제품 데이터는 **`assets/js/config.js`** 한 파일에 있습니다.
`products` 배열에서 해당 제품을 찾아 아래 필드를 고치면 카드·필터·정렬·비교표에 한 번에 반영됩니다.

| 필드 | 설명 |
| --- | --- |
| `name` / `nameEn` | 한국어 이름 / 영문 이름 |
| `image`, `imageAlt` | 카드 이미지 경로 / 대체 텍스트 |
| `imageSource`, `imageSourceUrl` | 이미지 출처 표기 / 출처 링크 |
| `category` | `recorder`(AI 녹음기) · `robot`(데스크 로봇) · `decor`(데스크테리어) |
| `summary`, `tags` | 카드에 보이는 소개 문장과 특징 태그 |
| `korean`, `koreanRank` | 한국어 지원 표시 문구 / 정렬용 순위(1=좋음) |
| `subscription`, `subscriptionShort`, `noSubscription` | 구독료 문구 / 비교표 요약 / `true`면 ‘구독료 없음만 보기’에 포함 |
| `price`, `priceNote`, `priceRankKrw` | 참고가 문구 / 보조 설명 / ‘가격 낮은순’ 정렬용 숫자(원) |
| `forWho` | ‘이런 분께 추천’ 문장 |
| `coupangUrl`, `aliUrl`, `officialUrl` | **구매 버튼 링크 (아래 교체 방법 참고)** |

상단 제휴 고지 문구는 `config.js`의 `site.disclosure`, 기준일은 `site.updated`에서 바꿉니다.

---

## 제휴 링크 교체 방법 (수익화)

현재는 쿠팡 파트너스·알리 어필리에이트 승인 전이라, 각 제품의 **검색 결과 링크**로 연결되어 있습니다.

- 쿠팡: `https://www.coupang.com/np/search?q=검색어`
- 알리: `https://ko.aliexpress.com/wholesale?SearchText=검색어`

제휴 링크가 생기면 **`assets/js/config.js`에서 각 제품의 `coupangUrl` / `aliUrl` 값만 실제 링크로 바꾸면 끝**입니다.
HTML·CSS는 건드릴 필요가 없습니다.

예시:

```js
// 변경 전 (검색 링크)
coupangUrl:
  "https://www.coupang.com/np/search?q=%ED%94%8C%EB%9D%BC%EC%9A%B0%EB%93%9C%20%EB%85%B8%ED%8A%B8%20%ED%94%84%EB%A1%9C%20AI%20%EB%85%B9%EC%9D%8C%EA%B8%B0",
aliUrl: "https://ko.aliexpress.com/wholesale?SearchText=Plaud%20Note%20Pro",

// 변경 후 (쿠팡 파트너스 단축 링크 예시)
coupangUrl: "https://link.coupang.com/a/xxxxxxxx",
// 변경 후 (알리 어필리에이트 링크 예시)
aliUrl: "https://s.click.aliexpress.com/e/_xxxxxxxx",
```

- 구매 버튼에는 이미 `rel="noopener sponsored nofollow"`, `target="_blank"`가 붙어 있어 링크만 갈아 끼우면 됩니다.
- 버튼별 문구(예: ‘쿠팡’ → ‘쿠팡 최저가’)를 바꾸고 싶으면 `assets/js/app.js`의 `cardHTML` 안 버튼 라벨만 수정하면 됩니다.
- 제휴 링크로 교체한 뒤에는 상단 고지 문구(`site.disclosure`)를 실제 운영에 맞게 다듬어 주세요.
- 쿠팡 파트너스는 활동 시 일정 수수료를 받는다는 고지가 필요하므로, 고지 문구는 지우지 않는 것을 권장합니다.

### 새 제품 추가하기

`products` 배열 끝에 기존 항목을 복사해 하나 더 넣고, `id`·이미지 경로·문구·링크를 바꾸면 카드와 비교표에 자동으로 추가됩니다.
제품 사진은 `assets/img/`에 1600×1000(16:10) JPG로 넣으면 카드에 맞게 표시됩니다. `imageSource`·`imageSourceUrl` 필드에 이미지 출처를 적으면 카드 하단에 출처 표기가 붙습니다.

---

## 기능 요약

- 카테고리 칩: **전체 / AI 녹음기 / 데스크 로봇 / 데스크테리어** (현재 조건에 맞는 개수 표시)
- 토글: **구독료 없음만 보기**
- 검색: 제품명·특징·키워드 즉시 검색
- 정렬: **추천순 / 가격 낮은순 / 한국어 지원 우선**
- 하단 **한눈에 비교표**: 카테고리 · 한국어 지원 · 구독료 · 참고가 · 이런 분께 추천 (모바일 가로 스크롤, 첫 열 고정)
- 다크/라이트 모드 자동(`prefers-color-scheme`), Pretendard 우선 폰트(로드 실패 시 시스템 한글 폰트로 대체)
- 모바일 390px~데스크톱까지 1·2·3열 반응형 그리드
- 접근성: 키보드 포커스 링, 스킵 링크, `aria-pressed`, 스크린리더용 표 설명, 움직임 최소화 설정 존중

---

## 배포 (GitHub Pages)

- 브랜치: `main` / 경로: `/` (루트) — `.nojekyll` 포함
- `main`에 푸시하면 <https://leehee-dotcom.github.io/ai-desk-lab/> 에 자동 반영됩니다.

```bash
git add .
git commit -m "Update products"
git push origin main
```
