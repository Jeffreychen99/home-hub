var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod2) => function __require() {
  try {
    return mod2 || (0, cb[__getOwnPropNames(cb)[0]])((mod2 = { exports: {} }).exports, mod2), mod2.exports;
  } catch (e) {
    throw mod2 = 0, e;
  }
};
var __copyProps = (to, from, except, desc2) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc2 = __getOwnPropDesc(from, key)) || desc2.enumerable });
  }
  return to;
};
var __toESM = (mod2, isNodeMode, target) => (target = mod2 != null ? __create(__getProtoOf(mod2)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod2 || !mod2.__esModule ? __defProp(target, "default", { value: mod2, enumerable: true }) : target,
  mod2
));

// node_modules/gl-matrix/cjs/common.js
var require_common = __commonJS({
  "node_modules/gl-matrix/cjs/common.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.RANDOM = exports.EPSILON = exports.ARRAY_TYPE = exports.ANGLE_ORDER = void 0;
    exports.equals = equals;
    exports.round = round;
    exports.setMatrixArrayType = setMatrixArrayType;
    exports.toDegree = toDegree;
    exports.toRadian = toRadian;
    var EPSILON = exports.EPSILON = 1e-6;
    var ARRAY_TYPE = exports.ARRAY_TYPE = typeof Float32Array !== "undefined" ? Float32Array : Array;
    var RANDOM = exports.RANDOM = Math.random;
    var ANGLE_ORDER = exports.ANGLE_ORDER = "zyx";
    function round(a) {
      if (a >= 0) return Math.round(a);
      return a % 0.5 === 0 ? Math.floor(a) : Math.round(a);
    }
    function setMatrixArrayType(type) {
      exports.ARRAY_TYPE = ARRAY_TYPE = type;
    }
    var degree = Math.PI / 180;
    var radian = 180 / Math.PI;
    function toRadian(a) {
      return a * degree;
    }
    function toDegree(a) {
      return a * radian;
    }
    function equals(a, b2) {
      var tolerance = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : EPSILON;
      return Math.abs(a - b2) <= tolerance * Math.max(1, Math.abs(a), Math.abs(b2));
    }
  }
});

// node_modules/gl-matrix/cjs/mat2.js
var require_mat2 = __commonJS({
  "node_modules/gl-matrix/cjs/mat2.js"(exports) {
    "use strict";
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.LDU = LDU;
    exports.add = add;
    exports.adjoint = adjoint;
    exports.clone = clone;
    exports.copy = copy;
    exports.create = create;
    exports.determinant = determinant;
    exports.equals = equals;
    exports.exactEquals = exactEquals;
    exports.frob = frob;
    exports.fromRotation = fromRotation;
    exports.fromScaling = fromScaling;
    exports.fromValues = fromValues;
    exports.identity = identity;
    exports.invert = invert;
    exports.mul = void 0;
    exports.multiply = multiply;
    exports.multiplyScalar = multiplyScalar;
    exports.multiplyScalarAndAdd = multiplyScalarAndAdd;
    exports.rotate = rotate;
    exports.scale = scale;
    exports.set = set;
    exports.str = str;
    exports.sub = void 0;
    exports.subtract = subtract;
    exports.transpose = transpose;
    var glMatrix = _interopRequireWildcard(require_common());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o = t2 ? n : r) {
          if (o.has(e2)) return o.get(e2);
          o.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out2 = new glMatrix.ARRAY_TYPE(4);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out2[1] = 0;
        out2[2] = 0;
      }
      out2[0] = 1;
      out2[3] = 1;
      return out2;
    }
    function clone(a) {
      var out2 = new glMatrix.ARRAY_TYPE(4);
      out2[0] = a[0];
      out2[1] = a[1];
      out2[2] = a[2];
      out2[3] = a[3];
      return out2;
    }
    function copy(out2, a) {
      out2[0] = a[0];
      out2[1] = a[1];
      out2[2] = a[2];
      out2[3] = a[3];
      return out2;
    }
    function identity(out2) {
      out2[0] = 1;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 1;
      return out2;
    }
    function fromValues(m00, m01, m10, m11) {
      var out2 = new glMatrix.ARRAY_TYPE(4);
      out2[0] = m00;
      out2[1] = m01;
      out2[2] = m10;
      out2[3] = m11;
      return out2;
    }
    function set(out2, m00, m01, m10, m11) {
      out2[0] = m00;
      out2[1] = m01;
      out2[2] = m10;
      out2[3] = m11;
      return out2;
    }
    function transpose(out2, a) {
      if (out2 === a) {
        var a1 = a[1];
        out2[1] = a[2];
        out2[2] = a1;
      } else {
        out2[0] = a[0];
        out2[1] = a[2];
        out2[2] = a[1];
        out2[3] = a[3];
      }
      return out2;
    }
    function invert(out2, a) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var det = a0 * a3 - a2 * a1;
      if (!det) {
        return null;
      }
      det = 1 / det;
      out2[0] = a3 * det;
      out2[1] = -a1 * det;
      out2[2] = -a2 * det;
      out2[3] = a0 * det;
      return out2;
    }
    function adjoint(out2, a) {
      var a0 = a[0];
      out2[0] = a[3];
      out2[1] = -a[1];
      out2[2] = -a[2];
      out2[3] = a0;
      return out2;
    }
    function determinant(a) {
      return a[0] * a[3] - a[2] * a[1];
    }
    function multiply(out2, a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3];
      out2[0] = a0 * b0 + a2 * b1;
      out2[1] = a1 * b0 + a3 * b1;
      out2[2] = a0 * b22 + a2 * b3;
      out2[3] = a1 * b22 + a3 * b3;
      return out2;
    }
    function rotate(out2, a, rad) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      out2[0] = a0 * c + a2 * s;
      out2[1] = a1 * c + a3 * s;
      out2[2] = a0 * -s + a2 * c;
      out2[3] = a1 * -s + a3 * c;
      return out2;
    }
    function scale(out2, a, v) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var v0 = v[0], v1 = v[1];
      out2[0] = a0 * v0;
      out2[1] = a1 * v0;
      out2[2] = a2 * v1;
      out2[3] = a3 * v1;
      return out2;
    }
    function fromRotation(out2, rad) {
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      out2[0] = c;
      out2[1] = s;
      out2[2] = -s;
      out2[3] = c;
      return out2;
    }
    function fromScaling(out2, v) {
      out2[0] = v[0];
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = v[1];
      return out2;
    }
    function str(a) {
      return "mat2(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ")";
    }
    function frob(a) {
      return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3]);
    }
    function LDU(L, D, U, a) {
      L[2] = a[2] / a[0];
      U[0] = a[0];
      U[1] = a[1];
      U[3] = a[3] - L[2] * U[1];
      return [L, D, U];
    }
    function add(out2, a, b2) {
      out2[0] = a[0] + b2[0];
      out2[1] = a[1] + b2[1];
      out2[2] = a[2] + b2[2];
      out2[3] = a[3] + b2[3];
      return out2;
    }
    function subtract(out2, a, b2) {
      out2[0] = a[0] - b2[0];
      out2[1] = a[1] - b2[1];
      out2[2] = a[2] - b2[2];
      out2[3] = a[3] - b2[3];
      return out2;
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1] && a[2] === b2[2] && a[3] === b2[3];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b22) <= glMatrix.EPSILON * Math.max(1, Math.abs(a2), Math.abs(b22)) && Math.abs(a3 - b3) <= glMatrix.EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3));
    }
    function multiplyScalar(out2, a, b2) {
      out2[0] = a[0] * b2;
      out2[1] = a[1] * b2;
      out2[2] = a[2] * b2;
      out2[3] = a[3] * b2;
      return out2;
    }
    function multiplyScalarAndAdd(out2, a, b2, scale2) {
      out2[0] = a[0] + b2[0] * scale2;
      out2[1] = a[1] + b2[1] * scale2;
      out2[2] = a[2] + b2[2] * scale2;
      out2[3] = a[3] + b2[3] * scale2;
      return out2;
    }
    var mul = exports.mul = multiply;
    var sub = exports.sub = subtract;
  }
});

// node_modules/gl-matrix/cjs/mat2d.js
var require_mat2d = __commonJS({
  "node_modules/gl-matrix/cjs/mat2d.js"(exports) {
    "use strict";
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.add = add;
    exports.clone = clone;
    exports.copy = copy;
    exports.create = create;
    exports.determinant = determinant;
    exports.equals = equals;
    exports.exactEquals = exactEquals;
    exports.frob = frob;
    exports.fromRotation = fromRotation;
    exports.fromScaling = fromScaling;
    exports.fromTranslation = fromTranslation;
    exports.fromValues = fromValues;
    exports.identity = identity;
    exports.invert = invert;
    exports.mul = void 0;
    exports.multiply = multiply;
    exports.multiplyScalar = multiplyScalar;
    exports.multiplyScalarAndAdd = multiplyScalarAndAdd;
    exports.rotate = rotate;
    exports.scale = scale;
    exports.set = set;
    exports.str = str;
    exports.sub = void 0;
    exports.subtract = subtract;
    exports.translate = translate;
    var glMatrix = _interopRequireWildcard(require_common());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o = t2 ? n : r) {
          if (o.has(e2)) return o.get(e2);
          o.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out2 = new glMatrix.ARRAY_TYPE(6);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out2[1] = 0;
        out2[2] = 0;
        out2[4] = 0;
        out2[5] = 0;
      }
      out2[0] = 1;
      out2[3] = 1;
      return out2;
    }
    function clone(a) {
      var out2 = new glMatrix.ARRAY_TYPE(6);
      out2[0] = a[0];
      out2[1] = a[1];
      out2[2] = a[2];
      out2[3] = a[3];
      out2[4] = a[4];
      out2[5] = a[5];
      return out2;
    }
    function copy(out2, a) {
      out2[0] = a[0];
      out2[1] = a[1];
      out2[2] = a[2];
      out2[3] = a[3];
      out2[4] = a[4];
      out2[5] = a[5];
      return out2;
    }
    function identity(out2) {
      out2[0] = 1;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 1;
      out2[4] = 0;
      out2[5] = 0;
      return out2;
    }
    function fromValues(a, b2, c, d, tx, ty) {
      var out2 = new glMatrix.ARRAY_TYPE(6);
      out2[0] = a;
      out2[1] = b2;
      out2[2] = c;
      out2[3] = d;
      out2[4] = tx;
      out2[5] = ty;
      return out2;
    }
    function set(out2, a, b2, c, d, tx, ty) {
      out2[0] = a;
      out2[1] = b2;
      out2[2] = c;
      out2[3] = d;
      out2[4] = tx;
      out2[5] = ty;
      return out2;
    }
    function invert(out2, a) {
      var aa = a[0], ab = a[1], ac = a[2], ad = a[3];
      var atx = a[4], aty = a[5];
      var det = aa * ad - ab * ac;
      if (!det) {
        return null;
      }
      det = 1 / det;
      out2[0] = ad * det;
      out2[1] = -ab * det;
      out2[2] = -ac * det;
      out2[3] = aa * det;
      out2[4] = (ac * aty - ad * atx) * det;
      out2[5] = (ab * atx - aa * aty) * det;
      return out2;
    }
    function determinant(a) {
      return a[0] * a[3] - a[1] * a[2];
    }
    function multiply(out2, a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3], b4 = b2[4], b5 = b2[5];
      out2[0] = a0 * b0 + a2 * b1;
      out2[1] = a1 * b0 + a3 * b1;
      out2[2] = a0 * b22 + a2 * b3;
      out2[3] = a1 * b22 + a3 * b3;
      out2[4] = a0 * b4 + a2 * b5 + a4;
      out2[5] = a1 * b4 + a3 * b5 + a5;
      return out2;
    }
    function rotate(out2, a, rad) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5];
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      out2[0] = a0 * c + a2 * s;
      out2[1] = a1 * c + a3 * s;
      out2[2] = a0 * -s + a2 * c;
      out2[3] = a1 * -s + a3 * c;
      out2[4] = a4;
      out2[5] = a5;
      return out2;
    }
    function scale(out2, a, v) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5];
      var v0 = v[0], v1 = v[1];
      out2[0] = a0 * v0;
      out2[1] = a1 * v0;
      out2[2] = a2 * v1;
      out2[3] = a3 * v1;
      out2[4] = a4;
      out2[5] = a5;
      return out2;
    }
    function translate(out2, a, v) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5];
      var v0 = v[0], v1 = v[1];
      out2[0] = a0;
      out2[1] = a1;
      out2[2] = a2;
      out2[3] = a3;
      out2[4] = a0 * v0 + a2 * v1 + a4;
      out2[5] = a1 * v0 + a3 * v1 + a5;
      return out2;
    }
    function fromRotation(out2, rad) {
      var s = Math.sin(rad), c = Math.cos(rad);
      out2[0] = c;
      out2[1] = s;
      out2[2] = -s;
      out2[3] = c;
      out2[4] = 0;
      out2[5] = 0;
      return out2;
    }
    function fromScaling(out2, v) {
      out2[0] = v[0];
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = v[1];
      out2[4] = 0;
      out2[5] = 0;
      return out2;
    }
    function fromTranslation(out2, v) {
      out2[0] = 1;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 1;
      out2[4] = v[0];
      out2[5] = v[1];
      return out2;
    }
    function str(a) {
      return "mat2d(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ", " + a[4] + ", " + a[5] + ")";
    }
    function frob(a) {
      return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3] + a[4] * a[4] + a[5] * a[5] + 1);
    }
    function add(out2, a, b2) {
      out2[0] = a[0] + b2[0];
      out2[1] = a[1] + b2[1];
      out2[2] = a[2] + b2[2];
      out2[3] = a[3] + b2[3];
      out2[4] = a[4] + b2[4];
      out2[5] = a[5] + b2[5];
      return out2;
    }
    function subtract(out2, a, b2) {
      out2[0] = a[0] - b2[0];
      out2[1] = a[1] - b2[1];
      out2[2] = a[2] - b2[2];
      out2[3] = a[3] - b2[3];
      out2[4] = a[4] - b2[4];
      out2[5] = a[5] - b2[5];
      return out2;
    }
    function multiplyScalar(out2, a, b2) {
      out2[0] = a[0] * b2;
      out2[1] = a[1] * b2;
      out2[2] = a[2] * b2;
      out2[3] = a[3] * b2;
      out2[4] = a[4] * b2;
      out2[5] = a[5] * b2;
      return out2;
    }
    function multiplyScalarAndAdd(out2, a, b2, scale2) {
      out2[0] = a[0] + b2[0] * scale2;
      out2[1] = a[1] + b2[1] * scale2;
      out2[2] = a[2] + b2[2] * scale2;
      out2[3] = a[3] + b2[3] * scale2;
      out2[4] = a[4] + b2[4] * scale2;
      out2[5] = a[5] + b2[5] * scale2;
      return out2;
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1] && a[2] === b2[2] && a[3] === b2[3] && a[4] === b2[4] && a[5] === b2[5];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3], b4 = b2[4], b5 = b2[5];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b22) <= glMatrix.EPSILON * Math.max(1, Math.abs(a2), Math.abs(b22)) && Math.abs(a3 - b3) <= glMatrix.EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= glMatrix.EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= glMatrix.EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5));
    }
    var mul = exports.mul = multiply;
    var sub = exports.sub = subtract;
  }
});

// node_modules/gl-matrix/cjs/mat3.js
var require_mat3 = __commonJS({
  "node_modules/gl-matrix/cjs/mat3.js"(exports) {
    "use strict";
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.add = add;
    exports.adjoint = adjoint;
    exports.clone = clone;
    exports.copy = copy;
    exports.create = create;
    exports.determinant = determinant;
    exports.equals = equals;
    exports.exactEquals = exactEquals;
    exports.frob = frob;
    exports.fromMat2d = fromMat2d;
    exports.fromMat4 = fromMat4;
    exports.fromQuat = fromQuat;
    exports.fromRotation = fromRotation;
    exports.fromScaling = fromScaling;
    exports.fromTranslation = fromTranslation;
    exports.fromValues = fromValues;
    exports.identity = identity;
    exports.invert = invert;
    exports.mul = void 0;
    exports.multiply = multiply;
    exports.multiplyScalar = multiplyScalar;
    exports.multiplyScalarAndAdd = multiplyScalarAndAdd;
    exports.normalFromMat4 = normalFromMat4;
    exports.projection = projection;
    exports.rotate = rotate;
    exports.scale = scale;
    exports.set = set;
    exports.str = str;
    exports.sub = void 0;
    exports.subtract = subtract;
    exports.translate = translate;
    exports.transpose = transpose;
    var glMatrix = _interopRequireWildcard(require_common());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o = t2 ? n : r) {
          if (o.has(e2)) return o.get(e2);
          o.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out2 = new glMatrix.ARRAY_TYPE(9);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out2[1] = 0;
        out2[2] = 0;
        out2[3] = 0;
        out2[5] = 0;
        out2[6] = 0;
        out2[7] = 0;
      }
      out2[0] = 1;
      out2[4] = 1;
      out2[8] = 1;
      return out2;
    }
    function fromMat4(out2, a) {
      out2[0] = a[0];
      out2[1] = a[1];
      out2[2] = a[2];
      out2[3] = a[4];
      out2[4] = a[5];
      out2[5] = a[6];
      out2[6] = a[8];
      out2[7] = a[9];
      out2[8] = a[10];
      return out2;
    }
    function clone(a) {
      var out2 = new glMatrix.ARRAY_TYPE(9);
      out2[0] = a[0];
      out2[1] = a[1];
      out2[2] = a[2];
      out2[3] = a[3];
      out2[4] = a[4];
      out2[5] = a[5];
      out2[6] = a[6];
      out2[7] = a[7];
      out2[8] = a[8];
      return out2;
    }
    function copy(out2, a) {
      out2[0] = a[0];
      out2[1] = a[1];
      out2[2] = a[2];
      out2[3] = a[3];
      out2[4] = a[4];
      out2[5] = a[5];
      out2[6] = a[6];
      out2[7] = a[7];
      out2[8] = a[8];
      return out2;
    }
    function fromValues(m00, m01, m02, m10, m11, m12, m20, m21, m22) {
      var out2 = new glMatrix.ARRAY_TYPE(9);
      out2[0] = m00;
      out2[1] = m01;
      out2[2] = m02;
      out2[3] = m10;
      out2[4] = m11;
      out2[5] = m12;
      out2[6] = m20;
      out2[7] = m21;
      out2[8] = m22;
      return out2;
    }
    function set(out2, m00, m01, m02, m10, m11, m12, m20, m21, m22) {
      out2[0] = m00;
      out2[1] = m01;
      out2[2] = m02;
      out2[3] = m10;
      out2[4] = m11;
      out2[5] = m12;
      out2[6] = m20;
      out2[7] = m21;
      out2[8] = m22;
      return out2;
    }
    function identity(out2) {
      out2[0] = 1;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 0;
      out2[4] = 1;
      out2[5] = 0;
      out2[6] = 0;
      out2[7] = 0;
      out2[8] = 1;
      return out2;
    }
    function transpose(out2, a) {
      if (out2 === a) {
        var a01 = a[1], a02 = a[2], a12 = a[5];
        out2[1] = a[3];
        out2[2] = a[6];
        out2[3] = a01;
        out2[5] = a[7];
        out2[6] = a02;
        out2[7] = a12;
      } else {
        out2[0] = a[0];
        out2[1] = a[3];
        out2[2] = a[6];
        out2[3] = a[1];
        out2[4] = a[4];
        out2[5] = a[7];
        out2[6] = a[2];
        out2[7] = a[5];
        out2[8] = a[8];
      }
      return out2;
    }
    function invert(out2, a) {
      var a00 = a[0], a01 = a[1], a02 = a[2];
      var a10 = a[3], a11 = a[4], a12 = a[5];
      var a20 = a[6], a21 = a[7], a22 = a[8];
      var b01 = a22 * a11 - a12 * a21;
      var b11 = -a22 * a10 + a12 * a20;
      var b21 = a21 * a10 - a11 * a20;
      var det = a00 * b01 + a01 * b11 + a02 * b21;
      if (!det) {
        return null;
      }
      det = 1 / det;
      out2[0] = b01 * det;
      out2[1] = (-a22 * a01 + a02 * a21) * det;
      out2[2] = (a12 * a01 - a02 * a11) * det;
      out2[3] = b11 * det;
      out2[4] = (a22 * a00 - a02 * a20) * det;
      out2[5] = (-a12 * a00 + a02 * a10) * det;
      out2[6] = b21 * det;
      out2[7] = (-a21 * a00 + a01 * a20) * det;
      out2[8] = (a11 * a00 - a01 * a10) * det;
      return out2;
    }
    function adjoint(out2, a) {
      var a00 = a[0], a01 = a[1], a02 = a[2];
      var a10 = a[3], a11 = a[4], a12 = a[5];
      var a20 = a[6], a21 = a[7], a22 = a[8];
      out2[0] = a11 * a22 - a12 * a21;
      out2[1] = a02 * a21 - a01 * a22;
      out2[2] = a01 * a12 - a02 * a11;
      out2[3] = a12 * a20 - a10 * a22;
      out2[4] = a00 * a22 - a02 * a20;
      out2[5] = a02 * a10 - a00 * a12;
      out2[6] = a10 * a21 - a11 * a20;
      out2[7] = a01 * a20 - a00 * a21;
      out2[8] = a00 * a11 - a01 * a10;
      return out2;
    }
    function determinant(a) {
      var a00 = a[0], a01 = a[1], a02 = a[2];
      var a10 = a[3], a11 = a[4], a12 = a[5];
      var a20 = a[6], a21 = a[7], a22 = a[8];
      return a00 * (a22 * a11 - a12 * a21) + a01 * (-a22 * a10 + a12 * a20) + a02 * (a21 * a10 - a11 * a20);
    }
    function multiply(out2, a, b2) {
      var a00 = a[0], a01 = a[1], a02 = a[2];
      var a10 = a[3], a11 = a[4], a12 = a[5];
      var a20 = a[6], a21 = a[7], a22 = a[8];
      var b00 = b2[0], b01 = b2[1], b02 = b2[2];
      var b10 = b2[3], b11 = b2[4], b12 = b2[5];
      var b20 = b2[6], b21 = b2[7], b22 = b2[8];
      out2[0] = b00 * a00 + b01 * a10 + b02 * a20;
      out2[1] = b00 * a01 + b01 * a11 + b02 * a21;
      out2[2] = b00 * a02 + b01 * a12 + b02 * a22;
      out2[3] = b10 * a00 + b11 * a10 + b12 * a20;
      out2[4] = b10 * a01 + b11 * a11 + b12 * a21;
      out2[5] = b10 * a02 + b11 * a12 + b12 * a22;
      out2[6] = b20 * a00 + b21 * a10 + b22 * a20;
      out2[7] = b20 * a01 + b21 * a11 + b22 * a21;
      out2[8] = b20 * a02 + b21 * a12 + b22 * a22;
      return out2;
    }
    function translate(out2, a, v) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a10 = a[3], a11 = a[4], a12 = a[5], a20 = a[6], a21 = a[7], a22 = a[8], x = v[0], y = v[1];
      out2[0] = a00;
      out2[1] = a01;
      out2[2] = a02;
      out2[3] = a10;
      out2[4] = a11;
      out2[5] = a12;
      out2[6] = x * a00 + y * a10 + a20;
      out2[7] = x * a01 + y * a11 + a21;
      out2[8] = x * a02 + y * a12 + a22;
      return out2;
    }
    function rotate(out2, a, rad) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a10 = a[3], a11 = a[4], a12 = a[5], a20 = a[6], a21 = a[7], a22 = a[8], s = Math.sin(rad), c = Math.cos(rad);
      out2[0] = c * a00 + s * a10;
      out2[1] = c * a01 + s * a11;
      out2[2] = c * a02 + s * a12;
      out2[3] = c * a10 - s * a00;
      out2[4] = c * a11 - s * a01;
      out2[5] = c * a12 - s * a02;
      out2[6] = a20;
      out2[7] = a21;
      out2[8] = a22;
      return out2;
    }
    function scale(out2, a, v) {
      var x = v[0], y = v[1];
      out2[0] = x * a[0];
      out2[1] = x * a[1];
      out2[2] = x * a[2];
      out2[3] = y * a[3];
      out2[4] = y * a[4];
      out2[5] = y * a[5];
      out2[6] = a[6];
      out2[7] = a[7];
      out2[8] = a[8];
      return out2;
    }
    function fromTranslation(out2, v) {
      out2[0] = 1;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 0;
      out2[4] = 1;
      out2[5] = 0;
      out2[6] = v[0];
      out2[7] = v[1];
      out2[8] = 1;
      return out2;
    }
    function fromRotation(out2, rad) {
      var s = Math.sin(rad), c = Math.cos(rad);
      out2[0] = c;
      out2[1] = s;
      out2[2] = 0;
      out2[3] = -s;
      out2[4] = c;
      out2[5] = 0;
      out2[6] = 0;
      out2[7] = 0;
      out2[8] = 1;
      return out2;
    }
    function fromScaling(out2, v) {
      out2[0] = v[0];
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 0;
      out2[4] = v[1];
      out2[5] = 0;
      out2[6] = 0;
      out2[7] = 0;
      out2[8] = 1;
      return out2;
    }
    function fromMat2d(out2, a) {
      out2[0] = a[0];
      out2[1] = a[1];
      out2[2] = 0;
      out2[3] = a[2];
      out2[4] = a[3];
      out2[5] = 0;
      out2[6] = a[4];
      out2[7] = a[5];
      out2[8] = 1;
      return out2;
    }
    function fromQuat(out2, q) {
      var x = q[0], y = q[1], z = q[2], w = q[3];
      var x2 = x + x;
      var y2 = y + y;
      var z2 = z + z;
      var xx = x * x2;
      var yx = y * x2;
      var yy = y * y2;
      var zx = z * x2;
      var zy = z * y2;
      var zz = z * z2;
      var wx = w * x2;
      var wy = w * y2;
      var wz = w * z2;
      out2[0] = 1 - yy - zz;
      out2[3] = yx - wz;
      out2[6] = zx + wy;
      out2[1] = yx + wz;
      out2[4] = 1 - xx - zz;
      out2[7] = zy - wx;
      out2[2] = zx - wy;
      out2[5] = zy + wx;
      out2[8] = 1 - xx - yy;
      return out2;
    }
    function normalFromMat4(out2, a) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
      var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
      var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
      var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
      var b00 = a00 * a11 - a01 * a10;
      var b01 = a00 * a12 - a02 * a10;
      var b02 = a00 * a13 - a03 * a10;
      var b03 = a01 * a12 - a02 * a11;
      var b04 = a01 * a13 - a03 * a11;
      var b05 = a02 * a13 - a03 * a12;
      var b06 = a20 * a31 - a21 * a30;
      var b07 = a20 * a32 - a22 * a30;
      var b08 = a20 * a33 - a23 * a30;
      var b09 = a21 * a32 - a22 * a31;
      var b10 = a21 * a33 - a23 * a31;
      var b11 = a22 * a33 - a23 * a32;
      var det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
      if (!det) {
        return null;
      }
      det = 1 / det;
      out2[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
      out2[1] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
      out2[2] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
      out2[3] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
      out2[4] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
      out2[5] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
      out2[6] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
      out2[7] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
      out2[8] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
      return out2;
    }
    function projection(out2, width, height) {
      out2[0] = 2 / width;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 0;
      out2[4] = -2 / height;
      out2[5] = 0;
      out2[6] = -1;
      out2[7] = 1;
      out2[8] = 1;
      return out2;
    }
    function str(a) {
      return "mat3(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ", " + a[4] + ", " + a[5] + ", " + a[6] + ", " + a[7] + ", " + a[8] + ")";
    }
    function frob(a) {
      return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3] + a[4] * a[4] + a[5] * a[5] + a[6] * a[6] + a[7] * a[7] + a[8] * a[8]);
    }
    function add(out2, a, b2) {
      out2[0] = a[0] + b2[0];
      out2[1] = a[1] + b2[1];
      out2[2] = a[2] + b2[2];
      out2[3] = a[3] + b2[3];
      out2[4] = a[4] + b2[4];
      out2[5] = a[5] + b2[5];
      out2[6] = a[6] + b2[6];
      out2[7] = a[7] + b2[7];
      out2[8] = a[8] + b2[8];
      return out2;
    }
    function subtract(out2, a, b2) {
      out2[0] = a[0] - b2[0];
      out2[1] = a[1] - b2[1];
      out2[2] = a[2] - b2[2];
      out2[3] = a[3] - b2[3];
      out2[4] = a[4] - b2[4];
      out2[5] = a[5] - b2[5];
      out2[6] = a[6] - b2[6];
      out2[7] = a[7] - b2[7];
      out2[8] = a[8] - b2[8];
      return out2;
    }
    function multiplyScalar(out2, a, b2) {
      out2[0] = a[0] * b2;
      out2[1] = a[1] * b2;
      out2[2] = a[2] * b2;
      out2[3] = a[3] * b2;
      out2[4] = a[4] * b2;
      out2[5] = a[5] * b2;
      out2[6] = a[6] * b2;
      out2[7] = a[7] * b2;
      out2[8] = a[8] * b2;
      return out2;
    }
    function multiplyScalarAndAdd(out2, a, b2, scale2) {
      out2[0] = a[0] + b2[0] * scale2;
      out2[1] = a[1] + b2[1] * scale2;
      out2[2] = a[2] + b2[2] * scale2;
      out2[3] = a[3] + b2[3] * scale2;
      out2[4] = a[4] + b2[4] * scale2;
      out2[5] = a[5] + b2[5] * scale2;
      out2[6] = a[6] + b2[6] * scale2;
      out2[7] = a[7] + b2[7] * scale2;
      out2[8] = a[8] + b2[8] * scale2;
      return out2;
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1] && a[2] === b2[2] && a[3] === b2[3] && a[4] === b2[4] && a[5] === b2[5] && a[6] === b2[6] && a[7] === b2[7] && a[8] === b2[8];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5], a6 = a[6], a7 = a[7], a8 = a[8];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3], b4 = b2[4], b5 = b2[5], b6 = b2[6], b7 = b2[7], b8 = b2[8];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b22) <= glMatrix.EPSILON * Math.max(1, Math.abs(a2), Math.abs(b22)) && Math.abs(a3 - b3) <= glMatrix.EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= glMatrix.EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= glMatrix.EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5)) && Math.abs(a6 - b6) <= glMatrix.EPSILON * Math.max(1, Math.abs(a6), Math.abs(b6)) && Math.abs(a7 - b7) <= glMatrix.EPSILON * Math.max(1, Math.abs(a7), Math.abs(b7)) && Math.abs(a8 - b8) <= glMatrix.EPSILON * Math.max(1, Math.abs(a8), Math.abs(b8));
    }
    var mul = exports.mul = multiply;
    var sub = exports.sub = subtract;
  }
});

