var n = require("./core-js-_redefine-all.js");
var r = require("./core-js-_meta.js").getWeak;
var o = require("./core-js-_an-object.js");
var a = require("./core-js-_is-object.js");
var s = require("./core-js-_an-instance.js");
var c = require("./core-js-_for-of.js");
var u = require("./core-js-_array-methods.js");
var l = require("./core-js-_has.js");
var h = require("./core-js-_validate-collection.js");
var f = u(5);
var d = u(6);
var p = 0;
function m(e) {
  return e._l ||= new g();
}
function g() {
  this.a = [];
}
function _(e, t) {
  return f(e.a, function (e) {
    return e[0] === t;
  });
}
g.prototype = {
  get: function (e) {
    var t = _(this, e);
    if (t) {
      return t[1];
    }
  },
  has: function (e) {
    return !!_(this, e);
  },
  set: function (e, t) {
    var i = _(this, e);
    if (i) {
      i[1] = t;
    } else {
      this.a.push([e, t]);
    }
  },
  delete: function (e) {
    var t = d(this.a, function (t) {
      return t[0] === e;
    });
    if (~t) {
      this.a.splice(t, 1);
    }
    return !!~t;
  }
};
module.exports = {
  getConstructor: function (e, t, i, o) {
    var u = e(function (e, n) {
      s(e, u, t, "_i");
      e._t = t;
      e._i = p++;
      e._l = undefined;
      if (n != null) {
        c(n, i, e[o], e);
      }
    });
    n(u.prototype, {
      delete: function (e) {
        if (!a(e)) {
          return false;
        }
        var i = r(e);
        if (i === true) {
          return m(h(this, t)).delete(e);
        } else {
          return i && l(i, this._i) && delete i[this._i];
        }
      },
      has: function (e) {
        if (!a(e)) {
          return false;
        }
        var i = r(e);
        if (i === true) {
          return m(h(this, t)).has(e);
        } else {
          return i && l(i, this._i);
        }
      }
    });
    return u;
  },
  def: function (e, t, i) {
    var n = r(o(t), true);
    if (n === true) {
      m(e).set(t, i);
    } else {
      n[e._i] = i;
    }
    return e;
  },
  ufstore: m
};