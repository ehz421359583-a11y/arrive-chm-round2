"use strict";

const labels = {
  zh: {
    skip:"跳到问卷", eyebrow:"第二轮 Delphi 专家函询", title:"ARRIVE-CHM 中药动物实验扩展报告指南",
    intro:"请评价以下 27 项候选条目纳入 ARRIVE-CHM 扩展清单的重要性。带适用条件的条目，请按对应情境判断。",
    guide:"填表说明", guideParagraphs:[
      "感谢各位专家在第一轮提供评分、文字意见和新增建议。研究组认真阅读了每位专家提交的意见，并结合第一轮评分，逐条对照 ARRIVE 2.0 清单及其《解释与阐释》、第一轮 ARRIVE-CHM 中药扩展条目，修订候选条文。",
      "第一轮 32 项中，25 项达到暂定纳入阈值，7 项未达共识。第一轮条目经修订形成 26 项候选条目，另有 1 项来自专家的新增建议。对应题页提供第一轮原条目的评分、意见摘要及研究组的处理说明。",
      "第二轮结束后，将按照研究方案预先规定的标准，根据各条目的有效重要性评分分布，判定其达成纳入共识、达成排除共识或未达共识。请根据本轮（第二轮）条文，独立评价这 27 项候选条目纳入扩展清单的重要性。",
      "点击带 R 编号的卡片进入单题页。通过邀请链接填写时，系统会自动保存进度，可分次完成。",
    ],
    referralLink:"我是转介专家，另填一份问卷", referralHelp:"原受邀专家可直接填写。若您是由其他专家转介的新参与者，请另填一份问卷。",
    referralNotice:"转介专家问卷。提交后由研究组审核。", referralStart:"开始填写转介问卷",
    referralStarting:"正在建立您的独立问卷…", referralUnavailable:"暂时无法打开转介问卷，请使用转介入口重试。",
    referralReceipt:"转介答卷已收到，待审核。回执",
    pfSummary:"专家信息", pfDone:"已填写", pfTodo:"待填写",
    pfNote:"姓名和邮箱仅用于研究团队识别您的答卷、后续与您联系。",
    pfName:"专家姓名", pfEmail:"联系邮箱", pfTitle:"职称", pfYears:"工作年限（年）", pfOrg:"机构／地区",
    pfGroup:"主要专家组（选一）", pfSecondary:"次要专长（可多选）", pfFam:"对本主题的熟悉程度（选一）",
    pfBasis:"判断依据对您的影响程度（各选一项；仅用于专家权威系数的描述性分析，不参与条目加权）",
    profileMissing:"请填写专家姓名和有效邮箱。", profileYears:"请将工作年限填写为 0–80 的整数。",
    library:"条目总览", where:"第 {i} / {n} 题", answered:"已作答", notRated:"待评分", hasNote:"有意见", itemList:"条目列表",
    essential:"Essential 10　核心十项", recommended:"Recommended Set　推荐条目", outside:"标题候选",
    table1:"表 1　ARRIVE 2.0 分项与中药扩展", tableIntro:"ARRIVE 2.0 原条目供对照。点击带 R 编号的中药扩展卡片进入评分。",
    all:"查看全部分项", extended:"仅看有扩展的分项", english:"显示 ARRIVE 英文原文", noExt:"本轮无独立评分项",
    table2:"表 2　ARRIVE 9a（实验程序）的中药扩展", table2Intro:"此分项下的 16 项候选报告要求按内容分组。",
    goto2:"前往表 2", callout2:"本分项有 16 项中药扩展，见 R03–R18。",
    parent:"对应的 ARRIVE 2.0 原条目", requirement:"第二轮候选中药扩展报告要求",
    feedback:"首轮评分与研究组回复", cohortFeedback:"首轮评分概况",
    servicePending:"第二轮收件尚未开放。", testCollection:"第二轮收件测试", preview:"内部预览 · 可试填", ratingLabel:"纳入指南的重要性", bands:["不重要","重要但非关键，或尚不确定","关键，应纳入"],
    unable:"无法判断", foot:"ARRIVE-CHM · 第二轮德尔菲函询", comment:"条目意见（可选）", overall:"其他意见（可选）",
    submitHead:"检查与提交", save:"保存草稿", submit:"提交答卷", revise:"提交修订", back:"返回总览",
    submitHelp:"请为 27 项逐一评分。如有漏评，点击「提交答卷」会跳到第一道未评分的题目。",
    submitInvite:"请打开邀请邮件中的专属链接填写并提交答卷。", submittedFinal:"答卷已提交",
    prev:"上一题", next:"下一题", done:"返回检查与提交", close:"关闭",
    n:"有效评分", median:"中位数", quartiles:"Q1–Q3", missing:"缺失", groups:"专业组评分分布",
    details:"查看 1–9 分各分值人数", old:"查看首轮原题", expertSummary:"专家意见摘要", teamReply:"研究组如何处理",
    personal:"您的首轮评分", noFeedback:"第一轮评分与反馈暂未提供。",
    noComments:"未收到直接针对本条的评论。",
    merged:"本项由多道首轮原题合并，各原题分别显示评分与处理。",
    newItem:"本项由首轮建议新增，本轮首次评分。", newSuggestion:"首轮建议：当证候辨识、个体化选方或调整依赖中医药专业判断时，建议说明实际人员的资质、培训和经验。",
    newReply:"研究组采纳并增列条件性报告要求。只有相关决策确实依赖中医药专业判断时，才适用该项。",
    placementBefore:"日常饲养与饮食按本分项报告。若特殊环境或饮食直接用于模型诱导，相关情境拟在",
    placementItem:"R16（模型建立与证候判定）", placementAfter:"的解释与说明中阐释。", round1Snapshot:"首轮 32 项 · 2026 年 12 月 13 日评分快照",
    snapshotN:"份有作答", complete:"份完成全部条目", inclusion:"项达到暂定纳入阈值", noConsensus:"项未达共识", exclusion:"项达到暂定排除阈值",
    deadline:"截止时间", contact:"联系人", invite:"需要有效的第二轮邀请链接。", unavailable:"暂时无法访问第二轮服务，请重新打开邀请链接。",
    ready:"可保存草稿后继续填写。", pending:"尚有更改待保存。", saving:"正在保存…", saved:"草稿已保存",
    fail:"操作尚未确认，请重试。", conflict:"答卷已在另一页面更新。请重新打开邀请链接核对。", locked:"当前答卷已锁定。",
    access:"邀请链接无效或已过期。", receipt:"已提交，回执", incomplete:"请为全部 27 项评分。每项请选择 1–9 分。",
    confirmation:"确认正式提交？", confirmationText:"提交完成后请保留页面显示的回执。", demoConfirmation:"确认模拟提交？",
    demoConfirmationText:"这是本地预览。确认后会显示模拟提交结果，答卷不会发出。", demoDone:"本地模拟提交已完成。", cancel:"返回检查", confirm:"确认提交",
  },
  en: {
    skip:"Skip to questionnaire", eyebrow:"Round 2 Delphi survey", title:"ARRIVE-CHM extension to ARRIVE 2.0 for animal studies of Chinese herbal medicine",
    intro:"Rate the importance of including each of the following 27 candidate items in the ARRIVE-CHM extension checklist. For items that apply only under certain conditions, rate their importance in those situations.",
    guide:"Instructions", guideParagraphs:[
      "Thank you for your Round 1 ratings, written comments and suggestions for new items. The research team carefully read each expert’s feedback and considered it alongside the Round 1 ratings. We revised each candidate item after checking it against the ARRIVE 2.0 checklist, its Explanation and Elaboration document, and the Round 1 ARRIVE-CHM extension items.",
      "Of the 32 Round 1 items, 25 met the threshold for provisional inclusion and seven did not reach consensus. The revisions to the Round 1 items yielded 26 candidates. One additional candidate came from an expert’s suggestion. Where relevant, the item page shows the original Round 1 ratings, a summary of comments and the research team’s response.",
      "After Round 2, we will apply the prespecified consensus criteria in the study protocol to the distribution of valid importance ratings for each item. This will determine whether there is consensus to include it, consensus to exclude it, or no consensus. Please independently rate the importance of including each of the 27 candidate items based on its Round 2 wording.",
      "Select a card labelled with an R number to open its rating page. When you use your personal invitation link, your progress is saved automatically. You can return to the survey later.",
    ],
    referralLink:"I was referred and need my own questionnaire", referralHelp:"If this invitation was sent to you, continue below. If another expert referred you, open a separate questionnaire for your response.",
    referralNotice:"Referred expert questionnaire. The study team will review your response after submission.", referralStart:"Start the referred expert questionnaire",
    referralStarting:"Opening your individual questionnaire…", referralUnavailable:"The referred expert questionnaire is temporarily unavailable. Reopen your referral link to try again.",
    referralReceipt:"Referral response received and awaiting review. Receipt",
    pfSummary:"Expert information", pfDone:"Completed", pfTodo:"Incomplete",
    pfNote:"The research team uses your name and email address only to identify your response and contact you later.",
    pfName:"Name", pfEmail:"Email", pfTitle:"Professional title", pfYears:"Years of experience", pfOrg:"Institution / country or region",
    pfGroup:"Primary area of expertise (select one)", pfSecondary:"Secondary areas of expertise (select all that apply)", pfFam:"Familiarity with this topic (select one)",
    pfBasis:"How much did each source influence your judgement? Select one option per row. These answers are used only to describe expert authority coefficients. Item ratings are analysed independently of these answers.",
    profileMissing:"Enter your name and a valid email address.", profileYears:"Enter years of experience as a whole number between 0 and 80.",
    library:"Item overview", where:"Item {i} of {n}", answered:"Answered", notRated:"Not rated", hasNote:"Comment added", itemList:"Item list",
    essential:"Essential 10", recommended:"Recommended Set", outside:"Proposed title items",
    table1:"Table 1. ARRIVE 2.0 and the Chinese herbal medicine extensions", tableIntro:"Use the ARRIVE 2.0 items for context. Select a card labelled with an R number to rate that item.",
    all:"Show all ARRIVE items", extended:"Show items with extensions", english:"Show ARRIVE English text", noExt:"No separate item to rate",
    table2:"Table 2. Chinese herbal medicine extension items for ARRIVE 2.0 item 9a (Experimental procedures)", table2Intro:"The 16 proposed items under this ARRIVE item are grouped by topic.",
    goto2:"Go to Table 2", callout2:"See R03–R18 for the 16 proposed extensions under this item.",
    parent:"Corresponding ARRIVE 2.0 item", requirement:"Proposed Round 2 reporting requirement",
    feedback:"Round 1 ratings and research team responses", cohortFeedback:"Round 1 rating summary",
    servicePending:"Round 2 submissions are not open yet.", testCollection:"Round 2 submission test", preview:"Internal preview · Practice mode", ratingLabel:"Importance for inclusion", bands:["Not important","Important but not critical, or uncertain","Critical; should be included"],
    unable:"Unable to judge", foot:"ARRIVE-CHM · Delphi round 2", comment:"Comments on this item (optional)", overall:"Additional comments (optional)",
    submitHead:"Review and submit", save:"Save draft", submit:"Submit response", revise:"Submit revised response", back:"Back to overview",
    submitHelp:"Rate all 27 items before submitting. If you missed an item, the button takes you to the first unrated item.",
    submitInvite:"Open the personal link in your invitation email to complete and submit the questionnaire.", submittedFinal:"Response submitted",
    prev:"Previous item", next:"Next item", done:"Review and submit", close:"Close",
    n:"Valid ratings", median:"Median", quartiles:"Q1–Q3", missing:"Missing", groups:"Rating distributions by expert group",
    details:"View counts for ratings 1–9", old:"View the original Round 1 item", expertSummary:"Summary of expert comments", teamReply:"How the research team responded",
    personal:"Your Round 1 rating", noFeedback:"Round 1 ratings and feedback are currently unavailable.",
    noComments:"No comments directly addressed this item.",
    merged:"This candidate item combines several Round 1 items. Each original item has its own ratings and research team response below.",
    newItem:"This item was suggested in Round 1 and is being rated for the first time.", newSuggestion:"Round 1 suggestion: When decisions about pattern identification, individualised formula selection or pattern-based formula adjustments rely on traditional Chinese medicine (TCM) expertise, report the decision-makers’ qualifications, training and experience.",
    newReply:"The research team adopted this as a conditional reporting item. It applies when the relevant decisions rely on TCM expertise.",
    placementBefore:"Report routine housing and diet under this ARRIVE item. Special environmental or dietary conditions used to induce a model are addressed in the proposed Explanation and Elaboration for ",
    placementItem:"R16 (model establishment and TCM pattern assessment)", placementAfter:".", round1Snapshot:"32 Round 1 items · Rating snapshot from 13 December 2026",
    snapshotN:"provided responses", complete:"answered all items", inclusion:"items met the provisional inclusion threshold", noConsensus:"items did not reach consensus", exclusion:"items met the provisional exclusion threshold",
    deadline:"Deadline", contact:"Contact", invite:"A valid Round 2 invitation link is required.", unavailable:"Round 2 is temporarily unavailable. Reopen your invitation link to try again.",
    ready:"Your progress is saved automatically.", pending:"You have unsaved changes.", saving:"Saving…", saved:"Draft saved",
    fail:"The server could not confirm this action. Please try again.", conflict:"Your response was updated in another tab or window. Reopen your invitation link to review it.", locked:"This response is locked.",
    access:"This invitation is invalid or expired.", receipt:"Submitted. Receipt", incomplete:"Please select a rating from 1 to 9 for all 27 items.",
    confirmation:"Submit your response?", confirmationText:"Please keep the receipt number shown after you submit.", demoConfirmation:"Confirm a test submission?",
    demoConfirmationText:"This preview shows a test confirmation. Your response will not be sent.", demoDone:"Test submission completed in this preview.", cancel:"Review answers", confirm:"Submit response",
  },
};

