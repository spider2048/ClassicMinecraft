var t = require("./core-js-global.js");
var n = require("./es6-promise-alias.js");
var r = require("./process-browser.js");
var o;
var a = require("./pbkdf2-precondition.js");
var s = require("./pbkdf2-default-encoding.js");
var c = require("./pbkdf2-sync-browser.js");
var u = require("./safe-buffer.js").Buffer;
var l = t.crypto && t.crypto.subtle;
var h = {
  sha: "SHA-1",
  "sha-1": "SHA-1",
  sha1: "SHA-1",
  sha256: "SHA-256",
  "sha-256": "SHA-256",
  sha384: "SHA-384",
  "sha-384": "SHA-384",
  "sha-512": "SHA-512",
  sha512: "SHA-512"
};
var f = [];
function d(e, t, i, n, r) {
  return l.importKey("raw", e, {
    name: "PBKDF2"
  }, false, ["deriveBits"]).then(function (e) {
    return l.deriveBits({
      name: "PBKDF2",
      salt: t,
      iterations: i,
      hash: {
        name: r
      }
    }, e, n << 3);
  }).then(function (e) {
    return u.from(e);
  });
}
module.exports = function (e, i, p, m, g, _) {
  if (typeof g == "function") {
    _ = g;
    g = undefined;
  }
  var v = h[(g = g || "sha1").toLowerCase()];
  if (!v || typeof t.Promise != "function") {
    return r.nextTick(function () {
      var t;
      try {
        t = c(e, i, p, m, g);
      } catch (e) {
        return _(e);
      }
      _(null, t);
    });
  }
  a(e, i, p, m);
  if (typeof _ != "function") {
    throw new Error("No callback provided to pbkdf2");
  }
  if (!u.isBuffer(e)) {
    e = u.from(e, s);
  }
  if (!u.isBuffer(i)) {
    i = u.from(i, s);
  }
  (function (e, t) {
    e.then(function (e) {
      r.nextTick(function () {
        t(null, e);
      });
    }, function (e) {
      r.nextTick(function () {
        t(e);
      });
    });
  })(function (e) {
    if (t.process && !t.process.browser) {
      return n.resolve(false);
    }
    if (!l || !l.importKey || !l.deriveBits) {
      return n.resolve(false);
    }
    if (f[e] !== undefined) {
      return f[e];
    }
    var i = d(o = o || u.alloc(8), o, 10, 128, e).then(function () {
      return true;
    }).catch(function () {
      return false;
    });
    f[e] = i;
    return i;
  }(v).then(function (t) {
    if (t) {
      return d(e, i, p, m, v);
    } else {
      return c(e, i, p, m, g);
    }
  }), _);
};