var n = exports;
n.version = require("./elliptic-package-metadata.js").version;
n.utils = require("./elliptic-utils.js");
n.rand = require("./brorand.js");
n.curve = require("./elliptic-curve.js");
n.curves = require("./elliptic-curves.js");
n.ec = require("./elliptic-ec.js");
n.eddsa = require("./elliptic-eddsa.js");