const content = globalThis.SURVEY;
const publishedRound1 = globalThis.ROUND1_PUBLIC;
const rows = globalThis.ARRIVE_ROWS;
const byParent = new Map(rows.map(row => [row.id, row]));
const byId = new Map(content.items.map(item => [item.id, item]));
const ranges = [
  [3,5,"名称、组成与来源","Names, composition and sources"], [6,7,"产品信息与储存","Product details and storage"],
  [8,9,"鉴定与留样","Authentication and retention"], [10,13,"制备与配制","Preparation and formulation"],
  [14,15,"化学表征与质量控制","Characterisation and quality control"], [16,18,"动物模型、对照与人员","Models, comparators and personnel"],
];
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const referralPage = params.get("referral") === "1";
let referralAccess = "";
let referralRequestId = "";
let startingReferral = false;
const apiBaseUrl = globalThis.ARRIVE_ROUND2_SITE.apiBaseUrl;
const serviceAvailable = apiBaseUrl.startsWith("https://");
const testCollection = globalThis.ARRIVE_ROUND2_SITE.testCollection === true;
const formalCollection = globalThis.ARRIVE_ROUND2_SITE.formalCollection === true;
let lang = params.get("lang") === "en" || (!params.has("lang") && location.pathname.endsWith("/en.html")) ? "en" : "zh";
const localFile = location.protocol === "file:";
const preview = localFile || params.get("preview") === "1";
let session = null;
let form = { answers: {}, note: "", profile: {} };
let token = "";
let changed = 0;
let saved = 0;
let busy = false;
let submitting = false;
let timer;
let message = "";
let submissionKey = "";
let showEnglish = false;
let extendedOnly = false;
let current = "";
let missingItem = "";
const sessionKey = referralPage ? "arrive-r2-v13.referral" : "arrive-r2-v13.invite";
const t = () => labels[lang];

