var n = require("./safe-buffer.js").Buffer;
var r = require("./406.js");
module.exports = function () {
  function e() {
    (function (e, t) {
      if (!(e instanceof t)) {
        throw new TypeError("Cannot call a class as a function");
      }
    })(this, e);
    this.head = null;
    this.tail = null;
    this.length = 0;
  }
  e.prototype.push = function (e) {
    var t = {
      data: e,
      next: null
    };
    if (this.length > 0) {
      this.tail.next = t;
    } else {
      this.head = t;
    }
    this.tail = t;
    ++this.length;
  };
  e.prototype.unshift = function (e) {
    var t = {
      data: e,
      next: this.head
    };
    if (this.length === 0) {
      this.tail = t;
    }
    this.head = t;
    ++this.length;
  };
  e.prototype.shift = function () {
    if (this.length !== 0) {
      var e = this.head.data;
      if (this.length === 1) {
        this.head = this.tail = null;
      } else {
        this.head = this.head.next;
      }
      --this.length;
      return e;
    }
  };
  e.prototype.clear = function () {
    this.head = this.tail = null;
    this.length = 0;
  };
  e.prototype.join = function (e) {
    if (this.length === 0) {
      return "";
    }
    for (var t = this.head, i = "" + t.data; t = t.next;) {
      i += e + t.data;
    }
    return i;
  };
  e.prototype.concat = function (e) {
    if (this.length === 0) {
      return n.alloc(0);
    }
    if (this.length === 1) {
      return this.head.data;
    }
    var t;
    var i;
    var r;
    var o = n.allocUnsafe(e >>> 0);
    for (var a = this.head, s = 0; a;) {
      t = a.data;
      i = o;
      r = s;
      t.copy(i, r);
      s += a.data.length;
      a = a.next;
    }
    return o;
  };
  return e;
}();
if (r && r.inspect && r.inspect.custom) {
  module.exports.prototype[r.inspect.custom] = function () {
    var e = r.inspect({
      length: this.length
    });
    return this.constructor.name + " " + e;
  };
}