// node_modules/gl-matrix/cjs/mat4.js
var require_mat4 = __commonJS({
  "node_modules/gl-matrix/cjs/mat4.js"(exports) {
    "use strict";
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.add = add;
    exports.adjoint = adjoint;
    exports.clone = clone;
    exports.copy = copy;
    exports.create = create;
    exports.decompose = decompose;
    exports.determinant = determinant;
    exports.equals = equals;
    exports.exactEquals = exactEquals;
    exports.frob = frob;
    exports.fromQuat = fromQuat;
    exports.fromQuat2 = fromQuat2;
    exports.fromRotation = fromRotation;
    exports.fromRotationTranslation = fromRotationTranslation;
    exports.fromRotationTranslationScale = fromRotationTranslationScale;
    exports.fromRotationTranslationScaleOrigin = fromRotationTranslationScaleOrigin;
    exports.fromScaling = fromScaling;
    exports.fromTranslation = fromTranslation;
    exports.fromValues = fromValues;
    exports.fromXRotation = fromXRotation;
    exports.fromYRotation = fromYRotation;
    exports.fromZRotation = fromZRotation;
    exports.frustum = frustum;
    exports.getRotation = getRotation;
    exports.getScaling = getScaling;
    exports.getTranslation = getTranslation;
    exports.identity = identity;
    exports.invert = invert;
    exports.lookAt = lookAt;
    exports.mul = void 0;
    exports.multiply = multiply;
    exports.multiplyScalar = multiplyScalar;
    exports.multiplyScalarAndAdd = multiplyScalarAndAdd;
    exports.ortho = void 0;
    exports.orthoNO = orthoNO;
    exports.orthoZO = orthoZO;
    exports.perspective = void 0;
    exports.perspectiveFromFieldOfView = perspectiveFromFieldOfView;
    exports.perspectiveNO = perspectiveNO;
    exports.perspectiveZO = perspectiveZO;
    exports.rotate = rotate;
    exports.rotateX = rotateX;
    exports.rotateY = rotateY;
    exports.rotateZ = rotateZ;
    exports.scale = scale;
    exports.set = set;
    exports.str = str;
    exports.sub = void 0;
    exports.subtract = subtract;
    exports.targetTo = targetTo;
    exports.translate = translate;
    exports.transpose = transpose;
    var glMatrix = _interopRequireWildcard(require_common());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o = t2 ? n : r) {
          if (o.has(e2)) return o.get(e2);
          o.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out2 = new glMatrix.ARRAY_TYPE(16);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out2[1] = 0;
        out2[2] = 0;
        out2[3] = 0;
        out2[4] = 0;
        out2[6] = 0;
        out2[7] = 0;
        out2[8] = 0;
        out2[9] = 0;
        out2[11] = 0;
        out2[12] = 0;
        out2[13] = 0;
        out2[14] = 0;
      }
      out2[0] = 1;
      out2[5] = 1;
      out2[10] = 1;
      out2[15] = 1;
      return out2;
    }
    function clone(a) {
      var out2 = new glMatrix.ARRAY_TYPE(16);
      out2[0] = a[0];
      out2[1] = a[1];
      out2[2] = a[2];
      out2[3] = a[3];
      out2[4] = a[4];
      out2[5] = a[5];
      out2[6] = a[6];
      out2[7] = a[7];
      out2[8] = a[8];
      out2[9] = a[9];
      out2[10] = a[10];
      out2[11] = a[11];
      out2[12] = a[12];
      out2[13] = a[13];
      out2[14] = a[14];
      out2[15] = a[15];
      return out2;
    }
    function copy(out2, a) {
      out2[0] = a[0];
      out2[1] = a[1];
      out2[2] = a[2];
      out2[3] = a[3];
      out2[4] = a[4];
      out2[5] = a[5];
      out2[6] = a[6];
      out2[7] = a[7];
      out2[8] = a[8];
      out2[9] = a[9];
      out2[10] = a[10];
      out2[11] = a[11];
      out2[12] = a[12];
      out2[13] = a[13];
      out2[14] = a[14];
      out2[15] = a[15];
      return out2;
    }
    function fromValues(m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
      var out2 = new glMatrix.ARRAY_TYPE(16);
      out2[0] = m00;
      out2[1] = m01;
      out2[2] = m02;
      out2[3] = m03;
      out2[4] = m10;
      out2[5] = m11;
      out2[6] = m12;
      out2[7] = m13;
      out2[8] = m20;
      out2[9] = m21;
      out2[10] = m22;
      out2[11] = m23;
      out2[12] = m30;
      out2[13] = m31;
      out2[14] = m32;
      out2[15] = m33;
      return out2;
    }
    function set(out2, m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
      out2[0] = m00;
      out2[1] = m01;
      out2[2] = m02;
      out2[3] = m03;
      out2[4] = m10;
      out2[5] = m11;
      out2[6] = m12;
      out2[7] = m13;
      out2[8] = m20;
      out2[9] = m21;
      out2[10] = m22;
      out2[11] = m23;
      out2[12] = m30;
      out2[13] = m31;
      out2[14] = m32;
      out2[15] = m33;
      return out2;
    }
    function identity(out2) {
      out2[0] = 1;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 0;
      out2[4] = 0;
      out2[5] = 1;
      out2[6] = 0;
      out2[7] = 0;
      out2[8] = 0;
      out2[9] = 0;
      out2[10] = 1;
      out2[11] = 0;
      out2[12] = 0;
      out2[13] = 0;
      out2[14] = 0;
      out2[15] = 1;
      return out2;
    }
    function transpose(out2, a) {
      if (out2 === a) {
        var a01 = a[1], a02 = a[2], a03 = a[3];
        var a12 = a[6], a13 = a[7];
        var a23 = a[11];
        out2[1] = a[4];
        out2[2] = a[8];
        out2[3] = a[12];
        out2[4] = a01;
        out2[6] = a[9];
        out2[7] = a[13];
        out2[8] = a02;
        out2[9] = a12;
        out2[11] = a[14];
        out2[12] = a03;
        out2[13] = a13;
        out2[14] = a23;
      } else {
        out2[0] = a[0];
        out2[1] = a[4];
        out2[2] = a[8];
        out2[3] = a[12];
        out2[4] = a[1];
        out2[5] = a[5];
        out2[6] = a[9];
        out2[7] = a[13];
        out2[8] = a[2];
        out2[9] = a[6];
        out2[10] = a[10];
        out2[11] = a[14];
        out2[12] = a[3];
        out2[13] = a[7];
        out2[14] = a[11];
        out2[15] = a[15];
      }
      return out2;
    }
    function invert(out2, a) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
      var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
      var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
      var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
      var b00 = a00 * a11 - a01 * a10;
      var b01 = a00 * a12 - a02 * a10;
      var b02 = a00 * a13 - a03 * a10;
      var b03 = a01 * a12 - a02 * a11;
      var b04 = a01 * a13 - a03 * a11;
      var b05 = a02 * a13 - a03 * a12;
      var b06 = a20 * a31 - a21 * a30;
      var b07 = a20 * a32 - a22 * a30;
      var b08 = a20 * a33 - a23 * a30;
      var b09 = a21 * a32 - a22 * a31;
      var b10 = a21 * a33 - a23 * a31;
      var b11 = a22 * a33 - a23 * a32;
      var det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
      if (!det) {
        return null;
      }
      det = 1 / det;
      out2[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
      out2[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
      out2[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
      out2[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
      out2[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
      out2[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
      out2[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
      out2[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
      out2[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
      out2[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
      out2[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
      out2[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
      out2[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
      out2[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
      out2[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
      out2[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
      return out2;
    }
    function adjoint(out2, a) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
      var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
      var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
      var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
      var b00 = a00 * a11 - a01 * a10;
      var b01 = a00 * a12 - a02 * a10;
      var b02 = a00 * a13 - a03 * a10;
      var b03 = a01 * a12 - a02 * a11;
      var b04 = a01 * a13 - a03 * a11;
      var b05 = a02 * a13 - a03 * a12;
      var b06 = a20 * a31 - a21 * a30;
      var b07 = a20 * a32 - a22 * a30;
      var b08 = a20 * a33 - a23 * a30;
      var b09 = a21 * a32 - a22 * a31;
      var b10 = a21 * a33 - a23 * a31;
      var b11 = a22 * a33 - a23 * a32;
      out2[0] = a11 * b11 - a12 * b10 + a13 * b09;
      out2[1] = a02 * b10 - a01 * b11 - a03 * b09;
      out2[2] = a31 * b05 - a32 * b04 + a33 * b03;
      out2[3] = a22 * b04 - a21 * b05 - a23 * b03;
      out2[4] = a12 * b08 - a10 * b11 - a13 * b07;
      out2[5] = a00 * b11 - a02 * b08 + a03 * b07;
      out2[6] = a32 * b02 - a30 * b05 - a33 * b01;
      out2[7] = a20 * b05 - a22 * b02 + a23 * b01;
      out2[8] = a10 * b10 - a11 * b08 + a13 * b06;
      out2[9] = a01 * b08 - a00 * b10 - a03 * b06;
      out2[10] = a30 * b04 - a31 * b02 + a33 * b00;
      out2[11] = a21 * b02 - a20 * b04 - a23 * b00;
      out2[12] = a11 * b07 - a10 * b09 - a12 * b06;
      out2[13] = a00 * b09 - a01 * b07 + a02 * b06;
      out2[14] = a31 * b01 - a30 * b03 - a32 * b00;
      out2[15] = a20 * b03 - a21 * b01 + a22 * b00;
      return out2;
    }
    function determinant(a) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
      var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
      var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
      var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
      var b0 = a00 * a11 - a01 * a10;
      var b1 = a00 * a12 - a02 * a10;
      var b2 = a01 * a12 - a02 * a11;
      var b3 = a20 * a31 - a21 * a30;
      var b4 = a20 * a32 - a22 * a30;
      var b5 = a21 * a32 - a22 * a31;
      var b6 = a00 * b5 - a01 * b4 + a02 * b3;
      var b7 = a10 * b5 - a11 * b4 + a12 * b3;
      var b8 = a20 * b2 - a21 * b1 + a22 * b0;
      var b9 = a30 * b2 - a31 * b1 + a32 * b0;
      return a13 * b6 - a03 * b7 + a33 * b8 - a23 * b9;
    }
    function multiply(out2, a, b2) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
      var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
      var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
      var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3];
      out2[0] = b0 * a00 + b1 * a10 + b22 * a20 + b3 * a30;
      out2[1] = b0 * a01 + b1 * a11 + b22 * a21 + b3 * a31;
      out2[2] = b0 * a02 + b1 * a12 + b22 * a22 + b3 * a32;
      out2[3] = b0 * a03 + b1 * a13 + b22 * a23 + b3 * a33;
      b0 = b2[4];
      b1 = b2[5];
      b22 = b2[6];
      b3 = b2[7];
      out2[4] = b0 * a00 + b1 * a10 + b22 * a20 + b3 * a30;
      out2[5] = b0 * a01 + b1 * a11 + b22 * a21 + b3 * a31;
      out2[6] = b0 * a02 + b1 * a12 + b22 * a22 + b3 * a32;
      out2[7] = b0 * a03 + b1 * a13 + b22 * a23 + b3 * a33;
      b0 = b2[8];
      b1 = b2[9];
      b22 = b2[10];
      b3 = b2[11];
      out2[8] = b0 * a00 + b1 * a10 + b22 * a20 + b3 * a30;
      out2[9] = b0 * a01 + b1 * a11 + b22 * a21 + b3 * a31;
      out2[10] = b0 * a02 + b1 * a12 + b22 * a22 + b3 * a32;
      out2[11] = b0 * a03 + b1 * a13 + b22 * a23 + b3 * a33;
      b0 = b2[12];
      b1 = b2[13];
      b22 = b2[14];
      b3 = b2[15];
      out2[12] = b0 * a00 + b1 * a10 + b22 * a20 + b3 * a30;
      out2[13] = b0 * a01 + b1 * a11 + b22 * a21 + b3 * a31;
      out2[14] = b0 * a02 + b1 * a12 + b22 * a22 + b3 * a32;
      out2[15] = b0 * a03 + b1 * a13 + b22 * a23 + b3 * a33;
      return out2;
    }
    function translate(out2, a, v) {
      var x = v[0], y = v[1], z = v[2];
      var a00, a01, a02, a03;
      var a10, a11, a12, a13;
      var a20, a21, a22, a23;
      if (a === out2) {
        out2[12] = a[0] * x + a[4] * y + a[8] * z + a[12];
        out2[13] = a[1] * x + a[5] * y + a[9] * z + a[13];
        out2[14] = a[2] * x + a[6] * y + a[10] * z + a[14];
        out2[15] = a[3] * x + a[7] * y + a[11] * z + a[15];
      } else {
        a00 = a[0];
        a01 = a[1];
        a02 = a[2];
        a03 = a[3];
        a10 = a[4];
        a11 = a[5];
        a12 = a[6];
        a13 = a[7];
        a20 = a[8];
        a21 = a[9];
        a22 = a[10];
        a23 = a[11];
        out2[0] = a00;
        out2[1] = a01;
        out2[2] = a02;
        out2[3] = a03;
        out2[4] = a10;
        out2[5] = a11;
        out2[6] = a12;
        out2[7] = a13;
        out2[8] = a20;
        out2[9] = a21;
        out2[10] = a22;
        out2[11] = a23;
        out2[12] = a00 * x + a10 * y + a20 * z + a[12];
        out2[13] = a01 * x + a11 * y + a21 * z + a[13];
        out2[14] = a02 * x + a12 * y + a22 * z + a[14];
        out2[15] = a03 * x + a13 * y + a23 * z + a[15];
      }
      return out2;
    }
    function scale(out2, a, v) {
      var x = v[0], y = v[1], z = v[2];
      out2[0] = a[0] * x;
      out2[1] = a[1] * x;
      out2[2] = a[2] * x;
      out2[3] = a[3] * x;
      out2[4] = a[4] * y;
      out2[5] = a[5] * y;
      out2[6] = a[6] * y;
      out2[7] = a[7] * y;
      out2[8] = a[8] * z;
      out2[9] = a[9] * z;
      out2[10] = a[10] * z;
      out2[11] = a[11] * z;
      out2[12] = a[12];
      out2[13] = a[13];
      out2[14] = a[14];
      out2[15] = a[15];
      return out2;
    }
    function rotate(out2, a, rad, axis) {
      var x = axis[0], y = axis[1], z = axis[2];
      var len = Math.sqrt(x * x + y * y + z * z);
      var s, c, t;
      var a00, a01, a02, a03;
      var a10, a11, a12, a13;
      var a20, a21, a22, a23;
      var b00, b01, b02;
      var b10, b11, b12;
      var b20, b21, b22;
      if (len < glMatrix.EPSILON) {
        return null;
      }
      len = 1 / len;
      x *= len;
      y *= len;
      z *= len;
      s = Math.sin(rad);
      c = Math.cos(rad);
      t = 1 - c;
      a00 = a[0];
      a01 = a[1];
      a02 = a[2];
      a03 = a[3];
      a10 = a[4];
      a11 = a[5];
      a12 = a[6];
      a13 = a[7];
      a20 = a[8];
      a21 = a[9];
      a22 = a[10];
      a23 = a[11];
      b00 = x * x * t + c;
      b01 = y * x * t + z * s;
      b02 = z * x * t - y * s;
      b10 = x * y * t - z * s;
      b11 = y * y * t + c;
      b12 = z * y * t + x * s;
      b20 = x * z * t + y * s;
      b21 = y * z * t - x * s;
      b22 = z * z * t + c;
      out2[0] = a00 * b00 + a10 * b01 + a20 * b02;
      out2[1] = a01 * b00 + a11 * b01 + a21 * b02;
      out2[2] = a02 * b00 + a12 * b01 + a22 * b02;
      out2[3] = a03 * b00 + a13 * b01 + a23 * b02;
      out2[4] = a00 * b10 + a10 * b11 + a20 * b12;
      out2[5] = a01 * b10 + a11 * b11 + a21 * b12;
      out2[6] = a02 * b10 + a12 * b11 + a22 * b12;
      out2[7] = a03 * b10 + a13 * b11 + a23 * b12;
      out2[8] = a00 * b20 + a10 * b21 + a20 * b22;
      out2[9] = a01 * b20 + a11 * b21 + a21 * b22;
      out2[10] = a02 * b20 + a12 * b21 + a22 * b22;
      out2[11] = a03 * b20 + a13 * b21 + a23 * b22;
      if (a !== out2) {
        out2[12] = a[12];
        out2[13] = a[13];
        out2[14] = a[14];
        out2[15] = a[15];
      }
      return out2;
    }
    function rotateX(out2, a, rad) {
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      var a10 = a[4];
      var a11 = a[5];
      var a12 = a[6];
      var a13 = a[7];
      var a20 = a[8];
      var a21 = a[9];
      var a22 = a[10];
      var a23 = a[11];
      if (a !== out2) {
        out2[0] = a[0];
        out2[1] = a[1];
        out2[2] = a[2];
        out2[3] = a[3];
        out2[12] = a[12];
        out2[13] = a[13];
        out2[14] = a[14];
        out2[15] = a[15];
      }
      out2[4] = a10 * c + a20 * s;
      out2[5] = a11 * c + a21 * s;
      out2[6] = a12 * c + a22 * s;
      out2[7] = a13 * c + a23 * s;
      out2[8] = a20 * c - a10 * s;
      out2[9] = a21 * c - a11 * s;
      out2[10] = a22 * c - a12 * s;
      out2[11] = a23 * c - a13 * s;
      return out2;
    }
    function rotateY(out2, a, rad) {
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      var a00 = a[0];
      var a01 = a[1];
      var a02 = a[2];
      var a03 = a[3];
      var a20 = a[8];
      var a21 = a[9];
      var a22 = a[10];
      var a23 = a[11];
      if (a !== out2) {
        out2[4] = a[4];
        out2[5] = a[5];
        out2[6] = a[6];
        out2[7] = a[7];
        out2[12] = a[12];
        out2[13] = a[13];
        out2[14] = a[14];
        out2[15] = a[15];
      }
      out2[0] = a00 * c - a20 * s;
      out2[1] = a01 * c - a21 * s;
      out2[2] = a02 * c - a22 * s;
      out2[3] = a03 * c - a23 * s;
      out2[8] = a00 * s + a20 * c;
      out2[9] = a01 * s + a21 * c;
      out2[10] = a02 * s + a22 * c;
      out2[11] = a03 * s + a23 * c;
      return out2;
    }
    function rotateZ(out2, a, rad) {
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      var a00 = a[0];
      var a01 = a[1];
      var a02 = a[2];
      var a03 = a[3];
      var a10 = a[4];
      var a11 = a[5];
      var a12 = a[6];
      var a13 = a[7];
      if (a !== out2) {
        out2[8] = a[8];
        out2[9] = a[9];
        out2[10] = a[10];
        out2[11] = a[11];
        out2[12] = a[12];
        out2[13] = a[13];
        out2[14] = a[14];
        out2[15] = a[15];
      }
      out2[0] = a00 * c + a10 * s;
      out2[1] = a01 * c + a11 * s;
      out2[2] = a02 * c + a12 * s;
      out2[3] = a03 * c + a13 * s;
      out2[4] = a10 * c - a00 * s;
      out2[5] = a11 * c - a01 * s;
      out2[6] = a12 * c - a02 * s;
      out2[7] = a13 * c - a03 * s;
      return out2;
    }
    function fromTranslation(out2, v) {
      out2[0] = 1;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 0;
      out2[4] = 0;
      out2[5] = 1;
      out2[6] = 0;
      out2[7] = 0;
      out2[8] = 0;
      out2[9] = 0;
      out2[10] = 1;
      out2[11] = 0;
      out2[12] = v[0];
      out2[13] = v[1];
      out2[14] = v[2];
      out2[15] = 1;
      return out2;
    }
    function fromScaling(out2, v) {
      out2[0] = v[0];
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 0;
      out2[4] = 0;
      out2[5] = v[1];
      out2[6] = 0;
      out2[7] = 0;
      out2[8] = 0;
      out2[9] = 0;
      out2[10] = v[2];
      out2[11] = 0;
      out2[12] = 0;
      out2[13] = 0;
      out2[14] = 0;
      out2[15] = 1;
      return out2;
    }
    function fromRotation(out2, rad, axis) {
      var x = axis[0], y = axis[1], z = axis[2];
      var len = Math.sqrt(x * x + y * y + z * z);
      var s, c, t;
      if (len < glMatrix.EPSILON) {
        return null;
      }
      len = 1 / len;
      x *= len;
      y *= len;
      z *= len;
      s = Math.sin(rad);
      c = Math.cos(rad);
      t = 1 - c;
      out2[0] = x * x * t + c;
      out2[1] = y * x * t + z * s;
      out2[2] = z * x * t - y * s;
      out2[3] = 0;
      out2[4] = x * y * t - z * s;
      out2[5] = y * y * t + c;
      out2[6] = z * y * t + x * s;
      out2[7] = 0;
      out2[8] = x * z * t + y * s;
      out2[9] = y * z * t - x * s;
      out2[10] = z * z * t + c;
      out2[11] = 0;
      out2[12] = 0;
      out2[13] = 0;
      out2[14] = 0;
      out2[15] = 1;
      return out2;
    }
    function fromXRotation(out2, rad) {
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      out2[0] = 1;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 0;
      out2[4] = 0;
      out2[5] = c;
      out2[6] = s;
      out2[7] = 0;
      out2[8] = 0;
      out2[9] = -s;
      out2[10] = c;
      out2[11] = 0;
      out2[12] = 0;
      out2[13] = 0;
      out2[14] = 0;
      out2[15] = 1;
      return out2;
    }
    function fromYRotation(out2, rad) {
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      out2[0] = c;
      out2[1] = 0;
      out2[2] = -s;
      out2[3] = 0;
      out2[4] = 0;
      out2[5] = 1;
      out2[6] = 0;
      out2[7] = 0;
      out2[8] = s;
      out2[9] = 0;
      out2[10] = c;
      out2[11] = 0;
      out2[12] = 0;
      out2[13] = 0;
      out2[14] = 0;
      out2[15] = 1;
      return out2;
    }
    function fromZRotation(out2, rad) {
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      out2[0] = c;
      out2[1] = s;
      out2[2] = 0;
      out2[3] = 0;
      out2[4] = -s;
      out2[5] = c;
      out2[6] = 0;
      out2[7] = 0;
      out2[8] = 0;
      out2[9] = 0;
      out2[10] = 1;
      out2[11] = 0;
      out2[12] = 0;
      out2[13] = 0;
      out2[14] = 0;
      out2[15] = 1;
      return out2;
    }
    function fromRotationTranslation(out2, q, v) {
      var x = q[0], y = q[1], z = q[2], w = q[3];
      var x2 = x + x;
      var y2 = y + y;
      var z2 = z + z;
      var xx = x * x2;
      var xy = x * y2;
      var xz = x * z2;
      var yy = y * y2;
      var yz = y * z2;
      var zz = z * z2;
      var wx = w * x2;
      var wy = w * y2;
      var wz = w * z2;
      out2[0] = 1 - (yy + zz);
      out2[1] = xy + wz;
      out2[2] = xz - wy;
      out2[3] = 0;
      out2[4] = xy - wz;
      out2[5] = 1 - (xx + zz);
      out2[6] = yz + wx;
      out2[7] = 0;
      out2[8] = xz + wy;
      out2[9] = yz - wx;
      out2[10] = 1 - (xx + yy);
      out2[11] = 0;
      out2[12] = v[0];
      out2[13] = v[1];
      out2[14] = v[2];
      out2[15] = 1;
      return out2;
    }
    function fromQuat2(out2, a) {
      var translation = new glMatrix.ARRAY_TYPE(3);
      var bx = -a[0], by = -a[1], bz = -a[2], bw = a[3], ax = a[4], ay = a[5], az = a[6], aw = a[7];
      var magnitude = bx * bx + by * by + bz * bz + bw * bw;
      if (magnitude > 0) {
        translation[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2 / magnitude;
        translation[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2 / magnitude;
        translation[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2 / magnitude;
      } else {
        translation[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2;
        translation[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2;
        translation[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2;
      }
      fromRotationTranslation(out2, a, translation);
      return out2;
    }
    function getTranslation(out2, mat2) {
      out2[0] = mat2[12];
      out2[1] = mat2[13];
      out2[2] = mat2[14];
      return out2;
    }
    function getScaling(out2, mat2) {
      var m11 = mat2[0];
      var m12 = mat2[1];
      var m13 = mat2[2];
      var m21 = mat2[4];
      var m22 = mat2[5];
      var m23 = mat2[6];
      var m31 = mat2[8];
      var m32 = mat2[9];
      var m33 = mat2[10];
      out2[0] = Math.sqrt(m11 * m11 + m12 * m12 + m13 * m13);
      out2[1] = Math.sqrt(m21 * m21 + m22 * m22 + m23 * m23);
      out2[2] = Math.sqrt(m31 * m31 + m32 * m32 + m33 * m33);
      return out2;
    }
    function getRotation(out2, mat2) {
      var scaling = new glMatrix.ARRAY_TYPE(3);
      getScaling(scaling, mat2);
      var is1 = 1 / scaling[0];
      var is2 = 1 / scaling[1];
      var is3 = 1 / scaling[2];
      var sm11 = mat2[0] * is1;
      var sm12 = mat2[1] * is2;
      var sm13 = mat2[2] * is3;
      var sm21 = mat2[4] * is1;
      var sm22 = mat2[5] * is2;
      var sm23 = mat2[6] * is3;
      var sm31 = mat2[8] * is1;
      var sm32 = mat2[9] * is2;
      var sm33 = mat2[10] * is3;
      var trace = sm11 + sm22 + sm33;
      var S = 0;
      if (trace > 0) {
        S = Math.sqrt(trace + 1) * 2;
        out2[3] = 0.25 * S;
        out2[0] = (sm23 - sm32) / S;
        out2[1] = (sm31 - sm13) / S;
        out2[2] = (sm12 - sm21) / S;
      } else if (sm11 > sm22 && sm11 > sm33) {
        S = Math.sqrt(1 + sm11 - sm22 - sm33) * 2;
        out2[3] = (sm23 - sm32) / S;
        out2[0] = 0.25 * S;
        out2[1] = (sm12 + sm21) / S;
        out2[2] = (sm31 + sm13) / S;
      } else if (sm22 > sm33) {
        S = Math.sqrt(1 + sm22 - sm11 - sm33) * 2;
        out2[3] = (sm31 - sm13) / S;
        out2[0] = (sm12 + sm21) / S;
        out2[1] = 0.25 * S;
        out2[2] = (sm23 + sm32) / S;
      } else {
        S = Math.sqrt(1 + sm33 - sm11 - sm22) * 2;
        out2[3] = (sm12 - sm21) / S;
        out2[0] = (sm31 + sm13) / S;
        out2[1] = (sm23 + sm32) / S;
        out2[2] = 0.25 * S;
      }
      return out2;
    }
    function decompose(out_r, out_t, out_s, mat2) {
      out_t[0] = mat2[12];
      out_t[1] = mat2[13];
      out_t[2] = mat2[14];
      var m11 = mat2[0];
      var m12 = mat2[1];
      var m13 = mat2[2];
      var m21 = mat2[4];
      var m22 = mat2[5];
      var m23 = mat2[6];
      var m31 = mat2[8];
      var m32 = mat2[9];
      var m33 = mat2[10];
      out_s[0] = Math.sqrt(m11 * m11 + m12 * m12 + m13 * m13);
      out_s[1] = Math.sqrt(m21 * m21 + m22 * m22 + m23 * m23);
      out_s[2] = Math.sqrt(m31 * m31 + m32 * m32 + m33 * m33);
      var is1 = 1 / out_s[0];
      var is2 = 1 / out_s[1];
      var is3 = 1 / out_s[2];
      var sm11 = m11 * is1;
      var sm12 = m12 * is2;
      var sm13 = m13 * is3;
      var sm21 = m21 * is1;
      var sm22 = m22 * is2;
      var sm23 = m23 * is3;
      var sm31 = m31 * is1;
      var sm32 = m32 * is2;
      var sm33 = m33 * is3;
      var trace = sm11 + sm22 + sm33;
      var S = 0;
      if (trace > 0) {
        S = Math.sqrt(trace + 1) * 2;
        out_r[3] = 0.25 * S;
        out_r[0] = (sm23 - sm32) / S;
        out_r[1] = (sm31 - sm13) / S;
        out_r[2] = (sm12 - sm21) / S;
      } else if (sm11 > sm22 && sm11 > sm33) {
        S = Math.sqrt(1 + sm11 - sm22 - sm33) * 2;
        out_r[3] = (sm23 - sm32) / S;
        out_r[0] = 0.25 * S;
        out_r[1] = (sm12 + sm21) / S;
        out_r[2] = (sm31 + sm13) / S;
      } else if (sm22 > sm33) {
        S = Math.sqrt(1 + sm22 - sm11 - sm33) * 2;
        out_r[3] = (sm31 - sm13) / S;
        out_r[0] = (sm12 + sm21) / S;
        out_r[1] = 0.25 * S;
        out_r[2] = (sm23 + sm32) / S;
      } else {
        S = Math.sqrt(1 + sm33 - sm11 - sm22) * 2;
        out_r[3] = (sm12 - sm21) / S;
        out_r[0] = (sm31 + sm13) / S;
        out_r[1] = (sm23 + sm32) / S;
        out_r[2] = 0.25 * S;
      }
      return out_r;
    }
    function fromRotationTranslationScale(out2, q, v, s) {
      var x = q[0], y = q[1], z = q[2], w = q[3];
      var x2 = x + x;
      var y2 = y + y;
      var z2 = z + z;
      var xx = x * x2;
      var xy = x * y2;
      var xz = x * z2;
      var yy = y * y2;
      var yz = y * z2;
      var zz = z * z2;
      var wx = w * x2;
      var wy = w * y2;
      var wz = w * z2;
      var sx = s[0];
      var sy = s[1];
      var sz = s[2];
      out2[0] = (1 - (yy + zz)) * sx;
      out2[1] = (xy + wz) * sx;
      out2[2] = (xz - wy) * sx;
      out2[3] = 0;
      out2[4] = (xy - wz) * sy;
      out2[5] = (1 - (xx + zz)) * sy;
      out2[6] = (yz + wx) * sy;
      out2[7] = 0;
      out2[8] = (xz + wy) * sz;
      out2[9] = (yz - wx) * sz;
      out2[10] = (1 - (xx + yy)) * sz;
      out2[11] = 0;
      out2[12] = v[0];
      out2[13] = v[1];
      out2[14] = v[2];
      out2[15] = 1;
      return out2;
    }
    function fromRotationTranslationScaleOrigin(out2, q, v, s, o) {
      var x = q[0], y = q[1], z = q[2], w = q[3];
      var x2 = x + x;
      var y2 = y + y;
      var z2 = z + z;
      var xx = x * x2;
      var xy = x * y2;
      var xz = x * z2;
      var yy = y * y2;
      var yz = y * z2;
      var zz = z * z2;
      var wx = w * x2;
      var wy = w * y2;
      var wz = w * z2;
      var sx = s[0];
      var sy = s[1];
      var sz = s[2];
      var ox = o[0];
      var oy = o[1];
      var oz = o[2];
      var out0 = (1 - (yy + zz)) * sx;
      var out1 = (xy + wz) * sx;
      var out22 = (xz - wy) * sx;
      var out4 = (xy - wz) * sy;
      var out5 = (1 - (xx + zz)) * sy;
      var out6 = (yz + wx) * sy;
      var out8 = (xz + wy) * sz;
      var out9 = (yz - wx) * sz;
      var out10 = (1 - (xx + yy)) * sz;
      out2[0] = out0;
      out2[1] = out1;
      out2[2] = out22;
      out2[3] = 0;
      out2[4] = out4;
      out2[5] = out5;
      out2[6] = out6;
      out2[7] = 0;
      out2[8] = out8;
      out2[9] = out9;
      out2[10] = out10;
      out2[11] = 0;
      out2[12] = v[0] + ox - (out0 * ox + out4 * oy + out8 * oz);
      out2[13] = v[1] + oy - (out1 * ox + out5 * oy + out9 * oz);
      out2[14] = v[2] + oz - (out22 * ox + out6 * oy + out10 * oz);
      out2[15] = 1;
      return out2;
    }
    function fromQuat(out2, q) {
      var x = q[0], y = q[1], z = q[2], w = q[3];
      var x2 = x + x;
      var y2 = y + y;
      var z2 = z + z;
      var xx = x * x2;
      var yx = y * x2;
      var yy = y * y2;
      var zx = z * x2;
      var zy = z * y2;
      var zz = z * z2;
      var wx = w * x2;
      var wy = w * y2;
      var wz = w * z2;
      out2[0] = 1 - yy - zz;
      out2[1] = yx + wz;
      out2[2] = zx - wy;
      out2[3] = 0;
      out2[4] = yx - wz;
      out2[5] = 1 - xx - zz;
      out2[6] = zy + wx;
      out2[7] = 0;
      out2[8] = zx + wy;
      out2[9] = zy - wx;
      out2[10] = 1 - xx - yy;
      out2[11] = 0;
      out2[12] = 0;
      out2[13] = 0;
      out2[14] = 0;
      out2[15] = 1;
      return out2;
    }
    function frustum(out2, left, right, bottom, top, near, far) {
      var rl = 1 / (right - left);
      var tb = 1 / (top - bottom);
      var nf = 1 / (near - far);
      out2[0] = near * 2 * rl;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 0;
      out2[4] = 0;
      out2[5] = near * 2 * tb;
      out2[6] = 0;
      out2[7] = 0;
      out2[8] = (right + left) * rl;
      out2[9] = (top + bottom) * tb;
      out2[10] = (far + near) * nf;
      out2[11] = -1;
      out2[12] = 0;
      out2[13] = 0;
      out2[14] = far * near * 2 * nf;
      out2[15] = 0;
      return out2;
    }
    function perspectiveNO(out2, fovy, aspect, near, far) {
      var f = 1 / Math.tan(fovy / 2);
      out2[0] = f / aspect;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 0;
      out2[4] = 0;
      out2[5] = f;
      out2[6] = 0;
      out2[7] = 0;
      out2[8] = 0;
      out2[9] = 0;
      out2[11] = -1;
      out2[12] = 0;
      out2[13] = 0;
      out2[15] = 0;
      if (far != null && far !== Infinity) {
        var nf = 1 / (near - far);
        out2[10] = (far + near) * nf;
        out2[14] = 2 * far * near * nf;
      } else {
        out2[10] = -1;
        out2[14] = -2 * near;
      }
      return out2;
    }
    var perspective = exports.perspective = perspectiveNO;
    function perspectiveZO(out2, fovy, aspect, near, far) {
      var f = 1 / Math.tan(fovy / 2);
      out2[0] = f / aspect;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 0;
      out2[4] = 0;
      out2[5] = f;
      out2[6] = 0;
      out2[7] = 0;
      out2[8] = 0;
      out2[9] = 0;
      out2[11] = -1;
      out2[12] = 0;
      out2[13] = 0;
      out2[15] = 0;
      if (far != null && far !== Infinity) {
        var nf = 1 / (near - far);
        out2[10] = far * nf;
        out2[14] = far * near * nf;
      } else {
        out2[10] = -1;
        out2[14] = -near;
      }
      return out2;
    }
    function perspectiveFromFieldOfView(out2, fov, near, far) {
      var upTan = Math.tan(fov.upDegrees * Math.PI / 180);
      var downTan = Math.tan(fov.downDegrees * Math.PI / 180);
      var leftTan = Math.tan(fov.leftDegrees * Math.PI / 180);
      var rightTan = Math.tan(fov.rightDegrees * Math.PI / 180);
      var xScale = 2 / (leftTan + rightTan);
      var yScale = 2 / (upTan + downTan);
      out2[0] = xScale;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 0;
      out2[4] = 0;
      out2[5] = yScale;
      out2[6] = 0;
      out2[7] = 0;
      out2[8] = -((leftTan - rightTan) * xScale * 0.5);
      out2[9] = (upTan - downTan) * yScale * 0.5;
      out2[10] = far / (near - far);
      out2[11] = -1;
      out2[12] = 0;
      out2[13] = 0;
      out2[14] = far * near / (near - far);
      out2[15] = 0;
      return out2;
    }
    function orthoNO(out2, left, right, bottom, top, near, far) {
      var lr = 1 / (left - right);
      var bt = 1 / (bottom - top);
      var nf = 1 / (near - far);
      out2[0] = -2 * lr;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 0;
      out2[4] = 0;
      out2[5] = -2 * bt;
      out2[6] = 0;
      out2[7] = 0;
      out2[8] = 0;
      out2[9] = 0;
      out2[10] = 2 * nf;
      out2[11] = 0;
      out2[12] = (left + right) * lr;
      out2[13] = (top + bottom) * bt;
      out2[14] = (far + near) * nf;
      out2[15] = 1;
      return out2;
    }
    var ortho = exports.ortho = orthoNO;
    function orthoZO(out2, left, right, bottom, top, near, far) {
      var lr = 1 / (left - right);
      var bt = 1 / (bottom - top);
      var nf = 1 / (near - far);
      out2[0] = -2 * lr;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 0;
      out2[4] = 0;
      out2[5] = -2 * bt;
      out2[6] = 0;
      out2[7] = 0;
      out2[8] = 0;
      out2[9] = 0;
      out2[10] = nf;
      out2[11] = 0;
      out2[12] = (left + right) * lr;
      out2[13] = (top + bottom) * bt;
      out2[14] = near * nf;
      out2[15] = 1;
      return out2;
    }
    function lookAt(out2, eye, center, up) {
      var x0, x1, x2, y0, y1, y2, z0, z1, z2, len;
      var eyex = eye[0];
      var eyey = eye[1];
      var eyez = eye[2];
      var upx = up[0];
      var upy = up[1];
      var upz = up[2];
      var centerx = center[0];
      var centery = center[1];
      var centerz = center[2];
      if (Math.abs(eyex - centerx) < glMatrix.EPSILON && Math.abs(eyey - centery) < glMatrix.EPSILON && Math.abs(eyez - centerz) < glMatrix.EPSILON) {
        return identity(out2);
      }
      z0 = eyex - centerx;
      z1 = eyey - centery;
      z2 = eyez - centerz;
      len = 1 / Math.sqrt(z0 * z0 + z1 * z1 + z2 * z2);
      z0 *= len;
      z1 *= len;
      z2 *= len;
      x0 = upy * z2 - upz * z1;
      x1 = upz * z0 - upx * z2;
      x2 = upx * z1 - upy * z0;
      len = Math.sqrt(x0 * x0 + x1 * x1 + x2 * x2);
      if (!len) {
        x0 = 0;
        x1 = 0;
        x2 = 0;
      } else {
        len = 1 / len;
        x0 *= len;
        x1 *= len;
        x2 *= len;
      }
      y0 = z1 * x2 - z2 * x1;
      y1 = z2 * x0 - z0 * x2;
      y2 = z0 * x1 - z1 * x0;
      len = Math.sqrt(y0 * y0 + y1 * y1 + y2 * y2);
      if (!len) {
        y0 = 0;
        y1 = 0;
        y2 = 0;
      } else {
        len = 1 / len;
        y0 *= len;
        y1 *= len;
        y2 *= len;
      }
      out2[0] = x0;
      out2[1] = y0;
      out2[2] = z0;
      out2[3] = 0;
      out2[4] = x1;
      out2[5] = y1;
      out2[6] = z1;
      out2[7] = 0;
      out2[8] = x2;
      out2[9] = y2;
      out2[10] = z2;
      out2[11] = 0;
      out2[12] = -(x0 * eyex + x1 * eyey + x2 * eyez);
      out2[13] = -(y0 * eyex + y1 * eyey + y2 * eyez);
      out2[14] = -(z0 * eyex + z1 * eyey + z2 * eyez);
      out2[15] = 1;
      return out2;
    }
    function targetTo(out2, eye, target, up) {
      var eyex = eye[0], eyey = eye[1], eyez = eye[2], upx = up[0], upy = up[1], upz = up[2];
      var z0 = eyex - target[0], z1 = eyey - target[1], z2 = eyez - target[2];
      var len = z0 * z0 + z1 * z1 + z2 * z2;
      if (len > 0) {
        len = 1 / Math.sqrt(len);
        z0 *= len;
        z1 *= len;
        z2 *= len;
      }
      var x0 = upy * z2 - upz * z1, x1 = upz * z0 - upx * z2, x2 = upx * z1 - upy * z0;
      len = x0 * x0 + x1 * x1 + x2 * x2;
      if (len > 0) {
        len = 1 / Math.sqrt(len);
        x0 *= len;
        x1 *= len;
        x2 *= len;
      }
      out2[0] = x0;
      out2[1] = x1;
      out2[2] = x2;
      out2[3] = 0;
      out2[4] = z1 * x2 - z2 * x1;
      out2[5] = z2 * x0 - z0 * x2;
      out2[6] = z0 * x1 - z1 * x0;
      out2[7] = 0;
      out2[8] = z0;
      out2[9] = z1;
      out2[10] = z2;
      out2[11] = 0;
      out2[12] = eyex;
      out2[13] = eyey;
      out2[14] = eyez;
      out2[15] = 1;
      return out2;
    }
    function str(a) {
      return "mat4(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ", " + a[4] + ", " + a[5] + ", " + a[6] + ", " + a[7] + ", " + a[8] + ", " + a[9] + ", " + a[10] + ", " + a[11] + ", " + a[12] + ", " + a[13] + ", " + a[14] + ", " + a[15] + ")";
    }
    function frob(a) {
      return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3] + a[4] * a[4] + a[5] * a[5] + a[6] * a[6] + a[7] * a[7] + a[8] * a[8] + a[9] * a[9] + a[10] * a[10] + a[11] * a[11] + a[12] * a[12] + a[13] * a[13] + a[14] * a[14] + a[15] * a[15]);
    }
    function add(out2, a, b2) {
      out2[0] = a[0] + b2[0];
      out2[1] = a[1] + b2[1];
      out2[2] = a[2] + b2[2];
      out2[3] = a[3] + b2[3];
      out2[4] = a[4] + b2[4];
      out2[5] = a[5] + b2[5];
      out2[6] = a[6] + b2[6];
      out2[7] = a[7] + b2[7];
      out2[8] = a[8] + b2[8];
      out2[9] = a[9] + b2[9];
      out2[10] = a[10] + b2[10];
      out2[11] = a[11] + b2[11];
      out2[12] = a[12] + b2[12];
      out2[13] = a[13] + b2[13];
      out2[14] = a[14] + b2[14];
      out2[15] = a[15] + b2[15];
      return out2;
    }
    function subtract(out2, a, b2) {
      out2[0] = a[0] - b2[0];
      out2[1] = a[1] - b2[1];
      out2[2] = a[2] - b2[2];
      out2[3] = a[3] - b2[3];
      out2[4] = a[4] - b2[4];
      out2[5] = a[5] - b2[5];
      out2[6] = a[6] - b2[6];
      out2[7] = a[7] - b2[7];
      out2[8] = a[8] - b2[8];
      out2[9] = a[9] - b2[9];
      out2[10] = a[10] - b2[10];
      out2[11] = a[11] - b2[11];
      out2[12] = a[12] - b2[12];
      out2[13] = a[13] - b2[13];
      out2[14] = a[14] - b2[14];
      out2[15] = a[15] - b2[15];
      return out2;
    }
    function multiplyScalar(out2, a, b2) {
      out2[0] = a[0] * b2;
      out2[1] = a[1] * b2;
      out2[2] = a[2] * b2;
      out2[3] = a[3] * b2;
      out2[4] = a[4] * b2;
      out2[5] = a[5] * b2;
      out2[6] = a[6] * b2;
      out2[7] = a[7] * b2;
      out2[8] = a[8] * b2;
      out2[9] = a[9] * b2;
      out2[10] = a[10] * b2;
      out2[11] = a[11] * b2;
      out2[12] = a[12] * b2;
      out2[13] = a[13] * b2;
      out2[14] = a[14] * b2;
      out2[15] = a[15] * b2;
      return out2;
    }
    function multiplyScalarAndAdd(out2, a, b2, scale2) {
      out2[0] = a[0] + b2[0] * scale2;
      out2[1] = a[1] + b2[1] * scale2;
      out2[2] = a[2] + b2[2] * scale2;
      out2[3] = a[3] + b2[3] * scale2;
      out2[4] = a[4] + b2[4] * scale2;
      out2[5] = a[5] + b2[5] * scale2;
      out2[6] = a[6] + b2[6] * scale2;
      out2[7] = a[7] + b2[7] * scale2;
      out2[8] = a[8] + b2[8] * scale2;
      out2[9] = a[9] + b2[9] * scale2;
      out2[10] = a[10] + b2[10] * scale2;
      out2[11] = a[11] + b2[11] * scale2;
      out2[12] = a[12] + b2[12] * scale2;
      out2[13] = a[13] + b2[13] * scale2;
      out2[14] = a[14] + b2[14] * scale2;
      out2[15] = a[15] + b2[15] * scale2;
      return out2;
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1] && a[2] === b2[2] && a[3] === b2[3] && a[4] === b2[4] && a[5] === b2[5] && a[6] === b2[6] && a[7] === b2[7] && a[8] === b2[8] && a[9] === b2[9] && a[10] === b2[10] && a[11] === b2[11] && a[12] === b2[12] && a[13] === b2[13] && a[14] === b2[14] && a[15] === b2[15];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var a4 = a[4], a5 = a[5], a6 = a[6], a7 = a[7];
      var a8 = a[8], a9 = a[9], a10 = a[10], a11 = a[11];
      var a12 = a[12], a13 = a[13], a14 = a[14], a15 = a[15];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3];
      var b4 = b2[4], b5 = b2[5], b6 = b2[6], b7 = b2[7];
      var b8 = b2[8], b9 = b2[9], b10 = b2[10], b11 = b2[11];
      var b12 = b2[12], b13 = b2[13], b14 = b2[14], b15 = b2[15];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b22) <= glMatrix.EPSILON * Math.max(1, Math.abs(a2), Math.abs(b22)) && Math.abs(a3 - b3) <= glMatrix.EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= glMatrix.EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= glMatrix.EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5)) && Math.abs(a6 - b6) <= glMatrix.EPSILON * Math.max(1, Math.abs(a6), Math.abs(b6)) && Math.abs(a7 - b7) <= glMatrix.EPSILON * Math.max(1, Math.abs(a7), Math.abs(b7)) && Math.abs(a8 - b8) <= glMatrix.EPSILON * Math.max(1, Math.abs(a8), Math.abs(b8)) && Math.abs(a9 - b9) <= glMatrix.EPSILON * Math.max(1, Math.abs(a9), Math.abs(b9)) && Math.abs(a10 - b10) <= glMatrix.EPSILON * Math.max(1, Math.abs(a10), Math.abs(b10)) && Math.abs(a11 - b11) <= glMatrix.EPSILON * Math.max(1, Math.abs(a11), Math.abs(b11)) && Math.abs(a12 - b12) <= glMatrix.EPSILON * Math.max(1, Math.abs(a12), Math.abs(b12)) && Math.abs(a13 - b13) <= glMatrix.EPSILON * Math.max(1, Math.abs(a13), Math.abs(b13)) && Math.abs(a14 - b14) <= glMatrix.EPSILON * Math.max(1, Math.abs(a14), Math.abs(b14)) && Math.abs(a15 - b15) <= glMatrix.EPSILON * Math.max(1, Math.abs(a15), Math.abs(b15));
    }
    var mul = exports.mul = multiply;
    var sub = exports.sub = subtract;
  }
});

// node_modules/gl-matrix/cjs/vec3.js
var require_vec3 = __commonJS({
  "node_modules/gl-matrix/cjs/vec3.js"(exports) {
    "use strict";
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.add = add;
    exports.angle = angle;
    exports.bezier = bezier;
    exports.ceil = ceil;
    exports.clone = clone;
    exports.copy = copy;
    exports.create = create;
    exports.cross = cross;
    exports.dist = void 0;
    exports.distance = distance;
    exports.div = void 0;
    exports.divide = divide;
    exports.dot = dot;
    exports.equals = equals;
    exports.exactEquals = exactEquals;
    exports.floor = floor;
    exports.forEach = void 0;
    exports.fromValues = fromValues;
    exports.hermite = hermite;
    exports.inverse = inverse;
    exports.len = void 0;
    exports.length = length;
    exports.lerp = lerp2;
    exports.max = max;
    exports.min = min;
    exports.mul = void 0;
    exports.multiply = multiply;
    exports.negate = negate;
    exports.normalize = normalize;
    exports.random = random;
    exports.rotateX = rotateX;
    exports.rotateY = rotateY;
    exports.rotateZ = rotateZ;
    exports.round = round;
    exports.scale = scale;
    exports.scaleAndAdd = scaleAndAdd;
    exports.set = set;
    exports.slerp = slerp;
    exports.sqrLen = exports.sqrDist = void 0;
    exports.squaredDistance = squaredDistance;
    exports.squaredLength = squaredLength;
    exports.str = str;
    exports.sub = void 0;
    exports.subtract = subtract;
    exports.transformMat3 = transformMat3;
    exports.transformMat4 = transformMat4;
    exports.transformQuat = transformQuat;
    exports.zero = zero;
    var glMatrix = _interopRequireWildcard(require_common());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o = t2 ? n : r) {
          if (o.has(e2)) return o.get(e2);
          o.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out2 = new glMatrix.ARRAY_TYPE(3);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out2[0] = 0;
        out2[1] = 0;
        out2[2] = 0;
      }
      return out2;
    }
    function clone(a) {
      var out2 = new glMatrix.ARRAY_TYPE(3);
      out2[0] = a[0];
      out2[1] = a[1];
      out2[2] = a[2];
      return out2;
    }
    function length(a) {
      var x = a[0];
      var y = a[1];
      var z = a[2];
      return Math.sqrt(x * x + y * y + z * z);
    }
    function fromValues(x, y, z) {
      var out2 = new glMatrix.ARRAY_TYPE(3);
      out2[0] = x;
      out2[1] = y;
      out2[2] = z;
      return out2;
    }
    function copy(out2, a) {
      out2[0] = a[0];
      out2[1] = a[1];
      out2[2] = a[2];
      return out2;
    }
    function set(out2, x, y, z) {
      out2[0] = x;
      out2[1] = y;
      out2[2] = z;
      return out2;
    }
    function add(out2, a, b2) {
      out2[0] = a[0] + b2[0];
      out2[1] = a[1] + b2[1];
      out2[2] = a[2] + b2[2];
      return out2;
    }
    function subtract(out2, a, b2) {
      out2[0] = a[0] - b2[0];
      out2[1] = a[1] - b2[1];
      out2[2] = a[2] - b2[2];
      return out2;
    }
    function multiply(out2, a, b2) {
      out2[0] = a[0] * b2[0];
      out2[1] = a[1] * b2[1];
      out2[2] = a[2] * b2[2];
      return out2;
    }
    function divide(out2, a, b2) {
      out2[0] = a[0] / b2[0];
      out2[1] = a[1] / b2[1];
      out2[2] = a[2] / b2[2];
      return out2;
    }
    function ceil(out2, a) {
      out2[0] = Math.ceil(a[0]);
      out2[1] = Math.ceil(a[1]);
      out2[2] = Math.ceil(a[2]);
      return out2;
    }
    function floor(out2, a) {
      out2[0] = Math.floor(a[0]);
      out2[1] = Math.floor(a[1]);
      out2[2] = Math.floor(a[2]);
      return out2;
    }
    function min(out2, a, b2) {
      out2[0] = Math.min(a[0], b2[0]);
      out2[1] = Math.min(a[1], b2[1]);
      out2[2] = Math.min(a[2], b2[2]);
      return out2;
    }
    function max(out2, a, b2) {
      out2[0] = Math.max(a[0], b2[0]);
      out2[1] = Math.max(a[1], b2[1]);
      out2[2] = Math.max(a[2], b2[2]);
      return out2;
    }
    function round(out2, a) {
      out2[0] = glMatrix.round(a[0]);
      out2[1] = glMatrix.round(a[1]);
      out2[2] = glMatrix.round(a[2]);
      return out2;
    }
    function scale(out2, a, b2) {
      out2[0] = a[0] * b2;
      out2[1] = a[1] * b2;
      out2[2] = a[2] * b2;
      return out2;
    }
    function scaleAndAdd(out2, a, b2, scale2) {
      out2[0] = a[0] + b2[0] * scale2;
      out2[1] = a[1] + b2[1] * scale2;
      out2[2] = a[2] + b2[2] * scale2;
      return out2;
    }
    function distance(a, b2) {
      var x = b2[0] - a[0];
      var y = b2[1] - a[1];
      var z = b2[2] - a[2];
      return Math.sqrt(x * x + y * y + z * z);
    }
    function squaredDistance(a, b2) {
      var x = b2[0] - a[0];
      var y = b2[1] - a[1];
      var z = b2[2] - a[2];
      return x * x + y * y + z * z;
    }
    function squaredLength(a) {
      var x = a[0];
      var y = a[1];
      var z = a[2];
      return x * x + y * y + z * z;
    }
    function negate(out2, a) {
      out2[0] = -a[0];
      out2[1] = -a[1];
      out2[2] = -a[2];
      return out2;
    }
    function inverse(out2, a) {
      out2[0] = 1 / a[0];
      out2[1] = 1 / a[1];
      out2[2] = 1 / a[2];
      return out2;
    }
    function normalize(out2, a) {
      var x = a[0];
      var y = a[1];
      var z = a[2];
      var len2 = x * x + y * y + z * z;
      if (len2 > 0) {
        len2 = 1 / Math.sqrt(len2);
      }
      out2[0] = a[0] * len2;
      out2[1] = a[1] * len2;
      out2[2] = a[2] * len2;
      return out2;
    }
    function dot(a, b2) {
      return a[0] * b2[0] + a[1] * b2[1] + a[2] * b2[2];
    }
    function cross(out2, a, b2) {
      var ax = a[0], ay = a[1], az = a[2];
      var bx = b2[0], by = b2[1], bz = b2[2];
      out2[0] = ay * bz - az * by;
      out2[1] = az * bx - ax * bz;
      out2[2] = ax * by - ay * bx;
      return out2;
    }
    function lerp2(out2, a, b2, t) {
      var ax = a[0];
      var ay = a[1];
      var az = a[2];
      out2[0] = ax + t * (b2[0] - ax);
      out2[1] = ay + t * (b2[1] - ay);
      out2[2] = az + t * (b2[2] - az);
      return out2;
    }
    function slerp(out2, a, b2, t) {
      var angle2 = Math.acos(Math.min(Math.max(dot(a, b2), -1), 1));
      var sinTotal = Math.sin(angle2);
      var ratioA = Math.sin((1 - t) * angle2) / sinTotal;
      var ratioB = Math.sin(t * angle2) / sinTotal;
      out2[0] = ratioA * a[0] + ratioB * b2[0];
      out2[1] = ratioA * a[1] + ratioB * b2[1];
      out2[2] = ratioA * a[2] + ratioB * b2[2];
      return out2;
    }
    function hermite(out2, a, b2, c, d, t) {
      var factorTimes2 = t * t;
      var factor1 = factorTimes2 * (2 * t - 3) + 1;
      var factor2 = factorTimes2 * (t - 2) + t;
      var factor3 = factorTimes2 * (t - 1);
      var factor4 = factorTimes2 * (3 - 2 * t);
      out2[0] = a[0] * factor1 + b2[0] * factor2 + c[0] * factor3 + d[0] * factor4;
      out2[1] = a[1] * factor1 + b2[1] * factor2 + c[1] * factor3 + d[1] * factor4;
      out2[2] = a[2] * factor1 + b2[2] * factor2 + c[2] * factor3 + d[2] * factor4;
      return out2;
    }
    function bezier(out2, a, b2, c, d, t) {
      var inverseFactor = 1 - t;
      var inverseFactorTimesTwo = inverseFactor * inverseFactor;
      var factorTimes2 = t * t;
      var factor1 = inverseFactorTimesTwo * inverseFactor;
      var factor2 = 3 * t * inverseFactorTimesTwo;
      var factor3 = 3 * factorTimes2 * inverseFactor;
      var factor4 = factorTimes2 * t;
      out2[0] = a[0] * factor1 + b2[0] * factor2 + c[0] * factor3 + d[0] * factor4;
      out2[1] = a[1] * factor1 + b2[1] * factor2 + c[1] * factor3 + d[1] * factor4;
      out2[2] = a[2] * factor1 + b2[2] * factor2 + c[2] * factor3 + d[2] * factor4;
      return out2;
    }
    function random(out2, scale2) {
      scale2 = scale2 === void 0 ? 1 : scale2;
      var r = glMatrix.RANDOM() * 2 * Math.PI;
      var z = glMatrix.RANDOM() * 2 - 1;
      var zScale = Math.sqrt(1 - z * z) * scale2;
      out2[0] = Math.cos(r) * zScale;
      out2[1] = Math.sin(r) * zScale;
      out2[2] = z * scale2;
      return out2;
    }
    function transformMat4(out2, a, m) {
      var x = a[0], y = a[1], z = a[2];
      var w = m[3] * x + m[7] * y + m[11] * z + m[15];
      w = w || 1;
      out2[0] = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
      out2[1] = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
      out2[2] = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w;
      return out2;
    }
    function transformMat3(out2, a, m) {
      var x = a[0], y = a[1], z = a[2];
      out2[0] = x * m[0] + y * m[3] + z * m[6];
      out2[1] = x * m[1] + y * m[4] + z * m[7];
      out2[2] = x * m[2] + y * m[5] + z * m[8];
      return out2;
    }
    function transformQuat(out2, a, q) {
      var qx = q[0], qy = q[1], qz = q[2], qw = q[3];
      var vx = a[0], vy = a[1], vz = a[2];
      var tx = qy * vz - qz * vy;
      var ty = qz * vx - qx * vz;
      var tz = qx * vy - qy * vx;
      tx = tx + tx;
      ty = ty + ty;
      tz = tz + tz;
      out2[0] = vx + qw * tx + qy * tz - qz * ty;
      out2[1] = vy + qw * ty + qz * tx - qx * tz;
      out2[2] = vz + qw * tz + qx * ty - qy * tx;
      return out2;
    }
    function rotateX(out2, a, b2, rad) {
      var p = [], r = [];
      p[0] = a[0] - b2[0];
      p[1] = a[1] - b2[1];
      p[2] = a[2] - b2[2];
      r[0] = p[0];
      r[1] = p[1] * Math.cos(rad) - p[2] * Math.sin(rad);
      r[2] = p[1] * Math.sin(rad) + p[2] * Math.cos(rad);
      out2[0] = r[0] + b2[0];
      out2[1] = r[1] + b2[1];
      out2[2] = r[2] + b2[2];
      return out2;
    }
    function rotateY(out2, a, b2, rad) {
      var p = [], r = [];
      p[0] = a[0] - b2[0];
      p[1] = a[1] - b2[1];
      p[2] = a[2] - b2[2];
      r[0] = p[2] * Math.sin(rad) + p[0] * Math.cos(rad);
      r[1] = p[1];
      r[2] = p[2] * Math.cos(rad) - p[0] * Math.sin(rad);
      out2[0] = r[0] + b2[0];
      out2[1] = r[1] + b2[1];
      out2[2] = r[2] + b2[2];
      return out2;
    }
    function rotateZ(out2, a, b2, rad) {
      var p = [], r = [];
      p[0] = a[0] - b2[0];
      p[1] = a[1] - b2[1];
      p[2] = a[2] - b2[2];
      r[0] = p[0] * Math.cos(rad) - p[1] * Math.sin(rad);
      r[1] = p[0] * Math.sin(rad) + p[1] * Math.cos(rad);
      r[2] = p[2];
      out2[0] = r[0] + b2[0];
      out2[1] = r[1] + b2[1];
      out2[2] = r[2] + b2[2];
      return out2;
    }
    function angle(a, b2) {
      var ax = a[0], ay = a[1], az = a[2], bx = b2[0], by = b2[1], bz = b2[2], mag = Math.sqrt((ax * ax + ay * ay + az * az) * (bx * bx + by * by + bz * bz)), cosine = mag && dot(a, b2) / mag;
      return Math.acos(Math.min(Math.max(cosine, -1), 1));
    }
    function zero(out2) {
      out2[0] = 0;
      out2[1] = 0;
      out2[2] = 0;
      return out2;
    }
    function str(a) {
      return "vec3(" + a[0] + ", " + a[1] + ", " + a[2] + ")";
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1] && a[2] === b2[2];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b22) <= glMatrix.EPSILON * Math.max(1, Math.abs(a2), Math.abs(b22));
    }
    var sub = exports.sub = subtract;
    var mul = exports.mul = multiply;
    var div = exports.div = divide;
    var dist = exports.dist = distance;
    var sqrDist = exports.sqrDist = squaredDistance;
    var len = exports.len = length;
    var sqrLen = exports.sqrLen = squaredLength;
    var forEach = exports.forEach = (function() {
      var vec = create();
      return function(a, stride, offset, count, fn, arg) {
        var i, l;
        if (!stride) {
          stride = 3;
        }
        if (!offset) {
          offset = 0;
        }
        if (count) {
          l = Math.min(count * stride + offset, a.length);
        } else {
          l = a.length;
        }
        for (i = offset; i < l; i += stride) {
          vec[0] = a[i];
          vec[1] = a[i + 1];
          vec[2] = a[i + 2];
          fn(vec, vec, arg);
          a[i] = vec[0];
          a[i + 1] = vec[1];
          a[i + 2] = vec[2];
        }
        return a;
      };
    })();
  }
});

// node_modules/gl-matrix/cjs/vec4.js
var require_vec4 = __commonJS({
  "node_modules/gl-matrix/cjs/vec4.js"(exports) {
    "use strict";
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.add = add;
    exports.ceil = ceil;
    exports.clone = clone;
    exports.copy = copy;
    exports.create = create;
    exports.cross = cross;
    exports.dist = void 0;
    exports.distance = distance;
    exports.div = void 0;
    exports.divide = divide;
    exports.dot = dot;
    exports.equals = equals;
    exports.exactEquals = exactEquals;
    exports.floor = floor;
    exports.forEach = void 0;
    exports.fromValues = fromValues;
    exports.inverse = inverse;
    exports.len = void 0;
    exports.length = length;
    exports.lerp = lerp2;
    exports.max = max;
    exports.min = min;
    exports.mul = void 0;
    exports.multiply = multiply;
    exports.negate = negate;
    exports.normalize = normalize;
    exports.random = random;
    exports.round = round;
    exports.scale = scale;
    exports.scaleAndAdd = scaleAndAdd;
    exports.set = set;
    exports.sqrLen = exports.sqrDist = void 0;
    exports.squaredDistance = squaredDistance;
    exports.squaredLength = squaredLength;
    exports.str = str;
    exports.sub = void 0;
    exports.subtract = subtract;
    exports.transformMat4 = transformMat4;
    exports.transformQuat = transformQuat;
    exports.zero = zero;
    var glMatrix = _interopRequireWildcard(require_common());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o = t2 ? n : r) {
          if (o.has(e2)) return o.get(e2);
          o.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out2 = new glMatrix.ARRAY_TYPE(4);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out2[0] = 0;
        out2[1] = 0;
        out2[2] = 0;
        out2[3] = 0;
      }
      return out2;
    }
    function clone(a) {
      var out2 = new glMatrix.ARRAY_TYPE(4);
      out2[0] = a[0];
      out2[1] = a[1];
      out2[2] = a[2];
      out2[3] = a[3];
      return out2;
    }
    function fromValues(x, y, z, w) {
      var out2 = new glMatrix.ARRAY_TYPE(4);
      out2[0] = x;
      out2[1] = y;
      out2[2] = z;
      out2[3] = w;
      return out2;
    }
    function copy(out2, a) {
      out2[0] = a[0];
      out2[1] = a[1];
      out2[2] = a[2];
      out2[3] = a[3];
      return out2;
    }
    function set(out2, x, y, z, w) {
      out2[0] = x;
      out2[1] = y;
      out2[2] = z;
      out2[3] = w;
      return out2;
    }
    function add(out2, a, b2) {
      out2[0] = a[0] + b2[0];
      out2[1] = a[1] + b2[1];
      out2[2] = a[2] + b2[2];
      out2[3] = a[3] + b2[3];
      return out2;
    }
    function subtract(out2, a, b2) {
      out2[0] = a[0] - b2[0];
      out2[1] = a[1] - b2[1];
      out2[2] = a[2] - b2[2];
      out2[3] = a[3] - b2[3];
      return out2;
    }
    function multiply(out2, a, b2) {
      out2[0] = a[0] * b2[0];
      out2[1] = a[1] * b2[1];
      out2[2] = a[2] * b2[2];
      out2[3] = a[3] * b2[3];
      return out2;
    }
    function divide(out2, a, b2) {
      out2[0] = a[0] / b2[0];
      out2[1] = a[1] / b2[1];
      out2[2] = a[2] / b2[2];
      out2[3] = a[3] / b2[3];
      return out2;
    }
    function ceil(out2, a) {
      out2[0] = Math.ceil(a[0]);
      out2[1] = Math.ceil(a[1]);
      out2[2] = Math.ceil(a[2]);
      out2[3] = Math.ceil(a[3]);
      return out2;
    }
    function floor(out2, a) {
      out2[0] = Math.floor(a[0]);
      out2[1] = Math.floor(a[1]);
      out2[2] = Math.floor(a[2]);
      out2[3] = Math.floor(a[3]);
      return out2;
    }
    function min(out2, a, b2) {
      out2[0] = Math.min(a[0], b2[0]);
      out2[1] = Math.min(a[1], b2[1]);
      out2[2] = Math.min(a[2], b2[2]);
      out2[3] = Math.min(a[3], b2[3]);
      return out2;
    }
    function max(out2, a, b2) {
      out2[0] = Math.max(a[0], b2[0]);
      out2[1] = Math.max(a[1], b2[1]);
      out2[2] = Math.max(a[2], b2[2]);
      out2[3] = Math.max(a[3], b2[3]);
      return out2;
    }
    function round(out2, a) {
      out2[0] = glMatrix.round(a[0]);
      out2[1] = glMatrix.round(a[1]);
      out2[2] = glMatrix.round(a[2]);
      out2[3] = glMatrix.round(a[3]);
      return out2;
    }
    function scale(out2, a, b2) {
      out2[0] = a[0] * b2;
      out2[1] = a[1] * b2;
      out2[2] = a[2] * b2;
      out2[3] = a[3] * b2;
      return out2;
    }
    function scaleAndAdd(out2, a, b2, scale2) {
      out2[0] = a[0] + b2[0] * scale2;
      out2[1] = a[1] + b2[1] * scale2;
      out2[2] = a[2] + b2[2] * scale2;
      out2[3] = a[3] + b2[3] * scale2;
      return out2;
    }
    function distance(a, b2) {
      var x = b2[0] - a[0];
      var y = b2[1] - a[1];
      var z = b2[2] - a[2];
      var w = b2[3] - a[3];
      return Math.sqrt(x * x + y * y + z * z + w * w);
    }
    function squaredDistance(a, b2) {
      var x = b2[0] - a[0];
      var y = b2[1] - a[1];
      var z = b2[2] - a[2];
      var w = b2[3] - a[3];
      return x * x + y * y + z * z + w * w;
    }
    function length(a) {
      var x = a[0];
      var y = a[1];
      var z = a[2];
      var w = a[3];
      return Math.sqrt(x * x + y * y + z * z + w * w);
    }
    function squaredLength(a) {
      var x = a[0];
      var y = a[1];
      var z = a[2];
      var w = a[3];
      return x * x + y * y + z * z + w * w;
    }
    function negate(out2, a) {
      out2[0] = -a[0];
      out2[1] = -a[1];
      out2[2] = -a[2];
      out2[3] = -a[3];
      return out2;
    }
    function inverse(out2, a) {
      out2[0] = 1 / a[0];
      out2[1] = 1 / a[1];
      out2[2] = 1 / a[2];
      out2[3] = 1 / a[3];
      return out2;
    }
    function normalize(out2, a) {
      var x = a[0];
      var y = a[1];
      var z = a[2];
      var w = a[3];
      var len2 = x * x + y * y + z * z + w * w;
      if (len2 > 0) {
        len2 = 1 / Math.sqrt(len2);
      }
      out2[0] = x * len2;
      out2[1] = y * len2;
      out2[2] = z * len2;
      out2[3] = w * len2;
      return out2;
    }
    function dot(a, b2) {
      return a[0] * b2[0] + a[1] * b2[1] + a[2] * b2[2] + a[3] * b2[3];
    }
    function cross(out2, u, v, w) {
      var A = v[0] * w[1] - v[1] * w[0], B = v[0] * w[2] - v[2] * w[0], C = v[0] * w[3] - v[3] * w[0], D = v[1] * w[2] - v[2] * w[1], E = v[1] * w[3] - v[3] * w[1], F = v[2] * w[3] - v[3] * w[2];
      var G = u[0];
      var H = u[1];
      var I = u[2];
      var J = u[3];
      out2[0] = H * F - I * E + J * D;
      out2[1] = -(G * F) + I * C - J * B;
      out2[2] = G * E - H * C + J * A;
      out2[3] = -(G * D) + H * B - I * A;
      return out2;
    }
    function lerp2(out2, a, b2, t) {
      var ax = a[0];
      var ay = a[1];
      var az = a[2];
      var aw = a[3];
      out2[0] = ax + t * (b2[0] - ax);
      out2[1] = ay + t * (b2[1] - ay);
      out2[2] = az + t * (b2[2] - az);
      out2[3] = aw + t * (b2[3] - aw);
      return out2;
    }
    function random(out2, scale2) {
      scale2 = scale2 === void 0 ? 1 : scale2;
      var v1, v2, v3, v4;
      var s1, s2;
      var rand;
      rand = glMatrix.RANDOM();
      v1 = rand * 2 - 1;
      v2 = (4 * glMatrix.RANDOM() - 2) * Math.sqrt(rand * -rand + rand);
      s1 = v1 * v1 + v2 * v2;
      rand = glMatrix.RANDOM();
      v3 = rand * 2 - 1;
      v4 = (4 * glMatrix.RANDOM() - 2) * Math.sqrt(rand * -rand + rand);
      s2 = v3 * v3 + v4 * v4;
      var d = Math.sqrt((1 - s1) / s2);
      out2[0] = scale2 * v1;
      out2[1] = scale2 * v2;
      out2[2] = scale2 * v3 * d;
      out2[3] = scale2 * v4 * d;
      return out2;
    }
    function transformMat4(out2, a, m) {
      var x = a[0], y = a[1], z = a[2], w = a[3];
      out2[0] = m[0] * x + m[4] * y + m[8] * z + m[12] * w;
      out2[1] = m[1] * x + m[5] * y + m[9] * z + m[13] * w;
      out2[2] = m[2] * x + m[6] * y + m[10] * z + m[14] * w;
      out2[3] = m[3] * x + m[7] * y + m[11] * z + m[15] * w;
      return out2;
    }
    function transformQuat(out2, a, q) {
      var qx = q[0], qy = q[1], qz = q[2], qw = q[3];
      var vx = a[0], vy = a[1], vz = a[2];
      var tx = qy * vz - qz * vy;
      var ty = qz * vx - qx * vz;
      var tz = qx * vy - qy * vx;
      tx = tx + tx;
      ty = ty + ty;
      tz = tz + tz;
      out2[0] = vx + qw * tx + qy * tz - qz * ty;
      out2[1] = vy + qw * ty + qz * tx - qx * tz;
      out2[2] = vz + qw * tz + qx * ty - qy * tx;
      out2[3] = a[3];
      return out2;
    }
    function zero(out2) {
      out2[0] = 0;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 0;
      return out2;
    }
    function str(a) {
      return "vec4(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ")";
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1] && a[2] === b2[2] && a[3] === b2[3];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b22) <= glMatrix.EPSILON * Math.max(1, Math.abs(a2), Math.abs(b22)) && Math.abs(a3 - b3) <= glMatrix.EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3));
    }
    var sub = exports.sub = subtract;
    var mul = exports.mul = multiply;
    var div = exports.div = divide;
    var dist = exports.dist = distance;
    var sqrDist = exports.sqrDist = squaredDistance;
    var len = exports.len = length;
    var sqrLen = exports.sqrLen = squaredLength;
    var forEach = exports.forEach = (function() {
      var vec = create();
      return function(a, stride, offset, count, fn, arg) {
        var i, l;
        if (!stride) {
          stride = 4;
        }
        if (!offset) {
          offset = 0;
        }
        if (count) {
          l = Math.min(count * stride + offset, a.length);
        } else {
          l = a.length;
        }
        for (i = offset; i < l; i += stride) {
          vec[0] = a[i];
          vec[1] = a[i + 1];
          vec[2] = a[i + 2];
          vec[3] = a[i + 3];
          fn(vec, vec, arg);
          a[i] = vec[0];
          a[i + 1] = vec[1];
          a[i + 2] = vec[2];
          a[i + 3] = vec[3];
        }
        return a;
      };
    })();
  }
});

