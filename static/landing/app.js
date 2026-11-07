function cE(h) {
  return h && h.__esModule && Object.prototype.hasOwnProperty.call(h, "default") ? h.default : h;
}
var Gd = { exports: {} }, Et = {};
var dp;
function sE() {
  if (dp) return Et;
  dp = 1;
  var h = /* @__PURE__ */ Symbol.for("react.transitional.element"), a = /* @__PURE__ */ Symbol.for("react.portal"), r = /* @__PURE__ */ Symbol.for("react.fragment"), i = /* @__PURE__ */ Symbol.for("react.strict_mode"), f = /* @__PURE__ */ Symbol.for("react.profiler"), s = /* @__PURE__ */ Symbol.for("react.consumer"), o = /* @__PURE__ */ Symbol.for("react.context"), d = /* @__PURE__ */ Symbol.for("react.forward_ref"), g = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), _ = /* @__PURE__ */ Symbol.for("react.lazy"), v = /* @__PURE__ */ Symbol.for("react.activity"), E = /* @__PURE__ */ Symbol.for("react.view_transition"), S = Symbol.iterator;
  function x(M) {
    return M === null || typeof M != "object" ? null : (M = S && M[S] || M["@@iterator"], typeof M == "function" ? M : null);
  }
  var T = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, R = Object.assign, X = {};
  function L(M, k, at) {
    this.props = M, this.context = k, this.refs = X, this.updater = at || T;
  }
  L.prototype.isReactComponent = {}, L.prototype.setState = function(M, k) {
    if (typeof M != "object" && typeof M != "function" && M != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, M, k, "setState");
  }, L.prototype.forceUpdate = function(M) {
    this.updater.enqueueForceUpdate(this, M, "forceUpdate");
  };
  function Z() {
  }
  Z.prototype = L.prototype;
  function B(M, k, at) {
    this.props = M, this.context = k, this.refs = X, this.updater = at || T;
  }
  var G = B.prototype = new Z();
  G.constructor = B, R(G, L.prototype), G.isPureReactComponent = !0;
  var W = Array.isArray;
  function U() {
  }
  var Q = { H: null, A: null, T: null, S: null }, F = Object.prototype.hasOwnProperty;
  function K(M, k, at) {
    var lt = at.ref;
    return {
      $$typeof: h,
      type: M,
      key: k,
      ref: lt !== void 0 ? lt : null,
      props: at
    };
  }
  function dt(M, k) {
    return K(M.type, k, M.props);
  }
  function I(M) {
    return typeof M == "object" && M !== null && M.$$typeof === h;
  }
  function Ot(M) {
    var k = { "=": "=0", ":": "=2" };
    return "$" + M.replace(/[=:]/g, function(at) {
      return k[at];
    });
  }
  var _t = /\/+/g;
  function mt(M, k) {
    return typeof M == "object" && M !== null && M.key != null ? Ot("" + M.key) : k.toString(36);
  }
  function J(M) {
    switch (M.status) {
      case "fulfilled":
        return M.value;
      case "rejected":
        throw M.reason;
      default:
        switch (typeof M.status == "string" ? M.then(U, U) : (M.status = "pending", M.then(
          function(k) {
            M.status === "pending" && (M.status = "fulfilled", M.value = k);
          },
          function(k) {
            M.status === "pending" && (M.status = "rejected", M.reason = k);
          }
        )), M.status) {
          case "fulfilled":
            return M.value;
          case "rejected":
            throw M.reason;
        }
    }
    throw M;
  }
  function $(M, k, at, lt, vt) {
    var yt = typeof M;
    (yt === "undefined" || yt === "boolean") && (M = null);
    var Ct = !1;
    if (M === null) Ct = !0;
    else
      switch (yt) {
        case "bigint":
        case "string":
        case "number":
          Ct = !0;
          break;
        case "object":
          switch (M.$$typeof) {
            case h:
            case a:
              Ct = !0;
              break;
            case _:
              return Ct = M._init, $(
                Ct(M._payload),
                k,
                at,
                lt,
                vt
              );
          }
      }
    if (Ct)
      return vt = vt(M), Ct = lt === "" ? "." + mt(M, 0) : lt, W(vt) ? (at = "", Ct != null && (at = Ct.replace(_t, "$&/") + "/"), $(vt, k, at, "", function(Mt) {
        return Mt;
      })) : vt != null && (I(vt) && (vt = dt(
        vt,
        at + (vt.key == null || M && M.key === vt.key ? "" : ("" + vt.key).replace(
          _t,
          "$&/"
        ) + "/") + Ct
      )), k.push(vt)), 1;
    Ct = 0;
    var nt = lt === "" ? "." : lt + ":";
    if (W(M))
      for (var ct = 0; ct < M.length; ct++)
        lt = M[ct], yt = nt + mt(lt, ct), Ct += $(
          lt,
          k,
          at,
          yt,
          vt
        );
    else if (ct = x(M), typeof ct == "function")
      for (M = ct.call(M), ct = 0; !(lt = M.next()).done; )
        lt = lt.value, yt = nt + mt(lt, ct++), Ct += $(
          lt,
          k,
          at,
          yt,
          vt
        );
    else if (yt === "object") {
      if (typeof M.then == "function")
        return $(
          J(M),
          k,
          at,
          lt,
          vt
        );
      throw k = String(M), Error(
        "Objects are not valid as a React child (found: " + (k === "[object Object]" ? "object with keys {" + Object.keys(M).join(", ") + "}" : k) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ct;
  }
  function tt(M, k, at) {
    if (M == null) return M;
    var lt = [], vt = 0;
    return $(M, lt, "", "", function(yt) {
      return k.call(at, yt, vt++);
    }), lt;
  }
  function ot(M) {
    if (M._status === -1) {
      var k = M._result, at = k();
      at.then(
        function(lt) {
          (M._status === 0 || M._status === -1) && (M._status = 1, M._result = lt, at.status === void 0 && (at.status = "fulfilled", at.value = lt));
        },
        function(lt) {
          (M._status === 0 || M._status === -1) && (M._status = 2, M._result = lt, at.status === void 0 && (at.status = "rejected", at.reason = lt));
        }
      ), M._status === -1 && (M._status = 0, M._result = at);
    }
    if (M._status === 1) return M._result.default;
    throw M._result;
  }
  var C = typeof reportError == "function" ? reportError : function(M) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var k = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof M == "object" && M !== null && typeof M.message == "string" ? String(M.message) : String(M),
        error: M
      });
      if (!window.dispatchEvent(k)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", M);
      return;
    }
    console.error(M);
  };
  function Bt(M) {
    var k = Q.T, at = {};
    at.types = k !== null ? k.types : null, Q.T = at;
    try {
      var lt = M(), vt = Q.S;
      vt !== null && vt(at, lt), typeof lt == "object" && lt !== null && typeof lt.then == "function" && lt.then(U, C);
    } catch (yt) {
      C(yt);
    } finally {
      k !== null && at.types !== null && (k.types = at.types), Q.T = k;
    }
  }
  function de(M) {
    var k = Q.T;
    if (k !== null) {
      var at = k.types;
      at === null ? k.types = [M] : at.indexOf(M) === -1 && at.push(M);
    } else Bt(de.bind(null, M));
  }
  var Ke = {
    map: tt,
    forEach: function(M, k, at) {
      tt(
        M,
        function() {
          k.apply(this, arguments);
        },
        at
      );
    },
    count: function(M) {
      var k = 0;
      return tt(M, function() {
        k++;
      }), k;
    },
    toArray: function(M) {
      return tt(M, function(k) {
        return k;
      }) || [];
    },
    only: function(M) {
      if (!I(M))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return M;
    }
  };
  return Et.Activity = v, Et.Children = Ke, Et.Component = L, Et.Fragment = r, Et.Profiler = f, Et.PureComponent = B, Et.StrictMode = i, Et.Suspense = g, Et.ViewTransition = E, Et.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Q, Et.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(M) {
      return Q.H.useMemoCache(M);
    }
  }, Et.addTransitionType = de, Et.cache = function(M) {
    return function() {
      return M.apply(null, arguments);
    };
  }, Et.cacheSignal = function() {
    return null;
  }, Et.cloneElement = function(M, k, at) {
    if (M == null)
      throw Error(
        "The argument must be a React element, but you passed " + M + "."
      );
    var lt = R({}, M.props), vt = M.key;
    if (k != null)
      for (yt in k.key !== void 0 && (vt = "" + k.key), k)
        !F.call(k, yt) || yt === "key" || yt === "__self" || yt === "__source" || yt === "ref" && k.ref === void 0 || (lt[yt] = k[yt]);
    var yt = arguments.length - 2;
    if (yt === 1) lt.children = at;
    else if (1 < yt) {
      for (var Ct = Array(yt), nt = 0; nt < yt; nt++)
        Ct[nt] = arguments[nt + 2];
      lt.children = Ct;
    }
    return K(M.type, vt, lt);
  }, Et.createContext = function(M) {
    return M = {
      $$typeof: o,
      _currentValue: M,
      _currentValue2: M,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, M.Provider = M, M.Consumer = {
      $$typeof: s,
      _context: M
    }, M;
  }, Et.createElement = function(M, k, at) {
    var lt, vt = {}, yt = null;
    if (k != null)
      for (lt in k.key !== void 0 && (yt = "" + k.key), k)
        F.call(k, lt) && lt !== "key" && lt !== "__self" && lt !== "__source" && (vt[lt] = k[lt]);
    var Ct = arguments.length - 2;
    if (Ct === 1) vt.children = at;
    else if (1 < Ct) {
      for (var nt = Array(Ct), ct = 0; ct < Ct; ct++)
        nt[ct] = arguments[ct + 2];
      vt.children = nt;
    }
    if (M && M.defaultProps)
      for (lt in Ct = M.defaultProps, Ct)
        vt[lt] === void 0 && (vt[lt] = Ct[lt]);
    return K(M, yt, vt);
  }, Et.createRef = function() {
    return { current: null };
  }, Et.forwardRef = function(M) {
    return { $$typeof: d, render: M };
  }, Et.isValidElement = I, Et.lazy = function(M) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: M },
      _init: ot
    };
  }, Et.memo = function(M, k) {
    return {
      $$typeof: y,
      type: M,
      compare: k === void 0 ? null : k
    };
  }, Et.startTransition = Bt, Et.unstable_useCacheRefresh = function() {
    return Q.H.useCacheRefresh();
  }, Et.use = function(M) {
    return Q.H.use(M);
  }, Et.useActionState = function(M, k, at) {
    return Q.H.useActionState(M, k, at);
  }, Et.useCallback = function(M, k) {
    return Q.H.useCallback(M, k);
  }, Et.useContext = function(M) {
    return Q.H.useContext(M);
  }, Et.useDebugValue = function() {
  }, Et.useDeferredValue = function(M, k) {
    return Q.H.useDeferredValue(M, k);
  }, Et.useEffect = function(M, k) {
    return Q.H.useEffect(M, k);
  }, Et.useEffectEvent = function(M) {
    return Q.H.useEffectEvent(M);
  }, Et.useId = function() {
    return Q.H.useId();
  }, Et.useImperativeHandle = function(M, k, at) {
    return Q.H.useImperativeHandle(M, k, at);
  }, Et.useInsertionEffect = function(M, k) {
    return Q.H.useInsertionEffect(M, k);
  }, Et.useLayoutEffect = function(M, k) {
    return Q.H.useLayoutEffect(M, k);
  }, Et.useMemo = function(M, k) {
    return Q.H.useMemo(M, k);
  }, Et.useOptimistic = function(M, k) {
    return Q.H.useOptimistic(M, k);
  }, Et.useReducer = function(M, k, at) {
    return Q.H.useReducer(M, k, at);
  }, Et.useRef = function(M) {
    return Q.H.useRef(M);
  }, Et.useState = function(M) {
    return Q.H.useState(M);
  }, Et.useSyncExternalStore = function(M, k, at) {
    return Q.H.useSyncExternalStore(
      M,
      k,
      at
    );
  }, Et.useTransition = function() {
    return Q.H.useTransition();
  }, Et.version = "19.3.1", Et;
}
var mp;
function A0() {
  return mp || (mp = 1, Gd.exports = sE()), Gd.exports;
}
var Sr = A0();
const b = /* @__PURE__ */ cE(Sr);
var Vd = { exports: {} }, xf = {}, jd = { exports: {} }, Zd = {};
var gp;
function oE() {
  return gp || (gp = 1, (function(h) {
    function a(J, $) {
      var tt = J.length;
      J.push($);
      t: for (; 0 < tt; ) {
        var ot = tt - 1 >>> 1, C = J[ot];
        if (0 < f(C, $))
          J[ot] = $, J[tt] = C, tt = ot;
        else break t;
      }
    }
    function r(J) {
      return J.length === 0 ? null : J[0];
    }
    function i(J) {
      if (J.length === 0) return null;
      var $ = J[0], tt = J.pop();
      if (tt !== $) {
        J[0] = tt;
        t: for (var ot = 0, C = J.length, Bt = C >>> 1; ot < Bt; ) {
          var de = 2 * (ot + 1) - 1, Ke = J[de], M = de + 1, k = J[M];
          if (0 > f(Ke, tt))
            M < C && 0 > f(k, Ke) ? (J[ot] = k, J[M] = tt, ot = M) : (J[ot] = Ke, J[de] = tt, ot = de);
          else if (M < C && 0 > f(k, tt))
            J[ot] = k, J[M] = tt, ot = M;
          else break t;
        }
      }
      return $;
    }
    function f(J, $) {
      var tt = J.sortIndex - $.sortIndex;
      return tt !== 0 ? tt : J.id - $.id;
    }
    if (h.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var s = performance;
      h.unstable_now = function() {
        return s.now();
      };
    } else {
      var o = Date, d = o.now();
      h.unstable_now = function() {
        return o.now() - d;
      };
    }
    var g = [], y = [], _ = 1, v = null, E = 3, S = !1, x = !1, T = !1, R = !1, X = typeof setTimeout == "function" ? setTimeout : null, L = typeof clearTimeout == "function" ? clearTimeout : null, Z = typeof setImmediate < "u" ? setImmediate : null;
    function B(J) {
      for (var $ = r(y); $ !== null; ) {
        if ($.callback === null) i(y);
        else if ($.startTime <= J)
          i(y), $.sortIndex = $.expirationTime, a(g, $);
        else break;
        $ = r(y);
      }
    }
    function G(J) {
      if (T = !1, B(J), !x)
        if (r(g) !== null)
          x = !0, W || (W = !0, I());
        else {
          var $ = r(y);
          $ !== null && mt(G, $.startTime - J);
        }
    }
    var W = !1, U = -1, Q = 5, F = -1;
    function K() {
      return R ? !0 : !(h.unstable_now() - F < Q);
    }
    function dt() {
      if (R = !1, W) {
        var J = h.unstable_now();
        F = J;
        var $ = !0;
        try {
          t: {
            x = !1, T && (T = !1, L(U), U = -1), S = !0;
            var tt = E;
            try {
              e: {
                for (B(J), v = r(g); v !== null && !(v.expirationTime > J && K()); ) {
                  var ot = v.callback;
                  if (typeof ot == "function") {
                    v.callback = null, E = v.priorityLevel;
                    var C = ot(
                      v.expirationTime <= J
                    );
                    if (J = h.unstable_now(), typeof C == "function") {
                      v.callback = C, B(J), $ = !0;
                      break e;
                    }
                    v === r(g) && i(g), B(J);
                  } else i(g);
                  v = r(g);
                }
                if (v !== null) $ = !0;
                else {
                  var Bt = r(y);
                  Bt !== null && mt(
                    G,
                    Bt.startTime - J
                  ), $ = !1;
                }
              }
              break t;
            } finally {
              v = null, E = tt, S = !1;
            }
            $ = void 0;
          }
        } finally {
          $ ? I() : W = !1;
        }
      }
    }
    var I;
    if (typeof Z == "function")
      I = function() {
        Z(dt);
      };
    else if (typeof MessageChannel < "u") {
      var Ot = new MessageChannel(), _t = Ot.port2;
      Ot.port1.onmessage = dt, I = function() {
        _t.postMessage(null);
      };
    } else
      I = function() {
        X(dt, 0);
      };
    function mt(J, $) {
      U = X(function() {
        J(h.unstable_now());
      }, $);
    }
    h.unstable_IdlePriority = 5, h.unstable_ImmediatePriority = 1, h.unstable_LowPriority = 4, h.unstable_NormalPriority = 3, h.unstable_Profiling = null, h.unstable_UserBlockingPriority = 2, h.unstable_cancelCallback = function(J) {
      J.callback = null;
    }, h.unstable_forceFrameRate = function(J) {
      0 > J || 125 < J ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Q = 0 < J ? Math.floor(1e3 / J) : 5;
    }, h.unstable_getCurrentPriorityLevel = function() {
      return E;
    }, h.unstable_next = function(J) {
      switch (E) {
        case 1:
        case 2:
        case 3:
          var $ = 3;
          break;
        default:
          $ = E;
      }
      var tt = E;
      E = $;
      try {
        return J();
      } finally {
        E = tt;
      }
    }, h.unstable_requestPaint = function() {
      R = !0;
    }, h.unstable_runWithPriority = function(J, $) {
      switch (J) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          J = 3;
      }
      var tt = E;
      E = J;
      try {
        return $();
      } finally {
        E = tt;
      }
    }, h.unstable_scheduleCallback = function(J, $, tt) {
      var ot = h.unstable_now();
      switch (typeof tt == "object" && tt !== null ? (tt = tt.delay, tt = typeof tt == "number" && 0 < tt ? ot + tt : ot) : tt = ot, J) {
        case 1:
          var C = -1;
          break;
        case 2:
          C = 250;
          break;
        case 5:
          C = 1073741823;
          break;
        case 4:
          C = 1e4;
          break;
        default:
          C = 5e3;
      }
      return C = tt + C, J = {
        id: _++,
        callback: $,
        priorityLevel: J,
        startTime: tt,
        expirationTime: C,
        sortIndex: -1
      }, tt > ot ? (J.sortIndex = tt, a(y, J), r(g) === null && J === r(y) && (T ? (L(U), U = -1) : T = !0, mt(G, tt - ot))) : (J.sortIndex = C, a(g, J), x || S || (x = !0, W || (W = !0, I()))), J;
    }, h.unstable_shouldYield = K, h.unstable_wrapCallback = function(J) {
      var $ = E;
      return function() {
        var tt = E;
        E = $;
        try {
          return J.apply(this, arguments);
        } finally {
          E = tt;
        }
      };
    };
  })(Zd)), Zd;
}
var _p;
function hE() {
  return _p || (_p = 1, jd.exports = oE()), jd.exports;
}
var Qd = { exports: {} }, dl = {};
var pp;
function dE() {
  if (pp) return dl;
  pp = 1;
  var h = A0();
  function a(_) {
    var v = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var E = 2; E < arguments.length; E++)
        v += "&args[]=" + encodeURIComponent(arguments[E]);
    }
    return "Minified React error #" + _ + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var i = {
    d: {
      f: r,
      r: function() {
        throw Error(a(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r
    },
    p: 0,
    findDOMNode: null
  }, f = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.recoverable"), o = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function d(_, v, E) {
    var S = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: S == null ? null : S === o ? o : "" + S,
      children: _,
      containerInfo: v,
      implementation: E
    };
  }
  var g = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(_, v) {
    if (_ === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return dl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, dl.browser = function(_) {
    return { $$typeof: s, _reason: _ };
  }, dl.createPortal = function(_, v) {
    var E = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(a(299));
    return d(_, v, null, E);
  }, dl.flushSync = function(_) {
    var v = g.T, E = i.p;
    try {
      if (g.T = null, i.p = 2, _) return _();
    } finally {
      g.T = v, i.p = E, i.d.f();
    }
  }, dl.preconnect = function(_, v) {
    typeof _ == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, i.d.C(_, v));
  }, dl.prefetchDNS = function(_) {
    typeof _ == "string" && i.d.D(_);
  }, dl.preinit = function(_, v) {
    if (typeof _ == "string" && v && typeof v.as == "string") {
      var E = v.as, S = y(E, v.crossOrigin), x = typeof v.integrity == "string" ? v.integrity : void 0, T = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      E === "style" ? i.d.S(
        _,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: S,
          integrity: x,
          fetchPriority: T
        }
      ) : E === "script" && i.d.X(_, {
        crossOrigin: S,
        integrity: x,
        fetchPriority: T,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, dl.preinitModule = function(_, v) {
    if (typeof _ == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var E = y(
            v.as,
            v.crossOrigin
          );
          i.d.M(_, {
            crossOrigin: E,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && i.d.M(_);
  }, dl.preload = function(_, v) {
    if (typeof _ == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var E = v.as, S = y(E, v.crossOrigin);
      i.d.L(_, E, {
        crossOrigin: S,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, dl.preloadModule = function(_, v) {
    if (typeof _ == "string")
      if (v) {
        var E = y(v.as, v.crossOrigin);
        i.d.m(_, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: E,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else i.d.m(_);
  }, dl.requestFormReset = function(_) {
    i.d.r(_);
  }, dl.unstable_batchedUpdates = function(_, v) {
    return _(v);
  }, dl.useFormState = function(_, v, E) {
    return g.H.useFormState(_, v, E);
  }, dl.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, dl.version = "19.3.1", dl;
}
var vp;
function mE() {
  if (vp) return Qd.exports;
  vp = 1;
  function h() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h);
      } catch (a) {
        console.error(a);
      }
  }
  return h(), Qd.exports = dE(), Qd.exports;
}
var yp;
function gE() {
  if (yp) return xf;
  yp = 1;
  var h = hE(), a = A0(), r = mE();
  function i(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function s(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function o(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function d(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function g(t) {
    if (s(t) !== t)
      throw Error(i(188));
  }
  function y(t) {
    var e = t.alternate;
    if (!e) {
      if (e = s(t), e === null) throw Error(i(188));
      return e !== t ? null : t;
    }
    for (var l = t, n = e; ; ) {
      var u = l.return;
      if (u === null) break;
      var c = u.alternate;
      if (c === null) {
        if (n = u.return, n !== null) {
          l = n;
          continue;
        }
        break;
      }
      if (u.child === c.child) {
        for (c = u.child; c; ) {
          if (c === l) return g(u), t;
          if (c === n) return g(u), e;
          c = c.sibling;
        }
        throw Error(i(188));
      }
      if (l.return !== n.return) l = u, n = c;
      else {
        for (var m = !1, p = u.child; p; ) {
          if (p === l) {
            m = !0, l = u, n = c;
            break;
          }
          if (p === n) {
            m = !0, n = u, l = c;
            break;
          }
          p = p.sibling;
        }
        if (!m) {
          for (p = c.child; p; ) {
            if (p === l) {
              m = !0, l = c, n = u;
              break;
            }
            if (p === n) {
              m = !0, n = c, l = u;
              break;
            }
            p = p.sibling;
          }
          if (!m) throw Error(i(189));
        }
      }
      if (l.alternate !== n) throw Error(i(190));
    }
    if (l.tag !== 3) throw Error(i(188));
    return l.stateNode.current === l ? t : e;
  }
  function _(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = _(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function v(t, e, l, n, u, c) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, n, u, c) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && v(
        t.child,
        e,
        l,
        n,
        u,
        c
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function E(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function S(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function x(t) {
    var e = [null, null], l = E(t);
    return l === null || T(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function T(t, e, l, n) {
    for (; l !== null; ) {
      if (l === e) n.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (n.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && T(
        t,
        e,
        l.child,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function R(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(i(559));
    }
  }
  var X = null, L = null;
  function Z(t, e, l) {
    return t === l ? !0 : t === e ? (X = t, !0) : !1;
  }
  function B(t, e, l) {
    return t === l ? (L = t, !1) : t === e ? (L !== null && (X = t), !0) : !1;
  }
  function G(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function W(t, e, l) {
    for (var n = 0, u = t; u; u = l(u)) n++;
    u = 0;
    for (var c = e; c; c = l(c)) u++;
    for (; 0 < n - u; ) t = l(t), n--;
    for (; 0 < u - n; ) e = l(e), u--;
    for (; n--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var U = Object.assign, Q = /* @__PURE__ */ Symbol.for("react.element"), F = /* @__PURE__ */ Symbol.for("react.transitional.element"), K = /* @__PURE__ */ Symbol.for("react.portal"), dt = /* @__PURE__ */ Symbol.for("react.fragment"), I = /* @__PURE__ */ Symbol.for("react.strict_mode"), Ot = /* @__PURE__ */ Symbol.for("react.profiler"), _t = /* @__PURE__ */ Symbol.for("react.consumer"), mt = /* @__PURE__ */ Symbol.for("react.context"), J = /* @__PURE__ */ Symbol.for("react.forward_ref"), $ = /* @__PURE__ */ Symbol.for("react.suspense"), tt = /* @__PURE__ */ Symbol.for("react.suspense_list"), ot = /* @__PURE__ */ Symbol.for("react.memo"), C = /* @__PURE__ */ Symbol.for("react.lazy"), Bt = /* @__PURE__ */ Symbol.for("react.activity"), de = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Ke = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), M = /* @__PURE__ */ Symbol.for("react.view_transition"), k = /* @__PURE__ */ Symbol.for("react.recoverable"), at = Symbol.iterator;
  function lt(t) {
    return t === null || typeof t != "object" ? null : (t = at && t[at] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var vt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function yt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === vt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case dt:
        return "Fragment";
      case Ot:
        return "Profiler";
      case I:
        return "StrictMode";
      case $:
        return "Suspense";
      case tt:
        return "SuspenseList";
      case Bt:
        return "Activity";
      case M:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case K:
          return "Portal";
        case mt:
          return t.displayName || "Context";
        case _t:
          return (t._context.displayName || "Context") + ".Consumer";
        case J:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case ot:
          return e = t.displayName || null, e !== null ? e : yt(t.type) || "Memo";
        case C:
          e = t._payload, t = t._init;
          try {
            return yt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Ct = Array.isArray, nt = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ct = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Mt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, me = [], De = -1;
  function _e(t) {
    return { current: t };
  }
  function Y(t) {
    0 > De || (t.current = me[De], me[De] = null, De--);
  }
  function At(t, e) {
    De++, me[De] = t.current, t.current = e;
  }
  var qe = _e(null), Hl = _e(null), Kt = _e(null), ql = _e(null);
  function en(t, e) {
    switch (At(Kt, e), At(Hl, t), At(qe, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? S1(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = S1(e), t = T1(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    Y(qe), At(qe, t);
  }
  function Yl() {
    Y(qe), Y(Hl), Y(Kt);
  }
  function Me(t) {
    var e = t.memoizedState;
    e !== null && (sr._currentValue = e.memoizedState, At(ql, t)), e = qe.current;
    var l = T1(e, t.type);
    e !== l && (At(Hl, t), At(qe, l));
  }
  function ln(t) {
    Hl.current === t && (Y(qe), Y(Hl)), ql.current === t && (Y(ql), sr._currentValue = Mt);
  }
  var ge, Bl;
  function Re(t) {
    if (ge === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ge = e && e[1] || "", Bl = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ge + t + Bl;
  }
  var nn = !1;
  function ya(t, e) {
    if (!t || nn) return "";
    nn = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var j = function() {
                throw Error();
              };
              if (Object.defineProperty(j.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(j, []);
                } catch (et) {
                  var A = et;
                }
                Reflect.construct(t, [], j);
              } else {
                try {
                  j.call();
                } catch (et) {
                  A = et;
                }
                j = !1;
                try {
                  var H = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), j = !0, new t();
                } finally {
                  j && (H !== void 0 ? Object.defineProperty(t.prototype, "props", H) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (et) {
                A = et;
              }
              (j = t()) && typeof j.catch == "function" && j.catch(function() {
              });
            }
          } catch (et) {
            if (et && A && typeof et.stack == "string")
              return [et.stack, A.stack];
          }
          return [null, null];
        }
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        n.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var c = n.DetermineComponentFrameRoot(), m = c[0], p = c[1];
      if (m && p) {
        var O = m.split(`
`), D = p.split(`
`);
        for (u = n = 0; n < O.length && !O[n].includes("DetermineComponentFrameRoot"); )
          n++;
        for (; u < D.length && !D[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (n === O.length || u === D.length)
          for (n = O.length - 1, u = D.length - 1; 1 <= n && 0 <= u && O[n] !== D[u]; )
            u--;
        for (; 1 <= n && 0 <= u; n--, u--)
          if (O[n] !== D[u]) {
            if (n !== 1 || u !== 1)
              do
                if (n--, u--, 0 > u || O[n] !== D[u]) {
                  var q = `
` + O[n].replace(" at new ", " at ");
                  return t.displayName && q.includes("<anonymous>") && (q = q.replace("<anonymous>", t.displayName)), q;
                }
              while (1 <= n && 0 <= u);
            break;
          }
      }
    } finally {
      nn = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? Re(l) : "";
  }
  function ze(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Re(t.type);
      case 16:
        return Re("Lazy");
      case 13:
        return t.child !== e && e !== null ? Re("Suspense Fallback") : Re("Suspense");
      case 19:
        return Re("SuspenseList");
      case 0:
      case 15:
        return ya(t.type, !1);
      case 11:
        return ya(t.type.render, !1);
      case 1:
        return ya(t.type, !0);
      case 31:
        return Re("Activity");
      case 30:
        return Re("ViewTransition");
      default:
        return "";
    }
  }
  function qi(t) {
    try {
      var e = "", l = null;
      do
        e += ze(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var an = Object.prototype.hasOwnProperty, $n = h.unstable_scheduleCallback, Wn = h.unstable_cancelCallback, Pn = h.unstable_shouldYield, ba = h.unstable_requestPaint, gt = h.unstable_now, Ea = h.unstable_getCurrentPriorityLevel, Ll = h.unstable_ImmediatePriority, Xl = h.unstable_UserBlockingPriority, _l = h.unstable_NormalPriority, Sa = h.unstable_LowPriority, Ta = h.unstable_IdlePriority, Vn = h.log, Yi = h.unstable_setDisableYieldValue, bt = null, ft = null;
  function Nt(t) {
    if (typeof Vn == "function" && Yi(t), ft && typeof ft.setStrictMode == "function")
      try {
        ft.setStrictMode(bt, t);
      } catch {
      }
  }
  var P = Math.clz32 ? Math.clz32 : Tt, St = Math.log, ht = Math.LN2;
  function Tt(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (St(t) / ht | 0) | 0;
  }
  var be = 256, Dt = 262144, ce = 4194304;
  function pe(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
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
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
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
        return t;
    }
  }
  function ue(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var u = 0, c = t.suspendedLanes, m = t.pingedLanes;
    t = t.warmLanes;
    var p = n & 134217727;
    return p !== 0 ? (n = p & ~c, n !== 0 ? u = pe(n) : (m &= p, m !== 0 ? u = pe(m) : l || (l = p & ~t, l !== 0 && (u = pe(l))))) : (p = n & ~c, p !== 0 ? u = pe(p) : m !== 0 ? u = pe(m) : l || (l = n & ~t, l !== 0 && (u = pe(l)))), u === 0 ? 0 : e !== 0 && e !== u && (e & c) === 0 && (c = u & -u, l = e & -e, c >= l || c === 32 && (l & 4194048) !== 0) ? e : u;
  }
  function $t(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Wt(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var n = 31 - P(l), u = 1 << n;
        e |= t[n], l &= ~u;
      }
    return e;
  }
  function un(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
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
        return e + 5e3;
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
  function se() {
    var t = ce;
    return ce <<= 1, (ce & 62914560) === 0 && (ce = 4194304), t;
  }
  function ul(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function pl(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Je(t, e, l, n, u, c) {
    var m = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var p = t.entanglements, O = t.expirationTimes, D = t.hiddenUpdates;
    for (l = m & ~l; 0 < l; ) {
      var q = 31 - P(l), j = 1 << q;
      p[q] = 0, O[q] = -1;
      var A = D[q];
      if (A !== null)
        for (D[q] = null, q = 0; q < A.length; q++) {
          var H = A[q];
          H !== null && (H.lane &= -536870913);
        }
      l &= ~j;
    }
    n !== 0 && Ye(t, n, 0), c !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= c & ~(m & ~e));
  }
  function Ye(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var n = 31 - P(e);
    t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930;
  }
  function Fe(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var n = 31 - P(l), u = 1 << n;
      u & e | t[n] & e && (t[n] |= e), l &= ~u;
    }
  }
  function In(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : Qa(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function Qa(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Be(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function xe() {
    var t = ct.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : up(t.type));
  }
  function rn(t, e) {
    var l = ct.p;
    try {
      return ct.p = t, e();
    } finally {
      ct.p = l;
    }
  }
  var fn = Math.random().toString(36).slice(2), Le = "__reactFiber$" + fn, Xe = "__reactProps$" + fn, rl = "__reactContainer$" + fn, ka = "__reactEvents$" + fn, Ou = "__reactListeners$" + fn, ta = "__reactHandles$" + fn, lm = "__reactResources$" + fn, qr = "__reactMarker$" + fn, fc = "__reactLoad$" + fn;
  function cc(t) {
    delete t[Le], delete t[Xe], delete t[Ou], delete t[ta];
  }
  function Bi(t) {
    var e;
    if (e = t[Le]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[rl] || l[Le]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = X1(t); t !== null; ) {
            if (l = t[Le]) return l;
            t = X1(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Mu(t) {
    if (t = t[Le] || t[rl]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Yr(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(i(33));
  }
  function zu(t) {
    var e = t[lm];
    return e || (e = t[lm] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Ie(t) {
    t[qr] = !0;
  }
  function nm(t) {
    t[fc] = void 0;
  }
  var am = /* @__PURE__ */ new Set(), im = {};
  function Li(t, e) {
    xu(t, e), xu(t + "Capture", e);
  }
  function xu(t, e) {
    for (im[t] = e, t = 0; t < e.length; t++)
      am.add(e[t]);
  }
  var xy = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), um = {}, rm = {};
  function Cy(t) {
    return an.call(rm, t) ? !0 : an.call(um, t) ? !1 : xy.test(t) ? rm[t] = !0 : (um[t] = !0, !1);
  }
  var kt = !1;
  function fm() {
    var t = kt;
    return kt = !1, t;
  }
  function sc(t, e, l) {
    if (Cy(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var n = e.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function oc(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function Oa(t, e, l, n) {
    if (n === null) t.removeAttribute(l);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, n);
    }
  }
  function cn(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function cm(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Ay(t, e, l) {
    var n = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var u = n.get, c = n.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(m) {
          l = "" + m, c.call(this, m);
        }
      }), Object.defineProperty(t, e, {
        enumerable: n.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(m) {
          l = "" + m;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function po(t) {
    if (!t._valueTracker) {
      var e = cm(t) ? "checked" : "value";
      t._valueTracker = Ay(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function sm(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), n = "";
    return t && (n = cm(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== l ? (e.setValue(t), !0) : !1;
  }
  var Ny = /[\n"\\]/g;
  function xn(t) {
    return t.replace(
      Ny,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function vo(t, e, l, n, u, c, m, p) {
    t.name = "", m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? t.type = m : t.removeAttribute("type"), e != null ? m === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + cn(e)) : t.value !== "" + cn(e) && (t.value = "" + cn(e)) : m !== "submit" && m !== "reset" || t.removeAttribute("value"), e != null ? m === "number" && t.value == e ? yo(t, cn(t.value)) : yo(t, cn(e)) : l != null ? yo(t, cn(l)) : n != null && t.removeAttribute("value"), u == null && c != null && (t.defaultChecked = !!c), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" ? t.name = "" + cn(p) : t.removeAttribute("name");
  }
  function om(t, e, l, n, u, c, m, p) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.type = c), e != null || l != null) {
      if (!(c !== "submit" && c !== "reset" || e != null)) {
        po(t);
        return;
      }
      l = l != null ? "" + cn(l) : "", e = e != null ? "" + cn(e) : l, p || e === t.value || (t.value = e), t.defaultValue = e;
    }
    n = n ?? u, n = typeof n != "function" && typeof n != "symbol" && !!n, t.checked = p ? t.checked : !!n, t.defaultChecked = !!n, m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" && (t.name = m), po(t);
  }
  function yo(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Cu(t, e, l, n) {
    if (t = t.options, e) {
      e = {};
      for (var u = 0; u < l.length; u++)
        e["$" + l[u]] = !0;
      for (l = 0; l < t.length; l++)
        u = e.hasOwnProperty("$" + t[l].value), t[l].selected !== u && (t[l].selected = u), u && n && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + cn(l), e = null, u = 0; u < t.length; u++) {
        if (t[u].value === l) {
          t[u].selected = !0, n && (t[u].defaultSelected = !0);
          return;
        }
        e !== null || t[u].disabled || (e = t[u]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function hm(t, e, l) {
    if (e != null && (e = "" + cn(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + cn(l) : "";
  }
  function dm(t, e, l, n) {
    if (e == null) {
      if (n != null) {
        if (l != null) throw Error(i(92));
        if (Ct(n)) {
          if (1 < n.length) throw Error(i(93));
          n = n[0];
        }
        l = n;
      }
      l == null && (l = ""), e = l;
    }
    l = cn(e), t.defaultValue = l, n = t.textContent, n === l && n !== "" && n !== null && (t.value = n), po(t);
  }
  function Au(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Dy = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function mm(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, l) : typeof l != "number" || l === 0 || Dy.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function gm(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(i(62));
    if (t = t.style, l != null) {
      for (var n in l)
        !l.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "", kt = !0);
      for (var u in e)
        n = e[u], e.hasOwnProperty(u) && l[u] !== n && (mm(t, u, n), kt = !0);
    } else
      for (var c in e)
        e.hasOwnProperty(c) && mm(t, c, e[c]);
  }
  function bo(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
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
  var Ry = /* @__PURE__ */ new Map([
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
    ["maskType", "mask-type"],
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
  ]), wy = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function hc(t) {
    return wy.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function ea() {
  }
  var Eo = null;
  function So(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Nu = null, Du = null;
  function _m(t) {
    var e = Mu(t);
    if (e && (t = e.stateNode)) {
      var l = t[Xe] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (vo(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + xn(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var n = l[e];
              if (n !== t && n.form === t.form) {
                var u = n[Xe] || null;
                if (!u) throw Error(i(90));
                vo(
                  n,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              n = l[e], n.form === t.form && sm(n);
          }
          break t;
        case "textarea":
          hm(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Cu(t, !!l.multiple, e, !1);
      }
    }
  }
  var To = !1;
  function pm(t, e, l) {
    if (To) return t(e, l);
    To = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if (To = !1, (Nu !== null || Du !== null) && (hs(), Nu && (e = Nu, t = Du, Du = Nu = null, _m(e), t)))
        for (e = 0; e < t.length; e++) _m(t[e]);
    }
  }
  function Br(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var n = l[Xe] || null;
    if (n === null) return null;
    l = n[e];
    t: switch (e) {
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
        (n = !n.disabled) || (t = t.type, n = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !n;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        i(231, e, typeof l)
      );
    return l;
  }
  var Ma = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Oo = !1;
  if (Ma)
    try {
      var Lr = {};
      Object.defineProperty(Lr, "passive", {
        get: function() {
          Oo = !0;
        }
      }), window.addEventListener("test", Lr, Lr), window.removeEventListener("test", Lr, Lr);
    } catch {
      Oo = !1;
    }
  var Ka = null, Mo = null, dc = null;
  function vm() {
    if (dc) return dc;
    var t, e = Mo, l = e.length, n, u = "value" in Ka ? Ka.value : Ka.textContent, c = u.length;
    for (t = 0; t < l && e[t] === u[t]; t++) ;
    var m = l - t;
    for (n = 1; n <= m && e[l - n] === u[c - n]; n++) ;
    return dc = u.slice(t, 1 < n ? 1 - n : void 0);
  }
  function mc(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function gc() {
    return !0;
  }
  function ym() {
    return !1;
  }
  function Ol(t) {
    function e(l, n, u, c, m) {
      this._reactName = l, this._targetInst = u, this.type = n, this.nativeEvent = c, this.target = m, this.currentTarget = null;
      for (var p in t)
        t.hasOwnProperty(p) && (l = t[p], this[p] = l ? l(c) : c[p]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? gc : ym, this.isPropagationStopped = ym, this;
    }
    return U(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = gc);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = gc);
      },
      persist: function() {
      },
      isPersistent: gc
    }), e;
  }
  var Ja = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, _c = Ol(Ja), Xr = U({}, Ja, { view: 0, detail: 0 }), Uy = Ol(Xr), zo, xo, Gr, pc = U({}, Xr, {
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
    getModifierState: Ao,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Gr && (Gr && t.type === "mousemove" ? (zo = t.screenX - Gr.screenX, xo = t.screenY - Gr.screenY) : xo = zo = 0, Gr = t), zo);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : xo;
    }
  }), bm = Ol(pc), Hy = U({}, pc, { dataTransfer: 0 }), qy = Ol(Hy), Yy = U({}, Xr, { relatedTarget: 0 }), Co = Ol(Yy), By = U({}, Ja, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ly = Ol(By), Xy = U({}, Ja, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Gy = Ol(Xy), Vy = U({}, Ja, { data: 0 }), Em = Ol(Vy), jy = {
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
  }, Zy = {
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
  }, Qy = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function ky(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Qy[t]) ? !!e[t] : !1;
  }
  function Ao() {
    return ky;
  }
  var Ky = U({}, Xr, {
    key: function(t) {
      if (t.key) {
        var e = jy[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = mc(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Zy[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ao,
    charCode: function(t) {
      return t.type === "keypress" ? mc(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? mc(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Jy = Ol(Ky), Fy = U({}, pc, {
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
  }), Sm = Ol(Fy), $y = U({}, Ja, { submitter: 0 }), Wy = Ol($y), Py = U({}, Xr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ao
  }), Iy = Ol(Py), t2 = U({}, Ja, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), e2 = Ol(t2), l2 = U({}, pc, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), n2 = Ol(l2), a2 = U({}, Ja, {
    newState: 0,
    oldState: 0,
    source: 0
  }), i2 = Ol(a2), u2 = [9, 13, 27, 32], No = Ma && "CompositionEvent" in window, Vr = null;
  Ma && "documentMode" in document && (Vr = document.documentMode);
  var r2 = Ma && "TextEvent" in window && !Vr, Tm = Ma && (!No || Vr && 8 < Vr && 11 >= Vr), Om = " ", Mm = !1;
  function zm(t, e) {
    switch (t) {
      case "keyup":
        return u2.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function xm(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ru = !1;
  function f2(t, e) {
    switch (t) {
      case "compositionend":
        return xm(e);
      case "keypress":
        return e.which !== 32 ? null : (Mm = !0, Om);
      case "textInput":
        return t = e.data, t === Om && Mm ? null : t;
      default:
        return null;
    }
  }
  function c2(t, e) {
    if (Ru)
      return t === "compositionend" || !No && zm(t, e) ? (t = vm(), dc = Mo = Ka = null, Ru = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Tm && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var s2 = {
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
  function Cm(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!s2[t.type] : e === "textarea";
  }
  function Am(t, e, l, n) {
    Nu ? Du ? Du.push(n) : Du = [n] : Nu = n, e = vs(e, "onChange"), 0 < e.length && (l = new _c(
      "onChange",
      "change",
      null,
      l,
      n
    ), t.push({ event: l, listeners: e }));
  }
  var jr = null, Zr = null;
  function o2(t) {
    _1(t, 0);
  }
  function vc(t) {
    var e = Yr(t);
    if (sm(e)) return t;
  }
  function Nm(t, e) {
    if (t === "change") return e;
  }
  var Dm = !1;
  if (Ma) {
    var Do;
    if (Ma) {
      var Ro = "oninput" in document;
      if (!Ro) {
        var Rm = document.createElement("div");
        Rm.setAttribute("oninput", "return;"), Ro = typeof Rm.oninput == "function";
      }
      Do = Ro;
    } else Do = !1;
    Dm = Do && (!document.documentMode || 9 < document.documentMode);
  }
  function wm() {
    jr && (jr.detachEvent("onpropertychange", Um), Zr = jr = null);
  }
  function Um(t) {
    if (t.propertyName === "value" && vc(Zr)) {
      var e = [];
      Am(
        e,
        Zr,
        t,
        So(t)
      ), pm(o2, e);
    }
  }
  function h2(t, e, l) {
    t === "focusin" ? (wm(), jr = e, Zr = l, jr.attachEvent("onpropertychange", Um)) : t === "focusout" && wm();
  }
  function d2(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return vc(Zr);
  }
  function m2(t, e) {
    if (t === "click") return vc(e);
  }
  function g2(t, e) {
    if (t === "input" || t === "change")
      return vc(e);
  }
  function _2(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var sn = typeof Object.is == "function" ? Object.is : _2;
  function Qr(t, e) {
    if (sn(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var u = l[n];
      if (!an.call(e, u) || !sn(t[u], e[u]))
        return !1;
    }
    return !0;
  }
  function wo(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Hm(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function qm(t, e) {
    var l = Hm(t);
    t = 0;
    for (var n; l; ) {
      if (l.nodeType === 3) {
        if (n = t + l.textContent.length, t <= e && n >= e)
          return { node: l, offset: e - t };
        t = n;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Hm(l);
    }
  }
  function Ym(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Ym(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Bm(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = wo(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = wo(t.document);
    }
    return e;
  }
  function Uo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var p2 = Ma && "documentMode" in document && 11 >= document.documentMode, wu = null, Ho = null, kr = null, qo = !1;
  function Lm(t, e, l) {
    var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    qo || wu == null || wu !== wo(n) || (n = wu, "selectionStart" in n && Uo(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), kr && Qr(kr, n) || (kr = n, n = vs(Ho, "onSelect"), 0 < n.length && (e = new _c(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: n }), e.target = wu)));
  }
  function Xi(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var Uu = {
    animationend: Xi("Animation", "AnimationEnd"),
    animationiteration: Xi("Animation", "AnimationIteration"),
    animationstart: Xi("Animation", "AnimationStart"),
    transitionrun: Xi("Transition", "TransitionRun"),
    transitionstart: Xi("Transition", "TransitionStart"),
    transitioncancel: Xi("Transition", "TransitionCancel"),
    transitionend: Xi("Transition", "TransitionEnd")
  }, Yo = {}, Xm = {};
  Ma && (Xm = document.createElement("div").style, "AnimationEvent" in window || (delete Uu.animationend.animation, delete Uu.animationiteration.animation, delete Uu.animationstart.animation), "TransitionEvent" in window || delete Uu.transitionend.transition);
  function Gi(t) {
    if (Yo[t]) return Yo[t];
    if (!Uu[t]) return t;
    var e = Uu[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Xm)
        return Yo[t] = e[l];
    return t;
  }
  var Gm = Gi("animationend"), Vm = Gi("animationiteration"), jm = Gi("animationstart"), v2 = Gi("transitionrun"), y2 = Gi("transitionstart"), b2 = Gi("transitioncancel"), Zm = Gi("transitionend"), Qm = /* @__PURE__ */ new Map(), Bo = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Bo.push("scrollEnd");
  function jn(t, e) {
    Qm.set(t, e), Li(e, [t]);
  }
  var E2 = 0;
  function za(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Kn.identifierPrefix;
    var l = E2++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function km(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = tr;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var u = t[l[n]];
        if (u != null) {
          if (u === "none") return "none";
          e = e == null ? u : e + (" " + u);
        }
      }
    return e ?? t.default;
  }
  function xa(t, e) {
    return t = km(t), e = km(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var yc = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Cn = [], Hu = 0, Lo = 0;
  function bc() {
    for (var t = Hu, e = Lo = Hu = 0; e < t; ) {
      var l = Cn[e];
      Cn[e++] = null;
      var n = Cn[e];
      Cn[e++] = null;
      var u = Cn[e];
      Cn[e++] = null;
      var c = Cn[e];
      if (Cn[e++] = null, n !== null && u !== null) {
        var m = n.pending;
        m === null ? u.next = u : (u.next = m.next, m.next = u), n.pending = u;
      }
      c !== 0 && Km(l, u, c);
    }
  }
  function Ec(t, e, l, n) {
    Cn[Hu++] = t, Cn[Hu++] = e, Cn[Hu++] = l, Cn[Hu++] = n, Lo |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
  }
  function Xo(t, e, l, n) {
    return Ec(t, e, l, n), Sc(t);
  }
  function Vi(t, e) {
    return Ec(t, null, null, e), Sc(t);
  }
  function Km(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var u = !1, c = t.return; c !== null; )
      c.childLanes |= l, n = c.alternate, n !== null && (n.childLanes |= l), c.tag === 22 && (t = c.stateNode, t === null || t._visibility & 1 || (u = !0)), t = c, c = c.return;
    return t.tag === 3 ? (c = t.stateNode, u && e !== null && (u = 31 - P(l), t = c.hiddenUpdates, n = t[u], n === null ? t[u] = [e] : n.push(e), e.lane = l | 536870912), c) : null;
  }
  function Sc(t) {
    if (50 < gf)
      throw gf = 0, os = null, Error(i(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var qu = {};
  function S2(t, e, l, n) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Gl(t, e, l, n) {
    return new S2(t, e, l, n);
  }
  function Go(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Ca(t, e) {
    var l = t.alternate;
    return l === null ? (l = Gl(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function Jm(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Tc(t, e, l, n, u, c) {
    var m = 0;
    if (n = t, typeof n == "function") Go(n) && (m = 1);
    else if (typeof n == "string")
      m = $b(
        t,
        l,
        qe.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (n) {
        case Bt:
          return t = Gl(31, l, e, u), t.elementType = Bt, t.lanes = c, t;
        case dt:
          return ji(l.children, u, c, e);
        case I:
          m = 8, u |= 24;
          break;
        case Ot:
          return t = Gl(12, l, e, u | 2), t.elementType = Ot, t.lanes = c, t;
        case $:
          return t = Gl(13, l, e, u), t.elementType = $, t.lanes = c, t;
        case tt:
          return t = Gl(19, l, e, u), t.elementType = tt, t.lanes = c, t;
        case de:
        case M:
          return t = u | 32, t = Gl(30, l, e, t), t.elementType = M, t.lanes = c, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof n == "object" && n !== null)
            switch (n.$$typeof) {
              case mt:
                m = 10;
                break t;
              case _t:
                m = 9;
                break t;
              case J:
                m = 11;
                break t;
              case ot:
                m = 14;
                break t;
              case C:
                m = 16, n = null;
                break t;
            }
          m = 29, l = Error(
            i(130, t === null ? "null" : typeof t, "")
          ), n = null;
      }
    return e = Gl(m, l, e, u), e.elementType = t, e.type = n, e.lanes = c, e;
  }
  function ji(t, e, l, n) {
    return t = Gl(7, t, n, e), t.lanes = l, t;
  }
  function Vo(t, e, l) {
    return t = Gl(6, t, null, e), t.lanes = l, t;
  }
  function Fm(t) {
    var e = Gl(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function jo(t, e, l) {
    return e = Gl(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var $m = /* @__PURE__ */ new WeakMap();
  function An(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = $m.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: qi(e)
      }, $m.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: qi(e)
    };
  }
  var Yu = [], Bu = 0, Oc = null, Kr = 0, Nn = [], Dn = 0, Fa = null, la = 1, na = "";
  function Aa(t, e) {
    Yu[Bu++] = Kr, Yu[Bu++] = Oc, Oc = t, Kr = e;
  }
  function Wm(t, e, l) {
    Nn[Dn++] = la, Nn[Dn++] = na, Nn[Dn++] = Fa, Fa = t;
    var n = la;
    t = na;
    var u = 32 - P(n) - 1;
    n &= ~(1 << u), l += 1;
    var c = 32 - P(e) + u;
    if (30 < c) {
      var m = u - u % 5;
      c = (n & (1 << m) - 1).toString(32), n >>= m, u -= m, la = 1 << 32 - P(e) + u | l << u | n, na = c + t;
    } else
      la = 1 << c | l << u | n, na = t;
  }
  function Mc(t) {
    t.return !== null && (Aa(t, 1), Wm(t, 1, 0));
  }
  function Zo(t) {
    for (; t === Oc; )
      Oc = Yu[--Bu], Yu[Bu] = null, Kr = Yu[--Bu], Yu[Bu] = null;
    for (; t === Fa; )
      Fa = Nn[--Dn], Nn[Dn] = null, na = Nn[--Dn], Nn[Dn] = null, la = Nn[--Dn], Nn[Dn] = null;
  }
  function Pm(t, e) {
    Nn[Dn++] = la, Nn[Dn++] = na, Nn[Dn++] = Fa, la = e.id, na = e.overflow, Fa = t;
  }
  var tl = null, oe = null, wt = !1, $a = null, Rn = !1, Qo = Error(i(519));
  function Wa(t) {
    var e = Error(
      i(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Jr(An(e, t)), Qo;
  }
  function Im(t) {
    var e = t.stateNode, l = t.type, n = t.memoizedProps;
    switch (e[Le] = t, e[Xe] = n, l) {
      case "dialog":
        Xt("cancel", e), Xt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Xt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < pf.length; l++)
          Xt(pf[l], e);
        break;
      case "source":
        Xt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Xt("error", e), Xt("load", e);
        break;
      case "details":
        Xt("toggle", e);
        break;
      case "input":
        Xt("invalid", e), om(
          e,
          n.value,
          n.defaultValue,
          n.checked,
          n.defaultChecked,
          n.type,
          n.name,
          !0
        );
        break;
      case "select":
        Xt("invalid", e);
        break;
      case "textarea":
        Xt("invalid", e), dm(e, n.value, n.defaultValue, n.children);
    }
    l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || n.suppressHydrationWarning === !0 || b1(e.textContent, l) ? (n.popover != null && (Xt("beforetoggle", e), Xt("toggle", e)), n.onScroll != null && Xt("scroll", e), n.onScrollEnd != null && Xt("scrollend", e), n.onClick != null && (e.onclick = ea), e = !0) : e = !1, e || Wa(t, !0);
  }
  function zc(t) {
    for (tl = t.return; tl; )
      switch (tl.tag) {
        case 5:
        case 31:
        case 13:
          Rn = !1;
          return;
        case 27:
        case 3:
          Rn = !0;
          return;
        default:
          tl = tl.return;
      }
  }
  function Lu(t) {
    if (t !== tl) return !1;
    if (!wt) return zc(t), wt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Ed(t.type, t.memoizedProps)), l = !l), l && oe && Wa(t), zc(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(i(317));
      oe = L1(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(i(317));
      oe = L1(t);
    } else
      e === 27 ? (e = oe, di(t.type) ? (t = Nd, Nd = null, oe = t) : oe = e) : oe = tl ? Un(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Zi() {
    oe = tl = null, wt = !1;
  }
  function ko() {
    var t = $a;
    return t !== null && (Zl === null ? Zl = t : Zl.push.apply(
      Zl,
      t
    ), $a = null), t;
  }
  function Jr(t) {
    $a === null ? $a = [t] : $a.push(t);
  }
  var Ko = _e(null), Qi = null, Na = null;
  function Pa(t, e, l) {
    At(Ko, e._currentValue), e._currentValue = l;
  }
  function Da(t) {
    t._currentValue = Ko.current, Y(Ko);
  }
  function xc(t, e, l) {
    for (; t !== null; ) {
      var n = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Jo(t, e, l, n) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var c = u.dependencies;
      if (c !== null) {
        var m = u.child;
        c = c.firstContext;
        t: for (; c !== null; ) {
          var p = c;
          c = u;
          for (var O = 0; O < e.length; O++)
            if (p.context === e[O]) {
              c.lanes |= l, p = c.alternate, p !== null && (p.lanes |= l), xc(
                c.return,
                l,
                t
              ), n || (m = null);
              break t;
            }
          c = p.next;
        }
      } else if (u.tag === 18) {
        if (m = u.return, m === null) throw Error(i(341));
        m.lanes |= l, c = m.alternate, c !== null && (c.lanes |= l), xc(m, l, t), m = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= l, m = u.alternate, m !== null && (m.lanes |= l), xc(
          u.return,
          l,
          t
        ), m = u.child, m = m !== null ? m.sibling : null) : m = u.child;
      if (m !== null) m.return = u;
      else
        for (m = u; m !== null; ) {
          if (m === t) {
            m = null;
            break;
          }
          if (u = m.sibling, u !== null) {
            u.return = m.return, m = u;
            break;
          }
          m = m.return;
        }
      u = m;
    }
  }
  function ki(t, e, l, n) {
    t = null;
    for (var u = e, c = !1; u !== null; ) {
      if (!c) {
        if ((u.flags & 524288) !== 0) c = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var m = u.alternate;
        if (m === null) throw Error(i(387));
        if (m = m.memoizedProps, m !== null) {
          var p = u.type;
          sn(u.pendingProps.value, m.value) || (t !== null ? t.push(p) : t = [p]);
        }
      } else if (u === ql.current) {
        if (m = u.alternate, m === null) throw Error(i(387));
        m.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(sr) : t = [sr]);
      }
      u = u.return;
    }
    return t !== null && Jo(
      e,
      t,
      l,
      n
    ), e.flags |= 262144, t !== null;
  }
  function Cc(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!sn(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Ki(t) {
    Qi = t, Na = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function fl(t) {
    return tg(Qi, t);
  }
  function Ac(t, e) {
    return Qi === null && Ki(t), tg(t, e);
  }
  function tg(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, Na === null) {
      if (t === null) throw Error(i(308));
      Na = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Na = Na.next = e;
    return l;
  }
  var T2 = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, n) {
        t.push(n);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, O2 = h.unstable_scheduleCallback, M2 = h.unstable_NormalPriority, Ge = {
    $$typeof: mt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Fo() {
    return {
      controller: new T2(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Fr(t) {
    t.refCount--, t.refCount === 0 && O2(M2, function() {
      t.controller.abort();
    });
  }
  function eg(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var n = e[t];
        l.indexOf(n) === -1 && l.push(n);
      }
    }
  }
  var $r = null;
  function z2(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Wr = null, $o = 0, Ji = 0, Xu = null;
  function x2(t, e) {
    if (Wr === null) {
      var l = Wr = [];
      $o = 0, Ji = hd(), Xu = {
        status: "pending",
        value: void 0,
        then: function(n) {
          l.push(n);
        }
      };
    }
    return $o++, e.then(lg, lg), e;
  }
  function lg() {
    if (--$o === 0 && ($r = null, Wr !== null)) {
      Xu !== null && (Xu.status = "fulfilled");
      var t = Wr;
      Wr = null, Ji = 0, Xu = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function C2(t, e) {
    var l = [], n = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        l.push(u);
      }
    };
    return t.then(
      function() {
        n.status = "fulfilled", n.value = e;
        for (var u = 0; u < l.length; u++) (0, l[u])(e);
      },
      function(u) {
        for (n.status = "rejected", n.reason = u, u = 0; u < l.length; u++)
          (0, l[u])(void 0);
      }
    ), n;
  }
  var ng = nt.S;
  nt.S = function(t, e) {
    if (F_ = gt(), typeof e == "object" && e !== null && typeof e.then == "function" && x2(t, e), $r !== null)
      for (var l = ar; l !== null; )
        eg(l, $r), l = l.next;
    if (l = t.types, l !== null) {
      for (var n = ar; n !== null; )
        eg(n, l), n = n.next;
      if (Ji !== 0) {
        n = $r, n === null && (n = $r = []);
        for (var u = 0; u < l.length; u++) {
          var c = l[u];
          n.indexOf(c) === -1 && n.push(c);
        }
      }
    }
    ng !== null && ng(t, e);
  };
  var Fi = _e(null);
  function Wo() {
    var t = Fi.current;
    return t !== null ? t : re.pooledCache;
  }
  function Nc(t, e) {
    e === null ? At(Fi, Fi.current) : At(Fi, e.pool);
  }
  function ag() {
    var t = Wo();
    return t === null ? null : { parent: Ge._currentValue, pool: t };
  }
  var Gu = Error(i(460)), Po = Error(i(474)), Dc = Error(i(542)), Rc = { then: function() {
  } };
  function ig(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function ug(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(ea, ea), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, fg(t), t === void 0 && !("reason" in e) ? Error(i(600)) : t;
      default:
        if (typeof e.status == "string") e.then(ea, ea);
        else {
          if (t = re, t !== null && 100 < t.shellSuspendCounter)
            throw Error(i(482));
          t = e, t.status = "pending", t.then(
            function(n) {
              if (e.status === "pending") {
                var u = e;
                u.status = "fulfilled", u.value = n;
              }
            },
            function(n) {
              if (e.status === "pending") {
                var u = e;
                u.status = "rejected", u.reason = n;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, fg(t), t;
        }
        throw Wi = e, Gu;
    }
  }
  function $i(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Wi = l, Gu) : l;
    }
  }
  var Wi = null;
  function rg() {
    if (Wi === null) throw Error(i(459));
    var t = Wi;
    return Wi = null, t;
  }
  function fg(t) {
    if (t === Gu || t === Dc)
      throw Error(i(483));
  }
  var Vu = null, Pr = 0;
  function wc(t) {
    var e = Pr;
    return Pr += 1, Vu === null && (Vu = []), ug(Vu, t, e);
  }
  function Ia(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Uc(t, e) {
    throw e.$$typeof === Q ? Error(i(525)) : (t = Object.prototype.toString.call(e), Error(
      i(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function cg(t) {
    function e(N, z) {
      if (t) {
        var w = N.deletions;
        w === null ? (N.deletions = [z], N.flags |= 16) : w.push(z);
      }
    }
    function l(N, z) {
      if (!t) return null;
      for (; z !== null; )
        e(N, z), z = z.sibling;
      return null;
    }
    function n(N) {
      for (var z = /* @__PURE__ */ new Map(); N !== null; )
        N.key === null ? z.set(N.index, N) : z.set(N.key, N), N = N.sibling;
      return z;
    }
    function u(N, z) {
      return N = Ca(N, z), N.index = 0, N.sibling = null, N;
    }
    function c(N, z, w) {
      return N.index = w, t ? (w = N.alternate, w !== null ? (w = w.index, w < z ? (N.flags |= 2, z) : w) : (N.flags |= 134217730, z)) : (N.flags |= 1048576, z);
    }
    function m(N) {
      return t && N.alternate === null && (N.flags |= 134217730), N;
    }
    function p(N, z, w, V) {
      return z === null || z.tag !== 6 ? (z = Vo(w, N.mode, V), z.return = N, z) : (z = u(z, w), z.return = N, z);
    }
    function O(N, z, w, V) {
      var it = w.type;
      return it === dt ? (N = q(
        N,
        z,
        w.props.children,
        V,
        w.key
      ), Ia(N, w), N) : z !== null && (z.elementType === it || typeof it == "object" && it !== null && it.$$typeof === C && $i(it) === z.type) ? (z = u(z, w.props), Ia(z, w), z.return = N, z) : (z = Tc(
        w.type,
        w.key,
        w.props,
        null,
        N.mode,
        V
      ), Ia(z, w), z.return = N, z);
    }
    function D(N, z, w, V) {
      return z === null || z.tag !== 4 || z.stateNode.containerInfo !== w.containerInfo || z.stateNode.implementation !== w.implementation ? (z = jo(w, N.mode, V), z.return = N, z) : (z = u(z, w.children || []), z.return = N, z);
    }
    function q(N, z, w, V, it) {
      return z === null || z.tag !== 7 ? (z = ji(
        w,
        N.mode,
        V,
        it
      ), z.return = N, z) : (z = u(z, w), z.return = N, z);
    }
    function j(N, z, w) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return z = Vo(
          "" + z,
          N.mode,
          w
        ), z.return = N, z;
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case F:
            return w = Tc(
              z.type,
              z.key,
              z.props,
              null,
              N.mode,
              w
            ), Ia(w, z), w.return = N, w;
          case K:
            return z = jo(
              z,
              N.mode,
              w
            ), z.return = N, z;
          case C:
            return z = $i(z), j(N, z, w);
        }
        if (Ct(z) || lt(z))
          return z = ji(
            z,
            N.mode,
            w,
            null
          ), z.return = N, z;
        if (typeof z.then == "function")
          return j(N, wc(z), w);
        if (z.$$typeof === mt)
          return j(
            N,
            Ac(N, z),
            w
          );
        Uc(N, z);
      }
      return null;
    }
    function A(N, z, w, V) {
      var it = z !== null ? z.key : null;
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return it !== null ? null : p(N, z, "" + w, V);
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case F:
            return w.key === it ? O(N, z, w, V) : null;
          case K:
            return w.key === it ? D(N, z, w, V) : null;
          case C:
            return w = $i(w), A(N, z, w, V);
        }
        if (Ct(w) || lt(w))
          return it !== null ? null : q(N, z, w, V, null);
        if (typeof w.then == "function")
          return A(
            N,
            z,
            wc(w),
            V
          );
        if (w.$$typeof === mt)
          return A(
            N,
            z,
            Ac(N, w),
            V
          );
        Uc(N, w);
      }
      return null;
    }
    function H(N, z, w, V, it) {
      if (typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint")
        return N = N.get(w) || null, p(z, N, "" + V, it);
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case F:
            return N = N.get(
              V.key === null ? w : V.key
            ) || null, O(z, N, V, it);
          case K:
            return N = N.get(
              V.key === null ? w : V.key
            ) || null, D(z, N, V, it);
          case C:
            return V = $i(V), H(
              N,
              z,
              w,
              V,
              it
            );
        }
        if (Ct(V) || lt(V))
          return N = N.get(w) || null, q(z, N, V, it, null);
        if (typeof V.then == "function")
          return H(
            N,
            z,
            w,
            wc(V),
            it
          );
        if (V.$$typeof === mt)
          return H(
            N,
            z,
            w,
            Ac(z, V),
            it
          );
        Uc(z, V);
      }
      return null;
    }
    function et(N, z, w, V) {
      for (var it = null, Vt = null, st = z, pt = z = 0, Ze = null; st !== null && pt < w.length; pt++) {
        st.index > pt ? (Ze = st, st = null) : Ze = st.sibling;
        var Qt = A(
          N,
          st,
          w[pt],
          V
        );
        if (Qt === null) {
          st === null && (st = Ze);
          break;
        }
        t && st && Qt.alternate === null && e(N, st), z = c(Qt, z, pt), Vt === null ? it = Qt : Vt.sibling = Qt, Vt = Qt, st = Ze;
      }
      if (pt === w.length)
        return l(N, st), wt && Aa(N, pt), it;
      if (st === null) {
        for (; pt < w.length; pt++)
          st = j(N, w[pt], V), st !== null && (z = c(
            st,
            z,
            pt
          ), Vt === null ? it = st : Vt.sibling = st, Vt = st);
        return wt && Aa(N, pt), it;
      }
      for (st = n(st); pt < w.length; pt++)
        Ze = H(
          st,
          N,
          pt,
          w[pt],
          V
        ), Ze !== null && (t && (Qt = Ze.alternate, Qt !== null && st.delete(Qt.key === null ? pt : Qt.key)), z = c(
          Ze,
          z,
          pt
        ), Vt === null ? it = Ze : Vt.sibling = Ze, Vt = Ze);
      return t && st.forEach(function(vi) {
        return e(N, vi);
      }), wt && Aa(N, pt), it;
    }
    function rt(N, z, w, V) {
      if (w == null) throw Error(i(151));
      for (var it = null, Vt = null, st = z, pt = z = 0, Ze = null, Qt = w.next(); st !== null && !Qt.done; pt++, Qt = w.next()) {
        st.index > pt ? (Ze = st, st = null) : Ze = st.sibling;
        var vi = A(N, st, Qt.value, V);
        if (vi === null) {
          st === null && (st = Ze);
          break;
        }
        t && st && vi.alternate === null && e(N, st), z = c(vi, z, pt), Vt === null ? it = vi : Vt.sibling = vi, Vt = vi, st = Ze;
      }
      if (Qt.done)
        return l(N, st), wt && Aa(N, pt), it;
      if (st === null) {
        for (; !Qt.done; pt++, Qt = w.next())
          Qt = j(N, Qt.value, V), Qt !== null && (z = c(Qt, z, pt), Vt === null ? it = Qt : Vt.sibling = Qt, Vt = Qt);
        return wt && Aa(N, pt), it;
      }
      for (st = n(st); !Qt.done; pt++, Qt = w.next())
        Qt = H(st, N, pt, Qt.value, V), Qt !== null && (t && (Ze = Qt.alternate, Ze !== null && st.delete(
          Ze.key === null ? pt : Ze.key
        )), z = c(Qt, z, pt), Vt === null ? it = Qt : Vt.sibling = Qt, Vt = Qt);
      return t && st.forEach(function(fE) {
        return e(N, fE);
      }), wt && Aa(N, pt), it;
    }
    function xt(N, z, w, V) {
      if (typeof w == "object" && w !== null && w.type === dt && w.key === null && w.props.ref === void 0 && (w = w.props.children), typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case F:
            t: {
              for (var it = w.key; z !== null; ) {
                if (z.key === it) {
                  if (it = w.type, it === dt) {
                    if (z.tag === 7) {
                      l(
                        N,
                        z.sibling
                      ), V = u(
                        z,
                        w.props.children
                      ), Ia(V, w), V.return = N, N = V;
                      break t;
                    }
                  } else if (z.elementType === it || typeof it == "object" && it !== null && it.$$typeof === C && $i(it) === z.type) {
                    l(
                      N,
                      z.sibling
                    ), V = u(z, w.props), Ia(V, w), V.return = N, N = V;
                    break t;
                  }
                  l(N, z);
                  break;
                } else e(N, z);
                z = z.sibling;
              }
              w.type === dt ? (V = ji(
                w.props.children,
                N.mode,
                V,
                w.key
              ), Ia(V, w), V.return = N, N = V) : (V = Tc(
                w.type,
                w.key,
                w.props,
                null,
                N.mode,
                V
              ), Ia(V, w), V.return = N, N = V);
            }
            return m(N);
          case K:
            t: {
              for (it = w.key; z !== null; ) {
                if (z.key === it)
                  if (z.tag === 4 && z.stateNode.containerInfo === w.containerInfo && z.stateNode.implementation === w.implementation) {
                    l(
                      N,
                      z.sibling
                    ), V = u(z, w.children || []), V.return = N, N = V;
                    break t;
                  } else {
                    l(N, z);
                    break;
                  }
                else e(N, z);
                z = z.sibling;
              }
              V = jo(w, N.mode, V), V.return = N, N = V;
            }
            return m(N);
          case C:
            return w = $i(w), xt(
              N,
              z,
              w,
              V
            );
        }
        if (Ct(w))
          return et(
            N,
            z,
            w,
            V
          );
        if (lt(w)) {
          if (it = lt(w), typeof it != "function") throw Error(i(150));
          return w = it.call(w), rt(
            N,
            z,
            w,
            V
          );
        }
        if (typeof w.then == "function")
          return xt(
            N,
            z,
            wc(w),
            V
          );
        if (w.$$typeof === mt)
          return xt(
            N,
            z,
            Ac(N, w),
            V
          );
        Uc(N, w);
      }
      return typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint" ? (w = "" + w, z !== null && z.tag === 6 ? (l(N, z.sibling), V = u(z, w), V.return = N, N = V) : (l(N, z), V = Vo(w, N.mode, V), V.return = N, N = V), m(N)) : l(N, z);
    }
    return function(N, z, w, V) {
      try {
        Pr = 0;
        var it = xt(
          N,
          z,
          w,
          V
        );
        return Vu = null, it;
      } catch (st) {
        if (st === Gu || st === Dc) throw st;
        var Vt = Gl(29, st, null, N.mode);
        return Vt.lanes = V, Vt.return = N, Vt;
      }
    };
  }
  var Pi = cg(!0), sg = cg(!1), ti = !1;
  function Io(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function th(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function ei(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function li(t, e, l) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (Jt & 2) !== 0) {
      var u = n.pending;
      return u === null ? e.next = e : (e.next = u.next, u.next = e), n.pending = e, e = Sc(t), Km(t, null, l), e;
    }
    return Ec(t, n, e, l), Sc(t);
  }
  function Ir(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, Fe(t, l);
    }
  }
  function eh(t, e) {
    var l = t.updateQueue, n = t.alternate;
    if (n !== null && (n = n.updateQueue, l === n)) {
      var u = null, c = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var m = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          c === null ? u = c = m : c = c.next = m, l = l.next;
        } while (l !== null);
        c === null ? u = c = e : c = c.next = e;
      } else u = c = e;
      l = {
        baseState: n.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: c,
        shared: n.shared,
        callbacks: n.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var lh = !1;
  function tf() {
    if (lh) {
      var t = Xu;
      if (t !== null) throw t;
    }
  }
  function ef(t, e, l, n) {
    lh = !1;
    var u = t.updateQueue;
    ti = !1;
    var c = u.firstBaseUpdate, m = u.lastBaseUpdate, p = u.shared.pending;
    if (p !== null) {
      u.shared.pending = null;
      var O = p, D = O.next;
      O.next = null, m === null ? c = D : m.next = D, m = O;
      var q = t.alternate;
      q !== null && (q = q.updateQueue, p = q.lastBaseUpdate, p !== m && (p === null ? q.firstBaseUpdate = D : p.next = D, q.lastBaseUpdate = O));
    }
    if (c !== null) {
      var j = u.baseState;
      m = 0, q = D = O = null, p = c;
      do {
        var A = p.lane & -536870913, H = A !== p.lane;
        if (H ? (Gt & A) === A : (n & A) === A) {
          A !== 0 && A === Ji && (lh = !0), q !== null && (q = q.next = {
            lane: 0,
            tag: p.tag,
            payload: p.payload,
            callback: null,
            next: null
          });
          t: {
            var et = t, rt = p;
            A = e;
            var xt = l;
            switch (rt.tag) {
              case 1:
                if (et = rt.payload, typeof et == "function") {
                  j = et.call(xt, j, A);
                  break t;
                }
                j = et;
                break t;
              case 3:
                et.flags = et.flags & -65537 | 128;
              case 0:
                if (et = rt.payload, A = typeof et == "function" ? et.call(xt, j, A) : et, A == null) break t;
                j = U({}, j, A);
                break t;
              case 2:
                ti = !0;
            }
          }
          A = p.callback, A !== null && (t.flags |= 64, H && (t.flags |= 8192), H = u.callbacks, H === null ? u.callbacks = [A] : H.push(A));
        } else
          H = {
            lane: A,
            tag: p.tag,
            payload: p.payload,
            callback: p.callback,
            next: null
          }, q === null ? (D = q = H, O = j) : q = q.next = H, m |= A;
        if (p = p.next, p === null) {
          if (p = u.shared.pending, p === null)
            break;
          H = p, p = H.next, H.next = null, u.lastBaseUpdate = H, u.shared.pending = null;
        }
      } while (!0);
      q === null && (O = j), u.baseState = O, u.firstBaseUpdate = D, u.lastBaseUpdate = q, c === null && (u.shared.lanes = 0), ci |= m, t.lanes = m, t.memoizedState = j;
    }
  }
  function og(t, e) {
    if (typeof t != "function")
      throw Error(i(191, t));
    t.call(e);
  }
  function hg(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        og(l[t], e);
  }
  var ni = _e(null), Hc = _e(0);
  function dg(t, e) {
    t = qa, At(Hc, t), At(ni, e), qa = t | e.baseLanes;
  }
  function nh() {
    At(Hc, qa), At(ni, ni.current);
  }
  function ah() {
    qa = Hc.current, Y(ni), Y(Hc);
  }
  var cl = _e(null), vl = null;
  function ai(t) {
    var e = t.alternate;
    At(sl, sl.current & 1), At(cl, t), vl === null && (e === null || ni.current !== null || e.memoizedState !== null) && (vl = t);
  }
  function ih(t) {
    At(sl, sl.current), At(cl, t), vl === null && (vl = t);
  }
  function mg(t) {
    t.tag === 22 ? (At(sl, sl.current), At(cl, t), vl === null && (vl = t)) : ii();
  }
  function ii() {
    At(sl, sl.current), At(cl, cl.current);
  }
  function on(t) {
    Y(cl), vl === t && (vl = null), Y(sl);
  }
  var sl = _e(0);
  function lf(t, e) {
    At(cl, cl.current), At(sl, e);
  }
  function uh(t) {
    Y(sl), Y(cl), vl === t && (vl = null);
  }
  function qc(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Cd(l) || Ad(l)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var Ra = 0, zt = null, ae = null, Ve = null, Yc = !1, ju = !1, Ii = !1, Bc = 0, nf = 0, Zu = null, A2 = 0;
  function Ce() {
    throw Error(i(321));
  }
  function rh(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!sn(t[l], e[l])) return !1;
    return !0;
  }
  function fh(t, e, l, n, u, c) {
    return Ra = c, zt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, nt.H = t === null || t.memoizedState === null ? Wg : Pg, Ii = !1, c = l(n, u), Ii = !1, ju && (c = _g(
      e,
      l,
      n,
      u
    )), gg(t), c;
  }
  function gg(t) {
    nt.H = Qc;
    var e = ae !== null && ae.next !== null;
    if (Ra = 0, Ve = ae = zt = null, Yc = !1, nf = 0, Zu = null, e) throw Error(i(300));
    t === null || je || (t = t.dependencies, t !== null && Cc(t) && (je = !0));
  }
  function _g(t, e, l, n) {
    zt = t;
    var u = 0;
    do {
      if (ju && (Zu = null), nf = 0, ju = !1, 25 <= u) throw Error(i(301));
      if (u += 1, Ve = ae = null, t.updateQueue != null) {
        var c = t.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      nt.H = Y2, c = e(l, n);
    } while (ju);
    return c;
  }
  function N2() {
    var t = nt.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? af(e) : e, t = t.useState()[0], (ae !== null ? ae.memoizedState : null) !== t && (zt.flags |= 1024), e;
  }
  function ch() {
    var t = Bc !== 0;
    return Bc = 0, t;
  }
  function sh(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function oh(t) {
    if (Yc) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Yc = !1;
    }
    Ra = 0, Ve = ae = zt = null, ju = !1, nf = Bc = 0, Zu = null;
  }
  function Ml() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ve === null ? zt.memoizedState = Ve = t : Ve = Ve.next = t, Ve;
  }
  function we() {
    if (ae === null) {
      var t = zt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = ae.next;
    var e = Ve === null ? zt.memoizedState : Ve.next;
    if (e !== null)
      Ve = e, ae = t;
    else {
      if (t === null)
        throw zt.alternate === null ? Error(i(467)) : Error(i(310));
      ae = t, t = {
        memoizedState: ae.memoizedState,
        baseState: ae.baseState,
        baseQueue: ae.baseQueue,
        queue: ae.queue,
        next: null
      }, Ve === null ? zt.memoizedState = Ve = t : Ve = Ve.next = t;
    }
    return Ve;
  }
  function Lc() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function af(t) {
    var e = nf;
    return nf += 1, Zu === null && (Zu = []), t = ug(Zu, t, e), e = zt, (Ve === null ? e.memoizedState : Ve.next) === null && (e = e.alternate, nt.H = e === null || e.memoizedState === null ? Wg : Pg), t;
  }
  function Xc(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return af(t);
      if (t.$$typeof === k) return;
      if (t.$$typeof === mt) return fl(t);
    }
    throw Error(i(438, String(t)));
  }
  function hh(t) {
    var e = null, l = zt.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var n = zt.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (e = {
        data: n.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = Lc(), zt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++)
        l[n] = Ke;
    return e.index++, l;
  }
  function wa(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Gc(t) {
    var e = we();
    return dh(e, ae, t);
  }
  function dh(t, e, l) {
    var n = t.queue;
    if (n === null) throw Error(i(311));
    n.lastRenderedReducer = l;
    var u = t.baseQueue, c = n.pending;
    if (c !== null) {
      if (u !== null) {
        var m = u.next;
        u.next = c.next, c.next = m;
      }
      e.baseQueue = u = c, n.pending = null;
    }
    if (c = t.baseState, u === null) t.memoizedState = c;
    else {
      e = u.next;
      var p = m = null, O = null, D = e, q = !1;
      do {
        var j = D.lane & -536870913;
        if (j !== D.lane ? (Gt & j) === j : (Ra & j) === j) {
          var A = D.revertLane;
          if (A === 0)
            O !== null && (O = O.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }), j === Ji && (q = !0);
          else if ((Ra & A) === A) {
            D = D.next, A === Ji && (q = !0);
            continue;
          } else
            j = {
              lane: 0,
              revertLane: D.revertLane,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }, O === null ? (p = O = j, m = c) : O = O.next = j, zt.lanes |= A, ci |= A;
          j = D.action, Ii && l(c, j), c = D.hasEagerState ? D.eagerState : l(c, j);
        } else
          A = {
            lane: j,
            revertLane: D.revertLane,
            gesture: D.gesture,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          }, O === null ? (p = O = A, m = c) : O = O.next = A, zt.lanes |= j, ci |= j;
        D = D.next;
      } while (D !== null && D !== e);
      if (O === null ? m = c : O.next = p, !sn(c, t.memoizedState) && (je = !0, q && (l = Xu, l !== null)))
        throw l;
      t.memoizedState = c, t.baseState = m, t.baseQueue = O, n.lastRenderedState = c;
    }
    return u === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
  }
  function mh(t) {
    var e = we(), l = e.queue;
    if (l === null) throw Error(i(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch, u = l.pending, c = e.memoizedState;
    if (u !== null) {
      l.pending = null;
      var m = u = u.next;
      do
        c = t(c, m.action), m = m.next;
      while (m !== u);
      sn(c, e.memoizedState) || (je = !0), e.memoizedState = c, e.baseQueue === null && (e.baseState = c), l.lastRenderedState = c;
    }
    return [c, n];
  }
  function pg(t, e, l) {
    var n = zt, u = we(), c = wt;
    if (c) {
      if (l === void 0) throw Error(i(407));
      l = l();
    } else l = e();
    var m = !sn(
      (ae || u).memoizedState,
      l
    );
    if (m && (u.memoizedState = l, je = !0), u = u.queue, ph(bg.bind(null, n, u, t), [
      t
    ]), t = u.getSnapshot !== e || m || Ve !== null && (Ve.memoizedState.tag & 1) !== 0, Qu(
      t ? 9 : 8,
      { destroy: void 0 },
      yg.bind(null, n, u, l, e),
      null
    ), t) {
      if (n.flags |= 2048, re === null) throw Error(i(349));
      c || (Ra & 127) !== 0 || vg(n, e, l);
    }
    return l;
  }
  function vg(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = zt.updateQueue, e === null ? (e = Lc(), zt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function yg(t, e, l, n) {
    e.value = l, e.getSnapshot = n, Eg(e) && Sg(t);
  }
  function bg(t, e, l) {
    return l(function() {
      Eg(e) && Sg(t);
    });
  }
  function Eg(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !sn(t, l);
    } catch {
      return !0;
    }
  }
  function Sg(t) {
    var e = Vi(t, 2);
    e !== null && Ql(e, t, 2);
  }
  function gh(t) {
    var e = Ml();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), Ii) {
        Nt(!0);
        try {
          l();
        } finally {
          Nt(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: wa,
      lastRenderedState: t
    }, e;
  }
  function Tg(t, e, l, n) {
    return t.baseState = l, dh(
      t,
      ae,
      typeof n == "function" ? n : wa
    );
  }
  function D2(t, e, l, n, u) {
    if (Zc(t)) throw Error(i(485));
    if (t = e.action, t !== null) {
      var c = {
        payload: u,
        action: t,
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
      nt.T !== null ? l(!0) : c.isTransition = !1, n(c), l = e.pending, l === null ? (c.next = e.pending = c, Og(e, c)) : (c.next = l.next, e.pending = l.next = c);
    }
  }
  function Og(t, e) {
    var l = e.action, n = e.payload, u = t.state;
    if (e.isTransition) {
      var c = nt.T, m = {};
      m.types = c !== null ? c.types : null, nt.T = m;
      try {
        var p = l(u, n), O = nt.S;
        O !== null && O(m, p), Mg(t, e, p);
      } catch (D) {
        _h(t, e, D);
      } finally {
        c !== null && m.types !== null && (c.types = m.types), nt.T = c;
      }
    } else
      try {
        c = l(u, n), Mg(t, e, c);
      } catch (D) {
        _h(t, e, D);
      }
  }
  function Mg(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(n) {
        zg(t, e, n);
      },
      function(n) {
        return _h(t, e, n);
      }
    ) : zg(t, e, l);
  }
  function zg(t, e, l) {
    e.status = "fulfilled", e.value = l, xg(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Og(t, l)));
  }
  function _h(t, e, l) {
    var n = t.pending;
    if (t.pending = null, n !== null) {
      n = n.next;
      do
        e.status = "rejected", e.reason = l, xg(e), e = e.next;
      while (e !== n);
    }
    t.action = null;
  }
  function xg(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Cg(t, e) {
    return e;
  }
  function Ag(t, e) {
    if (wt) {
      var l = re.formState;
      if (l !== null) {
        t: {
          var n = zt;
          if (wt) {
            if (oe) {
              e: {
                for (var u = oe, c = Rn; u.nodeType !== 8; ) {
                  if (!c) {
                    u = null;
                    break e;
                  }
                  if (u = Un(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break e;
                  }
                }
                c = u.data, u = c === "F!" || c === "F" ? u : null;
              }
              if (u) {
                oe = Un(
                  u.nextSibling
                ), n = u.data === "F!";
                break t;
              }
            }
            Wa(n);
          }
          n = !1;
        }
        n && (e = l[0]);
      }
    }
    return l = Ml(), l.memoizedState = l.baseState = e, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Cg,
      lastRenderedState: e
    }, l.queue = n, l = Jg.bind(
      null,
      zt,
      n
    ), n.dispatch = l, n = gh(!1), c = Sh.bind(
      null,
      zt,
      !1,
      n.queue
    ), n = Ml(), u = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, n.queue = u, l = D2.bind(
      null,
      zt,
      u,
      c,
      l
    ), u.dispatch = l, n.memoizedState = t, [e, l, !1];
  }
  function Ng(t) {
    var e = we();
    return Dg(e, ae, t);
  }
  function Dg(t, e, l) {
    if (e = dh(
      t,
      e,
      Cg
    )[0], t = Gc(wa)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var n = af(e);
      } catch (m) {
        throw m === Gu ? Dc : m;
      }
    else n = e;
    e = we();
    var u = e.queue, c = u.dispatch;
    return l !== e.memoizedState && (zt.flags |= 2048, Qu(
      9,
      { destroy: void 0 },
      R2.bind(null, u, l),
      null
    )), [n, c, t];
  }
  function R2(t, e) {
    t.action = e;
  }
  function Rg(t) {
    var e = we(), l = ae;
    if (l !== null)
      return Dg(e, l, t);
    we(), e = e.memoizedState, l = we();
    var n = l.queue.dispatch;
    return l.memoizedState = t, [e, n, !1];
  }
  function Qu(t, e, l, n) {
    return t = { tag: t, create: l, deps: n, inst: e, next: null }, e = zt.updateQueue, e === null && (e = Lc(), zt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (n = l.next, l.next = t, t.next = n, e.lastEffect = t), t;
  }
  function wg() {
    return we().memoizedState;
  }
  function Vc(t, e, l, n) {
    var u = Ml();
    zt.flags |= t, u.memoizedState = Qu(
      1 | e,
      { destroy: void 0 },
      l,
      n === void 0 ? null : n
    );
  }
  function jc(t, e, l, n) {
    var u = we();
    n = n === void 0 ? null : n;
    var c = u.memoizedState.inst;
    ae !== null && n !== null && rh(n, ae.memoizedState.deps) ? u.memoizedState = Qu(e, c, l, n) : (zt.flags |= t, u.memoizedState = Qu(
      1 | e,
      c,
      l,
      n
    ));
  }
  function Ug(t, e) {
    Vc(8390656, 8, t, e);
  }
  function ph(t, e) {
    jc(2048, 8, t, e);
  }
  function w2(t) {
    zt.flags |= 4;
    var e = zt.updateQueue;
    if (e === null)
      e = Lc(), zt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Hg(t) {
    var e = we().memoizedState;
    return w2({ ref: e, nextImpl: t }), function() {
      if ((Jt & 2) !== 0) throw Error(i(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function qg(t, e) {
    return jc(4, 2, t, e);
  }
  function Yg(t, e) {
    return jc(4, 4, t, e);
  }
  function Bg(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function Lg(t, e, l) {
    l = l != null ? l.concat([t]) : null, jc(4, 4, Bg.bind(null, e, t), l);
  }
  function vh() {
  }
  function Xg(t, e) {
    var l = we();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && rh(e, n[1]) ? n[0] : (l.memoizedState = [t, e], t);
  }
  function Gg(t, e) {
    var l = we();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && rh(e, n[1]))
      return n[0];
    if (n = t(), Ii) {
      Nt(!0);
      try {
        t();
      } finally {
        Nt(!1);
      }
    }
    return l.memoizedState = [n, e], n;
  }
  function yh(t, e, l) {
    return l === void 0 || (Ra & 1073741824) !== 0 && (Gt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = W_(), zt.lanes |= t, ci |= t, l);
  }
  function Vg(t, e, l, n) {
    return sn(l, e) ? l : ni.current !== null ? (t = yh(t, l, n), sn(t, e) || (je = !0), t) : (Ra & 106) === 0 || (Ra & 1073741824) !== 0 && (Gt & 261930) === 0 ? (je = !0, t.memoizedState = l) : (t = W_(), zt.lanes |= t, ci |= t, e);
  }
  function jg(t, e, l, n, u) {
    var c = ct.p;
    ct.p = c !== 0 && 8 > c ? c : 8;
    var m = nt.T, p = {};
    p.types = m !== null ? m.types : null, nt.T = p, Sh(t, !1, e, l);
    try {
      var O = u(), D = nt.S;
      if (D !== null && D(p, O), O !== null && typeof O == "object" && typeof O.then == "function") {
        var q = C2(
          O,
          n
        );
        uf(
          t,
          e,
          q,
          gn(t)
        );
      } else
        uf(
          t,
          e,
          n,
          gn(t)
        );
    } catch (j) {
      uf(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: j },
        gn()
      );
    } finally {
      ct.p = c, m !== null && p.types !== null && (m.types = p.types), nt.T = m;
    }
  }
  function U2() {
  }
  function bh(t, e, l, n) {
    if (t.tag !== 5) throw Error(i(476));
    var u = Zg(t).queue;
    jg(
      t,
      u,
      e,
      Mt,
      l === null ? U2 : function() {
        return Qg(t), l(n);
      }
    );
  }
  function Zg(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Mt,
      baseState: Mt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: wa,
        lastRenderedState: Mt
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: wa,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Qg(t) {
    var e = Zg(t);
    e.next === null && (e = t.alternate.memoizedState), uf(
      t,
      e.next.queue,
      {},
      gn()
    );
  }
  function Eh() {
    return fl(sr);
  }
  function kg() {
    return we().memoizedState;
  }
  function Kg() {
    return we().memoizedState;
  }
  function H2(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = gn();
          t = ei(l);
          var n = li(e, t, l);
          n !== null && (Ql(n, e, l), Ir(n, e, l)), e = { cache: Fo() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function q2(t, e, l) {
    var n = gn();
    l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Zc(t) ? Fg(e, l) : (l = Xo(t, e, l, n), l !== null && (Ql(l, t, n), $g(l, e, n)));
  }
  function Jg(t, e, l) {
    var n = gn();
    uf(t, e, l, n);
  }
  function uf(t, e, l, n) {
    var u = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Zc(t)) Fg(e, u);
    else {
      var c = t.alternate;
      if (t.lanes === 0 && (c === null || c.lanes === 0) && (c = e.lastRenderedReducer, c !== null))
        try {
          var m = e.lastRenderedState, p = c(m, l);
          if (u.hasEagerState = !0, u.eagerState = p, sn(p, m))
            return Ec(t, e, u, 0), re === null && bc(), !1;
        } catch {
        }
      if (l = Xo(t, e, u, n), l !== null)
        return Ql(l, t, n), $g(l, e, n), !0;
    }
    return !1;
  }
  function Sh(t, e, l, n) {
    if (n = {
      lane: 2,
      revertLane: hd(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Zc(t)) {
      if (e) throw Error(i(479));
    } else
      e = Xo(
        t,
        l,
        n,
        2
      ), e !== null && Ql(e, t, 2);
  }
  function Zc(t) {
    var e = t.alternate;
    return t === zt || e !== null && e === zt;
  }
  function Fg(t, e) {
    ju = Yc = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function $g(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, Fe(t, l);
    }
  }
  var Qc = {
    readContext: fl,
    use: Xc,
    useCallback: Ce,
    useContext: Ce,
    useEffect: Ce,
    useImperativeHandle: Ce,
    useLayoutEffect: Ce,
    useInsertionEffect: Ce,
    useMemo: Ce,
    useReducer: Ce,
    useRef: Ce,
    useState: Ce,
    useDebugValue: Ce,
    useDeferredValue: Ce,
    useTransition: Ce,
    useSyncExternalStore: Ce,
    useId: Ce,
    useHostTransitionStatus: Ce,
    useFormState: Ce,
    useActionState: Ce,
    useOptimistic: Ce,
    useMemoCache: Ce,
    useCacheRefresh: Ce,
    useEffectEvent: Ce
  }, Wg = {
    readContext: fl,
    use: Xc,
    useCallback: function(t, e) {
      return Ml().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: fl,
    useEffect: Ug,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, Vc(
        4194308,
        4,
        Bg.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return Vc(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Vc(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = Ml();
      e = e === void 0 ? null : e;
      var n = t();
      if (Ii) {
        Nt(!0);
        try {
          t();
        } finally {
          Nt(!1);
        }
      }
      return l.memoizedState = [n, e], n;
    },
    useReducer: function(t, e, l) {
      var n = Ml();
      if (l !== void 0) {
        var u = l(e);
        if (Ii) {
          Nt(!0);
          try {
            l(e);
          } finally {
            Nt(!1);
          }
        }
      } else u = e;
      return n.memoizedState = n.baseState = u, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: u
      }, n.queue = t, t = t.dispatch = q2.bind(
        null,
        zt,
        t
      ), [n.memoizedState, t];
    },
    useRef: function(t) {
      var e = Ml();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = gh(t);
      var e = t.queue, l = Jg.bind(null, zt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: vh,
    useDeferredValue: function(t, e) {
      var l = Ml();
      return yh(l, t, e);
    },
    useTransition: function() {
      var t = gh(!1);
      return t = jg.bind(
        null,
        zt,
        t.queue,
        !0,
        !1
      ), Ml().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var n = zt, u = Ml();
      if (wt) {
        if (l === void 0)
          throw Error(i(407));
        l = l();
      } else {
        if (l = e(), re === null)
          throw Error(i(349));
        (Gt & 127) !== 0 || vg(n, e, l);
      }
      u.memoizedState = l;
      var c = { value: l, getSnapshot: e };
      return u.queue = c, Ug(bg.bind(null, n, c, t), [
        t
      ]), n.flags |= 2048, Qu(
        9,
        { destroy: void 0 },
        yg.bind(
          null,
          n,
          c,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = Ml(), e = re.identifierPrefix;
      if (wt) {
        var l = na, n = la;
        l = (n & ~(1 << 32 - P(n) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Bc++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = A2++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Eh,
    useFormState: Ag,
    useActionState: Ag,
    useOptimistic: function(t) {
      var e = Ml();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Sh.bind(
        null,
        zt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: hh,
    useCacheRefresh: function() {
      return Ml().memoizedState = H2.bind(
        null,
        zt
      );
    },
    useEffectEvent: function(t) {
      var e = Ml(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Jt & 2) !== 0)
          throw Error(i(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Pg = {
    readContext: fl,
    use: Xc,
    useCallback: Xg,
    useContext: fl,
    useEffect: ph,
    useImperativeHandle: Lg,
    useInsertionEffect: qg,
    useLayoutEffect: Yg,
    useMemo: Gg,
    useReducer: Gc,
    useRef: wg,
    useState: function() {
      return Gc(wa);
    },
    useDebugValue: vh,
    useDeferredValue: function(t, e) {
      var l = we();
      return Vg(
        l,
        ae.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Gc(wa)[0], e = we().memoizedState;
      return [
        typeof t == "boolean" ? t : af(t),
        e
      ];
    },
    useSyncExternalStore: pg,
    useId: kg,
    useHostTransitionStatus: Eh,
    useFormState: Ng,
    useActionState: Ng,
    useOptimistic: function(t, e) {
      var l = we();
      return Tg(l, ae, t, e);
    },
    useMemoCache: hh,
    useCacheRefresh: Kg,
    useEffectEvent: Hg
  }, Y2 = {
    readContext: fl,
    use: Xc,
    useCallback: Xg,
    useContext: fl,
    useEffect: ph,
    useImperativeHandle: Lg,
    useInsertionEffect: qg,
    useLayoutEffect: Yg,
    useMemo: Gg,
    useReducer: mh,
    useRef: wg,
    useState: function() {
      return mh(wa);
    },
    useDebugValue: vh,
    useDeferredValue: function(t, e) {
      var l = we();
      return ae === null ? yh(l, t, e) : Vg(
        l,
        ae.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = mh(wa)[0], e = we().memoizedState;
      return [
        typeof t == "boolean" ? t : af(t),
        e
      ];
    },
    useSyncExternalStore: pg,
    useId: kg,
    useHostTransitionStatus: Eh,
    useFormState: Rg,
    useActionState: Rg,
    useOptimistic: function(t, e) {
      var l = we();
      return ae !== null ? Tg(l, ae, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: hh,
    useCacheRefresh: Kg,
    useEffectEvent: Hg
  };
  function Th(t, e, l, n) {
    e = t.memoizedState, l = l(n, e), l = l == null ? e : U({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Oh = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var n = gn(), u = ei(n);
      u.payload = e, l != null && (u.callback = l), e = li(t, u, n), e !== null && (Ql(e, t, n), Ir(e, t, n));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var n = gn(), u = ei(n);
      u.tag = 1, u.payload = e, l != null && (u.callback = l), e = li(t, u, n), e !== null && (Ql(e, t, n), Ir(e, t, n));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = gn(), n = ei(l);
      n.tag = 2, e != null && (n.callback = e), e = li(t, n, l), e !== null && (Ql(e, t, l), Ir(e, t, l));
    }
  };
  function Ig(t, e, l, n, u, c, m) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, c, m) : e.prototype && e.prototype.isPureReactComponent ? !Qr(l, n) || !Qr(u, c) : !0;
  }
  function t_(t, e, l, n) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, n), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, n), e.state !== t && Oh.enqueueReplaceState(e, e.state, null);
  }
  function tu(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var n in e)
        n !== "ref" && (l[n] = e[n]);
    }
    if (t = t.defaultProps) {
      l === e && (l = U({}, l));
      for (var u in t)
        l[u] === void 0 && (l[u] = t[u]);
    }
    return l;
  }
  function e_(t) {
    yc(t);
  }
  function l_(t) {
    console.error(t);
  }
  function n_(t) {
    yc(t);
  }
  function kc(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function a_(t, e, l) {
    try {
      var n = t.onCaughtError;
      n(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Mh(t, e, l) {
    return l = ei(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      kc(t, e);
    }, l;
  }
  function i_(t) {
    return t = ei(t), t.tag = 3, t;
  }
  function u_(t, e, l, n) {
    var u = l.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var c = n.value;
      t.payload = function() {
        return u(c);
      }, t.callback = function() {
        a_(e, l, n);
      };
    }
    var m = l.stateNode;
    m !== null && typeof m.componentDidCatch == "function" && (t.callback = function() {
      a_(e, l, n), typeof u != "function" && (si === null ? si = /* @__PURE__ */ new Set([this]) : si.add(this));
      var p = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: p !== null ? p : ""
      });
    });
  }
  function B2(t, e, l, n, u) {
    if (l.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (e = l.alternate, e !== null && ki(
        e,
        l,
        u,
        !0
      ), l = cl.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return vl === null ? ds() : l.alternate === null && Ae === 0 && (Ae = 3), l.flags &= -257, l.flags |= 65536, l.lanes = u, n === Rc ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([n]) : e.add(n), cd(t, n, u)), !1;
          case 22:
            return l.flags |= 65536, n === Rc ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([n]) : l.add(n)), cd(t, n, u)), !1;
        }
        throw Error(i(435, l.tag));
      }
      return cd(t, n, u), ds(), !1;
    }
    if (wt)
      return e = cl.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = u, n !== Qo && (t = Error(i(422), { cause: n }), Jr(An(t, l)))) : (n !== Qo && (e = Error(i(423), {
        cause: n
      }), Jr(
        An(e, l)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, n = An(n, l), u = Mh(
        t.stateNode,
        n,
        u
      ), eh(t, u), Ae !== 4 && (Ae = 2)), !1;
    var c = Error(i(520), { cause: n });
    if (c = An(c, l), mf === null ? mf = [c] : mf.push(c), Ae !== 4 && (Ae = 2), e === null) return !0;
    n = An(n, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = u & -u, l.lanes |= t, t = Mh(l.stateNode, n, t), eh(l, t), !1;
        case 1:
          if (e = l.type, c = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (si === null || !si.has(c))))
            return l.flags |= 65536, u &= -u, l.lanes |= u, u = i_(u), u_(
              u,
              t,
              l,
              n
            ), eh(l, u), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var zh = Error(i(461)), je = !1;
  function $e(t, e, l, n) {
    e.child = t === null ? sg(e, null, l, n) : Pi(
      e,
      t.child,
      l,
      n
    );
  }
  function r_(t, e, l, n, u) {
    l = l.render;
    var c = e.ref;
    if ("ref" in n) {
      var m = {};
      for (var p in n)
        p !== "ref" && (m[p] = n[p]);
    } else m = n;
    return Ki(e), n = fh(
      t,
      e,
      l,
      m,
      c,
      u
    ), p = ch(), t !== null && !je ? (sh(t, e, u), Ua(t, e, u)) : (wt && p && Mc(e), e.flags |= 1, $e(t, e, n, u), e.child);
  }
  function f_(t, e, l, n, u) {
    if (t === null) {
      var c = l.type;
      return typeof c == "function" && !Go(c) && c.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = c, c_(
        t,
        e,
        c,
        n,
        u
      )) : (t = Tc(
        l.type,
        null,
        n,
        e,
        e.mode,
        u
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (c = t.child, !Uh(t, u)) {
      var m = c.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Qr, l(m, n) && t.ref === e.ref)
        return Ua(t, e, u);
    }
    return e.flags |= 1, t = Ca(c, n), t.ref = e.ref, t.return = e, e.child = t;
  }
  function c_(t, e, l, n, u) {
    if (t !== null) {
      var c = t.memoizedProps;
      if (Qr(c, n) && t.ref === e.ref)
        if (je = !1, e.pendingProps = n = c, Uh(t, u))
          (t.flags & 131072) !== 0 && (je = !0);
        else
          return e.lanes = t.lanes, Ua(t, e, u);
    }
    return xh(
      t,
      e,
      l,
      n,
      u
    );
  }
  function s_(t, e, l, n) {
    var u = n.children, c = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | l : l, t !== null) {
          for (n = e.child = t.child, u = 0; n !== null; )
            u = u | n.lanes | n.childLanes, n = n.sibling;
          n = u & ~c;
        } else n = 0, e.child = null;
        return o_(
          t,
          e,
          c,
          l,
          n
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Nc(
          e,
          c !== null ? c.cachePool : null
        ), c !== null ? dg(e, c) : nh(), mg(e);
      else
        return n = e.lanes = 536870912, o_(
          t,
          e,
          c !== null ? c.baseLanes | l : l,
          l,
          n
        );
    } else
      c !== null ? (Nc(e, c.cachePool), dg(e, c), ii(), e.memoizedState = null) : (t !== null && Nc(e, null), nh(), ii());
    return $e(t, e, u, l), e.child;
  }
  function rf(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function o_(t, e, l, n, u) {
    var c = Wo();
    return c = c === null ? null : { parent: Ge._currentValue, pool: c }, e.memoizedState = {
      baseLanes: l,
      cachePool: c
    }, t !== null && Nc(e, null), nh(), mg(e), t !== null && ki(t, e, n, !0), e.childLanes = u, null;
  }
  function Kc(t, e) {
    return e = Jc(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function h_(t, e, l) {
    return Pi(e, t.child, null, l), t = Kc(e, e.pendingProps), t.flags |= 2, on(e), e.memoizedState = null, t;
  }
  function L2(t, e, l) {
    var n = e.pendingProps, u = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (wt) {
        if (n.mode === "hidden")
          return t = Kc(e, n), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, rf(null, t);
        if (ih(e), (t = oe) ? (t = B1(
          t,
          Rn
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Fa !== null ? { id: la, overflow: na } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Fm(t), l.return = e, e.child = l, tl = e, oe = null)) : t = null, t === null) throw Wa(e);
        return e.lanes = 536870912, null;
      }
      return Kc(e, n);
    }
    var c = t.memoizedState;
    if (c !== null) {
      var m = c.dehydrated;
      if (ih(e), u)
        if (e.flags & 256)
          e.flags &= -257, e = h_(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(i(558));
      else if (je || ki(t, e, l, !1), u = (l & t.childLanes) !== 0, je || u) {
        if (ni.current === null) {
          if (n = re, n !== null && (m = In(n, l), m !== 0 && m !== c.retryLane))
            throw c.retryLane = m, Vi(t, m), Ql(n, t, m), zh;
          ds();
        }
        e = h_(
          t,
          e,
          l
        );
      } else
        t = c.treeContext, oe = Un(m.nextSibling), tl = e, wt = !0, $a = null, Rn = !1, t !== null && Pm(e, t), e = Kc(e, n), e.flags |= 134221824;
      return e;
    }
    return t = Ca(t.child, {
      mode: n.mode,
      children: n.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function ku(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(i(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function xh(t, e, l, n, u) {
    return Ki(e), l = fh(
      t,
      e,
      l,
      n,
      void 0,
      u
    ), n = ch(), t !== null && !je ? (sh(t, e, u), Ua(t, e, u)) : (wt && n && Mc(e), e.flags |= 1, $e(t, e, l, u), e.child);
  }
  function d_(t, e, l, n, u, c) {
    return Ki(e), e.updateQueue = null, l = _g(
      e,
      n,
      l,
      u
    ), gg(t), n = ch(), t !== null && !je ? (sh(t, e, c), Ua(t, e, c)) : (wt && n && Mc(e), e.flags |= 1, $e(t, e, l, c), e.child);
  }
  function m_(t, e, l, n, u) {
    if (Ki(e), e.stateNode === null) {
      var c = qu, m = l.contextType;
      typeof m == "object" && m !== null && (c = fl(m)), c = new l(n, c), e.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = Oh, e.stateNode = c, c._reactInternals = e, c = e.stateNode, c.props = n, c.state = e.memoizedState, c.refs = {}, Io(e), m = l.contextType, c.context = typeof m == "object" && m !== null ? fl(m) : qu, c.state = e.memoizedState, m = l.getDerivedStateFromProps, typeof m == "function" && (Th(
        e,
        l,
        m,
        n
      ), c.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (m = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), m !== c.state && Oh.enqueueReplaceState(c, c.state, null), ef(e, n, c, u), tf(), c.state = e.memoizedState), typeof c.componentDidMount == "function" && (e.flags |= 4194308), n = !0;
    } else if (t === null) {
      c = e.stateNode;
      var p = e.memoizedProps, O = tu(l, p);
      c.props = O;
      var D = c.context, q = l.contextType;
      m = qu, typeof q == "object" && q !== null && (m = fl(q));
      var j = l.getDerivedStateFromProps;
      q = typeof j == "function" || typeof c.getSnapshotBeforeUpdate == "function", p = e.pendingProps !== p, q || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (p || D !== m) && t_(
        e,
        c,
        n,
        m
      ), ti = !1;
      var A = e.memoizedState;
      c.state = A, ef(e, n, c, u), tf(), D = e.memoizedState, p || A !== D || ti ? (typeof j == "function" && (Th(
        e,
        l,
        j,
        n
      ), D = e.memoizedState), (O = ti || Ig(
        e,
        l,
        O,
        n,
        A,
        D,
        m
      )) ? (q || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = D), c.props = n, c.state = D, c.context = m, n = O) : (typeof c.componentDidMount == "function" && (e.flags |= 4194308), n = !1);
    } else {
      c = e.stateNode, th(t, e), m = e.memoizedProps, q = tu(l, m), c.props = q, j = e.pendingProps, A = c.context, D = l.contextType, O = qu, typeof D == "object" && D !== null && (O = fl(D)), p = l.getDerivedStateFromProps, (D = typeof p == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (m !== j || A !== O) && t_(
        e,
        c,
        n,
        O
      ), ti = !1, A = e.memoizedState, c.state = A, ef(e, n, c, u), tf();
      var H = e.memoizedState;
      m !== j || A !== H || ti || t !== null && t.dependencies !== null && Cc(t.dependencies) ? (typeof p == "function" && (Th(
        e,
        l,
        p,
        n
      ), H = e.memoizedState), (q = ti || Ig(
        e,
        l,
        q,
        n,
        A,
        H,
        O
      ) || t !== null && t.dependencies !== null && Cc(t.dependencies)) ? (D || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(n, H, O), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(
        n,
        H,
        O
      )), typeof c.componentDidUpdate == "function" && (e.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || m === t.memoizedProps && A === t.memoizedState || (e.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || m === t.memoizedProps && A === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = H), c.props = n, c.state = H, c.context = O, n = q) : (typeof c.componentDidUpdate != "function" || m === t.memoizedProps && A === t.memoizedState || (e.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || m === t.memoizedProps && A === t.memoizedState || (e.flags |= 1024), n = !1);
    }
    return c = n, ku(t, e), n = (e.flags & 128) !== 0, c || n ? (c = e.stateNode, l = n && typeof l.getDerivedStateFromError != "function" ? null : c.render(), e.flags |= 1, t !== null && n ? (e.child = Pi(
      e,
      t.child,
      null,
      u
    ), e.child = Pi(
      e,
      null,
      l,
      u
    )) : $e(t, e, l, u), e.memoizedState = c.state, t = e.child) : t = Ua(
      t,
      e,
      u
    ), t;
  }
  function g_(t, e, l, n) {
    return Zi(), e.flags |= 256, $e(t, e, l, n), e.child;
  }
  var Ch = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Ah(t) {
    return { baseLanes: t, cachePool: ag() };
  }
  function Nh(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= mn), t;
  }
  function __(t, e, l) {
    var n = e.pendingProps, u = !1, c = (e.flags & 128) !== 0, m;
    if ((m = c) || (m = t !== null && t.memoizedState === null ? !1 : (sl.current & 2) !== 0), m && (u = !0, e.flags &= -129), m = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (wt) {
        if (u ? ai(e) : ii(), (t = oe) ? (t = B1(
          t,
          Rn
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Fa !== null ? { id: la, overflow: na } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Fm(t), l.return = e, e.child = l, tl = e, oe = null)) : t = null, t === null) throw Wa(e);
        return Ad(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return c = n.children, n = n.fallback, u ? (ii(), u = e.mode, c = Jc(
        { mode: "hidden", children: c },
        u
      ), n = ji(
        n,
        u,
        l,
        null
      ), c.return = e, n.return = e, c.sibling = n, e.child = c, n = e.child, n.memoizedState = Ah(l), n.childLanes = Nh(
        t,
        m,
        l
      ), e.memoizedState = Ch, rf(null, n)) : (ai(e), Dh(e, c));
    }
    var p = t.memoizedState;
    if (p !== null) {
      var O = p.dehydrated;
      if (O !== null)
        return X2(
          t,
          e,
          c,
          m,
          n,
          O,
          p,
          l
        );
    }
    return u ? (ii(), u = n.fallback, c = e.mode, p = t.child, O = p.sibling, n = Ca(p, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = p.subtreeFlags & 1206910976, O !== null ? u = Ca(O, u) : (u = ji(
      u,
      c,
      l,
      null
    ), u.flags |= 2), u.return = e, n.return = e, n.sibling = u, e.child = n, rf(null, n), n = e.child, u = t.child.memoizedState, u === null ? u = Ah(l) : (c = u.cachePool, c !== null ? (p = Ge._currentValue, c = c.parent !== p ? { parent: p, pool: p } : c) : c = ag(), u = {
      baseLanes: u.baseLanes | l,
      cachePool: c
    }), n.memoizedState = u, n.childLanes = Nh(
      t,
      m,
      l
    ), e.memoizedState = Ch, rf(t.child, n)) : (ai(e), l = t.child, t = l.sibling, l = Ca(l, {
      mode: "visible",
      children: n.children
    }), l.return = e, l.sibling = null, t !== null && (m = e.deletions, m === null ? (e.deletions = [t], e.flags |= 16) : m.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Dh(t, e) {
    return e = Jc(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Jc(t, e) {
    return t = Gl(22, t, null, e), t.lanes = 0, t;
  }
  function Fc(t, e, l) {
    return Pi(e, t.child, null, l), t = Dh(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function X2(t, e, l, n, u, c, m, p) {
    if (l)
      return e.flags & 256 ? (ai(e), e.flags &= -257, Fc(
        t,
        e,
        p
      )) : e.memoizedState !== null ? (ii(), e.child = t.child, e.flags |= 128, null) : (ii(), c = u.fallback, m = e.mode, u = Jc(
        { mode: "visible", children: u.children },
        m
      ), c = ji(
        c,
        m,
        p,
        null
      ), c.flags |= 2, u.return = e, c.return = e, u.sibling = c, e.child = u, Pi(e, t.child, null, p), u = e.child, u.memoizedState = Ah(p), u.childLanes = Nh(
        t,
        n,
        p
      ), e.memoizedState = Ch, rf(null, u));
    if (ai(e), Ad(c)) {
      if (n = c.nextSibling && c.nextSibling.dataset, n) var O = n.dgst;
      return n = O, n !== "" && (u = Error(i(419)), u.stack = "", u.digest = n, Jr({ value: u, source: null, stack: null })), Fc(
        t,
        e,
        p
      );
    }
    if (je || ki(t, e, p, !1), n = (p & t.childLanes) !== 0, je || n) {
      if (ni.current !== null)
        return Fc(
          t,
          e,
          p
        );
      if (n = re, n !== null && (u = In(
        n,
        p
      ), u !== 0 && u !== m.retryLane))
        throw m.retryLane = u, Vi(t, u), Ql(n, t, u), zh;
      return Cd(c) || ds(), Fc(
        t,
        e,
        p
      );
    }
    return Cd(c) ? (e.flags |= 192, e.child = t.child, null) : (t = m.treeContext, oe = Un(c.nextSibling), tl = e, wt = !0, $a = null, Rn = !1, t !== null && Pm(e, t), e = Dh(
      e,
      u.children
    ), e.flags |= 134221824, e);
  }
  function p_(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    n !== null && (n.lanes |= e), xc(t.return, e, l);
  }
  function v_(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && qc(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function $c(t, e, l, n, u, c) {
    var m = t.memoizedState;
    m === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: n,
      tail: l,
      tailMode: u,
      treeForkCount: c
    } : (m.isBackwards = e, m.rendering = null, m.renderingStartTime = 0, m.last = n, m.tail = l, m.tailMode = u, m.treeForkCount = c);
  }
  function Rh(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function wh(t, e, l) {
    var n = e.pendingProps, u = n.revealOrder, c = n.tail;
    n = n.children;
    var m = sl.current;
    if (e.flags & 128)
      return lf(e, m), null;
    var p = (m & 2) !== 0;
    if (p ? (m = m & 1 | 2, e.flags |= 128) : m &= 1, lf(e, m), u === "backwards" && t !== null ? (Rh(t), $e(t, e, n, l), Rh(t)) : $e(t, e, n, l), n = wt ? Kr : 0, !p && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && p_(t, l, e);
        else if (t.tag === 19)
          p_(t, l, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (u) {
      case "backwards":
        l = v_(e.child), l === null ? (u = e.child, e.child = null) : (u = l.sibling, l.sibling = null, Rh(e)), $c(
          e,
          !0,
          u,
          null,
          c,
          n
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, u = e.child, e.child = null; u !== null; ) {
          if (t = u.alternate, t !== null && qc(t) === null) {
            e.child = u;
            break;
          }
          t = u.sibling, u.sibling = l, l = u, u = t;
        }
        $c(
          e,
          !0,
          l,
          null,
          c,
          n
        );
        break;
      case "together":
        $c(
          e,
          !1,
          null,
          null,
          void 0,
          n
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = v_(e.child), l === null ? (u = e.child, e.child = null) : (u = l.sibling, l.sibling = null), $c(
          e,
          !1,
          u,
          l,
          c,
          n
        );
    }
    return e.child;
  }
  function y_(t, e, l) {
    var n = e.pendingProps;
    return Pa(e, e.type, n.value), $e(t, e, n.children, l), e.child;
  }
  function Ua(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), ci |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (ki(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(i(153));
    if (e.child !== null) {
      for (t = e.child, l = Ca(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = Ca(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Uh(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Cc(t)));
  }
  function G2(t, e, l) {
    switch (e.tag) {
      case 3:
        en(e, e.stateNode.containerInfo), Pa(e, Ge, t.memoizedState.cache), Zi();
        break;
      case 27:
      case 5:
        Me(e);
        break;
      case 4:
        en(e, e.stateNode.containerInfo);
        break;
      case 10:
        Pa(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, ih(e), null;
        break;
      case 13:
        var n = e.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null)
            return ai(e), e.flags |= 128, null;
          n = ki(
            t,
            e,
            l,
            !1
          );
          var u = e.child.childLanes;
          return n || (l & u) !== 0 ? __(t, e, l) : (ai(e), t = Ua(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        ai(e);
        break;
      case 19:
        if (e.flags & 128)
          return wh(
            t,
            e,
            l
          );
        if (u = (t.flags & 128) !== 0, n = (l & e.childLanes) !== 0, n || (ki(
          t,
          e,
          l,
          !1
        ), n = (l & e.childLanes) !== 0), u) {
          if (n)
            return wh(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (u = e.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), lf(e, sl.current), n) break;
        return null;
      case 22:
        return e.lanes = 0, s_(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Pa(e, Ge, t.memoizedState.cache);
    }
    return Ua(t, e, l);
  }
  function b_(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        je = !0;
      else {
        if (!Uh(t, l) && (e.flags & 128) === 0)
          return je = !1, G2(
            t,
            e,
            l
          );
        je = (t.flags & 131072) !== 0;
      }
    else
      je = !1, wt && (e.flags & 1048576) !== 0 && Wm(e, Kr, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (t = $i(e.elementType), e.type = t, typeof t == "function")
            Go(t) ? (n = tu(t, n), e.tag = 1, e = m_(
              null,
              e,
              t,
              n,
              l
            )) : (e.tag = 0, e = xh(
              null,
              e,
              t,
              n,
              l
            ));
          else {
            if (t != null) {
              var u = t.$$typeof;
              if (u === J) {
                e.tag = 11, e = r_(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (u === ot) {
                e.tag = 14, e = f_(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (u === mt) {
                e.tag = 10, e.type = t, e = y_(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = yt(t) || t, Error(i(306, e, ""));
          }
        }
        return e;
      case 0:
        return xh(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return n = e.type, u = tu(
          n,
          e.pendingProps
        ), m_(
          t,
          e,
          n,
          u,
          l
        );
      case 3:
        t: {
          if (en(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(i(387));
          n = e.pendingProps;
          var c = e.memoizedState;
          u = c.element, th(t, e), ef(e, n, null, l);
          var m = e.memoizedState;
          if (n = m.cache, Pa(e, Ge, n), n !== c.cache && Jo(
            e,
            [Ge],
            l,
            !0
          ), tf(), n = m.element, c.isDehydrated)
            if (c = {
              element: n,
              isDehydrated: !1,
              cache: m.cache
            }, e.updateQueue.baseState = c, e.memoizedState = c, e.flags & 256) {
              e = g_(
                t,
                e,
                n,
                l
              );
              break t;
            } else if (n !== u) {
              u = An(
                Error(i(424)),
                e
              ), Jr(u), e = g_(
                t,
                e,
                n,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, oe = Un(t.firstChild), tl = e, wt = !0, $a = null, Rn = !0, l = sg(
                e,
                null,
                n,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (Zi(), n === u) {
              e = Ua(
                t,
                e,
                l
              );
              break t;
            }
            $e(t, e, n, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return ku(t, e), t === null ? (l = Q1(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : wt || (e.stateNode = O1(
          e.type,
          e.pendingProps,
          Kt.current,
          e
        )) : e.memoizedState = Q1(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Me(e), t === null && wt && (n = e.stateNode = G1(
          e.type,
          e.pendingProps,
          Kt.current
        ), tl = e, Rn = !0, u = oe, di(e.type) ? (Nd = u, oe = Un(n.firstChild)) : oe = u), $e(
          t,
          e,
          e.pendingProps.children,
          l
        ), ku(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && wt && ((u = n = oe) && (n = Hb(
          n,
          e.type,
          e.pendingProps,
          Rn
        ), n !== null ? (e.stateNode = n, tl = e, oe = Un(n.firstChild), Rn = !1, u = !0) : u = !1), u || Wa(e)), Me(e), u = e.type, c = e.pendingProps, m = t !== null ? t.memoizedProps : null, n = c.children, Ed(u, c) ? n = null : m !== null && Ed(u, m) && (e.flags |= 32), e.memoizedState !== null && (u = fh(
          t,
          e,
          N2,
          null,
          null,
          l
        ), sr._currentValue = u), ku(t, e), $e(t, e, n, l), e.child;
      case 6:
        return t === null && wt && ((t = l = oe) && (l = qb(
          l,
          e.pendingProps,
          Rn
        ), l !== null ? (e.stateNode = l, tl = e, oe = null, t = !0) : t = !1), t || Wa(e)), null;
      case 13:
        return __(t, e, l);
      case 4:
        return en(
          e,
          e.stateNode.containerInfo
        ), n = e.pendingProps, t === null ? e.child = Pi(
          e,
          null,
          n,
          l
        ) : $e(t, e, n, l), e.child;
      case 11:
        return r_(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return n = e.pendingProps, ku(t, e), $e(t, e, n, l), e.child;
      case 8:
        return $e(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return $e(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return y_(t, e, l);
      case 9:
        return u = e.type._context, n = e.pendingProps.children, Ki(e), u = fl(u), n = n(u), e.flags |= 1, $e(t, e, n, l), e.child;
      case 14:
        return f_(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return c_(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return wh(t, e, l);
      case 31:
        return L2(t, e, l);
      case 22:
        return s_(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return Ki(e), n = fl(Ge), t === null ? (u = Wo(), u === null && (u = re, c = Fo(), u.pooledCache = c, c.refCount++, c !== null && (u.pooledCacheLanes |= l), u = c), e.memoizedState = { parent: n, cache: u }, Io(e), Pa(e, Ge, u)) : ((t.lanes & l) !== 0 && (th(t, e), ef(e, null, null, l), tf()), u = t.memoizedState, c = e.memoizedState, u.parent !== n ? (u = { parent: n, cache: n }, e.memoizedState = u, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = u), Pa(e, Ge, n)) : (n = c.cache, Pa(e, Ge, n), n !== u.cache && Jo(
          e,
          [Ge],
          l,
          !0
        ))), $e(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), n = e.pendingProps, n.name != null && n.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : wt && Mc(e), t !== null && t.memoizedProps.name !== n.name ? e.flags |= 4194816 : ku(t, e), $e(t, e, n.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(i(156, e.tag));
  }
  function Ha(t) {
    t.flags |= 4;
  }
  function Hh(t, e, l, n, u) {
    var c;
    if ((c = (t.mode & 32) !== 0) && (c = l === null ? F1(e, n) : F1(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)), c) {
      if (t.flags |= 16777216, (u & 335544128) === u)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (e1()) t.flags |= 8192;
        else
          throw Wi = Rc, Po;
    } else t.flags &= -16777217;
  }
  function E_(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !$1(e))
      if (e1()) t.flags |= 8192;
      else
        throw Wi = Rc, Po;
  }
  function Wc(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? se() : 536870912, t.lanes |= e, Wu |= e);
  }
  function ff(t, e) {
    if (!wt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, n = null; l !== null; )
            l.alternate !== null && (n = l), l = l.sibling;
          n === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : n.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
      }
  }
  function he(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, n = 0;
    if (e)
      for (var u = t.child; u !== null; )
        l |= u.lanes | u.childLanes, n |= u.subtreeFlags & 1206910976, n |= u.flags & 1206910976, u.return = t, u = u.sibling;
    else
      for (u = t.child; u !== null; )
        l |= u.lanes | u.childLanes, n |= u.subtreeFlags, n |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= n, t.childLanes = l, e;
  }
  function V2(t, e, l) {
    var n = e.pendingProps;
    switch (Zo(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return he(e), null;
      case 1:
        return he(e), null;
      case 3:
        return l = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Da(Ge), Yl(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Lu(e) ? Ha(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, ko())), he(e), null;
      case 26:
        var u = e.type, c = e.memoizedState;
        return t === null ? (Ha(e), c !== null ? (he(e), E_(e, c)) : (he(e), Hh(
          e,
          u,
          null,
          n,
          l
        ))) : c ? c !== t.memoizedState ? (Ha(e), he(e), E_(e, c)) : (he(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && Ha(e), he(e), Hh(
          e,
          u,
          t,
          n,
          l
        )), null;
      case 27:
        if (ln(e), l = Kt.current, u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && Ha(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(i(166));
            return he(e), e.subtreeFlags &= -33554433, null;
          }
          t = qe.current, Lu(e) ? Im(e) : (t = G1(u, n, l), e.stateNode = t, Ha(e));
        }
        return he(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (ln(e), u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && Ha(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(i(166));
            return he(e), e.subtreeFlags &= -33554433, null;
          }
          if (c = qe.current, Lu(e))
            Im(e);
          else {
            var m = yf(
              Kt.current
            );
            switch (c) {
              case 1:
                c = m.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                c = m.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    c = m.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    c = m.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    c = m.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(
                      c.firstChild
                    );
                    break;
                  case "select":
                    c = typeof n.is == "string" ? m.createElement("select", {
                      is: n.is
                    }) : m.createElement("select"), n.multiple ? c.multiple = !0 : n.size && (c.size = n.size);
                    break;
                  default:
                    c = typeof n.is == "string" ? m.createElement(u, { is: n.is }) : m.createElement(u);
                }
            }
            c[Le] = e, c[Xe] = n;
            t: for (m = e.child; m !== null; ) {
              if (m.tag === 5 || m.tag === 6)
                c.appendChild(m.stateNode);
              else if (m.tag !== 4 && m.tag !== 27 && m.child !== null) {
                m.child.return = m, m = m.child;
                continue;
              }
              if (m === e) break t;
              for (; m.sibling === null; ) {
                if (m.return === null || m.return === e)
                  break t;
                m = m.return;
              }
              m.sibling.return = m.return, m = m.sibling;
            }
            e.stateNode = c;
            t: switch (hl(c, u, n), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break t;
              case "img":
                n = !0;
                break t;
              default:
                n = !1;
            }
            n && Ha(e);
          }
        }
        return he(e), e.subtreeFlags &= -33554433, Hh(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== n && Ha(e);
        else {
          if (typeof n != "string" && e.stateNode === null)
            throw Error(i(166));
          if (t = Kt.current, Lu(e)) {
            if (t = e.stateNode, l = e.memoizedProps, n = null, u = tl, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  n = u.memoizedProps;
              }
            t[Le] = e, t = !!(t.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || b1(t.nodeValue, l)), t || Wa(e, !0);
          } else
            t = yf(t).createTextNode(
              n
            ), t[Le] = e, e.stateNode = t;
        }
        return he(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (n = Lu(e), l !== null) {
            if (t === null) {
              if (!n) throw Error(i(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(i(557));
              t[Le] = e;
            } else
              Zi(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            he(e), t = !1;
          } else
            l = ko(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (on(e), e) : (on(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(i(558));
        }
        return he(e), null;
      case 13:
        if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = Lu(e), n !== null && n.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(i(318));
              if (u = e.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(i(317));
              u[Le] = e;
            } else
              Zi(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            he(e), u = !1;
          } else
            u = ko(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return e.flags & 256 ? (on(e), e) : (on(e), null);
        }
        return on(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = n !== null, t = t !== null && t.memoizedState !== null, l && (n = e.child, u = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (u = n.alternate.memoizedState.cachePool.pool), c = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (c = n.memoizedState.cachePool.pool), c !== u && (n.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Wc(e, e.updateQueue), he(e), null);
      case 4:
        return Yl(), t === null && _d(e.stateNode.containerInfo), e.flags |= 67108864, he(e), null;
      case 10:
        return Da(e.type), he(e), null;
      case 19:
        if (uh(e), n = e.memoizedState, n === null) return he(e), null;
        if (u = (e.flags & 128) !== 0, c = n.rendering, c === null)
          if (u) ff(n, !1);
          else {
            if (Ae !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (c = qc(t), c !== null) {
                  for (e.flags |= 128, ff(n, !1), t = c.updateQueue, e.updateQueue = t, Wc(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    Jm(l, t), l = l.sibling;
                  return lf(
                    e,
                    sl.current & 1 | 2
                  ), wt && Aa(e, n.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            n.tail !== null && gt() > cs && (e.flags |= 128, u = !0, ff(n, !1), e.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = qc(c), t !== null) {
              if (e.flags |= 128, u = !0, t = t.updateQueue, e.updateQueue = t, Wc(e, t), ff(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !c.alternate && !wt)
                return he(e), null;
            } else
              2 * gt() - n.renderingStartTime > cs && l !== 536870912 && (e.flags |= 128, u = !0, ff(n, !1), e.lanes = 4194304);
          n.isBackwards ? (c.sibling = e.child, e.child = c) : (t = n.last, t !== null ? t.sibling = c : e.child = c, n.last = c);
        }
        if (n.tail !== null) {
          t = n.tail;
          t: {
            for (l = t; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return n.rendering = t, n.tail = t.sibling, n.renderingStartTime = gt(), t.sibling = null, c = sl.current, c = u ? c & 1 | 2 : c & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !l || wt ? lf(e, c) : (l = c, At(cl, e), At(sl, l), vl === null && (vl = e)), wt && Aa(e, n.treeForkCount), t;
        }
        return he(e), null;
      case 22:
      case 23:
        return on(e), ah(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (he(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : he(e), l = e.updateQueue, l !== null && Wc(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== l && (e.flags |= 2048), t !== null && Y(Fi), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Da(Ge), he(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, he(e), null;
    }
    throw Error(i(156, e.tag));
  }
  function j2(t, e) {
    switch (Zo(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Da(Ge), Yl(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return ln(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (on(e), e.alternate === null)
            throw Error(i(340));
          Zi();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (on(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(i(340));
          Zi();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return uh(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Yl(), null;
      case 10:
        return Da(e.type), null;
      case 22:
      case 23:
        return on(e), ah(), t !== null && Y(Fi), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Da(Ge), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function S_(t, e) {
    switch (Zo(e), e.tag) {
      case 3:
        Da(Ge), Yl();
        break;
      case 26:
      case 27:
      case 5:
        ln(e);
        break;
      case 4:
        Yl();
        break;
      case 31:
        e.memoizedState !== null && on(e);
        break;
      case 13:
        on(e);
        break;
      case 19:
        uh(e);
        break;
      case 10:
        Da(e.type);
        break;
      case 22:
      case 23:
        on(e), ah(), t !== null && Y(Fi);
        break;
      case 24:
        Da(Ge);
    }
  }
  function cf(t, e) {
    try {
      var l = e.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        l = u;
        do {
          if ((l.tag & t) === t) {
            n = void 0;
            var c = l.create, m = l.inst;
            n = c(), m.destroy = n;
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (p) {
      ee(e, e.return, p);
    }
  }
  function ui(t, e, l) {
    try {
      var n = e.updateQueue, u = n !== null ? n.lastEffect : null;
      if (u !== null) {
        var c = u.next;
        n = c;
        do {
          if ((n.tag & t) === t) {
            var m = n.inst, p = m.destroy;
            if (p !== void 0) {
              m.destroy = void 0, u = e;
              var O = l, D = p;
              try {
                D();
              } catch (q) {
                ee(
                  u,
                  O,
                  q
                );
              }
            }
          }
          n = n.next;
        } while (n !== c);
      }
    } catch (q) {
      ee(e, e.return, q);
    }
  }
  function T_(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        hg(e, l);
      } catch (n) {
        ee(t, t.return, n);
      }
    }
  }
  function O_(t, e, l) {
    l.props = tu(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (n) {
      ee(t, e, n);
    }
  }
  function aa(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var n = t.stateNode;
            break;
          case 30:
            var u = t.stateNode, c = za(t.memoizedProps, u);
            (u.ref === null || u.ref.name !== c) && (u.ref = D1(c)), n = u.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var m = new _n(t);
              v(
                t.child,
                !1,
                wb,
                m,
                void 0,
                void 0
              ), t.stateNode = m;
            }
            n = t.stateNode;
            break;
          default:
            n = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(n) : l.current = n;
      }
    } catch (p) {
      ee(t, e, p);
    }
  }
  function ol(t, e) {
    var l = t.ref, n = t.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (u) {
          ee(t, e, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          ee(t, e, u);
        }
      else l.current = null;
  }
  function Pc(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        Y1(
          t.stateNode,
          e[l]
        );
  }
  function M_(t) {
    for (var e = t.return; e !== null && (Yh(e) && Y1(t.stateNode, e.stateNode), !qh(e)); )
      e = e.return;
  }
  function sf(t) {
    for (var e = t.return; e !== null && (Yh(e) && Ub(t.stateNode, e.stateNode), !qh(e)); )
      e = e.return;
  }
  function qh(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Yh(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Bh(t) {
    var e = t.type, l = t.memoizedProps, n = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && n.focus();
          break t;
        case "img":
          l.src ? n.src = l.src : l.srcSet && (n.srcset = l.srcSet);
      }
    } catch (u) {
      ee(t, t.return, u);
    }
  }
  function Lh(t, e, l) {
    try {
      var n = t.stateNode;
      gb(n, t.type, l, e), n[Xe] = e;
    } catch (u) {
      ee(t, t.return, u);
    }
  }
  function z_(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && di(t.type) || t.tag === 4;
  }
  function Xh(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || z_(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && di(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Gh(t, e, l, n) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(u, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(u), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = ea)), Pc(t, n), kt = !0;
    else if (u !== 4 && (u === 27 && (Pc(t, n), n = null, di(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (Gh(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        Gh(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function Ic(t, e, l, n) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? l.insertBefore(u, e) : l.appendChild(u), Pc(t, n), kt = !0;
    else if (u !== 4 && (u === 27 && (Pc(t, n), n = null, di(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (Ic(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        Ic(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function x_(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var n = t.type, u = e.attributes; u.length; )
        e.removeAttributeNode(u[0]);
      hl(e, n, l), e[Le] = t, e[Xe] = l;
    } catch (c) {
      ee(t, t.return, c);
    }
  }
  var ts = !1, hn = null;
  function C_(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (ts = !0);
  }
  var ia = null;
  function A_() {
    var t = ia;
    return ia = null, t;
  }
  var Vl = 0;
  function Ku(t, e, l, n, u) {
    return Vl = 0, N_(
      t.child,
      e,
      l,
      n,
      u
    );
  }
  function N_(t, e, l, n, u) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var m = t.stateNode;
        if (n !== null) {
          var p = Od(m);
          n.push(p), p.view && (c = !0);
        } else
          c || Od(m).view && (c = !0);
        ts = !0, A1(
          m,
          Vl === 0 ? e : e + "_" + Vl,
          l
        ), Vl++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && u || N_(
        t.child,
        e,
        l,
        n,
        u
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function ua(t, e) {
    for (; t !== null; )
      t.tag === 5 ? N1(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ua(
        t.child,
        e
      )), t = t.sibling;
  }
  function es(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (es(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(i(544));
          var l = e.name;
          e = xa(e.default, e.share), e !== "none" && (Ku(
            t,
            l,
            e,
            null,
            !1
          ) || ua(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Vh(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, n = t.memoizedProps, u = za(n, l), c = xa(
        n.default,
        l.paired ? n.share : n.enter
      );
      c !== "none" ? Ku(t, u, c, null, !1) ? (es(t), l.paired || e || er(t, n.onEnter)) : ua(t.child, !1) : es(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Vh(t, e), t = t.sibling;
    else es(t);
  }
  function jh(t) {
    if (hn !== null && hn.size !== 0) {
      var e = hn;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, n = l.name;
              if (n != null && n !== "auto") {
                var u = e.get(n);
                if (u !== void 0) {
                  var c = xa(
                    l.default,
                    l.share
                  );
                  if (c !== "none" && (Ku(
                    t,
                    n,
                    c,
                    null,
                    !1
                  ) ? (c = t.stateNode, u.paired = c, c.paired = u, er(t, l.onShare)) : ua(t.child, !1)), e.delete(n), e.size === 0) break;
                }
              }
            }
            jh(t);
          }
          t = t.sibling;
        }
    }
  }
  function Zh(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = za(e, t.stateNode), n = hn !== null ? hn.get(l) : void 0, u = xa(
        e.default,
        n !== void 0 ? e.share : e.exit
      );
      u !== "none" && (Ku(t, l, u, null, !1) ? n !== void 0 ? (u = t.stateNode, n.paired = u, u.paired = n, hn.delete(l), er(t, e.onShare)) : er(t, e.onExit) : ua(t.child, !1)), hn !== null && jh(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Zh(t), t = t.sibling;
    else
      hn !== null && jh(t);
  }
  function D_(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = za(e, t.stateNode);
        e = xa(e.default, e.update), t.flags &= -5, e !== "none" && Ku(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && D_(t);
      t = t.sibling;
    }
  }
  function Qh(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, ua(t.child, !1));
          }
          Qh(t);
        }
        t = t.sibling;
      }
  }
  function ls(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ua(t.child, !1), Qh(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ls(t), t = t.sibling;
    else Qh(t);
  }
  function R_(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ua(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && R_(t), t = t.sibling;
  }
  function kh(t, e, l, n, u, c, m) {
    for (var p = !1; e !== null; ) {
      if (e.tag === 5) {
        var O = e.stateNode;
        if (c !== null && Vl < c.length) {
          var D = c[Vl], q = Od(O);
          (D.view || q.view) && (p = !0);
          var j;
          if (j = (t.flags & 4) === 0)
            if (q.clip) j = !0;
            else {
              j = D.rect;
              var A = q.rect;
              j = j.y !== A.y || j.x !== A.x || j.height !== A.height || j.width !== A.width;
            }
          j && (t.flags |= 4), q.abs ? q = !D.abs : (D = D.rect, q = q.rect, q = D.height !== q.height || D.width !== q.width), q && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && A1(
          O,
          Vl === 0 ? l : l + "_" + Vl,
          u
        ), p && (t.flags & 4) !== 0 || (ia === null && (ia = []), ia.push(
          O,
          Vl === 0 ? n : n + "_" + Vl,
          e.memoizedProps
        )), Vl++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && m ? t.flags |= e.flags & 32 : kh(
        t,
        e.child,
        l,
        n,
        u,
        c,
        m
      ) && (p = !0));
      e = e.sibling;
    }
    return p;
  }
  function w_(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, n = t.stateNode, u = za(l, n), c = xa(l.default, l.update), m;
        m = t.memoizedState, t.memoizedState = null, n = t;
        var p = t.child;
        Vl = 0, u = kh(
          n,
          p,
          u,
          u,
          c,
          m,
          !1
        ), (t.flags & 4) !== 0 && u && er(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && w_(t);
      t = t.sibling;
    }
  }
  var el = !1, Pt = !1, ra = !1, Kh = !1, U_ = typeof WeakSet == "function" ? WeakSet : Set, ll = null, fa = !1, of = !1, ns = !1, Jh = !1;
  function Z2(t, e, l) {
    if (t = t.containerInfo, yd = or, t = Bm(t), Uo(t)) {
      if ("selectionStart" in t)
        var n = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          n = (n = t.ownerDocument) && n.defaultView || window;
          var u = n.getSelection && n.getSelection();
          if (u && u.rangeCount !== 0) {
            n = u.anchorNode;
            var c = u.anchorOffset, m = u.focusNode;
            u = u.focusOffset;
            try {
              n.nodeType, m.nodeType;
            } catch {
              n = null;
              break t;
            }
            var p = 0, O = -1, D = -1, q = 0, j = 0, A = t, H = null;
            e: for (; ; ) {
              for (var et; A !== n || c !== 0 && A.nodeType !== 3 || (O = p + c), A !== m || u !== 0 && A.nodeType !== 3 || (D = p + u), A.nodeType === 3 && (p += A.nodeValue.length), (et = A.firstChild) !== null; )
                H = A, A = et;
              for (; ; ) {
                if (A === t) break e;
                if (H === n && ++q === c && (O = p), H === m && ++j === u && (D = p), (et = A.nextSibling) !== null) break;
                A = H, H = A.parentNode;
              }
              A = et;
            }
            n = O === -1 || D === -1 ? null : { start: O, end: D };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (bd = { focusedElem: t, selectionRange: n }, or = !1, l = (l & 335544064) === l, ll = e, e = l ? 9270 : 1024; ll !== null; ) {
      if (t = ll, l && (n = t.deletions, n !== null))
        for (c = 0; c < n.length; c++)
          l && Zh(n[c]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && C_(t), as(l);
      else {
        if (t.tag === 22) {
          if (n = t.alternate, t.memoizedState !== null) {
            n !== null && n.memoizedState === null && l && Zh(n), as(l);
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            l && C_(t), as(l);
            continue;
          }
        }
        n = t.child, (t.subtreeFlags & e) !== 0 && n !== null ? (n.return = t, ll = n) : (l && D_(t), as(l));
      }
    }
    hn = null;
  }
  function as(t) {
    for (; ll !== null; ) {
      var e = ll, l = t, n = e.alternate, u = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && n !== null) {
            l = void 0, u = n.memoizedProps, n = n.memoizedState;
            var c = e.stateNode;
            try {
              var m = tu(
                e.type,
                u
              );
              l = c.getSnapshotBeforeUpdate(
                m,
                n
              ), c.__reactInternalSnapshotBeforeUpdate = l;
            } catch (p) {
              ee(e, e.return, p);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (n = e.stateNode.containerInfo, l = n.nodeType, l === 9)
              xd(n);
            else if (l === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  xd(n);
                  break;
                default:
                  n.textContent = "";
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
        case 30:
          l && n !== null && (l = za(
            n.memoizedProps,
            n.stateNode
          ), u = e.memoizedProps, u = xa(u.default, u.update), u !== "none" && Ku(
            n,
            l,
            u,
            n.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(i(163));
      }
      if (n = e.sibling, n !== null) {
        n.return = e.return, ll = n;
        break;
      }
      ll = e.return;
    }
  }
  function H_(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        ca(t, l), n & 4 && cf(5, l);
        break;
      case 1:
        if (ca(t, l), n & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (m) {
              ee(l, l.return, m);
            }
          else {
            var u = tu(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                u,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (m) {
              ee(
                l,
                l.return,
                m
              );
            }
          }
        n & 64 && T_(l), n & 512 && aa(l, l.return);
        break;
      case 3:
        if (ca(t, l), n & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            hg(t, e);
          } catch (m) {
            ee(l, l.return, m);
          }
        }
        break;
      case 27:
        e === null && n & 4 && x_(l);
      case 26:
      case 5:
        ca(t, l), e === null && n & 4 && Bh(l), n & 512 && aa(l, l.return);
        break;
      case 12:
        ca(t, l);
        break;
      case 31:
        ca(t, l), n & 4 && L_(t, l);
        break;
      case 13:
        ca(t, l), n & 4 && X_(t, l), n & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = lb.bind(
          null,
          l
        ), Yb(t, l))));
        break;
      case 22:
        if (n = l.memoizedState !== null || el, !n) {
          var c = e !== null && e.memoizedState !== null || Pt;
          e = el, u = Pt, el = n, (Pt = c) && !u ? (n = 2, (l.subtreeFlags & 8772) !== 0 && (n |= 1), kn(
            t,
            l,
            n
          )) : ca(t, l), el = e, Pt = u;
        }
        break;
      case 30:
        ca(t, l), n & 512 && aa(l, l.return);
        break;
      case 7:
        n & 512 && aa(l, l.return);
      default:
        ca(t, l);
    }
  }
  function Fh(t, e) {
    for (t = t.child; t !== null; )
      q_(t, e), t = t.sibling;
  }
  function q_(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var n = l.style;
            typeof n.setProperty == "function" ? n.setProperty("display", "none", "important") : n.display = "none";
          } else {
            var u = t.stateNode, c = t.memoizedProps.style, m = c != null && c.hasOwnProperty("display") ? c.display : null;
            u.style.display = m == null || typeof m == "boolean" ? "" : ("" + m).trim();
          }
        } catch (O) {
          ee(t, t.return, O);
        }
        $h(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, kt = !0;
        } catch (O) {
          ee(t, t.return, O);
        }
        break;
      case 18:
        try {
          var p = t.stateNode;
          e ? C1(p, !0) : C1(t.stateNode, !1);
        } catch (O) {
          ee(t, t.return, O);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Fh(t, e);
        break;
      default:
        Fh(t, e);
    }
  }
  function $h(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, n = e;
          switch (l.tag) {
            case 4:
              q_(l, n);
              break t;
            case 22:
              l.memoizedState === null && $h(l, n);
              break t;
            default:
              $h(l, n);
          }
        }
        t = t.sibling;
      }
  }
  function Y_(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Y_(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && cc(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var ve = null, jl = !1;
  function Zn(t, e, l) {
    for (l = l.child; l !== null; )
      B_(t, e, l), l = l.sibling;
  }
  function B_(t, e, l) {
    if (ft && typeof ft.onCommitFiberUnmount == "function")
      try {
        ft.onCommitFiberUnmount(bt, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Pt || ol(l, e), Zn(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Pt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Pt || ol(l, e), sf(l);
        var n = ve, u = jl;
        di(l.type) && (ve = l.stateNode, jl = !1), Zn(
          t,
          e,
          l
        ), V1(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), ve = n, jl = u;
        break;
      case 5:
        Pt || ol(l, e), sf(l);
      case 6:
        if (l.tag === 6 && sf(l), n = ve, u = jl, ve = null, Zn(
          t,
          e,
          l
        ), ve = n, jl = u, ve !== null)
          if (jl)
            try {
              (ve.nodeType === 9 ? ve.body : ve.nodeName === "HTML" ? ve.ownerDocument.body : ve).removeChild(l.stateNode), kt = !0;
            } catch (c) {
              ee(
                l,
                e,
                c
              );
            }
          else
            try {
              ve.removeChild(l.stateNode), kt = !0;
            } catch (c) {
              ee(
                l,
                e,
                c
              );
            }
        break;
      case 18:
        ve !== null && (jl ? (t = ve, x1(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), hr(t)) : x1(ve, l.stateNode));
        break;
      case 4:
        n = ve, u = jl, ve = l.stateNode.containerInfo, jl = !0, Zn(
          t,
          e,
          l
        ), ve = n, jl = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ui(2, l, e), Pt || ui(4, l, e), Zn(
          t,
          e,
          l
        );
        break;
      case 1:
        Pt || (ol(l, e), n = l.stateNode, typeof n.componentWillUnmount == "function" && O_(
          l,
          e,
          n
        )), Zn(
          t,
          e,
          l
        );
        break;
      case 21:
        Zn(
          t,
          e,
          l
        );
        break;
      case 22:
        Pt = (n = Pt) || l.memoizedState !== null, Zn(
          t,
          e,
          l
        ), Pt = n;
        break;
      case 30:
        ol(l, e), Zn(
          t,
          e,
          l
        );
        break;
      case 7:
        Pt || ol(l, e), Zn(
          t,
          e,
          l
        );
        break;
      default:
        Zn(
          t,
          e,
          l
        );
    }
  }
  function L_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        hr(t);
      } catch (l) {
        ee(e, e.return, l);
      }
    }
  }
  function X_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        hr(t);
      } catch (l) {
        ee(e, e.return, l);
      }
  }
  function Q2(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new U_()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new U_()), e;
      default:
        throw Error(i(435, t.tag));
    }
  }
  function is(t, e) {
    var l = Q2(t);
    e.forEach(function(n) {
      if (!l.has(n)) {
        l.add(n);
        var u = nb.bind(null, t, n);
        n.then(u, u);
      }
    });
  }
  function zl(t, e, l) {
    var n = e.deletions;
    if (n !== null)
      for (var u = 0; u < n.length; u++) {
        var c = n[u], m = t, p = e, O = p;
        t: for (; O !== null; ) {
          switch (O.tag) {
            case 27:
              if (di(O.type)) {
                ve = O.stateNode, jl = !1;
                break t;
              }
              break;
            case 5:
              ve = O.stateNode, jl = !1;
              break t;
            case 3:
            case 4:
              ve = O.stateNode.containerInfo, jl = !0;
              break t;
          }
          O = O.return;
        }
        if (ve === null) throw Error(i(160));
        B_(m, p, c), ve = null, jl = !1, m = c.alternate, m !== null && (m.return = null), c.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        G_(e, t, l), e = e.sibling;
  }
  var Qn = null;
  function G_(t, e, l) {
    var n = t.alternate, u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (n = t.updateQueue, n = n !== null ? n.events : null, n !== null))
          for (var c = 0; c < n.length; c++) {
            var m = n[c];
            m.ref.impl = m.nextImpl;
          }
        zl(e, t, l), xl(t), u & 4 && (ui(3, t, t.return), cf(3, t), ui(5, t, t.return));
        break;
      case 1:
        zl(e, t, l), xl(t), u & 512 && (Pt || n === null || ol(n, n.return)), u & 64 && el && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (c = Qn, zl(e, t, l), xl(t), u & 512 && (Pt || n === null || ol(n, n.return)), u & 4)
          if (u = n !== null ? n.memoizedState : null, l = t.memoizedState, n === null)
            if (l === null)
              if (t.stateNode === null)
                if (el)
                  t.stateNode = O1(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, u = c.ownerDocument || c;
                    e: switch (e) {
                      case "title":
                        n = u.getElementsByTagName("title")[0], (!n || n[qr] || n[Le] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = u.createElement(e), u.head.insertBefore(
                          n,
                          u.querySelector("head > title")
                        )), hl(n, e, l), n[Le] = t, Ie(n), e = n;
                        break t;
                      case "link":
                        if (c = J1(
                          "link",
                          "href",
                          u
                        ).get(e + (l.href || ""))) {
                          for (m = 0; m < c.length; m++)
                            if (n = c[m], n.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && n.getAttribute("rel") === (l.rel == null ? null : l.rel) && n.getAttribute("title") === (l.title == null ? null : l.title) && n.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              c.splice(m, 1);
                              break e;
                            }
                        }
                        n = u.createElement(e), hl(n, e, l), u.head.appendChild(n);
                        break;
                      case "meta":
                        if (c = J1(
                          "meta",
                          "content",
                          u
                        ).get(e + (l.content || ""))) {
                          for (m = 0; m < c.length; m++)
                            if (n = c[m], n.getAttribute("content") === (l.content == null ? null : "" + l.content) && n.getAttribute("name") === (l.name == null ? null : l.name) && n.getAttribute("property") === (l.property == null ? null : l.property) && n.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && n.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              c.splice(m, 1);
                              break e;
                            }
                        }
                        n = u.createElement(e), hl(n, e, l), u.head.appendChild(n);
                        break;
                      default:
                        throw Error(i(468, e));
                    }
                    n[Le] = t, Ie(n), e = n;
                  }
                  t.stateNode = e;
                }
              else
                el || Ud(c, t.type, t.stateNode);
            else
              t.stateNode = K1(
                c,
                l,
                t.memoizedProps
              );
          else
            u !== l ? (u === null ? (e = n.stateNode, e === null || Pt || e.parentNode.removeChild(e)) : u.count--, l === null ? el || Ud(c, t.type, t.stateNode) : K1(c, l, t.memoizedProps)) : l === null && t.stateNode !== null && Lh(
              t,
              t.memoizedProps,
              n.memoizedProps
            );
        break;
      case 27:
        zl(e, t, l), xl(t), u & 512 && (Pt || n === null || ol(n, n.return)), n !== null && u & 4 && Lh(
          t,
          t.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (c = ra, ra = !1, zl(e, t, l), ra = c, xl(t), u & 512 && (Pt || n === null || ol(n, n.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Au(e, ""), kt = !0;
          } catch (q) {
            ee(t, t.return, q);
          }
        }
        u & 4 && t.stateNode != null && (e = t.memoizedProps, Lh(
          t,
          e,
          n !== null ? n.memoizedProps : e
        )), u & 1024 && (Kh = !0);
        break;
      case 6:
        if (zl(e, t, l), xl(t), u & 4) {
          if (t.stateNode === null)
            throw Error(i(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, kt = !0;
          } catch (q) {
            ee(t, t.return, q);
          }
        }
        break;
      case 3:
        if (kt = !1, bs = null, c = Qn, Qn = bf(e.containerInfo), zl(e, t, l), Qn = c, xl(t), u & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            hr(e.containerInfo);
          } catch (q) {
            ee(t, t.return, q);
          }
        Kh && (Kh = !1, V_(t)), kt = !1;
        break;
      case 4:
        u = ra, ra = el, n = fm(), c = Qn, Qn = bf(
          t.stateNode.containerInfo
        ), zl(e, t, l), xl(t), Qn = c, kt && of && (ns = !0), kt = n, ra = u;
        break;
      case 12:
        zl(e, t, l), xl(t);
        break;
      case 31:
        zl(e, t, l), xl(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, is(t, e)));
        break;
      case 13:
        zl(e, t, l), xl(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (fs = gt()), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, is(t, e)));
        break;
      case 22:
        c = t.memoizedState !== null, m = n !== null && n.memoizedState !== null;
        var p = el, O = Pt, D = ra;
        el = p || c, ra = D || c, Pt = O || m, zl(e, t, l), Pt = O, ra = D, el = p, xl(t), u & 8192 && (e = t.stateNode, e._visibility = c ? e._visibility & -2 : e._visibility | 1, !c || n === null || m || el || Pt || (e = m || Pt, l = el, n = Pt, el = c || el, Pt = e, ri(t, 2), el = l, Pt = n), !c && ra || Fh(t, c)), u & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, is(t, l))));
        break;
      case 19:
        zl(e, t, l), xl(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, is(t, e)));
        break;
      case 30:
        u & 512 && (Pt || n === null || ol(n, n.return)), u = fm(), c = of, m = (l & 335544064) === l, p = t.memoizedProps, of = m && xa(
          p.default,
          p.update
        ) !== "none", zl(e, t, l), xl(t), m && n !== null && kt && (t.flags |= 4), of = c, kt = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Pt || n === null || ol(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = t);
      default:
        zl(e, t, l), xl(t);
    }
  }
  function xl(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, n = t.return; n !== null; ) {
          if (z_(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        n = null;
        for (var u = t.return; u !== null; ) {
          if (Yh(u)) {
            var c = u.stateNode;
            n === null ? n = [c] : n.push(c);
          }
          if (qh(u)) break;
          u = u.return;
        }
        var m = n;
        if (l == null) throw Error(i(160));
        switch (l.tag) {
          case 27:
            var p = l.stateNode, O = Xh(t);
            Ic(
              t,
              O,
              p,
              m
            );
            break;
          case 5:
            var D = l.stateNode;
            l.flags & 32 && (Au(D, ""), l.flags &= -33);
            var q = Xh(t);
            Ic(
              t,
              q,
              D,
              m
            );
            break;
          case 3:
          case 4:
            var j = l.stateNode.containerInfo, A = Xh(t);
            Gh(
              t,
              A,
              j,
              m
            );
            break;
          default:
            throw Error(i(161));
        }
      } catch (H) {
        ee(t, t.return, H);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function V_(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        V_(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, or = !0, e.reset(), or = !1), t = t.sibling;
      }
  }
  function Ju(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        j_(e, t), e = e.sibling;
    else w_(e);
  }
  function j_(t, e) {
    var l = t.alternate;
    if (l === null) Vh(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Jh = fa = !1, A_(), Ju(e, t), !fa && !ns) {
            if (t = ia, t !== null)
              for (var n = 0; n < t.length; n += 3) {
                l = t[n];
                var u = t[n + 1];
                N1(l, t[n + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Jh = !0;
          }
          ia = null;
          break;
        case 5:
          Ju(e, t);
          break;
        case 4:
          n = fa, fa = !1, Ju(e, t), fa && (ns = !0), fa = n;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Vh(t, !1) : Ju(e, t));
          break;
        case 30:
          n = fa, u = A_(), fa = !1, Ju(e, t), fa && (t.flags |= 4);
          var c = t.memoizedProps, m = t.stateNode;
          e = za(c, m), m = za(l.memoizedProps, m);
          var p = xa(c.default, c.update);
          p === "none" ? e = !1 : (c = l.memoizedState, l.memoizedState = null, l = t.child, Vl = 0, e = kh(
            t,
            l,
            e,
            m,
            p,
            c,
            !0
          ), Vl !== (c === null ? 0 : c.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (er(
            t,
            t.memoizedProps.onUpdate
          ), ia = u) : u !== null && (u.push.apply(u, ia), ia = u), fa = (t.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          Ju(e, t);
      }
  }
  function ca(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        H_(t, e.alternate, e), e = e.sibling;
  }
  function ri(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, n = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ui(4, l, l.return), ri(
            l,
            n
          );
          break;
        case 1:
          ol(l, l.return);
          var u = l.stateNode;
          typeof u.componentWillUnmount == "function" && O_(
            l,
            l.return,
            u
          ), ri(
            l,
            n
          );
          break;
        case 27:
          (n & 2) !== 0 && V1(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          ol(l, l.return), l.tag !== 5 && l.tag !== 27 || sf(l), ri(
            l,
            n
          );
          break;
        case 6:
          sf(l);
          break;
        case 26:
          ol(l, l.return), u = l.stateNode, l.memoizedState !== null || u === null || Pt || u.parentNode.removeChild(u), ri(
            l,
            n
          );
          break;
        case 22:
          l.memoizedState === null && ri(
            l,
            n
          );
          break;
        case 30:
          ol(l, l.return), ri(
            l,
            n
          );
          break;
        case 7:
          ol(l, l.return);
        default:
          ri(
            l,
            n
          );
      }
      t = t.sibling;
    }
  }
  function kn(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var n = e.alternate, u = t, c = e, m = c.flags, p = (l & 1) !== 0;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          kn(
            u,
            c,
            l
          ), cf(4, c);
          break;
        case 1:
          if (kn(
            u,
            c,
            l
          ), n = c, u = n.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (q) {
              ee(n, n.return, q);
            }
          if (n = c, u = n.updateQueue, u !== null) {
            var O = n.stateNode;
            try {
              var D = u.shared.hiddenCallbacks;
              if (D !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < D.length; u++)
                  og(D[u], O);
            } catch (q) {
              ee(n, n.return, q);
            }
          }
          p && m & 64 && T_(c), aa(c, c.return);
          break;
        case 27:
          (l & 2) !== 0 && x_(c);
        case 5:
          c.tag !== 5 && c.tag !== 27 || M_(c), kn(
            u,
            c,
            l
          ), p && n === null && m & 4 && Bh(c), aa(c, c.return);
          break;
        case 6:
          M_(c);
          break;
        case 26:
          O = c.stateNode, c.memoizedState !== null || O === null || el || Ud(
            bf(O.ownerDocument),
            c.type,
            O
          ), kn(
            u,
            c,
            l
          ), p && n === null && m & 4 && Bh(c), aa(c, c.return);
          break;
        case 12:
          kn(
            u,
            c,
            l
          );
          break;
        case 31:
          kn(
            u,
            c,
            l
          ), p && m & 4 && L_(u, c);
          break;
        case 13:
          kn(
            u,
            c,
            l
          ), p && m & 4 && X_(u, c);
          break;
        case 22:
          c.memoizedState === null && kn(
            u,
            c,
            l
          ), aa(c, c.return);
          break;
        case 30:
          kn(
            u,
            c,
            l
          ), aa(c, c.return);
          break;
        case 7:
          aa(c, c.return);
        default:
          kn(
            u,
            c,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Wh(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Fr(l));
  }
  function Ph(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Fr(t));
  }
  function wn(t, e, l, n) {
    var u = (l & 335544064) === l;
    if (e.subtreeFlags & (u ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Z_(
          t,
          e,
          l,
          n
        ), e = e.sibling;
    else u && R_(e);
  }
  function Z_(t, e, l, n) {
    var u = (l & 335544064) === l;
    u && e.alternate === null && e.return !== null && e.return.alternate !== null && ls(e);
    var c = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        wn(
          t,
          e,
          l,
          n
        ), c & 2048 && cf(9, e);
        break;
      case 1:
        wn(
          t,
          e,
          l,
          n
        );
        break;
      case 3:
        wn(
          t,
          e,
          l,
          n
        ), u && Jh && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), c & 2048 && (c = null, e.alternate !== null && (c = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== c && (e.refCount++, c != null && Fr(c)));
        break;
      case 12:
        if (c & 2048) {
          wn(
            t,
            e,
            l,
            n
          ), c = e.stateNode;
          try {
            var m = e.memoizedProps, p = m.id, O = m.onPostCommit;
            typeof O == "function" && O(
              p,
              e.alternate === null ? "mount" : "update",
              c.passiveEffectDuration,
              -0
            );
          } catch (D) {
            ee(e, e.return, D);
          }
        } else
          wn(
            t,
            e,
            l,
            n
          );
        break;
      case 31:
        wn(
          t,
          e,
          l,
          n
        );
        break;
      case 13:
        wn(
          t,
          e,
          l,
          n
        );
        break;
      case 23:
        break;
      case 22:
        m = e.stateNode, p = e.alternate, e.memoizedState !== null ? (u && p !== null && p.memoizedState === null && ls(p), m._visibility & 2 ? wn(
          t,
          e,
          l,
          n
        ) : hf(
          t,
          e
        )) : (u && p !== null && p.memoizedState !== null && ls(e), m._visibility & 2 ? wn(
          t,
          e,
          l,
          n
        ) : (m._visibility |= 2, Fu(
          t,
          e,
          l,
          n,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), c & 2048 && Wh(p, e);
        break;
      case 24:
        wn(
          t,
          e,
          l,
          n
        ), c & 2048 && Ph(e.alternate, e);
        break;
      case 30:
        u && (c = e.alternate, c !== null && (ua(c.child, !0), ua(e.child, !0))), wn(
          t,
          e,
          l,
          n
        );
        break;
      default:
        wn(
          t,
          e,
          l,
          n
        );
    }
  }
  function Fu(t, e, l, n, u) {
    for (u = u && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var c = t, m = e, p = l, O = n, D = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          Fu(
            c,
            m,
            p,
            O,
            u
          ), cf(8, m);
          break;
        case 23:
          break;
        case 22:
          var q = m.stateNode;
          m.memoizedState !== null ? q._visibility & 2 ? Fu(
            c,
            m,
            p,
            O,
            u
          ) : hf(
            c,
            m
          ) : (q._visibility |= 2, Fu(
            c,
            m,
            p,
            O,
            u
          )), u && D & 2048 && Wh(
            m.alternate,
            m
          );
          break;
        case 24:
          Fu(
            c,
            m,
            p,
            O,
            u
          ), u && D & 2048 && Ph(m.alternate, m);
          break;
        default:
          Fu(
            c,
            m,
            p,
            O,
            u
          );
      }
      e = e.sibling;
    }
  }
  function hf(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, n = e, u = n.flags;
        switch (n.tag) {
          case 22:
            hf(l, n), u & 2048 && Wh(
              n.alternate,
              n
            );
            break;
          case 24:
            hf(l, n), u & 2048 && Ph(n.alternate, n);
            break;
          default:
            hf(l, n);
        }
        e = e.sibling;
      }
  }
  var eu = 8192;
  function lu(t, e, l) {
    if (t.subtreeFlags & eu)
      for (t = t.child; t !== null; )
        Q_(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function Q_(t, e, l) {
    switch (t.tag) {
      case 26:
        lu(
          t,
          e,
          l
        ), t.flags & eu && (t.memoizedState !== null ? Wb(
          l,
          Qn,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && P1(l, t)));
        break;
      case 5:
        lu(
          t,
          e,
          l
        ), t.flags & eu && (t = t.stateNode, (e & 335544128) === e && P1(l, t));
        break;
      case 3:
      case 4:
        var n = Qn;
        Qn = bf(t.stateNode.containerInfo), lu(
          t,
          e,
          l
        ), Qn = n;
        break;
      case 22:
        t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = eu, eu = 16777216, lu(
          t,
          e,
          l
        ), eu = n) : lu(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & eu) !== 0 && (n = t.memoizedProps.name, n != null && n !== "auto")) {
          var u = t.stateNode;
          u.paired = null, hn === null && (hn = /* @__PURE__ */ new Map()), hn.set(n, u);
        }
        lu(
          t,
          e,
          l
        );
        break;
      default:
        lu(
          t,
          e,
          l
        );
    }
  }
  function k_(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function df(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ll = n, J_(
            n,
            t
          );
        }
      k_(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        K_(t), t = t.sibling;
  }
  function K_(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        df(t), t.flags & 2048 && ui(9, t, t.return);
        break;
      case 3:
        df(t);
        break;
      case 12:
        df(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, us(t)) : df(t);
        break;
      default:
        df(t);
    }
  }
  function us(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ll = n, J_(
            n,
            t
          );
        }
      k_(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          ui(8, e, e.return), us(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, us(e));
          break;
        default:
          us(e);
      }
      t = t.sibling;
    }
  }
  function J_(t, e) {
    for (; ll !== null; ) {
      var l = ll;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          ui(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          Fr(l.memoizedState.cache);
      }
      if (n = l.child, n !== null) n.return = l, ll = n;
      else
        t: for (l = t; ll !== null; ) {
          n = ll;
          var u = n.sibling, c = n.return;
          if (Y_(n), n === l) {
            ll = null;
            break t;
          }
          if (u !== null) {
            u.return = c, ll = u;
            break t;
          }
          ll = c;
        }
    }
  }
  var k2 = {
    getCacheForType: function(t) {
      var e = fl(Ge), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return fl(Ge).controller.signal;
    }
  }, K2 = typeof WeakMap == "function" ? WeakMap : Map, Jt = 0, re = null, Lt = null, Gt = 0, te = 0, dn = null, fi = !1, $u = !1, Ih = !1, qa = 0, Ae = 0, ci = 0, nu = 0, rs = 0, mn = 0, Wu = 0, mf = null, Zl = null, td = !1, fs = 0, F_ = 0, cs = 1 / 0, ss = null, si = null, Ee = 0, Kn = null, au = null, sa = 0, ed = 0, ld = null, $_ = null, Pu = null, Iu = null, tr = null, gf = 0, os = null;
  function gn() {
    return (Jt & 2) !== 0 && Gt !== 0 ? Gt & -Gt : nt.T !== null ? hd() : xe();
  }
  function W_() {
    if (mn === 0)
      if ((Gt & 536870912) === 0 || wt) {
        var t = Dt;
        Dt <<= 1, (Dt & 3932160) === 0 && (Dt = 262144), mn = t;
      } else mn = 536870912;
    return t = cl.current, t !== null && (t.flags |= 32), mn;
  }
  function er(t, e) {
    if (e != null) {
      var l = t.stateNode, n = l.ref;
      n === null && (n = l.ref = D1(
        za(t.memoizedProps, l)
      )), Iu === null && (Iu = []), Iu.push(e.bind(null, n));
    }
  }
  function Ql(t, e, l) {
    (t === re && (te === 2 || te === 9) || t.cancelPendingCommit !== null) && (lr(t, 0), oi(
      t,
      Gt,
      mn,
      !1
    )), pl(t, l), ((Jt & 2) === 0 || t !== re) && (t === re && ((Jt & 2) === 0 && (nu |= l), Ae === 4 && oi(
      t,
      Gt,
      mn,
      !1
    )), oa(t));
  }
  function P_(t, e, l) {
    if ((Jt & 6) !== 0) throw Error(i(327));
    var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || $t(t, e), u = n ? $2(t, e) : ad(t, e, !0), c = n;
    do {
      if (u === 0) {
        $u && !n && oi(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, c && !J2(l)) {
          u = ad(t, e, !1), c = !1;
          continue;
        }
        if (u === 2) {
          if (c = e, t.errorRecoveryDisabledLanes & c)
            var m = 0;
          else
            m = t.pendingLanes & -536870913, m = m !== 0 ? m : m & 536870912 ? 536870912 : 0;
          if (m !== 0) {
            e = m;
            t: {
              var p = t;
              u = mf;
              var O = p.current.memoizedState.isDehydrated;
              if (O && (lr(p, m).flags |= 256), m = ad(
                p,
                m,
                !1
              ), m !== 2 && m !== 6) {
                if (Ih && !O) {
                  p.errorRecoveryDisabledLanes |= c, nu |= c, u = 4;
                  break t;
                }
                c = Zl, Zl = u, c !== null && (Zl === null ? Zl = c : Zl.push.apply(
                  Zl,
                  c
                ));
              }
              u = m;
            }
            if (c = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          lr(t, 0), oi(t, e, 0, !0);
          break;
        }
        t: {
          switch (n = t, c = u, c) {
            case 0:
            case 1:
              throw Error(i(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              oi(
                n,
                e,
                mn,
                !fi
              );
              break t;
            case 2:
              Zl = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(i(329));
          }
          if ((e & 62914560) === e && (u = fs + 300 - gt(), 10 < u)) {
            if (oi(
              n,
              e,
              mn,
              !fi
            ), ue(n, 0, !0) !== 0) break t;
            sa = e, n.timeoutHandle = Td(
              I_.bind(
                null,
                n,
                l,
                Zl,
                ss,
                td,
                e,
                mn,
                nu,
                Wu,
                fi,
                c,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break t;
          }
          I_(
            n,
            l,
            Zl,
            ss,
            td,
            e,
            mn,
            nu,
            Wu,
            fi,
            c,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    oa(t);
  }
  function I_(t, e, l, n, u, c, m, p, O, D, q, j, A, H) {
    t.timeoutHandle = -1;
    var et = e.subtreeFlags, rt = (c & 335544064) === c;
    if (j = null, (rt || et & 8192 || (et & 16785408) === 16785408) && (j = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: ea
    }, hn = null, Q_(
      e,
      c,
      j
    ), rt && (et = j, rt = t.containerInfo, rt = (rt.nodeType === 9 ? rt : rt.ownerDocument).__reactViewTransition, rt != null && (et.count++, et.waitingForViewTransition = !0, et = Tf.bind(et), rt.finished.then(et, et))), et = (c & 62914560) === c ? fs - gt() : (c & 4194048) === c ? F_ - gt() : 0, et = Pb(
      j,
      et
    ), et !== null)) {
      sa = c, t.cancelPendingCommit = et(
        r1.bind(
          null,
          t,
          e,
          c,
          l,
          n,
          u,
          m,
          p,
          O,
          D,
          q,
          j,
          null,
          A,
          H
        )
      ), oi(t, c, m, !D);
      return;
    }
    r1(
      t,
      e,
      c,
      l,
      n,
      u,
      m,
      p,
      O,
      D,
      q,
      j
    );
  }
  function J2(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var n = 0; n < l.length; n++) {
          var u = l[n], c = u.getSnapshot;
          u = u.value;
          try {
            if (!sn(c(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function oi(t, e, l, n) {
    e = Wt(t, e), e &= ~rs, e &= ~nu, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
    for (var u = e; 0 < u; ) {
      var c = 31 - P(u), m = 1 << c;
      n[c] = -1, u &= ~m;
    }
    l !== 0 && Ye(t, l, e);
  }
  function hs() {
    return (Jt & 6) === 0 ? (_f(0), !1) : !0;
  }
  function nd() {
    if (Lt !== null) {
      if (te === 0)
        var t = Lt.return;
      else
        t = Lt, Na = Qi = null, oh(t), Vu = null, Pr = 0, t = Lt;
      for (; t !== null; )
        S_(t.alternate, t), t = t.return;
      Lt = null;
    }
  }
  function lr(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, vb(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), sa = 0, nd(), re = t, Lt = l = Ca(t.current, null), Gt = e, te = 0, dn = null, fi = !1, $u = $t(t, e), Ih = !1, Wu = mn = rs = nu = ci = Ae = 0, Zl = mf = null, td = !1, qa = Wt(t, e), bc(), l;
  }
  function t1(t, e) {
    zt = null, nt.H = Qc, e === Gu || e === Dc ? (e = rg(), te = 3) : e === Po ? (e = rg(), te = 4) : te = e === zh ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, dn = e, Lt === null && (Ae = 1, kc(
      t,
      An(e, t.current)
    ));
  }
  function e1() {
    var t = cl.current;
    return t === null ? !0 : (Gt & 4194048) === Gt ? vl === null : (Gt & 62914560) === Gt || (Gt & 536870912) !== 0 ? t === vl : !1;
  }
  function l1() {
    var t = nt.H;
    return nt.H = Qc, t === null ? Qc : t;
  }
  function n1() {
    var t = nt.A;
    return nt.A = k2, t;
  }
  function ds() {
    Ae = 4, fi || (Gt & 4194048) !== Gt && cl.current !== null || ($u = !0), (ci & 134217727) === 0 && (nu & 134217727) === 0 || re === null || oi(
      re,
      Gt,
      mn,
      !1
    );
  }
  function ad(t, e, l) {
    var n = Jt;
    Jt |= 2;
    var u = l1(), c = n1();
    (re !== t || Gt !== e) && (ss = null, lr(t, e)), e = !1;
    var m = Ae;
    t: do
      try {
        if (te !== 0 && Lt !== null) {
          var p = Lt, O = dn;
          switch (te) {
            case 8:
              nd(), m = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              cl.current === null && (e = !0);
              var D = te;
              if (te = 0, dn = null, nr(t, p, O, D), l && $u) {
                m = 0;
                break t;
              }
              break;
            default:
              D = te, te = 0, dn = null, nr(t, p, O, D);
          }
        }
        F2(), m = Ae;
        break;
      } catch (q) {
        t1(t, q);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Na = Qi = null, Jt = n, nt.H = u, nt.A = c, Lt === null && (re = null, Gt = 0, bc()), m;
  }
  function F2() {
    for (; Lt !== null; ) a1(Lt);
  }
  function $2(t, e) {
    var l = Jt;
    Jt |= 2;
    var n = l1(), u = n1();
    re !== t || Gt !== e ? (ss = null, cs = gt() + 500, lr(t, e)) : $u = $t(
      t,
      e
    );
    t: do
      try {
        if (te !== 0 && Lt !== null) {
          e = Lt;
          var c = dn;
          e: switch (te) {
            case 1:
              te = 0, dn = null, nr(t, e, c, 1);
              break;
            case 2:
            case 9:
              if (ig(c)) {
                te = 0, dn = null, i1(e);
                break;
              }
              e = function() {
                te !== 2 && te !== 9 || re !== t || (te = 7), oa(t);
              }, c.then(e, e);
              break t;
            case 3:
              te = 7;
              break t;
            case 4:
              te = 5;
              break t;
            case 7:
              ig(c) ? (te = 0, dn = null, i1(e)) : (te = 0, dn = null, nr(t, e, c, 7));
              break;
            case 5:
              var m = null;
              switch (Lt.tag) {
                case 26:
                  m = Lt.memoizedState;
                case 5:
                case 27:
                  var p = Lt;
                  if (m ? $1(m) : p.stateNode.complete) {
                    te = 0, dn = null;
                    var O = p.sibling;
                    if (O !== null) Lt = O;
                    else {
                      var D = p.return;
                      D !== null ? (Lt = D, ms(D)) : Lt = null;
                    }
                    break e;
                  }
              }
              te = 0, dn = null, nr(t, e, c, 5);
              break;
            case 6:
              te = 0, dn = null, nr(t, e, c, 6);
              break;
            case 8:
              nd(), Ae = 6;
              break t;
            default:
              throw Error(i(462));
          }
        }
        W2();
        break;
      } catch (q) {
        t1(t, q);
      }
    while (!0);
    return Na = Qi = null, nt.H = n, nt.A = u, Jt = l, Lt !== null ? 0 : (re = null, Gt = 0, bc(), Ae);
  }
  function W2() {
    for (; Lt !== null && !Pn(); )
      a1(Lt);
  }
  function a1(t) {
    var e = b_(t.alternate, t, qa);
    t.memoizedProps = t.pendingProps, e === null ? ms(t) : Lt = e;
  }
  function i1(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = d_(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          Gt
        );
        break;
      case 11:
        e = d_(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Gt
        );
        break;
      case 5:
        oh(e);
        var n = e;
        n === tl && (wt ? (zc(n), n.tag === 5 && n.stateNode != null && (oe = n.stateNode)) : (zc(n), wt = !0));
      default:
        S_(l, e), e = Lt = Jm(e, qa), e = b_(l, e, qa);
    }
    t.memoizedProps = t.pendingProps, e === null ? ms(t) : Lt = e;
  }
  function nr(t, e, l, n) {
    Na = Qi = null, oh(e), Vu = null, Pr = 0;
    var u = e.return;
    try {
      if (B2(
        t,
        u,
        e,
        l,
        Gt
      )) {
        Ae = 1, kc(
          t,
          An(l, t.current)
        ), Lt = null;
        return;
      }
    } catch (c) {
      if (u !== null) throw Lt = u, c;
      Ae = 1, kc(
        t,
        An(l, t.current)
      ), Lt = null;
      return;
    }
    e.flags & 32768 ? (wt || n === 1 ? t = !0 : $u || (Gt & 536870912) !== 0 ? t = !1 : (fi = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = cl.current, n !== null && n.tag === 13 && (n.flags |= 16384))), u1(e, t)) : ms(e);
  }
  function ms(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        u1(
          e,
          fi
        );
        return;
      }
      t = e.return;
      var l = V2(
        e.alternate,
        e,
        qa
      );
      if (l !== null) {
        Lt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        Lt = e;
        return;
      }
      Lt = e = t;
    } while (e !== null);
    Ae === 0 && (Ae = 5);
  }
  function u1(t, e) {
    do {
      var l = j2(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, Lt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        Lt = t;
        return;
      }
      Lt = t = l;
    } while (t !== null);
    Ae = 6, Lt = null;
  }
  function r1(t, e, l, n, u, c, m, p, O, D, q, j) {
    t.cancelPendingCommit = null;
    do
      gs();
    while (Ee !== 0);
    if ((Jt & 6) !== 0) throw Error(i(327));
    if (e !== null) {
      if (e === t.current) throw Error(i(177));
      t === re && (Lt = re = null, Gt = 0), au = e, Kn = t, sa = l, ld = u, $_ = n, P2(
        t,
        e,
        l,
        m,
        p,
        O,
        j
      );
    }
  }
  function P2(t, e, l, n, u, c, m) {
    var p = e.lanes | e.childLanes;
    if (ed = p, p |= Lo, Je(
      t,
      l,
      p,
      n,
      u,
      c
    ), Iu = null, (l & 335544064) === l ? (tr = z2(t), n = 10262) : (tr = null, n = 10256), (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, ab(_l, function() {
      return fd(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), ts = !1, n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = nt.T, nt.T = null, u = ct.p, ct.p = 2, c = Jt, Jt |= 4;
      try {
        Z2(t, e, l);
      } finally {
        Jt = c, ct.p = u, nt.T = n;
      }
    }
    Ee = 1, ts ? Pu = Ob(
      m,
      t.containerInfo,
      tr,
      id,
      ud,
      tb,
      rd,
      fd,
      I2
    ) : (id(), ud(), rd());
  }
  function I2(t) {
    if (Ee !== 0) {
      var e = Kn.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function tb() {
    Ee === 3 && (Ee = 0, j_(au, Kn), Ee = 4);
  }
  function id() {
    if (Ee === 1) {
      Ee = 0;
      var t = Kn, e = au, l = sa, n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        n = nt.T, nt.T = null;
        var u = ct.p;
        ct.p = 2;
        var c = Jt;
        Jt |= 4;
        try {
          of = ns = !1, G_(e, t, l), l = bd;
          var m = Bm(t.containerInfo), p = l.focusedElem, O = l.selectionRange;
          if (m !== p && p && p.ownerDocument && Ym(
            p.ownerDocument.documentElement,
            p
          )) {
            if (O !== null && Uo(p)) {
              var D = O.start, q = O.end;
              if (q === void 0 && (q = D), "selectionStart" in p)
                p.selectionStart = D, p.selectionEnd = Math.min(
                  q,
                  p.value.length
                );
              else {
                var j = p.ownerDocument || document, A = j && j.defaultView || window;
                if (A.getSelection) {
                  var H = A.getSelection(), et = p.textContent.length, rt = Math.min(O.start, et), xt = O.end === void 0 ? rt : Math.min(O.end, et);
                  !H.extend && rt > xt && (m = xt, xt = rt, rt = m);
                  var N = qm(
                    p,
                    rt
                  ), z = qm(
                    p,
                    xt
                  );
                  if (N && z && (H.rangeCount !== 1 || H.anchorNode !== N.node || H.anchorOffset !== N.offset || H.focusNode !== z.node || H.focusOffset !== z.offset)) {
                    var w = j.createRange();
                    w.setStart(N.node, N.offset), H.removeAllRanges(), rt > xt ? (H.addRange(w), H.extend(z.node, z.offset)) : (w.setEnd(z.node, z.offset), H.addRange(w));
                  }
                }
              }
            }
            for (j = [], H = p; H = H.parentNode; )
              H.nodeType === 1 && j.push({
                element: H,
                left: H.scrollLeft,
                top: H.scrollTop
              });
            for (typeof p.focus == "function" && p.focus(), p = 0; p < j.length; p++) {
              var V = j[p];
              V.element.scrollLeft = V.left, V.element.scrollTop = V.top;
            }
          }
          or = !!yd, bd = yd = null;
        } finally {
          Jt = c, ct.p = u, nt.T = n;
        }
      }
      t.current = e, Ee = 2;
    }
  }
  function ud() {
    if (Ee === 2) {
      Ee = 0;
      var t = Kn, e = au, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = nt.T, nt.T = null;
        var n = ct.p;
        ct.p = 2;
        var u = Jt;
        Jt |= 4;
        try {
          H_(t, e.alternate, e);
        } finally {
          Jt = u, ct.p = n, nt.T = l;
        }
      }
      Ee = 3;
    }
  }
  function rd() {
    if (Ee === 4 || Ee === 3) {
      Ee = 0;
      var t = Pu;
      Pu = null, ba();
      var e = Kn, l = au, n = sa, u = $_, c = (n & 335544064) === n ? 10262 : 10256;
      if ((l.subtreeFlags & c) !== 0 || (l.flags & c) !== 0 ? Ee = 5 : (Ee = 0, au = Kn = null, f1(e, e.pendingLanes)), c = e.pendingLanes, c === 0 && (si = null), Be(n), l = l.stateNode, ft && typeof ft.onCommitFiberRoot == "function")
        try {
          ft.onCommitFiberRoot(
            bt,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        l = nt.T, c = ct.p, ct.p = 2, nt.T = null;
        try {
          for (var m = e.onRecoverableError, p = 0; p < u.length; p++) {
            var O = u[p];
            m(O.value, {
              componentStack: O.stack
            });
          }
        } finally {
          nt.T = l, ct.p = c;
        }
      }
      if (u = Iu, m = tr, tr = null, u !== null && (Iu = null, m === null && (m = []), t !== null))
        for (O = 0; O < u.length; O++)
          l = (0, u[O])(
            m
          ), l !== void 0 && t.finished.finally(l);
      (sa & 3) !== 0 && gs(), oa(e), c = e.pendingLanes, (n & 261930) !== 0 && (c & 42) !== 0 ? e === os ? gf++ : (gf = 0, os = e) : (gf = 0, os = null), _f(0);
    }
  }
  function f1(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Fr(e)));
  }
  function gs() {
    return Pu !== null && (Pu.skipTransition(), Pu = null), id(), ud(), rd(), fd();
  }
  function fd() {
    if (Ee !== 5) return !1;
    var t = Kn, e = ed;
    ed = 0;
    var l = Be(sa), n = nt.T, u = ct.p;
    try {
      ct.p = 32 > l ? 32 : l, nt.T = null, l = ld, ld = null;
      var c = Kn, m = sa;
      if (Ee = 0, au = Kn = null, sa = 0, (Jt & 6) !== 0) throw Error(i(331));
      var p = Jt;
      if (Jt |= 4, K_(c.current), Z_(
        c,
        c.current,
        m,
        l
      ), Jt = p, _f(0, !1), ft && typeof ft.onPostCommitFiberRoot == "function")
        try {
          ft.onPostCommitFiberRoot(bt, c);
        } catch {
        }
      return !0;
    } finally {
      ct.p = u, nt.T = n, f1(t, e);
    }
  }
  function c1(t, e, l) {
    e = An(l, e), e = Mh(t.stateNode, e, 2), t = li(t, e, 2), t !== null && (pl(t, 2), oa(t));
  }
  function ee(t, e, l) {
    if (t.tag === 3)
      c1(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          c1(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (si === null || !si.has(n))) {
            t = An(l, t), l = i_(2), n = li(e, l, 2), n !== null && (u_(
              l,
              n,
              e,
              t
            ), pl(n, 2), oa(n));
            break;
          }
        }
        e = e.return;
      }
  }
  function cd(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new K2();
      var u = /* @__PURE__ */ new Set();
      n.set(e, u);
    } else
      u = n.get(e), u === void 0 && (u = /* @__PURE__ */ new Set(), n.set(e, u));
    u.has(l) || (Ih = !0, u.add(l), t = eb.bind(null, t, e, l), e.then(t, t));
  }
  function eb(t, e, l) {
    var n = t.pingCache;
    n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, re === t && (Gt & l) === l && ((Ae === 4 || Ae === 3 && (Gt & 62914560) === Gt && 300 > gt() - fs) && (Jt & 2) === 0 ? lr(t, 0) : rs |= l, Wu === Gt && (Wu = 0)), oa(t);
  }
  function s1(t, e) {
    e === 0 && (e = se()), t = Vi(t, e), t !== null && (pl(t, e), oa(t));
  }
  function lb(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), s1(t, l);
  }
  function nb(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var n = t.stateNode, u = t.memoizedState;
        u !== null && (l = u.retryLane);
        break;
      case 19:
        n = t.stateNode;
        break;
      case 22:
        n = t.stateNode._retryCache;
        break;
      default:
        throw Error(i(314));
    }
    n !== null && n.delete(e), s1(t, l);
  }
  function ab(t, e) {
    return $n(t, e);
  }
  var ar = null, ir = null, sd = !1, _s = !1, od = !1, hi = 0;
  function oa(t) {
    t !== ir && t.next === null && (ir === null ? ar = ir = t : ir = ir.next = t), _s = !0, sd || (sd = !0, ub());
  }
  function _f(t, e) {
    if (!od && _s) {
      od = !0;
      do
        for (var l = !1, n = ar; n !== null; ) {
          if (t !== 0) {
            var u = n.pendingLanes;
            if (u === 0) var c = 0;
            else {
              var m = n.suspendedLanes, p = n.pingedLanes;
              c = (1 << 31 - P(42 | t) + 1) - 1, c &= u & ~(m & ~p), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (l = !0, m1(n, c));
          } else
            c = Gt, c = ue(
              n,
              n === re ? c : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (c & 3) === 0 || $t(n, c) || (l = !0, m1(n, c));
          n = n.next;
        }
      while (l);
      od = !1;
    }
  }
  function ib() {
    o1();
  }
  function o1() {
    _s = sd = !1;
    var t = 0;
    hi !== 0 && pb() && (t = hi);
    for (var e = gt(), l = null, n = ar; n !== null; ) {
      var u = n.next, c = h1(n, e);
      c === 0 ? (n.next = null, l === null ? ar = u : l.next = u, u === null && (ir = l)) : (l = n, (t !== 0 || (c & 3) !== 0) && (_s = !0)), n = u;
    }
    Ee !== 0 && Ee !== 5 || _f(t), hi !== 0 && (hi = 0);
  }
  function h1(t, e) {
    for (var l = t.suspendedLanes, n = t.pingedLanes, u = t.expirationTimes, c = t.pendingLanes & -62914561; 0 < c; ) {
      var m = 31 - P(c), p = 1 << m, O = u[m];
      O === -1 ? ((p & l) === 0 || (p & n) !== 0) && (u[m] = un(p, e)) : O <= e && (t.expiredLanes |= p), c &= ~p;
    }
    if (e = re, l = Gt, l = ue(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n = t.callbackNode, l === 0 || t === e && (te === 2 || te === 9) || t.cancelPendingCommit !== null)
      return n !== null && n !== null && Wn(n), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || $t(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (n !== null && Wn(n), Be(l)) {
        case 2:
        case 8:
          l = Xl;
          break;
        case 32:
          l = _l;
          break;
        case 268435456:
          l = Ta;
          break;
        default:
          l = _l;
      }
      return n = d1.bind(null, t), l = $n(l, n), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return n !== null && n !== null && Wn(n), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function d1(t, e) {
    if (Ee !== 0 && Ee !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (gs() && t.callbackNode !== l)
      return null;
    var n = Gt;
    return n = ue(
      t,
      t === re ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n === 0 ? null : (P_(t, n, e), h1(t, gt()), t.callbackNode != null && t.callbackNode === l ? d1.bind(null, t) : null);
  }
  function m1(t, e) {
    if (gs()) return null;
    P_(t, e, !0);
  }
  function ub() {
    yb(function() {
      (Jt & 6) !== 0 ? $n(
        Ll,
        ib
      ) : o1();
    });
  }
  function hd() {
    if (hi === 0) {
      var t = Ji;
      t === 0 && (t = be, be <<= 1, (be & 261888) === 0 && (be = 256)), hi = t;
    }
    return hi;
  }
  function g1(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : hc(t);
  }
  function rb(t, e, l, n, u) {
    if (e === "submit" && l && l.stateNode === u) {
      var c = g1(
        (u[Xe] || null).action
      ), m = n.submitter;
      m && (e = (e = m[Xe] || null) ? g1(e.formAction) : m.getAttribute("formAction"), e !== null && (c = e, m = null));
      var p = new _c(
        "action",
        "action",
        null,
        n,
        u
      );
      t.push({
        event: p,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (n.defaultPrevented) {
                if (hi !== 0) {
                  var O = new FormData(u, m);
                  bh(
                    l,
                    {
                      pending: !0,
                      data: O,
                      method: u.method,
                      action: c
                    },
                    null,
                    O
                  );
                }
              } else
                typeof c == "function" && (p.preventDefault(), O = new FormData(u, m), bh(
                  l,
                  {
                    pending: !0,
                    data: O,
                    method: u.method,
                    action: c
                  },
                  c,
                  O
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var dd = 0; dd < Bo.length; dd++) {
    var md = Bo[dd], fb = md.toLowerCase(), cb = md[0].toUpperCase() + md.slice(1);
    jn(
      fb,
      "on" + cb
    );
  }
  jn(Gm, "onAnimationEnd"), jn(Vm, "onAnimationIteration"), jn(jm, "onAnimationStart"), jn("dblclick", "onDoubleClick"), jn("focusin", "onFocus"), jn("focusout", "onBlur"), jn(v2, "onTransitionRun"), jn(y2, "onTransitionStart"), jn(b2, "onTransitionCancel"), jn(Zm, "onTransitionEnd"), xu("onMouseEnter", ["mouseout", "mouseover"]), xu("onMouseLeave", ["mouseout", "mouseover"]), xu("onPointerEnter", ["pointerout", "pointerover"]), xu("onPointerLeave", ["pointerout", "pointerover"]), Li(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Li(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Li("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Li(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Li(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Li(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var pf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), sb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(pf)
  );
  function _1(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var n = t[l], u = n.event;
      n = n.listeners;
      t: {
        var c = void 0;
        if (e)
          for (var m = n.length - 1; 0 <= m; m--) {
            var p = n[m], O = p.instance, D = p.currentTarget;
            if (p = p.listener, O !== c && u.isPropagationStopped())
              break t;
            c = p, u.currentTarget = D;
            try {
              c(u);
            } catch (q) {
              yc(q);
            }
            u.currentTarget = null, c = O;
          }
        else
          for (m = 0; m < n.length; m++) {
            if (p = n[m], O = p.instance, D = p.currentTarget, p = p.listener, O !== c && u.isPropagationStopped())
              break t;
            c = p, u.currentTarget = D;
            try {
              c(u);
            } catch (q) {
              yc(q);
            }
            u.currentTarget = null, c = O;
          }
      }
    }
  }
  function Xt(t, e) {
    var l = e[ka];
    l === void 0 && (l = e[ka] = /* @__PURE__ */ new Set());
    var n = t + "__bubble";
    l.has(n) || (p1(e, t, 2, !1), l.add(n));
  }
  function gd(t, e, l) {
    var n = 0;
    e && (n |= 4), p1(
      l,
      t,
      n,
      e
    );
  }
  var ps = "_reactListening" + Math.random().toString(36).slice(2);
  function _d(t) {
    if (!t[ps]) {
      t[ps] = !0, am.forEach(function(l) {
        l !== "selectionchange" && (sb.has(l) || gd(l, !1, t), gd(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[ps] || (e[ps] = !0, gd("selectionchange", !1, e));
    }
  }
  function p1(t, e, l, n) {
    switch (up(e)) {
      case 2:
        var u = lE;
        break;
      case 8:
        u = nE;
        break;
      default:
        u = qd;
    }
    l = u.bind(
      null,
      e,
      l,
      t
    ), u = void 0, !Oo || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (u = !0), n ? u !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: u
    }) : t.addEventListener(e, l, !0) : u !== void 0 ? t.addEventListener(e, l, {
      passive: u
    }) : t.addEventListener(e, l, !1);
  }
  function pd(t, e, l, n, u) {
    var c = n;
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
      t: for (; ; ) {
        if (n === null) return;
        var m = n.tag;
        if (m === 3 || m === 4) {
          var p = n.stateNode.containerInfo;
          if (p === u) break;
          if (m === 4)
            for (m = n.return; m !== null; ) {
              var O = m.tag;
              if ((O === 3 || O === 4) && m.stateNode.containerInfo === u)
                return;
              m = m.return;
            }
          for (; p !== null; ) {
            if (m = Bi(p), m === null) return;
            if (O = m.tag, O === 5 || O === 6 || O === 26 || O === 27) {
              n = c = m;
              continue t;
            }
            p = p.parentNode;
          }
        }
        n = n.return;
      }
    pm(function() {
      var D = c, q = So(l), j = [];
      t: {
        var A = Qm.get(t);
        if (A !== void 0) {
          var H = _c, et = t;
          switch (t) {
            case "keypress":
              if (mc(l) === 0) break t;
            case "keydown":
            case "keyup":
              H = Jy;
              break;
            case "focusin":
              et = "focus", H = Co;
              break;
            case "focusout":
              et = "blur", H = Co;
              break;
            case "beforeblur":
            case "afterblur":
              H = Co;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              H = bm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              H = qy;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              H = Iy;
              break;
            case Gm:
            case Vm:
            case jm:
              H = Ly;
              break;
            case Zm:
              H = e2;
              break;
            case "scroll":
            case "scrollend":
              H = Uy;
              break;
            case "wheel":
              H = n2;
              break;
            case "copy":
            case "cut":
            case "paste":
              H = Gy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              H = Sm;
              break;
            case "submit":
              H = Wy;
              break;
            case "toggle":
            case "beforetoggle":
              H = i2;
          }
          var rt = (e & 4) !== 0, xt = !rt && (t === "scroll" || t === "scrollend"), N = rt ? A !== null ? A + "Capture" : null : A;
          rt = [];
          for (var z = D, w; z !== null; ) {
            var V = z;
            if (w = V.stateNode, V = V.tag, V !== 5 && V !== 26 && V !== 27 || w === null || N === null || (V = Br(z, N), V != null && rt.push(
              vf(z, V, w)
            )), xt) break;
            z = z.return;
          }
          0 < rt.length && (A = new H(
            A,
            et,
            null,
            l,
            q
          ), j.push({ event: A, listeners: rt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (H = t === "mouseover" || t === "pointerover", A = t === "mouseout" || t === "pointerout", H && l !== Eo && (et = l.relatedTarget || l.fromElement) && (Bi(et) || et[rl]))
            break t;
          (A || H) && (et = q.window === q ? q : (H = q.ownerDocument) ? H.defaultView || H.parentWindow : window, A ? (H = l.relatedTarget || l.toElement, A = D, H = H ? Bi(H) : null, H !== null && (xt = s(H), rt = H.tag, H !== xt || rt !== 5 && rt !== 27 && rt !== 6) && (H = null)) : (A = null, H = D), A !== H && (rt = bm, V = "onMouseLeave", N = "onMouseEnter", z = "mouse", (t === "pointerout" || t === "pointerover") && (rt = Sm, V = "onPointerLeave", N = "onPointerEnter", z = "pointer"), xt = A == null ? et : Yr(A), w = H == null ? et : Yr(H), et = new rt(
            V,
            z + "leave",
            A,
            l,
            q
          ), et.target = xt, et.relatedTarget = w, V = null, Bi(q) === D && (rt = new rt(
            N,
            z + "enter",
            H,
            l,
            q
          ), rt.target = w, rt.relatedTarget = xt, V = rt), xt = V, rt = A && H ? W(
            A,
            H,
            ob
          ) : null, A !== null && v1(
            j,
            et,
            A,
            rt,
            !1
          ), H !== null && xt !== null && v1(
            j,
            xt,
            H,
            rt,
            !0
          )));
        }
        t: {
          if (A = D ? Yr(D) : window, H = A.nodeName && A.nodeName.toLowerCase(), H === "select" || H === "input" && A.type === "file")
            var it = Nm;
          else if (Cm(A))
            if (Dm)
              it = g2;
            else {
              it = d2;
              var Vt = h2;
            }
          else
            H = A.nodeName, !H || H.toLowerCase() !== "input" || A.type !== "checkbox" && A.type !== "radio" ? D && bo(D.elementType) && (it = Nm) : it = m2;
          if (it && (it = it(t, D))) {
            Am(
              j,
              it,
              l,
              q
            );
            break t;
          }
          Vt && Vt(t, A, D);
        }
        switch (Vt = D ? Yr(D) : window, t) {
          case "focusin":
            (Cm(Vt) || Vt.contentEditable === "true") && (wu = Vt, Ho = D, kr = null);
            break;
          case "focusout":
            kr = Ho = wu = null;
            break;
          case "mousedown":
            qo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            qo = !1, Lm(j, l, q);
            break;
          case "selectionchange":
            if (p2) break;
          case "keydown":
          case "keyup":
            Lm(j, l, q);
        }
        var st;
        if (No)
          t: {
            switch (t) {
              case "compositionstart":
                var pt = "onCompositionStart";
                break t;
              case "compositionend":
                pt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                pt = "onCompositionUpdate";
                break t;
            }
            pt = void 0;
          }
        else
          Ru ? zm(t, l) && (pt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (pt = "onCompositionStart");
        pt && (Tm && l.locale !== "ko" && (Ru || pt !== "onCompositionStart" ? pt === "onCompositionEnd" && Ru && (st = vm()) : (Ka = q, Mo = "value" in Ka ? Ka.value : Ka.textContent, Ru = !0)), Vt = vs(D, pt), 0 < Vt.length && (pt = new Em(
          pt,
          t,
          null,
          l,
          q
        ), j.push({ event: pt, listeners: Vt }), st ? pt.data = st : (st = xm(l), st !== null && (pt.data = st)))), (st = r2 ? f2(t, l) : c2(t, l)) && (pt = vs(D, "onBeforeInput"), 0 < pt.length && (Vt = new Em(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          q
        ), j.push({
          event: Vt,
          listeners: pt
        }), Vt.data = st)), rb(
          j,
          t,
          D,
          l,
          q
        );
      }
      _1(j, e);
    });
  }
  function vf(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function vs(t, e) {
    for (var l = e + "Capture", n = []; t !== null; ) {
      var u = t, c = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || c === null || (u = Br(t, l), u != null && n.unshift(
        vf(t, u, c)
      ), u = Br(t, e), u != null && n.push(
        vf(t, u, c)
      )), t.tag === 3) return n;
      t = t.return;
    }
    return [];
  }
  function ob(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function v1(t, e, l, n, u) {
    for (var c = e._reactName, m = []; l !== null && l !== n; ) {
      var p = l, O = p.alternate, D = p.stateNode;
      if (p = p.tag, O !== null && O === n) break;
      p !== 5 && p !== 26 && p !== 27 || D === null || (O = D, u ? (D = Br(l, c), D != null && m.unshift(
        vf(l, D, O)
      )) : u || (D = Br(l, c), D != null && m.push(
        vf(l, D, O)
      ))), l = l.return;
    }
    m.length !== 0 && t.push({ event: e, listeners: m });
  }
  var hb = /\r\n?/g, db = /\u0000|\uFFFD/g;
  function y1(t) {
    return (typeof t == "string" ? t : "" + t).replace(hb, `
`).replace(db, "");
  }
  function b1(t, e) {
    return e = y1(e), y1(t) === e;
  }
  function le(t, e, l, n, u, c) {
    switch (l) {
      case "children":
        if (typeof n == "string")
          e === "body" || e === "textarea" && n === "" || Au(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          e !== "body" && Au(t, "" + n);
        else return;
        break;
      case "className":
        oc(t, "class", n);
        break;
      case "tabIndex":
        oc(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        oc(t, l, n);
        break;
      case "style":
        gm(t, n, c);
        return;
      case "data":
        if (e !== "object") {
          oc(t, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = hc(n), t.setAttribute(l, n);
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof c == "function" && (l === "formAction" ? (e !== "input" && le(t, e, "name", u.name, u, null), le(
            t,
            e,
            "formEncType",
            u.formEncType,
            u,
            null
          ), le(
            t,
            e,
            "formMethod",
            u.formMethod,
            u,
            null
          ), le(
            t,
            e,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (le(t, e, "encType", u.encType, u, null), le(t, e, "method", u.method, u, null), le(t, e, "target", u.target, u, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = hc(n), t.setAttribute(l, n);
        break;
      case "onClick":
        n != null && (t.onclick = ea);
        return;
      case "onScroll":
        n != null && Xt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && Xt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(i(61));
          if (l = n.__html, l != null) {
            if (u.children != null) throw Error(i(60));
            c?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        t.muted = n && typeof n != "function" && typeof n != "symbol";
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
        if (n == null || typeof n == "function" || typeof n == "boolean" || typeof n == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = hc(n), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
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
        n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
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
        n && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        n === !0 ? t.setAttribute(l, "") : n !== !1 && n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null && typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n) ? t.removeAttribute(l) : t.setAttribute(l, n);
        break;
      case "popover":
        Xt("beforetoggle", t), Xt("toggle", t), sc(t, "popover", n);
        break;
      case "xlinkActuate":
        Oa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        Oa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        Oa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        Oa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        Oa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        Oa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        Oa(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        Oa(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        Oa(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          n
        );
        break;
      case "is":
        sc(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Ry.get(l) || l, sc(t, l, n);
        else return;
    }
    kt = !0;
  }
  function vd(t, e, l, n, u, c) {
    switch (l) {
      case "style":
        gm(t, n, c);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(i(61));
          if (l = n.__html, l != null) {
            if (u.children != null) throw Error(i(60));
            c?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof n == "string") Au(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          Au(t, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && Xt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && Xt("scrollend", t);
        return;
      case "onClick":
        n != null && (t.onclick = ea);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!im.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (u = l.endsWith("Capture"), c = l.slice(2, u ? l.length - 7 : void 0), e = t[Xe] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(c, e, u), typeof n == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(c, n, u);
              break t;
            }
            kt = !0, l in t ? t[l] = n : n === !0 ? t.setAttribute(l, "") : sc(t, l, n);
          }
        return;
    }
    kt = !0;
  }
  function hl(t, e, l) {
    switch (e) {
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
        Xt("error", t), Xt("load", t);
        var n = !1, u = !1, c;
        for (c in l)
          if (l.hasOwnProperty(c)) {
            var m = l[c];
            if (m != null)
              switch (c) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(i(137, e));
                default:
                  le(t, e, c, m, l, null);
              }
          }
        u && le(t, e, "srcSet", l.srcSet, l, null), n && le(t, e, "src", l.src, l, null);
        return;
      case "input":
        Xt("invalid", t);
        var p = c = m = u = null, O = null, D = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var q = l[n];
            if (q != null)
              switch (n) {
                case "name":
                  u = q;
                  break;
                case "type":
                  m = q;
                  break;
                case "checked":
                  O = q;
                  break;
                case "defaultChecked":
                  D = q;
                  break;
                case "value":
                  c = q;
                  break;
                case "defaultValue":
                  p = q;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (q != null)
                    throw Error(i(137, e));
                  break;
                default:
                  le(t, e, n, q, l, null);
              }
          }
        om(
          t,
          c,
          p,
          O,
          D,
          m,
          u,
          !1
        );
        return;
      case "select":
        Xt("invalid", t), n = m = c = null;
        for (u in l)
          if (l.hasOwnProperty(u) && (p = l[u], p != null))
            switch (u) {
              case "value":
                c = p;
                break;
              case "defaultValue":
                m = p;
                break;
              case "multiple":
                n = p;
              default:
                le(t, e, u, p, l, null);
            }
        e = c, l = m, t.multiple = !!n, e != null ? Cu(t, !!n, e, !1) : l != null && Cu(t, !!n, l, !0);
        return;
      case "textarea":
        Xt("invalid", t), c = u = n = null;
        for (m in l)
          if (l.hasOwnProperty(m) && (p = l[m], p != null))
            switch (m) {
              case "value":
                n = p;
                break;
              case "defaultValue":
                u = p;
                break;
              case "children":
                c = p;
                break;
              case "dangerouslySetInnerHTML":
                if (p != null) throw Error(i(91));
                break;
              default:
                le(t, e, m, p, l, null);
            }
        dm(t, n, u, c);
        return;
      case "option":
        for (O in l)
          l.hasOwnProperty(O) && (n = l[O], n != null) && (O === "selected" ? t.selected = n && typeof n != "function" && typeof n != "symbol" : le(t, e, O, n, l, null));
        return;
      case "dialog":
        Xt("beforetoggle", t), Xt("toggle", t), Xt("cancel", t), Xt("close", t);
        break;
      case "iframe":
      case "object":
        Xt("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < pf.length; n++)
          Xt(pf[n], t);
        break;
      case "image":
        Xt("error", t), Xt("load", t);
        break;
      case "details":
        Xt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Xt("error", t), Xt("load", t);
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
        for (D in l)
          if (l.hasOwnProperty(D) && (n = l[D], n != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(i(137, e));
              default:
                le(t, e, D, n, l, null);
            }
        return;
      default:
        if (bo(e)) {
          for (q in l)
            l.hasOwnProperty(q) && (n = l[q], n !== void 0 && vd(
              t,
              e,
              q,
              n,
              l,
              void 0
            ));
          return;
        }
    }
    for (p in l)
      l.hasOwnProperty(p) && (n = l[p], n != null && le(t, e, p, n, l, null));
  }
  var mb = {};
  function gb(t, e, l, n) {
    switch (e) {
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
        var u = null, c = null, m = null, p = null, O = null, D = null, q = null;
        for (H in l) {
          var j = l[H];
          if (l.hasOwnProperty(H) && j != null)
            switch (H) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                O = j;
              default:
                n.hasOwnProperty(H) || le(t, e, H, null, n, j);
            }
        }
        for (var A in n) {
          var H = n[A];
          if (j = l[A], n.hasOwnProperty(A) && (H != null || j != null))
            switch (A) {
              case "type":
                H !== j && (kt = !0), c = H;
                break;
              case "name":
                H !== j && (kt = !0), u = H;
                break;
              case "checked":
                H !== j && (kt = !0), D = H;
                break;
              case "defaultChecked":
                H !== j && (kt = !0), q = H;
                break;
              case "value":
                H !== j && (kt = !0), m = H;
                break;
              case "defaultValue":
                H !== j && (kt = !0), p = H;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (H != null)
                  throw Error(i(137, e));
                break;
              default:
                H !== j && le(
                  t,
                  e,
                  A,
                  H,
                  n,
                  j
                );
            }
        }
        vo(
          t,
          m,
          p,
          O,
          D,
          q,
          c,
          u
        );
        return;
      case "select":
        H = m = p = A = null;
        for (c in l)
          if (O = l[c], l.hasOwnProperty(c) && O != null)
            switch (c) {
              case "value":
                break;
              case "multiple":
                H = O;
              default:
                n.hasOwnProperty(c) || le(
                  t,
                  e,
                  c,
                  null,
                  n,
                  O
                );
            }
        for (u in n)
          if (c = n[u], O = l[u], n.hasOwnProperty(u) && (c != null || O != null))
            switch (u) {
              case "value":
                c !== O && (kt = !0), A = c;
                break;
              case "defaultValue":
                c !== O && (kt = !0), p = c;
                break;
              case "multiple":
                c !== O && (kt = !0), m = c;
              default:
                c !== O && le(
                  t,
                  e,
                  u,
                  c,
                  n,
                  O
                );
            }
        e = p, l = m, n = H, A != null ? Cu(t, !!l, A, !1) : !!n != !!l && (e != null ? Cu(t, !!l, e, !0) : Cu(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        H = A = null;
        for (p in l)
          if (u = l[p], l.hasOwnProperty(p) && u != null && !n.hasOwnProperty(p))
            switch (p) {
              case "value":
                break;
              case "children":
                break;
              default:
                le(t, e, p, null, n, u);
            }
        for (m in n)
          if (u = n[m], c = l[m], n.hasOwnProperty(m) && (u != null || c != null))
            switch (m) {
              case "value":
                u !== c && (kt = !0), A = u;
                break;
              case "defaultValue":
                u !== c && (kt = !0), H = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(i(91));
                break;
              default:
                u !== c && le(t, e, m, u, n, c);
            }
        hm(t, A, H);
        return;
      case "option":
        for (var et in l)
          A = l[et], l.hasOwnProperty(et) && A != null && !n.hasOwnProperty(et) && (et === "selected" ? t.selected = !1 : le(
            t,
            e,
            et,
            null,
            n,
            A
          ));
        for (O in n)
          A = n[O], H = l[O], n.hasOwnProperty(O) && A !== H && (A != null || H != null) && (O === "selected" ? (A !== H && (kt = !0), t.selected = A && typeof A != "function" && typeof A != "symbol") : le(
            t,
            e,
            O,
            A,
            n,
            H
          ));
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
        for (var rt in l)
          A = l[rt], l.hasOwnProperty(rt) && A != null && !n.hasOwnProperty(rt) && le(t, e, rt, null, n, A);
        for (D in n)
          if (A = n[D], H = l[D], n.hasOwnProperty(D) && A !== H && (A != null || H != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null)
                  throw Error(i(137, e));
                break;
              default:
                le(
                  t,
                  e,
                  D,
                  A,
                  n,
                  H
                );
            }
        return;
      default:
        if (bo(e)) {
          for (var xt in l)
            A = l[xt], l.hasOwnProperty(xt) && A !== void 0 && !n.hasOwnProperty(xt) && vd(
              t,
              e,
              xt,
              void 0,
              n,
              A
            );
          for (q in n)
            A = n[q], H = l[q], !n.hasOwnProperty(q) || A === H || A === void 0 && H === void 0 || vd(
              t,
              e,
              q,
              A,
              n,
              H
            );
          return;
        }
    }
    for (var N in l)
      A = l[N], l.hasOwnProperty(N) && A != null && !n.hasOwnProperty(N) && le(t, e, N, null, n, A);
    for (j in n)
      A = n[j], H = l[j], !n.hasOwnProperty(j) || A === H || A == null && H == null || le(t, e, j, A, n, H);
  }
  function E1(t) {
    switch (t) {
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
  function _b() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
        var u = l[n], c = u.transferSize, m = u.initiatorType, p = u.duration;
        if (c && p && E1(m)) {
          for (m = 0, p = u.responseEnd, n += 1; n < l.length; n++) {
            var O = l[n], D = O.startTime;
            if (D > p) break;
            var q = O.transferSize, j = O.initiatorType;
            q && E1(j) && (O = O.responseEnd, m += q * (O < p ? 1 : (p - D) / (O - D)));
          }
          if (--n, e += 8 * (c + m) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var yd = null, bd = null;
  function yf(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function S1(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function T1(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function O1(t, e, l, n) {
    return l = yf(
      l
    ).createElement(t), l[Le] = n, l[Xe] = e, hl(l, t, e), Ie(l), l;
  }
  function Ed(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Sd = null;
  function pb() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Sd ? !1 : (Sd = t, !0) : (Sd = null, !1);
  }
  var Td = typeof setTimeout == "function" ? setTimeout : void 0, vb = typeof clearTimeout == "function" ? clearTimeout : void 0, M1 = typeof Promise == "function" ? Promise : void 0, z1 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Td, yb = typeof queueMicrotask == "function" ? queueMicrotask : typeof M1 < "u" ? function(t) {
    return M1.resolve(null).then(t).catch(bb);
  } : Td;
  function bb(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function di(t) {
    return t === "head";
  }
  function x1(t, e) {
    var l = e, n = 0;
    do {
      var u = l.nextSibling;
      if (t.removeChild(l), u && u.nodeType === 8)
        if (l = u.data, l === "/$" || l === "/&") {
          if (n === 0) {
            t.removeChild(u), hr(e);
            return;
          }
          n--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          n++;
        else if (l === "html")
          Dd(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Dd(l);
          for (var c = l.firstChild; c; ) {
            var m = c.nextSibling, p = c.nodeName;
            c[qr] || p === "SCRIPT" || p === "STYLE" || p === "LINK" && c.rel.toLowerCase() === "stylesheet" || l.removeChild(c), c = m;
          }
        } else
          l === "body" && Dd(t.ownerDocument.body);
      l = u;
    } while (l);
    hr(e);
  }
  function C1(t, e) {
    var l = t;
    t = 0;
    do {
      var n = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), n && n.nodeType === 8)
        if (l = n.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = n;
    } while (l);
  }
  function A1(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var n = 1;
      else
        for (var u = n = 0; u < e.length; u++) {
          var c = e[u];
          0 < c.width && 0 < c.height && n++;
        }
      n === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function N1(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function Eb(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Od(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return Eb(e, l, t);
  }
  function Sb(t) {
    return t.documentElement.clientHeight;
  }
  function Tb(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Ob(t, e, l, n, u, c, m, p, O) {
    var D = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var q = D.startViewTransition({
        update: function() {
          var A = D.defaultView, H = A.navigation && A.navigation.transition, et = D.fonts.status;
          n();
          var rt = [];
          if (et === "loaded" && (Sb(D), D.fonts.status === "loading" && rt.push(D.fonts.ready)), et = rt.length, t !== null)
            for (var xt = t.suspenseyImages, N = 0, z = 0; z < xt.length; z++) {
              var w = xt[z];
              if (!w.complete) {
                var V = w.getBoundingClientRect();
                if (0 < V.bottom && 0 < V.right && V.top < A.innerHeight && V.left < A.innerWidth) {
                  if (N += W1(w), N > Es) {
                    rt.length = et;
                    break;
                  }
                  w = new Promise(
                    Tb.bind(w)
                  ), rt.push(w);
                }
              }
            }
          if (0 < rt.length)
            return A = Promise.race([
              Promise.all(rt),
              new Promise(function(it) {
                return setTimeout(it, 500);
              })
            ]).then(u, u), (H ? Promise.allSettled([H.finished, A]) : A).then(c, c);
          if (u(), H)
            return H.finished.then(
              c,
              c
            );
          c();
        },
        types: l
      });
      D.__reactViewTransition = q;
      var j = [];
      return q.ready.then(
        function() {
          for (var A = D.documentElement.getAnimations({
            subtree: !0
          }), H = 0; H < A.length; H++) {
            var et = A[H], rt = et.effect, xt = rt.pseudoElement;
            if (xt != null && xt.startsWith("::view-transition")) {
              j.push(et), et = rt.getKeyframes();
              for (var N = xt = void 0, z = !0, w = 0; w < et.length; w++) {
                var V = et[w], it = V.width;
                if (xt === void 0) xt = it;
                else if (xt !== it) {
                  z = !1;
                  break;
                }
                if (it = V.height, N === void 0) N = it;
                else if (N !== it) {
                  z = !1;
                  break;
                }
                delete V.width, delete V.height, V.transform === "none" && delete V.transform;
              }
              z && xt !== void 0 && N !== void 0 && (rt.setKeyframes(et), z = getComputedStyle(
                rt.target,
                rt.pseudoElement
              ), z.width !== xt || z.height !== N) && (z = et[0], z.width = xt, z.height = N, z = et[et.length - 1], z.width = xt, z.height = N, rt.setKeyframes(et));
            }
          }
          m();
        },
        function(A) {
          D.__reactViewTransition === q && (D.__reactViewTransition = null);
          try {
            typeof A == "object" && A !== null && A.name === "InvalidStateError" && (A.message === "View transition was skipped because document visibility state is hidden." || A.message === "Skipping view transition because document visibility state has become hidden." || A.message === "Skipping view transition because viewport size changed." || A.message === "Transition was aborted because of invalid state") && (A = null), A !== null && O(A);
          } finally {
            n(), u(), m();
          }
        }
      ), q.finished.finally(function() {
        for (var A = 0; A < j.length; A++)
          j[A].cancel();
        D.__reactViewTransition === q && (D.__reactViewTransition = null), p();
      }), q;
    } catch {
      return n(), u(), m(), null;
    }
  }
  function iu(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  iu.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : U({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, iu.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), n = [], u = 0; u < l.length; u++) {
      var c = l[u].effect;
      c !== null && c.target === t && c.pseudoElement === e && n.push(l[u]);
    }
    return n;
  }, iu.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function D1(t) {
    return {
      name: t,
      group: new iu("group", t),
      imagePair: new iu("image-pair", t),
      old: new iu("old", t),
      new: new iu("new", t)
    };
  }
  function _n(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  _n.prototype.addEventListener = function(t, e, l) {
    var n = null, u = null;
    if (!(l != null && typeof l != "boolean" && (n = l.signal || null, n !== null && n.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var c = this._eventListeners;
      if (w1(c, t, e, l) === -1) {
        var m = this, p = e;
        l != null && typeof l != "boolean" && l.once === !0 && (p = function(O) {
          m.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, O) : e.handleEvent(O);
        }), n !== null && (u = m.removeEventListener.bind(
          m,
          t,
          e,
          l
        ), n.addEventListener("abort", u, { once: !0 }), u = n.removeEventListener.bind(n, "abort", u)), n = ur(l), c.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: p,
          cleanup: u
        }), v(
          this._fragmentFiber.child,
          !1,
          Mb,
          t,
          p,
          n
        );
      }
      this._eventListeners = c;
    }
  };
  function Mb(t, e, l, n) {
    return R(t).addEventListener(
      e,
      l,
      n
    ), !1;
  }
  _n.prototype.removeEventListener = function(t, e, l) {
    var n = this._eventListeners;
    if (n !== null && (e = w1(
      n,
      t,
      e,
      l
    ), e !== -1)) {
      var u = n[e];
      l = u.attachedListener;
      var c = u.cleanup;
      u = ur(u.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        zb,
        t,
        l,
        u
      ), n.splice(e, 1), c !== null && c();
    }
  };
  function zb(t, e, l, n) {
    return R(t).removeEventListener(
      e,
      l,
      n
    ), !1;
  }
  function ur(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function R1(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function w1(t, e, l, n) {
    if (t.length === 0) return -1;
    n = R1(n);
    for (var u = 0; u < t.length; u++) {
      var c = t[u];
      if (c.type === e && c.listener === l && R1(c.optionsOrUseCapture) === n)
        return u;
    }
    return -1;
  }
  _n.prototype.dispatchEvent = function(t) {
    var e = E(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = R(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var n = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var u = 0; u < l.length; u++) {
          var c = l[u];
          n.addEventListener(
            c.type,
            c.attachedListener,
            ur(c.optionsOrUseCapture)
          );
        }
      if (e.appendChild(n), t = n.dispatchEvent(t), l)
        for (u = 0; u < l.length; u++)
          c = l[u], n.removeEventListener(
            c.type,
            c.attachedListener,
            ur(c.optionsOrUseCapture)
          );
      return e.removeChild(n), t;
    }
    return e.dispatchEvent(t);
  }, _n.prototype.focus = function(t) {
    v(
      this._fragmentFiber.child,
      !0,
      U1,
      t,
      void 0,
      void 0
    );
  };
  function U1(t, e) {
    return t.tag === 6 ? !1 : (t = R(t), Bb(t, e));
  }
  _n.prototype.focusLast = function(t) {
    var e = [];
    v(
      this._fragmentFiber.child,
      !0,
      Md,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !U1(e[l], t); l--) ;
  };
  function Md(t, e) {
    return e.push(t), !1;
  }
  _n.prototype.blur = function() {
    var t = E(
      this._fragmentFiber
    );
    t !== null && (t = R(t), t = yf(t).activeElement, t !== null && v(
      this._fragmentFiber.child,
      !1,
      xb,
      t,
      void 0,
      void 0
    ));
  };
  function xb(t, e) {
    return t.tag === 6 ? !1 : (t = R(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  _n.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), v(
      this._fragmentFiber.child,
      !1,
      Cb,
      t,
      void 0,
      void 0
    );
  };
  function Cb(t, e) {
    return t.tag === 6 || (t = R(t), e.observe(t)), !1;
  }
  _n.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), v(
        this._fragmentFiber.child,
        !1,
        Ab,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < Jn.length; l++) {
        var n = Jn[l];
        n.fragmentInstance === this && n.observer === t ? t.unobserve(n.instance) : Jn[e++] = n;
      }
      Jn.length = e;
    }
  };
  function Ab(t, e) {
    return t.tag === 6 || (t = R(t), e.unobserve(t)), !1;
  }
  var Jn = [], zd = !1;
  function Nb(t, e, l) {
    Jn.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), zd || (zd = !0, Lb(function() {
      zd = !1;
      var n = Jn;
      Jn = [];
      for (var u = 0; u < n.length; u++) {
        var c = n[u];
        c.observer.unobserve(c.instance);
      }
    }));
  }
  _n.prototype.getClientRects = function() {
    var t = [];
    return v(
      this._fragmentFiber.child,
      !1,
      Db,
      t,
      void 0,
      void 0
    ), t;
  };
  function Db(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = R(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  _n.prototype.getRootNode = function(t) {
    var e = E(
      this._fragmentFiber
    );
    return e === null ? this : R(e).getRootNode(t);
  }, _n.prototype.compareDocumentPosition = function(t) {
    var e = E(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    v(
      this._fragmentFiber.child,
      !1,
      Md,
      l,
      void 0,
      void 0
    );
    var n = R(e);
    if (l.length === 0) {
      if (l = n, S(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (l = e);
      }
      e = this._fragmentFiber;
      var u = n = l.compareDocumentPosition(t);
      return l === t ? u = Node.DOCUMENT_POSITION_CONTAINS : n & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = x(e)[1], l === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (t = R(l).compareDocumentPosition(
        t
      ), u = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = R(l[0]), u = R(l[l.length - 1]);
    var c = S(this._fragmentFiber) ? e.parentElement : n;
    if (c == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    n = c.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, c = c.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var m = e.compareDocumentPosition(t), p = u.compareDocumentPosition(t), O = m & Node.DOCUMENT_POSITION_CONTAINED_BY || p & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return p = n && c && m & Node.DOCUMENT_POSITION_FOLLOWING && p & Node.DOCUMENT_POSITION_PRECEDING, e = n && e === t || c && u === t || O || p ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && e === t || !c && u === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : m, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Rb(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Rb(t, e, l, n, u) {
    var c = Bi(u);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!c)
        t: {
          for (; c !== null; ) {
            if (c.tag === 7 && (c === e || c.alternate === e)) {
              l = !0;
              break t;
            }
            c = c.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (c === null)
        return c = u.ownerDocument, u === c || u === c.documentElement || u === c.body;
      t: {
        for (c = e, e = E(e); c !== null; ) {
          if (!(c.tag !== 5 && c.tag !== 3 && c.tag !== 27 || c !== e && c.alternate !== e)) {
            c = !0;
            break t;
          }
          c = c.return;
        }
        c = !1;
      }
      return c;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!c) && !(e = c === l) && (e = W(
      l,
      c,
      G
    ), e === null ? e = !1 : (v(
      e,
      !0,
      Z,
      c,
      l
    ), c = X, X = null, e = c !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!c) && !(e = c === n) && (e = W(
      n,
      c,
      G
    ), e === null ? e = !1 : (v(
      e,
      !0,
      B,
      c,
      n
    ), c = X, L = X = null, e = c !== null)), e) : !1;
  }
  function H1(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  _n.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(i(566));
    var e = [];
    v(
      this._fragmentFiber.child,
      !1,
      Md,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var n = x(
        this._fragmentFiber
      );
      if (n = l ? n[1] || n[0] || E(this._fragmentFiber) : n[0] || n[1], n === null) return;
      if (n.tag === 6) {
        t = R(n), H1(t, l);
        return;
      }
      if (n = R(n), n.nodeType !== 9) {
        if (n.nodeType === 11) {
          l = "host" in n ? n.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        n.scrollIntoView(t);
      }
    }
    for (n = l ? e.length - 1 : 0; n !== (l ? -1 : e.length); ) {
      var u = e[n];
      u.tag === 6 ? (u = R(u), H1(u, l)) : R(u).scrollIntoView(t), n += l ? -1 : 1;
    }
  };
  function wb(t, e) {
    return t = R(t), q1(t, e), !1;
  }
  function q1(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Y1(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var u = l[n];
        t.addEventListener(
          u.type,
          u.attachedListener,
          ur(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(c) {
      for (var m = 0, p = 0; p < Jn.length; p++) {
        var O = Jn[p];
        (O.fragmentInstance !== e || O.observer !== c || O.instance !== t) && (Jn[m++] = O);
      }
      Jn.length = m, c.observe(t);
    }), q1(t, e));
  }
  function Ub(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var u = l[n];
        t.removeEventListener(
          u.type,
          u.attachedListener,
          ur(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(c) {
      typeof c.rootMargin == "string" ? Nb(
        e,
        c,
        t
      ) : c.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function xd(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          xd(l), cc(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function Hb(t, e, l, n) {
    for (; t.nodeType === 1; ) {
      var u = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (n) {
        if (!t[qr])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (c = t.getAttribute("rel"), c === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (c !== u.rel || t.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || t.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (c = t.getAttribute("src"), (c !== (u.src == null ? null : u.src) || t.getAttribute("type") !== (u.type == null ? null : u.type) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && c && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var c = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && t.getAttribute("name") === c)
          return t;
      } else return t;
      if (t = Un(t.nextSibling), t === null) break;
    }
    return null;
  }
  function qb(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Un(t.nextSibling), t === null)) return null;
    return t;
  }
  function B1(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Un(t.nextSibling), t === null)) return null;
    return t;
  }
  function Cd(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Ad(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Yb(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var n = function() {
        e(), l.removeEventListener("DOMContentLoaded", n);
      };
      l.addEventListener("DOMContentLoaded", n), t._reactRetry = n;
    }
  }
  function Un(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Nd = null;
  function L1(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return Un(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function X1(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Bb(t, e) {
    function l() {
      n = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var n = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return n;
  }
  function Lb(t) {
    z1(function() {
      z1(function(e) {
        return t(e);
      });
    });
  }
  function G1(t, e, l) {
    switch (e = yf(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(i(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(i(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(i(454));
        return t;
      default:
        throw Error(i(451));
    }
  }
  function V1(t, e, l) {
    for (var n in l) {
      var u = l[n];
      l.hasOwnProperty(n) && u != null && le(t, e, n, null, mb, u);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === ea && (t.onclick = null), cc(t);
  }
  function Dd(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    cc(t);
  }
  var Hn = /* @__PURE__ */ new Map(), j1 = /* @__PURE__ */ new Set();
  function bf(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ya = ct.d;
  ct.d = {
    f: Xb,
    r: Gb,
    D: Vb,
    C: jb,
    L: Zb,
    m: Qb,
    X: Kb,
    S: kb,
    M: Jb
  };
  function Xb() {
    var t = Ya.f(), e = hs();
    return t || e;
  }
  function Gb(t) {
    var e = Mu(t);
    e !== null && e.tag === 5 && e.type === "form" ? Qg(e) : Ya.r(t);
  }
  var rr = typeof document > "u" ? null : document;
  function Z1(t, e, l) {
    var n = rr;
    if (n && typeof e == "string" && e) {
      var u = xn(e);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof l == "string" && (u += '[crossorigin="' + l + '"]'), j1.has(u) || (j1.add(u), t = { rel: t, crossOrigin: l, href: e }, n.querySelector(u) === null && (e = n.createElement("link"), hl(e, "link", t), Ie(e), n.head.appendChild(e)));
    }
  }
  function Vb(t) {
    Ya.D(t), Z1("dns-prefetch", t, null);
  }
  function jb(t, e) {
    Ya.C(t, e), Z1("preconnect", t, e);
  }
  function Zb(t, e, l) {
    Ya.L(t, e, l);
    var n = rr;
    if (n && t && e) {
      var u = 'link[rel="preload"][as="' + xn(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (u += '[imagesrcset="' + xn(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (u += '[imagesizes="' + xn(
        l.imageSizes
      ) + '"]')) : u += '[href="' + xn(t) + '"]';
      var c = u;
      switch (e) {
        case "style":
          c = fr(t);
          break;
        case "script":
          c = cr(t);
      }
      if (!(Hn.has(c) || (t = U(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Hn.set(c, t), n.querySelector(u) !== null || e === "style" && n.querySelector(Ef(c)) || e === "script" && n.querySelector(Sf(c))))) {
        var m = n.createElement("link");
        hl(m, "link", t), e === "style" && (m[fc] = !0, m.onload = m.onerror = function() {
          nm(m);
        }), Ie(m), n.head.appendChild(m);
      }
    }
  }
  function Qb(t, e) {
    Ya.m(t, e);
    var l = rr;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script", u = 'link[rel="modulepreload"][as="' + xn(n) + '"][href="' + xn(t) + '"]', c = u;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = cr(t);
      }
      if (!Hn.has(c) && (t = U({ rel: "modulepreload", href: t }, e), Hn.set(c, t), l.querySelector(u) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Sf(c)))
              return;
        }
        n = l.createElement("link"), hl(n, "link", t), Ie(n), l.head.appendChild(n);
      }
    }
  }
  function kb(t, e, l) {
    Ya.S(t, e, l);
    var n = rr;
    if (n && t) {
      var u = zu(n).hoistableStyles, c = fr(t);
      e = e || "default";
      var m = u.get(c);
      if (!m) {
        var p = { loading: 0, preload: null };
        if (m = n.querySelector(
          Ef(c)
        ))
          p.loading = 5;
        else {
          t = U(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Hn.get(c)) && Rd(t, l);
          var O = m = n.createElement("link");
          Ie(O), hl(O, "link", t), O._p = new Promise(function(D, q) {
            O.onload = D, O.onerror = q;
          }), O.addEventListener("load", function() {
            p.loading |= 1;
          }), O.addEventListener("error", function() {
            p.loading |= 2;
          }), p.loading |= 4, ys(m, e, n);
        }
        m = {
          type: "stylesheet",
          instance: m,
          count: 1,
          state: p
        }, u.set(c, m);
      }
    }
  }
  function Kb(t, e) {
    Ya.X(t, e);
    var l = rr;
    if (l && t) {
      var n = zu(l).hoistableScripts, u = cr(t), c = n.get(u);
      c || (c = l.querySelector(Sf(u)), c || (t = U({ src: t, async: !0 }, e), (e = Hn.get(u)) && wd(t, e), c = l.createElement("script"), Ie(c), hl(c, "link", t), l.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, n.set(u, c));
    }
  }
  function Jb(t, e) {
    Ya.M(t, e);
    var l = rr;
    if (l && t) {
      var n = zu(l).hoistableScripts, u = cr(t), c = n.get(u);
      c || (c = l.querySelector(Sf(u)), c || (t = U({ src: t, async: !0, type: "module" }, e), (e = Hn.get(u)) && wd(t, e), c = l.createElement("script"), Ie(c), hl(c, "link", t), l.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, n.set(u, c));
    }
  }
  function Q1(t, e, l, n) {
    var u = (u = Kt.current) ? bf(u) : null;
    if (!u) throw Error(i(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = fr(l.href), e = zu(
          u
        ).hoistableStyles, n = e.get(l), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = fr(l.href);
          var c = zu(
            u
          ).hoistableStyles, m = c.get(t);
          if (m || (u = u.ownerDocument || u, m = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, c.set(t, m), (c = u.querySelector(
            Ef(t)
          )) ? c._p || (m.instance = c, m.state.loading = 5) : (c = Hn.get(t), c || (c = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Hn.set(t, c)), Fb(
            u,
            t,
            c,
            m.state
          ))), e && n === null)
            throw Error(i(528, ""));
          return m;
        }
        if (e && n !== null)
          throw Error(i(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = cr(l), e = zu(
          u
        ).hoistableScripts, n = e.get(l), n || (n = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(i(444, t));
    }
  }
  function fr(t) {
    return 'href="' + xn(t) + '"';
  }
  function Ef(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function k1(t) {
    return U({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Fb(t, e, l, n) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[fc] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[fc] = !0, e.onload = e.onerror = nm.bind(null, e), hl(e, "link", l), Ie(e), t.head.appendChild(e);
    n.preload = e, e.addEventListener("load", function() {
      return n.loading |= 1;
    }), e.addEventListener("error", function() {
      return n.loading |= 2;
    });
  }
  function cr(t) {
    return '[src="' + xn(t) + '"]';
  }
  function Sf(t) {
    return "script[async]" + t;
  }
  function K1(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var n = t.querySelector(
            'style[data-href~="' + xn(l.href) + '"]'
          );
          if (n)
            return e.instance = n, Ie(n), n;
          var u = U({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return n = (t.ownerDocument || t).createElement(
            "style"
          ), Ie(n), hl(n, "style", u), ys(n, l.precedence, t), e.instance = n;
        case "stylesheet":
          u = fr(l.href);
          var c = t.querySelector(
            Ef(u)
          );
          if (c)
            return e.state.loading |= 4, e.instance = c, Ie(c), c;
          n = k1(l), (u = Hn.get(u)) && Rd(n, u), c = (t.ownerDocument || t).createElement("link"), Ie(c);
          var m = c;
          return m._p = new Promise(function(p, O) {
            m.onload = p, m.onerror = O;
          }), hl(c, "link", n), e.state.loading |= 4, ys(c, l.precedence, t), e.instance = c;
        case "script":
          return c = cr(l.src), (u = t.querySelector(
            Sf(c)
          )) ? (e.instance = u, Ie(u), u) : (n = l, (u = Hn.get(c)) && (n = U({}, l), wd(n, u)), t = t.ownerDocument || t, u = t.createElement("script"), Ie(u), hl(u, "link", n), t.head.appendChild(u), e.instance = u);
        case "void":
          return null;
        default:
          throw Error(i(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance, e.state.loading |= 4, ys(n, l.precedence, t));
    return e.instance;
  }
  function ys(t, e, l) {
    for (var n = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = n.length ? n[n.length - 1] : null, c = u, m = 0; m < n.length; m++) {
      var p = n[m];
      if (p.dataset.precedence === e) c = p;
      else if (c !== u) break;
    }
    c ? c.parentNode.insertBefore(t, c.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function Rd(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function wd(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var bs = null;
  function J1(t, e, l) {
    if (bs === null) {
      var n = /* @__PURE__ */ new Map(), u = bs = /* @__PURE__ */ new Map();
      u.set(l, n);
    } else
      u = bs, n = u.get(l), n || (n = /* @__PURE__ */ new Map(), u.set(l, n));
    if (n.has(t)) return n;
    for (n.set(t, null), l = l.getElementsByTagName(t), u = 0; u < l.length; u++) {
      var c = l[u];
      if (!(c[qr] || c[Le] || t === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var m = c.getAttribute(e) || "";
        m = t + m;
        var p = n.get(m);
        p ? p.push(c) : n.set(m, [c]);
      }
    }
    return n;
  }
  function Ud(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function $b(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function F1(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function $1(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function W1(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function P1(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += W1(e), t.suspenseyImages.push(e)), t = Ib.bind(t), e.decode().then(t, t));
  }
  function Wb(t, e, l, n) {
    if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var u = fr(n.href), c = e.querySelector(
          Ef(u)
        );
        if (c) {
          e = c._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Tf.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = c, Ie(c);
          return;
        }
        c = e.ownerDocument || e, n = k1(n), (u = Hn.get(u)) && Rd(n, u), c = c.createElement("link"), Ie(c);
        var m = c;
        m._p = new Promise(function(p, O) {
          m.onload = p, m.onerror = O;
        }), hl(c, "link", n), l.instance = c;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = Tf.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Es = 0;
  function Pb(t, e) {
    return t.stylesheets && t.count === 0 && Ts(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var n = setTimeout(function() {
        if (t.stylesheets && Ts(t, t.stylesheets), t.unsuspend) {
          var c = t.unsuspend;
          t.unsuspend = null, c();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Es === 0 && (Es = 62500 * _b());
      var u = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Ts(t, t.stylesheets), t.unsuspend)) {
            var c = t.unsuspend;
            t.unsuspend = null, c();
          }
        },
        (t.imgBytes > Es ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(n), clearTimeout(u);
      };
    } : null;
  }
  function I1(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Ts(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function Tf() {
    this.count--, I1(this);
  }
  function Ib() {
    this.imgCount--, I1(this);
  }
  var Ss = null;
  function Ts(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Ss = /* @__PURE__ */ new Map(), e.forEach(tE, t), Ss = null, Tf.call(t));
  }
  function tE(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Ss.get(t);
      if (l) var n = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Ss.set(t, l);
        for (var u = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), c = 0; c < u.length; c++) {
          var m = u[c];
          (m.nodeName === "LINK" || m.getAttribute("media") !== "not all") && (l.set(m.dataset.precedence, m), n = m);
        }
        n && l.set(null, n);
      }
      u = e.instance, m = u.getAttribute("data-precedence"), c = l.get(m) || n, c === n && l.set(null, u), l.set(m, u), this.count++, n = Tf.bind(this), u.addEventListener("load", n), u.addEventListener("error", n), c ? c.parentNode.insertBefore(u, c.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), e.state.loading |= 4;
    }
  }
  var sr = {
    $$typeof: mt,
    Provider: null,
    Consumer: null,
    _currentValue: Mt,
    _currentValue2: Mt,
    _threadCount: 0
  };
  function eE(t, e, l, n, u, c, m, p, O) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ul(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ul(0), this.hiddenUpdates = ul(null), this.identifierPrefix = n, this.onUncaughtError = u, this.onCaughtError = c, this.onRecoverableError = m, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = O, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function tp(t, e, l, n, u, c, m, p, O, D, q, j) {
    return t = new eE(
      t,
      e,
      l,
      m,
      O,
      D,
      q,
      j,
      p
    ), e = 1, c === !0 && (e |= 24), c = Gl(3, null, null, e), t.current = c, c.stateNode = t, e = Fo(), e.refCount++, t.pooledCache = e, e.refCount++, c.memoizedState = {
      element: n,
      isDehydrated: l,
      cache: e
    }, Io(c), t;
  }
  function ep(t) {
    return t ? (t = qu, t) : qu;
  }
  function lp(t, e, l, n, u, c) {
    u = ep(u), n.context === null ? n.context = u : n.pendingContext = u, n = ei(e), n.payload = { element: l }, c = c === void 0 ? null : c, c !== null && (n.callback = c), l = li(t, n, e), l !== null && (Ql(l, t, e), Ir(l, t, e));
  }
  function np(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Hd(t, e) {
    np(t, e), (t = t.alternate) && np(t, e);
  }
  function ap(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Vi(t, 67108864);
      e !== null && Ql(e, t, 67108864), Hd(t, 67108864);
    }
  }
  function ip(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = gn();
      e = Qa(e);
      var l = Vi(t, e);
      l !== null && Ql(l, t, e), Hd(t, e);
    }
  }
  var or = !0;
  function lE(t, e, l, n) {
    var u = nt.T;
    nt.T = null;
    var c = ct.p;
    try {
      ct.p = 2, qd(t, e, l, n);
    } finally {
      ct.p = c, nt.T = u;
    }
  }
  function nE(t, e, l, n) {
    var u = nt.T;
    nt.T = null;
    var c = ct.p;
    try {
      ct.p = 8, qd(t, e, l, n);
    } finally {
      ct.p = c, nt.T = u;
    }
  }
  function qd(t, e, l, n) {
    if (or) {
      var u = Yd(n);
      if (u === null)
        pd(
          t,
          e,
          n,
          Os,
          l
        ), rp(t, n);
      else if (iE(
        u,
        t,
        e,
        l,
        n
      ))
        n.stopPropagation();
      else if (rp(t, n), e & 4 && -1 < aE.indexOf(t)) {
        for (; u !== null; ) {
          var c = Mu(u);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                  var m = pe(c.pendingLanes);
                  if (m !== 0) {
                    var p = c;
                    for (p.pendingLanes |= 2, p.entangledLanes |= 2; m; ) {
                      var O = 1 << 31 - P(m);
                      p.entanglements[1] |= O, m &= ~O;
                    }
                    oa(c), (Jt & 6) === 0 && (cs = gt() + 500, _f(0));
                  }
                }
                break;
              case 31:
              case 13:
                p = Vi(c, 2), p !== null && Ql(p, c, 2), hs(), Hd(c, 2);
            }
          if (c = Yd(n), c === null && pd(
            t,
            e,
            n,
            Os,
            l
          ), c === u) break;
          u = c;
        }
        u !== null && n.stopPropagation();
      } else
        pd(
          t,
          e,
          n,
          null,
          l
        );
    }
  }
  function Yd(t) {
    return t = So(t), Bd(t);
  }
  var Os = null;
  function Bd(t) {
    if (Os = null, t = Bi(t), t !== null) {
      var e = s(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = o(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = d(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Os = t, null;
  }
  function up(t) {
    switch (t) {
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
      case "fullscreenerror":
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
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Ea()) {
          case Ll:
            return 2;
          case Xl:
            return 8;
          case _l:
          case Sa:
            return 32;
          case Ta:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ld = !1, mi = null, gi = null, _i = null, Of = /* @__PURE__ */ new Map(), Mf = /* @__PURE__ */ new Map(), pi = [], aE = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function rp(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        mi = null;
        break;
      case "dragenter":
      case "dragleave":
        gi = null;
        break;
      case "mouseover":
      case "mouseout":
        _i = null;
        break;
      case "pointerover":
      case "pointerout":
        Of.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Mf.delete(e.pointerId);
    }
  }
  function zf(t, e, l, n, u, c) {
    return t === null || t.nativeEvent !== c ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: n,
      nativeEvent: c,
      targetContainers: [u]
    }, e !== null && (e = Mu(e), e !== null && ap(e)), t) : (t.eventSystemFlags |= n, e = t.targetContainers, u !== null && e.indexOf(u) === -1 && e.push(u), t);
  }
  function iE(t, e, l, n, u) {
    switch (e) {
      case "focusin":
        return mi = zf(
          mi,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "dragenter":
        return gi = zf(
          gi,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "mouseover":
        return _i = zf(
          _i,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "pointerover":
        var c = u.pointerId;
        return Of.set(
          c,
          zf(
            Of.get(c) || null,
            t,
            e,
            l,
            n,
            u
          )
        ), !0;
      case "gotpointercapture":
        return c = u.pointerId, Mf.set(
          c,
          zf(
            Mf.get(c) || null,
            t,
            e,
            l,
            n,
            u
          )
        ), !0;
    }
    return !1;
  }
  function fp(t) {
    var e = Bi(t.target);
    if (e !== null) {
      var l = s(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = o(l), e !== null) {
            t.blockedOn = e, rn(t.priority, function() {
              ip(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = d(l), e !== null) {
            t.blockedOn = e, rn(t.priority, function() {
              ip(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Ms(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Yd(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(
          l.type,
          l
        );
        Eo = n, l.target.dispatchEvent(n), Eo = null;
      } else
        return e = Mu(l), e !== null && ap(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function cp(t, e, l) {
    Ms(t) && l.delete(e);
  }
  function uE() {
    Ld = !1, mi !== null && Ms(mi) && (mi = null), gi !== null && Ms(gi) && (gi = null), _i !== null && Ms(_i) && (_i = null), Of.forEach(cp), Mf.forEach(cp);
  }
  function zs(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Ld || (Ld = !0, h.unstable_scheduleCallback(
      h.unstable_NormalPriority,
      uE
    )));
  }
  var xs = null;
  function sp(t) {
    xs !== t && (xs = t, h.unstable_scheduleCallback(
      h.unstable_NormalPriority,
      function() {
        xs === t && (xs = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], n = t[e + 1], u = t[e + 2];
          if (typeof n != "function") {
            if (Bd(n || l) === null)
              continue;
            break;
          }
          var c = Mu(l);
          c !== null && (t.splice(e, 3), e -= 3, bh(
            c,
            {
              pending: !0,
              data: u,
              method: l.method,
              action: n
            },
            n,
            u
          ));
        }
      }
    ));
  }
  function hr(t) {
    function e(O) {
      return zs(O, t);
    }
    mi !== null && zs(mi, t), gi !== null && zs(gi, t), _i !== null && zs(_i, t), Of.forEach(e), Mf.forEach(e);
    for (var l = 0; l < pi.length; l++) {
      var n = pi[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < pi.length && (l = pi[0], l.blockedOn === null); )
      fp(l), l.blockedOn === null && pi.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var u = l[n], c = l[n + 1], m = u[Xe] || null;
        if (typeof c == "function")
          m || sp(l);
        else if (m) {
          var p = null;
          if (c && c.hasAttribute("formAction")) {
            if (u = c, m = c[Xe] || null)
              p = m.formAction;
            else if (Bd(u) !== null) continue;
          } else p = m.action;
          typeof p == "function" ? l[n + 1] = p : (l.splice(n, 3), n -= 3), sp(l);
        }
      }
  }
  function op() {
    function t(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
        handler: function() {
          return new Promise(function(m) {
            return u = m;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      u !== null && (u(), u = null), n || setTimeout(l, 20);
    }
    function l() {
      if (!n && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, {
          state: c.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var n = !1, u = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        n = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), u !== null && (u(), u = null);
      };
    }
  }
  function Xd(t) {
    this._internalRoot = t;
  }
  Cs.prototype.render = Xd.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(i(409));
    var l = e.current, n = gn();
    lp(l, n, t, e, null, null);
  }, Cs.prototype.unmount = Xd.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      lp(t.current, 2, null, t, null, null), hs(), e[rl] = null;
    }
  };
  function Cs(t) {
    this._internalRoot = t;
  }
  Cs.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = xe();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < pi.length && e !== 0 && e < pi[l].priority; l++) ;
      pi.splice(l, 0, t), l === 0 && fp(t);
    }
  };
  var hp = a.version;
  if (hp !== "19.3.1")
    throw Error(
      i(
        527,
        hp,
        "19.3.1"
      )
    );
  ct.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(i(188)) : (t = Object.keys(t).join(","), Error(i(268, t)));
    return t = y(e), t = t !== null ? _(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var rE = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: nt,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var As = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!As.isDisabled && As.supportsFiber)
      try {
        bt = As.inject(
          rE
        ), ft = As;
      } catch {
      }
  }
  return xf.createRoot = function(t, e) {
    if (!f(t)) throw Error(i(299));
    var l = !1, n = "", u = e_, c = l_, m = n_;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (u = e.onUncaughtError), e.onCaughtError !== void 0 && (c = e.onCaughtError), e.onRecoverableError !== void 0 && (m = e.onRecoverableError)), e = tp(
      t,
      1,
      !1,
      null,
      null,
      l,
      n,
      null,
      u,
      c,
      m,
      op
    ), t[rl] = e.current, _d(t), new Xd(e);
  }, xf.hydrateRoot = function(t, e, l) {
    if (!f(t)) throw Error(i(299));
    var n = !1, u = "", c = e_, m = l_, p = n_, O = null;
    return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (u = l.identifierPrefix), l.onUncaughtError !== void 0 && (c = l.onUncaughtError), l.onCaughtError !== void 0 && (m = l.onCaughtError), l.onRecoverableError !== void 0 && (p = l.onRecoverableError), l.formState !== void 0 && (O = l.formState)), e = tp(
      t,
      1,
      !0,
      e,
      l ?? null,
      n,
      u,
      O,
      c,
      m,
      p,
      op
    ), e.context = ep(null), l = e.current, n = gn(), n = Qa(n), u = ei(n), u.callback = null, li(l, u, n), l = n, e.current.lanes = l, pl(e, l), oa(e), t[rl] = e.current, _d(t), new Cs(e);
  }, xf.version = "19.3.1", xf;
}
var bp;
function _E() {
  if (bp) return Vd.exports;
  bp = 1;
  function h() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h);
      } catch (a) {
        console.error(a);
      }
  }
  return h(), Vd.exports = gE(), Vd.exports;
}
var pE = _E();
(() => {
  if (!window.fetch || !window.FormData || document.documentElement.dataset.cartLive === "ready") return;
  const h = document.documentElement.lang === "fa", a = new Intl.NumberFormat(h ? "fa-IR" : "en-US"), r = new Intl.NumberFormat(h ? "fa-IR" : "en-US", { style: "currency", currency: "USD" }), i = h ? {
    bag: "سبد خرید",
    items: "کالا",
    toman: "تومان",
    updated: "سبد خرید به‌روز شد",
    failed: "تأیید تغییر سبد ممکن نشد. پیش از تلاش دوباره، سبد خرید را بررسی کنید.",
    session: "نشست شما منقضی شده است. صفحه را تازه کنید و دوباره تلاش کنید."
  } : {
    bag: "Shopping bag",
    items: "items",
    toman: "toman",
    updated: "Cart updated",
    failed: "Could not confirm the update. Check your cart before trying again.",
    session: "Your session has expired. Refresh the page and try again."
  };
  class f extends Error {
  }
  function s(_) {
    if (!Array.isArray(_?.items)) return;
    const v = new Map(_.items.map((E) => [String(E.id), E]));
    if (document.querySelectorAll("[data-cart-item]").forEach((E) => {
      const S = v.get(E.dataset.cartItem);
      if (!S) {
        E.remove();
        return;
      }
      E.querySelector("[data-cart-item-quantity]").textContent = a.format(S.quantity), E.querySelector("[data-cart-unit-price]").textContent = r.format(Number(S.price)), E.querySelector("[data-cart-line-total]").textContent = r.format(Number(S.total));
      const x = E.getAttribute("aria-busy") === "true";
      E.querySelector('[data-cart-action="increase"] button').disabled = x || !S.available || S.quantity >= S.limit, E.querySelector('[data-cart-action="decrease"] button').disabled = x || S.quantity <= 1, E.querySelector('[data-cart-action="remove"] button').disabled = x;
    }), !_.items.length) {
      const E = document.querySelector("[data-cart-content]"), S = document.getElementById("cart-empty-template");
      if (E && S && !E.querySelector(".cart-empty")) {
        E.replaceChildren(S.content.cloneNode(!0));
        const x = E.querySelector("h2");
        x?.setAttribute("tabindex", "-1"), x?.focus({ preventScroll: !0 });
      }
    }
  }
  function o(_) {
    !_ || !Number.isInteger(_.quantity) || _.quantity < 0 || !Number.isFinite(Number(_.subtotal)) || (document.querySelectorAll("[data-cart-count]").forEach((v) => {
      v.textContent = a.format(_.quantity), v.hidden = _.quantity === 0;
    }), document.querySelectorAll("[data-cart-subtotal]").forEach((v) => {
      v.textContent = r.format(Number(_.subtotal)), v.dataset.amount = _.subtotal;
    }), document.querySelectorAll("[data-cart-summary]").forEach((v) => {
      v.dataset.quantity = String(_.quantity), v.setAttribute("aria-label", `${i.bag}: ${a.format(_.quantity)} ${i.items}, ${r.format(Number(_.subtotal))}`);
    }), document.querySelectorAll("[data-cart-page-count], [data-cart-page-quantity]").forEach((v) => {
      v.textContent = a.format(_.quantity), v.hidden = _.quantity === 0;
    }), document.querySelectorAll("[data-cart-page-subtotal]").forEach((v) => {
      v.textContent = r.format(Number(_.subtotal));
    }), _.total != null && document.querySelectorAll("[data-cart-grand-total]").forEach((v) => {
      v.textContent = r.format(Number(_.total));
    }), _.shipping_fee_toman != null && document.querySelectorAll("[data-cart-shipping]").forEach((v) => {
      v.textContent = `${a.format(_.shipping_fee_toman)} ${i.toman}`;
    }), s(_), document.dispatchEvent(new CustomEvent("cart:updated", { detail: _ })));
  }
  let d = Promise.resolve();
  document.addEventListener("submit", (_) => {
    const v = _.target;
    if (!(v instanceof HTMLFormElement)) return;
    const E = new URL(v.action, document.baseURI);
    if (E.origin !== window.location.origin) return;
    const S = /\/cart\/(add|increase|decrease|remove)\/[^/]+\/$/.exec(E.pathname);
    if (!v.matches("[data-cart-add]") && !S) return;
    const x = S?.[1] || "add";
    _.preventDefault(), x === "add" && v.setAttribute("data-cart-add", "");
    const T = v.closest("[data-cart-item]") || v;
    if (T.getAttribute("aria-busy") === "true") return;
    const R = new FormData(v), X = [...T.querySelectorAll('button[type="submit"], button:not([type]), input[type="submit"]')], L = X.map((Z) => Z.disabled);
    T.setAttribute("aria-busy", "true"), X.forEach((Z) => {
      Z.disabled = !0;
    }), d = d.then(async () => {
      let Z;
      try {
        const B = await fetch(v.action, {
          method: "POST",
          body: R,
          credentials: "same-origin",
          headers: { Accept: "application/json", "X-Requested-With": "XMLHttpRequest", "Accept-Language": document.documentElement.lang }
        });
        if (B.status === 403) throw new f(i.session);
        if (!(B.headers.get("Content-Type") || "").includes("application/json")) throw new f(i.failed);
        const G = await B.json();
        if (Z = G.cart, o(G.cart), !B.ok || !G.ok) throw new f(G.message || i.failed);
        document.dispatchEvent(new CustomEvent("site:notify", { detail: { level: "success", message: G.message, ...x === "add" ? {} : { title: i.updated } } }));
      } catch (B) {
        document.dispatchEvent(new CustomEvent("site:notify", { detail: { level: "error", message: B instanceof f ? B.message : i.failed } }));
      } finally {
        T.removeAttribute("aria-busy"), X.forEach((B, G) => {
          B.disabled = L[G];
        }), s(Z);
      }
    });
  }, !0), document.documentElement.dataset.cartLive = "ready";
  const g = document.querySelector("[data-cart-summary]"), y = document.querySelector("[data-cart-subtotal]");
  g && y && o({ quantity: Number(g.dataset.quantity), subtotal: y.dataset.amount });
})();
const Rt = JSON.parse(document.getElementById("landing-data").textContent), Kl = Rt.language === "fa" ? "fa" : "en", jt = {
  en: {
    journeyWatching: "Watch your shopping journey unfold",
    journeyInMotion: "FROM CART TO DOOR",
    journeyComplete: "Delivered. Enjoy your find!",
    stageComplete: "COMPLETED",
    skip: "Skip to content",
    home: "Home",
    shop: "Shop",
    categories: "Categories",
    contact: "Contact",
    login: "Sign in",
    signup: "Sign up",
    logout: "Sign out",
    bag: "Shopping bag",
    search: "Search products",
    language: "Switch to Persian",
    menu: "Open menu",
    close: "Close menu",
    rights: "All rights reserved.",
    eyebrow: "THE CHARSU SHOPPING JOURNEY",
    title: ["A little click.", "A big arrival."],
    intro: "Choose it. Pack it. Send it. Open it.",
    enter: "Enter the store",
    scrollJourney: "Scroll down to explore the journey",
    move: "Move your cursor across the scene",
    touch: "Drag to explore the journey",
    play: "Play journey",
    pause: "Pause journey",
    journey: "Shopping journey",
    step: "Step",
    steps: ["Pick your product", "Packed with care", "On its way", "At your door"],
    details: ["A new find goes into your bag.", "Your order becomes a parcel.", "The parcel travels to your address.", "The best part: opening the door."],
    simulation: "An illustrated shopping journey. Delivery options are shown at checkout.",
    scroll: "Explore the store",
    catalog: "SHOP / CATALOG",
    find: "Find your next",
    pick: "favorite.",
    searchHelp: "Search the store or browse a category.",
    all: "All categories",
    results: "products",
    recommendations: "Explore the collection",
    latest: "Latest additions",
    sort: "Sort by",
    newest: "Newest first",
    low: "Price: low to high",
    high: "Price: high to low",
    view: "View product",
    add: "Add to cart",
    empty: "No products found",
    reset: "Clear filters",
    emptyHelp: "Try a different search or category.",
    page: "Page",
    previous: "Previous",
    next: "Next",
    shortcuts: "Your account",
    browse: "Browse the store",
    bagCaption: "Your next find starts here.",
    bagLink: "Open your bag",
    featured: "In the spotlight",
    productDetails: "See the details",
    browseCategories: "Browse categories",
    back: "Back to the journey",
    categoryLabel: "Shop by category",
    top: "Back to top"
  },
  fa: {
    journeyWatching: "مسیر خریدت را تماشا کن",
    journeyInMotion: "از انتخاب تا دریافت",
    journeyComplete: "رسید به دستت؛ مبارکت باشه!",
    stageComplete: "انجام شد",
    skip: "رفتن به محتوای اصلی",
    home: "خانه",
    shop: "فروشگاه",
    categories: "دسته‌بندی‌ها",
    contact: "تماس با ما",
    login: "ورود",
    signup: "ثبت‌نام",
    logout: "خروج",
    bag: "سبد خرید",
    search: "جست‌وجوی محصول",
    language: "تغییر زبان به انگلیسی",
    menu: "باز کردن منو",
    close: "بستن منو",
    rights: "تمام حقوق محفوظ است.",
    eyebrow: "مسیر خرید در CHARSU",
    title: ["یک کلیک کوچک.", "یک رسیدنِ هیجان‌انگیز."],
    intro: "انتخاب، بسته‌بندی، ارسال و دریافت.",
    enter: "ورود به فروشگاه",
    scrollJourney: "برای دیدن مسیر به پایین اسکرول کنید",
    move: "موس را روی صحنه حرکت دهید",
    touch: "برای دیدن مسیر، نوار را جابه‌جا کنید",
    play: "پخش مسیر خرید",
    pause: "توقف نمایش",
    journey: "مسیر خرید",
    step: "مرحله",
    steps: ["انتخاب محصول", "آماده‌سازی بسته", "در مسیر خانه", "رسید به دستت"],
    details: ["یک انتخاب تازه به سبد اضافه می‌شود.", "سفارش به یک بسته تبدیل می‌شود.", "بسته به‌سمت نشانی شما حرکت می‌کند.", "لحظهٔ باز کردن در و دریافت بسته."],
    simulation: "نمایش تصویری مسیر خرید؛ روش‌های ارسال هنگام تسویه‌حساب مشخص می‌شوند.",
    scroll: "مشاهدهٔ فروشگاه",
    catalog: "فروشگاه / محصولات",
    find: "انتخاب بعدی‌ات",
    pick: "را پیدا کن.",
    searchHelp: "در محصولات جست‌وجو کنید یا یک دسته‌بندی را ببینید.",
    all: "همهٔ دسته‌ها",
    results: "محصول",
    recommendations: "محصولات فروشگاه",
    latest: "جدیدترین محصولات",
    sort: "مرتب‌سازی",
    newest: "جدیدترین",
    low: "قیمت: کم به زیاد",
    high: "قیمت: زیاد به کم",
    view: "مشاهدهٔ محصول",
    add: "افزودن به سبد",
    empty: "محصولی پیدا نشد",
    reset: "پاک کردن فیلترها",
    emptyHelp: "عبارت یا دسته‌بندی دیگری را امتحان کنید.",
    page: "صفحه",
    previous: "قبلی",
    next: "بعدی",
    shortcuts: "حساب شما",
    browse: "مشاهدهٔ فروشگاه",
    bagCaption: "انتخاب‌های شما اینجا جمع می‌شوند.",
    bagLink: "مشاهدهٔ سبد",
    featured: "زیر ذره‌بین",
    productDetails: "مشاهدهٔ جزئیات",
    browseCategories: "مرور دسته‌بندی‌ها",
    back: "بازگشت به مسیر خرید",
    categoryLabel: "خرید بر اساس دسته‌بندی",
    top: "بازگشت به بالا"
  }
}[Kl];
Kl === "en" ? jt.title = ["From your cart.", "To your door."] : jt.title = ["از سبد خرید.", "تا درِ خانه."];
const zi = new Intl.NumberFormat(Kl === "fa" ? "fa-IR" : "en-US"), iv = new Intl.NumberFormat(Kl === "fa" ? "fa-IR" : "en-US", { style: "currency", currency: "USD" });
function Ul({ kind: h = "arrow", size: a = 20 }) {
  const r = { check: "m5 12 4 4 10-10", arrow: "M5 12h14m-6-6 6 6-6 6", diagonal: "M6 18 18 6M6 6h12v12", bag: "M5 7h14l1 14H4L5 7Zm3 0V5a4 4 0 0 1 8 0v2", menu: "M4 8h16M4 16h16", close: "m6 6 12 12M6 18 18 6", search: "m16 16 5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0", chevron: "m7 10 5 5 5-5", user: "M20 21v-2a7 7 0 0 0-14 0v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0", globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18Z", shop: "M3 10h18M5 10v11h14V10M3 10l2-7h14l2 7M9 21v-7h6v7", grid: "M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z", spark: "m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z", contact: "M4 4h16v12H8l-4 4V4ZM8 8h8M8 12h5", box: "m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5M12 12v10M7 4l9 5", truck: "M2 5h12v12H2V5ZM14 9h4l4 4v4h-8M8 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z", home: "m3 10 9-8 9 8M5 9v13h14V9M9 22v-8h6v8", play: "m8 4 12 8-12 8V4Z", pause: "M8 4v16M16 4v16", back: "M19 12H5m6-6-6 6 6 6" };
  return /* @__PURE__ */ b.createElement("svg", { width: a, height: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ b.createElement("path", { d: r[h] || r.grid }));
}
function uv({ product: h, ...a }) {
  const [r, i] = Sr.useState(!1);
  return r || h.image === Rt.fallbackImage ? /* @__PURE__ */ b.createElement("div", { className: "image-placeholder", role: "img", "aria-label": h.name }, /* @__PURE__ */ b.createElement(Ul, { kind: "bag", size: 56 })) : /* @__PURE__ */ b.createElement("img", { ...a, src: h.image, alt: h.name, onError: () => i(!0) });
}
function Ps(h = {}) {
  const a = new URLSearchParams(), r = { q: Rt.query || "", ...Rt.filters || { category: Rt.selectedCategory || "" }, sort: Rt.sort || "latest", ...h };
  for (const [i, f] of Object.entries(r)) for (const s of Array.isArray(f) ? f : [f]) s !== "" && s != null && a.append(i, String(s));
  return `${Rt.shopUrl}?${a}`;
}
function vE({ product: h }) {
  return /* @__PURE__ */ b.createElement("article", { className: "catalog-card group" }, /* @__PURE__ */ b.createElement("a", { className: "product-media", href: h.url }, /* @__PURE__ */ b.createElement("span", null, h.category), /* @__PURE__ */ b.createElement(uv, { product: h, loading: "lazy" })), /* @__PURE__ */ b.createElement("div", { className: "product-card-copy" }, /* @__PURE__ */ b.createElement("a", { href: h.url }, /* @__PURE__ */ b.createElement("h3", null, h.name)), /* @__PURE__ */ b.createElement("small", null, h.category), /* @__PURE__ */ b.createElement("div", { className: "product-bottom" }, /* @__PURE__ */ b.createElement("strong", { dir: "ltr" }, iv.format(Number(h.price))), /* @__PURE__ */ b.createElement("form", { "data-cart-add": "", method: "post", action: h.addUrl }, /* @__PURE__ */ b.createElement("input", { type: "hidden", name: "csrfmiddlewaretoken", value: Rt.csrfToken }), /* @__PURE__ */ b.createElement("input", { type: "hidden", name: "quantity", value: "1" }), /* @__PURE__ */ b.createElement("button", { type: "submit", className: "add-button", "aria-label": `${jt.add}: ${h.name}`, title: jt.add }, /* @__PURE__ */ b.createElement(Ul, { kind: "bag", size: 17 }), /* @__PURE__ */ b.createElement("span", { className: "product-add-label" }, jt.add))))));
}
function Ba(h) {
  if (h === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return h;
}
function rv(h, a) {
  h.prototype = Object.create(a.prototype), h.prototype.constructor = h, h.__proto__ = a;
}
var On = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, $f = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, N0, gl, ye, Ln = 1e8, ie = 1 / Ln, r0 = Math.PI * 2, yE = r0 / 4, bE = 0, fv = Math.sqrt, EE = Math.cos, SE = Math.sin, il = function(a) {
  return typeof a == "string";
}, Ne = function(a) {
  return typeof a == "function";
}, ja = function(a) {
  return typeof a == "number";
}, D0 = function(a) {
  return typeof a > "u";
}, va = function(a) {
  return typeof a == "object";
}, $l = function(a) {
  return a !== !1;
}, R0 = function() {
  return typeof window < "u";
}, Ns = function(a) {
  return Ne(a) || il(a);
}, cv = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, Tl = Array.isArray, TE = /random\([^)]+\)/g, OE = /,\s*/g, Ep = /(?:-?\.?\d|\.)+/gi, sv = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, yr = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, kd = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, ov = /[+-]=-?[.\d]+/, ME = /[^,'"\[\]\s]+/gi, zE = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, Te, ha, f0, w0, Mn = {}, Is = {}, hv, dv = function(a) {
  return (Is = Nr(a, Mn)) && tn;
}, U0 = function(a, r) {
  return console.warn("Invalid property", a, "set to", r, "Missing plugin? gsap.registerPlugin()");
}, Wf = function(a, r) {
  return !r && console.warn(a);
}, mv = function(a, r) {
  return a && (Mn[a] = r) && Is && (Is[a] = r) || Mn;
}, Pf = function() {
  return 0;
}, xE = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, js = {
  suppressEvents: !0,
  kill: !1
}, CE = {
  suppressEvents: !0
}, H0 = {}, xi = [], c0 = {}, gv, yn = {}, Kd = {}, Sp = 30, Zs = [], q0 = "", Y0 = function(a) {
  var r = a[0], i, f;
  if (va(r) || Ne(r) || (a = [a]), !(i = (r._gsap || {}).harness)) {
    for (f = Zs.length; f-- && !Zs[f].targetTest(r); )
      ;
    i = Zs[f];
  }
  for (f = a.length; f--; )
    a[f] && (a[f]._gsap || (a[f]._gsap = new Yv(a[f], i))) || a.splice(f, 1);
  return a;
}, du = function(a) {
  return a._gsap || Y0(Xn(a))[0]._gsap;
}, _v = function(a, r, i) {
  return (i = a[r]) && Ne(i) ? a[r]() : D0(i) && a.getAttribute && a.getAttribute(r) || i;
}, Wl = function(a, r) {
  return (a = a.split(",")).forEach(r) || a;
}, Ue = function(a) {
  return Math.round(a * 1e5) / 1e5 || 0;
}, Se = function(a) {
  return Math.round(a * 1e7) / 1e7 || 0;
}, Tr = function(a, r) {
  var i = r.charAt(0), f = parseFloat(r.substr(2));
  return a = parseFloat(a), i === "+" ? a + f : i === "-" ? a - f : i === "*" ? a * f : a / f;
}, AE = function(a, r) {
  for (var i = r.length, f = 0; a.indexOf(r[f]) < 0 && ++f < i; )
    ;
  return f < i;
}, to = function() {
  var a = xi.length, r = xi.slice(0), i, f;
  for (c0 = {}, xi.length = 0, i = 0; i < a; i++)
    f = r[i], f && f._lazy && (f.render(f._lazy[0], f._lazy[1], !0)._lazy = 0);
}, B0 = function(a) {
  return !!(a._initted || a._startAt || a.add);
}, pv = function(a, r, i, f) {
  xi.length && !gl && to(), a.render(r, i, !!(gl && r < 0 && B0(a))), xi.length && !gl && to();
}, vv = function(a) {
  var r = parseFloat(a);
  return (r || r === 0) && (a + "").match(ME).length < 2 ? r : il(a) ? a.trim() : a;
}, yv = function(a) {
  return a;
}, zn = function(a, r) {
  for (var i in r)
    i in a || (a[i] = r[i]);
  return a;
}, NE = function(a) {
  return function(r, i) {
    for (var f in i)
      f in r || f === "duration" && a || f === "ease" || (r[f] = i[f]);
  };
}, Nr = function(a, r) {
  for (var i in r)
    a[i] = r[i];
  return a;
}, Tp = function h(a, r) {
  for (var i in r)
    i !== "__proto__" && i !== "constructor" && i !== "prototype" && (a[i] = va(r[i]) ? h(a[i] || (a[i] = {}), r[i]) : r[i]);
  return a;
}, eo = function(a, r) {
  var i = {}, f;
  for (f in a)
    f in r || (i[f] = a[f]);
  return i;
}, Lf = function(a) {
  var r = a.parent || Te, i = a.keyframes ? NE(Tl(a.keyframes)) : zn;
  if ($l(a.inherit))
    for (; r; )
      i(a, r.vars.defaults), r = r.parent || r._dp;
  return a;
}, DE = function(a, r) {
  for (var i = a.length, f = i === r.length; f && i-- && a[i] === r[i]; )
    ;
  return i < 0;
}, bv = function(a, r, i, f, s) {
  var o = a[f], d;
  if (s)
    for (d = r[s]; o && o[s] > d; )
      o = o._prev;
  return o ? (r._next = o._next, o._next = r) : (r._next = a[i], a[i] = r), r._next ? r._next._prev = r : a[f] = r, r._prev = o, r.parent = r._dp = a, r;
}, ho = function(a, r, i, f) {
  i === void 0 && (i = "_first"), f === void 0 && (f = "_last");
  var s = r._prev, o = r._next;
  s ? s._next = o : a[i] === r && (a[i] = o), o ? o._prev = s : a[f] === r && (a[f] = s), r._next = r._prev = r.parent = null;
}, Di = function(a, r) {
  a.parent && (!r || a.parent.autoRemoveChildren) && a.parent.remove && a.parent.remove(a), a._act = 0;
}, mu = function(a, r) {
  if (a && (!r || r._end > a._dur || r._start < 0))
    for (var i = a; i; )
      i._dirty = 1, i = i.parent;
  return a;
}, RE = function(a) {
  for (var r = a.parent; r && r.parent; )
    r._dirty = 1, r.totalDuration(), r = r.parent;
  return a;
}, s0 = function(a, r, i, f) {
  return a._startAt && (gl ? a._startAt.revert(js) : a.vars.immediateRender && !a.vars.autoRevert || a._startAt.render(r, !0, f));
}, wE = function h(a) {
  return !a || a._ts && h(a.parent);
}, Op = function(a) {
  return a._repeat ? Dr(a._tTime, a = a.duration() + a._rDelay) * a : 0;
}, Dr = function(a, r) {
  var i = Math.floor(a = Se(a / r));
  return a && i === a ? i - 1 : i;
}, lo = function(a, r) {
  return (a - r._start) * r._ts + (r._ts >= 0 ? 0 : r._dirty ? r.totalDuration() : r._tDur);
}, mo = function(a) {
  return a._end = Se(a._start + (a._tDur / Math.abs(a._ts || a._rts || ie) || 0));
}, go = function(a, r) {
  var i = a._dp;
  return i && i.smoothChildTiming && a._ts && (a._start = Se(i._time - (a._ts > 0 ? r / a._ts : ((a._dirty ? a.totalDuration() : a._tDur) - r) / -a._ts)), mo(a), i._dirty || mu(i, a)), a;
}, Ev = function(a, r) {
  var i;
  if ((r._time || !r._dur && r._initted || r._start < a._time && (r._dur || !r.add)) && (i = lo(a.rawTime(), r), (!r._dur || rc(0, r.totalDuration(), i) - r._tTime > ie) && r.render(i, !0)), mu(a, r)._dp && a._initted && a._time >= a._dur && a._ts) {
    if (a._dur < a.duration())
      for (i = a; i._dp; )
        i.rawTime() >= 0 && i.totalTime(i._tTime), i = i._dp;
    a._zTime = -ie;
  }
}, ma = function(a, r, i, f) {
  return r.parent && Di(r), r._start = Se((ja(i) ? i : !i && no(r) && (!a._last || a._last._start >= a._time) ? a._last ? a._last._start : a._time : i || a !== Te ? qn(a, i, r) : a._time) + r._delay), r._end = Se(r._start + (r.totalDuration() / Math.abs(r.timeScale()) || 0)), bv(a, r, "_first", "_last", a._sort ? "_start" : 0), no(r) || (a._recent = r), f || Ev(a, r), a._ts < 0 && go(a, a._tTime), a;
}, Sv = function(a, r) {
  return (Mn.ScrollTrigger || U0("scrollTrigger", r)) && Mn.ScrollTrigger.create(r, a);
}, Tv = function(a, r, i, f, s) {
  if (X0(a, r, s), !a._initted)
    return 1;
  if (!i && a._pt && !gl && (a._dur && a.vars.lazy !== !1 || !a._dur && a.vars.lazy) && gv !== En.frame)
    return xi.push(a), a._lazy = [s, f], 1;
}, UE = function h(a) {
  var r = a.parent;
  return r && r._ts && r._initted && !r._lock && (r.rawTime() < 0 || h(r));
}, no = function(a) {
  var r = a.data;
  return r === "isFromStart" || r === "isStart";
}, HE = function(a, r, i, f) {
  var s = a.ratio, o = r < 0 || !r && (!a._start && UE(a) && !(!a._initted && no(a)) || (a._ts < 0 || a._dp._ts < 0) && !no(a)) ? 0 : 1, d = a._rDelay, g = 0, y, _, v;
  if (d && a._repeat && (g = rc(0, a._tDur, r), _ = Dr(g, d), a._yoyo && _ & 1 && (o = 1 - o), _ !== Dr(a._tTime, d) && (s = 1 - o, a.vars.repeatRefresh && a._initted && a.invalidate())), o !== s || gl || f || a._zTime === ie || !r && a._zTime) {
    if (!a._initted && Tv(a, r, f, i, g))
      return;
    for (v = a._zTime, a._zTime = r || (i ? ie : 0), i || (i = r && !v), a.ratio = o, a._from && (o = 1 - o), a._time = 0, a._tTime = g, y = a._pt; y; )
      y.r(o, y.d), y = y._next;
    r < 0 && s0(a, r, i, !0), a._onUpdate && !i && Sn(a, "onUpdate"), g && a._repeat && !i && a.parent && Sn(a, "onRepeat"), (r >= a._tDur || r < 0) && a.ratio === o && (o && Di(a, 1), !i && !gl && (Sn(a, o ? "onComplete" : "onReverseComplete", !0), a._prom && a._prom()));
  } else a._zTime || (a._zTime = r);
}, qE = function(a, r, i) {
  var f;
  if (i > r)
    for (f = a._first; f && f._start <= i; ) {
      if (f.data === "isPause" && f._start > r)
        return f;
      f = f._next;
    }
  else
    for (f = a._last; f && f._start >= i; ) {
      if (f.data === "isPause" && f._start < r)
        return f;
      f = f._prev;
    }
}, Rr = function(a, r, i, f) {
  var s = a._repeat, o = Se(r) || 0, d = a._tTime / a._tDur;
  return d && !f && (a._time *= o / a._dur), a._dur = o, a._tDur = s ? s < 0 ? 1e10 : Se(o * (s + 1) + a._rDelay * s) : o, d > 0 && !f && go(a, a._tTime = a._tDur * d), a.parent && mo(a), i || mu(a.parent, a), a;
}, Mp = function(a) {
  return a instanceof Jl ? mu(a) : Rr(a, a._dur);
}, YE = {
  _start: 0,
  endTime: Pf,
  totalDuration: Pf
}, qn = function h(a, r, i) {
  var f = a.labels, s = a._recent || YE, o = a.duration() >= Ln ? s.endTime(!1) : a._dur, d, g, y;
  return il(r) && (isNaN(r) || r in f) ? (g = r.charAt(0), y = r.substr(-1) === "%", d = r.indexOf("="), g === "<" || g === ">" ? (d >= 0 && (r = r.replace(/=/, "")), (g === "<" ? s._start : s.endTime(s._repeat >= 0)) + (parseFloat(r.substr(1)) || 0) * (y ? (d < 0 ? s : i).totalDuration() / 100 : 1)) : d < 0 ? (r in f || (f[r] = o), f[r]) : (g = parseFloat(r.charAt(d - 1) + r.substr(d + 1)), y && i && (g = g / 100 * (Tl(i) ? i[0] : i).totalDuration()), d > 1 ? h(a, r.substr(0, d - 1), i) + g : o + g)) : r == null ? o : +r;
}, Xf = function(a, r, i) {
  var f = ja(r[1]), s = (f ? 2 : 1) + (a < 2 ? 0 : 1), o = r[s], d, g;
  if (f && (o.duration = r[1]), o.parent = i, a) {
    for (d = o, g = i; g && !("immediateRender" in d); )
      d = g.vars.defaults || {}, g = $l(g.vars.inherit) && g.parent;
    o.immediateRender = $l(d.immediateRender), a < 2 ? o.runBackwards = 1 : o.startAt = r[s - 1];
  }
  return new ke(r[0], o, r[s + 1]);
}, Hi = function(a, r) {
  return a || a === 0 ? r(a) : r;
}, rc = function(a, r, i) {
  return i < a ? a : i > r ? r : i;
}, El = function(a, r) {
  return !il(a) || !(r = zE.exec(a)) ? "" : r[1];
}, BE = function(a, r, i) {
  return Hi(i, function(f) {
    return rc(a, r, f);
  });
}, o0 = [].slice, Ov = function(a, r) {
  return a && va(a) && "length" in a && (!r && !a.length || a.length - 1 in a && va(a[0])) && !a.nodeType && a !== ha;
}, LE = function(a, r, i) {
  return i === void 0 && (i = []), a.forEach(function(f) {
    var s;
    return il(f) && !r || Ov(f, 1) ? (s = i).push.apply(s, Xn(f)) : i.push(f);
  }) || i;
}, Xn = function(a, r, i) {
  return ye && !r && ye.selector ? ye.selector(a) : il(a) && !i && (f0 || !wr()) ? o0.call((r || w0).querySelectorAll(a), 0) : Tl(a) ? LE(a, i) : Ov(a) ? o0.call(a, 0) : a ? [a] : [];
}, h0 = function(a) {
  return a = Xn(a)[0] || Wf("Invalid scope") || {}, function(r) {
    var i = a.current || a.nativeElement || a;
    return Xn(r, i.querySelectorAll ? i : i === a ? Wf("Invalid scope") || w0.createElement("div") : a);
  };
}, Mv = function(a) {
  return a.sort(function() {
    return 0.5 - Math.random();
  });
}, zv = function(a) {
  if (Ne(a))
    return a;
  var r = va(a) ? a : {
    each: a
  }, i = gu(r.ease), f = r.from || 0, s = parseFloat(r.base) || 0, o = {}, d = f > 0 && f < 1, g = isNaN(f) || d, y = r.axis, _ = f, v = f;
  return il(f) ? _ = v = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[f] || 0 : !d && g && (_ = f[0], v = f[1]), function(E, S, x) {
    var T = (x || r).length, R = o[T], X, L, Z, B, G, W, U, Q, F;
    if (!R) {
      if (F = r.grid === "auto" ? 0 : (r.grid || [1, Ln])[1], !F) {
        for (U = -Ln; U < (U = x[F++].getBoundingClientRect().left) && F < T; )
          ;
        F < T && F--;
      }
      for (R = o[T] = [], X = g ? Math.min(F, T) * _ - 0.5 : f % F, L = F === Ln ? 0 : g ? T * v / F - 0.5 : f / F | 0, U = 0, Q = Ln, W = 0; W < T; W++)
        Z = W % F - X, B = L - (W / F | 0), R[W] = G = y ? Math.abs(y === "y" ? B : Z) : fv(Z * Z + B * B), G > U && (U = G), G < Q && (Q = G);
      f === "random" && Mv(R), R.max = U - Q, R.min = Q, R.v = T = (parseFloat(r.amount) || parseFloat(r.each) * (F > T ? T - 1 : y ? y === "y" ? T / F : F : Math.max(F, T / F)) || 0) * (f === "edges" ? -1 : 1), R.b = T < 0 ? s - T : s, R.u = El(r.amount || r.each) || 0, i = i && T < 0 ? PE(i) : i;
    }
    return T = (R[E] - R.min) / R.max || 0, Se(R.b + (i ? i(T) : T) * R.v) + R.u;
  };
}, d0 = function(a) {
  var r = Math.pow(10, ((a + "").split(".")[1] || "").length);
  return function(i) {
    var f = Se(Math.round(parseFloat(i) / a) * a * r);
    return (f - f % 1) / r + (ja(i) ? 0 : El(i));
  };
}, xv = function(a, r) {
  var i = Tl(a), f, s;
  return !i && va(a) && (f = i = a.radius || Ln, a.values ? (a = Xn(a.values), (s = !ja(a[0])) && (f *= f)) : a = d0(a.increment)), Hi(r, i ? Ne(a) ? function(o) {
    return s = a(o), Math.abs(s - o) <= f ? s : o;
  } : function(o) {
    for (var d = parseFloat(s ? o.x : o), g = parseFloat(s ? o.y : 0), y = Ln, _ = 0, v = a.length, E, S; v--; )
      s ? (E = a[v].x - d, S = a[v].y - g, E = E * E + S * S) : E = Math.abs(a[v] - d), E < y && (y = E, _ = v);
    return _ = !f || y <= f ? a[_] : o, s || _ === o || ja(o) ? _ : _ + El(o);
  } : d0(a));
}, Cv = function(a, r, i, f) {
  return Hi(Tl(a) ? !r : i === !0 ? !!(i = 0) : !f, function() {
    return Tl(a) ? a[~~(Math.random() * a.length)] : (i = i || 1e-5) && (f = i < 1 ? Math.pow(10, (i + "").length - 2) : 1) && Math.floor(Math.round((a - i / 2 + Math.random() * (r - a + i * 0.99)) / i) * i * f) / f;
  });
}, XE = function() {
  for (var a = arguments.length, r = new Array(a), i = 0; i < a; i++)
    r[i] = arguments[i];
  return function(f) {
    return r.reduce(function(s, o) {
      return o(s);
    }, f);
  };
}, GE = function(a, r) {
  return function(i) {
    return a(parseFloat(i)) + (r || El(i));
  };
}, VE = function(a, r, i) {
  return Nv(a, r, 0, 1, i);
}, Av = function(a, r, i) {
  return Hi(i, function(f) {
    return a[~~r(f)];
  });
}, jE = function h(a, r, i) {
  var f = r - a;
  return Tl(a) ? Av(a, h(0, a.length), r) : Hi(i, function(s) {
    return (f + (s - a) % f) % f + a;
  });
}, ZE = function h(a, r, i) {
  var f = r - a, s = f * 2;
  return Tl(a) ? Av(a, h(0, a.length - 1), r) : Hi(i, function(o) {
    return o = (s + (o - a) % s) % s || 0, a + (o > f ? s - o : o);
  });
}, If = function(a) {
  return a.replace(TE, function(r) {
    var i = r.indexOf("[") + 1, f = r.substring(i || 7, i ? r.indexOf("]") : r.length - 1).split(OE);
    return Cv(i ? f : +f[0], i ? 0 : +f[1], +f[2] || 1e-5);
  });
}, Nv = function(a, r, i, f, s) {
  var o = r - a, d = f - i;
  return Hi(s, function(g) {
    return i + ((g - a) / o * d || 0);
  });
}, QE = function h(a, r, i, f) {
  var s = isNaN(a + r) ? 0 : function(S) {
    return (1 - S) * a + S * r;
  };
  if (!s) {
    var o = il(a), d = {}, g, y, _, v, E;
    if (i === !0 && (f = 1) && (i = null), o)
      a = {
        p: a
      }, r = {
        p: r
      };
    else if (Tl(a) && !Tl(r)) {
      for (_ = [], v = a.length, E = v - 2, y = 1; y < v; y++)
        _.push(h(a[y - 1], a[y]));
      v--, s = function(x) {
        x *= v;
        var T = Math.min(E, ~~x);
        return _[T](x - T);
      }, i = r;
    } else f || (a = Nr(Tl(a) ? [] : {}, a));
    if (!_) {
      for (g in r)
        L0.call(d, a, g, "get", r[g]);
      s = function(x) {
        return j0(x, d) || (o ? a.p : a);
      };
    }
  }
  return Hi(i, s);
}, zp = function(a, r, i) {
  var f = a.labels, s = Ln, o, d, g;
  for (o in f)
    d = f[o] - r, d < 0 == !!i && d && s > (d = Math.abs(d)) && (g = o, s = d);
  return g;
}, Sn = function(a, r, i) {
  var f = a.vars, s = f[r], o = ye, d = a._ctx, g, y, _;
  if (s)
    return g = f[r + "Params"], y = f.callbackScope || a, i && xi.length && to(), d && (ye = d), _ = g ? s.apply(y, g) : s.call(y), ye = o, _;
}, Rf = function(a) {
  return Di(a), a.scrollTrigger && a.scrollTrigger.kill(!!gl), a.progress() < 1 && Sn(a, "onInterrupt"), a;
}, br, Dv = [], Rv = function(a) {
  if (a)
    if (a = !a.name && a.default || a, R0() || a.headless) {
      var r = a.name, i = Ne(a), f = r && !i && a.init ? function() {
        this._props = [];
      } : a, s = {
        init: Pf,
        render: j0,
        add: L0,
        kill: fS,
        modifier: rS,
        rawVars: 0
      }, o = {
        targetTest: 0,
        get: 0,
        getSetter: V0,
        aliases: {},
        register: 0
      };
      if (wr(), a !== f) {
        if (yn[r])
          return;
        zn(f, zn(eo(a, s), o)), Nr(f.prototype, Nr(s, eo(a, o))), yn[f.prop = r] = f, a.targetTest && (Zs.push(f), H0[r] = 1), r = (r === "css" ? "CSS" : r.charAt(0).toUpperCase() + r.substr(1)) + "Plugin";
      }
      mv(r, f), a.register && a.register(tn, f, Pl);
    } else
      Dv.push(a);
}, fe = 255, wf = {
  aqua: [0, fe, fe],
  lime: [0, fe, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, fe],
  navy: [0, 0, 128],
  white: [fe, fe, fe],
  olive: [128, 128, 0],
  yellow: [fe, fe, 0],
  orange: [fe, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [fe, 0, 0],
  pink: [fe, 192, 203],
  cyan: [0, fe, fe],
  transparent: [fe, fe, fe, 0]
}, Jd = function(a, r, i) {
  return a += a < 0 ? 1 : a > 1 ? -1 : 0, (a * 6 < 1 ? r + (i - r) * a * 6 : a < 0.5 ? i : a * 3 < 2 ? r + (i - r) * (2 / 3 - a) * 6 : r) * fe + 0.5 | 0;
}, wv = function(a, r, i) {
  var f = a ? ja(a) ? [a >> 16, a >> 8 & fe, a & fe] : 0 : wf.black, s, o, d, g, y, _, v, E, S, x;
  if (!f) {
    if (a.substr(-1) === "," && (a = a.substr(0, a.length - 1)), wf[a])
      f = wf[a];
    else if (a.charAt(0) === "#") {
      if (a.length < 6 && (s = a.charAt(1), o = a.charAt(2), d = a.charAt(3), a = "#" + s + s + o + o + d + d + (a.length === 5 ? a.charAt(4) + a.charAt(4) : "")), a.length === 9)
        return f = parseInt(a.substr(1, 6), 16), [f >> 16, f >> 8 & fe, f & fe, parseInt(a.substr(7), 16) / 255];
      a = parseInt(a.substr(1), 16), f = [a >> 16, a >> 8 & fe, a & fe];
    } else if (a.substr(0, 3) === "hsl") {
      if (f = x = a.match(Ep), !r)
        g = +f[0] % 360 / 360, y = +f[1] / 100, _ = +f[2] / 100, o = _ <= 0.5 ? _ * (y + 1) : _ + y - _ * y, s = _ * 2 - o, f.length > 3 && (f[3] *= 1), f[0] = Jd(g + 1 / 3, s, o), f[1] = Jd(g, s, o), f[2] = Jd(g - 1 / 3, s, o);
      else if (~a.indexOf("="))
        return f = a.match(sv), i && f.length < 4 && (f[3] = 1), f;
    } else
      f = a.match(Ep) || wf.transparent;
    f = f.map(Number);
  }
  return r && !x && (s = f[0] / fe, o = f[1] / fe, d = f[2] / fe, v = Math.max(s, o, d), E = Math.min(s, o, d), _ = (v + E) / 2, v === E ? g = y = 0 : (S = v - E, y = _ > 0.5 ? S / (2 - v - E) : S / (v + E), g = v === s ? (o - d) / S + (o < d ? 6 : 0) : v === o ? (d - s) / S + 2 : (s - o) / S + 4, g *= 60), f[0] = ~~(g + 0.5), f[1] = ~~(y * 100 + 0.5), f[2] = ~~(_ * 100 + 0.5)), i && f.length < 4 && (f[3] = 1), f;
}, Uv = function(a) {
  var r = [], i = [], f = -1;
  return a.split(Ci).forEach(function(s) {
    var o = s.match(yr) || [];
    r.push.apply(r, o), i.push(f += o.length + 1);
  }), r.c = i, r;
}, xp = function(a, r, i) {
  var f = "", s = (a + f).match(Ci), o = r ? "hsla(" : "rgba(", d = 0, g, y, _, v;
  if (!s)
    return a;
  if (s = s.map(function(E) {
    return (E = wv(E, r, 1)) && o + (r ? E[0] + "," + E[1] + "%," + E[2] + "%," + E[3] : E.join(",")) + ")";
  }), i && (_ = Uv(a), g = i.c, g.join(f) !== _.c.join(f)))
    for (y = a.replace(Ci, "1").split(yr), v = y.length - 1; d < v; d++)
      f += y[d] + (~g.indexOf(d) ? s.shift() || o + "0,0,0,0)" : (_.length ? _ : s.length ? s : i).shift());
  if (!y)
    for (y = a.split(Ci), v = y.length - 1; d < v; d++)
      f += y[d] + s[d];
  return f + y[v];
}, Ci = (function() {
  var h = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", a;
  for (a in wf)
    h += "|" + a + "\\b";
  return new RegExp(h + ")", "gi");
})(), kE = /hsl[a]?\(/, Hv = function(a) {
  var r = a.join(" "), i;
  if (Ci.lastIndex = 0, Ci.test(r))
    return i = kE.test(r), a[1] = xp(a[1], i), a[0] = xp(a[0], i, Uv(a[1])), !0;
}, tc, En = (function() {
  var h = Date.now, a = 500, r = 33, i = h(), f = i, s = 1e3 / 240, o = s, d = [], g, y, _, v, E, S, x = function T(R) {
    var X = h() - f, L = R === !0, Z, B, G, W;
    if ((X > a || X < 0) && (i += X - r), f += X, G = f - i, Z = G - o, (Z > 0 || L) && (W = ++v.frame, E = G - v.time * 1e3, v.time = G = G / 1e3, o += Z + (Z >= s ? 0 : s - Z), B = 1), L || (g = y(T)), B)
      for (S = 0; S < d.length; S++)
        d[S](G, E, W, R);
  };
  return v = {
    time: 0,
    frame: 0,
    tick: function() {
      x(!0);
    },
    deltaRatio: function(R) {
      return E / (1e3 / (R || 60));
    },
    wake: function() {
      hv && (!f0 && R0() && (ha = f0 = window, w0 = ha.document || {}, Mn.gsap = tn, (ha.gsapVersions || (ha.gsapVersions = [])).push(tn.version), dv(Is || ha.GreenSockGlobals || !ha.gsap && ha || {}), Dv.forEach(Rv)), _ = typeof requestAnimationFrame < "u" && requestAnimationFrame, g && v.sleep(), y = _ || function(R) {
        return setTimeout(R, o - v.time * 1e3 + 1 | 0);
      }, tc = 1, x(2));
    },
    sleep: function() {
      (_ ? cancelAnimationFrame : clearTimeout)(g), tc = 0, y = Pf;
    },
    lagSmoothing: function(R, X) {
      a = R || 1 / 0, r = Math.min(X || 33, a);
    },
    fps: function(R) {
      s = 1e3 / (R || 240), o = v.time * 1e3 + s;
    },
    add: function(R, X, L) {
      var Z = X ? function(B, G, W, U) {
        R(B, G, W, U), v.remove(Z);
      } : R;
      return v.remove(R), d[L ? "unshift" : "push"](Z), wr(), Z;
    },
    remove: function(R, X) {
      ~(X = d.indexOf(R)) && d.splice(X, 1) && S >= X && S--;
    },
    _listeners: d
  }, v;
})(), wr = function() {
  return !tc && En.wake();
}, Zt = {}, KE = /^[\d.\-M][\d.\-,\s]/, JE = /["']/g, FE = function(a) {
  for (var r = {}, i = a.substr(1, a.length - 3).split(":"), f = i[0], s = 1, o = i.length, d, g, y; s < o; s++)
    g = i[s], d = s !== o - 1 ? g.lastIndexOf(",") : g.length, y = g.substr(0, d), r[f] = isNaN(y) ? y.replace(JE, "").trim() : +y, f = g.substr(d + 1).trim();
  return r;
}, $E = function(a) {
  var r = a.indexOf("(") + 1, i = a.indexOf(")"), f = a.indexOf("(", r);
  return a.substring(r, ~f && f < i ? a.indexOf(")", i + 1) : i);
}, WE = function(a) {
  var r = (a + "").split("("), i = Zt[r[0]];
  return i && r.length > 1 && i.config ? i.config.apply(null, ~a.indexOf("{") ? [FE(r[1])] : $E(a).split(",").map(vv)) : Zt._CE && KE.test(a) ? Zt._CE("", a) : i;
}, PE = function(a) {
  return function(r) {
    return 1 - a(1 - r);
  };
}, gu = function(a, r) {
  return a && (Ne(a) ? a : Zt[a] || WE(a)) || r;
}, Tu = function(a, r, i, f) {
  i === void 0 && (i = function(g) {
    return 1 - r(1 - g);
  }), f === void 0 && (f = function(g) {
    return g < 0.5 ? r(g * 2) / 2 : 1 - r((1 - g) * 2) / 2;
  });
  var s = {
    easeIn: r,
    easeOut: i,
    easeInOut: f
  }, o;
  return Wl(a, function(d) {
    Zt[d] = Mn[d] = s, Zt[o = d.toLowerCase()] = i;
    for (var g in s)
      Zt[o + (g === "easeIn" ? ".in" : g === "easeOut" ? ".out" : ".inOut")] = Zt[d + "." + g] = s[g];
  }), s;
}, qv = function(a) {
  return function(r) {
    return r < 0.5 ? (1 - a(1 - r * 2)) / 2 : 0.5 + a((r - 0.5) * 2) / 2;
  };
}, Fd = function h(a, r, i) {
  var f = r >= 1 ? r : 1, s = (i || (a ? 0.3 : 0.45)) / (r < 1 ? r : 1), o = s / r0 * (Math.asin(1 / f) || 0), d = function(_) {
    return _ === 1 ? 1 : f * Math.pow(2, -10 * _) * SE((_ - o) * s) + 1;
  }, g = a === "out" ? d : a === "in" ? function(y) {
    return 1 - d(1 - y);
  } : qv(d);
  return s = r0 / s, g.config = function(y, _) {
    return h(a, y, _);
  }, g;
}, $d = function h(a, r) {
  r === void 0 && (r = 1.70158);
  var i = function(o) {
    return o ? --o * o * ((r + 1) * o + r) + 1 : 0;
  }, f = a === "out" ? i : a === "in" ? function(s) {
    return 1 - i(1 - s);
  } : qv(i);
  return f.config = function(s) {
    return h(a, s);
  }, f;
};
Wl("Linear,Quad,Cubic,Quart,Quint,Strong", function(h, a) {
  var r = a < 5 ? a + 1 : a;
  Tu(h + ",Power" + (r - 1), a ? function(i) {
    return Math.pow(i, r);
  } : function(i) {
    return i;
  }, function(i) {
    return 1 - Math.pow(1 - i, r);
  }, function(i) {
    return i < 0.5 ? Math.pow(i * 2, r) / 2 : 1 - Math.pow((1 - i) * 2, r) / 2;
  });
});
Zt.Linear.easeNone = Zt.none = Zt.Linear.easeIn;
Tu("Elastic", Fd("in"), Fd("out"), Fd());
(function(h, a) {
  var r = 1 / a, i = 2 * r, f = 2.5 * r, s = function(d) {
    return d < r ? h * d * d : d < i ? h * Math.pow(d - 1.5 / a, 2) + 0.75 : d < f ? h * (d -= 2.25 / a) * d + 0.9375 : h * Math.pow(d - 2.625 / a, 2) + 0.984375;
  };
  Tu("Bounce", function(o) {
    return 1 - s(1 - o);
  }, s);
})(7.5625, 2.75);
Tu("Expo", function(h) {
  return Math.pow(2, 10 * (h - 1)) * h + h * h * h * h * h * h * (1 - h);
});
Tu("Circ", function(h) {
  return -(fv(1 - h * h) - 1);
});
Tu("Sine", function(h) {
  return h === 1 ? 1 : -EE(h * yE) + 1;
});
Tu("Back", $d("in"), $d("out"), $d());
Zt.SteppedEase = Zt.steps = Mn.SteppedEase = {
  config: function(a, r) {
    a === void 0 && (a = 1);
    var i = 1 / a, f = a + (r ? 0 : 1), s = r ? 1 : 0, o = 1 - ie;
    return function(d) {
      return ((f * rc(0, o, d) | 0) + s) * i;
    };
  }
};
$f.ease = Zt["quad.out"];
Wl("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(h) {
  return q0 += h + "," + h + "Params,";
});
var Yv = function(a, r) {
  this.id = bE++, a._gsap = this, this.target = a, this.harness = r, this.get = r ? r.get : _v, this.set = r ? r.getSetter : V0;
}, ec = /* @__PURE__ */ (function() {
  function h(r) {
    this.vars = r, this._delay = +r.delay || 0, (this._repeat = r.repeat === 1 / 0 ? -2 : r.repeat || 0) && (this._rDelay = r.repeatDelay || 0, this._yoyo = !!r.yoyo || !!r.yoyoEase), this._ts = 1, Rr(this, +r.duration, 1, 1), this.data = r.data, ye && (this._ctx = ye, ye.data.push(this)), tc || En.wake();
  }
  var a = h.prototype;
  return a.delay = function(i) {
    return i || i === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + i - this._delay), this._delay = i, this) : this._delay;
  }, a.duration = function(i) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? i + (i + this._rDelay) * this._repeat : i) : this.totalDuration() && this._dur;
  }, a.totalDuration = function(i) {
    return arguments.length ? (this._dirty = 0, Rr(this, this._repeat < 0 ? i : (i - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, a.totalTime = function(i, f) {
    if (wr(), !arguments.length)
      return this._tTime;
    var s = this._dp;
    if (s && s.smoothChildTiming && this._ts) {
      for (go(this, i), !s._dp || s.parent || Ev(s, this); s && s.parent; )
        s.parent._time !== s._start + (s._ts >= 0 ? s._tTime / s._ts : (s.totalDuration() - s._tTime) / -s._ts) && s.totalTime(s._tTime, !0), s = s.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && i < this._tDur || this._ts < 0 && i > 0 || !this._tDur && !i) && ma(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== i || !this._dur && !f || this._initted && Math.abs(this._zTime) === ie || !this._initted && this._dur && i || !i && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = i), pv(this, i, f)), this;
  }, a.time = function(i, f) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), i + Op(this)) % (this._dur + this._rDelay) || (i ? this._dur : 0), f) : this._time;
  }, a.totalProgress = function(i, f) {
    return arguments.length ? this.totalTime(this.totalDuration() * i, f) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, a.progress = function(i, f) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - i : i) + Op(this), f) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, a.iteration = function(i, f) {
    var s = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (i - 1) * s, f) : this._repeat ? Dr(this._tTime, s) + 1 : 1;
  }, a.timeScale = function(i, f) {
    if (!arguments.length)
      return this._rts === -ie ? 0 : this._rts;
    if (this._rts === i)
      return this;
    var s = this.parent && this._ts ? lo(this.parent._time, this) : this._tTime, o = this._rts < 0;
    this._rts = +i || 0, this._ts = this._ps || i === -ie ? 0 : this._rts;
    var d = this.totalDuration();
    return (o !== this._rts < 0 || s > 0 && s < d) && this.totalTime(rc(-Math.abs(this._delay), d, s), f !== !1), mo(this), RE(this);
  }, a.paused = function(i) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== i)
      if (this._ps = i, i)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        wr(), this._ts = this._rts;
        var f = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, s = this.progress() === 1 && Math.abs(this._zTime) !== ie, o;
        if (s)
          for (this._tTime -= ie, o = this._first; o; ) {
            if (!o._dur && o._zTime < 0 && o._ts && o._start <= f + ie) {
              s = !1;
              break;
            }
            o = o._next;
          }
        this.totalTime(f, s);
      }
    return this;
  }, a.startTime = function(i) {
    if (arguments.length) {
      this._start = Se(i);
      var f = this.parent || this._dp;
      return f && (f._sort || !this.parent) && ma(f, this, this._start - this._delay), this;
    }
    return this._start;
  }, a.endTime = function(i) {
    return this._start + ($l(i) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, a.rawTime = function(i) {
    var f = this.parent || this._dp;
    return f ? i && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? lo(f.rawTime(i), this) : this._tTime : this._tTime;
  }, a.revert = function(i) {
    i === void 0 && (i = CE);
    var f = gl;
    return gl = i, B0(this) && (this.timeline && this.timeline.revert(i), this.totalTime(-0.01, i.suppressEvents)), this.data !== "nested" && i.kill !== !1 && this.kill(), gl = f, this;
  }, a.globalTime = function(i) {
    for (var f = this, s = arguments.length ? i : f.rawTime(); f; )
      s = f._start + s / (Math.abs(f._ts) || 1), f = f._dp;
    return !this.parent && this._sat ? this._sat.globalTime(i) : s;
  }, a.repeat = function(i) {
    return arguments.length ? (this._repeat = i === 1 / 0 ? -2 : i, Mp(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, a.repeatDelay = function(i) {
    if (arguments.length) {
      var f = this._time;
      return this._rDelay = i, Mp(this), f ? this.time(f) : this;
    }
    return this._rDelay;
  }, a.yoyo = function(i) {
    return arguments.length ? (this._yoyo = i, this) : this._yoyo;
  }, a.seek = function(i, f) {
    return this.totalTime(qn(this, i), $l(f));
  }, a.restart = function(i, f) {
    return this.play().totalTime(i ? -this._delay : 0, $l(f)), this._dur || (this._zTime = -ie), this;
  }, a.play = function(i, f) {
    return i != null && this.seek(i, f), this.reversed(!1).paused(!1);
  }, a.reverse = function(i, f) {
    return i != null && this.seek(i || this.totalDuration(), f), this.reversed(!0).paused(!1);
  }, a.pause = function(i, f) {
    return i != null && this.seek(i, f), this.paused(!0);
  }, a.resume = function() {
    return this.paused(!1);
  }, a.reversed = function(i) {
    return arguments.length ? (!!i !== this.reversed() && this.timeScale(-this._rts || (i ? -ie : 0)), this) : this._rts < 0;
  }, a.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -ie, this;
  }, a.isActive = function() {
    var i = this.parent || this._dp, f = this._start, s;
    return !!(!i || this._ts && this._initted && i.isActive() && (s = i.rawTime(!0)) >= f && s < this.endTime(!0) - ie);
  }, a.eventCallback = function(i, f, s) {
    var o = this.vars;
    return arguments.length > 1 ? (f ? (o[i] = f, s && (o[i + "Params"] = s), i === "onUpdate" && (this._onUpdate = f)) : delete o[i], this) : o[i];
  }, a.then = function(i) {
    var f = this, s = f._prom;
    return new Promise(function(o) {
      var d = Ne(i) ? i : yv, g = function() {
        var _ = f.then;
        f.then = null, s && s(), Ne(d) && (d = d(f)) && (d.then || d === f) && (f.then = _), o(d), f.then = _;
      };
      f._initted && f.totalProgress() === 1 && f._ts >= 0 || !f._tTime && f._ts < 0 ? g() : f._prom = g;
    });
  }, a.kill = function() {
    Rf(this);
  }, h;
})();
zn(ec.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -ie,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var Jl = /* @__PURE__ */ (function(h) {
  rv(a, h);
  function a(i, f) {
    var s;
    return i === void 0 && (i = {}), s = h.call(this, i) || this, s.labels = {}, s.smoothChildTiming = !!i.smoothChildTiming, s.autoRemoveChildren = !!i.autoRemoveChildren, s._sort = $l(i.sortChildren), Te && ma(i.parent || Te, Ba(s), f), i.reversed && s.reverse(), i.paused && s.paused(!0), i.scrollTrigger && Sv(Ba(s), i.scrollTrigger), s;
  }
  var r = a.prototype;
  return r.to = function(f, s, o) {
    return Xf(0, arguments, this), this;
  }, r.from = function(f, s, o) {
    return Xf(1, arguments, this), this;
  }, r.fromTo = function(f, s, o, d) {
    return Xf(2, arguments, this), this;
  }, r.set = function(f, s, o) {
    return s.duration = 0, s.parent = this, Lf(s).repeatDelay || (s.repeat = 0), s.immediateRender = !!s.immediateRender, new ke(f, s, qn(this, o), 1), this;
  }, r.call = function(f, s, o) {
    return ma(this, ke.delayedCall(0, f, s), o);
  }, r.staggerTo = function(f, s, o, d, g, y, _) {
    return o.duration = s, o.stagger = o.stagger || d, o.onComplete = y, o.onCompleteParams = _, o.parent = this, new ke(f, o, qn(this, g)), this;
  }, r.staggerFrom = function(f, s, o, d, g, y, _) {
    return o.runBackwards = 1, Lf(o).immediateRender = $l(o.immediateRender), this.staggerTo(f, s, o, d, g, y, _);
  }, r.staggerFromTo = function(f, s, o, d, g, y, _, v) {
    return d.startAt = o, Lf(d).immediateRender = $l(d.immediateRender), this.staggerTo(f, s, d, g, y, _, v);
  }, r.render = function(f, s, o) {
    var d = this._time, g = this._dirty ? this.totalDuration() : this._tDur, y = this._dur, _ = f <= 0 ? 0 : Se(f), v = this._zTime < 0 != f < 0 && (this._initted || !y), E, S, x, T, R, X, L, Z, B, G, W, U;
    if (this !== Te && _ > g && f >= 0 && (_ = g), _ !== this._tTime || o || v) {
      if (d !== this._time && y && (_ += this._time - d, f += this._time - d), E = _, B = this._start, Z = this._ts, X = !Z, v && (y || (d = this._zTime), (f || !s) && (this._zTime = f)), this._repeat) {
        if (W = this._yoyo, R = y + this._rDelay, this._repeat < -1 && f < 0)
          return this.totalTime(R * 100 + f, s, o);
        if (E = Se(_ % R), _ === g ? (T = this._repeat, E = y) : (G = Se(_ / R), T = ~~G, T && T === G && (E = y, T--), E > y && (E = y)), G = Dr(this._tTime, R), !d && this._tTime && G !== T && this._tTime - G * R - this._dur <= 0 && (G = T), W && T & 1 && (E = y - E, U = 1), T !== G && !this._lock) {
          var Q = W && G & 1, F = Q === (W && T & 1);
          if (T < G && (Q = !Q), d = Q ? 0 : _ % y ? y : _, this._lock = 1, this.render(d || (U ? 0 : Se(T * R)), s, !y)._lock = 0, this._tTime = _, !s && this.parent && Sn(this, "onRepeat"), this.vars.repeatRefresh && !U && (this.invalidate()._lock = 1, G = T), d && d !== this._time || X !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (y = this._dur, g = this._tDur, F && (this._lock = 2, d = Q ? y : -1e-4, this.render(d, !0), this.vars.repeatRefresh && !U && this.invalidate()), this._lock = 0, !this._ts && !X)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (L = qE(this, Se(d), Se(E)), L && (_ -= E - (E = L._start))), this._tTime = _, this._time = E, this._act = !!Z, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = f, d = 0), !d && _ && y && !s && !G && (Sn(this, "onStart"), this._tTime !== _))
        return this;
      if (E >= d && f >= 0)
        for (S = this._first; S; ) {
          if (x = S._next, (S._act || E >= S._start) && S._ts && L !== S) {
            if (S.parent !== this)
              return this.render(f, s, o);
            if (S.render(S._ts > 0 ? (E - S._start) * S._ts : (S._dirty ? S.totalDuration() : S._tDur) + (E - S._start) * S._ts, s, o), E !== this._time || !this._ts && !X) {
              L = 0, x && (_ += this._zTime = -ie);
              break;
            }
          }
          S = x;
        }
      else {
        S = this._last;
        for (var K = f < 0 ? f : E; S; ) {
          if (x = S._prev, (S._act || K <= S._end) && S._ts && L !== S) {
            if (S.parent !== this)
              return this.render(f, s, o);
            if (S.render(S._ts > 0 ? (K - S._start) * S._ts : (S._dirty ? S.totalDuration() : S._tDur) + (K - S._start) * S._ts, s, o || gl && B0(S)), E !== this._time || !this._ts && !X) {
              L = 0, x && (_ += this._zTime = K ? -ie : ie);
              break;
            }
          }
          S = x;
        }
      }
      if (L && !s && (this.pause(), L.render(E >= d ? 0 : -ie)._zTime = E >= d ? 1 : -1, this._ts))
        return this._start = B, mo(this), this.render(f, s, o);
      this._onUpdate && !s && Sn(this, "onUpdate", !0), (_ === g && this._tTime >= this.totalDuration() || !_ && d) && (B === this._start || Math.abs(Z) !== Math.abs(this._ts)) && (this._lock || ((f || !y) && (_ === g && this._ts > 0 || !_ && this._ts < 0) && Di(this, 1), !s && !(f < 0 && !d) && (_ || d || !g) && (Sn(this, _ === g && f >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(_ < g && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, r.add = function(f, s) {
    var o = this;
    if (ja(s) || (s = qn(this, s, f)), !(f instanceof ec)) {
      if (Tl(f))
        return f.forEach(function(d) {
          return o.add(d, s);
        }), this;
      if (il(f))
        return this.addLabel(f, s);
      if (Ne(f))
        f = ke.delayedCall(0, f);
      else
        return this;
    }
    return this !== f ? ma(this, f, s) : this;
  }, r.getChildren = function(f, s, o, d) {
    f === void 0 && (f = !0), s === void 0 && (s = !0), o === void 0 && (o = !0), d === void 0 && (d = -Ln);
    for (var g = [], y = this._first; y; )
      y._start >= d && (y instanceof ke ? s && g.push(y) : (o && g.push(y), f && g.push.apply(g, y.getChildren(!0, s, o)))), y = y._next;
    return g;
  }, r.getById = function(f) {
    for (var s = this.getChildren(1, 1, 1), o = s.length; o--; )
      if (s[o].vars.id === f)
        return s[o];
  }, r.remove = function(f) {
    return il(f) ? this.removeLabel(f) : Ne(f) ? this.killTweensOf(f) : (f.parent === this && ho(this, f), f === this._recent && (this._recent = this._last), mu(this));
  }, r.totalTime = function(f, s) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Se(En.time - (this._ts > 0 ? f / this._ts : (this.totalDuration() - f) / -this._ts))), h.prototype.totalTime.call(this, f, s), this._forcing = 0, this) : this._tTime;
  }, r.addLabel = function(f, s) {
    return this.labels[f] = qn(this, s), this;
  }, r.removeLabel = function(f) {
    return delete this.labels[f], this;
  }, r.addPause = function(f, s, o) {
    var d = ke.delayedCall(0, s || Pf, o);
    return d.data = "isPause", this._hasPause = 1, ma(this, d, qn(this, f));
  }, r.removePause = function(f) {
    var s = this._first;
    for (f = qn(this, f); s; )
      s._start === f && s.data === "isPause" && Di(s), s = s._next;
  }, r.killTweensOf = function(f, s, o) {
    for (var d = this.getTweensOf(f, o), g = d.length; g--; )
      Ei !== d[g] && d[g].kill(f, s);
    return this;
  }, r.getTweensOf = function(f, s) {
    for (var o = [], d = Xn(f), g = this._first, y = ja(s), _; g; )
      g instanceof ke ? AE(g._targets, d) && (y ? (!Ei || g._initted && g._ts) && g.globalTime(0) <= s && g.globalTime(g.totalDuration()) > s : !s || g.isActive()) && o.push(g) : (_ = g.getTweensOf(d, s)).length && o.push.apply(o, _), g = g._next;
    return o;
  }, r.tweenTo = function(f, s) {
    s = s || {};
    var o = this, d = qn(o, f), g = s, y = g.startAt, _ = g.onStart, v = g.onStartParams, E = g.immediateRender, S, x = ke.to(o, zn({
      ease: s.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: d,
      overwrite: "auto",
      duration: s.duration || Math.abs((d - (y && "time" in y ? y.time : o._time)) / o.timeScale()) || ie,
      onStart: function() {
        if (o.pause(), !S) {
          var R = s.duration || Math.abs((d - (y && "time" in y ? y.time : o._time)) / o.timeScale());
          x._dur !== R && Rr(x, R, 0, 1).render(x._time, !0, !0), S = 1;
        }
        _ && _.apply(x, v || []);
      }
    }, s));
    return E ? x.render(0) : x;
  }, r.tweenFromTo = function(f, s, o) {
    return this.tweenTo(s, zn({
      startAt: {
        time: qn(this, f)
      }
    }, o));
  }, r.recent = function() {
    return this._recent;
  }, r.nextLabel = function(f) {
    return f === void 0 && (f = this._time), zp(this, qn(this, f));
  }, r.previousLabel = function(f) {
    return f === void 0 && (f = this._time), zp(this, qn(this, f), 1);
  }, r.currentLabel = function(f) {
    return arguments.length ? this.seek(f, !0) : this.previousLabel(this._time + ie);
  }, r.shiftChildren = function(f, s, o) {
    o === void 0 && (o = 0);
    var d = this._first, g = this.labels, y;
    for (f = Se(f); d; )
      d._start >= o && (d._start += f, d._end += f), d = d._next;
    if (s)
      for (y in g)
        g[y] >= o && (g[y] += f);
    return mu(this);
  }, r.invalidate = function(f) {
    var s = this._first;
    for (this._lock = 0; s; )
      s.invalidate(f), s = s._next;
    return h.prototype.invalidate.call(this, f);
  }, r.clear = function(f) {
    f === void 0 && (f = !0);
    for (var s = this._first, o; s; )
      o = s._next, this.remove(s), s = o;
    return this._dp && (this._time = this._tTime = this._pTime = 0), f && (this.labels = {}), mu(this);
  }, r.totalDuration = function(f) {
    var s = 0, o = this, d = o._last, g = Ln, y, _, v;
    if (arguments.length)
      return o.timeScale((o._repeat < 0 ? o.duration() : o.totalDuration()) / (o.reversed() ? -f : f));
    if (o._dirty) {
      for (v = o.parent; d; )
        y = d._prev, d._dirty && d.totalDuration(), _ = d._start, _ > g && o._sort && d._ts && !o._lock ? (o._lock = 1, ma(o, d, _ - d._delay, 1)._lock = 0) : g = _, _ < 0 && d._ts && (s -= _, (!v && !o._dp || v && v.smoothChildTiming) && (o._start += Se(_ / o._ts), o._time -= _, o._tTime -= _), o.shiftChildren(-_, !1, -1 / 0), g = 0), d._end > s && d._ts && (s = d._end), d = y;
      Rr(o, o === Te && o._time > s ? o._time : s, 1, 1), o._dirty = 0;
    }
    return o._tDur;
  }, a.updateRoot = function(f) {
    if (Te._ts && (pv(Te, lo(f, Te)), gv = En.frame), En.frame >= Sp) {
      Sp += On.autoSleep || 120;
      var s = Te._first;
      if ((!s || !s._ts) && On.autoSleep && En._listeners.length < 2) {
        for (; s && !s._ts; )
          s = s._next;
        s || En.sleep();
      }
    }
  }, a;
})(ec);
zn(Jl.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var IE = function(a, r, i, f, s, o, d) {
  var g = new Pl(this._pt, a, r, 0, 1, Vv, null, s), y = 0, _ = 0, v, E, S, x, T, R, X, L;
  for (g.b = i, g.e = f, i += "", f += "", (X = ~f.indexOf("random(")) && (f = If(f)), o && (L = [i, f], o(L, a, r), i = L[0], f = L[1]), E = i.match(kd) || []; v = kd.exec(f); )
    x = v[0], T = f.substring(y, v.index), S ? S = (S + 1) % 5 : T.substr(-5) === "rgba(" && (S = 1), x !== E[_++] && (R = parseFloat(E[_ - 1]) || 0, g._pt = {
      _next: g._pt,
      p: T || _ === 1 ? T : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: R,
      c: x.charAt(1) === "=" ? Tr(R, x) - R : parseFloat(x) - R,
      m: S && S < 4 ? Math.round : 0
    }, y = kd.lastIndex);
  return g.c = y < f.length ? f.substring(y, f.length) : "", g.fp = d, (ov.test(f) || X) && (g.e = 0), this._pt = g, g;
}, L0 = function(a, r, i, f, s, o, d, g, y, _) {
  Ne(f) && (f = f(s || 0, a, o));
  var v = a[r], E = i !== "get" ? i : Ne(v) ? y ? a[r.indexOf("set") || !Ne(a["get" + r.substr(3)]) ? r : "get" + r.substr(3)](y) : a[r]() : v, S = Ne(v) ? y ? aS : Xv : G0, x;
  if (il(f) && (~f.indexOf("random(") && (f = If(f)), f.charAt(1) === "=" && (x = Tr(E, f) + (El(E) || 0), (x || x === 0) && (f = x))), !_ || E !== f || m0)
    return !isNaN(E * f) && f !== "" ? (x = new Pl(this._pt, a, r, +E || 0, f - (E || 0), typeof v == "boolean" ? uS : Gv, 0, S), y && (x.fp = y), d && x.modifier(d, this, a), this._pt = x) : (!v && !(r in a) && U0(r, f), IE.call(this, a, r, E, f, S, g || On.stringFilter, y));
}, tS = function(a, r, i, f, s) {
  if (Ne(a) && (a = Gf(a, s, r, i, f)), !va(a) || a.style && a.nodeType || Tl(a) || cv(a))
    return il(a) ? Gf(a, s, r, i, f) : a;
  var o = {}, d;
  for (d in a)
    o[d] = Gf(a[d], s, r, i, f);
  return o;
}, Bv = function(a, r, i, f, s, o) {
  var d, g, y, _;
  if (yn[a] && (d = new yn[a]()).init(s, d.rawVars ? r[a] : tS(r[a], f, s, o, i), i, f, o) !== !1 && (i._pt = g = new Pl(i._pt, s, a, 0, 1, d.render, d, 0, d.priority), i !== br))
    for (y = i._ptLookup[i._targets.indexOf(s)], _ = d._props.length; _--; )
      y[d._props[_]] = g;
  return d;
}, Ei, m0, X0 = function h(a, r, i) {
  var f = a.vars, s = f.ease, o = f.startAt, d = f.immediateRender, g = f.lazy, y = f.onUpdate, _ = f.runBackwards, v = f.yoyoEase, E = f.keyframes, S = f.autoRevert, x = a._dur, T = a._startAt, R = a._targets, X = a.parent, L = X && X.data === "nested" ? X.vars.targets : R, Z = a._overwrite === "auto" && !N0, B = a.timeline, G = f.easeReverse || v, W, U, Q, F, K, dt, I, Ot, _t, mt, J, $, tt;
  if (B && (!E || !s) && (s = "none"), a._ease = gu(s, $f.ease), a._rEase = G && (gu(G) || a._ease), a._from = !B && !!f.runBackwards, a._from && (a.ratio = 1), !B || E && !f.stagger) {
    if (Ot = R[0] ? du(R[0]).harness : 0, $ = Ot && f[Ot.prop], W = eo(f, H0), T && (T._zTime < 0 && T.progress(1), r < 0 && _ && d && !S ? T.render(-1, !0) : T.revert(_ && x ? js : xE), T._lazy = 0), o) {
      if (Di(a._startAt = ke.set(R, zn({
        data: "isStart",
        overwrite: !1,
        parent: X,
        immediateRender: !0,
        lazy: !T && $l(g),
        startAt: null,
        delay: 0,
        onUpdate: y && function() {
          return Sn(a, "onUpdate");
        },
        stagger: 0
      }, o))), a._startAt._dp = 0, a._startAt._sat = a, r < 0 && (gl || !d && !S) && a._startAt.revert(js), d && x && r <= 0 && i <= 0) {
        r && (a._zTime = r);
        return;
      }
    } else if (_ && x && !T) {
      if (r && (d = !1), Q = zn({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: d && !T && $l(g),
        immediateRender: d,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: X
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, W), $ && (Q[Ot.prop] = $), Di(a._startAt = ke.set(R, Q)), a._startAt._dp = 0, a._startAt._sat = a, r < 0 && (gl ? a._startAt.revert(js) : a._startAt.render(-1, !0)), a._zTime = r, !d)
        h(a._startAt, ie, ie);
      else if (!r)
        return;
    }
    for (a._pt = a._ptCache = 0, g = x && $l(g) || g && !x, U = 0; U < R.length; U++) {
      if (K = R[U], I = K._gsap || Y0(R)[U]._gsap, a._ptLookup[U] = mt = {}, c0[I.id] && xi.length && to(), J = L === R ? U : L.indexOf(K), Ot && (_t = new Ot()).init(K, $ || W, a, J, L) !== !1 && (a._pt = F = new Pl(a._pt, K, _t.name, 0, 1, _t.render, _t, 0, _t.priority), _t._props.forEach(function(ot) {
        mt[ot] = F;
      }), _t.priority && (dt = 1)), !Ot || $)
        for (Q in W)
          yn[Q] && (_t = Bv(Q, W, a, J, K, L)) ? _t.priority && (dt = 1) : mt[Q] = F = L0.call(a, K, Q, "get", W[Q], J, L, 0, f.stringFilter);
      a._op && a._op[U] && a.kill(K, a._op[U]), Z && a._pt && (Ei = a, Te.killTweensOf(K, mt, a.globalTime(r)), tt = !a.parent, Ei = 0), a._pt && g && (c0[I.id] = 1);
    }
    dt && jv(a), a._onInit && a._onInit(a);
  }
  a._onUpdate = y, a._initted = (!a._op || a._pt) && !tt, E && r <= 0 && B.render(Ln, !0, !0);
}, eS = function(a, r, i, f, s, o, d, g) {
  var y = (a._pt && a._ptCache || (a._ptCache = {}))[r], _, v, E, S;
  if (!y)
    for (y = a._ptCache[r] = [], E = a._ptLookup, S = a._targets.length; S--; ) {
      if (_ = E[S][r], _ && _.d && _.d._pt)
        for (_ = _.d._pt; _ && _.p !== r && _.fp !== r; )
          _ = _._next;
      if (!_)
        return m0 = 1, a.vars[r] = "+=0", X0(a, d), m0 = 0, g ? Wf(r + " not eligible for reset. Try splitting into individual properties") : 1;
      y.push(_);
    }
  for (S = y.length; S--; )
    v = y[S], _ = v._pt || v, _.s = (f || f === 0) && !s ? f : _.s + (f || 0) + o * _.c, _.c = i - _.s, v.e && (v.e = Ue(i) + El(v.e)), v.b && (v.b = _.s + El(v.b));
}, lS = function(a, r) {
  var i = a[0] ? du(a[0]).harness : 0, f = i && i.aliases, s, o, d, g;
  if (!f)
    return r;
  s = Nr({}, r);
  for (o in f)
    if (o in s)
      for (g = f[o].split(","), d = g.length; d--; )
        s[g[d]] = s[o];
  return s;
}, nS = function(a, r, i, f) {
  var s = r.ease || f || "power1.inOut", o, d;
  if (Tl(r))
    d = i[a] || (i[a] = []), r.forEach(function(g, y) {
      return d.push({
        t: y / (r.length - 1) * 100,
        v: g,
        e: s
      });
    });
  else
    for (o in r)
      d = i[o] || (i[o] = []), o === "ease" || d.push({
        t: parseFloat(a),
        v: r[o],
        e: s
      });
}, Gf = function(a, r, i, f, s) {
  return Ne(a) ? a.call(r, i, f, s) : il(a) && ~a.indexOf("random(") ? If(a) : a;
}, ao = q0 + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", Lv = {};
Wl(ao + ",id,stagger,delay,duration,paused,scrollTrigger", function(h) {
  return Lv[h] = 1;
});
ao = ao.split(",");
var ke = /* @__PURE__ */ (function(h) {
  rv(a, h);
  function a(i, f, s, o) {
    var d;
    typeof f == "number" && (s.duration = f, f = s, s = null), d = h.call(this, o ? f : Lf(f)) || this;
    var g = d.vars, y = g.duration, _ = g.delay, v = g.immediateRender, E = g.stagger, S = g.overwrite, x = g.keyframes, T = g.defaults, R = g.scrollTrigger, X = f.parent || Te, L = (Tl(i) || cv(i) ? ja(i[0]) : "length" in f) ? [i] : Xn(i), Z, B, G, W, U, Q, F, K;
    if (d._targets = L.length ? Y0(L) : Wf("GSAP target " + i + " not found. https://gsap.com", !On.nullTargetWarn) || [], d._ptLookup = [], d._overwrite = S, x || E || Ns(y) || Ns(_)) {
      f = d.vars;
      var dt = f.easeReverse || f.yoyoEase;
      if (Z = d.timeline = new Jl({
        data: "nested",
        defaults: T || {},
        targets: X && X.data === "nested" ? X.vars.targets : L
      }), Z.kill(), Z.parent = Z._dp = Ba(d), Z._start = 0, E || Ns(y) || Ns(_)) {
        if (W = L.length, F = E && zv(E), va(E))
          for (U in E)
            ~ao.indexOf(U) && (K || (K = {}), K[U] = E[U]);
        for (B = 0; B < W; B++)
          G = eo(f, Lv), G.stagger = 0, dt && (G.easeReverse = dt), K && Nr(G, K), Q = L[B], G.duration = +Gf(y, Ba(d), B, Q, L), G.delay = (+Gf(_, Ba(d), B, Q, L) || 0) - d._delay, !E && W === 1 && G.delay && (d._delay = _ = G.delay, d._start += _, G.delay = 0), Z.to(Q, G, F ? F(B, Q, L) : 0), Z._ease = Zt.none;
        Z.duration() ? y = _ = 0 : d.timeline = 0;
      } else if (x) {
        Lf(zn(Z.vars.defaults, {
          ease: "none"
        })), Z._ease = gu(x.ease || f.ease || "none");
        var I = 0, Ot, _t, mt;
        if (Tl(x))
          x.forEach(function(J) {
            return Z.to(L, J, ">");
          }), Z.duration();
        else {
          G = {};
          for (U in x)
            U === "ease" || U === "easeEach" || nS(U, x[U], G, x.easeEach);
          for (U in G)
            for (Ot = G[U].sort(function(J, $) {
              return J.t - $.t;
            }), I = 0, B = 0; B < Ot.length; B++)
              _t = Ot[B], mt = {
                ease: _t.e,
                duration: (_t.t - (B ? Ot[B - 1].t : 0)) / 100 * y
              }, mt[U] = _t.v, Z.to(L, mt, I), I += mt.duration;
          Z.duration() < y && Z.to({}, {
            duration: y - Z.duration()
          });
        }
      }
      y || d.duration(y = Z.duration());
    } else
      d.timeline = 0;
    return S === !0 && !N0 && (Ei = Ba(d), Te.killTweensOf(L), Ei = 0), ma(X, Ba(d), s), f.reversed && d.reverse(), f.paused && d.paused(!0), (v || !y && !x && d._start === Se(X._time) && $l(v) && wE(Ba(d)) && X.data !== "nested") && (d._tTime = -ie, d.render(Math.max(0, -_) || 0)), R && Sv(Ba(d), R), d;
  }
  var r = a.prototype;
  return r.render = function(f, s, o) {
    var d = this._time, g = this._tDur, y = this._dur, _ = f < 0, v = f > g - ie && !_ ? g : f < ie ? 0 : f, E, S, x, T, R, X, L, Z;
    if (!y)
      HE(this, f, s, o);
    else if (v !== this._tTime || !f || o || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== _ || this._lazy) {
      if (E = v, Z = this.timeline, this._repeat) {
        if (T = y + this._rDelay, this._repeat < -1 && _)
          return this.totalTime(T * 100 + f, s, o);
        if (E = Se(v % T), v === g ? (x = this._repeat, E = y) : (R = Se(v / T), x = ~~R, x && x === R ? (E = y, x--) : E > y && (E = y)), X = this._yoyo && x & 1, X && (E = y - E), R = Dr(this._tTime, T), E === d && !o && this._initted && x === R)
          return this._tTime = v, this;
        x !== R && this.vars.repeatRefresh && !X && !this._lock && E !== T && this._initted && (this._lock = o = 1, this.render(Se(T * x), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (Tv(this, _ ? f : E, o, s, v))
          return this._tTime = 0, this;
        if (d !== this._time && !(o && this.vars.repeatRefresh && x !== R))
          return this;
        if (y !== this._dur)
          return this.render(f, s, o);
      }
      if (this._rEase) {
        var B = E < d;
        if (B !== this._inv) {
          var G = B ? d : y - d;
          this._inv = B, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = d, this._invRecip = G ? (B ? -1 : 1) / G : 0, this._invScale = B ? -this.ratio : 1 - this.ratio, this._invEase = B ? this._rEase : this._ease;
        }
        this.ratio = L = this._invRatio + this._invScale * this._invEase((E - this._invTime) * this._invRecip);
      } else
        this.ratio = L = this._ease(E / y);
      if (this._from && (this.ratio = L = 1 - L), this._tTime = v, this._time = E, !this._act && this._ts && (this._act = 1, this._lazy = 0), !d && v && !s && !R && (Sn(this, "onStart"), this._tTime !== v))
        return this;
      for (S = this._pt; S; )
        S.r(L, S.d), S = S._next;
      Z && Z.render(f < 0 ? f : Z._dur * Z._ease(E / this._dur), s, o) || this._startAt && (this._zTime = f), this._onUpdate && !s && (_ && s0(this, f, s, o), Sn(this, "onUpdate")), this._repeat && x !== R && this.vars.onRepeat && !s && this.parent && Sn(this, "onRepeat"), (v === this._tDur || !v) && this._tTime === v && (_ && !this._onUpdate && s0(this, f, !0, !0), (f || !y) && (v === this._tDur && this._ts > 0 || !v && this._ts < 0) && Di(this, 1), !s && !(_ && !d) && (v || d || X) && (Sn(this, v === g ? "onComplete" : "onReverseComplete", !0), this._prom && !(v < g && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, r.targets = function() {
    return this._targets;
  }, r.invalidate = function(f) {
    return (!f || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(f), h.prototype.invalidate.call(this, f);
  }, r.resetTo = function(f, s, o, d, g) {
    tc || En.wake(), this._ts || this.play();
    var y = Math.min(this._dur, (this._dp._time - this._start) * this._ts), _;
    return this._initted || X0(this, y), _ = this._ease(y / this._dur), eS(this, f, s, o, d, _, y, g) ? this.resetTo(f, s, o, d, 1) : (go(this, 0), this.parent || bv(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, r.kill = function(f, s) {
    if (s === void 0 && (s = "all"), !f && (!s || s === "all"))
      return this._lazy = this._pt = 0, this.parent ? Rf(this) : this.scrollTrigger && this.scrollTrigger.kill(!!gl), this;
    if (this.timeline) {
      var o = this.timeline.totalDuration();
      return this.timeline.killTweensOf(f, s, Ei && Ei.vars.overwrite !== !0)._first || Rf(this), this.parent && o !== this.timeline.totalDuration() && Rr(this, this._dur * this.timeline._tDur / o, 0, 1), this;
    }
    var d = this._targets, g = f ? Xn(f) : d, y = this._ptLookup, _ = this._pt, v, E, S, x, T, R, X;
    if ((!s || s === "all") && DE(d, g))
      return s === "all" && (this._pt = 0), Rf(this);
    for (v = this._op = this._op || [], s !== "all" && (il(s) && (T = {}, Wl(s, function(L) {
      return T[L] = 1;
    }), s = T), s = lS(d, s)), X = d.length; X--; )
      if (~g.indexOf(d[X])) {
        E = y[X], s === "all" ? (v[X] = s, x = E, S = {}) : (S = v[X] = v[X] || {}, x = s);
        for (T in x)
          R = E && E[T], R && ((!("kill" in R.d) || R.d.kill(T) === !0) && ho(this, R, "_pt"), delete E[T]), S !== "all" && (S[T] = 1);
      }
    return this._initted && !this._pt && _ && Rf(this), this;
  }, a.to = function(f, s) {
    return new a(f, s, arguments[2]);
  }, a.from = function(f, s) {
    return Xf(1, arguments);
  }, a.delayedCall = function(f, s, o, d) {
    return new a(s, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: f,
      onComplete: s,
      onReverseComplete: s,
      onCompleteParams: o,
      onReverseCompleteParams: o,
      callbackScope: d
    });
  }, a.fromTo = function(f, s, o) {
    return Xf(2, arguments);
  }, a.set = function(f, s) {
    return s.duration = 0, s.repeatDelay || (s.repeat = 0), new a(f, s);
  }, a.killTweensOf = function(f, s, o) {
    return Te.killTweensOf(f, s, o);
  }, a;
})(ec);
zn(ke.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
Wl("staggerTo,staggerFrom,staggerFromTo", function(h) {
  ke[h] = function() {
    var a = new Jl(), r = o0.call(arguments, 0);
    return r.splice(h === "staggerFromTo" ? 5 : 4, 0, 0), a[h].apply(a, r);
  };
});
var G0 = function(a, r, i) {
  return a[r] = i;
}, Xv = function(a, r, i) {
  return a[r](i);
}, aS = function(a, r, i, f) {
  return a[r](f.fp, i);
}, iS = function(a, r, i) {
  return a.setAttribute(r, i);
}, V0 = function(a, r) {
  return Ne(a[r]) ? Xv : D0(a[r]) && a.setAttribute ? iS : G0;
}, Gv = function(a, r) {
  return r.set(r.t, r.p, Math.round((r.s + r.c * a) * 1e6) / 1e6, r);
}, uS = function(a, r) {
  return r.set(r.t, r.p, !!(r.s + r.c * a), r);
}, Vv = function(a, r) {
  var i = r._pt, f = "";
  if (!a && r.b)
    f = r.b;
  else if (a === 1 && r.e)
    f = r.e;
  else {
    for (; i; )
      f = i.p + (i.m ? i.m(i.s + i.c * a) : Math.round((i.s + i.c * a) * 1e4) / 1e4) + f, i = i._next;
    f += r.c;
  }
  r.set(r.t, r.p, f, r);
}, j0 = function(a, r) {
  for (var i = r._pt; i; )
    i.r(a, i.d), i = i._next;
}, rS = function(a, r, i, f) {
  for (var s = this._pt, o; s; )
    o = s._next, s.p === f && s.modifier(a, r, i), s = o;
}, fS = function(a) {
  for (var r = this._pt, i, f; r; )
    f = r._next, r.p === a && !r.op || r.op === a ? ho(this, r, "_pt") : r.dep || (i = 1), r = f;
  return !i;
}, cS = function(a, r, i, f) {
  f.mSet(a, r, f.m.call(f.tween, i, f.mt), f);
}, jv = function(a) {
  for (var r = a._pt, i, f, s, o; r; ) {
    for (i = r._next, f = s; f && f.pr > r.pr; )
      f = f._next;
    (r._prev = f ? f._prev : o) ? r._prev._next = r : s = r, (r._next = f) ? f._prev = r : o = r, r = i;
  }
  a._pt = s;
}, Pl = /* @__PURE__ */ (function() {
  function h(r, i, f, s, o, d, g, y, _) {
    this.t = i, this.s = s, this.c = o, this.p = f, this.r = d || Gv, this.d = g || this, this.set = y || G0, this.pr = _ || 0, this._next = r, r && (r._prev = this);
  }
  var a = h.prototype;
  return a.modifier = function(i, f, s) {
    this.mSet = this.mSet || this.set, this.set = cS, this.m = i, this.mt = s, this.tween = f;
  }, h;
})();
Wl(q0 + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(h) {
  return H0[h] = 1;
});
Mn.TweenMax = Mn.TweenLite = ke;
Mn.TimelineLite = Mn.TimelineMax = Jl;
Te = new Jl({
  sortChildren: !1,
  defaults: $f,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
On.stringFilter = Hv;
var _u = [], Qs = {}, sS = [], Cp = 0, oS = 0, Wd = function(a) {
  return (Qs[a] || sS).map(function(r) {
    return r();
  });
}, lc = function() {
  var a = Date.now(), r = [];
  a - Cp > 2 && (Wd("matchMediaInit"), _u.forEach(function(i) {
    var f = i.queries, s = i.conditions, o, d, g, y;
    for (d in f)
      o = ha.matchMedia(f[d]).matches, o && (g = 1), o !== s[d] && (s[d] = o, y = 1);
    y && (i.revert(), g && r.push(i));
  }), Wd("matchMediaRevert"), r.forEach(function(i) {
    return i.onMatch(i, function(f) {
      return i.add(null, f);
    });
  }), Cp = a, Wd("matchMedia"));
}, Zv = /* @__PURE__ */ (function() {
  function h(r, i) {
    this.selector = i && h0(i), this.data = [], this._r = [], this.isReverted = !1, this.id = oS++, r && this.add(r);
  }
  var a = h.prototype;
  return a.add = function(i, f, s) {
    Ne(i) && (s = f, f = i, i = Ne);
    var o = this, d = function() {
      var y = ye, _ = o.selector, v;
      return y && y !== o && y.data.push(o), s && (o.selector = h0(s)), ye = o, v = f.apply(o, arguments), Ne(v) && o._r.push(v), ye = y, o.selector = _, o.isReverted = !1, v;
    };
    return o.last = d, i === Ne ? d(o, function(g) {
      return o.add(null, g);
    }) : i ? o[i] = d : d;
  }, a.ignore = function(i) {
    var f = ye;
    ye = null, i(this), ye = f;
  }, a.getTweens = function() {
    var i = [];
    return this.data.forEach(function(f) {
      return f instanceof h ? i.push.apply(i, f.getTweens()) : f instanceof ke && !(f.parent && f.parent.data === "nested") && i.push(f);
    }), i;
  }, a.clear = function() {
    this._r.length = this.data.length = 0;
  }, a.kill = function(i, f) {
    var s = this;
    if (i ? (function() {
      for (var d = s.getTweens(), g = s.data.length, y; g--; )
        y = s.data[g], y.data === "isFlip" && (y.revert(), y.getChildren(!0, !0, !1).forEach(function(_) {
          return d.splice(d.indexOf(_), 1);
        }));
      for (d.map(function(_) {
        return {
          g: _._dur || _._delay || _._sat && !_._sat.vars.immediateRender ? _.globalTime(0) : -1 / 0,
          t: _
        };
      }).sort(function(_, v) {
        return v.g - _.g || -1 / 0;
      }).forEach(function(_) {
        return _.t.revert(i);
      }), g = s.data.length; g--; )
        y = s.data[g], y instanceof Jl ? y.data !== "nested" && (y.scrollTrigger && y.scrollTrigger.revert(), y.kill()) : !(y instanceof ke) && y.revert && y.revert(i);
      s._r.forEach(function(_) {
        return _(i, s);
      }), s.isReverted = !0;
    })() : this.data.forEach(function(d) {
      return d.kill && d.kill();
    }), this.clear(), f) {
      for (var o = _u.length; o--; )
        _u[o].id === this.id && _u.splice(o, 1);
      this._mqs && this._mqs.forEach(function(d) {
        return d.removeListener ? d.removeListener(lc) : d.removeEventListener("change", lc);
      }), this._mqs = null;
    }
  }, a.revert = function(i) {
    this.kill(i || {});
  }, h;
})(), hS = /* @__PURE__ */ (function() {
  function h(r) {
    this.contexts = [], this.scope = r, ye && ye.data.push(this);
  }
  var a = h.prototype;
  return a.add = function(i, f, s) {
    va(i) || (i = {
      matches: i
    });
    var o = new Zv(0, s || this.scope), d = o.conditions = {}, g, y, _;
    ye && !o.selector && (o.selector = ye.selector), this.contexts.push(o), f = o.add("onMatch", f), o.queries = i;
    for (y in i)
      y === "all" ? _ = 1 : (g = ha.matchMedia(i[y]), g && (_u.indexOf(o) < 0 && _u.push(o), (d[y] = g.matches) && (_ = 1), g.addListener ? g.addListener(lc) : g.addEventListener("change", lc), (o._mqs || (o._mqs = [])).push(g)));
    return _ && f(o, function(v) {
      return o.add(null, v);
    }), this;
  }, a.revert = function(i) {
    this.kill(i || {});
  }, a.kill = function(i) {
    this.contexts.forEach(function(f) {
      return f.kill(i, !0);
    });
  }, h;
})(), io = {
  registerPlugin: function() {
    for (var a = arguments.length, r = new Array(a), i = 0; i < a; i++)
      r[i] = arguments[i];
    r.forEach(function(f) {
      return Rv(f);
    });
  },
  timeline: function(a) {
    return new Jl(a);
  },
  getTweensOf: function(a, r) {
    return Te.getTweensOf(a, r);
  },
  getProperty: function(a, r, i, f) {
    il(a) && (a = Xn(a)[0]);
    var s = du(a || {}).get, o = i ? yv : vv;
    return i === "native" && (i = ""), a && (r ? o((yn[r] && yn[r].get || s)(a, r, i, f)) : function(d, g, y) {
      return o((yn[d] && yn[d].get || s)(a, d, g, y));
    });
  },
  quickSetter: function(a, r, i) {
    if (a = Xn(a), a.length > 1) {
      var f = a.map(function(_) {
        return tn.quickSetter(_, r, i);
      }), s = f.length;
      return function(_) {
        for (var v = s; v--; )
          f[v](_);
      };
    }
    a = a[0] || {};
    var o = yn[r], d = du(a), g = d.harness && (d.harness.aliases || {})[r] || r, y = o ? function(_) {
      var v = new o();
      br._pt = 0, v.init(a, i ? _ + i : _, br, 0, [a]), v.render(1, v), br._pt && j0(1, br);
    } : d.set(a, g);
    return o ? y : function(_) {
      return y(a, g, i ? _ + i : _, d, 1);
    };
  },
  quickTo: function(a, r, i) {
    var f, s = tn.to(a, zn((f = {}, f[r] = "+=0.1", f.paused = !0, f.stagger = 0, f), i || {})), o = function(g, y, _) {
      return s.resetTo(r, g, y, _);
    };
    return o.tween = s, o;
  },
  isTweening: function(a) {
    return Te.getTweensOf(a, !0).length > 0;
  },
  defaults: function(a) {
    return a && a.ease && (a.ease = gu(a.ease, $f.ease)), Tp($f, a || {});
  },
  config: function(a) {
    return Tp(On, a || {});
  },
  registerEffect: function(a) {
    var r = a.name, i = a.effect, f = a.plugins, s = a.defaults, o = a.extendTimeline;
    (f || "").split(",").forEach(function(d) {
      return d && !yn[d] && !Mn[d] && Wf(r + " effect requires " + d + " plugin.");
    }), Kd[r] = function(d, g, y) {
      return i(Xn(d), zn(g || {}, s), y);
    }, o && (Jl.prototype[r] = function(d, g, y) {
      return this.add(Kd[r](d, va(g) ? g : (y = g) && {}, this), y);
    });
  },
  registerEase: function(a, r) {
    Zt[a] = gu(r);
  },
  parseEase: function(a, r) {
    return arguments.length ? gu(a, r) : Zt;
  },
  getById: function(a) {
    return Te.getById(a);
  },
  exportRoot: function(a, r) {
    a === void 0 && (a = {});
    var i = new Jl(a), f, s;
    for (i.smoothChildTiming = $l(a.smoothChildTiming), Te.remove(i), i._dp = 0, i._time = i._tTime = Te._time, f = Te._first; f; )
      s = f._next, (r || !(!f._dur && f instanceof ke && f.vars.onComplete === f._targets[0])) && ma(i, f, f._start - f._delay), f = s;
    return ma(Te, i, 0), i;
  },
  context: function(a, r) {
    return a ? new Zv(a, r) : ye;
  },
  matchMedia: function(a) {
    return new hS(a);
  },
  matchMediaRefresh: function() {
    return _u.forEach(function(a) {
      var r = a.conditions, i, f;
      for (f in r)
        r[f] && (r[f] = !1, i = 1);
      i && a.revert();
    }) || lc();
  },
  addEventListener: function(a, r) {
    var i = Qs[a] || (Qs[a] = []);
    ~i.indexOf(r) || i.push(r);
  },
  removeEventListener: function(a, r) {
    var i = Qs[a], f = i && i.indexOf(r);
    f >= 0 && i.splice(f, 1);
  },
  utils: {
    wrap: jE,
    wrapYoyo: ZE,
    distribute: zv,
    random: Cv,
    snap: xv,
    normalize: VE,
    getUnit: El,
    clamp: BE,
    splitColor: wv,
    toArray: Xn,
    selector: h0,
    mapRange: Nv,
    pipe: XE,
    unitize: GE,
    interpolate: QE,
    shuffle: Mv
  },
  install: dv,
  effects: Kd,
  ticker: En,
  updateRoot: Jl.updateRoot,
  plugins: yn,
  globalTimeline: Te,
  core: {
    PropTween: Pl,
    globals: mv,
    Tween: ke,
    Timeline: Jl,
    Animation: ec,
    getCache: du,
    _removeLinkedListItem: ho,
    reverting: function() {
      return gl;
    },
    context: function(a) {
      return a && ye && (ye.data.push(a), a._ctx = ye), ye;
    },
    suppressOverwrites: function(a) {
      return N0 = a;
    }
  }
};
Wl("to,from,fromTo,delayedCall,set,killTweensOf", function(h) {
  return io[h] = ke[h];
});
En.add(Jl.updateRoot);
br = io.to({}, {
  duration: 0
});
var dS = function(a, r) {
  for (var i = a._pt; i && i.p !== r && i.op !== r && i.fp !== r; )
    i = i._next;
  return i;
}, mS = function(a, r) {
  var i = a._targets, f, s, o;
  for (f in r)
    for (s = i.length; s--; )
      o = a._ptLookup[s][f], o && (o = o.d) && (o._pt && (o = dS(o, f)), o && o.modifier && o.modifier(r[f], a, i[s], f));
}, Pd = function(a, r) {
  return {
    name: a,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(f, s, o) {
      o._onInit = function(d) {
        var g, y;
        if (il(s) && (g = {}, Wl(s, function(_) {
          return g[_] = 1;
        }), s = g), r) {
          g = {};
          for (y in s)
            g[y] = r(s[y]);
          s = g;
        }
        mS(d, s);
      };
    }
  };
}, tn = io.registerPlugin({
  name: "attr",
  init: function(a, r, i, f, s) {
    var o, d, g;
    this.tween = i;
    for (o in r)
      g = a.getAttribute(o) || "", d = this.add(a, "setAttribute", (g || 0) + "", r[o], f, s, 0, 0, o), d.op = o, d.b = g, this._props.push(o);
  },
  render: function(a, r) {
    for (var i = r._pt; i; )
      gl ? i.set(i.t, i.p, i.b, i) : i.r(a, i.d), i = i._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(a, r) {
    for (var i = r.length; i--; )
      this.add(a, i, a[i] || 0, r[i], 0, 0, 0, 0, 0, 1);
  }
}, Pd("roundProps", d0), Pd("modifiers"), Pd("snap", xv)) || io;
ke.version = Jl.version = tn.version = "3.15.1";
hv = 1;
R0() && wr();
Zt.Power0;
Zt.Power1;
Zt.Power2;
Zt.Power3;
Zt.Power4;
Zt.Linear;
Zt.Quad;
Zt.Cubic;
Zt.Quart;
Zt.Quint;
Zt.Strong;
Zt.Elastic;
Zt.Back;
Zt.SteppedEase;
Zt.Bounce;
Zt.Sine;
Zt.Expo;
Zt.Circ;
var Ap, Si, Or, Z0, ou, Np, Q0, gS = function() {
  return typeof window < "u";
}, Za = {}, fu = 180 / Math.PI, Mr = Math.PI / 180, dr = Math.atan2, Dp = 1e8, k0 = /([A-Z])/g, _S = /(left|right|width|margin|padding|x)/i, pS = /[\s,\(]\S/, ga = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, g0 = function(a, r) {
  return r.set(r.t, r.p, Math.round((r.s + r.c * a) * 1e4) / 1e4 + r.u, r);
}, vS = function(a, r) {
  return r.set(r.t, r.p, a === 1 ? r.e : Math.round((r.s + r.c * a) * 1e4) / 1e4 + r.u, r);
}, yS = function(a, r) {
  return r.set(r.t, r.p, a ? Math.round((r.s + r.c * a) * 1e4) / 1e4 + r.u : r.b, r);
}, bS = function(a, r) {
  return r.set(r.t, r.p, a === 1 ? r.e : a ? Math.round((r.s + r.c * a) * 1e4) / 1e4 + r.u : r.b, r);
}, ES = function(a, r) {
  var i = r.s + r.c * a;
  r.set(r.t, r.p, ~~(i + (i < 0 ? -0.5 : 0.5)) + r.u, r);
}, Qv = function(a, r) {
  return r.set(r.t, r.p, a ? r.e : r.b, r);
}, kv = function(a, r) {
  return r.set(r.t, r.p, a !== 1 ? r.b : r.e, r);
}, SS = function(a, r, i) {
  return a.style[r] = i;
}, TS = function(a, r, i) {
  return a.style.setProperty(r, i);
}, OS = function(a, r, i) {
  return a._gsap[r] = i;
}, MS = function(a, r, i) {
  return a._gsap.scaleX = a._gsap.scaleY = i;
}, zS = function(a, r, i, f, s) {
  var o = a._gsap;
  o.scaleX = o.scaleY = i, o.renderTransform(s, o);
}, xS = function(a, r, i, f, s) {
  var o = a._gsap;
  o[r] = i, o.renderTransform(s, o);
}, Oe = "transform", Il = Oe + "Origin", CS = function h(a, r) {
  var i = this, f = this.target, s = f.style, o = f._gsap;
  if (a in Za && s) {
    if (this.tfm = this.tfm || {}, a !== "transform")
      a = ga[a] || a, ~a.indexOf(",") ? a.split(",").forEach(function(d) {
        return i.tfm[d] = La(f, d);
      }) : this.tfm[a] = o.x ? o[a] : La(f, a), a === Il && (this.tfm.zOrigin = o.zOrigin);
    else
      return ga.transform.split(",").forEach(function(d) {
        return h.call(i, d, r);
      });
    if (this.props.indexOf(Oe) >= 0)
      return;
    o.svg && (this.svgo = f.getAttribute("data-svg-origin"), this.props.push(Il, r, "")), a = Oe;
  }
  (s || r) && this.props.push(a, r, s[a]);
}, Kv = function(a) {
  a.translate && (a.removeProperty("translate"), a.removeProperty("scale"), a.removeProperty("rotate"));
}, AS = function() {
  var a = this.props, r = this.target, i = r.style, f = r._gsap, s, o;
  for (s = 0; s < a.length; s += 3)
    a[s + 1] ? a[s + 1] === 2 ? r[a[s]](a[s + 2]) : r[a[s]] = a[s + 2] : a[s + 2] ? i[a[s]] = a[s + 2] : i.removeProperty(a[s].substr(0, 2) === "--" ? a[s] : a[s].replace(k0, "-$1").toLowerCase());
  if (this.tfm) {
    for (o in this.tfm)
      f[o] = this.tfm[o];
    f.svg && (f.renderTransform(), r.setAttribute("data-svg-origin", this.svgo || "")), s = Q0(), (!s || !s.isStart) && !i[Oe] && (Kv(i), f.zOrigin && i[Il] && (i[Il] += " " + f.zOrigin + "px", f.zOrigin = 0, f.renderTransform()), f.uncache = 1);
  }
}, Jv = function(a, r) {
  var i = {
    target: a,
    props: [],
    revert: AS,
    save: CS
  };
  return a._gsap || tn.core.getCache(a), r && a.style && a.nodeType && r.split(",").forEach(function(f) {
    return i.save(f);
  }), i;
}, Fv, _0 = function(a, r) {
  var i = Si.createElementNS ? Si.createElementNS((r || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), a) : Si.createElement(a);
  return i && i.style ? i : Si.createElement(a);
}, Tn = function h(a, r, i) {
  var f = getComputedStyle(a);
  return f[r] || f.getPropertyValue(r.replace(k0, "-$1").toLowerCase()) || f.getPropertyValue(r) || !i && h(a, Ur(r) || r, 1) || "";
}, Rp = "O,Moz,ms,Ms,Webkit".split(","), Ur = function(a, r, i) {
  var f = r || ou, s = f.style, o = 5;
  if (a in s && !i)
    return a;
  for (a = a.charAt(0).toUpperCase() + a.substr(1); o-- && !(Rp[o] + a in s); )
    ;
  return o < 0 ? null : (o === 3 ? "ms" : o >= 0 ? Rp[o] : "") + a;
}, p0 = function() {
  gS() && window.document && (Ap = window, Si = Ap.document, Or = Si.documentElement, ou = _0("div") || {
    style: {}
  }, _0("div"), Oe = Ur(Oe), Il = Oe + "Origin", ou.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", Fv = !!Ur("perspective"), Q0 = tn.core.reverting, Z0 = 1);
}, wp = function(a) {
  var r = a.ownerSVGElement, i = _0("svg", r && r.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), f = a.cloneNode(!0), s;
  f.style.display = "block", i.appendChild(f), Or.appendChild(i);
  try {
    s = f.getBBox();
  } catch {
  }
  return i.removeChild(f), Or.removeChild(i), s;
}, Up = function(a, r) {
  for (var i = r.length; i--; )
    if (a.hasAttribute(r[i]))
      return a.getAttribute(r[i]);
}, $v = function(a) {
  var r, i;
  try {
    r = a.getBBox();
  } catch {
    r = wp(a), i = 1;
  }
  return r && (r.width || r.height) || i || (r = wp(a)), r && !r.width && !r.x && !r.y ? {
    x: +Up(a, ["x", "cx", "x1"]) || 0,
    y: +Up(a, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : r;
}, Wv = function(a) {
  return !!(a.getCTM && (!a.parentNode || a.ownerSVGElement) && $v(a));
}, Ri = function(a, r) {
  if (r) {
    var i = a.style, f;
    r in Za && r !== Il && (r = Oe), i.removeProperty ? (f = r.substr(0, 2), (f === "ms" || r.substr(0, 6) === "webkit") && (r = "-" + r), i.removeProperty(f === "--" ? r : r.replace(k0, "-$1").toLowerCase())) : i.removeAttribute(r);
  }
}, Ti = function(a, r, i, f, s, o) {
  var d = new Pl(a._pt, r, i, 0, 1, o ? kv : Qv);
  return a._pt = d, d.b = f, d.e = s, a._props.push(i), d;
}, Hp = {
  deg: 1,
  rad: 1,
  turn: 1
}, NS = {
  grid: 1,
  flex: 1
}, wi = function h(a, r, i, f) {
  var s = parseFloat(i) || 0, o = (i + "").trim().substr((s + "").length) || "px", d = ou.style, g = _S.test(r), y = a.tagName.toLowerCase() === "svg", _ = (y ? "client" : "offset") + (g ? "Width" : "Height"), v = 100, E = f === "px", S = f === "%", x, T, R, X;
  if (f === o || !s || Hp[f] || Hp[o])
    return s;
  if (o !== "px" && !E && (s = h(a, r, i, "px")), X = a.getCTM && Wv(a), (S || o === "%") && (Za[r] || ~r.indexOf("adius")))
    return x = X ? a.getBBox()[g ? "width" : "height"] : a[_], Ue(S ? s / x * v : s / 100 * x);
  if (d[g ? "width" : "height"] = v + (E ? o : f), T = f !== "rem" && ~r.indexOf("adius") || f === "em" && a.appendChild && !y ? a : a.parentNode, X && (T = (a.ownerSVGElement || {}).parentNode), (!T || T === Si || !T.appendChild) && (T = Si.body), R = T._gsap, R && S && R.width && g && R.time === En.time && !R.uncache)
    return Ue(s / R.width * v);
  if (S && (r === "height" || r === "width")) {
    var L = a.style[r];
    a.style[r] = v + f, x = a[_], L ? a.style[r] = L : Ri(a, r);
  } else
    (S || o === "%") && !NS[Tn(T, "display")] && (d.position = Tn(a, "position")), T === a && (d.position = "static"), T.appendChild(ou), x = ou[_], T.removeChild(ou), d.position = "absolute";
  return g && S && (R = du(T), R.time = En.time, R.width = T[_]), Ue(E ? x * s / v : x && s ? v / x * s : 0);
}, La = function(a, r, i, f) {
  var s;
  return Z0 || p0(), r in ga && r !== "transform" && (r = ga[r], ~r.indexOf(",") && (r = r.split(",")[0])), Za[r] && r !== "transform" ? (s = ac(a, f), s = r !== "transformOrigin" ? s[r] : s.svg ? s.origin : ro(Tn(a, Il)) + " " + s.zOrigin + "px") : (s = a.style[r], (!s || s === "auto" || f || ~(s + "").indexOf("calc(")) && (s = uo[r] && uo[r](a, r, i) || Tn(a, r) || _v(a, r) || (r === "opacity" ? 1 : 0))), i && !~(s + "").trim().indexOf(" ") ? wi(a, r, s, i) + i : s;
}, DS = function(a, r, i, f) {
  if (!i || i === "none") {
    var s = Ur(r, a, 1), o = s && Tn(a, s, 1);
    o && o !== i ? (r = s, i = o) : r === "borderColor" && (i = Tn(a, "borderTopColor"));
  }
  var d = new Pl(this._pt, a.style, r, 0, 1, Vv), g = 0, y = 0, _, v, E, S, x, T, R, X, L, Z, B, G;
  if (d.b = i, d.e = f, i += "", f += "", f.substring(0, 6) === "var(--" && (f = Tn(a, f.substring(4, f.indexOf(")")))), f === "auto" && (T = a.style[r], a.style[r] = f, f = Tn(a, r) || f, T ? a.style[r] = T : Ri(a, r)), _ = [i, f], Hv(_), i = _[0], f = _[1], E = i.match(yr) || [], G = f.match(yr) || [], G.length) {
    for (; v = yr.exec(f); )
      R = v[0], L = f.substring(g, v.index), x ? x = (x + 1) % 5 : (L.substr(-5) === "rgba(" || L.substr(-5) === "hsla(") && (x = 1), R !== (T = E[y++] || "") && (S = parseFloat(T) || 0, B = T.substr((S + "").length), R.charAt(1) === "=" && (R = Tr(S, R) + B), X = parseFloat(R), Z = R.substr((X + "").length), g = yr.lastIndex - Z.length, Z || (Z = Z || On.units[r] || B, g === f.length && (f += Z, d.e += Z)), B !== Z && (S = wi(a, r, T, Z) || 0), d._pt = {
        _next: d._pt,
        p: L || y === 1 ? L : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: S,
        c: X - S,
        m: x && x < 4 || r === "zIndex" ? Math.round : 0
      });
    d.c = g < f.length ? f.substring(g, f.length) : "";
  } else
    d.r = r === "display" && f === "none" ? kv : Qv;
  return ov.test(f) && (d.e = 0), this._pt = d, d;
}, qp = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, RS = function(a) {
  var r = a.split(" "), i = r[0], f = r[1] || "50%";
  return (i === "top" || i === "bottom" || f === "left" || f === "right") && (a = i, i = f, f = a), r[0] = qp[i] || i, r[1] = qp[f] || f, r.join(" ");
}, wS = function(a, r) {
  if (r.tween && r.tween._time === r.tween._dur) {
    var i = r.t, f = i.style, s = r.u, o = i._gsap, d, g, y;
    if (s === "all" || s === !0)
      f.cssText = "", g = 1;
    else
      for (s = s.split(","), y = s.length; --y > -1; )
        d = s[y], Za[d] && (g = 1, d = d === "transformOrigin" ? Il : Oe), Ri(i, d);
    g && (Ri(i, Oe), o && (o.svg && i.removeAttribute("transform"), f.scale = f.rotate = f.translate = "none", ac(i, 1), o.uncache = 1, Kv(f)));
  }
}, uo = {
  clearProps: function(a, r, i, f, s) {
    if (s.data !== "isFromStart") {
      var o = a._pt = new Pl(a._pt, r, i, 0, 0, wS);
      return o.u = f, o.pr = -10, o.tween = s, a._props.push(i), 1;
    }
  }
  /* className feature (about 0.4kb gzipped).
  , className(plugin, target, property, endValue, tween) {
  	let _renderClassName = (ratio, data) => {
  			data.css.render(ratio, data.css);
  			if (!ratio || ratio === 1) {
  				let inline = data.rmv,
  					target = data.t,
  					p;
  				target.setAttribute("class", ratio ? data.e : data.b);
  				for (p in inline) {
  					_removeProperty(target, p);
  				}
  			}
  		},
  		_getAllStyles = (target) => {
  			let styles = {},
  				computed = getComputedStyle(target),
  				p;
  			for (p in computed) {
  				if (isNaN(p) && p !== "cssText" && p !== "length") {
  					styles[p] = computed[p];
  				}
  			}
  			_setDefaults(styles, _parseTransform(target, 1));
  			return styles;
  		},
  		startClassList = target.getAttribute("class"),
  		style = target.style,
  		cssText = style.cssText,
  		cache = target._gsap,
  		classPT = cache.classPT,
  		inlineToRemoveAtEnd = {},
  		data = {t:target, plugin:plugin, rmv:inlineToRemoveAtEnd, b:startClassList, e:(endValue.charAt(1) !== "=") ? endValue : startClassList.replace(new RegExp("(?:\\s|^)" + endValue.substr(2) + "(?![\\w-])"), "") + ((endValue.charAt(0) === "+") ? " " + endValue.substr(2) : "")},
  		changingVars = {},
  		startVars = _getAllStyles(target),
  		transformRelated = /(transform|perspective)/i,
  		endVars, p;
  	if (classPT) {
  		classPT.r(1, classPT.d);
  		_removeLinkedListItem(classPT.d.plugin, classPT, "_pt");
  	}
  	target.setAttribute("class", data.e);
  	endVars = _getAllStyles(target, true);
  	target.setAttribute("class", startClassList);
  	for (p in endVars) {
  		if (endVars[p] !== startVars[p] && !transformRelated.test(p)) {
  			changingVars[p] = endVars[p];
  			if (!style[p] && style[p] !== "0") {
  				inlineToRemoveAtEnd[p] = 1;
  			}
  		}
  	}
  	cache.classPT = plugin._pt = new PropTween(plugin._pt, target, "className", 0, 0, _renderClassName, data, 0, -11);
  	if (style.cssText !== cssText) { //only apply if things change. Otherwise, in cases like a background-image that's pulled dynamically, it could cause a refresh. See https://gsap.com/forums/topic/20368-possible-gsap-bug-switching-classnames-in-chrome/.
  		style.cssText = cssText; //we recorded cssText before we swapped classes and ran _getAllStyles() because in cases when a className tween is overwritten, we remove all the related tweening properties from that class change (otherwise class-specific stuff can't override properties we've directly set on the target's style object due to specificity).
  	}
  	_parseTransform(target, true); //to clear the caching of transforms
  	data.css = new gsap.plugins.css();
  	data.css.init(target, changingVars, tween);
  	plugin._props.push(...data.css._props);
  	return 1;
  }
  */
}, nc = [1, 0, 0, 1, 0, 0], Pv = {}, Iv = function(a) {
  return a === "matrix(1, 0, 0, 1, 0, 0)" || a === "none" || !a;
}, Yp = function(a) {
  var r = Tn(a, Oe);
  return Iv(r) ? nc : r.substr(7).match(sv).map(Ue);
}, K0 = function(a, r) {
  var i = a._gsap || du(a), f = a.style, s = Yp(a), o, d, g, y;
  return i.svg && a.getAttribute("transform") ? (g = a.transform.baseVal.consolidate().matrix, s = [g.a, g.b, g.c, g.d, g.e, g.f], s.join(",") === "1,0,0,1,0,0" ? nc : s) : (s === nc && !a.offsetParent && a !== Or && !i.svg && (g = f.display, f.display = "block", o = a.parentNode, (!o || !a.offsetParent && !a.getBoundingClientRect().width) && (y = 1, d = a.nextElementSibling, Or.appendChild(a)), s = Yp(a), g ? f.display = g : Ri(a, "display"), y && (d ? o.insertBefore(a, d) : o ? o.appendChild(a) : Or.removeChild(a))), r && s.length > 6 ? [s[0], s[1], s[4], s[5], s[12], s[13]] : s);
}, v0 = function(a, r, i, f, s, o) {
  var d = a._gsap, g = s || K0(a, !0), y = d.xOrigin || 0, _ = d.yOrigin || 0, v = d.xOffset || 0, E = d.yOffset || 0, S = g[0], x = g[1], T = g[2], R = g[3], X = g[4], L = g[5], Z = r.split(" "), B = parseFloat(Z[0]) || 0, G = parseFloat(Z[1]) || 0, W, U, Q, F;
  i ? g !== nc && (U = S * R - x * T) && (Q = B * (R / U) + G * (-T / U) + (T * L - R * X) / U, F = B * (-x / U) + G * (S / U) - (S * L - x * X) / U, B = Q, G = F) : (W = $v(a), B = W.x + (~Z[0].indexOf("%") ? B / 100 * W.width : B), G = W.y + (~(Z[1] || Z[0]).indexOf("%") ? G / 100 * W.height : G)), f || f !== !1 && d.smooth ? (X = B - y, L = G - _, d.xOffset = v + (X * S + L * T) - X, d.yOffset = E + (X * x + L * R) - L) : d.xOffset = d.yOffset = 0, d.xOrigin = B, d.yOrigin = G, d.smooth = !!f, d.origin = r, d.originIsAbsolute = !!i, a.style[Il] = "0px 0px", o && (Ti(o, d, "xOrigin", y, B), Ti(o, d, "yOrigin", _, G), Ti(o, d, "xOffset", v, d.xOffset), Ti(o, d, "yOffset", E, d.yOffset)), a.setAttribute("data-svg-origin", B + " " + G);
}, ac = function(a, r) {
  var i = a._gsap || new Yv(a);
  if ("x" in i && !r && !i.uncache)
    return i;
  var f = a.style, s = i.scaleX < 0, o = "px", d = "deg", g = getComputedStyle(a), y = Tn(a, Il) || "0", _, v, E, S, x, T, R, X, L, Z, B, G, W, U, Q, F, K, dt, I, Ot, _t, mt, J, $, tt, ot, C, Bt, de, Ke, M, k;
  return _ = v = E = T = R = X = L = Z = B = 0, S = x = 1, i.svg = !!(a.getCTM && Wv(a)), g.translate && ((g.translate !== "none" || g.scale !== "none" || g.rotate !== "none") && (f[Oe] = (g.translate !== "none" ? "translate3d(" + (g.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (g.rotate !== "none" ? "rotate(" + g.rotate + ") " : "") + (g.scale !== "none" ? "scale(" + g.scale.split(" ").join(",") + ") " : "") + (g[Oe] !== "none" ? g[Oe] : "")), f.scale = f.rotate = f.translate = "none"), U = K0(a, i.svg), i.svg && (i.uncache ? (tt = a.getBBox(), y = i.xOrigin - tt.x + "px " + (i.yOrigin - tt.y) + "px", $ = "") : $ = !r && a.getAttribute("data-svg-origin"), v0(a, $ || y, !!$ || i.originIsAbsolute, i.smooth !== !1, U)), G = i.xOrigin || 0, W = i.yOrigin || 0, U !== nc && (dt = U[0], I = U[1], Ot = U[2], _t = U[3], _ = mt = U[4], v = J = U[5], U.length === 6 ? (S = Math.sqrt(dt * dt + I * I), x = Math.sqrt(_t * _t + Ot * Ot), T = dt || I ? dr(I, dt) * fu : 0, L = Ot || _t ? dr(Ot, _t) * fu + T : 0, L && (x *= Math.abs(Math.cos(L * Mr))), i.svg && (_ -= G - (G * dt + W * Ot), v -= W - (G * I + W * _t))) : (k = U[6], Ke = U[7], C = U[8], Bt = U[9], de = U[10], M = U[11], _ = U[12], v = U[13], E = U[14], Q = dr(k, de), R = Q * fu, Q && (F = Math.cos(-Q), K = Math.sin(-Q), $ = mt * F + C * K, tt = J * F + Bt * K, ot = k * F + de * K, C = mt * -K + C * F, Bt = J * -K + Bt * F, de = k * -K + de * F, M = Ke * -K + M * F, mt = $, J = tt, k = ot), Q = dr(-Ot, de), X = Q * fu, Q && (F = Math.cos(-Q), K = Math.sin(-Q), $ = dt * F - C * K, tt = I * F - Bt * K, ot = Ot * F - de * K, M = _t * K + M * F, dt = $, I = tt, Ot = ot), Q = dr(I, dt), T = Q * fu, Q && (F = Math.cos(Q), K = Math.sin(Q), $ = dt * F + I * K, tt = mt * F + J * K, I = I * F - dt * K, J = J * F - mt * K, dt = $, mt = tt), R && Math.abs(R) + Math.abs(T) > 359.9 && (R = T = 0, X = 180 - X), S = Ue(Math.sqrt(dt * dt + I * I + Ot * Ot)), x = Ue(Math.sqrt(J * J + k * k)), Q = dr(mt, J), L = Math.abs(Q) > 2e-4 ? Q * fu : 0, B = M ? 1 / (M < 0 ? -M : M) : 0), i.svg && ($ = a.getAttribute("transform"), i.forceCSS = a.setAttribute("transform", "") || !Iv(Tn(a, Oe)), $ && a.setAttribute("transform", $))), Math.abs(L) > 90 && Math.abs(L) < 270 && (s ? (S *= -1, L += T <= 0 ? 180 : -180, T += T <= 0 ? 180 : -180) : (x *= -1, L += L <= 0 ? 180 : -180)), r = r || i.uncache, i.x = _ - ((i.xPercent = _ && (!r && i.xPercent || (Math.round(a.offsetWidth / 2) === Math.round(-_) ? -50 : 0))) ? a.offsetWidth * i.xPercent / 100 : 0) + o, i.y = v - ((i.yPercent = v && (!r && i.yPercent || (Math.round(a.offsetHeight / 2) === Math.round(-v) ? -50 : 0))) ? a.offsetHeight * i.yPercent / 100 : 0) + o, i.z = E + o, i.scaleX = Ue(S), i.scaleY = Ue(x), i.rotation = Ue(T) + d, i.rotationX = Ue(R) + d, i.rotationY = Ue(X) + d, i.skewX = L + d, i.skewY = Z + d, i.transformPerspective = B + o, (i.zOrigin = parseFloat(y.split(" ")[2]) || !r && i.zOrigin || 0) && (f[Il] = ro(y)), i.xOffset = i.yOffset = 0, i.force3D = On.force3D, i.renderTransform = i.svg ? HS : Fv ? ty : US, i.uncache = 0, i;
}, ro = function(a) {
  return (a = a.split(" "))[0] + " " + a[1];
}, Id = function(a, r, i) {
  var f = El(r);
  return Ue(parseFloat(r) + parseFloat(wi(a, "x", i + "px", f))) + f;
}, US = function(a, r) {
  r.z = "0px", r.rotationY = r.rotationX = "0deg", r.force3D = 0, ty(a, r);
}, uu = "0deg", Cf = "0px", ru = ") ", ty = function(a, r) {
  var i = r || this, f = i.xPercent, s = i.yPercent, o = i.x, d = i.y, g = i.z, y = i.rotation, _ = i.rotationY, v = i.rotationX, E = i.skewX, S = i.skewY, x = i.scaleX, T = i.scaleY, R = i.transformPerspective, X = i.force3D, L = i.target, Z = i.zOrigin, B = "", G = X === "auto" && a && a !== 1 || X === !0;
  if (Z && (v !== uu || _ !== uu)) {
    var W = parseFloat(_) * Mr, U = Math.sin(W), Q = Math.cos(W), F;
    W = parseFloat(v) * Mr, F = Math.cos(W), o = Id(L, o, U * F * -Z), d = Id(L, d, -Math.sin(W) * -Z), g = Id(L, g, Q * F * -Z + Z);
  }
  R !== Cf && (B += "perspective(" + R + ru), (f || s) && (B += "translate(" + f + "%, " + s + "%) "), (G || o !== Cf || d !== Cf || g !== Cf) && (B += g !== Cf || G ? "translate3d(" + o + ", " + d + ", " + g + ") " : "translate(" + o + ", " + d + ru), y !== uu && (B += "rotate(" + y + ru), _ !== uu && (B += "rotateY(" + _ + ru), v !== uu && (B += "rotateX(" + v + ru), (E !== uu || S !== uu) && (B += "skew(" + E + ", " + S + ru), (x !== 1 || T !== 1) && (B += "scale(" + x + ", " + T + ru), L.style[Oe] = B || "translate(0, 0)";
}, HS = function(a, r) {
  var i = r || this, f = i.xPercent, s = i.yPercent, o = i.x, d = i.y, g = i.rotation, y = i.skewX, _ = i.skewY, v = i.scaleX, E = i.scaleY, S = i.target, x = i.xOrigin, T = i.yOrigin, R = i.xOffset, X = i.yOffset, L = i.forceCSS, Z = parseFloat(o), B = parseFloat(d), G, W, U, Q, F;
  g = parseFloat(g), y = parseFloat(y), _ = parseFloat(_), _ && (_ = parseFloat(_), y += _, g += _), g || y ? (g *= Mr, y *= Mr, G = Math.cos(g) * v, W = Math.sin(g) * v, U = Math.sin(g - y) * -E, Q = Math.cos(g - y) * E, y && (_ *= Mr, F = Math.tan(y - _), F = Math.sqrt(1 + F * F), U *= F, Q *= F, _ && (F = Math.tan(_), F = Math.sqrt(1 + F * F), G *= F, W *= F)), G = Ue(G), W = Ue(W), U = Ue(U), Q = Ue(Q)) : (G = v, Q = E, W = U = 0), (Z && !~(o + "").indexOf("px") || B && !~(d + "").indexOf("px")) && (Z = wi(S, "x", o, "px"), B = wi(S, "y", d, "px")), (x || T || R || X) && (Z = Ue(Z + x - (x * G + T * U) + R), B = Ue(B + T - (x * W + T * Q) + X)), (f || s) && (F = S.getBBox(), Z = Ue(Z + f / 100 * F.width), B = Ue(B + s / 100 * F.height)), F = "matrix(" + G + "," + W + "," + U + "," + Q + "," + Z + "," + B + ")", S.setAttribute("transform", F), L && (S.style[Oe] = F);
}, qS = function(a, r, i, f, s) {
  var o = 360, d = il(s), g = parseFloat(s) * (d && ~s.indexOf("rad") ? fu : 1), y = g - f, _ = f + y + "deg", v, E;
  return d && (v = s.split("_")[1], v === "short" && (y %= o, y !== y % (o / 2) && (y += y < 0 ? o : -o)), v === "cw" && y < 0 ? y = (y + o * Dp) % o - ~~(y / o) * o : v === "ccw" && y > 0 && (y = (y - o * Dp) % o - ~~(y / o) * o)), a._pt = E = new Pl(a._pt, r, i, f, y, vS), E.e = _, E.u = "deg", a._props.push(i), E;
}, Bp = function(a, r) {
  for (var i in r)
    a[i] = r[i];
  return a;
}, YS = function(a, r, i) {
  var f = Bp({}, i._gsap), s = "perspective,force3D,transformOrigin,svgOrigin", o = i.style, d, g, y, _, v, E, S, x;
  f.svg ? (y = i.getAttribute("transform"), i.setAttribute("transform", ""), o[Oe] = r, d = ac(i, 1), Ri(i, Oe), i.setAttribute("transform", y)) : (y = getComputedStyle(i)[Oe], o[Oe] = r, d = ac(i, 1), o[Oe] = y);
  for (g in Za)
    y = f[g], _ = d[g], y !== _ && s.indexOf(g) < 0 && (S = El(y), x = El(_), v = S !== x ? wi(i, g, y, x) : parseFloat(y), E = parseFloat(_), a._pt = new Pl(a._pt, d, g, v, E - v, g0), a._pt.u = x || 0, a._props.push(g));
  Bp(d, f);
};
Wl("padding,margin,Width,Radius", function(h, a) {
  var r = "Top", i = "Right", f = "Bottom", s = "Left", o = (a < 3 ? [r, i, f, s] : [r + s, r + i, f + i, f + s]).map(function(d) {
    return a < 2 ? h + d : "border" + d + h;
  });
  uo[a > 1 ? "border" + h : h] = function(d, g, y, _, v) {
    var E, S;
    if (arguments.length < 4)
      return E = o.map(function(x) {
        return La(d, x, y);
      }), S = E.join(" "), S.split(E[0]).length === 5 ? E[0] : S;
    E = (_ + "").split(" "), S = {}, o.forEach(function(x, T) {
      return S[x] = E[T] = E[T] || E[(T - 1) / 2 | 0];
    }), d.init(g, S, v);
  };
});
var ey = {
  name: "css",
  register: p0,
  targetTest: function(a) {
    return a.style && a.nodeType;
  },
  init: function(a, r, i, f, s) {
    var o = this._props, d = a.style, g = i.vars.startAt, y, _, v, E, S, x, T, R, X, L, Z, B, G, W, U, Q, F;
    Z0 || p0(), this.styles = this.styles || Jv(a), Q = this.styles.props, this.tween = i;
    for (T in r)
      if (T !== "autoRound" && (_ = r[T], !(yn[T] && Bv(T, r, i, f, a, s)))) {
        if (S = typeof _, x = uo[T], S === "function" && (_ = _.call(i, f, a, s), S = typeof _), S === "string" && ~_.indexOf("random(") && (_ = If(_)), x)
          x(this, a, T, _, i) && (U = 1);
        else if (T.substr(0, 2) === "--")
          y = (getComputedStyle(a).getPropertyValue(T) + "").trim(), _ += "", Ci.lastIndex = 0, Ci.test(y) || (R = El(y), X = El(_), X ? R !== X && (y = wi(a, T, y, X) + X) : R && (_ += R)), this.add(d, "setProperty", y, _, f, s, 0, 0, T), o.push(T), Q.push(T, 0, d[T]);
        else if (S !== "undefined") {
          if (g && T in g ? (y = typeof g[T] == "function" ? g[T].call(i, f, a, s) : g[T], il(y) && ~y.indexOf("random(") && (y = If(y)), El(y + "") || y === "auto" || (y += On.units[T] || El(La(a, T)) || ""), (y + "").charAt(1) === "=" && (y = La(a, T))) : y = La(a, T), E = parseFloat(y), L = S === "string" && _.charAt(1) === "=" && _.substr(0, 2), L && (_ = _.substr(2)), v = parseFloat(_), T in ga && (T === "autoAlpha" && (E === 1 && La(a, "visibility") === "hidden" && v && (E = 0), Q.push("visibility", 0, d.visibility), Ti(this, d, "visibility", E ? "inherit" : "hidden", v ? "inherit" : "hidden", !v)), T !== "scale" && T !== "transform" && (T = ga[T], ~T.indexOf(",") && (T = T.split(",")[0]))), Z = T in Za, Z) {
            if (this.styles.save(T), F = _, S === "string" && _.substring(0, 6) === "var(--") {
              if (_ = Tn(a, _.substring(4, _.indexOf(")"))), _.substring(0, 5) === "calc(") {
                var K = a.style.perspective;
                a.style.perspective = _, _ = Tn(a, "perspective"), K ? a.style.perspective = K : Ri(a, "perspective");
              }
              v = parseFloat(_);
            }
            if (B || (G = a._gsap, G.renderTransform && !r.parseTransform || ac(a, r.parseTransform), W = r.smoothOrigin !== !1 && G.smooth, B = this._pt = new Pl(this._pt, d, Oe, 0, 1, G.renderTransform, G, 0, -1), B.dep = 1), T === "scale")
              this._pt = new Pl(this._pt, G, "scaleY", G.scaleY, (L ? Tr(G.scaleY, L + v) : v) - G.scaleY || 0, g0), this._pt.u = 0, o.push("scaleY", T), T += "X";
            else if (T === "transformOrigin") {
              Q.push(Il, 0, d[Il]), _ = RS(_), G.svg ? v0(a, _, 0, W, 0, this) : (X = parseFloat(_.split(" ")[2]) || 0, X !== G.zOrigin && Ti(this, G, "zOrigin", G.zOrigin, X), Ti(this, d, T, ro(y), ro(_)));
              continue;
            } else if (T === "svgOrigin") {
              v0(a, _, 1, W, 0, this);
              continue;
            } else if (T in Pv) {
              qS(this, G, T, E, L ? Tr(E, L + _) : _);
              continue;
            } else if (T === "smoothOrigin") {
              Ti(this, G, "smooth", G.smooth, _);
              continue;
            } else if (T === "force3D") {
              G[T] = _;
              continue;
            } else if (T === "transform") {
              YS(this, _, a);
              continue;
            }
          } else T in d || (T = Ur(T) || T);
          if (Z || (v || v === 0) && (E || E === 0) && !pS.test(_) && T in d)
            R = (y + "").substr((E + "").length), v || (v = 0), X = El(_) || (T in On.units ? On.units[T] : R), R !== X && (E = wi(a, T, y, X)), this._pt = new Pl(this._pt, Z ? G : d, T, E, (L ? Tr(E, L + v) : v) - E, !Z && (X === "px" || T === "zIndex") && r.autoRound !== !1 ? ES : g0), this._pt.u = X || 0, Z && F !== _ ? (this._pt.b = y, this._pt.e = F, this._pt.r = bS) : R !== X && X !== "%" && (this._pt.b = y, this._pt.r = yS);
          else if (T in d)
            DS.call(this, a, T, y, L ? L + _ : _);
          else if (T in a)
            this.add(a, T, y || a[T], L ? L + _ : _, f, s);
          else if (T !== "parseTransform") {
            U0(T, _);
            continue;
          }
          Z || (T in d ? Q.push(T, 0, d[T]) : typeof a[T] == "function" ? Q.push(T, 2, a[T]()) : Q.push(T, 1, y || a[T])), o.push(T);
        }
      }
    U && jv(this);
  },
  render: function(a, r) {
    if (r.tween._time || !Q0())
      for (var i = r._pt; i; )
        i.r(a, i.d), i = i._next;
    else
      r.styles.revert();
  },
  get: La,
  aliases: ga,
  getSetter: function(a, r, i) {
    var f = ga[r];
    return f && f.indexOf(",") < 0 && (r = f), r in Za && r !== Il && (a._gsap.x || La(a, "x")) ? i && Np === i ? r === "scale" ? MS : OS : (Np = i || {}) && (r === "scale" ? zS : xS) : a.style && !D0(a.style[r]) ? SS : ~r.indexOf("-") ? TS : V0(a, r);
  },
  core: {
    _removeProperty: Ri,
    _getMatrix: K0
  }
};
tn.utils.checkPrefix = Ur;
tn.core.getStyleSaver = Jv;
(function(h, a, r, i) {
  var f = Wl(h + "," + a + "," + r, function(s) {
    Za[s] = 1;
  });
  Wl(a, function(s) {
    On.units[s] = "deg", Pv[s] = 1;
  }), ga[f[13]] = h + "," + a, Wl(i, function(s) {
    var o = s.split(":");
    ga[o[1]] = f[o[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
Wl("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(h) {
  On.units[h] = "px";
});
tn.registerPlugin(ey);
var bi = tn.registerPlugin(ey) || tn;
bi.core.Tween;
function BS(h, a) {
  for (var r = 0; r < a.length; r++) {
    var i = a[r];
    i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(h, i.key, i);
  }
}
function LS(h, a, r) {
  return a && BS(h.prototype, a), h;
}
var ml, ks, Fl, Oi, Mi, zr, ly, cu, xr, ny, Ga, Fn, ay, iy = function() {
  return ml || typeof window < "u" && (ml = window.gsap) && ml.registerPlugin && ml;
}, uy = 1, Er = [], qt = [], pa = [], Vf = Date.now, y0 = function(a, r) {
  return r;
}, XS = function() {
  var a = xr.core, r = a.bridge || {}, i = a._scrollers, f = a._proxies;
  i.push.apply(i, qt), f.push.apply(f, pa), qt = i, pa = f, y0 = function(o, d) {
    return r[o](d);
  };
}, Ai = function(a, r) {
  return ~pa.indexOf(a) && pa[pa.indexOf(a) + 1][r];
}, jf = function(a) {
  return !!~ny.indexOf(a);
}, Al = function(a, r, i, f, s) {
  return a.addEventListener(r, i, {
    passive: f !== !1,
    capture: !!s
  });
}, Cl = function(a, r, i, f) {
  return a.removeEventListener(r, i, !!f);
}, Ds = "scrollLeft", Rs = "scrollTop", b0 = function() {
  return Ga && Ga.isPressed || qt.cache++;
}, fo = function(a, r) {
  var i = function f(s) {
    if (s || s === 0) {
      uy && Fl.history.scrollRestoration !== "manual" && (Fl.history.scrollRestoration = "manual");
      var o = Ga && Ga.isPressed;
      s = f.v = Math.round(s) || (Ga && Ga.iOS ? 1 : 0), a(s), f.cacheID = qt.cache, o && y0("ss", s);
    } else (r || qt.cache !== f.cacheID || y0("ref")) && (f.cacheID = qt.cache, f.v = a());
    return f.v + f.offset;
  };
  return i.offset = 0, a && i;
}, wl = {
  s: Ds,
  p: "left",
  p2: "Left",
  os: "right",
  os2: "Right",
  d: "width",
  d2: "Width",
  a: "x",
  sc: fo(function(h) {
    return arguments.length ? Fl.scrollTo(h, Pe.sc()) : Fl.pageXOffset || Oi[Ds] || Mi[Ds] || zr[Ds] || 0;
  })
}, Pe = {
  s: Rs,
  p: "top",
  p2: "Top",
  os: "bottom",
  os2: "Bottom",
  d: "height",
  d2: "Height",
  a: "y",
  op: wl,
  sc: fo(function(h) {
    return arguments.length ? Fl.scrollTo(wl.sc(), h) : Fl.pageYOffset || Oi[Rs] || Mi[Rs] || zr[Rs] || 0;
  })
}, kl = function(a, r) {
  return (r && r._ctx && r._ctx.selector || ml.utils.toArray)(a)[0] || (typeof a == "string" && ml.config().nullTargetWarn !== !1 ? console.warn("Element not found:", a) : null);
}, GS = function(a, r) {
  for (var i = r.length; i--; )
    if (r[i] === a || r[i].contains(a))
      return !0;
  return !1;
}, Ui = function(a, r) {
  var i = r.s, f = r.sc;
  jf(a) && (a = Oi.scrollingElement || Mi);
  var s = qt.indexOf(a), o = f === Pe.sc ? 1 : 2;
  !~s && (s = qt.push(a) - 1), qt[s + o] || Al(a, "scroll", b0);
  var d = qt[s + o], g = d || (qt[s + o] = fo(Ai(a, i), !0) || (jf(a) ? f : fo(function(y) {
    return arguments.length ? a[i] = y : a[i];
  })));
  return g.target = a, d || (g.smooth = ml.getProperty(a, "scrollBehavior") === "smooth"), g;
}, E0 = function(a, r, i) {
  var f = a, s = a, o = Vf(), d = o, g = r || 50, y = Math.max(500, g * 3), _ = function(x, T) {
    var R = Vf();
    T || R - o > g ? (s = f, f = x, d = o, o = R) : i ? f += x : f = s + (x - s) / (R - d) * (o - d);
  }, v = function() {
    s = f = i ? 0 : f, d = o = 0;
  }, E = function(x) {
    var T = d, R = s, X = Vf();
    return (x || x === 0) && x !== f && _(x), o === d || X - d > y ? 0 : (f + (i ? R : -R)) / ((i ? X : o) - T) * 1e3;
  };
  return {
    update: _,
    reset: v,
    getVelocity: E
  };
}, Af = function(a, r) {
  return r && !a._gsapAllow && a.cancelable !== !1 && a.preventDefault(), a.changedTouches ? a.changedTouches[0] : a;
}, Lp = function(a) {
  var r = Math.max.apply(Math, a), i = Math.min.apply(Math, a);
  return Math.abs(r) >= Math.abs(i) ? r : i;
}, ry = function() {
  xr = ml.core.globals().ScrollTrigger, xr && xr.core && XS();
}, fy = function(a) {
  return ml = a || iy(), !ks && ml && typeof document < "u" && document.body && (Fl = window, Oi = document, Mi = Oi.documentElement, zr = Oi.body, ny = [Fl, Oi, Mi, zr], ml.utils.clamp, ay = ml.core.context || function() {
  }, cu = "onpointerenter" in zr ? "pointer" : "mouse", ly = He.isTouch = Fl.matchMedia && Fl.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in Fl || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0, Fn = He.eventTypes = ("ontouchstart" in Mi ? "touchstart,touchmove,touchcancel,touchend" : "onpointerdown" in Mi ? "pointerdown,pointermove,pointercancel,pointerup" : "mousedown,mousemove,mouseup,mouseup").split(","), setTimeout(function() {
    return uy = 0;
  }, 500), ks = 1), xr || ry(), ks;
};
wl.op = Pe;
qt.cache = 0;
var He = /* @__PURE__ */ (function() {
  function h(r) {
    this.init(r);
  }
  var a = h.prototype;
  return a.init = function(i) {
    ks || fy(ml) || console.warn("Please gsap.registerPlugin(Observer)"), xr || ry();
    var f = i.tolerance, s = i.dragMinimum, o = i.type, d = i.target, g = i.lineHeight, y = i.debounce, _ = i.preventDefault, v = i.onStop, E = i.onStopDelay, S = i.ignore, x = i.wheelSpeed, T = i.event, R = i.onDragStart, X = i.onDragEnd, L = i.onDrag, Z = i.onPress, B = i.onRelease, G = i.onRight, W = i.onLeft, U = i.onUp, Q = i.onDown, F = i.onChangeX, K = i.onChangeY, dt = i.onChange, I = i.onToggleX, Ot = i.onToggleY, _t = i.onHover, mt = i.onHoverEnd, J = i.onMove, $ = i.ignoreCheck, tt = i.isNormalizer, ot = i.onGestureStart, C = i.onGestureEnd, Bt = i.onWheel, de = i.onEnable, Ke = i.onDisable, M = i.onClick, k = i.scrollSpeed, at = i.capture, lt = i.allowClicks, vt = i.lockAxis, yt = i.onLockAxis;
    this.target = d = kl(d) || Mi, this.vars = i, S && (S = ml.utils.toArray(S)), f = f || 1e-9, s = s || 0, x = x || 1, k = k || 1, o = o || "wheel,touch,pointer", y = y !== !1, g || (g = parseFloat(Fl.getComputedStyle(zr).lineHeight) || 22);
    var Ct, nt, ct, Mt, me, De, _e, Y = this, At = 0, qe = 0, Hl = i.passive || !_ && i.passive !== !1, Kt = Ui(d, wl), ql = Ui(d, Pe), en = Kt(), Yl = ql(), Me = ~o.indexOf("touch") && !~o.indexOf("pointer") && Fn[0] === "pointerdown", ln = jf(d), ge = d.ownerDocument || Oi, Bl = [0, 0, 0], Re = [0, 0, 0], nn = 0, ya = function() {
      return nn = Vf();
    }, ze = function(ft, Nt) {
      return (Y.event = ft) && S && GS(ft.target, S) || Nt && Me && ft.pointerType !== "touch" || $ && $(ft, Nt);
    }, qi = function() {
      Y._vx.reset(), Y._vy.reset(), nt.pause(), v && v(Y);
    }, an = function() {
      var ft = Y.deltaX = Lp(Bl), Nt = Y.deltaY = Lp(Re), P = Math.abs(ft) >= f, St = Math.abs(Nt) >= f;
      dt && (P || St) && dt(Y, ft, Nt, Bl, Re), P && (G && Y.deltaX > 0 && G(Y), W && Y.deltaX < 0 && W(Y), F && F(Y), I && Y.deltaX < 0 != At < 0 && I(Y), At = Y.deltaX, Bl[0] = Bl[1] = Bl[2] = 0), St && (Q && Y.deltaY > 0 && Q(Y), U && Y.deltaY < 0 && U(Y), K && K(Y), Ot && Y.deltaY < 0 != qe < 0 && Ot(Y), qe = Y.deltaY, Re[0] = Re[1] = Re[2] = 0), (Mt || ct) && (J && J(Y), ct && (R && ct === 1 && R(Y), L && L(Y), ct = 0), Mt = !1), De && !(De = !1) && yt && yt(Y), me && (Bt(Y), me = !1), Ct = 0;
    }, $n = function(ft, Nt, P) {
      Bl[P] += ft, Re[P] += Nt, Y._vx.update(ft), Y._vy.update(Nt), y ? Ct || (Ct = requestAnimationFrame(an)) : an();
    }, Wn = function(ft, Nt) {
      vt && !_e && (Y.axis = _e = Math.abs(ft) > Math.abs(Nt) ? "x" : "y", De = !0), _e !== "y" && (Bl[2] += ft, Y._vx.update(ft, !0)), _e !== "x" && (Re[2] += Nt, Y._vy.update(Nt, !0)), y ? Ct || (Ct = requestAnimationFrame(an)) : an();
    }, Pn = function(ft) {
      if (!ze(ft, 1)) {
        ft = Af(ft, _);
        var Nt = ft.clientX, P = ft.clientY, St = Nt - Y.x, ht = P - Y.y, Tt = Y.isDragging;
        Y.x = Nt, Y.y = P, (Tt || (St || ht) && (Math.abs(Y.startX - Nt) >= s || Math.abs(Y.startY - P) >= s)) && (ct || (ct = Tt ? 2 : 1), Tt || (Y.isDragging = !0), Wn(St, ht));
      }
    }, ba = Y.onPress = function(bt) {
      ze(bt, 1) || bt && bt.button || (Y.axis = _e = null, nt.pause(), Y.isPressed = !0, bt = Af(bt), At = qe = 0, Y.startX = Y.x = bt.clientX, Y.startY = Y.y = bt.clientY, Y._vx.reset(), Y._vy.reset(), Al(tt ? d : ge, Fn[1], Pn, Hl, !0), Y.deltaX = Y.deltaY = 0, Z && Z(Y));
    }, gt = Y.onRelease = function(bt) {
      if (!ze(bt, 1)) {
        Cl(tt ? d : ge, Fn[1], Pn, !0);
        var ft = !isNaN(Y.y - Y.startY), Nt = Y.isDragging, P = Nt && (Math.abs(Y.x - Y.startX) > 3 || Math.abs(Y.y - Y.startY) > 3), St = Af(bt);
        !P && ft && (Y._vx.reset(), Y._vy.reset(), _ && lt && ml.delayedCall(0.08, function() {
          if (Vf() - nn > 300 && !bt.defaultPrevented) {
            if (bt.target.click)
              bt.target.click();
            else if (ge.createEvent) {
              var ht = ge.createEvent("MouseEvents");
              ht.initMouseEvent("click", !0, !0, Fl, 1, St.screenX, St.screenY, St.clientX, St.clientY, !1, !1, !1, !1, 0, null), bt.target.dispatchEvent(ht);
            }
          }
        })), Y.isDragging = Y.isGesturing = Y.isPressed = !1, v && Nt && !tt && nt.restart(!0), ct && an(), X && Nt && X(Y), B && B(Y, P);
      }
    }, Ea = function(ft) {
      return ft.touches && ft.touches.length > 1 && (Y.isGesturing = !0) && ot(ft, Y.isDragging);
    }, Ll = function() {
      return (Y.isGesturing = !1) || C(Y);
    }, Xl = function(ft) {
      if (!ze(ft)) {
        var Nt = Kt(), P = ql();
        $n((Nt - en) * k, (P - Yl) * k, 1), en = Nt, Yl = P, v && nt.restart(!0);
      }
    }, _l = function(ft) {
      if (!ze(ft)) {
        ft = Af(ft, _), Bt && (me = !0);
        var Nt = (ft.deltaMode === 1 ? g : ft.deltaMode === 2 ? Fl.innerHeight : 1) * x;
        $n(ft.deltaX * Nt, ft.deltaY * Nt, 0), v && !tt && nt.restart(!0);
      }
    }, Sa = function(ft) {
      if (!ze(ft)) {
        var Nt = ft.clientX, P = ft.clientY, St = Nt - Y.x, ht = P - Y.y;
        Y.x = Nt, Y.y = P, Mt = !0, v && nt.restart(!0), (St || ht) && Wn(St, ht);
      }
    }, Ta = function(ft) {
      Y.event = ft, _t(Y);
    }, Vn = function(ft) {
      Y.event = ft, mt(Y);
    }, Yi = function(ft) {
      return ze(ft) || Af(ft, _) && M(Y);
    };
    nt = Y._dc = ml.delayedCall(E || 0.25, qi).pause(), Y.deltaX = Y.deltaY = 0, Y._vx = E0(0, 50, !0), Y._vy = E0(0, 50, !0), Y.scrollX = Kt, Y.scrollY = ql, Y.isDragging = Y.isGesturing = Y.isPressed = !1, ay(this), Y.enable = function(bt) {
      return Y.isEnabled || (Al(ln ? ge : d, "scroll", b0), o.indexOf("scroll") >= 0 && Al(ln ? ge : d, "scroll", Xl, Hl, at), o.indexOf("wheel") >= 0 && Al(d, "wheel", _l, Hl, at), (o.indexOf("touch") >= 0 && ly || o.indexOf("pointer") >= 0) && (Al(d, Fn[0], ba, Hl, at), Al(ge, Fn[2], gt), Al(ge, Fn[3], gt), lt && Al(d, "click", ya, !0, !0), M && Al(d, "click", Yi), ot && Al(ge, "gesturestart", Ea), C && Al(ge, "gestureend", Ll), _t && Al(d, cu + "enter", Ta), mt && Al(d, cu + "leave", Vn), J && Al(d, cu + "move", Sa)), Y.isEnabled = !0, Y.isDragging = Y.isGesturing = Y.isPressed = Mt = ct = !1, Y._vx.reset(), Y._vy.reset(), en = Kt(), Yl = ql(), bt && bt.type && ba(bt), de && de(Y)), Y;
    }, Y.disable = function() {
      Y.isEnabled && (Er.filter(function(bt) {
        return bt !== Y && jf(bt.target);
      }).length || Cl(ln ? ge : d, "scroll", b0), Y.isPressed && (Y._vx.reset(), Y._vy.reset(), Cl(tt ? d : ge, Fn[1], Pn, !0)), Cl(ln ? ge : d, "scroll", Xl, at), Cl(d, "wheel", _l, at), Cl(d, Fn[0], ba, at), Cl(ge, Fn[2], gt), Cl(ge, Fn[3], gt), Cl(d, "click", ya, !0), Cl(d, "click", Yi), Cl(ge, "gesturestart", Ea), Cl(ge, "gestureend", Ll), Cl(d, cu + "enter", Ta), Cl(d, cu + "leave", Vn), Cl(d, cu + "move", Sa), Y.isEnabled = Y.isPressed = Y.isDragging = !1, Ke && Ke(Y));
    }, Y.kill = Y.revert = function() {
      Y.disable();
      var bt = Er.indexOf(Y);
      bt >= 0 && Er.splice(bt, 1), Ga === Y && (Ga = 0);
    }, Er.push(Y), tt && jf(d) && (Ga = Y), Y.enable(T);
  }, LS(h, [{
    key: "velocityX",
    get: function() {
      return this._vx.getVelocity();
    }
  }, {
    key: "velocityY",
    get: function() {
      return this._vy.getVelocity();
    }
  }]), h;
})();
He.version = "3.15.1";
He.create = function(h) {
  return new He(h);
};
He.register = fy;
He.getAll = function() {
  return Er.slice();
};
He.getById = function(h) {
  return Er.filter(function(a) {
    return a.vars.id === h;
  })[0];
};
iy() && ml.registerPlugin(He);
var ut, pr, Ht, ne, bn, It, J0, co, ic, Zf, Uf, ws, yl, _o, S0, Dl, Xp, Gp, vr, cy, t0, sy, Nl, T0, oy, hy, yi, O0, F0, Cr, $0, Ni, M0, e0, Us = 1, bl = Date.now, l0 = bl(), Gn = 0, Hf = 0, Vp = function(a, r, i) {
  var f = vn(a) && (a.substr(0, 6) === "clamp(" || a.indexOf("max") > -1);
  return i["_" + r + "Clamp"] = f, f ? a.substr(6, a.length - 7) : a;
}, jp = function(a, r) {
  return r && (!vn(a) || a.substr(0, 6) !== "clamp(") ? "clamp(" + a + ")" : a;
}, VS = function h() {
  return Hf && requestAnimationFrame(h);
}, Zp = function() {
  return _o = 1;
}, Qp = function() {
  return _o = 0;
}, da = function(a) {
  return a;
}, qf = function(a) {
  return Math.round(a * 1e5) / 1e5 || 0;
}, dy = function() {
  return typeof window < "u";
}, my = function() {
  return ut || dy() && (ut = window.gsap) && ut.registerPlugin && ut;
}, bu = function(a) {
  return !!~J0.indexOf(a);
}, gy = function(a) {
  return (a === "Height" ? $0 : Ht["inner" + a]) || bn["client" + a] || It["client" + a];
}, _y = function(a) {
  return Ai(a, "getBoundingClientRect") || (bu(a) ? function() {
    return Ws.width = Ht.innerWidth, Ws.height = $0, Ws;
  } : function() {
    return Xa(a);
  });
}, jS = function(a, r, i) {
  var f = i.d, s = i.d2, o = i.a;
  return (o = Ai(a, "getBoundingClientRect")) ? function() {
    return o()[f];
  } : function() {
    return (r ? gy(s) : a["client" + s]) || 0;
  };
}, ZS = function(a, r) {
  return !r || ~pa.indexOf(a) ? _y(a) : function() {
    return Ws;
  };
}, _a = function(a, r) {
  var i = r.s, f = r.d2, s = r.d, o = r.a;
  return Math.max(0, (i = "scroll" + f) && (o = Ai(a, i)) ? o() - _y(a)()[s] : bu(a) ? (bn[i] || It[i]) - gy(f) : a[i] - a["offset" + f]);
}, Hs = function(a, r) {
  for (var i = 0; i < vr.length; i += 3)
    (!r || ~r.indexOf(vr[i + 1])) && a(vr[i], vr[i + 1], vr[i + 2]);
}, vn = function(a) {
  return typeof a == "string";
}, Sl = function(a) {
  return typeof a == "function";
}, Yf = function(a) {
  return typeof a == "number";
}, su = function(a) {
  return typeof a == "object";
}, Nf = function(a, r, i) {
  return a && a.progress(r ? 0 : 1) && i && a.pause();
}, mr = function(a, r, i) {
  if (a.enabled) {
    var f = a._ctx ? a._ctx.add(function() {
      return r(a, i);
    }) : r(a, i);
    f && f.totalTime && (a.callbackAnimation = f);
  }
}, gr = Math.abs, py = "left", vy = "top", W0 = "right", P0 = "bottom", pu = "width", vu = "height", Qf = "Right", kf = "Left", Kf = "Top", Jf = "Bottom", Qe = "padding", Yn = "margin", Hr = "Width", I0 = "Height", We = "px", Bn = function(a) {
  return Ht.getComputedStyle(a.nodeType === Node.DOCUMENT_NODE ? a.scrollingElement : a);
}, QS = function(a) {
  var r = Bn(a).position;
  a.style.position = r === "absolute" || r === "fixed" ? r : "relative";
}, kp = function(a, r) {
  for (var i in r)
    i in a || (a[i] = r[i]);
  return a;
}, Xa = function(a, r) {
  var i = r && Bn(a)[S0] !== "matrix(1, 0, 0, 1, 0, 0)" && ut.to(a, {
    x: 0,
    y: 0,
    xPercent: 0,
    yPercent: 0,
    rotation: 0,
    rotationX: 0,
    rotationY: 0,
    scale: 1,
    skewX: 0,
    skewY: 0
  }).progress(1), f = a.getBoundingClientRect ? a.getBoundingClientRect() : a.scrollingElement.getBoundingClientRect();
  return i && i.progress(0).kill(), f;
}, so = function(a, r) {
  var i = r.d2;
  return a["offset" + i] || a["client" + i] || 0;
}, yy = function(a) {
  var r = [], i = a.labels, f = a.duration(), s;
  for (s in i)
    r.push(i[s] / f);
  return r;
}, kS = function(a) {
  return function(r) {
    return ut.utils.snap(yy(a), r);
  };
}, tm = function(a) {
  var r = ut.utils.snap(a), i = Array.isArray(a) && a.slice(0).sort(function(f, s) {
    return f - s;
  });
  return i ? function(f, s, o) {
    o === void 0 && (o = 1e-3);
    var d;
    if (!s)
      return r(f);
    if (s > 0) {
      for (f -= o, d = 0; d < i.length; d++)
        if (i[d] >= f)
          return i[d];
      return i[d - 1];
    } else
      for (d = i.length, f += o; d--; )
        if (i[d] <= f)
          return i[d];
    return i[0];
  } : function(f, s, o) {
    o === void 0 && (o = 1e-3);
    var d = r(f);
    return !s || Math.abs(d - f) < o || d - f < 0 == s < 0 ? d : r(s < 0 ? f - a : f + a);
  };
}, KS = function(a) {
  return function(r, i) {
    return tm(yy(a))(r, i.direction);
  };
}, qs = function(a, r, i, f) {
  return i.split(",").forEach(function(s) {
    return a(r, s, f);
  });
}, al = function(a, r, i, f, s) {
  return a.addEventListener(r, i, {
    passive: !f,
    capture: !!s
  });
}, nl = function(a, r, i, f) {
  return a.removeEventListener(r, i, !!f);
}, Ys = function(a, r, i) {
  i = i && i.wheelHandler, i && (a(r, "wheel", i), a(r, "touchmove", i));
}, Kp = {
  startColor: "green",
  endColor: "red",
  indent: 0,
  fontSize: "16px",
  fontWeight: "normal"
}, Bs = {
  toggleActions: "play",
  anticipatePin: 0
}, oo = {
  top: 0,
  left: 0,
  center: 0.5,
  bottom: 1,
  right: 1
}, Ks = function(a, r) {
  if (vn(a)) {
    var i = a.indexOf("="), f = ~i ? +(a.charAt(i - 1) + 1) * parseFloat(a.substr(i + 1)) : 0;
    ~i && (a.indexOf("%") > i && (f *= r / 100), a = a.substr(0, i - 1)), a = f + (a in oo ? oo[a] * r : ~a.indexOf("%") ? parseFloat(a) * r / 100 : parseFloat(a) || 0);
  }
  return a;
}, Ls = function(a, r, i, f, s, o, d, g) {
  var y = s.startColor, _ = s.endColor, v = s.fontSize, E = s.indent, S = s.fontWeight, x = ne.createElement("div"), T = bu(i) || Ai(i, "pinType") === "fixed", R = a.indexOf("scroller") !== -1, X = T ? It : i.tagName === "IFRAME" ? i.contentDocument.body : i, L = a.indexOf("start") !== -1, Z = L ? y : _, B = "border-color:" + Z + ";font-size:" + v + ";color:" + Z + ";font-weight:" + S + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
  return B += "position:" + ((R || g) && T ? "fixed;" : "absolute;"), (R || g || !T) && (B += (f === Pe ? W0 : P0) + ":" + (o + parseFloat(E)) + "px;"), d && (B += "box-sizing:border-box;text-align:left;width:" + d.offsetWidth + "px;"), x._isStart = L, x.setAttribute("class", "gsap-marker-" + a + (r ? " marker-" + r : "")), x.style.cssText = B, x.innerText = r || r === 0 ? a + "-" + r : a, X.children[0] ? X.insertBefore(x, X.children[0]) : X.appendChild(x), x._offset = x["offset" + f.op.d2], Js(x, 0, f, L), x;
}, Js = function(a, r, i, f) {
  var s = {
    display: "block"
  }, o = i[f ? "os2" : "p2"], d = i[f ? "p2" : "os2"];
  a._isFlipped = f, s[i.a + "Percent"] = f ? -100 : 0, s[i.a] = f ? "1px" : 0, s["border" + o + Hr] = 1, s["border" + d + Hr] = 0, s[i.p] = r + "px", ut.set(a, s);
}, Ut = [], z0 = {}, uc, Jp = function() {
  return bl() - Gn > 34 && (uc || (uc = requestAnimationFrame(Va)));
}, _r = function() {
  (!Nl || !Nl.isPressed || Nl.startX > It.clientWidth) && (qt.cache++, Nl ? uc || (uc = requestAnimationFrame(Va)) : Va(), Gn || Su("scrollStart"), Gn = bl());
}, n0 = function() {
  hy = Ht.innerWidth, oy = Ht.innerHeight;
}, Bf = function(a) {
  qt.cache++, (a === !0 || !yl && !sy && !ne.fullscreenElement && !ne.webkitFullscreenElement && (!T0 || hy !== Ht.innerWidth || Math.abs(Ht.innerHeight - oy) > Ht.innerHeight * 0.25)) && co.restart(!0);
}, Eu = {}, JS = [], by = function h() {
  return nl(Yt, "scrollEnd", h) || hu(!0);
}, Su = function(a) {
  return Eu[a] && Eu[a].map(function(r) {
    return r();
  }) || JS;
}, pn = [], Ey = function(a) {
  for (var r = 0; r < pn.length; r += 5)
    (!a || pn[r + 4] && pn[r + 4].query === a) && (pn[r].style.cssText = pn[r + 1], pn[r].getBBox && pn[r].setAttribute("transform", pn[r + 2] || ""), pn[r + 3].uncache = 1);
}, Sy = function() {
  qt.cache++, qt.forEach(function(a) {
    return Sl(a) && (a.rec = a());
  });
}, em = function(a, r) {
  var i;
  for (Dl = 0; Dl < Ut.length; Dl++)
    i = Ut[Dl], i && (!r || i._ctx === r) && (a ? i.kill(1) : i.revert(!0, !0));
  Ni = !0, r && Ey(r), r || Su("revert");
}, Ty = function(a, r) {
  qt.cache++, (r || !Rl) && qt.forEach(function(i) {
    return Sl(i) && i.cacheID++ && (i.rec = 0);
  }), vn(a) && (F0 = a, Ht.history.scrollRestoration !== a && (Ht.history.scrollRestoration = a));
}, Rl, yu = 0, Fp, FS = function() {
  if (Fp !== yu) {
    var a = Fp = yu;
    requestAnimationFrame(function() {
      return a === yu && hu(!0);
    });
  }
}, Oy = function() {
  It.appendChild(Cr), $0 = !Nl && Cr.offsetHeight || Ht.innerHeight, It.removeChild(Cr);
}, $p = function(a) {
  return ic(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(r) {
    return r.style.display = a ? "none" : "block";
  });
}, hu = function(a, r) {
  if (bn = ne.documentElement, It = ne.body, J0 = [Ht, ne, bn, It], Gn && !a && !Ni) {
    al(Yt, "scrollEnd", by);
    return;
  }
  Oy(), Rl = Yt.isRefreshing = !0, Ni || Sy();
  var i = Su("refreshInit");
  cy && Yt.sort(), r || em(), qt.forEach(function(f) {
    Sl(f) && (f.smooth && (f.target.style.scrollBehavior = "auto"), f(0));
  }), Ut.slice(0).forEach(function(f) {
    return f.refresh();
  }), Ni = !1, Ut.forEach(function(f) {
    if (f._subPinOffset && f.pin) {
      var s = f.vars.horizontal ? "offsetWidth" : "offsetHeight", o = f.pin[s];
      f.revert(!0, 1), f.adjustPinSpacing(f.pin[s] - o), f.refresh();
    }
  }), M0 = 1, $p(!0), Ut.forEach(function(f) {
    var s = _a(f.scroller, f._dir), o = f.vars.end === "max" || f._endClamp && f.end > s, d = f._startClamp && f.start >= s;
    (o || d) && f.setPositions(d ? s - 1 : f.start, o ? Math.max(d ? s : f.start + 1, s) : f.end, !0);
  }), $p(!1), M0 = 0, i.forEach(function(f) {
    return f && f.render && f.render(-1);
  }), qt.forEach(function(f) {
    Sl(f) && (f.smooth && requestAnimationFrame(function() {
      return f.target.style.scrollBehavior = "smooth";
    }), f.rec && f(f.rec));
  }), Ty(F0, 1), co.pause(), yu++, Rl = 2, Va(2), Ut.forEach(function(f) {
    return Sl(f.vars.onRefresh) && f.vars.onRefresh(f);
  }), Rl = Yt.isRefreshing = !1, Su("refresh");
}, x0 = 0, Fs = 1, Ff, Va = function(a) {
  if (a === 2 || !Rl && !Ni) {
    Yt.isUpdating = !0, Ff && Ff.update(0);
    var r = Ut.length, i = bl(), f = i - l0 >= 50, s = r && Ut[0].scroll();
    if (Fs = x0 > s ? -1 : 1, Rl || (x0 = s), f && (Gn && !_o && i - Gn > 200 && (Gn = 0, Su("scrollEnd")), Uf = l0, l0 = i), Fs < 0) {
      for (Dl = r; Dl-- > 0; )
        Ut[Dl] && Ut[Dl].update(0, f);
      Fs = 1;
    } else
      for (Dl = 0; Dl < r; Dl++)
        Ut[Dl] && Ut[Dl].update(0, f);
    Yt.isUpdating = !1;
  }
  uc = 0;
}, C0 = [py, vy, P0, W0, Yn + Jf, Yn + Qf, Yn + Kf, Yn + kf, "display", "flexShrink", "float", "zIndex", "gridColumnStart", "gridColumnEnd", "gridRowStart", "gridRowEnd", "gridArea", "justifySelf", "alignSelf", "placeSelf", "order"], $s = C0.concat([pu, vu, "boxSizing", "max" + Hr, "max" + I0, "position", Yn, Qe, Qe + Kf, Qe + Qf, Qe + Jf, Qe + kf]), $S = function(a, r, i) {
  Ar(i);
  var f = a._gsap;
  if (f.spacerIsNative)
    Ar(f.spacerState);
  else if (a._gsap.swappedIn) {
    var s = r.parentNode;
    s && (s.insertBefore(a, r), s.removeChild(r));
  }
  a._gsap.swappedIn = !1;
}, a0 = function(a, r, i, f) {
  if (!a._gsap.swappedIn) {
    for (var s = C0.length, o = r.style, d = a.style, g; s--; )
      g = C0[s], o[g] = i[g];
    o.position = i.position === "absolute" ? "absolute" : "relative", i.display === "inline" && (o.display = "inline-block"), d[P0] = d[W0] = "auto", o.flexBasis = i.flexBasis || "auto", o.overflow = "visible", o.boxSizing = "border-box", o[pu] = so(a, wl) + We, o[vu] = so(a, Pe) + We, o[Qe] = d[Yn] = d[vy] = d[py] = "0", Ar(f), d[pu] = d["max" + Hr] = i[pu], d[vu] = d["max" + I0] = i[vu], d[Qe] = i[Qe], a.parentNode !== r && (a.parentNode.insertBefore(r, a), r.appendChild(a)), a._gsap.swappedIn = !0;
  }
}, WS = /([A-Z])/g, Ar = function(a) {
  if (a) {
    var r = a.t.style, i = a.length, f = 0, s, o;
    for ((a.t._gsap || ut.core.getCache(a.t)).uncache = 1; f < i; f += 2)
      o = a[f + 1], s = a[f], o ? r[s] = o : r[s] && r.removeProperty(s.replace(WS, "-$1").toLowerCase());
  }
}, Xs = function(a) {
  for (var r = $s.length, i = a.style, f = [], s = 0; s < r; s++)
    f.push($s[s], i[$s[s]]);
  return f.t = a, f;
}, PS = function(a, r, i) {
  for (var f = [], s = a.length, o = i ? 8 : 0, d; o < s; o += 2)
    d = a[o], f.push(d, d in r ? r[d] : a[o + 1]);
  return f.t = a.t, f;
}, Ws = {
  left: 0,
  top: 0
}, Wp = function(a, r, i, f, s, o, d, g, y, _, v, E, S, x) {
  Sl(a) && (a = a(g)), vn(a) && a.substr(0, 3) === "max" && (a = E + (a.charAt(4) === "=" ? Ks("0" + a.substr(3), i) : 0));
  var T = S ? S.time() : 0, R, X, L;
  if (S && S.seek(0), isNaN(a) || (a = +a), Yf(a))
    S && (a = ut.utils.mapRange(S.scrollTrigger.start, S.scrollTrigger.end, 0, E, a)), d && Js(d, i, f, !0);
  else {
    Sl(r) && (r = r(g));
    var Z = (a || "0").split(" "), B, G, W, U;
    L = kl(r, g) || It, B = Xa(L) || {}, (!B || !B.left && !B.top) && Bn(L).display === "none" && (U = L.style.display, L.style.display = "block", B = Xa(L), U ? L.style.display = U : L.style.removeProperty("display")), G = Ks(Z[0], B[f.d]), W = Ks(Z[1] || "0", i), a = B[f.p] - y[f.p] - _ + G + s - W, d && Js(d, W, f, i - W < 20 || d._isStart && W > 20), i -= i - W;
  }
  if (x && (g[x] = a || -1e-3, a < 0 && (a = 0)), o) {
    var Q = a + i, F = o._isStart;
    R = "scroll" + f.d2, Js(o, Q, f, F && Q > 20 || !F && (v ? Math.max(It[R], bn[R]) : o.parentNode[R]) <= Q + 1), v && (y = Xa(d), v && (o.style[f.op.p] = y[f.op.p] - f.op.m - o._offset + We));
  }
  return S && L && (R = Xa(L), S.seek(E), X = Xa(L), S._caScrollDist = R[f.p] - X[f.p], a = a / S._caScrollDist * E), S && S.seek(T), S ? a : Math.round(a);
}, IS = /(webkit|moz|length|cssText|inset)/i, Pp = function(a, r, i, f) {
  if (a.parentNode !== r) {
    var s = a.style, o, d;
    if (r === It) {
      a._stOrig = s.cssText, d = Bn(a);
      for (o in d)
        !+o && !IS.test(o) && d[o] && typeof s[o] == "string" && o !== "0" && (s[o] = d[o]);
      s.top = i, s.left = f;
    } else
      s.cssText = a._stOrig;
    ut.core.getCache(a).uncache = 1, r.appendChild(a);
  }
}, My = function(a, r, i) {
  var f = r, s = f;
  return function(o) {
    var d = Math.round(a());
    return d !== f && d !== s && Math.abs(d - f) > 3 && Math.abs(d - s) > 3 && (o = d, i && i()), s = f, f = Math.round(o), f;
  };
}, Gs = function(a, r, i) {
  var f = {};
  f[r.p] = "+=" + i, ut.set(a, f);
}, Ip = function(a, r) {
  var i = Ui(a, r), f = "_scroll" + r.p2, s = function o(d, g, y, _, v) {
    var E = o.tween, S = g.onComplete, x = {};
    y = y || i();
    var T = My(i, y, function() {
      E.kill(), o.tween = 0;
    });
    return v = _ && v || 0, _ = _ || d - y, E && E.kill(), g[f] = d, g.inherit = !1, g.modifiers = x, x[f] = function() {
      return T(y + _ * E.ratio + v * E.ratio * E.ratio);
    }, g.onUpdate = function() {
      qt.cache++, o.tween && Va();
    }, g.onComplete = function() {
      o.tween = 0, S && S.call(E);
    }, E = o.tween = ut.to(a, g), E;
  };
  return a[f] = i, i.wheelHandler = function() {
    return s.tween && s.tween.kill() && (s.tween = 0);
  }, al(a, "wheel", i.wheelHandler), Yt.isTouch && al(a, "touchmove", i.wheelHandler), s;
}, Yt = /* @__PURE__ */ (function() {
  function h(r, i) {
    pr || h.register(ut) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), O0(this), this.init(r, i);
  }
  var a = h.prototype;
  return a.init = function(i, f) {
    if (this.progress = this.start = 0, this.vars && this.kill(!0, !0), !Hf) {
      this.update = this.refresh = this.kill = da;
      return;
    }
    i = kp(vn(i) || Yf(i) || i.nodeType ? {
      trigger: i
    } : i, Bs);
    var s = i, o = s.onUpdate, d = s.toggleClass, g = s.id, y = s.onToggle, _ = s.onRefresh, v = s.scrub, E = s.trigger, S = s.pin, x = s.pinSpacing, T = s.invalidateOnRefresh, R = s.anticipatePin, X = s.onScrubComplete, L = s.onSnapComplete, Z = s.once, B = s.snap, G = s.pinReparent, W = s.pinSpacer, U = s.containerAnimation, Q = s.fastScrollEnd, F = s.preventOverlaps, K = i.horizontal || i.containerAnimation && i.horizontal !== !1 ? wl : Pe, dt = !v && v !== 0, I = kl(i.scroller || Ht), Ot = ut.core.getCache(I), _t = bu(I), mt = ("pinType" in i ? i.pinType : Ai(I, "pinType") || _t && "fixed") === "fixed", J = [i.onEnter, i.onLeave, i.onEnterBack, i.onLeaveBack], $ = dt && i.toggleActions.split(" "), tt = "markers" in i ? i.markers : Bs.markers, ot = _t ? 0 : parseFloat(Bn(I)["border" + K.p2 + Hr]) || 0, C = this, Bt = i.onRefreshInit && function() {
      return i.onRefreshInit(C);
    }, de = jS(I, _t, K), Ke = ZS(I, _t), M = 0, k = 0, at = 0, lt = Ui(I, K), vt, yt, Ct, nt, ct, Mt, me, De, _e, Y, At, qe, Hl, Kt, ql, en, Yl, Me, ln, ge, Bl, Re, nn, ya, ze, qi, an, $n, Wn, Pn, ba, gt, Ea, Ll, Xl, _l, Sa, Ta, Vn;
    if (C._startClamp = C._endClamp = !1, C._dir = K, R *= 45, C.scroller = I, C.scroll = U ? U.time.bind(U) : lt, nt = lt(), Ni && lt.rec == null && (lt.rec = nt), C.vars = i, f = f || i.animation, "refreshPriority" in i && (cy = 1, i.refreshPriority === -9999 && (Ff = C)), Ot.tweenScroll = Ot.tweenScroll || {
      top: Ip(I, Pe),
      left: Ip(I, wl)
    }, C.tweenTo = vt = Ot.tweenScroll[K.p], C.scrubDuration = function(P) {
      Ea = Yf(P) && P, Ea ? gt ? gt.duration(P) : gt = ut.to(f, {
        ease: "expo",
        totalProgress: "+=0",
        inherit: !1,
        duration: Ea,
        paused: !0,
        onComplete: function() {
          return X && X(C);
        }
      }) : (gt && gt.progress(1).kill(), gt = 0);
    }, f && (f.vars.lazy = !1, f._initted && !C.isReverted || f.vars.immediateRender !== !1 && i.immediateRender !== !1 && f.duration() && f.render(0, !0, !0), C.animation = f.pause(), f.scrollTrigger = C, C.scrubDuration(v), Pn = 0, g || (g = f.vars.id)), B && ((!su(B) || B.push) && (B = {
      snapTo: B
    }), "scrollBehavior" in It.style && ut.set(_t ? [It, bn] : I, {
      scrollBehavior: "auto"
    }), qt.forEach(function(P) {
      return Sl(P) && P.target === (_t ? ne.scrollingElement || bn : I) && (P.smooth = !1);
    }), Ct = Sl(B.snapTo) ? B.snapTo : B.snapTo === "labels" ? kS(f) : B.snapTo === "labelsDirectional" ? KS(f) : B.directional !== !1 ? function(P, St) {
      return tm(B.snapTo)(P, bl() - k < 500 ? 0 : St.direction);
    } : ut.utils.snap(B.snapTo), Ll = B.duration || {
      min: 0.1,
      max: 2
    }, Ll = su(Ll) ? Zf(Ll.min, Ll.max) : Zf(Ll, Ll), Xl = ut.delayedCall(B.delay || Ea / 2 || 0.1, function() {
      var P = lt(), St = bl() - k < 500, ht = vt.tween;
      if ((St || Math.abs(C.getVelocity()) < 10) && !ht && !_o && M !== P) {
        var Tt = (P - Mt) / Kt, be = f && !dt ? f.totalProgress() : Tt, Dt = St ? 0 : (be - ba) / (bl() - Uf) * 1e3 || 0, ce = ut.utils.clamp(-Tt, 1 - Tt, gr(Dt / 2) * Dt / 0.185), pe = Tt + (B.inertia === !1 ? 0 : ce), ue, $t, Wt = B, un = Wt.onStart, se = Wt.onInterrupt, ul = Wt.onComplete;
        if (ue = Ct(pe, C), Yf(ue) || (ue = pe), $t = Math.max(0, Math.round(Mt + ue * Kt)), P <= me && P >= Mt && $t !== P) {
          if (ht && !ht._initted && ht.data <= gr($t - P))
            return;
          B.inertia === !1 && (ce = ue - Tt), vt($t, {
            duration: Ll(gr(Math.max(gr(pe - be), gr(ue - be)) * 0.185 / Dt / 0.05 || 0)),
            ease: B.ease || "power3",
            data: gr($t - P),
            // record the distance so that if another snap tween occurs (conflict) we can prioritize the closest snap.
            onInterrupt: function() {
              return Xl.restart(!0) && se && mr(C, se);
            },
            onComplete: function() {
              C.update(), M = lt(), f && !dt && (gt ? gt.resetTo("totalProgress", ue, f._tTime / f._tDur) : f.progress(ue)), Pn = ba = f && !dt ? f.totalProgress() : C.progress, L && L(C), ul && mr(C, ul);
            }
          }, P, ce * Kt, $t - P - ce * Kt), un && mr(C, un, vt.tween);
        }
      } else C.isActive && M !== P && Xl.restart(!0);
    }).pause()), g && (z0[g] = C), E = C.trigger = kl(E || S !== !0 && S), Vn = E && E._gsap && E._gsap.stRevert, Vn && (Vn = Vn(C)), S = S === !0 ? E : kl(S), vn(d) && (d = {
      targets: E,
      className: d
    }), S && (x === !1 || x === Yn || (x = !x && S.parentNode && S.parentNode.style && Bn(S.parentNode).display === "flex" ? !1 : Qe), C.pin = S, yt = ut.core.getCache(S), yt.spacer ? ql = yt.pinState : (W && (W = kl(W), W && !W.nodeType && (W = W.current || W.nativeElement), yt.spacerIsNative = !!W, W && (yt.spacerState = Xs(W))), yt.spacer = Me = W || ne.createElement("div"), Me.classList.add("pin-spacer"), g && Me.classList.add("pin-spacer-" + g), yt.pinState = ql = Xs(S)), i.force3D !== !1 && ut.set(S, {
      force3D: !0
    }), C.spacer = Me = yt.spacer, Wn = Bn(S), ya = Wn[x + K.os2], ge = ut.getProperty(S), Bl = ut.quickSetter(S, K.a, We), a0(S, Me, Wn), Yl = Xs(S)), tt) {
      qe = su(tt) ? kp(tt, Kp) : Kp, Y = Ls("scroller-start", g, I, K, qe, 0), At = Ls("scroller-end", g, I, K, qe, 0, Y), ln = Y["offset" + K.op.d2];
      var Yi = kl(Ai(I, "content") || I);
      De = this.markerStart = Ls("start", g, Yi, K, qe, ln, 0, U), _e = this.markerEnd = Ls("end", g, Yi, K, qe, ln, 0, U), U && (Ta = ut.quickSetter([De, _e], K.a, We)), !mt && !(pa.length && Ai(I, "fixedMarkers") === !0) && (QS(_t ? It : I), ut.set([Y, At], {
        force3D: !0
      }), qi = ut.quickSetter(Y, K.a, We), $n = ut.quickSetter(At, K.a, We));
    }
    if (U) {
      var bt = U.vars.onUpdate, ft = U.vars.onUpdateParams;
      U.eventCallback("onUpdate", function() {
        C.update(0, 0, 1), bt && bt.apply(U, ft || []);
      });
    }
    if (C.previous = function() {
      return Ut[Ut.indexOf(C) - 1];
    }, C.next = function() {
      return Ut[Ut.indexOf(C) + 1];
    }, C.revert = function(P, St) {
      if (!St)
        return C.kill(!0);
      var ht = P !== !1 || !C.enabled, Tt = yl;
      ht !== C.isReverted && (ht && (_l = Math.max(lt(), C.scroll.rec || 0), at = C.progress, Sa = f && f.progress()), De && [De, _e, Y, At].forEach(function(be) {
        return be.style.display = ht ? "none" : "block";
      }), ht && (yl = C, C.update(ht)), S && (!G || !C.isActive) && (ht ? $S(S, Me, ql) : a0(S, Me, Bn(S), ze)), ht || C.update(ht), yl = Tt, C.isReverted = ht);
    }, C.refresh = function(P, St, ht, Tt) {
      if (!((yl || !C.enabled) && !St)) {
        if (S && P && Gn) {
          al(h, "scrollEnd", by);
          return;
        }
        !Rl && Bt && Bt(C), yl = C, vt.tween && !ht && (vt.tween.kill(), vt.tween = 0), gt && gt.pause(), T && f && (f.revert({
          kill: !1
        }).invalidate(), f.getChildren ? f.getChildren(!0, !0, !1).forEach(function(ta) {
          return ta.vars.immediateRender && ta.render(0, !0, !0);
        }) : f.vars.immediateRender && f.render(0, !0, !0)), C.isReverted || C.revert(!0, !0), C._subPinOffset = !1;
        var be = de(), Dt = Ke(), ce = U ? U.duration() : _a(I, K), pe = Kt <= 0.01 || !Kt, ue = 0, $t = Tt || 0, Wt = su(ht) ? ht.end : i.end, un = i.endTrigger || E, se = su(ht) ? ht.start : i.start || (i.start === 0 || !E ? 0 : S ? "0 0" : "0 100%"), ul = C.pinnedContainer = i.pinnedContainer && kl(i.pinnedContainer, C), pl = E && Math.max(0, Ut.indexOf(C)) || 0, Je = pl, Ye, Fe, In, Qa, Be, xe, rn, fn, Le, Xe, rl, ka, Ou;
        for (tt && su(ht) && (ka = ut.getProperty(Y, K.p), Ou = ut.getProperty(At, K.p)); Je-- > 0; )
          xe = Ut[Je], xe.end || xe.refresh(0, 1) || (yl = C), rn = xe.pin, rn && (rn === E || rn === S || rn === ul) && !xe.isReverted && (Xe || (Xe = []), Xe.unshift(xe), xe.revert(!0, !0)), xe !== Ut[Je] && (pl--, Je--);
        for (Sl(se) && (se = se(C)), se = Vp(se, "start", C), Mt = Wp(se, E, be, K, lt(), De, Y, C, Dt, ot, mt, ce, U, C._startClamp && "_startClamp") || (S ? -1e-3 : 0), Sl(Wt) && (Wt = Wt(C)), vn(Wt) && !Wt.indexOf("+=") && (~Wt.indexOf(" ") ? Wt = (vn(se) ? se.split(" ")[0] : "") + Wt : (ue = Ks(Wt.substr(2), be), Wt = vn(se) ? se : (U ? ut.utils.mapRange(0, U.duration(), U.scrollTrigger.start, U.scrollTrigger.end, Mt) : Mt) + ue, un = E)), Wt = Vp(Wt, "end", C), me = Math.max(Mt, Wp(Wt || (un ? "100% 0" : ce), un, be, K, lt() + ue, _e, At, C, Dt, ot, mt, ce, U, C._endClamp && "_endClamp")) || -1e-3, ue = 0, Je = pl; Je--; )
          xe = Ut[Je] || {}, rn = xe.pin, rn && xe.start - xe._pinPush <= Mt && !U && xe.end > 0 && (Ye = xe.end - (C._startClamp ? Math.max(0, xe.start) : xe.start), (rn === E && xe.start - xe._pinPush < Mt || rn === ul) && isNaN(se) && (ue += Ye * (1 - xe.progress)), rn === S && ($t += Ye));
        if (Mt += ue, me += ue, C._startClamp && (C._startClamp += ue), C._endClamp && !Rl && (C._endClamp = me || -1e-3, me = Math.min(me, _a(I, K))), Kt = me - Mt || (Mt -= 0.01) && 1e-3, pe && (at = ut.utils.clamp(0, 1, ut.utils.normalize(Mt, me, _l))), C._pinPush = $t, De && ue && (Ye = {}, Ye[K.a] = "+=" + ue, ul && (Ye[K.p] = "-=" + lt()), ut.set([De, _e], Ye)), S && !(M0 && C.end >= _a(I, K)))
          Ye = Bn(S), Qa = K === Pe, In = lt(), Re = parseFloat(ge(K.a)) + $t, !ce && me > 1 && (rl = (_t ? ne.scrollingElement || bn : I).style, rl = {
            style: rl,
            value: rl["overflow" + K.a.toUpperCase()]
          }, _t && Bn(It)["overflow" + K.a.toUpperCase()] !== "scroll" && (rl.style["overflow" + K.a.toUpperCase()] = "scroll")), a0(S, Me, Ye), Yl = Xs(S), Fe = Xa(S, !0), fn = mt && Ui(I, Qa ? wl : Pe)(), x ? (ze = [x + K.os2, Kt + $t + We], ze.t = Me, Je = x === Qe ? so(S, K) + Kt + $t : 0, Je && (ze.push(K.d, Je + We), Me.style.flexBasis !== "auto" && (Me.style.flexBasis = Je + We)), Ar(ze), ul && Ut.forEach(function(ta) {
            ta.pin === ul && ta.vars.pinSpacing !== !1 && (ta._subPinOffset = !0);
          }), mt && lt(_l)) : (Je = so(S, K), Je && Me.style.flexBasis !== "auto" && (Me.style.flexBasis = Je + We)), mt && (Be = {
            top: Fe.top + (Qa ? In - Mt : fn) + We,
            left: Fe.left + (Qa ? fn : In - Mt) + We,
            boxSizing: "border-box",
            position: "fixed"
          }, Be[pu] = Be["max" + Hr] = Math.ceil(Fe.width) + We, Be[vu] = Be["max" + I0] = Math.ceil(Fe.height) + We, Be[Yn] = Be[Yn + Kf] = Be[Yn + Qf] = Be[Yn + Jf] = Be[Yn + kf] = "0", Be[Qe] = Ye[Qe], Be[Qe + Kf] = Ye[Qe + Kf], Be[Qe + Qf] = Ye[Qe + Qf], Be[Qe + Jf] = Ye[Qe + Jf], Be[Qe + kf] = Ye[Qe + kf], en = PS(ql, Be, G), Rl && lt(0)), f ? (Le = f._initted, t0(1), f.render(f.duration(), !0, !0), nn = ge(K.a) - Re + Kt + $t, an = Math.abs(Kt - nn) > 1, mt && an && en.splice(en.length - 2, 2), f.render(0, !0, !0), Le || f.invalidate(!0), f.parent || f.totalTime(f.totalTime()), t0(0)) : nn = Kt, rl && (rl.value ? rl.style["overflow" + K.a.toUpperCase()] = rl.value : rl.style.removeProperty("overflow-" + K.a));
        else if (E && lt() && !U)
          for (Fe = E.parentNode; Fe && Fe !== It; )
            Fe._pinOffset && (Mt -= Fe._pinOffset, me -= Fe._pinOffset), Fe = Fe.parentNode;
        Xe && Xe.forEach(function(ta) {
          return ta.revert(!1, !0);
        }), C.start = Mt, C.end = me, nt = ct = Rl ? _l : lt(), !U && !Rl && !Ni && (nt < _l && lt(_l), C.scroll.rec = 0), C.revert(!1, !0), k = bl(), Xl && (M = -1, Xl.restart(!0)), yl = 0, f && dt && (f._initted || Sa) && f.progress() !== Sa && f.progress(Sa || 0, !0).render(f.time(), !0, !0), (pe || at !== C.progress || U || T || f && !f._initted) && (f && !dt && (f._initted || at || f.vars.immediateRender !== !1) && f.totalProgress(U && Mt < -1e-3 && !at ? ut.utils.normalize(Mt, me, 0) : at, !0), C.progress = pe || (nt - Mt) / Kt === at ? 0 : at), S && x && (Me._pinOffset = Math.round(C.progress * nn)), gt && gt.invalidate(), isNaN(ka) || (ka -= ut.getProperty(Y, K.p), Ou -= ut.getProperty(At, K.p), Gs(Y, K, ka), Gs(De, K, ka - (Tt || 0)), Gs(At, K, Ou), Gs(_e, K, Ou - (Tt || 0))), pe && !Rl && C.update(), _ && !Rl && !Hl && (Hl = !0, _(C), Hl = !1);
      }
    }, C.getVelocity = function() {
      return (lt() - ct) / (bl() - Uf) * 1e3 || 0;
    }, C.endAnimation = function() {
      Nf(C.callbackAnimation), f && (gt ? gt.progress(1) : f.paused() ? dt || Nf(f, C.direction < 0, 1) : Nf(f, f.reversed()));
    }, C.labelToScroll = function(P) {
      return f && f.labels && (Mt || C.refresh() || Mt) + f.labels[P] / f.duration() * Kt || 0;
    }, C.getTrailing = function(P) {
      var St = Ut.indexOf(C), ht = C.direction > 0 ? Ut.slice(0, St).reverse() : Ut.slice(St + 1);
      return (vn(P) ? ht.filter(function(Tt) {
        return Tt.vars.preventOverlaps === P;
      }) : ht).filter(function(Tt) {
        return C.direction > 0 ? Tt.end <= Mt : Tt.start >= me;
      });
    }, C.update = function(P, St, ht) {
      if (!(U && !ht && !P)) {
        var Tt = Rl === !0 ? _l : C.scroll(), be = P ? 0 : (Tt - Mt) / Kt, Dt = be < 0 ? 0 : be > 1 ? 1 : be || 0, ce = C.progress, pe, ue, $t, Wt, un, se, ul, pl;
        if (St && (ct = nt, nt = U ? lt() : Tt, B && (ba = Pn, Pn = f && !dt ? f.totalProgress() : Dt)), R && S && !yl && !Us && Gn && (!Dt && Mt < Tt + (Tt - ct) / (bl() - Uf) * R ? Dt = 1e-4 : Dt === 1 && me > Tt + (Tt - ct) / (bl() - Uf) * R && (Dt = 0.9999)), Dt !== ce && C.enabled) {
          if (pe = C.isActive = !!Dt && Dt < 1, ue = !!ce && ce < 1, se = pe !== ue, un = se || !!Dt != !!ce, C.direction = Dt > ce ? 1 : -1, C.progress = Dt, un && !yl && ($t = Dt && !ce ? 0 : Dt === 1 ? 1 : ce === 1 ? 2 : 3, dt && (Wt = !se && $[$t + 1] !== "none" && $[$t + 1] || $[$t], pl = f && (Wt === "complete" || Wt === "reset" || Wt in f))), F && (se || pl) && (pl || v || !f) && (Sl(F) ? F(C) : C.getTrailing(F).forEach(function(In) {
            return In.endAnimation();
          })), dt || (gt && !yl && !Us ? (gt._dp._time - gt._start !== gt._time && gt.render(gt._dp._time - gt._start), gt.resetTo ? gt.resetTo("totalProgress", Dt, f._tTime / f._tDur) : (gt.vars.totalProgress = Dt, gt.invalidate().restart())) : f && f.totalProgress(Dt, !!(yl && (k || P)))), S) {
            if (P && x && (Me.style[x + K.os2] = ya), !mt)
              Bl(qf(Re + nn * Dt));
            else if (un) {
              if (ul = !P && Dt > ce && me + 1 > Tt && Tt + 1 >= _a(I, K), G)
                if (!P && (pe || ul)) {
                  var Je = Xa(S, !0), Ye = Tt - Mt;
                  Pp(S, It, Je.top + (K === Pe ? Ye : 0) + We, Je.left + (K === Pe ? 0 : Ye) + We);
                } else
                  Pp(S, Me);
              Ar(pe || ul ? en : Yl), an && Dt < 1 && pe || Bl(Re + (Dt === 1 && !ul ? nn : 0));
            }
          }
          B && !vt.tween && !yl && !Us && Xl.restart(!0), d && (se || Z && Dt && (Dt < 1 || !e0)) && ic(d.targets).forEach(function(In) {
            return In.classList[pe || Z ? "add" : "remove"](d.className);
          }), o && !dt && !P && o(C), un && !yl ? (dt && (pl && (Wt === "complete" ? f.pause().totalProgress(1) : Wt === "reset" ? f.restart(!0).pause() : Wt === "restart" ? f.restart(!0) : f[Wt]()), o && o(C)), (se || !e0) && (y && se && mr(C, y), J[$t] && mr(C, J[$t]), Z && (Dt === 1 ? C.kill(!1, 1) : J[$t] = 0), se || ($t = Dt === 1 ? 1 : 3, J[$t] && mr(C, J[$t]))), Q && !pe && Math.abs(C.getVelocity()) > (Yf(Q) ? Q : 2500) && (Nf(C.callbackAnimation), gt ? gt.progress(1) : Nf(f, Wt === "reverse" ? 1 : !Dt, 1))) : dt && o && !yl && o(C);
        }
        if ($n) {
          var Fe = U ? Tt / U.duration() * (U._caScrollDist || 0) : Tt;
          qi(Fe + (Y._isFlipped ? 1 : 0)), $n(Fe);
        }
        Ta && Ta(-Tt / U.duration() * (U._caScrollDist || 0));
      }
    }, C.enable = function(P, St) {
      C.enabled || (C.enabled = !0, al(I, "resize", Bf), _t || al(I, "scroll", _r), Bt && al(h, "refreshInit", Bt), P !== !1 && (C.progress = at = 0, nt = ct = M = lt()), St !== !1 && C.refresh());
    }, C.getTween = function(P) {
      return P && vt ? vt.tween : gt;
    }, C.setPositions = function(P, St, ht, Tt) {
      if (U) {
        var be = U.scrollTrigger, Dt = U.duration(), ce = be.end - be.start;
        P = be.start + ce * P / Dt, St = be.start + ce * St / Dt;
      }
      C.refresh(!1, !1, {
        start: jp(P, ht && !!C._startClamp),
        end: jp(St, ht && !!C._endClamp)
      }, Tt), C.update();
    }, C.adjustPinSpacing = function(P) {
      if (ze && P) {
        var St = ze.indexOf(K.d) + 1;
        ze[St] = parseFloat(ze[St]) + P + We, ze[1] = parseFloat(ze[1]) + P + We, Ar(ze);
      }
    }, C.disable = function(P, St) {
      if (P !== !1 && C.revert(!0, !0), C.enabled && (C.enabled = C.isActive = !1, St || gt && gt.pause(), _l = 0, yt && (yt.uncache = 1), Bt && nl(h, "refreshInit", Bt), Xl && (Xl.pause(), vt.tween && vt.tween.kill() && (vt.tween = 0)), !_t)) {
        for (var ht = Ut.length; ht--; )
          if (Ut[ht].scroller === I && Ut[ht] !== C)
            return;
        nl(I, "resize", Bf), _t || nl(I, "scroll", _r);
      }
    }, C.kill = function(P, St) {
      C.disable(P, St), gt && !St && gt.kill(), g && delete z0[g];
      var ht = Ut.indexOf(C);
      ht >= 0 && Ut.splice(ht, 1), ht === Dl && Fs > 0 && Dl--, ht = 0, Ut.forEach(function(Tt) {
        return Tt.scroller === C.scroller && (ht = 1);
      }), ht || Rl || Ni || (C.scroll.rec = 0), f && (f.scrollTrigger = null, P && f.revert({
        kill: !1
      }), St || f.kill()), De && [De, _e, Y, At].forEach(function(Tt) {
        return Tt.parentNode && Tt.parentNode.removeChild(Tt);
      }), Ff === C && (Ff = 0), S && (yt && (yt.uncache = 1), ht = 0, Ut.forEach(function(Tt) {
        return Tt.pin === S && ht++;
      }), ht || (yt.spacer = 0)), i.onKill && i.onKill(C);
    }, Ut.push(C), C.enable(!1, !1), Vn && Vn(C), f && f.add && !Kt) {
      var Nt = C.update;
      C.update = function() {
        C.update = Nt, qt.cache++, Mt || me || C.refresh();
      }, ut.delayedCall(0.01, C.update), Kt = 0.01, Mt = me = 0;
    } else
      C.refresh();
    S && FS();
  }, h.register = function(i) {
    return pr || (ut = i || my(), dy() && window.document && h.enable(), pr = Hf), pr;
  }, h.defaults = function(i) {
    if (i)
      for (var f in i)
        Bs[f] = i[f];
    return Bs;
  }, h.disable = function(i, f) {
    Hf = 0, Ut.forEach(function(o) {
      return o[f ? "kill" : "disable"](i);
    }), nl(Ht, "wheel", _r), nl(ne, "scroll", _r), clearInterval(ws), nl(ne, "touchcancel", da), nl(It, "touchstart", da), qs(nl, ne, "pointerdown,touchstart,mousedown", Zp), qs(nl, ne, "pointerup,touchend,mouseup", Qp), co.kill(), Hs(nl);
    for (var s = 0; s < qt.length; s += 3)
      Ys(nl, qt[s], qt[s + 1]), Ys(nl, qt[s], qt[s + 2]);
  }, h.enable = function() {
    if (Ht = window, ne = document, bn = ne.documentElement, It = ne.body, ut) {
      if (ic = ut.utils.toArray, Zf = ut.utils.clamp, O0 = ut.core.context || da, t0 = ut.core.suppressOverwrites || da, F0 = Ht.history.scrollRestoration || "auto", x0 = Ht.pageYOffset || 0, ut.core.globals("ScrollTrigger", h), It) {
        Hf = 1, Cr = document.createElement("div"), Cr.style.height = "100vh", Cr.style.position = "absolute", Oy(), VS(), He.register(ut), h.isTouch = He.isTouch, yi = He.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), T0 = He.isTouch === 1, al(Ht, "wheel", _r), J0 = [Ht, ne, bn, It], ut.matchMedia ? (h.matchMedia = function(_) {
          var v = ut.matchMedia(), E;
          for (E in _)
            v.add(E, _[E]);
          return v;
        }, ut.addEventListener("matchMediaInit", function() {
          Sy(), em();
        }), ut.addEventListener("matchMediaRevert", function() {
          return Ey();
        }), ut.addEventListener("matchMedia", function() {
          hu(0, 1), Su("matchMedia");
        }), ut.matchMedia().add("(orientation: portrait)", function() {
          return n0(), n0;
        })) : console.warn("Requires GSAP 3.11.0 or later"), n0(), al(ne, "scroll", _r);
        var i = It.hasAttribute("style"), f = It.style, s = f.borderTopStyle, o = ut.core.Animation.prototype, d, g;
        for (o.revert || Object.defineProperty(o, "revert", {
          value: function() {
            return this.time(-0.01, !0);
          }
        }), f.borderTopStyle = "solid", d = Xa(It), Pe.m = Math.round(d.top + Pe.sc()) || 0, wl.m = Math.round(d.left + wl.sc()) || 0, s ? f.borderTopStyle = s : f.removeProperty("border-top-style"), i || (It.setAttribute("style", ""), It.removeAttribute("style")), ws = setInterval(Jp, 250), ut.delayedCall(0.5, function() {
          return Us = 0;
        }), al(ne, "touchcancel", da), al(It, "touchstart", da), qs(al, ne, "pointerdown,touchstart,mousedown", Zp), qs(al, ne, "pointerup,touchend,mouseup", Qp), S0 = ut.utils.checkPrefix("transform"), $s.push(S0), pr = bl(), co = ut.delayedCall(0.2, hu).pause(), vr = [ne, "visibilitychange", function() {
          var _ = Ht.innerWidth, v = Ht.innerHeight;
          ne.hidden ? (Xp = _, Gp = v) : (Xp !== _ || Gp !== v) && Bf();
        }, ne, "DOMContentLoaded", hu, Ht, "load", hu, Ht, "resize", Bf], Hs(al), Ut.forEach(function(_) {
          return _.enable(0, 1);
        }), g = 0; g < qt.length; g += 3)
          Ys(nl, qt[g], qt[g + 1]), Ys(nl, qt[g], qt[g + 2]);
      } else if (ne) {
        var y = function _() {
          h.enable(), ne.removeEventListener("DOMContentLoaded", _);
        };
        ne.addEventListener("DOMContentLoaded", y);
      }
    }
  }, h.config = function(i) {
    "limitCallbacks" in i && (e0 = !!i.limitCallbacks);
    var f = i.syncInterval;
    f && clearInterval(ws) || (ws = f) && setInterval(Jp, f), "ignoreMobileResize" in i && (T0 = h.isTouch === 1 && i.ignoreMobileResize), "autoRefreshEvents" in i && (Hs(nl) || Hs(al, i.autoRefreshEvents || "none"), sy = (i.autoRefreshEvents + "").indexOf("resize") === -1);
  }, h.scrollerProxy = function(i, f) {
    var s = kl(i), o = qt.indexOf(s), d = bu(s);
    ~o && qt.splice(o, d ? 6 : 2), f && (d ? pa.unshift(Ht, f, It, f, bn, f) : pa.unshift(s, f));
  }, h.clearMatchMedia = function(i) {
    Ut.forEach(function(f) {
      return f._ctx && f._ctx.query === i && f._ctx.kill(!0, !0);
    });
  }, h.isInViewport = function(i, f, s) {
    var o = (vn(i) ? kl(i) : i).getBoundingClientRect(), d = o[s ? pu : vu] * f || 0;
    return s ? o.right - d > 0 && o.left + d < Ht.innerWidth : o.bottom - d > 0 && o.top + d < Ht.innerHeight;
  }, h.positionInViewport = function(i, f, s) {
    vn(i) && (i = kl(i));
    var o = i.getBoundingClientRect(), d = o[s ? pu : vu], g = f == null ? d / 2 : f in oo ? oo[f] * d : ~f.indexOf("%") ? parseFloat(f) * d / 100 : parseFloat(f) || 0;
    return s ? (o.left + g) / Ht.innerWidth : (o.top + g) / Ht.innerHeight;
  }, h.killAll = function(i) {
    if (Ut.slice(0).forEach(function(s) {
      return s.vars.id !== "ScrollSmoother" && s.kill();
    }), i !== !0) {
      var f = Eu.killAll || [];
      Eu = {}, f.forEach(function(s) {
        return s();
      });
    }
  }, h;
})();
Yt.version = "3.15.1";
Yt.saveStyles = function(h) {
  return h ? ic(h).forEach(function(a) {
    if (a && a.style) {
      var r = pn.indexOf(a);
      r >= 0 && pn.splice(r, 5), pn.push(a, a.style.cssText, a.getBBox && a.getAttribute("transform"), ut.core.getCache(a), O0());
    }
  }) : pn;
};
Yt.revert = function(h, a) {
  return em(!h, a);
};
Yt.create = function(h, a) {
  return new Yt(h, a);
};
Yt.refresh = function(h) {
  return h ? Bf(!0) : (pr || Yt.register()) && hu(!0);
};
Yt.update = function(h) {
  return ++qt.cache && Va(h === !0 ? 2 : 0);
};
Yt.clearScrollMemory = Ty;
Yt.maxScroll = function(h, a) {
  return _a(h, a ? wl : Pe);
};
Yt.getScrollFunc = function(h, a) {
  return Ui(kl(h), a ? wl : Pe);
};
Yt.getById = function(h) {
  return z0[h];
};
Yt.getAll = function() {
  return Ut.filter(function(h) {
    return h.vars.id !== "ScrollSmoother";
  });
};
Yt.isScrolling = function() {
  return !!Gn;
};
Yt.snapDirectional = tm;
Yt.addEventListener = function(h, a) {
  var r = Eu[h] || (Eu[h] = []);
  ~r.indexOf(a) || r.push(a);
};
Yt.removeEventListener = function(h, a) {
  var r = Eu[h], i = r && r.indexOf(a);
  i >= 0 && r.splice(i, 1);
};
Yt.batch = function(h, a) {
  var r = [], i = {}, f = a.interval || 0.016, s = a.batchMax || 1e9, o = function(y, _) {
    var v = [], E = [], S = ut.delayedCall(f, function() {
      _(v, E), v = [], E = [];
    }).pause();
    return function(x) {
      v.length || S.restart(!0), v.push(x.trigger), E.push(x), s <= v.length && S.progress(1);
    };
  }, d;
  for (d in a)
    i[d] = d.substr(0, 2) === "on" && Sl(a[d]) && d !== "onRefreshInit" ? o(d, a[d]) : a[d];
  return Sl(s) && (s = s(), al(Yt, "refresh", function() {
    return s = a.batchMax();
  })), ic(h).forEach(function(g) {
    var y = {};
    for (d in i)
      y[d] = i[d];
    y.trigger = g, r.push(Yt.create(y));
  }), r;
};
var tv = function(a, r, i, f) {
  return r > f ? a(f) : r < 0 && a(0), i > f ? (f - r) / (i - r) : i < 0 ? r / (r - i) : 1;
}, i0 = function h(a, r) {
  r === !0 ? a.style.removeProperty("touch-action") : a.style.touchAction = r === !0 ? "auto" : r ? "pan-" + r + (He.isTouch ? " pinch-zoom" : "") : "none", a === bn && h(It, r);
}, Vs = {
  auto: 1,
  scroll: 1
}, t3 = function(a) {
  var r = a.event, i = a.target, f = a.axis, s = (r.changedTouches ? r.changedTouches[0] : r).target, o = s._gsap || ut.core.getCache(s), d = bl(), g;
  if (!o._isScrollT || d - o._isScrollT > 2e3) {
    for (; s && s !== It && (s.scrollHeight <= s.clientHeight && s.scrollWidth <= s.clientWidth || !(Vs[(g = Bn(s)).overflowY] || Vs[g.overflowX])); )
      s = s.parentNode;
    o._isScroll = s && s !== i && !bu(s) && (Vs[(g = Bn(s)).overflowY] || Vs[g.overflowX]), o._isScrollT = d;
  }
  (o._isScroll || f === "x") && (r.stopPropagation(), r._gsapAllow = !0);
}, zy = function(a, r, i, f) {
  return He.create({
    target: a,
    capture: !0,
    debounce: !1,
    lockAxis: !0,
    type: r,
    onWheel: f = f && t3,
    onPress: f,
    onDrag: f,
    onScroll: f,
    onEnable: function() {
      return i && al(ne, He.eventTypes[0], lv, !1, !0);
    },
    onDisable: function() {
      return nl(ne, He.eventTypes[0], lv, !0);
    }
  });
}, e3 = /(input|label|select|textarea)/i, ev, lv = function(a) {
  var r = e3.test(a.target.tagName);
  (r || ev) && (a._gsapAllow = !0, ev = r);
}, l3 = function(a) {
  su(a) || (a = {}), a.preventDefault = a.isNormalizer = a.allowClicks = !0, a.type || (a.type = "wheel,touch"), a.debounce = !!a.debounce, a.id = a.id || "normalizer";
  var r = a, i = r.normalizeScrollX, f = r.momentum, s = r.allowNestedScroll, o = r.onRelease, d, g, y = kl(a.target) || bn, _ = ut.core.globals().ScrollSmoother, v = _ && _.get(), E = yi && (a.content && kl(a.content) || v && a.content !== !1 && !v.smooth() && v.content()), S = Ui(y, Pe), x = Ui(y, wl), T = 1, R = (He.isTouch && Ht.visualViewport ? Ht.visualViewport.scale * Ht.visualViewport.width : Ht.outerWidth) / Ht.innerWidth, X = 0, L = Sl(f) ? function() {
    return f(d);
  } : function() {
    return f || 2.8;
  }, Z, B, G = zy(y, a.type, !0, s), W = function() {
    return B = !1;
  }, U = da, Q = da, F = function() {
    g = _a(y, Pe), Q = Zf(yi ? 1 : 0, g), i && (U = Zf(0, _a(y, wl))), Z = yu;
  }, K = function() {
    E._gsap.y = qf(parseFloat(E._gsap.y) + S.offset) + "px", E.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(E._gsap.y) + ", 0, 1)", S.offset = S.cacheID = 0;
  }, dt = function() {
    if (B) {
      requestAnimationFrame(W);
      var tt = qf(d.deltaY / 2), ot = Q(S.v - tt);
      if (E && ot !== S.v + S.offset) {
        S.offset = ot - S.v;
        var C = qf((parseFloat(E && E._gsap.y) || 0) - S.offset);
        E.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + C + ", 0, 1)", E._gsap.y = C + "px", S.cacheID = qt.cache, Va();
      }
      return !0;
    }
    S.offset && K(), B = !0;
  }, I, Ot, _t, mt, J = function() {
    F(), I.isActive() && I.vars.scrollY > g && (S() > g ? I.progress(1) && S(g) : I.resetTo("scrollY", g));
  };
  return E && ut.set(E, {
    y: "+=0"
  }), a.ignoreCheck = function($) {
    return yi && $.type === "touchmove" && dt() || T > 1.05 && $.type !== "touchstart" || d.isGesturing || $.touches && $.touches.length > 1;
  }, a.onPress = function() {
    B = !1;
    var $ = T;
    T = qf((Ht.visualViewport && Ht.visualViewport.scale || 1) / R), I.pause(), $ !== T && i0(y, T > 1.01 ? !0 : i ? !1 : "x"), Ot = x(), _t = S(), F(), Z = yu;
  }, a.onRelease = a.onGestureStart = function($, tt) {
    if (S.offset && K(), !tt)
      mt.restart(!0);
    else {
      qt.cache++;
      var ot = L(), C, Bt;
      i && (C = x(), Bt = C + ot * 0.05 * -$.velocityX / 0.227, ot *= tv(x, C, Bt, _a(y, wl)), I.vars.scrollX = U(Bt)), C = S(), Bt = C + ot * 0.05 * -$.velocityY / 0.227, ot *= tv(S, C, Bt, _a(y, Pe)), I.vars.scrollY = Q(Bt), I.invalidate().duration(ot).play(0.01), (yi && I.vars.scrollY >= g || C >= g - 1) && ut.to({}, {
        onUpdate: J,
        duration: ot
      });
    }
    o && o($);
  }, a.onWheel = function() {
    I._ts && I.pause(), bl() - X > 1e3 && (Z = 0, X = bl());
  }, a.onChange = function($, tt, ot, C, Bt) {
    if (yu !== Z && F(), tt && i && x(U(C[2] === tt ? Ot + ($.startX - $.x) : x() + tt - C[1])), ot) {
      S.offset && K();
      var de = Bt[2] === ot, Ke = de ? _t + $.startY - $.y : S() + ot - Bt[1], M = Q(Ke);
      de && Ke !== M && (_t += M - Ke), S(M);
    }
    (ot || tt) && Va();
  }, a.onEnable = function() {
    i0(y, i ? !1 : "x"), Yt.addEventListener("refresh", J), al(Ht, "resize", J), S.smooth && (S.target.style.scrollBehavior = "auto", S.smooth = x.smooth = !1), G.enable();
  }, a.onDisable = function() {
    i0(y, !0), nl(Ht, "resize", J), Yt.removeEventListener("refresh", J), G.kill();
  }, a.lockAxis = a.lockAxis !== !1, d = new He(a), d.iOS = yi, yi && !S() && S(1), yi && ut.ticker.add(da), mt = d._dc, I = ut.to(d, {
    ease: "power4",
    paused: !0,
    inherit: !1,
    scrollX: i ? "+=0.1" : "+=0",
    scrollY: "+=0.1",
    modifiers: {
      scrollY: My(S, S(), function() {
        return I.pause();
      })
    },
    onUpdate: Va,
    onComplete: mt.vars.onComplete
  }), d;
};
Yt.sort = function(h) {
  if (Sl(h))
    return Ut.sort(h);
  var a = Ht.pageYOffset || 0;
  return Yt.getAll().forEach(function(r) {
    return r._sortY = r.trigger ? a + r.trigger.getBoundingClientRect().top : r.start + Ht.innerHeight;
  }), Ut.sort(h || function(r, i) {
    return (r.vars.refreshPriority || 0) * -1e6 + (r.vars.containerAnimation ? 1e6 : r._sortY) - ((i.vars.containerAnimation ? 1e6 : i._sortY) + (i.vars.refreshPriority || 0) * -1e6);
  });
};
Yt.observe = function(h) {
  return new He(h);
};
Yt.normalizeScroll = function(h) {
  if (typeof h > "u")
    return Nl;
  if (h === !0 && Nl)
    return Nl.enable();
  if (h === !1) {
    Nl && Nl.kill(), Nl = h;
    return;
  }
  var a = h instanceof He ? h : l3(h);
  return Nl && Nl.target === a.target && Nl.kill(), bu(a.target) && (Nl = a), a;
};
Yt.core = {
  // smaller file size way to leverage in ScrollSmoother and Observer
  _getVelocityProp: E0,
  _inputObserver: zy,
  _scrollers: qt,
  _proxies: pa,
  bridge: {
    // when normalizeScroll sets the scroll position (ss = setScroll)
    ss: function() {
      Gn || Su("scrollStart"), Gn = bl();
    },
    // a way to get the _refreshing value in Observer
    ref: function() {
      return yl;
    }
  }
};
my() && ut.registerPlugin(Yt);
function n3() {
  const h = Rt.categories.slice(0, 3).map((a) => a.name);
  return /* @__PURE__ */ b.createElement("p", { className: "landing-store-intro" }, Kl === "fa" ? "چارسو، فروشگاه آنلاین برای پیدا کردن و خرید انتخاب‌های تازه." : "CHARSU is your online store for discovering and shopping new finds.", h.length > 0 && /* @__PURE__ */ b.createElement("span", null, h.join(Kl === "fa" ? "، " : " · ")));
}
function a3() {
  const h = Rt.products.slice(0, 4);
  return h.length ? /* @__PURE__ */ b.createElement("section", { className: "landing-products", "aria-labelledby": "landing-products-title" }, /* @__PURE__ */ b.createElement("div", { className: "landing-products-heading" }, /* @__PURE__ */ b.createElement("div", null, /* @__PURE__ */ b.createElement("span", { className: "eyebrow" }, Kl === "fa" ? "از محصولات چارسو" : "FROM THE CHARSU COLLECTION"), /* @__PURE__ */ b.createElement("h2", { id: "landing-products-title" }, Kl === "fa" ? "انتخاب بعدی‌تان را پیدا کنید." : "Find your next pick."), /* @__PURE__ */ b.createElement("p", null, Kl === "fa" ? "چند مورد از تازه‌ترین محصولات فروشگاه." : "A few of the latest arrivals in our store.")), /* @__PURE__ */ b.createElement("a", { href: Rt.shopUrl }, Kl === "fa" ? "همه محصولات" : "View all products", /* @__PURE__ */ b.createElement(Ul, { kind: "arrow", size: 17 }))), /* @__PURE__ */ b.createElement("div", { className: "landing-products-grid" }, h.map((a) => /* @__PURE__ */ b.createElement("article", { className: "landing-product", key: a.id }, /* @__PURE__ */ b.createElement("a", { className: "landing-product-image", href: a.url }, /* @__PURE__ */ b.createElement(uv, { product: a, loading: "lazy" })), /* @__PURE__ */ b.createElement("div", { className: "landing-product-copy" }, /* @__PURE__ */ b.createElement("span", null, a.category), /* @__PURE__ */ b.createElement("h3", null, /* @__PURE__ */ b.createElement("a", { href: a.url }, a.name)), /* @__PURE__ */ b.createElement("div", null, /* @__PURE__ */ b.createElement("strong", { dir: "ltr" }, iv.format(Number(a.price))), /* @__PURE__ */ b.createElement("a", { className: "landing-product-details", href: a.url, "aria-label": `${Kl === "fa" ? "مشاهده محصول" : "View product"}: ${a.name}` }, /* @__PURE__ */ b.createElement(Ul, { kind: "diagonal", size: 19 })))))))) : null;
}
bi.registerPlugin(Yt);
function u0({ x: h = 0, y: a = 0, scale: r = 1 }) {
  return /* @__PURE__ */ b.createElement("g", { transform: `translate(${h} ${a}) scale(${r})` }, /* @__PURE__ */ b.createElement("path", { d: "m0 36 85-40 90 40-86 44Z", fill: "url(#box-top)" }), /* @__PURE__ */ b.createElement("path", { d: "M0 36v102l89 44V80Z", fill: "url(#box-front)" }), /* @__PURE__ */ b.createElement("path", { d: "m89 80 86-44v102l-86 44Z", fill: "#d88338" }), /* @__PURE__ */ b.createElement("path", { d: "m64 6 26-12 24 12-88 43v30L0 66V49Z", fill: "#ffd7a5", opacity: ".9" }), /* @__PURE__ */ b.createElement("path", { d: "m89 80 27-14v102l-27 14Z", fill: "#f9c387" }), /* @__PURE__ */ b.createElement("rect", { x: "18", y: "82", width: "44", height: "36", rx: "4", fill: "#fff5df", transform: "skewY(26)" }), /* @__PURE__ */ b.createElement("path", { d: "M30 103v-12h18v12M34 91v-5a5 5 0 0 1 10 0v5", stroke: "#b96c2e", strokeWidth: "3", fill: "none", transform: "skewY(26)" }));
}
function i3() {
  return /* @__PURE__ */ b.createElement("g", null, /* @__PURE__ */ b.createElement("path", { d: "M-74 13v-35a74 74 0 0 1 148 0v35", stroke: "#fb9e4c", strokeWidth: "23", fill: "none" }), /* @__PURE__ */ b.createElement("path", { d: "M-74 0v-22a74 74 0 0 1 148 0V0", stroke: "#ffd1a0", strokeWidth: "5", fill: "none" }), /* @__PURE__ */ b.createElement("rect", { x: "-97", y: "0", width: "44", height: "80", rx: "19", fill: "url(#orange)" }), /* @__PURE__ */ b.createElement("rect", { x: "53", y: "0", width: "44", height: "80", rx: "19", fill: "url(#orange)" }), /* @__PURE__ */ b.createElement("rect", { x: "-57", y: "7", width: "15", height: "68", rx: "7", fill: "#33333a" }), /* @__PURE__ */ b.createElement("rect", { x: "42", y: "7", width: "15", height: "68", rx: "7", fill: "#33333a" }));
}
function u3({ step: h, progress: a }) {
  const r = Math.min(1, Math.max(0, a * 4 - h));
  return /* @__PURE__ */ b.createElement("svg", { className: "journey-art", viewBox: "0 0 900 490", fill: "none", "aria-hidden": "true", style: { "--travel": r } }, /* @__PURE__ */ b.createElement("defs", null, /* @__PURE__ */ b.createElement("linearGradient", { id: "orange", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ b.createElement("stop", { stopColor: "#ffd3a2" }), /* @__PURE__ */ b.createElement("stop", { offset: ".45", stopColor: "#ff9b45" }), /* @__PURE__ */ b.createElement("stop", { offset: "1", stopColor: "#d9661f" })), /* @__PURE__ */ b.createElement("linearGradient", { id: "screen", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ b.createElement("stop", { stopColor: "#30303a" }), /* @__PURE__ */ b.createElement("stop", { offset: "1", stopColor: "#111117" })), /* @__PURE__ */ b.createElement("linearGradient", { id: "box-top" }, /* @__PURE__ */ b.createElement("stop", { stopColor: "#ffcf94" }), /* @__PURE__ */ b.createElement("stop", { offset: "1", stopColor: "#edaa61" })), /* @__PURE__ */ b.createElement("linearGradient", { id: "box-front", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ b.createElement("stop", { stopColor: "#efb271" }), /* @__PURE__ */ b.createElement("stop", { offset: "1", stopColor: "#d9883a" })), /* @__PURE__ */ b.createElement("radialGradient", { id: "ground" }, /* @__PURE__ */ b.createElement("stop", { stopColor: "#ff8c3930" }), /* @__PURE__ */ b.createElement("stop", { offset: "1", stopColor: "#ff8c3900" })), /* @__PURE__ */ b.createElement("filter", { id: "shadow" }, /* @__PURE__ */ b.createElement("feDropShadow", { dx: "0", dy: "16", stdDeviation: "16", floodOpacity: ".25" }))), /* @__PURE__ */ b.createElement("ellipse", { cx: "450", cy: "416", rx: "355", ry: "60", fill: "url(#ground)" }), /* @__PURE__ */ b.createElement("path", { d: "M80 420h740", stroke: "#ffffff0a" }), /* @__PURE__ */ b.createElement("g", { className: `story-scene step-1 ${h === 0 ? "scene-active" : ""}` }, /* @__PURE__ */ b.createElement("circle", { cx: "465", cy: "230", r: "174", stroke: "#ffac5d10" }), /* @__PURE__ */ b.createElement("circle", { cx: "465", cy: "230", r: "204", stroke: "#ffac5d08" }), /* @__PURE__ */ b.createElement("g", { filter: "url(#shadow)" }, /* @__PURE__ */ b.createElement("path", { d: "M211 119a18 18 0 0 1 18-18h432a18 18 0 0 1 18 18v266H211Z", fill: "#45454d" }), /* @__PURE__ */ b.createElement("path", { d: "M225 123h440v247H225Z", fill: "url(#screen)" }), /* @__PURE__ */ b.createElement("path", { d: "M170 385h550l-33 25H206Z", fill: "#66656b" }), /* @__PURE__ */ b.createElement("path", { d: "M385 385h120l-10 8H394Z", fill: "#29292e" })), /* @__PURE__ */ b.createElement("rect", { x: "245", y: "142", width: "93", height: "9", rx: "4", fill: "#eeeeef" }), /* @__PURE__ */ b.createElement("rect", { x: "570", y: "142", width: "70", height: "7", rx: "3", fill: "#595961" }), /* @__PURE__ */ b.createElement("rect", { x: "245", y: "173", width: "220", height: "176", rx: "16", fill: "#fce9d8" }), /* @__PURE__ */ b.createElement("g", { transform: "translate(355 248) scale(.66)" }, /* @__PURE__ */ b.createElement(i3, null)), /* @__PURE__ */ b.createElement("rect", { x: "492", y: "187", width: "125", height: "10", rx: "5", fill: "#eeeef0" }), /* @__PURE__ */ b.createElement("rect", { x: "492", y: "211", width: "103", height: "6", rx: "3", fill: "#73737d" }), /* @__PURE__ */ b.createElement("rect", { x: "492", y: "225", width: "120", height: "6", rx: "3", fill: "#55555e" }), /* @__PURE__ */ b.createElement("rect", { x: "492", y: "258", width: "68", height: "13", rx: "4", fill: "#ffb56b" }), /* @__PURE__ */ b.createElement("rect", { x: "492", y: "295", width: "145", height: "37", rx: "18", fill: "url(#orange)" }), /* @__PURE__ */ b.createElement("path", { d: "M516 307h11l2 12h-15l2-12Zm2 0v-2a4 4 0 0 1 8 0v2", stroke: "#3e2110", strokeWidth: "1.8" }), /* @__PURE__ */ b.createElement("path", { className: "illustrated-cursor", d: "m607 315 6 33 9-12 14-3Z", fill: "#fff", stroke: "#111", strokeWidth: "2" }), /* @__PURE__ */ b.createElement("g", { className: "floating-chip", transform: "translate(680 219)" }, /* @__PURE__ */ b.createElement("rect", { width: "92", height: "92", rx: "27", fill: "#24242d", stroke: "#4e4438" }), /* @__PURE__ */ b.createElement("path", { d: "M28 36h37l-4 27H31l-3-27ZM36 36v-5a10 10 0 0 1 20 0v5", stroke: "#ffb374", strokeWidth: "3" }), /* @__PURE__ */ b.createElement("circle", { cx: "75", cy: "12", r: "15", fill: "#ffad61" }), /* @__PURE__ */ b.createElement("path", { d: "m69 12 4 4 7-8", stroke: "#352014", strokeWidth: "2" })), /* @__PURE__ */ b.createElement("circle", { cx: "180", cy: "238", r: "7", fill: "#ffad61" }), /* @__PURE__ */ b.createElement("circle", { cx: "735", cy: "128", r: "4", fill: "#fff", opacity: ".5" })), /* @__PURE__ */ b.createElement("g", { className: `story-scene step-2 ${h === 1 ? "scene-active" : ""}` }, /* @__PURE__ */ b.createElement("path", { d: "M165 392h560", stroke: "#52505a", strokeWidth: "8", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("path", { d: "M220 400v45M670 400v45", stroke: "#35343d", strokeWidth: "10" }), /* @__PURE__ */ b.createElement("g", { className: "packing-parcel", filter: "url(#shadow)" }, /* @__PURE__ */ b.createElement(u0, { x: 327, y: 150, scale: 1.35 })), /* @__PURE__ */ b.createElement("path", { className: "packing-hand", d: "m213 136 87 14 60 48-21 29-70-33-68-5", stroke: "#edb78c", strokeWidth: "30", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("path", { d: "m690 174-65-5-60 34", stroke: "#e4aa80", strokeWidth: "30", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("path", { d: "m712 170-27 60-47-14 28-60Z", fill: "#ffb369" }), /* @__PURE__ */ b.createElement("path", { d: "M412 120h85", stroke: "#ffd4a7", strokeWidth: "20", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("circle", { cx: "620", cy: "114", r: "34", fill: "#24242e", stroke: "#65503a" }), /* @__PURE__ */ b.createElement("path", { d: "m605 114 11 11 20-24", stroke: "#ffb474", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("path", { d: "M214 302h65M219 319h43", stroke: "#62616b", strokeWidth: "5", strokeLinecap: "round" })), /* @__PURE__ */ b.createElement("g", { className: `story-scene step-3 ${h === 2 ? "scene-active" : ""}` }, /* @__PURE__ */ b.createElement("path", { d: "M120 386h660", stroke: "#44414b", strokeWidth: "4" }), /* @__PURE__ */ b.createElement("path", { className: "road-dashes", d: "M120 427h110m70 0h100m70 0h100m70 0h110", stroke: "#8c7565", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("path", { d: "M170 355V188m0 8-45 70h90Z", fill: "#25252e", stroke: "#36353f", strokeWidth: "5" }), /* @__PURE__ */ b.createElement("path", { d: "M748 351V155m0 8-50 96h100Z", fill: "#25252e", stroke: "#36353f", strokeWidth: "5" }), /* @__PURE__ */ b.createElement("g", { className: "delivery-van", filter: "url(#shadow)" }, /* @__PURE__ */ b.createElement("path", { d: "M255 176q0-20 20-20h260v206H255Z", fill: "url(#orange)" }), /* @__PURE__ */ b.createElement("path", { d: "M535 213h74l65 71v78H535Z", fill: "#f6a252" }), /* @__PURE__ */ b.createElement("path", { d: "M554 229h47l44 52h-91Z", fill: "#252832" }), /* @__PURE__ */ b.createElement("path", { d: "M255 327h419v35H255Z", fill: "#cf6a2a" }), /* @__PURE__ */ b.createElement("rect", { x: "570", y: "300", width: "27", height: "7", rx: "3", fill: "#7b431f" }), /* @__PURE__ */ b.createElement("rect", { x: "658", y: "303", width: "16", height: "14", rx: "4", fill: "#ffe6bd" }), /* @__PURE__ */ b.createElement("circle", { cx: "332", cy: "361", r: "37", fill: "#15151c" }), /* @__PURE__ */ b.createElement("circle", { cx: "332", cy: "361", r: "20", fill: "#6b6970" }), /* @__PURE__ */ b.createElement("circle", { cx: "332", cy: "361", r: "9", fill: "#b2a9a1" }), /* @__PURE__ */ b.createElement("circle", { cx: "605", cy: "361", r: "37", fill: "#15151c" }), /* @__PURE__ */ b.createElement("circle", { cx: "605", cy: "361", r: "20", fill: "#6b6970" }), /* @__PURE__ */ b.createElement("circle", { cx: "605", cy: "361", r: "9", fill: "#b2a9a1" }), /* @__PURE__ */ b.createElement("g", { transform: "translate(363 212) scale(.42)" }, /* @__PURE__ */ b.createElement(u0, null)), /* @__PURE__ */ b.createElement("path", { d: "M286 290h59M286 306h42", stroke: "#ffe1bc", strokeWidth: "7", strokeLinecap: "round" })), /* @__PURE__ */ b.createElement("path", { className: "speed-lines", d: "M190 237h43M164 266h68M197 297h36", stroke: "#f5b475", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("circle", { cx: "668", cy: "113", r: "21", stroke: "#ffb16a", strokeWidth: "2" }), /* @__PURE__ */ b.createElement("path", { d: "M668 100v13l8 5", stroke: "#ffb16a", strokeWidth: "2", strokeLinecap: "round" })), /* @__PURE__ */ b.createElement("g", { className: `story-scene step-4 ${h === 3 ? "scene-active" : ""}` }, /* @__PURE__ */ b.createElement("path", { d: "m425 169 149-111 151 111v245H425Z", fill: "#24242e" }), /* @__PURE__ */ b.createElement("path", { d: "m397 174 177-135 180 135", stroke: "#46434d", strokeWidth: "13", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ b.createElement("rect", { x: "557", y: "220", width: "103", height: "194", rx: "9", fill: "#ffd2a1" }), /* @__PURE__ */ b.createElement("rect", { x: "575", y: "240", width: "68", height: "143", rx: "4", fill: "#e8ab70" }), /* @__PURE__ */ b.createElement("circle", { cx: "636", cy: "313", r: "4", fill: "#654121" }), /* @__PURE__ */ b.createElement("rect", { x: "457", y: "207", width: "62", height: "75", rx: "7", fill: "#ffb86a" }), /* @__PURE__ */ b.createElement("path", { d: "M488 208v74m-30-38h61", stroke: "#3e3740", strokeWidth: "6" }), /* @__PURE__ */ b.createElement("path", { d: "M420 414h324", stroke: "#6e5b50", strokeWidth: "9", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("ellipse", { cx: "381", cy: "423", rx: "93", ry: "14", fill: "#0004" }), /* @__PURE__ */ b.createElement("g", { className: "happy-person" }, /* @__PURE__ */ b.createElement("path", { d: "m351 331-9 79m53-79 13 79", stroke: "#707586", strokeWidth: "24", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("path", { d: "M333 413h25m43 0h27", stroke: "#ded2c2", strokeWidth: "12", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("path", { d: "M338 245q38-28 75 0l9 90h-94Z", fill: "url(#orange)" }), /* @__PURE__ */ b.createElement("rect", { x: "364", y: "220", width: "22", height: "29", rx: "9", fill: "#e8ad82" }), /* @__PURE__ */ b.createElement("ellipse", { cx: "375", cy: "195", rx: "34", ry: "43", fill: "#efbc95" }), /* @__PURE__ */ b.createElement("path", { d: "M340 194q-11-64 42-54 45-3 30 64l-14-29q-17 13-48 2Z", fill: "#49382f" }), /* @__PURE__ */ b.createElement("path", { d: "m359 195 6-2m19 0 6 2", stroke: "#4a3027", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("path", { d: "M365 210q12 13 23-2", stroke: "#884528", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("path", { className: "happy-arm", d: "m339 258-35 31-28-44", stroke: "#e9b187", strokeWidth: "16", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("path", { d: "m412 256 25 38-27 22", stroke: "#e9b187", strokeWidth: "16", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("g", { transform: "translate(351 266) scale(.43)" }, /* @__PURE__ */ b.createElement(u0, null))), /* @__PURE__ */ b.createElement("g", { className: "confetti" }, /* @__PURE__ */ b.createElement("path", { d: "m277 146 10 12m170-37-8 15m-153 50-14 4m167-15 11 7m-89-75 3 13", stroke: "#ffc16e", strokeWidth: "5", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("path", { d: "M469 217c-14-18-29 6 0 21 28-16 13-39 0-21Z", fill: "#ed9f7e" })), /* @__PURE__ */ b.createElement("path", { d: "M720 361v48m-15-35q-17-30-4-36 20 2 19 38m0 8q7-35 23-29 13 17-20 37", stroke: "#8e947d", strokeWidth: "7", strokeLinecap: "round" }), /* @__PURE__ */ b.createElement("path", { d: "m695 396 9 24h34l8-24Z", fill: "#b97749" })));
}
function r3() {
  const [h, a] = Sr.useState(0), r = Sr.useRef(null), i = Math.min(3, Math.floor(h * 4));
  return Sr.useLayoutEffect(() => {
    const f = r.current, s = window.matchMedia("(prefers-reduced-motion: reduce)").matches, o = bi.context(() => {
      const g = bi.utils.toArray(".story-scene"), y = bi.timeline({ paused: !0, defaults: { ease: "power2.inOut" } });
      bi.set(g, { autoAlpha: 0, transformOrigin: "50% 50%" }), bi.set(g[0], { autoAlpha: 1 });
      const _ = [{}, { scale: 0.8 }, { x: 150 }, { scale: 0.7 }], v = [{ y: -80 }, { scale: 1.2 }, { x: -150 }];
      g.forEach((x, T) => {
        T > 0 && y.fromTo(
          x,
          { autoAlpha: 0, ...s ? {} : _[T] },
          { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: 0.3, immediateRender: !1 },
          T - 0.12
        ), T < 3 && y.to(
          x,
          { autoAlpha: 0, ...s ? {} : v[T], duration: 0.25 },
          T + 0.75
        );
      }), y.to({ hold: 0 }, { hold: 1, duration: 0.37 }, 3.63);
      let E = 0;
      const S = { position: 0 };
      bi.to(S, {
        position: 1,
        ease: "none",
        onUpdate: () => {
          E = Math.max(E, S.position), y.progress(E), a(E);
        },
        scrollTrigger: {
          trigger: f,
          start: () => window.matchMedia("(max-width:700px)").matches ? "top 82px" : "top 16px",
          end: "+=3000",
          scrub: s ? !0 : 1,
          pin: !0,
          anticipatePin: 1,
          invalidateOnRefresh: !0,
          onLeaveBack: (x) => {
            x.getTween()?.progress(1), x.animation.progress(0), E = 0, S.position = 0, y.progress(0), a(0);
          }
        }
      });
    }, f);
    let d = !1;
    return document.fonts?.ready.then(() => {
      d || Yt.refresh();
    }), () => {
      d = !0, o.revert();
    };
  }, []), /* @__PURE__ */ b.createElement("main", { id: "main", className: "journey-main" }, /* @__PURE__ */ b.createElement("div", { className: "ambient ambient-one" }), /* @__PURE__ */ b.createElement("div", { className: "ambient ambient-two" }), /* @__PURE__ */ b.createElement("div", { className: "shell" }, /* @__PURE__ */ b.createElement("div", { className: "journey-heading" }, /* @__PURE__ */ b.createElement("div", null, /* @__PURE__ */ b.createElement("span", { className: "eyebrow" }, /* @__PURE__ */ b.createElement("i", null), jt.eyebrow), /* @__PURE__ */ b.createElement("h1", null, jt.title[0], /* @__PURE__ */ b.createElement("br", null), /* @__PURE__ */ b.createElement("span", null, jt.title[1]))), /* @__PURE__ */ b.createElement("div", { className: "journey-intro" }, /* @__PURE__ */ b.createElement(n3, null), /* @__PURE__ */ b.createElement("a", { className: "primary-button", href: Rt.shopUrl }, jt.enter, /* @__PURE__ */ b.createElement(Ul, { kind: "arrow" })))), /* @__PURE__ */ b.createElement("div", { className: "journey-scroll-track" }, /* @__PURE__ */ b.createElement("section", { ref: r, className: "journey-console animation-section", "aria-label": jt.journey, "data-stage": i, style: { "--journey-progress": h, "--stage-progress": Math.min(1, h * 4 - i) } }, /* @__PURE__ */ b.createElement("div", { className: "console-top" }, /* @__PURE__ */ b.createElement("span", { className: "console-brand" }, "CHARSU", /* @__PURE__ */ b.createElement("span", null, " / "), "STUDIO"), /* @__PURE__ */ b.createElement("span", { className: "journey-status" }, /* @__PURE__ */ b.createElement("i", null), h >= 1 ? jt.journeyComplete : jt.journeyInMotion), /* @__PURE__ */ b.createElement("span", { className: "scene-counter" }, zi.format(i + 1).padStart(2, "0"), /* @__PURE__ */ b.createElement("span", null, " / 04"))), /* @__PURE__ */ b.createElement("div", { className: "story-viewport", "data-step": i }, /* @__PURE__ */ b.createElement("div", { className: "scene-halo", style: { left: `${25 + h * 50}%` } }), /* @__PURE__ */ b.createElement(u3, { step: i, progress: h }), /* @__PURE__ */ b.createElement("div", { key: `caption-${i}`, className: "scene-caption", "aria-live": "polite" }, /* @__PURE__ */ b.createElement("span", { className: "caption-icon" }, /* @__PURE__ */ b.createElement(Ul, { kind: ["bag", "box", "truck", "home"][i], size: 22 })), /* @__PURE__ */ b.createElement("span", null, jt.step, " ", zi.format(i + 1)), /* @__PURE__ */ b.createElement("h2", null, jt.steps[i]), /* @__PURE__ */ b.createElement("p", null, jt.details[i])), /* @__PURE__ */ b.createElement("div", { className: "scroll-hint" }, /* @__PURE__ */ b.createElement("span", { className: "story-live-dot", "aria-hidden": "true" }), /* @__PURE__ */ b.createElement("span", null, h >= 1 ? jt.journeyComplete : jt.scrollJourney))), /* @__PURE__ */ b.createElement("ol", { className: "journey-steps", "aria-label": jt.journey }, jt.steps.map((f, s) => /* @__PURE__ */ b.createElement("li", { key: f, className: i === s ? "is-current" : s < i ? "is-complete" : "", "aria-current": i === s ? "step" : void 0 }, /* @__PURE__ */ b.createElement("span", { className: "step-icon" }, /* @__PURE__ */ b.createElement(Ul, { kind: s < i ? "check" : ["bag", "box", "truck", "home"][s], size: 20 })), /* @__PURE__ */ b.createElement("span", null, /* @__PURE__ */ b.createElement("small", null, s < i ? jt.stageComplete : `0${s + 1}`), f), /* @__PURE__ */ b.createElement("span", { className: "step-dot", "aria-hidden": "true" }, s < i ? "✓" : s < 3 ? "→" : "✦")))))), /* @__PURE__ */ b.createElement("div", { className: "journey-bottom" }, /* @__PURE__ */ b.createElement("p", null, jt.simulation), /* @__PURE__ */ b.createElement("a", { href: Rt.shopUrl }, jt.scroll, /* @__PURE__ */ b.createElement(Ul, { kind: "diagonal", size: 16 }))), /* @__PURE__ */ b.createElement(a3, null)));
}
const Ft = Kl === "fa" ? {
  filters: "فیلترها",
  clear: "پاک کردن همه",
  selected: "فیلترهای انتخاب‌شده",
  category: "دسته‌بندی",
  price: "قیمت",
  color: "رنگ",
  rating: "امتیاز",
  shipping: "روش ارسال",
  min: "حداقل",
  max: "حداکثر",
  apply: "اعمال قیمت",
  remove: "حذف",
  search: "جست‌وجو",
  colors: ["قرمز", "آبی", "نارنجی", "مشکی"],
  shippingNames: ["استاندارد", "اقتصادی", "روز بعد", "فوری"],
  unavailable: "این روش ارسال فعلاً در دسترس نیست.",
  ratingLabel: (h) => `${zi.format(h)} ستاره و بیشتر`
} : {
  filters: "Filters",
  clear: "Clear All",
  selected: "Selected filters",
  category: "Category",
  price: "Price",
  color: "Color",
  rating: "Rating",
  shipping: "Shipping Options",
  min: "min",
  max: "max",
  apply: "Apply price",
  remove: "Remove",
  search: "Search",
  colors: ["Red", "Blue", "Orange", "Black"],
  shippingNames: ["Regular", "Economic", "Next Day", "Instant"],
  unavailable: "This delivery option is currently unavailable.",
  ratingLabel: (h) => `${h} stars and up`
}, nv = [["0-50", "$0–$50"], ["50-75", "$50–$75"], ["75-150", "$75–$150"], ["150-plus", "$150+"]], av = ["red", "blue", "orange", "black"];
function f3() {
  return (Rt.filterParams || []).map(([h, a]) => /* @__PURE__ */ b.createElement("input", { key: `${h}-${a}`, type: "hidden", name: h, value: a }));
}
function Df({ title: h, children: a }) {
  return /* @__PURE__ */ b.createElement("details", { className: "filter-section", open: !0 }, /* @__PURE__ */ b.createElement("summary", null, h, /* @__PURE__ */ b.createElement(Ul, { kind: "chevron", size: 13 })), /* @__PURE__ */ b.createElement("div", { className: "filter-section-body" }, a));
}
function c3() {
  const h = Rt.filters || {}, a = (s) => h[s] || [], r = [];
  Rt.query && r.push({ key: "q", value: Rt.query, label: `${Ft.search}: ${Rt.query}` });
  for (const s of a("category")) {
    const o = Rt.categories.find((d) => String(d.id) === s);
    o && r.push({ key: "category", value: s, label: `${Ft.category}: ${o.name}` });
  }
  for (const s of a("price")) r.push({ key: "price", value: s, label: nv.find((o) => o[0] === s)?.[1] });
  for (const s of ["min_price", "max_price"])
    h[s] && r.push({ key: s, value: h[s], label: `${s === "min_price" ? Ft.min : Ft.max}: $${zi.format(Number(h[s]))}` });
  for (const s of a("color")) r.push({ key: "color", value: s, label: `${Ft.color}: ${Ft.colors[av.indexOf(s)]}` });
  h.rating && r.push({ key: "rating", value: h.rating, label: Ft.ratingLabel(h.rating) }), a("shipping").length && r.push({ key: "shipping", value: "regular", label: `${Ft.shipping}: ${Ft.shippingNames[0]}` });
  function i(s) {
    const o = Array.isArray(h[s.key]) ? h[s.key].filter((d) => d !== s.value) : "";
    return Ps({ [s.key]: o, page: 1 });
  }
  function f(s) {
    ["checkbox", "radio"].includes(s.target.type) && s.currentTarget.requestSubmit();
  }
  return /* @__PURE__ */ b.createElement("aside", { id: "shop-filters", className: "category-sidebar catalog-filters", "aria-label": Ft.filters }, /* @__PURE__ */ b.createElement("div", { className: "filter-heading" }, /* @__PURE__ */ b.createElement("strong", null, /* @__PURE__ */ b.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", "aria-hidden": "true" }, /* @__PURE__ */ b.createElement("path", { d: "M4 6h16M4 12h16M4 18h16M8 4v4M16 10v4M10 16v4" })), Ft.filters), /* @__PURE__ */ b.createElement("a", { href: Rt.shopUrl }, Ft.clear)), r.length > 0 && /* @__PURE__ */ b.createElement("div", { className: "filter-chips", "aria-label": Ft.selected }, r.map((s) => /* @__PURE__ */ b.createElement("a", { key: `${s.key}-${s.value}`, href: i(s), "aria-label": `${Ft.remove}: ${s.label}` }, /* @__PURE__ */ b.createElement("span", null, s.label), /* @__PURE__ */ b.createElement(Ul, { kind: "close", size: 11 })))), /* @__PURE__ */ b.createElement("form", { className: "catalog-filter-form", action: Rt.shopUrl, method: "get", onChange: f }, /* @__PURE__ */ b.createElement("input", { type: "hidden", name: "q", value: Rt.query || "" }), /* @__PURE__ */ b.createElement("input", { type: "hidden", name: "sort", value: Rt.sort || "latest" }), /* @__PURE__ */ b.createElement(Df, { title: Ft.category }, Rt.categories.map((s) => /* @__PURE__ */ b.createElement("label", { className: "filter-check", key: s.id }, /* @__PURE__ */ b.createElement("input", { type: "checkbox", name: "category", value: s.id, defaultChecked: a("category").includes(String(s.id)) }), /* @__PURE__ */ b.createElement("span", null, s.name))), !Rt.categories.length && /* @__PURE__ */ b.createElement("span", { className: "filter-muted" }, jt.all)), /* @__PURE__ */ b.createElement(Df, { title: Ft.price }, nv.map(([s, o]) => /* @__PURE__ */ b.createElement("label", { className: "filter-check", key: s }, /* @__PURE__ */ b.createElement("input", { type: "checkbox", name: "price", value: s, defaultChecked: a("price").includes(s) }), /* @__PURE__ */ b.createElement("span", { dir: "ltr" }, o))), /* @__PURE__ */ b.createElement("div", { className: "filter-price-range" }, /* @__PURE__ */ b.createElement("label", null, /* @__PURE__ */ b.createElement("input", { type: "number", name: "min_price", min: "0", max: "99999999.99", step: "0.01", defaultValue: h.min_price || "", placeholder: "0", "aria-label": `${Ft.price}: ${Ft.min}` }), /* @__PURE__ */ b.createElement("span", null, Ft.min)), /* @__PURE__ */ b.createElement("span", { "aria-hidden": "true" }, "–"), /* @__PURE__ */ b.createElement("label", null, /* @__PURE__ */ b.createElement("input", { type: "number", name: "max_price", min: "0", max: "99999999.99", step: "0.01", defaultValue: h.max_price || "", placeholder: "0", "aria-label": `${Ft.price}: ${Ft.max}` }), /* @__PURE__ */ b.createElement("span", null, Ft.max)), /* @__PURE__ */ b.createElement("button", { type: "submit", className: "filter-price-apply", "aria-label": Ft.apply, title: Ft.apply }, /* @__PURE__ */ b.createElement(Ul, { kind: "arrow", size: 13 })))), /* @__PURE__ */ b.createElement(Df, { title: Ft.color }, /* @__PURE__ */ b.createElement("div", { className: "filter-colors" }, av.map((s, o) => /* @__PURE__ */ b.createElement("label", { key: s, className: `filter-color filter-color-${s}` }, /* @__PURE__ */ b.createElement("input", { type: "checkbox", name: "color", value: s, defaultChecked: a("color").includes(s) }), /* @__PURE__ */ b.createElement("span", null, /* @__PURE__ */ b.createElement("i", { "aria-hidden": "true" }), Ft.colors[o]))))), /* @__PURE__ */ b.createElement(Df, { title: Ft.rating }, /* @__PURE__ */ b.createElement("div", { className: "filter-ratings" }, [5, 4, 3, 2, 1].map((s) => /* @__PURE__ */ b.createElement("label", { className: "filter-rating", key: s }, /* @__PURE__ */ b.createElement("input", { type: "checkbox", name: "rating", value: s, checked: h.rating === String(s), "aria-label": Ft.ratingLabel(s), onChange: (o) => {
    o.stopPropagation(), window.location.assign(Ps({ rating: h.rating === String(s) ? "" : String(s), page: 1 }));
  } }), /* @__PURE__ */ b.createElement("span", { dir: "ltr" }, s < 5 ? "≥" : "", zi.format(s), /* @__PURE__ */ b.createElement("i", { "aria-hidden": "true" }, "★")))))), /* @__PURE__ */ b.createElement(Df, { title: Ft.shipping }, ["regular", "economic", "next-day", "instant"].map((s, o) => /* @__PURE__ */ b.createElement("label", { className: "filter-check", key: s, title: o ? Ft.unavailable : void 0 }, /* @__PURE__ */ b.createElement("input", { type: "checkbox", name: "shipping", value: s, defaultChecked: a("shipping").includes(s), disabled: o > 0 }), /* @__PURE__ */ b.createElement("span", null, Ft.shippingNames[o]))))));
}
function s3() {
  const h = Kl === "fa" ? { products: "محصولات", newest: "جدیدترین", ratings: "امتیاز", low: "ارزان‌ترین", high: "گران‌ترین" } : { products: "Products", newest: "Newest", ratings: "Ratings", low: "Price ↑", high: "Price ↓" };
  return /* @__PURE__ */ b.createElement("main", { id: "main", className: "shop-layout shell shop-streamlined shop-dashboard" }, /* @__PURE__ */ b.createElement(c3, null), /* @__PURE__ */ b.createElement("div", { className: "shop-content" }, /* @__PURE__ */ b.createElement("section", { className: "catalog-section", id: "catalog", "aria-label": jt.recommendations }, /* @__PURE__ */ b.createElement("div", { className: "catalog-heading shop-results-toolbar" }, /* @__PURE__ */ b.createElement("div", null, /* @__PURE__ */ b.createElement("h1", { id: "shop-title" }, h.products), /* @__PURE__ */ b.createElement("span", { className: "shop-result-count", "aria-live": "polite" }, zi.format(Rt.totalProducts), " ", jt.results)), /* @__PURE__ */ b.createElement("form", { action: Rt.shopUrl, method: "get", className: "sort-form catalog-sort" }, /* @__PURE__ */ b.createElement("input", { type: "hidden", name: "q", value: Rt.query }), /* @__PURE__ */ b.createElement(f3, null), /* @__PURE__ */ b.createElement("label", { htmlFor: "catalog-sort" }, jt.sort, Kl === "en" ? ":" : ""), /* @__PURE__ */ b.createElement("span", { className: "catalog-sort-control" }, /* @__PURE__ */ b.createElement("span", { className: "catalog-sort-star", "aria-hidden": "true" }, "★"), /* @__PURE__ */ b.createElement("select", { id: "catalog-sort", name: "sort", defaultValue: Rt.sort, onChange: (a) => a.currentTarget.form.requestSubmit() }, /* @__PURE__ */ b.createElement("option", { value: "latest" }, h.newest), /* @__PURE__ */ b.createElement("option", { value: "rating" }, h.ratings), /* @__PURE__ */ b.createElement("option", { value: "price" }, h.low), /* @__PURE__ */ b.createElement("option", { value: "-price" }, h.high)), /* @__PURE__ */ b.createElement(Ul, { kind: "chevron", size: 11 })))), Rt.products.length > 0 ? /* @__PURE__ */ b.createElement("div", { className: "catalog-grid" }, Rt.products.map((a) => /* @__PURE__ */ b.createElement(vE, { key: a.id, product: a }))) : /* @__PURE__ */ b.createElement("div", { className: "empty-state" }, /* @__PURE__ */ b.createElement(Ul, { kind: "search", size: 32 }), /* @__PURE__ */ b.createElement("h3", null, jt.empty), /* @__PURE__ */ b.createElement("p", null, jt.emptyHelp), /* @__PURE__ */ b.createElement("a", { className: "primary-button", href: Rt.shopUrl }, jt.reset)), Rt.pagination.pages > 1 && /* @__PURE__ */ b.createElement("nav", { className: "pagination", "aria-label": jt.page }, Rt.pagination.hasPrevious && /* @__PURE__ */ b.createElement("a", { href: Ps({ page: Rt.pagination.current - 1 }) }, /* @__PURE__ */ b.createElement(Ul, { kind: "back", size: 16 }), jt.previous), /* @__PURE__ */ b.createElement("span", null, jt.page, " ", zi.format(Rt.pagination.current), " / ", zi.format(Rt.pagination.pages)), Rt.pagination.hasNext && /* @__PURE__ */ b.createElement("a", { href: Ps({ page: Rt.pagination.current + 1 }) }, jt.next, /* @__PURE__ */ b.createElement(Ul, { kind: "arrow", size: 16 }))))));
}
function o3() {
  const h = Rt.page === "shop";
  return Sr.useEffect(() => {
    document.title = `CHARSU / ${h ? jt.shop : jt.journey}`;
  }, [h]), /* @__PURE__ */ b.createElement(b.Fragment, null, h ? /* @__PURE__ */ b.createElement(s3, null) : /* @__PURE__ */ b.createElement(r3, null));
}
pE.createRoot(document.getElementById("landing-root")).render(/* @__PURE__ */ b.createElement(o3, null));
