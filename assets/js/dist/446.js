function i(e) {
  return !!e.constructor && typeof e.constructor.isBuffer == "function" && e.constructor.isBuffer(e);
}
/*!
 * Determine if an object is a Buffer
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */
module.exports = function (e) {
  return e != null && (i(e) || function (e) {
    return typeof e.readFloatLE == "function" && typeof e.slice == "function" && i(e.slice(0, 0));
  }(e) || !!e._isBuffer);
};