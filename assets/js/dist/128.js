module.exports = r;
var n = require("./events.js").EventEmitter;
function r() {
  n.call(this);
}
require("./inherits.js")(r, n);
r.Readable = require("./85.js");
r.Writable = require("./514.js");
r.Duplex = require("./515.js");
r.Transform = require("./516.js");
r.PassThrough = require("./517.js");
r.Stream = r;
r.prototype.pipe = function (e, t) {
  var i = this;
  function r(t) {
    if (e.writable && e.write(t) === false && i.pause) {
      i.pause();
    }
  }
  function o() {
    if (i.readable && i.resume) {
      i.resume();
    }
  }
  i.on("data", r);
  e.on("drain", o);
  if (!e._isStdio && (!t || t.end !== false)) {
    i.on("end", s);
    i.on("close", c);
  }
  var a = false;
  function s() {
    if (!a) {
      a = true;
      e.end();
    }
  }
  function c() {
    if (!a) {
      a = true;
      if (typeof e.destroy == "function") {
        e.destroy();
      }
    }
  }
  function u(e) {
    l();
    if (n.listenerCount(this, "error") === 0) {
      throw e;
    }
  }
  function l() {
    i.removeListener("data", r);
    e.removeListener("drain", o);
    i.removeListener("end", s);
    i.removeListener("close", c);
    i.removeListener("error", u);
    e.removeListener("error", u);
    i.removeListener("end", l);
    i.removeListener("close", l);
    e.removeListener("close", l);
  }
  i.on("error", u);
  e.on("error", u);
  i.on("end", l);
  i.on("close", l);
  e.on("close", l);
  e.emit("pipe", i);
  return e;
};