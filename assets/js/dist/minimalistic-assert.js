function i(e, t) {
  if (!e) {
    throw new Error(t || "Assertion failed");
  }
}
module.exports = i;
i.equal = function (e, t, i) {
  if (e != t) {
    throw new Error(i || "Assertion failed: " + e + " != " + t);
  }
};