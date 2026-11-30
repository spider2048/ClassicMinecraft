module.exports = function (e, t, i, n) {
  if (!(e instanceof t) || n !== undefined && n in e) {
    throw TypeError(i + ": incorrect invocation!");
  }
  return e;
};