var n = require("./iota-array.js");
var r = require("./is-buffer.js");
var o = typeof Float64Array != "undefined";
function a(e, t) {
  return e[0] - t[0];
}
function s() {
  var e;
  var t = this.stride;
  var i = new Array(t.length);
  for (e = 0; e < i.length; ++e) {
    i[e] = [Math.abs(t[e]), e];
  }
  i.sort(a);
  var n = new Array(i.length);
  for (e = 0; e < n.length; ++e) {
    n[e] = i[e][1];
  }
  return n;
}
function c(e, t) {
  var i = ["View", t, "d", e].join("");
  if (t < 0) {
    i = "View_Nil" + e;
  }
  var r = e === "generic";
  if (t === -1) {
    var o = "function " + i + "(a){this.data=a;};var proto=" + i + ".prototype;proto.dtype='" + e + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + i + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + i + "(a){return new " + i + "(a);}";
    return new Function(o)();
  }
  if (t === 0) {
    o = "function " + i + "(a,d) {this.data = a;this.offset = d};var proto=" + i + ".prototype;proto.dtype='" + e + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + i + "_copy() {return new " + i + "(this.data,this.offset)};proto.pick=function " + i + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + i + "_get(){return " + (r ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + i + "_set(v){return " + (r ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + i + "(a,b,c,d){return new " + i + "(a,d)}";
    return new Function("TrivialArray", o)(u[e][0]);
  }
  o = ["'use strict'"];
  var a = n(t);
  var c = a.map(function (e) {
    return "i" + e;
  });
  var l = "this.offset+" + a.map(function (e) {
    return "this.stride[" + e + "]*i" + e;
  }).join("+");
  var h = a.map(function (e) {
    return "b" + e;
  }).join(",");
  var f = a.map(function (e) {
    return "c" + e;
  }).join(",");
  o.push("function " + i + "(a," + h + "," + f + ",d){this.data=a", "this.shape=[" + h + "]", "this.stride=[" + f + "]", "this.offset=d|0}", "var proto=" + i + ".prototype", "proto.dtype='" + e + "'", "proto.dimension=" + t);
  o.push("Object.defineProperty(proto,'size',{get:function " + i + "_size(){return " + a.map(function (e) {
    return "this.shape[" + e + "]";
  }).join("*"), "}})");
  if (t === 1) {
    o.push("proto.order=[0]");
  } else {
    o.push("Object.defineProperty(proto,'order',{get:");
    if (t < 4) {
      o.push("function " + i + "_order(){");
      if (t === 2) {
        o.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})");
      } else if (t === 3) {
        o.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})");
      }
    } else {
      o.push("ORDER})");
    }
  }
  o.push("proto.set=function " + i + "_set(" + c.join(",") + ",v){");
  if (r) {
    o.push("return this.data.set(" + l + ",v)}");
  } else {
    o.push("return this.data[" + l + "]=v}");
  }
  o.push("proto.get=function " + i + "_get(" + c.join(",") + "){");
  if (r) {
    o.push("return this.data.get(" + l + ")}");
  } else {
    o.push("return this.data[" + l + "]}");
  }
  o.push("proto.index=function " + i + "_index(", c.join(), "){return " + l + "}");
  o.push("proto.hi=function " + i + "_hi(" + c.join(",") + "){return new " + i + "(this.data," + a.map(function (e) {
    return ["(typeof i", e, "!=='number'||i", e, "<0)?this.shape[", e, "]:i", e, "|0"].join("");
  }).join(",") + "," + a.map(function (e) {
    return "this.stride[" + e + "]";
  }).join(",") + ",this.offset)}");
  var d = a.map(function (e) {
    return "a" + e + "=this.shape[" + e + "]";
  });
  var p = a.map(function (e) {
    return "c" + e + "=this.stride[" + e + "]";
  });
  o.push("proto.lo=function " + i + "_lo(" + c.join(",") + "){var b=this.offset,d=0," + d.join(",") + "," + p.join(","));
  for (var m = 0; m < t; ++m) {
    o.push("if(typeof i" + m + "==='number'&&i" + m + ">=0){d=i" + m + "|0;b+=c" + m + "*d;a" + m + "-=d}");
  }
  o.push("return new " + i + "(this.data," + a.map(function (e) {
    return "a" + e;
  }).join(",") + "," + a.map(function (e) {
    return "c" + e;
  }).join(",") + ",b)}");
  o.push("proto.step=function " + i + "_step(" + c.join(",") + "){var " + a.map(function (e) {
    return "a" + e + "=this.shape[" + e + "]";
  }).join(",") + "," + a.map(function (e) {
    return "b" + e + "=this.stride[" + e + "]";
  }).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
  for (m = 0; m < t; ++m) {
    o.push("if(typeof i" + m + "==='number'){d=i" + m + "|0;if(d<0){c+=b" + m + "*(a" + m + "-1);a" + m + "=ceil(-a" + m + "/d)}else{a" + m + "=ceil(a" + m + "/d)}b" + m + "*=d}");
  }
  o.push("return new " + i + "(this.data," + a.map(function (e) {
    return "a" + e;
  }).join(",") + "," + a.map(function (e) {
    return "b" + e;
  }).join(",") + ",c)}");
  var g = new Array(t);
  var _ = new Array(t);
  for (m = 0; m < t; ++m) {
    g[m] = "a[i" + m + "]";
    _[m] = "b[i" + m + "]";
  }
  o.push("proto.transpose=function " + i + "_transpose(" + c + "){" + c.map(function (e, t) {
    return e + "=(" + e + "===undefined?" + t + ":" + e + "|0)";
  }).join(";"), "var a=this.shape,b=this.stride;return new " + i + "(this.data," + g.join(",") + "," + _.join(",") + ",this.offset)}");
  o.push("proto.pick=function " + i + "_pick(" + c + "){var a=[],b=[],c=this.offset");
  for (m = 0; m < t; ++m) {
    o.push("if(typeof i" + m + "==='number'&&i" + m + ">=0){c=(c+this.stride[" + m + "]*i" + m + ")|0}else{a.push(this.shape[" + m + "]);b.push(this.stride[" + m + "])}");
  }
  o.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}");
  o.push("return function construct_" + i + "(data,shape,stride,offset){return new " + i + "(data," + a.map(function (e) {
    return "shape[" + e + "]";
  }).join(",") + "," + a.map(function (e) {
    return "stride[" + e + "]";
  }).join(",") + ",offset)}");
  return new Function("CTOR_LIST", "ORDER", o.join("\n"))(u[e], s);
}
var u = {
  float32: [],
  float64: [],
  int8: [],
  int16: [],
  int32: [],
  uint8: [],
  uint16: [],
  uint32: [],
  array: [],
  uint8_clamped: [],
  buffer: [],
  generic: []
};
module.exports = function (e, t, i, n) {
  if (e === undefined) {
    return (0, u.array[0])([]);
  }
  if (typeof e == "number") {
    e = [e];
  }
  if (t === undefined) {
    t = [e.length];
  }
  var a = t.length;
  if (i === undefined) {
    i = new Array(a);
    for (var s = a - 1, l = 1; s >= 0; --s) {
      i[s] = l;
      l *= t[s];
    }
  }
  if (n === undefined) {
    n = 0;
    s = 0;
    for (; s < a; ++s) {
      if (i[s] < 0) {
        n -= (t[s] - 1) * i[s];
      }
    }
  }
  var h = function (e) {
    if (r(e)) {
      return "buffer";
    }
    if (o) {
      switch (Object.prototype.toString.call(e)) {
        case "[object Float64Array]":
          return "float64";
        case "[object Float32Array]":
          return "float32";
        case "[object Int8Array]":
          return "int8";
        case "[object Int16Array]":
          return "int16";
        case "[object Int32Array]":
          return "int32";
        case "[object Uint8Array]":
          return "uint8";
        case "[object Uint16Array]":
          return "uint16";
        case "[object Uint32Array]":
          return "uint32";
        case "[object Uint8ClampedArray]":
          return "uint8_clamped";
      }
    }
    if (Array.isArray(e)) {
      return "array";
    } else {
      return "generic";
    }
  }(e);
  for (var f = u[h]; f.length <= a + 1;) {
    f.push(c(h, f.length - 1));
  }
  return (0, f[a + 1])(e, t, i, n);
};