function el(tag, value, cls) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (cls) node.className = cls;
  return node;
}
function button(label, handler, cls = "btn") {
  const node = el("button", label, cls);
  node.type = "button";
  node.addEventListener("click", handler);
  return node;
}
function anchor(label, href, cls) {
  const node = el("a", label, cls);
  node.href = href;
  return node;
}
function note(label, value) {
  const node = el("p", undefined, "feedback-note");
  node.append(el("strong", label), document.createTextNode(value));
  return node;
}
function fold(title, body, cls = "fold", open = false) {
  const box = el("details", undefined, cls);
  box.open = open;
  box.append(el("summary", title), body);
  return box;
}
function answerFor(id) {
  return form.answers[id] ??= { score: null, comment: "" };
}
function hasRating(id) {
  const score = form.answers[id]?.score;
  return Number.isInteger(score) && score >= 1 && score <= 9;
}
function countAnswered() {
  return content.items.filter(item => hasRating(item.id)).length;
}
function formattedDate(value) {
  return new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en", {
    dateStyle:"medium", timeStyle:"short", timeZone:"Asia/Shanghai",
  }).format(new Date(value)) + " UTC+8";
}
function languageSwitch() {
  const nav = el("nav", undefined, "langsw");
  nav.setAttribute("aria-label", "Language");
  for (const [code, name] of [["zh","中文"],["en","English"]]) {
    const part = button(name, () => switchLanguage(code), "");
    part.lang = code === "zh" ? "zh-CN" : "en";
    part.setAttribute("aria-pressed", String(code === lang));
    nav.append(part);
  }
  return nav;
}
function progress(value, max, className) {
  const meter = el("progress", undefined, className);
  meter.max = max;
  meter.value = value;
  return meter;
}
function groupLabel(set) {
  return t()[{ E10:"essential", REC:"recommended", EXT:"outside" }[set]];
}
function sectionHeader(title, subtitle) {
  const node = el("header");
  node.append(el("h2", title), el("p", subtitle));
  return node;
}


