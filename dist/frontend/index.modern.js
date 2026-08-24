var Lv = Object.defineProperty;
var qv = (a, r, o) => r in a ? Lv(a, r, { enumerable: !0, configurable: !0, writable: !0, value: o }) : a[r] = o;
var Co = (a, r, o) => qv(a, typeof r != "symbol" ? r + "" : r, o);
function Uv(a, r) {
  for (var o = 0; o < r.length; o++) {
    const l = r[o];
    if (typeof l != "string" && !Array.isArray(l)) {
      for (const u in l)
        if (u !== "default" && !(u in a)) {
          const f = Object.getOwnPropertyDescriptor(l, u);
          f && Object.defineProperty(a, u, f.get ? f : {
            enumerable: !0,
            get: () => l[u]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(a, Symbol.toStringTag, { value: "Module" }));
}
function Wf(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var df = { exports: {} }, wo = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Og;
function Hv() {
  if (Og) return wo;
  Og = 1;
  var a = Symbol.for("react.transitional.element"), r = Symbol.for("react.fragment");
  function o(l, u, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), u.key !== void 0 && (d = "" + u.key), "key" in u) {
      f = {};
      for (var p in u)
        p !== "key" && (f[p] = u[p]);
    } else f = u;
    return u = f.ref, {
      $$typeof: a,
      type: l,
      key: d,
      ref: u !== void 0 ? u : null,
      props: f
    };
  }
  return wo.Fragment = r, wo.jsx = o, wo.jsxs = o, wo;
}
var Bg;
function $v() {
  return Bg || (Bg = 1, df.exports = Hv()), df.exports;
}
var T = $v(), pf = { exports: {} }, ze = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Dg;
function Gv() {
  if (Dg) return ze;
  Dg = 1;
  var a = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), l = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), b = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), w = Symbol.iterator;
  function R(A) {
    return A === null || typeof A != "object" ? null : (A = w && A[w] || A["@@iterator"], typeof A == "function" ? A : null);
  }
  var E = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, C = Object.assign, M = {};
  function B(A, P, ie) {
    this.props = A, this.context = P, this.refs = M, this.updater = ie || E;
  }
  B.prototype.isReactComponent = {}, B.prototype.setState = function(A, P) {
    if (typeof A != "object" && typeof A != "function" && A != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, A, P, "setState");
  }, B.prototype.forceUpdate = function(A) {
    this.updater.enqueueForceUpdate(this, A, "forceUpdate");
  };
  function $() {
  }
  $.prototype = B.prototype;
  function D(A, P, ie) {
    this.props = A, this.context = P, this.refs = M, this.updater = ie || E;
  }
  var j = D.prototype = new $();
  j.constructor = D, C(j, B.prototype), j.isPureReactComponent = !0;
  var z = Array.isArray;
  function G() {
  }
  var H = { H: null, A: null, T: null, S: null }, J = Object.prototype.hasOwnProperty;
  function te(A, P, ie) {
    var oe = ie.ref;
    return {
      $$typeof: a,
      type: A,
      key: P,
      ref: oe !== void 0 ? oe : null,
      props: ie
    };
  }
  function x(A, P) {
    return te(A.type, P, A.props);
  }
  function K(A) {
    return typeof A == "object" && A !== null && A.$$typeof === a;
  }
  function ne(A) {
    var P = { "=": "=0", ":": "=2" };
    return "$" + A.replace(/[=:]/g, function(ie) {
      return P[ie];
    });
  }
  var ee = /\/+/g;
  function ue(A, P) {
    return typeof A == "object" && A !== null && A.key != null ? ne("" + A.key) : P.toString(36);
  }
  function re(A) {
    switch (A.status) {
      case "fulfilled":
        return A.value;
      case "rejected":
        throw A.reason;
      default:
        switch (typeof A.status == "string" ? A.then(G, G) : (A.status = "pending", A.then(
          function(P) {
            A.status === "pending" && (A.status = "fulfilled", A.value = P);
          },
          function(P) {
            A.status === "pending" && (A.status = "rejected", A.reason = P);
          }
        )), A.status) {
          case "fulfilled":
            return A.value;
          case "rejected":
            throw A.reason;
        }
    }
    throw A;
  }
  function N(A, P, ie, oe, be) {
    var xe = typeof A;
    (xe === "undefined" || xe === "boolean") && (A = null);
    var Me = !1;
    if (A === null) Me = !0;
    else
      switch (xe) {
        case "bigint":
        case "string":
        case "number":
          Me = !0;
          break;
        case "object":
          switch (A.$$typeof) {
            case a:
            case r:
              Me = !0;
              break;
            case b:
              return Me = A._init, N(
                Me(A._payload),
                P,
                ie,
                oe,
                be
              );
          }
      }
    if (Me)
      return be = be(A), Me = oe === "" ? "." + ue(A, 0) : oe, z(be) ? (ie = "", Me != null && (ie = Me.replace(ee, "$&/") + "/"), N(be, P, ie, "", function(na) {
        return na;
      })) : be != null && (K(be) && (be = x(
        be,
        ie + (be.key == null || A && A.key === be.key ? "" : ("" + be.key).replace(
          ee,
          "$&/"
        ) + "/") + Me
      )), P.push(be)), 1;
    Me = 0;
    var ot = oe === "" ? "." : oe + ":";
    if (z(A))
      for (var Fe = 0; Fe < A.length; Fe++)
        oe = A[Fe], xe = ot + ue(oe, Fe), Me += N(
          oe,
          P,
          ie,
          xe,
          be
        );
    else if (Fe = R(A), typeof Fe == "function")
      for (A = Fe.call(A), Fe = 0; !(oe = A.next()).done; )
        oe = oe.value, xe = ot + ue(oe, Fe++), Me += N(
          oe,
          P,
          ie,
          xe,
          be
        );
    else if (xe === "object") {
      if (typeof A.then == "function")
        return N(
          re(A),
          P,
          ie,
          oe,
          be
        );
      throw P = String(A), Error(
        "Objects are not valid as a React child (found: " + (P === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : P) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Me;
  }
  function Q(A, P, ie) {
    if (A == null) return A;
    var oe = [], be = 0;
    return N(A, oe, "", "", function(xe) {
      return P.call(ie, xe, be++);
    }), oe;
  }
  function ae(A) {
    if (A._status === -1) {
      var P = A._result;
      P = P(), P.then(
        function(ie) {
          (A._status === 0 || A._status === -1) && (A._status = 1, A._result = ie);
        },
        function(ie) {
          (A._status === 0 || A._status === -1) && (A._status = 2, A._result = ie);
        }
      ), A._status === -1 && (A._status = 0, A._result = P);
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var ce = typeof reportError == "function" ? reportError : function(A) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var P = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof A == "object" && A !== null && typeof A.message == "string" ? String(A.message) : String(A),
        error: A
      });
      if (!window.dispatchEvent(P)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", A);
      return;
    }
    console.error(A);
  }, Te = {
    map: Q,
    forEach: function(A, P, ie) {
      Q(
        A,
        function() {
          P.apply(this, arguments);
        },
        ie
      );
    },
    count: function(A) {
      var P = 0;
      return Q(A, function() {
        P++;
      }), P;
    },
    toArray: function(A) {
      return Q(A, function(P) {
        return P;
      }) || [];
    },
    only: function(A) {
      if (!K(A))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return A;
    }
  };
  return ze.Activity = y, ze.Children = Te, ze.Component = B, ze.Fragment = o, ze.Profiler = u, ze.PureComponent = D, ze.StrictMode = l, ze.Suspense = h, ze.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = H, ze.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(A) {
      return H.H.useMemoCache(A);
    }
  }, ze.cache = function(A) {
    return function() {
      return A.apply(null, arguments);
    };
  }, ze.cacheSignal = function() {
    return null;
  }, ze.cloneElement = function(A, P, ie) {
    if (A == null)
      throw Error(
        "The argument must be a React element, but you passed " + A + "."
      );
    var oe = C({}, A.props), be = A.key;
    if (P != null)
      for (xe in P.key !== void 0 && (be = "" + P.key), P)
        !J.call(P, xe) || xe === "key" || xe === "__self" || xe === "__source" || xe === "ref" && P.ref === void 0 || (oe[xe] = P[xe]);
    var xe = arguments.length - 2;
    if (xe === 1) oe.children = ie;
    else if (1 < xe) {
      for (var Me = Array(xe), ot = 0; ot < xe; ot++)
        Me[ot] = arguments[ot + 2];
      oe.children = Me;
    }
    return te(A.type, be, oe);
  }, ze.createContext = function(A) {
    return A = {
      $$typeof: d,
      _currentValue: A,
      _currentValue2: A,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, A.Provider = A, A.Consumer = {
      $$typeof: f,
      _context: A
    }, A;
  }, ze.createElement = function(A, P, ie) {
    var oe, be = {}, xe = null;
    if (P != null)
      for (oe in P.key !== void 0 && (xe = "" + P.key), P)
        J.call(P, oe) && oe !== "key" && oe !== "__self" && oe !== "__source" && (be[oe] = P[oe]);
    var Me = arguments.length - 2;
    if (Me === 1) be.children = ie;
    else if (1 < Me) {
      for (var ot = Array(Me), Fe = 0; Fe < Me; Fe++)
        ot[Fe] = arguments[Fe + 2];
      be.children = ot;
    }
    if (A && A.defaultProps)
      for (oe in Me = A.defaultProps, Me)
        be[oe] === void 0 && (be[oe] = Me[oe]);
    return te(A, xe, be);
  }, ze.createRef = function() {
    return { current: null };
  }, ze.forwardRef = function(A) {
    return { $$typeof: p, render: A };
  }, ze.isValidElement = K, ze.lazy = function(A) {
    return {
      $$typeof: b,
      _payload: { _status: -1, _result: A },
      _init: ae
    };
  }, ze.memo = function(A, P) {
    return {
      $$typeof: g,
      type: A,
      compare: P === void 0 ? null : P
    };
  }, ze.startTransition = function(A) {
    var P = H.T, ie = {};
    H.T = ie;
    try {
      var oe = A(), be = H.S;
      be !== null && be(ie, oe), typeof oe == "object" && oe !== null && typeof oe.then == "function" && oe.then(G, ce);
    } catch (xe) {
      ce(xe);
    } finally {
      P !== null && ie.types !== null && (P.types = ie.types), H.T = P;
    }
  }, ze.unstable_useCacheRefresh = function() {
    return H.H.useCacheRefresh();
  }, ze.use = function(A) {
    return H.H.use(A);
  }, ze.useActionState = function(A, P, ie) {
    return H.H.useActionState(A, P, ie);
  }, ze.useCallback = function(A, P) {
    return H.H.useCallback(A, P);
  }, ze.useContext = function(A) {
    return H.H.useContext(A);
  }, ze.useDebugValue = function() {
  }, ze.useDeferredValue = function(A, P) {
    return H.H.useDeferredValue(A, P);
  }, ze.useEffect = function(A, P) {
    return H.H.useEffect(A, P);
  }, ze.useEffectEvent = function(A) {
    return H.H.useEffectEvent(A);
  }, ze.useId = function() {
    return H.H.useId();
  }, ze.useImperativeHandle = function(A, P, ie) {
    return H.H.useImperativeHandle(A, P, ie);
  }, ze.useInsertionEffect = function(A, P) {
    return H.H.useInsertionEffect(A, P);
  }, ze.useLayoutEffect = function(A, P) {
    return H.H.useLayoutEffect(A, P);
  }, ze.useMemo = function(A, P) {
    return H.H.useMemo(A, P);
  }, ze.useOptimistic = function(A, P) {
    return H.H.useOptimistic(A, P);
  }, ze.useReducer = function(A, P, ie) {
    return H.H.useReducer(A, P, ie);
  }, ze.useRef = function(A) {
    return H.H.useRef(A);
  }, ze.useState = function(A) {
    return H.H.useState(A);
  }, ze.useSyncExternalStore = function(A, P, ie) {
    return H.H.useSyncExternalStore(
      A,
      P,
      ie
    );
  }, ze.useTransition = function() {
    return H.H.useTransition();
  }, ze.version = "19.2.8", ze;
}
var Ng;
function Jf() {
  return Ng || (Ng = 1, pf.exports = Gv()), pf.exports;
}
var S = Jf();
const Se = /* @__PURE__ */ Wf(S), Ts = /* @__PURE__ */ Uv({
  __proto__: null,
  default: Se
}, [S]), mf = {}, Eo = {
  // India
  kolkata: { name: "Kolkata", country: "India", lat: 22.5726, lon: 88.3639, tz: "Asia/Kolkata", flag: "🇮🇳" },
  calcutta: { name: "Kolkata", country: "India", lat: 22.5726, lon: 88.3639, tz: "Asia/Kolkata", flag: "🇮🇳" },
  delhi: { name: "Delhi", country: "India", lat: 28.6139, lon: 77.209, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "new delhi": { name: "Delhi", country: "India", lat: 28.6139, lon: 77.209, tz: "Asia/Kolkata", flag: "🇮🇳" },
  mumbai: { name: "Mumbai", country: "India", lat: 19.076, lon: 72.8777, tz: "Asia/Kolkata", flag: "🇮🇳" },
  bombay: { name: "Mumbai", country: "India", lat: 19.076, lon: 72.8777, tz: "Asia/Kolkata", flag: "🇮🇳" },
  bengaluru: { name: "Bengaluru", country: "India", lat: 12.9716, lon: 77.5946, tz: "Asia/Kolkata", flag: "🇮🇳" },
  bangalore: { name: "Bengaluru", country: "India", lat: 12.9716, lon: 77.5946, tz: "Asia/Kolkata", flag: "🇮🇳" },
  jaipur: { name: "Jaipur", country: "India", lat: 26.9124, lon: 75.7873, tz: "Asia/Kolkata", flag: "🇮🇳" },
  agra: { name: "Agra", country: "India", lat: 27.1767, lon: 78.0081, tz: "Asia/Kolkata", flag: "🇮🇳" },
  chennai: { name: "Chennai", country: "India", lat: 13.0827, lon: 80.2707, tz: "Asia/Kolkata", flag: "🇮🇳" },
  hyderabad: { name: "Hyderabad", country: "India", lat: 17.385, lon: 78.4867, tz: "Asia/Kolkata", flag: "🇮🇳" },
  ahmedabad: { name: "Ahmedabad", country: "India", lat: 23.0225, lon: 72.5714, tz: "Asia/Kolkata", flag: "🇮🇳" },
  pune: { name: "Pune", country: "India", lat: 18.5204, lon: 73.8567, tz: "Asia/Kolkata", flag: "🇮🇳" },
  varanasi: { name: "Varanasi", country: "India", lat: 25.3176, lon: 82.9739, tz: "Asia/Kolkata", flag: "🇮🇳" },
  goa: { name: "Goa", country: "India", lat: 15.2993, lon: 74.124, tz: "Asia/Kolkata", flag: "🇮🇳" },
  kochi: { name: "Kochi", country: "India", lat: 9.9312, lon: 76.2673, tz: "Asia/Kolkata", flag: "🇮🇳" },
  amritsar: { name: "Amritsar", country: "India", lat: 31.634, lon: 74.8723, tz: "Asia/Kolkata", flag: "🇮🇳" },
  lucknow: { name: "Lucknow", country: "India", lat: 26.8467, lon: 80.9462, tz: "Asia/Kolkata", flag: "🇮🇳" },
  udaipur: { name: "Udaipur", country: "India", lat: 24.5854, lon: 73.7125, tz: "Asia/Kolkata", flag: "🇮🇳" },
  ajmer: { name: "Ajmer", country: "India", lat: 26.4499, lon: 74.6399, tz: "Asia/Kolkata", flag: "🇮🇳" },
  "ajmer sharif": { name: "Ajmer", country: "India", lat: 26.4499, lon: 74.6399, tz: "Asia/Kolkata", flag: "🇮🇳" },
  pushkar: { name: "Pushkar", country: "India", lat: 26.49, lon: 74.5509, tz: "Asia/Kolkata", flag: "🇮🇳" },
  rome: { name: "Rome", country: "Italy", lat: 41.9028, lon: 12.4964, tz: "Europe/Rome", flag: "🇮🇹" },
  paris: { name: "Paris", country: "France", lat: 48.8566, lon: 2.3522, tz: "Europe/Paris", flag: "🇫🇷" },
  london: { name: "London", country: "United Kingdom", lat: 51.5074, lon: -0.1278, tz: "Europe/London", flag: "🇬🇧" },
  tokyo: { name: "Tokyo", country: "Japan", lat: 35.6762, lon: 139.6503, tz: "Asia/Tokyo", flag: "🇯🇵" },
  kyoto: { name: "Kyoto", country: "Japan", lat: 35.0116, lon: 135.7681, tz: "Asia/Tokyo", flag: "🇯🇵" },
  "new york city": { name: "New York City", country: "United States", lat: 40.71427, lon: -74.00597, tz: "America/New_York", flag: "🇺🇸" },
  "new york": { name: "New York City", country: "United States", lat: 40.71427, lon: -74.00597, tz: "America/New_York", flag: "🇺🇸" },
  nyc: { name: "New York City", country: "United States", lat: 40.71427, lon: -74.00597, tz: "America/New_York", flag: "🇺🇸" },
  dubai: { name: "Dubai", country: "United Arab Emirates", lat: 25.2048, lon: 55.2708, tz: "Asia/Dubai", flag: "🇦🇪" },
  singapore: { name: "Singapore", country: "Singapore", lat: 1.3521, lon: 103.8198, tz: "Asia/Singapore", flag: "🇸🇬" },
  sydney: { name: "Sydney", country: "Australia", lat: -33.8688, lon: 151.2093, tz: "Australia/Sydney", flag: "🇦🇺" },
  berlin: { name: "Berlin", country: "Germany", lat: 52.52, lon: 13.405, tz: "Europe/Berlin", flag: "🇩🇪" },
  barcelona: { name: "Barcelona", country: "Spain", lat: 41.3851, lon: 2.1734, tz: "Europe/Madrid", flag: "🇪🇸" },
  amsterdam: { name: "Amsterdam", country: "Netherlands", lat: 52.3676, lon: 4.9041, tz: "Europe/Amsterdam", flag: "🇳🇱" },
  venice: { name: "Venice", country: "Italy", lat: 45.4408, lon: 12.3155, tz: "Europe/Rome", flag: "🇮🇹" },
  florence: { name: "Florence", country: "Italy", lat: 43.7696, lon: 11.2558, tz: "Europe/Rome", flag: "🇮🇹" },
  vienna: { name: "Vienna", country: "Austria", lat: 48.2082, lon: 16.3738, tz: "Europe/Vienna", flag: "🇦🇹" },
  prague: { name: "Prague", country: "Czech Republic", lat: 50.0755, lon: 14.4378, tz: "Europe/Prague", flag: "🇨🇿" },
  cairo: { name: "Cairo", country: "Egypt", lat: 30.0444, lon: 31.2357, tz: "Africa/Cairo", flag: "🇪🇬" },
  bangkok: { name: "Bangkok", country: "Thailand", lat: 13.7563, lon: 100.5018, tz: "Asia/Bangkok", flag: "🇹🇭" },
  "san francisco": { name: "San Francisco", country: "United States", lat: 37.7749, lon: -122.4194, tz: "America/Los_Angeles", flag: "🇺🇸" },
  "los angeles": { name: "Los Angeles", country: "United States", lat: 34.0522, lon: -118.2437, tz: "America/Los_Angeles", flag: "🇺🇸" },
  chicago: { name: "Chicago", country: "United States", lat: 41.8781, lon: -87.6298, tz: "America/Chicago", flag: "🇺🇸" },
  toronto: { name: "Toronto", country: "Canada", lat: 43.6532, lon: -79.3832, tz: "America/Toronto", flag: "🇨🇦" }
}, _g = {
  Rome: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
  Kolkata: "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1200&q=80",
  Delhi: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80",
  "New York City": "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80",
  Paris: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
  London: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
  Tokyo: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",
  Kyoto: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
  Mumbai: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80",
  Jaipur: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
  Agra: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80",
  Varanasi: "https://images.unsplash.com/photo-1561361058-c24e01c84f16?auto=format&fit=crop&w=1200&q=80",
  Dubai: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
  Singapore: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80",
  Barcelona: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&w=1200&q=80",
  default: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
}, mi = {
  museum: [
    "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1561714200-871f8eddb4c2?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1460574283810-2aab119d8511?auto=format&fit=crop&w=600&q=80"
  ],
  landmark: [
    "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1525874684015-58379d421a52?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80"
  ],
  historic: [
    "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1542820229-081e0c12af0b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1598324789736-4861f89564a0?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1569152811536-fb47aced8409?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1562979314-bee7453e911c?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1608037521244-f1c6a72b4b5b?auto=format&fit=crop&w=600&q=80"
  ],
  park: [
    "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504276048855-f3d60e69632f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?auto=format&fit=crop&w=600&q=80"
  ],
  viewpoint: [
    "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1561714200-871f8eddb4c2?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1445510861639-5651173bc5d5?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=600&q=80"
  ],
  default: [
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1530521954074-e64f4810b5d0?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504150558240-0b4fd8946624?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1534008757030-27299c4371b6?auto=format&fit=crop&w=600&q=80"
  ]
}, Yv = {
  eiffel: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80",
  louvre: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80",
  notre: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80",
  "arc de triomphe": "https://images.unsplash.com/photo-1509299349698-dd22323b5963?auto=format&fit=crop&w=600&q=80",
  "sacre coeur": "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=600&q=80",
  versailles: "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
  "statue of liberty": "https://images.unsplash.com/photo-1605130284535-11dd9eedc58a?auto=format&fit=crop&w=600&q=80",
  "empire state": "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=600&q=80",
  "central park": "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80",
  "times square": "https://images.unsplash.com/photo-1508997449629-303059a039c0?auto=format&fit=crop&w=600&q=80",
  "brooklyn bridge": "https://images.unsplash.com/photo-1518235506717-e1ed3306a89b?auto=format&fit=crop&w=600&q=80",
  "metropolitan museum": "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80",
  "high line": "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=600&q=80",
  "one world trade": "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=600&q=80",
  colosseum: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80",
  trevi: "https://images.unsplash.com/photo-1525874684015-58379d421a52?auto=format&fit=crop&w=600&q=80",
  pantheon: "https://images.unsplash.com/photo-1542820229-081e0c12af0b?auto=format&fit=crop&w=600&q=80",
  vatican: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80",
  sistine: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80",
  "roman forum": "https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=600&q=80",
  fushimi: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
  kinkaku: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
  "golden pavilion": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
  kiyomizu: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
  arashiyama: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80",
  bamboo: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80",
  gion: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
  nijo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80",
  "senso-ji": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
  skytree: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
  shibuya: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
  meiji: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80",
  "big ben": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80",
  "tower bridge": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80",
  buckingham: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80",
  westminster: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80",
  "taj mahal": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80",
  "hawa mahal": "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80",
  "amber fort": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80",
  "amer fort": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80",
  "city palace": "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80",
  "gateway of india": "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=80",
  "india gate": "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80",
  "qutub minar": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80",
  "red fort": "https://images.unsplash.com/photo-1598324789736-4861f89564a0?auto=format&fit=crop&w=600&q=80",
  "victoria memorial": "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=600&q=80",
  dargah: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80",
  "burj khalifa": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
  "marina bay": "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80",
  sagrada: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&w=600&q=80"
};
function Pv(a = "") {
  let r = 0;
  for (let o = 0; o < a.length; o++)
    r = Math.imul(31, r) + a.charCodeAt(o) | 0;
  return Math.abs(r);
}
const jg = {
  Rome: [
    {
      type: "Feature",
      properties: {
        name: "Colosseum (Flavian Amphitheatre)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Rome",
        formatted: "Piazza del Colosseo, 1, 00184 Roma",
        description: "Monumental ancient Roman amphitheater completed in 80 AD, the greatest surviving architectural marvel of the classical Roman Empire.",
        lon: 12.4922,
        lat: 41.8902,
        rating: 4.9,
        reviews: "188k",
        tag: "Ancient World Wonder",
        categoryType: "landmark",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [12.4922, 41.8902] }
    },
    {
      type: "Feature",
      properties: {
        name: "Trevi Fountain (Fontana di Trevi)",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "Rome",
        formatted: "Piazza di Trevi, 00187 Roma",
        description: "World-famous 18th-century Baroque fountain where legend holds that tossing a coin ensures your return to the Eternal City.",
        lon: 12.4833,
        lat: 41.9009,
        rating: 4.8,
        reviews: "142k",
        tag: "Baroque Masterpiece",
        categoryType: "landmark",
        mustSee: !0,
        duration: "30–60 min",
        image: "https://images.unsplash.com/photo-1525874684015-58379d421a52?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [12.4833, 41.9009] }
    },
    {
      type: "Feature",
      properties: {
        name: "Pantheon",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Rome",
        formatted: "Piazza della Rotonda, 00186 Roma",
        description: "Remarkably preserved ancient Roman temple with the world's largest unreinforced concrete dome and central open oculus.",
        lon: 12.4769,
        lat: 41.8986,
        rating: 4.9,
        reviews: "116k",
        tag: "Ancient Roman Temple",
        categoryType: "historic",
        mustSee: !0,
        duration: "1–1.5 hrs",
        image: "https://images.unsplash.com/photo-1542820229-081e0c12af0b?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [12.4769, 41.8986] }
    },
    {
      type: "Feature",
      properties: {
        name: "Vatican Museums & Sistine Chapel",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Rome",
        formatted: "Viale Vaticano, 00165 Roma",
        description: "Immense papacy art collections featuring classical Roman sculptures and Michelangelo's legendary ceiling in the Sistine Chapel.",
        lon: 12.4534,
        lat: 41.9067,
        rating: 4.9,
        reviews: "152k",
        tag: "Fine Arts Museum",
        categoryType: "museum",
        mustSee: !0,
        duration: "3–4 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [12.4534, 41.9067] }
    },
    {
      type: "Feature",
      properties: {
        name: "Capitoline Museums",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Rome",
        formatted: "Piazza del Campidoglio, 1, 00186 Roma",
        description: "World's oldest public museum complex containing exquisite collections of ancient Roman bronze statues, mosaics, and Renaissance paintings.",
        lon: 12.4828,
        lat: 41.8931,
        rating: 4.8,
        reviews: "38k",
        tag: "Ancient Art Museum",
        categoryType: "museum",
        mustSee: !1,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [12.4828, 41.8931] }
    },
    {
      type: "Feature",
      properties: {
        name: "Roman Forum & Palatine Hill",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Rome",
        formatted: "Via della Salara Vecchia, 5/6, 00186 Roma",
        description: "Sprawling archaeological heart of ancient Rome, featuring ruins of ancient temples, triumphal arches, and imperial basilicas.",
        lon: 12.4853,
        lat: 41.8925,
        rating: 4.8,
        reviews: "86k",
        tag: "Imperial Archaeological Ruins",
        categoryType: "historic",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [12.4853, 41.8925] }
    },
    {
      type: "Feature",
      properties: {
        name: "Villa Borghese Gardens",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Rome",
        formatted: "Piazzale Napoleone I, 00197 Roma",
        description: "Lush 197-acre English-style landscaped park with serene lakes, shaded promenades, and the scenic Pincio Terrace overlooking Rome.",
        lon: 12.4863,
        lat: 41.9134,
        rating: 4.7,
        reviews: "64k",
        tag: "Scenic Landscape Parkland",
        categoryType: "viewpoint",
        mustSee: !1,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [12.4863, 41.9134] }
    }
  ],
  Kolkata: [
    {
      type: "Feature",
      properties: {
        name: "Victoria Memorial",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Kolkata",
        formatted: "Victoria Memorial Hall, 1, Queens Way, Maidan, Kolkata, West Bengal 700071",
        description: "Opulent white Makrana marble palace and museum built between 1906 and 1921, surrounded by 64 acres of lush landscaped gardens.",
        lon: 88.3426,
        lat: 22.5448,
        rating: 4.8,
        reviews: "92k",
        tag: "Grand White Marble Palace",
        categoryType: "landmark",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [88.3426, 22.5448] }
    },
    {
      type: "Feature",
      properties: {
        name: "Howrah Bridge (Rabindra Setu)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Kolkata",
        formatted: "Howrah Bridge, Kolkata, West Bengal 700001",
        description: "Iconic 1943 balanced cantilever suspension bridge over the Hooghly River, one of the busiest engineering marvels in the world.",
        lon: 88.3468,
        lat: 22.5851,
        rating: 4.8,
        reviews: "78k",
        tag: "Iconic Cantilever Bridge",
        categoryType: "landmark",
        mustSee: !0,
        duration: "1 hr",
        image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [88.3468, 22.5851] }
    },
    {
      type: "Feature",
      properties: {
        name: "Indian Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Kolkata",
        formatted: "27, Jawaharlal Nehru Rd, Park Street area, Kolkata, West Bengal 700016",
        description: "The ninth oldest museum in the world and largest museum in India, housing rare collections of antiques, armors, fossils, and Egyptian mummies.",
        lon: 88.3512,
        lat: 22.5579,
        rating: 4.7,
        reviews: "46k",
        tag: "National Heritage Museum",
        categoryType: "museum",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [88.3512, 22.5579] }
    },
    {
      type: "Feature",
      properties: {
        name: "Dakshineswar Kali Temple",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Kolkata",
        formatted: "Dakshineswar, Kolkata, West Bengal 700076",
        description: "Historic 1855 Navaratna Hindu temple located along the Hooghly River, closely associated with the mystic saint Ramakrishna Paramahamsa.",
        lon: 88.3576,
        lat: 22.6548,
        rating: 4.9,
        reviews: "84k",
        tag: "Historic River Temple",
        categoryType: "historic",
        mustSee: !0,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [88.3576, 22.6548] }
    },
    {
      type: "Feature",
      properties: {
        name: "Marble Palace Kolkata",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Kolkata",
        formatted: "46, Muktaram Babu St, Jorasanko, Kolkata, West Bengal 700007",
        description: "Exquisite 1835 neoclassical mansion featuring grand Italian marble walls, Western sculptures, and paintings by Rubens and Sir Joshua Reynolds.",
        lon: 88.3592,
        lat: 22.5824,
        rating: 4.6,
        reviews: "18k",
        tag: "Neoclassical Art Mansion",
        categoryType: "museum",
        mustSee: !1,
        duration: "1.5 hrs",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [88.3592, 22.5824] }
    },
    {
      type: "Feature",
      properties: {
        name: "Princep Ghat",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Kolkata",
        formatted: "Strand Rd, Vidyasagar Setu, Kolkata, West Bengal 700021",
        description: "Romantic 1841 Greek and Gothic Palladian porch along the riverbank offering scenic wooden boat rides beneath the Vidyasagar Setu.",
        lon: 88.3323,
        lat: 22.5542,
        rating: 4.7,
        reviews: "52k",
        tag: "Riverside Heritage Promenade",
        categoryType: "viewpoint",
        mustSee: !1,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [88.3323, 22.5542] }
    },
    {
      type: "Feature",
      properties: {
        name: "Eco Park (Prakriti Tirtha)",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Kolkata",
        formatted: "Major Arterial Road, Action Area II, New Town, Kolkata, West Bengal 700156",
        description: "India's largest urban park covering 480 acres, featuring a 104-acre water body, 7 Wonders of the World replicas, and butterfly gardens.",
        lon: 88.4654,
        lat: 22.6025,
        rating: 4.8,
        reviews: "68k",
        tag: "Grand Eco Parkland",
        categoryType: "viewpoint",
        mustSee: !1,
        duration: "3–4 hrs",
        image: "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [88.4654, 22.6025] }
    }
  ],
  Delhi: [
    {
      type: "Feature",
      properties: {
        name: "India Gate",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Delhi",
        formatted: "Rajpath, India Gate, New Delhi, Delhi 110001",
        description: "Prominent 42-meter-tall war memorial archway standing on the Rajpath ceremonial boulevard, surrounded by lush lawns and fountains.",
        lon: 77.2295,
        lat: 28.6129,
        rating: 4.8,
        reviews: "142k",
        tag: "War Memorial Arch",
        categoryType: "landmark",
        mustSee: !0,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.2295, 28.6129] }
    },
    {
      type: "Feature",
      properties: {
        name: "National Museum, New Delhi",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Delhi",
        formatted: "Janpath, Connaught Place, New Delhi, Delhi 110001",
        description: "India's premier museum holding over 200,000 works of art spanning Harappan civilization relics, bronze statues, and ancient manuscripts.",
        lon: 77.2193,
        lat: 28.6118,
        rating: 4.8,
        reviews: "26k",
        tag: "Fine Arts Museum",
        categoryType: "museum",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.2193, 28.6118] }
    },
    {
      type: "Feature",
      properties: {
        name: "National Gallery of Modern Art (NGMA)",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Delhi",
        formatted: "Jaipur House, Shershah Rd, Near India Gate, New Delhi, Delhi 110003",
        description: "Premier art gallery housed in the former palace of the Maharaja of Jaipur, featuring masterpieces of modern Indian art.",
        lon: 77.2346,
        lat: 28.6105,
        rating: 4.7,
        reviews: "18k",
        tag: "Modern Art Museum",
        categoryType: "museum",
        mustSee: !1,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.2346, 28.6105] }
    },
    {
      type: "Feature",
      properties: {
        name: "Qutub Minar Complex",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Delhi",
        formatted: "Seth Sarai, Mehrauli, New Delhi, Delhi 110030",
        description: "Towering 72.5-meter UNESCO World Heritage minaret built of red sandstone in 1192, featuring intricate Qur'anic carvings.",
        lon: 77.1855,
        lat: 28.5244,
        rating: 4.9,
        reviews: "98k",
        tag: "UNESCO World Heritage",
        categoryType: "historic",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.1855, 28.5244] }
    },
    {
      type: "Feature",
      properties: {
        name: "Red Fort (Lal Qila)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Delhi",
        formatted: "Netaji Subhash Marg, Lal Qila, Chandni Chowk, New Delhi, Delhi 110006",
        description: "Historic 17th-century Mughal red sandstone fortress and seat of the Mughal Emperors, home to magnificent royal halls and museums.",
        lon: 77.241,
        lat: 28.6562,
        rating: 4.8,
        reviews: "115k",
        tag: "Mughal Fortress",
        categoryType: "historic",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1598324789736-4861f89564a0?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.241, 28.6562] }
    },
    {
      type: "Feature",
      properties: {
        name: "Humayun's Tomb",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Delhi",
        formatted: "Mathura Road, Nizamuddin East, New Delhi, Delhi 110013",
        description: "Magnificent UNESCO World Heritage 16th-century Persian garden tomb of Mughal Emperor Humayun, architectural precursor to the Taj Mahal.",
        lon: 77.2507,
        lat: 28.5933,
        rating: 4.9,
        reviews: "68k",
        tag: "UNESCO Heritage Tomb",
        categoryType: "historic",
        mustSee: !0,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1585136917192-e4235e985856?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.2507, 28.5933] }
    },
    {
      type: "Feature",
      properties: {
        name: "Lotus Temple (Bahá'í House of Worship)",
        categories: ["tourism.sights", "tourism.attraction"],
        city: "Delhi",
        formatted: "Lotus Temple Rd, Bahapur, Kalkaji, New Delhi, Delhi 110019",
        description: "Breathtaking lotus petal-shaped white marble Bahá'í temple renowned for its striking modern architecture and tranquil ambiance.",
        lon: 77.2588,
        lat: 28.5535,
        rating: 4.7,
        reviews: "82k",
        tag: "Modern Architectural Marvel",
        categoryType: "landmark",
        mustSee: !1,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1592635196078-9fdc757f27f4?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.2588, 28.5535] }
    },
    {
      type: "Feature",
      properties: {
        name: "Lodhi Garden",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Delhi",
        formatted: "Lodhi Rd, Lodhi Gardens, Lodhi Estate, New Delhi, Delhi 110003",
        description: "Serene 90-acre heritage city park containing 15th-century Sayyid and Lodi dynasty tombs surrounded by landscaped lawns.",
        lon: 77.2197,
        lat: 28.5931,
        rating: 4.8,
        reviews: "45k",
        tag: "Heritage Botanical Garden",
        categoryType: "viewpoint",
        mustSee: !1,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [77.2197, 28.5931] }
    }
  ],
  "New York City": [
    {
      type: "Feature",
      properties: {
        name: "Empire State Building",
        categories: ["tourism.sights", "building.historic", "heritage"],
        city: "New York",
        formatted: "350 5th Ave, New York, NY 10118",
        description: "Iconic 102-story Art Deco skyscraper in Midtown Manhattan offering open-air 360° observatory views across NYC.",
        lon: -73.9857,
        lat: 40.7484,
        rating: 4.8,
        reviews: "32.4k",
        tag: "Iconic Skyscraper",
        categoryType: "landmark",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-73.9857, 40.7484] }
    },
    {
      type: "Feature",
      properties: {
        name: "Statue of Liberty & Ellis Island",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "New York",
        formatted: "New York Harbor, New York, NY 10004",
        description: "Colossal neoclassical sculpture on Liberty Island gifted by France in 1886, a universal symbol of freedom and democracy.",
        lon: -74.0445,
        lat: 40.6892,
        rating: 4.9,
        reviews: "88.5k",
        tag: "National Monument",
        categoryType: "landmark",
        mustSee: !0,
        duration: "3–4 hrs",
        image: "https://images.unsplash.com/photo-1605130284535-11dd9eedc58a?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-74.0445, 40.6892] }
    },
    {
      type: "Feature",
      properties: {
        name: "The Metropolitan Museum of Art",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "New York",
        formatted: "1000 5th Ave, New York, NY 10028",
        description: "One of the world's premier art institutions, showcasing over two million works spanning 5,000 years of human culture.",
        lon: -73.9632,
        lat: 40.7794,
        rating: 4.9,
        reviews: "54.2k",
        tag: "Fine Arts Museum",
        categoryType: "museum",
        mustSee: !0,
        duration: "3–5 hrs",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-73.9632, 40.7794] }
    },
    {
      type: "Feature",
      properties: {
        name: "Brooklyn Bridge",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "New York",
        formatted: "Brooklyn Bridge, New York, NY 10038",
        description: "Historic 1883 hybrid cable-stayed suspension bridge connecting Manhattan and Brooklyn with iconic neo-Gothic stone towers.",
        lon: -73.9969,
        lat: 40.7061,
        rating: 4.8,
        reviews: "94.1k",
        tag: "Historic Suspension Bridge",
        categoryType: "landmark",
        mustSee: !0,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1518235506717-e1ed3306a89b?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-73.9969, 40.7061] }
    },
    {
      type: "Feature",
      properties: {
        name: "Central Park Belvedere Castle",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "New York",
        formatted: "Central Park, New York, NY 10024",
        description: "Charming 1869 Gothic stone folly situated atop Vista Rock, offering sweeping views of the Turtle Pond and Great Lawn.",
        lon: -73.9696,
        lat: 40.7796,
        rating: 4.7,
        reviews: "18.9k",
        tag: "Scenic Parkland",
        categoryType: "viewpoint",
        mustSee: !1,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-73.9696, 40.7796] }
    },
    {
      type: "Feature",
      properties: {
        name: "Times Square & Broadway",
        categories: ["tourism.sights", "tourism.attraction"],
        city: "New York",
        formatted: "Manhattan, NY 10036",
        description: "Major commercial intersection, tourist destination, and entertainment center known for bright digital billboards and Broadway theaters.",
        lon: -73.9855,
        lat: 40.758,
        rating: 4.8,
        reviews: "112k",
        tag: "Entertainment District",
        categoryType: "landmark",
        mustSee: !0,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1508997449629-303059a039c0?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-73.9855, 40.758] }
    }
  ],
  Paris: [
    {
      type: "Feature",
      properties: {
        name: "Eiffel Tower",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "Paris",
        formatted: "Champ de Mars, 5 Av. Anatole France, 75007 Paris",
        description: "World-famous 330-meter wrought-iron lattice tower built for the 1889 Exposition Universelle, offering sweeping views over Paris.",
        lon: 2.2945,
        lat: 48.8584,
        rating: 4.9,
        reviews: "128k",
        tag: "World Wonder",
        categoryType: "landmark",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.2945, 48.8584] }
    },
    {
      type: "Feature",
      properties: {
        name: "Louvre Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Paris",
        formatted: "Rue de Rivoli, 75001 Paris",
        description: "World's largest and most visited museum, housing over 35,000 works including the Mona Lisa, Venus de Milo, and Winged Victory.",
        lon: 2.3376,
        lat: 48.8606,
        rating: 4.9,
        reviews: "96.5k",
        tag: "Fine Arts Museum",
        categoryType: "museum",
        mustSee: !0,
        duration: "4–6 hrs",
        image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.3376, 48.8606] }
    },
    {
      type: "Feature",
      properties: {
        name: "Notre-Dame Cathedral",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Paris",
        formatted: "6 Parvis Notre-Dame - Pl. Jean-Paul II, 75004 Paris",
        description: "Magnificent 12th-century French Gothic cathedral on Île de la Cité, famous for its flying buttresses, rose windows, and gargoyles.",
        lon: 2.3499,
        lat: 48.853,
        rating: 4.8,
        reviews: "108k",
        tag: "Gothic Cathedral",
        categoryType: "historic",
        mustSee: !0,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.3499, 48.853] }
    },
    {
      type: "Feature",
      properties: {
        name: "Musée d'Orsay",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Paris",
        formatted: "1 Rue de la Légion d'Honneur, 75007 Paris",
        description: "Stunning museum inside a converted Beaux-Arts railway station featuring the world's largest Impressionist collection with Monet, Renoir, and Van Gogh.",
        lon: 2.3265,
        lat: 48.86,
        rating: 4.9,
        reviews: "62k",
        tag: "Impressionist Museum",
        categoryType: "museum",
        mustSee: !0,
        duration: "3–4 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.3265, 48.86] }
    },
    {
      type: "Feature",
      properties: {
        name: "Sacré-Cœur Basilica & Montmartre",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "Paris",
        formatted: "35 Rue du Chevalier de la Barre, 75018 Paris",
        description: "Gleaming white Romano-Byzantine basilica atop the 130m Montmartre hill, offering panoramic views over all of Paris and the Seine.",
        lon: 2.3431,
        lat: 48.8867,
        rating: 4.8,
        reviews: "74k",
        tag: "Hilltop Basilica",
        categoryType: "landmark",
        mustSee: !0,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.3431, 48.8867] }
    },
    {
      type: "Feature",
      properties: {
        name: "Palace of Versailles",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Paris",
        formatted: "Place d'Armes, 78000 Versailles",
        description: "Opulent UNESCO World Heritage baroque royal palace of King Louis XIV, surrounded by 800 hectares of formal gardens with grand fountains.",
        lon: 2.1204,
        lat: 48.8049,
        rating: 4.9,
        reviews: "115k",
        tag: "Royal Palace",
        categoryType: "historic",
        mustSee: !0,
        duration: "4–6 hrs",
        image: "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.1204, 48.8049] }
    }
  ],
  London: [
    {
      type: "Feature",
      properties: {
        name: "Tower of London",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "London",
        formatted: "St Katharine's & Wapping, London EC3N 4AB",
        description: "Historic 11th-century royal fortress and UNESCO World Heritage site on the Thames, home to the Crown Jewels and iconic Yeoman Warders.",
        lon: -0.0759,
        lat: 51.5081,
        rating: 4.9,
        reviews: "86k",
        tag: "Medieval Fortress",
        categoryType: "historic",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-0.0759, 51.5081] }
    },
    {
      type: "Feature",
      properties: {
        name: "British Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "London",
        formatted: "Great Russell St, London WC1B 3DG",
        description: "World-renowned free museum housing 8 million historical works including the Rosetta Stone, Elgin Marbles, and Egyptian mummies.",
        lon: -0.1269,
        lat: 51.5194,
        rating: 4.9,
        reviews: "118k",
        tag: "World Heritage Museum",
        categoryType: "museum",
        mustSee: !0,
        duration: "3–5 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-0.1269, 51.5194] }
    },
    {
      type: "Feature",
      properties: {
        name: "Westminster Abbey",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "London",
        formatted: "20 Deans Yd, London SW1P 3PA",
        description: "Magnificent Gothic church and UNESCO World Heritage site where British monarchs have been crowned and buried for over 1,000 years.",
        lon: -0.1275,
        lat: 51.4994,
        rating: 4.8,
        reviews: "68k",
        tag: "Royal Abbey",
        categoryType: "historic",
        mustSee: !0,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-0.1275, 51.4994] }
    },
    {
      type: "Feature",
      properties: {
        name: "Buckingham Palace",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "London",
        formatted: "Westminster, London SW1A 1AA",
        description: "Official London residence of the British monarch since 1837, famous for its grand facade, ceremonial Changing of the Guard, and State Rooms.",
        lon: -0.1419,
        lat: 51.5014,
        rating: 4.7,
        reviews: "74k",
        tag: "Royal Palace",
        categoryType: "landmark",
        mustSee: !0,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-0.1419, 51.5014] }
    },
    {
      type: "Feature",
      properties: {
        name: "National Gallery",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "London",
        formatted: "Trafalgar Square, London WC2N 5DN",
        description: "Free world-class art museum in Trafalgar Square featuring over 2,300 Western European paintings from 1250–1900 including Van Gogh and da Vinci.",
        lon: -0.1281,
        lat: 51.5089,
        rating: 4.8,
        reviews: "54k",
        tag: "Fine Arts Museum",
        categoryType: "museum",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-0.1281, 51.5089] }
    },
    {
      type: "Feature",
      properties: {
        name: "Hyde Park",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "London",
        formatted: "Hyde Park, London W2 2UH",
        description: "350-acre Royal Park in the heart of London featuring the Serpentine lake, Diana Memorial Fountain, and Speaker's Corner since 1637.",
        lon: -0.1657,
        lat: 51.5073,
        rating: 4.7,
        reviews: "62k",
        tag: "Royal Parkland",
        categoryType: "viewpoint",
        mustSee: !1,
        duration: "1–3 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-0.1657, 51.5073] }
    },
    {
      type: "Feature",
      properties: {
        name: "St. Paul's Cathedral",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "London",
        formatted: "St. Paul's Churchyard, London EC4M 8AD",
        description: "Sir Christopher Wren's 17th-century baroque cathedral with a 365-step climb to the iconic dome, whispering gallery, and panoramic city views.",
        lon: -0.0983,
        lat: 51.5138,
        rating: 4.8,
        reviews: "58k",
        tag: "Baroque Cathedral",
        categoryType: "landmark",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [-0.0983, 51.5138] }
    }
  ],
  Tokyo: [
    {
      type: "Feature",
      properties: {
        name: "Senso-ji Temple (Asakusa)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Tokyo",
        formatted: "2-3-1 Asakusa, Taito City, Tokyo 111-0032",
        description: "Tokyo's oldest and most significant Buddhist temple founded in 645 AD, approached via the magnificent Nakamise shopping street beneath the Thunder Gate.",
        lon: 139.7967,
        lat: 35.7148,
        rating: 4.9,
        reviews: "148k",
        tag: "Ancient Temple",
        categoryType: "historic",
        mustSee: !0,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [139.7967, 35.7148] }
    },
    {
      type: "Feature",
      properties: {
        name: "Tokyo National Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Tokyo",
        formatted: "13-9 Uenokoen, Taito City, Tokyo 110-8712",
        description: "Japan's oldest and largest museum in Ueno Park featuring the world's foremost collection of Japanese art, samurai armor, and ancient ceramics.",
        lon: 139.7761,
        lat: 35.7189,
        rating: 4.8,
        reviews: "42k",
        tag: "National Museum",
        categoryType: "museum",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [139.7761, 35.7189] }
    },
    {
      type: "Feature",
      properties: {
        name: "Meiji Jingu Shrine",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Tokyo",
        formatted: "1-1 Yoyogikamizonocho, Shibuya City, Tokyo 151-8557",
        description: "Serene Shinto shrine built in 1920 and dedicated to Emperor Meiji, surrounded by a lush 70-hectare evergreen forest of over 100,000 trees.",
        lon: 139.6993,
        lat: 35.6763,
        rating: 4.8,
        reviews: "96k",
        tag: "Shinto Shrine",
        categoryType: "historic",
        mustSee: !0,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [139.6993, 35.6763] }
    },
    {
      type: "Feature",
      properties: {
        name: "Tokyo Skytree",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "Tokyo",
        formatted: "1 Chome-1-2 Oshiage, Sumida City, Tokyo 131-8634",
        description: "World's tallest free-standing broadcasting tower at 634 meters, offering breathtaking 360° views of Tokyo and Mount Fuji on clear days.",
        lon: 139.8107,
        lat: 35.7101,
        rating: 4.8,
        reviews: "88k",
        tag: "Iconic Tower",
        categoryType: "landmark",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [139.8107, 35.7101] }
    },
    {
      type: "Feature",
      properties: {
        name: "Ueno Park",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Tokyo",
        formatted: "Uenokoen, Taito City, Tokyo 110-0007",
        description: "Historic 133-acre public park famous for spring cherry blossoms, hosting seven major museums, a zoo, and Ueno Toshogu Shrine.",
        lon: 139.7731,
        lat: 35.7154,
        rating: 4.7,
        reviews: "64k",
        tag: "Cultural Parkland",
        categoryType: "viewpoint",
        mustSee: !1,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [139.7731, 35.7154] }
    },
    {
      type: "Feature",
      properties: {
        name: "Shibuya Crossing & Scramble Square",
        categories: ["tourism.sights", "tourism.attraction"],
        city: "Tokyo",
        formatted: "2-24-12 Shibuya, Shibuya City, Tokyo 150-0002",
        description: "World's busiest pedestrian intersection crossing over 3,000 people per light cycle, with the 47th floor Scramble Square observatory overhead.",
        lon: 139.7006,
        lat: 35.6595,
        rating: 4.8,
        reviews: "112k",
        tag: "Urban Icon",
        categoryType: "landmark",
        mustSee: !0,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [139.7006, 35.6595] }
    },
    {
      type: "Feature",
      properties: {
        name: "Edo-Tokyo Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Tokyo",
        formatted: "1-4-1 Yokoami, Sumida City, Tokyo 130-0015",
        description: "Remarkable museum dedicated to the 400-year history of Edo (old Tokyo), featuring life-size replicas of Edo-era townscapes and kabuki theaters.",
        lon: 139.7955,
        lat: 35.6966,
        rating: 4.7,
        reviews: "36k",
        tag: "Edo Period Museum",
        categoryType: "museum",
        mustSee: !1,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [139.7955, 35.6966] }
    }
  ],
  Kyoto: [
    {
      type: "Feature",
      properties: {
        name: "Fushimi Inari-taisha Shrine",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Kyoto",
        formatted: "68 Fukakusa Yabunouchicho, Fushimi Ward, Kyoto, 612-0882",
        description: "Iconic Shinto shrine famous for its thousands of vermillion torii gates winding up the wooded Mount Inari, dating back to 711 AD.",
        lon: 135.7727,
        lat: 34.9671,
        rating: 4.9,
        reviews: "152k",
        tag: "Iconic Torii Gates",
        categoryType: "historic",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [135.7727, 34.9671] }
    },
    {
      type: "Feature",
      properties: {
        name: "Kinkaku-ji (Golden Pavilion)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Kyoto",
        formatted: "1 Kinkakujicho, Kita Ward, Kyoto, 603-8361",
        description: "Breathtaking Zen Buddhist temple whose top two floors are completely covered in gold leaf, perfectly reflected in the Mirror Pond below.",
        lon: 135.7292,
        lat: 35.0394,
        rating: 4.9,
        reviews: "136k",
        tag: "Golden Temple",
        categoryType: "landmark",
        mustSee: !0,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [135.7292, 35.0394] }
    },
    {
      type: "Feature",
      properties: {
        name: "Arashiyama Bamboo Grove",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Kyoto",
        formatted: "Sagaogurayama Tabuchiyamacho, Ukyo Ward, Kyoto, 616-8394",
        description: "Otherworldly natural walkway through towering dense bamboo stalks, adjacent to Tenryu-ji UNESCO garden and tranquil Oi River.",
        lon: 135.672,
        lat: 35.017,
        rating: 4.8,
        reviews: "88k",
        tag: "Natural Bamboo Forest",
        categoryType: "viewpoint",
        mustSee: !0,
        duration: "1.5 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [135.672, 35.017] }
    },
    {
      type: "Feature",
      properties: {
        name: "Nijo Castle",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Kyoto",
        formatted: "541 Nijojocho, Nakagyo Ward, Kyoto, 604-8301",
        description: "UNESCO World Heritage flat castle built in 1603 as Tokugawa shogunate's Kyoto residence, with famous 'nightingale floors' that squeak when walked upon.",
        lon: 135.7481,
        lat: 35.0142,
        rating: 4.8,
        reviews: "64k",
        tag: "Shogunate Castle",
        categoryType: "historic",
        mustSee: !0,
        duration: "2 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [135.7481, 35.0142] }
    },
    {
      type: "Feature",
      properties: {
        name: "Gion District (Hanamikoji Street)",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "Kyoto",
        formatted: "Gionmachi Minamigawa, Higashiyama Ward, Kyoto, 605-0074",
        description: "Historic geisha entertainment district with traditional machiya townhouses, lantern-lit stone-paved alleys, and atmospheric teahouses.",
        lon: 135.7745,
        lat: 35.0037,
        rating: 4.8,
        reviews: "78k",
        tag: "Historic Geisha District",
        categoryType: "landmark",
        mustSee: !0,
        duration: "2 hrs",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [135.7745, 35.0037] }
    }
  ],
  Dubai: [
    {
      type: "Feature",
      properties: {
        name: "Burj Khalifa",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "Dubai",
        formatted: "1 Sheikh Mohammed bin Rashid Blvd, Downtown Dubai",
        description: "World's tallest building at 828 meters with observation decks on floors 124 and 148, offering jaw-dropping panoramic views over the Arabian Desert and Gulf.",
        lon: 55.2744,
        lat: 25.1972,
        rating: 4.9,
        reviews: "142k",
        tag: "World's Tallest Tower",
        categoryType: "landmark",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [55.2744, 25.1972] }
    },
    {
      type: "Feature",
      properties: {
        name: "Dubai Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Dubai",
        formatted: "Al Fahidi St, Al Fahidi, Dubai",
        description: "Dubai's oldest building (1787) housing archaeological finds and exhibits on traditional Emirati life, Bedouin culture, and pearl-diving heritage.",
        lon: 55.2972,
        lat: 25.2635,
        rating: 4.6,
        reviews: "26k",
        tag: "Heritage Museum",
        categoryType: "museum",
        mustSee: !1,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [55.2972, 25.2635] }
    },
    {
      type: "Feature",
      properties: {
        name: "Al Fahidi Historical Neighbourhood",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Dubai",
        formatted: "Al Fahidi, Dubai",
        description: "Beautifully preserved 19th-century merchant quarter featuring traditional wind-tower architecture, narrow alleys, art galleries, and the XVA Art Hotel.",
        lon: 55.2964,
        lat: 25.2638,
        rating: 4.7,
        reviews: "34k",
        tag: "Heritage Quarter",
        categoryType: "historic",
        mustSee: !0,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [55.2964, 25.2638] }
    },
    {
      type: "Feature",
      properties: {
        name: "Dubai Frame",
        categories: ["tourism.sights", "tourism.attraction"],
        city: "Dubai",
        formatted: "Za'abeel Park, Dubai",
        description: "The world's largest picture frame at 150m tall, offering spectacular views of old and new Dubai through glass floor walkways and twin towers.",
        lon: 55.3003,
        lat: 25.2349,
        rating: 4.7,
        reviews: "48k",
        tag: "Modern Landmark",
        categoryType: "landmark",
        mustSee: !1,
        duration: "1.5 hrs",
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [55.3003, 25.2349] }
    }
  ],
  Singapore: [
    {
      type: "Feature",
      properties: {
        name: "Gardens by the Bay",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Singapore",
        formatted: "18 Marina Gardens Dr, Singapore 018953",
        description: "Futuristic nature park with iconic 16-story Supertrees and the stunning climate-controlled Cloud Forest and Flower Dome conservatories.",
        lon: 103.8636,
        lat: 1.2816,
        rating: 4.9,
        reviews: "124k",
        tag: "Futuristic Park",
        categoryType: "viewpoint",
        mustSee: !0,
        duration: "3–4 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [103.8636, 1.2816] }
    },
    {
      type: "Feature",
      properties: {
        name: "Marina Bay Sands SkyPark",
        categories: ["tourism.sights", "tourism.attraction"],
        city: "Singapore",
        formatted: "10 Bayfront Ave, Singapore 018956",
        description: "Sky-high rooftop terrace atop three towers connected by a 340m infinity pool, offering iconic 360° views of the Singapore skyline.",
        lon: 103.8611,
        lat: 1.2834,
        rating: 4.8,
        reviews: "98k",
        tag: "Iconic Rooftop",
        categoryType: "landmark",
        mustSee: !0,
        duration: "2 hrs",
        image: "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [103.8611, 1.2834] }
    },
    {
      type: "Feature",
      properties: {
        name: "National Museum of Singapore",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Singapore",
        formatted: "93 Stamford Rd, Singapore 178897",
        description: "Singapore's oldest and largest museum inside a grand 19th-century neoclassical building, tracing the island's 700-year transformation from fishing village.",
        lon: 103.8487,
        lat: 1.2966,
        rating: 4.7,
        reviews: "28k",
        tag: "National Museum",
        categoryType: "museum",
        mustSee: !1,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [103.8487, 1.2966] }
    }
  ],
  Barcelona: [
    {
      type: "Feature",
      properties: {
        name: "Sagrada Família",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Barcelona",
        formatted: "C/ de Mallorca, 401, 08013 Barcelona",
        description: "Antoni Gaudí's extraordinary UNESCO World Heritage basilica under construction since 1882, featuring extraordinary organic facades and kaleidoscopic stained glass.",
        lon: 2.1743,
        lat: 41.4036,
        rating: 4.9,
        reviews: "182k",
        tag: "Gaudí Masterpiece",
        categoryType: "landmark",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.1743, 41.4036] }
    },
    {
      type: "Feature",
      properties: {
        name: "Park Güell",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Barcelona",
        formatted: "08024 Barcelona",
        description: "UNESCO World Heritage garden complex designed by Antoni Gaudí featuring mosaic-tiled terraces, the famous dragon staircase, and hilltop views of Barcelona.",
        lon: 2.1527,
        lat: 41.4145,
        rating: 4.7,
        reviews: "116k",
        tag: "Gaudí Garden Park",
        categoryType: "viewpoint",
        mustSee: !0,
        duration: "2 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.1527, 41.4145] }
    },
    {
      type: "Feature",
      properties: {
        name: "Picasso Museum Barcelona",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Barcelona",
        formatted: "Carrer Montcada, 15-23, 08003 Barcelona",
        description: "One of the most important collections of Pablo Picasso's artwork housed in five adjoining 15th-century medieval palaces in the El Born quarter.",
        lon: 2.181,
        lat: 41.3851,
        rating: 4.7,
        reviews: "62k",
        tag: "Picasso Collection",
        categoryType: "museum",
        mustSee: !0,
        duration: "2 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [2.181, 41.3851] }
    }
  ],
  Ajmer: [
    {
      type: "Feature",
      properties: {
        name: "Ajmer Sharif Dargah",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Ajmer",
        formatted: "Dargah Bazar, Ajmer, Rajasthan 305001",
        description: "One of India's most revered Sufi shrines — the dargah of 13th-century saint Moinuddin Chishti draws millions of pilgrims of all faiths, featuring magnificent gates, a marble courtyard, and two large cauldrons used to cook langar.",
        lon: 74.6254,
        lat: 26.4558,
        rating: 4.9,
        reviews: "98k",
        tag: "Sacred Sufi Shrine",
        categoryType: "historic",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [74.6254, 26.4558] }
    },
    {
      type: "Feature",
      properties: {
        name: "Ana Sagar Lake",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Ajmer",
        formatted: "Ana Sagar, Ajmer, Rajasthan 305001",
        description: "Scenic 12th-century artificial lake built by Anaji Chauhan, surrounded by beautiful marble baradaris (pavilions) commissioned by Shah Jahan, offering serene sunsets and evening boat rides.",
        lon: 74.6341,
        lat: 26.4658,
        rating: 4.6,
        reviews: "42k",
        tag: "Historic Lake",
        categoryType: "viewpoint",
        mustSee: !0,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [74.6341, 26.4658] }
    },
    {
      type: "Feature",
      properties: {
        name: "Taragarh Fort (Star Fort)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Ajmer",
        formatted: "Taragarh Hill, Ajmer, Rajasthan 305001",
        description: "Ancient hilltop fortress built in 1354 AD by Ajaypal Chauhan, offering commanding panoramic views over Ajmer city and the surrounding Aravalli hills. One of the oldest hill forts in India.",
        lon: 74.6219,
        lat: 26.4614,
        rating: 4.5,
        reviews: "18k",
        tag: "Ancient Hill Fort",
        categoryType: "landmark",
        mustSee: !0,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1598324789736-4861f89564a0?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [74.6219, 26.4614] }
    },
    {
      type: "Feature",
      properties: {
        name: "Adhai Din Ka Jhonpra",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Ajmer",
        formatted: "Adhai-din-ka-Jhonpra Rd, Ajmer, Rajasthan 305001",
        description: "Magnificent 12th-century mosque with intricately carved calligraphic arched screen — one of the oldest mosques in India, built in just 2.5 days according to legend.",
        lon: 74.624,
        lat: 26.4548,
        rating: 4.5,
        reviews: "14k",
        tag: "12th Century Mosque",
        categoryType: "historic",
        mustSee: !1,
        duration: "1 hr",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [74.624, 26.4548] }
    },
    {
      type: "Feature",
      properties: {
        name: "Government Museum Ajmer (Akbari Fort)",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Ajmer",
        formatted: "Daulat Bagh, Ajmer, Rajasthan 305001",
        description: "Museum inside Akbar's red sandstone imperial palace displaying Mughal armory, ancient sculptures, coins, inscriptions, and Rajasthani folk art collections.",
        lon: 74.6383,
        lat: 26.4624,
        rating: 4.3,
        reviews: "10k",
        tag: "Mughal Palace Museum",
        categoryType: "museum",
        mustSee: !1,
        duration: "1.5 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [74.6383, 26.4624] }
    }
  ],
  Pushkar: [
    {
      type: "Feature",
      properties: {
        name: "Brahma Temple Pushkar",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Pushkar",
        formatted: "Panch Kund Rd, Pushkar, Rajasthan 305022",
        description: "One of very few temples in India dedicated to Lord Brahma, creator of the universe — featuring a distinctive red shikhara, marble floor with embedded coins, and swan and Hamsa carvings.",
        lon: 74.5505,
        lat: 26.49,
        rating: 4.7,
        reviews: "54k",
        tag: "Sacred Brahma Temple",
        categoryType: "landmark",
        mustSee: !0,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [74.5505, 26.49] }
    },
    {
      type: "Feature",
      properties: {
        name: "Pushkar Lake & Sacred Ghats",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Pushkar",
        formatted: "Pushkar, Rajasthan 305022",
        description: "Sacred lake with 52 bathing ghats surrounded by over 400 temples, considered one of the five sacred dhams in Hinduism. Famous for the world's largest camel fair held annually in November.",
        lon: 74.5509,
        lat: 26.4907,
        rating: 4.8,
        reviews: "68k",
        tag: "Sacred Holy Lake",
        categoryType: "viewpoint",
        mustSee: !0,
        duration: "2 hrs",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [74.5509, 26.4907] }
    }
  ],
  Agra: [
    {
      type: "Feature",
      properties: {
        name: "Taj Mahal",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Agra",
        formatted: "Dharmapuri, Forest Colony, Tajganj, Agra, Uttar Pradesh 282001",
        description: "UNESCO World Heritage ivory-white marble mausoleum built between 1631–1648 by Mughal Emperor Shah Jahan for his beloved wife Mumtaz, considered the world's greatest monument to love.",
        lon: 78.0421,
        lat: 27.1751,
        rating: 4.9,
        reviews: "184k",
        tag: "UNESCO World Wonder",
        categoryType: "landmark",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [78.0421, 27.1751] }
    },
    {
      type: "Feature",
      properties: {
        name: "Agra Fort",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Agra",
        formatted: "Rakabganj, Agra, Uttar Pradesh 282003",
        description: "UNESCO World Heritage massive 16th-century red sandstone Mughal fortress that served as the main residence of the Mughal Empire until 1638, containing palaces, mosques, and audience halls.",
        lon: 78.0211,
        lat: 27.1795,
        rating: 4.8,
        reviews: "98k",
        tag: "Mughal Fortress",
        categoryType: "historic",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1598324789736-4861f89564a0?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [78.0211, 27.1795] }
    },
    {
      type: "Feature",
      properties: {
        name: "Itimad-ud-Daulah (Baby Taj)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Agra",
        formatted: "Moti Bagh Colony, Agra, Uttar Pradesh 282006",
        description: "Exquisite 17th-century Mughal mausoleum considered the first building in India entirely made from white marble with intricate pietra dura inlay work.",
        lon: 78.0343,
        lat: 27.1958,
        rating: 4.7,
        reviews: "28k",
        tag: "Baby Taj",
        categoryType: "historic",
        mustSee: !0,
        duration: "1–1.5 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [78.0343, 27.1958] }
    },
    {
      type: "Feature",
      properties: {
        name: "Mehtab Bagh (Moonlight Garden)",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Agra",
        formatted: "Dharmapuri, Agra, Uttar Pradesh 282001",
        description: "Historic Mughal garden directly north of the Taj Mahal across the Yamuna River, offering the most spectacular sunset views of the Taj Mahal silhouette.",
        lon: 78.0404,
        lat: 27.184,
        rating: 4.7,
        reviews: "22k",
        tag: "Moonlight Garden",
        categoryType: "viewpoint",
        mustSee: !0,
        duration: "1 hr",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [78.0404, 27.184] }
    },
    {
      type: "Feature",
      properties: {
        name: "Agra Archaeological Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Agra",
        formatted: "Agra Fort, Agra, Uttar Pradesh 282003",
        description: "Museum housed inside Agra Fort displaying Mughal artifacts including weapons, coins, paintings, and decorative art from the imperial Mughal period.",
        lon: 78.022,
        lat: 27.18,
        rating: 4.4,
        reviews: "8k",
        tag: "Mughal Museum",
        categoryType: "museum",
        mustSee: !1,
        duration: "1 hr",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [78.022, 27.18] }
    }
  ],
  Jaipur: [
    {
      type: "Feature",
      properties: {
        name: "Hawa Mahal (Palace of Winds)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Jaipur",
        formatted: "Hawa Mahal Rd, Badi Choupad, J.D.A. Market, Pink City, Jaipur, Rajasthan 302002",
        description: "Iconic 5-storey pink sandstone palace with 953 small windows built in 1799 by Maharaja Sawai Pratap Singh, designed so royal women could observe street life unseen.",
        lon: 75.8267,
        lat: 26.9239,
        rating: 4.8,
        reviews: "86k",
        tag: "Pink City Icon",
        categoryType: "landmark",
        mustSee: !0,
        duration: "1–2 hrs",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [75.8267, 26.9239] }
    },
    {
      type: "Feature",
      properties: {
        name: "Amber Fort (Amer Fort)",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Jaipur",
        formatted: "Devisinghpura, Amer, Jaipur, Rajasthan 302001",
        description: "UNESCO World Heritage majestic hilltop fort built from pale yellow and pink sandstone and white marble, featuring the dazzling Sheesh Mahal mirror palace.",
        lon: 75.8513,
        lat: 26.9855,
        rating: 4.9,
        reviews: "118k",
        tag: "UNESCO Hilltop Fort",
        categoryType: "historic",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1598324789736-4861f89564a0?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [75.8513, 26.9855] }
    },
    {
      type: "Feature",
      properties: {
        name: "City Palace Jaipur",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Jaipur",
        formatted: "Tulsi Marg, Gangori Bazaar, J.D.A. Market, Pink City, Jaipur, Rajasthan 302002",
        description: "Magnificent palace complex still partially occupied by the Jaipur royal family, featuring stunning Mughal and Rajput architecture and the world's largest silver vessels.",
        lon: 75.8236,
        lat: 26.9258,
        rating: 4.7,
        reviews: "52k",
        tag: "Royal Palace",
        categoryType: "historic",
        mustSee: !0,
        duration: "2–2.5 hrs",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [75.8236, 26.9258] }
    },
    {
      type: "Feature",
      properties: {
        name: "Jantar Mantar Jaipur",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Jaipur",
        formatted: "Gangori Bazaar, J.D.A. Market, Pink City, Jaipur, Rajasthan 302002",
        description: "UNESCO World Heritage astronomical observatory built in 1734 featuring the world's largest stone sundial accurate to two seconds, among 19 astronomical instruments.",
        lon: 75.8244,
        lat: 26.9246,
        rating: 4.6,
        reviews: "38k",
        tag: "UNESCO Observatory",
        categoryType: "historic",
        mustSee: !1,
        duration: "1–1.5 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [75.8244, 26.9246] }
    },
    {
      type: "Feature",
      properties: {
        name: "Albert Hall Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Jaipur",
        formatted: "Museum Rd, Ram Niwas Garden, Jaipur, Rajasthan 302004",
        description: "Rajasthan's oldest museum in an Indo-Saracenic building housing royal Rajput weapons, miniature paintings, carpets, and an Egyptian mummy.",
        lon: 75.8179,
        lat: 26.9057,
        rating: 4.5,
        reviews: "24k",
        tag: "State Heritage Museum",
        categoryType: "museum",
        mustSee: !1,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [75.8179, 26.9057] }
    }
  ],
  Mumbai: [
    {
      type: "Feature",
      properties: {
        name: "Gateway of India",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Mumbai",
        formatted: "Apollo Bandar, Colaba, Mumbai, Maharashtra 400001",
        description: "Iconic 26-meter basalt arch monument built in 1924 overlooking Mumbai Harbour, the last structure seen by departing British colonial rulers in 1948.",
        lon: 72.8347,
        lat: 18.922,
        rating: 4.7,
        reviews: "124k",
        tag: "Colonial Arch Monument",
        categoryType: "landmark",
        mustSee: !0,
        duration: "1–1.5 hrs",
        image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [72.8347, 18.922] }
    },
    {
      type: "Feature",
      properties: {
        name: "Chhatrapati Shivaji Maharaj Vastu Sangrahalaya",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Mumbai",
        formatted: "159-161, Mahatma Gandhi Rd, Kala Ghoda, Fort, Mumbai 400023",
        description: "Premier art museum with over 50,000 objects in an Indo-Saracenic dome building, including ancient Indian sculptures, Mughal miniatures, and European artifacts.",
        lon: 72.8329,
        lat: 18.9268,
        rating: 4.7,
        reviews: "32k",
        tag: "Fine Arts Museum",
        categoryType: "museum",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [72.8329, 18.9268] }
    },
    {
      type: "Feature",
      properties: {
        name: "Elephanta Caves",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Mumbai",
        formatted: "Elephanta Island, Mumbai Harbour, Maharashtra 400094",
        description: "UNESCO World Heritage cave temples carved into Elephanta Island featuring monumental rock-cut sculptures of Hindu deities, notably the 6-meter Trimurti of Shiva.",
        lon: 72.9315,
        lat: 18.9633,
        rating: 4.6,
        reviews: "44k",
        tag: "UNESCO Cave Temple",
        categoryType: "historic",
        mustSee: !0,
        duration: "3–4 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [72.9315, 18.9633] }
    },
    {
      type: "Feature",
      properties: {
        name: "Malabar Hill & Hanging Gardens",
        categories: ["tourism.sights", "tourism.attraction", "leisure.park"],
        city: "Mumbai",
        formatted: "Hanging Gardens Rd, Malabar Hill, Mumbai, Maharashtra 400006",
        description: "Terraced hilltop gardens on Malabar Hill with manicured hedgerows, floral topiaries, and panoramic views across the Queen's Necklace bay and Marine Drive.",
        lon: 72.808,
        lat: 18.9576,
        rating: 4.5,
        reviews: "26k",
        tag: "Hilltop Terraced Garden",
        categoryType: "viewpoint",
        mustSee: !1,
        duration: "1 hr",
        image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [72.808, 18.9576] }
    }
  ],
  Varanasi: [
    {
      type: "Feature",
      properties: {
        name: "Dashashwamedh Ghat",
        categories: ["tourism.sights", "heritage", "tourism.attraction"],
        city: "Varanasi",
        formatted: "Dashashwamedh Ghat Rd, Godowlia, Varanasi, Uttar Pradesh 221001",
        description: "The most spectacular and sacred ghat on the Ganges, famous for the nightly Ganga Aarti fire ceremony where dozens of priests perform synchronized rituals with brass lamps.",
        lon: 83.0107,
        lat: 25.3067,
        rating: 4.9,
        reviews: "68k",
        tag: "Sacred Ganga Ghat",
        categoryType: "landmark",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1561361058-c24e01c84f16?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [83.0107, 25.3067] }
    },
    {
      type: "Feature",
      properties: {
        name: "Kashi Vishwanath Temple",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Varanasi",
        formatted: "Lahori Tola, Varanasi, Uttar Pradesh 221001",
        description: "One of the twelve Jyotirlinga shrines of Shiva and the most sacred Hindu temple in Varanasi, with a golden spire visible across the holy city.",
        lon: 83.0107,
        lat: 25.3109,
        rating: 4.9,
        reviews: "88k",
        tag: "Sacred Hindu Temple",
        categoryType: "historic",
        mustSee: !0,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [83.0107, 25.3109] }
    },
    {
      type: "Feature",
      properties: {
        name: "Sarnath",
        categories: ["tourism.sights", "heritage", "building.historic"],
        city: "Varanasi",
        formatted: "Sarnath, Varanasi, Uttar Pradesh 221007",
        description: "Deer Park where Gautama Buddha delivered his first sermon after attaining enlightenment, featuring Dhamek Stupa, Ashoka Pillar ruins, and ancient monastery remains.",
        lon: 83.0241,
        lat: 25.3786,
        rating: 4.8,
        reviews: "42k",
        tag: "Buddhist Heritage Site",
        categoryType: "historic",
        mustSee: !0,
        duration: "2–3 hrs",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [83.0241, 25.3786] }
    },
    {
      type: "Feature",
      properties: {
        name: "Ramnagar Fort & Museum",
        categories: ["entertainment.museum", "tourism.sights"],
        city: "Varanasi",
        formatted: "Ramnagar, Varanasi, Uttar Pradesh 221008",
        description: "18th-century sandstone Mughal-style fort of the Maharaja of Benares on the eastern bank of the Ganges, now a museum with vintage cars, royal palanquins, and arms.",
        lon: 83.0278,
        lat: 25.2771,
        rating: 4.4,
        reviews: "18k",
        tag: "Royal Fort Museum",
        categoryType: "museum",
        mustSee: !1,
        duration: "1.5–2 hrs",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=600&q=80"
      },
      geometry: { type: "Point", coordinates: [83.0278, 25.2771] }
    }
  ]
}, Vv = [
  { name: "Rome", short: "Rome", flag: "🇮🇹", lat: 41.9028, lon: 12.4964, tz: "Europe/Rome", country: "Italy" },
  { name: "Kolkata", short: "Kolkata", flag: "🇮🇳", lat: 22.5726, lon: 88.3639, tz: "Asia/Kolkata", country: "India" },
  { name: "Delhi", short: "Delhi", flag: "🇮🇳", lat: 28.6139, lon: 77.209, tz: "Asia/Kolkata", country: "India" },
  { name: "New York City", short: "NYC", flag: "🇺🇸", lat: 40.71427, lon: -74.00597, tz: "America/New_York", country: "United States" },
  { name: "Paris", short: "Paris", flag: "🇫🇷", lat: 48.8566, lon: 2.3522, tz: "Europe/Paris", country: "France" },
  { name: "London", short: "London", flag: "🇬🇧", lat: 51.5074, lon: -0.1278, tz: "Europe/London", country: "United Kingdom" },
  { name: "Tokyo", short: "Tokyo", flag: "🇯🇵", lat: 35.6762, lon: 139.6503, tz: "Asia/Tokyo", country: "Japan" },
  { name: "Agra", short: "Agra", flag: "🇮🇳", lat: 27.1767, lon: 78.0081, tz: "Asia/Kolkata", country: "India" },
  { name: "Jaipur", short: "Jaipur", flag: "🇮🇳", lat: 26.9124, lon: 75.7873, tz: "Asia/Kolkata", country: "India" },
  { name: "Mumbai", short: "Mumbai", flag: "🇮🇳", lat: 19.076, lon: 72.8777, tz: "Asia/Kolkata", country: "India" }
], Lg = [
  { value: 2e3, label: "2 km (City Center)" },
  { value: 5e3, label: "5 km (Standard Scope)" },
  { value: 1e4, label: "10 km (Wider Area)" },
  { value: 25e3, label: "25 km (Greater Region)" }
], qg = "dc57eff7cab147078ac5197b4eae829d";
function Kv(a, r, o, l) {
  if (a === void 0 || r === void 0 || o === void 0 || l === void 0) return null;
  const u = 6371, f = (o - a) * Math.PI / 180, d = (l - r) * Math.PI / 180, p = Math.sin(f / 2) * Math.sin(f / 2) + Math.cos(a * Math.PI / 180) * Math.cos(o * Math.PI / 180) * Math.sin(d / 2) * Math.sin(d / 2), h = 2 * Math.atan2(Math.sqrt(p), Math.sqrt(1 - p));
  return u * h;
}
function Ug(a = "") {
  const r = a.toLowerCase();
  return r.includes("landmark") || r.includes("monument") ? {
    geoapifyParam: "tourism.attraction,tourism.sights,building.historic,heritage",
    label: "Landmarks",
    icon: "🗽",
    id: "landmarks"
  } : r.includes("museum") || r.includes("gallery") || r.includes("art") ? {
    geoapifyParam: "entertainment.museum,tourism.attraction,tourism.sights",
    label: "Museums & Art",
    icon: "🏛️",
    id: "museums"
  } : r.includes("historic") || r.includes("history") || r.includes("heritage") || r.includes("castle") || r.includes("temple") || r.includes("fort") ? {
    geoapifyParam: "heritage,building.historic,tourism.attraction,tourism.sights",
    label: "Historic Sites",
    icon: "🏰",
    id: "history"
  } : r.includes("view") || r.includes("viewpoint") || r.includes("scenic") || r.includes("nature") || r.includes("park") || r.includes("garden") ? {
    geoapifyParam: "tourism.attraction,tourism.sights,leisure.park",
    label: "Parks & Views",
    icon: "🔭",
    id: "viewpoints"
  } : {
    geoapifyParam: "tourism.attraction,tourism.sights,heritage,entertainment.museum",
    label: "All Highlights",
    icon: "✨",
    id: "all"
  };
}
function hf(a) {
  var p, h, g;
  if ((p = a.properties) != null && p.image) return a.properties.image;
  const r = ((h = a.properties) == null ? void 0 : h.name) || "", o = r.toLowerCase();
  for (const [b, y] of Object.entries(Yv))
    if (o.includes(b))
      return y;
  const u = (((g = a.properties) == null ? void 0 : g.categories) || []).join(",").toLowerCase();
  let f;
  u.includes("museum") || u.includes("gallery") ? f = mi.museum : u.includes("landmark") || u.includes("monument") ? f = mi.landmark : u.includes("historic") || u.includes("heritage") ? f = mi.historic : u.includes("park") || u.includes("nature") || u.includes("garden") ? f = mi.park : u.includes("viewpoint") || u.includes("attraction") ? f = mi.viewpoint : f = mi.default;
  const d = Pv(r) % f.length;
  return f[d];
}
function Fv(a) {
  var l;
  const o = (((l = a == null ? void 0 : a.properties) == null ? void 0 : l.categories) || []).join(",").toLowerCase();
  return !!(o.includes("catering") || o.includes("restaurant") || o.includes("fast_food") || o.includes("cafe") || o.includes("bar") || o.includes("pub") || o.includes("accommodation") || o.includes("hotel") || o.includes("motel") || o.includes("hostel") || o.includes("guest_house") || o.includes("commercial.supermarket") || o.includes("commercial.clothing"));
}
function Iv(a) {
  var Ct, Ht, La, Bt, qa, Ba, ra, ct, Ft, Pt, Ua, Re, ar, kt;
  const r = S.useMemo(() => Array.isArray(a == null ? void 0 : a.searchData) ? a.searchData[0] || {} : a != null && a.searchData && typeof a.searchData == "object" ? a.searchData : Array.isArray(a) ? a[0] || {} : a || {}, [a]), o = S.useMemo(() => {
    var je;
    const Z = ((r == null ? void 0 : r.query) || (r == null ? void 0 : r.queryTerm) || "").trim(), se = Z.toLowerCase(), le = (r == null ? void 0 : r.entities) || [], de = le.find(
      (De) => De.collectionType === "HD_LOCATION" || De.wgName === "CITIES" || De.entityType === "LOCATION"
    ) || le[0], fe = ((je = de == null ? void 0 : de.entityInfo) == null ? void 0 : je.geo) || {};
    let he = fe.city || "", ge = fe.country || "", me = fe.lat !== void 0 ? Number(fe.lat) : null, Ae = fe.long !== void 0 ? Number(fe.long) : fe.lon !== void 0 ? Number(fe.lon) : null, ke = fe.tz || "UTC";
    if (!he) {
      for (const [De, Ce] of Object.entries(Eo))
        if (se.includes(De)) {
          he = Ce.name, ge = Ce.country, me = Ce.lat, Ae = Ce.lon, ke = Ce.tz;
          break;
        }
    }
    if (he && (!Number.isFinite(me) || !Number.isFinite(Ae))) {
      const De = Object.keys(Eo).find(
        (Ce) => he.toLowerCase() === Ce || he.toLowerCase().includes(Ce) || Ce.includes(he.toLowerCase())
      );
      if (De) {
        const Ce = Eo[De];
        me = Ce.lat, Ae = Ce.lon, ke = Ce.tz, ge = ge || Ce.country, he = Ce.name;
      }
    }
    return he || (he = (de == null ? void 0 : de.word) || ""), !he || !Number.isFinite(me) || !Number.isFinite(Ae) ? {
      cityName: "Rome",
      country: "Italy",
      state: "",
      lat: 41.9028,
      lon: 12.4964,
      timezone: "Europe/Rome",
      query: Z || "Top attractions in Rome"
    } : {
      cityName: he,
      country: ge,
      state: fe.state || fe.stateAbb || "",
      lat: me,
      lon: Ae,
      timezone: ke,
      query: Z || `Top attractions in ${he}`
    };
  }, [r]), [l, u] = S.useState(o);
  S.useEffect(() => {
    u(o);
  }, [o]);
  const f = S.useMemo(() => (a == null ? void 0 : a.apiKey) || (r == null ? void 0 : r.apiKey) || typeof import.meta < "u" && (mf == null ? void 0 : mf.VITE_GEOAPIFY_API_KEY) || localStorage.getItem("GEOAPIFY_KEY") || qg, [a == null ? void 0 : a.apiKey, r == null ? void 0 : r.apiKey]), [d, p] = S.useState(f), [h, g] = S.useState(!1), [b, y] = S.useState(f);
  S.useEffect(() => {
    f && (p(f), y(f));
  }, [f]);
  const [w, R] = S.useState(() => Ug(l.query)), [E, C] = S.useState(5e3), [M, B] = S.useState(!1), $ = S.useRef(null), [D, j] = S.useState(""), [z, G] = S.useState("cards"), [H, J] = S.useState([]), [te, x] = S.useState(!0), [K, ne] = S.useState(!1), [ee, ue] = S.useState(null), [re, N] = S.useState([]), [Q, ae] = S.useState(null), [ce, Te] = S.useState("");
  S.useEffect(() => {
    function Z(se) {
      $.current && !$.current.contains(se.target) && B(!1);
    }
    return document.addEventListener("mousedown", Z), () => document.removeEventListener("mousedown", Z);
  }, []), S.useEffect(() => {
    R(Ug(l.query));
  }, [l.query]);
  const A = S.useCallback((Z) => {
    const se = Object.keys(jg).find(
      (le) => le.toLowerCase() === Z.toLowerCase() || Z.toLowerCase().includes(le.toLowerCase()) || le.toLowerCase().includes(Z.toLowerCase())
    );
    return se ? jg[se] : null;
  }, []), P = S.useCallback(async () => {
    var Ae, ke, je, De;
    x(!0), J([]);
    const { lat: Z, lon: se, cityName: le } = l;
    if (!Number.isFinite(Z) || !Number.isFinite(se)) {
      console.warn("Invalid coordinates for", le);
      const Ce = A(le);
      J(Ce || []), x(!1);
      return;
    }
    const de = A(le);
    if (de && de.length >= 3) {
      console.log(`[Tourism Explorer] Using verified data for ${le} (${de.length} places)`), J(de), x(!1), (ke = (Ae = a == null ? void 0 : a.messageHandlers) == null ? void 0 : Ae.componentLoaded) == null || ke.call(Ae);
      return;
    }
    const fe = w.geoapifyParam || "tourism.attraction,tourism.sights,heritage,entertainment.museum", he = Math.max(E, 5e3), ge = (Ce) => {
      var lt, $t;
      if (!((lt = Ce == null ? void 0 : Ce.properties) != null && lt.name) || Ce.properties.name.trim().length < 3) return !0;
      const Ze = ((($t = Ce.properties) == null ? void 0 : $t.categories) || []).join(",").toLowerCase();
      return !!(Ze.includes("memorial") && !Ze.includes("monument") && !Ze.includes("castle") && !Ze.includes("attraction"));
    }, me = async (Ce) => {
      const Qe = `https://api.geoapify.com/v2/places?categories=${encodeURIComponent(
        fe
      )}&filter=circle:${se},${Z},${Ce}&limit=20&sort=popularity&apiKey=${d}`;
      console.log(`[Tourism Explorer] Fetching ${le} @ ${Ce}m`);
      const Ze = await fetch(Qe);
      if (!Ze.ok) throw new Error(`Geoapify API ${Ze.status}: ${Ze.statusText}`);
      return ((await Ze.json()).features || []).filter((ft) => !(ge(ft) || Fv(ft)));
    };
    try {
      let Ce = await me(he);
      if (Ce.length === 0 && he < 1e4 && (console.log(`[Tourism Explorer] 0 quality results at ${he}m — retrying 10 km`), Ce = await me(1e4)), Ce.length === 0 && (console.log("[Tourism Explorer] 0 quality results at 10 km — retrying 25 km"), Ce = await me(25e3)), Ce.length > 0)
        console.log(`[Tourism Explorer] Got ${Ce.length} live places for ${le}`), J(Ce);
      else {
        const Qe = A(le);
        J(Qe || []);
      }
    } catch (Ce) {
      console.warn(`[Tourism Explorer] API fetch failed for ${le}:`, Ce.message);
      const Qe = A(le);
      J(Qe || []);
    } finally {
      x(!1), (De = (je = a == null ? void 0 : a.messageHandlers) == null ? void 0 : je.componentLoaded) == null || De.call(je);
    }
  }, [l, w, E, d, A, a == null ? void 0 : a.messageHandlers]);
  S.useEffect(() => {
    P();
  }, [P]);
  const ie = (Z) => {
    u({
      cityName: Z.name,
      state: "",
      country: Z.country,
      lat: Z.lat,
      lon: Z.lon,
      timezone: Z.tz,
      query: `Top attractions in ${Z.name}`
    }), j("");
  }, oe = async (Z) => {
    var fe, he, ge, me, Ae;
    Z.preventDefault();
    const se = ce.trim();
    if (!se) return;
    const le = se.toLowerCase(), de = Object.keys(Eo).find(
      (ke) => le === ke || le.includes(ke) || ke.includes(le)
    );
    if (de) {
      const ke = Eo[de];
      ie(ke), Te("");
      return;
    }
    ne(!0);
    try {
      const ke = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(se)}&apiKey=${d}`, je = await fetch(ke);
      if (je.ok) {
        const Qe = await je.json();
        if (Qe.features && Qe.features.length > 0) {
          const Ze = Qe.features[0], lt = Ze.properties || {}, $t = lt.lat ?? ((he = (fe = Ze.geometry) == null ? void 0 : fe.coordinates) == null ? void 0 : he[1]), ft = lt.lon ?? ((me = (ge = Ze.geometry) == null ? void 0 : ge.coordinates) == null ? void 0 : me[0]), Dt = lt.city || lt.name || se, Mr = lt.country || "", nr = ((Ae = lt.timezone) == null ? void 0 : Ae.name) || "UTC";
          u({
            cityName: Dt.charAt(0).toUpperCase() + Dt.slice(1),
            state: lt.state || "",
            country: Mr,
            lat: Number($t),
            lon: Number(ft),
            timezone: nr,
            query: `Things to do in ${Dt}`
          }), Te(""), j("");
          return;
        }
      }
      const De = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(se)}&format=json&limit=1`, Ce = await fetch(De);
      if (Ce.ok) {
        const Qe = await Ce.json();
        if (Qe && Qe.length > 0) {
          const Ze = Qe[0];
          u({
            cityName: se.charAt(0).toUpperCase() + se.slice(1),
            state: "",
            country: Ze.display_name.split(",").pop().trim(),
            lat: parseFloat(Ze.lat),
            lon: parseFloat(Ze.lon),
            timezone: "Local Time",
            query: `Things to do in ${se}`
          }), Te(""), j("");
          return;
        }
      }
    } catch (ke) {
      console.warn("Geocoding failed:", ke);
    } finally {
      ne(!1);
    }
  }, be = (Z) => {
    var le;
    const se = (le = Z == null ? void 0 : Z.properties) == null ? void 0 : le.name;
    re.some((de) => {
      var fe;
      return ((fe = de == null ? void 0 : de.properties) == null ? void 0 : fe.name) === se;
    }) ? N(re.filter((de) => {
      var fe;
      return ((fe = de == null ? void 0 : de.properties) == null ? void 0 : fe.name) !== se;
    })) : N([...re, Z]);
  }, xe = (Z, se, le) => {
    le && le.stopPropagation();
    const de = `${Z.toFixed(5)}, ${se.toFixed(5)}`;
    navigator.clipboard.writeText(de), ae(de), setTimeout(() => ae(null), 2e3);
  }, Me = S.useMemo(() => {
    let Z = [...H];
    if (w && w.id !== "all") {
      const se = w.id;
      Z = Z.filter((le) => {
        var ke, je, De, Ce, Qe;
        const fe = (((ke = le.properties) == null ? void 0 : ke.categories) || []).join(",").toLowerCase(), he = (((je = le.properties) == null ? void 0 : je.categoryType) || "").toLowerCase(), ge = (((De = le.properties) == null ? void 0 : De.tag) || "").toLowerCase(), me = (((Ce = le.properties) == null ? void 0 : Ce.name) || "").toLowerCase(), Ae = (((Qe = le.properties) == null ? void 0 : Qe.description) || "").toLowerCase();
        return se === "museums" ? he === "museum" || fe.includes("museum") || ge.includes("museum") || ge.includes("art") || me.includes("museum") || me.includes("gallery") || Ae.includes("museum") || Ae.includes("art") : se === "landmarks" ? he === "landmark" || fe.includes("landmark") || fe.includes("monument") || ge.includes("landmark") || ge.includes("monument") || ge.includes("arch") || ge.includes("temple") || ge.includes("bridge") || ge.includes("wonder") || ge.includes("fountain") || ge.includes("marvel") || me.includes("gate") || me.includes("tower") || me.includes("statue") || me.includes("bridge") || me.includes("temple") || me.includes("fountain") || me.includes("colosseum") : se === "history" ? he === "historic" || fe.includes("historic") || fe.includes("heritage") || ge.includes("historic") || ge.includes("heritage") || ge.includes("unesco") || ge.includes("fort") || ge.includes("tomb") || ge.includes("minar") || ge.includes("temple") || ge.includes("ruins") || ge.includes("pantheon") || ge.includes("forum") || me.includes("fort") || me.includes("tomb") || me.includes("qila") || me.includes("minar") || me.includes("palace") || me.includes("pantheon") || me.includes("forum") || me.includes("temple") : se === "viewpoints" ? he === "viewpoint" || fe.includes("viewpoint") || fe.includes("park") || fe.includes("nature") || fe.includes("garden") || ge.includes("park") || ge.includes("garden") || ge.includes("greenway") || ge.includes("botanical") || ge.includes("promenade") || ge.includes("ghat") || me.includes("park") || me.includes("garden") || me.includes("nursery") || me.includes("villa") || me.includes("ghat") || me.includes("observatory") || me.includes("deck") : !0;
      });
    }
    if (D.trim()) {
      const se = D.toLowerCase();
      Z = Z.filter((le) => {
        var me, Ae, ke, je;
        const de = (((me = le.properties) == null ? void 0 : me.name) || "").toLowerCase(), fe = (((Ae = le.properties) == null ? void 0 : Ae.description) || "").toLowerCase(), he = (((ke = le.properties) == null ? void 0 : ke.formatted) || "").toLowerCase(), ge = (((je = le.properties) == null ? void 0 : je.tag) || "").toLowerCase();
        return de.includes(se) || fe.includes(se) || he.includes(se) || ge.includes(se);
      });
    }
    if (Z = Z.map((se) => {
      var he, ge, me, Ae, ke, je;
      const le = ((he = se.properties) == null ? void 0 : he.lat) ?? ((me = (ge = se.geometry) == null ? void 0 : ge.coordinates) == null ? void 0 : me[1]), de = ((Ae = se.properties) == null ? void 0 : Ae.lon) ?? ((je = (ke = se.geometry) == null ? void 0 : ke.coordinates) == null ? void 0 : je[0]), fe = Kv(l.lat, l.lon, le, de);
      return { ...se, _distance: fe };
    }), E) {
      const se = E / 1e3;
      Z = Z.filter((le) => le._distance === null || le._distance === void 0 ? !0 : le._distance <= se);
    }
    return Z.sort((se, le) => (se._distance || 0) - (le._distance || 0)), Z;
  }, [H, D, l, w, E]), ot = [
    { id: "all", label: "All Highlights", icon: "✨", geoapifyParam: "tourism.attraction,tourism.sights,heritage,entertainment.museum" },
    { id: "landmarks", label: "Landmarks", icon: "🗽", geoapifyParam: "tourism.attraction,tourism.sights,building.historic,heritage" },
    { id: "museums", label: "Museums & Art", icon: "🏛️", geoapifyParam: "entertainment.museum,tourism.attraction,tourism.sights" },
    { id: "history", label: "Historic Sites", icon: "🏰", geoapifyParam: "heritage,building.historic,tourism.attraction,tourism.sights" },
    { id: "viewpoints", label: "Parks & Views", icon: "🔭", geoapifyParam: "tourism.attraction,tourism.sights,leisure.park" }
  ], Fe = ((Ct = Lg.find((Z) => Z.value === E)) == null ? void 0 : Ct.label) || `${E / 1e3} km`, na = _g[l.cityName] || _g.default;
  return /* @__PURE__ */ T.jsxs("div", { style: V.wrapper, children: [
    /* @__PURE__ */ T.jsx("style", { children: `
        .custom-no-scrollbar::-webkit-scrollbar { display: none; }
        .custom-no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .attraction-card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 30px rgba(0,0,0,0.45); border-color: rgba(255,255,255,0.18) !important; }
        .city-tab-hover:hover { background: rgba(255,255,255,0.15) !important; color: #fff !important; }
        .dropdown-item-hover:hover { background-color: rgba(59, 130, 246, 0.25) !important; color: #ffffff !important; }
      ` }),
    /* @__PURE__ */ T.jsxs("div", { style: { ...V.heroContainer, backgroundImage: `linear-gradient(180deg, rgba(11, 15, 25, 0.45) 0%, rgba(11, 15, 25, 0.92) 100%), url(${na})` }, children: [
      /* @__PURE__ */ T.jsxs("div", { style: V.heroHeaderNav, children: [
        /* @__PURE__ */ T.jsx("div", { className: "custom-no-scrollbar", style: V.cityPillsRow, children: Vv.map((Z) => {
          const se = l.cityName.toLowerCase() === Z.name.toLowerCase() || l.cityName.toLowerCase().includes(Z.short.toLowerCase());
          return /* @__PURE__ */ T.jsxs(
            "button",
            {
              className: "city-tab-hover",
              style: {
                ...V.cityPillBtn,
                ...se ? V.cityPillBtnActive : {}
              },
              onClick: () => ie(Z),
              children: [
                /* @__PURE__ */ T.jsx("span", { style: { marginRight: "4px" }, children: Z.flag }),
                Z.name
              ]
            },
            Z.name
          );
        }) }),
        /* @__PURE__ */ T.jsx(
          "button",
          {
            style: V.gearIconBtn,
            onClick: () => {
              y(d), g(!0);
            },
            title: "API & Location Settings",
            children: "⚙️"
          }
        )
      ] }),
      /* @__PURE__ */ T.jsxs("div", { style: V.heroMainContent, children: [
        /* @__PURE__ */ T.jsxs("div", { style: V.heroTagRow, children: [
          /* @__PURE__ */ T.jsx("span", { style: V.exploreBadge, children: "DISCOVER DESTINATION" }),
          /* @__PURE__ */ T.jsxs("span", { style: V.heroTimeBadge, children: [
            "🕒 ",
            l.timezone.replace("_", " ")
          ] })
        ] }),
        /* @__PURE__ */ T.jsxs("h1", { style: V.heroTitle, children: [
          "Explore ",
          l.cityName,
          l.country && /* @__PURE__ */ T.jsxs("span", { style: V.heroCountry, children: [
            ", ",
            l.country
          ] })
        ] }),
        /* @__PURE__ */ T.jsxs("p", { style: V.heroSubtitle, children: [
          "Top-rated sights, landmarks, and culture within ",
          (E / 1e3).toFixed(0),
          " km of city center"
        ] }),
        /* @__PURE__ */ T.jsxs("form", { onSubmit: oe, style: V.heroSearchForm, children: [
          /* @__PURE__ */ T.jsx(
            "input",
            {
              type: "text",
              placeholder: "Search any city worldwide (e.g. Rome, Kolkata, Paris, Tokyo, London, Sydney)...",
              value: ce,
              onChange: (Z) => Te(Z.target.value),
              style: V.heroSearchInput
            }
          ),
          /* @__PURE__ */ T.jsx("button", { type: "submit", style: V.heroSearchBtn, disabled: K, children: K ? "Locating... ✈️" : "Explore City 🚀" })
        ] })
      ] }),
      /* @__PURE__ */ T.jsxs("div", { style: V.viewTabBar, children: [
        /* @__PURE__ */ T.jsxs(
          "button",
          {
            style: {
              ...V.viewTabBtn,
              ...z === "cards" ? V.viewTabBtnActive : {}
            },
            onClick: () => G("cards"),
            children: [
              "🎴 Discover (",
              Me.length,
              ")"
            ]
          }
        ),
        /* @__PURE__ */ T.jsx(
          "button",
          {
            style: {
              ...V.viewTabBtn,
              ...z === "map" ? V.viewTabBtnActive : {}
            },
            onClick: () => G("map"),
            children: "🗺️ Interactive Map"
          }
        ),
        /* @__PURE__ */ T.jsxs(
          "button",
          {
            style: {
              ...V.viewTabBtn,
              ...z === "itinerary" ? V.viewTabBtnActive : {}
            },
            onClick: () => G("itinerary"),
            children: [
              "🗓️ Day Itinerary ",
              re.length > 0 && /* @__PURE__ */ T.jsx("span", { style: V.itineraryBadge, children: re.length })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ T.jsxs("div", { style: V.toolbar, children: [
      /* @__PURE__ */ T.jsx("div", { className: "custom-no-scrollbar", style: V.categoryPillsContainer, children: ot.map((Z) => {
        const se = w.id === Z.id;
        return /* @__PURE__ */ T.jsxs(
          "button",
          {
            style: {
              ...V.categoryBtn,
              ...se ? V.categoryBtnActive : {}
            },
            onClick: () => R(Z),
            children: [
              /* @__PURE__ */ T.jsx("span", { style: { marginRight: "6px" }, children: Z.icon }),
              Z.label
            ]
          },
          Z.id
        );
      }) }),
      /* @__PURE__ */ T.jsxs("div", { style: V.filterControlsRow, children: [
        /* @__PURE__ */ T.jsxs("div", { style: V.searchBox, children: [
          /* @__PURE__ */ T.jsx("span", { style: { marginRight: "8px", opacity: 0.6 }, children: "🔍" }),
          /* @__PURE__ */ T.jsx(
            "input",
            {
              type: "text",
              placeholder: `Filter in ${l.cityName}...`,
              value: D,
              onChange: (Z) => j(Z.target.value),
              style: V.searchBarInput
            }
          ),
          D && /* @__PURE__ */ T.jsx("button", { style: V.clearSearchBtn, onClick: () => j(""), children: "✕" })
        ] }),
        /* @__PURE__ */ T.jsxs("div", { ref: $, style: V.customDropdownWrapper, children: [
          /* @__PURE__ */ T.jsxs(
            "button",
            {
              style: V.customDropdownBtn,
              onClick: () => B(!M),
              children: [
                /* @__PURE__ */ T.jsx("span", { style: { fontSize: "11px", color: "#94a3b8", marginRight: "4px" }, children: "Radius:" }),
                /* @__PURE__ */ T.jsx("span", { style: { fontWeight: "700", color: "#ffffff" }, children: Fe }),
                /* @__PURE__ */ T.jsx("span", { style: { marginLeft: "6px", fontSize: "10px", color: "#94a3b8" }, children: M ? "▲" : "▼" })
              ]
            }
          ),
          M && /* @__PURE__ */ T.jsx("div", { style: V.customDropdownMenu, children: Lg.map((Z) => {
            const se = Z.value === E;
            return /* @__PURE__ */ T.jsxs(
              "div",
              {
                className: "dropdown-item-hover",
                style: {
                  ...V.customDropdownItem,
                  ...se ? V.customDropdownItemActive : {}
                },
                onClick: () => {
                  C(Z.value), B(!1);
                },
                children: [
                  /* @__PURE__ */ T.jsx("span", { children: Z.label }),
                  se && /* @__PURE__ */ T.jsx("span", { style: { color: "#3b82f6", fontWeight: "bold" }, children: "✓" })
                ]
              },
              Z.value
            );
          }) })
        ] })
      ] })
    ] }),
    te ? /* @__PURE__ */ T.jsx("div", { style: V.cardsGrid, children: [1, 2, 3, 4, 5, 6].map((Z) => /* @__PURE__ */ T.jsxs("div", { style: V.skeletonCard, children: [
      /* @__PURE__ */ T.jsx("div", { style: V.skeletonImg }),
      /* @__PURE__ */ T.jsxs("div", { style: { padding: "16px" }, children: [
        /* @__PURE__ */ T.jsx("div", { style: V.skeletonLineTitle }),
        /* @__PURE__ */ T.jsx("div", { style: V.skeletonLineSub }),
        /* @__PURE__ */ T.jsx("div", { style: V.skeletonLineSubSmall })
      ] })
    ] }, Z)) }) : Me.length === 0 ? /* @__PURE__ */ T.jsxs("div", { style: V.emptyState, children: [
      /* @__PURE__ */ T.jsx("div", { style: { fontSize: "48px", marginBottom: "12px" }, children: "🏛️" }),
      /* @__PURE__ */ T.jsxs("h3", { style: { color: "#fff", margin: "0 0 6px" }, children: [
        "No ",
        w.label,
        " Found"
      ] }),
      /* @__PURE__ */ T.jsxs("p", { style: { color: "#94a3b8", fontSize: "14px", margin: "0 0 20px", maxWidth: "400px" }, children: [
        'No attractions matched "',
        w.label,
        '" within ',
        (E / 1e3).toFixed(0),
        " km of ",
        l.cityName,
        "."
      ] }),
      /* @__PURE__ */ T.jsx(
        "button",
        {
          style: V.primaryActionButton,
          onClick: () => {
            j(""), R(ot[0]), C(1e4);
          },
          children: "Show All Highlights (10 km)"
        }
      )
    ] }) : /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
      z === "cards" && /* @__PURE__ */ T.jsx("div", { style: V.cardsGrid, children: Me.map((Z, se) => {
        var Qe, Ze, lt, $t;
        const le = Z.properties || {}, de = le.name || "Tourist Attraction", fe = le.lat ?? ((Ze = (Qe = Z.geometry) == null ? void 0 : Qe.coordinates) == null ? void 0 : Ze[1]), he = le.lon ?? (($t = (lt = Z.geometry) == null ? void 0 : lt.coordinates) == null ? void 0 : $t[0]), ge = Z._distance, me = hf(Z), Ae = re.some((ft) => {
          var Dt;
          return ((Dt = ft == null ? void 0 : ft.properties) == null ? void 0 : Dt.name) === de;
        }), ke = le.rating || 4.8, je = le.reviews || "12.4k", De = le.tag || "Must Visit", Ce = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          de + " " + l.cityName
        )}`;
        return /* @__PURE__ */ T.jsxs(
          "div",
          {
            className: "attraction-card-hover",
            style: V.attractionCard,
            onClick: () => ue(Z),
            children: [
              /* @__PURE__ */ T.jsxs("div", { style: { ...V.cardImageWrapper, backgroundImage: `url(${me})` }, children: [
                /* @__PURE__ */ T.jsx("div", { style: V.cardImageGradient }),
                /* @__PURE__ */ T.jsxs("div", { style: V.cardImageTopRow, children: [
                  /* @__PURE__ */ T.jsx("span", { style: V.cardTagBadge, children: De }),
                  /* @__PURE__ */ T.jsx(
                    "button",
                    {
                      style: {
                        ...V.cardHeartBtn,
                        ...Ae ? V.cardHeartBtnActive : {}
                      },
                      onClick: (ft) => {
                        ft.stopPropagation(), be(Z);
                      },
                      title: Ae ? "Saved to Trip" : "Add to Trip Itinerary",
                      children: Ae ? "❤️ Saved" : "🤍 + Trip"
                    }
                  )
                ] }),
                /* @__PURE__ */ T.jsxs("div", { style: V.cardImageBottomRow, children: [
                  /* @__PURE__ */ T.jsxs("div", { style: V.ratingPill, children: [
                    "⭐ ",
                    ke,
                    " ",
                    /* @__PURE__ */ T.jsxs("span", { style: { opacity: 0.7, fontSize: "11px" }, children: [
                      "(",
                      je,
                      ")"
                    ] })
                  ] }),
                  ge !== null && /* @__PURE__ */ T.jsxs("div", { style: V.distanceTag, children: [
                    "🚶 ",
                    ge < 1 ? `${(ge * 1e3).toFixed(0)} m from center` : `${ge.toFixed(1)} km from center`
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ T.jsxs("div", { style: V.cardBody, children: [
                /* @__PURE__ */ T.jsx("h3", { style: V.cardTitle, children: de }),
                le.description ? /* @__PURE__ */ T.jsx("p", { style: V.cardDescription, children: le.description }) : /* @__PURE__ */ T.jsxs("p", { style: V.cardDescriptionMuted, children: [
                  "Popular cultural point of interest in ",
                  l.cityName,
                  ". Click to view location and travel details."
                ] }),
                le.formatted && /* @__PURE__ */ T.jsxs("div", { style: V.addressRow, children: [
                  /* @__PURE__ */ T.jsx("span", { style: { marginRight: "6px", fontSize: "12px" }, children: "📍" }),
                  /* @__PURE__ */ T.jsx("span", { style: V.addressText, children: le.formatted })
                ] }),
                /* @__PURE__ */ T.jsxs("div", { style: V.cardFooter, children: [
                  /* @__PURE__ */ T.jsx(
                    "div",
                    {
                      style: V.coordsButton,
                      onClick: (ft) => xe(fe, he, ft),
                      title: "Copy Latitude & Longitude",
                      children: /* @__PURE__ */ T.jsxs("span", { children: [
                        "🌐 ",
                        fe == null ? void 0 : fe.toFixed(4),
                        ", ",
                        he == null ? void 0 : he.toFixed(4)
                      ] })
                    }
                  ),
                  /* @__PURE__ */ T.jsxs("div", { style: { display: "flex", gap: "8px" }, children: [
                    /* @__PURE__ */ T.jsx(
                      "a",
                      {
                        href: Ce,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        style: V.directionLink,
                        onClick: (ft) => ft.stopPropagation(),
                        children: "🗺️ Directions"
                      }
                    ),
                    /* @__PURE__ */ T.jsx(
                      "button",
                      {
                        style: V.detailsButton,
                        onClick: (ft) => {
                          ft.stopPropagation(), ue(Z);
                        },
                        children: "Guide →"
                      }
                    )
                  ] })
                ] })
              ] })
            ]
          },
          de + se
        );
      }) }),
      z === "map" && /* @__PURE__ */ T.jsxs("div", { style: V.mapViewContainer, children: [
        /* @__PURE__ */ T.jsxs("div", { style: V.mapSidebar, children: [
          /* @__PURE__ */ T.jsxs("div", { style: V.mapSidebarHeader, children: [
            /* @__PURE__ */ T.jsxs("h4", { style: { margin: 0, color: "#fff", fontSize: "15px" }, children: [
              w.label,
              " (",
              Me.length,
              ")"
            ] }),
            /* @__PURE__ */ T.jsxs("span", { style: { fontSize: "12px", color: "#94a3b8" }, children: [
              "Scope: ",
              (E / 1e3).toFixed(0),
              " km"
            ] })
          ] }),
          /* @__PURE__ */ T.jsx("div", { className: "custom-no-scrollbar", style: V.mapSidebarScroll, children: Me.map((Z, se) => {
            var fe, he;
            const le = ((fe = Z.properties) == null ? void 0 : fe.name) || `Place ${se + 1}`, de = ((he = ee == null ? void 0 : ee.properties) == null ? void 0 : he.name) === le;
            return /* @__PURE__ */ T.jsxs(
              "div",
              {
                style: {
                  ...V.mapSidebarItem,
                  ...de ? V.mapSidebarItemActive : {}
                },
                onClick: () => ue(Z),
                children: [
                  /* @__PURE__ */ T.jsx("div", { style: V.mapPinNumber, children: se + 1 }),
                  /* @__PURE__ */ T.jsxs("div", { style: { flex: 1, minWidth: 0 }, children: [
                    /* @__PURE__ */ T.jsx("div", { style: V.mapSidebarItemName, children: le }),
                    /* @__PURE__ */ T.jsx("div", { style: V.mapSidebarItemDist, children: Z._distance ? `${Z._distance.toFixed(1)} km from center` : "Nearby" })
                  ] })
                ]
              },
              le + se
            );
          }) })
        ] }),
        /* @__PURE__ */ T.jsxs("div", { style: V.mapCanvas, children: [
          /* @__PURE__ */ T.jsxs("div", { style: V.mapCenterHub, children: [
            /* @__PURE__ */ T.jsx("div", { style: V.mapCenterPulse }),
            /* @__PURE__ */ T.jsxs("div", { style: V.mapCenterBadge, children: [
              "📍 ",
              l.cityName,
              " Center"
            ] })
          ] }),
          Me.map((Z, se) => {
            var je, De, Ce, Qe, Ze, lt, $t, ft, Dt;
            const le = ((je = Z.properties) == null ? void 0 : je.lat) ?? ((Ce = (De = Z.geometry) == null ? void 0 : De.coordinates) == null ? void 0 : Ce[1]), de = ((Qe = Z.properties) == null ? void 0 : Qe.lon) ?? ((lt = (Ze = Z.geometry) == null ? void 0 : Ze.coordinates) == null ? void 0 : lt[0]), fe = le - l.lat, he = de - l.lon, ge = E / 5e3 * 0.04, me = Math.min(Math.max(50 + he / ge * 40, 10), 90), Ae = Math.min(Math.max(50 - fe / ge * 40, 10), 90), ke = (($t = ee == null ? void 0 : ee.properties) == null ? void 0 : $t.name) === ((ft = Z.properties) == null ? void 0 : ft.name);
            return /* @__PURE__ */ T.jsxs(
              "div",
              {
                style: {
                  ...V.mapPinPoint,
                  left: `${me}%`,
                  top: `${Ae}%`
                },
                onClick: () => ue(Z),
                children: [
                  /* @__PURE__ */ T.jsx(
                    "div",
                    {
                      style: {
                        ...V.mapPinBubble,
                        ...ke ? V.mapPinBubbleSelected : {}
                      },
                      children: se + 1
                    }
                  ),
                  /* @__PURE__ */ T.jsx("div", { style: V.mapPinLabel, children: (Dt = Z.properties) == null ? void 0 : Dt.name })
                ]
              },
              se
            );
          }),
          /* @__PURE__ */ T.jsxs("div", { style: V.mapBottomBar, children: [
            /* @__PURE__ */ T.jsxs("span", { style: V.mapTagInfo, children: [
              "Center: ",
              l.lat.toFixed(4),
              "°, ",
              l.lon.toFixed(4),
              "°"
            ] }),
            /* @__PURE__ */ T.jsx(
              "a",
              {
                href: `https://www.google.com/maps/search/tourist+attractions/@${l.lat},${l.lon},14z`,
                target: "_blank",
                rel: "noopener noreferrer",
                style: V.openFullMapsBtn,
                children: "Open in Google Maps ↗"
              }
            )
          ] })
        ] })
      ] }),
      z === "itinerary" && /* @__PURE__ */ T.jsxs("div", { style: V.itineraryContainer, children: [
        /* @__PURE__ */ T.jsxs("div", { style: V.itineraryHeader, children: [
          /* @__PURE__ */ T.jsxs("div", { children: [
            /* @__PURE__ */ T.jsxs("h3", { style: { margin: "0 0 4px", color: "#fff", fontSize: "18px" }, children: [
              "🗓️ Perfect Day in ",
              l.cityName
            ] }),
            /* @__PURE__ */ T.jsxs("p", { style: { margin: 0, color: "#94a3b8", fontSize: "13px" }, children: [
              "Your customized walking & sightseeing itinerary (",
              re.length,
              " destinations)"
            ] })
          ] }),
          re.length > 0 && /* @__PURE__ */ T.jsx("button", { style: V.clearItineraryBtn, onClick: () => N([]), children: "Reset Stops" })
        ] }),
        re.length === 0 ? /* @__PURE__ */ T.jsxs("div", { style: V.emptyItinerary, children: [
          /* @__PURE__ */ T.jsx("div", { style: { fontSize: "40px", marginBottom: "10px" }, children: "🎒" }),
          /* @__PURE__ */ T.jsx("h4", { style: { color: "#fff", margin: "0 0 6px" }, children: "Your Itinerary is Empty" }),
          /* @__PURE__ */ T.jsx("p", { style: { color: "#94a3b8", fontSize: "13px", margin: "0 0 16px" }, children: 'Click "+ Trip" or ❤️ on any attraction card to add stops to your day itinerary.' }),
          /* @__PURE__ */ T.jsx("button", { style: V.primaryActionButton, onClick: () => G("cards"), children: "Browse Top Sights" })
        ] }) : /* @__PURE__ */ T.jsx("div", { style: V.timelineList, children: re.map((Z, se) => {
          var Ae, ke, je, De, Ce, Qe, Ze, lt;
          const le = (Ae = Z.properties) == null ? void 0 : Ae.name, de = ((ke = Z.properties) == null ? void 0 : ke.lat) ?? ((De = (je = Z.geometry) == null ? void 0 : je.coordinates) == null ? void 0 : De[1]), fe = ((Ce = Z.properties) == null ? void 0 : Ce.lon) ?? ((Ze = (Qe = Z.geometry) == null ? void 0 : Qe.coordinates) == null ? void 0 : Ze[0]), he = hf(Z), me = ["Morning (09:30 AM)", "Midday (12:00 PM)", "Afternoon (02:30 PM)", "Late Afternoon (04:30 PM)", "Evening (07:00 PM)"][se] || `Stop ${se + 1}`;
          return /* @__PURE__ */ T.jsxs("div", { style: V.timelineItem, children: [
            /* @__PURE__ */ T.jsxs("div", { style: V.timelineTimeCol, children: [
              /* @__PURE__ */ T.jsx("span", { style: V.timelineTimeText, children: me }),
              /* @__PURE__ */ T.jsx("div", { style: V.timelineNumberBadge, children: se + 1 })
            ] }),
            /* @__PURE__ */ T.jsxs("div", { style: V.timelineCard, children: [
              /* @__PURE__ */ T.jsx("div", { style: { ...V.timelineThumb, backgroundImage: `url(${he})` } }),
              /* @__PURE__ */ T.jsxs("div", { style: { flex: 1 }, children: [
                /* @__PURE__ */ T.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start" }, children: [
                  /* @__PURE__ */ T.jsx("h4", { style: V.timelineTitle, children: le }),
                  /* @__PURE__ */ T.jsx(
                    "button",
                    {
                      style: V.timelineDeleteBtn,
                      onClick: () => be(Z),
                      title: "Remove from Itinerary",
                      children: "✕"
                    }
                  )
                ] }),
                ((lt = Z.properties) == null ? void 0 : lt.description) && /* @__PURE__ */ T.jsx("p", { style: V.timelineDesc, children: Z.properties.description }),
                /* @__PURE__ */ T.jsxs("div", { style: V.timelineActionsRow, children: [
                  /* @__PURE__ */ T.jsxs("span", { style: { fontSize: "12px", color: "#60a5fa" }, children: [
                    "🌐 ",
                    de == null ? void 0 : de.toFixed(4),
                    ", ",
                    fe == null ? void 0 : fe.toFixed(4)
                  ] }),
                  /* @__PURE__ */ T.jsx(
                    "a",
                    {
                      href: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                        le + " " + l.cityName
                      )}`,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      style: V.walkRouteBtn,
                      children: "🚶 Walking Route ↗"
                    }
                  )
                ] })
              ] })
            ] })
          ] }, le + se);
        }) })
      ] })
    ] }),
    ee && /* @__PURE__ */ T.jsx("div", { style: V.modalOverlay, onClick: () => ue(null), children: /* @__PURE__ */ T.jsxs("div", { style: V.modalCard, onClick: (Z) => Z.stopPropagation(), children: [
      /* @__PURE__ */ T.jsxs("div", { style: { ...V.modalHeroImage, backgroundImage: `url(${hf(ee)})` }, children: [
        /* @__PURE__ */ T.jsx("div", { style: V.modalImageGradient }),
        /* @__PURE__ */ T.jsx("button", { style: V.modalCloseCircle, onClick: () => ue(null), children: "✕" }),
        /* @__PURE__ */ T.jsxs("div", { style: V.modalHeroInfo, children: [
          /* @__PURE__ */ T.jsx("span", { style: V.modalCategoryBadge, children: ((Ht = ee.properties) == null ? void 0 : Ht.tag) || "Featured Attraction" }),
          /* @__PURE__ */ T.jsx("h2", { style: V.modalHeroTitle, children: (La = ee.properties) == null ? void 0 : La.name })
        ] })
      ] }),
      /* @__PURE__ */ T.jsxs("div", { style: V.modalBody, children: [
        ((Bt = ee.properties) == null ? void 0 : Bt.description) && /* @__PURE__ */ T.jsxs("div", { style: V.modalSection, children: [
          /* @__PURE__ */ T.jsx("h4", { style: V.modalSectionTitle, children: "📖 About this Place" }),
          /* @__PURE__ */ T.jsx("p", { style: V.modalDescriptionText, children: ee.properties.description })
        ] }),
        /* @__PURE__ */ T.jsxs("div", { style: V.modalSection, children: [
          /* @__PURE__ */ T.jsx("h4", { style: V.modalSectionTitle, children: "📍 Exact Coordinates & Location" }),
          /* @__PURE__ */ T.jsxs("div", { style: V.modalCoordsRow, children: [
            /* @__PURE__ */ T.jsxs("div", { children: [
              /* @__PURE__ */ T.jsx("strong", { children: "Latitude:" }),
              " ",
              (ct = ((qa = ee.properties) == null ? void 0 : qa.lat) ?? ((ra = (Ba = ee.geometry) == null ? void 0 : Ba.coordinates) == null ? void 0 : ra[1])) == null ? void 0 : ct.toFixed(6),
              /* @__PURE__ */ T.jsx("br", {}),
              /* @__PURE__ */ T.jsx("strong", { children: "Longitude:" }),
              " ",
              (Re = ((Ft = ee.properties) == null ? void 0 : Ft.lon) ?? ((Ua = (Pt = ee.geometry) == null ? void 0 : Pt.coordinates) == null ? void 0 : Ua[0])) == null ? void 0 : Re.toFixed(6)
            ] }),
            /* @__PURE__ */ T.jsx(
              "button",
              {
                style: V.copyModalBtn,
                onClick: (Z) => {
                  var se, le, de, fe, he, ge;
                  return xe(
                    ((se = ee.properties) == null ? void 0 : se.lat) ?? ((de = (le = ee.geometry) == null ? void 0 : le.coordinates) == null ? void 0 : de[1]),
                    ((fe = ee.properties) == null ? void 0 : fe.lon) ?? ((ge = (he = ee.geometry) == null ? void 0 : he.coordinates) == null ? void 0 : ge[0]),
                    Z
                  );
                },
                children: Q ? "✓ Copied!" : "📋 Copy Coordinates"
              }
            )
          ] })
        ] }),
        ((ar = ee.properties) == null ? void 0 : ar.formatted) && /* @__PURE__ */ T.jsxs("div", { style: V.modalSection, children: [
          /* @__PURE__ */ T.jsx("h4", { style: V.modalSectionTitle, children: "📮 Formatted Address" }),
          /* @__PURE__ */ T.jsx("p", { style: { margin: 0, fontSize: "14px", color: "#cbd5e1" }, children: ee.properties.formatted })
        ] })
      ] }),
      /* @__PURE__ */ T.jsxs("div", { style: V.modalFooter, children: [
        /* @__PURE__ */ T.jsx(
          "button",
          {
            style: {
              ...V.modalTripToggleBtn,
              ...re.some((Z) => {
                var se, le;
                return ((se = Z.properties) == null ? void 0 : se.name) === ((le = ee.properties) == null ? void 0 : le.name);
              }) ? V.modalTripToggleBtnActive : {}
            },
            onClick: () => be(ee),
            children: re.some((Z) => {
              var se, le;
              return ((se = Z.properties) == null ? void 0 : se.name) === ((le = ee.properties) == null ? void 0 : le.name);
            }) ? "❤️ In Your Day Trip" : "+ Add to Day Trip"
          }
        ),
        /* @__PURE__ */ T.jsx(
          "a",
          {
            href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              ((kt = ee.properties) == null ? void 0 : kt.name) + " " + l.cityName
            )}`,
            target: "_blank",
            rel: "noopener noreferrer",
            style: V.modalNavigateBtn,
            children: "🗺️ Navigate with Google Maps"
          }
        )
      ] })
    ] }) }),
    h && /* @__PURE__ */ T.jsx("div", { style: V.modalOverlay, onClick: () => g(!1), children: /* @__PURE__ */ T.jsxs("div", { style: { ...V.modalCard, maxWidth: "500px" }, onClick: (Z) => Z.stopPropagation(), children: [
      /* @__PURE__ */ T.jsxs("div", { style: { padding: "20px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
        /* @__PURE__ */ T.jsx("h3", { style: { margin: 0, color: "#fff", fontSize: "17px" }, children: "⚙️ Geoapify API Settings" }),
        /* @__PURE__ */ T.jsx("button", { style: V.modalCloseCircle, onClick: () => g(!1), children: "✕" })
      ] }),
      /* @__PURE__ */ T.jsxs("div", { style: { padding: "20px" }, children: [
        /* @__PURE__ */ T.jsxs("p", { style: { color: "#94a3b8", fontSize: "13px", lineHeight: 1.5, margin: "0 0 14px" }, children: [
          "Places are retrieved live using the ",
          /* @__PURE__ */ T.jsx("strong", { children: "Geoapify Places API v2" }),
          ". You can enter your personal project API key from",
          " ",
          /* @__PURE__ */ T.jsx("a", { href: "https://www.geoapify.com/", target: "_blank", rel: "noopener noreferrer", style: { color: "#60a5fa" }, children: "geoapify.com" }),
          "."
        ] }),
        /* @__PURE__ */ T.jsx("label", { style: { display: "block", fontSize: "12px", color: "#cbd5e1", marginBottom: "6px", fontWeight: "600" }, children: "Geoapify API Key:" }),
        /* @__PURE__ */ T.jsx(
          "input",
          {
            type: "text",
            value: b,
            onChange: (Z) => y(Z.target.value),
            placeholder: "Enter API key...",
            style: V.apiKeyInput
          }
        )
      ] }),
      /* @__PURE__ */ T.jsxs("div", { style: V.modalFooter, children: [
        /* @__PURE__ */ T.jsx(
          "button",
          {
            style: V.resetKeyBtn,
            onClick: () => y(qg),
            children: "Reset Default Key"
          }
        ),
        /* @__PURE__ */ T.jsx(
          "button",
          {
            style: V.primaryActionButton,
            onClick: () => {
              p(b.trim()), localStorage.setItem("GEOAPIFY_KEY", b.trim()), g(!1), P();
            },
            children: "Save & Refresh"
          }
        )
      ] })
    ] }) })
  ] });
}
const V = {
  wrapper: {
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    color: "#f1f5f9",
    backgroundColor: "#0b0f19",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
    maxWidth: "1100px",
    margin: "0 auto",
    boxSizing: "border-box"
  },
  // HERO COVER
  heroContainer: {
    backgroundSize: "cover",
    backgroundPosition: "center",
    padding: "24px 24px 16px 24px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
    position: "relative"
  },
  heroHeaderNav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "18px",
    gap: "10px"
  },
  cityPillsRow: {
    display: "flex",
    gap: "8px",
    overflowX: "auto",
    paddingBottom: "2px"
  },
  cityPillBtn: {
    backgroundColor: "rgba(15, 23, 42, 0.75)",
    backdropFilter: "blur(8px)",
    border: "1px solid rgba(255, 255, 255, 0.14)",
    color: "#cbd5e1",
    padding: "6px 14px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all 0.2s ease"
  },
  cityPillBtnActive: {
    backgroundColor: "#2563eb",
    borderColor: "#3b82f6",
    color: "#ffffff",
    boxShadow: "0 0 14px rgba(37, 99, 235, 0.5)"
  },
  gearIconBtn: {
    backgroundColor: "rgba(15, 23, 42, 0.75)",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    color: "#cbd5e1",
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: "14px"
  },
  heroMainContent: {
    marginBottom: "20px"
  },
  heroTagRow: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
    marginBottom: "8px"
  },
  exploreBadge: {
    backgroundColor: "rgba(59, 130, 246, 0.25)",
    border: "1px solid rgba(59, 130, 246, 0.45)",
    color: "#93c5fd",
    fontSize: "10px",
    fontWeight: "800",
    letterSpacing: "0.8px",
    padding: "3px 8px",
    borderRadius: "6px"
  },
  heroTimeBadge: {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    color: "#cbd5e1",
    fontSize: "11px",
    padding: "3px 8px",
    borderRadius: "6px"
  },
  heroTitle: {
    fontSize: "28px",
    fontWeight: "800",
    margin: "0 0 6px 0",
    color: "#ffffff",
    letterSpacing: "-0.5px",
    textShadow: "0 2px 8px rgba(0,0,0,0.5)"
  },
  heroCountry: {
    fontWeight: "400",
    color: "#94a3b8",
    fontSize: "22px"
  },
  heroSubtitle: {
    margin: "0 0 14px 0",
    fontSize: "13px",
    color: "#cbd5e1",
    textShadow: "0 1px 4px rgba(0,0,0,0.5)"
  },
  heroSearchForm: {
    display: "flex",
    gap: "8px",
    maxWidth: "560px",
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.16)",
    borderRadius: "12px",
    padding: "4px"
  },
  heroSearchInput: {
    flex: 1,
    backgroundColor: "transparent",
    border: "none",
    padding: "8px 12px",
    color: "#ffffff",
    fontSize: "13px",
    outline: "none"
  },
  heroSearchBtn: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "700",
    cursor: "pointer"
  },
  viewTabBar: {
    display: "flex",
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    borderRadius: "12px",
    padding: "4px",
    gap: "4px",
    maxWidth: "480px"
  },
  viewTabBtn: {
    flex: 1,
    backgroundColor: "transparent",
    border: "none",
    color: "#94a3b8",
    padding: "8px 12px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    transition: "all 0.2s ease"
  },
  viewTabBtnActive: {
    backgroundColor: "rgba(255, 255, 255, 0.14)",
    color: "#ffffff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.3)"
  },
  itineraryBadge: {
    backgroundColor: "#ef4444",
    color: "#fff",
    fontSize: "10px",
    fontWeight: "800",
    padding: "1px 6px",
    borderRadius: "10px"
  },
  // TOOLBAR
  toolbar: {
    padding: "16px 20px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  categoryPillsContainer: {
    display: "flex",
    gap: "8px",
    overflowX: "auto",
    paddingBottom: "2px"
  },
  categoryBtn: {
    backgroundColor: "rgba(30, 41, 59, 0.6)",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    color: "#94a3b8",
    padding: "7px 14px",
    borderRadius: "18px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all 0.2s ease"
  },
  categoryBtnActive: {
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    borderColor: "#3b82f6",
    color: "#93c5fd"
  },
  filterControlsRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px"
  },
  searchBox: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "rgba(15, 23, 42, 0.7)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "8px",
    padding: "6px 12px",
    flex: "1 1 240px",
    maxWidth: "360px"
  },
  searchBarInput: {
    backgroundColor: "transparent",
    border: "none",
    color: "#f1f5f9",
    fontSize: "12px",
    outline: "none",
    width: "100%"
  },
  clearSearchBtn: {
    backgroundColor: "transparent",
    border: "none",
    color: "#94a3b8",
    cursor: "pointer",
    fontSize: "11px"
  },
  // CUSTOM RADIUS DROPDOWN (No OS select glitches!)
  customDropdownWrapper: {
    position: "relative",
    display: "inline-block"
  },
  customDropdownBtn: {
    backgroundColor: "#111827",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "#f8fafc",
    padding: "8px 14px",
    borderRadius: "8px",
    fontSize: "12px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.3)"
  },
  customDropdownMenu: {
    position: "absolute",
    right: 0,
    top: "calc(100% + 6px)",
    backgroundColor: "#0f172a",
    border: "1px solid rgba(255, 255, 255, 0.18)",
    borderRadius: "10px",
    padding: "4px",
    minWidth: "190px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.7)",
    zIndex: 9999
  },
  customDropdownItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 12px",
    fontSize: "12px",
    color: "#cbd5e1",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.15s ease"
  },
  customDropdownItemActive: {
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    color: "#ffffff",
    fontWeight: "700"
  },
  // CARD GRID
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))",
    gap: "16px",
    padding: "20px"
  },
  attractionCard: {
    backgroundColor: "#111827",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    borderRadius: "14px",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    cursor: "pointer",
    transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)"
  },
  cardImageWrapper: {
    height: "140px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "10px 12px"
  },
  cardImageGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%)",
    zIndex: 1
  },
  cardImageTopRow: {
    position: "relative",
    zIndex: 2,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  cardTagBadge: {
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    backdropFilter: "blur(6px)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "#f8fafc",
    fontSize: "10px",
    fontWeight: "700",
    padding: "3px 8px",
    borderRadius: "6px",
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  },
  cardHeartBtn: {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    backdropFilter: "blur(6px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    color: "#f8fafc",
    borderRadius: "16px",
    padding: "3px 9px",
    fontSize: "11px",
    fontWeight: "600",
    cursor: "pointer"
  },
  cardHeartBtnActive: {
    backgroundColor: "#ef4444",
    borderColor: "#ef4444",
    color: "#ffffff"
  },
  cardImageBottomRow: {
    position: "relative",
    zIndex: 2,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  ratingPill: {
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    color: "#fef08a",
    fontSize: "11px",
    fontWeight: "700",
    padding: "3px 7px",
    borderRadius: "6px"
  },
  distanceTag: {
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    color: "#93c5fd",
    fontSize: "11px",
    fontWeight: "600",
    padding: "3px 7px",
    borderRadius: "6px"
  },
  cardBody: {
    padding: "14px 16px",
    display: "flex",
    flexDirection: "column",
    flex: 1
  },
  cardTitle: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#ffffff",
    margin: "0 0 6px 0",
    lineHeight: "1.3"
  },
  cardDescription: {
    fontSize: "12px",
    color: "#94a3b8",
    lineHeight: "1.5",
    margin: "0 0 10px 0",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden"
  },
  cardDescriptionMuted: {
    fontSize: "12px",
    color: "#64748b",
    fontStyle: "italic",
    margin: "0 0 10px 0"
  },
  addressRow: {
    display: "flex",
    alignItems: "center",
    fontSize: "11px",
    color: "#64748b",
    marginBottom: "12px"
  },
  addressText: {
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  },
  cardFooter: {
    marginTop: "auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid rgba(255, 255, 255, 0.06)",
    paddingTop: "10px"
  },
  coordsButton: {
    fontSize: "10px",
    color: "#60a5fa",
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    padding: "3px 6px",
    borderRadius: "4px",
    cursor: "pointer"
  },
  directionLink: {
    color: "#94a3b8",
    textDecoration: "none",
    fontSize: "11px",
    padding: "4px 8px",
    borderRadius: "6px",
    backgroundColor: "rgba(255, 255, 255, 0.05)"
  },
  detailsButton: {
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    border: "1px solid rgba(59, 130, 246, 0.3)",
    color: "#93c5fd",
    fontSize: "11px",
    fontWeight: "600",
    padding: "4px 9px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  // MAP VIEW
  mapViewContainer: {
    display: "flex",
    height: "460px",
    margin: "16px 20px",
    backgroundColor: "#111827",
    borderRadius: "14px",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    overflow: "hidden"
  },
  mapSidebar: {
    width: "260px",
    borderRight: "1px solid rgba(255, 255, 255, 0.08)",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#0b0f19"
  },
  mapSidebarHeader: {
    padding: "14px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.06)"
  },
  mapSidebarScroll: {
    flex: 1,
    overflowY: "auto"
  },
  mapSidebarItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 14px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
    cursor: "pointer",
    transition: "background 0.2s ease"
  },
  mapSidebarItemActive: {
    backgroundColor: "rgba(59, 130, 246, 0.15)"
  },
  mapPinNumber: {
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    backgroundColor: "#2563eb",
    color: "#fff",
    fontSize: "10px",
    fontWeight: "700",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0
  },
  mapSidebarItemName: {
    fontSize: "12px",
    fontWeight: "600",
    color: "#f1f5f9",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  },
  mapSidebarItemDist: {
    fontSize: "10px",
    color: "#64748b"
  },
  mapCanvas: {
    flex: 1,
    position: "relative",
    background: "radial-gradient(circle at center, #1e293b 0%, #0f172a 60%, #020617 100%)",
    overflow: "hidden"
  },
  mapCenterHub: {
    position: "absolute",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    zIndex: 2
  },
  mapCenterPulse: {
    position: "absolute",
    width: "160px",
    height: "160px",
    borderRadius: "50%",
    border: "1px dashed rgba(59, 130, 246, 0.4)",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)"
  },
  mapCenterBadge: {
    backgroundColor: "#ef4444",
    color: "#ffffff",
    fontSize: "11px",
    fontWeight: "700",
    padding: "3px 8px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(239, 68, 68, 0.7)"
  },
  mapPinPoint: {
    position: "absolute",
    transform: "translate(-50%, -50%)",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    zIndex: 3
  },
  mapPinBubble: {
    backgroundColor: "#2563eb",
    color: "#fff",
    fontSize: "10px",
    fontWeight: "700",
    width: "22px",
    height: "22px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "2px solid #ffffff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.5)"
  },
  mapPinBubbleSelected: {
    backgroundColor: "#eab308",
    transform: "scale(1.3)",
    boxShadow: "0 0 12px #eab308"
  },
  mapPinLabel: {
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    color: "#fff",
    fontSize: "10px",
    padding: "2px 6px",
    borderRadius: "4px",
    marginTop: "4px",
    whiteSpace: "nowrap",
    maxWidth: "120px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    pointerEvents: "none"
  },
  mapBottomBar: {
    position: "absolute",
    bottom: "12px",
    right: "12px",
    display: "flex",
    gap: "8px",
    alignItems: "center"
  },
  mapTagInfo: {
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    fontSize: "10px",
    color: "#94a3b8",
    padding: "3px 8px",
    borderRadius: "6px"
  },
  openFullMapsBtn: {
    backgroundColor: "#2563eb",
    color: "#fff",
    textDecoration: "none",
    fontSize: "11px",
    fontWeight: "600",
    padding: "5px 10px",
    borderRadius: "6px"
  },
  // ITINERARY
  itineraryContainer: {
    padding: "20px",
    margin: "16px 20px",
    backgroundColor: "#111827",
    borderRadius: "14px",
    border: "1px solid rgba(255, 255, 255, 0.08)"
  },
  itineraryHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
    paddingBottom: "12px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.08)"
  },
  clearItineraryBtn: {
    backgroundColor: "transparent",
    border: "1px solid rgba(239, 68, 68, 0.4)",
    color: "#f87171",
    fontSize: "11px",
    padding: "4px 10px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  emptyItinerary: {
    textAlign: "center",
    padding: "40px 20px"
  },
  timelineList: {
    display: "flex",
    flexDirection: "column",
    gap: "14px"
  },
  timelineItem: {
    display: "flex",
    gap: "14px",
    alignItems: "flex-start"
  },
  timelineTimeCol: {
    width: "120px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "4px"
  },
  timelineTimeText: {
    fontSize: "11px",
    fontWeight: "700",
    color: "#93c5fd"
  },
  timelineNumberBadge: {
    backgroundColor: "#2563eb",
    color: "#fff",
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "11px",
    fontWeight: "800"
  },
  timelineCard: {
    flex: 1,
    backgroundColor: "#0b0f19",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    borderRadius: "10px",
    padding: "12px",
    display: "flex",
    gap: "12px"
  },
  timelineThumb: {
    width: "60px",
    height: "60px",
    borderRadius: "8px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    flexShrink: 0
  },
  timelineTitle: {
    margin: "0",
    fontSize: "14px",
    color: "#ffffff"
  },
  timelineDeleteBtn: {
    background: "none",
    border: "none",
    color: "#64748b",
    cursor: "pointer",
    fontSize: "12px"
  },
  timelineDesc: {
    fontSize: "12px",
    color: "#94a3b8",
    margin: "4px 0 8px",
    lineHeight: "1.4"
  },
  timelineActionsRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid rgba(255, 255, 255, 0.04)",
    paddingTop: "6px"
  },
  walkRouteBtn: {
    color: "#34d399",
    textDecoration: "none",
    fontSize: "11px",
    fontWeight: "600"
  },
  // MODAL / DRAWER
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    backdropFilter: "blur(6px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 99999,
    padding: "16px"
  },
  modalCard: {
    backgroundColor: "#111827",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    borderRadius: "16px",
    width: "100%",
    maxWidth: "520px",
    maxHeight: "90vh",
    overflowY: "auto",
    boxShadow: "0 25px 50px rgba(0, 0, 0, 0.6)"
  },
  modalHeroImage: {
    height: "180px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "16px"
  },
  modalImageGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(17, 24, 39, 1) 100%)",
    zIndex: 1
  },
  modalCloseCircle: {
    position: "relative",
    zIndex: 2,
    alignSelf: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    color: "#fff",
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: "12px"
  },
  modalHeroInfo: {
    position: "relative",
    zIndex: 2
  },
  modalCategoryBadge: {
    backgroundColor: "rgba(59, 130, 246, 0.3)",
    border: "1px solid rgba(59, 130, 246, 0.5)",
    color: "#93c5fd",
    fontSize: "10px",
    fontWeight: "700",
    padding: "3px 8px",
    borderRadius: "4px",
    textTransform: "uppercase"
  },
  modalHeroTitle: {
    fontSize: "22px",
    fontWeight: "800",
    color: "#fff",
    margin: "6px 0 0"
  },
  modalBody: {
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },
  modalSection: {
    display: "flex",
    flexDirection: "column",
    gap: "4px"
  },
  modalSectionTitle: {
    margin: 0,
    fontSize: "12px",
    color: "#93c5fd",
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  },
  modalDescriptionText: {
    margin: 0,
    fontSize: "13px",
    lineHeight: "1.6",
    color: "#cbd5e1"
  },
  modalCoordsRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0b0f19",
    padding: "10px 12px",
    borderRadius: "8px",
    fontSize: "12px",
    color: "#cbd5e1"
  },
  copyModalBtn: {
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    border: "1px solid rgba(59, 130, 246, 0.4)",
    color: "#93c5fd",
    padding: "5px 10px",
    borderRadius: "6px",
    fontSize: "11px",
    cursor: "pointer"
  },
  modalFooter: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    padding: "14px 20px",
    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
    backgroundColor: "#0b0f19"
  },
  modalTripToggleBtn: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    color: "#f1f5f9",
    padding: "8px 14px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer"
  },
  modalTripToggleBtnActive: {
    backgroundColor: "#ef4444",
    borderColor: "#ef4444",
    color: "#ffffff"
  },
  modalNavigateBtn: {
    backgroundColor: "#2563eb",
    color: "#fff",
    textDecoration: "none",
    padding: "8px 14px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "600"
  },
  apiKeyInput: {
    width: "100%",
    backgroundColor: "#0b0f19",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "#fff",
    padding: "9px 12px",
    borderRadius: "8px",
    fontSize: "12px",
    boxSizing: "border-box",
    outline: "none"
  },
  resetKeyBtn: {
    backgroundColor: "transparent",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "#94a3b8",
    padding: "7px 12px",
    borderRadius: "8px",
    fontSize: "12px",
    cursor: "pointer"
  },
  primaryActionButton: {
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer"
  },
  skeletonCard: {
    backgroundColor: "#111827",
    borderRadius: "14px",
    overflow: "hidden"
  },
  skeletonImg: {
    height: "140px",
    backgroundColor: "rgba(255, 255, 255, 0.04)"
  },
  skeletonLineTitle: {
    height: "18px",
    width: "70%",
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    borderRadius: "4px",
    marginBottom: "8px"
  },
  skeletonLineSub: {
    height: "12px",
    width: "90%",
    backgroundColor: "rgba(255, 255, 255, 0.04)",
    borderRadius: "4px",
    marginBottom: "6px"
  },
  skeletonLineSubSmall: {
    height: "12px",
    width: "50%",
    backgroundColor: "rgba(255, 255, 255, 0.04)",
    borderRadius: "4px"
  },
  emptyState: {
    textAlign: "center",
    padding: "50px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  }
};
/**
 * react-router v7.18.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
var ed = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i, ty = /^[\\/]{2}/;
function Xv(a, r) {
  return r + a.replace(/\\/g, "/");
}
var Hg = "popstate";
function $g(a) {
  return typeof a == "object" && a != null && "pathname" in a && "search" in a && "hash" in a && "state" in a && "key" in a;
}
function Qv(a = {}) {
  function r(l, u) {
    var g;
    let f = (g = u.state) == null ? void 0 : g.masked, { pathname: d, search: p, hash: h } = f || l.location;
    return Lf(
      "",
      { pathname: d, search: p, hash: h },
      // state defaults to `null` because `window.history.state` does
      u.state && u.state.usr || null,
      u.state && u.state.key || "default",
      f ? {
        pathname: l.location.pathname,
        search: l.location.search,
        hash: l.location.hash
      } : void 0
    );
  }
  function o(l, u) {
    return typeof u == "string" ? u : No(u);
  }
  return Wv(
    r,
    o,
    null,
    a
  );
}
function mt(a, r) {
  if (a === !1 || a === null || typeof a > "u")
    throw new Error(r);
}
function Wa(a, r) {
  if (!a) {
    typeof console < "u" && console.warn(r);
    try {
      throw new Error(r);
    } catch {
    }
  }
}
function Zv() {
  return Math.random().toString(36).substring(2, 10);
}
function Gg(a, r) {
  return {
    usr: a.state,
    key: a.key,
    idx: r,
    masked: a.mask ? {
      pathname: a.pathname,
      search: a.search,
      hash: a.hash
    } : void 0
  };
}
function Lf(a, r, o = null, l, u) {
  return {
    pathname: typeof a == "string" ? a : a.pathname,
    search: "",
    hash: "",
    ...typeof r == "string" ? ki(r) : r,
    state: o,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: r && r.key || l || Zv(),
    mask: u
  };
}
function No({
  pathname: a = "/",
  search: r = "",
  hash: o = ""
}) {
  return r && r !== "?" && (a += r.charAt(0) === "?" ? r : "?" + r), o && o !== "#" && (a += o.charAt(0) === "#" ? o : "#" + o), a;
}
function ki(a) {
  let r = {};
  if (a) {
    let o = a.indexOf("#");
    o >= 0 && (r.hash = a.substring(o), a = a.substring(0, o));
    let l = a.indexOf("?");
    l >= 0 && (r.search = a.substring(l), a = a.substring(0, l)), a && (r.pathname = a);
  }
  return r;
}
function Wv(a, r, o, l = {}) {
  let { window: u = document.defaultView, v5Compat: f = !1 } = l, d = u.history, p = "POP", h = null, g = b();
  g == null && (g = 0, d.replaceState({ ...d.state, idx: g }, ""));
  function b() {
    return (d.state || { idx: null }).idx;
  }
  function y() {
    p = "POP";
    let M = b(), B = M == null ? null : M - g;
    g = M, h && h({ action: p, location: C.location, delta: B });
  }
  function w(M, B) {
    p = "PUSH";
    let $ = $g(M) ? M : Lf(C.location, M, B);
    g = b() + 1;
    let D = Gg($, g), j = C.createHref($.mask || $);
    try {
      d.pushState(D, "", j);
    } catch (z) {
      if (z instanceof DOMException && z.name === "DataCloneError")
        throw z;
      u.location.assign(j);
    }
    f && h && h({ action: p, location: C.location, delta: 1 });
  }
  function R(M, B) {
    p = "REPLACE";
    let $ = $g(M) ? M : Lf(C.location, M, B);
    g = b();
    let D = Gg($, g), j = C.createHref($.mask || $);
    d.replaceState(D, "", j), f && h && h({ action: p, location: C.location, delta: 0 });
  }
  function E(M) {
    return Jv(u, M);
  }
  let C = {
    get action() {
      return p;
    },
    get location() {
      return a(u, d);
    },
    listen(M) {
      if (h)
        throw new Error("A history only accepts one active listener");
      return u.addEventListener(Hg, y), h = M, () => {
        u.removeEventListener(Hg, y), h = null;
      };
    },
    createHref(M) {
      return r(u, M);
    },
    createURL: E,
    encodeLocation(M) {
      let B = E(M);
      return {
        pathname: B.pathname,
        search: B.search,
        hash: B.hash
      };
    },
    push: w,
    replace: R,
    go(M) {
      return d.go(M);
    }
  };
  return C;
}
function Jv(a, r, o = !1) {
  let l = "http://localhost";
  a && (l = a.location.origin !== "null" ? a.location.origin : a.location.href), mt(l, "No window.location.(origin|href) available to create URL");
  let u = typeof r == "string" ? r : No(r);
  return u = u.replace(/ $/, "%20"), !o && ty.test(u) && (u = l + u), new URL(u, l);
}
function ay(a, r, o = "/") {
  return e2(a, r, o, !1);
}
function e2(a, r, o, l, u) {
  let f = typeof r == "string" ? ki(r) : r, d = Cn(f.pathname || "/", o);
  if (d == null)
    return null;
  let p = t2(a), h = null, g = d2(d);
  for (let b = 0; h == null && b < p.length; ++b)
    h = f2(
      p[b],
      g,
      l
    );
  return h;
}
function t2(a) {
  let r = ny(a);
  return a2(r), r;
}
function ny(a, r = [], o = [], l = "", u = !1) {
  let f = (d, p, h = u, g) => {
    let b = {
      relativePath: g === void 0 ? d.path || "" : g,
      caseSensitive: d.caseSensitive === !0,
      childrenIndex: p,
      route: d
    };
    if (b.relativePath.startsWith("/")) {
      if (!b.relativePath.startsWith(l) && h)
        return;
      mt(
        b.relativePath.startsWith(l),
        `Absolute route path "${b.relativePath}" nested under path "${l}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ), b.relativePath = b.relativePath.slice(l.length);
    }
    let y = ja([l, b.relativePath]), w = o.concat(b);
    d.children && d.children.length > 0 && (mt(
      // Our types know better, but runtime JS may not!
      // @ts-expect-error
      d.index !== !0,
      `Index routes must not have child routes. Please remove all child routes from route path "${y}".`
    ), ny(
      d.children,
      r,
      w,
      y,
      h
    )), !(d.path == null && !d.index) && r.push({
      path: y,
      score: u2(y, d.index),
      routesMeta: w.map((R, E) => {
        let [C, M] = oy(
          R.relativePath,
          R.caseSensitive,
          E === w.length - 1
        );
        return {
          ...R,
          matcher: C,
          compiledParams: M
        };
      })
    });
  };
  return a.forEach((d, p) => {
    var h;
    if (d.path === "" || !((h = d.path) != null && h.includes("?")))
      f(d, p);
    else
      for (let g of ry(d.path))
        f(d, p, !0, g);
  }), r;
}
function ry(a) {
  let r = a.split("/");
  if (r.length === 0) return [];
  let [o, ...l] = r, u = o.endsWith("?"), f = o.replace(/\?$/, "");
  if (l.length === 0)
    return u ? [f, ""] : [f];
  let d = ry(l.join("/")), p = [];
  return p.push(
    ...d.map(
      (h) => h === "" ? f : [f, h].join("/")
    )
  ), u && p.push(...d), p.map(
    (h) => a.startsWith("/") && h === "" ? "/" : h
  );
}
function a2(a) {
  a.sort(
    (r, o) => r.score !== o.score ? o.score - r.score : c2(
      r.routesMeta.map((l) => l.childrenIndex),
      o.routesMeta.map((l) => l.childrenIndex)
    )
  );
}
var n2 = /^:[\w-]+$/, r2 = 3, i2 = 2, o2 = 1, l2 = 10, s2 = -2, Yg = (a) => a === "*";
function u2(a, r) {
  let o = a.split("/"), l = o.length;
  return o.some(Yg) && (l += s2), r && (l += i2), o.filter((u) => !Yg(u)).reduce(
    (u, f) => u + (n2.test(f) ? r2 : f === "" ? o2 : l2),
    l
  );
}
function c2(a, r) {
  return a.length === r.length && a.slice(0, -1).every((l, u) => l === r[u]) ? (
    // If two routes are siblings, we should try to match the earlier sibling
    // first. This allows people to have fine-grained control over the matching
    // behavior by simply putting routes with identical paths in the order they
    // want them tried.
    a[a.length - 1] - r[r.length - 1]
  ) : (
    // Otherwise, it doesn't really make sense to rank non-siblings by index,
    // so they sort equally.
    0
  );
}
function f2(a, r, o = !1) {
  let { routesMeta: l } = a, u = {}, f = "/", d = [];
  for (let p = 0; p < l.length; ++p) {
    let h = l[p], g = p === l.length - 1, b = f === "/" ? r : r.slice(f.length) || "/", y = {
      path: h.relativePath,
      caseSensitive: h.caseSensitive,
      end: g
    }, w = (
      // Use precomputed matcher if it exists
      h.matcher && h.compiledParams ? iy(
        y,
        b,
        h.matcher,
        h.compiledParams
      ) : Rs(y, b)
    ), R = h.route;
    if (!w && g && o && !l[l.length - 1].route.index && (w = Rs(
      {
        path: h.relativePath,
        caseSensitive: h.caseSensitive,
        end: !1
      },
      b
    )), !w)
      return null;
    Object.assign(u, w.params), d.push({
      // TODO: Can this as be avoided?
      params: u,
      pathname: ja([f, w.pathname]),
      pathnameBase: h2(
        ja([f, w.pathnameBase])
      ),
      route: R
    }), w.pathnameBase !== "/" && (f = ja([f, w.pathnameBase]));
  }
  return d;
}
function Rs(a, r) {
  typeof a == "string" && (a = { path: a, caseSensitive: !1, end: !0 });
  let [o, l] = oy(
    a.path,
    a.caseSensitive,
    a.end
  );
  return iy(a, r, o, l);
}
function iy(a, r, o, l) {
  let u = r.match(o);
  if (!u) return null;
  let f = u[0], d = f.replace(/(.)\/+$/, "$1"), p = u.slice(1);
  return {
    params: l.reduce(
      (g, { paramName: b, isOptional: y }, w) => {
        if (b === "*") {
          let E = p[w] || "";
          d = f.slice(0, f.length - E.length).replace(/(.)\/+$/, "$1");
        }
        const R = p[w];
        return y && !R ? g[b] = void 0 : g[b] = (R || "").replace(/%2F/g, "/"), g;
      },
      {}
    ),
    pathname: f,
    pathnameBase: d,
    pattern: a
  };
}
function oy(a, r = !1, o = !0) {
  Wa(
    a === "*" || !a.endsWith("*") || a.endsWith("/*"),
    `Route path "${a}" will be treated as if it were "${a.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${a.replace(/\*$/, "/*")}".`
  );
  let l = [], u = "^" + a.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
    /\/:([\w-]+)(\?)?/g,
    (d, p, h, g, b) => {
      if (l.push({ paramName: p, isOptional: h != null }), h) {
        let y = b.charAt(g + d.length);
        return y && y !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
      }
      return "/([^\\/]+)";
    }
  ).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return a.endsWith("*") ? (l.push({ paramName: "*" }), u += a === "*" || a === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : o ? u += "\\/*$" : a !== "" && a !== "/" && (u += "(?:(?=\\/|$))"), [new RegExp(u, r ? void 0 : "i"), l];
}
function d2(a) {
  try {
    return a.split("/").map((r) => decodeURIComponent(r).replace(/\//g, "%2F")).join("/");
  } catch (r) {
    return Wa(
      !1,
      `The URL path "${a}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${r}).`
    ), a;
  }
}
function Cn(a, r) {
  if (r === "/") return a;
  if (!a.toLowerCase().startsWith(r.toLowerCase()))
    return null;
  let o = r.endsWith("/") ? r.length - 1 : r.length, l = a.charAt(o);
  return l && l !== "/" ? null : a.slice(o) || "/";
}
function p2(a, r = "/") {
  let {
    pathname: o,
    search: l = "",
    hash: u = ""
  } = typeof a == "string" ? ki(a) : a, f;
  return o ? (o = sy(o), o.startsWith("/") ? f = Pg(o.substring(1), "/") : f = Pg(o, r)) : f = r, {
    pathname: f,
    search: g2(l),
    hash: y2(u)
  };
}
function Pg(a, r) {
  let o = As(r).split("/");
  return a.split("/").forEach((u) => {
    u === ".." ? o.length > 1 && o.pop() : u !== "." && o.push(u);
  }), o.length > 1 ? o.join("/") : "/";
}
function gf(a, r, o, l) {
  return `Cannot include a '${a}' character in a manually specified \`to.${r}\` field [${JSON.stringify(
    l
  )}].  Please separate it out to the \`to.${o}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function m2(a) {
  return a.filter(
    (r, o) => o === 0 || r.route.path && r.route.path.length > 0
  );
}
function ly(a) {
  let r = m2(a);
  return r.map(
    (o, l) => l === r.length - 1 ? o.pathname : o.pathnameBase
  );
}
function td(a, r, o, l = !1) {
  let u;
  typeof a == "string" ? u = ki(a) : (u = { ...a }, mt(
    !u.pathname || !u.pathname.includes("?"),
    gf("?", "pathname", "search", u)
  ), mt(
    !u.pathname || !u.pathname.includes("#"),
    gf("#", "pathname", "hash", u)
  ), mt(
    !u.search || !u.search.includes("#"),
    gf("#", "search", "hash", u)
  ));
  let f = a === "" || u.pathname === "", d = f ? "/" : u.pathname, p;
  if (d == null)
    p = o;
  else {
    let y = r.length - 1;
    if (!l && d.startsWith("..")) {
      let w = d.split("/");
      for (; w[0] === ".."; )
        w.shift(), y -= 1;
      u.pathname = w.join("/");
    }
    p = y >= 0 ? r[y] : "/";
  }
  let h = p2(u, p), g = d && d !== "/" && d.endsWith("/"), b = (f || d === ".") && o.endsWith("/");
  return !h.pathname.endsWith("/") && (g || b) && (h.pathname += "/"), h;
}
var sy = (a) => a.replace(/[\\/]{2,}/g, "/"), ja = (a) => sy(a.join("/")), As = (a) => a.replace(/\/+$/, ""), h2 = (a) => As(a).replace(/^\/*/, "/"), g2 = (a) => !a || a === "?" ? "" : a.startsWith("?") ? a : "?" + a, y2 = (a) => !a || a === "#" ? "" : a.startsWith("#") ? a : "#" + a, b2 = class {
  constructor(a, r, o, l = !1) {
    this.status = a, this.statusText = r || "", this.internal = l, o instanceof Error ? (this.data = o.toString(), this.error = o) : this.data = o;
  }
};
function v2(a) {
  return a != null && typeof a.status == "number" && typeof a.statusText == "string" && typeof a.internal == "boolean" && "data" in a;
}
function S2(a) {
  let r = a.map((o) => o.route.path).filter(Boolean);
  return ja(r) || "/";
}
var uy = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function cy(a, r) {
  let o = a;
  if (typeof o != "string" || !ed.test(o))
    return {
      absoluteURL: void 0,
      isExternal: !1,
      to: o
    };
  let l = o, u = !1;
  if (uy)
    try {
      let f = new URL(window.location.href), d = ty.test(o) ? new URL(Xv(o, f.protocol)) : new URL(o), p = Cn(d.pathname, r);
      d.origin === f.origin && p != null ? o = p + d.search + d.hash : u = !0;
    } catch {
      Wa(
        !1,
        `<Link to="${o}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
      );
    }
  return {
    absoluteURL: l,
    isExternal: u,
    to: o
  };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var fy = [
  "POST",
  "PUT",
  "PATCH",
  "DELETE"
];
new Set(
  fy
);
var x2 = [
  "GET",
  ...fy
];
new Set(x2);
var C2 = [
  "about:",
  "blob:",
  "chrome:",
  "chrome-untrusted:",
  "content:",
  "data:",
  "devtools:",
  "file:",
  "filesystem:",
  // eslint-disable-next-line no-script-url
  "javascript:"
];
function w2(a) {
  try {
    return C2.includes(new URL(a).protocol);
  } catch {
    return !1;
  }
}
var Mi = S.createContext(null);
Mi.displayName = "DataRouter";
var _s = S.createContext(null);
_s.displayName = "DataRouterState";
var dy = S.createContext(!1);
function E2() {
  return S.useContext(dy);
}
var py = S.createContext({
  isTransitioning: !1
});
py.displayName = "ViewTransition";
var T2 = S.createContext(
  /* @__PURE__ */ new Map()
);
T2.displayName = "Fetchers";
var R2 = S.createContext(null);
R2.displayName = "Await";
var Ma = S.createContext(
  null
);
Ma.displayName = "Navigation";
var $o = S.createContext(
  null
);
$o.displayName = "Location";
var En = S.createContext({
  outlet: null,
  matches: [],
  isDataRoute: !1
});
En.displayName = "Route";
var ad = S.createContext(null);
ad.displayName = "RouteError";
var my = "REACT_ROUTER_ERROR", A2 = "REDIRECT", k2 = "ROUTE_ERROR_RESPONSE";
function M2(a) {
  if (a.startsWith(`${my}:${A2}:{`))
    try {
      let r = JSON.parse(a.slice(28));
      if (typeof r == "object" && r && typeof r.status == "number" && typeof r.statusText == "string" && typeof r.location == "string" && typeof r.reloadDocument == "boolean" && typeof r.replace == "boolean")
        return r;
    } catch {
    }
}
function z2(a) {
  if (a.startsWith(
    `${my}:${k2}:{`
  ))
    try {
      let r = JSON.parse(a.slice(40));
      if (typeof r == "object" && r && typeof r.status == "number" && typeof r.statusText == "string")
        return new b2(
          r.status,
          r.statusText,
          r.data
        );
    } catch {
    }
}
function O2(a, { relative: r } = {}) {
  mt(
    Go(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: o, navigator: l } = S.useContext(Ma), { hash: u, pathname: f, search: d } = Yo(a, { relative: r }), p = f;
  return o !== "/" && (p = f === "/" ? o : ja([o, f])), l.createHref({ pathname: p, search: d, hash: u });
}
function Go() {
  return S.useContext($o) != null;
}
function Ja() {
  return mt(
    Go(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useLocation() may be used only in the context of a <Router> component."
  ), S.useContext($o).location;
}
var hy = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function gy(a) {
  S.useContext(Ma).static || S.useLayoutEffect(a);
}
function yy() {
  let { isDataRoute: a } = S.useContext(En);
  return a ? P2() : B2();
}
function B2() {
  mt(
    Go(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let a = S.useContext(Mi), { basename: r, navigator: o } = S.useContext(Ma), { matches: l } = S.useContext(En), { pathname: u } = Ja(), f = JSON.stringify(ly(l)), d = S.useRef(!1);
  return gy(() => {
    d.current = !0;
  }), S.useCallback(
    (h, g = {}) => {
      if (Wa(d.current, hy), !d.current) return;
      if (typeof h == "number") {
        o.go(h);
        return;
      }
      let b = td(
        h,
        JSON.parse(f),
        u,
        g.relative === "path"
      );
      a == null && r !== "/" && (b.pathname = b.pathname === "/" ? r : ja([r, b.pathname])), (g.replace ? o.replace : o.push)(
        b,
        g.state,
        g
      );
    },
    [
      r,
      o,
      f,
      u,
      a
    ]
  );
}
S.createContext(null);
function Yo(a, { relative: r } = {}) {
  let { matches: o } = S.useContext(En), { pathname: l } = Ja(), u = JSON.stringify(ly(o));
  return S.useMemo(
    () => td(
      a,
      JSON.parse(u),
      l,
      r === "path"
    ),
    [a, u, l, r]
  );
}
function D2(a, r) {
  return by(a, r);
}
function by(a, r, o) {
  var M;
  mt(
    Go(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: l } = S.useContext(Ma), { matches: u } = S.useContext(En), f = u[u.length - 1], d = f ? f.params : {}, p = f ? f.pathname : "/", h = f ? f.pathnameBase : "/", g = f && f.route;
  {
    let B = g && g.path || "";
    Sy(
      p,
      !g || B.endsWith("*") || B.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${B}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${B}"> to <Route path="${B === "/" ? "*" : `${B}/*`}">.`
    );
  }
  let b = Ja(), y;
  if (r) {
    let B = typeof r == "string" ? ki(r) : r;
    mt(
      h === "/" || ((M = B.pathname) == null ? void 0 : M.startsWith(h)),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${h}" but pathname "${B.pathname}" was given in the \`location\` prop.`
    ), y = B;
  } else
    y = b;
  let w = y.pathname || "/", R = w;
  if (h !== "/") {
    let B = h.replace(/^\//, "").split("/");
    R = "/" + w.replace(/^\//, "").split("/").slice(B.length).join("/");
  }
  let E = o && o.state.matches.length ? (
    // If we're in a data router, use the matches we've already identified but ensure
    // we have the latest route instances from the manifest in case elements have changed
    o.state.matches.map(
      (B) => Object.assign(B, {
        route: o.manifest[B.route.id] || B.route
      })
    )
  ) : ay(a, { pathname: R });
  Wa(
    g || E != null,
    `No routes matched location "${y.pathname}${y.search}${y.hash}" `
  ), Wa(
    E == null || E[E.length - 1].route.element !== void 0 || E[E.length - 1].route.Component !== void 0 || E[E.length - 1].route.lazy !== void 0,
    `Matched leaf route at location "${y.pathname}${y.search}${y.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
  );
  let C = q2(
    E && E.map(
      (B) => Object.assign({}, B, {
        params: Object.assign({}, d, B.params),
        pathname: ja([
          h,
          // Re-encode pathnames that were decoded inside matchRoutes.
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          l.encodeLocation ? l.encodeLocation(
            B.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : B.pathname
        ]),
        pathnameBase: B.pathnameBase === "/" ? h : ja([
          h,
          // Re-encode pathnames that were decoded inside matchRoutes
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          l.encodeLocation ? l.encodeLocation(
            B.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : B.pathnameBase
        ])
      })
    ),
    u,
    o
  );
  return r && C ? /* @__PURE__ */ S.createElement(
    $o.Provider,
    {
      value: {
        location: {
          pathname: "/",
          search: "",
          hash: "",
          state: null,
          key: "default",
          mask: void 0,
          ...y
        },
        navigationType: "POP"
        /* Pop */
      }
    },
    C
  ) : C;
}
function N2() {
  let a = Y2(), r = v2(a) ? `${a.status} ${a.statusText}` : a instanceof Error ? a.message : JSON.stringify(a), o = a instanceof Error ? a.stack : null, l = "rgba(200,200,200, 0.5)", u = { padding: "0.5rem", backgroundColor: l }, f = { padding: "2px 4px", backgroundColor: l }, d = null;
  return console.error(
    "Error handled by React Router default ErrorBoundary:",
    a
  ), d = /* @__PURE__ */ S.createElement(S.Fragment, null, /* @__PURE__ */ S.createElement("p", null, "💿 Hey developer 👋"), /* @__PURE__ */ S.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ S.createElement("code", { style: f }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ S.createElement("code", { style: f }, "errorElement"), " prop on your route.")), /* @__PURE__ */ S.createElement(S.Fragment, null, /* @__PURE__ */ S.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ S.createElement("h3", { style: { fontStyle: "italic" } }, r), o ? /* @__PURE__ */ S.createElement("pre", { style: u }, o) : null, d);
}
var _2 = /* @__PURE__ */ S.createElement(N2, null), vy = class extends S.Component {
  constructor(a) {
    super(a), this.state = {
      location: a.location,
      revalidation: a.revalidation,
      error: a.error
    };
  }
  static getDerivedStateFromError(a) {
    return { error: a };
  }
  static getDerivedStateFromProps(a, r) {
    return r.location !== a.location || r.revalidation !== "idle" && a.revalidation === "idle" ? {
      error: a.error,
      location: a.location,
      revalidation: a.revalidation
    } : {
      error: a.error !== void 0 ? a.error : r.error,
      location: r.location,
      revalidation: a.revalidation || r.revalidation
    };
  }
  componentDidCatch(a, r) {
    this.props.onError ? this.props.onError(a, r) : console.error(
      "React Router caught the following error during render",
      a
    );
  }
  render() {
    let a = this.state.error;
    if (this.context && typeof a == "object" && a && "digest" in a && typeof a.digest == "string") {
      const o = z2(a.digest);
      o && (a = o);
    }
    let r = a !== void 0 ? /* @__PURE__ */ S.createElement(En.Provider, { value: this.props.routeContext }, /* @__PURE__ */ S.createElement(
      ad.Provider,
      {
        value: a,
        children: this.props.component
      }
    )) : this.props.children;
    return this.context ? /* @__PURE__ */ S.createElement(j2, { error: a }, r) : r;
  }
};
vy.contextType = dy;
var yf = /* @__PURE__ */ new WeakMap();
function j2({
  children: a,
  error: r
}) {
  let { basename: o } = S.useContext(Ma);
  if (typeof r == "object" && r && "digest" in r && typeof r.digest == "string") {
    let l = M2(r.digest);
    if (l) {
      let u = yf.get(r);
      if (u) throw u;
      let f = cy(l.location, o), d = f.absoluteURL || f.to;
      if (w2(d))
        throw new Error("Invalid redirect location");
      if (uy && !yf.get(r))
        if (f.isExternal || l.reloadDocument)
          window.location.href = d;
        else {
          const p = Promise.resolve().then(
            () => window.__reactRouterDataRouter.navigate(f.to, {
              replace: l.replace
            })
          );
          throw yf.set(r, p), p;
        }
      return /* @__PURE__ */ S.createElement("meta", { httpEquiv: "refresh", content: `0;url=${d}` });
    }
  }
  return a;
}
function L2({ routeContext: a, match: r, children: o }) {
  let l = S.useContext(Mi);
  return l && l.static && l.staticContext && (r.route.errorElement || r.route.ErrorBoundary) && (l.staticContext._deepestRenderedBoundaryId = r.route.id), /* @__PURE__ */ S.createElement(En.Provider, { value: a }, o);
}
function q2(a, r = [], o) {
  let l = o == null ? void 0 : o.state;
  if (a == null) {
    if (!l)
      return null;
    if (l.errors)
      a = l.matches;
    else if (r.length === 0 && !l.initialized && l.matches.length > 0)
      a = l.matches;
    else
      return null;
  }
  let u = a, f = l == null ? void 0 : l.errors;
  if (f != null) {
    let b = u.findIndex(
      (y) => y.route.id && (f == null ? void 0 : f[y.route.id]) !== void 0
    );
    mt(
      b >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        f
      ).join(",")}`
    ), u = u.slice(
      0,
      Math.min(u.length, b + 1)
    );
  }
  let d = !1, p = -1;
  if (o && l) {
    d = l.renderFallback;
    for (let b = 0; b < u.length; b++) {
      let y = u[b];
      if ((y.route.HydrateFallback || y.route.hydrateFallbackElement) && (p = b), y.route.id) {
        let { loaderData: w, errors: R } = l, E = y.route.loader && !w.hasOwnProperty(y.route.id) && (!R || R[y.route.id] === void 0);
        if (y.route.lazy || E) {
          o.isStatic && (d = !0), p >= 0 ? u = u.slice(0, p + 1) : u = [u[0]];
          break;
        }
      }
    }
  }
  let h = o == null ? void 0 : o.onError, g = l && h ? (b, y) => {
    var w, R;
    h(b, {
      location: l.location,
      params: ((R = (w = l.matches) == null ? void 0 : w[0]) == null ? void 0 : R.params) ?? {},
      pattern: S2(l.matches),
      errorInfo: y
    });
  } : void 0;
  return u.reduceRight(
    (b, y, w) => {
      let R, E = !1, C = null, M = null;
      l && (R = f && y.route.id ? f[y.route.id] : void 0, C = y.route.errorElement || _2, d && (p < 0 && w === 0 ? (Sy(
        "route-fallback",
        !1,
        "No `HydrateFallback` element provided to render during initial hydration"
      ), E = !0, M = null) : p === w && (E = !0, M = y.route.hydrateFallbackElement || null)));
      let B = r.concat(u.slice(0, w + 1)), $ = () => {
        let D;
        return R ? D = C : E ? D = M : y.route.Component ? D = /* @__PURE__ */ S.createElement(y.route.Component, null) : y.route.element ? D = y.route.element : D = b, /* @__PURE__ */ S.createElement(
          L2,
          {
            match: y,
            routeContext: {
              outlet: b,
              matches: B,
              isDataRoute: l != null
            },
            children: D
          }
        );
      };
      return l && (y.route.ErrorBoundary || y.route.errorElement || w === 0) ? /* @__PURE__ */ S.createElement(
        vy,
        {
          location: l.location,
          revalidation: l.revalidation,
          component: C,
          error: R,
          children: $(),
          routeContext: { outlet: null, matches: B, isDataRoute: !0 },
          onError: g
        }
      ) : $();
    },
    null
  );
}
function nd(a) {
  return `${a} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function U2(a) {
  let r = S.useContext(Mi);
  return mt(r, nd(a)), r;
}
function H2(a) {
  let r = S.useContext(_s);
  return mt(r, nd(a)), r;
}
function $2(a) {
  let r = S.useContext(En);
  return mt(r, nd(a)), r;
}
function rd(a) {
  let r = $2(a), o = r.matches[r.matches.length - 1];
  return mt(
    o.route.id,
    `${a} can only be used on routes that contain a unique "id"`
  ), o.route.id;
}
function G2() {
  return rd(
    "useRouteId"
    /* UseRouteId */
  );
}
function Y2() {
  var l;
  let a = S.useContext(ad), r = H2(
    "useRouteError"
    /* UseRouteError */
  ), o = rd(
    "useRouteError"
    /* UseRouteError */
  );
  return a !== void 0 ? a : (l = r.errors) == null ? void 0 : l[o];
}
function P2() {
  let { router: a } = U2(
    "useNavigate"
    /* UseNavigateStable */
  ), r = rd(
    "useNavigate"
    /* UseNavigateStable */
  ), o = S.useRef(!1);
  return gy(() => {
    o.current = !0;
  }), S.useCallback(
    async (u, f = {}) => {
      Wa(o.current, hy), o.current && (typeof u == "number" ? await a.navigate(u) : await a.navigate(u, { fromRouteId: r, ...f }));
    },
    [a, r]
  );
}
var Vg = {};
function Sy(a, r, o) {
  !r && !Vg[a] && (Vg[a] = !0, Wa(!1, o));
}
S.memo(V2);
function V2({
  routes: a,
  manifest: r,
  future: o,
  state: l,
  isStatic: u,
  onError: f
}) {
  return by(a, void 0, {
    manifest: r,
    state: l,
    isStatic: u,
    onError: f
  });
}
function xy(a) {
  mt(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
  );
}
function K2({
  basename: a = "/",
  children: r = null,
  location: o,
  navigationType: l = "POP",
  navigator: u,
  static: f = !1,
  useTransitions: d
}) {
  mt(
    !Go(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let p = a.replace(/^\/*/, "/"), h = S.useMemo(
    () => ({
      basename: p,
      navigator: u,
      static: f,
      useTransitions: d,
      future: {}
    }),
    [p, u, f, d]
  );
  typeof o == "string" && (o = ki(o));
  let {
    pathname: g = "/",
    search: b = "",
    hash: y = "",
    state: w = null,
    key: R = "default",
    mask: E
  } = o, C = S.useMemo(() => {
    let M = Cn(g, p);
    return M == null ? null : {
      location: {
        pathname: M,
        search: b,
        hash: y,
        state: w,
        key: R,
        mask: E
      },
      navigationType: l
    };
  }, [p, g, b, y, w, R, l, E]);
  return Wa(
    C != null,
    `<Router basename="${p}"> is not able to match the URL "${g}${b}${y}" because it does not start with the basename, so the <Router> won't render anything.`
  ), C == null ? null : /* @__PURE__ */ S.createElement(Ma.Provider, { value: h }, /* @__PURE__ */ S.createElement($o.Provider, { children: r, value: C }));
}
function F2({
  children: a,
  location: r
}) {
  return D2(qf(a), r);
}
function qf(a, r = []) {
  let o = [];
  return S.Children.forEach(a, (l, u) => {
    if (!S.isValidElement(l))
      return;
    let f = [...r, u];
    if (l.type === S.Fragment) {
      o.push.apply(
        o,
        qf(l.props.children, f)
      );
      return;
    }
    mt(
      l.type === xy,
      `[${typeof l.type == "string" ? l.type : l.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
    ), mt(
      !l.props.index || !l.props.children,
      "An index route cannot have child routes."
    );
    let d = {
      id: l.props.id || f.join("-"),
      caseSensitive: l.props.caseSensitive,
      element: l.props.element,
      Component: l.props.Component,
      index: l.props.index,
      path: l.props.path,
      middleware: l.props.middleware,
      loader: l.props.loader,
      action: l.props.action,
      hydrateFallbackElement: l.props.hydrateFallbackElement,
      HydrateFallback: l.props.HydrateFallback,
      errorElement: l.props.errorElement,
      ErrorBoundary: l.props.ErrorBoundary,
      hasErrorBoundary: l.props.hasErrorBoundary === !0 || l.props.ErrorBoundary != null || l.props.errorElement != null,
      shouldRevalidate: l.props.shouldRevalidate,
      handle: l.props.handle,
      lazy: l.props.lazy
    };
    l.props.children && (d.children = qf(
      l.props.children,
      f
    )), o.push(d);
  }), o;
}
var vs = "get", Ss = "application/x-www-form-urlencoded";
function js(a) {
  return typeof HTMLElement < "u" && a instanceof HTMLElement;
}
function I2(a) {
  return js(a) && a.tagName.toLowerCase() === "button";
}
function X2(a) {
  return js(a) && a.tagName.toLowerCase() === "form";
}
function Q2(a) {
  return js(a) && a.tagName.toLowerCase() === "input";
}
function Z2(a) {
  return !!(a.metaKey || a.altKey || a.ctrlKey || a.shiftKey);
}
function W2(a, r) {
  return a.button === 0 && // Ignore everything but left clicks
  (!r || r === "_self") && // Let browser handle "target=_blank" etc.
  !Z2(a);
}
var cs = null;
function J2() {
  if (cs === null)
    try {
      new FormData(
        document.createElement("form"),
        // @ts-expect-error if FormData supports the submitter parameter, this will throw
        0
      ), cs = !1;
    } catch {
      cs = !0;
    }
  return cs;
}
var e5 = /* @__PURE__ */ new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain"
]);
function bf(a) {
  return a != null && !e5.has(a) ? (Wa(
    !1,
    `"${a}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Ss}"`
  ), null) : a;
}
function t5(a, r) {
  let o, l, u, f, d;
  if (X2(a)) {
    let p = a.getAttribute("action");
    l = p ? Cn(p, r) : null, o = a.getAttribute("method") || vs, u = bf(a.getAttribute("enctype")) || Ss, f = new FormData(a);
  } else if (I2(a) || Q2(a) && (a.type === "submit" || a.type === "image")) {
    let p = a.form;
    if (p == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let h = a.getAttribute("formaction") || p.getAttribute("action");
    if (l = h ? Cn(h, r) : null, o = a.getAttribute("formmethod") || p.getAttribute("method") || vs, u = bf(a.getAttribute("formenctype")) || bf(p.getAttribute("enctype")) || Ss, f = new FormData(p, a), !J2()) {
      let { name: g, type: b, value: y } = a;
      if (b === "image") {
        let w = g ? `${g}.` : "";
        f.append(`${w}x`, "0"), f.append(`${w}y`, "0");
      } else g && f.append(g, y);
    }
  } else {
    if (js(a))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    o = vs, l = null, u = Ss, d = a;
  }
  return f && u === "text/plain" && (d = f, f = void 0), { action: l, method: o.toLowerCase(), encType: u, formData: f, body: d };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function id(a, r) {
  if (a === !1 || a === null || typeof a > "u")
    throw new Error(r);
}
function Cy(a, r, o, l) {
  let u = typeof a == "string" ? new URL(
    a,
    // This can be called during the SSR flow via PrefetchPageLinksImpl so
    // don't assume window is available
    typeof window > "u" ? "server://singlefetch/" : window.location.origin
  ) : a;
  return o ? u.pathname.endsWith("/") ? u.pathname = `${u.pathname}_.${l}` : u.pathname = `${u.pathname}.${l}` : u.pathname === "/" ? u.pathname = `_root.${l}` : r && Cn(u.pathname, r) === "/" ? u.pathname = `${As(r)}/_root.${l}` : u.pathname = `${As(u.pathname)}.${l}`, u;
}
async function a5(a, r) {
  if (a.id in r)
    return r[a.id];
  try {
    let o = await import(
      /* @vite-ignore */
      /* webpackIgnore: true */
      a.module
    );
    return r[a.id] = o, o;
  } catch (o) {
    return console.error(
      `Error loading route module \`${a.module}\`, reloading page...`
    ), console.error(o), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {
    });
  }
}
function n5(a) {
  return a == null ? !1 : a.href == null ? a.rel === "preload" && typeof a.imageSrcSet == "string" && typeof a.imageSizes == "string" : typeof a.rel == "string" && typeof a.href == "string";
}
async function r5(a, r, o) {
  let l = await Promise.all(
    a.map(async (u) => {
      let f = r.routes[u.route.id];
      if (f) {
        let d = await a5(f, o);
        return d.links ? d.links() : [];
      }
      return [];
    })
  );
  return s5(
    l.flat(1).filter(n5).filter((u) => u.rel === "stylesheet" || u.rel === "preload").map(
      (u) => u.rel === "stylesheet" ? { ...u, rel: "prefetch", as: "style" } : { ...u, rel: "prefetch" }
    )
  );
}
function Kg(a, r, o, l, u, f) {
  let d = (h, g) => o[g] ? h.route.id !== o[g].route.id : !0, p = (h, g) => {
    var b;
    return (
      // param change, /users/123 -> /users/456
      o[g].pathname !== h.pathname || // splat param changed, which is not present in match.path
      // e.g. /files/images/avatar.jpg -> files/finances.xls
      ((b = o[g].route.path) == null ? void 0 : b.endsWith("*")) && o[g].params["*"] !== h.params["*"]
    );
  };
  return f === "assets" ? r.filter(
    (h, g) => d(h, g) || p(h, g)
  ) : f === "data" ? r.filter((h, g) => {
    var y;
    let b = l.routes[h.route.id];
    if (!b || !b.hasLoader)
      return !1;
    if (d(h, g) || p(h, g))
      return !0;
    if (h.route.shouldRevalidate) {
      let w = h.route.shouldRevalidate({
        currentUrl: new URL(
          u.pathname + u.search + u.hash,
          window.origin
        ),
        currentParams: ((y = o[0]) == null ? void 0 : y.params) || {},
        nextUrl: new URL(a, window.origin),
        nextParams: h.params,
        defaultShouldRevalidate: !0
      });
      if (typeof w == "boolean")
        return w;
    }
    return !0;
  }) : [];
}
function i5(a, r, { includeHydrateFallback: o } = {}) {
  return o5(
    a.map((l) => {
      let u = r.routes[l.route.id];
      if (!u) return [];
      let f = [u.module];
      return u.clientActionModule && (f = f.concat(u.clientActionModule)), u.clientLoaderModule && (f = f.concat(u.clientLoaderModule)), o && u.hydrateFallbackModule && (f = f.concat(u.hydrateFallbackModule)), u.imports && (f = f.concat(u.imports)), f;
    }).flat(1)
  );
}
function o5(a) {
  return [...new Set(a)];
}
function l5(a) {
  let r = {}, o = Object.keys(a).sort();
  for (let l of o)
    r[l] = a[l];
  return r;
}
function s5(a, r) {
  let o = /* @__PURE__ */ new Set();
  return new Set(r), a.reduce((l, u) => {
    let f = JSON.stringify(l5(u));
    return o.has(f) || (o.add(f), l.push({ key: f, link: u })), l;
  }, []);
}
function od() {
  let a = S.useContext(Mi);
  return id(
    a,
    "You must render this element inside a <DataRouterContext.Provider> element"
  ), a;
}
function u5() {
  let a = S.useContext(_s);
  return id(
    a,
    "You must render this element inside a <DataRouterStateContext.Provider> element"
  ), a;
}
var ld = S.createContext(void 0);
ld.displayName = "FrameworkContext";
function Ls() {
  let a = S.useContext(ld);
  return id(
    a,
    "You must render this element inside a <HydratedRouter> element"
  ), a;
}
function c5(a, r) {
  let o = S.useContext(ld), [l, u] = S.useState(!1), [f, d] = S.useState(!1), { onFocus: p, onBlur: h, onMouseEnter: g, onMouseLeave: b, onTouchStart: y } = r, w = S.useRef(null);
  S.useEffect(() => {
    if (a === "render" && d(!0), a === "viewport") {
      let C = (B) => {
        B.forEach(($) => {
          d($.isIntersecting);
        });
      }, M = new IntersectionObserver(C, { threshold: 0.5 });
      return w.current && M.observe(w.current), () => {
        M.disconnect();
      };
    }
  }, [a]), S.useEffect(() => {
    if (l) {
      let C = setTimeout(() => {
        d(!0);
      }, 100);
      return () => {
        clearTimeout(C);
      };
    }
  }, [l]);
  let R = () => {
    u(!0);
  }, E = () => {
    u(!1), d(!1);
  };
  return o ? a !== "intent" ? [f, w, {}] : [
    f,
    w,
    {
      onFocus: To(p, R),
      onBlur: To(h, E),
      onMouseEnter: To(g, R),
      onMouseLeave: To(b, E),
      onTouchStart: To(y, R)
    }
  ] : [!1, w, {}];
}
function To(a, r) {
  return (o) => {
    a && a(o), o.defaultPrevented || r(o);
  };
}
function f5({ page: a, ...r }) {
  let o = E2(), { nonce: l } = Ls(), { router: u } = od(), f = S.useMemo(
    () => ay(u.routes, a, u.basename),
    [u.routes, a, u.basename]
  );
  return f ? (r.nonce == null && l && (r = { ...r, nonce: l }), o ? /* @__PURE__ */ S.createElement(p5, { page: a, matches: f, ...r }) : /* @__PURE__ */ S.createElement(m5, { page: a, matches: f, ...r })) : null;
}
function d5(a) {
  let { manifest: r, routeModules: o } = Ls(), [l, u] = S.useState([]);
  return S.useEffect(() => {
    let f = !1;
    return r5(a, r, o).then(
      (d) => {
        f || u(d);
      }
    ), () => {
      f = !0;
    };
  }, [a, r, o]), l;
}
function p5({
  page: a,
  matches: r,
  ...o
}) {
  let l = Ja(), { future: u } = Ls(), { basename: f } = od(), d = S.useMemo(() => {
    if (a === l.pathname + l.search + l.hash)
      return [];
    let p = Cy(
      a,
      f,
      u.v8_trailingSlashAwareDataRequests,
      "rsc"
    ), h = !1, g = [];
    for (let b of r)
      typeof b.route.shouldRevalidate == "function" ? h = !0 : g.push(b.route.id);
    return h && g.length > 0 && p.searchParams.set("_routes", g.join(",")), [p.pathname + p.search];
  }, [
    f,
    u.v8_trailingSlashAwareDataRequests,
    a,
    l,
    r
  ]);
  return /* @__PURE__ */ S.createElement(S.Fragment, null, d.map((p) => /* @__PURE__ */ S.createElement("link", { key: p, rel: "prefetch", as: "fetch", href: p, ...o })));
}
function m5({
  page: a,
  matches: r,
  ...o
}) {
  let l = Ja(), { future: u, manifest: f, routeModules: d } = Ls(), { basename: p } = od(), { loaderData: h, matches: g } = u5(), b = S.useMemo(
    () => Kg(
      a,
      r,
      g,
      f,
      l,
      "data"
    ),
    [a, r, g, f, l]
  ), y = S.useMemo(
    () => Kg(
      a,
      r,
      g,
      f,
      l,
      "assets"
    ),
    [a, r, g, f, l]
  ), w = S.useMemo(() => {
    if (a === l.pathname + l.search + l.hash)
      return [];
    let C = /* @__PURE__ */ new Set(), M = !1;
    if (r.forEach(($) => {
      var j;
      let D = f.routes[$.route.id];
      !D || !D.hasLoader || (!b.some((z) => z.route.id === $.route.id) && $.route.id in h && ((j = d[$.route.id]) != null && j.shouldRevalidate) || D.hasClientLoader ? M = !0 : C.add($.route.id));
    }), C.size === 0)
      return [];
    let B = Cy(
      a,
      p,
      u.v8_trailingSlashAwareDataRequests,
      "data"
    );
    return M && C.size > 0 && B.searchParams.set(
      "_routes",
      r.filter(($) => C.has($.route.id)).map(($) => $.route.id).join(",")
    ), [B.pathname + B.search];
  }, [
    p,
    u.v8_trailingSlashAwareDataRequests,
    h,
    l,
    f,
    b,
    r,
    a,
    d
  ]), R = S.useMemo(
    () => i5(y, f),
    [y, f]
  ), E = d5(y);
  return /* @__PURE__ */ S.createElement(S.Fragment, null, w.map((C) => /* @__PURE__ */ S.createElement("link", { key: C, rel: "prefetch", as: "fetch", href: C, ...o })), R.map((C) => /* @__PURE__ */ S.createElement("link", { key: C, rel: "modulepreload", href: C, ...o })), E.map(({ key: C, link: M }) => (
    // these don't spread `linkProps` because they are full link descriptors
    // already with their own props
    /* @__PURE__ */ S.createElement(
      "link",
      {
        key: C,
        nonce: o.nonce,
        ...M,
        crossOrigin: M.crossOrigin ?? o.crossOrigin
      }
    )
  )));
}
function h5(...a) {
  return (r) => {
    a.forEach((o) => {
      typeof o == "function" ? o(r) : o != null && (o.current = r);
    });
  };
}
var g5 = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
  g5 && (window.__reactRouterVersion = // @ts-expect-error
  "7.18.2");
} catch {
}
function y5({
  basename: a,
  children: r,
  useTransitions: o,
  window: l
}) {
  let u = S.useRef();
  u.current == null && (u.current = Qv({ window: l, v5Compat: !0 }));
  let f = u.current, [d, p] = S.useState({
    action: f.action,
    location: f.location
  }), h = S.useCallback(
    (g) => {
      o === !1 ? p(g) : S.startTransition(() => p(g));
    },
    [o]
  );
  return S.useLayoutEffect(() => f.listen(h), [f, h]), /* @__PURE__ */ S.createElement(
    K2,
    {
      basename: a,
      children: r,
      location: d.location,
      navigationType: d.action,
      navigator: f,
      useTransitions: o
    }
  );
}
var wy = S.forwardRef(
  function({
    onClick: r,
    discover: o = "render",
    prefetch: l = "none",
    relative: u,
    reloadDocument: f,
    replace: d,
    mask: p,
    state: h,
    target: g,
    to: b,
    preventScrollReset: y,
    viewTransition: w,
    defaultShouldRevalidate: R,
    ...E
  }, C) {
    let { basename: M, navigator: B, useTransitions: $ } = S.useContext(Ma), D = typeof b == "string" && ed.test(b), j = cy(b, M);
    b = j.to;
    let z = O2(b, { relative: u }), G = Ja(), H = null;
    if (p) {
      let re = td(
        p,
        [],
        G.mask ? G.mask.pathname : "/",
        !0
      );
      M !== "/" && (re.pathname = re.pathname === "/" ? M : ja([M, re.pathname])), H = B.createHref(re);
    }
    let [J, te, x] = c5(
      l,
      E
    ), K = x5(b, {
      replace: d,
      mask: p,
      state: h,
      target: g,
      preventScrollReset: y,
      relative: u,
      viewTransition: w,
      defaultShouldRevalidate: R,
      useTransitions: $
    });
    function ne(re) {
      r && r(re), re.defaultPrevented || K(re);
    }
    let ee = !(j.isExternal || f), ue = (
      // eslint-disable-next-line jsx-a11y/anchor-has-content
      /* @__PURE__ */ S.createElement(
        "a",
        {
          ...E,
          ...x,
          href: (ee ? H : void 0) || j.absoluteURL || z,
          onClick: ee ? ne : r,
          ref: h5(C, te),
          target: g,
          "data-discover": !D && o === "render" ? "true" : void 0
        }
      )
    );
    return J && !D ? /* @__PURE__ */ S.createElement(S.Fragment, null, ue, /* @__PURE__ */ S.createElement(f5, { page: z })) : ue;
  }
);
wy.displayName = "Link";
var b5 = S.forwardRef(
  function({
    "aria-current": r = "page",
    caseSensitive: o = !1,
    className: l = "",
    end: u = !1,
    style: f,
    to: d,
    viewTransition: p,
    children: h,
    ...g
  }, b) {
    let y = Yo(d, { relative: g.relative }), w = Ja(), R = S.useContext(_s), { navigator: E, basename: C } = S.useContext(Ma), M = R != null && // Conditional usage is OK here because the usage of a data router is static
    // eslint-disable-next-line react-hooks/rules-of-hooks
    R5(y) && p === !0, B = E.encodeLocation ? E.encodeLocation(y).pathname : y.pathname, $ = w.pathname, D = R && R.navigation && R.navigation.location ? R.navigation.location.pathname : null;
    o || ($ = $.toLowerCase(), D = D ? D.toLowerCase() : null, B = B.toLowerCase()), D && C && (D = Cn(D, C) || D);
    const j = B !== "/" && B.endsWith("/") ? B.length - 1 : B.length;
    let z = $ === B || !u && $.startsWith(B) && $.charAt(j) === "/", G = D != null && (D === B || !u && D.startsWith(B) && D.charAt(B.length) === "/"), H = {
      isActive: z,
      isPending: G,
      isTransitioning: M
    }, J = z ? r : void 0, te;
    typeof l == "function" ? te = l(H) : te = [
      l,
      z ? "active" : null,
      G ? "pending" : null,
      M ? "transitioning" : null
    ].filter(Boolean).join(" ");
    let x = typeof f == "function" ? f(H) : f;
    return /* @__PURE__ */ S.createElement(
      wy,
      {
        ...g,
        "aria-current": J,
        className: te,
        ref: b,
        style: x,
        to: d,
        viewTransition: p
      },
      typeof h == "function" ? h(H) : h
    );
  }
);
b5.displayName = "NavLink";
var v5 = S.forwardRef(
  ({
    discover: a = "render",
    fetcherKey: r,
    navigate: o,
    reloadDocument: l,
    replace: u,
    state: f,
    method: d = vs,
    action: p,
    onSubmit: h,
    relative: g,
    preventScrollReset: b,
    viewTransition: y,
    defaultShouldRevalidate: w,
    ...R
  }, E) => {
    let { useTransitions: C } = S.useContext(Ma), M = E5(), B = T5(p, { relative: g }), $ = d.toLowerCase() === "get" ? "get" : "post", D = typeof p == "string" && ed.test(p), j = (z) => {
      if (h && h(z), z.defaultPrevented) return;
      z.preventDefault();
      let G = z.nativeEvent.submitter, H = (G == null ? void 0 : G.getAttribute("formmethod")) || d, J = () => M(G || z.currentTarget, {
        fetcherKey: r,
        method: H,
        navigate: o,
        replace: u,
        state: f,
        relative: g,
        preventScrollReset: b,
        viewTransition: y,
        defaultShouldRevalidate: w
      });
      C && o !== !1 ? S.startTransition(() => J()) : J();
    };
    return /* @__PURE__ */ S.createElement(
      "form",
      {
        ref: E,
        method: $,
        action: B,
        onSubmit: l ? h : j,
        ...R,
        "data-discover": !D && a === "render" ? "true" : void 0
      }
    );
  }
);
v5.displayName = "Form";
function S5(a) {
  return `${a} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Ey(a) {
  let r = S.useContext(Mi);
  return mt(r, S5(a)), r;
}
function x5(a, {
  target: r,
  replace: o,
  mask: l,
  state: u,
  preventScrollReset: f,
  relative: d,
  viewTransition: p,
  defaultShouldRevalidate: h,
  useTransitions: g
} = {}) {
  let b = yy(), y = Ja(), w = Yo(a, { relative: d });
  return S.useCallback(
    (R) => {
      if (W2(R, r)) {
        R.preventDefault();
        let E = o !== void 0 ? o : No(y) === No(w), C = () => b(a, {
          replace: E,
          mask: l,
          state: u,
          preventScrollReset: f,
          relative: d,
          viewTransition: p,
          defaultShouldRevalidate: h
        });
        g ? S.startTransition(() => C()) : C();
      }
    },
    [
      y,
      b,
      w,
      o,
      l,
      u,
      r,
      a,
      f,
      d,
      p,
      h,
      g
    ]
  );
}
var C5 = 0, w5 = () => `__${String(++C5)}__`;
function E5() {
  let { router: a } = Ey(
    "useSubmit"
    /* UseSubmit */
  ), { basename: r } = S.useContext(Ma), o = G2(), l = a.fetch, u = a.navigate;
  return S.useCallback(
    async (f, d = {}) => {
      let { action: p, method: h, encType: g, formData: b, body: y } = t5(
        f,
        r
      );
      if (d.navigate === !1) {
        let w = d.fetcherKey || w5();
        await l(w, o, d.action || p, {
          defaultShouldRevalidate: d.defaultShouldRevalidate,
          preventScrollReset: d.preventScrollReset,
          formData: b,
          body: y,
          formMethod: d.method || h,
          formEncType: d.encType || g,
          flushSync: d.flushSync
        });
      } else
        await u(d.action || p, {
          defaultShouldRevalidate: d.defaultShouldRevalidate,
          preventScrollReset: d.preventScrollReset,
          formData: b,
          body: y,
          formMethod: d.method || h,
          formEncType: d.encType || g,
          replace: d.replace,
          state: d.state,
          fromRouteId: o,
          flushSync: d.flushSync,
          viewTransition: d.viewTransition
        });
    },
    [l, u, r, o]
  );
}
function T5(a, { relative: r } = {}) {
  let { basename: o } = S.useContext(Ma), l = S.useContext(En);
  mt(l, "useFormAction must be used inside a RouteContext");
  let [u] = l.matches.slice(-1), f = { ...Yo(a || ".", { relative: r }) }, d = Ja();
  if (a == null) {
    f.search = d.search;
    let p = new URLSearchParams(f.search), h = p.getAll("index");
    if (h.some((b) => b === "")) {
      p.delete("index"), h.filter((y) => y).forEach((y) => p.append("index", y));
      let b = p.toString();
      f.search = b ? `?${b}` : "";
    }
  }
  return (!a || a === ".") && u.route.index && (f.search = f.search ? f.search.replace(/^\?/, "?index&") : "?index"), o !== "/" && (f.pathname = f.pathname === "/" ? o : ja([o, f.pathname])), No(f);
}
function R5(a, { relative: r } = {}) {
  let o = S.useContext(py);
  mt(
    o != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: l } = Ey(
    "useViewTransitionState"
    /* useViewTransitionState */
  ), u = Yo(a, { relative: r });
  if (!o.isTransitioning)
    return !1;
  let f = Cn(o.currentLocation.pathname, l) || o.currentLocation.pathname, d = Cn(o.nextLocation.pathname, l) || o.nextLocation.pathname;
  return Rs(u.pathname, d) != null || Rs(u.pathname, f) != null;
}
var vf = { exports: {} }, Gt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Fg;
function A5() {
  if (Fg) return Gt;
  Fg = 1;
  var a = Jf();
  function r(h) {
    var g = "https://react.dev/errors/" + h;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        g += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + h + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o() {
  }
  var l = {
    d: {
      f: o,
      r: function() {
        throw Error(r(522));
      },
      D: o,
      C: o,
      L: o,
      m: o,
      X: o,
      S: o,
      M: o
    },
    p: 0,
    findDOMNode: null
  }, u = Symbol.for("react.portal");
  function f(h, g, b) {
    var y = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: u,
      key: y == null ? null : "" + y,
      children: h,
      containerInfo: g,
      implementation: b
    };
  }
  var d = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function p(h, g) {
    if (h === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return Gt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = l, Gt.createPortal = function(h, g) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(r(299));
    return f(h, g, null, b);
  }, Gt.flushSync = function(h) {
    var g = d.T, b = l.p;
    try {
      if (d.T = null, l.p = 2, h) return h();
    } finally {
      d.T = g, l.p = b, l.d.f();
    }
  }, Gt.preconnect = function(h, g) {
    typeof h == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, l.d.C(h, g));
  }, Gt.prefetchDNS = function(h) {
    typeof h == "string" && l.d.D(h);
  }, Gt.preinit = function(h, g) {
    if (typeof h == "string" && g && typeof g.as == "string") {
      var b = g.as, y = p(b, g.crossOrigin), w = typeof g.integrity == "string" ? g.integrity : void 0, R = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      b === "style" ? l.d.S(
        h,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: y,
          integrity: w,
          fetchPriority: R
        }
      ) : b === "script" && l.d.X(h, {
        crossOrigin: y,
        integrity: w,
        fetchPriority: R,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, Gt.preinitModule = function(h, g) {
    if (typeof h == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var b = p(
            g.as,
            g.crossOrigin
          );
          l.d.M(h, {
            crossOrigin: b,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0
          });
        }
      } else g == null && l.d.M(h);
  }, Gt.preload = function(h, g) {
    if (typeof h == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var b = g.as, y = p(b, g.crossOrigin);
      l.d.L(h, b, {
        crossOrigin: y,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, Gt.preloadModule = function(h, g) {
    if (typeof h == "string")
      if (g) {
        var b = p(g.as, g.crossOrigin);
        l.d.m(h, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: b,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0
        });
      } else l.d.m(h);
  }, Gt.requestFormReset = function(h) {
    l.d.r(h);
  }, Gt.unstable_batchedUpdates = function(h, g) {
    return h(g);
  }, Gt.useFormState = function(h, g, b) {
    return d.H.useFormState(h, g, b);
  }, Gt.useFormStatus = function() {
    return d.H.useHostTransitionStatus();
  }, Gt.version = "19.2.8", Gt;
}
var Ig;
function Ty() {
  if (Ig) return vf.exports;
  Ig = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (r) {
        console.error(r);
      }
  }
  return a(), vf.exports = A5(), vf.exports;
}
var Ry = Ty();
const fs = /* @__PURE__ */ Wf(Ry);
function Rr(a, ...r) {
  const o = new URL(`https://mui.com/production-error/?code=${a}`);
  return r.forEach((l) => o.searchParams.append("args[]", l)), `Minified MUI error #${a}; visit ${o} for the full message.`;
}
const Qa = "$$material";
function ks() {
  return ks = Object.assign ? Object.assign.bind() : function(a) {
    for (var r = 1; r < arguments.length; r++) {
      var o = arguments[r];
      for (var l in o) ({}).hasOwnProperty.call(o, l) && (a[l] = o[l]);
    }
    return a;
  }, ks.apply(null, arguments);
}
function k5(a) {
  if (a.sheet)
    return a.sheet;
  for (var r = 0; r < document.styleSheets.length; r++)
    if (document.styleSheets[r].ownerNode === a)
      return document.styleSheets[r];
}
function M5(a) {
  var r = document.createElement("style");
  return r.setAttribute("data-emotion", a.key), a.nonce !== void 0 && r.setAttribute("nonce", a.nonce), r.appendChild(document.createTextNode("")), r.setAttribute("data-s", ""), r;
}
var Ay = /* @__PURE__ */ (function() {
  function a(o) {
    var l = this;
    this._insertTag = function(u) {
      var f;
      l.tags.length === 0 ? l.insertionPoint ? f = l.insertionPoint.nextSibling : l.prepend ? f = l.container.firstChild : f = l.before : f = l.tags[l.tags.length - 1].nextSibling, l.container.insertBefore(u, f), l.tags.push(u);
    }, this.isSpeedy = o.speedy === void 0 ? !0 : o.speedy, this.tags = [], this.ctr = 0, this.nonce = o.nonce, this.key = o.key, this.container = o.container, this.prepend = o.prepend, this.insertionPoint = o.insertionPoint, this.before = null;
  }
  var r = a.prototype;
  return r.hydrate = function(l) {
    l.forEach(this._insertTag);
  }, r.insert = function(l) {
    this.ctr % (this.isSpeedy ? 65e3 : 1) === 0 && this._insertTag(M5(this));
    var u = this.tags[this.tags.length - 1];
    if (this.isSpeedy) {
      var f = k5(u);
      try {
        f.insertRule(l, f.cssRules.length);
      } catch {
      }
    } else
      u.appendChild(document.createTextNode(l));
    this.ctr++;
  }, r.flush = function() {
    this.tags.forEach(function(l) {
      var u;
      return (u = l.parentNode) == null ? void 0 : u.removeChild(l);
    }), this.tags = [], this.ctr = 0;
  }, a;
})(), Yt = "-ms-", Ms = "-moz-", Ye = "-webkit-", ky = "comm", sd = "rule", ud = "decl", z5 = "@import", My = "@keyframes", O5 = "@layer", B5 = Math.abs, qs = String.fromCharCode, D5 = Object.assign;
function N5(a, r) {
  return Ut(a, 0) ^ 45 ? (((r << 2 ^ Ut(a, 0)) << 2 ^ Ut(a, 1)) << 2 ^ Ut(a, 2)) << 2 ^ Ut(a, 3) : 0;
}
function zy(a) {
  return a.trim();
}
function _5(a, r) {
  return (a = r.exec(a)) ? a[0] : a;
}
function Pe(a, r, o) {
  return a.replace(r, o);
}
function Uf(a, r) {
  return a.indexOf(r);
}
function Ut(a, r) {
  return a.charCodeAt(r) | 0;
}
function _o(a, r, o) {
  return a.slice(r, o);
}
function Va(a) {
  return a.length;
}
function cd(a) {
  return a.length;
}
function ds(a, r) {
  return r.push(a), a;
}
function j5(a, r) {
  return a.map(r).join("");
}
var Us = 1, Ti = 1, Oy = 0, ta = 0, At = 0, zi = "";
function Hs(a, r, o, l, u, f, d) {
  return { value: a, root: r, parent: o, type: l, props: u, children: f, line: Us, column: Ti, length: d, return: "" };
}
function Ro(a, r) {
  return D5(Hs("", null, null, "", null, null, 0), a, { length: -a.length }, r);
}
function L5() {
  return At;
}
function q5() {
  return At = ta > 0 ? Ut(zi, --ta) : 0, Ti--, At === 10 && (Ti = 1, Us--), At;
}
function pa() {
  return At = ta < Oy ? Ut(zi, ta++) : 0, Ti++, At === 10 && (Ti = 1, Us++), At;
}
function Za() {
  return Ut(zi, ta);
}
function xs() {
  return ta;
}
function Po(a, r) {
  return _o(zi, a, r);
}
function jo(a) {
  switch (a) {
    // \0 \t \n \r \s whitespace token
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    // ! + , / > @ ~ isolate token
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    // ; { } breakpoint token
    case 59:
    case 123:
    case 125:
      return 4;
    // : accompanied token
    case 58:
      return 3;
    // " ' ( [ opening delimit token
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    // ) ] closing delimit token
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function By(a) {
  return Us = Ti = 1, Oy = Va(zi = a), ta = 0, [];
}
function Dy(a) {
  return zi = "", a;
}
function Cs(a) {
  return zy(Po(ta - 1, Hf(a === 91 ? a + 2 : a === 40 ? a + 1 : a)));
}
function U5(a) {
  for (; (At = Za()) && At < 33; )
    pa();
  return jo(a) > 2 || jo(At) > 3 ? "" : " ";
}
function H5(a, r) {
  for (; --r && pa() && !(At < 48 || At > 102 || At > 57 && At < 65 || At > 70 && At < 97); )
    ;
  return Po(a, xs() + (r < 6 && Za() == 32 && pa() == 32));
}
function Hf(a) {
  for (; pa(); )
    switch (At) {
      // ] ) " '
      case a:
        return ta;
      // " '
      case 34:
      case 39:
        a !== 34 && a !== 39 && Hf(At);
        break;
      // (
      case 40:
        a === 41 && Hf(a);
        break;
      // \
      case 92:
        pa();
        break;
    }
  return ta;
}
function $5(a, r) {
  for (; pa() && a + At !== 57; )
    if (a + At === 84 && Za() === 47)
      break;
  return "/*" + Po(r, ta - 1) + "*" + qs(a === 47 ? a : pa());
}
function G5(a) {
  for (; !jo(Za()); )
    pa();
  return Po(a, ta);
}
function Y5(a) {
  return Dy(ws("", null, null, null, [""], a = By(a), 0, [0], a));
}
function ws(a, r, o, l, u, f, d, p, h) {
  for (var g = 0, b = 0, y = d, w = 0, R = 0, E = 0, C = 1, M = 1, B = 1, $ = 0, D = "", j = u, z = f, G = l, H = D; M; )
    switch (E = $, $ = pa()) {
      // (
      case 40:
        if (E != 108 && Ut(H, y - 1) == 58) {
          Uf(H += Pe(Cs($), "&", "&\f"), "&\f") != -1 && (B = -1);
          break;
        }
      // " ' [
      case 34:
      case 39:
      case 91:
        H += Cs($);
        break;
      // \t \n \r \s
      case 9:
      case 10:
      case 13:
      case 32:
        H += U5(E);
        break;
      // \
      case 92:
        H += H5(xs() - 1, 7);
        continue;
      // /
      case 47:
        switch (Za()) {
          case 42:
          case 47:
            ds(P5($5(pa(), xs()), r, o), h);
            break;
          default:
            H += "/";
        }
        break;
      // {
      case 123 * C:
        p[g++] = Va(H) * B;
      // } ; \0
      case 125 * C:
      case 59:
      case 0:
        switch ($) {
          // \0 }
          case 0:
          case 125:
            M = 0;
          // ;
          case 59 + b:
            B == -1 && (H = Pe(H, /\f/g, "")), R > 0 && Va(H) - y && ds(R > 32 ? Qg(H + ";", l, o, y - 1) : Qg(Pe(H, " ", "") + ";", l, o, y - 2), h);
            break;
          // @ ;
          case 59:
            H += ";";
          // { rule/at-rule
          default:
            if (ds(G = Xg(H, r, o, g, b, u, p, D, j = [], z = [], y), f), $ === 123)
              if (b === 0)
                ws(H, r, G, G, j, f, y, p, z);
              else
                switch (w === 99 && Ut(H, 3) === 110 ? 100 : w) {
                  // d l m s
                  case 100:
                  case 108:
                  case 109:
                  case 115:
                    ws(a, G, G, l && ds(Xg(a, G, G, 0, 0, u, p, D, u, j = [], y), z), u, z, y, p, l ? j : z);
                    break;
                  default:
                    ws(H, G, G, G, [""], z, 0, p, z);
                }
        }
        g = b = R = 0, C = B = 1, D = H = "", y = d;
        break;
      // :
      case 58:
        y = 1 + Va(H), R = E;
      default:
        if (C < 1) {
          if ($ == 123)
            --C;
          else if ($ == 125 && C++ == 0 && q5() == 125)
            continue;
        }
        switch (H += qs($), $ * C) {
          // &
          case 38:
            B = b > 0 ? 1 : (H += "\f", -1);
            break;
          // ,
          case 44:
            p[g++] = (Va(H) - 1) * B, B = 1;
            break;
          // @
          case 64:
            Za() === 45 && (H += Cs(pa())), w = Za(), b = y = Va(D = H += G5(xs())), $++;
            break;
          // -
          case 45:
            E === 45 && Va(H) == 2 && (C = 0);
        }
    }
  return f;
}
function Xg(a, r, o, l, u, f, d, p, h, g, b) {
  for (var y = u - 1, w = u === 0 ? f : [""], R = cd(w), E = 0, C = 0, M = 0; E < l; ++E)
    for (var B = 0, $ = _o(a, y + 1, y = B5(C = d[E])), D = a; B < R; ++B)
      (D = zy(C > 0 ? w[B] + " " + $ : Pe($, /&\f/g, w[B]))) && (h[M++] = D);
  return Hs(a, r, o, u === 0 ? sd : p, h, g, b);
}
function P5(a, r, o) {
  return Hs(a, r, o, ky, qs(L5()), _o(a, 2, -2), 0);
}
function Qg(a, r, o, l) {
  return Hs(a, r, o, ud, _o(a, 0, l), _o(a, l + 1, -1), l);
}
function Ci(a, r) {
  for (var o = "", l = cd(a), u = 0; u < l; u++)
    o += r(a[u], u, a, r) || "";
  return o;
}
function V5(a, r, o, l) {
  switch (a.type) {
    case O5:
      if (a.children.length) break;
    case z5:
    case ud:
      return a.return = a.return || a.value;
    case ky:
      return "";
    case My:
      return a.return = a.value + "{" + Ci(a.children, l) + "}";
    case sd:
      a.value = a.props.join(",");
  }
  return Va(o = Ci(a.children, l)) ? a.return = a.value + "{" + o + "}" : "";
}
function K5(a) {
  var r = cd(a);
  return function(o, l, u, f) {
    for (var d = "", p = 0; p < r; p++)
      d += a[p](o, l, u, f) || "";
    return d;
  };
}
function F5(a) {
  return function(r) {
    r.root || (r = r.return) && a(r);
  };
}
function Ny(a) {
  var r = /* @__PURE__ */ Object.create(null);
  return function(o) {
    return r[o] === void 0 && (r[o] = a(o)), r[o];
  };
}
var I5 = function(r, o, l) {
  for (var u = 0, f = 0; u = f, f = Za(), u === 38 && f === 12 && (o[l] = 1), !jo(f); )
    pa();
  return Po(r, ta);
}, X5 = function(r, o) {
  var l = -1, u = 44;
  do
    switch (jo(u)) {
      case 0:
        u === 38 && Za() === 12 && (o[l] = 1), r[l] += I5(ta - 1, o, l);
        break;
      case 2:
        r[l] += Cs(u);
        break;
      case 4:
        if (u === 44) {
          r[++l] = Za() === 58 ? "&\f" : "", o[l] = r[l].length;
          break;
        }
      // fallthrough
      default:
        r[l] += qs(u);
    }
  while (u = pa());
  return r;
}, Q5 = function(r, o) {
  return Dy(X5(By(r), o));
}, Zg = /* @__PURE__ */ new WeakMap(), Z5 = function(r) {
  if (!(r.type !== "rule" || !r.parent || // positive .length indicates that this rule contains pseudo
  // negative .length indicates that this rule has been already prefixed
  r.length < 1)) {
    for (var o = r.value, l = r.parent, u = r.column === l.column && r.line === l.line; l.type !== "rule"; )
      if (l = l.parent, !l) return;
    if (!(r.props.length === 1 && o.charCodeAt(0) !== 58 && !Zg.get(l)) && !u) {
      Zg.set(r, !0);
      for (var f = [], d = Q5(o, f), p = l.props, h = 0, g = 0; h < d.length; h++)
        for (var b = 0; b < p.length; b++, g++)
          r.props[g] = f[h] ? d[h].replace(/&\f/g, p[b]) : p[b] + " " + d[h];
    }
  }
}, W5 = function(r) {
  if (r.type === "decl") {
    var o = r.value;
    // charcode for l
    o.charCodeAt(0) === 108 && // charcode for b
    o.charCodeAt(2) === 98 && (r.return = "", r.value = "");
  }
};
function _y(a, r) {
  switch (N5(a, r)) {
    // color-adjust
    case 5103:
      return Ye + "print-" + a + a;
    // animation, animation-(delay|direction|duration|fill-mode|iteration-count|name|play-state|timing-function)
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    // text-decoration, filter, clip-path, backface-visibility, column, box-decoration-break
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    // mask, mask-image, mask-(mode|clip|size), mask-(repeat|origin), mask-position, mask-composite,
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
    case 4855:
    // background-clip, columns, column-(count|fill|gap|rule|rule-color|rule-style|rule-width|span|width)
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
      return Ye + a + a;
    // appearance, user-select, transform, hyphens, text-size-adjust
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return Ye + a + Ms + a + Yt + a + a;
    // flex, flex-direction
    case 6828:
    case 4268:
      return Ye + a + Yt + a + a;
    // order
    case 6165:
      return Ye + a + Yt + "flex-" + a + a;
    // align-items
    case 5187:
      return Ye + a + Pe(a, /(\w+).+(:[^]+)/, Ye + "box-$1$2" + Yt + "flex-$1$2") + a;
    // align-self
    case 5443:
      return Ye + a + Yt + "flex-item-" + Pe(a, /flex-|-self/, "") + a;
    // align-content
    case 4675:
      return Ye + a + Yt + "flex-line-pack" + Pe(a, /align-content|flex-|-self/, "") + a;
    // flex-shrink
    case 5548:
      return Ye + a + Yt + Pe(a, "shrink", "negative") + a;
    // flex-basis
    case 5292:
      return Ye + a + Yt + Pe(a, "basis", "preferred-size") + a;
    // flex-grow
    case 6060:
      return Ye + "box-" + Pe(a, "-grow", "") + Ye + a + Yt + Pe(a, "grow", "positive") + a;
    // transition
    case 4554:
      return Ye + Pe(a, /([^-])(transform)/g, "$1" + Ye + "$2") + a;
    // cursor
    case 6187:
      return Pe(Pe(Pe(a, /(zoom-|grab)/, Ye + "$1"), /(image-set)/, Ye + "$1"), a, "") + a;
    // background, background-image
    case 5495:
    case 3959:
      return Pe(a, /(image-set\([^]*)/, Ye + "$1$`$1");
    // justify-content
    case 4968:
      return Pe(Pe(a, /(.+:)(flex-)?(.*)/, Ye + "box-pack:$3" + Yt + "flex-pack:$3"), /s.+-b[^;]+/, "justify") + Ye + a + a;
    // (margin|padding)-inline-(start|end)
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return Pe(a, /(.+)-inline(.+)/, Ye + "$1$2") + a;
    // (min|max)?(width|height|inline-size|block-size)
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      if (Va(a) - 1 - r > 6) switch (Ut(a, r + 1)) {
        // (m)ax-content, (m)in-content
        case 109:
          if (Ut(a, r + 4) !== 45) break;
        // (f)ill-available, (f)it-content
        case 102:
          return Pe(a, /(.+:)(.+)-([^]+)/, "$1" + Ye + "$2-$3$1" + Ms + (Ut(a, r + 3) == 108 ? "$3" : "$2-$3")) + a;
        // (s)tretch
        case 115:
          return ~Uf(a, "stretch") ? _y(Pe(a, "stretch", "fill-available"), r) + a : a;
      }
      break;
    // position: sticky
    case 4949:
      if (Ut(a, r + 1) !== 115) break;
    // display: (flex|inline-flex)
    case 6444:
      switch (Ut(a, Va(a) - 3 - (~Uf(a, "!important") && 10))) {
        // stic(k)y
        case 107:
          return Pe(a, ":", ":" + Ye) + a;
        // (inline-)?fl(e)x
        case 101:
          return Pe(a, /(.+:)([^;!]+)(;|!.+)?/, "$1" + Ye + (Ut(a, 14) === 45 ? "inline-" : "") + "box$3$1" + Ye + "$2$3$1" + Yt + "$2box$3") + a;
      }
      break;
    // writing-mode
    case 5936:
      switch (Ut(a, r + 11)) {
        // vertical-l(r)
        case 114:
          return Ye + a + Yt + Pe(a, /[svh]\w+-[tblr]{2}/, "tb") + a;
        // vertical-r(l)
        case 108:
          return Ye + a + Yt + Pe(a, /[svh]\w+-[tblr]{2}/, "tb-rl") + a;
        // horizontal(-)tb
        case 45:
          return Ye + a + Yt + Pe(a, /[svh]\w+-[tblr]{2}/, "lr") + a;
      }
      return Ye + a + Yt + a + a;
  }
  return a;
}
var J5 = function(r, o, l, u) {
  if (r.length > -1 && !r.return) switch (r.type) {
    case ud:
      r.return = _y(r.value, r.length);
      break;
    case My:
      return Ci([Ro(r, {
        value: Pe(r.value, "@", "@" + Ye)
      })], u);
    case sd:
      if (r.length) return j5(r.props, function(f) {
        switch (_5(f, /(::plac\w+|:read-\w+)/)) {
          // :read-(only|write)
          case ":read-only":
          case ":read-write":
            return Ci([Ro(r, {
              props: [Pe(f, /:(read-\w+)/, ":" + Ms + "$1")]
            })], u);
          // :placeholder
          case "::placeholder":
            return Ci([Ro(r, {
              props: [Pe(f, /:(plac\w+)/, ":" + Ye + "input-$1")]
            }), Ro(r, {
              props: [Pe(f, /:(plac\w+)/, ":" + Ms + "$1")]
            }), Ro(r, {
              props: [Pe(f, /:(plac\w+)/, Yt + "input-$1")]
            })], u);
        }
        return "";
      });
  }
}, eS = [J5], jy = function(r) {
  var o = r.key;
  if (o === "css") {
    var l = document.querySelectorAll("style[data-emotion]:not([data-s])");
    Array.prototype.forEach.call(l, function(C) {
      var M = C.getAttribute("data-emotion");
      M.indexOf(" ") !== -1 && (document.head.appendChild(C), C.setAttribute("data-s", ""));
    });
  }
  var u = r.stylisPlugins || eS, f = {}, d, p = [];
  d = r.container || document.head, Array.prototype.forEach.call(
    // this means we will ignore elements which don't have a space in them which
    // means that the style elements we're looking at are only Emotion 11 server-rendered style elements
    document.querySelectorAll('style[data-emotion^="' + o + ' "]'),
    function(C) {
      for (var M = C.getAttribute("data-emotion").split(" "), B = 1; B < M.length; B++)
        f[M[B]] = !0;
      p.push(C);
    }
  );
  var h, g = [Z5, W5];
  {
    var b, y = [V5, F5(function(C) {
      b.insert(C);
    })], w = K5(g.concat(u, y)), R = function(M) {
      return Ci(Y5(M), w);
    };
    h = function(M, B, $, D) {
      b = $, R(M ? M + "{" + B.styles + "}" : B.styles), D && (E.inserted[B.name] = !0);
    };
  }
  var E = {
    key: o,
    sheet: new Ay({
      key: o,
      container: d,
      nonce: r.nonce,
      speedy: r.speedy,
      prepend: r.prepend,
      insertionPoint: r.insertionPoint
    }),
    nonce: r.nonce,
    inserted: f,
    registered: {},
    insert: h
  };
  return E.sheet.hydrate(p), E;
}, Sf = { exports: {} }, Ke = {};
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Wg;
function tS() {
  if (Wg) return Ke;
  Wg = 1;
  var a = typeof Symbol == "function" && Symbol.for, r = a ? Symbol.for("react.element") : 60103, o = a ? Symbol.for("react.portal") : 60106, l = a ? Symbol.for("react.fragment") : 60107, u = a ? Symbol.for("react.strict_mode") : 60108, f = a ? Symbol.for("react.profiler") : 60114, d = a ? Symbol.for("react.provider") : 60109, p = a ? Symbol.for("react.context") : 60110, h = a ? Symbol.for("react.async_mode") : 60111, g = a ? Symbol.for("react.concurrent_mode") : 60111, b = a ? Symbol.for("react.forward_ref") : 60112, y = a ? Symbol.for("react.suspense") : 60113, w = a ? Symbol.for("react.suspense_list") : 60120, R = a ? Symbol.for("react.memo") : 60115, E = a ? Symbol.for("react.lazy") : 60116, C = a ? Symbol.for("react.block") : 60121, M = a ? Symbol.for("react.fundamental") : 60117, B = a ? Symbol.for("react.responder") : 60118, $ = a ? Symbol.for("react.scope") : 60119;
  function D(z) {
    if (typeof z == "object" && z !== null) {
      var G = z.$$typeof;
      switch (G) {
        case r:
          switch (z = z.type, z) {
            case h:
            case g:
            case l:
            case f:
            case u:
            case y:
              return z;
            default:
              switch (z = z && z.$$typeof, z) {
                case p:
                case b:
                case E:
                case R:
                case d:
                  return z;
                default:
                  return G;
              }
          }
        case o:
          return G;
      }
    }
  }
  function j(z) {
    return D(z) === g;
  }
  return Ke.AsyncMode = h, Ke.ConcurrentMode = g, Ke.ContextConsumer = p, Ke.ContextProvider = d, Ke.Element = r, Ke.ForwardRef = b, Ke.Fragment = l, Ke.Lazy = E, Ke.Memo = R, Ke.Portal = o, Ke.Profiler = f, Ke.StrictMode = u, Ke.Suspense = y, Ke.isAsyncMode = function(z) {
    return j(z) || D(z) === h;
  }, Ke.isConcurrentMode = j, Ke.isContextConsumer = function(z) {
    return D(z) === p;
  }, Ke.isContextProvider = function(z) {
    return D(z) === d;
  }, Ke.isElement = function(z) {
    return typeof z == "object" && z !== null && z.$$typeof === r;
  }, Ke.isForwardRef = function(z) {
    return D(z) === b;
  }, Ke.isFragment = function(z) {
    return D(z) === l;
  }, Ke.isLazy = function(z) {
    return D(z) === E;
  }, Ke.isMemo = function(z) {
    return D(z) === R;
  }, Ke.isPortal = function(z) {
    return D(z) === o;
  }, Ke.isProfiler = function(z) {
    return D(z) === f;
  }, Ke.isStrictMode = function(z) {
    return D(z) === u;
  }, Ke.isSuspense = function(z) {
    return D(z) === y;
  }, Ke.isValidElementType = function(z) {
    return typeof z == "string" || typeof z == "function" || z === l || z === g || z === f || z === u || z === y || z === w || typeof z == "object" && z !== null && (z.$$typeof === E || z.$$typeof === R || z.$$typeof === d || z.$$typeof === p || z.$$typeof === b || z.$$typeof === M || z.$$typeof === B || z.$$typeof === $ || z.$$typeof === C);
  }, Ke.typeOf = D, Ke;
}
var Jg;
function aS() {
  return Jg || (Jg = 1, Sf.exports = tS()), Sf.exports;
}
var xf, e0;
function nS() {
  if (e0) return xf;
  e0 = 1;
  var a = aS(), r = {
    childContextTypes: !0,
    contextType: !0,
    contextTypes: !0,
    defaultProps: !0,
    displayName: !0,
    getDefaultProps: !0,
    getDerivedStateFromError: !0,
    getDerivedStateFromProps: !0,
    mixins: !0,
    propTypes: !0,
    type: !0
  }, o = {
    name: !0,
    length: !0,
    prototype: !0,
    caller: !0,
    callee: !0,
    arguments: !0,
    arity: !0
  }, l = {
    $$typeof: !0,
    render: !0,
    defaultProps: !0,
    displayName: !0,
    propTypes: !0
  }, u = {
    $$typeof: !0,
    compare: !0,
    defaultProps: !0,
    displayName: !0,
    propTypes: !0,
    type: !0
  }, f = {};
  f[a.ForwardRef] = l, f[a.Memo] = u;
  function d(E) {
    return a.isMemo(E) ? u : f[E.$$typeof] || r;
  }
  var p = Object.defineProperty, h = Object.getOwnPropertyNames, g = Object.getOwnPropertySymbols, b = Object.getOwnPropertyDescriptor, y = Object.getPrototypeOf, w = Object.prototype;
  function R(E, C, M) {
    if (typeof C != "string") {
      if (w) {
        var B = y(C);
        B && B !== w && R(E, B, M);
      }
      var $ = h(C);
      g && ($ = $.concat(g(C)));
      for (var D = d(E), j = d(C), z = 0; z < $.length; ++z) {
        var G = $[z];
        if (!o[G] && !(M && M[G]) && !(j && j[G]) && !(D && D[G])) {
          var H = b(C, G);
          try {
            p(E, G, H);
          } catch {
          }
        }
      }
    }
    return E;
  }
  return xf = R, xf;
}
nS();
var rS = !0;
function Ly(a, r, o) {
  var l = "";
  return o.split(" ").forEach(function(u) {
    a[u] !== void 0 ? r.push(a[u] + ";") : u && (l += u + " ");
  }), l;
}
var fd = function(r, o, l) {
  var u = r.key + "-" + o.name;
  // we only need to add the styles to the registered cache if the
  // class name could be used further down
  // the tree but if it's a string tag, we know it won't
  // so we don't have to add it to registered cache.
  // this improves memory usage since we can avoid storing the whole style string
  (l === !1 || // we need to always store it if we're in compat mode and
  // in node since emotion-server relies on whether a style is in
  // the registered cache to know whether a style is global or not
  // also, note that this check will be dead code eliminated in the browser
  rS === !1) && r.registered[u] === void 0 && (r.registered[u] = o.styles);
}, dd = function(r, o, l) {
  fd(r, o, l);
  var u = r.key + "-" + o.name;
  if (r.inserted[o.name] === void 0) {
    var f = o;
    do
      r.insert(o === f ? "." + u : "", f, r.sheet, !0), f = f.next;
    while (f !== void 0);
  }
};
function iS(a) {
  for (var r = 0, o, l = 0, u = a.length; u >= 4; ++l, u -= 4)
    o = a.charCodeAt(l) & 255 | (a.charCodeAt(++l) & 255) << 8 | (a.charCodeAt(++l) & 255) << 16 | (a.charCodeAt(++l) & 255) << 24, o = /* Math.imul(k, m): */
    (o & 65535) * 1540483477 + ((o >>> 16) * 59797 << 16), o ^= /* k >>> r: */
    o >>> 24, r = /* Math.imul(k, m): */
    (o & 65535) * 1540483477 + ((o >>> 16) * 59797 << 16) ^ /* Math.imul(h, m): */
    (r & 65535) * 1540483477 + ((r >>> 16) * 59797 << 16);
  switch (u) {
    case 3:
      r ^= (a.charCodeAt(l + 2) & 255) << 16;
    case 2:
      r ^= (a.charCodeAt(l + 1) & 255) << 8;
    case 1:
      r ^= a.charCodeAt(l) & 255, r = /* Math.imul(h, m): */
      (r & 65535) * 1540483477 + ((r >>> 16) * 59797 << 16);
  }
  return r ^= r >>> 13, r = /* Math.imul(h, m): */
  (r & 65535) * 1540483477 + ((r >>> 16) * 59797 << 16), ((r ^ r >>> 15) >>> 0).toString(36);
}
var oS = {
  animationIterationCount: 1,
  aspectRatio: 1,
  borderImageOutset: 1,
  borderImageSlice: 1,
  borderImageWidth: 1,
  boxFlex: 1,
  boxFlexGroup: 1,
  boxOrdinalGroup: 1,
  columnCount: 1,
  columns: 1,
  flex: 1,
  flexGrow: 1,
  flexPositive: 1,
  flexShrink: 1,
  flexNegative: 1,
  flexOrder: 1,
  gridRow: 1,
  gridRowEnd: 1,
  gridRowSpan: 1,
  gridRowStart: 1,
  gridColumn: 1,
  gridColumnEnd: 1,
  gridColumnSpan: 1,
  gridColumnStart: 1,
  msGridRow: 1,
  msGridRowSpan: 1,
  msGridColumn: 1,
  msGridColumnSpan: 1,
  fontWeight: 1,
  lineHeight: 1,
  opacity: 1,
  order: 1,
  orphans: 1,
  scale: 1,
  tabSize: 1,
  widows: 1,
  zIndex: 1,
  zoom: 1,
  WebkitLineClamp: 1,
  // SVG-related properties
  fillOpacity: 1,
  floodOpacity: 1,
  stopOpacity: 1,
  strokeDasharray: 1,
  strokeDashoffset: 1,
  strokeMiterlimit: 1,
  strokeOpacity: 1,
  strokeWidth: 1
}, lS = /[A-Z]|^ms/g, sS = /_EMO_([^_]+?)_([^]*?)_EMO_/g, qy = function(r) {
  return r.charCodeAt(1) === 45;
}, t0 = function(r) {
  return r != null && typeof r != "boolean";
}, Cf = /* @__PURE__ */ Ny(function(a) {
  return qy(a) ? a : a.replace(lS, "-$&").toLowerCase();
}), a0 = function(r, o) {
  switch (r) {
    case "animation":
    case "animationName":
      if (typeof o == "string")
        return o.replace(sS, function(l, u, f) {
          return Ka = {
            name: u,
            styles: f,
            next: Ka
          }, u;
        });
  }
  return oS[r] !== 1 && !qy(r) && typeof o == "number" && o !== 0 ? o + "px" : o;
};
function Lo(a, r, o) {
  if (o == null)
    return "";
  var l = o;
  if (l.__emotion_styles !== void 0)
    return l;
  switch (typeof o) {
    case "boolean":
      return "";
    case "object": {
      var u = o;
      if (u.anim === 1)
        return Ka = {
          name: u.name,
          styles: u.styles,
          next: Ka
        }, u.name;
      var f = o;
      if (f.styles !== void 0) {
        var d = f.next;
        if (d !== void 0)
          for (; d !== void 0; )
            Ka = {
              name: d.name,
              styles: d.styles,
              next: Ka
            }, d = d.next;
        var p = f.styles + ";";
        return p;
      }
      return uS(a, r, o);
    }
    case "function": {
      if (a !== void 0) {
        var h = Ka, g = o(a);
        return Ka = h, Lo(a, r, g);
      }
      break;
    }
  }
  var b = o;
  if (r == null)
    return b;
  var y = r[b];
  return y !== void 0 ? y : b;
}
function uS(a, r, o) {
  var l = "";
  if (Array.isArray(o))
    for (var u = 0; u < o.length; u++)
      l += Lo(a, r, o[u]) + ";";
  else
    for (var f in o) {
      var d = o[f];
      if (typeof d != "object") {
        var p = d;
        r != null && r[p] !== void 0 ? l += f + "{" + r[p] + "}" : t0(p) && (l += Cf(f) + ":" + a0(f, p) + ";");
      } else if (Array.isArray(d) && typeof d[0] == "string" && (r == null || r[d[0]] === void 0))
        for (var h = 0; h < d.length; h++)
          t0(d[h]) && (l += Cf(f) + ":" + a0(f, d[h]) + ";");
      else {
        var g = Lo(a, r, d);
        switch (f) {
          case "animation":
          case "animationName": {
            l += Cf(f) + ":" + g + ";";
            break;
          }
          default:
            l += f + "{" + g + "}";
        }
      }
    }
  return l;
}
var n0 = /label:\s*([^\s;{]+)\s*(;|$)/g, Ka;
function Vo(a, r, o) {
  if (a.length === 1 && typeof a[0] == "object" && a[0] !== null && a[0].styles !== void 0)
    return a[0];
  var l = !0, u = "";
  Ka = void 0;
  var f = a[0];
  if (f == null || f.raw === void 0)
    l = !1, u += Lo(o, r, f);
  else {
    var d = f;
    u += d[0];
  }
  for (var p = 1; p < a.length; p++)
    if (u += Lo(o, r, a[p]), l) {
      var h = f;
      u += h[p];
    }
  n0.lastIndex = 0;
  for (var g = "", b; (b = n0.exec(u)) !== null; )
    g += "-" + b[1];
  var y = iS(u) + g;
  return {
    name: y,
    styles: u,
    next: Ka
  };
}
var cS = function(r) {
  return r();
}, Uy = Ts.useInsertionEffect ? Ts.useInsertionEffect : !1, Hy = Uy || cS, r0 = Uy || S.useLayoutEffect, $y = /* @__PURE__ */ S.createContext(
  // we're doing this to avoid preconstruct's dead code elimination in this one case
  // because this module is primarily intended for the browser and node
  // but it's also required in react native and similar environments sometimes
  // and we could have a special build just for that
  // but this is much easier and the native packages
  // might use a different theme context in the future anyway
  typeof HTMLElement < "u" ? /* @__PURE__ */ jy({
    key: "css"
  }) : null
), fS = $y.Provider, pd = function(r) {
  return /* @__PURE__ */ S.forwardRef(function(o, l) {
    var u = S.useContext($y);
    return r(o, u, l);
  });
}, Ko = /* @__PURE__ */ S.createContext({}), md = {}.hasOwnProperty, $f = "__EMOTION_TYPE_PLEASE_DO_NOT_USE__", dS = function(r, o) {
  var l = {};
  for (var u in o)
    md.call(o, u) && (l[u] = o[u]);
  return l[$f] = r, l;
}, pS = function(r) {
  var o = r.cache, l = r.serialized, u = r.isStringTag;
  return fd(o, l, u), Hy(function() {
    return dd(o, l, u);
  }), null;
}, mS = /* @__PURE__ */ pd(function(a, r, o) {
  var l = a.css;
  typeof l == "string" && r.registered[l] !== void 0 && (l = r.registered[l]);
  var u = a[$f], f = [l], d = "";
  typeof a.className == "string" ? d = Ly(r.registered, f, a.className) : a.className != null && (d = a.className + " ");
  var p = Vo(f, void 0, S.useContext(Ko));
  d += r.key + "-" + p.name;
  var h = {};
  for (var g in a)
    md.call(a, g) && g !== "css" && g !== $f && (h[g] = a[g]);
  return h.className = d, o && (h.ref = o), /* @__PURE__ */ S.createElement(S.Fragment, null, /* @__PURE__ */ S.createElement(pS, {
    cache: r,
    serialized: p,
    isStringTag: typeof u == "string"
  }), /* @__PURE__ */ S.createElement(u, h));
}), hS = mS, i0 = function(r, o) {
  var l = arguments;
  if (o == null || !md.call(o, "css"))
    return S.createElement.apply(void 0, l);
  var u = l.length, f = new Array(u);
  f[0] = hS, f[1] = dS(r, o);
  for (var d = 2; d < u; d++)
    f[d] = l[d];
  return S.createElement.apply(null, f);
};
(function(a) {
  var r;
  r || (r = a.JSX || (a.JSX = {}));
})(i0 || (i0 = {}));
var gS = /* @__PURE__ */ pd(function(a, r) {
  var o = a.styles, l = Vo([o], void 0, S.useContext(Ko)), u = S.useRef();
  return r0(function() {
    var f = r.key + "-global", d = new r.sheet.constructor({
      key: f,
      nonce: r.sheet.nonce,
      container: r.sheet.container,
      speedy: r.sheet.isSpeedy
    }), p = !1, h = document.querySelector('style[data-emotion="' + f + " " + l.name + '"]');
    return r.sheet.tags.length && (d.before = r.sheet.tags[0]), h !== null && (p = !0, h.setAttribute("data-emotion", f), d.hydrate([h])), u.current = [d, p], function() {
      d.flush();
    };
  }, [r]), r0(function() {
    var f = u.current, d = f[0], p = f[1];
    if (p) {
      f[1] = !1;
      return;
    }
    if (l.next !== void 0 && dd(r, l.next, !0), d.tags.length) {
      var h = d.tags[d.tags.length - 1].nextElementSibling;
      d.before = h, d.flush();
    }
    r.insert("", l, d, !1);
  }, [r, l.name]), null;
});
function hd() {
  for (var a = arguments.length, r = new Array(a), o = 0; o < a; o++)
    r[o] = arguments[o];
  return Vo(r);
}
function Fo() {
  var a = hd.apply(void 0, arguments), r = "animation-" + a.name;
  return {
    name: r,
    styles: "@keyframes " + r + "{" + a.styles + "}",
    anim: 1,
    toString: function() {
      return "_EMO_" + this.name + "_" + this.styles + "_EMO_";
    }
  };
}
var yS = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, bS = /* @__PURE__ */ Ny(
  function(a) {
    return yS.test(a) || a.charCodeAt(0) === 111 && a.charCodeAt(1) === 110 && a.charCodeAt(2) < 91;
  }
  /* Z+1 */
), vS = bS, SS = function(r) {
  return r !== "theme";
}, o0 = function(r) {
  return typeof r == "string" && // 96 is one less than the char code
  // for "a" so this is checking that
  // it's a lowercase character
  r.charCodeAt(0) > 96 ? vS : SS;
}, l0 = function(r, o, l) {
  var u;
  if (o) {
    var f = o.shouldForwardProp;
    u = r.__emotion_forwardProp && f ? function(d) {
      return r.__emotion_forwardProp(d) && f(d);
    } : f;
  }
  return typeof u != "function" && l && (u = r.__emotion_forwardProp), u;
}, xS = function(r) {
  var o = r.cache, l = r.serialized, u = r.isStringTag;
  return fd(o, l, u), Hy(function() {
    return dd(o, l, u);
  }), null;
}, CS = function a(r, o) {
  var l = r.__emotion_real === r, u = l && r.__emotion_base || r, f, d;
  o !== void 0 && (f = o.label, d = o.target);
  var p = l0(r, o, l), h = p || o0(u), g = !h("as");
  return function() {
    var b = arguments, y = l && r.__emotion_styles !== void 0 ? r.__emotion_styles.slice(0) : [];
    if (f !== void 0 && y.push("label:" + f + ";"), b[0] == null || b[0].raw === void 0)
      y.push.apply(y, b);
    else {
      var w = b[0];
      y.push(w[0]);
      for (var R = b.length, E = 1; E < R; E++)
        y.push(b[E], w[E]);
    }
    var C = pd(function(M, B, $) {
      var D = g && M.as || u, j = "", z = [], G = M;
      if (M.theme == null) {
        G = {};
        for (var H in M)
          G[H] = M[H];
        G.theme = S.useContext(Ko);
      }
      typeof M.className == "string" ? j = Ly(B.registered, z, M.className) : M.className != null && (j = M.className + " ");
      var J = Vo(y.concat(z), B.registered, G);
      j += B.key + "-" + J.name, d !== void 0 && (j += " " + d);
      var te = g && p === void 0 ? o0(D) : h, x = {};
      for (var K in M)
        g && K === "as" || te(K) && (x[K] = M[K]);
      return x.className = j, $ && (x.ref = $), /* @__PURE__ */ S.createElement(S.Fragment, null, /* @__PURE__ */ S.createElement(xS, {
        cache: B,
        serialized: J,
        isStringTag: typeof D == "string"
      }), /* @__PURE__ */ S.createElement(D, x));
    });
    return C.displayName = f !== void 0 ? f : "Styled(" + (typeof u == "string" ? u : u.displayName || u.name || "Component") + ")", C.defaultProps = r.defaultProps, C.__emotion_real = C, C.__emotion_base = u, C.__emotion_styles = y, C.__emotion_forwardProp = p, Object.defineProperty(C, "toString", {
      value: function() {
        return "." + d;
      }
    }), C.withComponent = function(M, B) {
      var $ = a(M, ks({}, o, B, {
        shouldForwardProp: l0(C, B, !0)
      }));
      return $.apply(void 0, y);
    }, C;
  };
}, wS = [
  "a",
  "abbr",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "base",
  "bdi",
  "bdo",
  "big",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "cite",
  "code",
  "col",
  "colgroup",
  "data",
  "datalist",
  "dd",
  "del",
  "details",
  "dfn",
  "dialog",
  "div",
  "dl",
  "dt",
  "em",
  "embed",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "iframe",
  "img",
  "input",
  "ins",
  "kbd",
  "keygen",
  "label",
  "legend",
  "li",
  "link",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meta",
  "meter",
  "nav",
  "noscript",
  "object",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "param",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "script",
  "section",
  "select",
  "small",
  "source",
  "span",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "title",
  "tr",
  "track",
  "u",
  "ul",
  "var",
  "video",
  "wbr",
  // SVG
  "circle",
  "clipPath",
  "defs",
  "ellipse",
  "foreignObject",
  "g",
  "image",
  "line",
  "linearGradient",
  "mask",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialGradient",
  "rect",
  "stop",
  "svg",
  "text",
  "tspan"
], Gf = CS.bind(null);
wS.forEach(function(a) {
  Gf[a] = Gf(a);
});
const wf = /* @__PURE__ */ new Map(), ES = (a, r) => {
  const o = jy(a);
  return o.sheet = new r({
    key: o.key,
    nonce: o.sheet.nonce,
    container: o.sheet.container,
    speedy: o.sheet.isSpeedy,
    prepend: o.sheet.prepend,
    insertionPoint: o.sheet.insertionPoint
  }), o;
};
let Zn;
if (typeof document == "object" && (Zn = document.querySelector('[name="emotion-insertion-point"]'), !Zn)) {
  Zn = document.createElement("meta"), Zn.setAttribute("name", "emotion-insertion-point"), Zn.setAttribute("content", "");
  const a = document.querySelector("head");
  a && a.prepend(Zn);
}
function TS(a, r) {
  if (a || r) {
    class o extends Ay {
      insert(f, d) {
        return this.key && this.key.endsWith("global") && (this.before = Zn), super.insert(f, d);
      }
    }
    const l = ES({
      key: "css",
      insertionPoint: a ? Zn : void 0
    }, o);
    if (r) {
      const u = l.insert;
      l.insert = (...f) => (f[1].styles.match(/^@layer\s+[^{]*$/) || (f[1].styles = `@layer mui {${f[1].styles}}`), u(...f));
    }
    return l;
  }
}
function RS(a) {
  const {
    injectFirst: r,
    enableCssLayer: o,
    children: l
  } = a, u = S.useMemo(() => {
    const f = `${r}-${o}`;
    if (typeof document == "object" && wf.has(f))
      return wf.get(f);
    const d = TS(r, o);
    return wf.set(f, d), d;
  }, [r, o]);
  return u ? /* @__PURE__ */ T.jsx(fS, {
    value: u,
    children: l
  }) : l;
}
function AS(a) {
  return a == null || Object.keys(a).length === 0;
}
function Gy(a) {
  const {
    styles: r,
    defaultTheme: o = {}
  } = a, l = typeof r == "function" ? (u) => r(AS(u) ? o : u) : r;
  return /* @__PURE__ */ T.jsx(gS, {
    styles: l
  });
}
/**
 * @mui/styled-engine v6.5.0
 *
 * @license MIT
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function Yy(a, r) {
  return Gf(a, r);
}
function kS(a, r) {
  Array.isArray(a.__emotion_styles) && (a.__emotion_styles = r(a.__emotion_styles));
}
const s0 = [];
function Wn(a) {
  return s0[0] = a, Vo(s0);
}
var Ef = { exports: {} }, tt = {};
/**
 * @license React
 * react-is.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var u0;
function MS() {
  if (u0) return tt;
  u0 = 1;
  var a = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), l = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), g = Symbol.for("react.suspense_list"), b = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), w = Symbol.for("react.view_transition"), R = Symbol.for("react.client.reference");
  function E(C) {
    if (typeof C == "object" && C !== null) {
      var M = C.$$typeof;
      switch (M) {
        case a:
          switch (C = C.type, C) {
            case o:
            case u:
            case l:
            case h:
            case g:
            case w:
              return C;
            default:
              switch (C = C && C.$$typeof, C) {
                case d:
                case p:
                case y:
                case b:
                  return C;
                case f:
                  return C;
                default:
                  return M;
              }
          }
        case r:
          return M;
      }
    }
  }
  return tt.ContextConsumer = f, tt.ContextProvider = d, tt.Element = a, tt.ForwardRef = p, tt.Fragment = o, tt.Lazy = y, tt.Memo = b, tt.Portal = r, tt.Profiler = u, tt.StrictMode = l, tt.Suspense = h, tt.SuspenseList = g, tt.isContextConsumer = function(C) {
    return E(C) === f;
  }, tt.isContextProvider = function(C) {
    return E(C) === d;
  }, tt.isElement = function(C) {
    return typeof C == "object" && C !== null && C.$$typeof === a;
  }, tt.isForwardRef = function(C) {
    return E(C) === p;
  }, tt.isFragment = function(C) {
    return E(C) === o;
  }, tt.isLazy = function(C) {
    return E(C) === y;
  }, tt.isMemo = function(C) {
    return E(C) === b;
  }, tt.isPortal = function(C) {
    return E(C) === r;
  }, tt.isProfiler = function(C) {
    return E(C) === u;
  }, tt.isStrictMode = function(C) {
    return E(C) === l;
  }, tt.isSuspense = function(C) {
    return E(C) === h;
  }, tt.isSuspenseList = function(C) {
    return E(C) === g;
  }, tt.isValidElementType = function(C) {
    return typeof C == "string" || typeof C == "function" || C === o || C === u || C === l || C === h || C === g || typeof C == "object" && C !== null && (C.$$typeof === y || C.$$typeof === b || C.$$typeof === d || C.$$typeof === f || C.$$typeof === p || C.$$typeof === R || C.getModuleId !== void 0);
  }, tt.typeOf = E, tt;
}
var c0;
function zS() {
  return c0 || (c0 = 1, Ef.exports = /* @__PURE__ */ MS()), Ef.exports;
}
var Py = /* @__PURE__ */ zS();
function Fa(a) {
  if (typeof a != "object" || a === null)
    return !1;
  const r = Object.getPrototypeOf(a);
  return (r === null || r === Object.prototype || Object.getPrototypeOf(r) === null) && !(Symbol.toStringTag in a) && !(Symbol.iterator in a);
}
function Vy(a) {
  if (/* @__PURE__ */ S.isValidElement(a) || Py.isValidElementType(a) || !Fa(a))
    return a;
  const r = {};
  return Object.keys(a).forEach((o) => {
    r[o] = Vy(a[o]);
  }), r;
}
function ma(a, r, o = {
  clone: !0
}) {
  const l = o.clone ? {
    ...a
  } : a;
  return Fa(a) && Fa(r) && Object.keys(r).forEach((u) => {
    /* @__PURE__ */ S.isValidElement(r[u]) || Py.isValidElementType(r[u]) ? l[u] = r[u] : Fa(r[u]) && // Avoid prototype pollution
    Object.prototype.hasOwnProperty.call(a, u) && Fa(a[u]) ? l[u] = ma(a[u], r[u], o) : o.clone ? l[u] = Fa(r[u]) ? Vy(r[u]) : r[u] : l[u] = r[u];
  }), l;
}
const OS = (a) => {
  const r = Object.keys(a).map((o) => ({
    key: o,
    val: a[o]
  })) || [];
  return r.sort((o, l) => o.val - l.val), r.reduce((o, l) => ({
    ...o,
    [l.key]: l.val
  }), {});
};
function Ky(a) {
  const {
    // The breakpoint **start** at this value.
    // For instance with the first breakpoint xs: [xs, sm).
    values: r = {
      xs: 0,
      // phone
      sm: 600,
      // tablet
      md: 900,
      // small laptop
      lg: 1200,
      // desktop
      xl: 1536
      // large screen
    },
    unit: o = "px",
    step: l = 5,
    ...u
  } = a, f = OS(r), d = Object.keys(f);
  function p(w) {
    return `@media (min-width:${typeof r[w] == "number" ? r[w] : w}${o})`;
  }
  function h(w) {
    return `@media (max-width:${(typeof r[w] == "number" ? r[w] : w) - l / 100}${o})`;
  }
  function g(w, R) {
    const E = d.indexOf(R);
    return `@media (min-width:${typeof r[w] == "number" ? r[w] : w}${o}) and (max-width:${(E !== -1 && typeof r[d[E]] == "number" ? r[d[E]] : R) - l / 100}${o})`;
  }
  function b(w) {
    return d.indexOf(w) + 1 < d.length ? g(w, d[d.indexOf(w) + 1]) : p(w);
  }
  function y(w) {
    const R = d.indexOf(w);
    return R === 0 ? p(d[1]) : R === d.length - 1 ? h(d[R]) : g(w, d[d.indexOf(w) + 1]).replace("@media", "@media not all and");
  }
  return {
    keys: d,
    values: f,
    up: p,
    down: h,
    between: g,
    only: b,
    not: y,
    unit: o,
    ...u
  };
}
function f0(a, r) {
  if (!a.containerQueries)
    return r;
  const o = Object.keys(r).filter((l) => l.startsWith("@container")).sort((l, u) => {
    var d, p;
    const f = /min-width:\s*([0-9.]+)/;
    return +(((d = l.match(f)) == null ? void 0 : d[1]) || 0) - +(((p = u.match(f)) == null ? void 0 : p[1]) || 0);
  });
  return o.length ? o.reduce((l, u) => {
    const f = r[u];
    return delete l[u], l[u] = f, l;
  }, {
    ...r
  }) : r;
}
function BS(a, r) {
  return r === "@" || r.startsWith("@") && (a.some((o) => r.startsWith(`@${o}`)) || !!r.match(/^@\d/));
}
function DS(a, r) {
  const o = r.match(/^@([^/]+)?\/?(.+)?$/);
  if (!o)
    return null;
  const [, l, u] = o, f = Number.isNaN(+l) ? l || 0 : +l;
  return a.containerQueries(u).up(f);
}
function NS(a) {
  const r = (f, d) => f.replace("@media", d ? `@container ${d}` : "@container");
  function o(f, d) {
    f.up = (...p) => r(a.breakpoints.up(...p), d), f.down = (...p) => r(a.breakpoints.down(...p), d), f.between = (...p) => r(a.breakpoints.between(...p), d), f.only = (...p) => r(a.breakpoints.only(...p), d), f.not = (...p) => {
      const h = r(a.breakpoints.not(...p), d);
      return h.includes("not all and") ? h.replace("not all and ", "").replace("min-width:", "width<").replace("max-width:", "width>").replace("and", "or") : h;
    };
  }
  const l = {}, u = (f) => (o(l, f), l);
  return o(u), {
    ...a,
    containerQueries: u
  };
}
const _S = {
  borderRadius: 4
};
function Bo(a, r) {
  return r ? ma(a, r, {
    clone: !1
    // No need to clone deep, it's way faster.
  }) : a;
}
const $s = {
  xs: 0,
  // phone
  sm: 600,
  // tablet
  md: 900,
  // small laptop
  lg: 1200,
  // desktop
  xl: 1536
  // large screen
}, d0 = {
  // Sorted ASC by size. That's important.
  // It can't be configured as it's used statically for propTypes.
  keys: ["xs", "sm", "md", "lg", "xl"],
  up: (a) => `@media (min-width:${$s[a]}px)`
}, jS = {
  containerQueries: (a) => ({
    up: (r) => {
      let o = typeof r == "number" ? r : $s[r] || r;
      return typeof o == "number" && (o = `${o}px`), a ? `@container ${a} (min-width:${o})` : `@container (min-width:${o})`;
    }
  })
};
function wn(a, r, o) {
  const l = a.theme || {};
  if (Array.isArray(r)) {
    const f = l.breakpoints || d0;
    return r.reduce((d, p, h) => (d[f.up(f.keys[h])] = o(r[h]), d), {});
  }
  if (typeof r == "object") {
    const f = l.breakpoints || d0;
    return Object.keys(r).reduce((d, p) => {
      if (BS(f.keys, p)) {
        const h = DS(l.containerQueries ? l : jS, p);
        h && (d[h] = o(r[p], p));
      } else if (Object.keys(f.values || $s).includes(p)) {
        const h = f.up(p);
        d[h] = o(r[p], p);
      } else {
        const h = p;
        d[h] = r[h];
      }
      return d;
    }, {});
  }
  return o(r);
}
function LS(a = {}) {
  var o;
  return ((o = a.keys) == null ? void 0 : o.reduce((l, u) => {
    const f = a.up(u);
    return l[f] = {}, l;
  }, {})) || {};
}
function p0(a, r) {
  return a.reduce((o, l) => {
    const u = o[l];
    return (!u || Object.keys(u).length === 0) && delete o[l], o;
  }, r);
}
function Ee(a) {
  if (typeof a != "string")
    throw new Error(Rr(7));
  return a.charAt(0).toUpperCase() + a.slice(1);
}
function Gs(a, r, o = !0) {
  if (!r || typeof r != "string")
    return null;
  if (a && a.vars && o) {
    const l = `vars.${r}`.split(".").reduce((u, f) => u && u[f] ? u[f] : null, a);
    if (l != null)
      return l;
  }
  return r.split(".").reduce((l, u) => l && l[u] != null ? l[u] : null, a);
}
function zs(a, r, o, l = o) {
  let u;
  return typeof a == "function" ? u = a(o) : Array.isArray(a) ? u = a[o] || l : u = Gs(a, o) || l, r && (u = r(u, l, a)), u;
}
function xt(a) {
  const {
    prop: r,
    cssProperty: o = a.prop,
    themeKey: l,
    transform: u
  } = a, f = (d) => {
    if (d[r] == null)
      return null;
    const p = d[r], h = d.theme, g = Gs(h, l) || {};
    return wn(d, p, (y) => {
      let w = zs(g, u, y);
      return y === w && typeof y == "string" && (w = zs(g, u, `${r}${y === "default" ? "" : Ee(y)}`, y)), o === !1 ? w : {
        [o]: w
      };
    });
  };
  return f.propTypes = {}, f.filterProps = [r], f;
}
function qS(a) {
  const r = {};
  return (o) => (r[o] === void 0 && (r[o] = a(o)), r[o]);
}
const US = {
  m: "margin",
  p: "padding"
}, HS = {
  t: "Top",
  r: "Right",
  b: "Bottom",
  l: "Left",
  x: ["Left", "Right"],
  y: ["Top", "Bottom"]
}, m0 = {
  marginX: "mx",
  marginY: "my",
  paddingX: "px",
  paddingY: "py"
}, $S = qS((a) => {
  if (a.length > 2)
    if (m0[a])
      a = m0[a];
    else
      return [a];
  const [r, o] = a.split(""), l = US[r], u = HS[o] || "";
  return Array.isArray(u) ? u.map((f) => l + f) : [l + u];
}), gd = ["m", "mt", "mr", "mb", "ml", "mx", "my", "margin", "marginTop", "marginRight", "marginBottom", "marginLeft", "marginX", "marginY", "marginInline", "marginInlineStart", "marginInlineEnd", "marginBlock", "marginBlockStart", "marginBlockEnd"], yd = ["p", "pt", "pr", "pb", "pl", "px", "py", "padding", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "paddingX", "paddingY", "paddingInline", "paddingInlineStart", "paddingInlineEnd", "paddingBlock", "paddingBlockStart", "paddingBlockEnd"];
[...gd, ...yd];
function Io(a, r, o, l) {
  const u = Gs(a, r, !0) ?? o;
  return typeof u == "number" || typeof u == "string" ? (f) => typeof f == "string" ? f : typeof u == "string" ? `calc(${f} * ${u})` : u * f : Array.isArray(u) ? (f) => {
    if (typeof f == "string")
      return f;
    const d = Math.abs(f), p = u[d];
    return f >= 0 ? p : typeof p == "number" ? -p : `-${p}`;
  } : typeof u == "function" ? u : () => {
  };
}
function bd(a) {
  return Io(a, "spacing", 8);
}
function Xo(a, r) {
  return typeof r == "string" || r == null ? r : a(r);
}
function GS(a, r) {
  return (o) => a.reduce((l, u) => (l[u] = Xo(r, o), l), {});
}
function YS(a, r, o, l) {
  if (!r.includes(o))
    return null;
  const u = $S(o), f = GS(u, l), d = a[o];
  return wn(a, d, f);
}
function Fy(a, r) {
  const o = bd(a.theme);
  return Object.keys(a).map((l) => YS(a, r, l, o)).reduce(Bo, {});
}
function yt(a) {
  return Fy(a, gd);
}
yt.propTypes = {};
yt.filterProps = gd;
function bt(a) {
  return Fy(a, yd);
}
bt.propTypes = {};
bt.filterProps = yd;
function vd(a = 8, r = bd({
  spacing: a
})) {
  if (a.mui)
    return a;
  const o = (...l) => (l.length === 0 ? [1] : l).map((f) => {
    const d = r(f);
    return typeof d == "number" ? `${d}px` : d;
  }).join(" ");
  return o.mui = !0, o;
}
function Ys(...a) {
  const r = a.reduce((l, u) => (u.filterProps.forEach((f) => {
    l[f] = u;
  }), l), {}), o = (l) => Object.keys(l).reduce((u, f) => r[f] ? Bo(u, r[f](l)) : u, {});
  return o.propTypes = {}, o.filterProps = a.reduce((l, u) => l.concat(u.filterProps), []), o;
}
function ka(a) {
  return typeof a != "number" ? a : `${a}px solid`;
}
function za(a, r) {
  return xt({
    prop: a,
    themeKey: "borders",
    transform: r
  });
}
const PS = za("border", ka), VS = za("borderTop", ka), KS = za("borderRight", ka), FS = za("borderBottom", ka), IS = za("borderLeft", ka), XS = za("borderColor"), QS = za("borderTopColor"), ZS = za("borderRightColor"), WS = za("borderBottomColor"), JS = za("borderLeftColor"), e4 = za("outline", ka), t4 = za("outlineColor"), Ps = (a) => {
  if (a.borderRadius !== void 0 && a.borderRadius !== null) {
    const r = Io(a.theme, "shape.borderRadius", 4), o = (l) => ({
      borderRadius: Xo(r, l)
    });
    return wn(a, a.borderRadius, o);
  }
  return null;
};
Ps.propTypes = {};
Ps.filterProps = ["borderRadius"];
Ys(PS, VS, KS, FS, IS, XS, QS, ZS, WS, JS, Ps, e4, t4);
const Vs = (a) => {
  if (a.gap !== void 0 && a.gap !== null) {
    const r = Io(a.theme, "spacing", 8), o = (l) => ({
      gap: Xo(r, l)
    });
    return wn(a, a.gap, o);
  }
  return null;
};
Vs.propTypes = {};
Vs.filterProps = ["gap"];
const Ks = (a) => {
  if (a.columnGap !== void 0 && a.columnGap !== null) {
    const r = Io(a.theme, "spacing", 8), o = (l) => ({
      columnGap: Xo(r, l)
    });
    return wn(a, a.columnGap, o);
  }
  return null;
};
Ks.propTypes = {};
Ks.filterProps = ["columnGap"];
const Fs = (a) => {
  if (a.rowGap !== void 0 && a.rowGap !== null) {
    const r = Io(a.theme, "spacing", 8), o = (l) => ({
      rowGap: Xo(r, l)
    });
    return wn(a, a.rowGap, o);
  }
  return null;
};
Fs.propTypes = {};
Fs.filterProps = ["rowGap"];
const a4 = xt({
  prop: "gridColumn"
}), n4 = xt({
  prop: "gridRow"
}), r4 = xt({
  prop: "gridAutoFlow"
}), i4 = xt({
  prop: "gridAutoColumns"
}), o4 = xt({
  prop: "gridAutoRows"
}), l4 = xt({
  prop: "gridTemplateColumns"
}), s4 = xt({
  prop: "gridTemplateRows"
}), u4 = xt({
  prop: "gridTemplateAreas"
}), c4 = xt({
  prop: "gridArea"
});
Ys(Vs, Ks, Fs, a4, n4, r4, i4, o4, l4, s4, u4, c4);
function wi(a, r) {
  return r === "grey" ? r : a;
}
const f4 = xt({
  prop: "color",
  themeKey: "palette",
  transform: wi
}), d4 = xt({
  prop: "bgcolor",
  cssProperty: "backgroundColor",
  themeKey: "palette",
  transform: wi
}), p4 = xt({
  prop: "backgroundColor",
  themeKey: "palette",
  transform: wi
});
Ys(f4, d4, p4);
function da(a) {
  return a <= 1 && a !== 0 ? `${a * 100}%` : a;
}
const m4 = xt({
  prop: "width",
  transform: da
}), Sd = (a) => {
  if (a.maxWidth !== void 0 && a.maxWidth !== null) {
    const r = (o) => {
      var u, f, d, p, h;
      const l = ((d = (f = (u = a.theme) == null ? void 0 : u.breakpoints) == null ? void 0 : f.values) == null ? void 0 : d[o]) || $s[o];
      return l ? ((h = (p = a.theme) == null ? void 0 : p.breakpoints) == null ? void 0 : h.unit) !== "px" ? {
        maxWidth: `${l}${a.theme.breakpoints.unit}`
      } : {
        maxWidth: l
      } : {
        maxWidth: da(o)
      };
    };
    return wn(a, a.maxWidth, r);
  }
  return null;
};
Sd.filterProps = ["maxWidth"];
const h4 = xt({
  prop: "minWidth",
  transform: da
}), g4 = xt({
  prop: "height",
  transform: da
}), y4 = xt({
  prop: "maxHeight",
  transform: da
}), b4 = xt({
  prop: "minHeight",
  transform: da
});
xt({
  prop: "size",
  cssProperty: "width",
  transform: da
});
xt({
  prop: "size",
  cssProperty: "height",
  transform: da
});
const v4 = xt({
  prop: "boxSizing"
});
Ys(m4, Sd, h4, g4, y4, b4, v4);
const Qo = {
  // borders
  border: {
    themeKey: "borders",
    transform: ka
  },
  borderTop: {
    themeKey: "borders",
    transform: ka
  },
  borderRight: {
    themeKey: "borders",
    transform: ka
  },
  borderBottom: {
    themeKey: "borders",
    transform: ka
  },
  borderLeft: {
    themeKey: "borders",
    transform: ka
  },
  borderColor: {
    themeKey: "palette"
  },
  borderTopColor: {
    themeKey: "palette"
  },
  borderRightColor: {
    themeKey: "palette"
  },
  borderBottomColor: {
    themeKey: "palette"
  },
  borderLeftColor: {
    themeKey: "palette"
  },
  outline: {
    themeKey: "borders",
    transform: ka
  },
  outlineColor: {
    themeKey: "palette"
  },
  borderRadius: {
    themeKey: "shape.borderRadius",
    style: Ps
  },
  // palette
  color: {
    themeKey: "palette",
    transform: wi
  },
  bgcolor: {
    themeKey: "palette",
    cssProperty: "backgroundColor",
    transform: wi
  },
  backgroundColor: {
    themeKey: "palette",
    transform: wi
  },
  // spacing
  p: {
    style: bt
  },
  pt: {
    style: bt
  },
  pr: {
    style: bt
  },
  pb: {
    style: bt
  },
  pl: {
    style: bt
  },
  px: {
    style: bt
  },
  py: {
    style: bt
  },
  padding: {
    style: bt
  },
  paddingTop: {
    style: bt
  },
  paddingRight: {
    style: bt
  },
  paddingBottom: {
    style: bt
  },
  paddingLeft: {
    style: bt
  },
  paddingX: {
    style: bt
  },
  paddingY: {
    style: bt
  },
  paddingInline: {
    style: bt
  },
  paddingInlineStart: {
    style: bt
  },
  paddingInlineEnd: {
    style: bt
  },
  paddingBlock: {
    style: bt
  },
  paddingBlockStart: {
    style: bt
  },
  paddingBlockEnd: {
    style: bt
  },
  m: {
    style: yt
  },
  mt: {
    style: yt
  },
  mr: {
    style: yt
  },
  mb: {
    style: yt
  },
  ml: {
    style: yt
  },
  mx: {
    style: yt
  },
  my: {
    style: yt
  },
  margin: {
    style: yt
  },
  marginTop: {
    style: yt
  },
  marginRight: {
    style: yt
  },
  marginBottom: {
    style: yt
  },
  marginLeft: {
    style: yt
  },
  marginX: {
    style: yt
  },
  marginY: {
    style: yt
  },
  marginInline: {
    style: yt
  },
  marginInlineStart: {
    style: yt
  },
  marginInlineEnd: {
    style: yt
  },
  marginBlock: {
    style: yt
  },
  marginBlockStart: {
    style: yt
  },
  marginBlockEnd: {
    style: yt
  },
  // display
  displayPrint: {
    cssProperty: !1,
    transform: (a) => ({
      "@media print": {
        display: a
      }
    })
  },
  display: {},
  overflow: {},
  textOverflow: {},
  visibility: {},
  whiteSpace: {},
  // flexbox
  flexBasis: {},
  flexDirection: {},
  flexWrap: {},
  justifyContent: {},
  alignItems: {},
  alignContent: {},
  order: {},
  flex: {},
  flexGrow: {},
  flexShrink: {},
  alignSelf: {},
  justifyItems: {},
  justifySelf: {},
  // grid
  gap: {
    style: Vs
  },
  rowGap: {
    style: Fs
  },
  columnGap: {
    style: Ks
  },
  gridColumn: {},
  gridRow: {},
  gridAutoFlow: {},
  gridAutoColumns: {},
  gridAutoRows: {},
  gridTemplateColumns: {},
  gridTemplateRows: {},
  gridTemplateAreas: {},
  gridArea: {},
  // positions
  position: {},
  zIndex: {
    themeKey: "zIndex"
  },
  top: {},
  right: {},
  bottom: {},
  left: {},
  // shadows
  boxShadow: {
    themeKey: "shadows"
  },
  // sizing
  width: {
    transform: da
  },
  maxWidth: {
    style: Sd
  },
  minWidth: {
    transform: da
  },
  height: {
    transform: da
  },
  maxHeight: {
    transform: da
  },
  minHeight: {
    transform: da
  },
  boxSizing: {},
  // typography
  font: {
    themeKey: "font"
  },
  fontFamily: {
    themeKey: "typography"
  },
  fontSize: {
    themeKey: "typography"
  },
  fontStyle: {
    themeKey: "typography"
  },
  fontWeight: {
    themeKey: "typography"
  },
  letterSpacing: {},
  textTransform: {},
  lineHeight: {},
  textAlign: {},
  typography: {
    cssProperty: !1,
    themeKey: "typography"
  }
};
function S4(...a) {
  const r = a.reduce((l, u) => l.concat(Object.keys(u)), []), o = new Set(r);
  return a.every((l) => o.size === Object.keys(l).length);
}
function x4(a, r) {
  return typeof a == "function" ? a(r) : a;
}
function C4() {
  function a(o, l, u, f) {
    const d = {
      [o]: l,
      theme: u
    }, p = f[o];
    if (!p)
      return {
        [o]: l
      };
    const {
      cssProperty: h = o,
      themeKey: g,
      transform: b,
      style: y
    } = p;
    if (l == null)
      return null;
    if (g === "typography" && l === "inherit")
      return {
        [o]: l
      };
    const w = Gs(u, g) || {};
    return y ? y(d) : wn(d, l, (E) => {
      let C = zs(w, b, E);
      return E === C && typeof E == "string" && (C = zs(w, b, `${o}${E === "default" ? "" : Ee(E)}`, E)), h === !1 ? C : {
        [h]: C
      };
    });
  }
  function r(o) {
    const {
      sx: l,
      theme: u = {},
      nested: f
    } = o || {};
    if (!l)
      return null;
    const d = u.unstable_sxConfig ?? Qo;
    function p(h) {
      let g = h;
      if (typeof h == "function")
        g = h(u);
      else if (typeof h != "object")
        return h;
      if (!g)
        return null;
      const b = LS(u.breakpoints), y = Object.keys(b);
      let w = b;
      return Object.keys(g).forEach((R) => {
        const E = x4(g[R], u);
        if (E != null)
          if (typeof E == "object")
            if (d[R])
              w = Bo(w, a(R, E, u, d));
            else {
              const C = wn({
                theme: u
              }, E, (M) => ({
                [R]: M
              }));
              S4(C, E) ? w[R] = r({
                sx: E,
                theme: u,
                nested: !0
              }) : w = Bo(w, C);
            }
          else
            w = Bo(w, a(R, E, u, d));
      }), !f && u.modularCssLayers ? {
        "@layer sx": f0(u, p0(y, w))
      } : f0(u, p0(y, w));
    }
    return Array.isArray(l) ? l.map(p) : p(l);
  }
  return r;
}
const Jn = C4();
Jn.filterProps = ["sx"];
function w4(a, r) {
  var l;
  const o = this;
  if (o.vars) {
    if (!((l = o.colorSchemes) != null && l[a]) || typeof o.getColorSchemeSelector != "function")
      return {};
    let u = o.getColorSchemeSelector(a);
    return u === "&" ? r : ((u.includes("data-") || u.includes(".")) && (u = `*:where(${u.replace(/\s*&$/, "")}) &`), {
      [u]: r
    });
  }
  return o.palette.mode === a ? r : {};
}
function xd(a = {}, ...r) {
  const {
    breakpoints: o = {},
    palette: l = {},
    spacing: u,
    shape: f = {},
    ...d
  } = a, p = Ky(o), h = vd(u);
  let g = ma({
    breakpoints: p,
    direction: "ltr",
    components: {},
    // Inject component definitions.
    palette: {
      mode: "light",
      ...l
    },
    spacing: h,
    shape: {
      ..._S,
      ...f
    }
  }, d);
  return g = NS(g), g.applyStyles = w4, g = r.reduce((b, y) => ma(b, y), g), g.unstable_sxConfig = {
    ...Qo,
    ...d == null ? void 0 : d.unstable_sxConfig
  }, g.unstable_sx = function(y) {
    return Jn({
      sx: y,
      theme: this
    });
  }, g;
}
function E4(a) {
  return Object.keys(a).length === 0;
}
function Is(a = null) {
  const r = S.useContext(Ko);
  return !r || E4(r) ? a : r;
}
const T4 = xd();
function Cd(a = T4) {
  return Is(a);
}
function Tf(a) {
  const r = Wn(a);
  return a !== r && r.styles ? (r.styles.match(/^@layer\s+[^{]*$/) || (r.styles = `@layer global{${r.styles}}`), r) : a;
}
function R4({
  styles: a,
  themeId: r,
  defaultTheme: o = {}
}) {
  const l = Cd(o), u = r && l[r] || l;
  let f = typeof a == "function" ? a(u) : a;
  return u.modularCssLayers && (Array.isArray(f) ? f = f.map((d) => Tf(typeof d == "function" ? d(u) : d)) : f = Tf(f)), /* @__PURE__ */ T.jsx(Gy, {
    styles: f
  });
}
const A4 = (a) => {
  var l;
  const r = {
    systemProps: {},
    otherProps: {}
  }, o = ((l = a == null ? void 0 : a.theme) == null ? void 0 : l.unstable_sxConfig) ?? Qo;
  return Object.keys(a).forEach((u) => {
    o[u] ? r.systemProps[u] = a[u] : r.otherProps[u] = a[u];
  }), r;
};
function Iy(a) {
  const {
    sx: r,
    ...o
  } = a, {
    systemProps: l,
    otherProps: u
  } = A4(o);
  let f;
  return Array.isArray(r) ? f = [l, ...r] : typeof r == "function" ? f = (...d) => {
    const p = r(...d);
    return Fa(p) ? {
      ...l,
      ...p
    } : l;
  } : f = {
    ...l,
    ...r
  }, {
    ...u,
    sx: f
  };
}
const h0 = (a) => a, k4 = () => {
  let a = h0;
  return {
    configure(r) {
      a = r;
    },
    generate(r) {
      return a(r);
    },
    reset() {
      a = h0;
    }
  };
}, Xy = k4();
function Qy(a) {
  var r, o, l = "";
  if (typeof a == "string" || typeof a == "number") l += a;
  else if (typeof a == "object") if (Array.isArray(a)) {
    var u = a.length;
    for (r = 0; r < u; r++) a[r] && (o = Qy(a[r])) && (l && (l += " "), l += o);
  } else for (o in a) a[o] && (l && (l += " "), l += o);
  return l;
}
function Ve() {
  for (var a, r, o = 0, l = "", u = arguments.length; o < u; o++) (a = arguments[o]) && (r = Qy(a)) && (l && (l += " "), l += r);
  return l;
}
function M4(a = {}) {
  const {
    themeId: r,
    defaultTheme: o,
    defaultClassName: l = "MuiBox-root",
    generateClassName: u
  } = a, f = Yy("div", {
    shouldForwardProp: (p) => p !== "theme" && p !== "sx" && p !== "as"
  })(Jn);
  return /* @__PURE__ */ S.forwardRef(function(h, g) {
    const b = Cd(o), {
      className: y,
      component: w = "div",
      ...R
    } = Iy(h);
    return /* @__PURE__ */ T.jsx(f, {
      as: w,
      ref: g,
      className: Ve(y, u ? u(l) : l),
      theme: r && b[r] || b,
      ...R
    });
  });
}
const z4 = {
  active: "active",
  checked: "checked",
  completed: "completed",
  disabled: "disabled",
  error: "error",
  expanded: "expanded",
  focused: "focused",
  focusVisible: "focusVisible",
  open: "open",
  readOnly: "readOnly",
  required: "required",
  selected: "selected"
};
function ha(a, r, o = "Mui") {
  const l = z4[r];
  return l ? `${o}-${l}` : `${Xy.generate(a)}-${r}`;
}
function aa(a, r, o = "Mui") {
  const l = {};
  return r.forEach((u) => {
    l[u] = ha(a, u, o);
  }), l;
}
function Zy(a) {
  const {
    variants: r,
    ...o
  } = a, l = {
    variants: r,
    style: Wn(o),
    isProcessed: !0
  };
  return l.style === o || r && r.forEach((u) => {
    typeof u.style != "function" && (u.style = Wn(u.style));
  }), l;
}
const O4 = xd();
function Rf(a) {
  return a !== "ownerState" && a !== "theme" && a !== "sx" && a !== "as";
}
function Er(a, r) {
  return r && a && typeof a == "object" && a.styles && !a.styles.startsWith("@layer") && (a.styles = `@layer ${r}{${String(a.styles)}}`), a;
}
function B4(a) {
  return a ? (r, o) => o[a] : null;
}
function D4(a, r, o) {
  a.theme = j4(a.theme) ? o : a.theme[r] || a.theme;
}
function Es(a, r, o) {
  const l = typeof r == "function" ? r(a) : r;
  if (Array.isArray(l))
    return l.flatMap((u) => Es(a, u, o));
  if (Array.isArray(l == null ? void 0 : l.variants)) {
    let u;
    if (l.isProcessed)
      u = o ? Er(l.style, o) : l.style;
    else {
      const {
        variants: f,
        ...d
      } = l;
      u = o ? Er(Wn(d), o) : d;
    }
    return Wy(a, l.variants, [u], o);
  }
  return l != null && l.isProcessed ? o ? Er(Wn(l.style), o) : l.style : o ? Er(Wn(l), o) : l;
}
function Wy(a, r, o = [], l = void 0) {
  var f;
  let u;
  e: for (let d = 0; d < r.length; d += 1) {
    const p = r[d];
    if (typeof p.props == "function") {
      if (u ?? (u = {
        ...a,
        ...a.ownerState,
        ownerState: a.ownerState
      }), !p.props(u))
        continue;
    } else
      for (const h in p.props)
        if (a[h] !== p.props[h] && ((f = a.ownerState) == null ? void 0 : f[h]) !== p.props[h])
          continue e;
    typeof p.style == "function" ? (u ?? (u = {
      ...a,
      ...a.ownerState,
      ownerState: a.ownerState
    }), o.push(l ? Er(Wn(p.style(u)), l) : p.style(u))) : o.push(l ? Er(Wn(p.style), l) : p.style);
  }
  return o;
}
function N4(a = {}) {
  const {
    themeId: r,
    defaultTheme: o = O4,
    rootShouldForwardProp: l = Rf,
    slotShouldForwardProp: u = Rf
  } = a;
  function f(p) {
    D4(p, r, o);
  }
  return (p, h = {}) => {
    kS(p, (G) => G.filter((H) => H !== Jn));
    const {
      name: g,
      slot: b,
      skipVariantsResolver: y,
      skipSx: w,
      // TODO v6: remove `lowercaseFirstLetter()` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      overridesResolver: R = B4(q4(b)),
      ...E
    } = h, C = g && g.startsWith("Mui") || b ? "components" : "custom", M = y !== void 0 ? y : (
      // TODO v6: remove `Root` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      b && b !== "Root" && b !== "root" || !1
    ), B = w || !1;
    let $ = Rf;
    b === "Root" || b === "root" ? $ = l : b ? $ = u : L4(p) && ($ = void 0);
    const D = Yy(p, {
      shouldForwardProp: $,
      label: _4(),
      ...E
    }), j = (G) => {
      if (G.__emotion_real === G)
        return G;
      if (typeof G == "function")
        return function(J) {
          return Es(J, G, J.theme.modularCssLayers ? C : void 0);
        };
      if (Fa(G)) {
        const H = Zy(G);
        return function(te) {
          return H.variants ? Es(te, H, te.theme.modularCssLayers ? C : void 0) : te.theme.modularCssLayers ? Er(H.style, C) : H.style;
        };
      }
      return G;
    }, z = (...G) => {
      const H = [], J = G.map(j), te = [];
      if (H.push(f), g && R && te.push(function(ee) {
        var Q, ae;
        const re = (ae = (Q = ee.theme.components) == null ? void 0 : Q[g]) == null ? void 0 : ae.styleOverrides;
        if (!re)
          return null;
        const N = {};
        for (const ce in re)
          N[ce] = Es(ee, re[ce], ee.theme.modularCssLayers ? "theme" : void 0);
        return R(ee, N);
      }), g && !M && te.push(function(ee) {
        var N, Q;
        const ue = ee.theme, re = (Q = (N = ue == null ? void 0 : ue.components) == null ? void 0 : N[g]) == null ? void 0 : Q.variants;
        return re ? Wy(ee, re, [], ee.theme.modularCssLayers ? "theme" : void 0) : null;
      }), B || te.push(Jn), Array.isArray(J[0])) {
        const ne = J.shift(), ee = new Array(H.length).fill(""), ue = new Array(te.length).fill("");
        let re;
        re = [...ee, ...ne, ...ue], re.raw = [...ee, ...ne.raw, ...ue], H.unshift(re);
      }
      const x = [...H, ...J, ...te], K = D(...x);
      return p.muiName && (K.muiName = p.muiName), K;
    };
    return D.withConfig && (z.withConfig = D.withConfig), z;
  };
}
function _4(a, r) {
  return void 0;
}
function j4(a) {
  for (const r in a)
    return !1;
  return !0;
}
function L4(a) {
  return typeof a == "string" && // 96 is one less than the char code
  // for "a" so this is checking that
  // it's a lowercase character
  a.charCodeAt(0) > 96;
}
function q4(a) {
  return a && a.charAt(0).toLowerCase() + a.slice(1);
}
function qo(a, r) {
  const o = {
    ...r
  };
  for (const l in a)
    if (Object.prototype.hasOwnProperty.call(a, l)) {
      const u = l;
      if (u === "components" || u === "slots")
        o[u] = {
          ...a[u],
          ...o[u]
        };
      else if (u === "componentsProps" || u === "slotProps") {
        const f = a[u], d = r[u];
        if (!d)
          o[u] = f || {};
        else if (!f)
          o[u] = d;
        else {
          o[u] = {
            ...d
          };
          for (const p in f)
            if (Object.prototype.hasOwnProperty.call(f, p)) {
              const h = p;
              o[u][h] = qo(f[h], d[h]);
            }
        }
      } else o[u] === void 0 && (o[u] = a[u]);
    }
  return o;
}
function U4(a) {
  const {
    theme: r,
    name: o,
    props: l
  } = a;
  return !r || !r.components || !r.components[o] || !r.components[o].defaultProps ? l : qo(r.components[o].defaultProps, l);
}
const Ri = typeof window < "u" ? S.useLayoutEffect : S.useEffect;
function H4(a, r, o, l, u) {
  const [f, d] = S.useState(() => u && o ? o(a).matches : l ? l(a).matches : r);
  return Ri(() => {
    if (!o)
      return;
    const p = o(a), h = () => {
      d(p.matches);
    };
    return h(), p.addEventListener("change", h), () => {
      p.removeEventListener("change", h);
    };
  }, [a, o]), f;
}
const $4 = {
  ...Ts
}, Jy = $4.useSyncExternalStore;
function G4(a, r, o, l, u) {
  const f = S.useCallback(() => r, [r]), d = S.useMemo(() => {
    if (u && o)
      return () => o(a).matches;
    if (l !== null) {
      const {
        matches: b
      } = l(a);
      return () => b;
    }
    return f;
  }, [f, a, l, u, o]), [p, h] = S.useMemo(() => {
    if (o === null)
      return [f, () => () => {
      }];
    const b = o(a);
    return [() => b.matches, (y) => (b.addEventListener("change", y), () => {
      b.removeEventListener("change", y);
    })];
  }, [f, o, a]);
  return Jy(h, p, d);
}
function e1(a = {}) {
  const {
    themeId: r
  } = a;
  return function(l, u = {}) {
    let f = Is();
    f && r && (f = f[r] || f);
    const d = typeof window < "u" && typeof window.matchMedia < "u", {
      defaultMatches: p = !1,
      matchMedia: h = d ? window.matchMedia : null,
      ssrMatchMedia: g = null,
      noSsr: b = !1
    } = U4({
      name: "MuiUseMediaQuery",
      props: u,
      theme: f
    });
    let y = typeof l == "function" ? l(f) : l;
    return y = y.replace(/^@media( ?)/m, ""), y.includes("print") && console.warn(["MUI: You have provided a `print` query to the `useMediaQuery` hook.", "Using the print media query to modify print styles can lead to unexpected results.", "Consider using the `displayPrint` field in the `sx` prop instead.", "More information about `displayPrint` on our docs: https://mui.com/system/display/#display-in-print."].join(`
`)), (Jy !== void 0 ? G4 : H4)(y, p, h, g, b);
  };
}
e1();
function Y4(a, r = Number.MIN_SAFE_INTEGER, o = Number.MAX_SAFE_INTEGER) {
  return Math.max(r, Math.min(a, o));
}
function wd(a, r = 0, o = 1) {
  return Y4(a, r, o);
}
function P4(a) {
  a = a.slice(1);
  const r = new RegExp(`.{1,${a.length >= 6 ? 2 : 1}}`, "g");
  let o = a.match(r);
  return o && o[0].length === 1 && (o = o.map((l) => l + l)), o ? `rgb${o.length === 4 ? "a" : ""}(${o.map((l, u) => u < 3 ? parseInt(l, 16) : Math.round(parseInt(l, 16) / 255 * 1e3) / 1e3).join(", ")})` : "";
}
function er(a) {
  if (a.type)
    return a;
  if (a.charAt(0) === "#")
    return er(P4(a));
  const r = a.indexOf("("), o = a.substring(0, r);
  if (!["rgb", "rgba", "hsl", "hsla", "color"].includes(o))
    throw new Error(Rr(9, a));
  let l = a.substring(r + 1, a.length - 1), u;
  if (o === "color") {
    if (l = l.split(" "), u = l.shift(), l.length === 4 && l[3].charAt(0) === "/" && (l[3] = l[3].slice(1)), !["srgb", "display-p3", "a98-rgb", "prophoto-rgb", "rec-2020"].includes(u))
      throw new Error(Rr(10, u));
  } else
    l = l.split(",");
  return l = l.map((f) => parseFloat(f)), {
    type: o,
    values: l,
    colorSpace: u
  };
}
const V4 = (a) => {
  const r = er(a);
  return r.values.slice(0, 3).map((o, l) => r.type.includes("hsl") && l !== 0 ? `${o}%` : o).join(" ");
}, Mo = (a, r) => {
  try {
    return V4(a);
  } catch {
    return a;
  }
};
function Xs(a) {
  const {
    type: r,
    colorSpace: o
  } = a;
  let {
    values: l
  } = a;
  return r.includes("rgb") ? l = l.map((u, f) => f < 3 ? parseInt(u, 10) : u) : r.includes("hsl") && (l[1] = `${l[1]}%`, l[2] = `${l[2]}%`), r.includes("color") ? l = `${o} ${l.join(" ")}` : l = `${l.join(", ")}`, `${r}(${l})`;
}
function t1(a) {
  a = er(a);
  const {
    values: r
  } = a, o = r[0], l = r[1] / 100, u = r[2] / 100, f = l * Math.min(u, 1 - u), d = (g, b = (g + o / 30) % 12) => u - f * Math.max(Math.min(b - 3, 9 - b, 1), -1);
  let p = "rgb";
  const h = [Math.round(d(0) * 255), Math.round(d(8) * 255), Math.round(d(4) * 255)];
  return a.type === "hsla" && (p += "a", h.push(r[3])), Xs({
    type: p,
    values: h
  });
}
function Yf(a) {
  a = er(a);
  let r = a.type === "hsl" || a.type === "hsla" ? er(t1(a)).values : a.values;
  return r = r.map((o) => (a.type !== "color" && (o /= 255), o <= 0.03928 ? o / 12.92 : ((o + 0.055) / 1.055) ** 2.4)), Number((0.2126 * r[0] + 0.7152 * r[1] + 0.0722 * r[2]).toFixed(3));
}
function K4(a, r) {
  const o = Yf(a), l = Yf(r);
  return (Math.max(o, l) + 0.05) / (Math.min(o, l) + 0.05);
}
function Ia(a, r) {
  return a = er(a), r = wd(r), (a.type === "rgb" || a.type === "hsl") && (a.type += "a"), a.type === "color" ? a.values[3] = `/${r}` : a.values[3] = r, Xs(a);
}
function ps(a, r, o) {
  try {
    return Ia(a, r);
  } catch {
    return a;
  }
}
function Ed(a, r) {
  if (a = er(a), r = wd(r), a.type.includes("hsl"))
    a.values[2] *= 1 - r;
  else if (a.type.includes("rgb") || a.type.includes("color"))
    for (let o = 0; o < 3; o += 1)
      a.values[o] *= 1 - r;
  return Xs(a);
}
function nt(a, r, o) {
  try {
    return Ed(a, r);
  } catch {
    return a;
  }
}
function Td(a, r) {
  if (a = er(a), r = wd(r), a.type.includes("hsl"))
    a.values[2] += (100 - a.values[2]) * r;
  else if (a.type.includes("rgb"))
    for (let o = 0; o < 3; o += 1)
      a.values[o] += (255 - a.values[o]) * r;
  else if (a.type.includes("color"))
    for (let o = 0; o < 3; o += 1)
      a.values[o] += (1 - a.values[o]) * r;
  return Xs(a);
}
function rt(a, r, o) {
  try {
    return Td(a, r);
  } catch {
    return a;
  }
}
function F4(a, r = 0.15) {
  return Yf(a) > 0.5 ? Ed(a, r) : Td(a, r);
}
function ms(a, r, o) {
  try {
    return F4(a, r);
  } catch {
    return a;
  }
}
function g0(...a) {
  return a.reduce((r, o) => o == null ? r : function(...u) {
    r.apply(this, u), o.apply(this, u);
  }, () => {
  });
}
function I4(a, r = 166) {
  let o;
  function l(...u) {
    const f = () => {
      a.apply(this, u);
    };
    clearTimeout(o), o = setTimeout(f, r);
  }
  return l.clear = () => {
    clearTimeout(o);
  }, l;
}
function Ar(a) {
  return a && a.ownerDocument || document;
}
function Ai(a) {
  return Ar(a).defaultView || window;
}
function y0(a, r) {
  typeof a == "function" ? a(r) : a && (a.current = r);
}
let b0 = 0;
function X4(a) {
  const [r, o] = S.useState(a), l = a || r;
  return S.useEffect(() => {
    r == null && (b0 += 1, o(`mui-${b0}`));
  }, [r]), l;
}
const Q4 = {
  ...Ts
}, v0 = Q4.useId;
function Rd(a) {
  if (v0 !== void 0) {
    const r = v0();
    return a ?? r;
  }
  return X4(a);
}
function Ei(a) {
  const r = S.useRef(a);
  return Ri(() => {
    r.current = a;
  }), S.useRef((...o) => (
    // @ts-expect-error hide `this`
    (0, r.current)(...o)
  )).current;
}
function tr(...a) {
  const r = S.useRef(void 0), o = S.useCallback((l) => {
    const u = a.map((f) => {
      if (f == null)
        return null;
      if (typeof f == "function") {
        const d = f, p = d(l);
        return typeof p == "function" ? p : () => {
          d(null);
        };
      }
      return f.current = l, () => {
        f.current = null;
      };
    });
    return () => {
      u.forEach((f) => f == null ? void 0 : f());
    };
  }, a);
  return S.useMemo(() => a.every((l) => l == null) ? null : (l) => {
    r.current && (r.current(), r.current = void 0), l != null && (r.current = o(l));
  }, a);
}
const S0 = {};
function a1(a, r) {
  const o = S.useRef(S0);
  return o.current === S0 && (o.current = a(r)), o;
}
const Z4 = [];
function W4(a) {
  S.useEffect(a, Z4);
}
class Ad {
  constructor() {
    Co(this, "currentId", null);
    Co(this, "clear", () => {
      this.currentId !== null && (clearTimeout(this.currentId), this.currentId = null);
    });
    Co(this, "disposeEffect", () => this.clear);
  }
  static create() {
    return new Ad();
  }
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  start(r, o) {
    this.clear(), this.currentId = setTimeout(() => {
      this.currentId = null, o();
    }, r);
  }
}
function J4() {
  const a = a1(Ad.create).current;
  return W4(a.disposeEffect), a;
}
function x0(a) {
  try {
    return a.matches(":focus-visible");
  } catch {
  }
  return !1;
}
function ex(a = window) {
  const r = a.document.documentElement.clientWidth;
  return a.innerWidth - r;
}
const n1 = (a) => {
  const r = S.useRef({});
  return S.useEffect(() => {
    r.current = a;
  }), r.current;
};
function Oa(a, r, o = void 0) {
  const l = {};
  for (const u in a) {
    const f = a[u];
    let d = "", p = !0;
    for (let h = 0; h < f.length; h += 1) {
      const g = f[h];
      g && (d += (p === !0 ? "" : " ") + r(g), p = !1, o && o[g] && (d += " " + o[g]));
    }
    l[u] = d;
  }
  return l;
}
function tx(a) {
  return typeof a == "string";
}
function ax(a, r, o) {
  return a === void 0 || tx(a) ? r : {
    ...r,
    ownerState: {
      ...r.ownerState,
      ...o
    }
  };
}
function r1(a, r = []) {
  if (a === void 0)
    return {};
  const o = {};
  return Object.keys(a).filter((l) => l.match(/^on[A-Z]/) && typeof a[l] == "function" && !r.includes(l)).forEach((l) => {
    o[l] = a[l];
  }), o;
}
function C0(a) {
  if (a === void 0)
    return {};
  const r = {};
  return Object.keys(a).filter((o) => !(o.match(/^on[A-Z]/) && typeof a[o] == "function")).forEach((o) => {
    r[o] = a[o];
  }), r;
}
function nx(a) {
  const {
    getSlotProps: r,
    additionalProps: o,
    externalSlotProps: l,
    externalForwardedProps: u,
    className: f
  } = a;
  if (!r) {
    const R = Ve(o == null ? void 0 : o.className, f, u == null ? void 0 : u.className, l == null ? void 0 : l.className), E = {
      ...o == null ? void 0 : o.style,
      ...u == null ? void 0 : u.style,
      ...l == null ? void 0 : l.style
    }, C = {
      ...o,
      ...u,
      ...l
    };
    return R.length > 0 && (C.className = R), Object.keys(E).length > 0 && (C.style = E), {
      props: C,
      internalRef: void 0
    };
  }
  const d = r1({
    ...u,
    ...l
  }), p = C0(l), h = C0(u), g = r(d), b = Ve(g == null ? void 0 : g.className, o == null ? void 0 : o.className, f, u == null ? void 0 : u.className, l == null ? void 0 : l.className), y = {
    ...g == null ? void 0 : g.style,
    ...o == null ? void 0 : o.style,
    ...u == null ? void 0 : u.style,
    ...l == null ? void 0 : l.style
  }, w = {
    ...g,
    ...o,
    ...h,
    ...p
  };
  return b.length > 0 && (w.className = b), Object.keys(y).length > 0 && (w.style = y), {
    props: w,
    internalRef: g.ref
  };
}
function rx(a, r, o) {
  return typeof a == "function" ? a(r, o) : a;
}
function Qs(a) {
  var r;
  return parseInt(S.version, 10) >= 19 ? ((r = a == null ? void 0 : a.props) == null ? void 0 : r.ref) || null : (a == null ? void 0 : a.ref) || null;
}
const i1 = /* @__PURE__ */ S.createContext(null);
function kd() {
  return S.useContext(i1);
}
const ix = typeof Symbol == "function" && Symbol.for, ox = ix ? Symbol.for("mui.nested") : "__THEME_NESTED__";
function lx(a, r) {
  return typeof r == "function" ? r(a) : {
    ...a,
    ...r
  };
}
function sx(a) {
  const {
    children: r,
    theme: o
  } = a, l = kd(), u = S.useMemo(() => {
    const f = l === null ? {
      ...o
    } : lx(l, o);
    return f != null && (f[ox] = l !== null), f;
  }, [o, l]);
  return /* @__PURE__ */ T.jsx(i1.Provider, {
    value: u,
    children: r
  });
}
const o1 = /* @__PURE__ */ S.createContext();
function ux({
  value: a,
  ...r
}) {
  return /* @__PURE__ */ T.jsx(o1.Provider, {
    value: a ?? !0,
    ...r
  });
}
const cx = () => S.useContext(o1) ?? !1, l1 = /* @__PURE__ */ S.createContext(void 0);
function fx({
  value: a,
  children: r
}) {
  return /* @__PURE__ */ T.jsx(l1.Provider, {
    value: a,
    children: r
  });
}
function dx(a) {
  const {
    theme: r,
    name: o,
    props: l
  } = a;
  if (!r || !r.components || !r.components[o])
    return l;
  const u = r.components[o];
  return u.defaultProps ? qo(u.defaultProps, l) : !u.styleOverrides && !u.variants ? qo(u, l) : l;
}
function px({
  props: a,
  name: r
}) {
  const o = S.useContext(l1);
  return dx({
    props: a,
    name: r,
    theme: {
      components: o
    }
  });
}
function mx(a) {
  const r = Is(), o = Rd() || "", {
    modularCssLayers: l
  } = a;
  let u = "mui.global, mui.components, mui.theme, mui.custom, mui.sx";
  return !l || r !== null ? u = "" : typeof l == "string" ? u = l.replace(/mui(?!\.)/g, u) : u = `@layer ${u};`, Ri(() => {
    var p, h;
    const f = document.querySelector("head");
    if (!f)
      return;
    const d = f.firstChild;
    if (u) {
      if (d && ((p = d.hasAttribute) != null && p.call(d, "data-mui-layer-order")) && d.getAttribute("data-mui-layer-order") === o)
        return;
      const g = document.createElement("style");
      g.setAttribute("data-mui-layer-order", o), g.textContent = u, f.prepend(g);
    } else
      (h = f.querySelector(`style[data-mui-layer-order="${o}"]`)) == null || h.remove();
  }, [u, o]), u ? /* @__PURE__ */ T.jsx(R4, {
    styles: u
  }) : null;
}
const w0 = {};
function E0(a, r, o, l = !1) {
  return S.useMemo(() => {
    const u = a && r[a] || r;
    if (typeof o == "function") {
      const f = o(u), d = a ? {
        ...r,
        [a]: f
      } : f;
      return l ? () => d : d;
    }
    return a ? {
      ...r,
      [a]: o
    } : {
      ...r,
      ...o
    };
  }, [a, r, o, l]);
}
function s1(a) {
  const {
    children: r,
    theme: o,
    themeId: l
  } = a, u = Is(w0), f = kd() || w0, d = E0(l, u, o), p = E0(l, f, o, !0), h = (l ? d[l] : d).direction === "rtl", g = mx(d);
  return /* @__PURE__ */ T.jsx(sx, {
    theme: p,
    children: /* @__PURE__ */ T.jsx(Ko.Provider, {
      value: d,
      children: /* @__PURE__ */ T.jsx(ux, {
        value: h,
        children: /* @__PURE__ */ T.jsxs(fx, {
          value: l ? d[l].components : d.components,
          children: [g, r]
        })
      })
    })
  });
}
const T0 = {
  theme: void 0
};
function hx(a) {
  let r, o;
  return function(u) {
    let f = r;
    return (f === void 0 || u.theme !== o) && (T0.theme = u.theme, f = Zy(a(T0)), r = f, o = u.theme), f;
  };
}
const Md = "mode", zd = "color-scheme", gx = "data-color-scheme";
function yx(a) {
  const {
    defaultMode: r = "system",
    defaultLightColorScheme: o = "light",
    defaultDarkColorScheme: l = "dark",
    modeStorageKey: u = Md,
    colorSchemeStorageKey: f = zd,
    attribute: d = gx,
    colorSchemeNode: p = "document.documentElement",
    nonce: h
  } = a || {};
  let g = "", b = d;
  if (d === "class" && (b = ".%s"), d === "data" && (b = "[data-%s]"), b.startsWith(".")) {
    const w = b.substring(1);
    g += `${p}.classList.remove('${w}'.replace('%s', light), '${w}'.replace('%s', dark));
      ${p}.classList.add('${w}'.replace('%s', colorScheme));`;
  }
  const y = b.match(/\[([^\]]+)\]/);
  if (y) {
    const [w, R] = y[1].split("=");
    R || (g += `${p}.removeAttribute('${w}'.replace('%s', light));
      ${p}.removeAttribute('${w}'.replace('%s', dark));`), g += `
      ${p}.setAttribute('${w}'.replace('%s', colorScheme), ${R ? `${R}.replace('%s', colorScheme)` : '""'});`;
  } else
    g += `${p}.setAttribute('${b}', colorScheme);`;
  return /* @__PURE__ */ T.jsx("script", {
    suppressHydrationWarning: !0,
    nonce: typeof window > "u" ? h : "",
    dangerouslySetInnerHTML: {
      __html: `(function() {
try {
  let colorScheme = '';
  const mode = localStorage.getItem('${u}') || '${r}';
  const dark = localStorage.getItem('${f}-dark') || '${l}';
  const light = localStorage.getItem('${f}-light') || '${o}';
  if (mode === 'system') {
    // handle system mode
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    if (mql.matches) {
      colorScheme = dark
    } else {
      colorScheme = light
    }
  }
  if (mode === 'light') {
    colorScheme = light;
  }
  if (mode === 'dark') {
    colorScheme = dark;
  }
  if (colorScheme) {
    ${g}
  }
} catch(e){}})();`
    }
  }, "mui-color-scheme-init");
}
function bx() {
}
const vx = ({
  key: a,
  storageWindow: r
}) => (!r && typeof window < "u" && (r = window), {
  get(o) {
    if (typeof window > "u")
      return;
    if (!r)
      return o;
    let l;
    try {
      l = r.localStorage.getItem(a);
    } catch {
    }
    return l || o;
  },
  set: (o) => {
    if (r)
      try {
        r.localStorage.setItem(a, o);
      } catch {
      }
  },
  subscribe: (o) => {
    if (!r)
      return bx;
    const l = (u) => {
      const f = u.newValue;
      u.key === a && o(f);
    };
    return r.addEventListener("storage", l), () => {
      r.removeEventListener("storage", l);
    };
  }
});
function Af() {
}
function R0(a) {
  if (typeof window < "u" && typeof window.matchMedia == "function" && a === "system")
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function u1(a, r) {
  if (a.mode === "light" || a.mode === "system" && a.systemMode === "light")
    return r("light");
  if (a.mode === "dark" || a.mode === "system" && a.systemMode === "dark")
    return r("dark");
}
function Sx(a) {
  return u1(a, (r) => {
    if (r === "light")
      return a.lightColorScheme;
    if (r === "dark")
      return a.darkColorScheme;
  });
}
function xx(a) {
  const {
    defaultMode: r = "light",
    defaultLightColorScheme: o,
    defaultDarkColorScheme: l,
    supportedColorSchemes: u = [],
    modeStorageKey: f = Md,
    colorSchemeStorageKey: d = zd,
    storageWindow: p = typeof window > "u" ? void 0 : window,
    storageManager: h = vx,
    noSsr: g = !1
  } = a, b = u.join(","), y = u.length > 1, w = S.useMemo(() => h == null ? void 0 : h({
    key: f,
    storageWindow: p
  }), [h, f, p]), R = S.useMemo(() => h == null ? void 0 : h({
    key: `${d}-light`,
    storageWindow: p
  }), [h, d, p]), E = S.useMemo(() => h == null ? void 0 : h({
    key: `${d}-dark`,
    storageWindow: p
  }), [h, d, p]), [C, M] = S.useState(() => {
    const J = (w == null ? void 0 : w.get(r)) || r, te = (R == null ? void 0 : R.get(o)) || o, x = (E == null ? void 0 : E.get(l)) || l;
    return {
      mode: J,
      systemMode: R0(J),
      lightColorScheme: te,
      darkColorScheme: x
    };
  }), [B, $] = S.useState(g || !y);
  S.useEffect(() => {
    $(!0);
  }, []);
  const D = Sx(C), j = S.useCallback((J) => {
    M((te) => {
      if (J === te.mode)
        return te;
      const x = J ?? r;
      return w == null || w.set(x), {
        ...te,
        mode: x,
        systemMode: R0(x)
      };
    });
  }, [w, r]), z = S.useCallback((J) => {
    J ? typeof J == "string" ? J && !b.includes(J) ? console.error(`\`${J}\` does not exist in \`theme.colorSchemes\`.`) : M((te) => {
      const x = {
        ...te
      };
      return u1(te, (K) => {
        K === "light" && (R == null || R.set(J), x.lightColorScheme = J), K === "dark" && (E == null || E.set(J), x.darkColorScheme = J);
      }), x;
    }) : M((te) => {
      const x = {
        ...te
      }, K = J.light === null ? o : J.light, ne = J.dark === null ? l : J.dark;
      return K && (b.includes(K) ? (x.lightColorScheme = K, R == null || R.set(K)) : console.error(`\`${K}\` does not exist in \`theme.colorSchemes\`.`)), ne && (b.includes(ne) ? (x.darkColorScheme = ne, E == null || E.set(ne)) : console.error(`\`${ne}\` does not exist in \`theme.colorSchemes\`.`)), x;
    }) : M((te) => (R == null || R.set(o), E == null || E.set(l), {
      ...te,
      lightColorScheme: o,
      darkColorScheme: l
    }));
  }, [b, R, E, o, l]), G = S.useCallback((J) => {
    C.mode === "system" && M((te) => {
      const x = J != null && J.matches ? "dark" : "light";
      return te.systemMode === x ? te : {
        ...te,
        systemMode: x
      };
    });
  }, [C.mode]), H = S.useRef(G);
  return H.current = G, S.useEffect(() => {
    if (typeof window.matchMedia != "function" || !y)
      return;
    const J = (...x) => H.current(...x), te = window.matchMedia("(prefers-color-scheme: dark)");
    return te.addListener(J), J(te), () => {
      te.removeListener(J);
    };
  }, [y]), S.useEffect(() => {
    if (y) {
      const J = (w == null ? void 0 : w.subscribe((K) => {
        (!K || ["light", "dark", "system"].includes(K)) && j(K || r);
      })) || Af, te = (R == null ? void 0 : R.subscribe((K) => {
        (!K || b.match(K)) && z({
          light: K
        });
      })) || Af, x = (E == null ? void 0 : E.subscribe((K) => {
        (!K || b.match(K)) && z({
          dark: K
        });
      })) || Af;
      return () => {
        J(), te(), x();
      };
    }
  }, [z, j, b, r, p, y, w, R, E]), {
    ...C,
    mode: B ? C.mode : void 0,
    systemMode: B ? C.systemMode : void 0,
    colorScheme: B ? D : void 0,
    setMode: j,
    setColorScheme: z
  };
}
const Cx = "*{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}";
function wx(a) {
  const {
    themeId: r,
    /**
     * This `theme` object needs to follow a certain structure to
     * be used correctly by the finel `CssVarsProvider`. It should have a
     * `colorSchemes` key with the light and dark (and any other) palette.
     * It should also ideally have a vars object created using `prepareCssVars`.
     */
    theme: o = {},
    modeStorageKey: l = Md,
    colorSchemeStorageKey: u = zd,
    disableTransitionOnChange: f = !1,
    defaultColorScheme: d,
    resolveTheme: p
  } = a, h = {
    allColorSchemes: [],
    colorScheme: void 0,
    darkColorScheme: void 0,
    lightColorScheme: void 0,
    mode: void 0,
    setColorScheme: () => {
    },
    setMode: () => {
    },
    systemMode: void 0
  }, g = /* @__PURE__ */ S.createContext(void 0), b = () => S.useContext(g) || h, y = {}, w = {};
  function R(B) {
    var kt, Z, se, le;
    const {
      children: $,
      theme: D,
      modeStorageKey: j = l,
      colorSchemeStorageKey: z = u,
      disableTransitionOnChange: G = f,
      storageManager: H,
      storageWindow: J = typeof window > "u" ? void 0 : window,
      documentNode: te = typeof document > "u" ? void 0 : document,
      colorSchemeNode: x = typeof document > "u" ? void 0 : document.documentElement,
      disableNestedContext: K = !1,
      disableStyleSheetGeneration: ne = !1,
      defaultMode: ee = "system",
      noSsr: ue
    } = B, re = S.useRef(!1), N = kd(), Q = S.useContext(g), ae = !!Q && !K, ce = S.useMemo(() => D || (typeof o == "function" ? o() : o), [D]), Te = ce[r], A = Te || ce, {
      colorSchemes: P = y,
      components: ie = w,
      cssVarPrefix: oe
    } = A, be = Object.keys(P).filter((de) => !!P[de]).join(","), xe = S.useMemo(() => be.split(","), [be]), Me = typeof d == "string" ? d : d.light, ot = typeof d == "string" ? d : d.dark, Fe = P[Me] && P[ot] ? ee : ((Z = (kt = P[A.defaultColorScheme]) == null ? void 0 : kt.palette) == null ? void 0 : Z.mode) || ((se = A.palette) == null ? void 0 : se.mode), {
      mode: na,
      setMode: Ct,
      systemMode: Ht,
      lightColorScheme: La,
      darkColorScheme: Bt,
      colorScheme: qa,
      setColorScheme: Ba
    } = xx({
      supportedColorSchemes: xe,
      defaultLightColorScheme: Me,
      defaultDarkColorScheme: ot,
      modeStorageKey: j,
      colorSchemeStorageKey: z,
      defaultMode: Fe,
      storageManager: H,
      storageWindow: J,
      noSsr: ue
    });
    let ra = na, ct = qa;
    ae && (ra = Q.mode, ct = Q.colorScheme);
    const Ft = S.useMemo(() => {
      var ge;
      const de = ct || A.defaultColorScheme, fe = ((ge = A.generateThemeVars) == null ? void 0 : ge.call(A)) || A.vars, he = {
        ...A,
        components: ie,
        colorSchemes: P,
        cssVarPrefix: oe,
        vars: fe
      };
      if (typeof he.generateSpacing == "function" && (he.spacing = he.generateSpacing()), de) {
        const me = P[de];
        me && typeof me == "object" && Object.keys(me).forEach((Ae) => {
          me[Ae] && typeof me[Ae] == "object" ? he[Ae] = {
            ...he[Ae],
            ...me[Ae]
          } : he[Ae] = me[Ae];
        });
      }
      return p ? p(he) : he;
    }, [A, ct, ie, P, oe]), Pt = A.colorSchemeSelector;
    Ri(() => {
      if (ct && x && Pt && Pt !== "media") {
        const de = Pt;
        let fe = Pt;
        if (de === "class" && (fe = ".%s"), de === "data" && (fe = "[data-%s]"), de != null && de.startsWith("data-") && !de.includes("%s") && (fe = `[${de}="%s"]`), fe.startsWith("."))
          x.classList.remove(...xe.map((he) => fe.substring(1).replace("%s", he))), x.classList.add(fe.substring(1).replace("%s", ct));
        else {
          const he = fe.replace("%s", ct).match(/\[([^\]]+)\]/);
          if (he) {
            const [ge, me] = he[1].split("=");
            me || xe.forEach((Ae) => {
              x.removeAttribute(ge.replace(ct, Ae));
            }), x.setAttribute(ge, me ? me.replace(/"|'/g, "") : "");
          } else
            x.setAttribute(fe, ct);
        }
      }
    }, [ct, Pt, x, xe]), S.useEffect(() => {
      let de;
      if (G && re.current && te) {
        const fe = te.createElement("style");
        fe.appendChild(te.createTextNode(Cx)), te.head.appendChild(fe), window.getComputedStyle(te.body), de = setTimeout(() => {
          te.head.removeChild(fe);
        }, 1);
      }
      return () => {
        clearTimeout(de);
      };
    }, [ct, G, te]), S.useEffect(() => (re.current = !0, () => {
      re.current = !1;
    }), []);
    const Ua = S.useMemo(() => ({
      allColorSchemes: xe,
      colorScheme: ct,
      darkColorScheme: Bt,
      lightColorScheme: La,
      mode: ra,
      setColorScheme: Ba,
      setMode: Ct,
      systemMode: Ht
    }), [xe, ct, Bt, La, ra, Ba, Ct, Ht, Ft.colorSchemeSelector]);
    let Re = !0;
    (ne || A.cssVariables === !1 || ae && (N == null ? void 0 : N.cssVarPrefix) === oe) && (Re = !1);
    const ar = /* @__PURE__ */ T.jsxs(S.Fragment, {
      children: [/* @__PURE__ */ T.jsx(s1, {
        themeId: Te ? r : void 0,
        theme: Ft,
        children: $
      }), Re && /* @__PURE__ */ T.jsx(Gy, {
        styles: ((le = Ft.generateStyleSheets) == null ? void 0 : le.call(Ft)) || []
      })]
    });
    return ae ? ar : /* @__PURE__ */ T.jsx(g.Provider, {
      value: Ua,
      children: ar
    });
  }
  const E = typeof d == "string" ? d : d.light, C = typeof d == "string" ? d : d.dark;
  return {
    CssVarsProvider: R,
    useColorScheme: b,
    getInitColorSchemeScript: (B) => yx({
      colorSchemeStorageKey: u,
      defaultLightColorScheme: E,
      defaultDarkColorScheme: C,
      modeStorageKey: l,
      ...B
    })
  };
}
function Ex(a = "") {
  function r(...l) {
    if (!l.length)
      return "";
    const u = l[0];
    return typeof u == "string" && !u.match(/(#|\(|\)|(-?(\d*\.)?\d+)(px|em|%|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc))|^(-?(\d*\.)?\d+)$|(\d+ \d+ \d+)/) ? `, var(--${a ? `${a}-` : ""}${u}${r(...l.slice(1))})` : `, ${u}`;
  }
  return (l, ...u) => `var(--${a ? `${a}-` : ""}${l}${r(...u)})`;
}
const A0 = (a, r, o, l = []) => {
  let u = a;
  r.forEach((f, d) => {
    d === r.length - 1 ? Array.isArray(u) ? u[Number(f)] = o : u && typeof u == "object" && (u[f] = o) : u && typeof u == "object" && (u[f] || (u[f] = l.includes(f) ? [] : {}), u = u[f]);
  });
}, Tx = (a, r, o) => {
  function l(u, f = [], d = []) {
    Object.entries(u).forEach(([p, h]) => {
      (!o || o && !o([...f, p])) && h != null && (typeof h == "object" && Object.keys(h).length > 0 ? l(h, [...f, p], Array.isArray(h) ? [...d, p] : d) : r([...f, p], h, d));
    });
  }
  l(a);
}, Rx = (a, r) => typeof r == "number" ? ["lineHeight", "fontWeight", "opacity", "zIndex"].some((l) => a.includes(l)) || a[a.length - 1].toLowerCase().includes("opacity") ? r : `${r}px` : r;
function kf(a, r) {
  const {
    prefix: o,
    shouldSkipGeneratingVar: l
  } = r || {}, u = {}, f = {}, d = {};
  return Tx(
    a,
    (p, h, g) => {
      if ((typeof h == "string" || typeof h == "number") && (!l || !l(p, h))) {
        const b = `--${o ? `${o}-` : ""}${p.join("-")}`, y = Rx(p, h);
        Object.assign(u, {
          [b]: y
        }), A0(f, p, `var(${b})`, g), A0(d, p, `var(${b}, ${y})`, g);
      }
    },
    (p) => p[0] === "vars"
    // skip 'vars/*' paths
  ), {
    css: u,
    vars: f,
    varsWithDefaults: d
  };
}
function Ax(a, r = {}) {
  const {
    getSelector: o = M,
    disableCssColorScheme: l,
    colorSchemeSelector: u
  } = r, {
    colorSchemes: f = {},
    components: d,
    defaultColorScheme: p = "light",
    ...h
  } = a, {
    vars: g,
    css: b,
    varsWithDefaults: y
  } = kf(h, r);
  let w = y;
  const R = {}, {
    [p]: E,
    ...C
  } = f;
  if (Object.entries(C || {}).forEach(([D, j]) => {
    const {
      vars: z,
      css: G,
      varsWithDefaults: H
    } = kf(j, r);
    w = ma(w, H), R[D] = {
      css: G,
      vars: z
    };
  }), E) {
    const {
      css: D,
      vars: j,
      varsWithDefaults: z
    } = kf(E, r);
    w = ma(w, z), R[p] = {
      css: D,
      vars: j
    };
  }
  function M(D, j) {
    var G, H;
    let z = u;
    if (u === "class" && (z = ".%s"), u === "data" && (z = "[data-%s]"), u != null && u.startsWith("data-") && !u.includes("%s") && (z = `[${u}="%s"]`), D) {
      if (z === "media")
        return a.defaultColorScheme === D ? ":root" : {
          [`@media (prefers-color-scheme: ${((H = (G = f[D]) == null ? void 0 : G.palette) == null ? void 0 : H.mode) || D})`]: {
            ":root": j
          }
        };
      if (z)
        return a.defaultColorScheme === D ? `:root, ${z.replace("%s", String(D))}` : z.replace("%s", String(D));
    }
    return ":root";
  }
  return {
    vars: w,
    generateThemeVars: () => {
      let D = {
        ...g
      };
      return Object.entries(R).forEach(([, {
        vars: j
      }]) => {
        D = ma(D, j);
      }), D;
    },
    generateStyleSheets: () => {
      var J, te;
      const D = [], j = a.defaultColorScheme || "light";
      function z(x, K) {
        Object.keys(K).length && D.push(typeof x == "string" ? {
          [x]: {
            ...K
          }
        } : x);
      }
      z(o(void 0, {
        ...b
      }), b);
      const {
        [j]: G,
        ...H
      } = R;
      if (G) {
        const {
          css: x
        } = G, K = (te = (J = f[j]) == null ? void 0 : J.palette) == null ? void 0 : te.mode, ne = !l && K ? {
          colorScheme: K,
          ...x
        } : {
          ...x
        };
        z(o(j, {
          ...ne
        }), ne);
      }
      return Object.entries(H).forEach(([x, {
        css: K
      }]) => {
        var ue, re;
        const ne = (re = (ue = f[x]) == null ? void 0 : ue.palette) == null ? void 0 : re.mode, ee = !l && ne ? {
          colorScheme: ne,
          ...K
        } : {
          ...K
        };
        z(o(x, {
          ...ee
        }), ee);
      }), D;
    }
  };
}
function kx(a) {
  return function(o) {
    return a === "media" ? `@media (prefers-color-scheme: ${o})` : a ? a.startsWith("data-") && !a.includes("%s") ? `[${a}="${o}"] &` : a === "class" ? `.${o} &` : a === "data" ? `[data-${o}] &` : `${a.replace("%s", o)} &` : "&";
  };
}
function k0(a) {
  const {
    defaultProps: r = {},
    mixins: o = {},
    overrides: l = {},
    palette: u = {},
    props: f = {},
    styleOverrides: d = {},
    ...p
  } = a, h = {
    ...p,
    components: {}
  };
  Object.keys(r).forEach((C) => {
    const M = h.components[C] || {};
    M.defaultProps = r[C], h.components[C] = M;
  }), Object.keys(f).forEach((C) => {
    const M = h.components[C] || {};
    M.defaultProps = f[C], h.components[C] = M;
  }), Object.keys(d).forEach((C) => {
    const M = h.components[C] || {};
    M.styleOverrides = d[C], h.components[C] = M;
  }), Object.keys(l).forEach((C) => {
    const M = h.components[C] || {};
    M.styleOverrides = l[C], h.components[C] = M;
  }), h.spacing = vd(a.spacing);
  const g = Ky(a.breakpoints || {}), b = h.spacing;
  h.mixins = {
    gutters: (C = {}) => ({
      paddingLeft: b(2),
      paddingRight: b(2),
      ...C,
      [g.up("sm")]: {
        paddingLeft: b(3),
        paddingRight: b(3),
        ...C[g.up("sm")]
      }
    }),
    ...o
  };
  const {
    type: y,
    mode: w,
    ...R
  } = u, E = w || y || "light";
  return h.palette = {
    // theme.palette.text.hint
    text: {
      hint: E === "dark" ? "rgba(255, 255, 255, 0.5)" : "rgba(0, 0, 0, 0.38)"
    },
    mode: E,
    type: E,
    ...R
  }, h;
}
const Uo = {
  black: "#000",
  white: "#fff"
}, Mx = {
  50: "#fafafa",
  100: "#f5f5f5",
  200: "#eeeeee",
  300: "#e0e0e0",
  400: "#bdbdbd",
  500: "#9e9e9e",
  600: "#757575",
  700: "#616161",
  800: "#424242",
  900: "#212121",
  A100: "#f5f5f5",
  A200: "#eeeeee",
  A400: "#bdbdbd",
  A700: "#616161"
}, hi = {
  50: "#f3e5f5",
  200: "#ce93d8",
  300: "#ba68c8",
  400: "#ab47bc",
  500: "#9c27b0",
  700: "#7b1fa2"
}, gi = {
  300: "#e57373",
  400: "#ef5350",
  500: "#f44336",
  700: "#d32f2f",
  800: "#c62828"
}, Ao = {
  300: "#ffb74d",
  400: "#ffa726",
  500: "#ff9800",
  700: "#f57c00",
  900: "#e65100"
}, yi = {
  50: "#e3f2fd",
  200: "#90caf9",
  400: "#42a5f5",
  700: "#1976d2",
  800: "#1565c0"
}, bi = {
  300: "#4fc3f7",
  400: "#29b6f6",
  500: "#03a9f4",
  700: "#0288d1",
  900: "#01579b"
}, vi = {
  300: "#81c784",
  400: "#66bb6a",
  500: "#4caf50",
  700: "#388e3c",
  800: "#2e7d32",
  900: "#1b5e20"
};
function c1() {
  return {
    // The colors used to style the text.
    text: {
      // The most important text.
      primary: "rgba(0, 0, 0, 0.87)",
      // Secondary text.
      secondary: "rgba(0, 0, 0, 0.6)",
      // Disabled text have even lower visual prominence.
      disabled: "rgba(0, 0, 0, 0.38)"
    },
    // The color used to divide different elements.
    divider: "rgba(0, 0, 0, 0.12)",
    // The background colors used to style the surfaces.
    // Consistency between these values is important.
    background: {
      paper: Uo.white,
      default: Uo.white
    },
    // The colors used to style the action elements.
    action: {
      // The color of an active action like an icon button.
      active: "rgba(0, 0, 0, 0.54)",
      // The color of an hovered action.
      hover: "rgba(0, 0, 0, 0.04)",
      hoverOpacity: 0.04,
      // The color of a selected action.
      selected: "rgba(0, 0, 0, 0.08)",
      selectedOpacity: 0.08,
      // The color of a disabled action.
      disabled: "rgba(0, 0, 0, 0.26)",
      // The background color of a disabled action.
      disabledBackground: "rgba(0, 0, 0, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(0, 0, 0, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.12
    }
  };
}
const zx = c1();
function f1() {
  return {
    text: {
      primary: Uo.white,
      secondary: "rgba(255, 255, 255, 0.7)",
      disabled: "rgba(255, 255, 255, 0.5)",
      icon: "rgba(255, 255, 255, 0.5)"
    },
    divider: "rgba(255, 255, 255, 0.12)",
    background: {
      paper: "#121212",
      default: "#121212"
    },
    action: {
      active: Uo.white,
      hover: "rgba(255, 255, 255, 0.08)",
      hoverOpacity: 0.08,
      selected: "rgba(255, 255, 255, 0.16)",
      selectedOpacity: 0.16,
      disabled: "rgba(255, 255, 255, 0.3)",
      disabledBackground: "rgba(255, 255, 255, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(255, 255, 255, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.24
    }
  };
}
const M0 = f1();
function z0(a, r, o, l) {
  const u = l.light || l, f = l.dark || l * 1.5;
  a[r] || (a.hasOwnProperty(o) ? a[r] = a[o] : r === "light" ? a.light = Td(a.main, u) : r === "dark" && (a.dark = Ed(a.main, f)));
}
function Ox(a = "light") {
  return a === "dark" ? {
    main: yi[200],
    light: yi[50],
    dark: yi[400]
  } : {
    main: yi[700],
    light: yi[400],
    dark: yi[800]
  };
}
function Bx(a = "light") {
  return a === "dark" ? {
    main: hi[200],
    light: hi[50],
    dark: hi[400]
  } : {
    main: hi[500],
    light: hi[300],
    dark: hi[700]
  };
}
function Dx(a = "light") {
  return a === "dark" ? {
    main: gi[500],
    light: gi[300],
    dark: gi[700]
  } : {
    main: gi[700],
    light: gi[400],
    dark: gi[800]
  };
}
function Nx(a = "light") {
  return a === "dark" ? {
    main: bi[400],
    light: bi[300],
    dark: bi[700]
  } : {
    main: bi[700],
    light: bi[500],
    dark: bi[900]
  };
}
function _x(a = "light") {
  return a === "dark" ? {
    main: vi[400],
    light: vi[300],
    dark: vi[700]
  } : {
    main: vi[800],
    light: vi[500],
    dark: vi[900]
  };
}
function jx(a = "light") {
  return a === "dark" ? {
    main: Ao[400],
    light: Ao[300],
    dark: Ao[700]
  } : {
    main: "#ed6c02",
    // closest to orange[800] that pass 3:1.
    light: Ao[500],
    dark: Ao[900]
  };
}
function Od(a) {
  const {
    mode: r = "light",
    contrastThreshold: o = 3,
    tonalOffset: l = 0.2,
    ...u
  } = a, f = a.primary || Ox(r), d = a.secondary || Bx(r), p = a.error || Dx(r), h = a.info || Nx(r), g = a.success || _x(r), b = a.warning || jx(r);
  function y(C) {
    return K4(C, M0.text.primary) >= o ? M0.text.primary : zx.text.primary;
  }
  const w = ({
    color: C,
    name: M,
    mainShade: B = 500,
    lightShade: $ = 300,
    darkShade: D = 700
  }) => {
    if (C = {
      ...C
    }, !C.main && C[B] && (C.main = C[B]), !C.hasOwnProperty("main"))
      throw new Error(Rr(11, M ? ` (${M})` : "", B));
    if (typeof C.main != "string")
      throw new Error(Rr(12, M ? ` (${M})` : "", JSON.stringify(C.main)));
    return z0(C, "light", $, l), z0(C, "dark", D, l), C.contrastText || (C.contrastText = y(C.main)), C;
  };
  let R;
  return r === "light" ? R = c1() : r === "dark" && (R = f1()), ma({
    // A collection of common colors.
    common: {
      ...Uo
    },
    // prevent mutable object.
    // The palette mode, can be light or dark.
    mode: r,
    // The colors used to represent primary interface elements for a user.
    primary: w({
      color: f,
      name: "primary"
    }),
    // The colors used to represent secondary interface elements for a user.
    secondary: w({
      color: d,
      name: "secondary",
      mainShade: "A400",
      lightShade: "A200",
      darkShade: "A700"
    }),
    // The colors used to represent interface elements that the user should be made aware of.
    error: w({
      color: p,
      name: "error"
    }),
    // The colors used to represent potentially dangerous actions or important messages.
    warning: w({
      color: b,
      name: "warning"
    }),
    // The colors used to present information to the user that is neutral and not necessarily important.
    info: w({
      color: h,
      name: "info"
    }),
    // The colors used to indicate the successful completion of an action that user triggered.
    success: w({
      color: g,
      name: "success"
    }),
    // The grey colors.
    grey: Mx,
    // Used by `getContrastText()` to maximize the contrast between
    // the background and the text.
    contrastThreshold: o,
    // Takes a background color and returns the text color that maximizes the contrast.
    getContrastText: y,
    // Generate a rich color object.
    augmentColor: w,
    // Used by the functions below to shift a color's luminance by approximately
    // two indexes within its tonal palette.
    // E.g., shift from Red 500 to Red 300 or Red 700.
    tonalOffset: l,
    // The light and dark mode object.
    ...R
  }, u);
}
function Lx(a) {
  const r = {};
  return Object.entries(a).forEach((l) => {
    const [u, f] = l;
    typeof f == "object" && (r[u] = `${f.fontStyle ? `${f.fontStyle} ` : ""}${f.fontVariant ? `${f.fontVariant} ` : ""}${f.fontWeight ? `${f.fontWeight} ` : ""}${f.fontStretch ? `${f.fontStretch} ` : ""}${f.fontSize || ""}${f.lineHeight ? `/${f.lineHeight} ` : ""}${f.fontFamily || ""}`);
  }), r;
}
function qx(a, r) {
  return {
    toolbar: {
      minHeight: 56,
      [a.up("xs")]: {
        "@media (orientation: landscape)": {
          minHeight: 48
        }
      },
      [a.up("sm")]: {
        minHeight: 64
      }
    },
    ...r
  };
}
function Ux(a) {
  return Math.round(a * 1e5) / 1e5;
}
const O0 = {
  textTransform: "uppercase"
}, B0 = '"Roboto", "Helvetica", "Arial", sans-serif';
function d1(a, r) {
  const {
    fontFamily: o = B0,
    // The default font size of the Material Specification.
    fontSize: l = 14,
    // px
    fontWeightLight: u = 300,
    fontWeightRegular: f = 400,
    fontWeightMedium: d = 500,
    fontWeightBold: p = 700,
    // Tell MUI what's the font-size on the html element.
    // 16px is the default font-size used by browsers.
    htmlFontSize: h = 16,
    // Apply the CSS properties to all the variants.
    allVariants: g,
    pxToRem: b,
    ...y
  } = typeof r == "function" ? r(a) : r, w = l / 14, R = b || ((M) => `${M / h * w}rem`), E = (M, B, $, D, j) => ({
    fontFamily: o,
    fontWeight: M,
    fontSize: R(B),
    // Unitless following https://meyerweb.com/eric/thoughts/2006/02/08/unitless-line-heights/
    lineHeight: $,
    // The letter spacing was designed for the Roboto font-family. Using the same letter-spacing
    // across font-families can cause issues with the kerning.
    ...o === B0 ? {
      letterSpacing: `${Ux(D / B)}em`
    } : {},
    ...j,
    ...g
  }), C = {
    h1: E(u, 96, 1.167, -1.5),
    h2: E(u, 60, 1.2, -0.5),
    h3: E(f, 48, 1.167, 0),
    h4: E(f, 34, 1.235, 0.25),
    h5: E(f, 24, 1.334, 0),
    h6: E(d, 20, 1.6, 0.15),
    subtitle1: E(f, 16, 1.75, 0.15),
    subtitle2: E(d, 14, 1.57, 0.1),
    body1: E(f, 16, 1.5, 0.15),
    body2: E(f, 14, 1.43, 0.15),
    button: E(d, 14, 1.75, 0.4, O0),
    caption: E(f, 12, 1.66, 0.4),
    overline: E(f, 12, 2.66, 1, O0),
    // TODO v6: Remove handling of 'inherit' variant from the theme as it is already handled in Material UI's Typography component. Also, remember to remove the associated types.
    inherit: {
      fontFamily: "inherit",
      fontWeight: "inherit",
      fontSize: "inherit",
      lineHeight: "inherit",
      letterSpacing: "inherit"
    }
  };
  return ma({
    htmlFontSize: h,
    pxToRem: R,
    fontFamily: o,
    fontSize: l,
    fontWeightLight: u,
    fontWeightRegular: f,
    fontWeightMedium: d,
    fontWeightBold: p,
    ...C
  }, y, {
    clone: !1
    // No need to clone deep
  });
}
const Hx = 0.2, $x = 0.14, Gx = 0.12;
function pt(...a) {
  return [`${a[0]}px ${a[1]}px ${a[2]}px ${a[3]}px rgba(0,0,0,${Hx})`, `${a[4]}px ${a[5]}px ${a[6]}px ${a[7]}px rgba(0,0,0,${$x})`, `${a[8]}px ${a[9]}px ${a[10]}px ${a[11]}px rgba(0,0,0,${Gx})`].join(",");
}
const Yx = ["none", pt(0, 2, 1, -1, 0, 1, 1, 0, 0, 1, 3, 0), pt(0, 3, 1, -2, 0, 2, 2, 0, 0, 1, 5, 0), pt(0, 3, 3, -2, 0, 3, 4, 0, 0, 1, 8, 0), pt(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0), pt(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0), pt(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0), pt(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1), pt(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2), pt(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2), pt(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3), pt(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3), pt(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4), pt(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4), pt(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4), pt(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5), pt(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5), pt(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5), pt(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6), pt(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6), pt(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7), pt(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7), pt(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7), pt(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8), pt(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8)], Px = {
  // This is the most common easing curve.
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  // Objects enter the screen at full velocity from off-screen and
  // slowly decelerate to a resting point.
  easeOut: "cubic-bezier(0.0, 0, 0.2, 1)",
  // Objects leave the screen at full velocity. They do not decelerate when off-screen.
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  // The sharp curve is used by objects that may return to the screen at any time.
  sharp: "cubic-bezier(0.4, 0, 0.6, 1)"
}, Vx = {
  shortest: 150,
  shorter: 200,
  short: 250,
  // most basic recommended timing
  standard: 300,
  // this is to be used in complex animations
  complex: 375,
  // recommended when something is entering screen
  enteringScreen: 225,
  // recommended when something is leaving screen
  leavingScreen: 195
};
function D0(a) {
  return `${Math.round(a)}ms`;
}
function Kx(a) {
  if (!a)
    return 0;
  const r = a / 36;
  return Math.min(Math.round((4 + 15 * r ** 0.25 + r / 5) * 10), 3e3);
}
function Fx(a) {
  const r = {
    ...Px,
    ...a.easing
  }, o = {
    ...Vx,
    ...a.duration
  };
  return {
    getAutoHeightDuration: Kx,
    create: (u = ["all"], f = {}) => {
      const {
        duration: d = o.standard,
        easing: p = r.easeInOut,
        delay: h = 0,
        ...g
      } = f;
      return (Array.isArray(u) ? u : [u]).map((b) => `${b} ${typeof d == "string" ? d : D0(d)} ${p} ${typeof h == "string" ? h : D0(h)}`).join(",");
    },
    ...a,
    easing: r,
    duration: o
  };
}
const Ix = {
  mobileStepper: 1e3,
  fab: 1050,
  speedDial: 1050,
  appBar: 1100,
  drawer: 1200,
  modal: 1300,
  snackbar: 1400,
  tooltip: 1500
};
function Xx(a) {
  return Fa(a) || typeof a > "u" || typeof a == "string" || typeof a == "boolean" || typeof a == "number" || Array.isArray(a);
}
function p1(a = {}) {
  const r = {
    ...a
  };
  function o(l) {
    const u = Object.entries(l);
    for (let f = 0; f < u.length; f++) {
      const [d, p] = u[f];
      !Xx(p) || d.startsWith("unstable_") ? delete l[d] : Fa(p) && (l[d] = {
        ...p
      }, o(l[d]));
    }
  }
  return o(r), `import { unstable_createBreakpoints as createBreakpoints, createTransitions } from '@mui/material/styles';

const theme = ${JSON.stringify(r, null, 2)};

theme.breakpoints = createBreakpoints(theme.breakpoints || {});
theme.transitions = createTransitions(theme.transitions || {});

export default theme;`;
}
function Pf(a = {}, ...r) {
  const {
    breakpoints: o,
    mixins: l = {},
    spacing: u,
    palette: f = {},
    transitions: d = {},
    typography: p = {},
    shape: h,
    ...g
  } = a;
  if (a.vars && // The error should throw only for the root theme creation because user is not allowed to use a custom node `vars`.
  // `generateThemeVars` is the closest identifier for checking that the `options` is a result of `createTheme` with CSS variables so that user can create new theme for nested ThemeProvider.
  a.generateThemeVars === void 0)
    throw new Error(Rr(20));
  const b = Od(f), y = xd(a);
  let w = ma(y, {
    mixins: qx(y.breakpoints, l),
    palette: b,
    // Don't use [...shadows] until you've verified its transpiled code is not invoking the iterator protocol.
    shadows: Yx.slice(),
    typography: d1(b, p),
    transitions: Fx(d),
    zIndex: {
      ...Ix
    }
  });
  return w = ma(w, g), w = r.reduce((R, E) => ma(R, E), w), w.unstable_sxConfig = {
    ...Qo,
    ...g == null ? void 0 : g.unstable_sxConfig
  }, w.unstable_sx = function(E) {
    return Jn({
      sx: E,
      theme: this
    });
  }, w.toRuntimeSource = p1, w;
}
function Vf(a) {
  let r;
  return a < 1 ? r = 5.11916 * a ** 2 : r = 4.5 * Math.log(a + 1) + 2, Math.round(r * 10) / 1e3;
}
const Qx = [...Array(25)].map((a, r) => {
  if (r === 0)
    return "none";
  const o = Vf(r);
  return `linear-gradient(rgba(255 255 255 / ${o}), rgba(255 255 255 / ${o}))`;
});
function m1(a) {
  return {
    inputPlaceholder: a === "dark" ? 0.5 : 0.42,
    inputUnderline: a === "dark" ? 0.7 : 0.42,
    switchTrackDisabled: a === "dark" ? 0.2 : 0.12,
    switchTrack: a === "dark" ? 0.3 : 0.38
  };
}
function h1(a) {
  return a === "dark" ? Qx : [];
}
function Zx(a) {
  const {
    palette: r = {
      mode: "light"
    },
    // need to cast to avoid module augmentation test
    opacity: o,
    overlays: l,
    ...u
  } = a, f = Od(r);
  return {
    palette: f,
    opacity: {
      ...m1(f.mode),
      ...o
    },
    overlays: l || h1(f.mode),
    ...u
  };
}
function Wx(a) {
  var r;
  return !!a[0].match(/(cssVarPrefix|colorSchemeSelector|modularCssLayers|rootSelector|typography|mixins|breakpoints|direction|transitions)/) || !!a[0].match(/sxConfig$/) || // ends with sxConfig
  a[0] === "palette" && !!((r = a[1]) != null && r.match(/(mode|contrastThreshold|tonalOffset)/));
}
const Jx = (a) => [...[...Array(25)].map((r, o) => `--${a ? `${a}-` : ""}overlays-${o}`), `--${a ? `${a}-` : ""}palette-AppBar-darkBg`, `--${a ? `${a}-` : ""}palette-AppBar-darkColor`], e6 = (a) => (r, o) => {
  const l = a.rootSelector || ":root", u = a.colorSchemeSelector;
  let f = u;
  if (u === "class" && (f = ".%s"), u === "data" && (f = "[data-%s]"), u != null && u.startsWith("data-") && !u.includes("%s") && (f = `[${u}="%s"]`), a.defaultColorScheme === r) {
    if (r === "dark") {
      const d = {};
      return Jx(a.cssVarPrefix).forEach((p) => {
        d[p] = o[p], delete o[p];
      }), f === "media" ? {
        [l]: o,
        "@media (prefers-color-scheme: dark)": {
          [l]: d
        }
      } : f ? {
        [f.replace("%s", r)]: d,
        [`${l}, ${f.replace("%s", r)}`]: o
      } : {
        [l]: {
          ...o,
          ...d
        }
      };
    }
    if (f && f !== "media")
      return `${l}, ${f.replace("%s", String(r))}`;
  } else if (r) {
    if (f === "media")
      return {
        [`@media (prefers-color-scheme: ${String(r)})`]: {
          [l]: o
        }
      };
    if (f)
      return f.replace("%s", String(r));
  }
  return l;
};
function t6(a, r) {
  r.forEach((o) => {
    a[o] || (a[o] = {});
  });
}
function I(a, r, o) {
  !a[r] && o && (a[r] = o);
}
function zo(a) {
  return typeof a != "string" || !a.startsWith("hsl") ? a : t1(a);
}
function Sn(a, r) {
  `${r}Channel` in a || (a[`${r}Channel`] = Mo(zo(a[r])));
}
function a6(a) {
  return typeof a == "number" ? `${a}px` : typeof a == "string" || typeof a == "function" || Array.isArray(a) ? a : "8px";
}
const Pa = (a) => {
  try {
    return a();
  } catch {
  }
}, n6 = (a = "mui") => Ex(a);
function Mf(a, r, o, l) {
  if (!r)
    return;
  r = r === !0 ? {} : r;
  const u = l === "dark" ? "dark" : "light";
  if (!o) {
    a[l] = Zx({
      ...r,
      palette: {
        mode: u,
        ...r == null ? void 0 : r.palette
      }
    });
    return;
  }
  const {
    palette: f,
    ...d
  } = Pf({
    ...o,
    palette: {
      mode: u,
      ...r == null ? void 0 : r.palette
    }
  });
  return a[l] = {
    ...r,
    palette: f,
    opacity: {
      ...m1(u),
      ...r == null ? void 0 : r.opacity
    },
    overlays: (r == null ? void 0 : r.overlays) || h1(u)
  }, d;
}
function r6(a = {}, ...r) {
  const {
    colorSchemes: o = {
      light: !0
    },
    defaultColorScheme: l,
    disableCssColorScheme: u = !1,
    cssVarPrefix: f = "mui",
    shouldSkipGeneratingVar: d = Wx,
    colorSchemeSelector: p = o.light && o.dark ? "media" : void 0,
    rootSelector: h = ":root",
    ...g
  } = a, b = Object.keys(o)[0], y = l || (o.light && b !== "light" ? "light" : b), w = n6(f), {
    [y]: R,
    light: E,
    dark: C,
    ...M
  } = o, B = {
    ...M
  };
  let $ = R;
  if ((y === "dark" && !("dark" in o) || y === "light" && !("light" in o)) && ($ = !0), !$)
    throw new Error(Rr(21, y));
  const D = Mf(B, $, g, y);
  E && !B.light && Mf(B, E, void 0, "light"), C && !B.dark && Mf(B, C, void 0, "dark");
  let j = {
    defaultColorScheme: y,
    ...D,
    cssVarPrefix: f,
    colorSchemeSelector: p,
    rootSelector: h,
    getCssVar: w,
    colorSchemes: B,
    font: {
      ...Lx(D.typography),
      ...D.font
    },
    spacing: a6(g.spacing)
  };
  Object.keys(j.colorSchemes).forEach((te) => {
    const x = j.colorSchemes[te].palette, K = (ne) => {
      const ee = ne.split("-"), ue = ee[1], re = ee[2];
      return w(ne, x[ue][re]);
    };
    if (x.mode === "light" && (I(x.common, "background", "#fff"), I(x.common, "onBackground", "#000")), x.mode === "dark" && (I(x.common, "background", "#000"), I(x.common, "onBackground", "#fff")), t6(x, ["Alert", "AppBar", "Avatar", "Button", "Chip", "FilledInput", "LinearProgress", "Skeleton", "Slider", "SnackbarContent", "SpeedDialAction", "StepConnector", "StepContent", "Switch", "TableCell", "Tooltip"]), x.mode === "light") {
      I(x.Alert, "errorColor", nt(x.error.light, 0.6)), I(x.Alert, "infoColor", nt(x.info.light, 0.6)), I(x.Alert, "successColor", nt(x.success.light, 0.6)), I(x.Alert, "warningColor", nt(x.warning.light, 0.6)), I(x.Alert, "errorFilledBg", K("palette-error-main")), I(x.Alert, "infoFilledBg", K("palette-info-main")), I(x.Alert, "successFilledBg", K("palette-success-main")), I(x.Alert, "warningFilledBg", K("palette-warning-main")), I(x.Alert, "errorFilledColor", Pa(() => x.getContrastText(x.error.main))), I(x.Alert, "infoFilledColor", Pa(() => x.getContrastText(x.info.main))), I(x.Alert, "successFilledColor", Pa(() => x.getContrastText(x.success.main))), I(x.Alert, "warningFilledColor", Pa(() => x.getContrastText(x.warning.main))), I(x.Alert, "errorStandardBg", rt(x.error.light, 0.9)), I(x.Alert, "infoStandardBg", rt(x.info.light, 0.9)), I(x.Alert, "successStandardBg", rt(x.success.light, 0.9)), I(x.Alert, "warningStandardBg", rt(x.warning.light, 0.9)), I(x.Alert, "errorIconColor", K("palette-error-main")), I(x.Alert, "infoIconColor", K("palette-info-main")), I(x.Alert, "successIconColor", K("palette-success-main")), I(x.Alert, "warningIconColor", K("palette-warning-main")), I(x.AppBar, "defaultBg", K("palette-grey-100")), I(x.Avatar, "defaultBg", K("palette-grey-400")), I(x.Button, "inheritContainedBg", K("palette-grey-300")), I(x.Button, "inheritContainedHoverBg", K("palette-grey-A100")), I(x.Chip, "defaultBorder", K("palette-grey-400")), I(x.Chip, "defaultAvatarColor", K("palette-grey-700")), I(x.Chip, "defaultIconColor", K("palette-grey-700")), I(x.FilledInput, "bg", "rgba(0, 0, 0, 0.06)"), I(x.FilledInput, "hoverBg", "rgba(0, 0, 0, 0.09)"), I(x.FilledInput, "disabledBg", "rgba(0, 0, 0, 0.12)"), I(x.LinearProgress, "primaryBg", rt(x.primary.main, 0.62)), I(x.LinearProgress, "secondaryBg", rt(x.secondary.main, 0.62)), I(x.LinearProgress, "errorBg", rt(x.error.main, 0.62)), I(x.LinearProgress, "infoBg", rt(x.info.main, 0.62)), I(x.LinearProgress, "successBg", rt(x.success.main, 0.62)), I(x.LinearProgress, "warningBg", rt(x.warning.main, 0.62)), I(x.Skeleton, "bg", `rgba(${K("palette-text-primaryChannel")} / 0.11)`), I(x.Slider, "primaryTrack", rt(x.primary.main, 0.62)), I(x.Slider, "secondaryTrack", rt(x.secondary.main, 0.62)), I(x.Slider, "errorTrack", rt(x.error.main, 0.62)), I(x.Slider, "infoTrack", rt(x.info.main, 0.62)), I(x.Slider, "successTrack", rt(x.success.main, 0.62)), I(x.Slider, "warningTrack", rt(x.warning.main, 0.62));
      const ne = ms(x.background.default, 0.8);
      I(x.SnackbarContent, "bg", ne), I(x.SnackbarContent, "color", Pa(() => x.getContrastText(ne))), I(x.SpeedDialAction, "fabHoverBg", ms(x.background.paper, 0.15)), I(x.StepConnector, "border", K("palette-grey-400")), I(x.StepContent, "border", K("palette-grey-400")), I(x.Switch, "defaultColor", K("palette-common-white")), I(x.Switch, "defaultDisabledColor", K("palette-grey-100")), I(x.Switch, "primaryDisabledColor", rt(x.primary.main, 0.62)), I(x.Switch, "secondaryDisabledColor", rt(x.secondary.main, 0.62)), I(x.Switch, "errorDisabledColor", rt(x.error.main, 0.62)), I(x.Switch, "infoDisabledColor", rt(x.info.main, 0.62)), I(x.Switch, "successDisabledColor", rt(x.success.main, 0.62)), I(x.Switch, "warningDisabledColor", rt(x.warning.main, 0.62)), I(x.TableCell, "border", rt(ps(x.divider, 1), 0.88)), I(x.Tooltip, "bg", ps(x.grey[700], 0.92));
    }
    if (x.mode === "dark") {
      I(x.Alert, "errorColor", rt(x.error.light, 0.6)), I(x.Alert, "infoColor", rt(x.info.light, 0.6)), I(x.Alert, "successColor", rt(x.success.light, 0.6)), I(x.Alert, "warningColor", rt(x.warning.light, 0.6)), I(x.Alert, "errorFilledBg", K("palette-error-dark")), I(x.Alert, "infoFilledBg", K("palette-info-dark")), I(x.Alert, "successFilledBg", K("palette-success-dark")), I(x.Alert, "warningFilledBg", K("palette-warning-dark")), I(x.Alert, "errorFilledColor", Pa(() => x.getContrastText(x.error.dark))), I(x.Alert, "infoFilledColor", Pa(() => x.getContrastText(x.info.dark))), I(x.Alert, "successFilledColor", Pa(() => x.getContrastText(x.success.dark))), I(x.Alert, "warningFilledColor", Pa(() => x.getContrastText(x.warning.dark))), I(x.Alert, "errorStandardBg", nt(x.error.light, 0.9)), I(x.Alert, "infoStandardBg", nt(x.info.light, 0.9)), I(x.Alert, "successStandardBg", nt(x.success.light, 0.9)), I(x.Alert, "warningStandardBg", nt(x.warning.light, 0.9)), I(x.Alert, "errorIconColor", K("palette-error-main")), I(x.Alert, "infoIconColor", K("palette-info-main")), I(x.Alert, "successIconColor", K("palette-success-main")), I(x.Alert, "warningIconColor", K("palette-warning-main")), I(x.AppBar, "defaultBg", K("palette-grey-900")), I(x.AppBar, "darkBg", K("palette-background-paper")), I(x.AppBar, "darkColor", K("palette-text-primary")), I(x.Avatar, "defaultBg", K("palette-grey-600")), I(x.Button, "inheritContainedBg", K("palette-grey-800")), I(x.Button, "inheritContainedHoverBg", K("palette-grey-700")), I(x.Chip, "defaultBorder", K("palette-grey-700")), I(x.Chip, "defaultAvatarColor", K("palette-grey-300")), I(x.Chip, "defaultIconColor", K("palette-grey-300")), I(x.FilledInput, "bg", "rgba(255, 255, 255, 0.09)"), I(x.FilledInput, "hoverBg", "rgba(255, 255, 255, 0.13)"), I(x.FilledInput, "disabledBg", "rgba(255, 255, 255, 0.12)"), I(x.LinearProgress, "primaryBg", nt(x.primary.main, 0.5)), I(x.LinearProgress, "secondaryBg", nt(x.secondary.main, 0.5)), I(x.LinearProgress, "errorBg", nt(x.error.main, 0.5)), I(x.LinearProgress, "infoBg", nt(x.info.main, 0.5)), I(x.LinearProgress, "successBg", nt(x.success.main, 0.5)), I(x.LinearProgress, "warningBg", nt(x.warning.main, 0.5)), I(x.Skeleton, "bg", `rgba(${K("palette-text-primaryChannel")} / 0.13)`), I(x.Slider, "primaryTrack", nt(x.primary.main, 0.5)), I(x.Slider, "secondaryTrack", nt(x.secondary.main, 0.5)), I(x.Slider, "errorTrack", nt(x.error.main, 0.5)), I(x.Slider, "infoTrack", nt(x.info.main, 0.5)), I(x.Slider, "successTrack", nt(x.success.main, 0.5)), I(x.Slider, "warningTrack", nt(x.warning.main, 0.5));
      const ne = ms(x.background.default, 0.98);
      I(x.SnackbarContent, "bg", ne), I(x.SnackbarContent, "color", Pa(() => x.getContrastText(ne))), I(x.SpeedDialAction, "fabHoverBg", ms(x.background.paper, 0.15)), I(x.StepConnector, "border", K("palette-grey-600")), I(x.StepContent, "border", K("palette-grey-600")), I(x.Switch, "defaultColor", K("palette-grey-300")), I(x.Switch, "defaultDisabledColor", K("palette-grey-600")), I(x.Switch, "primaryDisabledColor", nt(x.primary.main, 0.55)), I(x.Switch, "secondaryDisabledColor", nt(x.secondary.main, 0.55)), I(x.Switch, "errorDisabledColor", nt(x.error.main, 0.55)), I(x.Switch, "infoDisabledColor", nt(x.info.main, 0.55)), I(x.Switch, "successDisabledColor", nt(x.success.main, 0.55)), I(x.Switch, "warningDisabledColor", nt(x.warning.main, 0.55)), I(x.TableCell, "border", nt(ps(x.divider, 1), 0.68)), I(x.Tooltip, "bg", ps(x.grey[700], 0.92));
    }
    Sn(x.background, "default"), Sn(x.background, "paper"), Sn(x.common, "background"), Sn(x.common, "onBackground"), Sn(x, "divider"), Object.keys(x).forEach((ne) => {
      const ee = x[ne];
      ne !== "tonalOffset" && ee && typeof ee == "object" && (ee.main && I(x[ne], "mainChannel", Mo(zo(ee.main))), ee.light && I(x[ne], "lightChannel", Mo(zo(ee.light))), ee.dark && I(x[ne], "darkChannel", Mo(zo(ee.dark))), ee.contrastText && I(x[ne], "contrastTextChannel", Mo(zo(ee.contrastText))), ne === "text" && (Sn(x[ne], "primary"), Sn(x[ne], "secondary")), ne === "action" && (ee.active && Sn(x[ne], "active"), ee.selected && Sn(x[ne], "selected")));
    });
  }), j = r.reduce((te, x) => ma(te, x), j);
  const z = {
    prefix: f,
    disableCssColorScheme: u,
    shouldSkipGeneratingVar: d,
    getSelector: e6(j)
  }, {
    vars: G,
    generateThemeVars: H,
    generateStyleSheets: J
  } = Ax(j, z);
  return j.vars = G, Object.entries(j.colorSchemes[j.defaultColorScheme]).forEach(([te, x]) => {
    j[te] = x;
  }), j.generateThemeVars = H, j.generateStyleSheets = J, j.generateSpacing = function() {
    return vd(g.spacing, bd(this));
  }, j.getColorSchemeSelector = kx(p), j.spacing = j.generateSpacing(), j.shouldSkipGeneratingVar = d, j.unstable_sxConfig = {
    ...Qo,
    ...g == null ? void 0 : g.unstable_sxConfig
  }, j.unstable_sx = function(x) {
    return Jn({
      sx: x,
      theme: this
    });
  }, j.toRuntimeSource = p1, j;
}
function N0(a, r, o) {
  a.colorSchemes && o && (a.colorSchemes[r] = {
    ...o !== !0 && o,
    palette: Od({
      ...o === !0 ? {} : o.palette,
      mode: r
    })
    // cast type to skip module augmentation test
  });
}
function Ho(a = {}, ...r) {
  const {
    palette: o,
    cssVariables: l = !1,
    colorSchemes: u = o ? void 0 : {
      light: !0
    },
    defaultColorScheme: f = o == null ? void 0 : o.mode,
    ...d
  } = a, p = f || "light", h = u == null ? void 0 : u[p], g = {
    ...u,
    ...o ? {
      [p]: {
        ...typeof h != "boolean" && h,
        palette: o
      }
    } : void 0
  };
  if (l === !1) {
    if (!("colorSchemes" in a))
      return Pf(a, ...r);
    let b = o;
    "palette" in a || g[p] && (g[p] !== !0 ? b = g[p].palette : p === "dark" && (b = {
      mode: "dark"
    }));
    const y = Pf({
      ...a,
      palette: b
    }, ...r);
    return y.defaultColorScheme = p, y.colorSchemes = g, y.palette.mode === "light" && (y.colorSchemes.light = {
      ...g.light !== !0 && g.light,
      palette: y.palette
    }, N0(y, "dark", g.dark)), y.palette.mode === "dark" && (y.colorSchemes.dark = {
      ...g.dark !== !0 && g.dark,
      palette: y.palette
    }, N0(y, "light", g.light)), y;
  }
  return !o && !("light" in g) && p === "light" && (g.light = !0), r6({
    ...d,
    colorSchemes: g,
    defaultColorScheme: p,
    ...typeof l != "boolean" && l
  }, ...r);
}
const g1 = Ho();
function Zo() {
  const a = Cd(g1);
  return a[Qa] || a;
}
function i6(a) {
  return a !== "ownerState" && a !== "theme" && a !== "sx" && a !== "as";
}
const Zs = (a) => i6(a) && a !== "classes", it = N4({
  themeId: Qa,
  defaultTheme: g1,
  rootShouldForwardProp: Zs
});
function o6({
  theme: a,
  ...r
}) {
  const o = Qa in a ? a[Qa] : void 0;
  return /* @__PURE__ */ T.jsx(s1, {
    ...r,
    themeId: o ? Qa : void 0,
    theme: o || a
  });
}
const hs = {
  colorSchemeStorageKey: "mui-color-scheme",
  defaultLightColorScheme: "light",
  defaultDarkColorScheme: "dark",
  modeStorageKey: "mui-mode"
}, {
  CssVarsProvider: l6
} = wx({
  themeId: Qa,
  // @ts-ignore ignore module augmentation tests
  theme: () => Ho({
    cssVariables: !0
  }),
  colorSchemeStorageKey: hs.colorSchemeStorageKey,
  modeStorageKey: hs.modeStorageKey,
  defaultColorScheme: {
    light: hs.defaultLightColorScheme,
    dark: hs.defaultDarkColorScheme
  },
  resolveTheme: (a) => {
    const r = {
      ...a,
      typography: d1(a.palette, a.typography)
    };
    return r.unstable_sx = function(l) {
      return Jn({
        sx: l,
        theme: this
      });
    }, r;
  }
}), s6 = l6;
function u6({
  theme: a,
  ...r
}) {
  const o = S.useMemo(() => {
    if (typeof a == "function")
      return a;
    const l = Qa in a ? a[Qa] : a;
    return "colorSchemes" in l ? null : "vars" in l ? a : {
      ...a,
      vars: null
    };
  }, [a]);
  return o ? /* @__PURE__ */ T.jsx(o6, {
    theme: o,
    ...r
  }) : /* @__PURE__ */ T.jsx(s6, {
    theme: a,
    ...r
  });
}
var zf = { exports: {} }, ko = {}, Of = { exports: {} }, Bf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var _0;
function c6() {
  return _0 || (_0 = 1, (function(a) {
    function r(N, Q) {
      var ae = N.length;
      N.push(Q);
      e: for (; 0 < ae; ) {
        var ce = ae - 1 >>> 1, Te = N[ce];
        if (0 < u(Te, Q))
          N[ce] = Q, N[ae] = Te, ae = ce;
        else break e;
      }
    }
    function o(N) {
      return N.length === 0 ? null : N[0];
    }
    function l(N) {
      if (N.length === 0) return null;
      var Q = N[0], ae = N.pop();
      if (ae !== Q) {
        N[0] = ae;
        e: for (var ce = 0, Te = N.length, A = Te >>> 1; ce < A; ) {
          var P = 2 * (ce + 1) - 1, ie = N[P], oe = P + 1, be = N[oe];
          if (0 > u(ie, ae))
            oe < Te && 0 > u(be, ie) ? (N[ce] = be, N[oe] = ae, ce = oe) : (N[ce] = ie, N[P] = ae, ce = P);
          else if (oe < Te && 0 > u(be, ae))
            N[ce] = be, N[oe] = ae, ce = oe;
          else break e;
        }
      }
      return Q;
    }
    function u(N, Q) {
      var ae = N.sortIndex - Q.sortIndex;
      return ae !== 0 ? ae : N.id - Q.id;
    }
    if (a.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      a.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, p = d.now();
      a.unstable_now = function() {
        return d.now() - p;
      };
    }
    var h = [], g = [], b = 1, y = null, w = 3, R = !1, E = !1, C = !1, M = !1, B = typeof setTimeout == "function" ? setTimeout : null, $ = typeof clearTimeout == "function" ? clearTimeout : null, D = typeof setImmediate < "u" ? setImmediate : null;
    function j(N) {
      for (var Q = o(g); Q !== null; ) {
        if (Q.callback === null) l(g);
        else if (Q.startTime <= N)
          l(g), Q.sortIndex = Q.expirationTime, r(h, Q);
        else break;
        Q = o(g);
      }
    }
    function z(N) {
      if (C = !1, j(N), !E)
        if (o(h) !== null)
          E = !0, G || (G = !0, ne());
        else {
          var Q = o(g);
          Q !== null && re(z, Q.startTime - N);
        }
    }
    var G = !1, H = -1, J = 5, te = -1;
    function x() {
      return M ? !0 : !(a.unstable_now() - te < J);
    }
    function K() {
      if (M = !1, G) {
        var N = a.unstable_now();
        te = N;
        var Q = !0;
        try {
          e: {
            E = !1, C && (C = !1, $(H), H = -1), R = !0;
            var ae = w;
            try {
              t: {
                for (j(N), y = o(h); y !== null && !(y.expirationTime > N && x()); ) {
                  var ce = y.callback;
                  if (typeof ce == "function") {
                    y.callback = null, w = y.priorityLevel;
                    var Te = ce(
                      y.expirationTime <= N
                    );
                    if (N = a.unstable_now(), typeof Te == "function") {
                      y.callback = Te, j(N), Q = !0;
                      break t;
                    }
                    y === o(h) && l(h), j(N);
                  } else l(h);
                  y = o(h);
                }
                if (y !== null) Q = !0;
                else {
                  var A = o(g);
                  A !== null && re(
                    z,
                    A.startTime - N
                  ), Q = !1;
                }
              }
              break e;
            } finally {
              y = null, w = ae, R = !1;
            }
            Q = void 0;
          }
        } finally {
          Q ? ne() : G = !1;
        }
      }
    }
    var ne;
    if (typeof D == "function")
      ne = function() {
        D(K);
      };
    else if (typeof MessageChannel < "u") {
      var ee = new MessageChannel(), ue = ee.port2;
      ee.port1.onmessage = K, ne = function() {
        ue.postMessage(null);
      };
    } else
      ne = function() {
        B(K, 0);
      };
    function re(N, Q) {
      H = B(function() {
        N(a.unstable_now());
      }, Q);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(N) {
      N.callback = null;
    }, a.unstable_forceFrameRate = function(N) {
      0 > N || 125 < N ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : J = 0 < N ? Math.floor(1e3 / N) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return w;
    }, a.unstable_next = function(N) {
      switch (w) {
        case 1:
        case 2:
        case 3:
          var Q = 3;
          break;
        default:
          Q = w;
      }
      var ae = w;
      w = Q;
      try {
        return N();
      } finally {
        w = ae;
      }
    }, a.unstable_requestPaint = function() {
      M = !0;
    }, a.unstable_runWithPriority = function(N, Q) {
      switch (N) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          N = 3;
      }
      var ae = w;
      w = N;
      try {
        return Q();
      } finally {
        w = ae;
      }
    }, a.unstable_scheduleCallback = function(N, Q, ae) {
      var ce = a.unstable_now();
      switch (typeof ae == "object" && ae !== null ? (ae = ae.delay, ae = typeof ae == "number" && 0 < ae ? ce + ae : ce) : ae = ce, N) {
        case 1:
          var Te = -1;
          break;
        case 2:
          Te = 250;
          break;
        case 5:
          Te = 1073741823;
          break;
        case 4:
          Te = 1e4;
          break;
        default:
          Te = 5e3;
      }
      return Te = ae + Te, N = {
        id: b++,
        callback: Q,
        priorityLevel: N,
        startTime: ae,
        expirationTime: Te,
        sortIndex: -1
      }, ae > ce ? (N.sortIndex = ae, r(g, N), o(h) === null && N === o(g) && (C ? ($(H), H = -1) : C = !0, re(z, ae - ce))) : (N.sortIndex = Te, r(h, N), E || R || (E = !0, G || (G = !0, ne()))), N;
    }, a.unstable_shouldYield = x, a.unstable_wrapCallback = function(N) {
      var Q = w;
      return function() {
        var ae = w;
        w = Q;
        try {
          return N.apply(this, arguments);
        } finally {
          w = ae;
        }
      };
    };
  })(Bf)), Bf;
}
var j0;
function f6() {
  return j0 || (j0 = 1, Of.exports = c6()), Of.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var L0;
function d6() {
  if (L0) return ko;
  L0 = 1;
  var a = f6(), r = Jf(), o = Ty();
  function l(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function d(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function h(e) {
    if (f(e) !== e)
      throw Error(l(188));
  }
  function g(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(l(188));
      return t !== e ? null : e;
    }
    for (var n = e, i = t; ; ) {
      var s = n.return;
      if (s === null) break;
      var c = s.alternate;
      if (c === null) {
        if (i = s.return, i !== null) {
          n = i;
          continue;
        }
        break;
      }
      if (s.child === c.child) {
        for (c = s.child; c; ) {
          if (c === n) return h(s), e;
          if (c === i) return h(s), t;
          c = c.sibling;
        }
        throw Error(l(188));
      }
      if (n.return !== i.return) n = s, i = c;
      else {
        for (var m = !1, v = s.child; v; ) {
          if (v === n) {
            m = !0, n = s, i = c;
            break;
          }
          if (v === i) {
            m = !0, i = s, n = c;
            break;
          }
          v = v.sibling;
        }
        if (!m) {
          for (v = c.child; v; ) {
            if (v === n) {
              m = !0, n = c, i = s;
              break;
            }
            if (v === i) {
              m = !0, i = c, n = s;
              break;
            }
            v = v.sibling;
          }
          if (!m) throw Error(l(189));
        }
      }
      if (n.alternate !== i) throw Error(l(190));
    }
    if (n.tag !== 3) throw Error(l(188));
    return n.stateNode.current === n ? e : t;
  }
  function b(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = b(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var y = Object.assign, w = Symbol.for("react.element"), R = Symbol.for("react.transitional.element"), E = Symbol.for("react.portal"), C = Symbol.for("react.fragment"), M = Symbol.for("react.strict_mode"), B = Symbol.for("react.profiler"), $ = Symbol.for("react.consumer"), D = Symbol.for("react.context"), j = Symbol.for("react.forward_ref"), z = Symbol.for("react.suspense"), G = Symbol.for("react.suspense_list"), H = Symbol.for("react.memo"), J = Symbol.for("react.lazy"), te = Symbol.for("react.activity"), x = Symbol.for("react.memo_cache_sentinel"), K = Symbol.iterator;
  function ne(e) {
    return e === null || typeof e != "object" ? null : (e = K && e[K] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ee = Symbol.for("react.client.reference");
  function ue(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ee ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case C:
        return "Fragment";
      case B:
        return "Profiler";
      case M:
        return "StrictMode";
      case z:
        return "Suspense";
      case G:
        return "SuspenseList";
      case te:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case E:
          return "Portal";
        case D:
          return e.displayName || "Context";
        case $:
          return (e._context.displayName || "Context") + ".Consumer";
        case j:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case H:
          return t = e.displayName || null, t !== null ? t : ue(e.type) || "Memo";
        case J:
          t = e._payload, e = e._init;
          try {
            return ue(e(t));
          } catch {
          }
      }
    return null;
  }
  var re = Array.isArray, N = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Q = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ce = [], Te = -1;
  function A(e) {
    return { current: e };
  }
  function P(e) {
    0 > Te || (e.current = ce[Te], ce[Te] = null, Te--);
  }
  function ie(e, t) {
    Te++, ce[Te] = e.current, e.current = t;
  }
  var oe = A(null), be = A(null), xe = A(null), Me = A(null);
  function ot(e, t) {
    switch (ie(xe, t), ie(be, e), ie(oe, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? eg(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = eg(t), e = tg(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    P(oe), ie(oe, e);
  }
  function Fe() {
    P(oe), P(be), P(xe);
  }
  function na(e) {
    e.memoizedState !== null && ie(Me, e);
    var t = oe.current, n = tg(t, e.type);
    t !== n && (ie(be, e), ie(oe, n));
  }
  function Ct(e) {
    be.current === e && (P(oe), P(be)), Me.current === e && (P(Me), bo._currentValue = ae);
  }
  var Ht, La;
  function Bt(e) {
    if (Ht === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        Ht = t && t[1] || "", La = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ht + e + La;
  }
  var qa = !1;
  function Ba(e, t) {
    if (!e || qa) return "";
    qa = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var W = function() {
                throw Error();
              };
              if (Object.defineProperty(W.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(W, []);
                } catch (Y) {
                  var U = Y;
                }
                Reflect.construct(e, [], W);
              } else {
                try {
                  W.call();
                } catch (Y) {
                  U = Y;
                }
                e.call(W.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (Y) {
                U = Y;
              }
              (W = e()) && typeof W.catch == "function" && W.catch(function() {
              });
            }
          } catch (Y) {
            if (Y && U && typeof Y.stack == "string")
              return [Y.stack, U.stack];
          }
          return [null, null];
        }
      };
      i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var s = Object.getOwnPropertyDescriptor(
        i.DetermineComponentFrameRoot,
        "name"
      );
      s && s.configurable && Object.defineProperty(
        i.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var c = i.DetermineComponentFrameRoot(), m = c[0], v = c[1];
      if (m && v) {
        var k = m.split(`
`), q = v.split(`
`);
        for (s = i = 0; i < k.length && !k[i].includes("DetermineComponentFrameRoot"); )
          i++;
        for (; s < q.length && !q[s].includes(
          "DetermineComponentFrameRoot"
        ); )
          s++;
        if (i === k.length || s === q.length)
          for (i = k.length - 1, s = q.length - 1; 1 <= i && 0 <= s && k[i] !== q[s]; )
            s--;
        for (; 1 <= i && 0 <= s; i--, s--)
          if (k[i] !== q[s]) {
            if (i !== 1 || s !== 1)
              do
                if (i--, s--, 0 > s || k[i] !== q[s]) {
                  var F = `
` + k[i].replace(" at new ", " at ");
                  return e.displayName && F.includes("<anonymous>") && (F = F.replace("<anonymous>", e.displayName)), F;
                }
              while (1 <= i && 0 <= s);
            break;
          }
      }
    } finally {
      qa = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Bt(n) : "";
  }
  function ra(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Bt(e.type);
      case 16:
        return Bt("Lazy");
      case 13:
        return e.child !== t && t !== null ? Bt("Suspense Fallback") : Bt("Suspense");
      case 19:
        return Bt("SuspenseList");
      case 0:
      case 15:
        return Ba(e.type, !1);
      case 11:
        return Ba(e.type.render, !1);
      case 1:
        return Ba(e.type, !0);
      case 31:
        return Bt("Activity");
      default:
        return "";
    }
  }
  function ct(e) {
    try {
      var t = "", n = null;
      do
        t += ra(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (i) {
      return `
Error generating stack: ` + i.message + `
` + i.stack;
    }
  }
  var Ft = Object.prototype.hasOwnProperty, Pt = a.unstable_scheduleCallback, Ua = a.unstable_cancelCallback, Re = a.unstable_shouldYield, ar = a.unstable_requestPaint, kt = a.unstable_now, Z = a.unstable_getCurrentPriorityLevel, se = a.unstable_ImmediatePriority, le = a.unstable_UserBlockingPriority, de = a.unstable_NormalPriority, fe = a.unstable_LowPriority, he = a.unstable_IdlePriority, ge = a.log, me = a.unstable_setDisableYieldValue, Ae = null, ke = null;
  function je(e) {
    if (typeof ge == "function" && me(e), ke && typeof ke.setStrictMode == "function")
      try {
        ke.setStrictMode(Ae, e);
      } catch {
      }
  }
  var De = Math.clz32 ? Math.clz32 : Ze, Ce = Math.log, Qe = Math.LN2;
  function Ze(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Ce(e) / Qe | 0) | 0;
  }
  var lt = 256, $t = 262144, ft = 4194304;
  function Dt(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Mr(e, t, n) {
    var i = e.pendingLanes;
    if (i === 0) return 0;
    var s = 0, c = e.suspendedLanes, m = e.pingedLanes;
    e = e.warmLanes;
    var v = i & 134217727;
    return v !== 0 ? (i = v & ~c, i !== 0 ? s = Dt(i) : (m &= v, m !== 0 ? s = Dt(m) : n || (n = v & ~e, n !== 0 && (s = Dt(n))))) : (v = i & ~c, v !== 0 ? s = Dt(v) : m !== 0 ? s = Dt(m) : n || (n = i & ~e, n !== 0 && (s = Dt(n)))), s === 0 ? 0 : t !== 0 && t !== s && (t & c) === 0 && (c = s & -s, n = t & -t, c >= n || c === 32 && (n & 4194048) !== 0) ? t : s;
  }
  function nr(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function E1(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function _d() {
    var e = ft;
    return ft <<= 1, (ft & 62914560) === 0 && (ft = 4194304), e;
  }
  function Js(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Oi(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function T1(e, t, n, i, s, c) {
    var m = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var v = e.entanglements, k = e.expirationTimes, q = e.hiddenUpdates;
    for (n = m & ~n; 0 < n; ) {
      var F = 31 - De(n), W = 1 << F;
      v[F] = 0, k[F] = -1;
      var U = q[F];
      if (U !== null)
        for (q[F] = null, F = 0; F < U.length; F++) {
          var Y = U[F];
          Y !== null && (Y.lane &= -536870913);
        }
      n &= ~W;
    }
    i !== 0 && jd(e, i, 0), c !== 0 && s === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(m & ~t));
  }
  function jd(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var i = 31 - De(t);
    e.entangledLanes |= t, e.entanglements[i] = e.entanglements[i] | 1073741824 | n & 261930;
  }
  function Ld(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var i = 31 - De(n), s = 1 << i;
      s & t | e[i] & t && (e[i] |= t), n &= ~s;
    }
  }
  function qd(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : eu(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function eu(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function tu(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Ud() {
    var e = Q.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Eg(e.type));
  }
  function Hd(e, t) {
    var n = Q.p;
    try {
      return Q.p = e, t();
    } finally {
      Q.p = n;
    }
  }
  var Tn = Math.random().toString(36).slice(2), Nt = "__reactFiber$" + Tn, It = "__reactProps$" + Tn, zr = "__reactContainer$" + Tn, au = "__reactEvents$" + Tn, R1 = "__reactListeners$" + Tn, A1 = "__reactHandles$" + Tn, $d = "__reactResources$" + Tn, Bi = "__reactMarker$" + Tn;
  function nu(e) {
    delete e[Nt], delete e[It], delete e[au], delete e[R1], delete e[A1];
  }
  function Or(e) {
    var t = e[Nt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[zr] || n[Nt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = sg(e); e !== null; ) {
            if (n = e[Nt]) return n;
            e = sg(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Br(e) {
    if (e = e[Nt] || e[zr]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Di(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(l(33));
  }
  function Dr(e) {
    var t = e[$d];
    return t || (t = e[$d] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function zt(e) {
    e[Bi] = !0;
  }
  var Gd = /* @__PURE__ */ new Set(), Yd = {};
  function rr(e, t) {
    Nr(e, t), Nr(e + "Capture", t);
  }
  function Nr(e, t) {
    for (Yd[e] = t, e = 0; e < t.length; e++)
      Gd.add(t[e]);
  }
  var k1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Pd = {}, Vd = {};
  function M1(e) {
    return Ft.call(Vd, e) ? !0 : Ft.call(Pd, e) ? !1 : k1.test(e) ? Vd[e] = !0 : (Pd[e] = !0, !1);
  }
  function Wo(e, t, n) {
    if (M1(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var i = t.toLowerCase().slice(0, 5);
            if (i !== "data-" && i !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + n);
      }
  }
  function Jo(e, t, n) {
    if (n === null) e.removeAttribute(t);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + n);
    }
  }
  function tn(e, t, n, i) {
    if (i === null) e.removeAttribute(n);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, "" + i);
    }
  }
  function ya(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Kd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function z1(e, t, n) {
    var i = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
      var s = i.get, c = i.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return s.call(this);
        },
        set: function(m) {
          n = "" + m, c.call(this, m);
        }
      }), Object.defineProperty(e, t, {
        enumerable: i.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(m) {
          n = "" + m;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function ru(e) {
    if (!e._valueTracker) {
      var t = Kd(e) ? "checked" : "value";
      e._valueTracker = z1(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Fd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), i = "";
    return e && (i = Kd(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== n ? (t.setValue(e), !0) : !1;
  }
  function el(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var O1 = /[\n"\\]/g;
  function ba(e) {
    return e.replace(
      O1,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function iu(e, t, n, i, s, c, m, v) {
    e.name = "", m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.type = m : e.removeAttribute("type"), t != null ? m === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + ya(t)) : e.value !== "" + ya(t) && (e.value = "" + ya(t)) : m !== "submit" && m !== "reset" || e.removeAttribute("value"), t != null ? ou(e, m, ya(t)) : n != null ? ou(e, m, ya(n)) : i != null && e.removeAttribute("value"), s == null && c != null && (e.defaultChecked = !!c), s != null && (e.checked = s && typeof s != "function" && typeof s != "symbol"), v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? e.name = "" + ya(v) : e.removeAttribute("name");
  }
  function Id(e, t, n, i, s, c, m, v) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c), t != null || n != null) {
      if (!(c !== "submit" && c !== "reset" || t != null)) {
        ru(e);
        return;
      }
      n = n != null ? "" + ya(n) : "", t = t != null ? "" + ya(t) : n, v || t === e.value || (e.value = t), e.defaultValue = t;
    }
    i = i ?? s, i = typeof i != "function" && typeof i != "symbol" && !!i, e.checked = v ? e.checked : !!i, e.defaultChecked = !!i, m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" && (e.name = m), ru(e);
  }
  function ou(e, t, n) {
    t === "number" && el(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
  }
  function _r(e, t, n, i) {
    if (e = e.options, t) {
      t = {};
      for (var s = 0; s < n.length; s++)
        t["$" + n[s]] = !0;
      for (n = 0; n < e.length; n++)
        s = t.hasOwnProperty("$" + e[n].value), e[n].selected !== s && (e[n].selected = s), s && i && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ya(n), t = null, s = 0; s < e.length; s++) {
        if (e[s].value === n) {
          e[s].selected = !0, i && (e[s].defaultSelected = !0);
          return;
        }
        t !== null || e[s].disabled || (t = e[s]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Xd(e, t, n) {
    if (t != null && (t = "" + ya(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + ya(n) : "";
  }
  function Qd(e, t, n, i) {
    if (t == null) {
      if (i != null) {
        if (n != null) throw Error(l(92));
        if (re(i)) {
          if (1 < i.length) throw Error(l(93));
          i = i[0];
        }
        n = i;
      }
      n == null && (n = ""), t = n;
    }
    n = ya(t), e.defaultValue = n, i = e.textContent, i === n && i !== "" && i !== null && (e.value = i), ru(e);
  }
  function jr(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var B1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Zd(e, t, n) {
    var i = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? i ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : i ? e.setProperty(t, n) : typeof n != "number" || n === 0 || B1.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function Wd(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(l(62));
    if (e = e.style, n != null) {
      for (var i in n)
        !n.hasOwnProperty(i) || t != null && t.hasOwnProperty(i) || (i.indexOf("--") === 0 ? e.setProperty(i, "") : i === "float" ? e.cssFloat = "" : e[i] = "");
      for (var s in t)
        i = t[s], t.hasOwnProperty(s) && n[s] !== i && Zd(e, s, i);
    } else
      for (var c in t)
        t.hasOwnProperty(c) && Zd(e, c, t[c]);
  }
  function lu(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var D1 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), N1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function tl(e) {
    return N1.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function an() {
  }
  var su = null;
  function uu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Lr = null, qr = null;
  function Jd(e) {
    var t = Br(e);
    if (t && (e = t.stateNode)) {
      var n = e[It] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (iu(
            e,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), t = n.name, n.type === "radio" && t != null) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + ba(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var i = n[t];
              if (i !== e && i.form === e.form) {
                var s = i[It] || null;
                if (!s) throw Error(l(90));
                iu(
                  i,
                  s.value,
                  s.defaultValue,
                  s.defaultValue,
                  s.checked,
                  s.defaultChecked,
                  s.type,
                  s.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              i = n[t], i.form === e.form && Fd(i);
          }
          break e;
        case "textarea":
          Xd(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && _r(e, !!n.multiple, t, !1);
      }
    }
  }
  var cu = !1;
  function ep(e, t, n) {
    if (cu) return e(t, n);
    cu = !0;
    try {
      var i = e(t);
      return i;
    } finally {
      if (cu = !1, (Lr !== null || qr !== null) && (Gl(), Lr && (t = Lr, e = qr, qr = Lr = null, Jd(t), e)))
        for (t = 0; t < e.length; t++) Jd(e[t]);
    }
  }
  function Ni(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var i = n[It] || null;
    if (i === null) return null;
    n = i[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (i = !i.disabled) || (e = e.type, i = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !i;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function")
      throw Error(
        l(231, t, typeof n)
      );
    return n;
  }
  var nn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), fu = !1;
  if (nn)
    try {
      var _i = {};
      Object.defineProperty(_i, "passive", {
        get: function() {
          fu = !0;
        }
      }), window.addEventListener("test", _i, _i), window.removeEventListener("test", _i, _i);
    } catch {
      fu = !1;
    }
  var Rn = null, du = null, al = null;
  function tp() {
    if (al) return al;
    var e, t = du, n = t.length, i, s = "value" in Rn ? Rn.value : Rn.textContent, c = s.length;
    for (e = 0; e < n && t[e] === s[e]; e++) ;
    var m = n - e;
    for (i = 1; i <= m && t[n - i] === s[c - i]; i++) ;
    return al = s.slice(e, 1 < i ? 1 - i : void 0);
  }
  function nl(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function rl() {
    return !0;
  }
  function ap() {
    return !1;
  }
  function Xt(e) {
    function t(n, i, s, c, m) {
      this._reactName = n, this._targetInst = s, this.type = i, this.nativeEvent = c, this.target = m, this.currentTarget = null;
      for (var v in e)
        e.hasOwnProperty(v) && (n = e[v], this[v] = n ? n(c) : c[v]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? rl : ap, this.isPropagationStopped = ap, this;
    }
    return y(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = rl);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = rl);
      },
      persist: function() {
      },
      isPersistent: rl
    }), t;
  }
  var ir = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, il = Xt(ir), ji = y({}, ir, { view: 0, detail: 0 }), _1 = Xt(ji), pu, mu, Li, ol = y({}, ji, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: gu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Li && (Li && e.type === "mousemove" ? (pu = e.screenX - Li.screenX, mu = e.screenY - Li.screenY) : mu = pu = 0, Li = e), pu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : mu;
    }
  }), np = Xt(ol), j1 = y({}, ol, { dataTransfer: 0 }), L1 = Xt(j1), q1 = y({}, ji, { relatedTarget: 0 }), hu = Xt(q1), U1 = y({}, ir, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), H1 = Xt(U1), $1 = y({}, ir, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), G1 = Xt($1), Y1 = y({}, ir, { data: 0 }), rp = Xt(Y1), P1 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, V1 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, K1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function F1(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = K1[e]) ? !!t[e] : !1;
  }
  function gu() {
    return F1;
  }
  var I1 = y({}, ji, {
    key: function(e) {
      if (e.key) {
        var t = P1[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = nl(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? V1[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: gu,
    charCode: function(e) {
      return e.type === "keypress" ? nl(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? nl(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), X1 = Xt(I1), Q1 = y({}, ol, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), ip = Xt(Q1), Z1 = y({}, ji, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: gu
  }), W1 = Xt(Z1), J1 = y({}, ir, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), eb = Xt(J1), tb = y({}, ol, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ab = Xt(tb), nb = y({}, ir, {
    newState: 0,
    oldState: 0
  }), rb = Xt(nb), ib = [9, 13, 27, 32], yu = nn && "CompositionEvent" in window, qi = null;
  nn && "documentMode" in document && (qi = document.documentMode);
  var ob = nn && "TextEvent" in window && !qi, op = nn && (!yu || qi && 8 < qi && 11 >= qi), lp = " ", sp = !1;
  function up(e, t) {
    switch (e) {
      case "keyup":
        return ib.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function cp(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Ur = !1;
  function lb(e, t) {
    switch (e) {
      case "compositionend":
        return cp(t);
      case "keypress":
        return t.which !== 32 ? null : (sp = !0, lp);
      case "textInput":
        return e = t.data, e === lp && sp ? null : e;
      default:
        return null;
    }
  }
  function sb(e, t) {
    if (Ur)
      return e === "compositionend" || !yu && up(e, t) ? (e = tp(), al = du = Rn = null, Ur = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return op && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ub = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function fp(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ub[e.type] : t === "textarea";
  }
  function dp(e, t, n, i) {
    Lr ? qr ? qr.push(i) : qr = [i] : Lr = i, t = Xl(t, "onChange"), 0 < t.length && (n = new il(
      "onChange",
      "change",
      null,
      n,
      i
    ), e.push({ event: n, listeners: t }));
  }
  var Ui = null, Hi = null;
  function cb(e) {
    Ih(e, 0);
  }
  function ll(e) {
    var t = Di(e);
    if (Fd(t)) return e;
  }
  function pp(e, t) {
    if (e === "change") return t;
  }
  var mp = !1;
  if (nn) {
    var bu;
    if (nn) {
      var vu = "oninput" in document;
      if (!vu) {
        var hp = document.createElement("div");
        hp.setAttribute("oninput", "return;"), vu = typeof hp.oninput == "function";
      }
      bu = vu;
    } else bu = !1;
    mp = bu && (!document.documentMode || 9 < document.documentMode);
  }
  function gp() {
    Ui && (Ui.detachEvent("onpropertychange", yp), Hi = Ui = null);
  }
  function yp(e) {
    if (e.propertyName === "value" && ll(Hi)) {
      var t = [];
      dp(
        t,
        Hi,
        e,
        uu(e)
      ), ep(cb, t);
    }
  }
  function fb(e, t, n) {
    e === "focusin" ? (gp(), Ui = t, Hi = n, Ui.attachEvent("onpropertychange", yp)) : e === "focusout" && gp();
  }
  function db(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ll(Hi);
  }
  function pb(e, t) {
    if (e === "click") return ll(t);
  }
  function mb(e, t) {
    if (e === "input" || e === "change")
      return ll(t);
  }
  function hb(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ia = typeof Object.is == "function" ? Object.is : hb;
  function $i(e, t) {
    if (ia(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), i = Object.keys(t);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var s = n[i];
      if (!Ft.call(t, s) || !ia(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  function bp(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function vp(e, t) {
    var n = bp(e);
    e = 0;
    for (var i; n; ) {
      if (n.nodeType === 3) {
        if (i = e + n.textContent.length, e <= t && i >= t)
          return { node: n, offset: t - e };
        e = i;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = bp(n);
    }
  }
  function Sp(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Sp(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function xp(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = el(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = el(e.document);
    }
    return t;
  }
  function Su(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var gb = nn && "documentMode" in document && 11 >= document.documentMode, Hr = null, xu = null, Gi = null, Cu = !1;
  function Cp(e, t, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Cu || Hr == null || Hr !== el(i) || (i = Hr, "selectionStart" in i && Su(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
      anchorNode: i.anchorNode,
      anchorOffset: i.anchorOffset,
      focusNode: i.focusNode,
      focusOffset: i.focusOffset
    }), Gi && $i(Gi, i) || (Gi = i, i = Xl(xu, "onSelect"), 0 < i.length && (t = new il(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: i }), t.target = Hr)));
  }
  function or(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var $r = {
    animationend: or("Animation", "AnimationEnd"),
    animationiteration: or("Animation", "AnimationIteration"),
    animationstart: or("Animation", "AnimationStart"),
    transitionrun: or("Transition", "TransitionRun"),
    transitionstart: or("Transition", "TransitionStart"),
    transitioncancel: or("Transition", "TransitionCancel"),
    transitionend: or("Transition", "TransitionEnd")
  }, wu = {}, wp = {};
  nn && (wp = document.createElement("div").style, "AnimationEvent" in window || (delete $r.animationend.animation, delete $r.animationiteration.animation, delete $r.animationstart.animation), "TransitionEvent" in window || delete $r.transitionend.transition);
  function lr(e) {
    if (wu[e]) return wu[e];
    if (!$r[e]) return e;
    var t = $r[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in wp)
        return wu[e] = t[n];
    return e;
  }
  var Ep = lr("animationend"), Tp = lr("animationiteration"), Rp = lr("animationstart"), yb = lr("transitionrun"), bb = lr("transitionstart"), vb = lr("transitioncancel"), Ap = lr("transitionend"), kp = /* @__PURE__ */ new Map(), Eu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Eu.push("scrollEnd");
  function Da(e, t) {
    kp.set(e, t), rr(t, [e]);
  }
  var sl = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, va = [], Gr = 0, Tu = 0;
  function ul() {
    for (var e = Gr, t = Tu = Gr = 0; t < e; ) {
      var n = va[t];
      va[t++] = null;
      var i = va[t];
      va[t++] = null;
      var s = va[t];
      va[t++] = null;
      var c = va[t];
      if (va[t++] = null, i !== null && s !== null) {
        var m = i.pending;
        m === null ? s.next = s : (s.next = m.next, m.next = s), i.pending = s;
      }
      c !== 0 && Mp(n, s, c);
    }
  }
  function cl(e, t, n, i) {
    va[Gr++] = e, va[Gr++] = t, va[Gr++] = n, va[Gr++] = i, Tu |= i, e.lanes |= i, e = e.alternate, e !== null && (e.lanes |= i);
  }
  function Ru(e, t, n, i) {
    return cl(e, t, n, i), fl(e);
  }
  function sr(e, t) {
    return cl(e, null, null, t), fl(e);
  }
  function Mp(e, t, n) {
    e.lanes |= n;
    var i = e.alternate;
    i !== null && (i.lanes |= n);
    for (var s = !1, c = e.return; c !== null; )
      c.childLanes |= n, i = c.alternate, i !== null && (i.childLanes |= n), c.tag === 22 && (e = c.stateNode, e === null || e._visibility & 1 || (s = !0)), e = c, c = c.return;
    return e.tag === 3 ? (c = e.stateNode, s && t !== null && (s = 31 - De(n), e = c.hiddenUpdates, i = e[s], i === null ? e[s] = [t] : i.push(t), t.lane = n | 536870912), c) : null;
  }
  function fl(e) {
    if (50 < co)
      throw co = 0, _c = null, Error(l(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Yr = {};
  function Sb(e, t, n, i) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function oa(e, t, n, i) {
    return new Sb(e, t, n, i);
  }
  function Au(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function rn(e, t) {
    var n = e.alternate;
    return n === null ? (n = oa(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function zp(e, t) {
    e.flags &= 65011714;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function dl(e, t, n, i, s, c) {
    var m = 0;
    if (i = e, typeof e == "function") Au(e) && (m = 1);
    else if (typeof e == "string")
      m = Tv(
        e,
        n,
        oe.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case te:
          return e = oa(31, n, t, s), e.elementType = te, e.lanes = c, e;
        case C:
          return ur(n.children, s, c, t);
        case M:
          m = 8, s |= 24;
          break;
        case B:
          return e = oa(12, n, t, s | 2), e.elementType = B, e.lanes = c, e;
        case z:
          return e = oa(13, n, t, s), e.elementType = z, e.lanes = c, e;
        case G:
          return e = oa(19, n, t, s), e.elementType = G, e.lanes = c, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case D:
                m = 10;
                break e;
              case $:
                m = 9;
                break e;
              case j:
                m = 11;
                break e;
              case H:
                m = 14;
                break e;
              case J:
                m = 16, i = null;
                break e;
            }
          m = 29, n = Error(
            l(130, e === null ? "null" : typeof e, "")
          ), i = null;
      }
    return t = oa(m, n, t, s), t.elementType = e, t.type = i, t.lanes = c, t;
  }
  function ur(e, t, n, i) {
    return e = oa(7, e, i, t), e.lanes = n, e;
  }
  function ku(e, t, n) {
    return e = oa(6, e, null, t), e.lanes = n, e;
  }
  function Op(e) {
    var t = oa(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Mu(e, t, n) {
    return t = oa(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = n, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Bp = /* @__PURE__ */ new WeakMap();
  function Sa(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = Bp.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: ct(t)
      }, Bp.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: ct(t)
    };
  }
  var Pr = [], Vr = 0, pl = null, Yi = 0, xa = [], Ca = 0, An = null, Ha = 1, $a = "";
  function on(e, t) {
    Pr[Vr++] = Yi, Pr[Vr++] = pl, pl = e, Yi = t;
  }
  function Dp(e, t, n) {
    xa[Ca++] = Ha, xa[Ca++] = $a, xa[Ca++] = An, An = e;
    var i = Ha;
    e = $a;
    var s = 32 - De(i) - 1;
    i &= ~(1 << s), n += 1;
    var c = 32 - De(t) + s;
    if (30 < c) {
      var m = s - s % 5;
      c = (i & (1 << m) - 1).toString(32), i >>= m, s -= m, Ha = 1 << 32 - De(t) + s | n << s | i, $a = c + e;
    } else
      Ha = 1 << c | n << s | i, $a = e;
  }
  function zu(e) {
    e.return !== null && (on(e, 1), Dp(e, 1, 0));
  }
  function Ou(e) {
    for (; e === pl; )
      pl = Pr[--Vr], Pr[Vr] = null, Yi = Pr[--Vr], Pr[Vr] = null;
    for (; e === An; )
      An = xa[--Ca], xa[Ca] = null, $a = xa[--Ca], xa[Ca] = null, Ha = xa[--Ca], xa[Ca] = null;
  }
  function Np(e, t) {
    xa[Ca++] = Ha, xa[Ca++] = $a, xa[Ca++] = An, Ha = t.id, $a = t.overflow, An = e;
  }
  var _t = null, st = null, Ue = !1, kn = null, wa = !1, Bu = Error(l(519));
  function Mn(e) {
    var t = Error(
      l(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Pi(Sa(t, e)), Bu;
  }
  function _p(e) {
    var t = e.stateNode, n = e.type, i = e.memoizedProps;
    switch (t[Nt] = e, t[It] = i, n) {
      case "dialog":
        _e("cancel", t), _e("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        _e("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < po.length; n++)
          _e(po[n], t);
        break;
      case "source":
        _e("error", t);
        break;
      case "img":
      case "image":
      case "link":
        _e("error", t), _e("load", t);
        break;
      case "details":
        _e("toggle", t);
        break;
      case "input":
        _e("invalid", t), Id(
          t,
          i.value,
          i.defaultValue,
          i.checked,
          i.defaultChecked,
          i.type,
          i.name,
          !0
        );
        break;
      case "select":
        _e("invalid", t);
        break;
      case "textarea":
        _e("invalid", t), Qd(t, i.value, i.defaultValue, i.children);
    }
    n = i.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || i.suppressHydrationWarning === !0 || Wh(t.textContent, n) ? (i.popover != null && (_e("beforetoggle", t), _e("toggle", t)), i.onScroll != null && _e("scroll", t), i.onScrollEnd != null && _e("scrollend", t), i.onClick != null && (t.onclick = an), t = !0) : t = !1, t || Mn(e, !0);
  }
  function jp(e) {
    for (_t = e.return; _t; )
      switch (_t.tag) {
        case 5:
        case 31:
        case 13:
          wa = !1;
          return;
        case 27:
        case 3:
          wa = !0;
          return;
        default:
          _t = _t.return;
      }
  }
  function Kr(e) {
    if (e !== _t) return !1;
    if (!Ue) return jp(e), Ue = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Qc(e.type, e.memoizedProps)), n = !n), n && st && Mn(e), jp(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      st = lg(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      st = lg(e);
    } else
      t === 27 ? (t = st, Yn(e.type) ? (e = tf, tf = null, st = e) : st = t) : st = _t ? Ta(e.stateNode.nextSibling) : null;
    return !0;
  }
  function cr() {
    st = _t = null, Ue = !1;
  }
  function Du() {
    var e = kn;
    return e !== null && (Jt === null ? Jt = e : Jt.push.apply(
      Jt,
      e
    ), kn = null), e;
  }
  function Pi(e) {
    kn === null ? kn = [e] : kn.push(e);
  }
  var Nu = A(null), fr = null, ln = null;
  function zn(e, t, n) {
    ie(Nu, t._currentValue), t._currentValue = n;
  }
  function sn(e) {
    e._currentValue = Nu.current, P(Nu);
  }
  function _u(e, t, n) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function ju(e, t, n, i) {
    var s = e.child;
    for (s !== null && (s.return = e); s !== null; ) {
      var c = s.dependencies;
      if (c !== null) {
        var m = s.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var v = c;
          c = s;
          for (var k = 0; k < t.length; k++)
            if (v.context === t[k]) {
              c.lanes |= n, v = c.alternate, v !== null && (v.lanes |= n), _u(
                c.return,
                n,
                e
              ), i || (m = null);
              break e;
            }
          c = v.next;
        }
      } else if (s.tag === 18) {
        if (m = s.return, m === null) throw Error(l(341));
        m.lanes |= n, c = m.alternate, c !== null && (c.lanes |= n), _u(m, n, e), m = null;
      } else m = s.child;
      if (m !== null) m.return = s;
      else
        for (m = s; m !== null; ) {
          if (m === e) {
            m = null;
            break;
          }
          if (s = m.sibling, s !== null) {
            s.return = m.return, m = s;
            break;
          }
          m = m.return;
        }
      s = m;
    }
  }
  function Fr(e, t, n, i) {
    e = null;
    for (var s = t, c = !1; s !== null; ) {
      if (!c) {
        if ((s.flags & 524288) !== 0) c = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var m = s.alternate;
        if (m === null) throw Error(l(387));
        if (m = m.memoizedProps, m !== null) {
          var v = s.type;
          ia(s.pendingProps.value, m.value) || (e !== null ? e.push(v) : e = [v]);
        }
      } else if (s === Me.current) {
        if (m = s.alternate, m === null) throw Error(l(387));
        m.memoizedState.memoizedState !== s.memoizedState.memoizedState && (e !== null ? e.push(bo) : e = [bo]);
      }
      s = s.return;
    }
    e !== null && ju(
      t,
      e,
      n,
      i
    ), t.flags |= 262144;
  }
  function ml(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!ia(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function dr(e) {
    fr = e, ln = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function jt(e) {
    return Lp(fr, e);
  }
  function hl(e, t) {
    return fr === null && dr(e), Lp(e, t);
  }
  function Lp(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, ln === null) {
      if (e === null) throw Error(l(308));
      ln = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else ln = ln.next = t;
    return n;
  }
  var xb = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, i) {
        e.push(i);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, Cb = a.unstable_scheduleCallback, wb = a.unstable_NormalPriority, wt = {
    $$typeof: D,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Lu() {
    return {
      controller: new xb(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Vi(e) {
    e.refCount--, e.refCount === 0 && Cb(wb, function() {
      e.controller.abort();
    });
  }
  var Ki = null, qu = 0, Ir = 0, Xr = null;
  function Eb(e, t) {
    if (Ki === null) {
      var n = Ki = [];
      qu = 0, Ir = $c(), Xr = {
        status: "pending",
        value: void 0,
        then: function(i) {
          n.push(i);
        }
      };
    }
    return qu++, t.then(qp, qp), t;
  }
  function qp() {
    if (--qu === 0 && Ki !== null) {
      Xr !== null && (Xr.status = "fulfilled");
      var e = Ki;
      Ki = null, Ir = 0, Xr = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Tb(e, t) {
    var n = [], i = {
      status: "pending",
      value: null,
      reason: null,
      then: function(s) {
        n.push(s);
      }
    };
    return e.then(
      function() {
        i.status = "fulfilled", i.value = t;
        for (var s = 0; s < n.length; s++) (0, n[s])(t);
      },
      function(s) {
        for (i.status = "rejected", i.reason = s, s = 0; s < n.length; s++)
          (0, n[s])(void 0);
      }
    ), i;
  }
  var Up = N.S;
  N.S = function(e, t) {
    Ch = kt(), typeof t == "object" && t !== null && typeof t.then == "function" && Eb(e, t), Up !== null && Up(e, t);
  };
  var pr = A(null);
  function Uu() {
    var e = pr.current;
    return e !== null ? e : at.pooledCache;
  }
  function gl(e, t) {
    t === null ? ie(pr, pr.current) : ie(pr, t.pool);
  }
  function Hp() {
    var e = Uu();
    return e === null ? null : { parent: wt._currentValue, pool: e };
  }
  var Qr = Error(l(460)), Hu = Error(l(474)), yl = Error(l(542)), bl = { then: function() {
  } };
  function $p(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Gp(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(an, an), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Pp(e), e;
      default:
        if (typeof t.status == "string") t.then(an, an);
        else {
          if (e = at, e !== null && 100 < e.shellSuspendCounter)
            throw Error(l(482));
          e = t, e.status = "pending", e.then(
            function(i) {
              if (t.status === "pending") {
                var s = t;
                s.status = "fulfilled", s.value = i;
              }
            },
            function(i) {
              if (t.status === "pending") {
                var s = t;
                s.status = "rejected", s.reason = i;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Pp(e), e;
        }
        throw hr = t, Qr;
    }
  }
  function mr(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (hr = n, Qr) : n;
    }
  }
  var hr = null;
  function Yp() {
    if (hr === null) throw Error(l(459));
    var e = hr;
    return hr = null, e;
  }
  function Pp(e) {
    if (e === Qr || e === yl)
      throw Error(l(483));
  }
  var Zr = null, Fi = 0;
  function vl(e) {
    var t = Fi;
    return Fi += 1, Zr === null && (Zr = []), Gp(Zr, e, t);
  }
  function Ii(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Sl(e, t) {
    throw t.$$typeof === w ? Error(l(525)) : (e = Object.prototype.toString.call(t), Error(
      l(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Vp(e) {
    function t(_, O) {
      if (e) {
        var L = _.deletions;
        L === null ? (_.deletions = [O], _.flags |= 16) : L.push(O);
      }
    }
    function n(_, O) {
      if (!e) return null;
      for (; O !== null; )
        t(_, O), O = O.sibling;
      return null;
    }
    function i(_) {
      for (var O = /* @__PURE__ */ new Map(); _ !== null; )
        _.key !== null ? O.set(_.key, _) : O.set(_.index, _), _ = _.sibling;
      return O;
    }
    function s(_, O) {
      return _ = rn(_, O), _.index = 0, _.sibling = null, _;
    }
    function c(_, O, L) {
      return _.index = L, e ? (L = _.alternate, L !== null ? (L = L.index, L < O ? (_.flags |= 67108866, O) : L) : (_.flags |= 67108866, O)) : (_.flags |= 1048576, O);
    }
    function m(_) {
      return e && _.alternate === null && (_.flags |= 67108866), _;
    }
    function v(_, O, L, X) {
      return O === null || O.tag !== 6 ? (O = ku(L, _.mode, X), O.return = _, O) : (O = s(O, L), O.return = _, O);
    }
    function k(_, O, L, X) {
      var ve = L.type;
      return ve === C ? F(
        _,
        O,
        L.props.children,
        X,
        L.key
      ) : O !== null && (O.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === J && mr(ve) === O.type) ? (O = s(O, L.props), Ii(O, L), O.return = _, O) : (O = dl(
        L.type,
        L.key,
        L.props,
        null,
        _.mode,
        X
      ), Ii(O, L), O.return = _, O);
    }
    function q(_, O, L, X) {
      return O === null || O.tag !== 4 || O.stateNode.containerInfo !== L.containerInfo || O.stateNode.implementation !== L.implementation ? (O = Mu(L, _.mode, X), O.return = _, O) : (O = s(O, L.children || []), O.return = _, O);
    }
    function F(_, O, L, X, ve) {
      return O === null || O.tag !== 7 ? (O = ur(
        L,
        _.mode,
        X,
        ve
      ), O.return = _, O) : (O = s(O, L), O.return = _, O);
    }
    function W(_, O, L) {
      if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint")
        return O = ku(
          "" + O,
          _.mode,
          L
        ), O.return = _, O;
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case R:
            return L = dl(
              O.type,
              O.key,
              O.props,
              null,
              _.mode,
              L
            ), Ii(L, O), L.return = _, L;
          case E:
            return O = Mu(
              O,
              _.mode,
              L
            ), O.return = _, O;
          case J:
            return O = mr(O), W(_, O, L);
        }
        if (re(O) || ne(O))
          return O = ur(
            O,
            _.mode,
            L,
            null
          ), O.return = _, O;
        if (typeof O.then == "function")
          return W(_, vl(O), L);
        if (O.$$typeof === D)
          return W(
            _,
            hl(_, O),
            L
          );
        Sl(_, O);
      }
      return null;
    }
    function U(_, O, L, X) {
      var ve = O !== null ? O.key : null;
      if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint")
        return ve !== null ? null : v(_, O, "" + L, X);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case R:
            return L.key === ve ? k(_, O, L, X) : null;
          case E:
            return L.key === ve ? q(_, O, L, X) : null;
          case J:
            return L = mr(L), U(_, O, L, X);
        }
        if (re(L) || ne(L))
          return ve !== null ? null : F(_, O, L, X, null);
        if (typeof L.then == "function")
          return U(
            _,
            O,
            vl(L),
            X
          );
        if (L.$$typeof === D)
          return U(
            _,
            O,
            hl(_, L),
            X
          );
        Sl(_, L);
      }
      return null;
    }
    function Y(_, O, L, X, ve) {
      if (typeof X == "string" && X !== "" || typeof X == "number" || typeof X == "bigint")
        return _ = _.get(L) || null, v(O, _, "" + X, ve);
      if (typeof X == "object" && X !== null) {
        switch (X.$$typeof) {
          case R:
            return _ = _.get(
              X.key === null ? L : X.key
            ) || null, k(O, _, X, ve);
          case E:
            return _ = _.get(
              X.key === null ? L : X.key
            ) || null, q(O, _, X, ve);
          case J:
            return X = mr(X), Y(
              _,
              O,
              L,
              X,
              ve
            );
        }
        if (re(X) || ne(X))
          return _ = _.get(L) || null, F(O, _, X, ve, null);
        if (typeof X.then == "function")
          return Y(
            _,
            O,
            L,
            vl(X),
            ve
          );
        if (X.$$typeof === D)
          return Y(
            _,
            O,
            L,
            hl(O, X),
            ve
          );
        Sl(O, X);
      }
      return null;
    }
    function pe(_, O, L, X) {
      for (var ve = null, He = null, ye = O, Be = O = 0, qe = null; ye !== null && Be < L.length; Be++) {
        ye.index > Be ? (qe = ye, ye = null) : qe = ye.sibling;
        var $e = U(
          _,
          ye,
          L[Be],
          X
        );
        if ($e === null) {
          ye === null && (ye = qe);
          break;
        }
        e && ye && $e.alternate === null && t(_, ye), O = c($e, O, Be), He === null ? ve = $e : He.sibling = $e, He = $e, ye = qe;
      }
      if (Be === L.length)
        return n(_, ye), Ue && on(_, Be), ve;
      if (ye === null) {
        for (; Be < L.length; Be++)
          ye = W(_, L[Be], X), ye !== null && (O = c(
            ye,
            O,
            Be
          ), He === null ? ve = ye : He.sibling = ye, He = ye);
        return Ue && on(_, Be), ve;
      }
      for (ye = i(ye); Be < L.length; Be++)
        qe = Y(
          ye,
          _,
          Be,
          L[Be],
          X
        ), qe !== null && (e && qe.alternate !== null && ye.delete(
          qe.key === null ? Be : qe.key
        ), O = c(
          qe,
          O,
          Be
        ), He === null ? ve = qe : He.sibling = qe, He = qe);
      return e && ye.forEach(function(In) {
        return t(_, In);
      }), Ue && on(_, Be), ve;
    }
    function we(_, O, L, X) {
      if (L == null) throw Error(l(151));
      for (var ve = null, He = null, ye = O, Be = O = 0, qe = null, $e = L.next(); ye !== null && !$e.done; Be++, $e = L.next()) {
        ye.index > Be ? (qe = ye, ye = null) : qe = ye.sibling;
        var In = U(_, ye, $e.value, X);
        if (In === null) {
          ye === null && (ye = qe);
          break;
        }
        e && ye && In.alternate === null && t(_, ye), O = c(In, O, Be), He === null ? ve = In : He.sibling = In, He = In, ye = qe;
      }
      if ($e.done)
        return n(_, ye), Ue && on(_, Be), ve;
      if (ye === null) {
        for (; !$e.done; Be++, $e = L.next())
          $e = W(_, $e.value, X), $e !== null && (O = c($e, O, Be), He === null ? ve = $e : He.sibling = $e, He = $e);
        return Ue && on(_, Be), ve;
      }
      for (ye = i(ye); !$e.done; Be++, $e = L.next())
        $e = Y(ye, _, Be, $e.value, X), $e !== null && (e && $e.alternate !== null && ye.delete($e.key === null ? Be : $e.key), O = c($e, O, Be), He === null ? ve = $e : He.sibling = $e, He = $e);
      return e && ye.forEach(function(jv) {
        return t(_, jv);
      }), Ue && on(_, Be), ve;
    }
    function et(_, O, L, X) {
      if (typeof L == "object" && L !== null && L.type === C && L.key === null && (L = L.props.children), typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case R:
            e: {
              for (var ve = L.key; O !== null; ) {
                if (O.key === ve) {
                  if (ve = L.type, ve === C) {
                    if (O.tag === 7) {
                      n(
                        _,
                        O.sibling
                      ), X = s(
                        O,
                        L.props.children
                      ), X.return = _, _ = X;
                      break e;
                    }
                  } else if (O.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === J && mr(ve) === O.type) {
                    n(
                      _,
                      O.sibling
                    ), X = s(O, L.props), Ii(X, L), X.return = _, _ = X;
                    break e;
                  }
                  n(_, O);
                  break;
                } else t(_, O);
                O = O.sibling;
              }
              L.type === C ? (X = ur(
                L.props.children,
                _.mode,
                X,
                L.key
              ), X.return = _, _ = X) : (X = dl(
                L.type,
                L.key,
                L.props,
                null,
                _.mode,
                X
              ), Ii(X, L), X.return = _, _ = X);
            }
            return m(_);
          case E:
            e: {
              for (ve = L.key; O !== null; ) {
                if (O.key === ve)
                  if (O.tag === 4 && O.stateNode.containerInfo === L.containerInfo && O.stateNode.implementation === L.implementation) {
                    n(
                      _,
                      O.sibling
                    ), X = s(O, L.children || []), X.return = _, _ = X;
                    break e;
                  } else {
                    n(_, O);
                    break;
                  }
                else t(_, O);
                O = O.sibling;
              }
              X = Mu(L, _.mode, X), X.return = _, _ = X;
            }
            return m(_);
          case J:
            return L = mr(L), et(
              _,
              O,
              L,
              X
            );
        }
        if (re(L))
          return pe(
            _,
            O,
            L,
            X
          );
        if (ne(L)) {
          if (ve = ne(L), typeof ve != "function") throw Error(l(150));
          return L = ve.call(L), we(
            _,
            O,
            L,
            X
          );
        }
        if (typeof L.then == "function")
          return et(
            _,
            O,
            vl(L),
            X
          );
        if (L.$$typeof === D)
          return et(
            _,
            O,
            hl(_, L),
            X
          );
        Sl(_, L);
      }
      return typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint" ? (L = "" + L, O !== null && O.tag === 6 ? (n(_, O.sibling), X = s(O, L), X.return = _, _ = X) : (n(_, O), X = ku(L, _.mode, X), X.return = _, _ = X), m(_)) : n(_, O);
    }
    return function(_, O, L, X) {
      try {
        Fi = 0;
        var ve = et(
          _,
          O,
          L,
          X
        );
        return Zr = null, ve;
      } catch (ye) {
        if (ye === Qr || ye === yl) throw ye;
        var He = oa(29, ye, null, _.mode);
        return He.lanes = X, He.return = _, He;
      } finally {
      }
    };
  }
  var gr = Vp(!0), Kp = Vp(!1), On = !1;
  function $u(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Gu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Bn(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Dn(e, t, n) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (Ge & 2) !== 0) {
      var s = i.pending;
      return s === null ? t.next = t : (t.next = s.next, s.next = t), i.pending = t, t = fl(e), Mp(e, null, n), t;
    }
    return cl(e, i, t, n), fl(e);
  }
  function Xi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Ld(e, n);
    }
  }
  function Yu(e, t) {
    var n = e.updateQueue, i = e.alternate;
    if (i !== null && (i = i.updateQueue, n === i)) {
      var s = null, c = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var m = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          c === null ? s = c = m : c = c.next = m, n = n.next;
        } while (n !== null);
        c === null ? s = c = t : c = c.next = t;
      } else s = c = t;
      n = {
        baseState: i.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: c,
        shared: i.shared,
        callbacks: i.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Pu = !1;
  function Qi() {
    if (Pu) {
      var e = Xr;
      if (e !== null) throw e;
    }
  }
  function Zi(e, t, n, i) {
    Pu = !1;
    var s = e.updateQueue;
    On = !1;
    var c = s.firstBaseUpdate, m = s.lastBaseUpdate, v = s.shared.pending;
    if (v !== null) {
      s.shared.pending = null;
      var k = v, q = k.next;
      k.next = null, m === null ? c = q : m.next = q, m = k;
      var F = e.alternate;
      F !== null && (F = F.updateQueue, v = F.lastBaseUpdate, v !== m && (v === null ? F.firstBaseUpdate = q : v.next = q, F.lastBaseUpdate = k));
    }
    if (c !== null) {
      var W = s.baseState;
      m = 0, F = q = k = null, v = c;
      do {
        var U = v.lane & -536870913, Y = U !== v.lane;
        if (Y ? (Le & U) === U : (i & U) === U) {
          U !== 0 && U === Ir && (Pu = !0), F !== null && (F = F.next = {
            lane: 0,
            tag: v.tag,
            payload: v.payload,
            callback: null,
            next: null
          });
          e: {
            var pe = e, we = v;
            U = t;
            var et = n;
            switch (we.tag) {
              case 1:
                if (pe = we.payload, typeof pe == "function") {
                  W = pe.call(et, W, U);
                  break e;
                }
                W = pe;
                break e;
              case 3:
                pe.flags = pe.flags & -65537 | 128;
              case 0:
                if (pe = we.payload, U = typeof pe == "function" ? pe.call(et, W, U) : pe, U == null) break e;
                W = y({}, W, U);
                break e;
              case 2:
                On = !0;
            }
          }
          U = v.callback, U !== null && (e.flags |= 64, Y && (e.flags |= 8192), Y = s.callbacks, Y === null ? s.callbacks = [U] : Y.push(U));
        } else
          Y = {
            lane: U,
            tag: v.tag,
            payload: v.payload,
            callback: v.callback,
            next: null
          }, F === null ? (q = F = Y, k = W) : F = F.next = Y, m |= U;
        if (v = v.next, v === null) {
          if (v = s.shared.pending, v === null)
            break;
          Y = v, v = Y.next, Y.next = null, s.lastBaseUpdate = Y, s.shared.pending = null;
        }
      } while (!0);
      F === null && (k = W), s.baseState = k, s.firstBaseUpdate = q, s.lastBaseUpdate = F, c === null && (s.shared.lanes = 0), qn |= m, e.lanes = m, e.memoizedState = W;
    }
  }
  function Fp(e, t) {
    if (typeof e != "function")
      throw Error(l(191, e));
    e.call(t);
  }
  function Ip(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Fp(n[e], t);
  }
  var Wr = A(null), xl = A(0);
  function Xp(e, t) {
    e = yn, ie(xl, e), ie(Wr, t), yn = e | t.baseLanes;
  }
  function Vu() {
    ie(xl, yn), ie(Wr, Wr.current);
  }
  function Ku() {
    yn = xl.current, P(Wr), P(xl);
  }
  var la = A(null), Ea = null;
  function Nn(e) {
    var t = e.alternate;
    ie(vt, vt.current & 1), ie(la, e), Ea === null && (t === null || Wr.current !== null || t.memoizedState !== null) && (Ea = e);
  }
  function Fu(e) {
    ie(vt, vt.current), ie(la, e), Ea === null && (Ea = e);
  }
  function Qp(e) {
    e.tag === 22 ? (ie(vt, vt.current), ie(la, e), Ea === null && (Ea = e)) : _n();
  }
  function _n() {
    ie(vt, vt.current), ie(la, la.current);
  }
  function sa(e) {
    P(la), Ea === e && (Ea = null), P(vt);
  }
  var vt = A(0);
  function Cl(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Jc(n) || ef(n)))
          return t;
      } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var un = 0, Oe = null, We = null, Et = null, wl = !1, Jr = !1, yr = !1, El = 0, Wi = 0, ei = null, Rb = 0;
  function ht() {
    throw Error(l(321));
  }
  function Iu(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!ia(e[n], t[n])) return !1;
    return !0;
  }
  function Xu(e, t, n, i, s, c) {
    return un = c, Oe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, N.H = e === null || e.memoizedState === null ? Dm : cc, yr = !1, c = n(i, s), yr = !1, Jr && (c = Wp(
      t,
      n,
      i,
      s
    )), Zp(e), c;
  }
  function Zp(e) {
    N.H = to;
    var t = We !== null && We.next !== null;
    if (un = 0, Et = We = Oe = null, wl = !1, Wi = 0, ei = null, t) throw Error(l(300));
    e === null || Tt || (e = e.dependencies, e !== null && ml(e) && (Tt = !0));
  }
  function Wp(e, t, n, i) {
    Oe = e;
    var s = 0;
    do {
      if (Jr && (ei = null), Wi = 0, Jr = !1, 25 <= s) throw Error(l(301));
      if (s += 1, Et = We = null, e.updateQueue != null) {
        var c = e.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      N.H = Nm, c = t(n, i);
    } while (Jr);
    return c;
  }
  function Ab() {
    var e = N.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Ji(t) : t, e = e.useState()[0], (We !== null ? We.memoizedState : null) !== e && (Oe.flags |= 1024), t;
  }
  function Qu() {
    var e = El !== 0;
    return El = 0, e;
  }
  function Zu(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function Wu(e) {
    if (wl) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      wl = !1;
    }
    un = 0, Et = We = Oe = null, Jr = !1, Wi = El = 0, ei = null;
  }
  function Vt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Et === null ? Oe.memoizedState = Et = e : Et = Et.next = e, Et;
  }
  function St() {
    if (We === null) {
      var e = Oe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = We.next;
    var t = Et === null ? Oe.memoizedState : Et.next;
    if (t !== null)
      Et = t, We = e;
    else {
      if (e === null)
        throw Oe.alternate === null ? Error(l(467)) : Error(l(310));
      We = e, e = {
        memoizedState: We.memoizedState,
        baseState: We.baseState,
        baseQueue: We.baseQueue,
        queue: We.queue,
        next: null
      }, Et === null ? Oe.memoizedState = Et = e : Et = Et.next = e;
    }
    return Et;
  }
  function Tl() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ji(e) {
    var t = Wi;
    return Wi += 1, ei === null && (ei = []), e = Gp(ei, e, t), t = Oe, (Et === null ? t.memoizedState : Et.next) === null && (t = t.alternate, N.H = t === null || t.memoizedState === null ? Dm : cc), e;
  }
  function Rl(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ji(e);
      if (e.$$typeof === D) return jt(e);
    }
    throw Error(l(438, String(e)));
  }
  function Ju(e) {
    var t = null, n = Oe.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var i = Oe.alternate;
      i !== null && (i = i.updateQueue, i !== null && (i = i.memoCache, i != null && (t = {
        data: i.data.map(function(s) {
          return s.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Tl(), Oe.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), i = 0; i < e; i++)
        n[i] = x;
    return t.index++, n;
  }
  function cn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Al(e) {
    var t = St();
    return ec(t, We, e);
  }
  function ec(e, t, n) {
    var i = e.queue;
    if (i === null) throw Error(l(311));
    i.lastRenderedReducer = n;
    var s = e.baseQueue, c = i.pending;
    if (c !== null) {
      if (s !== null) {
        var m = s.next;
        s.next = c.next, c.next = m;
      }
      t.baseQueue = s = c, i.pending = null;
    }
    if (c = e.baseState, s === null) e.memoizedState = c;
    else {
      t = s.next;
      var v = m = null, k = null, q = t, F = !1;
      do {
        var W = q.lane & -536870913;
        if (W !== q.lane ? (Le & W) === W : (un & W) === W) {
          var U = q.revertLane;
          if (U === 0)
            k !== null && (k = k.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: q.action,
              hasEagerState: q.hasEagerState,
              eagerState: q.eagerState,
              next: null
            }), W === Ir && (F = !0);
          else if ((un & U) === U) {
            q = q.next, U === Ir && (F = !0);
            continue;
          } else
            W = {
              lane: 0,
              revertLane: q.revertLane,
              gesture: null,
              action: q.action,
              hasEagerState: q.hasEagerState,
              eagerState: q.eagerState,
              next: null
            }, k === null ? (v = k = W, m = c) : k = k.next = W, Oe.lanes |= U, qn |= U;
          W = q.action, yr && n(c, W), c = q.hasEagerState ? q.eagerState : n(c, W);
        } else
          U = {
            lane: W,
            revertLane: q.revertLane,
            gesture: q.gesture,
            action: q.action,
            hasEagerState: q.hasEagerState,
            eagerState: q.eagerState,
            next: null
          }, k === null ? (v = k = U, m = c) : k = k.next = U, Oe.lanes |= W, qn |= W;
        q = q.next;
      } while (q !== null && q !== t);
      if (k === null ? m = c : k.next = v, !ia(c, e.memoizedState) && (Tt = !0, F && (n = Xr, n !== null)))
        throw n;
      e.memoizedState = c, e.baseState = m, e.baseQueue = k, i.lastRenderedState = c;
    }
    return s === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
  }
  function tc(e) {
    var t = St(), n = t.queue;
    if (n === null) throw Error(l(311));
    n.lastRenderedReducer = e;
    var i = n.dispatch, s = n.pending, c = t.memoizedState;
    if (s !== null) {
      n.pending = null;
      var m = s = s.next;
      do
        c = e(c, m.action), m = m.next;
      while (m !== s);
      ia(c, t.memoizedState) || (Tt = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), n.lastRenderedState = c;
    }
    return [c, i];
  }
  function Jp(e, t, n) {
    var i = Oe, s = St(), c = Ue;
    if (c) {
      if (n === void 0) throw Error(l(407));
      n = n();
    } else n = t();
    var m = !ia(
      (We || s).memoizedState,
      n
    );
    if (m && (s.memoizedState = n, Tt = !0), s = s.queue, rc(am.bind(null, i, s, e), [
      e
    ]), s.getSnapshot !== t || m || Et !== null && Et.memoizedState.tag & 1) {
      if (i.flags |= 2048, ti(
        9,
        { destroy: void 0 },
        tm.bind(
          null,
          i,
          s,
          n,
          t
        ),
        null
      ), at === null) throw Error(l(349));
      c || (un & 127) !== 0 || em(i, t, n);
    }
    return n;
  }
  function em(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Oe.updateQueue, t === null ? (t = Tl(), Oe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function tm(e, t, n, i) {
    t.value = n, t.getSnapshot = i, nm(t) && rm(e);
  }
  function am(e, t, n) {
    return n(function() {
      nm(t) && rm(e);
    });
  }
  function nm(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !ia(e, n);
    } catch {
      return !0;
    }
  }
  function rm(e) {
    var t = sr(e, 2);
    t !== null && ea(t, e, 2);
  }
  function ac(e) {
    var t = Vt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), yr) {
        je(!0);
        try {
          n();
        } finally {
          je(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: cn,
      lastRenderedState: e
    }, t;
  }
  function im(e, t, n, i) {
    return e.baseState = n, ec(
      e,
      We,
      typeof i == "function" ? i : cn
    );
  }
  function kb(e, t, n, i, s) {
    if (zl(e)) throw Error(l(485));
    if (e = t.action, e !== null) {
      var c = {
        payload: s,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(m) {
          c.listeners.push(m);
        }
      };
      N.T !== null ? n(!0) : c.isTransition = !1, i(c), n = t.pending, n === null ? (c.next = t.pending = c, om(t, c)) : (c.next = n.next, t.pending = n.next = c);
    }
  }
  function om(e, t) {
    var n = t.action, i = t.payload, s = e.state;
    if (t.isTransition) {
      var c = N.T, m = {};
      N.T = m;
      try {
        var v = n(s, i), k = N.S;
        k !== null && k(m, v), lm(e, t, v);
      } catch (q) {
        nc(e, t, q);
      } finally {
        c !== null && m.types !== null && (c.types = m.types), N.T = c;
      }
    } else
      try {
        c = n(s, i), lm(e, t, c);
      } catch (q) {
        nc(e, t, q);
      }
  }
  function lm(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(i) {
        sm(e, t, i);
      },
      function(i) {
        return nc(e, t, i);
      }
    ) : sm(e, t, n);
  }
  function sm(e, t, n) {
    t.status = "fulfilled", t.value = n, um(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, om(e, n)));
  }
  function nc(e, t, n) {
    var i = e.pending;
    if (e.pending = null, i !== null) {
      i = i.next;
      do
        t.status = "rejected", t.reason = n, um(t), t = t.next;
      while (t !== i);
    }
    e.action = null;
  }
  function um(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function cm(e, t) {
    return t;
  }
  function fm(e, t) {
    if (Ue) {
      var n = at.formState;
      if (n !== null) {
        e: {
          var i = Oe;
          if (Ue) {
            if (st) {
              t: {
                for (var s = st, c = wa; s.nodeType !== 8; ) {
                  if (!c) {
                    s = null;
                    break t;
                  }
                  if (s = Ta(
                    s.nextSibling
                  ), s === null) {
                    s = null;
                    break t;
                  }
                }
                c = s.data, s = c === "F!" || c === "F" ? s : null;
              }
              if (s) {
                st = Ta(
                  s.nextSibling
                ), i = s.data === "F!";
                break e;
              }
            }
            Mn(i);
          }
          i = !1;
        }
        i && (t = n[0]);
      }
    }
    return n = Vt(), n.memoizedState = n.baseState = t, i = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: cm,
      lastRenderedState: t
    }, n.queue = i, n = zm.bind(
      null,
      Oe,
      i
    ), i.dispatch = n, i = ac(!1), c = uc.bind(
      null,
      Oe,
      !1,
      i.queue
    ), i = Vt(), s = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, i.queue = s, n = kb.bind(
      null,
      Oe,
      s,
      c,
      n
    ), s.dispatch = n, i.memoizedState = e, [t, n, !1];
  }
  function dm(e) {
    var t = St();
    return pm(t, We, e);
  }
  function pm(e, t, n) {
    if (t = ec(
      e,
      t,
      cm
    )[0], e = Al(cn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var i = Ji(t);
      } catch (m) {
        throw m === Qr ? yl : m;
      }
    else i = t;
    t = St();
    var s = t.queue, c = s.dispatch;
    return n !== t.memoizedState && (Oe.flags |= 2048, ti(
      9,
      { destroy: void 0 },
      Mb.bind(null, s, n),
      null
    )), [i, c, e];
  }
  function Mb(e, t) {
    e.action = t;
  }
  function mm(e) {
    var t = St(), n = We;
    if (n !== null)
      return pm(t, n, e);
    St(), t = t.memoizedState, n = St();
    var i = n.queue.dispatch;
    return n.memoizedState = e, [t, i, !1];
  }
  function ti(e, t, n, i) {
    return e = { tag: e, create: n, deps: i, inst: t, next: null }, t = Oe.updateQueue, t === null && (t = Tl(), Oe.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (i = n.next, n.next = e, e.next = i, t.lastEffect = e), e;
  }
  function hm() {
    return St().memoizedState;
  }
  function kl(e, t, n, i) {
    var s = Vt();
    Oe.flags |= e, s.memoizedState = ti(
      1 | t,
      { destroy: void 0 },
      n,
      i === void 0 ? null : i
    );
  }
  function Ml(e, t, n, i) {
    var s = St();
    i = i === void 0 ? null : i;
    var c = s.memoizedState.inst;
    We !== null && i !== null && Iu(i, We.memoizedState.deps) ? s.memoizedState = ti(t, c, n, i) : (Oe.flags |= e, s.memoizedState = ti(
      1 | t,
      c,
      n,
      i
    ));
  }
  function gm(e, t) {
    kl(8390656, 8, e, t);
  }
  function rc(e, t) {
    Ml(2048, 8, e, t);
  }
  function zb(e) {
    Oe.flags |= 4;
    var t = Oe.updateQueue;
    if (t === null)
      t = Tl(), Oe.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function ym(e) {
    var t = St().memoizedState;
    return zb({ ref: t, nextImpl: e }), function() {
      if ((Ge & 2) !== 0) throw Error(l(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function bm(e, t) {
    return Ml(4, 2, e, t);
  }
  function vm(e, t) {
    return Ml(4, 4, e, t);
  }
  function Sm(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function() {
        typeof n == "function" ? n() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function xm(e, t, n) {
    n = n != null ? n.concat([e]) : null, Ml(4, 4, Sm.bind(null, t, e), n);
  }
  function ic() {
  }
  function Cm(e, t) {
    var n = St();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return t !== null && Iu(t, i[1]) ? i[0] : (n.memoizedState = [e, t], e);
  }
  function wm(e, t) {
    var n = St();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    if (t !== null && Iu(t, i[1]))
      return i[0];
    if (i = e(), yr) {
      je(!0);
      try {
        e();
      } finally {
        je(!1);
      }
    }
    return n.memoizedState = [i, t], i;
  }
  function oc(e, t, n) {
    return n === void 0 || (un & 1073741824) !== 0 && (Le & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = Eh(), Oe.lanes |= e, qn |= e, n);
  }
  function Em(e, t, n, i) {
    return ia(n, t) ? n : Wr.current !== null ? (e = oc(e, n, i), ia(e, t) || (Tt = !0), e) : (un & 42) === 0 || (un & 1073741824) !== 0 && (Le & 261930) === 0 ? (Tt = !0, e.memoizedState = n) : (e = Eh(), Oe.lanes |= e, qn |= e, t);
  }
  function Tm(e, t, n, i, s) {
    var c = Q.p;
    Q.p = c !== 0 && 8 > c ? c : 8;
    var m = N.T, v = {};
    N.T = v, uc(e, !1, t, n);
    try {
      var k = s(), q = N.S;
      if (q !== null && q(v, k), k !== null && typeof k == "object" && typeof k.then == "function") {
        var F = Tb(
          k,
          i
        );
        eo(
          e,
          t,
          F,
          fa(e)
        );
      } else
        eo(
          e,
          t,
          i,
          fa(e)
        );
    } catch (W) {
      eo(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: W },
        fa()
      );
    } finally {
      Q.p = c, m !== null && v.types !== null && (m.types = v.types), N.T = m;
    }
  }
  function Ob() {
  }
  function lc(e, t, n, i) {
    if (e.tag !== 5) throw Error(l(476));
    var s = Rm(e).queue;
    Tm(
      e,
      s,
      t,
      ae,
      n === null ? Ob : function() {
        return Am(e), n(i);
      }
    );
  }
  function Rm(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ae,
      baseState: ae,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: cn,
        lastRenderedState: ae
      },
      next: null
    };
    var n = {};
    return t.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: cn,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Am(e) {
    var t = Rm(e);
    t.next === null && (t = e.alternate.memoizedState), eo(
      e,
      t.next.queue,
      {},
      fa()
    );
  }
  function sc() {
    return jt(bo);
  }
  function km() {
    return St().memoizedState;
  }
  function Mm() {
    return St().memoizedState;
  }
  function Bb(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = fa();
          e = Bn(n);
          var i = Dn(t, e, n);
          i !== null && (ea(i, t, n), Xi(i, t, n)), t = { cache: Lu() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Db(e, t, n) {
    var i = fa();
    n = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, zl(e) ? Om(t, n) : (n = Ru(e, t, n, i), n !== null && (ea(n, e, i), Bm(n, t, i)));
  }
  function zm(e, t, n) {
    var i = fa();
    eo(e, t, n, i);
  }
  function eo(e, t, n, i) {
    var s = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (zl(e)) Om(t, s);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null))
        try {
          var m = t.lastRenderedState, v = c(m, n);
          if (s.hasEagerState = !0, s.eagerState = v, ia(v, m))
            return cl(e, t, s, 0), at === null && ul(), !1;
        } catch {
        } finally {
        }
      if (n = Ru(e, t, s, i), n !== null)
        return ea(n, e, i), Bm(n, t, i), !0;
    }
    return !1;
  }
  function uc(e, t, n, i) {
    if (i = {
      lane: 2,
      revertLane: $c(),
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, zl(e)) {
      if (t) throw Error(l(479));
    } else
      t = Ru(
        e,
        n,
        i,
        2
      ), t !== null && ea(t, e, 2);
  }
  function zl(e) {
    var t = e.alternate;
    return e === Oe || t !== null && t === Oe;
  }
  function Om(e, t) {
    Jr = wl = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Bm(e, t, n) {
    if ((n & 4194048) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Ld(e, n);
    }
  }
  var to = {
    readContext: jt,
    use: Rl,
    useCallback: ht,
    useContext: ht,
    useEffect: ht,
    useImperativeHandle: ht,
    useLayoutEffect: ht,
    useInsertionEffect: ht,
    useMemo: ht,
    useReducer: ht,
    useRef: ht,
    useState: ht,
    useDebugValue: ht,
    useDeferredValue: ht,
    useTransition: ht,
    useSyncExternalStore: ht,
    useId: ht,
    useHostTransitionStatus: ht,
    useFormState: ht,
    useActionState: ht,
    useOptimistic: ht,
    useMemoCache: ht,
    useCacheRefresh: ht
  };
  to.useEffectEvent = ht;
  var Dm = {
    readContext: jt,
    use: Rl,
    useCallback: function(e, t) {
      return Vt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: jt,
    useEffect: gm,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, kl(
        4194308,
        4,
        Sm.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return kl(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      kl(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = Vt();
      t = t === void 0 ? null : t;
      var i = e();
      if (yr) {
        je(!0);
        try {
          e();
        } finally {
          je(!1);
        }
      }
      return n.memoizedState = [i, t], i;
    },
    useReducer: function(e, t, n) {
      var i = Vt();
      if (n !== void 0) {
        var s = n(t);
        if (yr) {
          je(!0);
          try {
            n(t);
          } finally {
            je(!1);
          }
        }
      } else s = t;
      return i.memoizedState = i.baseState = s, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: s
      }, i.queue = e, e = e.dispatch = Db.bind(
        null,
        Oe,
        e
      ), [i.memoizedState, e];
    },
    useRef: function(e) {
      var t = Vt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = ac(e);
      var t = e.queue, n = zm.bind(null, Oe, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: ic,
    useDeferredValue: function(e, t) {
      var n = Vt();
      return oc(n, e, t);
    },
    useTransition: function() {
      var e = ac(!1);
      return e = Tm.bind(
        null,
        Oe,
        e.queue,
        !0,
        !1
      ), Vt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var i = Oe, s = Vt();
      if (Ue) {
        if (n === void 0)
          throw Error(l(407));
        n = n();
      } else {
        if (n = t(), at === null)
          throw Error(l(349));
        (Le & 127) !== 0 || em(i, t, n);
      }
      s.memoizedState = n;
      var c = { value: n, getSnapshot: t };
      return s.queue = c, gm(am.bind(null, i, c, e), [
        e
      ]), i.flags |= 2048, ti(
        9,
        { destroy: void 0 },
        tm.bind(
          null,
          i,
          c,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = Vt(), t = at.identifierPrefix;
      if (Ue) {
        var n = $a, i = Ha;
        n = (i & ~(1 << 32 - De(i) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = El++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = Rb++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: sc,
    useFormState: fm,
    useActionState: fm,
    useOptimistic: function(e) {
      var t = Vt();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = uc.bind(
        null,
        Oe,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: Ju,
    useCacheRefresh: function() {
      return Vt().memoizedState = Bb.bind(
        null,
        Oe
      );
    },
    useEffectEvent: function(e) {
      var t = Vt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Ge & 2) !== 0)
          throw Error(l(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, cc = {
    readContext: jt,
    use: Rl,
    useCallback: Cm,
    useContext: jt,
    useEffect: rc,
    useImperativeHandle: xm,
    useInsertionEffect: bm,
    useLayoutEffect: vm,
    useMemo: wm,
    useReducer: Al,
    useRef: hm,
    useState: function() {
      return Al(cn);
    },
    useDebugValue: ic,
    useDeferredValue: function(e, t) {
      var n = St();
      return Em(
        n,
        We.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Al(cn)[0], t = St().memoizedState;
      return [
        typeof e == "boolean" ? e : Ji(e),
        t
      ];
    },
    useSyncExternalStore: Jp,
    useId: km,
    useHostTransitionStatus: sc,
    useFormState: dm,
    useActionState: dm,
    useOptimistic: function(e, t) {
      var n = St();
      return im(n, We, e, t);
    },
    useMemoCache: Ju,
    useCacheRefresh: Mm
  };
  cc.useEffectEvent = ym;
  var Nm = {
    readContext: jt,
    use: Rl,
    useCallback: Cm,
    useContext: jt,
    useEffect: rc,
    useImperativeHandle: xm,
    useInsertionEffect: bm,
    useLayoutEffect: vm,
    useMemo: wm,
    useReducer: tc,
    useRef: hm,
    useState: function() {
      return tc(cn);
    },
    useDebugValue: ic,
    useDeferredValue: function(e, t) {
      var n = St();
      return We === null ? oc(n, e, t) : Em(
        n,
        We.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = tc(cn)[0], t = St().memoizedState;
      return [
        typeof e == "boolean" ? e : Ji(e),
        t
      ];
    },
    useSyncExternalStore: Jp,
    useId: km,
    useHostTransitionStatus: sc,
    useFormState: mm,
    useActionState: mm,
    useOptimistic: function(e, t) {
      var n = St();
      return We !== null ? im(n, We, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: Ju,
    useCacheRefresh: Mm
  };
  Nm.useEffectEvent = ym;
  function fc(e, t, n, i) {
    t = e.memoizedState, n = n(i, t), n = n == null ? t : y({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var dc = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var i = fa(), s = Bn(i);
      s.payload = t, n != null && (s.callback = n), t = Dn(e, s, i), t !== null && (ea(t, e, i), Xi(t, e, i));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var i = fa(), s = Bn(i);
      s.tag = 1, s.payload = t, n != null && (s.callback = n), t = Dn(e, s, i), t !== null && (ea(t, e, i), Xi(t, e, i));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = fa(), i = Bn(n);
      i.tag = 2, t != null && (i.callback = t), t = Dn(e, i, n), t !== null && (ea(t, e, n), Xi(t, e, n));
    }
  };
  function _m(e, t, n, i, s, c, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, c, m) : t.prototype && t.prototype.isPureReactComponent ? !$i(n, i) || !$i(s, c) : !0;
  }
  function jm(e, t, n, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, i), t.state !== e && dc.enqueueReplaceState(t, t.state, null);
  }
  function br(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var i in t)
        i !== "ref" && (n[i] = t[i]);
    }
    if (e = e.defaultProps) {
      n === t && (n = y({}, n));
      for (var s in e)
        n[s] === void 0 && (n[s] = e[s]);
    }
    return n;
  }
  function Lm(e) {
    sl(e);
  }
  function qm(e) {
    console.error(e);
  }
  function Um(e) {
    sl(e);
  }
  function Ol(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Hm(e, t, n) {
    try {
      var i = e.onCaughtError;
      i(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  function pc(e, t, n) {
    return n = Bn(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Ol(e, t);
    }, n;
  }
  function $m(e) {
    return e = Bn(e), e.tag = 3, e;
  }
  function Gm(e, t, n, i) {
    var s = n.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var c = i.value;
      e.payload = function() {
        return s(c);
      }, e.callback = function() {
        Hm(t, n, i);
      };
    }
    var m = n.stateNode;
    m !== null && typeof m.componentDidCatch == "function" && (e.callback = function() {
      Hm(t, n, i), typeof s != "function" && (Un === null ? Un = /* @__PURE__ */ new Set([this]) : Un.add(this));
      var v = i.stack;
      this.componentDidCatch(i.value, {
        componentStack: v !== null ? v : ""
      });
    });
  }
  function Nb(e, t, n, i, s) {
    if (n.flags |= 32768, i !== null && typeof i == "object" && typeof i.then == "function") {
      if (t = n.alternate, t !== null && Fr(
        t,
        n,
        s,
        !0
      ), n = la.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
            return Ea === null ? Yl() : n.alternate === null && gt === 0 && (gt = 3), n.flags &= -257, n.flags |= 65536, n.lanes = s, i === bl ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([i]) : t.add(i), qc(e, i, s)), !1;
          case 22:
            return n.flags |= 65536, i === bl ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([i])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([i]) : n.add(i)), qc(e, i, s)), !1;
        }
        throw Error(l(435, n.tag));
      }
      return qc(e, i, s), Yl(), !1;
    }
    if (Ue)
      return t = la.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = s, i !== Bu && (e = Error(l(422), { cause: i }), Pi(Sa(e, n)))) : (i !== Bu && (t = Error(l(423), {
        cause: i
      }), Pi(
        Sa(t, n)
      )), e = e.current.alternate, e.flags |= 65536, s &= -s, e.lanes |= s, i = Sa(i, n), s = pc(
        e.stateNode,
        i,
        s
      ), Yu(e, s), gt !== 4 && (gt = 2)), !1;
    var c = Error(l(520), { cause: i });
    if (c = Sa(c, n), uo === null ? uo = [c] : uo.push(c), gt !== 4 && (gt = 2), t === null) return !0;
    i = Sa(i, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = s & -s, n.lanes |= e, e = pc(n.stateNode, i, e), Yu(n, e), !1;
        case 1:
          if (t = n.type, c = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (Un === null || !Un.has(c))))
            return n.flags |= 65536, s &= -s, n.lanes |= s, s = $m(s), Gm(
              s,
              e,
              n,
              i
            ), Yu(n, s), !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var mc = Error(l(461)), Tt = !1;
  function Lt(e, t, n, i) {
    t.child = e === null ? Kp(t, null, n, i) : gr(
      t,
      e.child,
      n,
      i
    );
  }
  function Ym(e, t, n, i, s) {
    n = n.render;
    var c = t.ref;
    if ("ref" in i) {
      var m = {};
      for (var v in i)
        v !== "ref" && (m[v] = i[v]);
    } else m = i;
    return dr(t), i = Xu(
      e,
      t,
      n,
      m,
      c,
      s
    ), v = Qu(), e !== null && !Tt ? (Zu(e, t, s), fn(e, t, s)) : (Ue && v && zu(t), t.flags |= 1, Lt(e, t, i, s), t.child);
  }
  function Pm(e, t, n, i, s) {
    if (e === null) {
      var c = n.type;
      return typeof c == "function" && !Au(c) && c.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = c, Vm(
        e,
        t,
        c,
        i,
        s
      )) : (e = dl(
        n.type,
        null,
        i,
        t,
        t.mode,
        s
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, !Cc(e, s)) {
      var m = c.memoizedProps;
      if (n = n.compare, n = n !== null ? n : $i, n(m, i) && e.ref === t.ref)
        return fn(e, t, s);
    }
    return t.flags |= 1, e = rn(c, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Vm(e, t, n, i, s) {
    if (e !== null) {
      var c = e.memoizedProps;
      if ($i(c, i) && e.ref === t.ref)
        if (Tt = !1, t.pendingProps = i = c, Cc(e, s))
          (e.flags & 131072) !== 0 && (Tt = !0);
        else
          return t.lanes = e.lanes, fn(e, t, s);
    }
    return hc(
      e,
      t,
      n,
      i,
      s
    );
  }
  function Km(e, t, n, i) {
    var s = i.children, c = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), i.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | n : n, e !== null) {
          for (i = t.child = e.child, s = 0; i !== null; )
            s = s | i.lanes | i.childLanes, i = i.sibling;
          i = s & ~c;
        } else i = 0, t.child = null;
        return Fm(
          e,
          t,
          c,
          n,
          i
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && gl(
          t,
          c !== null ? c.cachePool : null
        ), c !== null ? Xp(t, c) : Vu(), Qp(t);
      else
        return i = t.lanes = 536870912, Fm(
          e,
          t,
          c !== null ? c.baseLanes | n : n,
          n,
          i
        );
    } else
      c !== null ? (gl(t, c.cachePool), Xp(t, c), _n(), t.memoizedState = null) : (e !== null && gl(t, null), Vu(), _n());
    return Lt(e, t, s, n), t.child;
  }
  function ao(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Fm(e, t, n, i, s) {
    var c = Uu();
    return c = c === null ? null : { parent: wt._currentValue, pool: c }, t.memoizedState = {
      baseLanes: n,
      cachePool: c
    }, e !== null && gl(t, null), Vu(), Qp(t), e !== null && Fr(e, t, i, !0), t.childLanes = s, null;
  }
  function Bl(e, t) {
    return t = Nl(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Im(e, t, n) {
    return gr(t, e.child, null, n), e = Bl(t, t.pendingProps), e.flags |= 2, sa(t), t.memoizedState = null, e;
  }
  function _b(e, t, n) {
    var i = t.pendingProps, s = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ue) {
        if (i.mode === "hidden")
          return e = Bl(t, i), t.lanes = 536870912, ao(null, e);
        if (Fu(t), (e = st) ? (e = og(
          e,
          wa
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: An !== null ? { id: Ha, overflow: $a } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Op(e), n.return = t, t.child = n, _t = t, st = null)) : e = null, e === null) throw Mn(t);
        return t.lanes = 536870912, null;
      }
      return Bl(t, i);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var m = c.dehydrated;
      if (Fu(t), s)
        if (t.flags & 256)
          t.flags &= -257, t = Im(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(l(558));
      else if (Tt || Fr(e, t, n, !1), s = (n & e.childLanes) !== 0, Tt || s) {
        if (i = at, i !== null && (m = qd(i, n), m !== 0 && m !== c.retryLane))
          throw c.retryLane = m, sr(e, m), ea(i, e, m), mc;
        Yl(), t = Im(
          e,
          t,
          n
        );
      } else
        e = c.treeContext, st = Ta(m.nextSibling), _t = t, Ue = !0, kn = null, wa = !1, e !== null && Np(t, e), t = Bl(t, i), t.flags |= 4096;
      return t;
    }
    return e = rn(e.child, {
      mode: i.mode,
      children: i.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Dl(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(l(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function hc(e, t, n, i, s) {
    return dr(t), n = Xu(
      e,
      t,
      n,
      i,
      void 0,
      s
    ), i = Qu(), e !== null && !Tt ? (Zu(e, t, s), fn(e, t, s)) : (Ue && i && zu(t), t.flags |= 1, Lt(e, t, n, s), t.child);
  }
  function Xm(e, t, n, i, s, c) {
    return dr(t), t.updateQueue = null, n = Wp(
      t,
      i,
      n,
      s
    ), Zp(e), i = Qu(), e !== null && !Tt ? (Zu(e, t, c), fn(e, t, c)) : (Ue && i && zu(t), t.flags |= 1, Lt(e, t, n, c), t.child);
  }
  function Qm(e, t, n, i, s) {
    if (dr(t), t.stateNode === null) {
      var c = Yr, m = n.contextType;
      typeof m == "object" && m !== null && (c = jt(m)), c = new n(i, c), t.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = dc, t.stateNode = c, c._reactInternals = t, c = t.stateNode, c.props = i, c.state = t.memoizedState, c.refs = {}, $u(t), m = n.contextType, c.context = typeof m == "object" && m !== null ? jt(m) : Yr, c.state = t.memoizedState, m = n.getDerivedStateFromProps, typeof m == "function" && (fc(
        t,
        n,
        m,
        i
      ), c.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (m = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), m !== c.state && dc.enqueueReplaceState(c, c.state, null), Zi(t, i, c, s), Qi(), c.state = t.memoizedState), typeof c.componentDidMount == "function" && (t.flags |= 4194308), i = !0;
    } else if (e === null) {
      c = t.stateNode;
      var v = t.memoizedProps, k = br(n, v);
      c.props = k;
      var q = c.context, F = n.contextType;
      m = Yr, typeof F == "object" && F !== null && (m = jt(F));
      var W = n.getDerivedStateFromProps;
      F = typeof W == "function" || typeof c.getSnapshotBeforeUpdate == "function", v = t.pendingProps !== v, F || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (v || q !== m) && jm(
        t,
        c,
        i,
        m
      ), On = !1;
      var U = t.memoizedState;
      c.state = U, Zi(t, i, c, s), Qi(), q = t.memoizedState, v || U !== q || On ? (typeof W == "function" && (fc(
        t,
        n,
        W,
        i
      ), q = t.memoizedState), (k = On || _m(
        t,
        n,
        k,
        i,
        U,
        q,
        m
      )) ? (F || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = q), c.props = i, c.state = q, c.context = m, i = k) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      c = t.stateNode, Gu(e, t), m = t.memoizedProps, F = br(n, m), c.props = F, W = t.pendingProps, U = c.context, q = n.contextType, k = Yr, typeof q == "object" && q !== null && (k = jt(q)), v = n.getDerivedStateFromProps, (q = typeof v == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (m !== W || U !== k) && jm(
        t,
        c,
        i,
        k
      ), On = !1, U = t.memoizedState, c.state = U, Zi(t, i, c, s), Qi();
      var Y = t.memoizedState;
      m !== W || U !== Y || On || e !== null && e.dependencies !== null && ml(e.dependencies) ? (typeof v == "function" && (fc(
        t,
        n,
        v,
        i
      ), Y = t.memoizedState), (F = On || _m(
        t,
        n,
        F,
        i,
        U,
        Y,
        k
      ) || e !== null && e.dependencies !== null && ml(e.dependencies)) ? (q || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(i, Y, k), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(
        i,
        Y,
        k
      )), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || m === e.memoizedProps && U === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && U === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = Y), c.props = i, c.state = Y, c.context = k, i = F) : (typeof c.componentDidUpdate != "function" || m === e.memoizedProps && U === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && U === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return c = i, Dl(e, t), i = (t.flags & 128) !== 0, c || i ? (c = t.stateNode, n = i && typeof n.getDerivedStateFromError != "function" ? null : c.render(), t.flags |= 1, e !== null && i ? (t.child = gr(
      t,
      e.child,
      null,
      s
    ), t.child = gr(
      t,
      null,
      n,
      s
    )) : Lt(e, t, n, s), t.memoizedState = c.state, e = t.child) : e = fn(
      e,
      t,
      s
    ), e;
  }
  function Zm(e, t, n, i) {
    return cr(), t.flags |= 256, Lt(e, t, n, i), t.child;
  }
  var gc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function yc(e) {
    return { baseLanes: e, cachePool: Hp() };
  }
  function bc(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= ca), e;
  }
  function Wm(e, t, n) {
    var i = t.pendingProps, s = !1, c = (t.flags & 128) !== 0, m;
    if ((m = c) || (m = e !== null && e.memoizedState === null ? !1 : (vt.current & 2) !== 0), m && (s = !0, t.flags &= -129), m = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ue) {
        if (s ? Nn(t) : _n(), (e = st) ? (e = og(
          e,
          wa
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: An !== null ? { id: Ha, overflow: $a } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Op(e), n.return = t, t.child = n, _t = t, st = null)) : e = null, e === null) throw Mn(t);
        return ef(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var v = i.children;
      return i = i.fallback, s ? (_n(), s = t.mode, v = Nl(
        { mode: "hidden", children: v },
        s
      ), i = ur(
        i,
        s,
        n,
        null
      ), v.return = t, i.return = t, v.sibling = i, t.child = v, i = t.child, i.memoizedState = yc(n), i.childLanes = bc(
        e,
        m,
        n
      ), t.memoizedState = gc, ao(null, i)) : (Nn(t), vc(t, v));
    }
    var k = e.memoizedState;
    if (k !== null && (v = k.dehydrated, v !== null)) {
      if (c)
        t.flags & 256 ? (Nn(t), t.flags &= -257, t = Sc(
          e,
          t,
          n
        )) : t.memoizedState !== null ? (_n(), t.child = e.child, t.flags |= 128, t = null) : (_n(), v = i.fallback, s = t.mode, i = Nl(
          { mode: "visible", children: i.children },
          s
        ), v = ur(
          v,
          s,
          n,
          null
        ), v.flags |= 2, i.return = t, v.return = t, i.sibling = v, t.child = i, gr(
          t,
          e.child,
          null,
          n
        ), i = t.child, i.memoizedState = yc(n), i.childLanes = bc(
          e,
          m,
          n
        ), t.memoizedState = gc, t = ao(null, i));
      else if (Nn(t), ef(v)) {
        if (m = v.nextSibling && v.nextSibling.dataset, m) var q = m.dgst;
        m = q, i = Error(l(419)), i.stack = "", i.digest = m, Pi({ value: i, source: null, stack: null }), t = Sc(
          e,
          t,
          n
        );
      } else if (Tt || Fr(e, t, n, !1), m = (n & e.childLanes) !== 0, Tt || m) {
        if (m = at, m !== null && (i = qd(m, n), i !== 0 && i !== k.retryLane))
          throw k.retryLane = i, sr(e, i), ea(m, e, i), mc;
        Jc(v) || Yl(), t = Sc(
          e,
          t,
          n
        );
      } else
        Jc(v) ? (t.flags |= 192, t.child = e.child, t = null) : (e = k.treeContext, st = Ta(
          v.nextSibling
        ), _t = t, Ue = !0, kn = null, wa = !1, e !== null && Np(t, e), t = vc(
          t,
          i.children
        ), t.flags |= 4096);
      return t;
    }
    return s ? (_n(), v = i.fallback, s = t.mode, k = e.child, q = k.sibling, i = rn(k, {
      mode: "hidden",
      children: i.children
    }), i.subtreeFlags = k.subtreeFlags & 65011712, q !== null ? v = rn(
      q,
      v
    ) : (v = ur(
      v,
      s,
      n,
      null
    ), v.flags |= 2), v.return = t, i.return = t, i.sibling = v, t.child = i, ao(null, i), i = t.child, v = e.child.memoizedState, v === null ? v = yc(n) : (s = v.cachePool, s !== null ? (k = wt._currentValue, s = s.parent !== k ? { parent: k, pool: k } : s) : s = Hp(), v = {
      baseLanes: v.baseLanes | n,
      cachePool: s
    }), i.memoizedState = v, i.childLanes = bc(
      e,
      m,
      n
    ), t.memoizedState = gc, ao(e.child, i)) : (Nn(t), n = e.child, e = n.sibling, n = rn(n, {
      mode: "visible",
      children: i.children
    }), n.return = t, n.sibling = null, e !== null && (m = t.deletions, m === null ? (t.deletions = [e], t.flags |= 16) : m.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function vc(e, t) {
    return t = Nl(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Nl(e, t) {
    return e = oa(22, e, null, t), e.lanes = 0, e;
  }
  function Sc(e, t, n) {
    return gr(t, e.child, null, n), e = vc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Jm(e, t, n) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), _u(e.return, t, n);
  }
  function xc(e, t, n, i, s, c) {
    var m = e.memoizedState;
    m === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: i,
      tail: n,
      tailMode: s,
      treeForkCount: c
    } : (m.isBackwards = t, m.rendering = null, m.renderingStartTime = 0, m.last = i, m.tail = n, m.tailMode = s, m.treeForkCount = c);
  }
  function eh(e, t, n) {
    var i = t.pendingProps, s = i.revealOrder, c = i.tail;
    i = i.children;
    var m = vt.current, v = (m & 2) !== 0;
    if (v ? (m = m & 1 | 2, t.flags |= 128) : m &= 1, ie(vt, m), Lt(e, t, i, n), i = Ue ? Yi : 0, !v && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Jm(e, n, t);
        else if (e.tag === 19)
          Jm(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (s) {
      case "forwards":
        for (n = t.child, s = null; n !== null; )
          e = n.alternate, e !== null && Cl(e) === null && (s = n), n = n.sibling;
        n = s, n === null ? (s = t.child, t.child = null) : (s = n.sibling, n.sibling = null), xc(
          t,
          !1,
          s,
          n,
          c,
          i
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (n = null, s = t.child, t.child = null; s !== null; ) {
          if (e = s.alternate, e !== null && Cl(e) === null) {
            t.child = s;
            break;
          }
          e = s.sibling, s.sibling = n, n = s, s = e;
        }
        xc(
          t,
          !0,
          n,
          null,
          c,
          i
        );
        break;
      case "together":
        xc(
          t,
          !1,
          null,
          null,
          void 0,
          i
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function fn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), qn |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Fr(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(l(153));
    if (t.child !== null) {
      for (e = t.child, n = rn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = rn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Cc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ml(e)));
  }
  function jb(e, t, n) {
    switch (t.tag) {
      case 3:
        ot(t, t.stateNode.containerInfo), zn(t, wt, e.memoizedState.cache), cr();
        break;
      case 27:
      case 5:
        na(t);
        break;
      case 4:
        ot(t, t.stateNode.containerInfo);
        break;
      case 10:
        zn(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Fu(t), null;
        break;
      case 13:
        var i = t.memoizedState;
        if (i !== null)
          return i.dehydrated !== null ? (Nn(t), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Wm(e, t, n) : (Nn(t), e = fn(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        Nn(t);
        break;
      case 19:
        var s = (e.flags & 128) !== 0;
        if (i = (n & t.childLanes) !== 0, i || (Fr(
          e,
          t,
          n,
          !1
        ), i = (n & t.childLanes) !== 0), s) {
          if (i)
            return eh(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), ie(vt, vt.current), i) break;
        return null;
      case 22:
        return t.lanes = 0, Km(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        zn(t, wt, e.memoizedState.cache);
    }
    return fn(e, t, n);
  }
  function th(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Tt = !0;
      else {
        if (!Cc(e, n) && (t.flags & 128) === 0)
          return Tt = !1, jb(
            e,
            t,
            n
          );
        Tt = (e.flags & 131072) !== 0;
      }
    else
      Tt = !1, Ue && (t.flags & 1048576) !== 0 && Dp(t, Yi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var i = t.pendingProps;
          if (e = mr(t.elementType), t.type = e, typeof e == "function")
            Au(e) ? (i = br(e, i), t.tag = 1, t = Qm(
              null,
              t,
              e,
              i,
              n
            )) : (t.tag = 0, t = hc(
              null,
              t,
              e,
              i,
              n
            ));
          else {
            if (e != null) {
              var s = e.$$typeof;
              if (s === j) {
                t.tag = 11, t = Ym(
                  null,
                  t,
                  e,
                  i,
                  n
                );
                break e;
              } else if (s === H) {
                t.tag = 14, t = Pm(
                  null,
                  t,
                  e,
                  i,
                  n
                );
                break e;
              }
            }
            throw t = ue(e) || e, Error(l(306, t, ""));
          }
        }
        return t;
      case 0:
        return hc(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return i = t.type, s = br(
          i,
          t.pendingProps
        ), Qm(
          e,
          t,
          i,
          s,
          n
        );
      case 3:
        e: {
          if (ot(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(l(387));
          i = t.pendingProps;
          var c = t.memoizedState;
          s = c.element, Gu(e, t), Zi(t, i, null, n);
          var m = t.memoizedState;
          if (i = m.cache, zn(t, wt, i), i !== c.cache && ju(
            t,
            [wt],
            n,
            !0
          ), Qi(), i = m.element, c.isDehydrated)
            if (c = {
              element: i,
              isDehydrated: !1,
              cache: m.cache
            }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
              t = Zm(
                e,
                t,
                i,
                n
              );
              break e;
            } else if (i !== s) {
              s = Sa(
                Error(l(424)),
                t
              ), Pi(s), t = Zm(
                e,
                t,
                i,
                n
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (st = Ta(e.firstChild), _t = t, Ue = !0, kn = null, wa = !0, n = Kp(
                t,
                null,
                i,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 4096, n = n.sibling;
            }
          else {
            if (cr(), i === s) {
              t = fn(
                e,
                t,
                n
              );
              break e;
            }
            Lt(e, t, i, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Dl(e, t), e === null ? (n = dg(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : Ue || (n = t.type, e = t.pendingProps, i = Ql(
          xe.current
        ).createElement(n), i[Nt] = t, i[It] = e, qt(i, n, e), zt(i), t.stateNode = i) : t.memoizedState = dg(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return na(t), e === null && Ue && (i = t.stateNode = ug(
          t.type,
          t.pendingProps,
          xe.current
        ), _t = t, wa = !0, s = st, Yn(t.type) ? (tf = s, st = Ta(i.firstChild)) : st = s), Lt(
          e,
          t,
          t.pendingProps.children,
          n
        ), Dl(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ue && ((s = i = st) && (i = dv(
          i,
          t.type,
          t.pendingProps,
          wa
        ), i !== null ? (t.stateNode = i, _t = t, st = Ta(i.firstChild), wa = !1, s = !0) : s = !1), s || Mn(t)), na(t), s = t.type, c = t.pendingProps, m = e !== null ? e.memoizedProps : null, i = c.children, Qc(s, c) ? i = null : m !== null && Qc(s, m) && (t.flags |= 32), t.memoizedState !== null && (s = Xu(
          e,
          t,
          Ab,
          null,
          null,
          n
        ), bo._currentValue = s), Dl(e, t), Lt(e, t, i, n), t.child;
      case 6:
        return e === null && Ue && ((e = n = st) && (n = pv(
          n,
          t.pendingProps,
          wa
        ), n !== null ? (t.stateNode = n, _t = t, st = null, e = !0) : e = !1), e || Mn(t)), null;
      case 13:
        return Wm(e, t, n);
      case 4:
        return ot(
          t,
          t.stateNode.containerInfo
        ), i = t.pendingProps, e === null ? t.child = gr(
          t,
          null,
          i,
          n
        ) : Lt(e, t, i, n), t.child;
      case 11:
        return Ym(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return Lt(
          e,
          t,
          t.pendingProps,
          n
        ), t.child;
      case 8:
        return Lt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return Lt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return i = t.pendingProps, zn(t, t.type, i.value), Lt(e, t, i.children, n), t.child;
      case 9:
        return s = t.type._context, i = t.pendingProps.children, dr(t), s = jt(s), i = i(s), t.flags |= 1, Lt(e, t, i, n), t.child;
      case 14:
        return Pm(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Vm(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return eh(e, t, n);
      case 31:
        return _b(e, t, n);
      case 22:
        return Km(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return dr(t), i = jt(wt), e === null ? (s = Uu(), s === null && (s = at, c = Lu(), s.pooledCache = c, c.refCount++, c !== null && (s.pooledCacheLanes |= n), s = c), t.memoizedState = { parent: i, cache: s }, $u(t), zn(t, wt, s)) : ((e.lanes & n) !== 0 && (Gu(e, t), Zi(t, null, null, n), Qi()), s = e.memoizedState, c = t.memoizedState, s.parent !== i ? (s = { parent: i, cache: i }, t.memoizedState = s, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = s), zn(t, wt, i)) : (i = c.cache, zn(t, wt, i), i !== s.cache && ju(
          t,
          [wt],
          n,
          !0
        ))), Lt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(l(156, t.tag));
  }
  function dn(e) {
    e.flags |= 4;
  }
  function wc(e, t, n, i, s) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (s & 335544128) === s)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (kh()) e.flags |= 8192;
        else
          throw hr = bl, Hu;
    } else e.flags &= -16777217;
  }
  function ah(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !yg(t))
      if (kh()) e.flags |= 8192;
      else
        throw hr = bl, Hu;
  }
  function _l(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? _d() : 536870912, e.lanes |= t, ii |= t);
  }
  function no(e, t) {
    if (!Ue)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
          break;
        case "collapsed":
          n = e.tail;
          for (var i = null; n !== null; )
            n.alternate !== null && (i = n), n = n.sibling;
          i === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : i.sibling = null;
      }
  }
  function ut(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, i = 0;
    if (t)
      for (var s = e.child; s !== null; )
        n |= s.lanes | s.childLanes, i |= s.subtreeFlags & 65011712, i |= s.flags & 65011712, s.return = e, s = s.sibling;
    else
      for (s = e.child; s !== null; )
        n |= s.lanes | s.childLanes, i |= s.subtreeFlags, i |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= i, e.childLanes = n, t;
  }
  function Lb(e, t, n) {
    var i = t.pendingProps;
    switch (Ou(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return ut(t), null;
      case 1:
        return ut(t), null;
      case 3:
        return n = t.stateNode, i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), sn(wt), Fe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Kr(t) ? dn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Du())), ut(t), null;
      case 26:
        var s = t.type, c = t.memoizedState;
        return e === null ? (dn(t), c !== null ? (ut(t), ah(t, c)) : (ut(t), wc(
          t,
          s,
          null,
          i,
          n
        ))) : c ? c !== e.memoizedState ? (dn(t), ut(t), ah(t, c)) : (ut(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== i && dn(t), ut(t), wc(
          t,
          s,
          e,
          i,
          n
        )), null;
      case 27:
        if (Ct(t), n = xe.current, s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && dn(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(l(166));
            return ut(t), null;
          }
          e = oe.current, Kr(t) ? _p(t) : (e = ug(s, i, n), t.stateNode = e, dn(t));
        }
        return ut(t), null;
      case 5:
        if (Ct(t), s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && dn(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(l(166));
            return ut(t), null;
          }
          if (c = oe.current, Kr(t))
            _p(t);
          else {
            var m = Ql(
              xe.current
            );
            switch (c) {
              case 1:
                c = m.createElementNS(
                  "http://www.w3.org/2000/svg",
                  s
                );
                break;
              case 2:
                c = m.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  s
                );
                break;
              default:
                switch (s) {
                  case "svg":
                    c = m.createElementNS(
                      "http://www.w3.org/2000/svg",
                      s
                    );
                    break;
                  case "math":
                    c = m.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      s
                    );
                    break;
                  case "script":
                    c = m.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(
                      c.firstChild
                    );
                    break;
                  case "select":
                    c = typeof i.is == "string" ? m.createElement("select", {
                      is: i.is
                    }) : m.createElement("select"), i.multiple ? c.multiple = !0 : i.size && (c.size = i.size);
                    break;
                  default:
                    c = typeof i.is == "string" ? m.createElement(s, { is: i.is }) : m.createElement(s);
                }
            }
            c[Nt] = t, c[It] = i;
            e: for (m = t.child; m !== null; ) {
              if (m.tag === 5 || m.tag === 6)
                c.appendChild(m.stateNode);
              else if (m.tag !== 4 && m.tag !== 27 && m.child !== null) {
                m.child.return = m, m = m.child;
                continue;
              }
              if (m === t) break e;
              for (; m.sibling === null; ) {
                if (m.return === null || m.return === t)
                  break e;
                m = m.return;
              }
              m.sibling.return = m.return, m = m.sibling;
            }
            t.stateNode = c;
            e: switch (qt(c, s, i), s) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                i = !!i.autoFocus;
                break e;
              case "img":
                i = !0;
                break e;
              default:
                i = !1;
            }
            i && dn(t);
          }
        }
        return ut(t), wc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== i && dn(t);
        else {
          if (typeof i != "string" && t.stateNode === null)
            throw Error(l(166));
          if (e = xe.current, Kr(t)) {
            if (e = t.stateNode, n = t.memoizedProps, i = null, s = _t, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  i = s.memoizedProps;
              }
            e[Nt] = t, e = !!(e.nodeValue === n || i !== null && i.suppressHydrationWarning === !0 || Wh(e.nodeValue, n)), e || Mn(t, !0);
          } else
            e = Ql(e).createTextNode(
              i
            ), e[Nt] = t, t.stateNode = e;
        }
        return ut(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (i = Kr(t), n !== null) {
            if (e === null) {
              if (!i) throw Error(l(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(557));
              e[Nt] = t;
            } else
              cr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ut(t), e = !1;
          } else
            n = Du(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (sa(t), t) : (sa(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(l(558));
        }
        return ut(t), null;
      case 13:
        if (i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (s = Kr(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(l(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(l(317));
              s[Nt] = t;
            } else
              cr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ut(t), s = !1;
          } else
            s = Du(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return t.flags & 256 ? (sa(t), t) : (sa(t), null);
        }
        return sa(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = i !== null, e = e !== null && e.memoizedState !== null, n && (i = t.child, s = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (s = i.alternate.memoizedState.cachePool.pool), c = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (c = i.memoizedState.cachePool.pool), c !== s && (i.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), _l(t, t.updateQueue), ut(t), null);
      case 4:
        return Fe(), e === null && Vc(t.stateNode.containerInfo), ut(t), null;
      case 10:
        return sn(t.type), ut(t), null;
      case 19:
        if (P(vt), i = t.memoizedState, i === null) return ut(t), null;
        if (s = (t.flags & 128) !== 0, c = i.rendering, c === null)
          if (s) no(i, !1);
          else {
            if (gt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (c = Cl(e), c !== null) {
                  for (t.flags |= 128, no(i, !1), e = c.updateQueue, t.updateQueue = e, _l(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    zp(n, e), n = n.sibling;
                  return ie(
                    vt,
                    vt.current & 1 | 2
                  ), Ue && on(t, i.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            i.tail !== null && kt() > Hl && (t.flags |= 128, s = !0, no(i, !1), t.lanes = 4194304);
          }
        else {
          if (!s)
            if (e = Cl(c), e !== null) {
              if (t.flags |= 128, s = !0, e = e.updateQueue, t.updateQueue = e, _l(t, e), no(i, !0), i.tail === null && i.tailMode === "hidden" && !c.alternate && !Ue)
                return ut(t), null;
            } else
              2 * kt() - i.renderingStartTime > Hl && n !== 536870912 && (t.flags |= 128, s = !0, no(i, !1), t.lanes = 4194304);
          i.isBackwards ? (c.sibling = t.child, t.child = c) : (e = i.last, e !== null ? e.sibling = c : t.child = c, i.last = c);
        }
        return i.tail !== null ? (e = i.tail, i.rendering = e, i.tail = e.sibling, i.renderingStartTime = kt(), e.sibling = null, n = vt.current, ie(
          vt,
          s ? n & 1 | 2 : n & 1
        ), Ue && on(t, i.treeForkCount), e) : (ut(t), null);
      case 22:
      case 23:
        return sa(t), Ku(), i = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== i && (t.flags |= 8192) : i && (t.flags |= 8192), i ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (ut(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ut(t), n = t.updateQueue, n !== null && _l(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), i = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), i !== n && (t.flags |= 2048), e !== null && P(pr), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), sn(wt), ut(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(l(156, t.tag));
  }
  function qb(e, t) {
    switch (Ou(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return sn(wt), Fe(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ct(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (sa(t), t.alternate === null)
            throw Error(l(340));
          cr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (sa(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(l(340));
          cr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return P(vt), null;
      case 4:
        return Fe(), null;
      case 10:
        return sn(t.type), null;
      case 22:
      case 23:
        return sa(t), Ku(), e !== null && P(pr), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return sn(wt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function nh(e, t) {
    switch (Ou(t), t.tag) {
      case 3:
        sn(wt), Fe();
        break;
      case 26:
      case 27:
      case 5:
        Ct(t);
        break;
      case 4:
        Fe();
        break;
      case 31:
        t.memoizedState !== null && sa(t);
        break;
      case 13:
        sa(t);
        break;
      case 19:
        P(vt);
        break;
      case 10:
        sn(t.type);
        break;
      case 22:
      case 23:
        sa(t), Ku(), e !== null && P(pr);
        break;
      case 24:
        sn(wt);
    }
  }
  function ro(e, t) {
    try {
      var n = t.updateQueue, i = n !== null ? n.lastEffect : null;
      if (i !== null) {
        var s = i.next;
        n = s;
        do {
          if ((n.tag & e) === e) {
            i = void 0;
            var c = n.create, m = n.inst;
            i = c(), m.destroy = i;
          }
          n = n.next;
        } while (n !== s);
      }
    } catch (v) {
      Xe(t, t.return, v);
    }
  }
  function jn(e, t, n) {
    try {
      var i = t.updateQueue, s = i !== null ? i.lastEffect : null;
      if (s !== null) {
        var c = s.next;
        i = c;
        do {
          if ((i.tag & e) === e) {
            var m = i.inst, v = m.destroy;
            if (v !== void 0) {
              m.destroy = void 0, s = t;
              var k = n, q = v;
              try {
                q();
              } catch (F) {
                Xe(
                  s,
                  k,
                  F
                );
              }
            }
          }
          i = i.next;
        } while (i !== c);
      }
    } catch (F) {
      Xe(t, t.return, F);
    }
  }
  function rh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Ip(t, n);
      } catch (i) {
        Xe(e, e.return, i);
      }
    }
  }
  function ih(e, t, n) {
    n.props = br(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (i) {
      Xe(e, t, i);
    }
  }
  function io(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var i = e.stateNode;
            break;
          case 30:
            i = e.stateNode;
            break;
          default:
            i = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(i) : n.current = i;
      }
    } catch (s) {
      Xe(e, t, s);
    }
  }
  function Ga(e, t) {
    var n = e.ref, i = e.refCleanup;
    if (n !== null)
      if (typeof i == "function")
        try {
          i();
        } catch (s) {
          Xe(e, t, s);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (s) {
          Xe(e, t, s);
        }
      else n.current = null;
  }
  function oh(e) {
    var t = e.type, n = e.memoizedProps, i = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && i.focus();
          break e;
        case "img":
          n.src ? i.src = n.src : n.srcSet && (i.srcset = n.srcSet);
      }
    } catch (s) {
      Xe(e, e.return, s);
    }
  }
  function Ec(e, t, n) {
    try {
      var i = e.stateNode;
      ov(i, e.type, n, t), i[It] = t;
    } catch (s) {
      Xe(e, e.return, s);
    }
  }
  function lh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Yn(e.type) || e.tag === 4;
  }
  function Tc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || lh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Yn(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Rc(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6)
      e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = an));
    else if (i !== 4 && (i === 27 && Yn(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null))
      for (Rc(e, t, n), e = e.sibling; e !== null; )
        Rc(e, t, n), e = e.sibling;
  }
  function jl(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6)
      e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (i !== 4 && (i === 27 && Yn(e.type) && (n = e.stateNode), e = e.child, e !== null))
      for (jl(e, t, n), e = e.sibling; e !== null; )
        jl(e, t, n), e = e.sibling;
  }
  function sh(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var i = e.type, s = t.attributes; s.length; )
        t.removeAttributeNode(s[0]);
      qt(t, i, n), t[Nt] = e, t[It] = n;
    } catch (c) {
      Xe(e, e.return, c);
    }
  }
  var pn = !1, Rt = !1, Ac = !1, uh = typeof WeakSet == "function" ? WeakSet : Set, Ot = null;
  function Ub(e, t) {
    if (e = e.containerInfo, Ic = ns, e = xp(e), Su(e)) {
      if ("selectionStart" in e)
        var n = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          n = (n = e.ownerDocument) && n.defaultView || window;
          var i = n.getSelection && n.getSelection();
          if (i && i.rangeCount !== 0) {
            n = i.anchorNode;
            var s = i.anchorOffset, c = i.focusNode;
            i = i.focusOffset;
            try {
              n.nodeType, c.nodeType;
            } catch {
              n = null;
              break e;
            }
            var m = 0, v = -1, k = -1, q = 0, F = 0, W = e, U = null;
            t: for (; ; ) {
              for (var Y; W !== n || s !== 0 && W.nodeType !== 3 || (v = m + s), W !== c || i !== 0 && W.nodeType !== 3 || (k = m + i), W.nodeType === 3 && (m += W.nodeValue.length), (Y = W.firstChild) !== null; )
                U = W, W = Y;
              for (; ; ) {
                if (W === e) break t;
                if (U === n && ++q === s && (v = m), U === c && ++F === i && (k = m), (Y = W.nextSibling) !== null) break;
                W = U, U = W.parentNode;
              }
              W = Y;
            }
            n = v === -1 || k === -1 ? null : { start: v, end: k };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Xc = { focusedElem: e, selectionRange: n }, ns = !1, Ot = t; Ot !== null; )
      if (t = Ot, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, Ot = e;
      else
        for (; Ot !== null; ) {
          switch (t = Ot, c = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (n = 0; n < e.length; n++)
                  s = e[n], s.ref.impl = s.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && c !== null) {
                e = void 0, n = t, s = c.memoizedProps, c = c.memoizedState, i = n.stateNode;
                try {
                  var pe = br(
                    n.type,
                    s
                  );
                  e = i.getSnapshotBeforeUpdate(
                    pe,
                    c
                  ), i.__reactInternalSnapshotBeforeUpdate = e;
                } catch (we) {
                  Xe(
                    n,
                    n.return,
                    we
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9)
                  Wc(e);
                else if (n === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Wc(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(l(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, Ot = e;
            break;
          }
          Ot = t.return;
        }
  }
  function ch(e, t, n) {
    var i = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        hn(e, n), i & 4 && ro(5, n);
        break;
      case 1:
        if (hn(e, n), i & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (m) {
              Xe(n, n.return, m);
            }
          else {
            var s = br(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                s,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (m) {
              Xe(
                n,
                n.return,
                m
              );
            }
          }
        i & 64 && rh(n), i & 512 && io(n, n.return);
        break;
      case 3:
        if (hn(e, n), i & 64 && (e = n.updateQueue, e !== null)) {
          if (t = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            Ip(e, t);
          } catch (m) {
            Xe(n, n.return, m);
          }
        }
        break;
      case 27:
        t === null && i & 4 && sh(n);
      case 26:
      case 5:
        hn(e, n), t === null && i & 4 && oh(n), i & 512 && io(n, n.return);
        break;
      case 12:
        hn(e, n);
        break;
      case 31:
        hn(e, n), i & 4 && ph(e, n);
        break;
      case 13:
        hn(e, n), i & 4 && mh(e, n), i & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Ib.bind(
          null,
          n
        ), mv(e, n))));
        break;
      case 22:
        if (i = n.memoizedState !== null || pn, !i) {
          t = t !== null && t.memoizedState !== null || Rt, s = pn;
          var c = Rt;
          pn = i, (Rt = t) && !c ? gn(
            e,
            n,
            (n.subtreeFlags & 8772) !== 0
          ) : hn(e, n), pn = s, Rt = c;
        }
        break;
      case 30:
        break;
      default:
        hn(e, n);
    }
  }
  function fh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, fh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && nu(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var dt = null, Qt = !1;
  function mn(e, t, n) {
    for (n = n.child; n !== null; )
      dh(e, t, n), n = n.sibling;
  }
  function dh(e, t, n) {
    if (ke && typeof ke.onCommitFiberUnmount == "function")
      try {
        ke.onCommitFiberUnmount(Ae, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Rt || Ga(n, t), mn(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Rt || Ga(n, t);
        var i = dt, s = Qt;
        Yn(n.type) && (dt = n.stateNode, Qt = !1), mn(
          e,
          t,
          n
        ), ho(n.stateNode), dt = i, Qt = s;
        break;
      case 5:
        Rt || Ga(n, t);
      case 6:
        if (i = dt, s = Qt, dt = null, mn(
          e,
          t,
          n
        ), dt = i, Qt = s, dt !== null)
          if (Qt)
            try {
              (dt.nodeType === 9 ? dt.body : dt.nodeName === "HTML" ? dt.ownerDocument.body : dt).removeChild(n.stateNode);
            } catch (c) {
              Xe(
                n,
                t,
                c
              );
            }
          else
            try {
              dt.removeChild(n.stateNode);
            } catch (c) {
              Xe(
                n,
                t,
                c
              );
            }
        break;
      case 18:
        dt !== null && (Qt ? (e = dt, rg(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), pi(e)) : rg(dt, n.stateNode));
        break;
      case 4:
        i = dt, s = Qt, dt = n.stateNode.containerInfo, Qt = !0, mn(
          e,
          t,
          n
        ), dt = i, Qt = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        jn(2, n, t), Rt || jn(4, n, t), mn(
          e,
          t,
          n
        );
        break;
      case 1:
        Rt || (Ga(n, t), i = n.stateNode, typeof i.componentWillUnmount == "function" && ih(
          n,
          t,
          i
        )), mn(
          e,
          t,
          n
        );
        break;
      case 21:
        mn(
          e,
          t,
          n
        );
        break;
      case 22:
        Rt = (i = Rt) || n.memoizedState !== null, mn(
          e,
          t,
          n
        ), Rt = i;
        break;
      default:
        mn(
          e,
          t,
          n
        );
    }
  }
  function ph(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        pi(e);
      } catch (n) {
        Xe(t, t.return, n);
      }
    }
  }
  function mh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        pi(e);
      } catch (n) {
        Xe(t, t.return, n);
      }
  }
  function Hb(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new uh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new uh()), t;
      default:
        throw Error(l(435, e.tag));
    }
  }
  function Ll(e, t) {
    var n = Hb(e);
    t.forEach(function(i) {
      if (!n.has(i)) {
        n.add(i);
        var s = Xb.bind(null, e, i);
        i.then(s, s);
      }
    });
  }
  function Zt(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var s = n[i], c = e, m = t, v = m;
        e: for (; v !== null; ) {
          switch (v.tag) {
            case 27:
              if (Yn(v.type)) {
                dt = v.stateNode, Qt = !1;
                break e;
              }
              break;
            case 5:
              dt = v.stateNode, Qt = !1;
              break e;
            case 3:
            case 4:
              dt = v.stateNode.containerInfo, Qt = !0;
              break e;
          }
          v = v.return;
        }
        if (dt === null) throw Error(l(160));
        dh(c, m, s), dt = null, Qt = !1, c = s.alternate, c !== null && (c.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        hh(t, e), t = t.sibling;
  }
  var Na = null;
  function hh(e, t) {
    var n = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Zt(t, e), Wt(e), i & 4 && (jn(3, e, e.return), ro(3, e), jn(5, e, e.return));
        break;
      case 1:
        Zt(t, e), Wt(e), i & 512 && (Rt || n === null || Ga(n, n.return)), i & 64 && pn && (e = e.updateQueue, e !== null && (i = e.callbacks, i !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? i : n.concat(i))));
        break;
      case 26:
        var s = Na;
        if (Zt(t, e), Wt(e), i & 512 && (Rt || n === null || Ga(n, n.return)), i & 4) {
          var c = n !== null ? n.memoizedState : null;
          if (i = e.memoizedState, n === null)
            if (i === null)
              if (e.stateNode === null) {
                e: {
                  i = e.type, n = e.memoizedProps, s = s.ownerDocument || s;
                  t: switch (i) {
                    case "title":
                      c = s.getElementsByTagName("title")[0], (!c || c[Bi] || c[Nt] || c.namespaceURI === "http://www.w3.org/2000/svg" || c.hasAttribute("itemprop")) && (c = s.createElement(i), s.head.insertBefore(
                        c,
                        s.querySelector("head > title")
                      )), qt(c, i, n), c[Nt] = e, zt(c), i = c;
                      break e;
                    case "link":
                      var m = hg(
                        "link",
                        "href",
                        s
                      ).get(i + (n.href || ""));
                      if (m) {
                        for (var v = 0; v < m.length; v++)
                          if (c = m[v], c.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && c.getAttribute("rel") === (n.rel == null ? null : n.rel) && c.getAttribute("title") === (n.title == null ? null : n.title) && c.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                            m.splice(v, 1);
                            break t;
                          }
                      }
                      c = s.createElement(i), qt(c, i, n), s.head.appendChild(c);
                      break;
                    case "meta":
                      if (m = hg(
                        "meta",
                        "content",
                        s
                      ).get(i + (n.content || ""))) {
                        for (v = 0; v < m.length; v++)
                          if (c = m[v], c.getAttribute("content") === (n.content == null ? null : "" + n.content) && c.getAttribute("name") === (n.name == null ? null : n.name) && c.getAttribute("property") === (n.property == null ? null : n.property) && c.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && c.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                            m.splice(v, 1);
                            break t;
                          }
                      }
                      c = s.createElement(i), qt(c, i, n), s.head.appendChild(c);
                      break;
                    default:
                      throw Error(l(468, i));
                  }
                  c[Nt] = e, zt(c), i = c;
                }
                e.stateNode = i;
              } else
                gg(
                  s,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = mg(
                s,
                i,
                e.memoizedProps
              );
          else
            c !== i ? (c === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : c.count--, i === null ? gg(
              s,
              e.type,
              e.stateNode
            ) : mg(
              s,
              i,
              e.memoizedProps
            )) : i === null && e.stateNode !== null && Ec(
              e,
              e.memoizedProps,
              n.memoizedProps
            );
        }
        break;
      case 27:
        Zt(t, e), Wt(e), i & 512 && (Rt || n === null || Ga(n, n.return)), n !== null && i & 4 && Ec(
          e,
          e.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (Zt(t, e), Wt(e), i & 512 && (Rt || n === null || Ga(n, n.return)), e.flags & 32) {
          s = e.stateNode;
          try {
            jr(s, "");
          } catch (pe) {
            Xe(e, e.return, pe);
          }
        }
        i & 4 && e.stateNode != null && (s = e.memoizedProps, Ec(
          e,
          s,
          n !== null ? n.memoizedProps : s
        )), i & 1024 && (Ac = !0);
        break;
      case 6:
        if (Zt(t, e), Wt(e), i & 4) {
          if (e.stateNode === null)
            throw Error(l(162));
          i = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = i;
          } catch (pe) {
            Xe(e, e.return, pe);
          }
        }
        break;
      case 3:
        if (Jl = null, s = Na, Na = Zl(t.containerInfo), Zt(t, e), Na = s, Wt(e), i & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            pi(t.containerInfo);
          } catch (pe) {
            Xe(e, e.return, pe);
          }
        Ac && (Ac = !1, gh(e));
        break;
      case 4:
        i = Na, Na = Zl(
          e.stateNode.containerInfo
        ), Zt(t, e), Wt(e), Na = i;
        break;
      case 12:
        Zt(t, e), Wt(e);
        break;
      case 31:
        Zt(t, e), Wt(e), i & 4 && (i = e.updateQueue, i !== null && (e.updateQueue = null, Ll(e, i)));
        break;
      case 13:
        Zt(t, e), Wt(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Ul = kt()), i & 4 && (i = e.updateQueue, i !== null && (e.updateQueue = null, Ll(e, i)));
        break;
      case 22:
        s = e.memoizedState !== null;
        var k = n !== null && n.memoizedState !== null, q = pn, F = Rt;
        if (pn = q || s, Rt = F || k, Zt(t, e), Rt = F, pn = q, Wt(e), i & 8192)
          e: for (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, s && (n === null || k || pn || Rt || vr(e)), n = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (n === null) {
                k = n = t;
                try {
                  if (c = k.stateNode, s)
                    m = c.style, typeof m.setProperty == "function" ? m.setProperty("display", "none", "important") : m.display = "none";
                  else {
                    v = k.stateNode;
                    var W = k.memoizedProps.style, U = W != null && W.hasOwnProperty("display") ? W.display : null;
                    v.style.display = U == null || typeof U == "boolean" ? "" : ("" + U).trim();
                  }
                } catch (pe) {
                  Xe(k, k.return, pe);
                }
              }
            } else if (t.tag === 6) {
              if (n === null) {
                k = t;
                try {
                  k.stateNode.nodeValue = s ? "" : k.memoizedProps;
                } catch (pe) {
                  Xe(k, k.return, pe);
                }
              }
            } else if (t.tag === 18) {
              if (n === null) {
                k = t;
                try {
                  var Y = k.stateNode;
                  s ? ig(Y, !0) : ig(k.stateNode, !1);
                } catch (pe) {
                  Xe(k, k.return, pe);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              n === t && (n = null), t = t.return;
            }
            n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
          }
        i & 4 && (i = e.updateQueue, i !== null && (n = i.retryQueue, n !== null && (i.retryQueue = null, Ll(e, n))));
        break;
      case 19:
        Zt(t, e), Wt(e), i & 4 && (i = e.updateQueue, i !== null && (e.updateQueue = null, Ll(e, i)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Zt(t, e), Wt(e);
    }
  }
  function Wt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, i = e.return; i !== null; ) {
          if (lh(i)) {
            n = i;
            break;
          }
          i = i.return;
        }
        if (n == null) throw Error(l(160));
        switch (n.tag) {
          case 27:
            var s = n.stateNode, c = Tc(e);
            jl(e, c, s);
            break;
          case 5:
            var m = n.stateNode;
            n.flags & 32 && (jr(m, ""), n.flags &= -33);
            var v = Tc(e);
            jl(e, v, m);
            break;
          case 3:
          case 4:
            var k = n.stateNode.containerInfo, q = Tc(e);
            Rc(
              e,
              q,
              k
            );
            break;
          default:
            throw Error(l(161));
        }
      } catch (F) {
        Xe(e, e.return, F);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function gh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        gh(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function hn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        ch(e, t.alternate, t), t = t.sibling;
  }
  function vr(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          jn(4, t, t.return), vr(t);
          break;
        case 1:
          Ga(t, t.return);
          var n = t.stateNode;
          typeof n.componentWillUnmount == "function" && ih(
            t,
            t.return,
            n
          ), vr(t);
          break;
        case 27:
          ho(t.stateNode);
        case 26:
        case 5:
          Ga(t, t.return), vr(t);
          break;
        case 22:
          t.memoizedState === null && vr(t);
          break;
        case 30:
          vr(t);
          break;
        default:
          vr(t);
      }
      e = e.sibling;
    }
  }
  function gn(e, t, n) {
    for (n = n && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var i = t.alternate, s = e, c = t, m = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          gn(
            s,
            c,
            n
          ), ro(4, c);
          break;
        case 1:
          if (gn(
            s,
            c,
            n
          ), i = c, s = i.stateNode, typeof s.componentDidMount == "function")
            try {
              s.componentDidMount();
            } catch (q) {
              Xe(i, i.return, q);
            }
          if (i = c, s = i.updateQueue, s !== null) {
            var v = i.stateNode;
            try {
              var k = s.shared.hiddenCallbacks;
              if (k !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < k.length; s++)
                  Fp(k[s], v);
            } catch (q) {
              Xe(i, i.return, q);
            }
          }
          n && m & 64 && rh(c), io(c, c.return);
          break;
        case 27:
          sh(c);
        case 26:
        case 5:
          gn(
            s,
            c,
            n
          ), n && i === null && m & 4 && oh(c), io(c, c.return);
          break;
        case 12:
          gn(
            s,
            c,
            n
          );
          break;
        case 31:
          gn(
            s,
            c,
            n
          ), n && m & 4 && ph(s, c);
          break;
        case 13:
          gn(
            s,
            c,
            n
          ), n && m & 4 && mh(s, c);
          break;
        case 22:
          c.memoizedState === null && gn(
            s,
            c,
            n
          ), io(c, c.return);
          break;
        case 30:
          break;
        default:
          gn(
            s,
            c,
            n
          );
      }
      t = t.sibling;
    }
  }
  function kc(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Vi(n));
  }
  function Mc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Vi(e));
  }
  function _a(e, t, n, i) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        yh(
          e,
          t,
          n,
          i
        ), t = t.sibling;
  }
  function yh(e, t, n, i) {
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        _a(
          e,
          t,
          n,
          i
        ), s & 2048 && ro(9, t);
        break;
      case 1:
        _a(
          e,
          t,
          n,
          i
        );
        break;
      case 3:
        _a(
          e,
          t,
          n,
          i
        ), s & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Vi(e)));
        break;
      case 12:
        if (s & 2048) {
          _a(
            e,
            t,
            n,
            i
          ), e = t.stateNode;
          try {
            var c = t.memoizedProps, m = c.id, v = c.onPostCommit;
            typeof v == "function" && v(
              m,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (k) {
            Xe(t, t.return, k);
          }
        } else
          _a(
            e,
            t,
            n,
            i
          );
        break;
      case 31:
        _a(
          e,
          t,
          n,
          i
        );
        break;
      case 13:
        _a(
          e,
          t,
          n,
          i
        );
        break;
      case 23:
        break;
      case 22:
        c = t.stateNode, m = t.alternate, t.memoizedState !== null ? c._visibility & 2 ? _a(
          e,
          t,
          n,
          i
        ) : oo(e, t) : c._visibility & 2 ? _a(
          e,
          t,
          n,
          i
        ) : (c._visibility |= 2, ai(
          e,
          t,
          n,
          i,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), s & 2048 && kc(m, t);
        break;
      case 24:
        _a(
          e,
          t,
          n,
          i
        ), s & 2048 && Mc(t.alternate, t);
        break;
      default:
        _a(
          e,
          t,
          n,
          i
        );
    }
  }
  function ai(e, t, n, i, s) {
    for (s = s && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var c = e, m = t, v = n, k = i, q = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          ai(
            c,
            m,
            v,
            k,
            s
          ), ro(8, m);
          break;
        case 23:
          break;
        case 22:
          var F = m.stateNode;
          m.memoizedState !== null ? F._visibility & 2 ? ai(
            c,
            m,
            v,
            k,
            s
          ) : oo(
            c,
            m
          ) : (F._visibility |= 2, ai(
            c,
            m,
            v,
            k,
            s
          )), s && q & 2048 && kc(
            m.alternate,
            m
          );
          break;
        case 24:
          ai(
            c,
            m,
            v,
            k,
            s
          ), s && q & 2048 && Mc(m.alternate, m);
          break;
        default:
          ai(
            c,
            m,
            v,
            k,
            s
          );
      }
      t = t.sibling;
    }
  }
  function oo(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, i = t, s = i.flags;
        switch (i.tag) {
          case 22:
            oo(n, i), s & 2048 && kc(
              i.alternate,
              i
            );
            break;
          case 24:
            oo(n, i), s & 2048 && Mc(i.alternate, i);
            break;
          default:
            oo(n, i);
        }
        t = t.sibling;
      }
  }
  var lo = 8192;
  function ni(e, t, n) {
    if (e.subtreeFlags & lo)
      for (e = e.child; e !== null; )
        bh(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function bh(e, t, n) {
    switch (e.tag) {
      case 26:
        ni(
          e,
          t,
          n
        ), e.flags & lo && e.memoizedState !== null && Rv(
          n,
          Na,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        ni(
          e,
          t,
          n
        );
        break;
      case 3:
      case 4:
        var i = Na;
        Na = Zl(e.stateNode.containerInfo), ni(
          e,
          t,
          n
        ), Na = i;
        break;
      case 22:
        e.memoizedState === null && (i = e.alternate, i !== null && i.memoizedState !== null ? (i = lo, lo = 16777216, ni(
          e,
          t,
          n
        ), lo = i) : ni(
          e,
          t,
          n
        ));
        break;
      default:
        ni(
          e,
          t,
          n
        );
    }
  }
  function vh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function so(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var i = t[n];
          Ot = i, xh(
            i,
            e
          );
        }
      vh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Sh(e), e = e.sibling;
  }
  function Sh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        so(e), e.flags & 2048 && jn(9, e, e.return);
        break;
      case 3:
        so(e);
        break;
      case 12:
        so(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ql(e)) : so(e);
        break;
      default:
        so(e);
    }
  }
  function ql(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var i = t[n];
          Ot = i, xh(
            i,
            e
          );
        }
      vh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          jn(8, t, t.return), ql(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, ql(t));
          break;
        default:
          ql(t);
      }
      e = e.sibling;
    }
  }
  function xh(e, t) {
    for (; Ot !== null; ) {
      var n = Ot;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          jn(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var i = n.memoizedState.cachePool.pool;
            i != null && i.refCount++;
          }
          break;
        case 24:
          Vi(n.memoizedState.cache);
      }
      if (i = n.child, i !== null) i.return = n, Ot = i;
      else
        e: for (n = e; Ot !== null; ) {
          i = Ot;
          var s = i.sibling, c = i.return;
          if (fh(i), i === n) {
            Ot = null;
            break e;
          }
          if (s !== null) {
            s.return = c, Ot = s;
            break e;
          }
          Ot = c;
        }
    }
  }
  var $b = {
    getCacheForType: function(e) {
      var t = jt(wt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return jt(wt).controller.signal;
    }
  }, Gb = typeof WeakMap == "function" ? WeakMap : Map, Ge = 0, at = null, Ne = null, Le = 0, Ie = 0, ua = null, Ln = !1, ri = !1, zc = !1, yn = 0, gt = 0, qn = 0, Sr = 0, Oc = 0, ca = 0, ii = 0, uo = null, Jt = null, Bc = !1, Ul = 0, Ch = 0, Hl = 1 / 0, $l = null, Un = null, Mt = 0, Hn = null, oi = null, bn = 0, Dc = 0, Nc = null, wh = null, co = 0, _c = null;
  function fa() {
    return (Ge & 2) !== 0 && Le !== 0 ? Le & -Le : N.T !== null ? $c() : Ud();
  }
  function Eh() {
    if (ca === 0)
      if ((Le & 536870912) === 0 || Ue) {
        var e = $t;
        $t <<= 1, ($t & 3932160) === 0 && ($t = 262144), ca = e;
      } else ca = 536870912;
    return e = la.current, e !== null && (e.flags |= 32), ca;
  }
  function ea(e, t, n) {
    (e === at && (Ie === 2 || Ie === 9) || e.cancelPendingCommit !== null) && (li(e, 0), $n(
      e,
      Le,
      ca,
      !1
    )), Oi(e, n), ((Ge & 2) === 0 || e !== at) && (e === at && ((Ge & 2) === 0 && (Sr |= n), gt === 4 && $n(
      e,
      Le,
      ca,
      !1
    )), Ya(e));
  }
  function Th(e, t, n) {
    if ((Ge & 6) !== 0) throw Error(l(327));
    var i = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || nr(e, t), s = i ? Vb(e, t) : Lc(e, t, !0), c = i;
    do {
      if (s === 0) {
        ri && !i && $n(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, c && !Yb(n)) {
          s = Lc(e, t, !1), c = !1;
          continue;
        }
        if (s === 2) {
          if (c = t, e.errorRecoveryDisabledLanes & c)
            var m = 0;
          else
            m = e.pendingLanes & -536870913, m = m !== 0 ? m : m & 536870912 ? 536870912 : 0;
          if (m !== 0) {
            t = m;
            e: {
              var v = e;
              s = uo;
              var k = v.current.memoizedState.isDehydrated;
              if (k && (li(v, m).flags |= 256), m = Lc(
                v,
                m,
                !1
              ), m !== 2) {
                if (zc && !k) {
                  v.errorRecoveryDisabledLanes |= c, Sr |= c, s = 4;
                  break e;
                }
                c = Jt, Jt = s, c !== null && (Jt === null ? Jt = c : Jt.push.apply(
                  Jt,
                  c
                ));
              }
              s = m;
            }
            if (c = !1, s !== 2) continue;
          }
        }
        if (s === 1) {
          li(e, 0), $n(e, t, 0, !0);
          break;
        }
        e: {
          switch (i = e, c = s, c) {
            case 0:
            case 1:
              throw Error(l(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              $n(
                i,
                t,
                ca,
                !Ln
              );
              break e;
            case 2:
              Jt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(l(329));
          }
          if ((t & 62914560) === t && (s = Ul + 300 - kt(), 10 < s)) {
            if ($n(
              i,
              t,
              ca,
              !Ln
            ), Mr(i, 0, !0) !== 0) break e;
            bn = t, i.timeoutHandle = ag(
              Rh.bind(
                null,
                i,
                n,
                Jt,
                $l,
                Bc,
                t,
                ca,
                Sr,
                ii,
                Ln,
                c,
                "Throttled",
                -0,
                0
              ),
              s
            );
            break e;
          }
          Rh(
            i,
            n,
            Jt,
            $l,
            Bc,
            t,
            ca,
            Sr,
            ii,
            Ln,
            c,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Ya(e);
  }
  function Rh(e, t, n, i, s, c, m, v, k, q, F, W, U, Y) {
    if (e.timeoutHandle = -1, W = t.subtreeFlags, W & 8192 || (W & 16785408) === 16785408) {
      W = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: an
      }, bh(
        t,
        c,
        W
      );
      var pe = (c & 62914560) === c ? Ul - kt() : (c & 4194048) === c ? Ch - kt() : 0;
      if (pe = Av(
        W,
        pe
      ), pe !== null) {
        bn = c, e.cancelPendingCommit = pe(
          Nh.bind(
            null,
            e,
            t,
            c,
            n,
            i,
            s,
            m,
            v,
            k,
            F,
            W,
            null,
            U,
            Y
          )
        ), $n(e, c, m, !q);
        return;
      }
    }
    Nh(
      e,
      t,
      c,
      n,
      i,
      s,
      m,
      v,
      k
    );
  }
  function Yb(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var i = 0; i < n.length; i++) {
          var s = n[i], c = s.getSnapshot;
          s = s.value;
          try {
            if (!ia(c(), s)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null)
        n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function $n(e, t, n, i) {
    t &= ~Oc, t &= ~Sr, e.suspendedLanes |= t, e.pingedLanes &= ~t, i && (e.warmLanes |= t), i = e.expirationTimes;
    for (var s = t; 0 < s; ) {
      var c = 31 - De(s), m = 1 << c;
      i[c] = -1, s &= ~m;
    }
    n !== 0 && jd(e, n, t);
  }
  function Gl() {
    return (Ge & 6) === 0 ? (fo(0), !1) : !0;
  }
  function jc() {
    if (Ne !== null) {
      if (Ie === 0)
        var e = Ne.return;
      else
        e = Ne, ln = fr = null, Wu(e), Zr = null, Fi = 0, e = Ne;
      for (; e !== null; )
        nh(e.alternate, e), e = e.return;
      Ne = null;
    }
  }
  function li(e, t) {
    var n = e.timeoutHandle;
    n !== -1 && (e.timeoutHandle = -1, uv(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), bn = 0, jc(), at = e, Ne = n = rn(e.current, null), Le = t, Ie = 0, ua = null, Ln = !1, ri = nr(e, t), zc = !1, ii = ca = Oc = Sr = qn = gt = 0, Jt = uo = null, Bc = !1, (t & 8) !== 0 && (t |= t & 32);
    var i = e.entangledLanes;
    if (i !== 0)
      for (e = e.entanglements, i &= t; 0 < i; ) {
        var s = 31 - De(i), c = 1 << s;
        t |= e[s], i &= ~c;
      }
    return yn = t, ul(), n;
  }
  function Ah(e, t) {
    Oe = null, N.H = to, t === Qr || t === yl ? (t = Yp(), Ie = 3) : t === Hu ? (t = Yp(), Ie = 4) : Ie = t === mc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, ua = t, Ne === null && (gt = 1, Ol(
      e,
      Sa(t, e.current)
    ));
  }
  function kh() {
    var e = la.current;
    return e === null ? !0 : (Le & 4194048) === Le ? Ea === null : (Le & 62914560) === Le || (Le & 536870912) !== 0 ? e === Ea : !1;
  }
  function Mh() {
    var e = N.H;
    return N.H = to, e === null ? to : e;
  }
  function zh() {
    var e = N.A;
    return N.A = $b, e;
  }
  function Yl() {
    gt = 4, Ln || (Le & 4194048) !== Le && la.current !== null || (ri = !0), (qn & 134217727) === 0 && (Sr & 134217727) === 0 || at === null || $n(
      at,
      Le,
      ca,
      !1
    );
  }
  function Lc(e, t, n) {
    var i = Ge;
    Ge |= 2;
    var s = Mh(), c = zh();
    (at !== e || Le !== t) && ($l = null, li(e, t)), t = !1;
    var m = gt;
    e: do
      try {
        if (Ie !== 0 && Ne !== null) {
          var v = Ne, k = ua;
          switch (Ie) {
            case 8:
              jc(), m = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              la.current === null && (t = !0);
              var q = Ie;
              if (Ie = 0, ua = null, si(e, v, k, q), n && ri) {
                m = 0;
                break e;
              }
              break;
            default:
              q = Ie, Ie = 0, ua = null, si(e, v, k, q);
          }
        }
        Pb(), m = gt;
        break;
      } catch (F) {
        Ah(e, F);
      }
    while (!0);
    return t && e.shellSuspendCounter++, ln = fr = null, Ge = i, N.H = s, N.A = c, Ne === null && (at = null, Le = 0, ul()), m;
  }
  function Pb() {
    for (; Ne !== null; ) Oh(Ne);
  }
  function Vb(e, t) {
    var n = Ge;
    Ge |= 2;
    var i = Mh(), s = zh();
    at !== e || Le !== t ? ($l = null, Hl = kt() + 500, li(e, t)) : ri = nr(
      e,
      t
    );
    e: do
      try {
        if (Ie !== 0 && Ne !== null) {
          t = Ne;
          var c = ua;
          t: switch (Ie) {
            case 1:
              Ie = 0, ua = null, si(e, t, c, 1);
              break;
            case 2:
            case 9:
              if ($p(c)) {
                Ie = 0, ua = null, Bh(t);
                break;
              }
              t = function() {
                Ie !== 2 && Ie !== 9 || at !== e || (Ie = 7), Ya(e);
              }, c.then(t, t);
              break e;
            case 3:
              Ie = 7;
              break e;
            case 4:
              Ie = 5;
              break e;
            case 7:
              $p(c) ? (Ie = 0, ua = null, Bh(t)) : (Ie = 0, ua = null, si(e, t, c, 7));
              break;
            case 5:
              var m = null;
              switch (Ne.tag) {
                case 26:
                  m = Ne.memoizedState;
                case 5:
                case 27:
                  var v = Ne;
                  if (m ? yg(m) : v.stateNode.complete) {
                    Ie = 0, ua = null;
                    var k = v.sibling;
                    if (k !== null) Ne = k;
                    else {
                      var q = v.return;
                      q !== null ? (Ne = q, Pl(q)) : Ne = null;
                    }
                    break t;
                  }
              }
              Ie = 0, ua = null, si(e, t, c, 5);
              break;
            case 6:
              Ie = 0, ua = null, si(e, t, c, 6);
              break;
            case 8:
              jc(), gt = 6;
              break e;
            default:
              throw Error(l(462));
          }
        }
        Kb();
        break;
      } catch (F) {
        Ah(e, F);
      }
    while (!0);
    return ln = fr = null, N.H = i, N.A = s, Ge = n, Ne !== null ? 0 : (at = null, Le = 0, ul(), gt);
  }
  function Kb() {
    for (; Ne !== null && !Re(); )
      Oh(Ne);
  }
  function Oh(e) {
    var t = th(e.alternate, e, yn);
    e.memoizedProps = e.pendingProps, t === null ? Pl(e) : Ne = t;
  }
  function Bh(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Xm(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Le
        );
        break;
      case 11:
        t = Xm(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Le
        );
        break;
      case 5:
        Wu(t);
      default:
        nh(n, t), t = Ne = zp(t, yn), t = th(n, t, yn);
    }
    e.memoizedProps = e.pendingProps, t === null ? Pl(e) : Ne = t;
  }
  function si(e, t, n, i) {
    ln = fr = null, Wu(t), Zr = null, Fi = 0;
    var s = t.return;
    try {
      if (Nb(
        e,
        s,
        t,
        n,
        Le
      )) {
        gt = 1, Ol(
          e,
          Sa(n, e.current)
        ), Ne = null;
        return;
      }
    } catch (c) {
      if (s !== null) throw Ne = s, c;
      gt = 1, Ol(
        e,
        Sa(n, e.current)
      ), Ne = null;
      return;
    }
    t.flags & 32768 ? (Ue || i === 1 ? e = !0 : ri || (Le & 536870912) !== 0 ? e = !1 : (Ln = e = !0, (i === 2 || i === 9 || i === 3 || i === 6) && (i = la.current, i !== null && i.tag === 13 && (i.flags |= 16384))), Dh(t, e)) : Pl(t);
  }
  function Pl(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Dh(
          t,
          Ln
        );
        return;
      }
      e = t.return;
      var n = Lb(
        t.alternate,
        t,
        yn
      );
      if (n !== null) {
        Ne = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ne = t;
        return;
      }
      Ne = t = e;
    } while (t !== null);
    gt === 0 && (gt = 5);
  }
  function Dh(e, t) {
    do {
      var n = qb(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, Ne = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ne = e;
        return;
      }
      Ne = e = n;
    } while (e !== null);
    gt = 6, Ne = null;
  }
  function Nh(e, t, n, i, s, c, m, v, k) {
    e.cancelPendingCommit = null;
    do
      Vl();
    while (Mt !== 0);
    if ((Ge & 6) !== 0) throw Error(l(327));
    if (t !== null) {
      if (t === e.current) throw Error(l(177));
      if (c = t.lanes | t.childLanes, c |= Tu, T1(
        e,
        n,
        c,
        m,
        v,
        k
      ), e === at && (Ne = at = null, Le = 0), oi = t, Hn = e, bn = n, Dc = c, Nc = s, wh = i, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Qb(de, function() {
        return Uh(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), i = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || i) {
        i = N.T, N.T = null, s = Q.p, Q.p = 2, m = Ge, Ge |= 4;
        try {
          Ub(e, t, n);
        } finally {
          Ge = m, Q.p = s, N.T = i;
        }
      }
      Mt = 1, _h(), jh(), Lh();
    }
  }
  function _h() {
    if (Mt === 1) {
      Mt = 0;
      var e = Hn, t = oi, n = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || n) {
        n = N.T, N.T = null;
        var i = Q.p;
        Q.p = 2;
        var s = Ge;
        Ge |= 4;
        try {
          hh(t, e);
          var c = Xc, m = xp(e.containerInfo), v = c.focusedElem, k = c.selectionRange;
          if (m !== v && v && v.ownerDocument && Sp(
            v.ownerDocument.documentElement,
            v
          )) {
            if (k !== null && Su(v)) {
              var q = k.start, F = k.end;
              if (F === void 0 && (F = q), "selectionStart" in v)
                v.selectionStart = q, v.selectionEnd = Math.min(
                  F,
                  v.value.length
                );
              else {
                var W = v.ownerDocument || document, U = W && W.defaultView || window;
                if (U.getSelection) {
                  var Y = U.getSelection(), pe = v.textContent.length, we = Math.min(k.start, pe), et = k.end === void 0 ? we : Math.min(k.end, pe);
                  !Y.extend && we > et && (m = et, et = we, we = m);
                  var _ = vp(
                    v,
                    we
                  ), O = vp(
                    v,
                    et
                  );
                  if (_ && O && (Y.rangeCount !== 1 || Y.anchorNode !== _.node || Y.anchorOffset !== _.offset || Y.focusNode !== O.node || Y.focusOffset !== O.offset)) {
                    var L = W.createRange();
                    L.setStart(_.node, _.offset), Y.removeAllRanges(), we > et ? (Y.addRange(L), Y.extend(O.node, O.offset)) : (L.setEnd(O.node, O.offset), Y.addRange(L));
                  }
                }
              }
            }
            for (W = [], Y = v; Y = Y.parentNode; )
              Y.nodeType === 1 && W.push({
                element: Y,
                left: Y.scrollLeft,
                top: Y.scrollTop
              });
            for (typeof v.focus == "function" && v.focus(), v = 0; v < W.length; v++) {
              var X = W[v];
              X.element.scrollLeft = X.left, X.element.scrollTop = X.top;
            }
          }
          ns = !!Ic, Xc = Ic = null;
        } finally {
          Ge = s, Q.p = i, N.T = n;
        }
      }
      e.current = t, Mt = 2;
    }
  }
  function jh() {
    if (Mt === 2) {
      Mt = 0;
      var e = Hn, t = oi, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = N.T, N.T = null;
        var i = Q.p;
        Q.p = 2;
        var s = Ge;
        Ge |= 4;
        try {
          ch(e, t.alternate, t);
        } finally {
          Ge = s, Q.p = i, N.T = n;
        }
      }
      Mt = 3;
    }
  }
  function Lh() {
    if (Mt === 4 || Mt === 3) {
      Mt = 0, ar();
      var e = Hn, t = oi, n = bn, i = wh;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Mt = 5 : (Mt = 0, oi = Hn = null, qh(e, e.pendingLanes));
      var s = e.pendingLanes;
      if (s === 0 && (Un = null), tu(n), t = t.stateNode, ke && typeof ke.onCommitFiberRoot == "function")
        try {
          ke.onCommitFiberRoot(
            Ae,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (i !== null) {
        t = N.T, s = Q.p, Q.p = 2, N.T = null;
        try {
          for (var c = e.onRecoverableError, m = 0; m < i.length; m++) {
            var v = i[m];
            c(v.value, {
              componentStack: v.stack
            });
          }
        } finally {
          N.T = t, Q.p = s;
        }
      }
      (bn & 3) !== 0 && Vl(), Ya(e), s = e.pendingLanes, (n & 261930) !== 0 && (s & 42) !== 0 ? e === _c ? co++ : (co = 0, _c = e) : co = 0, fo(0);
    }
  }
  function qh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Vi(t)));
  }
  function Vl() {
    return _h(), jh(), Lh(), Uh();
  }
  function Uh() {
    if (Mt !== 5) return !1;
    var e = Hn, t = Dc;
    Dc = 0;
    var n = tu(bn), i = N.T, s = Q.p;
    try {
      Q.p = 32 > n ? 32 : n, N.T = null, n = Nc, Nc = null;
      var c = Hn, m = bn;
      if (Mt = 0, oi = Hn = null, bn = 0, (Ge & 6) !== 0) throw Error(l(331));
      var v = Ge;
      if (Ge |= 4, Sh(c.current), yh(
        c,
        c.current,
        m,
        n
      ), Ge = v, fo(0, !1), ke && typeof ke.onPostCommitFiberRoot == "function")
        try {
          ke.onPostCommitFiberRoot(Ae, c);
        } catch {
        }
      return !0;
    } finally {
      Q.p = s, N.T = i, qh(e, t);
    }
  }
  function Hh(e, t, n) {
    t = Sa(n, t), t = pc(e.stateNode, t, 2), e = Dn(e, t, 2), e !== null && (Oi(e, 2), Ya(e));
  }
  function Xe(e, t, n) {
    if (e.tag === 3)
      Hh(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Hh(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var i = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (Un === null || !Un.has(i))) {
            e = Sa(n, e), n = $m(2), i = Dn(t, n, 2), i !== null && (Gm(
              n,
              i,
              t,
              e
            ), Oi(i, 2), Ya(i));
            break;
          }
        }
        t = t.return;
      }
  }
  function qc(e, t, n) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new Gb();
      var s = /* @__PURE__ */ new Set();
      i.set(t, s);
    } else
      s = i.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), i.set(t, s));
    s.has(n) || (zc = !0, s.add(n), e = Fb.bind(null, e, t, n), t.then(e, e));
  }
  function Fb(e, t, n) {
    var i = e.pingCache;
    i !== null && i.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, at === e && (Le & n) === n && (gt === 4 || gt === 3 && (Le & 62914560) === Le && 300 > kt() - Ul ? (Ge & 2) === 0 && li(e, 0) : Oc |= n, ii === Le && (ii = 0)), Ya(e);
  }
  function $h(e, t) {
    t === 0 && (t = _d()), e = sr(e, t), e !== null && (Oi(e, t), Ya(e));
  }
  function Ib(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), $h(e, n);
  }
  function Xb(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var i = e.stateNode, s = e.memoizedState;
        s !== null && (n = s.retryLane);
        break;
      case 19:
        i = e.stateNode;
        break;
      case 22:
        i = e.stateNode._retryCache;
        break;
      default:
        throw Error(l(314));
    }
    i !== null && i.delete(t), $h(e, n);
  }
  function Qb(e, t) {
    return Pt(e, t);
  }
  var Kl = null, ui = null, Uc = !1, Fl = !1, Hc = !1, Gn = 0;
  function Ya(e) {
    e !== ui && e.next === null && (ui === null ? Kl = ui = e : ui = ui.next = e), Fl = !0, Uc || (Uc = !0, Wb());
  }
  function fo(e, t) {
    if (!Hc && Fl) {
      Hc = !0;
      do
        for (var n = !1, i = Kl; i !== null; ) {
          if (e !== 0) {
            var s = i.pendingLanes;
            if (s === 0) var c = 0;
            else {
              var m = i.suspendedLanes, v = i.pingedLanes;
              c = (1 << 31 - De(42 | e) + 1) - 1, c &= s & ~(m & ~v), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (n = !0, Vh(i, c));
          } else
            c = Le, c = Mr(
              i,
              i === at ? c : 0,
              i.cancelPendingCommit !== null || i.timeoutHandle !== -1
            ), (c & 3) === 0 || nr(i, c) || (n = !0, Vh(i, c));
          i = i.next;
        }
      while (n);
      Hc = !1;
    }
  }
  function Zb() {
    Gh();
  }
  function Gh() {
    Fl = Uc = !1;
    var e = 0;
    Gn !== 0 && sv() && (e = Gn);
    for (var t = kt(), n = null, i = Kl; i !== null; ) {
      var s = i.next, c = Yh(i, t);
      c === 0 ? (i.next = null, n === null ? Kl = s : n.next = s, s === null && (ui = n)) : (n = i, (e !== 0 || (c & 3) !== 0) && (Fl = !0)), i = s;
    }
    Mt !== 0 && Mt !== 5 || fo(e), Gn !== 0 && (Gn = 0);
  }
  function Yh(e, t) {
    for (var n = e.suspendedLanes, i = e.pingedLanes, s = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c; ) {
      var m = 31 - De(c), v = 1 << m, k = s[m];
      k === -1 ? ((v & n) === 0 || (v & i) !== 0) && (s[m] = E1(v, t)) : k <= t && (e.expiredLanes |= v), c &= ~v;
    }
    if (t = at, n = Le, n = Mr(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i = e.callbackNode, n === 0 || e === t && (Ie === 2 || Ie === 9) || e.cancelPendingCommit !== null)
      return i !== null && i !== null && Ua(i), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || nr(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (i !== null && Ua(i), tu(n)) {
        case 2:
        case 8:
          n = le;
          break;
        case 32:
          n = de;
          break;
        case 268435456:
          n = he;
          break;
        default:
          n = de;
      }
      return i = Ph.bind(null, e), n = Pt(n, i), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return i !== null && i !== null && Ua(i), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Ph(e, t) {
    if (Mt !== 0 && Mt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Vl() && e.callbackNode !== n)
      return null;
    var i = Le;
    return i = Mr(
      e,
      e === at ? i : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i === 0 ? null : (Th(e, i, t), Yh(e, kt()), e.callbackNode != null && e.callbackNode === n ? Ph.bind(null, e) : null);
  }
  function Vh(e, t) {
    if (Vl()) return null;
    Th(e, t, !0);
  }
  function Wb() {
    cv(function() {
      (Ge & 6) !== 0 ? Pt(
        se,
        Zb
      ) : Gh();
    });
  }
  function $c() {
    if (Gn === 0) {
      var e = Ir;
      e === 0 && (e = lt, lt <<= 1, (lt & 261888) === 0 && (lt = 256)), Gn = e;
    }
    return Gn;
  }
  function Kh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : tl("" + e);
  }
  function Fh(e, t) {
    var n = t.ownerDocument.createElement("input");
    return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
  }
  function Jb(e, t, n, i, s) {
    if (t === "submit" && n && n.stateNode === s) {
      var c = Kh(
        (s[It] || null).action
      ), m = i.submitter;
      m && (t = (t = m[It] || null) ? Kh(t.formAction) : m.getAttribute("formAction"), t !== null && (c = t, m = null));
      var v = new il(
        "action",
        "action",
        null,
        i,
        s
      );
      e.push({
        event: v,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (i.defaultPrevented) {
                if (Gn !== 0) {
                  var k = m ? Fh(s, m) : new FormData(s);
                  lc(
                    n,
                    {
                      pending: !0,
                      data: k,
                      method: s.method,
                      action: c
                    },
                    null,
                    k
                  );
                }
              } else
                typeof c == "function" && (v.preventDefault(), k = m ? Fh(s, m) : new FormData(s), lc(
                  n,
                  {
                    pending: !0,
                    data: k,
                    method: s.method,
                    action: c
                  },
                  c,
                  k
                ));
            },
            currentTarget: s
          }
        ]
      });
    }
  }
  for (var Gc = 0; Gc < Eu.length; Gc++) {
    var Yc = Eu[Gc], ev = Yc.toLowerCase(), tv = Yc[0].toUpperCase() + Yc.slice(1);
    Da(
      ev,
      "on" + tv
    );
  }
  Da(Ep, "onAnimationEnd"), Da(Tp, "onAnimationIteration"), Da(Rp, "onAnimationStart"), Da("dblclick", "onDoubleClick"), Da("focusin", "onFocus"), Da("focusout", "onBlur"), Da(yb, "onTransitionRun"), Da(bb, "onTransitionStart"), Da(vb, "onTransitionCancel"), Da(Ap, "onTransitionEnd"), Nr("onMouseEnter", ["mouseout", "mouseover"]), Nr("onMouseLeave", ["mouseout", "mouseover"]), Nr("onPointerEnter", ["pointerout", "pointerover"]), Nr("onPointerLeave", ["pointerout", "pointerover"]), rr(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), rr(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), rr("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), rr(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), rr(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), rr(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var po = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), av = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(po)
  );
  function Ih(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var i = e[n], s = i.event;
      i = i.listeners;
      e: {
        var c = void 0;
        if (t)
          for (var m = i.length - 1; 0 <= m; m--) {
            var v = i[m], k = v.instance, q = v.currentTarget;
            if (v = v.listener, k !== c && s.isPropagationStopped())
              break e;
            c = v, s.currentTarget = q;
            try {
              c(s);
            } catch (F) {
              sl(F);
            }
            s.currentTarget = null, c = k;
          }
        else
          for (m = 0; m < i.length; m++) {
            if (v = i[m], k = v.instance, q = v.currentTarget, v = v.listener, k !== c && s.isPropagationStopped())
              break e;
            c = v, s.currentTarget = q;
            try {
              c(s);
            } catch (F) {
              sl(F);
            }
            s.currentTarget = null, c = k;
          }
      }
    }
  }
  function _e(e, t) {
    var n = t[au];
    n === void 0 && (n = t[au] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    n.has(i) || (Xh(t, e, 2, !1), n.add(i));
  }
  function Pc(e, t, n) {
    var i = 0;
    t && (i |= 4), Xh(
      n,
      e,
      i,
      t
    );
  }
  var Il = "_reactListening" + Math.random().toString(36).slice(2);
  function Vc(e) {
    if (!e[Il]) {
      e[Il] = !0, Gd.forEach(function(n) {
        n !== "selectionchange" && (av.has(n) || Pc(n, !1, e), Pc(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Il] || (t[Il] = !0, Pc("selectionchange", !1, t));
    }
  }
  function Xh(e, t, n, i) {
    switch (Eg(t)) {
      case 2:
        var s = zv;
        break;
      case 8:
        s = Ov;
        break;
      default:
        s = lf;
    }
    n = s.bind(
      null,
      t,
      n,
      e
    ), s = void 0, !fu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), i ? s !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: s
    }) : e.addEventListener(t, n, !0) : s !== void 0 ? e.addEventListener(t, n, {
      passive: s
    }) : e.addEventListener(t, n, !1);
  }
  function Kc(e, t, n, i, s) {
    var c = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null)
      e: for (; ; ) {
        if (i === null) return;
        var m = i.tag;
        if (m === 3 || m === 4) {
          var v = i.stateNode.containerInfo;
          if (v === s) break;
          if (m === 4)
            for (m = i.return; m !== null; ) {
              var k = m.tag;
              if ((k === 3 || k === 4) && m.stateNode.containerInfo === s)
                return;
              m = m.return;
            }
          for (; v !== null; ) {
            if (m = Or(v), m === null) return;
            if (k = m.tag, k === 5 || k === 6 || k === 26 || k === 27) {
              i = c = m;
              continue e;
            }
            v = v.parentNode;
          }
        }
        i = i.return;
      }
    ep(function() {
      var q = c, F = uu(n), W = [];
      e: {
        var U = kp.get(e);
        if (U !== void 0) {
          var Y = il, pe = e;
          switch (e) {
            case "keypress":
              if (nl(n) === 0) break e;
            case "keydown":
            case "keyup":
              Y = X1;
              break;
            case "focusin":
              pe = "focus", Y = hu;
              break;
            case "focusout":
              pe = "blur", Y = hu;
              break;
            case "beforeblur":
            case "afterblur":
              Y = hu;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Y = np;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Y = L1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Y = W1;
              break;
            case Ep:
            case Tp:
            case Rp:
              Y = H1;
              break;
            case Ap:
              Y = eb;
              break;
            case "scroll":
            case "scrollend":
              Y = _1;
              break;
            case "wheel":
              Y = ab;
              break;
            case "copy":
            case "cut":
            case "paste":
              Y = G1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Y = ip;
              break;
            case "toggle":
            case "beforetoggle":
              Y = rb;
          }
          var we = (t & 4) !== 0, et = !we && (e === "scroll" || e === "scrollend"), _ = we ? U !== null ? U + "Capture" : null : U;
          we = [];
          for (var O = q, L; O !== null; ) {
            var X = O;
            if (L = X.stateNode, X = X.tag, X !== 5 && X !== 26 && X !== 27 || L === null || _ === null || (X = Ni(O, _), X != null && we.push(
              mo(O, X, L)
            )), et) break;
            O = O.return;
          }
          0 < we.length && (U = new Y(
            U,
            pe,
            null,
            n,
            F
          ), W.push({ event: U, listeners: we }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (U = e === "mouseover" || e === "pointerover", Y = e === "mouseout" || e === "pointerout", U && n !== su && (pe = n.relatedTarget || n.fromElement) && (Or(pe) || pe[zr]))
            break e;
          if ((Y || U) && (U = F.window === F ? F : (U = F.ownerDocument) ? U.defaultView || U.parentWindow : window, Y ? (pe = n.relatedTarget || n.toElement, Y = q, pe = pe ? Or(pe) : null, pe !== null && (et = f(pe), we = pe.tag, pe !== et || we !== 5 && we !== 27 && we !== 6) && (pe = null)) : (Y = null, pe = q), Y !== pe)) {
            if (we = np, X = "onMouseLeave", _ = "onMouseEnter", O = "mouse", (e === "pointerout" || e === "pointerover") && (we = ip, X = "onPointerLeave", _ = "onPointerEnter", O = "pointer"), et = Y == null ? U : Di(Y), L = pe == null ? U : Di(pe), U = new we(
              X,
              O + "leave",
              Y,
              n,
              F
            ), U.target = et, U.relatedTarget = L, X = null, Or(F) === q && (we = new we(
              _,
              O + "enter",
              pe,
              n,
              F
            ), we.target = L, we.relatedTarget = et, X = we), et = X, Y && pe)
              t: {
                for (we = nv, _ = Y, O = pe, L = 0, X = _; X; X = we(X))
                  L++;
                X = 0;
                for (var ve = O; ve; ve = we(ve))
                  X++;
                for (; 0 < L - X; )
                  _ = we(_), L--;
                for (; 0 < X - L; )
                  O = we(O), X--;
                for (; L--; ) {
                  if (_ === O || O !== null && _ === O.alternate) {
                    we = _;
                    break t;
                  }
                  _ = we(_), O = we(O);
                }
                we = null;
              }
            else we = null;
            Y !== null && Qh(
              W,
              U,
              Y,
              we,
              !1
            ), pe !== null && et !== null && Qh(
              W,
              et,
              pe,
              we,
              !0
            );
          }
        }
        e: {
          if (U = q ? Di(q) : window, Y = U.nodeName && U.nodeName.toLowerCase(), Y === "select" || Y === "input" && U.type === "file")
            var He = pp;
          else if (fp(U))
            if (mp)
              He = mb;
            else {
              He = db;
              var ye = fb;
            }
          else
            Y = U.nodeName, !Y || Y.toLowerCase() !== "input" || U.type !== "checkbox" && U.type !== "radio" ? q && lu(q.elementType) && (He = pp) : He = pb;
          if (He && (He = He(e, q))) {
            dp(
              W,
              He,
              n,
              F
            );
            break e;
          }
          ye && ye(e, U, q), e === "focusout" && q && U.type === "number" && q.memoizedProps.value != null && ou(U, "number", U.value);
        }
        switch (ye = q ? Di(q) : window, e) {
          case "focusin":
            (fp(ye) || ye.contentEditable === "true") && (Hr = ye, xu = q, Gi = null);
            break;
          case "focusout":
            Gi = xu = Hr = null;
            break;
          case "mousedown":
            Cu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Cu = !1, Cp(W, n, F);
            break;
          case "selectionchange":
            if (gb) break;
          case "keydown":
          case "keyup":
            Cp(W, n, F);
        }
        var Be;
        if (yu)
          e: {
            switch (e) {
              case "compositionstart":
                var qe = "onCompositionStart";
                break e;
              case "compositionend":
                qe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                qe = "onCompositionUpdate";
                break e;
            }
            qe = void 0;
          }
        else
          Ur ? up(e, n) && (qe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (qe = "onCompositionStart");
        qe && (op && n.locale !== "ko" && (Ur || qe !== "onCompositionStart" ? qe === "onCompositionEnd" && Ur && (Be = tp()) : (Rn = F, du = "value" in Rn ? Rn.value : Rn.textContent, Ur = !0)), ye = Xl(q, qe), 0 < ye.length && (qe = new rp(
          qe,
          e,
          null,
          n,
          F
        ), W.push({ event: qe, listeners: ye }), Be ? qe.data = Be : (Be = cp(n), Be !== null && (qe.data = Be)))), (Be = ob ? lb(e, n) : sb(e, n)) && (qe = Xl(q, "onBeforeInput"), 0 < qe.length && (ye = new rp(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          F
        ), W.push({
          event: ye,
          listeners: qe
        }), ye.data = Be)), Jb(
          W,
          e,
          q,
          n,
          F
        );
      }
      Ih(W, t);
    });
  }
  function mo(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function Xl(e, t) {
    for (var n = t + "Capture", i = []; e !== null; ) {
      var s = e, c = s.stateNode;
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || c === null || (s = Ni(e, n), s != null && i.unshift(
        mo(e, s, c)
      ), s = Ni(e, t), s != null && i.push(
        mo(e, s, c)
      )), e.tag === 3) return i;
      e = e.return;
    }
    return [];
  }
  function nv(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Qh(e, t, n, i, s) {
    for (var c = t._reactName, m = []; n !== null && n !== i; ) {
      var v = n, k = v.alternate, q = v.stateNode;
      if (v = v.tag, k !== null && k === i) break;
      v !== 5 && v !== 26 && v !== 27 || q === null || (k = q, s ? (q = Ni(n, c), q != null && m.unshift(
        mo(n, q, k)
      )) : s || (q = Ni(n, c), q != null && m.push(
        mo(n, q, k)
      ))), n = n.return;
    }
    m.length !== 0 && e.push({ event: t, listeners: m });
  }
  var rv = /\r\n?/g, iv = /\u0000|\uFFFD/g;
  function Zh(e) {
    return (typeof e == "string" ? e : "" + e).replace(rv, `
`).replace(iv, "");
  }
  function Wh(e, t) {
    return t = Zh(t), Zh(e) === t;
  }
  function Je(e, t, n, i, s, c) {
    switch (n) {
      case "children":
        typeof i == "string" ? t === "body" || t === "textarea" && i === "" || jr(e, i) : (typeof i == "number" || typeof i == "bigint") && t !== "body" && jr(e, "" + i);
        break;
      case "className":
        Jo(e, "class", i);
        break;
      case "tabIndex":
        Jo(e, "tabindex", i);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Jo(e, n, i);
        break;
      case "style":
        Wd(e, i, c);
        break;
      case "data":
        if (t !== "object") {
          Jo(e, "data", i);
          break;
        }
      case "src":
      case "href":
        if (i === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (i == null || typeof i == "function" || typeof i == "symbol" || typeof i == "boolean") {
          e.removeAttribute(n);
          break;
        }
        i = tl("" + i), e.setAttribute(n, i);
        break;
      case "action":
      case "formAction":
        if (typeof i == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof c == "function" && (n === "formAction" ? (t !== "input" && Je(e, t, "name", s.name, s, null), Je(
            e,
            t,
            "formEncType",
            s.formEncType,
            s,
            null
          ), Je(
            e,
            t,
            "formMethod",
            s.formMethod,
            s,
            null
          ), Je(
            e,
            t,
            "formTarget",
            s.formTarget,
            s,
            null
          )) : (Je(e, t, "encType", s.encType, s, null), Je(e, t, "method", s.method, s, null), Je(e, t, "target", s.target, s, null)));
        if (i == null || typeof i == "symbol" || typeof i == "boolean") {
          e.removeAttribute(n);
          break;
        }
        i = tl("" + i), e.setAttribute(n, i);
        break;
      case "onClick":
        i != null && (e.onclick = an);
        break;
      case "onScroll":
        i != null && _e("scroll", e);
        break;
      case "onScrollEnd":
        i != null && _e("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(l(61));
          if (n = i.__html, n != null) {
            if (s.children != null) throw Error(l(60));
            e.innerHTML = n;
          }
        }
        break;
      case "multiple":
        e.multiple = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "muted":
        e.muted = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (i == null || typeof i == "function" || typeof i == "boolean" || typeof i == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        n = tl("" + i), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        i != null && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(n, "" + i) : e.removeAttribute(n);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        i && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        i === !0 ? e.setAttribute(n, "") : i !== !1 && i != null && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(n, i) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        i != null && typeof i != "function" && typeof i != "symbol" && !isNaN(i) && 1 <= i ? e.setAttribute(n, i) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        i == null || typeof i == "function" || typeof i == "symbol" || isNaN(i) ? e.removeAttribute(n) : e.setAttribute(n, i);
        break;
      case "popover":
        _e("beforetoggle", e), _e("toggle", e), Wo(e, "popover", i);
        break;
      case "xlinkActuate":
        tn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          i
        );
        break;
      case "xlinkArcrole":
        tn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          i
        );
        break;
      case "xlinkRole":
        tn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          i
        );
        break;
      case "xlinkShow":
        tn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          i
        );
        break;
      case "xlinkTitle":
        tn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          i
        );
        break;
      case "xlinkType":
        tn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          i
        );
        break;
      case "xmlBase":
        tn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          i
        );
        break;
      case "xmlLang":
        tn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          i
        );
        break;
      case "xmlSpace":
        tn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          i
        );
        break;
      case "is":
        Wo(e, "is", i);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = D1.get(n) || n, Wo(e, n, i));
    }
  }
  function Fc(e, t, n, i, s, c) {
    switch (n) {
      case "style":
        Wd(e, i, c);
        break;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(l(61));
          if (n = i.__html, n != null) {
            if (s.children != null) throw Error(l(60));
            e.innerHTML = n;
          }
        }
        break;
      case "children":
        typeof i == "string" ? jr(e, i) : (typeof i == "number" || typeof i == "bigint") && jr(e, "" + i);
        break;
      case "onScroll":
        i != null && _e("scroll", e);
        break;
      case "onScrollEnd":
        i != null && _e("scrollend", e);
        break;
      case "onClick":
        i != null && (e.onclick = an);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Yd.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (s = n.endsWith("Capture"), t = n.slice(2, s ? n.length - 7 : void 0), c = e[It] || null, c = c != null ? c[n] : null, typeof c == "function" && e.removeEventListener(t, c, s), typeof i == "function")) {
              typeof c != "function" && c !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, i, s);
              break e;
            }
            n in e ? e[n] = i : i === !0 ? e.setAttribute(n, "") : Wo(e, n, i);
          }
    }
  }
  function qt(e, t, n) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        _e("error", e), _e("load", e);
        var i = !1, s = !1, c;
        for (c in n)
          if (n.hasOwnProperty(c)) {
            var m = n[c];
            if (m != null)
              switch (c) {
                case "src":
                  i = !0;
                  break;
                case "srcSet":
                  s = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(l(137, t));
                default:
                  Je(e, t, c, m, n, null);
              }
          }
        s && Je(e, t, "srcSet", n.srcSet, n, null), i && Je(e, t, "src", n.src, n, null);
        return;
      case "input":
        _e("invalid", e);
        var v = c = m = s = null, k = null, q = null;
        for (i in n)
          if (n.hasOwnProperty(i)) {
            var F = n[i];
            if (F != null)
              switch (i) {
                case "name":
                  s = F;
                  break;
                case "type":
                  m = F;
                  break;
                case "checked":
                  k = F;
                  break;
                case "defaultChecked":
                  q = F;
                  break;
                case "value":
                  c = F;
                  break;
                case "defaultValue":
                  v = F;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (F != null)
                    throw Error(l(137, t));
                  break;
                default:
                  Je(e, t, i, F, n, null);
              }
          }
        Id(
          e,
          c,
          v,
          k,
          q,
          m,
          s,
          !1
        );
        return;
      case "select":
        _e("invalid", e), i = m = c = null;
        for (s in n)
          if (n.hasOwnProperty(s) && (v = n[s], v != null))
            switch (s) {
              case "value":
                c = v;
                break;
              case "defaultValue":
                m = v;
                break;
              case "multiple":
                i = v;
              default:
                Je(e, t, s, v, n, null);
            }
        t = c, n = m, e.multiple = !!i, t != null ? _r(e, !!i, t, !1) : n != null && _r(e, !!i, n, !0);
        return;
      case "textarea":
        _e("invalid", e), c = s = i = null;
        for (m in n)
          if (n.hasOwnProperty(m) && (v = n[m], v != null))
            switch (m) {
              case "value":
                i = v;
                break;
              case "defaultValue":
                s = v;
                break;
              case "children":
                c = v;
                break;
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(l(91));
                break;
              default:
                Je(e, t, m, v, n, null);
            }
        Qd(e, i, s, c);
        return;
      case "option":
        for (k in n)
          if (n.hasOwnProperty(k) && (i = n[k], i != null))
            switch (k) {
              case "selected":
                e.selected = i && typeof i != "function" && typeof i != "symbol";
                break;
              default:
                Je(e, t, k, i, n, null);
            }
        return;
      case "dialog":
        _e("beforetoggle", e), _e("toggle", e), _e("cancel", e), _e("close", e);
        break;
      case "iframe":
      case "object":
        _e("load", e);
        break;
      case "video":
      case "audio":
        for (i = 0; i < po.length; i++)
          _e(po[i], e);
        break;
      case "image":
        _e("error", e), _e("load", e);
        break;
      case "details":
        _e("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        _e("error", e), _e("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (q in n)
          if (n.hasOwnProperty(q) && (i = n[q], i != null))
            switch (q) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(l(137, t));
              default:
                Je(e, t, q, i, n, null);
            }
        return;
      default:
        if (lu(t)) {
          for (F in n)
            n.hasOwnProperty(F) && (i = n[F], i !== void 0 && Fc(
              e,
              t,
              F,
              i,
              n,
              void 0
            ));
          return;
        }
    }
    for (v in n)
      n.hasOwnProperty(v) && (i = n[v], i != null && Je(e, t, v, i, n, null));
  }
  function ov(e, t, n, i) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var s = null, c = null, m = null, v = null, k = null, q = null, F = null;
        for (Y in n) {
          var W = n[Y];
          if (n.hasOwnProperty(Y) && W != null)
            switch (Y) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                k = W;
              default:
                i.hasOwnProperty(Y) || Je(e, t, Y, null, i, W);
            }
        }
        for (var U in i) {
          var Y = i[U];
          if (W = n[U], i.hasOwnProperty(U) && (Y != null || W != null))
            switch (U) {
              case "type":
                c = Y;
                break;
              case "name":
                s = Y;
                break;
              case "checked":
                q = Y;
                break;
              case "defaultChecked":
                F = Y;
                break;
              case "value":
                m = Y;
                break;
              case "defaultValue":
                v = Y;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (Y != null)
                  throw Error(l(137, t));
                break;
              default:
                Y !== W && Je(
                  e,
                  t,
                  U,
                  Y,
                  i,
                  W
                );
            }
        }
        iu(
          e,
          m,
          v,
          k,
          q,
          F,
          c,
          s
        );
        return;
      case "select":
        Y = m = v = U = null;
        for (c in n)
          if (k = n[c], n.hasOwnProperty(c) && k != null)
            switch (c) {
              case "value":
                break;
              case "multiple":
                Y = k;
              default:
                i.hasOwnProperty(c) || Je(
                  e,
                  t,
                  c,
                  null,
                  i,
                  k
                );
            }
        for (s in i)
          if (c = i[s], k = n[s], i.hasOwnProperty(s) && (c != null || k != null))
            switch (s) {
              case "value":
                U = c;
                break;
              case "defaultValue":
                v = c;
                break;
              case "multiple":
                m = c;
              default:
                c !== k && Je(
                  e,
                  t,
                  s,
                  c,
                  i,
                  k
                );
            }
        t = v, n = m, i = Y, U != null ? _r(e, !!n, U, !1) : !!i != !!n && (t != null ? _r(e, !!n, t, !0) : _r(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        Y = U = null;
        for (v in n)
          if (s = n[v], n.hasOwnProperty(v) && s != null && !i.hasOwnProperty(v))
            switch (v) {
              case "value":
                break;
              case "children":
                break;
              default:
                Je(e, t, v, null, i, s);
            }
        for (m in i)
          if (s = i[m], c = n[m], i.hasOwnProperty(m) && (s != null || c != null))
            switch (m) {
              case "value":
                U = s;
                break;
              case "defaultValue":
                Y = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(l(91));
                break;
              default:
                s !== c && Je(e, t, m, s, i, c);
            }
        Xd(e, U, Y);
        return;
      case "option":
        for (var pe in n)
          if (U = n[pe], n.hasOwnProperty(pe) && U != null && !i.hasOwnProperty(pe))
            switch (pe) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Je(
                  e,
                  t,
                  pe,
                  null,
                  i,
                  U
                );
            }
        for (k in i)
          if (U = i[k], Y = n[k], i.hasOwnProperty(k) && U !== Y && (U != null || Y != null))
            switch (k) {
              case "selected":
                e.selected = U && typeof U != "function" && typeof U != "symbol";
                break;
              default:
                Je(
                  e,
                  t,
                  k,
                  U,
                  i,
                  Y
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var we in n)
          U = n[we], n.hasOwnProperty(we) && U != null && !i.hasOwnProperty(we) && Je(e, t, we, null, i, U);
        for (q in i)
          if (U = i[q], Y = n[q], i.hasOwnProperty(q) && U !== Y && (U != null || Y != null))
            switch (q) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (U != null)
                  throw Error(l(137, t));
                break;
              default:
                Je(
                  e,
                  t,
                  q,
                  U,
                  i,
                  Y
                );
            }
        return;
      default:
        if (lu(t)) {
          for (var et in n)
            U = n[et], n.hasOwnProperty(et) && U !== void 0 && !i.hasOwnProperty(et) && Fc(
              e,
              t,
              et,
              void 0,
              i,
              U
            );
          for (F in i)
            U = i[F], Y = n[F], !i.hasOwnProperty(F) || U === Y || U === void 0 && Y === void 0 || Fc(
              e,
              t,
              F,
              U,
              i,
              Y
            );
          return;
        }
    }
    for (var _ in n)
      U = n[_], n.hasOwnProperty(_) && U != null && !i.hasOwnProperty(_) && Je(e, t, _, null, i, U);
    for (W in i)
      U = i[W], Y = n[W], !i.hasOwnProperty(W) || U === Y || U == null && Y == null || Je(e, t, W, U, i, Y);
  }
  function Jh(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function lv() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), i = 0; i < n.length; i++) {
        var s = n[i], c = s.transferSize, m = s.initiatorType, v = s.duration;
        if (c && v && Jh(m)) {
          for (m = 0, v = s.responseEnd, i += 1; i < n.length; i++) {
            var k = n[i], q = k.startTime;
            if (q > v) break;
            var F = k.transferSize, W = k.initiatorType;
            F && Jh(W) && (k = k.responseEnd, m += F * (k < v ? 1 : (v - q) / (k - q)));
          }
          if (--i, t += 8 * (c + m) / (s.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Ic = null, Xc = null;
  function Ql(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function eg(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function tg(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Qc(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Zc = null;
  function sv() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Zc ? !1 : (Zc = e, !0) : (Zc = null, !1);
  }
  var ag = typeof setTimeout == "function" ? setTimeout : void 0, uv = typeof clearTimeout == "function" ? clearTimeout : void 0, ng = typeof Promise == "function" ? Promise : void 0, cv = typeof queueMicrotask == "function" ? queueMicrotask : typeof ng < "u" ? function(e) {
    return ng.resolve(null).then(e).catch(fv);
  } : ag;
  function fv(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Yn(e) {
    return e === "head";
  }
  function rg(e, t) {
    var n = t, i = 0;
    do {
      var s = n.nextSibling;
      if (e.removeChild(n), s && s.nodeType === 8)
        if (n = s.data, n === "/$" || n === "/&") {
          if (i === 0) {
            e.removeChild(s), pi(t);
            return;
          }
          i--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          i++;
        else if (n === "html")
          ho(e.ownerDocument.documentElement);
        else if (n === "head") {
          n = e.ownerDocument.head, ho(n);
          for (var c = n.firstChild; c; ) {
            var m = c.nextSibling, v = c.nodeName;
            c[Bi] || v === "SCRIPT" || v === "STYLE" || v === "LINK" && c.rel.toLowerCase() === "stylesheet" || n.removeChild(c), c = m;
          }
        } else
          n === "body" && ho(e.ownerDocument.body);
      n = s;
    } while (n);
    pi(t);
  }
  function ig(e, t) {
    var n = e;
    e = 0;
    do {
      var i = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), i && i.nodeType === 8)
        if (n = i.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = i;
    } while (n);
  }
  function Wc(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Wc(n), nu(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function dv(e, t, n, i) {
    for (; e.nodeType === 1; ) {
      var s = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!i && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (i) {
        if (!e[Bi])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (c = e.getAttribute("rel"), c === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (c !== s.rel || e.getAttribute("href") !== (s.href == null || s.href === "" ? null : s.href) || e.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin) || e.getAttribute("title") !== (s.title == null ? null : s.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (c = e.getAttribute("src"), (c !== (s.src == null ? null : s.src) || e.getAttribute("type") !== (s.type == null ? null : s.type) || e.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin)) && c && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var c = s.name == null ? null : "" + s.name;
        if (s.type === "hidden" && e.getAttribute("name") === c)
          return e;
      } else return e;
      if (e = Ta(e.nextSibling), e === null) break;
    }
    return null;
  }
  function pv(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Ta(e.nextSibling), e === null)) return null;
    return e;
  }
  function og(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Ta(e.nextSibling), e === null)) return null;
    return e;
  }
  function Jc(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function ef(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function mv(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var i = function() {
        t(), n.removeEventListener("DOMContentLoaded", i);
      };
      n.addEventListener("DOMContentLoaded", i), e._reactRetry = i;
    }
  }
  function Ta(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var tf = null;
  function lg(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return Ta(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function sg(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (t === 0) return e;
          t--;
        } else n !== "/$" && n !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function ug(e, t, n) {
    switch (t = Ql(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(l(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(l(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(l(454));
        return e;
      default:
        throw Error(l(451));
    }
  }
  function ho(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    nu(e);
  }
  var Ra = /* @__PURE__ */ new Map(), cg = /* @__PURE__ */ new Set();
  function Zl(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var vn = Q.d;
  Q.d = {
    f: hv,
    r: gv,
    D: yv,
    C: bv,
    L: vv,
    m: Sv,
    X: Cv,
    S: xv,
    M: wv
  };
  function hv() {
    var e = vn.f(), t = Gl();
    return e || t;
  }
  function gv(e) {
    var t = Br(e);
    t !== null && t.tag === 5 && t.type === "form" ? Am(t) : vn.r(e);
  }
  var ci = typeof document > "u" ? null : document;
  function fg(e, t, n) {
    var i = ci;
    if (i && typeof t == "string" && t) {
      var s = ba(t);
      s = 'link[rel="' + e + '"][href="' + s + '"]', typeof n == "string" && (s += '[crossorigin="' + n + '"]'), cg.has(s) || (cg.add(s), e = { rel: e, crossOrigin: n, href: t }, i.querySelector(s) === null && (t = i.createElement("link"), qt(t, "link", e), zt(t), i.head.appendChild(t)));
    }
  }
  function yv(e) {
    vn.D(e), fg("dns-prefetch", e, null);
  }
  function bv(e, t) {
    vn.C(e, t), fg("preconnect", e, t);
  }
  function vv(e, t, n) {
    vn.L(e, t, n);
    var i = ci;
    if (i && e && t) {
      var s = 'link[rel="preload"][as="' + ba(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (s += '[imagesrcset="' + ba(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (s += '[imagesizes="' + ba(
        n.imageSizes
      ) + '"]')) : s += '[href="' + ba(e) + '"]';
      var c = s;
      switch (t) {
        case "style":
          c = fi(e);
          break;
        case "script":
          c = di(e);
      }
      Ra.has(c) || (e = y(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), Ra.set(c, e), i.querySelector(s) !== null || t === "style" && i.querySelector(go(c)) || t === "script" && i.querySelector(yo(c)) || (t = i.createElement("link"), qt(t, "link", e), zt(t), i.head.appendChild(t)));
    }
  }
  function Sv(e, t) {
    vn.m(e, t);
    var n = ci;
    if (n && e) {
      var i = t && typeof t.as == "string" ? t.as : "script", s = 'link[rel="modulepreload"][as="' + ba(i) + '"][href="' + ba(e) + '"]', c = s;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = di(e);
      }
      if (!Ra.has(c) && (e = y({ rel: "modulepreload", href: e }, t), Ra.set(c, e), n.querySelector(s) === null)) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(yo(c)))
              return;
        }
        i = n.createElement("link"), qt(i, "link", e), zt(i), n.head.appendChild(i);
      }
    }
  }
  function xv(e, t, n) {
    vn.S(e, t, n);
    var i = ci;
    if (i && e) {
      var s = Dr(i).hoistableStyles, c = fi(e);
      t = t || "default";
      var m = s.get(c);
      if (!m) {
        var v = { loading: 0, preload: null };
        if (m = i.querySelector(
          go(c)
        ))
          v.loading = 5;
        else {
          e = y(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = Ra.get(c)) && af(e, n);
          var k = m = i.createElement("link");
          zt(k), qt(k, "link", e), k._p = new Promise(function(q, F) {
            k.onload = q, k.onerror = F;
          }), k.addEventListener("load", function() {
            v.loading |= 1;
          }), k.addEventListener("error", function() {
            v.loading |= 2;
          }), v.loading |= 4, Wl(m, t, i);
        }
        m = {
          type: "stylesheet",
          instance: m,
          count: 1,
          state: v
        }, s.set(c, m);
      }
    }
  }
  function Cv(e, t) {
    vn.X(e, t);
    var n = ci;
    if (n && e) {
      var i = Dr(n).hoistableScripts, s = di(e), c = i.get(s);
      c || (c = n.querySelector(yo(s)), c || (e = y({ src: e, async: !0 }, t), (t = Ra.get(s)) && nf(e, t), c = n.createElement("script"), zt(c), qt(c, "link", e), n.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, i.set(s, c));
    }
  }
  function wv(e, t) {
    vn.M(e, t);
    var n = ci;
    if (n && e) {
      var i = Dr(n).hoistableScripts, s = di(e), c = i.get(s);
      c || (c = n.querySelector(yo(s)), c || (e = y({ src: e, async: !0, type: "module" }, t), (t = Ra.get(s)) && nf(e, t), c = n.createElement("script"), zt(c), qt(c, "link", e), n.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, i.set(s, c));
    }
  }
  function dg(e, t, n, i) {
    var s = (s = xe.current) ? Zl(s) : null;
    if (!s) throw Error(l(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (t = fi(n.href), n = Dr(
          s
        ).hoistableStyles, i = n.get(t), i || (i = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, n.set(t, i)), i) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = fi(n.href);
          var c = Dr(
            s
          ).hoistableStyles, m = c.get(e);
          if (m || (s = s.ownerDocument || s, m = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, c.set(e, m), (c = s.querySelector(
            go(e)
          )) && !c._p && (m.instance = c, m.state.loading = 5), Ra.has(e) || (n = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Ra.set(e, n), c || Ev(
            s,
            e,
            n,
            m.state
          ))), t && i === null)
            throw Error(l(528, ""));
          return m;
        }
        if (t && i !== null)
          throw Error(l(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = di(n), n = Dr(
          s
        ).hoistableScripts, i = n.get(t), i || (i = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, n.set(t, i)), i) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(l(444, e));
    }
  }
  function fi(e) {
    return 'href="' + ba(e) + '"';
  }
  function go(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function pg(e) {
    return y({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Ev(e, t, n, i) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? i.loading = 1 : (t = e.createElement("link"), i.preload = t, t.addEventListener("load", function() {
      return i.loading |= 1;
    }), t.addEventListener("error", function() {
      return i.loading |= 2;
    }), qt(t, "link", n), zt(t), e.head.appendChild(t));
  }
  function di(e) {
    return '[src="' + ba(e) + '"]';
  }
  function yo(e) {
    return "script[async]" + e;
  }
  function mg(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var i = e.querySelector(
            'style[data-href~="' + ba(n.href) + '"]'
          );
          if (i)
            return t.instance = i, zt(i), i;
          var s = y({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return i = (e.ownerDocument || e).createElement(
            "style"
          ), zt(i), qt(i, "style", s), Wl(i, n.precedence, e), t.instance = i;
        case "stylesheet":
          s = fi(n.href);
          var c = e.querySelector(
            go(s)
          );
          if (c)
            return t.state.loading |= 4, t.instance = c, zt(c), c;
          i = pg(n), (s = Ra.get(s)) && af(i, s), c = (e.ownerDocument || e).createElement("link"), zt(c);
          var m = c;
          return m._p = new Promise(function(v, k) {
            m.onload = v, m.onerror = k;
          }), qt(c, "link", i), t.state.loading |= 4, Wl(c, n.precedence, e), t.instance = c;
        case "script":
          return c = di(n.src), (s = e.querySelector(
            yo(c)
          )) ? (t.instance = s, zt(s), s) : (i = n, (s = Ra.get(c)) && (i = y({}, n), nf(i, s)), e = e.ownerDocument || e, s = e.createElement("script"), zt(s), qt(s, "link", i), e.head.appendChild(s), t.instance = s);
        case "void":
          return null;
        default:
          throw Error(l(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (i = t.instance, t.state.loading |= 4, Wl(i, n.precedence, e));
    return t.instance;
  }
  function Wl(e, t, n) {
    for (var i = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), s = i.length ? i[i.length - 1] : null, c = s, m = 0; m < i.length; m++) {
      var v = i[m];
      if (v.dataset.precedence === t) c = v;
      else if (c !== s) break;
    }
    c ? c.parentNode.insertBefore(e, c.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function af(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function nf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Jl = null;
  function hg(e, t, n) {
    if (Jl === null) {
      var i = /* @__PURE__ */ new Map(), s = Jl = /* @__PURE__ */ new Map();
      s.set(n, i);
    } else
      s = Jl, i = s.get(n), i || (i = /* @__PURE__ */ new Map(), s.set(n, i));
    if (i.has(e)) return i;
    for (i.set(e, null), n = n.getElementsByTagName(e), s = 0; s < n.length; s++) {
      var c = n[s];
      if (!(c[Bi] || c[Nt] || e === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var m = c.getAttribute(t) || "";
        m = e + m;
        var v = i.get(m);
        v ? v.push(c) : i.set(m, [c]);
      }
    }
    return i;
  }
  function gg(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Tv(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function yg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Rv(e, t, n, i) {
    if (n.type === "stylesheet" && (typeof i.media != "string" || matchMedia(i.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var s = fi(i.href), c = t.querySelector(
          go(s)
        );
        if (c) {
          t = c._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = es.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = c, zt(c);
          return;
        }
        c = t.ownerDocument || t, i = pg(i), (s = Ra.get(s)) && af(i, s), c = c.createElement("link"), zt(c);
        var m = c;
        m._p = new Promise(function(v, k) {
          m.onload = v, m.onerror = k;
        }), qt(c, "link", i), n.instance = c;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = es.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var rf = 0;
  function Av(e, t) {
    return e.stylesheets && e.count === 0 && as(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var i = setTimeout(function() {
        if (e.stylesheets && as(e, e.stylesheets), e.unsuspend) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, 6e4 + t);
      0 < e.imgBytes && rf === 0 && (rf = 62500 * lv());
      var s = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && as(e, e.stylesheets), e.unsuspend)) {
            var c = e.unsuspend;
            e.unsuspend = null, c();
          }
        },
        (e.imgBytes > rf ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(i), clearTimeout(s);
      };
    } : null;
  }
  function es() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) as(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var ts = null;
  function as(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, ts = /* @__PURE__ */ new Map(), t.forEach(kv, e), ts = null, es.call(e));
  }
  function kv(e, t) {
    if (!(t.state.loading & 4)) {
      var n = ts.get(e);
      if (n) var i = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), ts.set(e, n);
        for (var s = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), c = 0; c < s.length; c++) {
          var m = s[c];
          (m.nodeName === "LINK" || m.getAttribute("media") !== "not all") && (n.set(m.dataset.precedence, m), i = m);
        }
        i && n.set(null, i);
      }
      s = t.instance, m = s.getAttribute("data-precedence"), c = n.get(m) || i, c === i && n.set(null, s), n.set(m, s), this.count++, i = es.bind(this), s.addEventListener("load", i), s.addEventListener("error", i), c ? c.parentNode.insertBefore(s, c.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(s, e.firstChild)), t.state.loading |= 4;
    }
  }
  var bo = {
    $$typeof: D,
    Provider: null,
    Consumer: null,
    _currentValue: ae,
    _currentValue2: ae,
    _threadCount: 0
  };
  function Mv(e, t, n, i, s, c, m, v, k) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Js(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Js(0), this.hiddenUpdates = Js(null), this.identifierPrefix = i, this.onUncaughtError = s, this.onCaughtError = c, this.onRecoverableError = m, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = k, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function bg(e, t, n, i, s, c, m, v, k, q, F, W) {
    return e = new Mv(
      e,
      t,
      n,
      m,
      k,
      q,
      F,
      W,
      v
    ), t = 1, c === !0 && (t |= 24), c = oa(3, null, null, t), e.current = c, c.stateNode = e, t = Lu(), t.refCount++, e.pooledCache = t, t.refCount++, c.memoizedState = {
      element: i,
      isDehydrated: n,
      cache: t
    }, $u(c), e;
  }
  function vg(e) {
    return e ? (e = Yr, e) : Yr;
  }
  function Sg(e, t, n, i, s, c) {
    s = vg(s), i.context === null ? i.context = s : i.pendingContext = s, i = Bn(t), i.payload = { element: n }, c = c === void 0 ? null : c, c !== null && (i.callback = c), n = Dn(e, i, t), n !== null && (ea(n, e, t), Xi(n, e, t));
  }
  function xg(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function of(e, t) {
    xg(e, t), (e = e.alternate) && xg(e, t);
  }
  function Cg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = sr(e, 67108864);
      t !== null && ea(t, e, 67108864), of(e, 67108864);
    }
  }
  function wg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = fa();
      t = eu(t);
      var n = sr(e, t);
      n !== null && ea(n, e, t), of(e, t);
    }
  }
  var ns = !0;
  function zv(e, t, n, i) {
    var s = N.T;
    N.T = null;
    var c = Q.p;
    try {
      Q.p = 2, lf(e, t, n, i);
    } finally {
      Q.p = c, N.T = s;
    }
  }
  function Ov(e, t, n, i) {
    var s = N.T;
    N.T = null;
    var c = Q.p;
    try {
      Q.p = 8, lf(e, t, n, i);
    } finally {
      Q.p = c, N.T = s;
    }
  }
  function lf(e, t, n, i) {
    if (ns) {
      var s = sf(i);
      if (s === null)
        Kc(
          e,
          t,
          i,
          rs,
          n
        ), Tg(e, i);
      else if (Dv(
        s,
        e,
        t,
        n,
        i
      ))
        i.stopPropagation();
      else if (Tg(e, i), t & 4 && -1 < Bv.indexOf(e)) {
        for (; s !== null; ) {
          var c = Br(s);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                  var m = Dt(c.pendingLanes);
                  if (m !== 0) {
                    var v = c;
                    for (v.pendingLanes |= 2, v.entangledLanes |= 2; m; ) {
                      var k = 1 << 31 - De(m);
                      v.entanglements[1] |= k, m &= ~k;
                    }
                    Ya(c), (Ge & 6) === 0 && (Hl = kt() + 500, fo(0));
                  }
                }
                break;
              case 31:
              case 13:
                v = sr(c, 2), v !== null && ea(v, c, 2), Gl(), of(c, 2);
            }
          if (c = sf(i), c === null && Kc(
            e,
            t,
            i,
            rs,
            n
          ), c === s) break;
          s = c;
        }
        s !== null && i.stopPropagation();
      } else
        Kc(
          e,
          t,
          i,
          null,
          n
        );
    }
  }
  function sf(e) {
    return e = uu(e), uf(e);
  }
  var rs = null;
  function uf(e) {
    if (rs = null, e = Or(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = p(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return rs = e, null;
  }
  function Eg(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Z()) {
          case se:
            return 2;
          case le:
            return 8;
          case de:
          case fe:
            return 32;
          case he:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var cf = !1, Pn = null, Vn = null, Kn = null, vo = /* @__PURE__ */ new Map(), So = /* @__PURE__ */ new Map(), Fn = [], Bv = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Tg(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Pn = null;
        break;
      case "dragenter":
      case "dragleave":
        Vn = null;
        break;
      case "mouseover":
      case "mouseout":
        Kn = null;
        break;
      case "pointerover":
      case "pointerout":
        vo.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        So.delete(t.pointerId);
    }
  }
  function xo(e, t, n, i, s, c) {
    return e === null || e.nativeEvent !== c ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: i,
      nativeEvent: c,
      targetContainers: [s]
    }, t !== null && (t = Br(t), t !== null && Cg(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function Dv(e, t, n, i, s) {
    switch (t) {
      case "focusin":
        return Pn = xo(
          Pn,
          e,
          t,
          n,
          i,
          s
        ), !0;
      case "dragenter":
        return Vn = xo(
          Vn,
          e,
          t,
          n,
          i,
          s
        ), !0;
      case "mouseover":
        return Kn = xo(
          Kn,
          e,
          t,
          n,
          i,
          s
        ), !0;
      case "pointerover":
        var c = s.pointerId;
        return vo.set(
          c,
          xo(
            vo.get(c) || null,
            e,
            t,
            n,
            i,
            s
          )
        ), !0;
      case "gotpointercapture":
        return c = s.pointerId, So.set(
          c,
          xo(
            So.get(c) || null,
            e,
            t,
            n,
            i,
            s
          )
        ), !0;
    }
    return !1;
  }
  function Rg(e) {
    var t = Or(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = d(n), t !== null) {
            e.blockedOn = t, Hd(e.priority, function() {
              wg(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(n), t !== null) {
            e.blockedOn = t, Hd(e.priority, function() {
              wg(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function is(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = sf(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var i = new n.constructor(
          n.type,
          n
        );
        su = i, n.target.dispatchEvent(i), su = null;
      } else
        return t = Br(n), t !== null && Cg(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Ag(e, t, n) {
    is(e) && n.delete(t);
  }
  function Nv() {
    cf = !1, Pn !== null && is(Pn) && (Pn = null), Vn !== null && is(Vn) && (Vn = null), Kn !== null && is(Kn) && (Kn = null), vo.forEach(Ag), So.forEach(Ag);
  }
  function os(e, t) {
    e.blockedOn === t && (e.blockedOn = null, cf || (cf = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      Nv
    )));
  }
  var ls = null;
  function kg(e) {
    ls !== e && (ls = e, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        ls === e && (ls = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], i = e[t + 1], s = e[t + 2];
          if (typeof i != "function") {
            if (uf(i || n) === null)
              continue;
            break;
          }
          var c = Br(n);
          c !== null && (e.splice(t, 3), t -= 3, lc(
            c,
            {
              pending: !0,
              data: s,
              method: n.method,
              action: i
            },
            i,
            s
          ));
        }
      }
    ));
  }
  function pi(e) {
    function t(k) {
      return os(k, e);
    }
    Pn !== null && os(Pn, e), Vn !== null && os(Vn, e), Kn !== null && os(Kn, e), vo.forEach(t), So.forEach(t);
    for (var n = 0; n < Fn.length; n++) {
      var i = Fn[n];
      i.blockedOn === e && (i.blockedOn = null);
    }
    for (; 0 < Fn.length && (n = Fn[0], n.blockedOn === null); )
      Rg(n), n.blockedOn === null && Fn.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (i = 0; i < n.length; i += 3) {
        var s = n[i], c = n[i + 1], m = s[It] || null;
        if (typeof c == "function")
          m || kg(n);
        else if (m) {
          var v = null;
          if (c && c.hasAttribute("formAction")) {
            if (s = c, m = c[It] || null)
              v = m.formAction;
            else if (uf(s) !== null) continue;
          } else v = m.action;
          typeof v == "function" ? n[i + 1] = v : (n.splice(i, 3), i -= 3), kg(n);
        }
      }
  }
  function Mg() {
    function e(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
        handler: function() {
          return new Promise(function(m) {
            return s = m;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      s !== null && (s(), s = null), i || setTimeout(n, 20);
    }
    function n() {
      if (!i && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, {
          state: c.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var i = !1, s = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        i = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), s !== null && (s(), s = null);
      };
    }
  }
  function ff(e) {
    this._internalRoot = e;
  }
  ss.prototype.render = ff.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(l(409));
    var n = t.current, i = fa();
    Sg(n, i, e, t, null, null);
  }, ss.prototype.unmount = ff.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Sg(e.current, 2, null, e, null, null), Gl(), t[zr] = null;
    }
  };
  function ss(e) {
    this._internalRoot = e;
  }
  ss.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Ud();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Fn.length && t !== 0 && t < Fn[n].priority; n++) ;
      Fn.splice(n, 0, e), n === 0 && Rg(e);
    }
  };
  var zg = r.version;
  if (zg !== "19.2.8")
    throw Error(
      l(
        527,
        zg,
        "19.2.8"
      )
    );
  Q.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(l(188)) : (e = Object.keys(e).join(","), Error(l(268, e)));
    return e = g(t), e = e !== null ? b(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var _v = {
    bundleType: 0,
    version: "19.2.8",
    rendererPackageName: "react-dom",
    currentDispatcherRef: N,
    reconcilerVersion: "19.2.8"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var us = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!us.isDisabled && us.supportsFiber)
      try {
        Ae = us.inject(
          _v
        ), ke = us;
      } catch {
      }
  }
  return ko.createRoot = function(e, t) {
    if (!u(e)) throw Error(l(299));
    var n = !1, i = "", s = Lm, c = qm, m = Um;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onUncaughtError !== void 0 && (s = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (m = t.onRecoverableError)), t = bg(
      e,
      1,
      !1,
      null,
      null,
      n,
      i,
      null,
      s,
      c,
      m,
      Mg
    ), e[zr] = t.current, Vc(e), new ff(t);
  }, ko.hydrateRoot = function(e, t, n) {
    if (!u(e)) throw Error(l(299));
    var i = !1, s = "", c = Lm, m = qm, v = Um, k = null;
    return n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onUncaughtError !== void 0 && (c = n.onUncaughtError), n.onCaughtError !== void 0 && (m = n.onCaughtError), n.onRecoverableError !== void 0 && (v = n.onRecoverableError), n.formState !== void 0 && (k = n.formState)), t = bg(
      e,
      1,
      !0,
      t,
      n ?? null,
      i,
      s,
      k,
      c,
      m,
      v,
      Mg
    ), t.context = vg(null), n = t.current, i = fa(), i = eu(i), s = Bn(i), s.callback = null, Dn(n, s, i), n = i, t.current.lanes = n, Oi(t, n), Ya(t), e[zr] = t.current, Vc(e), new ss(t);
  }, ko.version = "19.2.8", ko;
}
var q0;
function p6() {
  if (q0) return zf.exports;
  q0 = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (r) {
        console.error(r);
      }
  }
  return a(), zf.exports = d6(), zf.exports;
}
var m6 = p6();
const h6 = /* @__PURE__ */ Wf(m6);
function g6() {
  return Iy;
}
const Kt = hx;
function ga(a) {
  return px(a);
}
function y6(a) {
  return ha("MuiSvgIcon", a);
}
aa("MuiSvgIcon", ["root", "colorPrimary", "colorSecondary", "colorAction", "colorError", "colorDisabled", "fontSizeInherit", "fontSizeSmall", "fontSizeMedium", "fontSizeLarge"]);
const b6 = (a) => {
  const {
    color: r,
    fontSize: o,
    classes: l
  } = a, u = {
    root: ["root", r !== "inherit" && `color${Ee(r)}`, `fontSize${Ee(o)}`]
  };
  return Oa(u, y6, l);
}, v6 = it("svg", {
  name: "MuiSvgIcon",
  slot: "Root",
  overridesResolver: (a, r) => {
    const {
      ownerState: o
    } = a;
    return [r.root, o.color !== "inherit" && r[`color${Ee(o.color)}`], r[`fontSize${Ee(o.fontSize)}`]];
  }
})(Kt(({
  theme: a
}) => {
  var r, o, l, u, f, d, p, h, g, b, y, w, R, E;
  return {
    userSelect: "none",
    width: "1em",
    height: "1em",
    display: "inline-block",
    flexShrink: 0,
    transition: (u = (r = a.transitions) == null ? void 0 : r.create) == null ? void 0 : u.call(r, "fill", {
      duration: (l = (o = (a.vars ?? a).transitions) == null ? void 0 : o.duration) == null ? void 0 : l.shorter
    }),
    variants: [
      {
        props: (C) => !C.hasSvgAsChild,
        style: {
          // the <svg> will define the property that has `currentColor`
          // for example heroicons uses fill="none" and stroke="currentColor"
          fill: "currentColor"
        }
      },
      {
        props: {
          fontSize: "inherit"
        },
        style: {
          fontSize: "inherit"
        }
      },
      {
        props: {
          fontSize: "small"
        },
        style: {
          fontSize: ((d = (f = a.typography) == null ? void 0 : f.pxToRem) == null ? void 0 : d.call(f, 20)) || "1.25rem"
        }
      },
      {
        props: {
          fontSize: "medium"
        },
        style: {
          fontSize: ((h = (p = a.typography) == null ? void 0 : p.pxToRem) == null ? void 0 : h.call(p, 24)) || "1.5rem"
        }
      },
      {
        props: {
          fontSize: "large"
        },
        style: {
          fontSize: ((b = (g = a.typography) == null ? void 0 : g.pxToRem) == null ? void 0 : b.call(g, 35)) || "2.1875rem"
        }
      },
      // TODO v5 deprecate color prop, v6 remove for sx
      ...Object.entries((a.vars ?? a).palette).filter(([, C]) => C && C.main).map(([C]) => {
        var M, B;
        return {
          props: {
            color: C
          },
          style: {
            color: (B = (M = (a.vars ?? a).palette) == null ? void 0 : M[C]) == null ? void 0 : B.main
          }
        };
      }),
      {
        props: {
          color: "action"
        },
        style: {
          color: (w = (y = (a.vars ?? a).palette) == null ? void 0 : y.action) == null ? void 0 : w.active
        }
      },
      {
        props: {
          color: "disabled"
        },
        style: {
          color: (E = (R = (a.vars ?? a).palette) == null ? void 0 : R.action) == null ? void 0 : E.disabled
        }
      },
      {
        props: {
          color: "inherit"
        },
        style: {
          color: void 0
        }
      }
    ]
  };
})), Kf = /* @__PURE__ */ S.forwardRef(function(r, o) {
  const l = ga({
    props: r,
    name: "MuiSvgIcon"
  }), {
    children: u,
    className: f,
    color: d = "inherit",
    component: p = "svg",
    fontSize: h = "medium",
    htmlColor: g,
    inheritViewBox: b = !1,
    titleAccess: y,
    viewBox: w = "0 0 24 24",
    ...R
  } = l, E = /* @__PURE__ */ S.isValidElement(u) && u.type === "svg", C = {
    ...l,
    color: d,
    component: p,
    fontSize: h,
    instanceFontSize: r.fontSize,
    inheritViewBox: b,
    viewBox: w,
    hasSvgAsChild: E
  }, M = {};
  b || (M.viewBox = w);
  const B = b6(C);
  return /* @__PURE__ */ T.jsxs(v6, {
    as: p,
    className: Ve(B.root, f),
    focusable: "false",
    color: g,
    "aria-hidden": y ? void 0 : !0,
    role: y ? "img" : void 0,
    ref: o,
    ...M,
    ...R,
    ...E && u.props,
    ownerState: C,
    children: [E ? u.props.children : u, y ? /* @__PURE__ */ T.jsx("title", {
      children: y
    }) : null]
  });
});
Kf.muiName = "SvgIcon";
function Ws(a, r) {
  function o(l, u) {
    return /* @__PURE__ */ T.jsx(Kf, {
      "data-testid": `${r}Icon`,
      ref: u,
      ...l,
      children: a
    });
  }
  return o.muiName = Kf.muiName, /* @__PURE__ */ S.memo(/* @__PURE__ */ S.forwardRef(o));
}
function S6(a, r) {
  if (!a)
    return r;
  if (typeof a == "function" || typeof r == "function")
    return (u) => {
      const f = typeof r == "function" ? r(u) : r, d = typeof a == "function" ? a({
        ...u,
        ...f
      }) : a, p = Ve(u == null ? void 0 : u.className, f == null ? void 0 : f.className, d == null ? void 0 : d.className);
      return {
        ...f,
        ...d,
        ...!!p && {
          className: p
        },
        ...(f == null ? void 0 : f.style) && (d == null ? void 0 : d.style) && {
          style: {
            ...f.style,
            ...d.style
          }
        },
        ...(f == null ? void 0 : f.sx) && (d == null ? void 0 : d.sx) && {
          sx: [...Array.isArray(f.sx) ? f.sx : [f.sx], ...Array.isArray(d.sx) ? d.sx : [d.sx]]
        }
      };
    };
  const o = r, l = Ve(o == null ? void 0 : o.className, a == null ? void 0 : a.className);
  return {
    ...r,
    ...a,
    ...!!l && {
      className: l
    },
    ...(o == null ? void 0 : o.style) && (a == null ? void 0 : a.style) && {
      style: {
        ...o.style,
        ...a.style
      }
    },
    ...(o == null ? void 0 : o.sx) && (a == null ? void 0 : a.sx) && {
      sx: [...Array.isArray(o.sx) ? o.sx : [o.sx], ...Array.isArray(a.sx) ? a.sx : [a.sx]]
    }
  };
}
function y1(a, r) {
  if (a == null) return {};
  var o = {};
  for (var l in a) if ({}.hasOwnProperty.call(a, l)) {
    if (r.indexOf(l) !== -1) continue;
    o[l] = a[l];
  }
  return o;
}
function Ff(a, r) {
  return Ff = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(o, l) {
    return o.__proto__ = l, o;
  }, Ff(a, r);
}
function b1(a, r) {
  a.prototype = Object.create(r.prototype), a.prototype.constructor = a, Ff(a, r);
}
const U0 = {
  disabled: !1
}, Os = Se.createContext(null);
var x6 = function(r) {
  return r.scrollTop;
}, Oo = "unmounted", Cr = "exited", wr = "entering", xi = "entered", If = "exiting", en = /* @__PURE__ */ (function(a) {
  b1(r, a);
  function r(l, u) {
    var f;
    f = a.call(this, l, u) || this;
    var d = u, p = d && !d.isMounting ? l.enter : l.appear, h;
    return f.appearStatus = null, l.in ? p ? (h = Cr, f.appearStatus = wr) : h = xi : l.unmountOnExit || l.mountOnEnter ? h = Oo : h = Cr, f.state = {
      status: h
    }, f.nextCallback = null, f;
  }
  r.getDerivedStateFromProps = function(u, f) {
    var d = u.in;
    return d && f.status === Oo ? {
      status: Cr
    } : null;
  };
  var o = r.prototype;
  return o.componentDidMount = function() {
    this.updateStatus(!0, this.appearStatus);
  }, o.componentDidUpdate = function(u) {
    var f = null;
    if (u !== this.props) {
      var d = this.state.status;
      this.props.in ? d !== wr && d !== xi && (f = wr) : (d === wr || d === xi) && (f = If);
    }
    this.updateStatus(!1, f);
  }, o.componentWillUnmount = function() {
    this.cancelNextCallback();
  }, o.getTimeouts = function() {
    var u = this.props.timeout, f, d, p;
    return f = d = p = u, u != null && typeof u != "number" && (f = u.exit, d = u.enter, p = u.appear !== void 0 ? u.appear : d), {
      exit: f,
      enter: d,
      appear: p
    };
  }, o.updateStatus = function(u, f) {
    if (u === void 0 && (u = !1), f !== null)
      if (this.cancelNextCallback(), f === wr) {
        if (this.props.unmountOnExit || this.props.mountOnEnter) {
          var d = this.props.nodeRef ? this.props.nodeRef.current : fs.findDOMNode(this);
          d && x6(d);
        }
        this.performEnter(u);
      } else
        this.performExit();
    else this.props.unmountOnExit && this.state.status === Cr && this.setState({
      status: Oo
    });
  }, o.performEnter = function(u) {
    var f = this, d = this.props.enter, p = this.context ? this.context.isMounting : u, h = this.props.nodeRef ? [p] : [fs.findDOMNode(this), p], g = h[0], b = h[1], y = this.getTimeouts(), w = p ? y.appear : y.enter;
    if (!u && !d || U0.disabled) {
      this.safeSetState({
        status: xi
      }, function() {
        f.props.onEntered(g);
      });
      return;
    }
    this.props.onEnter(g, b), this.safeSetState({
      status: wr
    }, function() {
      f.props.onEntering(g, b), f.onTransitionEnd(w, function() {
        f.safeSetState({
          status: xi
        }, function() {
          f.props.onEntered(g, b);
        });
      });
    });
  }, o.performExit = function() {
    var u = this, f = this.props.exit, d = this.getTimeouts(), p = this.props.nodeRef ? void 0 : fs.findDOMNode(this);
    if (!f || U0.disabled) {
      this.safeSetState({
        status: Cr
      }, function() {
        u.props.onExited(p);
      });
      return;
    }
    this.props.onExit(p), this.safeSetState({
      status: If
    }, function() {
      u.props.onExiting(p), u.onTransitionEnd(d.exit, function() {
        u.safeSetState({
          status: Cr
        }, function() {
          u.props.onExited(p);
        });
      });
    });
  }, o.cancelNextCallback = function() {
    this.nextCallback !== null && (this.nextCallback.cancel(), this.nextCallback = null);
  }, o.safeSetState = function(u, f) {
    f = this.setNextCallback(f), this.setState(u, f);
  }, o.setNextCallback = function(u) {
    var f = this, d = !0;
    return this.nextCallback = function(p) {
      d && (d = !1, f.nextCallback = null, u(p));
    }, this.nextCallback.cancel = function() {
      d = !1;
    }, this.nextCallback;
  }, o.onTransitionEnd = function(u, f) {
    this.setNextCallback(f);
    var d = this.props.nodeRef ? this.props.nodeRef.current : fs.findDOMNode(this), p = u == null && !this.props.addEndListener;
    if (!d || p) {
      setTimeout(this.nextCallback, 0);
      return;
    }
    if (this.props.addEndListener) {
      var h = this.props.nodeRef ? [this.nextCallback] : [d, this.nextCallback], g = h[0], b = h[1];
      this.props.addEndListener(g, b);
    }
    u != null && setTimeout(this.nextCallback, u);
  }, o.render = function() {
    var u = this.state.status;
    if (u === Oo)
      return null;
    var f = this.props, d = f.children;
    f.in, f.mountOnEnter, f.unmountOnExit, f.appear, f.enter, f.exit, f.timeout, f.addEndListener, f.onEnter, f.onEntering, f.onEntered, f.onExit, f.onExiting, f.onExited, f.nodeRef;
    var p = y1(f, ["children", "in", "mountOnEnter", "unmountOnExit", "appear", "enter", "exit", "timeout", "addEndListener", "onEnter", "onEntering", "onEntered", "onExit", "onExiting", "onExited", "nodeRef"]);
    return (
      // allows for nested Transitions
      /* @__PURE__ */ Se.createElement(Os.Provider, {
        value: null
      }, typeof d == "function" ? d(u, p) : Se.cloneElement(Se.Children.only(d), p))
    );
  }, r;
})(Se.Component);
en.contextType = Os;
en.propTypes = {};
function Si() {
}
en.defaultProps = {
  in: !1,
  mountOnEnter: !1,
  unmountOnExit: !1,
  appear: !1,
  enter: !0,
  exit: !0,
  onEnter: Si,
  onEntering: Si,
  onEntered: Si,
  onExit: Si,
  onExiting: Si,
  onExited: Si
};
en.UNMOUNTED = Oo;
en.EXITED = Cr;
en.ENTERING = wr;
en.ENTERED = xi;
en.EXITING = If;
function C6(a) {
  if (a === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return a;
}
function Bd(a, r) {
  var o = function(f) {
    return r && S.isValidElement(f) ? r(f) : f;
  }, l = /* @__PURE__ */ Object.create(null);
  return a && S.Children.map(a, function(u) {
    return u;
  }).forEach(function(u) {
    l[u.key] = o(u);
  }), l;
}
function w6(a, r) {
  a = a || {}, r = r || {};
  function o(b) {
    return b in r ? r[b] : a[b];
  }
  var l = /* @__PURE__ */ Object.create(null), u = [];
  for (var f in a)
    f in r ? u.length && (l[f] = u, u = []) : u.push(f);
  var d, p = {};
  for (var h in r) {
    if (l[h])
      for (d = 0; d < l[h].length; d++) {
        var g = l[h][d];
        p[l[h][d]] = o(g);
      }
    p[h] = o(h);
  }
  for (d = 0; d < u.length; d++)
    p[u[d]] = o(u[d]);
  return p;
}
function Tr(a, r, o) {
  return o[r] != null ? o[r] : a.props[r];
}
function E6(a, r) {
  return Bd(a.children, function(o) {
    return S.cloneElement(o, {
      onExited: r.bind(null, o),
      in: !0,
      appear: Tr(o, "appear", a),
      enter: Tr(o, "enter", a),
      exit: Tr(o, "exit", a)
    });
  });
}
function T6(a, r, o) {
  var l = Bd(a.children), u = w6(r, l);
  return Object.keys(u).forEach(function(f) {
    var d = u[f];
    if (S.isValidElement(d)) {
      var p = f in r, h = f in l, g = r[f], b = S.isValidElement(g) && !g.props.in;
      h && (!p || b) ? u[f] = S.cloneElement(d, {
        onExited: o.bind(null, d),
        in: !0,
        exit: Tr(d, "exit", a),
        enter: Tr(d, "enter", a)
      }) : !h && p && !b ? u[f] = S.cloneElement(d, {
        in: !1
      }) : h && p && S.isValidElement(g) && (u[f] = S.cloneElement(d, {
        onExited: o.bind(null, d),
        in: g.props.in,
        exit: Tr(d, "exit", a),
        enter: Tr(d, "enter", a)
      }));
    }
  }), u;
}
var R6 = Object.values || function(a) {
  return Object.keys(a).map(function(r) {
    return a[r];
  });
}, A6 = {
  component: "div",
  childFactory: function(r) {
    return r;
  }
}, Dd = /* @__PURE__ */ (function(a) {
  b1(r, a);
  function r(l, u) {
    var f;
    f = a.call(this, l, u) || this;
    var d = f.handleExited.bind(C6(f));
    return f.state = {
      contextValue: {
        isMounting: !0
      },
      handleExited: d,
      firstRender: !0
    }, f;
  }
  var o = r.prototype;
  return o.componentDidMount = function() {
    this.mounted = !0, this.setState({
      contextValue: {
        isMounting: !1
      }
    });
  }, o.componentWillUnmount = function() {
    this.mounted = !1;
  }, r.getDerivedStateFromProps = function(u, f) {
    var d = f.children, p = f.handleExited, h = f.firstRender;
    return {
      children: h ? E6(u, p) : T6(u, d, p),
      firstRender: !1
    };
  }, o.handleExited = function(u, f) {
    var d = Bd(this.props.children);
    u.key in d || (u.props.onExited && u.props.onExited(f), this.mounted && this.setState(function(p) {
      var h = ks({}, p.children);
      return delete h[u.key], {
        children: h
      };
    }));
  }, o.render = function() {
    var u = this.props, f = u.component, d = u.childFactory, p = y1(u, ["component", "childFactory"]), h = this.state.contextValue, g = R6(this.state.children).map(d);
    return delete p.appear, delete p.enter, delete p.exit, f === null ? /* @__PURE__ */ Se.createElement(Os.Provider, {
      value: h
    }, g) : /* @__PURE__ */ Se.createElement(Os.Provider, {
      value: h
    }, /* @__PURE__ */ Se.createElement(f, p, g));
  }, r;
})(Se.Component);
Dd.propTypes = {};
Dd.defaultProps = A6;
const v1 = (a) => a.scrollTop;
function Bs(a, r) {
  const {
    timeout: o,
    easing: l,
    style: u = {}
  } = a;
  return {
    duration: u.transitionDuration ?? (typeof o == "number" ? o : o[r.mode] || 0),
    easing: u.transitionTimingFunction ?? (typeof l == "object" ? l[r.mode] : l),
    delay: u.transitionDelay
  };
}
function k6(a) {
  return ha("MuiPaper", a);
}
aa("MuiPaper", ["root", "rounded", "outlined", "elevation", "elevation0", "elevation1", "elevation2", "elevation3", "elevation4", "elevation5", "elevation6", "elevation7", "elevation8", "elevation9", "elevation10", "elevation11", "elevation12", "elevation13", "elevation14", "elevation15", "elevation16", "elevation17", "elevation18", "elevation19", "elevation20", "elevation21", "elevation22", "elevation23", "elevation24"]);
const M6 = (a) => {
  const {
    square: r,
    elevation: o,
    variant: l,
    classes: u
  } = a, f = {
    root: ["root", l, !r && "rounded", l === "elevation" && `elevation${o}`]
  };
  return Oa(f, k6, u);
}, z6 = it("div", {
  name: "MuiPaper",
  slot: "Root",
  overridesResolver: (a, r) => {
    const {
      ownerState: o
    } = a;
    return [r.root, r[o.variant], !o.square && r.rounded, o.variant === "elevation" && r[`elevation${o.elevation}`]];
  }
})(Kt(({
  theme: a
}) => ({
  backgroundColor: (a.vars || a).palette.background.paper,
  color: (a.vars || a).palette.text.primary,
  transition: a.transitions.create("box-shadow"),
  variants: [{
    props: ({
      ownerState: r
    }) => !r.square,
    style: {
      borderRadius: a.shape.borderRadius
    }
  }, {
    props: {
      variant: "outlined"
    },
    style: {
      border: `1px solid ${(a.vars || a).palette.divider}`
    }
  }, {
    props: {
      variant: "elevation"
    },
    style: {
      boxShadow: "var(--Paper-shadow)",
      backgroundImage: "var(--Paper-overlay)"
    }
  }]
}))), O6 = /* @__PURE__ */ S.forwardRef(function(r, o) {
  var R;
  const l = ga({
    props: r,
    name: "MuiPaper"
  }), u = Zo(), {
    className: f,
    component: d = "div",
    elevation: p = 1,
    square: h = !1,
    variant: g = "elevation",
    ...b
  } = l, y = {
    ...l,
    component: d,
    elevation: p,
    square: h,
    variant: g
  }, w = M6(y);
  return /* @__PURE__ */ T.jsx(z6, {
    as: d,
    ownerState: y,
    className: Ve(w.root, f),
    ref: o,
    ...b,
    style: {
      ...g === "elevation" && {
        "--Paper-shadow": (u.vars || u).shadows[p],
        ...u.vars && {
          "--Paper-overlay": (R = u.vars.overlays) == null ? void 0 : R[p]
        },
        ...!u.vars && u.palette.mode === "dark" && {
          "--Paper-overlay": `linear-gradient(${Ia("#fff", Vf(p))}, ${Ia("#fff", Vf(p))})`
        }
      },
      ...b.style
    }
  });
});
function Xa(a, r) {
  const {
    className: o,
    elementType: l,
    ownerState: u,
    externalForwardedProps: f,
    internalForwardedProps: d,
    shouldForwardComponentProp: p = !1,
    ...h
  } = r, {
    component: g,
    slots: b = {
      [a]: void 0
    },
    slotProps: y = {
      [a]: void 0
    },
    ...w
  } = f, R = b[a] || l, E = rx(y[a], u), {
    props: {
      component: C,
      ...M
    },
    internalRef: B
  } = nx({
    className: o,
    ...h,
    externalForwardedProps: a === "root" ? w : void 0,
    externalSlotProps: E
  }), $ = tr(B, E == null ? void 0 : E.ref, r.ref), D = a === "root" ? C || g : C, j = ax(R, {
    ...a === "root" && !g && !b[a] && d,
    ...a !== "root" && !b[a] && d,
    ...M,
    ...D && !p && {
      as: D
    },
    ...D && p && {
      component: D
    },
    ref: $
  }, u);
  return [R, j];
}
class Ds {
  constructor() {
    Co(this, "mountEffect", () => {
      this.shouldMount && !this.didMount && this.ref.current !== null && (this.didMount = !0, this.mounted.resolve());
    });
    this.ref = {
      current: null
    }, this.mounted = null, this.didMount = !1, this.shouldMount = !1, this.setShouldMount = null;
  }
  /** React ref to the ripple instance */
  /** If the ripple component should be mounted */
  /** Promise that resolves when the ripple component is mounted */
  /** If the ripple component has been mounted */
  /** React state hook setter */
  static create() {
    return new Ds();
  }
  static use() {
    const r = a1(Ds.create).current, [o, l] = S.useState(!1);
    return r.shouldMount = o, r.setShouldMount = l, S.useEffect(r.mountEffect, [o]), r;
  }
  mount() {
    return this.mounted || (this.mounted = D6(), this.shouldMount = !0, this.setShouldMount(this.shouldMount)), this.mounted;
  }
  /* Ripple API */
  start(...r) {
    this.mount().then(() => {
      var o;
      return (o = this.ref.current) == null ? void 0 : o.start(...r);
    });
  }
  stop(...r) {
    this.mount().then(() => {
      var o;
      return (o = this.ref.current) == null ? void 0 : o.stop(...r);
    });
  }
  pulsate(...r) {
    this.mount().then(() => {
      var o;
      return (o = this.ref.current) == null ? void 0 : o.pulsate(...r);
    });
  }
}
function B6() {
  return Ds.use();
}
function D6() {
  let a, r;
  const o = new Promise((l, u) => {
    a = l, r = u;
  });
  return o.resolve = a, o.reject = r, o;
}
function N6(a) {
  const {
    className: r,
    classes: o,
    pulsate: l = !1,
    rippleX: u,
    rippleY: f,
    rippleSize: d,
    in: p,
    onExited: h,
    timeout: g
  } = a, [b, y] = S.useState(!1), w = Ve(r, o.ripple, o.rippleVisible, l && o.ripplePulsate), R = {
    width: d,
    height: d,
    top: -(d / 2) + f,
    left: -(d / 2) + u
  }, E = Ve(o.child, b && o.childLeaving, l && o.childPulsate);
  return !p && !b && y(!0), S.useEffect(() => {
    if (!p && h != null) {
      const C = setTimeout(h, g);
      return () => {
        clearTimeout(C);
      };
    }
  }, [h, p, g]), /* @__PURE__ */ T.jsx("span", {
    className: w,
    style: R,
    children: /* @__PURE__ */ T.jsx("span", {
      className: E
    })
  });
}
const Aa = aa("MuiTouchRipple", ["root", "ripple", "rippleVisible", "ripplePulsate", "child", "childLeaving", "childPulsate"]), Xf = 550, _6 = 80, j6 = Fo`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`, L6 = Fo`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`, q6 = Fo`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`, U6 = it("span", {
  name: "MuiTouchRipple",
  slot: "Root"
})({
  overflow: "hidden",
  pointerEvents: "none",
  position: "absolute",
  zIndex: 0,
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  borderRadius: "inherit"
}), H6 = it(N6, {
  name: "MuiTouchRipple",
  slot: "Ripple"
})`
  opacity: 0;
  position: absolute;

  &.${Aa.rippleVisible} {
    opacity: 0.3;
    transform: scale(1);
    animation-name: ${j6};
    animation-duration: ${Xf}ms;
    animation-timing-function: ${({
  theme: a
}) => a.transitions.easing.easeInOut};
  }

  &.${Aa.ripplePulsate} {
    animation-duration: ${({
  theme: a
}) => a.transitions.duration.shorter}ms;
  }

  & .${Aa.child} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${Aa.childLeaving} {
    opacity: 0;
    animation-name: ${L6};
    animation-duration: ${Xf}ms;
    animation-timing-function: ${({
  theme: a
}) => a.transitions.easing.easeInOut};
  }

  & .${Aa.childPulsate} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
    animation-name: ${q6};
    animation-duration: 2500ms;
    animation-timing-function: ${({
  theme: a
}) => a.transitions.easing.easeInOut};
    animation-iteration-count: infinite;
    animation-delay: 200ms;
  }
`, $6 = /* @__PURE__ */ S.forwardRef(function(r, o) {
  const l = ga({
    props: r,
    name: "MuiTouchRipple"
  }), {
    center: u = !1,
    classes: f = {},
    className: d,
    ...p
  } = l, [h, g] = S.useState([]), b = S.useRef(0), y = S.useRef(null);
  S.useEffect(() => {
    y.current && (y.current(), y.current = null);
  }, [h]);
  const w = S.useRef(!1), R = J4(), E = S.useRef(null), C = S.useRef(null), M = S.useCallback((j) => {
    const {
      pulsate: z,
      rippleX: G,
      rippleY: H,
      rippleSize: J,
      cb: te
    } = j;
    g((x) => [...x, /* @__PURE__ */ T.jsx(H6, {
      classes: {
        ripple: Ve(f.ripple, Aa.ripple),
        rippleVisible: Ve(f.rippleVisible, Aa.rippleVisible),
        ripplePulsate: Ve(f.ripplePulsate, Aa.ripplePulsate),
        child: Ve(f.child, Aa.child),
        childLeaving: Ve(f.childLeaving, Aa.childLeaving),
        childPulsate: Ve(f.childPulsate, Aa.childPulsate)
      },
      timeout: Xf,
      pulsate: z,
      rippleX: G,
      rippleY: H,
      rippleSize: J
    }, b.current)]), b.current += 1, y.current = te;
  }, [f]), B = S.useCallback((j = {}, z = {}, G = () => {
  }) => {
    const {
      pulsate: H = !1,
      center: J = u || z.pulsate,
      fakeElement: te = !1
      // For test purposes
    } = z;
    if ((j == null ? void 0 : j.type) === "mousedown" && w.current) {
      w.current = !1;
      return;
    }
    (j == null ? void 0 : j.type) === "touchstart" && (w.current = !0);
    const x = te ? null : C.current, K = x ? x.getBoundingClientRect() : {
      width: 0,
      height: 0,
      left: 0,
      top: 0
    };
    let ne, ee, ue;
    if (J || j === void 0 || j.clientX === 0 && j.clientY === 0 || !j.clientX && !j.touches)
      ne = Math.round(K.width / 2), ee = Math.round(K.height / 2);
    else {
      const {
        clientX: re,
        clientY: N
      } = j.touches && j.touches.length > 0 ? j.touches[0] : j;
      ne = Math.round(re - K.left), ee = Math.round(N - K.top);
    }
    if (J)
      ue = Math.sqrt((2 * K.width ** 2 + K.height ** 2) / 3), ue % 2 === 0 && (ue += 1);
    else {
      const re = Math.max(Math.abs((x ? x.clientWidth : 0) - ne), ne) * 2 + 2, N = Math.max(Math.abs((x ? x.clientHeight : 0) - ee), ee) * 2 + 2;
      ue = Math.sqrt(re ** 2 + N ** 2);
    }
    j != null && j.touches ? E.current === null && (E.current = () => {
      M({
        pulsate: H,
        rippleX: ne,
        rippleY: ee,
        rippleSize: ue,
        cb: G
      });
    }, R.start(_6, () => {
      E.current && (E.current(), E.current = null);
    })) : M({
      pulsate: H,
      rippleX: ne,
      rippleY: ee,
      rippleSize: ue,
      cb: G
    });
  }, [u, M, R]), $ = S.useCallback(() => {
    B({}, {
      pulsate: !0
    });
  }, [B]), D = S.useCallback((j, z) => {
    if (R.clear(), (j == null ? void 0 : j.type) === "touchend" && E.current) {
      E.current(), E.current = null, R.start(0, () => {
        D(j, z);
      });
      return;
    }
    E.current = null, g((G) => G.length > 0 ? G.slice(1) : G), y.current = z;
  }, [R]);
  return S.useImperativeHandle(o, () => ({
    pulsate: $,
    start: B,
    stop: D
  }), [$, B, D]), /* @__PURE__ */ T.jsx(U6, {
    className: Ve(Aa.root, f.root, d),
    ref: C,
    ...p,
    children: /* @__PURE__ */ T.jsx(Dd, {
      component: null,
      exit: !0,
      children: h
    })
  });
});
function G6(a) {
  return ha("MuiButtonBase", a);
}
const Y6 = aa("MuiButtonBase", ["root", "disabled", "focusVisible"]), P6 = (a) => {
  const {
    disabled: r,
    focusVisible: o,
    focusVisibleClassName: l,
    classes: u
  } = a, d = Oa({
    root: ["root", r && "disabled", o && "focusVisible"]
  }, G6, u);
  return o && l && (d.root += ` ${l}`), d;
}, V6 = it("button", {
  name: "MuiButtonBase",
  slot: "Root",
  overridesResolver: (a, r) => r.root
})({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  boxSizing: "border-box",
  WebkitTapHighlightColor: "transparent",
  backgroundColor: "transparent",
  // Reset default value
  // We disable the focus ring for mouse, touch and keyboard users.
  outline: 0,
  border: 0,
  margin: 0,
  // Remove the margin in Safari
  borderRadius: 0,
  padding: 0,
  // Remove the padding in Firefox
  cursor: "pointer",
  userSelect: "none",
  verticalAlign: "middle",
  MozAppearance: "none",
  // Reset
  WebkitAppearance: "none",
  // Reset
  textDecoration: "none",
  // So we take precedent over the style of a native <a /> element.
  color: "inherit",
  "&::-moz-focus-inner": {
    borderStyle: "none"
    // Remove Firefox dotted outline.
  },
  [`&.${Y6.disabled}`]: {
    pointerEvents: "none",
    // Disable link interactions
    cursor: "default"
  },
  "@media print": {
    colorAdjust: "exact"
  }
}), Nd = /* @__PURE__ */ S.forwardRef(function(r, o) {
  const l = ga({
    props: r,
    name: "MuiButtonBase"
  }), {
    action: u,
    centerRipple: f = !1,
    children: d,
    className: p,
    component: h = "button",
    disabled: g = !1,
    disableRipple: b = !1,
    disableTouchRipple: y = !1,
    focusRipple: w = !1,
    focusVisibleClassName: R,
    LinkComponent: E = "a",
    onBlur: C,
    onClick: M,
    onContextMenu: B,
    onDragLeave: $,
    onFocus: D,
    onFocusVisible: j,
    onKeyDown: z,
    onKeyUp: G,
    onMouseDown: H,
    onMouseLeave: J,
    onMouseUp: te,
    onTouchEnd: x,
    onTouchMove: K,
    onTouchStart: ne,
    tabIndex: ee = 0,
    TouchRippleProps: ue,
    touchRippleRef: re,
    type: N,
    ...Q
  } = l, ae = S.useRef(null), ce = B6(), Te = tr(ce.ref, re), [A, P] = S.useState(!1);
  g && A && P(!1), S.useImperativeHandle(u, () => ({
    focusVisible: () => {
      P(!0), ae.current.focus();
    }
  }), []);
  const ie = ce.shouldMount && !b && !g;
  S.useEffect(() => {
    A && w && !b && ce.pulsate();
  }, [b, w, A, ce]);
  const oe = xn(ce, "start", H, y), be = xn(ce, "stop", B, y), xe = xn(ce, "stop", $, y), Me = xn(ce, "stop", te, y), ot = xn(ce, "stop", (Re) => {
    A && Re.preventDefault(), J && J(Re);
  }, y), Fe = xn(ce, "start", ne, y), na = xn(ce, "stop", x, y), Ct = xn(ce, "stop", K, y), Ht = xn(ce, "stop", (Re) => {
    x0(Re.target) || P(!1), C && C(Re);
  }, !1), La = Ei((Re) => {
    ae.current || (ae.current = Re.currentTarget), x0(Re.target) && (P(!0), j && j(Re)), D && D(Re);
  }), Bt = () => {
    const Re = ae.current;
    return h && h !== "button" && !(Re.tagName === "A" && Re.href);
  }, qa = Ei((Re) => {
    w && !Re.repeat && A && Re.key === " " && ce.stop(Re, () => {
      ce.start(Re);
    }), Re.target === Re.currentTarget && Bt() && Re.key === " " && Re.preventDefault(), z && z(Re), Re.target === Re.currentTarget && Bt() && Re.key === "Enter" && !g && (Re.preventDefault(), M && M(Re));
  }), Ba = Ei((Re) => {
    w && Re.key === " " && A && !Re.defaultPrevented && ce.stop(Re, () => {
      ce.pulsate(Re);
    }), G && G(Re), M && Re.target === Re.currentTarget && Bt() && Re.key === " " && !Re.defaultPrevented && M(Re);
  });
  let ra = h;
  ra === "button" && (Q.href || Q.to) && (ra = E);
  const ct = {};
  ra === "button" ? (ct.type = N === void 0 ? "button" : N, ct.disabled = g) : (!Q.href && !Q.to && (ct.role = "button"), g && (ct["aria-disabled"] = g));
  const Ft = tr(o, ae), Pt = {
    ...l,
    centerRipple: f,
    component: h,
    disabled: g,
    disableRipple: b,
    disableTouchRipple: y,
    focusRipple: w,
    tabIndex: ee,
    focusVisible: A
  }, Ua = P6(Pt);
  return /* @__PURE__ */ T.jsxs(V6, {
    as: ra,
    className: Ve(Ua.root, p),
    ownerState: Pt,
    onBlur: Ht,
    onClick: M,
    onContextMenu: be,
    onFocus: La,
    onKeyDown: qa,
    onKeyUp: Ba,
    onMouseDown: oe,
    onMouseLeave: ot,
    onMouseUp: Me,
    onDragLeave: xe,
    onTouchEnd: na,
    onTouchMove: Ct,
    onTouchStart: Fe,
    ref: Ft,
    tabIndex: g ? -1 : ee,
    type: N,
    ...ct,
    ...Q,
    children: [d, ie ? /* @__PURE__ */ T.jsx($6, {
      ref: Te,
      center: f,
      ...ue
    }) : null]
  });
});
function xn(a, r, o, l = !1) {
  return Ei((u) => (o && o(u), l || a[r](u), !0));
}
function K6(a) {
  return typeof a.main == "string";
}
function F6(a, r = []) {
  if (!K6(a))
    return !1;
  for (const o of r)
    if (!a.hasOwnProperty(o) || typeof a[o] != "string")
      return !1;
  return !0;
}
function kr(a = []) {
  return ([, r]) => r && F6(r, a);
}
function I6(a) {
  return ha("MuiCircularProgress", a);
}
aa("MuiCircularProgress", ["root", "determinate", "indeterminate", "colorPrimary", "colorSecondary", "svg", "circle", "circleDeterminate", "circleIndeterminate", "circleDisableShrink"]);
const Xn = 44, Qf = Fo`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`, Zf = Fo`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: -126px;
  }
`, X6 = typeof Qf != "string" ? hd`
        animation: ${Qf} 1.4s linear infinite;
      ` : null, Q6 = typeof Zf != "string" ? hd`
        animation: ${Zf} 1.4s ease-in-out infinite;
      ` : null, Z6 = (a) => {
  const {
    classes: r,
    variant: o,
    color: l,
    disableShrink: u
  } = a, f = {
    root: ["root", o, `color${Ee(l)}`],
    svg: ["svg"],
    circle: ["circle", `circle${Ee(o)}`, u && "circleDisableShrink"]
  };
  return Oa(f, I6, r);
}, W6 = it("span", {
  name: "MuiCircularProgress",
  slot: "Root",
  overridesResolver: (a, r) => {
    const {
      ownerState: o
    } = a;
    return [r.root, r[o.variant], r[`color${Ee(o.color)}`]];
  }
})(Kt(({
  theme: a
}) => ({
  display: "inline-block",
  variants: [{
    props: {
      variant: "determinate"
    },
    style: {
      transition: a.transitions.create("transform")
    }
  }, {
    props: {
      variant: "indeterminate"
    },
    style: X6 || {
      animation: `${Qf} 1.4s linear infinite`
    }
  }, ...Object.entries(a.palette).filter(kr()).map(([r]) => ({
    props: {
      color: r
    },
    style: {
      color: (a.vars || a).palette[r].main
    }
  }))]
}))), J6 = it("svg", {
  name: "MuiCircularProgress",
  slot: "Svg",
  overridesResolver: (a, r) => r.svg
})({
  display: "block"
  // Keeps the progress centered
}), e8 = it("circle", {
  name: "MuiCircularProgress",
  slot: "Circle",
  overridesResolver: (a, r) => {
    const {
      ownerState: o
    } = a;
    return [r.circle, r[`circle${Ee(o.variant)}`], o.disableShrink && r.circleDisableShrink];
  }
})(Kt(({
  theme: a
}) => ({
  stroke: "currentColor",
  variants: [{
    props: {
      variant: "determinate"
    },
    style: {
      transition: a.transitions.create("stroke-dashoffset")
    }
  }, {
    props: {
      variant: "indeterminate"
    },
    style: {
      // Some default value that looks fine waiting for the animation to kicks in.
      strokeDasharray: "80px, 200px",
      strokeDashoffset: 0
      // Add the unit to fix a Edge 16 and below bug.
    }
  }, {
    props: ({
      ownerState: r
    }) => r.variant === "indeterminate" && !r.disableShrink,
    style: Q6 || {
      // At runtime for Pigment CSS, `bufferAnimation` will be null and the generated keyframe will be used.
      animation: `${Zf} 1.4s ease-in-out infinite`
    }
  }]
}))), S1 = /* @__PURE__ */ S.forwardRef(function(r, o) {
  const l = ga({
    props: r,
    name: "MuiCircularProgress"
  }), {
    className: u,
    color: f = "primary",
    disableShrink: d = !1,
    size: p = 40,
    style: h,
    thickness: g = 3.6,
    value: b = 0,
    variant: y = "indeterminate",
    ...w
  } = l, R = {
    ...l,
    color: f,
    disableShrink: d,
    size: p,
    thickness: g,
    value: b,
    variant: y
  }, E = Z6(R), C = {}, M = {}, B = {};
  if (y === "determinate") {
    const $ = 2 * Math.PI * ((Xn - g) / 2);
    C.strokeDasharray = $.toFixed(3), B["aria-valuenow"] = Math.round(b), C.strokeDashoffset = `${((100 - b) / 100 * $).toFixed(3)}px`, M.transform = "rotate(-90deg)";
  }
  return /* @__PURE__ */ T.jsx(W6, {
    className: Ve(E.root, u),
    style: {
      width: p,
      height: p,
      ...M,
      ...h
    },
    ownerState: R,
    ref: o,
    role: "progressbar",
    ...B,
    ...w,
    children: /* @__PURE__ */ T.jsx(J6, {
      className: E.svg,
      ownerState: R,
      viewBox: `${Xn / 2} ${Xn / 2} ${Xn} ${Xn}`,
      children: /* @__PURE__ */ T.jsx(e8, {
        className: E.circle,
        style: C,
        ownerState: R,
        cx: Xn,
        cy: Xn,
        r: (Xn - g) / 2,
        fill: "none",
        strokeWidth: g
      })
    })
  });
});
function t8(a) {
  return ha("MuiIconButton", a);
}
const H0 = aa("MuiIconButton", ["root", "disabled", "colorInherit", "colorPrimary", "colorSecondary", "colorError", "colorInfo", "colorSuccess", "colorWarning", "edgeStart", "edgeEnd", "sizeSmall", "sizeMedium", "sizeLarge", "loading", "loadingIndicator", "loadingWrapper"]), a8 = (a) => {
  const {
    classes: r,
    disabled: o,
    color: l,
    edge: u,
    size: f,
    loading: d
  } = a, p = {
    root: ["root", d && "loading", o && "disabled", l !== "default" && `color${Ee(l)}`, u && `edge${Ee(u)}`, `size${Ee(f)}`],
    loadingIndicator: ["loadingIndicator"],
    loadingWrapper: ["loadingWrapper"]
  };
  return Oa(p, t8, r);
}, n8 = it(Nd, {
  name: "MuiIconButton",
  slot: "Root",
  overridesResolver: (a, r) => {
    const {
      ownerState: o
    } = a;
    return [r.root, o.loading && r.loading, o.color !== "default" && r[`color${Ee(o.color)}`], o.edge && r[`edge${Ee(o.edge)}`], r[`size${Ee(o.size)}`]];
  }
})(Kt(({
  theme: a
}) => ({
  textAlign: "center",
  flex: "0 0 auto",
  fontSize: a.typography.pxToRem(24),
  padding: 8,
  borderRadius: "50%",
  color: (a.vars || a).palette.action.active,
  transition: a.transitions.create("background-color", {
    duration: a.transitions.duration.shortest
  }),
  variants: [{
    props: (r) => !r.disableRipple,
    style: {
      "--IconButton-hoverBg": a.vars ? `rgba(${a.vars.palette.action.activeChannel} / ${a.vars.palette.action.hoverOpacity})` : Ia(a.palette.action.active, a.palette.action.hoverOpacity),
      "&:hover": {
        backgroundColor: "var(--IconButton-hoverBg)",
        // Reset on touch devices, it doesn't add specificity
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      }
    }
  }, {
    props: {
      edge: "start"
    },
    style: {
      marginLeft: -12
    }
  }, {
    props: {
      edge: "start",
      size: "small"
    },
    style: {
      marginLeft: -3
    }
  }, {
    props: {
      edge: "end"
    },
    style: {
      marginRight: -12
    }
  }, {
    props: {
      edge: "end",
      size: "small"
    },
    style: {
      marginRight: -3
    }
  }]
})), Kt(({
  theme: a
}) => ({
  variants: [{
    props: {
      color: "inherit"
    },
    style: {
      color: "inherit"
    }
  }, ...Object.entries(a.palette).filter(kr()).map(([r]) => ({
    props: {
      color: r
    },
    style: {
      color: (a.vars || a).palette[r].main
    }
  })), ...Object.entries(a.palette).filter(kr()).map(([r]) => ({
    props: {
      color: r
    },
    style: {
      "--IconButton-hoverBg": a.vars ? `rgba(${(a.vars || a).palette[r].mainChannel} / ${a.vars.palette.action.hoverOpacity})` : Ia((a.vars || a).palette[r].main, a.palette.action.hoverOpacity)
    }
  })), {
    props: {
      size: "small"
    },
    style: {
      padding: 5,
      fontSize: a.typography.pxToRem(18)
    }
  }, {
    props: {
      size: "large"
    },
    style: {
      padding: 12,
      fontSize: a.typography.pxToRem(28)
    }
  }],
  [`&.${H0.disabled}`]: {
    backgroundColor: "transparent",
    color: (a.vars || a).palette.action.disabled
  },
  [`&.${H0.loading}`]: {
    color: "transparent"
  }
}))), r8 = it("span", {
  name: "MuiIconButton",
  slot: "LoadingIndicator",
  overridesResolver: (a, r) => r.loadingIndicator
})(({
  theme: a
}) => ({
  display: "none",
  position: "absolute",
  visibility: "visible",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  color: (a.vars || a).palette.action.disabled,
  variants: [{
    props: {
      loading: !0
    },
    style: {
      display: "flex"
    }
  }]
})), i8 = /* @__PURE__ */ S.forwardRef(function(r, o) {
  const l = ga({
    props: r,
    name: "MuiIconButton"
  }), {
    edge: u = !1,
    children: f,
    className: d,
    color: p = "default",
    disabled: h = !1,
    disableFocusRipple: g = !1,
    size: b = "medium",
    id: y,
    loading: w = null,
    loadingIndicator: R,
    ...E
  } = l, C = Rd(y), M = R ?? /* @__PURE__ */ T.jsx(S1, {
    "aria-labelledby": C,
    color: "inherit",
    size: 16
  }), B = {
    ...l,
    edge: u,
    color: p,
    disabled: h,
    disableFocusRipple: g,
    loading: w,
    loadingIndicator: M,
    size: b
  }, $ = a8(B);
  return /* @__PURE__ */ T.jsxs(n8, {
    id: w ? C : y,
    className: Ve($.root, d),
    centerRipple: !0,
    focusRipple: !g,
    disabled: h || w,
    ref: o,
    ...E,
    ownerState: B,
    children: [typeof w == "boolean" && // use plain HTML span to minimize the runtime overhead
    /* @__PURE__ */ T.jsx("span", {
      className: $.loadingWrapper,
      style: {
        display: "contents"
      },
      children: /* @__PURE__ */ T.jsx(r8, {
        className: $.loadingIndicator,
        ownerState: B,
        children: w && M
      })
    }), f]
  });
});
function o8(a) {
  return ha("MuiTypography", a);
}
aa("MuiTypography", ["root", "h1", "h2", "h3", "h4", "h5", "h6", "subtitle1", "subtitle2", "body1", "body2", "inherit", "button", "caption", "overline", "alignLeft", "alignRight", "alignCenter", "alignJustify", "noWrap", "gutterBottom", "paragraph"]);
const l8 = {
  primary: !0,
  secondary: !0,
  error: !0,
  info: !0,
  success: !0,
  warning: !0,
  textPrimary: !0,
  textSecondary: !0,
  textDisabled: !0
}, s8 = g6(), u8 = (a) => {
  const {
    align: r,
    gutterBottom: o,
    noWrap: l,
    paragraph: u,
    variant: f,
    classes: d
  } = a, p = {
    root: ["root", f, a.align !== "inherit" && `align${Ee(r)}`, o && "gutterBottom", l && "noWrap", u && "paragraph"]
  };
  return Oa(p, o8, d);
}, c8 = it("span", {
  name: "MuiTypography",
  slot: "Root",
  overridesResolver: (a, r) => {
    const {
      ownerState: o
    } = a;
    return [r.root, o.variant && r[o.variant], o.align !== "inherit" && r[`align${Ee(o.align)}`], o.noWrap && r.noWrap, o.gutterBottom && r.gutterBottom, o.paragraph && r.paragraph];
  }
})(Kt(({
  theme: a
}) => {
  var r;
  return {
    margin: 0,
    variants: [{
      props: {
        variant: "inherit"
      },
      style: {
        // Some elements, like <button> on Chrome have default font that doesn't inherit, reset this.
        font: "inherit",
        lineHeight: "inherit",
        letterSpacing: "inherit"
      }
    }, ...Object.entries(a.typography).filter(([o, l]) => o !== "inherit" && l && typeof l == "object").map(([o, l]) => ({
      props: {
        variant: o
      },
      style: l
    })), ...Object.entries(a.palette).filter(kr()).map(([o]) => ({
      props: {
        color: o
      },
      style: {
        color: (a.vars || a).palette[o].main
      }
    })), ...Object.entries(((r = a.palette) == null ? void 0 : r.text) || {}).filter(([, o]) => typeof o == "string").map(([o]) => ({
      props: {
        color: `text${Ee(o)}`
      },
      style: {
        color: (a.vars || a).palette.text[o]
      }
    })), {
      props: ({
        ownerState: o
      }) => o.align !== "inherit",
      style: {
        textAlign: "var(--Typography-textAlign)"
      }
    }, {
      props: ({
        ownerState: o
      }) => o.noWrap,
      style: {
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, {
      props: ({
        ownerState: o
      }) => o.gutterBottom,
      style: {
        marginBottom: "0.35em"
      }
    }, {
      props: ({
        ownerState: o
      }) => o.paragraph,
      style: {
        marginBottom: 16
      }
    }]
  };
})), $0 = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  subtitle1: "h6",
  subtitle2: "h6",
  body1: "p",
  body2: "p",
  inherit: "p"
}, f8 = /* @__PURE__ */ S.forwardRef(function(r, o) {
  const {
    color: l,
    ...u
  } = ga({
    props: r,
    name: "MuiTypography"
  }), f = !l8[l], d = s8({
    ...u,
    ...f && {
      color: l
    }
  }), {
    align: p = "inherit",
    className: h,
    component: g,
    gutterBottom: b = !1,
    noWrap: y = !1,
    paragraph: w = !1,
    variant: R = "body1",
    variantMapping: E = $0,
    ...C
  } = d, M = {
    ...d,
    align: p,
    color: l,
    className: h,
    component: g,
    gutterBottom: b,
    noWrap: y,
    paragraph: w,
    variant: R,
    variantMapping: E
  }, B = g || (w ? "p" : E[R] || $0[R]) || "span", $ = u8(M);
  return /* @__PURE__ */ T.jsx(c8, {
    as: B,
    ref: o,
    className: Ve($.root, h),
    ...C,
    ownerState: M,
    style: {
      ...p !== "inherit" && {
        "--Typography-textAlign": p
      },
      ...C.style
    }
  });
});
function d8(a) {
  return typeof a == "function" ? a() : a;
}
const p8 = /* @__PURE__ */ S.forwardRef(function(r, o) {
  const {
    children: l,
    container: u,
    disablePortal: f = !1
  } = r, [d, p] = S.useState(null), h = tr(/* @__PURE__ */ S.isValidElement(l) ? Qs(l) : null, o);
  if (Ri(() => {
    f || p(d8(u) || document.body);
  }, [u, f]), Ri(() => {
    if (d && !f)
      return y0(o, d), () => {
        y0(o, null);
      };
  }, [o, d, f]), f) {
    if (/* @__PURE__ */ S.isValidElement(l)) {
      const g = {
        ref: h
      };
      return /* @__PURE__ */ S.cloneElement(l, g);
    }
    return l;
  }
  return d && /* @__PURE__ */ Ry.createPortal(l, d);
}), m8 = {
  entering: {
    opacity: 1
  },
  entered: {
    opacity: 1
  }
}, h8 = /* @__PURE__ */ S.forwardRef(function(r, o) {
  const l = Zo(), u = {
    enter: l.transitions.duration.enteringScreen,
    exit: l.transitions.duration.leavingScreen
  }, {
    addEndListener: f,
    appear: d = !0,
    children: p,
    easing: h,
    in: g,
    onEnter: b,
    onEntered: y,
    onEntering: w,
    onExit: R,
    onExited: E,
    onExiting: C,
    style: M,
    timeout: B = u,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: $ = en,
    ...D
  } = r, j = S.useRef(null), z = tr(j, Qs(p), o), G = (ue) => (re) => {
    if (ue) {
      const N = j.current;
      re === void 0 ? ue(N) : ue(N, re);
    }
  }, H = G(w), J = G((ue, re) => {
    v1(ue);
    const N = Bs({
      style: M,
      timeout: B,
      easing: h
    }, {
      mode: "enter"
    });
    ue.style.webkitTransition = l.transitions.create("opacity", N), ue.style.transition = l.transitions.create("opacity", N), b && b(ue, re);
  }), te = G(y), x = G(C), K = G((ue) => {
    const re = Bs({
      style: M,
      timeout: B,
      easing: h
    }, {
      mode: "exit"
    });
    ue.style.webkitTransition = l.transitions.create("opacity", re), ue.style.transition = l.transitions.create("opacity", re), R && R(ue);
  }), ne = G(E), ee = (ue) => {
    f && f(j.current, ue);
  };
  return /* @__PURE__ */ T.jsx($, {
    appear: d,
    in: g,
    nodeRef: j,
    onEnter: J,
    onEntered: te,
    onEntering: H,
    onExit: K,
    onExited: ne,
    onExiting: x,
    addEndListener: ee,
    timeout: B,
    ...D,
    children: (ue, {
      ownerState: re,
      ...N
    }) => /* @__PURE__ */ S.cloneElement(p, {
      style: {
        opacity: 0,
        visibility: ue === "exited" && !g ? "hidden" : void 0,
        ...m8[ue],
        ...M,
        ...p.props.style
      },
      ref: z,
      ...N
    })
  });
});
function g8(a) {
  return ha("MuiBackdrop", a);
}
aa("MuiBackdrop", ["root", "invisible"]);
const y8 = (a) => {
  const {
    classes: r,
    invisible: o
  } = a;
  return Oa({
    root: ["root", o && "invisible"]
  }, g8, r);
}, b8 = it("div", {
  name: "MuiBackdrop",
  slot: "Root",
  overridesResolver: (a, r) => {
    const {
      ownerState: o
    } = a;
    return [r.root, o.invisible && r.invisible];
  }
})({
  position: "fixed",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  right: 0,
  bottom: 0,
  top: 0,
  left: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  WebkitTapHighlightColor: "transparent",
  variants: [{
    props: {
      invisible: !0
    },
    style: {
      backgroundColor: "transparent"
    }
  }]
}), v8 = /* @__PURE__ */ S.forwardRef(function(r, o) {
  const l = ga({
    props: r,
    name: "MuiBackdrop"
  }), {
    children: u,
    className: f,
    component: d = "div",
    invisible: p = !1,
    open: h,
    components: g = {},
    componentsProps: b = {},
    slotProps: y = {},
    slots: w = {},
    TransitionComponent: R,
    transitionDuration: E,
    ...C
  } = l, M = {
    ...l,
    component: d,
    invisible: p
  }, B = y8(M), $ = {
    transition: R,
    root: g.Root,
    ...w
  }, D = {
    ...b,
    ...y
  }, j = {
    slots: $,
    slotProps: D
  }, [z, G] = Xa("root", {
    elementType: b8,
    externalForwardedProps: j,
    className: Ve(B.root, f),
    ownerState: M
  }), [H, J] = Xa("transition", {
    elementType: h8,
    externalForwardedProps: j,
    ownerState: M
  });
  return /* @__PURE__ */ T.jsx(H, {
    in: h,
    timeout: E,
    ...C,
    ...J,
    children: /* @__PURE__ */ T.jsx(z, {
      "aria-hidden": !0,
      ...G,
      classes: B,
      ref: o,
      children: u
    })
  });
});
function S8(a) {
  const {
    badgeContent: r,
    invisible: o = !1,
    max: l = 99,
    showZero: u = !1
  } = a, f = n1({
    badgeContent: r,
    max: l
  });
  let d = o;
  o === !1 && r === 0 && !u && (d = !0);
  const {
    badgeContent: p,
    max: h = l
  } = d ? f : a, g = p && Number(p) > h ? `${h}+` : p;
  return {
    badgeContent: p,
    invisible: d,
    max: h,
    displayValue: g
  };
}
function x8(a) {
  return ha("MuiBadge", a);
}
const Qn = aa("MuiBadge", [
  "root",
  "badge",
  "dot",
  "standard",
  "anchorOriginTopRight",
  "anchorOriginBottomRight",
  "anchorOriginTopLeft",
  "anchorOriginBottomLeft",
  "invisible",
  "colorError",
  "colorInfo",
  "colorPrimary",
  "colorSecondary",
  "colorSuccess",
  "colorWarning",
  "overlapRectangular",
  "overlapCircular",
  // TODO: v6 remove the overlap value from these class keys
  "anchorOriginTopLeftCircular",
  "anchorOriginTopLeftRectangular",
  "anchorOriginTopRightCircular",
  "anchorOriginTopRightRectangular",
  "anchorOriginBottomLeftCircular",
  "anchorOriginBottomLeftRectangular",
  "anchorOriginBottomRightCircular",
  "anchorOriginBottomRightRectangular"
]), Df = 10, Nf = 4, C8 = (a) => {
  const {
    color: r,
    anchorOrigin: o,
    invisible: l,
    overlap: u,
    variant: f,
    classes: d = {}
  } = a, p = {
    root: ["root"],
    badge: ["badge", f, l && "invisible", `anchorOrigin${Ee(o.vertical)}${Ee(o.horizontal)}`, `anchorOrigin${Ee(o.vertical)}${Ee(o.horizontal)}${Ee(u)}`, `overlap${Ee(u)}`, r !== "default" && `color${Ee(r)}`]
  };
  return Oa(p, x8, d);
}, w8 = it("span", {
  name: "MuiBadge",
  slot: "Root",
  overridesResolver: (a, r) => r.root
})({
  position: "relative",
  display: "inline-flex",
  // For correct alignment with the text.
  verticalAlign: "middle",
  flexShrink: 0
}), E8 = it("span", {
  name: "MuiBadge",
  slot: "Badge",
  overridesResolver: (a, r) => {
    const {
      ownerState: o
    } = a;
    return [r.badge, r[o.variant], r[`anchorOrigin${Ee(o.anchorOrigin.vertical)}${Ee(o.anchorOrigin.horizontal)}${Ee(o.overlap)}`], o.color !== "default" && r[`color${Ee(o.color)}`], o.invisible && r.invisible];
  }
})(Kt(({
  theme: a
}) => ({
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "center",
  alignContent: "center",
  alignItems: "center",
  position: "absolute",
  boxSizing: "border-box",
  fontFamily: a.typography.fontFamily,
  fontWeight: a.typography.fontWeightMedium,
  fontSize: a.typography.pxToRem(12),
  minWidth: Df * 2,
  lineHeight: 1,
  padding: "0 6px",
  height: Df * 2,
  borderRadius: Df,
  zIndex: 1,
  // Render the badge on top of potential ripples.
  transition: a.transitions.create("transform", {
    easing: a.transitions.easing.easeInOut,
    duration: a.transitions.duration.enteringScreen
  }),
  variants: [...Object.entries(a.palette).filter(kr(["contrastText"])).map(([r]) => ({
    props: {
      color: r
    },
    style: {
      backgroundColor: (a.vars || a).palette[r].main,
      color: (a.vars || a).palette[r].contrastText
    }
  })), {
    props: {
      variant: "dot"
    },
    style: {
      borderRadius: Nf,
      height: Nf * 2,
      minWidth: Nf * 2,
      padding: 0
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "top" && r.anchorOrigin.horizontal === "right" && r.overlap === "rectangular",
    style: {
      top: 0,
      right: 0,
      transform: "scale(1) translate(50%, -50%)",
      transformOrigin: "100% 0%",
      [`&.${Qn.invisible}`]: {
        transform: "scale(0) translate(50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "bottom" && r.anchorOrigin.horizontal === "right" && r.overlap === "rectangular",
    style: {
      bottom: 0,
      right: 0,
      transform: "scale(1) translate(50%, 50%)",
      transformOrigin: "100% 100%",
      [`&.${Qn.invisible}`]: {
        transform: "scale(0) translate(50%, 50%)"
      }
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "top" && r.anchorOrigin.horizontal === "left" && r.overlap === "rectangular",
    style: {
      top: 0,
      left: 0,
      transform: "scale(1) translate(-50%, -50%)",
      transformOrigin: "0% 0%",
      [`&.${Qn.invisible}`]: {
        transform: "scale(0) translate(-50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "bottom" && r.anchorOrigin.horizontal === "left" && r.overlap === "rectangular",
    style: {
      bottom: 0,
      left: 0,
      transform: "scale(1) translate(-50%, 50%)",
      transformOrigin: "0% 100%",
      [`&.${Qn.invisible}`]: {
        transform: "scale(0) translate(-50%, 50%)"
      }
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "top" && r.anchorOrigin.horizontal === "right" && r.overlap === "circular",
    style: {
      top: "14%",
      right: "14%",
      transform: "scale(1) translate(50%, -50%)",
      transformOrigin: "100% 0%",
      [`&.${Qn.invisible}`]: {
        transform: "scale(0) translate(50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "bottom" && r.anchorOrigin.horizontal === "right" && r.overlap === "circular",
    style: {
      bottom: "14%",
      right: "14%",
      transform: "scale(1) translate(50%, 50%)",
      transformOrigin: "100% 100%",
      [`&.${Qn.invisible}`]: {
        transform: "scale(0) translate(50%, 50%)"
      }
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "top" && r.anchorOrigin.horizontal === "left" && r.overlap === "circular",
    style: {
      top: "14%",
      left: "14%",
      transform: "scale(1) translate(-50%, -50%)",
      transformOrigin: "0% 0%",
      [`&.${Qn.invisible}`]: {
        transform: "scale(0) translate(-50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchorOrigin.vertical === "bottom" && r.anchorOrigin.horizontal === "left" && r.overlap === "circular",
    style: {
      bottom: "14%",
      left: "14%",
      transform: "scale(1) translate(-50%, 50%)",
      transformOrigin: "0% 100%",
      [`&.${Qn.invisible}`]: {
        transform: "scale(0) translate(-50%, 50%)"
      }
    }
  }, {
    props: {
      invisible: !0
    },
    style: {
      transition: a.transitions.create("transform", {
        easing: a.transitions.easing.easeInOut,
        duration: a.transitions.duration.leavingScreen
      })
    }
  }]
})));
function G0(a) {
  return {
    vertical: (a == null ? void 0 : a.vertical) ?? "top",
    horizontal: (a == null ? void 0 : a.horizontal) ?? "right"
  };
}
const T8 = /* @__PURE__ */ S.forwardRef(function(r, o) {
  const l = ga({
    props: r,
    name: "MuiBadge"
  }), {
    anchorOrigin: u,
    className: f,
    classes: d,
    component: p,
    components: h = {},
    componentsProps: g = {},
    children: b,
    overlap: y = "rectangular",
    color: w = "default",
    invisible: R = !1,
    max: E = 99,
    badgeContent: C,
    slots: M,
    slotProps: B,
    showZero: $ = !1,
    variant: D = "standard",
    ...j
  } = l, {
    badgeContent: z,
    invisible: G,
    max: H,
    displayValue: J
  } = S8({
    max: E,
    invisible: R,
    badgeContent: C,
    showZero: $
  }), te = n1({
    anchorOrigin: G0(u),
    color: w,
    overlap: y,
    variant: D,
    badgeContent: C
  }), x = G || z == null && D !== "dot", {
    color: K = w,
    overlap: ne = y,
    anchorOrigin: ee,
    variant: ue = D
  } = x ? te : l, re = G0(ee), N = ue !== "dot" ? J : void 0, Q = {
    ...l,
    badgeContent: z,
    invisible: x,
    max: H,
    displayValue: N,
    showZero: $,
    anchorOrigin: re,
    color: K,
    overlap: ne,
    variant: ue
  }, ae = C8(Q), ce = {
    slots: {
      root: (M == null ? void 0 : M.root) ?? h.Root,
      badge: (M == null ? void 0 : M.badge) ?? h.Badge
    },
    slotProps: {
      root: (B == null ? void 0 : B.root) ?? g.root,
      badge: (B == null ? void 0 : B.badge) ?? g.badge
    }
  }, [Te, A] = Xa("root", {
    elementType: w8,
    externalForwardedProps: {
      ...ce,
      ...j
    },
    ownerState: Q,
    className: Ve(ae.root, f),
    ref: o,
    additionalProps: {
      as: p
    }
  }), [P, ie] = Xa("badge", {
    elementType: E8,
    externalForwardedProps: ce,
    ownerState: Q,
    className: ae.badge
  });
  return /* @__PURE__ */ T.jsxs(Te, {
    ...A,
    children: [b, /* @__PURE__ */ T.jsx(P, {
      ...ie,
      children: N
    })]
  });
}), R8 = aa("MuiBox", ["root"]), A8 = Ho(), Y0 = M4({
  themeId: Qa,
  defaultTheme: A8,
  defaultClassName: R8.root,
  generateClassName: Xy.generate
});
function k8(a) {
  return ha("MuiButton", a);
}
const xr = aa("MuiButton", ["root", "text", "textInherit", "textPrimary", "textSecondary", "textSuccess", "textError", "textInfo", "textWarning", "outlined", "outlinedInherit", "outlinedPrimary", "outlinedSecondary", "outlinedSuccess", "outlinedError", "outlinedInfo", "outlinedWarning", "contained", "containedInherit", "containedPrimary", "containedSecondary", "containedSuccess", "containedError", "containedInfo", "containedWarning", "disableElevation", "focusVisible", "disabled", "colorInherit", "colorPrimary", "colorSecondary", "colorSuccess", "colorError", "colorInfo", "colorWarning", "textSizeSmall", "textSizeMedium", "textSizeLarge", "outlinedSizeSmall", "outlinedSizeMedium", "outlinedSizeLarge", "containedSizeSmall", "containedSizeMedium", "containedSizeLarge", "sizeMedium", "sizeSmall", "sizeLarge", "fullWidth", "startIcon", "endIcon", "icon", "iconSizeSmall", "iconSizeMedium", "iconSizeLarge", "loading", "loadingWrapper", "loadingIconPlaceholder", "loadingIndicator", "loadingPositionCenter", "loadingPositionStart", "loadingPositionEnd"]), M8 = /* @__PURE__ */ S.createContext({}), z8 = /* @__PURE__ */ S.createContext(void 0), O8 = (a) => {
  const {
    color: r,
    disableElevation: o,
    fullWidth: l,
    size: u,
    variant: f,
    loading: d,
    loadingPosition: p,
    classes: h
  } = a, g = {
    root: ["root", d && "loading", f, `${f}${Ee(r)}`, `size${Ee(u)}`, `${f}Size${Ee(u)}`, `color${Ee(r)}`, o && "disableElevation", l && "fullWidth", d && `loadingPosition${Ee(p)}`],
    startIcon: ["icon", "startIcon", `iconSize${Ee(u)}`],
    endIcon: ["icon", "endIcon", `iconSize${Ee(u)}`],
    loadingIndicator: ["loadingIndicator"],
    loadingWrapper: ["loadingWrapper"]
  }, b = Oa(g, k8, h);
  return {
    ...h,
    // forward the focused, disabled, etc. classes to the ButtonBase
    ...b
  };
}, x1 = [{
  props: {
    size: "small"
  },
  style: {
    "& > *:nth-of-type(1)": {
      fontSize: 18
    }
  }
}, {
  props: {
    size: "medium"
  },
  style: {
    "& > *:nth-of-type(1)": {
      fontSize: 20
    }
  }
}, {
  props: {
    size: "large"
  },
  style: {
    "& > *:nth-of-type(1)": {
      fontSize: 22
    }
  }
}], B8 = it(Nd, {
  shouldForwardProp: (a) => Zs(a) || a === "classes",
  name: "MuiButton",
  slot: "Root",
  overridesResolver: (a, r) => {
    const {
      ownerState: o
    } = a;
    return [r.root, r[o.variant], r[`${o.variant}${Ee(o.color)}`], r[`size${Ee(o.size)}`], r[`${o.variant}Size${Ee(o.size)}`], o.color === "inherit" && r.colorInherit, o.disableElevation && r.disableElevation, o.fullWidth && r.fullWidth, o.loading && r.loading];
  }
})(Kt(({
  theme: a
}) => {
  const r = a.palette.mode === "light" ? a.palette.grey[300] : a.palette.grey[800], o = a.palette.mode === "light" ? a.palette.grey.A100 : a.palette.grey[700];
  return {
    ...a.typography.button,
    minWidth: 64,
    padding: "6px 16px",
    border: 0,
    borderRadius: (a.vars || a).shape.borderRadius,
    transition: a.transitions.create(["background-color", "box-shadow", "border-color", "color"], {
      duration: a.transitions.duration.short
    }),
    "&:hover": {
      textDecoration: "none"
    },
    [`&.${xr.disabled}`]: {
      color: (a.vars || a).palette.action.disabled
    },
    variants: [{
      props: {
        variant: "contained"
      },
      style: {
        color: "var(--variant-containedColor)",
        backgroundColor: "var(--variant-containedBg)",
        boxShadow: (a.vars || a).shadows[2],
        "&:hover": {
          boxShadow: (a.vars || a).shadows[4],
          // Reset on touch devices, it doesn't add specificity
          "@media (hover: none)": {
            boxShadow: (a.vars || a).shadows[2]
          }
        },
        "&:active": {
          boxShadow: (a.vars || a).shadows[8]
        },
        [`&.${xr.focusVisible}`]: {
          boxShadow: (a.vars || a).shadows[6]
        },
        [`&.${xr.disabled}`]: {
          color: (a.vars || a).palette.action.disabled,
          boxShadow: (a.vars || a).shadows[0],
          backgroundColor: (a.vars || a).palette.action.disabledBackground
        }
      }
    }, {
      props: {
        variant: "outlined"
      },
      style: {
        padding: "5px 15px",
        border: "1px solid currentColor",
        borderColor: "var(--variant-outlinedBorder, currentColor)",
        backgroundColor: "var(--variant-outlinedBg)",
        color: "var(--variant-outlinedColor)",
        [`&.${xr.disabled}`]: {
          border: `1px solid ${(a.vars || a).palette.action.disabledBackground}`
        }
      }
    }, {
      props: {
        variant: "text"
      },
      style: {
        padding: "6px 8px",
        color: "var(--variant-textColor)",
        backgroundColor: "var(--variant-textBg)"
      }
    }, ...Object.entries(a.palette).filter(kr()).map(([l]) => ({
      props: {
        color: l
      },
      style: {
        "--variant-textColor": (a.vars || a).palette[l].main,
        "--variant-outlinedColor": (a.vars || a).palette[l].main,
        "--variant-outlinedBorder": a.vars ? `rgba(${a.vars.palette[l].mainChannel} / 0.5)` : Ia(a.palette[l].main, 0.5),
        "--variant-containedColor": (a.vars || a).palette[l].contrastText,
        "--variant-containedBg": (a.vars || a).palette[l].main,
        "@media (hover: hover)": {
          "&:hover": {
            "--variant-containedBg": (a.vars || a).palette[l].dark,
            "--variant-textBg": a.vars ? `rgba(${a.vars.palette[l].mainChannel} / ${a.vars.palette.action.hoverOpacity})` : Ia(a.palette[l].main, a.palette.action.hoverOpacity),
            "--variant-outlinedBorder": (a.vars || a).palette[l].main,
            "--variant-outlinedBg": a.vars ? `rgba(${a.vars.palette[l].mainChannel} / ${a.vars.palette.action.hoverOpacity})` : Ia(a.palette[l].main, a.palette.action.hoverOpacity)
          }
        }
      }
    })), {
      props: {
        color: "inherit"
      },
      style: {
        color: "inherit",
        borderColor: "currentColor",
        "--variant-containedBg": a.vars ? a.vars.palette.Button.inheritContainedBg : r,
        "@media (hover: hover)": {
          "&:hover": {
            "--variant-containedBg": a.vars ? a.vars.palette.Button.inheritContainedHoverBg : o,
            "--variant-textBg": a.vars ? `rgba(${a.vars.palette.text.primaryChannel} / ${a.vars.palette.action.hoverOpacity})` : Ia(a.palette.text.primary, a.palette.action.hoverOpacity),
            "--variant-outlinedBg": a.vars ? `rgba(${a.vars.palette.text.primaryChannel} / ${a.vars.palette.action.hoverOpacity})` : Ia(a.palette.text.primary, a.palette.action.hoverOpacity)
          }
        }
      }
    }, {
      props: {
        size: "small",
        variant: "text"
      },
      style: {
        padding: "4px 5px",
        fontSize: a.typography.pxToRem(13)
      }
    }, {
      props: {
        size: "large",
        variant: "text"
      },
      style: {
        padding: "8px 11px",
        fontSize: a.typography.pxToRem(15)
      }
    }, {
      props: {
        size: "small",
        variant: "outlined"
      },
      style: {
        padding: "3px 9px",
        fontSize: a.typography.pxToRem(13)
      }
    }, {
      props: {
        size: "large",
        variant: "outlined"
      },
      style: {
        padding: "7px 21px",
        fontSize: a.typography.pxToRem(15)
      }
    }, {
      props: {
        size: "small",
        variant: "contained"
      },
      style: {
        padding: "4px 10px",
        fontSize: a.typography.pxToRem(13)
      }
    }, {
      props: {
        size: "large",
        variant: "contained"
      },
      style: {
        padding: "8px 22px",
        fontSize: a.typography.pxToRem(15)
      }
    }, {
      props: {
        disableElevation: !0
      },
      style: {
        boxShadow: "none",
        "&:hover": {
          boxShadow: "none"
        },
        [`&.${xr.focusVisible}`]: {
          boxShadow: "none"
        },
        "&:active": {
          boxShadow: "none"
        },
        [`&.${xr.disabled}`]: {
          boxShadow: "none"
        }
      }
    }, {
      props: {
        fullWidth: !0
      },
      style: {
        width: "100%"
      }
    }, {
      props: {
        loadingPosition: "center"
      },
      style: {
        transition: a.transitions.create(["background-color", "box-shadow", "border-color"], {
          duration: a.transitions.duration.short
        }),
        [`&.${xr.loading}`]: {
          color: "transparent"
        }
      }
    }]
  };
})), D8 = it("span", {
  name: "MuiButton",
  slot: "StartIcon",
  overridesResolver: (a, r) => {
    const {
      ownerState: o
    } = a;
    return [r.startIcon, o.loading && r.startIconLoadingStart, r[`iconSize${Ee(o.size)}`]];
  }
})(({
  theme: a
}) => ({
  display: "inherit",
  marginRight: 8,
  marginLeft: -4,
  variants: [{
    props: {
      size: "small"
    },
    style: {
      marginLeft: -2
    }
  }, {
    props: {
      loadingPosition: "start",
      loading: !0
    },
    style: {
      transition: a.transitions.create(["opacity"], {
        duration: a.transitions.duration.short
      }),
      opacity: 0
    }
  }, {
    props: {
      loadingPosition: "start",
      loading: !0,
      fullWidth: !0
    },
    style: {
      marginRight: -8
    }
  }, ...x1]
})), N8 = it("span", {
  name: "MuiButton",
  slot: "EndIcon",
  overridesResolver: (a, r) => {
    const {
      ownerState: o
    } = a;
    return [r.endIcon, o.loading && r.endIconLoadingEnd, r[`iconSize${Ee(o.size)}`]];
  }
})(({
  theme: a
}) => ({
  display: "inherit",
  marginRight: -4,
  marginLeft: 8,
  variants: [{
    props: {
      size: "small"
    },
    style: {
      marginRight: -2
    }
  }, {
    props: {
      loadingPosition: "end",
      loading: !0
    },
    style: {
      transition: a.transitions.create(["opacity"], {
        duration: a.transitions.duration.short
      }),
      opacity: 0
    }
  }, {
    props: {
      loadingPosition: "end",
      loading: !0,
      fullWidth: !0
    },
    style: {
      marginLeft: -8
    }
  }, ...x1]
})), _8 = it("span", {
  name: "MuiButton",
  slot: "LoadingIndicator",
  overridesResolver: (a, r) => r.loadingIndicator
})(({
  theme: a
}) => ({
  display: "none",
  position: "absolute",
  visibility: "visible",
  variants: [{
    props: {
      loading: !0
    },
    style: {
      display: "flex"
    }
  }, {
    props: {
      loadingPosition: "start"
    },
    style: {
      left: 14
    }
  }, {
    props: {
      loadingPosition: "start",
      size: "small"
    },
    style: {
      left: 10
    }
  }, {
    props: {
      variant: "text",
      loadingPosition: "start"
    },
    style: {
      left: 6
    }
  }, {
    props: {
      loadingPosition: "center"
    },
    style: {
      left: "50%",
      transform: "translate(-50%)",
      color: (a.vars || a).palette.action.disabled
    }
  }, {
    props: {
      loadingPosition: "end"
    },
    style: {
      right: 14
    }
  }, {
    props: {
      loadingPosition: "end",
      size: "small"
    },
    style: {
      right: 10
    }
  }, {
    props: {
      variant: "text",
      loadingPosition: "end"
    },
    style: {
      right: 6
    }
  }, {
    props: {
      loadingPosition: "start",
      fullWidth: !0
    },
    style: {
      position: "relative",
      left: -10
    }
  }, {
    props: {
      loadingPosition: "end",
      fullWidth: !0
    },
    style: {
      position: "relative",
      right: -10
    }
  }]
})), P0 = it("span", {
  name: "MuiButton",
  slot: "LoadingIconPlaceholder",
  overridesResolver: (a, r) => r.loadingIconPlaceholder
})({
  display: "inline-block",
  width: "1em",
  height: "1em"
}), gs = /* @__PURE__ */ S.forwardRef(function(r, o) {
  const l = S.useContext(M8), u = S.useContext(z8), f = qo(l, r), d = ga({
    props: f,
    name: "MuiButton"
  }), {
    children: p,
    color: h = "primary",
    component: g = "button",
    className: b,
    disabled: y = !1,
    disableElevation: w = !1,
    disableFocusRipple: R = !1,
    endIcon: E,
    focusVisibleClassName: C,
    fullWidth: M = !1,
    id: B,
    loading: $ = null,
    loadingIndicator: D,
    loadingPosition: j = "center",
    size: z = "medium",
    startIcon: G,
    type: H,
    variant: J = "text",
    ...te
  } = d, x = Rd(B), K = D ?? /* @__PURE__ */ T.jsx(S1, {
    "aria-labelledby": x,
    color: "inherit",
    size: 16
  }), ne = {
    ...d,
    color: h,
    component: g,
    disabled: y,
    disableElevation: w,
    disableFocusRipple: R,
    fullWidth: M,
    loading: $,
    loadingIndicator: K,
    loadingPosition: j,
    size: z,
    type: H,
    variant: J
  }, ee = O8(ne), ue = (G || $ && j === "start") && /* @__PURE__ */ T.jsx(D8, {
    className: ee.startIcon,
    ownerState: ne,
    children: G || /* @__PURE__ */ T.jsx(P0, {
      className: ee.loadingIconPlaceholder,
      ownerState: ne
    })
  }), re = (E || $ && j === "end") && /* @__PURE__ */ T.jsx(N8, {
    className: ee.endIcon,
    ownerState: ne,
    children: E || /* @__PURE__ */ T.jsx(P0, {
      className: ee.loadingIconPlaceholder,
      ownerState: ne
    })
  }), N = u || "", Q = typeof $ == "boolean" ? (
    // use plain HTML span to minimize the runtime overhead
    /* @__PURE__ */ T.jsx("span", {
      className: ee.loadingWrapper,
      style: {
        display: "contents"
      },
      children: $ && /* @__PURE__ */ T.jsx(_8, {
        className: ee.loadingIndicator,
        ownerState: ne,
        children: K
      })
    })
  ) : null;
  return /* @__PURE__ */ T.jsxs(B8, {
    ownerState: ne,
    className: Ve(l.className, ee.root, b, N),
    component: g,
    disabled: y || $,
    focusRipple: !R,
    focusVisibleClassName: Ve(ee.focusVisible, C),
    ref: o,
    type: H,
    id: $ ? x : B,
    ...te,
    classes: ee,
    children: [ue, j !== "end" && Q, p, j === "end" && Q, re]
  });
});
function j8(a) {
  const r = Ar(a);
  return r.body === a ? Ai(a).innerWidth > r.documentElement.clientWidth : a.scrollHeight > a.clientHeight;
}
function Do(a, r) {
  r ? a.setAttribute("aria-hidden", "true") : a.removeAttribute("aria-hidden");
}
function V0(a) {
  return parseInt(Ai(a).getComputedStyle(a).paddingRight, 10) || 0;
}
function L8(a) {
  const o = ["TEMPLATE", "SCRIPT", "STYLE", "LINK", "MAP", "META", "NOSCRIPT", "PICTURE", "COL", "COLGROUP", "PARAM", "SLOT", "SOURCE", "TRACK"].includes(a.tagName), l = a.tagName === "INPUT" && a.getAttribute("type") === "hidden";
  return o || l;
}
function K0(a, r, o, l, u) {
  const f = [r, o, ...l];
  [].forEach.call(a.children, (d) => {
    const p = !f.includes(d), h = !L8(d);
    p && h && Do(d, u);
  });
}
function _f(a, r) {
  let o = -1;
  return a.some((l, u) => r(l) ? (o = u, !0) : !1), o;
}
function q8(a, r) {
  const o = [], l = a.container;
  if (!r.disableScrollLock) {
    if (j8(l)) {
      const d = ex(Ai(l));
      o.push({
        value: l.style.paddingRight,
        property: "padding-right",
        el: l
      }), l.style.paddingRight = `${V0(l) + d}px`;
      const p = Ar(l).querySelectorAll(".mui-fixed");
      [].forEach.call(p, (h) => {
        o.push({
          value: h.style.paddingRight,
          property: "padding-right",
          el: h
        }), h.style.paddingRight = `${V0(h) + d}px`;
      });
    }
    let f;
    if (l.parentNode instanceof DocumentFragment)
      f = Ar(l).body;
    else {
      const d = l.parentElement, p = Ai(l);
      f = (d == null ? void 0 : d.nodeName) === "HTML" && p.getComputedStyle(d).overflowY === "scroll" ? d : l;
    }
    o.push({
      value: f.style.overflow,
      property: "overflow",
      el: f
    }, {
      value: f.style.overflowX,
      property: "overflow-x",
      el: f
    }, {
      value: f.style.overflowY,
      property: "overflow-y",
      el: f
    }), f.style.overflow = "hidden";
  }
  return () => {
    o.forEach(({
      value: f,
      el: d,
      property: p
    }) => {
      f ? d.style.setProperty(p, f) : d.style.removeProperty(p);
    });
  };
}
function U8(a) {
  const r = [];
  return [].forEach.call(a.children, (o) => {
    o.getAttribute("aria-hidden") === "true" && r.push(o);
  }), r;
}
class H8 {
  constructor() {
    this.modals = [], this.containers = [];
  }
  add(r, o) {
    let l = this.modals.indexOf(r);
    if (l !== -1)
      return l;
    l = this.modals.length, this.modals.push(r), r.modalRef && Do(r.modalRef, !1);
    const u = U8(o);
    K0(o, r.mount, r.modalRef, u, !0);
    const f = _f(this.containers, (d) => d.container === o);
    return f !== -1 ? (this.containers[f].modals.push(r), l) : (this.containers.push({
      modals: [r],
      container: o,
      restore: null,
      hiddenSiblings: u
    }), l);
  }
  mount(r, o) {
    const l = _f(this.containers, (f) => f.modals.includes(r)), u = this.containers[l];
    u.restore || (u.restore = q8(u, o));
  }
  remove(r, o = !0) {
    const l = this.modals.indexOf(r);
    if (l === -1)
      return l;
    const u = _f(this.containers, (d) => d.modals.includes(r)), f = this.containers[u];
    if (f.modals.splice(f.modals.indexOf(r), 1), this.modals.splice(l, 1), f.modals.length === 0)
      f.restore && f.restore(), r.modalRef && Do(r.modalRef, o), K0(f.container, r.mount, r.modalRef, f.hiddenSiblings, !1), this.containers.splice(u, 1);
    else {
      const d = f.modals[f.modals.length - 1];
      d.modalRef && Do(d.modalRef, !1);
    }
    return l;
  }
  isTopModal(r) {
    return this.modals.length > 0 && this.modals[this.modals.length - 1] === r;
  }
}
const $8 = ["input", "select", "textarea", "a[href]", "button", "[tabindex]", "audio[controls]", "video[controls]", '[contenteditable]:not([contenteditable="false"])'].join(",");
function G8(a) {
  const r = parseInt(a.getAttribute("tabindex") || "", 10);
  return Number.isNaN(r) ? a.contentEditable === "true" || (a.nodeName === "AUDIO" || a.nodeName === "VIDEO" || a.nodeName === "DETAILS") && a.getAttribute("tabindex") === null ? 0 : a.tabIndex : r;
}
function Y8(a) {
  if (a.tagName !== "INPUT" || a.type !== "radio" || !a.name)
    return !1;
  const r = (l) => a.ownerDocument.querySelector(`input[type="radio"]${l}`);
  let o = r(`[name="${a.name}"]:checked`);
  return o || (o = r(`[name="${a.name}"]`)), o !== a;
}
function P8(a) {
  return !(a.disabled || a.tagName === "INPUT" && a.type === "hidden" || Y8(a));
}
function V8(a) {
  const r = [], o = [];
  return Array.from(a.querySelectorAll($8)).forEach((l, u) => {
    const f = G8(l);
    f === -1 || !P8(l) || (f === 0 ? r.push(l) : o.push({
      documentOrder: u,
      tabIndex: f,
      node: l
    }));
  }), o.sort((l, u) => l.tabIndex === u.tabIndex ? l.documentOrder - u.documentOrder : l.tabIndex - u.tabIndex).map((l) => l.node).concat(r);
}
function K8() {
  return !0;
}
function F8(a) {
  const {
    children: r,
    disableAutoFocus: o = !1,
    disableEnforceFocus: l = !1,
    disableRestoreFocus: u = !1,
    getTabbable: f = V8,
    isEnabled: d = K8,
    open: p
  } = a, h = S.useRef(!1), g = S.useRef(null), b = S.useRef(null), y = S.useRef(null), w = S.useRef(null), R = S.useRef(!1), E = S.useRef(null), C = tr(Qs(r), E), M = S.useRef(null);
  S.useEffect(() => {
    !p || !E.current || (R.current = !o);
  }, [o, p]), S.useEffect(() => {
    if (!p || !E.current)
      return;
    const D = Ar(E.current);
    return E.current.contains(D.activeElement) || (E.current.hasAttribute("tabIndex") || E.current.setAttribute("tabIndex", "-1"), R.current && E.current.focus()), () => {
      u || (y.current && y.current.focus && (h.current = !0, y.current.focus()), y.current = null);
    };
  }, [p]), S.useEffect(() => {
    if (!p || !E.current)
      return;
    const D = Ar(E.current), j = (H) => {
      M.current = H, !(l || !d() || H.key !== "Tab") && D.activeElement === E.current && H.shiftKey && (h.current = !0, b.current && b.current.focus());
    }, z = () => {
      var te, x;
      const H = E.current;
      if (H === null)
        return;
      if (!D.hasFocus() || !d() || h.current) {
        h.current = !1;
        return;
      }
      if (H.contains(D.activeElement) || l && D.activeElement !== g.current && D.activeElement !== b.current)
        return;
      if (D.activeElement !== w.current)
        w.current = null;
      else if (w.current !== null)
        return;
      if (!R.current)
        return;
      let J = [];
      if ((D.activeElement === g.current || D.activeElement === b.current) && (J = f(E.current)), J.length > 0) {
        const K = !!((te = M.current) != null && te.shiftKey && ((x = M.current) == null ? void 0 : x.key) === "Tab"), ne = J[0], ee = J[J.length - 1];
        typeof ne != "string" && typeof ee != "string" && (K ? ee.focus() : ne.focus());
      } else
        H.focus();
    };
    D.addEventListener("focusin", z), D.addEventListener("keydown", j, !0);
    const G = setInterval(() => {
      D.activeElement && D.activeElement.tagName === "BODY" && z();
    }, 50);
    return () => {
      clearInterval(G), D.removeEventListener("focusin", z), D.removeEventListener("keydown", j, !0);
    };
  }, [o, l, u, d, p, f]);
  const B = (D) => {
    y.current === null && (y.current = D.relatedTarget), R.current = !0, w.current = D.target;
    const j = r.props.onFocus;
    j && j(D);
  }, $ = (D) => {
    y.current === null && (y.current = D.relatedTarget), R.current = !0;
  };
  return /* @__PURE__ */ T.jsxs(S.Fragment, {
    children: [/* @__PURE__ */ T.jsx("div", {
      tabIndex: p ? 0 : -1,
      onFocus: $,
      ref: g,
      "data-testid": "sentinelStart"
    }), /* @__PURE__ */ S.cloneElement(r, {
      ref: C,
      onFocus: B
    }), /* @__PURE__ */ T.jsx("div", {
      tabIndex: p ? 0 : -1,
      onFocus: $,
      ref: b,
      "data-testid": "sentinelEnd"
    })]
  });
}
function I8(a) {
  return typeof a == "function" ? a() : a;
}
function X8(a) {
  return a ? a.props.hasOwnProperty("in") : !1;
}
const F0 = () => {
}, ys = new H8();
function Q8(a) {
  const {
    container: r,
    disableEscapeKeyDown: o = !1,
    disableScrollLock: l = !1,
    closeAfterTransition: u = !1,
    onTransitionEnter: f,
    onTransitionExited: d,
    children: p,
    onClose: h,
    open: g,
    rootRef: b
  } = a, y = S.useRef({}), w = S.useRef(null), R = S.useRef(null), E = tr(R, b), [C, M] = S.useState(!g), B = X8(p);
  let $ = !0;
  (a["aria-hidden"] === "false" || a["aria-hidden"] === !1) && ($ = !1);
  const D = () => Ar(w.current), j = () => (y.current.modalRef = R.current, y.current.mount = w.current, y.current), z = () => {
    ys.mount(j(), {
      disableScrollLock: l
    }), R.current && (R.current.scrollTop = 0);
  }, G = Ei(() => {
    const re = I8(r) || D().body;
    ys.add(j(), re), R.current && z();
  }), H = () => ys.isTopModal(j()), J = Ei((re) => {
    w.current = re, re && (g && H() ? z() : R.current && Do(R.current, $));
  }), te = S.useCallback(() => {
    ys.remove(j(), $);
  }, [$]);
  S.useEffect(() => () => {
    te();
  }, [te]), S.useEffect(() => {
    g ? G() : (!B || !u) && te();
  }, [g, te, B, u, G]);
  const x = (re) => (N) => {
    var Q;
    (Q = re.onKeyDown) == null || Q.call(re, N), !(N.key !== "Escape" || N.which === 229 || // Wait until IME is settled.
    !H()) && (o || (N.stopPropagation(), h && h(N, "escapeKeyDown")));
  }, K = (re) => (N) => {
    var Q;
    (Q = re.onClick) == null || Q.call(re, N), N.target === N.currentTarget && h && h(N, "backdropClick");
  };
  return {
    getRootProps: (re = {}) => {
      const N = r1(a);
      delete N.onTransitionEnter, delete N.onTransitionExited;
      const Q = {
        ...N,
        ...re
      };
      return {
        /*
         * Marking an element with the role presentation indicates to assistive technology
         * that this element should be ignored; it exists to support the web application and
         * is not meant for humans to interact with directly.
         * https://github.com/evcohen/eslint-plugin-jsx-a11y/blob/master/docs/rules/no-static-element-interactions.md
         */
        role: "presentation",
        ...Q,
        onKeyDown: x(Q),
        ref: E
      };
    },
    getBackdropProps: (re = {}) => {
      const N = re;
      return {
        "aria-hidden": !0,
        ...N,
        onClick: K(N),
        open: g
      };
    },
    getTransitionProps: () => {
      const re = () => {
        M(!1), f && f();
      }, N = () => {
        M(!0), d && d(), u && te();
      };
      return {
        onEnter: g0(re, (p == null ? void 0 : p.props.onEnter) ?? F0),
        onExited: g0(N, (p == null ? void 0 : p.props.onExited) ?? F0)
      };
    },
    rootRef: E,
    portalRef: J,
    isTopModal: H,
    exited: C,
    hasTransition: B
  };
}
function Z8(a) {
  return ha("MuiModal", a);
}
aa("MuiModal", ["root", "hidden", "backdrop"]);
const W8 = (a) => {
  const {
    open: r,
    exited: o,
    classes: l
  } = a;
  return Oa({
    root: ["root", !r && o && "hidden"],
    backdrop: ["backdrop"]
  }, Z8, l);
}, J8 = it("div", {
  name: "MuiModal",
  slot: "Root",
  overridesResolver: (a, r) => {
    const {
      ownerState: o
    } = a;
    return [r.root, !o.open && o.exited && r.hidden];
  }
})(Kt(({
  theme: a
}) => ({
  position: "fixed",
  zIndex: (a.vars || a).zIndex.modal,
  right: 0,
  bottom: 0,
  top: 0,
  left: 0,
  variants: [{
    props: ({
      ownerState: r
    }) => !r.open && r.exited,
    style: {
      visibility: "hidden"
    }
  }]
}))), e3 = it(v8, {
  name: "MuiModal",
  slot: "Backdrop",
  overridesResolver: (a, r) => r.backdrop
})({
  zIndex: -1
}), t3 = /* @__PURE__ */ S.forwardRef(function(r, o) {
  const l = ga({
    name: "MuiModal",
    props: r
  }), {
    BackdropComponent: u = e3,
    BackdropProps: f,
    classes: d,
    className: p,
    closeAfterTransition: h = !1,
    children: g,
    container: b,
    component: y,
    components: w = {},
    componentsProps: R = {},
    disableAutoFocus: E = !1,
    disableEnforceFocus: C = !1,
    disableEscapeKeyDown: M = !1,
    disablePortal: B = !1,
    disableRestoreFocus: $ = !1,
    disableScrollLock: D = !1,
    hideBackdrop: j = !1,
    keepMounted: z = !1,
    onBackdropClick: G,
    onClose: H,
    onTransitionEnter: J,
    onTransitionExited: te,
    open: x,
    slotProps: K = {},
    slots: ne = {},
    // eslint-disable-next-line react/prop-types
    theme: ee,
    ...ue
  } = l, re = {
    ...l,
    closeAfterTransition: h,
    disableAutoFocus: E,
    disableEnforceFocus: C,
    disableEscapeKeyDown: M,
    disablePortal: B,
    disableRestoreFocus: $,
    disableScrollLock: D,
    hideBackdrop: j,
    keepMounted: z
  }, {
    getRootProps: N,
    getBackdropProps: Q,
    getTransitionProps: ae,
    portalRef: ce,
    isTopModal: Te,
    exited: A,
    hasTransition: P
  } = Q8({
    ...re,
    rootRef: o
  }), ie = {
    ...re,
    exited: A
  }, oe = W8(ie), be = {};
  if (g.props.tabIndex === void 0 && (be.tabIndex = "-1"), P) {
    const {
      onEnter: Ct,
      onExited: Ht
    } = ae();
    be.onEnter = Ct, be.onExited = Ht;
  }
  const xe = {
    slots: {
      root: w.Root,
      backdrop: w.Backdrop,
      ...ne
    },
    slotProps: {
      ...R,
      ...K
    }
  }, [Me, ot] = Xa("root", {
    ref: o,
    elementType: J8,
    externalForwardedProps: {
      ...xe,
      ...ue,
      component: y
    },
    getSlotProps: N,
    ownerState: ie,
    className: Ve(p, oe == null ? void 0 : oe.root, !ie.open && ie.exited && (oe == null ? void 0 : oe.hidden))
  }), [Fe, na] = Xa("backdrop", {
    ref: f == null ? void 0 : f.ref,
    elementType: u,
    externalForwardedProps: xe,
    shouldForwardComponentProp: !0,
    additionalProps: f,
    getSlotProps: (Ct) => Q({
      ...Ct,
      onClick: (Ht) => {
        G && G(Ht), Ct != null && Ct.onClick && Ct.onClick(Ht);
      }
    }),
    className: Ve(f == null ? void 0 : f.className, oe == null ? void 0 : oe.backdrop),
    ownerState: ie
  });
  return !z && !x && (!P || A) ? null : /* @__PURE__ */ T.jsx(p8, {
    ref: ce,
    container: b,
    disablePortal: B,
    children: /* @__PURE__ */ T.jsxs(Me, {
      ...ot,
      children: [!j && u ? /* @__PURE__ */ T.jsx(Fe, {
        ...na
      }) : null, /* @__PURE__ */ T.jsx(F8, {
        disableEnforceFocus: C,
        disableAutoFocus: E,
        disableRestoreFocus: $,
        isEnabled: Te,
        open: x,
        children: /* @__PURE__ */ S.cloneElement(g, be)
      })]
    })
  });
});
function a3(a, r, o) {
  const l = r.getBoundingClientRect(), u = o && o.getBoundingClientRect(), f = Ai(r);
  let d;
  if (r.fakeTransform)
    d = r.fakeTransform;
  else {
    const g = f.getComputedStyle(r);
    d = g.getPropertyValue("-webkit-transform") || g.getPropertyValue("transform");
  }
  let p = 0, h = 0;
  if (d && d !== "none" && typeof d == "string") {
    const g = d.split("(")[1].split(")")[0].split(",");
    p = parseInt(g[4], 10), h = parseInt(g[5], 10);
  }
  return a === "left" ? u ? `translateX(${u.right + p - l.left}px)` : `translateX(${f.innerWidth + p - l.left}px)` : a === "right" ? u ? `translateX(-${l.right - u.left - p}px)` : `translateX(-${l.left + l.width - p}px)` : a === "up" ? u ? `translateY(${u.bottom + h - l.top}px)` : `translateY(${f.innerHeight + h - l.top}px)` : u ? `translateY(-${l.top - u.top + l.height - h}px)` : `translateY(-${l.top + l.height - h}px)`;
}
function n3(a) {
  return typeof a == "function" ? a() : a;
}
function bs(a, r, o) {
  const l = n3(o), u = a3(a, r, l);
  u && (r.style.webkitTransform = u, r.style.transform = u);
}
const r3 = /* @__PURE__ */ S.forwardRef(function(r, o) {
  const l = Zo(), u = {
    enter: l.transitions.easing.easeOut,
    exit: l.transitions.easing.sharp
  }, f = {
    enter: l.transitions.duration.enteringScreen,
    exit: l.transitions.duration.leavingScreen
  }, {
    addEndListener: d,
    appear: p = !0,
    children: h,
    container: g,
    direction: b = "down",
    easing: y = u,
    in: w,
    onEnter: R,
    onEntered: E,
    onEntering: C,
    onExit: M,
    onExited: B,
    onExiting: $,
    style: D,
    timeout: j = f,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: z = en,
    ...G
  } = r, H = S.useRef(null), J = tr(Qs(h), H, o), te = (ae) => (ce) => {
    ae && (ce === void 0 ? ae(H.current) : ae(H.current, ce));
  }, x = te((ae, ce) => {
    bs(b, ae, g), v1(ae), R && R(ae, ce);
  }), K = te((ae, ce) => {
    const Te = Bs({
      timeout: j,
      style: D,
      easing: y
    }, {
      mode: "enter"
    });
    ae.style.webkitTransition = l.transitions.create("-webkit-transform", {
      ...Te
    }), ae.style.transition = l.transitions.create("transform", {
      ...Te
    }), ae.style.webkitTransform = "none", ae.style.transform = "none", C && C(ae, ce);
  }), ne = te(E), ee = te($), ue = te((ae) => {
    const ce = Bs({
      timeout: j,
      style: D,
      easing: y
    }, {
      mode: "exit"
    });
    ae.style.webkitTransition = l.transitions.create("-webkit-transform", ce), ae.style.transition = l.transitions.create("transform", ce), bs(b, ae, g), M && M(ae);
  }), re = te((ae) => {
    ae.style.webkitTransition = "", ae.style.transition = "", B && B(ae);
  }), N = (ae) => {
    d && d(H.current, ae);
  }, Q = S.useCallback(() => {
    H.current && bs(b, H.current, g);
  }, [b, g]);
  return S.useEffect(() => {
    if (w || b === "down" || b === "right")
      return;
    const ae = I4(() => {
      H.current && bs(b, H.current, g);
    }), ce = Ai(H.current);
    return ce.addEventListener("resize", ae), () => {
      ae.clear(), ce.removeEventListener("resize", ae);
    };
  }, [b, w, g]), S.useEffect(() => {
    w || Q();
  }, [w, Q]), /* @__PURE__ */ T.jsx(z, {
    nodeRef: H,
    onEnter: x,
    onEntered: ne,
    onEntering: K,
    onExit: ue,
    onExited: re,
    onExiting: ee,
    addEndListener: N,
    appear: p,
    in: w,
    timeout: j,
    ...G,
    children: (ae, {
      ownerState: ce,
      ...Te
    }) => /* @__PURE__ */ S.cloneElement(h, {
      ref: J,
      style: {
        visibility: ae === "exited" && !w ? "hidden" : void 0,
        ...D,
        ...h.props.style
      },
      ...Te
    })
  });
});
function i3(a) {
  return ha("MuiDrawer", a);
}
aa("MuiDrawer", ["root", "docked", "paper", "anchorLeft", "anchorRight", "anchorTop", "anchorBottom", "paperAnchorLeft", "paperAnchorRight", "paperAnchorTop", "paperAnchorBottom", "paperAnchorDockedLeft", "paperAnchorDockedRight", "paperAnchorDockedTop", "paperAnchorDockedBottom", "modal"]);
const C1 = (a, r) => {
  const {
    ownerState: o
  } = a;
  return [r.root, (o.variant === "permanent" || o.variant === "persistent") && r.docked, r.modal];
}, o3 = (a) => {
  const {
    classes: r,
    anchor: o,
    variant: l
  } = a, u = {
    root: ["root", `anchor${Ee(o)}`],
    docked: [(l === "permanent" || l === "persistent") && "docked"],
    modal: ["modal"],
    paper: ["paper", `paperAnchor${Ee(o)}`, l !== "temporary" && `paperAnchorDocked${Ee(o)}`]
  };
  return Oa(u, i3, r);
}, l3 = it(t3, {
  name: "MuiDrawer",
  slot: "Root",
  overridesResolver: C1
})(Kt(({
  theme: a
}) => ({
  zIndex: (a.vars || a).zIndex.drawer
}))), s3 = it("div", {
  shouldForwardProp: Zs,
  name: "MuiDrawer",
  slot: "Docked",
  skipVariantsResolver: !1,
  overridesResolver: C1
})({
  flex: "0 0 auto"
}), u3 = it(O6, {
  name: "MuiDrawer",
  slot: "Paper",
  overridesResolver: (a, r) => {
    const {
      ownerState: o
    } = a;
    return [r.paper, r[`paperAnchor${Ee(o.anchor)}`], o.variant !== "temporary" && r[`paperAnchorDocked${Ee(o.anchor)}`]];
  }
})(Kt(({
  theme: a
}) => ({
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
  height: "100%",
  flex: "1 0 auto",
  zIndex: (a.vars || a).zIndex.drawer,
  // Add iOS momentum scrolling for iOS < 13.0
  WebkitOverflowScrolling: "touch",
  // temporary style
  position: "fixed",
  top: 0,
  // We disable the focus ring for mouse, touch and keyboard users.
  // At some point, it would be better to keep it for keyboard users.
  // :focus-ring CSS pseudo-class will help.
  outline: 0,
  variants: [{
    props: {
      anchor: "left"
    },
    style: {
      left: 0
    }
  }, {
    props: {
      anchor: "top"
    },
    style: {
      top: 0,
      left: 0,
      right: 0,
      height: "auto",
      maxHeight: "100%"
    }
  }, {
    props: {
      anchor: "right"
    },
    style: {
      right: 0
    }
  }, {
    props: {
      anchor: "bottom"
    },
    style: {
      top: "auto",
      left: 0,
      bottom: 0,
      right: 0,
      height: "auto",
      maxHeight: "100%"
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchor === "left" && r.variant !== "temporary",
    style: {
      borderRight: `1px solid ${(a.vars || a).palette.divider}`
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchor === "top" && r.variant !== "temporary",
    style: {
      borderBottom: `1px solid ${(a.vars || a).palette.divider}`
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchor === "right" && r.variant !== "temporary",
    style: {
      borderLeft: `1px solid ${(a.vars || a).palette.divider}`
    }
  }, {
    props: ({
      ownerState: r
    }) => r.anchor === "bottom" && r.variant !== "temporary",
    style: {
      borderTop: `1px solid ${(a.vars || a).palette.divider}`
    }
  }]
}))), w1 = {
  left: "right",
  right: "left",
  top: "down",
  bottom: "up"
};
function c3(a) {
  return ["left", "right"].includes(a);
}
function f3({
  direction: a
}, r) {
  return a === "rtl" && c3(r) ? w1[r] : r;
}
const I0 = /* @__PURE__ */ S.forwardRef(function(r, o) {
  const l = ga({
    props: r,
    name: "MuiDrawer"
  }), u = Zo(), f = cx(), d = {
    enter: u.transitions.duration.enteringScreen,
    exit: u.transitions.duration.leavingScreen
  }, {
    anchor: p = "left",
    BackdropProps: h,
    children: g,
    className: b,
    elevation: y = 16,
    hideBackdrop: w = !1,
    ModalProps: {
      BackdropProps: R,
      ...E
    } = {},
    onClose: C,
    open: M = !1,
    PaperProps: B = {},
    SlideProps: $,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: D,
    transitionDuration: j = d,
    variant: z = "temporary",
    slots: G = {},
    slotProps: H = {},
    ...J
  } = l, te = S.useRef(!1);
  S.useEffect(() => {
    te.current = !0;
  }, []);
  const x = f3({
    direction: f ? "rtl" : "ltr"
  }, p), ne = {
    ...l,
    anchor: p,
    elevation: y,
    open: M,
    variant: z,
    ...J
  }, ee = o3(ne), ue = {
    slots: {
      transition: D,
      ...G
    },
    slotProps: {
      paper: B,
      transition: $,
      ...H,
      backdrop: S6(H.backdrop || {
        ...h,
        ...R
      }, {
        transitionDuration: j
      })
    }
  }, [re, N] = Xa("root", {
    ref: o,
    elementType: l3,
    className: Ve(ee.root, ee.modal, b),
    shouldForwardComponentProp: !0,
    ownerState: ne,
    externalForwardedProps: {
      ...ue,
      ...J,
      ...E
    },
    additionalProps: {
      open: M,
      onClose: C,
      hideBackdrop: w,
      slots: {
        backdrop: ue.slots.backdrop
      },
      slotProps: {
        backdrop: ue.slotProps.backdrop
      }
    }
  }), [Q, ae] = Xa("paper", {
    elementType: u3,
    shouldForwardComponentProp: !0,
    className: Ve(ee.paper, B.className),
    ownerState: ne,
    externalForwardedProps: ue,
    additionalProps: {
      elevation: z === "temporary" ? y : 0,
      square: !0
    }
  }), [ce, Te] = Xa("docked", {
    elementType: s3,
    ref: o,
    className: Ve(ee.root, ee.docked, b),
    ownerState: ne,
    externalForwardedProps: ue,
    additionalProps: J
    // pass `other` here because `DockedSlot` is also a root slot for some variants
  }), [A, P] = Xa("transition", {
    elementType: r3,
    ownerState: ne,
    externalForwardedProps: ue,
    additionalProps: {
      in: M,
      direction: w1[x],
      timeout: j,
      appear: te.current
    }
  }), ie = /* @__PURE__ */ T.jsx(Q, {
    ...ae,
    children: g
  });
  if (z === "permanent")
    return /* @__PURE__ */ T.jsx(ce, {
      ...Te,
      children: ie
    });
  const oe = /* @__PURE__ */ T.jsx(A, {
    ...P,
    children: ie
  });
  return z === "persistent" ? /* @__PURE__ */ T.jsx(ce, {
    ...Te,
    children: oe
  }) : /* @__PURE__ */ T.jsx(re, {
    ...N,
    children: oe
  });
});
function d3(a) {
  return ha("MuiFab", a);
}
const X0 = aa("MuiFab", ["root", "primary", "secondary", "extended", "circular", "focusVisible", "disabled", "colorInherit", "sizeSmall", "sizeMedium", "sizeLarge", "info", "error", "warning", "success"]), p3 = (a) => {
  const {
    color: r,
    variant: o,
    classes: l,
    size: u
  } = a, f = {
    root: ["root", o, `size${Ee(u)}`, r === "inherit" ? "colorInherit" : r]
  }, d = Oa(f, d3, l);
  return {
    ...l,
    // forward the focused, disabled, etc. classes to the ButtonBase
    ...d
  };
}, m3 = it(Nd, {
  name: "MuiFab",
  slot: "Root",
  shouldForwardProp: (a) => Zs(a) || a === "classes",
  overridesResolver: (a, r) => {
    const {
      ownerState: o
    } = a;
    return [r.root, r[o.variant], r[`size${Ee(o.size)}`], o.color === "inherit" && r.colorInherit, r[Ee(o.size)], r[o.color]];
  }
})(Kt(({
  theme: a
}) => {
  var r, o;
  return {
    ...a.typography.button,
    minHeight: 36,
    transition: a.transitions.create(["background-color", "box-shadow", "border-color"], {
      duration: a.transitions.duration.short
    }),
    borderRadius: "50%",
    padding: 0,
    minWidth: 0,
    width: 56,
    height: 56,
    zIndex: (a.vars || a).zIndex.fab,
    boxShadow: (a.vars || a).shadows[6],
    "&:active": {
      boxShadow: (a.vars || a).shadows[12]
    },
    color: a.vars ? a.vars.palette.text.primary : (o = (r = a.palette).getContrastText) == null ? void 0 : o.call(r, a.palette.grey[300]),
    backgroundColor: (a.vars || a).palette.grey[300],
    "&:hover": {
      backgroundColor: (a.vars || a).palette.grey.A100,
      // Reset on touch devices, it doesn't add specificity
      "@media (hover: none)": {
        backgroundColor: (a.vars || a).palette.grey[300]
      },
      textDecoration: "none"
    },
    [`&.${X0.focusVisible}`]: {
      boxShadow: (a.vars || a).shadows[6]
    },
    variants: [{
      props: {
        size: "small"
      },
      style: {
        width: 40,
        height: 40
      }
    }, {
      props: {
        size: "medium"
      },
      style: {
        width: 48,
        height: 48
      }
    }, {
      props: {
        variant: "extended"
      },
      style: {
        borderRadius: 48 / 2,
        padding: "0 16px",
        width: "auto",
        minHeight: "auto",
        minWidth: 48,
        height: 48
      }
    }, {
      props: {
        variant: "extended",
        size: "small"
      },
      style: {
        width: "auto",
        padding: "0 8px",
        borderRadius: 34 / 2,
        minWidth: 34,
        height: 34
      }
    }, {
      props: {
        variant: "extended",
        size: "medium"
      },
      style: {
        width: "auto",
        padding: "0 16px",
        borderRadius: 40 / 2,
        minWidth: 40,
        height: 40
      }
    }, {
      props: {
        color: "inherit"
      },
      style: {
        color: "inherit"
      }
    }]
  };
}), Kt(({
  theme: a
}) => ({
  variants: [...Object.entries(a.palette).filter(kr(["dark", "contrastText"])).map(([r]) => ({
    props: {
      color: r
    },
    style: {
      color: (a.vars || a).palette[r].contrastText,
      backgroundColor: (a.vars || a).palette[r].main,
      "&:hover": {
        backgroundColor: (a.vars || a).palette[r].dark,
        // Reset on touch devices, it doesn't add specificity
        "@media (hover: none)": {
          backgroundColor: (a.vars || a).palette[r].main
        }
      }
    }
  }))]
})), Kt(({
  theme: a
}) => ({
  [`&.${X0.disabled}`]: {
    color: (a.vars || a).palette.action.disabled,
    boxShadow: (a.vars || a).shadows[0],
    backgroundColor: (a.vars || a).palette.action.disabledBackground
  }
}))), h3 = /* @__PURE__ */ S.forwardRef(function(r, o) {
  const l = ga({
    props: r,
    name: "MuiFab"
  }), {
    children: u,
    className: f,
    color: d = "default",
    component: p = "button",
    disabled: h = !1,
    disableFocusRipple: g = !1,
    focusVisibleClassName: b,
    size: y = "large",
    variant: w = "circular",
    ...R
  } = l, E = {
    ...l,
    color: d,
    component: p,
    disabled: h,
    disableFocusRipple: g,
    size: y,
    variant: w
  }, C = p3(E);
  return /* @__PURE__ */ T.jsx(m3, {
    className: Ve(C.root, f),
    component: p,
    disabled: h,
    focusRipple: !g,
    focusVisibleClassName: Ve(C.focusVisible, b),
    ownerState: E,
    ref: o,
    ...R,
    classes: C,
    children: u
  });
}), g3 = e1({
  themeId: Qa
}), y3 = Ws(/* @__PURE__ */ T.jsx("path", {
  d: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"
}), "Add"), Q0 = Ws(/* @__PURE__ */ T.jsx("path", {
  d: "M10 18h4v-2h-4zM3 6v2h18V6zm3 7h12v-2H6z"
}), "FilterList"), b3 = Ws([/* @__PURE__ */ T.jsx("path", {
  d: "M15.5 5H11l5 7-5 7h4.5l5-7z"
}, "0"), /* @__PURE__ */ T.jsx("path", {
  d: "M8.5 5H4l5 7-5 7h4.5l5-7z"
}, "1")], "DoubleArrow"), v3 = Ws(/* @__PURE__ */ T.jsx("path", {
  d: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
}), "Close");
function Ns() {
  return Ns = Object.assign ? Object.assign.bind() : function(a) {
    for (var r = 1; r < arguments.length; r++) {
      var o = arguments[r];
      for (var l in o) ({}).hasOwnProperty.call(o, l) && (a[l] = o[l]);
    }
    return a;
  }, Ns.apply(null, arguments);
}
const S3 = { default: { palette: { mode: "light" }, typography: {}, shape: { borderRadius: 12 } }, light: { components: { MuiTableRow: { styleOverrides: { head: { background: "#EEEEEE" } } } }, palette: { primary: { main: "#F05F40" }, secondary: { main: "#40f0bb" }, mode: "light", background: { default: "#F5F5F5", cardContainer: "#fafafa" }, customShadow: "0px 6px 9px 0px #00000014" }, typography: {}, shape: { borderRadius: 12 } }, dark: { components: { MuiTableRow: { styleOverrides: { head: { background: "#212121" } } }, MuiCard: { styleOverrides: { root: { backgroundColor: "#424242", backgroundImage: "none" } } }, MuiPaper: { styleOverrides: { root: { backgroundColor: "#424242", backgroundImage: "none" } } } }, palette: { primary: { main: "#F05F40" }, mode: "dark", background: { default: "#303030", paper: "#424242", cardContainer: "#424242" }, customShadow: "0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)" }, typography: {}, shape: { borderRadius: 12 } }, lightsOut: { components: { MuiTableRow: { styleOverrides: { head: { background: "#212121" } } }, MuiCard: { styleOverrides: { root: { backgroundColor: "#000", backgroundImage: "none" } } }, MuiPaper: { styleOverrides: { root: { backgroundColor: "#000", backgroundImage: "none" } } } }, palette: { primary: { main: "#F05F40" }, mode: "dark", background: { default: "#000", paper: "#000", cardContainer: "#000" } }, shadows: Array(25).fill("0px 4px 12px #888888"), typography: {}, shape: { borderRadius: 12 } } };
let jf = null;
function Z0(a, r, o, l, u) {
  const f = document.getElementById("root");
  jf || (jf = h6.createRoot(f));
  const d = location.pathname.indexOf(r) < 0 ? "" : location.pathname.slice(0, location.pathname.indexOf(r));
  jf.render(Se.createElement(a, { baseURL: r, basename: d, searchData: o, UIOptions: l, deployedBackendURL: u }));
}
function x3(a, r, o) {
  window.onmessage = function(f) {
    if (f.data.type === "dataRefresh") {
      const d = f.data.searchData && f.data.searchData[0];
      Z0(a, r, d, f.data.UIOptions, o);
    }
  }, Z0(a, r, {}, {}, o);
  const l = new ResizeObserver((f) => {
    if (f.length > 0) {
      const d = f[0].target.clientHeight;
      window.parent.postMessage({ type: "resizeIframe", height: d }, "*");
    }
  }), u = document.getElementById("root");
  u && l.observe(u);
}
const C3 = it(h3)(({ theme: a }) => ({ zIndex: "5", position: "fixed", bottom: 58, right: 10, opacity: 0.8, width: "48px", height: "48px", [a.breakpoints.up("lg")]: { bottom: 58, right: "calc(100% - 1140px)" } })), W0 = it("div")(({ theme: a }) => ({ display: "flex", justifyContent: "space-evenly", cursor: "pointer", position: "sticky", bottom: 0, backgroundColor: a.palette.background.default, zIndex: 1e3 }));
var w3 = S.memo((a) => {
  var D;
  const { isMdUp: r } = a, [o, l] = S.useState(r), [u, f] = S.useState(!1);
  S.useEffect(() => {
    l(r);
  }, [r]);
  const { menu: d, componentFullWidth: p, fullHeight: h, applyBtnMdUp: g, applyBtnMdUpOnClick: b, applyBtnSmDown: y, applyBtnSmDownOnClick: w, filters: R, noOfFilters: E, preventAutoClose: C } = a.secondaryMenu, M = () => {
    l(!o), f(!u);
  }, B = (j) => {
    M(), j();
  }, $ = () => {
    M();
  };
  return S.useEffect(() => {
    var j;
    if ((j = a.secondaryMenu) != null && j.menu && document.getElementById("secondaryMenu")) {
      const z = document.getElementById("secondaryMenu").clientHeight > window.innerHeight;
      a.setHeightOverflow(z);
    }
  }, [(D = a.secondaryMenu) == null ? void 0 : D.menu]), Se.createElement(Se.Fragment, null, !o && Se.createElement(C3, { onClick: M, color: "primary", className: p ? "fabButtonClose" : "fabButton" }, R ? E ? Se.createElement(T8, { badgeContent: E, color: "primary" }, Se.createElement(Q0, null)) : Se.createElement(Q0, null) : Se.createElement(y3, null)), r && o && Se.createElement(I0, { variant: "persistent", anchor: "right", open: o, PaperProps: { elevation: 1, id: "secondaryMenu", sx: { boxSizing: "border-box", paddingTop: "4px", width: o ? "100%" : 0, position: "static", height: h ? "inherit" : "auto" } } }, d, g && b ? Se.createElement(W0, null, Se.createElement(gs, { variant: "outlined", sx: { width: "50%" }, color: "primary", onClick: $ }, "Close"), Se.createElement(gs, { variant: "contained", sx: { width: "50%" }, color: "primary", onClick: () => B(b) }, "Apply")) : Se.createElement(Y0, { sx: { display: "flex", padding: "16px", cursor: "pointer" }, onClick: M }, Se.createElement(f8, { variant: "caption" }, "Hide Menu"), Se.createElement(b3, { sx: { color: "grey", width: 16, height: 20 } }))), !r && Se.createElement(I0, { anchor: "right", open: u, onClose: M, PaperProps: { sx: { width: "80%" } } }, Se.createElement("div", { tabIndex: 0, role: "button", onClick: y && w || C ? void 0 : M, onKeyDown: y && w || C ? void 0 : M }, C && Se.createElement(Y0, { sx: { display: "flex", justifyContent: "flex-start", padding: "10px" } }, Se.createElement(i8, { onClick: M, edge: "end", "aria-label": "close", size: "large" }, Se.createElement(v3, null))), d, y && w && Se.createElement(W0, null, Se.createElement(gs, { variant: "outlined", color: "primary", style: { width: "50%" }, onClick: $ }, "Close"), Se.createElement(gs, { variant: "contained", color: "primary", style: { width: "50%" }, onClick: () => B(w) }, "Apply")))));
});
const E3 = ({ secondaryMenuProps: a, isMdUp: r }) => {
  const [o, l] = S.useState(!1), [u, f] = S.useState({ scrollPos: 0, top: 0 }), d = S.useRef(null);
  return S.useEffect(() => {
    const p = () => {
      var b;
      const h = (b = d == null ? void 0 : d.current) == null ? void 0 : b.offsetHeight, g = window.innerHeight;
      f((y) => {
        const w = y.scrollPos - window.scrollY;
        let R = y.top + w;
        return R > 0 && (R = 0), R < g - h && (R = g - h), { top: R, scrollPos: window.scrollY };
      });
    };
    return window.addEventListener("scroll", p), () => {
      window.removeEventListener("scroll", p);
    };
  }, []), a && a !== "" && a.menu !== "" ? Se.createElement("div", { ref: d, style: { position: "sticky", top: 0, bottom: "auto", display: "flex", flexDirection: "column", top: o ? u == null ? void 0 : u.top : 0, width: r ? "240px" : 0, height: "100%" } }, Se.createElement(w3, { setHeightOverflow: l, secondaryMenu: a, isMdUp: r })) : null;
}, J0 = (a) => ({ MuiCard: { styleOverrides: { root: ({ theme: r }) => {
  var o, l;
  return { backgroundColor: r.palette.mode === "dark" ? ((l = (o = a.palette) == null ? void 0 : o.background) == null ? void 0 : l.cardContainer) || "#424242" : void 0, backgroundImage: "none" };
} } }, MuiPaper: { styleOverrides: { root: ({ theme: r }) => {
  var o, l;
  return { backgroundColor: r.palette.mode === "dark" ? ((l = (o = a.palette) == null ? void 0 : o.background) == null ? void 0 : l.paper) || "#424242" : void 0, backgroundImage: "none" };
} } } });
class T3 extends S.Component {
  constructor(r) {
    super(r), this.state = { themeName: r.themeName || "light" }, this.themeSource = r.theme || S3;
    const o = this.themeSource[this.state.themeName];
    this.theme = Ho({ ...k0(o), components: { ...J0(o) } });
  }
  componentDidUpdate(r) {
    if (this.props.themeName !== r.themeName) {
      const o = this.themeSource[this.props.themeName];
      this.theme = Ho({ ...k0(o), components: { ...J0(o) } }), this.setState({ themeName: this.props.themeName });
    }
  }
  render() {
    return Se.createElement(RS, { injectFirst: !0 }, Se.createElement(u6, { theme: this.theme }, this.props.children));
  }
}
const ey = (a) => {
  var D, j;
  const r = S.useRef(!1), o = yy(), l = Ja(), u = Zo(), f = g3(u.breakpoints.up("md")), [d, p] = S.useState(null), { format: h, UIOptions: g, searchData: b, baseURL: y = "", basename: w = "" } = a, R = h === "fullscreen", E = w + y, { componentStyles: C, ...M } = g || {};
  let B = { setWebsearchHeader: (z) => {
    window.parent.postMessage({ type: "setWebsearchHeader", header: z }, "*");
  }, secondaryMenu: (z) => {
    p(z);
  }, searchQuery: (z) => {
    window.parent.postMessage({ type: "searchQuery", query: z }, "*");
  }, switchFullScreen: (z = !0, G = !1) => {
    window.parent.postMessage({ type: "switchFullScreen", fullScreen: z, navigatedViaRoute: G }, "*");
  }, componentLoaded: () => {
    window.parent.postMessage({ type: "componentLoaded" });
  }, loadAiGeneratedResponse: (z) => new Promise((G, H) => {
    const J = Date.now();
    window.addEventListener("message", function te(x) {
      var K, ne;
      ((K = x.data) == null ? void 0 : K.type) === "loadAiGeneratedResponseResult" && ((ne = x.data) == null ? void 0 : ne.requestId) === J && (window.removeEventListener("message", te), x.data.error ? H(new Error(x.data.error)) : G(x.data.response));
    }), window.parent.postMessage({ type: "loadAiGeneratedResponse", payload: z, requestId: J }, "*");
  }), unload: (z = "") => {
    window.parent.postMessage({ type: "unload", message: z });
  } };
  S.useEffect(() => {
    if (!R) return;
    const z = (G) => {
      G.key !== "/" && G.code !== "Slash" || window.parent.postMessage({ type: "searchShortcutPressed", event: { key: G.key, code: G.code } }, "*");
    };
    return document.addEventListener("keydown", z), () => {
      document.removeEventListener("keydown", z);
    };
  }, [R]), S.useEffect(() => {
    if (a.searchData && a.searchData.componentPath) {
      const z = a.searchData.componentPath, G = z.startsWith(E) ? z.substring(E.length) : z;
      o(G, { replace: !0 });
    }
  }, [(D = a == null ? void 0 : a.searchData) == null ? void 0 : D.componentPath]), S.useEffect(() => {
    const z = E + l.pathname + l.search;
    l.pathname, l.search, r.current ? z && (!a.searchData || !a.searchData.componentPath || a.searchData && a.searchData.componentPath && z !== a.searchData.componentPath) && window.parent.postMessage({ type: "updateComponentPath", componentPath: z }, "*") : r.current = !0;
  }, [l == null ? void 0 : l.pathname, l == null ? void 0 : l.search]);
  const $ = b && typeof b == "object" && "componentPath" in b ? (({ componentPath: z, ...G }) => Object.keys(G).length > 0 ? G : {})(b) : b;
  return Se.createElement("div", { style: { display: "flex", position: "relative", flexDirection: "row", width: "100%" } }, Se.createElement("div", { style: { width: f && R && d && d.menu !== "" ? "calc(100% - 400px)" : "100%", maxWidth: f && R && d && d.menu !== "" ? "966px" : "1160px", margin: f && R && ((j = g == null ? void 0 : g.componentStyles) == null ? void 0 : j.margin) || "" } }, Se.createElement(a.comp, Ns({}, a, { UIOptions: M, searchData: $, messageHandlers: B }))), R ? ((z, G) => Se.createElement(E3, { secondaryMenuProps: z, isMdUp: G }))(d, f) : null);
}, R3 = (a) => {
  const r = (o) => {
    let { quickPanel: l, basename: u, searchData: f, UIOptions: d, ...p } = o ? { ...o } : {};
    l = l || !0, u = u || "", p.search = p.search || ((b) => console.log("New query = ", b));
    const h = f && (typeof f == "object" || Array.isArray(f) && f.length > 0);
    let g = !0;
    try {
      g = window.self !== window.top;
    } catch {
      g = !0;
    }
    return Se.createElement(S.Fragment, null, h || d && d.sandbox || !g ? o.match ? Se.createElement(ey, o) : Se.createElement(y5, { basename: u + o.baseURL }, Se.createElement(T3, { themeName: d && d.themeName, theme: d && d.theme }, Se.createElement(F2, null, Se.createElement(xy, { path: "*", element: Se.createElement(ey, Ns({}, o, { comp: a, quickPanel: l, format: d.format })) })))) : Se.createElement(Se.Fragment, null), !h && d && d.sandbox ? Se.createElement("div", { style: { position: "fixed", top: 0, width: "100%", display: "flex", justifyContent: "center", backgroundColor: "red", color: "white" } }, Se.createElement("h6", { style: { margin: "5px" } }, " No search data received. Component will not be loaded... ")) : Se.createElement(Se.Fragment, null));
  };
  return r.initHD = x3, r;
};
(function(a, r) {
  r === void 0 && (r = {});
  var o = r.insertAt;
  if (typeof document < "u") {
    var l = document.head || document.getElementsByTagName("head")[0], u = document.createElement("style");
    u.type = "text/css", o === "top" && l.firstChild ? l.insertBefore(u, l.firstChild) : l.appendChild(u), u.styleSheet ? u.styleSheet.cssText = a : u.appendChild(document.createTextNode(a));
  }
})(`/* placeholder animations */
.imgComponentStyles_placeholder__GXJke {
    margin: 0 auto;
    width: 100%;
    height: 18px;
    border-radius: 8px;
    background-color: #eee;
}

@keyframes imgComponentStyles_placeHolderShimmer__5-fnD {
    0% {
        background-position: -468px 0
    }

    100% {
        background-position: 468px 0
    }
}

.imgComponentStyles_animated-background__vGXc6 {
    animation-duration: 1s;
    animation-fill-mode: forwards;
    animation-iteration-count: infinite;
    animation-name: imgComponentStyles_placeHolderShimmer__5-fnD;
    animation-timing-function: linear;
    background: darkgray;
    background: linear-gradient(to right, #eeeeee 15%, #b2b2b2 18%, #eeeeee 33%);
    background-size: 800px 104px;
    height: 100%;
    border-radius: 20px;
    position: relative;
}

/* blinking dot */
@keyframes imgComponentStyles_up-right__Y-xzl {
    0% {
        transform: scale(1);
        opacity: .25
    }

    50% {
        transform: scale (1, 5);
        opacity: 1;
    }

    100% {
        transform: scale(1);
        opacity: .25;
    }
}

.imgComponentStyles_border__Lvjsc {
    border-radius: 50%;
    width: 8px;
    height: 8px;
    opacity: .25;
}

.imgComponentStyles_dot-animation__T9Onq {
    background-color: white;
    position: relative;
    top: -12px;
    left: 30px;
    -webkit-animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
    -moz-animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
    -o-animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
    animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
}`);
const k3 = R3(Iv);
export {
  k3 as default
};
