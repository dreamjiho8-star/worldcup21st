/* =============================================================================
 * PERFECT SQUAD — js/season.js
 * 시즌(토너먼트) 시뮬레이션 — 전력 계산 · 난수 매치 · 이벤트 · 순위 · 시상
 * =============================================================================
 *  외부 노출: window.Season
 *  의존: (없음 — squad/manager 는 인자로 받음)
 * ========================================================================== */

window.Season = (function () {
  "use strict";

  /* ====================================================================
   * 시뮬레이션 핵심 튜닝 상수 (한곳에서 밸런싱)
   * ================================================================== */
  const SEASON_CONFIG = {
    /* 감독 버프/디버프 */
    MANAGER_BUFF: 1,          // 소속 국가 선수 OVR +n  (내 스쿼드에 반영)
    MANAGER_DEBUFF: 1,        // 라이벌 국가 선수 OVR -n (해당 라이벌 팀 레이팅에 반영)

    /* 라이벌 팀 구성 — 내 팀 포함 총 16팀 → 16강 토너먼트 */
    RIVAL_TEAM_COUNT: 15,
    RIVAL_JITTER: 2,          // 라이벌 레이팅 ± 난수 흔들림

    /* 토너먼트 단계 */
    GROUP_ROUNDS: 6,          // 조별리그(시드 결정) 라운드 수
    KNOCKOUT_STAGES: ["16강", "8강", "4강", "결승"],

    /* 경기 승패 판정 */
    MATCH_NOISE: 3.5,         // 경기당 난수 진폭(±) — 클수록 이변↑
    DRAW_BAND: 1.2,           // 조별리그 무승부 판정 폭 (|전력차| < 이 값이면 무)
    PK_BAND: 1.4,             // 녹아웃 승부차기 판정 폭

    /* 이벤트 — 부상 */
    INJURY_CHANCE_PER_ROUND: 0.18,
    INJURY_OUT_MIN: 1,
    INJURY_OUT_MAX: 3,
    SUB_OVR_MIN: 50,
    SUB_OVR_MAX: 90,

    /* 이벤트 — 라이벌 폼 */
    RIVAL_FORM_CHANCE: 0.5,
    RIVAL_FORM_SURGE: 2,             // "상승세" 전력 보정
    RIVAL_FORM_CHASE_FACTOR: 0.3,    // "추격 기세" = (내 팀과의 순위차) × factor
  };

  /* ----------------------------------------------------------- RNG 유틸 */
  function rnd(min, max) { return min + Math.random() * (max - min); }
  function rndInt(min, max) { return Math.floor(rnd(min, max + 1)); }
  function chance(p) { return Math.random() < p; }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  /* ====================================================================
   * 라이벌 풀 — 역대 강팀 기반 템플릿 (여기서 무작위 샘플)
   * ================================================================== */
  const RIVAL_POOL = [
    { name: "1970 브라질",   flag: "🇧🇷", code: "BRA", rating: 89 },
    { name: "1982 브라질",   flag: "🇧🇷", code: "BRA", rating: 86 },
    { name: "1994 브라질",   flag: "🇧🇷", code: "BRA", rating: 85 },
    { name: "1958 브라질",   flag: "🇧🇷", code: "BRA", rating: 85 },
    { name: "1986 아르헨티나", flag: "🇦🇷", code: "ARG", rating: 87 },
    { name: "1978 아르헨티나", flag: "🇦🇷", code: "ARG", rating: 82 },
    { name: "1974 네덜란드",  flag: "🇳🇱", code: "NED", rating: 86 },
    { name: "1988 네덜란드",  flag: "🇳🇱", code: "NED", rating: 85 },
    { name: "1998 프랑스",   flag: "🇫🇷", code: "FRA", rating: 86 },
    { name: "1990 서독",     flag: "🇩🇪", code: "GER", rating: 84 },
    { name: "2014 독일",     flag: "🇩🇪", code: "GER", rating: 87 },
    { name: "2010 스페인",    flag: "🇪🇸", code: "ESP", rating: 86 },
    { name: "2006 이탈리아",  flag: "🇮🇹", code: "ITA", rating: 84 },
    { name: "1966 잉글랜드",  flag: "🇬🇧", code: "ENG", rating: 83 },
    { name: "2018 크로아티아", flag: "🇭🇷", code: "CRO", rating: 81 },
    { name: "2002 대한민국",  flag: "🇰🇷", code: "KOR", rating: 80 },
    { name: "2022 모로코",   flag: "🇲🇦", code: "MAR", rating: 80 },
    { name: "1992 덴마크",   flag: "🇩🇰", code: "DEN", rating: 79 },
    { name: "2004 그리스",   flag: "🇬🇷", code: "GRE", rating: 78 },
    { name: "1996 체코",     flag: "🇨🇿", code: "CZE", rating: 78 },
  ];

  /* ====================================================================
   * 전력 계산
   * ================================================================== */
  function effectiveOvr(player, manager) {
    let ovr = player.ovr;
    if (manager) {
      if (player.teamCode === manager.nationCode) ovr += SEASON_CONFIG.MANAGER_BUFF;
      if (player.teamCode === manager.rivalCode) ovr -= SEASON_CONFIG.MANAGER_DEBUFF;
    }
    return ovr;
  }

  function teamRating(squad, manager) {
    if (!squad || !squad.length) return 0;
    const sum = squad.reduce(function (acc, p) { return acc + effectiveOvr(p, manager); }, 0);
    return Math.round((sum / squad.length) * 10) / 10;
  }

  /* 현재 유효 전력 (라이벌 폼 보정 포함) */
  function getEff(team) { return team.rating + (team.form || 0); }

  /* ====================================================================
   * 라이벌 생성 — 감독 디버프(라이벌 국가)를 레이팅에 반영
   * ================================================================== */
  function buildRivals(manager) {
    const C = SEASON_CONFIG;
    const chosen = shuffle(RIVAL_POOL).slice(0, C.RIVAL_TEAM_COUNT);
    return chosen.map(function (r, i) {
      let rating = r.rating + rndInt(-C.RIVAL_JITTER, C.RIVAL_JITTER);
      if (manager && r.code === manager.rivalCode) rating -= C.MANAGER_DEBUFF;
      return {
        id: "rival-" + i, name: r.name, flag: r.flag, code: r.code,
        rating: rating, isMe: false, form: 0,
        P: 0, W: 0, D: 0, L: 0, pts: 0,
      };
    });
  }

  /* ====================================================================
   * 1경기 시뮬레이션
   *   knockout=false → 무승부 허용(조별리그)
   *   knockout=true  → 무승부 시 PK
   *   반환: { a, b, aGoals, bGoals, winner:'A'|'B'|'D', pk:bool }
   * ================================================================== */
  function makeScore(diff, drawn) {
    if (drawn) { const g = rndInt(0, 2); return [g, g]; }
    const w = 1 + rndInt(0, 1 + Math.round(Math.abs(diff) / 5));
    const l = rndInt(0, Math.max(0, w - 1));
    return [w, l];
  }

  function simulateMatch(a, b, knockout) {
    const C = SEASON_CONFIG;
    const effA = getEff(a) + rnd(-C.MATCH_NOISE, C.MATCH_NOISE);
    const effB = getEff(b) + rnd(-C.MATCH_NOISE, C.MATCH_NOISE);
    const d = effA - effB;

    let winner, pk = false, drawn = false;
    if (!knockout && Math.abs(d) < C.DRAW_BAND) {
      winner = "D"; drawn = true;
    } else {
      winner = d >= 0 ? "A" : "B";
      if (knockout && Math.abs(d) < C.PK_BAND) pk = true;
    }

    let aGoals, bGoals;
    if (drawn) { const s = makeScore(0, true); aGoals = s[0]; bGoals = s[1]; }
    else {
      const s = makeScore(d, false);
      if (winner === "A") { aGoals = s[0]; bGoals = s[1]; }
      else { aGoals = s[1]; bGoals = s[0]; }
      if (pk) { bGoals = aGoals; } // 정규시간 무승부 후 PK
    }
    return { aGoals: aGoals, bGoals: bGoals, winner: winner, pk: pk };
  }

  /* ====================================================================
   * 이벤트 — 부상/복귀 (내 스쿼드)
   * ================================================================== */
  function rollInjuryEvents(my, roundLabel, log) {
    const C = SEASON_CONFIG;
    // 복귀 처리
    my.players.forEach(function (p) {
      if (p.injuredOut > 0) {
        p.injuredOut -= 1;
        if (p.injuredOut === 0) {
          p.curOvr = p.effOvr;
          const subName = p.subName; p.subName = null;
          log.push({ stage: roundLabel, type: "recover",
            text: "🟢 복귀 — " + p.name + " 부상에서 돌아옴 (대체 " + subName + " → 주전 복귀)" });
        }
      }
    });
    // 신규 부상
    if (chance(C.INJURY_CHANCE_PER_ROUND)) {
      const healthy = my.players.filter(function (p) { return p.injuredOut === 0; });
      if (healthy.length) {
        const victim = pick(healthy);
        const out = rndInt(C.INJURY_OUT_MIN, C.INJURY_OUT_MAX);
        const subOvr = rndInt(C.SUB_OVR_MIN, C.SUB_OVR_MAX);
        victim.injuredOut = out;
        victim.subName = "대체 선수(OVR " + subOvr + ")";
        victim.curOvr = subOvr;
        log.push({ stage: roundLabel, type: "injury",
          text: "🚑 부상 — " + victim.name + " " + out + "경기 결장, " + victim.subName + " 투입" });
      }
    }
    recomputeMyRating(my);
  }

  function recomputeMyRating(my) {
    const sum = my.players.reduce(function (a, p) { return a + p.curOvr; }, 0);
    my.rating = Math.round((sum / my.players.length) * 10) / 10;
  }

  /* 이벤트 — 라이벌 폼 (매 라운드 transient) */
  function rollRivalForm(rivals, myRank, log, roundLabel) {
    const C = SEASON_CONFIG;
    rivals.forEach(function (r) { r.form = 0; });
    if (!chance(C.RIVAL_FORM_CHANCE)) return;
    const r = pick(rivals);
    if (chance(0.5)) {
      r.form = C.RIVAL_FORM_SURGE;
      log.push({ stage: roundLabel, type: "rival",
        text: "📈 라이벌 폼 — " + r.name + " 상승세 (전력 +" + C.RIVAL_FORM_SURGE + ")" });
    } else {
      const gap = Math.max(0, (r._rank || 99) - (myRank || 1));
      const boost = Math.round(gap * C.RIVAL_FORM_CHASE_FACTOR * 10) / 10;
      r.form = boost;
      log.push({ stage: roundLabel, type: "rival",
        text: "🔥 라이벌 폼 — " + r.name + " 추격 기세 (순위차 보정 +" + boost + ")" });
    }
  }

  /* ====================================================================
   * 조별리그(시드 결정) — 6라운드 스위스, 라운드별 내 팀 순위/승점 추적
   * ================================================================== */
  function rankTeams(teams) {
    const sorted = teams.slice().sort(function (a, b) {
      if (b.pts !== a.pts) return b.pts - a.pts;
      return getEff(b) - getEff(a);
    });
    sorted.forEach(function (t, i) { t._rank = i + 1; });
    return sorted;
  }

  function applyMatchToStats(a, b, res) {
    a.P++; b.P++;
    if (res.winner === "D") { a.D++; b.D++; a.pts += 1; b.pts += 1; }
    else if (res.winner === "A") { a.W++; b.L++; a.pts += 3; }
    else { b.W++; a.L++; b.pts += 3; }
  }

  function runGroupStage(teams, my, log) {
    const C = SEASON_CONFIG;
    const myRounds = [];
    for (let r = 1; r <= C.GROUP_ROUNDS; r++) {
      const label = "조별 " + r + "R";
      // 라운드 이벤트
      rollInjuryEvents(my, label, log);
      rankTeams(teams);
      rollRivalForm(teams.filter(function (t) { return !t.isMe; }), my._rank, log, label);

      // 페어링(무작위) 후 경기
      const order = shuffle(teams);
      let myMatch = null;
      for (let i = 0; i < order.length; i += 2) {
        const a = order[i], b = order[i + 1];
        const res = simulateMatch(a, b, false);
        applyMatchToStats(a, b, res);
        if (a.isMe || b.isMe) {
          const opp = a.isMe ? b : a;
          const mineGoals = a.isMe ? res.aGoals : res.bGoals;
          const oppGoals = a.isMe ? res.bGoals : res.aGoals;
          const outcome = res.winner === "D" ? "D" : ((a.isMe && res.winner === "A") || (b.isMe && res.winner === "B") ? "W" : "L");
          accrueContribution(my, outcome);
          myMatch = { opp: opp.name, oppFlag: opp.flag, score: mineGoals + ":" + oppGoals, result: outcome };
        }
      }
      rankTeams(teams);
      myRounds.push({
        round: r, opp: myMatch.opp, oppFlag: myMatch.oppFlag,
        score: myMatch.score, result: myMatch.result,
        rank: my._rank, pts: my.pts,
      });
    }
    const finalStandings = rankTeams(teams).map(function (t) {
      return { rank: t._rank, name: t.name, flag: t.flag, isMe: !!t.isMe,
               P: t.P, W: t.W, D: t.D, L: t.L, pts: t.pts };
    });
    return { myRounds: myRounds, finalStandings: finalStandings };
  }

  /* ====================================================================
   * 녹아웃 — 시드 기반 재배치(최상위 vs 최하위), 내 팀 경로 추적
   * ================================================================== */
  function runKnockout(seeded, my, log) {
    const stages = SEASON_CONFIG.KNOCKOUT_STAGES;
    let remaining = seeded.slice();      // 이미 시드순 정렬
    remaining.forEach(function (t, i) { t.seed = i; });

    const myPath = [];
    let myAlive = true, myPlacement = null, champion = null;

    for (let s = 0; s < stages.length; s++) {
      const label = stages[s];
      rollInjuryEvents(my, label, log);
      rollRivalForm(remaining.filter(function (t) { return !t.isMe; }), my.seed + 1, log, label);

      remaining.sort(function (a, b) { return a.seed - b.seed; });
      const n = remaining.length;
      const winners = [];
      for (let i = 0; i < n / 2; i++) {
        const a = remaining[i], b = remaining[n - 1 - i];
        const res = simulateMatch(a, b, true);
        const winnerTeam = (res.winner === "A") ? a : b;
        const loserTeam = (winnerTeam === a) ? b : a;
        winners.push(winnerTeam);

        if (a.isMe || b.isMe) {
          const opp = a.isMe ? b : a;
          const mineGoals = a.isMe ? res.aGoals : res.bGoals;
          const oppGoals = a.isMe ? res.bGoals : res.aGoals;
          const advanced = winnerTeam.isMe;
          accrueContribution(my, advanced ? "W" : "L");
          myPath.push({
            stage: label, opp: opp.name, oppFlag: opp.flag,
            score: mineGoals + ":" + oppGoals + (res.pk ? " (PK)" : ""),
            advanced: advanced,
          });
          if (!advanced) { myAlive = false; myPlacement = label; }
        }
      }
      remaining = winners;
      if (label === "결승") champion = winners[0];
    }

    if (myPlacement === null) myPlacement = "우승";          // 끝까지 생존
    else if (myPlacement === "결승") myPlacement = "준우승";   // 결승서 패

    return { myPath: myPath, placement: myPlacement, champion: champion };
  }

  /* ====================================================================
   * 공헌도 / 시상
   * ================================================================== */
  function accrueContribution(my, outcome) {
    const bonus = outcome === "W" ? 6 : outcome === "D" ? 2 : 0;
    my.players.forEach(function (p) {
      const perf = p.curOvr + rnd(-8, 8) + bonus;
      p.contribSum += perf;
      p.matches += 1;
    });
  }

  function buildAwards(my, placement) {
    const ranked = my.players.map(function (p) {
      return {
        name: p.name, position: p.position, team: p.team, year: p.year, flag: p.flag,
        ovr: p.effOvr,
        contribution: p.matches ? Math.round(p.contribSum / p.matches) : p.effOvr,
      };
    }).sort(function (a, b) { return b.contribution - a.contribution; });

    const mvp = ranked[0];
    const bestXI = ranked.slice(0, 5).map(function (p) { return p.name; });
    const finalist = (placement === "우승" || placement === "준우승");
    const goldenBall = finalist ? mvp : null;
    return { mvp: mvp, goldenBall: goldenBall, bestXI: bestXI, contributions: ranked };
  }

  /* ====================================================================
   * 메인 진입점
   * ================================================================== */
  function simulateSeason(squad, manager) {
    const log = [];

    // 내 팀 — 시뮬레이션용 작업 복사본
    const myPlayers = squad.map(function (p) {
      const eff = effectiveOvr(p, manager);
      return {
        name: p.name, position: p.position, team: p.team, year: p.year,
        flag: p.flag, teamCode: p.teamCode,
        effOvr: eff, curOvr: eff,
        injuredOut: 0, subName: null,
        contribSum: 0, matches: 0,
      };
    });
    const myTeam = {
      id: "me", name: "MY DREAM XI", flag: "⭐", code: "ME", isMe: true,
      form: 0, players: myPlayers,
      P: 0, W: 0, D: 0, L: 0, pts: 0,
    };
    recomputeMyRating(myTeam);
    const baseRating = myTeam.rating;

    const rivals = buildRivals(manager);
    const teams = [myTeam].concat(rivals);

    // 1) 조별리그(시드)
    const group = runGroupStage(teams, myTeam, log);

    // 2) 녹아웃 — 조별 최종순위를 시드로
    const seeded = group.finalStandings.map(function (s) {
      return teams.find(function (t) { return t.name === s.name && t.flag === s.flag; });
    });
    const ko = runKnockout(seeded, myTeam, log);

    // 3) 시상
    const awards = buildAwards(myTeam, ko.placement);

    return {
      myTeamName: myTeam.name,
      baseRating: baseRating,
      finalRating: myTeam.rating,
      manager: manager || null,
      groupStage: group,
      knockout: ko.myPath,
      placement: ko.placement,
      champion: ko.champion ? { name: ko.champion.name, flag: ko.champion.flag, isMe: !!ko.champion.isMe } : null,
      awards: awards,
      log: log,
    };
  }

  return {
    CONFIG: SEASON_CONFIG,
    RIVAL_POOL: RIVAL_POOL,
    effectiveOvr: effectiveOvr,
    teamRating: teamRating,
    buildRivals: buildRivals,
    simulateMatch: simulateMatch,
    simulateSeason: simulateSeason,
  };
})();
