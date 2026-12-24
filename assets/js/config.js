/*!
 * 데스크 AI 랩 — 중앙 설정 파일
 * ------------------------------------------------------------
 * 1) 제품 목록·문구·가격·카테고리: 아래 products 배열만 고치면
 *    카드, 필터, 정렬, 비교표가 모두 자동으로 바뀝니다.
 * 2) 수익화(제휴 링크): 각 제품의 coupangUrl / aliUrl / officialUrl
 *    세 줄만 실제 링크로 바꾸면 사이트 전체에 바로 반영됩니다.
 *    (교체 방법은 README.md 참고)
 *
 * 가격·사양 기준일: 2026-12-24, 제조사 공식몰·국내 판매처 공개 정보.
 * 실제 사용 후기가 아니며, 가격은 변동될 수 있습니다.
 */
window.DESK_AI_LAB = {
  site: {
    name: "데스크 AI 랩",
    tagline: "책상 위를 바꾸는 작은 AI 기기들 · 솔직 비교와 구매 링크",
    updated: "2026-12-24",
    repoUrl: "https://github.com/leehee-dotcom/ai-desk-lab",
    disclosure:
      "이 페이지의 구매 링크는 향후 제휴 링크로 연결될 수 있으며, 구매 시 소정의 수수료를 받을 수 있습니다. 가격은 변동될 수 있어 판매 페이지에서 최종 확인해 주세요."
  },

  categories: [
    { id: "all", label: "전체" },
    { id: "recorder", label: "AI 녹음기" },
    { id: "robot", label: "데스크 로봇" },
    { id: "decor", label: "데스크테리어" }
  ],

  products: [
    {
      id: "plaud-note-pro",
      name: "플라우드 노트 프로",
      nameEn: "Plaud Note Pro",
      category: "recorder",
      categoryLabel: "AI 녹음기",
      image: "assets/img/product-plaud.jpg",
      imageAlt: "Plaud Note Pro 카드형 AI 녹음기 실제 제품 사진",
      imageSource: "Plaud 공식 스토어",
      imageSourceUrl: "https://global.plaud.ai/products/plaud-note-pro",
      summary:
        "약 3mm 초슬림 카드형 AI 녹음기. 버튼 한 번으로 녹음을 시작하고, 맥세이프로 휴대폰 뒤에 붙여 다닐 수 있어요. 앱에서 화자 구분 전사와 AI 요약을 해 줍니다. 4개 빔포밍 마이크, 최대 30시간 녹음(절전 모드 50시간).",
      tags: ["약 3mm 카드형", "맥세이프 부착", "화자 구분·AI 요약", "112개 언어"],
      korean: "O · 112개 언어",
      koreanRank: 1,
      subscription: "월 300분 무료 · 초과 시 유료",
      subscriptionShort: "무료 300분/월 + 유료 플랜",
      noSubscription: false,
      price: "공식 25.9만 원대",
      priceNote: "정가 32.9만 원 · 해외 $179~",
      priceRankKrw: 259000,
      forWho: "회의·강의·통화를 자주 기록하고, 정리까지 자동으로 맡기고 싶은 분",
      recommendRank: 1,
      keywords: ["플라우드", "plaud", "녹음기", "회의", "요약", "카드형", "맥세이프"],
      officialLabel: "공식몰",
      coupangUrl:
        "https://www.coupang.com/np/search?q=%ED%94%8C%EB%9D%BC%EC%9A%B0%EB%93%9C%20%EB%85%B8%ED%8A%B8%20%ED%94%84%EB%A1%9C%20AI%20%EB%85%B9%EC%9D%8C%EA%B8%B0",
      aliUrl: "https://ko.aliexpress.com/wholesale?SearchText=Plaud%20Note%20Pro",
      officialUrl:
        "https://plaud.kr/product/%ED%94%8C%EB%9D%BC%EC%9A%B0%EB%93%9C-%EB%85%B8%ED%8A%B8-pro-64gb/91/"
    },
    {
      id: "soundcore-work",
      name: "사운드코어 워크",
      nameEn: "Anker Soundcore Work",
      category: "recorder",
      categoryLabel: "AI 녹음기",
      image: "assets/img/product-soundcore.jpg",
      imageAlt: "Anker 사운드코어 워크 웨어러블 AI 녹음기 실제 제품 사진",
      imageSource: "앤커코리아 공식몰",
      imageSourceUrl: "https://ankerkorea.co.kr/product/%EC%95%A4%EC%BB%A4-%EC%82%AC%EC%9A%B4%EB%93%9C%EC%BD%94%EC%96%B4-%EC%9B%8C%ED%81%AC-AI-%EB%85%B9%EC%9D%8C%EA%B8%B0-D3200/44/category/66/display/1/",
      summary:
        "손바닥보다 작은 웨어러블 회의용 AI 녹음기. 본체 약 10g, 64GB 저장, USB-C 충전, MFi 인증. 버튼 한 번으로 녹음하고 앱에서 전사·요약을 처리합니다.",
      tags: ["약 10g 웨어러블", "64GB", "MFi 인증", "150개+ 언어"],
      korean: "O · 150개+ 언어",
      koreanRank: 1,
      subscription: "월 300분 무료 · 업그레이드 옵션",
      subscriptionShort: "무료 300분/월 + 업그레이드",
      noSubscription: false,
      price: "20만 원대",
      priceNote: "앤커코리아 정가 24만 9,900원 · 할인 시 17만 9,900원",
      priceRankKrw: 209900,
      forWho: "몸에 붙이고 다니며 회의·통화를 가볍게 남기고 싶은 분",
      recommendRank: 2,
      keywords: ["앤커", "anker", "사운드코어", "soundcore", "워크", "녹음기", "웨어러블", "회의"],
      officialLabel: "공식몰",
      coupangUrl:
        "https://www.coupang.com/np/search?q=%EC%95%A4%EC%BB%A4%20%EC%82%AC%EC%9A%B4%EB%93%9C%EC%BD%94%EC%96%B4%20%EC%9B%8C%ED%81%AC%20AI%20%EB%85%B9%EC%9D%8C%EA%B8%B0",
      aliUrl: "https://ko.aliexpress.com/wholesale?SearchText=Anker%20soundcore%20Work",
      officialUrl:
        "https://ankerkorea.co.kr/product/%EC%95%A4%EC%BB%A4-%EC%82%AC%EC%9A%B4%EB%93%9C%EC%BD%94%EC%96%B4-%EC%9B%8C%ED%81%AC-AI-%EB%85%B9%EC%9D%8C%EA%B8%B0-D3200/44/category/66/display/1/"
    },
    {
      id: "eilik",
      name: "에일릭",
      nameEn: "Eilik",
      category: "robot",
      categoryLabel: "데스크 로봇",
      image: "assets/img/product-eilik.jpg",
      imageAlt: "에일릭(Eilik) 데스크 로봇 실제 제품 사진",
      imageSource: "에너자이즈랩 코리아 공식몰",
      imageSourceUrl: "https://kr.energizelab.com/products/eilik",
      summary:
        "만지면 표정과 팔 동작으로 반응하는 반려 데스크 로봇. 타이머·게임·춤추기 같은 기능이 있고, 국내 정식 판매처가 있어요. 음성 대화는 없습니다.",
      tags: ["터치 센서 반응", "표정·모션", "국내 정식 판매", "구독 없음"],
      korean: "음성 없음 (표정·동작 반응)",
      koreanRank: 3,
      subscription: "없음",
      subscriptionShort: "구독 없음",
      noSubscription: true,
      price: "국내 공식 22.9만 원",
      priceNote: "에너자이즈랩 코리아 판매가",
      priceRankKrw: 229000,
      forWho: "말은 안 해도 되고, 만지면 반응하는 책상 위 반려가 필요한 분",
      recommendRank: 3,
      keywords: ["에일릭", "eilik", "로봇", "데스크", "반려", "터치", "에너자이즈랩"],
      officialLabel: "공식몰",
      coupangUrl:
        "https://www.coupang.com/np/search?q=%EC%97%90%EC%9D%BC%EB%A6%AD%20%EB%8D%B0%EC%8A%A4%ED%81%AC%20%EB%A1%9C%EB%B4%87",
      aliUrl: "https://ko.aliexpress.com/wholesale?SearchText=Eilik%20robot",
      officialUrl: "https://kr.energizelab.com/products/eilik"
    },
    {
      id: "emo",
      name: "에모",
      nameEn: "EMO",
      category: "robot",
      categoryLabel: "데스크 로봇",
      image: "assets/img/product-emo.jpg",
      imageAlt: "EMO(AI 데스크 펫 로봇) 실제 제품 사진",
      imageSource: "LivingAI 공식 스토어",
      imageSourceUrl: "https://living.ai/product/emo/",
      summary:
        "책상 위를 두 발로 걸어 다니는 AI 펫 로봇. ‘Hey EMO’로 날씨·알람·사진을 시키고, 펌웨어 3.0.0(2025년 10월)부터 한국어 음성을 지원합니다. 기본형은 스케이트보드 충전대, GO HOME은 스스로 돌아와 충전해요.",
      tags: ["두 발 보행", "한국어 음성", "얼굴 인식", "구독 없음"],
      korean: "O · 한국어 음성 (펌웨어 3.0+)",
      koreanRank: 1,
      subscription: "없음",
      subscriptionShort: "구독 없음",
      noSubscription: true,
      price: "직구 $279~",
      priceNote: "세금·배송 포함 시 국내 도착 약 48만 원대",
      priceRankKrw: 375000,
      forWho: "한국어로 말 걸고, 책상 위를 돌아다니는 AI 펫을 원하는 분",
      recommendRank: 4,
      keywords: ["에모", "emo", "리빙ai", "livingai", "로봇", "펫", "한국어", "직구"],
      officialLabel: "공식몰",
      coupangUrl: "https://www.coupang.com/np/search?q=EMO%20%EB%A1%9C%EB%B4%87%20LivingAI",
      aliUrl: "https://ko.aliexpress.com/wholesale?SearchText=EMO%20robot%20LivingAI",
      officialUrl: "https://living.ai/emo/"
    },
    {
      id: "looi",
      name: "루이",
      nameEn: "LOOI",
      category: "robot",
      categoryLabel: "데스크 로봇",
      image: "assets/img/product-looi.jpg",
      imageAlt: "LOOI 스마트폰 도킹 AI 데스크 로봇 실제 제품 사진",
      imageSource: "LOOI 공식 스토어",
      imageSourceUrl: "https://looirobot.com/products/looi-robot",
      summary:
        "내 스마트폰을 얼굴로 도킹해 쓰는 AI 데스크 로봇. 카메라로 얼굴·제스처를 인식하고 대화 맥락을 기억합니다. 무료 AI 대화는 하루 약 20분이며, 한국어보다 영어 중심이에요.",
      tags: ["스마트폰 도킹", "카메라 비전", "10W 무선충전", "구독 없음"],
      korean: "X · 영어 중심",
      koreanRank: 4,
      subscription: "없음 (무료 AI 대화 하루 약 20분)",
      subscriptionShort: "구독 없음 · 무료 대화 제한",
      noSubscription: true,
      price: "직구 $179~",
      priceNote: "국내 판매처 약 27만 원대",
      priceRankKrw: 240000,
      forWho: "안 쓰는 스마트폰을 로봇 얼굴로 살리고 싶은 분 (영어 대화 OK)",
      recommendRank: 5,
      keywords: ["루이", "looi", "로봇", "스마트폰", "도킹", "아이폰", "안드로이드", "직구"],
      officialLabel: "공식몰",
      coupangUrl: "https://www.coupang.com/np/search?q=LOOI%20%EB%A1%9C%EB%B4%87",
      aliUrl: "https://ko.aliexpress.com/wholesale?SearchText=LOOI%20robot",
      officialUrl: "https://looirobot.com/products/looi-robot"
    },
    {
      id: "divoom-ditoo-pro",
      name: "디붐 디투 프로",
      nameEn: "Divoom Ditoo Pro",
      category: "decor",
      categoryLabel: "데스크테리어",
      image: "assets/img/product-divoom.jpg",
      imageAlt: "디붐 디투 프로 픽셀아트 스피커 실제 제품 사진",
      imageSource: "Divoom 공식 스토어",
      imageSourceUrl: "https://divoom.com/products/divoom-pro",
      summary:
        "16×16 픽셀 디스플레이에 레트로 미니 컴퓨터 키보드·조이스틱을 단 블루투스 스피커. 시계·알람·메모·픽셀아트·미니게임을 앱으로 다룹니다. 15W 출력, USB-C 충전.",
      tags: ["16×16 픽셀", "15W 스피커", "알람·시계", "앱 픽셀아트"],
      korean: "앱 지원",
      koreanRank: 2,
      subscription: "없음",
      subscriptionShort: "구독 없음",
      noSubscription: true,
      price: "10만 원대",
      priceNote: "국내 최저 9만 9,000원~ · 공식몰 $96.99",
      priceRankKrw: 99000,
      forWho: "책상 분위기용 픽셀아트 스피커·시계를 찾는 분",
      recommendRank: 6,
      keywords: ["디붐", "divoom", "디투", "ditoo", "스피커", "픽셀", "레트로", "시계", "알람", "데스크테리어"],
      officialLabel: "공식몰",
      coupangUrl:
        "https://www.coupang.com/np/search?q=%EB%94%94%EB%B6%90%20%EB%94%94%ED%88%AC%20%ED%94%84%EB%A1%9C",
      aliUrl: "https://ko.aliexpress.com/wholesale?SearchText=Divoom%20Ditoo%20Pro",
      officialUrl: "https://divoom.com/products/divoom-pro"
    }
  ]
};
