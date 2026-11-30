var t = require("./es6-promise-alias.js");
var n = require("./buffer-browser.js").Buffer;
function r(e, i, n, r, o, a, s) {
  try {
    var c = e[a](s);
    var u = c.value;
  } catch (e) {
    n(e);
    return;
  }
  if (c.done) {
    i(u);
  } else {
    t.resolve(u).then(r, o);
  }
}
function o(e) {
  return (o = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
module.exports = f;
var a = require("./debug-browser.js")("simple-peer");
var s = require("./webrtc-support.js");
var c = require("./inherits.js");
var u = require("./randombytes-browser.js");
var l = require("./stream-legacy.js");
var h = 5000;
function f(e) {
  var i;
  var n;
  var r = this;
  if (!(r instanceof f)) {
    return new f(e);
  }
  r._id = u(4).toString("hex").slice(0, 7);
  r._debug("new peer %o", e);
  e = Object.assign({
    allowHalfOpen: false
  }, e);
  l.Duplex.call(r, e);
  r.channelName = e.initiator ? e.channelName || u(20).toString("hex") : null;
  r._isChromium = typeof window != "undefined" && !!window.webkitRTCPeerConnection;
  r.initiator = e.initiator || false;
  r.channelConfig = e.channelConfig || f.channelConfig;
  r.config = Object.assign({}, f.config, e.config);
  r.constraints = r._transformConstraints(e.constraints || f.constraints);
  r.offerConstraints = r._transformConstraints(e.offerConstraints || {});
  r.answerConstraints = r._transformConstraints(e.answerConstraints || {});
  r.sdpTransform = e.sdpTransform || function (e) {
    return e;
  };
  r.streams = e.streams || (e.stream ? [e.stream] : []);
  r.trickle = e.trickle === undefined || e.trickle;
  r.allowHalfTrickle = e.allowHalfTrickle !== undefined && e.allowHalfTrickle;
  r.iceCompleteTimeout = e.iceCompleteTimeout || h;
  r.destroyed = false;
  r.connected = false;
  r.remoteAddress = undefined;
  r.remoteFamily = undefined;
  r.remotePort = undefined;
  r.localAddress = undefined;
  r.localPort = undefined;
  r._wrtc = e.wrtc && o(e.wrtc) === "object" ? e.wrtc : s();
  if (!r._wrtc) {
    throw typeof window == "undefined" ? p("No WebRTC support: Specify `opts.wrtc` option in this environment", "ERR_WEBRTC_SUPPORT") : p("No WebRTC support: Not a supported browser", "ERR_WEBRTC_SUPPORT");
  }
  r._pcReady = false;
  r._channelReady = false;
  r._iceComplete = false;
  r._iceCompleteTimer = null;
  r._channel = null;
  r._pendingCandidates = [];
  r._isNegotiating = !r.initiator;
  r._batchedNegotiation = false;
  r._queuedNegotiation = false;
  r._sendersAwaitingStable = [];
  r._senderMap = new Map();
  r._firstStable = true;
  r._closingInterval = null;
  r._remoteTracks = [];
  r._remoteStreams = [];
  r._chunk = null;
  r._cb = null;
  r._interval = null;
  r._pc = new r._wrtc.RTCPeerConnection(r.config, r.constraints);
  if (r._isChromium || r._wrtc && r._wrtc.electronDaemon) {
    i = r._wrtc.RTCPeerConnection;
    (n = r._pc).createOffer = function (e) {
      var n = this;
      return new t(function (t, r) {
        i.prototype.createOffer.call(n, t, r, e);
      });
    };
    n.createAnswer = function (e) {
      var n = this;
      return new t(function (t, r) {
        i.prototype.createAnswer.call(n, t, r, e);
      });
    };
    n.setLocalDescription = function (e) {
      var n = this;
      return new t(function (t, r) {
        i.prototype.setLocalDescription.call(n, e, t, r);
      });
    };
    n.setRemoteDescription = function (e) {
      var n = this;
      return new t(function (t, r) {
        i.prototype.setRemoteDescription.call(n, e, t, r);
      });
    };
  }
  r._isReactNativeWebrtc = typeof r._pc._peerConnectionId == "number";
  r._pc.oniceconnectionstatechange = function () {
    r._onIceStateChange();
  };
  r._pc.onicegatheringstatechange = function () {
    r._onIceStateChange();
  };
  r._pc.onsignalingstatechange = function () {
    r._onSignalingStateChange();
  };
  r._pc.onicecandidate = function (e) {
    r._onIceCandidate(e);
  };
  if (r.initiator) {
    r._setupData({
      channel: r._pc.createDataChannel(r.channelName, r.channelConfig)
    });
  } else {
    r._pc.ondatachannel = function (e) {
      r._setupData(e);
    };
  }
  if ("addTrack" in r._pc) {
    if (r.streams) {
      r.streams.forEach(function (e) {
        r.addStream(e);
      });
    }
    r._pc.ontrack = function (e) {
      r._onTrack(e);
    };
  }
  if (r.initiator) {
    r._needsNegotiation();
  }
  r._onFinishBound = function () {
    r._onFinish();
  };
  r.once("finish", r._onFinishBound);
}
function d(e) {
  return e.replace(/a=ice-options:trickle\s\n/g, "");
}
function p(e, t) {
  var i = new Error(e);
  i.code = t;
  return i;
}
function m() {}
c(f, l.Duplex);
f.WEBRTC_SUPPORT = !!s();
f.config = {
  iceServers: [{
    urls: "stun:stun.l.google.com:19302"
  }, {
    urls: "stun:global.stun.twilio.com:3478?transport=udp"
  }]
};
f.constraints = {};
f.channelConfig = {};
Object.defineProperty(f.prototype, "bufferSize", {
  get: function () {
    return this._channel && this._channel.bufferedAmount || 0;
  }
});
f.prototype.address = function () {
  return {
    port: this.localPort,
    family: "IPv4",
    address: this.localAddress
  };
};
f.prototype.signal = function (e) {
  var t = this;
  if (t.destroyed) {
    throw p("cannot signal after peer is destroyed", "ERR_SIGNALING");
  }
  if (typeof e == "string") {
    try {
      e = JSON.parse(e);
    } catch (t) {
      e = {};
    }
  }
  t._debug("signal()");
  if (e.renegotiate && t.initiator) {
    t._debug("got request to renegotiate");
    t._needsNegotiation();
  }
  if (e.candidate) {
    if (t._pc.remoteDescription && t._pc.remoteDescription.type) {
      t._addIceCandidate(e.candidate);
    } else {
      t._pendingCandidates.push(e.candidate);
    }
  }
  if (e.sdp) {
    t._pc.setRemoteDescription(new t._wrtc.RTCSessionDescription(e)).then(function () {
      if (!t.destroyed) {
        t._pendingCandidates.forEach(function (e) {
          t._addIceCandidate(e);
        });
        t._pendingCandidates = [];
        if (t._pc.remoteDescription.type === "offer") {
          t._createAnswer();
        }
      }
    }).catch(function (e) {
      t.destroy(p(e, "ERR_SET_REMOTE_DESCRIPTION"));
    });
  }
  if (!e.sdp && !e.candidate && !e.renegotiate) {
    t.destroy(p("signal() called with invalid signal data", "ERR_SIGNALING"));
  }
};
f.prototype._addIceCandidate = function (e) {
  var t = this;
  try {
    t._pc.addIceCandidate(new t._wrtc.RTCIceCandidate(e), m, function (e) {
      t.destroy(p(e, "ERR_ADD_ICE_CANDIDATE"));
    });
  } catch (e) {
    t.destroy(p("error adding candidate: " + e.message, "ERR_ADD_ICE_CANDIDATE"));
  }
};
f.prototype.send = function (e) {
  this._channel.send(e);
};
f.prototype.addStream = function (e) {
  var t = this;
  t._debug("addStream()");
  e.getTracks().forEach(function (i) {
    t.addTrack(i, e);
  });
};
f.prototype.addTrack = function (e, t) {
  this._debug("addTrack()");
  var i = this._pc.addTrack(e, t);
  var n = this._senderMap.get(e) || new Map();
  n.set(t, i);
  this._senderMap.set(e, n);
  this._needsNegotiation();
};
f.prototype.replaceTrack = function () {
  var e;
  e = regeneratorRuntime.mark(function e(t, i, n) {
    var r;
    var o;
    var a;
    return regeneratorRuntime.wrap(function (e) {
      while (true) {
        switch (e.prev = e.next) {
          case 0:
            (r = this)._debug("replaceTrack()");
            o = r._senderMap.get(t);
            if (!(a = o ? o.get(n) : null)) {
              r.destroy(new Error("Cannot replace track that was never added."));
            }
            if (i) {
              r._senderMap.set(i, o);
            }
            if (a.replaceTrack == null) {
              e.next = 11;
              break;
            }
            e.next = 9;
            return a.replaceTrack(i);
          case 9:
            e.next = 12;
            break;
          case 11:
            r.destroy(p("replaceTrack is not supported in this browser", "ERR_UNSUPPORTED_REPLACETRACK"));
          case 12:
          case "end":
            return e.stop();
        }
      }
    }, e, this);
  });
  function i() {
    var i = this;
    var n = arguments;
    return new t(function (t, o) {
      var a = e.apply(i, n);
      function s(e) {
        r(a, t, o, s, c, "next", e);
      }
      function c(e) {
        r(a, t, o, s, c, "throw", e);
      }
      s(undefined);
    });
  }
  return function (e, t, n) {
    return i.apply(this, arguments);
  };
}();
f.prototype.removeTrack = function (e, t) {
  this._debug("removeSender()");
  var i = this._senderMap.get(e);
  var n = i ? i.get(t) : null;
  if (!n) {
    this.destroy(new Error("Cannot remove track that was never added."));
  }
  try {
    this._pc.removeTrack(n);
  } catch (e) {
    if (e.name === "NS_ERROR_UNEXPECTED") {
      this._sendersAwaitingStable.push(n);
    } else {
      this.destroy(e);
    }
  }
};
f.prototype.removeStream = function (e) {
  var t = this;
  t._debug("removeSenders()");
  e.getTracks().forEach(function (i) {
    t.removeTrack(i, e);
  });
};
f.prototype._needsNegotiation = function () {
  var e = this;
  e._debug("_needsNegotiation");
  if (!e._batchedNegotiation) {
    e._batchedNegotiation = true;
    setTimeout(function () {
      e._batchedNegotiation = false;
      e._debug("starting batched negotiation");
      e.negotiate();
    }, 0);
  }
};
f.prototype.negotiate = function () {
  if (this.initiator) {
    if (this._isNegotiating) {
      this._queuedNegotiation = true;
      this._debug("already negotiating, queueing");
    } else {
      this._debug("start negotiation");
      this._createOffer();
    }
  } else if (!this._isNegotiating) {
    this._debug("requesting negotiation from initiator");
    this.emit("signal", {
      renegotiate: true
    });
  }
  this._isNegotiating = true;
};
f.prototype.destroy = function (e) {
  this._destroy(e, function () {});
};
f.prototype._destroy = function (e, t) {
  if (!this.destroyed) {
    this._debug("destroy (error: %s)", e && (e.message || e));
    this.readable = this.writable = false;
    if (!this._readableState.ended) {
      this.push(null);
    }
    if (!this._writableState.finished) {
      this.end();
    }
    this.destroyed = true;
    this.connected = false;
    this._pcReady = false;
    this._channelReady = false;
    this._remoteTracks = null;
    this._remoteStreams = null;
    this._senderMap = null;
    clearInterval(this._closingInterval);
    this._closingInterval = null;
    clearInterval(this._interval);
    this._interval = null;
    this._chunk = null;
    this._cb = null;
    if (this._onFinishBound) {
      this.removeListener("finish", this._onFinishBound);
    }
    this._onFinishBound = null;
    if (this._channel) {
      try {
        this._channel.close();
      } catch (e) {}
      this._channel.onmessage = null;
      this._channel.onopen = null;
      this._channel.onclose = null;
      this._channel.onerror = null;
    }
    if (this._pc) {
      try {
        this._pc.close();
      } catch (e) {}
      this._pc.oniceconnectionstatechange = null;
      this._pc.onicegatheringstatechange = null;
      this._pc.onsignalingstatechange = null;
      this._pc.onicecandidate = null;
      if ("addTrack" in this._pc) {
        this._pc.ontrack = null;
      }
      this._pc.ondatachannel = null;
    }
    this._pc = null;
    this._channel = null;
    if (e) {
      this.emit("error", e);
    }
    this.emit("close");
    t();
  }
};
f.prototype._setupData = function (e) {
  var t = this;
  if (!e.channel) {
    return t.destroy(p("Data channel event is missing `channel` property", "ERR_DATA_CHANNEL"));
  }
  t._channel = e.channel;
  t._channel.binaryType = "arraybuffer";
  if (typeof t._channel.bufferedAmountLowThreshold == "number") {
    t._channel.bufferedAmountLowThreshold = 65536;
  }
  t.channelName = t._channel.label;
  t._channel.onmessage = function (e) {
    t._onChannelMessage(e);
  };
  t._channel.onbufferedamountlow = function () {
    t._onChannelBufferedAmountLow();
  };
  t._channel.onopen = function () {
    t._onChannelOpen();
  };
  t._channel.onclose = function () {
    t._onChannelClose();
  };
  t._channel.onerror = function (e) {
    t.destroy(p(e, "ERR_DATA_CHANNEL"));
  };
  var i = false;
  t._closingInterval = setInterval(function () {
    if (t._channel && t._channel.readyState === "closing") {
      if (i) {
        t._onChannelClose();
      }
      i = true;
    } else {
      i = false;
    }
  }, 5000);
};
f.prototype._read = function () {};
f.prototype._write = function (e, t, i) {
  if (this.destroyed) {
    return i(p("cannot write after peer is destroyed", "ERR_DATA_CHANNEL"));
  }
  if (this.connected) {
    try {
      this.send(e);
    } catch (e) {
      return this.destroy(p(e, "ERR_DATA_CHANNEL"));
    }
    if (this._channel.bufferedAmount > 65536) {
      this._debug("start backpressure: bufferedAmount %d", this._channel.bufferedAmount);
      this._cb = i;
    } else {
      i(null);
    }
  } else {
    this._debug("write before connect");
    this._chunk = e;
    this._cb = i;
  }
};
f.prototype._onFinish = function () {
  var e = this;
  function t() {
    setTimeout(function () {
      e.destroy();
    }, 1000);
  }
  if (!e.destroyed) {
    if (e.connected) {
      t();
    } else {
      e.once("connect", t);
    }
  }
};
f.prototype._startIceCompleteTimeout = function () {
  a("started iceComplete timeout");
  var e = this;
  if (!e.destroyed && !e._iceCompleteTimer) {
    e._iceCompleteTimer = setTimeout(function () {
      if (!e._iceComplete) {
        e._iceComplete = true;
        e.emit("iceTimeout");
        e.emit("_iceComplete");
      }
    }, this.iceCompleteTimeout);
  }
};
f.prototype._createOffer = function () {
  var e = this;
  if (!e.destroyed) {
    e._pc.createOffer(e.offerConstraints).then(function (t) {
      function i() {
        if (!e.destroyed) {
          var i = e._pc.localDescription || t;
          e._debug("signal");
          e.emit("signal", {
            type: i.type,
            sdp: i.sdp
          });
        }
      }
      if (!e.destroyed) {
        if (!e.trickle && !e.allowHalfTrickle) {
          t.sdp = d(t.sdp);
        }
        t.sdp = e.sdpTransform(t.sdp);
        e._pc.setLocalDescription(t).then(function () {
          e._debug("createOffer success");
          if (e.destroyed) {
            return;
          }
          if (e.trickle || e._iceComplete) {
            i();
          } else {
            e.once("_iceComplete", i);
          }
        }).catch(function (t) {
          e.destroy(p(t, "ERR_SET_LOCAL_DESCRIPTION"));
        });
      }
    }).catch(function (t) {
      e.destroy(p(t, "ERR_CREATE_OFFER"));
    });
  }
};
f.prototype._createAnswer = function () {
  var e = this;
  if (!e.destroyed) {
    e._pc.createAnswer(e.answerConstraints).then(function (t) {
      function i() {
        if (!e.destroyed) {
          var i = e._pc.localDescription || t;
          e._debug("signal");
          e.emit("signal", {
            type: i.type,
            sdp: i.sdp
          });
        }
      }
      if (!e.destroyed) {
        if (!e.trickle && !e.allowHalfTrickle) {
          t.sdp = d(t.sdp);
        }
        t.sdp = e.sdpTransform(t.sdp);
        e._pc.setLocalDescription(t).then(function () {
          if (e.destroyed) {
            return;
          }
          if (e.trickle || e._iceComplete) {
            i();
          } else {
            e.once("_iceComplete", i);
          }
        }).catch(function (t) {
          e.destroy(p(t, "ERR_SET_LOCAL_DESCRIPTION"));
        });
      }
    }).catch(function (t) {
      e.destroy(p(t, "ERR_CREATE_ANSWER"));
    });
  }
};
f.prototype._onIceStateChange = function () {
  if (!this.destroyed) {
    var e = this._pc.iceConnectionState;
    var t = this._pc.iceGatheringState;
    this._debug("iceStateChange (connection: %s) (gathering: %s)", e, t);
    this.emit("iceStateChange", e, t);
    if (e === "connected" || e === "completed") {
      this._pcReady = true;
      this._maybeReady();
    }
    if (e === "failed") {
      this.destroy(p("Ice connection failed.", "ERR_ICE_CONNECTION_FAILURE"));
    }
    if (e === "closed") {
      this.destroy(new Error("Ice connection closed."));
    }
  }
};
f.prototype.getStats = function (e) {
  var t = this;
  if (t._pc.getStats.length === 0) {
    t._pc.getStats().then(function (t) {
      var i = [];
      t.forEach(function (e) {
        i.push(e);
      });
      e(null, i);
    }, function (t) {
      e(t);
    });
  } else if (t._isReactNativeWebrtc) {
    t._pc.getStats(null, function (t) {
      var i = [];
      t.forEach(function (e) {
        i.push(e);
      });
      e(null, i);
    }, function (t) {
      e(t);
    });
  } else if (t._pc.getStats.length > 0) {
    t._pc.getStats(function (i) {
      if (!t.destroyed) {
        var n = [];
        i.result().forEach(function (e) {
          var t = {};
          e.names().forEach(function (i) {
            t[i] = e.stat(i);
          });
          t.id = e.id;
          t.type = e.type;
          t.timestamp = e.timestamp;
          n.push(t);
        });
        e(null, n);
      }
    }, function (t) {
      e(t);
    });
  } else {
    e(null, []);
  }
};
f.prototype._maybeReady = function () {
  var e = this;
  e._debug("maybeReady pc %s channel %s", e._pcReady, e._channelReady);
  if (!e.connected && !e._connecting && e._pcReady && e._channelReady) {
    e._connecting = true;
    (function t() {
      if (!e.destroyed) {
        e.getStats(function (i, n) {
          if (!e.destroyed) {
            if (i) {
              n = [];
            }
            var r = {};
            var o = {};
            var a = {};
            var s = false;
            n.forEach(function (e) {
              if (e.type === "remotecandidate" || e.type === "remote-candidate") {
                r[e.id] = e;
              }
              if (e.type === "localcandidate" || e.type === "local-candidate") {
                o[e.id] = e;
              }
              if (e.type === "candidatepair" || e.type === "candidate-pair") {
                a[e.id] = e;
              }
            });
            n.forEach(function (e) {
              if (e.type === "transport" && e.selectedCandidatePairId) {
                u(a[e.selectedCandidatePairId]);
              }
              if (e.type === "googCandidatePair" && e.googActiveConnection === "true" || (e.type === "candidatepair" || e.type === "candidate-pair") && e.selected) {
                u(e);
              }
            });
            if (s || Object.keys(a).length && !Object.keys(o).length) {
              e._connecting = false;
              e.connected = true;
              if (e._chunk) {
                try {
                  e.send(e._chunk);
                } catch (i) {
                  return e.destroy(p(i, "ERR_DATA_CHANNEL"));
                }
                e._chunk = null;
                e._debug("sent chunk from \"write before connect\"");
                var c = e._cb;
                e._cb = null;
                c(null);
              }
              if (typeof e._channel.bufferedAmountLowThreshold != "number") {
                e._interval = setInterval(function () {
                  e._onInterval();
                }, 150);
                if (e._interval.unref) {
                  e._interval.unref();
                }
              }
              e._debug("connect");
              e.emit("connect");
            } else {
              setTimeout(t, 100);
            }
          }
          function u(t) {
            s = true;
            var i = o[t.localCandidateId];
            if (i && i.ip) {
              e.localAddress = i.ip;
              e.localPort = Number(i.port);
            } else if (i && i.ipAddress) {
              e.localAddress = i.ipAddress;
              e.localPort = Number(i.portNumber);
            } else if (typeof t.googLocalAddress == "string") {
              i = t.googLocalAddress.split(":");
              e.localAddress = i[0];
              e.localPort = Number(i[1]);
            }
            var n = r[t.remoteCandidateId];
            if (n && n.ip) {
              e.remoteAddress = n.ip;
              e.remotePort = Number(n.port);
            } else if (n && n.ipAddress) {
              e.remoteAddress = n.ipAddress;
              e.remotePort = Number(n.portNumber);
            } else if (typeof t.googRemoteAddress == "string") {
              n = t.googRemoteAddress.split(":");
              e.remoteAddress = n[0];
              e.remotePort = Number(n[1]);
            }
            e.remoteFamily = "IPv4";
            e._debug("connect local: %s:%s remote: %s:%s", e.localAddress, e.localPort, e.remoteAddress, e.remotePort);
          }
        });
      }
    })();
  }
};
f.prototype._onInterval = function () {
  if (!!this._cb && !!this._channel && !(this._channel.bufferedAmount > 65536)) {
    this._onChannelBufferedAmountLow();
  }
};
f.prototype._onSignalingStateChange = function () {
  var e = this;
  if (!e.destroyed) {
    if (e._pc.signalingState === "stable" && !e._firstStable) {
      e._isNegotiating = false;
      e._debug("flushing sender queue", e._sendersAwaitingStable);
      e._sendersAwaitingStable.forEach(function (t) {
        e._pc.removeTrack(t);
        e._queuedNegotiation = true;
      });
      e._sendersAwaitingStable = [];
      if (e._queuedNegotiation) {
        e._debug("flushing negotiation queue");
        e._queuedNegotiation = false;
        e._needsNegotiation();
      }
      e._debug("negotiate");
      e.emit("negotiate");
    }
    e._firstStable = false;
    e._debug("signalingStateChange %s", e._pc.signalingState);
    e.emit("signalingStateChange", e._pc.signalingState);
  }
};
f.prototype._onIceCandidate = function (e) {
  if (!this.destroyed) {
    if (e.candidate && this.trickle) {
      this.emit("signal", {
        candidate: {
          candidate: e.candidate.candidate,
          sdpMLineIndex: e.candidate.sdpMLineIndex,
          sdpMid: e.candidate.sdpMid
        }
      });
    } else if (!e.candidate && !this._iceComplete) {
      this._iceComplete = true;
      this.emit("_iceComplete");
    }
    if (e.candidate) {
      this._startIceCompleteTimeout();
    }
  }
};
f.prototype._onChannelMessage = function (e) {
  if (!this.destroyed) {
    var t = e.data;
    if (t instanceof ArrayBuffer) {
      t = n.from(t);
    }
    this.push(t);
  }
};
f.prototype._onChannelBufferedAmountLow = function () {
  if (!this.destroyed && this._cb) {
    this._debug("ending backpressure: bufferedAmount %d", this._channel.bufferedAmount);
    var e = this._cb;
    this._cb = null;
    e(null);
  }
};
f.prototype._onChannelOpen = function () {
  if (!this.connected && !this.destroyed) {
    this._debug("on channel open");
    this._channelReady = true;
    this._maybeReady();
  }
};
f.prototype._onChannelClose = function () {
  if (!this.destroyed) {
    this._debug("on channel close");
    this.destroy();
  }
};
f.prototype._onTrack = function (e) {
  var t = this;
  if (!t.destroyed) {
    e.streams.forEach(function (i) {
      t._debug("on track");
      t.emit("track", e.track, i);
      t._remoteTracks.push({
        track: e.track,
        stream: i
      });
      if (!t._remoteStreams.some(function (e) {
        return e.id === i.id;
      })) {
        t._remoteStreams.push(i);
        setTimeout(function () {
          t.emit("stream", i);
        }, 0);
      }
    });
  }
};
f.prototype.setConstraints = function (e) {
  if (this.initiator) {
    this.offerConstraints = this._transformConstraints(e);
  } else {
    this.answerConstraints = this._transformConstraints(e);
  }
};
f.prototype._debug = function () {
  var e = [].slice.call(arguments);
  e[0] = "[" + this._id + "] " + e[0];
  a.apply(null, e);
};
f.prototype._transformConstraints = function (e) {
  if (Object.keys(e).length === 0) {
    return e;
  }
  if ((e.mandatory || e.optional) && !this._isChromium) {
    var t = Object.assign({}, e.optional, e.mandatory);
    if (t.OfferToReceiveVideo !== undefined) {
      t.offerToReceiveVideo = t.OfferToReceiveVideo;
      delete t.OfferToReceiveVideo;
    }
    if (t.OfferToReceiveAudio !== undefined) {
      t.offerToReceiveAudio = t.OfferToReceiveAudio;
      delete t.OfferToReceiveAudio;
    }
    return t;
  }
  if (e.mandatory || e.optional || !this._isChromium) {
    return e;
  } else {
    if (e.offerToReceiveVideo !== undefined) {
      e.OfferToReceiveVideo = e.offerToReceiveVideo;
      delete e.offerToReceiveVideo;
    }
    if (e.offerToReceiveAudio !== undefined) {
      e.OfferToReceiveAudio = e.offerToReceiveAudio;
      delete e.offerToReceiveAudio;
    }
    return {
      mandatory: e
    };
  }
};