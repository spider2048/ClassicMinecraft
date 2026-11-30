var i = {}.toString;
module.exports = Array.isArray || function (e) {
  return i.call(e) == "[object Array]";
};