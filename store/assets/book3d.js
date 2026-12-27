/* Rosol 3D flip book — Three.js. Real geometry: covers with thickness, spine,
   paper block, a turning page with vertex curl, directional light + ground shadow. */
(function () {
  if (!window.THREE) return;
  var canvas = document.getElementById("bk3d");
  if (!canvas) return;
  try { if (sessionStorage.getItem("rosol_book_css") === "1") { document.body.classList.add("css-fallback"); return; } } catch (e) {}
  var W = 2.05, H = 2.9, TURN = 0.78;         // page size, turn duration (s)
  var isMobile = window.matchMedia("(max-width:820px)").matches;
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: !isMobile, alpha: true, powerPreference: "high-performance" });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  if ("outputColorSpace" in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0.85, 4.9);
  camera.lookAt(0, 0.05, 0);

  scene.add(new THREE.AmbientLight(0xffe9cf, 0.98));
  var key = new THREE.DirectionalLight(0xffe8c0, 1.22);
  key.position.set(2.6, 4.2, 3.4);
  key.castShadow = true;
  key.shadow.mapSize.set(isMobile ? 512 : 1024, isMobile ? 512 : 1024);
  key.shadow.camera.near = 1; key.shadow.camera.far = 14;
  key.shadow.camera.left = -4; key.shadow.camera.right = 4;
  key.shadow.camera.top = 4; key.shadow.camera.bottom = -4;
  key.shadow.bias = -0.0007;
  scene.add(key);
  var rim = new THREE.DirectionalLight(0xc8956c, 0.55);
  rim.position.set(-3, 2, -2);
  scene.add(rim);

  var ground = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.ShadowMaterial({ opacity: 0.22 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -1.62; ground.receiveShadow = true;
  scene.add(ground);

  var book = new THREE.Group();
  book.rotation.x = 0.10;
  scene.add(book);

  var paperMat = new THREE.MeshStandardMaterial({ color: 0x12100c, roughness: 0.92 });
  var coverMat = new THREE.MeshStandardMaterial({ color: 0x14110c, roughness: 0.55, metalness: 0.12 });
  var edgeMat  = new THREE.MeshStandardMaterial({ color: 0x1a1610, roughness: 0.95 });

  // covers with real thickness + spine + paper block
  var cw = W + 0.10, ch = H + 0.10, ct = 0.05;
  [-1, 1].forEach(function (s) {
    var cover = new THREE.Mesh(new THREE.BoxGeometry(cw, ch, ct), coverMat);
    cover.position.set(s * cw / 2, 0, -0.075);
    cover.castShadow = true; cover.receiveShadow = true;
    book.add(cover);
  });
  var spine = new THREE.Mesh(new THREE.BoxGeometry(0.12, ch, 0.11), coverMat);
  spine.position.set(0, 0, -0.07); spine.castShadow = true; book.add(spine);

  var blockL = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.055), edgeMat);
  blockL.position.set(-W / 2 - 0.01, 0, -0.03); blockL.castShadow = true; blockL.receiveShadow = true;
  book.add(blockL);
  var blockR = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.055), edgeMat);
  blockR.position.set(W / 2 + 0.01, 0, -0.03); blockR.castShadow = true; blockR.receiveShadow = true;
  book.add(blockR);


  // gilt fore-edges (gold page gilding) — reads as an expensive bound book
  var gildMat = new THREE.MeshStandardMaterial({ color: 0xC9A24A, metalness: 0.9, roughness: 0.32 });
  [-1, 1].forEach(function (s) {
    var gild = new THREE.Mesh(new THREE.BoxGeometry(0.035, H, 0.075), gildMat);
    gild.position.set(s * (W + 0.017), 0, -0.028);
    gild.castShadow = false; gild.receiveShadow = true;
    book.add(gild);
  });

  // ---------- pages ----------
  var P = window.ROSOL_PRODUCTS || [], C = window.ROSOL_CATS || {};
  var order = Object.keys(C), byCat = {};
  P.forEach(function (p) { (byCat[p.cat] = byCat[p.cat] || []).push(p); });
  var pages = [{ t: "index" }, { t: "brand" }];
  order.forEach(function (k) {
    var arr = byCat[k] || [];
    pages.push({ t: "opening", cat: k, cover: arr[0] ? arr[0].img : "" });
    for (var i = 0; i < arr.length; i += 2) pages.push({ t: "designs", cat: k, items: arr.slice(i, i + 2) });
  });
  var spreads = Math.ceil(pages.length / 2);
  var idx = 0;

  var TW = 768, TH = 1088;
  var imgCache = {};
  function img(src) {
    if (!imgCache[src]) { var im = new Image(); im.src = src; imgCache[src] = im; }
    return imgCache[src];
  }
  function roundRect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function drawPage(p) {
    var cv = document.createElement("canvas"); cv.width = TW; cv.height = TH;
    var c = cv.getContext("2d"), rects = [];
    c.fillStyle = "#EDE3D0"; c.fillRect(0, 0, TW, TH);
    c.strokeStyle = "rgba(201,162,74,0.55)"; c.lineWidth = 3; c.strokeRect(2, 2, TW - 4, TH - 4);
    var vg = c.createLinearGradient(0, 0, TW, 0);
    vg.addColorStop(0, "rgba(90,72,44,0.16)"); vg.addColorStop(0.18, "rgba(120,100,66,0.03)");
    vg.addColorStop(0.82, "rgba(120,100,66,0.03)"); vg.addColorStop(1, "rgba(90,72,44,0.10)");
    c.fillStyle = vg; c.fillRect(0, 0, TW, TH);
    c.textAlign = "center"; c.direction = "rtl";
    var font = "600 30px 'El Messiri', 'Segoe UI', sans-serif";
    c.fillStyle = "#D9BC77"; c.font = font;
    if (p.t === "index") {
      c.fillText("الفهرس", TW / 2, 92);
      var y = 150, rowH = 118;
      order.forEach(function (k, i) {
        c.fillStyle = "#12100C"; roundRect(c, 54, y, TW - 108, rowH - 18, 16); c.fill();
        c.strokeStyle = "rgba(201,162,74,0.28)"; c.lineWidth = 2; roundRect(c, 54, y, TW - 108, rowH - 18, 16); c.stroke();
        c.fillStyle = "#F3EADA"; c.font = "600 34px 'El Messiri', sans-serif"; c.textAlign = "right";
        c.fillText(C[k], TW - 84, y + 58);
        c.fillStyle = "#A99B85"; c.font = "400 24px 'El Messiri', sans-serif";
        c.fillText((byCat[k] || []).length + " تصاميم", 84, y + 58); c.textAlign = "center";
        rects.push({ x0: 54 / TW, y0: 1 - (y + rowH - 18) / TH, x1: (TW - 54) / TW, y1: 1 - y / TH, cat: k });
        y += rowH;
      });
    } else if (p.t === "brand") {
      c.fillStyle = "#F3EADA"; c.font = "700 44px 'El Messiri', sans-serif";
      c.fillText("كتالوج التصاميم", TW / 2, TH / 2 - 60);
      c.fillStyle = "#A99B85"; c.font = "400 28px 'El Messiri', sans-serif";
      c.fillText("38 تصميم · سبع مناسبات", TW / 2, TH / 2 + 10);
      c.fillText("كل تصميم بيشتغل مع الباقات الثلاثة", TW / 2, TH / 2 + 58);
      c.fillText("من 300 ج.م", TW / 2, TH / 2 + 106);
    } else if (p.t === "opening") {
      var im0 = img(p.cover);
      if (im0.complete && im0.naturalWidth) {
        c.save(); roundRect(c, 46, 90, TW - 92, TH - 300, 18); c.clip();
        c.drawImage(im0, 46, 90, TW - 92, TH - 300); c.restore();
      }
      c.fillStyle = "rgba(11,10,8,0.55)"; roundRect(c, 46, 90, TW - 92, TH - 300, 18); c.fill();
      c.fillStyle = "#E4BE7B"; c.font = "700 64px 'El Messiri', serif";
      c.fillText(C[p.cat] || "", TW / 2, TH - 190);
      c.fillStyle = "#C9BFAE"; c.font = "400 30px 'El Messiri', sans-serif";
      c.fillText((byCat[p.cat] || []).length + " تصاميم", TW / 2, TH - 130);
      c.fillStyle = "rgba(201,162,74,0.65)"; c.fillRect(TW / 2 - 70, TH - 108, 140, 2);
    } else {
      c.fillText(C[p.cat] || "", TW / 2, 84);
      var cy = 118, chh = 420;
      (p.items || []).forEach(function (it, i) {
        c.fillStyle = "#12100C"; roundRect(c, 40, cy, TW - 80, chh, 18); c.fill();
        c.strokeStyle = "rgba(201,162,74,0.28)"; c.lineWidth = 2; roundRect(c, 40, cy, TW - 80, chh, 18); c.stroke();
        var im = img(it.img);
        if (im.complete && im.naturalWidth) {
          c.save(); roundRect(c, 40, cy, TW - 80, chh - 84, 18); c.clip();
          c.drawImage(im, 40, cy, TW - 80, chh - 84); c.restore();
        }
        c.fillStyle = "#F3EADA"; c.font = "600 28px 'El Messiri', sans-serif"; c.textAlign = "right";
        c.fillText(it.name, TW - 62, cy + chh - 40);
        c.fillStyle = "#D9BC77"; c.font = "600 24px 'El Messiri', sans-serif"; c.textAlign = "left";
        c.fillText("من 300 ج.م", 62, cy + chh - 40); c.textAlign = "center";
        rects.push({ x0: 40 / TW, y0: 1 - (cy + chh) / TH, x1: (TW - 40) / TW, y1: 1 - cy / TH, id: it.id });
        cy += chh + 26;
      });
    }
    return { tex: new THREE.CanvasTexture(cv), rects: rects, page: p };
  }

  var texCache = {};
  function preload() {
    var urls = {};
    P.forEach(function (p) { urls[p.img] = 1; });
    Object.keys(urls).forEach(function (u) {
      var im = img(u);
      im.onload = function () { redrawAll(); };
    });
  }
  function redrawAll() {
    Object.keys(texCache).forEach(function (k) {
      var i = +k, p = pages[i];
      if (!p || p.t !== "designs") return;
      var ob = texCache[i]; texCache[i] = drawPage(p);
      if (ob) ob.tex.dispose();
      if (i === idx * 2 && staticR) { staticR.material.map = texCache[i].tex; staticR.material.needsUpdate = true; }
      if (i === idx * 2 + 1 && staticL) { staticL.material.map = texCache[i].tex; staticL.material.needsUpdate = true; }
    });
  }
  function pageObj(i) {
    if (i < 0 || i >= pages.length) return null;
    if (!texCache[i]) texCache[i] = drawPage(pages[i]);
    return texCache[i];
  }
  // redraw a page once its images finish loading
  function refresh(i) {
    var p = pages[i]; if (!p) return;
    if (p.t === "designs") {
      var pending = p.items.some(function (it) { var im = img(it.img); return !(im.complete && im.naturalWidth); });
      if (pending) {
        var ob = texCache[i];
        texCache[i] = drawPage(p);
        if (ob) ob.tex.dispose();
        if (i === idx * 2 && staticR) staticR.material.map = texCache[i].tex, staticR.material.needsUpdate = true;
        if (i === idx * 2 + 1 && staticL) staticL.material.map = texCache[i].tex, staticL.material.needsUpdate = true;
        setTimeout(function () { refresh(i); }, 220);
      }
    }
  }


  // ---------- closed cover (hinged) ----------
  function coverTexture() {
    var cv = document.createElement("canvas"); cv.width = TW; cv.height = TH;
    var c = cv.getContext("2d");
    var g = c.createLinearGradient(0, 0, TW, TH);
    g.addColorStop(0, "#141008"); g.addColorStop(.5, "#0B0A08"); g.addColorStop(1, "#161109");
    c.fillStyle = g; c.fillRect(0, 0, TW, TH);
    c.strokeStyle = "rgba(201,162,74,0.55)"; c.lineWidth = 6; c.strokeRect(26, 26, TW - 52, TH - 52);
    c.strokeStyle = "rgba(201,162,74,0.25)"; c.lineWidth = 2; c.strokeRect(44, 44, TW - 88, TH - 88);
    c.textAlign = "center"; c.direction = "rtl";
    c.fillStyle = "#E4BE7B"; c.font = "700 92px 'El Messiri', serif";
    c.fillText("ROSOL", TW / 2, TH / 2 - 40);
    c.fillStyle = "rgba(201,162,74,0.75)"; c.fillRect(TW / 2 - 90, TH / 2 - 4, 180, 2);
    c.fillStyle = "#C9BFAE"; c.font = "400 34px 'El Messiri', sans-serif";
    c.fillText("كتالوج التصاميم", TW / 2, TH / 2 + 70);
    c.fillStyle = "rgba(201,162,74,0.85)"; c.font = "600 30px 'El Messiri', sans-serif";
    c.fillText("افتح عالم Rosol", TW / 2, TH - 140);
    var tex = new THREE.CanvasTexture(cv); return tex;
  }
  var coverGroup = new THREE.Group();
  coverGroup.position.set(0, 0, 0.05);
  var coverFace = new THREE.Mesh(new THREE.PlaneGeometry(cw, ch), new THREE.MeshStandardMaterial({ map: coverTexture(), roughness: 0.42, metalness: 0.38 }));
  coverFace.position.set(cw / 2, 0, 0.002);
  coverFace.castShadow = true;
  var coverBack = new THREE.Mesh(new THREE.PlaneGeometry(cw, ch), new THREE.MeshStandardMaterial({ color: 0x0f0d09, roughness: 0.6 }));
  coverBack.rotation.y = Math.PI; coverBack.position.set(cw / 2, 0, -0.002);
  coverGroup.add(coverFace); coverGroup.add(coverBack);
  book.add(coverGroup);

  var opened = false, coverAnim = 0;
  function openCover() {
    if (opened) return; opened = true;
    document.body.classList.add("book-open");
    setSpread();
  }

  var pageGeo = new THREE.PlaneGeometry(W, H, 1, 1);
  var staticL = new THREE.Mesh(pageGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94 }));
  staticL.position.set(-W / 2 - 0.01, 0, 0.035); staticL.receiveShadow = true; book.add(staticL);
  var staticR = new THREE.Mesh(pageGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94 }));
  staticR.position.set(W / 2 + 0.01, 0, 0.035); staticR.receiveShadow = true; book.add(staticR);

  function setSpread() {
    var r = pageObj(idx * 2), l = pageObj(idx * 2 + 1);
    var show = opened;
    var narrowNow = canvas.clientWidth / Math.max(1, canvas.clientHeight) < 1.05;
    staticR.visible = !!r && show; staticL.visible = !!l && show && !narrowNow;
    if (r) { staticR.material.map = r.tex; staticR.material.needsUpdate = true; }
    if (l) { staticL.material.map = l.tex; staticL.material.needsUpdate = true; }
    refresh(idx * 2); refresh(idx * 2 + 1);
  }
  setSpread();
  setTimeout(preload, 400);

  // ---------- turning page ----------
  var turnGeo = new THREE.PlaneGeometry(W, H, isMobile ? 26 : 44, 2);
  var turnFront = new THREE.Mesh(turnGeo, new THREE.MeshStandardMaterial({ map: null, roughness: 0.95, side: THREE.FrontSide }));
  var turnBack  = new THREE.Mesh(turnGeo, new THREE.MeshStandardMaterial({ map: null, roughness: 0.95, side: THREE.BackSide }));
  var turnGroup = new THREE.Group();
  var frontWrap = new THREE.Group(), backWrap = new THREE.Group();
  frontWrap.add(turnFront); backWrap.add(turnBack); backWrap.rotation.y = Math.PI;
  turnGroup.add(frontWrap); turnGroup.add(backWrap);
  turnGroup.position.set(0, 0, 0.042);
  turnGroup.visible = false;
  book.add(turnGroup);

  var turning = false, tProg = 0, tDir = 1, baseGeo = turnGeo.attributes.position.array.slice(0);

  function curl(prog) {
    var pos = turnGeo.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var x = baseGeo[i * 3], y = baseGeo[i * 3 + 1];
      var u = (x + W / 2) / W;                       // 0 at spine side of the sheet
      var bend = Math.sin(u * Math.PI) * Math.sin(prog * Math.PI);
      pos.setZ(i, bend * 0.15);
      pos.setY(i, y - bend * 0.03);
    }
    pos.needsUpdate = true;
  }

  function startTurn(dir) {
    if (turning) return;
    var ni = idx + dir;
    if (ni < 0 || ni >= spreads) return;
    var f = dir > 0 ? pageObj(idx * 2) : pageObj(ni * 2);
    var b = dir > 0 ? pageObj(ni * 2 + 1) : pageObj(idx * 2 + 1);
    if (!f && !b) return;
    turnFront.material.map = f ? f.tex : null; turnFront.material.needsUpdate = true;
    turnBack.material.map = b ? b.tex : null; turnBack.material.needsUpdate = true;
    turnFront.material.color.set(f ? 0xffffff : 0x12100c);
    turnBack.material.color.set(b ? 0xffffff : 0x12100c);
    tDir = dir; tProg = 0; turning = true;
    playSfx("page");
    turnGroup.visible = true;
    turnGroup.rotation.y = dir > 0 ? 0 : -Math.PI;
    // swap the static spread immediately so the page underneath is already the new one
    idx = ni; setSpread();
  }

  var camTarget = { z: 4.9, y: 0.85 };
  function zoomTo(z, y) { camTarget.z = z; camTarget.y = y; }
  var clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    var dt = Math.min(clock.getDelta(), 0.12);
    if (opened) {
      if (coverAnim < 1) {
        coverAnim = Math.min(1, coverAnim + dt / 1.6);
        var ce = coverAnim < 0.72 ? Math.pow(coverAnim / 0.72, 2.2) * 0.86 : 0.86 + (1 - Math.pow(1 - (coverAnim - 0.72) / 0.28, 2)) * 0.125;
        coverGroup.rotation.y = -Math.PI * 0.985 * ce;
      }
      if (coverAnim >= 0.97 && coverGroup.visible) coverGroup.visible = false;
    }
    var narrow = canvas.clientWidth / canvas.clientHeight < 1.05;
    var tz = narrow ? 2.95 : camTarget.z;
    camera.position.z += (tz - camera.position.z) * Math.min(1, dt * 4);
    camera.position.y += (camTarget.y - camera.position.y) * Math.min(1, dt * 4);
    camera.lookAt(0, 0.05, 0);
    if (turning) {
      tProg += dt / TURN;
      var p = Math.min(tProg, 1);
      var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;   // easeInOutQuad
      turnGroup.rotation.y = (tDir > 0 ? -Math.PI : 0) * (tDir > 0 ? e : 1 - e);
      curl(Math.min(1, Math.max(0, p)));
      turnFront.material.opacity = 1; turnBack.material.opacity = 1;
      turnFront.material.transparent = turnBack.material.transparent = false;
      if (p >= 1) { turning = false; turnGroup.visible = false; saveState(); }
    }
    renderer.render(scene, camera);
    perfTick();
  }

  function resize() {
    var r = canvas.getBoundingClientRect();
    var w = Math.max(320, r.width), h = Math.max(300, r.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    var narrow = w / h < 1.05;
    if (narrow) {
      camera.position.set(0, 0.72, 2.95);
      book.position.x = -(W / 2 + 0.01);
      staticL.visible = false;
    } else {
      camera.position.set(0, 0.85, 4.9);
      book.position.x = 0;
    }
    camera.lookAt(0, 0.05, 0);
    camera.updateProjectionMatrix();
  }
  var forceFull = /(?:^|[?&])full3d=1/.test(location.search);
  var perf = { n: 0, t0: 0, slow: false };
  function perfTick() {
    if (perf.slow) return;
    if (!perf.t0) { perf.t0 = performance.now(); return; }
    perf.n++;
    if (perf.n === 60) {
      var fps = 60 / ((performance.now() - perf.t0) / 1000);
      if (fps < 20 && !forceFull) {
        perf.slow = true;
        document.body.classList.remove("has3d", "book-open");
        document.body.classList.add("css-fallback");
        try { sessionStorage.setItem("rosol_book_css", "1"); } catch (e) {}
      }
    }
  }
  var audio = { page: null, cover: null, muted: false, ready: false };
  function initAudio() {
    if (audio.ready) return;
    audio.page = new Audio("assets/sfx/page.mp3");
    audio.cover = new Audio("assets/sfx/cover.mp3");
    [audio.page, audio.cover].forEach(function (a) { a.preload = "auto"; a.volume = 0.45; });
    audio.ready = true;
  }
  function playSfx(kind) {
    if (audio.muted) return;
    initAudio();
    var a = kind === "cover" ? audio.cover : audio.page;
    try { a.currentTime = 0; var pr = a.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
  }
  window.RosolSound = { mute: function (m) { audio.muted = !!m; try { localStorage.setItem("rosol_mute", m ? "1" : "0"); } catch (e) {} },
    get muted() { return audio.muted; } };
  try { if (localStorage.getItem("rosol_mute") === "1") audio.muted = true; } catch (e) {}
  document.body.classList.add("has3d");
  window.addEventListener("resize", resize);
  requestAnimationFrame(resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  resize(); animate();

  // ---------- input ----------
  var ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hit(ev) {
    var r = canvas.getBoundingClientRect();
    ndc.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
    ndc.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(ndc, camera);
    var targets = [staticR, staticL].filter(function (m) { return m.visible; });
    var hits = ray.intersectObjects(targets, false);
    if (!hits.length) return null;
    var h = hits[0], uv = h.uv;
    var pageIdx = (h.object === staticR) ? idx * 2 : idx * 2 + 1;
    var ob = texCache[pageIdx]; if (!ob) return null;
    for (var i = 0; i < ob.rects.length; i++) {
      var t = ob.rects[i];
      if (uv.x >= t.x0 && uv.x <= t.x1 && uv.y >= t.y0 && uv.y <= t.y1) return t;
    }
    return { edge: true, x: ndc.x };
  }
  canvas.addEventListener("click", function (ev) {
    if (!opened) { openCover(); return; }
    var t = hit(ev); if (!t) return;
    if (t.id) { location.href = "preview.html?id=" + encodeURIComponent(t.id); return; }
    if (t.cat) {
      for (var i = 0; i < pages.length; i++) {
        if (pages[i].t === "designs" && pages[i].cat === t.cat) {
          var target = Math.floor(i / 2);
          var steps = target - idx;
          if (steps === 0) return;
          var dir = steps > 0 ? 1 : -1;
          (function step() {
            if (Math.abs(target - idx) === 0) return;
            startTurn(dir);
            setTimeout(step, TURN * 1000 + 60);
          })();
          return;
        }
      }
    }
    if (t.edge) startTurn(t.x < 0 ? 1 : -1);
  });
  canvas.addEventListener("pointermove", function (ev) {
    var t = hit(ev);
    canvas.style.cursor = (t && (t.id || t.cat || t.edge)) ? "pointer" : "default";
  });
  // swipe
  var sx = null;
  canvas.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  canvas.addEventListener("touchend", function (e) {
    if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 45) startTurn(dx < 0 ? 1 : -1);
  }, { passive: true });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") startTurn(1);
    if (e.key === "ArrowRight") startTurn(-1);
  });

  function jumpToCat(cat) {
    for (var i = 0; i < pages.length; i++) {
      if (pages[i].t === "designs" && pages[i].cat === cat) {
        zoomTo(4.55, 0.80);
        idx = Math.floor(i / 2);
        turning = false; turnGroup.visible = false;
        setSpread(); saveState();
        setTimeout(function () { zoomTo(4.9, 0.85); }, 700);
        return;
      }
    }
  }
  function saveState() { try { sessionStorage.setItem("rosol_book_spread", String(idx)); sessionStorage.setItem("rosol_book_open", opened ? "1" : "0"); } catch (e) {} }
  function dockTabs() {
    var tb = document.getElementById("bktabs"); if (!tb) return;
    if (window.innerWidth <= 820) { tb.style.left = ""; return; }
    var r = canvas.getBoundingClientRect(), pr = (tb.offsetParent || document.body).getBoundingClientRect();
    if (!r.width) return;
    tb.style.insetInlineStart = "auto"; tb.style.right = "auto";
    tb.style.left = Math.round(r.left - pr.left + r.width * 0.845) + "px";
  }
  window.addEventListener("resize", dockTabs);
  setInterval(dockTabs, 800);
  window.RosolBook3DNav = { jumpToCat: jumpToCat, toIndex: function () { zoomTo(4.9, 0.85); var d = idx > 0 ? -1 : 1; (function s() { if (idx === 0) { saveState(); return; } startTurn(-1); setTimeout(s, TURN * 1000 + 40); })(); }, open: openCover };
  try {
    if (sessionStorage.getItem("rosol_book_open") === "1") { openCover(); coverAnim = 1; coverGroup.visible = false; coverGroup.rotation.y = -Math.PI * 0.985; }
    var sv = parseInt(sessionStorage.getItem("rosol_book_spread") || "0", 10);
    if (sv > 0 && sv < spreads) { idx = sv; setSpread(); }
  } catch (e) {}
  window.__dbg = function(){ return {pages: pages.length, spread: idx, total: spreads, visR: staticR.visible, visL: staticL.visible, mapR: !!(staticR.material&&staticR.material.map), tex: (staticR.material&&staticR.material.map)?[staticR.material.map.image.width,staticR.material.map.image.height]:null, canvas:[canvas.width,canvas.height], cw: canvas.getBoundingClientRect().width}; };
  window.RosolBook3D = { next: function () { startTurn(1); }, prev: function () { startTurn(-1); },
    get page() { return idx + 1; }, get total() { return spreads; }, ready: true };
})();
