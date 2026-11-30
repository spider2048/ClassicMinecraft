var e = require("./es6-promise-alias.js");
function n(t, i, n, r, o, a, s) {
  try {
    var c = t[a](s);
    var u = c.value;
  } catch (e) {
    n(e);
    return;
  }
  if (c.done) {
    i(u);
  } else {
    e.resolve(u).then(r, o);
  }
}
function r(t) {
  return function () {
    var i = this;
    var r = arguments;
    return new e(function (e, o) {
      var a = t.apply(i, r);
      function s(t) {
        n(a, e, o, s, c, "next", t);
      }
      function c(t) {
        n(a, e, o, s, c, "throw", t);
      }
      s(undefined);
    });
  };
}
function o(e, t) {
  for (var i = 0; i < t.length; i++) {
    var n = t[i];
    n.enumerable = n.enumerable || false;
    n.configurable = true;
    if ("value" in n) {
      n.writable = true;
    }
    Object.defineProperty(e, n.key, n);
  }
}
var a = require("./397.js");
var s = function () {
  function t() {
    (function (e, t) {
      if (!(e instanceof t)) {
        throw new TypeError("Cannot call a class as a function");
      }
    })(this, t);
  }
  var i;
  var n;
  var s;
  i = t;
  n = null;
  s = [{
    key: "init",
    value: function () {
      self.baseUrl = a.backendBaseUrl;
      self.socket = null;
    }
  }, {
    key: "getICECandidates",
    value: function (i) {
      return new e(function (e, n) {
        t.executeXhr("/get-ice-candidates/" + i, "get").then(function (t) {
          e([JSON.parse(t).v.iceServers]);
        });
      });
    }
  }, {
    key: "getNewGame",
    value: function () {
      return new e(function (e, i) {
        t.executeXhr("/game", "get").then(function (i) {
          var n = JSON.parse(i);
          e(n);
          setInterval(function () {
            t.executeXhr("/game/" + n.code + "/heartbeat", "put").then(function (e) {});
          }, 30000);
        });
      });
    }
  }, {
    key: "getGame",
    value: function (i) {
      if (i == null) {
        return t.getNewGame();
      } else {
        return new e(function (e, n) {
          t.executeXhr("/game/" + i, "get").then(function (t) {
            e(JSON.parse(t));
          }, function (t) {
            e(null);
          });
        });
      }
    }
  }, {
    key: "listenForData",
    value: function () {
      var e = r(regeneratorRuntime.mark(function e(t, i) {
        return regeneratorRuntime.wrap(function (e) {
          while (true) {
            switch (e.prev = e.next) {
              case 0:
                if (self.socket !== null) {
                  e.next = 3;
                  break;
                }
                console.log("no socket!");
                return e.abrupt("return");
              case 3:
                socket.addEventListener("message", function (e) {
                  var t = JSON.parse(e.data);
                  var n = {
                    payload: t.p,
                    meta: t.m,
                    msgEvent: t.o,
                    to: t.m.t,
                    from: t.m.f
                  };
                  i(n);
                });
              case 4:
              case "end":
                return e.stop();
            }
          }
        }, e, this);
      }));
      return function (t, i) {
        return e.apply(this, arguments);
      };
    }()
  }, {
    key: "createSignalingChannel",
    value: function () {
      var i = r(regeneratorRuntime.mark(function i(n, o) {
        return regeneratorRuntime.wrap(function (i) {
          while (true) {
            switch (i.prev = i.next) {
              case 0:
                return i.abrupt("return", new e(function () {
                  var e = r(regeneratorRuntime.mark(function e(i, r) {
                    var a;
                    return regeneratorRuntime.wrap(function (e) {
                      while (true) {
                        switch (e.prev = e.next) {
                          case 0:
                            e.next = 2;
                            return t.executeXhr("/create-channel/" + n, "get");
                          case 2:
                            e.next = 4;
                            return t.getWebSocket(n, o);
                          case 4:
                            a = e.sent;
                            self.socket = a;
                            a.addEventListener("open", function () {
                              i();
                              setInterval(function () {
                                a.send("ping");
                              }, 800);
                            });
                          case 7:
                          case "end":
                            return e.stop();
                        }
                      }
                    }, e, this);
                  }));
                  return function (t, i) {
                    return e.apply(this, arguments);
                  };
                }()));
              case 1:
              case "end":
                return i.stop();
            }
          }
        }, i, this);
      }));
      return function (e, t) {
        return i.apply(this, arguments);
      };
    }()
  }, {
    key: "joinSignalingChannel",
    value: function () {
      var i = r(regeneratorRuntime.mark(function i(n, o) {
        return regeneratorRuntime.wrap(function (i) {
          while (true) {
            switch (i.prev = i.next) {
              case 0:
                return i.abrupt("return", new e(function () {
                  var e = r(regeneratorRuntime.mark(function e(i, r) {
                    var a;
                    return regeneratorRuntime.wrap(function (e) {
                      while (true) {
                        switch (e.prev = e.next) {
                          case 0:
                            e.next = 2;
                            return t.getWebSocket(n, o);
                          case 2:
                            a = e.sent;
                            self.socket = a;
                            a.addEventListener("open", function () {
                              i();
                              setInterval(function () {
                                a.send("ping");
                              }, 800);
                            });
                          case 5:
                          case "end":
                            return e.stop();
                        }
                      }
                    }, e, this);
                  }));
                  return function (t, i) {
                    return e.apply(this, arguments);
                  };
                }()));
              case 1:
              case "end":
                return i.stop();
            }
          }
        }, i, this);
      }));
      return function (e, t) {
        return i.apply(this, arguments);
      };
    }()
  }, {
    key: "sendSignalingTo",
    value: function () {
      var e = r(regeneratorRuntime.mark(function e(t, i, n, r) {
        var o;
        return regeneratorRuntime.wrap(function (e) {
          while (true) {
            switch (e.prev = e.next) {
              case 0:
                if (self.socket !== null) {
                  e.next = 3;
                  break;
                }
                console.log("no socket!");
                return e.abrupt("return");
              case 3:
                o = {
                  t: "u",
                  m: {
                    f: t + "/" + n,
                    t: i,
                    o: "message"
                  },
                  p: {
                    signal: JSON.stringify(r)
                  }
                };
                self.socket.send(JSON.stringify(o));
              case 5:
              case "end":
                return e.stop();
            }
          }
        }, e, this);
      }));
      return function (t, i, n, r) {
        return e.apply(this, arguments);
      };
    }()
  }, {
    key: "getWebSocket",
    value: function () {
      var e = r(regeneratorRuntime.mark(function e(i, n) {
        var r;
        var o;
        var a;
        return regeneratorRuntime.wrap(function (e) {
          while (true) {
            switch (e.prev = e.next) {
              case 0:
                e.t0 = JSON;
                e.next = 3;
                return t.executeXhr("/get-signaling-token/" + i + "/" + n, "get");
              case 3:
                e.t1 = e.sent;
                r = e.t0.parse.call(e.t0, e.t1).v;
                e.t2 = JSON;
                e.next = 8;
                return t.executeXhr("/get-signaling-host/" + i + "/" + n, "get");
              case 8:
                e.t3 = e.sent;
                o = e.t2.parse.call(e.t2, e.t3).v;
                a = o + "/v2/" + r;
                return e.abrupt("return", new WebSocket(a));
              case 12:
              case "end":
                return e.stop();
            }
          }
        }, e, this);
      }));
      return function (t, i) {
        return e.apply(this, arguments);
      };
    }()
  }, {
    key: "addPlayerToGame",
    value: function (i, n) {
      return new e(function (e, n) {
        t.executeXhr("/game/" + i, "put").then(function (t) {
          e(JSON.parse(t));
        });
      });
    }
  }, {
    key: "pathUrl",
    value: function (e) {
      return self.baseUrl + e;
    }
  }, {
    key: "executeXhr",
    value: function (i, n) {
      return new e(function (e, r) {
        var o = new XMLHttpRequest();
        var a = t.pathUrl(i);
        o.open(n, a);
        o.onreadystatechange = function () {
          if (o.readyState === 4 && o.status === 404) {
            r();
          }
        };
        o.send();
        o.onload = function () {
          e(o.responseText);
        };
        o.onerror = function (e) {
          console.log(e);
          r(e);
        };
      });
    }
  }];
  if (n) {
    o(i.prototype, n);
  }
  if (s) {
    o(i, s);
  }
  return t;
}();
exports.a = s;