function formatCounts(histogram) {
  const counts = [];
  let n = 0;
  for (const count of histogram) counts.push(n += count);
  if (!n) return null;
  const at = index => counts.findIndex(total => total > index) + 1;
  const percentile = q => {
    const position = (n - 1) * q;
    const lower = Math.floor(position);
    return at(lower) + (at(Math.ceil(position)) - at(lower)) * (position - lower);
  };
  const bands = [0,3,6].map(i => histogram.slice(i,i+3).reduce((sum,value) => sum+value,0));
  return { n, bands, median:percentile(.5), q1:percentile(.25), q3:percentile(.75) };
}
function feedbackBands(ratios, countLabels) {
  const formatter = new Intl.NumberFormat(lang, { maximumFractionDigits:1, style:"percent" });
  const grid = el("div", undefined, "feedback-grid");
  ratios.forEach((ratio,i) => {
    const range = ["1–3","4–6","7–9"][i];
    const band = el("span", range);
    const percentage = formatter.format(ratio);
    band.append(el("b", countLabels ? countLabels[i] + " · " + percentage : percentage));
    const meter = progress(ratio, 1, "feedback-meter");
    meter.setAttribute("aria-label", range);
    band.append(meter);
    grid.append(band);
  });
  return grid;
}
function scoreFeedback(histogram, unable, missing) {
  const stats = formatCounts(histogram);
  const body = el("div");
  if (!stats) {
    body.append(el("p", t().noFeedback, "feedback-counts"));
    return body;
  }
  const part = label => label == null ? "" : "  ·  " + label;
  const text = t().n + " " + stats.n + "  ·  " + t().median + " " + stats.median
    + "  ·  " + t().quartiles + " " + stats.q1 + "–" + stats.q3
    + part(unable == null ? null : t().unable + " " + unable) + part(missing == null ? null : t().missing + " " + missing);
  const ratios = stats.bands.map(total => total / stats.n);
  const countLabels = stats.bands.map(total => total + "/" + stats.n);
  body.append(el("p", text, "feedback-counts"), feedbackBands(ratios, countLabels));
  return body;
}
function feedbackData() {
  return { ...publishedRound1?.feedback, ...session?.feedback };
}
function feedbackRow(q, prior) {
  const original = content.previous[lang].questions[q];
  const row = el("article", undefined, "prev feedback-row");
  row.append(el("h3", q + " · " + original[0]), fold(t().old, el("p", original[1]), "feedback-original"));
  if (prior?.all) {
    row.append(scoreFeedback(prior.all, prior.unable, prior.missing));
    const distribution = prior.all.map((n,i) => (i+1) + ": " + n).join("　");
    row.append(fold(t().details, el("p", distribution), "feedback-detailed"));
  } else {
    row.append(el("p", t().noFeedback, "feedback-gate"));
  }
  if (prior?.summary?.[lang] || prior?.response?.[lang]) {
    row.append(note(t().expertSummary, prior.summary?.[lang] ?? t().noComments));
    if (prior.response?.[lang]) row.append(note(t().teamReply, prior.response[lang]));
  }
  if (session?.previous[q] != null) row.append(note(t().personal, String(session.previous[q])));
  if (prior?.groups?.length) {
    const body = el("div");
    for (const group of prior.groups) {
      const ratios = group.percentages.map(percentage => percentage / 100);
      body.append(el("p", group.label[lang]), feedbackBands(ratios));
    }
    row.append(fold(t().groups, body, "feedback-detailed group-feedback", true));
  }
  return row;
}
function round1Classification(feedback) {
  const ids = Object.keys(content.previous[lang].questions);
  if (ids.length !== 32 || !ids.every(id => feedback[id]?.all?.length === 9)) return null;
  const overview = { inclusion:0, exclusion:0, noConsensus:0 };
  for (const id of ids) {
    const { n, bands:[low,,high] } = formatCounts(feedback[id].all);
    if (high * 100 >= 70 * n && low * 100 <= 15 * n) overview.inclusion++;
    else if (low * 100 >= 70 * n && high * 100 <= 15 * n) overview.exclusion++;
    else overview.noConsensus++;
  }
  return overview;
}
function round1Overview() {
  const body = el("div", undefined, "fold-body");
  const importedOverview = round1Classification(session?.feedback ?? {});
  const snapshot = importedOverview ? null : publishedRound1?.overview;
  const overview = importedOverview ?? snapshot;
  if (overview) {
    body.append(el("p", snapshot ? t().round1Snapshot :
      lang === "zh" ? "首轮 32 项评分汇总" : "Summary of ratings for the 32 Round 1 items", "feedback-counts"));
    const participation = snapshot ? [
      overview.responses + " " + t().snapshotN, overview.complete + " " + t().complete,
    ] : [];
    body.append(el("p", [
      ...participation, overview.inclusion + " " + t().inclusion,
      overview.noConsensus + " " + t().noConsensus, overview.exclusion + " " + t().exclusion,
    ].join("　·　"), "stats"));
  }
  if (!overview) body.append(el("p", t().noFeedback, "q"));
  return fold(t().cohortFeedback, body, "fold panel");
}
function itemCard(item, inDialog = false) {
  const state = form.answers[item.id];
  const rated = hasRating(item.id);
  const result = rated ? state.score : t().notRated;
  const node = anchor("", "#" + item.id, "item");
  node.id = inDialog ? "list-" + item.id : "row-" + item.id;
  const copy = el("span");
  copy.append(el("span", item.title[lang], "item-title"), el("span", item.text[lang].replaceAll("\n"," "), "item-req"));
  const details = el("span", undefined, "item-state");
  details.append(el("span", result, "badge " + (rated ? "sc" : "none")));
  if (state?.comment) details.append(el("span", t().hasNote, "tag-note"));
  node.append(el("span", item.id, "item-id"), copy, details);
  if (current === item.id) node.setAttribute("aria-current", "true");
  if (inDialog) node.addEventListener("click", () => $("question-list").close());
  return node;
}
function parentCopy(row, full = false) {
  const node = el("div");
  const head = el("div", undefined, "arow-head");
  if (row.id !== "title") head.append(el("span", row.id, "aid"));
  head.append(el("span", row.title[lang], "aname"));
  node.append(head, el("p", row.text[lang], "azh"));
  if ((showEnglish || full) && lang === "zh" && row.id !== "title") {
    const english = el("p", row.text.en, "parent-english");
    english.lang = "en";
    node.append(english);
  }
  return node;
}
function parentRow(row) {
  const items = content.items.filter(item => item.parent === row.id);
  const node = el("div", undefined, "arow" + (items.length ? "" : " noext"));
  node.id = "arow-" + row.id;
  node.append(parentCopy(row));
  if (row.id === "9a") {
    const callout = el("div", undefined, "callout");
    callout.append(el("span", t().callout2), anchor(t().goto2, "#table2", "btn small"));
    node.append(callout);
  } else if (items.length) {
    const extensions = el("div", undefined, "items");
    extensions.append(...items.map(item => itemCard(item)));
    node.append(extensions);
  } else {
    const none = el("span", t().noExt, "noext-tag");
    node.firstElementChild.firstElementChild.append(none);
    if (row.id === "15") {
      const placement = el("p", t().placementBefore, "placement-note");
      placement.append(anchor(t().placementItem, "#R16"), document.createTextNode(t().placementAfter));
      node.append(placement);
    }
  }
  return node;
}
function overviewTable() {
  const table = el("section", undefined, "tbl" + (extendedOnly ? " view-ext" : ""));
  table.id = "table1";
  table.append(sectionHeader(t().table1,t().tableIntro));
  const toolbar = el("div", undefined, "tbar");
  const filters = el("div", undefined, "toggle");
  for (const [title, state] of [[t().all,false],[t().extended,true]]) {
    const toggle = button(title, () => {
      extendedOnly = state;
      table.classList.toggle("view-ext", state);
      for (const b of filters.children) b.setAttribute("aria-pressed",String(b === toggle));
    }, "");
    toggle.setAttribute("aria-pressed", String(extendedOnly === state));
    filters.append(toggle);
  }
  toolbar.append(filters);
  if (lang === "zh") {
    const label = el("label",undefined,"chk");
    const input = el("input");
    input.type = "checkbox";
    input.checked = showEnglish;
    input.addEventListener("change", () => {
      showEnglish = input.checked;
      render(false);
      $("show-parent-english").focus({preventScroll:true});
    });
    input.id = "show-parent-english";
    label.append(input, document.createTextNode(t().english));
    toolbar.append(label);
  }
  table.append(toolbar);
  for (const group of ["E10","REC","EXT"]) {
    table.append(el("h3", groupLabel(group), "grp set-" + group));
    for (const row of rows.filter(entry => entry.set === group)) table.append(parentRow(row));
  }
  return table;
}
function table2() {
  const table = el("section", undefined, "tbl");
  table.id = "table2";
  table.append(sectionHeader(t().table2,t().table2Intro), parentCopy(byParent.get("9a")));
  for (const [first,last,zh,en] of ranges) {
    const list = el("div",undefined,"t2-list");
    const items = content.items.slice(first-1,last);
    const title = el("h3",lang === "zh" ? zh : en,"sec-sub");
    title.append(el("small",items[0].id + "–" + items.at(-1).id));
    list.append(...items.map(item => itemCard(item)));
    table.append(title,list);
  }
  return table;
}


