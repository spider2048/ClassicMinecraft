function n(e) {
  return (n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
var r = require("./inherits.js");
var o = require("./asn1-base.js").Reporter;
var a = require("./buffer-browser.js").Buffer;
function s(e, t) {
  o.call(this, t);
  if (a.isBuffer(e)) {
    this.base = e;
    this.offset = 0;
    this.length = e.length;
  } else {
    this.error("Input not Buffer");
  }
}
function c(e, t) {
  if (Array.isArray(e)) {
    this.length = 0;
    this.value = e.map(function (e) {
      if (!(e instanceof c)) {
        e = new c(e, t);
      }
      this.length += e.length;
      return e;
    }, this);
  } else if (typeof e == "number") {
    if (!(e >= 0) || !(e <= 255)) {
      return t.error("non-byte EncoderBuffer value");
    }
    this.value = e;
    this.length = 1;
  } else if (typeof e == "string") {
    this.value = e;
    this.length = a.byteLength(e);
  } else {
    if (!a.isBuffer(e)) {
      return t.error("Unsupported type: " + n(e));
    }
    this.value = e;
    this.length = e.length;
  }
}
r(s, o);
exports.DecoderBuffer = s;
s.prototype.save = function () {
  return {
    offset: this.offset,
    reporter: o.prototype.save.call(this)
  };
};
s.prototype.restore = function (e) {
  var t = new s(this.base);
  t.offset = e.offset;
  t.length = this.offset;
  this.offset = e.offset;
  o.prototype.restore.call(this, e.reporter);
  return t;
};
s.prototype.isEmpty = function () {
  return this.offset === this.length;
};
s.prototype.readUInt8 = function (e) {
  if (this.offset + 1 <= this.length) {
    return this.base.readUInt8(this.offset++, true);
  } else {
    return this.error(e || "DecoderBuffer overrun");
  }
};
s.prototype.skip = function (e, t) {
  if (!(this.offset + e <= this.length)) {
    return this.error(t || "DecoderBuffer overrun");
  }
  var i = new s(this.base);
  i._reporterState = this._reporterState;
  i.offset = this.offset;
  i.length = this.offset + e;
  this.offset += e;
  return i;
};
s.prototype.raw = function (e) {
  return this.base.slice(e ? e.offset : this.offset, this.length);
};
exports.EncoderBuffer = c;
c.prototype.join = function (e, t) {
  e ||= new a(this.length);
  t ||= 0;
  if (this.length === 0) {
    return e;
  } else {
    if (Array.isArray(this.value)) {
      this.value.forEach(function (i) {
        i.join(e, t);
        t += i.length;
      });
    } else {
      if (typeof this.value == "number") {
        e[t] = this.value;
      } else if (typeof this.value == "string") {
        e.write(this.value, t);
      } else if (a.isBuffer(this.value)) {
        this.value.copy(e, t);
      }
      t += this.length;
    }
    return e;
  }
};