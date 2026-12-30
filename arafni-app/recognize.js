/* عرفني · Arafni — التعرّف على القطع الأثرية من الصورة
   بصمة صورة محلية في المتصفح: dHash + aHash على صورة رمادية، والمقارنة بمسافة هامينج.
   لا سيرفر ولا موديل خارجي. نجرّب الصورة كما هي، ومائلة قليلًا ±٣°، ومقصوصة من المركز،
   ونأخذ أقرب مسافة، حتى تتحمل اختلاف يد التصوير. */
(function () {
  var TH_D = 14, TH_A = 14;   // عتبة التشابه: أقصى مسافة مقبولة لكل بصمة (من ٦٤)

  function draw(img, size, inset, deg) {
    var c = document.createElement('canvas');
    c.width = size; c.height = size;
    var x = c.getContext('2d');
    var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
    var s = Math.min(w, h) * (inset || 1);
    if (deg) { x.translate(size / 2, size / 2); x.rotate(deg * Math.PI / 180); x.translate(-size / 2, -size / 2); }
    x.drawImage(img, (w - s) / 2, (h - s) / 2, s, s, 0, 0, size, size);
    return c;
  }

  function gray(img, size, inset, deg) {
    var c = draw(img, size, inset, deg);
    var d = c.getContext('2d').getImageData(0, 0, size, size).data;
    var g = new Float32Array(size * size);
    for (var i = 0, p = 0; i < d.length; i += 4, p++) {
      g[p] = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    }
    return g;
  }

  function dHash(img, inset, deg) {
    var g = gray(img, 9, inset, deg), bits = '';
    for (var y = 0; y < 8; y++) for (var x = 0; x < 8; x++) bits += (g[y * 9 + x] > g[y * 9 + x + 1]) ? '1' : '0';
    return bits;
  }
  function aHash(img, inset, deg) {
    var g = gray(img, 8, inset, deg), sum = 0, i;
    for (i = 0; i < 64; i++) sum += g[i];
    var m = sum / 64, bits = '';
    for (i = 0; i < 64; i++) bits += (g[i] > m) ? '1' : '0';
    return bits;
  }
  function hex(bits) {
    var s = '';
    for (var i = 0; i < bits.length; i += 4) s += parseInt(bits.substr(i, 4), 2).toString(16);
    return s;
  }
  function unhex(h) {
    var s = '';
    for (var i = 0; i < h.length; i++) s += ('000' + parseInt(h[i], 16).toString(2)).slice(-4);
    return s;
  }
  function ham(a, b) { var n = 0; for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) n++; return n; }

  /* بصمة واحدة، بالطريقة نفسها التي حُسبت بها بصمات المكتبة */
  function hashImage(img) { return { d: hex(dHash(img, 1, 0)), a: hex(aHash(img, 1, 0)) }; }

  /* بصمات محاولة التعرّف: كما هي، مائلة ±٣°، ومقصوصة ٨٥٪ من المركز */
  function queryHashes(img) {
    var v = [0, -3, 3, -5, 5], out = [], i;
    for (i = 0; i < v.length; i++) {
      out.push({ d: hex(dHash(img, 1, v[i])), a: hex(aHash(img, 1, v[i])) });
    }
    out.push({ d: hex(dHash(img, 0.85, 0)), a: hex(aHash(img, 0.85, 0)) });
    out.push({ d: hex(dHash(img, 0.72, 0)), a: hex(aHash(img, 0.72, 0)) });
    return out;
  }

  function bestMatch(qh, lib) {
    var best = null, bd = 99, ba = 99;
    for (var i = 0; i < lib.length; i++) {
      var it = lib[i], ld = unhex(it.dh), la = unhex(it.ah);
      for (var j = 0; j < qh.length; j++) {
        var d = ham(unhex(qh[j].d), ld), a = ham(unhex(qh[j].a), la);
        if (d < bd || (d === bd && a < ba)) { bd = d; ba = a; best = it; }
      }
    }
    return { item: best, d: bd, a: ba, ok: !!(best && bd <= TH_D && ba <= TH_A) };
  }

  window.RECOG = { hashImage: hashImage, queryHashes: queryHashes, bestMatch: bestMatch, TH_D: TH_D, TH_A: TH_A };
})();
