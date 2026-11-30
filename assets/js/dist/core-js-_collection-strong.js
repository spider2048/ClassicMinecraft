var n = require("./core-js-_object-dp.js").f;
var r = require("./core-js-_object-create.js");
var o = require("./core-js-_redefine-all.js");
var a = require("./core-js-_ctx.js");
var s = require("./core-js-_an-instance.js");
var c = require("./core-js-_for-of.js");
var u = require("./core-js-_iter-define.js");
var l = require("./core-js-_iter-step.js");
var h = require("./core-js-_set-species.js");
var f = require("./core-js-_descriptors.js");
var d = require("./core-js-_meta.js").fastKey;
var p = require("./core-js-_validate-collection.js");
var m = f ? "_s" : "size";
function g(e, t) {
  var i;
  var n = d(t);
  if (n !== "F") {
    return e._i[n];
  }
  for (i = e._f; i; i = i.n) {
    if (i.k == t) {
      return i;
    }
  }
}
module.exports = {
  getConstructor: function (e, t, i, u) {
    var l = e(function (e, n) {
      s(e, l, t, "_i");
      e._t = t;
      e._i = r(null);
      e._f = undefined;
      e._l = undefined;
      e[m] = 0;
      if (n != null) {
        c(n, i, e[u], e);
      }
    });
    o(l.prototype, {
      clear: function () {
        var e = p(this, t);
        var i = e._i;
        for (var n = e._f; n; n = n.n) {
          n.r = true;
          n.p &&= n.p.n = undefined;
          delete i[n.i];
        }
        e._f = e._l = undefined;
        e[m] = 0;
      },
      delete: function (e) {
        var i = p(this, t);
        var n = g(i, e);
        if (n) {
          var r = n.n;
          var o = n.p;
          delete i._i[n.i];
          n.r = true;
          if (o) {
            o.n = r;
          }
          if (r) {
            r.p = o;
          }
          if (i._f == n) {
            i._f = r;
          }
          if (i._l == n) {
            i._l = o;
          }
          i[m]--;
        }
        return !!n;
      },
      forEach: function (e) {
        p(this, t);
        for (var i, n = a(e, arguments.length > 1 ? arguments[1] : undefined, 3); i = i ? i.n : this._f;) {
          for (n(i.v, i.k, this); i && i.r;) {
            i = i.p;
          }
        }
      },
      has: function (e) {
        return !!g(p(this, t), e);
      }
    });
    if (f) {
      n(l.prototype, "size", {
        get: function () {
          return p(this, t)[m];
        }
      });
    }
    return l;
  },
  def: function (e, t, i) {
    var n;
    var r;
    var o = g(e, t);
    if (o) {
      o.v = i;
    } else {
      e._l = o = {
        i: r = d(t, true),
        k: t,
        v: i,
        p: n = e._l,
        n: undefined,
        r: false
      };
      e._f ||= o;
      if (n) {
        n.n = o;
      }
      e[m]++;
      if (r !== "F") {
        e._i[r] = o;
      }
    }
    return e;
  },
  getEntry: g,
  setStrong: function (e, t, i) {
    u(e, t, function (e, i) {
      this._t = p(e, t);
      this._k = i;
      this._l = undefined;
    }, function () {
      var e = this._k;
      for (var t = this._l; t && t.r;) {
        t = t.p;
      }
      if (this._t && (this._l = t = t ? t.n : this._t._f)) {
        return l(0, e == "keys" ? t.k : e == "values" ? t.v : [t.k, t.v]);
      } else {
        this._t = undefined;
        return l(1);
      }
    }, i ? "entries" : "values", !i, true);
    h(t);
  }
};