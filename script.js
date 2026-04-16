const PLACE_INFO = {
  "anmok-coffee-street": {
    category: "Food Service",
    title: "안목해변 커피거리",
    summary: "바다를 바라보며 여유롭게 커피 한 잔을 즐기기 좋은 강릉의 대표 카페 거리입니다.",
    detail: "해변 산책과 카페 방문을 자연스럽게 이어가기 좋아 강릉다운 감성을 가장 편하게 느끼기 좋은 지역입니다.",
    point: "바다 전망과 카페거리 분위기를 함께 즐기기 좋은 대표 지역"
  },
  "jungang-market-food-street": {
    category: "Food Service",
    title: "강릉중앙시장 먹거리거리",
    summary: "다양한 강릉 먹거리를 한자리에서 맛볼 수 있는 활기찬 시장 거리입니다.",
    detail: "짧게 둘러봐도 강릉다운 시장 분위기와 간식, 로컬 음식의 흐름을 한 번에 느끼기 좋은 지역입니다.",
    point: "먹거리 탐방과 로컬 시장 분위기를 한 번에 느끼기 좋은 곳"
  },
  "market-street-food": {
    category: "Popular Restaurants",
    title: "시장 먹거리",
    summary: "강릉중앙시장에서 다양한 먹거리를 가볍게 둘러보고 바로 즐기기 좋은 구역입니다.",
    detail: "시장 특유의 활기와 즉석 먹거리의 재미가 함께 있어 처음 방문해도 분위기를 쉽게 즐길 수 있습니다.",
    point: "시장 분위기 속에서 강릉 먹거리를 한 번에 만나기 좋은 곳"
  },
  "market-local-food": {
    category: "Popular Restaurants",
    title: "로컬 음식",
    summary: "강릉다운 맛을 찾고 싶다면 중앙시장 주변의 친근한 로컬 음식부터 살펴보기 좋습니다.",
    detail: "관광지 느낌보다 일상적인 강릉의 맛을 편안하게 접할 수 있어 로컬 분위기를 느끼기 좋은 선택입니다.",
    point: "지역 사람들이 즐기는 편안한 강릉 맛을 느끼기 좋은 구역"
  },
  "market-snacks": {
    category: "Popular Restaurants",
    title: "간단한 간식",
    summary: "가볍게 들고 먹기 좋은 간식이 많아 짧게 들러도 만족스럽게 둘러보기 좋습니다.",
    detail: "시장 안을 걸으며 하나씩 맛보기 좋은 간식이 모여 있어 이동 중 잠깐 들르기에도 잘 어울립니다.",
    point: "이동하면서 부담 없이 즐기기 좋은 시장 간식이 많은 곳"
  },
  "anmok-ocean-view": {
    category: "Popular Cafes",
    title: "바다를 보며 쉬기 좋은 곳",
    summary: "창가나 테라스에서 바다를 바라보며 커피를 즐기기 좋은 분위기가 안목해변의 매력입니다.",
    detail: "눈앞에 펼쳐지는 바다 풍경 덕분에 짧은 휴식만으로도 강릉 여행의 분위기를 충분히 느낄 수 있습니다.",
    point: "바다 전망과 여유로운 카페 시간을 함께 즐기기 좋은 곳"
  },
  "anmok-walk-cafe": {
    category: "Popular Cafes",
    title: "산책과 함께 즐기기 좋은 코스",
    summary: "해변을 따라 가볍게 걷고 카페에서 쉬는 흐름이 자연스럽게 이어지는 거리입니다.",
    detail: "걸음이 무겁지 않은 동선이라 누구와 함께 와도 편하게 둘러보기 좋고, 강릉의 여유를 느끼기 좋습니다.",
    point: "해변 산책과 카페 방문을 자연스럽게 이어가기 좋은 코스"
  },
  "anmok-street-mood": {
    category: "Popular Cafes",
    title: "강릉다운 감성이 느껴지는 거리",
    summary: "바다 가까이에 카페가 이어져 있어 강릉 특유의 여유롭고 감성적인 분위기를 느끼기 좋습니다.",
    detail: "카페 이름을 하나씩 몰라도 거리 전체의 분위기만으로도 충분히 만족감을 주는 강릉 대표 공간입니다.",
    point: "강릉다운 카페거리 분위기를 가장 진하게 느끼기 좋은 지역"
  },
  "gyeongpodae": {
    category: "Popular Attractions",
    title: "경포대",
    summary: "강릉을 대표하는 명소로, 시원한 풍경과 함께 여행 분위기를 느끼기 좋은 장소입니다.",
    detail: "처음 강릉을 찾는 사람도 부담 없이 들르기 좋고, 대표 명소다운 상징적인 분위기를 느낄 수 있습니다.",
    point: "강릉 대표 명소로 가장 먼저 떠올리기 좋은 장소"
  },
  "gyeongpo-beach": {
    category: "Popular Attractions",
    title: "경포해변",
    summary: "넓은 해변과 시원한 바다 풍경이 어우러져 가볍게 걷고 쉬기 좋은 강릉 대표 해변입니다.",
    detail: "복잡하게 계획하지 않아도 바다를 보고 걷는 것만으로 충분히 만족스러운 시간을 보낼 수 있는 장소입니다.",
    point: "바다와 산책을 함께 즐기기 좋은 강릉 대표 해변"
  },
  "ojukheon": {
    category: "Popular Attractions",
    title: "오죽헌",
    summary: "강릉의 역사와 전통을 느낄 수 있는 문화 공간으로, 차분하게 둘러보기 좋은 명소입니다.",
    detail: "바다 중심 여행과는 또 다른 분위기로 강릉의 역사문화 매력을 느끼고 싶을 때 잘 어울리는 장소입니다.",
    point: "역사문화 체험과 전통 분위기를 함께 느끼기 좋은 곳"
  },
  "date-course-anmok": {
    category: "Date Course",
    title: "안목해변 산책 → 카페거리 방문",
    summary: "바다를 따라 걷고 카페거리에 들르며 강릉다운 분위기를 편하게 즐기기 좋은 코스입니다.",
    detail: "해변 산책과 감성적인 카페 시간을 자연스럽게 이어갈 수 있어 부담 없이 즐기기 좋은 대표 데이트 코스입니다.",
    point: "바다 전망과 카페거리 분위기를 함께 즐기기 좋은 코스"
  },
  "date-course-gyeongpo": {
    category: "Date Course",
    title: "경포대 → 경포해변 산책",
    summary: "경포대의 대표 풍경을 본 뒤 경포해변을 천천히 걸으며 여유를 느끼기 좋은 코스입니다.",
    detail: "대표 명소와 해변 산책을 한 번에 즐길 수 있어 처음 강릉을 찾는 여행자에게도 부담 없이 추천하기 좋은 코스입니다.",
    point: "대표 명소와 해변 산책을 한 번에 담기 좋은 코스"
  },
  "date-course-ojukheon": {
    category: "Date Course",
    title: "오죽헌 관람 → 주변 한옥 분위기 즐기기",
    summary: "오죽헌을 둘러본 뒤 주변의 단정한 한옥 분위기를 함께 느끼기 좋은 차분한 코스입니다.",
    detail: "북적이는 해변 대신 조용한 분위기 속에서 강릉의 전통과 여유를 함께 즐기고 싶을 때 잘 어울리는 데이트 코스입니다.",
    point: "역사문화 공간과 한옥 분위기를 함께 느끼기 좋은 코스"
  },
  "jungang-market-area": {
    category: "Nearby Stores",
    title: "강릉중앙시장",
    summary: "로컬 분위기가 가장 진하게 느껴지는 지역으로, 먹거리와 생활형 상점이 함께 모인 상권입니다.",
    detail: "관광객도 편하게 둘러볼 수 있으면서도 지역 일상이 살아 있어 강릉 상권의 분위기를 가장 쉽게 이해할 수 있습니다.",
    point: "먹거리 탐방과 로컬 쇼핑을 함께 즐기기 좋은 대표 시장 상권"
  },
  "anmok-commercial-area": {
    category: "Nearby Stores",
    title: "안목해변 주변 상권",
    summary: "바다를 보며 쉬기 좋은 카페와 산책 동선이 자연스럽게 이어지는 감성적인 해변 상권입니다.",
    detail: "관광과 휴식을 함께 즐기기 좋고, 바다 주변 상권 특유의 여유로운 흐름이 강하게 느껴지는 지역입니다.",
    point: "바다 전망과 카페거리 분위기를 함께 느끼기 좋은 상권"
  },
  "gyeongpo-commercial-area": {
    category: "Nearby Stores",
    title: "경포 주변 상권",
    summary: "경포대와 경포해변을 찾는 관광객이 많이 오가는 지역으로, 여행 중 편하게 들르기 좋은 상권입니다.",
    detail: "관광 동선과 가깝고 이동이 자연스러워 쉬어 가거나 필요한 것을 간단히 둘러보기 좋은 지역입니다.",
    point: "관광 동선 중 쉬어가기 좋은 편의형 상권"
  },
  "currency-jungang-market": {
    category: "Local Currency",
    title: "강릉중앙시장 주변",
    summary: "시장 분위기가 살아 있는 지역으로, 전통시장 안팎의 생활형 매장과 먹거리 상권을 함께 둘러보기 좋습니다.",
    detail: "지역화폐를 사용할 수 있는 분위기를 가장 쉽게 떠올리기 좋은 지역으로, 전통시장 감성이 강하게 남아 있습니다.",
    point: "강릉중앙시장 중심의 전통시장 분위기에서 이용하기 좋은 지역"
  },
  "currency-downtown": {
    category: "Local Currency",
    title: "시내 상권",
    summary: "강릉 시내 중심으로 다양한 소상공인 매장과 생활형 점포가 모여 있어 편하게 이용하기 좋은 지역입니다.",
    detail: "여행 중 필요한 물건을 보거나 간단히 들르기 좋은 분위기로, 일상형 상권을 찾을 때 참고하기 좋습니다.",
    point: "소상공인 매장과 생활형 상점을 함께 둘러보기 좋은 시내 구역"
  },
  "currency-tourist-area": {
    category: "Local Currency",
    title: "관광지 주변 상권",
    summary: "경포나 안목해변처럼 관광객이 많이 찾는 지역 주변에서 일부 로컬 상점을 중심으로 둘러보기 좋은 상권입니다.",
    detail: "관광 일정과 함께 가볍게 이용할 수 있는 분위기의 상권으로, 로컬 매장을 함께 살펴보기에 적당한 지역입니다.",
    point: "관광지 주변에서 일부 로컬 상점을 함께 이용하기 좋은 상권"
  }
};

