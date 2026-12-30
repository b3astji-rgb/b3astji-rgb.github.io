window.PL_LIST=[["indicator-guide-20261230", "보조지표 35개"], ["indicator-01-moving-average", "이동평균선"], ["indicator-02-ma-ribbon", "그물망"], ["indicator-03-bollinger-bands", "볼린저밴드"], ["indicator-04-rsi", "RSI"], ["indicator-05-macd", "MACD"], ["indicator-06-ichimoku", "일목균형표"], ["indicator-07-volume", "거래량"], ["indicator-08-volume-profile", "매물대"], ["indicator-09-stochastic", "스토캐스틱"], ["indicator-10-disparity", "이격도"], ["indicator-11-obv", "OBV"], ["indicator-12-envelope", "엔벨로프"], ["indicator-13-pivot", "피봇"], ["indicator-14-adr", "ADR"], ["indicator-15-fear-greed", "공포탐욕지수"], ["indicator-16-atr", "ATR"], ["indicator-17-adx", "DMI·ADX"], ["indicator-18-cci", "CCI"], ["indicator-19-mfi", "MFI"], ["indicator-20-parabolic-sar", "파라볼릭 SAR"], ["indicator-21-vwap", "VWAP"], ["indicator-22-keltner", "켈트너 채널"], ["indicator-23-donchian", "돈치안 채널"], ["indicator-24-williams-r", "윌리엄스 %R"], ["indicator-25-momentum", "모멘텀"], ["indicator-26-trix", "TRIX"], ["indicator-27-psychological-line", "투자심리선"], ["indicator-28-volume-ratio", "VR"], ["indicator-29-chaikin", "차이킨"], ["indicator-30-supertrend", "슈퍼트렌드"], ["indicator-31-fibonacci", "피보나치"], ["indicator-32-aroon", "아룬"], ["indicator-33-heikin-ashi", "하이킨아시"], ["indicator-34-three-line-break", "삼선전환도"], ["indicator-35-vix", "VIX"]];
/* 글 위에 뜨는 플레이리스트 팝업. 영상은 각 글 폴더의 pl.mp4 */
(function () {
  var s = document.currentScript, L = window.PL_LIST || [], slug = location.pathname.split("/").filter(Boolean).pop();
  var i = L.findIndex(function (x) { return x[0] === slug; }), next = i >= 0 ? L[(i + 1) % L.length] : null;
  var KEY = "pl-hide", today = new Date().toLocaleDateString("sv"), hidden = false;
  try { hidden = localStorage.getItem(KEY) === today; } catch (e) {}
  var css = document.createElement("style");
  css.textContent = '.pl-bg{position:fixed;inset:0;z-index:999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);padding:12px;animation:pl-in .25s}' +
    '@keyframes pl-in{from{opacity:0}}.pl-box{--w:min(92vw,400px,calc((100dvh - 84px)*9/16));width:var(--w);border-radius:18px;overflow:hidden;background:#141312;box-shadow:0 24px 70px rgba(0,0,0,.6);font-family:Pretendard,-apple-system,sans-serif}' +
    '.pl-top video{cursor:pointer}.pl-v{position:relative;aspect-ratio:9/16;background:#141312}.pl-v video{display:block;width:100%;height:100%;object-fit:cover;cursor:pointer}' +
    '.pl-top button,.pl-box button,.pl-box a.pl-n,.pl-open{font:inherit;border:0;cursor:pointer;text-decoration:none}' +
    '.pl-x{position:absolute;top:8px;right:8px;width:40px;height:40px;border-radius:50%;background:rgba(0,0,0,.5);color:#fff;font-size:20px!important;line-height:40px;padding:0}' +
    '.pl-s{position:absolute;top:8px;left:8px;height:40px;padding:0 14px;border-radius:20px;background:#28649E;color:#fff;font-size:14px!important;font-weight:700!important}.pl-s.on{background:rgba(0,0,0,.5)}' +
    '.pl-b{display:flex;height:48px;border-top:1px solid #2c2a28}.pl-b>*{flex:1;display:flex;align-items:center;justify-content:center;background:none;color:#b9b2a9;font-size:14px!important;white-space:nowrap;padding:0 4px}.pl-b>*+*{border-left:1px solid #2c2a28!important}.pl-b .pl-n{color:#fff;font-weight:700}' +
    '.pl-box :focus-visible{outline:2px solid #7fb4e6;outline-offset:-3px}.pl-open{display:inline-block;margin:0 0 1.4em;padding:10px 16px;border-radius:20px;background:#28649E;color:#fff;font-size:14px;font-weight:700}';
  document.head.appendChild(css);
  var bg = null, last = null, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // 글 맨 위에 붙은 영상
  var tv = document.querySelector(".pl-top video"), tb = null;
  function topPlay() { if (tv && !calm && !bg) { var p = tv.play(); if (p) p.catch(function () {}); } }
  if (tv) {
    tb = document.createElement("button"); tb.className = "pl-s"; tb.type = "button"; tv.parentNode.appendChild(tb);
    tv.onvolumechange = function () { tb.textContent = tv.muted ? "🔊 소리 켜기" : "🔇 끄기"; tb.classList.toggle("on", !tv.muted); }; tv.muted = true; tv.onvolumechange();
    tb.onclick = function () { tv.muted = !tv.muted; if (!tv.muted) { tv.currentTime = 0; tv.play(); } };
    tv.onclick = function () { tv.paused ? tv.play() : tv.pause(); };
  }
  function close(save) {
    if (!bg) return;
    if (save) try { localStorage.setItem(KEY, today); } catch (e) {}
    bg.querySelector("video").pause(); bg.remove(); bg = null; document.documentElement.style.overflow = "";
    document.removeEventListener("keydown", key); topPlay(); if (last && last.focus) last.focus();
  }
  function key(e) {
    if (e.key === "Escape") return close();
    if (e.key !== "Tab") return;
    var f = bg.querySelectorAll("button,a"), a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
  function open(sound) {
    if (bg) return;
    if (tv) { tv.pause(); tv.muted = true; }
    last = document.activeElement; bg = document.createElement("div"); bg.className = "pl-bg";
    bg.innerHTML = '<div class="pl-box" role="dialog" aria-modal="true" aria-label="이 글의 플레이리스트 영상"><div class="pl-v"><video src="pl.mp4" poster="pl.jpg" loop playsinline preload="auto"></video><button class="pl-s" type="button"></button><button class="pl-x" type="button" aria-label="닫기">✕</button></div>' +
      '<div class="pl-b"><button class="pl-t" type="button">오늘 하루 안 보기</button>' + (next ? '<a class="pl-n" href="/blog/' + next[0] + '/#pl">다음 곡 ▶</a>' : "") + '<button class="pl-c" type="button">글 읽기</button></div></div>';
    document.body.appendChild(bg); document.documentElement.style.overflow = "hidden"; document.addEventListener("keydown", key);
    var v = bg.querySelector("video"), b = bg.querySelector(".pl-s");
    function lab() { b.textContent = v.muted ? "🔊 소리 켜기" : "🔇 끄기"; b.classList.toggle("on", !v.muted); }
    v.muted = !sound; lab(); v.onvolumechange = lab;
    if (sound || !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var p = v.play(); if (p) p.catch(function () { v.muted = true; v.play().catch(function () {}); });
    }
    b.onclick = function () { v.muted = !v.muted; if (!v.muted) { v.currentTime = 0; v.play(); } };
    v.onclick = function () { v.paused ? v.play() : v.pause(); };
    bg.querySelector(".pl-x").onclick = bg.querySelector(".pl-c").onclick = function () { close(); };
    bg.querySelector(".pl-t").onclick = function () { close(true); };
    bg.onclick = function (e) { if (e.target === bg) close(); };
    bg.querySelector(".pl-x").focus({ preventScroll: true });
  }
  var d = document.querySelector("article .date"), o = document.createElement("button");
  o.className = "pl-open"; o.type = "button"; o.textContent = "♪ 이 글, 플리로 듣기"; o.onclick = function () { open(true); };
  if (d) d.after(o);
  if (location.hash === "#pl") open(true); else if (!hidden) open(false); else topPlay();
})();
