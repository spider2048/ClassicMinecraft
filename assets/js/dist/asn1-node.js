function n(e) {
  return (n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
var r = require("./asn1-base.js").Reporter;
var o = require("./asn1-base.js").EncoderBuffer;
var a = require("./asn1-base.js").DecoderBuffer;
var s = require("./minimalistic-assert.js");
var c = ["seq", "seqof", "set", "setof", "objid", "bool", "gentime", "utctime", "null_", "enum", "int", "objDesc", "bitstr", "bmpstr", "charstr", "genstr", "graphstr", "ia5str", "iso646str", "numstr", "octstr", "printstr", "t61str", "unistr", "utf8str", "videostr"];
var u = ["key", "obj", "use", "optional", "explicit", "implicit", "def", "choice", "any", "contains"].concat(c);
function l(e, t) {
  var i = {};
  this._baseState = i;
  i.enc = e;
  i.parent = t || null;
  i.children = null;
  i.tag = null;
  i.args = null;
  i.reverseArgs = null;
  i.choice = null;
  i.optional = false;
  i.any = false;
  i.obj = false;
  i.use = null;
  i.useDecoder = null;
  i.key = null;
  i.default = null;
  i.explicit = null;
  i.implicit = null;
  i.contains = null;
  if (!i.parent) {
    i.children = [];
    this._wrap();
  }
}
module.exports = l;
var h = ["enc", "parent", "children", "tag", "args", "reverseArgs", "choice", "optional", "any", "obj", "use", "alteredUse", "key", "default", "explicit", "implicit", "contains"];
l.prototype.clone = function () {
  var e = this._baseState;
  var t = {};
  h.forEach(function (i) {
    t[i] = e[i];
  });
  var i = new this.constructor(t.parent);
  i._baseState = t;
  return i;
};
l.prototype._wrap = function () {
  var e = this._baseState;
  u.forEach(function (t) {
    this[t] = function () {
      var i = new this.constructor(this);
      e.children.push(i);
      return i[t].apply(i, arguments);
    };
  }, this);
};
l.prototype._init = function (e) {
  var t = this._baseState;
  s(t.parent === null);
  e.call(this);
  t.children = t.children.filter(function (e) {
    return e._baseState.parent === this;
  }, this);
  s.equal(t.children.length, 1, "Root node can have only one child");
};
l.prototype._useArgs = function (e) {
  var t = this._baseState;
  var i = e.filter(function (e) {
    return e instanceof this.constructor;
  }, this);
  e = e.filter(function (e) {
    return !(e instanceof this.constructor);
  }, this);
  if (i.length !== 0) {
    s(t.children === null);
    t.children = i;
    i.forEach(function (e) {
      e._baseState.parent = this;
    }, this);
  }
  if (e.length !== 0) {
    s(t.args === null);
    t.args = e;
    t.reverseArgs = e.map(function (e) {
      if (n(e) !== "object" || e.constructor !== Object) {
        return e;
      }
      var t = {};
      Object.keys(e).forEach(function (i) {
        if (i == (i | 0)) {
          i |= 0;
        }
        var n = e[i];
        t[n] = i;
      });
      return t;
    });
  }
};
["_peekTag", "_decodeTag", "_use", "_decodeStr", "_decodeObjid", "_decodeTime", "_decodeNull", "_decodeInt", "_decodeBool", "_decodeList", "_encodeComposite", "_encodeStr", "_encodeObjid", "_encodeTime", "_encodeNull", "_encodeInt", "_encodeBool"].forEach(function (e) {
  l.prototype[e] = function () {
    var t = this._baseState;
    throw new Error(e + " not implemented for encoding: " + t.enc);
  };
});
c.forEach(function (e) {
  l.prototype[e] = function () {
    var t = this._baseState;
    var i = Array.prototype.slice.call(arguments);
    s(t.tag === null);
    t.tag = e;
    this._useArgs(i);
    return this;
  };
});
l.prototype.use = function (e) {
  s(e);
  var t = this._baseState;
  s(t.use === null);
  t.use = e;
  return this;
};
l.prototype.optional = function () {
  this._baseState.optional = true;
  return this;
};
l.prototype.def = function (e) {
  var t = this._baseState;
  s(t.default === null);
  t.default = e;
  t.optional = true;
  return this;
};
l.prototype.explicit = function (e) {
  var t = this._baseState;
  s(t.explicit === null && t.implicit === null);
  t.explicit = e;
  return this;
};
l.prototype.implicit = function (e) {
  var t = this._baseState;
  s(t.explicit === null && t.implicit === null);
  t.implicit = e;
  return this;
};
l.prototype.obj = function () {
  var e = this._baseState;
  var t = Array.prototype.slice.call(arguments);
  e.obj = true;
  if (t.length !== 0) {
    this._useArgs(t);
  }
  return this;
};
l.prototype.key = function (e) {
  var t = this._baseState;
  s(t.key === null);
  t.key = e;
  return this;
};
l.prototype.any = function () {
  this._baseState.any = true;
  return this;
};
l.prototype.choice = function (e) {
  var t = this._baseState;
  s(t.choice === null);
  t.choice = e;
  this._useArgs(Object.keys(e).map(function (t) {
    return e[t];
  }));
  return this;
};
l.prototype.contains = function (e) {
  var t = this._baseState;
  s(t.use === null);
  t.contains = e;
  return this;
};
l.prototype._decode = function (e, t) {
  var i = this._baseState;
  if (i.parent === null) {
    return e.wrapResult(i.children[0]._decode(e, t));
  }
  var n;
  var r = i.default;
  var o = true;
  var s = null;
  if (i.key !== null) {
    s = e.enterKey(i.key);
  }
  if (i.optional) {
    var c = null;
    if (i.explicit !== null) {
      c = i.explicit;
    } else if (i.implicit !== null) {
      c = i.implicit;
    } else if (i.tag !== null) {
      c = i.tag;
    }
    if (c !== null || i.any) {
      o = this._peekTag(e, c, i.any);
      if (e.isError(o)) {
        return o;
      }
    } else {
      var u = e.save();
      try {
        if (i.choice === null) {
          this._decodeGeneric(i.tag, e, t);
        } else {
          this._decodeChoice(e, t);
        }
        o = true;
      } catch (e) {
        o = false;
      }
      e.restore(u);
    }
  }
  if (i.obj && o) {
    n = e.enterObject();
  }
  if (o) {
    if (i.explicit !== null) {
      var l = this._decodeTag(e, i.explicit);
      if (e.isError(l)) {
        return l;
      }
      e = l;
    }
    var h = e.offset;
    if (i.use === null && i.choice === null) {
      if (i.any) {
        u = e.save();
      }
      var f = this._decodeTag(e, i.implicit !== null ? i.implicit : i.tag, i.any);
      if (e.isError(f)) {
        return f;
      }
      if (i.any) {
        r = e.raw(u);
      } else {
        e = f;
      }
    }
    if (t && t.track && i.tag !== null) {
      t.track(e.path(), h, e.length, "tagged");
    }
    if (t && t.track && i.tag !== null) {
      t.track(e.path(), e.offset, e.length, "content");
    }
    r = i.any ? r : i.choice === null ? this._decodeGeneric(i.tag, e, t) : this._decodeChoice(e, t);
    if (e.isError(r)) {
      return r;
    }
    if (!i.any && i.choice === null && i.children !== null) {
      i.children.forEach(function (i) {
        i._decode(e, t);
      });
    }
    if (i.contains && (i.tag === "octstr" || i.tag === "bitstr")) {
      var d = new a(r);
      r = this._getUse(i.contains, e._reporterState.obj)._decode(d, t);
    }
  }
  if (i.obj && o) {
    r = e.leaveObject(n);
  }
  if (i.key === null || r === null && o !== true) {
    if (s !== null) {
      e.exitKey(s);
    }
  } else {
    e.leaveKey(s, i.key, r);
  }
  return r;
};
l.prototype._decodeGeneric = function (e, t, i) {
  var n = this._baseState;
  if (e === "seq" || e === "set") {
    return null;
  } else if (e === "seqof" || e === "setof") {
    return this._decodeList(t, e, n.args[0], i);
  } else if (/str$/.test(e)) {
    return this._decodeStr(t, e, i);
  } else if (e === "objid" && n.args) {
    return this._decodeObjid(t, n.args[0], n.args[1], i);
  } else if (e === "objid") {
    return this._decodeObjid(t, null, null, i);
  } else if (e === "gentime" || e === "utctime") {
    return this._decodeTime(t, e, i);
  } else if (e === "null_") {
    return this._decodeNull(t, i);
  } else if (e === "bool") {
    return this._decodeBool(t, i);
  } else if (e === "objDesc") {
    return this._decodeStr(t, e, i);
  } else if (e === "int" || e === "enum") {
    return this._decodeInt(t, n.args && n.args[0], i);
  } else if (n.use !== null) {
    return this._getUse(n.use, t._reporterState.obj)._decode(t, i);
  } else {
    return t.error("unknown tag: " + e);
  }
};
l.prototype._getUse = function (e, t) {
  var i = this._baseState;
  i.useDecoder = this._use(e, t);
  s(i.useDecoder._baseState.parent === null);
  i.useDecoder = i.useDecoder._baseState.children[0];
  if (i.implicit !== i.useDecoder._baseState.implicit) {
    i.useDecoder = i.useDecoder.clone();
    i.useDecoder._baseState.implicit = i.implicit;
  }
  return i.useDecoder;
};
l.prototype._decodeChoice = function (e, t) {
  var i = this._baseState;
  var n = null;
  var r = false;
  Object.keys(i.choice).some(function (o) {
    var a = e.save();
    var s = i.choice[o];
    try {
      var c = s._decode(e, t);
      if (e.isError(c)) {
        return false;
      }
      n = {
        type: o,
        value: c
      };
      r = true;
    } catch (t) {
      e.restore(a);
      return false;
    }
    return true;
  }, this);
  if (r) {
    return n;
  } else {
    return e.error("Choice not matched");
  }
};
l.prototype._createEncoderBuffer = function (e) {
  return new o(e, this.reporter);
};
l.prototype._encode = function (e, t, i) {
  var n = this._baseState;
  if (n.default === null || n.default !== e) {
    var r = this._encodeValue(e, t, i);
    if (r !== undefined && !this._skipDefault(r, t, i)) {
      return r;
    }
  }
};
l.prototype._encodeValue = function (e, t, i) {
  var o = this._baseState;
  if (o.parent === null) {
    return o.children[0]._encode(e, t || new r());
  }
  var a = null;
  this.reporter = t;
  if (o.optional && e === undefined) {
    if (o.default === null) {
      return;
    }
    e = o.default;
  }
  var s = null;
  var c = false;
  if (o.any) {
    a = this._createEncoderBuffer(e);
  } else if (o.choice) {
    a = this._encodeChoice(e, t);
  } else if (o.contains) {
    s = this._getUse(o.contains, i)._encode(e, t);
    c = true;
  } else if (o.children) {
    s = o.children.map(function (i) {
      if (i._baseState.tag === "null_") {
        return i._encode(null, t, e);
      }
      if (i._baseState.key === null) {
        return t.error("Child should have a key");
      }
      var r = t.enterKey(i._baseState.key);
      if (n(e) !== "object") {
        return t.error("Child expected, but input is not object");
      }
      var o = i._encode(e[i._baseState.key], t, e);
      t.leaveKey(r);
      return o;
    }, this).filter(function (e) {
      return e;
    });
    s = this._createEncoderBuffer(s);
  } else if (o.tag === "seqof" || o.tag === "setof") {
    if (!o.args || o.args.length !== 1) {
      return t.error("Too many args for : " + o.tag);
    }
    if (!Array.isArray(e)) {
      return t.error("seqof/setof, but data is not Array");
    }
    var u = this.clone();
    u._baseState.implicit = null;
    s = this._createEncoderBuffer(e.map(function (i) {
      var n = this._baseState;
      return this._getUse(n.args[0], e)._encode(i, t);
    }, u));
  } else if (o.use !== null) {
    a = this._getUse(o.use, i)._encode(e, t);
  } else {
    s = this._encodePrimitive(o.tag, e);
    c = true;
  }
  if (!o.any && o.choice === null) {
    var l = o.implicit !== null ? o.implicit : o.tag;
    var h = o.implicit === null ? "universal" : "context";
    if (l === null) {
      if (o.use === null) {
        t.error("Tag could be omitted only for .use()");
      }
    } else if (o.use === null) {
      a = this._encodeComposite(l, c, h, s);
    }
  }
  if (o.explicit !== null) {
    a = this._encodeComposite(o.explicit, false, "context", a);
  }
  return a;
};
l.prototype._encodeChoice = function (e, t) {
  var i = this._baseState;
  var n = i.choice[e.type];
  if (!n) {
    s(false, e.type + " not found in " + JSON.stringify(Object.keys(i.choice)));
  }
  return n._encode(e.value, t);
};
l.prototype._encodePrimitive = function (e, t) {
  var i = this._baseState;
  if (/str$/.test(e)) {
    return this._encodeStr(t, e);
  }
  if (e === "objid" && i.args) {
    return this._encodeObjid(t, i.reverseArgs[0], i.args[1]);
  }
  if (e === "objid") {
    return this._encodeObjid(t, null, null);
  }
  if (e === "gentime" || e === "utctime") {
    return this._encodeTime(t, e);
  }
  if (e === "null_") {
    return this._encodeNull();
  }
  if (e === "int" || e === "enum") {
    return this._encodeInt(t, i.args && i.reverseArgs[0]);
  }
  if (e === "bool") {
    return this._encodeBool(t);
  }
  if (e === "objDesc") {
    return this._encodeStr(t, e);
  }
  throw new Error("Unsupported tag: " + e);
};
l.prototype._isNumstr = function (e) {
  return /^[0-9 ]*$/.test(e);
};
l.prototype._isPrintstr = function (e) {
  return /^[A-Za-z0-9 '\(\)\+,\-\.\/:=\?]*$/.test(e);
};