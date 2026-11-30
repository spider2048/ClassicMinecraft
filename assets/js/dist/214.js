var n = exports;
function r(e) {
  if (e.length === 1) {
    return "0" + e;
  } else {
    return e;
  }
}
function o(e) {
  var t = "";
  for (var i = 0; i < e.length; i++) {
    t += r(e[i].toString(16));
  }
  return t;
}
n.toArray = function (e, t) {
  if (Array.isArray(e)) {
    return e.slice();
  }
  if (!e) {
    return [];
  }
  var i = [];
  if (typeof e != "string") {
    for (var n = 0; n < e.length; n++) {
      i[n] = e[n] | 0;
    }
    return i;
  }
  if (t === "hex") {
    if ((e = e.replace(/[^a-z0-9]+/gi, "")).length % 2 != 0) {
      e = "0" + e;
    }
    n = 0;
    for (; n < e.length; n += 2) {
      i.push(parseInt(e[n] + e[n + 1], 16));
    }
  } else {
    for (n = 0; n < e.length; n++) {
      var r = e.charCodeAt(n);
      var o = r >> 8;
      var a = r & 255;
      if (o) {
        i.push(o, a);
      } else {
        i.push(a);
      }
    }
  }
  return i;
};
n.zero2 = r;
n.toHex = o;
n.encode = function (e, t) {
  if (t === "hex") {
    return o(e);
  } else {
    return e;
  }
};