// node_modules/gl-matrix/cjs/quat.js
var require_quat = __commonJS({
  "node_modules/gl-matrix/cjs/quat.js"(exports) {
    "use strict";
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.add = void 0;
    exports.calculateW = calculateW;
    exports.clone = void 0;
    exports.conjugate = conjugate;
    exports.copy = void 0;
    exports.create = create;
    exports.dot = void 0;
    exports.equals = equals;
    exports.exactEquals = void 0;
    exports.exp = exp;
    exports.fromEuler = fromEuler;
    exports.fromMat3 = fromMat3;
    exports.fromValues = void 0;
    exports.getAngle = getAngle;
    exports.getAxisAngle = getAxisAngle;
    exports.identity = identity;
    exports.invert = invert;
    exports.lerp = exports.length = exports.len = void 0;
    exports.ln = ln;
    exports.mul = void 0;
    exports.multiply = multiply;
    exports.normalize = void 0;
    exports.pow = pow;
    exports.random = random;
    exports.rotateX = rotateX;
    exports.rotateY = rotateY;
    exports.rotateZ = rotateZ;
    exports.setAxes = exports.set = exports.scale = exports.rotationTo = void 0;
    exports.setAxisAngle = setAxisAngle;
    exports.slerp = slerp;
    exports.squaredLength = exports.sqrLen = exports.sqlerp = void 0;
    exports.str = str;
    var glMatrix = _interopRequireWildcard(require_common());
    var mat3 = _interopRequireWildcard(require_mat3());
    var vec33 = _interopRequireWildcard(require_vec3());
    var vec4 = _interopRequireWildcard(require_vec4());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o = t2 ? n : r) {
          if (o.has(e2)) return o.get(e2);
          o.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out2 = new glMatrix.ARRAY_TYPE(4);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out2[0] = 0;
        out2[1] = 0;
        out2[2] = 0;
      }
      out2[3] = 1;
      return out2;
    }
    function identity(out2) {
      out2[0] = 0;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 1;
      return out2;
    }
    function setAxisAngle(out2, axis, rad) {
      rad = rad * 0.5;
      var s = Math.sin(rad);
      out2[0] = s * axis[0];
      out2[1] = s * axis[1];
      out2[2] = s * axis[2];
      out2[3] = Math.cos(rad);
      return out2;
    }
    function getAxisAngle(out_axis, q) {
      var rad = Math.acos(q[3]) * 2;
      var s = Math.sin(rad / 2);
      if (s > glMatrix.EPSILON) {
        out_axis[0] = q[0] / s;
        out_axis[1] = q[1] / s;
        out_axis[2] = q[2] / s;
      } else {
        out_axis[0] = 1;
        out_axis[1] = 0;
        out_axis[2] = 0;
      }
      return rad;
    }
    function getAngle(a, b2) {
      var dotproduct = dot(a, b2);
      return Math.acos(2 * dotproduct * dotproduct - 1);
    }
    function multiply(out2, a, b2) {
      var ax = a[0], ay = a[1], az = a[2], aw = a[3];
      var bx = b2[0], by = b2[1], bz = b2[2], bw = b2[3];
      out2[0] = ax * bw + aw * bx + ay * bz - az * by;
      out2[1] = ay * bw + aw * by + az * bx - ax * bz;
      out2[2] = az * bw + aw * bz + ax * by - ay * bx;
      out2[3] = aw * bw - ax * bx - ay * by - az * bz;
      return out2;
    }
    function rotateX(out2, a, rad) {
      rad *= 0.5;
      var ax = a[0], ay = a[1], az = a[2], aw = a[3];
      var bx = Math.sin(rad), bw = Math.cos(rad);
      out2[0] = ax * bw + aw * bx;
      out2[1] = ay * bw + az * bx;
      out2[2] = az * bw - ay * bx;
      out2[3] = aw * bw - ax * bx;
      return out2;
    }
    function rotateY(out2, a, rad) {
      rad *= 0.5;
      var ax = a[0], ay = a[1], az = a[2], aw = a[3];
      var by = Math.sin(rad), bw = Math.cos(rad);
      out2[0] = ax * bw - az * by;
      out2[1] = ay * bw + aw * by;
      out2[2] = az * bw + ax * by;
      out2[3] = aw * bw - ay * by;
      return out2;
    }
    function rotateZ(out2, a, rad) {
      rad *= 0.5;
      var ax = a[0], ay = a[1], az = a[2], aw = a[3];
      var bz = Math.sin(rad), bw = Math.cos(rad);
      out2[0] = ax * bw + ay * bz;
      out2[1] = ay * bw - ax * bz;
      out2[2] = az * bw + aw * bz;
      out2[3] = aw * bw - az * bz;
      return out2;
    }
    function calculateW(out2, a) {
      var x = a[0], y = a[1], z = a[2];
      out2[0] = x;
      out2[1] = y;
      out2[2] = z;
      out2[3] = Math.sqrt(Math.abs(1 - x * x - y * y - z * z));
      return out2;
    }
    function exp(out2, a) {
      var x = a[0], y = a[1], z = a[2], w = a[3];
      var r = Math.sqrt(x * x + y * y + z * z);
      var et = Math.exp(w);
      var s = r > 0 ? et * Math.sin(r) / r : 0;
      out2[0] = x * s;
      out2[1] = y * s;
      out2[2] = z * s;
      out2[3] = et * Math.cos(r);
      return out2;
    }
    function ln(out2, a) {
      var x = a[0], y = a[1], z = a[2], w = a[3];
      var r = Math.sqrt(x * x + y * y + z * z);
      var t = r > 0 ? Math.atan2(r, w) / r : 0;
      out2[0] = x * t;
      out2[1] = y * t;
      out2[2] = z * t;
      out2[3] = 0.5 * Math.log(x * x + y * y + z * z + w * w);
      return out2;
    }
    function pow(out2, a, b2) {
      ln(out2, a);
      scale(out2, out2, b2);
      exp(out2, out2);
      return out2;
    }
    function slerp(out2, a, b2, t) {
      var ax = a[0], ay = a[1], az = a[2], aw = a[3];
      var bx = b2[0], by = b2[1], bz = b2[2], bw = b2[3];
      var omega, cosom, sinom, scale0, scale1;
      cosom = ax * bx + ay * by + az * bz + aw * bw;
      if (cosom < 0) {
        cosom = -cosom;
        bx = -bx;
        by = -by;
        bz = -bz;
        bw = -bw;
      }
      if (1 - cosom > glMatrix.EPSILON) {
        omega = Math.acos(cosom);
        sinom = Math.sin(omega);
        scale0 = Math.sin((1 - t) * omega) / sinom;
        scale1 = Math.sin(t * omega) / sinom;
      } else {
        scale0 = 1 - t;
        scale1 = t;
      }
      out2[0] = scale0 * ax + scale1 * bx;
      out2[1] = scale0 * ay + scale1 * by;
      out2[2] = scale0 * az + scale1 * bz;
      out2[3] = scale0 * aw + scale1 * bw;
      return out2;
    }
    function random(out2) {
      var u1 = glMatrix.RANDOM();
      var u2 = glMatrix.RANDOM();
      var u3 = glMatrix.RANDOM();
      var sqrt1MinusU1 = Math.sqrt(1 - u1);
      var sqrtU1 = Math.sqrt(u1);
      out2[0] = sqrt1MinusU1 * Math.sin(2 * Math.PI * u2);
      out2[1] = sqrt1MinusU1 * Math.cos(2 * Math.PI * u2);
      out2[2] = sqrtU1 * Math.sin(2 * Math.PI * u3);
      out2[3] = sqrtU1 * Math.cos(2 * Math.PI * u3);
      return out2;
    }
    function invert(out2, a) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var dot2 = a0 * a0 + a1 * a1 + a2 * a2 + a3 * a3;
      var invDot = dot2 ? 1 / dot2 : 0;
      out2[0] = -a0 * invDot;
      out2[1] = -a1 * invDot;
      out2[2] = -a2 * invDot;
      out2[3] = a3 * invDot;
      return out2;
    }
    function conjugate(out2, a) {
      out2[0] = -a[0];
      out2[1] = -a[1];
      out2[2] = -a[2];
      out2[3] = a[3];
      return out2;
    }
    function fromMat3(out2, m) {
      var fTrace = m[0] + m[4] + m[8];
      var fRoot;
      if (fTrace > 0) {
        fRoot = Math.sqrt(fTrace + 1);
        out2[3] = 0.5 * fRoot;
        fRoot = 0.5 / fRoot;
        out2[0] = (m[5] - m[7]) * fRoot;
        out2[1] = (m[6] - m[2]) * fRoot;
        out2[2] = (m[1] - m[3]) * fRoot;
      } else {
        var i = 0;
        if (m[4] > m[0]) i = 1;
        if (m[8] > m[i * 3 + i]) i = 2;
        var j = (i + 1) % 3;
        var k = (i + 2) % 3;
        fRoot = Math.sqrt(m[i * 3 + i] - m[j * 3 + j] - m[k * 3 + k] + 1);
        out2[i] = 0.5 * fRoot;
        fRoot = 0.5 / fRoot;
        out2[3] = (m[j * 3 + k] - m[k * 3 + j]) * fRoot;
        out2[j] = (m[j * 3 + i] + m[i * 3 + j]) * fRoot;
        out2[k] = (m[k * 3 + i] + m[i * 3 + k]) * fRoot;
      }
      return out2;
    }
    function fromEuler(out2, x, y, z) {
      var order = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : glMatrix.ANGLE_ORDER;
      var halfToRad = Math.PI / 360;
      x *= halfToRad;
      z *= halfToRad;
      y *= halfToRad;
      var sx = Math.sin(x);
      var cx = Math.cos(x);
      var sy = Math.sin(y);
      var cy = Math.cos(y);
      var sz = Math.sin(z);
      var cz = Math.cos(z);
      switch (order) {
        case "xyz":
          out2[0] = sx * cy * cz + cx * sy * sz;
          out2[1] = cx * sy * cz - sx * cy * sz;
          out2[2] = cx * cy * sz + sx * sy * cz;
          out2[3] = cx * cy * cz - sx * sy * sz;
          break;
        case "xzy":
          out2[0] = sx * cy * cz - cx * sy * sz;
          out2[1] = cx * sy * cz - sx * cy * sz;
          out2[2] = cx * cy * sz + sx * sy * cz;
          out2[3] = cx * cy * cz + sx * sy * sz;
          break;
        case "yxz":
          out2[0] = sx * cy * cz + cx * sy * sz;
          out2[1] = cx * sy * cz - sx * cy * sz;
          out2[2] = cx * cy * sz - sx * sy * cz;
          out2[3] = cx * cy * cz + sx * sy * sz;
          break;
        case "yzx":
          out2[0] = sx * cy * cz + cx * sy * sz;
          out2[1] = cx * sy * cz + sx * cy * sz;
          out2[2] = cx * cy * sz - sx * sy * cz;
          out2[3] = cx * cy * cz - sx * sy * sz;
          break;
        case "zxy":
          out2[0] = sx * cy * cz - cx * sy * sz;
          out2[1] = cx * sy * cz + sx * cy * sz;
          out2[2] = cx * cy * sz + sx * sy * cz;
          out2[3] = cx * cy * cz - sx * sy * sz;
          break;
        case "zyx":
          out2[0] = sx * cy * cz - cx * sy * sz;
          out2[1] = cx * sy * cz + sx * cy * sz;
          out2[2] = cx * cy * sz - sx * sy * cz;
          out2[3] = cx * cy * cz + sx * sy * sz;
          break;
        default:
          throw new Error("Unknown angle order " + order);
      }
      return out2;
    }
    function str(a) {
      return "quat(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ")";
    }
    var clone = exports.clone = vec4.clone;
    var fromValues = exports.fromValues = vec4.fromValues;
    var copy = exports.copy = vec4.copy;
    var set = exports.set = vec4.set;
    var add = exports.add = vec4.add;
    var mul = exports.mul = multiply;
    var scale = exports.scale = vec4.scale;
    var dot = exports.dot = vec4.dot;
    var lerp2 = exports.lerp = vec4.lerp;
    var length = exports.length = vec4.length;
    var len = exports.len = length;
    var squaredLength = exports.squaredLength = vec4.squaredLength;
    var sqrLen = exports.sqrLen = squaredLength;
    var normalize = exports.normalize = vec4.normalize;
    var exactEquals = exports.exactEquals = vec4.exactEquals;
    function equals(a, b2) {
      return Math.abs(vec4.dot(a, b2)) >= 1 - glMatrix.EPSILON;
    }
    var rotationTo = exports.rotationTo = (function() {
      var tmpvec3 = vec33.create();
      var xUnitVec3 = vec33.fromValues(1, 0, 0);
      var yUnitVec3 = vec33.fromValues(0, 1, 0);
      return function(out2, a, b2) {
        var dot2 = vec33.dot(a, b2);
        if (dot2 < -0.999999) {
          vec33.cross(tmpvec3, xUnitVec3, a);
          if (vec33.len(tmpvec3) < 1e-6) vec33.cross(tmpvec3, yUnitVec3, a);
          vec33.normalize(tmpvec3, tmpvec3);
          setAxisAngle(out2, tmpvec3, Math.PI);
          return out2;
        } else if (dot2 > 0.999999) {
          out2[0] = 0;
          out2[1] = 0;
          out2[2] = 0;
          out2[3] = 1;
          return out2;
        } else {
          vec33.cross(tmpvec3, a, b2);
          out2[0] = tmpvec3[0];
          out2[1] = tmpvec3[1];
          out2[2] = tmpvec3[2];
          out2[3] = 1 + dot2;
          return normalize(out2, out2);
        }
      };
    })();
    var sqlerp = exports.sqlerp = (function() {
      var temp1 = create();
      var temp2 = create();
      return function(out2, a, b2, c, d, t) {
        slerp(temp1, a, d, t);
        slerp(temp2, b2, c, t);
        slerp(out2, temp1, temp2, 2 * t * (1 - t));
        return out2;
      };
    })();
    var setAxes = exports.setAxes = (function() {
      var matr = mat3.create();
      return function(out2, view, right, up) {
        matr[0] = right[0];
        matr[3] = right[1];
        matr[6] = right[2];
        matr[1] = up[0];
        matr[4] = up[1];
        matr[7] = up[2];
        matr[2] = -view[0];
        matr[5] = -view[1];
        matr[8] = -view[2];
        return normalize(out2, fromMat3(out2, matr));
      };
    })();
  }
});

