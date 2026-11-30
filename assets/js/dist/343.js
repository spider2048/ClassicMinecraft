module.exports = function (e) {
  try {
    return {
      e: false,
      v: e()
    };
  } catch (e) {
    return {
      e: true,
      v: e
    };
  }
};