function fb(h) {
  return h && h.__esModule && Object.prototype.hasOwnProperty.call(h, "default") ? h.default : h;
}
var Gd = { exports: {} }, bt = {};
var dp;
function sb() {
  if (dp) return bt;
  dp = 1;
  var h = /* @__PURE__ */ Symbol.for("react.transitional.element"), a = /* @__PURE__ */ Symbol.for("react.portal"), r = /* @__PURE__ */ Symbol.for("react.fragment"), i = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), s = /* @__PURE__ */ Symbol.for("react.consumer"), o = /* @__PURE__ */ Symbol.for("react.context"), d = /* @__PURE__ */ Symbol.for("react.forward_ref"), g = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), _ = /* @__PURE__ */ Symbol.for("react.lazy"), v = /* @__PURE__ */ Symbol.for("react.activity"), b = /* @__PURE__ */ Symbol.for("react.view_transition"), S = Symbol.iterator;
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
  function w() {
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
  function zt(M) {
    var k = { "=": "=0", ":": "=2" };
    return "$" + M.replace(/[=:]/g, function(at) {
      return k[at];
    });
  }
  var _t = /\/+/g;
  function mt(M, k) {
    return typeof M == "object" && M !== null && M.key != null ? zt("" + M.key) : k.toString(36);
  }
  function J(M) {
    switch (M.status) {
      case "fulfilled":
        return M.value;
      case "rejected":
        throw M.reason;
      default:
        switch (typeof M.status == "string" ? M.then(w, w) : (M.status = "pending", M.then(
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
    var Nt = !1;
    if (M === null) Nt = !0;
    else
      switch (yt) {
        case "bigint":
        case "string":
        case "number":
          Nt = !0;
          break;
        case "object":
          switch (M.$$typeof) {
            case h:
            case a:
              Nt = !0;
              break;
            case _:
              return Nt = M._init, $(
                Nt(M._payload),
                k,
                at,
                lt,
                vt
              );
          }
      }
    if (Nt)
      return vt = vt(M), Nt = lt === "" ? "." + mt(M, 0) : lt, W(vt) ? (at = "", Nt != null && (at = Nt.replace(_t, "$&/") + "/"), $(vt, k, at, "", function(xt) {
        return xt;
      })) : vt != null && (I(vt) && (vt = dt(
        vt,
        at + (vt.key == null || M && M.key === vt.key ? "" : ("" + vt.key).replace(
          _t,
          "$&/"
        ) + "/") + Nt
      )), k.push(vt)), 1;
    Nt = 0;
    var nt = lt === "" ? "." : lt + ":";
    if (W(M))
      for (var ft = 0; ft < M.length; ft++)
        lt = M[ft], yt = nt + mt(lt, ft), Nt += $(
          lt,
          k,
          at,
          yt,
          vt
        );
    else if (ft = x(M), typeof ft == "function")
      for (M = ft.call(M), ft = 0; !(lt = M.next()).done; )
        lt = lt.value, yt = nt + mt(lt, ft++), Nt += $(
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
    return Nt;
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
  function Lt(M) {
    var k = Q.T, at = {};
    at.types = k !== null ? k.types : null, Q.T = at;
    try {
      var lt = M(), vt = Q.S;
      vt !== null && vt(at, lt), typeof lt == "object" && lt !== null && typeof lt.then == "function" && lt.then(w, C);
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
    } else Lt(de.bind(null, M));
  }
  var Je = {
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
  return bt.Activity = v, bt.Children = Je, bt.Component = L, bt.Fragment = r, bt.Profiler = c, bt.PureComponent = B, bt.StrictMode = i, bt.Suspense = g, bt.ViewTransition = b, bt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Q, bt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(M) {
      return Q.H.useMemoCache(M);
    }
  }, bt.addTransitionType = de, bt.cache = function(M) {
    return function() {
      return M.apply(null, arguments);
    };
  }, bt.cacheSignal = function() {
    return null;
  }, bt.cloneElement = function(M, k, at) {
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
      for (var Nt = Array(yt), nt = 0; nt < yt; nt++)
        Nt[nt] = arguments[nt + 2];
      lt.children = Nt;
    }
    return K(M.type, vt, lt);
  }, bt.createContext = function(M) {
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
  }, bt.createElement = function(M, k, at) {
    var lt, vt = {}, yt = null;
    if (k != null)
      for (lt in k.key !== void 0 && (yt = "" + k.key), k)
        F.call(k, lt) && lt !== "key" && lt !== "__self" && lt !== "__source" && (vt[lt] = k[lt]);
    var Nt = arguments.length - 2;
    if (Nt === 1) vt.children = at;
    else if (1 < Nt) {
      for (var nt = Array(Nt), ft = 0; ft < Nt; ft++)
        nt[ft] = arguments[ft + 2];
      vt.children = nt;
    }
    if (M && M.defaultProps)
      for (lt in Nt = M.defaultProps, Nt)
        vt[lt] === void 0 && (vt[lt] = Nt[lt]);
    return K(M, yt, vt);
  }, bt.createRef = function() {
    return { current: null };
  }, bt.forwardRef = function(M) {
    return { $$typeof: d, render: M };
  }, bt.isValidElement = I, bt.lazy = function(M) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: M },
      _init: ot
    };
  }, bt.memo = function(M, k) {
    return {
      $$typeof: y,
      type: M,
      compare: k === void 0 ? null : k
    };
  }, bt.startTransition = Lt, bt.unstable_useCacheRefresh = function() {
    return Q.H.useCacheRefresh();
  }, bt.use = function(M) {
    return Q.H.use(M);
  }, bt.useActionState = function(M, k, at) {
    return Q.H.useActionState(M, k, at);
  }, bt.useCallback = function(M, k) {
    return Q.H.useCallback(M, k);
  }, bt.useContext = function(M) {
    return Q.H.useContext(M);
  }, bt.useDebugValue = function() {
  }, bt.useDeferredValue = function(M, k) {
    return Q.H.useDeferredValue(M, k);
  }, bt.useEffect = function(M, k) {
    return Q.H.useEffect(M, k);
  }, bt.useEffectEvent = function(M) {
    return Q.H.useEffectEvent(M);
  }, bt.useId = function() {
    return Q.H.useId();
  }, bt.useImperativeHandle = function(M, k, at) {
    return Q.H.useImperativeHandle(M, k, at);
  }, bt.useInsertionEffect = function(M, k) {
    return Q.H.useInsertionEffect(M, k);
  }, bt.useLayoutEffect = function(M, k) {
    return Q.H.useLayoutEffect(M, k);
  }, bt.useMemo = function(M, k) {
    return Q.H.useMemo(M, k);
  }, bt.useOptimistic = function(M, k) {
    return Q.H.useOptimistic(M, k);
  }, bt.useReducer = function(M, k, at) {
    return Q.H.useReducer(M, k, at);
  }, bt.useRef = function(M) {
    return Q.H.useRef(M);
  }, bt.useState = function(M) {
    return Q.H.useState(M);
  }, bt.useSyncExternalStore = function(M, k, at) {
    return Q.H.useSyncExternalStore(
      M,
      k,
      at
    );
  }, bt.useTransition = function() {
    return Q.H.useTransition();
  }, bt.version = "19.3.1", bt;
}
var mp;
function A0() {
  return mp || (mp = 1, Gd.exports = sb()), Gd.exports;
}
var Sr = A0();
const E = /* @__PURE__ */ fb(Sr);
var Vd = { exports: {} }, zc = {}, jd = { exports: {} }, Zd = {};
var gp;
function ob() {
  return gp || (gp = 1, (function(h) {
    function a(J, $) {
      var tt = J.length;
      J.push($);
      t: for (; 0 < tt; ) {
        var ot = tt - 1 >>> 1, C = J[ot];
        if (0 < c(C, $))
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
        t: for (var ot = 0, C = J.length, Lt = C >>> 1; ot < Lt; ) {
          var de = 2 * (ot + 1) - 1, Je = J[de], M = de + 1, k = J[M];
          if (0 > c(Je, tt))
            M < C && 0 > c(k, Je) ? (J[ot] = k, J[M] = tt, ot = M) : (J[ot] = Je, J[de] = tt, ot = de);
          else if (M < C && 0 > c(k, tt))
            J[ot] = k, J[M] = tt, ot = M;
          else break t;
        }
      }
      return $;
    }
    function c(J, $) {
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
    var g = [], y = [], _ = 1, v = null, b = 3, S = !1, x = !1, T = !1, R = !1, X = typeof setTimeout == "function" ? setTimeout : null, L = typeof clearTimeout == "function" ? clearTimeout : null, Z = typeof setImmediate < "u" ? setImmediate : null;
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
    var W = !1, w = -1, Q = 5, F = -1;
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
            x = !1, T && (T = !1, L(w), w = -1), S = !0;
            var tt = b;
            try {
              e: {
                for (B(J), v = r(g); v !== null && !(v.expirationTime > J && K()); ) {
                  var ot = v.callback;
                  if (typeof ot == "function") {
                    v.callback = null, b = v.priorityLevel;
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
                  var Lt = r(y);
                  Lt !== null && mt(
                    G,
                    Lt.startTime - J
                  ), $ = !1;
                }
              }
              break t;
            } finally {
              v = null, b = tt, S = !1;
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
      var zt = new MessageChannel(), _t = zt.port2;
      zt.port1.onmessage = dt, I = function() {
        _t.postMessage(null);
      };
    } else
      I = function() {
        X(dt, 0);
      };
    function mt(J, $) {
      w = X(function() {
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
      return b;
    }, h.unstable_next = function(J) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var $ = 3;
          break;
        default:
          $ = b;
      }
      var tt = b;
      b = $;
      try {
        return J();
      } finally {
        b = tt;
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
      var tt = b;
      b = J;
      try {
        return $();
      } finally {
        b = tt;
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
      }, tt > ot ? (J.sortIndex = tt, a(y, J), r(g) === null && J === r(y) && (T ? (L(w), w = -1) : T = !0, mt(G, tt - ot))) : (J.sortIndex = C, a(g, J), x || S || (x = !0, W || (W = !0, I()))), J;
    }, h.unstable_shouldYield = K, h.unstable_wrapCallback = function(J) {
      var $ = b;
      return function() {
        var tt = b;
        b = $;
        try {
          return J.apply(this, arguments);
        } finally {
          b = tt;
        }
      };
    };
  })(Zd)), Zd;
}
var _p;
function hb() {
  return _p || (_p = 1, jd.exports = ob()), jd.exports;
}
var Qd = { exports: {} }, ml = {};
var pp;
function db() {
  if (pp) return ml;
  pp = 1;
  var h = A0();
  function a(_) {
    var v = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        v += "&args[]=" + encodeURIComponent(arguments[b]);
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
  }, c = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.recoverable"), o = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function d(_, v, b) {
    var S = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: S == null ? null : S === o ? o : "" + S,
      children: _,
      containerInfo: v,
      implementation: b
    };
  }
  var g = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(_, v) {
    if (_ === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return ml.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, ml.browser = function(_) {
    return { $$typeof: s, _reason: _ };
  }, ml.createPortal = function(_, v) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(a(299));
    return d(_, v, null, b);
  }, ml.flushSync = function(_) {
    var v = g.T, b = i.p;
    try {
      if (g.T = null, i.p = 2, _) return _();
    } finally {
      g.T = v, i.p = b, i.d.f();
    }
  }, ml.preconnect = function(_, v) {
    typeof _ == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, i.d.C(_, v));
  }, ml.prefetchDNS = function(_) {
    typeof _ == "string" && i.d.D(_);
  }, ml.preinit = function(_, v) {
    if (typeof _ == "string" && v && typeof v.as == "string") {
      var b = v.as, S = y(b, v.crossOrigin), x = typeof v.integrity == "string" ? v.integrity : void 0, T = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      b === "style" ? i.d.S(
        _,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: S,
          integrity: x,
          fetchPriority: T
        }
      ) : b === "script" && i.d.X(_, {
        crossOrigin: S,
        integrity: x,
        fetchPriority: T,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, ml.preinitModule = function(_, v) {
    if (typeof _ == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var b = y(
            v.as,
            v.crossOrigin
          );
          i.d.M(_, {
            crossOrigin: b,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && i.d.M(_);
  }, ml.preload = function(_, v) {
    if (typeof _ == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var b = v.as, S = y(b, v.crossOrigin);
      i.d.L(_, b, {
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
  }, ml.preloadModule = function(_, v) {
    if (typeof _ == "string")
      if (v) {
        var b = y(v.as, v.crossOrigin);
        i.d.m(_, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: b,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else i.d.m(_);
  }, ml.requestFormReset = function(_) {
    i.d.r(_);
  }, ml.unstable_batchedUpdates = function(_, v) {
    return _(v);
  }, ml.useFormState = function(_, v, b) {
    return g.H.useFormState(_, v, b);
  }, ml.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, ml.version = "19.3.1", ml;
}
var vp;
function mb() {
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
  return h(), Qd.exports = db(), Qd.exports;
}
var yp;
function gb() {
  if (yp) return zc;
  yp = 1;
  var h = hb(), a = A0(), r = mb();
  function i(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c(t) {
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
      var f = u.alternate;
      if (f === null) {
        if (n = u.return, n !== null) {
          l = n;
          continue;
        }
        break;
      }
      if (u.child === f.child) {
        for (f = u.child; f; ) {
          if (f === l) return g(u), t;
          if (f === n) return g(u), e;
          f = f.sibling;
        }
        throw Error(i(188));
      }
      if (l.return !== n.return) l = u, n = f;
      else {
        for (var m = !1, p = u.child; p; ) {
          if (p === l) {
            m = !0, l = u, n = f;
            break;
          }
          if (p === n) {
            m = !0, n = u, l = f;
            break;
          }
          p = p.sibling;
        }
        if (!m) {
          for (p = f.child; p; ) {
            if (p === l) {
              m = !0, l = f, n = u;
              break;
            }
            if (p === n) {
              m = !0, n = f, l = u;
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
  function v(t, e, l, n, u, f) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, n, u, f) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && v(
        t.child,
        e,
        l,
        n,
        u,
        f
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function b(t) {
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
    var e = [null, null], l = b(t);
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
    for (var f = e; f; f = l(f)) u++;
    for (; 0 < n - u; ) t = l(t), n--;
    for (; 0 < u - n; ) e = l(e), u--;
    for (; n--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var w = Object.assign, Q = /* @__PURE__ */ Symbol.for("react.element"), F = /* @__PURE__ */ Symbol.for("react.transitional.element"), K = /* @__PURE__ */ Symbol.for("react.portal"), dt = /* @__PURE__ */ Symbol.for("react.fragment"), I = /* @__PURE__ */ Symbol.for("react.strict_mode"), zt = /* @__PURE__ */ Symbol.for("react.profiler"), _t = /* @__PURE__ */ Symbol.for("react.consumer"), mt = /* @__PURE__ */ Symbol.for("react.context"), J = /* @__PURE__ */ Symbol.for("react.forward_ref"), $ = /* @__PURE__ */ Symbol.for("react.suspense"), tt = /* @__PURE__ */ Symbol.for("react.suspense_list"), ot = /* @__PURE__ */ Symbol.for("react.memo"), C = /* @__PURE__ */ Symbol.for("react.lazy"), Lt = /* @__PURE__ */ Symbol.for("react.activity"), de = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Je = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), M = /* @__PURE__ */ Symbol.for("react.view_transition"), k = /* @__PURE__ */ Symbol.for("react.recoverable"), at = Symbol.iterator;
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
      case zt:
        return "Profiler";
      case I:
        return "StrictMode";
      case $:
        return "Suspense";
      case tt:
        return "SuspenseList";
      case Lt:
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
  var Nt = Array.isArray, nt = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ft = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, xt = {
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
  function Dt(t, e) {
    De++, me[De] = t.current, t.current = e;
  }
  var qe = _e(null), Hl = _e(null), Kt = _e(null), ql = _e(null);
  function en(t, e) {
    switch (Dt(Kt, e), Dt(Hl, t), Dt(qe, null), e.nodeType) {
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
    Y(qe), Dt(qe, t);
  }
  function Yl() {
    Y(qe), Y(Hl), Y(Kt);
  }
  function Me(t) {
    var e = t.memoizedState;
    e !== null && (sr._currentValue = e.memoizedState, Dt(ql, t)), e = qe.current;
    var l = T1(e, t.type);
    e !== l && (Dt(Hl, t), Dt(qe, l));
  }
  function ln(t) {
    Hl.current === t && (Y(qe), Y(Hl)), ql.current === t && (Y(ql), sr._currentValue = xt);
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
      var f = n.DetermineComponentFrameRoot(), m = f[0], p = f[1];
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
  var an = Object.prototype.hasOwnProperty, $n = h.unstable_scheduleCallback, Wn = h.unstable_cancelCallback, Pn = h.unstable_shouldYield, Ea = h.unstable_requestPaint, gt = h.unstable_now, ba = h.unstable_getCurrentPriorityLevel, Ll = h.unstable_ImmediatePriority, Xl = h.unstable_UserBlockingPriority, pl = h.unstable_NormalPriority, Sa = h.unstable_LowPriority, Ta = h.unstable_IdlePriority, Vn = h.log, Yi = h.unstable_setDisableYieldValue, Et = null, ct = null;
  function Rt(t) {
    if (typeof Vn == "function" && Yi(t), ct && typeof ct.setStrictMode == "function")
      try {
        ct.setStrictMode(Et, t);
      } catch {
      }
  }
  var P = Math.clz32 ? Math.clz32 : Ot, Tt = Math.log, ht = Math.LN2;
  function Ot(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Tt(t) / ht | 0) | 0;
  }
  var Ee = 256, Ut = 262144, fe = 4194304;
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
    var u = 0, f = t.suspendedLanes, m = t.pingedLanes;
    t = t.warmLanes;
    var p = n & 134217727;
    return p !== 0 ? (n = p & ~f, n !== 0 ? u = pe(n) : (m &= p, m !== 0 ? u = pe(m) : l || (l = p & ~t, l !== 0 && (u = pe(l))))) : (p = n & ~f, p !== 0 ? u = pe(p) : m !== 0 ? u = pe(m) : l || (l = n & ~t, l !== 0 && (u = pe(l)))), u === 0 ? 0 : e !== 0 && e !== u && (e & f) === 0 && (f = u & -u, l = e & -e, f >= l || f === 32 && (l & 4194048) !== 0) ? e : u;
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
    var t = fe;
    return fe <<= 1, (fe & 62914560) === 0 && (fe = 4194304), t;
  }
  function rl(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function vl(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Fe(t, e, l, n, u, f) {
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
    n !== 0 && Ye(t, n, 0), f !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= f & ~(m & ~e));
  }
  function Ye(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var n = 31 - P(e);
    t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930;
  }
  function $e(t, e) {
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
    var t = ft.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : up(t.type));
  }
  function rn(t, e) {
    var l = ft.p;
    try {
      return ft.p = t, e();
    } finally {
      ft.p = l;
    }
  }
  var cn = Math.random().toString(36).slice(2), Le = "__reactFiber$" + cn, Xe = "__reactProps$" + cn, cl = "__reactContainer$" + cn, ka = "__reactEvents$" + cn, Ou = "__reactListeners$" + cn, ta = "__reactHandles$" + cn, lm = "__reactResources$" + cn, qr = "__reactMarker$" + cn, cf = "__reactLoad$" + cn;
  function ff(t) {
    delete t[Le], delete t[Xe], delete t[Ou], delete t[ta];
  }
  function Bi(t) {
    var e;
    if (e = t[Le]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[cl] || l[Le]) {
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
    if (t = t[Le] || t[cl]) {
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
  function tl(t) {
    t[qr] = !0;
  }
  function nm(t) {
    t[cf] = void 0;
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
  function cm() {
    var t = kt;
    return kt = !1, t;
  }
  function sf(t, e, l) {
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
  function of(t, e, l) {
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
  function fn(t) {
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
  function fm(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Ay(t, e, l) {
    var n = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var u = n.get, f = n.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(m) {
          l = "" + m, f.call(this, m);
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
      var e = fm(t) ? "checked" : "value";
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
    return t && (n = fm(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== l ? (e.setValue(t), !0) : !1;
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
  function vo(t, e, l, n, u, f, m, p) {
    t.name = "", m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? t.type = m : t.removeAttribute("type"), e != null ? m === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + fn(e)) : t.value !== "" + fn(e) && (t.value = "" + fn(e)) : m !== "submit" && m !== "reset" || t.removeAttribute("value"), e != null ? m === "number" && t.value == e ? yo(t, fn(t.value)) : yo(t, fn(e)) : l != null ? yo(t, fn(l)) : n != null && t.removeAttribute("value"), u == null && f != null && (t.defaultChecked = !!f), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" ? t.name = "" + fn(p) : t.removeAttribute("name");
  }
  function om(t, e, l, n, u, f, m, p) {
    if (f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (t.type = f), e != null || l != null) {
      if (!(f !== "submit" && f !== "reset" || e != null)) {
        po(t);
        return;
      }
      l = l != null ? "" + fn(l) : "", e = e != null ? "" + fn(e) : l, p || e === t.value || (t.value = e), t.defaultValue = e;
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
      for (l = "" + fn(l), e = null, u = 0; u < t.length; u++) {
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
    if (e != null && (e = "" + fn(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + fn(l) : "";
  }
  function dm(t, e, l, n) {
    if (e == null) {
      if (n != null) {
        if (l != null) throw Error(i(92));
        if (Nt(n)) {
          if (1 < n.length) throw Error(i(93));
          n = n[0];
        }
        l = n;
      }
      l == null && (l = ""), e = l;
    }
    l = fn(e), t.defaultValue = l, n = t.textContent, n === l && n !== "" && n !== null && (t.value = n), po(t);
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
      for (var f in e)
        e.hasOwnProperty(f) && mm(t, f, e[f]);
  }
  function Eo(t) {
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
  ]), Uy = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function hf(t) {
    return Uy.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function ea() {
  }
  var bo = null;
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
  var Ka = null, Mo = null, df = null;
  function vm() {
    if (df) return df;
    var t, e = Mo, l = e.length, n, u = "value" in Ka ? Ka.value : Ka.textContent, f = u.length;
    for (t = 0; t < l && e[t] === u[t]; t++) ;
    var m = l - t;
    for (n = 1; n <= m && e[l - n] === u[f - n]; n++) ;
    return df = u.slice(t, 1 < n ? 1 - n : void 0);
  }
  function mf(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function gf() {
    return !0;
  }
  function ym() {
    return !1;
  }
  function Ml(t) {
    function e(l, n, u, f, m) {
      this._reactName = l, this._targetInst = u, this.type = n, this.nativeEvent = f, this.target = m, this.currentTarget = null;
      for (var p in t)
        t.hasOwnProperty(p) && (l = t[p], this[p] = l ? l(f) : f[p]);
      return this.isDefaultPrevented = (f.defaultPrevented != null ? f.defaultPrevented : f.returnValue === !1) ? gf : ym, this.isPropagationStopped = ym, this;
    }
    return w(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = gf);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = gf);
      },
      persist: function() {
      },
      isPersistent: gf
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
  }, _f = Ml(Ja), Xr = w({}, Ja, { view: 0, detail: 0 }), wy = Ml(Xr), zo, xo, Gr, pf = w({}, Xr, {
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
  }), Em = Ml(pf), Hy = w({}, pf, { dataTransfer: 0 }), qy = Ml(Hy), Yy = w({}, Xr, { relatedTarget: 0 }), Co = Ml(Yy), By = w({}, Ja, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ly = Ml(By), Xy = w({}, Ja, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Gy = Ml(Xy), Vy = w({}, Ja, { data: 0 }), bm = Ml(Vy), jy = {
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
  var Ky = w({}, Xr, {
    key: function(t) {
      if (t.key) {
        var e = jy[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = mf(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Zy[t.keyCode] || "Unidentified" : "";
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
      return t.type === "keypress" ? mf(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? mf(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Jy = Ml(Ky), Fy = w({}, pf, {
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
  }), Sm = Ml(Fy), $y = w({}, Ja, { submitter: 0 }), Wy = Ml($y), Py = w({}, Xr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ao
  }), Iy = Ml(Py), t2 = w({}, Ja, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), e2 = Ml(t2), l2 = w({}, pf, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), n2 = Ml(l2), a2 = w({}, Ja, {
    newState: 0,
    oldState: 0,
    source: 0
  }), i2 = Ml(a2), u2 = [9, 13, 27, 32], No = Ma && "CompositionEvent" in window, Vr = null;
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
  function c2(t, e) {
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
  function f2(t, e) {
    if (Ru)
      return t === "compositionend" || !No && zm(t, e) ? (t = vm(), df = Mo = Ka = null, Ru = !1, t) : null;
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
    Nu ? Du ? Du.push(n) : Du = [n] : Nu = n, e = vs(e, "onChange"), 0 < e.length && (l = new _f(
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
  function vf(t) {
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
  function Um() {
    jr && (jr.detachEvent("onpropertychange", wm), Zr = jr = null);
  }
  function wm(t) {
    if (t.propertyName === "value" && vf(Zr)) {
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
    t === "focusin" ? (Um(), jr = e, Zr = l, jr.attachEvent("onpropertychange", wm)) : t === "focusout" && Um();
  }
  function d2(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return vf(Zr);
  }
  function m2(t, e) {
    if (t === "click") return vf(e);
  }
  function g2(t, e) {
    if (t === "input" || t === "change")
      return vf(e);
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
  function Uo(t) {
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
    for (var e = Uo(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Uo(t.document);
    }
    return e;
  }
  function wo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var p2 = Ma && "documentMode" in document && 11 >= document.documentMode, Uu = null, Ho = null, kr = null, qo = !1;
  function Lm(t, e, l) {
    var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    qo || Uu == null || Uu !== Uo(n) || (n = Uu, "selectionStart" in n && wo(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), kr && Qr(kr, n) || (kr = n, n = vs(Ho, "onSelect"), 0 < n.length && (e = new _f(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: n }), e.target = Uu)));
  }
  function Xi(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var wu = {
    animationend: Xi("Animation", "AnimationEnd"),
    animationiteration: Xi("Animation", "AnimationIteration"),
    animationstart: Xi("Animation", "AnimationStart"),
    transitionrun: Xi("Transition", "TransitionRun"),
    transitionstart: Xi("Transition", "TransitionStart"),
    transitioncancel: Xi("Transition", "TransitionCancel"),
    transitionend: Xi("Transition", "TransitionEnd")
  }, Yo = {}, Xm = {};
  Ma && (Xm = document.createElement("div").style, "AnimationEvent" in window || (delete wu.animationend.animation, delete wu.animationiteration.animation, delete wu.animationstart.animation), "TransitionEvent" in window || delete wu.transitionend.transition);
  function Gi(t) {
    if (Yo[t]) return Yo[t];
    if (!wu[t]) return t;
    var e = wu[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Xm)
        return Yo[t] = e[l];
    return t;
  }
  var Gm = Gi("animationend"), Vm = Gi("animationiteration"), jm = Gi("animationstart"), v2 = Gi("transitionrun"), y2 = Gi("transitionstart"), E2 = Gi("transitioncancel"), Zm = Gi("transitionend"), Qm = /* @__PURE__ */ new Map(), Bo = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Bo.push("scrollEnd");
  function jn(t, e) {
    Qm.set(t, e), Li(e, [t]);
  }
  var b2 = 0;
  function za(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Kn.identifierPrefix;
    var l = b2++;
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
  var yf = typeof reportError == "function" ? reportError : function(t) {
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
  function Ef() {
    for (var t = Hu, e = Lo = Hu = 0; e < t; ) {
      var l = Cn[e];
      Cn[e++] = null;
      var n = Cn[e];
      Cn[e++] = null;
      var u = Cn[e];
      Cn[e++] = null;
      var f = Cn[e];
      if (Cn[e++] = null, n !== null && u !== null) {
        var m = n.pending;
        m === null ? u.next = u : (u.next = m.next, m.next = u), n.pending = u;
      }
      f !== 0 && Km(l, u, f);
    }
  }
  function bf(t, e, l, n) {
    Cn[Hu++] = t, Cn[Hu++] = e, Cn[Hu++] = l, Cn[Hu++] = n, Lo |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
  }
  function Xo(t, e, l, n) {
    return bf(t, e, l, n), Sf(t);
  }
  function Vi(t, e) {
    return bf(t, null, null, e), Sf(t);
  }
  function Km(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var u = !1, f = t.return; f !== null; )
      f.childLanes |= l, n = f.alternate, n !== null && (n.childLanes |= l), f.tag === 22 && (t = f.stateNode, t === null || t._visibility & 1 || (u = !0)), t = f, f = f.return;
    return t.tag === 3 ? (f = t.stateNode, u && e !== null && (u = 31 - P(l), t = f.hiddenUpdates, n = t[u], n === null ? t[u] = [e] : n.push(e), e.lane = l | 536870912), f) : null;
  }
  function Sf(t) {
    if (50 < mc)
      throw mc = 0, os = null, Error(i(185));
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
  function Tf(t, e, l, n, u, f) {
    var m = 0;
    if (n = t, typeof n == "function") Go(n) && (m = 1);
    else if (typeof n == "string")
      m = $E(
        t,
        l,
        qe.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (n) {
        case Lt:
          return t = Gl(31, l, e, u), t.elementType = Lt, t.lanes = f, t;
        case dt:
          return ji(l.children, u, f, e);
        case I:
          m = 8, u |= 24;
          break;
        case zt:
          return t = Gl(12, l, e, u | 2), t.elementType = zt, t.lanes = f, t;
        case $:
          return t = Gl(13, l, e, u), t.elementType = $, t.lanes = f, t;
        case tt:
          return t = Gl(19, l, e, u), t.elementType = tt, t.lanes = f, t;
        case de:
        case M:
          return t = u | 32, t = Gl(30, l, e, t), t.elementType = M, t.lanes = f, t.stateNode = {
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
    return e = Gl(m, l, e, u), e.elementType = t, e.type = n, e.lanes = f, e;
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
  var Yu = [], Bu = 0, Of = null, Kr = 0, Nn = [], Dn = 0, Fa = null, la = 1, na = "";
  function Aa(t, e) {
    Yu[Bu++] = Kr, Yu[Bu++] = Of, Of = t, Kr = e;
  }
  function Wm(t, e, l) {
    Nn[Dn++] = la, Nn[Dn++] = na, Nn[Dn++] = Fa, Fa = t;
    var n = la;
    t = na;
    var u = 32 - P(n) - 1;
    n &= ~(1 << u), l += 1;
    var f = 32 - P(e) + u;
    if (30 < f) {
      var m = u - u % 5;
      f = (n & (1 << m) - 1).toString(32), n >>= m, u -= m, la = 1 << 32 - P(e) + u | l << u | n, na = f + t;
    } else
      la = 1 << f | l << u | n, na = t;
  }
  function Mf(t) {
    t.return !== null && (Aa(t, 1), Wm(t, 1, 0));
  }
  function Zo(t) {
    for (; t === Of; )
      Of = Yu[--Bu], Yu[Bu] = null, Kr = Yu[--Bu], Yu[Bu] = null;
    for (; t === Fa; )
      Fa = Nn[--Dn], Nn[Dn] = null, na = Nn[--Dn], Nn[Dn] = null, la = Nn[--Dn], Nn[Dn] = null;
  }
  function Pm(t, e) {
    Nn[Dn++] = la, Nn[Dn++] = na, Nn[Dn++] = Fa, la = e.id, na = e.overflow, Fa = t;
  }
  var el = null, oe = null, wt = !1, $a = null, Rn = !1, Qo = Error(i(519));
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
        Gt("cancel", e), Gt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Gt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < _c.length; l++)
          Gt(_c[l], e);
        break;
      case "source":
        Gt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Gt("error", e), Gt("load", e);
        break;
      case "details":
        Gt("toggle", e);
        break;
      case "input":
        Gt("invalid", e), om(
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
        Gt("invalid", e);
        break;
      case "textarea":
        Gt("invalid", e), dm(e, n.value, n.defaultValue, n.children);
    }
    l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || n.suppressHydrationWarning === !0 || E1(e.textContent, l) ? (n.popover != null && (Gt("beforetoggle", e), Gt("toggle", e)), n.onScroll != null && Gt("scroll", e), n.onScrollEnd != null && Gt("scrollend", e), n.onClick != null && (e.onclick = ea), e = !0) : e = !1, e || Wa(t, !0);
  }
  function zf(t) {
    for (el = t.return; el; )
      switch (el.tag) {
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
          el = el.return;
      }
  }
  function Lu(t) {
    if (t !== el) return !1;
    if (!wt) return zf(t), wt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || bd(t.type, t.memoizedProps)), l = !l), l && oe && Wa(t), zf(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(i(317));
      oe = L1(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(i(317));
      oe = L1(t);
    } else
      e === 27 ? (e = oe, di(t.type) ? (t = Nd, Nd = null, oe = t) : oe = e) : oe = el ? wn(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Zi() {
    oe = el = null, wt = !1;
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
    Dt(Ko, e._currentValue), e._currentValue = l;
  }
  function Da(t) {
    t._currentValue = Ko.current, Y(Ko);
  }
  function xf(t, e, l) {
    for (; t !== null; ) {
      var n = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Jo(t, e, l, n) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var f = u.dependencies;
      if (f !== null) {
        var m = u.child;
        f = f.firstContext;
        t: for (; f !== null; ) {
          var p = f;
          f = u;
          for (var O = 0; O < e.length; O++)
            if (p.context === e[O]) {
              f.lanes |= l, p = f.alternate, p !== null && (p.lanes |= l), xf(
                f.return,
                l,
                t
              ), n || (m = null);
              break t;
            }
          f = p.next;
        }
      } else if (u.tag === 18) {
        if (m = u.return, m === null) throw Error(i(341));
        m.lanes |= l, f = m.alternate, f !== null && (f.lanes |= l), xf(m, l, t), m = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= l, m = u.alternate, m !== null && (m.lanes |= l), xf(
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
    for (var u = e, f = !1; u !== null; ) {
      if (!f) {
        if ((u.flags & 524288) !== 0) f = !0;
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
  function Cf(t) {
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
  function Af(t, e) {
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
          var f = l[u];
          n.indexOf(f) === -1 && n.push(f);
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
  function Nf(t, e) {
    e === null ? Dt(Fi, Fi.current) : Dt(Fi, e.pool);
  }
  function ag() {
    var t = Wo();
    return t === null ? null : { parent: Ge._currentValue, pool: t };
  }
  var Gu = Error(i(460)), Po = Error(i(474)), Df = Error(i(542)), Rf = { then: function() {
  } };
  function ig(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function ug(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(ea, ea), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, cg(t), t === void 0 && !("reason" in e) ? Error(i(600)) : t;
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
            throw t = e.reason, cg(t), t;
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
  function cg(t) {
    if (t === Gu || t === Df)
      throw Error(i(483));
  }
  var Vu = null, Pr = 0;
  function Uf(t) {
    var e = Pr;
    return Pr += 1, Vu === null && (Vu = []), ug(Vu, t, e);
  }
  function Ia(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function wf(t, e) {
    throw e.$$typeof === Q ? Error(i(525)) : (t = Object.prototype.toString.call(e), Error(
      i(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function fg(t) {
    function e(N, z) {
      if (t) {
        var U = N.deletions;
        U === null ? (N.deletions = [z], N.flags |= 16) : U.push(z);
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
    function f(N, z, U) {
      return N.index = U, t ? (U = N.alternate, U !== null ? (U = U.index, U < z ? (N.flags |= 2, z) : U) : (N.flags |= 134217730, z)) : (N.flags |= 1048576, z);
    }
    function m(N) {
      return t && N.alternate === null && (N.flags |= 134217730), N;
    }
    function p(N, z, U, V) {
      return z === null || z.tag !== 6 ? (z = Vo(U, N.mode, V), z.return = N, z) : (z = u(z, U), z.return = N, z);
    }
    function O(N, z, U, V) {
      var it = U.type;
      return it === dt ? (N = q(
        N,
        z,
        U.props.children,
        V,
        U.key
      ), Ia(N, U), N) : z !== null && (z.elementType === it || typeof it == "object" && it !== null && it.$$typeof === C && $i(it) === z.type) ? (z = u(z, U.props), Ia(z, U), z.return = N, z) : (z = Tf(
        U.type,
        U.key,
        U.props,
        null,
        N.mode,
        V
      ), Ia(z, U), z.return = N, z);
    }
    function D(N, z, U, V) {
      return z === null || z.tag !== 4 || z.stateNode.containerInfo !== U.containerInfo || z.stateNode.implementation !== U.implementation ? (z = jo(U, N.mode, V), z.return = N, z) : (z = u(z, U.children || []), z.return = N, z);
    }
    function q(N, z, U, V, it) {
      return z === null || z.tag !== 7 ? (z = ji(
        U,
        N.mode,
        V,
        it
      ), z.return = N, z) : (z = u(z, U), z.return = N, z);
    }
    function j(N, z, U) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return z = Vo(
          "" + z,
          N.mode,
          U
        ), z.return = N, z;
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case F:
            return U = Tf(
              z.type,
              z.key,
              z.props,
              null,
              N.mode,
              U
            ), Ia(U, z), U.return = N, U;
          case K:
            return z = jo(
              z,
              N.mode,
              U
            ), z.return = N, z;
          case C:
            return z = $i(z), j(N, z, U);
        }
        if (Nt(z) || lt(z))
          return z = ji(
            z,
            N.mode,
            U,
            null
          ), z.return = N, z;
        if (typeof z.then == "function")
          return j(N, Uf(z), U);
        if (z.$$typeof === mt)
          return j(
            N,
            Af(N, z),
            U
          );
        wf(N, z);
      }
      return null;
    }
    function A(N, z, U, V) {
      var it = z !== null ? z.key : null;
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return it !== null ? null : p(N, z, "" + U, V);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case F:
            return U.key === it ? O(N, z, U, V) : null;
          case K:
            return U.key === it ? D(N, z, U, V) : null;
          case C:
            return U = $i(U), A(N, z, U, V);
        }
        if (Nt(U) || lt(U))
          return it !== null ? null : q(N, z, U, V, null);
        if (typeof U.then == "function")
          return A(
            N,
            z,
            Uf(U),
            V
          );
        if (U.$$typeof === mt)
          return A(
            N,
            z,
            Af(N, U),
            V
          );
        wf(N, U);
      }
      return null;
    }
    function H(N, z, U, V, it) {
      if (typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint")
        return N = N.get(U) || null, p(z, N, "" + V, it);
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case F:
            return N = N.get(
              V.key === null ? U : V.key
            ) || null, O(z, N, V, it);
          case K:
            return N = N.get(
              V.key === null ? U : V.key
            ) || null, D(z, N, V, it);
          case C:
            return V = $i(V), H(
              N,
              z,
              U,
              V,
              it
            );
        }
        if (Nt(V) || lt(V))
          return N = N.get(U) || null, q(z, N, V, it, null);
        if (typeof V.then == "function")
          return H(
            N,
            z,
            U,
            Uf(V),
            it
          );
        if (V.$$typeof === mt)
          return H(
            N,
            z,
            U,
            Af(z, V),
            it
          );
        wf(z, V);
      }
      return null;
    }
    function et(N, z, U, V) {
      for (var it = null, jt = null, st = z, pt = z = 0, Ze = null; st !== null && pt < U.length; pt++) {
        st.index > pt ? (Ze = st, st = null) : Ze = st.sibling;
        var Qt = A(
          N,
          st,
          U[pt],
          V
        );
        if (Qt === null) {
          st === null && (st = Ze);
          break;
        }
        t && st && Qt.alternate === null && e(N, st), z = f(Qt, z, pt), jt === null ? it = Qt : jt.sibling = Qt, jt = Qt, st = Ze;
      }
      if (pt === U.length)
        return l(N, st), wt && Aa(N, pt), it;
      if (st === null) {
        for (; pt < U.length; pt++)
          st = j(N, U[pt], V), st !== null && (z = f(
            st,
            z,
            pt
          ), jt === null ? it = st : jt.sibling = st, jt = st);
        return wt && Aa(N, pt), it;
      }
      for (st = n(st); pt < U.length; pt++)
        Ze = H(
          st,
          N,
          pt,
          U[pt],
          V
        ), Ze !== null && (t && (Qt = Ze.alternate, Qt !== null && st.delete(Qt.key === null ? pt : Qt.key)), z = f(
          Ze,
          z,
          pt
        ), jt === null ? it = Ze : jt.sibling = Ze, jt = Ze);
      return t && st.forEach(function(vi) {
        return e(N, vi);
      }), wt && Aa(N, pt), it;
    }
    function rt(N, z, U, V) {
      if (U == null) throw Error(i(151));
      for (var it = null, jt = null, st = z, pt = z = 0, Ze = null, Qt = U.next(); st !== null && !Qt.done; pt++, Qt = U.next()) {
        st.index > pt ? (Ze = st, st = null) : Ze = st.sibling;
        var vi = A(N, st, Qt.value, V);
        if (vi === null) {
          st === null && (st = Ze);
          break;
        }
        t && st && vi.alternate === null && e(N, st), z = f(vi, z, pt), jt === null ? it = vi : jt.sibling = vi, jt = vi, st = Ze;
      }
      if (Qt.done)
        return l(N, st), wt && Aa(N, pt), it;
      if (st === null) {
        for (; !Qt.done; pt++, Qt = U.next())
          Qt = j(N, Qt.value, V), Qt !== null && (z = f(Qt, z, pt), jt === null ? it = Qt : jt.sibling = Qt, jt = Qt);
        return wt && Aa(N, pt), it;
      }
      for (st = n(st); !Qt.done; pt++, Qt = U.next())
        Qt = H(st, N, pt, Qt.value, V), Qt !== null && (t && (Ze = Qt.alternate, Ze !== null && st.delete(
          Ze.key === null ? pt : Ze.key
        )), z = f(Qt, z, pt), jt === null ? it = Qt : jt.sibling = Qt, jt = Qt);
      return t && st.forEach(function(cb) {
        return e(N, cb);
      }), wt && Aa(N, pt), it;
    }
    function At(N, z, U, V) {
      if (typeof U == "object" && U !== null && U.type === dt && U.key === null && U.props.ref === void 0 && (U = U.props.children), typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case F:
            t: {
              for (var it = U.key; z !== null; ) {
                if (z.key === it) {
                  if (it = U.type, it === dt) {
                    if (z.tag === 7) {
                      l(
                        N,
                        z.sibling
                      ), V = u(
                        z,
                        U.props.children
                      ), Ia(V, U), V.return = N, N = V;
                      break t;
                    }
                  } else if (z.elementType === it || typeof it == "object" && it !== null && it.$$typeof === C && $i(it) === z.type) {
                    l(
                      N,
                      z.sibling
                    ), V = u(z, U.props), Ia(V, U), V.return = N, N = V;
                    break t;
                  }
                  l(N, z);
                  break;
                } else e(N, z);
                z = z.sibling;
              }
              U.type === dt ? (V = ji(
                U.props.children,
                N.mode,
                V,
                U.key
              ), Ia(V, U), V.return = N, N = V) : (V = Tf(
                U.type,
                U.key,
                U.props,
                null,
                N.mode,
                V
              ), Ia(V, U), V.return = N, N = V);
            }
            return m(N);
          case K:
            t: {
              for (it = U.key; z !== null; ) {
                if (z.key === it)
                  if (z.tag === 4 && z.stateNode.containerInfo === U.containerInfo && z.stateNode.implementation === U.implementation) {
                    l(
                      N,
                      z.sibling
                    ), V = u(z, U.children || []), V.return = N, N = V;
                    break t;
                  } else {
                    l(N, z);
                    break;
                  }
                else e(N, z);
                z = z.sibling;
              }
              V = jo(U, N.mode, V), V.return = N, N = V;
            }
            return m(N);
          case C:
            return U = $i(U), At(
              N,
              z,
              U,
              V
            );
        }
        if (Nt(U))
          return et(
            N,
            z,
            U,
            V
          );
        if (lt(U)) {
          if (it = lt(U), typeof it != "function") throw Error(i(150));
          return U = it.call(U), rt(
            N,
            z,
            U,
            V
          );
        }
        if (typeof U.then == "function")
          return At(
            N,
            z,
            Uf(U),
            V
          );
        if (U.$$typeof === mt)
          return At(
            N,
            z,
            Af(N, U),
            V
          );
        wf(N, U);
      }
      return typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint" ? (U = "" + U, z !== null && z.tag === 6 ? (l(N, z.sibling), V = u(z, U), V.return = N, N = V) : (l(N, z), V = Vo(U, N.mode, V), V.return = N, N = V), m(N)) : l(N, z);
    }
    return function(N, z, U, V) {
      try {
        Pr = 0;
        var it = At(
          N,
          z,
          U,
          V
        );
        return Vu = null, it;
      } catch (st) {
        if (st === Gu || st === Df) throw st;
        var jt = Gl(29, st, null, N.mode);
        return jt.lanes = V, jt.return = N, jt;
      }
    };
  }
  var Pi = fg(!0), sg = fg(!1), ti = !1;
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
      return u === null ? e.next = e : (e.next = u.next, u.next = e), n.pending = e, e = Sf(t), Km(t, null, l), e;
    }
    return bf(t, n, e, l), Sf(t);
  }
  function Ir(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, $e(t, l);
    }
  }
  function eh(t, e) {
    var l = t.updateQueue, n = t.alternate;
    if (n !== null && (n = n.updateQueue, l === n)) {
      var u = null, f = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var m = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          f === null ? u = f = m : f = f.next = m, l = l.next;
        } while (l !== null);
        f === null ? u = f = e : f = f.next = e;
      } else u = f = e;
      l = {
        baseState: n.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: f,
        shared: n.shared,
        callbacks: n.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var lh = !1;
  function tc() {
    if (lh) {
      var t = Xu;
      if (t !== null) throw t;
    }
  }
  function ec(t, e, l, n) {
    lh = !1;
    var u = t.updateQueue;
    ti = !1;
    var f = u.firstBaseUpdate, m = u.lastBaseUpdate, p = u.shared.pending;
    if (p !== null) {
      u.shared.pending = null;
      var O = p, D = O.next;
      O.next = null, m === null ? f = D : m.next = D, m = O;
      var q = t.alternate;
      q !== null && (q = q.updateQueue, p = q.lastBaseUpdate, p !== m && (p === null ? q.firstBaseUpdate = D : p.next = D, q.lastBaseUpdate = O));
    }
    if (f !== null) {
      var j = u.baseState;
      m = 0, q = D = O = null, p = f;
      do {
        var A = p.lane & -536870913, H = A !== p.lane;
        if (H ? (Vt & A) === A : (n & A) === A) {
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
            var At = l;
            switch (rt.tag) {
              case 1:
                if (et = rt.payload, typeof et == "function") {
                  j = et.call(At, j, A);
                  break t;
                }
                j = et;
                break t;
              case 3:
                et.flags = et.flags & -65537 | 128;
              case 0:
                if (et = rt.payload, A = typeof et == "function" ? et.call(At, j, A) : et, A == null) break t;
                j = w({}, j, A);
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
      q === null && (O = j), u.baseState = O, u.firstBaseUpdate = D, u.lastBaseUpdate = q, f === null && (u.shared.lanes = 0), fi |= m, t.lanes = m, t.memoizedState = j;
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
  var ni = _e(null), Hf = _e(0);
  function dg(t, e) {
    t = qa, Dt(Hf, t), Dt(ni, e), qa = t | e.baseLanes;
  }
  function nh() {
    Dt(Hf, qa), Dt(ni, ni.current);
  }
  function ah() {
    qa = Hf.current, Y(ni), Y(Hf);
  }
  var sl = _e(null), yl = null;
  function ai(t) {
    var e = t.alternate;
    Dt(ol, ol.current & 1), Dt(sl, t), yl === null && (e === null || ni.current !== null || e.memoizedState !== null) && (yl = t);
  }
  function ih(t) {
    Dt(ol, ol.current), Dt(sl, t), yl === null && (yl = t);
  }
  function mg(t) {
    t.tag === 22 ? (Dt(ol, ol.current), Dt(sl, t), yl === null && (yl = t)) : ii();
  }
  function ii() {
    Dt(ol, ol.current), Dt(sl, sl.current);
  }
  function on(t) {
    Y(sl), yl === t && (yl = null), Y(ol);
  }
  var ol = _e(0);
  function lc(t, e) {
    Dt(sl, sl.current), Dt(ol, e);
  }
  function uh(t) {
    Y(ol), Y(sl), yl === t && (yl = null);
  }
  function qf(t) {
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
  var Ra = 0, Ct = null, ae = null, Ve = null, Yf = !1, ju = !1, Ii = !1, Bf = 0, nc = 0, Zu = null, A2 = 0;
  function Ce() {
    throw Error(i(321));
  }
  function rh(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!sn(t[l], e[l])) return !1;
    return !0;
  }
  function ch(t, e, l, n, u, f) {
    return Ra = f, Ct = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, nt.H = t === null || t.memoizedState === null ? Wg : Pg, Ii = !1, f = l(n, u), Ii = !1, ju && (f = _g(
      e,
      l,
      n,
      u
    )), gg(t), f;
  }
  function gg(t) {
    nt.H = Qf;
    var e = ae !== null && ae.next !== null;
    if (Ra = 0, Ve = ae = Ct = null, Yf = !1, nc = 0, Zu = null, e) throw Error(i(300));
    t === null || je || (t = t.dependencies, t !== null && Cf(t) && (je = !0));
  }
  function _g(t, e, l, n) {
    Ct = t;
    var u = 0;
    do {
      if (ju && (Zu = null), nc = 0, ju = !1, 25 <= u) throw Error(i(301));
      if (u += 1, Ve = ae = null, t.updateQueue != null) {
        var f = t.updateQueue;
        f.lastEffect = null, f.events = null, f.stores = null, f.memoCache != null && (f.memoCache.index = 0);
      }
      nt.H = Y2, f = e(l, n);
    } while (ju);
    return f;
  }
  function N2() {
    var t = nt.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? ac(e) : e, t = t.useState()[0], (ae !== null ? ae.memoizedState : null) !== t && (Ct.flags |= 1024), e;
  }
  function fh() {
    var t = Bf !== 0;
    return Bf = 0, t;
  }
  function sh(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function oh(t) {
    if (Yf) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Yf = !1;
    }
    Ra = 0, Ve = ae = Ct = null, ju = !1, nc = Bf = 0, Zu = null;
  }
  function zl() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ve === null ? Ct.memoizedState = Ve = t : Ve = Ve.next = t, Ve;
  }
  function Ue() {
    if (ae === null) {
      var t = Ct.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = ae.next;
    var e = Ve === null ? Ct.memoizedState : Ve.next;
    if (e !== null)
      Ve = e, ae = t;
    else {
      if (t === null)
        throw Ct.alternate === null ? Error(i(467)) : Error(i(310));
      ae = t, t = {
        memoizedState: ae.memoizedState,
        baseState: ae.baseState,
        baseQueue: ae.baseQueue,
        queue: ae.queue,
        next: null
      }, Ve === null ? Ct.memoizedState = Ve = t : Ve = Ve.next = t;
    }
    return Ve;
  }
  function Lf() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ac(t) {
    var e = nc;
    return nc += 1, Zu === null && (Zu = []), t = ug(Zu, t, e), e = Ct, (Ve === null ? e.memoizedState : Ve.next) === null && (e = e.alternate, nt.H = e === null || e.memoizedState === null ? Wg : Pg), t;
  }
  function Xf(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return ac(t);
      if (t.$$typeof === k) return;
      if (t.$$typeof === mt) return fl(t);
    }
    throw Error(i(438, String(t)));
  }
  function hh(t) {
    var e = null, l = Ct.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var n = Ct.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (e = {
        data: n.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = Lf(), Ct.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++)
        l[n] = Je;
    return e.index++, l;
  }
  function Ua(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Gf(t) {
    var e = Ue();
    return dh(e, ae, t);
  }
  function dh(t, e, l) {
    var n = t.queue;
    if (n === null) throw Error(i(311));
    n.lastRenderedReducer = l;
    var u = t.baseQueue, f = n.pending;
    if (f !== null) {
      if (u !== null) {
        var m = u.next;
        u.next = f.next, f.next = m;
      }
      e.baseQueue = u = f, n.pending = null;
    }
    if (f = t.baseState, u === null) t.memoizedState = f;
    else {
      e = u.next;
      var p = m = null, O = null, D = e, q = !1;
      do {
        var j = D.lane & -536870913;
        if (j !== D.lane ? (Vt & j) === j : (Ra & j) === j) {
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
            }, O === null ? (p = O = j, m = f) : O = O.next = j, Ct.lanes |= A, fi |= A;
          j = D.action, Ii && l(f, j), f = D.hasEagerState ? D.eagerState : l(f, j);
        } else
          A = {
            lane: j,
            revertLane: D.revertLane,
            gesture: D.gesture,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          }, O === null ? (p = O = A, m = f) : O = O.next = A, Ct.lanes |= j, fi |= j;
        D = D.next;
      } while (D !== null && D !== e);
      if (O === null ? m = f : O.next = p, !sn(f, t.memoizedState) && (je = !0, q && (l = Xu, l !== null)))
        throw l;
      t.memoizedState = f, t.baseState = m, t.baseQueue = O, n.lastRenderedState = f;
    }
    return u === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
  }
  function mh(t) {
    var e = Ue(), l = e.queue;
    if (l === null) throw Error(i(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch, u = l.pending, f = e.memoizedState;
    if (u !== null) {
      l.pending = null;
      var m = u = u.next;
      do
        f = t(f, m.action), m = m.next;
      while (m !== u);
      sn(f, e.memoizedState) || (je = !0), e.memoizedState = f, e.baseQueue === null && (e.baseState = f), l.lastRenderedState = f;
    }
    return [f, n];
  }
  function pg(t, e, l) {
    var n = Ct, u = Ue(), f = wt;
    if (f) {
      if (l === void 0) throw Error(i(407));
      l = l();
    } else l = e();
    var m = !sn(
      (ae || u).memoizedState,
      l
    );
    if (m && (u.memoizedState = l, je = !0), u = u.queue, ph(Eg.bind(null, n, u, t), [
      t
    ]), t = u.getSnapshot !== e || m || Ve !== null && (Ve.memoizedState.tag & 1) !== 0, Qu(
      t ? 9 : 8,
      { destroy: void 0 },
      yg.bind(null, n, u, l, e),
      null
    ), t) {
      if (n.flags |= 2048, re === null) throw Error(i(349));
      f || (Ra & 127) !== 0 || vg(n, e, l);
    }
    return l;
  }
  function vg(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = Ct.updateQueue, e === null ? (e = Lf(), Ct.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function yg(t, e, l, n) {
    e.value = l, e.getSnapshot = n, bg(e) && Sg(t);
  }
  function Eg(t, e, l) {
    return l(function() {
      bg(e) && Sg(t);
    });
  }
  function bg(t) {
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
    var e = zl();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), Ii) {
        Rt(!0);
        try {
          l();
        } finally {
          Rt(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ua,
      lastRenderedState: t
    }, e;
  }
  function Tg(t, e, l, n) {
    return t.baseState = l, dh(
      t,
      ae,
      typeof n == "function" ? n : Ua
    );
  }
  function D2(t, e, l, n, u) {
    if (Zf(t)) throw Error(i(485));
    if (t = e.action, t !== null) {
      var f = {
        payload: u,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(m) {
          f.listeners.push(m);
        }
      };
      nt.T !== null ? l(!0) : f.isTransition = !1, n(f), l = e.pending, l === null ? (f.next = e.pending = f, Og(e, f)) : (f.next = l.next, e.pending = l.next = f);
    }
  }
  function Og(t, e) {
    var l = e.action, n = e.payload, u = t.state;
    if (e.isTransition) {
      var f = nt.T, m = {};
      m.types = f !== null ? f.types : null, nt.T = m;
      try {
        var p = l(u, n), O = nt.S;
        O !== null && O(m, p), Mg(t, e, p);
      } catch (D) {
        _h(t, e, D);
      } finally {
        f !== null && m.types !== null && (f.types = m.types), nt.T = f;
      }
    } else
      try {
        f = l(u, n), Mg(t, e, f);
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
          var n = Ct;
          if (wt) {
            if (oe) {
              e: {
                for (var u = oe, f = Rn; u.nodeType !== 8; ) {
                  if (!f) {
                    u = null;
                    break e;
                  }
                  if (u = wn(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break e;
                  }
                }
                f = u.data, u = f === "F!" || f === "F" ? u : null;
              }
              if (u) {
                oe = wn(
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
    return l = zl(), l.memoizedState = l.baseState = e, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Cg,
      lastRenderedState: e
    }, l.queue = n, l = Jg.bind(
      null,
      Ct,
      n
    ), n.dispatch = l, n = gh(!1), f = Sh.bind(
      null,
      Ct,
      !1,
      n.queue
    ), n = zl(), u = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, n.queue = u, l = D2.bind(
      null,
      Ct,
      u,
      f,
      l
    ), u.dispatch = l, n.memoizedState = t, [e, l, !1];
  }
  function Ng(t) {
    var e = Ue();
    return Dg(e, ae, t);
  }
  function Dg(t, e, l) {
    if (e = dh(
      t,
      e,
      Cg
    )[0], t = Gf(Ua)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var n = ac(e);
      } catch (m) {
        throw m === Gu ? Df : m;
      }
    else n = e;
    e = Ue();
    var u = e.queue, f = u.dispatch;
    return l !== e.memoizedState && (Ct.flags |= 2048, Qu(
      9,
      { destroy: void 0 },
      R2.bind(null, u, l),
      null
    )), [n, f, t];
  }
  function R2(t, e) {
    t.action = e;
  }
  function Rg(t) {
    var e = Ue(), l = ae;
    if (l !== null)
      return Dg(e, l, t);
    Ue(), e = e.memoizedState, l = Ue();
    var n = l.queue.dispatch;
    return l.memoizedState = t, [e, n, !1];
  }
  function Qu(t, e, l, n) {
    return t = { tag: t, create: l, deps: n, inst: e, next: null }, e = Ct.updateQueue, e === null && (e = Lf(), Ct.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (n = l.next, l.next = t, t.next = n, e.lastEffect = t), t;
  }
  function Ug() {
    return Ue().memoizedState;
  }
  function Vf(t, e, l, n) {
    var u = zl();
    Ct.flags |= t, u.memoizedState = Qu(
      1 | e,
      { destroy: void 0 },
      l,
      n === void 0 ? null : n
    );
  }
  function jf(t, e, l, n) {
    var u = Ue();
    n = n === void 0 ? null : n;
    var f = u.memoizedState.inst;
    ae !== null && n !== null && rh(n, ae.memoizedState.deps) ? u.memoizedState = Qu(e, f, l, n) : (Ct.flags |= t, u.memoizedState = Qu(
      1 | e,
      f,
      l,
      n
    ));
  }
  function wg(t, e) {
    Vf(8390656, 8, t, e);
  }
  function ph(t, e) {
    jf(2048, 8, t, e);
  }
  function U2(t) {
    Ct.flags |= 4;
    var e = Ct.updateQueue;
    if (e === null)
      e = Lf(), Ct.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Hg(t) {
    var e = Ue().memoizedState;
    return U2({ ref: e, nextImpl: t }), function() {
      if ((Jt & 2) !== 0) throw Error(i(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function qg(t, e) {
    return jf(4, 2, t, e);
  }
  function Yg(t, e) {
    return jf(4, 4, t, e);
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
    l = l != null ? l.concat([t]) : null, jf(4, 4, Bg.bind(null, e, t), l);
  }
  function vh() {
  }
  function Xg(t, e) {
    var l = Ue();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && rh(e, n[1]) ? n[0] : (l.memoizedState = [t, e], t);
  }
  function Gg(t, e) {
    var l = Ue();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && rh(e, n[1]))
      return n[0];
    if (n = t(), Ii) {
      Rt(!0);
      try {
        t();
      } finally {
        Rt(!1);
      }
    }
    return l.memoizedState = [n, e], n;
  }
  function yh(t, e, l) {
    return l === void 0 || (Ra & 1073741824) !== 0 && (Vt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = W_(), Ct.lanes |= t, fi |= t, l);
  }
  function Vg(t, e, l, n) {
    return sn(l, e) ? l : ni.current !== null ? (t = yh(t, l, n), sn(t, e) || (je = !0), t) : (Ra & 106) === 0 || (Ra & 1073741824) !== 0 && (Vt & 261930) === 0 ? (je = !0, t.memoizedState = l) : (t = W_(), Ct.lanes |= t, fi |= t, e);
  }
  function jg(t, e, l, n, u) {
    var f = ft.p;
    ft.p = f !== 0 && 8 > f ? f : 8;
    var m = nt.T, p = {};
    p.types = m !== null ? m.types : null, nt.T = p, Sh(t, !1, e, l);
    try {
      var O = u(), D = nt.S;
      if (D !== null && D(p, O), O !== null && typeof O == "object" && typeof O.then == "function") {
        var q = C2(
          O,
          n
        );
        ic(
          t,
          e,
          q,
          gn(t)
        );
      } else
        ic(
          t,
          e,
          n,
          gn(t)
        );
    } catch (j) {
      ic(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: j },
        gn()
      );
    } finally {
      ft.p = f, m !== null && p.types !== null && (m.types = p.types), nt.T = m;
    }
  }
  function w2() {
  }
  function Eh(t, e, l, n) {
    if (t.tag !== 5) throw Error(i(476));
    var u = Zg(t).queue;
    jg(
      t,
      u,
      e,
      xt,
      l === null ? w2 : function() {
        return Qg(t), l(n);
      }
    );
  }
  function Zg(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: xt,
      baseState: xt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ua,
        lastRenderedState: xt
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
        lastRenderedReducer: Ua,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Qg(t) {
    var e = Zg(t);
    e.next === null && (e = t.alternate.memoizedState), ic(
      t,
      e.next.queue,
      {},
      gn()
    );
  }
  function bh() {
    return fl(sr);
  }
  function kg() {
    return Ue().memoizedState;
  }
  function Kg() {
    return Ue().memoizedState;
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
    }, Zf(t) ? Fg(e, l) : (l = Xo(t, e, l, n), l !== null && (Ql(l, t, n), $g(l, e, n)));
  }
  function Jg(t, e, l) {
    var n = gn();
    ic(t, e, l, n);
  }
  function ic(t, e, l, n) {
    var u = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Zf(t)) Fg(e, u);
    else {
      var f = t.alternate;
      if (t.lanes === 0 && (f === null || f.lanes === 0) && (f = e.lastRenderedReducer, f !== null))
        try {
          var m = e.lastRenderedState, p = f(m, l);
          if (u.hasEagerState = !0, u.eagerState = p, sn(p, m))
            return bf(t, e, u, 0), re === null && Ef(), !1;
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
    }, Zf(t)) {
      if (e) throw Error(i(479));
    } else
      e = Xo(
        t,
        l,
        n,
        2
      ), e !== null && Ql(e, t, 2);
  }
  function Zf(t) {
    var e = t.alternate;
    return t === Ct || e !== null && e === Ct;
  }
  function Fg(t, e) {
    ju = Yf = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function $g(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, $e(t, l);
    }
  }
  var Qf = {
    readContext: fl,
    use: Xf,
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
    use: Xf,
    useCallback: function(t, e) {
      return zl().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: fl,
    useEffect: wg,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, Vf(
        4194308,
        4,
        Bg.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return Vf(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Vf(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = zl();
      e = e === void 0 ? null : e;
      var n = t();
      if (Ii) {
        Rt(!0);
        try {
          t();
        } finally {
          Rt(!1);
        }
      }
      return l.memoizedState = [n, e], n;
    },
    useReducer: function(t, e, l) {
      var n = zl();
      if (l !== void 0) {
        var u = l(e);
        if (Ii) {
          Rt(!0);
          try {
            l(e);
          } finally {
            Rt(!1);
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
        Ct,
        t
      ), [n.memoizedState, t];
    },
    useRef: function(t) {
      var e = zl();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = gh(t);
      var e = t.queue, l = Jg.bind(null, Ct, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: vh,
    useDeferredValue: function(t, e) {
      var l = zl();
      return yh(l, t, e);
    },
    useTransition: function() {
      var t = gh(!1);
      return t = jg.bind(
        null,
        Ct,
        t.queue,
        !0,
        !1
      ), zl().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var n = Ct, u = zl();
      if (wt) {
        if (l === void 0)
          throw Error(i(407));
        l = l();
      } else {
        if (l = e(), re === null)
          throw Error(i(349));
        (Vt & 127) !== 0 || vg(n, e, l);
      }
      u.memoizedState = l;
      var f = { value: l, getSnapshot: e };
      return u.queue = f, wg(Eg.bind(null, n, f, t), [
        t
      ]), n.flags |= 2048, Qu(
        9,
        { destroy: void 0 },
        yg.bind(
          null,
          n,
          f,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = zl(), e = re.identifierPrefix;
      if (wt) {
        var l = na, n = la;
        l = (n & ~(1 << 32 - P(n) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Bf++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = A2++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: bh,
    useFormState: Ag,
    useActionState: Ag,
    useOptimistic: function(t) {
      var e = zl();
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
        Ct,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: hh,
    useCacheRefresh: function() {
      return zl().memoizedState = H2.bind(
        null,
        Ct
      );
    },
    useEffectEvent: function(t) {
      var e = zl(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Jt & 2) !== 0)
          throw Error(i(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Pg = {
    readContext: fl,
    use: Xf,
    useCallback: Xg,
    useContext: fl,
    useEffect: ph,
    useImperativeHandle: Lg,
    useInsertionEffect: qg,
    useLayoutEffect: Yg,
    useMemo: Gg,
    useReducer: Gf,
    useRef: Ug,
    useState: function() {
      return Gf(Ua);
    },
    useDebugValue: vh,
    useDeferredValue: function(t, e) {
      var l = Ue();
      return Vg(
        l,
        ae.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Gf(Ua)[0], e = Ue().memoizedState;
      return [
        typeof t == "boolean" ? t : ac(t),
        e
      ];
    },
    useSyncExternalStore: pg,
    useId: kg,
    useHostTransitionStatus: bh,
    useFormState: Ng,
    useActionState: Ng,
    useOptimistic: function(t, e) {
      var l = Ue();
      return Tg(l, ae, t, e);
    },
    useMemoCache: hh,
    useCacheRefresh: Kg,
    useEffectEvent: Hg
  }, Y2 = {
    readContext: fl,
    use: Xf,
    useCallback: Xg,
    useContext: fl,
    useEffect: ph,
    useImperativeHandle: Lg,
    useInsertionEffect: qg,
    useLayoutEffect: Yg,
    useMemo: Gg,
    useReducer: mh,
    useRef: Ug,
    useState: function() {
      return mh(Ua);
    },
    useDebugValue: vh,
    useDeferredValue: function(t, e) {
      var l = Ue();
      return ae === null ? yh(l, t, e) : Vg(
        l,
        ae.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = mh(Ua)[0], e = Ue().memoizedState;
      return [
        typeof t == "boolean" ? t : ac(t),
        e
      ];
    },
    useSyncExternalStore: pg,
    useId: kg,
    useHostTransitionStatus: bh,
    useFormState: Rg,
    useActionState: Rg,
    useOptimistic: function(t, e) {
      var l = Ue();
      return ae !== null ? Tg(l, ae, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: hh,
    useCacheRefresh: Kg,
    useEffectEvent: Hg
  };
  function Th(t, e, l, n) {
    e = t.memoizedState, l = l(n, e), l = l == null ? e : w({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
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
  function Ig(t, e, l, n, u, f, m) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, f, m) : e.prototype && e.prototype.isPureReactComponent ? !Qr(l, n) || !Qr(u, f) : !0;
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
      l === e && (l = w({}, l));
      for (var u in t)
        l[u] === void 0 && (l[u] = t[u]);
    }
    return l;
  }
  function e_(t) {
    yf(t);
  }
  function l_(t) {
    console.error(t);
  }
  function n_(t) {
    yf(t);
  }
  function kf(t, e) {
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
      kf(t, e);
    }, l;
  }
  function i_(t) {
    return t = ei(t), t.tag = 3, t;
  }
  function u_(t, e, l, n) {
    var u = l.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var f = n.value;
      t.payload = function() {
        return u(f);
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
      ), l = sl.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return yl === null ? ds() : l.alternate === null && Ae === 0 && (Ae = 3), l.flags &= -257, l.flags |= 65536, l.lanes = u, n === Rf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([n]) : e.add(n), fd(t, n, u)), !1;
          case 22:
            return l.flags |= 65536, n === Rf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([n]) : l.add(n)), fd(t, n, u)), !1;
        }
        throw Error(i(435, l.tag));
      }
      return fd(t, n, u), ds(), !1;
    }
    if (wt)
      return e = sl.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = u, n !== Qo && (t = Error(i(422), { cause: n }), Jr(An(t, l)))) : (n !== Qo && (e = Error(i(423), {
        cause: n
      }), Jr(
        An(e, l)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, n = An(n, l), u = Mh(
        t.stateNode,
        n,
        u
      ), eh(t, u), Ae !== 4 && (Ae = 2)), !1;
    var f = Error(i(520), { cause: n });
    if (f = An(f, l), dc === null ? dc = [f] : dc.push(f), Ae !== 4 && (Ae = 2), e === null) return !0;
    n = An(n, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = u & -u, l.lanes |= t, t = Mh(l.stateNode, n, t), eh(l, t), !1;
        case 1:
          if (e = l.type, f = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || f !== null && typeof f.componentDidCatch == "function" && (si === null || !si.has(f))))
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
  function We(t, e, l, n) {
    e.child = t === null ? sg(e, null, l, n) : Pi(
      e,
      t.child,
      l,
      n
    );
  }
  function r_(t, e, l, n, u) {
    l = l.render;
    var f = e.ref;
    if ("ref" in n) {
      var m = {};
      for (var p in n)
        p !== "ref" && (m[p] = n[p]);
    } else m = n;
    return Ki(e), n = ch(
      t,
      e,
      l,
      m,
      f,
      u
    ), p = fh(), t !== null && !je ? (sh(t, e, u), wa(t, e, u)) : (wt && p && Mf(e), e.flags |= 1, We(t, e, n, u), e.child);
  }
  function c_(t, e, l, n, u) {
    if (t === null) {
      var f = l.type;
      return typeof f == "function" && !Go(f) && f.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = f, f_(
        t,
        e,
        f,
        n,
        u
      )) : (t = Tf(
        l.type,
        null,
        n,
        e,
        e.mode,
        u
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (f = t.child, !wh(t, u)) {
      var m = f.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Qr, l(m, n) && t.ref === e.ref)
        return wa(t, e, u);
    }
    return e.flags |= 1, t = Ca(f, n), t.ref = e.ref, t.return = e, e.child = t;
  }
  function f_(t, e, l, n, u) {
    if (t !== null) {
      var f = t.memoizedProps;
      if (Qr(f, n) && t.ref === e.ref)
        if (je = !1, e.pendingProps = n = f, wh(t, u))
          (t.flags & 131072) !== 0 && (je = !0);
        else
          return e.lanes = t.lanes, wa(t, e, u);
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
    var u = n.children, f = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (f = f !== null ? f.baseLanes | l : l, t !== null) {
          for (n = e.child = t.child, u = 0; n !== null; )
            u = u | n.lanes | n.childLanes, n = n.sibling;
          n = u & ~f;
        } else n = 0, e.child = null;
        return o_(
          t,
          e,
          f,
          l,
          n
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Nf(
          e,
          f !== null ? f.cachePool : null
        ), f !== null ? dg(e, f) : nh(), mg(e);
      else
        return n = e.lanes = 536870912, o_(
          t,
          e,
          f !== null ? f.baseLanes | l : l,
          l,
          n
        );
    } else
      f !== null ? (Nf(e, f.cachePool), dg(e, f), ii(), e.memoizedState = null) : (t !== null && Nf(e, null), nh(), ii());
    return We(t, e, u, l), e.child;
  }
  function uc(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function o_(t, e, l, n, u) {
    var f = Wo();
    return f = f === null ? null : { parent: Ge._currentValue, pool: f }, e.memoizedState = {
      baseLanes: l,
      cachePool: f
    }, t !== null && Nf(e, null), nh(), mg(e), t !== null && ki(t, e, n, !0), e.childLanes = u, null;
  }
  function Kf(t, e) {
    return e = Jf(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function h_(t, e, l) {
    return Pi(e, t.child, null, l), t = Kf(e, e.pendingProps), t.flags |= 2, on(e), e.memoizedState = null, t;
  }
  function L2(t, e, l) {
    var n = e.pendingProps, u = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (wt) {
        if (n.mode === "hidden")
          return t = Kf(e, n), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, uc(null, t);
        if (ih(e), (t = oe) ? (t = B1(
          t,
          Rn
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Fa !== null ? { id: la, overflow: na } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Fm(t), l.return = e, e.child = l, el = e, oe = null)) : t = null, t === null) throw Wa(e);
        return e.lanes = 536870912, null;
      }
      return Kf(e, n);
    }
    var f = t.memoizedState;
    if (f !== null) {
      var m = f.dehydrated;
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
          if (n = re, n !== null && (m = In(n, l), m !== 0 && m !== f.retryLane))
            throw f.retryLane = m, Vi(t, m), Ql(n, t, m), zh;
          ds();
        }
        e = h_(
          t,
          e,
          l
        );
      } else
        t = f.treeContext, oe = wn(m.nextSibling), el = e, wt = !0, $a = null, Rn = !1, t !== null && Pm(e, t), e = Kf(e, n), e.flags |= 134221824;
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
    return Ki(e), l = ch(
      t,
      e,
      l,
      n,
      void 0,
      u
    ), n = fh(), t !== null && !je ? (sh(t, e, u), wa(t, e, u)) : (wt && n && Mf(e), e.flags |= 1, We(t, e, l, u), e.child);
  }
  function d_(t, e, l, n, u, f) {
    return Ki(e), e.updateQueue = null, l = _g(
      e,
      n,
      l,
      u
    ), gg(t), n = fh(), t !== null && !je ? (sh(t, e, f), wa(t, e, f)) : (wt && n && Mf(e), e.flags |= 1, We(t, e, l, f), e.child);
  }
  function m_(t, e, l, n, u) {
    if (Ki(e), e.stateNode === null) {
      var f = qu, m = l.contextType;
      typeof m == "object" && m !== null && (f = fl(m)), f = new l(n, f), e.memoizedState = f.state !== null && f.state !== void 0 ? f.state : null, f.updater = Oh, e.stateNode = f, f._reactInternals = e, f = e.stateNode, f.props = n, f.state = e.memoizedState, f.refs = {}, Io(e), m = l.contextType, f.context = typeof m == "object" && m !== null ? fl(m) : qu, f.state = e.memoizedState, m = l.getDerivedStateFromProps, typeof m == "function" && (Th(
        e,
        l,
        m,
        n
      ), f.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof f.getSnapshotBeforeUpdate == "function" || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (m = f.state, typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount(), m !== f.state && Oh.enqueueReplaceState(f, f.state, null), ec(e, n, f, u), tc(), f.state = e.memoizedState), typeof f.componentDidMount == "function" && (e.flags |= 4194308), n = !0;
    } else if (t === null) {
      f = e.stateNode;
      var p = e.memoizedProps, O = tu(l, p);
      f.props = O;
      var D = f.context, q = l.contextType;
      m = qu, typeof q == "object" && q !== null && (m = fl(q));
      var j = l.getDerivedStateFromProps;
      q = typeof j == "function" || typeof f.getSnapshotBeforeUpdate == "function", p = e.pendingProps !== p, q || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (p || D !== m) && t_(
        e,
        f,
        n,
        m
      ), ti = !1;
      var A = e.memoizedState;
      f.state = A, ec(e, n, f, u), tc(), D = e.memoizedState, p || A !== D || ti ? (typeof j == "function" && (Th(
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
      )) ? (q || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount()), typeof f.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof f.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = D), f.props = n, f.state = D, f.context = m, n = O) : (typeof f.componentDidMount == "function" && (e.flags |= 4194308), n = !1);
    } else {
      f = e.stateNode, th(t, e), m = e.memoizedProps, q = tu(l, m), f.props = q, j = e.pendingProps, A = f.context, D = l.contextType, O = qu, typeof D == "object" && D !== null && (O = fl(D)), p = l.getDerivedStateFromProps, (D = typeof p == "function" || typeof f.getSnapshotBeforeUpdate == "function") || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (m !== j || A !== O) && t_(
        e,
        f,
        n,
        O
      ), ti = !1, A = e.memoizedState, f.state = A, ec(e, n, f, u), tc();
      var H = e.memoizedState;
      m !== j || A !== H || ti || t !== null && t.dependencies !== null && Cf(t.dependencies) ? (typeof p == "function" && (Th(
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
      ) || t !== null && t.dependencies !== null && Cf(t.dependencies)) ? (D || typeof f.UNSAFE_componentWillUpdate != "function" && typeof f.componentWillUpdate != "function" || (typeof f.componentWillUpdate == "function" && f.componentWillUpdate(n, H, O), typeof f.UNSAFE_componentWillUpdate == "function" && f.UNSAFE_componentWillUpdate(
        n,
        H,
        O
      )), typeof f.componentDidUpdate == "function" && (e.flags |= 4), typeof f.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof f.componentDidUpdate != "function" || m === t.memoizedProps && A === t.memoizedState || (e.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || m === t.memoizedProps && A === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = H), f.props = n, f.state = H, f.context = O, n = q) : (typeof f.componentDidUpdate != "function" || m === t.memoizedProps && A === t.memoizedState || (e.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || m === t.memoizedProps && A === t.memoizedState || (e.flags |= 1024), n = !1);
    }
    return f = n, ku(t, e), n = (e.flags & 128) !== 0, f || n ? (f = e.stateNode, l = n && typeof l.getDerivedStateFromError != "function" ? null : f.render(), e.flags |= 1, t !== null && n ? (e.child = Pi(
      e,
      t.child,
      null,
      u
    ), e.child = Pi(
      e,
      null,
      l,
      u
    )) : We(t, e, l, u), e.memoizedState = f.state, t = e.child) : t = wa(
      t,
      e,
      u
    ), t;
  }
  function g_(t, e, l, n) {
    return Zi(), e.flags |= 256, We(t, e, l, n), e.child;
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
    var n = e.pendingProps, u = !1, f = (e.flags & 128) !== 0, m;
    if ((m = f) || (m = t !== null && t.memoizedState === null ? !1 : (ol.current & 2) !== 0), m && (u = !0, e.flags &= -129), m = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (wt) {
        if (u ? ai(e) : ii(), (t = oe) ? (t = B1(
          t,
          Rn
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Fa !== null ? { id: la, overflow: na } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Fm(t), l.return = e, e.child = l, el = e, oe = null)) : t = null, t === null) throw Wa(e);
        return Ad(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return f = n.children, n = n.fallback, u ? (ii(), u = e.mode, f = Jf(
        { mode: "hidden", children: f },
        u
      ), n = ji(
        n,
        u,
        l,
        null
      ), f.return = e, n.return = e, f.sibling = n, e.child = f, n = e.child, n.memoizedState = Ah(l), n.childLanes = Nh(
        t,
        m,
        l
      ), e.memoizedState = Ch, uc(null, n)) : (ai(e), Dh(e, f));
    }
    var p = t.memoizedState;
    if (p !== null) {
      var O = p.dehydrated;
      if (O !== null)
        return X2(
          t,
          e,
          f,
          m,
          n,
          O,
          p,
          l
        );
    }
    return u ? (ii(), u = n.fallback, f = e.mode, p = t.child, O = p.sibling, n = Ca(p, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = p.subtreeFlags & 1206910976, O !== null ? u = Ca(O, u) : (u = ji(
      u,
      f,
      l,
      null
    ), u.flags |= 2), u.return = e, n.return = e, n.sibling = u, e.child = n, uc(null, n), n = e.child, u = t.child.memoizedState, u === null ? u = Ah(l) : (f = u.cachePool, f !== null ? (p = Ge._currentValue, f = f.parent !== p ? { parent: p, pool: p } : f) : f = ag(), u = {
      baseLanes: u.baseLanes | l,
      cachePool: f
    }), n.memoizedState = u, n.childLanes = Nh(
      t,
      m,
      l
    ), e.memoizedState = Ch, uc(t.child, n)) : (ai(e), l = t.child, t = l.sibling, l = Ca(l, {
      mode: "visible",
      children: n.children
    }), l.return = e, l.sibling = null, t !== null && (m = e.deletions, m === null ? (e.deletions = [t], e.flags |= 16) : m.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Dh(t, e) {
    return e = Jf(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Jf(t, e) {
    return t = Gl(22, t, null, e), t.lanes = 0, t;
  }
  function Ff(t, e, l) {
    return Pi(e, t.child, null, l), t = Dh(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function X2(t, e, l, n, u, f, m, p) {
    if (l)
      return e.flags & 256 ? (ai(e), e.flags &= -257, Ff(
        t,
        e,
        p
      )) : e.memoizedState !== null ? (ii(), e.child = t.child, e.flags |= 128, null) : (ii(), f = u.fallback, m = e.mode, u = Jf(
        { mode: "visible", children: u.children },
        m
      ), f = ji(
        f,
        m,
        p,
        null
      ), f.flags |= 2, u.return = e, f.return = e, u.sibling = f, e.child = u, Pi(e, t.child, null, p), u = e.child, u.memoizedState = Ah(p), u.childLanes = Nh(
        t,
        n,
        p
      ), e.memoizedState = Ch, uc(null, u));
    if (ai(e), Ad(f)) {
      if (n = f.nextSibling && f.nextSibling.dataset, n) var O = n.dgst;
      return n = O, n !== "" && (u = Error(i(419)), u.stack = "", u.digest = n, Jr({ value: u, source: null, stack: null })), Ff(
        t,
        e,
        p
      );
    }
    if (je || ki(t, e, p, !1), n = (p & t.childLanes) !== 0, je || n) {
      if (ni.current !== null)
        return Ff(
          t,
          e,
          p
        );
      if (n = re, n !== null && (u = In(
        n,
        p
      ), u !== 0 && u !== m.retryLane))
        throw m.retryLane = u, Vi(t, u), Ql(n, t, u), zh;
      return Cd(f) || ds(), Ff(
        t,
        e,
        p
      );
    }
    return Cd(f) ? (e.flags |= 192, e.child = t.child, null) : (t = m.treeContext, oe = wn(f.nextSibling), el = e, wt = !0, $a = null, Rn = !1, t !== null && Pm(e, t), e = Dh(
      e,
      u.children
    ), e.flags |= 134221824, e);
  }
  function p_(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    n !== null && (n.lanes |= e), xf(t.return, e, l);
  }
  function v_(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && qf(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function $f(t, e, l, n, u, f) {
    var m = t.memoizedState;
    m === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: n,
      tail: l,
      tailMode: u,
      treeForkCount: f
    } : (m.isBackwards = e, m.rendering = null, m.renderingStartTime = 0, m.last = n, m.tail = l, m.tailMode = u, m.treeForkCount = f);
  }
  function Rh(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Uh(t, e, l) {
    var n = e.pendingProps, u = n.revealOrder, f = n.tail;
    n = n.children;
    var m = ol.current;
    if (e.flags & 128)
      return lc(e, m), null;
    var p = (m & 2) !== 0;
    if (p ? (m = m & 1 | 2, e.flags |= 128) : m &= 1, lc(e, m), u === "backwards" && t !== null ? (Rh(t), We(t, e, n, l), Rh(t)) : We(t, e, n, l), n = wt ? Kr : 0, !p && t !== null && (t.flags & 128) !== 0)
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
        l = v_(e.child), l === null ? (u = e.child, e.child = null) : (u = l.sibling, l.sibling = null, Rh(e)), $f(
          e,
          !0,
          u,
          null,
          f,
          n
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, u = e.child, e.child = null; u !== null; ) {
          if (t = u.alternate, t !== null && qf(t) === null) {
            e.child = u;
            break;
          }
          t = u.sibling, u.sibling = l, l = u, u = t;
        }
        $f(
          e,
          !0,
          l,
          null,
          f,
          n
        );
        break;
      case "together":
        $f(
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
        l = v_(e.child), l === null ? (u = e.child, e.child = null) : (u = l.sibling, l.sibling = null), $f(
          e,
          !1,
          u,
          l,
          f,
          n
        );
    }
    return e.child;
  }
  function y_(t, e, l) {
    var n = e.pendingProps;
    return Pa(e, e.type, n.value), We(t, e, n.children, l), e.child;
  }
  function wa(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), fi |= e.lanes, (l & e.childLanes) === 0)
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
  function wh(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Cf(t)));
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
          return n || (l & u) !== 0 ? __(t, e, l) : (ai(e), t = wa(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        ai(e);
        break;
      case 19:
        if (e.flags & 128)
          return Uh(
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
            return Uh(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (u = e.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), lc(e, ol.current), n) break;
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
    return wa(t, e, l);
  }
  function E_(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        je = !0;
      else {
        if (!wh(t, l) && (e.flags & 128) === 0)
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
                e.tag = 14, e = c_(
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
          var f = e.memoizedState;
          u = f.element, th(t, e), ec(e, n, null, l);
          var m = e.memoizedState;
          if (n = m.cache, Pa(e, Ge, n), n !== f.cache && Jo(
            e,
            [Ge],
            l,
            !0
          ), tc(), n = m.element, f.isDehydrated)
            if (f = {
              element: n,
              isDehydrated: !1,
              cache: m.cache
            }, e.updateQueue.baseState = f, e.memoizedState = f, e.flags & 256) {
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
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, oe = wn(t.firstChild), el = e, wt = !0, $a = null, Rn = !0, l = sg(
                e,
                null,
                n,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (Zi(), n === u) {
              e = wa(
                t,
                e,
                l
              );
              break t;
            }
            We(t, e, n, l);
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
        ), el = e, Rn = !0, u = oe, di(e.type) ? (Nd = u, oe = wn(n.firstChild)) : oe = u), We(
          t,
          e,
          e.pendingProps.children,
          l
        ), ku(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && wt && ((u = n = oe) && (n = HE(
          n,
          e.type,
          e.pendingProps,
          Rn
        ), n !== null ? (e.stateNode = n, el = e, oe = wn(n.firstChild), Rn = !1, u = !0) : u = !1), u || Wa(e)), Me(e), u = e.type, f = e.pendingProps, m = t !== null ? t.memoizedProps : null, n = f.children, bd(u, f) ? n = null : m !== null && bd(u, m) && (e.flags |= 32), e.memoizedState !== null && (u = ch(
          t,
          e,
          N2,
          null,
          null,
          l
        ), sr._currentValue = u), ku(t, e), We(t, e, n, l), e.child;
      case 6:
        return t === null && wt && ((t = l = oe) && (l = qE(
          l,
          e.pendingProps,
          Rn
        ), l !== null ? (e.stateNode = l, el = e, oe = null, t = !0) : t = !1), t || Wa(e)), null;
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
        ) : We(t, e, n, l), e.child;
      case 11:
        return r_(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return n = e.pendingProps, ku(t, e), We(t, e, n, l), e.child;
      case 8:
        return We(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return We(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return y_(t, e, l);
      case 9:
        return u = e.type._context, n = e.pendingProps.children, Ki(e), u = fl(u), n = n(u), e.flags |= 1, We(t, e, n, l), e.child;
      case 14:
        return c_(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return f_(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Uh(t, e, l);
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
        return Ki(e), n = fl(Ge), t === null ? (u = Wo(), u === null && (u = re, f = Fo(), u.pooledCache = f, f.refCount++, f !== null && (u.pooledCacheLanes |= l), u = f), e.memoizedState = { parent: n, cache: u }, Io(e), Pa(e, Ge, u)) : ((t.lanes & l) !== 0 && (th(t, e), ec(e, null, null, l), tc()), u = t.memoizedState, f = e.memoizedState, u.parent !== n ? (u = { parent: n, cache: n }, e.memoizedState = u, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = u), Pa(e, Ge, n)) : (n = f.cache, Pa(e, Ge, n), n !== u.cache && Jo(
          e,
          [Ge],
          l,
          !0
        ))), We(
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
        }), n = e.pendingProps, n.name != null && n.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : wt && Mf(e), t !== null && t.memoizedProps.name !== n.name ? e.flags |= 4194816 : ku(t, e), We(t, e, n.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(i(156, e.tag));
  }
  function Ha(t) {
    t.flags |= 4;
  }
  function Hh(t, e, l, n, u) {
    var f;
    if ((f = (t.mode & 32) !== 0) && (f = l === null ? F1(e, n) : F1(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)), f) {
      if (t.flags |= 16777216, (u & 335544128) === u)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (e1()) t.flags |= 8192;
        else
          throw Wi = Rf, Po;
    } else t.flags &= -16777217;
  }
  function b_(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !$1(e))
      if (e1()) t.flags |= 8192;
      else
        throw Wi = Rf, Po;
  }
  function Wf(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? se() : 536870912, t.lanes |= e, Wu |= e);
  }
  function rc(t, e) {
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
        var u = e.type, f = e.memoizedState;
        return t === null ? (Ha(e), f !== null ? (he(e), b_(e, f)) : (he(e), Hh(
          e,
          u,
          null,
          n,
          l
        ))) : f ? f !== t.memoizedState ? (Ha(e), he(e), b_(e, f)) : (he(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && Ha(e), he(e), Hh(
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
          if (f = qe.current, Lu(e))
            Im(e);
          else {
            var m = vc(
              Kt.current
            );
            switch (f) {
              case 1:
                f = m.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                f = m.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    f = m.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    f = m.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    f = m.createElement("div"), f.innerHTML = "<script><\/script>", f = f.removeChild(
                      f.firstChild
                    );
                    break;
                  case "select":
                    f = typeof n.is == "string" ? m.createElement("select", {
                      is: n.is
                    }) : m.createElement("select"), n.multiple ? f.multiple = !0 : n.size && (f.size = n.size);
                    break;
                  default:
                    f = typeof n.is == "string" ? m.createElement(u, { is: n.is }) : m.createElement(u);
                }
            }
            f[Le] = e, f[Xe] = n;
            t: for (m = e.child; m !== null; ) {
              if (m.tag === 5 || m.tag === 6)
                f.appendChild(m.stateNode);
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
            e.stateNode = f;
            t: switch (dl(f, u, n), u) {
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
            if (t = e.stateNode, l = e.memoizedProps, n = null, u = el, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  n = u.memoizedProps;
              }
            t[Le] = e, t = !!(t.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || E1(t.nodeValue, l)), t || Wa(e, !0);
          } else
            t = vc(t).createTextNode(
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
        return on(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = n !== null, t = t !== null && t.memoizedState !== null, l && (n = e.child, u = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (u = n.alternate.memoizedState.cachePool.pool), f = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (f = n.memoizedState.cachePool.pool), f !== u && (n.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Wf(e, e.updateQueue), he(e), null);
      case 4:
        return Yl(), t === null && _d(e.stateNode.containerInfo), e.flags |= 67108864, he(e), null;
      case 10:
        return Da(e.type), he(e), null;
      case 19:
        if (uh(e), n = e.memoizedState, n === null) return he(e), null;
        if (u = (e.flags & 128) !== 0, f = n.rendering, f === null)
          if (u) rc(n, !1);
          else {
            if (Ae !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (f = qf(t), f !== null) {
                  for (e.flags |= 128, rc(n, !1), t = f.updateQueue, e.updateQueue = t, Wf(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    Jm(l, t), l = l.sibling;
                  return lc(
                    e,
                    ol.current & 1 | 2
                  ), wt && Aa(e, n.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            n.tail !== null && gt() > fs && (e.flags |= 128, u = !0, rc(n, !1), e.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = qf(f), t !== null) {
              if (e.flags |= 128, u = !0, t = t.updateQueue, e.updateQueue = t, Wf(e, t), rc(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !f.alternate && !wt)
                return he(e), null;
            } else
              2 * gt() - n.renderingStartTime > fs && l !== 536870912 && (e.flags |= 128, u = !0, rc(n, !1), e.lanes = 4194304);
          n.isBackwards ? (f.sibling = e.child, e.child = f) : (t = n.last, t !== null ? t.sibling = f : e.child = f, n.last = f);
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
          return n.rendering = t, n.tail = t.sibling, n.renderingStartTime = gt(), t.sibling = null, f = ol.current, f = u ? f & 1 | 2 : f & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !l || wt ? lc(e, f) : (l = f, Dt(sl, e), Dt(ol, l), yl === null && (yl = e)), wt && Aa(e, n.treeForkCount), t;
        }
        return he(e), null;
      case 22:
      case 23:
        return on(e), ah(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (he(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : he(e), l = e.updateQueue, l !== null && Wf(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== l && (e.flags |= 2048), t !== null && Y(Fi), null;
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
  function cc(t, e) {
    try {
      var l = e.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        l = u;
        do {
          if ((l.tag & t) === t) {
            n = void 0;
            var f = l.create, m = l.inst;
            n = f(), m.destroy = n;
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
        var f = u.next;
        n = f;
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
        } while (n !== f);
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
            var u = t.stateNode, f = za(t.memoizedProps, u);
            (u.ref === null || u.ref.name !== f) && (u.ref = D1(f)), n = u.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var m = new _n(t);
              v(
                t.child,
                !1,
                UE,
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
  function hl(t, e) {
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
  function Pf(t, e) {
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
  function fc(t) {
    for (var e = t.return; e !== null && (Yh(e) && wE(t.stateNode, e.stateNode), !qh(e)); )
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
      gE(n, t.type, l, e), n[Xe] = e;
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
      u = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(u, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(u), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = ea)), Pf(t, n), kt = !0;
    else if (u !== 4 && (u === 27 && (Pf(t, n), n = null, di(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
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
  function If(t, e, l, n) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? l.insertBefore(u, e) : l.appendChild(u), Pf(t, n), kt = !0;
    else if (u !== 4 && (u === 27 && (Pf(t, n), n = null, di(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (If(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        If(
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
      dl(e, n, l), e[Le] = t, e[Xe] = l;
    } catch (f) {
      ee(t, t.return, f);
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
    for (var f = !1; t !== null; ) {
      if (t.tag === 5) {
        var m = t.stateNode;
        if (n !== null) {
          var p = Od(m);
          n.push(p), p.view && (f = !0);
        } else
          f || Od(m).view && (f = !0);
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
      ) && (f = !0));
      t = t.sibling;
    }
    return f;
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
      var l = t.stateNode, n = t.memoizedProps, u = za(n, l), f = xa(
        n.default,
        l.paired ? n.share : n.enter
      );
      f !== "none" ? Ku(t, u, f, null, !1) ? (es(t), l.paired || e || er(t, n.onEnter)) : ua(t.child, !1) : es(t);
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
                  var f = xa(
                    l.default,
                    l.share
                  );
                  if (f !== "none" && (Ku(
                    t,
                    n,
                    f,
                    null,
                    !1
                  ) ? (f = t.stateNode, u.paired = f, f.paired = u, er(t, l.onShare)) : ua(t.child, !1)), e.delete(n), e.size === 0) break;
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
  function kh(t, e, l, n, u, f, m) {
    for (var p = !1; e !== null; ) {
      if (e.tag === 5) {
        var O = e.stateNode;
        if (f !== null && Vl < f.length) {
          var D = f[Vl], q = Od(O);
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
        f,
        m
      ) && (p = !0));
      e = e.sibling;
    }
    return p;
  }
  function U_(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, n = t.stateNode, u = za(l, n), f = xa(l.default, l.update), m;
        m = t.memoizedState, t.memoizedState = null, n = t;
        var p = t.child;
        Vl = 0, u = kh(
          n,
          p,
          u,
          u,
          f,
          m,
          !1
        ), (t.flags & 4) !== 0 && u && er(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && U_(t);
      t = t.sibling;
    }
  }
  var ll = !1, Pt = !1, ra = !1, Kh = !1, w_ = typeof WeakSet == "function" ? WeakSet : Set, nl = null, ca = !1, sc = !1, ns = !1, Jh = !1;
  function Z2(t, e, l) {
    if (t = t.containerInfo, yd = or, t = Bm(t), wo(t)) {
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
            var f = u.anchorOffset, m = u.focusNode;
            u = u.focusOffset;
            try {
              n.nodeType, m.nodeType;
            } catch {
              n = null;
              break t;
            }
            var p = 0, O = -1, D = -1, q = 0, j = 0, A = t, H = null;
            e: for (; ; ) {
              for (var et; A !== n || f !== 0 && A.nodeType !== 3 || (O = p + f), A !== m || u !== 0 && A.nodeType !== 3 || (D = p + u), A.nodeType === 3 && (p += A.nodeValue.length), (et = A.firstChild) !== null; )
                H = A, A = et;
              for (; ; ) {
                if (A === t) break e;
                if (H === n && ++q === f && (O = p), H === m && ++j === u && (D = p), (et = A.nextSibling) !== null) break;
                A = H, H = A.parentNode;
              }
              A = et;
            }
            n = O === -1 || D === -1 ? null : { start: O, end: D };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Ed = { focusedElem: t, selectionRange: n }, or = !1, l = (l & 335544064) === l, nl = e, e = l ? 9270 : 1024; nl !== null; ) {
      if (t = nl, l && (n = t.deletions, n !== null))
        for (f = 0; f < n.length; f++)
          l && Zh(n[f]);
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
        n = t.child, (t.subtreeFlags & e) !== 0 && n !== null ? (n.return = t, nl = n) : (l && D_(t), as(l));
      }
    }
    hn = null;
  }
  function as(t) {
    for (; nl !== null; ) {
      var e = nl, l = t, n = e.alternate, u = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && n !== null) {
            l = void 0, u = n.memoizedProps, n = n.memoizedState;
            var f = e.stateNode;
            try {
              var m = tu(
                e.type,
                u
              );
              l = f.getSnapshotBeforeUpdate(
                m,
                n
              ), f.__reactInternalSnapshotBeforeUpdate = l;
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
        n.return = e.return, nl = n;
        break;
      }
      nl = e.return;
    }
  }
  function H_(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        fa(t, l), n & 4 && cc(5, l);
        break;
      case 1:
        if (fa(t, l), n & 4)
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
        if (fa(t, l), n & 64 && (t = l.updateQueue, t !== null)) {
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
        fa(t, l), e === null && n & 4 && Bh(l), n & 512 && aa(l, l.return);
        break;
      case 12:
        fa(t, l);
        break;
      case 31:
        fa(t, l), n & 4 && L_(t, l);
        break;
      case 13:
        fa(t, l), n & 4 && X_(t, l), n & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = lE.bind(
          null,
          l
        ), YE(t, l))));
        break;
      case 22:
        if (n = l.memoizedState !== null || ll, !n) {
          var f = e !== null && e.memoizedState !== null || Pt;
          e = ll, u = Pt, ll = n, (Pt = f) && !u ? (n = 2, (l.subtreeFlags & 8772) !== 0 && (n |= 1), kn(
            t,
            l,
            n
          )) : fa(t, l), ll = e, Pt = u;
        }
        break;
      case 30:
        fa(t, l), n & 512 && aa(l, l.return);
        break;
      case 7:
        n & 512 && aa(l, l.return);
      default:
        fa(t, l);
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
            var u = t.stateNode, f = t.memoizedProps.style, m = f != null && f.hasOwnProperty("display") ? f.display : null;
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
    e !== null && (t.alternate = null, Y_(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && ff(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var ve = null, jl = !1;
  function Zn(t, e, l) {
    for (l = l.child; l !== null; )
      B_(t, e, l), l = l.sibling;
  }
  function B_(t, e, l) {
    if (ct && typeof ct.onCommitFiberUnmount == "function")
      try {
        ct.onCommitFiberUnmount(Et, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Pt || hl(l, e), Zn(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Pt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Pt || hl(l, e), fc(l);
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
        Pt || hl(l, e), fc(l);
      case 6:
        if (l.tag === 6 && fc(l), n = ve, u = jl, ve = null, Zn(
          t,
          e,
          l
        ), ve = n, jl = u, ve !== null)
          if (jl)
            try {
              (ve.nodeType === 9 ? ve.body : ve.nodeName === "HTML" ? ve.ownerDocument.body : ve).removeChild(l.stateNode), kt = !0;
            } catch (f) {
              ee(
                l,
                e,
                f
              );
            }
          else
            try {
              ve.removeChild(l.stateNode), kt = !0;
            } catch (f) {
              ee(
                l,
                e,
                f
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
        Pt || (hl(l, e), n = l.stateNode, typeof n.componentWillUnmount == "function" && O_(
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
        hl(l, e), Zn(
          t,
          e,
          l
        );
        break;
      case 7:
        Pt || hl(l, e), Zn(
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
        return e === null && (e = t.stateNode = new w_()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new w_()), e;
      default:
        throw Error(i(435, t.tag));
    }
  }
  function is(t, e) {
    var l = Q2(t);
    e.forEach(function(n) {
      if (!l.has(n)) {
        l.add(n);
        var u = nE.bind(null, t, n);
        n.then(u, u);
      }
    });
  }
  function xl(t, e, l) {
    var n = e.deletions;
    if (n !== null)
      for (var u = 0; u < n.length; u++) {
        var f = n[u], m = t, p = e, O = p;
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
        B_(m, p, f), ve = null, jl = !1, m = f.alternate, m !== null && (m.return = null), f.return = null;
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
          for (var f = 0; f < n.length; f++) {
            var m = n[f];
            m.ref.impl = m.nextImpl;
          }
        xl(e, t, l), Cl(t), u & 4 && (ui(3, t, t.return), cc(3, t), ui(5, t, t.return));
        break;
      case 1:
        xl(e, t, l), Cl(t), u & 512 && (Pt || n === null || hl(n, n.return)), u & 64 && ll && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (f = Qn, xl(e, t, l), Cl(t), u & 512 && (Pt || n === null || hl(n, n.return)), u & 4)
          if (u = n !== null ? n.memoizedState : null, l = t.memoizedState, n === null)
            if (l === null)
              if (t.stateNode === null)
                if (ll)
                  t.stateNode = O1(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, u = f.ownerDocument || f;
                    e: switch (e) {
                      case "title":
                        n = u.getElementsByTagName("title")[0], (!n || n[qr] || n[Le] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = u.createElement(e), u.head.insertBefore(
                          n,
                          u.querySelector("head > title")
                        )), dl(n, e, l), n[Le] = t, tl(n), e = n;
                        break t;
                      case "link":
                        if (f = J1(
                          "link",
                          "href",
                          u
                        ).get(e + (l.href || ""))) {
                          for (m = 0; m < f.length; m++)
                            if (n = f[m], n.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && n.getAttribute("rel") === (l.rel == null ? null : l.rel) && n.getAttribute("title") === (l.title == null ? null : l.title) && n.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              f.splice(m, 1);
                              break e;
                            }
                        }
                        n = u.createElement(e), dl(n, e, l), u.head.appendChild(n);
                        break;
                      case "meta":
                        if (f = J1(
                          "meta",
                          "content",
                          u
                        ).get(e + (l.content || ""))) {
                          for (m = 0; m < f.length; m++)
                            if (n = f[m], n.getAttribute("content") === (l.content == null ? null : "" + l.content) && n.getAttribute("name") === (l.name == null ? null : l.name) && n.getAttribute("property") === (l.property == null ? null : l.property) && n.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && n.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              f.splice(m, 1);
                              break e;
                            }
                        }
                        n = u.createElement(e), dl(n, e, l), u.head.appendChild(n);
                        break;
                      default:
                        throw Error(i(468, e));
                    }
                    n[Le] = t, tl(n), e = n;
                  }
                  t.stateNode = e;
                }
              else
                ll || wd(f, t.type, t.stateNode);
            else
              t.stateNode = K1(
                f,
                l,
                t.memoizedProps
              );
          else
            u !== l ? (u === null ? (e = n.stateNode, e === null || Pt || e.parentNode.removeChild(e)) : u.count--, l === null ? ll || wd(f, t.type, t.stateNode) : K1(f, l, t.memoizedProps)) : l === null && t.stateNode !== null && Lh(
              t,
              t.memoizedProps,
              n.memoizedProps
            );
        break;
      case 27:
        xl(e, t, l), Cl(t), u & 512 && (Pt || n === null || hl(n, n.return)), n !== null && u & 4 && Lh(
          t,
          t.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (f = ra, ra = !1, xl(e, t, l), ra = f, Cl(t), u & 512 && (Pt || n === null || hl(n, n.return)), t.flags & 32) {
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
        if (xl(e, t, l), Cl(t), u & 4) {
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
        if (kt = !1, Es = null, f = Qn, Qn = yc(e.containerInfo), xl(e, t, l), Qn = f, Cl(t), u & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            hr(e.containerInfo);
          } catch (q) {
            ee(t, t.return, q);
          }
        Kh && (Kh = !1, V_(t)), kt = !1;
        break;
      case 4:
        u = ra, ra = ll, n = cm(), f = Qn, Qn = yc(
          t.stateNode.containerInfo
        ), xl(e, t, l), Cl(t), Qn = f, kt && sc && (ns = !0), kt = n, ra = u;
        break;
      case 12:
        xl(e, t, l), Cl(t);
        break;
      case 31:
        xl(e, t, l), Cl(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, is(t, e)));
        break;
      case 13:
        xl(e, t, l), Cl(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (cs = gt()), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, is(t, e)));
        break;
      case 22:
        f = t.memoizedState !== null, m = n !== null && n.memoizedState !== null;
        var p = ll, O = Pt, D = ra;
        ll = p || f, ra = D || f, Pt = O || m, xl(e, t, l), Pt = O, ra = D, ll = p, Cl(t), u & 8192 && (e = t.stateNode, e._visibility = f ? e._visibility & -2 : e._visibility | 1, !f || n === null || m || ll || Pt || (e = m || Pt, l = ll, n = Pt, ll = f || ll, Pt = e, ri(t, 2), ll = l, Pt = n), !f && ra || Fh(t, f)), u & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, is(t, l))));
        break;
      case 19:
        xl(e, t, l), Cl(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, is(t, e)));
        break;
      case 30:
        u & 512 && (Pt || n === null || hl(n, n.return)), u = cm(), f = sc, m = (l & 335544064) === l, p = t.memoizedProps, sc = m && xa(
          p.default,
          p.update
        ) !== "none", xl(e, t, l), Cl(t), m && n !== null && kt && (t.flags |= 4), sc = f, kt = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Pt || n === null || hl(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = t);
      default:
        xl(e, t, l), Cl(t);
    }
  }
  function Cl(t) {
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
            var f = u.stateNode;
            n === null ? n = [f] : n.push(f);
          }
          if (qh(u)) break;
          u = u.return;
        }
        var m = n;
        if (l == null) throw Error(i(160));
        switch (l.tag) {
          case 27:
            var p = l.stateNode, O = Xh(t);
            If(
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
            If(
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
    else U_(e);
  }
  function j_(t, e) {
    var l = t.alternate;
    if (l === null) Vh(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Jh = ca = !1, A_(), Ju(e, t), !ca && !ns) {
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
          n = ca, ca = !1, Ju(e, t), ca && (ns = !0), ca = n;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Vh(t, !1) : Ju(e, t));
          break;
        case 30:
          n = ca, u = A_(), ca = !1, Ju(e, t), ca && (t.flags |= 4);
          var f = t.memoizedProps, m = t.stateNode;
          e = za(f, m), m = za(l.memoizedProps, m);
          var p = xa(f.default, f.update);
          p === "none" ? e = !1 : (f = l.memoizedState, l.memoizedState = null, l = t.child, Vl = 0, e = kh(
            t,
            l,
            e,
            m,
            p,
            f,
            !0
          ), Vl !== (f === null ? 0 : f.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (er(
            t,
            t.memoizedProps.onUpdate
          ), ia = u) : u !== null && (u.push.apply(u, ia), ia = u), ca = (t.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          Ju(e, t);
      }
  }
  function fa(t, e) {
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
          hl(l, l.return);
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
          hl(l, l.return), l.tag !== 5 && l.tag !== 27 || fc(l), ri(
            l,
            n
          );
          break;
        case 6:
          fc(l);
          break;
        case 26:
          hl(l, l.return), u = l.stateNode, l.memoizedState !== null || u === null || Pt || u.parentNode.removeChild(u), ri(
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
          hl(l, l.return), ri(
            l,
            n
          );
          break;
        case 7:
          hl(l, l.return);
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
      var n = e.alternate, u = t, f = e, m = f.flags, p = (l & 1) !== 0;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          kn(
            u,
            f,
            l
          ), cc(4, f);
          break;
        case 1:
          if (kn(
            u,
            f,
            l
          ), n = f, u = n.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (q) {
              ee(n, n.return, q);
            }
          if (n = f, u = n.updateQueue, u !== null) {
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
          p && m & 64 && T_(f), aa(f, f.return);
          break;
        case 27:
          (l & 2) !== 0 && x_(f);
        case 5:
          f.tag !== 5 && f.tag !== 27 || M_(f), kn(
            u,
            f,
            l
          ), p && n === null && m & 4 && Bh(f), aa(f, f.return);
          break;
        case 6:
          M_(f);
          break;
        case 26:
          O = f.stateNode, f.memoizedState !== null || O === null || ll || wd(
            yc(O.ownerDocument),
            f.type,
            O
          ), kn(
            u,
            f,
            l
          ), p && n === null && m & 4 && Bh(f), aa(f, f.return);
          break;
        case 12:
          kn(
            u,
            f,
            l
          );
          break;
        case 31:
          kn(
            u,
            f,
            l
          ), p && m & 4 && L_(u, f);
          break;
        case 13:
          kn(
            u,
            f,
            l
          ), p && m & 4 && X_(u, f);
          break;
        case 22:
          f.memoizedState === null && kn(
            u,
            f,
            l
          ), aa(f, f.return);
          break;
        case 30:
          kn(
            u,
            f,
            l
          ), aa(f, f.return);
          break;
        case 7:
          aa(f, f.return);
        default:
          kn(
            u,
            f,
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
  function Un(t, e, l, n) {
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
    var f = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Un(
          t,
          e,
          l,
          n
        ), f & 2048 && cc(9, e);
        break;
      case 1:
        Un(
          t,
          e,
          l,
          n
        );
        break;
      case 3:
        Un(
          t,
          e,
          l,
          n
        ), u && Jh && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), f & 2048 && (f = null, e.alternate !== null && (f = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== f && (e.refCount++, f != null && Fr(f)));
        break;
      case 12:
        if (f & 2048) {
          Un(
            t,
            e,
            l,
            n
          ), f = e.stateNode;
          try {
            var m = e.memoizedProps, p = m.id, O = m.onPostCommit;
            typeof O == "function" && O(
              p,
              e.alternate === null ? "mount" : "update",
              f.passiveEffectDuration,
              -0
            );
          } catch (D) {
            ee(e, e.return, D);
          }
        } else
          Un(
            t,
            e,
            l,
            n
          );
        break;
      case 31:
        Un(
          t,
          e,
          l,
          n
        );
        break;
      case 13:
        Un(
          t,
          e,
          l,
          n
        );
        break;
      case 23:
        break;
      case 22:
        m = e.stateNode, p = e.alternate, e.memoizedState !== null ? (u && p !== null && p.memoizedState === null && ls(p), m._visibility & 2 ? Un(
          t,
          e,
          l,
          n
        ) : oc(
          t,
          e
        )) : (u && p !== null && p.memoizedState !== null && ls(e), m._visibility & 2 ? Un(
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
        ))), f & 2048 && Wh(p, e);
        break;
      case 24:
        Un(
          t,
          e,
          l,
          n
        ), f & 2048 && Ph(e.alternate, e);
        break;
      case 30:
        u && (f = e.alternate, f !== null && (ua(f.child, !0), ua(e.child, !0))), Un(
          t,
          e,
          l,
          n
        );
        break;
      default:
        Un(
          t,
          e,
          l,
          n
        );
    }
  }
  function Fu(t, e, l, n, u) {
    for (u = u && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var f = t, m = e, p = l, O = n, D = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          Fu(
            f,
            m,
            p,
            O,
            u
          ), cc(8, m);
          break;
        case 23:
          break;
        case 22:
          var q = m.stateNode;
          m.memoizedState !== null ? q._visibility & 2 ? Fu(
            f,
            m,
            p,
            O,
            u
          ) : oc(
            f,
            m
          ) : (q._visibility |= 2, Fu(
            f,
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
            f,
            m,
            p,
            O,
            u
          ), u && D & 2048 && Ph(m.alternate, m);
          break;
        default:
          Fu(
            f,
            m,
            p,
            O,
            u
          );
      }
      e = e.sibling;
    }
  }
  function oc(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, n = e, u = n.flags;
        switch (n.tag) {
          case 22:
            oc(l, n), u & 2048 && Wh(
              n.alternate,
              n
            );
            break;
          case 24:
            oc(l, n), u & 2048 && Ph(n.alternate, n);
            break;
          default:
            oc(l, n);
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
        ), t.flags & eu && (t.memoizedState !== null ? WE(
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
        Qn = yc(t.stateNode.containerInfo), lu(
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
  function hc(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          nl = n, J_(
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
        hc(t), t.flags & 2048 && ui(9, t, t.return);
        break;
      case 3:
        hc(t);
        break;
      case 12:
        hc(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, us(t)) : hc(t);
        break;
      default:
        hc(t);
    }
  }
  function us(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          nl = n, J_(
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
    for (; nl !== null; ) {
      var l = nl;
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
      if (n = l.child, n !== null) n.return = l, nl = n;
      else
        t: for (l = t; nl !== null; ) {
          n = nl;
          var u = n.sibling, f = n.return;
          if (Y_(n), n === l) {
            nl = null;
            break t;
          }
          if (u !== null) {
            u.return = f, nl = u;
            break t;
          }
          nl = f;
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
  }, K2 = typeof WeakMap == "function" ? WeakMap : Map, Jt = 0, re = null, Xt = null, Vt = 0, te = 0, dn = null, ci = !1, $u = !1, Ih = !1, qa = 0, Ae = 0, fi = 0, nu = 0, rs = 0, mn = 0, Wu = 0, dc = null, Zl = null, td = !1, cs = 0, F_ = 0, fs = 1 / 0, ss = null, si = null, be = 0, Kn = null, au = null, sa = 0, ed = 0, ld = null, $_ = null, Pu = null, Iu = null, tr = null, mc = 0, os = null;
  function gn() {
    return (Jt & 2) !== 0 && Vt !== 0 ? Vt & -Vt : nt.T !== null ? hd() : xe();
  }
  function W_() {
    if (mn === 0)
      if ((Vt & 536870912) === 0 || wt) {
        var t = Ut;
        Ut <<= 1, (Ut & 3932160) === 0 && (Ut = 262144), mn = t;
      } else mn = 536870912;
    return t = sl.current, t !== null && (t.flags |= 32), mn;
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
      Vt,
      mn,
      !1
    )), vl(t, l), ((Jt & 2) === 0 || t !== re) && (t === re && ((Jt & 2) === 0 && (nu |= l), Ae === 4 && oi(
      t,
      Vt,
      mn,
      !1
    )), oa(t));
  }
  function P_(t, e, l) {
    if ((Jt & 6) !== 0) throw Error(i(327));
    var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || $t(t, e), u = n ? $2(t, e) : ad(t, e, !0), f = n;
    do {
      if (u === 0) {
        $u && !n && oi(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, f && !J2(l)) {
          u = ad(t, e, !1), f = !1;
          continue;
        }
        if (u === 2) {
          if (f = e, t.errorRecoveryDisabledLanes & f)
            var m = 0;
          else
            m = t.pendingLanes & -536870913, m = m !== 0 ? m : m & 536870912 ? 536870912 : 0;
          if (m !== 0) {
            e = m;
            t: {
              var p = t;
              u = dc;
              var O = p.current.memoizedState.isDehydrated;
              if (O && (lr(p, m).flags |= 256), m = ad(
                p,
                m,
                !1
              ), m !== 2 && m !== 6) {
                if (Ih && !O) {
                  p.errorRecoveryDisabledLanes |= f, nu |= f, u = 4;
                  break t;
                }
                f = Zl, Zl = u, f !== null && (Zl === null ? Zl = f : Zl.push.apply(
                  Zl,
                  f
                ));
              }
              u = m;
            }
            if (f = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          lr(t, 0), oi(t, e, 0, !0);
          break;
        }
        t: {
          switch (n = t, f = u, f) {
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
                !ci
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
          if ((e & 62914560) === e && (u = cs + 300 - gt(), 10 < u)) {
            if (oi(
              n,
              e,
              mn,
              !ci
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
                ci,
                f,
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
            ci,
            f,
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
  function I_(t, e, l, n, u, f, m, p, O, D, q, j, A, H) {
    t.timeoutHandle = -1;
    var et = e.subtreeFlags, rt = (f & 335544064) === f;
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
      f,
      j
    ), rt && (et = j, rt = t.containerInfo, rt = (rt.nodeType === 9 ? rt : rt.ownerDocument).__reactViewTransition, rt != null && (et.count++, et.waitingForViewTransition = !0, et = Sc.bind(et), rt.finished.then(et, et))), et = (f & 62914560) === f ? cs - gt() : (f & 4194048) === f ? F_ - gt() : 0, et = PE(
      j,
      et
    ), et !== null)) {
      sa = f, t.cancelPendingCommit = et(
        r1.bind(
          null,
          t,
          e,
          f,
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
      ), oi(t, f, m, !D);
      return;
    }
    r1(
      t,
      e,
      f,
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
          var u = l[n], f = u.getSnapshot;
          u = u.value;
          try {
            if (!sn(f(), u)) return !1;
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
      var f = 31 - P(u), m = 1 << f;
      n[f] = -1, u &= ~m;
    }
    l !== 0 && Ye(t, l, e);
  }
  function hs() {
    return (Jt & 6) === 0 ? (gc(0), !1) : !0;
  }
  function nd() {
    if (Xt !== null) {
      if (te === 0)
        var t = Xt.return;
      else
        t = Xt, Na = Qi = null, oh(t), Vu = null, Pr = 0, t = Xt;
      for (; t !== null; )
        S_(t.alternate, t), t = t.return;
      Xt = null;
    }
  }
  function lr(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, vE(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), sa = 0, nd(), re = t, Xt = l = Ca(t.current, null), Vt = e, te = 0, dn = null, ci = !1, $u = $t(t, e), Ih = !1, Wu = mn = rs = nu = fi = Ae = 0, Zl = dc = null, td = !1, qa = Wt(t, e), Ef(), l;
  }
  function t1(t, e) {
    Ct = null, nt.H = Qf, e === Gu || e === Df ? (e = rg(), te = 3) : e === Po ? (e = rg(), te = 4) : te = e === zh ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, dn = e, Xt === null && (Ae = 1, kf(
      t,
      An(e, t.current)
    ));
  }
  function e1() {
    var t = sl.current;
    return t === null ? !0 : (Vt & 4194048) === Vt ? yl === null : (Vt & 62914560) === Vt || (Vt & 536870912) !== 0 ? t === yl : !1;
  }
  function l1() {
    var t = nt.H;
    return nt.H = Qf, t === null ? Qf : t;
  }
  function n1() {
    var t = nt.A;
    return nt.A = k2, t;
  }
  function ds() {
    Ae = 4, ci || (Vt & 4194048) !== Vt && sl.current !== null || ($u = !0), (fi & 134217727) === 0 && (nu & 134217727) === 0 || re === null || oi(
      re,
      Vt,
      mn,
      !1
    );
  }
  function ad(t, e, l) {
    var n = Jt;
    Jt |= 2;
    var u = l1(), f = n1();
    (re !== t || Vt !== e) && (ss = null, lr(t, e)), e = !1;
    var m = Ae;
    t: do
      try {
        if (te !== 0 && Xt !== null) {
          var p = Xt, O = dn;
          switch (te) {
            case 8:
              nd(), m = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              sl.current === null && (e = !0);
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
    return e && t.shellSuspendCounter++, Na = Qi = null, Jt = n, nt.H = u, nt.A = f, Xt === null && (re = null, Vt = 0, Ef()), m;
  }
  function F2() {
    for (; Xt !== null; ) a1(Xt);
  }
  function $2(t, e) {
    var l = Jt;
    Jt |= 2;
    var n = l1(), u = n1();
    re !== t || Vt !== e ? (ss = null, fs = gt() + 500, lr(t, e)) : $u = $t(
      t,
      e
    );
    t: do
      try {
        if (te !== 0 && Xt !== null) {
          e = Xt;
          var f = dn;
          e: switch (te) {
            case 1:
              te = 0, dn = null, nr(t, e, f, 1);
              break;
            case 2:
            case 9:
              if (ig(f)) {
                te = 0, dn = null, i1(e);
                break;
              }
              e = function() {
                te !== 2 && te !== 9 || re !== t || (te = 7), oa(t);
              }, f.then(e, e);
              break t;
            case 3:
              te = 7;
              break t;
            case 4:
              te = 5;
              break t;
            case 7:
              ig(f) ? (te = 0, dn = null, i1(e)) : (te = 0, dn = null, nr(t, e, f, 7));
              break;
            case 5:
              var m = null;
              switch (Xt.tag) {
                case 26:
                  m = Xt.memoizedState;
                case 5:
                case 27:
                  var p = Xt;
                  if (m ? $1(m) : p.stateNode.complete) {
                    te = 0, dn = null;
                    var O = p.sibling;
                    if (O !== null) Xt = O;
                    else {
                      var D = p.return;
                      D !== null ? (Xt = D, ms(D)) : Xt = null;
                    }
                    break e;
                  }
              }
              te = 0, dn = null, nr(t, e, f, 5);
              break;
            case 6:
              te = 0, dn = null, nr(t, e, f, 6);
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
    return Na = Qi = null, nt.H = n, nt.A = u, Jt = l, Xt !== null ? 0 : (re = null, Vt = 0, Ef(), Ae);
  }
  function W2() {
    for (; Xt !== null && !Pn(); )
      a1(Xt);
  }
  function a1(t) {
    var e = E_(t.alternate, t, qa);
    t.memoizedProps = t.pendingProps, e === null ? ms(t) : Xt = e;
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
          Vt
        );
        break;
      case 11:
        e = d_(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Vt
        );
        break;
      case 5:
        oh(e);
        var n = e;
        n === el && (wt ? (zf(n), n.tag === 5 && n.stateNode != null && (oe = n.stateNode)) : (zf(n), wt = !0));
      default:
        S_(l, e), e = Xt = Jm(e, qa), e = E_(l, e, qa);
    }
    t.memoizedProps = t.pendingProps, e === null ? ms(t) : Xt = e;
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
        Vt
      )) {
        Ae = 1, kf(
          t,
          An(l, t.current)
        ), Xt = null;
        return;
      }
    } catch (f) {
      if (u !== null) throw Xt = u, f;
      Ae = 1, kf(
        t,
        An(l, t.current)
      ), Xt = null;
      return;
    }
    e.flags & 32768 ? (wt || n === 1 ? t = !0 : $u || (Vt & 536870912) !== 0 ? t = !1 : (ci = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = sl.current, n !== null && n.tag === 13 && (n.flags |= 16384))), u1(e, t)) : ms(e);
  }
  function ms(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        u1(
          e,
          ci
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
        Xt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        Xt = e;
        return;
      }
      Xt = e = t;
    } while (e !== null);
    Ae === 0 && (Ae = 5);
  }
  function u1(t, e) {
    do {
      var l = j2(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, Xt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        Xt = t;
        return;
      }
      Xt = t = l;
    } while (t !== null);
    Ae = 6, Xt = null;
  }
  function r1(t, e, l, n, u, f, m, p, O, D, q, j) {
    t.cancelPendingCommit = null;
    do
      gs();
    while (be !== 0);
    if ((Jt & 6) !== 0) throw Error(i(327));
    if (e !== null) {
      if (e === t.current) throw Error(i(177));
      t === re && (Xt = re = null, Vt = 0), au = e, Kn = t, sa = l, ld = u, $_ = n, P2(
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
  function P2(t, e, l, n, u, f, m) {
    var p = e.lanes | e.childLanes;
    if (ed = p, p |= Lo, Fe(
      t,
      l,
      p,
      n,
      u,
      f
    ), Iu = null, (l & 335544064) === l ? (tr = z2(t), n = 10262) : (tr = null, n = 10256), (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, aE(pl, function() {
      return cd(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), ts = !1, n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = nt.T, nt.T = null, u = ft.p, ft.p = 2, f = Jt, Jt |= 4;
      try {
        Z2(t, e, l);
      } finally {
        Jt = f, ft.p = u, nt.T = n;
      }
    }
    be = 1, ts ? Pu = OE(
      m,
      t.containerInfo,
      tr,
      id,
      ud,
      tE,
      rd,
      cd,
      I2
    ) : (id(), ud(), rd());
  }
  function I2(t) {
    if (be !== 0) {
      var e = Kn.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function tE() {
    be === 3 && (be = 0, j_(au, Kn), be = 4);
  }
  function id() {
    if (be === 1) {
      be = 0;
      var t = Kn, e = au, l = sa, n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        n = nt.T, nt.T = null;
        var u = ft.p;
        ft.p = 2;
        var f = Jt;
        Jt |= 4;
        try {
          sc = ns = !1, G_(e, t, l), l = Ed;
          var m = Bm(t.containerInfo), p = l.focusedElem, O = l.selectionRange;
          if (m !== p && p && p.ownerDocument && Ym(
            p.ownerDocument.documentElement,
            p
          )) {
            if (O !== null && wo(p)) {
              var D = O.start, q = O.end;
              if (q === void 0 && (q = D), "selectionStart" in p)
                p.selectionStart = D, p.selectionEnd = Math.min(
                  q,
                  p.value.length
                );
              else {
                var j = p.ownerDocument || document, A = j && j.defaultView || window;
                if (A.getSelection) {
                  var H = A.getSelection(), et = p.textContent.length, rt = Math.min(O.start, et), At = O.end === void 0 ? rt : Math.min(O.end, et);
                  !H.extend && rt > At && (m = At, At = rt, rt = m);
                  var N = qm(
                    p,
                    rt
                  ), z = qm(
                    p,
                    At
                  );
                  if (N && z && (H.rangeCount !== 1 || H.anchorNode !== N.node || H.anchorOffset !== N.offset || H.focusNode !== z.node || H.focusOffset !== z.offset)) {
                    var U = j.createRange();
                    U.setStart(N.node, N.offset), H.removeAllRanges(), rt > At ? (H.addRange(U), H.extend(z.node, z.offset)) : (U.setEnd(z.node, z.offset), H.addRange(U));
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
          or = !!yd, Ed = yd = null;
        } finally {
          Jt = f, ft.p = u, nt.T = n;
        }
      }
      t.current = e, be = 2;
    }
  }
  function ud() {
    if (be === 2) {
      be = 0;
      var t = Kn, e = au, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = nt.T, nt.T = null;
        var n = ft.p;
        ft.p = 2;
        var u = Jt;
        Jt |= 4;
        try {
          H_(t, e.alternate, e);
        } finally {
          Jt = u, ft.p = n, nt.T = l;
        }
      }
      be = 3;
    }
  }
  function rd() {
    if (be === 4 || be === 3) {
      be = 0;
      var t = Pu;
      Pu = null, Ea();
      var e = Kn, l = au, n = sa, u = $_, f = (n & 335544064) === n ? 10262 : 10256;
      if ((l.subtreeFlags & f) !== 0 || (l.flags & f) !== 0 ? be = 5 : (be = 0, au = Kn = null, c1(e, e.pendingLanes)), f = e.pendingLanes, f === 0 && (si = null), Be(n), l = l.stateNode, ct && typeof ct.onCommitFiberRoot == "function")
        try {
          ct.onCommitFiberRoot(
            Et,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        l = nt.T, f = ft.p, ft.p = 2, nt.T = null;
        try {
          for (var m = e.onRecoverableError, p = 0; p < u.length; p++) {
            var O = u[p];
            m(O.value, {
              componentStack: O.stack
            });
          }
        } finally {
          nt.T = l, ft.p = f;
        }
      }
      if (u = Iu, m = tr, tr = null, u !== null && (Iu = null, m === null && (m = []), t !== null))
        for (O = 0; O < u.length; O++)
          l = (0, u[O])(
            m
          ), l !== void 0 && t.finished.finally(l);
      (sa & 3) !== 0 && gs(), oa(e), f = e.pendingLanes, (n & 261930) !== 0 && (f & 42) !== 0 ? e === os ? mc++ : (mc = 0, os = e) : (mc = 0, os = null), gc(0);
    }
  }
  function c1(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Fr(e)));
  }
  function gs() {
    return Pu !== null && (Pu.skipTransition(), Pu = null), id(), ud(), rd(), cd();
  }
  function cd() {
    if (be !== 5) return !1;
    var t = Kn, e = ed;
    ed = 0;
    var l = Be(sa), n = nt.T, u = ft.p;
    try {
      ft.p = 32 > l ? 32 : l, nt.T = null, l = ld, ld = null;
      var f = Kn, m = sa;
      if (be = 0, au = Kn = null, sa = 0, (Jt & 6) !== 0) throw Error(i(331));
      var p = Jt;
      if (Jt |= 4, K_(f.current), Z_(
        f,
        f.current,
        m,
        l
      ), Jt = p, gc(0, !1), ct && typeof ct.onPostCommitFiberRoot == "function")
        try {
          ct.onPostCommitFiberRoot(Et, f);
        } catch {
        }
      return !0;
    } finally {
      ft.p = u, nt.T = n, c1(t, e);
    }
  }
  function f1(t, e, l) {
    e = An(l, e), e = Mh(t.stateNode, e, 2), t = li(t, e, 2), t !== null && (vl(t, 2), oa(t));
  }
  function ee(t, e, l) {
    if (t.tag === 3)
      f1(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          f1(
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
            ), vl(n, 2), oa(n));
            break;
          }
        }
        e = e.return;
      }
  }
  function fd(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new K2();
      var u = /* @__PURE__ */ new Set();
      n.set(e, u);
    } else
      u = n.get(e), u === void 0 && (u = /* @__PURE__ */ new Set(), n.set(e, u));
    u.has(l) || (Ih = !0, u.add(l), t = eE.bind(null, t, e, l), e.then(t, t));
  }
  function eE(t, e, l) {
    var n = t.pingCache;
    n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, re === t && (Vt & l) === l && ((Ae === 4 || Ae === 3 && (Vt & 62914560) === Vt && 300 > gt() - cs) && (Jt & 2) === 0 ? lr(t, 0) : rs |= l, Wu === Vt && (Wu = 0)), oa(t);
  }
  function s1(t, e) {
    e === 0 && (e = se()), t = Vi(t, e), t !== null && (vl(t, e), oa(t));
  }
  function lE(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), s1(t, l);
  }
  function nE(t, e) {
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
  function aE(t, e) {
    return $n(t, e);
  }
  var ar = null, ir = null, sd = !1, _s = !1, od = !1, hi = 0;
  function oa(t) {
    t !== ir && t.next === null && (ir === null ? ar = ir = t : ir = ir.next = t), _s = !0, sd || (sd = !0, uE());
  }
  function gc(t, e) {
    if (!od && _s) {
      od = !0;
      do
        for (var l = !1, n = ar; n !== null; ) {
          if (t !== 0) {
            var u = n.pendingLanes;
            if (u === 0) var f = 0;
            else {
              var m = n.suspendedLanes, p = n.pingedLanes;
              f = (1 << 31 - P(42 | t) + 1) - 1, f &= u & ~(m & ~p), f = f & 201326741 ? f & 201326741 | 1 : f ? f | 2 : 0;
            }
            f !== 0 && (l = !0, m1(n, f));
          } else
            f = Vt, f = ue(
              n,
              n === re ? f : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (f & 3) === 0 || $t(n, f) || (l = !0, m1(n, f));
          n = n.next;
        }
      while (l);
      od = !1;
    }
  }
  function iE() {
    o1();
  }
  function o1() {
    _s = sd = !1;
    var t = 0;
    hi !== 0 && pE() && (t = hi);
    for (var e = gt(), l = null, n = ar; n !== null; ) {
      var u = n.next, f = h1(n, e);
      f === 0 ? (n.next = null, l === null ? ar = u : l.next = u, u === null && (ir = l)) : (l = n, (t !== 0 || (f & 3) !== 0) && (_s = !0)), n = u;
    }
    be !== 0 && be !== 5 || gc(t), hi !== 0 && (hi = 0);
  }
  function h1(t, e) {
    for (var l = t.suspendedLanes, n = t.pingedLanes, u = t.expirationTimes, f = t.pendingLanes & -62914561; 0 < f; ) {
      var m = 31 - P(f), p = 1 << m, O = u[m];
      O === -1 ? ((p & l) === 0 || (p & n) !== 0) && (u[m] = un(p, e)) : O <= e && (t.expiredLanes |= p), f &= ~p;
    }
    if (e = re, l = Vt, l = ue(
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
          l = pl;
          break;
        case 268435456:
          l = Ta;
          break;
        default:
          l = pl;
      }
      return n = d1.bind(null, t), l = $n(l, n), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return n !== null && n !== null && Wn(n), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function d1(t, e) {
    if (be !== 0 && be !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (gs() && t.callbackNode !== l)
      return null;
    var n = Vt;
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
  function uE() {
    yE(function() {
      (Jt & 6) !== 0 ? $n(
        Ll,
        iE
      ) : o1();
    });
  }
  function hd() {
    if (hi === 0) {
      var t = Ji;
      t === 0 && (t = Ee, Ee <<= 1, (Ee & 261888) === 0 && (Ee = 256)), hi = t;
    }
    return hi;
  }
  function g1(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : hf(t);
  }
  function rE(t, e, l, n, u) {
    if (e === "submit" && l && l.stateNode === u) {
      var f = g1(
        (u[Xe] || null).action
      ), m = n.submitter;
      m && (e = (e = m[Xe] || null) ? g1(e.formAction) : m.getAttribute("formAction"), e !== null && (f = e, m = null));
      var p = new _f(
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
                  Eh(
                    l,
                    {
                      pending: !0,
                      data: O,
                      method: u.method,
                      action: f
                    },
                    null,
                    O
                  );
                }
              } else
                typeof f == "function" && (p.preventDefault(), O = new FormData(u, m), Eh(
                  l,
                  {
                    pending: !0,
                    data: O,
                    method: u.method,
                    action: f
                  },
                  f,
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
    var md = Bo[dd], cE = md.toLowerCase(), fE = md[0].toUpperCase() + md.slice(1);
    jn(
      cE,
      "on" + fE
    );
  }
  jn(Gm, "onAnimationEnd"), jn(Vm, "onAnimationIteration"), jn(jm, "onAnimationStart"), jn("dblclick", "onDoubleClick"), jn("focusin", "onFocus"), jn("focusout", "onBlur"), jn(v2, "onTransitionRun"), jn(y2, "onTransitionStart"), jn(E2, "onTransitionCancel"), jn(Zm, "onTransitionEnd"), xu("onMouseEnter", ["mouseout", "mouseover"]), xu("onMouseLeave", ["mouseout", "mouseover"]), xu("onPointerEnter", ["pointerout", "pointerover"]), xu("onPointerLeave", ["pointerout", "pointerover"]), Li(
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
  var _c = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), sE = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_c)
  );
  function _1(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var n = t[l], u = n.event;
      n = n.listeners;
      t: {
        var f = void 0;
        if (e)
          for (var m = n.length - 1; 0 <= m; m--) {
            var p = n[m], O = p.instance, D = p.currentTarget;
            if (p = p.listener, O !== f && u.isPropagationStopped())
              break t;
            f = p, u.currentTarget = D;
            try {
              f(u);
            } catch (q) {
              yf(q);
            }
            u.currentTarget = null, f = O;
          }
        else
          for (m = 0; m < n.length; m++) {
            if (p = n[m], O = p.instance, D = p.currentTarget, p = p.listener, O !== f && u.isPropagationStopped())
              break t;
            f = p, u.currentTarget = D;
            try {
              f(u);
            } catch (q) {
              yf(q);
            }
            u.currentTarget = null, f = O;
          }
      }
    }
  }
  function Gt(t, e) {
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
        l !== "selectionchange" && (sE.has(l) || gd(l, !1, t), gd(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[ps] || (e[ps] = !0, gd("selectionchange", !1, e));
    }
  }
  function p1(t, e, l, n) {
    switch (up(e)) {
      case 2:
        var u = lb;
        break;
      case 8:
        u = nb;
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
    var f = n;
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
              n = f = m;
              continue t;
            }
            p = p.parentNode;
          }
        }
        n = n.return;
      }
    pm(function() {
      var D = f, q = So(l), j = [];
      t: {
        var A = Qm.get(t);
        if (A !== void 0) {
          var H = _f, et = t;
          switch (t) {
            case "keypress":
              if (mf(l) === 0) break t;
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
              H = Em;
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
              H = wy;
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
          var rt = (e & 4) !== 0, At = !rt && (t === "scroll" || t === "scrollend"), N = rt ? A !== null ? A + "Capture" : null : A;
          rt = [];
          for (var z = D, U; z !== null; ) {
            var V = z;
            if (U = V.stateNode, V = V.tag, V !== 5 && V !== 26 && V !== 27 || U === null || N === null || (V = Br(z, N), V != null && rt.push(
              pc(z, V, U)
            )), At) break;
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
          if (H = t === "mouseover" || t === "pointerover", A = t === "mouseout" || t === "pointerout", H && l !== bo && (et = l.relatedTarget || l.fromElement) && (Bi(et) || et[cl]))
            break t;
          (A || H) && (et = q.window === q ? q : (H = q.ownerDocument) ? H.defaultView || H.parentWindow : window, A ? (H = l.relatedTarget || l.toElement, A = D, H = H ? Bi(H) : null, H !== null && (At = s(H), rt = H.tag, H !== At || rt !== 5 && rt !== 27 && rt !== 6) && (H = null)) : (A = null, H = D), A !== H && (rt = Em, V = "onMouseLeave", N = "onMouseEnter", z = "mouse", (t === "pointerout" || t === "pointerover") && (rt = Sm, V = "onPointerLeave", N = "onPointerEnter", z = "pointer"), At = A == null ? et : Yr(A), U = H == null ? et : Yr(H), et = new rt(
            V,
            z + "leave",
            A,
            l,
            q
          ), et.target = At, et.relatedTarget = U, V = null, Bi(q) === D && (rt = new rt(
            N,
            z + "enter",
            H,
            l,
            q
          ), rt.target = U, rt.relatedTarget = At, V = rt), At = V, rt = A && H ? W(
            A,
            H,
            oE
          ) : null, A !== null && v1(
            j,
            et,
            A,
            rt,
            !1
          ), H !== null && At !== null && v1(
            j,
            At,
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
              var jt = h2;
            }
          else
            H = A.nodeName, !H || H.toLowerCase() !== "input" || A.type !== "checkbox" && A.type !== "radio" ? D && Eo(D.elementType) && (it = Nm) : it = m2;
          if (it && (it = it(t, D))) {
            Am(
              j,
              it,
              l,
              q
            );
            break t;
          }
          jt && jt(t, A, D);
        }
        switch (jt = D ? Yr(D) : window, t) {
          case "focusin":
            (Cm(jt) || jt.contentEditable === "true") && (Uu = jt, Ho = D, kr = null);
            break;
          case "focusout":
            kr = Ho = Uu = null;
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
        pt && (Tm && l.locale !== "ko" && (Ru || pt !== "onCompositionStart" ? pt === "onCompositionEnd" && Ru && (st = vm()) : (Ka = q, Mo = "value" in Ka ? Ka.value : Ka.textContent, Ru = !0)), jt = vs(D, pt), 0 < jt.length && (pt = new bm(
          pt,
          t,
          null,
          l,
          q
        ), j.push({ event: pt, listeners: jt }), st ? pt.data = st : (st = xm(l), st !== null && (pt.data = st)))), (st = r2 ? c2(t, l) : f2(t, l)) && (pt = vs(D, "onBeforeInput"), 0 < pt.length && (jt = new bm(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          q
        ), j.push({
          event: jt,
          listeners: pt
        }), jt.data = st)), rE(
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
  function pc(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function vs(t, e) {
    for (var l = e + "Capture", n = []; t !== null; ) {
      var u = t, f = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || f === null || (u = Br(t, l), u != null && n.unshift(
        pc(t, u, f)
      ), u = Br(t, e), u != null && n.push(
        pc(t, u, f)
      )), t.tag === 3) return n;
      t = t.return;
    }
    return [];
  }
  function oE(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function v1(t, e, l, n, u) {
    for (var f = e._reactName, m = []; l !== null && l !== n; ) {
      var p = l, O = p.alternate, D = p.stateNode;
      if (p = p.tag, O !== null && O === n) break;
      p !== 5 && p !== 26 && p !== 27 || D === null || (O = D, u ? (D = Br(l, f), D != null && m.unshift(
        pc(l, D, O)
      )) : u || (D = Br(l, f), D != null && m.push(
        pc(l, D, O)
      ))), l = l.return;
    }
    m.length !== 0 && t.push({ event: e, listeners: m });
  }
  var hE = /\r\n?/g, dE = /\u0000|\uFFFD/g;
  function y1(t) {
    return (typeof t == "string" ? t : "" + t).replace(hE, `
`).replace(dE, "");
  }
  function E1(t, e) {
    return e = y1(e), y1(t) === e;
  }
  function le(t, e, l, n, u, f) {
    switch (l) {
      case "children":
        if (typeof n == "string")
          e === "body" || e === "textarea" && n === "" || Au(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          e !== "body" && Au(t, "" + n);
        else return;
        break;
      case "className":
        of(t, "class", n);
        break;
      case "tabIndex":
        of(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        of(t, l, n);
        break;
      case "style":
        gm(t, n, f);
        return;
      case "data":
        if (e !== "object") {
          of(t, "data", n);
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
        n = hf(n), t.setAttribute(l, n);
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
          typeof f == "function" && (l === "formAction" ? (e !== "input" && le(t, e, "name", u.name, u, null), le(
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
        n = hf(n), t.setAttribute(l, n);
        break;
      case "onClick":
        n != null && (t.onclick = ea);
        return;
      case "onScroll":
        n != null && Gt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && Gt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(i(61));
          if (l = n.__html, l != null) {
            if (u.children != null) throw Error(i(60));
            f?.__html !== l && (t.innerHTML = l);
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
        l = hf(n), t.setAttributeNS(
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
        Gt("beforetoggle", t), Gt("toggle", t), sf(t, "popover", n);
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
        sf(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Ry.get(l) || l, sf(t, l, n);
        else return;
    }
    kt = !0;
  }
  function vd(t, e, l, n, u, f) {
    switch (l) {
      case "style":
        gm(t, n, f);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(i(61));
          if (l = n.__html, l != null) {
            if (u.children != null) throw Error(i(60));
            f?.__html !== l && (t.innerHTML = l);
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
        n != null && Gt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && Gt("scrollend", t);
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
            if (l[0] === "o" && l[1] === "n" && (u = l.endsWith("Capture"), f = l.slice(2, u ? l.length - 7 : void 0), e = t[Xe] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(f, e, u), typeof n == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(f, n, u);
              break t;
            }
            kt = !0, l in t ? t[l] = n : n === !0 ? t.setAttribute(l, "") : sf(t, l, n);
          }
        return;
    }
    kt = !0;
  }
  function dl(t, e, l) {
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
        Gt("error", t), Gt("load", t);
        var n = !1, u = !1, f;
        for (f in l)
          if (l.hasOwnProperty(f)) {
            var m = l[f];
            if (m != null)
              switch (f) {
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
                  le(t, e, f, m, l, null);
              }
          }
        u && le(t, e, "srcSet", l.srcSet, l, null), n && le(t, e, "src", l.src, l, null);
        return;
      case "input":
        Gt("invalid", t);
        var p = f = m = u = null, O = null, D = null;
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
                  f = q;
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
          f,
          p,
          O,
          D,
          m,
          u,
          !1
        );
        return;
      case "select":
        Gt("invalid", t), n = m = f = null;
        for (u in l)
          if (l.hasOwnProperty(u) && (p = l[u], p != null))
            switch (u) {
              case "value":
                f = p;
                break;
              case "defaultValue":
                m = p;
                break;
              case "multiple":
                n = p;
              default:
                le(t, e, u, p, l, null);
            }
        e = f, l = m, t.multiple = !!n, e != null ? Cu(t, !!n, e, !1) : l != null && Cu(t, !!n, l, !0);
        return;
      case "textarea":
        Gt("invalid", t), f = u = n = null;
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
                f = p;
                break;
              case "dangerouslySetInnerHTML":
                if (p != null) throw Error(i(91));
                break;
              default:
                le(t, e, m, p, l, null);
            }
        dm(t, n, u, f);
        return;
      case "option":
        for (O in l)
          l.hasOwnProperty(O) && (n = l[O], n != null) && (O === "selected" ? t.selected = n && typeof n != "function" && typeof n != "symbol" : le(t, e, O, n, l, null));
        return;
      case "dialog":
        Gt("beforetoggle", t), Gt("toggle", t), Gt("cancel", t), Gt("close", t);
        break;
      case "iframe":
      case "object":
        Gt("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < _c.length; n++)
          Gt(_c[n], t);
        break;
      case "image":
        Gt("error", t), Gt("load", t);
        break;
      case "details":
        Gt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Gt("error", t), Gt("load", t);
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
        if (Eo(e)) {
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
  var mE = {};
  function gE(t, e, l, n) {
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
        var u = null, f = null, m = null, p = null, O = null, D = null, q = null;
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
                H !== j && (kt = !0), f = H;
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
          f,
          u
        );
        return;
      case "select":
        H = m = p = A = null;
        for (f in l)
          if (O = l[f], l.hasOwnProperty(f) && O != null)
            switch (f) {
              case "value":
                break;
              case "multiple":
                H = O;
              default:
                n.hasOwnProperty(f) || le(
                  t,
                  e,
                  f,
                  null,
                  n,
                  O
                );
            }
        for (u in n)
          if (f = n[u], O = l[u], n.hasOwnProperty(u) && (f != null || O != null))
            switch (u) {
              case "value":
                f !== O && (kt = !0), A = f;
                break;
              case "defaultValue":
                f !== O && (kt = !0), p = f;
                break;
              case "multiple":
                f !== O && (kt = !0), m = f;
              default:
                f !== O && le(
                  t,
                  e,
                  u,
                  f,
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
          if (u = n[m], f = l[m], n.hasOwnProperty(m) && (u != null || f != null))
            switch (m) {
              case "value":
                u !== f && (kt = !0), A = u;
                break;
              case "defaultValue":
                u !== f && (kt = !0), H = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(i(91));
                break;
              default:
                u !== f && le(t, e, m, u, n, f);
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
        if (Eo(e)) {
          for (var At in l)
            A = l[At], l.hasOwnProperty(At) && A !== void 0 && !n.hasOwnProperty(At) && vd(
              t,
              e,
              At,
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
  function b1(t) {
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
  function _E() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
        var u = l[n], f = u.transferSize, m = u.initiatorType, p = u.duration;
        if (f && p && b1(m)) {
          for (m = 0, p = u.responseEnd, n += 1; n < l.length; n++) {
            var O = l[n], D = O.startTime;
            if (D > p) break;
            var q = O.transferSize, j = O.initiatorType;
            q && b1(j) && (O = O.responseEnd, m += q * (O < p ? 1 : (p - D) / (O - D)));
          }
          if (--n, e += 8 * (f + m) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var yd = null, Ed = null;
  function vc(t) {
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
    return l = vc(
      l
    ).createElement(t), l[Le] = n, l[Xe] = e, dl(l, t, e), tl(l), l;
  }
  function bd(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Sd = null;
  function pE() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Sd ? !1 : (Sd = t, !0) : (Sd = null, !1);
  }
  var Td = typeof setTimeout == "function" ? setTimeout : void 0, vE = typeof clearTimeout == "function" ? clearTimeout : void 0, M1 = typeof Promise == "function" ? Promise : void 0, z1 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Td, yE = typeof queueMicrotask == "function" ? queueMicrotask : typeof M1 < "u" ? function(t) {
    return M1.resolve(null).then(t).catch(EE);
  } : Td;
  function EE(t) {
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
          for (var f = l.firstChild; f; ) {
            var m = f.nextSibling, p = f.nodeName;
            f[qr] || p === "SCRIPT" || p === "STYLE" || p === "LINK" && f.rel.toLowerCase() === "stylesheet" || l.removeChild(f), f = m;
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
          var f = e[u];
          0 < f.width && 0 < f.height && n++;
        }
      n === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function N1(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function bE(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Od(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return bE(e, l, t);
  }
  function SE(t) {
    return t.documentElement.clientHeight;
  }
  function TE(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function OE(t, e, l, n, u, f, m, p, O) {
    var D = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var q = D.startViewTransition({
        update: function() {
          var A = D.defaultView, H = A.navigation && A.navigation.transition, et = D.fonts.status;
          n();
          var rt = [];
          if (et === "loaded" && (SE(D), D.fonts.status === "loading" && rt.push(D.fonts.ready)), et = rt.length, t !== null)
            for (var At = t.suspenseyImages, N = 0, z = 0; z < At.length; z++) {
              var U = At[z];
              if (!U.complete) {
                var V = U.getBoundingClientRect();
                if (0 < V.bottom && 0 < V.right && V.top < A.innerHeight && V.left < A.innerWidth) {
                  if (N += W1(U), N > bs) {
                    rt.length = et;
                    break;
                  }
                  U = new Promise(
                    TE.bind(U)
                  ), rt.push(U);
                }
              }
            }
          if (0 < rt.length)
            return A = Promise.race([
              Promise.all(rt),
              new Promise(function(it) {
                return setTimeout(it, 500);
              })
            ]).then(u, u), (H ? Promise.allSettled([H.finished, A]) : A).then(f, f);
          if (u(), H)
            return H.finished.then(
              f,
              f
            );
          f();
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
            var et = A[H], rt = et.effect, At = rt.pseudoElement;
            if (At != null && At.startsWith("::view-transition")) {
              j.push(et), et = rt.getKeyframes();
              for (var N = At = void 0, z = !0, U = 0; U < et.length; U++) {
                var V = et[U], it = V.width;
                if (At === void 0) At = it;
                else if (At !== it) {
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
              z && At !== void 0 && N !== void 0 && (rt.setKeyframes(et), z = getComputedStyle(
                rt.target,
                rt.pseudoElement
              ), z.width !== At || z.height !== N) && (z = et[0], z.width = At, z.height = N, z = et[et.length - 1], z.width = At, z.height = N, rt.setKeyframes(et));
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
    return e = typeof e == "number" ? { duration: e } : w({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, iu.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), n = [], u = 0; u < l.length; u++) {
      var f = l[u].effect;
      f !== null && f.target === t && f.pseudoElement === e && n.push(l[u]);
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
      var f = this._eventListeners;
      if (U1(f, t, e, l) === -1) {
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
        ), n.addEventListener("abort", u, { once: !0 }), u = n.removeEventListener.bind(n, "abort", u)), n = ur(l), f.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: p,
          cleanup: u
        }), v(
          this._fragmentFiber.child,
          !1,
          ME,
          t,
          p,
          n
        );
      }
      this._eventListeners = f;
    }
  };
  function ME(t, e, l, n) {
    return R(t).addEventListener(
      e,
      l,
      n
    ), !1;
  }
  _n.prototype.removeEventListener = function(t, e, l) {
    var n = this._eventListeners;
    if (n !== null && (e = U1(
      n,
      t,
      e,
      l
    ), e !== -1)) {
      var u = n[e];
      l = u.attachedListener;
      var f = u.cleanup;
      u = ur(u.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        zE,
        t,
        l,
        u
      ), n.splice(e, 1), f !== null && f();
    }
  };
  function zE(t, e, l, n) {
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
  function U1(t, e, l, n) {
    if (t.length === 0) return -1;
    n = R1(n);
    for (var u = 0; u < t.length; u++) {
      var f = t[u];
      if (f.type === e && f.listener === l && R1(f.optionsOrUseCapture) === n)
        return u;
    }
    return -1;
  }
  _n.prototype.dispatchEvent = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = R(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var n = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var u = 0; u < l.length; u++) {
          var f = l[u];
          n.addEventListener(
            f.type,
            f.attachedListener,
            ur(f.optionsOrUseCapture)
          );
        }
      if (e.appendChild(n), t = n.dispatchEvent(t), l)
        for (u = 0; u < l.length; u++)
          f = l[u], n.removeEventListener(
            f.type,
            f.attachedListener,
            ur(f.optionsOrUseCapture)
          );
      return e.removeChild(n), t;
    }
    return e.dispatchEvent(t);
  }, _n.prototype.focus = function(t) {
    v(
      this._fragmentFiber.child,
      !0,
      w1,
      t,
      void 0,
      void 0
    );
  };
  function w1(t, e) {
    return t.tag === 6 ? !1 : (t = R(t), BE(t, e));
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
    for (var l = e.length - 1; 0 <= l && !w1(e[l], t); l--) ;
  };
  function Md(t, e) {
    return e.push(t), !1;
  }
  _n.prototype.blur = function() {
    var t = b(
      this._fragmentFiber
    );
    t !== null && (t = R(t), t = vc(t).activeElement, t !== null && v(
      this._fragmentFiber.child,
      !1,
      xE,
      t,
      void 0,
      void 0
    ));
  };
  function xE(t, e) {
    return t.tag === 6 ? !1 : (t = R(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  _n.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), v(
      this._fragmentFiber.child,
      !1,
      CE,
      t,
      void 0,
      void 0
    );
  };
  function CE(t, e) {
    return t.tag === 6 || (t = R(t), e.observe(t)), !1;
  }
  _n.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), v(
        this._fragmentFiber.child,
        !1,
        AE,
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
  function AE(t, e) {
    return t.tag === 6 || (t = R(t), e.unobserve(t)), !1;
  }
  var Jn = [], zd = !1;
  function NE(t, e, l) {
    Jn.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), zd || (zd = !0, LE(function() {
      zd = !1;
      var n = Jn;
      Jn = [];
      for (var u = 0; u < n.length; u++) {
        var f = n[u];
        f.observer.unobserve(f.instance);
      }
    }));
  }
  _n.prototype.getClientRects = function() {
    var t = [];
    return v(
      this._fragmentFiber.child,
      !1,
      DE,
      t,
      void 0,
      void 0
    ), t;
  };
  function DE(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = R(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  _n.prototype.getRootNode = function(t) {
    var e = b(
      this._fragmentFiber
    );
    return e === null ? this : R(e).getRootNode(t);
  }, _n.prototype.compareDocumentPosition = function(t) {
    var e = b(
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
    var f = S(this._fragmentFiber) ? e.parentElement : n;
    if (f == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    n = f.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, f = f.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var m = e.compareDocumentPosition(t), p = u.compareDocumentPosition(t), O = m & Node.DOCUMENT_POSITION_CONTAINED_BY || p & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return p = n && f && m & Node.DOCUMENT_POSITION_FOLLOWING && p & Node.DOCUMENT_POSITION_PRECEDING, e = n && e === t || f && u === t || O || p ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && e === t || !f && u === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : m, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || RE(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function RE(t, e, l, n, u) {
    var f = Bi(u);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!f)
        t: {
          for (; f !== null; ) {
            if (f.tag === 7 && (f === e || f.alternate === e)) {
              l = !0;
              break t;
            }
            f = f.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (f === null)
        return f = u.ownerDocument, u === f || u === f.documentElement || u === f.body;
      t: {
        for (f = e, e = b(e); f !== null; ) {
          if (!(f.tag !== 5 && f.tag !== 3 && f.tag !== 27 || f !== e && f.alternate !== e)) {
            f = !0;
            break t;
          }
          f = f.return;
        }
        f = !1;
      }
      return f;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!f) && !(e = f === l) && (e = W(
      l,
      f,
      G
    ), e === null ? e = !1 : (v(
      e,
      !0,
      Z,
      f,
      l
    ), f = X, X = null, e = f !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!f) && !(e = f === n) && (e = W(
      n,
      f,
      G
    ), e === null ? e = !1 : (v(
      e,
      !0,
      B,
      f,
      n
    ), f = X, L = X = null, e = f !== null)), e) : !1;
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
      if (n = l ? n[1] || n[0] || b(this._fragmentFiber) : n[0] || n[1], n === null) return;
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
  function UE(t, e) {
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
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(f) {
      for (var m = 0, p = 0; p < Jn.length; p++) {
        var O = Jn[p];
        (O.fragmentInstance !== e || O.observer !== f || O.instance !== t) && (Jn[m++] = O);
      }
      Jn.length = m, f.observe(t);
    }), q1(t, e));
  }
  function wE(t, e) {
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
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(f) {
      typeof f.rootMargin == "string" ? NE(
        e,
        f,
        t
      ) : f.unobserve(t);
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
          xd(l), ff(l);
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
  function HE(t, e, l, n) {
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
              if (f = t.getAttribute("rel"), f === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (f !== u.rel || t.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || t.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (f = t.getAttribute("src"), (f !== (u.src == null ? null : u.src) || t.getAttribute("type") !== (u.type == null ? null : u.type) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && f && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var f = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && t.getAttribute("name") === f)
          return t;
      } else return t;
      if (t = wn(t.nextSibling), t === null) break;
    }
    return null;
  }
  function qE(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = wn(t.nextSibling), t === null)) return null;
    return t;
  }
  function B1(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = wn(t.nextSibling), t === null)) return null;
    return t;
  }
  function Cd(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Ad(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function YE(t, e) {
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
  function wn(t) {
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
            return wn(t.nextSibling);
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
  function BE(t, e) {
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
  function LE(t) {
    z1(function() {
      z1(function(e) {
        return t(e);
      });
    });
  }
  function G1(t, e, l) {
    switch (e = vc(l), t) {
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
      l.hasOwnProperty(n) && u != null && le(t, e, n, null, mE, u);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === ea && (t.onclick = null), ff(t);
  }
  function Dd(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    ff(t);
  }
  var Hn = /* @__PURE__ */ new Map(), j1 = /* @__PURE__ */ new Set();
  function yc(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ya = ft.d;
  ft.d = {
    f: XE,
    r: GE,
    D: VE,
    C: jE,
    L: ZE,
    m: QE,
    X: KE,
    S: kE,
    M: JE
  };
  function XE() {
    var t = Ya.f(), e = hs();
    return t || e;
  }
  function GE(t) {
    var e = Mu(t);
    e !== null && e.tag === 5 && e.type === "form" ? Qg(e) : Ya.r(t);
  }
  var rr = typeof document > "u" ? null : document;
  function Z1(t, e, l) {
    var n = rr;
    if (n && typeof e == "string" && e) {
      var u = xn(e);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof l == "string" && (u += '[crossorigin="' + l + '"]'), j1.has(u) || (j1.add(u), t = { rel: t, crossOrigin: l, href: e }, n.querySelector(u) === null && (e = n.createElement("link"), dl(e, "link", t), tl(e), n.head.appendChild(e)));
    }
  }
  function VE(t) {
    Ya.D(t), Z1("dns-prefetch", t, null);
  }
  function jE(t, e) {
    Ya.C(t, e), Z1("preconnect", t, e);
  }
  function ZE(t, e, l) {
    Ya.L(t, e, l);
    var n = rr;
    if (n && t && e) {
      var u = 'link[rel="preload"][as="' + xn(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (u += '[imagesrcset="' + xn(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (u += '[imagesizes="' + xn(
        l.imageSizes
      ) + '"]')) : u += '[href="' + xn(t) + '"]';
      var f = u;
      switch (e) {
        case "style":
          f = cr(t);
          break;
        case "script":
          f = fr(t);
      }
      if (!(Hn.has(f) || (t = w(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Hn.set(f, t), n.querySelector(u) !== null || e === "style" && n.querySelector(Ec(f)) || e === "script" && n.querySelector(bc(f))))) {
        var m = n.createElement("link");
        dl(m, "link", t), e === "style" && (m[cf] = !0, m.onload = m.onerror = function() {
          nm(m);
        }), tl(m), n.head.appendChild(m);
      }
    }
  }
  function QE(t, e) {
    Ya.m(t, e);
    var l = rr;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script", u = 'link[rel="modulepreload"][as="' + xn(n) + '"][href="' + xn(t) + '"]', f = u;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          f = fr(t);
      }
      if (!Hn.has(f) && (t = w({ rel: "modulepreload", href: t }, e), Hn.set(f, t), l.querySelector(u) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(bc(f)))
              return;
        }
        n = l.createElement("link"), dl(n, "link", t), tl(n), l.head.appendChild(n);
      }
    }
  }
  function kE(t, e, l) {
    Ya.S(t, e, l);
    var n = rr;
    if (n && t) {
      var u = zu(n).hoistableStyles, f = cr(t);
      e = e || "default";
      var m = u.get(f);
      if (!m) {
        var p = { loading: 0, preload: null };
        if (m = n.querySelector(
          Ec(f)
        ))
          p.loading = 5;
        else {
          t = w(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Hn.get(f)) && Rd(t, l);
          var O = m = n.createElement("link");
          tl(O), dl(O, "link", t), O._p = new Promise(function(D, q) {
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
        }, u.set(f, m);
      }
    }
  }
  function KE(t, e) {
    Ya.X(t, e);
    var l = rr;
    if (l && t) {
      var n = zu(l).hoistableScripts, u = fr(t), f = n.get(u);
      f || (f = l.querySelector(bc(u)), f || (t = w({ src: t, async: !0 }, e), (e = Hn.get(u)) && Ud(t, e), f = l.createElement("script"), tl(f), dl(f, "link", t), l.head.appendChild(f)), f = {
        type: "script",
        instance: f,
        count: 1,
        state: null
      }, n.set(u, f));
    }
  }
  function JE(t, e) {
    Ya.M(t, e);
    var l = rr;
    if (l && t) {
      var n = zu(l).hoistableScripts, u = fr(t), f = n.get(u);
      f || (f = l.querySelector(bc(u)), f || (t = w({ src: t, async: !0, type: "module" }, e), (e = Hn.get(u)) && Ud(t, e), f = l.createElement("script"), tl(f), dl(f, "link", t), l.head.appendChild(f)), f = {
        type: "script",
        instance: f,
        count: 1,
        state: null
      }, n.set(u, f));
    }
  }
  function Q1(t, e, l, n) {
    var u = (u = Kt.current) ? yc(u) : null;
    if (!u) throw Error(i(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = cr(l.href), e = zu(
          u
        ).hoistableStyles, n = e.get(l), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = cr(l.href);
          var f = zu(
            u
          ).hoistableStyles, m = f.get(t);
          if (m || (u = u.ownerDocument || u, m = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, f.set(t, m), (f = u.querySelector(
            Ec(t)
          )) ? f._p || (m.instance = f, m.state.loading = 5) : (f = Hn.get(t), f || (f = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Hn.set(t, f)), FE(
            u,
            t,
            f,
            m.state
          ))), e && n === null)
            throw Error(i(528, ""));
          return m;
        }
        if (e && n !== null)
          throw Error(i(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = fr(l), e = zu(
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
  function cr(t) {
    return 'href="' + xn(t) + '"';
  }
  function Ec(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function k1(t) {
    return w({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function FE(t, e, l, n) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[cf] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[cf] = !0, e.onload = e.onerror = nm.bind(null, e), dl(e, "link", l), tl(e), t.head.appendChild(e);
    n.preload = e, e.addEventListener("load", function() {
      return n.loading |= 1;
    }), e.addEventListener("error", function() {
      return n.loading |= 2;
    });
  }
  function fr(t) {
    return '[src="' + xn(t) + '"]';
  }
  function bc(t) {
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
            return e.instance = n, tl(n), n;
          var u = w({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return n = (t.ownerDocument || t).createElement(
            "style"
          ), tl(n), dl(n, "style", u), ys(n, l.precedence, t), e.instance = n;
        case "stylesheet":
          u = cr(l.href);
          var f = t.querySelector(
            Ec(u)
          );
          if (f)
            return e.state.loading |= 4, e.instance = f, tl(f), f;
          n = k1(l), (u = Hn.get(u)) && Rd(n, u), f = (t.ownerDocument || t).createElement("link"), tl(f);
          var m = f;
          return m._p = new Promise(function(p, O) {
            m.onload = p, m.onerror = O;
          }), dl(f, "link", n), e.state.loading |= 4, ys(f, l.precedence, t), e.instance = f;
        case "script":
          return f = fr(l.src), (u = t.querySelector(
            bc(f)
          )) ? (e.instance = u, tl(u), u) : (n = l, (u = Hn.get(f)) && (n = w({}, l), Ud(n, u)), t = t.ownerDocument || t, u = t.createElement("script"), tl(u), dl(u, "link", n), t.head.appendChild(u), e.instance = u);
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
    ), u = n.length ? n[n.length - 1] : null, f = u, m = 0; m < n.length; m++) {
      var p = n[m];
      if (p.dataset.precedence === e) f = p;
      else if (f !== u) break;
    }
    f ? f.parentNode.insertBefore(t, f.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function Rd(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Ud(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Es = null;
  function J1(t, e, l) {
    if (Es === null) {
      var n = /* @__PURE__ */ new Map(), u = Es = /* @__PURE__ */ new Map();
      u.set(l, n);
    } else
      u = Es, n = u.get(l), n || (n = /* @__PURE__ */ new Map(), u.set(l, n));
    if (n.has(t)) return n;
    for (n.set(t, null), l = l.getElementsByTagName(t), u = 0; u < l.length; u++) {
      var f = l[u];
      if (!(f[qr] || f[Le] || t === "link" && f.getAttribute("rel") === "stylesheet") && f.namespaceURI !== "http://www.w3.org/2000/svg") {
        var m = f.getAttribute(e) || "";
        m = t + m;
        var p = n.get(m);
        p ? p.push(f) : n.set(m, [f]);
      }
    }
    return n;
  }
  function wd(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function $E(t, e, l) {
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
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += W1(e), t.suspenseyImages.push(e)), t = IE.bind(t), e.decode().then(t, t));
  }
  function WE(t, e, l, n) {
    if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var u = cr(n.href), f = e.querySelector(
          Ec(u)
        );
        if (f) {
          e = f._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Sc.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = f, tl(f);
          return;
        }
        f = e.ownerDocument || e, n = k1(n), (u = Hn.get(u)) && Rd(n, u), f = f.createElement("link"), tl(f);
        var m = f;
        m._p = new Promise(function(p, O) {
          m.onload = p, m.onerror = O;
        }), dl(f, "link", n), l.instance = f;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = Sc.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var bs = 0;
  function PE(t, e) {
    return t.stylesheets && t.count === 0 && Ts(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var n = setTimeout(function() {
        if (t.stylesheets && Ts(t, t.stylesheets), t.unsuspend) {
          var f = t.unsuspend;
          t.unsuspend = null, f();
        }
      }, 6e4 + e);
      0 < t.imgBytes && bs === 0 && (bs = 62500 * _E());
      var u = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Ts(t, t.stylesheets), t.unsuspend)) {
            var f = t.unsuspend;
            t.unsuspend = null, f();
          }
        },
        (t.imgBytes > bs ? 50 : 800) + e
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
  function Sc() {
    this.count--, I1(this);
  }
  function IE() {
    this.imgCount--, I1(this);
  }
  var Ss = null;
  function Ts(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Ss = /* @__PURE__ */ new Map(), e.forEach(tb, t), Ss = null, Sc.call(t));
  }
  function tb(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Ss.get(t);
      if (l) var n = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Ss.set(t, l);
        for (var u = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), f = 0; f < u.length; f++) {
          var m = u[f];
          (m.nodeName === "LINK" || m.getAttribute("media") !== "not all") && (l.set(m.dataset.precedence, m), n = m);
        }
        n && l.set(null, n);
      }
      u = e.instance, m = u.getAttribute("data-precedence"), f = l.get(m) || n, f === n && l.set(null, u), l.set(m, u), this.count++, n = Sc.bind(this), u.addEventListener("load", n), u.addEventListener("error", n), f ? f.parentNode.insertBefore(u, f.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), e.state.loading |= 4;
    }
  }
  var sr = {
    $$typeof: mt,
    Provider: null,
    Consumer: null,
    _currentValue: xt,
    _currentValue2: xt,
    _threadCount: 0
  };
  function eb(t, e, l, n, u, f, m, p, O) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = rl(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = rl(0), this.hiddenUpdates = rl(null), this.identifierPrefix = n, this.onUncaughtError = u, this.onCaughtError = f, this.onRecoverableError = m, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = O, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function tp(t, e, l, n, u, f, m, p, O, D, q, j) {
    return t = new eb(
      t,
      e,
      l,
      m,
      O,
      D,
      q,
      j,
      p
    ), e = 1, f === !0 && (e |= 24), f = Gl(3, null, null, e), t.current = f, f.stateNode = t, e = Fo(), e.refCount++, t.pooledCache = e, e.refCount++, f.memoizedState = {
      element: n,
      isDehydrated: l,
      cache: e
    }, Io(f), t;
  }
  function ep(t) {
    return t ? (t = qu, t) : qu;
  }
  function lp(t, e, l, n, u, f) {
    u = ep(u), n.context === null ? n.context = u : n.pendingContext = u, n = ei(e), n.payload = { element: l }, f = f === void 0 ? null : f, f !== null && (n.callback = f), l = li(t, n, e), l !== null && (Ql(l, t, e), Ir(l, t, e));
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
  function lb(t, e, l, n) {
    var u = nt.T;
    nt.T = null;
    var f = ft.p;
    try {
      ft.p = 2, qd(t, e, l, n);
    } finally {
      ft.p = f, nt.T = u;
    }
  }
  function nb(t, e, l, n) {
    var u = nt.T;
    nt.T = null;
    var f = ft.p;
    try {
      ft.p = 8, qd(t, e, l, n);
    } finally {
      ft.p = f, nt.T = u;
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
      else if (ib(
        u,
        t,
        e,
        l,
        n
      ))
        n.stopPropagation();
      else if (rp(t, n), e & 4 && -1 < ab.indexOf(t)) {
        for (; u !== null; ) {
          var f = Mu(u);
          if (f !== null)
            switch (f.tag) {
              case 3:
                if (f = f.stateNode, f.current.memoizedState.isDehydrated) {
                  var m = pe(f.pendingLanes);
                  if (m !== 0) {
                    var p = f;
                    for (p.pendingLanes |= 2, p.entangledLanes |= 2; m; ) {
                      var O = 1 << 31 - P(m);
                      p.entanglements[1] |= O, m &= ~O;
                    }
                    oa(f), (Jt & 6) === 0 && (fs = gt() + 500, gc(0));
                  }
                }
                break;
              case 31:
              case 13:
                p = Vi(f, 2), p !== null && Ql(p, f, 2), hs(), Hd(f, 2);
            }
          if (f = Yd(n), f === null && pd(
            t,
            e,
            n,
            Os,
            l
          ), f === u) break;
          u = f;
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
        switch (ba()) {
          case Ll:
            return 2;
          case Xl:
            return 8;
          case pl:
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
  var Ld = !1, mi = null, gi = null, _i = null, Tc = /* @__PURE__ */ new Map(), Oc = /* @__PURE__ */ new Map(), pi = [], ab = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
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
        Tc.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Oc.delete(e.pointerId);
    }
  }
  function Mc(t, e, l, n, u, f) {
    return t === null || t.nativeEvent !== f ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: n,
      nativeEvent: f,
      targetContainers: [u]
    }, e !== null && (e = Mu(e), e !== null && ap(e)), t) : (t.eventSystemFlags |= n, e = t.targetContainers, u !== null && e.indexOf(u) === -1 && e.push(u), t);
  }
  function ib(t, e, l, n, u) {
    switch (e) {
      case "focusin":
        return mi = Mc(
          mi,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "dragenter":
        return gi = Mc(
          gi,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "mouseover":
        return _i = Mc(
          _i,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "pointerover":
        var f = u.pointerId;
        return Tc.set(
          f,
          Mc(
            Tc.get(f) || null,
            t,
            e,
            l,
            n,
            u
          )
        ), !0;
      case "gotpointercapture":
        return f = u.pointerId, Oc.set(
          f,
          Mc(
            Oc.get(f) || null,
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
  function cp(t) {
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
        bo = n, l.target.dispatchEvent(n), bo = null;
      } else
        return e = Mu(l), e !== null && ap(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function fp(t, e, l) {
    Ms(t) && l.delete(e);
  }
  function ub() {
    Ld = !1, mi !== null && Ms(mi) && (mi = null), gi !== null && Ms(gi) && (gi = null), _i !== null && Ms(_i) && (_i = null), Tc.forEach(fp), Oc.forEach(fp);
  }
  function zs(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Ld || (Ld = !0, h.unstable_scheduleCallback(
      h.unstable_NormalPriority,
      ub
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
          var f = Mu(l);
          f !== null && (t.splice(e, 3), e -= 3, Eh(
            f,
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
    mi !== null && zs(mi, t), gi !== null && zs(gi, t), _i !== null && zs(_i, t), Tc.forEach(e), Oc.forEach(e);
    for (var l = 0; l < pi.length; l++) {
      var n = pi[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < pi.length && (l = pi[0], l.blockedOn === null); )
      cp(l), l.blockedOn === null && pi.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var u = l[n], f = l[n + 1], m = u[Xe] || null;
        if (typeof f == "function")
          m || sp(l);
        else if (m) {
          var p = null;
          if (f && f.hasAttribute("formAction")) {
            if (u = f, m = f[Xe] || null)
              p = m.formAction;
            else if (Bd(u) !== null) continue;
          } else p = m.action;
          typeof p == "function" ? l[n + 1] = p : (l.splice(n, 3), n -= 3), sp(l);
        }
      }
  }
  function op() {
    function t(f) {
      f.canIntercept && f.info === "react-transition" && f.intercept({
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
        var f = navigation.currentEntry;
        f && f.url != null && navigation.navigate(f.url, {
          state: f.getState(),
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
      lp(t.current, 2, null, t, null, null), hs(), e[cl] = null;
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
      pi.splice(l, 0, t), l === 0 && cp(t);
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
  ft.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(i(188)) : (t = Object.keys(t).join(","), Error(i(268, t)));
    return t = y(e), t = t !== null ? _(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var rb = {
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
        Et = As.inject(
          rb
        ), ct = As;
      } catch {
      }
  }
  return zc.createRoot = function(t, e) {
    if (!c(t)) throw Error(i(299));
    var l = !1, n = "", u = e_, f = l_, m = n_;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (u = e.onUncaughtError), e.onCaughtError !== void 0 && (f = e.onCaughtError), e.onRecoverableError !== void 0 && (m = e.onRecoverableError)), e = tp(
      t,
      1,
      !1,
      null,
      null,
      l,
      n,
      null,
      u,
      f,
      m,
      op
    ), t[cl] = e.current, _d(t), new Xd(e);
  }, zc.hydrateRoot = function(t, e, l) {
    if (!c(t)) throw Error(i(299));
    var n = !1, u = "", f = e_, m = l_, p = n_, O = null;
    return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (u = l.identifierPrefix), l.onUncaughtError !== void 0 && (f = l.onUncaughtError), l.onCaughtError !== void 0 && (m = l.onCaughtError), l.onRecoverableError !== void 0 && (p = l.onRecoverableError), l.formState !== void 0 && (O = l.formState)), e = tp(
      t,
      1,
      !0,
      e,
      l ?? null,
      n,
      u,
      O,
      f,
      m,
      p,
      op
    ), e.context = ep(null), l = e.current, n = gn(), n = Qa(n), u = ei(n), u.callback = null, li(l, u, n), l = n, e.current.lanes = l, vl(e, l), oa(e), t[cl] = e.current, _d(t), new Cs(e);
  }, zc.version = "19.3.1", zc;
}
var Ep;
function _b() {
  if (Ep) return Vd.exports;
  Ep = 1;
  function h() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h);
      } catch (a) {
        console.error(a);
      }
  }
  return h(), Vd.exports = gb(), Vd.exports;
}
var pb = _b();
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
  class c extends Error {
  }
  function s(_) {
    if (!Array.isArray(_?.items)) return;
    const v = new Map(_.items.map((b) => [String(b.id), b]));
    if (document.querySelectorAll("[data-cart-item]").forEach((b) => {
      const S = v.get(b.dataset.cartItem);
      if (!S) {
        b.remove();
        return;
      }
      b.querySelector("[data-cart-item-quantity]").textContent = a.format(S.quantity), b.querySelector("[data-cart-unit-price]").textContent = r.format(Number(S.price)), b.querySelector("[data-cart-line-total]").textContent = r.format(Number(S.total));
      const x = b.getAttribute("aria-busy") === "true";
      b.querySelector('[data-cart-action="increase"] button').disabled = x || !S.available || S.quantity >= S.limit, b.querySelector('[data-cart-action="decrease"] button').disabled = x || S.quantity <= 1, b.querySelector('[data-cart-action="remove"] button').disabled = x;
    }), !_.items.length) {
      const b = document.querySelector("[data-cart-content]"), S = document.getElementById("cart-empty-template");
      if (b && S && !b.querySelector(".cart-empty")) {
        b.replaceChildren(S.content.cloneNode(!0));
        const x = b.querySelector("h2");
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
    const b = new URL(v.action, document.baseURI);
    if (b.origin !== window.location.origin) return;
    const S = /\/cart\/(add|increase|decrease|remove)\/[^/]+\/$/.exec(b.pathname);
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
        if (B.status === 403) throw new c(i.session);
        if (!(B.headers.get("Content-Type") || "").includes("application/json")) throw new c(i.failed);
        const G = await B.json();
        if (Z = G.cart, o(G.cart), !B.ok || !G.ok) throw new c(G.message || i.failed);
        document.dispatchEvent(new CustomEvent("site:notify", { detail: { level: "success", message: G.message, ...x === "add" ? {} : { title: i.updated } } }));
      } catch (B) {
        document.dispatchEvent(new CustomEvent("site:notify", { detail: { level: "error", message: B instanceof c ? B.message : i.failed } }));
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
const Mt = JSON.parse(document.getElementById("landing-data").textContent), Kl = Mt.language === "fa" ? "fa" : "en", St = {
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
Kl === "en" ? St.title = ["From your cart.", "To your door."] : St.title = ["از سبد خرید.", "تا درِ خانه."];
const zi = new Intl.NumberFormat(Kl === "fa" ? "fa-IR" : "en-US"), iv = new Intl.NumberFormat(Kl === "fa" ? "fa-IR" : "en-US", { style: "currency", currency: "USD" });
function ke({ kind: h = "arrow", size: a = 20 }) {
  const r = { check: "m5 12 4 4 10-10", arrow: "M5 12h14m-6-6 6 6-6 6", diagonal: "M6 18 18 6M6 6h12v12", bag: "M5 7h14l1 14H4L5 7Zm3 0V5a4 4 0 0 1 8 0v2", menu: "M4 8h16M4 16h16", close: "m6 6 12 12M6 18 18 6", search: "m16 16 5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0", chevron: "m7 10 5 5 5-5", user: "M20 21v-2a7 7 0 0 0-14 0v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0", globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18Z", shop: "M3 10h18M5 10v11h14V10M3 10l2-7h14l2 7M9 21v-7h6v7", grid: "M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z", spark: "m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z", contact: "M4 4h16v12H8l-4 4V4ZM8 8h8M8 12h5", box: "m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5M12 12v10M7 4l9 5", truck: "M2 5h12v12H2V5ZM14 9h4l4 4v4h-8M8 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z", home: "m3 10 9-8 9 8M5 9v13h14V9M9 22v-8h6v8", play: "m8 4 12 8-12 8V4Z", pause: "M8 4v16M16 4v16", back: "M19 12H5m6-6-6 6 6 6" };
  return /* @__PURE__ */ E.createElement("svg", { width: a, height: a, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ E.createElement("path", { d: r[h] || r.grid }));
}
function uv({ product: h, ...a }) {
  const [r, i] = Sr.useState(!1);
  return r || h.image === Mt.fallbackImage ? /* @__PURE__ */ E.createElement("div", { className: "image-placeholder", role: "img", "aria-label": h.name }, /* @__PURE__ */ E.createElement(ke, { kind: "bag", size: 56 })) : /* @__PURE__ */ E.createElement("img", { ...a, src: h.image, alt: h.name, onError: () => i(!0) });
}
function Ps(h = {}) {
  const a = new URLSearchParams(), r = { q: Mt.query || "", ...Mt.filters || { category: Mt.selectedCategory || "" }, sort: Mt.sort || "latest", ...h };
  for (const [i, c] of Object.entries(r)) for (const s of Array.isArray(c) ? c : [c]) s !== "" && s != null && a.append(i, String(s));
  return `${Mt.shopUrl}?${a}`;
}
function vb({ product: h }) {
  return /* @__PURE__ */ E.createElement("article", { className: "catalog-card group" }, /* @__PURE__ */ E.createElement("a", { className: "product-media", href: h.url }, /* @__PURE__ */ E.createElement("span", null, h.category), /* @__PURE__ */ E.createElement(uv, { product: h, loading: "lazy" })), /* @__PURE__ */ E.createElement("div", { className: "product-card-copy" }, /* @__PURE__ */ E.createElement("a", { href: h.url }, /* @__PURE__ */ E.createElement("h3", null, h.name)), /* @__PURE__ */ E.createElement("small", null, h.category), /* @__PURE__ */ E.createElement("div", { className: "product-bottom" }, /* @__PURE__ */ E.createElement("strong", { dir: "ltr" }, iv.format(Number(h.price))), /* @__PURE__ */ E.createElement("form", { "data-cart-add": "", method: "post", action: h.addUrl }, /* @__PURE__ */ E.createElement("input", { type: "hidden", name: "csrfmiddlewaretoken", value: Mt.csrfToken }), /* @__PURE__ */ E.createElement("input", { type: "hidden", name: "quantity", value: "1" }), /* @__PURE__ */ E.createElement("button", { type: "submit", className: "add-button", "aria-label": `${St.add}: ${h.name}`, title: St.add }, /* @__PURE__ */ E.createElement(ke, { kind: "bag", size: 17 }), /* @__PURE__ */ E.createElement("span", { className: "product-add-label" }, St.add))))));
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
}, Fc = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, N0, _l, ye, Ln = 1e8, ie = 1 / Ln, r0 = Math.PI * 2, yb = r0 / 4, Eb = 0, cv = Math.sqrt, bb = Math.cos, Sb = Math.sin, ul = function(a) {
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
  return Ne(a) || ul(a);
}, fv = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, Ol = Array.isArray, Tb = /random\([^)]+\)/g, Ob = /,\s*/g, bp = /(?:-?\.?\d|\.)+/gi, sv = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, yr = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, kd = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, ov = /[+-]=-?[.\d]+/, Mb = /[^,'"\[\]\s]+/gi, zb = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, Te, ha, c0, U0, Mn = {}, Is = {}, hv, dv = function(a) {
  return (Is = Nr(a, Mn)) && tn;
}, w0 = function(a, r) {
  return console.warn("Invalid property", a, "set to", r, "Missing plugin? gsap.registerPlugin()");
}, $c = function(a, r) {
  return !r && console.warn(a);
}, mv = function(a, r) {
  return a && (Mn[a] = r) && Is && (Is[a] = r) || Mn;
}, Wc = function() {
  return 0;
}, xb = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, js = {
  suppressEvents: !0,
  kill: !1
}, Cb = {
  suppressEvents: !0
}, H0 = {}, xi = [], f0 = {}, gv, yn = {}, Kd = {}, Sp = 30, Zs = [], q0 = "", Y0 = function(a) {
  var r = a[0], i, c;
  if (va(r) || Ne(r) || (a = [a]), !(i = (r._gsap || {}).harness)) {
    for (c = Zs.length; c-- && !Zs[c].targetTest(r); )
      ;
    i = Zs[c];
  }
  for (c = a.length; c--; )
    a[c] && (a[c]._gsap || (a[c]._gsap = new Yv(a[c], i))) || a.splice(c, 1);
  return a;
}, du = function(a) {
  return a._gsap || Y0(Xn(a))[0]._gsap;
}, _v = function(a, r, i) {
  return (i = a[r]) && Ne(i) ? a[r]() : D0(i) && a.getAttribute && a.getAttribute(r) || i;
}, Wl = function(a, r) {
  return (a = a.split(",")).forEach(r) || a;
}, we = function(a) {
  return Math.round(a * 1e5) / 1e5 || 0;
}, Se = function(a) {
  return Math.round(a * 1e7) / 1e7 || 0;
}, Tr = function(a, r) {
  var i = r.charAt(0), c = parseFloat(r.substr(2));
  return a = parseFloat(a), i === "+" ? a + c : i === "-" ? a - c : i === "*" ? a * c : a / c;
}, Ab = function(a, r) {
  for (var i = r.length, c = 0; a.indexOf(r[c]) < 0 && ++c < i; )
    ;
  return c < i;
}, to = function() {
  var a = xi.length, r = xi.slice(0), i, c;
  for (f0 = {}, xi.length = 0, i = 0; i < a; i++)
    c = r[i], c && c._lazy && (c.render(c._lazy[0], c._lazy[1], !0)._lazy = 0);
}, B0 = function(a) {
  return !!(a._initted || a._startAt || a.add);
}, pv = function(a, r, i, c) {
  xi.length && !_l && to(), a.render(r, i, !!(_l && r < 0 && B0(a))), xi.length && !_l && to();
}, vv = function(a) {
  var r = parseFloat(a);
  return (r || r === 0) && (a + "").match(Mb).length < 2 ? r : ul(a) ? a.trim() : a;
}, yv = function(a) {
  return a;
}, zn = function(a, r) {
  for (var i in r)
    i in a || (a[i] = r[i]);
  return a;
}, Nb = function(a) {
  return function(r, i) {
    for (var c in i)
      c in r || c === "duration" && a || c === "ease" || (r[c] = i[c]);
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
  var i = {}, c;
  for (c in a)
    c in r || (i[c] = a[c]);
  return i;
}, Bc = function(a) {
  var r = a.parent || Te, i = a.keyframes ? Nb(Ol(a.keyframes)) : zn;
  if ($l(a.inherit))
    for (; r; )
      i(a, r.vars.defaults), r = r.parent || r._dp;
  return a;
}, Db = function(a, r) {
  for (var i = a.length, c = i === r.length; c && i-- && a[i] === r[i]; )
    ;
  return i < 0;
}, Ev = function(a, r, i, c, s) {
  var o = a[c], d;
  if (s)
    for (d = r[s]; o && o[s] > d; )
      o = o._prev;
  return o ? (r._next = o._next, o._next = r) : (r._next = a[i], a[i] = r), r._next ? r._next._prev = r : a[c] = r, r._prev = o, r.parent = r._dp = a, r;
}, ho = function(a, r, i, c) {
  i === void 0 && (i = "_first"), c === void 0 && (c = "_last");
  var s = r._prev, o = r._next;
  s ? s._next = o : a[i] === r && (a[i] = o), o ? o._prev = s : a[c] === r && (a[c] = s), r._next = r._prev = r.parent = null;
}, Di = function(a, r) {
  a.parent && (!r || a.parent.autoRemoveChildren) && a.parent.remove && a.parent.remove(a), a._act = 0;
}, mu = function(a, r) {
  if (a && (!r || r._end > a._dur || r._start < 0))
    for (var i = a; i; )
      i._dirty = 1, i = i.parent;
  return a;
}, Rb = function(a) {
  for (var r = a.parent; r && r.parent; )
    r._dirty = 1, r.totalDuration(), r = r.parent;
  return a;
}, s0 = function(a, r, i, c) {
  return a._startAt && (_l ? a._startAt.revert(js) : a.vars.immediateRender && !a.vars.autoRevert || a._startAt.render(r, !0, c));
}, Ub = function h(a) {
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
}, bv = function(a, r) {
  var i;
  if ((r._time || !r._dur && r._initted || r._start < a._time && (r._dur || !r.add)) && (i = lo(a.rawTime(), r), (!r._dur || rf(0, r.totalDuration(), i) - r._tTime > ie) && r.render(i, !0)), mu(a, r)._dp && a._initted && a._time >= a._dur && a._ts) {
    if (a._dur < a.duration())
      for (i = a; i._dp; )
        i.rawTime() >= 0 && i.totalTime(i._tTime), i = i._dp;
    a._zTime = -ie;
  }
}, ma = function(a, r, i, c) {
  return r.parent && Di(r), r._start = Se((ja(i) ? i : !i && no(r) && (!a._last || a._last._start >= a._time) ? a._last ? a._last._start : a._time : i || a !== Te ? qn(a, i, r) : a._time) + r._delay), r._end = Se(r._start + (r.totalDuration() / Math.abs(r.timeScale()) || 0)), Ev(a, r, "_first", "_last", a._sort ? "_start" : 0), no(r) || (a._recent = r), c || bv(a, r), a._ts < 0 && go(a, a._tTime), a;
}, Sv = function(a, r) {
  return (Mn.ScrollTrigger || w0("scrollTrigger", r)) && Mn.ScrollTrigger.create(r, a);
}, Tv = function(a, r, i, c, s) {
  if (X0(a, r, s), !a._initted)
    return 1;
  if (!i && a._pt && !_l && (a._dur && a.vars.lazy !== !1 || !a._dur && a.vars.lazy) && gv !== bn.frame)
    return xi.push(a), a._lazy = [s, c], 1;
}, wb = function h(a) {
  var r = a.parent;
  return r && r._ts && r._initted && !r._lock && (r.rawTime() < 0 || h(r));
}, no = function(a) {
  var r = a.data;
  return r === "isFromStart" || r === "isStart";
}, Hb = function(a, r, i, c) {
  var s = a.ratio, o = r < 0 || !r && (!a._start && wb(a) && !(!a._initted && no(a)) || (a._ts < 0 || a._dp._ts < 0) && !no(a)) ? 0 : 1, d = a._rDelay, g = 0, y, _, v;
  if (d && a._repeat && (g = rf(0, a._tDur, r), _ = Dr(g, d), a._yoyo && _ & 1 && (o = 1 - o), _ !== Dr(a._tTime, d) && (s = 1 - o, a.vars.repeatRefresh && a._initted && a.invalidate())), o !== s || _l || c || a._zTime === ie || !r && a._zTime) {
    if (!a._initted && Tv(a, r, c, i, g))
      return;
    for (v = a._zTime, a._zTime = r || (i ? ie : 0), i || (i = r && !v), a.ratio = o, a._from && (o = 1 - o), a._time = 0, a._tTime = g, y = a._pt; y; )
      y.r(o, y.d), y = y._next;
    r < 0 && s0(a, r, i, !0), a._onUpdate && !i && Sn(a, "onUpdate"), g && a._repeat && !i && a.parent && Sn(a, "onRepeat"), (r >= a._tDur || r < 0) && a.ratio === o && (o && Di(a, 1), !i && !_l && (Sn(a, o ? "onComplete" : "onReverseComplete", !0), a._prom && a._prom()));
  } else a._zTime || (a._zTime = r);
}, qb = function(a, r, i) {
  var c;
  if (i > r)
    for (c = a._first; c && c._start <= i; ) {
      if (c.data === "isPause" && c._start > r)
        return c;
      c = c._next;
    }
  else
    for (c = a._last; c && c._start >= i; ) {
      if (c.data === "isPause" && c._start < r)
        return c;
      c = c._prev;
    }
}, Rr = function(a, r, i, c) {
  var s = a._repeat, o = Se(r) || 0, d = a._tTime / a._tDur;
  return d && !c && (a._time *= o / a._dur), a._dur = o, a._tDur = s ? s < 0 ? 1e10 : Se(o * (s + 1) + a._rDelay * s) : o, d > 0 && !c && go(a, a._tTime = a._tDur * d), a.parent && mo(a), i || mu(a.parent, a), a;
}, Mp = function(a) {
  return a instanceof Jl ? mu(a) : Rr(a, a._dur);
}, Yb = {
  _start: 0,
  endTime: Wc,
  totalDuration: Wc
}, qn = function h(a, r, i) {
  var c = a.labels, s = a._recent || Yb, o = a.duration() >= Ln ? s.endTime(!1) : a._dur, d, g, y;
  return ul(r) && (isNaN(r) || r in c) ? (g = r.charAt(0), y = r.substr(-1) === "%", d = r.indexOf("="), g === "<" || g === ">" ? (d >= 0 && (r = r.replace(/=/, "")), (g === "<" ? s._start : s.endTime(s._repeat >= 0)) + (parseFloat(r.substr(1)) || 0) * (y ? (d < 0 ? s : i).totalDuration() / 100 : 1)) : d < 0 ? (r in c || (c[r] = o), c[r]) : (g = parseFloat(r.charAt(d - 1) + r.substr(d + 1)), y && i && (g = g / 100 * (Ol(i) ? i[0] : i).totalDuration()), d > 1 ? h(a, r.substr(0, d - 1), i) + g : o + g)) : r == null ? o : +r;
}, Lc = function(a, r, i) {
  var c = ja(r[1]), s = (c ? 2 : 1) + (a < 2 ? 0 : 1), o = r[s], d, g;
  if (c && (o.duration = r[1]), o.parent = i, a) {
    for (d = o, g = i; g && !("immediateRender" in d); )
      d = g.vars.defaults || {}, g = $l(g.vars.inherit) && g.parent;
    o.immediateRender = $l(d.immediateRender), a < 2 ? o.runBackwards = 1 : o.startAt = r[s - 1];
  }
  return new Ke(r[0], o, r[s + 1]);
}, Hi = function(a, r) {
  return a || a === 0 ? r(a) : r;
}, rf = function(a, r, i) {
  return i < a ? a : i > r ? r : i;
}, Sl = function(a, r) {
  return !ul(a) || !(r = zb.exec(a)) ? "" : r[1];
}, Bb = function(a, r, i) {
  return Hi(i, function(c) {
    return rf(a, r, c);
  });
}, o0 = [].slice, Ov = function(a, r) {
  return a && va(a) && "length" in a && (!r && !a.length || a.length - 1 in a && va(a[0])) && !a.nodeType && a !== ha;
}, Lb = function(a, r, i) {
  return i === void 0 && (i = []), a.forEach(function(c) {
    var s;
    return ul(c) && !r || Ov(c, 1) ? (s = i).push.apply(s, Xn(c)) : i.push(c);
  }) || i;
}, Xn = function(a, r, i) {
  return ye && !r && ye.selector ? ye.selector(a) : ul(a) && !i && (c0 || !Ur()) ? o0.call((r || U0).querySelectorAll(a), 0) : Ol(a) ? Lb(a, i) : Ov(a) ? o0.call(a, 0) : a ? [a] : [];
}, h0 = function(a) {
  return a = Xn(a)[0] || $c("Invalid scope") || {}, function(r) {
    var i = a.current || a.nativeElement || a;
    return Xn(r, i.querySelectorAll ? i : i === a ? $c("Invalid scope") || U0.createElement("div") : a);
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
  }, i = gu(r.ease), c = r.from || 0, s = parseFloat(r.base) || 0, o = {}, d = c > 0 && c < 1, g = isNaN(c) || d, y = r.axis, _ = c, v = c;
  return ul(c) ? _ = v = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[c] || 0 : !d && g && (_ = c[0], v = c[1]), function(b, S, x) {
    var T = (x || r).length, R = o[T], X, L, Z, B, G, W, w, Q, F;
    if (!R) {
      if (F = r.grid === "auto" ? 0 : (r.grid || [1, Ln])[1], !F) {
        for (w = -Ln; w < (w = x[F++].getBoundingClientRect().left) && F < T; )
          ;
        F < T && F--;
      }
      for (R = o[T] = [], X = g ? Math.min(F, T) * _ - 0.5 : c % F, L = F === Ln ? 0 : g ? T * v / F - 0.5 : c / F | 0, w = 0, Q = Ln, W = 0; W < T; W++)
        Z = W % F - X, B = L - (W / F | 0), R[W] = G = y ? Math.abs(y === "y" ? B : Z) : cv(Z * Z + B * B), G > w && (w = G), G < Q && (Q = G);
      c === "random" && Mv(R), R.max = w - Q, R.min = Q, R.v = T = (parseFloat(r.amount) || parseFloat(r.each) * (F > T ? T - 1 : y ? y === "y" ? T / F : F : Math.max(F, T / F)) || 0) * (c === "edges" ? -1 : 1), R.b = T < 0 ? s - T : s, R.u = Sl(r.amount || r.each) || 0, i = i && T < 0 ? Pb(i) : i;
    }
    return T = (R[b] - R.min) / R.max || 0, Se(R.b + (i ? i(T) : T) * R.v) + R.u;
  };
}, d0 = function(a) {
  var r = Math.pow(10, ((a + "").split(".")[1] || "").length);
  return function(i) {
    var c = Se(Math.round(parseFloat(i) / a) * a * r);
    return (c - c % 1) / r + (ja(i) ? 0 : Sl(i));
  };
}, xv = function(a, r) {
  var i = Ol(a), c, s;
  return !i && va(a) && (c = i = a.radius || Ln, a.values ? (a = Xn(a.values), (s = !ja(a[0])) && (c *= c)) : a = d0(a.increment)), Hi(r, i ? Ne(a) ? function(o) {
    return s = a(o), Math.abs(s - o) <= c ? s : o;
  } : function(o) {
    for (var d = parseFloat(s ? o.x : o), g = parseFloat(s ? o.y : 0), y = Ln, _ = 0, v = a.length, b, S; v--; )
      s ? (b = a[v].x - d, S = a[v].y - g, b = b * b + S * S) : b = Math.abs(a[v] - d), b < y && (y = b, _ = v);
    return _ = !c || y <= c ? a[_] : o, s || _ === o || ja(o) ? _ : _ + Sl(o);
  } : d0(a));
}, Cv = function(a, r, i, c) {
  return Hi(Ol(a) ? !r : i === !0 ? !!(i = 0) : !c, function() {
    return Ol(a) ? a[~~(Math.random() * a.length)] : (i = i || 1e-5) && (c = i < 1 ? Math.pow(10, (i + "").length - 2) : 1) && Math.floor(Math.round((a - i / 2 + Math.random() * (r - a + i * 0.99)) / i) * i * c) / c;
  });
}, Xb = function() {
  for (var a = arguments.length, r = new Array(a), i = 0; i < a; i++)
    r[i] = arguments[i];
  return function(c) {
    return r.reduce(function(s, o) {
      return o(s);
    }, c);
  };
}, Gb = function(a, r) {
  return function(i) {
    return a(parseFloat(i)) + (r || Sl(i));
  };
}, Vb = function(a, r, i) {
  return Nv(a, r, 0, 1, i);
}, Av = function(a, r, i) {
  return Hi(i, function(c) {
    return a[~~r(c)];
  });
}, jb = function h(a, r, i) {
  var c = r - a;
  return Ol(a) ? Av(a, h(0, a.length), r) : Hi(i, function(s) {
    return (c + (s - a) % c) % c + a;
  });
}, Zb = function h(a, r, i) {
  var c = r - a, s = c * 2;
  return Ol(a) ? Av(a, h(0, a.length - 1), r) : Hi(i, function(o) {
    return o = (s + (o - a) % s) % s || 0, a + (o > c ? s - o : o);
  });
}, Pc = function(a) {
  return a.replace(Tb, function(r) {
    var i = r.indexOf("[") + 1, c = r.substring(i || 7, i ? r.indexOf("]") : r.length - 1).split(Ob);
    return Cv(i ? c : +c[0], i ? 0 : +c[1], +c[2] || 1e-5);
  });
}, Nv = function(a, r, i, c, s) {
  var o = r - a, d = c - i;
  return Hi(s, function(g) {
    return i + ((g - a) / o * d || 0);
  });
}, Qb = function h(a, r, i, c) {
  var s = isNaN(a + r) ? 0 : function(S) {
    return (1 - S) * a + S * r;
  };
  if (!s) {
    var o = ul(a), d = {}, g, y, _, v, b;
    if (i === !0 && (c = 1) && (i = null), o)
      a = {
        p: a
      }, r = {
        p: r
      };
    else if (Ol(a) && !Ol(r)) {
      for (_ = [], v = a.length, b = v - 2, y = 1; y < v; y++)
        _.push(h(a[y - 1], a[y]));
      v--, s = function(x) {
        x *= v;
        var T = Math.min(b, ~~x);
        return _[T](x - T);
      }, i = r;
    } else c || (a = Nr(Ol(a) ? [] : {}, a));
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
  var c = a.labels, s = Ln, o, d, g;
  for (o in c)
    d = c[o] - r, d < 0 == !!i && d && s > (d = Math.abs(d)) && (g = o, s = d);
  return g;
}, Sn = function(a, r, i) {
  var c = a.vars, s = c[r], o = ye, d = a._ctx, g, y, _;
  if (s)
    return g = c[r + "Params"], y = c.callbackScope || a, i && xi.length && to(), d && (ye = d), _ = g ? s.apply(y, g) : s.call(y), ye = o, _;
}, Dc = function(a) {
  return Di(a), a.scrollTrigger && a.scrollTrigger.kill(!!_l), a.progress() < 1 && Sn(a, "onInterrupt"), a;
}, Er, Dv = [], Rv = function(a) {
  if (a)
    if (a = !a.name && a.default || a, R0() || a.headless) {
      var r = a.name, i = Ne(a), c = r && !i && a.init ? function() {
        this._props = [];
      } : a, s = {
        init: Wc,
        render: j0,
        add: L0,
        kill: cS,
        modifier: rS,
        rawVars: 0
      }, o = {
        targetTest: 0,
        get: 0,
        getSetter: V0,
        aliases: {},
        register: 0
      };
      if (Ur(), a !== c) {
        if (yn[r])
          return;
        zn(c, zn(eo(a, s), o)), Nr(c.prototype, Nr(s, eo(a, o))), yn[c.prop = r] = c, a.targetTest && (Zs.push(c), H0[r] = 1), r = (r === "css" ? "CSS" : r.charAt(0).toUpperCase() + r.substr(1)) + "Plugin";
      }
      mv(r, c), a.register && a.register(tn, c, Pl);
    } else
      Dv.push(a);
}, ce = 255, Rc = {
  aqua: [0, ce, ce],
  lime: [0, ce, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, ce],
  navy: [0, 0, 128],
  white: [ce, ce, ce],
  olive: [128, 128, 0],
  yellow: [ce, ce, 0],
  orange: [ce, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [ce, 0, 0],
  pink: [ce, 192, 203],
  cyan: [0, ce, ce],
  transparent: [ce, ce, ce, 0]
}, Jd = function(a, r, i) {
  return a += a < 0 ? 1 : a > 1 ? -1 : 0, (a * 6 < 1 ? r + (i - r) * a * 6 : a < 0.5 ? i : a * 3 < 2 ? r + (i - r) * (2 / 3 - a) * 6 : r) * ce + 0.5 | 0;
}, Uv = function(a, r, i) {
  var c = a ? ja(a) ? [a >> 16, a >> 8 & ce, a & ce] : 0 : Rc.black, s, o, d, g, y, _, v, b, S, x;
  if (!c) {
    if (a.substr(-1) === "," && (a = a.substr(0, a.length - 1)), Rc[a])
      c = Rc[a];
    else if (a.charAt(0) === "#") {
      if (a.length < 6 && (s = a.charAt(1), o = a.charAt(2), d = a.charAt(3), a = "#" + s + s + o + o + d + d + (a.length === 5 ? a.charAt(4) + a.charAt(4) : "")), a.length === 9)
        return c = parseInt(a.substr(1, 6), 16), [c >> 16, c >> 8 & ce, c & ce, parseInt(a.substr(7), 16) / 255];
      a = parseInt(a.substr(1), 16), c = [a >> 16, a >> 8 & ce, a & ce];
    } else if (a.substr(0, 3) === "hsl") {
      if (c = x = a.match(bp), !r)
        g = +c[0] % 360 / 360, y = +c[1] / 100, _ = +c[2] / 100, o = _ <= 0.5 ? _ * (y + 1) : _ + y - _ * y, s = _ * 2 - o, c.length > 3 && (c[3] *= 1), c[0] = Jd(g + 1 / 3, s, o), c[1] = Jd(g, s, o), c[2] = Jd(g - 1 / 3, s, o);
      else if (~a.indexOf("="))
        return c = a.match(sv), i && c.length < 4 && (c[3] = 1), c;
    } else
      c = a.match(bp) || Rc.transparent;
    c = c.map(Number);
  }
  return r && !x && (s = c[0] / ce, o = c[1] / ce, d = c[2] / ce, v = Math.max(s, o, d), b = Math.min(s, o, d), _ = (v + b) / 2, v === b ? g = y = 0 : (S = v - b, y = _ > 0.5 ? S / (2 - v - b) : S / (v + b), g = v === s ? (o - d) / S + (o < d ? 6 : 0) : v === o ? (d - s) / S + 2 : (s - o) / S + 4, g *= 60), c[0] = ~~(g + 0.5), c[1] = ~~(y * 100 + 0.5), c[2] = ~~(_ * 100 + 0.5)), i && c.length < 4 && (c[3] = 1), c;
}, wv = function(a) {
  var r = [], i = [], c = -1;
  return a.split(Ci).forEach(function(s) {
    var o = s.match(yr) || [];
    r.push.apply(r, o), i.push(c += o.length + 1);
  }), r.c = i, r;
}, xp = function(a, r, i) {
  var c = "", s = (a + c).match(Ci), o = r ? "hsla(" : "rgba(", d = 0, g, y, _, v;
  if (!s)
    return a;
  if (s = s.map(function(b) {
    return (b = Uv(b, r, 1)) && o + (r ? b[0] + "," + b[1] + "%," + b[2] + "%," + b[3] : b.join(",")) + ")";
  }), i && (_ = wv(a), g = i.c, g.join(c) !== _.c.join(c)))
    for (y = a.replace(Ci, "1").split(yr), v = y.length - 1; d < v; d++)
      c += y[d] + (~g.indexOf(d) ? s.shift() || o + "0,0,0,0)" : (_.length ? _ : s.length ? s : i).shift());
  if (!y)
    for (y = a.split(Ci), v = y.length - 1; d < v; d++)
      c += y[d] + s[d];
  return c + y[v];
}, Ci = (function() {
  var h = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", a;
  for (a in Rc)
    h += "|" + a + "\\b";
  return new RegExp(h + ")", "gi");
})(), kb = /hsl[a]?\(/, Hv = function(a) {
  var r = a.join(" "), i;
  if (Ci.lastIndex = 0, Ci.test(r))
    return i = kb.test(r), a[1] = xp(a[1], i), a[0] = xp(a[0], i, wv(a[1])), !0;
}, Ic, bn = (function() {
  var h = Date.now, a = 500, r = 33, i = h(), c = i, s = 1e3 / 240, o = s, d = [], g, y, _, v, b, S, x = function T(R) {
    var X = h() - c, L = R === !0, Z, B, G, W;
    if ((X > a || X < 0) && (i += X - r), c += X, G = c - i, Z = G - o, (Z > 0 || L) && (W = ++v.frame, b = G - v.time * 1e3, v.time = G = G / 1e3, o += Z + (Z >= s ? 0 : s - Z), B = 1), L || (g = y(T)), B)
      for (S = 0; S < d.length; S++)
        d[S](G, b, W, R);
  };
  return v = {
    time: 0,
    frame: 0,
    tick: function() {
      x(!0);
    },
    deltaRatio: function(R) {
      return b / (1e3 / (R || 60));
    },
    wake: function() {
      hv && (!c0 && R0() && (ha = c0 = window, U0 = ha.document || {}, Mn.gsap = tn, (ha.gsapVersions || (ha.gsapVersions = [])).push(tn.version), dv(Is || ha.GreenSockGlobals || !ha.gsap && ha || {}), Dv.forEach(Rv)), _ = typeof requestAnimationFrame < "u" && requestAnimationFrame, g && v.sleep(), y = _ || function(R) {
        return setTimeout(R, o - v.time * 1e3 + 1 | 0);
      }, Ic = 1, x(2));
    },
    sleep: function() {
      (_ ? cancelAnimationFrame : clearTimeout)(g), Ic = 0, y = Wc;
    },
    lagSmoothing: function(R, X) {
      a = R || 1 / 0, r = Math.min(X || 33, a);
    },
    fps: function(R) {
      s = 1e3 / (R || 240), o = v.time * 1e3 + s;
    },
    add: function(R, X, L) {
      var Z = X ? function(B, G, W, w) {
        R(B, G, W, w), v.remove(Z);
      } : R;
      return v.remove(R), d[L ? "unshift" : "push"](Z), Ur(), Z;
    },
    remove: function(R, X) {
      ~(X = d.indexOf(R)) && d.splice(X, 1) && S >= X && S--;
    },
    _listeners: d
  }, v;
})(), Ur = function() {
  return !Ic && bn.wake();
}, Zt = {}, Kb = /^[\d.\-M][\d.\-,\s]/, Jb = /["']/g, Fb = function(a) {
  for (var r = {}, i = a.substr(1, a.length - 3).split(":"), c = i[0], s = 1, o = i.length, d, g, y; s < o; s++)
    g = i[s], d = s !== o - 1 ? g.lastIndexOf(",") : g.length, y = g.substr(0, d), r[c] = isNaN(y) ? y.replace(Jb, "").trim() : +y, c = g.substr(d + 1).trim();
  return r;
}, $b = function(a) {
  var r = a.indexOf("(") + 1, i = a.indexOf(")"), c = a.indexOf("(", r);
  return a.substring(r, ~c && c < i ? a.indexOf(")", i + 1) : i);
}, Wb = function(a) {
  var r = (a + "").split("("), i = Zt[r[0]];
  return i && r.length > 1 && i.config ? i.config.apply(null, ~a.indexOf("{") ? [Fb(r[1])] : $b(a).split(",").map(vv)) : Zt._CE && Kb.test(a) ? Zt._CE("", a) : i;
}, Pb = function(a) {
  return function(r) {
    return 1 - a(1 - r);
  };
}, gu = function(a, r) {
  return a && (Ne(a) ? a : Zt[a] || Wb(a)) || r;
}, Tu = function(a, r, i, c) {
  i === void 0 && (i = function(g) {
    return 1 - r(1 - g);
  }), c === void 0 && (c = function(g) {
    return g < 0.5 ? r(g * 2) / 2 : 1 - r((1 - g) * 2) / 2;
  });
  var s = {
    easeIn: r,
    easeOut: i,
    easeInOut: c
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
  var c = r >= 1 ? r : 1, s = (i || (a ? 0.3 : 0.45)) / (r < 1 ? r : 1), o = s / r0 * (Math.asin(1 / c) || 0), d = function(_) {
    return _ === 1 ? 1 : c * Math.pow(2, -10 * _) * Sb((_ - o) * s) + 1;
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
  }, c = a === "out" ? i : a === "in" ? function(s) {
    return 1 - i(1 - s);
  } : qv(i);
  return c.config = function(s) {
    return h(a, s);
  }, c;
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
  var r = 1 / a, i = 2 * r, c = 2.5 * r, s = function(d) {
    return d < r ? h * d * d : d < i ? h * Math.pow(d - 1.5 / a, 2) + 0.75 : d < c ? h * (d -= 2.25 / a) * d + 0.9375 : h * Math.pow(d - 2.625 / a, 2) + 0.984375;
  };
  Tu("Bounce", function(o) {
    return 1 - s(1 - o);
  }, s);
})(7.5625, 2.75);
Tu("Expo", function(h) {
  return Math.pow(2, 10 * (h - 1)) * h + h * h * h * h * h * h * (1 - h);
});
Tu("Circ", function(h) {
  return -(cv(1 - h * h) - 1);
});
Tu("Sine", function(h) {
  return h === 1 ? 1 : -bb(h * yb) + 1;
});
Tu("Back", $d("in"), $d("out"), $d());
Zt.SteppedEase = Zt.steps = Mn.SteppedEase = {
  config: function(a, r) {
    a === void 0 && (a = 1);
    var i = 1 / a, c = a + (r ? 0 : 1), s = r ? 1 : 0, o = 1 - ie;
    return function(d) {
      return ((c * rf(0, o, d) | 0) + s) * i;
    };
  }
};
Fc.ease = Zt["quad.out"];
Wl("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(h) {
  return q0 += h + "," + h + "Params,";
});
var Yv = function(a, r) {
  this.id = Eb++, a._gsap = this, this.target = a, this.harness = r, this.get = r ? r.get : _v, this.set = r ? r.getSetter : V0;
}, tf = /* @__PURE__ */ (function() {
  function h(r) {
    this.vars = r, this._delay = +r.delay || 0, (this._repeat = r.repeat === 1 / 0 ? -2 : r.repeat || 0) && (this._rDelay = r.repeatDelay || 0, this._yoyo = !!r.yoyo || !!r.yoyoEase), this._ts = 1, Rr(this, +r.duration, 1, 1), this.data = r.data, ye && (this._ctx = ye, ye.data.push(this)), Ic || bn.wake();
  }
  var a = h.prototype;
  return a.delay = function(i) {
    return i || i === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + i - this._delay), this._delay = i, this) : this._delay;
  }, a.duration = function(i) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? i + (i + this._rDelay) * this._repeat : i) : this.totalDuration() && this._dur;
  }, a.totalDuration = function(i) {
    return arguments.length ? (this._dirty = 0, Rr(this, this._repeat < 0 ? i : (i - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, a.totalTime = function(i, c) {
    if (Ur(), !arguments.length)
      return this._tTime;
    var s = this._dp;
    if (s && s.smoothChildTiming && this._ts) {
      for (go(this, i), !s._dp || s.parent || bv(s, this); s && s.parent; )
        s.parent._time !== s._start + (s._ts >= 0 ? s._tTime / s._ts : (s.totalDuration() - s._tTime) / -s._ts) && s.totalTime(s._tTime, !0), s = s.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && i < this._tDur || this._ts < 0 && i > 0 || !this._tDur && !i) && ma(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== i || !this._dur && !c || this._initted && Math.abs(this._zTime) === ie || !this._initted && this._dur && i || !i && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = i), pv(this, i, c)), this;
  }, a.time = function(i, c) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), i + Op(this)) % (this._dur + this._rDelay) || (i ? this._dur : 0), c) : this._time;
  }, a.totalProgress = function(i, c) {
    return arguments.length ? this.totalTime(this.totalDuration() * i, c) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, a.progress = function(i, c) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - i : i) + Op(this), c) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, a.iteration = function(i, c) {
    var s = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (i - 1) * s, c) : this._repeat ? Dr(this._tTime, s) + 1 : 1;
  }, a.timeScale = function(i, c) {
    if (!arguments.length)
      return this._rts === -ie ? 0 : this._rts;
    if (this._rts === i)
      return this;
    var s = this.parent && this._ts ? lo(this.parent._time, this) : this._tTime, o = this._rts < 0;
    this._rts = +i || 0, this._ts = this._ps || i === -ie ? 0 : this._rts;
    var d = this.totalDuration();
    return (o !== this._rts < 0 || s > 0 && s < d) && this.totalTime(rf(-Math.abs(this._delay), d, s), c !== !1), mo(this), Rb(this);
  }, a.paused = function(i) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== i)
      if (this._ps = i, i)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        Ur(), this._ts = this._rts;
        var c = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, s = this.progress() === 1 && Math.abs(this._zTime) !== ie, o;
        if (s)
          for (this._tTime -= ie, o = this._first; o; ) {
            if (!o._dur && o._zTime < 0 && o._ts && o._start <= c + ie) {
              s = !1;
              break;
            }
            o = o._next;
          }
        this.totalTime(c, s);
      }
    return this;
  }, a.startTime = function(i) {
    if (arguments.length) {
      this._start = Se(i);
      var c = this.parent || this._dp;
      return c && (c._sort || !this.parent) && ma(c, this, this._start - this._delay), this;
    }
    return this._start;
  }, a.endTime = function(i) {
    return this._start + ($l(i) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, a.rawTime = function(i) {
    var c = this.parent || this._dp;
    return c ? i && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? lo(c.rawTime(i), this) : this._tTime : this._tTime;
  }, a.revert = function(i) {
    i === void 0 && (i = Cb);
    var c = _l;
    return _l = i, B0(this) && (this.timeline && this.timeline.revert(i), this.totalTime(-0.01, i.suppressEvents)), this.data !== "nested" && i.kill !== !1 && this.kill(), _l = c, this;
  }, a.globalTime = function(i) {
    for (var c = this, s = arguments.length ? i : c.rawTime(); c; )
      s = c._start + s / (Math.abs(c._ts) || 1), c = c._dp;
    return !this.parent && this._sat ? this._sat.globalTime(i) : s;
  }, a.repeat = function(i) {
    return arguments.length ? (this._repeat = i === 1 / 0 ? -2 : i, Mp(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, a.repeatDelay = function(i) {
    if (arguments.length) {
      var c = this._time;
      return this._rDelay = i, Mp(this), c ? this.time(c) : this;
    }
    return this._rDelay;
  }, a.yoyo = function(i) {
    return arguments.length ? (this._yoyo = i, this) : this._yoyo;
  }, a.seek = function(i, c) {
    return this.totalTime(qn(this, i), $l(c));
  }, a.restart = function(i, c) {
    return this.play().totalTime(i ? -this._delay : 0, $l(c)), this._dur || (this._zTime = -ie), this;
  }, a.play = function(i, c) {
    return i != null && this.seek(i, c), this.reversed(!1).paused(!1);
  }, a.reverse = function(i, c) {
    return i != null && this.seek(i || this.totalDuration(), c), this.reversed(!0).paused(!1);
  }, a.pause = function(i, c) {
    return i != null && this.seek(i, c), this.paused(!0);
  }, a.resume = function() {
    return this.paused(!1);
  }, a.reversed = function(i) {
    return arguments.length ? (!!i !== this.reversed() && this.timeScale(-this._rts || (i ? -ie : 0)), this) : this._rts < 0;
  }, a.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -ie, this;
  }, a.isActive = function() {
    var i = this.parent || this._dp, c = this._start, s;
    return !!(!i || this._ts && this._initted && i.isActive() && (s = i.rawTime(!0)) >= c && s < this.endTime(!0) - ie);
  }, a.eventCallback = function(i, c, s) {
    var o = this.vars;
    return arguments.length > 1 ? (c ? (o[i] = c, s && (o[i + "Params"] = s), i === "onUpdate" && (this._onUpdate = c)) : delete o[i], this) : o[i];
  }, a.then = function(i) {
    var c = this, s = c._prom;
    return new Promise(function(o) {
      var d = Ne(i) ? i : yv, g = function() {
        var _ = c.then;
        c.then = null, s && s(), Ne(d) && (d = d(c)) && (d.then || d === c) && (c.then = _), o(d), c.then = _;
      };
      c._initted && c.totalProgress() === 1 && c._ts >= 0 || !c._tTime && c._ts < 0 ? g() : c._prom = g;
    });
  }, a.kill = function() {
    Dc(this);
  }, h;
})();
zn(tf.prototype, {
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
  function a(i, c) {
    var s;
    return i === void 0 && (i = {}), s = h.call(this, i) || this, s.labels = {}, s.smoothChildTiming = !!i.smoothChildTiming, s.autoRemoveChildren = !!i.autoRemoveChildren, s._sort = $l(i.sortChildren), Te && ma(i.parent || Te, Ba(s), c), i.reversed && s.reverse(), i.paused && s.paused(!0), i.scrollTrigger && Sv(Ba(s), i.scrollTrigger), s;
  }
  var r = a.prototype;
  return r.to = function(c, s, o) {
    return Lc(0, arguments, this), this;
  }, r.from = function(c, s, o) {
    return Lc(1, arguments, this), this;
  }, r.fromTo = function(c, s, o, d) {
    return Lc(2, arguments, this), this;
  }, r.set = function(c, s, o) {
    return s.duration = 0, s.parent = this, Bc(s).repeatDelay || (s.repeat = 0), s.immediateRender = !!s.immediateRender, new Ke(c, s, qn(this, o), 1), this;
  }, r.call = function(c, s, o) {
    return ma(this, Ke.delayedCall(0, c, s), o);
  }, r.staggerTo = function(c, s, o, d, g, y, _) {
    return o.duration = s, o.stagger = o.stagger || d, o.onComplete = y, o.onCompleteParams = _, o.parent = this, new Ke(c, o, qn(this, g)), this;
  }, r.staggerFrom = function(c, s, o, d, g, y, _) {
    return o.runBackwards = 1, Bc(o).immediateRender = $l(o.immediateRender), this.staggerTo(c, s, o, d, g, y, _);
  }, r.staggerFromTo = function(c, s, o, d, g, y, _, v) {
    return d.startAt = o, Bc(d).immediateRender = $l(d.immediateRender), this.staggerTo(c, s, d, g, y, _, v);
  }, r.render = function(c, s, o) {
    var d = this._time, g = this._dirty ? this.totalDuration() : this._tDur, y = this._dur, _ = c <= 0 ? 0 : Se(c), v = this._zTime < 0 != c < 0 && (this._initted || !y), b, S, x, T, R, X, L, Z, B, G, W, w;
    if (this !== Te && _ > g && c >= 0 && (_ = g), _ !== this._tTime || o || v) {
      if (d !== this._time && y && (_ += this._time - d, c += this._time - d), b = _, B = this._start, Z = this._ts, X = !Z, v && (y || (d = this._zTime), (c || !s) && (this._zTime = c)), this._repeat) {
        if (W = this._yoyo, R = y + this._rDelay, this._repeat < -1 && c < 0)
          return this.totalTime(R * 100 + c, s, o);
        if (b = Se(_ % R), _ === g ? (T = this._repeat, b = y) : (G = Se(_ / R), T = ~~G, T && T === G && (b = y, T--), b > y && (b = y)), G = Dr(this._tTime, R), !d && this._tTime && G !== T && this._tTime - G * R - this._dur <= 0 && (G = T), W && T & 1 && (b = y - b, w = 1), T !== G && !this._lock) {
          var Q = W && G & 1, F = Q === (W && T & 1);
          if (T < G && (Q = !Q), d = Q ? 0 : _ % y ? y : _, this._lock = 1, this.render(d || (w ? 0 : Se(T * R)), s, !y)._lock = 0, this._tTime = _, !s && this.parent && Sn(this, "onRepeat"), this.vars.repeatRefresh && !w && (this.invalidate()._lock = 1, G = T), d && d !== this._time || X !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (y = this._dur, g = this._tDur, F && (this._lock = 2, d = Q ? y : -1e-4, this.render(d, !0), this.vars.repeatRefresh && !w && this.invalidate()), this._lock = 0, !this._ts && !X)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (L = qb(this, Se(d), Se(b)), L && (_ -= b - (b = L._start))), this._tTime = _, this._time = b, this._act = !!Z, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = c, d = 0), !d && _ && y && !s && !G && (Sn(this, "onStart"), this._tTime !== _))
        return this;
      if (b >= d && c >= 0)
        for (S = this._first; S; ) {
          if (x = S._next, (S._act || b >= S._start) && S._ts && L !== S) {
            if (S.parent !== this)
              return this.render(c, s, o);
            if (S.render(S._ts > 0 ? (b - S._start) * S._ts : (S._dirty ? S.totalDuration() : S._tDur) + (b - S._start) * S._ts, s, o), b !== this._time || !this._ts && !X) {
              L = 0, x && (_ += this._zTime = -ie);
              break;
            }
          }
          S = x;
        }
      else {
        S = this._last;
        for (var K = c < 0 ? c : b; S; ) {
          if (x = S._prev, (S._act || K <= S._end) && S._ts && L !== S) {
            if (S.parent !== this)
              return this.render(c, s, o);
            if (S.render(S._ts > 0 ? (K - S._start) * S._ts : (S._dirty ? S.totalDuration() : S._tDur) + (K - S._start) * S._ts, s, o || _l && B0(S)), b !== this._time || !this._ts && !X) {
              L = 0, x && (_ += this._zTime = K ? -ie : ie);
              break;
            }
          }
          S = x;
        }
      }
      if (L && !s && (this.pause(), L.render(b >= d ? 0 : -ie)._zTime = b >= d ? 1 : -1, this._ts))
        return this._start = B, mo(this), this.render(c, s, o);
      this._onUpdate && !s && Sn(this, "onUpdate", !0), (_ === g && this._tTime >= this.totalDuration() || !_ && d) && (B === this._start || Math.abs(Z) !== Math.abs(this._ts)) && (this._lock || ((c || !y) && (_ === g && this._ts > 0 || !_ && this._ts < 0) && Di(this, 1), !s && !(c < 0 && !d) && (_ || d || !g) && (Sn(this, _ === g && c >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(_ < g && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, r.add = function(c, s) {
    var o = this;
    if (ja(s) || (s = qn(this, s, c)), !(c instanceof tf)) {
      if (Ol(c))
        return c.forEach(function(d) {
          return o.add(d, s);
        }), this;
      if (ul(c))
        return this.addLabel(c, s);
      if (Ne(c))
        c = Ke.delayedCall(0, c);
      else
        return this;
    }
    return this !== c ? ma(this, c, s) : this;
  }, r.getChildren = function(c, s, o, d) {
    c === void 0 && (c = !0), s === void 0 && (s = !0), o === void 0 && (o = !0), d === void 0 && (d = -Ln);
    for (var g = [], y = this._first; y; )
      y._start >= d && (y instanceof Ke ? s && g.push(y) : (o && g.push(y), c && g.push.apply(g, y.getChildren(!0, s, o)))), y = y._next;
    return g;
  }, r.getById = function(c) {
    for (var s = this.getChildren(1, 1, 1), o = s.length; o--; )
      if (s[o].vars.id === c)
        return s[o];
  }, r.remove = function(c) {
    return ul(c) ? this.removeLabel(c) : Ne(c) ? this.killTweensOf(c) : (c.parent === this && ho(this, c), c === this._recent && (this._recent = this._last), mu(this));
  }, r.totalTime = function(c, s) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Se(bn.time - (this._ts > 0 ? c / this._ts : (this.totalDuration() - c) / -this._ts))), h.prototype.totalTime.call(this, c, s), this._forcing = 0, this) : this._tTime;
  }, r.addLabel = function(c, s) {
    return this.labels[c] = qn(this, s), this;
  }, r.removeLabel = function(c) {
    return delete this.labels[c], this;
  }, r.addPause = function(c, s, o) {
    var d = Ke.delayedCall(0, s || Wc, o);
    return d.data = "isPause", this._hasPause = 1, ma(this, d, qn(this, c));
  }, r.removePause = function(c) {
    var s = this._first;
    for (c = qn(this, c); s; )
      s._start === c && s.data === "isPause" && Di(s), s = s._next;
  }, r.killTweensOf = function(c, s, o) {
    for (var d = this.getTweensOf(c, o), g = d.length; g--; )
      bi !== d[g] && d[g].kill(c, s);
    return this;
  }, r.getTweensOf = function(c, s) {
    for (var o = [], d = Xn(c), g = this._first, y = ja(s), _; g; )
      g instanceof Ke ? Ab(g._targets, d) && (y ? (!bi || g._initted && g._ts) && g.globalTime(0) <= s && g.globalTime(g.totalDuration()) > s : !s || g.isActive()) && o.push(g) : (_ = g.getTweensOf(d, s)).length && o.push.apply(o, _), g = g._next;
    return o;
  }, r.tweenTo = function(c, s) {
    s = s || {};
    var o = this, d = qn(o, c), g = s, y = g.startAt, _ = g.onStart, v = g.onStartParams, b = g.immediateRender, S, x = Ke.to(o, zn({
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
    return b ? x.render(0) : x;
  }, r.tweenFromTo = function(c, s, o) {
    return this.tweenTo(s, zn({
      startAt: {
        time: qn(this, c)
      }
    }, o));
  }, r.recent = function() {
    return this._recent;
  }, r.nextLabel = function(c) {
    return c === void 0 && (c = this._time), zp(this, qn(this, c));
  }, r.previousLabel = function(c) {
    return c === void 0 && (c = this._time), zp(this, qn(this, c), 1);
  }, r.currentLabel = function(c) {
    return arguments.length ? this.seek(c, !0) : this.previousLabel(this._time + ie);
  }, r.shiftChildren = function(c, s, o) {
    o === void 0 && (o = 0);
    var d = this._first, g = this.labels, y;
    for (c = Se(c); d; )
      d._start >= o && (d._start += c, d._end += c), d = d._next;
    if (s)
      for (y in g)
        g[y] >= o && (g[y] += c);
    return mu(this);
  }, r.invalidate = function(c) {
    var s = this._first;
    for (this._lock = 0; s; )
      s.invalidate(c), s = s._next;
    return h.prototype.invalidate.call(this, c);
  }, r.clear = function(c) {
    c === void 0 && (c = !0);
    for (var s = this._first, o; s; )
      o = s._next, this.remove(s), s = o;
    return this._dp && (this._time = this._tTime = this._pTime = 0), c && (this.labels = {}), mu(this);
  }, r.totalDuration = function(c) {
    var s = 0, o = this, d = o._last, g = Ln, y, _, v;
    if (arguments.length)
      return o.timeScale((o._repeat < 0 ? o.duration() : o.totalDuration()) / (o.reversed() ? -c : c));
    if (o._dirty) {
      for (v = o.parent; d; )
        y = d._prev, d._dirty && d.totalDuration(), _ = d._start, _ > g && o._sort && d._ts && !o._lock ? (o._lock = 1, ma(o, d, _ - d._delay, 1)._lock = 0) : g = _, _ < 0 && d._ts && (s -= _, (!v && !o._dp || v && v.smoothChildTiming) && (o._start += Se(_ / o._ts), o._time -= _, o._tTime -= _), o.shiftChildren(-_, !1, -1 / 0), g = 0), d._end > s && d._ts && (s = d._end), d = y;
      Rr(o, o === Te && o._time > s ? o._time : s, 1, 1), o._dirty = 0;
    }
    return o._tDur;
  }, a.updateRoot = function(c) {
    if (Te._ts && (pv(Te, lo(c, Te)), gv = bn.frame), bn.frame >= Sp) {
      Sp += On.autoSleep || 120;
      var s = Te._first;
      if ((!s || !s._ts) && On.autoSleep && bn._listeners.length < 2) {
        for (; s && !s._ts; )
          s = s._next;
        s || bn.sleep();
      }
    }
  }, a;
})(tf);
zn(Jl.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var Ib = function(a, r, i, c, s, o, d) {
  var g = new Pl(this._pt, a, r, 0, 1, Vv, null, s), y = 0, _ = 0, v, b, S, x, T, R, X, L;
  for (g.b = i, g.e = c, i += "", c += "", (X = ~c.indexOf("random(")) && (c = Pc(c)), o && (L = [i, c], o(L, a, r), i = L[0], c = L[1]), b = i.match(kd) || []; v = kd.exec(c); )
    x = v[0], T = c.substring(y, v.index), S ? S = (S + 1) % 5 : T.substr(-5) === "rgba(" && (S = 1), x !== b[_++] && (R = parseFloat(b[_ - 1]) || 0, g._pt = {
      _next: g._pt,
      p: T || _ === 1 ? T : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: R,
      c: x.charAt(1) === "=" ? Tr(R, x) - R : parseFloat(x) - R,
      m: S && S < 4 ? Math.round : 0
    }, y = kd.lastIndex);
  return g.c = y < c.length ? c.substring(y, c.length) : "", g.fp = d, (ov.test(c) || X) && (g.e = 0), this._pt = g, g;
}, L0 = function(a, r, i, c, s, o, d, g, y, _) {
  Ne(c) && (c = c(s || 0, a, o));
  var v = a[r], b = i !== "get" ? i : Ne(v) ? y ? a[r.indexOf("set") || !Ne(a["get" + r.substr(3)]) ? r : "get" + r.substr(3)](y) : a[r]() : v, S = Ne(v) ? y ? aS : Xv : G0, x;
  if (ul(c) && (~c.indexOf("random(") && (c = Pc(c)), c.charAt(1) === "=" && (x = Tr(b, c) + (Sl(b) || 0), (x || x === 0) && (c = x))), !_ || b !== c || m0)
    return !isNaN(b * c) && c !== "" ? (x = new Pl(this._pt, a, r, +b || 0, c - (b || 0), typeof v == "boolean" ? uS : Gv, 0, S), y && (x.fp = y), d && x.modifier(d, this, a), this._pt = x) : (!v && !(r in a) && w0(r, c), Ib.call(this, a, r, b, c, S, g || On.stringFilter, y));
}, tS = function(a, r, i, c, s) {
  if (Ne(a) && (a = Xc(a, s, r, i, c)), !va(a) || a.style && a.nodeType || Ol(a) || fv(a))
    return ul(a) ? Xc(a, s, r, i, c) : a;
  var o = {}, d;
  for (d in a)
    o[d] = Xc(a[d], s, r, i, c);
  return o;
}, Bv = function(a, r, i, c, s, o) {
  var d, g, y, _;
  if (yn[a] && (d = new yn[a]()).init(s, d.rawVars ? r[a] : tS(r[a], c, s, o, i), i, c, o) !== !1 && (i._pt = g = new Pl(i._pt, s, a, 0, 1, d.render, d, 0, d.priority), i !== Er))
    for (y = i._ptLookup[i._targets.indexOf(s)], _ = d._props.length; _--; )
      y[d._props[_]] = g;
  return d;
}, bi, m0, X0 = function h(a, r, i) {
  var c = a.vars, s = c.ease, o = c.startAt, d = c.immediateRender, g = c.lazy, y = c.onUpdate, _ = c.runBackwards, v = c.yoyoEase, b = c.keyframes, S = c.autoRevert, x = a._dur, T = a._startAt, R = a._targets, X = a.parent, L = X && X.data === "nested" ? X.vars.targets : R, Z = a._overwrite === "auto" && !N0, B = a.timeline, G = c.easeReverse || v, W, w, Q, F, K, dt, I, zt, _t, mt, J, $, tt;
  if (B && (!b || !s) && (s = "none"), a._ease = gu(s, Fc.ease), a._rEase = G && (gu(G) || a._ease), a._from = !B && !!c.runBackwards, a._from && (a.ratio = 1), !B || b && !c.stagger) {
    if (zt = R[0] ? du(R[0]).harness : 0, $ = zt && c[zt.prop], W = eo(c, H0), T && (T._zTime < 0 && T.progress(1), r < 0 && _ && d && !S ? T.render(-1, !0) : T.revert(_ && x ? js : xb), T._lazy = 0), o) {
      if (Di(a._startAt = Ke.set(R, zn({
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
      }, o))), a._startAt._dp = 0, a._startAt._sat = a, r < 0 && (_l || !d && !S) && a._startAt.revert(js), d && x && r <= 0 && i <= 0) {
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
      }, W), $ && (Q[zt.prop] = $), Di(a._startAt = Ke.set(R, Q)), a._startAt._dp = 0, a._startAt._sat = a, r < 0 && (_l ? a._startAt.revert(js) : a._startAt.render(-1, !0)), a._zTime = r, !d)
        h(a._startAt, ie, ie);
      else if (!r)
        return;
    }
    for (a._pt = a._ptCache = 0, g = x && $l(g) || g && !x, w = 0; w < R.length; w++) {
      if (K = R[w], I = K._gsap || Y0(R)[w]._gsap, a._ptLookup[w] = mt = {}, f0[I.id] && xi.length && to(), J = L === R ? w : L.indexOf(K), zt && (_t = new zt()).init(K, $ || W, a, J, L) !== !1 && (a._pt = F = new Pl(a._pt, K, _t.name, 0, 1, _t.render, _t, 0, _t.priority), _t._props.forEach(function(ot) {
        mt[ot] = F;
      }), _t.priority && (dt = 1)), !zt || $)
        for (Q in W)
          yn[Q] && (_t = Bv(Q, W, a, J, K, L)) ? _t.priority && (dt = 1) : mt[Q] = F = L0.call(a, K, Q, "get", W[Q], J, L, 0, c.stringFilter);
      a._op && a._op[w] && a.kill(K, a._op[w]), Z && a._pt && (bi = a, Te.killTweensOf(K, mt, a.globalTime(r)), tt = !a.parent, bi = 0), a._pt && g && (f0[I.id] = 1);
    }
    dt && jv(a), a._onInit && a._onInit(a);
  }
  a._onUpdate = y, a._initted = (!a._op || a._pt) && !tt, b && r <= 0 && B.render(Ln, !0, !0);
}, eS = function(a, r, i, c, s, o, d, g) {
  var y = (a._pt && a._ptCache || (a._ptCache = {}))[r], _, v, b, S;
  if (!y)
    for (y = a._ptCache[r] = [], b = a._ptLookup, S = a._targets.length; S--; ) {
      if (_ = b[S][r], _ && _.d && _.d._pt)
        for (_ = _.d._pt; _ && _.p !== r && _.fp !== r; )
          _ = _._next;
      if (!_)
        return m0 = 1, a.vars[r] = "+=0", X0(a, d), m0 = 0, g ? $c(r + " not eligible for reset. Try splitting into individual properties") : 1;
      y.push(_);
    }
  for (S = y.length; S--; )
    v = y[S], _ = v._pt || v, _.s = (c || c === 0) && !s ? c : _.s + (c || 0) + o * _.c, _.c = i - _.s, v.e && (v.e = we(i) + Sl(v.e)), v.b && (v.b = _.s + Sl(v.b));
}, lS = function(a, r) {
  var i = a[0] ? du(a[0]).harness : 0, c = i && i.aliases, s, o, d, g;
  if (!c)
    return r;
  s = Nr({}, r);
  for (o in c)
    if (o in s)
      for (g = c[o].split(","), d = g.length; d--; )
        s[g[d]] = s[o];
  return s;
}, nS = function(a, r, i, c) {
  var s = r.ease || c || "power1.inOut", o, d;
  if (Ol(r))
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
}, Xc = function(a, r, i, c, s) {
  return Ne(a) ? a.call(r, i, c, s) : ul(a) && ~a.indexOf("random(") ? Pc(a) : a;
}, ao = q0 + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", Lv = {};
Wl(ao + ",id,stagger,delay,duration,paused,scrollTrigger", function(h) {
  return Lv[h] = 1;
});
ao = ao.split(",");
var Ke = /* @__PURE__ */ (function(h) {
  rv(a, h);
  function a(i, c, s, o) {
    var d;
    typeof c == "number" && (s.duration = c, c = s, s = null), d = h.call(this, o ? c : Bc(c)) || this;
    var g = d.vars, y = g.duration, _ = g.delay, v = g.immediateRender, b = g.stagger, S = g.overwrite, x = g.keyframes, T = g.defaults, R = g.scrollTrigger, X = c.parent || Te, L = (Ol(i) || fv(i) ? ja(i[0]) : "length" in c) ? [i] : Xn(i), Z, B, G, W, w, Q, F, K;
    if (d._targets = L.length ? Y0(L) : $c("GSAP target " + i + " not found. https://gsap.com", !On.nullTargetWarn) || [], d._ptLookup = [], d._overwrite = S, x || b || Ns(y) || Ns(_)) {
      c = d.vars;
      var dt = c.easeReverse || c.yoyoEase;
      if (Z = d.timeline = new Jl({
        data: "nested",
        defaults: T || {},
        targets: X && X.data === "nested" ? X.vars.targets : L
      }), Z.kill(), Z.parent = Z._dp = Ba(d), Z._start = 0, b || Ns(y) || Ns(_)) {
        if (W = L.length, F = b && zv(b), va(b))
          for (w in b)
            ~ao.indexOf(w) && (K || (K = {}), K[w] = b[w]);
        for (B = 0; B < W; B++)
          G = eo(c, Lv), G.stagger = 0, dt && (G.easeReverse = dt), K && Nr(G, K), Q = L[B], G.duration = +Xc(y, Ba(d), B, Q, L), G.delay = (+Xc(_, Ba(d), B, Q, L) || 0) - d._delay, !b && W === 1 && G.delay && (d._delay = _ = G.delay, d._start += _, G.delay = 0), Z.to(Q, G, F ? F(B, Q, L) : 0), Z._ease = Zt.none;
        Z.duration() ? y = _ = 0 : d.timeline = 0;
      } else if (x) {
        Bc(zn(Z.vars.defaults, {
          ease: "none"
        })), Z._ease = gu(x.ease || c.ease || "none");
        var I = 0, zt, _t, mt;
        if (Ol(x))
          x.forEach(function(J) {
            return Z.to(L, J, ">");
          }), Z.duration();
        else {
          G = {};
          for (w in x)
            w === "ease" || w === "easeEach" || nS(w, x[w], G, x.easeEach);
          for (w in G)
            for (zt = G[w].sort(function(J, $) {
              return J.t - $.t;
            }), I = 0, B = 0; B < zt.length; B++)
              _t = zt[B], mt = {
                ease: _t.e,
                duration: (_t.t - (B ? zt[B - 1].t : 0)) / 100 * y
              }, mt[w] = _t.v, Z.to(L, mt, I), I += mt.duration;
          Z.duration() < y && Z.to({}, {
            duration: y - Z.duration()
          });
        }
      }
      y || d.duration(y = Z.duration());
    } else
      d.timeline = 0;
    return S === !0 && !N0 && (bi = Ba(d), Te.killTweensOf(L), bi = 0), ma(X, Ba(d), s), c.reversed && d.reverse(), c.paused && d.paused(!0), (v || !y && !x && d._start === Se(X._time) && $l(v) && Ub(Ba(d)) && X.data !== "nested") && (d._tTime = -ie, d.render(Math.max(0, -_) || 0)), R && Sv(Ba(d), R), d;
  }
  var r = a.prototype;
  return r.render = function(c, s, o) {
    var d = this._time, g = this._tDur, y = this._dur, _ = c < 0, v = c > g - ie && !_ ? g : c < ie ? 0 : c, b, S, x, T, R, X, L, Z;
    if (!y)
      Hb(this, c, s, o);
    else if (v !== this._tTime || !c || o || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== _ || this._lazy) {
      if (b = v, Z = this.timeline, this._repeat) {
        if (T = y + this._rDelay, this._repeat < -1 && _)
          return this.totalTime(T * 100 + c, s, o);
        if (b = Se(v % T), v === g ? (x = this._repeat, b = y) : (R = Se(v / T), x = ~~R, x && x === R ? (b = y, x--) : b > y && (b = y)), X = this._yoyo && x & 1, X && (b = y - b), R = Dr(this._tTime, T), b === d && !o && this._initted && x === R)
          return this._tTime = v, this;
        x !== R && this.vars.repeatRefresh && !X && !this._lock && b !== T && this._initted && (this._lock = o = 1, this.render(Se(T * x), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (Tv(this, _ ? c : b, o, s, v))
          return this._tTime = 0, this;
        if (d !== this._time && !(o && this.vars.repeatRefresh && x !== R))
          return this;
        if (y !== this._dur)
          return this.render(c, s, o);
      }
      if (this._rEase) {
        var B = b < d;
        if (B !== this._inv) {
          var G = B ? d : y - d;
          this._inv = B, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = d, this._invRecip = G ? (B ? -1 : 1) / G : 0, this._invScale = B ? -this.ratio : 1 - this.ratio, this._invEase = B ? this._rEase : this._ease;
        }
        this.ratio = L = this._invRatio + this._invScale * this._invEase((b - this._invTime) * this._invRecip);
      } else
        this.ratio = L = this._ease(b / y);
      if (this._from && (this.ratio = L = 1 - L), this._tTime = v, this._time = b, !this._act && this._ts && (this._act = 1, this._lazy = 0), !d && v && !s && !R && (Sn(this, "onStart"), this._tTime !== v))
        return this;
      for (S = this._pt; S; )
        S.r(L, S.d), S = S._next;
      Z && Z.render(c < 0 ? c : Z._dur * Z._ease(b / this._dur), s, o) || this._startAt && (this._zTime = c), this._onUpdate && !s && (_ && s0(this, c, s, o), Sn(this, "onUpdate")), this._repeat && x !== R && this.vars.onRepeat && !s && this.parent && Sn(this, "onRepeat"), (v === this._tDur || !v) && this._tTime === v && (_ && !this._onUpdate && s0(this, c, !0, !0), (c || !y) && (v === this._tDur && this._ts > 0 || !v && this._ts < 0) && Di(this, 1), !s && !(_ && !d) && (v || d || X) && (Sn(this, v === g ? "onComplete" : "onReverseComplete", !0), this._prom && !(v < g && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, r.targets = function() {
    return this._targets;
  }, r.invalidate = function(c) {
    return (!c || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(c), h.prototype.invalidate.call(this, c);
  }, r.resetTo = function(c, s, o, d, g) {
    Ic || bn.wake(), this._ts || this.play();
    var y = Math.min(this._dur, (this._dp._time - this._start) * this._ts), _;
    return this._initted || X0(this, y), _ = this._ease(y / this._dur), eS(this, c, s, o, d, _, y, g) ? this.resetTo(c, s, o, d, 1) : (go(this, 0), this.parent || Ev(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, r.kill = function(c, s) {
    if (s === void 0 && (s = "all"), !c && (!s || s === "all"))
      return this._lazy = this._pt = 0, this.parent ? Dc(this) : this.scrollTrigger && this.scrollTrigger.kill(!!_l), this;
    if (this.timeline) {
      var o = this.timeline.totalDuration();
      return this.timeline.killTweensOf(c, s, bi && bi.vars.overwrite !== !0)._first || Dc(this), this.parent && o !== this.timeline.totalDuration() && Rr(this, this._dur * this.timeline._tDur / o, 0, 1), this;
    }
    var d = this._targets, g = c ? Xn(c) : d, y = this._ptLookup, _ = this._pt, v, b, S, x, T, R, X;
    if ((!s || s === "all") && Db(d, g))
      return s === "all" && (this._pt = 0), Dc(this);
    for (v = this._op = this._op || [], s !== "all" && (ul(s) && (T = {}, Wl(s, function(L) {
      return T[L] = 1;
    }), s = T), s = lS(d, s)), X = d.length; X--; )
      if (~g.indexOf(d[X])) {
        b = y[X], s === "all" ? (v[X] = s, x = b, S = {}) : (S = v[X] = v[X] || {}, x = s);
        for (T in x)
          R = b && b[T], R && ((!("kill" in R.d) || R.d.kill(T) === !0) && ho(this, R, "_pt"), delete b[T]), S !== "all" && (S[T] = 1);
      }
    return this._initted && !this._pt && _ && Dc(this), this;
  }, a.to = function(c, s) {
    return new a(c, s, arguments[2]);
  }, a.from = function(c, s) {
    return Lc(1, arguments);
  }, a.delayedCall = function(c, s, o, d) {
    return new a(s, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: c,
      onComplete: s,
      onReverseComplete: s,
      onCompleteParams: o,
      onReverseCompleteParams: o,
      callbackScope: d
    });
  }, a.fromTo = function(c, s, o) {
    return Lc(2, arguments);
  }, a.set = function(c, s) {
    return s.duration = 0, s.repeatDelay || (s.repeat = 0), new a(c, s);
  }, a.killTweensOf = function(c, s, o) {
    return Te.killTweensOf(c, s, o);
  }, a;
})(tf);
zn(Ke.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
Wl("staggerTo,staggerFrom,staggerFromTo", function(h) {
  Ke[h] = function() {
    var a = new Jl(), r = o0.call(arguments, 0);
    return r.splice(h === "staggerFromTo" ? 5 : 4, 0, 0), a[h].apply(a, r);
  };
});
var G0 = function(a, r, i) {
  return a[r] = i;
}, Xv = function(a, r, i) {
  return a[r](i);
}, aS = function(a, r, i, c) {
  return a[r](c.fp, i);
}, iS = function(a, r, i) {
  return a.setAttribute(r, i);
}, V0 = function(a, r) {
  return Ne(a[r]) ? Xv : D0(a[r]) && a.setAttribute ? iS : G0;
}, Gv = function(a, r) {
  return r.set(r.t, r.p, Math.round((r.s + r.c * a) * 1e6) / 1e6, r);
}, uS = function(a, r) {
  return r.set(r.t, r.p, !!(r.s + r.c * a), r);
}, Vv = function(a, r) {
  var i = r._pt, c = "";
  if (!a && r.b)
    c = r.b;
  else if (a === 1 && r.e)
    c = r.e;
  else {
    for (; i; )
      c = i.p + (i.m ? i.m(i.s + i.c * a) : Math.round((i.s + i.c * a) * 1e4) / 1e4) + c, i = i._next;
    c += r.c;
  }
  r.set(r.t, r.p, c, r);
}, j0 = function(a, r) {
  for (var i = r._pt; i; )
    i.r(a, i.d), i = i._next;
}, rS = function(a, r, i, c) {
  for (var s = this._pt, o; s; )
    o = s._next, s.p === c && s.modifier(a, r, i), s = o;
}, cS = function(a) {
  for (var r = this._pt, i, c; r; )
    c = r._next, r.p === a && !r.op || r.op === a ? ho(this, r, "_pt") : r.dep || (i = 1), r = c;
  return !i;
}, fS = function(a, r, i, c) {
  c.mSet(a, r, c.m.call(c.tween, i, c.mt), c);
}, jv = function(a) {
  for (var r = a._pt, i, c, s, o; r; ) {
    for (i = r._next, c = s; c && c.pr > r.pr; )
      c = c._next;
    (r._prev = c ? c._prev : o) ? r._prev._next = r : s = r, (r._next = c) ? c._prev = r : o = r, r = i;
  }
  a._pt = s;
}, Pl = /* @__PURE__ */ (function() {
  function h(r, i, c, s, o, d, g, y, _) {
    this.t = i, this.s = s, this.c = o, this.p = c, this.r = d || Gv, this.d = g || this, this.set = y || G0, this.pr = _ || 0, this._next = r, r && (r._prev = this);
  }
  var a = h.prototype;
  return a.modifier = function(i, c, s) {
    this.mSet = this.mSet || this.set, this.set = fS, this.m = i, this.mt = s, this.tween = c;
  }, h;
})();
Wl(q0 + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(h) {
  return H0[h] = 1;
});
Mn.TweenMax = Mn.TweenLite = Ke;
Mn.TimelineLite = Mn.TimelineMax = Jl;
Te = new Jl({
  sortChildren: !1,
  defaults: Fc,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
On.stringFilter = Hv;
var _u = [], Qs = {}, sS = [], Cp = 0, oS = 0, Wd = function(a) {
  return (Qs[a] || sS).map(function(r) {
    return r();
  });
}, ef = function() {
  var a = Date.now(), r = [];
  a - Cp > 2 && (Wd("matchMediaInit"), _u.forEach(function(i) {
    var c = i.queries, s = i.conditions, o, d, g, y;
    for (d in c)
      o = ha.matchMedia(c[d]).matches, o && (g = 1), o !== s[d] && (s[d] = o, y = 1);
    y && (i.revert(), g && r.push(i));
  }), Wd("matchMediaRevert"), r.forEach(function(i) {
    return i.onMatch(i, function(c) {
      return i.add(null, c);
    });
  }), Cp = a, Wd("matchMedia"));
}, Zv = /* @__PURE__ */ (function() {
  function h(r, i) {
    this.selector = i && h0(i), this.data = [], this._r = [], this.isReverted = !1, this.id = oS++, r && this.add(r);
  }
  var a = h.prototype;
  return a.add = function(i, c, s) {
    Ne(i) && (s = c, c = i, i = Ne);
    var o = this, d = function() {
      var y = ye, _ = o.selector, v;
      return y && y !== o && y.data.push(o), s && (o.selector = h0(s)), ye = o, v = c.apply(o, arguments), Ne(v) && o._r.push(v), ye = y, o.selector = _, o.isReverted = !1, v;
    };
    return o.last = d, i === Ne ? d(o, function(g) {
      return o.add(null, g);
    }) : i ? o[i] = d : d;
  }, a.ignore = function(i) {
    var c = ye;
    ye = null, i(this), ye = c;
  }, a.getTweens = function() {
    var i = [];
    return this.data.forEach(function(c) {
      return c instanceof h ? i.push.apply(i, c.getTweens()) : c instanceof Ke && !(c.parent && c.parent.data === "nested") && i.push(c);
    }), i;
  }, a.clear = function() {
    this._r.length = this.data.length = 0;
  }, a.kill = function(i, c) {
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
        y = s.data[g], y instanceof Jl ? y.data !== "nested" && (y.scrollTrigger && y.scrollTrigger.revert(), y.kill()) : !(y instanceof Ke) && y.revert && y.revert(i);
      s._r.forEach(function(_) {
        return _(i, s);
      }), s.isReverted = !0;
    })() : this.data.forEach(function(d) {
      return d.kill && d.kill();
    }), this.clear(), c) {
      for (var o = _u.length; o--; )
        _u[o].id === this.id && _u.splice(o, 1);
      this._mqs && this._mqs.forEach(function(d) {
        return d.removeListener ? d.removeListener(ef) : d.removeEventListener("change", ef);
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
  return a.add = function(i, c, s) {
    va(i) || (i = {
      matches: i
    });
    var o = new Zv(0, s || this.scope), d = o.conditions = {}, g, y, _;
    ye && !o.selector && (o.selector = ye.selector), this.contexts.push(o), c = o.add("onMatch", c), o.queries = i;
    for (y in i)
      y === "all" ? _ = 1 : (g = ha.matchMedia(i[y]), g && (_u.indexOf(o) < 0 && _u.push(o), (d[y] = g.matches) && (_ = 1), g.addListener ? g.addListener(ef) : g.addEventListener("change", ef), (o._mqs || (o._mqs = [])).push(g)));
    return _ && c(o, function(v) {
      return o.add(null, v);
    }), this;
  }, a.revert = function(i) {
    this.kill(i || {});
  }, a.kill = function(i) {
    this.contexts.forEach(function(c) {
      return c.kill(i, !0);
    });
  }, h;
})(), io = {
  registerPlugin: function() {
    for (var a = arguments.length, r = new Array(a), i = 0; i < a; i++)
      r[i] = arguments[i];
    r.forEach(function(c) {
      return Rv(c);
    });
  },
  timeline: function(a) {
    return new Jl(a);
  },
  getTweensOf: function(a, r) {
    return Te.getTweensOf(a, r);
  },
  getProperty: function(a, r, i, c) {
    ul(a) && (a = Xn(a)[0]);
    var s = du(a || {}).get, o = i ? yv : vv;
    return i === "native" && (i = ""), a && (r ? o((yn[r] && yn[r].get || s)(a, r, i, c)) : function(d, g, y) {
      return o((yn[d] && yn[d].get || s)(a, d, g, y));
    });
  },
  quickSetter: function(a, r, i) {
    if (a = Xn(a), a.length > 1) {
      var c = a.map(function(_) {
        return tn.quickSetter(_, r, i);
      }), s = c.length;
      return function(_) {
        for (var v = s; v--; )
          c[v](_);
      };
    }
    a = a[0] || {};
    var o = yn[r], d = du(a), g = d.harness && (d.harness.aliases || {})[r] || r, y = o ? function(_) {
      var v = new o();
      Er._pt = 0, v.init(a, i ? _ + i : _, Er, 0, [a]), v.render(1, v), Er._pt && j0(1, Er);
    } : d.set(a, g);
    return o ? y : function(_) {
      return y(a, g, i ? _ + i : _, d, 1);
    };
  },
  quickTo: function(a, r, i) {
    var c, s = tn.to(a, zn((c = {}, c[r] = "+=0.1", c.paused = !0, c.stagger = 0, c), i || {})), o = function(g, y, _) {
      return s.resetTo(r, g, y, _);
    };
    return o.tween = s, o;
  },
  isTweening: function(a) {
    return Te.getTweensOf(a, !0).length > 0;
  },
  defaults: function(a) {
    return a && a.ease && (a.ease = gu(a.ease, Fc.ease)), Tp(Fc, a || {});
  },
  config: function(a) {
    return Tp(On, a || {});
  },
  registerEffect: function(a) {
    var r = a.name, i = a.effect, c = a.plugins, s = a.defaults, o = a.extendTimeline;
    (c || "").split(",").forEach(function(d) {
      return d && !yn[d] && !Mn[d] && $c(r + " effect requires " + d + " plugin.");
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
    var i = new Jl(a), c, s;
    for (i.smoothChildTiming = $l(a.smoothChildTiming), Te.remove(i), i._dp = 0, i._time = i._tTime = Te._time, c = Te._first; c; )
      s = c._next, (r || !(!c._dur && c instanceof Ke && c.vars.onComplete === c._targets[0])) && ma(i, c, c._start - c._delay), c = s;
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
      var r = a.conditions, i, c;
      for (c in r)
        r[c] && (r[c] = !1, i = 1);
      i && a.revert();
    }) || ef();
  },
  addEventListener: function(a, r) {
    var i = Qs[a] || (Qs[a] = []);
    ~i.indexOf(r) || i.push(r);
  },
  removeEventListener: function(a, r) {
    var i = Qs[a], c = i && i.indexOf(r);
    c >= 0 && i.splice(c, 1);
  },
  utils: {
    wrap: jb,
    wrapYoyo: Zb,
    distribute: zv,
    random: Cv,
    snap: xv,
    normalize: Vb,
    getUnit: Sl,
    clamp: Bb,
    splitColor: Uv,
    toArray: Xn,
    selector: h0,
    mapRange: Nv,
    pipe: Xb,
    unitize: Gb,
    interpolate: Qb,
    shuffle: Mv
  },
  install: dv,
  effects: Kd,
  ticker: bn,
  updateRoot: Jl.updateRoot,
  plugins: yn,
  globalTimeline: Te,
  core: {
    PropTween: Pl,
    globals: mv,
    Tween: Ke,
    Timeline: Jl,
    Animation: tf,
    getCache: du,
    _removeLinkedListItem: ho,
    reverting: function() {
      return _l;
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
  return io[h] = Ke[h];
});
bn.add(Jl.updateRoot);
Er = io.to({}, {
  duration: 0
});
var dS = function(a, r) {
  for (var i = a._pt; i && i.p !== r && i.op !== r && i.fp !== r; )
    i = i._next;
  return i;
}, mS = function(a, r) {
  var i = a._targets, c, s, o;
  for (c in r)
    for (s = i.length; s--; )
      o = a._ptLookup[s][c], o && (o = o.d) && (o._pt && (o = dS(o, c)), o && o.modifier && o.modifier(r[c], a, i[s], c));
}, Pd = function(a, r) {
  return {
    name: a,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(c, s, o) {
      o._onInit = function(d) {
        var g, y;
        if (ul(s) && (g = {}, Wl(s, function(_) {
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
  init: function(a, r, i, c, s) {
    var o, d, g;
    this.tween = i;
    for (o in r)
      g = a.getAttribute(o) || "", d = this.add(a, "setAttribute", (g || 0) + "", r[o], c, s, 0, 0, o), d.op = o, d.b = g, this._props.push(o);
  },
  render: function(a, r) {
    for (var i = r._pt; i; )
      _l ? i.set(i.t, i.p, i.b, i) : i.r(a, i.d), i = i._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(a, r) {
    for (var i = r.length; i--; )
      this.add(a, i, a[i] || 0, r[i], 0, 0, 0, 0, 0, 1);
  }
}, Pd("roundProps", d0), Pd("modifiers"), Pd("snap", xv)) || io;
Ke.version = Jl.version = tn.version = "3.15.1";
hv = 1;
R0() && Ur();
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
}, Za = {}, cu = 180 / Math.PI, Mr = Math.PI / 180, dr = Math.atan2, Dp = 1e8, k0 = /([A-Z])/g, _S = /(left|right|width|margin|padding|x)/i, pS = /[\s,\(]\S/, ga = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, g0 = function(a, r) {
  return r.set(r.t, r.p, Math.round((r.s + r.c * a) * 1e4) / 1e4 + r.u, r);
}, vS = function(a, r) {
  return r.set(r.t, r.p, a === 1 ? r.e : Math.round((r.s + r.c * a) * 1e4) / 1e4 + r.u, r);
}, yS = function(a, r) {
  return r.set(r.t, r.p, a ? Math.round((r.s + r.c * a) * 1e4) / 1e4 + r.u : r.b, r);
}, ES = function(a, r) {
  return r.set(r.t, r.p, a === 1 ? r.e : a ? Math.round((r.s + r.c * a) * 1e4) / 1e4 + r.u : r.b, r);
}, bS = function(a, r) {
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
}, zS = function(a, r, i, c, s) {
  var o = a._gsap;
  o.scaleX = o.scaleY = i, o.renderTransform(s, o);
}, xS = function(a, r, i, c, s) {
  var o = a._gsap;
  o[r] = i, o.renderTransform(s, o);
}, Oe = "transform", Il = Oe + "Origin", CS = function h(a, r) {
  var i = this, c = this.target, s = c.style, o = c._gsap;
  if (a in Za && s) {
    if (this.tfm = this.tfm || {}, a !== "transform")
      a = ga[a] || a, ~a.indexOf(",") ? a.split(",").forEach(function(d) {
        return i.tfm[d] = La(c, d);
      }) : this.tfm[a] = o.x ? o[a] : La(c, a), a === Il && (this.tfm.zOrigin = o.zOrigin);
    else
      return ga.transform.split(",").forEach(function(d) {
        return h.call(i, d, r);
      });
    if (this.props.indexOf(Oe) >= 0)
      return;
    o.svg && (this.svgo = c.getAttribute("data-svg-origin"), this.props.push(Il, r, "")), a = Oe;
  }
  (s || r) && this.props.push(a, r, s[a]);
}, Kv = function(a) {
  a.translate && (a.removeProperty("translate"), a.removeProperty("scale"), a.removeProperty("rotate"));
}, AS = function() {
  var a = this.props, r = this.target, i = r.style, c = r._gsap, s, o;
  for (s = 0; s < a.length; s += 3)
    a[s + 1] ? a[s + 1] === 2 ? r[a[s]](a[s + 2]) : r[a[s]] = a[s + 2] : a[s + 2] ? i[a[s]] = a[s + 2] : i.removeProperty(a[s].substr(0, 2) === "--" ? a[s] : a[s].replace(k0, "-$1").toLowerCase());
  if (this.tfm) {
    for (o in this.tfm)
      c[o] = this.tfm[o];
    c.svg && (c.renderTransform(), r.setAttribute("data-svg-origin", this.svgo || "")), s = Q0(), (!s || !s.isStart) && !i[Oe] && (Kv(i), c.zOrigin && i[Il] && (i[Il] += " " + c.zOrigin + "px", c.zOrigin = 0, c.renderTransform()), c.uncache = 1);
  }
}, Jv = function(a, r) {
  var i = {
    target: a,
    props: [],
    revert: AS,
    save: CS
  };
  return a._gsap || tn.core.getCache(a), r && a.style && a.nodeType && r.split(",").forEach(function(c) {
    return i.save(c);
  }), i;
}, Fv, _0 = function(a, r) {
  var i = Si.createElementNS ? Si.createElementNS((r || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), a) : Si.createElement(a);
  return i && i.style ? i : Si.createElement(a);
}, Tn = function h(a, r, i) {
  var c = getComputedStyle(a);
  return c[r] || c.getPropertyValue(r.replace(k0, "-$1").toLowerCase()) || c.getPropertyValue(r) || !i && h(a, wr(r) || r, 1) || "";
}, Rp = "O,Moz,ms,Ms,Webkit".split(","), wr = function(a, r, i) {
  var c = r || ou, s = c.style, o = 5;
  if (a in s && !i)
    return a;
  for (a = a.charAt(0).toUpperCase() + a.substr(1); o-- && !(Rp[o] + a in s); )
    ;
  return o < 0 ? null : (o === 3 ? "ms" : o >= 0 ? Rp[o] : "") + a;
}, p0 = function() {
  gS() && window.document && (Ap = window, Si = Ap.document, Or = Si.documentElement, ou = _0("div") || {
    style: {}
  }, _0("div"), Oe = wr(Oe), Il = Oe + "Origin", ou.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", Fv = !!wr("perspective"), Q0 = tn.core.reverting, Z0 = 1);
}, Up = function(a) {
  var r = a.ownerSVGElement, i = _0("svg", r && r.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), c = a.cloneNode(!0), s;
  c.style.display = "block", i.appendChild(c), Or.appendChild(i);
  try {
    s = c.getBBox();
  } catch {
  }
  return i.removeChild(c), Or.removeChild(i), s;
}, wp = function(a, r) {
  for (var i = r.length; i--; )
    if (a.hasAttribute(r[i]))
      return a.getAttribute(r[i]);
}, $v = function(a) {
  var r, i;
  try {
    r = a.getBBox();
  } catch {
    r = Up(a), i = 1;
  }
  return r && (r.width || r.height) || i || (r = Up(a)), r && !r.width && !r.x && !r.y ? {
    x: +wp(a, ["x", "cx", "x1"]) || 0,
    y: +wp(a, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : r;
}, Wv = function(a) {
  return !!(a.getCTM && (!a.parentNode || a.ownerSVGElement) && $v(a));
}, Ri = function(a, r) {
  if (r) {
    var i = a.style, c;
    r in Za && r !== Il && (r = Oe), i.removeProperty ? (c = r.substr(0, 2), (c === "ms" || r.substr(0, 6) === "webkit") && (r = "-" + r), i.removeProperty(c === "--" ? r : r.replace(k0, "-$1").toLowerCase())) : i.removeAttribute(r);
  }
}, Ti = function(a, r, i, c, s, o) {
  var d = new Pl(a._pt, r, i, 0, 1, o ? kv : Qv);
  return a._pt = d, d.b = c, d.e = s, a._props.push(i), d;
}, Hp = {
  deg: 1,
  rad: 1,
  turn: 1
}, NS = {
  grid: 1,
  flex: 1
}, Ui = function h(a, r, i, c) {
  var s = parseFloat(i) || 0, o = (i + "").trim().substr((s + "").length) || "px", d = ou.style, g = _S.test(r), y = a.tagName.toLowerCase() === "svg", _ = (y ? "client" : "offset") + (g ? "Width" : "Height"), v = 100, b = c === "px", S = c === "%", x, T, R, X;
  if (c === o || !s || Hp[c] || Hp[o])
    return s;
  if (o !== "px" && !b && (s = h(a, r, i, "px")), X = a.getCTM && Wv(a), (S || o === "%") && (Za[r] || ~r.indexOf("adius")))
    return x = X ? a.getBBox()[g ? "width" : "height"] : a[_], we(S ? s / x * v : s / 100 * x);
  if (d[g ? "width" : "height"] = v + (b ? o : c), T = c !== "rem" && ~r.indexOf("adius") || c === "em" && a.appendChild && !y ? a : a.parentNode, X && (T = (a.ownerSVGElement || {}).parentNode), (!T || T === Si || !T.appendChild) && (T = Si.body), R = T._gsap, R && S && R.width && g && R.time === bn.time && !R.uncache)
    return we(s / R.width * v);
  if (S && (r === "height" || r === "width")) {
    var L = a.style[r];
    a.style[r] = v + c, x = a[_], L ? a.style[r] = L : Ri(a, r);
  } else
    (S || o === "%") && !NS[Tn(T, "display")] && (d.position = Tn(a, "position")), T === a && (d.position = "static"), T.appendChild(ou), x = ou[_], T.removeChild(ou), d.position = "absolute";
  return g && S && (R = du(T), R.time = bn.time, R.width = T[_]), we(b ? x * s / v : x && s ? v / x * s : 0);
}, La = function(a, r, i, c) {
  var s;
  return Z0 || p0(), r in ga && r !== "transform" && (r = ga[r], ~r.indexOf(",") && (r = r.split(",")[0])), Za[r] && r !== "transform" ? (s = nf(a, c), s = r !== "transformOrigin" ? s[r] : s.svg ? s.origin : ro(Tn(a, Il)) + " " + s.zOrigin + "px") : (s = a.style[r], (!s || s === "auto" || c || ~(s + "").indexOf("calc(")) && (s = uo[r] && uo[r](a, r, i) || Tn(a, r) || _v(a, r) || (r === "opacity" ? 1 : 0))), i && !~(s + "").trim().indexOf(" ") ? Ui(a, r, s, i) + i : s;
}, DS = function(a, r, i, c) {
  if (!i || i === "none") {
    var s = wr(r, a, 1), o = s && Tn(a, s, 1);
    o && o !== i ? (r = s, i = o) : r === "borderColor" && (i = Tn(a, "borderTopColor"));
  }
  var d = new Pl(this._pt, a.style, r, 0, 1, Vv), g = 0, y = 0, _, v, b, S, x, T, R, X, L, Z, B, G;
  if (d.b = i, d.e = c, i += "", c += "", c.substring(0, 6) === "var(--" && (c = Tn(a, c.substring(4, c.indexOf(")")))), c === "auto" && (T = a.style[r], a.style[r] = c, c = Tn(a, r) || c, T ? a.style[r] = T : Ri(a, r)), _ = [i, c], Hv(_), i = _[0], c = _[1], b = i.match(yr) || [], G = c.match(yr) || [], G.length) {
    for (; v = yr.exec(c); )
      R = v[0], L = c.substring(g, v.index), x ? x = (x + 1) % 5 : (L.substr(-5) === "rgba(" || L.substr(-5) === "hsla(") && (x = 1), R !== (T = b[y++] || "") && (S = parseFloat(T) || 0, B = T.substr((S + "").length), R.charAt(1) === "=" && (R = Tr(S, R) + B), X = parseFloat(R), Z = R.substr((X + "").length), g = yr.lastIndex - Z.length, Z || (Z = Z || On.units[r] || B, g === c.length && (c += Z, d.e += Z)), B !== Z && (S = Ui(a, r, T, Z) || 0), d._pt = {
        _next: d._pt,
        p: L || y === 1 ? L : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: S,
        c: X - S,
        m: x && x < 4 || r === "zIndex" ? Math.round : 0
      });
    d.c = g < c.length ? c.substring(g, c.length) : "";
  } else
    d.r = r === "display" && c === "none" ? kv : Qv;
  return ov.test(c) && (d.e = 0), this._pt = d, d;
}, qp = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, RS = function(a) {
  var r = a.split(" "), i = r[0], c = r[1] || "50%";
  return (i === "top" || i === "bottom" || c === "left" || c === "right") && (a = i, i = c, c = a), r[0] = qp[i] || i, r[1] = qp[c] || c, r.join(" ");
}, US = function(a, r) {
  if (r.tween && r.tween._time === r.tween._dur) {
    var i = r.t, c = i.style, s = r.u, o = i._gsap, d, g, y;
    if (s === "all" || s === !0)
      c.cssText = "", g = 1;
    else
      for (s = s.split(","), y = s.length; --y > -1; )
        d = s[y], Za[d] && (g = 1, d = d === "transformOrigin" ? Il : Oe), Ri(i, d);
    g && (Ri(i, Oe), o && (o.svg && i.removeAttribute("transform"), c.scale = c.rotate = c.translate = "none", nf(i, 1), o.uncache = 1, Kv(c)));
  }
}, uo = {
  clearProps: function(a, r, i, c, s) {
    if (s.data !== "isFromStart") {
      var o = a._pt = new Pl(a._pt, r, i, 0, 0, US);
      return o.u = c, o.pr = -10, o.tween = s, a._props.push(i), 1;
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
}, lf = [1, 0, 0, 1, 0, 0], Pv = {}, Iv = function(a) {
  return a === "matrix(1, 0, 0, 1, 0, 0)" || a === "none" || !a;
}, Yp = function(a) {
  var r = Tn(a, Oe);
  return Iv(r) ? lf : r.substr(7).match(sv).map(we);
}, K0 = function(a, r) {
  var i = a._gsap || du(a), c = a.style, s = Yp(a), o, d, g, y;
  return i.svg && a.getAttribute("transform") ? (g = a.transform.baseVal.consolidate().matrix, s = [g.a, g.b, g.c, g.d, g.e, g.f], s.join(",") === "1,0,0,1,0,0" ? lf : s) : (s === lf && !a.offsetParent && a !== Or && !i.svg && (g = c.display, c.display = "block", o = a.parentNode, (!o || !a.offsetParent && !a.getBoundingClientRect().width) && (y = 1, d = a.nextElementSibling, Or.appendChild(a)), s = Yp(a), g ? c.display = g : Ri(a, "display"), y && (d ? o.insertBefore(a, d) : o ? o.appendChild(a) : Or.removeChild(a))), r && s.length > 6 ? [s[0], s[1], s[4], s[5], s[12], s[13]] : s);
}, v0 = function(a, r, i, c, s, o) {
  var d = a._gsap, g = s || K0(a, !0), y = d.xOrigin || 0, _ = d.yOrigin || 0, v = d.xOffset || 0, b = d.yOffset || 0, S = g[0], x = g[1], T = g[2], R = g[3], X = g[4], L = g[5], Z = r.split(" "), B = parseFloat(Z[0]) || 0, G = parseFloat(Z[1]) || 0, W, w, Q, F;
  i ? g !== lf && (w = S * R - x * T) && (Q = B * (R / w) + G * (-T / w) + (T * L - R * X) / w, F = B * (-x / w) + G * (S / w) - (S * L - x * X) / w, B = Q, G = F) : (W = $v(a), B = W.x + (~Z[0].indexOf("%") ? B / 100 * W.width : B), G = W.y + (~(Z[1] || Z[0]).indexOf("%") ? G / 100 * W.height : G)), c || c !== !1 && d.smooth ? (X = B - y, L = G - _, d.xOffset = v + (X * S + L * T) - X, d.yOffset = b + (X * x + L * R) - L) : d.xOffset = d.yOffset = 0, d.xOrigin = B, d.yOrigin = G, d.smooth = !!c, d.origin = r, d.originIsAbsolute = !!i, a.style[Il] = "0px 0px", o && (Ti(o, d, "xOrigin", y, B), Ti(o, d, "yOrigin", _, G), Ti(o, d, "xOffset", v, d.xOffset), Ti(o, d, "yOffset", b, d.yOffset)), a.setAttribute("data-svg-origin", B + " " + G);
}, nf = function(a, r) {
  var i = a._gsap || new Yv(a);
  if ("x" in i && !r && !i.uncache)
    return i;
  var c = a.style, s = i.scaleX < 0, o = "px", d = "deg", g = getComputedStyle(a), y = Tn(a, Il) || "0", _, v, b, S, x, T, R, X, L, Z, B, G, W, w, Q, F, K, dt, I, zt, _t, mt, J, $, tt, ot, C, Lt, de, Je, M, k;
  return _ = v = b = T = R = X = L = Z = B = 0, S = x = 1, i.svg = !!(a.getCTM && Wv(a)), g.translate && ((g.translate !== "none" || g.scale !== "none" || g.rotate !== "none") && (c[Oe] = (g.translate !== "none" ? "translate3d(" + (g.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (g.rotate !== "none" ? "rotate(" + g.rotate + ") " : "") + (g.scale !== "none" ? "scale(" + g.scale.split(" ").join(",") + ") " : "") + (g[Oe] !== "none" ? g[Oe] : "")), c.scale = c.rotate = c.translate = "none"), w = K0(a, i.svg), i.svg && (i.uncache ? (tt = a.getBBox(), y = i.xOrigin - tt.x + "px " + (i.yOrigin - tt.y) + "px", $ = "") : $ = !r && a.getAttribute("data-svg-origin"), v0(a, $ || y, !!$ || i.originIsAbsolute, i.smooth !== !1, w)), G = i.xOrigin || 0, W = i.yOrigin || 0, w !== lf && (dt = w[0], I = w[1], zt = w[2], _t = w[3], _ = mt = w[4], v = J = w[5], w.length === 6 ? (S = Math.sqrt(dt * dt + I * I), x = Math.sqrt(_t * _t + zt * zt), T = dt || I ? dr(I, dt) * cu : 0, L = zt || _t ? dr(zt, _t) * cu + T : 0, L && (x *= Math.abs(Math.cos(L * Mr))), i.svg && (_ -= G - (G * dt + W * zt), v -= W - (G * I + W * _t))) : (k = w[6], Je = w[7], C = w[8], Lt = w[9], de = w[10], M = w[11], _ = w[12], v = w[13], b = w[14], Q = dr(k, de), R = Q * cu, Q && (F = Math.cos(-Q), K = Math.sin(-Q), $ = mt * F + C * K, tt = J * F + Lt * K, ot = k * F + de * K, C = mt * -K + C * F, Lt = J * -K + Lt * F, de = k * -K + de * F, M = Je * -K + M * F, mt = $, J = tt, k = ot), Q = dr(-zt, de), X = Q * cu, Q && (F = Math.cos(-Q), K = Math.sin(-Q), $ = dt * F - C * K, tt = I * F - Lt * K, ot = zt * F - de * K, M = _t * K + M * F, dt = $, I = tt, zt = ot), Q = dr(I, dt), T = Q * cu, Q && (F = Math.cos(Q), K = Math.sin(Q), $ = dt * F + I * K, tt = mt * F + J * K, I = I * F - dt * K, J = J * F - mt * K, dt = $, mt = tt), R && Math.abs(R) + Math.abs(T) > 359.9 && (R = T = 0, X = 180 - X), S = we(Math.sqrt(dt * dt + I * I + zt * zt)), x = we(Math.sqrt(J * J + k * k)), Q = dr(mt, J), L = Math.abs(Q) > 2e-4 ? Q * cu : 0, B = M ? 1 / (M < 0 ? -M : M) : 0), i.svg && ($ = a.getAttribute("transform"), i.forceCSS = a.setAttribute("transform", "") || !Iv(Tn(a, Oe)), $ && a.setAttribute("transform", $))), Math.abs(L) > 90 && Math.abs(L) < 270 && (s ? (S *= -1, L += T <= 0 ? 180 : -180, T += T <= 0 ? 180 : -180) : (x *= -1, L += L <= 0 ? 180 : -180)), r = r || i.uncache, i.x = _ - ((i.xPercent = _ && (!r && i.xPercent || (Math.round(a.offsetWidth / 2) === Math.round(-_) ? -50 : 0))) ? a.offsetWidth * i.xPercent / 100 : 0) + o, i.y = v - ((i.yPercent = v && (!r && i.yPercent || (Math.round(a.offsetHeight / 2) === Math.round(-v) ? -50 : 0))) ? a.offsetHeight * i.yPercent / 100 : 0) + o, i.z = b + o, i.scaleX = we(S), i.scaleY = we(x), i.rotation = we(T) + d, i.rotationX = we(R) + d, i.rotationY = we(X) + d, i.skewX = L + d, i.skewY = Z + d, i.transformPerspective = B + o, (i.zOrigin = parseFloat(y.split(" ")[2]) || !r && i.zOrigin || 0) && (c[Il] = ro(y)), i.xOffset = i.yOffset = 0, i.force3D = On.force3D, i.renderTransform = i.svg ? HS : Fv ? ty : wS, i.uncache = 0, i;
}, ro = function(a) {
  return (a = a.split(" "))[0] + " " + a[1];
}, Id = function(a, r, i) {
  var c = Sl(r);
  return we(parseFloat(r) + parseFloat(Ui(a, "x", i + "px", c))) + c;
}, wS = function(a, r) {
  r.z = "0px", r.rotationY = r.rotationX = "0deg", r.force3D = 0, ty(a, r);
}, uu = "0deg", xc = "0px", ru = ") ", ty = function(a, r) {
  var i = r || this, c = i.xPercent, s = i.yPercent, o = i.x, d = i.y, g = i.z, y = i.rotation, _ = i.rotationY, v = i.rotationX, b = i.skewX, S = i.skewY, x = i.scaleX, T = i.scaleY, R = i.transformPerspective, X = i.force3D, L = i.target, Z = i.zOrigin, B = "", G = X === "auto" && a && a !== 1 || X === !0;
  if (Z && (v !== uu || _ !== uu)) {
    var W = parseFloat(_) * Mr, w = Math.sin(W), Q = Math.cos(W), F;
    W = parseFloat(v) * Mr, F = Math.cos(W), o = Id(L, o, w * F * -Z), d = Id(L, d, -Math.sin(W) * -Z), g = Id(L, g, Q * F * -Z + Z);
  }
  R !== xc && (B += "perspective(" + R + ru), (c || s) && (B += "translate(" + c + "%, " + s + "%) "), (G || o !== xc || d !== xc || g !== xc) && (B += g !== xc || G ? "translate3d(" + o + ", " + d + ", " + g + ") " : "translate(" + o + ", " + d + ru), y !== uu && (B += "rotate(" + y + ru), _ !== uu && (B += "rotateY(" + _ + ru), v !== uu && (B += "rotateX(" + v + ru), (b !== uu || S !== uu) && (B += "skew(" + b + ", " + S + ru), (x !== 1 || T !== 1) && (B += "scale(" + x + ", " + T + ru), L.style[Oe] = B || "translate(0, 0)";
}, HS = function(a, r) {
  var i = r || this, c = i.xPercent, s = i.yPercent, o = i.x, d = i.y, g = i.rotation, y = i.skewX, _ = i.skewY, v = i.scaleX, b = i.scaleY, S = i.target, x = i.xOrigin, T = i.yOrigin, R = i.xOffset, X = i.yOffset, L = i.forceCSS, Z = parseFloat(o), B = parseFloat(d), G, W, w, Q, F;
  g = parseFloat(g), y = parseFloat(y), _ = parseFloat(_), _ && (_ = parseFloat(_), y += _, g += _), g || y ? (g *= Mr, y *= Mr, G = Math.cos(g) * v, W = Math.sin(g) * v, w = Math.sin(g - y) * -b, Q = Math.cos(g - y) * b, y && (_ *= Mr, F = Math.tan(y - _), F = Math.sqrt(1 + F * F), w *= F, Q *= F, _ && (F = Math.tan(_), F = Math.sqrt(1 + F * F), G *= F, W *= F)), G = we(G), W = we(W), w = we(w), Q = we(Q)) : (G = v, Q = b, W = w = 0), (Z && !~(o + "").indexOf("px") || B && !~(d + "").indexOf("px")) && (Z = Ui(S, "x", o, "px"), B = Ui(S, "y", d, "px")), (x || T || R || X) && (Z = we(Z + x - (x * G + T * w) + R), B = we(B + T - (x * W + T * Q) + X)), (c || s) && (F = S.getBBox(), Z = we(Z + c / 100 * F.width), B = we(B + s / 100 * F.height)), F = "matrix(" + G + "," + W + "," + w + "," + Q + "," + Z + "," + B + ")", S.setAttribute("transform", F), L && (S.style[Oe] = F);
}, qS = function(a, r, i, c, s) {
  var o = 360, d = ul(s), g = parseFloat(s) * (d && ~s.indexOf("rad") ? cu : 1), y = g - c, _ = c + y + "deg", v, b;
  return d && (v = s.split("_")[1], v === "short" && (y %= o, y !== y % (o / 2) && (y += y < 0 ? o : -o)), v === "cw" && y < 0 ? y = (y + o * Dp) % o - ~~(y / o) * o : v === "ccw" && y > 0 && (y = (y - o * Dp) % o - ~~(y / o) * o)), a._pt = b = new Pl(a._pt, r, i, c, y, vS), b.e = _, b.u = "deg", a._props.push(i), b;
}, Bp = function(a, r) {
  for (var i in r)
    a[i] = r[i];
  return a;
}, YS = function(a, r, i) {
  var c = Bp({}, i._gsap), s = "perspective,force3D,transformOrigin,svgOrigin", o = i.style, d, g, y, _, v, b, S, x;
  c.svg ? (y = i.getAttribute("transform"), i.setAttribute("transform", ""), o[Oe] = r, d = nf(i, 1), Ri(i, Oe), i.setAttribute("transform", y)) : (y = getComputedStyle(i)[Oe], o[Oe] = r, d = nf(i, 1), o[Oe] = y);
  for (g in Za)
    y = c[g], _ = d[g], y !== _ && s.indexOf(g) < 0 && (S = Sl(y), x = Sl(_), v = S !== x ? Ui(i, g, y, x) : parseFloat(y), b = parseFloat(_), a._pt = new Pl(a._pt, d, g, v, b - v, g0), a._pt.u = x || 0, a._props.push(g));
  Bp(d, c);
};
Wl("padding,margin,Width,Radius", function(h, a) {
  var r = "Top", i = "Right", c = "Bottom", s = "Left", o = (a < 3 ? [r, i, c, s] : [r + s, r + i, c + i, c + s]).map(function(d) {
    return a < 2 ? h + d : "border" + d + h;
  });
  uo[a > 1 ? "border" + h : h] = function(d, g, y, _, v) {
    var b, S;
    if (arguments.length < 4)
      return b = o.map(function(x) {
        return La(d, x, y);
      }), S = b.join(" "), S.split(b[0]).length === 5 ? b[0] : S;
    b = (_ + "").split(" "), S = {}, o.forEach(function(x, T) {
      return S[x] = b[T] = b[T] || b[(T - 1) / 2 | 0];
    }), d.init(g, S, v);
  };
});
var ey = {
  name: "css",
  register: p0,
  targetTest: function(a) {
    return a.style && a.nodeType;
  },
  init: function(a, r, i, c, s) {
    var o = this._props, d = a.style, g = i.vars.startAt, y, _, v, b, S, x, T, R, X, L, Z, B, G, W, w, Q, F;
    Z0 || p0(), this.styles = this.styles || Jv(a), Q = this.styles.props, this.tween = i;
    for (T in r)
      if (T !== "autoRound" && (_ = r[T], !(yn[T] && Bv(T, r, i, c, a, s)))) {
        if (S = typeof _, x = uo[T], S === "function" && (_ = _.call(i, c, a, s), S = typeof _), S === "string" && ~_.indexOf("random(") && (_ = Pc(_)), x)
          x(this, a, T, _, i) && (w = 1);
        else if (T.substr(0, 2) === "--")
          y = (getComputedStyle(a).getPropertyValue(T) + "").trim(), _ += "", Ci.lastIndex = 0, Ci.test(y) || (R = Sl(y), X = Sl(_), X ? R !== X && (y = Ui(a, T, y, X) + X) : R && (_ += R)), this.add(d, "setProperty", y, _, c, s, 0, 0, T), o.push(T), Q.push(T, 0, d[T]);
        else if (S !== "undefined") {
          if (g && T in g ? (y = typeof g[T] == "function" ? g[T].call(i, c, a, s) : g[T], ul(y) && ~y.indexOf("random(") && (y = Pc(y)), Sl(y + "") || y === "auto" || (y += On.units[T] || Sl(La(a, T)) || ""), (y + "").charAt(1) === "=" && (y = La(a, T))) : y = La(a, T), b = parseFloat(y), L = S === "string" && _.charAt(1) === "=" && _.substr(0, 2), L && (_ = _.substr(2)), v = parseFloat(_), T in ga && (T === "autoAlpha" && (b === 1 && La(a, "visibility") === "hidden" && v && (b = 0), Q.push("visibility", 0, d.visibility), Ti(this, d, "visibility", b ? "inherit" : "hidden", v ? "inherit" : "hidden", !v)), T !== "scale" && T !== "transform" && (T = ga[T], ~T.indexOf(",") && (T = T.split(",")[0]))), Z = T in Za, Z) {
            if (this.styles.save(T), F = _, S === "string" && _.substring(0, 6) === "var(--") {
              if (_ = Tn(a, _.substring(4, _.indexOf(")"))), _.substring(0, 5) === "calc(") {
                var K = a.style.perspective;
                a.style.perspective = _, _ = Tn(a, "perspective"), K ? a.style.perspective = K : Ri(a, "perspective");
              }
              v = parseFloat(_);
            }
            if (B || (G = a._gsap, G.renderTransform && !r.parseTransform || nf(a, r.parseTransform), W = r.smoothOrigin !== !1 && G.smooth, B = this._pt = new Pl(this._pt, d, Oe, 0, 1, G.renderTransform, G, 0, -1), B.dep = 1), T === "scale")
              this._pt = new Pl(this._pt, G, "scaleY", G.scaleY, (L ? Tr(G.scaleY, L + v) : v) - G.scaleY || 0, g0), this._pt.u = 0, o.push("scaleY", T), T += "X";
            else if (T === "transformOrigin") {
              Q.push(Il, 0, d[Il]), _ = RS(_), G.svg ? v0(a, _, 0, W, 0, this) : (X = parseFloat(_.split(" ")[2]) || 0, X !== G.zOrigin && Ti(this, G, "zOrigin", G.zOrigin, X), Ti(this, d, T, ro(y), ro(_)));
              continue;
            } else if (T === "svgOrigin") {
              v0(a, _, 1, W, 0, this);
              continue;
            } else if (T in Pv) {
              qS(this, G, T, b, L ? Tr(b, L + _) : _);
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
          } else T in d || (T = wr(T) || T);
          if (Z || (v || v === 0) && (b || b === 0) && !pS.test(_) && T in d)
            R = (y + "").substr((b + "").length), v || (v = 0), X = Sl(_) || (T in On.units ? On.units[T] : R), R !== X && (b = Ui(a, T, y, X)), this._pt = new Pl(this._pt, Z ? G : d, T, b, (L ? Tr(b, L + v) : v) - b, !Z && (X === "px" || T === "zIndex") && r.autoRound !== !1 ? bS : g0), this._pt.u = X || 0, Z && F !== _ ? (this._pt.b = y, this._pt.e = F, this._pt.r = ES) : R !== X && X !== "%" && (this._pt.b = y, this._pt.r = yS);
          else if (T in d)
            DS.call(this, a, T, y, L ? L + _ : _);
          else if (T in a)
            this.add(a, T, y || a[T], L ? L + _ : _, c, s);
          else if (T !== "parseTransform") {
            w0(T, _);
            continue;
          }
          Z || (T in d ? Q.push(T, 0, d[T]) : typeof a[T] == "function" ? Q.push(T, 2, a[T]()) : Q.push(T, 1, y || a[T])), o.push(T);
        }
      }
    w && jv(this);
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
    var c = ga[r];
    return c && c.indexOf(",") < 0 && (r = c), r in Za && r !== Il && (a._gsap.x || La(a, "x")) ? i && Np === i ? r === "scale" ? MS : OS : (Np = i || {}) && (r === "scale" ? zS : xS) : a.style && !D0(a.style[r]) ? SS : ~r.indexOf("-") ? TS : V0(a, r);
  },
  core: {
    _removeProperty: Ri,
    _getMatrix: K0
  }
};
tn.utils.checkPrefix = wr;
tn.core.getStyleSaver = Jv;
(function(h, a, r, i) {
  var c = Wl(h + "," + a + "," + r, function(s) {
    Za[s] = 1;
  });
  Wl(a, function(s) {
    On.units[s] = "deg", Pv[s] = 1;
  }), ga[c[13]] = h + "," + a, Wl(i, function(s) {
    var o = s.split(":");
    ga[o[1]] = c[o[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
Wl("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(h) {
  On.units[h] = "px";
});
tn.registerPlugin(ey);
var Ei = tn.registerPlugin(ey) || tn;
Ei.core.Tween;
function BS(h, a) {
  for (var r = 0; r < a.length; r++) {
    var i = a[r];
    i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(h, i.key, i);
  }
}
function LS(h, a, r) {
  return a && BS(h.prototype, a), h;
}
var gl, ks, Fl, Oi, Mi, zr, ly, fu, xr, ny, Ga, Fn, ay, iy = function() {
  return gl || typeof window < "u" && (gl = window.gsap) && gl.registerPlugin && gl;
}, uy = 1, br = [], Yt = [], pa = [], Gc = Date.now, y0 = function(a, r) {
  return r;
}, XS = function() {
  var a = xr.core, r = a.bridge || {}, i = a._scrollers, c = a._proxies;
  i.push.apply(i, Yt), c.push.apply(c, pa), Yt = i, pa = c, y0 = function(o, d) {
    return r[o](d);
  };
}, Ai = function(a, r) {
  return ~pa.indexOf(a) && pa[pa.indexOf(a) + 1][r];
}, Vc = function(a) {
  return !!~ny.indexOf(a);
}, Nl = function(a, r, i, c, s) {
  return a.addEventListener(r, i, {
    passive: c !== !1,
    capture: !!s
  });
}, Al = function(a, r, i, c) {
  return a.removeEventListener(r, i, !!c);
}, Ds = "scrollLeft", Rs = "scrollTop", E0 = function() {
  return Ga && Ga.isPressed || Yt.cache++;
}, co = function(a, r) {
  var i = function c(s) {
    if (s || s === 0) {
      uy && Fl.history.scrollRestoration !== "manual" && (Fl.history.scrollRestoration = "manual");
      var o = Ga && Ga.isPressed;
      s = c.v = Math.round(s) || (Ga && Ga.iOS ? 1 : 0), a(s), c.cacheID = Yt.cache, o && y0("ss", s);
    } else (r || Yt.cache !== c.cacheID || y0("ref")) && (c.cacheID = Yt.cache, c.v = a());
    return c.v + c.offset;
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
  sc: co(function(h) {
    return arguments.length ? Fl.scrollTo(h, Ie.sc()) : Fl.pageXOffset || Oi[Ds] || Mi[Ds] || zr[Ds] || 0;
  })
}, Ie = {
  s: Rs,
  p: "top",
  p2: "Top",
  os: "bottom",
  os2: "Bottom",
  d: "height",
  d2: "Height",
  a: "y",
  op: wl,
  sc: co(function(h) {
    return arguments.length ? Fl.scrollTo(wl.sc(), h) : Fl.pageYOffset || Oi[Rs] || Mi[Rs] || zr[Rs] || 0;
  })
}, kl = function(a, r) {
  return (r && r._ctx && r._ctx.selector || gl.utils.toArray)(a)[0] || (typeof a == "string" && gl.config().nullTargetWarn !== !1 ? console.warn("Element not found:", a) : null);
}, GS = function(a, r) {
  for (var i = r.length; i--; )
    if (r[i] === a || r[i].contains(a))
      return !0;
  return !1;
}, wi = function(a, r) {
  var i = r.s, c = r.sc;
  Vc(a) && (a = Oi.scrollingElement || Mi);
  var s = Yt.indexOf(a), o = c === Ie.sc ? 1 : 2;
  !~s && (s = Yt.push(a) - 1), Yt[s + o] || Nl(a, "scroll", E0);
  var d = Yt[s + o], g = d || (Yt[s + o] = co(Ai(a, i), !0) || (Vc(a) ? c : co(function(y) {
    return arguments.length ? a[i] = y : a[i];
  })));
  return g.target = a, d || (g.smooth = gl.getProperty(a, "scrollBehavior") === "smooth"), g;
}, b0 = function(a, r, i) {
  var c = a, s = a, o = Gc(), d = o, g = r || 50, y = Math.max(500, g * 3), _ = function(x, T) {
    var R = Gc();
    T || R - o > g ? (s = c, c = x, d = o, o = R) : i ? c += x : c = s + (x - s) / (R - d) * (o - d);
  }, v = function() {
    s = c = i ? 0 : c, d = o = 0;
  }, b = function(x) {
    var T = d, R = s, X = Gc();
    return (x || x === 0) && x !== c && _(x), o === d || X - d > y ? 0 : (c + (i ? R : -R)) / ((i ? X : o) - T) * 1e3;
  };
  return {
    update: _,
    reset: v,
    getVelocity: b
  };
}, Cc = function(a, r) {
  return r && !a._gsapAllow && a.cancelable !== !1 && a.preventDefault(), a.changedTouches ? a.changedTouches[0] : a;
}, Lp = function(a) {
  var r = Math.max.apply(Math, a), i = Math.min.apply(Math, a);
  return Math.abs(r) >= Math.abs(i) ? r : i;
}, ry = function() {
  xr = gl.core.globals().ScrollTrigger, xr && xr.core && XS();
}, cy = function(a) {
  return gl = a || iy(), !ks && gl && typeof document < "u" && document.body && (Fl = window, Oi = document, Mi = Oi.documentElement, zr = Oi.body, ny = [Fl, Oi, Mi, zr], gl.utils.clamp, ay = gl.core.context || function() {
  }, fu = "onpointerenter" in zr ? "pointer" : "mouse", ly = He.isTouch = Fl.matchMedia && Fl.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in Fl || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0, Fn = He.eventTypes = ("ontouchstart" in Mi ? "touchstart,touchmove,touchcancel,touchend" : "onpointerdown" in Mi ? "pointerdown,pointermove,pointercancel,pointerup" : "mousedown,mousemove,mouseup,mouseup").split(","), setTimeout(function() {
    return uy = 0;
  }, 500), ks = 1), xr || ry(), ks;
};
wl.op = Ie;
Yt.cache = 0;
var He = /* @__PURE__ */ (function() {
  function h(r) {
    this.init(r);
  }
  var a = h.prototype;
  return a.init = function(i) {
    ks || cy(gl) || console.warn("Please gsap.registerPlugin(Observer)"), xr || ry();
    var c = i.tolerance, s = i.dragMinimum, o = i.type, d = i.target, g = i.lineHeight, y = i.debounce, _ = i.preventDefault, v = i.onStop, b = i.onStopDelay, S = i.ignore, x = i.wheelSpeed, T = i.event, R = i.onDragStart, X = i.onDragEnd, L = i.onDrag, Z = i.onPress, B = i.onRelease, G = i.onRight, W = i.onLeft, w = i.onUp, Q = i.onDown, F = i.onChangeX, K = i.onChangeY, dt = i.onChange, I = i.onToggleX, zt = i.onToggleY, _t = i.onHover, mt = i.onHoverEnd, J = i.onMove, $ = i.ignoreCheck, tt = i.isNormalizer, ot = i.onGestureStart, C = i.onGestureEnd, Lt = i.onWheel, de = i.onEnable, Je = i.onDisable, M = i.onClick, k = i.scrollSpeed, at = i.capture, lt = i.allowClicks, vt = i.lockAxis, yt = i.onLockAxis;
    this.target = d = kl(d) || Mi, this.vars = i, S && (S = gl.utils.toArray(S)), c = c || 1e-9, s = s || 0, x = x || 1, k = k || 1, o = o || "wheel,touch,pointer", y = y !== !1, g || (g = parseFloat(Fl.getComputedStyle(zr).lineHeight) || 22);
    var Nt, nt, ft, xt, me, De, _e, Y = this, Dt = 0, qe = 0, Hl = i.passive || !_ && i.passive !== !1, Kt = wi(d, wl), ql = wi(d, Ie), en = Kt(), Yl = ql(), Me = ~o.indexOf("touch") && !~o.indexOf("pointer") && Fn[0] === "pointerdown", ln = Vc(d), ge = d.ownerDocument || Oi, Bl = [0, 0, 0], Re = [0, 0, 0], nn = 0, ya = function() {
      return nn = Gc();
    }, ze = function(ct, Rt) {
      return (Y.event = ct) && S && GS(ct.target, S) || Rt && Me && ct.pointerType !== "touch" || $ && $(ct, Rt);
    }, qi = function() {
      Y._vx.reset(), Y._vy.reset(), nt.pause(), v && v(Y);
    }, an = function() {
      var ct = Y.deltaX = Lp(Bl), Rt = Y.deltaY = Lp(Re), P = Math.abs(ct) >= c, Tt = Math.abs(Rt) >= c;
      dt && (P || Tt) && dt(Y, ct, Rt, Bl, Re), P && (G && Y.deltaX > 0 && G(Y), W && Y.deltaX < 0 && W(Y), F && F(Y), I && Y.deltaX < 0 != Dt < 0 && I(Y), Dt = Y.deltaX, Bl[0] = Bl[1] = Bl[2] = 0), Tt && (Q && Y.deltaY > 0 && Q(Y), w && Y.deltaY < 0 && w(Y), K && K(Y), zt && Y.deltaY < 0 != qe < 0 && zt(Y), qe = Y.deltaY, Re[0] = Re[1] = Re[2] = 0), (xt || ft) && (J && J(Y), ft && (R && ft === 1 && R(Y), L && L(Y), ft = 0), xt = !1), De && !(De = !1) && yt && yt(Y), me && (Lt(Y), me = !1), Nt = 0;
    }, $n = function(ct, Rt, P) {
      Bl[P] += ct, Re[P] += Rt, Y._vx.update(ct), Y._vy.update(Rt), y ? Nt || (Nt = requestAnimationFrame(an)) : an();
    }, Wn = function(ct, Rt) {
      vt && !_e && (Y.axis = _e = Math.abs(ct) > Math.abs(Rt) ? "x" : "y", De = !0), _e !== "y" && (Bl[2] += ct, Y._vx.update(ct, !0)), _e !== "x" && (Re[2] += Rt, Y._vy.update(Rt, !0)), y ? Nt || (Nt = requestAnimationFrame(an)) : an();
    }, Pn = function(ct) {
      if (!ze(ct, 1)) {
        ct = Cc(ct, _);
        var Rt = ct.clientX, P = ct.clientY, Tt = Rt - Y.x, ht = P - Y.y, Ot = Y.isDragging;
        Y.x = Rt, Y.y = P, (Ot || (Tt || ht) && (Math.abs(Y.startX - Rt) >= s || Math.abs(Y.startY - P) >= s)) && (ft || (ft = Ot ? 2 : 1), Ot || (Y.isDragging = !0), Wn(Tt, ht));
      }
    }, Ea = Y.onPress = function(Et) {
      ze(Et, 1) || Et && Et.button || (Y.axis = _e = null, nt.pause(), Y.isPressed = !0, Et = Cc(Et), Dt = qe = 0, Y.startX = Y.x = Et.clientX, Y.startY = Y.y = Et.clientY, Y._vx.reset(), Y._vy.reset(), Nl(tt ? d : ge, Fn[1], Pn, Hl, !0), Y.deltaX = Y.deltaY = 0, Z && Z(Y));
    }, gt = Y.onRelease = function(Et) {
      if (!ze(Et, 1)) {
        Al(tt ? d : ge, Fn[1], Pn, !0);
        var ct = !isNaN(Y.y - Y.startY), Rt = Y.isDragging, P = Rt && (Math.abs(Y.x - Y.startX) > 3 || Math.abs(Y.y - Y.startY) > 3), Tt = Cc(Et);
        !P && ct && (Y._vx.reset(), Y._vy.reset(), _ && lt && gl.delayedCall(0.08, function() {
          if (Gc() - nn > 300 && !Et.defaultPrevented) {
            if (Et.target.click)
              Et.target.click();
            else if (ge.createEvent) {
              var ht = ge.createEvent("MouseEvents");
              ht.initMouseEvent("click", !0, !0, Fl, 1, Tt.screenX, Tt.screenY, Tt.clientX, Tt.clientY, !1, !1, !1, !1, 0, null), Et.target.dispatchEvent(ht);
            }
          }
        })), Y.isDragging = Y.isGesturing = Y.isPressed = !1, v && Rt && !tt && nt.restart(!0), ft && an(), X && Rt && X(Y), B && B(Y, P);
      }
    }, ba = function(ct) {
      return ct.touches && ct.touches.length > 1 && (Y.isGesturing = !0) && ot(ct, Y.isDragging);
    }, Ll = function() {
      return (Y.isGesturing = !1) || C(Y);
    }, Xl = function(ct) {
      if (!ze(ct)) {
        var Rt = Kt(), P = ql();
        $n((Rt - en) * k, (P - Yl) * k, 1), en = Rt, Yl = P, v && nt.restart(!0);
      }
    }, pl = function(ct) {
      if (!ze(ct)) {
        ct = Cc(ct, _), Lt && (me = !0);
        var Rt = (ct.deltaMode === 1 ? g : ct.deltaMode === 2 ? Fl.innerHeight : 1) * x;
        $n(ct.deltaX * Rt, ct.deltaY * Rt, 0), v && !tt && nt.restart(!0);
      }
    }, Sa = function(ct) {
      if (!ze(ct)) {
        var Rt = ct.clientX, P = ct.clientY, Tt = Rt - Y.x, ht = P - Y.y;
        Y.x = Rt, Y.y = P, xt = !0, v && nt.restart(!0), (Tt || ht) && Wn(Tt, ht);
      }
    }, Ta = function(ct) {
      Y.event = ct, _t(Y);
    }, Vn = function(ct) {
      Y.event = ct, mt(Y);
    }, Yi = function(ct) {
      return ze(ct) || Cc(ct, _) && M(Y);
    };
    nt = Y._dc = gl.delayedCall(b || 0.25, qi).pause(), Y.deltaX = Y.deltaY = 0, Y._vx = b0(0, 50, !0), Y._vy = b0(0, 50, !0), Y.scrollX = Kt, Y.scrollY = ql, Y.isDragging = Y.isGesturing = Y.isPressed = !1, ay(this), Y.enable = function(Et) {
      return Y.isEnabled || (Nl(ln ? ge : d, "scroll", E0), o.indexOf("scroll") >= 0 && Nl(ln ? ge : d, "scroll", Xl, Hl, at), o.indexOf("wheel") >= 0 && Nl(d, "wheel", pl, Hl, at), (o.indexOf("touch") >= 0 && ly || o.indexOf("pointer") >= 0) && (Nl(d, Fn[0], Ea, Hl, at), Nl(ge, Fn[2], gt), Nl(ge, Fn[3], gt), lt && Nl(d, "click", ya, !0, !0), M && Nl(d, "click", Yi), ot && Nl(ge, "gesturestart", ba), C && Nl(ge, "gestureend", Ll), _t && Nl(d, fu + "enter", Ta), mt && Nl(d, fu + "leave", Vn), J && Nl(d, fu + "move", Sa)), Y.isEnabled = !0, Y.isDragging = Y.isGesturing = Y.isPressed = xt = ft = !1, Y._vx.reset(), Y._vy.reset(), en = Kt(), Yl = ql(), Et && Et.type && Ea(Et), de && de(Y)), Y;
    }, Y.disable = function() {
      Y.isEnabled && (br.filter(function(Et) {
        return Et !== Y && Vc(Et.target);
      }).length || Al(ln ? ge : d, "scroll", E0), Y.isPressed && (Y._vx.reset(), Y._vy.reset(), Al(tt ? d : ge, Fn[1], Pn, !0)), Al(ln ? ge : d, "scroll", Xl, at), Al(d, "wheel", pl, at), Al(d, Fn[0], Ea, at), Al(ge, Fn[2], gt), Al(ge, Fn[3], gt), Al(d, "click", ya, !0), Al(d, "click", Yi), Al(ge, "gesturestart", ba), Al(ge, "gestureend", Ll), Al(d, fu + "enter", Ta), Al(d, fu + "leave", Vn), Al(d, fu + "move", Sa), Y.isEnabled = Y.isPressed = Y.isDragging = !1, Je && Je(Y));
    }, Y.kill = Y.revert = function() {
      Y.disable();
      var Et = br.indexOf(Y);
      Et >= 0 && br.splice(Et, 1), Ga === Y && (Ga = 0);
    }, br.push(Y), tt && Vc(d) && (Ga = Y), Y.enable(T);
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
He.register = cy;
He.getAll = function() {
  return br.slice();
};
He.getById = function(h) {
  return br.filter(function(a) {
    return a.vars.id === h;
  })[0];
};
iy() && gl.registerPlugin(He);
var ut, pr, qt, ne, En, It, J0, fo, af, jc, Uc, Us, El, _o, S0, Rl, Xp, Gp, vr, fy, t0, sy, Dl, T0, oy, hy, yi, O0, F0, Cr, $0, Ni, M0, e0, ws = 1, bl = Date.now, l0 = bl(), Gn = 0, wc = 0, Vp = function(a, r, i) {
  var c = vn(a) && (a.substr(0, 6) === "clamp(" || a.indexOf("max") > -1);
  return i["_" + r + "Clamp"] = c, c ? a.substr(6, a.length - 7) : a;
}, jp = function(a, r) {
  return r && (!vn(a) || a.substr(0, 6) !== "clamp(") ? "clamp(" + a + ")" : a;
}, VS = function h() {
  return wc && requestAnimationFrame(h);
}, Zp = function() {
  return _o = 1;
}, Qp = function() {
  return _o = 0;
}, da = function(a) {
  return a;
}, Hc = function(a) {
  return Math.round(a * 1e5) / 1e5 || 0;
}, dy = function() {
  return typeof window < "u";
}, my = function() {
  return ut || dy() && (ut = window.gsap) && ut.registerPlugin && ut;
}, Eu = function(a) {
  return !!~J0.indexOf(a);
}, gy = function(a) {
  return (a === "Height" ? $0 : qt["inner" + a]) || En["client" + a] || It["client" + a];
}, _y = function(a) {
  return Ai(a, "getBoundingClientRect") || (Eu(a) ? function() {
    return Ws.width = qt.innerWidth, Ws.height = $0, Ws;
  } : function() {
    return Xa(a);
  });
}, jS = function(a, r, i) {
  var c = i.d, s = i.d2, o = i.a;
  return (o = Ai(a, "getBoundingClientRect")) ? function() {
    return o()[c];
  } : function() {
    return (r ? gy(s) : a["client" + s]) || 0;
  };
}, ZS = function(a, r) {
  return !r || ~pa.indexOf(a) ? _y(a) : function() {
    return Ws;
  };
}, _a = function(a, r) {
  var i = r.s, c = r.d2, s = r.d, o = r.a;
  return Math.max(0, (i = "scroll" + c) && (o = Ai(a, i)) ? o() - _y(a)()[s] : Eu(a) ? (En[i] || It[i]) - gy(c) : a[i] - a["offset" + c]);
}, Hs = function(a, r) {
  for (var i = 0; i < vr.length; i += 3)
    (!r || ~r.indexOf(vr[i + 1])) && a(vr[i], vr[i + 1], vr[i + 2]);
}, vn = function(a) {
  return typeof a == "string";
}, Tl = function(a) {
  return typeof a == "function";
}, qc = function(a) {
  return typeof a == "number";
}, su = function(a) {
  return typeof a == "object";
}, Ac = function(a, r, i) {
  return a && a.progress(r ? 0 : 1) && i && a.pause();
}, mr = function(a, r, i) {
  if (a.enabled) {
    var c = a._ctx ? a._ctx.add(function() {
      return r(a, i);
    }) : r(a, i);
    c && c.totalTime && (a.callbackAnimation = c);
  }
}, gr = Math.abs, py = "left", vy = "top", W0 = "right", P0 = "bottom", pu = "width", vu = "height", Zc = "Right", Qc = "Left", kc = "Top", Kc = "Bottom", Qe = "padding", Yn = "margin", Hr = "Width", I0 = "Height", Pe = "px", Bn = function(a) {
  return qt.getComputedStyle(a.nodeType === Node.DOCUMENT_NODE ? a.scrollingElement : a);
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
  }).progress(1), c = a.getBoundingClientRect ? a.getBoundingClientRect() : a.scrollingElement.getBoundingClientRect();
  return i && i.progress(0).kill(), c;
}, so = function(a, r) {
  var i = r.d2;
  return a["offset" + i] || a["client" + i] || 0;
}, yy = function(a) {
  var r = [], i = a.labels, c = a.duration(), s;
  for (s in i)
    r.push(i[s] / c);
  return r;
}, kS = function(a) {
  return function(r) {
    return ut.utils.snap(yy(a), r);
  };
}, tm = function(a) {
  var r = ut.utils.snap(a), i = Array.isArray(a) && a.slice(0).sort(function(c, s) {
    return c - s;
  });
  return i ? function(c, s, o) {
    o === void 0 && (o = 1e-3);
    var d;
    if (!s)
      return r(c);
    if (s > 0) {
      for (c -= o, d = 0; d < i.length; d++)
        if (i[d] >= c)
          return i[d];
      return i[d - 1];
    } else
      for (d = i.length, c += o; d--; )
        if (i[d] <= c)
          return i[d];
    return i[0];
  } : function(c, s, o) {
    o === void 0 && (o = 1e-3);
    var d = r(c);
    return !s || Math.abs(d - c) < o || d - c < 0 == s < 0 ? d : r(s < 0 ? c - a : c + a);
  };
}, KS = function(a) {
  return function(r, i) {
    return tm(yy(a))(r, i.direction);
  };
}, qs = function(a, r, i, c) {
  return i.split(",").forEach(function(s) {
    return a(r, s, c);
  });
}, il = function(a, r, i, c, s) {
  return a.addEventListener(r, i, {
    passive: !c,
    capture: !!s
  });
}, al = function(a, r, i, c) {
  return a.removeEventListener(r, i, !!c);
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
    var i = a.indexOf("="), c = ~i ? +(a.charAt(i - 1) + 1) * parseFloat(a.substr(i + 1)) : 0;
    ~i && (a.indexOf("%") > i && (c *= r / 100), a = a.substr(0, i - 1)), a = c + (a in oo ? oo[a] * r : ~a.indexOf("%") ? parseFloat(a) * r / 100 : parseFloat(a) || 0);
  }
  return a;
}, Ls = function(a, r, i, c, s, o, d, g) {
  var y = s.startColor, _ = s.endColor, v = s.fontSize, b = s.indent, S = s.fontWeight, x = ne.createElement("div"), T = Eu(i) || Ai(i, "pinType") === "fixed", R = a.indexOf("scroller") !== -1, X = T ? It : i.tagName === "IFRAME" ? i.contentDocument.body : i, L = a.indexOf("start") !== -1, Z = L ? y : _, B = "border-color:" + Z + ";font-size:" + v + ";color:" + Z + ";font-weight:" + S + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
  return B += "position:" + ((R || g) && T ? "fixed;" : "absolute;"), (R || g || !T) && (B += (c === Ie ? W0 : P0) + ":" + (o + parseFloat(b)) + "px;"), d && (B += "box-sizing:border-box;text-align:left;width:" + d.offsetWidth + "px;"), x._isStart = L, x.setAttribute("class", "gsap-marker-" + a + (r ? " marker-" + r : "")), x.style.cssText = B, x.innerText = r || r === 0 ? a + "-" + r : a, X.children[0] ? X.insertBefore(x, X.children[0]) : X.appendChild(x), x._offset = x["offset" + c.op.d2], Js(x, 0, c, L), x;
}, Js = function(a, r, i, c) {
  var s = {
    display: "block"
  }, o = i[c ? "os2" : "p2"], d = i[c ? "p2" : "os2"];
  a._isFlipped = c, s[i.a + "Percent"] = c ? -100 : 0, s[i.a] = c ? "1px" : 0, s["border" + o + Hr] = 1, s["border" + d + Hr] = 0, s[i.p] = r + "px", ut.set(a, s);
}, Ht = [], z0 = {}, uf, Jp = function() {
  return bl() - Gn > 34 && (uf || (uf = requestAnimationFrame(Va)));
}, _r = function() {
  (!Dl || !Dl.isPressed || Dl.startX > It.clientWidth) && (Yt.cache++, Dl ? uf || (uf = requestAnimationFrame(Va)) : Va(), Gn || Su("scrollStart"), Gn = bl());
}, n0 = function() {
  hy = qt.innerWidth, oy = qt.innerHeight;
}, Yc = function(a) {
  Yt.cache++, (a === !0 || !El && !sy && !ne.fullscreenElement && !ne.webkitFullscreenElement && (!T0 || hy !== qt.innerWidth || Math.abs(qt.innerHeight - oy) > qt.innerHeight * 0.25)) && fo.restart(!0);
}, bu = {}, JS = [], Ey = function h() {
  return al(Bt, "scrollEnd", h) || hu(!0);
}, Su = function(a) {
  return bu[a] && bu[a].map(function(r) {
    return r();
  }) || JS;
}, pn = [], by = function(a) {
  for (var r = 0; r < pn.length; r += 5)
    (!a || pn[r + 4] && pn[r + 4].query === a) && (pn[r].style.cssText = pn[r + 1], pn[r].getBBox && pn[r].setAttribute("transform", pn[r + 2] || ""), pn[r + 3].uncache = 1);
}, Sy = function() {
  Yt.cache++, Yt.forEach(function(a) {
    return Tl(a) && (a.rec = a());
  });
}, em = function(a, r) {
  var i;
  for (Rl = 0; Rl < Ht.length; Rl++)
    i = Ht[Rl], i && (!r || i._ctx === r) && (a ? i.kill(1) : i.revert(!0, !0));
  Ni = !0, r && by(r), r || Su("revert");
}, Ty = function(a, r) {
  Yt.cache++, (r || !Ul) && Yt.forEach(function(i) {
    return Tl(i) && i.cacheID++ && (i.rec = 0);
  }), vn(a) && (F0 = a, qt.history.scrollRestoration !== a && (qt.history.scrollRestoration = a));
}, Ul, yu = 0, Fp, FS = function() {
  if (Fp !== yu) {
    var a = Fp = yu;
    requestAnimationFrame(function() {
      return a === yu && hu(!0);
    });
  }
}, Oy = function() {
  It.appendChild(Cr), $0 = !Dl && Cr.offsetHeight || qt.innerHeight, It.removeChild(Cr);
}, $p = function(a) {
  return af(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(r) {
    return r.style.display = a ? "none" : "block";
  });
}, hu = function(a, r) {
  if (En = ne.documentElement, It = ne.body, J0 = [qt, ne, En, It], Gn && !a && !Ni) {
    il(Bt, "scrollEnd", Ey);
    return;
  }
  Oy(), Ul = Bt.isRefreshing = !0, Ni || Sy();
  var i = Su("refreshInit");
  fy && Bt.sort(), r || em(), Yt.forEach(function(c) {
    Tl(c) && (c.smooth && (c.target.style.scrollBehavior = "auto"), c(0));
  }), Ht.slice(0).forEach(function(c) {
    return c.refresh();
  }), Ni = !1, Ht.forEach(function(c) {
    if (c._subPinOffset && c.pin) {
      var s = c.vars.horizontal ? "offsetWidth" : "offsetHeight", o = c.pin[s];
      c.revert(!0, 1), c.adjustPinSpacing(c.pin[s] - o), c.refresh();
    }
  }), M0 = 1, $p(!0), Ht.forEach(function(c) {
    var s = _a(c.scroller, c._dir), o = c.vars.end === "max" || c._endClamp && c.end > s, d = c._startClamp && c.start >= s;
    (o || d) && c.setPositions(d ? s - 1 : c.start, o ? Math.max(d ? s : c.start + 1, s) : c.end, !0);
  }), $p(!1), M0 = 0, i.forEach(function(c) {
    return c && c.render && c.render(-1);
  }), Yt.forEach(function(c) {
    Tl(c) && (c.smooth && requestAnimationFrame(function() {
      return c.target.style.scrollBehavior = "smooth";
    }), c.rec && c(c.rec));
  }), Ty(F0, 1), fo.pause(), yu++, Ul = 2, Va(2), Ht.forEach(function(c) {
    return Tl(c.vars.onRefresh) && c.vars.onRefresh(c);
  }), Ul = Bt.isRefreshing = !1, Su("refresh");
}, x0 = 0, Fs = 1, Jc, Va = function(a) {
  if (a === 2 || !Ul && !Ni) {
    Bt.isUpdating = !0, Jc && Jc.update(0);
    var r = Ht.length, i = bl(), c = i - l0 >= 50, s = r && Ht[0].scroll();
    if (Fs = x0 > s ? -1 : 1, Ul || (x0 = s), c && (Gn && !_o && i - Gn > 200 && (Gn = 0, Su("scrollEnd")), Uc = l0, l0 = i), Fs < 0) {
      for (Rl = r; Rl-- > 0; )
        Ht[Rl] && Ht[Rl].update(0, c);
      Fs = 1;
    } else
      for (Rl = 0; Rl < r; Rl++)
        Ht[Rl] && Ht[Rl].update(0, c);
    Bt.isUpdating = !1;
  }
  uf = 0;
}, C0 = [py, vy, P0, W0, Yn + Kc, Yn + Zc, Yn + kc, Yn + Qc, "display", "flexShrink", "float", "zIndex", "gridColumnStart", "gridColumnEnd", "gridRowStart", "gridRowEnd", "gridArea", "justifySelf", "alignSelf", "placeSelf", "order"], $s = C0.concat([pu, vu, "boxSizing", "max" + Hr, "max" + I0, "position", Yn, Qe, Qe + kc, Qe + Zc, Qe + Kc, Qe + Qc]), $S = function(a, r, i) {
  Ar(i);
  var c = a._gsap;
  if (c.spacerIsNative)
    Ar(c.spacerState);
  else if (a._gsap.swappedIn) {
    var s = r.parentNode;
    s && (s.insertBefore(a, r), s.removeChild(r));
  }
  a._gsap.swappedIn = !1;
}, a0 = function(a, r, i, c) {
  if (!a._gsap.swappedIn) {
    for (var s = C0.length, o = r.style, d = a.style, g; s--; )
      g = C0[s], o[g] = i[g];
    o.position = i.position === "absolute" ? "absolute" : "relative", i.display === "inline" && (o.display = "inline-block"), d[P0] = d[W0] = "auto", o.flexBasis = i.flexBasis || "auto", o.overflow = "visible", o.boxSizing = "border-box", o[pu] = so(a, wl) + Pe, o[vu] = so(a, Ie) + Pe, o[Qe] = d[Yn] = d[vy] = d[py] = "0", Ar(c), d[pu] = d["max" + Hr] = i[pu], d[vu] = d["max" + I0] = i[vu], d[Qe] = i[Qe], a.parentNode !== r && (a.parentNode.insertBefore(r, a), r.appendChild(a)), a._gsap.swappedIn = !0;
  }
}, WS = /([A-Z])/g, Ar = function(a) {
  if (a) {
    var r = a.t.style, i = a.length, c = 0, s, o;
    for ((a.t._gsap || ut.core.getCache(a.t)).uncache = 1; c < i; c += 2)
      o = a[c + 1], s = a[c], o ? r[s] = o : r[s] && r.removeProperty(s.replace(WS, "-$1").toLowerCase());
  }
}, Xs = function(a) {
  for (var r = $s.length, i = a.style, c = [], s = 0; s < r; s++)
    c.push($s[s], i[$s[s]]);
  return c.t = a, c;
}, PS = function(a, r, i) {
  for (var c = [], s = a.length, o = i ? 8 : 0, d; o < s; o += 2)
    d = a[o], c.push(d, d in r ? r[d] : a[o + 1]);
  return c.t = a.t, c;
}, Ws = {
  left: 0,
  top: 0
}, Wp = function(a, r, i, c, s, o, d, g, y, _, v, b, S, x) {
  Tl(a) && (a = a(g)), vn(a) && a.substr(0, 3) === "max" && (a = b + (a.charAt(4) === "=" ? Ks("0" + a.substr(3), i) : 0));
  var T = S ? S.time() : 0, R, X, L;
  if (S && S.seek(0), isNaN(a) || (a = +a), qc(a))
    S && (a = ut.utils.mapRange(S.scrollTrigger.start, S.scrollTrigger.end, 0, b, a)), d && Js(d, i, c, !0);
  else {
    Tl(r) && (r = r(g));
    var Z = (a || "0").split(" "), B, G, W, w;
    L = kl(r, g) || It, B = Xa(L) || {}, (!B || !B.left && !B.top) && Bn(L).display === "none" && (w = L.style.display, L.style.display = "block", B = Xa(L), w ? L.style.display = w : L.style.removeProperty("display")), G = Ks(Z[0], B[c.d]), W = Ks(Z[1] || "0", i), a = B[c.p] - y[c.p] - _ + G + s - W, d && Js(d, W, c, i - W < 20 || d._isStart && W > 20), i -= i - W;
  }
  if (x && (g[x] = a || -1e-3, a < 0 && (a = 0)), o) {
    var Q = a + i, F = o._isStart;
    R = "scroll" + c.d2, Js(o, Q, c, F && Q > 20 || !F && (v ? Math.max(It[R], En[R]) : o.parentNode[R]) <= Q + 1), v && (y = Xa(d), v && (o.style[c.op.p] = y[c.op.p] - c.op.m - o._offset + Pe));
  }
  return S && L && (R = Xa(L), S.seek(b), X = Xa(L), S._caScrollDist = R[c.p] - X[c.p], a = a / S._caScrollDist * b), S && S.seek(T), S ? a : Math.round(a);
}, IS = /(webkit|moz|length|cssText|inset)/i, Pp = function(a, r, i, c) {
  if (a.parentNode !== r) {
    var s = a.style, o, d;
    if (r === It) {
      a._stOrig = s.cssText, d = Bn(a);
      for (o in d)
        !+o && !IS.test(o) && d[o] && typeof s[o] == "string" && o !== "0" && (s[o] = d[o]);
      s.top = i, s.left = c;
    } else
      s.cssText = a._stOrig;
    ut.core.getCache(a).uncache = 1, r.appendChild(a);
  }
}, My = function(a, r, i) {
  var c = r, s = c;
  return function(o) {
    var d = Math.round(a());
    return d !== c && d !== s && Math.abs(d - c) > 3 && Math.abs(d - s) > 3 && (o = d, i && i()), s = c, c = Math.round(o), c;
  };
}, Gs = function(a, r, i) {
  var c = {};
  c[r.p] = "+=" + i, ut.set(a, c);
}, Ip = function(a, r) {
  var i = wi(a, r), c = "_scroll" + r.p2, s = function o(d, g, y, _, v) {
    var b = o.tween, S = g.onComplete, x = {};
    y = y || i();
    var T = My(i, y, function() {
      b.kill(), o.tween = 0;
    });
    return v = _ && v || 0, _ = _ || d - y, b && b.kill(), g[c] = d, g.inherit = !1, g.modifiers = x, x[c] = function() {
      return T(y + _ * b.ratio + v * b.ratio * b.ratio);
    }, g.onUpdate = function() {
      Yt.cache++, o.tween && Va();
    }, g.onComplete = function() {
      o.tween = 0, S && S.call(b);
    }, b = o.tween = ut.to(a, g), b;
  };
  return a[c] = i, i.wheelHandler = function() {
    return s.tween && s.tween.kill() && (s.tween = 0);
  }, il(a, "wheel", i.wheelHandler), Bt.isTouch && il(a, "touchmove", i.wheelHandler), s;
}, Bt = /* @__PURE__ */ (function() {
  function h(r, i) {
    pr || h.register(ut) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), O0(this), this.init(r, i);
  }
  var a = h.prototype;
  return a.init = function(i, c) {
    if (this.progress = this.start = 0, this.vars && this.kill(!0, !0), !wc) {
      this.update = this.refresh = this.kill = da;
      return;
    }
    i = kp(vn(i) || qc(i) || i.nodeType ? {
      trigger: i
    } : i, Bs);
    var s = i, o = s.onUpdate, d = s.toggleClass, g = s.id, y = s.onToggle, _ = s.onRefresh, v = s.scrub, b = s.trigger, S = s.pin, x = s.pinSpacing, T = s.invalidateOnRefresh, R = s.anticipatePin, X = s.onScrubComplete, L = s.onSnapComplete, Z = s.once, B = s.snap, G = s.pinReparent, W = s.pinSpacer, w = s.containerAnimation, Q = s.fastScrollEnd, F = s.preventOverlaps, K = i.horizontal || i.containerAnimation && i.horizontal !== !1 ? wl : Ie, dt = !v && v !== 0, I = kl(i.scroller || qt), zt = ut.core.getCache(I), _t = Eu(I), mt = ("pinType" in i ? i.pinType : Ai(I, "pinType") || _t && "fixed") === "fixed", J = [i.onEnter, i.onLeave, i.onEnterBack, i.onLeaveBack], $ = dt && i.toggleActions.split(" "), tt = "markers" in i ? i.markers : Bs.markers, ot = _t ? 0 : parseFloat(Bn(I)["border" + K.p2 + Hr]) || 0, C = this, Lt = i.onRefreshInit && function() {
      return i.onRefreshInit(C);
    }, de = jS(I, _t, K), Je = ZS(I, _t), M = 0, k = 0, at = 0, lt = wi(I, K), vt, yt, Nt, nt, ft, xt, me, De, _e, Y, Dt, qe, Hl, Kt, ql, en, Yl, Me, ln, ge, Bl, Re, nn, ya, ze, qi, an, $n, Wn, Pn, Ea, gt, ba, Ll, Xl, pl, Sa, Ta, Vn;
    if (C._startClamp = C._endClamp = !1, C._dir = K, R *= 45, C.scroller = I, C.scroll = w ? w.time.bind(w) : lt, nt = lt(), Ni && lt.rec == null && (lt.rec = nt), C.vars = i, c = c || i.animation, "refreshPriority" in i && (fy = 1, i.refreshPriority === -9999 && (Jc = C)), zt.tweenScroll = zt.tweenScroll || {
      top: Ip(I, Ie),
      left: Ip(I, wl)
    }, C.tweenTo = vt = zt.tweenScroll[K.p], C.scrubDuration = function(P) {
      ba = qc(P) && P, ba ? gt ? gt.duration(P) : gt = ut.to(c, {
        ease: "expo",
        totalProgress: "+=0",
        inherit: !1,
        duration: ba,
        paused: !0,
        onComplete: function() {
          return X && X(C);
        }
      }) : (gt && gt.progress(1).kill(), gt = 0);
    }, c && (c.vars.lazy = !1, c._initted && !C.isReverted || c.vars.immediateRender !== !1 && i.immediateRender !== !1 && c.duration() && c.render(0, !0, !0), C.animation = c.pause(), c.scrollTrigger = C, C.scrubDuration(v), Pn = 0, g || (g = c.vars.id)), B && ((!su(B) || B.push) && (B = {
      snapTo: B
    }), "scrollBehavior" in It.style && ut.set(_t ? [It, En] : I, {
      scrollBehavior: "auto"
    }), Yt.forEach(function(P) {
      return Tl(P) && P.target === (_t ? ne.scrollingElement || En : I) && (P.smooth = !1);
    }), Nt = Tl(B.snapTo) ? B.snapTo : B.snapTo === "labels" ? kS(c) : B.snapTo === "labelsDirectional" ? KS(c) : B.directional !== !1 ? function(P, Tt) {
      return tm(B.snapTo)(P, bl() - k < 500 ? 0 : Tt.direction);
    } : ut.utils.snap(B.snapTo), Ll = B.duration || {
      min: 0.1,
      max: 2
    }, Ll = su(Ll) ? jc(Ll.min, Ll.max) : jc(Ll, Ll), Xl = ut.delayedCall(B.delay || ba / 2 || 0.1, function() {
      var P = lt(), Tt = bl() - k < 500, ht = vt.tween;
      if ((Tt || Math.abs(C.getVelocity()) < 10) && !ht && !_o && M !== P) {
        var Ot = (P - xt) / Kt, Ee = c && !dt ? c.totalProgress() : Ot, Ut = Tt ? 0 : (Ee - Ea) / (bl() - Uc) * 1e3 || 0, fe = ut.utils.clamp(-Ot, 1 - Ot, gr(Ut / 2) * Ut / 0.185), pe = Ot + (B.inertia === !1 ? 0 : fe), ue, $t, Wt = B, un = Wt.onStart, se = Wt.onInterrupt, rl = Wt.onComplete;
        if (ue = Nt(pe, C), qc(ue) || (ue = pe), $t = Math.max(0, Math.round(xt + ue * Kt)), P <= me && P >= xt && $t !== P) {
          if (ht && !ht._initted && ht.data <= gr($t - P))
            return;
          B.inertia === !1 && (fe = ue - Ot), vt($t, {
            duration: Ll(gr(Math.max(gr(pe - Ee), gr(ue - Ee)) * 0.185 / Ut / 0.05 || 0)),
            ease: B.ease || "power3",
            data: gr($t - P),
            // record the distance so that if another snap tween occurs (conflict) we can prioritize the closest snap.
            onInterrupt: function() {
              return Xl.restart(!0) && se && mr(C, se);
            },
            onComplete: function() {
              C.update(), M = lt(), c && !dt && (gt ? gt.resetTo("totalProgress", ue, c._tTime / c._tDur) : c.progress(ue)), Pn = Ea = c && !dt ? c.totalProgress() : C.progress, L && L(C), rl && mr(C, rl);
            }
          }, P, fe * Kt, $t - P - fe * Kt), un && mr(C, un, vt.tween);
        }
      } else C.isActive && M !== P && Xl.restart(!0);
    }).pause()), g && (z0[g] = C), b = C.trigger = kl(b || S !== !0 && S), Vn = b && b._gsap && b._gsap.stRevert, Vn && (Vn = Vn(C)), S = S === !0 ? b : kl(S), vn(d) && (d = {
      targets: b,
      className: d
    }), S && (x === !1 || x === Yn || (x = !x && S.parentNode && S.parentNode.style && Bn(S.parentNode).display === "flex" ? !1 : Qe), C.pin = S, yt = ut.core.getCache(S), yt.spacer ? ql = yt.pinState : (W && (W = kl(W), W && !W.nodeType && (W = W.current || W.nativeElement), yt.spacerIsNative = !!W, W && (yt.spacerState = Xs(W))), yt.spacer = Me = W || ne.createElement("div"), Me.classList.add("pin-spacer"), g && Me.classList.add("pin-spacer-" + g), yt.pinState = ql = Xs(S)), i.force3D !== !1 && ut.set(S, {
      force3D: !0
    }), C.spacer = Me = yt.spacer, Wn = Bn(S), ya = Wn[x + K.os2], ge = ut.getProperty(S), Bl = ut.quickSetter(S, K.a, Pe), a0(S, Me, Wn), Yl = Xs(S)), tt) {
      qe = su(tt) ? kp(tt, Kp) : Kp, Y = Ls("scroller-start", g, I, K, qe, 0), Dt = Ls("scroller-end", g, I, K, qe, 0, Y), ln = Y["offset" + K.op.d2];
      var Yi = kl(Ai(I, "content") || I);
      De = this.markerStart = Ls("start", g, Yi, K, qe, ln, 0, w), _e = this.markerEnd = Ls("end", g, Yi, K, qe, ln, 0, w), w && (Ta = ut.quickSetter([De, _e], K.a, Pe)), !mt && !(pa.length && Ai(I, "fixedMarkers") === !0) && (QS(_t ? It : I), ut.set([Y, Dt], {
        force3D: !0
      }), qi = ut.quickSetter(Y, K.a, Pe), $n = ut.quickSetter(Dt, K.a, Pe));
    }
    if (w) {
      var Et = w.vars.onUpdate, ct = w.vars.onUpdateParams;
      w.eventCallback("onUpdate", function() {
        C.update(0, 0, 1), Et && Et.apply(w, ct || []);
      });
    }
    if (C.previous = function() {
      return Ht[Ht.indexOf(C) - 1];
    }, C.next = function() {
      return Ht[Ht.indexOf(C) + 1];
    }, C.revert = function(P, Tt) {
      if (!Tt)
        return C.kill(!0);
      var ht = P !== !1 || !C.enabled, Ot = El;
      ht !== C.isReverted && (ht && (pl = Math.max(lt(), C.scroll.rec || 0), at = C.progress, Sa = c && c.progress()), De && [De, _e, Y, Dt].forEach(function(Ee) {
        return Ee.style.display = ht ? "none" : "block";
      }), ht && (El = C, C.update(ht)), S && (!G || !C.isActive) && (ht ? $S(S, Me, ql) : a0(S, Me, Bn(S), ze)), ht || C.update(ht), El = Ot, C.isReverted = ht);
    }, C.refresh = function(P, Tt, ht, Ot) {
      if (!((El || !C.enabled) && !Tt)) {
        if (S && P && Gn) {
          il(h, "scrollEnd", Ey);
          return;
        }
        !Ul && Lt && Lt(C), El = C, vt.tween && !ht && (vt.tween.kill(), vt.tween = 0), gt && gt.pause(), T && c && (c.revert({
          kill: !1
        }).invalidate(), c.getChildren ? c.getChildren(!0, !0, !1).forEach(function(ta) {
          return ta.vars.immediateRender && ta.render(0, !0, !0);
        }) : c.vars.immediateRender && c.render(0, !0, !0)), C.isReverted || C.revert(!0, !0), C._subPinOffset = !1;
        var Ee = de(), Ut = Je(), fe = w ? w.duration() : _a(I, K), pe = Kt <= 0.01 || !Kt, ue = 0, $t = Ot || 0, Wt = su(ht) ? ht.end : i.end, un = i.endTrigger || b, se = su(ht) ? ht.start : i.start || (i.start === 0 || !b ? 0 : S ? "0 0" : "0 100%"), rl = C.pinnedContainer = i.pinnedContainer && kl(i.pinnedContainer, C), vl = b && Math.max(0, Ht.indexOf(C)) || 0, Fe = vl, Ye, $e, In, Qa, Be, xe, rn, cn, Le, Xe, cl, ka, Ou;
        for (tt && su(ht) && (ka = ut.getProperty(Y, K.p), Ou = ut.getProperty(Dt, K.p)); Fe-- > 0; )
          xe = Ht[Fe], xe.end || xe.refresh(0, 1) || (El = C), rn = xe.pin, rn && (rn === b || rn === S || rn === rl) && !xe.isReverted && (Xe || (Xe = []), Xe.unshift(xe), xe.revert(!0, !0)), xe !== Ht[Fe] && (vl--, Fe--);
        for (Tl(se) && (se = se(C)), se = Vp(se, "start", C), xt = Wp(se, b, Ee, K, lt(), De, Y, C, Ut, ot, mt, fe, w, C._startClamp && "_startClamp") || (S ? -1e-3 : 0), Tl(Wt) && (Wt = Wt(C)), vn(Wt) && !Wt.indexOf("+=") && (~Wt.indexOf(" ") ? Wt = (vn(se) ? se.split(" ")[0] : "") + Wt : (ue = Ks(Wt.substr(2), Ee), Wt = vn(se) ? se : (w ? ut.utils.mapRange(0, w.duration(), w.scrollTrigger.start, w.scrollTrigger.end, xt) : xt) + ue, un = b)), Wt = Vp(Wt, "end", C), me = Math.max(xt, Wp(Wt || (un ? "100% 0" : fe), un, Ee, K, lt() + ue, _e, Dt, C, Ut, ot, mt, fe, w, C._endClamp && "_endClamp")) || -1e-3, ue = 0, Fe = vl; Fe--; )
          xe = Ht[Fe] || {}, rn = xe.pin, rn && xe.start - xe._pinPush <= xt && !w && xe.end > 0 && (Ye = xe.end - (C._startClamp ? Math.max(0, xe.start) : xe.start), (rn === b && xe.start - xe._pinPush < xt || rn === rl) && isNaN(se) && (ue += Ye * (1 - xe.progress)), rn === S && ($t += Ye));
        if (xt += ue, me += ue, C._startClamp && (C._startClamp += ue), C._endClamp && !Ul && (C._endClamp = me || -1e-3, me = Math.min(me, _a(I, K))), Kt = me - xt || (xt -= 0.01) && 1e-3, pe && (at = ut.utils.clamp(0, 1, ut.utils.normalize(xt, me, pl))), C._pinPush = $t, De && ue && (Ye = {}, Ye[K.a] = "+=" + ue, rl && (Ye[K.p] = "-=" + lt()), ut.set([De, _e], Ye)), S && !(M0 && C.end >= _a(I, K)))
          Ye = Bn(S), Qa = K === Ie, In = lt(), Re = parseFloat(ge(K.a)) + $t, !fe && me > 1 && (cl = (_t ? ne.scrollingElement || En : I).style, cl = {
            style: cl,
            value: cl["overflow" + K.a.toUpperCase()]
          }, _t && Bn(It)["overflow" + K.a.toUpperCase()] !== "scroll" && (cl.style["overflow" + K.a.toUpperCase()] = "scroll")), a0(S, Me, Ye), Yl = Xs(S), $e = Xa(S, !0), cn = mt && wi(I, Qa ? wl : Ie)(), x ? (ze = [x + K.os2, Kt + $t + Pe], ze.t = Me, Fe = x === Qe ? so(S, K) + Kt + $t : 0, Fe && (ze.push(K.d, Fe + Pe), Me.style.flexBasis !== "auto" && (Me.style.flexBasis = Fe + Pe)), Ar(ze), rl && Ht.forEach(function(ta) {
            ta.pin === rl && ta.vars.pinSpacing !== !1 && (ta._subPinOffset = !0);
          }), mt && lt(pl)) : (Fe = so(S, K), Fe && Me.style.flexBasis !== "auto" && (Me.style.flexBasis = Fe + Pe)), mt && (Be = {
            top: $e.top + (Qa ? In - xt : cn) + Pe,
            left: $e.left + (Qa ? cn : In - xt) + Pe,
            boxSizing: "border-box",
            position: "fixed"
          }, Be[pu] = Be["max" + Hr] = Math.ceil($e.width) + Pe, Be[vu] = Be["max" + I0] = Math.ceil($e.height) + Pe, Be[Yn] = Be[Yn + kc] = Be[Yn + Zc] = Be[Yn + Kc] = Be[Yn + Qc] = "0", Be[Qe] = Ye[Qe], Be[Qe + kc] = Ye[Qe + kc], Be[Qe + Zc] = Ye[Qe + Zc], Be[Qe + Kc] = Ye[Qe + Kc], Be[Qe + Qc] = Ye[Qe + Qc], en = PS(ql, Be, G), Ul && lt(0)), c ? (Le = c._initted, t0(1), c.render(c.duration(), !0, !0), nn = ge(K.a) - Re + Kt + $t, an = Math.abs(Kt - nn) > 1, mt && an && en.splice(en.length - 2, 2), c.render(0, !0, !0), Le || c.invalidate(!0), c.parent || c.totalTime(c.totalTime()), t0(0)) : nn = Kt, cl && (cl.value ? cl.style["overflow" + K.a.toUpperCase()] = cl.value : cl.style.removeProperty("overflow-" + K.a));
        else if (b && lt() && !w)
          for ($e = b.parentNode; $e && $e !== It; )
            $e._pinOffset && (xt -= $e._pinOffset, me -= $e._pinOffset), $e = $e.parentNode;
        Xe && Xe.forEach(function(ta) {
          return ta.revert(!1, !0);
        }), C.start = xt, C.end = me, nt = ft = Ul ? pl : lt(), !w && !Ul && !Ni && (nt < pl && lt(pl), C.scroll.rec = 0), C.revert(!1, !0), k = bl(), Xl && (M = -1, Xl.restart(!0)), El = 0, c && dt && (c._initted || Sa) && c.progress() !== Sa && c.progress(Sa || 0, !0).render(c.time(), !0, !0), (pe || at !== C.progress || w || T || c && !c._initted) && (c && !dt && (c._initted || at || c.vars.immediateRender !== !1) && c.totalProgress(w && xt < -1e-3 && !at ? ut.utils.normalize(xt, me, 0) : at, !0), C.progress = pe || (nt - xt) / Kt === at ? 0 : at), S && x && (Me._pinOffset = Math.round(C.progress * nn)), gt && gt.invalidate(), isNaN(ka) || (ka -= ut.getProperty(Y, K.p), Ou -= ut.getProperty(Dt, K.p), Gs(Y, K, ka), Gs(De, K, ka - (Ot || 0)), Gs(Dt, K, Ou), Gs(_e, K, Ou - (Ot || 0))), pe && !Ul && C.update(), _ && !Ul && !Hl && (Hl = !0, _(C), Hl = !1);
      }
    }, C.getVelocity = function() {
      return (lt() - ft) / (bl() - Uc) * 1e3 || 0;
    }, C.endAnimation = function() {
      Ac(C.callbackAnimation), c && (gt ? gt.progress(1) : c.paused() ? dt || Ac(c, C.direction < 0, 1) : Ac(c, c.reversed()));
    }, C.labelToScroll = function(P) {
      return c && c.labels && (xt || C.refresh() || xt) + c.labels[P] / c.duration() * Kt || 0;
    }, C.getTrailing = function(P) {
      var Tt = Ht.indexOf(C), ht = C.direction > 0 ? Ht.slice(0, Tt).reverse() : Ht.slice(Tt + 1);
      return (vn(P) ? ht.filter(function(Ot) {
        return Ot.vars.preventOverlaps === P;
      }) : ht).filter(function(Ot) {
        return C.direction > 0 ? Ot.end <= xt : Ot.start >= me;
      });
    }, C.update = function(P, Tt, ht) {
      if (!(w && !ht && !P)) {
        var Ot = Ul === !0 ? pl : C.scroll(), Ee = P ? 0 : (Ot - xt) / Kt, Ut = Ee < 0 ? 0 : Ee > 1 ? 1 : Ee || 0, fe = C.progress, pe, ue, $t, Wt, un, se, rl, vl;
        if (Tt && (ft = nt, nt = w ? lt() : Ot, B && (Ea = Pn, Pn = c && !dt ? c.totalProgress() : Ut)), R && S && !El && !ws && Gn && (!Ut && xt < Ot + (Ot - ft) / (bl() - Uc) * R ? Ut = 1e-4 : Ut === 1 && me > Ot + (Ot - ft) / (bl() - Uc) * R && (Ut = 0.9999)), Ut !== fe && C.enabled) {
          if (pe = C.isActive = !!Ut && Ut < 1, ue = !!fe && fe < 1, se = pe !== ue, un = se || !!Ut != !!fe, C.direction = Ut > fe ? 1 : -1, C.progress = Ut, un && !El && ($t = Ut && !fe ? 0 : Ut === 1 ? 1 : fe === 1 ? 2 : 3, dt && (Wt = !se && $[$t + 1] !== "none" && $[$t + 1] || $[$t], vl = c && (Wt === "complete" || Wt === "reset" || Wt in c))), F && (se || vl) && (vl || v || !c) && (Tl(F) ? F(C) : C.getTrailing(F).forEach(function(In) {
            return In.endAnimation();
          })), dt || (gt && !El && !ws ? (gt._dp._time - gt._start !== gt._time && gt.render(gt._dp._time - gt._start), gt.resetTo ? gt.resetTo("totalProgress", Ut, c._tTime / c._tDur) : (gt.vars.totalProgress = Ut, gt.invalidate().restart())) : c && c.totalProgress(Ut, !!(El && (k || P)))), S) {
            if (P && x && (Me.style[x + K.os2] = ya), !mt)
              Bl(Hc(Re + nn * Ut));
            else if (un) {
              if (rl = !P && Ut > fe && me + 1 > Ot && Ot + 1 >= _a(I, K), G)
                if (!P && (pe || rl)) {
                  var Fe = Xa(S, !0), Ye = Ot - xt;
                  Pp(S, It, Fe.top + (K === Ie ? Ye : 0) + Pe, Fe.left + (K === Ie ? 0 : Ye) + Pe);
                } else
                  Pp(S, Me);
              Ar(pe || rl ? en : Yl), an && Ut < 1 && pe || Bl(Re + (Ut === 1 && !rl ? nn : 0));
            }
          }
          B && !vt.tween && !El && !ws && Xl.restart(!0), d && (se || Z && Ut && (Ut < 1 || !e0)) && af(d.targets).forEach(function(In) {
            return In.classList[pe || Z ? "add" : "remove"](d.className);
          }), o && !dt && !P && o(C), un && !El ? (dt && (vl && (Wt === "complete" ? c.pause().totalProgress(1) : Wt === "reset" ? c.restart(!0).pause() : Wt === "restart" ? c.restart(!0) : c[Wt]()), o && o(C)), (se || !e0) && (y && se && mr(C, y), J[$t] && mr(C, J[$t]), Z && (Ut === 1 ? C.kill(!1, 1) : J[$t] = 0), se || ($t = Ut === 1 ? 1 : 3, J[$t] && mr(C, J[$t]))), Q && !pe && Math.abs(C.getVelocity()) > (qc(Q) ? Q : 2500) && (Ac(C.callbackAnimation), gt ? gt.progress(1) : Ac(c, Wt === "reverse" ? 1 : !Ut, 1))) : dt && o && !El && o(C);
        }
        if ($n) {
          var $e = w ? Ot / w.duration() * (w._caScrollDist || 0) : Ot;
          qi($e + (Y._isFlipped ? 1 : 0)), $n($e);
        }
        Ta && Ta(-Ot / w.duration() * (w._caScrollDist || 0));
      }
    }, C.enable = function(P, Tt) {
      C.enabled || (C.enabled = !0, il(I, "resize", Yc), _t || il(I, "scroll", _r), Lt && il(h, "refreshInit", Lt), P !== !1 && (C.progress = at = 0, nt = ft = M = lt()), Tt !== !1 && C.refresh());
    }, C.getTween = function(P) {
      return P && vt ? vt.tween : gt;
    }, C.setPositions = function(P, Tt, ht, Ot) {
      if (w) {
        var Ee = w.scrollTrigger, Ut = w.duration(), fe = Ee.end - Ee.start;
        P = Ee.start + fe * P / Ut, Tt = Ee.start + fe * Tt / Ut;
      }
      C.refresh(!1, !1, {
        start: jp(P, ht && !!C._startClamp),
        end: jp(Tt, ht && !!C._endClamp)
      }, Ot), C.update();
    }, C.adjustPinSpacing = function(P) {
      if (ze && P) {
        var Tt = ze.indexOf(K.d) + 1;
        ze[Tt] = parseFloat(ze[Tt]) + P + Pe, ze[1] = parseFloat(ze[1]) + P + Pe, Ar(ze);
      }
    }, C.disable = function(P, Tt) {
      if (P !== !1 && C.revert(!0, !0), C.enabled && (C.enabled = C.isActive = !1, Tt || gt && gt.pause(), pl = 0, yt && (yt.uncache = 1), Lt && al(h, "refreshInit", Lt), Xl && (Xl.pause(), vt.tween && vt.tween.kill() && (vt.tween = 0)), !_t)) {
        for (var ht = Ht.length; ht--; )
          if (Ht[ht].scroller === I && Ht[ht] !== C)
            return;
        al(I, "resize", Yc), _t || al(I, "scroll", _r);
      }
    }, C.kill = function(P, Tt) {
      C.disable(P, Tt), gt && !Tt && gt.kill(), g && delete z0[g];
      var ht = Ht.indexOf(C);
      ht >= 0 && Ht.splice(ht, 1), ht === Rl && Fs > 0 && Rl--, ht = 0, Ht.forEach(function(Ot) {
        return Ot.scroller === C.scroller && (ht = 1);
      }), ht || Ul || Ni || (C.scroll.rec = 0), c && (c.scrollTrigger = null, P && c.revert({
        kill: !1
      }), Tt || c.kill()), De && [De, _e, Y, Dt].forEach(function(Ot) {
        return Ot.parentNode && Ot.parentNode.removeChild(Ot);
      }), Jc === C && (Jc = 0), S && (yt && (yt.uncache = 1), ht = 0, Ht.forEach(function(Ot) {
        return Ot.pin === S && ht++;
      }), ht || (yt.spacer = 0)), i.onKill && i.onKill(C);
    }, Ht.push(C), C.enable(!1, !1), Vn && Vn(C), c && c.add && !Kt) {
      var Rt = C.update;
      C.update = function() {
        C.update = Rt, Yt.cache++, xt || me || C.refresh();
      }, ut.delayedCall(0.01, C.update), Kt = 0.01, xt = me = 0;
    } else
      C.refresh();
    S && FS();
  }, h.register = function(i) {
    return pr || (ut = i || my(), dy() && window.document && h.enable(), pr = wc), pr;
  }, h.defaults = function(i) {
    if (i)
      for (var c in i)
        Bs[c] = i[c];
    return Bs;
  }, h.disable = function(i, c) {
    wc = 0, Ht.forEach(function(o) {
      return o[c ? "kill" : "disable"](i);
    }), al(qt, "wheel", _r), al(ne, "scroll", _r), clearInterval(Us), al(ne, "touchcancel", da), al(It, "touchstart", da), qs(al, ne, "pointerdown,touchstart,mousedown", Zp), qs(al, ne, "pointerup,touchend,mouseup", Qp), fo.kill(), Hs(al);
    for (var s = 0; s < Yt.length; s += 3)
      Ys(al, Yt[s], Yt[s + 1]), Ys(al, Yt[s], Yt[s + 2]);
  }, h.enable = function() {
    if (qt = window, ne = document, En = ne.documentElement, It = ne.body, ut) {
      if (af = ut.utils.toArray, jc = ut.utils.clamp, O0 = ut.core.context || da, t0 = ut.core.suppressOverwrites || da, F0 = qt.history.scrollRestoration || "auto", x0 = qt.pageYOffset || 0, ut.core.globals("ScrollTrigger", h), It) {
        wc = 1, Cr = document.createElement("div"), Cr.style.height = "100vh", Cr.style.position = "absolute", Oy(), VS(), He.register(ut), h.isTouch = He.isTouch, yi = He.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), T0 = He.isTouch === 1, il(qt, "wheel", _r), J0 = [qt, ne, En, It], ut.matchMedia ? (h.matchMedia = function(_) {
          var v = ut.matchMedia(), b;
          for (b in _)
            v.add(b, _[b]);
          return v;
        }, ut.addEventListener("matchMediaInit", function() {
          Sy(), em();
        }), ut.addEventListener("matchMediaRevert", function() {
          return by();
        }), ut.addEventListener("matchMedia", function() {
          hu(0, 1), Su("matchMedia");
        }), ut.matchMedia().add("(orientation: portrait)", function() {
          return n0(), n0;
        })) : console.warn("Requires GSAP 3.11.0 or later"), n0(), il(ne, "scroll", _r);
        var i = It.hasAttribute("style"), c = It.style, s = c.borderTopStyle, o = ut.core.Animation.prototype, d, g;
        for (o.revert || Object.defineProperty(o, "revert", {
          value: function() {
            return this.time(-0.01, !0);
          }
        }), c.borderTopStyle = "solid", d = Xa(It), Ie.m = Math.round(d.top + Ie.sc()) || 0, wl.m = Math.round(d.left + wl.sc()) || 0, s ? c.borderTopStyle = s : c.removeProperty("border-top-style"), i || (It.setAttribute("style", ""), It.removeAttribute("style")), Us = setInterval(Jp, 250), ut.delayedCall(0.5, function() {
          return ws = 0;
        }), il(ne, "touchcancel", da), il(It, "touchstart", da), qs(il, ne, "pointerdown,touchstart,mousedown", Zp), qs(il, ne, "pointerup,touchend,mouseup", Qp), S0 = ut.utils.checkPrefix("transform"), $s.push(S0), pr = bl(), fo = ut.delayedCall(0.2, hu).pause(), vr = [ne, "visibilitychange", function() {
          var _ = qt.innerWidth, v = qt.innerHeight;
          ne.hidden ? (Xp = _, Gp = v) : (Xp !== _ || Gp !== v) && Yc();
        }, ne, "DOMContentLoaded", hu, qt, "load", hu, qt, "resize", Yc], Hs(il), Ht.forEach(function(_) {
          return _.enable(0, 1);
        }), g = 0; g < Yt.length; g += 3)
          Ys(al, Yt[g], Yt[g + 1]), Ys(al, Yt[g], Yt[g + 2]);
      } else if (ne) {
        var y = function _() {
          h.enable(), ne.removeEventListener("DOMContentLoaded", _);
        };
        ne.addEventListener("DOMContentLoaded", y);
      }
    }
  }, h.config = function(i) {
    "limitCallbacks" in i && (e0 = !!i.limitCallbacks);
    var c = i.syncInterval;
    c && clearInterval(Us) || (Us = c) && setInterval(Jp, c), "ignoreMobileResize" in i && (T0 = h.isTouch === 1 && i.ignoreMobileResize), "autoRefreshEvents" in i && (Hs(al) || Hs(il, i.autoRefreshEvents || "none"), sy = (i.autoRefreshEvents + "").indexOf("resize") === -1);
  }, h.scrollerProxy = function(i, c) {
    var s = kl(i), o = Yt.indexOf(s), d = Eu(s);
    ~o && Yt.splice(o, d ? 6 : 2), c && (d ? pa.unshift(qt, c, It, c, En, c) : pa.unshift(s, c));
  }, h.clearMatchMedia = function(i) {
    Ht.forEach(function(c) {
      return c._ctx && c._ctx.query === i && c._ctx.kill(!0, !0);
    });
  }, h.isInViewport = function(i, c, s) {
    var o = (vn(i) ? kl(i) : i).getBoundingClientRect(), d = o[s ? pu : vu] * c || 0;
    return s ? o.right - d > 0 && o.left + d < qt.innerWidth : o.bottom - d > 0 && o.top + d < qt.innerHeight;
  }, h.positionInViewport = function(i, c, s) {
    vn(i) && (i = kl(i));
    var o = i.getBoundingClientRect(), d = o[s ? pu : vu], g = c == null ? d / 2 : c in oo ? oo[c] * d : ~c.indexOf("%") ? parseFloat(c) * d / 100 : parseFloat(c) || 0;
    return s ? (o.left + g) / qt.innerWidth : (o.top + g) / qt.innerHeight;
  }, h.killAll = function(i) {
    if (Ht.slice(0).forEach(function(s) {
      return s.vars.id !== "ScrollSmoother" && s.kill();
    }), i !== !0) {
      var c = bu.killAll || [];
      bu = {}, c.forEach(function(s) {
        return s();
      });
    }
  }, h;
})();
Bt.version = "3.15.1";
Bt.saveStyles = function(h) {
  return h ? af(h).forEach(function(a) {
    if (a && a.style) {
      var r = pn.indexOf(a);
      r >= 0 && pn.splice(r, 5), pn.push(a, a.style.cssText, a.getBBox && a.getAttribute("transform"), ut.core.getCache(a), O0());
    }
  }) : pn;
};
Bt.revert = function(h, a) {
  return em(!h, a);
};
Bt.create = function(h, a) {
  return new Bt(h, a);
};
Bt.refresh = function(h) {
  return h ? Yc(!0) : (pr || Bt.register()) && hu(!0);
};
Bt.update = function(h) {
  return ++Yt.cache && Va(h === !0 ? 2 : 0);
};
Bt.clearScrollMemory = Ty;
Bt.maxScroll = function(h, a) {
  return _a(h, a ? wl : Ie);
};
Bt.getScrollFunc = function(h, a) {
  return wi(kl(h), a ? wl : Ie);
};
Bt.getById = function(h) {
  return z0[h];
};
Bt.getAll = function() {
  return Ht.filter(function(h) {
    return h.vars.id !== "ScrollSmoother";
  });
};
Bt.isScrolling = function() {
  return !!Gn;
};
Bt.snapDirectional = tm;
Bt.addEventListener = function(h, a) {
  var r = bu[h] || (bu[h] = []);
  ~r.indexOf(a) || r.push(a);
};
Bt.removeEventListener = function(h, a) {
  var r = bu[h], i = r && r.indexOf(a);
  i >= 0 && r.splice(i, 1);
};
Bt.batch = function(h, a) {
  var r = [], i = {}, c = a.interval || 0.016, s = a.batchMax || 1e9, o = function(y, _) {
    var v = [], b = [], S = ut.delayedCall(c, function() {
      _(v, b), v = [], b = [];
    }).pause();
    return function(x) {
      v.length || S.restart(!0), v.push(x.trigger), b.push(x), s <= v.length && S.progress(1);
    };
  }, d;
  for (d in a)
    i[d] = d.substr(0, 2) === "on" && Tl(a[d]) && d !== "onRefreshInit" ? o(d, a[d]) : a[d];
  return Tl(s) && (s = s(), il(Bt, "refresh", function() {
    return s = a.batchMax();
  })), af(h).forEach(function(g) {
    var y = {};
    for (d in i)
      y[d] = i[d];
    y.trigger = g, r.push(Bt.create(y));
  }), r;
};
var tv = function(a, r, i, c) {
  return r > c ? a(c) : r < 0 && a(0), i > c ? (c - r) / (i - r) : i < 0 ? r / (r - i) : 1;
}, i0 = function h(a, r) {
  r === !0 ? a.style.removeProperty("touch-action") : a.style.touchAction = r === !0 ? "auto" : r ? "pan-" + r + (He.isTouch ? " pinch-zoom" : "") : "none", a === En && h(It, r);
}, Vs = {
  auto: 1,
  scroll: 1
}, t3 = function(a) {
  var r = a.event, i = a.target, c = a.axis, s = (r.changedTouches ? r.changedTouches[0] : r).target, o = s._gsap || ut.core.getCache(s), d = bl(), g;
  if (!o._isScrollT || d - o._isScrollT > 2e3) {
    for (; s && s !== It && (s.scrollHeight <= s.clientHeight && s.scrollWidth <= s.clientWidth || !(Vs[(g = Bn(s)).overflowY] || Vs[g.overflowX])); )
      s = s.parentNode;
    o._isScroll = s && s !== i && !Eu(s) && (Vs[(g = Bn(s)).overflowY] || Vs[g.overflowX]), o._isScrollT = d;
  }
  (o._isScroll || c === "x") && (r.stopPropagation(), r._gsapAllow = !0);
}, zy = function(a, r, i, c) {
  return He.create({
    target: a,
    capture: !0,
    debounce: !1,
    lockAxis: !0,
    type: r,
    onWheel: c = c && t3,
    onPress: c,
    onDrag: c,
    onScroll: c,
    onEnable: function() {
      return i && il(ne, He.eventTypes[0], lv, !1, !0);
    },
    onDisable: function() {
      return al(ne, He.eventTypes[0], lv, !0);
    }
  });
}, e3 = /(input|label|select|textarea)/i, ev, lv = function(a) {
  var r = e3.test(a.target.tagName);
  (r || ev) && (a._gsapAllow = !0, ev = r);
}, l3 = function(a) {
  su(a) || (a = {}), a.preventDefault = a.isNormalizer = a.allowClicks = !0, a.type || (a.type = "wheel,touch"), a.debounce = !!a.debounce, a.id = a.id || "normalizer";
  var r = a, i = r.normalizeScrollX, c = r.momentum, s = r.allowNestedScroll, o = r.onRelease, d, g, y = kl(a.target) || En, _ = ut.core.globals().ScrollSmoother, v = _ && _.get(), b = yi && (a.content && kl(a.content) || v && a.content !== !1 && !v.smooth() && v.content()), S = wi(y, Ie), x = wi(y, wl), T = 1, R = (He.isTouch && qt.visualViewport ? qt.visualViewport.scale * qt.visualViewport.width : qt.outerWidth) / qt.innerWidth, X = 0, L = Tl(c) ? function() {
    return c(d);
  } : function() {
    return c || 2.8;
  }, Z, B, G = zy(y, a.type, !0, s), W = function() {
    return B = !1;
  }, w = da, Q = da, F = function() {
    g = _a(y, Ie), Q = jc(yi ? 1 : 0, g), i && (w = jc(0, _a(y, wl))), Z = yu;
  }, K = function() {
    b._gsap.y = Hc(parseFloat(b._gsap.y) + S.offset) + "px", b.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(b._gsap.y) + ", 0, 1)", S.offset = S.cacheID = 0;
  }, dt = function() {
    if (B) {
      requestAnimationFrame(W);
      var tt = Hc(d.deltaY / 2), ot = Q(S.v - tt);
      if (b && ot !== S.v + S.offset) {
        S.offset = ot - S.v;
        var C = Hc((parseFloat(b && b._gsap.y) || 0) - S.offset);
        b.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + C + ", 0, 1)", b._gsap.y = C + "px", S.cacheID = Yt.cache, Va();
      }
      return !0;
    }
    S.offset && K(), B = !0;
  }, I, zt, _t, mt, J = function() {
    F(), I.isActive() && I.vars.scrollY > g && (S() > g ? I.progress(1) && S(g) : I.resetTo("scrollY", g));
  };
  return b && ut.set(b, {
    y: "+=0"
  }), a.ignoreCheck = function($) {
    return yi && $.type === "touchmove" && dt() || T > 1.05 && $.type !== "touchstart" || d.isGesturing || $.touches && $.touches.length > 1;
  }, a.onPress = function() {
    B = !1;
    var $ = T;
    T = Hc((qt.visualViewport && qt.visualViewport.scale || 1) / R), I.pause(), $ !== T && i0(y, T > 1.01 ? !0 : i ? !1 : "x"), zt = x(), _t = S(), F(), Z = yu;
  }, a.onRelease = a.onGestureStart = function($, tt) {
    if (S.offset && K(), !tt)
      mt.restart(!0);
    else {
      Yt.cache++;
      var ot = L(), C, Lt;
      i && (C = x(), Lt = C + ot * 0.05 * -$.velocityX / 0.227, ot *= tv(x, C, Lt, _a(y, wl)), I.vars.scrollX = w(Lt)), C = S(), Lt = C + ot * 0.05 * -$.velocityY / 0.227, ot *= tv(S, C, Lt, _a(y, Ie)), I.vars.scrollY = Q(Lt), I.invalidate().duration(ot).play(0.01), (yi && I.vars.scrollY >= g || C >= g - 1) && ut.to({}, {
        onUpdate: J,
        duration: ot
      });
    }
    o && o($);
  }, a.onWheel = function() {
    I._ts && I.pause(), bl() - X > 1e3 && (Z = 0, X = bl());
  }, a.onChange = function($, tt, ot, C, Lt) {
    if (yu !== Z && F(), tt && i && x(w(C[2] === tt ? zt + ($.startX - $.x) : x() + tt - C[1])), ot) {
      S.offset && K();
      var de = Lt[2] === ot, Je = de ? _t + $.startY - $.y : S() + ot - Lt[1], M = Q(Je);
      de && Je !== M && (_t += M - Je), S(M);
    }
    (ot || tt) && Va();
  }, a.onEnable = function() {
    i0(y, i ? !1 : "x"), Bt.addEventListener("refresh", J), il(qt, "resize", J), S.smooth && (S.target.style.scrollBehavior = "auto", S.smooth = x.smooth = !1), G.enable();
  }, a.onDisable = function() {
    i0(y, !0), al(qt, "resize", J), Bt.removeEventListener("refresh", J), G.kill();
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
Bt.sort = function(h) {
  if (Tl(h))
    return Ht.sort(h);
  var a = qt.pageYOffset || 0;
  return Bt.getAll().forEach(function(r) {
    return r._sortY = r.trigger ? a + r.trigger.getBoundingClientRect().top : r.start + qt.innerHeight;
  }), Ht.sort(h || function(r, i) {
    return (r.vars.refreshPriority || 0) * -1e6 + (r.vars.containerAnimation ? 1e6 : r._sortY) - ((i.vars.containerAnimation ? 1e6 : i._sortY) + (i.vars.refreshPriority || 0) * -1e6);
  });
};
Bt.observe = function(h) {
  return new He(h);
};
Bt.normalizeScroll = function(h) {
  if (typeof h > "u")
    return Dl;
  if (h === !0 && Dl)
    return Dl.enable();
  if (h === !1) {
    Dl && Dl.kill(), Dl = h;
    return;
  }
  var a = h instanceof He ? h : l3(h);
  return Dl && Dl.target === a.target && Dl.kill(), Eu(a.target) && (Dl = a), a;
};
Bt.core = {
  // smaller file size way to leverage in ScrollSmoother and Observer
  _getVelocityProp: b0,
  _inputObserver: zy,
  _scrollers: Yt,
  _proxies: pa,
  bridge: {
    // when normalizeScroll sets the scroll position (ss = setScroll)
    ss: function() {
      Gn || Su("scrollStart"), Gn = bl();
    },
    // a way to get the _refreshing value in Observer
    ref: function() {
      return El;
    }
  }
};
my() && ut.registerPlugin(Bt);
function n3() {
  const h = Mt.categories.slice(0, 3).map((a) => a.name);
  return /* @__PURE__ */ E.createElement("p", { className: "landing-store-intro" }, Kl === "fa" ? "چارسو، فروشگاه آنلاین برای پیدا کردن و خرید انتخاب‌های تازه." : "CHARSU is your online store for discovering and shopping new finds.", h.length > 0 && /* @__PURE__ */ E.createElement("span", null, h.join(Kl === "fa" ? "، " : " · ")));
}
function a3() {
  const h = Mt.products.slice(0, 4);
  return h.length ? /* @__PURE__ */ E.createElement("section", { className: "landing-products", "aria-labelledby": "landing-products-title" }, /* @__PURE__ */ E.createElement("div", { className: "landing-products-heading" }, /* @__PURE__ */ E.createElement("div", null, /* @__PURE__ */ E.createElement("span", { className: "eyebrow" }, Kl === "fa" ? "از محصولات چارسو" : "FROM THE CHARSU COLLECTION"), /* @__PURE__ */ E.createElement("h2", { id: "landing-products-title" }, Kl === "fa" ? "انتخاب بعدی‌تان را پیدا کنید." : "Find your next pick."), /* @__PURE__ */ E.createElement("p", null, Kl === "fa" ? "چند مورد از تازه‌ترین محصولات فروشگاه." : "A few of the latest arrivals in our store.")), /* @__PURE__ */ E.createElement("a", { href: Mt.shopUrl }, Kl === "fa" ? "همه محصولات" : "View all products", /* @__PURE__ */ E.createElement(ke, { kind: "arrow", size: 17 }))), /* @__PURE__ */ E.createElement("div", { className: "landing-products-grid" }, h.map((a) => /* @__PURE__ */ E.createElement("article", { className: "landing-product", key: a.id }, /* @__PURE__ */ E.createElement("a", { className: "landing-product-image", href: a.url }, /* @__PURE__ */ E.createElement(uv, { product: a, loading: "lazy" })), /* @__PURE__ */ E.createElement("div", { className: "landing-product-copy" }, /* @__PURE__ */ E.createElement("span", null, a.category), /* @__PURE__ */ E.createElement("h3", null, /* @__PURE__ */ E.createElement("a", { href: a.url }, a.name)), /* @__PURE__ */ E.createElement("div", null, /* @__PURE__ */ E.createElement("strong", { dir: "ltr" }, iv.format(Number(a.price))), /* @__PURE__ */ E.createElement("a", { className: "landing-product-details", href: a.url, "aria-label": `${Kl === "fa" ? "مشاهده محصول" : "View product"}: ${a.name}` }, /* @__PURE__ */ E.createElement(ke, { kind: "diagonal", size: 19 })))))))) : null;
}
Ei.registerPlugin(Bt);
function u0({ x: h = 0, y: a = 0, scale: r = 1 }) {
  return /* @__PURE__ */ E.createElement("g", { transform: `translate(${h} ${a}) scale(${r})` }, /* @__PURE__ */ E.createElement("path", { d: "m0 36 85-40 90 40-86 44Z", fill: "url(#box-top)" }), /* @__PURE__ */ E.createElement("path", { d: "M0 36v102l89 44V80Z", fill: "url(#box-front)" }), /* @__PURE__ */ E.createElement("path", { d: "m89 80 86-44v102l-86 44Z", fill: "#d88338" }), /* @__PURE__ */ E.createElement("path", { d: "m64 6 26-12 24 12-88 43v30L0 66V49Z", fill: "#ffd7a5", opacity: ".9" }), /* @__PURE__ */ E.createElement("path", { d: "m89 80 27-14v102l-27 14Z", fill: "#f9c387" }), /* @__PURE__ */ E.createElement("rect", { x: "18", y: "82", width: "44", height: "36", rx: "4", fill: "#fff5df", transform: "skewY(26)" }), /* @__PURE__ */ E.createElement("path", { d: "M30 103v-12h18v12M34 91v-5a5 5 0 0 1 10 0v5", stroke: "#b96c2e", strokeWidth: "3", fill: "none", transform: "skewY(26)" }));
}
function i3() {
  return /* @__PURE__ */ E.createElement("g", null, /* @__PURE__ */ E.createElement("path", { d: "M-74 13v-35a74 74 0 0 1 148 0v35", stroke: "#fb9e4c", strokeWidth: "23", fill: "none" }), /* @__PURE__ */ E.createElement("path", { d: "M-74 0v-22a74 74 0 0 1 148 0V0", stroke: "#ffd1a0", strokeWidth: "5", fill: "none" }), /* @__PURE__ */ E.createElement("rect", { x: "-97", y: "0", width: "44", height: "80", rx: "19", fill: "url(#orange)" }), /* @__PURE__ */ E.createElement("rect", { x: "53", y: "0", width: "44", height: "80", rx: "19", fill: "url(#orange)" }), /* @__PURE__ */ E.createElement("rect", { x: "-57", y: "7", width: "15", height: "68", rx: "7", fill: "#33333a" }), /* @__PURE__ */ E.createElement("rect", { x: "42", y: "7", width: "15", height: "68", rx: "7", fill: "#33333a" }));
}
function u3({ step: h, progress: a }) {
  const r = Math.min(1, Math.max(0, a * 4 - h));
  return /* @__PURE__ */ E.createElement("svg", { className: "journey-art", viewBox: "0 0 900 490", fill: "none", "aria-hidden": "true", style: { "--travel": r } }, /* @__PURE__ */ E.createElement("defs", null, /* @__PURE__ */ E.createElement("linearGradient", { id: "orange", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ E.createElement("stop", { stopColor: "#ffd3a2" }), /* @__PURE__ */ E.createElement("stop", { offset: ".45", stopColor: "#ff9b45" }), /* @__PURE__ */ E.createElement("stop", { offset: "1", stopColor: "#d9661f" })), /* @__PURE__ */ E.createElement("linearGradient", { id: "screen", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ E.createElement("stop", { stopColor: "#30303a" }), /* @__PURE__ */ E.createElement("stop", { offset: "1", stopColor: "#111117" })), /* @__PURE__ */ E.createElement("linearGradient", { id: "box-top" }, /* @__PURE__ */ E.createElement("stop", { stopColor: "#ffcf94" }), /* @__PURE__ */ E.createElement("stop", { offset: "1", stopColor: "#edaa61" })), /* @__PURE__ */ E.createElement("linearGradient", { id: "box-front", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ E.createElement("stop", { stopColor: "#efb271" }), /* @__PURE__ */ E.createElement("stop", { offset: "1", stopColor: "#d9883a" })), /* @__PURE__ */ E.createElement("radialGradient", { id: "ground" }, /* @__PURE__ */ E.createElement("stop", { stopColor: "#ff8c3930" }), /* @__PURE__ */ E.createElement("stop", { offset: "1", stopColor: "#ff8c3900" })), /* @__PURE__ */ E.createElement("filter", { id: "shadow" }, /* @__PURE__ */ E.createElement("feDropShadow", { dx: "0", dy: "16", stdDeviation: "16", floodOpacity: ".25" }))), /* @__PURE__ */ E.createElement("ellipse", { cx: "450", cy: "416", rx: "355", ry: "60", fill: "url(#ground)" }), /* @__PURE__ */ E.createElement("path", { d: "M80 420h740", stroke: "#ffffff0a" }), /* @__PURE__ */ E.createElement("g", { className: `story-scene step-1 ${h === 0 ? "scene-active" : ""}` }, /* @__PURE__ */ E.createElement("circle", { cx: "465", cy: "230", r: "174", stroke: "#ffac5d10" }), /* @__PURE__ */ E.createElement("circle", { cx: "465", cy: "230", r: "204", stroke: "#ffac5d08" }), /* @__PURE__ */ E.createElement("g", { filter: "url(#shadow)" }, /* @__PURE__ */ E.createElement("path", { d: "M211 119a18 18 0 0 1 18-18h432a18 18 0 0 1 18 18v266H211Z", fill: "#45454d" }), /* @__PURE__ */ E.createElement("path", { d: "M225 123h440v247H225Z", fill: "url(#screen)" }), /* @__PURE__ */ E.createElement("path", { d: "M170 385h550l-33 25H206Z", fill: "#66656b" }), /* @__PURE__ */ E.createElement("path", { d: "M385 385h120l-10 8H394Z", fill: "#29292e" })), /* @__PURE__ */ E.createElement("rect", { x: "245", y: "142", width: "93", height: "9", rx: "4", fill: "#eeeeef" }), /* @__PURE__ */ E.createElement("rect", { x: "570", y: "142", width: "70", height: "7", rx: "3", fill: "#595961" }), /* @__PURE__ */ E.createElement("rect", { x: "245", y: "173", width: "220", height: "176", rx: "16", fill: "#fce9d8" }), /* @__PURE__ */ E.createElement("g", { transform: "translate(355 248) scale(.66)" }, /* @__PURE__ */ E.createElement(i3, null)), /* @__PURE__ */ E.createElement("rect", { x: "492", y: "187", width: "125", height: "10", rx: "5", fill: "#eeeef0" }), /* @__PURE__ */ E.createElement("rect", { x: "492", y: "211", width: "103", height: "6", rx: "3", fill: "#73737d" }), /* @__PURE__ */ E.createElement("rect", { x: "492", y: "225", width: "120", height: "6", rx: "3", fill: "#55555e" }), /* @__PURE__ */ E.createElement("rect", { x: "492", y: "258", width: "68", height: "13", rx: "4", fill: "#ffb56b" }), /* @__PURE__ */ E.createElement("rect", { x: "492", y: "295", width: "145", height: "37", rx: "18", fill: "url(#orange)" }), /* @__PURE__ */ E.createElement("path", { d: "M516 307h11l2 12h-15l2-12Zm2 0v-2a4 4 0 0 1 8 0v2", stroke: "#3e2110", strokeWidth: "1.8" }), /* @__PURE__ */ E.createElement("path", { className: "illustrated-cursor", d: "m607 315 6 33 9-12 14-3Z", fill: "#fff", stroke: "#111", strokeWidth: "2" }), /* @__PURE__ */ E.createElement("g", { className: "floating-chip", transform: "translate(680 219)" }, /* @__PURE__ */ E.createElement("rect", { width: "92", height: "92", rx: "27", fill: "#24242d", stroke: "#4e4438" }), /* @__PURE__ */ E.createElement("path", { d: "M28 36h37l-4 27H31l-3-27ZM36 36v-5a10 10 0 0 1 20 0v5", stroke: "#ffb374", strokeWidth: "3" }), /* @__PURE__ */ E.createElement("circle", { cx: "75", cy: "12", r: "15", fill: "#ffad61" }), /* @__PURE__ */ E.createElement("path", { d: "m69 12 4 4 7-8", stroke: "#352014", strokeWidth: "2" })), /* @__PURE__ */ E.createElement("circle", { cx: "180", cy: "238", r: "7", fill: "#ffad61" }), /* @__PURE__ */ E.createElement("circle", { cx: "735", cy: "128", r: "4", fill: "#fff", opacity: ".5" })), /* @__PURE__ */ E.createElement("g", { className: `story-scene step-2 ${h === 1 ? "scene-active" : ""}` }, /* @__PURE__ */ E.createElement("path", { d: "M165 392h560", stroke: "#52505a", strokeWidth: "8", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("path", { d: "M220 400v45M670 400v45", stroke: "#35343d", strokeWidth: "10" }), /* @__PURE__ */ E.createElement("g", { className: "packing-parcel", filter: "url(#shadow)" }, /* @__PURE__ */ E.createElement(u0, { x: 327, y: 150, scale: 1.35 })), /* @__PURE__ */ E.createElement("path", { className: "packing-hand", d: "m213 136 87 14 60 48-21 29-70-33-68-5", stroke: "#edb78c", strokeWidth: "30", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("path", { d: "m690 174-65-5-60 34", stroke: "#e4aa80", strokeWidth: "30", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("path", { d: "m712 170-27 60-47-14 28-60Z", fill: "#ffb369" }), /* @__PURE__ */ E.createElement("path", { d: "M412 120h85", stroke: "#ffd4a7", strokeWidth: "20", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("circle", { cx: "620", cy: "114", r: "34", fill: "#24242e", stroke: "#65503a" }), /* @__PURE__ */ E.createElement("path", { d: "m605 114 11 11 20-24", stroke: "#ffb474", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("path", { d: "M214 302h65M219 319h43", stroke: "#62616b", strokeWidth: "5", strokeLinecap: "round" })), /* @__PURE__ */ E.createElement("g", { className: `story-scene step-3 ${h === 2 ? "scene-active" : ""}` }, /* @__PURE__ */ E.createElement("path", { d: "M120 386h660", stroke: "#44414b", strokeWidth: "4" }), /* @__PURE__ */ E.createElement("path", { className: "road-dashes", d: "M120 427h110m70 0h100m70 0h100m70 0h110", stroke: "#8c7565", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("path", { d: "M170 355V188m0 8-45 70h90Z", fill: "#25252e", stroke: "#36353f", strokeWidth: "5" }), /* @__PURE__ */ E.createElement("path", { d: "M748 351V155m0 8-50 96h100Z", fill: "#25252e", stroke: "#36353f", strokeWidth: "5" }), /* @__PURE__ */ E.createElement("g", { className: "delivery-van", filter: "url(#shadow)" }, /* @__PURE__ */ E.createElement("path", { d: "M255 176q0-20 20-20h260v206H255Z", fill: "url(#orange)" }), /* @__PURE__ */ E.createElement("path", { d: "M535 213h74l65 71v78H535Z", fill: "#f6a252" }), /* @__PURE__ */ E.createElement("path", { d: "M554 229h47l44 52h-91Z", fill: "#252832" }), /* @__PURE__ */ E.createElement("path", { d: "M255 327h419v35H255Z", fill: "#cf6a2a" }), /* @__PURE__ */ E.createElement("rect", { x: "570", y: "300", width: "27", height: "7", rx: "3", fill: "#7b431f" }), /* @__PURE__ */ E.createElement("rect", { x: "658", y: "303", width: "16", height: "14", rx: "4", fill: "#ffe6bd" }), /* @__PURE__ */ E.createElement("circle", { cx: "332", cy: "361", r: "37", fill: "#15151c" }), /* @__PURE__ */ E.createElement("circle", { cx: "332", cy: "361", r: "20", fill: "#6b6970" }), /* @__PURE__ */ E.createElement("circle", { cx: "332", cy: "361", r: "9", fill: "#b2a9a1" }), /* @__PURE__ */ E.createElement("circle", { cx: "605", cy: "361", r: "37", fill: "#15151c" }), /* @__PURE__ */ E.createElement("circle", { cx: "605", cy: "361", r: "20", fill: "#6b6970" }), /* @__PURE__ */ E.createElement("circle", { cx: "605", cy: "361", r: "9", fill: "#b2a9a1" }), /* @__PURE__ */ E.createElement("g", { transform: "translate(363 212) scale(.42)" }, /* @__PURE__ */ E.createElement(u0, null)), /* @__PURE__ */ E.createElement("path", { d: "M286 290h59M286 306h42", stroke: "#ffe1bc", strokeWidth: "7", strokeLinecap: "round" })), /* @__PURE__ */ E.createElement("path", { className: "speed-lines", d: "M190 237h43M164 266h68M197 297h36", stroke: "#f5b475", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("circle", { cx: "668", cy: "113", r: "21", stroke: "#ffb16a", strokeWidth: "2" }), /* @__PURE__ */ E.createElement("path", { d: "M668 100v13l8 5", stroke: "#ffb16a", strokeWidth: "2", strokeLinecap: "round" })), /* @__PURE__ */ E.createElement("g", { className: `story-scene step-4 ${h === 3 ? "scene-active" : ""}` }, /* @__PURE__ */ E.createElement("path", { d: "m425 169 149-111 151 111v245H425Z", fill: "#24242e" }), /* @__PURE__ */ E.createElement("path", { d: "m397 174 177-135 180 135", stroke: "#46434d", strokeWidth: "13", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ E.createElement("rect", { x: "557", y: "220", width: "103", height: "194", rx: "9", fill: "#ffd2a1" }), /* @__PURE__ */ E.createElement("rect", { x: "575", y: "240", width: "68", height: "143", rx: "4", fill: "#e8ab70" }), /* @__PURE__ */ E.createElement("circle", { cx: "636", cy: "313", r: "4", fill: "#654121" }), /* @__PURE__ */ E.createElement("rect", { x: "457", y: "207", width: "62", height: "75", rx: "7", fill: "#ffb86a" }), /* @__PURE__ */ E.createElement("path", { d: "M488 208v74m-30-38h61", stroke: "#3e3740", strokeWidth: "6" }), /* @__PURE__ */ E.createElement("path", { d: "M420 414h324", stroke: "#6e5b50", strokeWidth: "9", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("ellipse", { cx: "381", cy: "423", rx: "93", ry: "14", fill: "#0004" }), /* @__PURE__ */ E.createElement("g", { className: "happy-person" }, /* @__PURE__ */ E.createElement("path", { d: "m351 331-9 79m53-79 13 79", stroke: "#707586", strokeWidth: "24", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("path", { d: "M333 413h25m43 0h27", stroke: "#ded2c2", strokeWidth: "12", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("path", { d: "M338 245q38-28 75 0l9 90h-94Z", fill: "url(#orange)" }), /* @__PURE__ */ E.createElement("rect", { x: "364", y: "220", width: "22", height: "29", rx: "9", fill: "#e8ad82" }), /* @__PURE__ */ E.createElement("ellipse", { cx: "375", cy: "195", rx: "34", ry: "43", fill: "#efbc95" }), /* @__PURE__ */ E.createElement("path", { d: "M340 194q-11-64 42-54 45-3 30 64l-14-29q-17 13-48 2Z", fill: "#49382f" }), /* @__PURE__ */ E.createElement("path", { d: "m359 195 6-2m19 0 6 2", stroke: "#4a3027", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("path", { d: "M365 210q12 13 23-2", stroke: "#884528", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("path", { className: "happy-arm", d: "m339 258-35 31-28-44", stroke: "#e9b187", strokeWidth: "16", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("path", { d: "m412 256 25 38-27 22", stroke: "#e9b187", strokeWidth: "16", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("g", { transform: "translate(351 266) scale(.43)" }, /* @__PURE__ */ E.createElement(u0, null))), /* @__PURE__ */ E.createElement("g", { className: "confetti" }, /* @__PURE__ */ E.createElement("path", { d: "m277 146 10 12m170-37-8 15m-153 50-14 4m167-15 11 7m-89-75 3 13", stroke: "#ffc16e", strokeWidth: "5", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("path", { d: "M469 217c-14-18-29 6 0 21 28-16 13-39 0-21Z", fill: "#ed9f7e" })), /* @__PURE__ */ E.createElement("path", { d: "M720 361v48m-15-35q-17-30-4-36 20 2 19 38m0 8q7-35 23-29 13 17-20 37", stroke: "#8e947d", strokeWidth: "7", strokeLinecap: "round" }), /* @__PURE__ */ E.createElement("path", { d: "m695 396 9 24h34l8-24Z", fill: "#b97749" })));
}
function r3() {
  const [h, a] = Sr.useState(0), r = Sr.useRef(null), i = Math.min(3, Math.floor(h * 4));
  return Sr.useLayoutEffect(() => {
    const c = r.current, s = window.matchMedia("(prefers-reduced-motion: reduce)").matches, o = Ei.context(() => {
      const g = Ei.utils.toArray(".story-scene"), y = Ei.timeline({ paused: !0, defaults: { ease: "power2.inOut" } });
      Ei.set(g, { autoAlpha: 0, transformOrigin: "50% 50%" }), Ei.set(g[0], { autoAlpha: 1 });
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
      let b = 0;
      const S = { position: 0 };
      Ei.to(S, {
        position: 1,
        ease: "none",
        onUpdate: () => {
          b = Math.max(b, S.position), y.progress(b), a(b);
        },
        scrollTrigger: {
          trigger: c,
          start: "top top",
          end: "+=3000",
          scrub: s ? !0 : 1,
          pin: !0,
          anticipatePin: 1,
          invalidateOnRefresh: !0,
          onLeaveBack: (x) => {
            x.getTween()?.progress(1), x.animation.progress(0), b = 0, S.position = 0, y.progress(0), a(0);
          }
        }
      });
    }, c);
    let d = !1;
    return document.fonts?.ready.then(() => {
      d || Bt.refresh();
    }), () => {
      d = !0, o.revert();
    };
  }, []), /* @__PURE__ */ E.createElement("main", { id: "main", className: "journey-main" }, /* @__PURE__ */ E.createElement("div", { className: "ambient ambient-one" }), /* @__PURE__ */ E.createElement("div", { className: "ambient ambient-two" }), /* @__PURE__ */ E.createElement("div", { className: "shell" }, /* @__PURE__ */ E.createElement("div", { className: "journey-heading" }, /* @__PURE__ */ E.createElement("div", null, /* @__PURE__ */ E.createElement("span", { className: "eyebrow" }, /* @__PURE__ */ E.createElement("i", null), St.eyebrow), /* @__PURE__ */ E.createElement("h1", null, St.title[0], /* @__PURE__ */ E.createElement("br", null), /* @__PURE__ */ E.createElement("span", null, St.title[1]))), /* @__PURE__ */ E.createElement("div", { className: "journey-intro" }, /* @__PURE__ */ E.createElement(n3, null), /* @__PURE__ */ E.createElement("a", { className: "primary-button", href: Mt.shopUrl }, St.enter, /* @__PURE__ */ E.createElement(ke, { kind: "arrow" })))), /* @__PURE__ */ E.createElement("div", { className: "journey-scroll-track" }, /* @__PURE__ */ E.createElement("section", { ref: r, className: "journey-console animation-section", "aria-label": St.journey, "data-stage": i, style: { "--journey-progress": h, "--stage-progress": Math.min(1, h * 4 - i) } }, /* @__PURE__ */ E.createElement("div", { className: "console-top" }, /* @__PURE__ */ E.createElement("span", { className: "console-brand" }, "CHARSU", /* @__PURE__ */ E.createElement("span", null, " / "), "STUDIO"), /* @__PURE__ */ E.createElement("span", { className: "journey-status" }, /* @__PURE__ */ E.createElement("i", null), h >= 1 ? St.journeyComplete : St.journeyInMotion), /* @__PURE__ */ E.createElement("span", { className: "scene-counter" }, zi.format(i + 1).padStart(2, "0"), /* @__PURE__ */ E.createElement("span", null, " / 04"))), /* @__PURE__ */ E.createElement("div", { className: "story-viewport", "data-step": i }, /* @__PURE__ */ E.createElement("div", { className: "scene-halo", style: { left: `${25 + h * 50}%` } }), /* @__PURE__ */ E.createElement(u3, { step: i, progress: h }), /* @__PURE__ */ E.createElement("div", { key: `caption-${i}`, className: "scene-caption", "aria-live": "polite" }, /* @__PURE__ */ E.createElement("span", { className: "caption-icon" }, /* @__PURE__ */ E.createElement(ke, { kind: ["bag", "box", "truck", "home"][i], size: 22 })), /* @__PURE__ */ E.createElement("span", null, St.step, " ", zi.format(i + 1)), /* @__PURE__ */ E.createElement("h2", null, St.steps[i]), /* @__PURE__ */ E.createElement("p", null, St.details[i])), /* @__PURE__ */ E.createElement("div", { className: "scroll-hint" }, /* @__PURE__ */ E.createElement("span", { className: "story-live-dot", "aria-hidden": "true" }), /* @__PURE__ */ E.createElement("span", null, h >= 1 ? St.journeyComplete : St.scrollJourney))), /* @__PURE__ */ E.createElement("ol", { className: "journey-steps", "aria-label": St.journey }, St.steps.map((c, s) => /* @__PURE__ */ E.createElement("li", { key: c, className: i === s ? "is-current" : s < i ? "is-complete" : "", "aria-current": i === s ? "step" : void 0 }, /* @__PURE__ */ E.createElement("span", { className: "step-icon" }, /* @__PURE__ */ E.createElement(ke, { kind: s < i ? "check" : ["bag", "box", "truck", "home"][s], size: 20 })), /* @__PURE__ */ E.createElement("span", null, /* @__PURE__ */ E.createElement("small", null, s < i ? St.stageComplete : `0${s + 1}`), c), /* @__PURE__ */ E.createElement("span", { className: "step-dot", "aria-hidden": "true" }, s < i ? "✓" : s < 3 ? "→" : "✦")))))), /* @__PURE__ */ E.createElement("div", { className: "journey-bottom" }, /* @__PURE__ */ E.createElement("p", null, St.simulation), /* @__PURE__ */ E.createElement("a", { href: Mt.shopUrl }, St.scroll, /* @__PURE__ */ E.createElement(ke, { kind: "diagonal", size: 16 }))), /* @__PURE__ */ E.createElement(a3, null)));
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
function c3() {
  return (Mt.filterParams || []).map(([h, a]) => /* @__PURE__ */ E.createElement("input", { key: `${h}-${a}`, type: "hidden", name: h, value: a }));
}
function Nc({ title: h, children: a }) {
  return /* @__PURE__ */ E.createElement("details", { className: "filter-section", open: !0 }, /* @__PURE__ */ E.createElement("summary", null, h, /* @__PURE__ */ E.createElement(ke, { kind: "chevron", size: 13 })), /* @__PURE__ */ E.createElement("div", { className: "filter-section-body" }, a));
}
function f3() {
  const h = Mt.filters || {}, a = (s) => h[s] || [], r = [];
  Mt.query && r.push({ key: "q", value: Mt.query, label: `${Ft.search}: ${Mt.query}` });
  for (const s of a("category")) {
    const o = Mt.categories.find((d) => String(d.id) === s);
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
  function c(s) {
    ["checkbox", "radio"].includes(s.target.type) && s.currentTarget.requestSubmit();
  }
  return /* @__PURE__ */ E.createElement("aside", { id: "shop-filters", className: "category-sidebar catalog-filters", "aria-label": Ft.filters }, /* @__PURE__ */ E.createElement("div", { className: "filter-heading" }, /* @__PURE__ */ E.createElement("strong", null, /* @__PURE__ */ E.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", "aria-hidden": "true" }, /* @__PURE__ */ E.createElement("path", { d: "M4 6h16M4 12h16M4 18h16M8 4v4M16 10v4M10 16v4" })), Ft.filters), /* @__PURE__ */ E.createElement("a", { href: Mt.shopUrl }, Ft.clear)), r.length > 0 && /* @__PURE__ */ E.createElement("div", { className: "filter-chips", "aria-label": Ft.selected }, r.map((s) => /* @__PURE__ */ E.createElement("a", { key: `${s.key}-${s.value}`, href: i(s), "aria-label": `${Ft.remove}: ${s.label}` }, /* @__PURE__ */ E.createElement("span", null, s.label), /* @__PURE__ */ E.createElement(ke, { kind: "close", size: 11 })))), /* @__PURE__ */ E.createElement("form", { className: "catalog-filter-form", action: Mt.shopUrl, method: "get", onChange: c }, /* @__PURE__ */ E.createElement("input", { type: "hidden", name: "q", value: Mt.query || "" }), /* @__PURE__ */ E.createElement("input", { type: "hidden", name: "sort", value: Mt.sort || "latest" }), /* @__PURE__ */ E.createElement(Nc, { title: Ft.category }, Mt.categories.map((s) => /* @__PURE__ */ E.createElement("label", { className: "filter-check", key: s.id }, /* @__PURE__ */ E.createElement("input", { type: "checkbox", name: "category", value: s.id, defaultChecked: a("category").includes(String(s.id)) }), /* @__PURE__ */ E.createElement("span", null, s.name))), !Mt.categories.length && /* @__PURE__ */ E.createElement("span", { className: "filter-muted" }, St.all)), /* @__PURE__ */ E.createElement(Nc, { title: Ft.price }, nv.map(([s, o]) => /* @__PURE__ */ E.createElement("label", { className: "filter-check", key: s }, /* @__PURE__ */ E.createElement("input", { type: "checkbox", name: "price", value: s, defaultChecked: a("price").includes(s) }), /* @__PURE__ */ E.createElement("span", { dir: "ltr" }, o))), /* @__PURE__ */ E.createElement("div", { className: "filter-price-range" }, /* @__PURE__ */ E.createElement("label", null, /* @__PURE__ */ E.createElement("input", { type: "number", name: "min_price", min: "0", max: "99999999.99", step: "0.01", defaultValue: h.min_price || "", placeholder: "0", "aria-label": `${Ft.price}: ${Ft.min}` }), /* @__PURE__ */ E.createElement("span", null, Ft.min)), /* @__PURE__ */ E.createElement("span", { "aria-hidden": "true" }, "–"), /* @__PURE__ */ E.createElement("label", null, /* @__PURE__ */ E.createElement("input", { type: "number", name: "max_price", min: "0", max: "99999999.99", step: "0.01", defaultValue: h.max_price || "", placeholder: "0", "aria-label": `${Ft.price}: ${Ft.max}` }), /* @__PURE__ */ E.createElement("span", null, Ft.max)), /* @__PURE__ */ E.createElement("button", { type: "submit", className: "filter-price-apply", "aria-label": Ft.apply, title: Ft.apply }, /* @__PURE__ */ E.createElement(ke, { kind: "arrow", size: 13 })))), /* @__PURE__ */ E.createElement(Nc, { title: Ft.color }, /* @__PURE__ */ E.createElement("div", { className: "filter-colors" }, av.map((s, o) => /* @__PURE__ */ E.createElement("label", { key: s, className: `filter-color filter-color-${s}` }, /* @__PURE__ */ E.createElement("input", { type: "checkbox", name: "color", value: s, defaultChecked: a("color").includes(s) }), /* @__PURE__ */ E.createElement("span", null, /* @__PURE__ */ E.createElement("i", { "aria-hidden": "true" }), Ft.colors[o]))))), /* @__PURE__ */ E.createElement(Nc, { title: Ft.rating }, /* @__PURE__ */ E.createElement("div", { className: "filter-ratings" }, [5, 4, 3, 2, 1].map((s) => /* @__PURE__ */ E.createElement("label", { className: "filter-rating", key: s }, /* @__PURE__ */ E.createElement("input", { type: "checkbox", name: "rating", value: s, checked: h.rating === String(s), "aria-label": Ft.ratingLabel(s), onChange: (o) => {
    o.stopPropagation(), window.location.assign(Ps({ rating: h.rating === String(s) ? "" : String(s), page: 1 }));
  } }), /* @__PURE__ */ E.createElement("span", { dir: "ltr" }, s < 5 ? "≥" : "", zi.format(s), /* @__PURE__ */ E.createElement("i", { "aria-hidden": "true" }, "★")))))), /* @__PURE__ */ E.createElement(Nc, { title: Ft.shipping }, ["regular", "economic", "next-day", "instant"].map((s, o) => /* @__PURE__ */ E.createElement("label", { className: "filter-check", key: s, title: o ? Ft.unavailable : void 0 }, /* @__PURE__ */ E.createElement("input", { type: "checkbox", name: "shipping", value: s, defaultChecked: a("shipping").includes(s), disabled: o > 0 }), /* @__PURE__ */ E.createElement("span", null, Ft.shippingNames[o]))))));
}
function s3() {
  const h = Kl === "fa" ? { products: "محصولات", newest: "جدیدترین", ratings: "امتیاز", low: "ارزان‌ترین", high: "گران‌ترین" } : { products: "Products", newest: "Newest", ratings: "Ratings", low: "Price ↑", high: "Price ↓" };
  return /* @__PURE__ */ E.createElement("main", { id: "main", className: "shop-layout shell shop-streamlined shop-dashboard" }, /* @__PURE__ */ E.createElement("nav", { className: "shop-icon-rail", "aria-label": St.menu }, /* @__PURE__ */ E.createElement("a", { href: Mt.homeUrl, title: St.home, "aria-label": St.home }, /* @__PURE__ */ E.createElement(ke, { kind: "home" })), /* @__PURE__ */ E.createElement("a", { href: Mt.shopUrl, className: "active", title: St.shop, "aria-label": St.shop, "aria-current": "page" }, /* @__PURE__ */ E.createElement(ke, { kind: "shop" })), /* @__PURE__ */ E.createElement("a", { href: "#shop-filters", title: St.categories, "aria-label": St.categories }, /* @__PURE__ */ E.createElement(ke, { kind: "grid" })), /* @__PURE__ */ E.createElement("a", { href: Mt.cartUrl, title: St.bag, "aria-label": St.bag }, /* @__PURE__ */ E.createElement(ke, { kind: "bag" })), /* @__PURE__ */ E.createElement("a", { href: Mt.contactUrl, title: St.contact, "aria-label": St.contact }, /* @__PURE__ */ E.createElement(ke, { kind: "contact" }))), /* @__PURE__ */ E.createElement(f3, null), /* @__PURE__ */ E.createElement("div", { className: "shop-content" }, /* @__PURE__ */ E.createElement("section", { className: "catalog-section", id: "catalog", "aria-label": St.recommendations }, /* @__PURE__ */ E.createElement("div", { className: "catalog-heading shop-results-toolbar" }, /* @__PURE__ */ E.createElement("div", null, /* @__PURE__ */ E.createElement("h1", { id: "shop-title" }, h.products), /* @__PURE__ */ E.createElement("span", { className: "shop-result-count", "aria-live": "polite" }, zi.format(Mt.totalProducts), " ", St.results)), /* @__PURE__ */ E.createElement("form", { action: Mt.shopUrl, method: "get", className: "sort-form catalog-sort" }, /* @__PURE__ */ E.createElement("input", { type: "hidden", name: "q", value: Mt.query }), /* @__PURE__ */ E.createElement(c3, null), /* @__PURE__ */ E.createElement("label", { htmlFor: "catalog-sort" }, St.sort, Kl === "en" ? ":" : ""), /* @__PURE__ */ E.createElement("span", { className: "catalog-sort-control" }, /* @__PURE__ */ E.createElement("span", { className: "catalog-sort-star", "aria-hidden": "true" }, "★"), /* @__PURE__ */ E.createElement("select", { id: "catalog-sort", name: "sort", defaultValue: Mt.sort, onChange: (a) => a.currentTarget.form.requestSubmit() }, /* @__PURE__ */ E.createElement("option", { value: "latest" }, h.newest), /* @__PURE__ */ E.createElement("option", { value: "rating" }, h.ratings), /* @__PURE__ */ E.createElement("option", { value: "price" }, h.low), /* @__PURE__ */ E.createElement("option", { value: "-price" }, h.high)), /* @__PURE__ */ E.createElement(ke, { kind: "chevron", size: 11 })))), Mt.products.length > 0 ? /* @__PURE__ */ E.createElement("div", { className: "catalog-grid" }, Mt.products.map((a) => /* @__PURE__ */ E.createElement(vb, { key: a.id, product: a }))) : /* @__PURE__ */ E.createElement("div", { className: "empty-state" }, /* @__PURE__ */ E.createElement(ke, { kind: "search", size: 32 }), /* @__PURE__ */ E.createElement("h3", null, St.empty), /* @__PURE__ */ E.createElement("p", null, St.emptyHelp), /* @__PURE__ */ E.createElement("a", { className: "primary-button", href: Mt.shopUrl }, St.reset)), Mt.pagination.pages > 1 && /* @__PURE__ */ E.createElement("nav", { className: "pagination", "aria-label": St.page }, Mt.pagination.hasPrevious && /* @__PURE__ */ E.createElement("a", { href: Ps({ page: Mt.pagination.current - 1 }) }, /* @__PURE__ */ E.createElement(ke, { kind: "back", size: 16 }), St.previous), /* @__PURE__ */ E.createElement("span", null, St.page, " ", zi.format(Mt.pagination.current), " / ", zi.format(Mt.pagination.pages)), Mt.pagination.hasNext && /* @__PURE__ */ E.createElement("a", { href: Ps({ page: Mt.pagination.current + 1 }) }, St.next, /* @__PURE__ */ E.createElement(ke, { kind: "arrow", size: 16 }))))));
}
function o3() {
  const h = Mt.page === "shop";
  return Sr.useEffect(() => {
    document.title = `CHARSU / ${h ? St.shop : St.journey}`;
  }, [h]), /* @__PURE__ */ E.createElement(E.Fragment, null, h ? /* @__PURE__ */ E.createElement(s3, null) : /* @__PURE__ */ E.createElement(r3, null));
}
pb.createRoot(document.getElementById("landing-root")).render(/* @__PURE__ */ E.createElement(o3, null));
