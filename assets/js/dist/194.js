function overlay(game) {
  var scale = 2;
  var buttonscale = scale + 1;
  var patternScale = 8;
  var width = window.innerWidth;
  var height = window.innerHeight;
  var mouseOverButton = null;
  var tickRate = 500;
  var lastTick = 0;
  var blinkCount = 0;
  var blinkCopy = false;
  var ypos = Math.floor(height * 0.5) - scale * 120;
  var center = Math.floor(width * 0.5);
  var urlParams = new URLSearchParams(window.location.search);
  var url = window.location.href.split("?")[0];
  if (urlParams.has("size")) {
    urlParams.delete("size");
  }
  if (urlParams.has("host")) {
    var value = urlParams.get("host");
    urlParams.delete("host");
    urlParams.append("join", value);
    url += "?" + urlParams.toString();
    if (history.pushState) {
      window.history.pushState({
        path: url
      }, "", url);
    }
  } else {
    url = window.location.href;
  }
  var copyTextarea = document.querySelector(".js-copytextarea");
  copyTextarea.value = url;
  var allowedChars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ,.:-_'*!\\\"#%/()=+?[]{}<>@|$;";
  var username = "";
  if (game.settings && game.settings.username != "" && game.settings.username != null) {
    username = game.settings.username;
  }
  var state = 0;
  var canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  var context = canvas.getContext("2d");
  context.imageSmoothingEnabled = false;
  var div = document.getElementById("overlay");
  div.appendChild(canvas);
  div.style.width = width + "px";
  div.style.height = height + "px";
  var patternSize = patternScale * 16;
  var patternCanvas = document.createElement("canvas");
  patternCanvas.width = patternSize;
  patternCanvas.height = patternSize;
  var patternContext = patternCanvas.getContext("2d");
  patternContext.imageSmoothingEnabled = false;
  var loaded = 0;
  var totalLoad = 3;
  function checkLoading() {
    if (++loaded >= totalLoad) {
      patternContext.drawImage(bg, 0, 0, patternSize, patternSize);
      patternContext.fillStyle = "rgba(0,0,0,0.7)";
      patternContext.fillRect(0, 0, patternSize, patternSize);
      pattern = context.createPattern(patternCanvas, "repeat");
      obj.redraw();
    }
  }
  var bg = new Image();
  bg.onload = checkLoading;
  bg.src = "assets/textures/dirt.png";
  var button = new Image();
  button.onload = checkLoading;
  button.src = "assets/textures/button.png";
  var button_over = new Image();
  button_over.onload = checkLoading;
  button_over.src = "assets/textures/button_over.png";
  var pattern = context.createPattern(patternCanvas, "repeat");
  function drawText(e, t, i, n) {
    context.font = scale * 12 + "px Minecraft";
    context.textBaseline = "alphabetic";
    context.textAlign = "center";
    var r = scale * 2;
    context.fillStyle = "rgb(63,63,63)";
    context.fillText(e, t + r, i + r);
    context.fillStyle = n || "rgb(255,255,255)";
    context.fillText(e, t, i);
  }
  function makeButton(e, t, i, n) {
    return {
      str: e,
      x: t,
      y: i,
      over: false,
      func: n,
      widthscale: 1,
      key: null,
      draw: function () {
        if (this.widthscale < 1) {
          context.fillStyle = "rgba(0,0,0,1)";
          context.fillRect(center - scale + this.x * scale - button.width * 0.5 * buttonscale * this.widthscale, ypos + this.y * scale, scale * 2 + button.width * buttonscale * this.widthscale, button.height * buttonscale);
        }
        var e = button;
        if (this.over) {
          e = button_over;
        }
        context.drawImage(e, center + this.x * scale - button.width * 0.5 * buttonscale * this.widthscale, ypos + this.y * scale, button.width * buttonscale * this.widthscale, button.height * buttonscale);
        var t = "rgb(255,255,255)";
        if (this.over) {
          t = "rgb(255,255,160)";
        }
        drawText(this.str, center + this.x * scale, ypos + this.y * scale + scale * 19, t);
      }
    };
  }
  function submitUsername() {
    var e = username.trim();
    if (e !== game.hostInfo.hostName && e.length > 0) {
      game.settings.username = e;
      game.emit("saveSettings");
      game.setName(e);
      obj.hide();
    }
  }
  function copyUrl() {
    var e = document.querySelector(".js-copytextarea");
    e.focus();
    e.select();
    blinkCopy = true;
    obj.redraw();
    setTimeout(function () {
      blinkCopy = false;
      obj.redraw();
    }, 250);
    try {
      document.execCommand("copy");
    } catch (e) {}
  }
  function newGame() {
    var e = window.location.href.split("?")[0];
    window.location.href = e;
  }
  function takeOverHost() {
    var e = window.location.href.split("?")[0];
    window.location.href = e;
  }
  function newGameWebrtc() {
    obj.show(0);
  }
  var startButtonHost = makeButton("Start", 78, 170, submitUsername);
  startButtonHost.widthscale = 0.5;
  var startButtonClient = makeButton("Start", 0, 130, submitUsername);
  var copyButton = makeButton("Copy", 0, 80, copyUrl);
  var copyButtonHidden = makeButton("Copy Hidden", 0, 40, copyUrl);
  var newgameButton = makeButton("Launch a new game", 0, 130, newGame);
  var newgameHostButton = makeButton("Relaunch the game as a host", 0, 120, takeOverHost);
  var newgameButtonNoWebrtc = makeButton("Launch a new game", 0, 130, newGameWebrtc);
  var array0 = [startButtonHost, copyButton, copyButtonHidden];
  var array1 = [startButtonClient];
  var array2 = [newgameButton];
  var array3 = [newgameHostButton];
  var array4 = [newgameButton];
  var array5 = [newgameButton];
  var array6 = [newgameButtonNoWebrtc];
  var activeArray = array1;
  var obj = {
    isOpen: true,
    show: function show(openState) {
      state = openState;
      if (state == 1 && !obj.isWebRTCSupported) {
        state = 6;
      }
      activeArray = eval("array" + state);
      document.addEventListener("keypress", obj.keypress, false);
      document.addEventListener("keydown", obj.keydown, false);
      div.addEventListener("mousemove", this.mousemove, false);
      document.addEventListener("mousedown", this.press, false);
      obj.isOpen = true;
      obj.redraw();
      div.style.display = "block";
      document.exitPointerLock();
      if (game.inputs) {
        game.inputs.state.active = false;
      }
    },
    hide: function () {
      document.removeEventListener("keypress", obj.keypress);
      document.removeEventListener("keydown", obj.keydown);
      div.removeEventListener("mousemove", this.mousemove);
      document.removeEventListener("mousedown", this.press);
      obj.isOpen = false;
      div.style.display = "none";
      var e = document.getElementById("noa-container");
      setTimeout(function () {
        if (e != null) {
          e.requestPointerLock();
        }
      }, 200);
      if (game.inputs) {
        game.inputs.state.active = true;
      }
    },
    mousemove: function (e) {
      var t = e.layerX;
      var i = e.layerY;
      var n = null;
      for (var r = 0; r < activeArray.length; r++) {
        var o = activeArray[r];
        var a = center + o.x * scale - button.width * 0.5 * buttonscale * o.widthscale;
        var s = ypos + o.y * scale;
        var c = a + button.width * buttonscale * o.widthscale;
        var u = s + button.height * buttonscale;
        if (t > a && t < c && i > s && i < u) {
          n = r;
          break;
        }
      }
      if (n != null && n != mouseOverButton) {
        activeArray[n].over = true;
        obj.redraw();
      }
      if (n == null && mouseOverButton != null) {
        activeArray[mouseOverButton].over = false;
        obj.redraw();
      }
      mouseOverButton = n;
    },
    press: function (e) {
      if (activeArray[mouseOverButton] != null) {
        var t = activeArray[mouseOverButton].func;
        if (t != null) {
          t();
        }
      }
    },
    keydown: function (e) {
      if (e.keyCode != 13) {
        if (e.keyCode == 8 && username.length > 0) {
          username = username.substring(0, username.length - 1);
        }
        obj.redraw();
      } else {
        submitUsername();
      }
    },
    keypress: function (e) {
      var t = e.key;
      if (allowedChars.indexOf(t) >= 0 && username.length < 32) {
        username += t;
      }
      obj.redraw();
    },
    tick: function () {
      var e = performance.now();
      if (!(e < lastTick + tickRate)) {
        blinkCount++;
        obj.redraw();
        lastTick = e;
      }
    },
    redraw: function () {
      context.clearRect(0, 0, width, height);
      if (state <= 1 || state == 3) {
        context.fillStyle = "rgba(0,0,0,0.6)";
        context.fillRect(0, 0, width, height);
      } else {
        context.fillStyle = pattern;
        context.fillRect(0, 0, width, height);
      }
      context.font = scale * 14 + "px Minecraft, sans-serif";
      context.textBaseline = "alphabetic";
      context.textAlign = "center";
      context.strokeStyle = "rgba(255,255,255,1)";
      context.lineWidth = scale;
      var e = 0;
      if (state == 0) {
        drawText("Game generated!", center, ypos - scale * 10);
        if (obj.isWebRTCSupported) {
          drawText("You are the host. You can invite some (" + (game.hostInfo.maxPlayers - 1) + ") friends to join you.", center, ypos + scale * 24);
          var t = scale * 300;
          var i = scale * 30;
          copyButtonHidden.draw();
          context.fillStyle = "rgba(0,0,0,1)";
          if (blinkCopy) {
            context.fillStyle = "rgba(127,127,127,1)";
          }
          context.fillRect(width * 0.5 - t * 0.5, height * 0.5 - scale * 80, t, i);
          context.save();
          context.rect(width * 0.5 - t * 0.5, height * 0.5 - scale * 80, t, i);
          context.clip();
          drawText(url, center, ypos + scale * 60);
          context.restore();
          context.strokeRect(width * 0.5 - t * 0.5, height * 0.5 - scale * 80, t, i);
          copyButton.draw();
          e = scale * 40;
        } else {
          drawText("Your current browser does not have support for WebRTC.", center, ypos + scale * 24);
          drawText("That means you can only play in single player mode.", center, ypos + scale * 41);
          drawText("Please use another browser to play multiplayer,", center, ypos + scale * 58);
          startButtonHost.y = 130;
        }
        drawText("Pick a username and start the game.", center, ypos + scale * 115 + e);
        t = scale * 150;
        i = scale * 30;
        var n = scale * -78;
        context.fillStyle = "rgba(0,0,0,1)";
        context.fillRect(n + width * 0.5 - t * 0.5, height * 0.5 + scale * 10 + e, t, i);
        context.save();
        context.rect(n + width * 0.5 - t * 0.5, height * 0.5 + scale * 10 + e, t, i);
        context.clip();
        drawText(username, center + n, ypos + scale * 150 + e);
        var r = context.measureText(username).width;
        if (blinkCount % 2 == 0) {
          context.fillStyle = "rgba(255,255,255,1)";
          context.fillRect(n + center + r * 0.5, ypos + scale * 135 + e, scale, scale * 20);
        }
        context.restore();
        context.strokeRect(width * 0.5 - t * 0.5 + n, height * 0.5 + scale * 10 + e, t, i);
        startButtonHost.draw();
        drawText("Left click to place or mine blocks (right click to toggle).", center, ypos + scale * 190 + e);
      }
      if (state == 1) {
        var o = "Welcome!";
        if (game.hostInfo.hostName != "temp") {
          o = "Welcome to \"" + game.hostInfo.hostName + "\".";
        }
        drawText(o, center, ypos + scale * 0);
        drawText(" You are player " + game.hostInfo.playerCount + " of " + game.hostInfo.maxPlayers + ".", center, ypos + scale * 17);
        drawText("Pick a username and start the game.", center, ypos + scale * 115 + (e = scale * -40));
        t = scale * 300;
        i = scale * 30;
        context.fillStyle = "rgba(0,0,0,1)";
        context.fillRect(width * 0.5 - t * 0.5, height * 0.5 + scale * 10 + e, t, i);
        context.save();
        context.rect(width * 0.5 - t * 0.5, height * 0.5 + scale * 10 + e, t, i);
        context.clip();
        drawText(username, center, ypos + scale * 150 + e);
        r = context.measureText(username).width;
        if (blinkCount % 2 == 0) {
          context.fillStyle = "rgba(255,255,255,1)";
          context.fillRect(center + r * 0.5, ypos + scale * 135 + e, scale, scale * 20);
        }
        context.restore();
        context.strokeRect(width * 0.5 - t * 0.5, height * 0.5 + scale * 10 + e, t, i);
        startButtonClient.draw();
        drawText("Left click to place or mine blocks (right click to toggle).", center, ypos + scale * 240 + e);
      }
      if (state == 2) {
        drawText("The game you are trying to join is full.", center, ypos + scale * 88);
        drawText("Come back later or host you own game.", center, ypos + scale * 105);
        newgameButton.draw();
      }
      if (state == 3) {
        drawText("The End!", center, ypos + scale * 4);
        drawText("The host left the game.", center, ypos + scale * 38);
        drawText("If you launch a new game you will become the host and be able to", center, ypos + scale * 75);
        drawText("invite friends. The new game will be based on this world.", center, ypos + scale * 92);
        newgameHostButton.draw();
      }
      if (state == 4) {
        drawText("The game you are trying to join doesn't exist.", center, ypos + scale * 88);
        drawText("You can still host a new game and invite your friends.", center, ypos + scale * 105);
        newgameButton.draw();
      }
      if (state == 5) {
        drawText("You were kicked!", center, ypos + scale * 88);
        drawText("You can host a new game and invite your own friends.", center, ypos + scale * 105);
        newgameButton.draw();
      }
      if (state == 6) {
        drawText("Your current browser does not have support for WebRTC.", center, ypos + scale * 71);
        drawText("If you want to join a game, please use another browser.", center, ypos + scale * 88);
        drawText("Or you can launch a single player game.", center, ypos + scale * 105);
        newgameButtonNoWebrtc.draw();
      }
    },
    resize: function () {
      scale = 2;
      if (window.innerHeight < 600) {
        scale = 1;
      }
      buttonscale = scale * 1.5;
      width = window.innerWidth;
      height = window.innerHeight;
      center = Math.floor(width * 0.5);
      ypos = Math.floor(height * 0.5) - scale * 120;
      canvas.width = width;
      canvas.height = height;
      div.style.width = width + "px";
      div.style.height = height + "px";
      context.imageSmoothingEnabled = false;
      obj.redraw();
    },
    isWebRTCSupported: false
  };
  try {
    var remoteConnection = new RTCPeerConnection();
    remoteConnection.ondatachannel = function (e) {};
    obj.isWebRTCSupported = true;
  } catch (e) {}
  obj.hide();
  return obj;
}
module.exports = function (e) {
  return overlay(e);
};