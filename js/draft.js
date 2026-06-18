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
    TOTAL_REROLLS: 3,               // 게임 전체 통합 리롤 총 횟수 (픽당 X, 누적 소진)
    // 드래프트 풀: 그 대회 8강 이상 진출팀만 (8강/4위/3위/준우승/우승)
    QUALIFYING_RESULTS: ["우승", "준우승", "3위", "4위", "8강"],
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
    rerollsLeft: DRAFT_CONFIG.TOTAL_REROLLS,
  };

  /* ----------------------------------------------------------- 유틸 */
  function teamById(id) {
    return window.TEAMS.find(function (t) { return t.id === id; });
  }

  // 드래프트 가능한 팀(8강 이상 진출) id 목록
  function qualifyingIds() {
    return window.TEAMS
      .filter(function (t) { return DRAFT_CONFIG.QUALIFYING_RESULTS.indexOf(t.result) !== -1; })
      .map(function (t) { return t.id; });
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
    state.available = qualifyingIds();
    state.excluded = [];
    state.currentTeam = null;
    state.roster = { GK: [], DF: [], MF: [], FW: [] };
    state.rerollsLeft = DRAFT_CONFIG.TOTAL_REROLLS;
  }

  /* 휠에서 새 (국가+연도) 조합 1개를 뽑는다. 뽑힌 조합은 즉시 영구 제외. */
  function drawTeam() {
    // 풀 소진 시: 현재 팀을 제외한 8강+ 풀에서 재시드 (소프트락 방지용 안전망).
    //  8강 이상 진출팀(48개)이 11픽+리롤보다 충분히 많아 정상 플레이에선 발동하지 않는다.
    if (state.available.length === 0) {
      const curId = state.currentTeam ? state.currentTeam.id : null;
      state.available = qualifyingIds().filter(function (id) { return id !== curId; });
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

  // 이미 로스터에 같은 이름의 선수가 있는지 (동일 선수 중복 영입 차단)
  function isPlayerDrafted(name) {
    return ["GK", "DF", "MF", "FW"].some(function (pos) {
      return state.roster[pos].some(function (p) { return p.name === name; });
    });
  }

  // 영입 가능 조건: ① 포지션 정원이 남아 있고 ② 같은 선수를 아직 안 뽑았을 때
  function canPick(player) {
    const slot = DRAFT_CONFIG.POSITION_SLOTS[player.position];
    if (state.roster[player.position].length >= slot.cap) return false;
    if (isPlayerDrafted(player.name)) return false;
    return true;
  }

  // 현재 팀에서 선수 1명 영입 → 로스터에 추가. 성공 시 확장 선수 반환.
  function pickPlayer(player) {
    if (!state.currentTeam) return null;
    if (!canPick(player)) return null;
    const full = expandPlayer(state.currentTeam, player);
    state.roster[player.position].push(full);
    return full;
  }

  // 픽 확정 후: 다음 픽 준비 (새 조합 추첨). 리롤은 게임 전체 공용이라 충전하지 않음.
  function advance() {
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
    isPlayerDrafted: isPlayerDrafted,
    pickPlayer: pickPlayer,
    advance: advance,
    isComplete: isComplete,
    getRosterSlots: getRosterSlots,
    getSquad: getSquad,
    getState: getState,
    expandPlayer: expandPlayer,
  };
})();