// node_modules/gl-matrix/cjs/quat2.js
var require_quat2 = __commonJS({
  "node_modules/gl-matrix/cjs/quat2.js"(exports) {
    "use strict";
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.add = add;
    exports.clone = clone;
    exports.conjugate = conjugate;
    exports.copy = copy;
    exports.create = create;
    exports.dot = void 0;
    exports.equals = equals;
    exports.exactEquals = exactEquals;
    exports.fromMat4 = fromMat4;
    exports.fromRotation = fromRotation;
    exports.fromRotationTranslation = fromRotationTranslation;
    exports.fromRotationTranslationValues = fromRotationTranslationValues;
    exports.fromTranslation = fromTranslation;
    exports.fromValues = fromValues;
    exports.getDual = getDual;
    exports.getReal = void 0;
    exports.getTranslation = getTranslation;
    exports.identity = identity;
    exports.invert = invert;
    exports.length = exports.len = void 0;
    exports.lerp = lerp2;
    exports.mul = void 0;
    exports.multiply = multiply;
    exports.normalize = normalize;
    exports.rotateAroundAxis = rotateAroundAxis;
    exports.rotateByQuatAppend = rotateByQuatAppend;
    exports.rotateByQuatPrepend = rotateByQuatPrepend;
    exports.rotateX = rotateX;
    exports.rotateY = rotateY;
    exports.rotateZ = rotateZ;
    exports.scale = scale;
    exports.set = set;
    exports.setDual = setDual;
    exports.squaredLength = exports.sqrLen = exports.setReal = void 0;
    exports.str = str;
    exports.translate = translate;
    var glMatrix = _interopRequireWildcard(require_common());
    var quat2 = _interopRequireWildcard(require_quat());
    var mat44 = _interopRequireWildcard(require_mat4());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o = t2 ? n : r) {
          if (o.has(e2)) return o.get(e2);
          o.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var dq = new glMatrix.ARRAY_TYPE(8);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        dq[0] = 0;
        dq[1] = 0;
        dq[2] = 0;
        dq[4] = 0;
        dq[5] = 0;
        dq[6] = 0;
        dq[7] = 0;
      }
      dq[3] = 1;
      return dq;
    }
    function clone(a) {
      var dq = new glMatrix.ARRAY_TYPE(8);
      dq[0] = a[0];
      dq[1] = a[1];
      dq[2] = a[2];
      dq[3] = a[3];
      dq[4] = a[4];
      dq[5] = a[5];
      dq[6] = a[6];
      dq[7] = a[7];
      return dq;
    }
    function fromValues(x1, y1, z1, w1, x2, y2, z2, w2) {
      var dq = new glMatrix.ARRAY_TYPE(8);
      dq[0] = x1;
      dq[1] = y1;
      dq[2] = z1;
      dq[3] = w1;
      dq[4] = x2;
      dq[5] = y2;
      dq[6] = z2;
      dq[7] = w2;
      return dq;
    }
    function fromRotationTranslationValues(x1, y1, z1, w1, x2, y2, z2) {
      var dq = new glMatrix.ARRAY_TYPE(8);
      dq[0] = x1;
      dq[1] = y1;
      dq[2] = z1;
      dq[3] = w1;
      var ax = x2 * 0.5, ay = y2 * 0.5, az = z2 * 0.5;
      dq[4] = ax * w1 + ay * z1 - az * y1;
      dq[5] = ay * w1 + az * x1 - ax * z1;
      dq[6] = az * w1 + ax * y1 - ay * x1;
      dq[7] = -ax * x1 - ay * y1 - az * z1;
      return dq;
    }
    function fromRotationTranslation(out2, q, t) {
      var ax = t[0] * 0.5, ay = t[1] * 0.5, az = t[2] * 0.5, bx = q[0], by = q[1], bz = q[2], bw = q[3];
      out2[0] = bx;
      out2[1] = by;
      out2[2] = bz;
      out2[3] = bw;
      out2[4] = ax * bw + ay * bz - az * by;
      out2[5] = ay * bw + az * bx - ax * bz;
      out2[6] = az * bw + ax * by - ay * bx;
      out2[7] = -ax * bx - ay * by - az * bz;
      return out2;
    }
    function fromTranslation(out2, t) {
      out2[0] = 0;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 1;
      out2[4] = t[0] * 0.5;
      out2[5] = t[1] * 0.5;
      out2[6] = t[2] * 0.5;
      out2[7] = 0;
      return out2;
    }
    function fromRotation(out2, q) {
      out2[0] = q[0];
      out2[1] = q[1];
      out2[2] = q[2];
      out2[3] = q[3];
      out2[4] = 0;
      out2[5] = 0;
      out2[6] = 0;
      out2[7] = 0;
      return out2;
    }
    function fromMat4(out2, a) {
      var outer = quat2.create();
      mat44.getRotation(outer, a);
      var t = new glMatrix.ARRAY_TYPE(3);
      mat44.getTranslation(t, a);
      fromRotationTranslation(out2, outer, t);
      return out2;
    }
    function copy(out2, a) {
      out2[0] = a[0];
      out2[1] = a[1];
      out2[2] = a[2];
      out2[3] = a[3];
      out2[4] = a[4];
      out2[5] = a[5];
      out2[6] = a[6];
      out2[7] = a[7];
      return out2;
    }
    function identity(out2) {
      out2[0] = 0;
      out2[1] = 0;
      out2[2] = 0;
      out2[3] = 1;
      out2[4] = 0;
      out2[5] = 0;
      out2[6] = 0;
      out2[7] = 0;
      return out2;
    }
    function set(out2, x1, y1, z1, w1, x2, y2, z2, w2) {
      out2[0] = x1;
      out2[1] = y1;
      out2[2] = z1;
      out2[3] = w1;
      out2[4] = x2;
      out2[5] = y2;
      out2[6] = z2;
      out2[7] = w2;
      return out2;
    }
    var getReal = exports.getReal = quat2.copy;
    function getDual(out2, a) {
      out2[0] = a[4];
      out2[1] = a[5];
      out2[2] = a[6];
      out2[3] = a[7];
      return out2;
    }
    var setReal = exports.setReal = quat2.copy;
    function setDual(out2, q) {
      out2[4] = q[0];
      out2[5] = q[1];
      out2[6] = q[2];
      out2[7] = q[3];
      return out2;
    }
    function getTranslation(out2, a) {
      var ax = a[4], ay = a[5], az = a[6], aw = a[7], bx = -a[0], by = -a[1], bz = -a[2], bw = a[3];
      out2[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2;
      out2[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2;
      out2[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2;
      return out2;
    }
    function translate(out2, a, v) {
      var ax1 = a[0], ay1 = a[1], az1 = a[2], aw1 = a[3], bx1 = v[0] * 0.5, by1 = v[1] * 0.5, bz1 = v[2] * 0.5, ax2 = a[4], ay2 = a[5], az2 = a[6], aw2 = a[7];
      out2[0] = ax1;
      out2[1] = ay1;
      out2[2] = az1;
      out2[3] = aw1;
      out2[4] = aw1 * bx1 + ay1 * bz1 - az1 * by1 + ax2;
      out2[5] = aw1 * by1 + az1 * bx1 - ax1 * bz1 + ay2;
      out2[6] = aw1 * bz1 + ax1 * by1 - ay1 * bx1 + az2;
      out2[7] = -ax1 * bx1 - ay1 * by1 - az1 * bz1 + aw2;
      return out2;
    }
    function rotateX(out2, a, rad) {
      var bx = -a[0], by = -a[1], bz = -a[2], bw = a[3], ax = a[4], ay = a[5], az = a[6], aw = a[7], ax1 = ax * bw + aw * bx + ay * bz - az * by, ay1 = ay * bw + aw * by + az * bx - ax * bz, az1 = az * bw + aw * bz + ax * by - ay * bx, aw1 = aw * bw - ax * bx - ay * by - az * bz;
      quat2.rotateX(out2, a, rad);
      bx = out2[0];
      by = out2[1];
      bz = out2[2];
      bw = out2[3];
      out2[4] = ax1 * bw + aw1 * bx + ay1 * bz - az1 * by;
      out2[5] = ay1 * bw + aw1 * by + az1 * bx - ax1 * bz;
      out2[6] = az1 * bw + aw1 * bz + ax1 * by - ay1 * bx;
      out2[7] = aw1 * bw - ax1 * bx - ay1 * by - az1 * bz;
      return out2;
    }
    function rotateY(out2, a, rad) {
      var bx = -a[0], by = -a[1], bz = -a[2], bw = a[3], ax = a[4], ay = a[5], az = a[6], aw = a[7], ax1 = ax * bw + aw * bx + ay * bz - az * by, ay1 = ay * bw + aw * by + az * bx - ax * bz, az1 = az * bw + aw * bz + ax * by - ay * bx, aw1 = aw * bw - ax * bx - ay * by - az * bz;
      quat2.rotateY(out2, a, rad);
      bx = out2[0];
      by = out2[1];
      bz = out2[2];
      bw = out2[3];
      out2[4] = ax1 * bw + aw1 * bx + ay1 * bz - az1 * by;
      out2[5] = ay1 * bw + aw1 * by + az1 * bx - ax1 * bz;
      out2[6] = az1 * bw + aw1 * bz + ax1 * by - ay1 * bx;
      out2[7] = aw1 * bw - ax1 * bx - ay1 * by - az1 * bz;
      return out2;
    }
    function rotateZ(out2, a, rad) {
      var bx = -a[0], by = -a[1], bz = -a[2], bw = a[3], ax = a[4], ay = a[5], az = a[6], aw = a[7], ax1 = ax * bw + aw * bx + ay * bz - az * by, ay1 = ay * bw + aw * by + az * bx - ax * bz, az1 = az * bw + aw * bz + ax * by - ay * bx, aw1 = aw * bw - ax * bx - ay * by - az * bz;
      quat2.rotateZ(out2, a, rad);
      bx = out2[0];
      by = out2[1];
      bz = out2[2];
      bw = out2[3];
      out2[4] = ax1 * bw + aw1 * bx + ay1 * bz - az1 * by;
      out2[5] = ay1 * bw + aw1 * by + az1 * bx - ax1 * bz;
      out2[6] = az1 * bw + aw1 * bz + ax1 * by - ay1 * bx;
      out2[7] = aw1 * bw - ax1 * bx - ay1 * by - az1 * bz;
      return out2;
    }
    function rotateByQuatAppend(out2, a, q) {
      var qx = q[0], qy = q[1], qz = q[2], qw = q[3], ax = a[0], ay = a[1], az = a[2], aw = a[3];
      out2[0] = ax * qw + aw * qx + ay * qz - az * qy;
      out2[1] = ay * qw + aw * qy + az * qx - ax * qz;
      out2[2] = az * qw + aw * qz + ax * qy - ay * qx;
      out2[3] = aw * qw - ax * qx - ay * qy - az * qz;
      ax = a[4];
      ay = a[5];
      az = a[6];
      aw = a[7];
      out2[4] = ax * qw + aw * qx + ay * qz - az * qy;
      out2[5] = ay * qw + aw * qy + az * qx - ax * qz;
      out2[6] = az * qw + aw * qz + ax * qy - ay * qx;
      out2[7] = aw * qw - ax * qx - ay * qy - az * qz;
      return out2;
    }
    function rotateByQuatPrepend(out2, q, a) {
      var qx = q[0], qy = q[1], qz = q[2], qw = q[3], bx = a[0], by = a[1], bz = a[2], bw = a[3];
      out2[0] = qx * bw + qw * bx + qy * bz - qz * by;
      out2[1] = qy * bw + qw * by + qz * bx - qx * bz;
      out2[2] = qz * bw + qw * bz + qx * by - qy * bx;
      out2[3] = qw * bw - qx * bx - qy * by - qz * bz;
      bx = a[4];
      by = a[5];
      bz = a[6];
      bw = a[7];
      out2[4] = qx * bw + qw * bx + qy * bz - qz * by;
      out2[5] = qy * bw + qw * by + qz * bx - qx * bz;
      out2[6] = qz * bw + qw * bz + qx * by - qy * bx;
      out2[7] = qw * bw - qx * bx - qy * by - qz * bz;
      return out2;
    }
    function rotateAroundAxis(out2, a, axis, rad) {
      if (Math.abs(rad) < glMatrix.EPSILON) {
        return copy(out2, a);
      }
      var axisLength = Math.sqrt(axis[0] * axis[0] + axis[1] * axis[1] + axis[2] * axis[2]);
      rad = rad * 0.5;
      var s = Math.sin(rad);
      var bx = s * axis[0] / axisLength;
      var by = s * axis[1] / axisLength;
      var bz = s * axis[2] / axisLength;
      var bw = Math.cos(rad);
      var ax1 = a[0], ay1 = a[1], az1 = a[2], aw1 = a[3];
      out2[0] = ax1 * bw + aw1 * bx + ay1 * bz - az1 * by;
      out2[1] = ay1 * bw + aw1 * by + az1 * bx - ax1 * bz;
      out2[2] = az1 * bw + aw1 * bz + ax1 * by - ay1 * bx;
      out2[3] = aw1 * bw - ax1 * bx - ay1 * by - az1 * bz;
      var ax = a[4], ay = a[5], az = a[6], aw = a[7];
      out2[4] = ax * bw + aw * bx + ay * bz - az * by;
      out2[5] = ay * bw + aw * by + az * bx - ax * bz;
      out2[6] = az * bw + aw * bz + ax * by - ay * bx;
      out2[7] = aw * bw - ax * bx - ay * by - az * bz;
      return out2;
    }
    function add(out2, a, b2) {
      out2[0] = a[0] + b2[0];
      out2[1] = a[1] + b2[1];
      out2[2] = a[2] + b2[2];
      out2[3] = a[3] + b2[3];
      out2[4] = a[4] + b2[4];
      out2[5] = a[5] + b2[5];
      out2[6] = a[6] + b2[6];
      out2[7] = a[7] + b2[7];
      return out2;
    }
    function multiply(out2, a, b2) {
      var ax0 = a[0], ay0 = a[1], az0 = a[2], aw0 = a[3], bx1 = b2[4], by1 = b2[5], bz1 = b2[6], bw1 = b2[7], ax1 = a[4], ay1 = a[5], az1 = a[6], aw1 = a[7], bx0 = b2[0], by0 = b2[1], bz0 = b2[2], bw0 = b2[3];
      out2[0] = ax0 * bw0 + aw0 * bx0 + ay0 * bz0 - az0 * by0;
      out2[1] = ay0 * bw0 + aw0 * by0 + az0 * bx0 - ax0 * bz0;
      out2[2] = az0 * bw0 + aw0 * bz0 + ax0 * by0 - ay0 * bx0;
      out2[3] = aw0 * bw0 - ax0 * bx0 - ay0 * by0 - az0 * bz0;
      out2[4] = ax0 * bw1 + aw0 * bx1 + ay0 * bz1 - az0 * by1 + ax1 * bw0 + aw1 * bx0 + ay1 * bz0 - az1 * by0;
      out2[5] = ay0 * bw1 + aw0 * by1 + az0 * bx1 - ax0 * bz1 + ay1 * bw0 + aw1 * by0 + az1 * bx0 - ax1 * bz0;
      out2[6] = az0 * bw1 + aw0 * bz1 + ax0 * by1 - ay0 * bx1 + az1 * bw0 + aw1 * bz0 + ax1 * by0 - ay1 * bx0;
      out2[7] = aw0 * bw1 - ax0 * bx1 - ay0 * by1 - az0 * bz1 + aw1 * bw0 - ax1 * bx0 - ay1 * by0 - az1 * bz0;
      return out2;
    }
    var mul = exports.mul = multiply;
    function scale(out2, a, b2) {
      out2[0] = a[0] * b2;
      out2[1] = a[1] * b2;
      out2[2] = a[2] * b2;
      out2[3] = a[3] * b2;
      out2[4] = a[4] * b2;
      out2[5] = a[5] * b2;
      out2[6] = a[6] * b2;
      out2[7] = a[7] * b2;
      return out2;
    }
    var dot = exports.dot = quat2.dot;
    function lerp2(out2, a, b2, t) {
      var mt = 1 - t;
      if (dot(a, b2) < 0) t = -t;
      out2[0] = a[0] * mt + b2[0] * t;
      out2[1] = a[1] * mt + b2[1] * t;
      out2[2] = a[2] * mt + b2[2] * t;
      out2[3] = a[3] * mt + b2[3] * t;
      out2[4] = a[4] * mt + b2[4] * t;
      out2[5] = a[5] * mt + b2[5] * t;
      out2[6] = a[6] * mt + b2[6] * t;
      out2[7] = a[7] * mt + b2[7] * t;
      return out2;
    }
    function invert(out2, a) {
      var sqlen = squaredLength(a);
      out2[0] = -a[0] / sqlen;
      out2[1] = -a[1] / sqlen;
      out2[2] = -a[2] / sqlen;
      out2[3] = a[3] / sqlen;
      out2[4] = -a[4] / sqlen;
      out2[5] = -a[5] / sqlen;
      out2[6] = -a[6] / sqlen;
      out2[7] = a[7] / sqlen;
      return out2;
    }
    function conjugate(out2, a) {
      out2[0] = -a[0];
      out2[1] = -a[1];
      out2[2] = -a[2];
      out2[3] = a[3];
      out2[4] = -a[4];
      out2[5] = -a[5];
      out2[6] = -a[6];
      out2[7] = a[7];
      return out2;
    }
    var length = exports.length = quat2.length;
    var len = exports.len = length;
    var squaredLength = exports.squaredLength = quat2.squaredLength;
    var sqrLen = exports.sqrLen = squaredLength;
    function normalize(out2, a) {
      var magnitude = squaredLength(a);
      if (magnitude > 0) {
        magnitude = Math.sqrt(magnitude);
        var a0 = a[0] / magnitude;
        var a1 = a[1] / magnitude;
        var a2 = a[2] / magnitude;
        var a3 = a[3] / magnitude;
        var b0 = a[4];
        var b1 = a[5];
        var b2 = a[6];
        var b3 = a[7];
        var a_dot_b = a0 * b0 + a1 * b1 + a2 * b2 + a3 * b3;
        out2[0] = a0;
        out2[1] = a1;
        out2[2] = a2;
        out2[3] = a3;
        out2[4] = (b0 - a0 * a_dot_b) / magnitude;
        out2[5] = (b1 - a1 * a_dot_b) / magnitude;
        out2[6] = (b2 - a2 * a_dot_b) / magnitude;
        out2[7] = (b3 - a3 * a_dot_b) / magnitude;
      }
      return out2;
    }
    function str(a) {
      return "quat2(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ", " + a[4] + ", " + a[5] + ", " + a[6] + ", " + a[7] + ")";
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1] && a[2] === b2[2] && a[3] === b2[3] && a[4] === b2[4] && a[5] === b2[5] && a[6] === b2[6] && a[7] === b2[7];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5], a6 = a[6], a7 = a[7];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3], b4 = b2[4], b5 = b2[5], b6 = b2[6], b7 = b2[7];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b22) <= glMatrix.EPSILON * Math.max(1, Math.abs(a2), Math.abs(b22)) && Math.abs(a3 - b3) <= glMatrix.EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= glMatrix.EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= glMatrix.EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5)) && Math.abs(a6 - b6) <= glMatrix.EPSILON * Math.max(1, Math.abs(a6), Math.abs(b6)) && Math.abs(a7 - b7) <= glMatrix.EPSILON * Math.max(1, Math.abs(a7), Math.abs(b7));
    }
  }
});

