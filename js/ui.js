/* =============================================================================
 * PERFECT SQUAD — js/ui.js  (v0.3)
 * 화면 라우팅 · 렌더링 · FUT 카드 · 피치 포메이션 · 결과/시상 · 이미지 카드
 * ========================================================================== */

(function () {
  "use strict";

  const $ = function (s, r) { return (r || document).querySelector(s); };
  const $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  const el = function (tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const esc = function (s) { return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); };

  /* 진행 상태 */
  const game = { manager: null, candidates: [], squad: [], lastResult: null };

  const HALL_KEY = "ps_hall_v1";

  /* =====================================================================
   * 라우터 / 토스트
   * =================================================================== */
  function showScreen(name) {
    $$(".screen").forEach(function (s) { s.classList.toggle("is-active", s.dataset.screen === name); });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function navTo(name) {
    if (name === "draft") return startDraft();
    if (name === "manager") return startManagerStage();
    if (name === "season") return startSeasonStage();
    if (name === "hall") { renderHall(); return showScreen("hall"); }
    showScreen(name);
  }

  let toastTimer = null;
  function toast(msg) {
    let t = $(".toast");
    if (!t) { t = el("div", "toast"); document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-show"); }, 1900);
  }

  /* =====================================================================
   * 공용 컴포넌트 — FUT 카드 / 피치 토큰
   * =================================================================== */
  function tierOf(ovr) {
    if (ovr >= 90) return "icon";
    if (ovr >= 84) return "gold";
    if (ovr >= 78) return "silver";
    return "bronze";
  }

  // p: { name, position, ovr, flag, year, team }
  function futCard(p, hidden) {
    const tier = hidden ? "hidden" : tierOf(p.ovr);
    const ovrTxt = hidden ? "?" : p.ovr;
    const card = el("div", "fcard fcard--" + tier);
    card.appendChild(el("div", "fcard-head",
      '<span class="fcard-ovr">' + ovrTxt + "</span>" +
      '<span class="fcard-pos">' + p.position + "</span>"));
    card.appendChild(el("div", "fcard-portrait", p.flag));
    card.appendChild(el("div", "fcard-name", esc(p.name)));
    card.appendChild(el("div", "fcard-foot", p.year + " " + esc(p.team)));
    return card;
  }

  // 피치 포메이션 렌더 (FW→MF→DF→GK, 공격 위)
  function buildPitch(players, badges) {
    badges = badges || {};
    const groups = { FW: [], MF: [], DF: [], GK: [] };
    players.forEach(function (p) { (groups[p.position] || groups.MF).push(p); });
    const pitch = el("div", "pitch-wrap");
    ["FW", "MF", "DF", "GK"].forEach(function (pos) {
      const row = el("div", "pitch-row pitch-" + pos.toLowerCase());
      groups[pos].forEach(function (p) {
        const tok = el("div", "token");
        const chip = el("div", "token-chip t-" + p.position,
          String(p.ovr) + '<span class="token-flag">' + p.flag + "</span>");
        tok.appendChild(chip);
        tok.appendChild(el("div", "token-name", esc(p.name)));
        tok.appendChild(el("div", "token-badges", badges[p.name] || ""));
        row.appendChild(tok);
      });
      pitch.appendChild(row);
    });
    return pitch;
  }

  /* =====================================================================
   * 2) 드래프트
   * =================================================================== */
  function startDraft() {
    Draft.reset();
    Draft.drawTeam();
    renderDraft({ spin: true });
    $("#toManagerBtn").disabled = true;
    showScreen("draft");
  }

  function renderDraft(opts) {
    opts = opts || {};
    const st = Draft.getState();
    $("#draftPickNum").textContent = Math.min(st.pickNum, st.total);
    $("#draftProgressFill").style.width = (st.filled / st.total * 100) + "%";
    $("#rosterMini").textContent = st.filled + "/" + st.total;
    renderWheel(st.currentTeam, opts.spin);
    renderCandidates(st.currentTeam);
    renderRosterPanel();
    const rb = $("#rerollBtn");
    rb.disabled = st.rerollsLeft <= 0 || st.complete;
    rb.textContent = "🎲 통합 리롤 (" + st.rerollsLeft + ")";
  }

  function renderWheel(team, spin) {
    const disp = $("#wheelDisplay");
    const paint = function () {
      $("#wheelFlag").textContent = team.flag;
      $("#wheelCountry").textContent = team.country;
      $("#wheelYear").textContent = team.year + "년";
      $("#wheelResult").textContent = "그 대회 성적 · " + team.result;
    };
    if (spin) {
      disp.classList.add("is-spinning");
      paint();
      setTimeout(function () { disp.classList.remove("is-spinning"); }, 480);
    } else { paint(); }
  }

  function renderCandidates(team) {
    const grid = $("#candidateGrid");
    grid.innerHTML = "";
    team.players.forEach(function (p) {
      const available = Draft.canPick(p);
      const wrap = el("div", "fcard-wrap " + (available ? "is-available" : "is-locked"));
      wrap.appendChild(futCard({
        name: p.name, position: p.position, ovr: p.ovr,
        flag: team.flag, year: team.year, team: team.country,
      }, true));   // 드래프트 중 OVR 비공개
      if (available) {
        const btn = el("button", "btn btn--primary btn--sm btn--block fcard-action", "계약 협상 ▸");
        btn.addEventListener("click", function () { handlePick(p); });
        wrap.appendChild(btn);
      } else {
        const label = Draft.isPlayerDrafted(p.name) ? "🔒 이미 영입함" : "🔒 선점 완료";
        wrap.appendChild(el("div", "fcard-locked", label));
      }
      grid.appendChild(wrap);
    });
  }

  function renderRosterPanel() {
    const wrap = $("#rosterSlots");
    wrap.innerHTML = "";
    Draft.getRosterSlots().forEach(function (s) {
      const slot = el("div", "roster-slot" + (s.player ? " is-filled" : ""));
      slot.appendChild(el("div", "slot-pos p-" + s.position, s.slot));
      if (s.player) {
        const body = el("div", "slot-body");
        body.appendChild(el("div", "slot-name", esc(s.player.name)));
        body.appendChild(el("div", "slot-origin", s.player.flag + " " + s.player.year + " " + esc(s.player.team)));
        slot.appendChild(body);
        slot.appendChild(el("div", "slot-ovr", "??"));
      } else {
        slot.appendChild(el("div", "slot-body", '<span class="slot-empty">빈 슬롯</span>'));
      }
      wrap.appendChild(slot);
    });
  }

  function handlePick(player) {
    const picked = Draft.pickPlayer(player);
    if (!picked) { toast("이미 채운 포지션입니다."); return; }
    toast("✅ " + picked.name + " 영입!");
    Draft.advance();
    if (Draft.isComplete()) {
      renderDraft();
      $("#toManagerBtn").disabled = false;
      toast("🎉 11인 스쿼드 완성!");
    } else {
      renderDraft({ spin: true });
    }
  }

  function handleReroll() {
    const t = Draft.reroll();
    if (!t) { toast("통합 리롤을 모두 사용했습니다 (게임당 3회)."); return; }
    renderDraft({ spin: true });
    toast("🎲 " + t.year + " " + t.country + " · 리롤 " + Draft.getState().rerollsLeft + "회 남음");
  }

  /* =====================================================================
   * 3) 감독 선임
   * =================================================================== */
  function startManagerStage() {
    if (!Draft.isComplete()) { toast("먼저 11인 스쿼드를 완성하세요."); return; }
    game.squad = Draft.getSquad();
    $("#teamRatingBig").textContent = Season.teamRating(game.squad, null);
    const pitch = buildPitch(game.squad, {});
    const host = $("#confirmedPitch");
    host.replaceWith(pitch);
    pitch.id = "confirmedPitch";
    renderManagerCandidates();
    showScreen("manager");
  }

  function drawManagers(n) {
    const pool = window.MANAGERS.slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = pool[i]; pool[i] = pool[j]; pool[j] = t;
    }
    return pool.slice(0, n);
  }

  function renderManagerCandidates() {
    game.candidates = drawManagers(3);
    const grid = $("#managerGrid");
    grid.innerHTML = "";
    game.candidates.forEach(function (m) {
      const card = el("article", "manager-card");
      card.appendChild(el("div", "manager-card-head",
        '<span class="manager-emoji">' + m.emoji + "</span>" +
        '<div><p class="manager-name">' + esc(m.name) + "</p>" +
        '<span class="manager-style">' + esc(m.title) + "</span></div>"));
      card.appendChild(el("p", "manager-desc", esc(m.desc)));
      const fx = el("div", "manager-effects");
      m.effects.forEach(function (e) { fx.appendChild(el("div", "effect-row effect-buff", "▲ " + esc(e))); });
      card.appendChild(fx);
      const btn = el("button", "btn btn--gold btn--block", "감독으로 임명 ▸");
      btn.addEventListener("click", function () { appointManager(m); });
      card.appendChild(btn);
      grid.appendChild(card);
    });
  }

  function appointManager(m) {
    game.manager = m;
    toast("🎩 " + m.name + " 감독 선임!");
    startSeasonStage();
  }

  /* =====================================================================
   * 4) 시즌 시뮬레이션 + 결과
   * =================================================================== */
  function startSeasonStage() {
    if (!game.squad.length) { toast("스쿼드가 비어 있습니다."); return; }
    const r = Season.simulateSeason(game.squad, game.manager);
    game.lastResult = r;
    saveToHall(r);
    renderSeasonResult(r);
    showScreen("season");
  }

  function placementClass(p) {
    if (p === "우승") return "win";
    if (p === "준우승" || p === "4강") return "good";
    return "meh";
  }
  function placementHeadline(p) {
    return ({
      "우승": "PERFECT SQUAD COMPLETE — 세계 정상에 섰다!",
      "준우승": "결승의 문턱 — 다음엔 반드시 정상에서.",
      "4강": "월드클래스 4강 — 한 끗이 부족했다.",
      "8강": "8강 — 단단했지만 벽을 넘지 못했다.",
      "16강": "16강 — 재도전이 필요하다.",
    })[p] || "시즌 종료";
  }

  function renderSeasonResult(r) {
    const root = $("#seasonResult");
    root.innerHTML = "";

    /* --- 히어로 --- */
    const cls = placementClass(r.placement);
    const hero = el("section", "result-hero result-hero--" + cls);
    hero.appendChild(el("div", "result-trophy", r.placement === "우승" ? "🏆" : (cls === "good" ? "🥈" : "⚽")));
    hero.appendChild(el("div", "result-placement", r.placement));
    hero.appendChild(el("div", "result-headline", placementHeadline(r.placement)));
    const meta = el("div", "result-meta");
    meta.appendChild(el("span", "meta-chip", "TEAM RATING <b>" + r.finalRating + "</b>"));
    if (r.manager) meta.appendChild(el("span", "meta-chip", r.manager.emoji + " " + esc(r.manager.name)));
    if (r.champion) meta.appendChild(el("span", "meta-chip", "🏆 우승팀 " + r.champion.flag + " " + esc(r.champion.isMe ? "MY DREAM XI" : r.champion.name)));
    hero.appendChild(meta);
    root.appendChild(hero);

    const grid = el("div", "result-grid");

    /* --- 베스트 XI 피치 (span-2) --- */
    const badges = {};
    r.awards.bestXI.forEach(function (n) { badges[n] = "⭐"; });
    if (r.awards.mvp) badges[r.awards.mvp.name] = "🔥" + (badges[r.awards.mvp.name] || "");
    if (r.awards.goldenBall) badges[r.awards.goldenBall.name] = "🏆" + (badges[r.awards.goldenBall.name] || "");
    const pitchBox = el("div", "card-box span-2");
    pitchBox.appendChild(el("h3", null, "⚽ 우리 스쿼드 — 시즌 베스트 XI"));
    pitchBox.appendChild(buildPitch(game.squad, badges));
    pitchBox.appendChild(el("p", "muted", "🏆 골든볼 · 🔥 팀 MVP · ⭐ 베스트11"));
    grid.appendChild(pitchBox);

    /* --- 시상 (span-2) --- */
    const awardsBox = el("div", "card-box span-2");
    awardsBox.appendChild(el("h3", null, "🏅 시상"));
    const ar = el("div", "awards-row");
    ar.appendChild(award("🏁", "최종 성적", r.placement, cls === "win" ? "세계 챔피언" : "", true));
    ar.appendChild(award("🔥", "팀 MVP", r.awards.mvp.name, "공헌도 " + r.awards.mvp.contribution));
    ar.appendChild(award("🏆", "골든볼", r.awards.goldenBall ? r.awards.goldenBall.name : "—", r.awards.goldenBall ? "대회 최우수" : "결승 진출 시 수여", !!r.awards.goldenBall));
    ar.appendChild(award("⭐", "베스트11 리더", r.awards.bestXI[0] || "—", r.awards.bestXI.slice(1, 3).join(", ")));
    awardsBox.appendChild(ar);
    grid.appendChild(awardsBox);

    /* --- 녹아웃 타임라인 --- */
    const tlBox = el("div", "card-box");
    tlBox.appendChild(el("h3", null, "🗓️ 토너먼트 타임라인"));
    const tl = el("div", "timeline");
    // 조별리그 통과 행
    const last = r.groupStage.myRounds[r.groupStage.myRounds.length - 1];
    const groupRow = el("div", "tl-row is-pass");
    groupRow.appendChild(el("div", "tl-mark", "✓"));
    groupRow.appendChild(el("div", "tl-stage", "조별"));
    groupRow.appendChild(el("div", "tl-detail", "최종 <span class='opp'>" + last.rank + "위</span> · 승점 " + last.pts + " → 시드 확보"));
    tl.appendChild(groupRow);
    r.knockout.forEach(function (k) {
      const row = el("div", "tl-row " + (k.advanced ? "is-pass" : "is-fail"));
      row.appendChild(el("div", "tl-mark", k.advanced ? "✓" : "✕"));
      row.appendChild(el("div", "tl-stage", k.stage));
      row.appendChild(el("div", "tl-detail", "vs <span class='opp'>" + k.oppFlag + " " + esc(k.opp) + "</span>"));
      const sc = el("div", "tl-score " + (k.advanced ? "s-w" : "s-l"), k.score);
      row.appendChild(sc);
      tl.appendChild(row);
    });
    tlBox.appendChild(tl);
    grid.appendChild(tlBox);

    /* --- 라운드별 내 팀 흐름 --- */
    const flowBox = el("div", "card-box");
    flowBox.appendChild(el("h3", null, "📈 조별리그 라운드 흐름"));
    const flow = el("div", "myflow");
    r.groupStage.myRounds.forEach(function (m) {
      const row = el("div", "myflow-row");
      row.appendChild(el("div", "myflow-r", m.round + "R"));
      row.appendChild(el("div", "myflow-opp", m.oppFlag + " " + esc(m.opp)));
      const rc = m.result === "W" ? "s-w" : m.result === "L" ? "s-l" : "s-d";
      row.appendChild(el("div", "myflow-res " + rc, m.result));
      row.appendChild(el("div", "myflow-rank", m.rank + "위·" + m.pts + "p"));
      flow.appendChild(row);
    });
    flowBox.appendChild(flow);
    grid.appendChild(flowBox);

    /* --- 최종 순위표 (span-2) --- */
    const stBox = el("div", "card-box span-2");
    stBox.appendChild(el("h3", null, "🏆 조별리그 최종 순위 <span class='muted'>(상위 16팀 시드)</span>"));
    stBox.appendChild(buildStandings(r.groupStage.finalStandings));
    grid.appendChild(stBox);

    /* --- 공헌도 (span-2) --- */
    const cBox = el("div", "card-box span-2");
    cBox.appendChild(el("h3", null, "📊 선수별 시즌 공헌도"));
    cBox.appendChild(buildContribList(r.awards.contributions, badges));
    grid.appendChild(cBox);

    root.appendChild(grid);

    /* --- 액션 바 --- */
    const bar = el("div", "action-bar");
    bar.appendChild(actionBtn("⚽ 다시 플레이", "btn--primary", startDraft));
    bar.appendChild(actionBtn("📋 텍스트 복사", "btn--ghost", function () { copyResultText(r); }));
    bar.appendChild(actionBtn("🎨 이미지 카드", "btn--gold", function () { generateImageCard(r); }));
    bar.appendChild(actionBtn("📊 상세 로그", "btn--ghost", function () { openLog(r); }));
    root.appendChild(bar);
  }

  function award(icon, label, name, sub, gold) {
    const a = el("div", "award" + (gold ? " award--gold" : ""));
    a.appendChild(el("div", "award-icon", icon));
    a.appendChild(el("div", "award-label", label));
    a.appendChild(el("div", "award-name", esc(name)));
    if (sub) a.appendChild(el("div", "award-sub", esc(sub)));
    return a;
  }

  function actionBtn(text, cls, fn) {
    const b = el("button", "btn " + cls, text);
    b.addEventListener("click", fn);
    return b;
  }

  function buildStandings(rows) {
    const scroll = el("div", "table-scroll");
    const t = el("table", "standings");
    t.innerHTML = "<thead><tr><th>#</th><th style='text-align:left'>팀</th><th>경기</th><th>승</th><th>무</th><th>패</th><th>승점</th></tr></thead>";
    const tb = el("tbody");
    rows.forEach(function (s) {
      const tr = el("tr", (s.isMe ? "is-me" : "") + (s.rank > 16 ? " is-cut" : ""));
      tr.innerHTML =
        "<td class='rk'>" + (s.isMe ? "★" + s.rank : s.rank) + "</td>" +
        "<td class='team-cell'>" + s.flag + " " + esc(s.isMe ? "MY DREAM XI" : s.name) + "</td>" +
        "<td>" + s.P + "</td><td>" + s.W + "</td><td>" + s.D + "</td><td>" + s.L + "</td>" +
        "<td class='pts'>" + s.pts + "</td>";
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    scroll.appendChild(t);
    return scroll;
  }

  function buildContribList(rows, badges) {
    const max = Math.max.apply(null, rows.map(function (r) { return r.contribution; }).concat([1]));
    const list = el("div", "contrib-list");
    rows.forEach(function (p) {
      const row = el("div", "contrib-row");
      row.appendChild(el("div", "contrib-pos p-" + p.position, p.position));
      row.appendChild(el("div", "contrib-name", esc(p.name)));
      const bar = el("div", "contrib-bar");
      const fill = el("div", "contrib-fill");
      fill.style.width = Math.round(p.contribution / max * 100) + "%";
      bar.appendChild(fill);
      row.appendChild(bar);
      row.appendChild(el("div", "contrib-val", String(p.contribution)));
      row.appendChild(el("div", "contrib-badge", (badges && badges[p.name]) || ""));
      list.appendChild(row);
    });
    return list;
  }

  /* =====================================================================
   * 결과 — 텍스트 복사 / 이미지 카드 / 상세 로그
   * =================================================================== */
  function buildResultText(r) {
    const lines = [];
    lines.push("⚽ PERFECT SQUAD — World Cup Draft");
    lines.push("최종 성적: " + r.placement + (r.placement === "우승" ? " 🏆" : ""));
    lines.push("TEAM RATING: " + r.finalRating);
    if (r.manager) lines.push("감독: " + r.manager.name + " (" + r.manager.title + ")");
    if (r.champion) lines.push("우승팀: " + (r.champion.isMe ? "MY DREAM XI ⭐" : r.champion.name));
    lines.push("─ 토너먼트 경로 ─");
    const last = r.groupStage.myRounds[r.groupStage.myRounds.length - 1];
    lines.push("조별리그: " + last.rank + "위 (승점 " + last.pts + ")");
    r.knockout.forEach(function (k) {
      lines.push(k.stage + " " + (k.advanced ? "✓" : "✕") + " vs " + k.opp + " " + k.score);
    });
    lines.push("─ 시상 ─");
    lines.push("🔥 MVP: " + r.awards.mvp.name + " (공헌도 " + r.awards.mvp.contribution + ")");
    if (r.awards.goldenBall) lines.push("🏆 골든볼: " + r.awards.goldenBall.name);
    lines.push("⭐ 베스트11: " + r.awards.bestXI.join(", "));
    return lines.join("\n");
  }

  function copyResultText(r) {
    const text = buildResultText(r);
    const done = function () { toast("📋 결과를 복사했습니다!"); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else { fallbackCopy(text, done); }
  }
  function fallbackCopy(text, done) {
    const ta = el("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { toast("복사 실패 — 직접 선택해 주세요."); }
    document.body.removeChild(ta);
  }

  function generateImageCard(r) {
    const W = 640, H = 880, dpr = 2;
    const cv = el("canvas");
    cv.width = W * dpr; cv.height = H * dpr;
    const ctx = cv.getContext("2d");
    ctx.scale(dpr, dpr);

    // 배경
    const win = r.placement === "우승";
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, win ? "#15301c" : "#0a2418");
    g.addColorStop(1, "#03100a");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // 상단 글로우 바
    const gg = ctx.createLinearGradient(0, 0, W, 0);
    gg.addColorStop(0, "#ffcf5c"); gg.addColorStop(1, "#46ffa6");
    ctx.fillStyle = gg; ctx.fillRect(0, 0, W, 8);

    ctx.textAlign = "center";
    ctx.fillStyle = "#ffe7a3";
    ctx.font = "800 22px Montserrat, sans-serif";
    ctx.fillText("PERFECT SQUAD — WORLD CUP DRAFT", W / 2, 56);

    ctx.font = "900 90px Montserrat, sans-serif";
    ctx.fillText(win ? "🏆" : "⚽", W / 2, 170);

    ctx.fillStyle = win ? "#ffcf5c" : "#46ffa6";
    ctx.font = "900 72px Montserrat, sans-serif";
    ctx.fillText(r.placement, W / 2, 256);

    ctx.fillStyle = "#ecfff5";
    ctx.font = "700 24px 'Noto Sans KR', sans-serif";
    ctx.fillText("TEAM RATING  " + r.finalRating, W / 2, 304);
    if (r.manager) {
      ctx.fillStyle = "#9fc9b4"; ctx.font = "500 18px 'Noto Sans KR', sans-serif";
      ctx.fillText("감독 · " + r.manager.name, W / 2, 334);
    }

    // 경로
    ctx.textAlign = "left";
    let y = 392;
    ctx.fillStyle = "#46ffa6"; ctx.font = "800 18px Montserrat, sans-serif";
    ctx.fillText("TOURNAMENT PATH", 56, y); y += 30;
    ctx.font = "500 19px 'Noto Sans KR', sans-serif";
    r.knockout.forEach(function (k) {
      ctx.fillStyle = k.advanced ? "#ecfff5" : "#ff7a7a";
      ctx.fillText((k.advanced ? "✓ " : "✕ ") + k.stage + "  vs " + k.opp + "   " + k.score, 56, y);
      y += 30;
    });

    // 시상
    y += 14;
    ctx.fillStyle = "#46ffa6"; ctx.font = "800 18px Montserrat, sans-serif";
    ctx.fillText("AWARDS", 56, y); y += 30;
    ctx.fillStyle = "#ffe7a3"; ctx.font = "700 20px 'Noto Sans KR', sans-serif";
    ctx.fillText("🔥 MVP  " + r.awards.mvp.name + " (" + r.awards.mvp.contribution + ")", 56, y); y += 30;
    if (r.awards.goldenBall) { ctx.fillText("🏆 골든볼  " + r.awards.goldenBall.name, 56, y); y += 30; }
    ctx.fillStyle = "#9fc9b4"; ctx.font = "500 17px 'Noto Sans KR', sans-serif";
    ctx.fillText("⭐ " + r.awards.bestXI.join(", "), 56, y);

    ctx.textAlign = "center";
    ctx.fillStyle = "#6b9281"; ctx.font = "500 15px 'Noto Sans KR', sans-serif";
    ctx.fillText("PERFECT SQUAD · 역대 월드컵 드래프트 시뮬레이션", W / 2, H - 28);

    cv.toBlob(function (blob) {
      const url = URL.createObjectURL(blob);
      const a = el("a");
      a.href = url; a.download = "perfect-squad-" + r.placement + ".png";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      toast("🎨 이미지 카드를 저장했습니다!");
    }, "image/png");
  }

  /* 상세 로그 모달 */
  function openLog(r) {
    const body = $("#logBody");
    body.innerHTML = "";
    // stage 별 그룹핑 (등장 순서 유지)
    const order = [];
    const map = {};
    r.log.forEach(function (e) {
      if (!map[e.stage]) { map[e.stage] = []; order.push(e.stage); }
      map[e.stage].push(e.text);
    });
    if (!order.length) { body.appendChild(el("p", "log-empty", "이번 시즌엔 특이 이벤트가 없었습니다.")); }
    order.forEach(function (stage) {
      const grp = el("div", "log-group");
      grp.appendChild(el("div", "log-stage", stage));
      map[stage].forEach(function (line) { grp.appendChild(el("div", "log-line", esc(line))); });
      body.appendChild(grp);
    });
    $("#logModal").hidden = false;
  }
  function closeModal() { $("#logModal").hidden = true; }

  /* =====================================================================
   * 명예의 전당 (localStorage)
   * =================================================================== */
  function loadHall() {
    try { return JSON.parse(localStorage.getItem(HALL_KEY)) || []; }
    catch (e) { return []; }
  }
  function saveToHall(r) {
    try {
      const hall = loadHall();
      hall.push({
        placement: r.placement, rating: r.finalRating,
        manager: r.manager ? r.manager.name : null,
        mvp: r.awards.mvp ? r.awards.mvp.name : null,
        champion: r.champion ? (r.champion.isMe ? "MY DREAM XI" : r.champion.name) : null,
        ts: Date.now(),
      });
      // 우승 우선 → 레이팅 → 최신, 상위 20개 유지
      const rankScore = { "우승": 5, "준우승": 4, "4강": 3, "8강": 2, "16강": 1 };
      hall.sort(function (a, b) {
        const d = (rankScore[b.placement] || 0) - (rankScore[a.placement] || 0);
        if (d) return d;
        if (b.rating !== a.rating) return b.rating - a.rating;
        return b.ts - a.ts;
      });
      localStorage.setItem(HALL_KEY, JSON.stringify(hall.slice(0, 20)));
    } catch (e) { /* localStorage 불가 환경 무시 */ }
  }
  function renderHall() {
    const body = $("#hallBody");
    body.innerHTML = "";
    const hall = loadHall();
    if (!hall.length) {
      const box = el("div", "placeholder-box");
      box.innerHTML = '<div class="placeholder-icon">🏆</div><p>아직 기록이 없습니다. 시즌을 완주하면 이곳에 명예가 새겨집니다.</p>';
      const b = el("button", "btn btn--primary", "🎮 드래프트 시작");
      b.addEventListener("click", startDraft);
      box.appendChild(b);
      body.appendChild(box);
      return;
    }
    const list = el("div", "hall-list");
    const medals = ["🥇", "🥈", "🥉"];
    hall.forEach(function (h, i) {
      const card = el("div", "hall-card");
      card.appendChild(el("div", "hall-rank", medals[i] || (i + 1) + "."));
      const info = el("div", "hall-info");
      info.appendChild(el("div", "name", h.placement + (h.placement === "우승" ? " 🏆" : "") +
        (h.manager ? " · " + esc(h.manager) + " 감독" : "")));
      info.appendChild(el("div", "sub", "MVP " + esc(h.mvp || "-") + " · 우승팀 " + esc(h.champion || "-")));
      card.appendChild(info);
      card.appendChild(el("div", "hall-rating", h.rating));
      list.appendChild(card);
    });
    body.appendChild(list);
    const back = el("button", "btn btn--ghost", "← 홈으로");
    back.style.marginTop = "16px";
    back.addEventListener("click", function () { showScreen("home"); });
    body.appendChild(back);
  }

  /* =====================================================================
   * 패치 내역
   * =================================================================== */
  const PATCH_NOTES = [
    { ver: "v0.5", title: "드래프트/감독 룰 개선", items: [
      "동일 선수 중복 영입 차단 — 이미 영입한 선수는 다른 조합에서도 '이미 영입함'으로 비활성화.",
      "드래프트 풀을 각 대회 8강 이상 진출팀(48팀)으로 제한.",
      "통합 리롤을 게임 전체 3회 누적으로 변경 (남은 횟수 버튼 표시).",
      "감독 시스템을 국가 버프 → 전술 특성으로 재설계: 토탈/공격/수비/중원/빅매치/체력관리/승부사/정신력.",
      "시즌 라이벌 풀도 드래프트와 동일 기준(2002~2022 월드컵 8강+ 팀)으로 통일, 레이팅은 팀 평균 OVR 기반.",
      "난이도(우승 확률) 조정: 잘 뽑은 팀+좋은 감독 우승 ~11%, 8강·4강은 흔하게 (RIVAL_RATING_BONUS로 튜닝).",
    ] },
    { ver: "v0.4", title: "전 대회 출전국 데이터", items: [
      "2002·2006·2010·2014·2018·2022 월드컵 출전국 전체 수록 — 총 192팀, 2,112명.",
      "드래프트 휠 추첨 풀이 대폭 확장돼 조합 다양성·재플레이성 상승.",
      "OVR을 대회 성적/위상에 맞춰 캘리브레이션 (강팀 ~86, 약체 ~71).",
      "※ 일부 약체팀 하위 선수명은 추정치 — 정확도 보강 예정.",
    ] },
    { ver: "v0.3", title: "풀 시즌 시뮬레이션 + 디자인 오버홀", items: [
      "시즌 시뮬레이션 완성: 조별리그(6R 시드) → 16강 → 8강 → 4강 → 결승.",
      "확률적 매치 판정(전력차 기반) · 돌발 부상/복귀 · 라이벌 폼 롤링 이벤트.",
      "결과 화면: 성적 히어로, 토너먼트 타임라인(✓/✕), 최종 순위표, 라운드 흐름, 선수 공헌도, MVP/골든볼/베스트11 시상.",
      "FUT 스타일 선수 카드 + 실제 피치 포메이션(4-3-3) 뷰 도입.",
      "텍스트 결과 복사 · 이미지 결과 카드(PNG) 생성 · 상세 로그 모달.",
      "명예의 전당(로컬 저장) 기록 시스템.",
    ] },
    { ver: "v0.1", title: "기반 구축", items: [
      "데이터 스키마 + 샘플 10개 팀, 4단계 SPA 골격.",
      "드래프트 휠: 조합 영구 중복 배제 · 픽당 1회 리롤 · 포지션 잠금 · 히든 OVR.",
      "명장 후보 3인 무작위 드로우 + 버프/디버프.",
    ] },
    { ver: "next", title: "예정", items: [
      "역대 월드컵 전 출전국 데이터 확장.",
      "스쿼드 칩 케미스트리 · 감독 전술 심화.",
    ] },
  ];
  function renderPatchNotes() {
    const wrap = $("#patchNotes");
    if (!wrap || wrap.childElementCount) return;
    PATCH_NOTES.forEach(function (p) {
      const entry = el("div", "patch-entry");
      entry.appendChild(el("h4", null, '<span class="ver">' + p.ver + "</span> · " + p.title));
      const ul = el("ul");
      p.items.forEach(function (it) { ul.appendChild(el("li", null, esc(it))); });
      entry.appendChild(ul);
      wrap.appendChild(entry);
    });
  }

  /* =====================================================================
   * 부트스트랩
   * =================================================================== */
  function bindGlobalNav() {
    document.body.addEventListener("click", function (e) {
      const t = e.target.closest("[data-nav]");
      if (t) { navTo(t.dataset.nav); return; }
      if (e.target.closest("[data-close-modal]")) { closeModal(); }
    });
    document.body.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && e.target.dataset && e.target.dataset.nav) {
        e.preventDefault(); navTo(e.target.dataset.nav);
      }
      if (e.key === "Escape") closeModal();
    });
    $("#rerollBtn").addEventListener("click", handleReroll);
    $("#toManagerBtn").addEventListener("click", startManagerStage);
  }

  function init() {
    if (!window.TEAMS || !window.TEAMS.length) { console.error("TEAMS 데이터가 비어 있습니다."); return; }
    bindGlobalNav();
    renderPatchNotes();
    showScreen("home");
    console.log("PERFECT SQUAD v0.5 — 팀 " + window.TEAMS.length + "개 / 감독 " + window.MANAGERS.length + "명 / 라이벌 풀 " + window.Season.rivalPool().length + "개(8강+)");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.UI = { showScreen: showScreen, toast: toast };
})();