function legend() {
  const box = el("div",undefined,"scoreguide");
  t().bands.forEach((label,i) => {
    const cell = el("div");
    cell.append(el("b",(i*3+1)+"–"+(i*3+3)), document.createTextNode(label));
    box.append(cell);
  });
  return box;
}
function controlsBar(item) {
  const bar = el("div",undefined,"bar");
  const inner = el("div",undefined,"wrap");
  const index = content.items.indexOf(item);
  const number = el("div", t().where.replace("{i}",index+1).replace("{n}",content.items.length),"where");
  const list = button(t().itemList, openList, "btn small listbtn");
  list.setAttribute("aria-haspopup","dialog");
  inner.append(anchor(t().back,"#row-"+item.id,"btn quiet small"),number,list,languageSwitch());
  bar.append(inner,progress(index+1,content.items.length,"item-progress"));
  return bar;
}
function openList() {
  $("question-list-title").textContent = t().itemList + " · " + t().answered + " " + countAnswered() + " / " + content.items.length;
  $("close-list").textContent = t().close;
  $("question-list-items").replaceChildren(...content.items.map(item=>itemCard(item,true)));
  $("question-list").showModal();
  $("question-list-items").querySelector('[aria-current="true"]')?.focus();
}
function navigation(item, mobile) {
  const nav = el("nav",undefined,mobile ? "dock" : "navrow");
  nav.setAttribute("aria-label", t().itemList);
  const i = content.items.indexOf(item);
  const prev = content.items[i-1];
  const next = item.id === missingItem ? undefined : content.items[i+1];
  const suffix = mobile ? " small" : "";
  const back = prev ? anchor(t().prev,"#"+prev.id,"btn"+suffix) : button(t().prev,()=>{},"btn"+suffix);
  if (!prev) back.disabled = true;
  const mid = mobile ? button(t().itemList,openList,"btn small") : anchor(t().back,"#row-"+item.id,"btn");
  nav.append(back,mid,anchor(next ? t().next : t().done,next ? "#"+next.id : "#export","btn primary next"+suffix));
  return nav;
}
function ratePanel(item) {
  const side = el("aside",undefined,"side");
  const field = el("fieldset");
  field.dataset.entry = "";
  const scores = el("div",undefined,"scale");
  const hints = el("div",undefined,"bands");
  function choose(score) {
    answerFor(item.id).score = score;
    for (const control of field.querySelectorAll("[data-score]")) {
      control.setAttribute("aria-pressed", String(control.dataset.score === String(score)));
    }
    onEdit();
  }
  const selected = form.answers[item.id]?.score;
  for (let i=1;i<=9;i++) {
    const opt = button(String(i),()=>choose(i),"");
    opt.dataset.score = String(i);
    opt.setAttribute("aria-pressed",String(selected===i));
    scores.append(opt);
  }
  t().bands.forEach((name,i) => {
    const option = el("span",(i*3+1)+"–"+(i*3+3));
    option.append(el("br"),document.createTextNode(name));
    hints.append(option);
  });
  field.append(el("legend",t().ratingLabel),scores,hints);
  const note = el("div");
  const label = el("label",t().comment,"t");
  const area = el("textarea");
  area.id = "item-note";
  area.dataset.entry = "";
  area.maxLength = 1500;
  area.value = form.answers[item.id]?.comment ?? "";
  area.addEventListener("input", () => { answerFor(item.id).comment = area.value; onEdit(); });
  label.htmlFor = area.id;
  const status = el("p",undefined,"saved");
  status.dataset.status = "";
  note.append(label,area,status);
  const warning = el("p",t().incomplete,"notice answer-missing");
  warning.dataset.incomplete = "";
  warning.tabIndex = -1;
  warning.hidden = true;
  side.append(warning,field,note,navigation(item,false));
  return side;
}
function detailFeedback(item) {
  const info = el("div",undefined,"fold-body");
  if (item.id === "R18") {
    const prior = el("article",undefined,"prev feedback-row");
    prior.append(el("h3","S011 · " + t().newItem),note(t().expertSummary,t().newSuggestion),note(t().teamReply,t().newReply));
    info.append(prior);
  } else {
    const feedback = feedbackData();
    if (item.sources.length > 1) info.append(el("p",t().merged,"quiet"));
    for (const id of item.sources) info.append(feedbackRow(id, feedback[id]));
  }
  return fold(t().feedback,info,"fold question-feedback",true);
}
function itemPage(item) {
  const body = el("div",undefined,"wrap detail");
  const main = el("main",undefined,"c1");
  const row = byParent.get(item.parent);
  const crumb = el("p", groupLabel(row.set), "crumb set-"+row.set);
  const parent = el("section",undefined,"blk");
  parent.append(el("h2",t().parent),parentCopy(row,true));
  const head = el("h1",undefined,"item-h");
  head.tabIndex = -1;
  head.append(el("span",item.id,"id"), document.createTextNode(item.title[lang]));
  const req = el("section",undefined,"req");
  req.append(el("h2",t().requirement));
  item.text[lang].split("\n").forEach(line => { if (line) req.append(el("p",line)); });
  main.append(crumb,parent,head,req);
  const feedback = el("section",undefined,"c2");
  feedback.append(detailFeedback(item));
  body.append(main,ratePanel(item),feedback);
  $("app").replaceChildren(controlsBar(item),body,navigation(item,true));
}