// node_modules/gl-matrix/cjs/vec2.js
var require_vec2 = __commonJS({
  "node_modules/gl-matrix/cjs/vec2.js"(exports) {
    "use strict";
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.add = add;
    exports.angle = angle;
    exports.ceil = ceil;
    exports.clone = clone;
    exports.copy = copy;
    exports.create = create;
    exports.cross = cross;
    exports.dist = void 0;
    exports.distance = distance;
    exports.div = void 0;
    exports.divide = divide;
    exports.dot = dot;
    exports.equals = equals;
    exports.exactEquals = exactEquals;
    exports.floor = floor;
    exports.forEach = void 0;
    exports.fromValues = fromValues;
    exports.inverse = inverse;
    exports.len = void 0;
    exports.length = length;
    exports.lerp = lerp2;
    exports.max = max;
    exports.min = min;
    exports.mul = void 0;
    exports.multiply = multiply;
    exports.negate = negate;
    exports.normalize = normalize;
    exports.random = random;
    exports.rotate = rotate;
    exports.round = round;
    exports.scale = scale;
    exports.scaleAndAdd = scaleAndAdd;
    exports.set = set;
    exports.signedAngle = signedAngle;
    exports.sqrLen = exports.sqrDist = void 0;
    exports.squaredDistance = squaredDistance;
    exports.squaredLength = squaredLength;
    exports.str = str;
    exports.sub = void 0;
    exports.subtract = subtract;
    exports.transformMat2 = transformMat2;
    exports.transformMat2d = transformMat2d;
    exports.transformMat3 = transformMat3;
    exports.transformMat4 = transformMat4;
    exports.zero = zero;
    var glMatrix = _interopRequireWildcard(require_common());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o = t2 ? n : r) {
          if (o.has(e2)) return o.get(e2);
          o.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out2 = new glMatrix.ARRAY_TYPE(2);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out2[0] = 0;
        out2[1] = 0;
      }
      return out2;
    }
    function clone(a) {
      var out2 = new glMatrix.ARRAY_TYPE(2);
      out2[0] = a[0];
      out2[1] = a[1];
      return out2;
    }
    function fromValues(x, y) {
      var out2 = new glMatrix.ARRAY_TYPE(2);
      out2[0] = x;
      out2[1] = y;
      return out2;
    }
    function copy(out2, a) {
      out2[0] = a[0];
      out2[1] = a[1];
      return out2;
    }
    function set(out2, x, y) {
      out2[0] = x;
      out2[1] = y;
      return out2;
    }
    function add(out2, a, b2) {
      out2[0] = a[0] + b2[0];
      out2[1] = a[1] + b2[1];
      return out2;
    }
    function subtract(out2, a, b2) {
      out2[0] = a[0] - b2[0];
      out2[1] = a[1] - b2[1];
      return out2;
    }
    function multiply(out2, a, b2) {
      out2[0] = a[0] * b2[0];
      out2[1] = a[1] * b2[1];
      return out2;
    }
    function divide(out2, a, b2) {
      out2[0] = a[0] / b2[0];
      out2[1] = a[1] / b2[1];
      return out2;
    }
    function ceil(out2, a) {
      out2[0] = Math.ceil(a[0]);
      out2[1] = Math.ceil(a[1]);
      return out2;
    }
    function floor(out2, a) {
      out2[0] = Math.floor(a[0]);
      out2[1] = Math.floor(a[1]);
      return out2;
    }
    function min(out2, a, b2) {
      out2[0] = Math.min(a[0], b2[0]);
      out2[1] = Math.min(a[1], b2[1]);
      return out2;
    }
    function max(out2, a, b2) {
      out2[0] = Math.max(a[0], b2[0]);
      out2[1] = Math.max(a[1], b2[1]);
      return out2;
    }
    function round(out2, a) {
      out2[0] = glMatrix.round(a[0]);
      out2[1] = glMatrix.round(a[1]);
      return out2;
    }
    function scale(out2, a, b2) {
      out2[0] = a[0] * b2;
      out2[1] = a[1] * b2;
      return out2;
    }
    function scaleAndAdd(out2, a, b2, scale2) {
      out2[0] = a[0] + b2[0] * scale2;
      out2[1] = a[1] + b2[1] * scale2;
      return out2;
    }
    function distance(a, b2) {
      var x = b2[0] - a[0], y = b2[1] - a[1];
      return Math.sqrt(x * x + y * y);
    }
    function squaredDistance(a, b2) {
      var x = b2[0] - a[0], y = b2[1] - a[1];
      return x * x + y * y;
    }
    function length(a) {
      var x = a[0], y = a[1];
      return Math.sqrt(x * x + y * y);
    }
    function squaredLength(a) {
      var x = a[0], y = a[1];
      return x * x + y * y;
    }
    function negate(out2, a) {
      out2[0] = -a[0];
      out2[1] = -a[1];
      return out2;
    }
    function inverse(out2, a) {
      out2[0] = 1 / a[0];
      out2[1] = 1 / a[1];
      return out2;
    }
    function normalize(out2, a) {
      var x = a[0], y = a[1];
      var len2 = x * x + y * y;
      if (len2 > 0) {
        len2 = 1 / Math.sqrt(len2);
      }
      out2[0] = a[0] * len2;
      out2[1] = a[1] * len2;
      return out2;
    }
    function dot(a, b2) {
      return a[0] * b2[0] + a[1] * b2[1];
    }
    function cross(out2, a, b2) {
      var z = a[0] * b2[1] - a[1] * b2[0];
      out2[0] = out2[1] = 0;
      out2[2] = z;
      return out2;
    }
    function lerp2(out2, a, b2, t) {
      var ax = a[0], ay = a[1];
      out2[0] = ax + t * (b2[0] - ax);
      out2[1] = ay + t * (b2[1] - ay);
      return out2;
    }
    function random(out2, scale2) {
      scale2 = scale2 === void 0 ? 1 : scale2;
      var r = glMatrix.RANDOM() * 2 * Math.PI;
      out2[0] = Math.cos(r) * scale2;
      out2[1] = Math.sin(r) * scale2;
      return out2;
    }
    function transformMat2(out2, a, m) {
      var x = a[0], y = a[1];
      out2[0] = m[0] * x + m[2] * y;
      out2[1] = m[1] * x + m[3] * y;
      return out2;
    }
    function transformMat2d(out2, a, m) {
      var x = a[0], y = a[1];
      out2[0] = m[0] * x + m[2] * y + m[4];
      out2[1] = m[1] * x + m[3] * y + m[5];
      return out2;
    }
    function transformMat3(out2, a, m) {
      var x = a[0], y = a[1];
      out2[0] = m[0] * x + m[3] * y + m[6];
      out2[1] = m[1] * x + m[4] * y + m[7];
      return out2;
    }
    function transformMat4(out2, a, m) {
      var x = a[0];
      var y = a[1];
      out2[0] = m[0] * x + m[4] * y + m[12];
      out2[1] = m[1] * x + m[5] * y + m[13];
      return out2;
    }
    function rotate(out2, a, b2, rad) {
      var p0 = a[0] - b2[0], p1 = a[1] - b2[1], sinC = Math.sin(rad), cosC = Math.cos(rad);
      out2[0] = p0 * cosC - p1 * sinC + b2[0];
      out2[1] = p0 * sinC + p1 * cosC + b2[1];
      return out2;
    }
    function angle(a, b2) {
      var ax = a[0], ay = a[1], bx = b2[0], by = b2[1];
      return Math.abs(Math.atan2(ay * bx - ax * by, ax * bx + ay * by));
    }
    function signedAngle(a, b2) {
      var ax = a[0], ay = a[1], bx = b2[0], by = b2[1];
      return Math.atan2(ax * by - ay * bx, ax * bx + ay * by);
    }
    function zero(out2) {
      out2[0] = 0;
      out2[1] = 0;
      return out2;
    }
    function str(a) {
      return "vec2(" + a[0] + ", " + a[1] + ")";
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1];
      var b0 = b2[0], b1 = b2[1];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1));
    }
    var len = exports.len = length;
    var sub = exports.sub = subtract;
    var mul = exports.mul = multiply;
    var div = exports.div = divide;
    var dist = exports.dist = distance;
    var sqrDist = exports.sqrDist = squaredDistance;
    var sqrLen = exports.sqrLen = squaredLength;
    var forEach = exports.forEach = (function() {
      var vec = create();
      return function(a, stride, offset, count, fn, arg) {
        var i, l;
        if (!stride) {
          stride = 2;
        }
        if (!offset) {
          offset = 0;
        }
        if (count) {
          l = Math.min(count * stride + offset, a.length);
        } else {
          l = a.length;
        }
        for (i = offset; i < l; i += stride) {
          vec[0] = a[i];
          vec[1] = a[i + 1];
          fn(vec, vec, arg);
          a[i] = vec[0];
          a[i + 1] = vec[1];
        }
        return a;
      };
    })();
  }
});

// node_modules/gl-matrix/cjs/index.js
var require_cjs = __commonJS({
  "node_modules/gl-matrix/cjs/index.js"(exports) {
    "use strict";
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.vec4 = exports.vec3 = exports.vec2 = exports.quat2 = exports.quat = exports.mat4 = exports.mat3 = exports.mat2d = exports.mat2 = exports.glMatrix = void 0;
    var glMatrix = _interopRequireWildcard(require_common());
    exports.glMatrix = glMatrix;
    var mat2 = _interopRequireWildcard(require_mat2());
    exports.mat2 = mat2;
    var mat2d = _interopRequireWildcard(require_mat2d());
    exports.mat2d = mat2d;
    var mat3 = _interopRequireWildcard(require_mat3());
    exports.mat3 = mat3;
    var mat44 = _interopRequireWildcard(require_mat4());
    exports.mat4 = mat44;
    var quat2 = _interopRequireWildcard(require_quat());
    exports.quat = quat2;
    var quat22 = _interopRequireWildcard(require_quat2());
    exports.quat2 = quat22;
    var vec2 = _interopRequireWildcard(require_vec2());
    exports.vec2 = vec2;
    var vec33 = _interopRequireWildcard(require_vec3());
    exports.vec3 = vec33;
    var vec4 = _interopRequireWildcard(require_vec4());
    exports.vec4 = vec4;
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o = t2 ? n : r) {
          if (o.has(e2)) return o.get(e2);
          o.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
  }
});

// extract-start-cue.ts
import fs from "node:fs";

// ../vendor/noclip/src/util.ts
function assert(b2, message = "") {
  if (!b2) {
    console.error(new Error().stack);
    throw new Error(`Assert fail: ${message}`);
  }
}
function assertExists(v, name = "") {
  if (v !== void 0 && v !== null)
    return v;
  else
    throw new Error(`Missing object ${name}`);
}
function readString(buffer, offs, length = -1, nulTerminated = true, encoding = null) {
  const buf = buffer.createTypedArray(Uint8Array, offs);
  if (length < 0)
    length = buf.byteLength;
  let byteLength = 0;
  while (true) {
    if (byteLength >= length)
      break;
    if (nulTerminated && buf[byteLength] === 0)
      break;
    byteLength++;
  }
  if (byteLength === 0)
    return "";
  if (encoding !== null) {
    return decodeString(buffer, offs, byteLength, encoding);
  } else {
    return copyBufferToString(buffer, offs, byteLength);
  }
}
function copyBufferToString(buffer, offs, byteLength) {
  const buf = buffer.createTypedArray(Uint8Array, offs);
  let S = "";
  for (let i = 0; i < byteLength; i++)
    S += String.fromCharCode(buf[i]);
  return S;
}
function decodeString(buffer, offs = void 0, byteLength = void 0, encoding = "utf8") {
  return new TextDecoder(encoding).decode(buffer.copyToBuffer(offs, byteLength));
}
function align(n, multiple) {
  const mask = multiple - 1;
  return n + mask & ~mask;
}
function leftPad(S, spaces, ch = "0") {
  return S.padStart(spaces, ch);
}
function hexzero(n, spaces) {
  let S = (n >>> 0).toString(16);
  return leftPad(S, spaces);
}
function fallbackUndefined(v, fallback) {
  return v !== null && v !== void 0 ? v : fallback;
}

// ../vendor/noclip/src/endian.ts
var test = new Uint16Array([65279]);
var testView = new DataView(test.buffer);
var systemEndianness = testView.getUint8(0) === 255 ? 0 /* LITTLE_ENDIAN */ : 1 /* BIG_ENDIAN */;
function getSystemEndianness() {
  return systemEndianness;
}

// ../vendor/noclip/src/ArrayBufferSlice.ts
function isAligned(n, m) {
  return (n & m - 1) === 0;
}
var ArrayBufferSlice = class _ArrayBufferSlice {
  constructor(arrayBuffer, byteOffset = 0, byteLength = arrayBuffer.byteLength - byteOffset) {
    this.arrayBuffer = arrayBuffer;
    this.byteOffset = byteOffset;
    this.byteLength = byteLength;
    assert(byteOffset >= 0 && byteLength >= 0 && byteOffset + byteLength <= this.arrayBuffer.byteLength);
  }
  arrayBuffer;
  byteOffset;
  byteLength;
  static fromView(view) {
    return new _ArrayBufferSlice(view.buffer, view.byteOffset, view.byteLength);
  }
  /**
   * Detach this ArrayBufferSlice from its underlying contents, in the hope that the underlying
   * ArrayBuffer storage can be GC'd. Note that this will break any type-safety that the ArrayBufferSlice
   * has. It is a quick fix for where it might be difficult to break reference cycles elswhere.
   * Use with caution!
   */
  destroy() {
    this.arrayBuffer = null;
  }
  /**
   * Return a sub-section of the buffer starting at byte offset {@param begin} and ending at byte
   * offset {@param end}. If no value is provided for end, or it is {@constant 0}, then the end is
   * the same as this {@see ArrayBufferSlice}.
   *
   * If you want a sub-section from a begin and *length* pair, see {@see subarray}.
   *
   * Note that by default, this sub-section is not a copy like {@see ArrayBuffer.prototype.slice},
   * it is a new {@see ArrayBufferSlice} object with the same underlying {@see ArrayBuffer}. However,
   * {@param copyData} can be passed in which will force a copy of the underlying {@see ArrayBuffer}.
   * This can be useful if there are plans to modify the underlying data, or if one wishes to save
   * off a small section of a larger buffer, letting the larger buffer get garbage collected.
   */
  slice(begin, end = 0, copyData = false) {
    const absBegin = this.byteOffset + begin;
    const absEnd = this.byteOffset + (end !== 0 ? end : this.byteLength);
    const byteLength = absEnd - absBegin;
    assert(byteLength >= 0 && byteLength <= this.byteLength);
    if (copyData)
      return new _ArrayBufferSlice(this.arrayBuffer.slice(absBegin, absEnd));
    else
      return new _ArrayBufferSlice(this.arrayBuffer, absBegin, byteLength);
  }
  /**
   * Return a sub-section of the buffer starting at byte offset {@param begin} and ending at byte
   * offset {@param end}. If no value is provided for end, or it is {@constant 0}, then the end is
   * the same as this {@see ArrayBufferSlice}.
   *
   * If you want a sub-section from a begin and *end* byte offset pair, see {@see slice}.
   *
   * Note that by default, this sub-section is not a copy like {@see ArrayBuffer.prototype.slice},
   * it is a new {@see ArrayBufferSlice} object with the same underlying {@see ArrayBuffer}. However,
   * {@param copyData} can be passed in which will force a copy of the underlying {@see ArrayBuffer}.
   * This can be useful if there are plans to modify the underlying data, or if one wishes to save
   * off a small section of a larger buffer, letting the larger buffer get garbage collected.
   */
  subarray(begin, byteLength, copyData = false) {
    const absBegin = this.byteOffset + begin;
    if (byteLength === void 0)
      byteLength = this.byteLength - begin;
    assert(byteLength >= 0 && byteLength <= this.byteLength);
    if (copyData)
      return new _ArrayBufferSlice(this.arrayBuffer.slice(absBegin, absBegin + byteLength));
    else
      return new _ArrayBufferSlice(this.arrayBuffer, absBegin, byteLength);
  }
  /**
   * Return a copy of the sub-section of the array starting at byte offset {@param begin} and with
   * length {@param byteLength}. If no value is provided for {@param begin}, then the sub-section
   * will start where this {@see ArrayBufferSlice} does. If no value is provided for
   * {@param byteLength}, then this sub-section will end where this {@see ArrayBufferSlice} does.
   *
   * Note that this will make a copy of the underlying ArrayBuffer. This should be used sparingly.
   *
   * A good use case for this is if you wish to save off a smaller portion of a larger buffer while
   * letting the larger buffer be garbage collected.
   */
  copyToBuffer(begin = 0, byteLength) {
    const absBegin = this.byteOffset + begin;
    if (byteLength === void 0)
      byteLength = this.byteLength - begin;
    return this.arrayBuffer.slice(absBegin, absBegin + byteLength);
  }
  createDataView(offs = 0, length) {
    if (offs === 0 && length === void 0) {
      return new DataView(this.arrayBuffer, this.byteOffset, this.byteLength);
    } else {
      return this.subarray(offs, length).createDataView();
    }
  }
  bswap16() {
    assert(this.byteLength % 2 === 0);
    const a = this.createTypedArray(Uint8Array);
    const o = new Uint8Array(this.byteLength);
    for (let i = 0; i < a.byteLength; i += 2) {
      o[i + 0] = a[i + 1];
      o[i + 1] = a[i + 0];
    }
    return new _ArrayBufferSlice(o.buffer);
  }
  bswap32() {
    assert(this.byteLength % 4 === 0);
    const a = this.createTypedArray(Uint8Array);
    const o = new Uint8Array(a.byteLength);
    for (let i = 0; i < a.byteLength; i += 4) {
      o[i + 0] = a[i + 3];
      o[i + 1] = a[i + 2];
      o[i + 2] = a[i + 1];
      o[i + 3] = a[i + 0];
    }
    return new _ArrayBufferSlice(o.buffer);
  }
  bswap(componentSize) {
    if (componentSize === 2) {
      return this.bswap16();
    } else if (componentSize === 4) {
      return this.bswap32();
    } else {
      throw new Error("Invalid componentSize");
    }
  }
  convertFromEndianness(endianness, componentSize) {
    if (componentSize !== 1 && endianness !== getSystemEndianness())
      return this.bswap(componentSize);
    else
      return this;
  }
  createTypedArray(clazz, offs = 0, count, endianness = 0 /* LITTLE_ENDIAN */) {
    const begin = this.byteOffset + offs;
    let byteLength;
    if (count !== void 0) {
      byteLength = clazz.BYTES_PER_ELEMENT * count;
    } else {
      byteLength = this.byteLength - offs;
      count = byteLength / clazz.BYTES_PER_ELEMENT;
      assert((count | 0) === count);
    }
    const componentSize = clazz.BYTES_PER_ELEMENT;
    const needsEndianSwap = componentSize > 1 && endianness !== getSystemEndianness();
    if (needsEndianSwap) {
      const componentSize_ = componentSize;
      const copy = this.subarray(offs, byteLength).bswap(componentSize_);
      return copy.createTypedArray(clazz);
    } else if (isAligned(begin, componentSize)) {
      return new clazz(this.arrayBuffer, begin, count);
    } else {
      return new clazz(this.copyToBuffer(offs, byteLength), 0);
    }
  }
};

// ../vendor/noclip/src/SYSDOLPHIN/SYSDOLPHIN.ts
var import_gl_matrix3 = __toESM(require_cjs(), 1);

// ../vendor/noclip/src/HashMap.ts
function nullHashFunc(k) {
  return 0;
}
var HashBucket = class {
  keys = [];
  values = [];
};
var HashMap = class {
  constructor(keyEqualFunc, keyHashFunc) {
    this.keyEqualFunc = keyEqualFunc;
    this.keyHashFunc = keyHashFunc;
  }
  keyEqualFunc;
  keyHashFunc;
  buckets = /* @__PURE__ */ new Map();
  findBucketIndex(bucket, k) {
    for (let i = 0; i < bucket.keys.length; i++)
      if (this.keyEqualFunc(k, bucket.keys[i]))
        return i;
    return -1;
  }
  get(k) {
    const bw = this.keyHashFunc(k);
    const bucket = this.buckets.get(bw);
    if (bucket === void 0) return null;
    const bi = this.findBucketIndex(bucket, k);
    if (bi < 0) return null;
    return bucket.values[bi];
  }
  add(k, v) {
    const bw = this.keyHashFunc(k);
    if (this.buckets.get(bw) === void 0) this.buckets.set(bw, new HashBucket());
    const bucket = this.buckets.get(bw);
    bucket.keys.push(k);
    bucket.values.push(v);
  }
  delete(k) {
    const bw = this.keyHashFunc(k);
    const bucket = this.buckets.get(bw);
    if (bucket === void 0) return;
    const bi = this.findBucketIndex(bucket, k);
    if (bi === -1) return;
    bucket.keys.splice(bi, 1);
    bucket.values.splice(bi, 1);
    if (bucket.keys.length === 0)
      this.buckets.delete(bw);
  }
  clear() {
    this.buckets.clear();
  }
  size() {
    let acc = 0;
    for (const bucket of this.buckets.values())
      acc += bucket.values.length;
    return acc;
  }
  *values() {
    for (const bucket of this.buckets.values())
      for (let j = bucket.values.length - 1; j >= 0; j--)
        yield bucket.values[j];
  }
  *items() {
    for (const bucket of this.buckets.values())
      for (let j = bucket.keys.length - 1; j >= 0; j--)
        yield [bucket.keys[j], bucket.values[j]];
  }
};

// ../vendor/noclip/src/gfx/platform/GfxPlatformFormat.ts
function getFormatCompFlagsComponentCount(n) {
  return n;
}
function makeFormat(type, comp, flags) {
  return type << 16 | comp << 8 | flags;
}
var GfxFormat = ((GfxFormat2) => {
  GfxFormat2[GfxFormat2["F16_R"] = makeFormat(7 /* F16 */, 1 /* R */, 0 /* None */)] = "F16_R";
  GfxFormat2[GfxFormat2["F16_RG"] = makeFormat(7 /* F16 */, 2 /* RG */, 0 /* None */)] = "F16_RG";
  GfxFormat2[GfxFormat2["F16_RGB"] = makeFormat(7 /* F16 */, 3 /* RGB */, 0 /* None */)] = "F16_RGB";
  GfxFormat2[GfxFormat2["F16_RGBA"] = makeFormat(7 /* F16 */, 4 /* RGBA */, 0 /* None */)] = "F16_RGBA";
  GfxFormat2[GfxFormat2["F32_R"] = makeFormat(8 /* F32 */, 1 /* R */, 0 /* None */)] = "F32_R";
  GfxFormat2[GfxFormat2["F32_RG"] = makeFormat(8 /* F32 */, 2 /* RG */, 0 /* None */)] = "F32_RG";
  GfxFormat2[GfxFormat2["F32_RGB"] = makeFormat(8 /* F32 */, 3 /* RGB */, 0 /* None */)] = "F32_RGB";
  GfxFormat2[GfxFormat2["F32_RGBA"] = makeFormat(8 /* F32 */, 4 /* RGBA */, 0 /* None */)] = "F32_RGBA";
  GfxFormat2[GfxFormat2["U8_R"] = makeFormat(1 /* U8 */, 1 /* R */, 0 /* None */)] = "U8_R";
  GfxFormat2[GfxFormat2["U8_R_NORM"] = makeFormat(1 /* U8 */, 1 /* R */, 1 /* Normalized */)] = "U8_R_NORM";
  GfxFormat2[GfxFormat2["U8_RG"] = makeFormat(1 /* U8 */, 2 /* RG */, 0 /* None */)] = "U8_RG";
  GfxFormat2[GfxFormat2["U8_RG_NORM"] = makeFormat(1 /* U8 */, 2 /* RG */, 1 /* Normalized */)] = "U8_RG_NORM";
  GfxFormat2[GfxFormat2["U8_RGB"] = makeFormat(1 /* U8 */, 3 /* RGB */, 0 /* None */)] = "U8_RGB";
  GfxFormat2[GfxFormat2["U8_RGBA"] = makeFormat(1 /* U8 */, 4 /* RGBA */, 0 /* None */)] = "U8_RGBA";
  GfxFormat2[GfxFormat2["U8_RGBA_NORM"] = makeFormat(1 /* U8 */, 4 /* RGBA */, 1 /* Normalized */)] = "U8_RGBA_NORM";
  GfxFormat2[GfxFormat2["U8_RGBA_SRGB"] = makeFormat(1 /* U8 */, 4 /* RGBA */, 3)] = "U8_RGBA_SRGB";
  GfxFormat2[GfxFormat2["U16_R"] = makeFormat(2 /* U16 */, 1 /* R */, 0 /* None */)] = "U16_R";
  GfxFormat2[GfxFormat2["U16_R_NORM"] = makeFormat(2 /* U16 */, 1 /* R */, 1 /* Normalized */)] = "U16_R_NORM";
  GfxFormat2[GfxFormat2["U16_RG"] = makeFormat(2 /* U16 */, 2 /* RG */, 0 /* None */)] = "U16_RG";
  GfxFormat2[GfxFormat2["U16_RG_NORM"] = makeFormat(2 /* U16 */, 2 /* RG */, 1 /* Normalized */)] = "U16_RG_NORM";
  GfxFormat2[GfxFormat2["U16_RGB"] = makeFormat(2 /* U16 */, 3 /* RGB */, 0 /* None */)] = "U16_RGB";
  GfxFormat2[GfxFormat2["U16_RGBA"] = makeFormat(2 /* U16 */, 4 /* RGBA */, 0 /* None */)] = "U16_RGBA";
  GfxFormat2[GfxFormat2["U16_RGBA_NORM"] = makeFormat(2 /* U16 */, 4 /* RGBA */, 1 /* Normalized */)] = "U16_RGBA_NORM";
  GfxFormat2[GfxFormat2["U32_R"] = makeFormat(3 /* U32 */, 1 /* R */, 0 /* None */)] = "U32_R";
  GfxFormat2[GfxFormat2["U32_RG"] = makeFormat(3 /* U32 */, 2 /* RG */, 0 /* None */)] = "U32_RG";
  GfxFormat2[GfxFormat2["S8_R"] = makeFormat(4 /* S8 */, 1 /* R */, 0 /* None */)] = "S8_R";
  GfxFormat2[GfxFormat2["S8_RG"] = makeFormat(4 /* S8 */, 2 /* RG */, 0 /* None */)] = "S8_RG";
  GfxFormat2[GfxFormat2["S8_RGBA"] = makeFormat(4 /* S8 */, 4 /* RGBA */, 0 /* None */)] = "S8_RGBA";
  GfxFormat2[GfxFormat2["S8_R_NORM"] = makeFormat(4 /* S8 */, 1 /* R */, 1 /* Normalized */)] = "S8_R_NORM";
  GfxFormat2[GfxFormat2["S8_RG_NORM"] = makeFormat(4 /* S8 */, 2 /* RG */, 1 /* Normalized */)] = "S8_RG_NORM";
  GfxFormat2[GfxFormat2["S8_RGB_NORM"] = makeFormat(4 /* S8 */, 3 /* RGB */, 1 /* Normalized */)] = "S8_RGB_NORM";
  GfxFormat2[GfxFormat2["S8_RGBA_NORM"] = makeFormat(4 /* S8 */, 4 /* RGBA */, 1 /* Normalized */)] = "S8_RGBA_NORM";
  GfxFormat2[GfxFormat2["S16_R"] = makeFormat(5 /* S16 */, 1 /* R */, 0 /* None */)] = "S16_R";
  GfxFormat2[GfxFormat2["S16_RG"] = makeFormat(5 /* S16 */, 2 /* RG */, 0 /* None */)] = "S16_RG";
  GfxFormat2[GfxFormat2["S16_R_NORM"] = makeFormat(5 /* S16 */, 1 /* R */, 1 /* Normalized */)] = "S16_R_NORM";
  GfxFormat2[GfxFormat2["S16_RG_NORM"] = makeFormat(5 /* S16 */, 2 /* RG */, 1 /* Normalized */)] = "S16_RG_NORM";
  GfxFormat2[GfxFormat2["S16_RGB_NORM"] = makeFormat(5 /* S16 */, 3 /* RGB */, 1 /* Normalized */)] = "S16_RGB_NORM";
  GfxFormat2[GfxFormat2["S16_RGBA"] = makeFormat(5 /* S16 */, 4 /* RGBA */, 0 /* None */)] = "S16_RGBA";
  GfxFormat2[GfxFormat2["S16_RGBA_NORM"] = makeFormat(5 /* S16 */, 4 /* RGBA */, 1 /* Normalized */)] = "S16_RGBA_NORM";
  GfxFormat2[GfxFormat2["S32_R"] = makeFormat(6 /* S32 */, 1 /* R */, 0 /* None */)] = "S32_R";
  GfxFormat2[GfxFormat2["U16_RGBA_5551"] = makeFormat(97 /* U16_PACKED_5551 */, 4 /* RGBA */, 1 /* Normalized */)] = "U16_RGBA_5551";
  GfxFormat2[GfxFormat2["U16_RGB_565"] = makeFormat(98 /* U16_PACKED_565 */, 3 /* RGB */, 1 /* Normalized */)] = "U16_RGB_565";
  GfxFormat2[GfxFormat2["BC1"] = makeFormat(65 /* BC1 */, 4 /* RGBA */, 1 /* Normalized */)] = "BC1";
  GfxFormat2[GfxFormat2["BC1_SRGB"] = makeFormat(65 /* BC1 */, 4 /* RGBA */, 3)] = "BC1_SRGB";
  GfxFormat2[GfxFormat2["BC2"] = makeFormat(66 /* BC2 */, 4 /* RGBA */, 1 /* Normalized */)] = "BC2";
  GfxFormat2[GfxFormat2["BC2_SRGB"] = makeFormat(66 /* BC2 */, 4 /* RGBA */, 3)] = "BC2_SRGB";
  GfxFormat2[GfxFormat2["BC3"] = makeFormat(67 /* BC3 */, 4 /* RGBA */, 1 /* Normalized */)] = "BC3";
  GfxFormat2[GfxFormat2["BC3_SRGB"] = makeFormat(67 /* BC3 */, 4 /* RGBA */, 3)] = "BC3_SRGB";
  GfxFormat2[GfxFormat2["BC4_UNORM"] = makeFormat(68 /* BC4_UNORM */, 1 /* R */, 1 /* Normalized */)] = "BC4_UNORM";
  GfxFormat2[GfxFormat2["BC4_SNORM"] = makeFormat(69 /* BC4_SNORM */, 1 /* R */, 1 /* Normalized */)] = "BC4_SNORM";
  GfxFormat2[GfxFormat2["BC5_UNORM"] = makeFormat(70 /* BC5_UNORM */, 2 /* RG */, 1 /* Normalized */)] = "BC5_UNORM";
  GfxFormat2[GfxFormat2["BC5_SNORM"] = makeFormat(71 /* BC5_SNORM */, 2 /* RG */, 1 /* Normalized */)] = "BC5_SNORM";
  GfxFormat2[GfxFormat2["BC6H_UNORM"] = makeFormat(72 /* BC6H_UNORM */, 3 /* RGB */, 1 /* Normalized */)] = "BC6H_UNORM";
  GfxFormat2[GfxFormat2["BC6H_SNORM"] = makeFormat(73 /* BC6H_SNORM */, 3 /* RGB */, 1 /* Normalized */)] = "BC6H_SNORM";
  GfxFormat2[GfxFormat2["BC7"] = makeFormat(74 /* BC7 */, 4 /* RGBA */, 1 /* Normalized */)] = "BC7";
  GfxFormat2[GfxFormat2["BC7_SRGB"] = makeFormat(74 /* BC7 */, 4 /* RGBA */, 3)] = "BC7_SRGB";
  GfxFormat2[GfxFormat2["D24"] = makeFormat(129 /* D24 */, 1 /* R */, 4 /* Depth */)] = "D24";
  GfxFormat2[GfxFormat2["D24_S8"] = makeFormat(131 /* D24S8 */, 2 /* RG */, 12)] = "D24_S8";
  GfxFormat2[GfxFormat2["D32F"] = makeFormat(130 /* D32F */, 1 /* R */, 4 /* Depth */)] = "D32F";
  GfxFormat2[GfxFormat2["D32F_S8"] = makeFormat(132 /* D32FS8 */, 2 /* RG */, 12)] = "D32F_S8";
  GfxFormat2[GfxFormat2["U8_RGB_RT"] = makeFormat(1 /* U8 */, 3 /* RGB */, 17)] = "U8_RGB_RT";
  GfxFormat2[GfxFormat2["U8_RGBA_RT"] = makeFormat(1 /* U8 */, 4 /* RGBA */, 17)] = "U8_RGBA_RT";
  GfxFormat2[GfxFormat2["U8_RGBA_RT_SRGB"] = makeFormat(1 /* U8 */, 4 /* RGBA */, 19)] = "U8_RGBA_RT_SRGB";
  return GfxFormat2;
})(GfxFormat || {});
function getFormatCompFlags(fmt) {
  return fmt >>> 8 & 255;
}
function getFormatTypeFlags(fmt) {
  return fmt >>> 16 & 255;
}
function getFormatFlags(fmt) {
  return fmt & 255;
}
function getFormatTypeFlagsByteSize(typeFlags) {
  switch (typeFlags) {
    case 8 /* F32 */:
    case 3 /* U32 */:
    case 6 /* S32 */:
      return 4;
    case 2 /* U16 */:
    case 5 /* S16 */:
    case 7 /* F16 */:
      return 2;
    case 1 /* U8 */:
    case 4 /* S8 */:
      return 1;
    default:
      throw new Error("whoops");
  }
}
function getFormatCompByteSize(fmt) {
  return getFormatTypeFlagsByteSize(getFormatTypeFlags(fmt));
}
function getFormatComponentCount(fmt) {
  return getFormatCompFlagsComponentCount(getFormatCompFlags(fmt));
}

