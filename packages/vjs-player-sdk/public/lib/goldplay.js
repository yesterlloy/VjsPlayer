/*! GoldPlay built @2020-4-20 6:19:43 PM */
(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory();
	else if(typeof define === 'function' && define.amd)
		define([], factory);
	else if(typeof exports === 'object')
		exports["GoldPlay"] = factory();
	else
		root["GoldPlay"] = factory();
})(window, function() {
return /******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 164);
/******/ })
/************************************************************************/
/******/ ([
/* 0 */
/***/ (function(module, exports) {

function _defineProperty(obj, key, value) {
  if (key in obj) {
    Object.defineProperty(obj, key, {
      value: value,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    obj[key] = value;
  }

  return obj;
}

module.exports = _defineProperty;

/***/ }),
/* 1 */
/***/ (function(module, exports) {

function _assertThisInitialized(self) {
  if (self === void 0) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }

  return self;
}

module.exports = _assertThisInitialized;

/***/ }),
/* 2 */
/***/ (function(module, exports) {

function _getPrototypeOf(o) {
  module.exports = _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) {
    return o.__proto__ || Object.getPrototypeOf(o);
  };
  return _getPrototypeOf(o);
}

module.exports = _getPrototypeOf;

/***/ }),
/* 3 */
/***/ (function(module, exports) {

function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}

module.exports = _classCallCheck;

/***/ }),
/* 4 */
/***/ (function(module, exports) {

function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, descriptor.key, descriptor);
  }
}

function _createClass(Constructor, protoProps, staticProps) {
  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
  if (staticProps) _defineProperties(Constructor, staticProps);
  return Constructor;
}

module.exports = _createClass;

/***/ }),
/* 5 */
/***/ (function(module, exports, __webpack_require__) {

var setPrototypeOf = __webpack_require__(48);

function _inherits(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function");
  }

  subClass.prototype = Object.create(superClass && superClass.prototype, {
    constructor: {
      value: subClass,
      writable: true,
      configurable: true
    }
  });
  if (superClass) setPrototypeOf(subClass, superClass);
}

module.exports = _inherits;

/***/ }),
/* 6 */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(11);

var assertThisInitialized = __webpack_require__(1);

function _possibleConstructorReturn(self, call) {
  if (call && (_typeof(call) === "object" || typeof call === "function")) {
    return call;
  }

  return assertThisInitialized(self);
}

module.exports = _possibleConstructorReturn;

/***/ }),
/* 7 */,
/* 8 */
/***/ (function(module, exports) {

function _taggedTemplateLiteral(strings, raw) {
  if (!raw) {
    raw = strings.slice(0);
  }

  return Object.freeze(Object.defineProperties(strings, {
    raw: {
      value: Object.freeze(raw)
    }
  }));
}

module.exports = _taggedTemplateLiteral;

/***/ }),
/* 9 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "c", function() { return Config; });
/* unused harmony export ERROR_STATE */
/* unused harmony export ERROR_TYPE */
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return BUFFER; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return AV_TIME_BASE_Q; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "d", function() { return READY; });
/* unused harmony export LIBFILES */
/**
 * @copyright: Copyright (C) 2019
 * @file Config.js
 * @desc
 * common config
 * @author Jarry
 */
// from webpack global variable 
// __ENV_MODEL__: "production" | "development" | "test"
var mode =  true ? "production" : undefined;
var Config = {
  projectName: 'GOLDPLAY',
  projectAbbreviation: 'GP',
  mode: mode,
  basePath: './',

  get distPath() {
    var path = '';

    if (this.mode == 'development') {
      path = '/dist/';
    } else if (this.mode == 'test') {
      path = '/dist/';
    }

    return path;
  },

  get libPath() {
    return this.distPath + 'lib/';
  },

  hideBarBoxTime: 300,
  speedList: [{
    name: '0.5X',
    value: 0.5
  }, {
    name: '1.0X',
    value: 1.0
  }, {
    name: '1.5X',
    value: 1.5
  }, {
    name: '2.0X',
    value: 2.0
  }, {
    name: '3.0X',
    value: 3.0
  }],
  playerMode: "VOD"
};
var BUFFER = {
  maxDuration: 15,
  maxSize: 1024 * 1000 * 1000,
  maxRetryCount: 3
};
var ERROR_STATE = {
  success: 100,
  fail: 200,
  pending: 300,
  reject: 400
};
var ERROR_TYPE = {
  /** Errors from the net util. */
  NETWORK: 1,

  /** Errors parsing the Manifest. */
  MANIFEST: 2,

  /** Errors parsing or processing audio or video streams. */
  MEDIA: 3,

  /** Errors parsing or processing data source. */
  DATA: 4,

  /** Errors while Mux encounter unexpected error.  */
  MUX: 5,

  /** Errors processing drm system. */
  DRM: 6
};
var AV_TIME_BASE_Q = 1 / 90000;
var READY = {
  READYBUFFERLENGTH: 1000,
  //the buffer max length, unit is millisecond
  MAXBUFFERLENGTH: 5000
};
var LIBFILES = ['ADTS.js', 'mux.js'];


/***/ }),
/* 10 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4);
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(0);
/* harmony import */ var _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _config_Config_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(9);




/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file Logger.js
 * @desc
 * logger tool
 * level: 3(error), 2(debug, warn, >2), 1(log, >1), 0(info, >0). the default is 0.
 * @author Jarry
 */


var _console = console || {};

var methodList = ['info', 'log', 'debug', 'warn', 'error']; // const methodList = Object.keys(_console)

function echo(fn, message) {
  if (_console[fn]) {
    if (this.disabled || this.level < 0) {
      return;
    }

    if (_config_Config_js__WEBPACK_IMPORTED_MODULE_3__[/* Config */ "c"].mode === 'production' && (fn !== 'error' || fn !== 'warn')) {
      return;
    }

    if (this.level === 1 && ['info'].includes(fn)) {
      return;
    }

    if (this.level === 2 && ['log', 'info'].includes(fn)) {
      return;
    }

    if (this.level > 2 && fn !== 'error') {
      return;
    }

    var time = new Date().toLocaleString();

    for (var _len = arguments.length, data = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) {
      data[_key - 2] = arguments[_key];
    }

    var arr = ["\x1B[32m".concat(message, "\x1B[39m")].concat(data, [time]);

    if (fn === 'error' || fn === 'warn') {
      arr = [message].concat(data, [time]);
    }

    if (typeof _console[fn] === 'function') {
      _console[fn].apply(_console, arr);
    }
  }
}
/**
 * 日志处理类
 * @usage
 * let logger = new Logger('文件名.js')
 * logger.log[info|error|warn]('方法', '动作', '数据1:', '数据结果1', '数据2:', '数据结果2', ...)
 */


var Logger = /*#__PURE__*/function () {
  function Logger(file) {
    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

    _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0___default()(this, Logger);

    _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2___default()(this, "prefix", _config_Config_js__WEBPACK_IMPORTED_MODULE_3__[/* Config */ "c"].projectName);

    _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2___default()(this, "joiner", '>');

    _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2___default()(this, "left", '[');

    _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2___default()(this, "right", ']');

    _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2___default()(this, "disabled", false);

    _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2___default()(this, "level", 0);

    Object.assign(this, options);

    if (typeof file == 'string') {
      this.file = file;
    } else if (file && file.constructor) {
      this.file = file.constructor.name;
    }
  }

  _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1___default()(Logger, [{
    key: "setDisabled",
    value: function setDisabled(isDisabled) {
      this.disabled = isDisabled;
    }
  }, {
    key: "setLevel",
    value: function setLevel(level) {
      this.level = level;
    }
  }], [{
    key: "get",
    value: function get(file, options) {
      return new Logger(file, options);
    }
  }]);

  return Logger;
}();

methodList.forEach(function (item) {
  Logger.prototype[item] = function (method, action) {
    action = action === undefined ? '' : this.joiner + action;
    var methodAction = this.left + method + action + this.right;
    var message = this.left + this.prefix + ' ' + this.file + this.right + methodAction;

    for (var _len2 = arguments.length, data = new Array(_len2 > 2 ? _len2 - 2 : 0), _key2 = 2; _key2 < _len2; _key2++) {
      data[_key2 - 2] = arguments[_key2];
    }

    echo.apply(this, [item, message].concat(data));
  };
});
/* harmony default export */ __webpack_exports__["a"] = (Logger);

/***/ }),
/* 11 */
/***/ (function(module, exports) {

function _typeof(obj) {
  "@babel/helpers - typeof";

  if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
    module.exports = _typeof = function _typeof(obj) {
      return typeof obj;
    };
  } else {
    module.exports = _typeof = function _typeof(obj) {
      return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
    };
  }

  return _typeof(obj);
}

module.exports = _typeof;

/***/ }),
/* 12 */,
/* 13 */,
/* 14 */,
/* 15 */,
/* 16 */,
/* 17 */,
/* 18 */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(74);


/***/ }),
/* 19 */,
/* 20 */,
/* 21 */,
/* 22 */,
/* 23 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return throwError; });
/* unused harmony export ThrowError */
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4);
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(0);
/* harmony import */ var _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _config_Config_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(9);




/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file ThrowError.js
 * @desc
 * display error with throw
 * @author Jarry
 */

var ERROR_TYPE = {
  eval: EvalError,
  range: RangeError,
  reference: ReferenceError,
  syntax: SyntaxError,
  type: TypeError,
  uri: URIError,
  default: Error
};

var ThrowError = /*#__PURE__*/function () {
  function ThrowError() {
    var type = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'default';
    var code = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1001;

    _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0___default()(this, ThrowError);

    _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2___default()(this, "type", '');

    _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2___default()(this, "errorName", 'DefaultError');

    _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2___default()(this, "code", null);

    _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2___default()(this, "message", '');

    _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2___default()(this, "stack", '');

    this.type = type;
    this.code = code;
    return this.throws.bind(this);
  }
  /**
   * throw error by type
   * @param {Error|string} e | message
   * @param  {...any} args 
   */


  _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1___default()(ThrowError, [{
    key: "throws",
    value: function throws(e) {
      var message = '';
      var Instance = Error;

      for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
        args[_key - 1] = arguments[_key];
      }

      if (e instanceof Error) {
        for (var type in ERROR_TYPE) {
          if (e instanceof ERROR_TYPE[type]) {
            this.errorName = ERROR_TYPE[type].name;
            Instance = e.constructor;
            break;
          }
        }

        this.stack = e.stack;

        if (args && args.splice) {
          message = args[0];
          args.splice(0, 1);
        }
      } else {
        message = e.toString();
      }

      this.message = "[".concat(_config_Config_js__WEBPACK_IMPORTED_MODULE_3__[/* Config */ "c"].projectName, " ERROR:") + this.type + "-" + this.code + "]" + message;

      try {
        throw new Instance(this.message, '[args]:', args);
      } catch (e) {
        this.stack = this.stack || e.stack;
        console.error(e, '[message]:', message, '[args]:', args);
      }
    }
  }]);

  return ThrowError;
}();

var instance = null;

var throwError = function () {
  if (!instance) {
    instance = new ThrowError();
  }

  return instance;
}();



/***/ }),
/* 24 */
/***/ (function(module, exports) {

function _classPrivateFieldGet(receiver, privateMap) {
  var descriptor = privateMap.get(receiver);

  if (!descriptor) {
    throw new TypeError("attempted to get private field on non-instance");
  }

  if (descriptor.get) {
    return descriptor.get.call(receiver);
  }

  return descriptor.value;
}

module.exports = _classPrivateFieldGet;

/***/ }),
/* 25 */,
/* 26 */,
/* 27 */
/***/ (function(module, exports, __webpack_require__) {

var setPrototypeOf = __webpack_require__(48);

var isNativeReflectConstruct = __webpack_require__(88);

function _construct(Parent, args, Class) {
  if (isNativeReflectConstruct()) {
    module.exports = _construct = Reflect.construct;
  } else {
    module.exports = _construct = function _construct(Parent, args, Class) {
      var a = [null];
      a.push.apply(a, args);
      var Constructor = Function.bind.apply(Parent, a);
      var instance = new Constructor();
      if (Class) setPrototypeOf(instance, Class.prototype);
      return instance;
    };
  }

  return _construct.apply(null, arguments);
}

module.exports = _construct;

/***/ }),
/* 28 */
/***/ (function(module, exports) {

function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
  try {
    var info = gen[key](arg);
    var value = info.value;
  } catch (error) {
    reject(error);
    return;
  }

  if (info.done) {
    resolve(value);
  } else {
    Promise.resolve(value).then(_next, _throw);
  }
}

function _asyncToGenerator(fn) {
  return function () {
    var self = this,
        args = arguments;
    return new Promise(function (resolve, reject) {
      var gen = fn.apply(self, args);

      function _next(value) {
        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
      }

      function _throw(err) {
        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
      }

      _next(undefined);
    });
  };
}

module.exports = _asyncToGenerator;

/***/ }),
/* 29 */
/***/ (function(module, exports) {

function _classPrivateFieldSet(receiver, privateMap, value) {
  var descriptor = privateMap.get(receiver);

  if (!descriptor) {
    throw new TypeError("attempted to set private field on non-instance");
  }

  if (descriptor.set) {
    descriptor.set.call(receiver, value);
  } else {
    if (!descriptor.writable) {
      throw new TypeError("attempted to set read only private field");
    }

    descriptor.value = value;
  }

  return value;
}

module.exports = _classPrivateFieldSet;

/***/ }),
/* 30 */,
/* 31 */,
/* 32 */,
/* 33 */,
/* 34 */
/***/ (function(module, exports, __webpack_require__) {

var getPrototypeOf = __webpack_require__(2);

var setPrototypeOf = __webpack_require__(48);

var isNativeFunction = __webpack_require__(89);

var construct = __webpack_require__(27);

function _wrapNativeSuper(Class) {
  var _cache = typeof Map === "function" ? new Map() : undefined;

  module.exports = _wrapNativeSuper = function _wrapNativeSuper(Class) {
    if (Class === null || !isNativeFunction(Class)) return Class;

    if (typeof Class !== "function") {
      throw new TypeError("Super expression must either be null or a function");
    }

    if (typeof _cache !== "undefined") {
      if (_cache.has(Class)) return _cache.get(Class);

      _cache.set(Class, Wrapper);
    }

    function Wrapper() {
      return construct(Class, arguments, getPrototypeOf(this).constructor);
    }

    Wrapper.prototype = Object.create(Class.prototype, {
      constructor: {
        value: Wrapper,
        enumerable: false,
        writable: true,
        configurable: true
      }
    });
    return setPrototypeOf(Wrapper, Class);
  };

  return _wrapNativeSuper(Class);
}

module.exports = _wrapNativeSuper;

/***/ }),
/* 35 */,
/* 36 */,
/* 37 */,
/* 38 */,
/* 39 */,
/* 40 */,
/* 41 */,
/* 42 */,
/* 43 */,
/* 44 */
/***/ (function(module, exports, __webpack_require__) {

function webpackBootstrapFunc (modules) {
/******/  // The module cache
/******/  var installedModules = {};

/******/  // The require function
/******/  function __webpack_require__(moduleId) {

/******/    // Check if module is in cache
/******/    if(installedModules[moduleId])
/******/      return installedModules[moduleId].exports;

/******/    // Create a new module (and put it into the cache)
/******/    var module = installedModules[moduleId] = {
/******/      i: moduleId,
/******/      l: false,
/******/      exports: {}
/******/    };

/******/    // Execute the module function
/******/    modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);

/******/    // Flag the module as loaded
/******/    module.l = true;

/******/    // Return the exports of the module
/******/    return module.exports;
/******/  }

/******/  // expose the modules object (__webpack_modules__)
/******/  __webpack_require__.m = modules;

/******/  // expose the module cache
/******/  __webpack_require__.c = installedModules;

/******/  // identity function for calling harmony imports with the correct context
/******/  __webpack_require__.i = function(value) { return value; };

/******/  // define getter function for harmony exports
/******/  __webpack_require__.d = function(exports, name, getter) {
/******/    if(!__webpack_require__.o(exports, name)) {
/******/      Object.defineProperty(exports, name, {
/******/        configurable: false,
/******/        enumerable: true,
/******/        get: getter
/******/      });
/******/    }
/******/  };

/******/  // define __esModule on exports
/******/  __webpack_require__.r = function(exports) {
/******/    Object.defineProperty(exports, '__esModule', { value: true });
/******/  };

/******/  // getDefaultExport function for compatibility with non-harmony modules
/******/  __webpack_require__.n = function(module) {
/******/    var getter = module && module.__esModule ?
/******/      function getDefault() { return module['default']; } :
/******/      function getModuleExports() { return module; };
/******/    __webpack_require__.d(getter, 'a', getter);
/******/    return getter;
/******/  };

/******/  // Object.prototype.hasOwnProperty.call
/******/  __webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };

/******/  // __webpack_public_path__
/******/  __webpack_require__.p = "/";

/******/  // on error function for async loading
/******/  __webpack_require__.oe = function(err) { console.error(err); throw err; };

  var f = __webpack_require__(__webpack_require__.s = ENTRY_MODULE)
  return f.default || f // try to call default if defined to also support babel esmodule exports
}

var moduleNameReqExp = '[\\.|\\-|\\+|\\w|\/|@]+'
var dependencyRegExp = '\\(\\s*(\/\\*.*?\\*\/)?\\s*.*?(' + moduleNameReqExp + ').*?\\)' // additional chars when output.pathinfo is true

// http://stackoverflow.com/a/2593661/130442
function quoteRegExp (str) {
  return (str + '').replace(/[.?*+^$[\]\\(){}|-]/g, '\\$&')
}

function isNumeric(n) {
  return !isNaN(1 * n); // 1 * n converts integers, integers as string ("123"), 1e3 and "1e3" to integers and strings to NaN
}

function getModuleDependencies (sources, module, queueName) {
  var retval = {}
  retval[queueName] = []

  var fnString = module.toString()
  var wrapperSignature = fnString.match(/^function\s?\w*\(\w+,\s*\w+,\s*(\w+)\)/)
  if (!wrapperSignature) return retval
  var webpackRequireName = wrapperSignature[1]

  // main bundle deps
  var re = new RegExp('(\\\\n|\\W)' + quoteRegExp(webpackRequireName) + dependencyRegExp, 'g')
  var match
  while ((match = re.exec(fnString))) {
    if (match[3] === 'dll-reference') continue
    retval[queueName].push(match[3])
  }

  // dll deps
  re = new RegExp('\\(' + quoteRegExp(webpackRequireName) + '\\("(dll-reference\\s(' + moduleNameReqExp + '))"\\)\\)' + dependencyRegExp, 'g')
  while ((match = re.exec(fnString))) {
    if (!sources[match[2]]) {
      retval[queueName].push(match[1])
      sources[match[2]] = __webpack_require__(match[1]).m
    }
    retval[match[2]] = retval[match[2]] || []
    retval[match[2]].push(match[4])
  }

  // convert 1e3 back to 1000 - this can be important after uglify-js converted 1000 to 1e3
  var keys = Object.keys(retval);
  for (var i = 0; i < keys.length; i++) {
    for (var j = 0; j < retval[keys[i]].length; j++) {
      if (isNumeric(retval[keys[i]][j])) {
        retval[keys[i]][j] = 1 * retval[keys[i]][j];
      }
    }
  }

  return retval
}

function hasValuesInQueues (queues) {
  var keys = Object.keys(queues)
  return keys.reduce(function (hasValues, key) {
    return hasValues || queues[key].length > 0
  }, false)
}

function getRequiredModules (sources, moduleId) {
  var modulesQueue = {
    main: [moduleId]
  }
  var requiredModules = {
    main: []
  }
  var seenModules = {
    main: {}
  }

  while (hasValuesInQueues(modulesQueue)) {
    var queues = Object.keys(modulesQueue)
    for (var i = 0; i < queues.length; i++) {
      var queueName = queues[i]
      var queue = modulesQueue[queueName]
      var moduleToCheck = queue.pop()
      seenModules[queueName] = seenModules[queueName] || {}
      if (seenModules[queueName][moduleToCheck] || !sources[queueName][moduleToCheck]) continue
      seenModules[queueName][moduleToCheck] = true
      requiredModules[queueName] = requiredModules[queueName] || []
      requiredModules[queueName].push(moduleToCheck)
      var newModules = getModuleDependencies(sources, sources[queueName][moduleToCheck], queueName)
      var newModulesKeys = Object.keys(newModules)
      for (var j = 0; j < newModulesKeys.length; j++) {
        modulesQueue[newModulesKeys[j]] = modulesQueue[newModulesKeys[j]] || []
        modulesQueue[newModulesKeys[j]] = modulesQueue[newModulesKeys[j]].concat(newModules[newModulesKeys[j]])
      }
    }
  }

  return requiredModules
}

module.exports = function (moduleId, options) {
  options = options || {}
  var sources = {
    main: __webpack_require__.m
  }

  var requiredModules = options.all ? { main: Object.keys(sources.main) } : getRequiredModules(sources, moduleId)

  var src = ''

  Object.keys(requiredModules).filter(function (m) { return m !== 'main' }).forEach(function (module) {
    var entryModule = 0
    while (requiredModules[module][entryModule]) {
      entryModule++
    }
    requiredModules[module].push(entryModule)
    sources[module][entryModule] = '(function(module, exports, __webpack_require__) { module.exports = __webpack_require__; })'
    src = src + 'var ' + module + ' = (' + webpackBootstrapFunc.toString().replace('ENTRY_MODULE', JSON.stringify(entryModule)) + ')({' + requiredModules[module].map(function (id) { return '' + JSON.stringify(id) + ': ' + sources[module][id].toString() }).join(',') + '});\n'
  })

  src = src + 'new ((' + webpackBootstrapFunc.toString().replace('ENTRY_MODULE', JSON.stringify(moduleId)) + ')({' + requiredModules.main.map(function (id) { return '' + JSON.stringify(id) + ': ' + sources.main[id].toString() }).join(',') + '}))(self);'

  var blob = new window.Blob([src], { type: 'text/javascript' })
  if (options.bare) { return blob }

  var URL = window.URL || window.webkitURL || window.mozURL || window.msURL

  var workerUrl = URL.createObjectURL(blob)
  var worker = new window.Worker(workerUrl)
  worker.objectURL = workerUrl

  return worker
}


/***/ }),
/* 45 */
/***/ (function(module, exports, __webpack_require__) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;(function(root, factory) {
  if (true) {
    !(__WEBPACK_AMD_DEFINE_ARRAY__ = [], __WEBPACK_AMD_DEFINE_FACTORY__ = (factory),
				__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
				(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
				__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
  } else {}
}(this, function() {
/**
 * Global dependencies.
 * @global {Object} document - DOM
 */

var devnull = function() {},
    bundleIdCache = {},
    bundleResultCache = {},
    bundleCallbackQueue = {};


/**
 * Subscribe to bundle load event.
 * @param {string[]} bundleIds - Bundle ids
 * @param {Function} callbackFn - The callback function
 */
function subscribe(bundleIds, callbackFn) {
  // listify
  bundleIds = bundleIds.push ? bundleIds : [bundleIds];

  var depsNotFound = [],
      i = bundleIds.length,
      numWaiting = i,
      fn,
      bundleId,
      r,
      q;

  // define callback function
  fn = function (bundleId, pathsNotFound) {
    if (pathsNotFound.length) depsNotFound.push(bundleId);

    numWaiting--;
    if (!numWaiting) callbackFn(depsNotFound);
  };

  // register callback
  while (i--) {
    bundleId = bundleIds[i];

    // execute callback if in result cache
    r = bundleResultCache[bundleId];
    if (r) {
      fn(bundleId, r);
      continue;
    }

    // add to callback queue
    q = bundleCallbackQueue[bundleId] = bundleCallbackQueue[bundleId] || [];
    q.push(fn);
  }
}


/**
 * Publish bundle load event.
 * @param {string} bundleId - Bundle id
 * @param {string[]} pathsNotFound - List of files not found
 */
function publish(bundleId, pathsNotFound) {
  // exit if id isn't defined
  if (!bundleId) return;

  var q = bundleCallbackQueue[bundleId];

  // cache result
  bundleResultCache[bundleId] = pathsNotFound;

  // exit if queue is empty
  if (!q) return;

  // empty callback queue
  while (q.length) {
    q[0](bundleId, pathsNotFound);
    q.splice(0, 1);
  }
}


/**
 * Execute callbacks.
 * @param {Object or Function} args - The callback args
 * @param {string[]} depsNotFound - List of dependencies not found
 */
function executeCallbacks(args, depsNotFound) {
  // accept function as argument
  if (args.call) args = {success: args};

  // success and error callbacks
  if (depsNotFound.length) (args.error || devnull)(depsNotFound);
  else (args.success || devnull)(args);
}


/**
 * Load individual file.
 * @param {string} path - The file path
 * @param {Function} callbackFn - The callback function
 */
function loadFile(path, callbackFn, args, numTries) {
  var doc = document,
      async = args.async,
      maxTries = (args.numRetries || 0) + 1,
      beforeCallbackFn = args.before || devnull,
      pathname = path.replace(/[\?|#].*$/, ''),
      pathStripped = path.replace(/^(css|img)!/, ''),
      isLegacyIECss,
      e;

  numTries = numTries || 0;

  if (/(^css!|\.css$)/.test(pathname)) {
    // css
    e = doc.createElement('link');
    e.rel = 'stylesheet';
    e.href = pathStripped;

    // tag IE9+
    isLegacyIECss = 'hideFocus' in e;

    // use preload in IE Edge (to detect load errors)
    if (isLegacyIECss && e.relList) {
      isLegacyIECss = 0;
      e.rel = 'preload';
      e.as = 'style';
    }
  } else if (/(^img!|\.(png|gif|jpg|svg|webp)$)/.test(pathname)) {
    // image
    e = doc.createElement('img');
    e.src = pathStripped;    
  } else {
    // javascript
    e = doc.createElement('script');
    e.src = path;
    e.async = async === undefined ? true : async;
  }

  e.onload = e.onerror = e.onbeforeload = function (ev) {
    var result = ev.type[0];

    // treat empty stylesheets as failures to get around lack of onerror
    // support in IE9-11
    if (isLegacyIECss) {
      try {
        if (!e.sheet.cssText.length) result = 'e';
      } catch (x) {
        // sheets objects created from load errors don't allow access to
        // `cssText` (unless error is Code:18 SecurityError)
        if (x.code != 18) result = 'e';
      }
    }

    // handle retries in case of load failure
    if (result == 'e') {
      // increment counter
      numTries += 1;

      // exit function and try again
      if (numTries < maxTries) {
        return loadFile(path, callbackFn, args, numTries);
      }
    } else if (e.rel == 'preload' && e.as == 'style') {
      // activate preloaded stylesheets
      return e.rel = 'stylesheet'; // jshint ignore:line
    }
    
    // execute callback
    callbackFn(path, result, ev.defaultPrevented);
  };

  // add to document (unless callback returns `false`)
  if (beforeCallbackFn(path, e) !== false) doc.head.appendChild(e);
}


/**
 * Load multiple files.
 * @param {string[]} paths - The file paths
 * @param {Function} callbackFn - The callback function
 */
function loadFiles(paths, callbackFn, args) {
  // listify paths
  paths = paths.push ? paths : [paths];

  var numWaiting = paths.length,
      x = numWaiting,
      pathsNotFound = [],
      fn,
      i;

  // define callback function
  fn = function(path, result, defaultPrevented) {
    // handle error
    if (result == 'e') pathsNotFound.push(path);

    // handle beforeload event. If defaultPrevented then that means the load
    // will be blocked (ex. Ghostery/ABP on Safari)
    if (result == 'b') {
      if (defaultPrevented) pathsNotFound.push(path);
      else return;
    }

    numWaiting--;
    if (!numWaiting) callbackFn(pathsNotFound);
  };

  // load scripts
  for (i=0; i < x; i++) loadFile(paths[i], fn, args);
}


/**
 * Initiate script load and register bundle.
 * @param {(string|string[])} paths - The file paths
 * @param {(string|Function|Object)} [arg1] - The (1) bundleId or (2) success
 *   callback or (3) object literal with success/error arguments, numRetries,
 *   etc.
 * @param {(Function|Object)} [arg2] - The (1) success callback or (2) object
 *   literal with success/error arguments, numRetries, etc.
 */
function loadjs(paths, arg1, arg2) {
  var bundleId,
      args;

  // bundleId (if string)
  if (arg1 && arg1.trim) bundleId = arg1;

  // args (default is {})
  args = (bundleId ? arg2 : arg1) || {};

  // throw error if bundle is already defined
  if (bundleId) {
    if (bundleId in bundleIdCache) {
      throw "LoadJS";
    } else {
      bundleIdCache[bundleId] = true;
    }
  }

  function loadFn(resolve, reject) {
    loadFiles(paths, function (pathsNotFound) {
      // execute callbacks
      executeCallbacks(args, pathsNotFound);
      
      // resolve Promise
      if (resolve) {
        executeCallbacks({success: resolve, error: reject}, pathsNotFound);
      }

      // publish bundle load event
      publish(bundleId, pathsNotFound);
    }, args);
  }
  
  if (args.returnPromise) return new Promise(loadFn);
  else loadFn();
}


/**
 * Execute callbacks when dependencies have been satisfied.
 * @param {(string|string[])} deps - List of bundle ids
 * @param {Object} args - success/error arguments
 */
loadjs.ready = function ready(deps, args) {
  // subscribe to bundle load event
  subscribe(deps, function (depsNotFound) {
    // execute callbacks
    executeCallbacks(args, depsNotFound);
  });

  return loadjs;
};


/**
 * Manually satisfy bundle dependencies.
 * @param {string} bundleId - The bundle id
 */
loadjs.done = function done(bundleId) {
  publish(bundleId, []);
};


/**
 * Reset loadjs dependencies statuses
 */
loadjs.reset = function reset() {
  bundleIdCache = {};
  bundleResultCache = {};
  bundleCallbackQueue = {};
};


/**
 * Determine if bundle has already been defined
 * @param String} bundleId - The bundle id
 */
loadjs.isDefined = function isDefined(bundleId) {
  return bundleId in bundleIdCache;
};


// export
return loadjs;

}));


/***/ }),
/* 46 */,
/* 47 */,
/* 48 */
/***/ (function(module, exports) {

function _setPrototypeOf(o, p) {
  module.exports = _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) {
    o.__proto__ = p;
    return o;
  };

  return _setPrototypeOf(o, p);
}

module.exports = _setPrototypeOf;

/***/ }),
/* 49 */
/***/ (function(module, exports) {

(function() {
  "use strict";

  /**
   * Create a YUVCanvas and attach it to an HTML5 canvas element.
   *
   * This will take over the drawing context of the canvas and may turn
   * it into a WebGL 3d canvas if possible. Do not attempt to use the
   * drawing context directly after this.
   *
   * @param {HTMLCanvasElement} canvas - HTML canvas element to attach to
   * @param {YUVCanvasOptions} options - map of options
   * @throws exception if WebGL requested but unavailable
   * @constructor
   * @abstract
   */
  function FrameSink(canvas, options) {
    throw new Error('abstract');
  }

  /**
   * Draw a single YUV frame on the underlying canvas, converting to RGB.
   * If necessary the canvas will be resized to the optimal pixel size
   * for the given buffer's format.
   *
   * @param {YUVBuffer} buffer - the YUV buffer to draw
   * @see {@link https://www.npmjs.com/package/yuv-buffer|yuv-buffer} for format
   */
  FrameSink.prototype.drawFrame = function(buffer) {
    throw new Error('abstract');
  };

  /**
   * Clear the canvas using appropriate underlying 2d or 3d context.
   */
  FrameSink.prototype.clear = function() {
    throw new Error('abstract');
  };

  module.exports = FrameSink;

})();


/***/ }),
/* 50 */,
/* 51 */,
/* 52 */,
/* 53 */,
/* 54 */,
/* 55 */,
/* 56 */,
/* 57 */,
/* 58 */,
/* 59 */,
/* 60 */
/***/ (function(module, exports, __webpack_require__) {

/**
 * @file: index.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 * @description module entry.
 */
/* eslint-env commonjs */
module.exports = __webpack_require__(129).default;


/***/ }),
/* 61 */
/***/ (function(module, exports) {

/*
Copyright (c) 2014-2016 Brion Vibber <brion@pobox.com>

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
MPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
ONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/

/**
 * Represents metadata about a YUV frame format.
 * @typedef {Object} YUVFormat
 * @property {number} width - width of encoded frame in luma pixels
 * @property {number} height - height of encoded frame in luma pixels
 * @property {number} chromaWidth - width of encoded frame in chroma pixels
 * @property {number} chromaHeight - height of encoded frame in chroma pixels
 * @property {number} cropLeft - upper-left X coordinate of visible crop region, in luma pixels
 * @property {number} cropTop - upper-left Y coordinate of visible crop region, in luma pixels
 * @property {number} cropWidth - width of visible crop region, in luma pixels
 * @property {number} cropHeight - height of visible crop region, in luma pixels
 * @property {number} displayWidth - final display width of visible region, in luma pixels
 * @property {number} displayHeight - final display height of visible region, in luma pixels
 */

/**
 * Represents underlying image data for a single luma or chroma plane.
 * Cannot be interpreted without the format data from a frame buffer.
 * @typedef {Object} YUVPlane
 * @property {Uint8Array} bytes - typed array containing image data bytes
 * @property {number} stride - byte distance between rows in data
 */

/**
 * Represents a YUV image frame buffer, with enough format information
 * to interpret the data usefully. Buffer objects use generic objects
 * under the hood and can be transferred between worker threads using
 * the structured clone algorithm.
 *
 * @typedef {Object} YUVFrame
 * @property {YUVFormat} format
 * @property {YUVPlane} y
 * @property {YUVPlane} u
 * @property {YUVPlane} v
 */

/**
 * Holder namespace for utility functions and constants related to
 * YUV frame and plane buffers.
 *
 * @namespace
 */
var YUVBuffer = {
  /**
   * Validate a plane dimension
   * @param {number} dim - vertical or horizontal dimension
   * @throws exception on zero, negative, or non-integer value
   */
  validateDimension: function(dim) {
    if (dim <= 0 || dim !== (dim | 0)) {
      throw 'YUV plane dimensions must be a positive integer';
    }
  },

  /**
   * Validate a plane offset
   * @param {number} dim - vertical or horizontal dimension
   * @throws exception on negative or non-integer value
   */
  validateOffset: function(dim) {
    if (dim < 0 || dim !== (dim | 0)) {
      throw 'YUV plane offsets must be a non-negative integer';
    }
  },

  /**
   * Validate and fill out a YUVFormat object structure.
   *
   * At least width and height fields are required; other fields will be
   * derived if left missing or empty:
   * - chromaWidth and chromaHeight will be copied from width and height as for a 4:4:4 layout
   * - cropLeft and cropTop will be 0
   * - cropWidth and cropHeight will be set to whatever of the frame is visible after cropTop and cropLeft are applied
   * - displayWidth and displayHeight will be set to cropWidth and cropHeight.
   *
   * @param {YUVFormat} fields - input fields, must include width and height.
   * @returns {YUVFormat} - validated structure, with all derivable fields filled out.
   * @throws exception on invalid fields or missing width/height
   */
  format: function(fields) {
    var width = fields.width,
      height = fields.height,
      chromaWidth = fields.chromaWidth || width,
      chromaHeight = fields.chromaHeight || height,
      cropLeft = fields.cropLeft || 0,
      cropTop = fields.cropTop || 0,
      cropWidth = fields.cropWidth || width - cropLeft,
      cropHeight = fields.cropHeight || height - cropTop,
      displayWidth = fields.displayWidth || cropWidth,
      displayHeight = fields.displayHeight || cropHeight;
    this.validateDimension(width);
    this.validateDimension(height);
    this.validateDimension(chromaWidth);
    this.validateDimension(chromaHeight);
    this.validateOffset(cropLeft);
    this.validateOffset(cropTop);
    this.validateDimension(cropWidth);
    this.validateDimension(cropHeight);
    this.validateDimension(displayWidth);
    this.validateDimension(displayHeight);
    return {
      width: width,
      height: height,
      chromaWidth: chromaWidth,
      chromaHeight: chromaHeight,
      cropLeft: cropLeft,
      cropTop: cropTop,
      cropWidth: cropWidth,
      cropHeight: cropHeight,
      displayWidth: displayWidth,
      displayHeight: displayHeight
    };
  },

  /**
   * Allocate a new YUVPlane object of the given size.
   * @param {number} stride - byte distance between rows
   * @param {number} rows - number of rows to allocate
   * @returns {YUVPlane} - freshly allocated planar buffer
   */
  allocPlane: function(stride, rows) {
    YUVBuffer.validateDimension(stride);
    YUVBuffer.validateDimension(rows);
    return {
      bytes: new Uint8Array(stride * rows),
      stride: stride
    }
  },

  /**
   * Pick a suitable stride for a custom-allocated thingy
   * @param {number} width - width in bytes
   * @returns {number} - new width in bytes at least as large
   * @throws exception on invalid input width
   */
  suitableStride: function(width) {
    YUVBuffer.validateDimension(width);
    var alignment = 4,
      remainder = width % alignment;
    if (remainder == 0) {
      return width;
    } else {
      return width + (alignment - remainder);
    }
  },

  /**
   * Allocate or extract a YUVPlane object from given dimensions/source.
   * @param {number} width - width in pixels
   * @param {number} height - height in pixels
   * @param {Uint8Array} source - input byte array; optional (will create empty buffer if missing)
   * @param {number} stride - row length in bytes; optional (will create a default if missing)
   * @param {number} offset - offset into source array to extract; optional (will start at 0 if missing)
   * @returns {YUVPlane} - freshly allocated planar buffer
   */
  allocPlane: function(width, height, source, stride, offset) {
    var size, bytes;

    this.validateDimension(width);
    this.validateDimension(height);

    offset = offset || 0;

    stride = stride || this.suitableStride(width);
    this.validateDimension(stride);
    if (stride < width) {
      throw "Invalid input stride for YUV plane; must be larger than width";
    }

    size = stride * height;

    if (source) {
      if (source.length - offset < size) {
        throw "Invalid input buffer for YUV plane; must be large enough for stride times height";
      }
      bytes = source.slice(offset, offset + size);
    } else {
      bytes = new Uint8Array(size);
      stride = stride || this.suitableStride(width);
    }

    return {
      bytes: bytes,
      stride: stride
    };
  },

  /**
   * Allocate a new YUVPlane object big enough for a luma plane in the given format
   * @param {YUVFormat} format - target frame format
   * @param {Uint8Array} source - input byte array; optional (will create empty buffer if missing)
   * @param {number} stride - row length in bytes; optional (will create a default if missing)
   * @param {number} offset - offset into source array to extract; optional (will start at 0 if missing)
   * @returns {YUVPlane} - freshly allocated planar buffer
   */
  lumaPlane: function(format, source, stride, offset) {
    return this.allocPlane(format.width, format.height, source, stride, offset);
  },

  /**
   * Allocate a new YUVPlane object big enough for a chroma plane in the given format,
   * optionally copying data from an existing buffer.
   *
   * @param {YUVFormat} format - target frame format
   * @param {Uint8Array} source - input byte array; optional (will create empty buffer if missing)
   * @param {number} stride - row length in bytes; optional (will create a default if missing)
   * @param {number} offset - offset into source array to extract; optional (will start at 0 if missing)
   * @returns {YUVPlane} - freshly allocated planar buffer
   */
  chromaPlane: function(format, source, stride, offset) {
    return this.allocPlane(format.chromaWidth, format.chromaHeight, source, stride, offset);
  },

  /**
   * Allocate a new YUVFrame object big enough for the given format
   * @param {YUVFormat} format - target frame format
   * @param {YUVPlane} y - optional Y plane; if missing, fresh one will be allocated
   * @param {YUVPlane} u - optional U plane; if missing, fresh one will be allocated
   * @param {YUVPlane} v - optional V plane; if missing, fresh one will be allocated
   * @returns {YUVFrame} - freshly allocated frame buffer
   */
  frame: function(format, y, u, v) {
    y = y || this.lumaPlane(format);
    u = u || this.chromaPlane(format);
    v = v || this.chromaPlane(format);
    return {
      format: format,
      y: y,
      u: u,
      v: v
    }
  },

  /**
   * Duplicate a plane using new buffer memory.
   * @param {YUVPlane} plane - input plane to copy
   * @returns {YUVPlane} - freshly allocated and filled planar buffer
   */
  copyPlane: function(plane) {
    return {
      bytes: plane.bytes.slice(),
      stride: plane.stride
    };
  },

  /**
   * Duplicate a frame using new buffer memory.
   * @param {YUVFrame} frame - input frame to copyFrame
   * @returns {YUVFrame} - freshly allocated and filled frame buffer
   */
  copyFrame: function(frame) {
    return {
      format: frame.format,
      y: this.copyPlane(frame.y),
      u: this.copyPlane(frame.u),
      v: this.copyPlane(frame.v)
    }
  },

  /**
   * List the backing buffers for the frame's planes for transfer between
   * threads via Worker.postMessage.
   * @param {YUVFrame} frame - input frame
   * @returns {Array} - list of transferable objects
   */
  transferables: function(frame) {
    return [frame.y.bytes.buffer, frame.u.bytes.buffer, frame.v.bytes.buffer];
  }
};

module.exports = YUVBuffer;


/***/ }),
/* 62 */
/***/ (function(module, exports, __webpack_require__) {

var arrayWithHoles = __webpack_require__(96);

var iterableToArrayLimit = __webpack_require__(97);

var unsupportedIterableToArray = __webpack_require__(98);

var nonIterableRest = __webpack_require__(100);

function _slicedToArray(arr, i) {
  return arrayWithHoles(arr) || iterableToArrayLimit(arr, i) || unsupportedIterableToArray(arr, i) || nonIterableRest();
}

module.exports = _slicedToArray;

/***/ }),
/* 63 */,
/* 64 */,
/* 65 */,
/* 66 */,
/* 67 */,
/* 68 */,
/* 69 */,
/* 70 */,
/* 71 */,
/* 72 */,
/* 73 */
/***/ (function(module, exports, __webpack_require__) {

/*
Copyright (c) 2014-2016 Brion Vibber <brion@pobox.com>

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
MPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
(function() {
  "use strict";

  var FrameSink = __webpack_require__(49),
    SoftwareFrameSink = __webpack_require__(90),
    WebGLFrameSink = __webpack_require__(93);

  /**
   * @typedef {Object} YUVCanvasOptions
   * @property {boolean} webGL - Whether to use WebGL to draw to the canvas and accelerate color space conversion. If left out, defaults to auto-detect.
   */

  var YUVCanvas = {
    FrameSink: FrameSink,

    SoftwareFrameSink: SoftwareFrameSink,

    WebGLFrameSink: WebGLFrameSink,

    /**
     * Attach a suitable FrameSink instance to an HTML5 canvas element.
     *
     * This will take over the drawing context of the canvas and may turn
     * it into a WebGL 3d canvas if possible. Do not attempt to use the
     * drawing context directly after this.
     *
     * @param {HTMLCanvasElement} canvas - HTML canvas element to attach to
     * @param {YUVCanvasOptions} options - map of options
     * @returns {FrameSink} - instance of suitable subclass.
     */
    attach: function(canvas, options) {
      options = options || {};
      var webGL = ('webGL' in options) ? options.webGL : WebGLFrameSink.isAvailable();
      if (webGL) {
        return new WebGLFrameSink(canvas, options);
      } else {
        return new SoftwareFrameSink(canvas, options);
      }
    }
  };

  module.exports = YUVCanvas;
})();


/***/ }),
/* 74 */
/***/ (function(module, exports, __webpack_require__) {

/**
 * Copyright (c) 2014-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

var runtime = (function (exports) {
  "use strict";

  var Op = Object.prototype;
  var hasOwn = Op.hasOwnProperty;
  var undefined; // More compressible than void 0.
  var $Symbol = typeof Symbol === "function" ? Symbol : {};
  var iteratorSymbol = $Symbol.iterator || "@@iterator";
  var asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator";
  var toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag";

  function wrap(innerFn, outerFn, self, tryLocsList) {
    // If outerFn provided and outerFn.prototype is a Generator, then outerFn.prototype instanceof Generator.
    var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator;
    var generator = Object.create(protoGenerator.prototype);
    var context = new Context(tryLocsList || []);

    // The ._invoke method unifies the implementations of the .next,
    // .throw, and .return methods.
    generator._invoke = makeInvokeMethod(innerFn, self, context);

    return generator;
  }
  exports.wrap = wrap;

  // Try/catch helper to minimize deoptimizations. Returns a completion
  // record like context.tryEntries[i].completion. This interface could
  // have been (and was previously) designed to take a closure to be
  // invoked without arguments, but in all the cases we care about we
  // already have an existing method we want to call, so there's no need
  // to create a new function object. We can even get away with assuming
  // the method takes exactly one argument, since that happens to be true
  // in every case, so we don't have to touch the arguments object. The
  // only additional allocation required is the completion record, which
  // has a stable shape and so hopefully should be cheap to allocate.
  function tryCatch(fn, obj, arg) {
    try {
      return { type: "normal", arg: fn.call(obj, arg) };
    } catch (err) {
      return { type: "throw", arg: err };
    }
  }

  var GenStateSuspendedStart = "suspendedStart";
  var GenStateSuspendedYield = "suspendedYield";
  var GenStateExecuting = "executing";
  var GenStateCompleted = "completed";

  // Returning this object from the innerFn has the same effect as
  // breaking out of the dispatch switch statement.
  var ContinueSentinel = {};

  // Dummy constructor functions that we use as the .constructor and
  // .constructor.prototype properties for functions that return Generator
  // objects. For full spec compliance, you may wish to configure your
  // minifier not to mangle the names of these two functions.
  function Generator() {}
  function GeneratorFunction() {}
  function GeneratorFunctionPrototype() {}

  // This is a polyfill for %IteratorPrototype% for environments that
  // don't natively support it.
  var IteratorPrototype = {};
  IteratorPrototype[iteratorSymbol] = function () {
    return this;
  };

  var getProto = Object.getPrototypeOf;
  var NativeIteratorPrototype = getProto && getProto(getProto(values([])));
  if (NativeIteratorPrototype &&
      NativeIteratorPrototype !== Op &&
      hasOwn.call(NativeIteratorPrototype, iteratorSymbol)) {
    // This environment has a native %IteratorPrototype%; use it instead
    // of the polyfill.
    IteratorPrototype = NativeIteratorPrototype;
  }

  var Gp = GeneratorFunctionPrototype.prototype =
    Generator.prototype = Object.create(IteratorPrototype);
  GeneratorFunction.prototype = Gp.constructor = GeneratorFunctionPrototype;
  GeneratorFunctionPrototype.constructor = GeneratorFunction;
  GeneratorFunctionPrototype[toStringTagSymbol] =
    GeneratorFunction.displayName = "GeneratorFunction";

  // Helper for defining the .next, .throw, and .return methods of the
  // Iterator interface in terms of a single ._invoke method.
  function defineIteratorMethods(prototype) {
    ["next", "throw", "return"].forEach(function(method) {
      prototype[method] = function(arg) {
        return this._invoke(method, arg);
      };
    });
  }

  exports.isGeneratorFunction = function(genFun) {
    var ctor = typeof genFun === "function" && genFun.constructor;
    return ctor
      ? ctor === GeneratorFunction ||
        // For the native GeneratorFunction constructor, the best we can
        // do is to check its .name property.
        (ctor.displayName || ctor.name) === "GeneratorFunction"
      : false;
  };

  exports.mark = function(genFun) {
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(genFun, GeneratorFunctionPrototype);
    } else {
      genFun.__proto__ = GeneratorFunctionPrototype;
      if (!(toStringTagSymbol in genFun)) {
        genFun[toStringTagSymbol] = "GeneratorFunction";
      }
    }
    genFun.prototype = Object.create(Gp);
    return genFun;
  };

  // Within the body of any async function, `await x` is transformed to
  // `yield regeneratorRuntime.awrap(x)`, so that the runtime can test
  // `hasOwn.call(value, "__await")` to determine if the yielded value is
  // meant to be awaited.
  exports.awrap = function(arg) {
    return { __await: arg };
  };

  function AsyncIterator(generator, PromiseImpl) {
    function invoke(method, arg, resolve, reject) {
      var record = tryCatch(generator[method], generator, arg);
      if (record.type === "throw") {
        reject(record.arg);
      } else {
        var result = record.arg;
        var value = result.value;
        if (value &&
            typeof value === "object" &&
            hasOwn.call(value, "__await")) {
          return PromiseImpl.resolve(value.__await).then(function(value) {
            invoke("next", value, resolve, reject);
          }, function(err) {
            invoke("throw", err, resolve, reject);
          });
        }

        return PromiseImpl.resolve(value).then(function(unwrapped) {
          // When a yielded Promise is resolved, its final value becomes
          // the .value of the Promise<{value,done}> result for the
          // current iteration.
          result.value = unwrapped;
          resolve(result);
        }, function(error) {
          // If a rejected Promise was yielded, throw the rejection back
          // into the async generator function so it can be handled there.
          return invoke("throw", error, resolve, reject);
        });
      }
    }

    var previousPromise;

    function enqueue(method, arg) {
      function callInvokeWithMethodAndArg() {
        return new PromiseImpl(function(resolve, reject) {
          invoke(method, arg, resolve, reject);
        });
      }

      return previousPromise =
        // If enqueue has been called before, then we want to wait until
        // all previous Promises have been resolved before calling invoke,
        // so that results are always delivered in the correct order. If
        // enqueue has not been called before, then it is important to
        // call invoke immediately, without waiting on a callback to fire,
        // so that the async generator function has the opportunity to do
        // any necessary setup in a predictable way. This predictability
        // is why the Promise constructor synchronously invokes its
        // executor callback, and why async functions synchronously
        // execute code before the first await. Since we implement simple
        // async functions in terms of async generators, it is especially
        // important to get this right, even though it requires care.
        previousPromise ? previousPromise.then(
          callInvokeWithMethodAndArg,
          // Avoid propagating failures to Promises returned by later
          // invocations of the iterator.
          callInvokeWithMethodAndArg
        ) : callInvokeWithMethodAndArg();
    }

    // Define the unified helper method that is used to implement .next,
    // .throw, and .return (see defineIteratorMethods).
    this._invoke = enqueue;
  }

  defineIteratorMethods(AsyncIterator.prototype);
  AsyncIterator.prototype[asyncIteratorSymbol] = function () {
    return this;
  };
  exports.AsyncIterator = AsyncIterator;

  // Note that simple async functions are implemented on top of
  // AsyncIterator objects; they just return a Promise for the value of
  // the final result produced by the iterator.
  exports.async = function(innerFn, outerFn, self, tryLocsList, PromiseImpl) {
    if (PromiseImpl === void 0) PromiseImpl = Promise;

    var iter = new AsyncIterator(
      wrap(innerFn, outerFn, self, tryLocsList),
      PromiseImpl
    );

    return exports.isGeneratorFunction(outerFn)
      ? iter // If outerFn is a generator, return the full iterator.
      : iter.next().then(function(result) {
          return result.done ? result.value : iter.next();
        });
  };

  function makeInvokeMethod(innerFn, self, context) {
    var state = GenStateSuspendedStart;

    return function invoke(method, arg) {
      if (state === GenStateExecuting) {
        throw new Error("Generator is already running");
      }

      if (state === GenStateCompleted) {
        if (method === "throw") {
          throw arg;
        }

        // Be forgiving, per 25.3.3.3.3 of the spec:
        // https://people.mozilla.org/~jorendorff/es6-draft.html#sec-generatorresume
        return doneResult();
      }

      context.method = method;
      context.arg = arg;

      while (true) {
        var delegate = context.delegate;
        if (delegate) {
          var delegateResult = maybeInvokeDelegate(delegate, context);
          if (delegateResult) {
            if (delegateResult === ContinueSentinel) continue;
            return delegateResult;
          }
        }

        if (context.method === "next") {
          // Setting context._sent for legacy support of Babel's
          // function.sent implementation.
          context.sent = context._sent = context.arg;

        } else if (context.method === "throw") {
          if (state === GenStateSuspendedStart) {
            state = GenStateCompleted;
            throw context.arg;
          }

          context.dispatchException(context.arg);

        } else if (context.method === "return") {
          context.abrupt("return", context.arg);
        }

        state = GenStateExecuting;

        var record = tryCatch(innerFn, self, context);
        if (record.type === "normal") {
          // If an exception is thrown from innerFn, we leave state ===
          // GenStateExecuting and loop back for another invocation.
          state = context.done
            ? GenStateCompleted
            : GenStateSuspendedYield;

          if (record.arg === ContinueSentinel) {
            continue;
          }

          return {
            value: record.arg,
            done: context.done
          };

        } else if (record.type === "throw") {
          state = GenStateCompleted;
          // Dispatch the exception by looping back around to the
          // context.dispatchException(context.arg) call above.
          context.method = "throw";
          context.arg = record.arg;
        }
      }
    };
  }

  // Call delegate.iterator[context.method](context.arg) and handle the
  // result, either by returning a { value, done } result from the
  // delegate iterator, or by modifying context.method and context.arg,
  // setting context.delegate to null, and returning the ContinueSentinel.
  function maybeInvokeDelegate(delegate, context) {
    var method = delegate.iterator[context.method];
    if (method === undefined) {
      // A .throw or .return when the delegate iterator has no .throw
      // method always terminates the yield* loop.
      context.delegate = null;

      if (context.method === "throw") {
        // Note: ["return"] must be used for ES3 parsing compatibility.
        if (delegate.iterator["return"]) {
          // If the delegate iterator has a return method, give it a
          // chance to clean up.
          context.method = "return";
          context.arg = undefined;
          maybeInvokeDelegate(delegate, context);

          if (context.method === "throw") {
            // If maybeInvokeDelegate(context) changed context.method from
            // "return" to "throw", let that override the TypeError below.
            return ContinueSentinel;
          }
        }

        context.method = "throw";
        context.arg = new TypeError(
          "The iterator does not provide a 'throw' method");
      }

      return ContinueSentinel;
    }

    var record = tryCatch(method, delegate.iterator, context.arg);

    if (record.type === "throw") {
      context.method = "throw";
      context.arg = record.arg;
      context.delegate = null;
      return ContinueSentinel;
    }

    var info = record.arg;

    if (! info) {
      context.method = "throw";
      context.arg = new TypeError("iterator result is not an object");
      context.delegate = null;
      return ContinueSentinel;
    }

    if (info.done) {
      // Assign the result of the finished delegate to the temporary
      // variable specified by delegate.resultName (see delegateYield).
      context[delegate.resultName] = info.value;

      // Resume execution at the desired location (see delegateYield).
      context.next = delegate.nextLoc;

      // If context.method was "throw" but the delegate handled the
      // exception, let the outer generator proceed normally. If
      // context.method was "next", forget context.arg since it has been
      // "consumed" by the delegate iterator. If context.method was
      // "return", allow the original .return call to continue in the
      // outer generator.
      if (context.method !== "return") {
        context.method = "next";
        context.arg = undefined;
      }

    } else {
      // Re-yield the result returned by the delegate method.
      return info;
    }

    // The delegate iterator is finished, so forget it and continue with
    // the outer generator.
    context.delegate = null;
    return ContinueSentinel;
  }

  // Define Generator.prototype.{next,throw,return} in terms of the
  // unified ._invoke helper method.
  defineIteratorMethods(Gp);

  Gp[toStringTagSymbol] = "Generator";

  // A Generator should always return itself as the iterator object when the
  // @@iterator function is called on it. Some browsers' implementations of the
  // iterator prototype chain incorrectly implement this, causing the Generator
  // object to not be returned from this call. This ensures that doesn't happen.
  // See https://github.com/facebook/regenerator/issues/274 for more details.
  Gp[iteratorSymbol] = function() {
    return this;
  };

  Gp.toString = function() {
    return "[object Generator]";
  };

  function pushTryEntry(locs) {
    var entry = { tryLoc: locs[0] };

    if (1 in locs) {
      entry.catchLoc = locs[1];
    }

    if (2 in locs) {
      entry.finallyLoc = locs[2];
      entry.afterLoc = locs[3];
    }

    this.tryEntries.push(entry);
  }

  function resetTryEntry(entry) {
    var record = entry.completion || {};
    record.type = "normal";
    delete record.arg;
    entry.completion = record;
  }

  function Context(tryLocsList) {
    // The root entry object (effectively a try statement without a catch
    // or a finally block) gives us a place to store values thrown from
    // locations where there is no enclosing try statement.
    this.tryEntries = [{ tryLoc: "root" }];
    tryLocsList.forEach(pushTryEntry, this);
    this.reset(true);
  }

  exports.keys = function(object) {
    var keys = [];
    for (var key in object) {
      keys.push(key);
    }
    keys.reverse();

    // Rather than returning an object with a next method, we keep
    // things simple and return the next function itself.
    return function next() {
      while (keys.length) {
        var key = keys.pop();
        if (key in object) {
          next.value = key;
          next.done = false;
          return next;
        }
      }

      // To avoid creating an additional object, we just hang the .value
      // and .done properties off the next function object itself. This
      // also ensures that the minifier will not anonymize the function.
      next.done = true;
      return next;
    };
  };

  function values(iterable) {
    if (iterable) {
      var iteratorMethod = iterable[iteratorSymbol];
      if (iteratorMethod) {
        return iteratorMethod.call(iterable);
      }

      if (typeof iterable.next === "function") {
        return iterable;
      }

      if (!isNaN(iterable.length)) {
        var i = -1, next = function next() {
          while (++i < iterable.length) {
            if (hasOwn.call(iterable, i)) {
              next.value = iterable[i];
              next.done = false;
              return next;
            }
          }

          next.value = undefined;
          next.done = true;

          return next;
        };

        return next.next = next;
      }
    }

    // Return an iterator with no values.
    return { next: doneResult };
  }
  exports.values = values;

  function doneResult() {
    return { value: undefined, done: true };
  }

  Context.prototype = {
    constructor: Context,

    reset: function(skipTempReset) {
      this.prev = 0;
      this.next = 0;
      // Resetting context._sent for legacy support of Babel's
      // function.sent implementation.
      this.sent = this._sent = undefined;
      this.done = false;
      this.delegate = null;

      this.method = "next";
      this.arg = undefined;

      this.tryEntries.forEach(resetTryEntry);

      if (!skipTempReset) {
        for (var name in this) {
          // Not sure about the optimal order of these conditions:
          if (name.charAt(0) === "t" &&
              hasOwn.call(this, name) &&
              !isNaN(+name.slice(1))) {
            this[name] = undefined;
          }
        }
      }
    },

    stop: function() {
      this.done = true;

      var rootEntry = this.tryEntries[0];
      var rootRecord = rootEntry.completion;
      if (rootRecord.type === "throw") {
        throw rootRecord.arg;
      }

      return this.rval;
    },

    dispatchException: function(exception) {
      if (this.done) {
        throw exception;
      }

      var context = this;
      function handle(loc, caught) {
        record.type = "throw";
        record.arg = exception;
        context.next = loc;

        if (caught) {
          // If the dispatched exception was caught by a catch block,
          // then let that catch block handle the exception normally.
          context.method = "next";
          context.arg = undefined;
        }

        return !! caught;
      }

      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        var record = entry.completion;

        if (entry.tryLoc === "root") {
          // Exception thrown outside of any try block that could handle
          // it, so set the completion value of the entire function to
          // throw the exception.
          return handle("end");
        }

        if (entry.tryLoc <= this.prev) {
          var hasCatch = hasOwn.call(entry, "catchLoc");
          var hasFinally = hasOwn.call(entry, "finallyLoc");

          if (hasCatch && hasFinally) {
            if (this.prev < entry.catchLoc) {
              return handle(entry.catchLoc, true);
            } else if (this.prev < entry.finallyLoc) {
              return handle(entry.finallyLoc);
            }

          } else if (hasCatch) {
            if (this.prev < entry.catchLoc) {
              return handle(entry.catchLoc, true);
            }

          } else if (hasFinally) {
            if (this.prev < entry.finallyLoc) {
              return handle(entry.finallyLoc);
            }

          } else {
            throw new Error("try statement without catch or finally");
          }
        }
      }
    },

    abrupt: function(type, arg) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        if (entry.tryLoc <= this.prev &&
            hasOwn.call(entry, "finallyLoc") &&
            this.prev < entry.finallyLoc) {
          var finallyEntry = entry;
          break;
        }
      }

      if (finallyEntry &&
          (type === "break" ||
           type === "continue") &&
          finallyEntry.tryLoc <= arg &&
          arg <= finallyEntry.finallyLoc) {
        // Ignore the finally entry if control is not jumping to a
        // location outside the try/catch block.
        finallyEntry = null;
      }

      var record = finallyEntry ? finallyEntry.completion : {};
      record.type = type;
      record.arg = arg;

      if (finallyEntry) {
        this.method = "next";
        this.next = finallyEntry.finallyLoc;
        return ContinueSentinel;
      }

      return this.complete(record);
    },

    complete: function(record, afterLoc) {
      if (record.type === "throw") {
        throw record.arg;
      }

      if (record.type === "break" ||
          record.type === "continue") {
        this.next = record.arg;
      } else if (record.type === "return") {
        this.rval = this.arg = record.arg;
        this.method = "return";
        this.next = "end";
      } else if (record.type === "normal" && afterLoc) {
        this.next = afterLoc;
      }

      return ContinueSentinel;
    },

    finish: function(finallyLoc) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        if (entry.finallyLoc === finallyLoc) {
          this.complete(entry.completion, entry.afterLoc);
          resetTryEntry(entry);
          return ContinueSentinel;
        }
      }
    },

    "catch": function(tryLoc) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        if (entry.tryLoc === tryLoc) {
          var record = entry.completion;
          if (record.type === "throw") {
            var thrown = record.arg;
            resetTryEntry(entry);
          }
          return thrown;
        }
      }

      // The context.catch method must only be called with a location
      // argument that corresponds to a known catch block.
      throw new Error("illegal catch attempt");
    },

    delegateYield: function(iterable, resultName, nextLoc) {
      this.delegate = {
        iterator: values(iterable),
        resultName: resultName,
        nextLoc: nextLoc
      };

      if (this.method === "next") {
        // Deliberately forget the last sent value so that we don't
        // accidentally pass it on to the delegate.
        this.arg = undefined;
      }

      return ContinueSentinel;
    }
  };

  // Regardless of whether this script is executing as a CommonJS module
  // or not, return the runtime object so that we can declare the variable
  // regeneratorRuntime in the outer scope, which allows this module to be
  // injected easily by `bin/regenerator --include-runtime script.js`.
  return exports;

}(
  // If this script is executing as a CommonJS module, use module.exports
  // as the regeneratorRuntime namespace. Otherwise create a new empty
  // object. Either way, the resulting object will be used to initialize
  // the regeneratorRuntime variable at the top of this file.
   true ? module.exports : undefined
));

try {
  regeneratorRuntime = runtime;
} catch (accidentalStrictMode) {
  // This module should not be running in strict mode, so the above
  // assignment should always work unless something is misconfigured. Just
  // in case runtime.js accidentally runs in strict mode, we can escape
  // strict mode using a global Function call. This could conceivably fail
  // if a Content Security Policy forbids using Function, but in that case
  // the proper solution is to fix the accidental strict mode problem. If
  // you've misconfigured your bundler to force strict mode and applied a
  // CSP to forbid Function, and you're not willing to fix either of those
  // problems, please detail your unique predicament in a GitHub issue.
  Function("r", "regeneratorRuntime = r")(runtime);
}


/***/ }),
/* 75 */,
/* 76 */,
/* 77 */,
/* 78 */,
/* 79 */,
/* 80 */,
/* 81 */,
/* 82 */,
/* 83 */,
/* 84 */,
/* 85 */,
/* 86 */,
/* 87 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/classCallCheck.js
var classCallCheck = __webpack_require__(3);
var classCallCheck_default = /*#__PURE__*/__webpack_require__.n(classCallCheck);

// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/createClass.js
var createClass = __webpack_require__(4);
var createClass_default = /*#__PURE__*/__webpack_require__.n(createClass);

// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/assertThisInitialized.js
var assertThisInitialized = __webpack_require__(1);
var assertThisInitialized_default = /*#__PURE__*/__webpack_require__.n(assertThisInitialized);

// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/possibleConstructorReturn.js
var possibleConstructorReturn = __webpack_require__(6);
var possibleConstructorReturn_default = /*#__PURE__*/__webpack_require__.n(possibleConstructorReturn);

// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/getPrototypeOf.js
var getPrototypeOf = __webpack_require__(2);
var getPrototypeOf_default = /*#__PURE__*/__webpack_require__.n(getPrototypeOf);

// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/inherits.js
var inherits = __webpack_require__(5);
var inherits_default = /*#__PURE__*/__webpack_require__.n(inherits);

// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/defineProperty.js
var defineProperty = __webpack_require__(0);
var defineProperty_default = /*#__PURE__*/__webpack_require__.n(defineProperty);

// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/classPrivateFieldGet.js
var classPrivateFieldGet = __webpack_require__(24);
var classPrivateFieldGet_default = /*#__PURE__*/__webpack_require__.n(classPrivateFieldGet);

// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/classPrivateFieldSet.js
var classPrivateFieldSet = __webpack_require__(29);
var classPrivateFieldSet_default = /*#__PURE__*/__webpack_require__.n(classPrivateFieldSet);

// EXTERNAL MODULE: ../src/toolkit/Logger.js
var Logger = __webpack_require__(10);

// CONCATENATED MODULE: ../src/toolkit/Events.js




function _createForOfIteratorHelper(o) { if (typeof Symbol === "undefined" || o[Symbol.iterator] == null) { if (Array.isArray(o) || (o = _unsupportedIterableToArray(o))) { var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var it, normalCompletion = true, didErr = false, err; return { s: function s() { it = o[Symbol.iterator](); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(n); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file Events.js
 * @desc
 * events observer for invoking between classes object
 * @see
 * https://github.com/Olical/EventEmitter
 * @author Jarry
 */

var logger = Logger["a" /* default */].get('Events.js');
var Events_Events = /*#__PURE__*/function () {
  function Events(target) {
    classCallCheck_default()(this, Events);

    defineProperty_default()(this, "eventsQueue", {});

    defineProperty_default()(this, "target", {});

    defineProperty_default()(this, "disallowRepeat", false);

    this.target = target;
  }

  createClass_default()(Events, [{
    key: "add",
    value: function add() {
      var types = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
      var fn = arguments.length > 1 ? arguments[1] : undefined;
      var once = arguments.length > 2 ? arguments[2] : undefined;

      var _iterator = _createForOfIteratorHelper(types),
          _step;

      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var type = _step.value;
          this.on(type, fn, once);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
  }, {
    key: "on",
    value: function on(type, fn, once) {
      if (this.eventsQueue[type] === undefined) {
        this.eventsQueue[type] = {
          methods: [],
          once: false
        };
      }

      if (typeof fn !== 'function') {
        logger.error('on', 'the argument is not function.', fn);
        return;
      } // disallow repeat bind


      if (this.disallowRepeat && this.eventsQueue[type]['methods'].includes(fn)) {
        return;
      }

      this.eventsQueue[type].methods.push(fn);

      if (once !== undefined) {
        this.eventsQueue[type].once = once;
      }

      return this.target;
    }
  }, {
    key: "once",
    value: function once(type, fn) {
      this.on(type, fn, true);
    }
    /**
     * 
     * @param {string} type 
     * @param {Function} [fn] be removed function, default all
     */

  }, {
    key: "off",
    value: function off(type, fn) {
      var event = this.eventsQueue[type];

      if (!event) {
        return;
      }

      var methods = event.methods;

      if (!fn) {
        delete this.eventsQueue[type];
      } else {
        var len = methods.length;

        while (len--) {
          if (methods[len] === fn) {
            methods.splice(len, 1);
          }
        }
      }

      return this.target;
    }
  }, {
    key: "emit",
    value: function emit(type) {
      var _this = this;

      for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
        args[_key - 1] = arguments[_key];
      }

      var event = this.eventsQueue[type];

      if (!event) {
        return;
      }

      var methods = event.methods;
      methods.forEach(function (method) {
        method.apply(_this.target, args);
      }); // remove the event after first called

      if (event.once) {
        this.off(type);
      }

      return this.target;
    }
  }, {
    key: "clear",
    value: function clear(type) {
      delete this.eventsQueue[type];
    }
  }, {
    key: "clearAll",
    value: function clearAll() {
      this.eventsQueue = {};
    }
  }]);

  return Events;
}();
var events = function events(obj) {
  return new Events_Events(obj);
};

var getEvents = function getEvents(obj) {
  var instance = new Events_Events(obj);
  /**
   * @usage
   * events(this).on('loaddata.run', () => {})
   * events(this).off('audioData.execute', fn)
   * @example
    var a = {
      name: 'a',
      bind: function() {
        events(this).on('a.run', this.run)
      },
      run: function() {
      console.log('a.run:', this.name, arguments)
      }
    }
    var b = {
      name: 'b',
      bind: function() {
        events(this).on('b.run', () => {
          console.log('b.run:on', this.name, arguments)
          this.run()
        })
      },
      run: function() {
        console.log('b.run:', this.name, arguments)
      }
    }
    a.bind() // on(a.run)
    b.bind() // on(b.run)
    events(a).emit('a.run') // emit a
    events(b).emit('b.run') // emit b
    events(a).off('a.run', a.run) // off a.run
    events(a).emit('a.run')// off same function
    events(b).off('b.run', () => {}) // off b.run
    events(a).emit('b.run') // off different function
   */

  return function (obj) {
    instance.target = obj;
    return instance;
  };
};

/* harmony default export */ var toolkit_Events = (getEvents);
// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/typeof.js
var helpers_typeof = __webpack_require__(11);
var typeof_default = /*#__PURE__*/__webpack_require__.n(helpers_typeof);

// CONCATENATED MODULE: ../src/toolkit/Element.js




/**
 * @copyright: Copyright (C) 2019
 * @desc: methods of operation dom 
 * @author: liuliguo 
 * @file: Element.js
 */

var Element_logger = Logger["a" /* default */].get('Element.js');

var Element_Element = /*#__PURE__*/function () {
  function Element() {
    classCallCheck_default()(this, Element);
  }

  createClass_default()(Element, null, [{
    key: "createEl",
    value: function createEl() {
      var tagName = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'div';
      var options = arguments.length > 1 ? arguments[1] : undefined;

      if (typeof tagName != 'string') {
        Element_logger.error('please input element name');
        return null;
      }

      var el = document.createElement(tagName, options);
      return el;
    }
    /**
     * 
     * @param {string} tagName 
     * @param {HTMLElement} [extendEle] 
     * @param {string} [extendEle] 
     */

  }, {
    key: "registerElement",
    value: function registerElement(tagName) {
      var extendEle = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : HTMLElement;
      var extendName = arguments.length > 2 ? arguments[2] : undefined;
      var el = document.registerElement(tagName, {
        prototype: Object.create(extendEle.prototype),
        extends: extendName
      });
      return el;
    }
  }, {
    key: "addEl",
    value: function addEl(el, parent) {
      if (el && parent) {
        try {
          parent.appendChild(el);
        } catch (error) {
          Element_logger.error(error);
        }
      } else {}
    }
  }, {
    key: "removeEl",
    value: function removeEl(el) {
      try {
        var parent = el.parentNode;

        if (parent) {
          parent.removeChild(el);
        }
      } catch (error) {
        Element_logger.error(error);
      }
    }
  }, {
    key: "addClass",
    value: function addClass(el) {
      try {
        var _el$classList;

        for (var _len = arguments.length, classNames = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
          classNames[_key - 1] = arguments[_key];
        }

        (_el$classList = el.classList).add.apply(_el$classList, classNames);
      } catch (error) {
        Element_logger.error(error);
      }
    }
  }, {
    key: "removeClass",
    value: function removeClass() {}
  }, {
    key: "hasClass",
    value: function hasClass() {}
  }, {
    key: "isElement",
    value: function isElement(obj) {
      try {
        return obj instanceof HTMLElement;
      } catch (e) {
        return typeof_default()(obj) === 'object' && obj.nodeType === 1 && typeof_default()(obj.style) === 'object' && typeof_default()(obj.ownerDocument) === 'object';
      }
    }
  }, {
    key: "setAttributes",
    value: function setAttributes(node, attrs) {
      if (!Element.isElement(node)) {
        return;
      }

      for (var i = 0, l = attrs.length; i < l; i++) {
        var attr = attrs[i];
        var name = attr.name;
        name = attr.name.replace(/["|']/g, '');
        node.setAttribute(name, attr.value);
      }
    }
  }, {
    key: "syncAttributes",
    value: function syncAttributes(oldNode, newNode) {
      var newAttrs = newNode.attributes;
      Element.setAttributes(oldNode, newAttrs);
      var oldAttrs = oldNode.attributes;
      Element.setAttributes(newNode, oldAttrs);
    }
  }, {
    key: "getClientWidth",
    value: function getClientWidth() {
      return document.documentElement.clientWidth ? document.documentElement.clientWidth : document.body.clientWidth;
    }
  }, {
    key: "getClientHeight",
    value: function getClientHeight() {
      return document.documentElement.clientHeight ? document.documentElement.clientHeight : document.body.clientHeight;
    }
  }, {
    key: "adaptSizeElement",
    value: function adaptSizeElement(width, height, $container, $element) {
      var $box = $container;
      var $canvas = $element;
      $canvas.width = width || $canvas.width || $box.offsetWidth;
      $canvas.height = height || $canvas.height || $box.offsetHeight;
      var canvasWidth = $canvas.width;
      var canvasHeight = $canvas.height;
      var proportion = 0;
      $canvas.style.position = 'absolute';

      if ($box.offsetWidth <= 0) {
        $box.style.width = canvasWidth + 'px';
      }

      if ($box.offsetHeight <= 0) {
        $box.style.height = canvasHeight + 'px';
      }

      var widthProportion = $box.offsetWidth / canvasWidth;
      var heightProportion = $box.offsetHeight / canvasHeight;

      if (heightProportion > widthProportion) {
        proportion = widthProportion;
      } else {
        proportion = heightProportion;
      }

      $canvas.style.top = $box.offsetTop + ($box.offsetHeight - canvasHeight * proportion) / 2 + 'px';
      $canvas.style.left = $box.offsetLeft + ($box.offsetWidth - canvasWidth * proportion) / 2 + 'px';
      $canvas.style.transform = "scale(".concat(proportion, ", ").concat(proportion, ")");
      $canvas.style['transform-origin'] = "top left";
      $canvas.style.display = 'inline-block';
    }
  }]);

  return Element;
}();


// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/construct.js
var construct = __webpack_require__(27);
var construct_default = /*#__PURE__*/__webpack_require__.n(construct);

// CONCATENATED MODULE: ../src/base/BaseController.js





/**
 * @copyright: Copyright (C) 2019
 * @desc: entry and dispatch of module
 * @author: Jarry
 * @file: BaseController.js
 */



var BaseController_BaseController = /*#__PURE__*/function () {
  function BaseController() {
    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, BaseController);

    defineProperty_default()(this, "logger", null);

    defineProperty_default()(this, "__instance__", null);

    defineProperty_default()(this, "__singleton__", null);

    this.options = options;
    this.setLogger(this.constructor.name + '.js');
  }

  createClass_default()(BaseController, [{
    key: "setLogger",
    value: function setLogger(file) {
      this.logger = new Logger["a" /* default */](file);
    }
  }, {
    key: "getLogger",
    value: function getLogger() {
      return this.logger;
    }
  }, {
    key: "setOptions",
    value: function setOptions(options) {
      Object.assign(this.options, options);
    }
  }, {
    key: "toString",
    value: function toString() {
      return JSON.stringify(this);
    }
  }, {
    key: "events",
    get: function get() {
      if (this.options && this.options.events) {
        return this.options.events(this);
      }

      return toolkit_Events(this);
    }
  }], [{
    key: "getInstance",
    value: function getInstance() {
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }

      this.__instance__ = construct_default()(this, args);
      return this.__instance__;
    }
  }, {
    key: "getSingleton",
    value: function getSingleton() {
      if (!this.__singleton__) {
        for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
          args[_key2] = arguments[_key2];
        }

        this.__singleton__ = construct_default()(this, args);
      }

      return this.__singleton__;
    }
  }]);

  return BaseController;
}();

/* harmony default export */ var base_BaseController = (BaseController_BaseController);
// CONCATENATED MODULE: ../src/error/AlertError.js








function _createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file AlertError.js
 * @desc
 * display error with alert
 * @author Jarry
 */
// import Logger from '../toolkit/Logger.js'


var AlertError_AlertError = /*#__PURE__*/function (_BaseController) {
  inherits_default()(AlertError, _BaseController);

  var _super = _createSuper(AlertError);

  function AlertError(options) {
    var _this;

    classCallCheck_default()(this, AlertError);

    _this = _super.call(this);

    defineProperty_default()(assertThisInitialized_default()(_this), "component", null);

    _this.component = options.component;
    return _this;
  }

  createClass_default()(AlertError, [{
    key: "confirm",
    value: function confirm() {}
  }, {
    key: "show",
    value: function show() {
      var msg = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
      this.component.data.content = msg;

      if (this.component.data.display === 'default' || this.component.data.display === '') {
        this.component.showBox();
      }

      if (this.component.data.display !== 'show') {
        this.component.show();
      }
    }
  }, {
    key: "hide",
    value: function hide() {
      this.component.hide();
    }
  }]);

  return AlertError;
}(base_BaseController);

/* harmony default export */ var error_AlertError = (AlertError_AlertError);
// EXTERNAL MODULE: ../src/error/ThrowError.js
var ThrowError = __webpack_require__(23);

// CONCATENATED MODULE: ../src/base/BaseClass.js




/**
 * @copyright: Copyright (C) 2019
 * @desc: base class of all service
 * @author: Jarry
 * @file: BaseClass.js
 */



var BaseClass_BaseClass = /*#__PURE__*/function () {
  function BaseClass() {
    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, BaseClass);

    defineProperty_default()(this, "logger", null);

    this.options = options;
    this.debug = options.debug || false;
    this.setLogger(this.constructor.name + '.js');
  }

  createClass_default()(BaseClass, [{
    key: "setLogger",
    value: function setLogger(file) {
      this.logger = new Logger["a" /* default */](file);
    }
  }, {
    key: "getLogger",
    value: function getLogger() {
      return this.logger;
    }
  }, {
    key: "setOptions",
    value: function setOptions(options) {
      Object.assign(this.options, options);
    }
  }, {
    key: "toString",
    value: function toString() {
      return JSON.stringify(this);
    }
  }, {
    key: "events",
    get: function get() {
      if (this.options && this.options.events) {
        return this.options.events(this);
      }

      return toolkit_Events(this);
    }
  }, {
    key: "alert",
    get: function get() {
      var res = '';

      if (this.options && this.options.alertError) {
        res = this.options.alertError;
      }

      return res;
    }
  }]);

  return BaseClass;
}();

/* harmony default export */ var base_BaseClass = (BaseClass_BaseClass);
// EXTERNAL MODULE: ../src/config/Config.js
var Config = __webpack_require__(9);

// CONCATENATED MODULE: ../src/loader/BaseLoader.js








function BaseLoader_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (BaseLoader_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function BaseLoader_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file Loader.js
 * @desc
 * base module of load data
 * @author Jarry
 */


var BaseLoader_BaseLoader = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(BaseLoader, _BaseClass);

  var _super = BaseLoader_createSuper(BaseLoader);

  function BaseLoader() {
    var _this;

    classCallCheck_default()(this, BaseLoader);

    _this = _super.call(this);

    defineProperty_default()(assertThisInitialized_default()(_this), "loadData", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "sourceURL", '');

    return _this;
  }

  createClass_default()(BaseLoader, [{
    key: "init",
    value: function init() {}
  }, {
    key: "setLoadData",
    value: function setLoadData(loadData) {
      this.loadData = loadData;
    }
  }, {
    key: "setSourceURL",
    value: function setSourceURL(url) {
      this.sourceURL = url;
    }
  }, {
    key: "getLoadData",
    value: function getLoadData() {
      return this.getLoadData;
    }
  }, {
    key: "getSourceURL",
    value: function getSourceURL() {
      return this.getSourceURL;
    }
  }]);

  return BaseLoader;
}(base_BaseClass);

/* harmony default export */ var loader_BaseLoader = (BaseLoader_BaseLoader);
// CONCATENATED MODULE: ../src/config/LoaderConfig.js
/**
 * @copyright: Copyright (C) 2019
 * @file LoaderConfig.js
 * @desc
 * loader config
 * @author Jarry
 */
var LoaderConfig_error = {
  dispatch: function dispatch() {},
  load: function load() {},
  read: function read() {},
  memory: function memory() {}
};
var state = {
  LOAD_PLAYLIST: 10,

  get '10'() {
    return 'loading playlist';
  },

  LOADED_PLAYLIST: 11,

  get '11'() {
    return 'playlist is loaded';
  },

  IDLE: 0,

  get '0'() {
    return 'is free';
  },

  LOADING: 1,

  get '1'() {
    return 'loading segment';
  },

  DONE: 2,

  get '2'() {
    return 'segment is loaded';
  },

  ERROR: 3,

  get '3'() {
    return 'load get error';
  }

};

// CONCATENATED MODULE: ../src/toolkit/M3U8Parser.js




/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file M3U8Parser.js
 * @desc
 * m3u8 parse tool
 * @see
 * https://github.com/videojs/m3u8-parser/
 * https://github.com/mixer/m3u8-js/blob/master/parser.js
 * https://github.com/uupaa/M3U8.js/blob/master/lib/M3U8.js
 * @author Jarry
 */


var M3U8Parser_logger = Logger["a" /* default */].get('M3U8Parser.js', {
  level: 2
});
var matchers = {
  lineDelimiter: /\r?\n/,
  extensionHeader: '#EXTM3U',
  tagPrefix: '#EXT',
  segmentPrefix: '#EXTINF',
  segmentParse: /^#EXTINF: *([0-9.]+)(, *(.+?)?)?$/,
  tagParse: /^#EXT-X-([A-Z-]+)(:(.+))?$/,
  version: 'VERSION',
  allowCache: 'ALLOW-CACHE',
  combined: 'COMBINED',
  endList: 'ENDLIST',
  targetDuration: 'TARGETDURATION',
  mediaSequence: 'MEDIA-SEQUENCE',
  discontinuity: 'DISCONTINUITY',
  steamInf: 'STREAM-INF',
  isComment: function isComment(line) {
    return line && line[0] === '#' && !line.startsWith(matchers.tagPrefix);
  },
  isBlank: function isBlank(line) {
    return line === '';
  },
  canStrip: function canStrip(line) {
    return matchers.isBlank(line) || matchers.isComment(line);
  }
};
var STATE = {
  READING: 0,
  ADD_FILE: 1
};
var M3U8Parser_segment = {
  file: undefined,
  name: undefined,
  start: 0,
  end: 0,
  discontinuity: undefined,
  duration: undefined
};
var M3U8Parser_M3U8Parser = /*#__PURE__*/function () {
  function M3U8Parser(source) {
    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

    classCallCheck_default()(this, M3U8Parser);

    defineProperty_default()(this, "source", '');

    defineProperty_default()(this, "segments", []);

    defineProperty_default()(this, "_currentSegment", null);

    defineProperty_default()(this, "discontinuous", null);

    defineProperty_default()(this, "tags", {
      VERSION: undefined,
      TARGETDURATION: undefined
    });

    defineProperty_default()(this, "_state", null);

    this.source = source;
    this.options = options;
    this.parse(this.source);
  }

  createClass_default()(M3U8Parser, [{
    key: "readSegment",
    value: function readSegment(line) {
      var parsed = matchers.segmentParse.exec(line);

      if (parsed === null) {
        M3U8Parser_logger.warn('readsegment', 'read segment failed', 'line:', line);
        return;
      }

      var duration = parseFloat(parsed[1], 10);
      var name = parsed[3];

      if (duration % 1 !== 0) {
        if (this.tags.VERSION >= 3) {
          M3U8Parser_logger.info('readsegment', 'Version must be 3 or higher to support floating.', 'duration:', duration);
        }
      }

      if (duration < this.tags.TARGETDURATION) {
        M3U8Parser_logger.info('readsegment', 'Segment duration must be less than the TARGETDURATION', 'duration:', duration);
      }

      duration = duration * 1000;
      this._currentSegment = Object.assign({}, M3U8Parser_segment, {
        duration: duration,
        name: name,
        discontinuity: this.discontinuous
      });
      var lastSegement = this.segments[this.segments.length - 1] || {
        start: 0,
        end: 0
      };
      this._currentSegment.start = lastSegement.end;
      this._currentSegment.end = lastSegement.end + duration;
      this.discontinuous = false;
      this._state = STATE.ADD_FILE;
    }
  }, {
    key: "readTag",
    value: function readTag(line) {
      var parsed = matchers.tagParse.exec(line);

      if (parsed !== null) {
        return {
          name: parsed[1],
          value: parsed[3]
        };
      }
    }
  }, {
    key: "readLine",
    value: function readLine(line) {
      if (line.startsWith(matchers.segmentPrefix)) {
        return this.readSegment(line);
      }

      var tag = this.readTag(line);

      if (!tag) {
        return;
      }

      switch (tag.name) {
        case matchers.version:
          this.tags.VERSION = parseFloat(tag.value, 10);
          break;

        case matchers.mediaSequence:
          this.tags.MEDIA_SEQUENCE = parseFloat(tag.value, 10);
          break;

        case matchers.allowCache:
          this.tags.ALLOW_CACHE = /\s*(YES|yes)\s*/.test(tag.value) ? true : false;
          break;

        case matchers.discontinuity:
          this.tags.DISCONTINUITY = true;
          this.discontinuous = true;
          break;

        case matchers.targetDuration:
          this.tags.TARGETDURATION = parseFloat(tag.value, 10);
          break;

        case matchers.combined:
          this.tags.COMBINED = tag.value;
          break;

        case matchers.streamInf:
          this.tags.STREAM_INF = tag.value;
          break;

        case matchers.endList:
          this.tags.ENDLIST = 'EOF';
          break;

        default:
          M3U8Parser_logger.warn('readLine', 'unknow line', 'line:', line);
      }
    }
  }, {
    key: "addFile",
    value: function addFile(line) {
      if (line[0] === '#') {
        var tag = this.readTag(line);

        switch (tag.name) {
          case 'PROGRAM-DATE-TIME':
            {
              var time = new Date(tag.value);
              this._currentSegment.time = time;
              break;
            }

          default:
            M3U8Parser_logger.warn('addFile', 'Invalid tag.', 'tag.name:', tag.name);
        }

        return;
      }

      this._currentSegment.file = line;
      var sd = this.parseSDParam(line);

      if (sd >= 0) {
        // 根据sd的数据（本段起始毫秒数）修正 start,duration,end, 本段duration待下段修正
        this._currentSegment.start = sd;
        this._currentSegment.end = sd + this._currentSegment.duration;
        var lastSegement = this.segments[this.segments.length - 1] || {
          sd: 0,
          start: 0,
          end: 0
        };
        lastSegement.duration = sd - lastSegement.start;
        lastSegement.end = sd;
      }

      if (!this._currentSegment.name) {
        this._currentSegment.name = line.substr(Math.max(0, line.lastIndexOf('/')), line.lastIndexOf('.'));
      }

      this.segments.push(this._currentSegment);
      this._state = STATE.READING;
    }
  }, {
    key: "parseSDParam",
    value: function parseSDParam(line) {
      var result = -1;
      var url;

      try {
        url = new URL(line);
        var sd = url.searchParams.get('sd');

        if (sd) {
          result = parseInt(sd, 10);
        }
      } catch (e) {// Fail to parse url
      }

      return result;
    }
  }, {
    key: "parse",
    value: function parse(source) {
      var _this = this;

      source = source || this.source;

      if (typeof source !== 'string') {
        Object(ThrowError["a" /* throwError */])('m3u8 file is not text.', source);
        return;
      }

      this._state = STATE.READING;
      this.discontinuous = false;
      var lines = source.split(matchers.lineDelimiter);

      if (lines[0] != matchers.extensionHeader) {
        M3U8Parser_logger.error('parse', 'it is not a valid  m3u8 header', 'header:', lines[0]);
        return;
      }

      lines.forEach(function (line) {
        if (matchers.canStrip(line)) {
          return;
        }

        switch (_this._state) {
          case STATE.READING:
            _this.readLine(line);

            break;

          case STATE.ADD_FILE:
            _this.addFile(line);

            break;

          default:
            Object(ThrowError["a" /* throwError */])('parsing m3u8 get an error, it is unknow state.');
        }
      });
      return this;
    }
  }, {
    key: "version",
    get: function get() {
      return this.tags.VERSION;
    }
  }, {
    key: "duration",
    get: function get() {
      if (!this.segments.length) {
        return 0;
      }

      return this.segments.reduce(function () {
        var acc = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        var current = arguments.length > 1 ? arguments[1] : undefined;
        var total = typeof acc == 'number' ? acc : acc.duration;
        return total + current.duration;
      });
    }
  }, {
    key: "targetDuration",
    get: function get() {
      return this.tags.TARGETDURATION;
    }
  }, {
    key: "mediaSequence",
    get: function get() {
      return this.tags.MEDIA_SEQUENCE;
    }
  }, {
    key: "allowCache",
    get: function get() {
      return this.tags.ALLOW_CACHE;
    }
  }, {
    key: "length",
    get: function get() {
      return this.segments.length;
    }
  }]);

  return M3U8Parser;
}();
/**
 * output from Parser
 * @usage
 * m3u8parse(source).segments
 */

var instance = null;

var m3u8parse = function m3u8parse(source, options) {
  if (!instance) {
    return new M3U8Parser_M3U8Parser(source, options);
  }
};

/* harmony default export */ var toolkit_M3U8Parser = (m3u8parse);
// EXTERNAL MODULE: ../node_modules/loadjs/dist/loadjs.umd.js
var loadjs_umd = __webpack_require__(45);
var loadjs_umd_default = /*#__PURE__*/__webpack_require__.n(loadjs_umd);

// CONCATENATED MODULE: ../src/utils/Utils.js




/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file Utils.js
 * @desc
 * global public tool utils
 * @author Jarry
 */


function is() {
  var clazz = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'Object';
  return function (obj) {
    var type = '[object ' + clazz + ']';
    return Object.prototype.toString.call(obj) == type;
  };
}

var Utils_Utils = /*#__PURE__*/function () {
  function Utils() {
    classCallCheck_default()(this, Utils);
  }

  createClass_default()(Utils, null, [{
    key: "importScripts",

    /**
     * load script dynamic
     * @param {String} urls 
     * @param {Function} callback 
     * @param {Object} error 
     */
    value: function importScripts(urls, callback, error) {
      var name = 'ready' + Date.now();

      if (urls instanceof Array) {
        loadjs_umd_default()(urls, name);
      } else {
        loadjs_umd_default()([urls], name);
      }

      loadjs_umd_default.a.ready(name, {
        success: callback,
        error: error
      });
    }
  }, {
    key: "blobData",
    value: function blobData(str) {
      var blob = new Blob([str], {
        type: 'application/javascript'
      });
      return URL.createObjectURL(blob);
    }
  }, {
    key: "escapeHTML",
    value: function escapeHTML(str) {
      if (!Utils.isString(str)) {
        return;
      }

      return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    }
  }, {
    key: "getInnerWidthHeight",
    value: function getInnerWidthHeight() {
      return {
        width: window.innerWidth,
        height: window.innerHeight
      };
    }
  }, {
    key: "Fullscreen",
    value: function Fullscreen() {
      var ele = document.documentElement;

      if (ele.requestFullscreen) {
        ele.requestFullscreen();
      } else if (ele.mozRequestFullScreen) {
        ele.mozRequestFullScreen();
      } else if (ele.webkitRequestFullScreen) {
        ele.webkitRequestFullScreen();
        setTimeout(function () {
          console.error('fullscreen success');
          document.dispatchEvent(new Event('fullscreenchange'));
        }, 0);
      }
    }
  }, {
    key: "exitFullscreen",
    value: function exitFullscreen() {
      var doc = document;

      if (doc.exitFullscreen) {
        doc.exitFullscreen();
      } else if (doc.mozCancelFullScreen) {
        doc.mozCancelFullScreen();
      } else if (doc.webkitExitFullscreen) {
        doc.webkitExitFullscreen();
        setTimeout(function () {
          console.error('exitfullscreen success');
          document.dispatchEvent(new Event('fullscreenchange'));
        }, 0);
      }
    }
  }, {
    key: "buildFilePath",
    value: function buildFilePath(files, path) {
      return files.map(function (value) {
        return path + value;
      });
    }
  }, {
    key: "insertSort",
    value: function insertSort(array, target, filter) {
      var length = array.length;
      var key, value;

      if (length === 0) {
        array.push(target);
        return;
      }

      if (filter) {
        var _filter = filter(target);

        key = _filter.key;
        value = _filter.value;

        for (var i = 0; i < length; i++) {
          if (value < array[i][key]) {
            var j = length;

            while (j > i) {
              array[j] = array[j - 1];
              j--;
            }

            array[i] = target;
            return;
          }
        }

        array.push(target);
        return;
      } else {
        value = target;

        for (var _i = 0; _i < length; _i++) {
          if (value < array[_i]) {
            var _j = length;

            while (_j > _i) {
              array[_j] = array[_j - 1];
              _j--;
            }

            array[_i] = value;
            return;
          }
        }
      }

      array.push(value);
    }
  }, {
    key: "isSafari",
    value: function isSafari() {
      var ua = navigator.userAgent;
      return /Safari/.test(ua) && !/Chrome/.test(ua);
    }
  }, {
    key: "msec2sec",
    value: function msec2sec(msec) {
      var sec = (msec / 1000).toFixed(3);
      return parseFloat(sec, 10);
    }
  }]);

  return Utils;
}();

defineProperty_default()(Utils_Utils, "isObject", function () {
  return is('Object');
});

defineProperty_default()(Utils_Utils, "isString", function () {
  return is('String');
});

defineProperty_default()(Utils_Utils, "isFunction", function () {
  return is('Function');
});


// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/wrapNativeSuper.js
var wrapNativeSuper = __webpack_require__(34);
var wrapNativeSuper_default = /*#__PURE__*/__webpack_require__.n(wrapNativeSuper);

// CONCATENATED MODULE: ../src/base/BasePool.js







function BasePool_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (BasePool_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function BasePool_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: base pool for data
 * @author: Jarry
 * @file: BasePool.js
 */
var BasePool_BasePool = /*#__PURE__*/function (_Array) {
  inherits_default()(BasePool, _Array);

  var _super = BasePool_createSuper(BasePool);

  function BasePool() {
    classCallCheck_default()(this, BasePool);

    return _super.call(this);
  }

  createClass_default()(BasePool, [{
    key: "add",
    value: function add(data) {
      this.push(Object.freeze(data));
    }
  }, {
    key: "addAll",
    value: function addAll(dataList) {
      var _this = this;

      dataList.forEach(function (data) {
        _this.add(data);
      });
    }
  }, {
    key: "get",
    value: function get(index) {
      return this[index];
    }
  }, {
    key: "getLast",
    value: function getLast() {
      return this[this.length - 1];
    }
  }, {
    key: "getBy",
    value: function getBy(func) {
      var _this2 = this;

      if (typeof func !== 'function') return;
      var result = new this.constructor();
      this.every(function (model, idx) {
        if (func.call(_this2, model, idx, _this2) === true) {
          result.add(model);
        }

        return true;
      });
      return result;
    }
    /**
     * find item by range time between start and end
     * @param {number} time start-end time
     * @param {Function} match [option] comparison time function
     */

  }, {
    key: "indexOfByTime",
    value: function indexOfByTime(time, match) {
      if (!match) {
        // (start, end]
        match = function match(item) {
          return time >= item.start && time < item.end;
        };
      }

      var len = this.length - 1;

      for (var i = 0; i <= len;) {
        var mid = Math.floor((len + i) / 2);
        var item = this[mid];

        if (match(item)) {
          return mid;
        } else if (item.start > time) {
          len = mid - 1;
        } else {
          i = mid + 1;
        }
      }

      return -1;
    }
  }, {
    key: "getByTime",
    value: function getByTime(time) {
      var idx = this.indexOfByTime(time);

      if (idx >= 0) {
        return this[idx];
      }
    }
  }, {
    key: "getByKey",
    value: function getByKey() {
      for (var _len = arguments.length, keys = new Array(_len), _key = 0; _key < _len; _key++) {
        keys[_key] = arguments[_key];
      }

      if (Array.isArray(keys[0])) {
        keys = keys[0];
      }

      return this.getBy(function (model) {
        var result = false;
        keys.every(function (key) {
          if (Object.prototype.hasOwnProperty.call(model, key)) {
            result = true;
            return false;
          }

          return true;
        });
        return result;
      });
    }
  }, {
    key: "getByValue",
    value: function getByValue() {
      for (var _len2 = arguments.length, values = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
        values[_key2] = arguments[_key2];
      }

      if (Array.isArray(values[0])) {
        values = values[0];
      }

      return this.getBy(function (model) {
        var result = false;
        model.each(function (key, value) {
          if (values.includes(value)) {
            result = true; // if have any same value, break current each

            return false;
          }
        });
        return result;
      });
    }
  }, {
    key: "getByKeyValue",
    value: function getByKeyValue(key, value) {
      return this.getBy(function (model) {
        return model[key] === value;
      });
    }
  }, {
    key: "getValues",
    value: function getValues() {
      for (var _len3 = arguments.length, keys = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
        keys[_key3] = arguments[_key3];
      }

      if (Array.isArray(keys[0])) {
        keys = keys[0];
      }

      return this.map(function (model) {
        if (keys.length) {
          return model.get(model, keys);
        } else {
          return model.getValues(model);
        }
      });
    }
  }, {
    key: "indexOfBy",
    value: function indexOfBy(func) {
      var i = 0,
          l = this.length;

      func = func || function () {
        return false;
      };

      while (i < l) {
        if (func.call(this, this[i], i, this) === true) {
          return i;
        }

        i++;
      }

      return -1;
    }
  }, {
    key: "indexOfByKey",
    value: function indexOfByKey(key, value) {
      return this.indexOfBy(function (model) {
        return model[key] === value;
      });
    }
  }, {
    key: "indexOfByKeyValue",
    value: function indexOfByKeyValue(key, value) {
      return this.indexOfByKey(key, value);
    }
    /** alias of forEach */

  }, {
    key: "each",
    value: function each(func) {
      if (typeof func !== 'function') return;
      this.forEach(func);
      return this;
    }
    /**
     * remove member from List
     * [start, end), interval to be left-closed and right-open
     * @param {number} start
     * @param {number} end [optional]
     */

  }, {
    key: "remove",
    value: function remove(start, end) {
      if (this.length <= 0) {
        return this;
      }

      start = start < 0 ? 0 : start;
      end = end || start + 1;
      this.splice(start, end - start);
      return this;
    }
  }, {
    key: "removeItem",
    value: function removeItem() {
      for (var _len4 = arguments.length, items = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
        items[_key4] = arguments[_key4];
      }

      if (Array.isArray(items[0])) {
        items = items[0];
      }

      return this.removeBy(function (model) {
        return items.includes(model);
      });
    }
    /** remove item by condition */

  }, {
    key: "removeBy",
    value: function removeBy(func) {
      for (var i = 0, l = this.length; i < l; i++) {
        if (func.call(this, this[i], i, this) === true) {
          this.splice(i, 1);
          l--;
          i--;
        }
      }

      return this;
    }
  }, {
    key: "removeByKeyValue",
    value: function removeByKeyValue(key, value) {
      return this.removeBy(function (model) {
        return model[key] === value;
      });
    }
  }, {
    key: "toJSON",
    value: function toJSON() {
      var list = Array.from(this);
      list.forEach(function (model, i) {
        list[i] = model && typeof model.toJSON === 'function' ? model.toJSON() : model;
      });
      return list;
    }
  }, {
    key: "toArray",
    value: function toArray() {
      return Array.from(this);
    }
  }, {
    key: "removeAll",
    value: function removeAll() {
      this.splice(0, this.length);
    }
  }, {
    key: "size",
    get: function get() {
      return this.length;
    }
  }]);

  return BasePool;
}( /*#__PURE__*/wrapNativeSuper_default()(Array));

/* harmony default export */ var base_BasePool = (BasePool_BasePool);
// CONCATENATED MODULE: ../src/base/BaseModel.js



/**
 * @copyright: Copyright (C) 2019
 * @desc: base model, provide some common methods
 * @author: Jarry
 * @file: BaseModel.js
 */
var BaseModel_BaseModel = /*#__PURE__*/function () {
  function BaseModel() {
    classCallCheck_default()(this, BaseModel);
  }

  createClass_default()(BaseModel, [{
    key: "pair",
    value: function pair() {
      return Object.entries(this);
    }
  }, {
    key: "keys",
    value: function keys() {
      return Object.keys(this);
    }
  }, {
    key: "set",
    value: function set(key, value) {
      this[key] = value;
      return this;
    }
  }, {
    key: "get",
    value: function get(key) {
      return this[key];
    }
  }, {
    key: "add",
    value: function add(key, value) {
      if (!Object.prototype.hasOwnProperty.call(this, key)) {
        this.set(key, value);
      }

      return this;
    }
  }, {
    key: "addAll",
    value: function addAll(obj) {
      for (var key in obj) {
        this.add(key, obj[key]);
      }

      return this;
    }
  }, {
    key: "toJSON",
    value: function toJSON() {
      var result = {};

      for (var item in this) {
        if (Object.prototype.hasOwnProperty.call(this, item)) {
          result[item] = this[item];
        }
      }

      return result;
    }
  }]);

  return BaseModel;
}();

/* harmony default export */ var base_BaseModel = (BaseModel_BaseModel);
// CONCATENATED MODULE: ../src/model/SegmentModel.js







function SegmentModel_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (SegmentModel_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function SegmentModel_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: Model ofr segment from TS/MP4
 * @author: liuliguo 
 * @file: SegmentModel.js
 */


var SegmentModel_SegmentModel = /*#__PURE__*/function (_BaseModel) {
  inherits_default()(SegmentModel, _BaseModel);

  var _super = SegmentModel_createSuper(SegmentModel);

  function SegmentModel(data) {
    var _this;

    classCallCheck_default()(this, SegmentModel);

    _this = _super.call(this, data);

    defineProperty_default()(assertThisInitialized_default()(_this), "no", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "name", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "duration", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "file", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "start", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "end", 0);

    Object.assign(assertThisInitialized_default()(_this), data);
    return _this;
  }

  return SegmentModel;
}(base_BaseModel);

/* harmony default export */ var model_SegmentModel = (SegmentModel_SegmentModel);
// CONCATENATED MODULE: ../src/data/SegmentPool.js






function SegmentPool_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (SegmentPool_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function SegmentPool_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: segment pool
 * @author: Jarry
 * @file: SegmentPool.js
 */




var SegmentPool_SegmentPool = /*#__PURE__*/function (_BasePool) {
  inherits_default()(SegmentPool, _BasePool);

  var _super = SegmentPool_createSuper(SegmentPool);

  function SegmentPool(data) {
    classCallCheck_default()(this, SegmentPool);

    return _super.call(this, data);
  }

  createClass_default()(SegmentPool, [{
    key: "add",
    value: function add(data) {
      if (!(data instanceof model_SegmentModel)) {
        data = new model_SegmentModel(data);
      } // the number begin in 1


      data.no = this.length + 1;

      if (Utils_Utils.isObject(data)) {
        this.push(data);
      }
    }
  }]);

  return SegmentPool;
}(base_BasePool);

/* harmony default export */ var data_SegmentPool = (SegmentPool_SegmentPool);
// CONCATENATED MODULE: ../src/config/EventsConfig.js
/**
 * @copyright: Copyright (C) 2019
 * @desc: events object
 * @author: liuliguo 
 * @file: EventsConfig.js
 */
var EventsConfig_Events = {
  ProcessorResetEnd: 'DataProcessorController.processorResetEnd',
  DataProcessorReady: 'DataProcessorController.dataProcessorReady',
  // DecodeResetEnd: 'DecodeController.resetEnd',
  DecodeStartDecode: 'DecodeController.startDecode',
  DecodeFlush: 'DecodeController.flush',
  DecodeDecoded: 'DecodeController.decoded',
  DecodeApppendEnd: 'DecodeController.appendEnd',
  DecodeFlushEnd: 'DecodeController.flushEnd',
  DecodeReady: 'DecodeController.ready',
  DemuxResetEnd: 'DemuxController.resetEnd',
  DemuxStartDemux: 'DemuxController.startDemux',
  DemuxLast: 'DemuxController.last',
  DemuxVideo: 'DemuxController.video',
  DemuxAAC: 'DemuxController.AAC',
  DemuxReady: 'DemuxController.ready',
  ImagePlayerRenderEnd: 'ImagePlayer.renderEnd',
  ImagePlayerWait: 'ImagePlayer.wait',
  ImagePlayerReady: 'ImagePlayer.ready',
  ImagePlayerEnd: 'ImagePlayer.end',
  ImagePlayerBuffeUpdate: 'ImagePlayer.bufferUpdate',
  ControlBarPlay: 'ControlBar.onPlay',
  ControlBarPause: 'ControlBar.onPause',
  ControlBarPauseLoading: 'ControlBar.onPauseLoading',
  LoadDataReadBufferByNo: 'LoadData.readBufferByNo',
  LoadDataReadBuffer: 'LoadData.readBuffer',
  LoadDataRead: 'LoadData.onRead',
  LoadDataSeek: 'LoadData.onSeek',
  LoadDataFirstLoaded: 'LoadData.onFirstLoaded',
  LoaderPlayListStart: 'Loader.playlistStart',
  LoaderLoading: 'Loader.onLoading',
  LoaderError: 'Loader.onError',
  LoaderLoaded: 'Loader.onLoaded',
  LoaderUpdateSpeed: 'Loader.updateSpeed',
  LoaderLoadFile: 'Loader.loadFile',
  LoaderPlayListLoaded: 'Loader.playlistLoaded',
  AudioPlayerReady: 'AudioPlayer.MSEReady',
  AudioPlayerDataReady: 'AudioPlayer.dataReady',
  AudioPlayerWait: 'AudioPlayer.wait',
  AudioPlayerEnd: 'AudioPlayer.end',
  AudioPlayerPlaySuccess: 'AudioPlayer.playSuccess',
  AudioPlayerPlayFail: 'AudioPlayer.playFail',
  PlayerMaxPTS: 'DemuxController.maxpts',
  PlayerSeekEnd: 'Player.seekend',
  PlayerSpeedTo: 'Player.speedTo',
  PlayerChangeRate: 'Player.changeRate',
  PlayerChangeSrc: 'Player.changeSrc',
  PlayerPlaying: 'Player.playing',
  PlayerTimeUpdate: 'Player.timeUpdate',
  PlayerbufferUpdate: 'Player.bufferupdate',
  PlayerResetReady: 'Player.resetReady',
  PlayerWait: 'Player.wait',
  PlayerLoadNext: 'Player.loadNext',
  PlayerOnPlay: 'Player.onPlay',
  PlayerOnPause: 'Player.onPause',
  PlayerOnSeek: 'Player.onSeek',
  PlayerOnVolume: 'Player.onVolume',
  PlayerReady: 'Player.ready',

  /**
   * Event handling during player playing
   * @event Player#play
   * @type {Player}
   * 
  */
  PlayerPlay: 'Player.play',
  PlayerReset: 'Player.reset',
  PlayerLoadedMetaData: 'Player.loadedMetaData',

  /**
   * Event handling after playing ends
   * @event Player#end
   * @type {Player}
   * 
  */
  PlayerEnd: 'Player.end',

  /**
   * Event handling when playing pauses
   * @event Player#pause
   * @type {Player}
   * 
  */
  PlayerPause: 'Player.pause',

  /**
   * Event handling when player seeking data
   * @event Player#seeking
   * @type {Player}
   * 
  */
  PlayerSeeking: 'Player.seeking',
  PlayerAlert: 'Player.alert',
  PlayerThrowError: 'Player.throwError',
  StreamDataReady: 'StreamController.dataReady',
  LivingStreamPlay: 'StreamController.livingPlay',
  LivingReloadFile: 'LoaderController.reloadFile'
};
/* harmony default export */ var EventsConfig = (EventsConfig_Events);
// CONCATENATED MODULE: ../src/loader/HLSLoader.js








function HLSLoader_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (HLSLoader_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function HLSLoader_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file HLSLoader
 * @desc
 * hls load module
 * @author Jarry
 */









var HLSLoader_HLSLoader = /*#__PURE__*/function (_BaseLoader) {
  inherits_default()(HLSLoader, _BaseLoader);

  var _super = HLSLoader_createSuper(HLSLoader);

  // segmentPool should be immutability
  function HLSLoader(options) {
    var _this;

    classCallCheck_default()(this, HLSLoader);

    _this = _super.call(this);

    defineProperty_default()(assertThisInitialized_default()(_this), "state", state.IDLE);

    defineProperty_default()(assertThisInitialized_default()(_this), "maxBufferDuration", Config["b" /* BUFFER */].maxDuration);

    defineProperty_default()(assertThisInitialized_default()(_this), "maxBufferSize", Config["b" /* BUFFER */].maxSize);

    defineProperty_default()(assertThisInitialized_default()(_this), "baseUrl", '');

    defineProperty_default()(assertThisInitialized_default()(_this), "options", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "httpWorker", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "sourceData", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "segmentPool", [
      /* new SegmentModel */
    ]);

    defineProperty_default()(assertThisInitialized_default()(_this), "currentNo", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "maxRetryCount", Config["b" /* BUFFER */].maxRetryCount);

    defineProperty_default()(assertThisInitialized_default()(_this), "playerMode", 'LIVE');

    _this.options = options;
    _this.loaderController = _this.options.loaderController;
    _this.dataController = _this.loaderController.dataController;
    _this.httpWorker = options.httpWorker;

    _this.setSegmentPool(new data_SegmentPool());

    _this.playerMode = options.player.playerMode; // debugger;

    _this.events.on(EventsConfig.LivingStreamPlay, function () {// this.clear();
    });

    return _this;
  }

  createClass_default()(HLSLoader, [{
    key: "loadPlaylist",
    value: function loadPlaylist(callback) {
      var _this2 = this;

      this.httpWorker.postMessage({
        type: 'invoke',
        fileType: 'm3u8',
        method: 'get',
        name: 'playlist',
        url: this.sourceURL
      });

      this.httpWorker.onmessage = function (event) {
        var data = event.data;
        var body = event.data.data;

        if (!body) {
          var content = "Get the ".concat(data.fileType, " file error. URL: ").concat(data.url);

          _this2.events.emit(EventsConfig.PlayerAlert, content);

          _this2.events.emit(EventsConfig.LoaderError, content, data);

          var errors = [_this2.state, 'request playlist error.', 'data:', data, content];

          _this2.events.emit(EventsConfig.PlayerThrowError, errors);

          return;
        }

        if (data.name == 'playlist') {
          _this2.parsePlaylist(body, callback);
        }
      };
    }
  }, {
    key: "parsePlaylist",
    value: function parsePlaylist(source, callback) {
      var data = new M3U8Parser_M3U8Parser(source);

      if (!data.segments || !data.segments.length) {
        this.events.emit(EventsConfig.LoaderError, data);
        this.events.emit(EventsConfig.PlayerAlert, 'Parse playlist file error.');
        var errors = [this.state, 'Parse playlist error.', 'data:', data];
        this.events.emit(EventsConfig.PlayerThrowError, errors);
        return;
      }

      var segments = data.segments;
      segments.forEach(function (item) {
        item.start = Utils_Utils.msec2sec(item.start);
        item.end = Utils_Utils.msec2sec(item.end);
        item.duration = Utils_Utils.msec2sec(item.duration);
      });
      this.setSourceData(Object.freeze(data));
      this.segmentPool.addAll(data.segments);
      callback.call(this, data);
    }
  }, {
    key: "clear",
    value: function clear() {
      this.segmentPool.removeAll();
    }
  }, {
    key: "setSourceData",
    value: function setSourceData(sourceData) {
      this.sourceData = sourceData;
    }
  }, {
    key: "getSourceData",
    value: function getSourceData() {
      return this.sourceData;
    }
  }, {
    key: "setSegmentPool",
    value: function setSegmentPool(segmentPool) {
      this.segmentPool = segmentPool;
    }
  }, {
    key: "getSegmentPool",
    value: function getSegmentPool() {
      return this.segmentPool;
    }
  }, {
    key: "isNotFree",
    value: function isNotFree() {
      var notice = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
      notice = '[' + notice + ']loader is not free. please wait.';

      if (this.state !== state.IDLE && this.state !== state.DONE) {
        this.logger.warn('isNotFree', 'check status for loader', this.state);
        return true;
      }

      return false;
    }
  }, {
    key: "getBaseUrl",
    value: function getBaseUrl(file) {
      var sourceURL = this.options.sourceURL;
      var isAbsolute = file.indexOf('//') > -1;

      if (!isAbsolute) {
        var lastSlash = sourceURL.lastIndexOf('/');
        return sourceURL.substr(0, lastSlash + 1);
      }

      return '';
    }
  }, {
    key: "checkLoadCondition",
    value: function checkLoadCondition(segment) {
      // over the pool range
      if (segment.no > this.segmentPool.length) {
        return false;
      } // max duration limit


      if (this.dataController.getLoadDataBufferPool().bufferDuration > this.maxBufferDuration) {
        this.logger.info('checkLoadCondition', 'stop load next segment.', 'bufferDuration:', this.dataController.getLoadDataBufferPool().bufferDuration, 'maxBufferDuration:', this.maxBufferDuration); // debugger;

        return false;
      }

      return true;
    }
    /**
     * load ts file by segment
     * @param {Segment} segment 
     * @param {String} type [optional] 'seek' or 'play'
     * @param {Number} time [optional] millisecond
     */

  }, {
    key: "loadFile",
    value: function loadFile(segment, type, time) {
      var _this3 = this;

      if (!(segment instanceof model_SegmentModel)) {
        return;
      } // only single load process


      if (this.isNotFree() && type !== 'seek' && type !== 'start') {
        // debugger;
        this.logger.warn('loadFile', 'is loading', 'segment:', segment, 'type:', type);
        return;
      }

      if (!this.checkLoadCondition(segment)) {
        this.state = state.IDLE;
        this.logger.warn('loadFile', 'checkLoadCondition failed', 'segment:', segment, 'type:', type);
        return;
      }

      this.currentNo = segment.no;
      var baseUrl = this.getBaseUrl(segment.file);
      var url = baseUrl + segment.file;
      var retryCount = 1;

      var _getRequestURL = function _getRequestURL(url, segment) {
        if (typeof _this3.options.processURL == 'function') {
          return _this3.options.processURL(url, segment);
        }

        return url;
      };

      var _send = function _send() {
        _this3.httpWorker.postMessage({
          type: 'invoke',
          fileType: 'ts',
          method: 'get',
          name: segment.no,
          url: _getRequestURL(url, segment)
        });
      };

      this.state = state.LOADING;
      this.events.emit(EventsConfig.LoaderLoading, segment, type, time);

      this.httpWorker.onmessage = function (event) {
        _this3.state = state.DONE;
        var data = event.data;

        _this3.logger.info('loadfile', 'httpWorker', 'onmessage get data');

        if (!data || data.type === 'error') {
          _this3.state = state.ERROR;

          if (retryCount <= _this3.maxRetryCount) {
            _this3.logger.warn('loadFile', 'retry to load', 'count:', retryCount, 'segment:', segment);

            _send();

            retryCount += 1;
          } else {
            _this3.events.emit(EventsConfig.LoaderError, segment, type, time);

            var content = 'Load file error, please concat administrator.';

            _this3.events.emit(EventsConfig.PlayerAlert, content);

            var errors = [_this3.state, 'Load File error.', 'load count:', retryCount, 'segment:', segment];

            _this3.events.emit(EventsConfig.PlayerThrowError, errors);
          }
        } else if (data.type === 'notice') {
          if (data.noticeType === 'speed') {
            _this3.events.emit(EventsConfig.LoaderUpdateSpeed, data.data);
          }
        } else if (data.fileType === 'ts' && data.name === segment.no) {
          _this3.logger.info('loadFile', 'read success', 'data no:', data.name);

          _this3.state = state.IDLE;

          if (_this3.playerMode === 'LIVE') {
            _this3.events.emit(EventsConfig.LoaderLoaded, data, segment, 'start', 0);
          } else {
            _this3.events.emit(EventsConfig.LoaderLoaded, data, segment, type, time);
          }
        } else {
          _this3.logger.warn('loadFile', 'is not ts file or the segment\'no is not equal.', 'fileType:', data.fileType, 'data:', data);
        }
      };

      _send();
    }
  }, {
    key: "destroy",
    value: function destroy() {
      if (this.httpWorker) {
        this.httpWorker.terminate();
      }
    }
  }]);

  return HLSLoader;
}(loader_BaseLoader);

/* harmony default export */ var loader_HLSLoader = (HLSLoader_HLSLoader);
// CONCATENATED MODULE: ../src/loader/LoaderController.js








function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(Object(source), true).forEach(function (key) { defineProperty_default()(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function LoaderController_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (LoaderController_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function LoaderController_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file Loader.js
 * @desc
 * loader proxy
 * @author Jarry
 */




var LoadersEnum = {
  // HLS, MP4, DASH
  'HLS': loader_HLSLoader
};

var LoaderController_LoaderController = /*#__PURE__*/function (_BaseController) {
  inherits_default()(LoaderController, _BaseController);

  var _super = LoaderController_createSuper(LoaderController);

  function LoaderController(type, options) {
    var _this;

    classCallCheck_default()(this, LoaderController);

    _this = _super.call(this);

    defineProperty_default()(assertThisInitialized_default()(_this), "state", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "exeLoader", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "loadData", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "type", 'HLS');

    defineProperty_default()(assertThisInitialized_default()(_this), "options", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "dataController", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "playerMode", 'LIVE');

    _this.type = type || _this.type;
    _this.player = options.player;
    _this.options = options.player.options;
    _this.dataController = _this.player.dataController;
    _this.playerMode = options.player.playerMode;

    _this.init(_this.type, _this.options);

    return _this;
  }

  createClass_default()(LoaderController, [{
    key: "init",
    value: function init(type, options) {
      this.bindEvent();
      this.setExeLoader(new LoadersEnum[type](_objectSpread({}, options, {
        player: this.player,
        loaderController: this
      })));
      this.setSourceURL(options.sourceURL);

      if (this.player.loadData) {
        this.setLoadData(this.player.loadData);
      } else {
        this.setLoadData(this.dataController.getDataInstance('load', options));
      }

      this.exeLoader.setLoadData(this.loadData);
    }
  }, {
    key: "run",
    value: function run() {
      this.state = state.LOAD_PLAYLIST;
      this.events.emit(EventsConfig.LoaderPlayListStart, this);
      this.logger.info('run', state[this.state], 'url:', this.options.sourceURL);
      this.loadPlaylist();
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      this.events.on(EventsConfig.LoaderLoadFile, function (segment, type, time) {
        _this2.exeLoader.loadFile(segment, type, time);
      });

      if (this.playerMode === 'LIVE') {
        this.events.on(EventsConfig.LivingReloadFile, function () {
          _this2.dataController.clearLoadData(); // this.dataController.loadData.clearBuffer();


          _this2.loadPlaylist();
        });
      }
    }
  }, {
    key: "loadPlaylist",
    value: function loadPlaylist(callback) {
      var _this3 = this;

      this.exeLoader.loadPlaylist(function (data) {
        if (!data) {
          _this3.logger.error('run', 'start load m3u8', 'data:', data);

          return;
        }

        _this3.dataController.setLoadDataSourceData(_this3.exeLoader.getSourceData());

        _this3.dataController.setLoadDataSegmentPool(_this3.exeLoader.getSegmentPool());

        _this3.state = state.LOADED_PLAYLIST;

        _this3.events.emit(EventsConfig.LoaderPlayListLoaded, _this3);

        if (typeof callback === 'function') {
          callback.call(_this3, data);
        }
      });
    }
  }, {
    key: "switchPlaylist",
    value: function switchPlaylist(sourceURL, callback) {
      this.setSourceURL(sourceURL);
      this.dataController.clearLoadData();
      this.state = state.LOAD_PLAYLIST;
      this.events.emit(EventsConfig.LoaderPlayListStart, this);
      this.logger.info('switchPlaylist', state[this.state], 'url:', sourceURL);
      this.loadPlaylist(callback);
    }
  }, {
    key: "setExeLoader",
    value: function setExeLoader(exeLoader) {
      this.exeLoader = exeLoader;
    }
  }, {
    key: "getExeLoader",
    value: function getExeLoader() {
      return this.exeLoader;
    }
  }, {
    key: "setSourceURL",
    value: function setSourceURL(url) {
      this.exeLoader.setSourceURL(url);
    }
  }, {
    key: "getSourceURL",
    value: function getSourceURL() {
      return this.exeLoader.getSourceURL();
    }
  }, {
    key: "setLoadData",
    value: function setLoadData(loadData) {
      this.loadData = loadData;
    }
  }, {
    key: "getLoadData",
    value: function getLoadData() {
      return this.loadData;
    }
  }, {
    key: "getSourceData",
    value: function getSourceData() {
      return this.exeLoader.getSourceData();
    }
  }, {
    key: "destroy",
    value: function destroy() {
      this.exeLoader.destroy();
    }
  }]);

  return LoaderController;
}(base_BaseController);

/* harmony default export */ var loader_LoaderController = (LoaderController_LoaderController);
// CONCATENATED MODULE: ../src/model/BufferModel.js








function BufferModel_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (BufferModel_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function BufferModel_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: arraybuffer Model from segment
 * @author: liuliguo 
 * @file: BufferModel.js
 */


var BufferModel_BufferModel = /*#__PURE__*/function (_BaseModel) {
  inherits_default()(BufferModel, _BaseModel);

  var _super = BufferModel_createSuper(BufferModel);

  function BufferModel(data) {
    var _this;

    classCallCheck_default()(this, BufferModel);

    _this = _super.call(this, data);

    defineProperty_default()(assertThisInitialized_default()(_this), "no", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "start", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "end", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "blob", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "arrayBuffer", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "duration", 0);

    Object.assign(assertThisInitialized_default()(_this), data);
    return _this;
  }

  createClass_default()(BufferModel, [{
    key: "size",
    get: function get() {
      return this.blob.size;
    }
  }]);

  return BufferModel;
}(base_BaseModel);

/* harmony default export */ var model_BufferModel = (BufferModel_BufferModel);
// CONCATENATED MODULE: ../src/data/BufferPool.js






function BufferPool_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (BufferPool_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function BufferPool_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @file BufferPool.js
 * @desc buffer pool
 * @see
 * @author Jarry
 */



var BufferPool_BufferPool = /*#__PURE__*/function (_BasePool) {
  inherits_default()(BufferPool, _BasePool);

  var _super = BufferPool_createSuper(BufferPool);

  // bufferDuration = 0
  // bufferSize = 0
  function BufferPool(data) {
    classCallCheck_default()(this, BufferPool);

    return _super.call(this, data);
  }

  createClass_default()(BufferPool, [{
    key: "add",
    value: function add(data) {
      if (!(data instanceof model_BufferModel)) {
        data = new model_BufferModel(data);
      } // keep the ASC order


      var len = this.length;

      if (len === 0) {
        this.push(data);
        return;
      }

      while (len--) {
        if (data.no <= this[len].no) {
          this.splice(len, 1, data);
          return;
        }
      }

      this.push(data);
      return this;
    }
  }, {
    key: "getBufferSize",
    value: function getBufferSize() {
      if (this.length <= 0) return 0;
      return this.reduce(function (acc, item) {
        if (isNaN(acc)) {
          acc = acc.blob.size;
        }

        return acc + item.blob.size;
      });
    }
  }, {
    key: "getBufferDuration",
    value: function getBufferDuration() {
      if (this.length <= 0) return 0;
      return this.reduce(function (acc, item) {
        if (isNaN(acc)) {
          acc = acc.end - acc.start;
        }

        return acc + (item.end - item.start);
      });
    }
  }, {
    key: "bufferSize",
    get: function get() {
      return this.getBufferSize();
    }
  }, {
    key: "bufferDuration",
    get: function get() {
      return this.getBufferDuration();
    }
  }]);

  return BufferPool;
}(base_BasePool);

/* harmony default export */ var data_BufferPool = (BufferPool_BufferPool);
// CONCATENATED MODULE: ../src/data/LoadData.js








function LoadData_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (LoadData_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function LoadData_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @file LoadData
 * @desc
 * ts load and data format 
 * @author Jarry
 */





var LoadData_LoadData = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(LoadData, _BaseClass);

  var _super = LoadData_createSuper(LoadData);

  function LoadData() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, LoadData);

    _this = _super.call(this);

    defineProperty_default()(assertThisInitialized_default()(_this), "bufferPool", [
      /* new BufferModel */
    ]);

    defineProperty_default()(assertThisInitialized_default()(_this), "sourceData", {});

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    defineProperty_default()(assertThisInitialized_default()(_this), "segmentPool", [
      /* new SegmentModel */
    ]);

    defineProperty_default()(assertThisInitialized_default()(_this), "readBufferNo", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "startLoadTime", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "currentSeekTime", null);

    _this.options = options;

    _this.init();

    return _this;
  }

  createClass_default()(LoadData, [{
    key: "init",
    value: function init() {
      var _this2 = this;

      this.setBufferPool(new data_BufferPool());
      this.events.on(EventsConfig.LoadDataReadBufferByNo, function (no, callback) {
        _this2.readBufferByNo(no, callback);
      });
      this.events.on(EventsConfig.LoadDataReadBuffer, function (time, callback) {
        _this2.readBuffer(time, callback);
      });
      this.events.on(EventsConfig.LoaderLoaded, function (data, segment, type, time) {
        // console.error('Events.LoaderLoaded', data, segment, time, this)
        var buffer = _this2.createBuffer({
          arrayBuffer: data.arrayBuffer
        }, segment);

        _this2.segmentLoaded(segment, buffer);

        if (type === 'seek' && time === _this2.currentSeekTime) {
          _this2.events.emit(EventsConfig.LoadDataSeek, buffer, time);

          _this2.removeBufferByNo(buffer.no);

          return;
        }

        if (time === _this2.startLoadTime) {
          _this2.events.emit(EventsConfig.LoadDataFirstLoaded, buffer, time);
        }
      });
    }
  }, {
    key: "setOptions",
    value: function setOptions(options) {
      Object.assign(this.options, options);
    }
  }, {
    key: "startLoad",
    value: function startLoad() {
      var time = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      this.logger.info('startLoad', 'begin to load ts data', 'time:', time);

      if (isNaN(time)) {
        this.logger.error('seekTime', 'seek', 'time:', time);
        return;
      }

      this.startLoadTime = time;
      this.loadSegmentByTime(time, 'start');
    }
  }, {
    key: "liveStartLoad",
    value: function liveStartLoad() {
      var time = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      this.logger.info('startLoad', 'begin to load ts data', 'time:', time);

      if (isNaN(time)) {
        this.logger.error('seekTime', 'seek', 'time:', time);
        return;
      }

      this.setBufferPool(new data_BufferPool());
      this.startLoadTime = time;
      this.loadSegmentByTime(time, 'start');
    }
  }, {
    key: "clearBuffer",
    value: function clearBuffer() {
      this.removeBufferPool(this.bufferPool.length);
    }
  }, {
    key: "readBuffer",
    value: function readBuffer(time, callback) {
      var segment = this.getSegmentByTime(time);

      if (segment) {
        this.readBufferByNo(segment.no, callback);
      }
    }
  }, {
    key: "segmentLoaded",
    value: function segmentLoaded(segment, buffer) {
      if (buffer) {
        this.addBufferPool(buffer);
      }

      if (segment.no === this.options.player.currentIndex) {
        this.readBufferByNo(segment.no);
      }

      if (segment.no < this.segmentPool.getLast().no) {
        this.loadSegmentByNo(segment.no + 1);
      }
    }
  }, {
    key: "seekTime",
    value: function seekTime(time) {
      if (isNaN(time)) {
        this.logger.error('seekTime', 'seek', 'time:', time);
        return;
      }

      this.currentSeekTime = time;
      var buffer;
      var idx = this.bufferPool.indexOfByTime(time);

      if (idx > -1) {
        buffer = this.bufferPool[idx];
        this.events.emit(EventsConfig.LoadDataSeek, buffer, time);
      } else {
        this.removeBufferPool(this.bufferPool.length);
        this.loadSegmentByTime(time, 'seek');
      }
    }
  }, {
    key: "loadSegmentByTime",
    value: function loadSegmentByTime(time, type) {
      if (isNaN(time)) {
        return;
      }

      var idx = this.segmentPool.indexOfByTime(time);

      if (idx >= 0) {
        var segment = this.segmentPool[idx];
        this.events.emit(EventsConfig.LoaderLoadFile, segment, type, time);
      } else {
        this.logger.error('loadSegmentByTime', 'time over', 'time:', time, 'type:', type);
      }
    }
  }, {
    key: "createBuffer",
    value: function createBuffer(data, segment) {
      if (!data) {
        return;
      }

      var buffer = {
        start: segment.start,
        end: segment.end,
        no: segment.no,
        duration: segment.end - segment.start,
        // blob: data.blob,
        arrayBuffer: data.arrayBuffer
      };
      return new model_BufferModel(buffer);
    }
  }, {
    key: "isValidSegmentNo",
    value: function isValidSegmentNo(no) {
      return !isNaN(no) && no > 0 && no <= this.segmentPool.length;
    }
  }, {
    key: "loadSegmentByNo",
    value: function loadSegmentByNo(no) {
      var idx = no - 1;
      var segment = this.segmentPool.get(idx);

      if (!segment) {
        return;
      }

      this.events.emit(EventsConfig.LoaderLoadFile, segment, 'play');
    }
    /**
     * get buffer from bufferPool and the blob will convert to arrayBuffer
     * @param {number} time 
     * @param {Function} callback [optional] 
     */

  }, {
    key: "readBufferByNo",
    value: function readBufferByNo(no, callback) {
      if (!this.isValidSegmentNo(no)) {
        this.logger.error('readBufferByNo', 'check buffer no', 'is not valid no', no);
        return;
      }

      this.readBufferNo = no;

      callback = callback || function (buffer) {
        this.events.emit(EventsConfig.LoadDataRead, buffer);
      };

      this.getBlobByNo(no, callback);
    }
    /**
     * get segment from segment by time
     * @param {number} time 
     */

  }, {
    key: "getSegmentByTime",
    value: function getSegmentByTime(time) {
      var idx = this.segmentPool.indexOfByTime(time);
      var segment = this.segmentPool[idx];
      return segment;
    }
  }, {
    key: "getBlobByNo",
    value: function getBlobByNo(no, callback) {
      if (isNaN(no)) {
        this.logger.error('getBlobByNo', 'isNaN', 'no:', no);
        return;
      }

      if (this.isBufferReading) {
        this.logger.warn('getBlobByNo', 'isBufferReading', 'no:', no);
        return;
      }

      var buffer;
      this.isBufferReading = true;
      buffer = this.bufferPool.getByKeyValue('no', no)[0];

      if (typeof callback == 'function') {
        callback.call(this, buffer);

        if (buffer) {
          this.removeBufferByNo(buffer.no);
        }
      }

      this.isBufferReading = false;
      return buffer;
    }
  }, {
    key: "addBufferPool",
    value: function addBufferPool(buffer) {
      if (this.bufferPool.length) {
        if (this.bufferPool[0].no === buffer.no + 1) {
          this.bufferPool.unshift(buffer);
          return true;
        }

        var last = this.bufferPool.getLast();

        if (buffer.no - last.no === 1) {
          this.bufferPool.push(buffer);
          return true;
        }

        this.bufferPool.splice(0, this.bufferPool.length);
      }

      this.bufferPool.push(buffer);
    }
  }, {
    key: "removeBufferPool",
    value: function removeBufferPool(idx) {
      // let buffer = this.bufferPool.get(idx)
      // remove all segment before the time
      this.bufferPool.splice(0, idx + 1);
    }
  }, {
    key: "removeBufferByNo",
    value: function removeBufferByNo(no) {
      var idx = this.bufferPool.indexOfByKey('no', no);

      if (idx <= -1) {
        return;
      }

      this.removeBufferPool(idx);

      if (this.bufferPool.length) {
        // while buffer pool is full to read, load next one after last
        if (this.bufferPool.getLast().no < this.segmentPool.getLast().no) {
          this.loadSegmentByNo(this.bufferPool.getLast().no + 1);
        }
      } else if (no < this.segmentPool.getLast().no) {
        this.loadSegmentByNo(no + 1);
      }

      return true;
    }
  }, {
    key: "clear",
    value: function clear() {
      this.sourceData = {};
      this.readBufferNo = null;
      this.currentSeekTime = null;
      this.bufferPool.length = 0;
      this.segmentPool.length = 0;
    }
  }, {
    key: "getSegmentByNo",
    value: function getSegmentByNo(no) {
      // segmentPool is readonly data
      return this.segmentPool.get(no - 1);
    }
  }, {
    key: "getSegment",
    value: function getSegment(time) {
      return this.segmentPool.getByTime(time);
    }
  }, {
    key: "setSourceData",
    value: function setSourceData(sourceData) {
      this.sourceData = sourceData;
    }
  }, {
    key: "getSourceData",
    value: function getSourceData() {
      return this.sourceData;
    }
  }, {
    key: "setBufferPool",
    value: function setBufferPool(bufferPool) {
      this.bufferPool = bufferPool;
    }
  }, {
    key: "getBufferPool",
    value: function getBufferPool() {
      return this.bufferPool;
    }
  }, {
    key: "setSegmentPool",
    value: function setSegmentPool(segmentPool) {
      this.segmentPool = segmentPool;
    }
  }, {
    key: "getSegmentPool",
    value: function getSegmentPool() {
      return this.segmentPool;
    }
  }]);

  return LoadData;
}(base_BaseClass);

/* harmony default export */ var data_LoadData = (LoadData_LoadData);
// CONCATENATED MODULE: ../src/data/DataController.js









function DataController_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (DataController_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function DataController_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @file DataController.js
 * @desc data controller
 * @see
 * @author Jarry
 */


var DataController_DataController = /*#__PURE__*/function (_BaseController) {
  inherits_default()(DataController, _BaseController);

  var _super = DataController_createSuper(DataController);

  function DataController(options) {
    var _this;

    classCallCheck_default()(this, DataController);

    _this = _super.call(this);

    defineProperty_default()(assertThisInitialized_default()(_this), "loadData", null);

    _this.options = options;
    return _this;
  }

  createClass_default()(DataController, [{
    key: "setLoadData",
    value: function setLoadData() {
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }

      this.loadData = construct_default()(data_LoadData, args);
    }
  }, {
    key: "getLoadData",
    value: function getLoadData() {
      return this.loadData;
    }
  }, {
    key: "getLoadDataBufferPool",
    value: function getLoadDataBufferPool() {
      return this.loadData.bufferPool;
    }
  }, {
    key: "setLoadDataSourceData",
    value: function setLoadDataSourceData(sourceData) {
      this.loadData.setSourceData(sourceData);
    }
  }, {
    key: "setLoadDataSegmentPool",
    value: function setLoadDataSegmentPool(segmentPool) {
      this.loadData.setSegmentPool(segmentPool);
    }
  }, {
    key: "startLoad",
    value: function startLoad(startTime) {
      startTime = Math.max(startTime, 0);
      this.startLoadData(startTime);
    }
  }, {
    key: "startLoadData",
    value: function startLoadData(startTime) {
      this.loadData.startLoad(startTime);
    }
  }, {
    key: "clearLoadData",
    value: function clearLoadData() {
      this.loadData.clear();
    }
  }, {
    key: "getDataInstance",
    value: function getDataInstance(type) {
      if (!type) {
        return;
      }

      switch (type) {
        case 'load':
          {
            if (!this.loadData) {
              for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                args[_key2 - 1] = arguments[_key2];
              }

              this.setLoadData.apply(this, args);
            }

            return this.loadData;
          }

        default:
          {
            return null;
          }
      }
    }
  }]);

  return DataController;
}(base_BaseController);
/* harmony default export */ var data_DataController = (DataController_DataController);
// CONCATENATED MODULE: ../src/action/Action.js








function Action_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (Action_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function Action_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: include some operation, for example play, seek , pause
 * @author: liuliguo 
 * @file: Action.js
 */



var Action_Action = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(Action, _BaseClass);

  var _super = Action_createSuper(Action);

  function Action(options) {
    var _this;

    classCallCheck_default()(this, Action);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "checkHanlder", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "resetStatus", {
      processor: false,
      audioPlayer: false
    });

    _this.player = options.player;

    if (!_this.player) {
      return possibleConstructorReturn_default()(_this);
    }

    _this.audioPlayer = options.audioPlayer;
    _this.imagePlayer = options.imagePlayer;
    _this.loadData = options.loadData;

    _this.bindEvent();

    return _this;
  }

  createClass_default()(Action, [{
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      this.events.on(EventsConfig.ProcessorResetEnd, function () {
        _this2.checkResetReady('processor');
      });
      this.events.on(EventsConfig.AudioPlayerReady, function () {
        _this2.checkResetReady('audioPlayer');
      });
      this.events.on(EventsConfig.PlayerResetReady, function () {
        _this2.onResetReady();
      });
      this.events.on(EventsConfig.LoadDataSeek, function (data, timer) {
        _this2.onSeek(data, timer);
      });
      this.events.on(EventsConfig.ImagePlayerRenderEnd, function (time) {
        _this2.onRenderEnd(time);
      });
      this.events.on(EventsConfig.ImagePlayerWait, function () {
        if (_this2.options.playerMode === 'LIVE') {// this.audioPlayer.pause()  
        } else {
          _this2.audioPlayer.pause();
        }
      });
    }
  }, {
    key: "play",
    value: function play(currentTime) {
      this.logger.warn('play', 'play start');
      this.sync(currentTime);
    }
  }, {
    key: "sync",
    value: function sync(time) {
      var player = this.player;
      var audioPlayer = this.audioPlayer;
      var imagePlayer = this.imagePlayer;
      var aOffset = audioPlayer.offset;
      var vOffset = imagePlayer.offset;
      var minTime = Math.min(aOffset, vOffset);
      var maxTime = Math.max(aOffset, vOffset);
      var playbackRate = player.playbackRate;

      if (player.seeking) {
        player.seeking = false;
      }

      if (player.reseting) {
        return;
      }

      if (player.status === 'pause') {
        return;
      }

      if (audioPlayer.status === 'waiting' || imagePlayer.status === 'wait') {
        return;
      }

      if (player.status === 'end') {
        if (!audioPlayer.paused) {
          audioPlayer.pause();
        }

        return;
      }

      this.setCurrentTime(time);

      if (time < minTime) {
        this.sync(minTime);
        return;
      } // debugger;


      if (this.player.playerMode === 'LIVE') {
        if (time <= vOffset) {
          imagePlayer.render(vOffset);
          return;
        }

        if (true) {
          imagePlayer.render(time);
          return;
        }
      } else {
        if (time >= aOffset && time <= vOffset) {
          this.events.once(EventsConfig.AudioPlayerPlaySuccess, function () {
            imagePlayer.render(vOffset);
          });
          audioPlayer.playbackRate = playbackRate;
          audioPlayer.play();
        }

        if (time >= vOffset && time <= aOffset) {
          imagePlayer.render(time);
          return;
        } //audio and image start play


        if (time > maxTime) {
          this.audioPlayer.playbackRate = playbackRate;
          this.audioPlayer.play();
          imagePlayer.render(time);
        }
      }
    }
  }, {
    key: "setCurrentTime",
    value: function setCurrentTime(time) {
      this.player.currentTime = time;
      this.events.emit(EventsConfig.PlayerTimeUpdate, time);
    }
  }, {
    key: "pause",
    value: function pause() {
      this.audioPlayer.pause();
      this.clearDrawHanlder();
    }
  }, {
    key: "seek",
    value: function seek(time) {
      var _this3 = this;

      var videoBuffered = this.imagePlayer.isBuffered(time);
      var audioBuffered = this.audioPlayer.isBuffered(time);
      this.player.pause(); //video and audio have the same time period

      if (videoBuffered && audioBuffered) {
        this.logger.warn('seek', "seek in buffer, time: ".concat(time, ", buffer: ").concat(this.player.buffer()[0], ", ").concat(this.player.buffer()[1]));

        this.audioPlayer.onSeekedHandler = function () {
          _this3.player.play();
        };

        this.audioPlayer.currentTime = time;
      } else {
        this.reset();
      }
    }
  }, {
    key: "reset",
    value: function reset(value) {
      this.logger.info('reset', 'reset start');
      this.player.reseting = true;
      this.events.emit(EventsConfig.PlayerReset, value);
      this.resetStatus = {
        processor: false,
        audioPlayer: false
      };
      this.player.processController.reset();
      this.player.streamController.reset();
      this.player.audioPlayer.reset(value);
      this.player.imagePlayer.reset();
      this.player.currentIndex = null;
    }
  }, {
    key: "checkResetReady",
    value: function checkResetReady(type) {
      var resetStatus = this.resetStatus;

      if (type && typeof type === 'string') {
        resetStatus[type] = true;
        var keys = Object.keys(resetStatus);

        for (var i = 0; i < keys.length; i++) {
          if (!resetStatus[keys[i]]) {
            return false;
          }
        }

        this.logger.warn('checkResetReady', 'reset ready');
        this.events.emit(EventsConfig.PlayerResetReady);
      }
    }
  }, {
    key: "onResetReady",
    value: function onResetReady() {
      this.player.reseting = false;
      this.logger.info('onResetReady', 'reset Ready');

      if (this.player.changing) {
        this.events.emit(EventsConfig.DataProcessorReady);
      }

      if (this.player.seeking) {
        this.player.loadData.seekTime(this.player.currentTime / 1000);
      }
    }
  }, {
    key: "onSeek",
    value: function onSeek(data, timer) {
      var currentTime = this.player.currentTime;
      this.logger.info('onseek', currentTime, data, data.no, timer);

      if (data && data.no && Math.abs(currentTime - Math.floor(timer * 1000)) < 2) {
        this.player.currentIndex = data.no;
        this.logger.info('seektime:', data.no, timer, this.player.currentTime);
        this.player.seekSegmentNo = data.no;
        this.player.streamController.startLoad(data.no);
      } else {
        this.logger.warn('seek failue, not found data', currentTime, data, timer);
      }
    }
  }, {
    key: "clearDrawHanlder",
    value: function clearDrawHanlder() {
      clearTimeout(this.drawFrameHanlder);
      this.drawFrameHanlder = null;
    }
  }, {
    key: "onRenderEnd",
    value: function onRenderEnd() {
      if (this.player.seekTime) {
        this.logger.info('onRenderEnd', 'seektoRenderTime:', Date.now() - this.player.seekTime);
        this.player.seekTime = null;
      }

      var imagePlayer = this.imagePlayer;
      var audioPlayer = this.audioPlayer;
      var player = this.player;
      var playbackRate = player.playbackRate;
      var aCurrentTime = audioPlayer.currentTime;
      var vCurrentTime = imagePlayer.currentTime;
      var aOffset = audioPlayer.offset;
      var fragDuration = imagePlayer.fragDuration;
      var delay = 0;

      if (this.player.options.playerMode === 'LIVE') {
        delay = 0;
      } else {
        delay = aCurrentTime - vCurrentTime;
      }

      var nextTime = 0; //only play image

      if (vCurrentTime < aOffset) {
        this.drawNext(vCurrentTime + fragDuration * playbackRate, fragDuration);
        return;
      }

      if (delay > 0) {
        if (delay > fragDuration) {
          nextTime = vCurrentTime + Math.ceil(delay / fragDuration + playbackRate) * fragDuration;
          fragDuration = nextTime - aCurrentTime;
        } else {
          nextTime = vCurrentTime + fragDuration * playbackRate;
          fragDuration = fragDuration - delay;
        }
      } else {
        nextTime = vCurrentTime + fragDuration * playbackRate;
        fragDuration = fragDuration - delay;
      } // console.log(delay, nextTime);


      if (this.player.options.playerMode === 'LIVE') {
        this.drawNext(nextTime, imagePlayer.fragDuration);
      } else {
        this.drawNext(nextTime, fragDuration);
      }
    }
  }, {
    key: "drawNext",
    value: function drawNext(time, spanTime) {
      var _this4 = this;

      if (this.drawFrameHanlder) {
        this.clearDrawHanlder();
      }

      this.drawFrameHanlder = setTimeout(function () {
        _this4.sync(time);
      }, spanTime);
    }
  }]);

  return Action;
}(base_BaseClass);


// CONCATENATED MODULE: ../src/lib/jmuxer.js








function jmuxer_createForOfIteratorHelper(o) { if (typeof Symbol === "undefined" || o[Symbol.iterator] == null) { if (Array.isArray(o) || (o = jmuxer_unsupportedIterableToArray(o))) { var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var it, normalCompletion = true, didErr = false, err; return { s: function s() { it = o[Symbol.iterator](); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }

function jmuxer_unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return jmuxer_arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(n); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return jmuxer_arrayLikeToArray(o, minLen); }

function jmuxer_arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function jmuxer_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (jmuxer_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function jmuxer_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

var jmuxer_logger;
var errorLogger;

function jmuxer_setLogger() {
  /*eslint-disable */
  jmuxer_logger = console.log;
  errorLogger = console.error;
  /*eslint-enable */
}

function log(message) {
  if (jmuxer_logger) {
    for (var _len = arguments.length, optionalParams = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      optionalParams[_key - 1] = arguments[_key];
    }

    jmuxer_logger.apply(void 0, [message].concat(optionalParams));
  }
}

function jmuxer_error(message) {
  if (errorLogger) {
    for (var _len2 = arguments.length, optionalParams = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
      optionalParams[_key2 - 1] = arguments[_key2];
    }

    errorLogger.apply(void 0, [message].concat(optionalParams));
  }
}

var jmuxer_NALU = /*#__PURE__*/function () {
  createClass_default()(NALU, null, [{
    key: "type",
    value: function type(nalu) {
      if (nalu.ntype in NALU.TYPES) {
        return NALU.TYPES[nalu.ntype];
      } else {
        return 'UNKNOWN';
      }
    }
  }, {
    key: "NDR",
    get: function get() {
      return 1;
    }
  }, {
    key: "IDR",
    get: function get() {
      return 5;
    }
  }, {
    key: "SEI",
    get: function get() {
      return 6;
    }
  }, {
    key: "SPS",
    get: function get() {
      return 7;
    }
  }, {
    key: "PPS",
    get: function get() {
      return 8;
    }
  }, {
    key: "AUD",
    get: function get() {
      return 9;
    }
  }, {
    key: "TYPES",
    get: function get() {
      var _ref;

      return _ref = {}, defineProperty_default()(_ref, NALU.IDR, 'IDR'), defineProperty_default()(_ref, NALU.SEI, 'SEI'), defineProperty_default()(_ref, NALU.SPS, 'SPS'), defineProperty_default()(_ref, NALU.PPS, 'PPS'), defineProperty_default()(_ref, NALU.NDR, 'NDR'), defineProperty_default()(_ref, NALU.AUD, 'AUD'), _ref;
    }
  }]);

  function NALU(data) {
    classCallCheck_default()(this, NALU);

    this.payload = data;
    this.nri = (this.payload[0] & 0x60) >> 5;
    this.ntype = this.payload[0] & 0x1f;
  }

  createClass_default()(NALU, [{
    key: "toString",
    value: function toString() {
      return "".concat(NALU.type(this), ": NRI: ").concat(this.getNri());
    }
  }, {
    key: "getNri",
    value: function getNri() {
      return this.nri >> 6;
    }
  }, {
    key: "type",
    value: function type() {
      return this.ntype;
    }
  }, {
    key: "isKeyframe",
    value: function isKeyframe() {
      return this.ntype == NALU.IDR;
    }
  }, {
    key: "getSize",
    value: function getSize() {
      return 4 + this.payload.byteLength;
    }
  }, {
    key: "getData",
    value: function getData() {
      var result = new Uint8Array(this.getSize());
      var view = new DataView(result.buffer);
      view.setUint32(0, this.getSize() - 4);
      result.set(this.payload, 4);
      return result;
    }
  }]);

  return NALU;
}();
/**
 * Parser for exponential Golomb codes, a variable-bitwidth number encoding scheme used by h264.
*/


var jmuxer_ExpGolomb = /*#__PURE__*/function () {
  function ExpGolomb(data) {
    classCallCheck_default()(this, ExpGolomb);

    this.data = data;
    this.index = 0;
    this.bitLength = data.byteLength * 8;
  }

  createClass_default()(ExpGolomb, [{
    key: "skipBits",
    value: function skipBits(size) {
      // console.log(`  skip bits: size=${size}, ${this.index}.`);
      if (this.bitsAvailable < size) {
        //throw new Error('no bytes available');
        return false;
      }

      this.index += size;
    }
  }, {
    key: "readBits",
    value: function readBits(size) {
      var moveIndex = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
      // console.log(`  read bits: size=${size}, ${this.index}.`);
      var result = this.getBits(size, this.index, moveIndex); // console.log(`    read bits: result=${result}`);

      return result;
    }
  }, {
    key: "getBits",
    value: function getBits(size, offsetBits) {
      var moveIndex = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;

      if (this.bitsAvailable < size) {
        //throw new Error('no bytes available');
        return 0;
      }

      var offset = offsetBits % 8;
      var byte = this.data[offsetBits / 8 | 0] & 0xff >>> offset;
      var bits = 8 - offset;

      if (bits >= size) {
        if (moveIndex) {
          this.index += size;
        }

        return byte >> bits - size;
      } else {
        if (moveIndex) {
          this.index += bits;
        }

        var nextSize = size - bits;
        return byte << nextSize | this.getBits(nextSize, offsetBits + bits, moveIndex);
      }
    }
  }, {
    key: "skipLZ",
    value: function skipLZ() {
      var leadingZeroCount;

      for (leadingZeroCount = 0; leadingZeroCount < this.bitLength - this.index; ++leadingZeroCount) {
        if (this.getBits(1, this.index + leadingZeroCount, false) !== 0) {
          // console.log(`  skip LZ  : size=${leadingZeroCount}, ${this.index}.`);
          this.index += leadingZeroCount;
          return leadingZeroCount;
        }
      }

      return leadingZeroCount;
    }
  }, {
    key: "skipUEG",
    value: function skipUEG() {
      this.skipBits(1 + this.skipLZ());
    }
  }, {
    key: "skipEG",
    value: function skipEG() {
      this.skipBits(1 + this.skipLZ());
    }
  }, {
    key: "readUEG",
    value: function readUEG() {
      var prefix = this.skipLZ();
      return this.readBits(prefix + 1) - 1;
    }
  }, {
    key: "readEG",
    value: function readEG() {
      var value = this.readUEG();

      if (0x01 & value) {
        // the number is odd if the low order bit is set
        return 1 + value >>> 1; // add 1 to make it even, and divide by 2
      } else {
        return -1 * (value >>> 1); // divide by two then make it negative
      }
    }
  }, {
    key: "readBoolean",
    value: function readBoolean() {
      return this.readBits(1) === 1;
    }
  }, {
    key: "readUByte",
    value: function readUByte() {
      var numberOfBytes = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
      return this.readBits(numberOfBytes * 8);
    }
  }, {
    key: "readUShort",
    value: function readUShort() {
      return this.readBits(16);
    }
  }, {
    key: "readUInt",
    value: function readUInt() {
      return this.readBits(32);
    }
  }, {
    key: "bitsAvailable",
    get: function get() {
      return this.bitLength - this.index;
    }
  }]);

  return ExpGolomb;
}();

var jmuxer_H264Parser = /*#__PURE__*/function () {
  createClass_default()(H264Parser, null, [{
    key: "extractNALu",
    value: function extractNALu(buffer) {
      var i = 0,
          length = buffer.byteLength,
          value,
          state = 0,
          result = [],
          lastIndex;

      while (i < length) {
        value = buffer[i++]; // finding 3 or 4-byte start codes (00 00 01 OR 00 00 00 01)

        switch (state) {
          case 0:
            if (value === 0) {
              state = 1;
            }

            break;

          case 1:
            if (value === 0) {
              state = 2;
            } else {
              state = 0;
            }

            break;

          case 2:
          case 3:
            if (value === 0) {
              state = 3;
            } else if (value === 1 && i < length) {
              if (lastIndex) {
                result.push(buffer.subarray(lastIndex, i - state - 1));
              }

              lastIndex = i;
              state = 0;
            } else {
              state = 0;
            }

            break;

          default:
            break;
        }
      }

      if (lastIndex) {
        result.push(buffer.subarray(lastIndex, length));
      }

      return result;
    }
    /**
     * Advance the ExpGolomb decoder past a scaling list. The scaling
     * list is optionally transmitted as part of a sequence parameter
     * set and is not relevant to transmuxing.
     * @param decoder {ExpGolomb} exp golomb decoder
     * @param count {number} the number of entries in this scaling list
     * @see Recommendation ITU-T H.264, Section 7.3.2.1.1.1
     */

  }, {
    key: "skipScalingList",
    value: function skipScalingList(decoder, count) {
      var lastScale = 8,
          nextScale = 8,
          deltaScale;

      for (var j = 0; j < count; j++) {
        if (nextScale !== 0) {
          deltaScale = decoder.readEG();
          nextScale = (lastScale + deltaScale + 256) % 256;
        }

        lastScale = nextScale === 0 ? lastScale : nextScale;
      }
    }
    /**
     * Read a sequence parameter set and return some interesting video
     * properties. A sequence parameter set is the H264 metadata that
     * describes the properties of upcoming video frames.
     * @param data {Uint8Array} the bytes of a sequence parameter set
     * @return {object} an object with configuration parsed from the
     * sequence parameter set, including the dimensions of the
     * associated video frames.
     */

  }, {
    key: "readSPS",
    value: function readSPS(data) {
      var decoder = new jmuxer_ExpGolomb(data);
      var frameCropLeftOffset = 0,
          frameCropRightOffset = 0,
          frameCropTopOffset = 0,
          frameCropBottomOffset = 0,
          sarScale = 1,
          profileIdc,
          profileCompat,
          levelIdc,
          numRefFramesInPicOrderCntCycle,
          picWidthInMbsMinus1,
          picHeightInMapUnitsMinus1,
          frameMbsOnlyFlag,
          scalingListCount;
      decoder.readUByte();
      profileIdc = decoder.readUByte(); // profile_idc

      profileCompat = decoder.readBits(5); // constraint_set[0-4]_flag, u(5)

      decoder.skipBits(3); // reserved_zero_3bits u(3),

      levelIdc = decoder.readUByte(); // level_idc u(8)

      decoder.skipUEG(); // seq_parameter_set_id
      // some profiles have more optional data we don't need

      if (profileIdc === 100 || profileIdc === 110 || profileIdc === 122 || profileIdc === 244 || profileIdc === 44 || profileIdc === 83 || profileIdc === 86 || profileIdc === 118 || profileIdc === 128) {
        var chromaFormatIdc = decoder.readUEG();

        if (chromaFormatIdc === 3) {
          decoder.skipBits(1); // separate_colour_plane_flag
        }

        decoder.skipUEG(); // bit_depth_luma_minus8

        decoder.skipUEG(); // bit_depth_chroma_minus8

        decoder.skipBits(1); // qpprime_y_zero_transform_bypass_flag

        if (decoder.readBoolean()) {
          // seq_scaling_matrix_present_flag
          scalingListCount = chromaFormatIdc !== 3 ? 8 : 12;

          for (var i = 0; i < scalingListCount; ++i) {
            if (decoder.readBoolean()) {
              // seq_scaling_list_present_flag[ i ]
              if (i < 6) {
                H264Parser.skipScalingList(decoder, 16);
              } else {
                H264Parser.skipScalingList(decoder, 64);
              }
            }
          }
        }
      }

      decoder.skipUEG(); // log2_max_frame_num_minus4

      var picOrderCntType = decoder.readUEG();

      if (picOrderCntType === 0) {
        decoder.readUEG(); // log2_max_pic_order_cnt_lsb_minus4
      } else if (picOrderCntType === 1) {
        decoder.skipBits(1); // delta_pic_order_always_zero_flag

        decoder.skipEG(); // offset_for_non_ref_pic

        decoder.skipEG(); // offset_for_top_to_bottom_field

        numRefFramesInPicOrderCntCycle = decoder.readUEG();

        for (var _i = 0; _i < numRefFramesInPicOrderCntCycle; ++_i) {
          decoder.skipEG(); // offset_for_ref_frame[ i ]
        }
      }

      decoder.skipUEG(); // max_num_ref_frames

      decoder.skipBits(1); // gaps_in_frame_num_value_allowed_flag

      picWidthInMbsMinus1 = decoder.readUEG();
      picHeightInMapUnitsMinus1 = decoder.readUEG();
      frameMbsOnlyFlag = decoder.readBits(1);

      if (frameMbsOnlyFlag === 0) {
        decoder.skipBits(1); // mb_adaptive_frame_field_flag
      }

      decoder.skipBits(1); // direct_8x8_inference_flag

      if (decoder.readBoolean()) {
        // frame_cropping_flag
        frameCropLeftOffset = decoder.readUEG();
        frameCropRightOffset = decoder.readUEG();
        frameCropTopOffset = decoder.readUEG();
        frameCropBottomOffset = decoder.readUEG();
      }

      if (decoder.readBoolean()) {
        // vui_parameters_present_flag
        if (decoder.readBoolean()) {
          // aspect_ratio_info_present_flag
          var sarRatio;
          var aspectRatioIdc = decoder.readUByte();

          switch (aspectRatioIdc) {
            case 1:
              sarRatio = [1, 1];
              break;

            case 2:
              sarRatio = [12, 11];
              break;

            case 3:
              sarRatio = [10, 11];
              break;

            case 4:
              sarRatio = [16, 11];
              break;

            case 5:
              sarRatio = [40, 33];
              break;

            case 6:
              sarRatio = [24, 11];
              break;

            case 7:
              sarRatio = [20, 11];
              break;

            case 8:
              sarRatio = [32, 11];
              break;

            case 9:
              sarRatio = [80, 33];
              break;

            case 10:
              sarRatio = [18, 11];
              break;

            case 11:
              sarRatio = [15, 11];
              break;

            case 12:
              sarRatio = [64, 33];
              break;

            case 13:
              sarRatio = [160, 99];
              break;

            case 14:
              sarRatio = [4, 3];
              break;

            case 15:
              sarRatio = [3, 2];
              break;

            case 16:
              sarRatio = [2, 1];
              break;

            case 255:
              {
                sarRatio = [decoder.readUByte() << 8 | decoder.readUByte(), decoder.readUByte() << 8 | decoder.readUByte()];
                break;
              }
          }

          if (sarRatio) {
            sarScale = sarRatio[0] / sarRatio[1];
          }
        }

        if (decoder.readBoolean()) {
          decoder.skipBits(1);
        }

        if (decoder.readBoolean()) {
          decoder.skipBits(4);

          if (decoder.readBoolean()) {
            decoder.skipBits(24);
          }
        }

        if (decoder.readBoolean()) {
          decoder.skipUEG();
          decoder.skipUEG();
        }

        if (decoder.readBoolean()) {
          var unitsInTick = decoder.readUInt();
          var timeScale = decoder.readUInt();
          var fixedFrameRate = decoder.readBoolean();
        }
      }

      return {
        width: Math.ceil(((picWidthInMbsMinus1 + 1) * 16 - frameCropLeftOffset * 2 - frameCropRightOffset * 2) * sarScale),
        height: (2 - frameMbsOnlyFlag) * (picHeightInMapUnitsMinus1 + 1) * 16 - (frameMbsOnlyFlag ? 2 : 4) * (frameCropTopOffset + frameCropBottomOffset)
      };
    }
  }]);

  function H264Parser(remuxer) {
    classCallCheck_default()(this, H264Parser);

    this.remuxer = remuxer;
    this.track = remuxer.mp4track;
  }

  createClass_default()(H264Parser, [{
    key: "parseSPS",
    value: function parseSPS(sps) {
      var config = H264Parser.readSPS(new Uint8Array(sps));
      this.track.width = config.width;
      this.track.height = config.height;
      this.track.sps = [new Uint8Array(sps)];
      this.track.codec = 'avc1.';
      var codecarray = new DataView(sps.buffer, sps.byteOffset + 1, 4);

      for (var i = 0; i < 3; ++i) {
        var h = codecarray.getUint8(i).toString(16);

        if (h.length < 2) {
          h = '0' + h;
        }

        this.track.codec += h;
      }
    }
  }, {
    key: "parsePPS",
    value: function parsePPS(pps) {
      this.track.pps = [new Uint8Array(pps)];
    }
  }, {
    key: "parseNAL",
    value: function parseNAL(unit) {
      if (!unit) return false;
      var push = false;

      switch (unit.type()) {
        case jmuxer_NALU.NDR:
          push = true;
          break;

        case jmuxer_NALU.IDR:
          push = true;
          break;

        case jmuxer_NALU.PPS:
          if (!this.track.pps) {
            this.parsePPS(unit.getData().subarray(4));

            if (!this.remuxer.readyToDecode && this.track.pps && this.track.sps) {
              this.remuxer.readyToDecode = true;
            }
          }

          push = true;
          break;

        case jmuxer_NALU.SPS:
          if (!this.track.sps) {
            this.parseSPS(unit.getData().subarray(4));

            if (!this.remuxer.readyToDecode && this.track.pps && this.track.sps) {
              this.remuxer.readyToDecode = true;
            }
          }

          push = true;
          break;

        case jmuxer_NALU.AUD:
          log('AUD - ignoing and disable HD mode for live channel');

          if (this.remuxer.isHDAvail) {
            this.remuxer.isHDAvail = false;
          }

          break;

        case jmuxer_NALU.SEI:
          log('SEI - ignoing');
          break;

        default:
      }

      return push;
    }
  }]);

  return H264Parser;
}();

var jmuxer_Event = /*#__PURE__*/function () {
  function Event(type) {
    classCallCheck_default()(this, Event);

    this.listener = {};
    this.type = type | '';
  }

  createClass_default()(Event, [{
    key: "on",
    value: function on(event, fn) {
      if (!this.listener[event]) {
        this.listener[event] = [];
      }

      this.listener[event].push(fn);
      return true;
    }
  }, {
    key: "off",
    value: function off(event, fn) {
      if (this.listener[event]) {
        var index = this.listener[event].indexOf(fn);

        if (index > -1) {
          this.listener[event].splice(index, 1);
        }

        return true;
      }

      return false;
    }
  }, {
    key: "offAll",
    value: function offAll() {
      this.listener = {};
    }
  }, {
    key: "dispatch",
    value: function dispatch(event, data) {
      if (this.listener[event]) {
        this.listener[event].map(function (each) {
          each.apply(null, [data]);
        });
        return true;
      }

      return false;
    }
  }]);

  return Event;
}();
/**
 * Generate MP4 Box
 * taken from: https://github.com/dailymotion/hls.js
 */


var UINT32_MAX = Math.pow(2, 32) - 1;

var jmuxer_MP4 = /*#__PURE__*/function () {
  function MP4() {
    classCallCheck_default()(this, MP4);
  }

  createClass_default()(MP4, null, [{
    key: "init",
    value: function init() {
      MP4.types = {
        avc1: [],
        // codingname
        avcC: [],
        btrt: [],
        dinf: [],
        dref: [],
        esds: [],
        ftyp: [],
        hdlr: [],
        mdat: [],
        mdhd: [],
        mdia: [],
        mfhd: [],
        minf: [],
        moof: [],
        moov: [],
        mp4a: [],
        mvex: [],
        mvhd: [],
        sdtp: [],
        stbl: [],
        stco: [],
        stsc: [],
        stsd: [],
        stsz: [],
        stts: [],
        tfdt: [],
        tfhd: [],
        traf: [],
        trak: [],
        trun: [],
        trex: [],
        tkhd: [],
        vmhd: [],
        smhd: []
      };
      var i;

      for (i in MP4.types) {
        if (MP4.types.hasOwnProperty(i)) {
          MP4.types[i] = [i.charCodeAt(0), i.charCodeAt(1), i.charCodeAt(2), i.charCodeAt(3)];
        }
      }

      var videoHdlr = new Uint8Array([0x00, // version 0
      0x00, 0x00, 0x00, // flags
      0x00, 0x00, 0x00, 0x00, // pre_defined
      0x76, 0x69, 0x64, 0x65, // handler_type: 'vide'
      0x00, 0x00, 0x00, 0x00, // reserved
      0x00, 0x00, 0x00, 0x00, // reserved
      0x00, 0x00, 0x00, 0x00, // reserved
      0x56, 0x69, 0x64, 0x65, 0x6f, 0x48, 0x61, 0x6e, 0x64, 0x6c, 0x65, 0x72, 0x00 // name: 'VideoHandler'
      ]);
      var audioHdlr = new Uint8Array([0x00, // version 0
      0x00, 0x00, 0x00, // flags
      0x00, 0x00, 0x00, 0x00, // pre_defined
      0x73, 0x6f, 0x75, 0x6e, // handler_type: 'soun'
      0x00, 0x00, 0x00, 0x00, // reserved
      0x00, 0x00, 0x00, 0x00, // reserved
      0x00, 0x00, 0x00, 0x00, // reserved
      0x53, 0x6f, 0x75, 0x6e, 0x64, 0x48, 0x61, 0x6e, 0x64, 0x6c, 0x65, 0x72, 0x00 // name: 'SoundHandler'
      ]);
      MP4.HDLR_TYPES = {
        video: videoHdlr,
        audio: audioHdlr
      };
      var dref = new Uint8Array([0x00, // version 0
      0x00, 0x00, 0x00, // flags
      0x00, 0x00, 0x00, 0x01, // entry_count
      0x00, 0x00, 0x00, 0x0c, // entry_size
      0x75, 0x72, 0x6c, 0x20, // 'url' type
      0x00, // version 0
      0x00, 0x00, 0x01 // entry_flags
      ]);
      var stco = new Uint8Array([0x00, // version
      0x00, 0x00, 0x00, // flags
      0x00, 0x00, 0x00, 0x00 // entry_count
      ]);
      MP4.STTS = MP4.STSC = MP4.STCO = stco;
      MP4.STSZ = new Uint8Array([0x00, // version
      0x00, 0x00, 0x00, // flags
      0x00, 0x00, 0x00, 0x00, // sample_size
      0x00, 0x00, 0x00, 0x00 // sample_count
      ]);
      MP4.VMHD = new Uint8Array([0x00, // version
      0x00, 0x00, 0x01, // flags
      0x00, 0x00, // graphicsmode
      0x00, 0x00, 0x00, 0x00, 0x00, 0x00 // opcolor
      ]);
      MP4.SMHD = new Uint8Array([0x00, // version
      0x00, 0x00, 0x00, // flags
      0x00, 0x00, // balance
      0x00, 0x00 // reserved
      ]);
      MP4.STSD = new Uint8Array([0x00, // version 0
      0x00, 0x00, 0x00, // flags
      0x00, 0x00, 0x00, 0x01]); // entry_count

      var majorBrand = new Uint8Array([105, 115, 111, 109]); // isom

      var avc1Brand = new Uint8Array([97, 118, 99, 49]); // avc1

      var minorVersion = new Uint8Array([0, 0, 0, 1]);
      MP4.FTYP = MP4.box(MP4.types.ftyp, majorBrand, minorVersion, majorBrand, avc1Brand);
      MP4.DINF = MP4.box(MP4.types.dinf, MP4.box(MP4.types.dref, dref));
    }
  }, {
    key: "box",
    value: function box(type) {
      for (var _len3 = arguments.length, payload = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
        payload[_key3 - 1] = arguments[_key3];
      }

      var size = 8,
          i = payload.length,
          len = i,
          result; // calculate the total size we need to allocate

      while (i--) {
        size += payload[i].byteLength;
      }

      result = new Uint8Array(size);
      result[0] = size >> 24 & 0xff;
      result[1] = size >> 16 & 0xff;
      result[2] = size >> 8 & 0xff;
      result[3] = size & 0xff;
      result.set(type, 4); // copy the payload into the result

      for (i = 0, size = 8; i < len; ++i) {
        // copy payload[i] array @ offset size
        result.set(payload[i], size);
        size += payload[i].byteLength;
      }

      return result;
    }
  }, {
    key: "hdlr",
    value: function hdlr(type) {
      return MP4.box(MP4.types.hdlr, MP4.HDLR_TYPES[type]);
    }
  }, {
    key: "mdat",
    value: function mdat(data) {
      return MP4.box(MP4.types.mdat, data);
    }
  }, {
    key: "mdhd",
    value: function mdhd(timescale, duration) {
      duration *= timescale;
      var upperWordDuration = Math.floor(duration / (UINT32_MAX + 1));
      var lowerWordDuration = Math.floor(duration % (UINT32_MAX + 1));
      return MP4.box(MP4.types.mdhd, new Uint8Array([0x01, // version 1
      0x00, 0x00, 0x00, // flags
      0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x02, // creation_time
      0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x03, // modification_time
      timescale >> 24 & 0xFF, timescale >> 16 & 0xFF, timescale >> 8 & 0xFF, timescale & 0xFF, // timescale
      upperWordDuration >> 24, upperWordDuration >> 16 & 0xFF, upperWordDuration >> 8 & 0xFF, upperWordDuration & 0xFF, lowerWordDuration >> 24, lowerWordDuration >> 16 & 0xFF, lowerWordDuration >> 8 & 0xFF, lowerWordDuration & 0xFF, 0x55, 0xc4, // 'und' language (undetermined)
      0x00, 0x00]));
    }
  }, {
    key: "mdia",
    value: function mdia(track) {
      return MP4.box(MP4.types.mdia, MP4.mdhd(track.timescale, track.duration), MP4.hdlr(track.type), MP4.minf(track));
    }
  }, {
    key: "mfhd",
    value: function mfhd(sequenceNumber) {
      return MP4.box(MP4.types.mfhd, new Uint8Array([0x00, 0x00, 0x00, 0x00, // flags
      sequenceNumber >> 24, sequenceNumber >> 16 & 0xFF, sequenceNumber >> 8 & 0xFF, sequenceNumber & 0xFF // sequence_number
      ]));
    }
  }, {
    key: "minf",
    value: function minf(track) {
      if (track.type === 'audio') {
        return MP4.box(MP4.types.minf, MP4.box(MP4.types.smhd, MP4.SMHD), MP4.DINF, MP4.stbl(track));
      } else {
        return MP4.box(MP4.types.minf, MP4.box(MP4.types.vmhd, MP4.VMHD), MP4.DINF, MP4.stbl(track));
      }
    }
  }, {
    key: "moof",
    value: function moof(sn, baseMediaDecodeTime, track) {
      return MP4.box(MP4.types.moof, MP4.mfhd(sn), MP4.traf(track, baseMediaDecodeTime));
    }
    /**
     * @param tracks... (optional) {array} the tracks associated with this movie
     */

  }, {
    key: "moov",
    value: function moov(tracks, duration, timescale) {
      var i = tracks.length,
          boxes = [];

      while (i--) {
        boxes[i] = MP4.trak(tracks[i]);
      }

      return MP4.box.apply(null, [MP4.types.moov, MP4.mvhd(timescale, duration)].concat(boxes).concat(MP4.mvex(tracks)));
    }
  }, {
    key: "mvex",
    value: function mvex(tracks) {
      var i = tracks.length,
          boxes = [];

      while (i--) {
        boxes[i] = MP4.trex(tracks[i]);
      }

      return MP4.box.apply(null, [MP4.types.mvex].concat(boxes));
    }
  }, {
    key: "mvhd",
    value: function mvhd(timescale, duration) {
      duration *= timescale;
      var upperWordDuration = Math.floor(duration / (UINT32_MAX + 1));
      var lowerWordDuration = Math.floor(duration % (UINT32_MAX + 1));
      var bytes = new Uint8Array([0x01, // version 1
      0x00, 0x00, 0x00, // flags
      0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x02, // creation_time
      0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x03, // modification_time
      timescale >> 24 & 0xFF, timescale >> 16 & 0xFF, timescale >> 8 & 0xFF, timescale & 0xFF, // timescale
      upperWordDuration >> 24, upperWordDuration >> 16 & 0xFF, upperWordDuration >> 8 & 0xFF, upperWordDuration & 0xFF, lowerWordDuration >> 24, lowerWordDuration >> 16 & 0xFF, lowerWordDuration >> 8 & 0xFF, lowerWordDuration & 0xFF, 0x00, 0x01, 0x00, 0x00, // 1.0 rate
      0x01, 0x00, // 1.0 volume
      0x00, 0x00, // reserved
      0x00, 0x00, 0x00, 0x00, // reserved
      0x00, 0x00, 0x00, 0x00, // reserved
      0x00, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x40, 0x00, 0x00, 0x00, // transformation: unity matrix
      0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, // pre_defined
      0xff, 0xff, 0xff, 0xff // next_track_ID
      ]);
      return MP4.box(MP4.types.mvhd, bytes);
    }
  }, {
    key: "sdtp",
    value: function sdtp(track) {
      var samples = track.samples || [],
          bytes = new Uint8Array(4 + samples.length),
          flags,
          i; // leave the full box header (4 bytes) all zero
      // write the sample table

      for (i = 0; i < samples.length; i++) {
        flags = samples[i].flags;
        bytes[i + 4] = flags.dependsOn << 4 | flags.isDependedOn << 2 | flags.hasRedundancy;
      }

      return MP4.box(MP4.types.sdtp, bytes);
    }
  }, {
    key: "stbl",
    value: function stbl(track) {
      return MP4.box(MP4.types.stbl, MP4.stsd(track), MP4.box(MP4.types.stts, MP4.STTS), MP4.box(MP4.types.stsc, MP4.STSC), MP4.box(MP4.types.stsz, MP4.STSZ), MP4.box(MP4.types.stco, MP4.STCO));
    }
  }, {
    key: "avc1",
    value: function avc1(track) {
      var sps = [],
          pps = [],
          i,
          data,
          len; // assemble the SPSs

      for (i = 0; i < track.sps.length; i++) {
        data = track.sps[i];
        len = data.byteLength;
        sps.push(len >>> 8 & 0xFF);
        sps.push(len & 0xFF);
        sps = sps.concat(Array.prototype.slice.call(data)); // SPS
      } // assemble the PPSs


      for (i = 0; i < track.pps.length; i++) {
        data = track.pps[i];
        len = data.byteLength;
        pps.push(len >>> 8 & 0xFF);
        pps.push(len & 0xFF);
        pps = pps.concat(Array.prototype.slice.call(data));
      }

      var avcc = MP4.box(MP4.types.avcC, new Uint8Array([0x01, // version
      sps[3], // profile
      sps[4], // profile compat
      sps[5], // level
      0xfc | 3, // lengthSizeMinusOne, hard-coded to 4 bytes
      0xE0 | track.sps.length // 3bit reserved (111) + numOfSequenceParameterSets
      ].concat(sps).concat([track.pps.length // numOfPictureParameterSets
      ]).concat(pps))),
          // "PPS"
      width = track.width,
          height = track.height; // console.log('avcc:' + Hex.hexDump(avcc));

      return MP4.box(MP4.types.avc1, new Uint8Array([0x00, 0x00, 0x00, // reserved
      0x00, 0x00, 0x00, // reserved
      0x00, 0x01, // data_reference_index
      0x00, 0x00, // pre_defined
      0x00, 0x00, // reserved
      0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, // pre_defined
      width >> 8 & 0xFF, width & 0xff, // width
      height >> 8 & 0xFF, height & 0xff, // height
      0x00, 0x48, 0x00, 0x00, // horizresolution
      0x00, 0x48, 0x00, 0x00, // vertresolution
      0x00, 0x00, 0x00, 0x00, // reserved
      0x00, 0x01, // frame_count
      0x12, 0x62, 0x69, 0x6E, 0x65, // binelpro.ru
      0x6C, 0x70, 0x72, 0x6F, 0x2E, 0x72, 0x75, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, // compressorname
      0x00, 0x18, // depth = 24
      0x11, 0x11]), // pre_defined = -1
      avcc, MP4.box(MP4.types.btrt, new Uint8Array([0x00, 0x1c, 0x9c, 0x80, // bufferSizeDB
      0x00, 0x2d, 0xc6, 0xc0, // maxBitrate
      0x00, 0x2d, 0xc6, 0xc0])) // avgBitrate
      );
    }
  }, {
    key: "esds",
    value: function esds(track) {
      var configlen = track.config.byteLength;
      var data = new Uint8Array(26 + configlen + 3);
      data.set([0x00, // version 0
      0x00, 0x00, 0x00, // flags
      0x03, // descriptor_type
      0x17 + configlen, // length
      0x00, 0x01, // es_id
      0x00, // stream_priority
      0x04, // descriptor_type
      0x0f + configlen, // length
      0x40, // codec : mpeg4_audio
      0x15, // stream_type
      0x00, 0x00, 0x00, // buffer_size
      0x00, 0x00, 0x00, 0x00, // maxBitrate
      0x00, 0x00, 0x00, 0x00, // avgBitrate
      0x05, // descriptor_type
      configlen]);
      data.set(track.config, 26);
      data.set([0x06, 0x01, 0x02], 26 + configlen); // return new Uint8Array([
      //     0x00, // version 0
      //     0x00, 0x00, 0x00, // flags
      //
      //     0x03, // descriptor_type
      //     0x17+configlen, // length
      //     0x00, 0x01, //es_id
      //     0x00, // stream_priority
      //
      //     0x04, // descriptor_type
      //     0x0f+configlen, // length
      //     0x40, //codec : mpeg4_audio
      //     0x15, // stream_type
      //     0x00, 0x00, 0x00, // buffer_size
      //     0x00, 0x00, 0x00, 0x00, // maxBitrate
      //     0x00, 0x00, 0x00, 0x00, // avgBitrate
      //
      //     0x05 // descriptor_type
      // ].concat([configlen]).concat(track.config).concat([0x06, 0x01, 0x02])); // GASpecificConfig)); // length + audio config descriptor

      return data;
    }
  }, {
    key: "mp4a",
    value: function mp4a(track) {
      var audiosamplerate = track.audiosamplerate;
      return MP4.box(MP4.types.mp4a, new Uint8Array([0x00, 0x00, 0x00, // reserved
      0x00, 0x00, 0x00, // reserved
      0x00, 0x01, // data_reference_index
      0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, // reserved
      0x00, track.channelCount, // channelcount
      0x00, 0x10, // sampleSize:16bits
      0x00, 0x00, // pre_defined
      0x00, 0x00, // reserved2
      audiosamplerate >> 8 & 0xFF, audiosamplerate & 0xff, //
      0x00, 0x00]), MP4.box(MP4.types.esds, MP4.esds(track)));
    }
  }, {
    key: "stsd",
    value: function stsd(track) {
      if (track.type === 'audio') {
        return MP4.box(MP4.types.stsd, MP4.STSD, MP4.mp4a(track));
      } else {
        return MP4.box(MP4.types.stsd, MP4.STSD, MP4.avc1(track));
      }
    }
  }, {
    key: "tkhd",
    value: function tkhd(track) {
      var id = track.id,
          duration = track.duration * track.timescale,
          width = track.width,
          height = track.height,
          upperWordDuration = Math.floor(duration / (UINT32_MAX + 1)),
          lowerWordDuration = Math.floor(duration % (UINT32_MAX + 1));
      return MP4.box(MP4.types.tkhd, new Uint8Array([0x01, // version 1
      0x00, 0x00, 0x07, // flags
      0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x02, // creation_time
      0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x03, // modification_time
      id >> 24 & 0xFF, id >> 16 & 0xFF, id >> 8 & 0xFF, id & 0xFF, // track_ID
      0x00, 0x00, 0x00, 0x00, // reserved
      upperWordDuration >> 24, upperWordDuration >> 16 & 0xFF, upperWordDuration >> 8 & 0xFF, upperWordDuration & 0xFF, lowerWordDuration >> 24, lowerWordDuration >> 16 & 0xFF, lowerWordDuration >> 8 & 0xFF, lowerWordDuration & 0xFF, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, // reserved
      0x00, 0x00, // layer
      0x00, 0x00, // alternate_group
      0x00, 0x00, // non-audio track volume
      0x00, 0x00, // reserved
      0x00, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x40, 0x00, 0x00, 0x00, // transformation: unity matrix
      width >> 8 & 0xFF, width & 0xFF, 0x00, 0x00, // width
      height >> 8 & 0xFF, height & 0xFF, 0x00, 0x00 // height
      ]));
    }
  }, {
    key: "traf",
    value: function traf(track, baseMediaDecodeTime) {
      var sampleDependencyTable = MP4.sdtp(track),
          id = track.id,
          upperWordBaseMediaDecodeTime = Math.floor(baseMediaDecodeTime / (UINT32_MAX + 1)),
          lowerWordBaseMediaDecodeTime = Math.floor(baseMediaDecodeTime % (UINT32_MAX + 1));
      return MP4.box(MP4.types.traf, MP4.box(MP4.types.tfhd, new Uint8Array([0x00, // version 0
      0x00, 0x00, 0x00, // flags
      id >> 24, id >> 16 & 0XFF, id >> 8 & 0XFF, id & 0xFF // track_ID
      ])), MP4.box(MP4.types.tfdt, new Uint8Array([0x01, // version 1
      0x00, 0x00, 0x00, // flags
      upperWordBaseMediaDecodeTime >> 24, upperWordBaseMediaDecodeTime >> 16 & 0XFF, upperWordBaseMediaDecodeTime >> 8 & 0XFF, upperWordBaseMediaDecodeTime & 0xFF, lowerWordBaseMediaDecodeTime >> 24, lowerWordBaseMediaDecodeTime >> 16 & 0XFF, lowerWordBaseMediaDecodeTime >> 8 & 0XFF, lowerWordBaseMediaDecodeTime & 0xFF])), MP4.trun(track, sampleDependencyTable.length + 16 + // tfhd
      20 + // tfdt
      8 + // traf header
      16 + // mfhd
      8 + // moof header
      8), // mdat header
      sampleDependencyTable);
    }
    /**
     * Generate a track box.
     * @param track {object} a track definition
     * @return {Uint8Array} the track box
     */

  }, {
    key: "trak",
    value: function trak(track) {
      track.duration = track.duration || 0xffffffff;
      return MP4.box(MP4.types.trak, MP4.tkhd(track), MP4.mdia(track));
    }
  }, {
    key: "trex",
    value: function trex(track) {
      var id = track.id;
      return MP4.box(MP4.types.trex, new Uint8Array([0x00, // version 0
      0x00, 0x00, 0x00, // flags
      id >> 24, id >> 16 & 0XFF, id >> 8 & 0XFF, id & 0xFF, // track_ID
      0x00, 0x00, 0x00, 0x01, // default_sample_description_index
      0x00, 0x00, 0x00, 0x00, // default_sample_duration
      0x00, 0x00, 0x00, 0x00, // default_sample_size
      0x00, 0x01, 0x00, 0x01 // default_sample_flags
      ]));
    }
  }, {
    key: "trun",
    value: function trun(track, offset) {
      var samples = track.samples || [],
          len = samples.length,
          arraylen = 12 + 16 * len,
          array = new Uint8Array(arraylen),
          i,
          sample,
          duration,
          size,
          flags,
          cts;
      offset += 8 + arraylen;
      array.set([0x00, // version 0
      0x00, 0x0f, 0x01, // flags
      len >>> 24 & 0xFF, len >>> 16 & 0xFF, len >>> 8 & 0xFF, len & 0xFF, // sample_count
      offset >>> 24 & 0xFF, offset >>> 16 & 0xFF, offset >>> 8 & 0xFF, offset & 0xFF // data_offset
      ], 0);

      for (i = 0; i < len; i++) {
        sample = samples[i];
        duration = sample.duration;
        size = sample.size;
        flags = sample.flags;
        cts = sample.cts;
        array.set([duration >>> 24 & 0xFF, duration >>> 16 & 0xFF, duration >>> 8 & 0xFF, duration & 0xFF, // sample_duration
        size >>> 24 & 0xFF, size >>> 16 & 0xFF, size >>> 8 & 0xFF, size & 0xFF, // sample_size
        flags.isLeading << 2 | flags.dependsOn, flags.isDependedOn << 6 | flags.hasRedundancy << 4 | flags.paddingValue << 1 | flags.isNonSync, flags.degradPrio & 0xF0 << 8, flags.degradPrio & 0x0F, // sample_flags
        cts >>> 24 & 0xFF, cts >>> 16 & 0xFF, cts >>> 8 & 0xFF, cts & 0xFF // sample_composition_time_offset
        ], 12 + 16 * i);
      }

      return MP4.box(MP4.types.trun, array);
    }
  }, {
    key: "initSegment",
    value: function initSegment(tracks, duration, timescale) {
      if (!MP4.types) {
        MP4.init();
      }

      var movie = MP4.moov(tracks, duration, timescale),
          result;
      result = new Uint8Array(MP4.FTYP.byteLength + movie.byteLength);
      result.set(MP4.FTYP);
      result.set(movie, MP4.FTYP.byteLength);
      return result;
    }
  }]);

  return MP4;
}();

var jmuxer_AACParser = /*#__PURE__*/function () {
  createClass_default()(AACParser, [{
    key: "getHeaderLength",
    value: function getHeaderLength(data) {
      return data[1] & 0x01 ? 7 : 9; // without CRC 7 and with CRC 9 Refs: https://wiki.multimedia.cx/index.php?title=ADTS
    }
  }, {
    key: "getFrameLength",
    value: function getFrameLength(data) {
      return (data[3] & 0x03) << 11 | data[4] << 3 | (data[5] & 0xE0) >>> 5; // 13 bits length ref: https://wiki.multimedia.cx/index.php?title=ADTS
    }
  }, {
    key: "isAACPattern",
    value: function isAACPattern(data) {
      return data[0] === 0xff && (data[1] & 0xf0) === 0xf0 && (data[1] & 0x06) === 0x00;
    }
  }, {
    key: "extractAAC",
    value: function extractAAC(buffer) {
      var i = 0,
          length = buffer.byteLength,
          result = [],
          headerLength,
          frameLength;

      if (!this.isAACPattern(buffer)) {
        jmuxer_error('Invalid ADTS audio format');
        return result;
      }

      headerLength = this.getHeaderLength(buffer);

      if (!this.aacHeader) {
        this.aacHeader = buffer.subarray(0, headerLength);
      }

      while (i < length) {
        frameLength = this.getFrameLength(buffer);
        result.push(buffer.subarray(headerLength, frameLength));
        buffer = buffer.slice(frameLength);
        i += frameLength;
      }

      return result;
    }
  }, {
    key: "samplingRateMap",
    get: function get() {
      return [96000, 88200, 64000, 48000, 44100, 32000, 24000, 22050, 16000, 12000, 11025, 8000, 7350];
    }
  }, {
    key: "getAACHeaderData",
    get: function get() {
      return this.aacHeader;
    }
  }, {
    key: "setAACHeaderData",
    set: function set() {
      var data = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
      this.aacHeader = data;
    }
  }]);

  function AACParser(remuxer) {
    classCallCheck_default()(this, AACParser);

    this.remuxer = remuxer;
    this.track = remuxer.mp4track;
    this.aacHeader = null;
  }

  createClass_default()(AACParser, [{
    key: "setAACConfig",
    value: function setAACConfig() {
      var objectType,
          sampleIndex,
          channelCount,
          config = new Uint8Array(2),
          headerData = this.getAACHeaderData;
      if (!headerData) return;
      objectType = ((headerData[2] & 0xC0) >>> 6) + 1;
      sampleIndex = (headerData[2] & 0x3C) >>> 2;
      channelCount = (headerData[2] & 0x01) << 2;
      channelCount |= (headerData[3] & 0xC0) >>> 6;
      /* refer to http://wiki.multimedia.cx/index.php?title=MPEG-4_Audio#Audio_Specific_Config */

      config[0] = objectType << 3;
      config[0] |= (sampleIndex & 0x0E) >> 1;
      config[1] |= (sampleIndex & 0x01) << 7;
      config[1] |= channelCount << 3;
      this.track.codec = 'mp4a.40.' + objectType;
      this.track.channelCount = channelCount;
      this.track.config = config;
      this.remuxer.readyToDecode = true;
    }
  }]);

  return AACParser;
}();

var track_id = 1;

var jmuxer_BaseRemuxer = /*#__PURE__*/function () {
  createClass_default()(BaseRemuxer, null, [{
    key: "getTrackID",
    value: function getTrackID() {
      return track_id++;
    }
  }]);

  function BaseRemuxer() {
    classCallCheck_default()(this, BaseRemuxer);

    this.seq = 1;
  }

  createClass_default()(BaseRemuxer, [{
    key: "flush",
    value: function flush() {
      this.seq++;
      this.mp4track.len = 0;
      this.mp4track.samples = [];
    }
  }, {
    key: "isReady",
    value: function isReady() {
      if (!this.readyToDecode || !this.samples.length) return null;
      return true;
    }
  }]);

  return BaseRemuxer;
}();

var jmuxer_AACRemuxer = /*#__PURE__*/function (_BaseRemuxer) {
  inherits_default()(AACRemuxer, _BaseRemuxer);

  var _super = jmuxer_createSuper(AACRemuxer);

  function AACRemuxer() {
    var _this;

    classCallCheck_default()(this, AACRemuxer);

    _this = _super.call(this);
    _this.readyToDecode = false;
    _this.nextDts = 0;
    _this.dts = 0;
    _this.timescale = 1000;
    _this.mp4track = {
      id: jmuxer_BaseRemuxer.getTrackID(),
      type: 'audio',
      channelCount: 0,
      len: 0,
      fragmented: true,
      timescale: _this.timescale,
      duration: _this.timescale,
      samples: [],
      config: '',
      codec: ''
    };
    _this.samples = [];
    _this.aac = new jmuxer_AACParser(assertThisInitialized_default()(_this));
    return _this;
  }

  createClass_default()(AACRemuxer, [{
    key: "resetTrack",
    value: function resetTrack() {
      this.readyToDecode = false;
      this.mp4track.codec = '';
      this.mp4track.channelCount = '';
      this.mp4track.config = '';
      this.mp4track.timescale = this.timescale;
    }
  }, {
    key: "remux",
    value: function remux(samples) {
      var config, sample, size, payload;

      var _iterator = jmuxer_createForOfIteratorHelper(samples),
          _step;

      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var _sample = _step.value;
          payload = _sample.units;
          size = payload.byteLength;
          this.samples.push({
            units: payload,
            size: size,
            duration: _sample.duration
          });
          this.mp4track.len += size;

          if (!this.readyToDecode) {
            this.aac.setAACConfig();
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
  }, {
    key: "getPayload",
    value: function getPayload() {
      if (!this.isReady()) {
        return null;
      }

      var payload = new Uint8Array(this.mp4track.len);
      var offset = 0;
      var samples = this.mp4track.samples;
      var mp4Sample, duration;
      this.dts = this.nextDts;

      while (this.samples.length) {
        var sample = this.samples.shift();
        duration = sample.duration;

        if (duration <= 0) {
          log("remuxer: invalid sample duration at DTS: ".concat(this.nextDts, " :").concat(duration));
          this.mp4track.len -= sample.size;
          continue;
        }

        this.nextDts += duration;
        mp4Sample = {
          size: sample.size,
          duration: duration,
          cts: 0,
          flags: {
            isLeading: 0,
            isDependedOn: 0,
            hasRedundancy: 0,
            degradPrio: 0,
            dependsOn: 1
          }
        };
        payload.set(sample.units, offset);
        offset += sample.size;
        samples.push(mp4Sample);
      }

      if (!samples.length) return null;
      return new Uint8Array(payload.buffer, 0, this.mp4track.len);
    }
  }]);

  return AACRemuxer;
}(jmuxer_BaseRemuxer);

var jmuxer_H264Remuxer = /*#__PURE__*/function (_BaseRemuxer2) {
  inherits_default()(H264Remuxer, _BaseRemuxer2);

  var _super2 = jmuxer_createSuper(H264Remuxer);

  function H264Remuxer() {
    var _this2;

    classCallCheck_default()(this, H264Remuxer);

    _this2 = _super2.call(this);
    _this2.readyToDecode = false;
    _this2.nextDts = 0;
    _this2.dts = 0;
    _this2.timescale = 1000;
    _this2.mp4track = {
      id: jmuxer_BaseRemuxer.getTrackID(),
      type: 'video',
      len: 0,
      fragmented: true,
      sps: '',
      pps: '',
      width: 0,
      height: 0,
      timescale: _this2.timescale,
      duration: _this2.timescale,
      samples: []
    };
    _this2.samples = [];
    _this2.h264 = new jmuxer_H264Parser(assertThisInitialized_default()(_this2));
    return _this2;
  }

  createClass_default()(H264Remuxer, [{
    key: "resetTrack",
    value: function resetTrack() {
      this.readyToDecode = false;
      this.mp4track.sps = '';
      this.mp4track.pps = '';
    }
  }, {
    key: "remux",
    value: function remux(samples) {
      var sample, units, unit, size, keyFrame;

      var _iterator2 = jmuxer_createForOfIteratorHelper(samples),
          _step2;

      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          sample = _step2.value;
          units = [];
          size = 0;
          keyFrame = false;

          var _iterator3 = jmuxer_createForOfIteratorHelper(sample.units),
              _step3;

          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              unit = _step3.value;

              if (this.h264.parseNAL(unit)) {
                units.push(unit);
                size += unit.getSize();

                if (!keyFrame) {
                  keyFrame = unit.isKeyframe();
                }
              }
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }

          if (units.length > 0 && this.readyToDecode) {
            this.mp4track.len += size;
            this.samples.push({
              units: units,
              size: size,
              keyFrame: keyFrame,
              duration: sample.duration
            });
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
    }
  }, {
    key: "getPayload",
    value: function getPayload() {
      if (!this.isReady()) {
        return null;
      }

      var payload = new Uint8Array(this.mp4track.len);
      var offset = 0;
      var samples = this.mp4track.samples;
      var mp4Sample, duration;
      this.dts = this.nextDts;

      while (this.samples.length) {
        var sample = this.samples.shift(),
            units = sample.units;
        duration = sample.duration;

        if (duration <= 0) {
          log("remuxer: invalid sample duration at DTS: ".concat(this.nextDts, " :").concat(duration));
          this.mp4track.len -= sample.size;
          continue;
        }

        this.nextDts += duration;
        mp4Sample = {
          size: sample.size,
          duration: duration,
          cts: 0,
          flags: {
            isLeading: 0,
            isDependedOn: 0,
            hasRedundancy: 0,
            degradPrio: 0,
            isNonSync: sample.keyFrame ? 0 : 1,
            dependsOn: sample.keyFrame ? 2 : 1
          }
        };

        var _iterator4 = jmuxer_createForOfIteratorHelper(units),
            _step4;

        try {
          for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
            var unit = _step4.value;
            payload.set(unit.getData(), offset);
            offset += unit.getSize();
          }
        } catch (err) {
          _iterator4.e(err);
        } finally {
          _iterator4.f();
        }

        samples.push(mp4Sample);
      }

      if (!samples.length) return null;
      return new Uint8Array(payload.buffer, 0, this.mp4track.len);
    }
  }]);

  return H264Remuxer;
}(jmuxer_BaseRemuxer);

function appendByteArray(buffer1, buffer2) {
  var tmp = new Uint8Array((buffer1.byteLength | 0) + (buffer2.byteLength | 0));
  tmp.set(buffer1, 0);
  tmp.set(buffer2, buffer1.byteLength | 0);
  return tmp;
}

function secToTime(sec) {
  var seconds,
      hours,
      minutes,
      result = '';
  seconds = Math.floor(sec);
  hours = parseInt(seconds / 3600, 10) % 24;
  minutes = parseInt(seconds / 60, 10) % 60;
  seconds = seconds < 0 ? 0 : seconds % 60;

  if (hours > 0) {
    result += (hours < 10 ? '0' + hours : hours) + ':';
  }

  result += (minutes < 10 ? '0' + minutes : minutes) + ':' + (seconds < 10 ? '0' + seconds : seconds);
  return result;
}

var jmuxer_RemuxController = /*#__PURE__*/function (_Event) {
  inherits_default()(RemuxController, _Event);

  var _super3 = jmuxer_createSuper(RemuxController);

  function RemuxController(streaming) {
    var _this3;

    classCallCheck_default()(this, RemuxController);

    _this3 = _super3.call(this, 'remuxer');
    _this3.initialized = false;
    _this3.trackTypes = [];
    _this3.tracks = {};
    _this3.mediaDuration = streaming ? Infinity : 1000;
    return _this3;
  }

  createClass_default()(RemuxController, [{
    key: "addTrack",
    value: function addTrack(type) {
      if (type === 'video' || type === 'both') {
        this.tracks.video = new jmuxer_H264Remuxer();
        this.trackTypes.push('video');
      }

      if (type === 'audio' || type === 'both') {
        this.tracks.audio = new jmuxer_AACRemuxer();
        this.trackTypes.push('audio');
      }
    }
  }, {
    key: "reset",
    value: function reset() {
      var _iterator5 = jmuxer_createForOfIteratorHelper(this.trackTypes),
          _step5;

      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
          var type = _step5.value;
          this.tracks[type].resetTrack();
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }

      this.initialized = false;
    }
  }, {
    key: "destroy",
    value: function destroy() {
      this.tracks = {};
      this.offAll();
    }
  }, {
    key: "flush",
    value: function flush() {
      if (!this.initialized) {
        if (this.isReady()) {
          this.dispatch('ready');

          var _iterator6 = jmuxer_createForOfIteratorHelper(this.trackTypes),
              _step6;

          try {
            for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
              var type = _step6.value;
              var track = this.tracks[type];
              var data = {
                type: type,
                payload: jmuxer_MP4.initSegment([track.mp4track], this.mediaDuration, track.mp4track.timescale)
              };
              this.dispatch('buffer', data);
            }
          } catch (err) {
            _iterator6.e(err);
          } finally {
            _iterator6.f();
          }

          log('Initial segment generated.');
          this.initialized = true;
        }
      } else {
        var _iterator7 = jmuxer_createForOfIteratorHelper(this.trackTypes),
            _step7;

        try {
          for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
            var _type = _step7.value;
            var _track = this.tracks[_type];

            var pay = _track.getPayload();

            if (pay && pay.byteLength) {
              var moof = jmuxer_MP4.moof(_track.seq, _track.dts, _track.mp4track);
              var mdat = jmuxer_MP4.mdat(pay);
              var payload = appendByteArray(moof, mdat);
              var _data = {
                type: _type,
                payload: payload,
                dts: _track.dts
              };
              this.dispatch('buffer', _data);
              var duration = secToTime(_track.dts / 1000);
              log("put segment (".concat(_type, "): ").concat(_track.seq, " dts: ").concat(_track.dts, " samples: ").concat(_track.mp4track.samples.length, " second: ").concat(duration));

              _track.flush();
            }
          }
        } catch (err) {
          _iterator7.e(err);
        } finally {
          _iterator7.f();
        }
      }
    }
  }, {
    key: "isReady",
    value: function isReady() {
      var _iterator8 = jmuxer_createForOfIteratorHelper(this.trackTypes),
          _step8;

      try {
        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
          var type = _step8.value;
          if (!this.tracks[type].readyToDecode || !this.tracks[type].samples.length) return false;
        }
      } catch (err) {
        _iterator8.e(err);
      } finally {
        _iterator8.f();
      }

      return true;
    }
  }, {
    key: "remux",
    value: function remux(data) {
      var _iterator9 = jmuxer_createForOfIteratorHelper(this.trackTypes),
          _step9;

      try {
        for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
          var type = _step9.value;
          var samples = data[type];
          if (type === 'audio' && this.tracks.video && !this.tracks.video.readyToDecode) continue;
          /* if video is present, don't add audio until video get ready */

          if (samples.length > 0) {
            this.tracks[type].remux(samples);
          }
        }
      } catch (err) {
        _iterator9.e(err);
      } finally {
        _iterator9.f();
      }

      this.flush();
    }
  }]);

  return RemuxController;
}(jmuxer_Event);

var jmuxer_BufferController = /*#__PURE__*/function (_Event2) {
  inherits_default()(BufferController, _Event2);

  var _super4 = jmuxer_createSuper(BufferController);

  function BufferController(sourceBuffer, type) {
    var _this4;

    classCallCheck_default()(this, BufferController);

    _this4 = _super4.call(this, 'buffer');
    _this4.type = type;
    _this4.queue = new Uint8Array();
    _this4.cleaning = false;
    _this4.pendingCleaning = 0;
    _this4.cleanOffset = 30;
    _this4.cleanRanges = [];
    _this4.sourceBuffer = sourceBuffer;

    _this4.sourceBuffer.addEventListener('updateend', function () {
      _this4.dispatch('updateend', Date.now());

      if (_this4.pendingCleaning > 0) {
        _this4.initCleanup(_this4.pendingCleaning);

        _this4.pendingCleaning = 0;
      }

      _this4.cleaning = false;

      if (_this4.cleanRanges.length) {
        _this4.doCleanup();

        return;
      }
    });

    _this4.sourceBuffer.addEventListener('error', function (event) {
      _this4.dispatch('error', {
        type: _this4.type,
        name: 'buffer',
        error: event
      });
    });

    return _this4;
  }

  createClass_default()(BufferController, [{
    key: "destroy",
    value: function destroy() {
      // this.cleanBuffers();
      this.queue = null;
      this.sourceBuffer = null;
      this.offAll();
    }
  }, {
    key: "doCleanup",
    value: function doCleanup() {
      if (!this.cleanRanges.length) {
        this.cleaning = false;
        return;
      }

      var range = this.cleanRanges.shift();
      log("".concat(this.type, " remove range [").concat(range[0], " - ").concat(range[1], ")"));
      this.cleaning = true;
      this.sourceBuffer.remove(range[0], range[1]);
      this.dispatch('clearBuffer');
    } // cleanBuffers() {
    //     if (this.sourceBuffer) {
    //         let buffers = this.sourceBuffer.buffered;
    //         let length = buffers.length;
    //         for (let i = 0; i < length; i++){
    //             this.sourceBuffer.remove(buffers.start(i), buffers.end(i));
    //         }
    //     }
    // }

  }, {
    key: "initCleanup",
    value: function initCleanup(cleanMaxLimit) {
      if (this.sourceBuffer.updating) {
        this.pendingCleaning = cleanMaxLimit;
        return;
      }

      if (this.sourceBuffer.buffered && this.sourceBuffer.buffered.length && !this.cleaning) {
        for (var i = 0; i < this.sourceBuffer.buffered.length; ++i) {
          var start = this.sourceBuffer.buffered.start(i);
          var end = this.sourceBuffer.buffered.end(i);

          if (cleanMaxLimit - start > this.cleanOffset) {
            end = cleanMaxLimit - this.cleanOffset;

            if (start < end) {
              this.cleanRanges.push([start, end]);
            }
          }
        }

        this.doCleanup();
      }
    }
  }, {
    key: "doAppend",
    value: function doAppend() {
      if (!this.queue.length) return;

      if (this.sourceBuffer.updating) {
        return;
      }

      try {
        this.sourceBuffer.appendBuffer(this.queue);
        this.queue = new Uint8Array();
      } catch (e) {
        if (e.name === 'QuotaExceededError') {
          log("".concat(this.type, " buffer quota full"));
          this.dispatch('error', {
            type: this.type,
            name: 'QuotaExceeded',
            error: 'buffer error'
          });
          return;
        }

        jmuxer_error("Error occured while appending ".concat(this.type, " buffer -  ").concat(e.name, ": ").concat(e.message));
        this.dispatch('error', {
          type: this.type,
          name: 'unexpectedError',
          error: 'buffer error'
        });
      }
    }
  }, {
    key: "feed",
    value: function feed(data) {
      this.queue = appendByteArray(this.queue, data);
    }
  }]);

  return BufferController;
}(jmuxer_Event); // import { AACParser } from './parsers/aac.js';


window.MediaSource = window.MediaSource || window.WebKitMediaSource;

var jmuxer_JMuxmer = /*#__PURE__*/function (_Event3) {
  inherits_default()(JMuxmer, _Event3);

  var _super5 = jmuxer_createSuper(JMuxmer);

  createClass_default()(JMuxmer, null, [{
    key: "isSupported",
    value: function isSupported(codec) {
      return window.MediaSource && window.MediaSource.isTypeSupported(codec);
    }
  }]);

  function JMuxmer(options) {
    var _this5;

    classCallCheck_default()(this, JMuxmer);

    _this5 = _super5.call(this, 'jmuxer');
    window.MediaSource = window.MediaSource || window.WebKitMediaSource;
    var defaults = {
      node: '',
      mode: 'both',
      // both, audio, video
      flushingTime: 1500,
      clearBuffer: true,
      onReady: null,
      // function called when MSE is ready to accept frames
      fps: 30,
      debug: false,
      onClearBuffer: null
    };
    _this5.options = Object.assign({}, defaults, options);

    if (_this5.options.debug) {
      jmuxer_setLogger();
    }

    if (typeof _this5.options.node === 'string' && _this5.options.node == '') {
      jmuxer_error('no video element were found to render, provide a valid video element');
    }

    if (!_this5.options.fps) {
      _this5.options.fps = 30;
    }

    _this5.frameDuration = 1000 / _this5.options.fps | 0;
    _this5.node = typeof _this5.options.node === 'string' ? document.getElementById(_this5.options.node) : _this5.options.node;
    _this5.sourceBuffers = {};
    _this5.isMSESupported = !!window.MediaSource;

    if (!_this5.isMSESupported) {
      throw 'Oops! Browser does not support media source extension.';
    }

    _this5.setupMSE();

    _this5.remuxController = new jmuxer_RemuxController(_this5.options.clearBuffer);

    _this5.remuxController.addTrack(_this5.options.mode);

    if (_this5.options.mode === 'audio') {
      _this5.aacParser = _this5.remuxController.tracks.audio.aac;
    }

    _this5.mseReady = false;
    _this5.lastCleaningTime = Date.now();
    _this5.keyframeCache = [];
    _this5.frameCounter = 0;
    /* events callback */

    _this5.remuxController.on('buffer', _this5.onBuffer.bind(assertThisInitialized_default()(_this5)));

    _this5.remuxController.on('ready', _this5.createBuffer.bind(assertThisInitialized_default()(_this5)));

    _this5.startInterval();

    return _this5;
  }

  createClass_default()(JMuxmer, [{
    key: "setupMSE",
    value: function setupMSE() {
      this.mediaSource = new MediaSource();
      this.node.src = URL.createObjectURL(this.mediaSource);
      this.mediaSource.addEventListener('sourceopen', this.onMSEOpen.bind(this));
      this.mediaSource.addEventListener('sourceclose', this.onMSEClose.bind(this));
      this.mediaSource.addEventListener('webkitsourceopen', this.onMSEOpen.bind(this));
      this.mediaSource.addEventListener('webkitsourceclose', this.onMSEClose.bind(this));
    }
  }, {
    key: "feed",
    value: function feed(data) {
      var remux = false,
          nalus,
          aacFrames,
          duration,
          chunks = {
        video: [],
        audio: []
      };
      if (!data || !this.remuxController) return;
      duration = data.duration ? parseInt(data.duration) : 0;

      if (data.video) {
        nalus = jmuxer_H264Parser.extractNALu(data.video);

        if (nalus.length > 0) {
          chunks.video = this.getVideoFrames(nalus, duration);
          remux = true;
        }
      }

      if (data.audio) {
        aacFrames = this.aacParser.extractAAC(data.audio);

        if (aacFrames.length > 0) {
          chunks.audio = this.getAudioFrames(aacFrames, duration);
          remux = true;
        }
      }

      if (!remux) {
        jmuxer_error('Input object must have video and/or audio property. Make sure it is not empty and valid typed array');
        return;
      }

      this.remuxController.remux(chunks);
    }
  }, {
    key: "getVideoFrames",
    value: function getVideoFrames(nalus, duration) {
      var nalu,
          units = [],
          samples = [],
          naluObj,
          sampleDuration,
          adjustDuration = 0,
          numberOfFrames = [];

      var _iterator10 = jmuxer_createForOfIteratorHelper(nalus),
          _step10;

      try {
        for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
          nalu = _step10.value;
          naluObj = new jmuxer_NALU(nalu);
          units.push(naluObj);

          if (naluObj.type() === jmuxer_NALU.IDR || naluObj.type() === jmuxer_NALU.NDR) {
            samples.push({
              units: units
            });
            units = [];

            if (this.options.clearBuffer) {
              if (naluObj.type() === jmuxer_NALU.IDR) {
                numberOfFrames.push(this.frameCounter);
              }

              this.frameCounter++;
            }
          }
        }
      } catch (err) {
        _iterator10.e(err);
      } finally {
        _iterator10.f();
      }

      if (duration) {
        sampleDuration = duration / samples.length | 0;
        adjustDuration = duration - sampleDuration * samples.length;
      } else {
        sampleDuration = this.frameDuration;
      }

      samples.map(function (sample) {
        sample.duration = adjustDuration > 0 ? sampleDuration + 1 : sampleDuration;

        if (adjustDuration !== 0) {
          adjustDuration--;
        }
      });
      /* cache keyframe times if clearBuffer set true */

      if (this.options.clearBuffer) {
        numberOfFrames = numberOfFrames.map(function (total) {
          return total * sampleDuration / 1000;
        });
        this.keyframeCache = this.keyframeCache.concat(numberOfFrames);
      }

      return samples;
    }
  }, {
    key: "getAudioFrames",
    value: function getAudioFrames(aacFrames, duration) {
      var samples = [],
          units,
          sampleDuration,
          adjustDuration = 0;

      var _iterator11 = jmuxer_createForOfIteratorHelper(aacFrames),
          _step11;

      try {
        for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
          units = _step11.value;
          samples.push({
            units: units
          });
        }
      } catch (err) {
        _iterator11.e(err);
      } finally {
        _iterator11.f();
      }

      if (duration) {
        sampleDuration = duration / samples.length | 0;
        adjustDuration = duration - sampleDuration * samples.length;
      } else {
        sampleDuration = this.frameDuration;
      }

      samples.map(function (sample) {
        sample.duration = adjustDuration > 0 ? sampleDuration + 1 : sampleDuration;

        if (adjustDuration !== 0) {
          adjustDuration--;
        }
      });
      return samples;
    }
  }, {
    key: "destroy",
    value: function destroy() {
      this.aacParser = null;
      this.stopInterval();

      if (this.mediaSource) {
        try {
          if (this.bufferControllers) {
            this.mediaSource.endOfStream();
            this.removeSourceBuffer();
          }
        } catch (e) {
          jmuxer_error("mediasource is not available to end ".concat(e.message));
        }

        this.mediaSource = null;
      }

      if (this.remuxController) {
        this.remuxController.destroy();
        this.remuxController = null;
      }

      if (this.bufferControllers) {
        for (var type in this.bufferControllers) {
          this.bufferControllers[type].destroy();
        }

        this.bufferControllers = null;
      }

      this.node = false;
      this.mseReady = false;
      this.videoStarted = false;
    }
  }, {
    key: "createBuffer",
    value: function createBuffer() {
      if (!this.mseReady || !this.remuxController || !this.remuxController.isReady() || this.bufferControllers) return;
      this.bufferControllers = {};

      for (var type in this.remuxController.tracks) {
        var track = this.remuxController.tracks[type];

        if (!JMuxmer.isSupported("".concat(type, "/mp4; codecs=\"").concat(track.mp4track.codec, "\""))) {
          jmuxer_error('Browser does not support codec');
          return false;
        }

        var sb = this.mediaSource.addSourceBuffer("".concat(type, "/mp4; codecs=\"").concat(track.mp4track.codec, "\""));
        this.bufferControllers[type] = new jmuxer_BufferController(sb, type);
        this.sourceBuffers[type] = sb;
        this.bufferControllers[type].on('error', this.onBufferError.bind(this));
        this.bufferControllers[type].on('clearBuffer', this.onClearBuffer.bind(this));
        this.bufferControllers[type].on('updateend', this.onUpdateEnd.bind(this));
      }
    }
  }, {
    key: "onUpdateEnd",
    value: function onUpdateEnd(data) {
      if (typeof this.options.onUpdateEnd === 'function') {
        this.options.onUpdateEnd(data);
      }
    }
  }, {
    key: "startInterval",
    value: function startInterval() {
      var _this6 = this;

      this.interval = setInterval(function () {
        if (_this6.bufferControllers) {
          _this6.releaseBuffer();

          _this6.clearBuffer();
        }
      }, this.options.flushingTime);
    }
  }, {
    key: "stopInterval",
    value: function stopInterval() {
      if (this.interval) {
        clearInterval(this.interval);
      }
    }
  }, {
    key: "releaseBuffer",
    value: function releaseBuffer() {
      for (var type in this.bufferControllers) {
        this.bufferControllers[type].doAppend();
      }
    }
  }, {
    key: "getSafeBufferClearLimit",
    value: function getSafeBufferClearLimit(offset) {
      var maxLimit = this.options.mode === 'audio' && offset || 0,
          adjacentOffset;

      for (var i = 0; i < this.keyframeCache.length; i++) {
        if (this.keyframeCache[i] >= offset) {
          break;
        }

        adjacentOffset = this.keyframeCache[i];
      }

      if (adjacentOffset) {
        this.keyframeCache = this.keyframeCache.filter(function (keyframePoint) {
          if (keyframePoint < adjacentOffset) {
            maxLimit = keyframePoint;
          }

          return keyframePoint >= adjacentOffset;
        });
      }

      return maxLimit;
    }
  }, {
    key: "clearBuffer",
    value: function clearBuffer() {
      if (this.options.clearBuffer && Date.now() - this.lastCleaningTime > 10000) {
        for (var type in this.bufferControllers) {
          var cleanMaxLimit = this.getSafeBufferClearLimit(this.node.currentTime);
          this.bufferControllers[type].initCleanup(cleanMaxLimit);
        }

        this.lastCleaningTime = Date.now();
      }
    }
  }, {
    key: "onBuffer",
    value: function onBuffer(data) {
      if (this.bufferControllers && this.bufferControllers[data.type]) {
        this.bufferControllers[data.type].feed(data.payload);
      }
    }
  }, {
    key: "onClearBuffer",
    value: function onClearBuffer() {
      if (typeof this.options.onClearBuffer === 'function') {
        this.options.onClearBuffer();
      }
    }
  }, {
    key: "removeSourceBuffer",
    value: function removeSourceBuffer() {
      if (this.mediaSource) {
        var sourceBuffers = this.sourceBuffers;

        for (var type in sourceBuffers) {
          this.mediaSource.removeSourceBuffer(sourceBuffers[type]);
        }
      }
    }
    /* Events on MSE */

  }, {
    key: "onMSEOpen",
    value: function onMSEOpen() {
      this.mseReady = true;
      this.createBuffer();

      if (typeof this.options.onReady === 'function') {
        this.options.onReady();
        this.options.onReady = null;
      }
    }
  }, {
    key: "onMSEClose",
    value: function onMSEClose() {
      this.mseReady = false;
      this.videoStarted = false;
    }
  }, {
    key: "onBufferError",
    value: function onBufferError(data) {
      if (data.name == 'QuotaExceeded') {
        this.bufferControllers[data.type].initCleanup(this.node.currentTime);
        return;
      }

      if (this.mediaSource.sourceBuffers.length > 0 && this.sourceBuffers[data.type]) {
        this.mediaSource.removeSourceBuffer(this.sourceBuffers[data.type]);
      }

      if (this.mediaSource.sourceBuffers.length == 0) {
        try {
          this.mediaSource.endOfStream();
        } catch (e) {
          jmuxer_error('mediasource is not available to end');
        }
      }
    }
  }]);

  return JMuxmer;
}(jmuxer_Event);

/* harmony default export */ var jmuxer = (jmuxer_JMuxmer);
// CONCATENATED MODULE: ../src/audio/CommonProcessor.js








function CommonProcessor_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (CommonProcessor_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function CommonProcessor_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: process audio data of normal speed 
 * @author: xuluying 
 * @file: CommonProcessor.js
 */


var CommonProcessor_CommonProcessor = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(CommonProcessor, _BaseClass);

  var _super = CommonProcessor_createSuper(CommonProcessor);

  function CommonProcessor(options) {
    var _this;

    classCallCheck_default()(this, CommonProcessor);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "source", []);

    defineProperty_default()(assertThisInitialized_default()(_this), "onPlay", void 0);

    _this.source = options.source;
    _this.onPlay = options.onPlay;

    _this.init();

    return _this;
  }

  createClass_default()(CommonProcessor, [{
    key: "init",
    value: function init() {}
  }, {
    key: "extract",
    value: function extract(target, numFrames) {
      var data = this.provide(numFrames); // console.error('[Common] buffer size = %d, request size = %d, response size = %d,  ',this.source.length, numFrames, data.size)

      for (var i = 0; i < data.size; i++) {
        target[i * 2] = data.left[i];
        target[i * 2 + 1] = data.right[i];
      }

      return data.size;
    }
  }, {
    key: "provide",
    value: function provide(size) {
      var sourceSize = size;
      var leftSource = new Float32Array(sourceSize);
      var rightSource = new Float32Array(sourceSize);
      var sourcePosition = 0;
      var audioTime = 0;
      var copySize = 0;

      while (this.source.length > 0) {
        var tmpBuffer = this.source.shift();
        var loadedPosition = tmpBuffer.loadedPosition || 0;
        audioTime = tmpBuffer.startTime + tmpBuffer.duration * loadedPosition / tmpBuffer.length;
        var copyLength = Math.min(tmpBuffer.length - loadedPosition, sourceSize - sourcePosition);
        var leftBuffer = tmpBuffer.getChannelData(0);
        var rightBuffer = tmpBuffer.numberOfChannels > 1 ? tmpBuffer.getChannelData(1) : tmpBuffer.getChannelData(0); //fill channel data with buffer

        leftSource.set(leftBuffer.slice(loadedPosition, loadedPosition + copyLength), sourcePosition);
        rightSource.set(rightBuffer.slice(loadedPosition, loadedPosition + copyLength), sourcePosition);
        copySize += copyLength;
        loadedPosition += copyLength;
        sourcePosition += copyLength;

        if (loadedPosition < tmpBuffer.length) {
          tmpBuffer.loadedPosition = loadedPosition;
          this.source.unshift(tmpBuffer);
          break;
        }
      }

      if (this.onPlay) {
        this.onPlay(audioTime);
      }

      return {
        left: leftSource,
        right: rightSource,
        size: copySize
      };
    }
  }]);

  return CommonProcessor;
}(base_BaseClass);


// CONCATENATED MODULE: ../src/lib/soundtouch.js


/*
 * SoundTouch JS v0.1.7 audio processing library
 * Copyright (c) Olli Parviainen
 * Copyright (c) Ryan Berdeen
 * Copyright (c) Jakub Fiala
 * Copyright (c) Steve 'Cutter' Blades
 *
 * This library is free software; you can redistribute it and/or
 * modify it under the terms of the GNU Lesser General Public
 * License as published by the Free Software Foundation; either
 * version 2.1 of the License, or (at your option) any later version.
 *
 * This library is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the GNU
 * Lesser General Public License for more details.
 *
 * You should have received a copy of the GNU Lesser General Public
 * License along with this library; if not, write to the Free Software
 * Foundation, Inc., 59 Temple Place, Suite 330, Boston, MA  02111-1307  USA
 */
function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}

function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, descriptor.key, descriptor);
  }
}

function _createClass(Constructor, protoProps, staticProps) {
  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
  if (staticProps) _defineProperties(Constructor, staticProps);
  return Constructor;
}

function _inherits(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function");
  }

  subClass.prototype = Object.create(superClass && superClass.prototype, {
    constructor: {
      value: subClass,
      writable: true,
      configurable: true
    }
  });
  if (superClass) _setPrototypeOf(subClass, superClass);
}

function _getPrototypeOf(o) {
  _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) {
    return o.__proto__ || Object.getPrototypeOf(o);
  };
  return _getPrototypeOf(o);
}

function _setPrototypeOf(o, p) {
  _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) {
    o.__proto__ = p;
    return o;
  };

  return _setPrototypeOf(o, p);
}

function _assertThisInitialized(self) {
  if (self === void 0) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }

  return self;
}

function _possibleConstructorReturn(self, call) {
  if (call && (typeof_default()(call) === "object" || typeof call === "function")) {
    return call;
  }

  return _assertThisInitialized(self);
}

function _superPropBase(object, property) {
  while (!Object.prototype.hasOwnProperty.call(object, property)) {
    object = _getPrototypeOf(object);
    if (object === null) break;
  }

  return object;
}

function soundtouch_get(target, property, receiver) {
  if (typeof Reflect !== "undefined" && Reflect.get) {
    soundtouch_get = Reflect.get;
  } else {
    soundtouch_get = function _get(target, property, receiver) {
      var base = _superPropBase(target, property);

      if (!base) return;
      var desc = Object.getOwnPropertyDescriptor(base, property);

      if (desc.get) {
        return desc.get.call(receiver);
      }

      return desc.value;
    };
  }

  return soundtouch_get(target, property, receiver || target);
}

var FifoSampleBuffer = function () {
  function FifoSampleBuffer() {
    _classCallCheck(this, FifoSampleBuffer);

    this._vector = new Float32Array();
    this._position = 0;
    this._frameCount = 0;
  }

  _createClass(FifoSampleBuffer, [{
    key: "clear",
    value: function clear() {
      this.receive(this._frameCount);
      this.rewind();
    }
  }, {
    key: "put",
    value: function put(numFrames) {
      this._frameCount += numFrames;
    }
  }, {
    key: "putSamples",
    value: function putSamples(samples, position) {
      var numFrames = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
      position = position || 0;
      var sourceOffset = position * 2;

      if (!(numFrames >= 0)) {
        numFrames = (samples.length - sourceOffset) / 2;
      }

      var numSamples = numFrames * 2;
      this.ensureCapacity(numFrames + this._frameCount);
      var destOffset = this.endIndex;
      this.vector.set(samples.subarray(sourceOffset, sourceOffset + numSamples), destOffset);
      this._frameCount += numFrames;
    }
  }, {
    key: "putBuffer",
    value: function putBuffer(buffer, position) {
      var numFrames = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
      position = position || 0;

      if (!(numFrames >= 0)) {
        numFrames = buffer.frameCount - position;
      }

      this.putSamples(buffer.vector, buffer.position + position, numFrames);
    }
  }, {
    key: "receive",
    value: function receive(numFrames) {
      if (!(numFrames >= 0) || numFrames > this._frameCount) {
        numFrames = this.frameCount;
      }

      this._frameCount -= numFrames;
      this._position += numFrames;
    }
  }, {
    key: "receiveSamples",
    value: function receiveSamples(output) {
      var numFrames = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      var numSamples = numFrames * 2;
      var sourceOffset = this.startIndex;
      output.set(this._vector.subarray(sourceOffset, sourceOffset + numSamples));
      this.receive(numFrames);
    }
  }, {
    key: "extract",
    value: function extract(output) {
      var position = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      var numFrames = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
      var sourceOffset = this.startIndex + position * 2;
      var numSamples = numFrames * 2;
      output.set(this._vector.subarray(sourceOffset, sourceOffset + numSamples));
    }
  }, {
    key: "ensureCapacity",
    value: function ensureCapacity() {
      var numFrames = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      var minLength = parseInt(numFrames * 2);

      if (this._vector.length < minLength) {
        var newVector = new Float32Array(minLength);
        newVector.set(this._vector.subarray(this.startIndex, this.endIndex));
        this._vector = newVector;
        this._position = 0;
      } else {
        this.rewind();
      }
    }
  }, {
    key: "ensureAdditionalCapacity",
    value: function ensureAdditionalCapacity() {
      var numFrames = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      this.ensureCapacity(this._frameCount + numFrames);
    }
  }, {
    key: "rewind",
    value: function rewind() {
      if (this._position > 0) {
        this._vector.set(this._vector.subarray(this.startIndex, this.endIndex));

        this._position = 0;
      }
    }
  }, {
    key: "vector",
    get: function get() {
      return this._vector;
    }
  }, {
    key: "position",
    get: function get() {
      return this._position;
    }
  }, {
    key: "startIndex",
    get: function get() {
      return this._position * 2;
    }
  }, {
    key: "frameCount",
    get: function get() {
      return this._frameCount;
    }
  }, {
    key: "endIndex",
    get: function get() {
      return (this._position + this._frameCount) * 2;
    }
  }]);

  return FifoSampleBuffer;
}();

var AbstractFifoSamplePipe = function () {
  function AbstractFifoSamplePipe(createBuffers) {
    _classCallCheck(this, AbstractFifoSamplePipe);

    if (createBuffers) {
      this._inputBuffer = new FifoSampleBuffer();
      this._outputBuffer = new FifoSampleBuffer();
    } else {
      this._inputBuffer = this._outputBuffer = null;
    }
  }

  _createClass(AbstractFifoSamplePipe, [{
    key: "clear",
    value: function clear() {
      this._inputBuffer.clear();

      this._outputBuffer.clear();
    }
  }, {
    key: "inputBuffer",
    get: function get() {
      return this._inputBuffer;
    },
    set: function set(inputBuffer) {
      this._inputBuffer = inputBuffer;
    }
  }, {
    key: "outputBuffer",
    get: function get() {
      return this._outputBuffer;
    },
    set: function set(outputBuffer) {
      this._outputBuffer = outputBuffer;
    }
  }]);

  return AbstractFifoSamplePipe;
}();

var RateTransposer = function (_AbstractFifoSamplePi) {
  _inherits(RateTransposer, _AbstractFifoSamplePi);

  function RateTransposer(createBuffers) {
    var _this;

    _classCallCheck(this, RateTransposer);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(RateTransposer).call(this, createBuffers));

    _this.reset();

    _this._rate = 1;
    return _this;
  }

  _createClass(RateTransposer, [{
    key: "reset",
    value: function reset() {
      this.slopeCount = 0;
      this.prevSampleL = 0;
      this.prevSampleR = 0;
    }
  }, {
    key: "clone",
    value: function clone() {
      var result = new RateTransposer();
      result.rate = this._rate;
      return result;
    }
  }, {
    key: "process",
    value: function process() {
      var numFrames = this._inputBuffer.frameCount;

      this._outputBuffer.ensureAdditionalCapacity(numFrames / this._rate + 1);

      var numFramesOutput = this.transpose(numFrames);

      this._inputBuffer.receive();

      this._outputBuffer.put(numFramesOutput);
    }
  }, {
    key: "transpose",
    value: function transpose() {
      var numFrames = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;

      if (numFrames === 0) {
        return 0;
      }

      var src = this._inputBuffer.vector;
      var srcOffset = this._inputBuffer.startIndex;
      var dest = this._outputBuffer.vector;
      var destOffset = this._outputBuffer.endIndex;
      var used = 0;
      var i = 0;

      while (this.slopeCount < 1.0) {
        dest[destOffset + 2 * i] = (1.0 - this.slopeCount) * this.prevSampleL + this.slopeCount * src[srcOffset];
        dest[destOffset + 2 * i + 1] = (1.0 - this.slopeCount) * this.prevSampleR + this.slopeCount * src[srcOffset + 1];
        i = i + 1;
        this.slopeCount += this._rate;
      }

      this.slopeCount -= 1.0;

      if (numFrames !== 1) {
        out: while (true) {
          while (this.slopeCount > 1.0) {
            this.slopeCount -= 1.0;
            used = used + 1;

            if (used >= numFrames - 1) {
              break out;
            }
          }

          var srcIndex = srcOffset + 2 * used;
          dest[destOffset + 2 * i] = (1.0 - this.slopeCount) * src[srcIndex] + this.slopeCount * src[srcIndex + 2];
          dest[destOffset + 2 * i + 1] = (1.0 - this.slopeCount) * src[srcIndex + 1] + this.slopeCount * src[srcIndex + 3];
          i = i + 1;
          this.slopeCount += this._rate;
        }
      }

      this.prevSampleL = src[srcOffset + 2 * numFrames - 2];
      this.prevSampleR = src[srcOffset + 2 * numFrames - 1];
      return i;
    }
  }, {
    key: "rate",
    set: function set(rate) {
      this._rate = rate;
    }
  }]);

  return RateTransposer;
}(AbstractFifoSamplePipe);

var FilterSupport = function () {
  function FilterSupport(pipe) {
    var inputSize = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1024;

    _classCallCheck(this, FilterSupport);

    this._pipe = pipe;
    this.inputSize = inputSize;
  }

  _createClass(FilterSupport, [{
    key: "fillInputBuffer",
    value: function fillInputBuffer() {
      throw new Error('fillInputBuffer() not overridden');
    }
  }, {
    key: "fillOutputBuffer",
    value: function fillOutputBuffer() {
      var numFrames = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      var inputSize = this.inputSize;

      while (this.outputBuffer.frameCount < numFrames) {
        var numInputFrames = inputSize - this.inputBuffer.frameCount;
        this.fillInputBuffer(numInputFrames);

        if (this.inputBuffer.frameCount < inputSize) {
          break;
        }

        this._pipe.process();
      }
    }
  }, {
    key: "clear",
    value: function clear() {
      this._pipe.clear();
    }
  }, {
    key: "pipe",
    get: function get() {
      return this._pipe;
    }
  }, {
    key: "inputBuffer",
    get: function get() {
      return this._pipe.inputBuffer;
    }
  }, {
    key: "outputBuffer",
    get: function get() {
      return this._pipe.outputBuffer;
    }
  }]);

  return FilterSupport;
}();

var noop = function noop() {
  return;
};

var SimpleFilter = function (_FilterSupport) {
  _inherits(SimpleFilter, _FilterSupport);

  function SimpleFilter(sourceSound, pipe) {
    var _this;

    var inputsize = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1024;
    var callback = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : noop;

    _classCallCheck(this, SimpleFilter);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(SimpleFilter).call(this, pipe, inputsize));
    _this.callback = callback;
    _this.sourceSound = sourceSound;
    _this.historyBufferSize = 22050;
    _this._sourcePosition = 0;
    _this.outputBufferPosition = 0;
    _this._position = 0;
    return _this;
  }

  _createClass(SimpleFilter, [{
    key: "onEnd",
    value: function onEnd() {
      this.callback();
    }
  }, {
    key: "fillInputBuffer",
    value: function fillInputBuffer() {
      var numFrames = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      var samples = new Float32Array(numFrames * 2);
      var numFramesExtracted = this.sourceSound.extract(samples, numFrames, this._sourcePosition);
      this._sourcePosition += numFramesExtracted;
      this.inputBuffer.putSamples(samples, 0, numFramesExtracted);
    }
  }, {
    key: "extract",
    value: function extract(target) {
      var numFrames = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      this.fillOutputBuffer(this.outputBufferPosition + numFrames);
      var numFramesExtracted = Math.min(numFrames, this.outputBuffer.frameCount - this.outputBufferPosition);
      this.outputBuffer.extract(target, this.outputBufferPosition, numFramesExtracted);
      var currentFrames = this.outputBufferPosition + numFramesExtracted;
      this.outputBufferPosition = Math.min(this.historyBufferSize, currentFrames);
      this.outputBuffer.receive(Math.max(currentFrames - this.historyBufferSize, 0));
      this._position += numFramesExtracted;
      return numFramesExtracted;
    }
  }, {
    key: "handleSampleData",
    value: function handleSampleData(event) {
      this.extract(event.data, 4096);
    }
  }, {
    key: "clear",
    value: function clear() {
      soundtouch_get(_getPrototypeOf(SimpleFilter.prototype), "clear", this).call(this);

      this.outputBufferPosition = 0;
    }
  }, {
    key: "position",
    get: function get() {
      return this._position;
    },
    set: function set(position) {
      if (position > this._position) {
        throw new RangeError('New position may not be greater than current position');
      }

      var newOutputBufferPosition = this.outputBufferPosition - (this._position - position);

      if (newOutputBufferPosition < 0) {
        throw new RangeError('New position falls outside of history buffer');
      }

      this.outputBufferPosition = newOutputBufferPosition;
      this._position = position;
    }
  }, {
    key: "sourcePosition",
    get: function get() {
      return this._sourcePosition;
    },
    set: function set(sourcePosition) {
      this.clear();
      this._sourcePosition = sourcePosition;
    }
  }]);

  return SimpleFilter;
}(FilterSupport);

var USE_AUTO_SEQUENCE_LEN = 0;
var DEFAULT_SEQUENCE_MS = USE_AUTO_SEQUENCE_LEN;
var USE_AUTO_SEEKWINDOW_LEN = 0;
var DEFAULT_SEEKWINDOW_MS = USE_AUTO_SEEKWINDOW_LEN;
var DEFAULT_OVERLAP_MS = 8;
var _SCAN_OFFSETS = [[124, 186, 248, 310, 372, 434, 496, 558, 620, 682, 744, 806, 868, 930, 992, 1054, 1116, 1178, 1240, 1302, 1364, 1426, 1488, 0], [-100, -75, -50, -25, 25, 50, 75, 100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [-20, -15, -10, -5, 5, 10, 15, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [-4, -3, -2, -1, 1, 2, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]];
var AUTOSEQ_TEMPO_LOW = 0.5;
var AUTOSEQ_TEMPO_TOP = 2.0;
var AUTOSEQ_AT_MIN = 125.0;
var AUTOSEQ_AT_MAX = 50.0;
var AUTOSEQ_K = (AUTOSEQ_AT_MAX - AUTOSEQ_AT_MIN) / (AUTOSEQ_TEMPO_TOP - AUTOSEQ_TEMPO_LOW);
var AUTOSEQ_C = AUTOSEQ_AT_MIN - AUTOSEQ_K * AUTOSEQ_TEMPO_LOW;
var AUTOSEEK_AT_MIN = 25.0;
var AUTOSEEK_AT_MAX = 15.0;
var AUTOSEEK_K = (AUTOSEEK_AT_MAX - AUTOSEEK_AT_MIN) / (AUTOSEQ_TEMPO_TOP - AUTOSEQ_TEMPO_LOW);
var AUTOSEEK_C = AUTOSEEK_AT_MIN - AUTOSEEK_K * AUTOSEQ_TEMPO_LOW;

var Stretch = function (_AbstractFifoSamplePi) {
  _inherits(Stretch, _AbstractFifoSamplePi);

  function Stretch(createBuffers) {
    var _this;

    _classCallCheck(this, Stretch);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Stretch).call(this, createBuffers));
    _this._quickSeek = true;
    _this.midBufferDirty = false;
    _this.midBuffer = null;
    _this.overlapLength = 0;
    _this.autoSeqSetting = true;
    _this.autoSeekSetting = true;
    _this._tempo = 1;

    _this.setParameters(44100, DEFAULT_SEQUENCE_MS, DEFAULT_SEEKWINDOW_MS, DEFAULT_OVERLAP_MS);

    return _this;
  }

  _createClass(Stretch, [{
    key: "clear",
    value: function clear() {
      soundtouch_get(_getPrototypeOf(Stretch.prototype), "clear", this).call(this);

      this.clearMidBuffer();
    }
  }, {
    key: "clearMidBuffer",
    value: function clearMidBuffer() {
      if (this.midBufferDirty) {
        this.midBufferDirty = false;
        this.midBuffer = null;
      }
    }
  }, {
    key: "setParameters",
    value: function setParameters(sampleRate, sequenceMs, seekWindowMs, overlapMs) {
      if (sampleRate > 0) {
        this.sampleRate = sampleRate;
      }

      if (overlapMs > 0) {
        this.overlapMs = overlapMs;
      }

      if (sequenceMs > 0) {
        this.sequenceMs = sequenceMs;
        this.autoSeqSetting = false;
      } else {
        this.autoSeqSetting = true;
      }

      if (seekWindowMs > 0) {
        this.seekWindowMs = seekWindowMs;
        this.autoSeekSetting = false;
      } else {
        this.autoSeekSetting = true;
      }

      this.calculateSequenceParameters();
      this.calculateOverlapLength(this.overlapMs);
      this.tempo = this._tempo;
    }
  }, {
    key: "calculateOverlapLength",
    value: function calculateOverlapLength() {
      var overlapInMsec = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      var newOvl;
      newOvl = this.sampleRate * overlapInMsec / 1000;
      newOvl = newOvl < 16 ? 16 : newOvl;
      newOvl -= newOvl % 8;
      this.overlapLength = newOvl;
      this.refMidBuffer = new Float32Array(this.overlapLength * 2);
      this.midBuffer = new Float32Array(this.overlapLength * 2);
    }
  }, {
    key: "checkLimits",
    value: function checkLimits(x, mi, ma) {
      return x < mi ? mi : x > ma ? ma : x;
    }
  }, {
    key: "calculateSequenceParameters",
    value: function calculateSequenceParameters() {
      var seq;
      var seek;

      if (this.autoSeqSetting) {
        seq = AUTOSEQ_C + AUTOSEQ_K * this._tempo;
        seq = this.checkLimits(seq, AUTOSEQ_AT_MAX, AUTOSEQ_AT_MIN);
        this.sequenceMs = Math.floor(seq + 0.5);
      }

      if (this.autoSeekSetting) {
        seek = AUTOSEEK_C + AUTOSEEK_K * this._tempo;
        seek = this.checkLimits(seek, AUTOSEEK_AT_MAX, AUTOSEEK_AT_MIN);
        this.seekWindowMs = Math.floor(seek + 0.5);
      }

      this.seekWindowLength = Math.floor(this.sampleRate * this.sequenceMs / 1000);
      this.seekLength = Math.floor(this.sampleRate * this.seekWindowMs / 1000);
    }
  }, {
    key: "clone",
    value: function clone() {
      var result = new Stretch();
      result.tempo = this._tempo;
      result.setParameters(this.sampleRate, this.sequenceMs, this.seekWindowMs, this.overlapMs);
      return result;
    }
  }, {
    key: "seekBestOverlapPosition",
    value: function seekBestOverlapPosition() {
      return this._quickSeek ? this.seekBestOverlapPositionStereoQuick() : this.seekBestOverlapPositionStereo();
    }
  }, {
    key: "seekBestOverlapPositionStereo",
    value: function seekBestOverlapPositionStereo() {
      var bestOffset;
      var bestCorrelation;
      var correlation;
      var i = 0;
      this.preCalculateCorrelationReferenceStereo();
      bestOffset = 0;
      bestCorrelation = Number.MIN_VALUE;

      for (; i < this.seekLength; i = i + 1) {
        correlation = this.calculateCrossCorrelationStereo(2 * i, this.refMidBuffer);

        if (correlation > bestCorrelation) {
          bestCorrelation = correlation;
          bestOffset = i;
        }
      }

      return bestOffset;
    }
  }, {
    key: "seekBestOverlapPositionStereoQuick",
    value: function seekBestOverlapPositionStereoQuick() {
      var bestOffset;
      var bestCorrelation;
      var correlation;
      var scanCount = 0;
      var correlationOffset;
      var tempOffset;
      this.preCalculateCorrelationReferenceStereo();
      bestCorrelation = Number.MIN_VALUE;
      bestOffset = 0;
      correlationOffset = 0;
      tempOffset = 0;

      for (; scanCount < 4; scanCount = scanCount + 1) {
        var j = 0;

        while (_SCAN_OFFSETS[scanCount][j]) {
          tempOffset = correlationOffset + _SCAN_OFFSETS[scanCount][j];

          if (tempOffset >= this.seekLength) {
            break;
          }

          correlation = this.calculateCrossCorrelationStereo(2 * tempOffset, this.refMidBuffer);

          if (correlation > bestCorrelation) {
            bestCorrelation = correlation;
            bestOffset = tempOffset;
          }

          j = j + 1;
        }

        correlationOffset = bestOffset;
      }

      return bestOffset;
    }
  }, {
    key: "preCalculateCorrelationReferenceStereo",
    value: function preCalculateCorrelationReferenceStereo() {
      var i = 0;
      var context;
      var temp;

      for (; i < this.overlapLength; i = i + 1) {
        temp = i * (this.overlapLength - i);
        context = i * 2;
        this.refMidBuffer[context] = this.midBuffer[context] * temp;
        this.refMidBuffer[context + 1] = this.midBuffer[context + 1] * temp;
      }
    }
  }, {
    key: "calculateCrossCorrelationStereo",
    value: function calculateCrossCorrelationStereo(mixingPosition, compare) {
      var mixing = this._inputBuffer.vector;
      mixingPosition += this._inputBuffer.startIndex;
      var correlation = 0;
      var i = 2;
      var calcLength = 2 * this.overlapLength;
      var mixingOffset;

      for (; i < calcLength; i = i + 2) {
        mixingOffset = i + mixingPosition;
        correlation += mixing[mixingOffset] * compare[i] + mixing[mixingOffset + 1] * compare[i + 1];
      }

      return correlation;
    }
  }, {
    key: "overlap",
    value: function overlap(overlapPosition) {
      this.overlapStereo(2 * overlapPosition);
    }
  }, {
    key: "overlapStereo",
    value: function overlapStereo(inputPosition) {
      var input = this._inputBuffer.vector;
      inputPosition += this._inputBuffer.startIndex;
      var output = this._outputBuffer.vector;
      var outputPosition = this._outputBuffer.endIndex;
      var i = 0;
      var context;
      var tempFrame;
      var frameScale = 1 / this.overlapLength;
      var fi;
      var inputOffset;
      var outputOffset;

      for (; i < this.overlapLength; i = i + 1) {
        tempFrame = (this.overlapLength - i) * frameScale;
        fi = i * frameScale;
        context = 2 * i;
        inputOffset = context + inputPosition;
        outputOffset = context + outputPosition;
        output[outputOffset + 0] = input[inputOffset + 0] * fi + this.midBuffer[context + 0] * tempFrame;
        output[outputOffset + 1] = input[inputOffset + 1] * fi + this.midBuffer[context + 1] * tempFrame;
      }
    }
  }, {
    key: "process",
    value: function process() {
      var offset;
      var temp;
      var overlapSkip;

      if (this.midBuffer === null) {
        if (this._inputBuffer.frameCount < this.overlapLength) {
          return;
        }

        this.midBuffer = new Float32Array(this.overlapLength * 2);

        this._inputBuffer.receiveSamples(this.midBuffer, this.overlapLength);
      }

      while (this._inputBuffer.frameCount >= this.sampleReq) {
        offset = this.seekBestOverlapPosition();

        this._outputBuffer.ensureAdditionalCapacity(this.overlapLength);

        this.overlap(Math.floor(offset));

        this._outputBuffer.put(this.overlapLength);

        temp = this.seekWindowLength - 2 * this.overlapLength;

        if (temp > 0) {
          this._outputBuffer.putBuffer(this._inputBuffer, offset + this.overlapLength, temp);
        }

        var start = this._inputBuffer.startIndex + 2 * (offset + this.seekWindowLength - this.overlapLength);
        this.midBuffer.set(this._inputBuffer.vector.subarray(start, start + 2 * this.overlapLength));
        this.skipFract += this.nominalSkip;
        overlapSkip = Math.floor(this.skipFract);
        this.skipFract -= overlapSkip;

        this._inputBuffer.receive(overlapSkip);
      }
    }
  }, {
    key: "tempo",
    set: function set(newTempo) {
      var intskip;
      this._tempo = newTempo;
      this.calculateSequenceParameters();
      this.nominalSkip = this._tempo * (this.seekWindowLength - this.overlapLength);
      this.skipFract = 0;
      intskip = Math.floor(this.nominalSkip + 0.5);
      this.sampleReq = Math.max(intskip + this.overlapLength, this.seekWindowLength) + this.seekLength;
    },
    get: function get() {
      return this._tempo;
    }
  }, {
    key: "inputChunkSize",
    get: function get() {
      return this.sampleReq;
    }
  }, {
    key: "outputChunkSize",
    get: function get() {
      return this.overlapLength + Math.max(0, this.seekWindowLength - 2 * this.overlapLength);
    }
  }, {
    key: "quickSeek",
    set: function set(enable) {
      this._quickSeek = enable;
    }
  }]);

  return Stretch;
}(AbstractFifoSamplePipe);

var testFloatEqual = function testFloatEqual(a, b) {
  return (a > b ? a - b : b - a) > 1e-10;
};

var SoundTouch = function () {
  function SoundTouch() {
    _classCallCheck(this, SoundTouch);

    this.transposer = new RateTransposer(false);
    this.stretch = new Stretch(false);
    this._inputBuffer = new FifoSampleBuffer();
    this._intermediateBuffer = new FifoSampleBuffer();
    this._outputBuffer = new FifoSampleBuffer();
    this._rate = 0;
    this._tempo = 0;
    this.virtualPitch = 1.0;
    this.virtualRate = 1.0;
    this.virtualTempo = 1.0;
    this.calculateEffectiveRateAndTempo();
  }

  _createClass(SoundTouch, [{
    key: "clear",
    value: function clear() {
      this.transposer.clear();
      this.stretch.clear();
    }
  }, {
    key: "clone",
    value: function clone() {
      var result = new SoundTouch();
      result.rate = this.rate;
      result.tempo = this.tempo;
      return result;
    }
  }, {
    key: "calculateEffectiveRateAndTempo",
    value: function calculateEffectiveRateAndTempo() {
      var previousTempo = this._tempo;
      var previousRate = this._rate;
      this._tempo = this.virtualTempo / this.virtualPitch;
      this._rate = this.virtualRate * this.virtualPitch;

      if (testFloatEqual(this._tempo, previousTempo)) {
        this.stretch.tempo = this._tempo;
      }

      if (testFloatEqual(this._rate, previousRate)) {
        this.transposer.rate = this._rate;
      }

      if (this._rate > 1.0) {
        if (this._outputBuffer != this.transposer.outputBuffer) {
          this.stretch.inputBuffer = this._inputBuffer;
          this.stretch.outputBuffer = this._intermediateBuffer;
          this.transposer.inputBuffer = this._intermediateBuffer;
          this.transposer.outputBuffer = this._outputBuffer;
        }
      } else {
        if (this._outputBuffer != this.stretch.outputBuffer) {
          this.transposer.inputBuffer = this._inputBuffer;
          this.transposer.outputBuffer = this._intermediateBuffer;
          this.stretch.inputBuffer = this._intermediateBuffer;
          this.stretch.outputBuffer = this._outputBuffer;
        }
      }
    }
  }, {
    key: "process",
    value: function process() {
      if (this._rate > 1.0) {
        this.stretch.process();
        this.transposer.process();
      } else {
        this.transposer.process();
        this.stretch.process();
      }
    }
  }, {
    key: "rate",
    get: function get() {
      return this._rate;
    },
    set: function set(rate) {
      this.virtualRate = rate;
      this.calculateEffectiveRateAndTempo();
    }
  }, {
    key: "rateChange",
    set: function set(rateChange) {
      this._rate = 1.0 + 0.01 * rateChange;
    }
  }, {
    key: "tempo",
    get: function get() {
      return this._tempo;
    },
    set: function set(tempo) {
      this.virtualTempo = tempo;
      this.calculateEffectiveRateAndTempo();
    }
  }, {
    key: "tempoChange",
    set: function set(tempoChange) {
      this.tempo = 1.0 + 0.01 * tempoChange;
    }
  }, {
    key: "pitch",
    set: function set(pitch) {
      this.virtualPitch = pitch;
      this.calculateEffectiveRateAndTempo();
    }
  }, {
    key: "pitchOctaves",
    set: function set(pitchOctaves) {
      this.pitch = Math.exp(0.69314718056 * pitchOctaves);
      this.calculateEffectiveRateAndTempo();
    }
  }, {
    key: "pitchSemitones",
    set: function set(pitchSemitones) {
      this.pitchOctaves = pitchSemitones / 12.0;
    }
  }, {
    key: "inputBuffer",
    get: function get() {
      return this._inputBuffer;
    }
  }, {
    key: "outputBuffer",
    get: function get() {
      return this._outputBuffer;
    }
  }]);

  return SoundTouch;
}();

var WebAudioBufferSource = function () {
  function WebAudioBufferSource(buffer) {
    _classCallCheck(this, WebAudioBufferSource);

    this.buffer = buffer;
    this._position = 0;
  }

  _createClass(WebAudioBufferSource, [{
    key: "extract",
    value: function extract(target) {
      var numFrames = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      var position = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
      this.position = position;
      var left = this.buffer.getChannelData(0);
      var right = this.dualChannel ? this.buffer.getChannelData(1) : this.buffer.getChannelData(0);
      var i = 0;

      for (; i < numFrames; i++) {
        target[i * 2] = left[i + position];
        target[i * 2 + 1] = right[i + position];
      }

      return Math.min(numFrames, left.length - position);
    }
  }, {
    key: "dualChannel",
    get: function get() {
      return this.buffer.numberOfChannels > 1;
    }
  }, {
    key: "position",
    get: function get() {
      return this._position;
    },
    set: function set(value) {
      this._position = value;
    }
  }]);

  return WebAudioBufferSource;
}();

var getWebAudioNode = function getWebAudioNode(context, filter) {
  var sourcePositionCallback = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : noop;
  var bufferSize = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 4096;
  var node = context.createScriptProcessor(bufferSize, 2, 2);
  var samples = new Float32Array(bufferSize * 2);

  node.onaudioprocess = function (event) {
    var left = event.outputBuffer.getChannelData(0);
    var right = event.outputBuffer.getChannelData(1);
    var framesExtracted = filter.extract(samples, bufferSize);
    sourcePositionCallback(filter.sourcePosition);

    if (framesExtracted === 0) {
      filter.onEnd();
    }

    var i = 0;

    for (; i < framesExtracted; i++) {
      left[i] = samples[i * 2];
      right[i] = samples[i * 2 + 1];
    }
  };

  return node;
};

var pad = function pad(n, width, z) {
  z = z || '0';
  n = n + '';
  return n.length >= width ? n : new Array(width - n.length + 1).join(z) + n;
};

var minsSecs = function minsSecs(secs) {
  var mins = Math.floor(secs / 60);
  var seconds = secs - mins * 60;
  return "".concat(mins, ":").concat(pad(parseInt(seconds), 2));
};

var onUpdate = function onUpdate(sourcePosition) {
  var currentTimePlayed = this.timePlayed;
  var sampleRate = this.sampleRate;
  this.sourcePosition = sourcePosition;
  this.timePlayed = sourcePosition / sampleRate;

  if (currentTimePlayed !== this.timePlayed) {
    var timePlayed = new CustomEvent('play', {
      detail: {
        timePlayed: this.timePlayed,
        formattedTimePlayed: this.formattedTimePlayed,
        percentagePlayed: this.percentagePlayed
      }
    });

    this._node.dispatchEvent(timePlayed);
  }
};

var PitchShifter = function () {
  function PitchShifter(context, buffer, bufferSize) {
    var _this = this;

    var onEnd = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : noop;

    _classCallCheck(this, PitchShifter);

    this._soundtouch = new SoundTouch();
    var source = new WebAudioBufferSource(buffer);
    this.timePlayed = 0;
    this.sourcePosition = 0;
    this._filter = new SimpleFilter(source, this._soundtouch, onEnd);
    this._node = getWebAudioNode(context, this._filter, function (sourcePostion) {
      return onUpdate.call(_this, sourcePostion);
    });
    this.tempo = 1;
    this.rate = 1;
    this.duration = buffer.duration;
    this.sampleRate = context.sampleRate;
    this.listeners = [];
  }

  _createClass(PitchShifter, [{
    key: "connect",
    value: function connect(toNode) {
      this._node.connect(toNode);
    }
  }, {
    key: "disconnect",
    value: function disconnect() {
      this._node.disconnect();
    }
  }, {
    key: "on",
    value: function on(eventName, cb) {
      this.listeners.push({
        name: eventName,
        cb: cb
      });

      this._node.addEventListener(eventName, function (event) {
        return cb(event.detail);
      });
    }
  }, {
    key: "off",
    value: function off() {
      var _this2 = this;

      var eventName = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
      var listeners = this.listeners;

      if (eventName) {
        listeners = listeners.filter(function (e) {
          return e.name === eventName;
        });
      }

      listeners.forEach(function (e) {
        _this2._node.removeEventListener(e.name, function (event) {
          return e.cb(event.detail);
        });
      });
    }
  }, {
    key: "formattedDuration",
    get: function get() {
      return minsSecs(this.duration);
    }
  }, {
    key: "formattedTimePlayed",
    get: function get() {
      return minsSecs(this.timePlayed);
    }
  }, {
    key: "percentagePlayed",
    get: function get() {
      return 100 * this._filter.sourcePosition / (this.duration * this.sampleRate);
    },
    set: function set(perc) {
      this._filter.sourcePosition = parseInt(perc * this.duration * this.sampleRate);
    }
  }, {
    key: "node",
    get: function get() {
      return this._node;
    }
  }, {
    key: "pitch",
    set: function set(pitch) {
      this._soundtouch.pitch = pitch;
    }
  }, {
    key: "pitchSemitones",
    set: function set(semitone) {
      this._soundtouch.pitchSemitones = semitone;
    }
  }, {
    key: "rate",
    set: function set(rate) {
      this._soundtouch.rate = rate;
    }
  }, {
    key: "tempo",
    set: function set(tempo) {
      this._soundtouch.tempo = tempo;
    }
  }]);

  return PitchShifter;
}();


// CONCATENATED MODULE: ../src/audio/RateProcessor.js








function RateProcessor_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (RateProcessor_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function RateProcessor_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: process audio data of rate speed
 * @author: xuluying 
 * @file: RateProcessor.js
 */



var RateProcessor_RateProcessor = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(RateProcessor, _BaseClass);

  var _super = RateProcessor_createSuper(RateProcessor);

  function RateProcessor(options) {
    var _this;

    classCallCheck_default()(this, RateProcessor);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "soundTouch", void 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "filter", void 0);

    _this.init(options.source);

    return _this;
  }

  createClass_default()(RateProcessor, [{
    key: "init",
    value: function init(source) {
      this.soundTouch = new SoundTouch();
      this.soundTouch.tempo = 1;
      this.soundTouch.rate = 1;
      this.filter = new SimpleFilter(source, this.soundTouch, 2048);
    }
  }, {
    key: "provide",
    value: function provide(size) {
      var target = new Float32Array(size * 2);
      var framesExtracted = this.filter.extract(target, size); // console.error('[Rate] request size = %d, response size = %d', size, framesExtracted)

      var left = new Float32Array(framesExtracted);
      var right = new Float32Array(framesExtracted);

      for (var i = 0; i < framesExtracted; i++) {
        left[i] = target[i * 2];
        right[i] = target[i * 2 + 1];
      }

      return {
        size: framesExtracted,
        left: left,
        right: right
      };
    }
  }, {
    key: "rate",
    set: function set(value) {
      this.soundTouch.tempo = value;
    }
  }]);

  return RateProcessor;
}(base_BaseClass);


// CONCATENATED MODULE: ../src/audio/AudioProvider.js








function AudioProvider_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (AudioProvider_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function AudioProvider_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: manage pcm data
 * @author: xuluying 
 * @file: AudioProvider.js
 */




var AudioProvider_AudioProvider = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(AudioProvider, _BaseClass);

  var _super = AudioProvider_createSuper(AudioProvider);

  function AudioProvider(options) {
    var _this;

    classCallCheck_default()(this, AudioProvider);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "currentRate", 1);

    defineProperty_default()(assertThisInitialized_default()(_this), "source", []);

    defineProperty_default()(assertThisInitialized_default()(_this), "commonProcessor", void 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "rateProcessor", void 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "audioTime", 0);

    _this.source = options.source;

    _this.init();

    return _this;
  }

  createClass_default()(AudioProvider, [{
    key: "init",
    value: function init() {
      var _this2 = this;

      this.commonProcessor = new CommonProcessor_CommonProcessor({
        source: this.source,
        onPlay: function onPlay(time) {
          _this2.audioTime = time;
        }
      });
      this.rateProcessor = new RateProcessor_RateProcessor({
        source: this.commonProcessor
      });
    }
  }, {
    key: "provide",
    value: function provide(size) {
      var provider = this.currentRate === 1 ? this.commonProcessor : this.rateProcessor;
      var audioData = provider.provide(size);
      audioData.audioTime = this.audioTime;
      return audioData;
    }
  }, {
    key: "rate",
    set: function set(value) {
      this.currentRate = value;
      this.rateProcessor.rate = value;
    }
  }]);

  return AudioProvider;
}(base_BaseClass);


// CONCATENATED MODULE: ../src/audio/AudioContextPlayer.js








function AudioContextPlayer_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (AudioContextPlayer_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function AudioContextPlayer_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: audioContext play audio data
 * @author: xuluying 
 * @file: AudioContextPlayer.js
 */




var EVENTS = {
  CANPLAY: 'canplaythrough',
  SEEKED: 'seeked',
  WAIT: 'waiting'
};

var AudioContextPlayer_AudioContextPlayer = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(AudioContextPlayer, _BaseClass);

  var _super = AudioContextPlayer_createSuper(AudioContextPlayer);

  function AudioContextPlayer(options, playerMode) {
    var _this;

    classCallCheck_default()(this, AudioContextPlayer);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "audioContext", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "scriptNode", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "gainNode", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "delay", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "audioBuffer", new ArrayBuffer(0));

    defineProperty_default()(assertThisInitialized_default()(_this), "decodedBuffer", []);

    defineProperty_default()(assertThisInitialized_default()(_this), "isFirstPlay", true);

    defineProperty_default()(assertThisInitialized_default()(_this), "defaultVolume", 1);

    defineProperty_default()(assertThisInitialized_default()(_this), "currentRate", 1);

    defineProperty_default()(assertThisInitialized_default()(_this), "eventListeners", {});

    defineProperty_default()(assertThisInitialized_default()(_this), "canPlay", false);

    defineProperty_default()(assertThisInitialized_default()(_this), "interval", void 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "seekTimeDelta", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "audioTime", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "audioProvider", void 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "isWaiting", false);

    defineProperty_default()(assertThisInitialized_default()(_this), "playerMode", 'LIVE');

    options = Object.assign({}, options);
    _this.flushTime = options.flushTime || 1000;
    _this.onReady = options.onReady;
    _this.playerMode = playerMode;

    _this.init();

    return _this;
  }

  createClass_default()(AudioContextPlayer, [{
    key: "init",
    value: function init() {
      this.audioProvider = new AudioProvider_AudioProvider({
        source: this.decodedBuffer
      });

      if (typeof this.onReady == 'function') {
        setTimeout(this.onReady, 0);
      }
    }
  }, {
    key: "feed",
    value: function feed(_ref) {
      var audio = _ref.audio;
      this.audioBuffer = this.appendByteArray(this.audioBuffer, audio);

      if (!this.canPlay) {
        this.canPlay = true;
        this.triggerEvent(EVENTS.CANPLAY);
      }
    }
  }, {
    key: "appendByteArray",
    value: function appendByteArray(buffer1, buffer2) {
      var tmp = new Uint8Array((buffer1.byteLength | 0) + (buffer2.byteLength | 0));
      tmp.set(new Uint8Array(buffer1), 0);
      tmp.set(new Uint8Array(buffer2), buffer1.byteLength | 0);
      var res = tmp.buffer;
      return res;
    }
  }, {
    key: "decodeAudioData",
    value: function decodeAudioData(callback) {
      var _this2 = this;

      if (this.audioBuffer && this.audioBuffer.byteLength > 0) {
        this.audioContext.decodeAudioData(this.audioBuffer, function (buffer) {
          buffer.startTime = _this2.delay;
          _this2.delay += buffer.duration;

          _this2.decodedBuffer.push(buffer);

          if (callback) {
            callback.call();
          }
        }, function (err) {
          _this2.logger.error('decodeAudioData', err);
        });
        this.audioBuffer = new ArrayBuffer(0);
      }
    }
  }, {
    key: "play",
    value: function play() {
      var _this3 = this;

      return new Promise(function (resolve, reject) {
        if (_this3.isFirstPlay) {
          _this3.isFirstPlay = false;

          _this3.logger.info('startPlay');

          _this3.audioContext = new (window.AudioContext || window.webkitAudioContext)();
          _this3.gainNode = _this3.audioContext.createGain();
          _this3.gainNode.gain.value = _this3.defaultVolume;
          _this3.scriptNode = _this3.audioContext.createScriptProcessor(2048, 2, 2);

          _this3.scriptNode.onaudioprocess = function (audioProcessingEvent) {
            var outputBuffer = audioProcessingEvent.outputBuffer;
            var sourceSize = outputBuffer.length;

            var audioData = _this3.audioProvider.provide(sourceSize);

            if (audioData.size === 0) {
              if (_this3.playerMode === 'LIVE') {} else {
                if (!_this3.isWaiting) {
                  _this3.isWaiting = true;

                  _this3.triggerEvent(EVENTS.WAIT);
                }
              }

              return;
            } else {
              if (_this3.isWaiting) {
                _this3.isWaiting = false;

                _this3.triggerEvent(EVENTS.CANPLAY);
              }
            }

            var leftDst = outputBuffer.getChannelData(0);
            var rightDst = outputBuffer.getChannelData(1);

            if (audioData.audioTime != 0) {
              _this3.audioTime = audioData.audioTime;
            }

            leftDst.set(audioData.left);
            rightDst.set(audioData.right);

            if (audioData.size < sourceSize) {
              var emptyArray = new Float32Array(sourceSize - audioData.size);
              leftDst.set(emptyArray, audioData.size);
              rightDst.set(emptyArray, audioData.size);
            }
          };

          _this3.scriptNode.connect(_this3.gainNode);

          _this3.gainNode.connect(_this3.audioContext.destination);

          _this3.decodeAudioData.call(_this3, _this3.testAutoplay.bind(_this3, resolve, reject));

          _this3.interval = setInterval(_this3.decodeAudioData.bind(_this3), _this3.flushTime);
        } else {
          if (_this3.audioContext.state === 'suspended') {
            _this3.audioContext.resume().then(function () {
              _this3.logger.info('play', 'Audio is resumed');

              resolve();
            });
          } else {
            // resumed from wait
            _this3.logger.info('Audio resumed from waiting');

            resolve();
          }
        }
      });
    }
  }, {
    key: "pause",
    value: function pause() {
      var _this4 = this;

      if (this.audioContext) {
        this.audioContext.suspend().then(function () {
          _this4.logger.info('pause', 'Audio is paused');
        });
      }
    }
  }, {
    key: "addEventListener",
    value: function addEventListener(type, handler) {
      this.eventListeners[type] = handler;
    }
  }, {
    key: "triggerEvent",
    value: function triggerEvent(type) {
      var handler = this.eventListeners[type];

      if (handler) {
        handler.call();
      }
    }
  }, {
    key: "buffer",
    value: function buffer() {
      var start = 0;

      if (this.decodedBuffer.length > 0) {
        var tmp = this.decodedBuffer[0];
        start = tmp.startTime;
      }

      return {
        start: start * 1000,
        end: parseInt(this.delay * 1000)
      };
    }
  }, {
    key: "destroy",
    value: function destroy() {
      this.delay = 0;

      if (this.audioContext) {
        clearInterval(this.interval); // Fix get currentTime after reset

        this.scriptNode.disconnect();
        this.scriptNode = null;
        this.audioContext.close();
        this.audioContext = null;
      }

      this.gainNode = null;
      this.audioBuffer = new ArrayBuffer(0);
      this.canPlay = false;
      this.isFirstPlay = true;
      this.decodedBuffer.length = 0;
      this.seekTimeDelta = 0;
      this.audioTime = 0;
    }
  }, {
    key: "testAutoplay",
    value: function testAutoplay(resolve, reject) {
      var _this5 = this;

      var audio = Element_Element.createEl('audio');
      var promise = audio.play();
      audio = null;
      var isRejected = false;

      if (promise !== undefined) {
        promise.catch(function () {
          isRejected = true;
        });
        setTimeout(function () {
          promise = null;

          if (isRejected) {
            if (_this5.playerMode === 'LIVE') {} else {
              reject('Autoplay is prevented');
            }

            resolve();
          } else {
            resolve();
          }
        }, 100);
      } else {
        reject('Promise is undefined');
      }
    }
  }, {
    key: "currentTime",
    get: function get() {
      return this.audioTime;
    },
    set: function set(time) {
      var _this6 = this;

      this.audioTime = time;

      while (this.decodedBuffer.length > 0) {
        var tmpBuffer = this.decodedBuffer.shift();

        if (tmpBuffer.startTime <= time && tmpBuffer.startTime + tmpBuffer.duration > time) {
          tmpBuffer.loadedPosition = parseInt(tmpBuffer.length * (time - tmpBuffer.startTime) / tmpBuffer.duration);
          this.decodedBuffer.unshift(tmpBuffer);
          break;
        }
      } //sync trigger seeked event


      setTimeout(function () {
        _this6.triggerEvent(EVENTS.SEEKED);
      }, 0);
    }
  }, {
    key: "volume",
    get: function get() {
      return this.gainNode.gain.value;
    },
    set: function set(value) {
      if (this.gainNode) {
        this.gainNode.gain.value = value;
      } else {
        this.defaultVolume = value;
      }
    }
  }, {
    key: "playbackRate",
    set: function set(value) {
      if (value !== this.currentRate) {
        this.currentRate = value;
        this.audioProvider.rate = value;
      }
    }
  }]);

  return AudioContextPlayer;
}(base_BaseClass);


// CONCATENATED MODULE: ../src/audio/AudioPlayer.js








function AudioPlayer_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (AudioPlayer_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function AudioPlayer_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: audioPlayer entry file, inclue audio data decode and play
 * @author: liuliguo 
 * @file: AudioPlayer.js
 */





var AudioPlayer_AudioPlayer = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(AudioPlayer, _BaseClass);

  var _super = AudioPlayer_createSuper(AudioPlayer);

  function AudioPlayer() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, AudioPlayer);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "first", false);

    defineProperty_default()(assertThisInitialized_default()(_this), "offset", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "currentPTS", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "ready", false);

    defineProperty_default()(assertThisInitialized_default()(_this), "end", false);

    defineProperty_default()(assertThisInitialized_default()(_this), "lastData", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "nodeParent", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "useJMuxer", false);

    defineProperty_default()(assertThisInitialized_default()(_this), "playerMode", 'LIVE');

    _this.player = options.audioNode;
    _this.playerMode = options.player.playerMode;

    _this.createAudioMuxer();

    _this.bindEvent();

    _this.logger.info('audioDecoder', _this.useJMuxer ? 'JMuxer' : 'AudioContext');

    return _this;
  }

  createClass_default()(AudioPlayer, [{
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      this.bindNodeEvent();
      this.events.on(EventsConfig.PlayerMaxPTS, function (maxAudioPts) {
        if (_this2.currentPTS === maxAudioPts) {
          _this2.end = true;
        }
      });
    }
  }, {
    key: "bindNodeEvent",
    value: function bindNodeEvent() {
      var _this3 = this;

      this.addEventListener('seeked', function () {
        if (_this3.onSeekedHandler) {
          _this3.onSeekedHandler();
        }

        _this3.events.emit('AudioPlayer.seeked');
      });
      this.addEventListener('canplaythrough', function () {
        _this3.logger.info('canplaythrough');

        if (!_this3.ready) {
          _this3.ready = true;
          _this3.status = 'ready';

          _this3.logger.info('constructor', 'canplaythrough', 'ready');

          _this3.events.emit(EventsConfig.AudioPlayerDataReady);
        }
      });
      this.addEventListener('waiting', function () {
        _this3.ready = false; // debugger;

        if (!_this3.end) {
          _this3.logger.warn('audioPlayer waiting', _this3.player.currentTime, _this3.currentPTS);

          _this3.status = 'waiting';

          _this3.events.emit(EventsConfig.AudioPlayerWait, 'audio');
        } else {
          if (!_this3.useJMuxer) {
            _this3.player.destroy();
          }

          _this3.status = 'end';

          _this3.events.emit(EventsConfig.AudioPlayerEnd, 'audio');

          _this3.logger.info('audioPlayer end');
        }
      });
    }
  }, {
    key: "reset",
    value: function reset() {
      this.lastData = null;
      this.first = false;
      this.offset = 0;
      this.currentPTS = 0;
      this.ready = false;
      this.end = false;
      this.clear();
      this.createAudioMuxer();
      this.bindNodeEvent();
      this.stime = null;
    }
  }, {
    key: "createNode",
    value: function createNode() {
      this.player = document.createElement('audio');
      this.player.classList.add('goldplay__audio--player');
      this.parentNode.appendChild(this.player);
    }
  }, {
    key: "createAudioMuxer",
    value: function createAudioMuxer() {
      if (this.useJMuxer) {
        this.audioDecoder = new jmuxer({
          node: this.player,
          mode: 'audio',
          debug: false,
          clearBuffer: true,
          flushingTime: 10,
          onReady: this.onMSEReady.bind(this)
        });
      } else {
        this.audioDecoder = new AudioContextPlayer_AudioContextPlayer({
          flushTime: 100,
          onReady: this.onMSEReady.bind(this)
        }, this.playerMode);
        this.player = this.audioDecoder;
      }
    }
  }, {
    key: "onMSEReady",
    value: function onMSEReady() {
      this.logger.info('onMSEReady', 'AudioPlayerReady');
      this.events.emit(EventsConfig.AudioPlayerReady);
    }
  }, {
    key: "clear",
    value: function clear() {
      this.audioDecoder.destroy();
      this.audioDecoder = null;
    }
  }, {
    key: "play",
    value: function play() {
      var _this4 = this;

      if (this.status !== 'playing') {
        this.status = 'playing';
        this.player.play().then(function () {
          _this4.events.emit(EventsConfig.AudioPlayerPlaySuccess);
        }).catch(function (error) {
          _this4.logger.error('play', 'errorInfo:', error);

          _this4.events.emit(EventsConfig.AudioPlayerPlayFail);
        });
      }
    }
  }, {
    key: "pause",
    value: function pause() {
      if (this.status !== 'pause') {
        this.status = 'pause';
        this.player.pause();
      }
    }
  }, {
    key: "send",
    value: function send(data) {
      if (!this.audioDecoder) {
        this.logger.error('send', 'audioDecoder is:', this.audioDecoder);
        return;
      }

      if (!this.stime) {
        this.stime = Date.now();
      }

      data = this.format(data);

      if (data.audioEnd) {
        this.logger.info('push', 'audioEnd');
        this.feed(this.lastData);
        this.lastData = null;
        return;
      }

      if (!this.first) {
        this.first = true;
        this.offset = data.start;
      }

      if (data.PTS > this.currentPTS) {
        if (!this.lastData) {
          this.lastData = data;
          return;
        } else {
          //get the audio packekt duration
          this.lastData.duration = data.PTS - this.lastData.PTS;
        }

        this.feed(this.lastData); //record the previous audio duration

        data.duration = this.lastData.duration;
        this.lastData = data;
      }
    }
  }, {
    key: "feed",
    value: function feed(data) {
      this.audioDecoder.feed({
        audio: data.data_byte,
        duration: data.duration
      });
      this.currentPTS = data.PTS;
    }
  }, {
    key: "format",
    value: function format(data) {
      if (data && data.data_byte) {
        data.start = data.PTS;
      }

      return data;
    }
  }, {
    key: "addEventListener",
    value: function addEventListener(type, handler) {
      this.player.addEventListener(type, handler);
    }
  }, {
    key: "isBuffered",
    value: function isBuffered(time) {
      var bufferList = [this.buffer()];
      var index = bufferList.findIndex(function (item) {
        return time >= item.start && time < item.end;
      });
      return index !== -1;
    }
  }, {
    key: "buffer",
    value: function buffer() {
      if (this.useJMuxer) {
        var buffer = this.player.buffered;
        var length = buffer.length;
        var bufferInfo = {};

        while (length > 0) {
          bufferInfo.start = buffer.start(length - 1) * 1000 + this.offset;
          bufferInfo.end = buffer.end(length - 1) * 1000 + this.offset;
          length--;
        }

        return bufferInfo;
      } else {
        var _buffer = this.player.buffer();

        return {
          start: _buffer.start + this.offset,
          end: _buffer.end + this.offset
        };
      }
    }
  }, {
    key: "muted",
    set: function set(value) {
      this.player.muted = !!value;
    }
  }, {
    key: "playbackRate",
    set: function set(value) {
      this.player.playbackRate = value;
    }
  }, {
    key: "volume",
    get: function get() {
      return this.player.volume;
    },
    set: function set(value) {
      this.player.volume = value;

      if (value === 0) {
        this.muted = true;
      } else {
        this.muted = false;
      }
    }
  }, {
    key: "currentTime",
    get: function get() {
      return parseInt(this.player.currentTime * 1000 + this.offset);
    },
    set: function set(time) {
      this.player.currentTime = (time - this.offset) / 1000;
    }
  }, {
    key: "paused",
    get: function get() {
      return this.player.paused;
    }
  }, {
    key: "offset",
    set: function set(value) {
      this.offset = value;
    }
  }]);

  return AudioPlayer;
}(base_BaseClass);


// CONCATENATED MODULE: ../src/config/CSSConfig.js
/**
 * @copyright: Copyright (C) 2019
 * @file CSSConfig.js
 * @desc
 * css config
 * @author Jarry
 */
var CSSConfig = {
  playerContainer: 'goldplay__container',
  screenContainer: 'goldplay__screen--container',
  screenCanvas: 'goldplay__screen--canvas',
  audioContainer: 'goldplay__audio--container',
  audioPlayer: 'goldplay__audio--player',
  controlContainer: 'goldplay__control--container',
  containerFullPage: 'goldplay__container-fullpage',
  containerFullScreen: 'goldplay__container-fullscreen',
  controlContainerFloat: 'goldplay__control--container-float',
  bigPlayButton: 'goldplay__screen--bigplay',
  poster: 'goldplay__screen--poster',
  nearside: 'goldplay__control--nearside',
  sidebar: 'goldplay__control--sidebar',
  buttonBlock: 'goldplay__control--button-block',
  playButton: 'goldplay__control--play',
  pauseButton: 'goldplay__control--pause',
  replayButton: 'goldplay__control--replay',
  speedBar: 'goldplay__speed-bar',
  speedBarBox: 'goldplay__speed-bar--box',
  rateBar: 'goldplay__rate-bar',
  rateBarBox: 'goldplay__rate-bar--box',
  fullPage: 'goldplay__control--fullpage',
  fullScreen: 'goldplay__control--fullscreen',
  waitingBar: 'goldplay__waiting-bar',
  progressBar: 'goldplay__progress-bar',
  progressBarHover: 'goldplay__progress-bar-hover',
  progressBarPlay: 'goldplay__progressbar--play',
  progressBarPlayHover: 'goldplay__progressbar--play-hover',
  progressBarLoad: 'goldplay__progressbar--load',
  progressBarLoadHover: 'goldplay__progressbar--load-hover',
  progressBarDot: 'goldplay__progressbar--dot',
  progressBarDotHover: 'goldplay__progressbar--dot-hover',
  volumeBar: 'goldplay__volume-bar',
  volumeBarAudio: 'goldplay__volume-bar--audio',
  volumeBarAudioOn: 'goldplay__volume-bar--audio-on',
  volumeBarAudioOff: 'goldplay__volume-bar--audio-off',
  volumeBarHandle: 'goldplay__volume-bar--handle',
  volumeBarRod: 'goldplay__volume-bar--rod',
  volumeBarRodHover: 'goldplay__volume-bar--rod-hover',
  volumeBarSize: 'goldplay__volume-bar--size',
  volumeBarColumn: 'goldplay__volume-bar--column',
  alertBox: 'goldplay__alter-box',
  alertClose: 'goldplay__alter--close'
};

// CONCATENATED MODULE: ../src/utils/PlayerUtil.js








function PlayerUtil_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (PlayerUtil_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function PlayerUtil_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file PlayerUtil.js
 * @desc
 * common utils function from Player
 * @author Jarry
 */


var PlayerUtil_cssName = CSSConfig;

var PlayerUtil_PlayerUtil = /*#__PURE__*/function () {
  function PlayerUtil() {
    classCallCheck_default()(this, PlayerUtil);
  }

  createClass_default()(PlayerUtil, null, [{
    key: "createContainer",
    value: function createContainer(player) {
      var ContainerElement = /*#__PURE__*/function (_HTMLDivElement) {
        inherits_default()(ContainerElement, _HTMLDivElement);

        var _super = PlayerUtil_createSuper(ContainerElement);

        function ContainerElement() {
          classCallCheck_default()(this, ContainerElement);

          return _super.apply(this, arguments);
        }

        return ContainerElement;
      }( /*#__PURE__*/wrapNativeSuper_default()(HTMLDivElement));

      var tagName = 'gp-container';

      if (!customElements.get(tagName)) {
        customElements.define(tagName, ContainerElement, {
          extends: 'div'
        });
      }

      var $ele = Element_Element.createEl(tagName, 'div');
      $ele.className = PlayerUtil_cssName.playerContainer;
      $ele.style.width = (player.options.width ? player.options.width : player.el.offsetWidth) + 'px';
      $ele.style.height = (player.options.height ? player.options.height : player.el.offsetHeight) + 'px';
      return $ele;
    }
  }, {
    key: "createScreenContainer",
    value: function createScreenContainer(player) {
      var $container = player.$container;

      var ScreenElement = /*#__PURE__*/function (_HTMLDivElement2) {
        inherits_default()(ScreenElement, _HTMLDivElement2);

        var _super2 = PlayerUtil_createSuper(ScreenElement);

        function ScreenElement() {
          classCallCheck_default()(this, ScreenElement);

          return _super2.apply(this, arguments);
        }

        return ScreenElement;
      }( /*#__PURE__*/wrapNativeSuper_default()(HTMLDivElement));

      var tagName = 'gp-screen';

      if (!customElements.get(tagName)) {
        customElements.define(tagName, ScreenElement, {
          extends: 'div'
        });
      }

      var $ele = Element_Element.createEl(tagName, 'div');
      $ele.classList.add(PlayerUtil_cssName.screenContainer);
      var screenHeight;

      if (player.controlBarAutoHide) {
        screenHeight = $container.offsetHeight;
      } else {
        screenHeight = $container.offsetHeight - player.controlBarHeight;
      }

      $ele.style.height = screenHeight + 'px';
      return $ele;
    }
  }, {
    key: "createAudioContainer",
    value: function createAudioContainer() {
      var $ele = Element_Element.createEl('gp-audio');
      $ele.classList.add(PlayerUtil_cssName.audioContainer);
      $ele.style.display = 'none';
      return $ele;
    }
  }, {
    key: "createAudio",
    value: function createAudio() {
      var $ele = Element_Element.createEl('audio');
      $ele.classList.add(PlayerUtil_cssName.audioPlayer);
      $ele.controls = true;
      return $ele;
    }
  }, {
    key: "clearCavans",
    value: function clearCavans($canvas) {
      var context = $canvas.getContext('webgl');
      context.clear(context.COLOR_BUFFER_BIT);
    }
  }]);

  return PlayerUtil;
}();

defineProperty_default()(PlayerUtil_PlayerUtil, "createCanvas", function (player) {
  var $ele = Element_Element.createEl('canvas');
  $ele.style.display = 'none';
  $ele.classList.add(PlayerUtil_cssName.screenCanvas);
  $ele.width = player.options.screenWidth || player.screenWidth;
  $ele.height = player.options.screenHeight || player.screenHeight;
  return $ele;
});


// CONCATENATED MODULE: ../src/toolkit/Template.js




/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file Template.js
 * @desc
 * Simple template engine based on string substitution processing
 * Support `slot` and `function` from extract pip separator
 * @author Jarry
 */

var Template_logger = Logger["a" /* default */].get('Template.js');
var Template_Template = /*#__PURE__*/function () {
  function Template() {
    classCallCheck_default()(this, Template);
  }

  createClass_default()(Template, null, [{
    key: "mergeVar",
    value: function mergeVar(tpl) {
      var data = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

      if (typeof tpl !== 'string' || tpl === '') {
        return tpl;
      }

      try {
        var str = '';
        var reg = new RegExp('\\${\'?"?\\s*' + '([.:a-z0-9_s]+?)' + '\\s*\'?"?}', 'ig');
        str = tpl.replace(reg, function (tpl, name) {
          name = name.trim();
          var value = data[name];
          value = value === null ? '' : value;
          value = value === undefined ? '' : value;
          value = !value ? '' : value;
          return value;
        });
        return str;
      } catch (e) {
        Template_logger.error('mergeVar', 'replace variable', 'error:', e);
        return tpl;
      }
    }
  }, {
    key: "makeValue",
    value: function makeValue(key, value, keyType) {
      if (typeof value !== 'string' && typeof value !== 'function') {
        return value;
      } // the value using Template.create`` declaration will returns a function


      if (typeof value === 'function') {
        value = value.call(this, this.data);
      } // Normal variable will returns text


      if (!keyType) {
        return Template.escapeHTML.call(this, value);
      }

      var _getSlot = function _getSlot(componentName) {
        var replacelotFlag = '';

        if (componentName) {
          replacelotFlag = " ".concat(Template.slotReplaceName, "=\"true\"");
        }

        return "<gp-slot style=\"display:none\"".concat(replacelotFlag, "></gp-slot>");
      };

      var componetName; // markup the slot flag for slotType(html|component)

      if (Template.isSoltType(keyType)) {
        if (typeof this.getComponent !== 'function') {
          Template_logger.error('makeValue', 'the object is not support slot mode.', this.getComponent, value);
          return value;
        }

        switch (keyType) {
          case Template.slotTypeMap.component:
            {
              componetName = value;
              var component = this.getComponent(componetName);

              if (typeof_default()(component) === 'object' && component.element) {
                component.element.setAttribute(Template.slotReplaceName, 'true');
                value = component.element.outerHTML;
              } else {
                value = _getSlot(componetName);
              }

              break;
            }

          case Template.slotTypeMap.html:
            // the value is declared by String directly
            value = Template.mergeVar.call(this, value, this.data);
            break;

          default:
            break;
        } // append slot flag to template


        var slotComNameStr = '';

        if (componetName !== undefined) {
          slotComNameStr = " ".concat(Template.slotComName, "=\"").concat(componetName, "\" ");
        }

        var replaced = '$1 ' + Template.slotTypeName + '="' + keyType + '" ' + Template.slotKeyName + '="' + key + '"' + slotComNameStr + '$2';

        if (typeof value === 'string') {
          value = value === '' ? _getSlot() : value;
          value = value.replace(/^\s*(<\s?[\w-]*)(.*[\r|\n|>])/, replaced);
        }

        return value;
      } else if (typeof keyType === 'string') {
        // extract method and convert the value
        var method = TemplateUtil[keyType];

        if (typeof method === 'function') {
          value = method.call(this, value);
        }

        return value;
      }

      return Template.escapeHTML.call(this, value);
    }
  }, {
    key: "escapeHTML",
    value: function escapeHTML(str) {
      if (typeof str !== 'string') {
        return str;
      }

      return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    }
  }, {
    key: "generate",
    value: function generate(strings, keys, values) {
      var _this = this;

      var dict = values[values.length - 1] || {};
      var result = [strings[0]];
      keys.forEach(function (key, i) {
        if (!key) {
          return;
        } // extract the keyType by pip separator


        var keyName = key.split(Template.pipSeparator);
        var value, keyType;

        if (keyName.length > 1) {
          key = keyName[0];
          keyType = keyName[1];
        }

        value = Number.isInteger(key) ? values[key] : dict[key];
        var makeValue = Template.makeValue.bind(_this);
        value = makeValue(key, value, keyType);

        if (value !== undefined) {
          result.push(value);
        }

        if (strings[i + 1] !== undefined) {
          result.push(strings[i + 1]);
        }
      });
      return result.join('');
    }
    /**
     * @usage
     * const obj = { data: Object, getComponent: Function }
     * obj.createTemplate = Template.create.bind(obj)
     * 1. pass template string, support html|component slot
     * obj.template = obj.createTemplate`<div>this is ${'key'}, ${icon|html'} ${'speedBarName|component'} </div>`
     * const result = obj.template({ key: '<b>keyValue</b>', icon: '<img src="xxx">', speedBarName: 'speed' })
     * output: <div>this is &lt;b&gt;keyValue&lt;/b&gt; <img src="xxx"> speedComponetContent </div>
     * 
     * the value have three types: 
     * - string, default value no pipe charater
     * - slot type from pipe character, includes html or component(the value must be component name)
     * - util function from pipe character, use function to process data value
     * 
     * 2. pass string, not support html|component slot
     * obj.template = obj.createTemplate('<div>this is ${'key'}</div>')
     * const result = obj.template({ key: 'keyValue' })
     * output: <div>this is keyValue</div>
     * 
     * 3. pass function, support html|component slot
     * obj.template = obj.createTemplate(
     *  (data, create, obj) => create`<div>this is ${data.key}, ${'key'}, ${obj.data.key}</div>`
     * )
     * const result = obj.template({ key: 'keyValue' })
     * output: <div>this is keyValue, keyValue, keyValue</div>
     * @param {Array|String|Function} tplObj
     * @param  {...any} keys
     * @returns Function
     */

  }, {
    key: "create",
    value: function create(tplObj) {
      for (var _len = arguments.length, keys = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
        keys[_key - 1] = arguments[_key];
      }

      var tplType;

      if (Array.isArray(tplObj)) {
        tplType = 'array';
      } else if (typeof tplObj === 'function') {
        tplType = 'function';
      } else {
        tplType = 'string';
      }

      var self = this;

      if (typeof_default()(self) !== 'object' && typeof self !== 'function') {
        Template_logger.error('create', 'this is not an object.', self);
        return;
      }

      if (tplObj === undefined || tplObj === '') {
        Template_logger.error('create', 'have not give tplObj parameter.', tplObj);
        return;
      }

      if (self.data === undefined || self.data === null) {
        Template_logger.info('create', 'this object.data is undefined or null', self);
        self.data = {};
      }

      switch (tplType) {
        case 'array':
          return function () {
            for (var _len2 = arguments.length, values = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
              values[_key2] = arguments[_key2];
            }

            var dict = values[values.length - 1] || {};

            if (typeof_default()(self) === 'object') {
              self.__template__ = {
                tplObj: tplObj,
                keys: keys,
                dict: dict
              };
            }

            var generate = Template.generate.bind(self);
            return generate(tplObj, keys, values);
          };

        case 'function':
          {
            var create = Template.create.bind(self);
            return tplObj.call(self, self.data, create, self);
          }

        default:
          return function (data) {
            data = data !== undefined ? data : self.data;
            return Template.mergeVar(tplObj, data);
          };
      }
    }
  }, {
    key: "isSoltType",
    value: function isSoltType(type) {
      type = String(type).toLowerCase();
      return Template.slotTypeMap[type];
    }
  }]);

  return Template;
}();
Template_Template.pipSeparator = '|';
Template_Template.slotTypeName = 'gp-slot-type';
Template_Template.slotKeyName = 'gp-slot-key';
Template_Template.slotComName = 'gp-slot-com';
Template_Template.slotReplaceName = 'gp-slot-replace';
Template_Template.slotTypeMap = {
  html: 'html',
  component: 'component'
};
var TemplateUtil = {
  trim: function trim(str) {
    return str.trim();
  },
  upperCase: function upperCase(str) {
    return str.toUpperCase();
  },
  lowerCase: function lowerCase(str) {
    return str.toLowerCase();
  }
};
/* harmony default export */ var toolkit_Template = (Template_Template);
// EXTERNAL MODULE: ../node_modules/@babel/runtime/regenerator/index.js
var regenerator = __webpack_require__(18);
var regenerator_default = /*#__PURE__*/__webpack_require__.n(regenerator);

// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/asyncToGenerator.js
var asyncToGenerator = __webpack_require__(28);
var asyncToGenerator_default = /*#__PURE__*/__webpack_require__.n(asyncToGenerator);

// CONCATENATED MODULE: ../src/toolkit/Observer.js







/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file Observer.js
 * @desc
 * Watching and listening data changing, trigger render event immediately
 * @author Jarry
 */

var Observer_logger = Logger["a" /* default */].get('Observer.js');
var Observer_Observer = /*#__PURE__*/function () {
  function Observer(object) {
    classCallCheck_default()(this, Observer);

    defineProperty_default()(this, "object", null);

    this.setObject(object);
  }

  createClass_default()(Observer, [{
    key: "setObject",
    value: function setObject(object) {
      this.object = object;
    }
  }, {
    key: "watch",
    value: function () {
      var _watch = asyncToGenerator_default()( /*#__PURE__*/regenerator_default.a.mark(function _callee(obj, prop, value) {
        var object, result;
        return regenerator_default.a.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                object = this.object;

                if (!(typeof object.watch !== 'function')) {
                  _context.next = 3;
                  break;
                }

                return _context.abrupt("return");

              case 3:
                _context.next = 5;
                return object.watch(obj, prop, value);

              case 5:
                result = _context.sent;

                if (result !== false && typeof object.render === 'function') {
                  object.render(obj, prop, value);
                }

                if (typeof object.afterWatch === 'function') {
                  object.afterWatch(obj, prop, value);
                }

              case 8:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, this);
      }));

      function watch(_x, _x2, _x3) {
        return _watch.apply(this, arguments);
      }

      return watch;
    }()
    /**
     * create a watcher by proxy for object
     * @param {Object} [target] listen data object
     * @param {Object} [{ set, get }] 
     */

  }, {
    key: "create",
    value: function create(target) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var self = this;
      var _set = options.set;
      var _get = options.get;
      target = target || self.data;
      var object = self.object;
      var handle = {
        set: function set(obj, prop, value) {
          if (typeof _set === 'function') {
            return _set.call(self, obj, prop, value);
          }

          if (obj[prop] !== value) {
            obj[prop] = value;

            if (object.__template__ && Object.prototype.hasOwnProperty.call(object.__template__.dict, prop)) {
              self.watch(obj, prop, value);
            }
          } // return Reflect.set(obj, prop, value)


          return true;
        },
        get: function get(obj, prop) {
          if (typeof _get === 'function') {
            return _get.call(self, obj, prop);
          }

          if (typeof_default()(obj[prop]) === 'object' && obj[prop] !== null) {
            return new Proxy(obj[prop], handle);
          } else {
            return Reflect.get(obj, prop);
          } // return obj[prop]

        }
      };
      return new Proxy(target, handle);
    }
  }]);

  return Observer;
}();
/**
 * @usage
 * observer(this).create(data)
 */

var Observer_observer = function observer(object) {
  if (typeof_default()(object) !== 'object') {
    Observer_logger.error('observer', 'this is not an object.');
  }

  return new Observer_Observer(object);
};

/* harmony default export */ var toolkit_Observer = (Observer_observer);
// CONCATENATED MODULE: ../src/base/BaseComponent.js








function BaseComponent_createForOfIteratorHelper(o) { if (typeof Symbol === "undefined" || o[Symbol.iterator] == null) { if (Array.isArray(o) || (o = BaseComponent_unsupportedIterableToArray(o))) { var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var it, normalCompletion = true, didErr = false, err; return { s: function s() { it = o[Symbol.iterator](); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }

function BaseComponent_unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return BaseComponent_arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(n); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return BaseComponent_arrayLikeToArray(o, minLen); }

function BaseComponent_arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function BaseComponent_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (BaseComponent_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function BaseComponent_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: the base component for control bar or video pannel
 * @author: Jarry
 * @file: BaseComponent.js
 */





function getAllChildren(node) {
  if (!node) {
    return;
  }

  var result = [],
      stack = [];
  stack.push(node);

  while (stack.length) {
    var _node = stack.shift();

    var slotType = _node.getAttribute(toolkit_Template.slotTypeName); // if the template is slot will be ignored


    if (toolkit_Template.isSoltType(slotType)) {
      continue;
    }

    result.push(_node);
    var children = _node.children;

    for (var i = 0, l = children.length; i < l; i++) {
      stack.push(children[i]);
    }
  }

  return result;
}

var BaseComponent_isHTMLSlot = function isHTMLSlot(node) {
  return node.getAttribute && node.getAttribute(toolkit_Template.slotTypeName) === toolkit_Template.slotTypeMap.html;
};

var BaseComponent_isComponentSlot = function isComponentSlot(node) {
  return node.getAttribute && node.getAttribute(toolkit_Template.slotTypeName) === toolkit_Template.slotTypeMap.component;
};

var needReplaceHTMLSlot = function needReplaceHTMLSlot(oldNode, newNode) {
  if (BaseComponent_isHTMLSlot(oldNode) && BaseComponent_isHTMLSlot(newNode)) {
    return true;
  }

  return false;
};

var BaseComponent_needReplaceComponentSlot = function needReplaceComponentSlot(oldNode, newNode) {
  if (BaseComponent_isComponentSlot(oldNode)) {
    if (oldNode.getAttribute(toolkit_Template.slotComName) !== newNode.getAttribute(toolkit_Template.slotComName)) {
      return true;
    }
  }

  return false;
};

var BaseComponent_updateNode = function updateNode(oldChild, newChild, oldParentNode) {
  if (!oldChild && !newChild) {
    return;
  }

  if (!oldChild && newChild) {
    oldParentNode.appendChild(newChild);
  } else if (!newChild && oldChild) {
    oldParentNode.removeChild(oldChild);
  } else if (oldChild.tagName !== newChild.tagName || needReplaceHTMLSlot(oldChild, newChild) || BaseComponent_needReplaceComponentSlot(oldChild, newChild)) {
    // replace should be cloneNode for keeping the childNodes.length
    oldChild.replaceWith(newChild.cloneNode(true));
  } else if (oldChild.nodeType === Node.TEXT_NODE && oldChild.nodeValue !== newChild.nodeValue) {
    oldChild.nodeValue = newChild.nodeValue;
  } else if (oldChild.setAttribute) {
    Element_Element.setAttributes(oldChild, newChild);
  }
};

var BaseComponent_BaseComponent = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(BaseComponent, _BaseClass);

  var _super = BaseComponent_createSuper(BaseComponent);

  function BaseComponent() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, BaseComponent);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "createTemplate", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", "");

    defineProperty_default()(assertThisInitialized_default()(_this), "element", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "eventsList", {});

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {});

    defineProperty_default()(assertThisInitialized_default()(_this), "id", '');

    _this.id = options.id || _this.constructor.name;
    _this.options = options;
    _this.createTemplate = toolkit_Template.create.bind(assertThisInitialized_default()(_this));
    return _this;
  }

  createClass_default()(BaseComponent, [{
    key: "getTemplate",
    value: function getTemplate() {
      return this.template;
    }
  }, {
    key: "setTemplate",
    value: function setTemplate(tpl) {
      this.template = tpl;
    }
  }, {
    key: "init",
    value: function init() {
      this.data = toolkit_Observer(this).create(this.data);
      this.render();

      if (typeof this.afterInit === 'function') {
        this.afterInit();
      }
    }
  }, {
    key: "afterInit",
    value: function afterInit() {}
  }, {
    key: "initProps",
    value: function initProps() {}
  }, {
    key: "bindEvent",
    value: function bindEvent() {}
  }, {
    key: "watch",
    value: function watch() {}
  }, {
    key: "render",
    value: function render() {
      var html = '';

      if (typeof this.template === 'function') {
        html = this.template(this.data);
      } else {
        html = this.template;
      }

      var div = Element_Element.createEl('div');

      if (typeof html !== 'string') {
        this.logger.error('render:', 'this template is not html string', 'html:', html);
        return;
      }

      div.innerHTML = html;
      var node = div.firstElementChild; // replace the blank slot components of template

      var slotList = node.querySelectorAll('[' + toolkit_Template.slotReplaceName + ']');

      var _iterator = BaseComponent_createForOfIteratorHelper(slotList),
          _step;

      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var slot = _step.value;

          if (slot.getAttribute(toolkit_Template.slotReplaceName) === 'true') {
            var componentName = slot.getAttribute(toolkit_Template.slotComName);
            var component = this.getComponent(componentName);

            if (!component) {
              continue;
            }

            var ele = component.element;

            if (Element_Element.isElement(this.element)) {
              // replacing slot again should clone
              slot.replaceWith(ele.cloneNode(true));
            } else {
              slot.replaceWith(ele);
            }

            component.element.removeAttribute(toolkit_Template.slotReplaceName);
          }
        } // assign or replace the template element

      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }

      if (Element_Element.isElement(this.element)) {
        this.replaceNode(this.element, node);
      } else {
        this.element = node;
      }
    }
    /**
     * replace some node after comparison
     * @param {Element} oldNode orgin DOM
     * @param {Element} newNode replace DOM
     */

  }, {
    key: "replaceNode",
    value: function replaceNode(oldNode, newNode) {
      if (!oldNode || !newNode) {
        return;
      }

      var oldNodeArr = getAllChildren(oldNode);
      var newNodeArr = getAllChildren(newNode);
      var oldNodeLen = oldNodeArr.length;
      var newNodeLen = newNodeArr.length;
      var nodeArrLen = Math.max(oldNodeLen, newNodeLen);

      if (nodeArrLen <= 0 || oldNode.tagName !== newNode.tagName) {
        oldNode.replaceWith(newNode);
        this.element = newNode;
        return;
      } // console.error('oldNodeArr:newNodeArr', oldNodeLen, newNodeLen, oldNodeArr, newNodeArr)


      while (nodeArrLen--) {
        var currentNode = oldNodeArr[nodeArrLen];
        var replaceNode = newNodeArr[nodeArrLen]; // console.error('currentNode:replaceNode', nodeArrLen, currentNode, replaceNode, oldNodeArr, newNodeArr)

        if (!currentNode) {
          oldNode.appendChild(replaceNode);
          continue;
        }

        if (!replaceNode) {
          currentNode.parentNode.removeChild(currentNode);
          continue;
        }

        if (currentNode.tagName === replaceNode.tagName) {
          Element_Element.syncAttributes(currentNode, replaceNode);
        }

        if (!currentNode.isEqualNode(replaceNode)) {
          // console.error('currentNode and replaceNode innerHTML:', currentNode, replaceNode, currentNode.innerHTML, replaceNode.innerHTML)
          var childNodesLength = Math.max(currentNode.childNodes.length, replaceNode.childNodes.length);

          if (childNodesLength <= 0) {
            BaseComponent_updateNode(currentNode, replaceNode, currentNode.parentNode);
          } else {
            for (var i = 0, l = childNodesLength; i < l; i++) {
              var oldChild = currentNode.childNodes[i];
              var newChild = replaceNode.childNodes[i];

              if (!oldChild && !newChild) {
                continue;
              }

              BaseComponent_updateNode(oldChild, newChild, currentNode);
            }
          }
        }
      }
    }
  }, {
    key: "show",
    value: function show() {
      this.data.display = 'show';

      if (this.element) {
        this.element.style.display = 'inline-block';
      }
    }
  }, {
    key: "hide",
    value: function hide() {
      this.data.display = 'hide';

      if (this.element) {
        this.element.style.display = 'none';
      }
    }
  }, {
    key: "resetPosition",
    value: function resetPosition() {
      var $box = this.element.parentNode;
      var containerWidth = $box.offsetWidth;
      var containerHeight = $box.offsetHeight;
      this.element.style.marginTop = (containerHeight - this.element.offsetHeight) / 2 + 'px';
      this.element.style.marginLeft = (containerWidth - this.element.offsetWidth) / 2 + 'px';
    }
  }, {
    key: "replace",
    value: function replace(node) {
      this.element.replaceWith(node);
      this.element = node;
    }
  }, {
    key: "update",
    value: function update(content) {
      this.element.innerHTML = content;
    }
  }, {
    key: "addEventListener",
    value: function addEventListener(ele, type, callback) {
      var useCapture = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
      ele.addEventListener(type, callback, useCapture);
      return {
        destroy: function destroy() {
          ele.removeEventListener(type, callback);
        }
      };
    }
  }, {
    key: "removeEventListenerAll",
    value: function removeEventListenerAll() {
      var _this2 = this;

      Object.keys(this.eventsList).forEach(function (item) {
        _this2.eventsList[item].destroy();
      });
    }
  }, {
    key: "getComponent",
    value: function getComponent(name) {
      if (name === undefined) {
        return;
      }

      if (this.options.componentsController) {
        return this.options.componentsController.getComponent(name);
      }
    }
  }, {
    key: "getHTMLString",
    value: function getHTMLString() {
      return this.element.outerHTML;
    }
  }, {
    key: "destroy",
    value: function destroy() {
      if (this.element.parentNode) {
        this.element.parentNode.removeChild(this.element);
      }

      this.events.emit('Component_' + this.id + '.destroy', this);
      this.removeEventListenerAll();
    }
  }]);

  return BaseComponent;
}(base_BaseClass);

/* harmony default export */ var base_BaseComponent = (BaseComponent_BaseComponent);
// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/taggedTemplateLiteral.js
var taggedTemplateLiteral = __webpack_require__(8);
var taggedTemplateLiteral_default = /*#__PURE__*/__webpack_require__.n(taggedTemplateLiteral);

// CONCATENATED MODULE: ../src/utils/Format.js
/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file Format.js
 * @desc
 * common format utils
 * @author Jarry
 */
var timeFormat = {
  formatHHMMSS: function formatHHMMSS(second) {
    var secondNum = parseInt(second, 10);
    var hours = Math.floor(secondNum / 3600);
    var minutes = Math.floor((secondNum - hours * 3600) / 60);
    var seconds = secondNum - hours * 3600 - minutes * 60;

    if (hours < 10) {
      hours = '0' + hours;
    }

    if (minutes < 10) {
      minutes = '0' + minutes;
    }

    if (seconds < 10) {
      seconds = '0' + seconds;
    }

    var hoursStr = '';

    if (hours !== '00') {
      hoursStr = hours + ':';
    }

    return hoursStr + minutes + ':' + seconds;
  }
};
var sizeFormat = {
  formatBytes: function formatBytes(bytes, decimals) {
    if (bytes == 0) return '0 Bytes';
    var k = 1024;
    var dm = decimals <= 0 ? 0 : decimals || 2;
    var sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
    var i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }
};
/* harmony default export */ var Format = ({
  timeFormat: timeFormat,
  sizeFormat: sizeFormat
});
// CONCATENATED MODULE: ../src/components/screen/Poster.js









function _templateObject() {
  var data = taggedTemplateLiteral_default()(["\n  <gp-poster class=\"goldplay__screen--poster\">\n  <img src=\"", "\" width=\"", "\" data-display=\"", "\" heigth=\"", "\" class=\"goldplay__screen--poster-image\">\n  <gp-speed class=\"goldplay__screen--poster-speed\">", "</gp-speed>\n  </gp-poster>\n  "]);

  _templateObject = function _templateObject() {
    return data;
  };

  return data;
}

function Poster_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (Poster_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function Poster_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: loading poster image
 * @author: Jarry
 * @file: Poster.js
 */



var GOLDPLAY_LEGO_BASE64 = "data:img/jpg;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAAA+CAYAAABuk1SaAAAZ2ElEQVR4nO2de1wV1fbA157ZcyTe\n6sjj8FJeoqghiJAovsAHkJSUmpZl3bTHTe/NzO71k131Z97y9tJft9SrojdNLTQUH6iR4EcTUTRN\nBERCRAQcURCUnNfvDzl2OMzrPDDsd75/wZ6ZvdfMnLX3XmuvtQfAjh07duzYsWPHjh07duzYsdMp\nQFKFoig+aDnsAEC0F9UzxgNiORG4L8+y31pSh7czxiQBmBeAu9rEcbaW8f8DCP2mFvh3lOOhIc6H\nCh2tFxOeDeKn+TuDv8N/RD9b1e3tjPHUEJg6py8/pyAV/AEAlpwil2i9PlZPBQ/xEIdEdBcfjewu\nRJ5NAy/aAcKYFiguTCMqL96C8tIGoqSsEZUV3YSi/KtsuaWyxvtSfRP1YsLzIfzzrjpwdV8vhlha\n18NCh40g0V5UzxA3CO3pLPbEBOD6X1H91dtQff4mFBcxbJ3VDTwAwmnKY3EUvyStpzgRAGgAgMom\nKPTfJEbZov4RflS/7xK4He46CDaUMS1QTG8Q+6hdOyaAilzwKL9guLcYb5BNA0xxAxR/V0FmbrqI\nvjp7ja3RclGkJ+W/bBC/bKyvOMbQViGD9kdmCGM1tvtQYTyC2ExBBvSg9MO8YegT/vyTiT5iQmux\n1Itjau9A3Yoi8rOMX9D24ussY3ZjD4AxAVTk/nFcNpjcw4KT5KylJ7jV1tY/zJcKO5zMHTatP72U\n+NcLP/DzlK5dMZRcODtceMP0WjNh1pQQ/1l6Ci2taOCa5E6aGKyL3z6azTBta/YxPG3FT+xmK9rv\ntBgrCGFtZalB1JCs8cT6MxO5nz5/jNua6CNOgXsPU+7l0Z6PQN+lUfyq4qe48wuj8WvWymBrIjwo\nXynlAAC42IgsnqIY8HPFDlLKAQDwqwB3la7NeZzYagPlAACgX+4tvFMxhf8lpRcVK3VCrJ4KllIO\nAIDyRrD6OTwMWKwgw3ypsIKJxN7MBC4zxV98ASx7YfTiSH7RkSeITEvl6Ai2jOK+Bpn7qWiCCmvr\nfyYYTZWrn0Dy7yRrPLF+lF4cJXethdBZY7hdU3tTY0wPZCZwmXJtVTZBpQ1l6LRYpCBLBuPZh5O5\nw9E9xHFgg54szlMcciCF+NrKemxChAflG+YGYXLHq5vFamvbyKuBvCWnyDktPFRpveaV/tRTKf5i\nCthWOQzQm0dwm2K8qUBDQZwPFer5CHjInM/U3BY02S8PO2YrSHYysendgfy70P5FMeW34Pj8AvzS\n+Gwc3X879g7ZhruGZ2DP+N04fHouTs6qROkAIGVz0Ik+YsKbEXi6BfdgU07XsVUTDuDUyiYolDou\niCBY28axarbs3ePcihF78EiQfh5tCOpKuX45hPsCOkY5DNDfjOK+Mfxz5ApbmvY9TmNaoFjq5Lpm\n3urn8DBglpv39NPowFhfiIC2L4phWoCZeYSatb3sbt4H0pfWAUARAOyRM34BgP44hv/IzxVvu9zI\ntZgjl63ZWc4eDelKjb4wibsARnJyAtSwvLKNYA7Hqtmy0imoNNRN+Yf/9gBhPnSscgAAgL8z+E8J\npRK2lLIHAQAyyti8CA8q8fST3Cnj9mvvQJ1nRwvTSdA8gmQnE5siurVXjk0Xic30BrHP9rK7eVrq\n2X+JLYzZiWNAZiQZ7IEGa5WpI7lwg72ZXkqkG5edqUdnaps5m/act3m4rXZO9hUyO6cabQMNo42V\n0DNC+BnGBafr2KrMS2incdm5G+jnDpaj06BJQRYMwjONfeCtMGtLiHXTDvJzzG00/ypbbvrjM+BK\ngau59XUUZ2+is8b/19wBm8+7HUlwVDtne9ndvFG7hMlp3+M00KYkzOl6OLi2hPhwz2W0UeM1AAAw\n1lccE9SVavMOTtcTp4z/r2uBh2IdyxaoTrEiPSn/wif4pWAyxBc3QPFLh/j5ljb8+Xni8xdChRdM\n6mWOX4PjltZpa1gBtQnVaObUe/uOJKOMzetLU+FFadw5kJ9yMc/m4ue+Kmb3RbQWeDiRRKwnEftp\nLPdJoAsEKlwLAEAHOENPADhjKLhr4nq+xSLZdZM/GqojyBdDeCnjkJmSg5+xpuGCGrbilaP4Vfit\nd2OezcXPnetEq+wYiW06EB0But9LFgNFDFsXuws/BjKjwsoiYuVXxew+47K6Zl7YWc4eDdwsxmRX\nof1qbXg5gpfx/yRq25F2IX//5/CgUFSQMQFUZIyH2M4mSC8l0k/XsZpdlHJ8eZb9dsB2/GjqQRwX\n+g3ubfpiOxu0g+0NZQHM94odq2bL5KaoOyqI75Sufe4Qeg5UplxOWHna100ndlOT8Y+CooLM7cfP\nBYnR44ti4gtbCXDmGludeZE9WlrP1tuqzo7iERIcfm8ZDKSXERukymtV7KS6Zl5YdIpcpHROIwuN\nSse7dKLn0NHI2iB9acqjKE1st7pafgvKrYkIfZjRkaLVU4sYbyowugcM9nUUfXu6CAFTAuUXJZW4\n2CCWSZXzGtZpjtWhYwqHmfM3pNc+DHSGqaatmB5GJbnqwDXvKuSduca2WwSWVZBRepAMaUi/QG5Y\nbGMhO4LQblS3QFcIDHKFwBu/ws2SBiiubhKrrcmRcFSZeigxOZQa9W4E927+BOgHNljT+JUX7zax\nUOFMQU/jcqVQFQNNHMga2Udq0VGpH4oxLhQ4axa0FT9X7ODliLwCXSGwhwN4dCFFHSsgrv5XqP/l\nFpRfuiVWVj3A9S+9C9btGcfv3jj8/tIFkxpEpWZeZI8anyerIIl6PlGq/Pg11Gm8TKZ4OmEitRd6\n4qUQ/qXSp8XBYPJD5ASoWT4Ef7KtHG0rqGErzK3fCZv/w/B0wsTqYcKarSPFCabyWENdMy9UTkP1\npgqiBb0j6GUOMR+cIT/YKXPQgDkjaUovKvbZYH7a5WfuB7HKwawYSq5ceY5YceEGe1Nr/ZaSEoBS\nIrpBglERvXUkt9XDiQwAI7tQsrfRu2BdaoA4QerY5U4apDYxWBd/7in+3Oo4LiPGQ0wCiZeBCfCa\n15//oCCVK/jXEPyOuW2Y673xdcUOBU/wBakB4osS8jCbLhIrzInHshXJfkKyVHlONcrZWd62B5VC\n60i6JZFYmTWG2zUlUPwzqHcO9OxwYdGFSdwF45iwjkK8NxVt46xwIMG3bzeir3GZpIL4OCE9SNxQ\n9W04U98idjpj+u9ReOb20WwG7dBmPs/k16E9G8uIjzMvoXXVt+EM/PZA6Lf683N/noR+8HXFmg1O\nZwzOnk5Yc/RB1lh+l78zRJoUM5+fJxbrN5M+0w7yc4puoCKt9dmCAT0o/fRgQSrmjfnTYeJlLXVo\nGUmzxhPrpwSqjhpS0EdSuCMeTqTqc/Z0wsTMftTE7GRiU+10dO700+jAlFAqQe06AIA159jvFhaS\n70FbJWHumKx1SU6xertLG44XGlBZZ8tznjsQT/9ocJuFTObNfHJu5iX03cUbbGOM0bmj/KgBc8L5\nOa2jI92vK4w4+jh/BAA0ZQhiArxa5/iqhvDyIfjtef0hwqSYmfwDnry1lM15vbXAmRLNnrZZw3eJ\n3A6QGM3id+Ph5TdZRe+VAbWRdEIgNWRnouWRx5gAr0lBxCQA2CJ3TqA7di2ZxJ80zsb0fAT6bhnJ\nRczoQ81Yf57NUmtncQH379rp6HXPR+5ni1bmX2XLVXPSe7uKoTKC2yyHfUAPSh/rCbE6AnQ6QtRh\nAmEAAF4UOVEE4ETE3RXgLi8AhxAQzlh0PnAF7TdOE43zoUKPpPAfgZFyROzAA0/XsVUfS7SZc5k9\nAwAvvR1JvfhhNPcBAND+zuC/ZgS57OVD/N+0yI00GMGt0QfzwCRKIO17nJZRxmqKWesIDqQQXyf6\ngOn0hUnZjx/Pq2I1j2QOKm7eVH8hFay0t1ptYFkF+Xa08I2xchhBr4/n1gNADy3trC8l17/zKL8c\nAOBoHTrqb3Jc8gevdxR9pMrDu4p99S5YV32Lszqi9Xgql+9Agq8512RUoNUAMMvw/9ph3FowUo4R\ne/BILQuYHxay69aOIHu/1Ft4G+5l1v1pmC+14XAVq+jeBNDmJXpvIP8emPxA0kuJ9N9LOcJpyiMj\ngctI9IEwE7mYcdl4/L4K9oQ59akpiLej6KV0vIW/X48sSouyiQG6iAPjRNOpaxtSg6ghph4pKX6+\n+VvgZQFDFEwxOS75sq+1oGtS5e46CPZ4BMkl0ZhF9W0wO/HoSjO6Yvg7pRcVa5zYlHkJ7Tx0mdUc\nZfpeITKef9J/G6BxBFE5Hk5THhIODubTc8RnWmWzBtN8ldmPUlPPpXHnwtxgKBgpRwsPVVGZOMpc\n5TCgZCPk1pC5EsXMolPkG1GZOCD0G9Ip9BvSKexb3GNcNo6WCqjESH62Ek0L7TyUJtCDuouD1O4B\nAODmr2DwmDFSHlrJmyxvks+7jqTbGZ0WkXoAp4J54dvMpz+jTw3/vNybfxmMHtKGMiy5sixHVSPX\nsqUc3R/Ck/zEpAE9KDn3533UplhShmlxAxTbIjRHC/UtQj3AvXWX8qkof0Us95mJPEzmJbQucCsZ\ndLKGtdQjSSOFriK9RExvdYrc5+0CPP+949z/nqxhKysbuNuVDdzt4usss6+CPZG0R3i+4Bpqo6ic\nCLK2Li8iVTt4cA8hRu0cAAD3LuBu+FtqBiH5sssaQHKVFgDg1TD+VS0Nq3H2Gluz6SKhdVcMZuoh\nPK38JtcIAODvhh1Nemnmp+viaXNl+L6a/N7oX3qYNwxVu4ZQCc+ZGcbPMi07VksorVzblKeDiKcy\nxhKrto7ktga6gGlPy7xyFL+auk94ydppstJUs7aZE2J3ko+tKSH+CfcS6orTS4R0qXMjPCjfZ8Oo\ncZ6PiJpnJj/Vt/FISjLWVxwT6I5VUyf6uYv9AAAOXEEHpY5LDmOtax0MSAxj0T3EQXE+VOiRK2yp\nWuO24kgtOrq5hL0fhRrRHZkmbsHFG9o8MMZUNbddgxij58cCwDala6hWZ4IUUV6U/8nU9nnc136V\nnrJ2BJ8/xm2VKGZyqlHOnGPkHK17YalB3nPYyPbklQ3cbQD4W1BXahkAQF0ze3/q19MNOyf6ooQn\nA/gnTz8pvWalxL4K9gTMUpvsAj3UCw0FgD1KJ0XRQhQAQGYlmSm1Mi7ZC1y4wd78+QbIzefpVuPY\navq4iZrikFYUkW3m72ESbmi9CzY7PshN99vwCgAw+t6OIYqQCp68OM+283wDXQixQ4L7WnjQEprB\nTM/Fz4/aJUy2lXIAKNsIxly8wTYaOq84Hyo0fSS5vGIK/8uaodyOJD9xOljo7Xr9R/w6qIwif4/g\nVO3K1j3cmKO1IGnQyw6Te6vIvXLHwtwgbMVQcqFa40qEdKXcI2llT4SBssa2U76+boLpzoN0qDuS\ndE0rMcRDGGL8vzMFziFdKXe58wEAKAUFGebJD5MqD3YVg8yVTQ1fV+zQmvwkB7PkFDnHexPpvbGY\nVexFLYEkkOYF01g9FZw5jlh7JIU78kKo8BYYeR4LrqF9Lx7GqbG7cAiYYZN+fobdVn5LeW+uMDcI\nSw2ihsgdj/Cg7ntRC2ul7THZm8ypRjkgLzA9O1x4w5JwDQOz+oivgMbeg+XbDuUhbu3Xacb5iOPM\nlaF1AzZj6G4OoJjrYJo8ZEwfd+kRMclPTDJXNiUmh1Kj8lL4XEyAlDuVWVhIvh6yDYe8e5xb0VEL\nu0rPwZiF0fi1Y49zP5qE2zAZFWh1XBaOi94ujF9XxO48Vs3K2r1yPJ2DnwZlpaI3xHOyzpvBHvds\ntFXFhOxOmfIjSAV7oomVj/qE1nCN3AlERrQX1VPhvHakBVPxb/Xn52o938epbXCdlIv4nUf5+eaE\njcwdKL3FkMo9Kxqn11uQbBjOs2GUpAKbmzC1ZgS5zMgAb0fiPipxcQH3744O+NOyaJw1nli/OJJf\nBCaOgjfzyblp2cIsa+3YkzVs5dzj5FxQUBJ3HbgvjcF/kTo2pRc/GQBgTxWxW+56xWFy2RlymYqM\n9HBvcWJBKleQPpJcntKLilXyj3s6YWLBIDwzYzQnuZ2lHP8YyLdJ8Cm+SZyXkmV9vLBeS33je1KD\nPhrcZgXeAKMWa0YqKEhxA5JbaKS/Gs79N5ym2hnwnCBv6Jry9yg88+Xewp9A4dldbBAeSK6O0nMA\nAMgYS6yS2uguvZRI//g0t9FWcnx0ituYVYmyQGG2syCCXzC+J9VmXcTfDTu27lLJHKsRZb2Mije5\nsRS07ohBvxAqvJU1hvuxdJJQsieJ2LBoMP7z9DAqKTFAFzExWBe/chi58NIz/KWlUfwqMNMwi/EQ\nB68ZQS4zGOKn65GkSzfRR0zInUBkyK1neDtjPD+SenHvWG6vlAy5V1Ge2pREyUg/eZ04qXApfS6N\nOzf7UWpqWHeK9nTCRIw3FRjsKhkuIclYH2GslNzGdHdADyQdVmmKNT2MSjLeEd+YTeXkJlvLkrJX\nmFF7R3GnFXrvWG6v8e8iwQclAACdUYG2K23lpDhMXm7kWuYOxHNleltJ3HUQnOQnBif58bbcJZF+\nubfwDoUIDADzTl4TC0HaDU0P9xYnnpnIxWeOI3buriJ3VzdDtasOXOM8hbir04TXlO4j+wqRPVxF\nECUj/VA1HJKR6758K2I5i38gq0rIVcO9uXgAoHOqEYzSt9+F3+UBbZukNNX8RyTXLtTGQAsvdkhS\n1LAsPKz0aa5Erl0AoM9M5H7ydcV+VY1cy/9EcUsAgFlfSq5PU6hX1RPx0SluYyfZqJj5soRYBQBQ\n0cA15V5FSnFNdGqA+OLqOC4jawz34+YRXPbrfYSFoJKwk3MV5agJodRzltaz9fl1HZdQtrmE3T/h\nwD2Pz7OHiC5NbPtz3LsgRS+crZCbYg3oQemVvGvxXmK8ZLkv1VeqXCul9Wx9/G48HFSM9pwk/vu/\nR+GZhqSxrF9YxUVcTa665P04WaXhjoCpvQNFTAsUrywi3tNvJn2MPR2tayM2kym/Dh039aQgibUo\ntZX0f5xql2NgU3aWs0ePVbNlThg5OlPtjzti0eK0YDmklEFuBHHRgTModERLo/ilk0OpNutN0V5U\nz7xkLtf4OnNsMwN5VWzRxO8pxc31Qt1gyPuD7k3zl58ll6vVqUlBzl5ja8Zn4/FKDdsYJi4Lx3lu\nFMPpDWKfNw7zi01DIzLK2LzSBrDVaj4z/wTZbhM8qV0e1fz/eyvYE3JhC1rQujn2gO4wwNI2zMWV\nEts9B7mYtKvNYg2o9OJbR3Jbi6egwyuHkQu3JBIrC1K5AjBRKj9n0axIbwPby+7mzcjDM1RkAABg\nNpUh1VAnzYs9eyvYE2raaSOY8dl4vBYX4DOH8DM2kIf55GfiE6lI4AAnMcC0DIGo+sxm5BFaXpAk\nSkF6xgTJGPe22H3elECX9gudcrZY+U2uUcM0kw5zg6Fv9BUWyaXjBrpA4DBfyqIdX9afZ7NmH8Nz\nQOEd5F5FeVoCSM36/MH2srt5w3bjYU2s9R+RkYEZl43H79UYgn2yhq2c8oNVSsJkV6H9fz3Cvy91\ncEA3sV0vrSUfpKqRawnPwOGWPKdgF1GTV8vDQTq4T4t85jKwu2iaGanIh2fJD8D6jktzCoIUK35i\nN79dgOfLyMF8VoQ1pR+Y/TAPV7HFQVvJoE9+JhbING4JTGUTFFqSn7CllD1o4fSP+fw88e+xu4Vp\ncidIhcJojUE6x7B1od+QvVcVE++bI9tYX3GMFoPVTSe6SZWr2UjmonfBOn9nME20AwrJp91mlLF5\nrTs/ar1vJr8O7TE9P8lPTDIOBzGXDwvZdVJKUnsH6rR+jcCih1nbzAl/PcK/H7EDDzT3ByABs+QU\nucR/kxhlaX7C3gr2hN/XpN8/fyLnaZCFyb2Kto/ag0e/nse/Z66sV+9oT/SqvsXdnZXLL4jKxFHL\nz5LzWz9GoyYfnZfM5aptPnC5GV2Wlg9Z/QUsYzhBlJryMWo73b/wAz9v6WlyKWh4H68cxa/G7BCS\n//wjfsP0/Faj32I+LGTXtdZ7v715x7HiR1KNsclXbv3dsOM4PzQu2ZdPHu4txsvkChvDVDZB5X/L\nyP9uuIA22nLbUW9njOP1KH6opzA0yEUM8ncW/RvuosaKJlRReB2dPFCFDqptjGZgehiVtHE4twFa\nNxZbcopc8u5xboU18oXTlIe/M/j7OoGvjgSd6U6IJALCz1H0L2DQcaUU3ZCulLvpB3466tPMr/Sn\nnjL6whUzvwDP/6CQXafl2tYMyydieggxAS6ivwMJDtdbUP3FW6js0FUid99lcZ+xA2ZhNH5tahD/\nTFcddNv2C7H1jcO81fsUBnWlXC9O4hoAAG7ehTK177t3yGegDehdsK6XK+rp5wT+ekdRr3cEvQsl\nugAA1N1BtZXNqPJCI5SZkx77e+Lvhh31Tkh/6y40dqad5wHubQ/7VC/xKT8n0a+skbiwuUzc3FFf\n5wp0x67eTsjregvUd9ZPd8tRmEZkR9LiGNC4cUaHKogdO52JTQnkZ9OChKkAQOfXoT0xO6Q3zTPG\npt9Jt2Ons7IwGr9mUA4AYF48TM5Qu8YUm+1zZcdOZ2JmP2ri6rj7ofbMm/nkXEumyPYplp0/HDP6\nUCmtm8fRAAA51WjbqF3CZK3X220QO39YWreivR993sRCRcg2MsSczEq7DWLnoSfSk/K/OQNdeLEv\nNQHg3o4ymeOItSapGcygTBxtTdqxfQSx81CyYBCe2Zp8Z+xybpPa23877m/JTi6qm1fbsdPZobuI\nBmVolzadX4eOT84hJlc0sFZ/rto+xbLzUJJ/jTgO7cNYmPkFeH7MDiG5ooGzybfc7VMsOw8tS2Pw\nX+YP4Oc3cdD0nxJy7epitNoWYUtIKlPOjh07duzYsWPHjh07dh4A/wcMRwRD90zgYwAAAABJRU5E\nrkJggg==";

var Poster_Poster = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(Poster, _BaseComponent);

  var _super = Poster_createSuper(Poster);

  function Poster() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, Poster);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(_templateObject(), 'poster', 'width', 'display', 'height', 'speed'));

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {
      poster: '',
      status: '',
      display: 'show',
      speed: '',
      width: '',
      height: ''
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _this.options = options;

    if (!options.player.poster) {// this.data.poster = GOLDPLAY_LEGO_BASE64
    } else {
      _this.data.poster = options.player.poster;
    }

    Object.assign(_this.data, options.data);

    _this.init();

    return _this;
  }

  createClass_default()(Poster, [{
    key: "resetPosition",
    value: function resetPosition() {
      if (!this.element) {
        return;
      }

      var width = this.element.parentNode.offsetWidth;
      var height = this.element.parentNode.offsetHeight;
      this.element.style.width = width + 'px';
      this.element.style.marginTop = (height - this.element.offsetHeight - 20) / 2 + 'px';
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      this.events.on(EventsConfig.LoaderUpdateSpeed, function (data) {
        if (_this2.data.display === 'show') {
          _this2.data.speed = sizeFormat.formatBytes(data.speed) + ' /s';
        }
      });
    }
  }, {
    key: "hide",
    value: function hide() {
      if (this.data.display !== 'hide') {
        // let value = 1
        // let timer = setInterval(() => {
        //   if (value <= 0) {
        //     this.element.style.display = 'none'
        //     clearInterval(timer)
        //     return
        //   }
        //   value = (value - 0.1).toFixed(2)
        //   this.element.style.opacity = value
        // }, 50)
        this.element.style.opacity = 0;
        this.element.style.display = 'none';
        this.data.display = 'hide';
      }
    }
  }]);

  return Poster;
}(base_BaseComponent);

/* harmony default export */ var screen_Poster = (Poster_Poster);
// CONCATENATED MODULE: ../src/control-bar/Container.js









function Container_templateObject() {
  var data = taggedTemplateLiteral_default()(["\n    <gp-control class=\"goldplay__control--container ", "\" style=\"width:", "px;height:", "px;opacity:", "\" data-status=\"", "\">\n      ", "\n      ", "\n      ", "\n    </gp-control>\n  "]);

  Container_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

function Container_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (Container_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function Container_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @file Container.js
 * @desc
 * progress bar container
 * @see
 * @author Jarry
 */


var Container_Container = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(Container, _BaseComponent);

  var _super = Container_createSuper(Container);

  function Container() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, Container);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(Container_templateObject(), 'containerFloatCss', 'width', 'height', 'opacity', 'status', 'progressBarName|component', 'sideControlBarName|component', 'nearControlBarName|component'));

    defineProperty_default()(assertThisInitialized_default()(_this), "hideDelayTime", void 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "hideTimeCount", void 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {
      // progressBarName: 'progressBar',
      sideControlBarName: 'sideControlBar',
      nearControlBarName: 'nearControlBar',
      width: '',
      height: '',
      opacity: 1,
      containerFloatCss: '',
      display: 'show',
      status: ''
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _this.options = options;

    if (options.player.playerMode === 'LIVE') {} else {
      _this.data.progressBarName = 'progressBar';
    }

    _this.hideDelayTime = _this.options.player.controlBarAutoHideTime || 3;

    if (options.player.controlBarAutoHide) {
      _this.data.containerFloatCss = _this.options.cssName.controlContainerFloat;

      _this.resetPosition();
    }

    Object.assign(_this.data, options.data);

    _this.init();

    return _this;
  }

  createClass_default()(Container, [{
    key: "afterInit",
    value: function afterInit() {
      // debugger;
      if (this.options.player.playerMode === 'LIVE') {
        this.element.style.marginTop = '15px';
      } else {}
    }
  }, {
    key: "initProps",
    value: function initProps() {
      this.hideTimeCount = this.hideDelayTime;
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      var options = this.options;

      if (options.player.controlBarAutoHide) {
        options.$container.addEventListener('mousemove', function () {
          if (_this2.hideTimeCount <= 0) {
            _this2.data.display = 'show';

            _this2.show();
          }

          _this2.hideTimeCount = _this2.hideDelayTime;
        });
        setInterval(function () {
          if (_this2.hideTimeCount > 0) {
            _this2.hideTimeCount -= 1;
          } else {
            if (_this2.data.display !== 'hide') {
              _this2.data.display = 'hide';

              _this2.hide();
            }
          }
        }, 100);
      }
    }
  }, {
    key: "setSize",
    value: function setSize(width, height) {
      if (width !== undefined) {
        this.data.width = width;
      }

      if (height !== undefined) {
        this.data.height = height;
      }
    }
  }, {
    key: "show",
    value: function show() {
      var _this3 = this;

      var timer;

      if (this.options.player.controlBarAutoHide) {
        clearTimeout(timer);
        timer = setTimeout(function () {
          _this3.data.opacity = 1;
        }, 1);
      } else {
        this.data.opacity = 1;
      }
    }
  }, {
    key: "hide",
    value: function hide() {
      this.data.opacity = 0;
    }
  }, {
    key: "resetPosition",
    value: function resetPosition() {
      this.setSize(this.options.$container.offsetWidth, this.options.player.controlBarHeight);
    }
  }]);

  return Container;
}(base_BaseComponent);

/* harmony default export */ var control_bar_Container = (Container_Container);
// CONCATENATED MODULE: ../src/toolkit/Delegator.js





/**
 * @Copyright(C) 2019.
 * All Rights Reserved.
 * @file Delegator.js
 * @desc delegator for event of DOM，includes on,off,once etc.
 * @see
 * https://github.com/dgraham/delegated-events
 * https://craig.is/riding/gators
 * @author Jarry
 */

var Delegator_logger = Logger["a" /* default */].get('Delegator.js');

function Delegator_isElement(node) {
  if (typeof HTMLElement !== 'undefined') {
    return node instanceof HTMLElement;
  } else if (typeof_default()(node) === 'object') {
    return node.nodeType === 1 && typeof node.nodeName === 'string';
  }

  return false;
}

function addEvent(ele, event, handler, capture) {
  if (capture === undefined) {
    capture = event === 'blur' || event === 'focus';
  }

  if (Delegator_isElement(ele)) {
    ele.addEventListener(event, handler, capture);
  }
}

function cancelEvent(e) {
  e.preventDefault();
  e.stopPropagation();
}

function getMatcheSelector(ele, target, selector) {
  if (target === ele) {
    return null;
  }

  if (target.matches && target.matches(selector)) {
    return target;
  }

  if (target.parentNode) {
    return getMatcheSelector(ele, target.parentNode, selector);
  }
}

function matchesSelector(ele, target, selector) {
  while (target && target !== ele) {
    if (target.matches(selector)) {
      return true;
    }

    target = target.parentElement;
  }

  return false;
}
/**
 * @desc delegate main method
 * @param {Element} ele 
 * @param {string} event 
 * @param {string|Array} selector 
 * @param {function} fn 
 * @param {boolean} [capture]
 * @returns {boolean} is matched selector
 */


function delegate(ele, event, selector, fn, capture) {
  var matches = function matches(target, selector) {
    if (target && target.matches) {
      if (!Array.isArray(selector)) {
        return target.matches(selector);
      }

      for (var i = 0, l = selector.length; i < l; i++) {
        if (target.matches(selector[i])) {
          return true;
        }
      }
    }

    return false;
  };

  function fnWrapper(e) {
    e = e || window.event;
    var target = e.target || e.srcElement; // currentTarget is ele

    var current = e.currentTarget;
    var bubble = true;
    var result;

    while (bubble && target !== current && target) {
      if (matches(target, selector)) {
        // prevent event while return false
        result = fn.call(target, e);
        bubble = result === false ? false : true;
      }

      if (!bubble) {
        cancelEvent(e);
        return;
      }

      target = target.parentNode;
    }
  }

  fn.__delegateWrapper = fnWrapper;
  addEvent(ele, event, fnWrapper, capture);
}
/**
 * delegator class
 * @usage
 * let delegator = new Delegator(element)
 * delegator.on('click', '#id', () => {})
 */


var Delegator_Delegator = /*#__PURE__*/function () {
  function Delegator(ele) {
    classCallCheck_default()(this, Delegator);

    defineProperty_default()(this, "element", null);

    if (Delegator_isElement(ele)) {
      this.element = ele;
    } else {
      Delegator_logger.error('constructor', 'new instance', 'element:', this.element);
    }

    return this;
  }

  createClass_default()(Delegator, [{
    key: "off",
    value: function off(event, fn, capture) {
      // mount delegateWrapper property for remove the anonymous function 
      if (fn.__delegateWrapper) {
        fn = fn.__delegateWrapper;
        delete fn.__delegateWrapper;
      }

      this.element.removeEventListener(event, fn, capture);
      return this;
    }
  }, {
    key: "on",
    value: function on(event, selector, fn, capture) {
      var _this = this;

      if (Array.isArray(selector)) {
        selector.forEach(function (item) {
          delegate(_this.element, event, item, fn, capture);
        });
      } else {
        delegate(this.element, event, selector, fn, capture);
      }

      return this;
    }
  }, {
    key: "once",
    value: function once(event, selector, fn, capture) {
      this.on(event, selector, fn, {
        capture: capture,
        once: true
      });
      return this;
    }
  }]);

  return Delegator;
}();
/**
 * output static object from delegator
 * @usage
 * delegator('#id').on('click', '#id', () => {})
 * delegator(element).on('mouseout', '.className', () => {})
 */


var Delegator_instance = null;

var delegator = function delegator(ele) {
  if (typeof ele === 'string') {
    ele = document.querySelector(ele);
  }

  if (!Delegator_instance) {
    Delegator_instance = new Delegator_Delegator(ele);
  } else {
    Delegator_instance.element = ele;
  }

  return Delegator_instance;
};

/* harmony default export */ var toolkit_Delegator = (delegator);
// CONCATENATED MODULE: ../src/toolkit/Dragger.js




/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file Dragger.js
 * @desc
 * drag tool，set element, container and coordinate scope
 * @author Jarry
 */
var Dragger_Dragger = /*#__PURE__*/function () {
  function Dragger($ele, _ref) {
    var $container = _ref.$container,
        type = _ref.type,
        scope = _ref.scope,
        onStart = _ref.onStart,
        onDrag = _ref.onDrag,
        onRelease = _ref.onRelease;

    classCallCheck_default()(this, Dragger);

    defineProperty_default()(this, "$container", null);

    defineProperty_default()(this, "$ele", null);

    defineProperty_default()(this, "active", false);

    defineProperty_default()(this, "offsetX", 0);

    defineProperty_default()(this, "offsetY", 0);

    defineProperty_default()(this, "offsetLeft", 0);

    defineProperty_default()(this, "offsetTop", 0);

    defineProperty_default()(this, "orginOffsetLeft", 0);

    defineProperty_default()(this, "orginOffsetTop", 0);

    defineProperty_default()(this, "orginOffsetWidth", 0);

    defineProperty_default()(this, "orginOffsetHeight", 0);

    defineProperty_default()(this, "initialX", 0);

    defineProperty_default()(this, "initialY", 0);

    defineProperty_default()(this, "type", 'default');

    defineProperty_default()(this, "scope", {// left,
      // right,
      // top,
      // bottom
    });

    this.$container = $container || document.body;
    this.$ele = $ele;
    this.type = type; // vertical | level | default

    this.scope = scope;
    this.eventsList = {};
    this.onStart = onStart;
    this.onDrag = onDrag;
    this.onRelease = onRelease;
    this.bindEvent();
  }

  createClass_default()(Dragger, [{
    key: "addEventListener",
    value: function addEventListener(ele, type, callback) {
      var useCapture = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
      ele.addEventListener(type, callback, useCapture);
      return {
        destroy: function destroy() {
          ele.removeEventListener(type, callback);
        }
      };
    }
  }, {
    key: "removeEventListenerAll",
    value: function removeEventListenerAll() {
      var _this = this;

      Object.keys(this.eventsList).forEach(function (item) {
        _this.eventsList[item].destroy();
      });
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      this.eventsList.mousedown = this.addEventListener(this.$container, 'mousedown', function (evt) {
        _this2.start(evt);
      }, false);
      this.eventsList.mouseup = this.addEventListener(this.$container, 'mouseup', function (evt) {
        _this2.release(evt);
      }, false);
      this.eventsList.mousemove = this.addEventListener(this.$container, 'mousemove', function (evt) {
        _this2.drag(evt);
      }, false);
    }
  }, {
    key: "start",
    value: function start(evt) {
      if (evt.target !== this.$ele) {
        return;
      }

      if (this.scope === undefined && this.$container !== undefined) {
        this.scope = {
          left: this.$container.offsetLeft,
          right: this.$container.offsetLeft + this.$container.offsetWidth,
          top: this.$container.offsetTop,
          bottom: this.$container.offsetTop + this.$container.offsetHeight
        };
      }

      this.offsetLeft = this.$ele.offsetLeft;
      this.offsetTop = this.$ele.offsetTop;
      this.active = true;
      this.initialX = evt.clientX;
      this.initialY = evt.clientY;
      this.orginOffsetLeft = this.$ele.offsetLeft;
      this.orginOffsetTop = this.$ele.offsetTop;
      this.orginOffsetWidth = this.$ele.offsetWidth;
      this.orginOffsetHeight = this.$ele.offsetHeight;

      if (typeof this.onStart === 'function') {
        this.onStart.call(this, this.offsetX, this.offsetY, evt, this);
      }
    }
  }, {
    key: "release",
    value: function release(evt) {
      this.active = false;

      if (typeof this.onRelease === 'function') {
        this.onRelease.call(this, this.offsetX, this.offsetY, evt, this);
      }
    }
  }, {
    key: "drag",
    value: function drag(evt) {
      // console.error('before drag position:', this.offsetLeft, this.offsetTop, this.scope, evt.clientX, evt.clientY, this.initialX, this.initialY)
      if (this.active) {
        evt.preventDefault();
        evt.stopPropagation();
        this.offsetX = evt.clientX - this.initialX + this.offsetLeft;
        this.offsetY = evt.clientY - this.initialY + this.offsetTop;
        this.setPosition(evt);
      }
    }
  }, {
    key: "setPosition",
    value: function setPosition(evt) {
      switch (this.type) {
        case 'vertical':
          this.offsetX = this.orginOffsetLeft;

          if (this.offsetY < this.scope.top) {
            this.offsetY = this.scope.top;
          }

          if (this.offsetY > this.scope.bottom - this.orginOffsetHeight) {
            this.offsetY = this.scope.bottom - this.orginOffsetHeight;
          } // console.error('vertial:', this.offsetX, this.offsetY)


          break;

        case 'level':
          this.offsetY = this.orginOffsetTop;

          if (this.offsetX > this.scope.right - this.orginOffsetWidth) {
            this.offsetX = this.scope.right - this.orginOffsetWidth;
          }

          if (this.offsetX < this.scope.left) {
            this.offsetX = this.scope.left;
          }

          break;

        default:
          if (!isNaN(this.scope.right)) {
            if (this.offsetX > this.scope.right - this.orginOffsetWidth) {
              this.offsetX = this.scope.right - this.orginOffsetWidth;
            }
          }

          if (!isNaN(this.scope.left)) {
            if (this.offsetX < this.scope.left) {
              this.offsetX = this.scope.left;
            }
          }

          if (!isNaN(this.scope.top)) {
            if (this.offsetY < this.scope.top) {
              this.offsetY = this.scope.top;
            }
          }

          if (!isNaN(this.scope.bottom)) {
            if (this.offsetY > this.scope.bottom - this.orginOffsetHeight) {
              this.offsetY = this.scope.bottom - this.orginOffsetHeight;
            }
          }

      }

      this.$ele.style.left = this.offsetX + 'px';
      this.$ele.style.top = this.offsetY + 'px';

      if (typeof this.onDrag === 'function') {
        this.onDrag.call(this, this.offsetX, this.offsetY, evt, this);
      }
    }
  }, {
    key: "destroy",
    value: function destroy() {
      this.$ele.parentNode.removeChild(this.$ele);
      this.removeEventListenerAll();
    }
  }]);

  return Dragger;
}();

var dragger = function dragger($ele, options) {
  return new Dragger_Dragger($ele, options);
};

/* harmony default export */ var toolkit_Dragger = (dragger);
// CONCATENATED MODULE: ../src/components/progress/ProgressBar.js









function ProgressBar_templateObject() {
  var data = taggedTemplateLiteral_default()(["\n    <gp-control-progressbar class=\"goldplay__progress-bar ", "\" data-status=\"", "\">\n      <div class=\"goldplay__progressbar--load ", "\">\n      </div>\n      <div class=\"goldplay__progressbar--play ", "\">\n      </div>\n      <span class=\"goldplay__progressbar--dot ", "\" title=\"", "\"></span>\n    </gp-control-progressbar>\n  "]);

  ProgressBar_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

function ProgressBar_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (ProgressBar_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function ProgressBar_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: Progress bar
 * @author: Jarry
 * @file: ProgressContainer.js
 */






var ProgressBar_ProgressBar = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(ProgressBar, _BaseComponent);

  var _super = ProgressBar_createSuper(ProgressBar);

  function ProgressBar() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, ProgressBar);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(ProgressBar_templateObject(), 'progressBarHoverCss', 'status', 'progressBarLoadHoverCss', 'progressBarPlayHoverCss', 'progressBarDotHoverCss', 'time'));

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {
      playWidth: '',
      dot: '',
      time: '',
      status: ''
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "setProgressBarSize", function (width) {
      _this.$progressBarPlay.style.width = width + 'px';
    });

    _this.options = options;
    Object.assign(_this.data, options.data);

    _this.init();

    return _this;
  }

  createClass_default()(ProgressBar, [{
    key: "watch",
    value: function watch() {
      var cssName = this.options.cssName;

      if (this.data.status === 'dragstart') {
        this.data.progressBarHoverCss = cssName.progressBarHover;
        this.data.progressBarLoadHoverCss = cssName.progressBarLoadHover;
        this.data.progressBarPlayHoverCss = cssName.progressBarPlayHover;
        this.data.progressBarDotHoverCss = cssName.progressBarDotHover;
      } else if (this.data.status === 'dragend') {
        this.data.progressBarHoverCss = '';
        this.data.progressBarLoadHoverCss = '';
        this.data.progressBarPlayHoverCss = '';
        this.data.progressBarDotHoverCss = '';
      }
    }
  }, {
    key: "afterInit",
    value: function afterInit() {}
  }, {
    key: "initProps",
    value: function initProps() {
      var $progressBar = this.element;
      var cssName = this.options.cssName;
      this.$progressDragDot = $progressBar.querySelector('.' + cssName.progressBarDot);
      this.$progressBarPlay = $progressBar.querySelector('.' + cssName.progressBarPlay);
      this.$progressBarLoad = $progressBar.querySelector('.' + cssName.progressBarLoad);
      this.timer = this.getComponent('timer');
      this.pauseButton = this.getComponent('pauseButton');
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      var cssName = this.options.cssName;
      var isDraging = false;
      this.events.on(EventsConfig.PlayerTimeUpdate, function (time) {
        var duration = _this2.options.loadData.sourceData.duration;

        if (isDraging || !time || !duration) {
          return;
        }

        var width = time / 1000 / duration * _this2.progressBarWidth;

        _this2.setProgressPosition(width);

        _this2.timer.data.time = timeFormat.formatHHMMSS(time / 1000);
      });
      this.events.on(EventsConfig.PlayerbufferUpdate, function (bufferInfo) {
        if (isDraging || !bufferInfo) {
          return;
        }

        _this2.updateProgressLoad(bufferInfo);
      });
      toolkit_Delegator(this.options.$controlBarContainer).on('click', '.' + cssName.progressBar, function (evt) {
        if (evt.target === _this2.$progressDragDot) {
          return;
        }

        var duration = _this2.options.loadData.sourceData.duration || 0;
        var pixelTime = duration / _this2.progressBarWidth;
        var targetLeft = 0;

        if (evt.target.classList.contains(cssName.progressBarLoad)) {
          targetLeft = evt.target.offsetLeft - evt.target.parentNode.offsetLeft;
        }

        var offsetX = targetLeft + evt.offsetX;
        var seekTime = offsetX * pixelTime * 1000;

        _this2.setProgressPosition(offsetX);

        _this2.logger.info('bindEvent', 'click to seek', 'seekTime:', seekTime, 'offsetX:', offsetX);

        if (evt.target !== _this2.$progressBarLoad) {
          _this2.clearLoadBar(evt.offsetX);
        }

        _this2.timer.data.time = timeFormat.formatHHMMSS(seekTime / 1000);

        _this2.events.emit(EventsConfig.PlayerOnSeek, seekTime);

        return false;
      });
      this.progressDragEvent = toolkit_Dragger(this.$progressDragDot, {
        // $container: this.options.$controlBarContainer,
        $container: document.body,
        type: 'level',
        scope: {
          left: this.progressBarLeft,
          right: this.progressBarLeft + this.progressBarWidth,
          top: this.$progressDragDot.offsetTop,
          bottom: this.$progressDragDot.offsetTop + this.$progressDragDot.offsetHeight
        },
        onStart: function onStart() {
          isDraging = true;
          _this2.data.status = 'dragstart';
        },
        onDrag: function onDrag(offsetX) {
          var width;

          if (_this2.options.player.controlBarAutoHide) {
            width = offsetX;
          } else {
            width = offsetX - _this2.options.$controlBarContainer.offsetLeft;
          }

          var gap = 0;
          var gapValue = _this2.$progressDragDot.offsetWidth;

          if (_this2.progressBarWidth - width <= gapValue) {
            gap = gapValue;
          }

          _this2.setProgressBarSize(width);

          _this2.data.status = 'draging';

          var seekTime = _this2.getSeekTime(_this2.progressBarWidth - gap);

          _this2.timer.data.time = timeFormat.formatHHMMSS(seekTime / 1000);
          _this2.data.time = _this2.timer.data.time;
        },
        onRelease: function onRelease(offsetX, offsetY, evt) {
          if (!isDraging) {
            return;
          }

          var seekTime = _this2.getSeekTime();

          if (evt.target !== _this2.$progressBarLoad) {
            _this2.clearLoadBar(offsetX);
          }

          _this2.events.emit(EventsConfig.PlayerOnSeek, seekTime);

          _this2.logger.info('bindEvent', 'onDrag release seek', 'seekTime:', seekTime);

          _this2.data.status = 'dragend';
          isDraging = false;
        }
      });
    }
  }, {
    key: "setProgressPosition",
    value: function setProgressPosition(width) {
      var offsetX = Math.min(width, this.progressBarWidth);
      var $progressDragDot = this.$progressDragDot;
      var progressBarWidth = this.progressBarWidth;
      var gap = 0;
      var gapValue = $progressDragDot.offsetWidth / 2;

      if (offsetX > progressBarWidth || progressBarWidth - offsetX <= gapValue) {
        gap = gapValue - (progressBarWidth - offsetX);
      } else if (offsetX <= gapValue) {
        gap = -(gapValue - offsetX);
      }

      var left = offsetX - gap - $progressDragDot.offsetWidth / 2;
      this.setProgressPlayWidth(offsetX);
      this.setProgressDragDotLeft(left + this.progressBarLeft);
    }
  }, {
    key: "setProgressPlayWidth",
    value: function setProgressPlayWidth(width) {
      this.$progressBarPlay.style.width = width + 'px';
    }
  }, {
    key: "setProgressDragDotLeft",
    value: function setProgressDragDotLeft(left) {
      this.$progressDragDot.style.left = left + 'px';
    }
  }, {
    key: "getProgressPlayLeftWidth",
    value: function getProgressPlayLeftWidth() {
      return {
        offsetLeft: this.$progressBarPlay.offsetLeft,
        offsetWidth: this.$progressBarPlay.offsetWidth
      };
    }
  }, {
    key: "getProgressLoadLeftWidth",
    value: function getProgressLoadLeftWidth() {
      return {
        offsetLeft: this.$progressBarLoad.offsetLeft,
        offsetWidth: this.$progressBarLoad.offsetWidth
      };
    }
  }, {
    key: "setProgressLoadLeftWidth",
    value: function setProgressLoadLeftWidth(left, width) {
      var maxWidth = this.progressBarLeft + this.progressBarWidth;
      left = Math.min(left, maxWidth);
      var newWidth = left + width;

      if (newWidth > maxWidth) {
        width = maxWidth - left;
      }

      this.$progressBarLoad.style.left = left + 'px';
      this.$progressBarLoad.style.width = width + 'px';
    }
  }, {
    key: "updateProgressLoad",
    value: function updateProgressLoad(bufferInfo) {
      var duration = this.options.loadData.sourceData.duration;

      if (!duration) {
        return;
      }

      var progressBarWidth = this.progressBarWidth;
      var progressBarLeft = this.progressBarLeft;
      var loadLeft = bufferInfo[0] / 1000 / duration * progressBarWidth;
      var loadRight = bufferInfo[1] / 1000 / duration * progressBarWidth;
      var left = Math.floor(progressBarLeft + loadLeft);
      var width = Math.floor(loadRight - loadLeft);
      this.setProgressLoadLeftWidth(left, width);
    }
  }, {
    key: "getSeekTime",
    value: function getSeekTime(width, duration) {
      var progressBarWidth = this.progressBarWidth;
      duration = duration || this.options.loadData.sourceData.duration || 0;
      var pixelTime = duration / (width || progressBarWidth);
      var seekTime = this.$progressBarPlay.offsetWidth * pixelTime * 1000;
      return seekTime;
    }
  }, {
    key: "clearLoadBar",
    value: function clearLoadBar(offsetX) {
      if (offsetX < this.$progressBarLoad.offsetLeft - this.progressBarLeft) {
        this.$progressBarLoad.style.width = '0px';
      }
    }
  }, {
    key: "getDragDotPosition",
    value: function getDragDotPosition() {
      return {
        offsetLeft: this.$progressDragDot.offsetLeft,
        offsetTop: this.$progressDragDot.offsetTop,
        left: this.$progressDragDot.style.left,
        top: this.$progressDragDot.style.top
      };
    }
  }, {
    key: "clearDragDotTop",
    value: function clearDragDotTop() {
      this.$progressDragDot.style.top = '';
    }
  }, {
    key: "progressBarWidth",
    get: function get() {
      return this.element.offsetWidth;
    }
  }, {
    key: "progressBarLeft",
    get: function get() {
      return this.element.offsetLeft;
    }
  }]);

  return ProgressBar;
}(base_BaseComponent);

/* harmony default export */ var progress_ProgressBar = (ProgressBar_ProgressBar);
// CONCATENATED MODULE: ../src/components/control/PlayButton.js








function PlayButton_templateObject() {
  var data = taggedTemplateLiteral_default()(["\n  <gp-button class=\"goldplay__control--play\" data-status=\"", "\" title=\"", "\">\n  <svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\"\n  viewBox=\"0 0 232.153 232.153\" width=\"20\" height=\"20\" style=\"enable-background:new 0 0 232.153 232.153;\" xml:space=\"preserve\">\n  <g >\n  <path style=\"fill-rule:evenodd;clip-rule:evenodd;\" d=\"M203.791,99.628L49.307,2.294c-4.567-2.719-10.238-2.266-14.521-2.266\n    c-17.132,0-17.056,13.227-17.056,16.578v198.94c0,2.833-0.075,16.579,17.056,16.579c4.283,0,9.955,0.451,14.521-2.267\n    l154.483-97.333c12.68-7.545,10.489-16.449,10.489-16.449S216.471,107.172,203.791,99.628z\" fill=\"#f1f1f1\"/>\n  </g>\n  </svg>\n  </gp-button>\n  "]);

  PlayButton_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

function PlayButton_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (PlayButton_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function PlayButton_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: Play Button
 * @author: Jarry
 * @file: PlayButton.js
 */


var PlayButton_PlayButton = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(PlayButton, _BaseComponent);

  var _super = PlayButton_createSuper(PlayButton);

  function PlayButton() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, PlayButton);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(PlayButton_templateObject(), 'status', 'title'));

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {
      title: 'play',
      play: '>'
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _this.options = options;
    Object.assign(_this.data, options.data);

    _this.init();

    return _this;
  }

  return PlayButton;
}(base_BaseComponent);

/* harmony default export */ var control_PlayButton = (PlayButton_PlayButton);
// CONCATENATED MODULE: ../src/components/control/PauseButton.js









function _templateObject2() {
  var data = taggedTemplateLiteral_default()(["\n  <gp-button class=\"goldplay__control--pause\" title=\"", "\" status=\"", "\">\n  ", "\n  </gp-button>\n  "]);

  _templateObject2 = function _templateObject2() {
    return data;
  };

  return data;
}

function PauseButton_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (PauseButton_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function PauseButton_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

function PauseButton_templateObject() {
  var data = taggedTemplateLiteral_default()(["\n<svg style=\"display:", "\" class=\"goldplay__control--pausing\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\" width=\"20px\" height=\"20px\" viewBox=\"0 0 26 26\" style=\"background:none\" xml:space=\"preserve\">\n<g>\n<path d=\"M2.667,0h6v26h-6V0z M15.333,0v26h6V0H15.333z\" fill=\"#f1f1f1\"/>\n</g>\n</svg>\n"]);

  PauseButton_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

/**
 * @copyright: Copyright (C) 2019
 * @desc: PauseButton
 * @author: Jarry
 * @file: PauseButton.js
 */

 // template = this.createTemplate`
// <gp-button class="goldplay__control--pause" title="${'title'}">
// <svg id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
// width="20px" height="20px" viewBox="0 0 535.578 535.578" style="enable-background:new 0 0 535.578 535.578;" xml:space="preserve">
// <g>
// <path d="M231.6,516.278c0,10.658-8.641,19.3-19.3,19.3H106.15c-10.659,0-19.3-8.641-19.3-19.3V19.3
//   c0-10.659,8.641-19.3,19.3-19.3h106.15c10.659,0,19.3,8.641,19.3,19.3V516.278z" fill="#f1f1f1"/>
// <path d="M468.728,516.278c0,10.658-8.641,19.3-19.3,19.3h-106.15c-10.659,0-19.3-8.641-19.3-19.3V19.3
//   c0-10.659,8.641-19.3,19.3-19.3h106.15c10.659,0,19.3,8.641,19.3,19.3V516.278z" fill="#f1f1f1"/>
// </g>
// </svg>
// </gp-button>`

var PAUSE_ICON = toolkit_Template.create(PauseButton_templateObject(), 'pauseHide');
var PAUSE_LOADING_ICON = "\n<svg version=\"1.1\" class=\"goldplay__control--pause-loading\" style=\"display:${'pauseLoadingHide'}\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\" width=\"28px\" height=\"28px\" viewBox=\"0 0 612 792\" style=\"background:none;margin: -4px 0 0 -5px;\" xml:space=\"preserve\">\n<linearGradient id=\"goldplay-pause-loading-gradient\" gradientUnits=\"userSpaceOnUse\" x1=\"1.98\" y1=\"784.6123\" x2=\"26.2101\" y2=\"770.623\" gradientTransform=\"matrix(21.8571 0 0 21.8571 -2.0895 -16600.5293)\">\n    <stop offset=\"0.1682\" style=\"stop-color:#f1f1f1;stop-opacity:0\"></stop>\n    <stop offset=\"0.7502\" style=\"stop-color:#f1f1f1\"></stop>\n    <stop offset=\"1\" style=\"stop-color:#f1f1f1\"></stop>\n</linearGradient>\n<path style=\"transform-origin: center center;animation: goldplay-rotate-360 .8s linear infinite;\" fill=\"url(#goldplay-pause-loading-gradient)\" d=\"M306,133.714c144.257,0,262.286,118.028,262.286,262.286c0,144.257-118.029,262.286-262.286,262.286\n  C161.743,658.286,43.714,540.257,43.714,396C43.714,251.743,161.743,133.714,306,133.714 M306,90C137.7,90,0,227.7,0,396\n  s137.7,306,306,306s306-137.7,306-306S474.3,90,306,90L306,90z\">\n    <animateTransform attributeName=\"transform\" attributeType=\"XML\" type=\"rotate\" from=\"0\" to=\"360\" dur=\".8s\" repeatCount=\"indefinite\" />\n</path>\n<g>\n    <g>\n        <path fill=\"#f1f1f1\" d=\"M229.5,514.028L229.5,514.028c-13.114,0-21.857-8.742-21.857-21.856V295.457\n        c0-10.929,8.743-21.857,21.857-21.857l0,0c10.929,0,21.857,8.743,21.857,21.857v196.715\n        C251.357,503.1,242.614,514.028,229.5,514.028z\"></path>\n        <path fill=\"#f1f1f1\" d=\"M229.5,273.6c-13.114,0-21.857,8.743-21.857,21.857v196.715c0,10.928,8.743,21.856,21.857,21.856\n        s21.857-10.929,21.857-21.856V295.457C251.357,282.343,242.614,273.6,229.5,273.6L229.5,273.6z\"></path>\n    </g>\n    <g>\n        <path fill=\"#f1f1f1\" d=\"M382.5,518.4L382.5,518.4c-13.114,0-21.857-8.743-21.857-21.857V299.829\n        c0-10.929,8.743-21.857,21.857-21.857l0,0c10.929,0,21.857,8.743,21.857,21.857v196.714\n        C404.357,509.657,395.614,518.4,382.5,518.4z\"></path>\n        <path fill=\"#f1f1f1\" d=\"M382.5,277.972c-10.929,0-21.857,8.743-21.857,21.857v196.714c0,10.929,10.929,21.857,21.857,21.857\n        s21.857-10.929,21.857-21.857V299.829C404.357,288.9,393.429,277.972,382.5,277.972L382.5,277.972z\"></path>\n    </g>\n</g>\n</svg>\n";

var PauseButton_PauseButton = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(PauseButton, _BaseComponent);

  var _super = PauseButton_createSuper(PauseButton);

  createClass_default()(PauseButton, [{
    key: "watch",

    /* all button pre-reserved in DOM */
    // template = this.createTemplate`
    // <gp-button class="goldplay__control--pause" title="${'title'}" status="${'status'}">
    // <svg style="display:${'pauseHide'}" class="goldplay__control--pausing" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="20px" height="20px" viewBox="0 0 26 26" style="background:none" xml:space="preserve">
    // <g>
    // <path d="M2.667,0h6v26h-6V0z M15.333,0v26h6V0H15.333z" fill="#f1f1f1"/>
    // </g>
    // </svg>
    // <svg version="1.1" class="goldplay__control--pause-loading" style="display:${'pauseLoadingHide'}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="30px" height="30px" viewBox="0 0 612 792" style="background:none;margin: -4px 0 0 -5px;" xml:space="preserve">
    //     <linearGradient id="goldplay-pause-loading-gradient" gradientUnits="userSpaceOnUse" x1="1.98" y1="784.6123" x2="26.2101" y2="770.623" gradientTransform="matrix(21.8571 0 0 21.8571 -2.0895 -16600.5293)">
    //         <stop offset="0.1682" style="stop-color:#f1f1f1;stop-opacity:0"></stop>
    //         <stop offset="0.7502" style="stop-color:#f1f1f1"></stop>
    //         <stop offset="1" style="stop-color:#f1f1f1"></stop>
    //     </linearGradient>
    //     <path style="transform-origin: center center;" fill="url(#goldplay-pause-loading-gradient)" d="M306,133.714c144.257,0,262.286,118.028,262.286,262.286c0,144.257-118.029,262.286-262.286,262.286
    //       C161.743,658.286,43.714,540.257,43.714,396C43.714,251.743,161.743,133.714,306,133.714 M306,90C137.7,90,0,227.7,0,396
    //       s137.7,306,306,306s306-137.7,306-306S474.3,90,306,90L306,90z">
    //         <animateTransform attributeName="transform" attributeType="XML" type="rotate" from="0" to="360" dur=".8s" repeatCount="indefinite" />
    //     </path>
    //     <g>
    //         <g>
    //             <path fill="#f1f1f1" d="M229.5,514.028L229.5,514.028c-13.114,0-21.857-8.742-21.857-21.856V295.457
    //             c0-10.929,8.743-21.857,21.857-21.857l0,0c10.929,0,21.857,8.743,21.857,21.857v196.715
    //             C251.357,503.1,242.614,514.028,229.5,514.028z"></path>
    //             <path fill="#f1f1f1" d="M229.5,273.6c-13.114,0-21.857,8.743-21.857,21.857v196.715c0,10.928,8.743,21.856,21.857,21.856
    //             s21.857-10.929,21.857-21.856V295.457C251.357,282.343,242.614,273.6,229.5,273.6L229.5,273.6z"></path>
    //         </g>
    //         <g>
    //             <path fill="#f1f1f1" d="M382.5,518.4L382.5,518.4c-13.114,0-21.857-8.743-21.857-21.857V299.829
    //             c0-10.929,8.743-21.857,21.857-21.857l0,0c10.929,0,21.857,8.743,21.857,21.857v196.714
    //             C404.357,509.657,395.614,518.4,382.5,518.4z"></path>
    //             <path fill="#f1f1f1" d="M382.5,277.972c-10.929,0-21.857,8.743-21.857,21.857v196.714c0,10.929,10.929,21.857,21.857,21.857
    //             s21.857-10.929,21.857-21.857V299.829C404.357,288.9,393.429,277.972,382.5,277.972L382.5,277.972z"></path>
    //         </g>
    //     </g>
    // </svg>
    // </gp-button>
    // `
    value: function watch() {
      if (this.data.status === 'pauseloading') {
        this.data.pauseHide = 'none';
        this.data.pauseLoadingHide = 'inline-block';
        this.data.title = 'loading';
        this.data.icon = PAUSE_LOADING_ICON;
      } else if (this.data.status === 'pause') {
        this.data.pauseHide = 'inline-block';
        this.data.pauseLoadingHide = 'none';
        this.data.title = 'pause';
        this.data.icon = PAUSE_ICON;
      }
    }
  }]);

  function PauseButton() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, PauseButton);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(function (data, create) {
      return create(_templateObject2(), 'title', 'status', 'icon|html');
    }));

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {
      title: 'pause',
      pauseHide: '',
      pauseLoadingHide: 'none',
      icon: PAUSE_ICON,
      // pause | pauseloading | ''
      status: '',
      display: ''
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _this.options = options;
    Object.assign(_this.data, options.data);

    _this.init();

    return _this;
  }

  return PauseButton;
}(base_BaseComponent);

/* harmony default export */ var control_PauseButton = (PauseButton_PauseButton);
// CONCATENATED MODULE: ../src/components/control/ReplayButton.js








function ReplayButton_templateObject() {
  var data = taggedTemplateLiteral_default()(["\n  <gp-button class=\"goldplay__control--replay\" title=\"", "\" data-display=\"", "\">\n  <svg version=\"1.0\" xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"28px\" height=\"28px\" viewBox=\"0 0 245.000000 206.000000\"\n  preserveAspectRatio=\"xMidYMid meet\">\n <g transform=\"translate(0.000000,206.000000) scale(0.100000,-0.100000)\"\n fill=\"#f1f1f1\" stroke=\"1\">\n <path d=\"M1250 2046 c-286 -55 -525 -211 -681 -445 -91 -136 -152 -302 -167\n -453 -12 -119 3 -108 -143 -109 -70 -1 -156 -4 -192 -8 l-65 -6 262 -265 262\n -265 266 265 265 265 -62 6 c-35 4 -123 7 -197 8 l-134 1 7 69 c26 284 232\n 543 504 635 201 69 404 53 596 -47 62 -32 103 -63 177 -137 83 -83 102 -108\n 142 -190 63 -130 77 -193 77 -340 0 -178 -37 -298 -134 -435 -91 -126 -220\n -224 -369 -278 -72 -26 -99 -31 -218 -35 -117 -4 -146 -1 -215 17 -104 29\n -205 79 -283 142 l-63 52 -89 -89 c-49 -49 -89 -96 -89 -106 0 -24 154 -136\n 253 -185 89 -44 177 -74 272 -95 84 -17 303 -15 391 5 403 91 691 371 795 772\n 19 76 23 114 22 240 0 129 -4 164 -27 249 -99 377 -406 673 -778 751 -104 22\n -297 28 -385 11z\"/>\n <path d=\"M1227 1418 c-9 -68 -7 -695 2 -770 l6 -57 240 200 c132 110 251 210\n 264 223 l23 24 -257 213 c-141 118 -260 215 -264 217 -5 1 -11 -21 -14 -50z\"/>\n </g>\n </svg>\n  </gp-button>\n  "]);

  ReplayButton_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

function ReplayButton_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (ReplayButton_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function ReplayButton_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: ReplayButton
 * @author: Jarry
 * @file: ReplayButton.js
 */


var ReplayButton_ReplayButton = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(ReplayButton, _BaseComponent);

  var _super = ReplayButton_createSuper(ReplayButton);

  function ReplayButton() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, ReplayButton);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(ReplayButton_templateObject(), 'title', 'display'));

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {
      title: 'replay',
      display: '',
      replay: '->'
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _this.options = options;
    Object.assign(_this.data, options.data);

    _this.init();

    return _this;
  }

  return ReplayButton;
}(base_BaseComponent);

/* harmony default export */ var control_ReplayButton = (ReplayButton_ReplayButton);
// CONCATENATED MODULE: ../src/components/volume/VolumeBar.js









function _templateObject3() {
  var data = taggedTemplateLiteral_default()(["\n  <gp-volume class=\"goldplay__volume-bar\">\n    <gp-overbox class=\"goldplay-hoverbox goldplay__volume-bar--handle\">\n      <span class=\"goldplay__volume-bar--precent\">", "</span>\n      <span class=\"goldplay__volume-bar--rod ", "\" title=\"adjust volume\"></span>\n      <span class=\"goldplay__volume-bar--size\">&nbsp;</span>\n      <span class=\"goldplay__volume-bar--column\">&nbsp;</span>\n    </gp-overbox>\n    <gp-button class=\"goldplay__volume-bar--audio ", "\" title=\"", "\" data-mute=\"", "\" data-volume-size=\"", "\"  data-last-volume=\"", "\">\n    ", "\n    </gp-button>\n  </gp-volume>\n  "]);

  _templateObject3 = function _templateObject3() {
    return data;
  };

  return data;
}

function VolumeBar_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (VolumeBar_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function VolumeBar_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

function VolumeBar_templateObject2() {
  var data = taggedTemplateLiteral_default()(["\n<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"display:", "\" width=\"20px\" height=\"20px\" viewBox=\"0 0 24 24\" style=\"margin-left: -5px;\">\n<path d=\"M12.2 13.914v6.678a.5.5 0 0 1-.825.38L5.2 15.679H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h2.2l.412-.353-2.558-2.558a.5.5 0 0 1 0-.707l.707-.707a.5.5 0 0 1 .707 0l16.849 16.849a.5.5 0 0 1 0 .707l-.707.707a.5.5 0 0 1-.707 0l-2.386-2.386a10 10 0 0 1-2.33 1.422c-.526.229-.583.284-.987.377v-2.375l.007-.003a8.332 8.332 0 0 0 1.717-1.014l-1.67-1.669a5.251 5.251 0 0 1-.054.034v-.089l-2-2zM8.373 4.96l3.002-2.572a.5.5 0 0 1 .825.38v6.019L8.373 4.959zm9.867 9.867c.48-.99.76-2.115.76-3.347 0-3.418-2.148-6.014-4.793-7.173a4.11 4.11 0 0 0-.007-.003V2c.027.006.054.012.082.02.852.221 1.274.453 1.436.535A10 10 0 0 1 21.2 11.48a9.954 9.954 0 0 1-1.326 4.98l-1.634-1.633zm-1.766-1.766L14.2 10.786V7.057a5.247 5.247 0 0 1 2.274 6.003z\" fill=\"#f1f1f1\"></path>\n</svg>\n"]);

  VolumeBar_templateObject2 = function _templateObject2() {
    return data;
  };

  return data;
}

function VolumeBar_templateObject() {
  var data = taggedTemplateLiteral_default()(["\n<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"display:", "\" width=\"20px\" height=\"20px\" viewBox=\"0 0 24 24\" style=\"margin-left: -5px;\">\n<path d=\"M5.2 7.68l6.175-5.293a.5.5 0 0 1 .825.38v17.825a.5.5 0 0 1-.825.38L5.2 15.679H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h2.2zm9 13.35v-2.375l.007-.003C16.852 17.493 19 14.897 19 11.479s-2.148-6.014-4.793-7.173a4.11 4.11 0 0 0-.007-.003V2c.027.006.054.012.082.02.852.221 1.274.453 1.436.535A10 10 0 0 1 21.2 11.48c0 4.106-2.474 7.633-6.013 9.174-.526.229-.583.284-.987.377zm0-13.973c1.5.925 2.5 2.582 2.5 4.473 0 1.892-1 3.55-2.5 4.473V7.057z\" fill=\"#f1f1f1\"></path>\n</svg>\n"]);

  VolumeBar_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

/**
 * @copyright: Copyright (C) 2019
 * @file VolumeBar.js
 * @desc
 * VolumeBar
 * @see
 * @author Jarry
 */






var AUDIO_ON_ICON = toolkit_Template.create(VolumeBar_templateObject(), 'audioOnHide');
var AUDIO_OFF_ICON = toolkit_Template.create(VolumeBar_templateObject2(), 'audioOffHide');

var VolumeBar_VolumeBar = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(VolumeBar, _BaseComponent);

  var _super = VolumeBar_createSuper(VolumeBar);

  function VolumeBar() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, VolumeBar);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(_templateObject3(), 'dataPrecent', 'volumeBarRodHoverCss', 'audioOffClass', 'title', 'dataMute', 'dataVolumeSize', 'dataLastVolume', 'icon|html'));

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {
      audioONHide: '',
      audioOffHide: '',
      audioOffClass: '',
      dataVolumeSize: '',
      dataPrecent: '',
      dataLastVolume: '',
      dataMute: '',
      volumeBarRodHoverCss: '',
      icon: AUDIO_ON_ICON,
      title: 'turn off'
    });

    _this.options = options;
    Object.assign(_this.data, options.data);

    _this.init();

    return _this;
  }

  createClass_default()(VolumeBar, [{
    key: "watch",
    value: function watch() {
      this.data.dataPrecent = Math.floor(this.data.dataVolumeSize * 100);

      if (this.data.audioOffClass !== '') {
        this.data.dataMute = 'true';
        this.data.audioOffHide = 'inline-block';
        this.data.audioOnHide = 'none';
        this.data.icon = AUDIO_OFF_ICON;
        this.data.title = 'turn on';
      } else {
        this.data.dataMute = '';
        this.data.audioOffHide = 'none';
        this.data.audioOnHide = 'inline-block';
        this.data.icon = AUDIO_ON_ICON;
        this.data.title = 'turn off';
      }
    }
  }, {
    key: "initProps",
    value: function initProps() {
      var $volumeBar = this.element;
      var cssName = this.options.cssName;
      this.INIT_VOLUME_SIZE = this.options.player.defaultVolumeSize === undefined ? 0.50 : this.options.player.defaultVolumeSize;
      this.$volumeBarHandle = $volumeBar.querySelector('.' + cssName.volumeBarHandle);
      this.$volumeBarRod = $volumeBar.querySelector('.' + cssName.volumeBarRod);
      this.$volumeBarAudio = $volumeBar.querySelector('.' + cssName.volumeBarAudio);
      this.$volumeBarSize = $volumeBar.querySelector('.' + cssName.volumeBarSize);
      this.$volumeBarColumn = $volumeBar.querySelector('.' + cssName.volumeBarColumn);
      this.volumeBarColumnHeight = this.$volumeBarColumn.offsetHeight;
      this.volumeBarColumnTop = this.$volumeBarColumn.offsetTop;
      this.volumeBarRodHeight = this.$volumeBarRod.offsetHeight;
      this.volumeBarRodHeightHalf = this.volumeBarRodHeight / 2;
      this.volumeBarColumnRealTop = this.volumeBarColumnTop + this.volumeBarRodHeightHalf;
      this.volumeBarColumnMaxHeight = this.volumeBarColumnHeight - this.volumeBarRodHeight;
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      var $container = this.options.$controlBarContainer;
      var cssName = this.options.cssName;
      toolkit_Delegator($container).on('mouseover', '.' + cssName.volumeBar, function () {
        clearTimeout(volumeBarHidetimer);

        _this2.showVolumeBarHandle();
      });
      toolkit_Delegator($container).on('mousewheel', '.' + cssName.volumeBarHandle, function (evt) {
        var volumeSize = evt.wheelDelta / 500;
        volumeSize = _this2.data.dataVolumeSize + volumeSize;

        _this2.setVolumeSize(volumeSize);

        evt.preventDefault();
        evt.stopPropagation();
        return;
      });
      toolkit_Delegator($container).on('click', ['.' + cssName.volumeBarColumn, '.' + cssName.volumeBarSize], function (evt) {
        var volumeSize = 0;

        if (evt.target === _this2.$volumeBarColumn) {
          volumeSize = (_this2.$volumeBarColumn.offsetHeight - evt.offsetY) / evt.target.offsetHeight;
        } else if (evt.target === _this2.$volumeBarSize) {
          volumeSize = _this2.$volumeBarColumn.offsetHeight - evt.target.offsetHeight + evt.offsetY;
          volumeSize = _this2.$volumeBarColumn.offsetHeight - volumeSize;
          volumeSize = volumeSize / _this2.$volumeBarColumn.offsetHeight;
        }

        _this2.setVolumeSize(volumeSize);

        return false;
      });
      toolkit_Delegator($container).on('click', '.' + cssName.volumeBarAudio, function (evt) {
        if (_this2.$volumeBarAudio.classList.contains(cssName.volumeBarAudioOff)) {
          _this2.setAudioOn(evt.offsetY);
        } else {
          _this2.setAudioOff(evt.offsetY);
        }

        return false;
      });
      var volumeBarHidetimer;

      var _inHandleScope = function _inHandleScope(evt) {
        var $bar = _this2.element;
        var scope = {
          y: $bar.offsetTop + _this2.$volumeBarHandle.offsetTop,
          x: $bar.offsetLeft
        };
        scope.width = $bar.offsetWidth;
        scope.height = _this2.$volumeBarHandle.offsetHeight;

        if (evt.pageX > scope.x && evt.pageX < scope.x + scope.width && evt.pageY > scope.y && evt.pageY < scope.y + scope.height) {
          return true;
        } else {
          return false;
        }
      };

      toolkit_Delegator($container).on('mouseout', '.' + cssName.volumeBar, function (evt) {
        volumeBarHidetimer = setTimeout(function () {
          if (!_inHandleScope(evt)) {
            _this2.hideVolumeBarHandle();
          } else {
            clearTimeout(volumeBarHidetimer);
          }
        }, Config["c" /* Config */].hideBarBoxTime);
      });
      this.volumeDragEvent = toolkit_Dragger(this.$volumeBarRod, {
        $container: this.element,
        type: 'vertical',
        scope: {
          top: this.volumeBarColumnTop,
          right: 0,
          bottom: this.volumeBarColumnTop + this.volumeBarColumnHeight,
          left: 0
        },
        onStart: function onStart() {
          _this2.data.volumeBarRodHoverCss = _this2.options.cssName.volumeBarRodHover;
        },
        onDrag: function onDrag(offsetX, offsetY) {
          offsetY -= 1;

          _this2.dragHandle(offsetY);
        },
        onRelease: function onRelease() {
          _this2.data.volumeBarRodHoverCss = '';
        }
      });
    }
  }, {
    key: "hideVolumeBarHandle",
    value: function hideVolumeBarHandle() {
      this.$volumeBarHandle.style.visibility = 'hidden';
    }
  }, {
    key: "showVolumeBarHandle",
    value: function showVolumeBarHandle() {
      this.$volumeBarHandle.style.visibility = 'visible';
    }
  }, {
    key: "getVolume",
    value: function getVolume() {
      var volumeSize = (this.$volumeBarSize.offsetHeight - this.volumeBarRodHeight) / this.volumeBarColumnMaxHeight;
      volumeSize = Math.min(volumeSize, 1);
      volumeSize = Math.max(volumeSize, 0);
      return volumeSize.toFixed(2);
    }
  }, {
    key: "setVolume",
    value: function setVolume(value) {
      this.data.dataVolumeSize = Number(value);
      this.events.emit(EventsConfig.PlayerOnVolume, value);
    }
  }, {
    key: "initVolumeSize",
    value: function initVolumeSize() {
      this.data.dataLastVolume = this.INIT_VOLUME_SIZE;
      this.setAudioOn();
    }
  }, {
    key: "setAudioOn",
    value: function setAudioOn() {
      var volume = this.data.dataLastVolume || 0;
      this.setVolume(volume);
      var volumeSize = parseFloat(volume, 10);
      var volumeHeight = Math.floor(volumeSize * this.volumeBarColumnMaxHeight);
      var volumeSizeTop = this.volumeBarColumnTop + (this.volumeBarColumnMaxHeight - volumeHeight);
      this.$volumeBarSize.style.marginTop = volumeSizeTop + 'px';
      this.$volumeBarSize.style.height = volumeHeight + this.volumeBarRodHeight + 'px';
      this.$volumeBarRod.style.top = volumeSizeTop + 'px';
      this.data.audioOffClass = '';
    }
  }, {
    key: "setAudioOff",
    value: function setAudioOff() {
      this.setVolume(0);
      this.data.audioOffClass = this.options.cssName.volumeBarAudioOff;
      var volumeSize = this.getVolume();

      if (volumeSize > 0) {
        this.data.dataLastVolume = volumeSize;
      }

      this.$volumeBarSize.style.height = this.volumeBarRodHeight + 'px';
      this.$volumeBarSize.style.marginTop = this.volumeBarColumnRealTop - this.volumeBarRodHeightHalf + this.volumeBarColumnMaxHeight + 'px';
      this.$volumeBarRod.style.top = this.volumeBarColumnRealTop + this.volumeBarColumnMaxHeight - this.volumeBarRodHeightHalf + 'px';
    }
  }, {
    key: "dragHandle",
    value: function dragHandle(offsetY) {
      this.$volumeBarSize.style.marginTop = offsetY + 1 + 'px';
      this.$volumeBarSize.style.height = this.volumeBarColumnHeight - offsetY + this.volumeBarRodHeight + 'px';
      var volumeSize = this.getVolume();

      if (volumeSize <= 0) {
        this.setAudioOff(offsetY);
      } else if (this.data.dataMute == 'true') {
        this.setAudioOn(offsetY);
      }

      this.setVolume(volumeSize);
    }
  }, {
    key: "setVolumeSize",
    value: function setVolumeSize(volumeSize) {
      volumeSize = volumeSize.toFixed(2);

      if (volumeSize >= 1) {
        volumeSize = 1;
      } else if (volumeSize < 0.001) {
        volumeSize = 0;
      }

      if (volumeSize !== this.data.dataVolumeSize) {
        this.setVolume(volumeSize);
        var totalSize = this.volumeBarColumnMaxHeight;
        var offsetY = totalSize - volumeSize * totalSize;
        var marginTop = offsetY + this.volumeBarColumnTop;
        this.$volumeBarSize.style.marginTop = marginTop + 'px';
        this.$volumeBarSize.style.height = volumeSize * totalSize + this.volumeBarRodHeight + 'px';
        this.$volumeBarRod.style.top = marginTop + 'px';

        if (volumeSize <= 0) {
          this.data.audioOffClass = this.options.cssName.volumeBarAudioOff;
        } else if (this.data.dataMute == 'true') {
          this.data.audioOffClass = '';
        }
      }
    }
  }]);

  return VolumeBar;
}(base_BaseComponent);

/* harmony default export */ var volume_VolumeBar = (VolumeBar_VolumeBar);
// CONCATENATED MODULE: ../src/components/tips/WaitingBar.js









function WaitingBar_templateObject() {
  var data = taggedTemplateLiteral_default()(["\n  <gp-wait class=\"goldplay-tip goldplay__waiting-bar\" title=\"", "\" data-status=\"", "\">\n    <span class=\"goldplay__waiting-bar--icon\">\n    <svg width=\"60px\" height=\"60px\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" preserveAspectRatio=\"xMidYMid\" style=\"background: none;opacity:0.8\">\n    <circle cx=\"50\" cy=\"50\" fill=\"none\" stroke-linecap=\"round\" r=\"40\" stroke-width=\"8\" stroke=\"#f6f6f6\" stroke-dasharray=\"62.83185307179586 62.83185307179586\" transform=\"rotate(17.8841 50 50)\">\n    <animateTransform attributeName=\"transform\" type=\"rotate\" calcMode=\"linear\" values=\"0 50 50;360 50 50\" keyTimes=\"0;1\" dur=\"0.7s\" begin=\"0s\" repeatCount=\"indefinite\">\n    </animateTransform>\n    </circle>\n    </svg>\n  </span>\n  <gp-speed class=\"goldplay__waiting-bar--speed\">", "</gp-speed>\n  </gp-wait>\n  "]);

  WaitingBar_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

function WaitingBar_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (WaitingBar_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function WaitingBar_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @file WaitingBar.js
 * @desc
 * WaitingBar
 * @see
 * @author Jarry
 */



/* spinner loading */
// template = this.createTemplate`
//   <gp-wait class="goldplay-tip goldplay__waiting-bar" title="${'title'}" data-display="${'display'}">
//   <svg width="80px"  height="80px"  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid" style="background: none;"><g transform="rotate(0 50 50)">
//   <rect x="47" y="24" rx="9.4" ry="4.8" width="6" height="12" fill="#f9f9f9">
//     <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.9166666666666666s" repeatCount="indefinite"></animate>
//   </rect>
// </g><g transform="rotate(30 50 50)">
//   <rect x="47" y="24" rx="9.4" ry="4.8" width="6" height="12" fill="#f9f9f9">
//     <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.8333333333333334s" repeatCount="indefinite"></animate>
//   </rect>
// </g><g transform="rotate(60 50 50)">
//   <rect x="47" y="24" rx="9.4" ry="4.8" width="6" height="12" fill="#f9f9f9">
//     <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.75s" repeatCount="indefinite"></animate>
//   </rect>
// </g><g transform="rotate(90 50 50)">
//   <rect x="47" y="24" rx="9.4" ry="4.8" width="6" height="12" fill="#f9f9f9">
//     <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.6666666666666666s" repeatCount="indefinite"></animate>
//   </rect>
// </g><g transform="rotate(120 50 50)">
//   <rect x="47" y="24" rx="9.4" ry="4.8" width="6" height="12" fill="#f9f9f9">
//     <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.5833333333333334s" repeatCount="indefinite"></animate>
//   </rect>
// </g><g transform="rotate(150 50 50)">
//   <rect x="47" y="24" rx="9.4" ry="4.8" width="6" height="12" fill="#f9f9f9">
//     <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.5s" repeatCount="indefinite"></animate>
//   </rect>
// </g><g transform="rotate(180 50 50)">
//   <rect x="47" y="24" rx="9.4" ry="4.8" width="6" height="12" fill="#f9f9f9">
//     <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.4166666666666667s" repeatCount="indefinite"></animate>
//   </rect>
// </g><g transform="rotate(210 50 50)">
//   <rect x="47" y="24" rx="9.4" ry="4.8" width="6" height="12" fill="#f9f9f9">
//     <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.3333333333333333s" repeatCount="indefinite"></animate>
//   </rect>
// </g><g transform="rotate(240 50 50)">
//   <rect x="47" y="24" rx="9.4" ry="4.8" width="6" height="12" fill="#f9f9f9">
//     <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.25s" repeatCount="indefinite"></animate>
//   </rect>
// </g><g transform="rotate(270 50 50)">
//   <rect x="47" y="24" rx="9.4" ry="4.8" width="6" height="12" fill="#f9f9f9">
//     <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.16666666666666666s" repeatCount="indefinite"></animate>
//   </rect>
// </g><g transform="rotate(300 50 50)">
//   <rect x="47" y="24" rx="9.4" ry="4.8" width="6" height="12" fill="#f9f9f9">
//     <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="-0.08333333333333333s" repeatCount="indefinite"></animate>
//   </rect>
// </g><g transform="rotate(330 50 50)">
//   <rect x="47" y="24" rx="9.4" ry="4.8" width="6" height="12" fill="#f9f9f9">
//     <animate attributeName="opacity" values="1;0" keyTimes="0;1" dur="1s" begin="0s" repeatCount="indefinite"></animate>
//   </rect>
// </g></svg>
//   </gp-wait>
//   `

/* rolling loading */
// template = this.createTemplate`
// <gp-wait class="goldplay-tip goldplay__waiting-bar" title="${'title'}" data-display="${'display'}">
// <svg width="50px"  height="50px"  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid" style="background: none;"><circle cx="50" cy="50" fill="none" stroke="#f9f9f9" stroke-width="10" r="35" stroke-dasharray="164.93361431346415 56.97787143782138" transform="rotate(257.903 50 50)"><animateTransform attributeName="transform" type="rotate" calcMode="linear" values="0 50 50;360 50 50" keyTimes="0;1" dur="1s" begin="0s" repeatCount="indefinite"></animateTransform></circle></svg>
// </gp-wait>
// `

var WaitingBar_WaitingBar = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(WaitingBar, _BaseComponent);

  var _super = WaitingBar_createSuper(WaitingBar);

  function WaitingBar() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, WaitingBar);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(WaitingBar_templateObject(), 'title', 'status', 'speed'));

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {
      title: 'waiting',
      speed: '',
      status: '',
      display: 'show'
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _this.options = options;
    Object.assign(_this.data, options.data);

    _this.init();

    return _this;
  }

  createClass_default()(WaitingBar, [{
    key: "initProps",
    value: function initProps() {}
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      this.events.on(EventsConfig.LoaderUpdateSpeed, function (data) {
        if (_this2.data.display === 'show') {
          _this2.data.speed = sizeFormat.formatBytes(data.speed) + ' /s';
        }
      });
    }
  }, {
    key: "showWaiting",
    value: function showWaiting() {
      var cssName = this.options.cssName;
      var $box = this.options.$screenContainer;

      if (!$box.querySelector('.' + cssName.waitingBar)) {
        $box.prepend(this.element);
      }

      this.data.display = 'show';
      this.show();
      this.resetPosition();
    }
  }, {
    key: "hideWaiting",
    value: function hideWaiting() {
      var cssName = this.options.cssName;
      var $box = this.options.$screenContainer;

      if ($box.querySelector('.' + cssName.waitingBar)) {
        this.data.display = 'hide';
        this.data.speed = 'Loading...';
        this.hide();
      }
    }
  }]);

  return WaitingBar;
}(base_BaseComponent);

/* harmony default export */ var tips_WaitingBar = (WaitingBar_WaitingBar);
// CONCATENATED MODULE: ../src/components/tips/AlertBox.js









function AlertBox_templateObject() {
  var data = taggedTemplateLiteral_default()(["\n  <gp-alert class=\"goldplay-tip goldplay__alter-box\" title=\"", "\" data-display=\"", "\">\n  <em title=\"close\" class=\"goldplay__alter--close\">\n    <svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" style=\"background:none;opacity:0.6\" xml:space=\"preserve\" width=\"20px\" height=\"20px\" viewBox=\"0 0 496.158 496.158\">\n    <path style=\"fill:#ff3300;\" d=\"M496.158,248.085c0-137.021-111.07-248.082-248.076-248.082C111.07,0.003,0,111.063,0,248.085\n    c0,137.002,111.07,248.07,248.082,248.07C385.088,496.155,496.158,385.087,496.158,248.085z\"/>\n    <path style=\"fill:#FFFFFF;\" d=\"M277.042,248.082l72.528-84.196c7.91-9.182,6.876-23.041-2.31-30.951\n    c-9.172-7.904-23.032-6.876-30.947,2.306l-68.236,79.212l-68.229-79.212c-7.91-9.188-21.771-10.216-30.954-2.306\n    c-9.186,7.91-10.214,21.77-2.304,30.951l72.522,84.196l-72.522,84.192c-7.91,9.182-6.882,23.041,2.304,30.951\n    c4.143,3.569,9.241,5.318,14.316,5.318c6.161,0,12.294-2.586,16.638-7.624l68.229-79.212l68.236,79.212\n    c4.338,5.041,10.47,7.624,16.637,7.624c5.069,0,10.168-1.749,14.311-5.318c9.186-7.91,10.22-21.77,2.31-30.951L277.042,248.082z\"/>\n    </svg>\n  </em>\n  <span class=\"goldplay__alter--warn\">\n    <svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\"\n    width=\"30\" height=\"30\" viewBox=\"0 0 512 512\" style=\"enable-background:new 0 0 512 512;\" xml:space=\"preserve\">\n    <path style=\"fill:#495A79;\" d=\"M501.461,383.799L320.501,51.401C306.7,28.6,282.7,14.8,256,14.8s-50.7,13.8-64.501,36.601\n      L10.539,383.799C-3.259,407.501-3.56,435.701,9.941,459.4c13.499,23.699,37.798,37.8,65.099,37.8h361.92\n      c27.301,0,51.601-14.101,65.099-37.8C515.56,435.701,515.259,407.501,501.461,383.799z\"/>\n    <path style=\"fill:#42516D;\" d=\"M502.059,459.4c-13.499,23.699-37.798,37.8-65.099,37.8H256V14.8c26.7,0,50.7,13.801,64.501,36.601\n      L501.461,383.8C515.259,407.501,515.56,435.701,502.059,459.4z\"/>\n    <path style=\"fill:#FFDE33;\" d=\"M475.661,399.1L294.699,66.699C286.601,52.9,271.901,44.8,256,44.8s-30.601,8.101-38.699,21.899\n      L36.339,399.1c-8.399,14.101-8.399,31.199-0.298,45.3c8.099,14.399,22.798,22.8,39,22.8h361.92c16.201,0,30.901-8.401,39-22.8\n      C484.06,430.299,484.06,413.201,475.661,399.1z\"/>\n    <path style=\"fill:#FFBC33;\" d=\"M475.96,444.4c-8.099,14.399-22.798,22.8-39,22.8H256V44.8c15.901,0,30.601,8.101,38.699,21.899\n      L475.661,399.1C484.06,413.201,484.06,430.299,475.96,444.4z\"/>\n    <g>\n      <path style=\"fill:#495A79;\" d=\"M256,437.2c-16.538,0-30-13.462-30-30s13.462-30,30-30s30,13.462,30,30S272.538,437.2,256,437.2z\"/>\n      <path style=\"fill:#495A79;\" d=\"M286,317.2c0,16.538-13.462,30-30,30s-30-13.462-30-30v-150c0-16.538,13.462-30,30-30\n        s30,13.462,30,30V317.2z\"/>\n    </g>\n    <g>\n      <path style=\"fill:#42516D;\" d=\"M286,407.2c0-16.538-13.462-30-30-30v60C272.538,437.2,286,423.738,286,407.2z\"/>\n      <path style=\"fill:#42516D;\" d=\"M286,317.2v-150c0-16.538-13.462-30-30-30v210C272.538,347.2,286,333.738,286,317.2z\"/>\n    </g>\n    </svg>\n  </span>\n  <gp-content class=\"goldplay__alter--content\">", "</gp-content>\n  </gp-alert>\n  "]);

  AlertBox_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

function AlertBox_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (AlertBox_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function AlertBox_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: AlertBox.js
 * @author: Jarry
 * @file: AlertBox
 */



var AlertBox_AlertBox = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(AlertBox, _BaseComponent);

  var _super = AlertBox_createSuper(AlertBox);

  function AlertBox() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, AlertBox);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(AlertBox_templateObject(), 'title', 'display', 'content|trim'));

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {
      title: 'alert',
      display: 'default',
      content: ""
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _this.options = options;
    Object.assign(_this.data, options.data);

    _this.init();

    return _this;
  }

  createClass_default()(AlertBox, [{
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      var $container = this.options.$screenContainer;
      var cssName = this.options.cssName;
      toolkit_Delegator($container).on('click', '.' + cssName.alertClose, function () {
        _this2.hide();
      });
    }
  }, {
    key: "afterWatch",
    value: function afterWatch() {
      if (this.data.display === 'show') {
        this.resetPosition();
      }
    }
  }, {
    key: "showBox",
    value: function showBox() {
      var cssName = this.options.cssName;
      var $box = this.options.$screenContainer;

      if (!$box.querySelector('.' + cssName.alertBox)) {
        $box.prepend(this.element);
      }

      this.data.display = 'show';
      this.show();
    }
  }, {
    key: "hideBox",
    value: function hideBox() {
      var cssName = this.options.cssName;
      var $box = this.options.$screenContainer;

      if ($box.querySelector('.' + cssName.alertBox)) {
        this.data.display = 'hide';
        this.hide();
      }
    }
  }, {
    key: "show",
    value: function show() {
      this.element.style.opacity = 1;
      this.element.style.display = 'inline-block';
      this.resetPosition();
    }
  }, {
    key: "hide",
    value: function hide() {
      this.element.style.opacity = 0;
      this.element.style.display = 'none';
    }
  }]);

  return AlertBox;
}(base_BaseComponent);

/* harmony default export */ var tips_AlertBox = (AlertBox_AlertBox);
// CONCATENATED MODULE: ../src/components/timer/Timer.js









function Timer_templateObject() {
  var data = taggedTemplateLiteral_default()(["\n  <gp-time class=\"goldplay__control--timer\">\n  <span gid=\"time\" class=\"goldplay__control--timer-play\">", "</span>\n  <span gid=\"slash\">", "</span>\n  <span gid=\"total-time\" class=\"goldplay__control--timer-total\">", "</span>\n  </gp-time>\n  "]);

  Timer_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

function Timer_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (Timer_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function Timer_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: Timer
 * @author: Jarry
 * @file: Timer.js
 */




var Timer_Timer = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(Timer, _BaseComponent);

  var _super = Timer_createSuper(Timer);

  function Timer() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, Timer);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(Timer_templateObject(), 'time', 'slash', 'totalTime'));

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {
      time: '00:00',
      totalTime: '',
      slash: '/'
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _this.options = options;
    Object.assign(_this.data, options.data);

    _this.init();

    return _this;
  }

  createClass_default()(Timer, [{
    key: "setTotalTime",
    value: function setTotalTime(data) {
      var source = data.sourceData;
      this.data.totalTime = timeFormat.formatHHMMSS(source.duration);
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      this.events.on(EventsConfig.LoaderPlayListLoaded, function (loader) {
        _this2.setTotalTime(loader.loadData);
      });
    }
  }, {
    key: "updateTime",
    value: function updateTime(second) {
      this.element.querySelector('[gid="time"]').innerHTML = second;
    }
  }, {
    key: "updateTotalTime",
    value: function updateTotalTime(second) {
      this.element.querySelector('[gid="total-time"]').innerHTML = second;
    }
  }]);

  return Timer;
}(base_BaseComponent);

/* harmony default export */ var timer_Timer = (Timer_Timer);
// CONCATENATED MODULE: ../src/components/speed/SpeedBar.js









function SpeedBar_templateObject() {
  var data = taggedTemplateLiteral_default()(["\n  <gp-speed class=\"goldplay__speed-bar\" title=\"", "\">\n  <gp-overbox class=\"goldplay-hoverbox goldplay__speed-bar--box\">\n  ", "\n  </gp-overbox>\n  <gp-button class=\"goldplay__speed-bar--link\">\n  ", "\n  </gp-button>\n  </gp-speed>\n  "]);

  SpeedBar_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

function SpeedBar_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (SpeedBar_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function SpeedBar_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

function SpeedBar_createForOfIteratorHelper(o) { if (typeof Symbol === "undefined" || o[Symbol.iterator] == null) { if (Array.isArray(o) || (o = SpeedBar_unsupportedIterableToArray(o))) { var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var it, normalCompletion = true, didErr = false, err; return { s: function s() { it = o[Symbol.iterator](); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }

function SpeedBar_unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return SpeedBar_arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(n); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return SpeedBar_arrayLikeToArray(o, minLen); }

function SpeedBar_arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

/**
 * @copyright: Copyright (C) 2019
 * @desc: SpeedBar
 * @author: Jarry
 * @file: SpeedBar.js
 */





var makeSpeedListHTML = function makeSpeedListHTML(data) {
  if (!data) {
    return;
  }

  var html = ['<ul>'];

  var _iterator = SpeedBar_createForOfIteratorHelper(data),
      _step;

  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var item = _step.value;
      var selectedClass = '';
      var selectedHTML = '';

      if (item.selected) {
        selectedClass = 'gp-selected';
        selectedHTML = " selected=".concat(item.selected);
      }

      html.push("\n    <li class=\"".concat(selectedClass, "\" gp-node-li value=\"").concat(item.value, "\" ").concat(selectedHTML, ">").concat(item.name, "</li>\n    "));
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }

  html.push('</ul>');
  return html.join('');
};

var SpeedBar_SpeedBar = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(SpeedBar, _BaseComponent);

  var _super = SpeedBar_createSuper(SpeedBar);

  function SpeedBar() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, SpeedBar);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(SpeedBar_templateObject(), 'title', 'speedListHTML|html', 'currentSpeedName'));

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {
      title: 'speed',
      currentSpeed: 1.0,
      speedList: null,
      currentSpeedName: '倍速',
      speedListHTML: ''
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _this.options = options;
    _this.speedList = _this.options.player.options.speedList || Config["c" /* Config */].speedList;

    _this.updateSpeedListHTML();

    Object.assign(_this.data, options.data);

    _this.init();

    _this.initProps();

    _this.showHideBar();

    return _this;
  }

  createClass_default()(SpeedBar, [{
    key: "initProps",
    value: function initProps() {
      var cssName = this.options.cssName;
      this.$barBox = this.element.querySelector('.' + cssName.speedBarBox);
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      var cssName = this.options.cssName;
      var $container = this.options.$controlBarContainer;
      toolkit_Delegator($container).on('mouseover', '.' + cssName.speedBar, function () {
        clearTimeout(boxHidetimer);

        _this2.showBarBoxHandle();
      });

      var _inBoxScope = function _inBoxScope(evt) {
        var $bar = _this2.element;
        var scope = {
          y: _this2.$barBox.offsetTop,
          x: $bar.offsetLeft
        };
        scope.width = $bar.offsetWidth;
        scope.height = _this2.$barBox.offsetHeight;

        if (evt.pageX > scope.x && evt.pageX < scope.x + scope.width && evt.pageY > scope.y && evt.pageY < scope.y + scope.height) {
          return true;
        } else {
          return false;
        }
      };

      var boxHidetimer;
      toolkit_Delegator($container).on('mouseout', '.' + cssName.speedBar, function (evt) {
        boxHidetimer = setTimeout(function () {
          if (!_inBoxScope(evt)) {
            _this2.hideBarBoxHandle();
          } else {
            clearTimeout(boxHidetimer);
          }
        }, Config["c" /* Config */].hideBarBoxTime);
      });
      toolkit_Delegator(this.element).on('click', '[gp-node-li]', function (evt) {
        var ele = evt.target;
        var value = parseFloat(ele.getAttribute('value'), 10);

        if (value === _this2.data.currentSpeed) {
          return;
        }

        _this2.data.currentSpeed = value;

        var selected = _this2.speedList.filter(function (item) {
          return item.value === value;
        });

        _this2.events.emit(EventsConfig.PlayerSpeedTo, selected[0]);

        _this2.updateSpeedListHTML();
      });
    }
  }, {
    key: "showHideBar",
    value: function showHideBar() {
      var speedList = this.speedList;

      if (speedList.length <= 0) {
        this.hide();
        return;
      }
    }
  }, {
    key: "resetBoxPosition",
    value: function resetBoxPosition() {
      var marginTop = 33 + this.speedList.length * 28;
      var marginLeft = (this.$barBox.offsetWidth - this.element.offsetWidth) / 2;
      this.$barBox.style.marginTop = -marginTop + 'px';
      this.$barBox.style.marginLeft = -marginLeft + 'px';
    }
  }, {
    key: "hideBarBoxHandle",
    value: function hideBarBoxHandle() {
      this.$barBox.style.visibility = 'hidden';
    }
  }, {
    key: "showBarBoxHandle",
    value: function showBarBoxHandle() {
      this.$barBox.style.visibility = 'visible';
    }
  }, {
    key: "updateSpeedListHTML",
    value: function updateSpeedListHTML(speedValue) {
      var speedList = this.speedList;

      if (speedList.length <= 0) {
        return;
      }

      if (speedValue === undefined) {
        speedValue = this.data.currentSpeed;
      }

      var list = speedList.slice(0, speedList.length).reverse();

      var _iterator2 = SpeedBar_createForOfIteratorHelper(list),
          _step2;

      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var item = _step2.value;

          if (item.value === speedValue) {
            item.selected = true;
          } else {
            delete item.selected;
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }

      return this.data.speedListHTML = makeSpeedListHTML(list);
    }
  }]);

  return SpeedBar;
}(base_BaseComponent);

/* harmony default export */ var speed_SpeedBar = (SpeedBar_SpeedBar);
// CONCATENATED MODULE: ../src/components/subtitle/Subtitle.js








function Subtitle_templateObject() {
  var data = taggedTemplateLiteral_default()(["\n  <gp-subtitle class=\"goldplay__subtitle\">\n  </gp-subtitle>\n  "]);

  Subtitle_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

function Subtitle_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (Subtitle_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function Subtitle_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: SubtitleBar
 * @author: Jarry
 * @file: Subtitle.js
 */


var Subtitle_Subtitle = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(Subtitle, _BaseComponent);

  var _super = Subtitle_createSuper(Subtitle);

  function Subtitle() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, Subtitle);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(Subtitle_templateObject()));

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _this.options = options;
    Object.assign(_this.data, options.data);

    _this.init();

    return _this;
  }

  return Subtitle;
}(base_BaseComponent);

/* harmony default export */ var subtitle_Subtitle = (Subtitle_Subtitle);
// CONCATENATED MODULE: ../src/components/rate/RateBar.js









function RateBar_templateObject() {
  var data = taggedTemplateLiteral_default()(["\n  <gp-rate class=\"goldplay__rate-bar\" title=\"", "\">\n  <gp-overbox class=\"goldplay-hoverbox goldplay__rate-bar--box\">\n  ", "\n  </gp-overbox>\n  <gp-button class=\"goldplay__rate-bar--link\">\n  ", "\n  </gp-button>\n  </gp-rate>\n  "]);

  RateBar_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

function RateBar_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (RateBar_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function RateBar_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

function RateBar_createForOfIteratorHelper(o) { if (typeof Symbol === "undefined" || o[Symbol.iterator] == null) { if (Array.isArray(o) || (o = RateBar_unsupportedIterableToArray(o))) { var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var it, normalCompletion = true, didErr = false, err; return { s: function s() { it = o[Symbol.iterator](); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }

function RateBar_unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return RateBar_arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(n); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return RateBar_arrayLikeToArray(o, minLen); }

function RateBar_arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

/**
 * @copyright: Copyright (C) 2019
 * @desc: RateBar
 * @author: Jarry
 * @file: RateBar.js
 */





var makeRateListHTML = function makeRateListHTML(data) {
  if (!data) {
    return;
  }

  var html = ['<ul>'];

  var _iterator = RateBar_createForOfIteratorHelper(data),
      _step;

  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var item = _step.value;
      var selectedClass = '';
      var selectedHTML = '';

      if (item.selected) {
        selectedClass = 'gp-selected';
        selectedHTML = " selected=".concat(item.selected);
      }

      html.push("\n    <li class=\"".concat(selectedClass, "\" gp-node-li value=\"").concat(item.value, "\" ").concat(selectedHTML, ">").concat(item.name, "</li>\n    "));
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }

  html.push('</ul>');
  return html.join('');
};

var RateBar_RateBar = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(RateBar, _BaseComponent);

  var _super = RateBar_createSuper(RateBar);

  function RateBar() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, RateBar);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "rateList", []);

    defineProperty_default()(assertThisInitialized_default()(_this), "defaultRate", {
      value: '600',
      name: '高清'
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(RateBar_templateObject(), 'title', 'rateListHTML|html', 'currentRateName'));

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {
      title: 'stream rate',
      currentRate: '600',
      currentRateName: '高清',
      rateListHTML: ''
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _this.options = options;
    Object.assign(_this.data, options.data);
    _this.rateList = _this.options.player.options.rateList || _this.rateList;
    _this.defaultRate = _this.options.player.options.defaultRate || _this.defaultRate;

    _this.setDefaultRate();

    _this.updateRateListHTML();

    _this.init();

    _this.initProps();

    _this.showHideBar();

    return _this;
  }

  createClass_default()(RateBar, [{
    key: "initProps",
    value: function initProps() {
      var cssName = this.options.cssName;
      this.$barBox = this.element.querySelector('.' + cssName.rateBarBox);
    }
  }, {
    key: "setDefaultRate",
    value: function setDefaultRate() {
      var _this2 = this;

      if (this.rateList.length <= 0) {
        return;
      }

      var currentRate = this.rateList.find(function (item) {
        return String(item.value) === String(_this2.defaultRate.value);
      });

      if (currentRate) {
        this.data.currentRateName = currentRate.name;
        this.data.currentRate = currentRate.value;
      } else {
        this.data.currentRateName = this.rateList[0].name;
        this.data.currentRate = this.rateList[0].value;
      }
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this3 = this;

      var cssName = this.options.cssName;
      var $container = this.options.$controlBarContainer;
      toolkit_Delegator($container).on('mouseover', '.' + cssName.rateBar, function () {
        clearTimeout(boxHidetimer);

        _this3.showBarBoxHandle();
      });

      var _inBoxScope = function _inBoxScope(evt) {
        var $bar = _this3.element;
        var scope = {
          y: _this3.$barBox.offsetTop,
          x: $bar.offsetLeft
        };
        scope.width = $bar.offsetWidth;
        scope.height = _this3.$barBox.offsetHeight;

        if (evt.pageX > scope.x && evt.pageX < scope.x + scope.width && evt.pageY > scope.y && evt.pageY < scope.y + scope.height) {
          return true;
        } else {
          return false;
        }
      };

      var boxHidetimer;
      toolkit_Delegator($container).on('mouseout', '.' + cssName.rateBar, function (evt) {
        boxHidetimer = setTimeout(function () {
          if (!_inBoxScope(evt)) {
            _this3.hideBarBoxHandle();
          } else {
            clearTimeout(boxHidetimer);
          }
        }, Config["c" /* Config */].hideBarBoxTime);
      });
      toolkit_Delegator(this.element).on('click', '[gp-node-li]', function (evt) {
        var ele = evt.target;
        var value = ele.getAttribute('value');

        if (value === _this3.data.currentRate) {
          return;
        }

        _this3.data.currentRate = value;

        var selected = _this3.rateList.filter(function (item) {
          return item.value === value;
        });

        _this3.events.emit(EventsConfig.PlayerChangeRate, selected[0]);

        _this3.data.currentRateName = selected[0].name;

        _this3.updateRateListHTML();

        _this3.hideBarBoxHandle();
      });
    }
  }, {
    key: "showHideBar",
    value: function showHideBar() {
      var rateList = this.rateList;

      if (rateList && rateList.length <= 0) {
        this.hide();
        return;
      }
    }
  }, {
    key: "resetBoxPosition",
    value: function resetBoxPosition() {
      var marginTop = 33 + this.rateList.length * 28;
      var marginLeft = (this.$barBox.offsetWidth - this.element.offsetWidth) / 2;
      this.$barBox.style.marginTop = -marginTop + 'px';
      this.$barBox.style.marginLeft = -marginLeft + 'px';
    }
  }, {
    key: "hideBarBoxHandle",
    value: function hideBarBoxHandle() {
      this.$barBox.style.visibility = 'hidden';
    }
  }, {
    key: "showBarBoxHandle",
    value: function showBarBoxHandle() {
      this.$barBox.style.visibility = 'visible';
    }
  }, {
    key: "updateRateListHTML",
    value: function updateRateListHTML(rateValue) {
      var rateList = this.rateList;

      if (rateList.length <= 0) {
        return;
      }

      if (rateValue === undefined) {
        rateValue = this.data.currentRate;
      }

      var list = rateList.slice(0, rateList.length).reverse();

      var _iterator2 = RateBar_createForOfIteratorHelper(list),
          _step2;

      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var item = _step2.value;

          if (item.value === rateValue) {
            item.selected = true;
          } else {
            delete item.selected;
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }

      return this.data.rateListHTML = makeRateListHTML(list);
    }
  }]);

  return RateBar;
}(base_BaseComponent);

/* harmony default export */ var rate_RateBar = (RateBar_RateBar);
// CONCATENATED MODULE: ../src/components/setting/SettingBar.js








function SettingBar_templateObject() {
  var data = taggedTemplateLiteral_default()(["\n  <gp-setting class=\"goldplay__setting-bar\">\n  </gp-setting>\n  "]);

  SettingBar_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

function SettingBar_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (SettingBar_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function SettingBar_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: SettingBar
 * @author: Jarry
 * @file: SettingBar.js
 */


var SettingBar_SettingBar = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(SettingBar, _BaseComponent);

  var _super = SettingBar_createSuper(SettingBar);

  function SettingBar() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, SettingBar);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(SettingBar_templateObject()));

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _this.options = options;
    Object.assign(_this.data, options.data);

    _this.init();

    return _this;
  }

  return SettingBar;
}(base_BaseComponent);

/* harmony default export */ var setting_SettingBar = (SettingBar_SettingBar);
// CONCATENATED MODULE: ../src/components/fullscreen/FullPage.js









function FullPage_templateObject3() {
  var data = taggedTemplateLiteral_default()(["\n  <gp-button class=\"goldplay__control--fullpage\" title=\"", "\" data-status=\"", "\">\n  ", "\n  </gp-button>\n  "]);

  FullPage_templateObject3 = function _templateObject3() {
    return data;
  };

  return data;
}

function FullPage_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (FullPage_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function FullPage_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

function FullPage_templateObject2() {
  var data = taggedTemplateLiteral_default()(["\n<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"display:", "\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\">\n<path d=\"M3.5 6h17a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-17a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5zM6 9v6h12V9H6z\" fill=\"#f1f1f1\"></path>\n</svg>\n"]);

  FullPage_templateObject2 = function _templateObject2() {
    return data;
  };

  return data;
}

function FullPage_templateObject() {
  var data = taggedTemplateLiteral_default()(["\n<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"display:", "\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\">\n  <path d=\"M2.5 4h19a.5.5 0 0 1 .5.5v15a.5.5 0 0 1-.5.5h-19a.5.5 0 0 1-.5-.5v-15a.5.5 0 0 1 .5-.5zM5 7v10h14V7H5z\" fill=\"#f1f1f1\"></path>\n</svg>\n"]);

  FullPage_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

/**
 * @copyright: Copyright (C) 2019
 * @desc: FullPageBar
 * @author: Jarry
 * @file: FullPage.js
 */




var FULLPAGE_ICON = toolkit_Template.create(FullPage_templateObject(), 'fullpageHide');
var FULLPAGE_EXIT_ICON = toolkit_Template.create(FullPage_templateObject2(), 'fullpageExitHide');

var FullPage_FullPage = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(FullPage, _BaseComponent);

  var _super = FullPage_createSuper(FullPage);

  // template = this.createTemplate`
  // <gp-button class="goldplay__control--fullpage" title="${'title'}" data-status="${'status'}">
  // <svg xmlns="http://www.w3.org/2000/svg" style="display:${'fullpageHide'}" width="20" height="20" viewBox="0 0 24 24">
  //   <path d="M2.5 4h19a.5.5 0 0 1 .5.5v15a.5.5 0 0 1-.5.5h-19a.5.5 0 0 1-.5-.5v-15a.5.5 0 0 1 .5-.5zM5 7v10h14V7H5z" fill="#f1f1f1"></path>
  // </svg>
  // <svg xmlns="http://www.w3.org/2000/svg" style="display:${'fullpageExitHide'}" width="20" height="20" viewBox="0 0 24 24">
  //   <path d="M3.5 6h17a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-17a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5zM6 9v6h12V9H6z" fill="#f1f1f1"></path>
  // </svg>
  // </gp-button>
  // `
  function FullPage() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, FullPage);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "containerOriginStyle", '');

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(FullPage_templateObject3(), 'title', 'status', 'icon|html'));

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {
      fullpageHide: '',
      fullpageExitHide: 'none',
      // '' | fullpage | exitfullpage
      status: '',
      icon: FULLPAGE_ICON,
      title: 'fullpage'
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _this.options = options;
    Object.assign(_this.data, options.data);

    _this.init();

    return _this;
  }

  createClass_default()(FullPage, [{
    key: "watch",
    value: function watch() {
      if (this.data.status === 'fullpage') {
        this.data.fullpageHide = 'none';
        this.data.fullpageExitHide = 'inline-block';
        this.data.title = 'exit fullspage';
        this.data.icon = FULLPAGE_EXIT_ICON;
      } else {
        this.data.fullpageHide = 'inline-block';
        this.data.fullpageExitHide = 'none';
        this.data.title = 'fullpage';
        this.data.icon = FULLPAGE_ICON;
      }
    }
  }, {
    key: "initProps",
    value: function initProps() {
      var options = this.options;
      this.$container = this.options.$container;
      this.$screenContainer = options.$screenContainer;
      this.$controlBarContainer = this.getComponent('controlBarContainer').element;
      this.originWidth = options.$container.offsetWidth;
      this.originHeight = options.$container.offsetHeight;
      this.containerOriginStyle = options.$container.getAttribute('style');
      this.screenContainerOrginStyle = this.$screenContainer.getAttribute('style');
      this.controlContainerOrginWidth = this.$controlBarContainer.style.width;
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      var cssName = this.options.cssName;
      var doc = document;
      var win = window;
      toolkit_Delegator(this.$controlBarContainer).on('click', '.' + cssName.fullPage, function () {
        var status = _this2.data.status;

        var fullScreen = _this2.getComponent('fullScreen');

        if (fullScreen.data.status === 'fullscreen') {
          Utils_Utils.exitFullscreen();
        }

        if (status === 'fullpage') {
          _this2.exitFullPage();
        } else {
          _this2.fullPage();
        }
      });
      this.eventsList.esckeyup = this.addEventListener(doc, 'keyup', function (evt) {
        if (evt.keyCode === 27 && _this2.data.status === 'fullpage') {
          _this2.exitFullPage();
        }
      });
      this.eventsList.windowresize = this.addEventListener(win, 'resize', function () {
        if (_this2.data.status === 'fullpage') {
          var size = Utils_Utils.getInnerWidthHeight();

          _this2.resizeTo(size.width, size.height);

          _this2.resetPosition();
        }
      });
      /* delay resize */
      // let resizing = false
      // addEventListener('resize', (evt) => {
      //   const INTERVAL = 200
      //   if (this.data.status === 'fullpage') {
      //     if (!resizing) {
      //       setTimeout( () => {
      //         const size = Utils.getInnerWidthHeight()
      //         this.resizeTo(size.width, size.height)
      //         resizing = false
      //       }, INTERVAL)
      //     }
      //     resizing = true
      //   }
      // })
    }
  }, {
    key: "fullPage",
    value: function fullPage() {
      this.data.status = 'fullpage';
      var options = this.options;
      var cssName = this.options.cssName;
      var size = Utils_Utils.getInnerWidthHeight();
      this.saveOriginPosition();
      options.$container.classList.add(cssName.containerFullPage);
      this.resizeTo(size.width, size.height);
      this.resetPosition();
      scrollTo(0, 0);
    }
  }, {
    key: "saveOriginPosition",
    value: function saveOriginPosition() {
      var progressBar = this.getComponent('progressBar');
      this.posterOriginStyle = this.getComponent('poster').element.getAttribute('style');
      this.originScroll = {
        scrollX: scrollX,
        scrollY: scrollY
      };
      this.progressBarOriginLeft = progressBar.progressBarLeft;
      this.progressBarOriginWidth = progressBar.progressBarWidth;
      this.progressBarPlayWidthRate = progressBar.getProgressPlayLeftWidth().offsetWidth / this.progressBarOriginWidth;
      this.progressBarLoadWidthRate = progressBar.getProgressLoadLeftWidth().offsetWidth / this.progressBarOriginWidth;
      this.progressBarLoadLeftRate = (progressBar.getProgressLoadLeftWidth().offsetLeft - this.progressBarOriginLeft) / this.progressBarOriginWidth;
    }
  }, {
    key: "setProgressBarPosition",
    value: function setProgressBarPosition() {
      var progressBar = this.getComponent('progressBar');
      var progressBarWidth = progressBar.progressBarWidth;
      var progressBarLeft = progressBar.progressBarLeft;
      var playWidth = progressBarWidth * this.progressBarPlayWidthRate;
      var loadWidth = progressBarWidth * this.progressBarLoadWidthRate;
      var loadRelativeLeft = progressBarWidth * this.progressBarLoadLeftRate;
      progressBar.setProgressPosition(playWidth);
      progressBar.setProgressLoadLeftWidth(loadRelativeLeft + progressBarLeft, loadWidth);
      this.getComponent('progressBar').clearDragDotTop();
    }
  }, {
    key: "resizeTo",
    value: function resizeTo(width, height) {
      var options = this.options;
      var player = options.player;
      var screenHeight = player.controlBarAutoHide ? height : height - player.controlBarHeight;
      player.$screenContainer.style.width = width + 'px';
      player.$screenContainer.style.height = screenHeight + 'px';
      options.$container.style.width = width + 'px';
      options.$container.style.height = height + 'px';
    }
  }, {
    key: "resetPosition",
    value: function resetPosition() {
      var options = this.options;
      this.setProgressBarPosition();
      options.player.resizeScreen();
      this.getComponent('bigPlayButton').resetPosition();
      this.getComponent('poster').resetPosition();
      this.getComponent('waitingBar').resetPosition();
      this.getComponent('controlBarContainer').resetPosition();
    }
  }, {
    key: "exitFullPage",
    value: function exitFullPage() {
      this.data.status = 'exitfullpage';
      var cssName = this.options.cssName;
      this.saveOriginPosition();
      this.$container.classList.remove(cssName.containerFullPage);
      this.resetScreen();
    }
  }, {
    key: "resetScreen",
    value: function resetScreen() {
      this.$container.setAttribute('style', this.containerOriginStyle);
      this.$screenContainer.setAttribute('style', this.screenContainerOrginStyle);
      this.$controlBarContainer.style.width = this.controlContainerOrginWidth;
      this.getComponent('poster').element.setAttribute('style', this.posterOriginStyle);
      scrollTo(this.originScroll.scrollX, this.originScroll.scrollY);
      this.resetPosition();
    }
  }]);

  return FullPage;
}(base_BaseComponent);

/* harmony default export */ var fullscreen_FullPage = (FullPage_FullPage);
// CONCATENATED MODULE: ../src/components/fullscreen/FullScreen.js









function FullScreen_templateObject() {
  var data = taggedTemplateLiteral_default()(["\n  <gp-button class=\"goldplay__control--fullscreen\" title=\"", "\" data-status=\"", "\">\n  ", "\n  </gp-button>\n  "]);

  FullScreen_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

function FullScreen_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (FullScreen_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function FullScreen_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: FullScreenBar
 * @author: Jarry
 * @file: FullScreenBar.js
 */



var FULLSCREEN_ICON = "\n<svg xmlns=\"http://www.w3.org/2000/svg\" gid=\"fullscreen\" style=\"display:${'fullscreenHide'}\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\">\n<path d=\"M15 5.057V2h6.5a.5.5 0 0 1 .5.5V9h-2.943V5.057H15zm-6 0H5.057V9H2V2.5a.5.5 0 0 1 .5-.5H9v3.057zM15 22v-2.943h4.057V15H22v6.5a.5.5 0 0 1-.5.5H15zm-6 0H2.5a.5.5 0 0 1-.5-.5V15h3.057v4.057H9V22z\" fill=\"#f1f1f1\"></path>\n</svg>\n";
var FULLSCREEN_EXIT_ICON = "\n<svg xmlns=\"http://www.w3.org/2000/svg\" gid=\"fullscreenExit\" style=\"display:${'fullscreenExitHide'}\"  width=\"20\" height=\"20\" viewBox=\"0 0 24 24\">\n<path d=\"M22 5.943V9h-6.5a.5.5 0 0 1-.5-.5V2h2.943v3.943H22zm-20 0h3.943V2H9v6.5a.5.5 0 0 1-.5.5H2V5.943zM22 15v2.943h-4.057V22H15v-6.5a.5.5 0 0 1 .5-.5H22zM2 15h6.5a.5.5 0 0 1 .5.5V22H5.943v-4.057H2V15z\" fill=\"#f1f1f1\"></path>\n</svg>\n";

var FullScreen_FullScreen = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(FullScreen, _BaseComponent);

  var _super = FullScreen_createSuper(FullScreen);

  function FullScreen() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, FullScreen);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(FullScreen_templateObject(), 'title', 'status', 'icon|html'));

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {
      fullscreenHide: 'inline-block',
      fullscreenExitHide: 'none',
      // '' | fullscreen | exitfullscreen
      status: '',
      icon: FULLSCREEN_ICON,
      title: 'fullscreen'
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _this.options = options;
    Object.assign(_this.data, options.data);

    _this.init();

    return _this;
  }

  createClass_default()(FullScreen, [{
    key: "watch",
    value: function watch() {
      if (this.data.status === 'fullscreen') {
        this.data.fullscreenHide = 'none';
        this.data.fullscreenExitHide = 'inline-block';
        this.data.title = 'exit fullscreen';
        this.data.icon = FULLSCREEN_EXIT_ICON;
      } else {
        this.data.fullscreenHide = 'inline-block';
        this.data.fullscreenExitHide = 'none';
        this.data.title = 'fullscreen';
        this.data.icon = FULLSCREEN_ICON;
      }
    }
  }, {
    key: "initProps",
    value: function initProps() {
      this.getComponent('fullPage').initProps.call(this);
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      var $container = this.options.$container;
      var cssName = this.options.cssName;
      var doc = document;
      var win = window;
      this.eventsList.fullscreenchange = this.addEventListener(doc, 'fullscreenchange', function () {
        if (document.fullscreenElement || document.webkitFullscreenElement) {
          _this2.fullScreen();
        } else {
          var fullPage = _this2.getComponent('fullPage');

          if (fullPage.data.status === 'fullpage') {
            $container.classList.remove(cssName.containerFullScreen);
            _this2.data.status = 'exitfullscreen';
            fullPage.fullPage();
          } else {
            _this2.exitFullScreen();
          }
        }
      });
      this.eventsList.windowresize = this.addEventListener(win, 'resize', function () {
        if (document.fullscreenElement) {
          _this2.resizeTo(screen.width, screen.height - (window.outerHeight - window.innerHeight));

          _this2.resetPosition();
        }
      });
      toolkit_Delegator(this.$controlBarContainer).on('click', '.' + cssName.fullScreen, function () {
        var status = _this2.data.status;

        _this2.saveOriginPosition();

        if (status === 'fullscreen') {
          Utils_Utils.exitFullscreen();
        } else {
          Utils_Utils.Fullscreen();
        }
      });
    }
  }, {
    key: "fullScreen",
    value: function fullScreen() {
      this.data.status = 'fullscreen';
      var options = this.options;
      var cssName = this.options.cssName;
      var size = {
        width: screen.width,
        height: screen.height - (outerHeight - innerHeight)
      }; // trick for safari (title bar height)

      if (Utils_Utils.isSafari()) {
        size.height = size.height + 38;
      }

      options.$container.classList.add(cssName.containerFullScreen);
      this.resizeTo(size.width, size.height);
      this.resetPosition();
      scrollTo(0, 0);
    }
  }, {
    key: "saveOriginPosition",
    value: function saveOriginPosition() {
      this.getComponent('fullPage').saveOriginPosition.call(this);
    }
  }, {
    key: "resizeTo",
    value: function resizeTo(width, height) {
      this.getComponent('fullPage').resizeTo.call(this, width, height);
    }
  }, {
    key: "resetPosition",
    value: function resetPosition() {
      this.getComponent('fullPage').resetPosition.call(this);
    }
  }, {
    key: "setProgressBarPosition",
    value: function setProgressBarPosition() {
      this.getComponent('fullPage').setProgressBarPosition.call(this);
    }
  }, {
    key: "exitFullScreen",
    value: function exitFullScreen() {
      this.data.status = 'exitfullscreen';
      var cssName = this.options.cssName;
      this.saveOriginPosition();
      this.options.$container.classList.remove(cssName.containerFullScreen);
      this.resetScreen();
      this.saveOriginPosition();
    }
  }, {
    key: "resetScreen",
    value: function resetScreen() {
      this.getComponent('fullPage').resetScreen.call(this);
    }
  }]);

  return FullScreen;
}(base_BaseComponent);

/* harmony default export */ var fullscreen_FullScreen = (FullScreen_FullScreen);
// CONCATENATED MODULE: ../src/components/control/BigPlayButton.js









function BigPlayButton_templateObject2() {
  var data = taggedTemplateLiteral_default()(["\n  <gp-button class=\"goldplay__screen--bigplay\" title=\"", "\" data-status=\"", "\">\n  ", "\n  </gp-button>\n  "]);

  BigPlayButton_templateObject2 = function _templateObject2() {
    return data;
  };

  return data;
}

function BigPlayButton_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (BigPlayButton_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function BigPlayButton_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

function BigPlayButton_templateObject() {
  var data = taggedTemplateLiteral_default()(["<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\"\nwidth=\"", "\" height=\"", "\" viewBox=\"0 0 438.533 438.533\" style=\"", "\" xml:space=\"preserve\">\n<g>\n<path d=\"M409.133,109.203c-19.608-33.592-46.205-60.189-79.798-79.796C295.736,9.801,259.058,0,219.273,0\n c-39.781,0-76.466,9.801-110.063,29.407c-33.595,19.604-60.192,46.201-79.8,79.796C9.801,142.8,0,179.489,0,219.267\n s9.804,76.463,29.407,110.062c19.607,33.585,46.204,60.189,79.799,79.798c33.597,19.605,70.283,29.407,110.063,29.407\n s76.47-9.802,110.065-29.407c33.593-19.602,60.189-46.206,79.795-79.798c19.603-33.599,29.403-70.287,29.403-110.062\n C438.533,179.489,428.732,142.795,409.133,109.203z M328.904,234.966L173.588,326.33c-2.856,1.711-5.902,2.567-9.136,2.567\n c-3.045,0-6.09-0.764-9.135-2.286c-6.09-3.614-9.136-8.939-9.136-15.985V127.907c0-7.041,3.046-12.371,9.136-15.987\n c6.28-3.427,12.369-3.333,18.271,0.284l155.316,91.36c6.088,3.424,9.134,8.663,9.134,15.703\n C338.038,226.308,334.992,231.537,328.904,234.966z\" fill=\"", "\">\n</g>\n</svg>\n"]);

  BigPlayButton_templateObject = function _templateObject() {
    return data;
  };

  return data;
}

/**
 * @copyright: Copyright (C) 2019
 * @desc: First Play Button
 * @author: Jarry
 * @file: BigPlayButton.js
 */




var BIGPLAY_ICON = toolkit_Template.create(BigPlayButton_templateObject(), 'width', 'height', 'iconStyle', 'fillColor');
var PLAY_BUTTON_COLOR = '#999';

var BigPlayButton_BigPlayButton = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(BigPlayButton, _BaseComponent);

  var _super = BigPlayButton_createSuper(BigPlayButton);

  function BigPlayButton() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, BigPlayButton);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "template", _this.createTemplate(BigPlayButton_templateObject2(), 'title', 'status', 'icon|html'));

    defineProperty_default()(assertThisInitialized_default()(_this), "data", {
      titie: 'click to play',
      iconStyle: 'opacity:0.5',
      display: 'hide',
      status: '',
      width: 100,
      height: 100,
      fillColor: PLAY_BUTTON_COLOR,
      icon: BIGPLAY_ICON
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _this.options = options;
    Object.assign(_this.data, options.data);

    _this.init();

    return _this;
  }

  createClass_default()(BigPlayButton, [{
    key: "watch",
    value: function watch() {
      if (this.data.display === 'show') {
        var height = this.element.parentNode.offsetHeight;
        var marginTop = (height - this.data.height) / 2;
        this.data.iconStyle = "opacity:0.7;margin-top:".concat(marginTop, "px");
      }
    }
  }, {
    key: "resetPosition",
    value: function resetPosition() {
      if (this.data.display === 'show') {
        var parentNode = this.element.parentNode;
        var width = parentNode.offsetWidth;
        var height = parentNode.offsetHeight;

        if (this.options.player.controlBarAutoHide === true) {
          height -= this.options.player.controlBarHeight;
        }

        var top = parentNode.offsetTop;
        var left = parentNode.offsetLeft;
        this.element.style.width = width + 'px';
        this.element.style.height = height + 'px';
        this.element.style.top = top + 'px';
        this.element.style.left = left + 'px';
      }
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      var $container = this.options.$screenContainer;
      var cssName = this.options.cssName;
      toolkit_Delegator($container).on('click', '.' + cssName.bigPlayButton, function () {
        _this2.events.emit(EventsConfig.PlayerOnPlay, _this2);

        _this2.events.emit(EventsConfig.ControlBarPlay, _this2);

        _this2.hide();
      });
      toolkit_Delegator($container).on('mouseover', '.' + cssName.bigPlayButton, function () {
        _this2.data.fillColor = _this2.options.bigPlayButtonColor || '#fff';
      });
      toolkit_Delegator($container).on('mouseout', '.' + cssName.bigPlayButton, function (evt) {
        var $ele = _this2.element;
        var scope = {
          y: $ele.offsetTop,
          x: $ele.offsetLeft
        };
        scope.width = $ele.offsetWidth;
        scope.height = $ele.offsetHeight;

        if (evt.pageX > scope.x && evt.pageX < scope.x + scope.width && evt.pageY > scope.y && evt.pageY < scope.y + scope.height) {
          return;
        } else {
          _this2.data.fillColor = PLAY_BUTTON_COLOR;
        }
      });
    }
  }, {
    key: "show",
    value: function show() {
      var _this3 = this;

      if (this.data.display !== 'show') {
        this.data.display = 'show';
        this.element.style.opacity = '1';
        setTimeout(function () {
          _this3.element.style.display = 'inline-block';
        }, 1);
      }
    }
  }, {
    key: "hide",
    value: function hide() {
      if (this.data.display !== 'hide') {
        this.element.style.opacity = '0';
        this.data.display = 'hide';
        this.element.style.display = 'none';
      }
    }
  }]);

  return BigPlayButton;
}(base_BaseComponent);

/* harmony default export */ var control_BigPlayButton = (BigPlayButton_BigPlayButton);
// CONCATENATED MODULE: ../src/components/control/PlayControl.js







function PlayControl_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (PlayControl_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function PlayControl_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }




var PlayControl_PlayControl = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(PlayControl, _BaseComponent);

  var _super = PlayControl_createSuper(PlayControl);

  function PlayControl() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, PlayControl);

    _this = _super.call(this, options);
    _this.options = Object.assign(_this.options, options);
    _this.componentsController = _this.options.componentsController;

    _this.init();

    return _this;
  }

  createClass_default()(PlayControl, [{
    key: "render",
    value: function render() {
      var _this2 = this;

      var el = Element_Element.createEl('gp-button-block');
      el.classList.add('goldplay__control--button-block');
      PlayControl.componentList.forEach(function (item) {
        var com = _this2.componentsController.getComponent(item);

        el.appendChild(com.element);
      });
      this.element = el;
    }
  }], [{
    key: "addCustomControl",
    value: function addCustomControl(name) {
      PlayControl.componentList.push(name);
    }
  }]);

  return PlayControl;
}(base_BaseComponent);

defineProperty_default()(PlayControl_PlayControl, "componentList", ['playButton', 'pauseButton', 'replayButton']);

/* harmony default export */ var control_PlayControl = (PlayControl_PlayControl);
// CONCATENATED MODULE: ../src/control-bar/SideControlBar.js







function SideControlBar_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (SideControlBar_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function SideControlBar_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }




var SideControlBar_SideControlBar = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(SideControlBar, _BaseComponent);

  var _super = SideControlBar_createSuper(SideControlBar);

  function SideControlBar() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, SideControlBar);

    _this = _super.call(this, options);

    if (options.player.playerMode === 'LIVE') {} else {
      // debugger;
      SideControlBar.componentList.unshift('speedBar', 'rateBar', 'volumeBar');
    }

    _this.options = Object.assign(_this.options, options);
    _this.componentsController = _this.options.componentsController;

    _this.init();

    return _this;
  }

  createClass_default()(SideControlBar, [{
    key: "render",
    value: function render() {
      var _this2 = this;

      var el = Element_Element.createEl('gp-control-sidebar');
      el.classList.add('goldplay__control--sidebar');
      SideControlBar.componentList.forEach(function (item) {
        var com = _this2.componentsController.getComponent(item);

        el.appendChild(com.element);
      });
      this.element = el;
    }
  }], [{
    key: "addCustomControl",
    value: function addCustomControl(name, index) {
      if (index < 0 || index > SideControlBar.componentList.length) {
        index = SideControlBar.componentList.length;
      }

      SideControlBar.componentList.splice(index, 0, name);
    }
  }]);

  return SideControlBar;
}(base_BaseComponent);

defineProperty_default()(SideControlBar_SideControlBar, "componentList", [
/*'speedBar', 'rateBar', 'volumeBar', */
'fullPage', 'fullScreen']);

/* harmony default export */ var control_bar_SideControlBar = (SideControlBar_SideControlBar);
// CONCATENATED MODULE: ../src/control-bar/NearControlBar.js







function NearControlBar_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (NearControlBar_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function NearControlBar_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }




var NearControlBar_NearControlBar = /*#__PURE__*/function (_BaseComponent) {
  inherits_default()(NearControlBar, _BaseComponent);

  var _super = NearControlBar_createSuper(NearControlBar);

  function NearControlBar() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, NearControlBar);

    _this = _super.call(this, options);

    if (options.player.playerMode === 'LIVE') {} else {
      NearControlBar.componentList.push('timer');
    }

    _this.options = Object.assign(_this.options, options);
    _this.componentsController = _this.options.componentsController;

    _this.init();

    return _this;
  }

  createClass_default()(NearControlBar, [{
    key: "render",
    value: function render() {
      var _this2 = this;

      var el = Element_Element.createEl('gp-control-nearside');
      el.classList.add('goldplay__control--button-block');
      NearControlBar.componentList.forEach(function (item) {
        var com = _this2.componentsController.getComponent(item);

        el.appendChild(com.element);
      });
      this.element = el;
    }
  }], [{
    key: "addCustomControl",
    value: function addCustomControl(name, index) {
      if (index < 0 || index > NearControlBar.componentList.length) {
        index = NearControlBar.componentList.length;
      }

      NearControlBar.componentList.splice(index, 0, name);
    }
  }]);

  return NearControlBar;
}(base_BaseComponent);

defineProperty_default()(NearControlBar_NearControlBar, "componentList", ['playControl'
/*, 'timer'*/
]);

/* harmony default export */ var control_bar_NearControlBar = (NearControlBar_NearControlBar);
// CONCATENATED MODULE: ../src/config/ComponentConfig.js
/**
 * @copyright: Copyright (C) 2019
 * @file ComponentConfig.js
 * @desc
 * component config
 * @author Jarry
 */





















var CONPONENTS_MAP = {
  BaseComponent: base_BaseComponent,
  controlBarContainer: control_bar_Container,
  bigPlayButton: control_BigPlayButton,
  poster: screen_Poster,
  progressBar: progress_ProgressBar,
  playButton: control_PlayButton,
  pauseButton: control_PauseButton,
  replayButton: control_ReplayButton,
  volumeBar: volume_VolumeBar,
  waitingBar: tips_WaitingBar,
  alertBox: tips_AlertBox,
  timer: timer_Timer,
  speedBar: speed_SpeedBar,
  subtitle: subtitle_Subtitle,
  rateBar: rate_RateBar,
  settingBar: setting_SettingBar,
  fullPage: fullscreen_FullPage,
  fullScreen: fullscreen_FullScreen,
  playControl: control_PlayControl,
  sideControlBar: control_bar_SideControlBar,
  nearControlBar: control_bar_NearControlBar
};

// CONCATENATED MODULE: ../src/components/ComponentsController.js








function ComponentsController_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (ComponentsController_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function ComponentsController_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @file ComponentsController.js
 * @desc
 * components controller
 * @see
 * @author Jarry
 */




var ComponentsController_cssName = CSSConfig;

var covertFirstUpperCase = function covertFirstUpperCase(str) {
  var first = str.substr(0, 1);
  return first.toUpperCase() + str.substr(1);
};

var ComponentsController_ComponentsController = /*#__PURE__*/function (_BaseController) {
  inherits_default()(ComponentsController, _BaseController);

  var _super = ComponentsController_createSuper(ComponentsController);

  function ComponentsController() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, ComponentsController);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "allComponents", {});

    defineProperty_default()(assertThisInitialized_default()(_this), "controlBarController", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {
      cssName: ComponentsController_cssName
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "playerMode", 'LIVE');

    _this.playerMode = options.player.playerMode;
    _this.options = Object.assign(_this.options, options);
    _this.options.componentsController = assertThisInitialized_default()(_this);

    _this.initComponents();

    _this.$container = _this.options.$container, _this.$screenContainer = _this.options.$screenContainer, _this.$canvas = _this.options.$canvas, _this.$audioContainer = _this.options.$audioContainer, _this.$audio = _this.options.$audio, _this.options.$controlBarContainer = _this.controlBarContainer.element;

    _this.bindEvent();

    return _this;
  }

  createClass_default()(ComponentsController, [{
    key: "run",
    value: function run() {
      var that = this;
      this.controlBarController.run(); // add to register new component method

      for (var key in CONPONENTS_MAP) {
        if (that[key] && typeof that[key].registerMethod === 'function') {
          that[key].registerMethod();
        }
      }
    }
  }, {
    key: "initComponents",
    value: function initComponents() {
      for (var componentName in CONPONENTS_MAP) {
        var Clazz = CONPONENTS_MAP[componentName];

        if (!this.allComponents[componentName]) {
          this.createComponent(Clazz, componentName);
        }
      }
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      this.events.on(EventsConfig.PlayerLoadedMetaData, function () {
        _this2.poster.hide();
      });
      this.events.on(EventsConfig.AudioPlayerPlayFail, function () {
        _this2.drawBigPlayButton();

        _this2.getComponent('poster').hide();

        _this2.events.emit(EventsConfig.PlayerOnPause, _this2);

        _this2.events.emit(EventsConfig.ControlBarPause, _this2);
      });
      this.bindAlertBoxEvent();
      this.bindWaitingBarEvent();
    }
  }, {
    key: "bindWaitingBarEvent",
    value: function bindWaitingBarEvent() {
      this.waitingBar.initProps();
      this.waitingBar.bindEvent();
    }
  }, {
    key: "drawBigPlayButton",
    value: function drawBigPlayButton() {
      this.$screenContainer.prepend(this.bigPlayButton.element);
      this.bigPlayButton.show();
      this.bigPlayButton.bindEvent();
      this.bigPlayButton.resetPosition();
    }
  }, {
    key: "setControlBarController",
    value: function setControlBarController(controller) {
      this.controlBarController = controller;
    }
  }, {
    key: "getControlBarController",
    value: function getControlBarController() {
      return this.controlBarController || this.options.player.controlBarContainer;
    }
  }, {
    key: "bindAlertBoxEvent",
    value: function bindAlertBoxEvent() {
      this.alertBox.initProps();
      this.alertBox.bindEvent();
    }
  }, {
    key: "drawPoster",
    value: function drawPoster() {
      this.$screenContainer.prepend(this.poster.element);
      this.poster.data.display = 'show';
      this.poster.bindEvent();
      this.poster.resetPosition();
    }
  }, {
    key: "createComponent",
    value: function createComponent(Clazz, componentName) {
      var upperCaseName = covertFirstUpperCase(componentName);
      this['set' + upperCaseName](new Clazz(this.options));
      this[componentName] = this['get' + upperCaseName]();

      if (!this.allComponents[componentName]) {
        this.allComponents[componentName] = this[componentName];
      }
    }
  }, {
    key: "getComponent",
    value: function getComponent(name) {
      if (!this.allComponents[name]) {
        if (CONPONENTS_MAP[name]) {
          this.createComponent(CONPONENTS_MAP[name], name);
        }
      }

      return this.allComponents[name];
    }
  }, {
    key: "resetAllComponents",
    value: function resetAllComponents() {
      var _this3 = this;

      var keys = Object.getOwnPropertyNames(this);
      var result = {};
      keys.forEach(function (key) {
        if (CONPONENTS_MAP[key]) {
          result[key] = _this3[key];
        }
      });
      this.allComponents = result;
    }
  }, {
    key: "getAllComponents",
    value: function getAllComponents() {
      return this.allComponents;
    }
  }]);

  return ComponentsController;
}(base_BaseController);

ComponentsController_ComponentsController.addComponet = function (componentName) {
  var upperCaseName = covertFirstUpperCase(componentName);

  ComponentsController_ComponentsController.prototype['set' + upperCaseName] = function (component) {
    this[componentName] = component;
  };

  ComponentsController_ComponentsController.prototype['get' + upperCaseName] = function () {
    return this[componentName];
  };
};

for (var ComponentsController_componentName in CONPONENTS_MAP) {
  ComponentsController_ComponentsController.addComponet(ComponentsController_componentName);
}

/* harmony default export */ var components_ComponentsController = (ComponentsController_ComponentsController);
// CONCATENATED MODULE: ../src/control-bar/ControlBarController.js








function ControlBarController_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (ControlBarController_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function ControlBarController_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @file ControlBar.js
 * @desc
 * the player pannel and control's facade
 * @see
 * @author Jarry
 */




var ControlBarController_cssName = CSSConfig;

var ControlBarController_ControlBarController = /*#__PURE__*/function (_BaseController) {
  inherits_default()(ControlBarController, _BaseController);

  var _super = ControlBarController_createSuper(ControlBarController);

  function ControlBarController() {
    var _this;

    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    classCallCheck_default()(this, ControlBarController);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "player", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "loadData", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {
      cssName: ControlBarController_cssName
    });

    _this.options = Object.assign(_this.options, options);
    _this.player = _this.options.player;
    _this.loadData = _this.player.loadData;
    _this.componentsController = _this.player.componentsController;
    _this.$screenContainer = _this.player.$screenContainer;

    _this.initComponents();

    return _this;
  }

  createClass_default()(ControlBarController, [{
    key: "initComponents",
    value: function initComponents() {
      var componentsController = this.componentsController;
      Object.assign(this, componentsController.getAllComponents());
      this.container = this.controlBarContainer;
    }
  }, {
    key: "run",
    value: function run() {
      this.timer.setTotalTime(this.loadData);
      this.drawLayout();
      this.bindEvent();

      if (!this.player.autoPlay) {
        this.events.emit(EventsConfig.ControlBarPause);
      } else {
        this.events.emit(EventsConfig.ControlBarPlay);
      }
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      this.bindContainerEvent();
      this.bindTimerEvent();
      this.bindPlayEvent();
      this.bindProgressEvent();
      this.bindSpeedEvent();
      this.bindRateEvent();
      this.bindVolumeEvent();
      this.bindFullPage();
      this.bindFullScreen();
    }
  }, {
    key: "bindContainerEvent",
    value: function bindContainerEvent() {
      this.container.initProps();
      this.container.bindEvent();
    }
  }, {
    key: "bindTimerEvent",
    value: function bindTimerEvent() {
      this.timer.initProps();
      this.timer.bindEvent();
    }
  }, {
    key: "bindSpeedEvent",
    value: function bindSpeedEvent() {
      this.speedBar.bindEvent();
      this.speedBar.resetBoxPosition();
    }
  }, {
    key: "bindRateEvent",
    value: function bindRateEvent() {
      this.rateBar.bindEvent();
      this.rateBar.resetBoxPosition();
    }
  }, {
    key: "bindFullPage",
    value: function bindFullPage() {
      this.fullPage.initProps();
      this.fullPage.bindEvent();
    }
  }, {
    key: "bindFullScreen",
    value: function bindFullScreen() {
      this.fullScreen.initProps();
      this.fullScreen.bindEvent();
    }
  }, {
    key: "bindPlayEvent",
    value: function bindPlayEvent() {
      var _this2 = this;

      this.events.on(EventsConfig.ControlBarPlay, function () {
        if (_this2.pauseButton.data.status !== 'pause') {
          _this2.pauseButton.data.status = 'pause';
        }

        _this2.replayButton.hide();

        _this2.playButton.hide();

        _this2.pauseButton.show();

        _this2.bigPlayButton.hide();
      });
      this.events.on(EventsConfig.ControlBarPause, function () {
        if (_this2.player.status !== 'pause') {
          _this2.pauseButton.data.status = 'pause';
        }

        _this2.playButton.show();

        _this2.pauseButton.hide();
      });
      this.events.on(EventsConfig.PlayerEnd, function () {
        _this2.replayButton.show();

        _this2.pauseButton.hide();

        _this2.playButton.hide();
      });
      var eventsArr = [EventsConfig.PlayerWait, EventsConfig.PlayerSeeking, EventsConfig.PlayerReset, EventsConfig.PlayerChangeRate, EventsConfig.PlayerChangeSrc];
      eventsArr.forEach(function (item) {
        _this2.events.on(item, function () {
          // debugger;
          _this2.waitingBar.showWaiting();
        });
      });
      this.events.on(EventsConfig.PlayerSeekEnd, function () {
        _this2.waitingBar.hideWaiting();
      });
      this.events.on(EventsConfig.PlayerPlay, function () {
        _this2.waitingBar.hideWaiting();

        _this2.events.emit(EventsConfig.ControlBarPlay, _this2);
      });
      this.events.on(EventsConfig.PlayerPause, function () {
        _this2.events.emit(EventsConfig.ControlBarPause, _this2);
      });
      this.events.on(EventsConfig.PlayerPlaying, function () {
        _this2.waitingBar.hideWaiting();
      });
      this.events.on(EventsConfig.PlayerOnSeek, function (time) {
        var duration = _this2.loadData.sourceData.duration;

        if (_this2.player.playerMode === 'LIVE') {
          if (time < duration * 1000) {
            _this2.events.emit(EventsConfig.ControlBarPauseLoading);
          }
        }
      });
      this.events.on(EventsConfig.ControlBarPauseLoading, function () {
        if (_this2.pauseButton.data.status !== 'pauseloading') {
          _this2.pauseButton.data.status = 'pauseloading';
        }

        _this2.replayButton.hide();

        _this2.playButton.hide();

        _this2.pauseButton.show();
      });
      this.events.on(EventsConfig.LivingStreamPlay, function () {// this.events.emit(Events.PlayerOnPlay, this)
      });
      toolkit_Delegator(this.options.$container).on('click', '.' + ControlBarController_cssName.playButton, function () {
        if (_this2.player.status !== 'play') {
          _this2.events.emit(EventsConfig.PlayerOnPlay, _this2);
        }
      });
      toolkit_Delegator(this.options.$container).on('click', '.' + ControlBarController_cssName.pauseButton, function () {
        if (_this2.player.status !== 'pause') {
          _this2.events.emit(EventsConfig.PlayerOnPause, _this2);
        }
      });
      toolkit_Delegator(this.options.$container).on('click', '.' + ControlBarController_cssName.replayButton, function () {
        _this2.events.emit(EventsConfig.PlayerOnSeek, _this2.player.startTime); // this.events.emit(Events.PlayerOnPlay, this)

      });
    }
  }, {
    key: "bindProgressEvent",
    value: function bindProgressEvent() {
      this.progressBar.initProps();
      this.progressBar.bindEvent();
    }
  }, {
    key: "bindVolumeEvent",
    value: function bindVolumeEvent() {
      this.volumeBar.initProps();
      this.volumeBar.initVolumeSize();
      this.volumeBar.bindEvent();
    }
  }, {
    key: "drawLayout",
    value: function drawLayout() {
      var $container = this.options.$container;
      var $box = this.container.element;
      $container.append($box);
    }
  }, {
    key: "destroy",
    value: function destroy() {
      this.removeEventListenerGlobal();
      this.container.destroy();
    }
  }, {
    key: "removeEventListenerGlobal",
    value: function removeEventListenerGlobal() {
      if (this.progressBar.progressDragEvent) {
        this.progressBar.progressDragEvent.removeEventListenerAll();
      }

      if (this.volumeBar.volumeDragEvent) {
        this.volumeBar.volumeDragEvent.removeEventListenerAll();
      }

      this.fullPage.removeEventListenerAll();
      this.fullScreen.removeEventListenerAll();
    }
  }]);

  return ControlBarController;
}(base_BaseController);

/* harmony default export */ var control_bar_ControlBarController = (ControlBarController_ControlBarController);
// EXTERNAL MODULE: ../node_modules/webworkify-webpack/index.js
var webworkify_webpack = __webpack_require__(44);
var webworkify_webpack_default = /*#__PURE__*/__webpack_require__.n(webworkify_webpack);

// CONCATENATED MODULE: ../src/data-processor/dataProcessorController.js








function dataProcessorController_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (dataProcessorController_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function dataProcessorController_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: demux and decode 
 * @author: liuliguo 
 * @file: dataProcessorController.js
 */




var dataProcessorController_DataProcessorController = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(DataProcessorController, _BaseClass);

  var _super = dataProcessorController_createSuper(DataProcessorController);

  function DataProcessorController(options) {
    var _this;

    classCallCheck_default()(this, DataProcessorController);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "isLast", false);

    _this.type = options.type;
    _this.libPath = options.libPath;
    _this.player = options.player;

    _this.init();

    return _this;
  }

  createClass_default()(DataProcessorController, [{
    key: "init",
    value: function init() {
      var type = this.type;

      if (type == 'ts') {
        this.initNornalWorker();
      }

      this.bindEvent();
      this.loadjs();
    }
  }, {
    key: "initNornalWorker",
    value: function initNornalWorker() {
      this.processor = this.initWorker();
    }
  }, {
    key: "initWorker",
    value: function initWorker() {
      var _this2 = this;

      var processor = webworkify_webpack_default()(/*require.resolve*/(130));

      processor.onmessage = function (event) {
        var workerData = event.data;
        var type = workerData.type;
        var data = workerData.data;

        switch (type) {
          case 'dataProcessorReady':
            _this2.onDataProcessorReady();

            break;

          case 'decoded':
            _this2.onDecoded(data);

            break;

          case 'demuxedAAC':
            if (_this2.player.playerMode !== 'LIVE') {
              _this2.onDemuxedAAC(data);
            }

            break;

          case 'partEnd':
            _this2.onPartEnd(data);

            break;

          case 'resetEnd':
            _this2.onResetEnd();

            break;

          case 'maxPTS':
            _this2.onMaxPTS(data);

            break;

          case 'flushEnd':
            _this2.onFlushEnd(data);

            break;
        }
      };

      return processor;
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this3 = this;

      this.events.on(EventsConfig.DemuxStartDemux, this.onStartDemux.bind(this));
      this.events.on(EventsConfig.DemuxLast, function () {
        _this3.isLast = true;
      });
      this.events.on(EventsConfig.DecodeFlush, function () {
        _this3.flush();
      });
    }
  }, {
    key: "flush",
    value: function flush() {
      this.processor.postMessage({
        type: 'flush'
      });
    }
  }, {
    key: "loadjs",
    value: function loadjs() {
      this.processor.postMessage({
        type: 'loadwasm',
        libPath: this.libPath
      });
    }
  }, {
    key: "reset",
    value: function reset() {
      this.isLast = false;
      this.processor.terminate();
      this.initNornalWorker();
      this.loadjs();
    }
  }, {
    key: "onFlushEnd",
    value: function onFlushEnd(data) {
      this.events.emit(EventsConfig.DecodeFlushEnd, data);
    }
  }, {
    key: "onMaxPTS",
    value: function onMaxPTS(data) {
      this.events.emit(EventsConfig.PlayerMaxPTS, data.maxAudioPTS, data.maxVideoPTS);
    }
  }, {
    key: "onDemuxedAAC",
    value: function onDemuxedAAC(pes) {
      this.events.emit(EventsConfig.DemuxAAC, pes);
    }
  }, {
    key: "onDataProcessorReady",
    value: function onDataProcessorReady() {
      if (this.player.seeking || this.player.reseting) {
        this.events.emit(EventsConfig.ProcessorResetEnd);
      } else {
        this.events.emit(EventsConfig.DataProcessorReady);
      }
    }
  }, {
    key: "onStartDemux",
    value: function onStartDemux(data) {
      if (this.player.reseting) {
        return;
      }

      this.logger.info('onStartDemux', 'postMessage to demux');

      if (data && data.arrayBuffer) {
        this.processor.postMessage({
          type: 'startDemux',
          data: data.arrayBuffer,
          isLast: this.isLast
        }, [data.arrayBuffer.buffer]);
        this.logger.info('onStartDemux', 'posted');
      } else {
        this.logger.error('onStartDemux', 'data is null', 'data:', data);
      }
    }
  }, {
    key: "onDecoded",
    value: function onDecoded(data) {
      if (this.player.reseting) {
        return;
      }

      this.events.emit(EventsConfig.DecodeDecoded, data);
    }
  }, {
    key: "onPartEnd",
    value: function onPartEnd(data) {
      this.events.emit(EventsConfig.DecodeApppendEnd, data);
    }
  }, {
    key: "onResetEnd",
    value: function onResetEnd() {
      this.events.emit(EventsConfig.ProcessorResetEnd);
    }
  }]);

  return DataProcessorController;
}(base_BaseClass);


// CONCATENATED MODULE: ../src/action/StreamController.js








function StreamController_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (StreamController_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function StreamController_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: the player main stream controller, start demux and decode, load next ts packet
 * @author: liuliguo 
 * @file: StreamController.js
 */




var StreamController_StreamController = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(StreamController, _BaseClass);

  var _super = StreamController_createSuper(StreamController);

  function StreamController(options) {
    var _this;

    classCallCheck_default()(this, StreamController);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "currentIndex", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "retryTime", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "dataReady", {
      audioReady: false,
      imageReady: false
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "hasInit", false);

    defineProperty_default()(assertThisInitialized_default()(_this), "loadDataStatus", 'loading');

    defineProperty_default()(assertThisInitialized_default()(_this), "duration", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "tsNumber", 0);

    _this.loadData = options.loadData;
    _this.imagePlayer = options.imagePlayer;
    _this.audioPlayer = options.audioPlayer;
    _this.player = options.player;

    _this.bindEvent();

    return _this;
  }

  createClass_default()(StreamController, [{
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      this.events.on(EventsConfig.LoadDataRead, function (data) {
        _this2.onRead(data);
      });
      this.events.on(EventsConfig.DemuxVideo, function (data, isLast) {
        _this2.onVideoDemuxed(data, isLast);
      });
      this.events.on(EventsConfig.DemuxAAC, function (data) {
        _this2.onAACDemuxed(data);
      });
      this.events.on(EventsConfig.DecodeDecoded, function (data) {
        _this2.onDecoded(data);
      });
      this.events.on(EventsConfig.DecodeApppendEnd, function (data) {
        _this2.onAppendEnd(data);
      });
      this.events.on(EventsConfig.ImagePlayerReady, function () {
        _this2.logger.info('bindevent', 'Events.ImagePlayerReady');

        _this2.checkDataReady('imageReady');
      });
      this.events.on(EventsConfig.AudioPlayerDataReady, function () {
        _this2.logger.info('bindevent', 'Events.AudioPlayerDataReady');

        _this2.player.receiveAACTime = null;

        _this2.checkDataReady('audioReady');
      });
      this.events.on(EventsConfig.AudioPlayerWait, function () {
        _this2.dataReady.audioReady = false;

        _this2.events.emit(EventsConfig.PlayerWait, 'audioPlayer');
      });
      this.events.on(EventsConfig.ImagePlayerWait, function () {
        _this2.dataReady.imageReady = false;

        _this2.events.emit(EventsConfig.PlayerWait, 'imagePlayer');
      });
      this.events.on(EventsConfig.ImagePlayerEnd, function () {
        _this2.logger.info('bindevent', '........imageplayer end');

        if (_this2.options.player.playerMode === 'LIVE') {
          _this2.events.emit(EventsConfig.PlayerOnSeek, 0);

          _this2.events.emit(EventsConfig.LivingReloadFile);
        } else {
          _this2.events.emit(EventsConfig.PlayerEnd);
        }
      });
      this.events.on(EventsConfig.PlayerWait, function () {
        _this2.logger.warn('player status wait');

        _this2.player.status = 'wait';

        if (_this2.loadDataStatus === 'loadend') {
          _this2.loadDataStatus = 'loading';

          _this2.loadNext();
        }
      });
      this.events.on(EventsConfig.PlayerLoadNext, function () {
        if (_this2.loadDataStatus === 'loadend') {
          _this2.loadDataStatus = 'loading';

          _this2.loadNext();
        }
      });
      this.events.on(EventsConfig.DecodeFlushEnd, function (data) {
        _this2.logger.info('flushend>>>>>>>>>>>>>>>', data);

        _this2.imagePlayer.maxPTS = data; // this.events.emit(Events.LivingReloadFile);
      });
    }
  }, {
    key: "checkDataReady",
    value: function checkDataReady(type) {
      var dataReady = this.dataReady;
      dataReady[type] = true;

      if (this.player.playerMode === 'LIVE') {
        if (dataReady.imageReady) {
          this.events.emit(EventsConfig.StreamDataReady);
          return;
        }
      }

      var keys = Object.keys(dataReady);
      var num = 0;

      for (var i = 0; i < keys.length; i++) {
        if (!dataReady[keys[i]]) {
          break;
        } else {
          num++;
        }
      } // debugger;


      if (num == keys.length) {
        this.events.emit(EventsConfig.StreamDataReady);
      }
    }
  }, {
    key: "setBaseInfo",
    value: function setBaseInfo(info) {
      // debugger;
      this.duration = info.duration;
      this.tsNumber = info.tsNumber;
    }
  }, {
    key: "reset",
    value: function reset() {
      this.dataReady = {
        audioReady: false,
        imageReady: false
      };
      this.currentIndex = null;
      this.loadDataStatus = 'loading';
    }
  }, {
    key: "startLoad",
    value: function startLoad(index) {
      this.logger.info('startLoad', 'index:', index);
      this.currentIndex = index;
      this.player.currentIndex = index;
      this.events.emit(EventsConfig.LoadDataReadBufferByNo, index);
    }
  }, {
    key: "loadNext",
    value: function loadNext() {
      if (this.player.reseting) {
        return;
      }

      if (this.currentIndex >= this.tsNumber) {
        this.logger.info('loadNext', 'load end', 'currentIndex', this.currentIndex, 'tsNumber:', this.tsNumber);
        return;
      }

      this.currentIndex += 1;
      this.player.currentIndex = this.currentIndex;
      this.logger.info('loadNext', 'load next ts', 'tsno:', this.currentIndex);
      this.events.emit(EventsConfig.LoadDataReadBufferByNo, this.currentIndex);
    }
  }, {
    key: "onDecoded",
    value: function onDecoded(dataArray) {
      var _this3 = this;

      dataArray.forEach(function (data) {
        if (_this3.player.reseting) {
          return;
        }

        if (data.pts >= _this3.player.currentTime) {
          _this3.imagePlayer.push(data);
        }
      });
    }
  }, {
    key: "onAppendEnd",
    value: function onAppendEnd(data) {
      if (data) {
        // debugger;
        this.logger.info('onAppendEnd', 'events.decodeFlush', data);
        this.events.emit(EventsConfig.DecodeFlush);
        return;
      }

      this.logger.info('onAppendEnd', 'start load next ts condition', this.checkBuffer(), this.currentIndex);

      if (this.checkBuffer() && this.currentIndex !== null) {
        this.logger.info('onAppendEnd', 'load next ts. currentIndex:', this.currentIndex);
        this.loadNext();
        return;
      }

      this.loadDataStatus = 'loadend';
      this.logger.info('onAppendEnd', 'load ts stop');
    }
  }, {
    key: "onAACDemuxed",
    value: function onAACDemuxed(dataArray) {
      var _this4 = this;

      if (this.player.reseting) {
        return;
      }

      dataArray.forEach(function (data) {
        if (data.PTS >= _this4.player.currentTime || data.audioEnd) {
          if (!_this4.player.receiveAACTime && _this4.player.seeking) {
            _this4.player.receiveAACTime = Date.now();
          }

          _this4.audioPlayer.send(data);
        }
      });
    }
  }, {
    key: "onVideoDemuxed",
    value: function onVideoDemuxed(data) {
      if (this.player.reseting) {
        return;
      }

      this.events.emit(EventsConfig.DecodeStartDecode, data);
    }
  }, {
    key: "checkBuffer",
    value: function checkBuffer() {
      var player = this.player;
      var time = player.currentTime;
      var buffer = player.buffer();
      var maxTime = buffer[1] || 0;
      var bufferLength = maxTime - time;

      if (bufferLength >= player.maxBufferLength) {
        return false;
      } else {
        return true;
      }
    }
  }, {
    key: "onRead",
    value: function onRead(data) {
      if (this.player.reseting) {
        console.error('onRead reseting');
        return;
      }

      if (data && data.arrayBuffer && data.no === this.currentIndex) {
        this.retryTime = 0;
        this.logger.warn('onRead', 'get stream data'); //start demux, get the video and audio

        if (data.no === this.tsNumber) {
          //the last one ts packet
          this.logger.info('onRead', 'the last ts');
          this.events.emit(EventsConfig.DemuxLast);
        }

        this.events.emit(EventsConfig.DemuxStartDemux, data);
      } else {
        this.logger.error('onRead', 'load ts failred', 'tsno:', this.currentIndex);
      }
    }
  }]);

  return StreamController;
}(base_BaseClass);


// CONCATENATED MODULE: ../src/ImagePlayer/ImageData.js








function ImageData_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (ImageData_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function ImageData_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: yuv data module
 * @author: liuliguo 
 * @file: ImageData.js
 */



var ImageData_ImageData = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(ImageData, _BaseClass);

  var _super = ImageData_createSuper(ImageData);

  function ImageData(options, playerMode) {
    var _this;

    classCallCheck_default()(this, ImageData);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "maxBufferLength", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "duration", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "pool", []);

    defineProperty_default()(assertThisInitialized_default()(_this), "start", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "end", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "offset", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "fps", 24);

    defineProperty_default()(assertThisInitialized_default()(_this), "playerMode", 'LIVE');

    _this.playerMode = playerMode;
    _this.maxBufferLength = options.maxBufferLength;
    return _this;
  }

  createClass_default()(ImageData, [{
    key: "push",
    value: function push(data) {
      var pool = this.pool;
      var length = pool.length;

      if (length === 0) {
        this.offset = data.pts;
        this.start = data.pts;
        this.fps = data.fps;
      }

      var index = this.insertSort(pool, data);

      if (pool[index - 1]) {
        pool[index - 1].duration = pool[index].pts - pool[index - 1].pts;
      }

      if (pool[index + 1]) {
        pool[index].duration = pool[index + 1].pts - pool[index].pts;
      }

      this.end = this.pool[length].pts + this.pool[length].duration;
      this.duration = this.end - this.start;
    }
  }, {
    key: "insertSort",
    value: function insertSort(array, value) {
      var length = array.length;

      if (length === 0) {
        array.push(value);
        return 0;
      }

      for (var i = 0; i < length; i++) {
        if (value.pts < array[i].pts) {
          var j = length;

          while (j > i) {
            array[j] = array[j - 1];
            j--;
          }

          array[i] = value;
          return i;
        }
      }

      array.push(value);
      return array.length - 1;
    }
  }, {
    key: "reset",
    value: function reset() {
      this.duration = 0;
      this.pool = [];
      this.start = 0;
      this.end = 0;
      this.offset = 0;
    }
  }, {
    key: "findByIndex",
    value: function findByIndex(index) {
      var length = this.buffer.length;

      if (index < length) {
        this.currentIndex = index;
        return this.buffer[index];
      } else {
        this.logger.error("input index ".concat(index, "is not found, current maxIndex is ").concat(length - 1));
        return null;
      }
    }
  }, {
    key: "find",
    value: function find(time) {
      var pool = this.pool;
      var length = pool.length;

      if (!this.isBuffered(time)) {
        return;
      }

      if (length === 0) {
        return;
      }

      if (length === 1) {
        return pool[0];
      } // debugger;


      var index = this.findIndex(time);

      if (index !== -1) {
        var image = pool[index];
        this.checkBuffer(time);
        return image;
      }
      /*else {
      return pool[pool.length -1];
      }*/


      return;
    }
  }, {
    key: "findIndex",
    value: function findIndex(time) {
      var pool = this.pool;
      var index = pool.findIndex(function (value) {
        var pts = parseInt(value.pts);
        return time >= pts && time < pts + value.duration;
      });
      return index;
    }
  }, {
    key: "isBuffered",
    value: function isBuffered(time) {
      if (this.playerMode === 'LIVE') {
        return time >= this.start && time <= this.end;
      } else {
        return time >= this.start && time < this.end;
      }
    }
  }, {
    key: "checkBuffer",
    value: function checkBuffer(time) {
      var duration = this.duration;
      var maxBufferLength = this.maxBufferLength;

      if (duration > maxBufferLength) {
        if (time > this.start) {
          var index = this.findIndex(time);
          var reduceBuffer = this.pool.splice(0, index);
          reduceBuffer.forEach(function (item) {
            item = null;
          });
          reduceBuffer = null;
          this.start = this.pool[0].pts;
          this.duration = this.end - this.start;
        }

        return false;
      } else {
        this.events.emit(EventsConfig.PlayerLoadNext);
      }

      return true;
    }
  }, {
    key: "buffer",
    value: function buffer() {
      return {
        start: this.start,
        end: this.end
      };
    }
  }]);

  return ImageData;
}(base_BaseClass);


// EXTERNAL MODULE: ../node_modules/yuv-canvas/src/yuv-canvas.js
var yuv_canvas = __webpack_require__(73);
var yuv_canvas_default = /*#__PURE__*/__webpack_require__.n(yuv_canvas);

// EXTERNAL MODULE: ../node_modules/yuv-buffer/yuv-buffer.js
var yuv_buffer = __webpack_require__(61);
var yuv_buffer_default = /*#__PURE__*/__webpack_require__.n(yuv_buffer);

// CONCATENATED MODULE: ../src/ImagePlayer/Screen.js








function Screen_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (Screen_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function Screen_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: render yuv on canvas
 * @author: liuliguo 
 * @file: Screen.js
 */




var Screen_Screen = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(Screen, _BaseClass);

  var _super = Screen_createSuper(Screen);

  function Screen(options) {
    var _this;

    classCallCheck_default()(this, Screen);

    _this = _super.call(this);

    defineProperty_default()(assertThisInitialized_default()(_this), "canvas", null);

    _this.setCanvas(options.canvas);

    _this.setRender();

    return _this;
  }

  createClass_default()(Screen, [{
    key: "setCanvas",
    value: function setCanvas(canvas) {
      this.canvas = canvas;
    }
  }, {
    key: "setRender",
    value: function setRender(canvas) {
      this.render = yuv_canvas_default.a.attach(canvas || this.canvas);
    }
  }, {
    key: "clear",
    value: function clear() {
      this.render.clear();
    }
  }, {
    key: "drawFrame",
    value: function drawFrame(data) {
      var st = Date.now();
      var buf_y = data.buf_y,
          buf_u = data.buf_u,
          buf_v = data.buf_v,
          width = data.width,
          height = data.height,
          stride_y = data.stride_y,
          stride_u = data.stride_u,
          stride_v = data.stride_v;
      var y, u, v, format, frameDisplay;
      var width_y = width;
      var height_y = height;
      var width_u = width_y / 2;
      var height_u = height_y / 2;
      y = {
        bytes: buf_y,
        stride: stride_y
      };
      u = {
        bytes: buf_u,
        stride: stride_u
      };
      v = {
        bytes: buf_v,
        stride: stride_v
      };
      format = yuv_buffer_default.a.format({
        width: width_y,
        height: height_y,
        chromaWidth: width_u,
        chromaHeight: height_u
      });
      frameDisplay = yuv_buffer_default.a.frame(format, y, u, v);
      this.render.drawFrame(frameDisplay);
      var endt = Date.now();

      if (endt - st > 10) {
        this.logger.warn('drawFrame', 'reandertime:', endt - st);
      }
    }
  }]);

  return Screen;
}(base_BaseClass);


// CONCATENATED MODULE: ../src/ImagePlayer/ImagePlayer.js








function ImagePlayer_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (ImagePlayer_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function ImagePlayer_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: play yuv data
 * @author: liuliguo 
 * @file: ImagePlayer.js
 */






var ImagePlayer_ImagePlayer = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(ImagePlayer, _BaseClass);

  var _super = ImagePlayer_createSuper(ImagePlayer);

  function ImagePlayer(options) {
    var _this;

    classCallCheck_default()(this, ImagePlayer);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "status", 'pause');

    defineProperty_default()(assertThisInitialized_default()(_this), "_currentTime", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "maxPTS", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "ready", false);

    defineProperty_default()(assertThisInitialized_default()(_this), "firstRender", false);

    _this.imageData = new ImageData_ImageData({
      events: options.events,
      maxBufferLength: options.maxBufferLength
    }, options.player.playerMode);
    _this.screen = new Screen_Screen({
      canvas: options.canvas
    });
    _this.playHandler = null;
    _this.player = options.player;
    _this.debug = options.debug || false;
    return _this;
  }

  createClass_default()(ImagePlayer, [{
    key: "setScreenRender",
    value: function setScreenRender(canvas) {
      this.screen.setCanvas(canvas);
      this.screen.setRender(canvas);
    }
  }, {
    key: "clear",
    value: function clear() {
      this.screen.clear();
    }
  }, {
    key: "play",
    value: function play(time) {
      if (this.status !== 'play') {
        this.status = 'play';
        this.render(time);
      }
    }
  }, {
    key: "pause",
    value: function pause() {
      if (this.status !== 'pause') {
        this.status = 'pause';
        clearTimeout(this.playHandler);
        this.playHandler = null;
      }
    }
  }, {
    key: "checkBuffer",
    value: function checkBuffer() {
      return this.imageData.checkBuffer(this.currentTime);
    }
  }, {
    key: "push",
    value: function push(data) {
      if (this.player.reseting) {
        return;
      }

      this.imageData.push(data);
      var end = this.end;
      var duration = end - this.player.currentTime;

      if (duration > Config["d" /* READY */].READYBUFFERLENGTH && !this.ready) {
        this.ready = true;
        this.status = 'ready';
        this.events.emit(EventsConfig.ImagePlayerReady);
      }

      this.events.emit(EventsConfig.ImagePlayerBuffeUpdate);
    }
  }, {
    key: "find",
    value: function find(time) {
      return this.imageData.find(time);
    }
  }, {
    key: "buffer",
    value: function buffer() {
      return this.imageData.buffer();
    }
  }, {
    key: "isBuffered",
    value: function isBuffered(time) {
      return this.imageData.isBuffered(time);
    }
  }, {
    key: "render",
    value: function render(time) {
      if (time < this.imageData.offset) {
        return;
      }

      var image = this.find(time);

      if (image) {
        if (!this.firstRender) {
          this.firstRender = true;
          this.events.emit(EventsConfig.PlayerLoadedMetaData, image.width, image.height);
        }

        this.screen.drawFrame(image);
        this.currentTime = image.pts;
        this.events.emit(EventsConfig.ImagePlayerRenderEnd, time);
        return image;
      } else {
        if (this.maxPTS && time >= this.maxPTS + this.fragDuration) {
          this.status = 'end';
          this.events.emit(EventsConfig.ImagePlayerEnd, this.maxPTS);
          return;
        }

        this.logger.warn('Events.ImagePlayerWait', time, this.start, this.end, this.maxPTS);
        this.logger.warn('render', 'not yuv data');
        this.status = 'wait';
        this.ready = false;
        this.events.emit(EventsConfig.ImagePlayerWait, 'image', 'this');
        return false;
      }
    }
  }, {
    key: "reset",
    value: function reset() {
      this.status = 'pause';
      this.ready = false;
      this.imageData.reset();
      this.maxPTS = null;
      this.currentTime = 0;
    }
  }, {
    key: "currentTime",
    set: function set(time) {
      this._currentTime = time;
    },
    get: function get() {
      return this._currentTime;
    }
  }, {
    key: "offset",
    get: function get() {
      return this.imageData.offset;
    }
  }, {
    key: "fragDuration",
    get: function get() {
      return Math.ceil(1000 / this.imageData.fps);
    }
  }, {
    key: "start",
    get: function get() {
      return this.imageData.start;
    }
  }, {
    key: "end",
    get: function get() {
      return this.imageData.end;
    }
  }, {
    key: "duration",
    get: function get() {
      return this.imageData.duration;
    }
  }]);

  return ImagePlayer;
}(base_BaseClass);


// CONCATENATED MODULE: ../src/ImagePlayer/LiveImagePlayer.js








function LiveImagePlayer_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (LiveImagePlayer_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function LiveImagePlayer_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: play yuv data
 * @author: liuliguo 
 * @file: ImagePlayer.js
 */






var LiveImagePlayer_LiveImagePlayer = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(LiveImagePlayer, _BaseClass);

  var _super = LiveImagePlayer_createSuper(LiveImagePlayer);

  function LiveImagePlayer(options) {
    var _this;

    classCallCheck_default()(this, LiveImagePlayer);

    _this = _super.call(this, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "status", 'pause');

    defineProperty_default()(assertThisInitialized_default()(_this), "_currentTime", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "maxPTS", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "ready", false);

    defineProperty_default()(assertThisInitialized_default()(_this), "firstRender", false);

    _this.imageData = new ImageData_ImageData({
      events: options.events,
      maxBufferLength: options.maxBufferLength
    }, options.player.playerMode);
    _this.screen = new Screen_Screen({
      canvas: options.canvas
    });
    _this.playHandler = null;
    _this.player = options.player;
    _this.debug = options.debug || false;
    return _this;
  }

  createClass_default()(LiveImagePlayer, [{
    key: "setScreenRender",
    value: function setScreenRender(canvas) {
      this.screen.setCanvas(canvas);
      this.screen.setRender(canvas);
    }
  }, {
    key: "clear",
    value: function clear() {
      this.screen.clear();
    }
  }, {
    key: "play",
    value: function play(time) {
      if (this.status !== 'play') {
        this.status = 'play';
        this.render(time);
      }
    }
  }, {
    key: "pause",
    value: function pause() {
      if (this.status !== 'pause') {
        this.status = 'pause';
        clearTimeout(this.playHandler);
        this.playHandler = null;
      }
    }
  }, {
    key: "checkBuffer",
    value: function checkBuffer() {
      return this.imageData.checkBuffer(this.currentTime);
    }
  }, {
    key: "push",
    value: function push(data) {
      if (this.player.reseting) {
        return;
      }

      this.imageData.push(data);
      var end = this.end;
      var duration = end - this.player.currentTime;

      if (duration > Config["d" /* READY */].READYBUFFERLENGTH && !this.ready) {
        this.ready = true;
        this.status = 'ready';
        this.events.emit(EventsConfig.ImagePlayerReady);
      }

      this.events.emit(EventsConfig.ImagePlayerBuffeUpdate);
    }
  }, {
    key: "find",
    value: function find(time) {
      return this.imageData.find(time);
    }
  }, {
    key: "buffer",
    value: function buffer() {
      return this.imageData.buffer();
    }
  }, {
    key: "isBuffered",
    value: function isBuffered(time) {
      return this.imageData.isBuffered(time);
    }
  }, {
    key: "render",
    value: function render(time) {
      if (time < this.imageData.offset) {
        return;
      }

      var image = this.find(time);

      if (image) {
        if (!this.firstRender) {
          this.firstRender = true;
          this.events.emit(EventsConfig.PlayerLoadedMetaData, image.width, image.height);
        } // debugger;


        this.screen.drawFrame(image);
        this.currentTime = image.pts;
        this.events.emit(EventsConfig.ImagePlayerRenderEnd, time);
        return image;
      } else {
        // debugger;
        if (this.maxPTS && time >= this.maxPTS + this.fragDuration) {
          // debugger;
          this.status = 'end';
          this.events.emit(EventsConfig.ImagePlayerEnd, this.maxPTS);
          return;
        }

        this.logger.warn('Events.ImagePlayerWait', time, this.start, this.end, this.maxPTS);
        this.logger.warn('render', 'not yuv data'); // debugger;
        // this.status = 'wait'
        // this.ready = false
        // this.events.emit(Events.ImagePlayerWait, 'image', 'this')
        // this.status = 'wait'

        this.ready = false; // this.events.emit(Events.ImagePlayerWait, 'image', 'this')

        this.events.emit(EventsConfig.ImagePlayerEnd, this.maxPTS);
        return false;
      }
    }
  }, {
    key: "reset",
    value: function reset() {
      this.status = 'pause';
      this.ready = false;
      this.imageData.reset();
      this.maxPTS = null;
      this.currentTime = 0;
    }
  }, {
    key: "currentTime",
    set: function set(time) {
      this._currentTime = time;
    },
    get: function get() {
      return this._currentTime;
    }
  }, {
    key: "offset",
    get: function get() {
      return this.imageData.offset;
    }
  }, {
    key: "fragDuration",
    get: function get() {
      return Math.ceil(1000 / this.imageData.fps);
    }
  }, {
    key: "start",
    get: function get() {
      return this.imageData.start;
    }
  }, {
    key: "end",
    get: function get() {
      return this.imageData.end;
    }
  }, {
    key: "duration",
    get: function get() {
      return this.imageData.duration;
    }
  }]);

  return LiveImagePlayer;
}(base_BaseClass);


// CONCATENATED MODULE: ../src/Player.js










function Player_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (Player_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function Player_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file Player.js
 * @desc
 * the player main stream
 * load data by url -> get the data -> ts demux -> get h265 data -> Webassmebly decode -> YUV data -> draw yuv to Canvas -> image and audio synv -> audio stream -> AudioContext decode and play
 * @author Jarry
 */




















var Player_Player = /*#__PURE__*/function (_BaseClass) {
  inherits_default()(Player, _BaseClass);

  var _super = Player_createSuper(Player);

  /**
   * @property {string} sourceURL - The url of the video to play
   * @property {string} source - The url of the video to play
   * @property {Object} defaultRate - The default value of playing rate
   * @property {string} type - The type of the video, such as HLS
   * @property {Object[]} rateList - The rate list of the player
   * @example <caption>Example of rateList.</caption>
   * // let options = {
  *        rateList:[
            {"url":"http://localhost/20190902/01/a5/029f8fad8868a7116f20d8ae5b075996.m3u8","id":51,"name":"720P","value":"720"},
            {"url":"http://localhost/20190902/f0/db/ee545466ced38973a9d60fe7f24ed409.m3u8","id":51,"name":"高清","value":"600"},
            {"url":"http://localhost/20190902/78/6c/5a5a99476f4f792e2e7a701ba1f6d5ad.m3u8","id":264,"name":"极速","value":"jisu"},
            {"url":"http://localhost/20190902/54/05/7e714a321d9e7d92c937582b2e439833.m3u8","id":265,"name":"流畅","value":"300"}]
        }
   * @property {Function} processURL - process the url of video source 
   * @property {Number} maxBufferLength - The maximum value of the buffer, its default value is 5000(ms)
   * @property {Boolean} autoPlay - If auto play after initializing the Player
   * @property {string} libPath - The path of decoder
   * @property {Boolean} preload - If pre load video before playing
   * @property {Number} startTime - Start time to play the video
   * @property {string} playbackRate - Playback speed
   * @property {Number} controlBarHeight - The height of the control bar
   * @property {AlertError} alertError - The alert info when error happens
   * @property {Worker} httpWorker - set User's web worker
   * @property {Function} afterLoadPlaylist - To handle operations after playlist is loaded
    * @property {monitorMode} no audio, only HLS video live streaming
   * @property {playerMode} VOD/LIVE ()
  */
  function Player(el) {
    var _this;

    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

    classCallCheck_default()(this, Player);

    _this = _super.call(this);

    defineProperty_default()(assertThisInitialized_default()(_this), "mode", Config["c" /* Config */].mode);

    defineProperty_default()(assertThisInitialized_default()(_this), "$container", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "componentsController", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "controlBarController", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "controlBarHeight", 50);

    defineProperty_default()(assertThisInitialized_default()(_this), "alertError", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "dataController", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "demuxer", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "decoder", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "preload", true);

    defineProperty_default()(assertThisInitialized_default()(_this), "startTime", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "screenWidth", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "screenHeight", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "options", {});

    _libPath.set(assertThisInitialized_default()(_this), {
      writable: true,
      value: Config["c" /* Config */].libPath
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "readyStatus", {
      dataProcessor: false,
      firstData: false,
      audioPlayer: false
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "reseting", false);

    _currentTime.set(assertThisInitialized_default()(_this), {
      writable: true,
      value: 0
    });

    _seek.set(assertThisInitialized_default()(_this), {
      writable: true,
      value: false
    });

    _playbackRate.set(assertThisInitialized_default()(_this), {
      writable: true,
      value: 1
    });

    _muted.set(assertThisInitialized_default()(_this), {
      writable: true,
      value: false
    });

    defineProperty_default()(assertThisInitialized_default()(_this), "maxBufferLength", Config["d" /* READY */].MAXBUFFERLENGTH);

    defineProperty_default()(assertThisInitialized_default()(_this), "seekSegmentNo", -1);

    defineProperty_default()(assertThisInitialized_default()(_this), "status", 'init');

    defineProperty_default()(assertThisInitialized_default()(_this), "loader", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "currentIndex", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "startIndex", 1);

    defineProperty_default()(assertThisInitialized_default()(_this), "loadData", null);

    defineProperty_default()(assertThisInitialized_default()(_this), "paused", false);

    defineProperty_default()(assertThisInitialized_default()(_this), "autoPlay", true);

    defineProperty_default()(assertThisInitialized_default()(_this), "duration", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "tsNumber", 0);

    defineProperty_default()(assertThisInitialized_default()(_this), "monitorMode", false);

    defineProperty_default()(assertThisInitialized_default()(_this), "playerMode", "LIVE");

    if (!el) {
      _this.logger.error('Please pass in a dom object as the display container');
    }

    _this.el = el;
    Object.assign(_this.options, options);
    _this.options.sourceURL = _this.options.sourceURL || _this.options.source;
    _this.options.streamList = _this.options.streamList || [];
    _this.options.events = toolkit_Events();
    _this.maxBufferLength = options.maxBufferLength !== undefined ? options.maxBufferLength : _this.maxBufferLength;
    _this.autoPlay = options.autoPlay !== undefined ? options.autoPlay : _this.autoPlay;

    classPrivateFieldSet_default()(assertThisInitialized_default()(_this), _libPath, options.libPath !== undefined ? options.libPath : classPrivateFieldGet_default()(assertThisInitialized_default()(_this), _libPath));

    _this.preload = options.preload === undefined ? _this.preload : options.preload;
    _this.startTime = options.startTime === undefined ? _this.startTime : options.startTime;
    _this.originStartTime = _this.startTime;
    _this.playbackRate = options.playbackRate === undefined ? _this.playbackRate : options.playbackRate;
    _this.monitorMode = options.monitorMode === undefined ? _this.monitorMode : options.monitorMode;
    _this.playerMode = options.playerMode === undefined ? _this.playerMode : options.playerMode;
    Config["c" /* Config */].playerMode = _this.playerMode;
    return _this;
  }

  createClass_default()(Player, [{
    key: "setAlertError",
    value: function setAlertError() {
      this.options.alertError = this.alertError = error_AlertError.getInstance({
        player: this,
        component: this.componentsController.alertBox,
        events: this.options.events
      });
    }
  }, {
    key: "setDataController",
    value: function setDataController() {
      this.dataController = data_DataController.getInstance({
        player: this,
        events: this.options.events
      });
    }
  }, {
    key: "setLoadData",
    value: function setLoadData() {
      this.dataController.setLoadData({
        player: this,
        events: this.options.events
      });
      this.loadData = this.dataController.loadData;
    }
  }, {
    key: "setComponentsController",
    value: function setComponentsController() {
      this.componentsController = components_ComponentsController.getInstance({
        $container: this.$container,
        $screenContainer: this.$screenContainer,
        $canvas: this.$canvas,
        $audioContainer: this.$audioContainer,
        $audio: this.$audio,
        loadData: this.loadData,
        bigPlayButtonColor: this.bigPlayButtonColor,
        player: this,
        events: this.options.events
      });
    }
  }, {
    key: "setControlBarController",
    value: function setControlBarController() {
      var options = Object.assign({}, this.options, {
        $container: this.$container,
        $screenContainer: this.$screenContainer,
        controlBarAutoHide: this.controlBarAutoHide,
        player: this
      });
      this.controlBarController = control_bar_ControlBarController.getInstance(options);
    }
  }, {
    key: "setLoadController",
    value: function setLoadController() {
      this.loaderController = loader_LoaderController.getInstance(this.options.type, {
        player: this,
        events: this.options.events
      });
    }
  }, {
    key: "setProcessorController",
    value: function setProcessorController() {
      this.processController = new dataProcessorController_DataProcessorController({
        type: 'ts',
        libPath: classPrivateFieldGet_default()(this, _libPath),
        events: this.options.events,
        player: this
      });
    }
  }, {
    key: "setStreamController",
    value: function setStreamController() {
      this.streamController = new StreamController_StreamController({
        events: this.options.events,
        loadData: this.loadData,
        imagePlayer: this.imagePlayer,
        audioPlayer: this.audioPlayer,
        player: this
      });
    }
  }, {
    key: "setImagerPlayer",
    value: function setImagerPlayer() {
      if (this.playerMode === 'LIVE') {
        this.imagePlayer = new LiveImagePlayer_LiveImagePlayer({
          events: this.options.events,
          canvas: this.$canvas,
          maxBufferLength: this.maxBufferLength,
          player: this
        });
      } else {
        this.imagePlayer = new ImagePlayer_ImagePlayer({
          events: this.options.events,
          canvas: this.$canvas,
          maxBufferLength: this.maxBufferLength,
          player: this
        });
      }
    }
  }, {
    key: "setAudioPlayer",
    value: function setAudioPlayer() {
      this.audioPlayer = new AudioPlayer_AudioPlayer({
        player: this,
        events: this.options.events,
        audioNode: this.$audio
      });
    }
  }, {
    key: "setAction",
    value: function setAction() {
      this.action = new Action_Action({
        player: this,
        screen: this.screen,
        imagePlayer: this.imagePlayer,
        loadData: this.loadData,
        audioPlayer: this.audioPlayer,
        events: this.options.events
      });
    }
  }, {
    key: "init",
    value: function init() {
      this.controlBarHeight = this.options.controlBarHeight || this.controlBarHeight;
      this.options.httpWorker = webworkify_webpack_default()(/*require.resolve*/(95), {
        name: 'httpWorker'
      });
      this.currentTime = this.startTime;
      this.addEl();
      this.setDataController();
      this.setLoadData();
      this.setComponentsController();
      this.setLoadController();
      this.setControlBarController();
      this.componentsController.setControlBarController(this.controlBarController);
      this.setAlertError();
      this.setProcessorController();
      this.setImagerPlayer();
      this.setAudioPlayer();
      this.setAction();
      this.setStreamController();
      this.componentsController.drawPoster();

      if (this.preload) {
        this.run();
      }

      this.bindEvent();
    }
  }, {
    key: "bindEvent",
    value: function bindEvent() {
      var _this2 = this;

      this.events.on(EventsConfig.PlayerOnPlay, function () {
        _this2.play();
      });
      this.events.on(EventsConfig.PlayerOnPause, function () {
        _this2.pause();
      });
      this.events.on(EventsConfig.PlayerOnVolume, function (value) {
        _this2.volume = value;
      });
      this.events.on(EventsConfig.DataProcessorReady, function () {
        _this2.logger.info('bindEvent', 'decoder ready');

        _this2.checkReady('dataProcessor');
      });
      this.events.on(EventsConfig.AudioPlayerReady, function () {
        _this2.logger.info('bindEvent', 'audioPlayer ready');

        if (!_this2.seeking) {
          _this2.checkReady('audioPlayer');
        }
      });
      this.events.on(EventsConfig.PlayerReady, function () {
        _this2.logger.info('bindEvent', 'player ready');

        _this2.onReady();
      });
      this.events.on(EventsConfig.PlayerSpeedTo, function (data) {
        _this2.changeSpeed(data);
      });
      this.events.on(EventsConfig.PlayerChangeRate, function (data) {
        _this2.changeRate(data);
      });
      this.events.on(EventsConfig.PlayerWait, function () {
        // debugger;
        _this2.onWait();
      });
      this.events.on(EventsConfig.PlayerPlay, function () {
        _this2.onPlay();
      });
      this.events.on(EventsConfig.LoaderPlayListLoaded, function (data) {
        if (typeof _this2.options.afterLoadPlaylist == 'function') {
          _this2.options.afterLoadPlaylist(_this2.loadData.sourceData);
        }

        var sourceData = data.loadData.sourceData;
        _this2.duration = sourceData.duration;
        _this2.tsNumber = sourceData.length;

        _this2.streamController.setBaseInfo({
          duration: _this2.duration,
          tsNumber: _this2.tsNumber
        });

        _this2.dataController.startLoad(_this2.startTime);

        _this2.setStartTime(_this2.originStartTime);
      });
      this.events.on(EventsConfig.LoadDataFirstLoaded, function (buffer) {
        _this2.logger.info('bindEvent', 'first data ready');

        _this2.startIndex = buffer.no;
        _this2.streamController.currentIndex = buffer.no;

        _this2.checkReady('firstData');
      });
      this.events.on(EventsConfig.StreamDataReady, function () {
        _this2.logger.info('bindEvent', 'dataReady');

        _this2.onDataReady();
      });
      this.events.on(EventsConfig.PlayerLoadedMetaData, function (width, height) {
        _this2.setCanvas();

        _this2.resizeScreen(width, height);
      });
      this.events.on(EventsConfig.PlayerEnd, function () {
        _this2.status = 'end';
      });
      this.events.on(EventsConfig.ImagePlayerBuffeUpdate, function () {
        var buffer = _this2.buffer();

        _this2.events.emit(EventsConfig.PlayerbufferUpdate, buffer);
      });
      this.events.on(EventsConfig.PlayerOnSeek, function (time) {
        _this2.seek(Math.floor(time));
      });
      this.events.on(EventsConfig.PlayerAlert, function (content) {
        _this2.alertError.show(content);
      });
      this.events.on(EventsConfig.PlayerThrowError, function (errors) {
        ThrowError["a" /* throwError */].apply(_this2, errors);
      });
    }
  }, {
    key: "reset",
    value: function reset(value) {
      if (this.action) {
        this.action.reset(value);
      }
    }
  }, {
    key: "switchPlaylist",
    value: function switchPlaylist(url, callback) {
      this.loaderController.switchPlaylist(url, callback);
    }
    /**
     * @method
     * @name changeSpeed
     * @param {Object} data - data.value, The value of playback speed
     * @description Change the playback speed, such as 1, 0.5, 1.5, 2...*/

  }, {
    key: "changeSpeed",
    value: function changeSpeed() {
      var data = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      this.playbackRate = data.value || 1;
    }
  }, {
    key: "setStartTime",
    value: function setStartTime(time) {
      this.startTime = time;
    }
    /**
     * @method
     * @name changeRate
     * @param {Object} data - The url of the video source
     * @param {function} callback - Function to handle after changing the video source 
     * @description Change the rate of the video source, such as 720P, HD...*/

  }, {
    key: "changeRate",
    value: function changeRate(data) {
      this.pause();
      this.events.emit(EventsConfig.ControlBarPauseLoading, this);
      this.setStartTime((this.currentTime - 5000) / 1000);
      this.changing = true;
      this.seeking = false;
      this.imagePlayer.firstRender = false;
      this.readyStatus = {
        dataProcessor: false,
        firstData: false,
        audioPlayer: false
      };
      this.reset(true);
      this.switchPlaylist(data.url);
    }
    /**
     * @method
     * @name changeSrc
     * @param {string} url - The url of the video source
     * @param {function} callback - Function to handle after changing the video source 
     * @description Change the source of the video to play*/

  }, {
    key: "changeSrc",
    value: function changeSrc(url, callback) {
      this.pause();
      this.events.emit(EventsConfig.ControlBarPauseLoading, this);
      this.events.emit(EventsConfig.PlayerChangeSrc, this);
      this.changing = true;
      this.seeking = false;
      this.imagePlayer.firstRender = false;
      this.readyStatus = {
        dataProcessor: false,
        firstData: false,
        audioPlayer: false
      };
      this.currentTime = this.startTime;
      this.imagePlayer.clear();
      this.reset(true);
      this.switchPlaylist(url, callback);
    }
  }, {
    key: "setCanvas",
    value: function setCanvas() {
      var $canvas = PlayerUtil_PlayerUtil.createCanvas(this);

      if (Element_Element.isElement(this.$canvas)) {
        if (this.$canvas.width && this.$canvas.height) {
          this.imagePlayer.setScreenRender($canvas);
          this.$canvas.replaceWith($canvas);
          this.$canvas = $canvas;
          return;
        }
      } else {
        this.$screen.appendChild($canvas);
        this.$canvas = $canvas;
      }
    }
    /**
     * @method
     * @name destroy
     * @description destroy the instance of Class Player*/

  }, {
    key: "destroy",
    value: function destroy() {
      if (this.controlBarController) {
        this.controlBarController.destroy();
        delete this.controlBarController;
      }

      if (this.$container) {
        this.el.removeChild(this.$container);
        delete this.$container;
      }

      this.decodeController.destroy();
      this.demuxController.destroy();
      this.loaderController.destroy();
    }
  }, {
    key: "run",
    value: function run() {
      this.loaderController.run();
    }
  }, {
    key: "checkReady",
    value: function checkReady(type) {
      var readyStatus = this.readyStatus;

      if (type && typeof type === 'string') {
        readyStatus[type] = true;
        var keys = Object.keys(readyStatus);

        for (var i = 0; i < keys.length; i++) {
          if (!readyStatus[keys[i]]) {
            return false;
          }
        }

        this.logger.info('checkReady', 'player ready');
        this.events.emit(EventsConfig.PlayerReady);
        return true;
      } else {
        this.logger.error('checkReady', 'check ready', 'type is no correct, type:', type);
        return false;
      }
    }
  }, {
    key: "addEl",
    value: function addEl() {
      var $container, $screen, $audioContainer, $audio;

      if (!this.el) {
        this.logger.error('addEl', 'not found el.', 'el:', this.options.el);
        return;
      }

      $container = PlayerUtil_PlayerUtil.createContainer(this);
      this.el.appendChild($container);
      this.$container = $container;
      $screen = PlayerUtil_PlayerUtil.createScreenContainer(this);
      this.$screen = $screen;
      $container.appendChild($screen);
      this.$screenContainer = $screen;
      this.setCanvas();
      $audio = PlayerUtil_PlayerUtil.createAudio(this);
      this.$audio = $audio;
      $audioContainer = PlayerUtil_PlayerUtil.createAudioContainer(this);
      $audioContainer.appendChild($audio);
      this.$audioContainer = $audioContainer;
      $container.appendChild($audioContainer);
    }
  }, {
    key: "onWait",
    value: function onWait() {
      this.logger.info('onWait', 'wait,wait,wait');
    }
  }, {
    key: "onPlay",
    value: function onPlay() {
      // debugger;
      this.logger.info('onPlay', 'play, play, play');
    }
  }, {
    key: "onReady",
    value: function onReady() {
      if (!this.changing) {
        this.componentsController.run();
      }

      if (this.changing) {
        this.logger.info('onReady', 'change ready', 'startIndex:', this.startIndex);
      }

      this.streamController.startLoad(this.startIndex);
    }
  }, {
    key: "onDataReady",
    value: function onDataReady() {
      // debugger;
      if (this.playerMode === 'LIVE') {
        this.play();
      }

      if (this.changing) {
        this.changing = false;
        this.play();
      }

      if (this.seeking || this.autoPlay && !this.paused) {
        this.play();
      }
    }
  }, {
    key: "buffer",
    value: function buffer() {
      var videoBuffered = this.imagePlayer.buffer();
      var audioPlayerBuffered = this.audioPlayer.buffer();
      var sTime = Math.max(videoBuffered.start, audioPlayerBuffered.start);
      var eTime = Math.min(videoBuffered.end, audioPlayerBuffered.end);

      if (sTime < eTime) {
        return [sTime, eTime];
      }

      return [0, 0];
    }
    /**
     * @method
     * @name play
     * @description play the video*/

  }, {
    key: "play",
    value: function play() {
      this.logger.info('play', this.status);

      if (this.status !== 'playing') {
        this.logger.info('start play');
        this.status = 'playing';
        this.paused = false;
        this.action.play(this.currentTime);
        this.events.emit(EventsConfig.PlayerPlay, this);
      }
    }
  }, {
    key: "on",
    value: function on(name, callback) {
      this.events.on('Player.' + name, callback);
    }
  }, {
    key: "off",
    value: function off(name, callback) {
      this.events.off('Player.' + name, callback);
    }
  }, {
    key: "once",
    value: function once(name, callback) {
      this.events.once('Player.' + name, callback);
    }
    /**
     * @method
     * @name pause
     * @description pause the video*/

  }, {
    key: "pause",
    value: function pause() {
      if (this.status != 'pause') {
        this.logger.info('pause');
        this.status = 'pause';
        this.action.pause();
        this.paused = true;
        this.events.emit(EventsConfig.PlayerPause, this);
      }
    }
    /**
     * @method
     * @name seek
     * @param {number} time - the duration of seeking
     * @description seek time to play*/

  }, {
    key: "seek",
    value: function seek(time) {
      if (time < this.startTime) {
        return;
      }

      if (time >= this.duration * 1000) {
        this.logger.info('seek', 'seek to time:', time);
        return;
      }

      this.seekTime = Date.now();
      this.seeking = true;
      this.currentTime = time;
      this.action.seek(time);
    }
  }, {
    key: "resizeScreen",
    value: function resizeScreen(width, height) {
      Element_Element.adaptSizeElement(width, height, this.$screenContainer, this.$canvas);
    }
  }, {
    key: "muted",
    get: function get() {
      return classPrivateFieldGet_default()(this, _muted);
    },
    set: function set(value) {
      classPrivateFieldSet_default()(this, _muted, !!value);
    }
  }, {
    key: "playbackRate",
    set: function set(value) {
      classPrivateFieldSet_default()(this, _playbackRate, value);
    },
    get: function get() {
      return classPrivateFieldGet_default()(this, _playbackRate);
    }
  }, {
    key: "seeking",
    set: function set(value) {
      classPrivateFieldSet_default()(this, _seek, value);

      if (value) {
        this.events.emit(EventsConfig.PlayerSeeking);
      } else {
        this.events.emit(EventsConfig.PlayerSeekEnd);
      }
    },
    get: function get() {
      return classPrivateFieldGet_default()(this, _seek);
    }
  }, {
    key: "currentTime",
    get: function get() {
      return classPrivateFieldGet_default()(this, _currentTime);
    },
    set: function set(time) {
      classPrivateFieldSet_default()(this, _currentTime, time);
    }
  }, {
    key: "volume",
    get: function get() {
      return this.audioPlayer.volume;
    },
    set: function set(value) {
      this.audioPlayer.volume = value;
    }
  }]);

  return Player;
}(base_BaseClass);

var _libPath = new WeakMap();

var _currentTime = new WeakMap();

var _seek = new WeakMap();

var _playbackRate = new WeakMap();

var _muted = new WeakMap();

/* harmony default export */ var src_Player = (Player_Player);
// CONCATENATED MODULE: ../src/GoldPlay.js








function GoldPlay_createSuper(Derived) { return function () { var Super = getPrototypeOf_default()(Derived), result; if (GoldPlay_isNativeReflectConstruct()) { var NewTarget = getPrototypeOf_default()(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn_default()(this, result); }; }

function GoldPlay_isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

/**
 * @copyright: Copyright (C) 2019
 * @desc: 
 * @author: liuliguo 
 * @file: GolePlay.js
 */







var GoldPlay_GoldPlay = /*#__PURE__*/function (_Player) {
  inherits_default()(GoldPlay, _Player);

  var _super = GoldPlay_createSuper(GoldPlay);

  // poster = ''
  // startTime = 1000
  // controlBarAutoHide = true
  // controlBarAutoHideTime = 1

  /**
   * GoldPlay is the class exposed to user and inherited from Player
   * @constructs
   * @param {Elemnent} el - The container of rendering player
   * @param {Object} options - The setting of the player
   */
  function GoldPlay(el, options) {
    var _this;

    classCallCheck_default()(this, GoldPlay);

    _this = _super.call(this, el, options);

    defineProperty_default()(assertThisInitialized_default()(_this), "libPath", null);

    _this.options.processURL = options.processURL;
    _this.libPath = options.libPath;

    _this.init();

    return _this;
  }
  /**
   * @method
   * @name getComponent
   * @param {String} name - component name
   * @description get the component registered in components map
   */


  createClass_default()(GoldPlay, null, [{
    key: "getComponent",
    value: function getComponent(name) {
      return CONPONENTS_MAP[name];
    }
    /**
     * @method
     * @name registerComponent
     * @param {String} name - component name
     * @param {Class} componentToAdd - The component class defined by user
     * @param {String} [pos=right] - Which side of control bar
     * @param {number} [index=-1] - Display index, last by default
     * @description register the new component to components map and it will be instantiated and rendered when player is inited
     */

  }, {
    key: "registerComponent",
    value: function registerComponent(name, componentToAdd) {
      var pos = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'right';
      var index = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : -1;

      if (typeof name !== 'string' || !name) {
        throw new Error("Illegal component name, \"".concat(name, "\"; must be a non-empty string."));
      }

      var isComp = Object.prototype.isPrototypeOf.call(base_BaseComponent, componentToAdd.prototype);

      if (!isComp) {
        throw new Error("Illegal component, \"".concat(name, "\"; must be a BaseComponent subclass."));
      }

      CONPONENTS_MAP[name] = componentToAdd;
      components_ComponentsController.addComponet(name);

      if (pos === 'left') {
        control_bar_NearControlBar.addCustomControl(name, index);
      } else {
        control_bar_SideControlBar.addCustomControl(name, index);
      }
    }
  }]);

  return GoldPlay;
}(src_Player);

/* harmony default export */ var src_GoldPlay = __webpack_exports__["default"] = (GoldPlay_GoldPlay);

/***/ }),
/* 88 */
/***/ (function(module, exports) {

function _isNativeReflectConstruct() {
  if (typeof Reflect === "undefined" || !Reflect.construct) return false;
  if (Reflect.construct.sham) return false;
  if (typeof Proxy === "function") return true;

  try {
    Date.prototype.toString.call(Reflect.construct(Date, [], function () {}));
    return true;
  } catch (e) {
    return false;
  }
}

module.exports = _isNativeReflectConstruct;

/***/ }),
/* 89 */
/***/ (function(module, exports) {

function _isNativeFunction(fn) {
  return Function.toString.call(fn).indexOf("[native code]") !== -1;
}

module.exports = _isNativeFunction;

/***/ }),
/* 90 */
/***/ (function(module, exports, __webpack_require__) {

/*
Copyright (c) 2014-2016 Brion Vibber <brion@pobox.com>

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
MPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
(function() {
	"use strict";

	var FrameSink = __webpack_require__(49),
		YCbCr = __webpack_require__(91);

	/**
	 * @param {HTMLCanvasElement} canvas - HTML canvas eledment to attach to
	 * @constructor
	 */
	function SoftwareFrameSink(canvas) {
		var self = this,
			ctx = canvas.getContext('2d'),
			imageData = null,
			resampleCanvas = null,
			resampleContext = null;



		function initImageData(width, height) {
			imageData = ctx.createImageData(width, height);

			// Prefill the alpha to opaque
			var data = imageData.data,
				pixelCount = width * height * 4;
			for (var i = 0; i < pixelCount; i += 4) {
				data[i + 3] = 255;
			}
		}

		function initResampleCanvas(cropWidth, cropHeight) {
			resampleCanvas = document.createElement('canvas');
			resampleCanvas.width = cropWidth;
			resampleCanvas.height = cropHeight;
			resampleContext = resampleCanvas.getContext('2d');
		}

		/**
		 * Actually draw a frame into the canvas.
		 * @param {YUVFrame} buffer - YUV frame buffer object to draw
		 */
		self.drawFrame = function drawFrame(buffer) {
			var format = buffer.format;

			if (canvas.width !== format.displayWidth || canvas.height !== format.displayHeight) {
				// Keep the canvas at the right size...
				canvas.width = format.displayWidth;
				canvas.height = format.displayHeight;
			}

			if (imageData === null ||
					imageData.width != format.width ||
					imageData.height != format.height) {
				initImageData(format.width, format.height);
			}

			// YUV -> RGB over the entire encoded frame
			YCbCr.convertYCbCr(buffer, imageData.data);

			var resample = (format.cropWidth != format.displayWidth || format.cropHeight != format.displayHeight);
			var drawContext;
			if (resample) {
				// hack for non-square aspect-ratio
				// putImageData doesn't resample, so we have to draw in two steps.
				if (!resampleCanvas) {
					initResampleCanvas(format.cropWidth, format.cropHeight);
				}
				drawContext = resampleContext;
			} else {
				drawContext = ctx;
			}

			// Draw cropped frame to either the final or temporary canvas
			drawContext.putImageData(imageData,
				-format.cropLeft, -format.cropTop, // must offset the offset
				format.cropLeft, format.cropTop,
				format.cropWidth, format.cropHeight);

			if (resample) {
				ctx.drawImage(resampleCanvas, 0, 0, format.displayWidth, format.displayHeight);
			}
		};

		self.clear = function() {
			ctx.clearRect(0, 0, canvas.width, canvas.height);
		};

		return self;
	}

	SoftwareFrameSink.prototype = Object.create(FrameSink.prototype);

	module.exports = SoftwareFrameSink;
})();


/***/ }),
/* 91 */
/***/ (function(module, exports, __webpack_require__) {

/*
Copyright (c) 2014-2019 Brion Vibber <brion@pobox.com>

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
MPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
(function() {
	"use strict";

	var depower = __webpack_require__(92);

	/**
	 * Basic YCbCr->RGB conversion
	 *
	 * @author Brion Vibber <brion@pobox.com>
	 * @copyright 2014-2019
	 * @license MIT-style
	 *
	 * @param {YUVFrame} buffer - input frame buffer
	 * @param {Uint8ClampedArray} output - array to draw RGBA into
	 * Assumes that the output array already has alpha channel set to opaque.
	 */
	function convertYCbCr(buffer, output) {
		var width = buffer.format.width | 0,
			height = buffer.format.height | 0,
			hdec = depower(buffer.format.width / buffer.format.chromaWidth) | 0,
			vdec = depower(buffer.format.height / buffer.format.chromaHeight) | 0,
			bytesY = buffer.y.bytes,
			bytesCb = buffer.u.bytes,
			bytesCr = buffer.v.bytes,
			strideY = buffer.y.stride | 0,
			strideCb = buffer.u.stride | 0,
			strideCr = buffer.v.stride | 0,
			outStride = width << 2,
			YPtr = 0, Y0Ptr = 0, Y1Ptr = 0,
			CbPtr = 0, CrPtr = 0,
			outPtr = 0, outPtr0 = 0, outPtr1 = 0,
			colorCb = 0, colorCr = 0,
			multY = 0, multCrR = 0, multCbCrG = 0, multCbB = 0,
			x = 0, y = 0, xdec = 0, ydec = 0;

		if (hdec == 1 && vdec == 1) {
			// Optimize for 4:2:0, which is most common
			outPtr0 = 0;
			outPtr1 = outStride;
			ydec = 0;
			for (y = 0; y < height; y += 2) {
				Y0Ptr = y * strideY | 0;
				Y1Ptr = Y0Ptr + strideY | 0;
				CbPtr = ydec * strideCb | 0;
				CrPtr = ydec * strideCr | 0;
				for (x = 0; x < width; x += 2) {
					colorCb = bytesCb[CbPtr++] | 0;
					colorCr = bytesCr[CrPtr++] | 0;

					// Quickie YUV conversion
					// https://en.wikipedia.org/wiki/YCbCr#ITU-R_BT.2020_conversion
					// multiplied by 256 for integer-friendliness
					multCrR   = (409 * colorCr | 0) - 57088 | 0;
					multCbCrG = (100 * colorCb | 0) + (208 * colorCr | 0) - 34816 | 0;
					multCbB   = (516 * colorCb | 0) - 70912 | 0;

					multY = 298 * bytesY[Y0Ptr++] | 0;
					output[outPtr0    ] = (multY + multCrR) >> 8;
					output[outPtr0 + 1] = (multY - multCbCrG) >> 8;
					output[outPtr0 + 2] = (multY + multCbB) >> 8;
					outPtr0 += 4;

					multY = 298 * bytesY[Y0Ptr++] | 0;
					output[outPtr0    ] = (multY + multCrR) >> 8;
					output[outPtr0 + 1] = (multY - multCbCrG) >> 8;
					output[outPtr0 + 2] = (multY + multCbB) >> 8;
					outPtr0 += 4;

					multY = 298 * bytesY[Y1Ptr++] | 0;
					output[outPtr1    ] = (multY + multCrR) >> 8;
					output[outPtr1 + 1] = (multY - multCbCrG) >> 8;
					output[outPtr1 + 2] = (multY + multCbB) >> 8;
					outPtr1 += 4;

					multY = 298 * bytesY[Y1Ptr++] | 0;
					output[outPtr1    ] = (multY + multCrR) >> 8;
					output[outPtr1 + 1] = (multY - multCbCrG) >> 8;
					output[outPtr1 + 2] = (multY + multCbB) >> 8;
					outPtr1 += 4;
				}
				outPtr0 += outStride;
				outPtr1 += outStride;
				ydec++;
			}
		} else {
			outPtr = 0;
			for (y = 0; y < height; y++) {
				xdec = 0;
				ydec = y >> vdec;
				YPtr = y * strideY | 0;
				CbPtr = ydec * strideCb | 0;
				CrPtr = ydec * strideCr | 0;

				for (x = 0; x < width; x++) {
					xdec = x >> hdec;
					colorCb = bytesCb[CbPtr + xdec] | 0;
					colorCr = bytesCr[CrPtr + xdec] | 0;

					// Quickie YUV conversion
					// https://en.wikipedia.org/wiki/YCbCr#ITU-R_BT.2020_conversion
					// multiplied by 256 for integer-friendliness
					multCrR   = (409 * colorCr | 0) - 57088 | 0;
					multCbCrG = (100 * colorCb | 0) + (208 * colorCr | 0) - 34816 | 0;
					multCbB   = (516 * colorCb | 0) - 70912 | 0;

					multY = 298 * bytesY[YPtr++] | 0;
					output[outPtr    ] = (multY + multCrR) >> 8;
					output[outPtr + 1] = (multY - multCbCrG) >> 8;
					output[outPtr + 2] = (multY + multCbB) >> 8;
					outPtr += 4;
				}
			}
		}
	}

	module.exports = {
		convertYCbCr: convertYCbCr
	};
})();


/***/ }),
/* 92 */
/***/ (function(module, exports) {

/*
Copyright (c) 2014-2016 Brion Vibber <brion@pobox.com>

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
MPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
(function() {
  "use strict";

  /**
   * Convert a ratio into a bit-shift count; for instance a ratio of 2
   * becomes a bit-shift of 1, while a ratio of 1 is a bit-shift of 0.
   *
   * @author Brion Vibber <brion@pobox.com>
   * @copyright 2016
   * @license MIT-style
   *
   * @param {number} ratio - the integer ratio to convert.
   * @returns {number} - number of bits to shift to multiply/divide by the ratio.
   * @throws exception if given a non-power-of-two
   */
  function depower(ratio) {
    var shiftCount = 0,
      n = ratio >> 1;
    while (n != 0) {
      n = n >> 1;
      shiftCount++
    }
    if (ratio !== (1 << shiftCount)) {
      throw 'chroma plane dimensions must be power of 2 ratio to luma plane dimensions; got ' + ratio;
    }
    return shiftCount;
  }

  module.exports = depower;
})();


/***/ }),
/* 93 */
/***/ (function(module, exports, __webpack_require__) {

/*
Copyright (c) 2014-2016 Brion Vibber <brion@pobox.com>

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
MPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
(function() {
	"use strict";

	var FrameSink = __webpack_require__(49),
		shaders = __webpack_require__(94);

	/**
	 * Warning: canvas must not have been used for 2d drawing prior!
	 *
	 * @param {HTMLCanvasElement} canvas - HTML canvas element to attach to
	 * @constructor
	 */
	function WebGLFrameSink(canvas) {
		var self = this,
			gl = WebGLFrameSink.contextForCanvas(canvas),
			debug = false; // swap this to enable more error checks, which can slow down rendering

		if (gl === null) {
			throw new Error('WebGL unavailable');
		}

		// GL!
		function checkError() {
			if (debug) {
				err = gl.getError();
				if (err !== 0) {
					throw new Error("GL error " + err);
				}
			}
		}

		function compileShader(type, source) {
			var shader = gl.createShader(type);
			gl.shaderSource(shader, source);
			gl.compileShader(shader);

			if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
				var err = gl.getShaderInfoLog(shader);
				gl.deleteShader(shader);
				throw new Error('GL shader compilation for ' + type + ' failed: ' + err);
			}

			return shader;
		}


		var program,
			unpackProgram,
			err;

		// In the world of GL there are no rectangles.
		// There are only triangles.
		// THERE IS NO SPOON.
		var rectangle = new Float32Array([
			// First triangle (top left, clockwise)
			-1.0, -1.0,
			+1.0, -1.0,
			-1.0, +1.0,

			// Second triangle (bottom right, clockwise)
			-1.0, +1.0,
			+1.0, -1.0,
			+1.0, +1.0
		]);

		var textures = {};
		var framebuffers = {};
		var stripes = {};
		var buf, positionLocation, unpackPositionLocation;
		var unpackTexturePositionBuffer, unpackTexturePositionLocation;
		var stripeLocation, unpackTextureLocation;
		var lumaPositionBuffer, lumaPositionLocation;
		var chromaPositionBuffer, chromaPositionLocation;

		function createOrReuseTexture(name) {
			if (!textures[name]) {
				textures[name] = gl.createTexture();
			}
			return textures[name];
		}

		function uploadTexture(name, width, height, data) {
			var texture = createOrReuseTexture(name);
			gl.activeTexture(gl.TEXTURE0);

			if (WebGLFrameSink.stripe) {
				var uploadTemp = !textures[name + '_temp'];
				var tempTexture = createOrReuseTexture(name + '_temp');
				gl.bindTexture(gl.TEXTURE_2D, tempTexture);
				if (uploadTemp) {
					// new texture
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
					gl.texImage2D(
						gl.TEXTURE_2D,
						0, // mip level
						gl.RGBA, // internal format
						width / 4,
						height,
						0, // border
						gl.RGBA, // format
						gl.UNSIGNED_BYTE, // type
						data // data!
					);
				} else {
					// update texture
					gl.texSubImage2D(
						gl.TEXTURE_2D,
						0, // mip level
						0, // x offset
						0, // y offset
						width / 4,
						height,
						gl.RGBA, // format
						gl.UNSIGNED_BYTE, // type
						data // data!
					);
				}

				var stripeTexture = textures[name + '_stripe'];
				var uploadStripe = !stripeTexture;
				if (uploadStripe) {
					stripeTexture = createOrReuseTexture(name + '_stripe');
				}
				gl.bindTexture(gl.TEXTURE_2D, stripeTexture);
				if (uploadStripe) {
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
					gl.texImage2D(
						gl.TEXTURE_2D,
						0, // mip level
						gl.RGBA, // internal format
						width,
						1,
						0, // border
						gl.RGBA, // format
						gl.UNSIGNED_BYTE, //type
						buildStripe(width, 1) // data!
					);
				}

			} else {
				gl.bindTexture(gl.TEXTURE_2D, texture);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
				gl.texImage2D(
					gl.TEXTURE_2D,
					0, // mip level
					gl.LUMINANCE, // internal format
					width,
					height,
					0, // border
					gl.LUMINANCE, // format
					gl.UNSIGNED_BYTE, //type
					data // data!
				);
			}
		}

		function unpackTexture(name, width, height) {
			var texture = textures[name];

			// Upload to a temporary RGBA texture, then unpack it.
			// This is faster than CPU-side swizzling in ANGLE on Windows.
			gl.useProgram(unpackProgram);

			var fb = framebuffers[name];
			if (!fb) {
				// Create a framebuffer and an empty target size
				gl.activeTexture(gl.TEXTURE0);
				gl.bindTexture(gl.TEXTURE_2D, texture);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
				gl.texImage2D(
					gl.TEXTURE_2D,
					0, // mip level
					gl.RGBA, // internal format
					width,
					height,
					0, // border
					gl.RGBA, // format
					gl.UNSIGNED_BYTE, //type
					null // data!
				);

				fb = framebuffers[name] = gl.createFramebuffer();
			}

			gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
			gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);

			var tempTexture = textures[name + '_temp'];
			gl.activeTexture(gl.TEXTURE1);
			gl.bindTexture(gl.TEXTURE_2D, tempTexture);
			gl.uniform1i(unpackTextureLocation, 1);

			var stripeTexture = textures[name + '_stripe'];
			gl.activeTexture(gl.TEXTURE2);
			gl.bindTexture(gl.TEXTURE_2D, stripeTexture);
			gl.uniform1i(stripeLocation, 2);

			// Rectangle geometry
			gl.bindBuffer(gl.ARRAY_BUFFER, buf);
			gl.enableVertexAttribArray(positionLocation);
			gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

			// Set up the texture geometry...
			gl.bindBuffer(gl.ARRAY_BUFFER, unpackTexturePositionBuffer);
			gl.enableVertexAttribArray(unpackTexturePositionLocation);
			gl.vertexAttribPointer(unpackTexturePositionLocation, 2, gl.FLOAT, false, 0, 0);

			// Draw into the target texture...
			gl.viewport(0, 0, width, height);

			gl.drawArrays(gl.TRIANGLES, 0, rectangle.length / 2);

			gl.bindFramebuffer(gl.FRAMEBUFFER, null);

		}

		function attachTexture(name, register, index) {
			gl.activeTexture(register);
			gl.bindTexture(gl.TEXTURE_2D, textures[name]);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

			gl.uniform1i(gl.getUniformLocation(program, name), index);
		}

		function buildStripe(width) {
			if (stripes[width]) {
				return stripes[width];
			}
			var len = width,
				out = new Uint32Array(len);
			for (var i = 0; i < len; i += 4) {
				out[i    ] = 0x000000ff;
				out[i + 1] = 0x0000ff00;
				out[i + 2] = 0x00ff0000;
				out[i + 3] = 0xff000000;
			}
			return stripes[width] = new Uint8Array(out.buffer);
		}

		function initProgram(vertexShaderSource, fragmentShaderSource) {
			var vertexShader = compileShader(gl.VERTEX_SHADER, vertexShaderSource);
			var fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentShaderSource);

			var program = gl.createProgram();
			gl.attachShader(program, vertexShader);
			gl.attachShader(program, fragmentShader);

			gl.linkProgram(program);
			if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
				var err = gl.getProgramInfoLog(program);
				gl.deleteProgram(program);
				throw new Error('GL program linking failed: ' + err);
			}

			return program;
		}

		function init() {
			if (WebGLFrameSink.stripe) {
				unpackProgram = initProgram(shaders.vertexStripe, shaders.fragmentStripe);
				unpackPositionLocation = gl.getAttribLocation(unpackProgram, 'aPosition');

				unpackTexturePositionBuffer = gl.createBuffer();
				var textureRectangle = new Float32Array([
					0, 0,
					1, 0,
					0, 1,
					0, 1,
					1, 0,
					1, 1
				]);
				gl.bindBuffer(gl.ARRAY_BUFFER, unpackTexturePositionBuffer);
				gl.bufferData(gl.ARRAY_BUFFER, textureRectangle, gl.STATIC_DRAW);

				unpackTexturePositionLocation = gl.getAttribLocation(unpackProgram, 'aTexturePosition');
				stripeLocation = gl.getUniformLocation(unpackProgram, 'uStripe');
				unpackTextureLocation = gl.getUniformLocation(unpackProgram, 'uTexture');
			}
			program = initProgram(shaders.vertex, shaders.fragment);

			buf = gl.createBuffer();
			gl.bindBuffer(gl.ARRAY_BUFFER, buf);
			gl.bufferData(gl.ARRAY_BUFFER, rectangle, gl.STATIC_DRAW);

			positionLocation = gl.getAttribLocation(program, 'aPosition');
			lumaPositionBuffer = gl.createBuffer();
			lumaPositionLocation = gl.getAttribLocation(program, 'aLumaPosition');
			chromaPositionBuffer = gl.createBuffer();
			chromaPositionLocation = gl.getAttribLocation(program, 'aChromaPosition');
		}

		/**
		 * Actually draw a frame.
		 * @param {YUVFrame} buffer - YUV frame buffer object
		 */
		self.drawFrame = function(buffer) {
			var format = buffer.format;

			var formatUpdate = (!program || canvas.width !== format.displayWidth || canvas.height !== format.displayHeight);
			if (formatUpdate) {
				// Keep the canvas at the right size...
				canvas.width = format.displayWidth;
				canvas.height = format.displayHeight;
				self.clear();
			}

			if (!program) {
				init();
			}

			if (formatUpdate) {
				var setupTexturePosition = function(buffer, location, texWidth) {
					// Warning: assumes that the stride for Cb and Cr is the same size in output pixels
					var textureX0 = format.cropLeft / texWidth;
					var textureX1 = (format.cropLeft + format.cropWidth) / texWidth;
					var textureY0 = (format.cropTop + format.cropHeight) / format.height;
					var textureY1 = format.cropTop / format.height;
					var textureRectangle = new Float32Array([
						textureX0, textureY0,
						textureX1, textureY0,
						textureX0, textureY1,
						textureX0, textureY1,
						textureX1, textureY0,
						textureX1, textureY1
					]);

					gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
					gl.bufferData(gl.ARRAY_BUFFER, textureRectangle, gl.STATIC_DRAW);
				};
				setupTexturePosition(
					lumaPositionBuffer,
					lumaPositionLocation,
					buffer.y.stride);
				setupTexturePosition(
					chromaPositionBuffer,
					chromaPositionLocation,
					buffer.u.stride * format.width / format.chromaWidth);
			}

			// Create or update the textures...
			uploadTexture('uTextureY', buffer.y.stride, format.height, buffer.y.bytes);
			uploadTexture('uTextureCb', buffer.u.stride, format.chromaHeight, buffer.u.bytes);
			uploadTexture('uTextureCr', buffer.v.stride, format.chromaHeight, buffer.v.bytes);

			if (WebGLFrameSink.stripe) {
				// Unpack the textures after upload to avoid blocking on GPU
				unpackTexture('uTextureY', buffer.y.stride, format.height);
				unpackTexture('uTextureCb', buffer.u.stride, format.chromaHeight);
				unpackTexture('uTextureCr', buffer.v.stride, format.chromaHeight);
			}

			// Set up the rectangle and draw it
			gl.useProgram(program);
			gl.viewport(0, 0, canvas.width, canvas.height);

			attachTexture('uTextureY', gl.TEXTURE0, 0);
			attachTexture('uTextureCb', gl.TEXTURE1, 1);
			attachTexture('uTextureCr', gl.TEXTURE2, 2);

			// Set up geometry
			gl.bindBuffer(gl.ARRAY_BUFFER, buf);
			gl.enableVertexAttribArray(positionLocation);
			gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

			// Set up the texture geometry...
			gl.bindBuffer(gl.ARRAY_BUFFER, lumaPositionBuffer);
			gl.enableVertexAttribArray(lumaPositionLocation);
			gl.vertexAttribPointer(lumaPositionLocation, 2, gl.FLOAT, false, 0, 0);

			gl.bindBuffer(gl.ARRAY_BUFFER, chromaPositionBuffer);
			gl.enableVertexAttribArray(chromaPositionLocation);
			gl.vertexAttribPointer(chromaPositionLocation, 2, gl.FLOAT, false, 0, 0);

			// Aaaaand draw stuff.
			gl.drawArrays(gl.TRIANGLES, 0, rectangle.length / 2);
		};

		self.clear = function() {
			gl.viewport(0, 0, canvas.width, canvas.height);
			gl.clearColor(0.0, 0.0, 0.0, 0.0);
			gl.clear(gl.COLOR_BUFFER_BIT);
		};

		self.clear();

		return self;
	}

	// For Windows; luminance and alpha textures are ssllooww to upload,
	// so we pack into RGBA and unpack in the shaders.
	//
	// This seems to affect all browsers on Windows, probably due to fun
	// mismatches between GL and D3D.
	WebGLFrameSink.stripe = (function() {
		if (navigator.userAgent.indexOf('Windows') !== -1) {
			return true;
		}
		return false;
	})();

	WebGLFrameSink.contextForCanvas = function(canvas) {
		var options = {
			// Don't trigger discrete GPU in multi-GPU systems
			preferLowPowerToHighPerformance: true,
			powerPreference: 'low-power',
			// Don't try to use software GL rendering!
			failIfMajorPerformanceCaveat: true,
			// In case we need to capture the resulting output.
			preserveDrawingBuffer: true
		};
		return canvas.getContext('webgl', options) || canvas.getContext('experimental-webgl', options);
	};

	/**
	 * Static function to check if WebGL will be available with appropriate features.
	 *
	 * @returns {boolean} - true if available
	 */
	WebGLFrameSink.isAvailable = function() {
		var canvas = document.createElement('canvas'),
			gl;
		canvas.width = 1;
		canvas.height = 1;
		try {
			gl = WebGLFrameSink.contextForCanvas(canvas);
		} catch (e) {
			return false;
		}
		if (gl) {
			var register = gl.TEXTURE0,
				width = 4,
				height = 4,
				texture = gl.createTexture(),
				data = new Uint8Array(width * height),
				texWidth = WebGLFrameSink.stripe ? (width / 4) : width,
				format = WebGLFrameSink.stripe ? gl.RGBA : gl.LUMINANCE,
				filter = WebGLFrameSink.stripe ? gl.NEAREST : gl.LINEAR;

			gl.activeTexture(register);
			gl.bindTexture(gl.TEXTURE_2D, texture);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
			gl.texImage2D(
				gl.TEXTURE_2D,
				0, // mip level
				format, // internal format
				texWidth,
				height,
				0, // border
				format, // format
				gl.UNSIGNED_BYTE, //type
				data // data!
			);

			var err = gl.getError();
			if (err) {
				// Doesn't support luminance textures?
				return false;
			} else {
				return true;
			}
		} else {
			return false;
		}
	};

	WebGLFrameSink.prototype = Object.create(FrameSink.prototype);

	module.exports = WebGLFrameSink;
})();


/***/ }),
/* 94 */
/***/ (function(module, exports) {

module.exports = {
  vertex: "precision lowp float;\n\nattribute vec2 aPosition;\nattribute vec2 aLumaPosition;\nattribute vec2 aChromaPosition;\nvarying vec2 vLumaPosition;\nvarying vec2 vChromaPosition;\nvoid main() {\n    gl_Position = vec4(aPosition, 0, 1);\n    vLumaPosition = aLumaPosition;\n    vChromaPosition = aChromaPosition;\n}\n",
  fragment: "// inspired by https://github.com/mbebenita/Broadway/blob/master/Player/canvas.js\n\nprecision lowp float;\n\nuniform sampler2D uTextureY;\nuniform sampler2D uTextureCb;\nuniform sampler2D uTextureCr;\nvarying vec2 vLumaPosition;\nvarying vec2 vChromaPosition;\nvoid main() {\n   // Y, Cb, and Cr planes are uploaded as LUMINANCE textures.\n   float fY = texture2D(uTextureY, vLumaPosition).x;\n   float fCb = texture2D(uTextureCb, vChromaPosition).x;\n   float fCr = texture2D(uTextureCr, vChromaPosition).x;\n\n   // Premultipy the Y...\n   float fYmul = fY * 1.1643828125;\n\n   // And convert that to RGB!\n   gl_FragColor = vec4(\n     fYmul + 1.59602734375 * fCr - 0.87078515625,\n     fYmul - 0.39176171875 * fCb - 0.81296875 * fCr + 0.52959375,\n     fYmul + 2.017234375   * fCb - 1.081390625,\n     1\n   );\n}\n",
  vertexStripe: "precision lowp float;\n\nattribute vec2 aPosition;\nattribute vec2 aTexturePosition;\nvarying vec2 vTexturePosition;\n\nvoid main() {\n    gl_Position = vec4(aPosition, 0, 1);\n    vTexturePosition = aTexturePosition;\n}\n",
  fragmentStripe: "// extra 'stripe' texture fiddling to work around IE 11's poor performance on gl.LUMINANCE and gl.ALPHA textures\n\nprecision lowp float;\n\nuniform sampler2D uStripe;\nuniform sampler2D uTexture;\nvarying vec2 vTexturePosition;\nvoid main() {\n   // Y, Cb, and Cr planes are mapped into a pseudo-RGBA texture\n   // so we can upload them without expanding the bytes on IE 11\n   // which doesn't allow LUMINANCE or ALPHA textures\n   // The stripe textures mark which channel to keep for each pixel.\n   // Each texture extraction will contain the relevant value in one\n   // channel only.\n\n   float fLuminance = dot(\n      texture2D(uStripe, vTexturePosition),\n      texture2D(uTexture, vTexturePosition)\n   );\n\n   gl_FragColor = vec4(fLuminance, fLuminance, fLuminance, 1);\n}\n"
};


/***/ }),
/* 95 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4);
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(0);
/* harmony import */ var _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(62);
/* harmony import */ var _babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _babel_runtime_helpers_typeof__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(11);
/* harmony import */ var _babel_runtime_helpers_typeof__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_helpers_typeof__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(18);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(28);
/* harmony import */ var _babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _Logger_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(10);
/* harmony import */ var _error_ThrowError_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(23);








function _createForOfIteratorHelper(o) { if (typeof Symbol === "undefined" || o[Symbol.iterator] == null) { if (Array.isArray(o) || (o = _unsupportedIterableToArray(o))) { var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var it, normalCompletion = true, didErr = false, err; return { s: function s() { it = o[Symbol.iterator](); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(n); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file HTTP.js
 * @desc
 * HTTP request tool by fetch API
 * @author Jarry
 * @see
 * https://github.github.io/fetch/
 */


var logger = _Logger_js__WEBPACK_IMPORTED_MODULE_7__[/* default */ "a"].get('HTTP.js', {
  level: 2
});

var blob2ArrayBuffer = /*#__PURE__*/function () {
  var _ref = _babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_6___default()( /*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_5___default.a.mark(function _callee(blob) {
    var arrayBuffer;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_5___default.a.wrap(function _callee$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            if (!(blob instanceof Blob)) {
              _context.next = 5;
              break;
            }

            _context.next = 3;
            return new Response(blob).arrayBuffer();

          case 3:
            arrayBuffer = _context.sent;
            return _context.abrupt("return", new Uint8Array(arrayBuffer, 0));

          case 5:
          case "end":
            return _context.stop();
        }
      }
    }, _callee);
  }));

  return function blob2ArrayBuffer(_x) {
    return _ref.apply(this, arguments);
  };
}();

function setHeaders() {
  var _ref2 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
      _ref2$headers = _ref2.headers,
      headers = _ref2$headers === void 0 ? {} : _ref2$headers,
      _ref2$method = _ref2.method,
      method = _ref2$method === void 0 ? 'get' : _ref2$method,
      username = _ref2.username,
      password = _ref2.password,
      token = _ref2.token;

  var header = new Headers(headers);

  if (username || password) {
    if (!username) throw new TypeError('username required for basic authentication');
    if (!password) throw new TypeError('password required for basic authentication');
    var encode = (typeof win === "undefined" ? "undefined" : _babel_runtime_helpers_typeof__WEBPACK_IMPORTED_MODULE_4___default()(win)) === 'object' && win.btoa ? btoa : function (str) {
      return str;
    };
    header.set('Authorization', 'Basic ' + encode(username + ':' + password));
  }

  if (token) header.set('Authorization', 'Bearer ' + token);

  if (method !== 'get' && !header.get('content-type')) {
    header.set('content-type', 'application/json');
  }

  return header;
}

var queryStringify = function queryStringify(params) {
  if (!params) {
    return;
  }

  return Object.entries(params).reduce(function (acc, entry, index) {
    var _entry = _babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_3___default()(entry, 2),
        param = _entry[0],
        value = _entry[1];

    var encoded = index === 0 ? param + '=' + encodeURIComponent(value) : '&' + param + '=' + encodeURIComponent(value);
    return acc + encoded;
  }, '');
};

var makeURL = function makeURL(opts) {
  var url = opts.url,
      params = opts.params;

  if (!params) {
    return url;
  }

  return url + '?' + queryStringify(params);
};

function formatBody(opts) {
  var type = opts.headers.get('content-type');

  if (!type) {
    return;
  }

  if (type.includes('json')) {
    return JSON.stringify(opts.body);
  }

  if (type.includes('x-www-form-urlencoded')) {
    return queryStringify(opts.body);
  }

  return opts.body;
}

function getHeaders(response) {
  var getBrowserFetchHeaders = function getBrowserFetchHeaders(response) {
    var headers = Object.create(Object.getPrototypeOf(response.headers));

    var _iterator = _createForOfIteratorHelper(response.headers.entries()),
        _step;

    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var _step$value = _babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_3___default()(_step.value, 2),
            header = _step$value[0],
            value = _step$value[1];

        headers[header] = value;
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }

    return headers;
  };

  var getNodeFetchHeaders = function getNodeFetchHeaders(response) {
    var headers = {};
    var h = response.headers.__headers__;

    for (var header in h) {
      headers[header] = h[header].join('');
    }

    return headers;
  };

  return response.headers.entries ? getBrowserFetchHeaders(response) : getNodeFetchHeaders(response);
}

function parseResponse(response, type) {
  // Response object can only be used once.
  // We clone the response object here so users can use it again if they want to.
  // Checks required because browser support isn't solid.
  // https://developer.mozilla.org/en-US/docs/Web/API/Response/clone
  var clone = typeof response.clone === 'function' ? response.clone() : undefined;
  var passedResponse = clone || response;

  var formatOutput = function formatOutput(response, body) {
    var headers = getHeaders(response); // const headers = response.headers

    var returnValue = {
      body: body,
      headers: headers,
      response: response,
      status: response.status,
      statusText: response.statusText
    };
    return response.ok ? Promise.resolve(returnValue) : Promise.reject(returnValue);
  }; // This will do response.json(), response.text(), etc.
  // We use bracket notation to allow multiple types to be parsed at the same time.


  return response[type]().then(function (body) {
    return formatOutput(passedResponse, body);
  });
}

function handleResponse(response, fileType) {
  var type = response.headers.get('content-type');
  var clone = response.clone();
  var reader = clone.body.getReader();
  var bytesReceived = 0;

  var fetchDone = function fetchDone() {
    if (fileType === 'ts' || fileType === 'video') {
      return parseResponse(response, 'blob');
    }

    if (type.includes('json')) return parseResponse(response, 'json');
    if (type.includes('text')) return parseResponse(response, 'text');
    if (type.includes('form')) return parseResponse(response, 'formData');

    if (type.includes('video') || type.includes('image') || type.includes('octet-stream')) {
      return parseResponse(response, 'blob');
    }

    try {
      return parseResponse(response, 'text');
    } catch (e) {
      // Need to check Blob and ArrayBuffer content types
      Object(_error_ThrowError_js__WEBPACK_IMPORTED_MODULE_8__[/* throwError */ "a"])(e, '[HTTP>handleResponse:unknow content-type]', type, response);
      return Promise.resolve(response);
    }
  };

  var lastReceived = bytesReceived;
  var intervalValue = 20;
  var speedRatio = 1000 / intervalValue;
  var loadedInterval = setInterval(function () {
    var speed = (bytesReceived - lastReceived) * speedRatio;

    if (speed <= 1) {
      return;
    }

    logger.info('HTTP>handleResponse', "".concat(lastReceived, " | ").concat(bytesReceived), "".concat(speed.toFixed(2), " Bytes/s"));
    self.postMessage({
      type: 'notice',
      method: 'fetch',
      noticeType: 'speed',
      data: {
        speed: speed,
        intervalValue: intervalValue,
        lastReceived: lastReceived,
        bytesReceived: bytesReceived
      }
    });
    lastReceived = bytesReceived;
  }, intervalValue);
  return reader.read().then(function processResult(result) {
    if (result.done) {
      // console.error("Fetch complete")
      clearInterval(loadedInterval);
      return fetchDone();
    }

    bytesReceived += result.value.length;
    return reader.read().then(processResult);
  });
}

var HTTP = /*#__PURE__*/function () {
  function HTTP(options) {
    _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0___default()(this, HTTP);

    _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_2___default()(this, "options", {
      // 'content-type': 'application/x-www-form-urlencoded;charset=UTF-8',
      'content-type': 'application/json;charset=UTF-8',
      cache: 'no-cache',
      // credentials: 'same-origin',
      // credentials: 'include',
      mode: 'cors' // redirect: 'follow',
      // referrer: 'no-referrer',

    });

    Object.assign(this.options, options);
  }

  _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1___default()(HTTP, [{
    key: "setOptions",
    value: function setOptions(options) {
      var opts = Object.assign(this.options, options);
      opts.url = makeURL(opts);
      opts.method = opts.method || 'get';
      opts.headers = setHeaders(opts);
      opts.body = formatBody(opts);
      delete opts.username;
      delete opts.password;
      delete opts.token;
      this.options = opts;
    }
  }, {
    key: "request",
    value: function request(url) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var fileType = arguments.length > 2 ? arguments[2] : undefined;

      if (!url) {
        logger.error('[HTTP>request]', 'url is undefined', 'url:', url, 'options:', options);
        return;
      }

      this.setOptions(Object.assign({
        url: url
      }, options));
      return fetch(this.options.url, this.options).then(function (response) {
        return handleResponse(response, fileType);
      });
    }
  }, {
    key: "fetch",
    value: function (_fetch) {
      function fetch(_x2) {
        return _fetch.apply(this, arguments);
      }

      fetch.toString = function () {
        return _fetch.toString();
      };

      return fetch;
    }( /*#__PURE__*/function () {
      var _ref3 = _babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_6___default()( /*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_5___default.a.mark(function _callee2(url) {
        var options,
            name,
            fileType,
            data,
            _args2 = arguments;
        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_5___default.a.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                options = _args2.length > 1 && _args2[1] !== undefined ? _args2[1] : {};
                name = _args2.length > 2 ? _args2[2] : undefined;
                fileType = _args2.length > 3 ? _args2[3] : undefined;

                if (url) {
                  _context2.next = 6;
                  break;
                }

                logger.wran('[HTTP>fetch]', 'url is undefined', 'url:', url, 'options:', options);
                return _context2.abrupt("return");

              case 6:
                this.setOptions(Object.assign({
                  url: url
                }, options));
                logger.info('[HTTP>fetch]', 'http fetch', 'url:', url, 'options:', options);
                _context2.next = 10;
                return fetch(url, options);

              case 10:
                data = _context2.sent;

                if (data.ok) {
                  data.text().then(function (body) {
                    self.postMessage({
                      type: 'invoke',
                      method: 'fetch',
                      fileType: fileType,
                      name: name,
                      data: body
                    });
                  });
                } else {
                  self.postMessage({
                    result: 'failed'
                  });
                }

              case 12:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, this);
      }));

      return function (_x3) {
        return _ref3.apply(this, arguments);
      };
    }())
  }, {
    key: "get",
    value: function () {
      var _get = _babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_6___default()( /*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_5___default.a.mark(function _callee3(url) {
        var options,
            name,
            fileType,
            data,
            postData,
            _args3 = arguments;
        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_5___default.a.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                options = _args3.length > 1 && _args3[1] !== undefined ? _args3[1] : {};
                name = _args3.length > 2 ? _args3[2] : undefined;
                fileType = _args3.length > 3 ? _args3[3] : undefined;
                options.method = 'get';
                logger.info('[HTTP>get]', 'http get', 'url:', url, 'options:', options, 'name:', name, 'fileType:', fileType);
                postData = {
                  type: 'invoke',
                  method: 'get',
                  fileType: fileType,
                  name: name,
                  url: url
                };
                _context3.prev = 6;
                _context3.next = 9;
                return this.request.call(this, url, options, fileType);

              case 9:
                data = _context3.sent;
                _context3.next = 15;
                break;

              case 12:
                _context3.prev = 12;
                _context3.t0 = _context3["catch"](6);
                logger.error('[HTTP>get]', 'networks error', 'url:', url, 'options:', options, 'name:', name, 'fileType:', fileType, 'ex:', _context3.t0);

              case 15:
                if (!(data && data.body)) {
                  _context3.next = 24;
                  break;
                }

                postData.data = data.body;

                if (!(fileType === 'ts' || fileType === 'video')) {
                  _context3.next = 21;
                  break;
                }

                _context3.next = 20;
                return blob2ArrayBuffer(postData.data);

              case 20:
                postData.arrayBuffer = _context3.sent;

              case 21:
                if (postData.arrayBuffer) {
                  self.postMessage(postData, [postData.arrayBuffer.buffer]);
                } else {
                  self.postMessage(postData);
                }

                _context3.next = 27;
                break;

              case 24:
                postData.type = 'error';
                postData.data = data;
                self.postMessage(postData);

              case 27:
              case "end":
                return _context3.stop();
            }
          }
        }, _callee3, this, [[6, 12]]);
      }));

      function get(_x4) {
        return _get.apply(this, arguments);
      }

      return get;
    }()
  }]);

  return HTTP;
}();
/**
 * output object of HTTP
 * @usage
 * http.get('url', {})
 * http.post('url', {})
 */


var instance = null;

var http = function () {
  if (!instance) {
    instance = new HTTP({});
  }

  return instance;
}();

/* harmony default export */ __webpack_exports__["default"] = (function (self) {
  self.onmessage = function (event) {
    var data = event.data;
    var type = data.type;
    var method = data.method;

    switch (type) {
      case 'invoke':
        http[method].call(http, data.url, data.options, data.name, data.fileType);
        break;

      case 'notice':
        break;

      default:
        break;
    }
  };
}); // export {
//   http,
//   HTTP
// }

/***/ }),
/* 96 */
/***/ (function(module, exports) {

function _arrayWithHoles(arr) {
  if (Array.isArray(arr)) return arr;
}

module.exports = _arrayWithHoles;

/***/ }),
/* 97 */
/***/ (function(module, exports) {

function _iterableToArrayLimit(arr, i) {
  if (typeof Symbol === "undefined" || !(Symbol.iterator in Object(arr))) return;
  var _arr = [];
  var _n = true;
  var _d = false;
  var _e = undefined;

  try {
    for (var _i = arr[Symbol.iterator](), _s; !(_n = (_s = _i.next()).done); _n = true) {
      _arr.push(_s.value);

      if (i && _arr.length === i) break;
    }
  } catch (err) {
    _d = true;
    _e = err;
  } finally {
    try {
      if (!_n && _i["return"] != null) _i["return"]();
    } finally {
      if (_d) throw _e;
    }
  }

  return _arr;
}

module.exports = _iterableToArrayLimit;

/***/ }),
/* 98 */
/***/ (function(module, exports, __webpack_require__) {

var arrayLikeToArray = __webpack_require__(99);

function _unsupportedIterableToArray(o, minLen) {
  if (!o) return;
  if (typeof o === "string") return arrayLikeToArray(o, minLen);
  var n = Object.prototype.toString.call(o).slice(8, -1);
  if (n === "Object" && o.constructor) n = o.constructor.name;
  if (n === "Map" || n === "Set") return Array.from(n);
  if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return arrayLikeToArray(o, minLen);
}

module.exports = _unsupportedIterableToArray;

/***/ }),
/* 99 */
/***/ (function(module, exports) {

function _arrayLikeToArray(arr, len) {
  if (len == null || len > arr.length) len = arr.length;

  for (var i = 0, arr2 = new Array(len); i < len; i++) {
    arr2[i] = arr[i];
  }

  return arr2;
}

module.exports = _arrayLikeToArray;

/***/ }),
/* 100 */
/***/ (function(module, exports) {

function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}

module.exports = _nonIterableRest;

/***/ }),
/* 101 */,
/* 102 */,
/* 103 */,
/* 104 */,
/* 105 */,
/* 106 */,
/* 107 */,
/* 108 */,
/* 109 */,
/* 110 */,
/* 111 */,
/* 112 */,
/* 113 */,
/* 114 */,
/* 115 */,
/* 116 */,
/* 117 */,
/* 118 */,
/* 119 */,
/* 120 */,
/* 121 */,
/* 122 */,
/* 123 */,
/* 124 */,
/* 125 */,
/* 126 */,
/* 127 */,
/* 128 */,
/* 129 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// CONCATENATED MODULE: ../node_modules/demuxer/src/util/global.js
/**
 * @file: global.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * @description provide global scope.
 */

let global;

// see https://stackoverflow.com/a/11237259/589493
if (typeof window === 'undefined') {
	/* eslint-disable-next-line no-undef */
	global = self;
} else {
	global = window;
}

/* harmony default export */ var util_global = (global);

// CONCATENATED MODULE: ../node_modules/demuxer/src/util/event-emitter.js
/**
 * @copyright https://github.com/nodejs/node/blob/master/lib/events.js
 */
/* eslint-disable */
// Copyright Joyent, Inc. and other Node contributors.
//
// Permission is hereby granted, free of charge, to any person obtaining a
// copy of this software and associated documentation files (the
// "Software"), to deal in the Software without restriction, including
// without limitation the rights to use, copy, modify, merge, publish,
// distribute, sublicense, and/or sell copies of the Software, and to permit
// persons to whom the Software is furnished to do so, subject to the
// following conditions:
//
// The above copyright notice and this permission notice shall be included
// in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
// OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
// NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
// DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
// USE OR OTHER DEALINGS IN THE SOFTWARE.

var objectCreate = Object.create || objectCreatePolyfill;
var objectKeys = Object.keys || objectKeysPolyfill;
var bind = Function.prototype.bind || functionBindPolyfill;

// By default Dispatchers will print a warning if more than 10 listeners are
// added to it. This is a useful default which helps finding memory leaks.
let defaultMaxListeners = 10;

class EventEmitter {
	static listenerCount(emitter, type) {
		if (typeof emitter.listenerCount === 'function') {
			return emitter.listenerCount(type);
		} else {
			return listenerCount.call(emitter, type);
		}
	}

	constructor() {
		if (!this._events || !Object.prototype.hasOwnProperty.call(this, '_events')) {
			this._events = objectCreate(null);
			this._eventsCount = 0;
		}

		this._maxListeners = this._maxListeners || undefined;
	}

	// // Obviously not all Emitters should be limited to 10. This function allows
	// // that to be increased. Set to zero for unlimited.
	// setMaxListeners(n) {
	//     if (typeof n !== 'number' || n < 0 || isNaN(n))
	//         throw new TypeError('"n" argument must be a positive number');
	//     this._maxListeners = n;
	//     return this;
	// }
	//
	// getMaxListeners() {
	//     return $getMaxListeners(this);
	// }

	emit(type) {
		var er, handler, len, args, i, events;
		var doError = type === 'error';

		events = this._events;
		if (events) doError = doError && events.error == null;
		else if (!doError) return false;

		// If there is no 'error' event listener then throw.
		if (doError) {
			if (arguments.length > 1) er = arguments[1];
			if (er instanceof Error) {
				throw er; // Unhandled 'error' event
			} else {
				// At least give some kind of context to the user
				var err = new Error('Unhandled "error" event. (' + er + ')');
				err.context = er;
				throw err;
			}
		}

		handler = events[type];

		if (!handler) return false;

		var isFn = typeof handler === 'function';
		len = arguments.length;
		switch (len) {
			// fast cases
			case 1:
				emitNone(handler, isFn, this);
				break;
			case 2:
				emitOne(handler, isFn, this, arguments[1]);
				break;
			case 3:
				emitTwo(handler, isFn, this, arguments[1], arguments[2]);
				break;
			case 4:
				emitThree(handler, isFn, this, arguments[1], arguments[2], arguments[3]);
				break;
			// slower
			default:
				args = new Array(len - 1);
				for (i = 1; i < len; i++) args[i - 1] = arguments[i];
				emitMany(handler, isFn, this, args);
		}

		return true;
	}

	on(type, listener) {
		return _addListener(this, type, listener, false);
	}

	once(type, listener) {
		if (typeof listener !== 'function') throw new TypeError('"listener" argument must be a function');
		this.on(type, _onceWrap(this, type, listener));
		return this;
	}

	off(type, listener) {
		return _removeListener.call(this, type, listener);
	}

	removeAllListeners(type) {
		var listeners, events, i;

		events = this._events;
		if (!events) return this;

		// not listening for off, no need to emit
		if (!events.off) {
			if (arguments.length === 0) {
				this._events = objectCreate(null);
				this._eventsCount = 0;
			} else if (events[type]) {
				if (--this._eventsCount === 0) this._events = objectCreate(null);
				else delete events[type];
			}
			return this;
		}

		// emit off for all listeners on all events
		if (arguments.length === 0) {
			var keys = objectKeys(events);
			var key;
			for (i = 0; i < keys.length; ++i) {
				key = keys[i];
				if (key === 'off') continue;
				this.removeAllListeners(key);
			}
			this.removeAllListeners('off');
			this._events = objectCreate(null);
			this._eventsCount = 0;
			return this;
		}

		listeners = events[type];

		if (typeof listeners === 'function') {
			this.off(type, listeners);
		} else if (listeners) {
			// LIFO order
			for (i = listeners.length - 1; i >= 0; i--) {
				this.off(type, listeners[i]);
			}
		}

		return this;
	}

	listeners(type) {
		return _listeners(this, type, true);
	}

	rawListeners(type) {
		return _listeners(this, type, false);
	}

	listenerCount() {
		return EventEmitter.listenerCount.apply(this, arguments);
	}
}

let hasDefineProperty;
try {
	var o = {};
	if (Object.defineProperty) Object.defineProperty(o, 'x', {value: 0});
	hasDefineProperty = o.x === 0;
} catch (err) {
	hasDefineProperty = false;
}
if (hasDefineProperty) {
	Object.defineProperty(EventEmitter, 'defaultMaxListeners', {
		enumerable: true,
		get: function() {
			return defaultMaxListeners;
		},
		set: function(arg) {
			// check whether the input is a positive number (whose value is zero or
			// greater and not a NaN).
			if (typeof arg !== 'number' || arg < 0 || arg !== arg)
				throw new TypeError('"defaultMaxListeners" must be a positive number');
			defaultMaxListeners = arg;
		}
	});
} else {
	EventEmitter.defaultMaxListeners = defaultMaxListeners;
}

function $getMaxListeners(that) {
	if (that._maxListeners === undefined) return EventEmitter.defaultMaxListeners;
	return that._maxListeners;
}

// These standalone emit* functions are used to optimize calling of event
// handlers for fast cases because emit() itself often has a variable number of
// arguments and can be deoptimized because of that. These functions always have
// the same number of arguments and thus do not get deoptimized, so the code
// inside them can execute faster.
function emitNone(handler, isFn, self) {
	if (isFn) handler.call(self);
	else {
		var len = handler.length;
		var listeners = arrayClone(handler, len);
		for (var i = 0; i < len; ++i) {
			try {
				listeners[i].call(self);
			} catch (e) {
				console.error(e);
			}
		}
	}
}

function emitOne(handler, isFn, self, arg1) {
	if (isFn) handler.call(self, arg1);
	else {
		var len = handler.length;
		var listeners = arrayClone(handler, len);
		for (var i = 0; i < len; ++i) {
			try {
				listeners[i].call(self, arg1);
			} catch (e) {
				console.error(e);
			}
		}
	}
}

function emitTwo(handler, isFn, self, arg1, arg2) {
	if (isFn) handler.call(self, arg1, arg2);
	else {
		var len = handler.length;
		var listeners = arrayClone(handler, len);
		for (var i = 0; i < len; ++i) {
			try {
				listeners[i].call(self, arg1, arg2);
			} catch (e) {
				console.error(e);
			}
		}
	}
}

function emitThree(handler, isFn, self, arg1, arg2, arg3) {
	if (isFn) handler.call(self, arg1, arg2, arg3);
	else {
		var len = handler.length;
		var listeners = arrayClone(handler, len);
		for (var i = 0; i < len; ++i) {
			try {
				listeners[i].call(self, arg1, arg2, arg3);
			} catch (e) {
				console.error(e);
			}
		}
	}
}

function emitMany(handler, isFn, self, args) {
	if (isFn) handler.apply(self, args);
	else {
		var len = handler.length;
		var listeners = arrayClone(handler, len);
		for (var i = 0; i < len; ++i) {
			try {
				listeners[i].apply(self, args);
			} catch (e) {
				console.error(e);
			}
		}
	}
}

function _addListener(target, type, listener) {
	var m;
	var events;
	var existing;

	if (typeof listener !== 'function') throw new TypeError('"listener" argument must be a function');

	events = target._events;
	if (!events) {
		events = target._events = objectCreate(null);
		target._eventsCount = 0;
	} else {
		// To avoid recursion in the case that type === "newListener"! Before
		// adding it to the listeners, first emit "newListener".
		if (events.newListener) {
			target.emit('newListener', type, listener.listener ? listener.listener : listener);

			// Re-assign `events` because a newListener handler could have caused the
			// this._events to be assigned to a new object
			events = target._events;
		}
		existing = events[type];
	}

	if (!existing) {
		// Optimize the case of one listener. Don't need the extra array object.
		existing = events[type] = listener;
		++target._eventsCount;
	} else {
		if (typeof existing === 'function') {
			// Adding the second element, need to change to array.
			existing = events[type] = [existing, listener];
		} else {
			existing.push(listener);
		}

		// Check for listener leak
		if (!existing.warned) {
			m = $getMaxListeners(target);
			if (m && m > 0 && existing.length > m) {
				existing.warned = true;
				var w = new Error(
					'Possible Dispatcher memory leak detected. ' +
						existing.length +
						' "' +
						String(type) +
						'" listeners ' +
						'added. Use emitter.setMaxListeners() to ' +
						'increase limit.'
				);
				w.name = 'MaxListenersExceededWarning';
				w.emitter = target;
				w.type = type;
				w.count = existing.length;
				if (typeof console === 'object' && console.warn) {
					console.warn('%s: %s', w.name, w.message);
				}
			}
		}
	}

	return target;
}

function _removeListener(type, listener) {
	var list, events, position, i, originalListener;

	if (typeof listener !== 'function') throw new TypeError('"listener" argument must be a function');

	events = this._events;
	if (!events) return this;

	list = events[type];
	if (!list) return this;

	if (list === listener || list.listener === listener) {
		if (--this._eventsCount === 0) this._events = objectCreate(null);
		else {
			delete events[type];
			if (events.off) this.emit('off', type, list.listener || listener);
		}
	} else if (typeof list !== 'function') {
		position = -1;

		for (i = list.length - 1; i >= 0; i--) {
			if (list[i] === listener || list[i].listener === listener) {
				originalListener = list[i].listener;
				position = i;
				break;
			}
		}

		if (position < 0) return this;

		if (position === 0) list.shift();
		else spliceOne(list, position);

		if (list.length === 1) events[type] = list[0];

		if (events.off) this.emit('off', type, originalListener || listener);
	}

	return this;
}

function onceWrapper() {
	if (!this.fired) {
		this.target.off(this.type, this.wrapFn);
		this.fired = true;
		switch (arguments.length) {
			case 0:
				return this.listener.call(this.target);
			case 1:
				return this.listener.call(this.target, arguments[0]);
			case 2:
				return this.listener.call(this.target, arguments[0], arguments[1]);
			case 3:
				return this.listener.call(this.target, arguments[0], arguments[1], arguments[2]);
			default:
				var args = new Array(arguments.length);
				for (var i = 0; i < args.length; ++i) args[i] = arguments[i];
				this.listener.apply(this.target, args);
		}
	}
}

function _onceWrap(target, type, listener) {
	var state = {fired: false, wrapFn: undefined, target: target, type: type, listener: listener};
	var wrapped = bind.call(onceWrapper, state);
	wrapped.listener = listener;
	state.wrapFn = wrapped;
	return wrapped;
}

function _listeners(target, type, unwrap) {
	var events = target._events;

	if (!events) return [];

	var evlistener = events[type];
	if (!evlistener) return [];

	if (typeof evlistener === 'function') return unwrap ? [evlistener.listener || evlistener] : [evlistener];

	return unwrap ? unwrapListeners(evlistener) : arrayClone(evlistener, evlistener.length);
}

function listenerCount(type) {
	var events = this._events;

	if (events) {
		var evlistener = events[type];

		if (typeof evlistener === 'function') {
			return 1;
		} else if (evlistener) {
			return evlistener.length;
		}
	}

	return 0;
}

// About 1.5x faster than the two-arg version of Array#splice().
function spliceOne(list, index) {
	for (var i = index, k = i + 1, n = list.length; k < n; i += 1, k += 1) list[i] = list[k];
	list.pop();
}

function arrayClone(arr, n) {
	var copy = new Array(n);
	for (var i = 0; i < n; ++i) copy[i] = arr[i];
	return copy;
}

function unwrapListeners(arr) {
	var ret = new Array(arr.length);
	for (var i = 0; i < ret.length; ++i) {
		ret[i] = arr[i].listener || arr[i];
	}
	return ret;
}

function objectCreatePolyfill(proto) {
	var F = function() {};
	F.prototype = proto;
	return new F();
}

function objectKeysPolyfill(obj) {
	var keys = [];
	for (var k in obj)
		if (Object.prototype.hasOwnProperty.call(obj, k)) {
			keys.push(k);
		}
	return k;
}

function functionBindPolyfill(context) {
	var fn = this;
	return function() {
		return fn.apply(context, arguments);
	};
}

// CONCATENATED MODULE: ../node_modules/demuxer/src/util/logger.js
/**
 * @file: logger.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * utils - logger
 */
/* global WorkerGlobalScope */



let logger_console = util_global.console;
const isWorker =
	typeof WorkerGlobalScope !== 'undefined' &&
	self instanceof WorkerGlobalScope &&
	typeof importScripts != 'undefined';
const prefix = '>>>';

class logger_Logger extends EventEmitter {
	get enable() {
		return this._enable;
	}

	set enable(value) {
		this._enable = value;

		this.MSG_NAME = '__log__';
	}

	constructor() {
		super();
		this._enable = false;
	}

	log() {
		if (isWorker) {
			logger.emit(this.MSG_NAME, 'log', [...arguments].join(''));
		} else {
			if (this._enable) {
				logger_console.log.call(logger_console, prefix, ...arguments);
			}
		}
	}

	debug() {
		if (isWorker) {
			logger.emit(this.MSG_NAME, 'debug', [...arguments].join(''));
		} else {
			if (this._enable && logger_console.debug) {
				logger_console.debug.call(logger_console, prefix, ...arguments);
			}
		}
	}

	assert() {
		if (this._enable && logger_console.assert) {
			let condition = arguments[0];
			let sliceArgs = Array.prototype.slice.call(arguments, 1);
			sliceArgs.unshift(prefix);

			logger_console.assert.call(logger_console, condition, ...sliceArgs);
		}
	}

	warn() {
		if (isWorker) {
			logger.emit(this.MSG_NAME, 'warn', [...arguments].join(''));
		} else {
			if (this._enable) {
				logger_console.warn.call(logger_console, prefix, ...arguments);
			}
		}
	}

	error() {
		if (isWorker) {
			logger.emit(this.MSG_NAME, 'error', [...arguments].join(''));
		} else {
			if (this._enable) {
				logger_console.error.call(logger_console, prefix, ...arguments);
			}
		}
	}
}

let logger = new logger_Logger();

/**
 * @param {Object} obj - custom logger
 */
function setLogger(obj) {
	logger_console = obj;
}

function getLogger() {
	return logger;
}

/* harmony default export */ var util_logger = (logger);

// CONCATENATED MODULE: ../node_modules/demuxer/src/util/stream.js
/**
 * @file: stream.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * simple stream implementation.
 */



class stream_Stream extends EventEmitter {
	constructor() {
		super();
	}

	/**
	 * connect to the next pipeline stream.
	 * @param destination
	 * @returns {*}
	 */
	pipe(destination) {
		this.on('reset', function() {
			destination.reset();
		});

		this.on('data', function(data) {
			destination.push(data);
		});

		this.on('done', function(flushSource) {
			destination.flush(flushSource);
		});

		return destination;
	}

	/**
	 * detaches the next pipeline stream previously attached.
	 */
	unpipe() {
		this.removeAllListeners('reset');
		this.removeAllListeners('data');
		this.removeAllListeners('done');

		return this;
	}

	/**
	 * push data to current pipeline.
	 * @param data
	 */
	push(data) {
		this.emit('data', data);
	}

	/**
	 * flush current pipeline.
	 * @param flushSource
	 */
	flush(flushSource) {
		this.emit('done', flushSource);
	}

	reset() {
		this.emit('reset');
	}
}

/* harmony default export */ var stream = (stream_Stream);

// CONCATENATED MODULE: ../node_modules/demuxer/src/util/multi-map.js
/**
 * A simple multimap template.
 * @template T
 */
class MultiMap {
	constructor() {
		/** @private {!Object.<string, !Array.<T>>} */
		this.map_ = {};
	}

	/**
	 * Add a key, value pair to the map.
	 * @param {string} key
	 * @param {T} value
	 */
	push(key, value) {
		if (this.map_.hasOwnProperty(key)) {
			this.map_[key].push(value);
		} else {
			this.map_[key] = [value];
		}
	}

	/**
	 * Get a list of values by key.
	 * @param {string} key
	 * @return {Array.<T>} or null if no such key exists.
	 */
	get(key) {
		let list = this.map_[key];
		// slice() clones the list so that it and the map can each be modified
		// without affecting the other.
		return list ? list.slice() : null;
	}

	/**
	 * Get a list of all values.
	 * @return {!Array.<T>}
	 */
	getAll() {
		let list = [];
		for (let key in this.map_) {
			list.push.apply(list, this.map_[key]);
		}
		return list;
	}

	/**
	 * Remove a specific value, if it exists.
	 * @param {string} key
	 * @param {T} value
	 */
	remove(key, value) {
		let list = this.map_[key];
		if (!list) return;
		for (let i = 0; i < list.length; ++i) {
			if (list[i] == value) {
				list.splice(i, 1);
				--i;
			}
		}
	}

	/**
	 * Clear all keys and values from the multimap.
	 */
	clear() {
		this.map_ = {};
	}

	/**
	 * @param {function(string, !Array.<T>)} callback
	 */
	forEach(callback) {
		for (let key in this.map_) {
			callback(key, this.map_[key]);
		}
	}
}

// CONCATENATED MODULE: ../node_modules/demuxer/src/util/event-manager.js


/**
 * Creates a new EventManager.
 * An EventManager maintains a collection of "event bindings" between event targets and event listeners.
 */
class event_manager_EventManager {
	constructor() {
		/**
		 * Maps an event type to an array of event bindings.
		 * @private {MultiMap}
		 */
		this._bindingMap = new MultiMap();
	}

	/**
	 * Detaches all event listeners.
	 * @override
	 */
	destroy() {
		this.removeAll();
		this._bindingMap = null;
	}

	/**
	 * Attaches an event listener to an event target.
	 * @param {EventTarget|Dispatcher} target The event target.
	 * @param {string} type The event type.
	 * @param {function} listener The event listener.
	 */
	on(target, type, listener) {
		if (!this._bindingMap) return;

		let binding = new event_manager_EventManager._Binding(target, type, listener);
		this._bindingMap.push(type, binding);

		return this;
	}

	/**
	 * Attaches an event listener to an event target.
	 * The listener will be removed when the first instance of the event is fired.
	 * @param {EventTarget} target The event target.
	 * @param {string} type The event type.
	 * @param {function} listener The event listener.
	 */
	once(target, type, listener) {
		// Install a shim listener that will stop listening after the first event.
		this.on(
			target,
			type,
			function(event) {
				// Stop listening to this event.
				this.off(target, type);
				// Call the original listener.
				listener(event);
			}.bind(this)
		);
	}

	/**
	 * Detaches an event listener from an event target.
	 * @param {EventTarget} target The event target.
	 * @param {string} type The event type.
	 */
	off(target, type) {
		if (!this._bindingMap) return;

		let list = this._bindingMap.get(type) || [];

		for (let i = 0; i < list.length; ++i) {
			let binding = list[i];

			if (binding.target == target) {
				binding.off();
				this._bindingMap.remove(type, binding);
			}
		}
	}

	/**
	 * Detaches all event listeners from all targets.
	 */
	removeAll() {
		if (!this._bindingMap) return;

		let list = this._bindingMap.getAll();

		for (let i = 0; i < list.length; ++i) {
			list[i].off();
		}

		this._bindingMap.clear();
	}
}

/**
 * Creates a new _Binding and attaches the event listener to the event target.
 * @param {EventTarget} target The event target.
 * @param {string} type The event type.
 * @param {function} listener The event listener.
 * @constructor
 * @private
 */
event_manager_EventManager._Binding = function(target, type, listener) {
	/** @type {EventTarget} */
	this.target = target;

	/** @type {string} */
	this.type = type;

	/** @type {function} */
	this.listener = listener;

	if (this.target.addEventListener) {
		this.target.addEventListener(type, listener, false);
	} else if (this.target.on) {
		this.target.on(type, listener, false);
	}
};

/**
 * Detaches the event listener from the event target.
 * This does nothing if the event listener is already detached.
 */
event_manager_EventManager._Binding.prototype.off = function() {
	if (this.target.removeEventListener) {
		this.target.removeEventListener(this.type, this.listener, false);
	} else if (this.target.off) {
		this.target.off(this.type, this.listener, false);
	}

	this.target = null;
	this.listener = null;
};

// CONCATENATED MODULE: ../node_modules/demuxer/src/util/is.js
/**
 * @file: is.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * Used to resolve the
 * [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
 * of values.
 */
var objectToString = Object.prototype.toString;

/**
 * Checks if `value` is object-like. A value is object-like if it's not `null`
 * and has a `typeof` result of "object".
 *
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is object-like, else `false`.
 * @example
 *
 * _.isObjectLike({});
 * // => true
 *
 * _.isObjectLike([1, 2, 3]);
 * // => true
 *
 * _.isObjectLike(_.noop);
 * // => false
 *
 * _.isObjectLike(null);
 * // => false
 */
function isObjectLike(value) {
	return !!value && typeof value == 'object';
}

function isEmptyObject(obj) {
	for (var prop in obj) {
		if (obj.hasOwnProperty(prop)) {
			return false;
		}
	}
	return JSON.stringify(obj) === JSON.stringify({});
}

/**
 * @param {string} [url]
 */
function isHttps(url) {
	return /^https/gi.test(url || window.location.protocol);
}

/**
 * @param {*} num
 */
function isNumber(num) {
	return typeof num === 'number' && !isNaN(num);
}

/**
 * @param {*} value
 */
function isArrayBuffer(value) {
	return isObjectLike(value) && objectToString.call(value).toLowerCase() === '[object arraybuffer]';
}

/**
 * @param {*} value
 */
function isUint8Array(value) {
	return isObjectLike(value) && objectToString.call(value).toLowerCase() === '[object uint8array]';
}

// CONCATENATED MODULE: ../node_modules/demuxer/src/enum/events.js
/**
 * @file: events.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * @readonly
 * @enum {string}
 * @export
 */
/* harmony default export */ var events = ({
	ERROR: 'ERROR',
	INFO: 'INFO',
	DATA: 'DATA',
	DEMUX_DATA: 'DEMUX_DATA',
	DONE: 'DONE'
});

// CONCATENATED MODULE: ../node_modules/demuxer/src/m2t/streams/complex.js
/**
 * @file: complex.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * Complex Stream.
 *
 * Combine Video, Audio, Caption c and other data.
 */



class complex_M2TSComplexStream extends stream {
	constructor(ctx, psi) {
		super();

		/** @private */
		this.context = ctx;

		/** @private {PSI} */
		this.PSI = psi;

		/** @private {Object} */
		this.videoTrack = null;

		/** @private {Object} */
		this.audioTrack = null;

		/** @private {Object} */
		this.captionTrack = null;

		// pipe specified by outside.
	}

	push(data) {
		let tracks = data;

		for (let i = 0, track; i < tracks.length; i++) {
			track = tracks[i];

			switch (track.type) {
				case 'video':
					// data -> GOPs
					this._complexVideo(track);
					break;
				case 'audio':
					this._complexAudio(track);
					break;
				case 'caption':
					this._complexCaption(track);
					break;
			}
		}
	}

	flush() {
		this.emit('done');

		this._clearStream();
	}

	reset() {
		this._clearStream();

		// This is demux end stream, so don't emit reset.
		// this.emit('reset');
	}

	_clearStream() {
		this.videoTrack = null;
		this.audioTrack = null;
		this.captionTrack = null;
	}

	_complexVideo(gops) {
		let track = this.PSI.findTrack(gops.trackId);

		if (track) {
			track.type = 'video';
			track.gops = gops;
			track.firstDTS = gops[0][0].dts;
			track.firstPTS = gops[0][0].pts;
			// set duration to Infinity(POSITIVE_INFINITY) can be useful for live.
			// If Infinity it will loose the ability to seek.
			track.duration = Number.POSITIVE_INFINITY;

			this.videoTrack = track;

			this.emit('data', {
				videoTrack: this.videoTrack
			});
		}
	}

	_complexAudio(frames) {
		let track = this.PSI.findTrack(frames.trackId);

		if (track) {
			track.type = 'audio';
			track.frames = frames;
			track.firstPTS = track.firstDTS = frames[0].dts;

			// set duration to Infinity(POSITIVE_INFINITY) can be useful for live.
			// If Infinity it will loose the ability to seek.
			track.duration = Number.POSITIVE_INFINITY;

			this.audioTrack = track;

			this.emit('data', {
				audioTrack: this.audioTrack
			});
		}
	}

	_complexCaption() {}
}

/* harmony default export */ var complex = (complex_M2TSComplexStream);

// CONCATENATED MODULE: ../node_modules/demuxer/src/util/cache-buffer.js
/**
 * @file: cache-buffer.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * Cache Buffer util.
 * It's applicable for streaming data cutting and retaining the data,
 * the algorithm minimizes memory application as much as possible.
 */
class CacheBuffer {
	get byteLength() {
		if (this._byteLength === null) {
			let len = 0;

			for (let i = 0, item; i < this._list.length; i++) {
				item = this._list[i];
				len += item.byteLength;
			}
			this._byteLength = len;
		}

		return this._byteLength;
	}

	get empty() {
		return this._list.length === 0;
	}

	get bufferList() {
		return this._list;
	}

	constructor() {
		/**
		 * @type {Array.<Uint8Array>}
		 */
		this._list = [];

		/**
		 * Used to cache calculations, reduce the number of CPU calculations.
		 * When internal data changes, the value needs to be cleared and recalculated.
		 * @type {?number}
		 */
		this._byteLength = null;
	}

	clear() {
		let len = this._list.length;
		if (len > 0) {
			this._list.splice(0, len);
		}
		this._byteLength = null;
	}

	/**
	 * @returns {Uint8Array}
	 */
	toNewBytes() {
		let bytes = null;
		let tryCount = 0;
		let maxTryCount = 50;

		// The following retry strategies are provided for failed memory applications
		// In terms of a better strategy, a failed memory application retry should be
		// an asynchronous process, which does not return until the application succeeds.
		// But the original design of the library is synchronous.
		while (bytes === null) {
			try {
				tryCount++;
				bytes = new Uint8Array(this.byteLength);
			} catch (e) {
				if (tryCount > maxTryCount) {
					throw e;
				}
			}
		}

		for (let i = 0, offset = 0; i < this._list.length; i++) {
			let payload = this._list[i];

			bytes.set(payload, offset);
			offset += payload.byteLength;
		}

		return bytes;
	}

	/**
	 * @param {Uint8Array|CacheBuffer} newBuffer
	 */
	append(newBuffer) {
		if (newBuffer instanceof CacheBuffer) {
			this._list = this._list.concat(newBuffer.bufferList);
		} else {
			this._list.push(newBuffer);
		}

		this._byteLength = null;
	}

	/**
	 * This function cuts a complete TypedArray from CacheBuffer and retains the remainder of CacheBuffer.
	 * The following points should be noted when using this function:
	 * 1. If the cut needs to return the cut-out part, the cut length should be as small as possible to reduce the errors in memory application.
	 * 2. If the cutting is only to preserve the remaining parts, the cutting size is within the total number of bytes, without considering memory applications.
	 * @param {number} fixedLength
	 * @param {boolean} [needCutResult] - If not, just retain the remaining parts after cutting.
	 * @returns {?Uint8Array}
	 */
	cut(fixedLength, needCutResult = true) {
		let chunk = null;

		if (fixedLength > 0 && !this.empty) {
			let list = this._list;

			let offset = 0;
			let loopIndex = 0;

			while (list.length > 0) {
				let cur = list.shift();

				if (loopIndex === 0) {
					if (cur.byteLength >= fixedLength) {
						if (needCutResult) {
							// Here is the key point for optimize memory alloc
							chunk = cur.subarray(0, fixedLength);
						}

						if (cur.byteLength > fixedLength) {
							cur = cur.subarray(fixedLength);
							list.unshift(cur);
						}
						break;
					} else {
						if (needCutResult) {
							try {
								chunk = new Uint8Array(fixedLength);
							} catch (e) {
								throw `alloc_memory_error@ cache buffer: ${fixedLength} ${e.message}`;
							}

							chunk.set(cur, 0);
						}
						offset += cur.byteLength;
					}
				} else {
					let subLen = fixedLength - offset;

					if (cur.byteLength >= subLen) {
						if (needCutResult) {
							chunk.set(cur.subarray(0, subLen), offset);
						}

						cur = cur.subarray(subLen);

						if (cur.byteLength > 0) {
							list.unshift(cur);
						}

						break;
					} else {
						if (needCutResult) {
							chunk.set(cur, offset);
						}
						offset += cur.byteLength;
						break;
					}
				}

				loopIndex++;
			}

			this._byteLength = null;
		}

		return chunk;
	}

	// /**
	//  * Buffer selected from begin to end (end not included).
	//  * @param {number} offsetStart
	//  * @param {number} offsetEnd
	//  */
	// keep(offsetStart, offsetEnd = this.byteLength) {
	// 	if (offsetEnd > this.byteLength) {
	// 		offsetEnd = this.byteLength;
	// 	}

	// 	let keepLen = offsetEnd - offsetStart;

	// 	if (offsetStart > 0) {
	// 		this.cut(offsetStart);
	// 	}

	// 	if (!this.empty) {
	// 		if (keepLen > 0) {
	// 			let list = this._list;
	// 			let tmpLen = keepLen;

	// 			// loop from last -> first
	// 			for (let j = list.length - 1, item; j >= 0; ) {
	// 				item = list[j];

	// 				if (tmpLen < item.byteLength) {
	// 					list[j] = item.subarray(0, item.byteLength - tmpLen);
	// 					break;
	// 				} else {
	// 					tmpLen -= item.byteLength;
	// 					list.splice(j, 0);
	// 					j--;

	// 					if (tmpLen === 0) {
	// 						break;
	// 					}
	// 				}
	// 			}

	// 			this._byteLength = null;
	// 		} else {
	// 			this.clear();
	// 		}
	// 	}
	// }

	// readByte(offset) {
	// 	let val = 0;
	// 	let i = 0,
	// 		typedArray,
	// 		curByteOffset = 0,
	// 		curByteLength;

	// 	for (; i < this._list.length; i++) {
	// 		typedArray = this._list[i];
	// 		curByteLength = typedArray.byteLength;

	// 		if (offset < curByteOffset + curByteLength && offset >= curByteOffset) {
	// 			val = typedArray[offset - curByteOffset];
	// 			break;
	// 		}
	// 		curByteOffset += curByteLength;
	// 	}
	// 	return val;
	// }

	// readUint16(offset) {
	// 	return (this.readByte(offset) << 8) | this.readByte(offset + 1);
	// }
}

/* harmony default export */ var cache_buffer = (CacheBuffer);

// CONCATENATED MODULE: ../node_modules/demuxer/src/enum/stream-types.js
/**
 * @file: stream-types.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 * @overview stream type defined by T-REC-H.222.0-200605-S!!PDF-E.pdf $Table 2-34 – Stream type assignments.
 */

/*
Value       Description
0x00        ITU-T | ISO/IEC Reserved
0x01        ISO/IEC 11172-2 Video
0x02        ITU-T Rec. H.262 | ISO/IEC 13818-2 Video or ISO/IEC 11172-2 constrained parameter video stream
0x03        ISO/IEC 11172-3 Audio
0x04        ISO/IEC 13818-3 Audio
0x05        ITU-T Rec. H.222.0 | ISO/IEC 13818-1 private_sections
0x06        ITU-T Rec. H.222.0 | ISO/IEC 13818-1 PES packets containing private data
0x07        ISO/IEC 13522 MHEG
0x08        ITU-T Rec. H.222.0 | ISO/IEC 13818-1 Annex A DSM-CC
0x09        ITU-T Rec. H.222.1
0x0A        ISO/IEC 13818-6 type A
0x0B        ISO/IEC 13818-6 type B
0x0C        ISO/IEC 13818-6 type C
0x0D        ISO/IEC 13818-6 type D
0x0E        ITU-T Rec. H.222.0 | ISO/IEC 13818-1 auxiliary
0x0F        ISO/IEC 13818-7 Audio with ADTS transport syntax
0x10        ISO/IEC 14496-2 Visual
0x11        ISO/IEC 14496-3 Audio with the LATM transport syntax as defined in ISO/IEC 14496-3
0x12        ISO/IEC 14496-1 SL-packetized stream or FlexMux stream carried in PES packets
0x13        ISO/IEC 14496-1 SL-packetized stream or FlexMux stream carried in ISO/IEC 14496_sections
0x14        ISO/IEC 13818-6 Synchronized Download Protocol
0x15        Metadata carried in PES packets
0x16        Metadata carried in metadata_sections
0x17        Metadata carried in ISO/IEC 13818-6 Data Carousel
0x18        Metadata carried in ISO/IEC 13818-6 Object Carousel
0x19        Metadata carried in ISO/IEC 13818-6 Synchronized Download Protocol
0x1A        IPMP stream (defined in ISO/IEC 13818-11, MPEG-2 IPMP)
0x1B        AVC video stream as defined in ITU-T Rec. H.264 | ISO/IEC 14496-10 Video
0x1C-0x7E   ITU-T Rec. H.222.0 | ISO/IEC 13818-1 Reserved
0x7F        IPMP stream
0x80-0xFF   User Private
*/

/**
 * @readonly
 * @enum {number}
 * @export
 */
/* harmony default export */ var stream_types = ({
	H264: 0x1b,
	HEVC: 0x24,
	ADTS: 0x0f,
	METADATA: 0x15
});

// CONCATENATED MODULE: ../node_modules/demuxer/src/codec/adts.js
/**
 * @file: adts.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * ADTS codec
 * Wiki Refer: https://wiki.multimedia.cx/index.php?title=ADTS
 */


const ADTS_SAMPLING_FREQUENCIES = [
	96000,
	88200,
	64000,
	48000,
	44100,
	32000,
	24000,
	22050,
	16000,
	12000,
	11025,
	8000,
	7350
];

/**
 * @extends EventEmitter
 */
class adts_ADTSCodec extends EventEmitter {
	constructor() {
		super();
	}

	push(data) {
		let pesPacket = data.pes;
		let pts = pesPacket.PTS,
			dts = pesPacket.DTS;
		let pes_data_byte = pesPacket.data_byte;
		let data_byte;
		let i = 0,
			frameNum = 0,
			frameLength,
			protectionSkipBytes,
			frameEnd,
			sampleCount,
			adtsFrameDuration;

		data_byte = pes_data_byte;

		while (i + 5 < data_byte.length) {
			// Look for the start of an ADTS header..
			if (data_byte[i] !== 0xff || (data_byte[i + 1] & 0xf6) !== 0xf0) {
				// If a valid header was not found,  jump one forward and attempt to
				// find a valid ADTS header starting at the next byte
				i++;
				continue;
			}

			// The protection skip bit tells us if we have 2 bytes of CRC data at the
			// end of the ADTS header
			protectionSkipBytes = (~data_byte[i + 1] & 0x01) * 2;

			// Frame length is a 13 bit integer starting 16 bits from the
			// end of the sync sequence
			frameLength =
				((data_byte[i + 3] & 0x03) << 11) | (data_byte[i + 4] << 3) | ((data_byte[i + 5] & 0xe0) >> 5);

			sampleCount = ((data_byte[i + 6] & 0x03) + 1) * 1024;
			adtsFrameDuration = (sampleCount * 90000) / ADTS_SAMPLING_FREQUENCIES[(data_byte[i + 2] & 0x3c) >>> 2];

			frameEnd = i + frameLength;

			// If we don't have enough data to actually finish this ADTS frame, return
			// and wait for more data
			if (data_byte.byteLength < frameEnd) {
				return;
			}

			// Otherwise, deliver the complete AAC frame
			this.emit('frame', {
				pts: pts + frameNum * adtsFrameDuration,
				dts: dts + frameNum * adtsFrameDuration,
				sampleCount: sampleCount,
				audioObjectType: ((data_byte[i + 2] >>> 6) & 0x03) + 1,
				channelCount: ((data_byte[i + 2] & 1) << 2) | ((data_byte[i + 3] & 0xc0) >>> 6),
				sampleRate: ADTS_SAMPLING_FREQUENCIES[(data_byte[i + 2] & 0x3c) >>> 2],
				samplingFrequencyIndex: (data_byte[i + 2] & 0x3c) >>> 2,
				// assume ISO/IEC 14496-12 AudioSampleEntry default of 16
				sampleSize: 16,
				data: data_byte.subarray(i + 7 + protectionSkipBytes, frameEnd)
			});

			// If the data_byte is empty, clear it and return
			if (data_byte.byteLength === frameEnd) {
				data_byte = undefined;

				this.emit('done');
				return;
			}

			frameNum++;

			// Remove the finished frame from the data_byte and start the process again
			data_byte = data_byte.subarray(frameEnd);
		}
	}
}

/* harmony default export */ var adts = (adts_ADTSCodec);

// CONCATENATED MODULE: ../node_modules/demuxer/src/util/platform.js
/**
 * @file: platform.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * @description device
 */
const os = {};
const browser = {};

let nav = navigator;
// let platform = nav.platform;
let ua = nav.userAgent.toLowerCase();

var match =
	/(edge)\/([\w.]+)/.exec(ua) ||
	/(opr)[/]([\w.]+)/.exec(ua) ||
	/(chrome)[ /]([\w.]+)/.exec(ua) ||
	/(firefox)[ /]([\w.]+)/.exec(ua) ||
	/(iemobile)[/]([\w.]+)/.exec(ua) ||
	/(version)(applewebkit)[ /]([\w.]+).*(safari)[ /]([\w.]+)/.exec(ua) ||
	/(webkit)[ /]([\w.]+).*(version)[ /]([\w.]+).*(safari)[ /]([\w.]+)/.exec(ua) ||
	/(webkit)[ /]([\w.]+)/.exec(ua) ||
	/(opera)(?:.*version|)[ /]([\w.]+)/.exec(ua) ||
	/(msie) ([\w.]+)/.exec(ua) ||
	(ua.indexOf('trident') >= 0 && /(rv)(?::| )([\w.]+)/.exec(ua)) ||
	(ua.indexOf('compatible') < 0 && /(mozilla)(?:.*? rv:([\w.]+)|)/.exec(ua)) ||
	[];

var platform_match =
	/(ipad)/.exec(ua) ||
	/(ipod)/.exec(ua) ||
	/(windows phone)/.exec(ua) ||
	/(iphone)/.exec(ua) ||
	/(kindle)/.exec(ua) ||
	/(silk)/.exec(ua) ||
	/(android)/.exec(ua) ||
	/(win)/.exec(ua) ||
	/(mac)/.exec(ua) ||
	/(linux)/.exec(ua) ||
	/(cros)/.exec(ua) ||
	/(playbook)/.exec(ua) ||
	/(bb)/.exec(ua) ||
	/(blackberry)/.exec(ua) ||
	[];

var result = {};
var matched = {
	browser: match[5] || match[3] || match[1] || '',
	version: match[2] || match[4] || '0',
	versionNumber: match[4] || match[2] || '0',
	platform: platform_match[0] || ''
};

if (matched.browser) {
	result[matched.browser] = true;
	// result.version = matched.version;
	// result.versionNumber = parseInt(matched.versionNumber, 10);

	let versionArray = matched.versionNumber.split('.');
	result.version = {
		major: parseInt(matched.versionNumber, 10),
		string: matched.version
	};
	if (versionArray.length > 1) {
		result.version.minor = parseInt(versionArray[1], 10);
	}
	if (versionArray.length > 2) {
		result.version.build = parseInt(versionArray[2], 10);
	}
}

// -------------------------------------- browser --------------------------------------
browser.version = result.version;
browser.CHROME = !!result['chrome'];
browser.SAFARI = !!result['safari'] && !browser.CHROME;
browser.FIREFOX = !!result['firefox'];
browser.IE11 = /rv:11/.test(ua);
browser.IE = !!result['msie'] || browser.IE11;
browser.EDGE = !!result['edge'];
browser.WECHAT = /(wechat)|(micromessenger)/.test(ua);

// -------------------------------------- os --------------------------------------

os.mac = !!matched.platform['mac'];
os.iphone = !!matched.platform['iphone'];
os.android = !!matched.platform['android'];

/* harmony default export */ var platform = ({
	browser: browser,
	os: os
});

// CONCATENATED MODULE: ../node_modules/demuxer/src/codec/aac/aac-config.js
/**
 * @file: aac-config.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * Audio Config Helper
 * Accord audioObjectType/samplingFrequencyIndex/channelCount, generate mimeType info.
 */



/*
    sampling freq,
    0: 96000 Hz
    1: 88200 Hz
    2: 64000 Hz
    3: 48000 Hz
    4: 44100 Hz
    5: 32000 Hz
    6: 24000 Hz
    7: 22050 Hz
    8: 16000 Hz
    9: 12000 Hz
    10: 11025 Hz
    11: 8000 Hz
    12: 7350 Hz
    13: Reserved
    14: Reserved
    15: frequency is written explictly
 */
const samplingRates = [96000, 88200, 64000, 48000, 44100, 32000, 24000, 22050, 16000, 12000, 11025, 8000, 7350];

/* harmony default export */ var aac_config = ((audioObjectType, samplingFrequencyIndex, channelCount) => {
	let adtsExtensionSamplingIndex;
	let realAudioObjectType = audioObjectType;
	let config;

	if (samplingFrequencyIndex > samplingRates.length - 1) {
		util_logger.error(`invalid sampling index:${samplingFrequencyIndex}`);
		return;
	}

	// firefox: freq less than 24kHz = AAC SBR (HE-AAC)
	if (platform.browser.FIREFOX) {
		if (samplingFrequencyIndex >= 6) {
			audioObjectType = 5;
			config = new Array(4);
			// HE-AAC uses SBR (Spectral Band Replication) , high frequencies are constructed from low frequencies
			// there is a factor 2 between frame sample rate and output sample rate
			// multiply frequency by 2 (see table below, equivalent to substract 3)
			adtsExtensionSamplingIndex = samplingFrequencyIndex - 3;
		} else {
			audioObjectType = 2;
			config = new Array(2);
			adtsExtensionSamplingIndex = samplingFrequencyIndex;
		}
		// Android : always use AAC
	} else if (platform.os.android) {
		audioObjectType = 2;
		config = new Array(2);
		adtsExtensionSamplingIndex = samplingFrequencyIndex;
	} else {
		/*  for other browsers (Chrome/Vivaldi/Opera ...)
				always force audio type to be HE-AAC SBR, as some browsers do not support audio codec switch properly (like Chrome ...)
			*/
		audioObjectType = 5;
		config = new Array(4);
		// if (manifest codec is HE-AAC or HE-AACv2) OR (manifest codec not specified AND frequency less than 24kHz)
		if (samplingFrequencyIndex >= 6) {
			// HE-AAC uses SBR (Spectral Band Replication) , high frequencies are constructed from low frequencies
			// there is a factor 2 between frame sample rate and output sample rate
			// multiply frequency by 2 (see table below, equivalent to substract 3)
			adtsExtensionSamplingIndex = samplingFrequencyIndex - 3;
		} else {
			// if (manifest codec is AAC) AND (frequency less than 24kHz AND nb channel is 1) OR (manifest codec not specified and mono audio)
			// Chrome fails to play back with low frequency AAC LC mono when initialized with HE-AAC.  This is not a problem with stereo.
			if (channelCount === 1) {
				audioObjectType = 2;
				config = new Array(2);
			}
			adtsExtensionSamplingIndex = samplingFrequencyIndex;
		}
	}
	/* 
        refer to http://wiki.multimedia.cx/index.php?title=MPEG-4_Audio#Audio_Specific_Config ISO 14496-3 (AAC).pdf 
            - Table 1.13 — Syntax of AudioSpecificConfig()
		  Audio Profile / Audio Object Type
		  0: Null
		  1: AAC Main
		  2: AAC LC (Low Complexity)
		  3: AAC SSR (Scalable Sample Rate)
		  4: AAC LTP (Long Term Prediction)
		  5: SBR (Spectral Band Replication)
		  6: AAC Scalable

		  Channel Configurations
		  These are the channel configurations:
		  0: Defined in AOT Specifc Config
		  1: 1 channel: front-center
		  2: 2 channels: front-left, front-right
		*/
	// audioObjectType = profile => profile, the MPEG-4 Audio Object Type minus 1
	config[0] = audioObjectType << 3;
	// samplingFrequencyIndex
	config[0] |= (samplingFrequencyIndex & 0x0e) >> 1;
	config[1] |= (samplingFrequencyIndex & 0x01) << 7;
	// channelConfiguration
	config[1] |= channelCount << 3;
	if (audioObjectType === 5) {
		// adtsExtensionSamplingIndex
		config[1] |= (adtsExtensionSamplingIndex & 0x0e) >> 1;
		config[2] = (adtsExtensionSamplingIndex & 0x01) << 7;
		// audioObjectType (force to 2, chrome is checking that object type is less than 5 ???
		//    https://chromium.googlesource.com/chromium/src.git/+/master/media/formats/mp4/aac.cc
		config[2] |= 2 << 2;
		config[3] = 0;
	}
	return {
		config: config,
		sampleRate: samplingRates[samplingFrequencyIndex],
		channelCount: channelCount,
		codec: 'mp4a.40.' + audioObjectType,
		realCodec: 'mp4a.40.' + realAudioObjectType
	};
});

// CONCATENATED MODULE: ../node_modules/demuxer/src/m2t/streams/adts.js
/**
 * @file: adts.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * ADTS(Audio Data Transport Stream) Stream.
 */





class adts_ADTSStream extends stream {
	constructor(psi) {
		super();

		/** @private {PSI} */
		this.PSI = psi;

		/** @private {?Object} */
		this.trackId = null;

		/** @private {ADTSCodec} */
		this.codec = new adts();

		this.codec.on('frame', (frame) => {
			this.frames.push(frame);
			this.frames.byteLength += frame.data.byteLength;
			this.frames.trackId = this.trackId;
		});

		this._newFrames();
	}

	push(data) {
		if (data.stream_type === stream_types.ADTS) {
			this.trackId = data.pid;

			this.codec.push(data);
		}
	}

	flush() {
		if (this.frames.length > 0) {
			let count = this.frames.length;
			let firstFrame = this.frames[0];
			let lastFrame = this.frames[count - 1];
			let lastDuration = (lastFrame.sampleRate * lastFrame.sampleCount) / 90000;

			this.frames.firstDTS = firstFrame.dts;
			this.frames.firstPTS = firstFrame.pts;

			if (count === 1) {
				this.frames.duration = lastDuration;
			} else {
				this.frames.duration = lastDuration + (lastFrame.pts - firstFrame.pts);
			}

			// To prevent information mismatch leading to next pipeline decoding errors
			// Every audio frame list assembly needs to update track meta.
			this._updateTrackMeta(firstFrame);

			this.emit('data', this.frames);

			this.reset();
			this.emit('done');
		}
	}

	reset() {
		this.trackId = null;
		this._newFrames();
	}

	_newFrames() {
		this.frames = []; // aac frames
		this.frames.type = 'audio';
		this.frames.byteLength = 0;
		this.frames.duration = 0;
		this.frames.firstDTS = 0;
		this.frames.firstPTS = 0;
	}

	/**
	 * @param {Object} frame
	 */
	_updateTrackMeta(frame) {
		let track = this.PSI.findTrack(this.trackId);
		let config = aac_config(frame.audioObjectType, frame.samplingFrequencyIndex, frame.channelCount);
		track.config = config.config;
		track.sampleRate = config.sampleRate;
		track.inputTimeScale = track.inputTimeScale || track.timescale;
		track.timescale = config.sampleRate;
		track.channelCount = config.channelCount;
		track.codec = config.codec;
		track.realCodec = config.realCodec;
		track.isAAC = true;
	}
}

/* harmony default export */ var streams_adts = (adts_ADTSStream);

// CONCATENATED MODULE: ../node_modules/demuxer/src/enum/nalu-types.js
/**
 * @file: nalu-types.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 * @overview nal_unit_type, defined in ISO/IEC 14496-10:Table 7-1 – NAL unit type codes
 */

/*
// nal_unit_type    Content of NAL unit and RBSP syntax structure                                   C
// 0                Unspecified
// 1                Coded slice of a non-IDR picture slice_layer_without_partitioning_rbsp( )       2, 3, 4
// 2                Coded slice data partition A slice_data_partition_a_layer_rbsp( )               2
// 3                Coded slice data partition B slice_data_partition_b_layer_rbsp( )               3
// 4                Coded slice data partition C slice_data_partition_c_layer_rbsp( )               4
// 5                Coded slice of an IDR picture slice_layer_without_partitioning_rbsp( )          2, 3
// 6                (SEI)Supplemental enhancement information sei_rbsp( )                           5
// 7                (SPS)Sequence parameter set seq_parameter_set_rbsp( )                           0
// 8                (PPS)Picture parameter set pic_parameter_set_rbsp( )                            1
// 9                (AUD)Access unit delimiter access_unit_delimiter_rbsp( )                        6
// 10               End of sequence end_of_seq_rbsp( )                                              7
// 11               End of stream end_of_stream_rbsp( )                                             8
// 12               Filler data filler_data_rbsp( )                                                 9
// 13..23           Reserved
// 24..31           Unspecified
*/

/**
 * @readonly
 * @enum {number}
 * @export
 */
/* harmony default export */ var nalu_types = ({
	NON_IDR_SLICE: 0x01,
	DPA_SLICE: 0x02,
	DPB_SLICE: 0x03,
	DPC_SLICE: 0x04,
	IDR_SLICE: 0x05,
	SEI: 0x06,
	SPS: 0x07,
	PPS: 0x08,
	AUD: 0x09,
	END_SEQUENCE: 0x0a,
	END_STREAM: 0x0b
});

// CONCATENATED MODULE: ../node_modules/demuxer/src/util/dv.js
/**
 * @file: dv.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * Bit buffer reader like DataView.
 */

function read(buf) {
	let byteOffset = 0;

	if (ArrayBuffer.isView(buf)) {
		byteOffset = buf.byteOffset;
		buf = buf.buffer;
	}

	return new DataView(buf, byteOffset);
}


class DataViewReader {
	constructor() {
	}

	/**
	 * Gets an unsigned 8-bit integer (unsigned byte).
	 * @param buffer
	 * @param byteOffset    The offset, in byte, from the start of the view where to read the data.
	 * @returns {number}    An unsigned 8-bit integer number.
	 */
	readUint8(buffer, byteOffset) {
		return read(buffer).getUint8(byteOffset);
	}

	/**
	 * Gets an unsigned 16-bit integer (unsigned long).
	 * @param buffer
	 * @param byteOffset     The offset, in byte, from the start of the view where to read the data.
	 * @param littleEndian   Indicates whether the 16-bit int is stored in little- or big-endian format.
	 * @returns {number}     An unsigned 16-bit integer number.
	 */
	readUint16(buffer, byteOffset, littleEndian = false) {
		return read(buffer).getUint16(byteOffset, littleEndian);
	}

	/**
	 * Gets an unsigned 32-bit integer (unsigned long).
	 * @param buffer
	 * @param byteOffset        The offset, in byte, from the start of the view where to read the data.
	 * @param littleEndian      Indicates whether the 32-bit int is stored in little- or big-endian format.
	 * @returns {number}        An unsigned 32-bit integer number.
	 */
	readUint32(buffer, byteOffset, littleEndian = false) {
		return read(buffer).getUint32(byteOffset, littleEndian);
	}
}


/* harmony default export */ var dv = (DataViewReader);

// CONCATENATED MODULE: ../node_modules/demuxer/src/codec/avc/ep3b.js
/**
 * @file: ep3b.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * discard the emulation_prevention_three_byte
 * @param data
 * @returns {Uint8Array}
 */
function discardEP3B(data) {
	let length = data.byteLength,
		emulationPreventionBytesPositions = [],
		i = 1,
		newLength,
		newData = new Uint8Array(0);

	// Find all `Emulation Prevention Bytes`
	while (i < length - 2) {
		if (data[i] === 0 && data[i + 1] === 0 && data[i + 2] === 0x03) {
			emulationPreventionBytesPositions.push(i + 2);
			i += 2;
		} else {
			i++;
		}
	}

	// If no Emulation Prevention Bytes were found just return the original
	// array
	if (emulationPreventionBytesPositions.length === 0) {
		return data;
	}

	// Create a new array to hold the NAL unit data
	newLength = length - emulationPreventionBytesPositions.length;

	try {
		newData = new Uint8Array(newLength);
	} catch (e) {
		throw `epsb alloc mem error ${newLength}`;
	}
	let sourceIndex = 0;

	for (i = 0; i < newLength; sourceIndex++, i++) {
		if (sourceIndex === emulationPreventionBytesPositions[0]) {
			// Skip this byte
			sourceIndex++;
			// Remove this position index
			emulationPreventionBytesPositions.shift();
		}
		newData[i] = data[sourceIndex];
	}

	return newData;
}

// CONCATENATED MODULE: ../node_modules/demuxer/src/util/exp-golumb.js
/**
 * @file: exp-golumb.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * exp golumb algorithm.
 * codeNum = 2leadingZeroBits – 1 + read_bits( leadingZeroBits )
 * @see https://en.wikipedia.org/wiki/Exponential-Golomb_coding
 */

/**
 * read n bit.
 * @param buffer
 * @param {number} bitOffset
 * @param {number} length
 * @returns {number}
 * @private
 */
function _readBit(buffer, bitOffset = 0, length = 1) {
	let startByte = 0;
	let startByteBitPos = 0;
	let val = 0;
	let bitStr = '',
		bitVal = 0;

	for (let j = bitOffset; j < bitOffset + length; j++) {
		startByte = Math.floor(j / 8);
		startByteBitPos = 7 - (j % 8);
		bitVal = (buffer[startByte] >> startByteBitPos) & 0x01;

		bitStr += bitVal;
	}

	val = parseInt(bitStr, 2);

	return val;
}

/**
 * read 1 byte.
 * @param buffer
 * @param {number} bitOffset
 * @returns {number}
 * @private
 */
function _readByte(buffer, bitOffset = 0) {
	return _readBit(buffer, bitOffset, 8);
}

/**
 * Unsigned Integer Exp-Golomb Coded.
 * @param buffer
 * @param {number} bitOffset
 * @private
 */
function _readUEV(buffer, bitOffset = 0) {
	let leadingZeros = [];
	let bitLength = buffer.byteLength * 8;
	let readBit1 = false;
	let startByte = 0;
	let startByteBitPos = 0;
	let bitVal = 0;
	let value = '';

	// 1. 计算 leadingZeros
	for (let i = bitOffset; i < bitLength; i++) {
		startByte = Math.floor(i / 8);
		startByteBitPos = 7 - (i % 8);

		bitVal = (buffer[startByte] >> startByteBitPos) & 0x01;

		if (!readBit1) {
			if (bitVal === 0) {
				leadingZeros.push(0);
			} else {
				readBit1 = true;
				bitOffset = i;
				break;
			}
		}
	}

	let codeNumLength = leadingZeros.length + 1;

	// 2. 计算有效位数值
	for (let j = bitOffset; j < bitOffset + codeNumLength; j++) {
		startByte = Math.floor(j / 8);
		startByteBitPos = 7 - (j % 8);
		bitVal = (buffer[startByte] >> startByteBitPos) & 0x01;

		value += bitVal;
	}

	value = parseInt(value, 2) - 1;

	return {
		bitLength: leadingZeros.length + codeNumLength,
		value: value
	};
}

/**
 * Signed Integer Exp-Golomb Coded.
 * @param buffer
 * @param {number} bitOffset
 * @private
 */
function _readSEV(buffer, bitOffset = 0) {
	let uev = _readUEV(buffer, bitOffset);
	let codeNum = uev.value;

	let signedValue = Math.pow(-1, codeNum + 1) * Math.ceil(codeNum / 2);

	return {
		bitLength: uev.bitLength,
		value: signedValue
	};
}

/* harmony default export */ var exp_golumb = ({
	readUEV: _readUEV,
	readSEV: _readSEV,
	readBit: _readBit,
	readByte: _readByte
});

// CONCATENATED MODULE: ../node_modules/demuxer/src/codec/avc/sps.js
/**
 * @file: sps.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */



let sps_bitOffset = 0;

/**
 * 7.3.2.1.1.1 Scaling list syntax
 * @param scalingList
 * @param size
 */
function scaling_list(scalingList, size) {
	let lastScale = 8;
	let nextScale = 8;
	let delta_scale;

	for (var j = 0; j < size; j++) {
		if (nextScale != 0) {
			delta_scale = exp_golumb.readUEV(scalingList, sps_bitOffset);
			sps_bitOffset += delta_scale.bitLength;

			nextScale = (lastScale + delta_scale.value + 256) % 256;
		}

		lastScale = scalingList[j];
	}
}

/**
 * decode (SPS)Sequence parameter set
 * @param payload
 * @returns {{}}
 */
/* harmony default export */ var sps = (function(payload) {
	sps_bitOffset = 0;

	let profile_idc = payload[0];
	let profile_compatibility = payload[1];
	let level_idc = payload[2];
	let golombBuffer = payload.subarray(3);
	let separate_colour_plane_flag = 0,
		qpprime_y_zero_transform_bypass_flag = 0,
		seq_scaling_matrix_present_flag = 0;
	let lmpoclmUEV;
	let delta_pic_order_always_zero_flag = 0,
		ofnrpSEV,
		ofttbfSEV,
		nrfipoccUEV;
	let pixelRatio = [1, 1],
		pixelScale = 1;
	let video_format;
	let fps = 0,
		num_units_in_tick,
		time_scale,
		fixed_frame_rate_flag = true;

	// seq_parameter_set_id
	let spsUEV = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
	sps_bitOffset += spsUEV.bitLength;

	if (
		profile_idc == 100 ||
		profile_idc == 110 ||
		profile_idc == 122 ||
		profile_idc == 244 ||
		profile_idc == 44 ||
		profile_idc == 83 ||
		profile_idc == 86 ||
		profile_idc == 118 ||
		profile_idc == 128
	) {
		// chroma_format_idc
		let chromaFIUEV = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
		sps_bitOffset += chromaFIUEV.bitLength;

		if (chromaFIUEV.value == 3) {
			// separate_colour_plane_flag = ExpGolomb.readBit(golombBuffer, bitOffset);
			sps_bitOffset += 1;
		}

		// bit_depth_luma_minus8
		let bitdlmUEV = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
		sps_bitOffset += bitdlmUEV.bitLength;

		// bit_depth_chroma_minus8
		let bitdcmUEV = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
		sps_bitOffset += bitdcmUEV.bitLength;

		// qpprime_y_zero_transform_bypass_flag
		// qpprime_y_zero_transform_bypass_flag = ExpGolomb.readBit(golombBuffer, bitOffset);
		sps_bitOffset += 1;

		// seq_scaling_matrix_present_flag
		seq_scaling_matrix_present_flag = exp_golumb.readBit(golombBuffer, sps_bitOffset);
		sps_bitOffset += 1;

		if (seq_scaling_matrix_present_flag) {
			for (let i = 0; i < (chromaFIUEV.value != 3 ? 8 : 12); i++) {
				let seq_scaling_list_present_flag = exp_golumb.readBit(golombBuffer, sps_bitOffset);
				sps_bitOffset += 1;

				if (seq_scaling_list_present_flag) {
					if (i < 6) {
						scaling_list(golombBuffer, 16);
					} else {
						scaling_list(golombBuffer, 64);
					}
				}
			}
		}
	}

	// log2_max_frame_num_minus4
	let lmfnmUEV = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
	sps_bitOffset += lmfnmUEV.bitLength;

	// pic_order_cnt_type
	let poctUEV = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
	let pic_order_cnt_type = poctUEV.value;
	sps_bitOffset += poctUEV.bitLength;

	if (pic_order_cnt_type === 0) {
		// log2_max_pic_order_cnt_lsb_minus4
		lmpoclmUEV = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
		sps_bitOffset += lmpoclmUEV.bitLength;
	} else if (pic_order_cnt_type === 1) {
		// delta_pic_order_always_zero_flag = ExpGolomb.readBit(golombBuffer, bitOffset);
		sps_bitOffset += 1;

		// offset_for_non_ref_pic
		ofnrpSEV = exp_golumb.readSEV(golombBuffer, sps_bitOffset);
		sps_bitOffset += ofnrpSEV.bitLength;

		// offset_for_top_to_bottom_field
		ofttbfSEV = exp_golumb.readSEV(golombBuffer, sps_bitOffset);
		sps_bitOffset += ofttbfSEV.bitLength;

		// num_ref_frames_in_pic_order_cnt_cycle
		nrfipoccUEV = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
		sps_bitOffset += nrfipoccUEV.bitLength;

		// let offset_for_ref_frames = [];
		for (let i = 0, item; i < nrfipoccUEV.value; i++) {
			item = exp_golumb.readSEV(golombBuffer, sps_bitOffset);
			sps_bitOffset += item.bitLength;

			// offset_for_ref_frames.push(item);
		}
	}

	// max_num_ref_frames
	// 指定参考帧队列可能达到的最大长度，解码器依照这个句法元素的值开辟存储区，这个存储区用于存放已解码的参考帧，
	// H.264 规定最多可用 16 个参考帧，本句法元素的值最大为 16。值得注意的是这个长度以帧为单位，如果在场模式下，应该相应地扩展一倍
	let mnrfUEV = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
	sps_bitOffset += mnrfUEV.bitLength;

	// gaps_in_frame_num_value_allowed_flag
	// let gaps_in_frame_num_value_allowed_flag = ExpGolomb.readBit(golombBuffer, bitOffset);
	sps_bitOffset += 1;

	// pic_width_in_mbs_minus1
	let picWidthUEV = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
	sps_bitOffset += picWidthUEV.bitLength;

	// pic_height_in_map_units_minus1
	let picHeightUEV = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
	sps_bitOffset += picHeightUEV.bitLength;

	// frame_mbs_only_flag
	// 本句法元素等于 1 时, 表示本序列中所有图像的编码模式都是帧编码；
	// 本句法元素等于 0 时, 表示本序列中图像的编码模式可能是帧，也可能是场或帧场自适应，某个图像具体是哪一种要由其他句法元素决定。
	let frame_mbs_only_flag = exp_golumb.readBit(golombBuffer, sps_bitOffset);
	sps_bitOffset += 1;

	if (!frame_mbs_only_flag) {
		// mb_adaptive_frame_field_flag (Unused, Unnecessary to read it.)
		// ExpGolomb.readBit(golombBuffer, bitOffset);
		sps_bitOffset += 1;
	}

	// direct_8x8_inference_flag,  用于指明 B 片的直接 和 skip 模式下运动矢量的预测方法
	// let direct_8x8_inference_flag = ExpGolomb.readBit(golombBuffer, bitOffset);
	sps_bitOffset += 1;

	// frame_cropping_flag, 用于指明解码器是否要将图像裁剪后输出，如果是的话，后面紧跟着的四个句法元素分别指出左右、上下裁剪的宽度
	let frame_cropping_flag = exp_golumb.readBit(golombBuffer, sps_bitOffset);
	sps_bitOffset += 1;

	let cropLeft = 0,
		cropRight = 0,
		cropTop = 0,
		cropBottom = 0;
	if (frame_cropping_flag) {
		let fcloUEV = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
		sps_bitOffset += fcloUEV.bitLength;
		cropLeft = fcloUEV.value;

		let fcroUEV = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
		sps_bitOffset += fcroUEV.bitLength;
		cropRight = fcroUEV.value;

		let fctoUEV = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
		sps_bitOffset += fctoUEV.bitLength;
		cropTop = fctoUEV.value;

		let fcboUEV = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
		sps_bitOffset += fcboUEV.bitLength;
		cropBottom = fcboUEV.value;
	}

	// vui_parameters_present_flag
	let vui_parameters_present_flag = exp_golumb.readBit(golombBuffer, sps_bitOffset);
	sps_bitOffset += 1;

	if (vui_parameters_present_flag) {
		// Annex E, E.1.1 VUI parameters syntax
		// VUI 用以表征视频格式等额外信息
		// aspect_ratio, video_format

		let aspect_ratio_info_present_flag = exp_golumb.readBit(golombBuffer, sps_bitOffset);
		sps_bitOffset += 1;

		if (aspect_ratio_info_present_flag) {
			const aspectRatioIdc = exp_golumb.readByte(golombBuffer, sps_bitOffset);
			sps_bitOffset += 8;

			switch (aspectRatioIdc) {
				case 1:
					pixelRatio = [1, 1];
					break;
				case 2:
					pixelRatio = [12, 11];
					break;
				case 3:
					pixelRatio = [10, 11];
					break;
				case 4:
					pixelRatio = [16, 11];
					break;
				case 5:
					pixelRatio = [40, 33];
					break;
				case 6:
					pixelRatio = [24, 11];
					break;
				case 7:
					pixelRatio = [20, 11];
					break;
				case 8:
					pixelRatio = [32, 11];
					break;
				case 9:
					pixelRatio = [80, 33];
					break;
				case 10:
					pixelRatio = [18, 11];
					break;
				case 11:
					pixelRatio = [15, 11];
					break;
				case 12:
					pixelRatio = [64, 33];
					break;
				case 13:
					pixelRatio = [160, 99];
					break;
				case 14:
					pixelRatio = [4, 3];
					break;
				case 15:
					pixelRatio = [3, 2];
					break;
				case 16:
					pixelRatio = [2, 1];
					break;
				case 255: {
					let width0 = exp_golumb.readByte(golombBuffer, sps_bitOffset);
					sps_bitOffset += 8;
					let width1 = exp_golumb.readByte(golombBuffer, sps_bitOffset);
					sps_bitOffset += 8;
					let height0 = exp_golumb.readByte(golombBuffer, sps_bitOffset);
					sps_bitOffset += 8;
					let height1 = exp_golumb.readByte(golombBuffer, sps_bitOffset);
					sps_bitOffset += 8;
					pixelRatio = [(width0 << 8) | width1, (height0 << 8) | height1];
					break;
				}
			}

			if (pixelRatio) {
				pixelScale = pixelRatio[0] / pixelRatio[1];
			}

			if (aspectRatioIdc === 255) {
				// sar_width
				sps_bitOffset += 16;
				// sar_height
				sps_bitOffset += 16;
			}
		}

		let overscan_info_present_flag = exp_golumb.readBit(golombBuffer, sps_bitOffset);
		sps_bitOffset += 1;

		if (overscan_info_present_flag) {
			sps_bitOffset += 1;
			// overscan_appropriate_flag;
		}

		let video_signal_type_present_flag = exp_golumb.readBit(golombBuffer, sps_bitOffset);
		sps_bitOffset += 1;

		if (video_signal_type_present_flag) {
			/*
                Table E-2 – Meaning of video_format
                video_format    Meaning
                0               Component
                1               PAL
                2               NTSC
                3               SECAM
                4               MAC
                5               Unspecified video format
                6               Reserved
                7               Reserved
             */
			video_format = exp_golumb.readBit(golombBuffer, sps_bitOffset, 3);
			sps_bitOffset += 3;

			// switch (video_format) {
			// }

			// let video_full_range_flag = ExpGolomb.readBit(golombBuffer, bitOffset);
			sps_bitOffset += 1;

			let colour_description_present_flag = exp_golumb.readBit(golombBuffer, sps_bitOffset);
			sps_bitOffset += 1;

			if (colour_description_present_flag) {
				// colour_primaries            u(8)
				// transfer_characteristics    u(8)
				// matrix_coefficients         u(8)
				sps_bitOffset += 24;
			}
		}

		let chroma_loc_info_present_flag = exp_golumb.readBit(golombBuffer, sps_bitOffset);
		sps_bitOffset += 1;

		if (chroma_loc_info_present_flag) {
			let chroma_sample_loc_type_top_field = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
			sps_bitOffset += chroma_sample_loc_type_top_field.bitLength;

			let chroma_sample_loc_type_bottom_field = exp_golumb.readUEV(golombBuffer, sps_bitOffset);
			sps_bitOffset += chroma_sample_loc_type_bottom_field.bitLength;
		}

		let timing_info_present_flag = exp_golumb.readBit(golombBuffer, sps_bitOffset);
		sps_bitOffset += 1;

		if (timing_info_present_flag) {
			num_units_in_tick = exp_golumb.readBit(golombBuffer, sps_bitOffset, 32);
			sps_bitOffset += 32;

			time_scale = exp_golumb.readBit(golombBuffer, sps_bitOffset, 32);
			sps_bitOffset += 32;

			fixed_frame_rate_flag = exp_golumb.readBit(golombBuffer, sps_bitOffset);
			sps_bitOffset += 1;

			fps = time_scale / (num_units_in_tick * 2);
		}

		// There is left VUI other's parameters to be decoded ...
		// For now, it is useless, so don't pass them.
	}

	// let FrameHeightInMbs = (2 - frame_mbs_only_flag) * (picHeightUEV.value + 1);
	// PicSizeInMapUnits = PicWidthInMbs * PicHeightInMapUnits

	return {
		profile_idc: profile_idc,
		profile_compatibility: profile_compatibility,
		level_idc: level_idc,
		sps_id: spsUEV.value, // ue(v)
		log2_max_frame_num_minus4: poctUEV.value, // ue(v)
		pic_order_cnt_type, // ue(v)
		log2_max_pic_order_cnt_lsb_minus4: lmpoclmUEV ? lmpoclmUEV.value : 0, // ue(v)

		width: Math.ceil(((picWidthUEV.value + 1) * 16 - cropLeft * 2 - cropRight * 2) * pixelScale), // PicWidthInSamplesL = PicWidthInMbs * 16
		height: (2 - frame_mbs_only_flag) * (picHeightUEV.value + 1) * 16 - cropTop * 2 - cropBottom * 2,

		pixelRatio: pixelRatio,
		payload: golombBuffer,

		video_format: video_format,

		fps: fps,
		fixedFPS: fixed_frame_rate_flag
	};
});

// CONCATENATED MODULE: ../node_modules/demuxer/src/codec/avc/pps.js
/**
 * @file: pps.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */



/**
 * decode (PPS)Picture parameter set
 * @param payload
 * @returns {{}}
 */
/* harmony default export */ var pps = (function(payload) {
	let bitOffset = 0;

	let golombBuffer = payload;
	let slice_group_change_direction_flag = 0,
		sliceGroupIds = [];
	let sgcdfUEV, picSizeUEV;
	let i = 0;

	// pic_parameter_set_id
	let ppsUEV = exp_golumb.readUEV(golombBuffer, bitOffset);
	bitOffset += ppsUEV.bitLength;

	// seq_parameter_set_id
	let spsUEV = exp_golumb.readUEV(golombBuffer, bitOffset);
	bitOffset += spsUEV.bitLength;

	// entropy_coding_mode_flag
	// 0: Exp-Golomb coded, see subclause 9.1 or CAVLC, see subclause 9.2
	// 1: CABAC, see subclause 9.3
	let entropy_coding_mode_flag = exp_golumb.readBit(golombBuffer, bitOffset);
	bitOffset += 1;

	// bottom_field_pic_order_in_frame_present_flag
	let bottom_field_pic_order_in_frame_present_flag = exp_golumb.readBit(golombBuffer, bitOffset);
	bitOffset += 1;

	// num_slice_groups_minus1,
	let sliceGroupUEV = exp_golumb.readUEV(golombBuffer, bitOffset);
	bitOffset += sliceGroupUEV.bitLength;

	if (sliceGroupUEV.value > 0) {
		// slice_group_map_type
		let sgmtUEV = exp_golumb.readUEV(golombBuffer, bitOffset);
		bitOffset += sgmtUEV.bitLength;

		let iGroup = 0,
			itemUev;

		switch (sgmtUEV.value) {
			case 0:
				for (iGroup = 0; iGroup <= sgmtUEV.value; iGroup++) {
					// run_length_minus1
					itemUev = exp_golumb.readUEV(golombBuffer, bitOffset);
					bitOffset += itemUev.bitLength;
				}
				break;
			case 2:
				for (iGroup = 0; iGroup <= sgmtUEV.value; iGroup++) {
					// top_left
					itemUev = exp_golumb.readUEV(golombBuffer, bitOffset);
					bitOffset += itemUev.bitLength;
					// bottom_right
					itemUev = exp_golumb.readUEV(golombBuffer, bitOffset);
					bitOffset += itemUev.bitLength;
				}
				break;
			case 3:
			case 4:
			case 5:
				// slice_group_change_direction_flag
				slice_group_change_direction_flag = exp_golumb.readBit(golombBuffer, bitOffset);
				bitOffset += 1;
				// slice_group_change_rate_minus1
				sgcdfUEV = exp_golumb.readUEV(golombBuffer, bitOffset);
				bitOffset += sgcdfUEV.bitLength;
				break;
			case 6:
				{
					// pic_size_in_map_units_minus1
					picSizeUEV = exp_golumb.readUEV(golombBuffer, bitOffset);
					bitOffset += picSizeUEV.bitLength;

					let length = Math.ceil(Math.log2(sliceGroupUEV.value + 1));
					for (i = 0; i <= picSizeUEV.value; i++) {
						// pic_size_in_map_units_minus1
						sliceGroupIds.push(exp_golumb.readBit(golombBuffer, bitOffset, length));
						bitOffset += length;
					}
				}
				break;
		}
	}

	// num_ref_idx_l0_default_active_minus1
	let nril0dcmUEV = exp_golumb.readUEV(golombBuffer, bitOffset);
	bitOffset += nril0dcmUEV.bitLength;

	// num_ref_idx_l1_default_active_minus1
	let nril1dcmUEV = exp_golumb.readUEV(golombBuffer, bitOffset);
	bitOffset += nril1dcmUEV.bitLength;

	// weighted_pred_flag
	let weighted_pred_flag = exp_golumb.readBit(golombBuffer, bitOffset);
	bitOffset += 1;

	// weighted_bipred_idc
	let weighted_bipred_idc = exp_golumb.readBit(golombBuffer, bitOffset, 2);
	bitOffset += 1;

	// pic_init_qp_minus26
	let piqpSEV = exp_golumb.readSEV(golombBuffer, bitOffset);
	bitOffset += piqpSEV.bitLength;
	// pic_init_qs_minus26
	let piqsSEV = exp_golumb.readSEV(golombBuffer, bitOffset);
	bitOffset += piqsSEV.bitLength;
	// chroma_qp_index_offset
	let cqioSEV = exp_golumb.readSEV(golombBuffer, bitOffset);
	bitOffset += cqioSEV.bitLength;

	let deblocking_filter_control_present_flag = exp_golumb.readBit(golombBuffer, bitOffset);
	bitOffset += 1;
	let constrained_intra_pred_flag = exp_golumb.readBit(golombBuffer, bitOffset);
	bitOffset += 1;
	let redundant_pic_cnt_present_flag = exp_golumb.readBit(golombBuffer, bitOffset);
	bitOffset += 1;

	// if( more_rbsp_data( ) ) {
	//     // Unused data...
	// }

	return {
		sliceGroupNum: sliceGroupUEV.value + 1
	};
});

// CONCATENATED MODULE: ../node_modules/demuxer/src/codec/avc/nalu.js
/**
 * @file: nalu.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */







/**
 * decode (SEI)Supplemental enhancement information
 * @param payload
 * @returns {{}}
 * @private
 */
function _decodeSEI(payload) {
	return {};
}

/**
 * decode (AUD)Access unit delimiter
 * @param payload
 * @private
 */
function _decodeAUD(payload) {
	// var primary_pic_type_table = {
	//     0x084, // 2, 7
	//     0x0a5, // 0, 2, 5, 7
	//     0x0e7, // 0, 1, 2, 5, 6, 7
	//     0x210, // 4, 9
	//     0x318, // 3, 4, 8, 9
	//     0x294, // 2, 4, 7, 9
	//     0x3bd, // 0, 2, 3, 4, 5, 7, 8, 9
	//     0x3ff, // 0, 1, 2, 3, 4, 5, 6, 7, 8, 9
	// }

	return payload[0] >> 5;
}

class nalu_NALU extends dv {
	constructor(buffer) {
		super();

		this.forbidden_zero_bit = buffer[0] >> 7;

		// nalu priority.
		this.ref_idc = (buffer[0] >> 5) & 0x03;

		// specifies the type of RBSP data structure. see in mux-nalu-types.js
		this.unit_type = buffer[0] & 0x1f;

		this.data = discardEP3B(buffer.subarray(1));
		this.rawData = buffer;

		switch (this.unit_type) {
			case nalu_types.NON_IDR_SLICE:
				break;
			case nalu_types.DPA_SLICE:
			case nalu_types.DPB_SLICE:
			case nalu_types.DPC_SLICE:
				// TODO decode A/B/C Partition Slice.
				break;
			case nalu_types.IDR_SLICE:
				// this.data = decodeSlice(this.data).data;
				break;
			case nalu_types.SPS:
				this.sps = sps(this.data);
				break;
			case nalu_types.PPS:
				this.pps = pps(this.data);
				break;
			case nalu_types.SEI:
				this.sei = _decodeSEI(this.data);
				break;
			case nalu_types.AUD:
				this.primary_pic_type = _decodeAUD(this.data);
				break;
		}
	}
}

// CONCATENATED MODULE: ../node_modules/demuxer/src/codec/avc.js
/**
 * @file: avc.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * h.264/AVC codec
 */



class avc_AVCCodec extends EventEmitter {
	constructor() {
		super();

		this.cachedBytes = null;
	}

	push(data) {
		let self = this;
		let i = 0,
			naluOffset = 0,
			lastStartCodeLength = 0;
		let pesPacket = data.pes;
		let pts = pesPacket.PTS,
			dts = pesPacket.DTS;
		let pes_data_byte = pesPacket.data_byte;
		let data_byte;

		if (this.cachedBytes) {
			try {
				data_byte = new Uint8Array(this.cachedBytes.byteLength + pes_data_byte.byteLength);
			} catch (e) {
				throw `h264 alloc mem error ${this.cachedBytes.byteLength}/${pes_data_byte.byteLength}`;
			}
			data_byte.set(this.cachedBytes);
			data_byte.set(pes_data_byte, this.cachedBytes.byteLength);
		} else {
			data_byte = pes_data_byte;
		}
		/** 有naluSizeLength即以size+data结构解析 否则按照固定拆分解 */
		if (!pesPacket.hasOwnProperty('naluSizeLength')) {
			let j = data_byte.byteLength - 1;
			let dropZerosLength = 0;

			// Collect tailing zeros.
			// end with 0x000000 and more...
			do {
				if (data_byte[j] === 0x00) {
					dropZerosLength++;
				} else {
					break;
				}

				j--;
			} while (j > 0);

			if (dropZerosLength >= 3) {
				// drop tailing zeros.
				data_byte = data_byte.subarray(0, j + 1);
			}

			do {
				let uint32 =
					(data_byte[i] << 24) | (data_byte[i + 1] << 16) | (data_byte[i + 2] << 8) | data_byte[i + 3];
				let start_code = data_byte.length - i >= 4 ? uint32 : -1;
				let start_code_length = 0;
				let isLastByte = i === data_byte.length - 1;

				if (start_code >> 8 === 1) {
					/*commence with 3 bytes*/
					start_code_length = 3;
				} else if (start_code === 1) {
					/*commence with 4 bytes*/
					start_code_length = 4;
				}

				if (start_code_length === 3 || start_code_length === 4 || isLastByte) {
					let startPos = naluOffset + lastStartCodeLength;
					let isNaluEndByte = isLastByte && dropZerosLength >= 3;

					if (i > naluOffset && (!isLastByte || isNaluEndByte)) {
						let bytes = data_byte.subarray(startPos, isNaluEndByte ? i + 1 : i);
						let nalu = new nalu_NALU(bytes);

						// PES
						nalu.pts = pts;
						nalu.dts = dts;

						self.emit('nalu', nalu);
						naluOffset = i;
					}

					if (isLastByte) {
						if (dropZerosLength < 3) {
							this.cachedBytes = data_byte.subarray(naluOffset);
							this.cachedBytes.pts = pts;
							this.cachedBytes.dts = dts;
							this.cachedBytes.startCodeLength = lastStartCodeLength;
						} else {
							this.cachedBytes = null;
						}
					}

					if (i === naluOffset) {
						// record last start code length.
						lastStartCodeLength = start_code_length;
					}

					i += start_code_length || 1;
				} else {
					i++;
				}
			} while (i < data_byte.length);
		} else {
			let naluSizeLength = pesPacket.naluSizeLength;
			let startPos = 0,
				size = 0,
				endPos = 0;
			do {
				size = 0;
				for (let k = 0; k < naluSizeLength; k++) {
					size = size | (data_byte[startPos + k] << ((naluSizeLength - k - 1) * 8));
				}
				// size = (data_byte[i] << 24) | (data_byte[i + 1] << 16) | (data_byte[i + 2] << 8) | data_byte[i + 3];
				startPos += naluSizeLength;
				endPos = startPos + size;
				if (endPos > data_byte.length) {
					endPos = data_byte.length;
				}

				let bytes = data_byte.subarray(startPos, endPos);
				let nalu = new nalu_NALU(bytes);
				// PES
				nalu.pts = pts;
				nalu.dts = dts;

				self.emit('nalu', nalu);
				startPos = endPos;
			} while (startPos < data_byte.length);
		}

		if (this.cachedBytes) {
			let nalu = new nalu_NALU(this.cachedBytes.subarray(this.cachedBytes.startCodeLength));

			nalu.pts = this.cachedBytes.pts;
			nalu.dts = this.cachedBytes.dts;

			this.emit('nalu', nalu);

			this.cachedBytes = null;
		}

		this.emit('done');
	}

	reset() {
		this.cachedBytes = null;
	}
}

/* harmony default export */ var avc = (avc_AVCCodec);

// CONCATENATED MODULE: ../node_modules/demuxer/src/codec/avc/avc-config.js
/**
 * @file: avc-config.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * AVC Config Helper
 * Accord sps/pps, generate mimeType info.
 */

/* harmony default export */ var avc_config = ((sps, pps) => {
	let profile_idc = sps.profile_idc;
	let profile_compatibility = sps.profile_compatibility;
	let level_idc = sps.level_idc;
	let codecString = 'avc1.';

	let arr = [profile_idc, profile_compatibility, level_idc];
	for (let j = 0; j < arr.length; j++) {
		let h = arr[j].toString(16);
		if (h.length < 2) {
			h = '0' + h;
		}
		codecString += h;
	}

	return {
		codec: codecString
	};
});

// CONCATENATED MODULE: ../node_modules/demuxer/src/m2t/streams/avc.js
/**
 * @file: avc.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * H.264/AVC/HEVC Stream.
 */







class avc_H264Stream extends stream {
	constructor(psi) {
		super();

		/** @private {PSI} */
		this.PSI = psi;

		/** @private {?Object} */
		this.trackId = null;

		/** @private {Array} */
		this.currentFrame = []; // a group of nalu

		/** @private {AVCCodec} */
		this.codec = new avc();

		this._newGop();
		this._newGops();

		this.codec.on('nalu', (nalu) => {
			if (nalu.unit_type === nalu_types.SPS) {
				let track = this.PSI.findTrack(this.trackId);
				let config = avc_config(nalu.sps);

				// write sps info to video track.
				track.codec = config.codec;
				track.width = nalu.sps.width;
				track.height = nalu.sps.height;
				track.profileIdc = nalu.sps.profile_idc;
				track.profileCompatibility = nalu.sps.profile_compatibility;
				track.levelIdc = nalu.sps.level_idc;
				track.pixelRatio = nalu.sps.pixelRatio;
				track.sps = [nalu.rawData];
			} else if (nalu.unit_type === nalu_types.PPS) {
				let track = this.PSI.findTrack(this.trackId);
				track.pps = [nalu.rawData];
			}

			this._grouping(nalu);
		});
	}

	/**
	 * Push a complete pes
	 * @param data
	 */
	push(data) {
		if (data.stream_type === stream_types.H264 || data.stream_type === stream_types.HEVC) {
			this.trackId = data.pid;

			this.codec.push(data);
		}
	}

	flush() {
		// Push last frame into gop.
		if (this.currentFrame.length > 0) {
			// If the last frame has valid duration, use the duration of the previous frame
			if (!this.currentFrame.duration || this.currentFrame.duration <= 0) {
				this.currentFrame.duration = this.prevFrame.duration || 0;
			}

			this._pushFrameIntoGop();
			this.currentFrame = [];
		}

		// Push last gop.
		if (this.gop.length > 0) {
			this._pushGopIntoGroup();
		}
	}

	reset() {
		this.codec.reset();

		this.currentFrame = [];
		this._newGop();
		this._newGops();
	}

	/**
	 * Group nalu into frame & gop.
	 * @param currentNal
	 * @private
	 */
	_grouping(currentNal) {
		if (currentNal.unit_type === nalu_types.AUD) {
			if (this.currentFrame.length > 0) {
				this.currentFrame.duration = currentNal.dts - this.currentFrame.dts;

				if (this.gop.length > 0 && this.currentFrame.keyframe) {
					this.gop.trackId = this.trackId;

					this._pushGopIntoGroup();
				}

				// the gop should commence with a key frame,
				// or the frame will be dropped until finding one that contains a key frame.
				if (this.currentFrame.keyframe || this.gop.length > 0) {
					this._pushFrameIntoGop();
				} else {
					util_logger.warn(`h264 codec drop frame`);
				}
			}

			this.prevFrame = this.currentFrame;

			// end a frame.
			this.currentFrame = [];
			this.currentFrame.keyframe = false;
			this.currentFrame.byteLength = 0;
			this.currentFrame.naluCount = 0;
			this.currentFrame.pts = currentNal.pts;
			this.currentFrame.dts = currentNal.dts;
		} else {
			if (currentNal.unit_type === nalu_types.IDR_SLICE) {
				this.currentFrame.keyframe = true;
			}

			this.currentFrame.byteLength += currentNal.rawData.byteLength;
			this.currentFrame.naluCount++;
			this.currentFrame.push(currentNal);
		}

		this.currentFrame.duration = currentNal.dts - this.currentFrame.dts;
	}

	_newGop() {
		this.gop = []; // a group of idr-start-frame sequence

		this.gop.duration = 0;
		this.gop.naluCount = 0;
		this.gop.byteLength = 0;
	}

	_pushFrameIntoGop() {
		// Gop
		this.gop.push(this.currentFrame);
		this.gop.duration += this.currentFrame.duration;
		this.gop.byteLength += this.currentFrame.byteLength;
		this.gop.naluCount += this.currentFrame.naluCount;
	}

	_newGops() {
		this.gops = []; // a group of gop
		this.gops.type = 'video';
		this.gops.duration = 0;
		this.gops.naluCount = 0;
		this.gops.byteLength = 0;
		this.gops.frameLength = 0;
		this.gops.firstDTS = 0;
	}

	_pushGopIntoGroup() {
		let firstFrame = this.gop[0];
		// GOPs
		this.gops.trackId = this.trackId;
		this.gops.duration += this.gop.duration;
		this.gops.byteLength += this.gop.byteLength;
		this.gops.naluCount += this.gop.naluCount;
		this.gops.frameLength += this.gop.length;
		this.gops.firstDTS = firstFrame.dts;
		this.gops.firstPTS = firstFrame.pts;

		this.gops.push(this.gop);

		this.emit('data', this.gops);

		this._newGop();
		this._newGops();

		this.emit('done');
	}
}

/* harmony default export */ var streams_avc = (avc_H264Stream);

// CONCATENATED MODULE: ../node_modules/demuxer/src/m2t/streams/elementary.js
/**
 * @file: elementary.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * Elementary Stream.
 * @summary An elementary stream (ES) as defined by the MPEG communication protocol is usually the output of an audio or video encoder.
 *      ES contains only one kind of data, e.g. audio, video or closed caption.
 * @description  https://en.wikipedia.org/wiki/Elementary_stream
 */







class elementary_ElementaryStream extends stream {
	constructor(ctx, psi, options = {}) {
		super();

		/** @private */
		this.context = ctx;

		/** @private {PSI} */
		this.PSI = psi;

		/** @private {Object} */
		this.options = options;

		/** @private {Array} */
		this.tracks = [];

		/** @private {ADTSStream} */
		this.adtsStream = new streams_adts(psi);

		/** @private {AVCStream} */
		this.avcStream = new streams_avc(psi);

		/** @private {Array} */
		this.streams = [this.adtsStream, this.avcStream];

		this.avcStream.on('data', (data) => {
			let stubTime = options.config.stubTime;

			if (isNumber(stubTime)) {
				let end = (data.firstPTS + data.duration) / 90000;
				if (end < stubTime) {
					util_logger.warn(`drop avc gop, start/end/stubTime(${data.firstPTS}/${end}/${stubTime})`);
					return;
				}
			}

			this.tracks.push(data);
			this.emit('data', this.tracks);
			this.tracks = [];
			this.adtsStream.flush();
		});

		this.adtsStream.on('data', (data) => {
			let stubTime = options.config.stubTime;

			if (isNumber(stubTime)) {
				let end = (data.firstPTS + data.duration) / 90000;
				if (end < stubTime) {
					util_logger.warn(`drop adts, start/end/stubTime(${data.firstPTS}/${end}/${stubTime})`);
					return;
				}
			}

			this.tracks.push(data);
			this.emit('data', this.tracks);
			this.tracks = [];
		});
	}

	/**
	 * Push a complete pes
	 * @param data
	 */
	push(data) {
		const {options, adtsStream, avcStream} = this;
		let {stream_type} = data;

		if (options.complex) {
			switch (stream_type) {
				case stream_types.H264:
				case stream_types.HEVC:
					avcStream.push(data);
					break;
				case stream_types.ADTS:
					adtsStream.push(data);
					break;
				default:
					util_logger.warn(`ts elementary encounter unknown stream type ${stream_type}`);
			}
		} else {
			this.emit('data', data);
		}
	}

	flush() {
		for (let i = 0; i < this.streams.length; i++) {
			let stream = this.streams[i];

			stream.flush();
		}

		this.emit('data', this.tracks);
		this.emit('done');

		this.tracks = [];
	}

	reset() {
		this.tracks = [];

		for (let i = 0; i < this.streams.length; i++) {
			let stream = this.streams[i];

			stream.reset();
		}

		this.emit('reset');
	}
}

/* harmony default export */ var elementary = (elementary_ElementaryStream);

// CONCATENATED MODULE: ../node_modules/demuxer/src/m2t/structs/pes.js
/**
 * @file: pes.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */



/**
 * @extends DataViewReader
 */
class pes_Pes extends dv {
	constructor(buffer) {
		super();

		// The packet_start_code_prefix is a 24-bit code.
		this.start_code_prefix = (this.readUint16(buffer, 0) << 8) | buffer[2];

		// In Transport Streams,
		// the stream_id may be set to any valid value which correctly describes the elementary stream type.
		// the elementary stream type is specified in the PSI(Program Specific Information).
		this.stream_id = buffer[3];

		// A 16-bit field specifying the number of bytes in the PES packet.
		this.packet_length = this.readUint16(buffer, 4);

		this.data_alignment_indicator = buffer[6] & 0x04;

		this.copyright = buffer[6] & 0x02;

		// PTS (presentation time stamp)
		// DTS (decoding time stamp)
		this.PTS_DTS_flags = buffer[7] >> 6;

		// ESCR (Elementary Stream Clock Reference system):
		// A time stamp in the PES Stream from which decoders of PES streams may derive timing.
		this.ESCR_flag = buffer[7] & 0x20;

		this.ES_rate_flag = buffer[7] & 0x10;

		this.trick_mode_flag = buffer[7] & 0x08;

		this.additional_copy_info_flag = buffer[7] & 0x04;

		this.CRC_flag = buffer[7] & 0x02;

		this.extension_flag = buffer[7] & 0x01;

		this.header_data_length = buffer[8];

		this.PTS = 0;
		if ((this.PTS_DTS_flags & 0x02) == 0x02) {
			this.PTS = this._calcTimestamp(buffer, 9);
		}

		// if there is no dts, let DTS=PTS
		// See Annex D - D.0.2 Audio and Video Presentation Synchronization
		this.DTS = this.PTS;

		if ((this.PTS_DTS_flags & 0x01) == 0x01) {
			this.DTS = this._calcTimestamp(buffer, 14);
		}

		// if (this.ESCR_flag === 1) {
		// }
		//
		// if (this.ES_rate_flag === 1) {
		// }
		//
		//
		// if (this.trick_mode_flag === 1) {
		//
		// }
		//
		// if (this.ESCR_flag === 1) {
		// }

		this.data_byte = buffer.subarray(9 + this.header_data_length);

		// this.isStartPes = (buffer[0] << 16 | buffer[1] << 8 | buffer[2]) & 0xffffff === 0x000001;
	}

	/**
	 * @param {Uint8Array} buffer
	 * @param {Number} start
	 * @private
	 */
	_calcTimestamp(buffer, start) {
		// PTS / DTS is 33 bit
		return (
			// JS Bitwise operators treat their operands as a sequence of 32 bits,
			// We cannot use bitwise operator in JS beyond 32bits
			(buffer[start] & 0x0e) * 536870912 + // Math.pow(2, 29) === 536870912
			(buffer[start + 1] << 22) +
			((buffer[start + 2] >> 1) << 15) +
			(buffer[start + 3] << 7) +
			(buffer[start + 4] >> 1)
		);
	}

	valid() {
		let start_code_prefix = this.start_code_prefix;

		return start_code_prefix[0] === 0x00 && start_code_prefix[1] === 0x00 && start_code_prefix[2] === 0x01;
	}
}

/* harmony default export */ var pes = (pes_Pes);

// CONCATENATED MODULE: ../node_modules/demuxer/src/m2t/streams/pes.js
/**
 * @file: pes.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * Packetized Elementary Stream.
 */




class pes_PesStream extends stream {
	constructor(ctx, psi) {
		super();

		/**
		 * @private
		 */
		this.context = ctx;

		/**
		 * @type {PSI}
		 * @private
		 */
		this.PSI = psi;

		/**
		 * @type {?number}
		 * @private
		 */
		this.PID = null;

		/**
		 * @type {CacheBuffer}
		 * @private
		 */
		this.cache_buffer = new cache_buffer();
	}

	/**
	 * @param {Packet} packet
	 */
	push(packet) {
		const self = this;

		// PES PID
		if (packet.PID > 0x00ff && packet.PID < 0x1fff) {
			if (this.PSI.currentProgramPID == -1) {
				self._pushPacket(packet);
			} else if (this.PSI.currentProgramPID !== packet.PID) {
				if (packet.payload_unit_start_indicator === 1) {
					self._assembleOnePES();
				}

				self._pushPacket(packet);
			}
		}
	}

	flush() {
		const self = this;

		// 组装最后一个PES
		self._assembleOnePES();

		self.emit('done');
	}

	reset() {
		this._clearCached();

		this.emit('reset');
	}

	_clearCached() {
		this.PID = null;
		this.cache_buffer.clear();
	}

	_pushPacket(p) {
		let empty = this.cache_buffer.empty;

		// Make first packet in cache is start unit.
		if (empty && p.payload_unit_start_indicator === 0) {
			return;
		}

		if (empty) {
			this.PID = p.PID;
		}

		this.cache_buffer.append(p.payload);
	}

	_assembleOnePES() {
		const self = this;

		if (!this.cache_buffer.empty) {
			let bytes;

			try {
				bytes = this.cache_buffer.toNewBytes();
			} catch (e) {
				throw `pes alloc mem err ${this.cache_buffer.byteLength}`;
			}

			let pesData = new pes(bytes);
			let track = this.PSI.findTrack(this.PID);

			// console.log(`stream_id: ${pesData.stream_id}, PTS: ${pesData.PTS}, DTS: ${pesData.DTS}`);

			if (track) {
				// Assemble one pes packet, emit it to next stream.
				self.emit('data', {
					pid: track.id,
					stream_type: track.stream_type,
					pcr_pid: track.pcr_pid,
					pes: pesData
				});
			}

			self._clearCached();
		}
	}
}

/* harmony default export */ var streams_pes = (pes_PesStream);

// CONCATENATED MODULE: ../node_modules/demuxer/src/m2t/structs/patSection.js
/**
 * @file: patSection.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * Structure for pat.
 */



/**
 * @extends DataViewReader
 */
class patSection_PATSection extends dv {
	constructor(buffer) {
		super();

		// program_association_section 0x00
		this.table_id = buffer[0];

		this.section_syntax_indicator = buffer[1] >> 7;

		// this.zero = (buffer[1] >> 6) & 0x1;

		// this.reserved_0 = (buffer[1] >> 4) & 0x3;

		// the number of bytes of the section
		// starting immediately following the section_length field, and including the CRC.
		this.section_length = ((buffer[1] & 0x0f) << 8) | buffer[2];

		this.transport_stream_id = this.readUint16(buffer, 3);

		// this.reserved_1 = buffer[5] >> 6;

		this.version_number = (buffer[5] >> 1) & 0x1f;

		this.current_next_indicator = buffer[5] && 0x01;

		// The section_number of the first section in the Program Association Table shall be 0x00.
		// It shall be incremented by 1 with each additional section in the PAT.
		this.section_number = buffer[6];

		// The number of the last section (that is, the section with the highest section_number) of the complete PAT.
		this.last_section_number = buffer[7];

		this.network_PID = 0x00;
		var n = 0,
			program_num,
			reserved_3;
		var len = this.section_length - 4 - 5; // 4: crc32, 5: bytes followed by section_length

		this.pmtTable = [];
		/* loop by 4 bytes, during  */
		for (; n < len; n += 4) {
			program_num = this.readUint16(buffer, 8 + n);
			reserved_3 = buffer[10 + n] >> 5;

			if (program_num == 0x00) {
				this.network_PID = ((buffer[10 + n] & 0x1f) << 8) | buffer[11 + n];

				// 记录该TS流的网络PID
				// TS_network_Pid = this.network_PID;

				util_logger.log('packet->network_PID %0x /n/n', this.network_PID);
			} else {
				this.pmtTable.push({
					programNum: program_num,
					program_map_PID: ((buffer[10 + n] & 0x1f) << 8) | buffer[11 + n]
				});

				// TS_PAT_Program
				// PAT_program;
				// PAT_program.program_map_PID = (buffer[10 + n] & 0x1F) << 8 | buffer[11 + n];
				// PAT_program.program_number = program_num;
				// this.program.push_back(PAT_program);
				// TS_program.push_back(PAT_program);//向全局PAT节目数组中添加PAT节目信息
			}
		}

		var crcLength = this.section_length + 3;
		this.CRC_32 =
			((buffer[crcLength - 4] & 0x000000ff) << 24) |
			((buffer[crcLength - 3] & 0x000000ff) << 16) |
			((buffer[crcLength - 2] & 0x000000ff) << 8) |
			(buffer[crcLength - 1] & 0x000000ff);
	}

	valid() {
		let start_code_prefix = this.start_code_prefix;

		return start_code_prefix[0] === 0x00 && start_code_prefix[1] === 0x00 && start_code_prefix[2] === 0x01;
	}
}

/* harmony default export */ var patSection = (patSection_PATSection);

// CONCATENATED MODULE: ../node_modules/demuxer/src/m2t/structs/pmtSection.js
/**
 * @file: pmtSection.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * Structure for pat.
 */



/**
 * @extends DataViewReader
 */
class pmtSection_PMTSection extends dv {
	constructor(buffer) {
		super();

		// program_map_section  0x02
		this.table_id = buffer[0];

		this.section_syntax_indicator = buffer[1] >> 7;

		// this.zero = (buffer[1] >> 6) & 0x1;

		// this.reserved_0 = (buffer[1] >> 4) & 0x3;

		// the number of bytes of the section
		// starting immediately following the section_length field, and including the CRC.
		this.section_length = ((buffer[1] & 0x0f) << 8) | buffer[2];

		// It specifies the program to which the program_map_PID is applicable.
		this.program_number = this.readUint16(buffer, 3);

		// this.reserved_1 = buffer[5] >> 6;

		this.version_number = (buffer[5] >> 1) & 0x1f;

		this.current_next_indicator = buffer[5] && 0x01;

		// The section_number of the first section in the Program Association Table shall be 0x00.
		// It shall be incremented by 1 with each additional section in the PAT.
		this.section_number = buffer[6];

		// The number of the last section (that is, the section with the highest section_number) of the complete PAT.
		this.last_section_number = buffer[7];

		// contain the PCR fields valid for the program specified by program_number.
		this.PCR_PID = ((buffer[8] & 0x1f) << 8) | buffer[9];

		// this.reserved_2 = buffer[10] >> 4;

		// The number of bytes of the descriptors immediately following the program_info_length field.
		this.program_info_length = ((buffer[10] & 0x0f) << 8) | buffer[11];

		if (this.program_info_length < 0) {
			return;
		} else if (this.program_info_length > 2) {
			let i = 0;

			while (i < this.program_info_length) {
				// let descriptor_tag = buffer[12 + i];
				let descriptor_length = buffer[13 + i];

				// 	logger.log('descriptor_tag', descriptor_tag, descriptor_length);
				i += descriptor_length;
			}
		}

		var es_section_pos = 12 + this.program_info_length;
		var es_section_len = this.section_length - this.program_info_length - 9 - 4; // 9: bytes followed by section_length, 4: crc32
		var es_section_end = es_section_pos + es_section_len;

		if (es_section_pos >= es_section_end) {
			return util_logger.warn(`es_section_pos < es_section_end ${es_section_pos}, ${es_section_end}`);
		}

		this.pes_table = [];

		let j = 0;
		while (j < es_section_len) {
			let stream_type = buffer[es_section_pos + j];
			let elementary_PID = this.readUint16(buffer, es_section_pos + j + 1) & 0x1fff;
			let ES_info_length = this.readUint16(buffer, es_section_pos + j + 3) & 0x0fff;

			this.pes_table.push({
				streamType: stream_type,
				PID: elementary_PID
			});

			if (ES_info_length > 2) {
				let k = 0;
				let es_pos = es_section_pos + j + 5;

				while (k < ES_info_length) {
					// let descriptor_tag = buffer[es_pos + k];
					let descriptor_length = buffer[es_pos + k];

					// if (descriptor_tag === )
					k += descriptor_length;
				}
			}

			j += ES_info_length + 5;
		}

		var crcLength = this.section_length + 3;
		this.CRC_32 =
			((buffer[crcLength - 4] & 0x000000ff) << 24) |
			((buffer[crcLength - 3] & 0x000000ff) << 16) |
			((buffer[crcLength - 2] & 0x000000ff) << 8) |
			(buffer[crcLength - 1] & 0x000000ff);
	}

	parse() {
		// let data = this.uint8;
	}

	valid() {
		let start_code_prefix = this.start_code_prefix;

		return start_code_prefix[0] === 0x00 && start_code_prefix[1] === 0x00 && start_code_prefix[2] === 0x01;
	}
}

/* harmony default export */ var pmtSection = (pmtSection_PMTSection);

// CONCATENATED MODULE: ../node_modules/demuxer/src/m2t/structs/sdtSection.js
/**
 * @file: sdtSection.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * Structure for sdt.
 */



/**
 * @extends DataViewReader
 */
class sdtSection_SDTSection extends dv {
	constructor(buffer) {
		super();

		// program_map_section  0x02
		this.table_id = buffer[0];

		this.section_syntax_indicator = buffer[1] >> 7;

		// this.reserved_0 = (buffer[1] >> 4) & 0x3;

		// the number of bytes of the section
		// starting immediately following the section_length field, and including the CRC.
		this.section_length = ((buffer[1] & 0x0f) << 8) | buffer[2];

		// This is a 16-bit field which serves as a label for identification of the TS,
		// about which the SDT informs, from any other multiplex within the delivery system
		this.transport_stream_id = this.readUint16(buffer, 3);

		// this.reserved_1 = buffer[5] >> 6;

		this.version_number = (buffer[5] >> 1) & 0x1f;

		this.current_next_indicator = buffer[5] & 0x01;

		// The section_number of the first section in the sub_table shall be "0x00".
		// The section_number shall be incremented by 1 with each additional section
		// with the same table_id, transport_stream_id, and original_network_id.
		this.section_number = buffer[6];

		// This 8-bit field specifies the number of the last section
		// (that is, the section with the highest section_number) of the sub_table of which this section is part
		this.last_section_number = buffer[7];

		// This field gives the label identifying the network_id of the originating delivery system.
		this.original_network_id = this.readUint16(buffer, 8);

		// this.reserved_2 = buffer[10];

		// section_length - (following the section_length field length) - crc32Length
		let sv_len = this.section_length - 8 - 4; // 8: bytes followed by section_length, 4: crc32

		this.service_table = [];
		let i = 0;
		while (i < sv_len) {
			let j = 0,
				service = {};

			service.service_id = this.readUint16(buffer, 11);
			service.EIT_schedule_flag = buffer[13] & 0x02;
			service.EIT_present_following_flag = buffer[13] & 0x01;
			service.running_status = buffer[14] >> 5;
			service.free_CA_mode = (buffer[14] >> 4) & 0x01;
			service.descriptors_loop_length = ((buffer[14] & 0x0f) << 8) | buffer[15];

			while (j < service.descriptors_loop_length) {
				let start = 16 + j;
				let descriptor_tag = buffer[start];
				let descriptor_length = buffer[start + 1];

				switch (descriptor_tag) {
					case 0x48: // service_descriptor
						{
							let service_type = buffer[start + 2];
							let service_provider_name = [];
							let service_provider_name_length = buffer[start + 3];
							let k = 0,
								l = 0,
								nextPos = start + 4;

							for (k = 0; k < service_provider_name_length; k++) {
								service_provider_name.push(String.fromCharCode(buffer[nextPos]));
								nextPos += 1;
							}

							service.provider_name = service_provider_name.join('');

							let service_name = [];
							let service_name_length = buffer[nextPos];
							nextPos += 1;

							for (l = 0; l < service_name_length; l++) {
								service_name.push(String.fromCharCode(buffer[nextPos]));
								nextPos += 1;
							}

							service.name = service_name.join('');
						}
						break;
					default:
						util_logger.warn(`sdt section unhandled descriptor_tag ${descriptor_tag}`);
				}

				j += 2 + descriptor_length;
			}

			this.service_table.push(service);

			i += 5 + service.descriptors_loop_length;
		}
	}
}

/* harmony default export */ var sdtSection = (sdtSection_SDTSection);

// CONCATENATED MODULE: ../node_modules/demuxer/src/enum/m2t-pid.js
/**
 * @file: m2t-pid.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * @overview Program and program element descriptors.
 * @see ISO/IEC 13818-1: Table 2-3 – PID table
 * @see DVB SI: 5.1.3 Coding of PID and table_id fields
 */

/**
 * @readonly
 * @enum {number}
 * @export
 */
const PAT_PID = 0x0000;
const CAT_PID = 0x0001;
const TSDT_PID = 0x0002;
/* reserved 0x0003 to 0x000F */
const SDT_PID = 0x0011;

// CONCATENATED MODULE: ../node_modules/demuxer/src/m2t/psi.js
/**
 * @file: psi.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * Packetized Elementary Stream.
 */






// const MAX_PIDS_PER_PROGRAM = 64;

class psi_PSI {
	/**
	 * program PID
	 * @returns {number}
	 */
	get currentProgramPID() {
		let _pmtIds = [];

		for (let i = 0; i < this.pat_table.length; i++) {
			_pmtIds.push(this.pat_table[i].pid);
		}

		return _pmtIds.length > 0 ? _pmtIds[0] : -1;
	}

	// get pmtTable() {
	//     return this.pat_table;
	// }

	constructor(ctx) {
		/**
		 * @private
		 */
		this.context = ctx;

		/**
		 * Specify by SDT Packet
		 * @type {Array}
		 * @private
		 */
		this.metadata = {};

		/**
		 * Specify by PMT Packet
		 * @type {Array}
		 * @private
		 */
		this.pat_table = [];

		/**
		 * Specify by PES stream
		 * @type {Array}
		 * @private
		 */
		this.pes_streams = [];
	}

	/**
	 * 目前对于PSI的信息，持久化保留在内存中
	 * 对于同一个片子，HLS规范会规定只能有一个 PMT/PAT 表
	 * 所以一部片子的PSI信息应该是保持不变的，换片子后PSI信息的销毁通过 mux 重新实例化产生新的信息，不需要调用reset
	 * 有些 TS 文件在HLS切片器切割的时候，没有带上PAT/PMT等表，需要相邻 TS 给定的表信息
	 */
	reset() {
		this.metadata = {};
		this.pat_table.splice(0, this.pat_table.length);
		this.pes_streams.splice(0, this.pes_streams.length);
	}

	/**
	 * @param {Packet} packet
	 */
	parse(packet) {
		const self = this;

		// ISO13818-1: Table 2-3 – PID table
		if (PAT_PID === packet.PID) {
			/* PAT PID */
			this._parsePat(packet);
		} else if (CAT_PID === packet.PID) {
			/* CAT PID */
		} else if (TSDT_PID === packet.PID) {
			/* Transport Stream Description Table */
		} else if (0x0003 <= packet.PID && packet.PID <= 0x000f) {
			/* Reserved */
		} else if (SDT_PID === packet.PID) {
			/* Service Description Table */
			this._parseSdt(packet);
		} else if (packet.PID === self.currentProgramPID) {
			/* PMT PID */
			this._parsePmt(packet);
		}
		// else if (this.findTrack(packet.PID)) {
		// 	/* Reserved */
		// } else {
		// 	logger.warn(`psi unknown packet PID ${packet.PID}`);
		// }
	}

	// findPmtProgram(PID) {
	// 	let program = null;
	//
	// 	for (let i = 0; i < this.pat_table.length; i++) {
	// 		if (this.pat_table[i].pid === PID) {
	// 			program = this.pat_table[i].id;
	// 			break;
	// 		}
	// 	}
	//
	// 	return program;
	// }

	/**
	 * @param {number} PID
	 * @returns {?Object}
	 */
	findTrack(PID) {
		let program = null;
		let streams = this.pes_streams;

		for (let i = 0; i < streams.length; i++) {
			if (streams[i].id === PID) {
				program = streams[i];
				break;
			}
		}

		return program;
	}

	/**
	 * Parse PAT Packet
	 * @param {Packet} pack
	 * @return {PATSection}
	 * @private
	 */
	_parsePat(pack) {
		let data;

		if (pack.payload_unit_start_indicator) {
			// psi has pointer_field
			let pointer = pack.payload[0];

			data = pack.payload.subarray(pointer + 1);
		} else {
			data = pack.payload;
		}

		let pat = new patSection(data);

		// https://tools.ietf.org/html/rfc8216#section-3.2
		// Transport Stream Segments MUST contain a single MPEG-2 Program;
		for (var i = 0; i < pat.pmtTable.length; i++) {
			this._add_pid_to_pmt(pat.pmtTable[i].programNum, pat.pmtTable[i].program_map_PID);
		}

		return pat;
	}

	/**
	 * Associates Program Number and Program Map Table(PMT) PID
	 * @param {number} programId
	 * @param {number} pid
	 * @private
	 */
	_add_pid_to_pmt(programId, pid) {
		let table = this.pat_table;

		function get_pmt(id) {
			for (let i = 0, item; i < table.length; i++) {
				item = table[i];
				if (item.id === id) {
					return {
						idx: i,
						item
					};
				}
			}
			return null;
		}

		let p = get_pmt(programId);
		if (!p) {
			table.push({
				id: programId,
				pid: pid
			});
		}
	}

	/**
	 * Parse PMT Packet
	 * @param {Packet} pack
	 * @return {PMTSection}
	 * @private
	 */
	_parsePmt(pack) {
		let data;

		if (pack.payload_unit_start_indicator) {
			// psi has pointer_field
			let pointer = pack.payload[0];

			data = pack.payload.subarray(pointer + 1);
		} else {
			data = pack.payload;
		}

		let pmt = new pmtSection(data);

		for (var i = 0; i < pmt.pes_table.length; i++) {
			this._add_pes_stream(pmt.pes_table[i], pmt);
		}

		return pmt;
	}

	/**
	 * @param stream
	 * @param pmt
	 * @private
	 */
	_add_pes_stream(stream, pmt) {
		let streams = this.pes_streams;

		function get_program(id) {
			for (let i = 0, item; i < streams.length; i++) {
				item = streams[i];
				if (item.id === id) {
					return {
						idx: i,
						item
					};
				}
			}
			return null;
		}

		let p = get_program(stream.id);
		if (!p) {
			streams.push({
				id: stream.PID,
				stream_type: stream.streamType,
				pcr_pid: pmt.PCR_PID,
				duration: 0,
				sps: [],
				pps: [],
				pixelRatio: 1,
				timescale: 90000, // (in TS timescale = 90kHz)
				width: 0,
				height: 0
			});
		}
	}

	/**
	 * Parse SDT Packet
	 * @param {Packet} pack
	 * @returns {SDTSection}
	 * @private
	 */
	_parseSdt(pack) {
		let data;

		if (pack.payload_unit_start_indicator) {
			// psi has pointer_field
			let pointer = pack.payload[0];

			data = pack.payload.subarray(pointer + 1);
		} else {
			data = pack.payload;
		}

		let sdt = new sdtSection(data);

		if (sdt.service_table.length > 0) {
			this.metadata.service_name = sdt.service_table[0].name;
			this.metadata.service_provider = sdt.service_table[0].provider_name;
		}

		return sdt;
	}
}

/* harmony default export */ var m2t_psi = (psi_PSI);

// CONCATENATED MODULE: ../node_modules/demuxer/src/m2t/structs/packet.js
/**
 * @file: packet.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * packet structure.
 */


const SYNC_BYTE = 0x47; // The sync_byte is a fixed 8-bit field whose value is '0100 0111' (0x47).

/**
 * @extends DataViewReader
 */
class packet_Packet extends dv {
	/**
	 * @param {Uint8Array} buffer
	 */
	constructor(buffer) {
		super();

		this.sync_byte = buffer[0];

		this.transport_error_indicator = buffer[1] >> 7;

		// Indicating transport stream packets carry PES packets or PSI data
		// PES: 1 -> commence with the first byte of a PES packet,  0 -> no PES packet shall start in this packet.
		// PSI: 1 -> carries the first byte of a PSI section, 0 -> no pointer_field in the payload.
		this.payload_unit_start_indicator = (buffer[1] >> 6) & 1;

		this.transport_priority = (buffer[1] >>> 5) & 1;

		// The PID(Packet ID) is a 13-bit field, indicating the type of the data stored in the packet payload.
		// NOTE – The transport packets with PID values 0x0000, 0x0001, and 0x0010-0x1FFE are allowed to carry a PCR.
		// ISO/IEC 13818-1 : 2000 (E)
		// Value                  Description
		// 0x0000                 Program Association Table
		// 0x0001                 Conditional Access Table
		// 0x0002                 Transport Stream Description Table
		// 0x0003-0x000F          Reserved
		// 0x0010 ... 0x1FFE      May be assigned as network_PID, Program_map_PID, elementary_PID, or for other purposes
		// https://www.dvb.org/resources/public/standards/a38_dvb-si_specification.pdf
		// 0x0040                 Network_information_section-actual_network
		// 0x0041                 Network_information_section-other_network
		// 0x0042                 Service_description_section-actual_transport_stream
		// 0x0043                 TO 0x45 Reserved for future use
		// 0x0046                 Service_description_section-other_transport_stream
		// 0x0047                 TO 0x49 Reserved for future use
		// 0x004A                 Bouquet_association_section
		// 0x004B                 TO 0x4D Reserved for future use
		// 0x004E                 Event_information_section-actual_transport_stream,P/F
		// 0x004F                 Event_information_section-other_transport_stream,P/F
		// 0x0050                 TO 0x5F Event_information_section-actual_transport_stream,schedule
		// 0x0060                 TO 0x6F Event_information_section-other_transport_stream,schedule
		// 0x0070                 Time_data_section
		// 0x0071                 Running_status_section
		// 0x0072                 Stuffing_section
		// 0x0073                 Time_offset_section
		// 0x0074                 TO 0x007D Reserved for future use
		// 0x007E                 Discontinuity_information_section
		// 0x007F                 Selection_information_section
		// 0x0080                 TO 0x00FE User defined
		// 0x00FF                 Reserved
		// 0x1FFF                 Null packet
		this.PID = this.readUint16(buffer, 1) & 0x1fff;

		// transport_scrambling_control
		this.tsc = buffer[3] >> 6;

		// adaptation_field_control
		// Value  Description
		// 00     Reserved for future use by ISO/IEC
		// 01     No adaptation_field, payload only
		// 10     Adaptation_field only, no payload
		// 11     Adaptation_field followed by payload
		this.afc = (buffer[3] >> 4) & 3;

		// '1' indicates that the discontinuity state is true for the current Transport Stream packet.
		// continuity_counter
		this.continuity_counter = buffer[3] & 0xf;

		// self defines.
		this.has_payload = this.afc & 1;
		this.has_adaptation = this.afc & 2;
		this.is_discontinuity = this.has_adaptation && buffer[4] != 0 /* with length > 0 */ && buffer[5] & 0x80;
		/* and discontinuity indicated */

		if (this.has_payload) {
			if (this.has_adaptation) {
				let adaptation_field_length = buffer[4];
				this.payload = buffer.subarray(5 + adaptation_field_length);
			} else {
				this.payload = buffer.subarray(4);
			}
		}
	}

	valid() {
		let val = this.sync_byte === SYNC_BYTE && this.has_payload;
		return val;
	}
}

/* harmony default export */ var structs_packet = (packet_Packet);

// CONCATENATED MODULE: ../node_modules/demuxer/src/mux-error-code.js
/**
 * @file: mux-error-code.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * @readonly
 * @enum {Number}
 * @export
 */
let counter = 0;

/* harmony default export */ var mux_error_code = ({
	WORKER_EXCEPTION: counter++,
	WORKER_MSG_EXCEPTION: counter++,
	TS_SYNC_BYTE: counter++
});

// CONCATENATED MODULE: ../node_modules/demuxer/src/m2t/demux.js
/**
 * @file: demux.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/**
 * MPEG-2 transport stream demuxer.
 */










const CHUNK_BYTE_LENGTH = 188; // Transport Stream chunks shall be 188 bytes long.

class demux_Demux extends stream {
	constructor(ctx, options = {}) {
		super();

		/**
		 * @type {MuxInline}
		 * @private
		 */
		this.context = ctx;

		/**
		 * @type {Object}
		 * @private
		 */
		this.options = options;

		/**
		 * @type {CacheBuffer}
		 * @private
		 */
		this.cache_buffer = new cache_buffer();

		/**
		 * @type {PSI}
		 * @private
		 */
		this.psi = new m2t_psi(ctx);

		/**
		 * @type {PesStream}
		 * @private
		 */
		this.pesStream = new streams_pes(ctx, this.psi);

		/**
		 * @type {ElementaryStream}
		 * @private
		 */
		this.elementaryStream = new elementary(ctx, this.psi, options);

		/**
		 * @type {M2TSComplexStream}
		 * @private
		 */
		this.complexStream = new complex(ctx, this.psi);

		// concat stream.
		this.pipe(this.pesStream);
		this.pesStream.pipe(this.elementaryStream);
		this.elementaryStream.pipe(this.complexStream);
	}

	/**
	 * This is end pipeline stream
	 */
	get endStream() {
		let stream = this.elementaryStream;

		if (this.options.complex) {
			stream = this.complexStream;
		}

		return stream;
	}

	/**
	 * TS push support streaming incomplete data push.
	 * @param {Uint8Array} buffer
	 * @param {Object} conf
	 * @param {boolean} conf.done - If you need the done event, this boolean needs to be set
	 */
	push(buffer, conf = {}) {
		const {done} = conf;
		let cacheByteLength = this.cache_buffer.byteLength;
		let byteOffset = null;

		this.options.config = conf;

		util_logger.log(
			`hls demux received ${buffer.byteLength} bytes, cache ${cacheByteLength} bytes. ${done ? 'chunk done' : ''}`
		);

		this.cache_buffer.append(buffer);

		while (this.cache_buffer.byteLength >= CHUNK_BYTE_LENGTH) {
			let chunk = this.cache_buffer.cut(CHUNK_BYTE_LENGTH);

			// The pushed buffer may be so small that can't cut a ts chunk.
			if (chunk) {
				let packet = new structs_packet(chunk);

				if (packet.valid()) {
					this.psi.parse(packet);

					this.emit('data', packet);
				} else {
					let errMsg = `Encounter invalid ts packet, packet_length(${chunk.length}), cache_length(${this.cache_buffer.byteLength}), has_payload(${packet.has_payload}), data(${chunk})`;

					util_logger.error(errMsg);

					this.reset();

					this.context.emit('error', mux_error_code.TS_SYNC_BYTE, errMsg, {
						startByte: byteOffset,
						endByte: byteOffset + chunk.byteLength
					});
					break;
				}

				byteOffset += chunk.byteLength;
			}
		}

		if (this.cache_buffer.empty && done) {
			// logger.log('mux packet done!');
			this.emit('done');
		}
	}

	reset() {
		this.cache_buffer.clear();

		this.emit('reset');
	}
}

/* harmony default export */ var demux = (demux_Demux);

// CONCATENATED MODULE: ../node_modules/demuxer/src/mp4/mp4-inspector.js
/**
 * @file: mp4-inspector.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */

/* eslint-disable */
let /**
	 * Returns the string representation of an ASCII encoded four byte buffer.
	 * @param buffer {Uint8Array} a four-byte buffer to translate
	 * @return {string} the corresponding string
	 */
	parseType = function(buffer) {
		let result = '';
		result += String.fromCharCode(buffer[0]);
		result += String.fromCharCode(buffer[1]);
		result += String.fromCharCode(buffer[2]);
		result += String.fromCharCode(buffer[3]);
		return result;
	},
	parseMp4Date = function(seconds) {
		return new Date(seconds * 1000 - 2082844800000);
	},
	parseSampleFlags = function(flags) {
		return {
			isLeading: (flags[0] & 0x0c) >>> 2,
			dependsOn: flags[0] & 0x03,
			isDependedOn: (flags[1] & 0xc0) >>> 6,
			hasRedundancy: (flags[1] & 0x30) >>> 4,
			paddingValue: (flags[1] & 0x0e) >>> 1,
			isNonSyncSample: flags[1] & 0x01,
			degradationPriority: (flags[2] << 8) | flags[3]
		};
	},
	nalParse = function(avcStream) {
		let avcView = new DataView(avcStream.buffer, avcStream.byteOffset, avcStream.byteLength),
			result = [],
			i,
			length;
		for (i = 0; i < avcStream.length; i += length) {
			length = avcView.getUint32(i);
			i += 4;
			switch (avcStream[i] & 0x1f) {
				case 0x01:
					result.push('NDR');
					break;
				case 0x05:
					result.push('IDR');
					break;
				case 0x06:
					result.push('SEI');
					break;
				case 0x07:
					result.push('SPS');
					break;
				case 0x08:
					result.push('PPS');
					break;
				case 0x09:
					result.push('AUD');
					break;
				default:
					result.push(avcStream[i] & 0x1f);
					break;
			}
		}
		return result;
	},
	// registry of handlers for individual mp4 box types
	parse = {
		// codingname, not a first-class box type. stsd entries share the
		// same format as real boxes so the parsing infrastructure can be
		// shared
		avc1: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength);
			return {
				dataReferenceIndex: view.getUint16(6),
				width: view.getUint16(24),
				height: view.getUint16(26),
				horizresolution: view.getUint16(28) + view.getUint16(30) / 16,
				vertresolution: view.getUint16(32) + view.getUint16(34) / 16,
				frameCount: view.getUint16(40),
				depth: view.getUint16(74),
				config: mp4toJSON(data.subarray(78, data.byteLength))
			};
		},
		avcC: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength),
				result = {
					configurationVersion: data[0],
					avcProfileIndication: data[1],
					profileCompatibility: data[2],
					avcLevelIndication: data[3],
					lengthSizeMinusOne: data[4] & 0x03,
					sps: [],
					pps: []
				},
				numOfSequenceParameterSets = data[5] & 0x1f,
				numOfPictureParameterSets,
				nalSize,
				offset,
				i;

			// iterate past any SPSs
			offset = 6;
			for (i = 0; i < numOfSequenceParameterSets; i++) {
				nalSize = view.getUint16(offset);
				offset += 2;
				result.sps.push(new Uint8Array(data.subarray(offset, offset + nalSize)));
				offset += nalSize;
			}
			// iterate past any PPSs
			numOfPictureParameterSets = data[offset];
			offset++;
			for (i = 0; i < numOfPictureParameterSets; i++) {
				nalSize = view.getUint16(offset);
				offset += 2;
				result.pps.push(new Uint8Array(data.subarray(offset, offset + nalSize)));
				offset += nalSize;
			}
			return result;
		},
		btrt: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength);
			return {
				bufferSizeDB: view.getUint32(0),
				maxBitrate: view.getUint32(4),
				avgBitrate: view.getUint32(8)
			};
		},
		esds: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength);
			return {
				version: data[0],
				flags: new Uint8Array(data.subarray(1, 4)),
				esId: (data[6] << 8) | data[7],
				streamPriority: data[8] & 0x1f,
				decoderConfig: {
					objectProfileIndication: data[11],
					streamType: (data[12] >>> 2) & 0x3f,
					bufferSize: (data[13] << 16) | (data[14] << 8) | data[15],
					maxBitrate: (data[16] << 24) | (data[17] << 16) | (data[18] << 8) | data[19],
					avgBitrate: (data[20] << 24) | (data[21] << 16) | (data[22] << 8) | data[23],
					decoderConfigDescriptor: {
						tag: data[24],
						length: data[25],
						// audioObjectType: (data[26] >>> 3) & 0x1f,
						// samplingFrequencyIndex: ((data[26] & 0x07) << 1) |
						//   ((data[27] >>> 7) & 0x01),
						// channelConfiguration: (data[27] >>> 3) & 0x0f,
						// FIXME
						audioObjectType: (data[35] >>> 3) & 0x1f,
						samplingFrequencyIndex: ((data[35] & 0x07) << (8 + (data[36] & 0x80))) >> 7,
						channelConfiguration: (data[36] & 0x78) >> 3
					}
				}
			};
		},
		ftyp: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength),
				result = {
					majorBrand: parseType(data.subarray(0, 4)),
					minorVersion: view.getUint32(4),
					compatibleBrands: []
				},
				i = 8;
			while (i < data.byteLength) {
				result.compatibleBrands.push(parseType(data.subarray(i, i + 4)));
				i += 4;
			}
			return result;
		},
		dinf: function(data) {
			return {
				boxes: mp4toJSON(data)
			};
		},
		dref: function(data) {
			return {
				version: data[0],
				flags: new Uint8Array(data.subarray(1, 4)),
				dataReferences: mp4toJSON(data.subarray(8))
			};
		},
		hdlr: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength),
				result = {
					version: view.getUint8(0),
					flags: new Uint8Array(data.subarray(1, 4)),
					handlerType: parseType(data.subarray(8, 12)),
					name: ''
				},
				i = 8;

			// parse out the name field
			for (i = 24; i < data.byteLength; i++) {
				if (data[i] === 0x00) {
					// the name field is null-terminated
					i++;
					break;
				}
				result.name += String.fromCharCode(data[i]);
			}
			// decode UTF-8 to javascript's internal representation
			// see http://ecmanaut.blogspot.com/2006/07/encoding-decoding-utf8-in-javascript.html
			result.name = decodeURIComponent(decodeURIComponent(result.name));

			return result;
		},
		// mdat: function(data) {
		// 	return {
		// 		byteLength: data.byteLength,
		// 		nals: nalParse(data),
		// 		realData: data
		// 	};
		// },
		mdhd: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength),
				i = 4,
				language,
				result = {
					version: view.getUint8(0),
					flags: new Uint8Array(data.subarray(1, 4)),
					language: ''
				};
			if (result.version === 1) {
				i += 4;
				result.creationTime = parseMp4Date(view.getUint32(i)); // truncating top 4 bytes
				i += 8;
				result.modificationTime = parseMp4Date(view.getUint32(i)); // truncating top 4 bytes
				i += 4;
				result.timescale = view.getUint32(i);
				i += 8;
				result.duration = view.getUint32(i); // truncating top 4 bytes
			} else {
				result.creationTime = parseMp4Date(view.getUint32(i));
				i += 4;
				result.modificationTime = parseMp4Date(view.getUint32(i));
				i += 4;
				result.timescale = view.getUint32(i);
				i += 4;
				result.duration = view.getUint32(i);
			}
			i += 4;
			// language is stored as an ISO-639-2/T code in an array of three 5-bit fields
			// each field is the packed difference between its ASCII value and 0x60
			language = view.getUint16(i);
			result.language += String.fromCharCode((language >> 10) + 0x60);
			result.language += String.fromCharCode(((language & 0x03c0) >> 5) + 0x60);
			result.language += String.fromCharCode((language & 0x1f) + 0x60);

			return result;
		},
		mdia: function(data) {
			return {
				boxes: mp4toJSON(data)
			};
		},
		mfhd: function(data) {
			return {
				version: data[0],
				flags: new Uint8Array(data.subarray(1, 4)),
				sequenceNumber: (data[4] << 24) | (data[5] << 16) | (data[6] << 8) | data[7]
			};
		},
		minf: function(data) {
			return {
				boxes: mp4toJSON(data)
			};
		},
		// codingname, not a first-class box type. stsd entries share the
		// same format as real boxes so the parsing infrastructure can be
		// shared
		mp4a: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength),
				result = {
					// 6 bytes reserved
					dataReferenceIndex: view.getUint16(6),
					// 4 + 4 bytes reserved
					channelcount: view.getUint16(16),
					samplesize: view.getUint16(18),
					// 2 bytes pre_defined
					// 2 bytes reserved
					samplerate: view.getUint16(24) + view.getUint16(26) / 65536
				};

			// if there are more bytes to process, assume this is an ISO/IEC
			// 14496-14 MP4AudioSampleEntry and parse the ESDBox
			if (data.byteLength > 28) {
				result.streamDescriptor = mp4toJSON(data.subarray(28))[0];
			}
			return result;
		},
		moof: function(data) {
			return {
				boxes: mp4toJSON(data)
			};
		},
		moov: function(data) {
			return {
				boxes: mp4toJSON(data)
			};
		},
		mvex: function(data) {
			return {
				boxes: mp4toJSON(data)
			};
		},
		mvhd: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength),
				i = 4,
				result = {
					version: view.getUint8(0),
					flags: new Uint8Array(data.subarray(1, 4))
				};

			if (result.version === 1) {
				i += 4;
				result.creationTime = parseMp4Date(view.getUint32(i)); // truncating top 4 bytes
				i += 8;
				result.modificationTime = parseMp4Date(view.getUint32(i)); // truncating top 4 bytes
				i += 4;
				result.timescale = view.getUint32(i);
				i += 8;
				result.duration = view.getUint32(i); // truncating top 4 bytes
			} else {
				result.creationTime = parseMp4Date(view.getUint32(i));
				i += 4;
				result.modificationTime = parseMp4Date(view.getUint32(i));
				i += 4;
				result.timescale = view.getUint32(i);
				i += 4;
				result.duration = view.getUint32(i);
			}
			i += 4;

			// convert fixed-point, base 16 back to a number
			result.rate = view.getUint16(i) + view.getUint16(i + 2) / 16;
			i += 4;
			result.volume = view.getUint8(i) + view.getUint8(i + 1) / 8;
			i += 2;
			i += 2;
			i += 2 * 4;
			result.matrix = new Uint32Array(data.subarray(i, i + 9 * 4));
			i += 9 * 4;
			i += 6 * 4;
			result.nextTrackId = view.getUint32(i);
			return result;
		},
		pdin: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength);
			return {
				version: view.getUint8(0),
				flags: new Uint8Array(data.subarray(1, 4)),
				rate: view.getUint32(4),
				initialDelay: view.getUint32(8)
			};
		},
		sdtp: function(data) {
			let result = {
					version: data[0],
					flags: new Uint8Array(data.subarray(1, 4)),
					samples: []
				},
				i;

			for (i = 4; i < data.byteLength; i++) {
				result.samples.push({
					dependsOn: (data[i] & 0x30) >> 4,
					isDependedOn: (data[i] & 0x0c) >> 2,
					hasRedundancy: data[i] & 0x03
				});
			}
			return result;
		},
		sidx: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength),
				result = {
					version: data[0],
					flags: new Uint8Array(data.subarray(1, 4)),
					references: [],
					referenceId: view.getUint32(4),
					timescale: view.getUint32(8),
					earliestPresentationTime: view.getUint32(12),
					firstOffset: view.getUint32(16)
				},
				referenceCount = view.getUint16(22),
				i;

			for (i = 24; referenceCount; i += 12, referenceCount--) {
				result.references.push({
					referenceType: (data[i] & 0x80) >>> 7,
					referencedSize: view.getUint32(i) & 0x7fffffff,
					subsegmentDuration: view.getUint32(i + 4),
					startsWithSap: !!(data[i + 8] & 0x80),
					sapType: (data[i + 8] & 0x70) >>> 4,
					sapDeltaTime: view.getUint32(i + 8) & 0x0fffffff
				});
			}

			return result;
		},
		stbl: function(data) {
			return {
				boxes: mp4toJSON(data)
			};
		},
		stco: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength);
			let entryCount = view.getUint32(4);
			let result = {
				version: data[0],
				flags: new Uint8Array(data.subarray(1, 4)),
				entryCount: entryCount,
				chunkOffsets: []
			};
			for (let i = 8; entryCount; i += 4, entryCount--) {
				result.chunkOffsets.push(view.getUint32(i));
			}
			return result;
		},
		stsc: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength),
				entryCount = view.getUint32(4),
				result = {
					version: data[0],
					flags: new Uint8Array(data.subarray(1, 4)),
					sampleToChunks: []
				},
				i;
			for (i = 8; entryCount; i += 12, entryCount--) {
				result.sampleToChunks.push({
					firstChunk: view.getUint32(i),
					samplesPerChunk: view.getUint32(i + 4),
					sampleDescriptionIndex: view.getUint32(i + 8)
				});
			}
			return result;
		},
		stsd: function(data) {
			return {
				version: data[0],
				flags: new Uint8Array(data.subarray(1, 4)),
				boxes: mp4toJSON(data.subarray(8))
			};
		},
		stsz: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength),
				result = {
					version: data[0],
					flags: new Uint8Array(data.subarray(1, 4)),
					sampleSize: view.getUint32(4),
					entries: []
				},
				i;
			for (i = 12; i < data.byteLength; i += 4) {
				result.entries.push(view.getUint32(i));
			}
			return result;
		},
		stts: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength),
				result = {
					version: data[0],
					flags: new Uint8Array(data.subarray(1, 4)),
					timeToSamples: []
				},
				entryCount = view.getUint32(4),
				i;

			for (i = 8; entryCount; i += 8, entryCount--) {
				result.timeToSamples.push({
					sampleCount: view.getUint32(i),
					sampleDelta: view.getUint32(i + 4)
				});
			}
			return result;
		},
		styp: function(data) {
			return parse.ftyp(data);
		},
		tfdt: function(data) {
			return {
				version: data[0],
				flags: new Uint8Array(data.subarray(1, 4)),
				baseMediaDecodeTime: (data[4] << 24) | (data[5] << 16) | (data[6] << 8) | data[7]
			};
		},
		tfhd: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength),
				result = {
					version: data[0],
					flags: new Uint8Array(data.subarray(1, 4)),
					trackId: view.getUint32(4)
				},
				baseDataOffsetPresent = result.flags[2] & 0x01,
				sampleDescriptionIndexPresent = result.flags[2] & 0x02,
				defaultSampleDurationPresent = result.flags[2] & 0x08,
				defaultSampleSizePresent = result.flags[2] & 0x10,
				defaultSampleFlagsPresent = result.flags[2] & 0x20,
				i;

			i = 8;
			if (baseDataOffsetPresent) {
				i += 4; // truncate top 4 bytes
				result.baseDataOffset = view.getUint32(12);
				i += 4;
			}
			if (sampleDescriptionIndexPresent) {
				result.sampleDescriptionIndex = view.getUint32(i);
				i += 4;
			}
			if (defaultSampleDurationPresent) {
				result.defaultSampleDuration = view.getUint32(i);
				i += 4;
			}
			if (defaultSampleSizePresent) {
				result.defaultSampleSize = view.getUint32(i);
				i += 4;
			}
			if (defaultSampleFlagsPresent) {
				result.defaultSampleFlags = view.getUint32(i);
			}
			return result;
		},
		tkhd: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength),
				i = 4,
				result = {
					version: view.getUint8(0),
					flags: new Uint8Array(data.subarray(1, 4))
				};
			if (result.version === 1) {
				i += 4;
				result.creationTime = parseMp4Date(view.getUint32(i)); // truncating top 4 bytes
				i += 8;
				result.modificationTime = parseMp4Date(view.getUint32(i)); // truncating top 4 bytes
				i += 4;
				result.trackId = view.getUint32(i);
				i += 4;
				i += 8;
				result.duration = view.getUint32(i); // truncating top 4 bytes
			} else {
				result.creationTime = parseMp4Date(view.getUint32(i));
				i += 4;
				result.modificationTime = parseMp4Date(view.getUint32(i));
				i += 4;
				result.trackId = view.getUint32(i);
				i += 4;
				i += 4;
				result.duration = view.getUint32(i);
			}
			i += 4;
			i += 2 * 4;
			result.layer = view.getUint16(i);
			i += 2;
			result.alternateGroup = view.getUint16(i);
			i += 2;
			// convert fixed-point, base 16 back to a number
			result.volume = view.getUint8(i) + view.getUint8(i + 1) / 8;
			i += 2;
			i += 2;
			result.matrix = new Uint32Array(data.subarray(i, i + 9 * 4));
			i += 9 * 4;
			result.width = view.getUint16(i) + view.getUint16(i + 2) / 16;
			i += 4;
			result.height = view.getUint16(i) + view.getUint16(i + 2) / 16;
			return result;
		},
		traf: function(data) {
			return {
				boxes: mp4toJSON(data)
			};
		},
		trak: function(data) {
			return {
				boxes: mp4toJSON(data)
			};
		},
		trex: function(data) {
			let view = new DataView(data.buffer, data.byteOffset, data.byteLength);
			return {
				version: data[0],
				flags: new Uint8Array(data.subarray(1, 4)),
				trackId: view.getUint32(4),
				defaultSampleDescriptionIndex: view.getUint32(8),
				defaultSampleDuration: view.getUint32(12),
				defaultSampleSize: view.getUint32(16),
				sampleDependsOn: data[20] & 0x03,
				sampleIsDependedOn: (data[21] & 0xc0) >> 6,
				sampleHasRedundancy: (data[21] & 0x30) >> 4,
				samplePaddingValue: (data[21] & 0x0e) >> 1,
				sampleIsDifferenceSample: !!(data[21] & 0x01),
				sampleDegradationPriority: view.getUint16(22)
			};
		},
		trun: function(data) {
			let result = {
					version: data[0],
					flags: new Uint8Array(data.subarray(1, 4)),
					samples: []
				},
				view = new DataView(data.buffer, data.byteOffset, data.byteLength),
				dataOffsetPresent = result.flags[2] & 0x01,
				firstSampleFlagsPresent = result.flags[2] & 0x04,
				sampleDurationPresent = result.flags[1] & 0x01,
				sampleSizePresent = result.flags[1] & 0x02,
				sampleFlagsPresent = result.flags[1] & 0x04,
				sampleCompositionTimeOffsetPresent = result.flags[1] & 0x08,
				sampleCount = view.getUint32(4),
				offset = 8,
				sample;

			if (dataOffsetPresent) {
				result.dataOffset = view.getUint32(offset);
				offset += 4;
			}
			if (firstSampleFlagsPresent && sampleCount) {
				sample = {
					flags: parseSampleFlags(data.subarray(offset, offset + 4))
				};
				offset += 4;
				if (sampleDurationPresent) {
					sample.duration = view.getUint32(offset);
					offset += 4;
				}
				if (sampleSizePresent) {
					sample.size = view.getUint32(offset);
					offset += 4;
				}
				if (sampleCompositionTimeOffsetPresent) {
					sample.compositionTimeOffset = view.getUint32(offset);
					offset += 4;
				}
				result.samples.push(sample);
				sampleCount--;
			}
			while (sampleCount--) {
				sample = {};
				if (sampleDurationPresent) {
					sample.duration = view.getUint32(offset);
					offset += 4;
				}
				if (sampleSizePresent) {
					sample.size = view.getUint32(offset);
					offset += 4;
				}
				if (sampleFlagsPresent) {
					sample.flags = parseSampleFlags(data.subarray(offset, offset + 4));
					offset += 4;
				}
				if (sampleCompositionTimeOffsetPresent) {
					sample.compositionTimeOffset = view.getUint32(offset);
					offset += 4;
				}
				result.samples.push(sample);
			}
			return result;
		},
		'url ': function(data) {
			return {
				version: data[0],
				flags: new Uint8Array(data.subarray(1, 4))
			};
		},
		vmhd: function(data) {
			//let view = new DataView(data.buffer, data.byteOffset, data.byteLength);
			return {
				version: data[0],
				flags: new Uint8Array(data.subarray(1, 4))
				//graphicsmode: view.getUint16(4),
				//opcolor: new Uint16Array([view.getUint16(6),
				//                          view.getUint16(8),
				//                          view.getUint16(10)])
			};
		}
	};

/**
 * Return a javascript array of box objects parsed from an ISO base
 * media file.
 * @param data {Uint8Array} the binary data of the media to be inspected
 * @return {array} a javascript array of potentially nested box objects
 */
let mp4toJSON = function(data) {
	let i = 0,
		result = [],
		view = new DataView(data.buffer, data.byteOffset, data.byteLength),
		size,
		type,
		end,
		box;

	while (i < data.byteLength) {
		// parse box data
		(size = view.getUint32(i)), (type = parseType(data.subarray(i + 4, i + 8)));
		end = size > 1 ? i + size : data.byteLength;

		// parse type-specific data
		box = (
			parse[type] ||
			function(data) {
				return {
					data: data
				};
			}
		)(data.subarray(i + 8, end));
		box.size = size;
		box.type = type;

		// store this box and move to the next
		result.push(box);
		i = end;
	}
	return result;
};

let MP4Inspect = {
	mp4toJSON: mp4toJSON
};

/* harmony default export */ var mp4_inspector = (MP4Inspect);

// CONCATENATED MODULE: ../node_modules/demuxer/src/mp4/demux.js
/**
 * @file: demux.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */





/**
 * mp4.
 */
class mp4_demux_Demux extends stream {
	constructor() {
		super();
	}

	/**
	 * This is end pipeline stream
	 */
	get endStream() {
		return this;
	}

	/**
	 * @param {Uint8Array} buffer
	 */
	push(buffer) {
		util_logger.log(`mp4 demux received ${buffer.byteLength} bytes`);

		this.emit('data', mp4_inspector.mp4toJSON(buffer));
	}
}

/* harmony default export */ var mp4_demux = (mp4_demux_Demux);

// CONCATENATED MODULE: ../node_modules/demuxer/src/demuxer.js
/**
 * @file: demuxer.js, created at Monday, 23rd December 2019 3:47:23 pm
 * @copyright Copyright (c) 2020
 * @author gem <gems.xu@gmail.com>
 */









const muxers = {
	m2ts: demux,
	mp4: mp4_demux
};

class demuxer_Demuxer extends stream {
	/**
	 * Mux Constructor
	 * @param {String} from - the source to demux
	 * @param {Object} [options] - mux configure
	 */
	constructor(from, options = {}) {
		super();

		if (options.debug) {
			util_logger.enable = true;
		}
		/**
		 * @type {Demux}
		 * @private
		 */
		this._demuxer = new muxers[from](this, options);

		/**
		 * @type {EventManager}
		 * @private
		 */
		this._eventManager = new event_manager_EventManager();

		this._eventManager
			.on(this._demuxer.endStream, 'data', (data) => {
				this.emit(events.DEMUX_DATA, data);
			})
			.on(this._demuxer.endStream, 'done', (data) => {
				this.emit(events.DONE, data);
			});
	}

	/**
	 * Pipe the arrayBuffer to the demuxer.
	 * @param {(ArrayBuffer|Uint8Array)} buf
	 * @param {Object} conf
	 */
	push(buf, conf = {}) {
		if (!isArrayBuffer(buf) && !isUint8Array(buf)) {
			return null;
		}

		if (isArrayBuffer(buf)) {
			buf = new Uint8Array(buf);
		}

		this._demuxer.push(buf, conf);
	}

	reset() {
		this._demuxer.reset();
	}

	destroy() {
		this._demuxer.unpipe();
		this._demuxer.endStream.unpipe();

		this._eventManager.removeAll();
	}
}

demuxer_Demuxer.Events = events;

/* harmony default export */ var demuxer = __webpack_exports__["default"] = (demuxer_Demuxer);


/***/ }),
/* 130 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/classCallCheck.js
var classCallCheck = __webpack_require__(3);
var classCallCheck_default = /*#__PURE__*/__webpack_require__.n(classCallCheck);

// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/createClass.js
var createClass = __webpack_require__(4);
var createClass_default = /*#__PURE__*/__webpack_require__.n(createClass);

// EXTERNAL MODULE: ../src/config/Config.js
var Config = __webpack_require__(9);

// CONCATENATED MODULE: ../src/decode/FFmpegDecode.js



/**
 * @copyright: Copyright (C) 2019
 * @desc: wasm methods to decode
 * @author: liuliguo 
 * @file: FFmpegDecode.js
 */
var FFmpegDecode_FFmpegDecode = /*#__PURE__*/function () {
  function FFmpegDecode(decode) {
    classCallCheck_default()(this, FFmpegDecode);

    this.decode = decode; // In case multiple frames are decoded (flush)

    this.result = [];
  }

  createClass_default()(FFmpegDecode, [{
    key: "openDecode",
    value: function openDecode() {
      var that = this;
      var videoCallback = Module.addFunction(function (addr_y, addr_u, addr_v, stride_y, stride_u, stride_v, width, height, pts) {
        var out_y = HEAPU8.subarray(addr_y, addr_y + stride_y * height);
        var out_u = HEAPU8.subarray(addr_u, addr_u + stride_u * height / 2);
        var out_v = HEAPU8.subarray(addr_v, addr_v + stride_v * height / 2);
        var obj = {
          stride_y: stride_y,
          stride_u: stride_u,
          stride_v: stride_v,
          width: width,
          height: height,
          buf_y: new Uint8Array(out_y),
          buf_u: new Uint8Array(out_u),
          buf_v: new Uint8Array(out_v),
          pts: pts
        };
        that.result.push(obj);
      });

      Module._openDecoder(videoCallback, 1);
    }
  }, {
    key: "decodeData",
    value: function decodeData(pes, pts) {
      var fileSize = pes.length;

      var cacheBuffer = Module._malloc(fileSize);

      Module.HEAPU8.set(pes, cacheBuffer);

      Module._decodeData(cacheBuffer, fileSize, pts);

      Module._free(cacheBuffer);
    }
  }, {
    key: "flush",
    value: function flush() {
      Module._flushDecoder();

      while (this.checkData()) {
        this.decode.getDecodeYUV();
      }
    }
  }, {
    key: "closeDecode",
    value: function closeDecode() {
      Module._closeDecoder();
    }
  }, {
    key: "getYUV",
    value: function getYUV() {
      var res = null;

      if (this.result.length > 0) {
        res = this.result.shift();
      }

      return res;
    }
  }, {
    key: "checkData",
    value: function checkData() {
      var length = this.result.length;
      return length > 0;
    }
  }]);

  return FFmpegDecode;
}();


// CONCATENATED MODULE: ../src/decode/PCWDecode.js



/**
 * @copyright: Copyright (C) 2019
 * @desc: decode methods in wasm
 * @author: liuliguo 
 * @file: PCWDecode.js
 */


var PCWDecode_PCWDecode = /*#__PURE__*/function () {
  function PCWDecode(decode) {
    classCallCheck_default()(this, PCWDecode);

    this.decode = decode;
  }

  createClass_default()(PCWDecode, [{
    key: "openDecode",
    value: function openDecode() {
      return _web_decoder_open();
    }
  }, {
    key: "closeDecode",
    value: function closeDecode(p) {
      _web_decoder_close(p);
    }
  }, {
    key: "decodeData",
    value: function decodeData(pes, pts, p) {
      var fileSize = pes.length || 0;
      Module.ccall('web_decoder_decode_frame', 'number', ['number', 'array', 'number', 'number'], [p, pes, fileSize, pts]);
    }
  }, {
    key: "flush",
    value: function flush(p) {
      var decode = this.decode;

      if (_web_decoder_decode_frame) {
        while (true) {
          var ret = 0;
          ret = _web_decoder_decode_frame(p, null, 0, 0);

          if (ret < 0 || !_web_got_frame(p)) {
            break;
          } else {
            decode.getDecodeYUV(p);
          }
        }
      }
    }
  }, {
    key: "getYUV",
    value: function getYUV(p) {
      var stride_y = _web_get_stride_y(p);

      var stride_u = _web_get_stride_u(p);

      var stride_v = _web_get_stride_v(p);

      var width = _web_get_width(p);

      var height = _web_get_height(p);

      var addr_y = _web_get_frame_y(p);

      var addr_u = _web_get_frame_u(p);

      var addr_v = _web_get_frame_v(p);

      var pts = parseInt(_web_got_frame_pts(p) * Config["a" /* AV_TIME_BASE_Q */] * 1000);
      var out_y = HEAPU8.subarray(addr_y, addr_y + stride_y * height);
      var out_u = HEAPU8.subarray(addr_u, addr_u + stride_u * height / 2);
      var out_v = HEAPU8.subarray(addr_v, addr_v + stride_v * height / 2);
      return {
        stride_y: stride_y,
        stride_u: stride_u,
        stride_v: stride_v,
        width: width,
        height: height,
        buf_y: new Uint8Array(out_y),
        buf_u: new Uint8Array(out_u),
        buf_v: new Uint8Array(out_v),
        pts: pts
      };
    }
  }, {
    key: "checkData",
    value: function checkData(p) {
      return _web_got_frame(p);
    }
  }]);

  return PCWDecode;
}();


// CONCATENATED MODULE: ../src/decode/Decode.js



/**
 * @copyright: Copyright (C) 2019
 * @desc: decode h265 data
 * @author: liuliguo 
 * @file: Decode.js
 */




var Decode_Decode = /*#__PURE__*/function () {
  function Decode() {
    classCallCheck_default()(this, Decode);

    this.p = null;
    this.ptsList = [];
    this.ptsOffset = 0;
    this.fps = 0;
    this.lastDuration = 0;
    this.previousPTS = 0;
    this.status = false;
    this.yuvArray = [];
    this.decodeTool = null;
  }

  createClass_default()(Decode, [{
    key: "loadWASM",
    value: function loadWASM(event) {
      var libPath = event.data.libPath;
      self.Module = {
        locateFile: function locateFile(wasm) {
          return libPath + wasm;
        }
      }; // self.importScripts(libPath + 'TAppDecoderStatic.js')

      self.importScripts(libPath + 'libffmpeg.js');

      self.Module.onRuntimeInitialized = function () {
        console.log('wasm loaded');

        if (!Module._web_decoder_open) {
          self.decode.decodeTool = new FFmpegDecode_FFmpegDecode(self.decode, this.event);
        } else {
          self.decode.decodeTool = new PCWDecode_PCWDecode(self.decode, this.event);
        }

        self.decode.openDecode();
        self.decode.onWasmLoaded();
      };
    }
  }, {
    key: "openDecode",
    value: function openDecode() {
      try {
        if (!this.status) {
          this.p = this.decodeTool.openDecode();
          this.status = true;
        }

        console.log('opendecode');
      } catch (e) {
        console.error(e);
      }
    }
  }, {
    key: "closeDecode",
    value: function closeDecode() {
      if (this.status) {
        this.decodeTool.closeDecode(this.p);
        this.status = false;
      }
    } //receive data and start decode

  }, {
    key: "push",
    value: function push(dataArray) {
      var _this = this;

      dataArray.forEach(function (data) {
        var pts = data.PTS;
        var pes = data.data_byte;
        var partEnd = data.partEnd;
        var lastTS = data.lastTS;
        var ptsList = _this.ptsList;

        _this.insertSort(ptsList, parseInt(pts * Config["a" /* AV_TIME_BASE_Q */] * 1000));

        _this.decodeTool.decodeData(pes, pts, _this.p);

        if (_this.decodeTool.checkData(_this.p)) {
          _this.getDecodeYUV(_this.p, partEnd, lastTS);
        }
      });
    }
  }, {
    key: "getDecodeYUV",
    value: function getDecodeYUV(p, partEnd, lastTS) {
      if (this.reseting) {
        return;
      }

      var duration = 0;

      if (!this.fps) {
        this.fps = this.getFPS();
      }

      var yuv = this.decodeTool.getYUV(p);
      var pts = this.ptsList.shift();
      yuv.pts = pts;

      if (this.previousPTS && pts) {
        duration = parseInt(pts - this.previousPTS);
        this.lastDuration = duration;
      } else {
        duration = this.lastDuration;
      }

      yuv.duration = duration;
      yuv.fps = this.fps;

      if (pts) {
        this.previousPTS = pts;
        this.yuvArray.push(yuv);
        var length = this.yuvArray.length;

        if (length > 10) {
          self.postMessage({
            type: 'decoded',
            data: this.yuvArray
          });
          this.yuvArray = [];
        }
      }

      if (partEnd) {
        if (this.yuvArray.length) {
          self.postMessage({
            type: 'decoded',
            data: this.yuvArray
          });
          this.yuvArray = [];
        }

        self.postMessage({
          type: 'partEnd',
          data: lastTS
        });
      }
    }
  }, {
    key: "reset",
    value: function reset() {
      this.reseting = true;
      this.ptsList = [];
      this.ptsOffset = 0;
      this.previousPTS = 0;
      this.fps = 0;
      this.yuvArray = [];
      this.closeDecode();
      this.openDecode();
      self.postMessage({
        type: 'resetEnd',
        data: Date.now()
      });
      this.reseting = false;
    }
  }, {
    key: "flush",
    value: function flush() {
      this.decodeTool.flush(this.p);

      if (this.yuvArray.length) {
        self.postMessage({
          type: 'decoded',
          data: this.yuvArray
        });
        this.yuvArray = [];
      }

      this.closeDecode();
      self.postMessage({
        type: 'flushEnd',
        data: this.previousPTS
      });
    }
  }, {
    key: "getFPS",
    value: function getFPS() {
      var ptsList = this.ptsList;
      var length = ptsList.length;

      if (length >= 2) {
        return Math.round(1000 / (ptsList[1] - ptsList[0]));
      }

      return null;
    }
  }, {
    key: "onWasmLoaded",
    value: function onWasmLoaded() {
      self.postMessage({
        type: 'dataProcessorReady'
      });
    }
  }, {
    key: "insertSort",
    value: function insertSort(array, value) {
      var length = array.length;

      if (length === 0) {
        array.push(value);
        return;
      }

      for (var i = 0; i < length; i++) {
        if (value < array[i]) {
          var j = length;

          while (j > i) {
            array[j] = array[j - 1];
            j--;
          }

          array[i] = value;
          return;
        }
      }

      array.push(value);
    }
  }]);

  return Decode;
}();

/* harmony default export */ var decode_Decode = (Decode_Decode);
// EXTERNAL MODULE: ../node_modules/@babel/runtime/helpers/defineProperty.js
var defineProperty = __webpack_require__(0);
var defineProperty_default = /*#__PURE__*/__webpack_require__.n(defineProperty);

// EXTERNAL MODULE: ../node_modules/demuxer/src/index.js
var src = __webpack_require__(60);
var src_default = /*#__PURE__*/__webpack_require__.n(src);

// CONCATENATED MODULE: ../src/demux/TsDemux.js




/**
 * @copyright: Copyright (C) 2019
 * @desc: ts packet demux
 * @author: liuliguo 
 * @file: TsDemux.js
 */
// import Mux from '../lib/mux.js'
// import Mux from '../lib/demuxer.js'



var TsDemux_TsDemux = /*#__PURE__*/function () {
  function TsDemux(decode) {
    classCallCheck_default()(this, TsDemux);

    defineProperty_default()(this, "previousPes", null);

    defineProperty_default()(this, "maxAudioPTS", 0);

    defineProperty_default()(this, "maxVideoPTS", 0);

    if (!decode) {
      console.error('class TsDemux need pass decode parmas');
      return;
    }

    this.init();
    this.dataArray = [];
    this.videoArray = [];
    this.audioArray = [];
    this.decode = decode;
  }

  createClass_default()(TsDemux, [{
    key: "init",
    value: function init() {
      var _this = this;

      try {
        // this.demuxer = new Mux('m2ts', 'mp4', {
        this.demuxer = new src_default.a('m2ts', {
          enableWorker: false,
          debug: false,
          onlyDemuxElementary: true
        });
        this.demuxer.on(src_default.a.Events.DEMUX_DATA, function (event) {
          if (event instanceof Array) {
            _this.dataArray.push(event);

            _this.demuxed(_this.dataArray);

            _this.dataArray = [];
          } else {
            _this.dataArray.push(event);
          }
        });
      } catch (error) {
        console.error('初始化Mux失败');
      }
    }
  }, {
    key: "push",
    value: function push(data) {
      this.demuxer.push(data, {
        done: true
      });
    }
  }, {
    key: "demuxed",
    value: function demuxed(dataArray) {
      var _this2 = this;

      dataArray.forEach(function (data) {
        _this2.tsDemuxed(data);
      });
    }
  }, {
    key: "tsDemuxed",
    value: function tsDemuxed(data) {
      var streamType = data.stream_type;
      var pes = data.pes || {};

      if (data instanceof Array) {
        //one ts demux finished
        this.previousPes.partEnd = true; //the last ts packet demux finished

        this.previousPes.lastTS = this.isLast;

        if (this.isLast) {
          this.maxPTS = Math.min(this.maxAudioPTS, this.maxVideoPTS); //the audio has finished

          pes.audioEnd = true;
          this.audioQueue(pes);
          self.postMessage({
            type: 'demuxedAAC',
            data: this.audioArray
          });
          this.audioArray = [];
          self.postMessage({
            type: 'maxPTS',
            data: {
              maxAudioPTS: this.maxAudioPTS,
              maxVideoPTS: this.maxVideoPTS
            }
          });
        } else {
          self.postMessage({
            type: 'demuxedAAC',
            data: this.audioArray
          });
          this.audioArray = [];
        } //start decode H265


        this.decode.push(this.videoArray);
        this.videoArray = [];
        this.previousPes = null;
        return;
      }

      switch (streamType) {
        //h265
        case 36:
          this.videoQueue(pes);
          break;

        case 3:
        case 15:
        case 17:
          pes.PTS = Math.round(pes.PTS * Config["a" /* AV_TIME_BASE_Q */] * 1000);
          this.maxAudioPTS = Math.max(pes.PTS, this.maxAudioPTS);
          this.audioQueue(pes);
          break;

        default:
          break;
      }
    }
  }, {
    key: "audioQueue",
    value: function audioQueue(pes) {
      this.audioArray.push(pes);
    }
  }, {
    key: "videoQueue",
    value: function videoQueue(pes) {
      this.previousPes = pes;
      this.maxVideoPTS = Math.max(this.maxVideoPTS, pes.PTS);
      this.videoArray.push(pes);
    }
  }, {
    key: "destroy",
    value: function destroy() {
      this.demuxer.destroy();
    }
  }]);

  return TsDemux;
}();

/* harmony default export */ var demux_TsDemux = (TsDemux_TsDemux);
// CONCATENATED MODULE: ../src/data-processor/dataProcessor.js
/**
 * @copyright: Copyright (C) 2019
 * @desc: demux and decode ts packet
 * @author: liuliguo 
 * @file: dataProcessor.js
 */


self.decode = new decode_Decode();
self.demuxer = new demux_TsDemux(self.decode);
/* harmony default export */ var dataProcessor = __webpack_exports__["default"] = (function (self) {
  self.onmessage = function (event) {
    var data = event.data;
    var type = data.type;
    var buffer = data.data;
    var isLast = data.isLast;
    console.log('dataProcessor:' + type);

    switch (type) {
      case 'startDemux':
        self.demuxer.isLast = isLast;
        self.demuxer.push(buffer);
        break;

      case 'loadwasm':
        self.decode.loadWASM(event);
        break;

      case 'flush':
        self.decode.flush();
        break;
    }
  };
});

/***/ }),
/* 131 */,
/* 132 */,
/* 133 */,
/* 134 */,
/* 135 */,
/* 136 */,
/* 137 */,
/* 138 */,
/* 139 */,
/* 140 */,
/* 141 */,
/* 142 */,
/* 143 */,
/* 144 */,
/* 145 */,
/* 146 */,
/* 147 */,
/* 148 */,
/* 149 */,
/* 150 */,
/* 151 */,
/* 152 */,
/* 153 */,
/* 154 */,
/* 155 */,
/* 156 */,
/* 157 */,
/* 158 */,
/* 159 */,
/* 160 */,
/* 161 */,
/* 162 */,
/* 163 */,
/* 164 */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(165);


/***/ }),
/* 165 */
/***/ (function(module, exports, __webpack_require__) {

/**
 * Copyright (C) 2019.
 * All Rights Reserved.
 * @file entry.js
 * @desc
 * entry file
 * @author Jarry
 */
module.exports = __webpack_require__(87).default;

/***/ })
/******/ ]);
});