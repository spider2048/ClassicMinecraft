var n = require("./process-nextick-args.js");
function r(e, t) {
  e.emit("error", t);
}
module.exports = {
  destroy: function (e, t) {
    var i = this;
    var o = this._readableState && this._readableState.destroyed;
    var a = this._writableState && this._writableState.destroyed;
    if (o || a) {
      if (t) {
        t(e);
      } else if (!!e && (!this._writableState || !this._writableState.errorEmitted)) {
        n.nextTick(r, this, e);
      }
      return this;
    } else {
      if (this._readableState) {
        this._readableState.destroyed = true;
      }
      if (this._writableState) {
        this._writableState.destroyed = true;
      }
      this._destroy(e || null, function (e) {
        if (!t && e) {
          n.nextTick(r, i, e);
          if (i._writableState) {
            i._writableState.errorEmitted = true;
          }
        } else if (t) {
          t(e);
        }
      });
      return this;
    }
  },
  undestroy: function () {
    if (this._readableState) {
      this._readableState.destroyed = false;
      this._readableState.reading = false;
      this._readableState.ended = false;
      this._readableState.endEmitted = false;
    }
    if (this._writableState) {
      this._writableState.destroyed = false;
      this._writableState.ended = false;
      this._writableState.ending = false;
      this._writableState.finished = false;
      this._writableState.errorEmitted = false;
    }
  }
};