// ../vendor/noclip/src/gfx/helpers/ReversedDepthHelpers.ts
var import_gl_matrix = __toESM(require_cjs(), 1);
var IsDepthReversed = true;
var reverseDepthMatrix = import_gl_matrix.mat4.fromValues(
  1,
  0,
  0,
  0,
  0,
  1,
  0,
  0,
  0,
  0,
  -1,
  0,
  0,
  0,
  0,
  1
);
function reverseDepthForCompareMode(compareMode, isDepthReversed = IsDepthReversed) {
  if (isDepthReversed) {
    switch (compareMode) {
      case 1 /* Less */:
        return 4 /* Greater */;
      case 3 /* LessEqual */:
        return 6 /* GreaterEqual */;
      case 6 /* GreaterEqual */:
        return 3 /* LessEqual */;
      case 4 /* Greater */:
        return 1 /* Less */;
      default:
        return compareMode;
    }
  } else {
    return compareMode;
  }
}

// ../vendor/noclip/src/gfx/platform/GfxPlatformUtil.ts
function fallbackUndefined2(v, fallback) {
  return v !== null && v !== void 0 ? v : fallback;
}

// ../vendor/noclip/src/gfx/helpers/GfxMegaStateDescriptorHelpers.ts
function copyChannelBlendState(dst, src) {
  dst.blendDstFactor = src.blendDstFactor;
  dst.blendSrcFactor = src.blendSrcFactor;
  dst.blendMode = src.blendMode;
}
function copyAttachmentState(dst, src) {
  if (dst === void 0) {
    dst = {
      rgbBlendState: {},
      alphaBlendState: {},
      channelWriteMask: 0
    };
  }
  copyChannelBlendState(dst.rgbBlendState, src.rgbBlendState);
  copyChannelBlendState(dst.alphaBlendState, src.alphaBlendState);
  dst.channelWriteMask = src.channelWriteMask;
  return dst;
}
function copyAttachmentsState(dst, src) {
  if (dst.length !== src.length)
    dst.length = src.length;
  for (let i = 0; i < src.length; i++)
    dst[i] = copyAttachmentState(dst[i], src[i]);
}
function setMegaStateFlags(dst, src) {
  if (src.attachmentsState !== void 0)
    copyAttachmentsState(dst.attachmentsState, src.attachmentsState);
  dst.depthCompare = fallbackUndefined2(src.depthCompare, dst.depthCompare);
  dst.depthWrite = fallbackUndefined2(src.depthWrite, dst.depthWrite);
  dst.stencilCompare = fallbackUndefined2(src.stencilCompare, dst.stencilCompare);
  dst.stencilWrite = fallbackUndefined2(src.stencilWrite, dst.stencilWrite);
  dst.stencilPassOp = fallbackUndefined2(src.stencilPassOp, dst.stencilPassOp);
  dst.cullMode = fallbackUndefined2(src.cullMode, dst.cullMode);
  dst.frontFace = fallbackUndefined2(src.frontFace, dst.frontFace);
  dst.polygonOffset = fallbackUndefined2(src.polygonOffset, dst.polygonOffset);
  dst.wireframe = fallbackUndefined2(src.wireframe, dst.wireframe);
}
function copyMegaState(src) {
  const dst = { ...src, attachmentsState: [] };
  copyAttachmentsState(dst.attachmentsState, src.attachmentsState);
  return dst;
}
function makeMegaState(other = null, src = defaultMegaState) {
  const dst = copyMegaState(src);
  if (other !== null)
    setMegaStateFlags(dst, other);
  return dst;
}
var defaultBlendState = {
  blendMode: 0 /* Add */,
  blendSrcFactor: 1 /* One */,
  blendDstFactor: 0 /* Zero */
};
var defaultMegaState = {
  attachmentsState: [{
    channelWriteMask: 7 /* RGB */,
    rgbBlendState: defaultBlendState,
    alphaBlendState: defaultBlendState
  }],
  depthCompare: reverseDepthForCompareMode(3 /* LessEqual */),
  depthWrite: true,
  stencilCompare: 7 /* Always */,
  stencilWrite: false,
  stencilPassOp: 0 /* Keep */,
  cullMode: 0 /* None */,
  frontFace: 0 /* CCW */,
  polygonOffset: false,
  wireframe: false
};
var fullscreenMegaState = makeMegaState({ depthCompare: 7 /* Always */, depthWrite: false }, defaultMegaState);

// ../vendor/noclip/src/gfx/platform/GfxPlatformObjUtil.ts
function arrayCopy(a, copyFunc) {
  const b2 = Array(a.length);
  for (let i = 0; i < a.length; i++)
    b2[i] = copyFunc(a[i]);
  return b2;
}
function arrayEqual(a, b2, e) {
  if (a.length !== b2.length)
    return false;
  for (let i = 0; i < a.length; i++)
    if (!e(a[i], b2[i]))
      return false;
  return true;
}

// ../vendor/noclip/src/gx/gx_displaylist.ts
function getAttrInputForAttr(attrib) {
  if (attrib === 9 /* POS */)
    return 2 /* POS */;
  else if (attrib === 10 /* NRM */)
    return 3 /* NRM */;
  else if (attrib === 11 /* CLR0 */)
    return 6 /* CLR0 */;
  else if (attrib === 12 /* CLR1 */)
    return 7 /* CLR1 */;
  else
    throw new Error("whoops");
}
function getAttributeComponentByteSizeRaw(compType) {
  switch (compType) {
    case 0 /* U8 */:
    case 1 /* S8 */:
    case 5 /* RGBA8 */:
      return 1;
    case 2 /* U16 */:
    case 3 /* S16 */:
      return 2;
    case 4 /* F32 */:
      return 4;
  }
}
function isVtxAttribMtxIdx(vtxAttrib) {
  return vtxAttrib === 0 /* PNMTXIDX */ || isVtxAttribTexMtxIdx(vtxAttrib);
}
function isVtxAttribTexMtxIdx(vtxAttrib) {
  switch (vtxAttrib) {
    case 1 /* TEX0MTXIDX */:
    case 2 /* TEX1MTXIDX */:
    case 3 /* TEX2MTXIDX */:
    case 4 /* TEX3MTXIDX */:
    case 5 /* TEX4MTXIDX */:
    case 6 /* TEX5MTXIDX */:
    case 7 /* TEX6MTXIDX */:
    case 8 /* TEX7MTXIDX */:
      return true;
    default:
      return false;
  }
}
function isVtxAttribColor(vtxAttrib) {
  switch (vtxAttrib) {
    case 11 /* CLR0 */:
    case 12 /* CLR1 */:
      return true;
    default:
      return false;
  }
}
function isVtxAttribTex(vtxAttrib) {
  switch (vtxAttrib) {
    case 13 /* TEX0 */:
    case 14 /* TEX1 */:
    case 15 /* TEX2 */:
    case 16 /* TEX3 */:
    case 17 /* TEX4 */:
    case 18 /* TEX5 */:
    case 19 /* TEX6 */:
    case 20 /* TEX7 */:
      return true;
    default:
      return false;
  }
}
function getAttributeComponentByteSize(vtxAttrib, vatFormat) {
  if (isVtxAttribMtxIdx(vtxAttrib))
    return 1;
  return getAttributeComponentByteSizeRaw(vatFormat.compType);
}
function getAttributeByteSizeRaw(vtxAttrib, vatFormat) {
  if (isVtxAttribMtxIdx(vtxAttrib))
    return 1;
  if (isVtxAttribColor(vtxAttrib)) {
    switch (vatFormat.compType) {
      case 0 /* RGB565 */:
        return 2;
      case 1 /* RGB8 */:
        return 3;
      case 2 /* RGBX8 */:
        return 4;
      case 3 /* RGBA4 */:
        return 2;
      case 4 /* RGBA6 */:
        return 3;
      case 5 /* RGBA8 */:
        return 4;
    }
  }
  const compSize = getAttributeComponentByteSize(vtxAttrib, vatFormat);
  const compCount = getAttributeComponentCount(vtxAttrib, vatFormat);
  return compSize * compCount;
}
function getAttributeFormatCompFlagsRaw(vtxAttrib, compCnt) {
  switch (vtxAttrib) {
    case 9 /* POS */:
      if (compCnt === 0 /* POS_XY */)
        return 2 /* RG */;
      else if (compCnt === 1 /* POS_XYZ */)
        return 3 /* RGB */;
    case 10 /* NRM */:
      return 3 /* RGB */;
    case 11 /* CLR0 */:
    case 12 /* CLR1 */:
      if (compCnt === 0 /* CLR_RGB */)
        return 3 /* RGB */;
      else if (compCnt === 1 /* CLR_RGBA */)
        return 4 /* RGBA */;
    case 13 /* TEX0 */:
    case 14 /* TEX1 */:
    case 15 /* TEX2 */:
    case 16 /* TEX3 */:
    case 17 /* TEX4 */:
    case 18 /* TEX5 */:
    case 19 /* TEX6 */:
    case 20 /* TEX7 */:
      if (compCnt === 0 /* TEX_S */)
        return 1 /* R */;
      else if (compCnt === 1 /* TEX_ST */)
        return 2 /* RG */;
    case 255 /* NULL */:
    default:
      throw new Error("whoops");
  }
}
function getAttributeFormatCompFlags(vtxAttrib, vatFormat) {
  if (isVtxAttribMtxIdx(vtxAttrib))
    return 1 /* R */;
  return getAttributeFormatCompFlagsRaw(vtxAttrib, vatFormat.compCnt);
}
function getAttributeComponentCount(vtxAttrib, vatFormat) {
  if (vtxAttrib === 10 /* NRM */ && vatFormat.compCnt === 1 /* NRM_NBT */)
    return 9;
  else
    return getFormatCompFlagsComponentCount(getAttributeFormatCompFlags(vtxAttrib, vatFormat));
}
function getComponentShiftRaw(compType, compShift) {
  switch (compType) {
    case 4 /* F32 */:
    case 5 /* RGBA8 */:
      return 0;
    case 0 /* U8 */:
    case 2 /* U16 */:
    case 1 /* S8 */:
    case 3 /* S16 */:
      return compShift;
  }
}
function getComponentShift(vtxAttrib, vatFormat) {
  if (isVtxAttribMtxIdx(vtxAttrib))
    return 0;
  if (vtxAttrib === 10 /* NRM */) {
    if (vatFormat.compType === 0 /* U8 */ || vatFormat.compType === 1 /* S8 */)
      return 6;
    else if (vatFormat.compType === 2 /* U16 */ || vatFormat.compType === 3 /* S16 */)
      return 14;
    else
      throw new Error("whoops");
  }
  return getComponentShiftRaw(vatFormat.compType, vatFormat.compShift);
}
function getComponentType(vtxAttrib, vatFormat) {
  if (isVtxAttribMtxIdx(vtxAttrib))
    return 0 /* U8 */;
  return vatFormat.compType;
}
function getIndexNumComponents(vtxAttrib, vatFormat) {
  if (vtxAttrib === 10 /* NRM */ && vatFormat.compCnt === 2 /* NRM_NBT3 */)
    return 3;
  else
    return 1;
}
function getAttrName(vtxAttrib) {
  switch (vtxAttrib) {
    case 0 /* PNMTXIDX */:
      return `PNMTXIDX`;
    case 1 /* TEX0MTXIDX */:
      return `TEX0MTXIDX`;
    case 2 /* TEX1MTXIDX */:
      return `TEX1MTXIDX`;
    case 3 /* TEX2MTXIDX */:
      return `TEX2MTXIDX`;
    case 4 /* TEX3MTXIDX */:
      return `TEX3MTXIDX`;
    case 5 /* TEX4MTXIDX */:
      return `TEX4MTXIDX`;
    case 6 /* TEX5MTXIDX */:
      return `TEX5MTXIDX`;
    case 7 /* TEX6MTXIDX */:
      return `TEX6MTXIDX`;
    case 8 /* TEX7MTXIDX */:
      return `TEX7MTXIDX`;
    case 9 /* POS */:
      return `POS`;
    case 10 /* NRM */:
      return `NRM`;
    case 11 /* CLR0 */:
      return `CLR0`;
    case 12 /* CLR1 */:
      return `CLR1`;
    case 13 /* TEX0 */:
      return `TEX0`;
    case 14 /* TEX1 */:
      return `TEX1`;
    case 15 /* TEX2 */:
      return `TEX2`;
    case 16 /* TEX3 */:
      return `TEX3`;
    case 17 /* TEX4 */:
      return `TEX4`;
    case 18 /* TEX5 */:
      return `TEX5`;
    case 19 /* TEX6 */:
      return `TEX6`;
    case 20 /* TEX7 */:
      return `TEX7`;
    default:
      throw new Error("whoops");
  }
}
function translateSourceVatLayout(vatFormat, vcd) {
  let srcVertexSize = 0;
  for (let vtxAttrib = 0; vtxAttrib < vcd.length; vtxAttrib++) {
    const vtxAttrDesc = vcd[vtxAttrib];
    const vtxAttrFmt = vatFormat[vtxAttrib];
    if (!vtxAttrDesc || vtxAttrDesc.type === 0 /* NONE */ || vtxAttrDesc.type === 4 /* ZERO */)
      continue;
    const srcIndexComponentCount = getIndexNumComponents(vtxAttrib, vtxAttrFmt);
    if (isVtxAttribMtxIdx(vtxAttrib))
      assert(vtxAttrDesc.type === 1 /* DIRECT */);
    if (vtxAttrDesc.type === 1 /* DIRECT */)
      srcVertexSize += getAttributeByteSizeRaw(vtxAttrib, vtxAttrFmt);
    else if (vtxAttrDesc.type === 2 /* INDEX8 */)
      srcVertexSize += 1 * srcIndexComponentCount;
    else if (vtxAttrDesc.type === 3 /* INDEX16 */)
      srcVertexSize += 2 * srcIndexComponentCount;
  }
  return { srcVertexSize, vatFormat, vcd };
}
function compileLoadedVertexLayout(vcd, useNBT = false) {
  const bufferIndex = 0;
  function getFormatForAttrInput(attrInput) {
    switch (attrInput) {
      case 0 /* TEX0123MTXIDX */:
      case 1 /* TEX4567MTXIDX */:
        return GfxFormat.U8_RGBA_NORM;
      case 2 /* POS */:
        return GfxFormat.F32_RGBA;
      // Also can include PNMTXIDX if the material requests it; assume it does.
      case 3 /* NRM */:
      case 4 /* BINRM */:
      case 5 /* TANGENT */:
        return GfxFormat.F32_RGB;
      case 6 /* CLR0 */:
      case 7 /* CLR1 */:
        return GfxFormat.U8_RGBA_NORM;
      case 8 /* TEX01 */:
      case 9 /* TEX23 */:
      case 10 /* TEX45 */:
      case 11 /* TEX67 */:
        return GfxFormat.F32_RGBA;
      default:
        throw new Error("whoops");
    }
  }
  function allocateVertexInput(attrInput, format = getFormatForAttrInput(attrInput)) {
    const existingInput = singleVertexInputLayouts.find((layout) => layout.attrInput === attrInput);
    if (existingInput !== void 0) {
      return existingInput;
    } else {
      const formatComponentSize = getFormatCompByteSize(format);
      const formatComponentCount = getFormatComponentCount(format);
      dstVertexSize = align(dstVertexSize, formatComponentSize);
      const bufferOffset = dstVertexSize;
      dstVertexSize += formatComponentSize * formatComponentCount;
      const input = { attrInput, bufferIndex, bufferOffset, format };
      singleVertexInputLayouts.push(input);
      return input;
    }
  }
  let dstVertexSize = 0;
  const singleVertexInputLayouts = [];
  const vertexAttributeOffsets = [];
  const vertexAttributeFormats = [];
  for (let vtxAttrib = 0; vtxAttrib < vcd.length; vtxAttrib++) {
    const vtxAttrDesc = vcd[vtxAttrib];
    if (!vtxAttrDesc || vtxAttrDesc.type === 0 /* NONE */)
      continue;
    const outputMode = fallbackUndefined(vtxAttrDesc.outputMode, 0 /* VertexData */);
    if (outputMode === 2 /* None */)
      continue;
    let input;
    let fieldFormat;
    let fieldCompOffset = 0;
    if (outputMode === 1 /* Index */) {
      const attrInput = getAttrInputForAttr(vtxAttrib);
      input = allocateVertexInput(attrInput, GfxFormat.U16_R);
      fieldFormat = input.format;
    } else if (isVtxAttribTexMtxIdx(vtxAttrib)) {
      const attrInput = vtxAttrib < 5 /* TEX4MTXIDX */ ? 0 /* TEX0123MTXIDX */ : 1 /* TEX4567MTXIDX */;
      input = allocateVertexInput(attrInput);
      fieldCompOffset = vtxAttrib - 1 /* TEX0MTXIDX */ & 3;
      fieldFormat = GfxFormat.U8_RGBA;
    } else if (vtxAttrib === 9 /* POS */) {
      input = allocateVertexInput(2 /* POS */);
      fieldFormat = GfxFormat.F32_RGB;
    } else if (vtxAttrib === 0 /* PNMTXIDX */) {
      input = allocateVertexInput(2 /* POS */);
      fieldCompOffset = 3;
      fieldFormat = GfxFormat.F32_R;
    } else if (vtxAttrib === 10 /* NRM */ && useNBT) {
      input = allocateVertexInput(3 /* NRM */);
      allocateVertexInput(4 /* BINRM */);
      allocateVertexInput(5 /* TANGENT */);
      fieldFormat = input.format;
    } else if (vtxAttrib === 10 /* NRM */) {
      input = allocateVertexInput(3 /* NRM */);
      fieldFormat = input.format;
    } else if (isVtxAttribTex(vtxAttrib)) {
      const texAttr = vtxAttrib - 13 /* TEX0 */;
      const attrInput = 8 /* TEX01 */ + (texAttr >>> 1);
      input = allocateVertexInput(attrInput);
      fieldCompOffset = (texAttr & 1) * 2;
      fieldFormat = GfxFormat.F32_RG;
    } else if (isVtxAttribColor(vtxAttrib)) {
      const attrInput = getAttrInputForAttr(vtxAttrib);
      input = allocateVertexInput(attrInput);
      fieldFormat = input.format;
    } else {
      throw new Error("whoops");
    }
    const fieldByteOffset = getFormatCompByteSize(input.format) * fieldCompOffset;
    vertexAttributeOffsets[vtxAttrib] = input.bufferOffset + fieldByteOffset;
    vertexAttributeFormats[vtxAttrib] = fieldFormat;
  }
  dstVertexSize = align(dstVertexSize, 4);
  const vertexBufferStrides = [dstVertexSize];
  const indexFormat = GfxFormat.U16_R;
  return { indexFormat, vertexBufferStrides, singleVertexInputLayouts, vertexAttributeOffsets, vertexAttributeFormats };
}
function generateRunVertices(loadedVertexLayout, vatLayout) {
  function compileVtxArrayViewName(vtxAttrib) {
    return `vtxArrayViews[${vtxAttrib}]`;
  }
  function compileVatLayoutAttribute(vtxAttrib) {
    const vtxAttrFmt = vatLayout.vatFormat[vtxAttrib];
    const vtxAttrDesc = vatLayout.vcd[vtxAttrib];
    if (!vtxAttrDesc || vtxAttrDesc.type === 0 /* NONE */)
      return "";
    const outputMode = fallbackUndefined(vtxAttrDesc.outputMode, 0 /* VertexData */);
    const dstFormat = loadedVertexLayout.vertexAttributeFormats[vtxAttrib];
    const dstBaseOffs = loadedVertexLayout.vertexAttributeOffsets[vtxAttrib];
    let srcAttrByteSize = -1;
    if (vtxAttrDesc.type === 1 /* DIRECT */)
      srcAttrByteSize = getAttributeByteSizeRaw(vtxAttrib, vtxAttrFmt);
    function compileShift(n) {
      const srcAttrCompShift = getComponentShift(vtxAttrib, vtxAttrFmt);
      const divisor = 1 << srcAttrCompShift;
      if (divisor === 1)
        return n;
      else
        return `(${n} / ${divisor})`;
    }
    function compileReadOneComponent(viewName, attrOffset) {
      switch (getComponentType(vtxAttrib, vtxAttrFmt)) {
        case 4 /* F32 */:
          return `${viewName}.getFloat32(${attrOffset})`;
        case 0 /* U8 */:
          return compileShift(`${viewName}.getUint8(${attrOffset})`);
        case 2 /* U16 */:
          return compileShift(`${viewName}.getUint16(${attrOffset})`);
        case 1 /* S8 */:
          return compileShift(`${viewName}.getInt8(${attrOffset})`);
        case 3 /* S16 */:
          return compileShift(`${viewName}.getInt16(${attrOffset})`);
        default:
          throw new Error("whoops");
      }
    }
    function compileWriteOneComponentF32(offs, value) {
      const littleEndian = getSystemEndianness() === 0 /* LITTLE_ENDIAN */;
      const dstOffs = `dstVertexDataOffs + ${offs}`;
      return `dstVertexDataView.setFloat32(${dstOffs}, ${value}, ${littleEndian})`;
    }
    function compileWriteOneComponentU16(offs, value) {
      const littleEndian = getSystemEndianness() === 0 /* LITTLE_ENDIAN */;
      const dstOffs = `dstVertexDataOffs + ${offs}`;
      return `dstVertexDataView.setUint16(${dstOffs}, ${value}, ${littleEndian})`;
    }
    function compileWriteOneComponentU8Norm(offs, value) {
      const dstOffs = `dstVertexDataOffs + ${offs}`;
      return `dstVertexDataView.setUint8(${dstOffs}, ${value} * 0xFF)`;
    }
    function compileWriteOneComponentU8(offs, value) {
      const dstOffs = `dstVertexDataOffs + ${offs}`;
      return `dstVertexDataView.setUint8(${dstOffs}, ${value})`;
    }
    function compileWriteOneComponent(offs, value) {
      const typeFlags = getFormatTypeFlags(dstFormat);
      const isNorm = getFormatFlags(dstFormat) & 1 /* Normalized */;
      if (typeFlags === 8 /* F32 */)
        return compileWriteOneComponentF32(offs, value);
      else if (typeFlags === 1 /* U8 */ && isNorm)
        return compileWriteOneComponentU8Norm(offs, value);
      else if (typeFlags === 1 /* U8 */)
        return compileWriteOneComponentU8(offs, value);
      else
        throw new Error("whoops");
    }
    function compileOneAttribColor(viewName, attrOffs) {
      const dstOffs = dstBaseOffs;
      assert(getFormatComponentCount(dstFormat) === 4);
      const temp = `_T${vtxAttrib}`;
      const componentType = getComponentType(vtxAttrib, vtxAttrFmt);
      if (componentType === 0 /* RGB565 */) {
        return `
    var ${temp} = ${viewName}.getUint16(${attrOffs});
    ${compileWriteOneComponent(dstOffs + 0, `(((${temp} >>> 11) & 0x1F) / 0x1F)`)};
    ${compileWriteOneComponent(dstOffs + 1, `(((${temp} >>>  5) & 0x3F) / 0x3F)`)};
    ${compileWriteOneComponent(dstOffs + 2, `(((${temp} >>>  0) & 0x1F) / 0x1F)`)};
    ${compileWriteOneComponent(dstOffs + 3, `1.0`)};
`;
      } else if (componentType === 1 /* RGB8 */ || componentType === 2 /* RGBX8 */) {
        return `
    ${compileWriteOneComponent(dstOffs + 0, `${viewName}.getUint8(${attrOffs} + 0) / 0xFF`)};
    ${compileWriteOneComponent(dstOffs + 1, `${viewName}.getUint8(${attrOffs} + 1) / 0xFF`)};
    ${compileWriteOneComponent(dstOffs + 2, `${viewName}.getUint8(${attrOffs} + 2) / 0xFF`)};
    ${compileWriteOneComponent(dstOffs + 3, `1.0`)};
`;
      } else if (componentType === 3 /* RGBA4 */) {
        return `
    var ${temp} = ${viewName}.getUint16(${attrOffs});
    ${compileWriteOneComponent(dstOffs + 0, `(((${temp} >>> 12) & 0x0F) / 0x0F)`)};
    ${compileWriteOneComponent(dstOffs + 1, `(((${temp} >>>  8) & 0x0F) / 0x0F)`)};
    ${compileWriteOneComponent(dstOffs + 2, `(((${temp} >>>  4) & 0x0F) / 0x0F)`)};
    ${compileWriteOneComponent(dstOffs + 3, `(((${temp} >>>  0) & 0x0F) / 0x0F)`)};
`;
      } else if (componentType === 4 /* RGBA6 */) {
        return `
    var ${temp} = (${viewName}.getUint8(${attrOffs} + 0) << 16) | (${viewName}.getUint8(${attrOffs} + 1) << 8) | (${viewName}.getUint8(${attrOffs} + 2));
    ${compileWriteOneComponent(dstOffs + 0, `(((${temp} >>> 18) & 0x3F) / 0x3F)`)};
    ${compileWriteOneComponent(dstOffs + 1, `(((${temp} >>> 12) & 0x3F) / 0x3F)`)};
    ${compileWriteOneComponent(dstOffs + 2, `(((${temp} >>>  6) & 0x3F) / 0x3F)`)};
    ${compileWriteOneComponent(dstOffs + 3, `(((${temp} >>>  0) & 0x3F) / 0x3F)`)};
`;
      } else if (componentType === 5 /* RGBA8 */) {
        return `
    ${compileWriteOneComponent(dstOffs + 0, `${viewName}.getUint8(${attrOffs} + 0) / 0xFF`)};
    ${compileWriteOneComponent(dstOffs + 1, `${viewName}.getUint8(${attrOffs} + 1) / 0xFF`)};
    ${compileWriteOneComponent(dstOffs + 2, `${viewName}.getUint8(${attrOffs} + 2) / 0xFF`)};
    ${compileWriteOneComponent(dstOffs + 3, `${viewName}.getUint8(${attrOffs} + 3) / 0xFF`)};
`;
      } else {
        throw new Error("whoops");
      }
    }
    function compileOneAttribMtxIdx(viewName, attrOffs) {
      let S2 = ``;
      const srcAttrCompSize = getAttributeComponentByteSize(vtxAttrib, vtxAttrFmt);
      const srcAttrCompCount = getAttributeComponentCount(vtxAttrib, vtxAttrFmt);
      assertExists(srcAttrCompSize === 1 && srcAttrCompCount === 1);
      const dstOffs = dstBaseOffs;
      const srcOffs = `${attrOffs}`;
      const value = compileReadOneComponent(viewName, srcOffs);
      S2 += `
    ${compileWriteOneComponent(dstOffs, `(${value} / 3)`)};`;
      return S2;
    }
    function compileOneAttribOther(viewName, attrOffs) {
      let S2 = ``;
      const srcAttrCompSize = getAttributeComponentByteSize(vtxAttrib, vtxAttrFmt);
      const srcAttrCompCount = getAttributeComponentCount(vtxAttrib, vtxAttrFmt);
      const dstComponentSize = getFormatCompByteSize(dstFormat);
      for (let i = 0; i < srcAttrCompCount; i++) {
        const dstOffs = dstBaseOffs + i * dstComponentSize;
        const srcOffs = `${attrOffs} + ${i * srcAttrCompSize}`;
        const value = compileReadOneComponent(viewName, srcOffs);
        S2 += `
    ${compileWriteOneComponent(dstOffs, value)};`;
      }
      const dstComponentCount = getFormatComponentCount(dstFormat);
      for (let i = srcAttrCompCount; i < dstComponentCount; i++) {
        const dstOffs = dstBaseOffs + i * dstComponentSize;
        S2 += `
    ${compileWriteOneComponent(dstOffs, "0.0")};`;
      }
      return S2;
    }
    function compileOneAttrib(viewName, attrOffsetBase) {
      if (outputMode === 0 /* VertexData */) {
        if (isVtxAttribMtxIdx(vtxAttrib))
          return compileOneAttribMtxIdx(viewName, attrOffsetBase);
        else if (isVtxAttribColor(vtxAttrib))
          return compileOneAttribColor(viewName, attrOffsetBase);
        else
          return compileOneAttribOther(viewName, attrOffsetBase);
      } else if (outputMode === 1 /* Index */) {
        throw new Error("whoops");
      } else {
        return ``;
      }
    }
    function compileZero() {
      let S2 = ``;
      const dstComponentSize = getFormatCompByteSize(dstFormat);
      const dstComponentCount = getFormatComponentCount(dstFormat);
      for (let i = 0; i < dstComponentCount; i++) {
        const dstOffs = dstBaseOffs + i * dstComponentSize;
        S2 += `
    ${compileWriteOneComponent(dstOffs, "0.0")};`;
      }
      return S2;
    }
    function compileOneIndex(viewName, readIndex, drawCallIdxIncr, uniqueSuffix = "") {
      if (outputMode === 0 /* VertexData */) {
        const stride = `vtxArrayStrides[${vtxAttrib}]`;
        const attrOffsetBase = `(${readIndex}) * ${stride}`;
        const arrayOffsetVarName = `arrayOffset${vtxAttrib}${uniqueSuffix}`;
        return `
    const ${arrayOffsetVarName} = ${attrOffsetBase};${compileOneAttrib(viewName, arrayOffsetVarName)}
    drawCallIdx += ${drawCallIdxIncr};`;
      } else if (outputMode === 1 /* Index */) {
        return `
    // ${getAttrName(vtxAttrib)} - Index
    ${compileWriteOneComponentU16(dstBaseOffs, readIndex)};
    drawCallIdx += ${drawCallIdxIncr};`;
      } else {
        return `
    // ${getAttrName(vtxAttrib)} - None
    drawCallIdx += ${drawCallIdxIncr};`;
      }
    }
    function compileAttribIndex(viewName, readIndex, drawCallIdxIncr) {
      if (vtxAttrib === 10 /* NRM */ && vtxAttrFmt.compCnt === 2 /* NRM_NBT3 */) {
        return `
    // NRM
    ${compileOneIndex(viewName, readIndex, drawCallIdxIncr, `_N`)}
    // BINRM
    ${compileOneIndex(viewName, readIndex, drawCallIdxIncr, `_B`)}
    // TANGENT
    ${compileOneIndex(viewName, readIndex, drawCallIdxIncr, `_T`)}`;
      } else {
        return `
    // ${getAttrName(vtxAttrib)}
    ${compileOneIndex(viewName, readIndex, drawCallIdxIncr)}`;
      }
    }
    if (vtxAttrDesc.type === 1 /* DIRECT */) {
      return `
    // ${getAttrName(vtxAttrib)}
    ${compileOneAttrib(`dlView`, `drawCallIdx`)}
    drawCallIdx += ${srcAttrByteSize};`;
    } else if (vtxAttrDesc.type === 2 /* INDEX8 */) {
      return compileAttribIndex(compileVtxArrayViewName(vtxAttrib), `dlView.getUint8(drawCallIdx)`, 1);
    } else if (vtxAttrDesc.type === 3 /* INDEX16 */) {
      return compileAttribIndex(compileVtxArrayViewName(vtxAttrib), `dlView.getUint16(drawCallIdx)`, 2);
    } else if (vtxAttrDesc.type === 4 /* ZERO */) {
      return `
    // ${getAttrName(vtxAttrib)} - ZERO
    ${compileZero()}`;
    } else {
      throw new Error("whoops");
    }
  }
  let S = "";
  for (let vtxAttrib = 0; vtxAttrib <= 20 /* MAX */; vtxAttrib++)
    S += compileVatLayoutAttribute(vtxAttrib);
  return S;
}
function compileFunction(source, entryPoint) {
  const fullSource = `
"use strict";

${source}

return function() {
    return ${entryPoint};
}();
`;
  const generator = new Function(fullSource);
  const func = generator();
  return func;
}
function compileSingleVtxLoader(loadedVertexLayout, srcLayout) {
  const runVertices2 = generateRunVertices(loadedVertexLayout, srcLayout);
  const source = `
function run(dstVertexDataView, dstVertexDataOffs, dlView, drawCallIdx, vtxArrayViews, vtxArrayStrides) {
    ${runVertices2}
    return drawCallIdx;
}
`;
  return compileFunction(source, `run`);
}
function compileSingleVatLoader(loadedVertexLayout, srcLayout) {
  const runVertices2 = generateRunVertices(loadedVertexLayout, srcLayout);
  const source = `
function run(dstVertexDataView, dstVertexDataOffs, loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides) {
    for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];

        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
            ${runVertices2}
            dstVertexDataOffs += loadedVertexLayout.vertexBufferStrides[0];
        }
    }
}
`;
  return compileFunction(source, `run`);
}
function getSingleVatIndex(vat) {
  let singleVatIndex = -1;
  for (let i = 0; i < vat.length; i++) {
    const vatLayout = vat[i];
    if (vatLayout === void 0)
      continue;
    if (singleVatIndex >= 0)
      return null;
    singleVatIndex = i;
  }
  assert(singleVatIndex >= 0);
  return singleVatIndex;
}
var VtxLoaderImpl = class {
  constructor(vat, vcd, loadedVertexLayout) {
    this.loadedVertexLayout = loadedVertexLayout;
    const singleVat = getSingleVatIndex(vat);
    if (singleVat !== null) {
      const sourceLayout = translateSourceVatLayout(vat[singleVat], vcd);
      this.sourceLayouts[singleVat] = sourceLayout;
      this.singleVatLoader = compileSingleVatLoader(loadedVertexLayout, sourceLayout);
    } else {
      for (let i = 0; i < vat.length; i++) {
        const vatLayout = vat[i];
        if (vatLayout === void 0)
          continue;
        const sourceLayout = translateSourceVatLayout(vat[i], vcd);
        this.sourceLayouts[i] = sourceLayout;
        this.vtxLoaders[i] = compileSingleVtxLoader(loadedVertexLayout, sourceLayout);
      }
    }
    this.vat = arrayCopy(vat, vatCopy);
    this.vcd = arrayCopy(vcd, vcdCopy);
  }
  loadedVertexLayout;
  vat;
  vcd;
  sourceLayouts = [];
  vtxLoaders = [];
  // For Single VAT cases (optimization).
  singleVatLoader = null;
  parseDisplayList(srcBuffer, loadOptions) {
    function newDraw(indexOffset) {
      return {
        indexOffset,
        indexCount: 0,
        posMatrixTable: Array(10).fill(65535),
        texMatrixTable: Array(10).fill(65535)
      };
    }
    const dlView = srcBuffer.createDataView();
    const drawCalls = [];
    const draws = [];
    let totalVertexCount = 0;
    let totalIndexCount = 0;
    let drawCallIdx = 0;
    let currentDraw = null;
    let currentXfmem = null;
    while (true) {
      if (drawCallIdx >= srcBuffer.byteLength)
        break;
      const cmd = dlView.getUint8(drawCallIdx);
      if (cmd === 0)
        break;
      switch (cmd) {
        case 32 /* LOAD_INDX_A */: {
          currentDraw = null;
          if (currentXfmem === null)
            currentXfmem = newDraw(totalIndexCount);
          const memoryElemSize = 3 * 4;
          const memoryBaseAddr = 0;
          const table2 = currentXfmem.posMatrixTable;
          const arrayIndex = dlView.getUint16(drawCallIdx + 1);
          const addrLen = dlView.getUint16(drawCallIdx + 3);
          const len = (addrLen >>> 12) + 1;
          const addr = addrLen & 4095;
          const tableIndex = (addr - memoryBaseAddr) / memoryElemSize | 0;
          if (len !== memoryElemSize)
            throw Error();
          table2[tableIndex] = arrayIndex;
          drawCallIdx += 5;
          continue;
        }
        case 48 /* LOAD_INDX_C */: {
          currentDraw = null;
          if (currentXfmem === null)
            currentXfmem = newDraw(totalIndexCount);
          const memoryElemSize = 3 * 4;
          const memoryBaseAddr = 120;
          const table2 = currentXfmem.texMatrixTable;
          const arrayIndex = dlView.getUint16(drawCallIdx + 1);
          const addrLen = dlView.getUint16(drawCallIdx + 3);
          const len = (addrLen >>> 12) + 1;
          const addr = addrLen & 4095;
          const tableIndex = (addr - memoryBaseAddr) / memoryElemSize | 0;
          if (len !== memoryElemSize)
            throw Error();
          table2[tableIndex] = arrayIndex;
          drawCallIdx += 5;
          continue;
        }
        case 40 /* LOAD_INDX_B */:
        // Normal Matrices
        case 56 /* LOAD_INDX_D */:
          drawCallIdx += 5;
          continue;
      }
      const primType = cmd & 248;
      const vertexFormat = cmd & 7;
      const vertexCount = dlView.getUint16(drawCallIdx + 1);
      drawCallIdx += 3;
      const srcOffs = drawCallIdx;
      totalVertexCount += vertexCount;
      if (currentDraw === null) {
        if (currentXfmem !== null) {
          currentDraw = currentXfmem;
          currentXfmem = null;
        } else {
          currentDraw = newDraw(totalIndexCount);
        }
        draws.push(currentDraw);
      }
      let indexCount = 0;
      switch (primType) {
        case 144 /* DRAW_TRIANGLES */:
          indexCount = vertexCount;
          break;
        case 128 /* DRAW_QUADS */:
        case 136 /* DRAW_QUAD_STRIP */:
          indexCount = vertexCount * 6 / 4;
          break;
        case 160 /* DRAW_TRIANGLE_FAN */:
        case 152 /* DRAW_TRIANGLE_STRIP */:
          indexCount = (vertexCount - 2) * 3;
          break;
        default:
          throw new Error(`Invalid data at ${hexzero(srcBuffer.byteOffset, 8)} / ${hexzero(drawCallIdx - 3, 4)} cmd ${hexzero(cmd, 2)}`);
      }
      drawCalls.push({ primType, vertexFormat, srcOffs, vertexCount });
      currentDraw.indexCount += indexCount;
      totalIndexCount += indexCount;
      const srcLayout = this.sourceLayouts[vertexFormat];
      drawCallIdx += srcLayout.srcVertexSize * vertexCount;
    }
    const firstVertexId = loadOptions !== void 0 && loadOptions.firstVertexId !== void 0 ? loadOptions.firstVertexId : 0;
    let indexDataIdx = 0;
    const dstIndexData = new Uint16Array(totalIndexCount);
    let baseVertex = firstVertexId;
    for (let z = 0; z < drawCalls.length; z++) {
      const drawCall = drawCalls[z];
      switch (drawCall.primType) {
        case 144 /* DRAW_TRIANGLES */:
          for (let i = 0; i < drawCall.vertexCount; i++)
            dstIndexData[indexDataIdx++] = baseVertex + i;
          break;
        case 128 /* DRAW_QUADS */:
        case 136 /* DRAW_QUAD_STRIP */:
          for (let i = 0; i < drawCall.vertexCount; i += 4) {
            dstIndexData[indexDataIdx++] = baseVertex + i + 0;
            dstIndexData[indexDataIdx++] = baseVertex + i + 1;
            dstIndexData[indexDataIdx++] = baseVertex + i + 2;
            dstIndexData[indexDataIdx++] = baseVertex + i + 0;
            dstIndexData[indexDataIdx++] = baseVertex + i + 2;
            dstIndexData[indexDataIdx++] = baseVertex + i + 3;
          }
          break;
        case 152 /* DRAW_TRIANGLE_STRIP */:
          for (let i = 2; i < drawCall.vertexCount; i++) {
            dstIndexData[indexDataIdx++] = baseVertex + i - 2;
            dstIndexData[indexDataIdx++] = baseVertex + i - (~i & 1);
            dstIndexData[indexDataIdx++] = baseVertex + i - (i & 1);
          }
          break;
        case 160 /* DRAW_TRIANGLE_FAN */:
          for (let i = 2; i < drawCall.vertexCount; i++) {
            dstIndexData[indexDataIdx++] = baseVertex;
            dstIndexData[indexDataIdx++] = baseVertex + i - 1;
            dstIndexData[indexDataIdx++] = baseVertex + i;
          }
          break;
      }
      baseVertex += drawCall.vertexCount;
    }
    const dstVertexDataSize = this.loadedVertexLayout.vertexBufferStrides[0] * totalVertexCount;
    const dstVertexData = new ArrayBuffer(dstVertexDataSize);
    const vertexBuffers = [dstVertexData];
    const indexData = dstIndexData.buffer;
    return { indexData, totalIndexCount, totalVertexCount, draws, vertexId: baseVertex, vertexBuffers, dlView, drawCalls, endOffs: drawCallIdx };
  }
  loadVertexDataInto(dst, dstOffs, loadedVertexData, vtxArrays) {
    const vtxArrayViews = [];
    const vtxArrayStrides = [];
    for (let i = 0; i <= 20 /* MAX */; i++) {
      if (vtxArrays[i] !== void 0) {
        vtxArrayViews[i] = vtxArrays[i].buffer.createDataView(vtxArrays[i].offs);
        vtxArrayStrides[i] = vtxArrays[i].stride;
      }
    }
    const dlView = assertExists(loadedVertexData.dlView);
    const drawCalls = assertExists(loadedVertexData.drawCalls);
    const dstVertexDataSize = this.loadedVertexLayout.vertexBufferStrides[0] * loadedVertexData.totalVertexCount;
    assert(dst.byteLength >= dstVertexDataSize);
    let dstVertexDataOffs = dstOffs;
    if (this.singleVatLoader !== null) {
      this.singleVatLoader(dst, dstVertexDataOffs, this.loadedVertexLayout, dlView, drawCalls, vtxArrayViews, vtxArrayStrides);
    } else {
      for (let i = 0; i < drawCalls.length; i++) {
        const drawCall = drawCalls[i];
        let drawCallIdx = drawCall.srcOffs;
        for (let j = 0; j < drawCall.vertexCount; j++) {
          drawCallIdx = this.vtxLoaders[drawCall.vertexFormat](dst, dstVertexDataOffs, dlView, drawCallIdx, vtxArrayViews, vtxArrayStrides);
          dstVertexDataOffs += this.loadedVertexLayout.vertexBufferStrides[0];
        }
      }
    }
  }
  loadVertexData(loadedVertexData, vtxArrays) {
    const dstVertexData = assertExists(loadedVertexData.vertexBuffers[0]);
    const dstVertexDataView = new DataView(dstVertexData);
    return this.loadVertexDataInto(dstVertexDataView, 0, loadedVertexData, vtxArrays);
  }
  runVertices(vtxArrays, srcBuffer, loadOptions) {
    const loadedVertexData = this.parseDisplayList(srcBuffer, loadOptions);
    this.loadVertexData(loadedVertexData, vtxArrays);
    return loadedVertexData;
  }
};
function vtxAttrFmtCopy(a) {
  if (a === void 0)
    return void 0;
  else
    return { compCnt: a.compCnt, compShift: a.compShift, compType: a.compType };
}
function vtxAttrFmtEqual(a, b2) {
  if (a === void 0 || b2 === void 0) return a === b2;
  return a.compCnt === b2.compCnt && a.compShift === b2.compShift && a.compType === b2.compType;
}
function vatCopy(a) {
  if (a === void 0)
    return void 0;
  else
    return arrayCopy(a, vtxAttrFmtCopy);
}
function vatEqual(a, b2) {
  if (a === void 0 || b2 === void 0) return a === b2;
  return arrayEqual(a, b2, vtxAttrFmtEqual);
}
function vcdCopy(a) {
  if (a === void 0)
    return void 0;
  else
    return { outputMode: a.outputMode, type: a.type };
}
function vcdEqual(a, b2) {
  if (a === void 0 || b2 === void 0) return a === b2;
  return a.outputMode === b2.outputMode && a.type === b2.type;
}
function vtxLoaderDescEqual(a, b2) {
  if (!arrayEqual(a.vat, b2.vat, vatEqual)) return false;
  if (!arrayEqual(a.vcd, b2.vcd, vcdEqual)) return false;
  return true;
}
function vatUsesNBT(vat) {
  for (let i = 0; i < vat.length; i++) {
    const vatLayout = vat[i];
    if (vatLayout === void 0)
      continue;
    const fmt = vatLayout[10 /* NRM */];
    if (fmt === void 0)
      continue;
    const compCnt = fmt.compCnt;
    if (compCnt === 1 /* NRM_NBT */ || compCnt === 2 /* NRM_NBT3 */)
      return true;
  }
  return false;
}
var cache = new HashMap(vtxLoaderDescEqual, nullHashFunc);
function compileVtxLoaderDesc(desc2) {
  let loader = cache.get(desc2);
  if (loader === null) {
    const { vat, vcd } = desc2;
    const useNBT = vatUsesNBT(vat);
    const loadedVertexLayout = compileLoadedVertexLayout(vcd, useNBT);
    const loaderImpl = new VtxLoaderImpl(vat, vcd, loadedVertexLayout);
    cache.add(loaderImpl, loaderImpl);
    loader = loaderImpl;
  }
  return loader;
}
function compileVtxLoader(vatFormat, vcd) {
  const vat = [vatFormat];
  const desc2 = { vat, vcd };
  return compileVtxLoaderDesc(desc2);
}

