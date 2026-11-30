var n = require("./0.js");
var r = require("./core-js-_to-iobject.js");
var o = [].join;
n(n.P + n.F * (require("./core-js-_iobject.js") != Object || !require("./26.js")(o)), "Array", {
  join: function (e) {
    return o.call(r(this), e === undefined ? "," : e);
  }
});