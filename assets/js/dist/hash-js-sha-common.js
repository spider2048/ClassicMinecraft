var n = require("./hash-js-utils.js").rotr32;
function r(e, t, i) {
  return e & t ^ ~e & i;
}
function o(e, t, i) {
  return e & t ^ e & i ^ t & i;
}
function a(e, t, i) {
  return e ^ t ^ i;
}
exports.ft_1 = function (e, t, i, n) {
  if (e === 0) {
    return r(t, i, n);
  } else if (e === 1 || e === 3) {
    return a(t, i, n);
  } else if (e === 2) {
    return o(t, i, n);
  } else {
    return undefined;
  }
};
exports.ch32 = r;
exports.maj32 = o;
exports.p32 = a;
exports.s0_256 = function (e) {
  return n(e, 2) ^ n(e, 13) ^ n(e, 22);
};
exports.s1_256 = function (e) {
  return n(e, 6) ^ n(e, 11) ^ n(e, 25);
};
exports.g0_256 = function (e) {
  return n(e, 7) ^ n(e, 18) ^ e >>> 3;
};
exports.g1_256 = function (e) {
  return n(e, 17) ^ n(e, 19) ^ e >>> 10;
};