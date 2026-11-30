var i;
var n;
var r = module.exports = {};
function o() {
  throw new Error("setTimeout has not been defined");
}
function a() {
  throw new Error("clearTimeout has not been defined");
}
function s(e) {
  if (i === setTimeout) {
    return setTimeout(e, 0);
  }
  if ((i === o || !i) && setTimeout) {
    i = setTimeout;
    return setTimeout(e, 0);
  }
  try {
    return i(e, 0);
  } catch (t) {
    try {
      return i.call(null, e, 0);
    } catch (t) {
      return i.call(this, e, 0);
    }
  }
}
(function () {
  try {
    i = typeof setTimeout == "function" ? setTimeout : o;
  } catch (e) {
    i = o;
  }
  try {
    n = typeof clearTimeout == "function" ? clearTimeout : a;
  } catch (e) {
    n = a;
  }
})();
var c;
var u = [];
var l = false;
var h = -1;
function f() {
  if (l && c) {
    l = false;
    if (c.length) {
      u = c.concat(u);
    } else {
      h = -1;
    }
    if (u.length) {
      d();
    }
  }
}
function d() {
  if (!l) {
    var e = s(f);
    l = true;
    for (var t = u.length; t;) {
      c = u;
      u = [];
      while (++h < t) {
        if (c) {
          c[h].run();
        }
      }
      h = -1;
      t = u.length;
    }
    c = null;
    l = false;
    (function (e) {
      if (n === clearTimeout) {
        return clearTimeout(e);
      }
      if ((n === a || !n) && clearTimeout) {
        n = clearTimeout;
        return clearTimeout(e);
      }
      try {
        n(e);
      } catch (t) {
        try {
          return n.call(null, e);
        } catch (t) {
          return n.call(this, e);
        }
      }
    })(e);
  }
}
function p(e, t) {
  this.fun = e;
  this.array = t;
}
function m() {}
r.nextTick = function (e) {
  var t = new Array(arguments.length - 1);
  if (arguments.length > 1) {
    for (var i = 1; i < arguments.length; i++) {
      t[i - 1] = arguments[i];
    }
  }
  u.push(new p(e, t));
  if (u.length === 1 && !l) {
    s(d);
  }
};
p.prototype.run = function () {
  this.fun.apply(null, this.array);
};
r.title = "browser";
r.browser = true;
r.env = {};
r.argv = [];
r.version = "";
r.versions = {};
r.on = m;
r.addListener = m;
r.once = m;
r.off = m;
r.removeListener = m;
r.removeAllListeners = m;
r.emit = m;
r.prependListener = m;
r.prependOnceListener = m;
r.listeners = function (e) {
  return [];
};
r.binding = function (e) {
  throw new Error("process.binding is not supported");
};
r.cwd = function () {
  return "/";
};
r.chdir = function (e) {
  throw new Error("process.chdir is not supported");
};
r.umask = function () {
  return 0;
};