/* =============================================================================
 * PERFECT SQUAD — js/draft.js
 * 드래프트 휠 추첨 · 중복(조합) 영구 배제 · 포지션 잠금 · 로스터 상태
 * =============================================================================
 *  외부 노출: window.Draft
 *  의존: window.TEAMS (data/teams.js)
 * ========================================================================== */

window.Draft = (function () {
  "use strict";

  /* ---------------------------------------------------------- 튜닝 상수 */
  const DRAFT_CONFIG = {
    SQUAD_SIZE: 11,                 // 완성에 필요한 총 인원
    REROLLS_PER_PICK: 1,            // 픽당 통합 리롤 가능 횟수
    // 4-3-3 포지션 정원 (슬롯 라벨 포함)
    POSITION_SLOTS: {
      GK: { cap: 1, labels: ["GK"] },
      DF: { cap: 4, labels: ["DF1", "DF2", "DF3", "DF4"] },
      MF: { cap: 3, labels: ["MF1", "MF2", "MF3"] },
      FW: { cap: 3, labels: ["FW1", "FW2", "FW3"] },
    },
    SLOT_ORDER: ["GK", "DF1", "DF2", "DF3", "DF4", "MF1", "MF2", "MF3", "FW1", "FW2", "FW3"],
  };

  /* ----------------------------------------------------------- 내부 상태 */
  const state = {
    available: [],      // 아직 안 뽑힌 팀(조합) id 풀
    excluded: [],       // 영구 제외된 팀 id (이미 노출/소비된 조합)
    currentTeam: null,  // 현재 휠에 뜬 팀
    roster: {},         // { GK:[], DF:[], MF:[], FW:[] } → 영입된 선수(확장형)
    rerollsLeft: DRAFT_CONFIG.REROLLS_PER_PICK,
  };

  /* ----------------------------------------------------------- 유틸 */
  function teamById(id) {
    return window.TEAMS.find(function (t) { return t.id === id; });
  }

  function randItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // 부모 팀 정보를 상속해 풀-스펙 선수 객체로 확장
  function expandPlayer(team, player) {
    return {
      name: player.name,
      position: player.position,
      ovr: player.ovr,
      team: team.country,
      year: team.year,
      flag: team.flag,
      teamId: team.id,
      teamCode: team.countryCode,
    };
  }

  /* ----------------------------------------------------------- 생명주기 */
  function reset() {
    state.available = window.TEAMS.map(function (t) { return t.id; });
    state.excluded = [];
    state.currentTeam = null;
    state.roster = { GK: [], DF: [], MF: [], FW: [] };
    state.rerollsLeft = DRAFT_CONFIG.REROLLS_PER_PICK;
  }

  /* 휠에서 새 (국가+연도) 조합 1개를 뽑는다. 뽑힌 조합은 즉시 영구 제외. */
  function drawTeam() {
    // 풀 소진 시: 현재 팀을 제외한 전체에서 재시드 (소프트락 방지용 안전망).
    //  전 대회 출전국(192팀)이 모두 수록돼 정상 플레이에선 발동하지 않는다.
    if (state.available.length === 0) {
      const curId = state.currentTeam ? state.currentTeam.id : null;
      state.available = window.TEAMS
        .map(function (t) { return t.id; })
        .filter(function (id) { return id !== curId; });
      state.excluded = curId ? [curId] : [];
    }

    const idx = Math.floor(Math.random() * state.available.length);
    const id = state.available.splice(idx, 1)[0];
    state.excluded.push(id);
    state.currentTeam = teamById(id);
    return state.currentTeam;
  }

  /* 픽당 1회: 현재 조합을 버리고(이미 제외됨) 새 조합을 뽑는다. */
  function reroll() {
    if (state.rerollsLeft <= 0) return null;
    state.rerollsLeft -= 1;
    return drawTeam();
  }

  /* ----------------------------------------------------------- 픽 로직 */
  function filledCount() {
    return state.roster.GK.length + state.roster.DF.length +
           state.roster.MF.length + state.roster.FW.length;
  }

  function isComplete() {
    return filledCount() >= DRAFT_CONFIG.SQUAD_SIZE;
  }

  // 해당 포지션 카테고리에 빈 슬롯이 남아 있으면 영입 가능
  function canPick(player) {
    const slot = DRAFT_CONFIG.POSITION_SLOTS[player.position];
    return state.roster[player.position].length < slot.cap;
  }

  // 현재 팀에서 선수 1명 영입 → 로스터에 추가. 성공 시 확장 선수 반환.
  function pickPlayer(player) {
    if (!state.currentTeam) return null;
    if (!canPick(player)) return null;
    const full = expandPlayer(state.currentTeam, player);
    state.roster[player.position].push(full);
    return full;
  }

  // 픽 확정 후: 다음 픽 준비 (리롤 충전 + 새 조합 추첨). 완성 시엔 추첨 안 함.
  function advance() {
    state.rerollsLeft = DRAFT_CONFIG.REROLLS_PER_PICK;
    if (isComplete()) return null;
    return drawTeam();
  }

  /* ----------------------------------------------------------- 조회용 */
  // 슬롯 라벨 순서대로 [{ slot, position, player|null }] 11칸 반환
  function getRosterSlots() {
    const out = [];
    Object.keys(DRAFT_CONFIG.POSITION_SLOTS).forEach(function (pos) {
      const def = DRAFT_CONFIG.POSITION_SLOTS[pos];
      def.labels.forEach(function (label, i) {
        out.push({ slot: label, position: pos, player: state.roster[pos][i] || null });
      });
    });
    return out;
  }

  // 감독 단계로 넘길 최종 스쿼드 (확장 선수 11명 평면 배열)
  function getSquad() {
    return [].concat(state.roster.GK, state.roster.DF, state.roster.MF, state.roster.FW);
  }

  function getState() {
    return {
      pickNum: filledCount() + 1,            // 현재 진행 중인 픽 번호(1-base)
      filled: filledCount(),
      total: DRAFT_CONFIG.SQUAD_SIZE,
      currentTeam: state.currentTeam,
      rerollsLeft: state.rerollsLeft,
      remainingPool: state.available.length,
      complete: isComplete(),
    };
  }

  /* ------------------------------------------------------------- export */
  return {
    CONFIG: DRAFT_CONFIG,
    reset: reset,
    drawTeam: drawTeam,
    reroll: reroll,
    canPick: canPick,
    pickPlayer: pickPlayer,
    advance: advance,
    isComplete: isComplete,
    getRosterSlots: getRosterSlots,
    getSquad: getSquad,
    getState: getState,
    expandPlayer: expandPlayer,
  };
})();