// 초보자도 이 부분만 보면 리뷰를 쉽게 수정할 수 있도록,
// 별점과 리뷰 관련 데이터는 따로 모아두었습니다.
const PLACE_REVIEW_DATA = {
  "anmok-coffee-street": {
    name: "안목해변 커피거리",
    rating: 4.8,
    reviewCount: 1284,
    reviews: [
      "바다를 보며 쉬기 좋아서 강릉에 오면 가장 먼저 생각나는 곳이었어요.",
      "카페마다 분위기가 달라서 산책하면서 천천히 둘러보기 좋았습니다.",
      "해 질 무렵에 가니 바다와 거리 분위기가 더 예쁘게 느껴졌어요.",
      "주차하고 접근하기도 무난해서 여행 일정 중 들르기 편했습니다.",
      "다음에 강릉에 오면 다시 한 번 천천히 걷고 싶은 거리였어요."
    ]
  },
  "jungang-market-food-street": {
    name: "강릉중앙시장 먹거리거리",
    rating: 4.7,
    reviewCount: 1642,
    reviews: [
      "시장 안이 활기차서 구경하는 재미가 있고 먹거리도 다양했어요.",
      "짧게 들렀는데도 강릉 분위기를 진하게 느낄 수 있어서 만족스러웠습니다.",
      "여러 가지를 조금씩 맛보기 좋아 관광객 입장에서 부담이 적었어요.",
      "시장 동선이 어렵지 않아서 처음 가도 편하게 둘러볼 수 있었습니다.",
      "강릉에 오면 한 번쯤 다시 들러서 다른 먹거리도 먹어보고 싶어요."
    ]
  },
  "market-street-food": {
    name: "시장 먹거리",
    rating: 4.6,
    reviewCount: 932,
    reviews: [
      "지나가며 바로 먹기 좋은 메뉴가 많아서 여행 중 들르기 좋았어요.",
      "시장 특유의 활기찬 분위기가 강릉 여행 느낌을 더 살려줬습니다.",
      "여러 먹거리를 조금씩 골라보는 재미가 있어서 만족했어요.",
      "간단하게 한두 가지 먹고 이동하기 좋아 접근성도 괜찮게 느껴졌습니다."
    ]
  },
  "market-local-food": {
    name: "로컬 음식",
    rating: 4.7,
    reviewCount: 781,
    reviews: [
      "과하게 화려하지 않고 편안한 분위기에서 강릉다운 맛을 느낄 수 있었어요.",
      "현지 느낌이 살아 있어서 관광객 입장에서도 더 특별하게 느껴졌습니다.",
      "든든하게 한 끼 먹기 좋은 분위기라 여행 중 만족도가 높았어요.",
      "시장 주변이라 이동 동선에 넣기 쉬워서 접근성도 괜찮았습니다.",
      "다음에는 다른 메뉴도 천천히 먹어보고 싶을 만큼 인상이 좋았어요."
    ]
  },
  "market-snacks": {
    name: "간단한 간식",
    rating: 4.5,
    reviewCount: 648,
    reviews: [
      "한입 간식처럼 즐길 수 있는 메뉴가 많아서 시장 구경이 더 재미있었어요.",
      "배가 많이 고프지 않아도 부담 없이 들르기 좋은 분위기였습니다.",
      "관광 동선 사이에 잠깐 들러도 충분히 만족할 수 있었어요.",
      "줄이 아주 길지 않은 곳이 많아서 가볍게 이용하기 편했습니다."
    ]
  },
  "anmok-ocean-view": {
    name: "바다를 보며 쉬기 좋은 곳",
    rating: 4.8,
    reviewCount: 1107,
    reviews: [
      "커피를 마시면서 바다를 볼 수 있어서 강릉다운 분위기를 제대로 느꼈어요.",
      "창가 자리에 앉아 있으니 오래 머물고 싶을 만큼 편안했습니다.",
      "음료 맛이 깔끔해서 바다 풍경과 함께 즐기기 좋았어요.",
      "여행 중 잠깐 쉬는 시간이었는데도 기억에 남는 장소였어요.",
      "바다 쪽으로 이동하기 쉬워서 산책 후 들르기에도 좋았습니다.",
      "다음에도 강릉에 오면 비슷한 분위기의 카페를 다시 찾고 싶어요."
    ]
  },
  "anmok-walk-cafe": {
    name: "산책과 함께 즐기기 좋은 코스",
    rating: 4.7,
    reviewCount: 894,
    reviews: [
      "바다를 걷다가 카페에 들어가는 흐름이 자연스러워서 데이트 코스로 좋았어요.",
      "너무 복잡하지 않아 천천히 둘러보기 좋았습니다.",
      "가볍게 산책하고 쉬기에 딱 맞는 분위기였어요.",
      "창가 자리에서 사진 찍기 좋아서 여행 기록 남기기에도 좋았습니다.",
      "이동 거리가 부담스럽지 않아서 가족이나 친구와 함께 와도 편할 것 같았습니다."
    ]
  },
  "anmok-street-mood": {
    name: "강릉다운 감성이 느껴지는 거리",
    rating: 4.8,
    reviewCount: 1365,
    reviews: [
      "거리 전체가 하나의 여행 코스처럼 느껴져서 걷는 것만으로도 좋았어요.",
      "강릉 특유의 바다 감성과 카페 분위기를 함께 느낄 수 있었습니다.",
      "사진 찍기에도 좋고 그냥 머물러 있기에도 좋은 곳이었어요.",
      "카페마다 음료 구성이 달라서 취향에 맞게 고르기 편했습니다.",
      "카페를 꼭 정하지 않아도 분위기만으로 충분히 만족스러웠습니다.",
      "다음 여행에서도 다시 들러 천천히 둘러보고 싶은 지역이에요."
    ]
  },
  "gyeongpodae": {
    name: "경포대",
    rating: 4.8,
    reviewCount: 2143,
    reviews: [
      "강릉에 왔다는 느낌이 가장 확실하게 드는 대표 명소였어요.",
      "풍경이 시원해서 짧게 들러도 만족감이 큰 곳이었습니다.",
      "가족이나 연인과 함께 사진 남기기에도 좋은 장소였어요.",
      "주변을 천천히 둘러보기 좋아 산책 코스로도 무난했습니다.",
      "처음 강릉을 찾는 분들에게 먼저 추천하기 좋은 명소라고 느꼈어요."
    ]
  },
  "gyeongpo-beach": {
    name: "경포해변",
    rating: 4.9,
    reviewCount: 2518,
    reviews: [
      "해변이 넓고 시원해서 산책하기 정말 좋았어요.",
      "바다를 보며 천천히 걷기만 해도 여행 만족도가 높아졌습니다.",
      "강릉에서 꼭 한 번은 들러볼 만한 대표 해변이라고 느꼈어요.",
      "접근성이 좋아서 부담 없이 들렀다가 쉬어가기 좋았습니다.",
      "가볍게 걷고 풍경을 즐기고 싶은 분들에게 특히 잘 어울릴 것 같아요."
    ]
  },
  "ojukheon": {
    name: "오죽헌",
    rating: 4.7,
    reviewCount: 987,
    reviews: [
      "조용하고 단정한 분위기라 차분하게 둘러보기 좋았습니다.",
      "강릉의 전통과 이야기를 함께 느낄 수 있어 인상 깊었어요.",
      "바다 위주 일정 사이에 다른 분위기를 더하기 좋은 장소였어요.",
      "볼거리가 깔끔하게 정리되어 있어 천천히 관람하기 편했습니다.",
      "역사와 전통에 관심 있는 분들과 함께 오기 좋은 곳이라고 느꼈어요."
    ]
  },
  "date-course-anmok": {
    name: "안목해변 산책 → 카페거리 방문",
    rating: 4.8,
    reviewCount: 742,
    reviews: [
      "바다를 보며 걷다가 카페에 들어가는 흐름이 자연스러워서 데이트 만족도가 높았어요.",
      "이동이 어렵지 않아 천천히 둘러보기 좋고 분위기도 편안했습니다.",
      "바다 쪽에서 사진 찍기 좋아서 여행 기록 남기기에도 잘 어울렸어요.",
      "카페거리 분위기가 좋아서 다음에도 다시 걷고 싶은 코스였습니다."
    ]
  },
  "date-course-gyeongpo": {
    name: "경포대 → 경포해변 산책",
    rating: 4.7,
    reviewCount: 689,
    reviews: [
      "풍경이 시원해서 걷는 내내 분위기가 좋았고 데이트 코스로 무난했습니다.",
      "경포대에서 해변으로 이어지는 동선이 자연스러워 이동이 편했어요.",
      "바다 배경으로 사진 찍기 좋은 포인트가 많아서 만족스러웠습니다.",
      "처음 강릉 데이트 코스를 고르는 분들에게 추천하기 좋은 코스 같아요."
    ]
  },
  "date-course-ojukheon": {
    name: "오죽헌 관람 → 주변 한옥 분위기 즐기기",
    rating: 4.6,
    reviewCount: 514,
    reviews: [
      "차분한 분위기에서 천천히 둘러볼 수 있어 조용한 데이트 코스로 좋았어요.",
      "볼거리가 깔끔하게 정리되어 있어 부담 없이 관람하기 편했습니다.",
      "한옥 분위기가 사진에 잘 담겨서 특별한 느낌을 남기기 좋았어요.",
      "시끄럽지 않은 코스를 찾는 커플에게 추천하고 싶은 일정입니다."
    ]
  },
  "jungang-market-area": {
    name: "강릉중앙시장",
    rating: 4.7,
    reviewCount: 1468,
    reviews: [
      "시장 안에 볼거리가 많아서 상권 분위기를 한 번에 느끼기 좋았어요.",
      "먹거리만 있는 게 아니라 둘러볼 만한 생활형 매장도 있어 좋았습니다.",
      "강릉다운 로컬 분위기를 가장 가까이서 느낄 수 있는 곳이었어요.",
      "동선이 복잡하지 않아 처음 방문해도 편하게 둘러보기 좋았습니다.",
      "가볍게 쇼핑하고 먹거리까지 함께 즐길 수 있어 만족도가 높았어요."
    ]
  },
  "anmok-commercial-area": {
    name: "안목해변 주변 상권",
    rating: 4.8,
    reviewCount: 1015,
    reviews: [
      "상권 전체가 여유로운 분위기라 천천히 걷기 좋았어요.",
      "카페와 산책 코스가 자연스럽게 이어져서 부담 없이 둘러볼 수 있었습니다.",
      "해변 상권 특유의 감성이 잘 살아 있는 곳이었어요.",
      "바다 쪽으로 접근하기 쉬워서 이동 동선이 편하게 느껴졌습니다.",
      "분위기 있게 쉬어가고 싶은 분들에게 추천하기 좋은 상권이에요."
    ]
  },
  "gyeongpo-commercial-area": {
    name: "경포 주변 상권",
    rating: 4.6,
    reviewCount: 853,
    reviews: [
      "경포해변 일정 사이에 자연스럽게 들르기 좋았어요.",
      "너무 복잡하지 않아서 편하게 쉬어가기 좋은 상권이었습니다.",
      "관광객 입장에서 필요한 곳들을 무난하게 둘러볼 수 있었어요.",
      "접근성이 좋아서 해변이나 주변 명소와 함께 둘러보기 편했습니다.",
      "전체적으로 깔끔하고 부담 없는 분위기라 만족스럽게 이용했어요."
    ]
  },
  "currency-jungang-market": {
    name: "강릉중앙시장 주변",
    rating: 4.6,
    reviewCount: 724,
    reviews: [
      "시장 분위기 속에서 지역화폐 사용처를 떠올리기 쉬운 지역이었어요.",
      "생활형 매장이 많아서 안내용으로 보기에도 이해가 쉬웠습니다.",
      "전통시장 느낌을 좋아한다면 가장 먼저 살펴보기 좋은 곳 같아요.",
      "시장 중심이라 접근성이 괜찮고 이용 동선도 편하게 느껴졌습니다.",
      "실제로 사용할 수 있는 분위기가 잘 정리되어 있어 만족스러웠어요."
    ]
  },
  "currency-downtown": {
    name: "시내 상권",
    rating: 4.5,
    reviewCount: 612,
    reviews: [
      "시내 중심이라 접근성이 좋아 보였고 이해하기 쉬운 안내였습니다.",
      "소상공인 매장 느낌이 잘 살아 있어서 지역 상권을 떠올리기 좋았어요.",
      "관광지보다 실생활에 가까운 분위기를 알고 싶을 때 유용했습니다.",
      "주변이 복잡하지 않아 필요한 곳을 편하게 찾아보기 좋은 느낌이었어요.",
      "실용적인 분위기의 상권을 찾는 분들에게 무난하게 추천할 만합니다."
    ]
  },
  "currency-tourist-area": {
    name: "관광지 주변 상권",
    rating: 4.4,
    reviewCount: 538,
    reviews: [
      "관광 동선과 연결해서 보기 좋아서 실제 여행 상상이 잘 됐어요.",
      "로컬 상점을 함께 둘러본다는 느낌이 잘 정리되어 있었습니다.",
      "복잡하지 않은 설명이라 관광객 입장에서 보기 편했어요.",
      "관광지 근처라 접근성이 좋고 잠깐 들러 이용하기에도 괜찮아 보였습니다.",
      "전체 분위기가 가볍고 편해서 여행 중 참고하기 좋은 안내였어요."
    ]
  }
};