// ../vendor/noclip/src/MathHelpers.ts
var import_gl_matrix2 = __toESM(require_cjs(), 1);
var Vec3Zero = import_gl_matrix2.vec3.fromValues(0, 0, 0);
var Vec3One = import_gl_matrix2.vec3.fromValues(1, 1, 1);
var Vec3UnitX = import_gl_matrix2.vec3.fromValues(1, 0, 0);
var Vec3UnitY = import_gl_matrix2.vec3.fromValues(0, 1, 0);
var Vec3UnitZ = import_gl_matrix2.vec3.fromValues(0, 0, 1);
var Vec3NegX = import_gl_matrix2.vec3.fromValues(-1, 0, 0);
var Vec3NegY = import_gl_matrix2.vec3.fromValues(0, -1, 0);
var Vec3NegZ = import_gl_matrix2.vec3.fromValues(0, 0, -1);
var Mat4Identity = import_gl_matrix2.mat4.fromValues(
  1,
  0,
  0,
  0,
  0,
  1,
  0,
  0,
  0,
  0,
  1,
  0,
  0,
  0,
  0,
  1
);
var scratchVec3a = import_gl_matrix2.vec3.create();
var scratchVec3b = import_gl_matrix2.vec3.create();
var scratchVec3c = import_gl_matrix2.vec3.create();
var scratchVec3d = import_gl_matrix2.vec3.create();
var scratchVec3e = import_gl_matrix2.vec3.create();
var baseBuffer = new ArrayBuffer(4);
var asFloat32 = new Float32Array(baseBuffer);
var asUint32 = new Uint32Array(baseBuffer);

// ../vendor/noclip/src/Color.ts
function colorNewFromRGBA(r, g, b2, a = 1) {
  return { r, g, b: b2, a };
}
function colorNewCopy(src, a = src.a) {
  return { r: src.r, g: src.g, b: src.b, a };
}
function colorFromRGBA8(dst, n) {
  dst.r = (n >>> 24 & 255) / 255;
  dst.g = (n >>> 16 & 255) / 255;
  dst.b = (n >>> 8 & 255) / 255;
  dst.a = (n >>> 0 & 255) / 255;
}
function colorNewFromRGBA8(n) {
  const dst = colorNewFromRGBA(0, 0, 0, 0);
  colorFromRGBA8(dst, n);
  return dst;
}
var TransparentBlack = colorNewFromRGBA(0, 0, 0, 0);
var OpaqueBlack = colorNewFromRGBA(0, 0, 0, 1);
var TransparentWhite = colorNewFromRGBA(1, 1, 1, 0);
var White = colorNewFromRGBA(1, 1, 1, 1);
var Red = colorNewFromRGBA(1, 0, 0, 1);
var Green = colorNewFromRGBA(0, 1, 0, 1);
var Blue = colorNewFromRGBA(0, 0, 1, 1);
var Magenta = colorNewFromRGBA(1, 0, 1, 1);
var Yellow = colorNewFromRGBA(1, 1, 0, 1);
var Cyan = colorNewFromRGBA(0, 1, 1, 1);

// rust-stub.ts
var PixelFormat = { I4: 0, I8: 1, IA4: 2, IA8: 3, RGB565: 4, RGB5A3: 5, RGBA8: 6, C4: 8, C8: 9, C14X2: 10, CMPR: 14 };
var PaletteFormat = { IA8: 0, RGB565: 1, RGB5A3: 2 };
function decode_texture(fmt, pfmt, src, pal, w, h) {
  const out2 = new Uint8Array(w * h * 4);
  let at2 = 0;
  const dims = { 0: [8, 8], 1: [8, 4], 2: [8, 4], 3: [4, 4], 4: [4, 4], 5: [4, 4], 6: [4, 4], 8: [8, 8], 9: [8, 4], 10: [4, 4] };
  if (fmt === 14) {
    const rgb = (v) => [(v >>> 11 & 31) * 255 / 31, (v >>> 5 & 63) * 255 / 63, (v & 31) * 255 / 31, 255];
    for (let by = 0; by < h; by += 8) for (let bx = 0; bx < w; bx += 8) for (let block = 0; block < 4; block++) {
      const a = src[at2] << 8 | src[at2 + 1], b2 = src[at2 + 2] << 8 | src[at2 + 3], ca = rgb(a), cb = rgb(b2), colors = [ca, cb];
      if (a > b2) {
        colors.push(ca.map((v, i) => i === 3 ? 255 : (2 * v + cb[i]) / 3), ca.map((v, i) => i === 3 ? 255 : (v + 2 * cb[i]) / 3));
      } else {
        colors.push(ca.map((v, i) => i === 3 ? 255 : (v + cb[i]) / 2), [0, 0, 0, 0]);
      }
      for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
        const px = bx + block % 2 * 4 + x, py = by + (block >> 1) * 4 + y;
        if (px < w && py < h) out2.set(colors[src[at2 + 4 + y] >> (3 - x) * 2 & 3], (py * w + px) * 4);
      }
      at2 += 8;
    }
    return out2;
  }
  const [bw, bh] = dims[fmt] || [];
  if (!bw) throw Error("Unsupported menu texture " + fmt);
  function color(v, f) {
    if (f === 0) return [v & 255, v & 255, v & 255, v >>> 8];
    if (f === 1) return [(v >>> 11 & 31) * 255 / 31, (v >>> 5 & 63) * 255 / 63, (v & 31) * 255 / 31, 255];
    if (v & 32768) return [(v >>> 10 & 31) * 255 / 31, (v >>> 5 & 31) * 255 / 31, (v & 31) * 255 / 31, 255];
    return [(v >>> 8 & 15) * 17, (v >>> 4 & 15) * 17, (v & 15) * 17, (v >>> 12 & 7) * 255 / 7];
  }
  for (let by = 0; by < h; by += bh) for (let bx = 0; bx < w; bx += bw) {
    const base = at2;
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
      const n = y * bw + x;
      let rgba;
      if (fmt === 0 || fmt === 8) {
        const v = src[base + (n >>> 1)] >>> (1 - (n & 1)) * 4 & 15;
        if (fmt === 0) rgba = [v * 17, v * 17, v * 17, v * 17];
        else {
          const p = v * 2;
          rgba = color(pal[p] << 8 | pal[p + 1], pfmt);
        }
      } else if (fmt === 1) {
        const v = src[base + n];
        rgba = [v, v, v, v];
      } else if (fmt === 2) {
        const v = src[base + n];
        rgba = [(v & 15) * 17, (v & 15) * 17, (v & 15) * 17, (v >>> 4) * 17];
      } else if (fmt === 9 || fmt === 10) {
        const index = fmt === 9 ? src[base + n] : (src[base + n * 2] << 8 | src[base + n * 2 + 1]) & 16383;
        rgba = color(pal[index * 2] << 8 | pal[index * 2 + 1], pfmt);
      } else if (fmt === 6) {
        rgba = [src[base + n * 2 + 1], src[base + 32 + n * 2], src[base + 33 + n * 2], src[base + n * 2]];
      } else rgba = color(src[base + n * 2] << 8 | src[base + n * 2 + 1], fmt === 3 ? 0 : fmt === 4 ? 1 : 2);
      if (bx + x < w && by + y < h) out2.set(rgba, ((by + y) * w + bx + x) * 4);
    }
    at2 += fmt === 0 || fmt === 8 ? bw * bh / 2 : fmt === 1 || fmt === 2 || fmt === 9 ? bw * bh : fmt === 6 ? bw * bh * 4 : bw * bh * 2;
  }
  return out2;
}
var ConvexHull = class _ConvexHull {
  planes = [];
  clear() {
    this.planes = [];
  }
  push_plane(a, b2, c, d) {
    this.planes.push([a, b2, c, d]);
  }
  free() {
  }
  copy() {
    const h = new _ConvexHull();
    h.planes = this.planes.map((p) => p.slice());
    return h;
  }
  js_contains_point(v) {
    return this.planes.every((p) => p[0] * v[0] + p[1] * v[1] + p[2] * v[2] + p[3] >= 0);
  }
};
var rust = { PixelFormat, PaletteFormat, decode_texture, ConvexHull };

// ../vendor/noclip/src/gx/gx_texture.ts
var texBlockInfo = {
  [0 /* I4 */]: { blockWidth: 8, blockHeight: 8, bytesPerPixelShift: 1 },
  [1 /* I8 */]: { blockWidth: 8, blockHeight: 4, bytesPerPixelShift: 0 },
  [2 /* IA4 */]: { blockWidth: 8, blockHeight: 4, bytesPerPixelShift: 0 },
  [3 /* IA8 */]: { blockWidth: 4, blockHeight: 4, bytesPerPixelShift: -1 },
  [4 /* RGB565 */]: { blockWidth: 4, blockHeight: 4, bytesPerPixelShift: -1 },
  [5 /* RGB5A3 */]: { blockWidth: 4, blockHeight: 4, bytesPerPixelShift: -1 },
  [6 /* RGBA8 */]: { blockWidth: 4, blockHeight: 4, bytesPerPixelShift: -2 },
  [8 /* C4 */]: { blockWidth: 8, blockHeight: 8, bytesPerPixelShift: 1 },
  [9 /* C8 */]: { blockWidth: 8, blockHeight: 4, bytesPerPixelShift: 0 },
  [10 /* C14X2 */]: { blockWidth: 4, blockHeight: 4, bytesPerPixelShift: -1 },
  [14 /* CMPR */]: { blockWidth: 8, blockHeight: 8, bytesPerPixelShift: 1 }
};
function calcTextureSize(format, width, height) {
  const blockInfo = texBlockInfo[format];
  const numPixels = align(width, blockInfo.blockWidth) * align(height, blockInfo.blockHeight);
  if (blockInfo.bytesPerPixelShift > 0)
    return numPixels >>> blockInfo.bytesPerPixelShift;
  else
    return numPixels << -blockInfo.bytesPerPixelShift;
}
function decode_Dummy(texture) {
  const pixels = new Uint8Array(texture.width * texture.height * 4);
  pixels.fill(255);
  return { pixels };
}
async function decodeRust(texture) {
  const fmt = texture.format === 0 /* I4 */ ? rust.PixelFormat.I4 : texture.format === 1 /* I8 */ ? rust.PixelFormat.I8 : texture.format === 2 /* IA4 */ ? rust.PixelFormat.IA4 : texture.format === 3 /* IA8 */ ? rust.PixelFormat.IA8 : texture.format === 4 /* RGB565 */ ? rust.PixelFormat.RGB565 : texture.format === 5 /* RGB5A3 */ ? rust.PixelFormat.RGB5A3 : texture.format === 6 /* RGBA8 */ ? rust.PixelFormat.RGBA8 : texture.format === 14 /* CMPR */ ? rust.PixelFormat.CMPR : texture.format === 8 /* C4 */ ? rust.PixelFormat.C4 : texture.format === 9 /* C8 */ ? rust.PixelFormat.C8 : texture.format === 10 /* C14X2 */ ? rust.PixelFormat.C14X2 : void 0;
  const palette_fmt = texture.paletteFormat === 0 /* IA8 */ ? rust.PaletteFormat.IA8 : texture.paletteFormat === 1 /* RGB565 */ ? rust.PaletteFormat.RGB565 : texture.paletteFormat === 2 /* RGB5A3 */ ? rust.PaletteFormat.RGB5A3 : void 0;
  const src = texture.data.createTypedArray(Uint8Array, 0, calcTextureSize(texture.format, texture.width, texture.height));
  const palette_src = texture.paletteData ? texture.paletteData.createTypedArray(Uint8Array) : void 0;
  const pixels = rust.decode_texture(fmt, palette_fmt, src, palette_src, texture.width, texture.height);
  return { pixels };
}
async function decodeTexture(texture) {
  if (texture.data === null)
    return decode_Dummy(texture);
  return await decodeRust(texture);
}

