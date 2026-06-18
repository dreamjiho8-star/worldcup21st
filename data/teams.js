/* =============================================================================
 * PERFECT SQUAD — 팀 / 선수 데이터  (전 대회 출전국 수록)
 * =============================================================================
 *  Team = { id, country, countryCode, flag, year, result, players[11] }
 *  Player = { name, position(GK|DF|MF|FW), ovr(0~99) }
 *  포메이션 4-3-3 고정: GK 1 / DF 4 / MF 3 / FW 3.
 *  선수의 team(국가)·year 는 부모 Team 에서 상속, 드래프트 시 expandPlayer()가 확장.
 *  ovr = 그 대회에서의 위상/활약 (슈퍼스타 90~95 / 핵심 82~89 / 견실 76~81 / 롤플 70~76).
 *  대상 대회: 2002·2006·2010·2014·2018·2022 (각 32개국).
 *  ⚠️ 일부 약체팀 하위 선수명은 추정치 — 정확도 보강 대상.
 * ========================================================================== */

window.TEAMS = [
  /* ===================== 2002 ===================== */
  {
    "id": "2002-BRA", "country": "브라질", "countryCode": "BRA", "flag": "🇧🇷", "year": 2002, "result": "우승",
    "players": [
      { "name": "마르코스", "position": "GK", "ovr": 80 },
      { "name": "카푸", "position": "DF", "ovr": 87 },
      { "name": "호베르투 카를루스", "position": "DF", "ovr": 86 },
      { "name": "루시우", "position": "DF", "ovr": 84 },
      { "name": "호케 주니오르", "position": "DF", "ovr": 76 },
      { "name": "지우베르투 시우바", "position": "MF", "ovr": 80 },
      { "name": "클레베르송", "position": "MF", "ovr": 76 },
      { "name": "히바우두", "position": "MF", "ovr": 90 },
      { "name": "호나우두", "position": "FW", "ovr": 95 },
      { "name": "호나우지뉴", "position": "FW", "ovr": 89 },
      { "name": "에질송", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2002-GER", "country": "독일", "countryCode": "GER", "flag": "🇩🇪", "year": 2002, "result": "준우승",
    "players": [
      { "name": "올리버 칸", "position": "GK", "ovr": 92 },
      { "name": "토마스 링케", "position": "DF", "ovr": 78 },
      { "name": "크리스토프 메첼더", "position": "DF", "ovr": 80 },
      { "name": "카르스텐 라멜로프", "position": "DF", "ovr": 79 },
      { "name": "토르스텐 프링스", "position": "DF", "ovr": 80 },
      { "name": "디트마어 하만", "position": "MF", "ovr": 82 },
      { "name": "미하엘 발락", "position": "MF", "ovr": 88 },
      { "name": "베른트 슈나이더", "position": "MF", "ovr": 81 },
      { "name": "올리버 노이빌레", "position": "FW", "ovr": 79 },
      { "name": "미로슬라프 클로제", "position": "FW", "ovr": 84 },
      { "name": "마르코 보데", "position": "FW", "ovr": 77 }
    ]
  },
  {
    "id": "2002-TUR", "country": "터키", "countryCode": "TUR", "flag": "🇹🇷", "year": 2002, "result": "3위",
    "players": [
      { "name": "뤼슈튀 레츠베르", "position": "GK", "ovr": 83 },
      { "name": "파티흐 아쿄르드", "position": "DF", "ovr": 76 },
      { "name": "알파이 외잘란", "position": "DF", "ovr": 79 },
      { "name": "뷜렌트 코르크마즈", "position": "DF", "ovr": 77 },
      { "name": "위미트 다발라", "position": "DF", "ovr": 78 },
      { "name": "투가이 케리몰루", "position": "MF", "ovr": 80 },
      { "name": "에므레 벨뢰졸루", "position": "MF", "ovr": 79 },
      { "name": "바샤르 코르쿠트", "position": "MF", "ovr": 76 },
      { "name": "하산 샤시", "position": "FW", "ovr": 78 },
      { "name": "하칸 슈쿠르", "position": "FW", "ovr": 83 },
      { "name": "일한 만스즈", "position": "FW", "ovr": 79 }
    ]
  },
  {
    "id": "2002-USA", "country": "미국", "countryCode": "USA", "flag": "🇺🇸", "year": 2002, "result": "8강",
    "players": [
      { "name": "브래드 프리델", "position": "GK", "ovr": 82 },
      { "name": "프랭키 헤이덕", "position": "DF", "ovr": 74 },
      { "name": "에디 포프", "position": "DF", "ovr": 78 },
      { "name": "그레그 버홀터", "position": "DF", "ovr": 75 },
      { "name": "데이비드 리건", "position": "DF", "ovr": 74 },
      { "name": "클라우디오 레이나", "position": "MF", "ovr": 80 },
      { "name": "존 오브라이언", "position": "MF", "ovr": 76 },
      { "name": "파블로 마스트로에니", "position": "MF", "ovr": 74 },
      { "name": "랜던 도노반", "position": "FW", "ovr": 80 },
      { "name": "브라이언 맥브라이드", "position": "FW", "ovr": 78 },
      { "name": "클린트 매티스", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2002-SEN", "country": "세네갈", "countryCode": "SEN", "flag": "🇸🇳", "year": 2002, "result": "8강",
    "players": [
      { "name": "토니 실바", "position": "GK", "ovr": 76 },
      { "name": "오마르 디알로", "position": "DF", "ovr": 74 },
      { "name": "파프 부바 디오프", "position": "DF", "ovr": 79 },
      { "name": "라민 디아타", "position": "DF", "ovr": 78 },
      { "name": "오마르 다프", "position": "DF", "ovr": 74 },
      { "name": "살리프 디아오", "position": "MF", "ovr": 78 },
      { "name": "알라쥐 디우프", "position": "MF", "ovr": 80 },
      { "name": "키리앙 디오마라", "position": "MF", "ovr": 74 },
      { "name": "카림 디우프", "position": "FW", "ovr": 73 },
      { "name": "엘 하지 디우프", "position": "FW", "ovr": 81 },
      { "name": "앙리 카마라", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2002-ESP", "country": "스페인", "countryCode": "ESP", "flag": "🇪🇸", "year": 2002, "result": "8강",
    "players": [
      { "name": "이케르 카시야스", "position": "GK", "ovr": 85 },
      { "name": "푸욜", "position": "DF", "ovr": 84 },
      { "name": "이반 엘게라", "position": "DF", "ovr": 80 },
      { "name": "페르난도 이에로", "position": "DF", "ovr": 85 },
      { "name": "후안프란 (호안 카프데빌라)", "position": "DF", "ovr": 78 },
      { "name": "루벤 바라하", "position": "MF", "ovr": 80 },
      { "name": "차비 에르난데스", "position": "MF", "ovr": 82 },
      { "name": "발레론", "position": "MF", "ovr": 82 },
      { "name": "호아킨", "position": "FW", "ovr": 80 },
      { "name": "라울 곤살레스", "position": "FW", "ovr": 89 },
      { "name": "페르난도 모리엔테스", "position": "FW", "ovr": 84 }
    ]
  },
  {
    "id": "2002-ENG", "country": "잉글랜드", "countryCode": "ENG", "flag": "🇬🇧", "year": 2002, "result": "8강",
    "players": [
      { "name": "데이비드 시먼", "position": "GK", "ovr": 82 },
      { "name": "대니 밀스", "position": "DF", "ovr": 76 },
      { "name": "리오 퍼디낸드", "position": "DF", "ovr": 85 },
      { "name": "솔 캠벨", "position": "DF", "ovr": 84 },
      { "name": "애슐리 콜", "position": "DF", "ovr": 82 },
      { "name": "데이비드 베컴", "position": "MF", "ovr": 88 },
      { "name": "폴 스콜스", "position": "MF", "ovr": 86 },
      { "name": "니키 버트", "position": "MF", "ovr": 78 },
      { "name": "에밀 헤스키", "position": "FW", "ovr": 78 },
      { "name": "마이클 오언", "position": "FW", "ovr": 87 },
      { "name": "대런 앤더턴", "position": "FW", "ovr": 77 }
    ]
  },
  {
    "id": "2002-DEN", "country": "덴마크", "countryCode": "DEN", "flag": "🇩🇰", "year": 2002, "result": "16강",
    "players": [
      { "name": "토마스 쇠렌센", "position": "GK", "ovr": 80 },
      { "name": "토르 헤위에", "position": "DF", "ovr": 75 },
      { "name": "르네 헨릭센", "position": "DF", "ovr": 77 },
      { "name": "마르틴 라우르센", "position": "DF", "ovr": 78 },
      { "name": "닐스 비스고르", "position": "DF", "ovr": 74 },
      { "name": "토마스 그라베센", "position": "MF", "ovr": 80 },
      { "name": "스티그 퇴페팅", "position": "MF", "ovr": 75 },
      { "name": "데니스 룸메달", "position": "MF", "ovr": 79 },
      { "name": "예스페르 그뢴키에르", "position": "FW", "ovr": 78 },
      { "name": "에비외른 산", "position": "FW", "ovr": 77 },
      { "name": "욘 달 토마손", "position": "FW", "ovr": 81 }
    ]
  },
  {
    "id": "2002-MEX", "country": "멕시코", "countryCode": "MEX", "flag": "🇲🇽", "year": 2002, "result": "16강",
    "players": [
      { "name": "오스왈도 산체스", "position": "GK", "ovr": 79 },
      { "name": "클라우디오 수아레스", "position": "DF", "ovr": 78 },
      { "name": "라파엘 마르케스", "position": "DF", "ovr": 82 },
      { "name": "마누엘 비달", "position": "DF", "ovr": 74 },
      { "name": "헤라르도 토라도", "position": "DF", "ovr": 75 },
      { "name": "요한 로드리게스", "position": "MF", "ovr": 74 },
      { "name": "라몬 모랄레스", "position": "MF", "ovr": 76 },
      { "name": "헤수스 아렐라노", "position": "MF", "ovr": 78 },
      { "name": "쿠아우테모크 블랑코", "position": "FW", "ovr": 81 },
      { "name": "헤라르도 가르시아 아스페", "position": "FW", "ovr": 77 },
      { "name": "하레드 보르헤티", "position": "FW", "ovr": 80 }
    ]
  },
  {
    "id": "2002-BEL", "country": "벨기에", "countryCode": "BEL", "flag": "🇧🇪", "year": 2002, "result": "16강",
    "players": [
      { "name": "헤이르트 더 브레이르", "position": "GK", "ovr": 76 },
      { "name": "에리크 데플란트", "position": "DF", "ovr": 75 },
      { "name": "글렌 데 보크", "position": "DF", "ovr": 74 },
      { "name": "다니엘 판 보이텐", "position": "DF", "ovr": 78 },
      { "name": "니코 판 케르크호번", "position": "DF", "ovr": 75 },
      { "name": "바르트 호르", "position": "MF", "ovr": 76 },
      { "name": "요한 발렘", "position": "MF", "ovr": 74 },
      { "name": "마르크 빌몽츠", "position": "MF", "ovr": 78 },
      { "name": "브란코 스트루팔", "position": "FW", "ovr": 75 },
      { "name": "베셀린 옌니체", "position": "FW", "ovr": 75 },
      { "name": "벤트 메르텐스", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2002-SWE", "country": "스웨덴", "countryCode": "SWE", "flag": "🇸🇪", "year": 2002, "result": "16강",
    "players": [
      { "name": "마그누스 헤드만", "position": "GK", "ovr": 78 },
      { "name": "올로프 멜베리", "position": "DF", "ovr": 79 },
      { "name": "요한 미얄뷔", "position": "DF", "ovr": 78 },
      { "name": "안드레아스 야콥손", "position": "DF", "ovr": 75 },
      { "name": "테디 루신스키", "position": "DF", "ovr": 74 },
      { "name": "안데르스 스벤손", "position": "MF", "ovr": 77 },
      { "name": "토비아스 린데로트", "position": "MF", "ovr": 75 },
      { "name": "마그누스 스벤손", "position": "MF", "ovr": 74 },
      { "name": "프레드리크 융베리", "position": "FW", "ovr": 84 },
      { "name": "헨리크 라르손", "position": "FW", "ovr": 85 },
      { "name": "마르쿠스 알베크", "position": "FW", "ovr": 77 }
    ]
  },
  {
    "id": "2002-IRL", "country": "아일랜드", "countryCode": "IRL", "flag": "🇮🇪", "year": 2002, "result": "16강",
    "players": [
      { "name": "샤이 기븐", "position": "GK", "ovr": 81 },
      { "name": "스티브 피넌", "position": "DF", "ovr": 76 },
      { "name": "게리 브린", "position": "DF", "ovr": 74 },
      { "name": "스티브 스턴튼", "position": "DF", "ovr": 75 },
      { "name": "이안 하트", "position": "DF", "ovr": 76 },
      { "name": "매트 홀랜드", "position": "MF", "ovr": 77 },
      { "name": "마크 키니어리", "position": "MF", "ovr": 75 },
      { "name": "케빈 킬베인", "position": "MF", "ovr": 75 },
      { "name": "데미언 더프", "position": "FW", "ovr": 81 },
      { "name": "로비 킨", "position": "FW", "ovr": 81 },
      { "name": "니얼 퀸", "position": "FW", "ovr": 77 }
    ]
  },
  {
    "id": "2002-ITA", "country": "이탈리아", "countryCode": "ITA", "flag": "🇮🇹", "year": 2002, "result": "16강",
    "players": [
      { "name": "잔루이지 부폰", "position": "GK", "ovr": 89 },
      { "name": "파비오 칸나바로", "position": "DF", "ovr": 86 },
      { "name": "알레산드로 네스타", "position": "DF", "ovr": 87 },
      { "name": "파올로 말디니", "position": "DF", "ovr": 88 },
      { "name": "잔루카 잠브로타", "position": "DF", "ovr": 81 },
      { "name": "잔니켈레 페로타", "position": "MF", "ovr": 79 },
      { "name": "디노 바조", "position": "MF", "ovr": 78 },
      { "name": "프란체스코 토티", "position": "MF", "ovr": 86 },
      { "name": "크리스티안 비에리", "position": "FW", "ovr": 86 },
      { "name": "필리포 인자기", "position": "FW", "ovr": 83 },
      { "name": "알레산드로 델 피에로", "position": "FW", "ovr": 86 }
    ]
  },
  {
    "id": "2002-JPN", "country": "일본", "countryCode": "JPN", "flag": "🇯🇵", "year": 2002, "result": "16강",
    "players": [
      { "name": "나라자키 세이고", "position": "GK", "ovr": 78 },
      { "name": "고무라 료", "position": "DF", "ovr": 74 },
      { "name": "마쓰다 나오키", "position": "DF", "ovr": 76 },
      { "name": "미야모토 쓰네야스", "position": "DF", "ovr": 76 },
      { "name": "도다 가즈유키", "position": "DF", "ovr": 74 },
      { "name": "이나모토 준이치", "position": "MF", "ovr": 78 },
      { "name": "도다 고지", "position": "MF", "ovr": 75 },
      { "name": "오노 신지", "position": "MF", "ovr": 79 },
      { "name": "나카타 히데토시", "position": "FW", "ovr": 83 },
      { "name": "야나기사와 아쓰시", "position": "FW", "ovr": 76 },
      { "name": "스즈키 다카유키", "position": "FW", "ovr": 75 }
    ]
  },
  {
    "id": "2002-PAR", "country": "파라과이", "countryCode": "PAR", "flag": "🇵🇾", "year": 2002, "result": "16강",
    "players": [
      { "name": "호세 루이스 칠라베르트", "position": "GK", "ovr": 84 },
      { "name": "프란시스코 아르세", "position": "DF", "ovr": 77 },
      { "name": "카를로스 가마라", "position": "DF", "ovr": 80 },
      { "name": "셀소 아얄라", "position": "DF", "ovr": 78 },
      { "name": "데니스 카니사", "position": "DF", "ovr": 75 },
      { "name": "에스타니슬라오 스트루웨이", "position": "MF", "ovr": 75 },
      { "name": "훌리오 세사르 카세레스", "position": "MF", "ovr": 74 },
      { "name": "기예르모 모랄레스", "position": "MF", "ovr": 74 },
      { "name": "로케 산타크루스", "position": "FW", "ovr": 80 },
      { "name": "호세 카르도소", "position": "FW", "ovr": 77 },
      { "name": "호르헤 캄포스", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2002-NGA", "country": "나이지리아", "countryCode": "NGA", "flag": "🇳🇬", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "빈센트 엔예아마", "position": "GK", "ovr": 78 },
      { "name": "조셉 요보", "position": "DF", "ovr": 78 },
      { "name": "타리보 웨스트", "position": "DF", "ovr": 77 },
      { "name": "이페아니 우데지", "position": "DF", "ovr": 74 },
      { "name": "셀레스틴 바바야로", "position": "DF", "ovr": 77 },
      { "name": "선데이 올리세", "position": "MF", "ovr": 78 },
      { "name": "제이 제이 오코차", "position": "MF", "ovr": 84 },
      { "name": "가르바 라왈", "position": "MF", "ovr": 74 },
      { "name": "줄리어스 아가호와", "position": "FW", "ovr": 77 },
      { "name": "은완코 카누", "position": "FW", "ovr": 81 },
      { "name": "벤 헤이그", "position": "FW", "ovr": 73 }
    ]
  },
  {
    "id": "2002-RSA", "country": "남아프리카공화국", "countryCode": "RSA", "flag": "🇿🇦", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "안드레 아렌트세", "position": "GK", "ovr": 73 },
      { "name": "신야 음봄벨라", "position": "DF", "ovr": 71 },
      { "name": "루카스 라데베", "position": "DF", "ovr": 77 },
      { "name": "마크 피시", "position": "DF", "ovr": 78 },
      { "name": "쿠웨인 자다", "position": "DF", "ovr": 71 },
      { "name": "퀸튼 포춘", "position": "MF", "ovr": 77 },
      { "name": "맥베스 시발리", "position": "MF", "ovr": 73 },
      { "name": "테보호 모코에나", "position": "MF", "ovr": 72 },
      { "name": "베네딕트 맥카시", "position": "FW", "ovr": 78 },
      { "name": "시바 노미베테", "position": "FW", "ovr": 73 },
      { "name": "델론 버클리", "position": "FW", "ovr": 72 }
    ]
  },
  {
    "id": "2002-RUS", "country": "러시아", "countryCode": "RUS", "flag": "🇷🇺", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "루슬란 니그마툴린", "position": "GK", "ovr": 78 },
      { "name": "유리 코브툰", "position": "DF", "ovr": 75 },
      { "name": "빅토르 오노푸코", "position": "DF", "ovr": 75 },
      { "name": "세르게이 이그나셰비치", "position": "DF", "ovr": 78 },
      { "name": "유리 니키포로프", "position": "DF", "ovr": 75 },
      { "name": "알렉산드르 모스토보이", "position": "MF", "ovr": 80 },
      { "name": "발레리 카르핀", "position": "MF", "ovr": 79 },
      { "name": "예고르 티토프", "position": "MF", "ovr": 78 },
      { "name": "블라디미르 베스차스트니흐", "position": "FW", "ovr": 79 },
      { "name": "드미트리 사이체프", "position": "FW", "ovr": 76 },
      { "name": "드미트리 알레니체프", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2002-KSA", "country": "사우디아라비아", "countryCode": "KSA", "flag": "🇸🇦", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "모하메드 알 데아예아", "position": "GK", "ovr": 76 },
      { "name": "후세인 압달가니", "position": "DF", "ovr": 70 },
      { "name": "아베드 알 도사리", "position": "DF", "ovr": 70 },
      { "name": "레다 토캄", "position": "DF", "ovr": 69 },
      { "name": "압둘라 줌아", "position": "DF", "ovr": 69 },
      { "name": "칼레드 알 템야트", "position": "MF", "ovr": 72 },
      { "name": "나와프 알 테미야트", "position": "MF", "ovr": 73 },
      { "name": "이브라힘 알 슈와이야", "position": "MF", "ovr": 69 },
      { "name": "사미 알 자베르", "position": "FW", "ovr": 75 },
      { "name": "오바이드 알 도사리", "position": "FW", "ovr": 69 },
      { "name": "탈랄 알 메샬", "position": "FW", "ovr": 70 }
    ]
  },
  {
    "id": "2002-SVN", "country": "슬로베니아", "countryCode": "SVN", "flag": "🇸🇮", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "마르코 시모니치", "position": "GK", "ovr": 74 },
      { "name": "알레시 체흐", "position": "DF", "ovr": 73 },
      { "name": "마르코 슈크르빈", "position": "DF", "ovr": 72 },
      { "name": "조란 파블로비치", "position": "DF", "ovr": 72 },
      { "name": "젤리코 밀리노비치", "position": "DF", "ovr": 73 },
      { "name": "알레시 체흐 (MF)", "position": "MF", "ovr": 74 },
      { "name": "미란 파블린", "position": "MF", "ovr": 73 },
      { "name": "밀레니코 아치모비치", "position": "MF", "ovr": 76 },
      { "name": "즐라트코 자호비치", "position": "FW", "ovr": 80 },
      { "name": "에르민 시리야크", "position": "FW", "ovr": 72 },
      { "name": "세바스티안 체키치", "position": "FW", "ovr": 71 }
    ]
  },
  {
    "id": "2002-ARG", "country": "아르헨티나", "countryCode": "ARG", "flag": "🇦🇷", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "파블로 카바예로", "position": "GK", "ovr": 80 },
      { "name": "하비에르 사네티", "position": "DF", "ovr": 85 },
      { "name": "왈테르 사무엘", "position": "DF", "ovr": 84 },
      { "name": "로베르토 아얄라", "position": "DF", "ovr": 85 },
      { "name": "후안 파블로 소린", "position": "DF", "ovr": 81 },
      { "name": "디에고 시메오네", "position": "MF", "ovr": 83 },
      { "name": "후안 세바스티안 베론", "position": "MF", "ovr": 87 },
      { "name": "파블로 아이마르", "position": "MF", "ovr": 84 },
      { "name": "클라우디오 로페스", "position": "FW", "ovr": 82 },
      { "name": "가브리엘 바티스투타", "position": "FW", "ovr": 87 },
      { "name": "에르난 크레스포", "position": "FW", "ovr": 86 }
    ]
  },
  {
    "id": "2002-ECU", "country": "에콰도르", "countryCode": "ECU", "flag": "🇪🇨", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "호세 세비요스", "position": "GK", "ovr": 73 },
      { "name": "울리세스 데 라 크루스", "position": "DF", "ovr": 77 },
      { "name": "이반 우르타도", "position": "DF", "ovr": 75 },
      { "name": "아우구스토 포로소", "position": "DF", "ovr": 72 },
      { "name": "라울 게레로", "position": "DF", "ovr": 72 },
      { "name": "알폰소 오브레곤", "position": "MF", "ovr": 73 },
      { "name": "에딘손 멘데스", "position": "MF", "ovr": 73 },
      { "name": "클레베르 차랄라", "position": "MF", "ovr": 74 },
      { "name": "아구스틴 델가도", "position": "FW", "ovr": 78 },
      { "name": "에두아르도 이달고", "position": "FW", "ovr": 72 },
      { "name": "오트마로 라레아", "position": "FW", "ovr": 71 }
    ]
  },
  {
    "id": "2002-URU", "country": "우루과이", "countryCode": "URU", "flag": "🇺🇾", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "파블로 가르시아 페레스", "position": "GK", "ovr": 75 },
      { "name": "구스타보 멘데스", "position": "DF", "ovr": 74 },
      { "name": "파올로 몬테로", "position": "DF", "ovr": 81 },
      { "name": "다리오 로드리게스", "position": "DF", "ovr": 75 },
      { "name": "마우리시오 빅토리노", "position": "DF", "ovr": 73 },
      { "name": "구스타보 포옛", "position": "MF", "ovr": 80 },
      { "name": "파블로 가르시아", "position": "MF", "ovr": 78 },
      { "name": "마르셀로 로메로", "position": "MF", "ovr": 74 },
      { "name": "알바로 레코바", "position": "FW", "ovr": 83 },
      { "name": "다리오 실바", "position": "FW", "ovr": 77 },
      { "name": "리차르 모랄레스", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2002-CHN", "country": "중국", "countryCode": "CHN", "flag": "🇨🇳", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "장진", "position": "GK", "ovr": 71 },
      { "name": "쑨지하이", "position": "DF", "ovr": 75 },
      { "name": "판즈이", "position": "DF", "ovr": 71 },
      { "name": "리웨이펑", "position": "DF", "ovr": 71 },
      { "name": "우청잉", "position": "DF", "ovr": 70 },
      { "name": "리톄", "position": "MF", "ovr": 74 },
      { "name": "마밍위", "position": "MF", "ovr": 71 },
      { "name": "치훙", "position": "MF", "ovr": 71 },
      { "name": "하오하이둥", "position": "FW", "ovr": 74 },
      { "name": "취보", "position": "FW", "ovr": 71 },
      { "name": "양천", "position": "FW", "ovr": 70 }
    ]
  },
  {
    "id": "2002-CMR", "country": "카메룬", "countryCode": "CMR", "flag": "🇨🇲", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "부쿠르 알리우", "position": "GK", "ovr": 76 },
      { "name": "리고베르 송", "position": "DF", "ovr": 79 },
      { "name": "라파엘 송", "position": "DF", "ovr": 78 },
      { "name": "피에르 워메", "position": "DF", "ovr": 77 },
      { "name": "비욘 보골", "position": "DF", "ovr": 74 },
      { "name": "마르크 비비안 푀", "position": "MF", "ovr": 80 },
      { "name": "조프루아 마사다", "position": "MF", "ovr": 74 },
      { "name": "주느비에브 음비다", "position": "MF", "ovr": 73 },
      { "name": "사무엘 에토", "position": "FW", "ovr": 82 },
      { "name": "파트리크 음보마", "position": "FW", "ovr": 80 },
      { "name": "피우스 은디에페", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2002-CRC", "country": "코스타리카", "countryCode": "CRC", "flag": "🇨🇷", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "에릭 로페스", "position": "GK", "ovr": 73 },
      { "name": "루이스 마린", "position": "DF", "ovr": 73 },
      { "name": "글렌 마요르가", "position": "DF", "ovr": 72 },
      { "name": "마우리시오 라이트", "position": "DF", "ovr": 73 },
      { "name": "하르빈 메디나", "position": "DF", "ovr": 71 },
      { "name": "왈테르 센테노", "position": "MF", "ovr": 76 },
      { "name": "마우리시오 솔리스", "position": "MF", "ovr": 73 },
      { "name": "윌머 로페스", "position": "MF", "ovr": 72 },
      { "name": "파울로 완초페", "position": "FW", "ovr": 79 },
      { "name": "롤란도 폰세카", "position": "FW", "ovr": 75 },
      { "name": "롱니 폰세카", "position": "FW", "ovr": 72 }
    ]
  },
  {
    "id": "2002-CRO", "country": "크로아티아", "countryCode": "CRO", "flag": "🇭🇷", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "스티페 플레티코사", "position": "GK", "ovr": 78 },
      { "name": "로베르트 코바치", "position": "DF", "ovr": 79 },
      { "name": "다리오 시미치", "position": "DF", "ovr": 80 },
      { "name": "이고르 투도르", "position": "DF", "ovr": 79 },
      { "name": "스티페 발라반", "position": "DF", "ovr": 74 },
      { "name": "니코 코바치", "position": "MF", "ovr": 79 },
      { "name": "즈보니미르 소르도", "position": "MF", "ovr": 74 },
      { "name": "밀란 라파이치", "position": "MF", "ovr": 78 },
      { "name": "다보르 슈케르", "position": "FW", "ovr": 82 },
      { "name": "알렌 복시치", "position": "FW", "ovr": 80 },
      { "name": "보스코 발라반", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2002-TUN", "country": "튀니지", "countryCode": "TUN", "flag": "🇹🇳", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "알리 부메니젤", "position": "GK", "ovr": 74 },
      { "name": "하템 트라벨시", "position": "DF", "ovr": 76 },
      { "name": "라우프 부지엔", "position": "DF", "ovr": 72 },
      { "name": "카릴 자이뎀", "position": "DF", "ovr": 71 },
      { "name": "조마 박카르", "position": "DF", "ovr": 71 },
      { "name": "카이스 가즈리", "position": "MF", "ovr": 72 },
      { "name": "리아드 부아지지", "position": "MF", "ovr": 74 },
      { "name": "지아드 자지리", "position": "MF", "ovr": 73 },
      { "name": "알리 자이툰", "position": "FW", "ovr": 73 },
      { "name": "압델하미드 헤르가스", "position": "FW", "ovr": 72 },
      { "name": "하산 가브시", "position": "FW", "ovr": 72 }
    ]
  },
  {
    "id": "2002-POR", "country": "포르투갈", "countryCode": "POR", "flag": "🇵🇹", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "비토르 바이아", "position": "GK", "ovr": 82 },
      { "name": "베투", "position": "DF", "ovr": 76 },
      { "name": "페르난두 코우투", "position": "DF", "ovr": 82 },
      { "name": "조르제 코스타", "position": "DF", "ovr": 80 },
      { "name": "후이 조르제", "position": "DF", "ovr": 78 },
      { "name": "파울루 벤투", "position": "MF", "ovr": 78 },
      { "name": "루이스 피구", "position": "MF", "ovr": 90 },
      { "name": "후이 코스타", "position": "MF", "ovr": 86 },
      { "name": "조앙 핀투", "position": "FW", "ovr": 80 },
      { "name": "파울레타", "position": "FW", "ovr": 84 },
      { "name": "누누 고메스", "position": "FW", "ovr": 82 }
    ]
  },
  {
    "id": "2002-POL", "country": "폴란드", "countryCode": "POL", "flag": "🇵🇱", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "예지 두덱", "position": "GK", "ovr": 82 },
      { "name": "토마시 바우도흐", "position": "DF", "ovr": 77 },
      { "name": "토마시 바우코비아크", "position": "DF", "ovr": 74 },
      { "name": "야체크 바크", "position": "DF", "ovr": 76 },
      { "name": "미하우 주에크", "position": "DF", "ovr": 73 },
      { "name": "라도스와프 칼루지니", "position": "MF", "ovr": 76 },
      { "name": "표트르 시비에르체프스키", "position": "MF", "ovr": 75 },
      { "name": "야체크 크시노베크", "position": "MF", "ovr": 74 },
      { "name": "마치에이 주라프스키", "position": "FW", "ovr": 76 },
      { "name": "엠마누엘 올리사데베", "position": "FW", "ovr": 77 },
      { "name": "파베우 크리샤워비치", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2002-FRA", "country": "프랑스", "countryCode": "FRA", "flag": "🇫🇷", "year": 2002, "result": "조별리그",
    "players": [
      { "name": "파비앵 바르테즈", "position": "GK", "ovr": 85 },
      { "name": "릴리앙 튀랑", "position": "DF", "ovr": 86 },
      { "name": "마르셀 드사이", "position": "DF", "ovr": 85 },
      { "name": "프랑크 르뵈프", "position": "DF", "ovr": 81 },
      { "name": "비셴테 리자라쥐", "position": "DF", "ovr": 84 },
      { "name": "파트리크 비에라", "position": "MF", "ovr": 88 },
      { "name": "클로드 마켈렐레", "position": "MF", "ovr": 85 },
      { "name": "지네딘 지단", "position": "MF", "ovr": 93 },
      { "name": "티에리 앙리", "position": "FW", "ovr": 89 },
      { "name": "다비드 트레제게", "position": "FW", "ovr": 85 },
      { "name": "지브릴 시세", "position": "FW", "ovr": 79 }
    ]
  },
  {
    "id": "2002-KOR", "country": "대한민국", "countryCode": "KOR", "flag": "🇰🇷", "year": 2002, "result": "4위",
    "players": [
      { "name": "이운재", "position": "GK", "ovr": 78 },
      { "name": "송종국", "position": "DF", "ovr": 76 },
      { "name": "최진철", "position": "DF", "ovr": 77 },
      { "name": "홍명보", "position": "DF", "ovr": 82 },
      { "name": "김태영", "position": "DF", "ovr": 75 },
      { "name": "김남일", "position": "MF", "ovr": 78 },
      { "name": "유상철", "position": "MF", "ovr": 79 },
      { "name": "박지성", "position": "MF", "ovr": 80 },
      { "name": "설기현", "position": "FW", "ovr": 76 },
      { "name": "안정환", "position": "FW", "ovr": 79 },
      { "name": "황선홍", "position": "FW", "ovr": 78 }
    ]
  },
  /* ===================== 2006 ===================== */
  {
    "id": "2006-ITA", "country": "이탈리아", "countryCode": "ITA", "flag": "🇮🇹", "year": 2006, "result": "우승",
    "players": [
      { "name": "잔루이지 부폰", "position": "GK", "ovr": 89 },
      { "name": "잠브로타", "position": "DF", "ovr": 84 },
      { "name": "칸나바로", "position": "DF", "ovr": 88 },
      { "name": "마테라치", "position": "DF", "ovr": 81 },
      { "name": "그로소", "position": "DF", "ovr": 79 },
      { "name": "가투소", "position": "MF", "ovr": 82 },
      { "name": "피를로", "position": "MF", "ovr": 87 },
      { "name": "페로타", "position": "MF", "ovr": 79 },
      { "name": "토티", "position": "FW", "ovr": 86 },
      { "name": "루카 토니", "position": "FW", "ovr": 81 },
      { "name": "카모라네시", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2006-FRA", "country": "프랑스", "countryCode": "FRA", "flag": "🇫🇷", "year": 2006, "result": "준우승",
    "players": [
      { "name": "파비앵 바르테즈", "position": "GK", "ovr": 83 },
      { "name": "릴리앙 튀랑", "position": "DF", "ovr": 85 },
      { "name": "윌리암 갈라스", "position": "DF", "ovr": 83 },
      { "name": "에리크 아비달", "position": "DF", "ovr": 80 },
      { "name": "윌리 사뇰", "position": "DF", "ovr": 80 },
      { "name": "지네딘 지단", "position": "MF", "ovr": 93 },
      { "name": "파트리크 비에이라", "position": "MF", "ovr": 87 },
      { "name": "클로드 마켈렐레", "position": "MF", "ovr": 85 },
      { "name": "프랑크 리베리", "position": "FW", "ovr": 82 },
      { "name": "티에리 앙리", "position": "FW", "ovr": 91 },
      { "name": "플로랑 말루다", "position": "FW", "ovr": 81 }
    ]
  },
  {
    "id": "2006-GER", "country": "독일", "countryCode": "GER", "flag": "🇩🇪", "year": 2006, "result": "3위",
    "players": [
      { "name": "옌스 레만", "position": "GK", "ovr": 84 },
      { "name": "필립 람", "position": "DF", "ovr": 82 },
      { "name": "페르 메르테자커", "position": "DF", "ovr": 79 },
      { "name": "크리스토프 메첼더", "position": "DF", "ovr": 78 },
      { "name": "아르네 프리드리히", "position": "DF", "ovr": 77 },
      { "name": "미하엘 발락", "position": "MF", "ovr": 88 },
      { "name": "토르스텐 프링스", "position": "MF", "ovr": 81 },
      { "name": "바스티안 슈바인슈타이거", "position": "MF", "ovr": 82 },
      { "name": "루카스 포돌스키", "position": "FW", "ovr": 82 },
      { "name": "미로슬라프 클로제", "position": "FW", "ovr": 86 },
      { "name": "베른트 슈나이더", "position": "FW", "ovr": 79 }
    ]
  },
  {
    "id": "2006-POR", "country": "포르투갈", "countryCode": "POR", "flag": "🇵🇹", "year": 2006, "result": "4위",
    "players": [
      { "name": "히카르두", "position": "GK", "ovr": 81 },
      { "name": "히카르두 카르발류", "position": "DF", "ovr": 85 },
      { "name": "파울루 페레이라", "position": "DF", "ovr": 80 },
      { "name": "페르난두 메이라", "position": "DF", "ovr": 78 },
      { "name": "누누 발렌트", "position": "DF", "ovr": 76 },
      { "name": "데쿠", "position": "MF", "ovr": 86 },
      { "name": "마니시", "position": "MF", "ovr": 80 },
      { "name": "코스티냐", "position": "MF", "ovr": 78 },
      { "name": "루이스 피구", "position": "FW", "ovr": 87 },
      { "name": "크리스티아누 호날두", "position": "FW", "ovr": 84 },
      { "name": "파울레타", "position": "FW", "ovr": 81 }
    ]
  },
  {
    "id": "2006-BRA", "country": "브라질", "countryCode": "BRA", "flag": "🇧🇷", "year": 2006, "result": "8강",
    "players": [
      { "name": "지다", "position": "GK", "ovr": 84 },
      { "name": "카푸", "position": "DF", "ovr": 82 },
      { "name": "호베르투 카를루스", "position": "DF", "ovr": 85 },
      { "name": "루시우", "position": "DF", "ovr": 86 },
      { "name": "주앙", "position": "DF", "ovr": 80 },
      { "name": "에메르송", "position": "MF", "ovr": 81 },
      { "name": "제 호베르투", "position": "MF", "ovr": 81 },
      { "name": "카카", "position": "MF", "ovr": 90 },
      { "name": "호나우지뉴", "position": "FW", "ovr": 94 },
      { "name": "호나우두", "position": "FW", "ovr": 90 },
      { "name": "아드리아누", "position": "FW", "ovr": 85 }
    ]
  },
  {
    "id": "2006-ARG", "country": "아르헨티나", "countryCode": "ARG", "flag": "🇦🇷", "year": 2006, "result": "8강",
    "players": [
      { "name": "로베르토 아본단시에리", "position": "GK", "ovr": 80 },
      { "name": "로베르토 아얄라", "position": "DF", "ovr": 84 },
      { "name": "가브리엘 하인체", "position": "DF", "ovr": 82 },
      { "name": "파비안 코로아드인", "position": "DF", "ovr": 76 },
      { "name": "후안 파블로 소린", "position": "DF", "ovr": 80 },
      { "name": "후안 로만 리켈메", "position": "MF", "ovr": 87 },
      { "name": "에스테반 캄비아소", "position": "MF", "ovr": 82 },
      { "name": "막시 로드리게스", "position": "MF", "ovr": 81 },
      { "name": "에르난 크레스포", "position": "FW", "ovr": 85 },
      { "name": "하비에르 사비올라", "position": "FW", "ovr": 81 },
      { "name": "카를로스 테베스", "position": "FW", "ovr": 83 }
    ]
  },
  {
    "id": "2006-UKR", "country": "우크라이나", "countryCode": "UKR", "flag": "🇺🇦", "year": 2006, "result": "8강",
    "players": [
      { "name": "올렉산드르 쇼우코우스키", "position": "GK", "ovr": 78 },
      { "name": "안드리 루신", "position": "DF", "ovr": 75 },
      { "name": "블라디슬라프 바첸코", "position": "DF", "ovr": 74 },
      { "name": "안드리 네스마치니", "position": "DF", "ovr": 74 },
      { "name": "올레흐 후사예우", "position": "DF", "ovr": 75 },
      { "name": "아나톨리 티모슈크", "position": "MF", "ovr": 81 },
      { "name": "올레흐 고무뉵", "position": "MF", "ovr": 75 },
      { "name": "막심 칼리니첸코", "position": "MF", "ovr": 77 },
      { "name": "안드리 셰우첸코", "position": "FW", "ovr": 89 },
      { "name": "안드리 보로닌", "position": "FW", "ovr": 78 },
      { "name": "세르히 레브로우", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2006-ENG", "country": "잉글랜드", "countryCode": "ENG", "flag": "🇬🇧", "year": 2006, "result": "8강",
    "players": [
      { "name": "폴 로빈슨", "position": "GK", "ovr": 80 },
      { "name": "게리 네빌", "position": "DF", "ovr": 81 },
      { "name": "애슐리 콜", "position": "DF", "ovr": 84 },
      { "name": "존 테리", "position": "DF", "ovr": 87 },
      { "name": "리오 퍼디낸드", "position": "DF", "ovr": 86 },
      { "name": "데이비드 베컴", "position": "MF", "ovr": 86 },
      { "name": "스티븐 제라드", "position": "MF", "ovr": 88 },
      { "name": "프랭크 램파드", "position": "MF", "ovr": 87 },
      { "name": "조 콜", "position": "FW", "ovr": 81 },
      { "name": "웨인 루니", "position": "FW", "ovr": 86 },
      { "name": "마이클 오언", "position": "FW", "ovr": 84 }
    ]
  },
  {
    "id": "2006-GHA", "country": "가나", "countryCode": "GHA", "flag": "🇬🇭", "year": 2006, "result": "16강",
    "players": [
      { "name": "리처드 킹슨", "position": "GK", "ovr": 76 },
      { "name": "존 멘사", "position": "DF", "ovr": 79 },
      { "name": "새뮤얼 쿠포", "position": "DF", "ovr": 76 },
      { "name": "오토 아도", "position": "DF", "ovr": 73 },
      { "name": "하비브 모하메드", "position": "DF", "ovr": 73 },
      { "name": "마이클 에시엔", "position": "MF", "ovr": 86 },
      { "name": "스테펀 아피아", "position": "MF", "ovr": 80 },
      { "name": "술리 문타리", "position": "MF", "ovr": 79 },
      { "name": "아사모아 기안", "position": "FW", "ovr": 80 },
      { "name": "마티아 사노", "position": "FW", "ovr": 74 },
      { "name": "데르크 보아텡", "position": "FW", "ovr": 73 }
    ]
  },
  {
    "id": "2006-NED", "country": "네덜란드", "countryCode": "NED", "flag": "🇳🇱", "year": 2006, "result": "16강",
    "players": [
      { "name": "에드빈 판데르사르", "position": "GK", "ovr": 86 },
      { "name": "조반니 판브롱크호르스트", "position": "DF", "ovr": 80 },
      { "name": "안드레 오이여르", "position": "DF", "ovr": 79 },
      { "name": "윌프레트 보우마", "position": "DF", "ovr": 77 },
      { "name": "칼레드 불라루즈", "position": "DF", "ovr": 76 },
      { "name": "필립 코퀴", "position": "MF", "ovr": 83 },
      { "name": "마르크 판봄멜", "position": "MF", "ovr": 81 },
      { "name": "라파엘 판데르파르트", "position": "MF", "ovr": 83 },
      { "name": "아르연 로번", "position": "FW", "ovr": 86 },
      { "name": "루드 판니스텔로이", "position": "FW", "ovr": 87 },
      { "name": "데니 란트사트", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2006-MEX", "country": "멕시코", "countryCode": "MEX", "flag": "🇲🇽", "year": 2006, "result": "16강",
    "players": [
      { "name": "오스왈도 산체스", "position": "GK", "ovr": 80 },
      { "name": "라파엘 마르케스", "position": "DF", "ovr": 84 },
      { "name": "카를로스 살시도", "position": "DF", "ovr": 78 },
      { "name": "마리오 멘데스", "position": "DF", "ovr": 75 },
      { "name": "리카르도 오소리오", "position": "DF", "ovr": 77 },
      { "name": "파벨 파르도", "position": "MF", "ovr": 80 },
      { "name": "헤라르도 토라도", "position": "MF", "ovr": 77 },
      { "name": "루이스 페레스", "position": "MF", "ovr": 76 },
      { "name": "구티에레스 (쿠아우테목 블랑코)", "position": "FW", "ovr": 81 },
      { "name": "하레드 보르헤티", "position": "FW", "ovr": 80 },
      { "name": "프란시스코 폰세카", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2006-SWE", "country": "스웨덴", "countryCode": "SWE", "flag": "🇸🇪", "year": 2006, "result": "16강",
    "players": [
      { "name": "안드레아스 이삭손", "position": "GK", "ovr": 79 },
      { "name": "올로프 멜베리", "position": "DF", "ovr": 80 },
      { "name": "테디 루치치", "position": "DF", "ovr": 76 },
      { "name": "에리크 에들룬드 (에딘손)", "position": "DF", "ovr": 74 },
      { "name": "에리크 함렌 (니클라스 알렉산데르손)", "position": "DF", "ovr": 75 },
      { "name": "안데르스 스벤손", "position": "MF", "ovr": 78 },
      { "name": "토비아스 린데로트", "position": "MF", "ovr": 76 },
      { "name": "프레드리크 융베리", "position": "MF", "ovr": 83 },
      { "name": "헨리크 라르손", "position": "FW", "ovr": 84 },
      { "name": "즐라탄 이브라히모비치", "position": "FW", "ovr": 85 },
      { "name": "마르쿠스 알베크", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2006-SUI", "country": "스위스", "countryCode": "SUI", "flag": "🇨🇭", "year": 2006, "result": "16강",
    "players": [
      { "name": "파스칼 추베르뷜러", "position": "GK", "ovr": 79 },
      { "name": "필리프 센데로스", "position": "DF", "ovr": 78 },
      { "name": "파트리크 뮐러", "position": "DF", "ovr": 77 },
      { "name": "요한 폰란텐", "position": "DF", "ovr": 75 },
      { "name": "루도비크 마냉", "position": "DF", "ovr": 74 },
      { "name": "요한 폴겐펜트", "position": "MF", "ovr": 75 },
      { "name": "라파엘 비킬", "position": "MF", "ovr": 76 },
      { "name": "트랑킬로 바르네타", "position": "MF", "ovr": 79 },
      { "name": "알렉산더 프라이", "position": "FW", "ovr": 81 },
      { "name": "하칸 야킨", "position": "FW", "ovr": 77 },
      { "name": "마르코 슈트렐러", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2006-ESP", "country": "스페인", "countryCode": "ESP", "flag": "🇪🇸", "year": 2006, "result": "16강",
    "players": [
      { "name": "이케르 카시야스", "position": "GK", "ovr": 88 },
      { "name": "카를레스 푸욜", "position": "DF", "ovr": 85 },
      { "name": "세르히오 라모스", "position": "DF", "ovr": 80 },
      { "name": "파블로 사발레타 (마르체나)", "position": "DF", "ovr": 78 },
      { "name": "미첼 살가도", "position": "DF", "ovr": 79 },
      { "name": "차비 에르난데스", "position": "MF", "ovr": 85 },
      { "name": "사비 알론소", "position": "MF", "ovr": 83 },
      { "name": "마르코스 세나", "position": "MF", "ovr": 80 },
      { "name": "다비드 비야", "position": "FW", "ovr": 83 },
      { "name": "페르난도 토레스", "position": "FW", "ovr": 84 },
      { "name": "라울 곤살레스", "position": "FW", "ovr": 84 }
    ]
  },
  {
    "id": "2006-ECU", "country": "에콰도르", "countryCode": "ECU", "flag": "🇪🇨", "year": 2006, "result": "16강",
    "players": [
      { "name": "크리스티안 모라", "position": "GK", "ovr": 75 },
      { "name": "이반 우르타도", "position": "DF", "ovr": 76 },
      { "name": "지오바니 에스피노사", "position": "DF", "ovr": 74 },
      { "name": "울리세스 데라크루스", "position": "DF", "ovr": 75 },
      { "name": "네이세르 레예스카르데나스", "position": "DF", "ovr": 73 },
      { "name": "에딘손 멘데스", "position": "MF", "ovr": 75 },
      { "name": "루이스 발렌시아", "position": "MF", "ovr": 77 },
      { "name": "세군도 카스티요", "position": "MF", "ovr": 74 },
      { "name": "아구스틴 델가도", "position": "FW", "ovr": 78 },
      { "name": "카를로스 테노리오", "position": "FW", "ovr": 76 },
      { "name": "이반 카비에데스", "position": "FW", "ovr": 75 }
    ]
  },
  {
    "id": "2006-AUS", "country": "호주", "countryCode": "AUS", "flag": "🇦🇺", "year": 2006, "result": "16강",
    "players": [
      { "name": "마크 슈워처", "position": "GK", "ovr": 80 },
      { "name": "루카스 닐", "position": "DF", "ovr": 78 },
      { "name": "크레이그 무어", "position": "DF", "ovr": 77 },
      { "name": "스콧 치퍼필드", "position": "DF", "ovr": 75 },
      { "name": "스탠 라자리디스", "position": "DF", "ovr": 75 },
      { "name": "팀 케이힐", "position": "MF", "ovr": 81 },
      { "name": "마크 비두카", "position": "MF", "ovr": 81 },
      { "name": "브렛 에머튼", "position": "MF", "ovr": 78 },
      { "name": "해리 큐얼", "position": "FW", "ovr": 80 },
      { "name": "조시 케네디", "position": "FW", "ovr": 73 },
      { "name": "존 알로이시", "position": "FW", "ovr": 75 }
    ]
  },
  {
    "id": "2006-KOR", "country": "대한민국", "countryCode": "KOR", "flag": "🇰🇷", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "이운재", "position": "GK", "ovr": 78 },
      { "name": "최진철", "position": "DF", "ovr": 75 },
      { "name": "김진규", "position": "DF", "ovr": 75 },
      { "name": "김영철", "position": "DF", "ovr": 74 },
      { "name": "이영표", "position": "DF", "ovr": 79 },
      { "name": "박지성", "position": "MF", "ovr": 83 },
      { "name": "김남일", "position": "MF", "ovr": 77 },
      { "name": "이호", "position": "MF", "ovr": 74 },
      { "name": "이천수", "position": "FW", "ovr": 77 },
      { "name": "안정환", "position": "FW", "ovr": 79 },
      { "name": "조재진", "position": "FW", "ovr": 75 }
    ]
  },
  {
    "id": "2006-USA", "country": "미국", "countryCode": "USA", "flag": "🇺🇸", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "케이시 켈러", "position": "GK", "ovr": 79 },
      { "name": "오갸 챈들러 (스티브 셰리)", "position": "DF", "ovr": 73 },
      { "name": "에디 포프", "position": "DF", "ovr": 76 },
      { "name": "오귀치 오녜우", "position": "DF", "ovr": 78 },
      { "name": "스티브 체룬돌로", "position": "DF", "ovr": 75 },
      { "name": "클라우디오 레이나", "position": "MF", "ovr": 78 },
      { "name": "파블로 마스트로에니", "position": "MF", "ovr": 74 },
      { "name": "보비 콘비", "position": "MF", "ovr": 75 },
      { "name": "디마커스 비즐리", "position": "FW", "ovr": 77 },
      { "name": "랜던 도노반", "position": "FW", "ovr": 80 },
      { "name": "브라이언 맥브라이드", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2006-KSA", "country": "사우디아라비아", "countryCode": "KSA", "flag": "🇸🇦", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "마브루크 자이드", "position": "GK", "ovr": 72 },
      { "name": "후사인 술라이마니", "position": "DF", "ovr": 70 },
      { "name": "레둔 알아와다", "position": "DF", "ovr": 70 },
      { "name": "함자 이드리스", "position": "DF", "ovr": 70 },
      { "name": "압둘라 술라이만", "position": "DF", "ovr": 70 },
      { "name": "모하메드 노르", "position": "MF", "ovr": 74 },
      { "name": "오마르 알갈리", "position": "MF", "ovr": 71 },
      { "name": "사우드 카리리", "position": "MF", "ovr": 72 },
      { "name": "사미 알자베르", "position": "FW", "ovr": 76 },
      { "name": "야세르 알카타니", "position": "FW", "ovr": 75 },
      { "name": "마레크 모하메드", "position": "FW", "ovr": 71 }
    ]
  },
  {
    "id": "2006-SCG", "country": "세르비아 몬테네그로", "countryCode": "SCG", "flag": "🇷🇸", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "드라간 자이치", "position": "GK", "ovr": 76 },
      { "name": "네마냐 비디치", "position": "DF", "ovr": 84 },
      { "name": "믈라덴 크르스타이치", "position": "DF", "ovr": 79 },
      { "name": "고란 가브란치치", "position": "DF", "ovr": 75 },
      { "name": "이반 두디치", "position": "DF", "ovr": 73 },
      { "name": "데얀 스탄코비치", "position": "MF", "ovr": 82 },
      { "name": "이고르 두리치", "position": "MF", "ovr": 74 },
      { "name": "알렉산다르 루코비치", "position": "MF", "ovr": 74 },
      { "name": "사보 밀로셰비치", "position": "FW", "ovr": 78 },
      { "name": "마테야 케즈만", "position": "FW", "ovr": 78 },
      { "name": "다니얼 류보야", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2006-ANG", "country": "앙골라", "countryCode": "ANG", "flag": "🇦🇴", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "주앙 히카르두", "position": "GK", "ovr": 72 },
      { "name": "쿠스토디우", "position": "DF", "ovr": 72 },
      { "name": "잠부", "position": "DF", "ovr": 71 },
      { "name": "칼리", "position": "DF", "ovr": 72 },
      { "name": "로코", "position": "DF", "ovr": 71 },
      { "name": "안드레", "position": "MF", "ovr": 73 },
      { "name": "멘두아", "position": "MF", "ovr": 72 },
      { "name": "지우베르투", "position": "MF", "ovr": 72 },
      { "name": "아쿠아", "position": "FW", "ovr": 74 },
      { "name": "파브리세", "position": "FW", "ovr": 73 },
      { "name": "프레두", "position": "FW", "ovr": 73 }
    ]
  },
  {
    "id": "2006-IRN", "country": "이란", "countryCode": "IRN", "flag": "🇮🇷", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "에브라힘 미르자푸르", "position": "GK", "ovr": 73 },
      { "name": "야히아 골모하마디", "position": "DF", "ovr": 74 },
      { "name": "라힘 자히비", "position": "DF", "ovr": 72 },
      { "name": "모하마드 노스라티", "position": "DF", "ovr": 72 },
      { "name": "메흐디 마다비키아", "position": "DF", "ovr": 77 },
      { "name": "자바드 네쿠남", "position": "MF", "ovr": 76 },
      { "name": "안드라니크 테이무리안", "position": "MF", "ovr": 74 },
      { "name": "페리둔 자딘", "position": "MF", "ovr": 73 },
      { "name": "알리 카리미", "position": "FW", "ovr": 79 },
      { "name": "알리 다에이", "position": "FW", "ovr": 78 },
      { "name": "바히드 하셰미안", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2006-JPN", "country": "일본", "countryCode": "JPN", "flag": "🇯🇵", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "가와구치 요시카쓰", "position": "GK", "ovr": 77 },
      { "name": "나카타 고지", "position": "DF", "ovr": 74 },
      { "name": "미야모토 쓰네야스", "position": "DF", "ovr": 76 },
      { "name": "다나카 마르쿠스 툴리오", "position": "DF", "ovr": 74 },
      { "name": "가토 가즈유키 (산토스 알레산드로)", "position": "DF", "ovr": 74 },
      { "name": "나카타 히데토시", "position": "MF", "ovr": 82 },
      { "name": "나카무라 슌스케", "position": "MF", "ovr": 82 },
      { "name": "후쿠니시 다카시", "position": "MF", "ovr": 75 },
      { "name": "야나기사와 아쓰시", "position": "FW", "ovr": 75 },
      { "name": "다카하라 나오히로", "position": "FW", "ovr": 77 },
      { "name": "오노 신지", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2006-CZE", "country": "체코", "countryCode": "CZE", "flag": "🇨🇿", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "페트르 체흐", "position": "GK", "ovr": 88 },
      { "name": "토마시 우이팔루시", "position": "DF", "ovr": 78 },
      { "name": "다비트 로젠랄", "position": "DF", "ovr": 77 },
      { "name": "즈데네크 그리게라", "position": "DF", "ovr": 77 },
      { "name": "마레크 얀쿨로프스키", "position": "DF", "ovr": 77 },
      { "name": "파벨 네드베드", "position": "MF", "ovr": 86 },
      { "name": "토마시 갈라세크", "position": "MF", "ovr": 76 },
      { "name": "카렐 포보르스키", "position": "MF", "ovr": 78 },
      { "name": "토마시 로시츠키", "position": "FW", "ovr": 83 },
      { "name": "얀 콜레르", "position": "FW", "ovr": 80 },
      { "name": "밀란 바로시", "position": "FW", "ovr": 80 }
    ]
  },
  {
    "id": "2006-CRC", "country": "코스타리카", "countryCode": "CRC", "flag": "🇨🇷", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "호세 프란시스코 포라스", "position": "GK", "ovr": 73 },
      { "name": "루이스 마린", "position": "DF", "ovr": 73 },
      { "name": "히카르도 곤살레스", "position": "DF", "ovr": 72 },
      { "name": "헤르빈 솔레이", "position": "DF", "ovr": 71 },
      { "name": "미카엘 우만냐", "position": "DF", "ovr": 72 },
      { "name": "발테르 센테노", "position": "MF", "ovr": 75 },
      { "name": "크리스티안 볼라뇨스", "position": "MF", "ovr": 74 },
      { "name": "다니 폰세카", "position": "MF", "ovr": 74 },
      { "name": "파울로 완초페", "position": "FW", "ovr": 78 },
      { "name": "로날드 고메스", "position": "FW", "ovr": 73 },
      { "name": "알바로 사보리오", "position": "FW", "ovr": 73 }
    ]
  },
  {
    "id": "2006-CIV", "country": "코트디부아르", "countryCode": "CIV", "flag": "🇨🇮", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "장자크 티지에", "position": "GK", "ovr": 74 },
      { "name": "콜로 투레", "position": "DF", "ovr": 82 },
      { "name": "아루나 디네인", "position": "DF", "ovr": 76 },
      { "name": "에마뉘엘 에부에", "position": "DF", "ovr": 78 },
      { "name": "블레즈 콘노", "position": "DF", "ovr": 73 },
      { "name": "야야 투레", "position": "MF", "ovr": 81 },
      { "name": "디디에 조코라", "position": "MF", "ovr": 78 },
      { "name": "기 데메", "position": "MF", "ovr": 74 },
      { "name": "디디에 드로그바", "position": "FW", "ovr": 87 },
      { "name": "아루나 코네", "position": "FW", "ovr": 77 },
      { "name": "보나방튀르 칼루", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2006-CRO", "country": "크로아티아", "countryCode": "CRO", "flag": "🇭🇷", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "스티페 플레티코사", "position": "GK", "ovr": 78 },
      { "name": "다리오 시미치", "position": "DF", "ovr": 78 },
      { "name": "로베르트 코바치", "position": "DF", "ovr": 77 },
      { "name": "요시프 시무니치", "position": "DF", "ovr": 77 },
      { "name": "마르코 바비치", "position": "DF", "ovr": 74 },
      { "name": "니코 코바치", "position": "MF", "ovr": 78 },
      { "name": "니코 크란차르", "position": "MF", "ovr": 78 },
      { "name": "다리오 스르나", "position": "MF", "ovr": 80 },
      { "name": "이비차 올리치", "position": "FW", "ovr": 78 },
      { "name": "다도 프르소", "position": "FW", "ovr": 78 },
      { "name": "이고르 투도르", "position": "FW", "ovr": 75 }
    ]
  },
  {
    "id": "2006-TOG", "country": "토고", "countryCode": "TOG", "flag": "🇹🇬", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "코시 아가사", "position": "GK", "ovr": 71 },
      { "name": "장폴 아블로", "position": "DF", "ovr": 70 },
      { "name": "다레 니발리", "position": "DF", "ovr": 70 },
      { "name": "에리크 아콜로", "position": "DF", "ovr": 70 },
      { "name": "마사미수 차칼라", "position": "DF", "ovr": 70 },
      { "name": "알라키 로마우", "position": "MF", "ovr": 72 },
      { "name": "양키 아발로", "position": "MF", "ovr": 71 },
      { "name": "모하메드 칸데르", "position": "MF", "ovr": 72 },
      { "name": "에마뉘엘 아데바요르", "position": "FW", "ovr": 80 },
      { "name": "쿠바자 마웨나", "position": "FW", "ovr": 71 },
      { "name": "오쿠숨바 살리프", "position": "FW", "ovr": 70 }
    ]
  },
  {
    "id": "2006-TUN", "country": "튀니지", "countryCode": "TUN", "flag": "🇹🇳", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "알리 부멘젤", "position": "GK", "ovr": 73 },
      { "name": "카림 하가위", "position": "DF", "ovr": 72 },
      { "name": "라드하 자이디", "position": "DF", "ovr": 73 },
      { "name": "하템 트라벨시", "position": "DF", "ovr": 76 },
      { "name": "안위스 아야리", "position": "DF", "ovr": 72 },
      { "name": "리야드 부아지지", "position": "MF", "ovr": 74 },
      { "name": "메디 나프티", "position": "MF", "ovr": 73 },
      { "name": "아데모 미스카위", "position": "MF", "ovr": 72 },
      { "name": "지에드 자지리", "position": "FW", "ovr": 75 },
      { "name": "하이켈 게마미디아", "position": "FW", "ovr": 73 },
      { "name": "이삼 제마", "position": "FW", "ovr": 75 }
    ]
  },
  {
    "id": "2006-TRI", "country": "트리니다드 토바고", "countryCode": "TRI", "flag": "🇹🇹", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "샤카 히슬롭", "position": "GK", "ovr": 74 },
      { "name": "에이번 존", "position": "DF", "ovr": 71 },
      { "name": "데니스 로런스", "position": "DF", "ovr": 72 },
      { "name": "마빈 앤드루스", "position": "DF", "ovr": 71 },
      { "name": "사일러스 길라쿠스", "position": "DF", "ovr": 70 },
      { "name": "크리스 버치올", "position": "MF", "ovr": 71 },
      { "name": "데니스 라우슨", "position": "MF", "ovr": 71 },
      { "name": "카를로스 에드워즈", "position": "MF", "ovr": 73 },
      { "name": "드와이트 요크", "position": "FW", "ovr": 78 },
      { "name": "스턴 존", "position": "FW", "ovr": 73 },
      { "name": "케니언 코너", "position": "FW", "ovr": 70 }
    ]
  },
  {
    "id": "2006-PAR", "country": "파라과이", "countryCode": "PAR", "flag": "🇵🇾", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "후스토 비야르", "position": "GK", "ovr": 77 },
      { "name": "델리오 톨레도", "position": "DF", "ovr": 74 },
      { "name": "훌리오 세사르 카세레스", "position": "DF", "ovr": 75 },
      { "name": "카를로스 가마라", "position": "DF", "ovr": 78 },
      { "name": "데니스 카니사", "position": "DF", "ovr": 74 },
      { "name": "카를로스 보네트", "position": "MF", "ovr": 74 },
      { "name": "카를로스 파레데스", "position": "MF", "ovr": 75 },
      { "name": "에두아르도 사발라", "position": "MF", "ovr": 73 },
      { "name": "로케 산타크루스", "position": "FW", "ovr": 80 },
      { "name": "넬손 발데스", "position": "FW", "ovr": 77 },
      { "name": "호세 카르도소", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2006-POL", "country": "폴란드", "countryCode": "POL", "flag": "🇵🇱", "year": 2006, "result": "조별리그",
    "players": [
      { "name": "아르투르 보루츠", "position": "GK", "ovr": 79 },
      { "name": "야체크 바숑크", "position": "DF", "ovr": 75 },
      { "name": "마리우시 옙", "position": "DF", "ovr": 75 },
      { "name": "토마시 클로스", "position": "DF", "ovr": 74 },
      { "name": "미하우 잔코프스키", "position": "DF", "ovr": 72 },
      { "name": "예지 두데크 (라돔스키)", "position": "MF", "ovr": 73 },
      { "name": "라도스와프 소비에라이", "position": "MF", "ovr": 74 },
      { "name": "다리우시 두트카", "position": "MF", "ovr": 73 },
      { "name": "마치에이 주레프스키", "position": "FW", "ovr": 75 },
      { "name": "에브제니우시 폴란스키", "position": "FW", "ovr": 73 },
      { "name": "토마시 프란코프스키", "position": "FW", "ovr": 76 }
    ]
  },
  /* ===================== 2010 ===================== */
  {
    "id": "2010-ESP", "country": "스페인", "countryCode": "ESP", "flag": "🇪🇸", "year": 2010, "result": "우승",
    "players": [
      { "name": "이케르 카시야스", "position": "GK", "ovr": 88 },
      { "name": "세르히오 라모스", "position": "DF", "ovr": 85 },
      { "name": "제라르 피케", "position": "DF", "ovr": 85 },
      { "name": "카를레스 푸욜", "position": "DF", "ovr": 85 },
      { "name": "카프데빌라", "position": "DF", "ovr": 79 },
      { "name": "세르히오 부스케츠", "position": "MF", "ovr": 83 },
      { "name": "차비 알론소", "position": "MF", "ovr": 84 },
      { "name": "차비", "position": "MF", "ovr": 90 },
      { "name": "다비드 비야", "position": "FW", "ovr": 88 },
      { "name": "이니에스타", "position": "FW", "ovr": 89 },
      { "name": "페드로", "position": "FW", "ovr": 80 }
    ]
  },
  {
    "id": "2010-NED", "country": "네덜란드", "countryCode": "NED", "flag": "🇳🇱", "year": 2010, "result": "준우승",
    "players": [
      { "name": "스테켈렌뷔르흐", "position": "GK", "ovr": 79 },
      { "name": "판 데르 빌", "position": "DF", "ovr": 77 },
      { "name": "헤이팅아", "position": "DF", "ovr": 79 },
      { "name": "마타이센", "position": "DF", "ovr": 78 },
      { "name": "판 브롱크호르스트", "position": "DF", "ovr": 80 },
      { "name": "판 봄멜", "position": "MF", "ovr": 81 },
      { "name": "더 용", "position": "MF", "ovr": 80 },
      { "name": "스네이더르", "position": "MF", "ovr": 88 },
      { "name": "아르연 로번", "position": "FW", "ovr": 89 },
      { "name": "판 페르시", "position": "FW", "ovr": 85 },
      { "name": "카윗", "position": "FW", "ovr": 79 }
    ]
  },
  {
    "id": "2010-GER", "country": "독일", "countryCode": "GER", "flag": "🇩🇪", "year": 2010, "result": "3위",
    "players": [
      { "name": "마누엘 노이어", "position": "GK", "ovr": 86 },
      { "name": "필리프 람", "position": "DF", "ovr": 88 },
      { "name": "페어 메르테자커", "position": "DF", "ovr": 81 },
      { "name": "아르네 프리드리히", "position": "DF", "ovr": 78 },
      { "name": "홀거 바트슈투버", "position": "DF", "ovr": 78 },
      { "name": "바스티안 슈바인슈타이거", "position": "MF", "ovr": 88 },
      { "name": "사미 케디라", "position": "MF", "ovr": 82 },
      { "name": "메수트 외질", "position": "MF", "ovr": 85 },
      { "name": "토마스 뮐러", "position": "FW", "ovr": 85 },
      { "name": "미로슬라프 클로제", "position": "FW", "ovr": 85 },
      { "name": "루카스 포돌스키", "position": "FW", "ovr": 83 }
    ]
  },
  {
    "id": "2010-URU", "country": "우루과이", "countryCode": "URU", "flag": "🇺🇾", "year": 2010, "result": "4위",
    "players": [
      { "name": "페르난도 무슬레라", "position": "GK", "ovr": 80 },
      { "name": "막시 페레이라", "position": "DF", "ovr": 79 },
      { "name": "디에고 루가노", "position": "DF", "ovr": 81 },
      { "name": "디에고 고딘", "position": "DF", "ovr": 82 },
      { "name": "마우리시오 빅토리노", "position": "DF", "ovr": 75 },
      { "name": "에히디오 아레발로", "position": "MF", "ovr": 75 },
      { "name": "디에고 페레스", "position": "MF", "ovr": 76 },
      { "name": "알바로 페레이라", "position": "MF", "ovr": 77 },
      { "name": "디에고 포를란", "position": "FW", "ovr": 88 },
      { "name": "루이스 수아레스", "position": "FW", "ovr": 86 },
      { "name": "에딘손 카바니", "position": "FW", "ovr": 82 }
    ]
  },
  {
    "id": "2010-GHA", "country": "가나", "countryCode": "GHA", "flag": "🇬🇭", "year": 2010, "result": "8강",
    "players": [
      { "name": "리처드 킹슨", "position": "GK", "ovr": 76 },
      { "name": "존 판시", "position": "DF", "ovr": 77 },
      { "name": "존 멘사", "position": "DF", "ovr": 78 },
      { "name": "이사크 보르사", "position": "DF", "ovr": 75 },
      { "name": "한스 사르페이", "position": "DF", "ovr": 74 },
      { "name": "케빈프린스 보아텡", "position": "MF", "ovr": 80 },
      { "name": "안드레 아예우", "position": "MF", "ovr": 76 },
      { "name": "스티븐 아피아", "position": "MF", "ovr": 78 },
      { "name": "아사모아 기안", "position": "FW", "ovr": 82 },
      { "name": "쿠아드워 아사모아", "position": "FW", "ovr": 78 },
      { "name": "설리 문타리", "position": "FW", "ovr": 80 }
    ]
  },
  {
    "id": "2010-BRA", "country": "브라질", "countryCode": "BRA", "flag": "🇧🇷", "year": 2010, "result": "8강",
    "players": [
      { "name": "줄리우 세자르", "position": "GK", "ovr": 86 },
      { "name": "마이콩", "position": "DF", "ovr": 85 },
      { "name": "루시우", "position": "DF", "ovr": 85 },
      { "name": "후안", "position": "DF", "ovr": 80 },
      { "name": "미셸 바스토스", "position": "DF", "ovr": 78 },
      { "name": "지우베르투 시우바", "position": "MF", "ovr": 82 },
      { "name": "펠리피 멜루", "position": "MF", "ovr": 79 },
      { "name": "카카", "position": "MF", "ovr": 88 },
      { "name": "호비뉴", "position": "FW", "ovr": 84 },
      { "name": "루이스 파비아누", "position": "FW", "ovr": 83 },
      { "name": "엘라누", "position": "FW", "ovr": 80 }
    ]
  },
  {
    "id": "2010-ARG", "country": "아르헨티나", "countryCode": "ARG", "flag": "🇦🇷", "year": 2010, "result": "8강",
    "players": [
      { "name": "세르히오 로메로", "position": "GK", "ovr": 80 },
      { "name": "마르틴 데미첼리스", "position": "DF", "ovr": 79 },
      { "name": "니콜라스 부르디소", "position": "DF", "ovr": 78 },
      { "name": "가브리엘 에인세", "position": "DF", "ovr": 79 },
      { "name": "니콜라스 오타멘디", "position": "DF", "ovr": 78 },
      { "name": "하비에르 마스체라노", "position": "MF", "ovr": 86 },
      { "name": "앙헬 디마리아", "position": "MF", "ovr": 84 },
      { "name": "막시 로드리게스", "position": "MF", "ovr": 81 },
      { "name": "리오넬 메시", "position": "FW", "ovr": 93 },
      { "name": "곤살로 이과인", "position": "FW", "ovr": 85 },
      { "name": "카를로스 테베스", "position": "FW", "ovr": 86 }
    ]
  },
  {
    "id": "2010-PAR", "country": "파라과이", "countryCode": "PAR", "flag": "🇵🇾", "year": 2010, "result": "8강",
    "players": [
      { "name": "후스토 비야르", "position": "GK", "ovr": 79 },
      { "name": "파울로 다실바", "position": "DF", "ovr": 76 },
      { "name": "안토니오 사나브리아", "position": "DF", "ovr": 74 },
      { "name": "훌리오 세사르 카세레스", "position": "DF", "ovr": 76 },
      { "name": "클라우디오 모렐", "position": "DF", "ovr": 75 },
      { "name": "크리스티안 리베로스", "position": "MF", "ovr": 77 },
      { "name": "엔리케 베라", "position": "MF", "ovr": 75 },
      { "name": "빅토르 카세레스", "position": "MF", "ovr": 74 },
      { "name": "로케 산타크루스", "position": "FW", "ovr": 81 },
      { "name": "넬손 발데스", "position": "FW", "ovr": 78 },
      { "name": "루카스 바리오스", "position": "FW", "ovr": 79 }
    ]
  },
  {
    "id": "2010-KOR", "country": "대한민국", "countryCode": "KOR", "flag": "🇰🇷", "year": 2010, "result": "16강",
    "players": [
      { "name": "정성룡", "position": "GK", "ovr": 77 },
      { "name": "차두리", "position": "DF", "ovr": 77 },
      { "name": "이정수", "position": "DF", "ovr": 76 },
      { "name": "조용형", "position": "DF", "ovr": 75 },
      { "name": "이영표", "position": "DF", "ovr": 80 },
      { "name": "기성용", "position": "MF", "ovr": 80 },
      { "name": "김정우", "position": "MF", "ovr": 75 },
      { "name": "이청용", "position": "MF", "ovr": 81 },
      { "name": "박지성", "position": "FW", "ovr": 84 },
      { "name": "박주영", "position": "FW", "ovr": 79 },
      { "name": "염기훈", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2010-MEX", "country": "멕시코", "countryCode": "MEX", "flag": "🇲🇽", "year": 2010, "result": "16강",
    "players": [
      { "name": "오스카르 페레스", "position": "GK", "ovr": 76 },
      { "name": "라파엘 마르케스", "position": "DF", "ovr": 83 },
      { "name": "리카르도 오소리오", "position": "DF", "ovr": 77 },
      { "name": "카를로스 살시도", "position": "DF", "ovr": 78 },
      { "name": "프란시스코 로드리게스", "position": "DF", "ovr": 76 },
      { "name": "헤라르도 토라도", "position": "MF", "ovr": 77 },
      { "name": "안드레스 과르다도", "position": "MF", "ovr": 79 },
      { "name": "지오바니 도스산토스", "position": "MF", "ovr": 80 },
      { "name": "쿠아우테목 블랑코", "position": "FW", "ovr": 79 },
      { "name": "하비에르 에르난데스", "position": "FW", "ovr": 82 },
      { "name": "카를로스 벨라", "position": "FW", "ovr": 79 }
    ]
  },
  {
    "id": "2010-USA", "country": "미국", "countryCode": "USA", "flag": "🇺🇸", "year": 2010, "result": "16강",
    "players": [
      { "name": "팀 하워드", "position": "GK", "ovr": 83 },
      { "name": "스티브 처런도로", "position": "DF", "ovr": 77 },
      { "name": "오구치 오녜우", "position": "DF", "ovr": 78 },
      { "name": "제이 디머릿", "position": "DF", "ovr": 75 },
      { "name": "카를로스 보카네그라", "position": "DF", "ovr": 78 },
      { "name": "마이클 브래들리", "position": "MF", "ovr": 80 },
      { "name": "리카르도 클라크", "position": "MF", "ovr": 74 },
      { "name": "클린트 뎀프시", "position": "MF", "ovr": 82 },
      { "name": "랜던 도노반", "position": "FW", "ovr": 83 },
      { "name": "조지 알티도어", "position": "FW", "ovr": 77 },
      { "name": "로비 핀들리", "position": "FW", "ovr": 72 }
    ]
  },
  {
    "id": "2010-SVK", "country": "슬로바키아", "countryCode": "SVK", "flag": "🇸🇰", "year": 2010, "result": "16강",
    "players": [
      { "name": "얀 무하", "position": "GK", "ovr": 76 },
      { "name": "페테르 페카리크", "position": "DF", "ovr": 75 },
      { "name": "마르틴 슈크르텔", "position": "DF", "ovr": 81 },
      { "name": "얀 두리차", "position": "DF", "ovr": 76 },
      { "name": "라도슬라프 자바브니크", "position": "DF", "ovr": 74 },
      { "name": "마레크 함식", "position": "MF", "ovr": 83 },
      { "name": "즈데노 슈트르바", "position": "MF", "ovr": 74 },
      { "name": "유라이 쿠츠카", "position": "MF", "ovr": 75 },
      { "name": "로베르트 비텍", "position": "FW", "ovr": 78 },
      { "name": "스타니슬라프 셰스타크", "position": "FW", "ovr": 74 },
      { "name": "필리프 홀로슈코", "position": "FW", "ovr": 73 }
    ]
  },
  {
    "id": "2010-JPN", "country": "일본", "countryCode": "JPN", "flag": "🇯🇵", "year": 2010, "result": "16강",
    "players": [
      { "name": "가와시마 에이지", "position": "GK", "ovr": 78 },
      { "name": "고마노 유이치", "position": "DF", "ovr": 75 },
      { "name": "나카자와 유지", "position": "DF", "ovr": 78 },
      { "name": "다나카 마르쿠스 툴리오", "position": "DF", "ovr": 77 },
      { "name": "나가토모 유토", "position": "DF", "ovr": 80 },
      { "name": "엔도 야스히토", "position": "MF", "ovr": 80 },
      { "name": "하세베 마코토", "position": "MF", "ovr": 77 },
      { "name": "마쓰이 다이스케", "position": "MF", "ovr": 76 },
      { "name": "혼다 케이스케", "position": "FW", "ovr": 81 },
      { "name": "오카자키 신지", "position": "FW", "ovr": 77 },
      { "name": "오쿠보 요시토", "position": "FW", "ovr": 75 }
    ]
  },
  {
    "id": "2010-ENG", "country": "잉글랜드", "countryCode": "ENG", "flag": "🇬🇧", "year": 2010, "result": "16강",
    "players": [
      { "name": "데이비드 제임스", "position": "GK", "ovr": 80 },
      { "name": "글렌 존슨", "position": "DF", "ovr": 80 },
      { "name": "존 테리", "position": "DF", "ovr": 86 },
      { "name": "매튜 업슨", "position": "DF", "ovr": 77 },
      { "name": "애슐리 콜", "position": "DF", "ovr": 86 },
      { "name": "스티븐 제라드", "position": "MF", "ovr": 89 },
      { "name": "프랭크 램파드", "position": "MF", "ovr": 88 },
      { "name": "제임스 밀너", "position": "MF", "ovr": 79 },
      { "name": "웨인 루니", "position": "FW", "ovr": 88 },
      { "name": "에밀 헤스키", "position": "FW", "ovr": 76 },
      { "name": "제르맹 데포", "position": "FW", "ovr": 81 }
    ]
  },
  {
    "id": "2010-CHI", "country": "칠레", "countryCode": "CHI", "flag": "🇨🇱", "year": 2010, "result": "16강",
    "players": [
      { "name": "클라우디오 브라보", "position": "GK", "ovr": 82 },
      { "name": "마우리시오 이슬라", "position": "DF", "ovr": 78 },
      { "name": "곤살로 하라", "position": "DF", "ovr": 77 },
      { "name": "발디비아 폰세", "position": "DF", "ovr": 74 },
      { "name": "장 보세주르", "position": "DF", "ovr": 78 },
      { "name": "마티아스 페르난데스", "position": "MF", "ovr": 79 },
      { "name": "아르투로 비달", "position": "MF", "ovr": 84 },
      { "name": "호르헤 발디비아", "position": "MF", "ovr": 80 },
      { "name": "알렉시스 산체스", "position": "FW", "ovr": 83 },
      { "name": "움베르토 수아소", "position": "FW", "ovr": 78 },
      { "name": "마르크 곤살레스", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2010-POR", "country": "포르투갈", "countryCode": "POR", "flag": "🇵🇹", "year": 2010, "result": "16강",
    "players": [
      { "name": "에두아르두", "position": "GK", "ovr": 80 },
      { "name": "히카르두 코스타", "position": "DF", "ovr": 77 },
      { "name": "히카르두 카르발류", "position": "DF", "ovr": 85 },
      { "name": "브루누 알베스", "position": "DF", "ovr": 80 },
      { "name": "파비우 코엔트랑", "position": "DF", "ovr": 81 },
      { "name": "하울 메이렐레스", "position": "MF", "ovr": 82 },
      { "name": "티아구 멘데스", "position": "MF", "ovr": 81 },
      { "name": "페르난두 메이라", "position": "MF", "ovr": 76 },
      { "name": "크리스티아누 호날두", "position": "FW", "ovr": 92 },
      { "name": "시망 사브로자", "position": "FW", "ovr": 80 },
      { "name": "우구 알메이다", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2010-GRE", "country": "그리스", "countryCode": "GRE", "flag": "🇬🇷", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "알렉산드로스 차초스", "position": "GK", "ovr": 75 },
      { "name": "조르고스 시오니스", "position": "DF", "ovr": 74 },
      { "name": "아브라암 파파도풀로스", "position": "DF", "ovr": 76 },
      { "name": "소크라티스 파파스타토풀로스", "position": "DF", "ovr": 78 },
      { "name": "바실리스 토로시디스", "position": "DF", "ovr": 77 },
      { "name": "조르고스 카라굴니스", "position": "MF", "ovr": 78 },
      { "name": "콘스탄티노스 카추라니스", "position": "MF", "ovr": 76 },
      { "name": "알렉산드로스 차볼라스", "position": "MF", "ovr": 73 },
      { "name": "조르고스 사마라스", "position": "FW", "ovr": 78 },
      { "name": "안겔로스 차리스테아스", "position": "FW", "ovr": 77 },
      { "name": "디미트리스 살핀기디스", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2010-NGA", "country": "나이지리아", "countryCode": "NGA", "flag": "🇳🇬", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "빈센트 엔예아마", "position": "GK", "ovr": 80 },
      { "name": "치디 오디아", "position": "DF", "ovr": 75 },
      { "name": "조지프 요보", "position": "DF", "ovr": 79 },
      { "name": "댄 샤이트", "position": "DF", "ovr": 74 },
      { "name": "테일러 사니", "position": "DF", "ovr": 73 },
      { "name": "존 오비 미켈", "position": "MF", "ovr": 80 },
      { "name": "딕슨 에투후", "position": "MF", "ovr": 74 },
      { "name": "산데이 음바", "position": "MF", "ovr": 73 },
      { "name": "오바페미 마틴스", "position": "FW", "ovr": 78 },
      { "name": "야쿠부 아이예그베니", "position": "FW", "ovr": 79 },
      { "name": "치네두 오바시", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2010-RSA", "country": "남아프리카공화국", "countryCode": "RSA", "flag": "🇿🇦", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "이트마르 쿠네", "position": "GK", "ovr": 76 },
      { "name": "치코 음잘렐레", "position": "DF", "ovr": 73 },
      { "name": "아론 모코에나", "position": "DF", "ovr": 76 },
      { "name": "마타베니 모카타", "position": "DF", "ovr": 73 },
      { "name": "시포 메케케레", "position": "DF", "ovr": 72 },
      { "name": "스티븐 피에나르", "position": "MF", "ovr": 80 },
      { "name": "카지 모디세", "position": "MF", "ovr": 75 },
      { "name": "레네일웨 레치디", "position": "MF", "ovr": 74 },
      { "name": "카트레호 음펠라", "position": "FW", "ovr": 74 },
      { "name": "베르나르드 파커", "position": "FW", "ovr": 74 },
      { "name": "지피웨 차바랄라", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2010-NZL", "country": "뉴질랜드", "countryCode": "NZL", "flag": "🇳🇿", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "마크 파스턴", "position": "GK", "ovr": 74 },
      { "name": "토니 로클리프", "position": "DF", "ovr": 70 },
      { "name": "라이언 넬슨", "position": "DF", "ovr": 76 },
      { "name": "이반 빈센트", "position": "DF", "ovr": 70 },
      { "name": "토미 스미스", "position": "DF", "ovr": 72 },
      { "name": "팀 브라운", "position": "MF", "ovr": 71 },
      { "name": "사이먼 엘리엇", "position": "MF", "ovr": 72 },
      { "name": "레오 베르토스", "position": "MF", "ovr": 70 },
      { "name": "셰인 스멜츠", "position": "FW", "ovr": 74 },
      { "name": "크리스 킬런", "position": "FW", "ovr": 71 },
      { "name": "롤리 푸드", "position": "FW", "ovr": 70 }
    ]
  },
  {
    "id": "2010-DEN", "country": "덴마크", "countryCode": "DEN", "flag": "🇩🇰", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "토마스 쇠렌센", "position": "GK", "ovr": 79 },
      { "name": "라스 야콥센", "position": "DF", "ovr": 74 },
      { "name": "다니엘 아게르", "position": "DF", "ovr": 81 },
      { "name": "시몬 케어", "position": "DF", "ovr": 78 },
      { "name": "라르스 야콥센", "position": "DF", "ovr": 74 },
      { "name": "크리스티안 폴센", "position": "MF", "ovr": 78 },
      { "name": "토마스 카렌베르", "position": "MF", "ovr": 75 },
      { "name": "데니스 롬메달", "position": "MF", "ovr": 78 },
      { "name": "니클라스 벤트네르", "position": "FW", "ovr": 80 },
      { "name": "욘 달 토마손", "position": "FW", "ovr": 79 },
      { "name": "마르틴 외르겐센", "position": "FW", "ovr": 75 }
    ]
  },
  {
    "id": "2010-PRK", "country": "북한", "countryCode": "PRK", "flag": "🇰🇵", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "리명국", "position": "GK", "ovr": 71 },
      { "name": "차정혁", "position": "DF", "ovr": 70 },
      { "name": "리준일", "position": "DF", "ovr": 70 },
      { "name": "박철진", "position": "DF", "ovr": 69 },
      { "name": "지윤남", "position": "DF", "ovr": 69 },
      { "name": "박남철", "position": "MF", "ovr": 70 },
      { "name": "안영학", "position": "MF", "ovr": 74 },
      { "name": "문인국", "position": "MF", "ovr": 70 },
      { "name": "정대세", "position": "FW", "ovr": 76 },
      { "name": "홍영조", "position": "FW", "ovr": 73 },
      { "name": "지윤일", "position": "FW", "ovr": 69 }
    ]
  },
  {
    "id": "2010-SRB", "country": "세르비아", "countryCode": "SRB", "flag": "🇷🇸", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "블라디미르 스토이코비치", "position": "GK", "ovr": 77 },
      { "name": "브라니슬라프 이바노비치", "position": "DF", "ovr": 83 },
      { "name": "네마냐 비디치", "position": "DF", "ovr": 87 },
      { "name": "알렉산다르 루코비치", "position": "DF", "ovr": 76 },
      { "name": "안토니오 루키치", "position": "DF", "ovr": 74 },
      { "name": "데얀 스탄코비치", "position": "MF", "ovr": 82 },
      { "name": "밀로시 크라시치", "position": "MF", "ovr": 80 },
      { "name": "즈드라프코 쿠즈마노비치", "position": "MF", "ovr": 76 },
      { "name": "밀란 요바노비치", "position": "FW", "ovr": 78 },
      { "name": "니콜라 지기치", "position": "FW", "ovr": 77 },
      { "name": "마르코 판텔리치", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2010-SUI", "country": "스위스", "countryCode": "SUI", "flag": "🇨🇭", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "디에고 베날리오", "position": "GK", "ovr": 81 },
      { "name": "슈테판 리히트슈타이너", "position": "DF", "ovr": 80 },
      { "name": "필립 센데로스", "position": "DF", "ovr": 77 },
      { "name": "슈테판 그리히팅", "position": "DF", "ovr": 75 },
      { "name": "루도비크 망갱", "position": "DF", "ovr": 75 },
      { "name": "괴칸 인러", "position": "MF", "ovr": 80 },
      { "name": "트란퀼로 바르네타", "position": "MF", "ovr": 79 },
      { "name": "겔손 페르난데스", "position": "MF", "ovr": 76 },
      { "name": "블레림 제마일리", "position": "FW", "ovr": 76 },
      { "name": "에렌 데르디요크", "position": "FW", "ovr": 77 },
      { "name": "알렉산더 프라이", "position": "FW", "ovr": 80 }
    ]
  },
  {
    "id": "2010-SVN", "country": "슬로베니아", "countryCode": "SVN", "flag": "🇸🇮", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "사미르 한다노비치", "position": "GK", "ovr": 80 },
      { "name": "미소 브레치코", "position": "DF", "ovr": 74 },
      { "name": "마르코 슐레르", "position": "DF", "ovr": 75 },
      { "name": "보스탸 체사르", "position": "DF", "ovr": 76 },
      { "name": "보얀 요키치", "position": "DF", "ovr": 74 },
      { "name": "로베르트 코렌", "position": "MF", "ovr": 77 },
      { "name": "안드레이 코마치", "position": "MF", "ovr": 73 },
      { "name": "알렉산데르 라돈식", "position": "MF", "ovr": 73 },
      { "name": "발테르 비르사", "position": "FW", "ovr": 76 },
      { "name": "밀리보예 노바코비치", "position": "FW", "ovr": 78 },
      { "name": "즐라트코 데디치", "position": "FW", "ovr": 73 }
    ]
  },
  {
    "id": "2010-ALG", "country": "알제리", "countryCode": "ALG", "flag": "🇩🇿", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "라이스 음볼리", "position": "GK", "ovr": 77 },
      { "name": "나디르 벨하지", "position": "DF", "ovr": 76 },
      { "name": "마지드 부게라", "position": "DF", "ovr": 78 },
      { "name": "안타르 야히아", "position": "DF", "ovr": 76 },
      { "name": "카림 지아니", "position": "DF", "ovr": 73 },
      { "name": "메디 라센", "position": "MF", "ovr": 74 },
      { "name": "야지드 만수리", "position": "MF", "ovr": 74 },
      { "name": "하산 예바다", "position": "MF", "ovr": 73 },
      { "name": "카림 마트무르", "position": "FW", "ovr": 76 },
      { "name": "라피크 살리프 사이푸", "position": "FW", "ovr": 73 },
      { "name": "압델카데르 게짤", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2010-HON", "country": "온두라스", "countryCode": "HON", "flag": "🇭🇳", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "노엘 바야다레스", "position": "GK", "ovr": 73 },
      { "name": "마이노르 피게로아", "position": "DF", "ovr": 76 },
      { "name": "오스만 차베스", "position": "DF", "ovr": 73 },
      { "name": "빅토르 베르나르데스", "position": "DF", "ovr": 74 },
      { "name": "에밀리오 이사키레스", "position": "DF", "ovr": 73 },
      { "name": "윌슨 팔라시오스", "position": "MF", "ovr": 80 },
      { "name": "라몬 누녜스", "position": "MF", "ovr": 73 },
      { "name": "에드가르 알바레스", "position": "MF", "ovr": 72 },
      { "name": "다비드 수아소", "position": "FW", "ovr": 77 },
      { "name": "카를로스 코스틀리", "position": "FW", "ovr": 74 },
      { "name": "헨드리 토마스", "position": "FW", "ovr": 73 }
    ]
  },
  {
    "id": "2010-ITA", "country": "이탈리아", "countryCode": "ITA", "flag": "🇮🇹", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "잔루이지 부폰", "position": "GK", "ovr": 89 },
      { "name": "잔루카 잠브로타", "position": "DF", "ovr": 80 },
      { "name": "파비오 칸나바로", "position": "DF", "ovr": 82 },
      { "name": "레오나르도 보누치", "position": "DF", "ovr": 78 },
      { "name": "도메니코 크리스치토", "position": "DF", "ovr": 77 },
      { "name": "다니엘레 데로시", "position": "MF", "ovr": 84 },
      { "name": "안드레아 피를로", "position": "MF", "ovr": 87 },
      { "name": "잔나로 가투소", "position": "MF", "ovr": 80 },
      { "name": "시모네 페페", "position": "FW", "ovr": 76 },
      { "name": "빈첸초 이아퀸타", "position": "FW", "ovr": 78 },
      { "name": "안토니오 디나탈레", "position": "FW", "ovr": 80 }
    ]
  },
  {
    "id": "2010-CMR", "country": "카메룬", "countryCode": "CMR", "flag": "🇨🇲", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "한스 솔라", "position": "GK", "ovr": 74 },
      { "name": "벤주아 아솔라", "position": "DF", "ovr": 73 },
      { "name": "리고베르 송", "position": "DF", "ovr": 77 },
      { "name": "니콜라스 은쿨루", "position": "DF", "ovr": 76 },
      { "name": "제레미 은조그", "position": "DF", "ovr": 73 },
      { "name": "알렉산드르 송", "position": "MF", "ovr": 81 },
      { "name": "장 마쿤", "position": "MF", "ovr": 78 },
      { "name": "스테판 음비아", "position": "MF", "ovr": 79 },
      { "name": "사뮈엘 에토", "position": "FW", "ovr": 88 },
      { "name": "아실 에마나", "position": "FW", "ovr": 75 },
      { "name": "에리크 슈포모팅", "position": "FW", "ovr": 73 }
    ]
  },
  {
    "id": "2010-CIV", "country": "코트디부아르", "countryCode": "CIV", "flag": "🇨🇮", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "부바카르 바리", "position": "GK", "ovr": 75 },
      { "name": "콜로 투레", "position": "DF", "ovr": 82 },
      { "name": "소우네이바 방고우라", "position": "DF", "ovr": 74 },
      { "name": "시아카 티에네", "position": "DF", "ovr": 77 },
      { "name": "에마뉘엘 에부에", "position": "DF", "ovr": 79 },
      { "name": "야야 투레", "position": "MF", "ovr": 86 },
      { "name": "디디에 조코라", "position": "MF", "ovr": 79 },
      { "name": "셰이크 티오테", "position": "MF", "ovr": 78 },
      { "name": "디디에 드로그바", "position": "FW", "ovr": 88 },
      { "name": "살로몬 칼루", "position": "FW", "ovr": 80 },
      { "name": "아루나 코네", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2010-FRA", "country": "프랑스", "countryCode": "FRA", "flag": "🇫🇷", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "위고 요리스", "position": "GK", "ovr": 83 },
      { "name": "바카리 사냐", "position": "DF", "ovr": 80 },
      { "name": "윌리암 갈라스", "position": "DF", "ovr": 82 },
      { "name": "에리크 아비달", "position": "DF", "ovr": 81 },
      { "name": "파트리스 에브라", "position": "DF", "ovr": 84 },
      { "name": "요안 구르퀴프", "position": "MF", "ovr": 80 },
      { "name": "제레미 툴랄랑", "position": "MF", "ovr": 78 },
      { "name": "프랑크 리베리", "position": "MF", "ovr": 87 },
      { "name": "시드니 고부", "position": "FW", "ovr": 76 },
      { "name": "니콜라 아넬카", "position": "FW", "ovr": 82 },
      { "name": "앙드레피에르 지냐크", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2010-AUS", "country": "호주", "countryCode": "AUS", "flag": "🇦🇺", "year": 2010, "result": "조별리그",
    "players": [
      { "name": "마크 슈워처", "position": "GK", "ovr": 80 },
      { "name": "루카스 닐", "position": "DF", "ovr": 78 },
      { "name": "크레이그 무어", "position": "DF", "ovr": 76 },
      { "name": "스콧 치퍼필드", "position": "DF", "ovr": 74 },
      { "name": "루크 윌크셔", "position": "DF", "ovr": 76 },
      { "name": "팀 케이힐", "position": "MF", "ovr": 81 },
      { "name": "비두카 자리", "position": "MF", "ovr": 75 },
      { "name": "브렛 에머튼", "position": "MF", "ovr": 77 },
      { "name": "해리 큐얼", "position": "FW", "ovr": 79 },
      { "name": "마크 비두카", "position": "FW", "ovr": 79 },
      { "name": "조슈아 케네디", "position": "FW", "ovr": 75 }
    ]
  },
  /* ===================== 2014 ===================== */
  {
    "id": "2014-GER", "country": "독일", "countryCode": "GER", "flag": "🇩🇪", "year": 2014, "result": "우승",
    "players": [
      { "name": "마누엘 노이어", "position": "GK", "ovr": 90 },
      { "name": "필립 람", "position": "DF", "ovr": 86 },
      { "name": "보아텡", "position": "DF", "ovr": 84 },
      { "name": "훔멜스", "position": "DF", "ovr": 85 },
      { "name": "회베데스", "position": "DF", "ovr": 79 },
      { "name": "슈바인슈타이거", "position": "MF", "ovr": 86 },
      { "name": "케디라", "position": "MF", "ovr": 82 },
      { "name": "토니 크로스", "position": "MF", "ovr": 88 },
      { "name": "토마스 뮐러", "position": "FW", "ovr": 88 },
      { "name": "메수트 외질", "position": "FW", "ovr": 85 },
      { "name": "미로슬라프 클로제", "position": "FW", "ovr": 84 }
    ]
  },
  {
    "id": "2014-ARG", "country": "아르헨티나", "countryCode": "ARG", "flag": "🇦🇷", "year": 2014, "result": "준우승",
    "players": [
      { "name": "세르히오 로메로", "position": "GK", "ovr": 80 },
      { "name": "수비치", "position": "DF", "ovr": 75 },
      { "name": "가라이", "position": "DF", "ovr": 79 },
      { "name": "데미첼리스", "position": "DF", "ovr": 78 },
      { "name": "마르코스 로호", "position": "DF", "ovr": 77 },
      { "name": "마스체라노", "position": "MF", "ovr": 85 },
      { "name": "비글리아", "position": "MF", "ovr": 77 },
      { "name": "디 마리아", "position": "MF", "ovr": 86 },
      { "name": "리오넬 메시", "position": "FW", "ovr": 92 },
      { "name": "이과인", "position": "FW", "ovr": 84 },
      { "name": "라베시", "position": "FW", "ovr": 79 }
    ]
  },
  {
    "id": "2014-NED", "country": "네덜란드", "countryCode": "NED", "flag": "🇳🇱", "year": 2014, "result": "3위",
    "players": [
      { "name": "야스퍼르 칠레선", "position": "GK", "ovr": 80 },
      { "name": "론 플라르", "position": "DF", "ovr": 78 },
      { "name": "스테판 더프레이", "position": "DF", "ovr": 78 },
      { "name": "브루노 마르틴스 인디", "position": "DF", "ovr": 76 },
      { "name": "달리 블린트", "position": "DF", "ovr": 82 },
      { "name": "나이젤 데용", "position": "MF", "ovr": 82 },
      { "name": "베슬리 스네이더르", "position": "MF", "ovr": 85 },
      { "name": "조르히니오 바이날둠", "position": "MF", "ovr": 80 },
      { "name": "아르연 로번", "position": "FW", "ovr": 90 },
      { "name": "로빈 판페르시", "position": "FW", "ovr": 87 },
      { "name": "멤피스 데파이", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2014-BRA", "country": "브라질", "countryCode": "BRA", "flag": "🇧🇷", "year": 2014, "result": "4위",
    "players": [
      { "name": "줄리우 세자르", "position": "GK", "ovr": 82 },
      { "name": "마이콘", "position": "DF", "ovr": 80 },
      { "name": "치아구 시우바", "position": "DF", "ovr": 88 },
      { "name": "다비드 루이스", "position": "DF", "ovr": 84 },
      { "name": "마르셀루", "position": "DF", "ovr": 85 },
      { "name": "루이스 구스타부", "position": "MF", "ovr": 81 },
      { "name": "파울리뉴", "position": "MF", "ovr": 80 },
      { "name": "오스카르", "position": "MF", "ovr": 84 },
      { "name": "네이마르", "position": "FW", "ovr": 89 },
      { "name": "헐크", "position": "FW", "ovr": 82 },
      { "name": "프레지", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2014-BEL", "country": "벨기에", "countryCode": "BEL", "flag": "🇧🇪", "year": 2014, "result": "8강",
    "players": [
      { "name": "티보 쿠르투아", "position": "GK", "ovr": 87 },
      { "name": "토비 알더베이럴트", "position": "DF", "ovr": 83 },
      { "name": "뱅상 콩파니", "position": "DF", "ovr": 86 },
      { "name": "다니엘 판부이텐", "position": "DF", "ovr": 79 },
      { "name": "얀 페르통언", "position": "DF", "ovr": 83 },
      { "name": "악셀 비첼", "position": "MF", "ovr": 82 },
      { "name": "마루안 펠라이니", "position": "MF", "ovr": 82 },
      { "name": "케빈 더브라위너", "position": "MF", "ovr": 85 },
      { "name": "에덴 아자르", "position": "FW", "ovr": 88 },
      { "name": "로멜루 루카쿠", "position": "FW", "ovr": 83 },
      { "name": "케빈 미랄라스", "position": "FW", "ovr": 80 }
    ]
  },
  {
    "id": "2014-CRC", "country": "코스타리카", "countryCode": "CRC", "flag": "🇨🇷", "year": 2014, "result": "8강",
    "players": [
      { "name": "케일러 나바스", "position": "GK", "ovr": 84 },
      { "name": "크리스티안 간보아", "position": "DF", "ovr": 74 },
      { "name": "지안카를로 곤살레스", "position": "DF", "ovr": 75 },
      { "name": "마이클 우마냐", "position": "DF", "ovr": 74 },
      { "name": "후니오르 디아스", "position": "DF", "ovr": 74 },
      { "name": "셀소 보르헤스", "position": "MF", "ovr": 76 },
      { "name": "예틀린 텐시오", "position": "MF", "ovr": 74 },
      { "name": "크리스티안 볼라뇨스", "position": "MF", "ovr": 74 },
      { "name": "브라이언 루이스", "position": "FW", "ovr": 80 },
      { "name": "호엘 캄벨", "position": "FW", "ovr": 75 },
      { "name": "마르코 우레냐", "position": "FW", "ovr": 73 }
    ]
  },
  {
    "id": "2014-COL", "country": "콜롬비아", "countryCode": "COL", "flag": "🇨🇴", "year": 2014, "result": "8강",
    "players": [
      { "name": "다비드 오스피나", "position": "GK", "ovr": 80 },
      { "name": "후안 수니가", "position": "DF", "ovr": 77 },
      { "name": "마리오 예페스", "position": "DF", "ovr": 78 },
      { "name": "크리스티안 사파타", "position": "DF", "ovr": 78 },
      { "name": "파블로 아르메로", "position": "DF", "ovr": 77 },
      { "name": "카를로스 산체스", "position": "MF", "ovr": 78 },
      { "name": "아벨 아길라르", "position": "MF", "ovr": 76 },
      { "name": "후안 콰드라도", "position": "MF", "ovr": 83 },
      { "name": "하메스 로드리게스", "position": "FW", "ovr": 87 },
      { "name": "테오필로 구티에레스", "position": "FW", "ovr": 78 },
      { "name": "잭슨 마르티네스", "position": "FW", "ovr": 81 }
    ]
  },
  {
    "id": "2014-FRA", "country": "프랑스", "countryCode": "FRA", "flag": "🇫🇷", "year": 2014, "result": "8강",
    "players": [
      { "name": "위고 요리스", "position": "GK", "ovr": 86 },
      { "name": "마티외 드뷔시", "position": "DF", "ovr": 78 },
      { "name": "라파엘 바란", "position": "DF", "ovr": 82 },
      { "name": "마마두 사코", "position": "DF", "ovr": 80 },
      { "name": "파트리스 에브라", "position": "DF", "ovr": 82 },
      { "name": "폴 포그바", "position": "MF", "ovr": 84 },
      { "name": "블레즈 마투이디", "position": "MF", "ovr": 82 },
      { "name": "요안 카바예", "position": "MF", "ovr": 80 },
      { "name": "마티외 발부에나", "position": "FW", "ovr": 80 },
      { "name": "카림 벤제마", "position": "FW", "ovr": 87 },
      { "name": "앙투안 그리즈만", "position": "FW", "ovr": 82 }
    ]
  },
  {
    "id": "2014-GRE", "country": "그리스", "countryCode": "GRE", "flag": "🇬🇷", "year": 2014, "result": "16강",
    "players": [
      { "name": "오레스티스 카르네지스", "position": "GK", "ovr": 77 },
      { "name": "바실리스 토로시디스", "position": "DF", "ovr": 77 },
      { "name": "소크라티스 파파스타토풀로스", "position": "DF", "ovr": 80 },
      { "name": "키리아코스 파파도풀로스", "position": "DF", "ovr": 77 },
      { "name": "호세 홀레바스", "position": "DF", "ovr": 75 },
      { "name": "기오르고스 카라구니스", "position": "MF", "ovr": 78 },
      { "name": "안드레아스 사마리스", "position": "MF", "ovr": 75 },
      { "name": "파나기오티스 코네", "position": "MF", "ovr": 74 },
      { "name": "지오르고스 사마라스", "position": "FW", "ovr": 78 },
      { "name": "디미트리스 살핑기디스", "position": "FW", "ovr": 74 },
      { "name": "테오파니스 게카스", "position": "FW", "ovr": 75 }
    ]
  },
  {
    "id": "2014-NGA", "country": "나이지리아", "countryCode": "NGA", "flag": "🇳🇬", "year": 2014, "result": "16강",
    "players": [
      { "name": "빈센트 엔예아마", "position": "GK", "ovr": 80 },
      { "name": "에펜용 우도", "position": "DF", "ovr": 73 },
      { "name": "조셉 요보", "position": "DF", "ovr": 76 },
      { "name": "켄네스 오메루", "position": "DF", "ovr": 74 },
      { "name": "엘데르송 에추이엔", "position": "DF", "ovr": 73 },
      { "name": "존 오비 미켈", "position": "MF", "ovr": 80 },
      { "name": "오그네이 오나지", "position": "MF", "ovr": 74 },
      { "name": "라몬 아젤리", "position": "MF", "ovr": 73 },
      { "name": "아흐메드 무사", "position": "FW", "ovr": 78 },
      { "name": "에마뉘엘 에메니케", "position": "FW", "ovr": 78 },
      { "name": "빅터 모지스", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2014-MEX", "country": "멕시코", "countryCode": "MEX", "flag": "🇲🇽", "year": 2014, "result": "16강",
    "players": [
      { "name": "기예르모 오초아", "position": "GK", "ovr": 83 },
      { "name": "파울 아길라르", "position": "DF", "ovr": 77 },
      { "name": "라파엘 마르케스", "position": "DF", "ovr": 80 },
      { "name": "프란시스코 로드리게스", "position": "DF", "ovr": 75 },
      { "name": "미겔 라윤", "position": "DF", "ovr": 76 },
      { "name": "엑토르 에레라", "position": "MF", "ovr": 79 },
      { "name": "호세 후안 바스케스", "position": "MF", "ovr": 75 },
      { "name": "안드레스 과르다도", "position": "MF", "ovr": 80 },
      { "name": "지오바니 도스 산토스", "position": "FW", "ovr": 80 },
      { "name": "오리베 페랄타", "position": "FW", "ovr": 78 },
      { "name": "라파엘 마르케스 로레스", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2014-USA", "country": "미국", "countryCode": "USA", "flag": "🇺🇸", "year": 2014, "result": "16강",
    "players": [
      { "name": "팀 하워드", "position": "GK", "ovr": 83 },
      { "name": "데마커스 비즐리", "position": "DF", "ovr": 75 },
      { "name": "맷 베슬러", "position": "DF", "ovr": 76 },
      { "name": "제프 카메론", "position": "DF", "ovr": 76 },
      { "name": "파비안 존슨", "position": "DF", "ovr": 78 },
      { "name": "마이클 브래들리", "position": "MF", "ovr": 80 },
      { "name": "저메인 존스", "position": "MF", "ovr": 79 },
      { "name": "그레이엄 주시", "position": "MF", "ovr": 74 },
      { "name": "클린트 뎀프시", "position": "FW", "ovr": 81 },
      { "name": "알레한드로 베도야", "position": "FW", "ovr": 75 },
      { "name": "조지 알티도어", "position": "FW", "ovr": 77 }
    ]
  },
  {
    "id": "2014-SUI", "country": "스위스", "countryCode": "SUI", "flag": "🇨🇭", "year": 2014, "result": "16강",
    "players": [
      { "name": "디에고 베나글리오", "position": "GK", "ovr": 82 },
      { "name": "슈테판 리히트슈타이너", "position": "DF", "ovr": 81 },
      { "name": "요한 주루", "position": "DF", "ovr": 77 },
      { "name": "파비안 셰어", "position": "DF", "ovr": 76 },
      { "name": "히카르두 호드리게스", "position": "DF", "ovr": 80 },
      { "name": "괴칸 인러", "position": "MF", "ovr": 79 },
      { "name": "발론 베흐라미", "position": "MF", "ovr": 78 },
      { "name": "그라니트 자카", "position": "MF", "ovr": 79 },
      { "name": "셰르단 샤키리", "position": "FW", "ovr": 83 },
      { "name": "조세프 드르미치", "position": "FW", "ovr": 76 },
      { "name": "아드미르 메흐메디", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2014-ALG", "country": "알제리", "countryCode": "ALG", "flag": "🇩🇿", "year": 2014, "result": "16강",
    "players": [
      { "name": "라이스 음볼리", "position": "GK", "ovr": 77 },
      { "name": "아이사 만디", "position": "DF", "ovr": 75 },
      { "name": "마지드 부게라", "position": "DF", "ovr": 76 },
      { "name": "라피크 할리체", "position": "DF", "ovr": 74 },
      { "name": "파우지 굴람", "position": "DF", "ovr": 75 },
      { "name": "메디 라세그", "position": "MF", "ovr": 75 },
      { "name": "카를 메자니", "position": "MF", "ovr": 75 },
      { "name": "야신 브라히미", "position": "MF", "ovr": 78 },
      { "name": "소피안 페굴리", "position": "FW", "ovr": 79 },
      { "name": "이슬람 슬리마니", "position": "FW", "ovr": 77 },
      { "name": "리야드 마레즈", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2014-URU", "country": "우루과이", "countryCode": "URU", "flag": "🇺🇾", "year": 2014, "result": "16강",
    "players": [
      { "name": "페르난도 무슬레라", "position": "GK", "ovr": 82 },
      { "name": "마우리시오 빅토리노", "position": "DF", "ovr": 75 },
      { "name": "디에고 고딘", "position": "DF", "ovr": 87 },
      { "name": "디에고 루가노", "position": "DF", "ovr": 78 },
      { "name": "마르틴 카세레스", "position": "DF", "ovr": 79 },
      { "name": "에히디오 아레발로", "position": "MF", "ovr": 75 },
      { "name": "발테르 가르가노", "position": "MF", "ovr": 75 },
      { "name": "크리스티안 로드리게스", "position": "MF", "ovr": 78 },
      { "name": "에딘손 카바니", "position": "FW", "ovr": 86 },
      { "name": "루이스 수아레스", "position": "FW", "ovr": 89 },
      { "name": "디에고 포를란", "position": "FW", "ovr": 80 }
    ]
  },
  {
    "id": "2014-CHI", "country": "칠레", "countryCode": "CHI", "flag": "🇨🇱", "year": 2014, "result": "16강",
    "players": [
      { "name": "클라우디오 브라보", "position": "GK", "ovr": 84 },
      { "name": "마우리시오 이슬라", "position": "DF", "ovr": 78 },
      { "name": "가리 메델", "position": "DF", "ovr": 80 },
      { "name": "곤살로 하라", "position": "DF", "ovr": 76 },
      { "name": "에우헤니오 메나", "position": "DF", "ovr": 75 },
      { "name": "아르투로 비달", "position": "MF", "ovr": 87 },
      { "name": "마르셀로 디아스", "position": "MF", "ovr": 77 },
      { "name": "찰레스 아랑기스", "position": "MF", "ovr": 78 },
      { "name": "알렉시스 산체스", "position": "FW", "ovr": 86 },
      { "name": "에두아르도 바르가스", "position": "FW", "ovr": 79 },
      { "name": "호르헤 발디비아", "position": "FW", "ovr": 79 }
    ]
  },
  {
    "id": "2014-GHA", "country": "가나", "countryCode": "GHA", "flag": "🇬🇭", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "포르투나 다우다", "position": "GK", "ovr": 73 },
      { "name": "사미 인콤", "position": "DF", "ovr": 74 },
      { "name": "존 보예", "position": "DF", "ovr": 75 },
      { "name": "조나탄 멘사", "position": "DF", "ovr": 74 },
      { "name": "콰드워 아사모아", "position": "DF", "ovr": 80 },
      { "name": "마이클 에시엔", "position": "MF", "ovr": 80 },
      { "name": "술레이 문타리", "position": "MF", "ovr": 78 },
      { "name": "케빈프린스 보아텡", "position": "MF", "ovr": 79 },
      { "name": "안드레 아유", "position": "FW", "ovr": 79 },
      { "name": "아사모아 기안", "position": "FW", "ovr": 81 },
      { "name": "크리스티안 아추", "position": "FW", "ovr": 75 }
    ]
  },
  {
    "id": "2014-KOR", "country": "대한민국", "countryCode": "KOR", "flag": "🇰🇷", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "정성룡", "position": "GK", "ovr": 75 },
      { "name": "이용", "position": "DF", "ovr": 74 },
      { "name": "김영권", "position": "DF", "ovr": 76 },
      { "name": "홍정호", "position": "DF", "ovr": 75 },
      { "name": "윤석영", "position": "DF", "ovr": 73 },
      { "name": "기성용", "position": "MF", "ovr": 80 },
      { "name": "한국영", "position": "MF", "ovr": 73 },
      { "name": "구자철", "position": "MF", "ovr": 77 },
      { "name": "손흥민", "position": "FW", "ovr": 82 },
      { "name": "박주영", "position": "FW", "ovr": 74 },
      { "name": "이청용", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2014-RUS", "country": "러시아", "countryCode": "RUS", "flag": "🇷🇺", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "이고리 아킨페예프", "position": "GK", "ovr": 81 },
      { "name": "알렉세이 코즐로프", "position": "DF", "ovr": 74 },
      { "name": "세르게이 이그나셰비치", "position": "DF", "ovr": 78 },
      { "name": "바실리 베레주츠키", "position": "DF", "ovr": 77 },
      { "name": "드미트리 콤바로프", "position": "DF", "ovr": 75 },
      { "name": "이고리 데니소프", "position": "MF", "ovr": 78 },
      { "name": "알란 자고예프", "position": "MF", "ovr": 79 },
      { "name": "올레크 샤토프", "position": "MF", "ovr": 75 },
      { "name": "알렉산드르 코코린", "position": "FW", "ovr": 78 },
      { "name": "알렉산드르 케르자코프", "position": "FW", "ovr": 76 },
      { "name": "알렉산드르 사메도프", "position": "FW", "ovr": 75 }
    ]
  },
  {
    "id": "2014-BIH", "country": "보스니아 헤르체고비나", "countryCode": "BIH", "flag": "🇧🇦", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "아스미르 베고비치", "position": "GK", "ovr": 81 },
      { "name": "메흐메드 베시치", "position": "DF", "ovr": 75 },
      { "name": "에미르 스파히치", "position": "DF", "ovr": 77 },
      { "name": "세아드 콜라시나츠", "position": "DF", "ovr": 76 },
      { "name": "아벨 부가", "position": "DF", "ovr": 73 },
      { "name": "미랄렘 퍄니치", "position": "MF", "ovr": 84 },
      { "name": "젠리히 메드운야닌", "position": "MF", "ovr": 76 },
      { "name": "센야드 루리치", "position": "MF", "ovr": 75 },
      { "name": "에딘 제코", "position": "FW", "ovr": 84 },
      { "name": "베다드 이비셰비치", "position": "FW", "ovr": 77 },
      { "name": "이즈베트 이베티치", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2014-ESP", "country": "스페인", "countryCode": "ESP", "flag": "🇪🇸", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "이케르 카시야스", "position": "GK", "ovr": 86 },
      { "name": "세사르 아스필리쿠에타", "position": "DF", "ovr": 80 },
      { "name": "세르히오 라모스", "position": "DF", "ovr": 89 },
      { "name": "헤라르드 피케", "position": "DF", "ovr": 87 },
      { "name": "조르디 알바", "position": "DF", "ovr": 84 },
      { "name": "세르히오 부스케츠", "position": "MF", "ovr": 86 },
      { "name": "사비 에르난데스", "position": "MF", "ovr": 85 },
      { "name": "안드레스 이니에스타", "position": "MF", "ovr": 89 },
      { "name": "다비드 실바", "position": "FW", "ovr": 86 },
      { "name": "디에고 코스타", "position": "FW", "ovr": 84 },
      { "name": "안드레스 페드로 로드리게스", "position": "FW", "ovr": 81 }
    ]
  },
  {
    "id": "2014-ECU", "country": "에콰도르", "countryCode": "ECU", "flag": "🇪🇨", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "알렉산데르 도밍게스", "position": "GK", "ovr": 75 },
      { "name": "후안 카를로스 파레데스", "position": "DF", "ovr": 74 },
      { "name": "프리클손 에라소", "position": "DF", "ovr": 73 },
      { "name": "가브리엘 아추일리에르", "position": "DF", "ovr": 73 },
      { "name": "왈테르 아이오비", "position": "DF", "ovr": 74 },
      { "name": "안토니오 발렌시아", "position": "MF", "ovr": 81 },
      { "name": "세군도 카스티요", "position": "MF", "ovr": 74 },
      { "name": "크리스티안 노보아", "position": "MF", "ovr": 76 },
      { "name": "헤페르손 몬테로", "position": "FW", "ovr": 76 },
      { "name": "에네르 발렌시아", "position": "FW", "ovr": 78 },
      { "name": "펠리페 카이세도", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2014-HON", "country": "온두라스", "countryCode": "HON", "flag": "🇭🇳", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "노엘 바야다레스", "position": "GK", "ovr": 73 },
      { "name": "에밀리오 이사기레", "position": "DF", "ovr": 76 },
      { "name": "마이노르 피게로아", "position": "DF", "ovr": 74 },
      { "name": "후안 카를로스 가르시아", "position": "DF", "ovr": 72 },
      { "name": "브라이언 벨로소", "position": "DF", "ovr": 70 },
      { "name": "윌슨 팔라시오스", "position": "MF", "ovr": 77 },
      { "name": "로헤르 에스피노사", "position": "MF", "ovr": 72 },
      { "name": "오스카르 보니에크 가르시아", "position": "MF", "ovr": 73 },
      { "name": "헨드리 토마스", "position": "FW", "ovr": 72 },
      { "name": "카를로 코스틀리", "position": "FW", "ovr": 72 },
      { "name": "헤리 마르티네스", "position": "FW", "ovr": 72 }
    ]
  },
  {
    "id": "2014-IRN", "country": "이란", "countryCode": "IRN", "flag": "🇮🇷", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "알리레자 하그히기", "position": "GK", "ovr": 74 },
      { "name": "코우로시 가하르마니", "position": "DF", "ovr": 73 },
      { "name": "자레드 하페즈", "position": "DF", "ovr": 72 },
      { "name": "자랄 호세이니", "position": "DF", "ovr": 75 },
      { "name": "메흐디 모하마디", "position": "DF", "ovr": 72 },
      { "name": "자바드 네쿠남", "position": "MF", "ovr": 77 },
      { "name": "안드라니크 테이무리안", "position": "MF", "ovr": 74 },
      { "name": "아쉬칸 데자가", "position": "MF", "ovr": 77 },
      { "name": "마수드 쇼자에이", "position": "FW", "ovr": 75 },
      { "name": "레자 구차네자드", "position": "FW", "ovr": 74 },
      { "name": "카림 안사리파드", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2014-ITA", "country": "이탈리아", "countryCode": "ITA", "flag": "🇮🇹", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "잔루이지 부폰", "position": "GK", "ovr": 88 },
      { "name": "이냐치오 아바테", "position": "DF", "ovr": 79 },
      { "name": "안드레아 바르찰리", "position": "DF", "ovr": 82 },
      { "name": "조르조 키엘리니", "position": "DF", "ovr": 86 },
      { "name": "마테오 다르미안", "position": "DF", "ovr": 78 },
      { "name": "안드레아 피를로", "position": "MF", "ovr": 87 },
      { "name": "다니엘레 데로시", "position": "MF", "ovr": 83 },
      { "name": "마르코 베라티", "position": "MF", "ovr": 80 },
      { "name": "안토니오 칸드레바", "position": "FW", "ovr": 80 },
      { "name": "마리오 발로텔리", "position": "FW", "ovr": 83 },
      { "name": "치로 임모빌레", "position": "FW", "ovr": 79 }
    ]
  },
  {
    "id": "2014-JPN", "country": "일본", "countryCode": "JPN", "flag": "🇯🇵", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "가와시마 에이지", "position": "GK", "ovr": 77 },
      { "name": "우치다 아쓰토", "position": "DF", "ovr": 78 },
      { "name": "요시다 마야", "position": "DF", "ovr": 78 },
      { "name": "이마이 모리시게", "position": "DF", "ovr": 75 },
      { "name": "나가토모 유토", "position": "DF", "ovr": 79 },
      { "name": "하세베 마코토", "position": "MF", "ovr": 78 },
      { "name": "야마구치 호타루", "position": "MF", "ovr": 74 },
      { "name": "엔도 야스히토", "position": "MF", "ovr": 78 },
      { "name": "혼다 게이스케", "position": "FW", "ovr": 82 },
      { "name": "가가와 신지", "position": "FW", "ovr": 82 },
      { "name": "오카자키 신지", "position": "FW", "ovr": 79 }
    ]
  },
  {
    "id": "2014-ENG", "country": "잉글랜드", "countryCode": "ENG", "flag": "🇬🇧", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "조 하트", "position": "GK", "ovr": 83 },
      { "name": "글렌 존슨", "position": "DF", "ovr": 79 },
      { "name": "게리 케이힐", "position": "DF", "ovr": 82 },
      { "name": "필 자길카", "position": "DF", "ovr": 79 },
      { "name": "리턴 베인스", "position": "DF", "ovr": 81 },
      { "name": "스티븐 제라드", "position": "MF", "ovr": 84 },
      { "name": "조던 헨더슨", "position": "MF", "ovr": 80 },
      { "name": "잭 윌셔", "position": "MF", "ovr": 80 },
      { "name": "라힘 스털링", "position": "FW", "ovr": 82 },
      { "name": "웨인 루니", "position": "FW", "ovr": 86 },
      { "name": "대니 웰벡", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2014-CMR", "country": "카메룬", "countryCode": "CMR", "flag": "🇨🇲", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "샤를 이톤도", "position": "GK", "ovr": 74 },
      { "name": "알렉상드르 송", "position": "DF", "ovr": 78 },
      { "name": "니콜라 은쿨루", "position": "DF", "ovr": 76 },
      { "name": "오렐리앙 시퐈크", "position": "DF", "ovr": 73 },
      { "name": "방자맹 무캉조", "position": "DF", "ovr": 74 },
      { "name": "스테판 음비아", "position": "MF", "ovr": 78 },
      { "name": "조엘 마티프", "position": "MF", "ovr": 78 },
      { "name": "에두아르 시솅코", "position": "MF", "ovr": 73 },
      { "name": "사뮈엘 에토", "position": "FW", "ovr": 83 },
      { "name": "에리크 막심 추포 모팅", "position": "FW", "ovr": 76 },
      { "name": "뱅상 아부바카르", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2014-CIV", "country": "코트디부아르", "countryCode": "CIV", "flag": "🇨🇮", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "부바카르 바리", "position": "GK", "ovr": 75 },
      { "name": "세르주 오리에", "position": "DF", "ovr": 78 },
      { "name": "콜로 투레", "position": "DF", "ovr": 79 },
      { "name": "디디에 졸코블리", "position": "DF", "ovr": 75 },
      { "name": "아르튀르 보카", "position": "DF", "ovr": 75 },
      { "name": "야야 투레", "position": "MF", "ovr": 87 },
      { "name": "셰이크 티오테", "position": "MF", "ovr": 78 },
      { "name": "세르주 오리에 디에", "position": "MF", "ovr": 74 },
      { "name": "제르비뉴", "position": "FW", "ovr": 80 },
      { "name": "디디에 드록바", "position": "FW", "ovr": 83 },
      { "name": "살로몽 칼루", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2014-CRO", "country": "크로아티아", "countryCode": "CRO", "flag": "🇭🇷", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "스티페 플레티코사", "position": "GK", "ovr": 78 },
      { "name": "다리오 스르나", "position": "DF", "ovr": 81 },
      { "name": "데얀 로브렌", "position": "DF", "ovr": 81 },
      { "name": "베드란 촐루카", "position": "DF", "ovr": 79 },
      { "name": "다니옐 프라니치", "position": "DF", "ovr": 76 },
      { "name": "루카 모드리치", "position": "MF", "ovr": 88 },
      { "name": "이반 라키티치", "position": "MF", "ovr": 85 },
      { "name": "오그난 부카예비치", "position": "MF", "ovr": 75 },
      { "name": "이반 페리시치", "position": "FW", "ovr": 81 },
      { "name": "마리오 만주키치", "position": "FW", "ovr": 84 },
      { "name": "이반 올리치", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2014-POR", "country": "포르투갈", "countryCode": "POR", "flag": "🇵🇹", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "후이 파트리시우", "position": "GK", "ovr": 81 },
      { "name": "주앙 페레이라", "position": "DF", "ovr": 78 },
      { "name": "페페", "position": "DF", "ovr": 85 },
      { "name": "히카르두 코스타", "position": "DF", "ovr": 76 },
      { "name": "파비우 코엔트랑", "position": "DF", "ovr": 81 },
      { "name": "미겔 벨로주", "position": "MF", "ovr": 79 },
      { "name": "윌리암 카르발류", "position": "MF", "ovr": 79 },
      { "name": "라울 메이렐레스", "position": "MF", "ovr": 79 },
      { "name": "크리스티아누 호날두", "position": "FW", "ovr": 94 },
      { "name": "나니", "position": "FW", "ovr": 81 },
      { "name": "엘데르 포스티가", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2014-AUS", "country": "호주", "countryCode": "AUS", "flag": "🇦🇺", "year": 2014, "result": "조별리그",
    "players": [
      { "name": "매슈 라이언", "position": "GK", "ovr": 77 },
      { "name": "라이언 맥고완", "position": "DF", "ovr": 73 },
      { "name": "알렉스 윌킨슨", "position": "DF", "ovr": 73 },
      { "name": "매슈 스피라노비치", "position": "DF", "ovr": 74 },
      { "name": "제이슨 데이비드슨", "position": "DF", "ovr": 72 },
      { "name": "마일 예디나크", "position": "MF", "ovr": 78 },
      { "name": "마크 밀리건", "position": "MF", "ovr": 74 },
      { "name": "맷 매케이", "position": "MF", "ovr": 73 },
      { "name": "팀 케이힐", "position": "FW", "ovr": 78 },
      { "name": "마티외 레키", "position": "FW", "ovr": 73 },
      { "name": "토미 오어", "position": "FW", "ovr": 72 }
    ]
  },
  /* ===================== 2018 ===================== */
  {
    "id": "2018-FRA", "country": "프랑스", "countryCode": "FRA", "flag": "🇫🇷", "year": 2018, "result": "우승",
    "players": [
      { "name": "위고 요리스", "position": "GK", "ovr": 84 },
      { "name": "파바르", "position": "DF", "ovr": 80 },
      { "name": "라파엘 바란", "position": "DF", "ovr": 86 },
      { "name": "움티티", "position": "DF", "ovr": 82 },
      { "name": "뤼카 에르난데스", "position": "DF", "ovr": 81 },
      { "name": "은골로 캉테", "position": "MF", "ovr": 87 },
      { "name": "폴 포그바", "position": "MF", "ovr": 85 },
      { "name": "마튀디", "position": "MF", "ovr": 80 },
      { "name": "킬리안 음바페", "position": "FW", "ovr": 89 },
      { "name": "그리즈만", "position": "FW", "ovr": 88 },
      { "name": "지루", "position": "FW", "ovr": 81 }
    ]
  },
  {
    "id": "2018-CRO", "country": "크로아티아", "countryCode": "CRO", "flag": "🇭🇷", "year": 2018, "result": "준우승",
    "players": [
      { "name": "수바시치", "position": "GK", "ovr": 79 },
      { "name": "브르살리코", "position": "DF", "ovr": 78 },
      { "name": "로브렌", "position": "DF", "ovr": 80 },
      { "name": "비다", "position": "DF", "ovr": 79 },
      { "name": "스트리니치", "position": "DF", "ovr": 76 },
      { "name": "루카 모드리치", "position": "MF", "ovr": 89 },
      { "name": "라키티치", "position": "MF", "ovr": 85 },
      { "name": "브로조비치", "position": "MF", "ovr": 81 },
      { "name": "레비치", "position": "FW", "ovr": 79 },
      { "name": "만주키치", "position": "FW", "ovr": 83 },
      { "name": "페리시치", "position": "FW", "ovr": 83 }
    ]
  },
  {
    "id": "2018-BEL", "country": "벨기에", "countryCode": "BEL", "flag": "🇧🇪", "year": 2018, "result": "3위",
    "players": [
      { "name": "티보 쿠르투아", "position": "GK", "ovr": 88 },
      { "name": "토비 알데르베이럴트", "position": "DF", "ovr": 85 },
      { "name": "뱅상 콤파니", "position": "DF", "ovr": 84 },
      { "name": "얀 페르통언", "position": "DF", "ovr": 84 },
      { "name": "토마 뫼니에", "position": "DF", "ovr": 80 },
      { "name": "악셀 비첼", "position": "MF", "ovr": 83 },
      { "name": "케빈 더 브라위너", "position": "MF", "ovr": 91 },
      { "name": "마루앙 펠라이니", "position": "MF", "ovr": 80 },
      { "name": "에덴 아자르", "position": "FW", "ovr": 90 },
      { "name": "로멜루 루카쿠", "position": "FW", "ovr": 87 },
      { "name": "드리스 메르턴스", "position": "FW", "ovr": 84 }
    ]
  },
  {
    "id": "2018-ENG", "country": "잉글랜드", "countryCode": "ENG", "flag": "🇬🇧", "year": 2018, "result": "4위",
    "players": [
      { "name": "조던 픽포드", "position": "GK", "ovr": 80 },
      { "name": "카일 워커", "position": "DF", "ovr": 84 },
      { "name": "존 스톤스", "position": "DF", "ovr": 81 },
      { "name": "해리 매과이어", "position": "DF", "ovr": 80 },
      { "name": "카이런 트리피어", "position": "DF", "ovr": 80 },
      { "name": "조던 헨더슨", "position": "MF", "ovr": 82 },
      { "name": "델리 알리", "position": "MF", "ovr": 82 },
      { "name": "제시 린가드", "position": "MF", "ovr": 79 },
      { "name": "라힘 스털링", "position": "FW", "ovr": 84 },
      { "name": "해리 케인", "position": "FW", "ovr": 88 },
      { "name": "라힘 스털링", "position": "FW", "ovr": 84 }
    ]
  },
  {
    "id": "2018-RUS", "country": "러시아", "countryCode": "RUS", "flag": "🇷🇺", "year": 2018, "result": "8강",
    "players": [
      { "name": "이고리 아킨페예프", "position": "GK", "ovr": 81 },
      { "name": "마리오 페르난데스", "position": "DF", "ovr": 78 },
      { "name": "세르게이 이그나셰비치", "position": "DF", "ovr": 76 },
      { "name": "일리야 쿠텝포프", "position": "DF", "ovr": 75 },
      { "name": "유리 지르코프", "position": "DF", "ovr": 78 },
      { "name": "로만 조브닌", "position": "MF", "ovr": 75 },
      { "name": "알렉산드르 골로빈", "position": "MF", "ovr": 80 },
      { "name": "알렉산드르 사메도프", "position": "MF", "ovr": 75 },
      { "name": "데니스 체리셰프", "position": "FW", "ovr": 77 },
      { "name": "아르템 주바", "position": "FW", "ovr": 78 },
      { "name": "알렉산드르 예로멘코", "position": "FW", "ovr": 72 }
    ]
  },
  {
    "id": "2018-BRA", "country": "브라질", "countryCode": "BRA", "flag": "🇧🇷", "year": 2018, "result": "8강",
    "players": [
      { "name": "알리송 베케르", "position": "GK", "ovr": 86 },
      { "name": "다니우베", "position": "DF", "ovr": 80 },
      { "name": "치아구 시우바", "position": "DF", "ovr": 86 },
      { "name": "미란다", "position": "DF", "ovr": 83 },
      { "name": "마르셀루", "position": "DF", "ovr": 86 },
      { "name": "카세미루", "position": "MF", "ovr": 86 },
      { "name": "파울리뉴", "position": "MF", "ovr": 81 },
      { "name": "필리피 쿠티뉴", "position": "MF", "ovr": 87 },
      { "name": "윌리안", "position": "FW", "ovr": 83 },
      { "name": "가브리에우 제주스", "position": "FW", "ovr": 82 },
      { "name": "네이마르", "position": "FW", "ovr": 91 }
    ]
  },
  {
    "id": "2018-SWE", "country": "스웨덴", "countryCode": "SWE", "flag": "🇸🇪", "year": 2018, "result": "8강",
    "players": [
      { "name": "로빈 올센", "position": "GK", "ovr": 78 },
      { "name": "미카엘 루스티그", "position": "DF", "ovr": 78 },
      { "name": "안드레아스 그란크비스트", "position": "DF", "ovr": 80 },
      { "name": "빅토르 린델뢰프", "position": "DF", "ovr": 80 },
      { "name": "루드비그 아우구스틴손", "position": "DF", "ovr": 77 },
      { "name": "세바스티안 라르손", "position": "MF", "ovr": 76 },
      { "name": "알빈 에크달", "position": "MF", "ovr": 76 },
      { "name": "에밀 포르스베리", "position": "MF", "ovr": 80 },
      { "name": "빅토르 클라에손", "position": "FW", "ovr": 76 },
      { "name": "마르쿠스 베리", "position": "FW", "ovr": 76 },
      { "name": "올라 토이보넨", "position": "FW", "ovr": 75 }
    ]
  },
  {
    "id": "2018-URU", "country": "우루과이", "countryCode": "URU", "flag": "🇺🇾", "year": 2018, "result": "8강",
    "players": [
      { "name": "페르난도 무슬레라", "position": "GK", "ovr": 82 },
      { "name": "디에고 고딘", "position": "DF", "ovr": 88 },
      { "name": "호세 히메네스", "position": "DF", "ovr": 83 },
      { "name": "마르틴 카세레스", "position": "DF", "ovr": 79 },
      { "name": "디에고 라샬레", "position": "DF", "ovr": 77 },
      { "name": "마티아스 베시노", "position": "MF", "ovr": 80 },
      { "name": "로드리고 벤탕쿠르", "position": "MF", "ovr": 80 },
      { "name": "나히탄 난데스", "position": "MF", "ovr": 79 },
      { "name": "에딘손 카바니", "position": "FW", "ovr": 87 },
      { "name": "루이스 수아레스", "position": "FW", "ovr": 89 },
      { "name": "크리스티안 로드리게스", "position": "FW", "ovr": 77 }
    ]
  },
  {
    "id": "2018-DEN", "country": "덴마크", "countryCode": "DEN", "flag": "🇩🇰", "year": 2018, "result": "16강",
    "players": [
      { "name": "카스페르 슈마이켈", "position": "GK", "ovr": 83 },
      { "name": "헨리크 달스고르", "position": "DF", "ovr": 76 },
      { "name": "시몬 키에르", "position": "DF", "ovr": 81 },
      { "name": "안드레아스 크리스텐센", "position": "DF", "ovr": 80 },
      { "name": "옌스 스트뤼게르 라르센", "position": "DF", "ovr": 75 },
      { "name": "토마스 델라네이", "position": "MF", "ovr": 78 },
      { "name": "윌리암 크비스트", "position": "MF", "ovr": 75 },
      { "name": "크리스티안 에릭센", "position": "MF", "ovr": 87 },
      { "name": "유수프 풀센", "position": "FW", "ovr": 78 },
      { "name": "니콜라이 외르겐센", "position": "FW", "ovr": 76 },
      { "name": "마르틴 브레이트와이트", "position": "FW", "ovr": 75 }
    ]
  },
  {
    "id": "2018-MEX", "country": "멕시코", "countryCode": "MEX", "flag": "🇲🇽", "year": 2018, "result": "16강",
    "players": [
      { "name": "기예르모 오초아", "position": "GK", "ovr": 82 },
      { "name": "카를로스 살세도", "position": "DF", "ovr": 78 },
      { "name": "엑토르 모레노", "position": "DF", "ovr": 80 },
      { "name": "카를로스 살세도", "position": "DF", "ovr": 78 },
      { "name": "미겔 라윤", "position": "DF", "ovr": 78 },
      { "name": "엑토르 에레라", "position": "MF", "ovr": 81 },
      { "name": "안드레스 과르다도", "position": "MF", "ovr": 80 },
      { "name": "카를로스 벨라", "position": "MF", "ovr": 82 },
      { "name": "이르빙 로사노", "position": "FW", "ovr": 81 },
      { "name": "하비에르 에르난데스", "position": "FW", "ovr": 82 },
      { "name": "지오바니 도스 산토스", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2018-SUI", "country": "스위스", "countryCode": "SUI", "flag": "🇨🇭", "year": 2018, "result": "16강",
    "players": [
      { "name": "얀 좀머", "position": "GK", "ovr": 81 },
      { "name": "스테판 리히트슈타이너", "position": "DF", "ovr": 79 },
      { "name": "마누엘 아칸지", "position": "DF", "ovr": 79 },
      { "name": "파비안 셰어", "position": "DF", "ovr": 78 },
      { "name": "리카르도 로드리게스", "position": "DF", "ovr": 80 },
      { "name": "그라니트 자카", "position": "MF", "ovr": 82 },
      { "name": "발론 베흐라미", "position": "MF", "ovr": 77 },
      { "name": "셰르단 샤키리", "position": "MF", "ovr": 83 },
      { "name": "스테벤 추버", "position": "FW", "ovr": 76 },
      { "name": "하리스 세페로비치", "position": "FW", "ovr": 77 },
      { "name": "블레림 제마일리", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2018-ESP", "country": "스페인", "countryCode": "ESP", "flag": "🇪🇸", "year": 2018, "result": "16강",
    "players": [
      { "name": "다비드 데헤아", "position": "GK", "ovr": 89 },
      { "name": "다니 카르바할", "position": "DF", "ovr": 84 },
      { "name": "세르히오 라모스", "position": "DF", "ovr": 89 },
      { "name": "헤라르드 피케", "position": "DF", "ovr": 87 },
      { "name": "조르디 알바", "position": "DF", "ovr": 86 },
      { "name": "세르히오 부스케츠", "position": "MF", "ovr": 87 },
      { "name": "안드레스 이니에스타", "position": "MF", "ovr": 88 },
      { "name": "이스코", "position": "MF", "ovr": 85 },
      { "name": "다비드 실바", "position": "FW", "ovr": 87 },
      { "name": "디에고 코스타", "position": "FW", "ovr": 84 },
      { "name": "마르코 아센시오", "position": "FW", "ovr": 82 }
    ]
  },
  {
    "id": "2018-ARG", "country": "아르헨티나", "countryCode": "ARG", "flag": "🇦🇷", "year": 2018, "result": "16강",
    "players": [
      { "name": "프랑코 아르마니", "position": "GK", "ovr": 78 },
      { "name": "니콜라스 오타멘디", "position": "DF", "ovr": 84 },
      { "name": "마르코스 로호", "position": "DF", "ovr": 80 },
      { "name": "가브리엘 메르카도", "position": "DF", "ovr": 77 },
      { "name": "니콜라스 타글리아피코", "position": "DF", "ovr": 78 },
      { "name": "하비에르 마스체라노", "position": "MF", "ovr": 81 },
      { "name": "에베르 바네가", "position": "MF", "ovr": 80 },
      { "name": "앙헬 디 마리아", "position": "MF", "ovr": 85 },
      { "name": "리오넬 메시", "position": "FW", "ovr": 94 },
      { "name": "세르히오 아구에로", "position": "FW", "ovr": 88 },
      { "name": "곤살로 이과인", "position": "FW", "ovr": 84 }
    ]
  },
  {
    "id": "2018-JPN", "country": "일본", "countryCode": "JPN", "flag": "🇯🇵", "year": 2018, "result": "16강",
    "players": [
      { "name": "가와시마 에이지", "position": "GK", "ovr": 76 },
      { "name": "사카이 히로키", "position": "DF", "ovr": 79 },
      { "name": "요시다 마야", "position": "DF", "ovr": 80 },
      { "name": "쇼지 겐", "position": "DF", "ovr": 75 },
      { "name": "나가토모 유토", "position": "DF", "ovr": 78 },
      { "name": "하세베 마코토", "position": "MF", "ovr": 78 },
      { "name": "시바사키 가쿠", "position": "MF", "ovr": 77 },
      { "name": "가가와 신지", "position": "MF", "ovr": 80 },
      { "name": "하라구치 겐키", "position": "FW", "ovr": 77 },
      { "name": "오사코 유야", "position": "FW", "ovr": 77 },
      { "name": "이누이 다카시", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2018-COL", "country": "콜롬비아", "countryCode": "COL", "flag": "🇨🇴", "year": 2018, "result": "16강",
    "players": [
      { "name": "다비드 오스피나", "position": "GK", "ovr": 80 },
      { "name": "산티아고 아리아스", "position": "DF", "ovr": 78 },
      { "name": "다빈손 산체스", "position": "DF", "ovr": 82 },
      { "name": "예리 미나", "position": "DF", "ovr": 80 },
      { "name": "요한 모히카", "position": "DF", "ovr": 76 },
      { "name": "카를로스 산체스", "position": "MF", "ovr": 78 },
      { "name": "하메스 로드리게스", "position": "MF", "ovr": 86 },
      { "name": "후안 콰드라도", "position": "MF", "ovr": 82 },
      { "name": "후안 키테로", "position": "FW", "ovr": 78 },
      { "name": "라다멜 팔카오", "position": "FW", "ovr": 84 },
      { "name": "카를로스 바카", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2018-POR", "country": "포르투갈", "countryCode": "POR", "flag": "🇵🇹", "year": 2018, "result": "16강",
    "players": [
      { "name": "후이 파트리시우", "position": "GK", "ovr": 83 },
      { "name": "세드리크 소아레스", "position": "DF", "ovr": 78 },
      { "name": "페페", "position": "DF", "ovr": 83 },
      { "name": "조제 폰트", "position": "DF", "ovr": 79 },
      { "name": "하파엘 게헤이루", "position": "DF", "ovr": 80 },
      { "name": "윌리암 카르발류", "position": "MF", "ovr": 80 },
      { "name": "주앙 모티뉴", "position": "MF", "ovr": 82 },
      { "name": "베르나르두 시우바", "position": "MF", "ovr": 84 },
      { "name": "곤살루 게데스", "position": "FW", "ovr": 79 },
      { "name": "크리스티아누 호날두", "position": "FW", "ovr": 94 },
      { "name": "안드레 시우바", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2018-NGA", "country": "나이지리아", "countryCode": "NGA", "flag": "🇳🇬", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "프랜시스 우조호", "position": "GK", "ovr": 74 },
      { "name": "케네스 오메루오", "position": "DF", "ovr": 76 },
      { "name": "윌리엄 트로스트에콩", "position": "DF", "ovr": 74 },
      { "name": "레온 발로건", "position": "DF", "ovr": 75 },
      { "name": "브라이언 이도우", "position": "DF", "ovr": 73 },
      { "name": "윌프레드 은디디", "position": "MF", "ovr": 81 },
      { "name": "존 오비 미켈", "position": "MF", "ovr": 78 },
      { "name": "오기네코 에테보", "position": "MF", "ovr": 75 },
      { "name": "빅터 모지스", "position": "FW", "ovr": 79 },
      { "name": "오딘 이갈로", "position": "FW", "ovr": 76 },
      { "name": "알렉스 이워비", "position": "FW", "ovr": 77 }
    ]
  },
  {
    "id": "2018-KOR", "country": "대한민국", "countryCode": "KOR", "flag": "🇰🇷", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "조현우", "position": "GK", "ovr": 78 },
      { "name": "이용", "position": "DF", "ovr": 74 },
      { "name": "장현수", "position": "DF", "ovr": 74 },
      { "name": "김영권", "position": "DF", "ovr": 76 },
      { "name": "박주호", "position": "DF", "ovr": 74 },
      { "name": "기성용", "position": "MF", "ovr": 79 },
      { "name": "정우영", "position": "MF", "ovr": 73 },
      { "name": "이재성", "position": "MF", "ovr": 75 },
      { "name": "손흥민", "position": "FW", "ovr": 85 },
      { "name": "황희찬", "position": "FW", "ovr": 74 },
      { "name": "구자철", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2018-GER", "country": "독일", "countryCode": "GER", "flag": "🇩🇪", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "마누엘 노이어", "position": "GK", "ovr": 89 },
      { "name": "요주아 키미히", "position": "DF", "ovr": 84 },
      { "name": "제롬 보아텡", "position": "DF", "ovr": 84 },
      { "name": "마츠 후멜스", "position": "DF", "ovr": 86 },
      { "name": "요나스 헥토어", "position": "DF", "ovr": 79 },
      { "name": "토니 크로스", "position": "MF", "ovr": 89 },
      { "name": "사미 케디라", "position": "MF", "ovr": 82 },
      { "name": "메수트 외질", "position": "MF", "ovr": 86 },
      { "name": "토마스 뮐러", "position": "FW", "ovr": 85 },
      { "name": "티모 베르너", "position": "FW", "ovr": 82 },
      { "name": "율리안 드락슬러", "position": "FW", "ovr": 82 }
    ]
  },
  {
    "id": "2018-MAR", "country": "모로코", "countryCode": "MAR", "flag": "🇲🇦", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "무니르 모하메디", "position": "GK", "ovr": 75 },
      { "name": "아슈라프 하키미", "position": "DF", "ovr": 80 },
      { "name": "메흐디 베나티아", "position": "DF", "ovr": 82 },
      { "name": "로맹 사이스", "position": "DF", "ovr": 77 },
      { "name": "나빌 디라르", "position": "DF", "ovr": 76 },
      { "name": "음바르크 부수파", "position": "MF", "ovr": 77 },
      { "name": "유네스 벨한다", "position": "MF", "ovr": 78 },
      { "name": "하킴 지예흐", "position": "MF", "ovr": 81 },
      { "name": "노르딘 암라바트", "position": "FW", "ovr": 77 },
      { "name": "칼리드 부타이브", "position": "FW", "ovr": 74 },
      { "name": "유세프 엔네시리", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2018-KSA", "country": "사우디아라비아", "countryCode": "KSA", "flag": "🇸🇦", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "압둘라 알마이우프", "position": "GK", "ovr": 72 },
      { "name": "야세르 알샤흐라니", "position": "DF", "ovr": 73 },
      { "name": "오마르 하우사위", "position": "DF", "ovr": 71 },
      { "name": "오사마 하우사위", "position": "DF", "ovr": 71 },
      { "name": "모하메드 알브라이크", "position": "DF", "ovr": 71 },
      { "name": "압둘라 오타이프", "position": "MF", "ovr": 72 },
      { "name": "타이시르 알자심", "position": "MF", "ovr": 74 },
      { "name": "살만 알파라지", "position": "MF", "ovr": 72 },
      { "name": "살렘 알다우사리", "position": "FW", "ovr": 74 },
      { "name": "모하메드 알사하위", "position": "FW", "ovr": 72 },
      { "name": "파하드 알무왈라드", "position": "FW", "ovr": 73 }
    ]
  },
  {
    "id": "2018-SEN", "country": "세네갈", "countryCode": "SEN", "flag": "🇸🇳", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "쿠팡 은디아예", "position": "GK", "ovr": 75 },
      { "name": "라미느 가삼", "position": "DF", "ovr": 76 },
      { "name": "칼리두 쿨리발리", "position": "DF", "ovr": 85 },
      { "name": "살리프 사네", "position": "DF", "ovr": 77 },
      { "name": "유수프 사바리", "position": "DF", "ovr": 74 },
      { "name": "이드리사 게예", "position": "MF", "ovr": 81 },
      { "name": "알프레드 은디아예", "position": "MF", "ovr": 76 },
      { "name": "셰이쿠 쿠야테", "position": "MF", "ovr": 78 },
      { "name": "사디오 마네", "position": "FW", "ovr": 87 },
      { "name": "음바예 니앙", "position": "FW", "ovr": 77 },
      { "name": "이스마일라 사르", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2018-SRB", "country": "세르비아", "countryCode": "SRB", "flag": "🇷🇸", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "블라디미르 스토이코비치", "position": "GK", "ovr": 76 },
      { "name": "안티오니오 루카비나", "position": "DF", "ovr": 74 },
      { "name": "두샨 타디치", "position": "DF", "ovr": 75 },
      { "name": "니콜라 밀렌코비치", "position": "DF", "ovr": 77 },
      { "name": "알렉산다르 콜라로프", "position": "DF", "ovr": 80 },
      { "name": "네마냐 마티치", "position": "MF", "ovr": 83 },
      { "name": "루카 밀리보예비치", "position": "MF", "ovr": 78 },
      { "name": "세르게이 밀린코비치사비치", "position": "MF", "ovr": 82 },
      { "name": "두샨 타디치", "position": "FW", "ovr": 81 },
      { "name": "알렉산다르 미트로비치", "position": "FW", "ovr": 80 },
      { "name": "안드리야 지브코비치", "position": "FW", "ovr": 75 }
    ]
  },
  {
    "id": "2018-ISL", "country": "아이슬란드", "countryCode": "ISL", "flag": "🇮🇸", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "한네스 토르 할도르손", "position": "GK", "ovr": 76 },
      { "name": "비르키르 사에바르손", "position": "DF", "ovr": 74 },
      { "name": "라그나르 시구르드손", "position": "DF", "ovr": 77 },
      { "name": "카리 아르나손", "position": "DF", "ovr": 75 },
      { "name": "혜뤼두르 마그누손", "position": "DF", "ovr": 73 },
      { "name": "에밀 할프레드손", "position": "MF", "ovr": 75 },
      { "name": "길피 시구르드손", "position": "MF", "ovr": 82 },
      { "name": "비르키르 비아르나손", "position": "MF", "ovr": 77 },
      { "name": "요한 베르그 구드문드손", "position": "FW", "ovr": 76 },
      { "name": "알프레드 핀보가손", "position": "FW", "ovr": 76 },
      { "name": "욘 다디 보드바르손", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2018-IRN", "country": "이란", "countryCode": "IRN", "flag": "🇮🇷", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "알리레자 베이란반드", "position": "GK", "ovr": 77 },
      { "name": "라민 레자에이안", "position": "DF", "ovr": 74 },
      { "name": "모르테자 푸랄리간지", "position": "DF", "ovr": 74 },
      { "name": "마지드 호세이니", "position": "DF", "ovr": 73 },
      { "name": "밀라드 모함마디", "position": "DF", "ovr": 73 },
      { "name": "마수드 쇼자에이", "position": "MF", "ovr": 75 },
      { "name": "오미드 에브라히미", "position": "MF", "ovr": 74 },
      { "name": "에산 하지사피", "position": "MF", "ovr": 76 },
      { "name": "알리레자 자한바크슈", "position": "FW", "ovr": 78 },
      { "name": "사르다르 아즈문", "position": "FW", "ovr": 79 },
      { "name": "메흐디 타레미", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2018-EGY", "country": "이집트", "countryCode": "EGY", "flag": "🇪🇬", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "에삼 엘하다리", "position": "GK", "ovr": 75 },
      { "name": "아흐메드 파티", "position": "DF", "ovr": 74 },
      { "name": "알리 가발라", "position": "DF", "ovr": 73 },
      { "name": "아흐메드 헤가지", "position": "DF", "ovr": 76 },
      { "name": "아흐메드 엘모하마디", "position": "DF", "ovr": 76 },
      { "name": "타레크 하메드", "position": "MF", "ovr": 74 },
      { "name": "모하메드 엘네니", "position": "MF", "ovr": 76 },
      { "name": "압달라 사이드", "position": "MF", "ovr": 74 },
      { "name": "트레제게", "position": "FW", "ovr": 74 },
      { "name": "모하메드 살라", "position": "FW", "ovr": 88 },
      { "name": "마르완 모센", "position": "FW", "ovr": 73 }
    ]
  },
  {
    "id": "2018-CRC", "country": "코스타리카", "countryCode": "CRC", "flag": "🇨🇷", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "케일러 나바스", "position": "GK", "ovr": 84 },
      { "name": "크리스티안 감보아", "position": "DF", "ovr": 75 },
      { "name": "지안카를로 곤살레스", "position": "DF", "ovr": 75 },
      { "name": "오스카르 두아르테", "position": "DF", "ovr": 75 },
      { "name": "브라이언 오비에도", "position": "DF", "ovr": 76 },
      { "name": "셀소 보르헤스", "position": "MF", "ovr": 77 },
      { "name": "다비드 게스만", "position": "MF", "ovr": 74 },
      { "name": "브라이언 루이스", "position": "MF", "ovr": 78 },
      { "name": "호엘 캄벨", "position": "FW", "ovr": 75 },
      { "name": "마르코 우레냐", "position": "FW", "ovr": 74 },
      { "name": "크리스티안 보랄레스", "position": "FW", "ovr": 73 }
    ]
  },
  {
    "id": "2018-TUN", "country": "튀니지", "countryCode": "TUN", "flag": "🇹🇳", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "무에즈 하산", "position": "GK", "ovr": 74 },
      { "name": "알리 마알룰", "position": "DF", "ovr": 76 },
      { "name": "야시느 메리아", "position": "DF", "ovr": 74 },
      { "name": "시암 벤유세프", "position": "DF", "ovr": 74 },
      { "name": "디라르 벤사이드", "position": "DF", "ovr": 73 },
      { "name": "베니가체르 페르하니", "position": "MF", "ovr": 73 },
      { "name": "엘리에스 스히리", "position": "MF", "ovr": 75 },
      { "name": "와비 카즈리", "position": "MF", "ovr": 77 },
      { "name": "유세프 음사크니", "position": "FW", "ovr": 76 },
      { "name": "피라스 벤나세르", "position": "FW", "ovr": 74 },
      { "name": "사베르 카릴리", "position": "FW", "ovr": 72 }
    ]
  },
  {
    "id": "2018-PAN", "country": "파나마", "countryCode": "PAN", "flag": "🇵🇦", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "헤이메 페네도", "position": "GK", "ovr": 73 },
      { "name": "미첼 무리요", "position": "DF", "ovr": 72 },
      { "name": "펠리페 발로이", "position": "DF", "ovr": 72 },
      { "name": "로만 토레스", "position": "DF", "ovr": 73 },
      { "name": "에릭 데이비스", "position": "DF", "ovr": 71 },
      { "name": "고브렐 고메스", "position": "MF", "ovr": 71 },
      { "name": "아니발 고도이", "position": "MF", "ovr": 72 },
      { "name": "아르만도 쿠퍼", "position": "MF", "ovr": 71 },
      { "name": "알베르토 케베도", "position": "FW", "ovr": 70 },
      { "name": "블라스 페레스", "position": "FW", "ovr": 71 },
      { "name": "이스마엘 디아스", "position": "FW", "ovr": 70 }
    ]
  },
  {
    "id": "2018-PER", "country": "페루", "countryCode": "PER", "flag": "🇵🇪", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "페드로 가예세", "position": "GK", "ovr": 75 },
      { "name": "루이스 아드빙쿨라", "position": "DF", "ovr": 76 },
      { "name": "알베르토 로드리게스", "position": "DF", "ovr": 75 },
      { "name": "크리스티안 라모스", "position": "DF", "ovr": 74 },
      { "name": "미겔 트라우코", "position": "DF", "ovr": 75 },
      { "name": "레나토 타피아", "position": "MF", "ovr": 76 },
      { "name": "예페르손 파르판", "position": "MF", "ovr": 78 },
      { "name": "크리스티안 쿠에바", "position": "MF", "ovr": 77 },
      { "name": "안드레 카리요", "position": "FW", "ovr": 77 },
      { "name": "파올로 게레로", "position": "FW", "ovr": 79 },
      { "name": "에디손 플로레스", "position": "FW", "ovr": 74 }
    ]
  },
  {
    "id": "2018-POL", "country": "폴란드", "countryCode": "POL", "flag": "🇵🇱", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "보이치에흐 슈쳉스니", "position": "GK", "ovr": 83 },
      { "name": "우카시 피슈첵", "position": "DF", "ovr": 80 },
      { "name": "카밀 글리크", "position": "DF", "ovr": 80 },
      { "name": "얀 베드나레크", "position": "DF", "ovr": 76 },
      { "name": "마치에이 리브스", "position": "DF", "ovr": 74 },
      { "name": "그제고시 크리호비아크", "position": "MF", "ovr": 80 },
      { "name": "피오트르 지엘린스키", "position": "MF", "ovr": 82 },
      { "name": "야쿠프 브와슈치코프스키", "position": "MF", "ovr": 76 },
      { "name": "카밀 그로시츠키", "position": "FW", "ovr": 77 },
      { "name": "로베르트 레반도프스키", "position": "FW", "ovr": 90 },
      { "name": "아르카디우시 밀리크", "position": "FW", "ovr": 79 }
    ]
  },
  {
    "id": "2018-AUS", "country": "호주", "countryCode": "AUS", "flag": "🇦🇺", "year": 2018, "result": "조별리그",
    "players": [
      { "name": "매슈 라이언", "position": "GK", "ovr": 79 },
      { "name": "조시 리스던", "position": "DF", "ovr": 73 },
      { "name": "트렌트 사인즈베리", "position": "DF", "ovr": 75 },
      { "name": "마크 밀리건", "position": "DF", "ovr": 75 },
      { "name": "아지즈 베히치", "position": "DF", "ovr": 74 },
      { "name": "아론 무이", "position": "MF", "ovr": 78 },
      { "name": "마일 예디나크", "position": "MF", "ovr": 76 },
      { "name": "톰 로기치", "position": "MF", "ovr": 76 },
      { "name": "마티유 르키", "position": "FW", "ovr": 74 },
      { "name": "안드루 나바우트", "position": "FW", "ovr": 73 },
      { "name": "로비 크루즈", "position": "FW", "ovr": 75 }
    ]
  },
  /* ===================== 2022 ===================== */
  {
    "id": "2022-ARG", "country": "아르헨티나", "countryCode": "ARG", "flag": "🇦🇷", "year": 2022, "result": "우승",
    "players": [
      { "name": "에밀리아노 마르티네스", "position": "GK", "ovr": 85 },
      { "name": "몰리나", "position": "DF", "ovr": 79 },
      { "name": "크리스티안 로메로", "position": "DF", "ovr": 84 },
      { "name": "오타멘디", "position": "DF", "ovr": 82 },
      { "name": "타글리아피코", "position": "DF", "ovr": 79 },
      { "name": "데 파울", "position": "MF", "ovr": 83 },
      { "name": "엔조 페르난데스", "position": "MF", "ovr": 83 },
      { "name": "맥 알리스터", "position": "MF", "ovr": 83 },
      { "name": "리오넬 메시", "position": "FW", "ovr": 94 },
      { "name": "훌리안 알바레스", "position": "FW", "ovr": 83 },
      { "name": "디 마리아", "position": "FW", "ovr": 84 }
    ]
  },
  {
    "id": "2022-FRA", "country": "프랑스", "countryCode": "FRA", "flag": "🇫🇷", "year": 2022, "result": "준우승",
    "players": [
      { "name": "위고 요리스", "position": "GK", "ovr": 85 },
      { "name": "쥘 쿤데", "position": "DF", "ovr": 82 },
      { "name": "라파엘 바란", "position": "DF", "ovr": 85 },
      { "name": "다요 우파메카노", "position": "DF", "ovr": 82 },
      { "name": "테오 에르난데스", "position": "DF", "ovr": 84 },
      { "name": "오렐리앵 추아메니", "position": "MF", "ovr": 84 },
      { "name": "아드리앵 라비오", "position": "MF", "ovr": 82 },
      { "name": "앙투안 그리즈만", "position": "MF", "ovr": 87 },
      { "name": "킬리안 음바페", "position": "FW", "ovr": 93 },
      { "name": "올리비에 지루", "position": "FW", "ovr": 84 },
      { "name": "우스만 뎀벨레", "position": "FW", "ovr": 84 }
    ]
  },
  {
    "id": "2022-CRO", "country": "크로아티아", "countryCode": "CRO", "flag": "🇭🇷", "year": 2022, "result": "3위",
    "players": [
      { "name": "도미니크 리바코비치", "position": "GK", "ovr": 84 },
      { "name": "요시프 유라노비치", "position": "DF", "ovr": 80 },
      { "name": "데얀 로브렌", "position": "DF", "ovr": 80 },
      { "name": "요슈코 그바르디올", "position": "DF", "ovr": 84 },
      { "name": "보르나 소사", "position": "DF", "ovr": 79 },
      { "name": "루카 모드리치", "position": "MF", "ovr": 88 },
      { "name": "마테오 코바치치", "position": "MF", "ovr": 84 },
      { "name": "마르첼로 브로조비치", "position": "MF", "ovr": 84 },
      { "name": "이반 페리시치", "position": "FW", "ovr": 84 },
      { "name": "안드레이 크라마리치", "position": "FW", "ovr": 82 },
      { "name": "미슬라브 오르시치", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2022-MAR", "country": "모로코", "countryCode": "MAR", "flag": "🇲🇦", "year": 2022, "result": "4위",
    "players": [
      { "name": "야신 부누", "position": "GK", "ovr": 85 },
      { "name": "아슈라프 하키미", "position": "DF", "ovr": 85 },
      { "name": "로맹 사이스", "position": "DF", "ovr": 79 },
      { "name": "나예프 아게르드", "position": "DF", "ovr": 79 },
      { "name": "누사이르 마즈라위", "position": "DF", "ovr": 80 },
      { "name": "소피안 암라바트", "position": "MF", "ovr": 83 },
      { "name": "아젯딘 우나히", "position": "MF", "ovr": 79 },
      { "name": "셀림 아말라", "position": "MF", "ovr": 78 },
      { "name": "하킴 지예시", "position": "FW", "ovr": 83 },
      { "name": "유세프 엔네시리", "position": "FW", "ovr": 80 },
      { "name": "소피안 부팔", "position": "FW", "ovr": 80 }
    ]
  },
  {
    "id": "2022-NED", "country": "네덜란드", "countryCode": "NED", "flag": "🇳🇱", "year": 2022, "result": "8강",
    "players": [
      { "name": "안드리스 노페르트", "position": "GK", "ovr": 79 },
      { "name": "덴절 둠프리스", "position": "DF", "ovr": 82 },
      { "name": "버질 반 다이크", "position": "DF", "ovr": 89 },
      { "name": "나탄 아케", "position": "DF", "ovr": 83 },
      { "name": "다일리 블린트", "position": "DF", "ovr": 81 },
      { "name": "프렝키 더 용", "position": "MF", "ovr": 86 },
      { "name": "마르턴 더 로온", "position": "MF", "ovr": 79 },
      { "name": "다비 클라선", "position": "MF", "ovr": 80 },
      { "name": "스테번 베르흐베인", "position": "FW", "ovr": 80 },
      { "name": "코디 학포", "position": "FW", "ovr": 82 },
      { "name": "멤피스 데파이", "position": "FW", "ovr": 84 }
    ]
  },
  {
    "id": "2022-BRA", "country": "브라질", "countryCode": "BRA", "flag": "🇧🇷", "year": 2022, "result": "8강",
    "players": [
      { "name": "알리송", "position": "GK", "ovr": 89 },
      { "name": "다닐루", "position": "DF", "ovr": 81 },
      { "name": "마르키뉴스", "position": "DF", "ovr": 86 },
      { "name": "치아구 시우바", "position": "DF", "ovr": 85 },
      { "name": "알렉스 산드루", "position": "DF", "ovr": 80 },
      { "name": "카세미루", "position": "MF", "ovr": 86 },
      { "name": "루카스 파케타", "position": "MF", "ovr": 83 },
      { "name": "프레드", "position": "MF", "ovr": 79 },
      { "name": "히샤를리송", "position": "FW", "ovr": 83 },
      { "name": "네이마르", "position": "FW", "ovr": 89 },
      { "name": "비니시우스 주니오르", "position": "FW", "ovr": 86 }
    ]
  },
  {
    "id": "2022-ENG", "country": "잉글랜드", "countryCode": "ENG", "flag": "🇬🇧", "year": 2022, "result": "8강",
    "players": [
      { "name": "조던 픽포드", "position": "GK", "ovr": 83 },
      { "name": "카일 워커", "position": "DF", "ovr": 84 },
      { "name": "존 스톤스", "position": "DF", "ovr": 84 },
      { "name": "해리 매과이어", "position": "DF", "ovr": 82 },
      { "name": "루크 쇼", "position": "DF", "ovr": 82 },
      { "name": "주드 벨링엄", "position": "MF", "ovr": 86 },
      { "name": "데클란 라이스", "position": "MF", "ovr": 84 },
      { "name": "조던 헨더슨", "position": "MF", "ovr": 81 },
      { "name": "부카요 사카", "position": "FW", "ovr": 84 },
      { "name": "해리 케인", "position": "FW", "ovr": 89 },
      { "name": "필 포든", "position": "FW", "ovr": 85 }
    ]
  },
  {
    "id": "2022-POR", "country": "포르투갈", "countryCode": "POR", "flag": "🇵🇹", "year": 2022, "result": "8강",
    "players": [
      { "name": "디오구 코스타", "position": "GK", "ovr": 83 },
      { "name": "주앙 칸셀루", "position": "DF", "ovr": 85 },
      { "name": "후벵 디아스", "position": "DF", "ovr": 86 },
      { "name": "펩 펠리쉬", "position": "DF", "ovr": 79 },
      { "name": "하파엘 게헤이루", "position": "DF", "ovr": 81 },
      { "name": "주앙 팔리냐", "position": "MF", "ovr": 82 },
      { "name": "베르나르두 실바", "position": "MF", "ovr": 87 },
      { "name": "브루누 페르난드스", "position": "MF", "ovr": 86 },
      { "name": "주앙 펠릭스", "position": "FW", "ovr": 83 },
      { "name": "크리스티아누 호날두", "position": "FW", "ovr": 88 },
      { "name": "하파엘 레앙", "position": "FW", "ovr": 85 }
    ]
  },
  {
    "id": "2022-KOR", "country": "대한민국", "countryCode": "KOR", "flag": "🇰🇷", "year": 2022, "result": "16강",
    "players": [
      { "name": "김승규", "position": "GK", "ovr": 77 },
      { "name": "김문환", "position": "DF", "ovr": 74 },
      { "name": "김민재", "position": "DF", "ovr": 85 },
      { "name": "김영권", "position": "DF", "ovr": 76 },
      { "name": "김진수", "position": "DF", "ovr": 76 },
      { "name": "황인범", "position": "MF", "ovr": 78 },
      { "name": "정우영", "position": "MF", "ovr": 75 },
      { "name": "이재성", "position": "MF", "ovr": 78 },
      { "name": "손흥민", "position": "FW", "ovr": 87 },
      { "name": "조규성", "position": "FW", "ovr": 76 },
      { "name": "황희찬", "position": "FW", "ovr": 80 }
    ]
  },
  {
    "id": "2022-USA", "country": "미국", "countryCode": "USA", "flag": "🇺🇸", "year": 2022, "result": "16강",
    "players": [
      { "name": "맷 터너", "position": "GK", "ovr": 78 },
      { "name": "세르히뇨 데스트", "position": "DF", "ovr": 78 },
      { "name": "월커 짐머만", "position": "DF", "ovr": 77 },
      { "name": "팀 림", "position": "DF", "ovr": 77 },
      { "name": "안토니 로빈슨", "position": "DF", "ovr": 78 },
      { "name": "타일러 애덤스", "position": "MF", "ovr": 80 },
      { "name": "웨스턴 맥케니", "position": "MF", "ovr": 80 },
      { "name": "유누스 무사", "position": "MF", "ovr": 78 },
      { "name": "티모시 웨아", "position": "FW", "ovr": 77 },
      { "name": "크리스티안 풀리식", "position": "FW", "ovr": 83 },
      { "name": "지오반니 레이나", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2022-SEN", "country": "세네갈", "countryCode": "SEN", "flag": "🇸🇳", "year": 2022, "result": "16강",
    "players": [
      { "name": "에두아르 멘디", "position": "GK", "ovr": 84 },
      { "name": "유수프 사바리", "position": "DF", "ovr": 75 },
      { "name": "쿨리발리", "position": "DF", "ovr": 84 },
      { "name": "압두 디알로", "position": "DF", "ovr": 78 },
      { "name": "이스마일 자코브스", "position": "DF", "ovr": 76 },
      { "name": "이드리사 게예", "position": "MF", "ovr": 81 },
      { "name": "파페 게예", "position": "MF", "ovr": 77 },
      { "name": "나니 파테 망", "position": "MF", "ovr": 76 },
      { "name": "이스마일라 사르", "position": "FW", "ovr": 80 },
      { "name": "불라예 디아", "position": "FW", "ovr": 78 },
      { "name": "크레팽 디아타", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2022-SUI", "country": "스위스", "countryCode": "SUI", "flag": "🇨🇭", "year": 2022, "result": "16강",
    "players": [
      { "name": "얀 좀머", "position": "GK", "ovr": 83 },
      { "name": "실반 비드머", "position": "DF", "ovr": 75 },
      { "name": "마누엘 아칸지", "position": "DF", "ovr": 83 },
      { "name": "니코 엘베디", "position": "DF", "ovr": 80 },
      { "name": "히카르두 호드리게스", "position": "DF", "ovr": 79 },
      { "name": "그라니트 자카", "position": "MF", "ovr": 84 },
      { "name": "레모 프로일러", "position": "MF", "ovr": 78 },
      { "name": "잰드로 트로사르", "position": "MF", "ovr": 80 },
      { "name": "제르단 샤키리", "position": "FW", "ovr": 81 },
      { "name": "브렐 엠볼로", "position": "FW", "ovr": 79 },
      { "name": "루벤 바르가스", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2022-ESP", "country": "스페인", "countryCode": "ESP", "flag": "🇪🇸", "year": 2022, "result": "16강",
    "players": [
      { "name": "우나이 시몬", "position": "GK", "ovr": 84 },
      { "name": "다니 카르바할", "position": "DF", "ovr": 82 },
      { "name": "로드리", "position": "DF", "ovr": 86 },
      { "name": "에므리크 라포르트", "position": "DF", "ovr": 84 },
      { "name": "조르디 알바", "position": "DF", "ovr": 84 },
      { "name": "세르히오 부스케츠", "position": "MF", "ovr": 84 },
      { "name": "페드리", "position": "MF", "ovr": 85 },
      { "name": "가비", "position": "MF", "ovr": 82 },
      { "name": "페란 토레스", "position": "FW", "ovr": 81 },
      { "name": "알바로 모라타", "position": "FW", "ovr": 83 },
      { "name": "다니 올모", "position": "FW", "ovr": 82 }
    ]
  },
  {
    "id": "2022-JPN", "country": "일본", "countryCode": "JPN", "flag": "🇯🇵", "year": 2022, "result": "16강",
    "players": [
      { "name": "곤다 슈이치", "position": "GK", "ovr": 77 },
      { "name": "사카이 히로키", "position": "DF", "ovr": 77 },
      { "name": "요시다 마야", "position": "DF", "ovr": 79 },
      { "name": "이타쿠라 코", "position": "DF", "ovr": 78 },
      { "name": "나가토모 유토", "position": "DF", "ovr": 76 },
      { "name": "엔도 와타루", "position": "MF", "ovr": 80 },
      { "name": "다나카 아오", "position": "MF", "ovr": 76 },
      { "name": "가마다 다이치", "position": "MF", "ovr": 81 },
      { "name": "이토 준야", "position": "FW", "ovr": 78 },
      { "name": "마에다 다이젠", "position": "FW", "ovr": 75 },
      { "name": "구보 다케후사", "position": "FW", "ovr": 80 }
    ]
  },
  {
    "id": "2022-POL", "country": "폴란드", "countryCode": "POL", "flag": "🇵🇱", "year": 2022, "result": "16강",
    "players": [
      { "name": "보이치에흐 슈쳉스니", "position": "GK", "ovr": 85 },
      { "name": "마테우시 비에테스카", "position": "DF", "ovr": 74 },
      { "name": "카밀 글리크", "position": "DF", "ovr": 76 },
      { "name": "야쿠브 키비오르", "position": "DF", "ovr": 77 },
      { "name": "마테우시 카시", "position": "DF", "ovr": 75 },
      { "name": "그제고시 크리호비아크", "position": "MF", "ovr": 78 },
      { "name": "피오트르 지엘린스키", "position": "MF", "ovr": 83 },
      { "name": "크리스티안 비엘리크", "position": "MF", "ovr": 75 },
      { "name": "카밀 그로시츠키", "position": "FW", "ovr": 75 },
      { "name": "로베르트 레반도프스키", "position": "FW", "ovr": 90 },
      { "name": "아르카디우시 밀리크", "position": "FW", "ovr": 78 }
    ]
  },
  {
    "id": "2022-AUS", "country": "호주", "countryCode": "AUS", "flag": "🇦🇺", "year": 2022, "result": "16강",
    "players": [
      { "name": "매슈 라이언", "position": "GK", "ovr": 78 },
      { "name": "네이선 앳킨슨", "position": "DF", "ovr": 71 },
      { "name": "해리 사우터", "position": "DF", "ovr": 72 },
      { "name": "카이 롤스", "position": "DF", "ovr": 71 },
      { "name": "애지즈 베히치", "position": "DF", "ovr": 71 },
      { "name": "아론 무이", "position": "MF", "ovr": 76 },
      { "name": "잭슨 어바인", "position": "MF", "ovr": 73 },
      { "name": "리키 레쿠르트", "position": "MF", "ovr": 71 },
      { "name": "매슈 레키", "position": "FW", "ovr": 74 },
      { "name": "미첼 듀크", "position": "FW", "ovr": 71 },
      { "name": "크레이그 굿윈", "position": "FW", "ovr": 72 }
    ]
  },
  {
    "id": "2022-GHA", "country": "가나", "countryCode": "GHA", "flag": "🇬🇭", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "로렌스 아티 지구", "position": "GK", "ovr": 72 },
      { "name": "타리크 람프티", "position": "DF", "ovr": 74 },
      { "name": "알렉산데르 디쿠", "position": "DF", "ovr": 74 },
      { "name": "다니엘 아마르티", "position": "DF", "ovr": 75 },
      { "name": "기드온 멘사", "position": "DF", "ovr": 73 },
      { "name": "토마스 파티", "position": "MF", "ovr": 82 },
      { "name": "모하메드 쿠두스", "position": "MF", "ovr": 79 },
      { "name": "살리스 아브두 사마드", "position": "MF", "ovr": 74 },
      { "name": "조던 아예우", "position": "FW", "ovr": 76 },
      { "name": "이냐키 윌리암스", "position": "FW", "ovr": 77 },
      { "name": "안드레 아예우", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2022-DEN", "country": "덴마크", "countryCode": "DEN", "flag": "🇩🇰", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "카스페르 슈마이켈", "position": "GK", "ovr": 82 },
      { "name": "요아킴 멜레", "position": "DF", "ovr": 76 },
      { "name": "안드레아스 크리스텐센", "position": "DF", "ovr": 82 },
      { "name": "시몬 키에르", "position": "DF", "ovr": 81 },
      { "name": "요아킴 안데르센", "position": "DF", "ovr": 80 },
      { "name": "토마스 델라니", "position": "MF", "ovr": 78 },
      { "name": "피에르 에밀 호이비에르", "position": "MF", "ovr": 82 },
      { "name": "크리스티안 에릭센", "position": "MF", "ovr": 84 },
      { "name": "안드레아스 스코우 올센", "position": "FW", "ovr": 77 },
      { "name": "라스무스 호일룬", "position": "FW", "ovr": 76 },
      { "name": "미켈 다믹스고르", "position": "FW", "ovr": 77 }
    ]
  },
  {
    "id": "2022-GER", "country": "독일", "countryCode": "GER", "flag": "🇩🇪", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "마누엘 노이어", "position": "GK", "ovr": 87 },
      { "name": "다비드 라움", "position": "DF", "ovr": 79 },
      { "name": "안토니오 뤼디거", "position": "DF", "ovr": 86 },
      { "name": "니클라스 쥘레", "position": "DF", "ovr": 81 },
      { "name": "틸로 케러", "position": "DF", "ovr": 78 },
      { "name": "요슈아 키미히", "position": "MF", "ovr": 87 },
      { "name": "일카이 귄도안", "position": "MF", "ovr": 85 },
      { "name": "레온 고레츠카", "position": "MF", "ovr": 84 },
      { "name": "세르주 그나브리", "position": "FW", "ovr": 84 },
      { "name": "카이 하베르츠", "position": "FW", "ovr": 84 },
      { "name": "야말 무시알라", "position": "FW", "ovr": 84 }
    ]
  },
  {
    "id": "2022-MEX", "country": "멕시코", "countryCode": "MEX", "flag": "🇲🇽", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "기예르모 오초아", "position": "GK", "ovr": 81 },
      { "name": "호르헤 산체스", "position": "DF", "ovr": 75 },
      { "name": "세사르 몬테스", "position": "DF", "ovr": 76 },
      { "name": "엑토르 모레노", "position": "DF", "ovr": 76 },
      { "name": "헤수스 가야르도", "position": "DF", "ovr": 75 },
      { "name": "에드손 알바레스", "position": "MF", "ovr": 80 },
      { "name": "엑토르 에레라", "position": "MF", "ovr": 78 },
      { "name": "루이스 차베스", "position": "MF", "ovr": 76 },
      { "name": "이르빙 로사노", "position": "FW", "ovr": 80 },
      { "name": "엔리 마르틴", "position": "FW", "ovr": 75 },
      { "name": "알렉시스 베가", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2022-BEL", "country": "벨기에", "countryCode": "BEL", "flag": "🇧🇪", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "티보 쿠르투아", "position": "GK", "ovr": 89 },
      { "name": "토마 뫼니에", "position": "DF", "ovr": 80 },
      { "name": "토비 알데르베이럴트", "position": "DF", "ovr": 81 },
      { "name": "얀 베르통언", "position": "DF", "ovr": 80 },
      { "name": "티모티 카스타뉴", "position": "DF", "ovr": 78 },
      { "name": "악셀 비첼", "position": "MF", "ovr": 80 },
      { "name": "케빈 더 브라위너", "position": "MF", "ovr": 91 },
      { "name": "유리 틸레만스", "position": "MF", "ovr": 82 },
      { "name": "에덴 아자르", "position": "FW", "ovr": 82 },
      { "name": "로멜루 루카쿠", "position": "FW", "ovr": 85 },
      { "name": "드리스 메르텐스", "position": "FW", "ovr": 80 }
    ]
  },
  {
    "id": "2022-KSA", "country": "사우디아라비아", "countryCode": "KSA", "flag": "🇸🇦", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "모하메드 알 오와이스", "position": "GK", "ovr": 73 },
      { "name": "사우드 압둘하미드", "position": "DF", "ovr": 71 },
      { "name": "알리 알 불라이히", "position": "DF", "ovr": 71 },
      { "name": "하산 타미비", "position": "DF", "ovr": 71 },
      { "name": "야세르 알 샤흐라니", "position": "DF", "ovr": 72 },
      { "name": "압둘엘라 알 말키", "position": "MF", "ovr": 71 },
      { "name": "모하메드 카노", "position": "MF", "ovr": 72 },
      { "name": "살렘 알 다우사리", "position": "MF", "ovr": 75 },
      { "name": "피라스 알 부라이칸", "position": "FW", "ovr": 72 },
      { "name": "살레 알 셰흐리", "position": "FW", "ovr": 72 },
      { "name": "사미 알 나지", "position": "FW", "ovr": 70 }
    ]
  },
  {
    "id": "2022-SRB", "country": "세르비아", "countryCode": "SRB", "flag": "🇷🇸", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "바냐 밀린코비치 사비치", "position": "GK", "ovr": 78 },
      { "name": "안드리야 지프코비치", "position": "DF", "ovr": 76 },
      { "name": "니콜라 밀렌코비치", "position": "DF", "ovr": 80 },
      { "name": "스테판 미트로비치", "position": "DF", "ovr": 76 },
      { "name": "필리프 믈라데노비치", "position": "DF", "ovr": 75 },
      { "name": "세르게이 밀린코비치 사비치", "position": "MF", "ovr": 84 },
      { "name": "필리프 코스티치", "position": "MF", "ovr": 80 },
      { "name": "네마냐 막시모비치", "position": "MF", "ovr": 76 },
      { "name": "두샨 타디치", "position": "FW", "ovr": 81 },
      { "name": "알렉산다르 미트로비치", "position": "FW", "ovr": 82 },
      { "name": "두샨 블라호비치", "position": "FW", "ovr": 82 }
    ]
  },
  {
    "id": "2022-ECU", "country": "에콰도르", "countryCode": "ECU", "flag": "🇪🇨", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "에르난 갈린데스", "position": "GK", "ovr": 73 },
      { "name": "앙헬로 프레시아도", "position": "DF", "ovr": 74 },
      { "name": "펠릭스 토레스", "position": "DF", "ovr": 75 },
      { "name": "피에로 인카피에", "position": "DF", "ovr": 78 },
      { "name": "페르빈 에스투피냔", "position": "DF", "ovr": 78 },
      { "name": "모이세스 카이세도", "position": "MF", "ovr": 80 },
      { "name": "카를로스 그루에소", "position": "MF", "ovr": 73 },
      { "name": "호세 시푸엔테스", "position": "MF", "ovr": 73 },
      { "name": "곤살로 플라타", "position": "FW", "ovr": 75 },
      { "name": "에네르 발렌시아", "position": "FW", "ovr": 77 },
      { "name": "로메로 마이클 에스트라다", "position": "FW", "ovr": 73 }
    ]
  },
  {
    "id": "2022-URU", "country": "우루과이", "countryCode": "URU", "flag": "🇺🇾", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "세르히오 로체트", "position": "GK", "ovr": 76 },
      { "name": "나우엘 만디", "position": "DF", "ovr": 76 },
      { "name": "호세 히메네스", "position": "DF", "ovr": 83 },
      { "name": "디에고 고딘", "position": "DF", "ovr": 79 },
      { "name": "마티아스 올리베라", "position": "DF", "ovr": 78 },
      { "name": "페데리코 발베르데", "position": "MF", "ovr": 86 },
      { "name": "로드리고 벤탕쿠르", "position": "MF", "ovr": 82 },
      { "name": "마티아스 베시노", "position": "MF", "ovr": 77 },
      { "name": "다르윈 누녜스", "position": "FW", "ovr": 81 },
      { "name": "루이스 수아레스", "position": "FW", "ovr": 84 },
      { "name": "파쿤도 펠리스트리", "position": "FW", "ovr": 75 }
    ]
  },
  {
    "id": "2022-WAL", "country": "웨일스", "countryCode": "WAL", "flag": "🏴", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "웨인 헤네시", "position": "GK", "ovr": 75 },
      { "name": "코너 로버츠", "position": "DF", "ovr": 74 },
      { "name": "조 로던", "position": "DF", "ovr": 76 },
      { "name": "벤 데이비스", "position": "DF", "ovr": 79 },
      { "name": "닐 윌리엄스", "position": "DF", "ovr": 73 },
      { "name": "에런 램지", "position": "MF", "ovr": 79 },
      { "name": "조 앨런", "position": "MF", "ovr": 76 },
      { "name": "에선 암파두", "position": "MF", "ovr": 75 },
      { "name": "대니얼 제임스", "position": "FW", "ovr": 75 },
      { "name": "개러스 베일", "position": "FW", "ovr": 82 },
      { "name": "키퍼 무어", "position": "FW", "ovr": 73 }
    ]
  },
  {
    "id": "2022-IRN", "country": "이란", "countryCode": "IRN", "flag": "🇮🇷", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "알리레자 베이란반드", "position": "GK", "ovr": 76 },
      { "name": "사데크 모하라미", "position": "DF", "ovr": 73 },
      { "name": "모르테자 푸랄리간지", "position": "DF", "ovr": 74 },
      { "name": "마지드 호세이니", "position": "DF", "ovr": 73 },
      { "name": "에산 하지사피", "position": "DF", "ovr": 74 },
      { "name": "사에이드 에자톨라히", "position": "MF", "ovr": 74 },
      { "name": "아흐마드 누랄라히", "position": "MF", "ovr": 74 },
      { "name": "알리 골리자데", "position": "MF", "ovr": 73 },
      { "name": "메흐디 타레미", "position": "FW", "ovr": 80 },
      { "name": "사르다르 아즈문", "position": "FW", "ovr": 78 },
      { "name": "알리레자 자한바크슈", "position": "FW", "ovr": 76 }
    ]
  },
  {
    "id": "2022-CMR", "country": "카메룬", "countryCode": "CMR", "flag": "🇨🇲", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "데비스 에파시", "position": "GK", "ovr": 76 },
      { "name": "콜랭 페테", "position": "DF", "ovr": 74 },
      { "name": "장 샤를 카스텔레토", "position": "DF", "ovr": 75 },
      { "name": "니콜라 응굼", "position": "DF", "ovr": 73 },
      { "name": "놀로 토로 응고이", "position": "DF", "ovr": 73 },
      { "name": "앙드레프랑크 잠보 앙구이사", "position": "MF", "ovr": 81 },
      { "name": "마르탱 옹가이", "position": "MF", "ovr": 73 },
      { "name": "피에르 쿤데", "position": "MF", "ovr": 76 },
      { "name": "카를 토코 에캄비", "position": "FW", "ovr": 78 },
      { "name": "뱅상 아부바카르", "position": "FW", "ovr": 77 },
      { "name": "에리크 막심 추포 모팅", "position": "FW", "ovr": 80 }
    ]
  },
  {
    "id": "2022-QAT", "country": "카타르", "countryCode": "QAT", "flag": "🇶🇦", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "사드 알 셰브", "position": "GK", "ovr": 71 },
      { "name": "페드로 미겔", "position": "DF", "ovr": 71 },
      { "name": "부알렘 쿠키", "position": "DF", "ovr": 71 },
      { "name": "압델카림 하산", "position": "DF", "ovr": 72 },
      { "name": "호메이드 아흐메드", "position": "DF", "ovr": 70 },
      { "name": "압델아지즈 하템", "position": "MF", "ovr": 71 },
      { "name": "카림 부디아프", "position": "MF", "ovr": 71 },
      { "name": "하산 알 하이도스", "position": "MF", "ovr": 72 },
      { "name": "아크람 아피프", "position": "FW", "ovr": 74 },
      { "name": "알모에즈 알리", "position": "FW", "ovr": 73 },
      { "name": "이스마일 모하마드", "position": "FW", "ovr": 70 }
    ]
  },
  {
    "id": "2022-CAN", "country": "캐나다", "countryCode": "CAN", "flag": "🇨🇦", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "밀란 보리얀", "position": "GK", "ovr": 75 },
      { "name": "리치 라리아", "position": "DF", "ovr": 73 },
      { "name": "스티븐 비토리아", "position": "DF", "ovr": 73 },
      { "name": "카말 밀러", "position": "DF", "ovr": 74 },
      { "name": "샘 어데이미", "position": "DF", "ovr": 73 },
      { "name": "스티븐 외스타키오", "position": "MF", "ovr": 75 },
      { "name": "조너선 오소리오", "position": "MF", "ovr": 73 },
      { "name": "타준 부캐넌", "position": "MF", "ovr": 76 },
      { "name": "조너선 데이비드", "position": "FW", "ovr": 80 },
      { "name": "사이프 알폰소", "position": "FW", "ovr": 76 },
      { "name": "알폰소 데이비스", "position": "FW", "ovr": 84 }
    ]
  },
  {
    "id": "2022-CRC", "country": "코스타리카", "countryCode": "CRC", "flag": "🇨🇷", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "케일러 나바스", "position": "GK", "ovr": 83 },
      { "name": "키니에르 바스케스", "position": "DF", "ovr": 71 },
      { "name": "오스카르 두아르테", "position": "DF", "ovr": 72 },
      { "name": "프란시스코 칼보", "position": "DF", "ovr": 72 },
      { "name": "브라이언 오비에도", "position": "DF", "ovr": 72 },
      { "name": "셀소 보르헤스", "position": "MF", "ovr": 73 },
      { "name": "윌메르 아수아", "position": "MF", "ovr": 71 },
      { "name": "예르손 테헤다", "position": "MF", "ovr": 72 },
      { "name": "조엘 캠벨", "position": "FW", "ovr": 74 },
      { "name": "안토니 콘트레라스", "position": "FW", "ovr": 70 },
      { "name": "케이셰르 풀레르", "position": "FW", "ovr": 72 }
    ]
  },
  {
    "id": "2022-TUN", "country": "튀니지", "countryCode": "TUN", "flag": "🇹🇳", "year": 2022, "result": "조별리그",
    "players": [
      { "name": "아이멘 다흐멘", "position": "GK", "ovr": 73 },
      { "name": "모하메드 드라거", "position": "DF", "ovr": 73 },
      { "name": "야신 메리아", "position": "DF", "ovr": 73 },
      { "name": "디란 브론", "position": "DF", "ovr": 74 },
      { "name": "알리 압디", "position": "DF", "ovr": 72 },
      { "name": "아이사 라이도우니", "position": "MF", "ovr": 74 },
      { "name": "엘리에스 스히리", "position": "MF", "ovr": 76 },
      { "name": "아이멘 라우히", "position": "MF", "ovr": 72 },
      { "name": "유세프 음사크니", "position": "FW", "ovr": 75 },
      { "name": "와비 카즈리", "position": "FW", "ovr": 76 },
      { "name": "나임 슬리티", "position": "FW", "ovr": 74 }
    ]
  }
];
