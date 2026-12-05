/* Demo interactivo v3 · Cap. 01 · págs. 14-17 y 26-31
   Narración: ElevenLabs (voz David, eleven_v4). Sin dependencias.
   - Modo AUTO (como un video) y modo manual (tocar y explorar).
   - El médico se coloca junto a cada recuadro y lo "toca" mientras se explica.
   - Los recuadros con «i» abren una tarjeta de más información.
   - Si se toca algo durante el modo AUTO, aparece un aviso (manual / automático) y,
     si se elige automático, la lección continúa justo donde se quedó. */
(() => {
  const CLIPS = {
    s1_intro: "¿Por qué aprender sobre tu enfermedad puede mejorar tu vida? ¡Vamos a descubrirlo juntos!",
    s1_ctx: "Vivir en hemodiálisis es como aprender un idioma nuevo. Potasio, fósforo, ultrafiltración, peso seco… palabras raras que nadie tiene tiempo de explicarte con calma. Este libro es justo eso: la conversación tranquila que no cabe en la consulta.",
    s2_intro: "¡La ciencia lo dice claro!",
    s2_a: "Las personas que entienden su enfermedad renal van menos veces al hospital.",
    s2_b: "Y además, sufren menos infartos, ¡y viven más tiempo!",
    s2_c: "No es una frase de aliento. Son los resultados de estudios con más de 33.000 pacientes.",
    s2_ctx: "Y no es magia, es acompañamiento. En Taiwán, un programa nacional enseñaba cómo cuidar la dieta, cómo no perder la continuidad del cuidado, cómo seguir las indicaciones y cómo cuidarse uno mismo en casa. Y el beneficio ayudó a todos, sin importar en qué etapa estaba la enfermedad.",
    s3_intro: "Seamos honestos. Casi todos, en algún momento, hemos pensado lo mismo. ¿De verdad cambia algo que yo entienda mi enfermedad? ¿O basta con seguir lo que me dicen, sin preguntar tanto el porqué? Cuéntame: ¿tú qué piensas?",
    s3_r1: "Buena intuición. Es una duda razonable, y tiene una respuesta con respaldo sólido. Sigue conmigo para verla.",
    s3_r2: "Es una duda muy razonable, y casi todos la hemos tenido. Pero la respuesta tiene un respaldo sólido, y te la voy a mostrar con números.",
    s3_r3: "Y está bien dudar. Es una duda razonable, y tiene una respuesta con respaldo sólido. Veámosla juntos.",
    s3_ctx: "Piénsalo así: es como llevar el carro al mecánico cuando escuchas un ruidito, en vez de esperar a quedarte varado en la carretera. Entender tu enfermedad es tomar los problemas a tiempo, antes de que se conviertan en una emergencia.",
    s4_intro: "Tres investigaciones, publicadas en revistas médicas de primer nivel.",
    s4_estudios: "Más de 33.000 personas con enfermedad renal, a quienes les hicieron seguimiento por diez años. Y quienes reciben educación ordenada sobre su enfermedad, obtienen resultados medibles.",
    s4_r1: "Uno. Van menos veces al hospital.",
    s4_r2: "Dos. Retrasan el inicio de la diálisis, cuando todavía es posible.",
    s4_r3: "Y tres. ¡Viven más! Veamos los tres, con números.",
    s4_ctx: "Un adelanto, con números. En Taiwán, a diez años: llegaron a hemodiálisis el 46 % de quienes recibieron educación, contra el 68 % de quienes no. Hospitalización: 35 % contra 56 %. Y fallecieron el 18 % contra el 27 %. ¡Enseñar sí cambia el curso de la enfermedad!",

    p26_intro: "¿Y cuánto ayuda, de verdad, la educación? ¡Miremos los números! Cada barra mide el tamaño del efecto: mientras más larga, más ayuda.",
    p26_b1: "Calidad de vida: 1.17. ¡La barra más larga de todas!",
    p26_b2: "Conocimiento de la enfermedad: 0.65.",
    p26_b3: "Tomar correctamente los medicamentos: ¡también 0.65!",
    p26_b4: "Seguir la dieta: 0.50.",
    p26_b5: "Menor aumento de peso entre sesiones: 0.57.",
    p26_b6: "Y disminución del fósforo en sangre: 0.32.",
    p26_outro: "¡En todas, aprender suma! Y donde más se nota, es en tu calidad de vida.",
    p26_info: "Un dato para entender estas barras: la g de Hedges mide qué tan grande es la diferencia que produce la educación. Cerca de 0.2 es un efecto pequeño, 0.5 es mediano, y desde 0.8, grande. ¡Y la calidad de vida pasa de 1!",

    p27_intro: "Aquí está lo bonito: una mejora lleva a la otra. ¡Mira la cadena!",
    p27_s1: "Uno. Los pacientes que aprenden más.",
    p27_s2: "Dos. Toman mejor sus medicamentos.",
    p27_s3: "Tres. Ganan menos peso entre sesiones.",
    p27_s4: "Y cuatro. ¡Disminuye el riesgo de problemas del corazón!",
    p27_outro: "¡Aprender enciende una cadena real de mejoras! No es un beneficio aislado.",
    p27_info: "Y esto no se queda en teoría. En Australia, la atención integrada se asoció con un 50 % menos de hospitalizaciones por eventos graves del corazón.",

    p28_intro: "¿Y por qué funciona? No es magia ni casualidad. Todo está en aprender sobre tu enfermedad, para vivir más y mejor.",
    p28_s1: "Uno. Entiendes qué comer y qué evitar. No se trata de memorizar una lista aburrida. Entender por qué importan el potasio, el fósforo y el sodio, cambia de verdad lo que decides poner en tu plato en casa.",
    p28_s2: "Dos. Tomas tus medicamentos como corresponde. Cuando sabes para qué sirve cada pastilla, es mucho más probable que la tomes bien. ¡El saber empuja al hacer!",
    p28_info: "Potasio, fósforo y sodio: los veremos uno por uno en los próximos capítulos, con calma y con ejemplos de tu día a día.",

    p29_intro: "¡Y la cadena sigue!",
    p29_s3: "Tres. Controlas mejor el líquido. Manejar mejor tus pastillas y saber más de nutrición se asocian con ganar menos peso entre una sesión y otra.",
    p29_s4: "Cuatro. Tienes menos complicaciones. Cuando el fósforo, el peso y la presión están controlados, se asocian hasta con un 50 % menos de infartos y hospitalizaciones del corazón.",
    p29_s5: "Y cinco. ¡Vives más y mejor! El resultado final, según los tres estudios: tienes menos probabilidad de morir, y mejor calidad de vida.",
    p29_info3: "El peso seco y el manejo de los líquidos tienen un capítulo propio más adelante. Ahí vas a ver, paso a paso, cómo cuidarlos.",
    p29_info5: "En el estudio de Australia, murieron 5.6 personas por cada 100 al año entre quienes recibieron educación, contra 12.7 entre quienes no. ¡Más de la mitad menos!",

    p30_intro: "Lo que necesitas recordar.",
    p30_p1: "Uno. No es opinión, es evidencia. Más de 33.000 pacientes seguidos hasta diez años muestran que educarse baja la mortalidad entre 22 % y 60 %.",
    p30_p2: "Dos. El fósforo alto, el control de líquidos y las pastillas para el fósforo son las áreas donde aprender rinde el mayor beneficio medido.",
    p30_p3: "Tres. Los pacientes educados también se hospitalizan, pero con mejor pronóstico: internamientos más cortos, menos eventos graves y mucha menos mortalidad.",
    p30_p4: "Y cuatro. Aprender no reemplaza tu diálisis ni tus pastillas: las acompaña. ¡Y la diferencia es real y medible!",
    p30_info3: "Una aclaración importante: los pacientes educados se hospitalizan, sí, porque están mejor controlados y los problemas se detectan a tiempo. Y las estancias son más cortas: en promedio, dos días, frente a cuatro.",

    p31_intro: "Para cerrar el capítulo, tres ideas que quiero que te lleves.",
    p31_m1: "Muy importante. El conocimiento no es un lujo opcional en tu tratamiento: la evidencia muestra que reduce tu mortalidad entre 22 % y 60 %.",
    p31_m2: "Evita tomar decisiones sobre tu dieta o tu tratamiento sin consultarlas antes con tu equipo de nefrología.",
    p31_m3: "¡Tú puedes! Puedes preguntar todo lo que necesites en tus consultas. Cada pregunta que haces mejora tu propio pronóstico. Aquí no hay preguntas tontas.",
    p31_info: "Las metas exactas, como cuánto potasio o cuánto líquido te corresponde, las decide tu médico según tu caso. Aquí aprendes el porqué, para que esas conversaciones sean más fáciles.",
    p31_end: "¡Y así terminamos el primer capítulo! Aprender no reemplaza tu diálisis ni tus pastillas: las acompaña. En el siguiente: la uremia, y por qué se acumulan toxinas en tu sangre."
  };

  /* Guion de cada escena: [clip, selector del recuadro, esInfo]. La escena 3 (pregunta) es especial. */
  const FLOW = {
    0: [["s1_intro", ".big"], ["s1_ctx", ".ctx", 1]],
    1: [["s2_intro", ".title"], ["s2_a", "[data-clip=s2_a]"], ["s2_b", "[data-clip=s2_b]"], ["s2_c", "[data-clip=s2_c]"], ["s2_ctx", ".ctx", 1]],
    2: [["s3_intro", "#qcard"]],
    3: [["s4_intro", ".title"], ["s4_estudios", "#strip"], ["s4_r1", "[data-clip=s4_r1]"], ["s4_r2", "[data-clip=s4_r2]"], ["s4_r3", "[data-clip=s4_r3]"], ["s4_ctx", ".ctx", 1]],
    4: [["p26_intro", ".title"], ["p26_b1", "[data-clip=p26_b1]"], ["p26_b2", "[data-clip=p26_b2]"], ["p26_b3", "[data-clip=p26_b3]"], ["p26_b4", "[data-clip=p26_b4]"], ["p26_b5", "[data-clip=p26_b5]"], ["p26_b6", "[data-clip=p26_b6]"], ["p26_outro", "#bars"]],
    5: [["p27_intro", ".title"], ["p27_s1", "[data-clip=p27_s1]"], ["p27_s2", "[data-clip=p27_s2]"], ["p27_s3", "[data-clip=p27_s3]"], ["p27_s4", "[data-clip=p27_s4]"], ["p27_outro", "[data-clip=p27_outro]"]],
    6: [["p28_intro", ".title"], ["p28_s1", "[data-clip=p28_s1]"], ["p28_s2", "[data-clip=p28_s2]"]],
    7: [["p29_intro", ".title"], ["p29_s3", "[data-clip=p29_s3]"], ["p29_s4", "[data-clip=p29_s4]"], ["p29_s5", "[data-clip=p29_s5]"]],
    8: [["p30_intro", ".title"], ["p30_p1", "[data-clip=p30_p1]"], ["p30_p2", "[data-clip=p30_p2]"], ["p30_p3", "[data-clip=p30_p3]"], ["p30_p4", "[data-clip=p30_p4]"]],
    9: [["p31_intro", ".title"], ["p31_m1", "[data-clip=p31_m1]"], ["p31_m2", "[data-clip=p31_m2]"], ["p31_m3", "[data-clip=p31_m3]"]]
  };
  // Qué hay que escuchar para considerar «completa» una escena en modo manual
  const NEEDS = {};
  Object.keys(FLOW).forEach(k => { NEEDS[k] = FLOW[k].filter((x, j) => j > 0 && !x[2]).map(x => x[0]); });
  NEEDS[2] = ["answered"];
  const FAKE_MS_PER_CHAR = 62;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const stage = $("#stage"), cam = $("#cam"), player = $("#player"), mascot = $("#mascot");
  const capText = $("#capText"), scenes = $$(".scene"), dotsBox = $("#dots");
  const btnPrev = $("#btnPrev"), btnNext = $("#btnNext"), btnAuto = $("#btnAuto");
  const infoCard = $("#infoCard"), infoDim = $("#infoDim"), infoTxt = $("#infoTxt");
  const sc = (i, sel) => $(sel, scenes[i]);
  const TOTAL = scenes.length;

  let cur = -1, mode = "manual", muted = false, paused = false, held = false, runId = 0;
  let sp = null, lastClip = null, lastEl = null, lastInfo = false, waiting = null, pendingAnswer = 0, camTimer = 0, walkT = 0, pendingAct = null;
  const seen = new Set();
  const camS = { z: 1, tx: 0, ty: 0 };

  /* ---------- escala 16:9 ---------- */
  function fit() { stage.style.transform = `translate(-50%,-50%) scale(${Math.min(innerWidth / 1440, innerHeight / 810)})`; }
  addEventListener("resize", fit); fit();

  /* ---------- fondo con formas flotantes ---------- */
  (function bg() {
    const box = $("#bg"), r = (a, b) => a + Math.random() * (b - a);
    for (let i = 0; i < 14; i++) {
      const e = document.createElement("div");
      const kind = i % 3 === 0 ? "plus" : i % 3 === 1 ? "ring" : "";
      e.className = "blob " + kind;
      const s = kind === "plus" ? r(26, 54) : r(40, 150);
      Object.assign(e.style, { left: r(0, 1440) + "px", top: r(0, 810) + "px", width: s + "px", height: s + "px", fontSize: s + "px" });
      e.style.setProperty("--d", r(9, 20) + "s");
      e.style.animationDelay = -r(0, 10) + "s";
      if (kind === "plus") e.textContent = "+";
      box.appendChild(e);
    }
  })();

  /* orden de entrada escalonado de los recuadros */
  $$(".stack,.bars,.answers").forEach(c => [...c.children].forEach((e, k) => e.style.setProperty("--k", k)));

  /* marca «i» (más información) en los recuadros que la tienen */
  $$("[data-info]").forEach(b => {
    const i = document.createElement("span");
    i.className = "ib"; i.textContent = "i"; i.tabIndex = 0;
    i.setAttribute("role", "button"); i.setAttribute("aria-label", "Más información");
    const act = guard(e => { e.stopPropagation(); manual(); speak(b.dataset.info, { el: b, info: true }); });
    i.addEventListener("click", e => { e.stopPropagation(); act(e); });
    i.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); act(e); } });
    b.appendChild(i);
  });

  /* ---------- puntos de progreso ---------- */
  scenes.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Escena " + (i + 1));
    b.addEventListener("click", guard(() => { if (cur >= 0) { manual(); go(i); } }));
    dotsBox.appendChild(b);
  });

  /* ---------- geometría (ignora transformaciones de cámara) ---------- */
  function lrect(el) {
    let x = 0, y = 0, n = el;
    while (n && n !== stage) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  }

  /* ---------- cámara ---------- */
  const ORG = { x: 830, y: 381 };
  function camMap(x, y) { return { x: ORG.x + (x - ORG.x) * camS.z + camS.tx, y: ORG.y + (y - ORG.y) * camS.z + camS.ty }; }
  function camFocus(el, zoom = 1.05) {
    clearTimeout(camTimer);
    const r = lrect(el), ex = r.x + r.w / 2, ey = r.y + r.h / 2, k = (zoom - 1) * 0.7;
    Object.assign(camS, { z: zoom, tx: -(ex - ORG.x) * k, ty: -(ey - ORG.y) * k });
    cam.style.transformOrigin = `${ORG.x}px ${ORG.y}px`;
    cam.style.transform = `translate(${camS.tx}px,${camS.ty}px) scale(${zoom})`;
  }
  function camReset() { Object.assign(camS, { z: 1, tx: 0, ty: 0 }); cam.style.transform = "translate(0,0) scale(1)"; }
  function camSoonReset() { clearTimeout(camTimer); camTimer = setTimeout(() => { if (!sp) { camReset(); unpoint(); } }, 700); }

  /* ---------- muñequito ---------- */
  const SH = { x: 143 * 0.96, y: 128 * 0.957 };      // hombro derecho dentro del muñequito
  function setMood(m) {
    ["wave-hand", "think", "cheer"].forEach(c => mascot.classList.remove(c));
    if (m) { mascot.classList.add(m); mascot.classList.remove("pointing"); }
  }
  function walk() {
    mascot.classList.add("walking"); clearTimeout(walkT);
    walkT = setTimeout(() => mascot.classList.remove("walking"), 950);
  }
  // Se coloca justo a la izquierda del recuadro y estira el brazo hasta tocar su borde.
  function mascotTouch(el) {
    const r = lrect(el), p = camMap(r.x, r.y + r.h / 2);
    const tx = p.x + 2, ty = p.y;
    let left = tx - 72 - SH.x, top = ty - 8 - SH.y;
    left = Math.max(0, left); top = Math.max(64, Math.min(540, top));
    const sx = left + SH.x, sy = top + SH.y, dx = tx - sx, dy = ty - sy, len = Math.hypot(dx, dy) || 1;
    let a = Math.atan2(-dx / len, dy / len) * 180 / Math.PI;
    a = Math.max(-165, Math.min(-12, a));
    setMood(null); walk();
    mascot.style.setProperty("--mx", left + "px");
    mascot.style.setProperty("--my", top + "px");
    mascot.style.setProperty("--ar", a + "deg");
    mascot.classList.add("pointing");
  }
  function unpoint() {
    mascot.classList.remove("pointing"); walk();
    mascot.style.setProperty("--mx", "60px"); mascot.style.setProperty("--my", "372px");
  }

  /* ---------- tarjeta de más información ---------- */
  function showInfo(text) { infoTxt.textContent = text; infoCard.classList.add("show"); infoDim.classList.add("show"); }
  function hideInfo() { infoCard.classList.remove("show"); infoDim.classList.remove("show"); }

  /* ---------- subtítulos por frases, palabra resaltada ---------- */
  function prep(text) {
    const words = text.replace(/\s+/g, " ").trim().split(" ");
    const chunks = []; let c = [];
    words.forEach((w, i) => {
      c.push(i);
      const end = /[.?!…:]$/.test(w), soft = /[,;]$/.test(w);
      if (end || (soft && c.length >= 4) || c.length >= 7) { chunks.push(c); c = []; }
    });
    if (c.length) chunks.push(c);
    const cum = []; let t = 0;
    words.forEach(w => { t += w.length + 1 + (/[.?!…]$/.test(w) ? 4 : /[,;:]$/.test(w) ? 2 : 0); cum.push(t); });
    return { words, chunks, cum, total: t, chunkIdx: -1 };
  }
  function drawCaption(s, f) {
    let idx = s.cum.findIndex(v => v > f * s.total);
    if (idx < 0) idx = s.words.length - 1;
    const ci = s.chunks.findIndex(c => c.includes(idx));
    if (ci !== s.chunkIdx) {
      s.chunkIdx = ci;
      capText.className = "";
      capText.innerHTML = s.chunks[ci].map(i => `<span class="w" data-i="${i}">${s.words[i]}</span>`).join(" ");
    }
    $$(".w", capText).forEach(w => {
      const i = +w.dataset.i;
      w.classList.toggle("on", i === idx);
      w.classList.toggle("past", i < idx);
    });
  }

  /* ---------- voz ---------- */
  function cleanup(s) {
    if (s.el) s.el.classList.remove("speaking");
    mascot.classList.remove("talk");
    $$(".strip .s").forEach(x => x.classList.remove("hl"));
    if (s.info) hideInfo();
  }
  function abortSpeech() {
    if (!sp) return;
    const s = sp; sp = null;
    cancelAnimationFrame(s.raf); player.pause(); cleanup(s); s.resolve(false);
  }
  const frozen = () => paused || held;
  function speak(id, opts = {}) {
    abortSpeech();
    return new Promise(resolve => {
      const el = opts.el || null, text = CLIPS[id];
      const s = Object.assign({ id, el, info: !!opts.info, resolve, text, fake: 0, last: performance.now(), est: text.length * FAKE_MS_PER_CHAR, useFake: muted }, prep(text));
      sp = s; lastClip = id; lastEl = el; lastInfo = s.info;
      if (el) {
        el.classList.add("speaking");
        if (opts.focus !== false) { camFocus(el); if (!el.hasAttribute("data-nopoint")) mascotTouch(el); }
      }
      if (s.info) showInfo(text);
      mascot.classList.add("talk");
      drawCaption(s, 0);
      if (!muted) {
        player.src = `audio/${id}.mp3`;
        if (!frozen()) { const p = player.play(); if (p) p.catch(() => { s.useFake = true; }); }   // sin permiso de audio: sigue con subtítulos
      }
      tick(s);
    });
  }
  function frac(s) {
    if (s.useFake) return Math.min(1, s.fake / s.est);
    return player.duration ? player.currentTime / player.duration : 0;
  }
  function tick(s) {
    if (sp !== s) return;
    const now = performance.now();
    if (!frozen() && s.useFake) s.fake += now - s.last;
    s.last = now;
    const f = frac(s);
    drawCaption(s, f);
    if (s.id === "s4_estudios") {
      const k = f < 0.36 ? 0 : f < 0.64 ? 1 : 2;
      $$(".strip .s").forEach((x, i) => x.classList.toggle("hl", i === k));
    }
    if (s.useFake && f >= 1) { done(s); return; }
    s.raf = requestAnimationFrame(() => tick(s));
  }
  function done(s) {
    if (sp !== s) return;
    sp = null; cancelAnimationFrame(s.raf); cleanup(s);
    if (s.el && !s.info) s.el.classList.add("done");
    seen.add(s.id); refresh(); camSoonReset();
    s.resolve(true);
  }
  player.addEventListener("ended", () => { if (sp && !sp.useFake) done(sp); });

  /* pausa «en seco» mientras se muestra el aviso de modo */
  function setHold(v) {
    held = v; stage.classList.toggle("paused", frozen());
    if (v) player.pause(); else if (sp && !sp.useFake && !paused) player.play().catch(() => {});
  }

  /* ---------- navegación / estado ---------- */
  const complete = i => !NEEDS[i] || NEEDS[i].every(k => seen.has(k));
  function refresh() {
    $$("#dots button").forEach((b, i) => {
      b.classList.toggle("on", i === cur);
      b.classList.toggle("done", i !== cur && i < cur);
    });
    btnPrev.disabled = cur <= 0;
    btnNext.textContent = cur === TOTAL - 1 ? "Finalizar ✓" : "Siguiente →";
    btnNext.classList.toggle("pulse", mode === "manual" && cur > 0 && complete(cur));
    if (cur === 2 && !waiting) $("#hint2").style.visibility = (mode === "auto" || complete(2)) ? "hidden" : "visible";
    btnAuto.classList.toggle("on", mode === "auto");
    btnAuto.textContent = mode === "auto" ? "■ AUTO" : "▶ AUTO";
    $$("[data-info]").forEach(b => $(".ib", b).classList.toggle("done", seen.has(b.dataset.info)));
  }
  function manual() {      // el usuario toma el control
    if (mode === "auto") { mode = "manual"; runId++; if (waiting) { const w = waiting; waiting = null; w(0); } refresh(); }
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));

  function go(i) {
    runId++; abortSpeech();
    if (waiting) { const w = waiting; waiting = null; w(0); }
    if (i >= TOTAL) { showEnd(); return; }
    if (i < 0) return;
    cur = i;
    scenes.forEach((s, k) => { s.classList.toggle("active", k === i); s.classList.toggle("past", k < i); });
    camReset(); unpoint();
    setMood(i === 0 ? "wave-hand" : null);
    refresh();
    if (mode === "auto") runAuto(i, runId);
    else { const [id, sel] = FLOW[i][0]; speak(id, { el: sc(i, sel) }); }
  }

  /* ---------- director del modo automático ---------- */
  async function runAuto(i, my) {
    const ok = () => my === runId && mode === "auto";
    const say = async (id, el, info) => ok() && (await speak(id, { el, info })) && ok();
    let good = true;
    if (i === 2) {
      good = await say("s3_intro", $("#qcard"));
      if (good) {
        const box = $("#answers");
        setMood("think"); camFocus(box, 1.04); mascotTouch(box); setMood("think"); box.classList.add("speaking");   // resalta las opciones y las toca
        const n = await waitAnswer(15000, my);
        box.classList.remove("speaking");
        if (!ok()) return;
        setMood(null);
        if (n) { setMood("cheer"); good = await say("s3_r" + n, $("#reply")); setMood(null); }
        good = good && ok() && await say("s3_ctx", sc(2, ".ctx"), true);
      }
    } else {
      setMood(null);
      for (const [id, sel, info] of FLOW[i]) {
        good = await say(id, sc(i, sel), !!info);
        if (!good) break;
      }
    }
    if (!good || !ok()) return;
    await wait(450);
    if (ok()) go(i + 1);
  }
  function waitAnswer(ms, my) {
    return new Promise(res => {
      if (pendingAnswer) { const n = pendingAnswer; pendingAnswer = 0; res(n); return; }
      waiting = res;
      const hint = $("#hint2"); hint.style.visibility = "visible";
      let left = Math.round(ms / 1000);
      const iv = setInterval(() => {
        if (frozen()) return;
        left--;
        hint.textContent = `🗳️ Cuéntame: ¿tú qué piensas? · sigo en ${left} s`;
        if (left <= 0 || waiting !== res || my !== runId) { clearInterval(iv); hint.textContent = "🗳️ Cuéntame: ¿tú qué piensas?"; if (waiting === res) { waiting = null; res(0); } }
      }, 1000);
    });
  }

  /* ---------- aviso: ¿manual o automático? ---------- */
  function guard(fn) {        // si se toca algo en modo AUTO, primero se pregunta (sin decir nada en voz alta)
    return (...a) => { if (mode === "auto") askMode(() => fn(...a)); else fn(...a); };
  }
  function askMode(act) {
    if (!$("#askMode").classList.contains("hidden")) return;
    pendingAct = act; setHold(true);
    $("#askMode").classList.remove("hidden");
    $("#btnKeepAuto").focus({ preventScroll: true });
  }
  function closeAsk() { $("#askMode").classList.add("hidden"); }
  $("#btnKeepAuto").addEventListener("click", () => { closeAsk(); pendingAct = null; setHold(false); });   // continúa justo donde se quedó
  $("#btnGoManual").addEventListener("click", () => {
    closeAsk(); setHold(false); manual();
    const a = pendingAct; pendingAct = null; if (a) a();
  });

  /* ---------- pantalla final ---------- */
  function confetti() {
    const cols = ["#3f7fd6", "#5aa13a", "#ffd60a", "#e76f51", "#9cc0f2"];
    for (let i = 0; i < 46; i++) {
      const c = document.createElement("i");
      c.className = "confetti";
      Object.assign(c.style, { left: Math.random() * 1440 + "px", background: cols[i % cols.length] });
      c.style.setProperty("--x", (Math.random() * 200 - 100) + "px");
      c.style.setProperty("--t", (2.4 + Math.random() * 2) + "s");
      c.style.animationDelay = Math.random() * 0.8 + "s";
      stage.appendChild(c);
      setTimeout(() => c.remove(), 5200);
    }
  }
  function showEnd() {
    abortSpeech(); runId++;
    $("#end").classList.remove("hidden"); stage.classList.add("ending");
    camReset(); unpoint(); confetti();
    speak("p31_end", { focus: false });
  }
  function hideEnd() { $("#end").classList.add("hidden"); stage.classList.remove("ending"); abortSpeech(); setMood(null); unpoint(); }
  $("#endMascot").appendChild($("svg", mascot).cloneNode(true));

  /* ---------- eventos ---------- */
  $$(".tap").forEach(el => el.addEventListener("click", guard(() => { manual(); speak(el.dataset.clip, { el, info: el.classList.contains("ctx") }); })));
  infoDim.addEventListener("click", guard(() => { manual(); abortSpeech(); }));

  $$(".ans").forEach(el => el.addEventListener("click", () => {
    const n = +el.dataset.n;
    $$(".ans").forEach(a => a.classList.toggle("sel", a === el));
    $("#answers").classList.add("chosen");
    $("#reply").classList.add("show");
    seen.add("answered");
    if (mode === "auto") {
      if (waiting) { const w = waiting; waiting = null; w(n); } else pendingAnswer = n;
    } else {
      setMood("cheer"); setTimeout(() => setMood(null), 1800);
      speak("s3_r" + n, { el: $("#reply") });
    }
    refresh();
  }));

  $$("[data-go]").forEach(b => b.addEventListener("click", guard(() => { manual(); go(+b.dataset.go); })));
  btnPrev.addEventListener("click", guard(() => { manual(); go(cur - 1); }));
  btnNext.addEventListener("click", guard(() => { manual(); go(cur + 1); }));
  btnAuto.addEventListener("click", () => {
    if (mode === "auto") { manual(); abortSpeech(); }
    else { mode = "auto"; go(cur < 0 ? 0 : cur); }
  });
  $("#btnReplay").addEventListener("click", () => { if (lastClip) { manual(); speak(lastClip, { el: lastEl, info: lastInfo }); } });
  $("#btnMute").addEventListener("click", () => {
    muted = !muted;
    $("#btnMute").style.opacity = muted ? .45 : 1;
    if (muted) { player.pause(); if (sp && !sp.useFake) { sp.est = sp.text.length * FAKE_MS_PER_CHAR; sp.fake = frac(sp) * sp.est; sp.useFake = true; } }
  });
  $("#btnPause").addEventListener("click", () => {
    paused = !paused; stage.classList.toggle("paused", frozen());
    $("#icoPause").innerHTML = paused ? '<path d="M8 5v14l11-7z"/>' : '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>';
    if (paused) player.pause(); else if (sp && !sp.useFake && !held) player.play().catch(() => {});
  });

  function start(m) { mode = m; $("#start").classList.add("hidden"); go(0); }
  $("#btnStartAuto").addEventListener("click", () => start("auto"));
  $("#btnStartManual").addEventListener("click", () => start("manual"));
  $("#btnBack").addEventListener("click", () => { hideEnd(); manual(); });
  $("#btnRestart").addEventListener("click", () => {
    hideEnd(); seen.clear(); pendingAnswer = 0;
    $$(".done,.sel,.speaking").forEach(e => e.classList.remove("done", "sel", "speaking"));
    $("#answers").classList.remove("chosen"); $("#reply").classList.remove("show");
    go(0);
  });

  addEventListener("keydown", e => {
    if (cur < 0 || !$("#end").classList.contains("hidden") || !$("#askMode").classList.contains("hidden")) return;
    if (e.key === "ArrowRight") { manual(); go(cur + 1); }
    if (e.key === "ArrowLeft") { manual(); go(cur - 1); }
    if (e.key === " " && e.target === document.body) { e.preventDefault(); $("#btnPause").click(); }
  });

  refresh();
  window.__demo = { get mode() { return mode; }, get cur() { return cur; }, get held() { return held; }, player, go: i => go(i) };   // ayuda para pruebas
})();
