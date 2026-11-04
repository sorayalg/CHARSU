function uy(O) {
  return O && O.__esModule && Object.prototype.hasOwnProperty.call(O, "default") ? O.default : O;
}
var Oo = { exports: {} }, Z = {};
var l1;
function ny() {
  if (l1) return Z;
  l1 = 1;
  var O = /* @__PURE__ */ Symbol.for("react.transitional.element"), V = /* @__PURE__ */ Symbol.for("react.portal"), j = /* @__PURE__ */ Symbol.for("react.fragment"), g = /* @__PURE__ */ Symbol.for("react.strict_mode"), gl = /* @__PURE__ */ Symbol.for("react.profiler"), hl = /* @__PURE__ */ Symbol.for("react.consumer"), Gl = /* @__PURE__ */ Symbol.for("react.context"), Nl = /* @__PURE__ */ Symbol.for("react.forward_ref"), I = /* @__PURE__ */ Symbol.for("react.suspense"), pl = /* @__PURE__ */ Symbol.for("react.memo"), q = /* @__PURE__ */ Symbol.for("react.lazy"), T = /* @__PURE__ */ Symbol.for("react.activity"), R = /* @__PURE__ */ Symbol.for("react.view_transition"), Cl = Symbol.iterator;
  function ut(m) {
    return m === null || typeof m != "object" ? null : (m = Cl && m[Cl] || m["@@iterator"], typeof m == "function" ? m : null);
  }
  var Fl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, sl = Object.assign, St = {};
  function nt(m, z, U) {
    this.props = m, this.context = z, this.refs = St, this.updater = U || Fl;
  }
  nt.prototype.isReactComponent = {}, nt.prototype.setState = function(m, z) {
    if (typeof m != "object" && typeof m != "function" && m != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, m, z, "setState");
  }, nt.prototype.forceUpdate = function(m) {
    this.updater.enqueueForceUpdate(this, m, "forceUpdate");
  };
  function $e() {
  }
  $e.prototype = nt.prototype;
  function xt(m, z, U) {
    this.props = m, this.context = z, this.refs = St, this.updater = U || Fl;
  }
  var Xt = xt.prototype = new $e();
  Xt.constructor = xt, sl(Xt, nt.prototype), Xt.isPureReactComponent = !0;
  var ct = Array.isArray;
  function L() {
  }
  var tl = { H: null, A: null, T: null, S: null }, Qt = Object.prototype.hasOwnProperty;
  function Tt(m, z, U) {
    var C = U.ref;
    return {
      $$typeof: O,
      type: m,
      key: z,
      ref: C !== void 0 ? C : null,
      props: U
    };
  }
  function bt(m, z) {
    return Tt(m.type, z, m.props);
  }
  function ft(m) {
    return typeof m == "object" && m !== null && m.$$typeof === O;
  }
  function Se(m) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + m.replace(/[=:]/g, function(U) {
      return z[U];
    });
  }
  var ke = /\/+/g;
  function Hl(m, z) {
    return typeof m == "object" && m !== null && m.key != null ? Se("" + m.key) : z.toString(36);
  }
  function _(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (typeof m.status == "string" ? m.then(L, L) : (m.status = "pending", m.then(
          function(z) {
            m.status === "pending" && (m.status = "fulfilled", m.value = z);
          },
          function(z) {
            m.status === "pending" && (m.status = "rejected", m.reason = z);
          }
        )), m.status) {
          case "fulfilled":
            return m.value;
          case "rejected":
            throw m.reason;
        }
    }
    throw m;
  }
  function Y(m, z, U, C, F) {
    var P = typeof m;
    (P === "undefined" || P === "boolean") && (m = null);
    var el = !1;
    if (m === null) el = !0;
    else
      switch (P) {
        case "bigint":
        case "string":
        case "number":
          el = !0;
          break;
        case "object":
          switch (m.$$typeof) {
            case O:
            case V:
              el = !0;
              break;
            case q:
              return el = m._init, Y(
                el(m._payload),
                z,
                U,
                C,
                F
              );
          }
      }
    if (el)
      return F = F(m), el = C === "" ? "." + Hl(m, 0) : C, ct(F) ? (U = "", el != null && (U = el.replace(ke, "$&/") + "/"), Y(F, z, U, "", function(ae) {
        return ae;
      })) : F != null && (ft(F) && (F = bt(
        F,
        U + (F.key == null || m && m.key === F.key ? "" : ("" + F.key).replace(
          ke,
          "$&/"
        ) + "/") + el
      )), z.push(F)), 1;
    el = 0;
    var D = C === "" ? "." : C + ":";
    if (ct(m))
      for (var G = 0; G < m.length; G++)
        C = m[G], P = D + Hl(C, G), el += Y(
          C,
          z,
          U,
          P,
          F
        );
    else if (G = ut(m), typeof G == "function")
      for (m = G.call(m), G = 0; !(C = m.next()).done; )
        C = C.value, P = D + Hl(C, G++), el += Y(
          C,
          z,
          U,
          P,
          F
        );
    else if (P === "object") {
      if (typeof m.then == "function")
        return Y(
          _(m),
          z,
          U,
          C,
          F
        );
      throw z = String(m), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return el;
  }
  function B(m, z, U) {
    if (m == null) return m;
    var C = [], F = 0;
    return Y(m, C, "", "", function(P) {
      return z.call(U, P, F++);
    }), C;
  }
  function rl(m) {
    if (m._status === -1) {
      var z = m._result, U = z();
      U.then(
        function(C) {
          (m._status === 0 || m._status === -1) && (m._status = 1, m._result = C, U.status === void 0 && (U.status = "fulfilled", U.value = C));
        },
        function(C) {
          (m._status === 0 || m._status === -1) && (m._status = 2, m._result = C, U.status === void 0 && (U.status = "rejected", U.reason = C));
        }
      ), m._status === -1 && (m._status = 0, m._result = U);
    }
    if (m._status === 1) return m._result.default;
    throw m._result;
  }
  var ul = typeof reportError == "function" ? reportError : function(m) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof m == "object" && m !== null && typeof m.message == "string" ? String(m.message) : String(m),
        error: m
      });
      if (!window.dispatchEvent(z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", m);
      return;
    }
    console.error(m);
  };
  function Ct(m) {
    var z = tl.T, U = {};
    U.types = z !== null ? z.types : null, tl.T = U;
    try {
      var C = m(), F = tl.S;
      F !== null && F(U, C), typeof C == "object" && C !== null && typeof C.then == "function" && C.then(L, ul);
    } catch (P) {
      ul(P);
    } finally {
      z !== null && U.types !== null && (z.types = U.types), tl.T = z;
    }
  }
  function ee(m) {
    var z = tl.T;
    if (z !== null) {
      var U = z.types;
      U === null ? z.types = [m] : U.indexOf(m) === -1 && U.push(m);
    } else Ct(ee.bind(null, m));
  }
  var Fe = {
    map: B,
    forEach: function(m, z, U) {
      B(
        m,
        function() {
          z.apply(this, arguments);
        },
        U
      );
    },
    count: function(m) {
      var z = 0;
      return B(m, function() {
        z++;
      }), z;
    },
    toArray: function(m) {
      return B(m, function(z) {
        return z;
      }) || [];
    },
    only: function(m) {
      if (!ft(m))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return m;
    }
  };
  return Z.Activity = T, Z.Children = Fe, Z.Component = nt, Z.Fragment = j, Z.Profiler = gl, Z.PureComponent = xt, Z.StrictMode = g, Z.Suspense = I, Z.ViewTransition = R, Z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = tl, Z.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(m) {
      return tl.H.useMemoCache(m);
    }
  }, Z.addTransitionType = ee, Z.cache = function(m) {
    return function() {
      return m.apply(null, arguments);
    };
  }, Z.cacheSignal = function() {
    return null;
  }, Z.cloneElement = function(m, z, U) {
    if (m == null)
      throw Error(
        "The argument must be a React element, but you passed " + m + "."
      );
    var C = sl({}, m.props), F = m.key;
    if (z != null)
      for (P in z.key !== void 0 && (F = "" + z.key), z)
        !Qt.call(z, P) || P === "key" || P === "__self" || P === "__source" || P === "ref" && z.ref === void 0 || (C[P] = z[P]);
    var P = arguments.length - 2;
    if (P === 1) C.children = U;
    else if (1 < P) {
      for (var el = Array(P), D = 0; D < P; D++)
        el[D] = arguments[D + 2];
      C.children = el;
    }
    return Tt(m.type, F, C);
  }, Z.createContext = function(m) {
    return m = {
      $$typeof: Gl,
      _currentValue: m,
      _currentValue2: m,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, m.Provider = m, m.Consumer = {
      $$typeof: hl,
      _context: m
    }, m;
  }, Z.createElement = function(m, z, U) {
    var C, F = {}, P = null;
    if (z != null)
      for (C in z.key !== void 0 && (P = "" + z.key), z)
        Qt.call(z, C) && C !== "key" && C !== "__self" && C !== "__source" && (F[C] = z[C]);
    var el = arguments.length - 2;
    if (el === 1) F.children = U;
    else if (1 < el) {
      for (var D = Array(el), G = 0; G < el; G++)
        D[G] = arguments[G + 2];
      F.children = D;
    }
    if (m && m.defaultProps)
      for (C in el = m.defaultProps, el)
        F[C] === void 0 && (F[C] = el[C]);
    return Tt(m, P, F);
  }, Z.createRef = function() {
    return { current: null };
  }, Z.forwardRef = function(m) {
    return { $$typeof: Nl, render: m };
  }, Z.isValidElement = ft, Z.lazy = function(m) {
    return {
      $$typeof: q,
      _payload: { _status: -1, _result: m },
      _init: rl
    };
  }, Z.memo = function(m, z) {
    return {
      $$typeof: pl,
      type: m,
      compare: z === void 0 ? null : z
    };
  }, Z.startTransition = Ct, Z.unstable_useCacheRefresh = function() {
    return tl.H.useCacheRefresh();
  }, Z.use = function(m) {
    return tl.H.use(m);
  }, Z.useActionState = function(m, z, U) {
    return tl.H.useActionState(m, z, U);
  }, Z.useCallback = function(m, z) {
    return tl.H.useCallback(m, z);
  }, Z.useContext = function(m) {
    return tl.H.useContext(m);
  }, Z.useDebugValue = function() {
  }, Z.useDeferredValue = function(m, z) {
    return tl.H.useDeferredValue(m, z);
  }, Z.useEffect = function(m, z) {
    return tl.H.useEffect(m, z);
  }, Z.useEffectEvent = function(m) {
    return tl.H.useEffectEvent(m);
  }, Z.useId = function() {
    return tl.H.useId();
  }, Z.useImperativeHandle = function(m, z, U) {
    return tl.H.useImperativeHandle(m, z, U);
  }, Z.useInsertionEffect = function(m, z) {
    return tl.H.useInsertionEffect(m, z);
  }, Z.useLayoutEffect = function(m, z) {
    return tl.H.useLayoutEffect(m, z);
  }, Z.useMemo = function(m, z) {
    return tl.H.useMemo(m, z);
  }, Z.useOptimistic = function(m, z) {
    return tl.H.useOptimistic(m, z);
  }, Z.useReducer = function(m, z, U) {
    return tl.H.useReducer(m, z, U);
  }, Z.useRef = function(m) {
    return tl.H.useRef(m);
  }, Z.useState = function(m) {
    return tl.H.useState(m);
  }, Z.useSyncExternalStore = function(m, z, U) {
    return tl.H.useSyncExternalStore(
      m,
      z,
      U
    );
  }, Z.useTransition = function() {
    return tl.H.useTransition();
  }, Z.version = "19.3.1", Z;
}
var t1;
function po() {
  return t1 || (t1 = 1, Oo.exports = ny()), Oo.exports;
}
var jt = po();
const o = /* @__PURE__ */ uy(jt);
var No = { exports: {} }, fn = {}, _o = { exports: {} }, Ao = {};
var e1;
function cy() {
  return e1 || (e1 = 1, (function(O) {
    function V(_, Y) {
      var B = _.length;
      _.push(Y);
      l: for (; 0 < B; ) {
        var rl = B - 1 >>> 1, ul = _[rl];
        if (0 < gl(ul, Y))
          _[rl] = Y, _[B] = ul, B = rl;
        else break l;
      }
    }
    function j(_) {
      return _.length === 0 ? null : _[0];
    }
    function g(_) {
      if (_.length === 0) return null;
      var Y = _[0], B = _.pop();
      if (B !== Y) {
        _[0] = B;
        l: for (var rl = 0, ul = _.length, Ct = ul >>> 1; rl < Ct; ) {
          var ee = 2 * (rl + 1) - 1, Fe = _[ee], m = ee + 1, z = _[m];
          if (0 > gl(Fe, B))
            m < ul && 0 > gl(z, Fe) ? (_[rl] = z, _[m] = B, rl = m) : (_[rl] = Fe, _[ee] = B, rl = ee);
          else if (m < ul && 0 > gl(z, B))
            _[rl] = z, _[m] = B, rl = m;
          else break l;
        }
      }
      return Y;
    }
    function gl(_, Y) {
      var B = _.sortIndex - Y.sortIndex;
      return B !== 0 ? B : _.id - Y.id;
    }
    if (O.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var hl = performance;
      O.unstable_now = function() {
        return hl.now();
      };
    } else {
      var Gl = Date, Nl = Gl.now();
      O.unstable_now = function() {
        return Gl.now() - Nl;
      };
    }
    var I = [], pl = [], q = 1, T = null, R = 3, Cl = !1, ut = !1, Fl = !1, sl = !1, St = typeof setTimeout == "function" ? setTimeout : null, nt = typeof clearTimeout == "function" ? clearTimeout : null, $e = typeof setImmediate < "u" ? setImmediate : null;
    function xt(_) {
      for (var Y = j(pl); Y !== null; ) {
        if (Y.callback === null) g(pl);
        else if (Y.startTime <= _)
          g(pl), Y.sortIndex = Y.expirationTime, V(I, Y);
        else break;
        Y = j(pl);
      }
    }
    function Xt(_) {
      if (Fl = !1, xt(_), !ut)
        if (j(I) !== null)
          ut = !0, ct || (ct = !0, ft());
        else {
          var Y = j(pl);
          Y !== null && Hl(Xt, Y.startTime - _);
        }
    }
    var ct = !1, L = -1, tl = 5, Qt = -1;
    function Tt() {
      return sl ? !0 : !(O.unstable_now() - Qt < tl);
    }
    function bt() {
      if (sl = !1, ct) {
        var _ = O.unstable_now();
        Qt = _;
        var Y = !0;
        try {
          l: {
            ut = !1, Fl && (Fl = !1, nt(L), L = -1), Cl = !0;
            var B = R;
            try {
              t: {
                for (xt(_), T = j(I); T !== null && !(T.expirationTime > _ && Tt()); ) {
                  var rl = T.callback;
                  if (typeof rl == "function") {
                    T.callback = null, R = T.priorityLevel;
                    var ul = rl(
                      T.expirationTime <= _
                    );
                    if (_ = O.unstable_now(), typeof ul == "function") {
                      T.callback = ul, xt(_), Y = !0;
                      break t;
                    }
                    T === j(I) && g(I), xt(_);
                  } else g(I);
                  T = j(I);
                }
                if (T !== null) Y = !0;
                else {
                  var Ct = j(pl);
                  Ct !== null && Hl(
                    Xt,
                    Ct.startTime - _
                  ), Y = !1;
                }
              }
              break l;
            } finally {
              T = null, R = B, Cl = !1;
            }
            Y = void 0;
          }
        } finally {
          Y ? ft() : ct = !1;
        }
      }
    }
    var ft;
    if (typeof $e == "function")
      ft = function() {
        $e(bt);
      };
    else if (typeof MessageChannel < "u") {
      var Se = new MessageChannel(), ke = Se.port2;
      Se.port1.onmessage = bt, ft = function() {
        ke.postMessage(null);
      };
    } else
      ft = function() {
        St(bt, 0);
      };
    function Hl(_, Y) {
      L = St(function() {
        _(O.unstable_now());
      }, Y);
    }
    O.unstable_IdlePriority = 5, O.unstable_ImmediatePriority = 1, O.unstable_LowPriority = 4, O.unstable_NormalPriority = 3, O.unstable_Profiling = null, O.unstable_UserBlockingPriority = 2, O.unstable_cancelCallback = function(_) {
      _.callback = null;
    }, O.unstable_forceFrameRate = function(_) {
      0 > _ || 125 < _ ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : tl = 0 < _ ? Math.floor(1e3 / _) : 5;
    }, O.unstable_getCurrentPriorityLevel = function() {
      return R;
    }, O.unstable_next = function(_) {
      switch (R) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = R;
      }
      var B = R;
      R = Y;
      try {
        return _();
      } finally {
        R = B;
      }
    }, O.unstable_requestPaint = function() {
      sl = !0;
    }, O.unstable_runWithPriority = function(_, Y) {
      switch (_) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          _ = 3;
      }
      var B = R;
      R = _;
      try {
        return Y();
      } finally {
        R = B;
      }
    }, O.unstable_scheduleCallback = function(_, Y, B) {
      var rl = O.unstable_now();
      switch (typeof B == "object" && B !== null ? (B = B.delay, B = typeof B == "number" && 0 < B ? rl + B : rl) : B = rl, _) {
        case 1:
          var ul = -1;
          break;
        case 2:
          ul = 250;
          break;
        case 5:
          ul = 1073741823;
          break;
        case 4:
          ul = 1e4;
          break;
        default:
          ul = 5e3;
      }
      return ul = B + ul, _ = {
        id: q++,
        callback: Y,
        priorityLevel: _,
        startTime: B,
        expirationTime: ul,
        sortIndex: -1
      }, B > rl ? (_.sortIndex = B, V(pl, _), j(I) === null && _ === j(pl) && (Fl ? (nt(L), L = -1) : Fl = !0, Hl(Xt, B - rl))) : (_.sortIndex = ul, V(I, _), ut || Cl || (ut = !0, ct || (ct = !0, ft()))), _;
    }, O.unstable_shouldYield = Tt, O.unstable_wrapCallback = function(_) {
      var Y = R;
      return function() {
        var B = R;
        R = Y;
        try {
          return _.apply(this, arguments);
        } finally {
          R = B;
        }
      };
    };
  })(Ao)), Ao;
}
var a1;
function fy() {
  return a1 || (a1 = 1, _o.exports = cy()), _o.exports;
}
var Mo = { exports: {} }, Kl = {};
var u1;
function iy() {
  if (u1) return Kl;
  u1 = 1;
  var O = po();
  function V(q) {
    var T = "https://react.dev/errors/" + q;
    if (1 < arguments.length) {
      T += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var R = 2; R < arguments.length; R++)
        T += "&args[]=" + encodeURIComponent(arguments[R]);
    }
    return "Minified React error #" + q + "; visit " + T + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function j() {
  }
  var g = {
    d: {
      f: j,
      r: function() {
        throw Error(V(522));
      },
      D: j,
      C: j,
      L: j,
      m: j,
      X: j,
      S: j,
      M: j
    },
    p: 0,
    findDOMNode: null
  }, gl = /* @__PURE__ */ Symbol.for("react.portal"), hl = /* @__PURE__ */ Symbol.for("react.recoverable"), Gl = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function Nl(q, T, R) {
    var Cl = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: gl,
      key: Cl == null ? null : Cl === Gl ? Gl : "" + Cl,
      children: q,
      containerInfo: T,
      implementation: R
    };
  }
  var I = O.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function pl(q, T) {
    if (q === "font") return "";
    if (typeof T == "string")
      return T === "use-credentials" ? T : "";
  }
  return Kl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = g, Kl.browser = function(q) {
    return { $$typeof: hl, _reason: q };
  }, Kl.createPortal = function(q, T) {
    var R = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!T || T.nodeType !== 1 && T.nodeType !== 9 && T.nodeType !== 11)
      throw Error(V(299));
    return Nl(q, T, null, R);
  }, Kl.flushSync = function(q) {
    var T = I.T, R = g.p;
    try {
      if (I.T = null, g.p = 2, q) return q();
    } finally {
      I.T = T, g.p = R, g.d.f();
    }
  }, Kl.preconnect = function(q, T) {
    typeof q == "string" && (T ? (T = T.crossOrigin, T = typeof T == "string" ? T === "use-credentials" ? T : "" : void 0) : T = null, g.d.C(q, T));
  }, Kl.prefetchDNS = function(q) {
    typeof q == "string" && g.d.D(q);
  }, Kl.preinit = function(q, T) {
    if (typeof q == "string" && T && typeof T.as == "string") {
      var R = T.as, Cl = pl(R, T.crossOrigin), ut = typeof T.integrity == "string" ? T.integrity : void 0, Fl = typeof T.fetchPriority == "string" ? T.fetchPriority : void 0;
      R === "style" ? g.d.S(
        q,
        typeof T.precedence == "string" ? T.precedence : void 0,
        {
          crossOrigin: Cl,
          integrity: ut,
          fetchPriority: Fl
        }
      ) : R === "script" && g.d.X(q, {
        crossOrigin: Cl,
        integrity: ut,
        fetchPriority: Fl,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0
      });
    }
  }, Kl.preinitModule = function(q, T) {
    if (typeof q == "string")
      if (typeof T == "object" && T !== null) {
        if (T.as == null || T.as === "script") {
          var R = pl(
            T.as,
            T.crossOrigin
          );
          g.d.M(q, {
            crossOrigin: R,
            integrity: typeof T.integrity == "string" ? T.integrity : void 0,
            nonce: typeof T.nonce == "string" ? T.nonce : void 0,
            fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
          });
        }
      } else T == null && g.d.M(q);
  }, Kl.preload = function(q, T) {
    if (typeof q == "string" && typeof T == "object" && T !== null && typeof T.as == "string") {
      var R = T.as, Cl = pl(R, T.crossOrigin);
      g.d.L(q, R, {
        crossOrigin: Cl,
        integrity: typeof T.integrity == "string" ? T.integrity : void 0,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0,
        type: typeof T.type == "string" ? T.type : void 0,
        fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0,
        referrerPolicy: typeof T.referrerPolicy == "string" ? T.referrerPolicy : void 0,
        imageSrcSet: typeof T.imageSrcSet == "string" ? T.imageSrcSet : void 0,
        imageSizes: typeof T.imageSizes == "string" ? T.imageSizes : void 0,
        media: typeof T.media == "string" ? T.media : void 0
      });
    }
  }, Kl.preloadModule = function(q, T) {
    if (typeof q == "string")
      if (T) {
        var R = pl(T.as, T.crossOrigin);
        g.d.m(q, {
          as: typeof T.as == "string" && T.as !== "script" ? T.as : void 0,
          crossOrigin: R,
          integrity: typeof T.integrity == "string" ? T.integrity : void 0,
          nonce: typeof T.nonce == "string" ? T.nonce : void 0,
          fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
        });
      } else g.d.m(q);
  }, Kl.requestFormReset = function(q) {
    g.d.r(q);
  }, Kl.unstable_batchedUpdates = function(q, T) {
    return q(T);
  }, Kl.useFormState = function(q, T, R) {
    return I.H.useFormState(q, T, R);
  }, Kl.useFormStatus = function() {
    return I.H.useHostTransitionStatus();
  }, Kl.version = "19.3.1", Kl;
}
var n1;
function oy() {
  if (n1) return Mo.exports;
  n1 = 1;
  function O() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(O);
      } catch (V) {
        console.error(V);
      }
  }
  return O(), Mo.exports = iy(), Mo.exports;
}
var c1;
function ry() {
  if (c1) return fn;
  c1 = 1;
  var O = fy(), V = po(), j = oy();
  function g(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function gl(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function hl(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function Gl(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Nl(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function I(l) {
    if (hl(l) !== l)
      throw Error(g(188));
  }
  function pl(l) {
    var t = l.alternate;
    if (!t) {
      if (t = hl(l), t === null) throw Error(g(188));
      return t !== l ? null : l;
    }
    for (var e = l, a = t; ; ) {
      var u = e.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (a = u.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === e) return I(u), l;
          if (n === a) return I(u), t;
          n = n.sibling;
        }
        throw Error(g(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var c = !1, f = u.child; f; ) {
          if (f === e) {
            c = !0, e = u, a = n;
            break;
          }
          if (f === a) {
            c = !0, a = u, e = n;
            break;
          }
          f = f.sibling;
        }
        if (!c) {
          for (f = n.child; f; ) {
            if (f === e) {
              c = !0, e = n, a = u;
              break;
            }
            if (f === a) {
              c = !0, a = n, e = u;
              break;
            }
            f = f.sibling;
          }
          if (!c) throw Error(g(189));
        }
      }
      if (e.alternate !== a) throw Error(g(190));
    }
    if (e.tag !== 3) throw Error(g(188));
    return e.stateNode.current === e ? l : t;
  }
  function q(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = q(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function T(l, t, e, a, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && T(
        l.child,
        t,
        e,
        a,
        u,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function R(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function Cl(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function ut(l) {
    var t = [null, null], e = R(l);
    return e === null || Fl(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function Fl(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && Fl(
        l,
        t,
        e.child,
        a
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function sl(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(g(559));
    }
  }
  var St = null, nt = null;
  function $e(l, t, e) {
    return l === e ? !0 : l === t ? (St = l, !0) : !1;
  }
  function xt(l, t, e) {
    return l === e ? (nt = l, !1) : l === t ? (nt !== null && (St = l), !0) : !1;
  }
  function Xt(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function ct(l, t, e) {
    for (var a = 0, u = l; u; u = e(u)) a++;
    u = 0;
    for (var n = t; n; n = e(n)) u++;
    for (; 0 < a - u; ) l = e(l), a--;
    for (; 0 < u - a; ) t = e(t), u--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = e(l), t = e(t);
    }
    return null;
  }
  var L = Object.assign, tl = /* @__PURE__ */ Symbol.for("react.element"), Qt = /* @__PURE__ */ Symbol.for("react.transitional.element"), Tt = /* @__PURE__ */ Symbol.for("react.portal"), bt = /* @__PURE__ */ Symbol.for("react.fragment"), ft = /* @__PURE__ */ Symbol.for("react.strict_mode"), Se = /* @__PURE__ */ Symbol.for("react.profiler"), ke = /* @__PURE__ */ Symbol.for("react.consumer"), Hl = /* @__PURE__ */ Symbol.for("react.context"), _ = /* @__PURE__ */ Symbol.for("react.forward_ref"), Y = /* @__PURE__ */ Symbol.for("react.suspense"), B = /* @__PURE__ */ Symbol.for("react.suspense_list"), rl = /* @__PURE__ */ Symbol.for("react.memo"), ul = /* @__PURE__ */ Symbol.for("react.lazy"), Ct = /* @__PURE__ */ Symbol.for("react.activity"), ee = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Fe = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), m = /* @__PURE__ */ Symbol.for("react.view_transition"), z = /* @__PURE__ */ Symbol.for("react.recoverable"), U = Symbol.iterator;
  function C(l) {
    return l === null || typeof l != "object" ? null : (l = U && l[U] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var F = /* @__PURE__ */ Symbol.for("react.client.reference");
  function P(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === F ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case bt:
        return "Fragment";
      case Se:
        return "Profiler";
      case ft:
        return "StrictMode";
      case Y:
        return "Suspense";
      case B:
        return "SuspenseList";
      case Ct:
        return "Activity";
      case m:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Tt:
          return "Portal";
        case Hl:
          return l.displayName || "Context";
        case ke:
          return (l._context.displayName || "Context") + ".Consumer";
        case _:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case rl:
          return t = l.displayName || null, t !== null ? t : P(l.type) || "Memo";
        case ul:
          t = l._payload, l = l._init;
          try {
            return P(l(t));
          } catch {
          }
      }
    return null;
  }
  var el = Array.isArray, D = V.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, G = j.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, xc = [], ba = -1;
  function Vt(l) {
    return { current: l };
  }
  function Zl(l) {
    0 > ba || (l.current = xc[ba], xc[ba] = null, ba--);
  }
  function vl(l, t) {
    ba++, xc[ba] = l.current, l.current = t;
  }
  var Lt = Vt(null), vu = Vt(null), Te = Vt(null), on = Vt(null);
  function rn(l, t) {
    switch (vl(Te, t), vl(vu, l), vl(Lt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? os(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = os(t), l = rs(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    Zl(Lt), vl(Lt, l);
  }
  function za() {
    Zl(Lt), Zl(vu), Zl(Te);
  }
  function Xc(l) {
    var t = l.memoizedState;
    t !== null && (ou._currentValue = t.memoizedState, vl(on, l)), t = Lt.current;
    var e = rs(t, l.type);
    t !== e && (vl(vu, l), vl(Lt, e));
  }
  function mn(l) {
    vu.current === l && (Zl(Lt), Zl(vu)), on.current === l && (Zl(on), ou._currentValue = ae);
  }
  var Qc, Uo;
  function be(l) {
    if (Qc === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Qc = t && t[1] || "", Uo = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Qc + l + Uo;
  }
  var Vc = !1;
  function Lc(l, t) {
    if (!l || Vc) return "";
    Vc = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var b = function() {
                throw Error();
              };
              if (Object.defineProperty(b.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(b, []);
                } catch (N) {
                  var s = N;
                }
                Reflect.construct(l, [], b);
              } else {
                try {
                  b.call();
                } catch (N) {
                  s = N;
                }
                b = !1;
                try {
                  var h = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), b = !0, new l();
                } finally {
                  b && (h !== void 0 ? Object.defineProperty(l.prototype, "props", h) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (N) {
                s = N;
              }
              (b = l()) && typeof b.catch == "function" && b.catch(function() {
              });
            }
          } catch (N) {
            if (N && s && typeof N.stack == "string")
              return [N.stack, s.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), c = n[0], f = n[1];
      if (c && f) {
        var i = c.split(`
`), d = f.split(`
`);
        for (u = a = 0; a < i.length && !i[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < d.length && !d[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === i.length || u === d.length)
          for (a = i.length - 1, u = d.length - 1; 1 <= a && 0 <= u && i[a] !== d[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (i[a] !== d[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || i[a] !== d[u]) {
                  var E = `
` + i[a].replace(" at new ", " at ");
                  return l.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", l.displayName)), E;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Vc = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? be(e) : "";
  }
  function i1(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return be(l.type);
      case 16:
        return be("Lazy");
      case 13:
        return l.child !== t && t !== null ? be("Suspense Fallback") : be("Suspense");
      case 19:
        return be("SuspenseList");
      case 0:
      case 15:
        return Lc(l.type, !1);
      case 11:
        return Lc(l.type.render, !1);
      case 1:
        return Lc(l.type, !0);
      case 31:
        return be("Activity");
      case 30:
        return be("ViewTransition");
      default:
        return "";
    }
  }
  function Co(l) {
    try {
      var t = "", e = null;
      do
        t += i1(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Kc = Object.prototype.hasOwnProperty, Jc = O.unstable_scheduleCallback, wc = O.unstable_cancelCallback, o1 = O.unstable_shouldYield, r1 = O.unstable_requestPaint, it = O.unstable_now, m1 = O.unstable_getCurrentPriorityLevel, Ho = O.unstable_ImmediatePriority, Ro = O.unstable_UserBlockingPriority, sn = O.unstable_NormalPriority, s1 = O.unstable_LowPriority, qo = O.unstable_IdlePriority, v1 = O.log, d1 = O.unstable_setDisableYieldValue, du = null, ot = null;
  function ze(l) {
    if (typeof v1 == "function" && d1(l), ot && typeof ot.setStrictMode == "function")
      try {
        ot.setStrictMode(du, l);
      } catch {
      }
  }
  var rt = Math.clz32 ? Math.clz32 : g1, y1 = Math.log, h1 = Math.LN2;
  function g1(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (y1(l) / h1 | 0) | 0;
  }
  var vn = 256, dn = 262144, yn = 4194304;
  function Ie(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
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
        return l & -l;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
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
        return l;
    }
  }
  function hn(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, c = l.pingedLanes;
    l = l.warmLanes;
    var f = a & 134217727;
    return f !== 0 ? (a = f & ~n, a !== 0 ? u = Ie(a) : (c &= f, c !== 0 ? u = Ie(c) : e || (e = f & ~l, e !== 0 && (u = Ie(e))))) : (f = a & ~n, f !== 0 ? u = Ie(f) : c !== 0 ? u = Ie(c) : e || (e = a & ~l, e !== 0 && (u = Ie(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function yu(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Yo(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - rt(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function E1(l, t) {
    switch (l) {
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
  function Bo() {
    var l = yn;
    return yn <<= 1, (yn & 62914560) === 0 && (yn = 4194304), l;
  }
  function Wc(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function hu(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function S1(l, t, e, a, u, n) {
    var c = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var f = l.entanglements, i = l.expirationTimes, d = l.hiddenUpdates;
    for (e = c & ~e; 0 < e; ) {
      var E = 31 - rt(e), b = 1 << E;
      f[E] = 0, i[E] = -1;
      var s = d[E];
      if (s !== null)
        for (d[E] = null, E = 0; E < s.length; E++) {
          var h = s[E];
          h !== null && (h.lane &= -536870913);
        }
      e &= ~b;
    }
    a !== 0 && Go(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(c & ~t));
  }
  function Go(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - rt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Zo(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - rt(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function jo(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : $c(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function $c(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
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
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function kc(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function xo() {
    var l = G.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : ws(l.type));
  }
  function Xo(l, t) {
    var e = G.p;
    try {
      return G.p = l, t();
    } finally {
      G.p = e;
    }
  }
  var ue = Math.random().toString(36).slice(2), jl = "__reactFiber$" + ue, Il = "__reactProps$" + ue, Oa = "__reactContainer$" + ue, Qo = "__reactEvents$" + ue, T1 = "__reactListeners$" + ue, b1 = "__reactHandles$" + ue, Vo = "__reactResources$" + ue, gu = "__reactMarker$" + ue, gn = "__reactLoad$" + ue;
  function En(l) {
    delete l[jl], delete l[Il], delete l[T1], delete l[b1];
  }
  function Pe(l) {
    var t;
    if (t = l[jl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Oa] || e[jl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = Ms(l); l !== null; ) {
            if (e = l[jl]) return e;
            l = Ms(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function Na(l) {
    if (l = l[jl] || l[Oa]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function Eu(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(g(33));
  }
  function _a(l) {
    var t = l[Vo];
    return t || (t = l[Vo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Rl(l) {
    l[gu] = !0;
  }
  function Lo(l) {
    l[gn] = void 0;
  }
  var Ko = /* @__PURE__ */ new Set(), Jo = {};
  function la(l, t) {
    Aa(l, t), Aa(l + "Capture", t);
  }
  function Aa(l, t) {
    for (Jo[l] = t, l = 0; l < t.length; l++)
      Ko.add(t[l]);
  }
  var z1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), wo = {}, Wo = {};
  function O1(l) {
    return Kc.call(Wo, l) ? !0 : Kc.call(wo, l) ? !1 : z1.test(l) ? Wo[l] = !0 : (wo[l] = !0, !1);
  }
  var ll = !1;
  function $o() {
    var l = ll;
    return ll = !1, l;
  }
  function Sn(l, t, e) {
    if (O1(t))
      if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, e);
      }
  }
  function Tn(l, t, e) {
    if (e === null) l.removeAttribute(t);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, e);
    }
  }
  function ne(l, t, e, a) {
    if (a === null) l.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(e);
          return;
      }
      l.setAttributeNS(t, e, a);
    }
  }
  function mt(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function ko(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function N1(l, t, e) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(c) {
          e = "" + c, n.call(this, c);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(c) {
          e = "" + c;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function Fc(l) {
    if (!l._valueTracker) {
      var t = ko(l) ? "checked" : "value";
      l._valueTracker = N1(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function Fo(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), a = "";
    return l && (a = ko(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), !0) : !1;
  }
  var _1 = /[\n"\\]/g;
  function zt(l) {
    return l.replace(
      _1,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ic(l, t, e, a, u, n, c, f) {
    l.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.type = c : l.removeAttribute("type"), t != null ? c === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + mt(t)) : l.value !== "" + mt(t) && (l.value = "" + mt(t)) : c !== "submit" && c !== "reset" || l.removeAttribute("value"), t != null ? c === "number" && l.value == t ? Pc(l, mt(l.value)) : Pc(l, mt(t)) : e != null ? Pc(l, mt(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.name = "" + mt(f) : l.removeAttribute("name");
  }
  function Io(l, t, e, a, u, n, c, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Fc(l);
        return;
      }
      e = e != null ? "" + mt(e) : "", t = t != null ? "" + mt(t) : e, f || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = f ? l.checked : !!a, l.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (l.name = c), Fc(l);
  }
  function Pc(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Ma(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + mt(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          l[u].selected = !0, a && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Po(l, t, e) {
    if (t != null && (t = "" + mt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + mt(e) : "";
  }
  function l0(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(g(92));
        if (el(a)) {
          if (1 < a.length) throw Error(g(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = mt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), Fc(l);
  }
  function Da(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var A1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function t0(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || A1.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function e0(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(g(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", ll = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (t0(l, u, a), ll = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && t0(l, n, t[n]);
  }
  function lf(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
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
  var M1 = /* @__PURE__ */ new Map([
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
  ]), D1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function bn(l) {
    return D1.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Kt() {
  }
  var tf = null;
  function ef(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var pa = null, Ua = null;
  function a0(l) {
    var t = Na(l);
    if (t && (l = t.stateNode)) {
      var e = l[Il] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (Ic(
            l,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), t = e.name, e.type === "radio" && t != null) {
            for (e = l; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + zt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[Il] || null;
                if (!u) throw Error(g(90));
                Ic(
                  a,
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
            for (t = 0; t < e.length; t++)
              a = e[t], a.form === l.form && Fo(a);
          }
          break l;
        case "textarea":
          Po(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && Ma(l, !!e.multiple, t, !1);
      }
    }
  }
  var af = !1;
  function u0(l, t, e) {
    if (af) return l(t, e);
    af = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (af = !1, (pa !== null || Ua !== null) && (bc(), pa && (t = pa, l = Ua, Ua = pa = null, a0(t), l)))
        for (t = 0; t < l.length; t++) a0(l[t]);
    }
  }
  function Su(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[Il] || null;
    if (a === null) return null;
    e = a[t];
    l: switch (t) {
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
        (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (e && typeof e != "function")
      throw Error(
        g(231, t, typeof e)
      );
    return e;
  }
  var ce = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), uf = !1;
  if (ce)
    try {
      var Tu = {};
      Object.defineProperty(Tu, "passive", {
        get: function() {
          uf = !0;
        }
      }), window.addEventListener("test", Tu, Tu), window.removeEventListener("test", Tu, Tu);
    } catch {
      uf = !1;
    }
  var Oe = null, nf = null, zn = null;
  function n0() {
    if (zn) return zn;
    var l, t = nf, e = t.length, a, u = "value" in Oe ? Oe.value : Oe.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var c = e - l;
    for (a = 1; a <= c && t[e - a] === u[n - a]; a++) ;
    return zn = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function On(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function Nn() {
    return !0;
  }
  function c0() {
    return !1;
  }
  function wl(l) {
    function t(e, a, u, n, c) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = c, this.currentTarget = null;
      for (var f in l)
        l.hasOwnProperty(f) && (e = l[f], this[f] = e ? e(n) : n[f]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Nn : c0, this.isPropagationStopped = c0, this;
    }
    return L(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Nn);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Nn);
      },
      persist: function() {
      },
      isPersistent: Nn
    }), t;
  }
  var Ne = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, _n = wl(Ne), bu = L({}, Ne, { view: 0, detail: 0 }), p1 = wl(bu), cf, ff, zu, An = L({}, bu, {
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
    getModifierState: rf,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== zu && (zu && l.type === "mousemove" ? (cf = l.screenX - zu.screenX, ff = l.screenY - zu.screenY) : ff = cf = 0, zu = l), cf);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : ff;
    }
  }), f0 = wl(An), U1 = L({}, An, { dataTransfer: 0 }), C1 = wl(U1), H1 = L({}, bu, { relatedTarget: 0 }), of = wl(H1), R1 = L({}, Ne, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), q1 = wl(R1), Y1 = L({}, Ne, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), B1 = wl(Y1), G1 = L({}, Ne, { data: 0 }), i0 = wl(G1), Z1 = {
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
  }, j1 = {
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
  }, x1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function X1(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = x1[l]) ? !!t[l] : !1;
  }
  function rf() {
    return X1;
  }
  var Q1 = L({}, bu, {
    key: function(l) {
      if (l.key) {
        var t = Z1[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = On(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? j1[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: rf,
    charCode: function(l) {
      return l.type === "keypress" ? On(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? On(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), V1 = wl(Q1), L1 = L({}, An, {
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
  }), o0 = wl(L1), K1 = L({}, Ne, { submitter: 0 }), J1 = wl(K1), w1 = L({}, bu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: rf
  }), W1 = wl(w1), $1 = L({}, Ne, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), k1 = wl($1), F1 = L({}, An, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), I1 = wl(F1), P1 = L({}, Ne, {
    newState: 0,
    oldState: 0,
    source: 0
  }), lv = wl(P1), tv = [9, 13, 27, 32], mf = ce && "CompositionEvent" in window, Ou = null;
  ce && "documentMode" in document && (Ou = document.documentMode);
  var ev = ce && "TextEvent" in window && !Ou, r0 = ce && (!mf || Ou && 8 < Ou && 11 >= Ou), m0 = " ", s0 = !1;
  function v0(l, t) {
    switch (l) {
      case "keyup":
        return tv.indexOf(t.keyCode) !== -1;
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
  function d0(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Ca = !1;
  function av(l, t) {
    switch (l) {
      case "compositionend":
        return d0(t);
      case "keypress":
        return t.which !== 32 ? null : (s0 = !0, m0);
      case "textInput":
        return l = t.data, l === m0 && s0 ? null : l;
      default:
        return null;
    }
  }
  function uv(l, t) {
    if (Ca)
      return l === "compositionend" || !mf && v0(l, t) ? (l = n0(), zn = nf = Oe = null, Ca = !1, l) : null;
    switch (l) {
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
        return r0 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var nv = {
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
  function y0(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!nv[l.type] : t === "textarea";
  }
  function h0(l, t, e, a) {
    pa ? Ua ? Ua.push(a) : Ua = [a] : pa = a, t = Mc(t, "onChange"), 0 < t.length && (e = new _n(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var Nu = null, _u = null;
  function cv(l) {
    as(l, 0);
  }
  function Mn(l) {
    var t = Eu(l);
    if (Fo(t)) return l;
  }
  function g0(l, t) {
    if (l === "change") return t;
  }
  var E0 = !1;
  if (ce) {
    var sf;
    if (ce) {
      var vf = "oninput" in document;
      if (!vf) {
        var S0 = document.createElement("div");
        S0.setAttribute("oninput", "return;"), vf = typeof S0.oninput == "function";
      }
      sf = vf;
    } else sf = !1;
    E0 = sf && (!document.documentMode || 9 < document.documentMode);
  }
  function T0() {
    Nu && (Nu.detachEvent("onpropertychange", b0), _u = Nu = null);
  }
  function b0(l) {
    if (l.propertyName === "value" && Mn(_u)) {
      var t = [];
      h0(
        t,
        _u,
        l,
        ef(l)
      ), u0(cv, t);
    }
  }
  function fv(l, t, e) {
    l === "focusin" ? (T0(), Nu = t, _u = e, Nu.attachEvent("onpropertychange", b0)) : l === "focusout" && T0();
  }
  function iv(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Mn(_u);
  }
  function ov(l, t) {
    if (l === "click") return Mn(t);
  }
  function rv(l, t) {
    if (l === "input" || l === "change")
      return Mn(t);
  }
  function mv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var st = typeof Object.is == "function" ? Object.is : mv;
  function Au(l, t) {
    if (st(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Kc.call(t, u) || !st(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function df(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function z0(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function O0(l, t) {
    var e = z0(l);
    l = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = l + e.textContent.length, l <= t && a >= t)
          return { node: e, offset: t - l };
        l = a;
      }
      l: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break l;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = z0(e);
    }
  }
  function N0(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? N0(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function _0(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = df(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = df(l.document);
    }
    return t;
  }
  function yf(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var sv = ce && "documentMode" in document && 11 >= document.documentMode, Ha = null, hf = null, Mu = null, gf = !1;
  function A0(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    gf || Ha == null || Ha !== df(a) || (a = Ha, "selectionStart" in a && yf(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Mu && Au(Mu, a) || (Mu = a, a = Mc(hf, "onSelect"), 0 < a.length && (t = new _n(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = Ha)));
  }
  function ta(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Ra = {
    animationend: ta("Animation", "AnimationEnd"),
    animationiteration: ta("Animation", "AnimationIteration"),
    animationstart: ta("Animation", "AnimationStart"),
    transitionrun: ta("Transition", "TransitionRun"),
    transitionstart: ta("Transition", "TransitionStart"),
    transitioncancel: ta("Transition", "TransitionCancel"),
    transitionend: ta("Transition", "TransitionEnd")
  }, Ef = {}, M0 = {};
  ce && (M0 = document.createElement("div").style, "AnimationEvent" in window || (delete Ra.animationend.animation, delete Ra.animationiteration.animation, delete Ra.animationstart.animation), "TransitionEvent" in window || delete Ra.transitionend.transition);
  function ea(l) {
    if (Ef[l]) return Ef[l];
    if (!Ra[l]) return l;
    var t = Ra[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in M0)
        return Ef[l] = t[e];
    return l;
  }
  var D0 = ea("animationend"), p0 = ea("animationiteration"), U0 = ea("animationstart"), vv = ea("transitionrun"), dv = ea("transitionstart"), yv = ea("transitioncancel"), C0 = ea("transitionend"), H0 = /* @__PURE__ */ new Map(), Sf = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Sf.push("scrollEnd");
  function Ht(l, t) {
    H0.set(l, t), la(t, [l]);
  }
  var hv = 0;
  function fe(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Bt.identifierPrefix;
    var e = hv++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function R0(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = Pa;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = l[e[a]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? l.default;
  }
  function ie(l, t) {
    return l = R0(l), t = R0(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var Dn = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, Ot = [], qa = 0, Tf = 0;
  function pn() {
    for (var l = qa, t = Tf = qa = 0; t < l; ) {
      var e = Ot[t];
      Ot[t++] = null;
      var a = Ot[t];
      Ot[t++] = null;
      var u = Ot[t];
      Ot[t++] = null;
      var n = Ot[t];
      if (Ot[t++] = null, a !== null && u !== null) {
        var c = a.pending;
        c === null ? u.next = u : (u.next = c.next, c.next = u), a.pending = u;
      }
      n !== 0 && q0(e, u, n);
    }
  }
  function Un(l, t, e, a) {
    Ot[qa++] = l, Ot[qa++] = t, Ot[qa++] = e, Ot[qa++] = a, Tf |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function bf(l, t, e, a) {
    return Un(l, t, e, a), Cn(l);
  }
  function aa(l, t) {
    return Un(l, null, null, t), Cn(l);
  }
  function q0(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - rt(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Cn(l) {
    if (50 < $u)
      throw $u = 0, Tc = null, Error(g(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ya = {};
  function gv(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Pl(l, t, e, a) {
    return new gv(l, t, e, a);
  }
  function zf(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function oe(l, t) {
    var e = l.alternate;
    return e === null ? (e = Pl(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function Y0(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Hn(l, t, e, a, u, n) {
    var c = 0;
    if (a = l, typeof a == "function") zf(a) && (c = 1);
    else if (typeof a == "string")
      c = Kd(
        l,
        e,
        Lt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Ct:
          return l = Pl(31, e, t, u), l.elementType = Ct, l.lanes = n, l;
        case bt:
          return ua(e.children, u, n, t);
        case ft:
          c = 8, u |= 24;
          break;
        case Se:
          return l = Pl(12, e, t, u | 2), l.elementType = Se, l.lanes = n, l;
        case Y:
          return l = Pl(13, e, t, u), l.elementType = Y, l.lanes = n, l;
        case B:
          return l = Pl(19, e, t, u), l.elementType = B, l.lanes = n, l;
        case ee:
        case m:
          return l = u | 32, l = Pl(30, e, t, l), l.elementType = m, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Hl:
                c = 10;
                break l;
              case ke:
                c = 9;
                break l;
              case _:
                c = 11;
                break l;
              case rl:
                c = 14;
                break l;
              case ul:
                c = 16, a = null;
                break l;
            }
          c = 29, e = Error(
            g(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = Pl(c, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ua(l, t, e, a) {
    return l = Pl(7, l, a, t), l.lanes = e, l;
  }
  function Of(l, t, e) {
    return l = Pl(6, l, null, t), l.lanes = e, l;
  }
  function B0(l) {
    var t = Pl(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Nf(l, t, e) {
    return t = Pl(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = e, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var G0 = /* @__PURE__ */ new WeakMap();
  function Nt(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = G0.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Co(t)
      }, G0.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Co(t)
    };
  }
  var Ba = [], Ga = 0, Rn = null, Du = 0, _t = [], At = 0, _e = null, Jt = 1, wt = "";
  function re(l, t) {
    Ba[Ga++] = Du, Ba[Ga++] = Rn, Rn = l, Du = t;
  }
  function Z0(l, t, e) {
    _t[At++] = Jt, _t[At++] = wt, _t[At++] = _e, _e = l;
    var a = Jt;
    l = wt;
    var u = 32 - rt(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - rt(t) + u;
    if (30 < n) {
      var c = u - u % 5;
      n = (a & (1 << c) - 1).toString(32), a >>= c, u -= c, Jt = 1 << 32 - rt(t) + u | e << u | a, wt = n + l;
    } else
      Jt = 1 << n | e << u | a, wt = l;
  }
  function qn(l) {
    l.return !== null && (re(l, 1), Z0(l, 1, 0));
  }
  function _f(l) {
    for (; l === Rn; )
      Rn = Ba[--Ga], Ba[Ga] = null, Du = Ba[--Ga], Ba[Ga] = null;
    for (; l === _e; )
      _e = _t[--At], _t[At] = null, wt = _t[--At], _t[At] = null, Jt = _t[--At], _t[At] = null;
  }
  function j0(l, t) {
    _t[At++] = Jt, _t[At++] = wt, _t[At++] = _e, Jt = t.id, wt = t.overflow, _e = l;
  }
  var ql = null, dl = null, Q = !1, Ae = null, Mt = !1, Af = Error(g(519));
  function Me(l) {
    var t = Error(
      g(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw pu(Nt(t, l)), Af;
  }
  function x0(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[jl] = l, t[Il] = a, e) {
      case "dialog":
        J("cancel", t), J("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        J("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Fu.length; e++)
          J(Fu[e], t);
        break;
      case "source":
        J("error", t);
        break;
      case "img":
      case "image":
      case "link":
        J("error", t), J("load", t);
        break;
      case "details":
        J("toggle", t);
        break;
      case "input":
        J("invalid", t), Io(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        J("invalid", t);
        break;
      case "textarea":
        J("invalid", t), l0(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || fs(t.textContent, e) ? (a.popover != null && (J("beforetoggle", t), J("toggle", t)), a.onScroll != null && J("scroll", t), a.onScrollEnd != null && J("scrollend", t), a.onClick != null && (t.onclick = Kt), t = !0) : t = !1, t || Me(l, !0);
  }
  function Yn(l) {
    for (ql = l.return; ql; )
      switch (ql.tag) {
        case 5:
        case 31:
        case 13:
          Mt = !1;
          return;
        case 27:
        case 3:
          Mt = !0;
          return;
        default:
          ql = ql.return;
      }
  }
  function Za(l) {
    if (l !== ql) return !1;
    if (!Q) return Yn(l), Q = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || eo(l.type, l.memoizedProps)), e = !e), e && dl && Me(l), Yn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(g(317));
      dl = As(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(g(317));
      dl = As(l);
    } else
      t === 27 ? (t = dl, Ve(l.type) ? (l = mo, mo = null, dl = l) : dl = t) : dl = ql ? pt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function na() {
    dl = ql = null, Q = !1;
  }
  function Mf() {
    var l = Ae;
    return l !== null && (et === null ? et = l : et.push.apply(
      et,
      l
    ), Ae = null), l;
  }
  function pu(l) {
    Ae === null ? Ae = [l] : Ae.push(l);
  }
  var Df = Vt(null), ca = null, me = null;
  function De(l, t, e) {
    vl(Df, t._currentValue), t._currentValue = e;
  }
  function se(l) {
    l._currentValue = Df.current, Zl(Df);
  }
  function Bn(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function pf(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var c = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var f = n;
          n = u;
          for (var i = 0; i < t.length; i++)
            if (f.context === t[i]) {
              n.lanes |= e, f = n.alternate, f !== null && (f.lanes |= e), Bn(
                n.return,
                e,
                l
              ), a || (c = null);
              break l;
            }
          n = f.next;
        }
      } else if (u.tag === 18) {
        if (c = u.return, c === null) throw Error(g(341));
        c.lanes |= e, n = c.alternate, n !== null && (n.lanes |= e), Bn(c, e, l), c = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, c = u.alternate, c !== null && (c.lanes |= e), Bn(
          u.return,
          e,
          l
        ), c = u.child, c = c !== null ? c.sibling : null) : c = u.child;
      if (c !== null) c.return = u;
      else
        for (c = u; c !== null; ) {
          if (c === l) {
            c = null;
            break;
          }
          if (u = c.sibling, u !== null) {
            u.return = c.return, c = u;
            break;
          }
          c = c.return;
        }
      u = c;
    }
  }
  function fa(l, t, e, a) {
    l = null;
    for (var u = t, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var c = u.alternate;
        if (c === null) throw Error(g(387));
        if (c = c.memoizedProps, c !== null) {
          var f = u.type;
          st(u.pendingProps.value, c.value) || (l !== null ? l.push(f) : l = [f]);
        }
      } else if (u === on.current) {
        if (c = u.alternate, c === null) throw Error(g(387));
        c.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(ou) : l = [ou]);
      }
      u = u.return;
    }
    return l !== null && pf(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function Gn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!st(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function ia(l) {
    ca = l, me = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function xl(l) {
    return X0(ca, l);
  }
  function Zn(l, t) {
    return ca === null && ia(l), X0(l, t);
  }
  function X0(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, me === null) {
      if (l === null) throw Error(g(308));
      me = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else me = me.next = t;
    return e;
  }
  var Ev = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(e) {
        return e();
      });
    };
  }, Sv = O.unstable_scheduleCallback, Tv = O.unstable_NormalPriority, _l = {
    $$typeof: Hl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Uf() {
    return {
      controller: new Ev(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Uu(l) {
    l.refCount--, l.refCount === 0 && Sv(Tv, function() {
      l.controller.abort();
    });
  }
  function Q0(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Cu = null;
  function bv(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Hu = null, Cf = 0, oa = 0, ja = null;
  function zv(l, t) {
    if (Hu === null) {
      var e = Hu = [];
      Cf = 0, oa = wi(), ja = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Cf++, t.then(V0, V0), t;
  }
  function V0() {
    if (--Cf === 0 && (Cu = null, Hu !== null)) {
      ja !== null && (ja.status = "fulfilled");
      var l = Hu;
      Hu = null, oa = 0, ja = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Ov(l, t) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < e.length; u++) (0, e[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var L0 = D.S;
  D.S = function(l, t) {
    if (Bm = it(), typeof t == "object" && t !== null && typeof t.then == "function" && zv(l, t), Cu !== null)
      for (var e = au; e !== null; )
        Q0(e, Cu), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = au; a !== null; )
        Q0(a, e), a = a.next;
      if (oa !== 0) {
        a = Cu, a === null && (a = Cu = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    L0 !== null && L0(l, t);
  };
  var ra = Vt(null);
  function Hf() {
    var l = ra.current;
    return l !== null ? l : ml.pooledCache;
  }
  function jn(l, t) {
    t === null ? vl(ra, ra.current) : vl(ra, t.pool);
  }
  function K0() {
    var l = Hf();
    return l === null ? null : { parent: _l._currentValue, pool: l };
  }
  var xa = Error(g(460)), Rf = Error(g(474)), xn = Error(g(542)), Xn = { then: function() {
  } };
  function J0(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function w0(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Kt, Kt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, $0(l), l === void 0 && !("reason" in t) ? Error(g(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Kt, Kt);
        else {
          if (l = ml, l !== null && 100 < l.shellSuspendCounter)
            throw Error(g(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, $0(l), l;
        }
        throw sa = t, xa;
    }
  }
  function ma(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (sa = e, xa) : e;
    }
  }
  var sa = null;
  function W0() {
    if (sa === null) throw Error(g(459));
    var l = sa;
    return sa = null, l;
  }
  function $0(l) {
    if (l === xa || l === xn)
      throw Error(g(483));
  }
  var Xa = null, Ru = 0;
  function Qn(l) {
    var t = Ru;
    return Ru += 1, Xa === null && (Xa = []), w0(Xa, l, t);
  }
  function pe(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Vn(l, t) {
    throw t.$$typeof === tl ? Error(g(525)) : (l = Object.prototype.toString.call(t), Error(
      g(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function k0(l) {
    function t(v, r) {
      if (l) {
        var y = v.deletions;
        y === null ? (v.deletions = [r], v.flags |= 16) : y.push(r);
      }
    }
    function e(v, r) {
      if (!l) return null;
      for (; r !== null; )
        t(v, r), r = r.sibling;
      return null;
    }
    function a(v) {
      for (var r = /* @__PURE__ */ new Map(); v !== null; )
        v.key === null ? r.set(v.index, v) : r.set(v.key, v), v = v.sibling;
      return r;
    }
    function u(v, r) {
      return v = oe(v, r), v.index = 0, v.sibling = null, v;
    }
    function n(v, r, y) {
      return v.index = y, l ? (y = v.alternate, y !== null ? (y = y.index, y < r ? (v.flags |= 2, r) : y) : (v.flags |= 134217730, r)) : (v.flags |= 1048576, r);
    }
    function c(v) {
      return l && v.alternate === null && (v.flags |= 134217730), v;
    }
    function f(v, r, y, S) {
      return r === null || r.tag !== 6 ? (r = Of(y, v.mode, S), r.return = v, r) : (r = u(r, y), r.return = v, r);
    }
    function i(v, r, y, S) {
      var A = y.type;
      return A === bt ? (v = E(
        v,
        r,
        y.props.children,
        S,
        y.key
      ), pe(v, y), v) : r !== null && (r.elementType === A || typeof A == "object" && A !== null && A.$$typeof === ul && ma(A) === r.type) ? (r = u(r, y.props), pe(r, y), r.return = v, r) : (r = Hn(
        y.type,
        y.key,
        y.props,
        null,
        v.mode,
        S
      ), pe(r, y), r.return = v, r);
    }
    function d(v, r, y, S) {
      return r === null || r.tag !== 4 || r.stateNode.containerInfo !== y.containerInfo || r.stateNode.implementation !== y.implementation ? (r = Nf(y, v.mode, S), r.return = v, r) : (r = u(r, y.children || []), r.return = v, r);
    }
    function E(v, r, y, S, A) {
      return r === null || r.tag !== 7 ? (r = ua(
        y,
        v.mode,
        S,
        A
      ), r.return = v, r) : (r = u(r, y), r.return = v, r);
    }
    function b(v, r, y) {
      if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint")
        return r = Of(
          "" + r,
          v.mode,
          y
        ), r.return = v, r;
      if (typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case Qt:
            return y = Hn(
              r.type,
              r.key,
              r.props,
              null,
              v.mode,
              y
            ), pe(y, r), y.return = v, y;
          case Tt:
            return r = Nf(
              r,
              v.mode,
              y
            ), r.return = v, r;
          case ul:
            return r = ma(r), b(v, r, y);
        }
        if (el(r) || C(r))
          return r = ua(
            r,
            v.mode,
            y,
            null
          ), r.return = v, r;
        if (typeof r.then == "function")
          return b(v, Qn(r), y);
        if (r.$$typeof === Hl)
          return b(
            v,
            Zn(v, r),
            y
          );
        Vn(v, r);
      }
      return null;
    }
    function s(v, r, y, S) {
      var A = r !== null ? r.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return A !== null ? null : f(v, r, "" + y, S);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Qt:
            return y.key === A ? i(v, r, y, S) : null;
          case Tt:
            return y.key === A ? d(v, r, y, S) : null;
          case ul:
            return y = ma(y), s(v, r, y, S);
        }
        if (el(y) || C(y))
          return A !== null ? null : E(v, r, y, S, null);
        if (typeof y.then == "function")
          return s(
            v,
            r,
            Qn(y),
            S
          );
        if (y.$$typeof === Hl)
          return s(
            v,
            r,
            Zn(v, y),
            S
          );
        Vn(v, y);
      }
      return null;
    }
    function h(v, r, y, S, A) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return v = v.get(y) || null, f(r, v, "" + S, A);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Qt:
            return v = v.get(
              S.key === null ? y : S.key
            ) || null, i(r, v, S, A);
          case Tt:
            return v = v.get(
              S.key === null ? y : S.key
            ) || null, d(r, v, S, A);
          case ul:
            return S = ma(S), h(
              v,
              r,
              y,
              S,
              A
            );
        }
        if (el(S) || C(S))
          return v = v.get(y) || null, E(r, v, S, A, null);
        if (typeof S.then == "function")
          return h(
            v,
            r,
            y,
            Qn(S),
            A
          );
        if (S.$$typeof === Hl)
          return h(
            v,
            r,
            y,
            Zn(r, S),
            A
          );
        Vn(r, S);
      }
      return null;
    }
    function N(v, r, y, S) {
      for (var A = null, W = null, p = r, H = r = 0, Dl = null; p !== null && H < y.length; H++) {
        p.index > H ? (Dl = p, p = null) : Dl = p.sibling;
        var k = s(
          v,
          p,
          y[H],
          S
        );
        if (k === null) {
          p === null && (p = Dl);
          break;
        }
        l && p && k.alternate === null && t(v, p), r = n(k, r, H), W === null ? A = k : W.sibling = k, W = k, p = Dl;
      }
      if (H === y.length)
        return e(v, p), Q && re(v, H), A;
      if (p === null) {
        for (; H < y.length; H++)
          p = b(v, y[H], S), p !== null && (r = n(
            p,
            r,
            H
          ), W === null ? A = p : W.sibling = p, W = p);
        return Q && re(v, H), A;
      }
      for (p = a(p); H < y.length; H++)
        Dl = h(
          p,
          v,
          H,
          y[H],
          S
        ), Dl !== null && (l && (k = Dl.alternate, k !== null && p.delete(k.key === null ? H : k.key)), r = n(
          Dl,
          r,
          H
        ), W === null ? A = Dl : W.sibling = Dl, W = Dl);
      return l && p.forEach(function(We) {
        return t(v, We);
      }), Q && re(v, H), A;
    }
    function M(v, r, y, S) {
      if (y == null) throw Error(g(151));
      for (var A = null, W = null, p = r, H = r = 0, Dl = null, k = y.next(); p !== null && !k.done; H++, k = y.next()) {
        p.index > H ? (Dl = p, p = null) : Dl = p.sibling;
        var We = s(v, p, k.value, S);
        if (We === null) {
          p === null && (p = Dl);
          break;
        }
        l && p && We.alternate === null && t(v, p), r = n(We, r, H), W === null ? A = We : W.sibling = We, W = We, p = Dl;
      }
      if (k.done)
        return e(v, p), Q && re(v, H), A;
      if (p === null) {
        for (; !k.done; H++, k = y.next())
          k = b(v, k.value, S), k !== null && (r = n(k, r, H), W === null ? A = k : W.sibling = k, W = k);
        return Q && re(v, H), A;
      }
      for (p = a(p); !k.done; H++, k = y.next())
        k = h(p, v, H, k.value, S), k !== null && (l && (Dl = k.alternate, Dl !== null && p.delete(
          Dl.key === null ? H : Dl.key
        )), r = n(k, r, H), W === null ? A = k : W.sibling = k, W = k);
      return l && p.forEach(function(ay) {
        return t(v, ay);
      }), Q && re(v, H), A;
    }
    function X(v, r, y, S) {
      if (typeof y == "object" && y !== null && y.type === bt && y.key === null && y.props.ref === void 0 && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Qt:
            l: {
              for (var A = y.key; r !== null; ) {
                if (r.key === A) {
                  if (A = y.type, A === bt) {
                    if (r.tag === 7) {
                      e(
                        v,
                        r.sibling
                      ), S = u(
                        r,
                        y.props.children
                      ), pe(S, y), S.return = v, v = S;
                      break l;
                    }
                  } else if (r.elementType === A || typeof A == "object" && A !== null && A.$$typeof === ul && ma(A) === r.type) {
                    e(
                      v,
                      r.sibling
                    ), S = u(r, y.props), pe(S, y), S.return = v, v = S;
                    break l;
                  }
                  e(v, r);
                  break;
                } else t(v, r);
                r = r.sibling;
              }
              y.type === bt ? (S = ua(
                y.props.children,
                v.mode,
                S,
                y.key
              ), pe(S, y), S.return = v, v = S) : (S = Hn(
                y.type,
                y.key,
                y.props,
                null,
                v.mode,
                S
              ), pe(S, y), S.return = v, v = S);
            }
            return c(v);
          case Tt:
            l: {
              for (A = y.key; r !== null; ) {
                if (r.key === A)
                  if (r.tag === 4 && r.stateNode.containerInfo === y.containerInfo && r.stateNode.implementation === y.implementation) {
                    e(
                      v,
                      r.sibling
                    ), S = u(r, y.children || []), S.return = v, v = S;
                    break l;
                  } else {
                    e(v, r);
                    break;
                  }
                else t(v, r);
                r = r.sibling;
              }
              S = Nf(y, v.mode, S), S.return = v, v = S;
            }
            return c(v);
          case ul:
            return y = ma(y), X(
              v,
              r,
              y,
              S
            );
        }
        if (el(y))
          return N(
            v,
            r,
            y,
            S
          );
        if (C(y)) {
          if (A = C(y), typeof A != "function") throw Error(g(150));
          return y = A.call(y), M(
            v,
            r,
            y,
            S
          );
        }
        if (typeof y.then == "function")
          return X(
            v,
            r,
            Qn(y),
            S
          );
        if (y.$$typeof === Hl)
          return X(
            v,
            r,
            Zn(v, y),
            S
          );
        Vn(v, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, r !== null && r.tag === 6 ? (e(v, r.sibling), S = u(r, y), S.return = v, v = S) : (e(v, r), S = Of(y, v.mode, S), S.return = v, v = S), c(v)) : e(v, r);
    }
    return function(v, r, y, S) {
      try {
        Ru = 0;
        var A = X(
          v,
          r,
          y,
          S
        );
        return Xa = null, A;
      } catch (p) {
        if (p === xa || p === xn) throw p;
        var W = Pl(29, p, null, v.mode);
        return W.lanes = S, W.return = v, W;
      }
    };
  }
  var va = k0(!0), F0 = k0(!1), Ue = !1;
  function qf(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Yf(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Ce(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function He(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (al & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Cn(l), q0(l, null, e), t;
    }
    return Un(l, a, t, e), Cn(l);
  }
  function qu(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Zo(l, e);
    }
  }
  function Bf(l, t) {
    var e = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var u = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var c = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = c : n = n.next = c, e = e.next;
        } while (e !== null);
        n === null ? u = n = t : n = n.next = t;
      } else u = n = t;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = e;
      return;
    }
    l = e.lastBaseUpdate, l === null ? e.firstBaseUpdate = t : l.next = t, e.lastBaseUpdate = t;
  }
  var Gf = !1;
  function Yu() {
    if (Gf) {
      var l = ja;
      if (l !== null) throw l;
    }
  }
  function Bu(l, t, e, a) {
    Gf = !1;
    var u = l.updateQueue;
    Ue = !1;
    var n = u.firstBaseUpdate, c = u.lastBaseUpdate, f = u.shared.pending;
    if (f !== null) {
      u.shared.pending = null;
      var i = f, d = i.next;
      i.next = null, c === null ? n = d : c.next = d, c = i;
      var E = l.alternate;
      E !== null && (E = E.updateQueue, f = E.lastBaseUpdate, f !== c && (f === null ? E.firstBaseUpdate = d : f.next = d, E.lastBaseUpdate = i));
    }
    if (n !== null) {
      var b = u.baseState;
      c = 0, E = d = i = null, f = n;
      do {
        var s = f.lane & -536870913, h = s !== f.lane;
        if (h ? (w & s) === s : (a & s) === s) {
          s !== 0 && s === oa && (Gf = !0), E !== null && (E = E.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          l: {
            var N = l, M = f;
            s = t;
            var X = e;
            switch (M.tag) {
              case 1:
                if (N = M.payload, typeof N == "function") {
                  b = N.call(X, b, s);
                  break l;
                }
                b = N;
                break l;
              case 3:
                N.flags = N.flags & -65537 | 128;
              case 0:
                if (N = M.payload, s = typeof N == "function" ? N.call(X, b, s) : N, s == null) break l;
                b = L({}, b, s);
                break l;
              case 2:
                Ue = !0;
            }
          }
          s = f.callback, s !== null && (l.flags |= 64, h && (l.flags |= 8192), h = u.callbacks, h === null ? u.callbacks = [s] : h.push(s));
        } else
          h = {
            lane: s,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, E === null ? (d = E = h, i = b) : E = E.next = h, c |= s;
        if (f = f.next, f === null) {
          if (f = u.shared.pending, f === null)
            break;
          h = f, f = h.next, h.next = null, u.lastBaseUpdate = h, u.shared.pending = null;
        }
      } while (!0);
      E === null && (i = b), u.baseState = i, u.firstBaseUpdate = d, u.lastBaseUpdate = E, n === null && (u.shared.lanes = 0), je |= c, l.lanes = c, l.memoizedState = b;
    }
  }
  function I0(l, t) {
    if (typeof l != "function")
      throw Error(g(191, l));
    l.call(t);
  }
  function P0(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        I0(e[l], t);
  }
  var Re = Vt(null), Ln = Vt(0);
  function lr(l, t) {
    l = ge, vl(Ln, l), vl(Re, t), ge = l | t.baseLanes;
  }
  function Zf() {
    vl(Ln, ge), vl(Re, Re.current);
  }
  function jf() {
    ge = Ln.current, Zl(Re), Zl(Ln);
  }
  var Xl = Vt(null), Jl = null;
  function qe(l) {
    var t = l.alternate;
    vl(Ql, Ql.current & 1), vl(Xl, l), Jl === null && (t === null || Re.current !== null || t.memoizedState !== null) && (Jl = l);
  }
  function xf(l) {
    vl(Ql, Ql.current), vl(Xl, l), Jl === null && (Jl = l);
  }
  function tr(l) {
    l.tag === 22 ? (vl(Ql, Ql.current), vl(Xl, l), Jl === null && (Jl = l)) : Ye();
  }
  function Ye() {
    vl(Ql, Ql.current), vl(Xl, Xl.current);
  }
  function vt(l) {
    Zl(Xl), Jl === l && (Jl = null), Zl(Ql);
  }
  var Ql = Vt(0);
  function Gu(l, t) {
    vl(Xl, Xl.current), vl(Ql, t);
  }
  function Xf(l) {
    Zl(Ql), Zl(Xl), Jl === l && (Jl = null);
  }
  function Kn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || oo(e) || ro(e)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var ve = 0, x = null, ol = null, Al = null, Jn = !1, Qa = !1, da = !1, wn = 0, Zu = 0, Va = null, Nv = 0;
  function bl() {
    throw Error(g(321));
  }
  function Qf(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!st(l[e], t[e])) return !1;
    return !0;
  }
  function Vf(l, t, e, a, u, n) {
    return ve = n, x = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = l === null || l.memoizedState === null ? Zr : jr, da = !1, n = e(a, u), da = !1, Qa && (n = ar(
      t,
      e,
      a,
      u
    )), er(l), n;
  }
  function er(l) {
    D.H = lc;
    var t = ol !== null && ol.next !== null;
    if (ve = 0, Al = ol = x = null, Jn = !1, Zu = 0, Va = null, t) throw Error(g(300));
    l === null || Ml || (l = l.dependencies, l !== null && Gn(l) && (Ml = !0));
  }
  function ar(l, t, e, a) {
    x = l;
    var u = 0;
    do {
      if (Qa && (Va = null), Zu = 0, Qa = !1, 25 <= u) throw Error(g(301));
      if (u += 1, Al = ol = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      D.H = Hv, n = t(e, a);
    } while (Qa);
    return n;
  }
  function _v() {
    var l = D.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? ju(t) : t, l = l.useState()[0], (ol !== null ? ol.memoizedState : null) !== l && (x.flags |= 1024), t;
  }
  function Lf() {
    var l = wn !== 0;
    return wn = 0, l;
  }
  function Kf(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function Jf(l) {
    if (Jn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Jn = !1;
    }
    ve = 0, Al = ol = x = null, Qa = !1, Zu = wn = 0, Va = null;
  }
  function Wl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Al === null ? x.memoizedState = Al = l : Al = Al.next = l, Al;
  }
  function Ol() {
    if (ol === null) {
      var l = x.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = ol.next;
    var t = Al === null ? x.memoizedState : Al.next;
    if (t !== null)
      Al = t, ol = l;
    else {
      if (l === null)
        throw x.alternate === null ? Error(g(467)) : Error(g(310));
      ol = l, l = {
        memoizedState: ol.memoizedState,
        baseState: ol.baseState,
        baseQueue: ol.baseQueue,
        queue: ol.queue,
        next: null
      }, Al === null ? x.memoizedState = Al = l : Al = Al.next = l;
    }
    return Al;
  }
  function Wn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ju(l) {
    var t = Zu;
    return Zu += 1, Va === null && (Va = []), l = w0(Va, l, t), t = x, (Al === null ? t.memoizedState : Al.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? Zr : jr), l;
  }
  function $n(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return ju(l);
      if (l.$$typeof === z) return;
      if (l.$$typeof === Hl) return xl(l);
    }
    throw Error(g(438, String(l)));
  }
  function wf(l) {
    var t = null, e = x.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = x.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = Wn(), x.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = Fe;
    return t.index++, e;
  }
  function de(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function kn(l) {
    var t = Ol();
    return Wf(t, ol, l);
  }
  function Wf(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(g(311));
    a.lastRenderedReducer = e;
    var u = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var c = u.next;
        u.next = n.next, n.next = c;
      }
      t.baseQueue = u = n, a.pending = null;
    }
    if (n = l.baseState, u === null) l.memoizedState = n;
    else {
      t = u.next;
      var f = c = null, i = null, d = t, E = !1;
      do {
        var b = d.lane & -536870913;
        if (b !== d.lane ? (w & b) === b : (ve & b) === b) {
          var s = d.revertLane;
          if (s === 0)
            i !== null && (i = i.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: d.action,
              hasEagerState: d.hasEagerState,
              eagerState: d.eagerState,
              next: null
            }), b === oa && (E = !0);
          else if ((ve & s) === s) {
            d = d.next, s === oa && (E = !0);
            continue;
          } else
            b = {
              lane: 0,
              revertLane: d.revertLane,
              gesture: null,
              action: d.action,
              hasEagerState: d.hasEagerState,
              eagerState: d.eagerState,
              next: null
            }, i === null ? (f = i = b, c = n) : i = i.next = b, x.lanes |= s, je |= s;
          b = d.action, da && e(n, b), n = d.hasEagerState ? d.eagerState : e(n, b);
        } else
          s = {
            lane: b,
            revertLane: d.revertLane,
            gesture: d.gesture,
            action: d.action,
            hasEagerState: d.hasEagerState,
            eagerState: d.eagerState,
            next: null
          }, i === null ? (f = i = s, c = n) : i = i.next = s, x.lanes |= b, je |= b;
        d = d.next;
      } while (d !== null && d !== t);
      if (i === null ? c = n : i.next = f, !st(n, l.memoizedState) && (Ml = !0, E && (e = ja, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = c, l.baseQueue = i, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function $f(l) {
    var t = Ol(), e = t.queue;
    if (e === null) throw Error(g(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var c = u = u.next;
      do
        n = l(n, c.action), c = c.next;
      while (c !== u);
      st(n, t.memoizedState) || (Ml = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function ur(l, t, e) {
    var a = x, u = Ol(), n = Q;
    if (n) {
      if (e === void 0) throw Error(g(407));
      e = e();
    } else e = t();
    var c = !st(
      (ol || u).memoizedState,
      e
    );
    if (c && (u.memoizedState = e, Ml = !0), u = u.queue, If(fr.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || c || Al !== null && (Al.memoizedState.tag & 1) !== 0, La(
      l ? 9 : 8,
      { destroy: void 0 },
      cr.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, ml === null) throw Error(g(349));
      n || (ve & 127) !== 0 || nr(a, t, e);
    }
    return e;
  }
  function nr(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = x.updateQueue, t === null ? (t = Wn(), x.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function cr(l, t, e, a) {
    t.value = e, t.getSnapshot = a, ir(t) && or(l);
  }
  function fr(l, t, e) {
    return e(function() {
      ir(t) && or(l);
    });
  }
  function ir(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !st(l, e);
    } catch {
      return !0;
    }
  }
  function or(l) {
    var t = aa(l, 2);
    t !== null && at(t, l, 2);
  }
  function kf(l) {
    var t = Wl();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), da) {
        ze(!0);
        try {
          e();
        } finally {
          ze(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: de,
      lastRenderedState: l
    }, t;
  }
  function rr(l, t, e, a) {
    return l.baseState = e, Wf(
      l,
      ol,
      typeof a == "function" ? a : de
    );
  }
  function Av(l, t, e, a, u) {
    if (Pn(l)) throw Error(g(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: u,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          n.listeners.push(c);
        }
      };
      D.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, mr(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function mr(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = D.T, c = {};
      c.types = n !== null ? n.types : null, D.T = c;
      try {
        var f = e(u, a), i = D.S;
        i !== null && i(c, f), sr(l, t, f);
      } catch (d) {
        Ff(l, t, d);
      } finally {
        n !== null && c.types !== null && (n.types = c.types), D.T = n;
      }
    } else
      try {
        n = e(u, a), sr(l, t, n);
      } catch (d) {
        Ff(l, t, d);
      }
  }
  function sr(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        vr(l, t, a);
      },
      function(a) {
        return Ff(l, t, a);
      }
    ) : vr(l, t, e);
  }
  function vr(l, t, e) {
    t.status = "fulfilled", t.value = e, dr(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, mr(l, e)));
  }
  function Ff(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, dr(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function dr(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function yr(l, t) {
    return t;
  }
  function hr(l, t) {
    if (Q) {
      var e = ml.formState;
      if (e !== null) {
        l: {
          var a = x;
          if (Q) {
            if (dl) {
              t: {
                for (var u = dl, n = Mt; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = pt(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                dl = pt(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            Me(a);
          }
          a = !1;
        }
        a && (t = e[0]);
      }
    }
    return e = Wl(), e.memoizedState = e.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: yr,
      lastRenderedState: t
    }, e.queue = a, e = Yr.bind(
      null,
      x,
      a
    ), a.dispatch = e, a = kf(!1), n = ai.bind(
      null,
      x,
      !1,
      a.queue
    ), a = Wl(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = Av.bind(
      null,
      x,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function gr(l) {
    var t = Ol();
    return Er(t, ol, l);
  }
  function Er(l, t, e) {
    if (t = Wf(
      l,
      t,
      yr
    )[0], l = kn(de)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = ju(t);
      } catch (c) {
        throw c === xa ? xn : c;
      }
    else a = t;
    t = Ol();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (x.flags |= 2048, La(
      9,
      { destroy: void 0 },
      Mv.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function Mv(l, t) {
    l.action = t;
  }
  function Sr(l) {
    var t = Ol(), e = ol;
    if (e !== null)
      return Er(t, e, l);
    Ol(), t = t.memoizedState, e = Ol();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function La(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = x.updateQueue, t === null && (t = Wn(), x.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function Tr() {
    return Ol().memoizedState;
  }
  function Fn(l, t, e, a) {
    var u = Wl();
    x.flags |= l, u.memoizedState = La(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function In(l, t, e, a) {
    var u = Ol();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    ol !== null && a !== null && Qf(a, ol.memoizedState.deps) ? u.memoizedState = La(t, n, e, a) : (x.flags |= l, u.memoizedState = La(
      1 | t,
      n,
      e,
      a
    ));
  }
  function br(l, t) {
    Fn(8390656, 8, l, t);
  }
  function If(l, t) {
    In(2048, 8, l, t);
  }
  function Dv(l) {
    x.flags |= 4;
    var t = x.updateQueue;
    if (t === null)
      t = Wn(), x.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function zr(l) {
    var t = Ol().memoizedState;
    return Dv({ ref: t, nextImpl: l }), function() {
      if ((al & 2) !== 0) throw Error(g(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Or(l, t) {
    return In(4, 2, l, t);
  }
  function Nr(l, t) {
    return In(4, 4, l, t);
  }
  function _r(l, t) {
    if (typeof t == "function") {
      l = l();
      var e = t(l);
      return function() {
        typeof e == "function" ? e() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function Ar(l, t, e) {
    e = e != null ? e.concat([l]) : null, In(4, 4, _r.bind(null, t, l), e);
  }
  function Pf() {
  }
  function Mr(l, t) {
    var e = Ol();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Qf(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function Dr(l, t) {
    var e = Ol();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Qf(t, a[1]))
      return a[0];
    if (a = l(), da) {
      ze(!0);
      try {
        l();
      } finally {
        ze(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function li(l, t, e) {
    return e === void 0 || (ve & 1073741824) !== 0 && (w & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Zm(), x.lanes |= l, je |= l, e);
  }
  function pr(l, t, e, a) {
    return st(e, t) ? e : Re.current !== null ? (l = li(l, e, a), st(l, t) || (Ml = !0), l) : (ve & 106) === 0 || (ve & 1073741824) !== 0 && (w & 261930) === 0 ? (Ml = !0, l.memoizedState = e) : (l = Zm(), x.lanes |= l, je |= l, t);
  }
  function Ur(l, t, e, a, u) {
    var n = G.p;
    G.p = n !== 0 && 8 > n ? n : 8;
    var c = D.T, f = {};
    f.types = c !== null ? c.types : null, D.T = f, ai(l, !1, t, e);
    try {
      var i = u(), d = D.S;
      if (d !== null && d(f, i), i !== null && typeof i == "object" && typeof i.then == "function") {
        var E = Ov(
          i,
          a
        );
        xu(
          l,
          t,
          E,
          gt(l)
        );
      } else
        xu(
          l,
          t,
          a,
          gt(l)
        );
    } catch (b) {
      xu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: b },
        gt()
      );
    } finally {
      G.p = n, c !== null && f.types !== null && (c.types = f.types), D.T = c;
    }
  }
  function pv() {
  }
  function ti(l, t, e, a) {
    if (l.tag !== 5) throw Error(g(476));
    var u = Cr(l).queue;
    Ur(
      l,
      u,
      t,
      ae,
      e === null ? pv : function() {
        return Hr(l), e(a);
      }
    );
  }
  function Cr(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ae,
      baseState: ae,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: de,
        lastRenderedState: ae
      },
      next: null
    };
    var e = {};
    return t.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: de,
        lastRenderedState: e
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Hr(l) {
    var t = Cr(l);
    t.next === null && (t = l.alternate.memoizedState), xu(
      l,
      t.next.queue,
      {},
      gt()
    );
  }
  function ei() {
    return xl(ou);
  }
  function Rr() {
    return Ol().memoizedState;
  }
  function qr() {
    return Ol().memoizedState;
  }
  function Uv(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = gt();
          l = Ce(e);
          var a = He(t, l, e);
          a !== null && (at(a, t, e), qu(a, t, e)), t = { cache: Uf() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Cv(l, t, e) {
    var a = gt();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l) ? Br(t, e) : (e = bf(l, t, e, a), e !== null && (at(e, l, a), Gr(e, t, a)));
  }
  function Yr(l, t, e) {
    var a = gt();
    xu(l, t, e, a);
  }
  function xu(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Pn(l)) Br(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var c = t.lastRenderedState, f = n(c, e);
          if (u.hasEagerState = !0, u.eagerState = f, st(f, c))
            return Un(l, t, u, 0), ml === null && pn(), !1;
        } catch {
        }
      if (e = bf(l, t, u, a), e !== null)
        return at(e, l, a), Gr(e, t, a), !0;
    }
    return !1;
  }
  function ai(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: wi(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l)) {
      if (t) throw Error(g(479));
    } else
      t = bf(
        l,
        e,
        a,
        2
      ), t !== null && at(t, l, 2);
  }
  function Pn(l) {
    var t = l.alternate;
    return l === x || t !== null && t === x;
  }
  function Br(l, t) {
    Qa = Jn = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Gr(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Zo(l, e);
    }
  }
  var lc = {
    readContext: xl,
    use: $n,
    useCallback: bl,
    useContext: bl,
    useEffect: bl,
    useImperativeHandle: bl,
    useLayoutEffect: bl,
    useInsertionEffect: bl,
    useMemo: bl,
    useReducer: bl,
    useRef: bl,
    useState: bl,
    useDebugValue: bl,
    useDeferredValue: bl,
    useTransition: bl,
    useSyncExternalStore: bl,
    useId: bl,
    useHostTransitionStatus: bl,
    useFormState: bl,
    useActionState: bl,
    useOptimistic: bl,
    useMemoCache: bl,
    useCacheRefresh: bl,
    useEffectEvent: bl
  }, Zr = {
    readContext: xl,
    use: $n,
    useCallback: function(l, t) {
      return Wl().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: xl,
    useEffect: br,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, Fn(
        4194308,
        4,
        _r.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return Fn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      Fn(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = Wl();
      t = t === void 0 ? null : t;
      var a = l();
      if (da) {
        ze(!0);
        try {
          l();
        } finally {
          ze(!1);
        }
      }
      return e.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, e) {
      var a = Wl();
      if (e !== void 0) {
        var u = e(t);
        if (da) {
          ze(!0);
          try {
            e(t);
          } finally {
            ze(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, a.queue = l, l = l.dispatch = Cv.bind(
        null,
        x,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = Wl();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = kf(l);
      var t = l.queue, e = Yr.bind(null, x, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: Pf,
    useDeferredValue: function(l, t) {
      var e = Wl();
      return li(e, l, t);
    },
    useTransition: function() {
      var l = kf(!1);
      return l = Ur.bind(
        null,
        x,
        l.queue,
        !0,
        !1
      ), Wl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = x, u = Wl();
      if (Q) {
        if (e === void 0)
          throw Error(g(407));
        e = e();
      } else {
        if (e = t(), ml === null)
          throw Error(g(349));
        (w & 127) !== 0 || nr(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, br(fr.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, La(
        9,
        { destroy: void 0 },
        cr.bind(
          null,
          a,
          n,
          e,
          t
        ),
        null
      ), e;
    },
    useId: function() {
      var l = Wl(), t = ml.identifierPrefix;
      if (Q) {
        var e = wt, a = Jt;
        e = (a & ~(1 << 32 - rt(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = wn++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = Nv++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: ei,
    useFormState: hr,
    useActionState: hr,
    useOptimistic: function(l) {
      var t = Wl();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = ai.bind(
        null,
        x,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: wf,
    useCacheRefresh: function() {
      return Wl().memoizedState = Uv.bind(
        null,
        x
      );
    },
    useEffectEvent: function(l) {
      var t = Wl(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((al & 2) !== 0)
          throw Error(g(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, jr = {
    readContext: xl,
    use: $n,
    useCallback: Mr,
    useContext: xl,
    useEffect: If,
    useImperativeHandle: Ar,
    useInsertionEffect: Or,
    useLayoutEffect: Nr,
    useMemo: Dr,
    useReducer: kn,
    useRef: Tr,
    useState: function() {
      return kn(de);
    },
    useDebugValue: Pf,
    useDeferredValue: function(l, t) {
      var e = Ol();
      return pr(
        e,
        ol.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = kn(de)[0], t = Ol().memoizedState;
      return [
        typeof l == "boolean" ? l : ju(l),
        t
      ];
    },
    useSyncExternalStore: ur,
    useId: Rr,
    useHostTransitionStatus: ei,
    useFormState: gr,
    useActionState: gr,
    useOptimistic: function(l, t) {
      var e = Ol();
      return rr(e, ol, l, t);
    },
    useMemoCache: wf,
    useCacheRefresh: qr,
    useEffectEvent: zr
  }, Hv = {
    readContext: xl,
    use: $n,
    useCallback: Mr,
    useContext: xl,
    useEffect: If,
    useImperativeHandle: Ar,
    useInsertionEffect: Or,
    useLayoutEffect: Nr,
    useMemo: Dr,
    useReducer: $f,
    useRef: Tr,
    useState: function() {
      return $f(de);
    },
    useDebugValue: Pf,
    useDeferredValue: function(l, t) {
      var e = Ol();
      return ol === null ? li(e, l, t) : pr(
        e,
        ol.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = $f(de)[0], t = Ol().memoizedState;
      return [
        typeof l == "boolean" ? l : ju(l),
        t
      ];
    },
    useSyncExternalStore: ur,
    useId: Rr,
    useHostTransitionStatus: ei,
    useFormState: Sr,
    useActionState: Sr,
    useOptimistic: function(l, t) {
      var e = Ol();
      return ol !== null ? rr(e, ol, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: wf,
    useCacheRefresh: qr,
    useEffectEvent: zr
  };
  function ui(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : L({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var ni = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = gt(), u = Ce(a);
      u.payload = t, e != null && (u.callback = e), t = He(l, u, a), t !== null && (at(t, l, a), qu(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = gt(), u = Ce(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = He(l, u, a), t !== null && (at(t, l, a), qu(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = gt(), a = Ce(e);
      a.tag = 2, t != null && (a.callback = t), t = He(l, a, e), t !== null && (at(t, l, e), qu(t, l, e));
    }
  };
  function xr(l, t, e, a, u, n, c) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, c) : t.prototype && t.prototype.isPureReactComponent ? !Au(e, a) || !Au(u, n) : !0;
  }
  function Xr(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && ni.enqueueReplaceState(t, t.state, null);
  }
  function ya(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = L({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function Qr(l) {
    Dn(l);
  }
  function Vr(l) {
    console.error(l);
  }
  function Lr(l) {
    Dn(l);
  }
  function tc(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Kr(l, t, e) {
    try {
      var a = l.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function ci(l, t, e) {
    return e = Ce(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      tc(l, t);
    }, e;
  }
  function Jr(l) {
    return l = Ce(l), l.tag = 3, l;
  }
  function wr(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        Kr(t, e, a);
      };
    }
    var c = e.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (l.callback = function() {
      Kr(t, e, a), typeof u != "function" && (xe === null ? xe = /* @__PURE__ */ new Set([this]) : xe.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function Rv(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && fa(
        t,
        e,
        u,
        !0
      ), e = Xl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return Jl === null ? zc() : e.alternate === null && zl === 0 && (zl = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Xn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Li(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Xn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Li(l, a, u)), !1;
        }
        throw Error(g(435, e.tag));
      }
      return Li(l, a, u), zc(), !1;
    }
    if (Q)
      return t = Xl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Af && (l = Error(g(422), { cause: a }), pu(Nt(l, e)))) : (a !== Af && (t = Error(g(423), {
        cause: a
      }), pu(
        Nt(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = Nt(a, e), u = ci(
        l.stateNode,
        a,
        u
      ), Bf(l, u), zl !== 4 && (zl = 2)), !1;
    var n = Error(g(520), { cause: a });
    if (n = Nt(n, e), Wu === null ? Wu = [n] : Wu.push(n), zl !== 4 && (zl = 2), t === null) return !0;
    a = Nt(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = ci(e.stateNode, a, l), Bf(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (xe === null || !xe.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = Jr(u), wr(
              u,
              l,
              e,
              a
            ), Bf(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var fi = Error(g(461)), Ml = !1;
  function Ul(l, t, e, a) {
    t.child = l === null ? F0(t, null, e, a) : va(
      t,
      l.child,
      e,
      a
    );
  }
  function Wr(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var c = {};
      for (var f in a)
        f !== "ref" && (c[f] = a[f]);
    } else c = a;
    return ia(t), a = Vf(
      l,
      t,
      e,
      c,
      n,
      u
    ), f = Lf(), l !== null && !Ml ? (Kf(l, t, u), ye(l, t, u)) : (Q && f && qn(t), t.flags |= 1, Ul(l, t, a, u), t.child);
  }
  function $r(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !zf(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, kr(
        l,
        t,
        n,
        a,
        u
      )) : (l = Hn(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !yi(l, u)) {
      var c = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Au, e(c, a) && l.ref === t.ref)
        return ye(l, t, u);
    }
    return t.flags |= 1, l = oe(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function kr(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Au(n, a) && l.ref === t.ref)
        if (Ml = !1, t.pendingProps = a = n, yi(l, u))
          (l.flags & 131072) !== 0 && (Ml = !0);
        else
          return t.lanes = l.lanes, ye(l, t, u);
    }
    return ii(
      l,
      t,
      e,
      a,
      u
    );
  }
  function Fr(l, t, e, a) {
    var u = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, l !== null) {
          for (a = t.child = l.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, t.child = null;
        return Ir(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && jn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? lr(t, n) : Zf(), tr(t);
      else
        return a = t.lanes = 536870912, Ir(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (jn(t, n.cachePool), lr(t, n), Ye(), t.memoizedState = null) : (l !== null && jn(t, null), Zf(), Ye());
    return Ul(l, t, u, e), t.child;
  }
  function Xu(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Ir(l, t, e, a, u) {
    var n = Hf();
    return n = n === null ? null : { parent: _l._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && jn(t, null), Zf(), tr(t), l !== null && fa(l, t, a, !0), t.childLanes = u, null;
  }
  function ec(l, t) {
    return t = ac(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function Pr(l, t, e) {
    return va(t, l.child, null, e), l = ec(t, t.pendingProps), l.flags |= 2, vt(t), t.memoizedState = null, l;
  }
  function qv(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (Q) {
        if (a.mode === "hidden")
          return l = ec(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Xu(null, l);
        if (xf(t), (l = dl) ? (l = _s(
          l,
          Mt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: _e !== null ? { id: Jt, overflow: wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = B0(l), e.return = t, t.child = e, ql = t, dl = null)) : l = null, l === null) throw Me(t);
        return t.lanes = 536870912, null;
      }
      return ec(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var c = n.dehydrated;
      if (xf(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = Pr(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(g(558));
      else if (Ml || fa(l, t, e, !1), u = (e & l.childLanes) !== 0, Ml || u) {
        if (Re.current === null) {
          if (a = ml, a !== null && (c = jo(a, e), c !== 0 && c !== n.retryLane))
            throw n.retryLane = c, aa(l, c), at(a, l, c), fi;
          zc();
        }
        t = Pr(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, dl = pt(c.nextSibling), ql = t, Q = !0, Ae = null, Mt = !1, l !== null && j0(t, l), t = ec(t, a), t.flags |= 134221824;
      return t;
    }
    return l = oe(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Ka(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(g(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function ii(l, t, e, a, u) {
    return ia(t), e = Vf(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = Lf(), l !== null && !Ml ? (Kf(l, t, u), ye(l, t, u)) : (Q && a && qn(t), t.flags |= 1, Ul(l, t, e, u), t.child);
  }
  function lm(l, t, e, a, u, n) {
    return ia(t), t.updateQueue = null, e = ar(
      t,
      a,
      e,
      u
    ), er(l), a = Lf(), l !== null && !Ml ? (Kf(l, t, n), ye(l, t, n)) : (Q && a && qn(t), t.flags |= 1, Ul(l, t, e, n), t.child);
  }
  function tm(l, t, e, a, u) {
    if (ia(t), t.stateNode === null) {
      var n = Ya, c = e.contextType;
      typeof c == "object" && c !== null && (n = xl(c)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ni, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, qf(t), c = e.contextType, n.context = typeof c == "object" && c !== null ? xl(c) : Ya, n.state = t.memoizedState, c = e.getDerivedStateFromProps, typeof c == "function" && (ui(
        t,
        e,
        c,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (c = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), c !== n.state && ni.enqueueReplaceState(n, n.state, null), Bu(t, a, n, u), Yu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var f = t.memoizedProps, i = ya(e, f);
      n.props = i;
      var d = n.context, E = e.contextType;
      c = Ya, typeof E == "object" && E !== null && (c = xl(E));
      var b = e.getDerivedStateFromProps;
      E = typeof b == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = t.pendingProps !== f, E || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || d !== c) && Xr(
        t,
        n,
        a,
        c
      ), Ue = !1;
      var s = t.memoizedState;
      n.state = s, Bu(t, a, n, u), Yu(), d = t.memoizedState, f || s !== d || Ue ? (typeof b == "function" && (ui(
        t,
        e,
        b,
        a
      ), d = t.memoizedState), (i = Ue || xr(
        t,
        e,
        i,
        a,
        s,
        d,
        c
      )) ? (E || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = d), n.props = a, n.state = d, n.context = c, a = i) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Yf(l, t), c = t.memoizedProps, E = ya(e, c), n.props = E, b = t.pendingProps, s = n.context, d = e.contextType, i = Ya, typeof d == "object" && d !== null && (i = xl(d)), f = e.getDerivedStateFromProps, (d = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c !== b || s !== i) && Xr(
        t,
        n,
        a,
        i
      ), Ue = !1, s = t.memoizedState, n.state = s, Bu(t, a, n, u), Yu();
      var h = t.memoizedState;
      c !== b || s !== h || Ue || l !== null && l.dependencies !== null && Gn(l.dependencies) ? (typeof f == "function" && (ui(
        t,
        e,
        f,
        a
      ), h = t.memoizedState), (E = Ue || xr(
        t,
        e,
        E,
        a,
        s,
        h,
        i
      ) || l !== null && l.dependencies !== null && Gn(l.dependencies)) ? (d || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, h, i), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        h,
        i
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = h), n.props = a, n.state = h, n.context = i, a = E) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Ka(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = va(
      t,
      l.child,
      null,
      u
    ), t.child = va(
      t,
      null,
      e,
      u
    )) : Ul(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = ye(
      l,
      t,
      u
    ), l;
  }
  function em(l, t, e, a) {
    return na(), t.flags |= 256, Ul(l, t, e, a), t.child;
  }
  var oi = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ri(l) {
    return { baseLanes: l, cachePool: K0() };
  }
  function mi(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= ht), l;
  }
  function am(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, c;
    if ((c = n) || (c = l !== null && l.memoizedState === null ? !1 : (Ql.current & 2) !== 0), c && (u = !0, t.flags &= -129), c = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (Q) {
        if (u ? qe(t) : Ye(), (l = dl) ? (l = _s(
          l,
          Mt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: _e !== null ? { id: Jt, overflow: wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = B0(l), e.return = t, t.child = e, ql = t, dl = null)) : l = null, l === null) throw Me(t);
        return ro(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (Ye(), u = t.mode, n = ac(
        { mode: "hidden", children: n },
        u
      ), a = ua(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = ri(e), a.childLanes = mi(
        l,
        c,
        e
      ), t.memoizedState = oi, Xu(null, a)) : (qe(t), si(t, n));
    }
    var f = l.memoizedState;
    if (f !== null) {
      var i = f.dehydrated;
      if (i !== null)
        return Yv(
          l,
          t,
          n,
          c,
          a,
          i,
          f,
          e
        );
    }
    return u ? (Ye(), u = a.fallback, n = t.mode, f = l.child, i = f.sibling, a = oe(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, i !== null ? u = oe(i, u) : (u = ua(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Xu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = ri(e) : (n = u.cachePool, n !== null ? (f = _l._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = K0(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = mi(
      l,
      c,
      e
    ), t.memoizedState = oi, Xu(l.child, a)) : (qe(t), e = l.child, l = e.sibling, e = oe(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (c = t.deletions, c === null ? (t.deletions = [l], t.flags |= 16) : c.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function si(l, t) {
    return t = ac(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function ac(l, t) {
    return l = Pl(22, l, null, t), l.lanes = 0, l;
  }
  function uc(l, t, e) {
    return va(t, l.child, null, e), l = si(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Yv(l, t, e, a, u, n, c, f) {
    if (e)
      return t.flags & 256 ? (qe(t), t.flags &= -257, uc(
        l,
        t,
        f
      )) : t.memoizedState !== null ? (Ye(), t.child = l.child, t.flags |= 128, null) : (Ye(), n = u.fallback, c = t.mode, u = ac(
        { mode: "visible", children: u.children },
        c
      ), n = ua(
        n,
        c,
        f,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, va(t, l.child, null, f), u = t.child, u.memoizedState = ri(f), u.childLanes = mi(
        l,
        a,
        f
      ), t.memoizedState = oi, Xu(null, u));
    if (qe(t), ro(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var i = a.dgst;
      return a = i, a !== "" && (u = Error(g(419)), u.stack = "", u.digest = a, pu({ value: u, source: null, stack: null })), uc(
        l,
        t,
        f
      );
    }
    if (Ml || fa(l, t, f, !1), a = (f & l.childLanes) !== 0, Ml || a) {
      if (Re.current !== null)
        return uc(
          l,
          t,
          f
        );
      if (a = ml, a !== null && (u = jo(
        a,
        f
      ), u !== 0 && u !== c.retryLane))
        throw c.retryLane = u, aa(l, u), at(a, l, u), fi;
      return oo(n) || zc(), uc(
        l,
        t,
        f
      );
    }
    return oo(n) ? (t.flags |= 192, t.child = l.child, null) : (l = c.treeContext, dl = pt(n.nextSibling), ql = t, Q = !0, Ae = null, Mt = !1, l !== null && j0(t, l), t = si(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function um(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Bn(l.return, t, e);
  }
  function nm(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && Kn(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function nc(l, t, e, a, u, n) {
    var c = l.memoizedState;
    c === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = e, c.tailMode = u, c.treeForkCount = n);
  }
  function vi(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function di(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var c = Ql.current;
    if (t.flags & 128)
      return Gu(t, c), null;
    var f = (c & 2) !== 0;
    if (f ? (c = c & 1 | 2, t.flags |= 128) : c &= 1, Gu(t, c), u === "backwards" && l !== null ? (vi(l), Ul(l, t, a, e), vi(l)) : Ul(l, t, a, e), a = Q ? Du : 0, !f && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && um(l, e, t);
        else if (l.tag === 19)
          um(l, e, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (u) {
      case "backwards":
        e = nm(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, vi(t)), nc(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, u = t.child, t.child = null; u !== null; ) {
          if (l = u.alternate, l !== null && Kn(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        nc(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        nc(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        e = nm(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), nc(
          t,
          !1,
          u,
          e,
          n,
          a
        );
    }
    return t.child;
  }
  function cm(l, t, e) {
    var a = t.pendingProps;
    return De(t, t.type, a.value), Ul(l, t, a.children, e), t.child;
  }
  function ye(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), je |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (fa(
          l,
          t,
          e,
          !1
        ), (e & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(g(153));
    if (t.child !== null) {
      for (l = t.child, e = oe(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = oe(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function yi(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Gn(l)));
  }
  function Bv(l, t, e) {
    switch (t.tag) {
      case 3:
        rn(t, t.stateNode.containerInfo), De(t, _l, l.memoizedState.cache), na();
        break;
      case 27:
      case 5:
        Xc(t);
        break;
      case 4:
        rn(t, t.stateNode.containerInfo);
        break;
      case 10:
        De(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, xf(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return qe(t), t.flags |= 128, null;
          a = fa(
            l,
            t,
            e,
            !1
          );
          var u = t.child.childLanes;
          return a || (e & u) !== 0 ? am(l, t, e) : (qe(t), l = ye(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        qe(t);
        break;
      case 19:
        if (t.flags & 128)
          return di(
            l,
            t,
            e
          );
        if (u = (l.flags & 128) !== 0, a = (e & t.childLanes) !== 0, a || (fa(
          l,
          t,
          e,
          !1
        ), a = (e & t.childLanes) !== 0), u) {
          if (a)
            return di(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Gu(t, Ql.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Fr(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        De(t, _l, l.memoizedState.cache);
    }
    return ye(l, t, e);
  }
  function fm(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Ml = !0;
      else {
        if (!yi(l, e) && (t.flags & 128) === 0)
          return Ml = !1, Bv(
            l,
            t,
            e
          );
        Ml = (l.flags & 131072) !== 0;
      }
    else
      Ml = !1, Q && (t.flags & 1048576) !== 0 && Z0(t, Du, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = ma(t.elementType), t.type = l, typeof l == "function")
            zf(l) ? (a = ya(l, a), t.tag = 1, t = tm(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = ii(
              null,
              t,
              l,
              a,
              e
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === _) {
                t.tag = 11, t = Wr(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === rl) {
                t.tag = 14, t = $r(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Hl) {
                t.tag = 10, t.type = l, t = cm(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = P(l) || l, Error(g(306, t, ""));
          }
        }
        return t;
      case 0:
        return ii(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 1:
        return a = t.type, u = ya(
          a,
          t.pendingProps
        ), tm(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (rn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(g(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Yf(l, t), Bu(t, a, null, e);
          var c = t.memoizedState;
          if (a = c.cache, De(t, _l, a), a !== n.cache && pf(
            t,
            [_l],
            e,
            !0
          ), Yu(), a = c.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = em(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = Nt(
                Error(g(424)),
                t
              ), pu(u), t = em(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, dl = pt(l.firstChild), ql = t, Q = !0, Ae = null, Mt = !0, e = F0(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (na(), a === u) {
              t = ye(
                l,
                t,
                e
              );
              break l;
            }
            Ul(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ka(l, t), l === null ? (e = Hs(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : Q || (t.stateNode = ms(
          t.type,
          t.pendingProps,
          Te.current,
          t
        )) : t.memoizedState = Hs(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Xc(t), l === null && Q && (a = t.stateNode = Ds(
          t.type,
          t.pendingProps,
          Te.current
        ), ql = t, Mt = !0, u = dl, Ve(t.type) ? (mo = u, dl = pt(a.firstChild)) : dl = u), Ul(
          l,
          t,
          t.pendingProps.children,
          e
        ), Ka(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && Q && ((u = a = dl) && (a = Ud(
          a,
          t.type,
          t.pendingProps,
          Mt
        ), a !== null ? (t.stateNode = a, ql = t, dl = pt(a.firstChild), Mt = !1, u = !0) : u = !1), u || Me(t)), Xc(t), u = t.type, n = t.pendingProps, c = l !== null ? l.memoizedProps : null, a = n.children, eo(u, n) ? a = null : c !== null && eo(u, c) && (t.flags |= 32), t.memoizedState !== null && (u = Vf(
          l,
          t,
          _v,
          null,
          null,
          e
        ), ou._currentValue = u), Ka(l, t), Ul(l, t, a, e), t.child;
      case 6:
        return l === null && Q && ((l = e = dl) && (e = Cd(
          e,
          t.pendingProps,
          Mt
        ), e !== null ? (t.stateNode = e, ql = t, dl = null, l = !0) : l = !1), l || Me(t)), null;
      case 13:
        return am(l, t, e);
      case 4:
        return rn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = va(
          t,
          null,
          a,
          e
        ) : Ul(l, t, a, e), t.child;
      case 11:
        return Wr(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, Ka(l, t), Ul(l, t, a, e), t.child;
      case 8:
        return Ul(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return Ul(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return cm(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, ia(t), u = xl(u), a = a(u), t.flags |= 1, Ul(l, t, a, e), t.child;
      case 14:
        return $r(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return kr(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return di(l, t, e);
      case 31:
        return qv(l, t, e);
      case 22:
        return Fr(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return ia(t), a = xl(_l), l === null ? (u = Hf(), u === null && (u = ml, n = Uf(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, qf(t), De(t, _l, u)) : ((l.lanes & e) !== 0 && (Yf(l, t), Bu(t, null, null, e), Yu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), De(t, _l, a)) : (a = n.cache, De(t, _l, a), a !== u.cache && pf(
          t,
          [_l],
          e,
          !0
        ))), Ul(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : Q && qn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Ka(l, t), Ul(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(g(156, t.tag));
  }
  function he(l) {
    l.flags |= 4;
  }
  function hi(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? Bs(t, a) : Bs(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Qm()) l.flags |= 8192;
        else
          throw sa = Xn, Rf;
    } else l.flags &= -16777217;
  }
  function im(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Gs(t))
      if (Qm()) l.flags |= 8192;
      else
        throw sa = Xn, Rf;
  }
  function cc(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Bo() : 536870912, l.lanes |= t, ka |= t);
  }
  function Qu(l, t) {
    if (!Q)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = l.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, e = null; t !== null; )
            t.alternate !== null && (e = t), t = t.sibling;
          e === null ? l.tail = null : e.sibling = null;
      }
  }
  function yl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function Gv(l, t, e) {
    var a = t.pendingProps;
    switch (_f(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return yl(t), null;
      case 1:
        return yl(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), se(_l), za(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Za(t) ? he(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Mf())), yl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (he(t), n !== null ? (yl(t), im(t, n)) : (yl(t), hi(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (he(t), yl(t), im(t, n)) : (yl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && he(t), yl(t), hi(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (mn(t), e = Te.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(g(166));
            return yl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Lt.current, Za(t) ? x0(t) : (l = Ds(u, a, e), t.stateNode = l, he(t));
        }
        return yl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (mn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(g(166));
            return yl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Lt.current, Za(t))
            x0(t);
          else {
            var c = Pu(
              Te.current
            );
            switch (n) {
              case 1:
                n = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = c.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? c.createElement(u, { is: a.is }) : c.createElement(u);
                }
            }
            n[jl] = t, n[Il] = a;
            l: for (c = t.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                n.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === t) break l;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === t)
                  break l;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            t.stateNode = n;
            l: switch (Ll(n, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break l;
              case "img":
                a = !0;
                break l;
              default:
                a = !1;
            }
            a && he(t);
          }
        }
        return yl(t), t.subtreeFlags &= -33554433, hi(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(g(166));
          if (l = Te.current, Za(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = ql, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[jl] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || fs(l.nodeValue, e)), l || Me(t, !0);
          } else
            l = Pu(l).createTextNode(
              a
            ), l[jl] = t, t.stateNode = l;
        }
        return yl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Za(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(g(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(g(557));
              l[jl] = t;
            } else
              na(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            yl(t), l = !1;
          } else
            e = Mf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (vt(t), t) : (vt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(g(558));
        }
        return yl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = Za(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(g(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(g(317));
              u[jl] = t;
            } else
              na(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            yl(t), u = !1;
          } else
            u = Mf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (vt(t), t) : (vt(t), null);
        }
        return vt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), cc(t, t.updateQueue), yl(t), null);
      case 4:
        return za(), l === null && Fi(t.stateNode.containerInfo), t.flags |= 67108864, yl(t), null;
      case 10:
        return se(t.type), yl(t), null;
      case 19:
        if (Xf(t), a = t.memoizedState, a === null) return yl(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Qu(a, !1);
          else {
            if (zl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Kn(l), n !== null) {
                  for (t.flags |= 128, Qu(a, !1), l = n.updateQueue, t.updateQueue = l, cc(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    Y0(e, l), e = e.sibling;
                  return Gu(
                    t,
                    Ql.current & 1 | 2
                  ), Q && re(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && it() > Ec && (t.flags |= 128, u = !0, Qu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = Kn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, cc(t, l), Qu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !Q)
                return yl(t), null;
            } else
              2 * it() - a.renderingStartTime > Ec && e !== 536870912 && (t.flags |= 128, u = !0, Qu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        if (a.tail !== null) {
          l = a.tail;
          l: {
            for (e = l; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break l;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = it(), l.sibling = null, n = Ql.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || Q ? Gu(t, n) : (e = n, vl(Xl, t), vl(Ql, e), Jl === null && (Jl = t)), Q && re(t, a.treeForkCount), l;
        }
        return yl(t), null;
      case 22:
      case 23:
        return vt(t), jf(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (yl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : yl(t), e = t.updateQueue, e !== null && cc(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && Zl(ra), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), se(_l), yl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, yl(t), null;
    }
    throw Error(g(156, t.tag));
  }
  function Zv(l, t) {
    switch (_f(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return se(_l), za(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return mn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (vt(t), t.alternate === null)
            throw Error(g(340));
          na();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (vt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(g(340));
          na();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Xf(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return za(), null;
      case 10:
        return se(t.type), null;
      case 22:
      case 23:
        return vt(t), jf(), l !== null && Zl(ra), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return se(_l), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function om(l, t) {
    switch (_f(t), t.tag) {
      case 3:
        se(_l), za();
        break;
      case 26:
      case 27:
      case 5:
        mn(t);
        break;
      case 4:
        za();
        break;
      case 31:
        t.memoizedState !== null && vt(t);
        break;
      case 13:
        vt(t);
        break;
      case 19:
        Xf(t);
        break;
      case 10:
        se(t.type);
        break;
      case 22:
      case 23:
        vt(t), jf(), l !== null && Zl(ra);
        break;
      case 24:
        se(_l);
    }
  }
  function Vu(l, t) {
    try {
      var e = t.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & l) === l) {
            a = void 0;
            var n = e.create, c = e.inst;
            a = n(), c.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (f) {
      fl(t, t.return, f);
    }
  }
  function Be(l, t, e) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var c = a.inst, f = c.destroy;
            if (f !== void 0) {
              c.destroy = void 0, u = t;
              var i = e, d = f;
              try {
                d();
              } catch (E) {
                fl(
                  u,
                  i,
                  E
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (E) {
      fl(t, t.return, E);
    }
  }
  function rm(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        P0(t, e);
      } catch (a) {
        fl(l, l.return, a);
      }
    }
  }
  function mm(l, t, e) {
    e.props = ya(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      fl(l, t, a);
    }
  }
  function Wt(l, t) {
    try {
      var e = l.ref;
      if (e !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            var u = l.stateNode, n = fe(l.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = Es(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var c = new Et(l);
              T(
                l.child,
                !1,
                Dd,
                c,
                void 0,
                void 0
              ), l.stateNode = c;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof e == "function" ? l.refCleanup = e(a) : e.current = a;
      }
    } catch (f) {
      fl(l, t, f);
    }
  }
  function Vl(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          fl(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          fl(l, t, u);
        }
      else e.current = null;
  }
  function fc(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        Ns(
          l.stateNode,
          t[e]
        );
  }
  function sm(l) {
    for (var t = l.return; t !== null && (Ei(t) && Ns(l.stateNode, t.stateNode), !gi(t)); )
      t = t.return;
  }
  function Lu(l) {
    for (var t = l.return; t !== null && (Ei(t) && pd(l.stateNode, t.stateNode), !gi(t)); )
      t = t.return;
  }
  function gi(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function Ei(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function Si(l) {
    var t = l.type, e = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break l;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      fl(l, l.return, u);
    }
  }
  function Ti(l, t, e) {
    try {
      var a = l.stateNode;
      rd(a, l.type, e, t), a[Il] = t;
    } catch (u) {
      fl(l, l.return, u);
    }
  }
  function vm(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Ve(l.type) || l.tag === 4;
  }
  function bi(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || vm(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Ve(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function zi(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Kt)), fc(l, a), ll = !0;
    else if (u !== 4 && (u === 27 && (fc(l, a), a = null, Ve(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (zi(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        zi(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function ic(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), fc(l, a), ll = !0;
    else if (u !== 4 && (u === 27 && (fc(l, a), a = null, Ve(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (ic(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        ic(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function dm(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Ll(t, a, e), t[jl] = l, t[Il] = e;
    } catch (n) {
      fl(l, l.return, n);
    }
  }
  var oc = !1, dt = null;
  function ym(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (oc = !0);
  }
  var $t = null;
  function hm() {
    var l = $t;
    return $t = null, l;
  }
  var lt = 0;
  function Ja(l, t, e, a, u) {
    return lt = 0, gm(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function gm(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var c = l.stateNode;
        if (a !== null) {
          var f = no(c);
          a.push(f), f.view && (n = !0);
        } else
          n || no(c).view && (n = !0);
        oc = !0, hs(
          c,
          lt === 0 ? t : t + "_" + lt,
          e
        ), lt++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || gm(
        l.child,
        t,
        e,
        a,
        u
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function kt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? gs(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || kt(
        l.child,
        t
      )), l = l.sibling;
  }
  function rc(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (rc(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(g(544));
          var e = t.name;
          t = ie(t.default, t.share), t !== "none" && (Ja(
            l,
            e,
            t,
            null,
            !1
          ) || kt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function Oi(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = fe(a, e), n = ie(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? Ja(l, u, n, null, !1) ? (rc(l), e.paired || t || lu(l, a.onEnter)) : kt(l.child, !1) : rc(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Oi(l, t), l = l.sibling;
    else rc(l);
  }
  function Ni(l) {
    if (dt !== null && dt.size !== 0) {
      var t = dt;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var n = ie(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (Ja(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, lu(l, e.onShare)) : kt(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Ni(l);
          }
          l = l.sibling;
        }
    }
  }
  function _i(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = fe(t, l.stateNode), a = dt !== null ? dt.get(e) : void 0, u = ie(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Ja(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, dt.delete(e), lu(l, t.onShare)) : lu(l, t.onExit) : kt(l.child, !1)), dt !== null && Ni(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        _i(l), l = l.sibling;
    else
      dt !== null && Ni(l);
  }
  function Em(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = fe(t, l.stateNode);
        t = ie(t.default, t.update), l.flags &= -5, t !== "none" && Ja(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && Em(l);
      l = l.sibling;
    }
  }
  function Ai(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, kt(l.child, !1));
          }
          Ai(l);
        }
        l = l.sibling;
      }
  }
  function mc(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, kt(l.child, !1), Ai(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        mc(l), l = l.sibling;
    else Ai(l);
  }
  function Sm(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? kt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Sm(l), l = l.sibling;
  }
  function Mi(l, t, e, a, u, n, c) {
    for (var f = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (n !== null && lt < n.length) {
          var d = n[lt], E = no(i);
          (d.view || E.view) && (f = !0);
          var b;
          if (b = (l.flags & 4) === 0)
            if (E.clip) b = !0;
            else {
              b = d.rect;
              var s = E.rect;
              b = b.y !== s.y || b.x !== s.x || b.height !== s.height || b.width !== s.width;
            }
          b && (l.flags |= 4), E.abs ? E = !d.abs : (d = d.rect, E = E.rect, E = d.height !== E.height || d.width !== E.width), E && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && hs(
          i,
          lt === 0 ? e : e + "_" + lt,
          u
        ), f && (l.flags & 4) !== 0 || ($t === null && ($t = []), $t.push(
          i,
          lt === 0 ? a : a + "_" + lt,
          t.memoizedProps
        )), lt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && c ? l.flags |= t.flags & 32 : Mi(
        l,
        t.child,
        e,
        a,
        u,
        n,
        c
      ) && (f = !0));
      t = t.sibling;
    }
    return f;
  }
  function Tm(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = fe(e, a), n = ie(e.default, e.update), c;
        c = l.memoizedState, l.memoizedState = null, a = l;
        var f = l.child;
        lt = 0, u = Mi(
          a,
          f,
          u,
          u,
          n,
          c,
          !1
        ), (l.flags & 4) !== 0 && u && lu(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Tm(l);
      l = l.sibling;
    }
  }
  var Yl = !1, nl = !1, Ft = !1, Di = !1, bm = typeof WeakSet == "function" ? WeakSet : Set, Bl = null, It = !1, Ku = !1, sc = !1, pi = !1;
  function jv(l, t, e) {
    if (l = l.containerInfo, lo = ru, l = _0(l), yf(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var n = u.anchorOffset, c = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break l;
            }
            var f = 0, i = -1, d = -1, E = 0, b = 0, s = l, h = null;
            t: for (; ; ) {
              for (var N; s !== a || n !== 0 && s.nodeType !== 3 || (i = f + n), s !== c || u !== 0 && s.nodeType !== 3 || (d = f + u), s.nodeType === 3 && (f += s.nodeValue.length), (N = s.firstChild) !== null; )
                h = s, s = N;
              for (; ; ) {
                if (s === l) break t;
                if (h === a && ++E === n && (i = f), h === c && ++b === u && (d = f), (N = s.nextSibling) !== null) break;
                s = h, h = s.parentNode;
              }
              s = N;
            }
            a = i === -1 || d === -1 ? null : { start: i, end: d };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (to = { focusedElem: l, selectionRange: a }, ru = !1, e = (e & 335544064) === e, Bl = t, t = e ? 9270 : 1024; Bl !== null; ) {
      if (l = Bl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && _i(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && ym(l), vc(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && _i(a), vc(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && ym(l), vc(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Bl = a) : (e && Em(l), vc(e));
      }
    }
    dt = null;
  }
  function vc(l) {
    for (; Bl !== null; ) {
      var t = Bl, e = l, a = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            e = void 0, u = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var c = ya(
                t.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                c,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (f) {
              fl(t, t.return, f);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              io(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  io(a);
                  break;
                default:
                  a.textContent = "";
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
          e && a !== null && (e = fe(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = ie(u.default, u.update), u !== "none" && Ja(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(g(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Bl = a;
        break;
      }
      Bl = t.return;
    }
  }
  function zm(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Pt(l, e), a & 4 && Vu(5, e);
        break;
      case 1:
        if (Pt(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (c) {
              fl(e, e.return, c);
            }
          else {
            var u = ya(
              e.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                u,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              fl(
                e,
                e.return,
                c
              );
            }
          }
        a & 64 && rm(e), a & 512 && Wt(e, e.return);
        break;
      case 3:
        if (Pt(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
          if (t = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                t = e.child.stateNode;
                break;
              case 1:
                t = e.child.stateNode;
            }
          try {
            P0(l, t);
          } catch (c) {
            fl(e, e.return, c);
          }
        }
        break;
      case 27:
        t === null && a & 4 && dm(e);
      case 26:
      case 5:
        Pt(l, e), t === null && a & 4 && Si(e), a & 512 && Wt(e, e.return);
        break;
      case 12:
        Pt(l, e);
        break;
      case 31:
        Pt(l, e), a & 4 && Am(l, e);
        break;
      case 13:
        Pt(l, e), a & 4 && Mm(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = Fv.bind(
          null,
          e
        ), Hd(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Yl, !a) {
          var n = t !== null && t.memoizedState !== null || nl;
          t = Yl, u = nl, Yl = a, (nl = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Yt(
            l,
            e,
            a
          )) : Pt(l, e), Yl = t, nl = u;
        }
        break;
      case 30:
        Pt(l, e), a & 512 && Wt(e, e.return);
        break;
      case 7:
        a & 512 && Wt(e, e.return);
      default:
        Pt(l, e);
    }
  }
  function Ui(l, t) {
    for (l = l.child; l !== null; )
      Om(l, t), l = l.sibling;
  }
  function Om(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var e = l.stateNode;
          if (t) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = l.stateNode, n = l.memoizedProps.style, c = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (i) {
          fl(l, l.return, i);
        }
        Ci(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, ll = !0;
        } catch (i) {
          fl(l, l.return, i);
        }
        break;
      case 18:
        try {
          var f = l.stateNode;
          t ? ys(f, !0) : ys(l.stateNode, !1);
        } catch (i) {
          fl(l, l.return, i);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Ui(l, t);
        break;
      default:
        Ui(l, t);
    }
  }
  function Ci(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              Om(e, a);
              break l;
            case 22:
              e.memoizedState === null && Ci(e, a);
              break l;
            default:
              Ci(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function Nm(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Nm(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && En(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var El = null, tt = !1;
  function Rt(l, t, e) {
    for (e = e.child; e !== null; )
      _m(l, t, e), e = e.sibling;
  }
  function _m(l, t, e) {
    if (ot && typeof ot.onCommitFiberUnmount == "function")
      try {
        ot.onCommitFiberUnmount(du, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        nl || Vl(e, t), Rt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !nl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        nl || Vl(e, t), Lu(e);
        var a = El, u = tt;
        Ve(e.type) && (El = e.stateNode, tt = !1), Rt(
          l,
          t,
          e
        ), ps(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), El = a, tt = u;
        break;
      case 5:
        nl || Vl(e, t), Lu(e);
      case 6:
        if (e.tag === 6 && Lu(e), a = El, u = tt, El = null, Rt(
          l,
          t,
          e
        ), El = a, tt = u, El !== null)
          if (tt)
            try {
              (El.nodeType === 9 ? El.body : El.nodeName === "HTML" ? El.ownerDocument.body : El).removeChild(e.stateNode), ll = !0;
            } catch (n) {
              fl(
                e,
                t,
                n
              );
            }
          else
            try {
              El.removeChild(e.stateNode), ll = !0;
            } catch (n) {
              fl(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        El !== null && (tt ? (l = El, ds(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), mu(l)) : ds(El, e.stateNode));
        break;
      case 4:
        a = El, u = tt, El = e.stateNode.containerInfo, tt = !0, Rt(
          l,
          t,
          e
        ), El = a, tt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Be(2, e, t), nl || Be(4, e, t), Rt(
          l,
          t,
          e
        );
        break;
      case 1:
        nl || (Vl(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && mm(
          e,
          t,
          a
        )), Rt(
          l,
          t,
          e
        );
        break;
      case 21:
        Rt(
          l,
          t,
          e
        );
        break;
      case 22:
        nl = (a = nl) || e.memoizedState !== null, Rt(
          l,
          t,
          e
        ), nl = a;
        break;
      case 30:
        Vl(e, t), Rt(
          l,
          t,
          e
        );
        break;
      case 7:
        nl || Vl(e, t), Rt(
          l,
          t,
          e
        );
        break;
      default:
        Rt(
          l,
          t,
          e
        );
    }
  }
  function Am(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        mu(l);
      } catch (e) {
        fl(t, t.return, e);
      }
    }
  }
  function Mm(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        mu(l);
      } catch (e) {
        fl(t, t.return, e);
      }
  }
  function xv(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new bm()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new bm()), t;
      default:
        throw Error(g(435, l.tag));
    }
  }
  function dc(l, t) {
    var e = xv(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = Iv.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function $l(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], c = l, f = t, i = f;
        l: for (; i !== null; ) {
          switch (i.tag) {
            case 27:
              if (Ve(i.type)) {
                El = i.stateNode, tt = !1;
                break l;
              }
              break;
            case 5:
              El = i.stateNode, tt = !1;
              break l;
            case 3:
            case 4:
              El = i.stateNode.containerInfo, tt = !0;
              break l;
          }
          i = i.return;
        }
        if (El === null) throw Error(g(160));
        _m(c, f, n), El = null, tt = !1, c = n.alternate, c !== null && (c.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Dm(t, l, e), t = t.sibling;
  }
  var qt = null;
  function Dm(l, t, e) {
    var a = l.alternate, u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var c = a[n];
            c.ref.impl = c.nextImpl;
          }
        $l(t, l, e), kl(l), u & 4 && (Be(3, l, l.return), Vu(3, l), Be(5, l, l.return));
        break;
      case 1:
        $l(t, l, e), kl(l), u & 512 && (nl || a === null || Vl(a, a.return)), u & 64 && Yl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = qt, $l(t, l, e), kl(l), u & 512 && (nl || a === null || Vl(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (Yl)
                  l.stateNode = ms(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, e = l.memoizedProps, u = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[gu] || a[jl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), Ll(a, t, e), a[jl] = l, Rl(a), t = a;
                        break l;
                      case "link":
                        if (n = Ys(
                          "link",
                          "href",
                          u
                        ).get(t + (e.href || ""))) {
                          for (c = 0; c < n.length; c++)
                            if (a = n[c], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(c, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), Ll(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = Ys(
                          "meta",
                          "content",
                          u
                        ).get(t + (e.content || ""))) {
                          for (c = 0; c < n.length; c++)
                            if (a = n[c], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(c, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), Ll(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(g(468, t));
                    }
                    a[jl] = l, Rl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Yl || ho(n, l.type, l.stateNode);
            else
              l.stateNode = qs(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || nl || t.parentNode.removeChild(t)) : u.count--, e === null ? Yl || ho(n, l.type, l.stateNode) : qs(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Ti(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        $l(t, l, e), kl(l), u & 512 && (nl || a === null || Vl(a, a.return)), a !== null && u & 4 && Ti(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = Ft, Ft = !1, $l(t, l, e), Ft = n, kl(l), u & 512 && (nl || a === null || Vl(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Da(t, ""), ll = !0;
          } catch (E) {
            fl(l, l.return, E);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, Ti(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (Di = !0);
        break;
      case 6:
        if ($l(t, l, e), kl(l), u & 4) {
          if (l.stateNode === null)
            throw Error(g(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, ll = !0;
          } catch (E) {
            fl(l, l.return, E);
          }
        }
        break;
      case 3:
        if (ll = !1, pc = null, n = qt, qt = ln(t.containerInfo), $l(t, l, e), qt = n, kl(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            mu(t.containerInfo);
          } catch (E) {
            fl(l, l.return, E);
          }
        Di && (Di = !1, pm(l)), ll = !1;
        break;
      case 4:
        u = Ft, Ft = Yl, a = $o(), n = qt, qt = ln(
          l.stateNode.containerInfo
        ), $l(t, l, e), kl(l), qt = n, ll && Ku && (sc = !0), ll = a, Ft = u;
        break;
      case 12:
        $l(t, l, e), kl(l);
        break;
      case 31:
        $l(t, l, e), kl(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, dc(l, t)));
        break;
      case 13:
        $l(t, l, e), kl(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (gc = it()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, dc(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var f = Yl, i = nl, d = Ft;
        Yl = f || n, Ft = d || n, nl = i || c, $l(t, l, e), nl = i, Ft = d, Yl = f, kl(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || c || Yl || nl || (t = c || nl, e = Yl, a = nl, Yl = n || Yl, nl = t, Ge(l, 2), Yl = e, nl = a), !n && Ft || Ui(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, dc(l, e))));
        break;
      case 19:
        $l(t, l, e), kl(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, dc(l, t)));
        break;
      case 30:
        u & 512 && (nl || a === null || Vl(a, a.return)), u = $o(), n = Ku, c = (e & 335544064) === e, f = l.memoizedProps, Ku = c && ie(
          f.default,
          f.update
        ) !== "none", $l(t, l, e), kl(l), c && a !== null && ll && (l.flags |= 4), Ku = n, ll = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (nl || a === null || Vl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        $l(t, l, e), kl(l);
    }
  }
  function kl(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (vm(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (Ei(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (gi(u)) break;
          u = u.return;
        }
        var c = a;
        if (e == null) throw Error(g(160));
        switch (e.tag) {
          case 27:
            var f = e.stateNode, i = bi(l);
            ic(
              l,
              i,
              f,
              c
            );
            break;
          case 5:
            var d = e.stateNode;
            e.flags & 32 && (Da(d, ""), e.flags &= -33);
            var E = bi(l);
            ic(
              l,
              E,
              d,
              c
            );
            break;
          case 3:
          case 4:
            var b = e.stateNode.containerInfo, s = bi(l);
            zi(
              l,
              s,
              b,
              c
            );
            break;
          default:
            throw Error(g(161));
        }
      } catch (h) {
        fl(l, l.return, h);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function pm(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        pm(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ru = !0, t.reset(), ru = !1), l = l.sibling;
      }
  }
  function wa(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Um(t, l), t = t.sibling;
    else Tm(t);
  }
  function Um(l, t) {
    var e = l.alternate;
    if (e === null) Oi(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (pi = It = !1, hm(), wa(t, l), !It && !sc) {
            if (l = $t, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                gs(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), l.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), pi = !0;
          }
          $t = null;
          break;
        case 5:
          wa(t, l);
          break;
        case 4:
          a = It, It = !1, wa(t, l), It && (sc = !0), It = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? Oi(l, !1) : wa(t, l));
          break;
        case 30:
          a = It, u = hm(), It = !1, wa(t, l), It && (l.flags |= 4);
          var n = l.memoizedProps, c = l.stateNode;
          t = fe(n, c), c = fe(e.memoizedProps, c);
          var f = ie(n.default, n.update);
          f === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, lt = 0, t = Mi(
            l,
            e,
            t,
            c,
            f,
            n,
            !0
          ), lt !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (lu(
            l,
            l.memoizedProps.onUpdate
          ), $t = u) : u !== null && (u.push.apply(u, $t), $t = u), It = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          wa(t, l);
      }
  }
  function Pt(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        zm(l, t.alternate, t), t = t.sibling;
  }
  function Ge(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, a = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Be(4, e, e.return), Ge(
            e,
            a
          );
          break;
        case 1:
          Vl(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && mm(
            e,
            e.return,
            u
          ), Ge(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && ps(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          Vl(e, e.return), e.tag !== 5 && e.tag !== 27 || Lu(e), Ge(
            e,
            a
          );
          break;
        case 6:
          Lu(e);
          break;
        case 26:
          Vl(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || nl || u.parentNode.removeChild(u), Ge(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && Ge(
            e,
            a
          );
          break;
        case 30:
          Vl(e, e.return), Ge(
            e,
            a
          );
          break;
        case 7:
          Vl(e, e.return);
        default:
          Ge(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function Yt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, c = n.flags, f = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Yt(
            u,
            n,
            e
          ), Vu(4, n);
          break;
        case 1:
          if (Yt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (E) {
              fl(a, a.return, E);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var i = a.stateNode;
            try {
              var d = u.shared.hiddenCallbacks;
              if (d !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < d.length; u++)
                  I0(d[u], i);
            } catch (E) {
              fl(a, a.return, E);
            }
          }
          f && c & 64 && rm(n), Wt(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && dm(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || sm(n), Yt(
            u,
            n,
            e
          ), f && a === null && c & 4 && Si(n), Wt(n, n.return);
          break;
        case 6:
          sm(n);
          break;
        case 26:
          i = n.stateNode, n.memoizedState !== null || i === null || Yl || ho(
            ln(i.ownerDocument),
            n.type,
            i
          ), Yt(
            u,
            n,
            e
          ), f && a === null && c & 4 && Si(n), Wt(n, n.return);
          break;
        case 12:
          Yt(
            u,
            n,
            e
          );
          break;
        case 31:
          Yt(
            u,
            n,
            e
          ), f && c & 4 && Am(u, n);
          break;
        case 13:
          Yt(
            u,
            n,
            e
          ), f && c & 4 && Mm(u, n);
          break;
        case 22:
          n.memoizedState === null && Yt(
            u,
            n,
            e
          ), Wt(n, n.return);
          break;
        case 30:
          Yt(
            u,
            n,
            e
          ), Wt(n, n.return);
          break;
        case 7:
          Wt(n, n.return);
        default:
          Yt(
            u,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Hi(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Uu(e));
  }
  function Ri(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Uu(l));
  }
  function Dt(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Cm(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && Sm(t);
  }
  function Cm(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && mc(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Dt(
          l,
          t,
          e,
          a
        ), n & 2048 && Vu(9, t);
        break;
      case 1:
        Dt(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        Dt(
          l,
          t,
          e,
          a
        ), u && pi && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Uu(n)));
        break;
      case 12:
        if (n & 2048) {
          Dt(
            l,
            t,
            e,
            a
          ), n = t.stateNode;
          try {
            var c = t.memoizedProps, f = c.id, i = c.onPostCommit;
            typeof i == "function" && i(
              f,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (d) {
            fl(t, t.return, d);
          }
        } else
          Dt(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        Dt(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        Dt(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = t.stateNode, f = t.alternate, t.memoizedState !== null ? (u && f !== null && f.memoizedState === null && mc(f), c._visibility & 2 ? Dt(
          l,
          t,
          e,
          a
        ) : Ju(
          l,
          t
        )) : (u && f !== null && f.memoizedState !== null && mc(t), c._visibility & 2 ? Dt(
          l,
          t,
          e,
          a
        ) : (c._visibility |= 2, Wa(
          l,
          t,
          e,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Hi(f, t);
        break;
      case 24:
        Dt(
          l,
          t,
          e,
          a
        ), n & 2048 && Ri(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && (kt(n.child, !0), kt(t.child, !0))), Dt(
          l,
          t,
          e,
          a
        );
        break;
      default:
        Dt(
          l,
          t,
          e,
          a
        );
    }
  }
  function Wa(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, c = t, f = e, i = a, d = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          Wa(
            n,
            c,
            f,
            i,
            u
          ), Vu(8, c);
          break;
        case 23:
          break;
        case 22:
          var E = c.stateNode;
          c.memoizedState !== null ? E._visibility & 2 ? Wa(
            n,
            c,
            f,
            i,
            u
          ) : Ju(
            n,
            c
          ) : (E._visibility |= 2, Wa(
            n,
            c,
            f,
            i,
            u
          )), u && d & 2048 && Hi(
            c.alternate,
            c
          );
          break;
        case 24:
          Wa(
            n,
            c,
            f,
            i,
            u
          ), u && d & 2048 && Ri(c.alternate, c);
          break;
        default:
          Wa(
            n,
            c,
            f,
            i,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Ju(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            Ju(e, a), u & 2048 && Hi(
              a.alternate,
              a
            );
            break;
          case 24:
            Ju(e, a), u & 2048 && Ri(a.alternate, a);
            break;
          default:
            Ju(e, a);
        }
        t = t.sibling;
      }
  }
  var ha = 8192;
  function ga(l, t, e) {
    if (l.subtreeFlags & ha)
      for (l = l.child; l !== null; )
        Hm(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Hm(l, t, e) {
    switch (l.tag) {
      case 26:
        ga(
          l,
          t,
          e
        ), l.flags & ha && (l.memoizedState !== null ? Jd(
          e,
          qt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && js(e, l)));
        break;
      case 5:
        ga(
          l,
          t,
          e
        ), l.flags & ha && (l = l.stateNode, (t & 335544128) === t && js(e, l));
        break;
      case 3:
      case 4:
        var a = qt;
        qt = ln(l.stateNode.containerInfo), ga(
          l,
          t,
          e
        ), qt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ha, ha = 16777216, ga(
          l,
          t,
          e
        ), ha = a) : ga(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & ha) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var u = l.stateNode;
          u.paired = null, dt === null && (dt = /* @__PURE__ */ new Map()), dt.set(a, u);
        }
        ga(
          l,
          t,
          e
        );
        break;
      default:
        ga(
          l,
          t,
          e
        );
    }
  }
  function Rm(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function wu(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Bl = a, Ym(
            a,
            l
          );
        }
      Rm(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        qm(l), l = l.sibling;
  }
  function qm(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        wu(l), l.flags & 2048 && Be(9, l, l.return);
        break;
      case 3:
        wu(l);
        break;
      case 12:
        wu(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, yc(l)) : wu(l);
        break;
      default:
        wu(l);
    }
  }
  function yc(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Bl = a, Ym(
            a,
            l
          );
        }
      Rm(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Be(8, t, t.return), yc(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, yc(t));
          break;
        default:
          yc(t);
      }
      l = l.sibling;
    }
  }
  function Ym(l, t) {
    for (; Bl !== null; ) {
      var e = Bl;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Be(8, e, t);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Uu(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Bl = a;
      else
        l: for (e = l; Bl !== null; ) {
          a = Bl;
          var u = a.sibling, n = a.return;
          if (Nm(a), a === e) {
            Bl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Bl = u;
            break l;
          }
          Bl = n;
        }
    }
  }
  var Xv = {
    getCacheForType: function(l) {
      var t = xl(_l), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return xl(_l).controller.signal;
    }
  }, Qv = typeof WeakMap == "function" ? WeakMap : Map, al = 0, ml = null, K = null, w = 0, cl = 0, yt = null, Ze = !1, $a = !1, qi = !1, ge = 0, zl = 0, je = 0, Ea = 0, hc = 0, ht = 0, ka = 0, Wu = null, et = null, Yi = !1, gc = 0, Bm = 0, Ec = 1 / 0, Sc = null, xe = null, Tl = 0, Bt = null, Sa = null, le = 0, Bi = 0, Gi = null, Gm = null, Fa = null, Ia = null, Pa = null, $u = 0, Tc = null;
  function gt() {
    return (al & 2) !== 0 && w !== 0 ? w & -w : D.T !== null ? wi() : xo();
  }
  function Zm() {
    if (ht === 0)
      if ((w & 536870912) === 0 || Q) {
        var l = dn;
        dn <<= 1, (dn & 3932160) === 0 && (dn = 262144), ht = l;
      } else ht = 536870912;
    return l = Xl.current, l !== null && (l.flags |= 32), ht;
  }
  function lu(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = Es(
        fe(l.memoizedProps, e)
      )), Ia === null && (Ia = []), Ia.push(t.bind(null, a));
    }
  }
  function at(l, t, e) {
    (l === ml && (cl === 2 || cl === 9) || l.cancelPendingCommit !== null) && (tu(l, 0), Xe(
      l,
      w,
      ht,
      !1
    )), hu(l, e), ((al & 2) === 0 || l !== ml) && (l === ml && ((al & 2) === 0 && (Ea |= e), zl === 4 && Xe(
      l,
      w,
      ht,
      !1
    )), te(l));
  }
  function jm(l, t, e) {
    if ((al & 6) !== 0) throw Error(g(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || yu(l, t), u = a ? Kv(l, t) : ji(l, t, !0), n = a;
    do {
      if (u === 0) {
        $a && !a && Xe(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !Vv(e)) {
          u = ji(l, t, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var c = 0;
          else
            c = l.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            t = c;
            l: {
              var f = l;
              u = Wu;
              var i = f.current.memoizedState.isDehydrated;
              if (i && (tu(f, c).flags |= 256), c = ji(
                f,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (qi && !i) {
                  f.errorRecoveryDisabledLanes |= n, Ea |= n, u = 4;
                  break l;
                }
                n = et, et = u, n !== null && (et === null ? et = n : et.push.apply(
                  et,
                  n
                ));
              }
              u = c;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          tu(l, 0), Xe(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = u, n) {
            case 0:
            case 1:
              throw Error(g(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Xe(
                a,
                t,
                ht,
                !Ze
              );
              break l;
            case 2:
              et = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(g(329));
          }
          if ((t & 62914560) === t && (u = gc + 300 - it(), 10 < u)) {
            if (Xe(
              a,
              t,
              ht,
              !Ze
            ), hn(a, 0, !0) !== 0) break l;
            le = t, a.timeoutHandle = uo(
              xm.bind(
                null,
                a,
                e,
                et,
                Sc,
                Yi,
                t,
                ht,
                Ea,
                ka,
                Ze,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          xm(
            a,
            e,
            et,
            Sc,
            Yi,
            t,
            ht,
            Ea,
            ka,
            Ze,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    te(l);
  }
  function xm(l, t, e, a, u, n, c, f, i, d, E, b, s, h) {
    l.timeoutHandle = -1;
    var N = t.subtreeFlags, M = (n & 335544064) === n;
    if (b = null, (M || N & 8192 || (N & 16785408) === 16785408) && (b = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Kt
    }, dt = null, Hm(
      t,
      n,
      b
    ), M && (N = b, M = l.containerInfo, M = (M.nodeType === 9 ? M : M.ownerDocument).__reactViewTransition, M != null && (N.count++, N.waitingForViewTransition = !0, N = an.bind(N), M.finished.then(N, N))), N = (n & 62914560) === n ? gc - it() : (n & 4194048) === n ? Bm - it() : 0, N = wd(
      b,
      N
    ), N !== null)) {
      le = n, l.cancelPendingCommit = N(
        Wm.bind(
          null,
          l,
          t,
          n,
          e,
          a,
          u,
          c,
          f,
          i,
          d,
          E,
          b,
          null,
          s,
          h
        )
      ), Xe(l, n, c, !d);
      return;
    }
    Wm(
      l,
      t,
      n,
      e,
      a,
      u,
      c,
      f,
      i,
      d,
      E,
      b
    );
  }
  function Vv(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!st(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = t.child, t.subtreeFlags & 16384 && e !== null)
        e.return = t, t = e;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Xe(l, t, e, a) {
    t = Yo(l, t), t &= ~hc, t &= ~Ea, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - rt(u), c = 1 << n;
      a[n] = -1, u &= ~c;
    }
    e !== 0 && Go(l, e, t);
  }
  function bc() {
    return (al & 6) === 0 ? (ku(0), !1) : !0;
  }
  function Zi() {
    if (K !== null) {
      if (cl === 0)
        var l = K.return;
      else
        l = K, me = ca = null, Jf(l), Xa = null, Ru = 0, l = K;
      for (; l !== null; )
        om(l.alternate, l), l = l.return;
      K = null;
    }
  }
  function tu(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, vd(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), le = 0, Zi(), ml = l, K = e = oe(l.current, null), w = t, cl = 0, yt = null, Ze = !1, $a = yu(l, t), qi = !1, ka = ht = hc = Ea = je = zl = 0, et = Wu = null, Yi = !1, ge = Yo(l, t), pn(), e;
  }
  function Xm(l, t) {
    x = null, D.H = lc, t === xa || t === xn ? (t = W0(), cl = 3) : t === Rf ? (t = W0(), cl = 4) : cl = t === fi ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, yt = t, K === null && (zl = 1, tc(
      l,
      Nt(t, l.current)
    ));
  }
  function Qm() {
    var l = Xl.current;
    return l === null ? !0 : (w & 4194048) === w ? Jl === null : (w & 62914560) === w || (w & 536870912) !== 0 ? l === Jl : !1;
  }
  function Vm() {
    var l = D.H;
    return D.H = lc, l === null ? lc : l;
  }
  function Lm() {
    var l = D.A;
    return D.A = Xv, l;
  }
  function zc() {
    zl = 4, Ze || (w & 4194048) !== w && Xl.current !== null || ($a = !0), (je & 134217727) === 0 && (Ea & 134217727) === 0 || ml === null || Xe(
      ml,
      w,
      ht,
      !1
    );
  }
  function ji(l, t, e) {
    var a = al;
    al |= 2;
    var u = Vm(), n = Lm();
    (ml !== l || w !== t) && (Sc = null, tu(l, t)), t = !1;
    var c = zl;
    l: do
      try {
        if (cl !== 0 && K !== null) {
          var f = K, i = yt;
          switch (cl) {
            case 8:
              Zi(), c = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Xl.current === null && (t = !0);
              var d = cl;
              if (cl = 0, yt = null, eu(l, f, i, d), e && $a) {
                c = 0;
                break l;
              }
              break;
            default:
              d = cl, cl = 0, yt = null, eu(l, f, i, d);
          }
        }
        Lv(), c = zl;
        break;
      } catch (E) {
        Xm(l, E);
      }
    while (!0);
    return t && l.shellSuspendCounter++, me = ca = null, al = a, D.H = u, D.A = n, K === null && (ml = null, w = 0, pn()), c;
  }
  function Lv() {
    for (; K !== null; ) Km(K);
  }
  function Kv(l, t) {
    var e = al;
    al |= 2;
    var a = Vm(), u = Lm();
    ml !== l || w !== t ? (Sc = null, Ec = it() + 500, tu(l, t)) : $a = yu(
      l,
      t
    );
    l: do
      try {
        if (cl !== 0 && K !== null) {
          t = K;
          var n = yt;
          t: switch (cl) {
            case 1:
              cl = 0, yt = null, eu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (J0(n)) {
                cl = 0, yt = null, Jm(t);
                break;
              }
              t = function() {
                cl !== 2 && cl !== 9 || ml !== l || (cl = 7), te(l);
              }, n.then(t, t);
              break l;
            case 3:
              cl = 7;
              break l;
            case 4:
              cl = 5;
              break l;
            case 7:
              J0(n) ? (cl = 0, yt = null, Jm(t)) : (cl = 0, yt = null, eu(l, t, n, 7));
              break;
            case 5:
              var c = null;
              switch (K.tag) {
                case 26:
                  c = K.memoizedState;
                case 5:
                case 27:
                  var f = K;
                  if (c ? Gs(c) : f.stateNode.complete) {
                    cl = 0, yt = null;
                    var i = f.sibling;
                    if (i !== null) K = i;
                    else {
                      var d = f.return;
                      d !== null ? (K = d, Oc(d)) : K = null;
                    }
                    break t;
                  }
              }
              cl = 0, yt = null, eu(l, t, n, 5);
              break;
            case 6:
              cl = 0, yt = null, eu(l, t, n, 6);
              break;
            case 8:
              Zi(), zl = 6;
              break l;
            default:
              throw Error(g(462));
          }
        }
        Jv();
        break;
      } catch (E) {
        Xm(l, E);
      }
    while (!0);
    return me = ca = null, D.H = a, D.A = u, al = e, K !== null ? 0 : (ml = null, w = 0, pn(), zl);
  }
  function Jv() {
    for (; K !== null && !o1(); )
      Km(K);
  }
  function Km(l) {
    var t = fm(l.alternate, l, ge);
    l.memoizedProps = l.pendingProps, t === null ? Oc(l) : K = t;
  }
  function Jm(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = lm(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          w
        );
        break;
      case 11:
        t = lm(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          w
        );
        break;
      case 5:
        Jf(t);
        var a = t;
        a === ql && (Q ? (Yn(a), a.tag === 5 && a.stateNode != null && (dl = a.stateNode)) : (Yn(a), Q = !0));
      default:
        om(e, t), t = K = Y0(t, ge), t = fm(e, t, ge);
    }
    l.memoizedProps = l.pendingProps, t === null ? Oc(l) : K = t;
  }
  function eu(l, t, e, a) {
    me = ca = null, Jf(t), Xa = null, Ru = 0;
    var u = t.return;
    try {
      if (Rv(
        l,
        u,
        t,
        e,
        w
      )) {
        zl = 1, tc(
          l,
          Nt(e, l.current)
        ), K = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw K = u, n;
      zl = 1, tc(
        l,
        Nt(e, l.current)
      ), K = null;
      return;
    }
    t.flags & 32768 ? (Q || a === 1 ? l = !0 : $a || (w & 536870912) !== 0 ? l = !1 : (Ze = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Xl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), wm(t, l)) : Oc(t);
  }
  function Oc(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        wm(
          t,
          Ze
        );
        return;
      }
      l = t.return;
      var e = Gv(
        t.alternate,
        t,
        ge
      );
      if (e !== null) {
        K = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        K = t;
        return;
      }
      K = t = l;
    } while (t !== null);
    zl === 0 && (zl = 5);
  }
  function wm(l, t) {
    do {
      var e = Zv(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, K = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        K = l;
        return;
      }
      K = l = e;
    } while (l !== null);
    zl = 6, K = null;
  }
  function Wm(l, t, e, a, u, n, c, f, i, d, E, b) {
    l.cancelPendingCommit = null;
    do
      Nc();
    while (Tl !== 0);
    if ((al & 6) !== 0) throw Error(g(327));
    if (t !== null) {
      if (t === l.current) throw Error(g(177));
      l === ml && (K = ml = null, w = 0), Sa = t, Bt = l, le = e, Gi = u, Gm = a, wv(
        l,
        t,
        e,
        c,
        f,
        i,
        b
      );
    }
  }
  function wv(l, t, e, a, u, n, c) {
    var f = t.lanes | t.childLanes;
    if (Bi = f, f |= Tf, S1(
      l,
      e,
      f,
      a,
      u,
      n
    ), Ia = null, (e & 335544064) === e ? (Pa = bv(l), a = 10262) : (Pa = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, Pv(sn, function() {
      return Vi(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), oc = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = D.T, D.T = null, u = G.p, G.p = 2, n = al, al |= 4;
      try {
        jv(l, t, e);
      } finally {
        al = n, G.p = u, D.T = a;
      }
    }
    Tl = 1, oc ? Fa = Sd(
      c,
      l.containerInfo,
      Pa,
      xi,
      Xi,
      $v,
      Qi,
      Vi,
      Wv
    ) : (xi(), Xi(), Qi());
  }
  function Wv(l) {
    if (Tl !== 0) {
      var t = Bt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function $v() {
    Tl === 3 && (Tl = 0, Um(Sa, Bt), Tl = 4);
  }
  function xi() {
    if (Tl === 1) {
      Tl = 0;
      var l = Bt, t = Sa, e = le, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = D.T, D.T = null;
        var u = G.p;
        G.p = 2;
        var n = al;
        al |= 4;
        try {
          Ku = sc = !1, Dm(t, l, e), e = to;
          var c = _0(l.containerInfo), f = e.focusedElem, i = e.selectionRange;
          if (c !== f && f && f.ownerDocument && N0(
            f.ownerDocument.documentElement,
            f
          )) {
            if (i !== null && yf(f)) {
              var d = i.start, E = i.end;
              if (E === void 0 && (E = d), "selectionStart" in f)
                f.selectionStart = d, f.selectionEnd = Math.min(
                  E,
                  f.value.length
                );
              else {
                var b = f.ownerDocument || document, s = b && b.defaultView || window;
                if (s.getSelection) {
                  var h = s.getSelection(), N = f.textContent.length, M = Math.min(i.start, N), X = i.end === void 0 ? M : Math.min(i.end, N);
                  !h.extend && M > X && (c = X, X = M, M = c);
                  var v = O0(
                    f,
                    M
                  ), r = O0(
                    f,
                    X
                  );
                  if (v && r && (h.rangeCount !== 1 || h.anchorNode !== v.node || h.anchorOffset !== v.offset || h.focusNode !== r.node || h.focusOffset !== r.offset)) {
                    var y = b.createRange();
                    y.setStart(v.node, v.offset), h.removeAllRanges(), M > X ? (h.addRange(y), h.extend(r.node, r.offset)) : (y.setEnd(r.node, r.offset), h.addRange(y));
                  }
                }
              }
            }
            for (b = [], h = f; h = h.parentNode; )
              h.nodeType === 1 && b.push({
                element: h,
                left: h.scrollLeft,
                top: h.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < b.length; f++) {
              var S = b[f];
              S.element.scrollLeft = S.left, S.element.scrollTop = S.top;
            }
          }
          ru = !!lo, to = lo = null;
        } finally {
          al = n, G.p = u, D.T = a;
        }
      }
      l.current = t, Tl = 2;
    }
  }
  function Xi() {
    if (Tl === 2) {
      Tl = 0;
      var l = Bt, t = Sa, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = D.T, D.T = null;
        var a = G.p;
        G.p = 2;
        var u = al;
        al |= 4;
        try {
          zm(l, t.alternate, t);
        } finally {
          al = u, G.p = a, D.T = e;
        }
      }
      Tl = 3;
    }
  }
  function Qi() {
    if (Tl === 4 || Tl === 3) {
      Tl = 0;
      var l = Fa;
      Fa = null, r1();
      var t = Bt, e = Sa, a = le, u = Gm, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Tl = 5 : (Tl = 0, Sa = Bt = null, $m(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (xe = null), kc(a), e = e.stateNode, ot && typeof ot.onCommitFiberRoot == "function")
        try {
          ot.onCommitFiberRoot(
            du,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = D.T, n = G.p, G.p = 2, D.T = null;
        try {
          for (var c = t.onRecoverableError, f = 0; f < u.length; f++) {
            var i = u[f];
            c(i.value, {
              componentStack: i.stack
            });
          }
        } finally {
          D.T = e, G.p = n;
        }
      }
      if (u = Ia, c = Pa, Pa = null, u !== null && (Ia = null, c === null && (c = []), l !== null))
        for (i = 0; i < u.length; i++)
          e = (0, u[i])(
            c
          ), e !== void 0 && l.finished.finally(e);
      (le & 3) !== 0 && Nc(), te(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Tc ? $u++ : ($u = 0, Tc = t) : ($u = 0, Tc = null), ku(0);
    }
  }
  function $m(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Uu(t)));
  }
  function Nc() {
    return Fa !== null && (Fa.skipTransition(), Fa = null), xi(), Xi(), Qi(), Vi();
  }
  function Vi() {
    if (Tl !== 5) return !1;
    var l = Bt, t = Bi;
    Bi = 0;
    var e = kc(le), a = D.T, u = G.p;
    try {
      G.p = 32 > e ? 32 : e, D.T = null, e = Gi, Gi = null;
      var n = Bt, c = le;
      if (Tl = 0, Sa = Bt = null, le = 0, (al & 6) !== 0) throw Error(g(331));
      var f = al;
      if (al |= 4, qm(n.current), Cm(
        n,
        n.current,
        c,
        e
      ), al = f, ku(0, !1), ot && typeof ot.onPostCommitFiberRoot == "function")
        try {
          ot.onPostCommitFiberRoot(du, n);
        } catch {
        }
      return !0;
    } finally {
      G.p = u, D.T = a, $m(l, t);
    }
  }
  function km(l, t, e) {
    t = Nt(e, t), t = ci(l.stateNode, t, 2), l = He(l, t, 2), l !== null && (hu(l, 2), te(l));
  }
  function fl(l, t, e) {
    if (l.tag === 3)
      km(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          km(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (xe === null || !xe.has(a))) {
            l = Nt(e, l), e = Jr(2), a = He(t, e, 2), a !== null && (wr(
              e,
              a,
              t,
              l
            ), hu(a, 2), te(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Li(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new Qv();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (qi = !0, u.add(e), l = kv.bind(null, l, t, e), t.then(l, l));
  }
  function kv(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, ml === l && (w & e) === e && ((zl === 4 || zl === 3 && (w & 62914560) === w && 300 > it() - gc) && (al & 2) === 0 ? tu(l, 0) : hc |= e, ka === w && (ka = 0)), te(l);
  }
  function Fm(l, t) {
    t === 0 && (t = Bo()), l = aa(l, t), l !== null && (hu(l, t), te(l));
  }
  function Fv(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), Fm(l, e);
  }
  function Iv(l, t) {
    var e = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, u = l.memoizedState;
        u !== null && (e = u.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(g(314));
    }
    a !== null && a.delete(t), Fm(l, e);
  }
  function Pv(l, t) {
    return Jc(l, t);
  }
  var au = null, uu = null, Ki = !1, _c = !1, Ji = !1, Qe = 0;
  function te(l) {
    l !== uu && l.next === null && (uu === null ? au = uu = l : uu = uu.next = l), _c = !0, Ki || (Ki = !0, td());
  }
  function ku(l, t) {
    if (!Ji && _c) {
      Ji = !0;
      do
        for (var e = !1, a = au; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var c = a.suspendedLanes, f = a.pingedLanes;
              n = (1 << 31 - rt(42 | l) + 1) - 1, n &= u & ~(c & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, ts(a, n));
          } else
            n = w, n = hn(
              a,
              a === ml ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || yu(a, n) || (e = !0, ts(a, n));
          a = a.next;
        }
      while (e);
      Ji = !1;
    }
  }
  function ld() {
    Im();
  }
  function Im() {
    _c = Ki = !1;
    var l = 0;
    Qe !== 0 && sd() && (l = Qe);
    for (var t = it(), e = null, a = au; a !== null; ) {
      var u = a.next, n = Pm(a, t);
      n === 0 ? (a.next = null, e === null ? au = u : e.next = u, u === null && (uu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (_c = !0)), a = u;
    }
    Tl !== 0 && Tl !== 5 || ku(l), Qe !== 0 && (Qe = 0);
  }
  function Pm(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var c = 31 - rt(n), f = 1 << c, i = u[c];
      i === -1 ? ((f & e) === 0 || (f & a) !== 0) && (u[c] = E1(f, t)) : i <= t && (l.expiredLanes |= f), n &= ~f;
    }
    if (t = ml, e = w, e = hn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (cl === 2 || cl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && wc(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || yu(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && wc(a), kc(e)) {
        case 2:
        case 8:
          e = Ro;
          break;
        case 32:
          e = sn;
          break;
        case 268435456:
          e = qo;
          break;
        default:
          e = sn;
      }
      return a = ls.bind(null, l), e = Jc(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && wc(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function ls(l, t) {
    if (Tl !== 0 && Tl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (Nc() && l.callbackNode !== e)
      return null;
    var a = w;
    return a = hn(
      l,
      l === ml ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (jm(l, a, t), Pm(l, it()), l.callbackNode != null && l.callbackNode === e ? ls.bind(null, l) : null);
  }
  function ts(l, t) {
    if (Nc()) return null;
    jm(l, t, !0);
  }
  function td() {
    dd(function() {
      (al & 6) !== 0 ? Jc(
        Ho,
        ld
      ) : Im();
    });
  }
  function wi() {
    if (Qe === 0) {
      var l = oa;
      l === 0 && (l = vn, vn <<= 1, (vn & 261888) === 0 && (vn = 256)), Qe = l;
    }
    return Qe;
  }
  function es(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : bn(l);
  }
  function ed(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = es(
        (u[Il] || null).action
      ), c = a.submitter;
      c && (t = (t = c[Il] || null) ? es(t.formAction) : c.getAttribute("formAction"), t !== null && (n = t, c = null));
      var f = new _n(
        "action",
        "action",
        null,
        a,
        u
      );
      l.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Qe !== 0) {
                  var i = new FormData(u, c);
                  ti(
                    e,
                    {
                      pending: !0,
                      data: i,
                      method: u.method,
                      action: n
                    },
                    null,
                    i
                  );
                }
              } else
                typeof n == "function" && (f.preventDefault(), i = new FormData(u, c), ti(
                  e,
                  {
                    pending: !0,
                    data: i,
                    method: u.method,
                    action: n
                  },
                  n,
                  i
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Wi = 0; Wi < Sf.length; Wi++) {
    var $i = Sf[Wi], ad = $i.toLowerCase(), ud = $i[0].toUpperCase() + $i.slice(1);
    Ht(
      ad,
      "on" + ud
    );
  }
  Ht(D0, "onAnimationEnd"), Ht(p0, "onAnimationIteration"), Ht(U0, "onAnimationStart"), Ht("dblclick", "onDoubleClick"), Ht("focusin", "onFocus"), Ht("focusout", "onBlur"), Ht(vv, "onTransitionRun"), Ht(dv, "onTransitionStart"), Ht(yv, "onTransitionCancel"), Ht(C0, "onTransitionEnd"), Aa("onMouseEnter", ["mouseout", "mouseover"]), Aa("onMouseLeave", ["mouseout", "mouseover"]), Aa("onPointerEnter", ["pointerout", "pointerover"]), Aa("onPointerLeave", ["pointerout", "pointerover"]), la(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), la(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), la("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), la(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), la(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), la(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Fu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), nd = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fu)
  );
  function as(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var c = a.length - 1; 0 <= c; c--) {
            var f = a[c], i = f.instance, d = f.currentTarget;
            if (f = f.listener, i !== n && u.isPropagationStopped())
              break l;
            n = f, u.currentTarget = d;
            try {
              n(u);
            } catch (E) {
              Dn(E);
            }
            u.currentTarget = null, n = i;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (f = a[c], i = f.instance, d = f.currentTarget, f = f.listener, i !== n && u.isPropagationStopped())
              break l;
            n = f, u.currentTarget = d;
            try {
              n(u);
            } catch (E) {
              Dn(E);
            }
            u.currentTarget = null, n = i;
          }
      }
    }
  }
  function J(l, t) {
    var e = t[Qo];
    e === void 0 && (e = t[Qo] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (us(t, l, 2, !1), e.add(a));
  }
  function ki(l, t, e) {
    var a = 0;
    t && (a |= 4), us(
      e,
      l,
      a,
      t
    );
  }
  var Ac = "_reactListening" + Math.random().toString(36).slice(2);
  function Fi(l) {
    if (!l[Ac]) {
      l[Ac] = !0, Ko.forEach(function(e) {
        e !== "selectionchange" && (nd.has(e) || ki(e, !1, l), ki(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Ac] || (t[Ac] = !0, ki("selectionchange", !1, t));
    }
  }
  function us(l, t, e, a) {
    switch (ws(t)) {
      case 2:
        var u = Fd;
        break;
      case 8:
        u = Id;
        break;
      default:
        u = Eo;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !uf || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function Ii(l, t, e, a, u) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var f = a.stateNode.containerInfo;
          if (f === u) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var i = c.tag;
              if ((i === 3 || i === 4) && c.stateNode.containerInfo === u)
                return;
              c = c.return;
            }
          for (; f !== null; ) {
            if (c = Pe(f), c === null) return;
            if (i = c.tag, i === 5 || i === 6 || i === 26 || i === 27) {
              a = n = c;
              continue l;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    u0(function() {
      var d = n, E = ef(e), b = [];
      l: {
        var s = H0.get(l);
        if (s !== void 0) {
          var h = _n, N = l;
          switch (l) {
            case "keypress":
              if (On(e) === 0) break l;
            case "keydown":
            case "keyup":
              h = V1;
              break;
            case "focusin":
              N = "focus", h = of;
              break;
            case "focusout":
              N = "blur", h = of;
              break;
            case "beforeblur":
            case "afterblur":
              h = of;
              break;
            case "click":
              if (e.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              h = f0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              h = C1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              h = W1;
              break;
            case D0:
            case p0:
            case U0:
              h = q1;
              break;
            case C0:
              h = k1;
              break;
            case "scroll":
            case "scrollend":
              h = p1;
              break;
            case "wheel":
              h = I1;
              break;
            case "copy":
            case "cut":
            case "paste":
              h = B1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              h = o0;
              break;
            case "submit":
              h = J1;
              break;
            case "toggle":
            case "beforetoggle":
              h = lv;
          }
          var M = (t & 4) !== 0, X = !M && (l === "scroll" || l === "scrollend"), v = M ? s !== null ? s + "Capture" : null : s;
          M = [];
          for (var r = d, y; r !== null; ) {
            var S = r;
            if (y = S.stateNode, S = S.tag, S !== 5 && S !== 26 && S !== 27 || y === null || v === null || (S = Su(r, v), S != null && M.push(
              Iu(r, S, y)
            )), X) break;
            r = r.return;
          }
          0 < M.length && (s = new h(
            s,
            N,
            null,
            e,
            E
          ), b.push({ event: s, listeners: M }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (h = l === "mouseover" || l === "pointerover", s = l === "mouseout" || l === "pointerout", h && e !== tf && (N = e.relatedTarget || e.fromElement) && (Pe(N) || N[Oa]))
            break l;
          (s || h) && (N = E.window === E ? E : (h = E.ownerDocument) ? h.defaultView || h.parentWindow : window, s ? (h = e.relatedTarget || e.toElement, s = d, h = h ? Pe(h) : null, h !== null && (X = hl(h), M = h.tag, h !== X || M !== 5 && M !== 27 && M !== 6) && (h = null)) : (s = null, h = d), s !== h && (M = f0, S = "onMouseLeave", v = "onMouseEnter", r = "mouse", (l === "pointerout" || l === "pointerover") && (M = o0, S = "onPointerLeave", v = "onPointerEnter", r = "pointer"), X = s == null ? N : Eu(s), y = h == null ? N : Eu(h), N = new M(
            S,
            r + "leave",
            s,
            e,
            E
          ), N.target = X, N.relatedTarget = y, S = null, Pe(E) === d && (M = new M(
            v,
            r + "enter",
            h,
            e,
            E
          ), M.target = y, M.relatedTarget = X, S = M), X = S, M = s && h ? ct(
            s,
            h,
            cd
          ) : null, s !== null && ns(
            b,
            N,
            s,
            M,
            !1
          ), h !== null && X !== null && ns(
            b,
            X,
            h,
            M,
            !0
          )));
        }
        l: {
          if (s = d ? Eu(d) : window, h = s.nodeName && s.nodeName.toLowerCase(), h === "select" || h === "input" && s.type === "file")
            var A = g0;
          else if (y0(s))
            if (E0)
              A = rv;
            else {
              A = iv;
              var W = fv;
            }
          else
            h = s.nodeName, !h || h.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? d && lf(d.elementType) && (A = g0) : A = ov;
          if (A && (A = A(l, d))) {
            h0(
              b,
              A,
              e,
              E
            );
            break l;
          }
          W && W(l, s, d);
        }
        switch (W = d ? Eu(d) : window, l) {
          case "focusin":
            (y0(W) || W.contentEditable === "true") && (Ha = W, hf = d, Mu = null);
            break;
          case "focusout":
            Mu = hf = Ha = null;
            break;
          case "mousedown":
            gf = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            gf = !1, A0(b, e, E);
            break;
          case "selectionchange":
            if (sv) break;
          case "keydown":
          case "keyup":
            A0(b, e, E);
        }
        var p;
        if (mf)
          l: {
            switch (l) {
              case "compositionstart":
                var H = "onCompositionStart";
                break l;
              case "compositionend":
                H = "onCompositionEnd";
                break l;
              case "compositionupdate":
                H = "onCompositionUpdate";
                break l;
            }
            H = void 0;
          }
        else
          Ca ? v0(l, e) && (H = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (H = "onCompositionStart");
        H && (r0 && e.locale !== "ko" && (Ca || H !== "onCompositionStart" ? H === "onCompositionEnd" && Ca && (p = n0()) : (Oe = E, nf = "value" in Oe ? Oe.value : Oe.textContent, Ca = !0)), W = Mc(d, H), 0 < W.length && (H = new i0(
          H,
          l,
          null,
          e,
          E
        ), b.push({ event: H, listeners: W }), p ? H.data = p : (p = d0(e), p !== null && (H.data = p)))), (p = ev ? av(l, e) : uv(l, e)) && (H = Mc(d, "onBeforeInput"), 0 < H.length && (W = new i0(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          E
        ), b.push({
          event: W,
          listeners: H
        }), W.data = p)), ed(
          b,
          l,
          d,
          e,
          E
        );
      }
      as(b, t);
    });
  }
  function Iu(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function Mc(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = Su(l, e), u != null && a.unshift(
        Iu(l, u, n)
      ), u = Su(l, t), u != null && a.push(
        Iu(l, u, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function cd(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function ns(l, t, e, a, u) {
    for (var n = t._reactName, c = []; e !== null && e !== a; ) {
      var f = e, i = f.alternate, d = f.stateNode;
      if (f = f.tag, i !== null && i === a) break;
      f !== 5 && f !== 26 && f !== 27 || d === null || (i = d, u ? (d = Su(e, n), d != null && c.unshift(
        Iu(e, d, i)
      )) : u || (d = Su(e, n), d != null && c.push(
        Iu(e, d, i)
      ))), e = e.return;
    }
    c.length !== 0 && l.push({ event: t, listeners: c });
  }
  var fd = /\r\n?/g, id = /\u0000|\uFFFD/g;
  function cs(l) {
    return (typeof l == "string" ? l : "" + l).replace(fd, `
`).replace(id, "");
  }
  function fs(l, t) {
    return t = cs(t), cs(l) === t;
  }
  function il(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Da(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Da(l, "" + a);
        else return;
        break;
      case "className":
        Tn(l, "class", a);
        break;
      case "tabIndex":
        Tn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Tn(l, e, a);
        break;
      case "style":
        e0(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          Tn(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || e !== "href")) {
          l.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = bn(a), l.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (t !== "input" && il(l, t, "name", u.name, u, null), il(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), il(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), il(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (il(l, t, "encType", u.encType, u, null), il(l, t, "method", u.method, u, null), il(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = bn(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Kt);
        return;
      case "onScroll":
        a != null && J("scroll", l);
        return;
      case "onScrollEnd":
        a != null && J("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(g(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(g(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "multiple":
        l.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        l.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        e = bn(a), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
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
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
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
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, "") : l.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(e) : l.setAttribute(e, a);
        break;
      case "popover":
        J("beforetoggle", l), J("toggle", l), Sn(l, "popover", a);
        break;
      case "xlinkActuate":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ne(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ne(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ne(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Sn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = M1.get(e) || e, Sn(l, e, a);
        else return;
    }
    ll = !0;
  }
  function Pi(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        e0(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(g(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(g(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Da(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Da(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && J("scroll", l);
        return;
      case "onScrollEnd":
        a != null && J("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Kt);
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
        if (!Jo.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[Il] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            ll = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : Sn(l, e, a);
          }
        return;
    }
    ll = !0;
  }
  function Ll(l, t, e) {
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
        J("error", l), J("load", l);
        var a = !1, u = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var c = e[n];
            if (c != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(g(137, t));
                default:
                  il(l, t, n, c, e, null);
              }
          }
        u && il(l, t, "srcSet", e.srcSet, e, null), a && il(l, t, "src", e.src, e, null);
        return;
      case "input":
        J("invalid", l);
        var f = n = c = u = null, i = null, d = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var E = e[a];
            if (E != null)
              switch (a) {
                case "name":
                  u = E;
                  break;
                case "type":
                  c = E;
                  break;
                case "checked":
                  i = E;
                  break;
                case "defaultChecked":
                  d = E;
                  break;
                case "value":
                  n = E;
                  break;
                case "defaultValue":
                  f = E;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (E != null)
                    throw Error(g(137, t));
                  break;
                default:
                  il(l, t, a, E, e, null);
              }
          }
        Io(
          l,
          n,
          f,
          i,
          d,
          c,
          u,
          !1
        );
        return;
      case "select":
        J("invalid", l), a = c = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (f = e[u], f != null))
            switch (u) {
              case "value":
                n = f;
                break;
              case "defaultValue":
                c = f;
                break;
              case "multiple":
                a = f;
              default:
                il(l, t, u, f, e, null);
            }
        t = n, e = c, l.multiple = !!a, t != null ? Ma(l, !!a, t, !1) : e != null && Ma(l, !!a, e, !0);
        return;
      case "textarea":
        J("invalid", l), n = u = a = null;
        for (c in e)
          if (e.hasOwnProperty(c) && (f = e[c], f != null))
            switch (c) {
              case "value":
                a = f;
                break;
              case "defaultValue":
                u = f;
                break;
              case "children":
                n = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(g(91));
                break;
              default:
                il(l, t, c, f, e, null);
            }
        l0(l, a, u, n);
        return;
      case "option":
        for (i in e)
          e.hasOwnProperty(i) && (a = e[i], a != null) && (i === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : il(l, t, i, a, e, null));
        return;
      case "dialog":
        J("beforetoggle", l), J("toggle", l), J("cancel", l), J("close", l);
        break;
      case "iframe":
      case "object":
        J("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Fu.length; a++)
          J(Fu[a], l);
        break;
      case "image":
        J("error", l), J("load", l);
        break;
      case "details":
        J("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        J("error", l), J("load", l);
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
        for (d in e)
          if (e.hasOwnProperty(d) && (a = e[d], a != null))
            switch (d) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(g(137, t));
              default:
                il(l, t, d, a, e, null);
            }
        return;
      default:
        if (lf(t)) {
          for (E in e)
            e.hasOwnProperty(E) && (a = e[E], a !== void 0 && Pi(
              l,
              t,
              E,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (f in e)
      e.hasOwnProperty(f) && (a = e[f], a != null && il(l, t, f, a, e, null));
  }
  var od = {};
  function rd(l, t, e, a) {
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
        var u = null, n = null, c = null, f = null, i = null, d = null, E = null;
        for (h in e) {
          var b = e[h];
          if (e.hasOwnProperty(h) && b != null)
            switch (h) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                i = b;
              default:
                a.hasOwnProperty(h) || il(l, t, h, null, a, b);
            }
        }
        for (var s in a) {
          var h = a[s];
          if (b = e[s], a.hasOwnProperty(s) && (h != null || b != null))
            switch (s) {
              case "type":
                h !== b && (ll = !0), n = h;
                break;
              case "name":
                h !== b && (ll = !0), u = h;
                break;
              case "checked":
                h !== b && (ll = !0), d = h;
                break;
              case "defaultChecked":
                h !== b && (ll = !0), E = h;
                break;
              case "value":
                h !== b && (ll = !0), c = h;
                break;
              case "defaultValue":
                h !== b && (ll = !0), f = h;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null)
                  throw Error(g(137, t));
                break;
              default:
                h !== b && il(
                  l,
                  t,
                  s,
                  h,
                  a,
                  b
                );
            }
        }
        Ic(
          l,
          c,
          f,
          i,
          d,
          E,
          n,
          u
        );
        return;
      case "select":
        h = c = f = s = null;
        for (n in e)
          if (i = e[n], e.hasOwnProperty(n) && i != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                h = i;
              default:
                a.hasOwnProperty(n) || il(
                  l,
                  t,
                  n,
                  null,
                  a,
                  i
                );
            }
        for (u in a)
          if (n = a[u], i = e[u], a.hasOwnProperty(u) && (n != null || i != null))
            switch (u) {
              case "value":
                n !== i && (ll = !0), s = n;
                break;
              case "defaultValue":
                n !== i && (ll = !0), f = n;
                break;
              case "multiple":
                n !== i && (ll = !0), c = n;
              default:
                n !== i && il(
                  l,
                  t,
                  u,
                  n,
                  a,
                  i
                );
            }
        t = f, e = c, a = h, s != null ? Ma(l, !!e, s, !1) : !!a != !!e && (t != null ? Ma(l, !!e, t, !0) : Ma(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        h = s = null;
        for (f in e)
          if (u = e[f], e.hasOwnProperty(f) && u != null && !a.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                il(l, t, f, null, a, u);
            }
        for (c in a)
          if (u = a[c], n = e[c], a.hasOwnProperty(c) && (u != null || n != null))
            switch (c) {
              case "value":
                u !== n && (ll = !0), s = u;
                break;
              case "defaultValue":
                u !== n && (ll = !0), h = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(g(91));
                break;
              default:
                u !== n && il(l, t, c, u, a, n);
            }
        Po(l, s, h);
        return;
      case "option":
        for (var N in e)
          s = e[N], e.hasOwnProperty(N) && s != null && !a.hasOwnProperty(N) && (N === "selected" ? l.selected = !1 : il(
            l,
            t,
            N,
            null,
            a,
            s
          ));
        for (i in a)
          s = a[i], h = e[i], a.hasOwnProperty(i) && s !== h && (s != null || h != null) && (i === "selected" ? (s !== h && (ll = !0), l.selected = s && typeof s != "function" && typeof s != "symbol") : il(
            l,
            t,
            i,
            s,
            a,
            h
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
        for (var M in e)
          s = e[M], e.hasOwnProperty(M) && s != null && !a.hasOwnProperty(M) && il(l, t, M, null, a, s);
        for (d in a)
          if (s = a[d], h = e[d], a.hasOwnProperty(d) && s !== h && (s != null || h != null))
            switch (d) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (s != null)
                  throw Error(g(137, t));
                break;
              default:
                il(
                  l,
                  t,
                  d,
                  s,
                  a,
                  h
                );
            }
        return;
      default:
        if (lf(t)) {
          for (var X in e)
            s = e[X], e.hasOwnProperty(X) && s !== void 0 && !a.hasOwnProperty(X) && Pi(
              l,
              t,
              X,
              void 0,
              a,
              s
            );
          for (E in a)
            s = a[E], h = e[E], !a.hasOwnProperty(E) || s === h || s === void 0 && h === void 0 || Pi(
              l,
              t,
              E,
              s,
              a,
              h
            );
          return;
        }
    }
    for (var v in e)
      s = e[v], e.hasOwnProperty(v) && s != null && !a.hasOwnProperty(v) && il(l, t, v, null, a, s);
    for (b in a)
      s = a[b], h = e[b], !a.hasOwnProperty(b) || s === h || s == null && h == null || il(l, t, b, s, a, h);
  }
  function is(l) {
    switch (l) {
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
  function md() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, c = u.initiatorType, f = u.duration;
        if (n && f && is(c)) {
          for (c = 0, f = u.responseEnd, a += 1; a < e.length; a++) {
            var i = e[a], d = i.startTime;
            if (d > f) break;
            var E = i.transferSize, b = i.initiatorType;
            E && is(b) && (i = i.responseEnd, c += E * (i < f ? 1 : (f - d) / (i - d)));
          }
          if (--a, t += 8 * (n + c) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var lo = null, to = null;
  function Pu(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function os(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function rs(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function ms(l, t, e, a) {
    return e = Pu(
      e
    ).createElement(l), e[jl] = a, e[Il] = t, Ll(e, l, t), Rl(e), e;
  }
  function eo(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ao = null;
  function sd() {
    var l = window.event;
    return l && l.type === "popstate" ? l === ao ? !1 : (ao = l, !0) : (ao = null, !1);
  }
  var uo = typeof setTimeout == "function" ? setTimeout : void 0, vd = typeof clearTimeout == "function" ? clearTimeout : void 0, ss = typeof Promise == "function" ? Promise : void 0, vs = typeof requestAnimationFrame == "function" ? requestAnimationFrame : uo, dd = typeof queueMicrotask == "function" ? queueMicrotask : typeof ss < "u" ? function(l) {
    return ss.resolve(null).then(l).catch(yd);
  } : uo;
  function yd(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Ve(l) {
    return l === "head";
  }
  function ds(l, t) {
    var e = t, a = 0;
    do {
      var u = e.nextSibling;
      if (l.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(u), mu(t);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          so(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, so(e);
          for (var n = e.firstChild; n; ) {
            var c = n.nextSibling, f = n.nodeName;
            n[gu] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = c;
          }
        } else
          e === "body" && so(l.ownerDocument.body);
      e = u;
    } while (e);
    mu(t);
  }
  function ys(l, t) {
    var e = l;
    l = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? t ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (t ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (l === 0) break;
          l--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || l++;
      e = a;
    } while (e);
  }
  function hs(l, t, e) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, e != null && (l.style.viewTransitionClass = e), e = getComputedStyle(l), e.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var a = 1;
      else
        for (var u = a = 0; u < t.length; u++) {
          var n = t[u];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + e.paddingTop, l.marginBottom = "-" + e.paddingBottom);
    }
  }
  function gs(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function hd(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function no(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return hd(t, e, l);
  }
  function gd(l) {
    return l.documentElement.clientHeight;
  }
  function Ed(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function Sd(l, t, e, a, u, n, c, f, i) {
    var d = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var E = d.startViewTransition({
        update: function() {
          var s = d.defaultView, h = s.navigation && s.navigation.transition, N = d.fonts.status;
          a();
          var M = [];
          if (N === "loaded" && (gd(d), d.fonts.status === "loading" && M.push(d.fonts.ready)), N = M.length, l !== null)
            for (var X = l.suspenseyImages, v = 0, r = 0; r < X.length; r++) {
              var y = X[r];
              if (!y.complete) {
                var S = y.getBoundingClientRect();
                if (0 < S.bottom && 0 < S.right && S.top < s.innerHeight && S.left < s.innerWidth) {
                  if (v += Zs(y), v > Uc) {
                    M.length = N;
                    break;
                  }
                  y = new Promise(
                    Ed.bind(y)
                  ), M.push(y);
                }
              }
            }
          if (0 < M.length)
            return s = Promise.race([
              Promise.all(M),
              new Promise(function(A) {
                return setTimeout(A, 500);
              })
            ]).then(u, u), (h ? Promise.allSettled([h.finished, s]) : s).then(n, n);
          if (u(), h)
            return h.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      d.__reactViewTransition = E;
      var b = [];
      return E.ready.then(
        function() {
          for (var s = d.documentElement.getAnimations({
            subtree: !0
          }), h = 0; h < s.length; h++) {
            var N = s[h], M = N.effect, X = M.pseudoElement;
            if (X != null && X.startsWith("::view-transition")) {
              b.push(N), N = M.getKeyframes();
              for (var v = X = void 0, r = !0, y = 0; y < N.length; y++) {
                var S = N[y], A = S.width;
                if (X === void 0) X = A;
                else if (X !== A) {
                  r = !1;
                  break;
                }
                if (A = S.height, v === void 0) v = A;
                else if (v !== A) {
                  r = !1;
                  break;
                }
                delete S.width, delete S.height, S.transform === "none" && delete S.transform;
              }
              r && X !== void 0 && v !== void 0 && (M.setKeyframes(N), r = getComputedStyle(
                M.target,
                M.pseudoElement
              ), r.width !== X || r.height !== v) && (r = N[0], r.width = X, r.height = v, r = N[N.length - 1], r.width = X, r.height = v, M.setKeyframes(N));
            }
          }
          c();
        },
        function(s) {
          d.__reactViewTransition === E && (d.__reactViewTransition = null);
          try {
            typeof s == "object" && s !== null && s.name === "InvalidStateError" && (s.message === "View transition was skipped because document visibility state is hidden." || s.message === "Skipping view transition because document visibility state has become hidden." || s.message === "Skipping view transition because viewport size changed." || s.message === "Transition was aborted because of invalid state") && (s = null), s !== null && i(s);
          } finally {
            a(), u(), c();
          }
        }
      ), E.finished.finally(function() {
        for (var s = 0; s < b.length; s++)
          b[s].cancel();
        d.__reactViewTransition === E && (d.__reactViewTransition = null), f();
      }), E;
    } catch {
      return a(), u(), c(), null;
    }
  }
  function Ta(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  Ta.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : L({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, Ta.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, Ta.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Es(l) {
    return {
      name: l,
      group: new Ta("group", l),
      imagePair: new Ta("image-pair", l),
      old: new Ta("old", l),
      new: new Ta("new", l)
    };
  }
  function Et(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  Et.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Ts(n, l, t, e) === -1) {
        var c = this, f = t;
        e != null && typeof e != "boolean" && e.once === !0 && (f = function(i) {
          c.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, i) : t.handleEvent(i);
        }), a !== null && (u = c.removeEventListener.bind(
          c,
          l,
          t,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = nu(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: f,
          cleanup: u
        }), T(
          this._fragmentFiber.child,
          !1,
          Td,
          l,
          f,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function Td(l, t, e, a) {
    return sl(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  Et.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = Ts(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = nu(u.optionsOrUseCapture), T(
        this._fragmentFiber.child,
        !1,
        bd,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function bd(l, t, e, a) {
    return sl(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function nu(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function Ss(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Ts(l, t, e, a) {
    if (l.length === 0) return -1;
    a = Ss(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && Ss(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  Et.prototype.dispatchEvent = function(l) {
    var t = R(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = sl(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            nu(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            nu(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, Et.prototype.focus = function(l) {
    T(
      this._fragmentFiber.child,
      !0,
      bs,
      l,
      void 0,
      void 0
    );
  };
  function bs(l, t) {
    return l.tag === 6 ? !1 : (l = sl(l), Rd(l, t));
  }
  Et.prototype.focusLast = function(l) {
    var t = [];
    T(
      this._fragmentFiber.child,
      !0,
      co,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !bs(t[e], l); e--) ;
  };
  function co(l, t) {
    return t.push(l), !1;
  }
  Et.prototype.blur = function() {
    var l = R(
      this._fragmentFiber
    );
    l !== null && (l = sl(l), l = Pu(l).activeElement, l !== null && T(
      this._fragmentFiber.child,
      !1,
      zd,
      l,
      void 0,
      void 0
    ));
  };
  function zd(l, t) {
    return l.tag === 6 ? !1 : (l = sl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  Et.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), T(
      this._fragmentFiber.child,
      !1,
      Od,
      l,
      void 0,
      void 0
    );
  };
  function Od(l, t) {
    return l.tag === 6 || (l = sl(l), t.observe(l)), !1;
  }
  Et.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), T(
        this._fragmentFiber.child,
        !1,
        Nd,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Gt.length; e++) {
        var a = Gt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Gt[t++] = a;
      }
      Gt.length = t;
    }
  };
  function Nd(l, t) {
    return l.tag === 6 || (l = sl(l), t.unobserve(l)), !1;
  }
  var Gt = [], fo = !1;
  function _d(l, t, e) {
    Gt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), fo || (fo = !0, qd(function() {
      fo = !1;
      var a = Gt;
      Gt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Et.prototype.getClientRects = function() {
    var l = [];
    return T(
      this._fragmentFiber.child,
      !1,
      Ad,
      l,
      void 0,
      void 0
    ), l;
  };
  function Ad(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = sl(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  Et.prototype.getRootNode = function(l) {
    var t = R(
      this._fragmentFiber
    );
    return t === null ? this : sl(t).getRootNode(l);
  }, Et.prototype.compareDocumentPosition = function(l) {
    var t = R(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    T(
      this._fragmentFiber.child,
      !1,
      co,
      e,
      void 0,
      void 0
    );
    var a = sl(t);
    if (e.length === 0) {
      if (e = a, Cl(this._fragmentFiber)) {
        l: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break l;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (e = t);
      }
      t = this._fragmentFiber;
      var u = a = e.compareDocumentPosition(l);
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = ut(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = sl(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = sl(e[0]), u = sl(e[e.length - 1]);
    var n = Cl(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = t.compareDocumentPosition(l), f = u.compareDocumentPosition(l), i = c & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && n && c & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || i || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Md(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Md(l, t, e, a, u) {
    var n = Pe(u);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              e = !0;
              break l;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
      l: {
        for (n = t, t = R(t); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
            n = !0;
            break l;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = ct(
      e,
      n,
      Xt
    ), t === null ? t = !1 : (T(
      t,
      !0,
      $e,
      n,
      e
    ), n = St, St = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = ct(
      a,
      n,
      Xt
    ), t === null ? t = !1 : (T(
      t,
      !0,
      xt,
      n,
      a
    ), n = St, nt = St = null, t = n !== null)), t) : !1;
  }
  function zs(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  Et.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(g(566));
    var t = [];
    T(
      this._fragmentFiber.child,
      !1,
      co,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = ut(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || R(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = sl(a), zs(l, e);
        return;
      }
      if (a = sl(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = sl(u), zs(u, e)) : sl(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function Dd(l, t) {
    return l = sl(l), Os(l, t), !1;
  }
  function Os(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Ns(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.addEventListener(
          u.type,
          u.attachedListener,
          nu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      for (var c = 0, f = 0; f < Gt.length; f++) {
        var i = Gt[f];
        (i.fragmentInstance !== t || i.observer !== n || i.instance !== l) && (Gt[c++] = i);
      }
      Gt.length = c, n.observe(l);
    }), Os(l, t));
  }
  function pd(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.removeEventListener(
          u.type,
          u.attachedListener,
          nu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? _d(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function io(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          io(e), En(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(e);
    }
  }
  function Ud(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var u = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[gu])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = pt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Cd(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = pt(l.nextSibling), l === null)) return null;
    return l;
  }
  function _s(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = pt(l.nextSibling), l === null)) return null;
    return l;
  }
  function oo(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function ro(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Hd(l, t) {
    var e = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || e.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function pt(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var mo = null;
  function As(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return pt(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function Ms(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (t === 0) return l;
          t--;
        } else e !== "/$" && e !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function Rd(l, t) {
    function e() {
      a = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var a = !1;
    try {
      l.ownerDocument.addEventListener("focus", e, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function qd(l) {
    vs(function() {
      vs(function(t) {
        return l(t);
      });
    });
  }
  function Ds(l, t, e) {
    switch (t = Pu(e), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(g(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(g(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(g(454));
        return l;
      default:
        throw Error(g(451));
    }
  }
  function ps(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && il(l, t, a, null, od, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Kt && (l.onclick = null), En(l);
  }
  function so(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    En(l);
  }
  var Ut = /* @__PURE__ */ new Map(), Us = /* @__PURE__ */ new Set();
  function ln(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var Ee = G.d;
  G.d = {
    f: Yd,
    r: Bd,
    D: Gd,
    C: Zd,
    L: jd,
    m: xd,
    X: Qd,
    S: Xd,
    M: Vd
  };
  function Yd() {
    var l = Ee.f(), t = bc();
    return l || t;
  }
  function Bd(l) {
    var t = Na(l);
    t !== null && t.tag === 5 && t.type === "form" ? Hr(t) : Ee.r(l);
  }
  var cu = typeof document > "u" ? null : document;
  function Cs(l, t, e) {
    var a = cu;
    if (a && typeof t == "string" && t) {
      var u = zt(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Us.has(u) || (Us.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), Ll(t, "link", l), Rl(t), a.head.appendChild(t)));
    }
  }
  function Gd(l) {
    Ee.D(l), Cs("dns-prefetch", l, null);
  }
  function Zd(l, t) {
    Ee.C(l, t), Cs("preconnect", l, t);
  }
  function jd(l, t, e) {
    Ee.L(l, t, e);
    var a = cu;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + zt(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + zt(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + zt(
        e.imageSizes
      ) + '"]')) : u += '[href="' + zt(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = fu(l);
          break;
        case "script":
          n = iu(l);
      }
      if (!(Ut.has(n) || (l = L(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Ut.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(tn(n)) || t === "script" && a.querySelector(en(n))))) {
        var c = a.createElement("link");
        Ll(c, "link", l), t === "style" && (c[gn] = !0, c.onload = c.onerror = function() {
          Lo(c);
        }), Rl(c), a.head.appendChild(c);
      }
    }
  }
  function xd(l, t) {
    Ee.m(l, t);
    var e = cu;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + zt(a) + '"][href="' + zt(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = iu(l);
      }
      if (!Ut.has(n) && (l = L({ rel: "modulepreload", href: l }, t), Ut.set(n, l), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(en(n)))
              return;
        }
        a = e.createElement("link"), Ll(a, "link", l), Rl(a), e.head.appendChild(a);
      }
    }
  }
  function Xd(l, t, e) {
    Ee.S(l, t, e);
    var a = cu;
    if (a && l) {
      var u = _a(a).hoistableStyles, n = fu(l);
      t = t || "default";
      var c = u.get(n);
      if (!c) {
        var f = { loading: 0, preload: null };
        if (c = a.querySelector(
          tn(n)
        ))
          f.loading = 5;
        else {
          l = L(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Ut.get(n)) && vo(l, e);
          var i = c = a.createElement("link");
          Rl(i), Ll(i, "link", l), i._p = new Promise(function(d, E) {
            i.onload = d, i.onerror = E;
          }), i.addEventListener("load", function() {
            f.loading |= 1;
          }), i.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, Dc(c, t, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: f
        }, u.set(n, c);
      }
    }
  }
  function Qd(l, t) {
    Ee.X(l, t);
    var e = cu;
    if (e && l) {
      var a = _a(e).hoistableScripts, u = iu(l), n = a.get(u);
      n || (n = e.querySelector(en(u)), n || (l = L({ src: l, async: !0 }, t), (t = Ut.get(u)) && yo(l, t), n = e.createElement("script"), Rl(n), Ll(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Vd(l, t) {
    Ee.M(l, t);
    var e = cu;
    if (e && l) {
      var a = _a(e).hoistableScripts, u = iu(l), n = a.get(u);
      n || (n = e.querySelector(en(u)), n || (l = L({ src: l, async: !0, type: "module" }, t), (t = Ut.get(u)) && yo(l, t), n = e.createElement("script"), Rl(n), Ll(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Hs(l, t, e, a) {
    var u = (u = Te.current) ? ln(u) : null;
    if (!u) throw Error(g(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = fu(e.href), t = _a(
          u
        ).hoistableStyles, a = t.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = fu(e.href);
          var n = _a(
            u
          ).hoistableStyles, c = n.get(l);
          if (c || (u = u.ownerDocument || u, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, c), (n = u.querySelector(
            tn(l)
          )) ? n._p || (c.instance = n, c.state.loading = 5) : (n = Ut.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Ut.set(l, n)), Ld(
            u,
            l,
            n,
            c.state
          ))), t && a === null)
            throw Error(g(528, ""));
          return c;
        }
        if (t && a !== null)
          throw Error(g(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = iu(e), t = _a(
          u
        ).hoistableScripts, a = t.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(g(444, l));
    }
  }
  function fu(l) {
    return 'href="' + zt(l) + '"';
  }
  function tn(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Rs(l) {
    return L({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Ld(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[gn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[gn] = !0, t.onload = t.onerror = Lo.bind(null, t), Ll(t, "link", e), Rl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function iu(l) {
    return '[src="' + zt(l) + '"]';
  }
  function en(l) {
    return "script[async]" + l;
  }
  function qs(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + zt(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Rl(a), a;
          var u = L({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Rl(a), Ll(a, "style", u), Dc(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = fu(e.href);
          var n = l.querySelector(
            tn(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Rl(n), n;
          a = Rs(e), (u = Ut.get(u)) && vo(a, u), n = (l.ownerDocument || l).createElement("link"), Rl(n);
          var c = n;
          return c._p = new Promise(function(f, i) {
            c.onload = f, c.onerror = i;
          }), Ll(n, "link", a), t.state.loading |= 4, Dc(n, e.precedence, l), t.instance = n;
        case "script":
          return n = iu(e.src), (u = l.querySelector(
            en(n)
          )) ? (t.instance = u, Rl(u), u) : (a = e, (u = Ut.get(n)) && (a = L({}, e), yo(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Rl(u), Ll(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(g(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Dc(a, e.precedence, l));
    return t.instance;
  }
  function Dc(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, c = 0; c < a.length; c++) {
      var f = a[c];
      if (f.dataset.precedence === t) n = f;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function vo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function yo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var pc = null;
  function Ys(l, t, e) {
    if (pc === null) {
      var a = /* @__PURE__ */ new Map(), u = pc = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = pc, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[gu] || n[jl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = n.getAttribute(t) || "";
        c = l + c;
        var f = a.get(c);
        f ? f.push(n) : a.set(c, [n]);
      }
    }
    return a;
  }
  function ho(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function Kd(l, t, e) {
    if (e === 1 || t.itemProp != null) return !1;
    switch (l) {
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
        return t.rel === "stylesheet" ? (l = t.disabled, typeof t.precedence == "string" && l == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Bs(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Gs(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Zs(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function js(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Zs(t), l.suspenseyImages.push(t)), l = Wd.bind(l), t.decode().then(l, l));
  }
  function Jd(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = fu(a.href), n = t.querySelector(
          tn(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = an.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Rl(n);
          return;
        }
        n = t.ownerDocument || t, a = Rs(a), (u = Ut.get(u)) && vo(a, u), n = n.createElement("link"), Rl(n);
        var c = n;
        c._p = new Promise(function(f, i) {
          c.onload = f, c.onerror = i;
        }), Ll(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = an.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Uc = 0;
  function wd(l, t) {
    return l.stylesheets && l.count === 0 && Hc(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Hc(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Uc === 0 && (Uc = 62500 * md());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Hc(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Uc ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function xs(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Hc(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function an() {
    this.count--, xs(this);
  }
  function Wd() {
    this.imgCount--, xs(this);
  }
  var Cc = null;
  function Hc(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Cc = /* @__PURE__ */ new Map(), t.forEach($d, l), Cc = null, an.call(l));
  }
  function $d(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Cc.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Cc.set(l, e);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var c = u[n];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (e.set(c.dataset.precedence, c), a = c);
        }
        a && e.set(null, a);
      }
      u = t.instance, c = u.getAttribute("data-precedence"), n = e.get(c) || a, n === a && e.set(null, u), e.set(c, u), this.count++, a = an.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var ou = {
    $$typeof: Hl,
    Provider: null,
    Consumer: null,
    _currentValue: ae,
    _currentValue2: ae,
    _threadCount: 0
  };
  function kd(l, t, e, a, u, n, c, f, i) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Wc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Wc(0), this.hiddenUpdates = Wc(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = i, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Xs(l, t, e, a, u, n, c, f, i, d, E, b) {
    return l = new kd(
      l,
      t,
      e,
      c,
      i,
      d,
      E,
      b,
      f
    ), t = 1, n === !0 && (t |= 24), n = Pl(3, null, null, t), l.current = n, n.stateNode = l, t = Uf(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, qf(n), l;
  }
  function Qs(l) {
    return l ? (l = Ya, l) : Ya;
  }
  function Vs(l, t, e, a, u, n) {
    u = Qs(u), a.context === null ? a.context = u : a.pendingContext = u, a = Ce(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = He(l, a, t), e !== null && (at(e, l, t), qu(e, l, t));
  }
  function Ls(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function go(l, t) {
    Ls(l, t), (l = l.alternate) && Ls(l, t);
  }
  function Ks(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = aa(l, 67108864);
      t !== null && at(t, l, 67108864), go(l, 67108864);
    }
  }
  function Js(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = gt();
      t = $c(t);
      var e = aa(l, t);
      e !== null && at(e, l, t), go(l, t);
    }
  }
  var ru = !0;
  function Fd(l, t, e, a) {
    var u = D.T;
    D.T = null;
    var n = G.p;
    try {
      G.p = 2, Eo(l, t, e, a);
    } finally {
      G.p = n, D.T = u;
    }
  }
  function Id(l, t, e, a) {
    var u = D.T;
    D.T = null;
    var n = G.p;
    try {
      G.p = 8, Eo(l, t, e, a);
    } finally {
      G.p = n, D.T = u;
    }
  }
  function Eo(l, t, e, a) {
    if (ru) {
      var u = So(a);
      if (u === null)
        Ii(
          l,
          t,
          a,
          Rc,
          e
        ), Ws(l, a);
      else if (ly(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (Ws(l, a), t & 4 && -1 < Pd.indexOf(l)) {
        for (; u !== null; ) {
          var n = Na(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var c = Ie(n.pendingLanes);
                  if (c !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; c; ) {
                      var i = 1 << 31 - rt(c);
                      f.entanglements[1] |= i, c &= ~i;
                    }
                    te(n), (al & 6) === 0 && (Ec = it() + 500, ku(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = aa(n, 2), f !== null && at(f, n, 2), bc(), go(n, 2);
            }
          if (n = So(a), n === null && Ii(
            l,
            t,
            a,
            Rc,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        Ii(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function So(l) {
    return l = ef(l), To(l);
  }
  var Rc = null;
  function To(l) {
    if (Rc = null, l = Pe(l), l !== null) {
      var t = hl(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = Gl(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = Nl(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Rc = l, null;
  }
  function ws(l) {
    switch (l) {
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
        switch (m1()) {
          case Ho:
            return 2;
          case Ro:
            return 8;
          case sn:
          case s1:
            return 32;
          case qo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var bo = !1, Le = null, Ke = null, Je = null, un = /* @__PURE__ */ new Map(), nn = /* @__PURE__ */ new Map(), we = [], Pd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ws(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Le = null;
        break;
      case "dragenter":
      case "dragleave":
        Ke = null;
        break;
      case "mouseover":
      case "mouseout":
        Je = null;
        break;
      case "pointerover":
      case "pointerout":
        un.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        nn.delete(t.pointerId);
    }
  }
  function cn(l, t, e, a, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = Na(t), t !== null && Ks(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function ly(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return Le = cn(
          Le,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return Ke = cn(
          Ke,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return Je = cn(
          Je,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return un.set(
          n,
          cn(
            un.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, nn.set(
          n,
          cn(
            nn.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function $s(l) {
    var t = Pe(l.target);
    if (t !== null) {
      var e = hl(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = Gl(e), t !== null) {
            l.blockedOn = t, Xo(l.priority, function() {
              Js(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = Nl(e), t !== null) {
            l.blockedOn = t, Xo(l.priority, function() {
              Js(e);
            });
            return;
          }
        } else if (t === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function qc(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = So(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        tf = a, e.target.dispatchEvent(a), tf = null;
      } else
        return t = Na(e), t !== null && Ks(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function ks(l, t, e) {
    qc(l) && e.delete(t);
  }
  function ty() {
    bo = !1, Le !== null && qc(Le) && (Le = null), Ke !== null && qc(Ke) && (Ke = null), Je !== null && qc(Je) && (Je = null), un.forEach(ks), nn.forEach(ks);
  }
  function Yc(l, t) {
    l.blockedOn === t && (l.blockedOn = null, bo || (bo = !0, O.unstable_scheduleCallback(
      O.unstable_NormalPriority,
      ty
    )));
  }
  var Bc = null;
  function Fs(l) {
    Bc !== l && (Bc = l, O.unstable_scheduleCallback(
      O.unstable_NormalPriority,
      function() {
        Bc === l && (Bc = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (To(a || e) === null)
              continue;
            break;
          }
          var n = Na(e);
          n !== null && (l.splice(t, 3), t -= 3, ti(
            n,
            {
              pending: !0,
              data: u,
              method: e.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function mu(l) {
    function t(i) {
      return Yc(i, l);
    }
    Le !== null && Yc(Le, l), Ke !== null && Yc(Ke, l), Je !== null && Yc(Je, l), un.forEach(t), nn.forEach(t);
    for (var e = 0; e < we.length; e++) {
      var a = we[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < we.length && (e = we[0], e.blockedOn === null); )
      $s(e), e.blockedOn === null && we.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], c = u[Il] || null;
        if (typeof n == "function")
          c || Fs(e);
        else if (c) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, c = n[Il] || null)
              f = c.formAction;
            else if (To(u) !== null) continue;
          } else f = c.action;
          typeof f == "function" ? e[a + 1] = f : (e.splice(a, 3), a -= 3), Fs(e);
        }
      }
  }
  function Is() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(c) {
            return u = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), a || setTimeout(e, 20);
    }
    function e() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function zo(l) {
    this._internalRoot = l;
  }
  Gc.prototype.render = zo.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(g(409));
    var e = t.current, a = gt();
    Vs(e, a, l, t, null, null);
  }, Gc.prototype.unmount = zo.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Vs(l.current, 2, null, l, null, null), bc(), t[Oa] = null;
    }
  };
  function Gc(l) {
    this._internalRoot = l;
  }
  Gc.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = xo();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < we.length && t !== 0 && t < we[e].priority; e++) ;
      we.splice(e, 0, l), e === 0 && $s(l);
    }
  };
  var Ps = V.version;
  if (Ps !== "19.3.1")
    throw Error(
      g(
        527,
        Ps,
        "19.3.1"
      )
    );
  G.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(g(188)) : (l = Object.keys(l).join(","), Error(g(268, l)));
    return l = pl(t), l = l !== null ? q(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var ey = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: D,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Zc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Zc.isDisabled && Zc.supportsFiber)
      try {
        du = Zc.inject(
          ey
        ), ot = Zc;
      } catch {
      }
  }
  return fn.createRoot = function(l, t) {
    if (!gl(l)) throw Error(g(299));
    var e = !1, a = "", u = Qr, n = Vr, c = Lr;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = Xs(
      l,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      u,
      n,
      c,
      Is
    ), l[Oa] = t.current, Fi(l), new zo(t);
  }, fn.hydrateRoot = function(l, t, e) {
    if (!gl(l)) throw Error(g(299));
    var a = !1, u = "", n = Qr, c = Vr, f = Lr, i = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (c = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError), e.formState !== void 0 && (i = e.formState)), t = Xs(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      u,
      i,
      n,
      c,
      f,
      Is
    ), t.context = Qs(null), e = t.current, a = gt(), a = $c(a), u = Ce(a), u.callback = null, He(e, u, a), e = a, t.current.lanes = e, hu(t, e), te(t), l[Oa] = t.current, Fi(l), new Gc(t);
  }, fn.version = "19.3.1", fn;
}
var f1;
function my() {
  if (f1) return No.exports;
  f1 = 1;
  function O() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(O);
      } catch (V) {
        console.error(V);
      }
  }
  return O(), No.exports = ry(), No.exports;
}
var sy = my();
const Sl = JSON.parse(document.getElementById("landing-data").textContent), su = Sl.language === "fa" ? "fa" : "en", $ = {
  en: {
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
    eyebrow: "THE Store SHOPPING JOURNEY",
    title: ["A little click.", "A big arrival."],
    intro: "Choose it. Pack it. Send it. Open it.",
    enter: "Enter the store",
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
    add: "Add to bag",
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
    eyebrow: "مسیر خرید در Store",
    title: ["یک کلیک کوچک.", "یک رسیدنِ هیجان‌انگیز."],
    intro: "انتخاب، بسته‌بندی، ارسال و دریافت.",
    enter: "ورود به فروشگاه",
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
}[su];
su === "en" ? $.title = ["From your cart.", "To your door."] : $.title = ["از سبد خرید.", "تا درِ خانه."];
const jc = new Intl.NumberFormat(su === "fa" ? "fa-IR" : "en-US");
function Zt({ kind: O = "arrow", size: V = 20 }) {
  const j = { arrow: "M5 12h14m-6-6 6 6-6 6", diagonal: "M6 18 18 6M6 6h12v12", bag: "M5 7h14l1 14H4L5 7Zm3 0V5a4 4 0 0 1 8 0v2", menu: "M4 8h16M4 16h16", close: "m6 6 12 12M6 18 18 6", search: "m16 16 5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0", chevron: "m7 10 5 5 5-5", user: "M20 21v-2a7 7 0 0 0-14 0v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0", globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18Z", shop: "M3 10h18M5 10v11h14V10M3 10l2-7h14l2 7M9 21v-7h6v7", grid: "M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z", spark: "m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z", contact: "M4 4h16v12H8l-4 4V4ZM8 8h8M8 12h5", box: "m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5M12 12v10M7 4l9 5", truck: "M2 5h12v12H2V5ZM14 9h4l4 4v4h-8M8 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z", home: "m3 10 9-8 9 8M5 9v13h14V9M9 22v-8h6v8", play: "m8 4 12 8-12 8V4Z", pause: "M8 4v16M16 4v16", back: "M19 12H5m6-6-6 6 6 6" };
  return /* @__PURE__ */ o.createElement("svg", { width: V, height: V, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ o.createElement("path", { d: j[O] || j.grid }));
}
function vy() {
  return /* @__PURE__ */ o.createElement("span", { className: "interim-wordmark" }, "STORE", /* @__PURE__ */ o.createElement("span", null, "↗"));
}
function dy(O = {}) {
  const V = new URLSearchParams(), j = { q: Sl.query || "", category: Sl.selectedCategory || "", sort: Sl.sort || "latest", ...O };
  for (const [g, gl] of Object.entries(j)) gl !== "" && gl != null && V.set(g, String(gl));
  return `${Sl.shopUrl}?${V}`;
}
function yy({ dark: O = !1 }) {
  const [V, j] = jt.useState(!1), g = jt.useRef(null);
  return jt.useEffect(() => {
    const gl = (hl) => {
      hl.key === "Escape" && (j(!1), g.current?.querySelectorAll("details[open]").forEach((Gl) => {
        Gl.open = !1, Gl.querySelector("summary")?.focus();
      })), hl.type === "pointerdown" && !g.current?.contains(hl.target) && (j(!1), g.current?.querySelectorAll("details[open]").forEach((Gl) => Gl.open = !1));
    };
    return document.addEventListener("keydown", gl), document.addEventListener("pointerdown", gl), () => {
      document.removeEventListener("keydown", gl), document.removeEventListener("pointerdown", gl);
    };
  }, []), /* @__PURE__ */ o.createElement("header", { className: `site-header ${O ? "theme-dark" : ""}`, ref: g }, /* @__PURE__ */ o.createElement("div", { className: "header-inner shell" }, /* @__PURE__ */ o.createElement("a", { className: "brand", href: Sl.homeUrl, "aria-label": $.home }, /* @__PURE__ */ o.createElement(vy, { dark: O })), /* @__PURE__ */ o.createElement("nav", { className: `navigation ${V ? "is-open" : ""}`, id: "main-navigation", "aria-label": $.shop }, /* @__PURE__ */ o.createElement("a", { className: "nav-tile", href: Sl.shopUrl }, /* @__PURE__ */ o.createElement(Zt, { kind: "shop" }), /* @__PURE__ */ o.createElement("span", null, $.shop)), /* @__PURE__ */ o.createElement("a", { className: "nav-tile", href: `${Sl.shopUrl}#catalog` }, /* @__PURE__ */ o.createElement(Zt, { kind: "grid" }), /* @__PURE__ */ o.createElement("span", null, $.categories)), /* @__PURE__ */ o.createElement("a", { className: "nav-tile", href: Sl.contactUrl }, /* @__PURE__ */ o.createElement(Zt, { kind: "contact" }), /* @__PURE__ */ o.createElement("span", null, $.contact))), /* @__PURE__ */ o.createElement("div", { className: "header-actions" }, /* @__PURE__ */ o.createElement("form", { className: "language-switch", action: Sl.languageUrl, method: "post" }, /* @__PURE__ */ o.createElement("input", { type: "hidden", name: "csrfmiddlewaretoken", value: Sl.csrfToken }), /* @__PURE__ */ o.createElement("input", { type: "hidden", name: "next", value: Sl.page === "shop" ? dy() : Sl.homeUrl }), /* @__PURE__ */ o.createElement("button", { name: "language", value: su === "en" ? "fa" : "en", "aria-label": $.language }, /* @__PURE__ */ o.createElement(Zt, { kind: "globe", size: 17 }), /* @__PURE__ */ o.createElement("span", { lang: su === "en" ? "fa" : "en" }, su === "en" ? "فارسی" : "EN"))), /* @__PURE__ */ o.createElement("details", { className: "account-menu" }, /* @__PURE__ */ o.createElement("summary", { className: "round-button", "aria-label": Sl.username || $.login }, /* @__PURE__ */ o.createElement(Zt, { kind: "user" })), /* @__PURE__ */ o.createElement("div", { className: "account-dropdown" }, Sl.username ? /* @__PURE__ */ o.createElement(o.Fragment, null, /* @__PURE__ */ o.createElement("strong", null, Sl.username), /* @__PURE__ */ o.createElement("a", { href: Sl.accountUrl }, $.logout)) : /* @__PURE__ */ o.createElement(o.Fragment, null, /* @__PURE__ */ o.createElement("a", { href: Sl.accountUrl }, $.login), /* @__PURE__ */ o.createElement("a", { href: Sl.signupUrl }, $.signup)))), /* @__PURE__ */ o.createElement("a", { className: "cart-link round-button", href: Sl.cartUrl, "aria-label": `${$.bag}: ${Sl.cartCount}` }, /* @__PURE__ */ o.createElement(Zt, { kind: "bag" }), /* @__PURE__ */ o.createElement("span", null, jc.format(Sl.cartCount))), /* @__PURE__ */ o.createElement("button", { className: "round-button mobile-menu", "aria-controls": "main-navigation", "aria-expanded": V, "aria-label": V ? $.close : $.menu, onClick: () => j(!V) }, /* @__PURE__ */ o.createElement(Zt, { kind: V ? "close" : "menu" })))));
}
function Do({ x: O = 0, y: V = 0, scale: j = 1 }) {
  return /* @__PURE__ */ o.createElement("g", { transform: `translate(${O} ${V}) scale(${j})` }, /* @__PURE__ */ o.createElement("path", { d: "m0 36 85-40 90 40-86 44Z", fill: "url(#box-top)" }), /* @__PURE__ */ o.createElement("path", { d: "M0 36v102l89 44V80Z", fill: "url(#box-front)" }), /* @__PURE__ */ o.createElement("path", { d: "m89 80 86-44v102l-86 44Z", fill: "#d88338" }), /* @__PURE__ */ o.createElement("path", { d: "m64 6 26-12 24 12-88 43v30L0 66V49Z", fill: "#ffd7a5", opacity: ".9" }), /* @__PURE__ */ o.createElement("path", { d: "m89 80 27-14v102l-27 14Z", fill: "#f9c387" }), /* @__PURE__ */ o.createElement("rect", { x: "18", y: "82", width: "44", height: "36", rx: "4", fill: "#fff5df", transform: "skewY(26)" }), /* @__PURE__ */ o.createElement("path", { d: "M30 103v-12h18v12M34 91v-5a5 5 0 0 1 10 0v5", stroke: "#b96c2e", strokeWidth: "3", fill: "none", transform: "skewY(26)" }));
}
function hy() {
  return /* @__PURE__ */ o.createElement("g", null, /* @__PURE__ */ o.createElement("path", { d: "M-74 13v-35a74 74 0 0 1 148 0v35", stroke: "#fb9e4c", strokeWidth: "23", fill: "none" }), /* @__PURE__ */ o.createElement("path", { d: "M-74 0v-22a74 74 0 0 1 148 0V0", stroke: "#ffd1a0", strokeWidth: "5", fill: "none" }), /* @__PURE__ */ o.createElement("rect", { x: "-97", y: "0", width: "44", height: "80", rx: "19", fill: "url(#orange)" }), /* @__PURE__ */ o.createElement("rect", { x: "53", y: "0", width: "44", height: "80", rx: "19", fill: "url(#orange)" }), /* @__PURE__ */ o.createElement("rect", { x: "-57", y: "7", width: "15", height: "68", rx: "7", fill: "#33333a" }), /* @__PURE__ */ o.createElement("rect", { x: "42", y: "7", width: "15", height: "68", rx: "7", fill: "#33333a" }));
}
function gy({ step: O, progress: V }) {
  const j = V * 4 % 1;
  return /* @__PURE__ */ o.createElement("svg", { className: "journey-art", viewBox: "0 0 900 490", fill: "none", "aria-hidden": "true", style: { "--travel": j } }, /* @__PURE__ */ o.createElement("defs", null, /* @__PURE__ */ o.createElement("linearGradient", { id: "orange", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ o.createElement("stop", { stopColor: "#ffd3a2" }), /* @__PURE__ */ o.createElement("stop", { offset: ".45", stopColor: "#ff9b45" }), /* @__PURE__ */ o.createElement("stop", { offset: "1", stopColor: "#d9661f" })), /* @__PURE__ */ o.createElement("linearGradient", { id: "screen", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ o.createElement("stop", { stopColor: "#30303a" }), /* @__PURE__ */ o.createElement("stop", { offset: "1", stopColor: "#111117" })), /* @__PURE__ */ o.createElement("linearGradient", { id: "box-top" }, /* @__PURE__ */ o.createElement("stop", { stopColor: "#ffcf94" }), /* @__PURE__ */ o.createElement("stop", { offset: "1", stopColor: "#edaa61" })), /* @__PURE__ */ o.createElement("linearGradient", { id: "box-front", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ o.createElement("stop", { stopColor: "#efb271" }), /* @__PURE__ */ o.createElement("stop", { offset: "1", stopColor: "#d9883a" })), /* @__PURE__ */ o.createElement("radialGradient", { id: "ground" }, /* @__PURE__ */ o.createElement("stop", { stopColor: "#ff8c3930" }), /* @__PURE__ */ o.createElement("stop", { offset: "1", stopColor: "#ff8c3900" })), /* @__PURE__ */ o.createElement("filter", { id: "shadow" }, /* @__PURE__ */ o.createElement("feDropShadow", { dx: "0", dy: "16", stdDeviation: "16", floodOpacity: ".25" }))), /* @__PURE__ */ o.createElement("ellipse", { cx: "450", cy: "416", rx: "355", ry: "60", fill: "url(#ground)" }), /* @__PURE__ */ o.createElement("path", { d: "M80 420h740", stroke: "#ffffff0a" }), /* @__PURE__ */ o.createElement("g", { className: `story-scene ${O === 0 ? "scene-active" : ""}` }, /* @__PURE__ */ o.createElement("circle", { cx: "465", cy: "230", r: "174", stroke: "#ffac5d10" }), /* @__PURE__ */ o.createElement("circle", { cx: "465", cy: "230", r: "204", stroke: "#ffac5d08" }), /* @__PURE__ */ o.createElement("g", { filter: "url(#shadow)" }, /* @__PURE__ */ o.createElement("path", { d: "M211 119a18 18 0 0 1 18-18h432a18 18 0 0 1 18 18v266H211Z", fill: "#45454d" }), /* @__PURE__ */ o.createElement("path", { d: "M225 123h440v247H225Z", fill: "url(#screen)" }), /* @__PURE__ */ o.createElement("path", { d: "M170 385h550l-33 25H206Z", fill: "#66656b" }), /* @__PURE__ */ o.createElement("path", { d: "M385 385h120l-10 8H394Z", fill: "#29292e" })), /* @__PURE__ */ o.createElement("rect", { x: "245", y: "142", width: "93", height: "9", rx: "4", fill: "#eeeeef" }), /* @__PURE__ */ o.createElement("rect", { x: "570", y: "142", width: "70", height: "7", rx: "3", fill: "#595961" }), /* @__PURE__ */ o.createElement("rect", { x: "245", y: "173", width: "220", height: "176", rx: "16", fill: "#fce9d8" }), /* @__PURE__ */ o.createElement("g", { transform: "translate(355 248) scale(.66)" }, /* @__PURE__ */ o.createElement(hy, null)), /* @__PURE__ */ o.createElement("rect", { x: "492", y: "187", width: "125", height: "10", rx: "5", fill: "#eeeef0" }), /* @__PURE__ */ o.createElement("rect", { x: "492", y: "211", width: "103", height: "6", rx: "3", fill: "#73737d" }), /* @__PURE__ */ o.createElement("rect", { x: "492", y: "225", width: "120", height: "6", rx: "3", fill: "#55555e" }), /* @__PURE__ */ o.createElement("rect", { x: "492", y: "258", width: "68", height: "13", rx: "4", fill: "#ffb56b" }), /* @__PURE__ */ o.createElement("rect", { x: "492", y: "295", width: "145", height: "37", rx: "18", fill: "url(#orange)" }), /* @__PURE__ */ o.createElement("path", { d: "M516 307h11l2 12h-15l2-12Zm2 0v-2a4 4 0 0 1 8 0v2", stroke: "#3e2110", strokeWidth: "1.8" }), /* @__PURE__ */ o.createElement("path", { className: "illustrated-cursor", d: "m607 315 6 33 9-12 14-3Z", fill: "#fff", stroke: "#111", strokeWidth: "2" }), /* @__PURE__ */ o.createElement("g", { className: "floating-chip", transform: "translate(680 219)" }, /* @__PURE__ */ o.createElement("rect", { width: "92", height: "92", rx: "27", fill: "#24242d", stroke: "#4e4438" }), /* @__PURE__ */ o.createElement("path", { d: "M28 36h37l-4 27H31l-3-27ZM36 36v-5a10 10 0 0 1 20 0v5", stroke: "#ffb374", strokeWidth: "3" }), /* @__PURE__ */ o.createElement("circle", { cx: "75", cy: "12", r: "15", fill: "#ffad61" }), /* @__PURE__ */ o.createElement("path", { d: "m69 12 4 4 7-8", stroke: "#352014", strokeWidth: "2" })), /* @__PURE__ */ o.createElement("circle", { cx: "180", cy: "238", r: "7", fill: "#ffad61" }), /* @__PURE__ */ o.createElement("circle", { cx: "735", cy: "128", r: "4", fill: "#fff", opacity: ".5" })), /* @__PURE__ */ o.createElement("g", { className: `story-scene ${O === 1 ? "scene-active" : ""}` }, /* @__PURE__ */ o.createElement("path", { d: "M165 392h560", stroke: "#52505a", strokeWidth: "8", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("path", { d: "M220 400v45M670 400v45", stroke: "#35343d", strokeWidth: "10" }), /* @__PURE__ */ o.createElement("g", { className: "packing-parcel", filter: "url(#shadow)" }, /* @__PURE__ */ o.createElement(Do, { x: 327, y: 150, scale: 1.35 })), /* @__PURE__ */ o.createElement("path", { className: "packing-hand", d: "m213 136 87 14 60 48-21 29-70-33-68-5", stroke: "#edb78c", strokeWidth: "30", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("path", { d: "m690 174-65-5-60 34", stroke: "#e4aa80", strokeWidth: "30", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("path", { d: "m712 170-27 60-47-14 28-60Z", fill: "#ffb369" }), /* @__PURE__ */ o.createElement("path", { d: "M412 120h85", stroke: "#ffd4a7", strokeWidth: "20", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("circle", { cx: "620", cy: "114", r: "34", fill: "#24242e", stroke: "#65503a" }), /* @__PURE__ */ o.createElement("path", { d: "m605 114 11 11 20-24", stroke: "#ffb474", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("path", { d: "M214 302h65M219 319h43", stroke: "#62616b", strokeWidth: "5", strokeLinecap: "round" })), /* @__PURE__ */ o.createElement("g", { className: `story-scene ${O === 2 ? "scene-active" : ""}` }, /* @__PURE__ */ o.createElement("path", { d: "M120 386h660", stroke: "#44414b", strokeWidth: "4" }), /* @__PURE__ */ o.createElement("path", { className: "road-dashes", d: "M120 427h110m70 0h100m70 0h100m70 0h110", stroke: "#8c7565", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("path", { d: "M170 355V188m0 8-45 70h90Z", fill: "#25252e", stroke: "#36353f", strokeWidth: "5" }), /* @__PURE__ */ o.createElement("path", { d: "M748 351V155m0 8-50 96h100Z", fill: "#25252e", stroke: "#36353f", strokeWidth: "5" }), /* @__PURE__ */ o.createElement("g", { className: "delivery-van", filter: "url(#shadow)" }, /* @__PURE__ */ o.createElement("path", { d: "M255 176q0-20 20-20h260v206H255Z", fill: "url(#orange)" }), /* @__PURE__ */ o.createElement("path", { d: "M535 213h74l65 71v78H535Z", fill: "#f6a252" }), /* @__PURE__ */ o.createElement("path", { d: "M554 229h47l44 52h-91Z", fill: "#252832" }), /* @__PURE__ */ o.createElement("path", { d: "M255 327h419v35H255Z", fill: "#cf6a2a" }), /* @__PURE__ */ o.createElement("rect", { x: "570", y: "300", width: "27", height: "7", rx: "3", fill: "#7b431f" }), /* @__PURE__ */ o.createElement("rect", { x: "658", y: "303", width: "16", height: "14", rx: "4", fill: "#ffe6bd" }), /* @__PURE__ */ o.createElement("circle", { cx: "332", cy: "361", r: "37", fill: "#15151c" }), /* @__PURE__ */ o.createElement("circle", { cx: "332", cy: "361", r: "20", fill: "#6b6970" }), /* @__PURE__ */ o.createElement("circle", { cx: "332", cy: "361", r: "9", fill: "#b2a9a1" }), /* @__PURE__ */ o.createElement("circle", { cx: "605", cy: "361", r: "37", fill: "#15151c" }), /* @__PURE__ */ o.createElement("circle", { cx: "605", cy: "361", r: "20", fill: "#6b6970" }), /* @__PURE__ */ o.createElement("circle", { cx: "605", cy: "361", r: "9", fill: "#b2a9a1" }), /* @__PURE__ */ o.createElement("g", { transform: "translate(363 212) scale(.42)" }, /* @__PURE__ */ o.createElement(Do, null)), /* @__PURE__ */ o.createElement("path", { d: "M286 290h59M286 306h42", stroke: "#ffe1bc", strokeWidth: "7", strokeLinecap: "round" })), /* @__PURE__ */ o.createElement("path", { className: "speed-lines", d: "M190 237h43M164 266h68M197 297h36", stroke: "#f5b475", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("circle", { cx: "668", cy: "113", r: "21", stroke: "#ffb16a", strokeWidth: "2" }), /* @__PURE__ */ o.createElement("path", { d: "M668 100v13l8 5", stroke: "#ffb16a", strokeWidth: "2", strokeLinecap: "round" })), /* @__PURE__ */ o.createElement("g", { className: `story-scene ${O === 3 ? "scene-active" : ""}` }, /* @__PURE__ */ o.createElement("path", { d: "m425 169 149-111 151 111v245H425Z", fill: "#24242e" }), /* @__PURE__ */ o.createElement("path", { d: "m397 174 177-135 180 135", stroke: "#46434d", strokeWidth: "13", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ o.createElement("rect", { x: "557", y: "220", width: "103", height: "194", rx: "9", fill: "#ffd2a1" }), /* @__PURE__ */ o.createElement("rect", { x: "575", y: "240", width: "68", height: "143", rx: "4", fill: "#e8ab70" }), /* @__PURE__ */ o.createElement("circle", { cx: "636", cy: "313", r: "4", fill: "#654121" }), /* @__PURE__ */ o.createElement("rect", { x: "457", y: "207", width: "62", height: "75", rx: "7", fill: "#ffb86a" }), /* @__PURE__ */ o.createElement("path", { d: "M488 208v74m-30-38h61", stroke: "#3e3740", strokeWidth: "6" }), /* @__PURE__ */ o.createElement("path", { d: "M420 414h324", stroke: "#6e5b50", strokeWidth: "9", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("ellipse", { cx: "381", cy: "423", rx: "93", ry: "14", fill: "#0004" }), /* @__PURE__ */ o.createElement("g", { className: "happy-person" }, /* @__PURE__ */ o.createElement("path", { d: "m351 331-9 79m53-79 13 79", stroke: "#707586", strokeWidth: "24", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("path", { d: "M333 413h25m43 0h27", stroke: "#ded2c2", strokeWidth: "12", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("path", { d: "M338 245q38-28 75 0l9 90h-94Z", fill: "url(#orange)" }), /* @__PURE__ */ o.createElement("rect", { x: "364", y: "220", width: "22", height: "29", rx: "9", fill: "#e8ad82" }), /* @__PURE__ */ o.createElement("ellipse", { cx: "375", cy: "195", rx: "34", ry: "43", fill: "#efbc95" }), /* @__PURE__ */ o.createElement("path", { d: "M340 194q-11-64 42-54 45-3 30 64l-14-29q-17 13-48 2Z", fill: "#49382f" }), /* @__PURE__ */ o.createElement("path", { d: "m359 195 6-2m19 0 6 2", stroke: "#4a3027", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("path", { d: "M365 210q12 13 23-2", stroke: "#884528", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("path", { className: "happy-arm", d: "m339 258-35 31-28-44", stroke: "#e9b187", strokeWidth: "16", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("path", { d: "m412 256 25 38-27 22", stroke: "#e9b187", strokeWidth: "16", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("g", { transform: "translate(351 266) scale(.43)" }, /* @__PURE__ */ o.createElement(Do, null))), /* @__PURE__ */ o.createElement("g", { className: "confetti" }, /* @__PURE__ */ o.createElement("path", { d: "m277 146 10 12m170-37-8 15m-153 50-14 4m167-15 11 7m-89-75 3 13", stroke: "#ffc16e", strokeWidth: "5", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("path", { d: "M469 217c-14-18-29 6 0 21 28-16 13-39 0-21Z", fill: "#ed9f7e" })), /* @__PURE__ */ o.createElement("path", { d: "M720 361v48m-15-35q-17-30-4-36 20 2 19 38m0 8q7-35 23-29 13 17-20 37", stroke: "#8e947d", strokeWidth: "7", strokeLinecap: "round" }), /* @__PURE__ */ o.createElement("path", { d: "m695 396 9 24h34l8-24Z", fill: "#b97749" })));
}
function Ey() {
  const [O, V] = jt.useState(0), [j, g] = jt.useState(!1), gl = jt.useRef(null), hl = Math.min(3, Math.floor(O * 4));
  jt.useEffect(() => {
    if (!j) return;
    const Nl = setInterval(() => V((I) => Math.min(1, I + 6e-3)), 40);
    return () => clearInterval(Nl);
  }, [j]), jt.useEffect(() => {
    O >= 1 && g(!1);
  }, [O]), jt.useEffect(() => () => cancelAnimationFrame(gl.current), []);
  function Gl(Nl) {
    if (Nl.pointerType !== "mouse" && Nl.pointerType !== "pen") return;
    const I = Nl.currentTarget.getBoundingClientRect(), pl = Math.max(0, Math.min(1, (Nl.clientX - I.left) / I.width));
    g(!1), cancelAnimationFrame(gl.current), gl.current = requestAnimationFrame(() => V(pl));
  }
  return /* @__PURE__ */ o.createElement("main", { id: "main", className: "journey-main" }, /* @__PURE__ */ o.createElement("div", { className: "ambient ambient-one" }), /* @__PURE__ */ o.createElement("div", { className: "ambient ambient-two" }), /* @__PURE__ */ o.createElement("div", { className: "shell" }, /* @__PURE__ */ o.createElement("div", { className: "journey-heading" }, /* @__PURE__ */ o.createElement("div", null, /* @__PURE__ */ o.createElement("span", { className: "eyebrow" }, /* @__PURE__ */ o.createElement("i", null), $.eyebrow), /* @__PURE__ */ o.createElement("h1", null, $.title[0], /* @__PURE__ */ o.createElement("br", null), /* @__PURE__ */ o.createElement("span", null, $.title[1]))), /* @__PURE__ */ o.createElement("div", { className: "journey-intro" }, /* @__PURE__ */ o.createElement("p", null, $.intro), /* @__PURE__ */ o.createElement("a", { className: "primary-button", href: Sl.shopUrl }, $.enter, /* @__PURE__ */ o.createElement(Zt, { kind: "arrow" })))), /* @__PURE__ */ o.createElement("section", { className: "journey-console", "aria-label": $.journey }, /* @__PURE__ */ o.createElement("div", { className: "console-top" }, /* @__PURE__ */ o.createElement("span", { className: "console-brand" }, "Store", /* @__PURE__ */ o.createElement("span", null, " / "), "STUDIO"), /* @__PURE__ */ o.createElement("span", { className: "scene-counter" }, jc.format(hl + 1).padStart(2, "0"), /* @__PURE__ */ o.createElement("span", null, " / 04"))), /* @__PURE__ */ o.createElement("div", { className: "story-viewport", onPointerMove: Gl, "data-step": hl }, /* @__PURE__ */ o.createElement("div", { className: "scene-halo", style: { left: `${25 + O * 50}%` } }), /* @__PURE__ */ o.createElement(gy, { step: hl, progress: O }), /* @__PURE__ */ o.createElement("div", { className: "scene-caption", "aria-live": "polite" }, /* @__PURE__ */ o.createElement("span", null, $.step, " ", jc.format(hl + 1)), /* @__PURE__ */ o.createElement("h2", null, $.steps[hl]), /* @__PURE__ */ o.createElement("p", null, $.details[hl])), /* @__PURE__ */ o.createElement("div", { className: "mouse-hint" }, /* @__PURE__ */ o.createElement("span", { className: "cursor-symbol" }, "↔"), /* @__PURE__ */ o.createElement("span", null, $.move))), /* @__PURE__ */ o.createElement("div", { className: "journey-controls" }, /* @__PURE__ */ o.createElement("button", { className: "play-button", "aria-label": j ? $.pause : $.play, onClick: () => {
    O >= 1 && V(0), g(!j);
  } }, /* @__PURE__ */ o.createElement(Zt, { kind: j ? "pause" : "play", size: 16 })), /* @__PURE__ */ o.createElement("label", { className: "journey-range" }, /* @__PURE__ */ o.createElement("span", { className: "sr-only" }, $.touch), /* @__PURE__ */ o.createElement("input", { type: "range", min: "0", max: "100", step: "1", value: Math.round(O * 100), "aria-label": $.journey, "aria-valuetext": $.steps[hl], onChange: (Nl) => {
    g(!1), V(Number(Nl.target.value) / 100);
  }, style: { "--progress": `${O * 100}%` } })), /* @__PURE__ */ o.createElement("span", { className: "progress-label" }, jc.format(Math.round(O * 100)), "%")), /* @__PURE__ */ o.createElement("div", { className: "journey-steps" }, $.steps.map((Nl, I) => /* @__PURE__ */ o.createElement("button", { key: Nl, className: hl === I ? "is-current" : "", "aria-current": hl === I ? "step" : void 0, onClick: () => {
    g(!1), V(I === 3 ? 1 : I / 4 + 0.05);
  } }, /* @__PURE__ */ o.createElement("span", { className: "step-icon" }, /* @__PURE__ */ o.createElement(Zt, { kind: ["bag", "box", "truck", "home"][I], size: 20 })), /* @__PURE__ */ o.createElement("span", null, /* @__PURE__ */ o.createElement("small", null, "0", I + 1), Nl), /* @__PURE__ */ o.createElement("span", { className: "step-dot" }))))), /* @__PURE__ */ o.createElement("div", { className: "journey-bottom" }, /* @__PURE__ */ o.createElement("p", null, $.simulation), /* @__PURE__ */ o.createElement("a", { href: Sl.shopUrl }, $.scroll, /* @__PURE__ */ o.createElement(Zt, { kind: "diagonal", size: 16 })))));
}
function Sy() {
  return jt.useEffect(() => {
    document.title = `Store / ${$.journey}`;
  }, []), /* @__PURE__ */ o.createElement(o.Fragment, null, /* @__PURE__ */ o.createElement("a", { className: "skip-link", href: "#main" }, $.skip), /* @__PURE__ */ o.createElement(yy, { dark: !0 }), /* @__PURE__ */ o.createElement(Ey, null));
}
sy.createRoot(document.getElementById("landing-root")).render(/* @__PURE__ */ o.createElement(Sy, null));
