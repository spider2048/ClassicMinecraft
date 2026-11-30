function n(e, t, i, n, r, o) {
  var a = ["function ", e, "(a,l,h,", n.join(","), "){", o ? "" : "var i=", i ? "l-1" : "h+1", ";while(l<=h){var m=(l+h)>>>1,x=a", r ? ".get(m)" : "[m]"];
  if (o) {
    if (t.indexOf("c") < 0) {
      a.push(";if(x===y){return m}else if(x<=y){");
    } else {
      a.push(";var p=c(x,y);if(p===0){return m}else if(p<=0){");
    }
  } else {
    a.push(";if(", t, "){i=m;");
  }
  if (i) {
    a.push("l=m+1}else{h=m-1}");
  } else {
    a.push("h=m-1}else{l=m+1}");
  }
  a.push("}");
  if (o) {
    a.push("return -1};");
  } else {
    a.push("return i};");
  }
  return a.join("");
}
function r(e, t, i, r) {
  return new Function([n("A", "x" + e + "y", t, ["y"], false, r), n("B", "x" + e + "y", t, ["y"], true, r), n("P", "c(x,y)" + e + "0", t, ["y", "c"], false, r), n("Q", "c(x,y)" + e + "0", t, ["y", "c"], true, r), "function dispatchBsearch", i, "(a,y,c,l,h){if(a.shape){if(typeof(c)==='function'){return Q(a,(l===undefined)?0:l|0,(h===undefined)?a.shape[0]-1:h|0,y,c)}else{return B(a,(c===undefined)?0:c|0,(l===undefined)?a.shape[0]-1:l|0,y)}}else{if(typeof(c)==='function'){return P(a,(l===undefined)?0:l|0,(h===undefined)?a.length-1:h|0,y,c)}else{return A(a,(c===undefined)?0:c|0,(l===undefined)?a.length-1:l|0,y)}}}return dispatchBsearch", i].join(""))();
}
module.exports = {
  ge: r(">=", false, "GE"),
  gt: r(">", false, "GT"),
  lt: r("<", true, "LT"),
  le: r("<=", true, "LE"),
  eq: r("-", true, "EQ", true)
};