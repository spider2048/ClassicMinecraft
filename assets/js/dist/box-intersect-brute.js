var n = "d";
var r = "ax";
var o = "vv";
var a = "fp";
var s = "es";
var c = "rs";
var u = "re";
var l = "rb";
var h = "ri";
var f = "rp";
var d = "bs";
var p = "be";
var m = "bb";
var g = "bi";
var _ = "bp";
var v = "rv";
var y = "Q";
var b = [n, r, o, c, u, l, h, d, p, m, g];
function E(e) {
  var t = "bruteForce" + (e ? "Full" : "Partial");
  var i = [];
  var E = b.slice();
  if (!e) {
    E.splice(3, 0, a);
  }
  var T = ["function " + t + "(" + E.join() + "){"];
  function A(t, a) {
    var E = function (e, t, i) {
      var a = "bruteForce" + (e ? "Red" : "Blue") + (t ? "Flip" : "") + (i ? "Full" : "");
      var E = ["function ", a, "(", b.join(), "){", "var ", s, "=2*", n, ";"];
      var T = "for(var i=" + c + "," + f + "=" + s + "*" + c + ";i<" + u + ";++i," + f + "+=" + s + "){var x0=" + l + "[" + r + "+" + f + "],x1=" + l + "[" + r + "+" + f + "+" + n + "],xi=" + h + "[i];";
      var A = "for(var j=" + d + "," + _ + "=" + s + "*" + d + ";j<" + p + ";++j," + _ + "+=" + s + "){var y0=" + m + "[" + r + "+" + _ + "]," + (i ? "y1=" + m + "[" + r + "+" + _ + "+" + n + "]," : "") + "yi=" + g + "[j];";
      if (e) {
        E.push(T, y, ":", A);
      } else {
        E.push(A, y, ":", T);
      }
      if (i) {
        E.push("if(y1<x0||x1<y0)continue;");
      } else if (t) {
        E.push("if(y0<=x0||x1<y0)continue;");
      } else {
        E.push("if(y0<x0||x1<y0)continue;");
      }
      E.push("for(var k=" + r + "+1;k<" + n + ";++k){var r0=" + l + "[k+" + f + "],r1=" + l + "[k+" + n + "+" + f + "],b0=" + m + "[k+" + _ + "],b1=" + m + "[k+" + n + "+" + _ + "];if(r1<b0||b1<r0)continue " + y + ";}var " + v + "=" + o + "(");
      if (t) {
        E.push("yi,xi");
      } else {
        E.push("xi,yi");
      }
      E.push(");if(" + v + "!==void 0)return " + v + ";}}}");
      return {
        name: a,
        code: E.join("")
      };
    }(t, a, e);
    i.push(E.code);
    T.push("return " + E.name + "(" + b.join() + ");");
  }
  T.push("if(" + u + "-" + c + ">" + p + "-" + d + "){");
  if (e) {
    A(true, false);
    T.push("}else{");
    A(false, false);
  } else {
    T.push("if(" + a + "){");
    A(true, true);
    T.push("}else{");
    A(true, false);
    T.push("}}else{if(" + a + "){");
    A(false, true);
    T.push("}else{");
    A(false, false);
    T.push("}");
  }
  T.push("}}return " + t);
  var x = i.join("") + T.join("");
  return new Function(x)();
}
exports.partial = E(false);
exports.full = E(true);