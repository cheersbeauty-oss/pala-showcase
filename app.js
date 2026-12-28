(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const app = $("#app");
  const pagesTrack = $("#pages");
  const appBody = $("#appBody");
  const tabs = $$(".tab-item");
  const pageEls = $$(".page");
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

  /* ------------------------------------------------------------------
     Route + gear data
  ------------------------------------------------------------------ */
  const routes = {
    yunqi: {
      title: "云栖竹径",
      sub: "西湖群山 · 竹林石阶与溪谷",
      img: "assets/forest-deep.jpg",
      level: "L2 轻量",
      lowLevel: true,
      distance: "6.8",
      time: "2:20",
      climb: "312",
      match: "96",
      battery: "62%",
      remain: "6.2 km",
      maxAlt: "420 m",
      terrain: "0 处 / 2 处护栏",
      surface: "180 m",
      slope: "12",
      risk: "L2 · 低风险",
      riskOrange: false,
      start: "08:30 · 云栖竹径北门",
      startSub: "起点 · 可借轮椅 · 装备交付与调试",
      mid: "10:10 · 竹影台",
      midSub: "强制休息 15 分钟 · 换电 · 无障碍卫生间",
      midKm: "3.2",
      end: "11:50 · 五云山观景台",
      endSub: "终点 · 接驳车 · 热茶与充电",
      endKm: "6.8",
      retreat: "梅家坞方向 1.4 km",
      note: "中途换电 1 次 · 竹影台 3.2 km",
      tips: [
        "竹林段清晨湿滑，建议开启外骨骼的「防滑辅助」模式。",
        "五云山风口体感低 3–4°C，备一件轻量风衣。",
        "全程 0 处台阶，但有两段连续缓坡，请在竹影台补电。"
      ]
    },
    jiuxi: {
      title: "九溪十八涧",
      sub: "西湖群山 · 溪谷与林间土路",
      img: "assets/forest-light.jpg",
      level: "L1 轻松",
      lowLevel: true,
      distance: "4.2",
      time: "1:30",
      climb: "96",
      match: "91",
      battery: "48%",
      remain: "8.9 km",
      maxAlt: "286 m",
      terrain: "0 处 / 1 处护栏",
      surface: "80 m",
      slope: "6",
      risk: "L1 · 极低风险",
      riskOrange: false,
      start: "09:00 · 九溪入口",
      startSub: "起点 · 无障碍停车位 · 轮椅租借",
      mid: "10:00 · 溪中溪茶亭",
      midSub: "休息 10 分钟 · 充电 · 无障碍卫生间",
      midKm: "2.0",
      end: "10:30 · 林海亭",
      endSub: "终点 · 平缓接驳 · 无障碍上车点",
      endKm: "4.2",
      retreat: "杨梅岭方向 0.8 km",
      note: "中途充电 1 次 · 溪中溪茶亭 2.0 km",
      tips: [
        "溪谷石面湿滑，建议使用登山杖与防滑鞋底。",
        "雨后水位上涨，3 处汀步可能临时封闭，出发前查看公告。",
        "全程遮阴，夏季建议携带 1.5L 饮水与驱蚊喷雾。"
      ]
    },
    shili: {
      title: "十里琅珰",
      sub: "西湖群山 · 山脊碎石与茶园",
      img: "assets/hiker-view.jpg",
      level: "L3 挑战",
      lowLevel: false,
      distance: "8.6",
      time: "3:40",
      climb: "486",
      match: "84",
      battery: "86%",
      remain: "2.5 km",
      maxAlt: "486 m",
      terrain: "6 处 / 4 处护栏",
      surface: "1.2 km",
      slope: "16",
      risk: "L3 · 中风险",
      riskOrange: true,
      start: "07:30 · 龙井村",
      startSub: "起点 · 装备调试 · 热身区",
      mid: "09:50 · 三分叉",
      midSub: "强制休息 20 分钟 · 换电 · 避险屋",
      midKm: "4.8",
      end: "11:10 · 五云山",
      endSub: "终点 · 接驳车 · 救援点",
      endKm: "8.6",
      retreat: "云栖竹径方向 2.1 km",
      note: "中途换电 2 次 · 三分叉 4.8 km",
      tips: [
        "山脊段无遮挡，10:00 后紫外线强，请做好防晒。",
        "两段碎石陡坡需要开启「陡坡增强」，下坡调高阻尼。",
        "三分叉后无补给，请在龙井村带足饮水并在三分叉换电。"
      ]
    }
  };

  const gears = {
    aster: {
      name: "Aster H3",
      label: "Aster H3 外骨骼",
      bookingMeta: "M 码 · 18 km 续航 · 含保险",
      kicker: "FLAGSHIP · HIP ASSIST",
      sub: "髋关节助力外骨骼 · 为长距离缓坡设计",
      img: "assets/exo-hero.svg",
      photo: false,
      badge: "为你匹配 98%",
      rating: "4.9",
      price: "168",
      specs: ["18 km", "30%", "7.8 kg", "18°"],
      specLabels: ["单次续航", "助力提升", "整机重量", "适配坡度"],
      badge2: "98%",
      features: [
        ["上坡时，替你多走一步", "髋关节感知步态，在爬升段提供最高 30% 助力，下坡自动增加阻尼。"],
        ["18 km 续航，可中途换电", "轻量化电池 1.9 kg，沿途驿站可 30 秒换电，满电交付。"],
        ["状态实时上报", "电量、关节温度与步态异常会同步到 App，低于 20% 自动提醒下撤。"]
      ]
    },
    flow: {
      name: "FlowFoot 2",
      label: "FlowFoot 2 智能义肢",
      bookingMeta: "M 码 · 8 h 续航 · 含保险",
      kicker: "PROSTHETIC · ALL TERRAIN",
      sub: "碳纤储能智能义肢 · 碎石与缓坡适配",
      img: "assets/prosthetic.svg",
      photo: false,
      badge: "为你匹配 95%",
      rating: "4.9",
      price: "98",
      specs: ["8 h", "20°", "1.2 kg", "IP67"],
      specLabels: ["连续使用", "踝角调节", "整机重量", "防护等级"],
      badge2: "95%",
      features: [
        ["碳纤储能，下坡更稳", "仿生踝关节根据坡度自动调节阻尼，减少碎石路面的冲击。"],
        ["全天候适配", "IP67 防水防尘，可应对溪谷、泥泞与短时降雨。"],
        ["到店即调", "根据你的残肢围度与步态数据，30 分钟完成对线与调试。"]
      ]
    },
    rover: {
      name: "TrailRover X",
      label: "TrailRover X 越野轮椅",
      bookingMeta: "标准码 · 25 km 续航 · 含保险",
      kicker: "ALL-TERRAIN · FOLDABLE",
      sub: "履带式越野轮椅 · 台阶与碎石路越障",
      img: "assets/rover.svg",
      photo: false,
      badge: "为你匹配 92%",
      rating: "4.8",
      price: "128",
      specs: ["25 km", "30°", "18 kg", "10 s"],
      specLabels: ["续航里程", "最大越障", "整机重量", "折叠时间"],
      badge2: "92%",
      features: [
        ["履带越障，稳稳过坎", "可跨越 20 cm 台阶与松软路面，重心自动调平。"],
        ["25 km 续航", "双电池热插拔，山脚驿站可快速换电。"],
        ["10 秒折叠", "可放入 SUV 后备箱，支持接驳车与民宿转运。"]
      ]
    },
    grip: {
      name: "GripOne",
      label: "GripOne 智能仿生手",
      bookingMeta: "M 码 · 8 种抓握模式 · 含保险",
      kicker: "BIONIC HAND · GRIP",
      sub: "智能仿生手 · 攀岩、登山杖与日常握持可调",
      img: "assets/grip.svg",
      photo: false,
      badge: "为上肢设计",
      rating: "4.8",
      price: "128",
      specs: ["8 模式", "0.4 s", "0.6 kg", "IP54"],
      specLabels: ["抓握模式", "响应速度", "整机重量", "防护等级"],
      badge2: "96%",
      features: [
        ["抓握模式，按场景切换", "攀岩、登山杖、绳索与日常握持分别调参，不再用一种抓法应对所有表面。"],
        ["接触即停，不伤岩点", "指尖压力传感实时回传，遇到不稳定岩点自动收力。"],
        ["到店即调", "根据残肢围度、惯用手与目标运动，60 分钟完成对线与试握。"]
      ]
    },
    camp: {
      name: "高山营地",
      label: "高山营地套装",
      bookingMeta: "2 人套装 · 含营地灯与睡垫",
      kicker: "CAMP KIT · LIGHTWEIGHT",
      sub: "帐篷 · 睡垫 · 营地灯 · 2 人套装",
      img: "assets/camp-tent.jpg",
      photo: true,
      badge: "适合 2 人",
      rating: "4.7",
      price: "89",
      specs: ["2 人", "2.1 kg", "3 季", "IPX4"],
      specLabels: ["容纳人数", "整机重量", "适用季节", "防水等级"],
      badge2: "轻量",
      features: [
        ["10 分钟搭好", "快开结构，单手可完成主帐搭建。"],
        ["无障碍入口", "加宽门厅与低门槛设计，轮椅可贴近入口。"],
        ["营地灯与睡垫", "含充气睡垫、暖光灯与地钉套装。"]
      ]
    },
    pack: {
      name: "轻量背负",
      label: "轻量背负系统",
      bookingMeta: "18–28 L · 可调腰封",
      kicker: "CARRY SYSTEM · ADJUSTABLE",
      sub: "减压背架 · 可调腰封 · 18–28 L",
      img: "assets/backpack.jpg",
      photo: true,
      badge: "轻量",
      rating: "4.8",
      price: "36",
      specs: ["18–28 L", "0.9 kg", "可调", "防泼水"],
      specLabels: ["容量", "自重", "背负调节", "防泼水"],
      badge2: "轻量",
      features: [
        ["把重量交给髋部", "可调腰封将负载转移到骨盆，减少肩颈压力。"],
        ["适配辅具背架", "可与 Aster H3 的躯干支架组合使用。"],
        ["一日徒步容量", "18–28 L 可扩展，装下水、补给与轻量风衣。"]
      ]
    }
  };

  const state = {
    page: 0,
    fitStep: 0,
    fitGoal: "半日徒步",
    fitCondition: "下肢缺失",
    fitConditionKey: "lower",
    overlayStack: [],
    booking: { gear: "aster", base: 168, days: 2, date: "11月7日 周六", total: 354 },
    saved: new Set(),
    sosTriggered: false
  };

  const fitMatches = {
    "林间散步": {
      route: "jiuxi",
      score: "94",
      name: "九溪十八涧 · 林间环线",
      meta: "4.2 km · 1h 30m · 0 处台阶",
      short: "4.2 km · 0 处台阶 · 中途充电 1 次",
      img: "assets/forest-light.jpg",
      insight: "预计耗电 48%，在 2.0 km 的溪中溪茶亭补电一次即可完成。最大坡度 6°，远低于设备上限 18°。"
    },
    "半日徒步": {
      route: "yunqi",
      score: "96",
      name: "云栖竹径 · 无障碍环线",
      meta: "6.8 km · 2h 20m · 0 处台阶",
      short: "6.8 km · 0 处台阶 · 换电 1 次",
      img: "assets/forest-deep.jpg",
      insight: "预计耗电 62%，在 3.2 km 的竹影台换电一次即可完成。最大坡度 12°，低于设备上限 18°。"
    },
    "登顶挑战": {
      route: "shili",
      score: "84",
      name: "十里琅珰 · 山脊线",
      meta: "8.6 km · 3h 40m · 2 段陡坡",
      short: "8.6 km · 2 段陡坡 · 换电 2 次",
      img: "assets/hiker-view.jpg",
      insight: "预计耗电 86%，在 4.8 km 的三分叉换电两次。最大坡度 16°，接近设备上限，建议开启「陡坡增强」模式。"
    }
  };
  const fitSupports = {
    vision: {
      label: "推荐支持",
      name: "听见山 · 语音路线包",
      meta: "可朗读路书 · 陪走匹配 · 偏航提醒",
      img: "assets/forest-light.jpg",
      photo: true,
      chip: "98%",
      book: "service",
      insight: "语音路书 + 1:1 陪走，半日路线全程有离线备份；天气变化时，陪走员可随时带你下撤。"
    },
    hearing: {
      label: "推荐支持",
      name: "看见风 · 字幕与振动服务",
      meta: "AI 字幕 · 闪光提醒 · 手语领队",
      img: "assets/hero-hikers.jpg",
      photo: true,
      chip: "96%",
      book: "service",
      insight: "字幕路书、振动提醒与手语领队全程在线；集合、天气和 SOS 状态都不会只靠声音。"
    },
    upper: {
      label: "推荐支持",
      name: "GripOne 智能仿生手",
      meta: "8 种抓握 · 攀岩与登山杖适配",
      img: "assets/grip.svg",
      photo: false,
      chip: "96%",
      book: "gear",
      gear: "grip",
      insight: "GripOne 已按攀岩抓握调参；保护员完成适配培训，路线按单手重心重新标注。"
    },
    lower: {
      label: "推荐辅具",
      name: "Aster H3 外骨骼",
      meta: "M 码 · 18 km 续航 · 髋部助力",
      img: "assets/exo-hero.svg",
      photo: false,
      chip: "98%",
      book: "gear",
      gear: "aster",
      insight: ""
    },
    care: {
      label: "推荐支持",
      name: "双人守护 · 陪护套餐",
      meta: "本人端 + 护理端 · 下撤预案",
      img: "assets/community.jpg",
      photo: true,
      chip: "94%",
      book: "service",
      insight: "本人端与护理端共享位置、电量与集合点；陪护清单已生成，下撤与最近医院信息可一键查看。"
    }
  };
  state.fitRoute = "yunqi";

  function syncFitMatch() {
    const match = fitMatches[state.fitGoal] || fitMatches["半日徒步"];
    state.fitRoute = match.route;
    const ring = $("#fitOverlay .result-ring span");
    if (ring) ring.innerHTML = `${match.score}<small>%</small>`;
    const ringCircle = $("#fitOverlay .result-ring");
    if (ringCircle) ringCircle.style.background = `conic-gradient(var(--lime) 0deg ${Number(match.score) * 3.6}deg, rgba(255,255,255,.08) ${Number(match.score) * 3.6}deg 360deg)`;
    const support = fitSupports[state.fitConditionKey] || fitSupports.lower;
    const resultGear = $("#fitOverlay .result-gear");
    if (resultGear) {
      const img = resultGear.querySelector("img");
      img.src = support.img;
      img.alt = support.name;
      img.classList.toggle("is-photo", Boolean(support.photo));
      resultGear.querySelector("div > span").textContent = support.label;
      resultGear.querySelector("strong").textContent = support.name;
      resultGear.querySelector("p").textContent = support.meta;
      resultGear.querySelector(".result-chip").textContent = support.chip;
    }
    const resultBook = $("#resultBook");
    if (resultBook) {
      resultBook.textContent = support.book === "gear"
        ? (state.fitConditionKey === "upper" ? "预约 GripOne" : "预约装备")
        : "查看服务方案";
    }
    const resultRoute = $("#fitOverlay .result-route");
    if (resultRoute) {
      resultRoute.querySelector("img").src = match.img;
      resultRoute.querySelector("strong").textContent = match.name;
      resultRoute.querySelector("p").textContent = match.meta;
      resultRoute.querySelector(".result-chip").textContent = `${match.score}%`;
    }
    const insight = $("#fitOverlay .result-insight p");
    if (insight) insight.textContent = support.insight || match.insight;
    const preview = $("#fitOverlay .fit-route-line");
    if (preview) {
      preview.querySelector("img").src = match.img;
      preview.querySelector("strong").textContent = match.route === "jiuxi" ? "九溪十八涧" : match.route === "shili" ? "十里琅珰" : "云栖竹径";
      preview.querySelector("span").textContent = match.short;
      preview.querySelector(".result-chip").textContent = `${match.score}%`;
    }
  }

  /* ------------------------------------------------------------------
     Page navigation + swipe
  ------------------------------------------------------------------ */
  function setPage(index, opts = {}) {
    const next = clamp(index, 0, pageEls.length - 1);
    state.page = next;
    pagesTrack.style.transition = opts.instant ? "none" : "";
    pagesTrack.style.transform = `translateX(${-next * 20}%)`;
    tabs.forEach((tab, i) => {
      tab.classList.toggle("is-active", i === next);
      tab.setAttribute("aria-selected", i === next ? "true" : "false");
    });
    pageEls.forEach((page, i) => page.classList.toggle("is-active", i === next));
    if (opts.scrollTop) {
      pageEls[next].scrollTo({ top: 0, behavior: opts.smooth === false ? "auto" : "smooth" });
    }
  }

  let drag = null;
  appBody.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    if (event.target.closest("input, textarea, select")) return;
    drag = {
      x: event.clientX,
      y: event.clientY,
      lastX: event.clientX,
      lastT: performance.now(),
      startPage: state.page,
      moved: false,
      horizontal: false,
      pointerId: event.pointerId
    };
  }, { passive: true });

  appBody.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved) {
      if (Math.abs(dx) < 9 && Math.abs(dy) < 9) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.16) {
        drag.horizontal = true;
        drag.moved = true;
        pagesTrack.style.transition = "none";
        appBody.setPointerCapture?.(event.pointerId);
      } else {
        drag = null;
        return;
      }
    }
    if (!drag?.horizontal) return;
    event.preventDefault();
    let offset = dx;
    if ((drag.startPage === 0 && offset > 0) || (drag.startPage === pageEls.length - 1 && offset < 0)) offset *= 0.28;
    pagesTrack.style.transform = `translateX(calc(${-drag.startPage * 20}% + ${offset}px))`;
    drag.lastX = event.clientX;
    drag.lastT = performance.now();
  }, { passive: false });

  function finishDrag(event) {
    if (!drag) return;
    if (!drag.horizontal) {
      drag = null;
      return;
    }
    const dx = event.clientX - drag.x;
    const dt = Math.max(1, performance.now() - drag.lastT);
    const velocity = (event.clientX - drag.lastX) / dt;
    const threshold = Math.min(78, appBody.clientWidth * 0.17);
    let next = drag.startPage;
    if (dx < -threshold || velocity < -0.5) next = drag.startPage + 1;
    else if (dx > threshold || velocity > 0.5) next = drag.startPage - 1;
    next = clamp(next, 0, pageEls.length - 1);
    pagesTrack.style.transition = "";
    suppressClickUntil = performance.now() + 260;
    setPage(next, { scrollTop: false });
    drag = null;
  }

  appBody.addEventListener("pointerup", finishDrag, { passive: true });
  appBody.addEventListener("pointercancel", () => {
    if (drag?.horizontal) pagesTrack.style.transform = `translateX(${-state.page * 20}%)`;
    drag = null;
  }, { passive: true });

  let suppressClickUntil = 0;
  appBody.addEventListener("click", (event) => {
    if (performance.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const index = Number(tab.dataset.tab);
      setPage(index, { scrollTop: index === state.page });
    });
  });

  $$("[data-goto]").forEach((el) => {
    el.addEventListener("click", (event) => {
      if (event.target.closest("button, a") && event.target.closest("button, a") !== el && !el.matches("button, a")) {
        // allow nested actions to do their own job
      }
      const map = { home: 0, routes: 1, gear: 2, trip: 3, profile: 4 };
      const target = map[el.dataset.goto];
      if (typeof target === "number") setPage(target, { scrollTop: true });
    });
  });

  // keyboard nav
  document.addEventListener("keydown", (event) => {
    const typing = /input|textarea|select/i.test(document.activeElement?.tagName || "");
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openOverlay("searchOverlay");
      setTimeout(() => $("#searchInput").focus(), 220);
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      closeTopLayer();
      return;
    }
    if (typing) return;
    if (event.key === "ArrowRight") setPage(state.page + 1, { scrollTop: true });
    if (event.key === "ArrowLeft") setPage(state.page - 1, { scrollTop: true });
  });

  /* ------------------------------------------------------------------
     Overlay controller
  ------------------------------------------------------------------ */
  function openOverlay(id, opts = {}) {
    const el = document.getElementById(id);
    if (!el) return;
    if (!el.classList.contains("open")) {
      el.classList.add("open");
      el.setAttribute("aria-hidden", "false");
      state.overlayStack.push(id);
    }
    app.classList.add("overlay-open");
    if (opts.focus) {
      setTimeout(() => document.getElementById(opts.focus)?.focus(), 250);
    }
  }

  function closeOverlay(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
    state.overlayStack = state.overlayStack.filter((entry) => entry !== id);
    if (!state.overlayStack.length) app.classList.remove("overlay-open");
  }

  function closeAllOverlays() {
    $$(".overlay.open").forEach((el) => {
      el.classList.remove("open");
      el.setAttribute("aria-hidden", "true");
    });
    state.overlayStack = [];
    app.classList.remove("overlay-open");
  }

  function closeTopLayer() {
    const modal = $$(".modal-overlay.open").pop();
    if (modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      return;
    }
    const top = state.overlayStack[state.overlayStack.length - 1];
    if (top) closeOverlay(top);
  }

  $$("[data-close]").forEach((el) => {
    el.addEventListener("click", (event) => {
      if (event.target.closest("[data-route], [data-gear]") && !el.closest(".overlay")) return;
      closeOverlay(el.dataset.close);
    });
  });
  $$("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      const modal = document.getElementById(el.dataset.closeModal);
      modal?.classList.remove("open");
      modal?.setAttribute("aria-hidden", "true");
    });
  });

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
  }
  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
  }
  $$(".modal-scrim").forEach((scrim) => {
    scrim.addEventListener("click", () => {
      const modal = scrim.closest(".modal-overlay");
      modal?.classList.remove("open");
      modal?.setAttribute("aria-hidden", "true");
    });
  });

  /* ------------------------------------------------------------------
     Toast
  ------------------------------------------------------------------ */
  let toastTimer;
  function toast(message, variant = "check") {
    const el = $("#toast");
    $("#toastText").textContent = message;
    const iconUse = el.querySelector(".toast-icon use");
    if (iconUse) iconUse.setAttribute("href", variant === "sos" ? "#i-sos" : "#i-check");
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2900);
  }

  /* ------------------------------------------------------------------
     Bookmarks
  ------------------------------------------------------------------ */
  function toggleSave(button) {
    const isSaved = button.classList.toggle("is-saved");
    button.setAttribute("aria-pressed", isSaved ? "true" : "false");
    toast(isSaved ? "已收藏，出发前会再提醒你" : "已取消收藏");
  }

  /* ------------------------------------------------------------------
     Route detail
  ------------------------------------------------------------------ */
  function fillRoute(key) {
    const d = routes[key] || routes.yunqi;
    const overlay = $("#routeOverlay");
    overlay.dataset.currentRoute = key;
    const hero = $("#rdHero");
    hero.src = d.img;
    hero.alt = d.title;
    $("#rdTitle").textContent = d.title;
    $("#rdSub").textContent = d.sub;
    const level = $("#rdLevel");
    level.textContent = d.level;
    level.classList.toggle("tag-lime", d.lowLevel);
    level.classList.toggle("tag-orange", !d.lowLevel);
    $("#rdDistance").innerHTML = `${d.distance}<small>km</small>`;
    $("#rdTime").textContent = d.time;
    $("#rdClimb").innerHTML = `${d.climb}<small>m</small>`;
    $("#rdMatch").innerHTML = `${d.match}<small>%</small>`;
    $("#rdBattery").textContent = d.battery;
    $("#rdRemain").textContent = d.remain;
    $("#rdMaxAlt").textContent = `最高 ${d.maxAlt}`;
    $("#rdTerrain").textContent = d.terrain;
    $("#rdSurface").textContent = d.surface;
    $("#rdSlope").innerHTML = `${d.slope}° <em>/ 18°</em>`;
    $("#rdSlopeText").textContent = `≤ ${d.slope}°`;
    $("#rdFitRing").innerHTML = `${d.match}<small>%</small>`;
    $("#rdCtaMatch").textContent = `${d.match}%`;
    const risk = $("#rdRisk");
    risk.textContent = d.risk;
    risk.style.color = d.riskOrange ? "var(--orange)" : "";
    risk.style.background = d.riskOrange ? "rgba(255,184,107,.09)" : "";
    risk.style.borderColor = d.riskOrange ? "rgba(255,184,107,.16)" : "";
    $(".fit-card-note span").textContent = d.note;
    const callout = $(".risk-callout p");
    callout.innerHTML = `如遇暴雨或设备电量低于 20%，请从 <strong>${d.retreat}</strong> 撤退。最近的避险屋在 1.8 km 处。`;
    const tips = $(".tips-card");
    if (tips) {
      tips.innerHTML = d.tips.map((tip, i) => `<div><span>0${i + 1}</span><p>${tip}</p></div>`).join("");
    }
    const timeline = $(".timeline");
    timeline.innerHTML = `
      <div class="timeline-item"><span class="timeline-dot"></span><div><strong>${d.start}</strong><p>${d.startSub}</p></div><span class="timeline-km">0 km</span></div>
      <div class="timeline-item is-lime"><span class="timeline-dot"></span><div><strong>${d.mid}</strong><p>${d.midSub}</p></div><span class="timeline-km">${d.midKm} km</span></div>
      <div class="timeline-item"><span class="timeline-dot"></span><div><strong>${d.end}</strong><p>${d.endSub}</p></div><span class="timeline-km">${d.endKm} km</span></div>
      <div class="timeline-item is-exit"><span class="timeline-dot"></span><div><strong>撤退线 · ${d.retreat.split("方向")[0]}方向</strong><p>${d.retreat} 缓下坡 · 全程有信号</p></div><span class="timeline-km">备选</span></div>
    `;
  }

  function openRoute(key) {
    fillRoute(key);
    openOverlay("routeOverlay");
  }

  /* ------------------------------------------------------------------
     Gear detail
  ------------------------------------------------------------------ */
  function fillGear(key) {
    const d = gears[key] || gears.aster;
    const overlay = $("#gearOverlay");
    overlay.dataset.currentGear = key;
    const img = $("#gdArt");
    img.src = d.img;
    img.alt = d.name;
    img.classList.toggle("is-photo", Boolean(d.photo));
    $("#gdKicker").textContent = d.kicker;
    $("#gdName").textContent = d.name;
    $("#gdSub").textContent = d.sub;
    $("#gdRating").textContent = d.rating;
    $("#gdBadge").innerHTML = `<i></i> ${d.badge}`;
    $("#gdPrice").textContent = `¥${d.price}`;
    $("#gdCtaPrice").textContent = `¥${d.price}`;
    d.specs.forEach((value, index) => {
      const el = document.getElementById(`gdSpec${index + 1}`);
      if (el) el.textContent = value;
    });
    $$("#gearOverlay .spec-grid span").forEach((label, index) => {
      if (d.specLabels?.[index]) label.textContent = d.specLabels[index];
    });
    const featureList = $("#gearOverlay .feature-list");
    featureList.innerHTML = d.features.map(([title, desc], i) => {
      const icon = ["#i-bolt", "#i-battery", "#i-shield"][i] || "#i-leaf";
      return `<div><span class="feature-icon"><svg class="icon"><use href="${icon}"/></svg></span><div><strong>${title}</strong><p>${desc}</p></div></div>`;
    }).join("");
    $("#gearOverlay .gear-rating span").textContent = key === "aster" ? "128 次租赁" : "本月热门";
    $("#bookBtn").textContent = "选择租期";
  }

  function openGear(key) {
    fillGear(key);
    openOverlay("gearOverlay");
  }

  /* ------------------------------------------------------------------
     Generic click delegation
  ------------------------------------------------------------------ */
  document.addEventListener("click", (event) => {
    const saveBtn = event.target.closest(".js-save, .js-gear-save");
    if (saveBtn) {
      event.preventDefault();
      event.stopPropagation();
      toggleSave(saveBtn);
      return;
    }

    const searchResult = event.target.closest("#searchResults [data-route], #searchResults [data-gear]");
    if (searchResult) {
      event.preventDefault();
      const routeKey = searchResult.dataset.route;
      const gearKey = searchResult.dataset.gear;
      closeOverlay("searchOverlay");
      setTimeout(() => {
        if (routeKey) openRoute(routeKey);
        if (gearKey) openGear(gearKey);
      }, 140);
      return;
    }

    const routeEl = event.target.closest("[data-route]");
    if (routeEl) {
      event.preventDefault();
      openRoute(routeEl.dataset.route || "yunqi");
      return;
    }

    const gearEl = event.target.closest("[data-gear]");
    if (gearEl) {
      event.preventDefault();
      openGear(gearEl.dataset.gear || "aster");
      return;
    }

    const toastEl = event.target.closest("[data-toast]");
    if (toastEl) {
      toast(toastEl.dataset.toast);
      return;
    }
  });

  /* ------------------------------------------------------------------
     Search
  ------------------------------------------------------------------ */
  $("#searchBtn").addEventListener("click", () => {
    openOverlay("searchOverlay");
    setTimeout(() => $("#searchInput").focus(), 260);
  });

  const searchResults = $$("#searchResults .search-result");
  const searchEmpty = $("#searchEmpty");
  $("#searchInput").addEventListener("input", (event) => {
    const query = event.target.value.trim().toLowerCase();
    let visible = 0;
    searchResults.forEach((result) => {
      const text = `${result.textContent} ${result.dataset.route || ""} ${result.dataset.gear || ""}`.toLowerCase();
      const match = !query || text.includes(query) || (query.includes("竹") && text.includes("竹")) || (query.includes("轮椅") && text.includes("轮"));
      result.style.display = match ? "" : "none";
      if (match) visible += 1;
    });
    searchEmpty.classList.toggle("show", visible === 0);
  });
  $$("#searchOverlay .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      $("#searchInput").value = chip.textContent.trim();
      $("#searchInput").dispatchEvent(new Event("input", { bubbles: true }));
    });
  });

  /* ------------------------------------------------------------------
     Notifications + filter
  ------------------------------------------------------------------ */
  $("#notifyBtn").addEventListener("click", () => openOverlay("notifyOverlay"));
  $("#notifyOverlay .sheet-primary").addEventListener("click", () => {
    $$("#notifyOverlay .notice-row").forEach((row) => row.classList.remove("is-unread"));
    $(".notify-dot").style.display = "none";
    toast("消息已全部标记为已读");
  });

  $("#filterBtn").addEventListener("click", () => openOverlay("filterOverlay"));
  $("#applyFilter").addEventListener("click", () => {
    closeOverlay("filterOverlay");
    toast("已按你的通行方式筛选 6 条路线");
  });

  /* ------------------------------------------------------------------
     Chips, choices, switches, checklist
  ------------------------------------------------------------------ */
  function bindSingleChoice(container, itemSelector) {
    if (!container) return;
    container.addEventListener("click", (event) => {
      const item = event.target.closest(itemSelector);
      if (!item || !container.contains(item)) return;
      $$(itemSelector, container).forEach((candidate) => candidate.classList.remove("is-on"));
      item.classList.add("is-on");
    });
  }
  bindSingleChoice($("#routeChips"), ".chip");
  bindSingleChoice($("#gearChips"), ".chip");
  $$("[data-single]").forEach((group) => {
    const selector = group.classList.contains("segmented") ? "button" : ".choice";
    bindSingleChoice(group, selector);
  });
  bindSingleChoice($("#fitOverlay .choice-grid"), ".fit-choice");
  bindSingleChoice($("#fitOverlay .goal-list"), ".goal-card");
  bindSingleChoice($("#dateRow"), ".date-chip");
  bindSingleChoice($("#durationRow"), ".choice");

  $$(".switch").forEach((sw) => {
    sw.addEventListener("click", () => {
      sw.classList.toggle("is-on");
      sw.setAttribute("aria-pressed", sw.classList.contains("is-on") ? "true" : "false");
    });
  });

  $$(".check-item").forEach((item) => {
    item.addEventListener("click", () => {
      item.classList.toggle("is-done");
      const total = $$(".check-item").length;
      const done = $$(".check-item.is-done").length;
      $("#checkCount").textContent = `${done} / ${total}`;
      if (done === total) toast("全部准备完成，周六山野见");
    });
  });

  /* ------------------------------------------------------------------
     Service map
  ------------------------------------------------------------------ */
  const serviceTabButtons = $$("#serviceTabs .service-tab");
  const servicePanels = $$("#servicePanels .service-panel");

  function setServiceTab(key, opts = {}) {
    const target = servicePanels.some((panel) => panel.dataset.panel === key) ? key : "vision";
    serviceTabButtons.forEach((tab) => {
      const on = tab.dataset.service === target;
      tab.classList.toggle("is-on", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
    });
    servicePanels.forEach((panel) => panel.classList.toggle("is-active", panel.dataset.panel === target));
    $("#servicesScroll")?.scrollTo({ top: 0, behavior: "auto" });
  }

  function openServices(key = "vision") {
    setServiceTab(key, { instant: true, scroll: false });
    openOverlay("servicesOverlay");
  }

  $("#servicesBtn").addEventListener("click", () => openServices("vision"));
  $("#profileServices").addEventListener("click", () => openServices("vision"));
  $("#serviceTabs").addEventListener("click", (event) => {
    const tab = event.target.closest(".service-tab");
    if (!tab) return;
    setServiceTab(tab.dataset.service);
  });
  $$("#servicesOverlay [data-service-action='fit']").forEach((button) => {
    button.addEventListener("click", () => {
      const condition = button.dataset.condition || "lower";
      closeOverlay("servicesOverlay");
      setTimeout(() => openFit(condition), 180);
    });
  });

  /* ------------------------------------------------------------------
     Fit flow
  ------------------------------------------------------------------ */
  const fitSteps = $$(".fit-step");
  const fitFooter = $("#fitFooter");
  function updateFit() {
    fitSteps.forEach((step) => step.classList.toggle("is-active", Number(step.dataset.step) === state.fitStep));
    const displayStep = Math.min(state.fitStep + 1, 3);
    $("#fitStepLabel").textContent = state.fitStep >= 3 ? "完成" : `${displayStep} / 3`;
    $("#fitProgress").style.width = `${state.fitStep >= 3 ? 100 : (state.fitStep + 1) * 27}%`;
    fitFooter.classList.toggle("hidden", state.fitStep >= 3);
    $("#fitNext").innerHTML = state.fitStep === 2
      ? `查看适配结果 <svg class="icon"><use href="#i-arrow-right"/></svg>`
      : `下一步 <svg class="icon"><use href="#i-arrow-right"/></svg>`;
    const scroll = $("#fitOverlay .fit-scroll");
    scroll?.scrollTo({ top: 0, behavior: "smooth" });
  }

  const fitConditionNames = {
    vision: "视障",
    hearing: "听障",
    upper: "上肢缺失",
    lower: "下肢缺失",
    care: "护理型"
  };

  function setFitCondition(key) {
    if (!fitConditionNames[key]) return;
    state.fitConditionKey = key;
    state.fitCondition = fitConditionNames[key];
    $$("#fitOverlay .fit-choice").forEach((choice) => {
      choice.classList.toggle("is-on", choice.dataset.fitKey === key);
    });
    syncFitMatch();
  }

  function openFit(conditionKey) {
    state.fitStep = 0;
    if (typeof conditionKey === "string") setFitCondition(conditionKey);
    else setFitCondition(state.fitConditionKey || "lower");
    updateFit();
    openOverlay("fitOverlay");
  }

  $$("#fitOverlay .fit-choice").forEach((choice) => {
    choice.addEventListener("click", () => setFitCondition(choice.dataset.fitKey));
  });
  $$("#fitOverlay .goal-card").forEach((card) => {
    card.addEventListener("click", () => {
      state.fitGoal = card.querySelector("strong")?.textContent || "";
      syncFitMatch();
    });
  });
  $("#fitNext").addEventListener("click", () => {
    if (state.fitStep < 3) {
      state.fitStep += 1;
      if (state.fitStep === 3) syncFitMatch();
      updateFit();
    }
  });
  $("#fitBtn").addEventListener("click", openFit);
  $("#refitBtn").addEventListener("click", openFit);
  $("#gdRefit").addEventListener("click", () => { closeOverlay("gearOverlay"); setTimeout(openFit, 180); });

  $("#resultRoute").addEventListener("click", () => {
    const routeKey = state.fitRoute || "yunqi";
    closeOverlay("fitOverlay");
    setTimeout(() => openRoute(routeKey), 160);
  });
  $("#resultBook").addEventListener("click", () => {
    const support = fitSupports[state.fitConditionKey] || fitSupports.lower;
    closeOverlay("fitOverlay");
    if (support.book === "gear") {
      setTimeout(() => openBooking(support.gear || "aster"), 160);
    } else {
      setTimeout(() => openServices(state.fitConditionKey || "vision"), 160);
    }
  });

  /* ------------------------------------------------------------------
     Booking
  ------------------------------------------------------------------ */
  function updateBooking() {
    const rent = state.booking.base * state.booking.days;
    const total = rent + 18;
    state.booking.total = total;
    $("#sumUnit").textContent = state.booking.base;
    $("#sumDays").textContent = state.booking.days;
    $("#sumRent").textContent = `¥${rent}`;
    $("#sumTotal").textContent = `¥${total}`;
    $("#bookPrice").textContent = `¥${total}`;
    const totalInline = $("#bookPrice");
    if (totalInline) totalInline.textContent = `¥${total}`;
  }

  function openBooking(gearKey) {
    const key = gears[gearKey] ? gearKey : "aster";
    const d = gears[key];
    state.booking.gear = key;
    state.booking.base = Number(d.price);
    $("#bookingTitle").textContent = `预约 ${d.name}`;
    $("#bookImg").src = d.img;
    $("#bookImg").alt = d.name;
    $("#bookImg").style.objectFit = d.photo ? "cover" : "contain";
    $("#bookImg").style.borderRadius = d.photo ? "8px" : "0";
    $("#bookName").textContent = d.label;
    $("#bookSub").textContent = d.bookingMeta;
    $("#bookUnit").textContent = `¥${d.price}/日`;
    updateBooking();
    openOverlay("bookingOverlay");
  }

  $("#bookBtn").addEventListener("click", () => openBooking($("#gearOverlay").dataset.currentGear || "aster"));
  $("#durationRow").addEventListener("click", (event) => {
    const chip = event.target.closest(".choice[data-days]");
    if (!chip) return;
    state.booking.days = Number(chip.dataset.days);
    updateBooking();
  });
  $$("#dateRow .date-chip").forEach((chip, index) => {
    chip.addEventListener("click", () => {
      const dates = ["11月7日 周六", "11月8日 周日", "11月14日 周六"];
      state.booking.date = dates[index] || dates[0];
    });
  });

  $("#confirmBooking").addEventListener("click", () => {
    const date = state.booking.date;
    const dateMeta = {
      "11月7日 周六": { day: "07", month: "NOV" },
      "11月8日 周日": { day: "08", month: "NOV" },
      "11月14日 周六": { day: "14", month: "NOV" }
    }[date] || { day: "07", month: "NOV" };
    closeOverlay("bookingOverlay");
    closeOverlay("gearOverlay");
    closeOverlay("routeOverlay");
    $("#tripMeta").textContent = `${date} · 08:30 起点集合`;
    $("#tripTitle").textContent = "云栖竹径 · 无障碍环线";
    const bookedGear = gears[state.booking.gear] || gears.aster;
    $("#tripGear").textContent = bookedGear.label;
    $("#successWhen").innerHTML = `${date} 08:30 · 云栖竹径北门<br>${bookedGear.label} 会在 07:50 送达并完成调试。`;
    const tripDate = $("#tripCard .trip-date");
    tripDate.querySelector("strong").textContent = dateMeta.day;
    tripDate.querySelector("span").textContent = dateMeta.month;
    const rentRanges = {
      "11月7日 周六": "11/07 - 11/08 · 2 天",
      "11月8日 周日": "11/08 - 11/09 · 2 天",
      "11月14日 周六": "11/14 - 11/15 · 2 天"
    };
    $("#checkRentDate").textContent = rentRanges[date] || "11/07 - 11/08 · 2 天";
    $("#tripCard").classList.remove("just-booked");
    void $("#tripCard").offsetWidth;
    $("#tripCard").classList.add("just-booked");
    setTimeout(() => openOverlay("successOverlay"), 160);
  });
  updateBooking();

  $("#successTrip").addEventListener("click", () => {
    closeOverlay("successOverlay");
    setPage(3, { scrollTop: true });
    toast("行程已更新 · 周六 08:30 见");
  });

  /* ------------------------------------------------------------------
     Route / gear actions
  ------------------------------------------------------------------ */
  $("#startNav").addEventListener("click", () => {
    openOverlay("navOverlay");
  });
  $("#gdShare").addEventListener("click", () => toast("装备链接已复制，可分享给同行者"));
  $("#rdShare").addEventListener("click", () => toast("路线链接已复制，紧急联系人也能看到"));
  $("#gearHelp").addEventListener("click", () => toast("所有装备均含消毒、满电交付与山野维保"));
  $("#tripCalendar").addEventListener("click", () => toast("11月7日 · 周六 · 云栖竹径"));
  $("#manageContacts").addEventListener("click", () => toast("紧急联系人：妈妈、陈默、五云山救援站"));
  $("#profileSettings").addEventListener("click", () => toast("设置已打开 · 大字与高对比已同步"));
  $("#mapExpand").addEventListener("click", () => toast("地图已放大 · 拖动查看换电点与撤退线"));
  $("#voiceBtn").addEventListener("click", (event) => {
    event.currentTarget.classList.toggle("is-on");
    toast("语音播报已开启 · 前方 120 米右转");
  });

  /* ------------------------------------------------------------------
     Navigation + SOS hold
  ------------------------------------------------------------------ */
  $("#endNav").addEventListener("click", () => openModal("endOverlay"));
  $("#confirmEnd").addEventListener("click", () => {
    closeModal("endOverlay");
    closeOverlay("navOverlay");
    setPage(3, { scrollTop: true });
    toast("导航已结束 · 4.4 km 轨迹已保存");
  });

  const sosBtn = $("#sosBtn");
  const sosRing = sosBtn.querySelector(".sos-ring");
  let sosStart = 0;
  let sosRAF = 0;
  let sosHolding = false;
  let sosDone = false;

  function resetSos() {
    sosHolding = false;
    cancelAnimationFrame(sosRAF);
    sosRing.style.background = "conic-gradient(#FF8F80 0deg, rgba(255,143,128,.1) 0deg)";
  }
  function sosTick(now) {
    if (!sosHolding) return;
    const progress = Math.min(1, (now - sosStart) / 1500);
    sosRing.style.background = `conic-gradient(#FF8F80 ${progress * 360}deg, rgba(255,143,128,.1) ${progress * 360}deg)`;
    if (progress >= 1) {
      sosHolding = false;
      sosDone = true;
      openModal("sosOverlay");
      return;
    }
    sosRAF = requestAnimationFrame(sosTick);
  }
  sosBtn.addEventListener("pointerdown", (event) => {
    if (sosDone) return;
    event.preventDefault();
    sosBtn.setPointerCapture?.(event.pointerId);
    sosHolding = true;
    sosStart = performance.now();
    sosRAF = requestAnimationFrame(sosTick);
  });
  sosBtn.addEventListener("pointerup", () => {
    if (sosHolding) {
      resetSos();
      toast("长按 1.5 秒，发起紧急求助");
    }
  });
  sosBtn.addEventListener("pointercancel", resetSos);
  sosBtn.addEventListener("pointerleave", () => { if (sosHolding) resetSos(); });
  sosBtn.addEventListener("click", () => {
    if (sosDone) openModal("sosOverlay");
  });

  $("#sendSos").addEventListener("click", () => {
    closeModal("sosOverlay");
    toast("求助已发送 · 3 位联系人已收到你的位置", "sos");
    sosDone = true;
    sosBtn.classList.add("is-sent");
    sosBtn.querySelector(".sos-core").textContent = "已发";
  });

  /* ------------------------------------------------------------------
     Misc
  ------------------------------------------------------------------ */
  $$("#notifyOverlay .notice-row").forEach((row) => {
    row.addEventListener("click", () => {
      row.classList.remove("is-unread");
      toast("消息已读");
    });
  });
  $(".stage-brand").addEventListener("click", (event) => {
    event.preventDefault();
    closeAllOverlays();
    setPage(0, { scrollTop: true });
  });
  $$(".side-phone, .side-device").forEach((el) => el.setAttribute("aria-hidden", "true"));

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const target = event.target.closest("[role='button'][data-route], [role='button'][data-gear], [role='button'][data-goto]");
    if (!target) return;
    event.preventDefault();
    target.click();
  });

  // Animate the nav route dash and battery gently when navigation opens
  $("#navOverlay").addEventListener("transitionend", (event) => {
    if (event.target.id === "navOverlay" && $("#navOverlay").classList.contains("open")) {
      const path = $("#navRoutePath");
      if (path) path.style.animation = "none";
    }
  });

  // Set initial page and expose a tiny debug API for QA
  syncFitMatch();
  setPage(0, { instant: true });
  window.PALA = {
    openRoute,
    openGear,
    openFit,
    openOverlay,
    closeOverlay,
    setPage,
    toast
  };
})();
