(() => {
  "use strict";

  const unitNames = [
    "Science Practices & Research Methods", "Biological Bases of Behavior",
    "Cognition", "Development and Learning", "Social Psychology and Personality",
    "Mental and Physical Health",
  ];
  const topicNames = {
    "1.1": "Heredity and Environment", "1.2": "Nervous System", "1.3": "Neuron and Neural Firing",
    "1.4": "The Brain", "1.5": "Sleep", "1.6": "Sensation",
    "2.1": "Perception", "2.2": "Thinking and Decision Making", "2.3": "Introduction to Memory",
    "2.4": "Encoding Memories", "2.5": "Storing Memories", "2.6": "Retrieving Memories",
    "2.7": "Forgetting and Other Memory Challenges", "2.8": "Intelligence and Achievement",
    "3.1": "Developmental Themes and Methods", "3.2": "Physical Development",
    "3.3": "Gender and Sexual Orientation", "3.4": "Cognitive Development",
    "3.5": "Communication and Language", "3.6": "Social-Emotional Development",
    "3.7": "Classical Conditioning", "3.8": "Operant Conditioning", "3.9": "Factors in Learning",
    "4.1": "Attribution and Person Perception", "4.2": "Attitudes", "4.3": "Social Situations",
    "4.4": "Psychodynamic and Humanistic Theories", "4.5": "Social-Cognitive and Trait Theories",
    "4.6": "Motivation", "4.7": "Emotion",
    "5.1": "Health Psychology", "5.2": "Positive Psychology", "5.3": "Classifying Disorders",
    "5.4": "Categories of Disorders", "5.5": "Treatment of Disorders",
  };
  const verdictLabels = {
    mastered: "掌握", partial: "部分记住", review: "需要复习", skipped: "已跳过", unanswered: "未作答",
  };
  const methodLabels = { ai: "AI 批改", self: "自评" };
  const byId = id => document.getElementById(id);
  const setup = byId("recall-setup");
  const cardPanel = byId("recall-card");
  const report = byId("recall-report");
  const scopeList = byId("scope-list");
  const count = byId("card-count");
  const input = byId("recall-answer");
  const apiOrigin = /^http:\/\/127\.0\.0\.1:\d+$/.test(location.origin);
  const maxAnswer = input.maxLength;
  let ai = { ready: false, model: "" };
  let aiChecking = false;
  let deck = [];
  let results = new Map();
  let position = 0;
  let mode = "mental";
  let pending = null;
  let forRetry = [];

  const cardsByTopic = new Map(Object.entries(window.cedConcepts).map(([topic, base]) => {
    const items = [...base, ...(window.barronExtraConcepts?.[topic] || [])].map(({ concept, definition }) => ({
      topic, concept, definition, key: `${topic}:${concept}`,
    }));
    return [topic, items.filter(item => item.definition?.trim())];
  }));
  const scopeInputs = new Map();
  const unitInputs = new Map();

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function topicLabel(topic) {
    if (topic === "unit0") return `Unit 0 · ${unitNames[0]}`;
    return `${topic} · ${topicNames[topic] || window.cedDetails.topics?.[topic]?.objectives[0]?.text || ""}`;
  }

  function unitNumber(topic) {
    return topic === "unit0" ? 0 : Number(topic.split(".")[0]);
  }

  function wikiLink(card) {
    const slug = card.concept.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, "-") || "concept";
    const topic = card.topic.replace(/[^a-z0-9]+/gi, "-");
    return `unit-${unitNumber(card.topic)}.html#concept-${topic}-${slug}`;
  }

  function topicCheckbox(topic, label) {
    const wrapper = el("label", null);
    const input = el("input");
    input.type = "checkbox";
    input.checked = true;
    input.value = topic;
    scopeInputs.set(topic, input);
    wrapper.append(input, el("span", label));
    return wrapper;
  }

  function renderScope() {
    for (const [unit, name] of unitNames.entries()) {
      const topics = [...cardsByTopic.keys()].filter(topic => unitNumber(topic) === unit);
      if (!topics.length) continue;
      const row = el("div", null, "scope-unit");
      if (unit === 0) {
        row.classList.add("scope-unit-topics");
        row.append(topicCheckbox("unit0", topicLabel("unit0")));
      } else {
        const head = el("div", null, "scope-unit-head");
        const checkbox = el("input");
        checkbox.type = "checkbox";
        checkbox.setAttribute("aria-label", `选择 Unit ${unit} 全部主题`);
        const disclosure = el("details");
        const summary = el("summary", `Unit ${unit} · ${name}`);
        const countLabel = el("span", "", "scope-count");
        const options = el("div", null, "scope-unit-topics");
        for (const topic of topics) options.append(topicCheckbox(topic, topicLabel(topic)));
        summary.append(countLabel);
        disclosure.append(summary, options);
        head.append(checkbox, disclosure);
        row.append(head);
        unitInputs.set(unit, { checkbox, topics, countLabel });
        checkbox.addEventListener("change", () => {
          for (const topic of topics) scopeInputs.get(topic).checked = checkbox.checked;
          syncSetup();
        });
      }
      scopeList.append(row);
    }
    for (const control of scopeInputs.values()) control.addEventListener("change", syncSetup);
  }

  function selectedTopics() {
    return [...scopeInputs].filter(([, checkbox]) => checkbox.checked).map(([topic]) => topic);
  }

  function pool() {
    return selectedTopics().flatMap(topic => cardsByTopic.get(topic));
  }

  function syncSetup() {
    const size = pool().length;
    byId("pool-count").textContent = `可抽取 ${size} 个概念`;
    count.max = String(Math.max(1, size));
    if (size && count.valueAsNumber > size) count.value = String(size);
    byId("start-recall").disabled = size === 0;
    for (const { checkbox, topics, countLabel } of unitInputs.values()) {
      const selected = topics.filter(topic => scopeInputs.get(topic).checked).length;
      checkbox.checked = selected === topics.length;
      checkbox.indeterminate = selected > 0 && selected < topics.length;
      countLabel.textContent = `${selected}/${topics.length} 主题`;
    }
    syncEngineMessage();
  }

  function syncEngineMessage() {
    byId("engine-message").hidden = setup.elements.mode.value !== "typed";
    const link = byId("engine-link");
    link.hidden = apiOrigin;
    if (!link.hidden) {
      const url = new URL("http://127.0.0.1:8766/recall.html");
      url.searchParams.set("scope", selectedTopics().join(","));
      url.searchParams.set("count", count.value);
      url.searchParams.set("mode", "typed");
      link.href = url.href;
    }
    byId("retry-status").hidden = !apiOrigin || ai.ready || aiChecking;
    byId("engine-status").textContent = aiChecking ? "正在检测本机 AI…"
      : ai.ready ? `本机 AI 已就绪（${ai.model}）。每题提交后对照 Wiki 定义批改。`
      : apiOrigin ? "本机 AI 暂未就绪。现在可以打字后翻卡自评。"
      : "此页面支持打字后翻卡自评。若这台电脑已启动本机 AI 服务，可打开 AI 版自动批改。";
  }

  async function refreshEngine() {
    if (!apiOrigin || aiChecking) return;
    aiChecking = true;
    syncEngineMessage();
    try {
      const response = await fetch("/api/recall/status", { signal: AbortSignal.timeout(4500), cache: "no-store" });
      if (!response.ok) throw new Error();
      ai = await response.json();
    } catch {
      ai = { ready: false, model: "" };
    } finally {
      aiChecking = false;
      syncEngineMessage();
      if (!cardPanel.hidden && byId("definition-panel").hidden && !pending && !results.has(deck[position]?.key)) {
        refreshCardControls();
      }
    }
  }

  function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function refreshCardControls() {
    byId("answer-form").hidden = mode !== "typed";
    byId("grade-answer").hidden = mode !== "typed" || !apiOrigin;
    byId("grade-answer").disabled = !ai.ready || Boolean(pending);
    byId("reveal-answer").className = mode === "mental" || !ai.ready ? "primary" : "secondary";
    byId("reveal-answer").textContent = mode === "mental" ? "查看 Wiki 定义" : "查看 Wiki 定义并自评";
  }

  function showCard() {
    const card = deck[position];
    byId("card-position").textContent = `第 ${position + 1} / ${deck.length} 题`;
    byId("recall-progress").max = deck.length;
    byId("recall-progress").value = results.size;
    byId("term-topic").textContent = topicLabel(card.topic);
    byId("term-heading").textContent = card.concept;
    byId("recall-instruction").textContent = mode === "mental"
      ? "先在心里默写定义，再翻卡核对并自评。"
      : "用自己的话写出这个概念的定义。";
    input.value = "";
    input.readOnly = false;
    byId("grade-status").textContent = mode === "typed" && !ai.ready ? "可先作答，再查看定义自评。" : "";
    byId("definition-panel").hidden = true;
    byId("grade-feedback").hidden = true;
    byId("self-rating").hidden = true;
    byId("next-card").hidden = true;
    byId("recall-actions").hidden = false;
    byId("reveal-answer").disabled = false;
    byId("skip-answer").disabled = false;
    refreshCardControls();
    byId("term-heading").focus();
  }

  function start(cards, recallMode, quantity = cards.length) {
    if (!cards.length) return;
    deck = shuffle(cards).slice(0, quantity);
    mode = recallMode;
    results = new Map();
    position = 0;
    report.hidden = true;
    setup.hidden = true;
    cardPanel.hidden = false;
    showCard();
  }

  function revealReference(card) {
    byId("wiki-definition").textContent = card.definition;
    byId("term-wiki-link").href = wikiLink(card);
    byId("definition-panel").hidden = false;
  }

  function chooseSelfRating() {
    revealReference(deck[position]);
    input.readOnly = true;
    byId("grade-answer").disabled = true;
    byId("grade-status").textContent = "对照定义，根据自己记住的关键点打分。";
    byId("recall-actions").hidden = true;
    byId("self-rating").hidden = false;
    byId("reference-heading").focus();
  }

  function addFeedback(container, result) {
    container.append(el("h3", `${verdictLabels[result.verdict]} · ${methodLabels[result.method]}`));
    if (result.feedback) container.append(el("p", result.feedback));
    for (const [label, items] of [["已答到", result.covered], ["漏答或误答", result.missing]]) {
      if (!items?.length) continue;
      const list = el("ul");
      for (const item of items) list.append(el("li", item));
      container.append(el("p", label), list);
    }
  }

  function record(result) {
    const card = deck[position];
    results.set(card.key, { ...result, answer: mode === "typed" ? input.value.trim() : "" });
    byId("recall-progress").value = results.size;
    input.readOnly = true;
    byId("grade-status").textContent = "";
    byId("grade-answer").disabled = true;
    byId("recall-actions").hidden = true;
    byId("self-rating").hidden = true;
    const feedback = byId("grade-feedback");
    feedback.replaceChildren();
    addFeedback(feedback, result);
    feedback.hidden = false;
    const next = byId("next-card");
    next.textContent = position + 1 === deck.length ? "查看抽背分析" : "下一题";
    next.hidden = false;
    if (result.method === "ai") byId("reference-heading").focus();
    else next.focus();
  }

  async function gradeAnswer() {
    const card = deck[position];
    const answer = input.value.trim();
    if (!answer) {
      byId("grade-status").textContent = "请先写下你记住的定义。";
      input.focus();
      return;
    }
    if (!ai.ready || pending || results.has(card.key) || !byId("definition-panel").hidden) return;
    const request = new AbortController();
    pending = request;
    const timeout = setTimeout(() => request.abort(), 80000);
    input.readOnly = true;
    byId("grade-answer").disabled = true;
    byId("reveal-answer").disabled = true;
    byId("skip-answer").disabled = true;
    byId("grade-status").textContent = "本机 AI 正在核对定义，首次加载模型可能稍慢…";
    try {
      const response = await fetch("/api/recall/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Wiki-Recall": "grade" },
        signal: request.signal,
        body: JSON.stringify({ topic: card.topic, concept: card.concept, answer: answer.slice(0, maxAnswer) }),
      });
      const result = await response.json();
      if (!response.ok || !["mastered", "partial", "review"].includes(result.verdict)) {
        throw new Error(result.error || "批改暂未完成。");
      }
      if (pending === request) {
        revealReference(card);
        record({ ...result, method: "ai" });
      }
    } catch {
      if (pending === request) {
        byId("grade-status").textContent = "AI 未能完成批改。答案仍在，可以重试或查看定义自评。";
        input.readOnly = false;
        byId("grade-answer").disabled = false;
        byId("reveal-answer").disabled = false;
        byId("skip-answer").disabled = false;
      }
    } finally {
      clearTimeout(timeout);
      if (pending === request) pending = null;
    }
  }

  function advance() {
    if (position + 1 >= deck.length) showReport();
    else {
      position += 1;
      showCard();
    }
  }

  function showReport() {
    const request = pending;
    pending = null;
    request?.abort();
    const rows = deck.map(card => ({
      card, result: results.get(card.key) || { verdict: "unanswered" },
    }));
    const totals = Object.fromEntries(Object.keys(verdictLabels).map(key => [key, 0]));
    const topics = new Map();
    forRetry = [];
    for (const { card, result } of rows) {
      totals[result.verdict] += 1;
      if (result.verdict !== "mastered") forRetry.push(card);
      if (!topics.has(card.topic)) topics.set(card.topic, { total: 0, mastered: 0, partial: 0, review: 0, skipped: 0, unanswered: 0 });
      const subtotal = topics.get(card.topic);
      subtotal.total += 1;
      subtotal[result.verdict] += 1;
    }
    const aiCount = rows.filter(row => row.result.method === "ai").length;
    const selfCount = rows.filter(row => row.result.method === "self").length;
    const marked = aiCount + selfCount;
    const mastery = marked ? `已评分题掌握率 ${Math.round(totals.mastered / marked * 100)}%。` : "";
    byId("report-overview").textContent = `本轮共抽取 ${deck.length} 个概念，已评分 ${marked} 个。${mastery}`;
    byId("report-method").textContent = `AI 批改 ${aiCount} 题 · 自评 ${selfCount} 题。跳过和未作答不计入掌握率。`;
    const counts = byId("report-counts");
    counts.replaceChildren();
    for (const [key, label] of Object.entries(verdictLabels)) {
      const item = el("div");
      item.append(el("dt", label), el("dd", totals[key]));
      counts.append(item);
    }
    const topicRows = byId("report-topics");
    topicRows.replaceChildren();
    const sortedTopics = [...topics].sort(([, a], [, b]) => (b.total - b.mastered) - (a.total - a.mastered));
    for (const [topic, subtotal] of sortedTopics) {
      const breakdown = Object.entries(verdictLabels)
        .filter(([key]) => subtotal[key] > 0)
        .map(([key, label]) => `${label} ${subtotal[key]}`).join("，");
      topicRows.append(el("li", `${topicLabel(topic)} · ${breakdown}`));
    }
    const items = byId("report-items");
    items.replaceChildren();
    for (const { card, result } of rows) {
      const item = el("details", null, "report-item");
      item.append(el("summary", `${card.concept} · ${card.topic} · ${verdictLabels[result.verdict]}`));
      if (result.answer) item.append(el("p", `你的答案：${result.answer}`));
      item.append(el("p", `Wiki 定义：${card.definition}`));
      if (result.method) addFeedback(item, result);
      const link = el("a", "查看概念卡", "wiki-link");
      link.href = wikiLink(card);
      link.target = "_blank";
      link.rel = "noopener";
      item.append(link);
      items.append(item);
    }
    byId("retry-missed").hidden = !forRetry.length;
    cardPanel.hidden = true;
    report.hidden = false;
    byId("report-heading").focus();
  }

  renderScope();
  const params = new URLSearchParams(location.search);
  const initial = params.get("scope");
  if (initial !== null) {
    const requested = initial.split(",");
    for (const [topic, checkbox] of scopeInputs) {
      checkbox.checked = requested.includes(topic) || requested.includes(`unit${unitNumber(topic)}`);
    }
  }
  if (params.get("mode") === "typed") setup.elements.mode.value = "typed";
  if (/^\d+$/.test(params.get("count") || "")) count.value = params.get("count");
  syncSetup();
  refreshEngine();
  for (const [id, checked] of [["select-all", true], ["select-none", false]]) {
    byId(id).addEventListener("click", () => {
      for (const checkbox of scopeInputs.values()) checkbox.checked = checked;
      syncSetup();
    });
  }
  setup.addEventListener("input", syncEngineMessage);
  setup.addEventListener("submit", event => {
    event.preventDefault();
    start(pool(), setup.elements.mode.value, count.valueAsNumber);
  });
  byId("answer-form").addEventListener("submit", event => {
    event.preventDefault();
    gradeAnswer();
  });
  byId("retry-status").addEventListener("click", refreshEngine);
  byId("reveal-answer").addEventListener("click", chooseSelfRating);
  byId("skip-answer").addEventListener("click", () => {
    const card = deck[position];
    results.set(card.key, { verdict: "skipped", answer: mode === "typed" ? input.value.trim() : "" });
    advance();
  });
  byId("self-rating").addEventListener("click", event => {
    const verdict = event.target.closest("[data-rate]")?.dataset.rate;
    if (verdict) record({ verdict, method: "self" });
  });
  byId("next-card").addEventListener("click", advance);
  byId("finish-early").addEventListener("click", showReport);
  byId("retry-missed").addEventListener("click", () => start(forRetry, mode));
  byId("reset-recall").addEventListener("click", () => {
    report.hidden = true;
    setup.hidden = false;
    byId("start-recall").focus();
    refreshEngine();
  });
})();
