/* =============================================================================
 * PERFECT SQUAD — 명장(감독) 데이터
 * =============================================================================
 *
 * Manager = {
 *   id:          string
 *   name:        string   // 감독명
 *   emoji:       string   // 대표 이모지
 *   nation:      string   // 연고(소속) 국가명  → 같은 국가 선수에게 OVR 버프
 *   nationCode:  string   // 연고 국가 code (선수 매칭용)
 *   rivalNation: string   // 라이벌 국가명     → 같은 국가 선수에게 OVR 디버프
 *   rivalCode:   string   // 라이벌 국가 code
 *   style:       string   // 전술 스타일 (플레이버 텍스트)
 *   buff:        string   // 버프 설명 (UI 표기)
 *   debuff:      string   // 디버프 설명 (UI 표기)
 * }
 *
 *  ▸ 버프/디버프 수치는 js/season.js 상단 SEASON_CONFIG.MANAGER_BUFF / _DEBUFF 로 관리.
 *  ▸ 감독 선임 단계에서 이 풀에서 무작위 3명을 뽑아 후보로 제시한다.
 * ========================================================================== */

window.MANAGERS = [
  {
    id: "hiddink", name: "거스 히딩크", emoji: "🇳🇱",
    nation: "대한민국", nationCode: "KOR",
    rivalNation: "이탈리아", rivalCode: "ITA",
    style: "강철 체력 · 멀티 포지션",
    buff: "대한민국 선수 OVR +1",
    debuff: "이탈리아 선수 OVR -1",
  },
  {
    id: "ancelotti", name: "카를로 안첼로티", emoji: "🇮🇹",
    nation: "이탈리아", nationCode: "ITA",
    rivalNation: "독일", rivalCode: "GER",
    style: "안정적 빌드업 · 베테랑 관리",
    buff: "이탈리아 선수 OVR +1",
    debuff: "독일 선수 OVR -1",
  },
  {
    id: "deschamps", name: "디디에 데샹", emoji: "🇫🇷",
    nation: "프랑스", nationCode: "FRA",
    rivalNation: "아르헨티나", rivalCode: "ARG",
    style: "실리 축구 · 빠른 역습",
    buff: "프랑스 선수 OVR +1",
    debuff: "아르헨티나 선수 OVR -1",
  },
  {
    id: "loew", name: "요아힘 뢰브", emoji: "🇩🇪",
    nation: "독일", nationCode: "GER",
    rivalNation: "브라질", rivalCode: "BRA",
    style: "점유율 · 조직적 압박",
    buff: "독일 선수 OVR +1",
    debuff: "브라질 선수 OVR -1",
  },
  {
    id: "delbosque", name: "비센테 델 보스케", emoji: "🇪🇸",
    nation: "스페인", nationCode: "ESP",
    rivalNation: "네덜란드", rivalCode: "NED",
    style: "티키타카 · 짧은 패스",
    buff: "스페인 선수 OVR +1",
    debuff: "네덜란드 선수 OVR -1",
  },
  {
    id: "scaloni", name: "리오넬 스칼로니", emoji: "🇦🇷",
    nation: "아르헨티나", nationCode: "ARG",
    rivalNation: "프랑스", rivalCode: "FRA",
    style: "에이스 중심 · 끈끈한 수비",
    buff: "아르헨티나 선수 OVR +1",
    debuff: "프랑스 선수 OVR -1",
  },
  {
    id: "scolari", name: "루이스 펠리피 스콜라리", emoji: "🇧🇷",
    nation: "브라질", nationCode: "BRA",
    rivalNation: "독일", rivalCode: "GER",
    style: "삼바 공격 · 개인기 극대화",
    buff: "브라질 선수 OVR +1",
    debuff: "독일 선수 OVR -1",
  },
  {
    id: "dalic", name: "즐라트코 달리치", emoji: "🇭🇷",
    nation: "크로아티아", nationCode: "CRO",
    rivalNation: "프랑스", rivalCode: "FRA",
    style: "중원 장악 · 강철 정신력",
    buff: "크로아티아 선수 OVR +1",
    debuff: "프랑스 선수 OVR -1",
  },

  /* TODO: 무리뉴, 과르디올라, 클롭, 카펠로 등 추가 명장 보강 (이후 단계) */
];