function profileFieldIssue() {
  const { name, email, years } = form.profile ?? {};
  if (!name?.trim()) return "name";
  if (!/^[^\s@，,;；]+@[^\s@，,;；]+\.[^\s@，,;；]+$/.test((email ?? "").trim())) return "email";
  if (years) {
    const { min, max } = content.expertProfile.fields.years;
    if (!/^\d+$/.test(years) || Number(years) < min || Number(years) > max) return "years";
  }
  return "";
}
function profileMessage() {
  return message === "profileMissing" || message === "profileYears";
}
function profileInput(field, schema, label) {
  const node = el("div",undefined,"field");
  const input = el("input");
  input.id = "expert-" + field;
  input.name = field;
  input.type = schema.type;
  input.autocomplete = schema.autocomplete;
  input.spellcheck = false;
  if (schema.type === "number") {
    input.min = schema.min;
    input.max = schema.max;
    input.step = "1";
  } else {
    input.maxLength = schema.limit;
  }
  input.required = Boolean(schema.required);
  input.value = form.profile[field] ?? "";
  input.dataset.entry = "";
  input.addEventListener("input",() => {
    form.profile[field] = input.value;
    onEdit();
  });
  const caption = el("label",label);
  caption.htmlFor = input.id;
  node.append(caption,input);
  return node;
}
function profileChoices(key, title, options, value, onChange) {
  const field = el("fieldset",undefined,"field");
  const list = el("div",undefined,"opts");
  const multiple = Array.isArray(value);
  field.append(el("legend",title));
  for (const [id,en] of options) {
    const label = el("label",undefined,"opt");
    const input = el("input");
    input.type = multiple ? "checkbox" : "radio";
    input.name = "expert-" + key;
    input.value = id;
    input.checked = multiple ? value.includes(id) : value === id;
    input.dataset.entry = "";
    input.addEventListener("change",() => {
      const selected = [...list.querySelectorAll("input:checked")].map(choice => choice.value);
      onChange(multiple ? selected : selected[0]);
      onEdit();
    });
    label.append(input,el("span",lang === "zh" ? id : en));
    list.append(label);
  }
  field.append(list);
  return field;
}
function profilePanel() {
  const schema = content.expertProfile;
  const profile = form.profile ??= {};
  const box = el("div",undefined,"fold-body pf");
  const warning = el("p",undefined,"notice");
  warning.id = "expert-warning";
  warning.hidden = true;
  box.append(el("p",t().pfNote,"pf-note"),warning);
  const grid = el("div",undefined,"pf-row");
  for (const [key,label] of [["name","pfName"],["email","pfEmail"],["title","pfTitle"],["years","pfYears"],["org","pfOrg"]]) {
    grid.append(profileInput(key,schema.fields[key],t()[label]));
  }
  box.append(grid);
  for (const [key,label,choices,value] of [
    ["group",t().pfGroup,schema.groups,profile.group ?? ""],
    ["secondary",t().pfSecondary,schema.groups,profile.secondary ?? []],
    ["familiarity",t().pfFam,schema.familiarity,profile.familiarity ?? ""],
  ]) {
    box.append(profileChoices(key,label,choices,value,selected => { profile[key] = selected; }));
  }
  const basis = el("fieldset",undefined,"field");
  basis.append(el("legend",t().pfBasis));
  const rows = el("div",undefined,"basis");
  for (const [key,zh,en] of schema.basis) {
    const choice = profileChoices("basis-" + key,lang === "zh" ? zh : en,schema.levels,profile.basis?.[key] ?? "",
      selected => { (profile.basis ??= {})[key] = selected; });
    choice.classList.add("basis-row");
    rows.append(choice);
  }
  basis.append(rows);
  box.append(basis);
  const completed = !profileFieldIssue() && profile.group && profile.familiarity;
  const panel = fold(t().pfSummary,box,"fold panel",!completed || location.hash === "#expert-info");
  panel.id = "expert-info";
  const status = el("small",undefined,"pfstate");
  status.id = "expert-state";
  const caption = el("span",t().pfSummary);
  caption.append(status);
  panel.firstElementChild.replaceChildren(caption);
  return panel;
}
function checkAndSubmit() {
  if (busy || (!preview && (!session || session.closed))) return;
  const firstMissing = content.items.find(item => !hasRating(item.id));
  if (firstMissing) {
    missingItem = firstMissing.id;
    message = "incomplete";
    go("#"+firstMissing.id);
    return;
  }
  const issue = profileFieldIssue();
  if (issue) {
    message = issue === "years" ? "profileYears" : "profileMissing";
    go("#expert-info");
    return;
  }
  clearTimeout(timer);
  const dialog = $("confirmation");
  dialog.returnValue = "";
  dialog.showModal();
}
function exportBox() {
  const section = el("section",undefined,"tbl");
  section.id = "export";
  section.tabIndex = -1;
  const progressText = el("span",undefined);
  progressText.dataset.count = "";
  section.append(sectionHeader(t().submitHead,""));
  const box = el("div",undefined,"export-box");
  const label = el("label",t().overall);
  const area = el("textarea",undefined,"overall-note");
  area.id = "overall";
  area.dataset.entry = "";
  area.maxLength = 3000;
  area.value = form.note;
  area.addEventListener("input", () => { form.note=area.value; onEdit(); });
  label.htmlFor = area.id;
  box.append(progressText,label,area);
  const controls = el("div",undefined,"btnrow");
  if (session && !session.closed) {
    const save = button(t().save,()=>persist(false));
    save.id = "save";
    controls.append(save);
  }
  const finalised = session?.closed && session.receipt;
  const submit = button(finalised ? t().submittedFinal : session?.receipt ? t().revise : t().submit,
    checkAndSubmit,"btn primary big");
  submit.id = "submit";
  controls.append(submit);
  box.append(controls);
  const help = !preview && !session ? t().submitInvite :
    session?.closed ? t().locked :
    countAnswered() < content.items.length ? t().submitHelp : "";
  if (help) {
    const text = el("p",help,"quiet");
    text.id = "submit-help";
    submit.setAttribute("aria-describedby",text.id);
    box.append(text);
  }
  const status = el("p",undefined,"status");
  status.dataset.status = "";
  box.append(status);
  section.append(box);
  return section;
}
function overviewPage() {
  const main = el("main",undefined,"wrap");
  const mast = el("div",undefined,"masthead");
  const mastTop = el("div",undefined,"mh-top");
  mastTop.append(el("p",t().eyebrow,"eyebrow"),languageSwitch());
  mast.append(mastTop,el("h1",t().title,"title"),el("p",t().intro,"lede"));
  const p = el("div",undefined,"progress");
  const total = el("span");
  total.dataset.count = "";
  const meter = progress(countAnswered(),content.items.length,"meter");
  meter.setAttribute("aria-label",t().answered);
  const status = el("span",undefined,"savenote");
  status.dataset.status = "";
  p.append(total,meter,status);
  mast.append(p);
  if (session?.settings.deadline) mast.append(el("p",t().deadline+" · "+formattedDate(session.settings.deadline),"q"));
  if (session?.settings.contact) mast.append(el("p",t().contact+" · "+session.settings.contact,"q"));
  const invitationHint = testCollection && !formalCollection ? t().servicePending : t().invite;
  const banner = localFile ? "" : preview ? t().preview : !serviceAvailable ? t().servicePending :
    !session ? t()[message] ?? invitationHint : session.closed ? t().locked : testCollection && !token.startsWith("r2f_") ? t().testCollection : "";
  if (referralPage && (session?.referral || referralAccess)) {
    mast.append(el("p",t().referralNotice,"notice"));
    if (!session && referralAccess) {
      const begin = button(startingReferral ? t().referralStarting : t().referralStart,beginReferral,"btn primary");
      begin.id = "start-referral";
      begin.disabled = startingReferral;
      mast.append(begin);
      if (message === "referralUnavailable") mast.append(el("p",t().referralUnavailable,"notice"));
    }
  } else if (banner) mast.append(el("p",banner,"notice"));
  if (session?.referralAccess && !referralPage && !preview) {
    const referral = new URL(location.href);
    referral.search = "";
    referral.searchParams.set("referral","1");
    referral.searchParams.set("lang",lang);
    referral.hash = new URLSearchParams({refer:session.referralAccess}).toString();
    const open = anchor(t().referralLink,referral.href,"btn quiet");
    open.id = "separate-referral";
    open.target = "_blank";
    open.rel = "noopener noreferrer";
    const help = el("div",undefined,"placement-note");
    help.append(el("p",t().referralHelp),open);
    mast.append(help);
  }
  const guide = el("div",undefined,"fold-body");
  guide.append(...t().guideParagraphs.map(paragraph => el("p",paragraph)),legend());
  const instructions = fold(t().guide,guide,"fold panel",true);
  instructions.id = "instructions";
  main.append(mast,profilePanel(),instructions,round1Overview(),overviewTable(),table2(),exportBox(),el("footer",t().foot,"foot"));
  $("app").replaceChildren(main);
}
function showProgress() {
  const answered = countAnswered();
  for (const node of document.querySelectorAll("[data-count]")) {
    node.textContent = t().answered + " " + answered + " / " + content.items.length;
  }
  const meter = document.querySelector(".meter");
  if (meter) meter.value = answered;
}
function render(navigate = false) {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.title = "ARRIVE-CHM · " + t().eyebrow;
  $("skip").textContent = t().skip;
  $("confirmation-title").textContent = preview ? t().demoConfirmation : t().confirmation;
  $("confirmation-text").textContent = preview ? t().demoConfirmationText : t().confirmationText;
  $("cancel").textContent = t().cancel;
  $("confirm").textContent = t().confirm;
  const hash = location.hash.slice(1);
  current = byId.has(hash) ? hash : "";
  if (missingItem && missingItem !== current) {
    missingItem = "";
    if (message === "incomplete") message = "";
  }
  if (current) itemPage(byId.get(current));
  else overviewPage();
  showProgress();
  updateStatus();
  if (navigate) {
    const warning = document.querySelector("[data-incomplete]:not([hidden])");
    const target = current ? warning ?? document.querySelector(".item-h") : document.getElementById(hash);
    if (warning) warning.scrollIntoView({block:"center"});
    else if (current) window.scrollTo(0,0);
    else if (target) target.scrollIntoView({block:"start"});
    else window.scrollTo(0,0);
    if (current || target?.matches("a,button,#export")) target.focus({preventScroll:true});
    if (hash === "expert-info" && profileMessage()) $("expert-" + profileFieldIssue())?.focus({preventScroll:true});
  }
}
function go(hash) {
  if (location.hash === hash) render(true);
  else location.hash = hash;
}
function switchLanguage(code) {
  if (lang === code) return;
  lang = code;
  if (!localFile) {
    const url = new URL(location.href);
    url.searchParams.set("lang", code);
    history.replaceState(null,"",url);
  }
  render(false);
  document.querySelector(".langsw button[aria-pressed=true]")?.focus({preventScroll:true});
}
function updateStatus() {
  const canEdit = preview || (session && !session.closed && !submitting);
  for (const field of document.querySelectorAll("[data-entry]")) field.disabled = !canEdit;
  if ($("save")) $("save").disabled = busy || changed === saved;
  if ($("submit")) $("submit").disabled = busy || !canEdit;
  $("confirm").disabled = busy;
  const warning = document.querySelector("[data-incomplete]");
  if (warning) warning.hidden = current !== missingItem || hasRating(current);
  const profileState = $("expert-state");
  if (profileState) {
    const profile = form.profile ?? {};
    const complete = Boolean(!profileFieldIssue() && profile.group && profile.familiarity);
    profileState.textContent = complete ? t().pfDone : t().pfTodo;
    profileState.classList.toggle("ok",complete);
    const profileWarning = $("expert-warning");
    profileWarning.hidden = !profileMessage();
    profileWarning.textContent = profileMessage() ? t()[message] : "";
  }
  let line = message ? t()[message] : "";
  if ((message === "saved" || !line) && session?.draftAt) line = t().saved + " · " + formattedDate(session.draftAt);
  if (!line && session) line = t().ready;
  if (session?.receipt) {
    const receipt = (session.referral ? t().referralReceipt : t().receipt)
      + " " + session.receipt + " · " + formattedDate(session.submittedAt);
    line = line && !session.closed ? line + " · " + receipt : receipt;
  }
  $("session-status").textContent = line;
  for (const status of document.querySelectorAll("[data-status]")) {
    status.textContent = (warning && !warning.hidden && message === "incomplete") || profileMessage() ? "" : line;
  }
}
function onEdit() {
  changed++;
  submissionKey = "";
  showProgress();
  if (preview) {
    message = "";
    updateStatus();
    return;
  }
  if (!session) return;
  message = "pending";
  updateStatus();
  clearTimeout(timer);
  timer = setTimeout(()=>persist(false),1200);
}


