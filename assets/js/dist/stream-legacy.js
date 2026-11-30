(exports = module.exports = require("./stream-readable.js")).Stream = exports;
exports.Readable = exports;
exports.Writable = require("./stream-writable.js");
exports.Duplex = require("./stream-duplex.js");
exports.Transform = require("./stream-transform.js");
exports.PassThrough = require("./stream-passthrough.js");