/* Rosol chat widget — talks to the Cloudflare Worker. No backend here. */
(function () {
  var API = "https://rosol-chat.ysoultan50.workers.dev/";
  var WA = "201062085286";
  var KEY = "rosol_chat_v1";
  var MAX_TURNS = 10;
  var CHIPS = ["إزاي أطلب؟", "الباقات والأسعار", "التوصيل", "عايز أتكلم مع حد"];

  if (window.__rosolChat) return;
  window.__rosolChat = true;

  var css = ''
  + '.rc-btn{position:fixed;left:18px;bottom:18px;z-index:80;display:inline-flex;align-items:center;gap:8px;'
  + 'padding:12px 16px;border-radius:2px;border:1px solid rgba(201,162,74,.55);background:#12100C;color:#E4BE7B;'
  + 'font:inherit;font-size:13.5px;cursor:pointer;box-shadow:0 10px 26px rgba(0,0,0,.45)}'
  + '.rc-btn:hover{border-color:#C9A24A;color:#F6E3B6}'
  + '.rc-btn svg{width:16px;height:16px}'
  + '.rc-panel{position:fixed;left:18px;bottom:76px;z-index:81;width:360px;max-width:calc(100vw - 36px);height:520px;'
  + 'max-height:calc(100vh - 120px);display:none;flex-direction:column;background:#0B0A08;color:#EDE3D0;'
  + 'border:1px solid rgba(201,162,74,.45);border-radius:2px;box-shadow:0 26px 60px rgba(0,0,0,.6);overflow:hidden}'
  + '.rc-panel.open{display:flex}'
  + '.rc-head{padding:14px 16px;border-bottom:1px solid rgba(201,162,74,.22);display:flex;align-items:flex-start;justify-content:space-between;gap:10px}'
  + '.rc-head b{display:block;font-size:15px;color:#F6E3B6}'
  + '.rc-head small{display:block;font-size:11.5px;color:#A99B85;margin-top:3px}'
  + '.rc-x{border:0;background:transparent;color:#A99B85;font-size:20px;line-height:1;cursor:pointer;padding:0 2px}'
  + '.rc-x:hover{color:#E4BE7B}'
  + '.rc-body{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;scrollbar-width:thin}'
  + '.rc-msg{max-width:86%;padding:10px 12px;border-radius:2px;font-size:14px;line-height:1.75;white-space:pre-wrap;word-break:break-word}'
  + '.rc-u{align-self:flex-start;background:#191510;border:1px solid rgba(201,162,74,.30);color:#EDE3D0}'
  + '.rc-a{align-self:flex-end;background:#12100C;border:1px solid rgba(201,162,74,.16);color:#E7DCC7}'
  + '.rc-typing{align-self:flex-end;display:inline-flex;gap:4px;padding:12px}'
  + '.rc-typing i{width:6px;height:6px;border-radius:50%;background:#C9A24A;opacity:.45;animation:rcb 1.1s infinite}'
  + '.rc-typing i:nth-child(2){animation-delay:.15s}.rc-typing i:nth-child(3){animation-delay:.3s}'
  + '@keyframes rcb{0%,60%,100%{opacity:.25;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}'
  + '.rc-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px}'
  + '.rc-chip{border:1px solid rgba(201,162,74,.35);background:#12100C;color:#D8CCB8;border-radius:2px;'
  + 'padding:6px 10px;font:inherit;font-size:12px;cursor:pointer}'
  + '.rc-chip:hover{border-color:#C9A24A;color:#F6E3B6}'
  + '.rc-foot{display:flex;gap:8px;padding:12px 14px;border-top:1px solid rgba(201,162,74,.22);background:#0B0A08}'
  + '.rc-in{flex:1;min-width:0;background:#0F0D0A;border:1px solid rgba(201,162,74,.25);border-radius:2px;'
  + 'color:#EDE3D0;padding:10px 12px;font:inherit;font-size:14px;resize:none;max-height:88px}'
  + '.rc-in::placeholder{color:#7E7362}'
  + '.rc-send{border:1px solid transparent;border-radius:2px;background:linear-gradient(180deg,#F1D9A6,#C9A24A);'
  + 'color:#14110C;font:inherit;font-weight:700;font-size:13px;padding:0 16px;cursor:pointer}'
  + '.rc-send[disabled]{opacity:.45;cursor:default}'
  + '@media(max-width:480px){'
  + '.rc-panel{left:0;right:0;bottom:0;top:0;width:100%;max-width:100%;height:100%;max-height:100%;border-radius:0;border:0}'
  + '.rc-btn{padding:11px 14px}'
  + '}';

  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var wrap = document.createElement("div");
  wrap.innerHTML = ''
  + '<button class="rc-btn" id="rc-btn" aria-label="مساعد روزل">'
  + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">'
  + '<path d="M4 5.5h16v11H9l-5 4v-15Z"/></svg><span>مساعد روزل</span></button>'
  + '<section class="rc-panel" id="rc-panel" role="dialog" aria-label="مساعد روزل">'
  + '<div class="rc-head"><div><b>مساعد روزل</b><small>رد آلي — مش إنسان. للطلبات اتكلم معانا على واتساب.</small></div>'
  + '<button class="rc-x" id="rc-x" aria-label="إغلاق">×</button></div>'
  + '<div class="rc-body" id="rc-body"></div>'
  + '<div class="rc-chips" id="rc-chips"></div>'
  + '<div class="rc-foot"><textarea class="rc-in" id="rc-in" rows="1" placeholder="اكتب سؤالك…"></textarea>'
  + '<button class="rc-send" id="rc-send">ابعت</button></div>'
  + '</section>';
  document.body.appendChild(wrap);

  var btn = document.getElementById("rc-btn"), panel = document.getElementById("rc-panel");
  var body = document.getElementById("rc-body"), chipsEl = document.getElementById("rc-chips");
  var input = document.getElementById("rc-in"), send = document.getElementById("rc-send");
  var closeX = document.getElementById("rc-x");

  var hist = [];
  try { hist = JSON.parse(sessionStorage.getItem(KEY) || "[]"); } catch (e) { hist = []; }
  if (!Array.isArray(hist)) hist = [];

  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(hist)); } catch (e) {} }

  function bubble(role, text) {
    var d = document.createElement("div");
    d.className = "rc-msg " + (role === "user" ? "rc-u" : "rc-a");
    d.textContent = text;
    body.appendChild(d);
    body.scrollTop = body.scrollHeight;
    return d;
  }

  function render() {
    body.innerHTML = "";
    if (!hist.length) {
      bubble("assistant", "أهلًا بيك في روزول 👋 اسألني عن الطلب أو الباقات أو التوصيل.");
    } else {
      hist.forEach(function (m) { bubble(m.role, m.content); });
    }
  }

  CHIPS.forEach(function (c) {
    var b = document.createElement("button");
    b.className = "rc-chip"; b.type = "button"; b.textContent = c;
    b.onclick = function () {
      if (c.indexOf("أتلكم") > -1) { toWhatsApp(c); return; }
      ask(c);
    };
    chipsEl.appendChild(b);
  });

  function toWhatsApp(question) {
    var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(question || "عايز أتكلم مع حد من روزول");
    var w = window.open(url, "_blank");
    try { if (w) w.opener = null; } catch (e) {}
    bubble("assistant", "حوّلتك على واتساب — اكتب سؤالك هناك وهنرد عليك بنفسنا.");
  }

  function typing(on) {
    var t = document.getElementById("rc-typing");
    if (on && !t) {
      var d = document.createElement("div");
      d.id = "rc-typing"; d.className = "rc-typing";
      d.innerHTML = "<i></i><i></i><i></i>";
      body.appendChild(d); body.scrollTop = body.scrollHeight;
    } else if (!on && t) { t.remove(); }
  }

  var busy = false;
  var FAIL = /(مش قادر أرد|مش عارف أرد|مش قادر أساعد)/;

  function ask(text) {
    text = (text || "").trim();
    if (!text || busy) return;
    busy = true;
    input.value = ""; input.style.height = "auto";
    hist.push({ role: "user", content: text }); save(); render();
    send.disabled = true; typing(true);
    var payload = hist.slice(-MAX_TURNS * 2).map(function (m) { return { role: m.role, content: m.content }; });
    var ctl = (typeof AbortController !== "undefined") ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 25000);
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: payload }),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) {
      clearTimeout(timer);
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    }).then(function (j) {
      var reply = (j && j.reply ? String(j.reply) : "").trim();
      typing(false);
      if (!reply || FAIL.test(reply)) { hist.push({ role: "assistant", content: reply || "مش عارف أرد دلوقتي — بتحوّلك على واتساب." }); save(); render(); toWhatsApp(text); return; }
      hist.push({ role: "assistant", content: reply }); save(); render();
    }).catch(function () {
      clearTimeout(timer);
      typing(false);
      hist.push({ role: "assistant", content: "مش عارف أرد دلوقتي — بتحوّلك على واتساب." }); save(); render();
      toWhatsApp(text);
    }).then(function () { busy = false; send.disabled = false; input.focus(); });
  }

  btn.onclick = function () {
    panel.classList.add("open");
    btn.style.display = "none";
    render();
    setTimeout(function () { input.focus(); }, 120);
  };
  function closePanel() { panel.classList.remove("open"); btn.style.display = ""; }
  closeX.onclick = closePanel;
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePanel(); });

  send.onclick = function () { ask(input.value); };
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(input.value); }
  });
  input.addEventListener("input", function () {
    this.style.height = "auto"; this.style.height = Math.min(this.scrollHeight, 88) + "px";
  });

  render();
})();
