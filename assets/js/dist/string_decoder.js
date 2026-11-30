var n = require("./safe-buffer.js").Buffer;
var r = n.isEncoding || function (e) {
  switch ((e = "" + e) && e.toLowerCase()) {
    case "hex":
    case "utf8":
    case "utf-8":
    case "ascii":
    case "binary":
    case "base64":
    case "ucs2":
    case "ucs-2":
    case "utf16le":
    case "utf-16le":
    case "raw":
      return true;
    default:
      return false;
  }
};
function o(e) {
  var t;
  this.encoding = function (e) {
    var t = function (e) {
      if (!e) {
        return "utf8";
      }
      var t;
      while (true) {
        switch (e) {
          case "utf8":
          case "utf-8":
            return "utf8";
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return "utf16le";
          case "latin1":
          case "binary":
            return "latin1";
          case "base64":
          case "ascii":
          case "hex":
            return e;
          default:
            if (t) {
              return;
            }
            e = ("" + e).toLowerCase();
            t = true;
        }
      }
    }(e);
    if (typeof t != "string" && (n.isEncoding === r || !r(e))) {
      throw new Error("Unknown encoding: " + e);
    }
    return t || e;
  }(e);
  switch (this.encoding) {
    case "utf16le":
      this.text = c;
      this.end = u;
      t = 4;
      break;
    case "utf8":
      this.fillLast = s;
      t = 4;
      break;
    case "base64":
      this.text = l;
      this.end = h;
      t = 3;
      break;
    default:
      this.write = f;
      this.end = d;
      return;
  }
  this.lastNeed = 0;
  this.lastTotal = 0;
  this.lastChar = n.allocUnsafe(t);
}
function a(e) {
  if (e <= 127) {
    return 0;
  } else if (e >> 5 == 6) {
    return 2;
  } else if (e >> 4 == 14) {
    return 3;
  } else if (e >> 3 == 30) {
    return 4;
  } else if (e >> 6 == 2) {
    return -1;
  } else {
    return -2;
  }
}
function s(e) {
  var t = this.lastTotal - this.lastNeed;
  var i = function (e, t, i) {
    if ((t[0] & 192) != 128) {
      e.lastNeed = 0;
      return "∩┐╜";
    }
    if (e.lastNeed > 1 && t.length > 1) {
      if ((t[1] & 192) != 128) {
        e.lastNeed = 1;
        return "∩┐╜";
      }
      if (e.lastNeed > 2 && t.length > 2 && (t[2] & 192) != 128) {
        e.lastNeed = 2;
        return "∩┐╜";
      }
    }
  }(this, e);
  if (i !== undefined) {
    return i;
  } else if (this.lastNeed <= e.length) {
    e.copy(this.lastChar, t, 0, this.lastNeed);
    return this.lastChar.toString(this.encoding, 0, this.lastTotal);
  } else {
    e.copy(this.lastChar, t, 0, e.length);
    this.lastNeed -= e.length;
    return;
  }
}
function c(e, t) {
  if ((e.length - t) % 2 == 0) {
    var i = e.toString("utf16le", t);
    if (i) {
      var n = i.charCodeAt(i.length - 1);
      if (n >= 55296 && n <= 56319) {
        this.lastNeed = 2;
        this.lastTotal = 4;
        this.lastChar[0] = e[e.length - 2];
        this.lastChar[1] = e[e.length - 1];
        return i.slice(0, -1);
      }
    }
    return i;
  }
  this.lastNeed = 1;
  this.lastTotal = 2;
  this.lastChar[0] = e[e.length - 1];
  return e.toString("utf16le", t, e.length - 1);
}
function u(e) {
  var t = e && e.length ? this.write(e) : "";
  if (this.lastNeed) {
    var i = this.lastTotal - this.lastNeed;
    return t + this.lastChar.toString("utf16le", 0, i);
  }
  return t;
}
function l(e, t) {
  var i = (e.length - t) % 3;
  if (i === 0) {
    return e.toString("base64", t);
  } else {
    this.lastNeed = 3 - i;
    this.lastTotal = 3;
    if (i === 1) {
      this.lastChar[0] = e[e.length - 1];
    } else {
      this.lastChar[0] = e[e.length - 2];
      this.lastChar[1] = e[e.length - 1];
    }
    return e.toString("base64", t, e.length - i);
  }
}
function h(e) {
  var t = e && e.length ? this.write(e) : "";
  if (this.lastNeed) {
    return t + this.lastChar.toString("base64", 0, 3 - this.lastNeed);
  } else {
    return t;
  }
}
function f(e) {
  return e.toString(this.encoding);
}
function d(e) {
  if (e && e.length) {
    return this.write(e);
  } else {
    return "";
  }
}
exports.StringDecoder = o;
o.prototype.write = function (e) {
  if (e.length === 0) {
    return "";
  }
  var t;
  var i;
  if (this.lastNeed) {
    if ((t = this.fillLast(e)) === undefined) {
      return "";
    }
    i = this.lastNeed;
    this.lastNeed = 0;
  } else {
    i = 0;
  }
  if (i < e.length) {
    if (t) {
      return t + this.text(e, i);
    } else {
      return this.text(e, i);
    }
  } else {
    return t || "";
  }
};
o.prototype.end = function (e) {
  var t = e && e.length ? this.write(e) : "";
  if (this.lastNeed) {
    return t + "∩┐╜";
  } else {
    return t;
  }
};
o.prototype.text = function (e, t) {
  var i = function (e, t, i) {
    var n = t.length - 1;
    if (n < i) {
      return 0;
    }
    var r = a(t[n]);
    if (r >= 0) {
      if (r > 0) {
        e.lastNeed = r - 1;
      }
      return r;
    }
    if (--n < i || r === -2) {
      return 0;
    }
    if ((r = a(t[n])) >= 0) {
      if (r > 0) {
        e.lastNeed = r - 2;
      }
      return r;
    }
    if (--n < i || r === -2) {
      return 0;
    }
    if ((r = a(t[n])) >= 0) {
      if (r > 0) {
        if (r === 2) {
          r = 0;
        } else {
          e.lastNeed = r - 3;
        }
      }
      return r;
    }
    return 0;
  }(this, e, t);
  if (!this.lastNeed) {
    return e.toString("utf8", t);
  }
  this.lastTotal = i;
  var n = e.length - (i - this.lastNeed);
  e.copy(this.lastChar, 0, n);
  return e.toString("utf8", t, n);
};
o.prototype.fillLast = function (e) {
  if (this.lastNeed <= e.length) {
    e.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed);
    return this.lastChar.toString(this.encoding, 0, this.lastTotal);
  }
  e.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, e.length);
  this.lastNeed -= e.length;
};