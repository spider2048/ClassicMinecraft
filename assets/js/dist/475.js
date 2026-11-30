module.exports = r;
var n = require("./util-browser.js")._extend;
function r() {
  this.components = {};
  this.comps = this.components;
  this._uid = 1;
  this._data = {};
  this._systems = [];
  this._renderSystems = [];
  this._deferredEntityRemovals = [];
  this._deferredCompRemovals = [];
  this._deferredMultiCompRemovals = [];
}
function o(e) {
  (function (e) {
    while (e._deferredEntityRemovals.length) {
      var t = e._deferredEntityRemovals.pop();
      c(e, t);
    }
  })(e);
  u(e);
  (function (e) {
    while (e._deferredMultiCompRemovals.length) {
      var t = e._deferredMultiCompRemovals.pop();
      h(e, t.id, t.comp, t.state);
      t.state = null;
    }
  })(e);
}
function a(e) {
  if (!s) {
    s = true;
    setTimeout(function () {
      o(e);
      s = false;
    }, 0);
  }
}
var s = false;
function c(e, t) {
  for (var i = Object.keys(e._data), n = 0; n < i.length; n++) {
    var r = i[n];
    if (e._data[r].hash[t]) {
      e.removeComponent(t, r, true);
    }
  }
}
function u(e) {
  while (e._deferredCompRemovals.length) {
    var t = e._deferredCompRemovals.pop();
    l(e, t.id, t.comp);
  }
}
function l(e, t, i) {
  var n = e.components[i];
  if (n) {
    var r = e._data[i];
    if (r && r.hash[t]) {
      if (n.onRemove) {
        if (n.multi) {
          r.hash[t].forEach(function (e) {
            n.onRemove(t, e);
          });
        } else {
          n.onRemove(t, r.hash[t]);
        }
      }
      if (n.multi) {
        r.hash[t].length = 0;
      }
      var o = r.map[t];
      var a = r.list;
      if (o === a.length - 1) {
        a.pop();
      } else {
        a[o] = a.pop();
        var s = a[o].__id;
        r.map[s] = o;
      }
      delete r.hash[t];
      delete r.map[t];
    }
  }
}
function h(e, t, i, n) {
  var r = e.components[i];
  if (r) {
    var o = e._data[i];
    if (o) {
      var a = o.hash[t];
      if (a) {
        var s = a.indexOf(n);
        if (!(s < 0)) {
          if (r.onRemove && r.onRemove) {
            r.onRemove(t, n);
          }
          a.splice(s, 1);
          if (a.length === 0) {
            e.removeComponent(t, i, true);
          }
        }
      }
    }
  }
}
r.prototype.createEntity = function (e) {
  var t = this._uid++;
  if (e && e.length) {
    for (var i = 0; i < e.length; i++) {
      this.addComponent(t, e[i]);
    }
  }
  return t;
};
r.prototype.deleteEntity = function (e, t) {
  if (t) {
    c(this, e);
  } else {
    this._deferredEntityRemovals.push(e);
    a(this);
  }
  return this;
};
r.prototype.createComponent = function (e) {
  if (!e) {
    throw "Missing component definition";
  }
  var t = e.name;
  if (!t) {
    throw "Component definition must have a name property.";
  }
  if (typeof t != "string") {
    throw "Component name must be a string.";
  }
  if (t === "") {
    throw "Component name must be a non-empty string.";
  }
  if (this._data[t]) {
    throw "Component \"" + t + "\" already exists.";
  }
  var i = {
    name: t,
    state: e.state || {},
    onAdd: e.onAdd || null,
    onRemove: e.onRemove || null,
    system: e.system || null,
    renderSystem: e.renderSystem || null,
    multi: !!e.multi
  };
  this.components[t] = i;
  if (i.system) {
    this._systems.push(t);
  }
  if (i.renderSystem) {
    this._renderSystems.push(t);
  }
  this._data[t] = {
    list: [],
    hash: {},
    map: {}
  };
  return t;
};
r.prototype.deleteComponent = function (e) {
  var t = this._data[e];
  if (!t) {
    throw "Unknown component: " + e + ".";
  }
  for (var i = t.list; i.length;) {
    var n = i[i.length - 1].__id;
    this.removeComponent(n, e, true);
  }
  var r = this._systems.indexOf(e);
  if (r > -1) {
    this._systems.splice(r, 1);
  }
  if ((r = this._renderSystems.indexOf(e)) > -1) {
    this._renderSystems.splice(r, 1);
  }
  delete this.components[e];
  delete this._data[e];
  return this;
};
r.prototype.addComponent = function (e, t, i) {
  var r = this.components[t];
  var o = this._data[t];
  if (!o) {
    throw "Unknown component: " + t + ".";
  }
  var a = false;
  this._deferredCompRemovals.forEach(function (i) {
    if (i.id === e && i.comp === t) {
      a = true;
    }
  });
  if (a) {
    u(this);
  }
  if (o.hash[e] && !r.multi) {
    throw "Entity already has component: " + t + ".";
  }
  var s = {
    __id: e
  };
  n(s, r.state);
  n(s, i);
  s.__id = e;
  if (r.multi) {
    var c = o.hash[e];
    if (!c) {
      c = [];
      o.hash[e] = c;
      o.list.push(c);
      o.map[e] = o.list.length - 1;
    }
    c.push(s);
  } else {
    o.hash[e] = s;
    o.list.push(s);
    o.map[e] = o.list.length - 1;
  }
  if (r.onAdd) {
    r.onAdd(e, s);
  }
  return this;
};
r.prototype.hasComponent = function (e, t) {
  var i = this._data[t];
  if (!i) {
    throw "Unknown component: " + t + ".";
  }
  return i.hash[e] !== undefined;
};
r.prototype.removeComponent = function (e, t, i) {
  var n = this.components[t];
  var r = this._data[t];
  if (!r) {
    throw "Unknown component: " + t + ".";
  }
  if (!r.hash[e]) {
    if (n.multi) {
      return this;
    }
    throw "Entity does not have component: " + t + ".";
  }
  if (i) {
    l(this, e, t);
  } else {
    this._deferredCompRemovals.push({
      id: e,
      comp: t
    });
    a(this);
  }
  return this;
};
r.prototype.getState = function (e, t) {
  var i = this._data[t];
  if (!i) {
    throw "Unknown component: " + t + ".";
  }
  return i.hash[e];
};
r.prototype.getStateAccessor = function (e) {
  if (!this._data[e]) {
    throw "Unknown component: " + e + ".";
  }
  var t = this._data[e].hash;
  return function (e) {
    return t[e];
  };
};
r.prototype.getComponentAccessor = function (e) {
  if (!this._data[e]) {
    throw "Unknown component: " + e + ".";
  }
  var t = this._data[e].hash;
  return function (e) {
    return t[e] !== undefined;
  };
};
r.prototype.getStatesList = function (e) {
  var t = this._data[e];
  if (!t) {
    throw "Unknown component: " + e + ".";
  }
  return t.list;
};
r.prototype.tick = function (e) {
  o(this);
  for (var t = this._systems, i = 0; i < t.length; ++i) {
    var n = t[i];
    var r = this._data[n].list;
    this.components[n].system(e, r);
  }
  o(this);
  return this;
};
r.prototype.render = function (e) {
  o(this);
  for (var t = this._renderSystems, i = 0; i < t.length; ++i) {
    var n = t[i];
    var r = this._data[n].list;
    this.components[n].renderSystem(e, r);
  }
  o(this);
  return this;
};
r.prototype.removeMultiComponent = function (e, t, i, n) {
  var r = this.components[t];
  var o = this._data[t];
  if (!o) {
    throw "Unknown component: " + t + ".";
  }
  if (!r.multi) {
    throw "removeMultiComponent called on non-multi component";
  }
  var a = o.hash[e];
  if (!a || !a[i]) {
    throw "Multicomponent " + t + " instance not found at index " + i;
  }
  var s = a[i];
  if (n) {
    h(this, e, t, s);
  } else {
    this._deferredMultiCompRemovals.push({
      id: e,
      comp: t,
      state: s
    });
  }
  return this;
};