async function api(endpoint, body, credential = token) {
  const headers = { Authorization: "Bearer " + credential };
  const request = { cache: "no-store", headers, signal: AbortSignal.timeout(10000) };
  if (body) {
    headers["Content-Type"] = "application/json";
    request.method = "POST";
    request.body = JSON.stringify(body);
  }
  const response = await fetch(apiBaseUrl.replace(/\/$/, "") + "/api/r2/" + endpoint, request);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

async function beginReferral() {
  if (!referralPage || !referralAccess || startingReferral) return;
  referralRequestId ||= crypto.randomUUID();
  startingReferral = true;
  message = "";
  render();
  try {
    const result = await api("referral/start",{lang,requestId:referralRequestId},referralAccess);
    if (!/^r2r_[A-Za-z0-9_-]{43}$/.test(result.token ?? "")) throw new Error("access");
    const state = await api("state",undefined,result.token);
    if (!state.referral || state.version !== content.version) throw new Error("version");
    token = result.token;
    session = state;
    form = session.data;
    try { sessionStorage.setItem(sessionKey,token); } catch {}
    history.replaceState(null,"",location.pathname+location.search);
    referralAccess = "";
  } catch {
    message = "referralUnavailable";
  } finally {
    startingReferral = false;
    render(true);
  }
}

async function persist(final) {
  if (!session || busy || session.closed || (!final && (changed === saved || $("confirmation").open))) return;
  clearTimeout(timer);
  const revision = changed;
  const body = { round: 2, version: content.version, lang, sequence: session.sequence, ...form };
  if (final) {
    submissionKey ||= crypto.randomUUID();
    body.requestId = submissionKey;
  }
  busy = true;
  submitting = final;
  message = "saving";
  updateStatus();
  let success = false;
  try {
    const result = await api(final ? "submit" : "draft", body);
    saved = revision;
    if (final) {
      session = result;
      form = result.data;
      submissionKey = "";
      message = "";
      render();
    } else {
      session.sequence = result.sequence;
      session.draftAt = result.draftAt;
      message = changed === saved ? "saved" : "pending";
    }
    success = true;
  } catch (error) {
    message = ["conflict", "locked", "incomplete", "access", "profileMissing", "profileYears"].includes(error.message) ? error.message : "fail";
    if (profileMessage()) go("#expert-info");
  } finally {
    busy = false;
    submitting = false;
    updateStatus();
    if (success && changed !== saved && !session.closed) {
      clearTimeout(timer);
      timer = setTimeout(() => persist(false), 500);
    }
  }
}

window.addEventListener("hashchange",()=>render(true));
$("confirmation").addEventListener("close",()=> {
  if ($("confirmation").returnValue !== "ok") {
    if (!preview) persist(false);
    return;
  }
  if (preview) {
    message = "demoDone";
    updateStatus();
  } else {
    persist(true);
  }
});
window.addEventListener("beforeunload",event=>{
  if (!preview && changed !== saved) event.preventDefault();
});
async function start() {
  if (!preview && serviceAvailable) {
    const fragment = new URLSearchParams(location.hash.slice(1));
    const invite = fragment.get("invite");
    if (referralPage) referralAccess = fragment.get("refer") || "";
    try {
      if (invite) sessionStorage.setItem(sessionKey,invite);
      token = invite ?? sessionStorage.getItem(sessionKey) ?? "";
    } catch {
      token = invite ?? "";
    }
    if (invite) history.replaceState(null,"",location.pathname+location.search);
    if (token) {
      try {
        session = await api("state");
        if (session.version !== content.version || Boolean(session.referral) !== referralPage) throw new Error("version");
        form = session.data;
        if (session.referral && referralAccess) {
          history.replaceState(null,"",location.pathname+location.search);
          referralAccess = "";
        }
      } catch (error) {
        session = null;
        message = error.message === "access" ? "access" : "unavailable";
      }
    }
  }
  render(true);
}

start();

