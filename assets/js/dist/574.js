var n = require("./inherits.js");
function r(e) {
  this._reporterState = {
    obj: null,
    path: [],
    options: e || {},
    errors: []
  };
}
function o(e, t) {
  this.path = e;
  this.rethrow(t);
}
exports.Reporter = r;
r.prototype.isError = function (e) {
  return e instanceof o;
};
r.prototype.save = function () {
  var e = this._reporterState;
  return {
    obj: e.obj,
    pathLen: e.path.length
  };
};
r.prototype.restore = function (e) {
  var t = this._reporterState;
  t.obj = e.obj;
  t.path = t.path.slice(0, e.pathLen);
};
r.prototype.enterKey = function (e) {
  return this._reporterState.path.push(e);
};
r.prototype.exitKey = function (e) {
  var t = this._reporterState;
  t.path = t.path.slice(0, e - 1);
};
r.prototype.leaveKey = function (e, t, i) {
  var n = this._reporterState;
  this.exitKey(e);
  if (n.obj !== null) {
    n.obj[t] = i;
  }
};
r.prototype.path = function () {
  return this._reporterState.path.join("/");
};
r.prototype.enterObject = function () {
  var e = this._reporterState;
  var t = e.obj;
  e.obj = {};
  return t;
};
r.prototype.leaveObject = function (e) {
  var t = this._reporterState;
  var i = t.obj;
  t.obj = e;
  return i;
};
r.prototype.error = function (e) {
  var t;
  var i = this._reporterState;
  var n = e instanceof o;
  t = n ? e : new o(i.path.map(function (e) {
    return "[" + JSON.stringify(e) + "]";
  }).join(""), e.message || e, e.stack);
  if (!i.options.partial) {
    throw t;
  }
  if (!n) {
    i.errors.push(t);
  }
  return t;
};
r.prototype.wrapResult = function (e) {
  var t = this._reporterState;
  if (t.options.partial) {
    return {
      result: this.isError(e) ? null : e,
      errors: t.errors
    };
  } else {
    return e;
  }
};
n(o, Error);
o.prototype.rethrow = function (e) {
  this.message = e + " at: " + (this.path || "(shallow)");
  if (Error.captureStackTrace) {
    Error.captureStackTrace(this, o);
  }
  if (!this.stack) {
    try {
      throw new Error(this.message);
    } catch (e) {
      this.stack = e.stack;
    }
  }
  return this;
};