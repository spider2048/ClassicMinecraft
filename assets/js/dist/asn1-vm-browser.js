function _typeof(e) {
  return (_typeof = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
var indexOf = require("./asn1-index-of.js");
function Object_keys(e) {
  if (Object.keys) {
    return Object.keys(e);
  }
  var t = [];
  for (var i in e) {
    t.push(i);
  }
  return t;
}
function forEach(e, t) {
  if (e.forEach) {
    return e.forEach(t);
  }
  for (var i = 0; i < e.length; i++) {
    t(e[i], i, e);
  }
}
var defineProp = function () {
  try {
    Object.defineProperty({}, "_", {});
    return function (e, t, i) {
      Object.defineProperty(e, t, {
        writable: true,
        enumerable: false,
        configurable: true,
        value: i
      });
    };
  } catch (e) {
    return function (e, t, i) {
      e[t] = i;
    };
  }
}();
var globals = ["Array", "Boolean", "Date", "Error", "EvalError", "Function", "Infinity", "JSON", "Math", "NaN", "Number", "Object", "RangeError", "ReferenceError", "RegExp", "String", "SyntaxError", "TypeError", "URIError", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "undefined", "unescape"];
function Context() {}
Context.prototype = {};
var Script = exports.Script = function (e) {
  if (!(this instanceof Script)) {
    return new Script(e);
  }
  this.code = e;
};
Script.prototype.runInContext = function (e) {
  if (!(e instanceof Context)) {
    throw new TypeError("needs a 'context' argument.");
  }
  var t = document.createElement("iframe");
  t.style ||= {};
  t.style.display = "none";
  document.body.appendChild(t);
  var i = t.contentWindow;
  var n = i.eval;
  var r = i.execScript;
  if (!n && r) {
    r.call(i, "null");
    n = i.eval;
  }
  forEach(Object_keys(e), function (t) {
    i[t] = e[t];
  });
  forEach(globals, function (t) {
    if (e[t]) {
      i[t] = e[t];
    }
  });
  var o = Object_keys(i);
  var a = n.call(i, this.code);
  forEach(Object_keys(i), function (t) {
    if (t in e || indexOf(o, t) === -1) {
      e[t] = i[t];
    }
  });
  forEach(globals, function (t) {
    if (!(t in e)) {
      defineProp(e, t, i[t]);
    }
  });
  document.body.removeChild(t);
  return a;
};
Script.prototype.runInThisContext = function () {
  return eval(this.code);
};
Script.prototype.runInNewContext = function (e) {
  var t = Script.createContext(e);
  var i = this.runInContext(t);
  forEach(Object_keys(t), function (i) {
    e[i] = t[i];
  });
  return i;
};
forEach(Object_keys(Script.prototype), function (e) {
  exports[e] = Script[e] = function (t) {
    var i = Script(t);
    return i[e].apply(i, [].slice.call(arguments, 1));
  };
});
exports.createScript = function (e) {
  return exports.Script(e);
};
exports.createContext = Script.createContext = function (e) {
  var t = new Context();
  if (_typeof(e) === "object") {
    forEach(Object_keys(e), function (i) {
      t[i] = e[i];
    });
  }
  return t;
};