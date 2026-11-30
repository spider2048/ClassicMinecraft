var n = require("./inherits.js");
var r = require("./buffer-browser.js").Buffer;
var o = require("./asn1-api.js");
var a = o.base;
var s = o.constants.der;
function c(e) {
  this.enc = "der";
  this.name = e.name;
  this.entity = e;
  this.tree = new u();
  this.tree._init(e.body);
}
function u(e) {
  a.Node.call(this, "der", e);
}
function l(e) {
  if (e < 10) {
    return "0" + e;
  } else {
    return e;
  }
}
module.exports = c;
c.prototype.encode = function (e, t) {
  return this.tree._encode(e, t).join();
};
n(u, a.Node);
u.prototype._encodeComposite = function (e, t, i, n) {
  var o;
  var a = function (e, t, i, n) {
    var r;
    if (e === "seqof") {
      e = "seq";
    } else if (e === "setof") {
      e = "set";
    }
    if (s.tagByName.hasOwnProperty(e)) {
      r = s.tagByName[e];
    } else {
      if (typeof e != "number" || (e | 0) !== e) {
        return n.error("Unknown tag: " + e);
      }
      r = e;
    }
    if (r >= 31) {
      return n.error("Multi-octet tag encoding unsupported");
    }
    if (!t) {
      r |= 32;
    }
    return r |= s.tagClassByName[i || "universal"] << 6;
  }(e, t, i, this.reporter);
  if (n.length < 128) {
    (o = new r(2))[0] = a;
    o[1] = n.length;
    return this._createEncoderBuffer([o, n]);
  }
  var c = 1;
  for (var u = n.length; u >= 256; u >>= 8) {
    c++;
  }
  (o = new r(2 + c))[0] = a;
  o[1] = c | 128;
  u = 1 + c;
  for (var l = n.length; l > 0; u--, l >>= 8) {
    o[u] = l & 255;
  }
  return this._createEncoderBuffer([o, n]);
};
u.prototype._encodeStr = function (e, t) {
  if (t === "bitstr") {
    return this._createEncoderBuffer([e.unused | 0, e.data]);
  }
  if (t === "bmpstr") {
    var i = new r(e.length * 2);
    for (var n = 0; n < e.length; n++) {
      i.writeUInt16BE(e.charCodeAt(n), n * 2);
    }
    return this._createEncoderBuffer(i);
  }
  if (t === "numstr") {
    if (this._isNumstr(e)) {
      return this._createEncoderBuffer(e);
    } else {
      return this.reporter.error("Encoding of string type: numstr supports only digits and space");
    }
  } else if (t === "printstr") {
    if (this._isPrintstr(e)) {
      return this._createEncoderBuffer(e);
    } else {
      return this.reporter.error("Encoding of string type: printstr supports only latin upper and lower case letters, digits, space, apostrophe, left and rigth parenthesis, plus sign, comma, hyphen, dot, slash, colon, equal sign, question mark");
    }
  } else if (/str$/.test(t)) {
    return this._createEncoderBuffer(e);
  } else if (t === "objDesc") {
    return this._createEncoderBuffer(e);
  } else {
    return this.reporter.error("Encoding of string type: " + t + " unsupported");
  }
};
u.prototype._encodeObjid = function (e, t, i) {
  if (typeof e == "string") {
    if (!t) {
      return this.reporter.error("string objid given, but no values map found");
    }
    if (!t.hasOwnProperty(e)) {
      return this.reporter.error("objid not found in values map");
    }
    e = t[e].split(/[\s\.]+/g);
    for (var n = 0; n < e.length; n++) {
      e[n] |= 0;
    }
  } else if (Array.isArray(e)) {
    e = e.slice();
    for (n = 0; n < e.length; n++) {
      e[n] |= 0;
    }
  }
  if (!Array.isArray(e)) {
    return this.reporter.error("objid() should be either array or string, got: " + JSON.stringify(e));
  }
  if (!i) {
    if (e[1] >= 40) {
      return this.reporter.error("Second objid identifier OOB");
    }
    e.splice(0, 2, e[0] * 40 + e[1]);
  }
  var o = 0;
  for (n = 0; n < e.length; n++) {
    var a = e[n];
    for (o++; a >= 128; a >>= 7) {
      o++;
    }
  }
  var s = new r(o);
  var c = s.length - 1;
  for (n = e.length - 1; n >= 0; n--) {
    a = e[n];
    for (s[c--] = a & 127; (a >>= 7) > 0;) {
      s[c--] = a & 127 | 128;
    }
  }
  return this._createEncoderBuffer(s);
};
u.prototype._encodeTime = function (e, t) {
  var i;
  var n = new Date(e);
  if (t === "gentime") {
    i = [l(n.getFullYear()), l(n.getUTCMonth() + 1), l(n.getUTCDate()), l(n.getUTCHours()), l(n.getUTCMinutes()), l(n.getUTCSeconds()), "Z"].join("");
  } else if (t === "utctime") {
    i = [l(n.getFullYear() % 100), l(n.getUTCMonth() + 1), l(n.getUTCDate()), l(n.getUTCHours()), l(n.getUTCMinutes()), l(n.getUTCSeconds()), "Z"].join("");
  } else {
    this.reporter.error("Encoding " + t + " time is not supported yet");
  }
  return this._encodeStr(i, "octstr");
};
u.prototype._encodeNull = function () {
  return this._createEncoderBuffer("");
};
u.prototype._encodeInt = function (e, t) {
  if (typeof e == "string") {
    if (!t) {
      return this.reporter.error("String int or enum given, but no values map");
    }
    if (!t.hasOwnProperty(e)) {
      return this.reporter.error("Values map doesn't contain: " + JSON.stringify(e));
    }
    e = t[e];
  }
  if (typeof e != "number" && !r.isBuffer(e)) {
    var i = e.toArray();
    if (!e.sign && i[0] & 128) {
      i.unshift(0);
    }
    e = new r(i);
  }
  if (r.isBuffer(e)) {
    var n = e.length;
    if (e.length === 0) {
      n++;
    }
    var o = new r(n);
    e.copy(o);
    if (e.length === 0) {
      o[0] = 0;
    }
    return this._createEncoderBuffer(o);
  }
  if (e < 128) {
    return this._createEncoderBuffer(e);
  }
  if (e < 256) {
    return this._createEncoderBuffer([0, e]);
  }
  n = 1;
  for (var a = e; a >= 256; a >>= 8) {
    n++;
  }
  for (a = (o = new Array(n)).length - 1; a >= 0; a--) {
    o[a] = e & 255;
    e >>= 8;
  }
  if (o[0] & 128) {
    o.unshift(0);
  }
  return this._createEncoderBuffer(new r(o));
};
u.prototype._encodeBool = function (e) {
  return this._createEncoderBuffer(e ? 255 : 0);
};
u.prototype._use = function (e, t) {
  if (typeof e == "function") {
    e = e(t);
  }
  return e._getEncoder("der").tree;
};
u.prototype._skipDefault = function (e, t, i) {
  var n;
  var r = this._baseState;
  if (r.default === null) {
    return false;
  }
  var o = e.join();
  if (r.defaultBuffer === undefined) {
    r.defaultBuffer = this._encodeValue(r.default, t, i).join();
  }
  if (o.length !== r.defaultBuffer.length) {
    return false;
  }
  for (n = 0; n < o.length; n++) {
    if (o[n] !== r.defaultBuffer[n]) {
      return false;
    }
  }
  return true;
};