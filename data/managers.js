/* =============================================================================
 * PERFECT SQUAD — 명장(감독) 데이터
 * =============================================================================
 *  감독은 "국가 버프"가 아니라 **전술 특성(trait)** 으로 우리 팀에 효과를 준다.
 *  (드래프트 스쿼드는 여러 나라가 섞이므로 국가 버프는 체감이 작아 특성형으로 설계)
 *
 *  Manager = {
 *    id, name, emoji,
 *    title:  string   // 스타일 한 줄
 *    desc:   string   // 설명(플레이버)
 *    effects:string[] // UI 표기용 효과 칩
 *    trait:  {...}    // 시뮬레이션에 적용되는 실제 파라미터 (js/season.js 가 해석)
 *  }
 *
 *  [trait 키]  (js/season.js applyManager 참고)
 *    ovrAll:        number              // 전 선수 OVR +n
 *    ovrPos:        { GK?,DF?,MF?,FW? }  // 포지션별 OVR +n
 *    koBonus:       number              // 녹아웃(16강~결승) 단계 전력 +n
 *    injuryMult:    number              // 부상 발생 확률 배수 (<1 = 감소)
 *    subFloor:      number              // 대체 선수 최소 OVR 상향
 *    momentum:      number              // 라운드마다 우리 팀 폼 누적 +n
 *    rivalFormMult: number              // 라이벌 폼 효과 배수 (<1 = 억제)
 *    clutch:        boolean             // 녹아웃 박빙 패배를 승리로 전환
 *    clutchBand:    number              // clutch 발동 전력차 한계
 *
 *  ▸ 감독 선임 단계에서 이 풀에서 무작위 3명을 뽑아 후보로 제시한다.
 * ========================================================================== */

window.MANAGERS = [
  {
    id: "delbosque", name: "비센테 델 보스케", emoji: "⚙️",
    title: "토탈 풋볼", desc: "팀 전체의 완성도를 끌어올리는 균형형 명장.",
    effects: ["⚙️ 전 선수 OVR +1"],
    trait: { ovrAll: 1 },
  },
  {
    id: "scolari", name: "스콜라리", emoji: "⚔️",
    title: "공격 축구", desc: "전방을 폭발시키는 삼바 어택 지향.",
    effects: ["⚔️ 공격수(FW) OVR +3"],
    trait: { ovrPos: { FW: 3 } },
  },
  {
    id: "deschamps", name: "디디에 데샹", emoji: "🛡️",
    title: "철벽 수비", desc: "실리적인 조직 수비로 뒷문을 걸어 잠근다.",
    effects: ["🛡️ 수비수(DF) OVR +2", "🧤 골키퍼(GK) OVR +3"],
    trait: { ovrPos: { DF: 2, GK: 3 } },
  },
  {
    id: "loew", name: "요아힘 뢰브", emoji: "🎛️",
    title: "중원 장악", desc: "미드필드 점유로 경기를 지배한다.",
    effects: ["🎛️ 미드필더(MF) OVR +3"],
    trait: { ovrPos: { MF: 3 } },
  },
  {
    id: "ancelotti", name: "카를로 안첼로티", emoji: "🎯",
    title: "빅매치 마스터", desc: "토너먼트 단계에서 한 단계 더 강해진다.",
    effects: ["🏆 16강~결승 단계 전력 +3"],
    trait: { koBonus: 3 },
  },
  {
    id: "hiddink", name: "거스 히딩크", emoji: "💪",
    title: "강철 체력", desc: "부상 관리와 두꺼운 스쿼드 운영의 달인.",
    effects: ["🚑 부상 확률 대폭 감소", "🔁 대체 선수 기량 향상"],
    trait: { injuryMult: 0.35, subFloor: 73 },
  },
  {
    id: "scaloni", name: "리오넬 스칼로니", emoji: "⚡",
    title: "승부사", desc: "박빙의 토너먼트 승부를 승리로 가져온다.",
    effects: ["⚡ 녹아웃 박빙 승부에서 우위"],
    trait: { clutch: true, clutchBand: 2.6 },
  },
  {
    id: "dalic", name: "즐라트코 달리치", emoji: "🔋",
    title: "정신력", desc: "경기를 거듭할수록 팀이 달아오르고, 라이벌 기세를 누른다.",
    effects: ["🔋 라운드 진행할수록 팀 폼 상승", "📉 라이벌 기세 억제"],
    trait: { momentum: 0.45, rivalFormMult: 0.5 },
  },

  /* TODO: 무리뉴, 과르디올라, 클롭 등 추가 명장 + 신규 특성 (이후 단계) */
];
