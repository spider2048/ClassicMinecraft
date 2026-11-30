var n = require("./inherits.js");
var r = require("./asn1-api.js");
var o = r.base;
var a = r.bignum;
var s = r.constants.der;
function c(e) {
  this.enc = "der";
  this.name = e.name;
  this.entity = e;
  this.tree = new u();
  this.tree._init(e.body);
}
function u(e) {
  o.Node.call(this, "der", e);
}
function l(e, t) {
  var i = e.readUInt8(t);
  if (e.isError(i)) {
    return i;
  }
  var n = s.tagClass[i >> 6];
  var r = (i & 32) == 0;
  if ((i & 31) == 31) {
    var o = i;
    for (i = 0; (o & 128) == 128;) {
      o = e.readUInt8(t);
      if (e.isError(o)) {
        return o;
      }
      i <<= 7;
      i |= o & 127;
    }
  } else {
    i &= 31;
  }
  return {
    cls: n,
    primitive: r,
    tag: i,
    tagStr: s.tag[i]
  };
}
function h(e, t, i) {
  var n = e.readUInt8(i);
  if (e.isError(n)) {
    return n;
  }
  if (!t && n === 128) {
    return null;
  }
  if ((n & 128) == 0) {
    return n;
  }
  var r = n & 127;
  if (r > 4) {
    return e.error("length octect is too long");
  }
  n = 0;
  for (var o = 0; o < r; o++) {
    n <<= 8;
    var a = e.readUInt8(i);
    if (e.isError(a)) {
      return a;
    }
    n |= a;
  }
  return n;
}
module.exports = c;
c.prototype.decode = function (e, t) {
  if (!(e instanceof o.DecoderBuffer)) {
    e = new o.DecoderBuffer(e, t);
  }
  return this.tree._decode(e, t);
};
n(u, o.Node);
u.prototype._peekTag = function (e, t, i) {
  if (e.isEmpty()) {
    return false;
  }
  var n = e.save();
  var r = l(e, "Failed to peek tag: \"" + t + "\"");
  if (e.isError(r)) {
    return r;
  } else {
    e.restore(n);
    return r.tag === t || r.tagStr === t || r.tagStr + "of" === t || i;
  }
};
u.prototype._decodeTag = function (e, t, i) {
  var n = l(e, "Failed to decode tag of \"" + t + "\"");
  if (e.isError(n)) {
    return n;
  }
  var r = h(e, n.primitive, "Failed to get length of \"" + t + "\"");
  if (e.isError(r)) {
    return r;
  }
  if (!i && n.tag !== t && n.tagStr !== t && n.tagStr + "of" !== t) {
    return e.error("Failed to match tag: \"" + t + "\"");
  }
  if (n.primitive || r !== null) {
    return e.skip(r, "Failed to match body of: \"" + t + "\"");
  }
  var o = e.save();
  var a = this._skipUntilEnd(e, "Failed to skip indefinite length body: \"" + this.tag + "\"");
  if (e.isError(a)) {
    return a;
  } else {
    r = e.offset - o.offset;
    e.restore(o);
    return e.skip(r, "Failed to match body of: \"" + t + "\"");
  }
};
u.prototype._skipUntilEnd = function (e, t) {
  while (true) {
    var i = l(e, t);
    if (e.isError(i)) {
      return i;
    }
    var n;
    var r = h(e, i.primitive, t);
    if (e.isError(r)) {
      return r;
    }
    n = i.primitive || r !== null ? e.skip(r) : this._skipUntilEnd(e, t);
    if (e.isError(n)) {
      return n;
    }
    if (i.tagStr === "end") {
      break;
    }
  }
};
u.prototype._decodeList = function (e, t, i, n) {
  var r = [];
  while (!e.isEmpty()) {
    var o = this._peekTag(e, "end");
    if (e.isError(o)) {
      return o;
    }
    var a = i.decode(e, "der", n);
    if (e.isError(a) && o) {
      break;
    }
    r.push(a);
  }
  return r;
};
u.prototype._decodeStr = function (e, t) {
  if (t === "bitstr") {
    var i = e.readUInt8();
    if (e.isError(i)) {
      return i;
    } else {
      return {
        unused: i,
        data: e.raw()
      };
    }
  }
  if (t === "bmpstr") {
    var n = e.raw();
    if (n.length % 2 == 1) {
      return e.error("Decoding of string type: bmpstr length mismatch");
    }
    var r = "";
    for (var o = 0; o < n.length / 2; o++) {
      r += String.fromCharCode(n.readUInt16BE(o * 2));
    }
    return r;
  }
  if (t === "numstr") {
    var a = e.raw().toString("ascii");
    if (this._isNumstr(a)) {
      return a;
    } else {
      return e.error("Decoding of string type: numstr unsupported characters");
    }
  }
  if (t === "octstr") {
    return e.raw();
  }
  if (t === "objDesc") {
    return e.raw();
  }
  if (t === "printstr") {
    var s = e.raw().toString("ascii");
    if (this._isPrintstr(s)) {
      return s;
    } else {
      return e.error("Decoding of string type: printstr unsupported characters");
    }
  }
  if (/str$/.test(t)) {
    return e.raw().toString();
  } else {
    return e.error("Decoding of string type: " + t + " unsupported");
  }
};
u.prototype._decodeObjid = function (e, t, i) {
  var n;
  var r = [];
  for (var o = 0; !e.isEmpty();) {
    var a = e.readUInt8();
    o <<= 7;
    o |= a & 127;
    if ((a & 128) == 0) {
      r.push(o);
      o = 0;
    }
  }
  if (a & 128) {
    r.push(o);
  }
  var s = r[0] / 40 | 0;
  var c = r[0] % 40;
  n = i ? r : [s, c].concat(r.slice(1));
  if (t) {
    var u = t[n.join(" ")];
    if (u === undefined) {
      u = t[n.join(".")];
    }
    if (u !== undefined) {
      n = u;
    }
  }
  return n;
};
u.prototype._decodeTime = function (e, t) {
  var i = e.raw().toString();
  if (t === "gentime") {
    var n = i.slice(0, 4) | 0;
    var r = i.slice(4, 6) | 0;
    var o = i.slice(6, 8) | 0;
    var a = i.slice(8, 10) | 0;
    var s = i.slice(10, 12) | 0;
    var c = i.slice(12, 14) | 0;
  } else {
    if (t !== "utctime") {
      return e.error("Decoding " + t + " time is not supported yet");
    }
    n = i.slice(0, 2) | 0;
    r = i.slice(2, 4) | 0;
    o = i.slice(4, 6) | 0;
    a = i.slice(6, 8) | 0;
    s = i.slice(8, 10) | 0;
    c = i.slice(10, 12) | 0;
    n = n < 70 ? 2000 + n : 1900 + n;
  }
  return Date.UTC(n, r - 1, o, a, s, c, 0);
};
u.prototype._decodeNull = function (e) {
  return null;
};
u.prototype._decodeBool = function (e) {
  var t = e.readUInt8();
  if (e.isError(t)) {
    return t;
  } else {
    return t !== 0;
  }
};
u.prototype._decodeInt = function (e, t) {
  var i = e.raw();
  var n = new a(i);
  if (t) {
    n = t[n.toString(10)] || n;
  }
  return n;
};
u.prototype._use = function (e, t) {
  if (typeof e == "function") {
    e = e(t);
  }
  return e._getDecoder("der").tree;
};