const PLACE_DETAILS = Object.fromEntries(
  Object.entries(PLACE_INFO).map(([placeId, info]) => {
    const reviewData = PLACE_REVIEW_DATA[placeId] || {
      name: info.title,
      rating: 0,
      reviewCount: 0,
      reviews: []
    };

    return [placeId, { ...info, ...reviewData }];
  })
);

function createStars(rating) {
  const fullStars = Math.round(rating);
  return "★★★★★".slice(0, fullStars) + "☆☆☆☆☆".slice(0, 5 - fullStars);
}

function applyRevealAnimations() {
  document
    .querySelectorAll(".service-card, .action-card")
    .forEach((card) => card.classList.add("reveal"));
}

function getModalMarkup() {
  return `
    <div class="detail-modal-backdrop" data-detail-close></div>
    <div class="detail-modal-panel" role="dialog" aria-modal="true" aria-labelledby="detail-modal-title">
      <button class="detail-modal-close" type="button" aria-label="닫기" data-detail-close>×</button>
      <div class="detail-modal-body" data-detail-content></div>
    </div>
  `;
}

function createDetailModal() {
  const existingModal = document.querySelector("[data-detail-modal]");

  if (existingModal) {
    return existingModal;
  }

  const modal = document.createElement("div");
  modal.className = "detail-modal";
  modal.setAttribute("data-detail-modal", "");
  modal.setAttribute("hidden", "");
  modal.innerHTML = getModalMarkup();
  document.body.appendChild(modal);

  modal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-detail-close")) {
      closeDetailModal(modal);
    }
  });

  return modal;
}

