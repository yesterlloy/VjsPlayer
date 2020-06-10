(function(l, r) {
  if (l.getElementById("livereloadscript")) return;
  r = l.createElement("script");
  r.async = 1;
  r.src =
    "//" +
    (window.location.host || "localhost").split(":")[0] +
    ":35729/livereload.js?snipver=1";
  r.id = "livereloadscript";
  l.getElementsByTagName("head")[0].appendChild(r);
})(window.document);
(function(global, factory) {
  typeof exports === "object" && typeof module !== "undefined"
    ? factory(require("react"), require("react-dom"))
    : typeof define === "function" && define.amd
    ? define(["react", "react-dom"], factory)
    : ((global = global || self), factory(global.React, global.ReactDOM));
})(this, function(React, ReactDOM) {
  "use strict";

  React =
    React && Object.prototype.hasOwnProperty.call(React, "default")
      ? React["default"]
      : React;
  ReactDOM =
    ReactDOM && Object.prototype.hasOwnProperty.call(ReactDOM, "default")
      ? ReactDOM["default"]
      : ReactDOM;

  var commonjsGlobal =
    typeof globalThis !== "undefined"
      ? globalThis
      : typeof window !== "undefined"
      ? window
      : typeof global !== "undefined"
      ? global
      : typeof self !== "undefined"
      ? self
      : {};

  function createCommonjsModule(fn, module) {
    return (
      (module = { exports: {} }), fn(module, module.exports), module.exports
    );
  }

  var check = function(it) {
    return it && it.Math == Math && it;
  };

  // https://github.com/zloirock/core-js/issues/86#issuecomment-115759028
  var global_1 =
    // eslint-disable-next-line no-undef
    check(typeof globalThis == "object" && globalThis) ||
    check(typeof window == "object" && window) ||
    check(typeof self == "object" && self) ||
    check(typeof commonjsGlobal == "object" && commonjsGlobal) ||
    // eslint-disable-next-line no-new-func
    Function("return this")();

  var fails = function(exec) {
    try {
      return !!exec();
    } catch (error) {
      return true;
    }
  };

  // Thank's IE8 for his funny defineProperty
  var descriptors = !fails(function() {
    return (
      Object.defineProperty({}, 1, {
        get: function() {
          return 7;
        }
      })[1] != 7
    );
  });

  var nativePropertyIsEnumerable = {}.propertyIsEnumerable;
  var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

  // Nashorn ~ JDK8 bug
  var NASHORN_BUG =
    getOwnPropertyDescriptor && !nativePropertyIsEnumerable.call({ 1: 2 }, 1);

  // `Object.prototype.propertyIsEnumerable` method implementation
  // https://tc39.github.io/ecma262/#sec-object.prototype.propertyisenumerable
  var f = NASHORN_BUG
    ? function propertyIsEnumerable(V) {
        var descriptor = getOwnPropertyDescriptor(this, V);
        return !!descriptor && descriptor.enumerable;
      }
    : nativePropertyIsEnumerable;

  var objectPropertyIsEnumerable = {
    f: f
  };

  var createPropertyDescriptor = function(bitmap, value) {
    return {
      enumerable: !(bitmap & 1),
      configurable: !(bitmap & 2),
      writable: !(bitmap & 4),
      value: value
    };
  };

  var toString = {}.toString;

  var classofRaw = function(it) {
    return toString.call(it).slice(8, -1);
  };

  var split = "".split;

  // fallback for non-array-like ES3 and non-enumerable old V8 strings
  var indexedObject = fails(function() {
    // throws an error in rhino, see https://github.com/mozilla/rhino/issues/346
    // eslint-disable-next-line no-prototype-builtins
    return !Object("z").propertyIsEnumerable(0);
  })
    ? function(it) {
        return classofRaw(it) == "String" ? split.call(it, "") : Object(it);
      }
    : Object;

  // `RequireObjectCoercible` abstract operation
  // https://tc39.github.io/ecma262/#sec-requireobjectcoercible
  var requireObjectCoercible = function(it) {
    if (it == undefined) throw TypeError("Can't call method on " + it);
    return it;
  };

  // toObject with fallback for non-array-like ES3 strings

  var toIndexedObject = function(it) {
    return indexedObject(requireObjectCoercible(it));
  };

  var isObject = function(it) {
    return typeof it === "object" ? it !== null : typeof it === "function";
  };

  // `ToPrimitive` abstract operation
  // https://tc39.github.io/ecma262/#sec-toprimitive
  // instead of the ES6 spec version, we didn't implement @@toPrimitive case
  // and the second argument - flag - preferred type is a string
  var toPrimitive = function(input, PREFERRED_STRING) {
    if (!isObject(input)) return input;
    var fn, val;
    if (
      PREFERRED_STRING &&
      typeof (fn = input.toString) == "function" &&
      !isObject((val = fn.call(input)))
    )
      return val;
    if (
      typeof (fn = input.valueOf) == "function" &&
      !isObject((val = fn.call(input)))
    )
      return val;
    if (
      !PREFERRED_STRING &&
      typeof (fn = input.toString) == "function" &&
      !isObject((val = fn.call(input)))
    )
      return val;
    throw TypeError("Can't convert object to primitive value");
  };

  var hasOwnProperty = {}.hasOwnProperty;

  var has = function(it, key) {
    return hasOwnProperty.call(it, key);
  };

  var document$1 = global_1.document;
  // typeof document.createElement is 'object' in old IE
  var EXISTS = isObject(document$1) && isObject(document$1.createElement);

  var documentCreateElement = function(it) {
    return EXISTS ? document$1.createElement(it) : {};
  };

  // Thank's IE8 for his funny defineProperty
  var ie8DomDefine =
    !descriptors &&
    !fails(function() {
      return (
        Object.defineProperty(documentCreateElement("div"), "a", {
          get: function() {
            return 7;
          }
        }).a != 7
      );
    });

  var nativeGetOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

  // `Object.getOwnPropertyDescriptor` method
  // https://tc39.github.io/ecma262/#sec-object.getownpropertydescriptor
  var f$1 = descriptors
    ? nativeGetOwnPropertyDescriptor
    : function getOwnPropertyDescriptor(O, P) {
        O = toIndexedObject(O);
        P = toPrimitive(P, true);
        if (ie8DomDefine)
          try {
            return nativeGetOwnPropertyDescriptor(O, P);
          } catch (error) {
            /* empty */
          }
        if (has(O, P))
          return createPropertyDescriptor(
            !objectPropertyIsEnumerable.f.call(O, P),
            O[P]
          );
      };

  var objectGetOwnPropertyDescriptor = {
    f: f$1
  };

  var replacement = /#|\.prototype\./;

  var isForced = function(feature, detection) {
    var value = data[normalize(feature)];
    return value == POLYFILL
      ? true
      : value == NATIVE
      ? false
      : typeof detection == "function"
      ? fails(detection)
      : !!detection;
  };

  var normalize = (isForced.normalize = function(string) {
    return String(string)
      .replace(replacement, ".")
      .toLowerCase();
  });

  var data = (isForced.data = {});
  var NATIVE = (isForced.NATIVE = "N");
  var POLYFILL = (isForced.POLYFILL = "P");

  var isForced_1 = isForced;

  var path = {};

  var aFunction = function(it) {
    if (typeof it != "function") {
      throw TypeError(String(it) + " is not a function");
    }
    return it;
  };

  // optional / simple context binding
  var functionBindContext = function(fn, that, length) {
    aFunction(fn);
    if (that === undefined) return fn;
    switch (length) {
      case 0:
        return function() {
          return fn.call(that);
        };
      case 1:
        return function(a) {
          return fn.call(that, a);
        };
      case 2:
        return function(a, b) {
          return fn.call(that, a, b);
        };
      case 3:
        return function(a, b, c) {
          return fn.call(that, a, b, c);
        };
    }
    return function(/* ...args */) {
      return fn.apply(that, arguments);
    };
  };

  var anObject = function(it) {
    if (!isObject(it)) {
      throw TypeError(String(it) + " is not an object");
    }
    return it;
  };

  var nativeDefineProperty = Object.defineProperty;

  // `Object.defineProperty` method
  // https://tc39.github.io/ecma262/#sec-object.defineproperty
  var f$2 = descriptors
    ? nativeDefineProperty
    : function defineProperty(O, P, Attributes) {
        anObject(O);
        P = toPrimitive(P, true);
        anObject(Attributes);
        if (ie8DomDefine)
          try {
            return nativeDefineProperty(O, P, Attributes);
          } catch (error) {
            /* empty */
          }
        if ("get" in Attributes || "set" in Attributes)
          throw TypeError("Accessors not supported");
        if ("value" in Attributes) O[P] = Attributes.value;
        return O;
      };

  var objectDefineProperty = {
    f: f$2
  };

  var createNonEnumerableProperty = descriptors
    ? function(object, key, value) {
        return objectDefineProperty.f(
          object,
          key,
          createPropertyDescriptor(1, value)
        );
      }
    : function(object, key, value) {
        object[key] = value;
        return object;
      };

  var getOwnPropertyDescriptor$1 = objectGetOwnPropertyDescriptor.f;

  var wrapConstructor = function(NativeConstructor) {
    var Wrapper = function(a, b, c) {
      if (this instanceof NativeConstructor) {
        switch (arguments.length) {
          case 0:
            return new NativeConstructor();
          case 1:
            return new NativeConstructor(a);
          case 2:
            return new NativeConstructor(a, b);
        }
        return new NativeConstructor(a, b, c);
      }
      return NativeConstructor.apply(this, arguments);
    };
    Wrapper.prototype = NativeConstructor.prototype;
    return Wrapper;
  };

  /*
	  options.target      - name of the target object
	  options.global      - target is the global object
	  options.stat        - export as static methods of target
	  options.proto       - export as prototype methods of target
	  options.real        - real prototype method for the `pure` version
	  options.forced      - export even if the native feature is available
	  options.bind        - bind methods to the target, required for the `pure` version
	  options.wrap        - wrap constructors to preventing global pollution, required for the `pure` version
	  options.unsafe      - use the simple assignment of property instead of delete + defineProperty
	  options.sham        - add a flag to not completely full polyfills
	  options.enumerable  - export as enumerable property
	  options.noTargetGet - prevent calling a getter on target
	*/
  var _export = function(options, source) {
    var TARGET = options.target;
    var GLOBAL = options.global;
    var STATIC = options.stat;
    var PROTO = options.proto;

    var nativeSource = GLOBAL
      ? global_1
      : STATIC
      ? global_1[TARGET]
      : (global_1[TARGET] || {}).prototype;

    var target = GLOBAL ? path : path[TARGET] || (path[TARGET] = {});
    var targetPrototype = target.prototype;

    var FORCED, USE_NATIVE, VIRTUAL_PROTOTYPE;
    var key,
      sourceProperty,
      targetProperty,
      nativeProperty,
      resultProperty,
      descriptor;

    for (key in source) {
      FORCED = isForced_1(
        GLOBAL ? key : TARGET + (STATIC ? "." : "#") + key,
        options.forced
      );
      // contains in native
      USE_NATIVE = !FORCED && nativeSource && has(nativeSource, key);

      targetProperty = target[key];

      if (USE_NATIVE)
        if (options.noTargetGet) {
          descriptor = getOwnPropertyDescriptor$1(nativeSource, key);
          nativeProperty = descriptor && descriptor.value;
        } else nativeProperty = nativeSource[key];

      // export native or implementation
      sourceProperty =
        USE_NATIVE && nativeProperty ? nativeProperty : source[key];

      if (USE_NATIVE && typeof targetProperty === typeof sourceProperty)
        continue;

      // bind timers to global for call from export context
      if (options.bind && USE_NATIVE)
        resultProperty = functionBindContext(sourceProperty, global_1);
      // wrap global constructors for prevent changs in this version
      else if (options.wrap && USE_NATIVE)
        resultProperty = wrapConstructor(sourceProperty);
      // make static versions for prototype methods
      else if (PROTO && typeof sourceProperty == "function")
        resultProperty = functionBindContext(Function.call, sourceProperty);
      // default case
      else resultProperty = sourceProperty;

      // add a flag to not completely full polyfills
      if (
        options.sham ||
        (sourceProperty && sourceProperty.sham) ||
        (targetProperty && targetProperty.sham)
      ) {
        createNonEnumerableProperty(resultProperty, "sham", true);
      }

      target[key] = resultProperty;

      if (PROTO) {
        VIRTUAL_PROTOTYPE = TARGET + "Prototype";
        if (!has(path, VIRTUAL_PROTOTYPE)) {
          createNonEnumerableProperty(path, VIRTUAL_PROTOTYPE, {});
        }
        // export virtual prototype methods
        path[VIRTUAL_PROTOTYPE][key] = sourceProperty;
        // export real prototype methods
        if (options.real && targetPrototype && !targetPrototype[key]) {
          createNonEnumerableProperty(targetPrototype, key, sourceProperty);
        }
      }
    }
  };

  var aFunction$1 = function(variable) {
    return typeof variable == "function" ? variable : undefined;
  };

  var getBuiltIn = function(namespace, method) {
    return arguments.length < 2
      ? aFunction$1(path[namespace]) || aFunction$1(global_1[namespace])
      : (path[namespace] && path[namespace][method]) ||
          (global_1[namespace] && global_1[namespace][method]);
  };

  var ceil = Math.ceil;
  var floor = Math.floor;

  // `ToInteger` abstract operation
  // https://tc39.github.io/ecma262/#sec-tointeger
  var toInteger = function(argument) {
    return isNaN((argument = +argument))
      ? 0
      : (argument > 0 ? floor : ceil)(argument);
  };

  var min = Math.min;

  // `ToLength` abstract operation
  // https://tc39.github.io/ecma262/#sec-tolength
  var toLength = function(argument) {
    return argument > 0 ? min(toInteger(argument), 0x1fffffffffffff) : 0; // 2 ** 53 - 1 == 9007199254740991
  };

  var max = Math.max;
  var min$1 = Math.min;

  // Helper for a popular repeating case of the spec:
  // Let integer be ? ToInteger(index).
  // If integer < 0, let result be max((length + integer), 0); else let result be min(integer, length).
  var toAbsoluteIndex = function(index, length) {
    var integer = toInteger(index);
    return integer < 0 ? max(integer + length, 0) : min$1(integer, length);
  };

  // `Array.prototype.{ indexOf, includes }` methods implementation
  var createMethod = function(IS_INCLUDES) {
    return function($this, el, fromIndex) {
      var O = toIndexedObject($this);
      var length = toLength(O.length);
      var index = toAbsoluteIndex(fromIndex, length);
      var value;
      // Array#includes uses SameValueZero equality algorithm
      // eslint-disable-next-line no-self-compare
      if (IS_INCLUDES && el != el)
        while (length > index) {
          value = O[index++];
          // eslint-disable-next-line no-self-compare
          if (value != value) return true;
          // Array#indexOf ignores holes, Array#includes - not
        }
      else
        for (; length > index; index++) {
          if ((IS_INCLUDES || index in O) && O[index] === el)
            return IS_INCLUDES || index || 0;
        }
      return !IS_INCLUDES && -1;
    };
  };

  var arrayIncludes = {
    // `Array.prototype.includes` method
    // https://tc39.github.io/ecma262/#sec-array.prototype.includes
    includes: createMethod(true),
    // `Array.prototype.indexOf` method
    // https://tc39.github.io/ecma262/#sec-array.prototype.indexof
    indexOf: createMethod(false)
  };

  var hiddenKeys = {};

  var indexOf = arrayIncludes.indexOf;

  var objectKeysInternal = function(object, names) {
    var O = toIndexedObject(object);
    var i = 0;
    var result = [];
    var key;
    for (key in O) !has(hiddenKeys, key) && has(O, key) && result.push(key);
    // Don't enum bug & hidden keys
    while (names.length > i)
      if (has(O, (key = names[i++]))) {
        ~indexOf(result, key) || result.push(key);
      }
    return result;
  };

  // IE8- don't enum bug keys
  var enumBugKeys = [
    "constructor",
    "hasOwnProperty",
    "isPrototypeOf",
    "propertyIsEnumerable",
    "toLocaleString",
    "toString",
    "valueOf"
  ];

  // `Object.keys` method
  // https://tc39.github.io/ecma262/#sec-object.keys
  var objectKeys =
    Object.keys ||
    function keys(O) {
      return objectKeysInternal(O, enumBugKeys);
    };

  // `Object.defineProperties` method
  // https://tc39.github.io/ecma262/#sec-object.defineproperties
  var objectDefineProperties = descriptors
    ? Object.defineProperties
    : function defineProperties(O, Properties) {
        anObject(O);
        var keys = objectKeys(Properties);
        var length = keys.length;
        var index = 0;
        var key;
        while (length > index)
          objectDefineProperty.f(O, (key = keys[index++]), Properties[key]);
        return O;
      };

  var html = getBuiltIn("document", "documentElement");

  var setGlobal = function(key, value) {
    try {
      createNonEnumerableProperty(global_1, key, value);
    } catch (error) {
      global_1[key] = value;
    }
    return value;
  };

  var SHARED = "__core-js_shared__";
  var store = global_1[SHARED] || setGlobal(SHARED, {});

  var sharedStore = store;

  var shared = createCommonjsModule(function(module) {
    (module.exports = function(key, value) {
      return (
        sharedStore[key] ||
        (sharedStore[key] = value !== undefined ? value : {})
      );
    })("versions", []).push({
      version: "3.6.4",
      mode: "pure",
      copyright: "© 2020 Denis Pushkarev (zloirock.ru)"
    });
  });

  var id = 0;
  var postfix = Math.random();

  var uid = function(key) {
    return (
      "Symbol(" +
      String(key === undefined ? "" : key) +
      ")_" +
      (++id + postfix).toString(36)
    );
  };

  var keys = shared("keys");

  var sharedKey = function(key) {
    return keys[key] || (keys[key] = uid(key));
  };

  var GT = ">";
  var LT = "<";
  var PROTOTYPE = "prototype";
  var SCRIPT = "script";
  var IE_PROTO = sharedKey("IE_PROTO");

  var EmptyConstructor = function() {
    /* empty */
  };

  var scriptTag = function(content) {
    return LT + SCRIPT + GT + content + LT + "/" + SCRIPT + GT;
  };

  // Create object with fake `null` prototype: use ActiveX Object with cleared prototype
  var NullProtoObjectViaActiveX = function(activeXDocument) {
    activeXDocument.write(scriptTag(""));
    activeXDocument.close();
    var temp = activeXDocument.parentWindow.Object;
    activeXDocument = null; // avoid memory leak
    return temp;
  };

  // Create object with fake `null` prototype: use iframe Object with cleared prototype
  var NullProtoObjectViaIFrame = function() {
    // Thrash, waste and sodomy: IE GC bug
    var iframe = documentCreateElement("iframe");
    var JS = "java" + SCRIPT + ":";
    var iframeDocument;
    iframe.style.display = "none";
    html.appendChild(iframe);
    // https://github.com/zloirock/core-js/issues/475
    iframe.src = String(JS);
    iframeDocument = iframe.contentWindow.document;
    iframeDocument.open();
    iframeDocument.write(scriptTag("document.F=Object"));
    iframeDocument.close();
    return iframeDocument.F;
  };

  // Check for document.domain and active x support
  // No need to use active x approach when document.domain is not set
  // see https://github.com/es-shims/es5-shim/issues/150
  // variation of https://github.com/kitcambridge/es5-shim/commit/4f738ac066346
  // avoid IE GC bug
  var activeXDocument;
  var NullProtoObject = function() {
    try {
      /* global ActiveXObject */
      activeXDocument = document.domain && new ActiveXObject("htmlfile");
    } catch (error) {
      /* ignore */
    }
    NullProtoObject = activeXDocument
      ? NullProtoObjectViaActiveX(activeXDocument)
      : NullProtoObjectViaIFrame();
    var length = enumBugKeys.length;
    while (length--) delete NullProtoObject[PROTOTYPE][enumBugKeys[length]];
    return NullProtoObject();
  };

  hiddenKeys[IE_PROTO] = true;

  // `Object.create` method
  // https://tc39.github.io/ecma262/#sec-object.create
  var objectCreate =
    Object.create ||
    function create(O, Properties) {
      var result;
      if (O !== null) {
        EmptyConstructor[PROTOTYPE] = anObject(O);
        result = new EmptyConstructor();
        EmptyConstructor[PROTOTYPE] = null;
        // add "__proto__" for Object.getPrototypeOf polyfill
        result[IE_PROTO] = O;
      } else result = NullProtoObject();
      return Properties === undefined
        ? result
        : objectDefineProperties(result, Properties);
    };

  var slice = [].slice;
  var factories = {};

  var construct = function(C, argsLength, args) {
    if (!(argsLength in factories)) {
      for (var list = [], i = 0; i < argsLength; i++) list[i] = "a[" + i + "]";
      // eslint-disable-next-line no-new-func
      factories[argsLength] = Function(
        "C,a",
        "return new C(" + list.join(",") + ")"
      );
    }
    return factories[argsLength](C, args);
  };

  // `Function.prototype.bind` method implementation
  // https://tc39.github.io/ecma262/#sec-function.prototype.bind
  var functionBind =
    Function.bind ||
    function bind(that /* , ...args */) {
      var fn = aFunction(this);
      var partArgs = slice.call(arguments, 1);
      var boundFunction = function bound(/* args... */) {
        var args = partArgs.concat(slice.call(arguments));
        return this instanceof boundFunction
          ? construct(fn, args.length, args)
          : fn.apply(that, args);
      };
      if (isObject(fn.prototype)) boundFunction.prototype = fn.prototype;
      return boundFunction;
    };

  var nativeConstruct = getBuiltIn("Reflect", "construct");

  // `Reflect.construct` method
  // https://tc39.github.io/ecma262/#sec-reflect.construct
  // MS Edge supports only 2 arguments and argumentsList argument is optional
  // FF Nightly sets third argument as `new.target`, but does not create `this` from it
  var NEW_TARGET_BUG = fails(function() {
    function F() {
      /* empty */
    }
    return !(
      nativeConstruct(
        function() {
          /* empty */
        },
        [],
        F
      ) instanceof F
    );
  });
  var ARGS_BUG = !fails(function() {
    nativeConstruct(function() {
      /* empty */
    });
  });
  var FORCED = NEW_TARGET_BUG || ARGS_BUG;

  _export(
    { target: "Reflect", stat: true, forced: FORCED, sham: FORCED },
    {
      construct: function construct(Target, args /* , newTarget */) {
        aFunction(Target);
        anObject(args);
        var newTarget = arguments.length < 3 ? Target : aFunction(arguments[2]);
        if (ARGS_BUG && !NEW_TARGET_BUG)
          return nativeConstruct(Target, args, newTarget);
        if (Target == newTarget) {
          // w/o altered newTarget, optimization for 0-4 arguments
          switch (args.length) {
            case 0:
              return new Target();
            case 1:
              return new Target(args[0]);
            case 2:
              return new Target(args[0], args[1]);
            case 3:
              return new Target(args[0], args[1], args[2]);
            case 4:
              return new Target(args[0], args[1], args[2], args[3]);
          }
          // w/o altered newTarget, lot of arguments case
          var $args = [null];
          $args.push.apply($args, args);
          return new (functionBind.apply(Target, $args))();
        }
        // with altered newTarget, not support built-in constructors
        var proto = newTarget.prototype;
        var instance = objectCreate(isObject(proto) ? proto : Object.prototype);
        var result = Function.apply.call(Target, instance, args);
        return isObject(result) ? result : instance;
      }
    }
  );

  var construct$1 = path.Reflect.construct;

  var construct$2 = construct$1;

  var construct$3 = construct$2;

  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }

  var classCallCheck = _classCallCheck;

  // `Object.defineProperty` method
  // https://tc39.github.io/ecma262/#sec-object.defineproperty
  _export(
    { target: "Object", stat: true, forced: !descriptors, sham: !descriptors },
    {
      defineProperty: objectDefineProperty.f
    }
  );

  var defineProperty_1 = createCommonjsModule(function(module) {
    var Object = path.Object;

    var defineProperty = (module.exports = function defineProperty(
      it,
      key,
      desc
    ) {
      return Object.defineProperty(it, key, desc);
    });

    if (Object.defineProperty.sham) defineProperty.sham = true;
  });

  var defineProperty = defineProperty_1;

  var defineProperty$1 = defineProperty;

  function _defineProperties(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor) descriptor.writable = true;

      defineProperty$1(target, descriptor.key, descriptor);
    }
  }

  function _createClass(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
  }

  var createClass = _createClass;

  // `Object.create` method
  // https://tc39.github.io/ecma262/#sec-object.create
  _export(
    { target: "Object", stat: true, sham: !descriptors },
    {
      create: objectCreate
    }
  );

  var Object$1 = path.Object;

  var create = function create(P, D) {
    return Object$1.create(P, D);
  };

  var create$1 = create;

  var create$2 = create$1;

  var aPossiblePrototype = function(it) {
    if (!isObject(it) && it !== null) {
      throw TypeError("Can't set " + String(it) + " as a prototype");
    }
    return it;
  };

  // `Object.setPrototypeOf` method
  // https://tc39.github.io/ecma262/#sec-object.setprototypeof
  // Works with __proto__ only. Old v8 can't work with null proto objects.
  /* eslint-disable no-proto */
  var objectSetPrototypeOf =
    Object.setPrototypeOf ||
    ("__proto__" in {}
      ? (function() {
          var CORRECT_SETTER = false;
          var test = {};
          var setter;
          try {
            setter = Object.getOwnPropertyDescriptor(
              Object.prototype,
              "__proto__"
            ).set;
            setter.call(test, []);
            CORRECT_SETTER = test instanceof Array;
          } catch (error) {
            /* empty */
          }
          return function setPrototypeOf(O, proto) {
            anObject(O);
            aPossiblePrototype(proto);
            if (CORRECT_SETTER) setter.call(O, proto);
            else O.__proto__ = proto;
            return O;
          };
        })()
      : undefined);

  // `Object.setPrototypeOf` method
  // https://tc39.github.io/ecma262/#sec-object.setprototypeof
  _export(
    { target: "Object", stat: true },
    {
      setPrototypeOf: objectSetPrototypeOf
    }
  );

  var setPrototypeOf = path.Object.setPrototypeOf;

  var setPrototypeOf$1 = setPrototypeOf;

  var setPrototypeOf$2 = setPrototypeOf$1;

  var setPrototypeOf$3 = createCommonjsModule(function(module) {
    function _setPrototypeOf(o, p) {
      module.exports = _setPrototypeOf =
        setPrototypeOf$2 ||
        function _setPrototypeOf(o, p) {
          o.__proto__ = p;
          return o;
        };

      return _setPrototypeOf(o, p);
    }

    module.exports = _setPrototypeOf;
  });

  function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
      throw new TypeError("Super expression must either be null or a function");
    }

    subClass.prototype = create$2(superClass && superClass.prototype, {
      constructor: {
        value: subClass,
        writable: true,
        configurable: true
      }
    });
    if (superClass) setPrototypeOf$3(subClass, superClass);
  }

  var inherits = _inherits;

  var nativeSymbol =
    !!Object.getOwnPropertySymbols &&
    !fails(function() {
      // Chrome 38 Symbol has incorrect toString conversion
      // eslint-disable-next-line no-undef
      return !String(Symbol());
    });

  var useSymbolAsUid =
    nativeSymbol &&
    // eslint-disable-next-line no-undef
    !Symbol.sham &&
    // eslint-disable-next-line no-undef
    typeof Symbol.iterator == "symbol";

  var WellKnownSymbolsStore = shared("wks");
  var Symbol$1 = global_1.Symbol;
  var createWellKnownSymbol = useSymbolAsUid
    ? Symbol$1
    : (Symbol$1 && Symbol$1.withoutSetter) || uid;

  var wellKnownSymbol = function(name) {
    if (!has(WellKnownSymbolsStore, name)) {
      if (nativeSymbol && has(Symbol$1, name))
        WellKnownSymbolsStore[name] = Symbol$1[name];
      else
        WellKnownSymbolsStore[name] = createWellKnownSymbol("Symbol." + name);
    }
    return WellKnownSymbolsStore[name];
  };

  var f$3 = wellKnownSymbol;

  var wellKnownSymbolWrapped = {
    f: f$3
  };

  var defineProperty$2 = objectDefineProperty.f;

  var defineWellKnownSymbol = function(NAME) {
    var Symbol = path.Symbol || (path.Symbol = {});
    if (!has(Symbol, NAME))
      defineProperty$2(Symbol, NAME, {
        value: wellKnownSymbolWrapped.f(NAME)
      });
  };

  // `Symbol.iterator` well-known symbol
  // https://tc39.github.io/ecma262/#sec-symbol.iterator
  defineWellKnownSymbol("iterator");

  // `String.prototype.{ codePointAt, at }` methods implementation
  var createMethod$1 = function(CONVERT_TO_STRING) {
    return function($this, pos) {
      var S = String(requireObjectCoercible($this));
      var position = toInteger(pos);
      var size = S.length;
      var first, second;
      if (position < 0 || position >= size)
        return CONVERT_TO_STRING ? "" : undefined;
      first = S.charCodeAt(position);
      return first < 0xd800 ||
        first > 0xdbff ||
        position + 1 === size ||
        (second = S.charCodeAt(position + 1)) < 0xdc00 ||
        second > 0xdfff
        ? CONVERT_TO_STRING
          ? S.charAt(position)
          : first
        : CONVERT_TO_STRING
        ? S.slice(position, position + 2)
        : ((first - 0xd800) << 10) + (second - 0xdc00) + 0x10000;
    };
  };

  var stringMultibyte = {
    // `String.prototype.codePointAt` method
    // https://tc39.github.io/ecma262/#sec-string.prototype.codepointat
    codeAt: createMethod$1(false),
    // `String.prototype.at` method
    // https://github.com/mathiasbynens/String.prototype.at
    charAt: createMethod$1(true)
  };

  var functionToString = Function.toString;

  // this helper broken in `3.4.1-3.4.4`, so we can't use `shared` helper
  if (typeof sharedStore.inspectSource != "function") {
    sharedStore.inspectSource = function(it) {
      return functionToString.call(it);
    };
  }

  var inspectSource = sharedStore.inspectSource;

  var WeakMap = global_1.WeakMap;

  var nativeWeakMap =
    typeof WeakMap === "function" && /native code/.test(inspectSource(WeakMap));

  var WeakMap$1 = global_1.WeakMap;
  var set, get, has$1;

  var enforce = function(it) {
    return has$1(it) ? get(it) : set(it, {});
  };

  var getterFor = function(TYPE) {
    return function(it) {
      var state;
      if (!isObject(it) || (state = get(it)).type !== TYPE) {
        throw TypeError("Incompatible receiver, " + TYPE + " required");
      }
      return state;
    };
  };

  if (nativeWeakMap) {
    var store$1 = new WeakMap$1();
    var wmget = store$1.get;
    var wmhas = store$1.has;
    var wmset = store$1.set;
    set = function(it, metadata) {
      wmset.call(store$1, it, metadata);
      return metadata;
    };
    get = function(it) {
      return wmget.call(store$1, it) || {};
    };
    has$1 = function(it) {
      return wmhas.call(store$1, it);
    };
  } else {
    var STATE = sharedKey("state");
    hiddenKeys[STATE] = true;
    set = function(it, metadata) {
      createNonEnumerableProperty(it, STATE, metadata);
      return metadata;
    };
    get = function(it) {
      return has(it, STATE) ? it[STATE] : {};
    };
    has$1 = function(it) {
      return has(it, STATE);
    };
  }

  var internalState = {
    set: set,
    get: get,
    has: has$1,
    enforce: enforce,
    getterFor: getterFor
  };

  // `ToObject` abstract operation
  // https://tc39.github.io/ecma262/#sec-toobject
  var toObject = function(argument) {
    return Object(requireObjectCoercible(argument));
  };

  var correctPrototypeGetter = !fails(function() {
    function F() {
      /* empty */
    }
    F.prototype.constructor = null;
    return Object.getPrototypeOf(new F()) !== F.prototype;
  });

  var IE_PROTO$1 = sharedKey("IE_PROTO");
  var ObjectPrototype = Object.prototype;

  // `Object.getPrototypeOf` method
  // https://tc39.github.io/ecma262/#sec-object.getprototypeof
  var objectGetPrototypeOf = correctPrototypeGetter
    ? Object.getPrototypeOf
    : function(O) {
        O = toObject(O);
        if (has(O, IE_PROTO$1)) return O[IE_PROTO$1];
        if (typeof O.constructor == "function" && O instanceof O.constructor) {
          return O.constructor.prototype;
        }
        return O instanceof Object ? ObjectPrototype : null;
      };

  var ITERATOR = wellKnownSymbol("iterator");
  var BUGGY_SAFARI_ITERATORS = false;

  // `%IteratorPrototype%` object
  // https://tc39.github.io/ecma262/#sec-%iteratorprototype%-object
  var IteratorPrototype, PrototypeOfArrayIteratorPrototype, arrayIterator;

  if ([].keys) {
    arrayIterator = [].keys();
    // Safari 8 has buggy iterators w/o `next`
    if (!("next" in arrayIterator)) BUGGY_SAFARI_ITERATORS = true;
    else {
      PrototypeOfArrayIteratorPrototype = objectGetPrototypeOf(
        objectGetPrototypeOf(arrayIterator)
      );
      if (PrototypeOfArrayIteratorPrototype !== Object.prototype)
        IteratorPrototype = PrototypeOfArrayIteratorPrototype;
    }
  }

  if (IteratorPrototype == undefined) IteratorPrototype = {};

  var iteratorsCore = {
    IteratorPrototype: IteratorPrototype,
    BUGGY_SAFARI_ITERATORS: BUGGY_SAFARI_ITERATORS
  };

  var TO_STRING_TAG = wellKnownSymbol("toStringTag");
  var test = {};

  test[TO_STRING_TAG] = "z";

  var toStringTagSupport = String(test) === "[object z]";

  var TO_STRING_TAG$1 = wellKnownSymbol("toStringTag");
  // ES3 wrong here
  var CORRECT_ARGUMENTS =
    classofRaw(
      (function() {
        return arguments;
      })()
    ) == "Arguments";

  // fallback for IE11 Script Access Denied error
  var tryGet = function(it, key) {
    try {
      return it[key];
    } catch (error) {
      /* empty */
    }
  };

  // getting tag from ES6+ `Object.prototype.toString`
  var classof = toStringTagSupport
    ? classofRaw
    : function(it) {
        var O, tag, result;
        return it === undefined
          ? "Undefined"
          : it === null
          ? "Null"
          : // @@toStringTag case
          typeof (tag = tryGet((O = Object(it)), TO_STRING_TAG$1)) == "string"
          ? tag
          : // builtinTag case
          CORRECT_ARGUMENTS
          ? classofRaw(O)
          : // ES3 arguments fallback
          (result = classofRaw(O)) == "Object" && typeof O.callee == "function"
          ? "Arguments"
          : result;
      };

  // `Object.prototype.toString` method implementation
  // https://tc39.github.io/ecma262/#sec-object.prototype.tostring
  var objectToString = toStringTagSupport
    ? {}.toString
    : function toString() {
        return "[object " + classof(this) + "]";
      };

  var defineProperty$3 = objectDefineProperty.f;

  var TO_STRING_TAG$2 = wellKnownSymbol("toStringTag");

  var setToStringTag = function(it, TAG, STATIC, SET_METHOD) {
    if (it) {
      var target = STATIC ? it : it.prototype;
      if (!has(target, TO_STRING_TAG$2)) {
        defineProperty$3(target, TO_STRING_TAG$2, {
          configurable: true,
          value: TAG
        });
      }
      if (SET_METHOD && !toStringTagSupport) {
        createNonEnumerableProperty(target, "toString", objectToString);
      }
    }
  };

  var IteratorPrototype$1 = iteratorsCore.IteratorPrototype;

  var createIteratorConstructor = function(IteratorConstructor, NAME, next) {
    var TO_STRING_TAG = NAME + " Iterator";
    IteratorConstructor.prototype = objectCreate(IteratorPrototype$1, {
      next: createPropertyDescriptor(1, next)
    });
    setToStringTag(IteratorConstructor, TO_STRING_TAG, false, true);
    return IteratorConstructor;
  };

  var redefine = function(target, key, value, options) {
    if (options && options.enumerable) target[key] = value;
    else createNonEnumerableProperty(target, key, value);
  };

  var IteratorPrototype$2 = iteratorsCore.IteratorPrototype;
  var BUGGY_SAFARI_ITERATORS$1 = iteratorsCore.BUGGY_SAFARI_ITERATORS;
  var ITERATOR$1 = wellKnownSymbol("iterator");
  var KEYS = "keys";
  var VALUES = "values";
  var ENTRIES = "entries";

  var defineIterator = function(
    Iterable,
    NAME,
    IteratorConstructor,
    next,
    DEFAULT,
    IS_SET,
    FORCED
  ) {
    createIteratorConstructor(IteratorConstructor, NAME, next);

    var getIterationMethod = function(KIND) {
      if (KIND === DEFAULT && defaultIterator) return defaultIterator;
      if (!BUGGY_SAFARI_ITERATORS$1 && KIND in IterablePrototype)
        return IterablePrototype[KIND];
      switch (KIND) {
        case KEYS:
          return function keys() {
            return new IteratorConstructor(this, KIND);
          };
        case VALUES:
          return function values() {
            return new IteratorConstructor(this, KIND);
          };
        case ENTRIES:
          return function entries() {
            return new IteratorConstructor(this, KIND);
          };
      }
      return function() {
        return new IteratorConstructor(this);
      };
    };

    var TO_STRING_TAG = NAME + " Iterator";
    var INCORRECT_VALUES_NAME = false;
    var IterablePrototype = Iterable.prototype;
    var nativeIterator =
      IterablePrototype[ITERATOR$1] ||
      IterablePrototype["@@iterator"] ||
      (DEFAULT && IterablePrototype[DEFAULT]);
    var defaultIterator =
      (!BUGGY_SAFARI_ITERATORS$1 && nativeIterator) ||
      getIterationMethod(DEFAULT);
    var anyNativeIterator =
      NAME == "Array"
        ? IterablePrototype.entries || nativeIterator
        : nativeIterator;
    var CurrentIteratorPrototype, methods, KEY;

    // fix native
    if (anyNativeIterator) {
      CurrentIteratorPrototype = objectGetPrototypeOf(
        anyNativeIterator.call(new Iterable())
      );
      if (
        IteratorPrototype$2 !== Object.prototype &&
        CurrentIteratorPrototype.next
      ) {
        // Set @@toStringTag to native iterators
        setToStringTag(CurrentIteratorPrototype, TO_STRING_TAG, true, true);
      }
    }

    // fix Array#{values, @@iterator}.name in V8 / FF
    if (DEFAULT == VALUES && nativeIterator && nativeIterator.name !== VALUES) {
      INCORRECT_VALUES_NAME = true;
      defaultIterator = function values() {
        return nativeIterator.call(this);
      };
    }

    // define iterator
    if (FORCED && IterablePrototype[ITERATOR$1] !== defaultIterator) {
      createNonEnumerableProperty(
        IterablePrototype,
        ITERATOR$1,
        defaultIterator
      );
    }

    // export additional methods
    if (DEFAULT) {
      methods = {
        values: getIterationMethod(VALUES),
        keys: IS_SET ? defaultIterator : getIterationMethod(KEYS),
        entries: getIterationMethod(ENTRIES)
      };
      if (FORCED)
        for (KEY in methods) {
          if (
            BUGGY_SAFARI_ITERATORS$1 ||
            INCORRECT_VALUES_NAME ||
            !(KEY in IterablePrototype)
          ) {
            redefine(IterablePrototype, KEY, methods[KEY]);
          }
        }
      else
        _export(
          {
            target: NAME,
            proto: true,
            forced: BUGGY_SAFARI_ITERATORS$1 || INCORRECT_VALUES_NAME
          },
          methods
        );
    }

    return methods;
  };

  var charAt = stringMultibyte.charAt;

  var STRING_ITERATOR = "String Iterator";
  var setInternalState = internalState.set;
  var getInternalState = internalState.getterFor(STRING_ITERATOR);

  // `String.prototype[@@iterator]` method
  // https://tc39.github.io/ecma262/#sec-string.prototype-@@iterator
  defineIterator(
    String,
    "String",
    function(iterated) {
      setInternalState(this, {
        type: STRING_ITERATOR,
        string: String(iterated),
        index: 0
      });
      // `%StringIteratorPrototype%.next` method
      // https://tc39.github.io/ecma262/#sec-%stringiteratorprototype%.next
    },
    function next() {
      var state = getInternalState(this);
      var string = state.string;
      var index = state.index;
      var point;
      if (index >= string.length) return { value: undefined, done: true };
      point = charAt(string, index);
      state.index += point.length;
      return { value: point, done: false };
    }
  );

  var ARRAY_ITERATOR = "Array Iterator";
  var setInternalState$1 = internalState.set;
  var getInternalState$1 = internalState.getterFor(ARRAY_ITERATOR);

  // `Array.prototype.entries` method
  // https://tc39.github.io/ecma262/#sec-array.prototype.entries
  // `Array.prototype.keys` method
  // https://tc39.github.io/ecma262/#sec-array.prototype.keys
  // `Array.prototype.values` method
  // https://tc39.github.io/ecma262/#sec-array.prototype.values
  // `Array.prototype[@@iterator]` method
  // https://tc39.github.io/ecma262/#sec-array.prototype-@@iterator
  // `CreateArrayIterator` internal method
  // https://tc39.github.io/ecma262/#sec-createarrayiterator
  var es_array_iterator = defineIterator(
    Array,
    "Array",
    function(iterated, kind) {
      setInternalState$1(this, {
        type: ARRAY_ITERATOR,
        target: toIndexedObject(iterated), // target
        index: 0, // next index
        kind: kind // kind
      });
      // `%ArrayIteratorPrototype%.next` method
      // https://tc39.github.io/ecma262/#sec-%arrayiteratorprototype%.next
    },
    function() {
      var state = getInternalState$1(this);
      var target = state.target;
      var kind = state.kind;
      var index = state.index++;
      if (!target || index >= target.length) {
        state.target = undefined;
        return { value: undefined, done: true };
      }
      if (kind == "keys") return { value: index, done: false };
      if (kind == "values") return { value: target[index], done: false };
      return { value: [index, target[index]], done: false };
    },
    "values"
  );

  // iterable DOM collections
  // flag - `iterable` interface - 'entries', 'keys', 'values', 'forEach' methods
  var domIterables = {
    CSSRuleList: 0,
    CSSStyleDeclaration: 0,
    CSSValueList: 0,
    ClientRectList: 0,
    DOMRectList: 0,
    DOMStringList: 0,
    DOMTokenList: 1,
    DataTransferItemList: 0,
    FileList: 0,
    HTMLAllCollection: 0,
    HTMLCollection: 0,
    HTMLFormElement: 0,
    HTMLSelectElement: 0,
    MediaList: 0,
    MimeTypeArray: 0,
    NamedNodeMap: 0,
    NodeList: 1,
    PaintRequestList: 0,
    Plugin: 0,
    PluginArray: 0,
    SVGLengthList: 0,
    SVGNumberList: 0,
    SVGPathSegList: 0,
    SVGPointList: 0,
    SVGStringList: 0,
    SVGTransformList: 0,
    SourceBufferList: 0,
    StyleSheetList: 0,
    TextTrackCueList: 0,
    TextTrackList: 0,
    TouchList: 0
  };

  var TO_STRING_TAG$3 = wellKnownSymbol("toStringTag");

  for (var COLLECTION_NAME in domIterables) {
    var Collection = global_1[COLLECTION_NAME];
    var CollectionPrototype = Collection && Collection.prototype;
    if (
      CollectionPrototype &&
      classof(CollectionPrototype) !== TO_STRING_TAG$3
    ) {
      createNonEnumerableProperty(
        CollectionPrototype,
        TO_STRING_TAG$3,
        COLLECTION_NAME
      );
    }
  }

  var iterator = wellKnownSymbolWrapped.f("iterator");

  var iterator$1 = iterator;

  var iterator$2 = iterator$1;

  // `IsArray` abstract operation
  // https://tc39.github.io/ecma262/#sec-isarray
  var isArray =
    Array.isArray ||
    function isArray(arg) {
      return classofRaw(arg) == "Array";
    };

  var createProperty = function(object, key, value) {
    var propertyKey = toPrimitive(key);
    if (propertyKey in object)
      objectDefineProperty.f(
        object,
        propertyKey,
        createPropertyDescriptor(0, value)
      );
    else object[propertyKey] = value;
  };

  var SPECIES = wellKnownSymbol("species");

  // `ArraySpeciesCreate` abstract operation
  // https://tc39.github.io/ecma262/#sec-arrayspeciescreate
  var arraySpeciesCreate = function(originalArray, length) {
    var C;
    if (isArray(originalArray)) {
      C = originalArray.constructor;
      // cross-realm fallback
      if (typeof C == "function" && (C === Array || isArray(C.prototype)))
        C = undefined;
      else if (isObject(C)) {
        C = C[SPECIES];
        if (C === null) C = undefined;
      }
    }
    return new (C === undefined ? Array : C)(length === 0 ? 0 : length);
  };

  var engineUserAgent = getBuiltIn("navigator", "userAgent") || "";

  var process = global_1.process;
  var versions = process && process.versions;
  var v8 = versions && versions.v8;
  var match, version;

  if (v8) {
    match = v8.split(".");
    version = match[0] + match[1];
  } else if (engineUserAgent) {
    match = engineUserAgent.match(/Edge\/(\d+)/);
    if (!match || match[1] >= 74) {
      match = engineUserAgent.match(/Chrome\/(\d+)/);
      if (match) version = match[1];
    }
  }

  var engineV8Version = version && +version;

  var SPECIES$1 = wellKnownSymbol("species");

  var arrayMethodHasSpeciesSupport = function(METHOD_NAME) {
    // We can't use this feature detection in V8 since it causes
    // deoptimization and serious performance degradation
    // https://github.com/zloirock/core-js/issues/677
    return (
      engineV8Version >= 51 ||
      !fails(function() {
        var array = [];
        var constructor = (array.constructor = {});
        constructor[SPECIES$1] = function() {
          return { foo: 1 };
        };
        return array[METHOD_NAME](Boolean).foo !== 1;
      })
    );
  };

  var IS_CONCAT_SPREADABLE = wellKnownSymbol("isConcatSpreadable");
  var MAX_SAFE_INTEGER = 0x1fffffffffffff;
  var MAXIMUM_ALLOWED_INDEX_EXCEEDED = "Maximum allowed index exceeded";

  // We can't use this feature detection in V8 since it causes
  // deoptimization and serious performance degradation
  // https://github.com/zloirock/core-js/issues/679
  var IS_CONCAT_SPREADABLE_SUPPORT =
    engineV8Version >= 51 ||
    !fails(function() {
      var array = [];
      array[IS_CONCAT_SPREADABLE] = false;
      return array.concat()[0] !== array;
    });

  var SPECIES_SUPPORT = arrayMethodHasSpeciesSupport("concat");

  var isConcatSpreadable = function(O) {
    if (!isObject(O)) return false;
    var spreadable = O[IS_CONCAT_SPREADABLE];
    return spreadable !== undefined ? !!spreadable : isArray(O);
  };

  var FORCED$1 = !IS_CONCAT_SPREADABLE_SUPPORT || !SPECIES_SUPPORT;

  // `Array.prototype.concat` method
  // https://tc39.github.io/ecma262/#sec-array.prototype.concat
  // with adding support of @@isConcatSpreadable and @@species
  _export(
    { target: "Array", proto: true, forced: FORCED$1 },
    {
      concat: function concat(arg) {
        // eslint-disable-line no-unused-vars
        var O = toObject(this);
        var A = arraySpeciesCreate(O, 0);
        var n = 0;
        var i, k, length, len, E;
        for (i = -1, length = arguments.length; i < length; i++) {
          E = i === -1 ? O : arguments[i];
          if (isConcatSpreadable(E)) {
            len = toLength(E.length);
            if (n + len > MAX_SAFE_INTEGER)
              throw TypeError(MAXIMUM_ALLOWED_INDEX_EXCEEDED);
            for (k = 0; k < len; k++, n++)
              if (k in E) createProperty(A, n, E[k]);
          } else {
            if (n >= MAX_SAFE_INTEGER)
              throw TypeError(MAXIMUM_ALLOWED_INDEX_EXCEEDED);
            createProperty(A, n++, E);
          }
        }
        A.length = n;
        return A;
      }
    }
  );

  var hiddenKeys$1 = enumBugKeys.concat("length", "prototype");

  // `Object.getOwnPropertyNames` method
  // https://tc39.github.io/ecma262/#sec-object.getownpropertynames
  var f$4 =
    Object.getOwnPropertyNames ||
    function getOwnPropertyNames(O) {
      return objectKeysInternal(O, hiddenKeys$1);
    };

  var objectGetOwnPropertyNames = {
    f: f$4
  };

  var nativeGetOwnPropertyNames = objectGetOwnPropertyNames.f;

  var toString$1 = {}.toString;

  var windowNames =
    typeof window == "object" && window && Object.getOwnPropertyNames
      ? Object.getOwnPropertyNames(window)
      : [];

  var getWindowNames = function(it) {
    try {
      return nativeGetOwnPropertyNames(it);
    } catch (error) {
      return windowNames.slice();
    }
  };

  // fallback for IE11 buggy Object.getOwnPropertyNames with iframe and window
  var f$5 = function getOwnPropertyNames(it) {
    return windowNames && toString$1.call(it) == "[object Window]"
      ? getWindowNames(it)
      : nativeGetOwnPropertyNames(toIndexedObject(it));
  };

  var objectGetOwnPropertyNamesExternal = {
    f: f$5
  };

  var f$6 = Object.getOwnPropertySymbols;

  var objectGetOwnPropertySymbols = {
    f: f$6
  };

  var push = [].push;

  // `Array.prototype.{ forEach, map, filter, some, every, find, findIndex }` methods implementation
  var createMethod$2 = function(TYPE) {
    var IS_MAP = TYPE == 1;
    var IS_FILTER = TYPE == 2;
    var IS_SOME = TYPE == 3;
    var IS_EVERY = TYPE == 4;
    var IS_FIND_INDEX = TYPE == 6;
    var NO_HOLES = TYPE == 5 || IS_FIND_INDEX;
    return function($this, callbackfn, that, specificCreate) {
      var O = toObject($this);
      var self = indexedObject(O);
      var boundFunction = functionBindContext(callbackfn, that, 3);
      var length = toLength(self.length);
      var index = 0;
      var create = specificCreate || arraySpeciesCreate;
      var target = IS_MAP
        ? create($this, length)
        : IS_FILTER
        ? create($this, 0)
        : undefined;
      var value, result;
      for (; length > index; index++)
        if (NO_HOLES || index in self) {
          value = self[index];
          result = boundFunction(value, index, O);
          if (TYPE) {
            if (IS_MAP) target[index] = result;
            // map
            else if (result)
              switch (TYPE) {
                case 3:
                  return true; // some
                case 5:
                  return value; // find
                case 6:
                  return index; // findIndex
                case 2:
                  push.call(target, value); // filter
              }
            else if (IS_EVERY) return false; // every
          }
        }
      return IS_FIND_INDEX ? -1 : IS_SOME || IS_EVERY ? IS_EVERY : target;
    };
  };

  var arrayIteration = {
    // `Array.prototype.forEach` method
    // https://tc39.github.io/ecma262/#sec-array.prototype.foreach
    forEach: createMethod$2(0),
    // `Array.prototype.map` method
    // https://tc39.github.io/ecma262/#sec-array.prototype.map
    map: createMethod$2(1),
    // `Array.prototype.filter` method
    // https://tc39.github.io/ecma262/#sec-array.prototype.filter
    filter: createMethod$2(2),
    // `Array.prototype.some` method
    // https://tc39.github.io/ecma262/#sec-array.prototype.some
    some: createMethod$2(3),
    // `Array.prototype.every` method
    // https://tc39.github.io/ecma262/#sec-array.prototype.every
    every: createMethod$2(4),
    // `Array.prototype.find` method
    // https://tc39.github.io/ecma262/#sec-array.prototype.find
    find: createMethod$2(5),
    // `Array.prototype.findIndex` method
    // https://tc39.github.io/ecma262/#sec-array.prototype.findIndex
    findIndex: createMethod$2(6)
  };

  var $forEach = arrayIteration.forEach;

  var HIDDEN = sharedKey("hidden");
  var SYMBOL = "Symbol";
  var PROTOTYPE$1 = "prototype";
  var TO_PRIMITIVE = wellKnownSymbol("toPrimitive");
  var setInternalState$2 = internalState.set;
  var getInternalState$2 = internalState.getterFor(SYMBOL);
  var ObjectPrototype$1 = Object[PROTOTYPE$1];
  var $Symbol = global_1.Symbol;
  var $stringify = getBuiltIn("JSON", "stringify");
  var nativeGetOwnPropertyDescriptor$1 = objectGetOwnPropertyDescriptor.f;
  var nativeDefineProperty$1 = objectDefineProperty.f;
  var nativeGetOwnPropertyNames$1 = objectGetOwnPropertyNamesExternal.f;
  var nativePropertyIsEnumerable$1 = objectPropertyIsEnumerable.f;
  var AllSymbols = shared("symbols");
  var ObjectPrototypeSymbols = shared("op-symbols");
  var StringToSymbolRegistry = shared("string-to-symbol-registry");
  var SymbolToStringRegistry = shared("symbol-to-string-registry");
  var WellKnownSymbolsStore$1 = shared("wks");
  var QObject = global_1.QObject;
  // Don't use setters in Qt Script, https://github.com/zloirock/core-js/issues/173
  var USE_SETTER =
    !QObject || !QObject[PROTOTYPE$1] || !QObject[PROTOTYPE$1].findChild;

  // fallback for old Android, https://code.google.com/p/v8/issues/detail?id=687
  var setSymbolDescriptor =
    descriptors &&
    fails(function() {
      return (
        objectCreate(
          nativeDefineProperty$1({}, "a", {
            get: function() {
              return nativeDefineProperty$1(this, "a", { value: 7 }).a;
            }
          })
        ).a != 7
      );
    })
      ? function(O, P, Attributes) {
          var ObjectPrototypeDescriptor = nativeGetOwnPropertyDescriptor$1(
            ObjectPrototype$1,
            P
          );
          if (ObjectPrototypeDescriptor) delete ObjectPrototype$1[P];
          nativeDefineProperty$1(O, P, Attributes);
          if (ObjectPrototypeDescriptor && O !== ObjectPrototype$1) {
            nativeDefineProperty$1(
              ObjectPrototype$1,
              P,
              ObjectPrototypeDescriptor
            );
          }
        }
      : nativeDefineProperty$1;

  var wrap = function(tag, description) {
    var symbol = (AllSymbols[tag] = objectCreate($Symbol[PROTOTYPE$1]));
    setInternalState$2(symbol, {
      type: SYMBOL,
      tag: tag,
      description: description
    });
    if (!descriptors) symbol.description = description;
    return symbol;
  };

  var isSymbol = useSymbolAsUid
    ? function(it) {
        return typeof it == "symbol";
      }
    : function(it) {
        return Object(it) instanceof $Symbol;
      };

  var $defineProperty = function defineProperty(O, P, Attributes) {
    if (O === ObjectPrototype$1)
      $defineProperty(ObjectPrototypeSymbols, P, Attributes);
    anObject(O);
    var key = toPrimitive(P, true);
    anObject(Attributes);
    if (has(AllSymbols, key)) {
      if (!Attributes.enumerable) {
        if (!has(O, HIDDEN))
          nativeDefineProperty$1(O, HIDDEN, createPropertyDescriptor(1, {}));
        O[HIDDEN][key] = true;
      } else {
        if (has(O, HIDDEN) && O[HIDDEN][key]) O[HIDDEN][key] = false;
        Attributes = objectCreate(Attributes, {
          enumerable: createPropertyDescriptor(0, false)
        });
      }
      return setSymbolDescriptor(O, key, Attributes);
    }
    return nativeDefineProperty$1(O, key, Attributes);
  };

  var $defineProperties = function defineProperties(O, Properties) {
    anObject(O);
    var properties = toIndexedObject(Properties);
    var keys = objectKeys(properties).concat(
      $getOwnPropertySymbols(properties)
    );
    $forEach(keys, function(key) {
      if (!descriptors || $propertyIsEnumerable.call(properties, key))
        $defineProperty(O, key, properties[key]);
    });
    return O;
  };

  var $create = function create(O, Properties) {
    return Properties === undefined
      ? objectCreate(O)
      : $defineProperties(objectCreate(O), Properties);
  };

  var $propertyIsEnumerable = function propertyIsEnumerable(V) {
    var P = toPrimitive(V, true);
    var enumerable = nativePropertyIsEnumerable$1.call(this, P);
    if (
      this === ObjectPrototype$1 &&
      has(AllSymbols, P) &&
      !has(ObjectPrototypeSymbols, P)
    )
      return false;
    return enumerable ||
      !has(this, P) ||
      !has(AllSymbols, P) ||
      (has(this, HIDDEN) && this[HIDDEN][P])
      ? enumerable
      : true;
  };

  var $getOwnPropertyDescriptor = function getOwnPropertyDescriptor(O, P) {
    var it = toIndexedObject(O);
    var key = toPrimitive(P, true);
    if (
      it === ObjectPrototype$1 &&
      has(AllSymbols, key) &&
      !has(ObjectPrototypeSymbols, key)
    )
      return;
    var descriptor = nativeGetOwnPropertyDescriptor$1(it, key);
    if (
      descriptor &&
      has(AllSymbols, key) &&
      !(has(it, HIDDEN) && it[HIDDEN][key])
    ) {
      descriptor.enumerable = true;
    }
    return descriptor;
  };

  var $getOwnPropertyNames = function getOwnPropertyNames(O) {
    var names = nativeGetOwnPropertyNames$1(toIndexedObject(O));
    var result = [];
    $forEach(names, function(key) {
      if (!has(AllSymbols, key) && !has(hiddenKeys, key)) result.push(key);
    });
    return result;
  };

  var $getOwnPropertySymbols = function getOwnPropertySymbols(O) {
    var IS_OBJECT_PROTOTYPE = O === ObjectPrototype$1;
    var names = nativeGetOwnPropertyNames$1(
      IS_OBJECT_PROTOTYPE ? ObjectPrototypeSymbols : toIndexedObject(O)
    );
    var result = [];
    $forEach(names, function(key) {
      if (
        has(AllSymbols, key) &&
        (!IS_OBJECT_PROTOTYPE || has(ObjectPrototype$1, key))
      ) {
        result.push(AllSymbols[key]);
      }
    });
    return result;
  };

  // `Symbol` constructor
  // https://tc39.github.io/ecma262/#sec-symbol-constructor
  if (!nativeSymbol) {
    $Symbol = function Symbol() {
      if (this instanceof $Symbol)
        throw TypeError("Symbol is not a constructor");
      var description =
        !arguments.length || arguments[0] === undefined
          ? undefined
          : String(arguments[0]);
      var tag = uid(description);
      var setter = function(value) {
        if (this === ObjectPrototype$1)
          setter.call(ObjectPrototypeSymbols, value);
        if (has(this, HIDDEN) && has(this[HIDDEN], tag))
          this[HIDDEN][tag] = false;
        setSymbolDescriptor(this, tag, createPropertyDescriptor(1, value));
      };
      if (descriptors && USE_SETTER)
        setSymbolDescriptor(ObjectPrototype$1, tag, {
          configurable: true,
          set: setter
        });
      return wrap(tag, description);
    };

    redefine($Symbol[PROTOTYPE$1], "toString", function toString() {
      return getInternalState$2(this).tag;
    });

    redefine($Symbol, "withoutSetter", function(description) {
      return wrap(uid(description), description);
    });

    objectPropertyIsEnumerable.f = $propertyIsEnumerable;
    objectDefineProperty.f = $defineProperty;
    objectGetOwnPropertyDescriptor.f = $getOwnPropertyDescriptor;
    objectGetOwnPropertyNames.f = objectGetOwnPropertyNamesExternal.f = $getOwnPropertyNames;
    objectGetOwnPropertySymbols.f = $getOwnPropertySymbols;

    wellKnownSymbolWrapped.f = function(name) {
      return wrap(wellKnownSymbol(name), name);
    };

    if (descriptors) {
      // https://github.com/tc39/proposal-Symbol-description
      nativeDefineProperty$1($Symbol[PROTOTYPE$1], "description", {
        configurable: true,
        get: function description() {
          return getInternalState$2(this).description;
        }
      });
    }
  }

  _export(
    { global: true, wrap: true, forced: !nativeSymbol, sham: !nativeSymbol },
    {
      Symbol: $Symbol
    }
  );

  $forEach(objectKeys(WellKnownSymbolsStore$1), function(name) {
    defineWellKnownSymbol(name);
  });

  _export(
    { target: SYMBOL, stat: true, forced: !nativeSymbol },
    {
      // `Symbol.for` method
      // https://tc39.github.io/ecma262/#sec-symbol.for
      for: function(key) {
        var string = String(key);
        if (has(StringToSymbolRegistry, string))
          return StringToSymbolRegistry[string];
        var symbol = $Symbol(string);
        StringToSymbolRegistry[string] = symbol;
        SymbolToStringRegistry[symbol] = string;
        return symbol;
      },
      // `Symbol.keyFor` method
      // https://tc39.github.io/ecma262/#sec-symbol.keyfor
      keyFor: function keyFor(sym) {
        if (!isSymbol(sym)) throw TypeError(sym + " is not a symbol");
        if (has(SymbolToStringRegistry, sym))
          return SymbolToStringRegistry[sym];
      },
      useSetter: function() {
        USE_SETTER = true;
      },
      useSimple: function() {
        USE_SETTER = false;
      }
    }
  );

  _export(
    { target: "Object", stat: true, forced: !nativeSymbol, sham: !descriptors },
    {
      // `Object.create` method
      // https://tc39.github.io/ecma262/#sec-object.create
      create: $create,
      // `Object.defineProperty` method
      // https://tc39.github.io/ecma262/#sec-object.defineproperty
      defineProperty: $defineProperty,
      // `Object.defineProperties` method
      // https://tc39.github.io/ecma262/#sec-object.defineproperties
      defineProperties: $defineProperties,
      // `Object.getOwnPropertyDescriptor` method
      // https://tc39.github.io/ecma262/#sec-object.getownpropertydescriptors
      getOwnPropertyDescriptor: $getOwnPropertyDescriptor
    }
  );

  _export(
    { target: "Object", stat: true, forced: !nativeSymbol },
    {
      // `Object.getOwnPropertyNames` method
      // https://tc39.github.io/ecma262/#sec-object.getownpropertynames
      getOwnPropertyNames: $getOwnPropertyNames,
      // `Object.getOwnPropertySymbols` method
      // https://tc39.github.io/ecma262/#sec-object.getownpropertysymbols
      getOwnPropertySymbols: $getOwnPropertySymbols
    }
  );

  // Chrome 38 and 39 `Object.getOwnPropertySymbols` fails on primitives
  // https://bugs.chromium.org/p/v8/issues/detail?id=3443
  _export(
    {
      target: "Object",
      stat: true,
      forced: fails(function() {
        objectGetOwnPropertySymbols.f(1);
      })
    },
    {
      getOwnPropertySymbols: function getOwnPropertySymbols(it) {
        return objectGetOwnPropertySymbols.f(toObject(it));
      }
    }
  );

  // `JSON.stringify` method behavior with symbols
  // https://tc39.github.io/ecma262/#sec-json.stringify
  if ($stringify) {
    var FORCED_JSON_STRINGIFY =
      !nativeSymbol ||
      fails(function() {
        var symbol = $Symbol();
        // MS Edge converts symbol values to JSON as {}
        return (
          $stringify([symbol]) != "[null]" ||
          // WebKit converts symbol values to JSON as null
          $stringify({ a: symbol }) != "{}" ||
          // V8 throws on boxed symbols
          $stringify(Object(symbol)) != "{}"
        );
      });

    _export(
      { target: "JSON", stat: true, forced: FORCED_JSON_STRINGIFY },
      {
        // eslint-disable-next-line no-unused-vars
        stringify: function stringify(it, replacer, space) {
          var args = [it];
          var index = 1;
          var $replacer;
          while (arguments.length > index) args.push(arguments[index++]);
          $replacer = replacer;
          if ((!isObject(replacer) && it === undefined) || isSymbol(it)) return; // IE8 returns string on undefined
          if (!isArray(replacer))
            replacer = function(key, value) {
              if (typeof $replacer == "function")
                value = $replacer.call(this, key, value);
              if (!isSymbol(value)) return value;
            };
          args[1] = replacer;
          return $stringify.apply(null, args);
        }
      }
    );
  }

  // `Symbol.prototype[@@toPrimitive]` method
  // https://tc39.github.io/ecma262/#sec-symbol.prototype-@@toprimitive
  if (!$Symbol[PROTOTYPE$1][TO_PRIMITIVE]) {
    createNonEnumerableProperty(
      $Symbol[PROTOTYPE$1],
      TO_PRIMITIVE,
      $Symbol[PROTOTYPE$1].valueOf
    );
  }
  // `Symbol.prototype[@@toStringTag]` property
  // https://tc39.github.io/ecma262/#sec-symbol.prototype-@@tostringtag
  setToStringTag($Symbol, SYMBOL);

  hiddenKeys[HIDDEN] = true;

  // `Symbol.asyncIterator` well-known symbol
  // https://tc39.github.io/ecma262/#sec-symbol.asynciterator
  defineWellKnownSymbol("asyncIterator");

  // `Symbol.hasInstance` well-known symbol
  // https://tc39.github.io/ecma262/#sec-symbol.hasinstance
  defineWellKnownSymbol("hasInstance");

  // `Symbol.isConcatSpreadable` well-known symbol
  // https://tc39.github.io/ecma262/#sec-symbol.isconcatspreadable
  defineWellKnownSymbol("isConcatSpreadable");

  // `Symbol.match` well-known symbol
  // https://tc39.github.io/ecma262/#sec-symbol.match
  defineWellKnownSymbol("match");

  // `Symbol.matchAll` well-known symbol
  defineWellKnownSymbol("matchAll");

  // `Symbol.replace` well-known symbol
  // https://tc39.github.io/ecma262/#sec-symbol.replace
  defineWellKnownSymbol("replace");

  // `Symbol.search` well-known symbol
  // https://tc39.github.io/ecma262/#sec-symbol.search
  defineWellKnownSymbol("search");

  // `Symbol.species` well-known symbol
  // https://tc39.github.io/ecma262/#sec-symbol.species
  defineWellKnownSymbol("species");

  // `Symbol.split` well-known symbol
  // https://tc39.github.io/ecma262/#sec-symbol.split
  defineWellKnownSymbol("split");

  // `Symbol.toPrimitive` well-known symbol
  // https://tc39.github.io/ecma262/#sec-symbol.toprimitive
  defineWellKnownSymbol("toPrimitive");

  // `Symbol.toStringTag` well-known symbol
  // https://tc39.github.io/ecma262/#sec-symbol.tostringtag
  defineWellKnownSymbol("toStringTag");

  // `Symbol.unscopables` well-known symbol
  // https://tc39.github.io/ecma262/#sec-symbol.unscopables
  defineWellKnownSymbol("unscopables");

  // Math[@@toStringTag] property
  // https://tc39.github.io/ecma262/#sec-math-@@tostringtag
  setToStringTag(Math, "Math", true);

  // JSON[@@toStringTag] property
  // https://tc39.github.io/ecma262/#sec-json-@@tostringtag
  setToStringTag(global_1.JSON, "JSON", true);

  var symbol = path.Symbol;

  // `Symbol.asyncDispose` well-known symbol
  // https://github.com/tc39/proposal-using-statement
  defineWellKnownSymbol("asyncDispose");

  // `Symbol.dispose` well-known symbol
  // https://github.com/tc39/proposal-using-statement
  defineWellKnownSymbol("dispose");

  // `Symbol.observable` well-known symbol
  // https://github.com/tc39/proposal-observable
  defineWellKnownSymbol("observable");

  // `Symbol.patternMatch` well-known symbol
  // https://github.com/tc39/proposal-pattern-matching
  defineWellKnownSymbol("patternMatch");

  // TODO: remove from `core-js@4`

  defineWellKnownSymbol("replaceAll");

  // TODO: Remove from `core-js@4`

  var symbol$1 = symbol;

  var symbol$2 = symbol$1;

  var _typeof_1 = createCommonjsModule(function(module) {
    function _typeof(obj) {
      "@babel/helpers - typeof";

      if (typeof symbol$2 === "function" && typeof iterator$2 === "symbol") {
        module.exports = _typeof = function _typeof(obj) {
          return typeof obj;
        };
      } else {
        module.exports = _typeof = function _typeof(obj) {
          return obj &&
            typeof symbol$2 === "function" &&
            obj.constructor === symbol$2 &&
            obj !== symbol$2.prototype
            ? "symbol"
            : typeof obj;
        };
      }

      return _typeof(obj);
    }

    module.exports = _typeof;
  });

  function _assertThisInitialized(self) {
    if (self === void 0) {
      throw new ReferenceError(
        "this hasn't been initialised - super() hasn't been called"
      );
    }

    return self;
  }

  var assertThisInitialized = _assertThisInitialized;

  function _possibleConstructorReturn(self, call) {
    if (call && (_typeof_1(call) === "object" || typeof call === "function")) {
      return call;
    }

    return assertThisInitialized(self);
  }

  var possibleConstructorReturn = _possibleConstructorReturn;

  var FAILS_ON_PRIMITIVES = fails(function() {
    objectGetPrototypeOf(1);
  });

  // `Object.getPrototypeOf` method
  // https://tc39.github.io/ecma262/#sec-object.getprototypeof
  _export(
    {
      target: "Object",
      stat: true,
      forced: FAILS_ON_PRIMITIVES,
      sham: !correctPrototypeGetter
    },
    {
      getPrototypeOf: function getPrototypeOf(it) {
        return objectGetPrototypeOf(toObject(it));
      }
    }
  );

  var getPrototypeOf = path.Object.getPrototypeOf;

  var getPrototypeOf$1 = getPrototypeOf;

  var getPrototypeOf$2 = getPrototypeOf$1;

  var getPrototypeOf$3 = createCommonjsModule(function(module) {
    function _getPrototypeOf(o) {
      module.exports = _getPrototypeOf = setPrototypeOf$2
        ? getPrototypeOf$2
        : function _getPrototypeOf(o) {
            return o.__proto__ || getPrototypeOf$2(o);
          };
      return _getPrototypeOf(o);
    }

    module.exports = _getPrototypeOf;
  });

  var defineProperty$4 = defineProperty_1;

  var defineProperty$5 = defineProperty$4;

  // `Object.defineProperties` method
  // https://tc39.github.io/ecma262/#sec-object.defineproperties
  _export(
    { target: "Object", stat: true, forced: !descriptors, sham: !descriptors },
    {
      defineProperties: objectDefineProperties
    }
  );

  var defineProperties_1 = createCommonjsModule(function(module) {
    var Object = path.Object;

    var defineProperties = (module.exports = function defineProperties(T, D) {
      return Object.defineProperties(T, D);
    });

    if (Object.defineProperties.sham) defineProperties.sham = true;
  });

  var defineProperties = defineProperties_1;

  var defineProperties$1 = defineProperties;

  // all object keys, includes non-enumerable and symbols
  var ownKeys =
    getBuiltIn("Reflect", "ownKeys") ||
    function ownKeys(it) {
      var keys = objectGetOwnPropertyNames.f(anObject(it));
      var getOwnPropertySymbols = objectGetOwnPropertySymbols.f;
      return getOwnPropertySymbols
        ? keys.concat(getOwnPropertySymbols(it))
        : keys;
    };

  // `Object.getOwnPropertyDescriptors` method
  // https://tc39.github.io/ecma262/#sec-object.getownpropertydescriptors
  _export(
    { target: "Object", stat: true, sham: !descriptors },
    {
      getOwnPropertyDescriptors: function getOwnPropertyDescriptors(object) {
        var O = toIndexedObject(object);
        var getOwnPropertyDescriptor = objectGetOwnPropertyDescriptor.f;
        var keys = ownKeys(O);
        var result = {};
        var index = 0;
        var key, descriptor;
        while (keys.length > index) {
          descriptor = getOwnPropertyDescriptor(O, (key = keys[index++]));
          if (descriptor !== undefined) createProperty(result, key, descriptor);
        }
        return result;
      }
    }
  );

  var getOwnPropertyDescriptors = path.Object.getOwnPropertyDescriptors;

  var getOwnPropertyDescriptors$1 = getOwnPropertyDescriptors;

  var getOwnPropertyDescriptors$2 = getOwnPropertyDescriptors$1;

  var arrayMethodIsStrict = function(METHOD_NAME, argument) {
    var method = [][METHOD_NAME];
    return (
      !!method &&
      fails(function() {
        // eslint-disable-next-line no-useless-call,no-throw-literal
        method.call(
          null,
          argument ||
            function() {
              throw 1;
            },
          1
        );
      })
    );
  };

  var defineProperty$6 = Object.defineProperty;
  var cache = {};

  var thrower = function(it) {
    throw it;
  };

  var arrayMethodUsesToLength = function(METHOD_NAME, options) {
    if (has(cache, METHOD_NAME)) return cache[METHOD_NAME];
    if (!options) options = {};
    var method = [][METHOD_NAME];
    var ACCESSORS = has(options, "ACCESSORS") ? options.ACCESSORS : false;
    var argument0 = has(options, 0) ? options[0] : thrower;
    var argument1 = has(options, 1) ? options[1] : undefined;

    return (cache[METHOD_NAME] =
      !!method &&
      !fails(function() {
        if (ACCESSORS && !descriptors) return true;
        var O = { length: -1 };

        if (ACCESSORS)
          defineProperty$6(O, 1, { enumerable: true, get: thrower });
        else O[1] = 1;

        method.call(O, argument0, argument1);
      }));
  };

  var $forEach$1 = arrayIteration.forEach;

  var STRICT_METHOD = arrayMethodIsStrict("forEach");
  var USES_TO_LENGTH = arrayMethodUsesToLength("forEach");

  // `Array.prototype.forEach` method implementation
  // https://tc39.github.io/ecma262/#sec-array.prototype.foreach
  var arrayForEach =
    !STRICT_METHOD || !USES_TO_LENGTH
      ? function forEach(callbackfn /* , thisArg */) {
          return $forEach$1(
            this,
            callbackfn,
            arguments.length > 1 ? arguments[1] : undefined
          );
        }
      : [].forEach;

  // `Array.prototype.forEach` method
  // https://tc39.github.io/ecma262/#sec-array.prototype.foreach
  _export(
    { target: "Array", proto: true, forced: [].forEach != arrayForEach },
    {
      forEach: arrayForEach
    }
  );

  var entryVirtual = function(CONSTRUCTOR) {
    return path[CONSTRUCTOR + "Prototype"];
  };

  var forEach = entryVirtual("Array").forEach;

  var forEach$1 = forEach;

  var ArrayPrototype = Array.prototype;

  var DOMIterables = {
    DOMTokenList: true,
    NodeList: true
  };

  var forEach_1 = function(it) {
    var own = it.forEach;
    return it === ArrayPrototype ||
      (it instanceof Array && own === ArrayPrototype.forEach) ||
      // eslint-disable-next-line no-prototype-builtins
      DOMIterables.hasOwnProperty(classof(it))
      ? forEach$1
      : own;
  };

  var forEach$2 = forEach_1;

  var nativeGetOwnPropertyDescriptor$2 = objectGetOwnPropertyDescriptor.f;

  var FAILS_ON_PRIMITIVES$1 = fails(function() {
    nativeGetOwnPropertyDescriptor$2(1);
  });
  var FORCED$2 = !descriptors || FAILS_ON_PRIMITIVES$1;

  // `Object.getOwnPropertyDescriptor` method
  // https://tc39.github.io/ecma262/#sec-object.getownpropertydescriptor
  _export(
    { target: "Object", stat: true, forced: FORCED$2, sham: !descriptors },
    {
      getOwnPropertyDescriptor: function getOwnPropertyDescriptor(it, key) {
        return nativeGetOwnPropertyDescriptor$2(toIndexedObject(it), key);
      }
    }
  );

  var getOwnPropertyDescriptor_1 = createCommonjsModule(function(module) {
    var Object = path.Object;

    var getOwnPropertyDescriptor = (module.exports = function getOwnPropertyDescriptor(
      it,
      key
    ) {
      return Object.getOwnPropertyDescriptor(it, key);
    });

    if (Object.getOwnPropertyDescriptor.sham)
      getOwnPropertyDescriptor.sham = true;
  });

  var getOwnPropertyDescriptor$2 = getOwnPropertyDescriptor_1;

  var getOwnPropertyDescriptor$3 = getOwnPropertyDescriptor$2;

  var $filter = arrayIteration.filter;

  var HAS_SPECIES_SUPPORT = arrayMethodHasSpeciesSupport("filter");
  // Edge 14- issue
  var USES_TO_LENGTH$1 = arrayMethodUsesToLength("filter");

  // `Array.prototype.filter` method
  // https://tc39.github.io/ecma262/#sec-array.prototype.filter
  // with adding support of @@species
  _export(
    {
      target: "Array",
      proto: true,
      forced: !HAS_SPECIES_SUPPORT || !USES_TO_LENGTH$1
    },
    {
      filter: function filter(callbackfn /* , thisArg */) {
        return $filter(
          this,
          callbackfn,
          arguments.length > 1 ? arguments[1] : undefined
        );
      }
    }
  );

  var filter = entryVirtual("Array").filter;

  var ArrayPrototype$1 = Array.prototype;

  var filter_1 = function(it) {
    var own = it.filter;
    return it === ArrayPrototype$1 ||
      (it instanceof Array && own === ArrayPrototype$1.filter)
      ? filter
      : own;
  };

  var filter$1 = filter_1;

  var filter$2 = filter$1;

  var getOwnPropertySymbols = path.Object.getOwnPropertySymbols;

  var getOwnPropertySymbols$1 = getOwnPropertySymbols;

  var getOwnPropertySymbols$2 = getOwnPropertySymbols$1;

  var FAILS_ON_PRIMITIVES$2 = fails(function() {
    objectKeys(1);
  });

  // `Object.keys` method
  // https://tc39.github.io/ecma262/#sec-object.keys
  _export(
    { target: "Object", stat: true, forced: FAILS_ON_PRIMITIVES$2 },
    {
      keys: function keys(it) {
        return objectKeys(toObject(it));
      }
    }
  );

  var keys$1 = path.Object.keys;

  var keys$2 = keys$1;

  var keys$3 = keys$2;

  var concat = entryVirtual("Array").concat;

  var ArrayPrototype$2 = Array.prototype;

  var concat_1 = function(it) {
    var own = it.concat;
    return it === ArrayPrototype$2 ||
      (it instanceof Array && own === ArrayPrototype$2.concat)
      ? concat
      : own;
  };

  var concat$1 = concat_1;

  var concat$2 = concat$1;

  function _defineProperty(obj, key, value) {
    if (key in obj) {
      defineProperty$1(obj, key, {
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

  var defineProperty$7 = _defineProperty;

  // `Array.prototype.{ reduce, reduceRight }` methods implementation
  var createMethod$3 = function(IS_RIGHT) {
    return function(that, callbackfn, argumentsLength, memo) {
      aFunction(callbackfn);
      var O = toObject(that);
      var self = indexedObject(O);
      var length = toLength(O.length);
      var index = IS_RIGHT ? length - 1 : 0;
      var i = IS_RIGHT ? -1 : 1;
      if (argumentsLength < 2)
        while (true) {
          if (index in self) {
            memo = self[index];
            index += i;
            break;
          }
          index += i;
          if (IS_RIGHT ? index < 0 : length <= index) {
            throw TypeError("Reduce of empty array with no initial value");
          }
        }
      for (; IS_RIGHT ? index >= 0 : length > index; index += i)
        if (index in self) {
          memo = callbackfn(memo, self[index], index, O);
        }
      return memo;
    };
  };

  var arrayReduce = {
    // `Array.prototype.reduce` method
    // https://tc39.github.io/ecma262/#sec-array.prototype.reduce
    left: createMethod$3(false),
    // `Array.prototype.reduceRight` method
    // https://tc39.github.io/ecma262/#sec-array.prototype.reduceright
    right: createMethod$3(true)
  };

  var $reduce = arrayReduce.left;

  var STRICT_METHOD$1 = arrayMethodIsStrict("reduce");
  var USES_TO_LENGTH$2 = arrayMethodUsesToLength("reduce", { 1: 0 });

  // `Array.prototype.reduce` method
  // https://tc39.github.io/ecma262/#sec-array.prototype.reduce
  _export(
    {
      target: "Array",
      proto: true,
      forced: !STRICT_METHOD$1 || !USES_TO_LENGTH$2
    },
    {
      reduce: function reduce(callbackfn /* , initialValue */) {
        return $reduce(
          this,
          callbackfn,
          arguments.length,
          arguments.length > 1 ? arguments[1] : undefined
        );
      }
    }
  );

  var reduce = entryVirtual("Array").reduce;

  var ArrayPrototype$3 = Array.prototype;

  var reduce_1 = function(it) {
    var own = it.reduce;
    return it === ArrayPrototype$3 ||
      (it instanceof Array && own === ArrayPrototype$3.reduce)
      ? reduce
      : own;
  };

  var reduce$1 = reduce_1;

  var reduce$2 = reduce$1;

  var nativeAssign = Object.assign;
  var defineProperty$8 = Object.defineProperty;

  // `Object.assign` method
  // https://tc39.github.io/ecma262/#sec-object.assign
  var objectAssign =
    !nativeAssign ||
    fails(function() {
      // should have correct order of operations (Edge bug)
      if (
        descriptors &&
        nativeAssign(
          { b: 1 },
          nativeAssign(
            defineProperty$8({}, "a", {
              enumerable: true,
              get: function() {
                defineProperty$8(this, "b", {
                  value: 3,
                  enumerable: false
                });
              }
            }),
            { b: 2 }
          )
        ).b !== 1
      )
        return true;
      // should work with symbols and should have deterministic property order (V8 bug)
      var A = {};
      var B = {};
      // eslint-disable-next-line no-undef
      var symbol = Symbol();
      var alphabet = "abcdefghijklmnopqrst";
      A[symbol] = 7;
      alphabet.split("").forEach(function(chr) {
        B[chr] = chr;
      });
      return (
        nativeAssign({}, A)[symbol] != 7 ||
        objectKeys(nativeAssign({}, B)).join("") != alphabet
      );
    })
      ? function assign(target, source) {
          // eslint-disable-line no-unused-vars
          var T = toObject(target);
          var argumentsLength = arguments.length;
          var index = 1;
          var getOwnPropertySymbols = objectGetOwnPropertySymbols.f;
          var propertyIsEnumerable = objectPropertyIsEnumerable.f;
          while (argumentsLength > index) {
            var S = indexedObject(arguments[index++]);
            var keys = getOwnPropertySymbols
              ? objectKeys(S).concat(getOwnPropertySymbols(S))
              : objectKeys(S);
            var length = keys.length;
            var j = 0;
            var key;
            while (length > j) {
              key = keys[j++];
              if (!descriptors || propertyIsEnumerable.call(S, key))
                T[key] = S[key];
            }
          }
          return T;
        }
      : nativeAssign;

  // `Object.assign` method
  // https://tc39.github.io/ecma262/#sec-object.assign
  _export(
    { target: "Object", stat: true, forced: Object.assign !== objectAssign },
    {
      assign: objectAssign
    }
  );

  var assign = path.Object.assign;

  var assign$1 = assign;

  var assign$2 = assign$1;

  var freezing = !fails(function() {
    return Object.isExtensible(Object.preventExtensions({}));
  });

  var internalMetadata = createCommonjsModule(function(module) {
    var defineProperty = objectDefineProperty.f;

    var METADATA = uid("meta");
    var id = 0;

    var isExtensible =
      Object.isExtensible ||
      function() {
        return true;
      };

    var setMetadata = function(it) {
      defineProperty(it, METADATA, {
        value: {
          objectID: "O" + ++id, // object ID
          weakData: {} // weak collections IDs
        }
      });
    };

    var fastKey = function(it, create) {
      // return a primitive with prefix
      if (!isObject(it))
        return typeof it == "symbol"
          ? it
          : (typeof it == "string" ? "S" : "P") + it;
      if (!has(it, METADATA)) {
        // can't set metadata to uncaught frozen object
        if (!isExtensible(it)) return "F";
        // not necessary to add metadata
        if (!create) return "E";
        // add missing metadata
        setMetadata(it);
        // return object ID
      }
      return it[METADATA].objectID;
    };

    var getWeakData = function(it, create) {
      if (!has(it, METADATA)) {
        // can't set metadata to uncaught frozen object
        if (!isExtensible(it)) return true;
        // not necessary to add metadata
        if (!create) return false;
        // add missing metadata
        setMetadata(it);
        // return the store of weak collections IDs
      }
      return it[METADATA].weakData;
    };

    // add metadata on freeze-family methods calling
    var onFreeze = function(it) {
      if (freezing && meta.REQUIRED && isExtensible(it) && !has(it, METADATA))
        setMetadata(it);
      return it;
    };

    var meta = (module.exports = {
      REQUIRED: false,
      fastKey: fastKey,
      getWeakData: getWeakData,
      onFreeze: onFreeze
    });

    hiddenKeys[METADATA] = true;
  });
  var internalMetadata_1 = internalMetadata.REQUIRED;
  var internalMetadata_2 = internalMetadata.fastKey;
  var internalMetadata_3 = internalMetadata.getWeakData;
  var internalMetadata_4 = internalMetadata.onFreeze;

  var onFreeze = internalMetadata.onFreeze;

  var nativeFreeze = Object.freeze;
  var FAILS_ON_PRIMITIVES$3 = fails(function() {
    nativeFreeze(1);
  });

  // `Object.freeze` method
  // https://tc39.github.io/ecma262/#sec-object.freeze
  _export(
    {
      target: "Object",
      stat: true,
      forced: FAILS_ON_PRIMITIVES$3,
      sham: !freezing
    },
    {
      freeze: function freeze(it) {
        return nativeFreeze && isObject(it) ? nativeFreeze(onFreeze(it)) : it;
      }
    }
  );

  var freeze = path.Object.freeze;

  var freeze$1 = freeze;

  var freeze$2 = freeze$1;

  var $every = arrayIteration.every;

  var STRICT_METHOD$2 = arrayMethodIsStrict("every");
  var USES_TO_LENGTH$3 = arrayMethodUsesToLength("every");

  // `Array.prototype.every` method
  // https://tc39.github.io/ecma262/#sec-array.prototype.every
  _export(
    {
      target: "Array",
      proto: true,
      forced: !STRICT_METHOD$2 || !USES_TO_LENGTH$3
    },
    {
      every: function every(callbackfn /* , thisArg */) {
        return $every(
          this,
          callbackfn,
          arguments.length > 1 ? arguments[1] : undefined
        );
      }
    }
  );

  var every = entryVirtual("Array").every;

  var ArrayPrototype$4 = Array.prototype;

  var every_1 = function(it) {
    var own = it.every;
    return it === ArrayPrototype$4 ||
      (it instanceof Array && own === ArrayPrototype$4.every)
      ? every
      : own;
  };

  var every$1 = every_1;

  var every$2 = every$1;

  var entries = entryVirtual("Array").entries;

  var entries$1 = entries;

  var ArrayPrototype$5 = Array.prototype;

  var DOMIterables$1 = {
    DOMTokenList: true,
    NodeList: true
  };

  var entries_1 = function(it) {
    var own = it.entries;
    return it === ArrayPrototype$5 ||
      (it instanceof Array && own === ArrayPrototype$5.entries) ||
      // eslint-disable-next-line no-prototype-builtins
      DOMIterables$1.hasOwnProperty(classof(it))
      ? entries$1
      : own;
  };

  var entries$2 = entries_1;

  var setPrototypeOf$4 = setPrototypeOf;

  var setPrototypeOf$5 = setPrototypeOf$4;

  var create$3 = create;

  var create$4 = create$3;

  var keys$4 = entryVirtual("Array").keys;

  var keys$5 = keys$4;

  var ArrayPrototype$6 = Array.prototype;

  var DOMIterables$2 = {
    DOMTokenList: true,
    NodeList: true
  };

  var keys_1 = function(it) {
    var own = it.keys;
    return it === ArrayPrototype$6 ||
      (it instanceof Array && own === ArrayPrototype$6.keys) ||
      // eslint-disable-next-line no-prototype-builtins
      DOMIterables$2.hasOwnProperty(classof(it))
      ? keys$5
      : own;
  };

  var keys$6 = keys_1;

  var getPrototypeOf$4 = getPrototypeOf;

  var getPrototypeOf$5 = getPrototypeOf$4;

  var nativeGetOwnPropertyNames$2 = objectGetOwnPropertyNamesExternal.f;

  var FAILS_ON_PRIMITIVES$4 = fails(function() {
    return !Object.getOwnPropertyNames(1);
  });

  // `Object.getOwnPropertyNames` method
  // https://tc39.github.io/ecma262/#sec-object.getownpropertynames
  _export(
    { target: "Object", stat: true, forced: FAILS_ON_PRIMITIVES$4 },
    {
      getOwnPropertyNames: nativeGetOwnPropertyNames$2
    }
  );

  var Object$2 = path.Object;

  var getOwnPropertyNames = function getOwnPropertyNames(it) {
    return Object$2.getOwnPropertyNames(it);
  };

  var getOwnPropertyNames$1 = getOwnPropertyNames;

  var getOwnPropertyNames$2 = getOwnPropertyNames$1;

  // a string of all valid unicode whitespaces
  // eslint-disable-next-line max-len
  var whitespaces =
    "\u0009\u000A\u000B\u000C\u000D\u0020\u00A0\u1680\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200A\u202F\u205F\u3000\u2028\u2029\uFEFF";

  var whitespace = "[" + whitespaces + "]";
  var ltrim = RegExp("^" + whitespace + whitespace + "*");
  var rtrim = RegExp(whitespace + whitespace + "*$");

  // `String.prototype.{ trim, trimStart, trimEnd, trimLeft, trimRight }` methods implementation
  var createMethod$4 = function(TYPE) {
    return function($this) {
      var string = String(requireObjectCoercible($this));
      if (TYPE & 1) string = string.replace(ltrim, "");
      if (TYPE & 2) string = string.replace(rtrim, "");
      return string;
    };
  };

  var stringTrim = {
    // `String.prototype.{ trimLeft, trimStart }` methods
    // https://tc39.github.io/ecma262/#sec-string.prototype.trimstart
    start: createMethod$4(1),
    // `String.prototype.{ trimRight, trimEnd }` methods
    // https://tc39.github.io/ecma262/#sec-string.prototype.trimend
    end: createMethod$4(2),
    // `String.prototype.trim` method
    // https://tc39.github.io/ecma262/#sec-string.prototype.trim
    trim: createMethod$4(3)
  };

  var trim = stringTrim.trim;

  var $parseFloat = global_1.parseFloat;
  var FORCED$3 = 1 / $parseFloat(whitespaces + "-0") !== -Infinity;

  // `parseFloat` method
  // https://tc39.github.io/ecma262/#sec-parsefloat-string
  var numberParseFloat = FORCED$3
    ? function parseFloat(string) {
        var trimmedString = trim(String(string));
        var result = $parseFloat(trimmedString);
        return result === 0 && trimmedString.charAt(0) == "-" ? -0 : result;
      }
    : $parseFloat;

  // `parseFloat` method
  // https://tc39.github.io/ecma262/#sec-parsefloat-string
  _export(
    { global: true, forced: parseFloat != numberParseFloat },
    {
      parseFloat: numberParseFloat
    }
  );

  var _parseFloat = path.parseFloat;

  var _parseFloat$1 = _parseFloat;

  var _parseFloat$2 = _parseFloat$1;

  var non = "\u200B\u0085\u180E";

  // check that a method works with the correct list
  // of whitespaces and has a correct name
  var stringTrimForced = function(METHOD_NAME) {
    return fails(function() {
      return (
        !!whitespaces[METHOD_NAME]() ||
        non[METHOD_NAME]() != non ||
        whitespaces[METHOD_NAME].name !== METHOD_NAME
      );
    });
  };

  var $trim = stringTrim.trim;

  // `String.prototype.trim` method
  // https://tc39.github.io/ecma262/#sec-string.prototype.trim
  _export(
    { target: "String", proto: true, forced: stringTrimForced("trim") },
    {
      trim: function trim() {
        return $trim(this);
      }
    }
  );

  var trim$1 = entryVirtual("String").trim;

  var StringPrototype = String.prototype;

  var trim_1 = function(it) {
    var own = it.trim;
    return typeof it === "string" ||
      it === StringPrototype ||
      (it instanceof String && own === StringPrototype.trim)
      ? trim$1
      : own;
  };

  var trim$2 = trim_1;

  var trim$3 = trim$2;

  var $map = arrayIteration.map;

  var HAS_SPECIES_SUPPORT$1 = arrayMethodHasSpeciesSupport("map");
  // FF49- issue
  var USES_TO_LENGTH$4 = arrayMethodUsesToLength("map");

  // `Array.prototype.map` method
  // https://tc39.github.io/ecma262/#sec-array.prototype.map
  // with adding support of @@species
  _export(
    {
      target: "Array",
      proto: true,
      forced: !HAS_SPECIES_SUPPORT$1 || !USES_TO_LENGTH$4
    },
    {
      map: function map(callbackfn /* , thisArg */) {
        return $map(
          this,
          callbackfn,
          arguments.length > 1 ? arguments[1] : undefined
        );
      }
    }
  );

  var map = entryVirtual("Array").map;

  var ArrayPrototype$7 = Array.prototype;

  var map_1 = function(it) {
    var own = it.map;
    return it === ArrayPrototype$7 ||
      (it instanceof Array && own === ArrayPrototype$7.map)
      ? map
      : own;
  };

  var map$1 = map_1;

  var map$2 = map$1;

  var $stringify$1 = getBuiltIn("JSON", "stringify");
  var re = /[\uD800-\uDFFF]/g;
  var low = /^[\uD800-\uDBFF]$/;
  var hi = /^[\uDC00-\uDFFF]$/;

  var fix = function(match, offset, string) {
    var prev = string.charAt(offset - 1);
    var next = string.charAt(offset + 1);
    if (
      (low.test(match) && !hi.test(next)) ||
      (hi.test(match) && !low.test(prev))
    ) {
      return "\\u" + match.charCodeAt(0).toString(16);
    }
    return match;
  };

  var FORCED$4 = fails(function() {
    return (
      $stringify$1("\uDF06\uD834") !== '"\\udf06\\ud834"' ||
      $stringify$1("\uDEAD") !== '"\\udead"'
    );
  });

  if ($stringify$1) {
    // https://github.com/tc39/proposal-well-formed-stringify
    _export(
      { target: "JSON", stat: true, forced: FORCED$4 },
      {
        // eslint-disable-next-line no-unused-vars
        stringify: function stringify(it, replacer, space) {
          var result = $stringify$1.apply(null, arguments);
          return typeof result == "string" ? result.replace(re, fix) : result;
        }
      }
    );
  }

  if (!path.JSON) path.JSON = { stringify: JSON.stringify };

  // eslint-disable-next-line no-unused-vars
  var stringify = function stringify(it, replacer, space) {
    return path.JSON.stringify.apply(null, arguments);
  };

  var stringify$1 = stringify;

  var stringify$2 = stringify$1;

  var HAS_SPECIES_SUPPORT$2 = arrayMethodHasSpeciesSupport("splice");
  var USES_TO_LENGTH$5 = arrayMethodUsesToLength("splice", {
    ACCESSORS: true,
    0: 0,
    1: 2
  });

  var max$1 = Math.max;
  var min$2 = Math.min;
  var MAX_SAFE_INTEGER$1 = 0x1fffffffffffff;
  var MAXIMUM_ALLOWED_LENGTH_EXCEEDED = "Maximum allowed length exceeded";

  // `Array.prototype.splice` method
  // https://tc39.github.io/ecma262/#sec-array.prototype.splice
  // with adding support of @@species
  _export(
    {
      target: "Array",
      proto: true,
      forced: !HAS_SPECIES_SUPPORT$2 || !USES_TO_LENGTH$5
    },
    {
      splice: function splice(start, deleteCount /* , ...items */) {
        var O = toObject(this);
        var len = toLength(O.length);
        var actualStart = toAbsoluteIndex(start, len);
        var argumentsLength = arguments.length;
        var insertCount, actualDeleteCount, A, k, from, to;
        if (argumentsLength === 0) {
          insertCount = actualDeleteCount = 0;
        } else if (argumentsLength === 1) {
          insertCount = 0;
          actualDeleteCount = len - actualStart;
        } else {
          insertCount = argumentsLength - 2;
          actualDeleteCount = min$2(
            max$1(toInteger(deleteCount), 0),
            len - actualStart
          );
        }
        if (len + insertCount - actualDeleteCount > MAX_SAFE_INTEGER$1) {
          throw TypeError(MAXIMUM_ALLOWED_LENGTH_EXCEEDED);
        }
        A = arraySpeciesCreate(O, actualDeleteCount);
        for (k = 0; k < actualDeleteCount; k++) {
          from = actualStart + k;
          if (from in O) createProperty(A, k, O[from]);
        }
        A.length = actualDeleteCount;
        if (insertCount < actualDeleteCount) {
          for (k = actualStart; k < len - actualDeleteCount; k++) {
            from = k + actualDeleteCount;
            to = k + insertCount;
            if (from in O) O[to] = O[from];
            else delete O[to];
          }
          for (k = len; k > len - actualDeleteCount + insertCount; k--)
            delete O[k - 1];
        } else if (insertCount > actualDeleteCount) {
          for (k = len - actualDeleteCount; k > actualStart; k--) {
            from = k + actualDeleteCount - 1;
            to = k + insertCount - 1;
            if (from in O) O[to] = O[from];
            else delete O[to];
          }
        }
        for (k = 0; k < insertCount; k++) {
          O[k + actualStart] = arguments[k + 2];
        }
        O.length = len - actualDeleteCount + insertCount;
        return A;
      }
    }
  );

  var splice = entryVirtual("Array").splice;

  var ArrayPrototype$8 = Array.prototype;

  var splice_1 = function(it) {
    var own = it.splice;
    return it === ArrayPrototype$8 ||
      (it instanceof Array && own === ArrayPrototype$8.splice)
      ? splice
      : own;
  };

  var splice$1 = splice_1;

  var splice$2 = splice$1;

  var iterator$3 = iterator;

  var iterator$4 = iterator$3;

  var symbol$3 = symbol;

  var symbol$4 = symbol$3;

  // `Array.isArray` method
  // https://tc39.github.io/ecma262/#sec-array.isarray
  _export(
    { target: "Array", stat: true },
    {
      isArray: isArray
    }
  );

  var isArray$1 = path.Array.isArray;

  var isArray$2 = isArray$1;

  var isArray$3 = isArray$2;

  var $indexOf = arrayIncludes.indexOf;

  var nativeIndexOf = [].indexOf;

  var NEGATIVE_ZERO = !!nativeIndexOf && 1 / [1].indexOf(1, -0) < 0;
  var STRICT_METHOD$3 = arrayMethodIsStrict("indexOf");
  var USES_TO_LENGTH$6 = arrayMethodUsesToLength("indexOf", {
    ACCESSORS: true,
    1: 0
  });

  // `Array.prototype.indexOf` method
  // https://tc39.github.io/ecma262/#sec-array.prototype.indexof
  _export(
    {
      target: "Array",
      proto: true,
      forced: NEGATIVE_ZERO || !STRICT_METHOD$3 || !USES_TO_LENGTH$6
    },
    {
      indexOf: function indexOf(searchElement /* , fromIndex = 0 */) {
        return NEGATIVE_ZERO
          ? // convert -0 to +0
            nativeIndexOf.apply(this, arguments) || 0
          : $indexOf(
              this,
              searchElement,
              arguments.length > 1 ? arguments[1] : undefined
            );
      }
    }
  );

  var indexOf$1 = entryVirtual("Array").indexOf;

  var ArrayPrototype$9 = Array.prototype;

  var indexOf_1 = function(it) {
    var own = it.indexOf;
    return it === ArrayPrototype$9 ||
      (it instanceof Array && own === ArrayPrototype$9.indexOf)
      ? indexOf$1
      : own;
  };

  var indexOf$2 = indexOf_1;

  var indexOf$3 = indexOf$2;

  // `Function.prototype.bind` method
  // https://tc39.github.io/ecma262/#sec-function.prototype.bind
  _export(
    { target: "Function", proto: true },
    {
      bind: functionBind
    }
  );

  var bind = entryVirtual("Function").bind;

  var FunctionPrototype = Function.prototype;

  var bind_1 = function(it) {
    var own = it.bind;
    return it === FunctionPrototype ||
      (it instanceof Function && own === FunctionPrototype.bind)
      ? bind
      : own;
  };

  var bind$1 = bind_1;

  var bind$2 = bind$1;

  var HAS_SPECIES_SUPPORT$3 = arrayMethodHasSpeciesSupport("slice");
  var USES_TO_LENGTH$7 = arrayMethodUsesToLength("slice", {
    ACCESSORS: true,
    0: 0,
    1: 2
  });

  var SPECIES$2 = wellKnownSymbol("species");
  var nativeSlice = [].slice;
  var max$2 = Math.max;

  // `Array.prototype.slice` method
  // https://tc39.github.io/ecma262/#sec-array.prototype.slice
  // fallback for not array-like ES3 strings and DOM objects
  _export(
    {
      target: "Array",
      proto: true,
      forced: !HAS_SPECIES_SUPPORT$3 || !USES_TO_LENGTH$7
    },
    {
      slice: function slice(start, end) {
        var O = toIndexedObject(this);
        var length = toLength(O.length);
        var k = toAbsoluteIndex(start, length);
        var fin = toAbsoluteIndex(end === undefined ? length : end, length);
        // inline `ArraySpeciesCreate` for usage native `Array#slice` where it's possible
        var Constructor, result, n;
        if (isArray(O)) {
          Constructor = O.constructor;
          // cross-realm fallback
          if (
            typeof Constructor == "function" &&
            (Constructor === Array || isArray(Constructor.prototype))
          ) {
            Constructor = undefined;
          } else if (isObject(Constructor)) {
            Constructor = Constructor[SPECIES$2];
            if (Constructor === null) Constructor = undefined;
          }
          if (Constructor === Array || Constructor === undefined) {
            return nativeSlice.call(O, k, fin);
          }
        }
        result = new (Constructor === undefined ? Array : Constructor)(
          max$2(fin - k, 0)
        );
        for (n = 0; k < fin; k++, n++)
          if (k in O) createProperty(result, n, O[k]);
        result.length = n;
        return result;
      }
    }
  );

  var slice$1 = entryVirtual("Array").slice;

  var ArrayPrototype$a = Array.prototype;

  var slice_1 = function(it) {
    var own = it.slice;
    return it === ArrayPrototype$a ||
      (it instanceof Array && own === ArrayPrototype$a.slice)
      ? slice$1
      : own;
  };

  var slice$2 = slice_1;

  var slice$3 = slice$2;

  var _context2, _context3;

  var t =
    "undefined" != typeof globalThis
      ? globalThis
      : "undefined" != typeof window
      ? window
      : "undefined" != typeof global
      ? global
      : "undefined" != typeof self
      ? self
      : {};

  function e(t, e) {
    return (
      t(
        (e = {
          exports: {}
        }),
        e.exports
      ),
      e.exports
    );
  }

  function n(t) {
    return (t && t["default"]) || t;
  }

  var r = function r(t) {
      return t && t.Math == Math && t;
    },
    o =
      r(
        "object" ==
          (typeof globalThis === "undefined"
            ? "undefined"
            : _typeof_1(globalThis)) && globalThis
      ) ||
      r(
        "object" ==
          (typeof window === "undefined" ? "undefined" : _typeof_1(window)) &&
          window
      ) ||
      r(
        "object" ==
          (typeof self === "undefined" ? "undefined" : _typeof_1(self)) && self
      ) ||
      r("object" == _typeof_1(t) && t) ||
      Function("return this")(),
    i = function i(t) {
      try {
        return !!t();
      } catch (t) {
        return !0;
      }
    },
    a = !i(function() {
      return (
        7 !=
        defineProperty$5({}, 1, {
          get: function get() {
            return 7;
          }
        })[1]
      );
    }),
    s = {}.propertyIsEnumerable,
    u = getOwnPropertyDescriptor$3,
    c = {
      f:
        u &&
        !s.call(
          {
            1: 2
          },
          1
        )
          ? function(t) {
              var e = u(this, t);
              return !!e && e.enumerable;
            }
          : s
    },
    l = function l(t, e) {
      return {
        enumerable: !(1 & t),
        configurable: !(2 & t),
        writable: !(4 & t),
        value: e
      };
    },
    p = {}.toString,
    f$7 = function f(t) {
      var _context;

      return slice$3((_context = p.call(t))).call(_context, 8, -1);
    },
    d = "".split,
    h = i(function() {
      return !Object("z").propertyIsEnumerable(0);
    })
      ? function(t) {
          return "String" == f$7(t) ? d.call(t, "") : Object(t);
        }
      : Object,
    y = function y(t) {
      if (null == t) throw TypeError("Can't call method on " + t);
      return t;
    },
    g = function g(t) {
      return h(y(t));
    },
    v = function v(t) {
      return "object" == _typeof_1(t) ? null !== t : "function" == typeof t;
    },
    m = function m(t, e) {
      if (!v(t)) return t;
      var n, r;
      if (e && "function" == typeof (n = t.toString) && !v((r = n.call(t))))
        return r;
      if ("function" == typeof (n = t.valueOf) && !v((r = n.call(t)))) return r;
      if (!e && "function" == typeof (n = t.toString) && !v((r = n.call(t))))
        return r;
      throw TypeError("Can't convert object to primitive value");
    },
    b = {}.hasOwnProperty,
    w = function w(t, e) {
      return b.call(t, e);
    },
    S = o.document,
    O = v(S) && v(S.createElement),
    T = function T(t) {
      return O ? S.createElement(t) : {};
    },
    _ =
      !a &&
      !i(function() {
        return (
          7 !=
          defineProperty$5(T("div"), "a", {
            get: function get() {
              return 7;
            }
          }).a
        );
      }),
    E = getOwnPropertyDescriptor$3,
    N = {
      f: a
        ? E
        : function(t, e) {
            if (((t = g(t)), (e = m(e, !0)), _))
              try {
                return E(t, e);
              } catch (t) {}
            if (w(t, e)) return l(!c.f.call(t, e), t[e]);
          }
    },
    j = /#|\.prototype\./,
    A = function A(t, e) {
      var n = x[C(t)];
      return n == L || (n != P && ("function" == typeof e ? i(e) : !!e));
    },
    C = (A.normalize = function(t) {
      return String(t)
        .replace(j, ".")
        .toLowerCase();
    }),
    x = (A.data = {}),
    P = (A.NATIVE = "N"),
    L = (A.POLYFILL = "P"),
    k = A,
    I = {},
    M = function M(t) {
      if ("function" != typeof t)
        throw TypeError(String(t) + " is not a function");
      return t;
    },
    D = function D(t, e, n) {
      if ((M(t), void 0 === e)) return t;

      switch (n) {
        case 0:
          return function() {
            return t.call(e);
          };

        case 1:
          return function(n) {
            return t.call(e, n);
          };

        case 2:
          return function(n, r) {
            return t.call(e, n, r);
          };

        case 3:
          return function(n, r, o) {
            return t.call(e, n, r, o);
          };
      }

      return function() {
        return t.apply(e, arguments);
      };
    },
    R = function R(t) {
      if (!v(t)) throw TypeError(String(t) + " is not an object");
      return t;
    },
    B = defineProperty$5,
    F = {
      f: a
        ? B
        : function(t, e, n) {
            if ((R(t), (e = m(e, !0)), R(n), _))
              try {
                return B(t, e, n);
              } catch (t) {}
            if ("get" in n || "set" in n)
              throw TypeError("Accessors not supported");
            return "value" in n && (t[e] = n.value), t;
          }
    },
    H = a
      ? function(t, e, n) {
          return F.f(t, e, l(1, n));
        }
      : function(t, e, n) {
          return (t[e] = n), t;
        },
    U = N.f,
    V = function V(t) {
      var e = function e(_e2, n, r) {
        if (this instanceof t) {
          switch (arguments.length) {
            case 0:
              return new t();

            case 1:
              return new t(_e2);

            case 2:
              return new t(_e2, n);
          }

          return new t(_e2, n, r);
        }

        return t.apply(this, arguments);
      };

      return (e.prototype = t.prototype), e;
    },
    G = function G(t, e) {
      var n,
        r,
        i,
        a,
        s,
        u,
        c,
        l,
        p = t.target,
        f = t.global,
        d = t.stat,
        h = t.proto,
        y = f ? o : d ? o[p] : (o[p] || {}).prototype,
        g = f ? I : I[p] || (I[p] = {}),
        v = g.prototype;

      for (i in e) {
        (n = !k(f ? i : p + (d ? "." : "#") + i, t.forced) && y && w(y, i)),
          (s = g[i]),
          n && (u = t.noTargetGet ? (l = U(y, i)) && l.value : y[i]),
          (a = n && u ? u : e[i]),
          (n && _typeof_1(s) == _typeof_1(a)) ||
            ((c =
              bind$2(t) && n
                ? D(a, o)
                : t.wrap && n
                ? V(a)
                : h && "function" == typeof a
                ? D(Function.call, a)
                : a),
            (t.sham || (a && a.sham) || (s && s.sham)) && H(c, "sham", !0),
            (g[i] = c),
            h &&
              (w(I, (r = p + "Prototype")) || H(I, r, {}),
              (I[r][i] = a),
              t.real && v && !v[i] && H(v, i, a)));
      }
    },
    J = Math.ceil,
    W = Math.floor,
    z = function z(t) {
      return isNaN((t = +t)) ? 0 : (t > 0 ? W : J)(t);
    },
    q = Math.min,
    Y = function Y(t) {
      return t > 0 ? q(z(t), 9007199254740991) : 0;
    },
    $ = Math.max,
    Q = Math.min,
    X = function X(t, e) {
      var n = z(t);
      return n < 0 ? $(n + e, 0) : Q(n, e);
    },
    Z = function Z(t) {
      return function(e, n, r) {
        var o,
          i = g(e),
          a = Y(i.length),
          s = X(r, a);

        if (t && n != n) {
          for (; a > s; ) {
            if ((o = i[s++]) != o) return !0;
          }
        } else
          for (; a > s; s++) {
            if ((t || s in i) && i[s] === n) return t || s || 0;
          }

        return !t && -1;
      };
    },
    K = {
      includes: Z(!0),
      indexOf: Z(!1)
    },
    tt = function tt(t, e) {
      var n = [][t];
      return (
        !!n &&
        i(function() {
          n.call(
            null,
            e ||
              function() {
                throw 1;
              },
            1
          );
        })
      );
    },
    et = defineProperty$5,
    nt = {},
    rt = function rt(t) {
      throw t;
    },
    ot = function ot(t, e) {
      if (w(nt, t)) return nt[t];
      e || (e = {});
      var n = [][t],
        r = !!w(e, "ACCESSORS") && e.ACCESSORS,
        o = w(e, 0) ? e[0] : rt,
        s = w(e, 1) ? e[1] : void 0;
      return (nt[t] =
        !!n &&
        !i(function() {
          if (r && !a) return !0;
          var t = {
            length: -1
          };
          r
            ? et(t, 1, {
                enumerable: !0,
                get: rt
              })
            : (t[1] = 1),
            n.call(t, o, s);
        }));
    },
    it = indexOf$3(K),
    at = indexOf$3([]),
    st = !!at && 1 / indexOf$3((_context2 = [1])).call(_context2, 1, -0) < 0,
    ut = tt("indexOf"),
    ct = ot("indexOf", {
      ACCESSORS: !0,
      1: 0
    });

  G(
    {
      target: "Array",
      proto: !0,
      forced: st || !ut || !ct
    },
    {
      indexOf: function indexOf(t) {
        return st
          ? at.apply(this, arguments) || 0
          : it(this, t, arguments.length > 1 ? arguments[1] : void 0);
      }
    }
  );

  var lt,
    pt,
    ft = function ft(t) {
      return I[t + "Prototype"];
    },
    dt = indexOf$3(ft("Array")),
    ht = Array.prototype,
    yt = function yt(t) {
      var e = indexOf$3(t);

      return t === ht || (t instanceof Array && e === indexOf$3(ht)) ? dt : e;
    },
    gt = function gt(t) {
      return Object(y(t));
    },
    vt =
      isArray$3 ||
      function(t) {
        return "Array" == f$7(t);
      },
    mt =
      o["__core-js_shared__"] ||
      (function(t, e) {
        try {
          H(o, t, e);
        } catch (n) {
          o[t] = e;
        }

        return e;
      })("__core-js_shared__", {}),
    bt = e(function(t) {
      (t.exports = function(t, e) {
        return mt[t] || (mt[t] = void 0 !== e ? e : {});
      })("versions", []).push({
        version: "3.6.4",
        mode: "pure",
        copyright: "© 2020 Denis Pushkarev (zloirock.ru)"
      });
    }),
    wt = 0,
    St = Math.random(),
    Ot = function Ot(t) {
      return (
        "Symbol(" +
        String(void 0 === t ? "" : t) +
        ")_" +
        (++wt + St).toString(36)
      );
    },
    Tt =
      !!getOwnPropertySymbols$2 &&
      !i(function() {
        return !String(symbol$4());
      }),
    _t = Tt && !symbol$4.sham && "symbol" == _typeof_1(iterator$4),
    Et = bt("wks"),
    Nt = o.Symbol,
    jt = _t ? Nt : (Nt && Nt.withoutSetter) || Ot,
    At = function At(t) {
      return (
        w(Et, t) ||
          (Tt && w(Nt, t) ? (Et[t] = Nt[t]) : (Et[t] = jt("Symbol." + t))),
        Et[t]
      );
    },
    Ct = At("species"),
    xt = function xt(t, e) {
      var n;
      return (
        vt(t) &&
          ("function" != typeof (n = t.constructor) ||
          (n !== Array && !vt(n.prototype))
            ? v(n) && null === (n = n[Ct]) && (n = void 0)
            : (n = void 0)),
        new (void 0 === n ? Array : n)(0 === e ? 0 : e)
      );
    },
    Pt = function Pt(t, e, n) {
      var r = m(e);
      r in t ? F.f(t, r, l(0, n)) : (t[r] = n);
    },
    Lt = function Lt(t) {
      return "function" == typeof t ? t : void 0;
    },
    kt = function kt(t, e) {
      return arguments.length < 2
        ? Lt(I[t]) || Lt(o[t])
        : (I[t] && I[t][e]) || (o[t] && o[t][e]);
    },
    It = kt("navigator", "userAgent") || "",
    Mt = o.process,
    Dt = Mt && Mt.versions,
    Rt = Dt && Dt.v8;

  Rt
    ? (pt = (lt = Rt.split("."))[0] + lt[1])
    : It &&
      (!(lt = It.match(/Edge\/(\d+)/)) || lt[1] >= 74) &&
      (lt = It.match(/Chrome\/(\d+)/)) &&
      (pt = lt[1]);

  var Bt = pt && +pt,
    Ft = At("species"),
    Ht = function Ht(t) {
      return (
        Bt >= 51 ||
        !i(function() {
          var e = [];
          return (
            ((e.constructor = {})[Ft] = function() {
              return {
                foo: 1
              };
            }),
            1 !== e[t](Boolean).foo
          );
        })
      );
    },
    Ut = Ht("splice"),
    Vt = ot("splice", {
      ACCESSORS: !0,
      0: 0,
      1: 2
    }),
    Gt = Math.max,
    Jt = Math.min;

  G(
    {
      target: "Array",
      proto: !0,
      forced: !Ut || !Vt
    },
    {
      splice: function splice(t, e) {
        var n,
          r,
          o,
          i,
          a,
          s,
          u = gt(this),
          c = Y(u.length),
          l = X(t, c),
          p = arguments.length;
        if (
          (0 === p
            ? (n = r = 0)
            : 1 === p
            ? ((n = 0), (r = c - l))
            : ((n = p - 2), (r = Jt(Gt(z(e), 0), c - l))),
          c + n - r > 9007199254740991)
        )
          throw TypeError("Maximum allowed length exceeded");

        for (o = xt(u, r), i = 0; i < r; i++) {
          (a = l + i) in u && Pt(o, i, u[a]);
        }

        if (((o.length = r), n < r)) {
          for (i = l; i < c - r; i++) {
            (s = i + n), (a = i + r) in u ? (u[s] = u[a]) : delete u[s];
          }

          for (i = c; i > c - r + n; i--) {
            delete u[i - 1];
          }
        } else if (n > r)
          for (i = c - r; i > l; i--) {
            (s = i + n - 1), (a = i + r - 1) in u ? (u[s] = u[a]) : delete u[s];
          }

        for (i = 0; i < n; i++) {
          u[i + l] = arguments[i + 2];
        }

        return (u.length = c - r + n), o;
      }
    }
  );

  var Wt = splice$2(ft("Array")),
    zt = Array.prototype,
    qt = function qt(t) {
      var e = splice$2(t);

      return t === zt || (t instanceof Array && e === splice$2(zt)) ? Wt : e;
    },
    Yt = {
      Play: "播放",
      Pause: "暂停",
      "Current Time": "当前时间",
      Duration: "时长",
      "Remaining Time": "剩余时间",
      "Stream Type": "媒体流类型",
      LIVE: "直播",
      Loaded: "加载完成",
      Progress: "进度",
      Fullscreen: "全屏",
      "Non-Fullscreen": "退出全屏",
      Mute: "静音",
      Unmute: "取消静音",
      "Playback Rate": "播放速度",
      Subtitles: "字幕",
      "subtitles off": "关闭字幕",
      Captions: "内嵌字幕",
      "captions off": "关闭内嵌字幕",
      Chapters: "节目段落",
      "Close Modal Dialog": "关闭弹窗",
      Descriptions: "描述",
      "descriptions off": "关闭描述",
      "Audio Track": "音轨",
      "You aborted the media playback": "视频播放被终止",
      "A network error caused the media download to fail part-way.":
        "网络错误导致视频下载中途失败。",
      "The media could not be loaded, either because the server or network failed or because the format is not supported.":
        "视频因格式不支持或者服务器或网络的问题无法加载。",
      "The media playback was aborted due to a corruption problem or because the media used features your browser did not support.":
        "由于视频文件损坏或是该视频使用了你的浏览器不支持的功能，播放终止。",
      "No compatible source was found for this media.":
        "无法找到此视频兼容的源。",
      "The media is encrypted and we do not have the keys to decrypt it.":
        "视频已加密，无法解密。",
      "Play Video": "播放视频",
      Close: "关闭",
      "Modal Window": "弹窗",
      "This is a modal window": "这是一个弹窗",
      "This modal can be closed by pressing the Escape key or activating the close button.":
        "可以按ESC按键或启用关闭按钮来关闭此弹窗。",
      ", opens captions settings dialog": ", 开启标题设置弹窗",
      ", opens subtitles settings dialog": ", 开启字幕设置弹窗",
      ", opens descriptions settings dialog": ", 开启描述设置弹窗",
      ", selected": ", 选择",
      "captions settings": "字幕设定",
      "Audio Player": "音频播放器",
      "Video Player": "视频播放器",
      Replay: "重新播放",
      "Progress Bar": "进度条",
      "Volume Level": "音量",
      "subtitles settings": "字幕设定",
      "descriptions settings": "描述设定",
      Text: "文字",
      White: "白",
      Black: "黑",
      Red: "红",
      Green: "绿",
      Blue: "蓝",
      Yellow: "黄",
      Magenta: "紫红",
      Cyan: "青",
      Background: "背景",
      Window: "窗口",
      Transparent: "透明",
      "Semi-Transparent": "半透明",
      Opaque: "不透明",
      "Font Size": "字体尺寸",
      "Text Edge Style": "字体边缘样式",
      None: "无",
      Raised: "浮雕",
      Depressed: "压低",
      Uniform: "均匀",
      Dropshadow: "下阴影",
      "Font Family": "字体库",
      "Proportional Sans-Serif": "比例无细体",
      "Monospace Sans-Serif": "单间隔无细体",
      "Proportional Serif": "比例细体",
      "Monospace Serif": "单间隔细体",
      Casual: "舒适",
      Script: "手写体",
      "Small Caps": "小型大写字体",
      Reset: "重置",
      "restore all settings to the default values": "恢复全部设定至预设值",
      Done: "完成",
      "Caption Settings Dialog": "字幕设定窗口",
      "Beginning of dialog window. Escape will cancel and close the window.":
        "打开对话窗口。Escape键将取消并关闭对话窗口",
      "End of dialog window.": "结束对话窗口",
      "Seek to live, currently behind live": "尝试直播，当前为延时播放",
      "Seek to live, currently playing live": "尝试直播，当前为实时播放",
      "progress bar timing: currentTime={1} duration={2}": "{1}/{2}",
      "{1} is loading.": "正在加载 {1}。"
    };

  var $t = slice$3([]),
    Qt = /MSIE .\./.test(It),
    Xt = function Xt(t) {
      return function(e, n) {
        var r = arguments.length > 2,
          o = r ? $t.call(arguments, 2) : void 0;
        return t(
          r
            ? function() {
                ("function" == typeof e ? e : Function(e)).apply(this, o);
              }
            : e,
          n
        );
      };
    };

  G(
    {
      global: !0,
      bind: !0,
      forced: Qt
    },
    {
      setTimeout: Xt(o.setTimeout),
      setInterval: Xt(o.setInterval)
    }
  );

  var Zt = I.setTimeout,
    Kt = At("isConcatSpreadable"),
    te =
      Bt >= 51 ||
      !i(function() {
        var t = [];
        return (t[Kt] = !1), concat$2(t).call(t)[0] !== t;
      }),
    ee = Ht("concat"),
    ne = function ne(t) {
      if (!v(t)) return !1;
      var e = t[Kt];
      return void 0 !== e ? !!e : vt(t);
    };

  G(
    {
      target: "Array",
      proto: !0,
      forced: !te || !ee
    },
    {
      concat: function concat(t) {
        var e,
          n,
          r,
          o,
          i,
          a = gt(this),
          s = xt(a, 0),
          u = 0;

        for (e = -1, r = arguments.length; e < r; e++) {
          if (((i = -1 === e ? a : arguments[e]), ne(i))) {
            if (u + (o = Y(i.length)) > 9007199254740991)
              throw TypeError("Maximum allowed index exceeded");

            for (n = 0; n < o; n++, u++) {
              n in i && Pt(s, u, i[n]);
            }
          } else {
            if (u >= 9007199254740991)
              throw TypeError("Maximum allowed index exceeded");
            Pt(s, u++, i);
          }
        }

        return (s.length = u), s;
      }
    }
  );

  var re$1 = concat$2(ft("Array")),
    oe = Array.prototype,
    ie = function ie(t) {
      var e = concat$2(t);

      return t === oe || (t instanceof Array && e === concat$2(oe)) ? re$1 : e;
    };

  function ae(t) {
    (function(t) {
      return null != t && "function" == typeof t.then;
    })(t) && t.then(null, function(t) {});
  }

  var se = kt("JSON", "stringify"),
    ue = /[\uD800-\uDFFF]/g,
    ce = /^[\uD800-\uDBFF]$/,
    le = /^[\uDC00-\uDFFF]$/,
    pe = function pe(t, e, n) {
      var r = n.charAt(e - 1),
        o = n.charAt(e + 1);
      return (ce.test(t) && !le.test(o)) || (le.test(t) && !ce.test(r))
        ? "\\u" + t.charCodeAt(0).toString(16)
        : t;
    },
    fe = i(function() {
      return (
        '"\\udf06\\ud834"' !== se("\uDF06\uD834") ||
        '"\\udead"' !== se("\uDEAD")
      );
    });

  se &&
    G(
      {
        target: "JSON",
        stat: !0,
        forced: fe
      },
      {
        stringify: function stringify(t, e, n) {
          var r = se.apply(null, arguments);
          return "string" == typeof r ? r.replace(ue, pe) : r;
        }
      }
    ),
    I.JSON ||
      (I.JSON = {
        stringify: stringify$2
      });

  var de = function de(t, e, n) {
    return I.JSON.stringify.apply(null, arguments);
  };

  G(
    {
      target: "Array",
      stat: !0
    },
    {
      isArray: vt
    }
  );

  var he = I.Array.isArray,
    ye = [].push,
    ge = function ge(t) {
      var e = 1 == t,
        n = 2 == t,
        r = 3 == t,
        o = 4 == t,
        i = 6 == t,
        a = 5 == t || i;
      return function(s, u, c, l) {
        for (
          var p,
            f,
            d = gt(s),
            y = h(d),
            g = D(u, c, 3),
            v = Y(y.length),
            m = 0,
            b = l || xt,
            w = e ? b(s, v) : n ? b(s, 0) : void 0;
          v > m;
          m++
        ) {
          if ((a || m in y) && ((f = g((p = y[m]), m, d)), t))
            if (e) w[m] = f;
            else if (f)
              switch (t) {
                case 3:
                  return !0;

                case 5:
                  return p;

                case 6:
                  return m;

                case 2:
                  ye.call(w, p);
              }
            else if (o) return !1;
        }

        return i ? -1 : r || o ? o : w;
      };
    },
    ve = {
      forEach: ge(0),
      map: ge(1),
      filter: ge(2),
      some: ge(3),
      every: ge(4),
      find: ge(5),
      findIndex: ge(6)
    },
    me = map$2(ve),
    be = Ht("map"),
    we = ot("map");

  G(
    {
      target: "Array",
      proto: !0,
      forced: !be || !we
    },
    {
      map: function map(t) {
        return me(this, t, arguments.length > 1 ? arguments[1] : void 0);
      }
    }
  );

  map$2(ft("Array"));

  var Se =
      "\t\n\x0B\f\r \xA0\u1680\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200A\u202F\u205F\u3000\u2028\u2029\uFEFF",
    Oe = "[" + Se + "]",
    Te = RegExp("^" + Oe + Oe + "*"),
    _e = RegExp(Oe + Oe + "*$"),
    Ee = function Ee(t) {
      return function(e) {
        var n = String(y(e));
        return (
          1 & t && (n = n.replace(Te, "")), 2 & t && (n = n.replace(_e, "")), n
        );
      };
    },
    Ne = {
      start: Ee(1),
      end: Ee(2),
      trim: Ee(3)
    },
    je = trim$3(Ne),
    Ae = o.parseFloat,
    Ce =
      1 / Ae(Se + "-0") != -1 / 0
        ? function(t) {
            var e = je(String(t)),
              n = Ae(e);
            return 0 === n && "-" == e.charAt(0) ? -0 : n;
          }
        : Ae;

  G(
    {
      global: !0,
      forced: _parseFloat$2 != Ce
    },
    {
      parseFloat: Ce
    }
  );

  var xe = filter$2(ve),
    Pe = Ht("filter"),
    Le = ot("filter");

  G(
    {
      target: "Array",
      proto: !0,
      forced: !Pe || !Le
    },
    {
      filter: function filter(t) {
        return xe(this, t, arguments.length > 1 ? arguments[1] : void 0);
      }
    }
  );

  var ke = filter$2(ft("Array")),
    Ie = Array.prototype,
    Me = function Me(t) {
      var e = filter$2(t);

      return t === Ie || (t instanceof Array && e === filter$2(Ie)) ? ke : e;
    },
    De = {},
    Re = indexOf$3(K),
    Be = function Be(t, e) {
      var n,
        r = g(t),
        o = 0,
        i = [];

      for (n in r) {
        !w(De, n) && w(r, n) && i.push(n);
      }

      for (; e.length > o; ) {
        w(r, (n = e[o++])) && (~Re(i, n) || i.push(n));
      }

      return i;
    },
    Fe = [
      "constructor",
      "hasOwnProperty",
      "isPrototypeOf",
      "propertyIsEnumerable",
      "toLocaleString",
      "toString",
      "valueOf"
    ],
    He = concat$2(Fe).call(Fe, "length", "prototype"),
    Ue = {
      f:
        getOwnPropertyNames$2 ||
        function(t) {
          return Be(t, He);
        }
    },
    Ve = Ue.f,
    Ge = {}.toString,
    Je =
      "object" ==
        (typeof window === "undefined" ? "undefined" : _typeof_1(window)) &&
      window &&
      getOwnPropertyNames$2
        ? getOwnPropertyNames$2(window)
        : [],
    We = {
      f: function f(t) {
        return Je && "[object Window]" == Ge.call(t)
          ? (function(t) {
              try {
                return Ve(t);
              } catch (t) {
                return slice$3(Je).call(Je);
              }
            })(t)
          : Ve(g(t));
      }
    },
    ze = We.f,
    qe = i(function() {
      return !getOwnPropertyNames$2(1);
    });

  G(
    {
      target: "Object",
      stat: !0,
      forced: qe
    },
    {
      getOwnPropertyNames: ze
    }
  );
  var Ye = Function.toString;
  "function" != typeof mt.inspectSource &&
    (mt.inspectSource = function(t) {
      return Ye.call(t);
    });

  var $e,
    Qe,
    Xe,
    Ze = mt.inspectSource,
    Ke = o.WeakMap,
    tn = "function" == typeof Ke && /native code/.test(Ze(Ke)),
    en = bt("keys"),
    nn = function nn(t) {
      return en[t] || (en[t] = Ot(t));
    },
    rn = o.WeakMap;

  if (tn) {
    var on = new rn(),
      an = on.get,
      sn = on.has,
      un = on.set;
    ($e = function $e(t, e) {
      return un.call(on, t, e), e;
    }),
      (Qe = function Qe(t) {
        return an.call(on, t) || {};
      }),
      (Xe = function Xe(t) {
        return sn.call(on, t);
      });
  } else {
    var cn = nn("state");
    (De[cn] = !0),
      ($e = function $e(t, e) {
        return H(t, cn, e), e;
      }),
      (Qe = function Qe(t) {
        return w(t, cn) ? t[cn] : {};
      }),
      (Xe = function Xe(t) {
        return w(t, cn);
      });
  }

  var ln,
    pn,
    fn,
    dn = {
      set: $e,
      get: Qe,
      has: Xe,
      enforce: function enforce(t) {
        return Xe(t) ? Qe(t) : $e(t, {});
      },
      getterFor: function getterFor(t) {
        return function(e) {
          var n;
          if (!v(e) || (n = Qe(e)).type !== t)
            throw TypeError("Incompatible receiver, " + t + " required");
          return n;
        };
      }
    },
    hn = !i(function() {
      function t() {}

      return (
        (t.prototype.constructor = null),
        getPrototypeOf$5(new t()) !== t.prototype
      );
    }),
    yn = nn("IE_PROTO"),
    gn = Object.prototype,
    vn = hn
      ? getPrototypeOf$5
      : function(t) {
          return (
            (t = gt(t)),
            w(t, yn)
              ? t[yn]
              : "function" == typeof t.constructor && t instanceof t.constructor
              ? t.constructor.prototype
              : t instanceof Object
              ? gn
              : null
          );
        },
    mn = (At("iterator"), !1);
  keys$6([]) &&
    ("next" in (fn = keys$6((_context3 = [])).call(_context3))
      ? (pn = vn(vn(fn))) !== Object.prototype && (ln = pn)
      : (mn = !0)),
    null == ln && (ln = {});

  var bn,
    wn = {
      IteratorPrototype: ln,
      BUGGY_SAFARI_ITERATORS: mn
    },
    Sn =
      keys$3 ||
      function(t) {
        return Be(t, Fe);
      },
    On = a
      ? defineProperties$1
      : function(t, e) {
          R(t);

          for (var n, r = Sn(e), o = r.length, i = 0; o > i; ) {
            F.f(t, (n = r[i++]), e[n]);
          }

          return t;
        },
    Tn = kt("document", "documentElement"),
    _n = nn("IE_PROTO"),
    En = function En() {},
    Nn = function Nn(t) {
      return "<script>" + t + "</script>";
    },
    _jn = function jn() {
      try {
        bn = document.domain && new ActiveXObject("htmlfile");
      } catch (t) {}

      var t, e;
      _jn = bn
        ? (function(t) {
            t.write(Nn("")), t.close();
            var e = t.parentWindow.Object;
            return (t = null), e;
          })(bn)
        : (((e = T("iframe")).style.display = "none"),
          Tn.appendChild(e),
          (e.src = String("javascript:")),
          (t = e.contentWindow.document).open(),
          t.write(Nn("document.F=Object")),
          t.close(),
          t.F);

      for (var n = Fe.length; n--; ) {
        delete _jn.prototype[Fe[n]];
      }

      return _jn();
    };

  De[_n] = !0;

  var An =
      create$4 ||
      function(t, e) {
        var n;
        return (
          null !== t
            ? ((En.prototype = R(t)),
              (n = new En()),
              (En.prototype = null),
              (n[_n] = t))
            : (n = _jn()),
          void 0 === e ? n : On(n, e)
        );
      },
    Cn = {};

  Cn[At("toStringTag")] = "z";

  var xn = "[object z]" === String(Cn),
    Pn = At("toStringTag"),
    Ln =
      "Arguments" ==
      f$7(
        (function() {
          return arguments;
        })()
      ),
    kn = xn
      ? f$7
      : function(t) {
          var e, n, r;
          return void 0 === t
            ? "Undefined"
            : null === t
            ? "Null"
            : "string" ==
              typeof (n = (function(t, e) {
                try {
                  return t[e];
                } catch (t) {}
              })((e = Object(t)), Pn))
            ? n
            : Ln
            ? f$7(e)
            : "Object" == (r = f$7(e)) && "function" == typeof e.callee
            ? "Arguments"
            : r;
        },
    In = xn
      ? {}.toString
      : function() {
          return "[object " + kn(this) + "]";
        },
    Mn = F.f,
    Dn = At("toStringTag"),
    Rn = function Rn(t, e, n, r) {
      if (t) {
        var o = n ? t : t.prototype;
        w(o, Dn) ||
          Mn(o, Dn, {
            configurable: !0,
            value: e
          }),
          r && !xn && H(o, "toString", In);
      }
    },
    Bn = wn.IteratorPrototype,
    Fn =
      (setPrototypeOf$5 ||
        ("__proto__" in {} &&
          (function() {
            var t,
              e = !1,
              n = {};

            try {
              (t = getOwnPropertyDescriptor$3(Object.prototype, "__proto__")
                .set).call(n, []),
                (e = n instanceof Array);
            } catch (t) {}
          })()),
      function(t, e, n, r) {
        r && r.enumerable ? (t[e] = n) : H(t, e, n);
      }),
    Hn = wn.IteratorPrototype,
    Un = wn.BUGGY_SAFARI_ITERATORS,
    Vn = At("iterator"),
    Gn = function Gn(t, e, n, r, o, i, a) {
      !(function(t, e, n) {
        var r = e + " Iterator";
        (t.prototype = An(Bn, {
          next: l(1, n)
        })),
          Rn(t, r, !1, !0);
      })(n, e, r);

      var s,
        u,
        c,
        p = function p(t) {
          if (t === o && g) return g;
          if (!Un && t in h) return h[t];

          switch (t) {
            case "keys":
            case "values":
            case "entries":
              return function() {
                return new n(this, t);
              };
          }

          return function() {
            return new n(this);
          };
        },
        f = e + " Iterator",
        d = !1,
        h = t.prototype,
        y = h[Vn] || h["@@iterator"] || (o && h[o]),
        g = (!Un && y) || p(o),
        v = ("Array" == e && entries$2(h)) || y;

      if (
        (v &&
          ((s = vn(v.call(new t()))),
          Hn !== Object.prototype && s.next && Rn(s, f, !0, !0)),
        "values" == o &&
          y &&
          "values" !== y.name &&
          ((d = !0),
          (g = function g() {
            return y.call(this);
          })),
        a && h[Vn] !== g && H(h, Vn, g),
        o)
      )
        if (
          ((u = {
            values: p("values"),
            keys: i ? g : p("keys"),
            entries: p("entries")
          }),
          a)
        )
          for (c in u) {
            (Un || d || !(c in h)) && Fn(h, c, u[c]);
          }
        else
          G(
            {
              target: e,
              proto: !0,
              forced: Un || d
            },
            u
          );
      return u;
    },
    Jn = dn.set,
    Wn = dn.getterFor("Array Iterator"),
    zn =
      (Gn(
        Array,
        "Array",
        function(t, e) {
          Jn(this, {
            type: "Array Iterator",
            target: g(t),
            index: 0,
            kind: e
          });
        },
        function() {
          var t = Wn(this),
            e = t.target,
            n = t.kind,
            r = t.index++;
          return !e || r >= e.length
            ? ((t.target = void 0),
              {
                value: void 0,
                done: !0
              })
            : "keys" == n
            ? {
                value: r,
                done: !1
              }
            : "values" == n
            ? {
                value: e[r],
                done: !1
              }
            : {
                value: [r, e[r]],
                done: !1
              };
        },
        "values"
      ),
      At("toStringTag"));

  for (var qn in {
    CSSRuleList: 0,
    CSSStyleDeclaration: 0,
    CSSValueList: 0,
    ClientRectList: 0,
    DOMRectList: 0,
    DOMStringList: 0,
    DOMTokenList: 1,
    DataTransferItemList: 0,
    FileList: 0,
    HTMLAllCollection: 0,
    HTMLCollection: 0,
    HTMLFormElement: 0,
    HTMLSelectElement: 0,
    MediaList: 0,
    MimeTypeArray: 0,
    NamedNodeMap: 0,
    NodeList: 1,
    PaintRequestList: 0,
    Plugin: 0,
    PluginArray: 0,
    SVGLengthList: 0,
    SVGNumberList: 0,
    SVGPathSegList: 0,
    SVGPointList: 0,
    SVGStringList: 0,
    SVGTransformList: 0,
    SourceBufferList: 0,
    StyleSheetList: 0,
    TextTrackCueList: 0,
    TextTrackList: 0,
    TouchList: 0
  }) {
    var Yn = o[qn],
      $n = Yn && Yn.prototype;
    $n && kn($n) !== zn && H($n, zn, qn);
  }

  var Qn = forEach$2(ve),
    Xn = tt("forEach"),
    Zn = ot("forEach"),
    Kn =
      Xn && Zn
        ? forEach$2([])
        : function(t) {
            return Qn(this, t, arguments.length > 1 ? arguments[1] : void 0);
          };

  G(
    {
      target: "Array",
      proto: !0,
      forced: forEach$2([]) != Kn
    },
    {
      forEach: Kn
    }
  );

  forEach$2(ft("Array"));

  var tr,
    er = trim$3(Ne);

  G(
    {
      target: "String",
      proto: !0,
      forced:
        ((tr = "trim"),
        i(function() {
          return !!Se[tr]() || "​᠎" != "​᠎"[tr]() || Se[tr].name !== tr;
        }))
    },
    {
      trim: function trim() {
        return er(this);
      }
    }
  );

  trim$3(ft("String"));

  var nr = slice$3(Array.prototype),
    rr = function rr(t, e) {
      "length" in t || (t = [t]);
      t = nr.call(t);

      for (; t.length; ) {
        var _context4;

        var n = t.shift(),
          r = e(n);
        if (r) return r;
        n.childNodes &&
          n.childNodes.length &&
          (t = concat$2((_context4 = nr.call(n.childNodes))).call(
            _context4,
            t
          ));
      }
    };

  var or = ir;

  function ir(t, e) {
    if (!(this instanceof ir)) return new ir(t, e);
    (this.data = t),
      (this.nodeValue = t),
      (this.length = t.length),
      (this.ownerDocument = e || null);
  }

  (ir.prototype.nodeType = 8),
    (ir.prototype.nodeName = "#comment"),
    (ir.prototype.toString = function() {
      return "[object Comment]";
    });
  var ar = sr;

  function sr(t, e) {
    if (!(this instanceof sr)) return new sr(t);
    (this.data = t || ""),
      (this.length = this.data.length),
      (this.ownerDocument = e || null);
  }

  (sr.prototype.type = "DOMTextNode"),
    (sr.prototype.nodeType = 3),
    (sr.prototype.nodeName = "#text"),
    (sr.prototype.toString = function() {
      return this.data;
    }),
    (sr.prototype.replaceData = function(t, e, n) {
      var r = this.data,
        o = r.substring(0, t),
        i = r.substring(t + e, r.length);
      (this.data = o + n + i), (this.length = this.data.length);
    });

  var ur = function ur(t) {
    var e = this,
      n = t.type;
    t.target || (t.target = e);
    e.listeners || (e.listeners = {});
    var r = e.listeners[n];
    if (r)
      return forEach$2(r).call(r, function(n) {
        (t.currentTarget = e), "function" == typeof n ? n(t) : n.handleEvent(t);
      });
    e.parentNode && e.parentNode.dispatchEvent(t);
  };

  var cr = function cr(t, e) {
    var _context5;

    this.listeners || (this.listeners = {});
    this.listeners[t] || (this.listeners[t] = []);
    -1 === indexOf$3((_context5 = this.listeners[t])).call(_context5, e) &&
      this.listeners[t].push(e);
  };

  var lr = function lr(t, e) {
    if (!this.listeners) return;
    if (!this.listeners[t]) return;

    var n = this.listeners[t],
      r = indexOf$3(n).call(n, e);

    -1 !== r && splice$2(n).call(n, r, 1);
  };

  var pr = dr,
    fr = [
      "area",
      "base",
      "br",
      "col",
      "embed",
      "hr",
      "img",
      "input",
      "keygen",
      "link",
      "menuitem",
      "meta",
      "param",
      "source",
      "track",
      "wbr"
    ];

  function dr(t) {
    switch (t.nodeType) {
      case 3:
        return gr(t.data);

      case 8:
        return "\x3c!--" + t.data + "--\x3e";

      default:
        return (function(t) {
          var _context6;

          var e = [],
            n = t.tagName;
          "http://www.w3.org/1999/xhtml" === t.namespaceURI &&
            (n = n.toLowerCase());
          e.push(
            "<" +
              n +
              (function(t) {
                var e = [];

                for (var n in t) {
                  hr(t, n) &&
                    e.push({
                      name: n,
                      value: t[n]
                    });
                }

                for (var r in t._attributes) {
                  for (var o in t._attributes[r]) {
                    var i = t._attributes[r][o],
                      a = (i.prefix ? i.prefix + ":" : "") + o;
                    e.push({
                      name: a,
                      value: i.value
                    });
                  }
                }

                t.className &&
                  e.push({
                    name: "class",
                    value: t.className
                  });
                return e.length ? yr(e) : "";
              })(t) +
              (function(t) {
                var e = t.dataset,
                  n = [];

                for (var r in e) {
                  n.push({
                    name: "data-" + r,
                    value: e[r]
                  });
                }

                return n.length ? yr(n) : "";
              })(t)
          ),
            indexOf$3(fr).call(fr, n) > -1
              ? e.push(" />")
              : (e.push(">"),
                t.childNodes.length
                  ? e.push.apply(
                      e,
                      map$2((_context6 = t.childNodes)).call(_context6, dr)
                    )
                  : t.textContent || t.innerText
                  ? e.push(gr(t.textContent || t.innerText))
                  : t.innerHTML && e.push(t.innerHTML),
                e.push("</" + n + ">"));
          return e.join("");
        })(t);
    }
  }

  function hr(t, e) {
    var n = _typeof_1(t[e]);

    return (
      ("style" === e && keys$3(t.style).length > 0) ||
      (t.hasOwnProperty(e) &&
        ("string" === n || "boolean" === n || "number" === n) &&
        "nodeName" !== e &&
        "className" !== e &&
        "tagName" !== e &&
        "textContent" !== e &&
        "innerText" !== e &&
        "namespaceURI" !== e &&
        "innerHTML" !== e)
    );
  }

  function yr(t) {
    var e = [];
    return (
      forEach$2(t).call(t, function(t) {
        var n = t.name,
          r = t.value;
        "style" === n &&
          (r = (function(t) {
            var _context7;

            if ("string" == typeof t) return t;
            var e = "";
            return (
              forEach$2((_context7 = keys$3(t))).call(_context7, function(n) {
                var r = t[n];
                (n = n.replace(/[A-Z]/g, function(t) {
                  return "-" + t.toLowerCase();
                })),
                  (e += n + ":" + r + ";");
              }),
              e
            );
          })(r)),
          e.push(n + '="' + (gr(r).replace(/"/g, "&quot;") + '"'));
      }),
      e.length ? " " + e.join(" ") : ""
    );
  }

  function gr(t) {
    var e = "";
    return (
      "string" == typeof t ? (e = t) : t && (e = t.toString()),
      e
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
    );
  }

  var vr = "http://www.w3.org/1999/xhtml",
    mr = br;

  function br(t, e, n) {
    if (!(this instanceof br)) return new br(t);
    var r = void 0 === n ? vr : n || null;
    (this.tagName = r === vr ? String(t).toUpperCase() : t),
      (this.nodeName = this.tagName),
      (this.className = ""),
      (this.dataset = {}),
      (this.childNodes = []),
      (this.parentNode = null),
      (this.style = {}),
      (this.ownerDocument = e || null),
      (this.namespaceURI = r),
      (this._attributes = {}),
      "INPUT" === this.tagName && (this.type = "text");
  }

  (br.prototype.type = "DOMElement"),
    (br.prototype.nodeType = 1),
    (br.prototype.appendChild = function(t) {
      return (
        t.parentNode && t.parentNode.removeChild(t),
        this.childNodes.push(t),
        (t.parentNode = this),
        t
      );
    }),
    (br.prototype.replaceChild = function(t, e) {
      var _context8;

      t.parentNode && t.parentNode.removeChild(t);

      var n = indexOf$3((_context8 = this.childNodes)).call(_context8, e);

      return (
        (e.parentNode = null),
        (this.childNodes[n] = t),
        (t.parentNode = this),
        e
      );
    }),
    (br.prototype.removeChild = function(t) {
      var _context9, _context10;

      var e = indexOf$3((_context9 = this.childNodes)).call(_context9, t);

      return (
        splice$2((_context10 = this.childNodes)).call(_context10, e, 1),
        (t.parentNode = null),
        t
      );
    }),
    (br.prototype.insertBefore = function(t, e) {
      var _context11, _context12;

      t.parentNode && t.parentNode.removeChild(t);
      var n =
        null == e
          ? -1
          : indexOf$3((_context11 = this.childNodes)).call(_context11, e);
      return (
        n > -1
          ? splice$2((_context12 = this.childNodes)).call(_context12, n, 0, t)
          : this.childNodes.push(t),
        (t.parentNode = this),
        t
      );
    }),
    (br.prototype.setAttributeNS = function(t, e, n) {
      var r = null,
        o = e,
        i = indexOf$3(e).call(e, ":");

      (i > -1 && ((r = e.substr(0, i)), (o = e.substr(i + 1))),
      "INPUT" === this.tagName && "type" === e)
        ? (this.type = n)
        : ((this._attributes[t] || (this._attributes[t] = {}))[o] = {
            value: n,
            prefix: r
          });
    }),
    (br.prototype.getAttributeNS = function(t, e) {
      var n = this._attributes[t],
        r = n && n[e] && n[e].value;
      return "INPUT" === this.tagName && "type" === e
        ? this.type
        : "string" != typeof r
        ? null
        : r;
    }),
    (br.prototype.removeAttributeNS = function(t, e) {
      var n = this._attributes[t];
      n && delete n[e];
    }),
    (br.prototype.hasAttributeNS = function(t, e) {
      var n = this._attributes[t];
      return !!n && e in n;
    }),
    (br.prototype.setAttribute = function(t, e) {
      return this.setAttributeNS(null, t, e);
    }),
    (br.prototype.getAttribute = function(t) {
      return this.getAttributeNS(null, t);
    }),
    (br.prototype.removeAttribute = function(t) {
      return this.removeAttributeNS(null, t);
    }),
    (br.prototype.hasAttribute = function(t) {
      return this.hasAttributeNS(null, t);
    }),
    (br.prototype.removeEventListener = lr),
    (br.prototype.addEventListener = cr),
    (br.prototype.dispatchEvent = ur),
    (br.prototype.focus = function() {}),
    (br.prototype.toString = function() {
      return pr(this);
    }),
    (br.prototype.getElementsByClassName = function(t) {
      var e = t.split(" "),
        n = [];
      return (
        rr(this, function(t) {
          if (1 === t.nodeType) {
            var r = (t.className || "").split(" ");
            every$2(e).call(e, function(t) {
              return -1 !== indexOf$3(r).call(r, t);
            }) && n.push(t);
          }
        }),
        n
      );
    }),
    (br.prototype.getElementsByTagName = function(t) {
      t = t.toLowerCase();
      var e = [];
      return (
        rr(this.childNodes, function(n) {
          1 !== n.nodeType ||
            ("*" !== t && n.tagName.toLowerCase() !== t) ||
            e.push(n);
        }),
        e
      );
    }),
    (br.prototype.contains = function(t) {
      return (
        rr(this, function(e) {
          return t === e;
        }) || !1
      );
    });
  var wr = Sr;

  function Sr(t) {
    if (!(this instanceof Sr)) return new Sr();
    (this.childNodes = []),
      (this.parentNode = null),
      (this.ownerDocument = t || null);
  }

  (Sr.prototype.type = "DocumentFragment"),
    (Sr.prototype.nodeType = 11),
    (Sr.prototype.nodeName = "#document-fragment"),
    (Sr.prototype.appendChild = mr.prototype.appendChild),
    (Sr.prototype.replaceChild = mr.prototype.replaceChild),
    (Sr.prototype.removeChild = mr.prototype.removeChild),
    (Sr.prototype.toString = function() {
      var _context13;

      return map$2((_context13 = this.childNodes))
        .call(_context13, function(t) {
          return String(t);
        })
        .join("");
    });
  var Or = Tr;

  function Tr(t) {}

  (Tr.prototype.initEvent = function(t, e, n) {
    (this.type = t), (this.bubbles = e), (this.cancelable = n);
  }),
    (Tr.prototype.preventDefault = function() {});
  var _r = Er;

  function Er() {
    if (!(this instanceof Er)) return new Er();
    (this.head = this.createElement("head")),
      (this.body = this.createElement("body")),
      (this.documentElement = this.createElement("html")),
      this.documentElement.appendChild(this.head),
      this.documentElement.appendChild(this.body),
      (this.childNodes = [this.documentElement]),
      (this.nodeType = 9);
  }

  var Nr = Er.prototype;
  (Nr.createTextNode = function(t) {
    return new ar(t, this);
  }),
    (Nr.createElementNS = function(t, e) {
      var n = null === t ? null : String(t);
      return new mr(e, this, n);
    }),
    (Nr.createElement = function(t) {
      return new mr(t, this);
    }),
    (Nr.createDocumentFragment = function() {
      return new wr(this);
    }),
    (Nr.createEvent = function(t) {
      return new Or(t);
    }),
    (Nr.createComment = function(t) {
      return new or(t, this);
    }),
    (Nr.getElementById = function(t) {
      return (
        (t = String(t)),
        rr(this.childNodes, function(e) {
          if (String(e.id) === t) return e;
        }) || null
      );
    }),
    (Nr.getElementsByClassName = mr.prototype.getElementsByClassName),
    (Nr.getElementsByTagName = mr.prototype.getElementsByTagName),
    (Nr.contains = mr.prototype.contains),
    (Nr.removeEventListener = lr),
    (Nr.addEventListener = cr),
    (Nr.dispatchEvent = ur);
  var jr = new _r(),
    Ar = void 0 !== t ? t : "undefined" != typeof window ? window : {};
  "undefined" != typeof document
    ? document
    : Ar["__GLOBAL_DOCUMENT_CACHE@4"] || (Ar["__GLOBAL_DOCUMENT_CACHE@4"] = jr);
  var Cr =
      "undefined" != typeof window
        ? window
        : void 0 !== t
        ? t
        : "undefined" != typeof self
        ? self
        : {},
    xr = [];

  (function t(e) {
    var n,
      r = "info",
      o = function o() {
        for (var t = arguments.length, e = new Array(t), o = 0; o < t; o++) {
          e[o] = arguments[o];
        }

        n("log", r, e);
      };

    return (
      (n = (function(t, e) {
        return function(n, r, o) {
          var i = e.levels[r],
            a = new RegExp("^(".concat(i, ")$"));

          if (
            ("log" !== n && o.unshift(n.toUpperCase() + ":"),
            o.unshift(t + ":"),
            xr)
          ) {
            var s;
            xr.push(ie((s = [])).call(s, o));
            var u = xr.length - 1e3;
            qt(xr).call(xr, 0, u > 0 ? u : 0);
          }

          if (Cr.console) {
            var c = Cr.console[n];
            c || "debug" !== n || (c = Cr.console.info || Cr.console.log),
              c && i && a.test(n) && c[he(o) ? "apply" : "call"](Cr.console, o);
          }
        };
      })(e, o)),
      (o.createLogger = function(n) {
        return t(e + ": " + n);
      }),
      (o.levels = {
        all: "debug|log|warn|error",
        off: "",
        debug: "debug|log|warn|error",
        info: "log|warn|error",
        warn: "warn|error",
        error: "error",
        DEFAULT: r
      }),
      (o.level = function(t) {
        if ("string" == typeof t) {
          if (!o.levels.hasOwnProperty(t))
            throw new Error('"'.concat(t, '" in not a valid log level'));
          r = t;
        }

        return r;
      }),
      ((o.history = function() {
        var t;
        return xr ? ie((t = [])).call(t, xr) : [];
      }).filter = function(t) {
        var e;
        return Me((e = xr || [])).call(e, function(e) {
          return new RegExp(".*".concat(t, ".*")).test(e[0]);
        });
      }),
      (o.history.clear = function() {
        xr && (xr.length = 0);
      }),
      (o.history.disable = function() {
        null !== xr && ((xr.length = 0), (xr = null));
      }),
      (o.history.enable = function() {
        null === xr && (xr = []);
      }),
      (o.error = function() {
        for (var t = arguments.length, e = new Array(t), o = 0; o < t; o++) {
          e[o] = arguments[o];
        }

        return n("error", r, e);
      }),
      (o.warn = function() {
        for (var t = arguments.length, e = new Array(t), o = 0; o < t; o++) {
          e[o] = arguments[o];
        }

        return n("warn", r, e);
      }),
      (o.debug = function() {
        for (var t = arguments.length, e = new Array(t), o = 0; o < t; o++) {
          e[o] = arguments[o];
        }

        return n("debug", r, e);
      }),
      o
    );
  })("VIDEOJS");

  var Pr = {
      f: At
    },
    Lr = F.f,
    kr = function kr(t) {
      var e = I.Symbol || (I.Symbol = {});
      w(e, t) ||
        Lr(e, t, {
          value: Pr.f(t)
        });
    };

  kr("iterator");

  var Ir = function Ir(t) {
      return function(e, n) {
        var r,
          o,
          i = String(y(e)),
          a = z(n),
          s = i.length;
        return a < 0 || a >= s
          ? t
            ? ""
            : void 0
          : (r = i.charCodeAt(a)) < 55296 ||
            r > 56319 ||
            a + 1 === s ||
            (o = i.charCodeAt(a + 1)) < 56320 ||
            o > 57343
          ? t
            ? i.charAt(a)
            : r
          : t
          ? slice$3(i).call(i, a, a + 2)
          : o - 56320 + ((r - 55296) << 10) + 65536;
      };
    },
    Mr = {
      codeAt: Ir(!1),
      charAt: Ir(!0)
    }.charAt,
    Dr = dn.set,
    Rr = dn.getterFor("String Iterator");

  Gn(
    String,
    "String",
    function(t) {
      Dr(this, {
        type: "String Iterator",
        string: String(t),
        index: 0
      });
    },
    function() {
      var t,
        e = Rr(this),
        n = e.string,
        r = e.index;
      return r >= n.length
        ? {
            value: void 0,
            done: !0
          }
        : ((t = Mr(n, r)),
          (e.index += t.length),
          {
            value: t,
            done: !1
          });
    }
  );

  var Br = Pr.f("iterator"),
    Fr = freeze$2({
      __proto__: null
    }),
    Hr = {
      f: getOwnPropertySymbols$2
    },
    Ur = forEach$2(ve),
    Vr = nn("hidden"),
    Gr = At("toPrimitive"),
    Jr = dn.set,
    Wr = dn.getterFor("Symbol"),
    zr = Object.prototype,
    _qr = o.Symbol,
    Yr = kt("JSON", "stringify"),
    $r = N.f,
    Qr = F.f,
    Xr = We.f,
    Zr = c.f,
    Kr = bt("symbols"),
    to = bt("op-symbols"),
    eo = bt("string-to-symbol-registry"),
    no = bt("symbol-to-string-registry"),
    ro = bt("wks"),
    oo = o.QObject,
    io = !oo || !oo.prototype || !oo.prototype.findChild,
    ao =
      a &&
      i(function() {
        return (
          7 !=
          An(
            Qr({}, "a", {
              get: function get() {
                return Qr(this, "a", {
                  value: 7
                }).a;
              }
            })
          ).a
        );
      })
        ? function(t, e, n) {
            var r = $r(zr, e);
            r && delete zr[e], Qr(t, e, n), r && t !== zr && Qr(zr, e, r);
          }
        : Qr,
    so = function so(t, e) {
      var n = (Kr[t] = An(_qr.prototype));
      return (
        Jr(n, {
          type: "Symbol",
          tag: t,
          description: e
        }),
        a || (n.description = e),
        n
      );
    },
    uo = _t
      ? function(t) {
          return "symbol" == _typeof_1(t);
        }
      : function(t) {
          return Object(t) instanceof _qr;
        },
    co = function co(t, e, n) {
      t === zr && co(to, e, n), R(t);
      var r = m(e, !0);
      return (
        R(n),
        w(Kr, r)
          ? (n.enumerable
              ? (w(t, Vr) && t[Vr][r] && (t[Vr][r] = !1),
                (n = An(n, {
                  enumerable: l(0, !1)
                })))
              : (w(t, Vr) || Qr(t, Vr, l(1, {})), (t[Vr][r] = !0)),
            ao(t, r, n))
          : Qr(t, r, n)
      );
    },
    lo = function lo(t, e) {
      var _context14;

      R(t);

      var n = g(e),
        r = concat$2((_context14 = Sn(n))).call(_context14, yo(n));

      return (
        Ur(r, function(e) {
          (a && !po.call(n, e)) || co(t, e, n[e]);
        }),
        t
      );
    },
    po = function po(t) {
      var e = m(t, !0),
        n = Zr.call(this, e);
      return (
        !(this === zr && w(Kr, e) && !w(to, e)) &&
        (!(n || !w(this, e) || !w(Kr, e) || (w(this, Vr) && this[Vr][e])) || n)
      );
    },
    fo = function fo(t, e) {
      var n = g(t),
        r = m(e, !0);

      if (n !== zr || !w(Kr, r) || w(to, r)) {
        var o = $r(n, r);
        return (
          !o || !w(Kr, r) || (w(n, Vr) && n[Vr][r]) || (o.enumerable = !0), o
        );
      }
    },
    ho = function ho(t) {
      var e = Xr(g(t)),
        n = [];
      return (
        Ur(e, function(t) {
          w(Kr, t) || w(De, t) || n.push(t);
        }),
        n
      );
    },
    yo = function yo(t) {
      var e = t === zr,
        n = Xr(e ? to : g(t)),
        r = [];
      return (
        Ur(n, function(t) {
          !w(Kr, t) || (e && !w(zr, t)) || r.push(Kr[t]);
        }),
        r
      );
    };

  if (
    (Tt ||
      (Fn(
        (_qr = function qr() {
          if (this instanceof _qr)
            throw TypeError("Symbol is not a constructor");

          var t =
              arguments.length && void 0 !== arguments[0]
                ? String(arguments[0])
                : void 0,
            e = Ot(t),
            n = function n(t) {
              this === zr && n.call(to, t),
                w(this, Vr) && w(this[Vr], e) && (this[Vr][e] = !1),
                ao(this, e, l(1, t));
            };

          return (
            a &&
              io &&
              ao(zr, e, {
                configurable: !0,
                set: n
              }),
            so(e, t)
          );
        }).prototype,
        "toString",
        function() {
          return Wr(this).tag;
        }
      ),
      Fn(_qr, "withoutSetter", function(t) {
        return so(Ot(t), t);
      }),
      (c.f = po),
      (F.f = co),
      (N.f = fo),
      (Ue.f = We.f = ho),
      (Hr.f = yo),
      (Pr.f = function(t) {
        return so(At(t), t);
      }),
      a &&
        Qr(_qr.prototype, "description", {
          configurable: !0,
          get: function get() {
            return Wr(this).description;
          }
        })),
    G(
      {
        global: !0,
        wrap: !0,
        forced: !Tt,
        sham: !Tt
      },
      {
        Symbol: _qr
      }
    ),
    Ur(Sn(ro), function(t) {
      kr(t);
    }),
    G(
      {
        target: "Symbol",
        stat: !0,
        forced: !Tt
      },
      {
        for: function _for(t) {
          var e = String(t);
          if (w(eo, e)) return eo[e];

          var n = _qr(e);

          return (eo[e] = n), (no[n] = e), n;
        },
        keyFor: function keyFor(t) {
          if (!uo(t)) throw TypeError(t + " is not a symbol");
          if (w(no, t)) return no[t];
        },
        useSetter: function useSetter() {
          io = !0;
        },
        useSimple: function useSimple() {
          io = !1;
        }
      }
    ),
    G(
      {
        target: "Object",
        stat: !0,
        forced: !Tt,
        sham: !a
      },
      {
        create: function create(t, e) {
          return void 0 === e ? An(t) : lo(An(t), e);
        },
        defineProperty: co,
        defineProperties: lo,
        getOwnPropertyDescriptor: fo
      }
    ),
    G(
      {
        target: "Object",
        stat: !0,
        forced: !Tt
      },
      {
        getOwnPropertyNames: ho,
        getOwnPropertySymbols: yo
      }
    ),
    G(
      {
        target: "Object",
        stat: !0,
        forced: i(function() {
          Hr.f(1);
        })
      },
      {
        getOwnPropertySymbols: function getOwnPropertySymbols(t) {
          return Hr.f(gt(t));
        }
      }
    ),
    Yr)
  ) {
    var go =
      !Tt ||
      i(function() {
        var t = _qr();

        return (
          "[null]" != Yr([t]) ||
          "{}" !=
            Yr({
              a: t
            }) ||
          "{}" != Yr(Object(t))
        );
      });
    G(
      {
        target: "JSON",
        stat: !0,
        forced: go
      },
      {
        stringify: function stringify(t, e, n) {
          for (var r, o = [t], i = 1; arguments.length > i; ) {
            o.push(arguments[i++]);
          }

          if (((r = e), (v(e) || void 0 !== t) && !uo(t)))
            return (
              vt(e) ||
                (e = function e(t, _e3) {
                  if (
                    ("function" == typeof r && (_e3 = r.call(this, t, _e3)),
                    !uo(_e3))
                  )
                    return _e3;
                }),
              (o[1] = e),
              Yr.apply(null, o)
            );
        }
      }
    );
  }

  _qr.prototype[Gr] || H(_qr.prototype, Gr, _qr.prototype.valueOf),
    Rn(_qr, "Symbol"),
    (De[Vr] = !0),
    kr("asyncIterator");

  var vo = freeze$2({
    __proto__: null
  });

  kr("hasInstance"),
    kr("isConcatSpreadable"),
    kr("match"),
    kr("matchAll"),
    kr("replace"),
    kr("search"),
    kr("species"),
    kr("split"),
    kr("toPrimitive"),
    kr("toStringTag"),
    kr("unscopables"),
    Rn(Math, "Math", !0),
    Rn(o.JSON, "JSON", !0),
    n(Fr),
    n(vo);
  var mo = I.Symbol;
  kr("asyncDispose"),
    kr("dispose"),
    kr("observable"),
    kr("patternMatch"),
    kr("replaceAll");
  var bo = mo,
    wo =
      (e(function(t) {
        function e(n) {
          return (
            (t.exports = e =
              "function" == typeof bo && "symbol" == _typeof_1(Br)
                ? function(t) {
                    return _typeof_1(t);
                  }
                : function(t) {
                    return t &&
                      "function" == typeof bo &&
                      t.constructor === bo &&
                      t !== bo.prototype
                      ? "symbol"
                      : _typeof_1(t);
                  }),
            e(n)
          );
        }

        t.exports = e;
      }),
      assign$2),
    So = defineProperty$5,
    Oo =
      !wo ||
      i(function() {
        var _context15;

        if (
          a &&
          1 !==
            wo(
              {
                b: 1
              },
              wo(
                So({}, "a", {
                  enumerable: !0,
                  get: function get() {
                    So(this, "b", {
                      value: 3,
                      enumerable: !1
                    });
                  }
                }),
                {
                  b: 2
                }
              )
            ).b
        )
          return !0;

        var t = {},
          e = {},
          n = symbol$4();

        return (
          (t[n] = 7),
          forEach$2((_context15 = "abcdefghijklmnopqrst".split(""))).call(
            _context15,
            function(t) {
              e[t] = t;
            }
          ),
          7 != wo({}, t)[n] || "abcdefghijklmnopqrst" != Sn(wo({}, e)).join("")
        );
      })
        ? function(t, e) {
            for (
              var n = gt(t), r = arguments.length, o = 1, i = Hr.f, s = c.f;
              r > o;

            ) {
              for (
                var u,
                  l = h(arguments[o++]),
                  p = i
                    ? concat$2((_context16 = Sn(l))).call(_context16, i(l))
                    : Sn(l),
                  f = p.length,
                  d = 0;
                f > d;

              ) {
                var _context16;

                (u = p[d++]), (a && !s.call(l, u)) || (n[u] = l[u]);
              }
            }

            return n;
          }
        : wo;
  G(
    {
      target: "Object",
      stat: !0,
      forced: assign$2 !== Oo
    },
    {
      assign: Oo
    }
  );
  I.Object.assign;

  var To = function To(t) {
      return function(e, n, r, o) {
        M(n);
        var i = gt(e),
          a = h(i),
          s = Y(i.length),
          u = t ? s - 1 : 0,
          c = t ? -1 : 1;
        if (r < 2)
          for (;;) {
            if (u in a) {
              (o = a[u]), (u += c);
              break;
            }

            if (((u += c), t ? u < 0 : s <= u))
              throw TypeError("Reduce of empty array with no initial value");
          }

        for (; t ? u >= 0 : s > u; u += c) {
          u in a && (o = n(o, a[u], u, i));
        }

        return o;
      };
    },
    _o = {
      left: To(!1),
      right: To(!0)
    }.left,
    Eo = tt("reduce"),
    No = ot("reduce", {
      1: 0
    });

  G(
    {
      target: "Array",
      proto: !0,
      forced: !Eo || !No
    },
    {
      reduce: function reduce(t) {
        return _o(
          this,
          t,
          arguments.length,
          arguments.length > 1 ? arguments[1] : void 0
        );
      }
    }
  );

  reduce$2(ft("Array"));

  var jo = i(function() {
    Sn(1);
  });
  G(
    {
      target: "Object",
      stat: !0,
      forced: jo
    },
    {
      keys: function keys(t) {
        return Sn(gt(t));
      }
    }
  );

  keys$6(I.Object);

  function Ao(t, e, n) {
    this._init(t, e, n);
  }

  !(function(t) {
    (t.prototype._init = function(t, e, n) {
      if (((this.videojs = window.videojs), !this.videojs))
        throw new Error("本组件依赖videojs库，请先引入。");
      return (
        (this.options_ = e),
        (this.el_ = t),
        (this.readyCallback_ = n),
        (this.retryTime = 0),
        (this.maxRetryTime = 3),
        (this.waitingInterval = 5e3),
        (this.waitingTimer = null),
        (this.errorInterval = 5e3),
        (this.errorTimer = null),
        this.setEnv(),
        this.setOptions(e),
        this.initPlayer(n),
        this.player_
      );
    }),
      (t.prototype.setEnv = function() {
        var t = this;
        this.addLang(), this.addSnapButton();

        var e = function e(_e4) {
          console.log(_e4, "you're offline"),
            t.player_ && t.errorHandler("offline");
        };

        window.addEventListener("online", function(e) {
          console.log(e, "you're online"),
            t.player_ &&
              (t.player_.error(null),
              t.player_.src(t.player_.options_.sources),
              t.player_.play());
        }),
          window.addEventListener("offline", e),
          navigator.onLine || e(null);
      }),
      (t.prototype.addLang = function() {
        this.videojs.addLanguage("zh-CN", Yt);
      }),
      (t.prototype.setOptions = function() {
        var t =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          e = [
            "playToggle",
            "currentTimeDisplay",
            "timeDivider",
            "durationDisplay",
            "progressControl",
            "liveDisplay",
            "seekToLive",
            "customControlSpacer",
            "snapButton",
            "playbackRateMenuButton",
            "chaptersButton",
            "descriptionsButton",
            "volumePanel",
            "subsCapsButton",
            "audioTrackButton",
            "fullscreenToggle"
          ];
        "exitPictureInPicture" in document &&
          qt(e).call(e, e.length - 1, 0, "pictureInPictureToggle");
        var n = {
          language: "zh-CN",
          controls: !0,
          autoplay: !1,
          techOrder: ["html5", "flvjs"],
          snap: {
            autoSave: !0
          },
          controlBar: {
            children: e,
            volumePanel: {
              inline: !1,
              vertical: !0
            }
          }
        };
        return (
          "live" === t.yunliMode
            ? (qt(e).call(e, 4, 1),
              (n.controlBar.timeDivider = !1),
              (n.controlBar.durationDisplay = !1))
            : (n.playbackRates = ["0.25", "0.5", "1", "2", "4", "8", "16"]),
          (n = this.videojs.mergeOptions(n, t)),
          (this.options_ = n),
          n
        );
      }),
      (t.prototype.initPlayer = function() {
        var t = this,
          e = this;
        return (
          (this.player_ = this.videojs(this.el_, this.options_, function() {
            e.replaceEvents(),
              e.replaceSpinner(),
              "history" === t.options_.yunliMode &&
                t.options_.duration &&
                e.replaceControlBarEvent(),
              t.readyCallback_ &&
                "function" == typeof t.readyCallback_ &&
                t.readyCallback_();
          })),
          this.player_.on("error", function(t) {
            var n;
            e.errorTimer && clearInterval(e.errorTimer);
            var r = e.player_.error();
            console.log("on error", r),
              (r &&
                yt((n = ["timeout", "offline", "notfound", "shutdown"])).call(
                  n,
                  r.message
                ) > -1) ||
                (navigator.onLine
                  ? r && 4 === r.code
                    ? e.errorHandler("notfound")
                    : r && r.code && e.errorHandler("shutdown")
                  : e.errorHandler("offline"));
          }),
          this.player_
        );
      });
  })(Ao),
    (function(t) {
      (t.prototype.addSnapButton = function() {
        var t = this,
          e = this.options_.snap || {},
          n = this.videojs.getComponent("Button"),
          r = this.videojs.extend(n, {
            constructor: function constructor() {
              n.apply(this, arguments), this.controlText("snap");
            },
            handleClick: function handleClick() {
              console.log("snap button click", this);

              try {
                var n = this.player_.el_.getElementsByTagName("video");
                n && (console.log("video", n), (n = n[0]));
                var r = e.width || n.videoWidth || n.offsetWidth,
                  o = e.height || n.videoHeight || n.offsetHeight,
                  i = document.createElement("canvas");
                (i.width = r),
                  (i.height = o),
                  i.getContext("2d").drawImage(n, 0, 0, r, o);
                var a = i.toDataURL("images/png");
                console.log("img", t),
                  t.options_.snap.autoSave && t.saveImage(a),
                  t.snapSuccess(a);
              } catch (e) {
                t.snapError(e);
              }
            },
            buildCSSClass: function buildCSSClass() {
              return "vjs-yunli-snap vjs-control vjs-button";
            }
          });
        this.videojs.registerComponent("snapButton", r);
      }),
        (t.prototype.saveImage = function(t) {
          var e = document.createElement("a");
          (e.href = t),
            (e.download = "".concat(new Date().getTime(), ".jpg")),
            e.click();
        }),
        (t.prototype.snapSuccess = function(t) {
          console.log("11111", this.options_);
          var e = this.options_.snap || {};
          e.onSuccess && e.onSuccess(t);
        }),
        (t.prototype.snapError = function(t) {
          console.log("1111", t);
          var e = this.options_.snap || {};
          e.onError && e.onError(t);
        });
    })(Ao),
    (function(t) {
      (t.prototype.errorHandler = function(t) {
        this.retryTime = 0;
        var e = this.player_;
        clearInterval(this.waitingTimer), clearInterval(this.errorTimer);
        console.log("err", t);
        var n,
          r = document.querySelector(".vjs-modal-dialog-content");
        (console.log("err", r), ae(e.pause()), e.error(t), r) &&
          (r.innerHTML = ie(
            (n = '\n      <div class="vjs-yunli-error">\n        <div class="vjs-yunli-'.concat(
              t,
              '"></div>\n        <div class="vjs-yunli-tip">'
            ))
          ).call(
            n,
            {
              timeout: "连接超时",
              offline: "无网络",
              shutdown: "视频中断",
              notfound: "视频未找到"
            }[t],
            "</div>\n      </div>\n    "
          ));
      }),
        (t.prototype.replaceSpinner = function() {
          var t = document.querySelector(".vjs-loading-spinner");
          t.innerHTML = "";

          for (var e = 0; e < 4; e++) {
            var n = document.createElement("i");
            n.classList.add("yl-spin-dot-item"), t.appendChild(n);
          }
        }),
        (t.prototype.replaceEvents = function() {
          var t = this;
          console.log("bindEvent");
          var e = this.options_,
            n = e.duration,
            r = e.yunliMode,
            o = this.player_;
          "history" === r &&
            n &&
            ((o.duration = function() {
              return n;
            }),
            o.on("ratechange", function() {
              console.log("ratechange", t.player_.playbackRate()),
                t.changePlayRate();
            })),
            (o.errorDisplay.el_.onclick = function(t) {
              t && t.preventDefault(),
                o.src(o.options_.sources || o.options_.src);
            }),
            o.on("pause", function(t) {}),
            o.on("waiting", function(e) {
              if (navigator.onLine) {
                clearInterval(t.waitingTimer),
                  (t.waitingTimer = Zt(function e() {
                    console.log("retry", t.retryTime),
                      (t.retryTime += 1),
                      t.waitingTimer && clearInterval(t.waitingTimer),
                      t.retryTime < 3
                        ? (ae(o.pause()),
                          ae(o.play()),
                          (t.waitingTimer = Zt(e, t.waitingInterval)))
                        : t.errorHandler("timeout");
                  }, t.waitingInterval)),
                  console.log("waiting", t.waitingInterval);
              } else t.errorHandler("offline");
            }),
            o.on("loadeddata", function(e) {
              console.log("loaded data"),
                (t.retryTime = 0),
                clearInterval(t.waitingTimer);
            });
        });
    })(Ao),
    (function(t) {
      (t.prototype.changePlayRate = function() {
        var t,
          e = this.player_.playbackRate() || 1;
        if (this.options_.changePlayRate) this.options_.changePlayRate(e);
        else {
          var n = {
              ctrlType: "play",
              param: e
            },
            r = {
              method: "PUT",
              url: ie(
                (t = "".concat(this.options_.yunliApiRoot, "/ylv/v1/history/"))
              ).call(t, this.player_.options_.sources[0].sessionId || ""),
              withCredentials: !0,
              json: !0,
              headers: {
                Accept: "application/json"
              },
              body: n
            };
          this.videojs.xhr(r, function(t) {
            console.log("resp", t);
          });
        }
      }),
        (t.prototype.jumpVideoTime = function(t) {
          var e;
          if (this.options_.jumpVideoTime)
            return (
              this.options_.jumpVideoTime(t), void this.player_.currentTime(t)
            );
          var n = {
              ctrlType: "jump",
              param: "".concat(t || 1)
            },
            r = {
              method: "put",
              url: ie(
                (e = "".concat(this.options_.yunliApiRoot, "/ylv/v1/history/"))
              ).call(e, this.player_.options_.sources[0].sessionId || ""),
              headers: {
                Accept: "application/json"
              },
              body: de(n)
            },
            o = this;
          this.videojs.xhr(r, function(e) {
            console.log("resp", e), o.player_.currentTime(t);
          });
        }),
        (t.prototype.replaceControlBarEvent = function() {
          var t = this.player_.controlBar.getChild("progressControl"),
            e = t.getChild("seekBar"),
            n = t.seekBar.getChild("playProgressBar");
          console.log("progressControl ", t);
          var r = this;
          (e.handleMouseMove = function(t) {
            if (
              (function(t) {
                return (
                  (void 0 === t.button && void 0 === t.buttons) ||
                  (0 === t.button && void 0 === t.buttons) ||
                  ("mouseup" === t.type && 0 === t.button && 0 === t.buttons) ||
                  (0 === t.button && 1 === t.buttons)
                );
              })(t)
            ) {
              var e,
                o = this.calculateDistance(t),
                i = this.player_.liveTracker;

              if (i && i.isLive()) {
                if (o >= 0.99) return void i.seekToLiveEdge();
                var a = i.seekableStart(),
                  s = i.liveCurrentTime();
                if (
                  ((e = a + o * i.liveWindow()) >= s && (e = s),
                  e <= a && (e = a + 0.1),
                  e === 1 / 0)
                )
                  return;
              } else
                (e = o * this.player_.duration()) === this.player_.duration() &&
                  (e -= 0.1);

              r.newTime = e;
              var u = this.player_.duration() || 100;
              console.log("newTime", e, this.player_.options_.duration);
              var c = ((e / u) * 100).toFixed(2);
              n.el_.style.width = "".concat(c, "%");
            }
          }),
            (e.handleMouseUp = function(t) {
              console.log("handleMouseUp", r.newTime),
                t && t.stopPropagation(),
                this.player_.scrubbing(!1),
                r.jumpVideoTime(this.newTime);
            });
        });
    })(Ao),
    (function(t) {
      (t.prototype.dispose = function() {
        this.player_ && this.player_.dispose();
      }),
        (t.prototype.play = function() {
          this.player_ && this.player_.play();
        }),
        (t.prototype.pause = function() {
          this.player_ && this.player_.pause();
        }),
        (t.prototype.src = function(t) {
          this.player_ && this.player_.src(t);
        });
    })(Ao);

  function ownKeys$1(object, enumerableOnly) {
    var keys = keys$3(object);
    if (getOwnPropertySymbols$2) {
      var symbols = getOwnPropertySymbols$2(object);
      if (enumerableOnly)
        symbols = filter$2(symbols).call(symbols, function(sym) {
          return getOwnPropertyDescriptor$3(object, sym).enumerable;
        });
      keys.push.apply(keys, symbols);
    }
    return keys;
  }

  function _objectSpread(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? arguments[i] : {};
      if (i % 2) {
        var _context2;
        forEach$2((_context2 = ownKeys$1(Object(source), true))).call(
          _context2,
          function(key) {
            defineProperty$7(target, key, source[key]);
          }
        );
      } else if (getOwnPropertyDescriptors$2) {
        defineProperties$1(target, getOwnPropertyDescriptors$2(source));
      } else {
        var _context3;
        forEach$2((_context3 = ownKeys$1(Object(source)))).call(
          _context3,
          function(key) {
            defineProperty$5(
              target,
              key,
              getOwnPropertyDescriptor$3(source, key)
            );
          }
        );
      }
    }
    return target;
  }

  function _createSuper(Derived) {
    return function() {
      var Super = getPrototypeOf$3(Derived),
        result;
      if (_isNativeReflectConstruct()) {
        var NewTarget = getPrototypeOf$3(this).constructor;
        result = construct$3(Super, arguments, NewTarget);
      } else {
        result = Super.apply(this, arguments);
      }
      return possibleConstructorReturn(this, result);
    };
  }

  function _isNativeReflectConstruct() {
    if (typeof Reflect === "undefined" || !construct$3) return false;
    if (construct$3.sham) return false;
    if (typeof Proxy === "function") return true;
    try {
      Date.prototype.toString.call(construct$3(Date, [], function() {}));
      return true;
    } catch (e) {
      return false;
    }
  }
  console.log("pppp", Ao);

  var YunliReactPlayer = /*#__PURE__*/ (function(_React$Component) {
    inherits(YunliReactPlayer, _React$Component);

    var _super = _createSuper(YunliReactPlayer);

    function YunliReactPlayer() {
      var _context;

      var _this;

      classCallCheck(this, YunliReactPlayer);

      for (
        var _len = arguments.length, args = new Array(_len), _key = 0;
        _key < _len;
        _key++
      ) {
        args[_key] = arguments[_key];
      }

      _this = _super.call.apply(
        _super,
        concat$2((_context = [this])).call(_context, args)
      );

      defineProperty$7(assertThisInitialized(_this), "player", void 0);

      defineProperty$7(assertThisInitialized(_this), "videoNode", void 0);

      return _this;
    }

    createClass(YunliReactPlayer, [
      {
        key: "componentDidMount",
        value: function componentDidMount() {
          // instantiate Video.js
          var opts = _objectSpread({}, this.props, {
            container: this.videoNode
          });

          this.player = new Ao(this.videoNode, this.props, function() {
            console.log("onPlayerReady", this);
          });
          console.log("this player", this.player);
        } // destroy player on unmount
      },
      {
        key: "componentWillUnmount",
        value: function componentWillUnmount() {
          if (this.player.player_) {
            this.player.dispose();
          }
        }
      },
      {
        key: "componentDidUpdate",
        value: function componentDidUpdate(prevProps) {
          if (this.player.player_) {
            this.player.src(prevProps.sources);
          }
        } // wrap the player in a div with a `data-vjs-player` attribute
        // so videojs won't create additional wrapper in the DOM
        // see https://github.com/videojs/video.js/pull/3856
      },
      {
        key: "render",
        value: function render() {
          var _this2 = this;

          console.log("vjs-player-react render", this.props);
          return /*#__PURE__*/ React.createElement(
            "div",
            {
              "data-vjs-player": true
            },
            /*#__PURE__*/ React.createElement("video", {
              crossOrigin: "use-credentials",
              ref: function ref(node) {
                return (_this2.videoNode = node);
              },
              className: "vjs-yunli video-js"
            })
          );
        }
      }
    ]);

    return YunliReactPlayer;
  })(React.Component);

  function _createSuper$1(Derived) {
    return function() {
      var Super = getPrototypeOf$3(Derived),
        result;
      if (_isNativeReflectConstruct$1()) {
        var NewTarget = getPrototypeOf$3(this).constructor;
        result = construct$3(Super, arguments, NewTarget);
      } else {
        result = Super.apply(this, arguments);
      }
      return possibleConstructorReturn(this, result);
    };
  }

  function _isNativeReflectConstruct$1() {
    if (typeof Reflect === "undefined" || !construct$3) return false;
    if (construct$3.sham) return false;
    if (typeof Proxy === "function") return true;
    try {
      Date.prototype.toString.call(construct$3(Date, [], function() {}));
      return true;
    } catch (e) {
      return false;
    }
  }
  var source = {
    //src: 'http://192.168.1.105:8080/video_his/http-199016-1587718264-7.m3u8',
    src: "http://192.168.1.102:8080/video/http-353799-1587979887-51.m3u8",
    type: "application/x-mpegURL",
    sessionId: "http-199016-1587718264-7"
  };
  /*
	let source = {
	  src: 'https://vjs.zencdn.net/v/oceans.mp4',
	  type: 'video/mp4'
	}

	let source = {
	  src: 'http://192.168.1.102:8080/video/34020000001320000163.flv',
	  //src: 'https://mister-ben.github.io/videojs-flvjs/bbb.flv',
	  type: 'video/x-flv'
	}
	*/

  var playerContainer = document.getElementById("videojs-player");
  var options = {
    sources: [source],
    autoplay: true,
    controls: true,
    techOrder: ["html5", "flvjs"],
    width: "600px",
    height: "450px",
    //yunliMode: 'live',
    yunliMode: "history",
    duration: 600,
    yunliApiRoot: "",
    //yunliApiRoot: 'http://192.168.1.102:8060',
    flvjs: {
      enableWorker: false
    }
  };

  var VjsPlayerReact = /*#__PURE__*/ (function(_React$Component) {
    inherits(VjsPlayerReact, _React$Component);

    var _super = _createSuper$1(VjsPlayerReact);

    function VjsPlayerReact() {
      classCallCheck(this, VjsPlayerReact);

      return _super.apply(this, arguments);
    }

    createClass(VjsPlayerReact, [
      {
        key: "render",
        value: function render() {
          return /*#__PURE__*/ React.createElement(YunliReactPlayer, options);
        }
      }
    ]);

    return VjsPlayerReact;
  })(React.Component);

  ReactDOM.render(
    /*#__PURE__*/ React.createElement(YunliReactPlayer, options),
    document.getElementById("app")
  );
});
