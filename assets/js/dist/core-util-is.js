var e = require("./buffer-browser.js").Buffer;
function i(e) {
  return (i = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
function n(e) {
  return Object.prototype.toString.call(e);
}
exports.isArray = function (e) {
  if (Array.isArray) {
    return Array.isArray(e);
  } else {
    return n(e) === "[object Array]";
  }
};
exports.isBoolean = function (e) {
  return typeof e == "boolean";
};
exports.isNull = function (e) {
  return e === null;
};
exports.isNullOrUndefined = function (e) {
  return e == null;
};
exports.isNumber = function (e) {
  return typeof e == "number";
};
exports.isString = function (e) {
  return typeof e == "string";
};
exports.isSymbol = function (e) {
  return i(e) === "symbol";
};
exports.isUndefined = function (e) {
  return e === undefined;
};
exports.isRegExp = function (e) {
  return n(e) === "[object RegExp]";
};
exports.isObject = function (e) {
  return i(e) === "object" && e !== null;
};
exports.isDate = function (e) {
  return n(e) === "[object Date]";
};
exports.isError = function (e) {
  return n(e) === "[object Error]" || e instanceof Error;
};
exports.isFunction = function (e) {
  return typeof e == "function";
};
exports.isPrimitive = function (e) {
  return e === null || typeof e == "boolean" || typeof e == "number" || typeof e == "string" || i(e) === "symbol" || e === undefined;
};
exports.isBuffer = e.isBuffer;