function getReviewCards(place) {
  return place.reviews
    .map(
      (review, index) => `
        <article class="review-card">
          <div class="review-top">
            <strong>사용자 리뷰 ${index + 1}</strong>
            <span>${createStars(place.rating)}</span>
          </div>
          <p>${review}</p>
        </article>
      `
    )
    .join("");
}

function openDetailModal(placeId) {
  const place = PLACE_DETAILS[placeId];

  if (!place) {
    return;
  }

  const modal = createDetailModal();
  const content = modal.querySelector("[data-detail-content]");

  content.innerHTML = `
    <section class="detail-modal-hero">
      <p class="eyebrow">${place.category}</p>
      <h2 id="detail-modal-title">${place.title}</h2>
      <p class="detail-modal-summary">${place.summary}</p>
    </section>

    <section class="detail-section detail-rating-section">
      <div class="detail-section-head">
        <p class="detail-section-kicker">Rating</p>
        <h3>별점과 리뷰 요약</h3>
      </div>

      <section class="detail-summary-grid place-detail-grid">
      <article class="summary-card rating-summary-card">
        <h3>이용 만족도</h3>
        <div class="rating-overview">
          <div class="rating-score">
            <span class="rating-score-number">${place.rating.toFixed(1)}</span>
            <span class="rating-score-unit">점</span>
          </div>
          <div class="rating-copy">
            <p class="rating-stars">별점 ${createStars(place.rating)}</p>
            <p class="rating-count">리뷰 ${place.reviewCount.toLocaleString("ko-KR")}개</p>
          </div>
        </div>
      </article>

      <article class="summary-card">
        <h3>추천 포인트</h3>
        <p>${place.point}</p>
      </article>
      </section>
    </section>

    <section class="detail-section place-description-section">
      <div class="section-heading detail-section-head">
        <p class="detail-section-kicker">Overview</p>
        <h3>상세 정보</h3>
        <p>${place.detail}</p>
      </div>
    </section>

    <section class="detail-section review-section">
      <div class="section-heading detail-section-head">
        <p class="detail-section-kicker">Reviews</p>
        <h3>가상 사용자 리뷰</h3>
        <p>관광 안내 사이트 분위기에 맞춰 짧고 보기 쉽게 정리한 리뷰입니다.</p>
      </div>
      <div class="review-grid">
        ${getReviewCards(place)}
      </div>
    </section>
  `;

  modal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeDetailModal(modal) {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

function bindDetailButtons() {
  const buttons = document.querySelectorAll("[data-place-button]");

  if (!buttons.length) {
    return;
  }

  const modal = createDetailModal();

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      openDetailModal(button.dataset.placeButton);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeDetailModal(modal);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyRevealAnimations();
  bindDetailButtons();
});
