module.exports = function (e, t) {
  for (var i = e.length, n = -1; ++n < i;) {
    e[n] ^= t[n];
  }
  return e;
};