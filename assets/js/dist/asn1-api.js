var n = exports;
n.bignum = require("./bn.js");
n.define = require("./asn1-entity.js").define;
n.base = require("./asn1-base.js");
n.constants = require("./asn1-reverse-map.js");
n.decoders = require("./asn1-decoders.js");
n.encoders = require("./asn1-encoders.js");