// ../vendor/noclip/src/SYSDOLPHIN/SYSDOLPHIN.ts
function HSD_ArchiveParse(buffer) {
  const view = buffer.createDataView();
  const fileSize = view.getUint32(0);
  const dataSize = view.getUint32(4);
  const nbReloc = view.getUint32(8);
  const nbPublic = view.getUint32(12);
  const nbExtern = view.getUint32(16);
  const version = view.getUint32(20);
  let baseIdx = 32;
  const dataOffs = baseIdx;
  const dataBuffer = buffer.subarray(dataOffs, dataSize);
  baseIdx += dataSize;
  const validOffsets = [];
  for (let i = 0; i < nbReloc; i++) {
    const relocationTableEntryOffs = view.getUint32(baseIdx + 0);
    const relocationTableValue = view.getUint32(dataOffs + relocationTableEntryOffs);
    if (!validOffsets.includes(relocationTableValue))
      validOffsets.push(relocationTableValue);
    baseIdx += 4;
  }
  const strOffs = baseIdx + nbPublic * 8 + nbExtern * 8;
  const publics = [];
  for (let i = 0; i < nbPublic; i++) {
    const offset = view.getUint32(baseIdx + 0);
    const nameOffs = view.getUint32(baseIdx + 4);
    const name = readString(buffer, strOffs + nameOffs);
    if (!validOffsets.includes(offset))
      validOffsets.push(offset);
    publics.push({ name, offset });
    baseIdx += 8;
  }
  const externs = [];
  for (let i = 0; i < nbExtern; i++) {
    const offset = view.getUint32(baseIdx + 0);
    const nameOffs = view.getUint32(baseIdx + 4);
    const name = readString(buffer, strOffs + nameOffs);
    externs.push({ name, offset });
    baseIdx += 8;
  }
  validOffsets.sort((a, b2) => a - b2);
  return { dataBuffer, validOffsets, publics, externs };
}
function HSD_Archive_FindPublic(arc2, symbolName) {
  const obj = arc2.publics.find((sym) => sym.name === symbolName);
  if (obj !== void 0)
    return HSD_Archive__ResolvePtr(arc2, obj.offset);
  else
    return null;
}
function HSD_Archive__GetStructOffset(arc2, buffer) {
  assert(buffer.arrayBuffer === arc2.dataBuffer.arrayBuffer);
  return buffer.byteOffset - arc2.dataBuffer.byteOffset;
}
function HSD_Archive__ResolvePtr(arc2, offs, size) {
  return assertExists(HSD_Archive__ResolvePtrNullable(arc2, offs, size));
}
function HSD_Archive__ResolvePtrNullable(arc2, offs, size) {
  if (arc2.validOffsets.indexOf(offs) < 0) {
    return null;
  }
  return arc2.dataBuffer.subarray(offs, size);
}
var HSD_LoadContext = class {
  constructor(archive) {
    this.archive = archive;
  }
  archive;
  imageDescs = [];
  tlutDescs = [];
};
function HSD_LoadContext__ResolvePtr(ctx2, offs, size) {
  return HSD_Archive__ResolvePtr(ctx2.archive, offs, size);
}
function HSD_LoadContext__ResolvePtrNullable(ctx2, offs, size) {
  return HSD_Archive__ResolvePtrNullable(ctx2.archive, offs, size);
}
function HSD_LoadContext__CacheImageDesc(ctx2, offs) {
  assert(offs !== 0);
  let imageDesc = ctx2.imageDescs.find((imageDesc2) => imageDesc2.offs === offs);
  if (imageDesc === void 0) {
    imageDesc = HSD_LoadImageDesc(ctx2, HSD_LoadContext__ResolvePtr(ctx2, offs));
    ctx2.imageDescs.push(imageDesc);
  }
  return imageDesc;
}
function HSD_LoadContext__CacheTlutDesc(ctx2, offs) {
  if (offs === 0)
    return null;
  let tlutDesc = ctx2.tlutDescs.find((tlutDesc2) => tlutDesc2.offs === offs);
  if (tlutDesc === void 0) {
    tlutDesc = HSD_LoadTlutDesc(ctx2, HSD_LoadContext__ResolvePtr(ctx2, offs));
    ctx2.tlutDescs.push(tlutDesc);
  }
  return tlutDesc;
}
var HSD_TObjTevColorIn = ((HSD_TObjTevColorIn2) => {
  HSD_TObjTevColorIn2[HSD_TObjTevColorIn2["ZERO"] = 15 /* ZERO */] = "ZERO";
  HSD_TObjTevColorIn2[HSD_TObjTevColorIn2["ONE"] = 12 /* ONE */] = "ONE";
  HSD_TObjTevColorIn2[HSD_TObjTevColorIn2["HALF"] = 13 /* HALF */] = "HALF";
  HSD_TObjTevColorIn2[HSD_TObjTevColorIn2["TEXC"] = 8 /* TEXC */] = "TEXC";
  HSD_TObjTevColorIn2[HSD_TObjTevColorIn2["TEXA"] = 9 /* TEXA */] = "TEXA";
  HSD_TObjTevColorIn2[HSD_TObjTevColorIn2["KONST_RGB"] = 128] = "KONST_RGB";
  HSD_TObjTevColorIn2[HSD_TObjTevColorIn2["KONST_RRR"] = 129] = "KONST_RRR";
  HSD_TObjTevColorIn2[HSD_TObjTevColorIn2["KONST_GGG"] = 130] = "KONST_GGG";
  HSD_TObjTevColorIn2[HSD_TObjTevColorIn2["KONST_BBB"] = 131] = "KONST_BBB";
  HSD_TObjTevColorIn2[HSD_TObjTevColorIn2["KONST_AAA"] = 132] = "KONST_AAA";
  HSD_TObjTevColorIn2[HSD_TObjTevColorIn2["TEX0_RGB"] = 133] = "TEX0_RGB";
  HSD_TObjTevColorIn2[HSD_TObjTevColorIn2["TEX0_AAA"] = 134] = "TEX0_AAA";
  HSD_TObjTevColorIn2[HSD_TObjTevColorIn2["TEX1_RGB"] = 135] = "TEX1_RGB";
  HSD_TObjTevColorIn2[HSD_TObjTevColorIn2["TEX1_AAA"] = 136] = "TEX1_AAA";
  return HSD_TObjTevColorIn2;
})(HSD_TObjTevColorIn || {});
var HSD_TObjTevAlphaIn = ((HSD_TObjTevAlphaIn2) => {
  HSD_TObjTevAlphaIn2[HSD_TObjTevAlphaIn2["ZERO"] = 7 /* ZERO */] = "ZERO";
  HSD_TObjTevAlphaIn2[HSD_TObjTevAlphaIn2["TEXA"] = 4 /* TEXA */] = "TEXA";
  HSD_TObjTevAlphaIn2[HSD_TObjTevAlphaIn2["KONST_R"] = 64] = "KONST_R";
  HSD_TObjTevAlphaIn2[HSD_TObjTevAlphaIn2["KONST_G"] = 65] = "KONST_G";
  HSD_TObjTevAlphaIn2[HSD_TObjTevAlphaIn2["KONST_B"] = 66] = "KONST_B";
  HSD_TObjTevAlphaIn2[HSD_TObjTevAlphaIn2["KONST_A"] = 67] = "KONST_A";
  HSD_TObjTevAlphaIn2[HSD_TObjTevAlphaIn2["TEX0_A"] = 68] = "TEX0_A";
  HSD_TObjTevAlphaIn2[HSD_TObjTevAlphaIn2["TEX1_A"] = 69] = "TEX1_A";
  return HSD_TObjTevAlphaIn2;
})(HSD_TObjTevAlphaIn || {});
function HSD_LoadImageDesc(ctx2, buffer) {
  const view = buffer.createDataView();
  const imageDataOffs = view.getUint32(0);
  const width = view.getUint16(4);
  const height = view.getUint16(6);
  const format = view.getUint32(8);
  const mipmaps = view.getUint32(12);
  const minLOD = view.getFloat32(16);
  const maxLOD = view.getFloat32(20);
  const mipCount = 1;
  const data = HSD_LoadContext__ResolvePtr(ctx2, imageDataOffs, calcTextureSize(format, width, height));
  const offs = buffer.byteOffset;
  return { offs, format, width, height, mipCount, minLOD, maxLOD, data };
}
function HSD_LoadTlutDesc(ctx2, buffer) {
  const view = buffer.createDataView();
  const paletteDataOffs = view.getUint32(0);
  const paletteFormat = view.getUint32(4);
  const tlutName = view.getUint32(8);
  const numEntries = view.getUint16(12);
  const paletteData = HSD_LoadContext__ResolvePtr(ctx2, paletteDataOffs);
  const offs = buffer.byteOffset;
  return { offs, paletteFormat, paletteData };
}
function HSD_TObjLoadDesc(tobj, ctx2, buffer) {
  const view = buffer.createDataView();
  const nextSiblingOffs = view.getUint32(4);
  const animID = view.getUint32(8);
  const src = view.getUint32(12);
  const rotationX = view.getFloat32(16);
  const rotationY = view.getFloat32(20);
  const rotationZ = view.getFloat32(24);
  const rotation = import_gl_matrix3.vec3.fromValues(rotationX, rotationY, rotationZ);
  const scaleX = view.getFloat32(28);
  const scaleY = view.getFloat32(32);
  const scaleZ = view.getFloat32(36);
  const scale = import_gl_matrix3.vec3.fromValues(scaleX, scaleY, scaleZ);
  const translationX = view.getFloat32(40);
  const translationY = view.getFloat32(44);
  const translationZ = view.getFloat32(48);
  const translation = import_gl_matrix3.vec3.fromValues(translationX, translationY, translationZ);
  const wrapS = view.getUint32(52);
  const wrapT = view.getUint32(56);
  const repeatS = view.getUint8(60);
  const repeatT = view.getUint8(61);
  assert(repeatS > 0 && repeatT > 0);
  const flags = view.getUint32(64);
  const blending = view.getFloat32(68);
  const magFilt = view.getUint32(72);
  const imageDescOffs = view.getUint32(76);
  assert(imageDescOffs !== 0);
  const imageDesc = HSD_LoadContext__CacheImageDesc(ctx2, imageDescOffs);
  const tlutDescOffs = view.getUint32(80);
  const tlutDesc = HSD_LoadContext__CacheTlutDesc(ctx2, tlutDescOffs);
  const texLODDescOffs = view.getUint32(84);
  const tevDescOffs = view.getUint32(88);
  let tevDesc = null;
  if (tevDescOffs !== 0) {
    const tevBuffer = HSD_LoadContext__ResolvePtr(ctx2, tevDescOffs);
    const tevView = tevBuffer.createDataView();
    const colorOp = tevView.getUint8(0);
    const alphaOp = tevView.getUint8(1);
    const colorBias = tevView.getUint8(2);
    const alphaBias = tevView.getUint8(3);
    const colorScale = tevView.getUint8(4);
    const alphaScale = tevView.getUint8(5);
    const colorClamp = !!tevView.getUint8(6);
    const alphaClamp = !!tevView.getUint8(7);
    const colorA = tevView.getUint8(8);
    const colorB = tevView.getUint8(9);
    const colorC = tevView.getUint8(10);
    const colorD = tevView.getUint8(11);
    const alphaA = tevView.getUint8(12);
    const alphaB = tevView.getUint8(13);
    const alphaC = tevView.getUint8(14);
    const alphaD = tevView.getUint8(15);
    const constant = colorNewFromRGBA8(tevView.getUint32(16));
    const tev0 = colorNewFromRGBA8(tevView.getUint32(20));
    const tev1 = colorNewFromRGBA8(tevView.getUint32(24));
    const active = tevView.getUint32(28);
    const colorIn = [colorA, colorB, colorC, colorD];
    const alphaIn = [alphaA, alphaB, alphaC, alphaD];
    tevDesc = {
      colorOp,
      alphaOp,
      colorBias,
      alphaBias,
      colorScale,
      alphaScale,
      colorClamp,
      alphaClamp,
      colorIn,
      alphaIn,
      constant,
      tev0,
      tev1,
      active
    };
  }
  const minFilt = 5 /* LIN_MIP_LIN */;
  tobj.push({
    flags,
    animID,
    src,
    rotation,
    scale,
    translation,
    blending,
    wrapS,
    wrapT,
    repeatS,
    repeatT,
    minFilt,
    magFilt,
    imageDesc,
    tlutDesc,
    tevDesc
  });
  if (nextSiblingOffs !== 0)
    HSD_TObjLoadDesc(tobj, ctx2, HSD_LoadContext__ResolvePtr(ctx2, nextSiblingOffs));
}
function HSD_MObjLoadDesc(ctx2, buffer) {
  const view = buffer.createDataView();
  const renderMode = view.getUint32(4);
  const texDescOffs = view.getUint32(8);
  const tobj = [];
  if (texDescOffs !== 0)
    HSD_TObjLoadDesc(tobj, ctx2, HSD_LoadContext__ResolvePtr(ctx2, texDescOffs));
  const ambient = colorNewCopy(TransparentBlack);
  const diffuse = colorNewCopy(TransparentBlack);
  const specular = colorNewCopy(TransparentBlack);
  let alpha = 1;
  let shininess = 0;
  const matOffs = view.getUint32(12);
  assert(matOffs !== 0);
  if (matOffs !== 0) {
    const matBuffer = HSD_LoadContext__ResolvePtr(ctx2, matOffs);
    const matView = matBuffer.createDataView();
    colorFromRGBA8(ambient, matView.getUint32(0));
    colorFromRGBA8(diffuse, matView.getUint32(4));
    colorFromRGBA8(specular, matView.getUint32(8));
    alpha = matView.getFloat32(12);
    shininess = matView.getFloat32(16);
  }
  const renderDescOffs = view.getUint32(16);
  let peFlags = 0;
  let alphaRef0 = 0;
  let alphaRef1 = 0;
  let dstAlpha = 1;
  let type = 0 /* NONE */;
  let srcFactor = 1 /* ONE */;
  let dstFactor = 0 /* ZERO */;
  let logicOp = 0 /* CLEAR */;
  let zComp = 3 /* LEQUAL */;
  let alphaComp0 = 7 /* ALWAYS */;
  let alphaOp = 0 /* AND */;
  let alphaComp1 = 7 /* ALWAYS */;
  const peDescOffs = view.getUint32(20);
  if (peDescOffs !== 0) {
    const peBuffer = HSD_LoadContext__ResolvePtr(ctx2, peDescOffs);
    const peView = peBuffer.createDataView();
    peFlags = peView.getUint8(0);
    alphaRef0 = peView.getUint8(1);
    alphaRef1 = peView.getUint8(2);
    dstAlpha = peView.getUint8(3);
    type = peView.getUint8(4);
    srcFactor = peView.getUint8(5);
    dstFactor = peView.getUint8(6);
    logicOp = peView.getUint8(7);
    zComp = peView.getUint8(8);
    alphaComp0 = peView.getUint8(9);
    alphaOp = peView.getUint8(10);
    alphaComp1 = peView.getUint8(11);
  } else {
    type = !!(renderMode & 1073741824 /* XLU */) ? 1 /* BLEND */ : 0 /* NONE */;
    srcFactor = 4 /* SRCALPHA */;
    dstFactor = 5 /* INVSRCALPHA */;
    peFlags |= 16 /* ENABLE_COMPARE */;
    zComp = !!(renderMode & 134217728 /* ZMODE_ALWAYS */) ? 7 /* ALWAYS */ : 3 /* LEQUAL */;
    if (!(renderMode & 536870912 /* NO_ZUPDATE */))
      peFlags |= 32 /* ENABLE_ZUPDATE */;
    if (!(renderMode & 536870912 /* NO_ZUPDATE */) && !!(renderMode & 1073741824 /* XLU */)) {
      alphaComp0 = 4 /* GREATER */;
    } else {
      alphaComp0 = 7 /* ALWAYS */;
    }
  }
  const offs = buffer.byteOffset;
  return {
    offs,
    renderMode,
    tobj,
    // HSD_Material
    ambient,
    diffuse,
    specular,
    alpha,
    shininess,
    // HSD_PEDesc
    peFlags,
    alphaRef0,
    alphaRef1,
    dstAlpha,
    type,
    srcFactor,
    dstFactor,
    logicOp,
    zComp,
    alphaComp0,
    alphaOp,
    alphaComp1
  };
}
function runVertices(ctx2, vtxDescBuffer, dlBuffer) {
  const view = vtxDescBuffer.createDataView();
  const vatFormat = [];
  const vcd = [];
  const arrays = [];
  let idx = 0;
  while (true) {
    let attr = view.getUint32(idx + 0);
    if (attr === 255 /* NULL */)
      break;
    if (attr === 25 /* _NBT */)
      attr = 10 /* NRM */;
    const attrType = view.getUint32(idx + 4);
    const compCnt = view.getUint32(idx + 8);
    const compType = view.getUint32(idx + 12);
    const compShift = view.getUint8(idx + 16);
    const stride = view.getUint16(idx + 18);
    const arrayOffs = view.getUint32(idx + 20);
    vcd[attr] = { type: attrType };
    vatFormat[attr] = { compType, compCnt, compShift };
    if (attrType === 2 /* INDEX8 */ || attrType === 3 /* INDEX16 */)
      arrays[attr] = { buffer: HSD_LoadContext__ResolvePtr(ctx2, arrayOffs), offs: 0, stride };
    idx += 24;
  }
  const loader = compileVtxLoader(vatFormat, vcd);
  const loadedVertexLayout = loader.loadedVertexLayout;
  const loadedVertexData = loader.runVertices(arrays, dlBuffer);
  return { loadedVertexLayout, loadedVertexData };
}
function HSD_PObjLoadDesc(pobjs, ctx2, buffer) {
  const view = buffer.createDataView();
  const nextSiblingOffs = view.getUint32(4);
  const vtxDescListOffs = view.getUint32(8);
  const flags = view.getUint16(12);
  const nDisp = view.getUint16(14);
  const dispOffs = view.getUint32(16);
  const contentsOffs = view.getUint32(20);
  const { loadedVertexLayout, loadedVertexData } = runVertices(ctx2, HSD_LoadContext__ResolvePtr(ctx2, vtxDescListOffs), HSD_LoadContext__ResolvePtr(ctx2, dispOffs, nDisp * 32));
  const objType = flags & 12288 /* OBJTYPE_MASK */;
  if (objType === 0 /* OBJTYPE_SKIN */) {
    const jointReference = contentsOffs;
    pobjs.push({ flags, loadedVertexLayout, loadedVertexData, kind: "Rigid", jointReferenceID: jointReference });
  } else if (objType === 8192 /* OBJTYPE_ENVELOPE */) {
    const envelopeDesc = [];
    const mtxEnvArrOffs = contentsOffs;
    if (mtxEnvArrOffs !== 0) {
      const mtxEnvArrView = HSD_LoadContext__ResolvePtr(ctx2, mtxEnvArrOffs).createDataView();
      let mtxEnvArrIdx = 0;
      while (true) {
        const envArrOffs = mtxEnvArrView.getUint32(mtxEnvArrIdx + 0);
        if (envArrOffs === 0)
          break;
        const envArrView = HSD_LoadContext__ResolvePtr(ctx2, envArrOffs).createDataView();
        let envArrIdx = 0;
        const mtxEnv = [];
        while (true) {
          const jointReference = envArrView.getUint32(envArrIdx + 0);
          if (jointReference === 0)
            break;
          const weight = envArrView.getFloat32(envArrIdx + 4);
          envArrIdx += 8;
          mtxEnv.push({ jointReferenceID: jointReference, weight });
        }
        envelopeDesc.push(mtxEnv);
        mtxEnvArrIdx += 4;
      }
    }
    assert(envelopeDesc.length <= 10);
    pobjs.push({ flags, loadedVertexLayout, loadedVertexData, kind: "Envelope", envelopeDesc });
  } else if (objType === 4096 /* OBJTYPE_SHAPEANIM */) {
  } else {
    throw new Error("whoops");
  }
  if (nextSiblingOffs !== 0)
    HSD_PObjLoadDesc(pobjs, ctx2, HSD_LoadContext__ResolvePtr(ctx2, nextSiblingOffs));
}
function HSD_DObjLoadDesc(dobjs, ctx2, buffer) {
  const view = buffer.createDataView();
  const nextSiblingOffs = view.getUint32(4);
  const mobjOffs = view.getUint32(8);
  let mobj = null;
  if (mobjOffs !== 0)
    mobj = HSD_MObjLoadDesc(ctx2, HSD_LoadContext__ResolvePtr(ctx2, mobjOffs));
  const pobjOffs = view.getUint32(12);
  const pobj = [];
  if (pobjOffs !== 0)
    HSD_PObjLoadDesc(pobj, ctx2, HSD_LoadContext__ResolvePtr(ctx2, pobjOffs));
  dobjs.push({ mobj, pobj });
  if (nextSiblingOffs !== 0)
    HSD_DObjLoadDesc(dobjs, ctx2, HSD_LoadContext__ResolvePtr(ctx2, nextSiblingOffs));
}
function HSD_JObjLoadJointInternal(jobjs, ctx2, buffer) {
  const view = buffer.createDataView();
  const flags = view.getUint32(4);
  const firstChildOffs = view.getUint32(8);
  const nextSiblingOffs = view.getUint32(12);
  const contentsOffs = view.getUint32(16);
  if (!!(flags & 131072 /* USE_QUATERNION */))
    debugger;
  const rotationX = view.getFloat32(20);
  const rotationY = view.getFloat32(24);
  const rotationZ = view.getFloat32(28);
  const rotation = import_gl_matrix3.vec3.fromValues(rotationX, rotationY, rotationZ);
  const scaleX = view.getFloat32(32);
  const scaleY = view.getFloat32(36);
  const scaleZ = view.getFloat32(40);
  const scale = import_gl_matrix3.vec3.fromValues(scaleX, scaleY, scaleZ);
  const translationX = view.getFloat32(44);
  const translationY = view.getFloat32(48);
  const translationZ = view.getFloat32(52);
  const translation = import_gl_matrix3.vec3.fromValues(translationX, translationY, translationZ);
  const inverseBindPoseOffs = view.getUint32(56);
  const inverseBindPose = import_gl_matrix3.mat4.create();
  if (inverseBindPoseOffs !== 0) {
    const ibpView = HSD_LoadContext__ResolvePtr(ctx2, inverseBindPoseOffs).createDataView();
    const m00 = ibpView.getFloat32(0);
    const m01 = ibpView.getFloat32(4);
    const m02 = ibpView.getFloat32(8);
    const m03 = ibpView.getFloat32(12);
    const m10 = ibpView.getFloat32(16);
    const m11 = ibpView.getFloat32(20);
    const m12 = ibpView.getFloat32(24);
    const m13 = ibpView.getFloat32(28);
    const m20 = ibpView.getFloat32(32);
    const m21 = ibpView.getFloat32(36);
    const m22 = ibpView.getFloat32(40);
    const m23 = ibpView.getFloat32(44);
    import_gl_matrix3.mat4.set(
      inverseBindPose,
      m00,
      m10,
      m20,
      0,
      m01,
      m11,
      m21,
      0,
      m02,
      m12,
      m22,
      0,
      m03,
      m13,
      m23,
      1
    );
  }
  const children = [];
  if (firstChildOffs !== 0) {
    HSD_JObjLoadJointInternal(children, ctx2, HSD_LoadContext__ResolvePtr(ctx2, firstChildOffs));
  }
  const jointReferenceID = HSD_Archive__GetStructOffset(ctx2.archive, buffer);
  const base = { jointReferenceID, flags, rotation, scale, translation, inverseBindPose, children };
  if (contentsOffs === 0) {
    jobjs.push({ ...base, kind: "None" });
  } else if (!!(flags & 16384 /* SPLINE */)) {
  } else if (!!(flags & 32 /* PTCL */)) {
  } else {
    const dobj = [];
    HSD_DObjLoadDesc(dobj, ctx2, HSD_LoadContext__ResolvePtr(ctx2, contentsOffs));
    jobjs.push({ ...base, kind: "DObj", dobj });
  }
  if (nextSiblingOffs !== 0)
    HSD_JObjLoadJointInternal(jobjs, ctx2, HSD_LoadContext__ResolvePtr(ctx2, nextSiblingOffs));
}
function HSD_JObjLoadJoint(ctx2, buffer) {
  if (buffer === null)
    return null;
  const jobjs = [];
  HSD_JObjLoadJointInternal(jobjs, ctx2, buffer);
  assert(jobjs.length === 1);
  const jobj = jobjs[0];
  const imageDescs = ctx2.imageDescs;
  const tlutDescs = ctx2.tlutDescs;
  return { jobj, imageDescs, tlutDescs };
}
function HSD_FObjLoadKeyframes(ctx2, buffer, fracValue, fracSlope) {
  const view = buffer.createDataView();
  let dataIdx = 0;
  function parseValue(frac) {
    const fmt = frac >>> 5;
    const shift = frac & 31;
    let res;
    if (fmt === 0 /* FLOAT */) {
      assert(shift === 0);
      res = view.getFloat32(dataIdx + 0, true);
      dataIdx += 4;
    } else if (fmt === 1 /* S16 */) {
      res = view.getInt16(dataIdx + 0, true);
      dataIdx += 2;
    } else if (fmt === 2 /* U16 */) {
      res = view.getUint16(dataIdx + 0, true);
      dataIdx += 2;
    } else if (fmt === 3 /* S8 */) {
      res = view.getInt8(dataIdx + 0);
      dataIdx += 1;
    } else if (fmt === 4 /* U8 */) {
      res = view.getUint8(dataIdx + 0);
      dataIdx += 1;
    } else {
      throw new Error("whoops");
    }
    return res / (1 << shift);
  }
  function parseVLQ() {
    let byte = 128;
    let res = 0;
    for (let i = 0; !!(byte & 128); i++) {
      byte = view.getUint8(dataIdx++);
      res |= (byte & 127) << i * 7;
    }
    return res;
  }
  let p0 = 0, p1 = 0, d0 = 0, d1 = 0;
  let time = 0;
  let hasSLP = false;
  const keyframes = [];
  let op_intrp = 0 /* NONE */, duration = 0;
  while (dataIdx < buffer.byteLength) {
    const headerByte = parseVLQ();
    const op = headerByte & 15;
    let nbPack = (headerByte >>> 4) + 1;
    for (let i = 0; i < nbPack; i++) {
      if (op === 5 /* SLP */) {
        d0 = d1;
        d1 = parseValue(fracSlope);
        hasSLP = true;
        continue;
      }
      if (op === 1 /* CON */) {
        p0 = p1;
        p1 = parseValue(fracValue);
        if (!hasSLP) {
          d0 = d1;
          d1 = 0;
        }
      } else if (op === 2 /* LIN */) {
        p0 = p1;
        p1 = parseValue(fracValue);
        if (!hasSLP) {
          d0 = d1;
          d1 = 0;
        }
      } else if (op === 3 /* SPL0 */) {
        p0 = p1;
        p1 = parseValue(fracValue);
        d0 = d1;
        d1 = 0;
      } else if (op === 4 /* SPL */) {
        p0 = p1;
        p1 = parseValue(fracValue);
        d0 = d1;
        d1 = parseValue(fracSlope);
      } else if (op === 6 /* KEY */) {
        p0 = p1 = parseValue(fracValue);
      } else {
        debugger;
      }
      hasSLP = false;
      if (op_intrp === 1 /* CON */ || op_intrp === 6 /* KEY */) {
        keyframes.push({ kind: "Constant", time, p0 });
      } else if (op_intrp === 2 /* LIN */) {
        keyframes.push({ kind: "Linear", time, duration, p0, p1 });
      } else if (op_intrp === 3 /* SPL0 */ || op_intrp === 4 /* SPL */) {
        keyframes.push({ kind: "Hermite", time, duration, p0, p1, d0, d1 });
      } else if (op_intrp === 0 /* NONE */) {
      } else {
        debugger;
      }
      time += duration;
      duration = parseVLQ();
      op_intrp = op;
    }
  }
  return keyframes;
}
function HSD_FObjLoadDesc(fobj, ctx2, buffer) {
  const view = buffer.createDataView();
  const nextSiblingOffs = view.getUint32(0);
  const length = view.getUint32(4);
  const startFrame = view.getFloat32(8);
  const type = view.getUint8(12);
  const fracValue = view.getUint8(13);
  const fracSlope = view.getUint8(14);
  const dataOffs = view.getUint32(16);
  const dataBuf = HSD_LoadContext__ResolvePtr(ctx2, dataOffs, length);
  const keyframes = HSD_FObjLoadKeyframes(ctx2, dataBuf, fracValue, fracSlope);
  fobj.push({ type, keyframes });
  if (nextSiblingOffs !== 0)
    HSD_FObjLoadDesc(fobj, ctx2, HSD_LoadContext__ResolvePtr(ctx2, nextSiblingOffs));
}
function HSD_AObjLoadDesc(ctx2, buffer) {
  const view = buffer.createDataView();
  const flags = view.getUint32(0);
  const endFrame = view.getFloat32(4);
  const fobjDescOffs = view.getUint32(8);
  const objID = view.getUint32(12);
  const fobj = [];
  if (fobjDescOffs !== 0)
    HSD_FObjLoadDesc(fobj, ctx2, HSD_LoadContext__ResolvePtr(ctx2, fobjDescOffs));
  return { flags, endFrame, fobj, objID };
}
function HSD_AObjLoadAnimJointInternal(animJoints, ctx2, buffer) {
  const view = buffer.createDataView();
  const firstChildOffs = view.getUint32(0);
  const nextSiblingOffs = view.getUint32(4);
  const aobjDescOffs = view.getUint32(8);
  const robjAnimJointOffs = view.getUint32(12);
  const flags = view.getUint32(16);
  const children = [];
  if (firstChildOffs !== 0 && firstChildOffs !== 4294967295)
    HSD_AObjLoadAnimJointInternal(children, ctx2, HSD_LoadContext__ResolvePtr(ctx2, firstChildOffs));
  let aobj = null;
  if (aobjDescOffs !== 0)
    aobj = HSD_AObjLoadDesc(ctx2, HSD_LoadContext__ResolvePtr(ctx2, aobjDescOffs));
  animJoints.push({ children, aobj });
  if (nextSiblingOffs !== 0)
    HSD_AObjLoadAnimJointInternal(animJoints, ctx2, HSD_LoadContext__ResolvePtr(ctx2, nextSiblingOffs));
}
function HSD_AObjLoadAnimJoint(ctx2, buffer) {
  if (buffer === null)
    return null;
  const animJoints = [];
  HSD_AObjLoadAnimJointInternal(animJoints, ctx2, buffer);
  assert(animJoints.length === 1);
  const root = animJoints[0];
  return { root };
}
function HSD_AObjLoadTexAnim(texAnims, ctx2, buffer) {
  const view = buffer.createDataView();
  const nextSiblingOffs = view.getUint32(0);
  const animID = view.getUint32(4);
  const aobjDescOffs = view.getUint32(8);
  const imageDescTblOffs = view.getUint32(12);
  const tlutDescTblOffs = view.getUint32(16);
  const imageDescTblCount = view.getUint16(20);
  const tlutDescTblCount = view.getUint16(22);
  let aobj = null;
  if (aobj !== 0)
    aobj = HSD_AObjLoadDesc(ctx2, HSD_LoadContext__ResolvePtr(ctx2, aobjDescOffs));
  const imageDescs = [];
  const imageDescView = HSD_LoadContext__ResolvePtrNullable(ctx2, imageDescTblOffs)?.createDataView();
  if (imageDescView) {
    let imageDescTblIdx = 0;
    for (let i = 0; i < imageDescTblCount; i++) {
      const imageDescOffs = imageDescView.getUint32(imageDescTblIdx + 0);
      imageDescs.push(HSD_LoadImageDesc(ctx2, HSD_LoadContext__ResolvePtr(ctx2, imageDescOffs)));
      imageDescTblIdx += 4;
    }
  }
  const tlutDescs = [];
  const tlutDescView = HSD_LoadContext__ResolvePtrNullable(ctx2, tlutDescTblOffs)?.createDataView();
  let tlutDescTblIdx = 0;
  if (tlutDescView) {
    for (let i = 0; i < tlutDescTblCount; i++) {
      const tlutDescOffs = tlutDescView.getUint32(tlutDescTblIdx + 0);
      tlutDescs.push(HSD_LoadTlutDesc(ctx2, HSD_LoadContext__ResolvePtr(ctx2, tlutDescOffs)));
      tlutDescTblIdx += 4;
    }
  }
  texAnims.push({ animID, aobj, imageDescs, tlutDescs });
  if (nextSiblingOffs !== 0)
    HSD_AObjLoadTexAnim(texAnims, ctx2, HSD_LoadContext__ResolvePtr(ctx2, nextSiblingOffs));
}
function HSD_AObjLoadRenderAnim(ctx2, buffer) {
  return {};
}
function HSD_AObjLoadMatAnim(matAnims, ctx2, buffer) {
  const view = buffer.createDataView();
  const nextSiblingOffs = view.getUint32(0);
  const aobjDescOffs = view.getUint32(4);
  const texAnimOffs = view.getUint32(8);
  const renderAnimOffs = view.getUint32(12);
  let aobj = null;
  if (aobjDescOffs !== 0)
    aobj = HSD_AObjLoadDesc(ctx2, HSD_LoadContext__ResolvePtr(ctx2, aobjDescOffs));
  let texAnim = [];
  if (texAnimOffs !== 0)
    HSD_AObjLoadTexAnim(texAnim, ctx2, HSD_LoadContext__ResolvePtr(ctx2, texAnimOffs));
  let renderAnim = null;
  if (renderAnimOffs !== 0)
    renderAnim = HSD_AObjLoadRenderAnim(ctx2, HSD_LoadContext__ResolvePtr(ctx2, texAnimOffs));
  matAnims.push({ aobj, texAnim, renderAnim });
  if (nextSiblingOffs !== 0)
    HSD_AObjLoadMatAnim(matAnims, ctx2, HSD_LoadContext__ResolvePtr(ctx2, nextSiblingOffs));
}
function HSD_AObjLoadMatAnimJointInternal(matAnimJoints, ctx2, buffer) {
  const view = buffer.createDataView();
  const firstChildOffs = view.getUint32(0);
  const nextSiblingOffs = view.getUint32(4);
  const matAnimOffs = view.getUint32(8);
  const children = [];
  if (firstChildOffs !== 0 && firstChildOffs !== 4294967295)
    HSD_AObjLoadMatAnimJointInternal(children, ctx2, HSD_LoadContext__ResolvePtr(ctx2, firstChildOffs));
  let matAnim = [];
  if (matAnimOffs !== 0)
    HSD_AObjLoadMatAnim(matAnim, ctx2, HSD_LoadContext__ResolvePtr(ctx2, matAnimOffs));
  matAnimJoints.push({ children, matAnim });
  if (nextSiblingOffs !== 0)
    HSD_AObjLoadMatAnimJointInternal(matAnimJoints, ctx2, HSD_LoadContext__ResolvePtr(ctx2, nextSiblingOffs));
}
function HSD_AObjLoadMatAnimJoint(ctx2, buffer) {
  if (buffer === null)
    return null;
  const matAnimJoints = [];
  HSD_AObjLoadMatAnimJointInternal(matAnimJoints, ctx2, buffer);
  assert(matAnimJoints.length === 1);
  const root = matAnimJoints[0];
  return { root };
}

// extract-start-cue.ts
var file = process.argv[2] || "/private/tmp/IfAll.usd";
var out = process.argv[3] || "local-artwork/start-cue";
fs.mkdirSync(out, { recursive: true });
var b = fs.readFileSync(file);
var arc = HSD_ArchiveParse(new ArrayBufferSlice(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)));
var ctx = new HSD_LoadContext(arc);
var table = HSD_Archive_FindPublic(arc, "ScInfCnt_scene_models").createDataView();
var desc = arc.dataBuffer.subarray(table.getUint32(Number(process.argv[4] || 3) * 4)).createDataView();
var at = (p) => p ? arc.dataBuffer.subarray(p) : null;
var first = (p) => p ? arc.dataBuffer.createDataView().getUint32(p) : 0;
var model = HSD_JObjLoadJoint(ctx, at(desc.getUint32(0)));
var rows = [];
var textures = [];
async function walk(j) {
  const i = rows.length;
  rows.push({ i, flags: j.flags, translation: j.translation, rotation: j.rotation, scale: j.scale, children: j.children.length, meshes: j.dobj?.map((d) => ({ flags: d.mobj.renderMode, material: { ambient: d.mobj.ambient, diffuse: d.mobj.diffuse, alpha: d.mobj.alpha }, layout: d.pobj.map((p) => ({ vertices: Array.from(new Float32Array(p.loadedVertexData.vertexBuffers[0])), layout: p.loadedVertexLayout, indexFormat: p.loadedVertexData.indexFormat, indices: p.loadedVertexData.indexData?.byteLength, buffers: p.loadedVertexData.vertexBuffers?.map((b2) => b2.byteLength) })) })) });
  for (const [di, d] of (j.dobj || []).entries()) for (const [ti, t] of (d.mobj.tobj || []).entries()) {
    const im = t.imageDesc;
    if (!im) continue;
    const image = await decodeTexture({ data: im.data, format: im.format, width: im.width, height: im.height, paletteData: t.tlutDesc?.paletteData, paletteFormat: t.tlutDesc?.paletteFormat });
    const n = textures.length;
    fs.writeFileSync(out + "/" + n + ".rgba", image.pixels);
    textures.push({ n, joint: i, mesh: di, width: im.width, height: im.height, format: im.format, uv: { translation: t.translation, rotation: t.rotation, scale: t.scale, wrapS: t.wrapS, wrapT: t.wrapT } });
  }
  for (const c of j.children) await walk(c);
}
await walk(model.jobj);
var anim = HSD_AObjLoadAnimJoint(ctx, at(first(desc.getUint32(4))));
var mat = HSD_AObjLoadMatAnimJoint(ctx, at(first(desc.getUint32(8))));
var animatedTextures = [];
var mi = 0;
async function mw(j) {
  const joint = mi++;
  for (const [mesh, m] of (j.matAnim || []).entries()) for (const [slot, t] of (m.texAnim || []).entries()) for (const [index, im] of t.imageDescs.entries()) {
    const image = await decodeTexture({ data: im.data, format: im.format, width: im.width, height: im.height, paletteData: t.tlutDescs[index]?.paletteData, paletteFormat: t.tlutDescs[index]?.paletteFormat });
    const file2 = "anim-" + joint + "-" + mesh + "-" + slot + "-" + index;
    fs.writeFileSync(out + "/" + file2 + ".rgba", image.pixels);
    animatedTextures.push({ file: file2, joint, mesh, slot, index, width: im.width, height: im.height });
  }
  for (const c of j.children || []) await mw(c);
}
if (mat) await mw(mat.root);
fs.writeFileSync(out + "/source.json", JSON.stringify({ animatedTextures, source: "IfAll.usd / ScInfCnt_scene_models[" + (process.argv[4] || 3) + "]", rows, textures, anim, mat }, null, 2));
console.log(JSON.stringify({ rows: rows.length, textures, animFrames: anim?.root.aobj?.endFrame }));
