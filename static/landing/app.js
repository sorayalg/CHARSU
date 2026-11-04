function ch(z) {
  return z && z.__esModule && Object.prototype.hasOwnProperty.call(z, "default") ? z.default : z;
}
var Oo = { exports: {} }, X = {};
var t1;
function fh() {
  if (t1) return X;
  t1 = 1;
  var z = /* @__PURE__ */ Symbol.for("react.transitional.element"), L = /* @__PURE__ */ Symbol.for("react.portal"), Y = /* @__PURE__ */ Symbol.for("react.fragment"), h = /* @__PURE__ */ Symbol.for("react.strict_mode"), dl = /* @__PURE__ */ Symbol.for("react.profiler"), Sl = /* @__PURE__ */ Symbol.for("react.consumer"), Zl = /* @__PURE__ */ Symbol.for("react.context"), _l = /* @__PURE__ */ Symbol.for("react.forward_ref"), ll = /* @__PURE__ */ Symbol.for("react.suspense"), Dl = /* @__PURE__ */ Symbol.for("react.memo"), G = /* @__PURE__ */ Symbol.for("react.lazy"), b = /* @__PURE__ */ Symbol.for("react.activity"), B = /* @__PURE__ */ Symbol.for("react.view_transition"), Hl = Symbol.iterator;
  function nt(m) {
    return m === null || typeof m != "object" ? null : (m = Hl && m[Hl] || m["@@iterator"], typeof m == "function" ? m : null);
  }
  var Il = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, hl = Object.assign, Tt = {};
  function ct(m, N, H) {
    this.props = m, this.context = N, this.refs = Tt, this.updater = H || Il;
  }
  ct.prototype.isReactComponent = {}, ct.prototype.setState = function(m, N) {
    if (typeof m != "object" && typeof m != "function" && m != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, m, N, "setState");
  }, ct.prototype.forceUpdate = function(m) {
    this.updater.enqueueForceUpdate(this, m, "forceUpdate");
  };
  function $e() {
  }
  $e.prototype = ct.prototype;
  function jt(m, N, H) {
    this.props = m, this.context = N, this.refs = Tt, this.updater = H || Il;
  }
  var Xt = jt.prototype = new $e();
  Xt.constructor = jt, hl(Xt, ct.prototype), Xt.isPureReactComponent = !0;
  var ft = Array.isArray;
  function J() {
  }
  var al = { H: null, A: null, T: null, S: null }, Qt = Object.prototype.hasOwnProperty;
  function zt(m, N, H) {
    var R = H.ref;
    return {
      $$typeof: z,
      type: m,
      key: N,
      ref: R !== void 0 ? R : null,
      props: H
    };
  }
  function Nt(m, N) {
    return zt(m.type, N, m.props);
  }
  function it(m) {
    return typeof m == "object" && m !== null && m.$$typeof === z;
  }
  function Se(m) {
    var N = { "=": "=0", ":": "=2" };
    return "$" + m.replace(/[=:]/g, function(H) {
      return N[H];
    });
  }
  var Fe = /\/+/g;
  function Rl(m, N) {
    return typeof m == "object" && m !== null && m.key != null ? Se("" + m.key) : N.toString(36);
  }
  function p(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (typeof m.status == "string" ? m.then(J, J) : (m.status = "pending", m.then(
          function(N) {
            m.status === "pending" && (m.status = "fulfilled", m.value = N);
          },
          function(N) {
            m.status === "pending" && (m.status = "rejected", m.reason = N);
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
  function Z(m, N, H, R, P) {
    var tl = typeof m;
    (tl === "undefined" || tl === "boolean") && (m = null);
    var ul = !1;
    if (m === null) ul = !0;
    else
      switch (tl) {
        case "bigint":
        case "string":
        case "number":
          ul = !0;
          break;
        case "object":
          switch (m.$$typeof) {
            case z:
            case L:
              ul = !0;
              break;
            case G:
              return ul = m._init, Z(
                ul(m._payload),
                N,
                H,
                R,
                P
              );
          }
      }
    if (ul)
      return P = P(m), ul = R === "" ? "." + Rl(m, 0) : R, ft(P) ? (H = "", ul != null && (H = ul.replace(Fe, "$&/") + "/"), Z(P, N, H, "", function(ae) {
        return ae;
      })) : P != null && (it(P) && (P = Nt(
        P,
        H + (P.key == null || m && m.key === P.key ? "" : ("" + P.key).replace(
          Fe,
          "$&/"
        ) + "/") + ul
      )), N.push(P)), 1;
    ul = 0;
    var D = R === "" ? "." : R + ":";
    if (ft(m))
      for (var j = 0; j < m.length; j++)
        R = m[j], tl = D + Rl(R, j), ul += Z(
          R,
          N,
          H,
          tl,
          P
        );
    else if (j = nt(m), typeof j == "function")
      for (m = j.call(m), j = 0; !(R = m.next()).done; )
        R = R.value, tl = D + Rl(R, j++), ul += Z(
          R,
          N,
          H,
          tl,
          P
        );
    else if (tl === "object") {
      if (typeof m.then == "function")
        return Z(
          p(m),
          N,
          H,
          R,
          P
        );
      throw N = String(m), Error(
        "Objects are not valid as a React child (found: " + (N === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : N) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ul;
  }
  function x(m, N, H) {
    if (m == null) return m;
    var R = [], P = 0;
    return Z(m, R, "", "", function(tl) {
      return N.call(H, tl, P++);
    }), R;
  }
  function sl(m) {
    if (m._status === -1) {
      var N = m._result, H = N();
      H.then(
        function(R) {
          (m._status === 0 || m._status === -1) && (m._status = 1, m._result = R, H.status === void 0 && (H.status = "fulfilled", H.value = R));
        },
        function(R) {
          (m._status === 0 || m._status === -1) && (m._status = 2, m._result = R, H.status === void 0 && (H.status = "rejected", H.reason = R));
        }
      ), m._status === -1 && (m._status = 0, m._result = H);
    }
    if (m._status === 1) return m._result.default;
    throw m._result;
  }
  var cl = typeof reportError == "function" ? reportError : function(m) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var N = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof m == "object" && m !== null && typeof m.message == "string" ? String(m.message) : String(m),
        error: m
      });
      if (!window.dispatchEvent(N)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", m);
      return;
    }
    console.error(m);
  };
  function Rt(m) {
    var N = al.T, H = {};
    H.types = N !== null ? N.types : null, al.T = H;
    try {
      var R = m(), P = al.S;
      P !== null && P(H, R), typeof R == "object" && R !== null && typeof R.then == "function" && R.then(J, cl);
    } catch (tl) {
      cl(tl);
    } finally {
      N !== null && H.types !== null && (N.types = H.types), al.T = N;
    }
  }
  function ee(m) {
    var N = al.T;
    if (N !== null) {
      var H = N.types;
      H === null ? N.types = [m] : H.indexOf(m) === -1 && H.push(m);
    } else Rt(ee.bind(null, m));
  }
  var Ie = {
    map: x,
    forEach: function(m, N, H) {
      x(
        m,
        function() {
          N.apply(this, arguments);
        },
        H
      );
    },
    count: function(m) {
      var N = 0;
      return x(m, function() {
        N++;
      }), N;
    },
    toArray: function(m) {
      return x(m, function(N) {
        return N;
      }) || [];
    },
    only: function(m) {
      if (!it(m))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return m;
    }
  };
  return X.Activity = b, X.Children = Ie, X.Component = ct, X.Fragment = Y, X.Profiler = dl, X.PureComponent = jt, X.StrictMode = h, X.Suspense = ll, X.ViewTransition = B, X.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = al, X.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(m) {
      return al.H.useMemoCache(m);
    }
  }, X.addTransitionType = ee, X.cache = function(m) {
    return function() {
      return m.apply(null, arguments);
    };
  }, X.cacheSignal = function() {
    return null;
  }, X.cloneElement = function(m, N, H) {
    if (m == null)
      throw Error(
        "The argument must be a React element, but you passed " + m + "."
      );
    var R = hl({}, m.props), P = m.key;
    if (N != null)
      for (tl in N.key !== void 0 && (P = "" + N.key), N)
        !Qt.call(N, tl) || tl === "key" || tl === "__self" || tl === "__source" || tl === "ref" && N.ref === void 0 || (R[tl] = N[tl]);
    var tl = arguments.length - 2;
    if (tl === 1) R.children = H;
    else if (1 < tl) {
      for (var ul = Array(tl), D = 0; D < tl; D++)
        ul[D] = arguments[D + 2];
      R.children = ul;
    }
    return zt(m.type, P, R);
  }, X.createContext = function(m) {
    return m = {
      $$typeof: Zl,
      _currentValue: m,
      _currentValue2: m,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, m.Provider = m, m.Consumer = {
      $$typeof: Sl,
      _context: m
    }, m;
  }, X.createElement = function(m, N, H) {
    var R, P = {}, tl = null;
    if (N != null)
      for (R in N.key !== void 0 && (tl = "" + N.key), N)
        Qt.call(N, R) && R !== "key" && R !== "__self" && R !== "__source" && (P[R] = N[R]);
    var ul = arguments.length - 2;
    if (ul === 1) P.children = H;
    else if (1 < ul) {
      for (var D = Array(ul), j = 0; j < ul; j++)
        D[j] = arguments[j + 2];
      P.children = D;
    }
    if (m && m.defaultProps)
      for (R in ul = m.defaultProps, ul)
        P[R] === void 0 && (P[R] = ul[R]);
    return zt(m, tl, P);
  }, X.createRef = function() {
    return { current: null };
  }, X.forwardRef = function(m) {
    return { $$typeof: _l, render: m };
  }, X.isValidElement = it, X.lazy = function(m) {
    return {
      $$typeof: G,
      _payload: { _status: -1, _result: m },
      _init: sl
    };
  }, X.memo = function(m, N) {
    return {
      $$typeof: Dl,
      type: m,
      compare: N === void 0 ? null : N
    };
  }, X.startTransition = Rt, X.unstable_useCacheRefresh = function() {
    return al.H.useCacheRefresh();
  }, X.use = function(m) {
    return al.H.use(m);
  }, X.useActionState = function(m, N, H) {
    return al.H.useActionState(m, N, H);
  }, X.useCallback = function(m, N) {
    return al.H.useCallback(m, N);
  }, X.useContext = function(m) {
    return al.H.useContext(m);
  }, X.useDebugValue = function() {
  }, X.useDeferredValue = function(m, N) {
    return al.H.useDeferredValue(m, N);
  }, X.useEffect = function(m, N) {
    return al.H.useEffect(m, N);
  }, X.useEffectEvent = function(m) {
    return al.H.useEffectEvent(m);
  }, X.useId = function() {
    return al.H.useId();
  }, X.useImperativeHandle = function(m, N, H) {
    return al.H.useImperativeHandle(m, N, H);
  }, X.useInsertionEffect = function(m, N) {
    return al.H.useInsertionEffect(m, N);
  }, X.useLayoutEffect = function(m, N) {
    return al.H.useLayoutEffect(m, N);
  }, X.useMemo = function(m, N) {
    return al.H.useMemo(m, N);
  }, X.useOptimistic = function(m, N) {
    return al.H.useOptimistic(m, N);
  }, X.useReducer = function(m, N, H) {
    return al.H.useReducer(m, N, H);
  }, X.useRef = function(m) {
    return al.H.useRef(m);
  }, X.useState = function(m) {
    return al.H.useState(m);
  }, X.useSyncExternalStore = function(m, N, H) {
    return al.H.useSyncExternalStore(
      m,
      N,
      H
    );
  }, X.useTransition = function() {
    return al.H.useTransition();
  }, X.version = "19.3.1", X;
}
var e1;
function Do() {
  return e1 || (e1 = 1, Oo.exports = fh()), Oo.exports;
}
var bt = Do();
const i = /* @__PURE__ */ ch(bt);
var _o = { exports: {} }, rn = {}, po = { exports: {} }, Ao = {};
var a1;
function ih() {
  return a1 || (a1 = 1, (function(z) {
    function L(p, Z) {
      var x = p.length;
      p.push(Z);
      l: for (; 0 < x; ) {
        var sl = x - 1 >>> 1, cl = p[sl];
        if (0 < dl(cl, Z))
          p[sl] = Z, p[x] = cl, x = sl;
        else break l;
      }
    }
    function Y(p) {
      return p.length === 0 ? null : p[0];
    }
    function h(p) {
      if (p.length === 0) return null;
      var Z = p[0], x = p.pop();
      if (x !== Z) {
        p[0] = x;
        l: for (var sl = 0, cl = p.length, Rt = cl >>> 1; sl < Rt; ) {
          var ee = 2 * (sl + 1) - 1, Ie = p[ee], m = ee + 1, N = p[m];
          if (0 > dl(Ie, x))
            m < cl && 0 > dl(N, Ie) ? (p[sl] = N, p[m] = x, sl = m) : (p[sl] = Ie, p[ee] = x, sl = ee);
          else if (m < cl && 0 > dl(N, x))
            p[sl] = N, p[m] = x, sl = m;
          else break l;
        }
      }
      return Z;
    }
    function dl(p, Z) {
      var x = p.sortIndex - Z.sortIndex;
      return x !== 0 ? x : p.id - Z.id;
    }
    if (z.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var Sl = performance;
      z.unstable_now = function() {
        return Sl.now();
      };
    } else {
      var Zl = Date, _l = Zl.now();
      z.unstable_now = function() {
        return Zl.now() - _l;
      };
    }
    var ll = [], Dl = [], G = 1, b = null, B = 3, Hl = !1, nt = !1, Il = !1, hl = !1, Tt = typeof setTimeout == "function" ? setTimeout : null, ct = typeof clearTimeout == "function" ? clearTimeout : null, $e = typeof setImmediate < "u" ? setImmediate : null;
    function jt(p) {
      for (var Z = Y(Dl); Z !== null; ) {
        if (Z.callback === null) h(Dl);
        else if (Z.startTime <= p)
          h(Dl), Z.sortIndex = Z.expirationTime, L(ll, Z);
        else break;
        Z = Y(Dl);
      }
    }
    function Xt(p) {
      if (Il = !1, jt(p), !nt)
        if (Y(ll) !== null)
          nt = !0, ft || (ft = !0, it());
        else {
          var Z = Y(Dl);
          Z !== null && Rl(Xt, Z.startTime - p);
        }
    }
    var ft = !1, J = -1, al = 5, Qt = -1;
    function zt() {
      return hl ? !0 : !(z.unstable_now() - Qt < al);
    }
    function Nt() {
      if (hl = !1, ft) {
        var p = z.unstable_now();
        Qt = p;
        var Z = !0;
        try {
          l: {
            nt = !1, Il && (Il = !1, ct(J), J = -1), Hl = !0;
            var x = B;
            try {
              t: {
                for (jt(p), b = Y(ll); b !== null && !(b.expirationTime > p && zt()); ) {
                  var sl = b.callback;
                  if (typeof sl == "function") {
                    b.callback = null, B = b.priorityLevel;
                    var cl = sl(
                      b.expirationTime <= p
                    );
                    if (p = z.unstable_now(), typeof cl == "function") {
                      b.callback = cl, jt(p), Z = !0;
                      break t;
                    }
                    b === Y(ll) && h(ll), jt(p);
                  } else h(ll);
                  b = Y(ll);
                }
                if (b !== null) Z = !0;
                else {
                  var Rt = Y(Dl);
                  Rt !== null && Rl(
                    Xt,
                    Rt.startTime - p
                  ), Z = !1;
                }
              }
              break l;
            } finally {
              b = null, B = x, Hl = !1;
            }
            Z = void 0;
          }
        } finally {
          Z ? it() : ft = !1;
        }
      }
    }
    var it;
    if (typeof $e == "function")
      it = function() {
        $e(Nt);
      };
    else if (typeof MessageChannel < "u") {
      var Se = new MessageChannel(), Fe = Se.port2;
      Se.port1.onmessage = Nt, it = function() {
        Fe.postMessage(null);
      };
    } else
      it = function() {
        Tt(Nt, 0);
      };
    function Rl(p, Z) {
      J = Tt(function() {
        p(z.unstable_now());
      }, Z);
    }
    z.unstable_IdlePriority = 5, z.unstable_ImmediatePriority = 1, z.unstable_LowPriority = 4, z.unstable_NormalPriority = 3, z.unstable_Profiling = null, z.unstable_UserBlockingPriority = 2, z.unstable_cancelCallback = function(p) {
      p.callback = null;
    }, z.unstable_forceFrameRate = function(p) {
      0 > p || 125 < p ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : al = 0 < p ? Math.floor(1e3 / p) : 5;
    }, z.unstable_getCurrentPriorityLevel = function() {
      return B;
    }, z.unstable_next = function(p) {
      switch (B) {
        case 1:
        case 2:
        case 3:
          var Z = 3;
          break;
        default:
          Z = B;
      }
      var x = B;
      B = Z;
      try {
        return p();
      } finally {
        B = x;
      }
    }, z.unstable_requestPaint = function() {
      hl = !0;
    }, z.unstable_runWithPriority = function(p, Z) {
      switch (p) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          p = 3;
      }
      var x = B;
      B = p;
      try {
        return Z();
      } finally {
        B = x;
      }
    }, z.unstable_scheduleCallback = function(p, Z, x) {
      var sl = z.unstable_now();
      switch (typeof x == "object" && x !== null ? (x = x.delay, x = typeof x == "number" && 0 < x ? sl + x : sl) : x = sl, p) {
        case 1:
          var cl = -1;
          break;
        case 2:
          cl = 250;
          break;
        case 5:
          cl = 1073741823;
          break;
        case 4:
          cl = 1e4;
          break;
        default:
          cl = 5e3;
      }
      return cl = x + cl, p = {
        id: G++,
        callback: Z,
        priorityLevel: p,
        startTime: x,
        expirationTime: cl,
        sortIndex: -1
      }, x > sl ? (p.sortIndex = x, L(Dl, p), Y(ll) === null && p === Y(Dl) && (Il ? (ct(J), J = -1) : Il = !0, Rl(Xt, x - sl))) : (p.sortIndex = cl, L(ll, p), nt || Hl || (nt = !0, ft || (ft = !0, it()))), p;
    }, z.unstable_shouldYield = zt, z.unstable_wrapCallback = function(p) {
      var Z = B;
      return function() {
        var x = B;
        B = Z;
        try {
          return p.apply(this, arguments);
        } finally {
          B = x;
        }
      };
    };
  })(Ao)), Ao;
}
var u1;
function oh() {
  return u1 || (u1 = 1, po.exports = ih()), po.exports;
}
var Mo = { exports: {} }, Jl = {};
var n1;
function rh() {
  if (n1) return Jl;
  n1 = 1;
  var z = Do();
  function L(G) {
    var b = "https://react.dev/errors/" + G;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var B = 2; B < arguments.length; B++)
        b += "&args[]=" + encodeURIComponent(arguments[B]);
    }
    return "Minified React error #" + G + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function Y() {
  }
  var h = {
    d: {
      f: Y,
      r: function() {
        throw Error(L(522));
      },
      D: Y,
      C: Y,
      L: Y,
      m: Y,
      X: Y,
      S: Y,
      M: Y
    },
    p: 0,
    findDOMNode: null
  }, dl = /* @__PURE__ */ Symbol.for("react.portal"), Sl = /* @__PURE__ */ Symbol.for("react.recoverable"), Zl = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function _l(G, b, B) {
    var Hl = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: dl,
      key: Hl == null ? null : Hl === Zl ? Zl : "" + Hl,
      children: G,
      containerInfo: b,
      implementation: B
    };
  }
  var ll = z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Dl(G, b) {
    if (G === "font") return "";
    if (typeof b == "string")
      return b === "use-credentials" ? b : "";
  }
  return Jl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = h, Jl.browser = function(G) {
    return { $$typeof: Sl, _reason: G };
  }, Jl.createPortal = function(G, b) {
    var B = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!b || b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11)
      throw Error(L(299));
    return _l(G, b, null, B);
  }, Jl.flushSync = function(G) {
    var b = ll.T, B = h.p;
    try {
      if (ll.T = null, h.p = 2, G) return G();
    } finally {
      ll.T = b, h.p = B, h.d.f();
    }
  }, Jl.preconnect = function(G, b) {
    typeof G == "string" && (b ? (b = b.crossOrigin, b = typeof b == "string" ? b === "use-credentials" ? b : "" : void 0) : b = null, h.d.C(G, b));
  }, Jl.prefetchDNS = function(G) {
    typeof G == "string" && h.d.D(G);
  }, Jl.preinit = function(G, b) {
    if (typeof G == "string" && b && typeof b.as == "string") {
      var B = b.as, Hl = Dl(B, b.crossOrigin), nt = typeof b.integrity == "string" ? b.integrity : void 0, Il = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
      B === "style" ? h.d.S(
        G,
        typeof b.precedence == "string" ? b.precedence : void 0,
        {
          crossOrigin: Hl,
          integrity: nt,
          fetchPriority: Il
        }
      ) : B === "script" && h.d.X(G, {
        crossOrigin: Hl,
        integrity: nt,
        fetchPriority: Il,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0
      });
    }
  }, Jl.preinitModule = function(G, b) {
    if (typeof G == "string")
      if (typeof b == "object" && b !== null) {
        if (b.as == null || b.as === "script") {
          var B = Dl(
            b.as,
            b.crossOrigin
          );
          h.d.M(G, {
            crossOrigin: B,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
            nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
          });
        }
      } else b == null && h.d.M(G);
  }, Jl.preload = function(G, b) {
    if (typeof G == "string" && typeof b == "object" && b !== null && typeof b.as == "string") {
      var B = b.as, Hl = Dl(B, b.crossOrigin);
      h.d.L(G, B, {
        crossOrigin: Hl,
        integrity: typeof b.integrity == "string" ? b.integrity : void 0,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0,
        type: typeof b.type == "string" ? b.type : void 0,
        fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
        referrerPolicy: typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
        imageSrcSet: typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
        imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
        media: typeof b.media == "string" ? b.media : void 0
      });
    }
  }, Jl.preloadModule = function(G, b) {
    if (typeof G == "string")
      if (b) {
        var B = Dl(b.as, b.crossOrigin);
        h.d.m(G, {
          as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
          crossOrigin: B,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          nonce: typeof b.nonce == "string" ? b.nonce : void 0,
          fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
        });
      } else h.d.m(G);
  }, Jl.requestFormReset = function(G) {
    h.d.r(G);
  }, Jl.unstable_batchedUpdates = function(G, b) {
    return G(b);
  }, Jl.useFormState = function(G, b, B) {
    return ll.H.useFormState(G, b, B);
  }, Jl.useFormStatus = function() {
    return ll.H.useHostTransitionStatus();
  }, Jl.version = "19.3.1", Jl;
}
var c1;
function mh() {
  if (c1) return Mo.exports;
  c1 = 1;
  function z() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(z);
      } catch (L) {
        console.error(L);
      }
  }
  return z(), Mo.exports = rh(), Mo.exports;
}
var f1;
function sh() {
  if (f1) return rn;
  f1 = 1;
  var z = oh(), L = Do(), Y = mh();
  function h(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function dl(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function Sl(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function Zl(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function _l(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function ll(l) {
    if (Sl(l) !== l)
      throw Error(h(188));
  }
  function Dl(l) {
    var t = l.alternate;
    if (!t) {
      if (t = Sl(l), t === null) throw Error(h(188));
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
          if (n === e) return ll(u), l;
          if (n === a) return ll(u), t;
          n = n.sibling;
        }
        throw Error(h(188));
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
          if (!c) throw Error(h(189));
        }
      }
      if (e.alternate !== a) throw Error(h(190));
    }
    if (e.tag !== 3) throw Error(h(188));
    return e.stateNode.current === e ? l : t;
  }
  function G(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = G(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function b(l, t, e, a, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && b(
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
  function B(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function Hl(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function nt(l) {
    var t = [null, null], e = B(l);
    return e === null || Il(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function Il(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && Il(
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
  function hl(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(h(559));
    }
  }
  var Tt = null, ct = null;
  function $e(l, t, e) {
    return l === e ? !0 : l === t ? (Tt = l, !0) : !1;
  }
  function jt(l, t, e) {
    return l === e ? (ct = l, !1) : l === t ? (ct !== null && (Tt = l), !0) : !1;
  }
  function Xt(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function ft(l, t, e) {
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
  var J = Object.assign, al = /* @__PURE__ */ Symbol.for("react.element"), Qt = /* @__PURE__ */ Symbol.for("react.transitional.element"), zt = /* @__PURE__ */ Symbol.for("react.portal"), Nt = /* @__PURE__ */ Symbol.for("react.fragment"), it = /* @__PURE__ */ Symbol.for("react.strict_mode"), Se = /* @__PURE__ */ Symbol.for("react.profiler"), Fe = /* @__PURE__ */ Symbol.for("react.consumer"), Rl = /* @__PURE__ */ Symbol.for("react.context"), p = /* @__PURE__ */ Symbol.for("react.forward_ref"), Z = /* @__PURE__ */ Symbol.for("react.suspense"), x = /* @__PURE__ */ Symbol.for("react.suspense_list"), sl = /* @__PURE__ */ Symbol.for("react.memo"), cl = /* @__PURE__ */ Symbol.for("react.lazy"), Rt = /* @__PURE__ */ Symbol.for("react.activity"), ee = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Ie = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), m = /* @__PURE__ */ Symbol.for("react.view_transition"), N = /* @__PURE__ */ Symbol.for("react.recoverable"), H = Symbol.iterator;
  function R(l) {
    return l === null || typeof l != "object" ? null : (l = H && l[H] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var P = /* @__PURE__ */ Symbol.for("react.client.reference");
  function tl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === P ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Nt:
        return "Fragment";
      case Se:
        return "Profiler";
      case it:
        return "StrictMode";
      case Z:
        return "Suspense";
      case x:
        return "SuspenseList";
      case Rt:
        return "Activity";
      case m:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case zt:
          return "Portal";
        case Rl:
          return l.displayName || "Context";
        case Fe:
          return (l._context.displayName || "Context") + ".Consumer";
        case p:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case sl:
          return t = l.displayName || null, t !== null ? t : tl(l.type) || "Memo";
        case cl:
          t = l._payload, l = l._init;
          try {
            return tl(l(t));
          } catch {
          }
      }
    return null;
  }
  var ul = Array.isArray, D = L.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = Y.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Xc = [], Oa = -1;
  function Vt(l) {
    return { current: l };
  }
  function xl(l) {
    0 > Oa || (l.current = Xc[Oa], Xc[Oa] = null, Oa--);
  }
  function yl(l, t) {
    Oa++, Xc[Oa] = l.current, l.current = t;
  }
  var Lt = Vt(null), hu = Vt(null), be = Vt(null), mn = Vt(null);
  function sn(l, t) {
    switch (yl(be, t), yl(hu, l), yl(Lt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? r0(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = r0(t), l = m0(t, l);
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
    xl(Lt), yl(Lt, l);
  }
  function _a() {
    xl(Lt), xl(hu), xl(be);
  }
  function Qc(l) {
    var t = l.memoizedState;
    t !== null && (su._currentValue = t.memoizedState, yl(mn, l)), t = Lt.current;
    var e = m0(t, l.type);
    t !== e && (yl(hu, l), yl(Lt, e));
  }
  function vn(l) {
    hu.current === l && (xl(Lt), xl(hu)), mn.current === l && (xl(mn), su._currentValue = ae);
  }
  var Vc, Co;
  function Te(l) {
    if (Vc === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Vc = t && t[1] || "", Co = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Vc + l + Co;
  }
  var Lc = !1;
  function Kc(l, t) {
    if (!l || Lc) return "";
    Lc = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var T = function() {
                throw Error();
              };
              if (Object.defineProperty(T.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(T, []);
                } catch (O) {
                  var s = O;
                }
                Reflect.construct(l, [], T);
              } else {
                try {
                  T.call();
                } catch (O) {
                  s = O;
                }
                T = !1;
                try {
                  var g = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), T = !0, new l();
                } finally {
                  T && (g !== void 0 ? Object.defineProperty(l.prototype, "props", g) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                s = O;
              }
              (T = l()) && typeof T.catch == "function" && T.catch(function() {
              });
            }
          } catch (O) {
            if (O && s && typeof O.stack == "string")
              return [O.stack, s.stack];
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
        var o = c.split(`
`), d = f.split(`
`);
        for (u = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < d.length && !d[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === o.length || u === d.length)
          for (a = o.length - 1, u = d.length - 1; 1 <= a && 0 <= u && o[a] !== d[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (o[a] !== d[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || o[a] !== d[u]) {
                  var E = `
` + o[a].replace(" at new ", " at ");
                  return l.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", l.displayName)), E;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Lc = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? Te(e) : "";
  }
  function r1(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Te(l.type);
      case 16:
        return Te("Lazy");
      case 13:
        return l.child !== t && t !== null ? Te("Suspense Fallback") : Te("Suspense");
      case 19:
        return Te("SuspenseList");
      case 0:
      case 15:
        return Kc(l.type, !1);
      case 11:
        return Kc(l.type.render, !1);
      case 1:
        return Kc(l.type, !0);
      case 31:
        return Te("Activity");
      case 30:
        return Te("ViewTransition");
      default:
        return "";
    }
  }
  function Ho(l) {
    try {
      var t = "", e = null;
      do
        t += r1(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Jc = Object.prototype.hasOwnProperty, wc = z.unstable_scheduleCallback, kc = z.unstable_cancelCallback, m1 = z.unstable_shouldYield, s1 = z.unstable_requestPaint, ot = z.unstable_now, v1 = z.unstable_getCurrentPriorityLevel, Ro = z.unstable_ImmediatePriority, qo = z.unstable_UserBlockingPriority, dn = z.unstable_NormalPriority, d1 = z.unstable_LowPriority, Yo = z.unstable_IdlePriority, h1 = z.log, y1 = z.unstable_setDisableYieldValue, yu = null, rt = null;
  function ze(l) {
    if (typeof h1 == "function" && y1(l), rt && typeof rt.setStrictMode == "function")
      try {
        rt.setStrictMode(yu, l);
      } catch {
      }
  }
  var mt = Math.clz32 ? Math.clz32 : S1, g1 = Math.log, E1 = Math.LN2;
  function S1(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (g1(l) / E1 | 0) | 0;
  }
  var hn = 256, yn = 262144, gn = 4194304;
  function Pe(l) {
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
  function En(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, c = l.pingedLanes;
    l = l.warmLanes;
    var f = a & 134217727;
    return f !== 0 ? (a = f & ~n, a !== 0 ? u = Pe(a) : (c &= f, c !== 0 ? u = Pe(c) : e || (e = f & ~l, e !== 0 && (u = Pe(e))))) : (f = a & ~n, f !== 0 ? u = Pe(f) : c !== 0 ? u = Pe(c) : e || (e = a & ~l, e !== 0 && (u = Pe(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function gu(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Bo(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - mt(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function b1(l, t) {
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
  function Go() {
    var l = gn;
    return gn <<= 1, (gn & 62914560) === 0 && (gn = 4194304), l;
  }
  function Wc(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function Eu(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function T1(l, t, e, a, u, n) {
    var c = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var f = l.entanglements, o = l.expirationTimes, d = l.hiddenUpdates;
    for (e = c & ~e; 0 < e; ) {
      var E = 31 - mt(e), T = 1 << E;
      f[E] = 0, o[E] = -1;
      var s = d[E];
      if (s !== null)
        for (d[E] = null, E = 0; E < s.length; E++) {
          var g = s[E];
          g !== null && (g.lane &= -536870913);
        }
      e &= ~T;
    }
    a !== 0 && Zo(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(c & ~t));
  }
  function Zo(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - mt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function xo(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - mt(e), u = 1 << a;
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
  function Fc(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Xo() {
    var l = j.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : k0(l.type));
  }
  function Qo(l, t) {
    var e = j.p;
    try {
      return j.p = l, t();
    } finally {
      j.p = e;
    }
  }
  var ue = Math.random().toString(36).slice(2), jl = "__reactFiber$" + ue, Pl = "__reactProps$" + ue, pa = "__reactContainer$" + ue, Vo = "__reactEvents$" + ue, z1 = "__reactListeners$" + ue, N1 = "__reactHandles$" + ue, Lo = "__reactResources$" + ue, Su = "__reactMarker$" + ue, Sn = "__reactLoad$" + ue;
  function bn(l) {
    delete l[jl], delete l[Pl], delete l[z1], delete l[N1];
  }
  function la(l) {
    var t;
    if (t = l[jl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[pa] || e[jl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = M0(l); l !== null; ) {
            if (e = l[jl]) return e;
            l = M0(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function Aa(l) {
    if (l = l[jl] || l[pa]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function bu(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(h(33));
  }
  function Ma(l) {
    var t = l[Lo];
    return t || (t = l[Lo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ql(l) {
    l[Su] = !0;
  }
  function Ko(l) {
    l[Sn] = void 0;
  }
  var Jo = /* @__PURE__ */ new Set(), wo = {};
  function ta(l, t) {
    Ua(l, t), Ua(l + "Capture", t);
  }
  function Ua(l, t) {
    for (wo[l] = t, l = 0; l < t.length; l++)
      Jo.add(t[l]);
  }
  var O1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ko = {}, Wo = {};
  function _1(l) {
    return Jc.call(Wo, l) ? !0 : Jc.call(ko, l) ? !1 : O1.test(l) ? Wo[l] = !0 : (ko[l] = !0, !1);
  }
  var el = !1;
  function $o() {
    var l = el;
    return el = !1, l;
  }
  function Tn(l, t, e) {
    if (_1(t))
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
  function zn(l, t, e) {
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
  function st(l) {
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
  function Fo(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function p1(l, t, e) {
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
  function Ic(l) {
    if (!l._valueTracker) {
      var t = Fo(l) ? "checked" : "value";
      l._valueTracker = p1(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function Io(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), a = "";
    return l && (a = Fo(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), !0) : !1;
  }
  var A1 = /[\n"\\]/g;
  function Ot(l) {
    return l.replace(
      A1,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Pc(l, t, e, a, u, n, c, f) {
    l.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.type = c : l.removeAttribute("type"), t != null ? c === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + st(t)) : l.value !== "" + st(t) && (l.value = "" + st(t)) : c !== "submit" && c !== "reset" || l.removeAttribute("value"), t != null ? c === "number" && l.value == t ? lf(l, st(l.value)) : lf(l, st(t)) : e != null ? lf(l, st(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.name = "" + st(f) : l.removeAttribute("name");
  }
  function Po(l, t, e, a, u, n, c, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Ic(l);
        return;
      }
      e = e != null ? "" + st(e) : "", t = t != null ? "" + st(t) : e, f || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = f ? l.checked : !!a, l.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (l.name = c), Ic(l);
  }
  function lf(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Da(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + st(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          l[u].selected = !0, a && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function lr(l, t, e) {
    if (t != null && (t = "" + st(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + st(e) : "";
  }
  function tr(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(h(92));
        if (ul(a)) {
          if (1 < a.length) throw Error(h(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = st(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), Ic(l);
  }
  function Ca(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var M1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function er(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || M1.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function ar(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(h(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", el = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (er(l, u, a), el = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && er(l, n, t[n]);
  }
  function tf(l) {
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
  var U1 = /* @__PURE__ */ new Map([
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
  function Nn(l) {
    return D1.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Kt() {
  }
  var ef = null;
  function af(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Ha = null, Ra = null;
  function ur(l) {
    var t = Aa(l);
    if (t && (l = t.stateNode)) {
      var e = l[Pl] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (Pc(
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
              'input[name="' + Ot(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[Pl] || null;
                if (!u) throw Error(h(90));
                Pc(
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
              a = e[t], a.form === l.form && Io(a);
          }
          break l;
        case "textarea":
          lr(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && Da(l, !!e.multiple, t, !1);
      }
    }
  }
  var uf = !1;
  function nr(l, t, e) {
    if (uf) return l(t, e);
    uf = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (uf = !1, (Ha !== null || Ra !== null) && (Nc(), Ha && (t = Ha, l = Ra, Ra = Ha = null, ur(t), l)))
        for (t = 0; t < l.length; t++) ur(l[t]);
    }
  }
  function Tu(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[Pl] || null;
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
        h(231, t, typeof e)
      );
    return e;
  }
  var ce = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), nf = !1;
  if (ce)
    try {
      var zu = {};
      Object.defineProperty(zu, "passive", {
        get: function() {
          nf = !0;
        }
      }), window.addEventListener("test", zu, zu), window.removeEventListener("test", zu, zu);
    } catch {
      nf = !1;
    }
  var Ne = null, cf = null, On = null;
  function cr() {
    if (On) return On;
    var l, t = cf, e = t.length, a, u = "value" in Ne ? Ne.value : Ne.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var c = e - l;
    for (a = 1; a <= c && t[e - a] === u[n - a]; a++) ;
    return On = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function _n(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function pn() {
    return !0;
  }
  function fr() {
    return !1;
  }
  function kl(l) {
    function t(e, a, u, n, c) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = c, this.currentTarget = null;
      for (var f in l)
        l.hasOwnProperty(f) && (e = l[f], this[f] = e ? e(n) : n[f]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? pn : fr, this.isPropagationStopped = fr, this;
    }
    return J(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = pn);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = pn);
      },
      persist: function() {
      },
      isPersistent: pn
    }), t;
  }
  var Oe = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, An = kl(Oe), Nu = J({}, Oe, { view: 0, detail: 0 }), C1 = kl(Nu), ff, of, Ou, Mn = J({}, Nu, {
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
    getModifierState: mf,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Ou && (Ou && l.type === "mousemove" ? (ff = l.screenX - Ou.screenX, of = l.screenY - Ou.screenY) : of = ff = 0, Ou = l), ff);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : of;
    }
  }), ir = kl(Mn), H1 = J({}, Mn, { dataTransfer: 0 }), R1 = kl(H1), q1 = J({}, Nu, { relatedTarget: 0 }), rf = kl(q1), Y1 = J({}, Oe, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), B1 = kl(Y1), G1 = J({}, Oe, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Z1 = kl(G1), x1 = J({}, Oe, { data: 0 }), or = kl(x1), j1 = {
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
  }, X1 = {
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
  }, Q1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function V1(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Q1[l]) ? !!t[l] : !1;
  }
  function mf() {
    return V1;
  }
  var L1 = J({}, Nu, {
    key: function(l) {
      if (l.key) {
        var t = j1[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = _n(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? X1[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: mf,
    charCode: function(l) {
      return l.type === "keypress" ? _n(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? _n(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), K1 = kl(L1), J1 = J({}, Mn, {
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
  }), rr = kl(J1), w1 = J({}, Oe, { submitter: 0 }), k1 = kl(w1), W1 = J({}, Nu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: mf
  }), $1 = kl(W1), F1 = J({}, Oe, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), I1 = kl(F1), P1 = J({}, Mn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), lv = kl(P1), tv = J({}, Oe, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ev = kl(tv), av = [9, 13, 27, 32], sf = ce && "CompositionEvent" in window, _u = null;
  ce && "documentMode" in document && (_u = document.documentMode);
  var uv = ce && "TextEvent" in window && !_u, mr = ce && (!sf || _u && 8 < _u && 11 >= _u), sr = " ", vr = !1;
  function dr(l, t) {
    switch (l) {
      case "keyup":
        return av.indexOf(t.keyCode) !== -1;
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
  function hr(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var qa = !1;
  function nv(l, t) {
    switch (l) {
      case "compositionend":
        return hr(t);
      case "keypress":
        return t.which !== 32 ? null : (vr = !0, sr);
      case "textInput":
        return l = t.data, l === sr && vr ? null : l;
      default:
        return null;
    }
  }
  function cv(l, t) {
    if (qa)
      return l === "compositionend" || !sf && dr(l, t) ? (l = cr(), On = cf = Ne = null, qa = !1, l) : null;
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
        return mr && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var fv = {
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
  function yr(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!fv[l.type] : t === "textarea";
  }
  function gr(l, t, e, a) {
    Ha ? Ra ? Ra.push(a) : Ra = [a] : Ha = a, t = Uc(t, "onChange"), 0 < t.length && (e = new An(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var pu = null, Au = null;
  function iv(l) {
    u0(l, 0);
  }
  function Un(l) {
    var t = bu(l);
    if (Io(t)) return l;
  }
  function Er(l, t) {
    if (l === "change") return t;
  }
  var Sr = !1;
  if (ce) {
    var vf;
    if (ce) {
      var df = "oninput" in document;
      if (!df) {
        var br = document.createElement("div");
        br.setAttribute("oninput", "return;"), df = typeof br.oninput == "function";
      }
      vf = df;
    } else vf = !1;
    Sr = vf && (!document.documentMode || 9 < document.documentMode);
  }
  function Tr() {
    pu && (pu.detachEvent("onpropertychange", zr), Au = pu = null);
  }
  function zr(l) {
    if (l.propertyName === "value" && Un(Au)) {
      var t = [];
      gr(
        t,
        Au,
        l,
        af(l)
      ), nr(iv, t);
    }
  }
  function ov(l, t, e) {
    l === "focusin" ? (Tr(), pu = t, Au = e, pu.attachEvent("onpropertychange", zr)) : l === "focusout" && Tr();
  }
  function rv(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Un(Au);
  }
  function mv(l, t) {
    if (l === "click") return Un(t);
  }
  function sv(l, t) {
    if (l === "input" || l === "change")
      return Un(t);
  }
  function vv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var vt = typeof Object.is == "function" ? Object.is : vv;
  function Mu(l, t) {
    if (vt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Jc.call(t, u) || !vt(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function hf(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function Nr(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Or(l, t) {
    var e = Nr(l);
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
      e = Nr(e);
    }
  }
  function _r(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? _r(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function pr(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = hf(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = hf(l.document);
    }
    return t;
  }
  function yf(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var dv = ce && "documentMode" in document && 11 >= document.documentMode, Ya = null, gf = null, Uu = null, Ef = !1;
  function Ar(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    Ef || Ya == null || Ya !== hf(a) || (a = Ya, "selectionStart" in a && yf(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Uu && Mu(Uu, a) || (Uu = a, a = Uc(gf, "onSelect"), 0 < a.length && (t = new An(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = Ya)));
  }
  function ea(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Ba = {
    animationend: ea("Animation", "AnimationEnd"),
    animationiteration: ea("Animation", "AnimationIteration"),
    animationstart: ea("Animation", "AnimationStart"),
    transitionrun: ea("Transition", "TransitionRun"),
    transitionstart: ea("Transition", "TransitionStart"),
    transitioncancel: ea("Transition", "TransitionCancel"),
    transitionend: ea("Transition", "TransitionEnd")
  }, Sf = {}, Mr = {};
  ce && (Mr = document.createElement("div").style, "AnimationEvent" in window || (delete Ba.animationend.animation, delete Ba.animationiteration.animation, delete Ba.animationstart.animation), "TransitionEvent" in window || delete Ba.transitionend.transition);
  function aa(l) {
    if (Sf[l]) return Sf[l];
    if (!Ba[l]) return l;
    var t = Ba[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in Mr)
        return Sf[l] = t[e];
    return l;
  }
  var Ur = aa("animationend"), Dr = aa("animationiteration"), Cr = aa("animationstart"), hv = aa("transitionrun"), yv = aa("transitionstart"), gv = aa("transitioncancel"), Hr = aa("transitionend"), Rr = /* @__PURE__ */ new Map(), bf = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  bf.push("scrollEnd");
  function qt(l, t) {
    Rr.set(l, t), ta(t, [l]);
  }
  var Ev = 0;
  function fe(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Zt.identifierPrefix;
    var e = Ev++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function qr(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = eu;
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
    return l = qr(l), t = qr(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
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
  }, _t = [], Ga = 0, Tf = 0;
  function Cn() {
    for (var l = Ga, t = Tf = Ga = 0; t < l; ) {
      var e = _t[t];
      _t[t++] = null;
      var a = _t[t];
      _t[t++] = null;
      var u = _t[t];
      _t[t++] = null;
      var n = _t[t];
      if (_t[t++] = null, a !== null && u !== null) {
        var c = a.pending;
        c === null ? u.next = u : (u.next = c.next, c.next = u), a.pending = u;
      }
      n !== 0 && Yr(e, u, n);
    }
  }
  function Hn(l, t, e, a) {
    _t[Ga++] = l, _t[Ga++] = t, _t[Ga++] = e, _t[Ga++] = a, Tf |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function zf(l, t, e, a) {
    return Hn(l, t, e, a), Rn(l);
  }
  function ua(l, t) {
    return Hn(l, null, null, t), Rn(l);
  }
  function Yr(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - mt(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Rn(l) {
    if (50 < Fu)
      throw Fu = 0, zc = null, Error(h(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Za = {};
  function Sv(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function lt(l, t, e, a) {
    return new Sv(l, t, e, a);
  }
  function Nf(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function oe(l, t) {
    var e = l.alternate;
    return e === null ? (e = lt(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function Br(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function qn(l, t, e, a, u, n) {
    var c = 0;
    if (a = l, typeof a == "function") Nf(a) && (c = 1);
    else if (typeof a == "string")
      c = wd(
        l,
        e,
        Lt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Rt:
          return l = lt(31, e, t, u), l.elementType = Rt, l.lanes = n, l;
        case Nt:
          return na(e.children, u, n, t);
        case it:
          c = 8, u |= 24;
          break;
        case Se:
          return l = lt(12, e, t, u | 2), l.elementType = Se, l.lanes = n, l;
        case Z:
          return l = lt(13, e, t, u), l.elementType = Z, l.lanes = n, l;
        case x:
          return l = lt(19, e, t, u), l.elementType = x, l.lanes = n, l;
        case ee:
        case m:
          return l = u | 32, l = lt(30, e, t, l), l.elementType = m, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Rl:
                c = 10;
                break l;
              case Fe:
                c = 9;
                break l;
              case p:
                c = 11;
                break l;
              case sl:
                c = 14;
                break l;
              case cl:
                c = 16, a = null;
                break l;
            }
          c = 29, e = Error(
            h(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = lt(c, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function na(l, t, e, a) {
    return l = lt(7, l, a, t), l.lanes = e, l;
  }
  function Of(l, t, e) {
    return l = lt(6, l, null, t), l.lanes = e, l;
  }
  function Gr(l) {
    var t = lt(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function _f(l, t, e) {
    return t = lt(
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
  var Zr = /* @__PURE__ */ new WeakMap();
  function pt(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = Zr.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Ho(t)
      }, Zr.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Ho(t)
    };
  }
  var xa = [], ja = 0, Yn = null, Du = 0, At = [], Mt = 0, _e = null, Jt = 1, wt = "";
  function re(l, t) {
    xa[ja++] = Du, xa[ja++] = Yn, Yn = l, Du = t;
  }
  function xr(l, t, e) {
    At[Mt++] = Jt, At[Mt++] = wt, At[Mt++] = _e, _e = l;
    var a = Jt;
    l = wt;
    var u = 32 - mt(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - mt(t) + u;
    if (30 < n) {
      var c = u - u % 5;
      n = (a & (1 << c) - 1).toString(32), a >>= c, u -= c, Jt = 1 << 32 - mt(t) + u | e << u | a, wt = n + l;
    } else
      Jt = 1 << n | e << u | a, wt = l;
  }
  function Bn(l) {
    l.return !== null && (re(l, 1), xr(l, 1, 0));
  }
  function pf(l) {
    for (; l === Yn; )
      Yn = xa[--ja], xa[ja] = null, Du = xa[--ja], xa[ja] = null;
    for (; l === _e; )
      _e = At[--Mt], At[Mt] = null, wt = At[--Mt], At[Mt] = null, Jt = At[--Mt], At[Mt] = null;
  }
  function jr(l, t) {
    At[Mt++] = Jt, At[Mt++] = wt, At[Mt++] = _e, Jt = t.id, wt = t.overflow, _e = l;
  }
  var Yl = null, gl = null, K = !1, pe = null, Ut = !1, Af = Error(h(519));
  function Ae(l) {
    var t = Error(
      h(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Cu(pt(t, l)), Af;
  }
  function Xr(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[jl] = l, t[Pl] = a, e) {
      case "dialog":
        k("cancel", t), k("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        k("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Pu.length; e++)
          k(Pu[e], t);
        break;
      case "source":
        k("error", t);
        break;
      case "img":
      case "image":
      case "link":
        k("error", t), k("load", t);
        break;
      case "details":
        k("toggle", t);
        break;
      case "input":
        k("invalid", t), Po(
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
        k("invalid", t);
        break;
      case "textarea":
        k("invalid", t), tr(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || i0(t.textContent, e) ? (a.popover != null && (k("beforetoggle", t), k("toggle", t)), a.onScroll != null && k("scroll", t), a.onScrollEnd != null && k("scrollend", t), a.onClick != null && (t.onclick = Kt), t = !0) : t = !1, t || Ae(l, !0);
  }
  function Gn(l) {
    for (Yl = l.return; Yl; )
      switch (Yl.tag) {
        case 5:
        case 31:
        case 13:
          Ut = !1;
          return;
        case 27:
        case 3:
          Ut = !0;
          return;
        default:
          Yl = Yl.return;
      }
  }
  function Xa(l) {
    if (l !== Yl) return !1;
    if (!K) return Gn(l), K = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || ao(l.type, l.memoizedProps)), e = !e), e && gl && Ae(l), Gn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(h(317));
      gl = A0(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(h(317));
      gl = A0(l);
    } else
      t === 27 ? (t = gl, Ve(l.type) ? (l = so, so = null, gl = l) : gl = t) : gl = Yl ? Ct(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ca() {
    gl = Yl = null, K = !1;
  }
  function Mf() {
    var l = pe;
    return l !== null && (at === null ? at = l : at.push.apply(
      at,
      l
    ), pe = null), l;
  }
  function Cu(l) {
    pe === null ? pe = [l] : pe.push(l);
  }
  var Uf = Vt(null), fa = null, me = null;
  function Me(l, t, e) {
    yl(Uf, t._currentValue), t._currentValue = e;
  }
  function se(l) {
    l._currentValue = Uf.current, xl(Uf);
  }
  function Zn(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Df(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var c = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var f = n;
          n = u;
          for (var o = 0; o < t.length; o++)
            if (f.context === t[o]) {
              n.lanes |= e, f = n.alternate, f !== null && (f.lanes |= e), Zn(
                n.return,
                e,
                l
              ), a || (c = null);
              break l;
            }
          n = f.next;
        }
      } else if (u.tag === 18) {
        if (c = u.return, c === null) throw Error(h(341));
        c.lanes |= e, n = c.alternate, n !== null && (n.lanes |= e), Zn(c, e, l), c = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, c = u.alternate, c !== null && (c.lanes |= e), Zn(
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
  function ia(l, t, e, a) {
    l = null;
    for (var u = t, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var c = u.alternate;
        if (c === null) throw Error(h(387));
        if (c = c.memoizedProps, c !== null) {
          var f = u.type;
          vt(u.pendingProps.value, c.value) || (l !== null ? l.push(f) : l = [f]);
        }
      } else if (u === mn.current) {
        if (c = u.alternate, c === null) throw Error(h(387));
        c.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(su) : l = [su]);
      }
      u = u.return;
    }
    return l !== null && Df(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function xn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!vt(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function oa(l) {
    fa = l, me = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Xl(l) {
    return Qr(fa, l);
  }
  function jn(l, t) {
    return fa === null && oa(l), Qr(l, t);
  }
  function Qr(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, me === null) {
      if (l === null) throw Error(h(308));
      me = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else me = me.next = t;
    return e;
  }
  var bv = typeof AbortController < "u" ? AbortController : function() {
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
  }, Tv = z.unstable_scheduleCallback, zv = z.unstable_NormalPriority, pl = {
    $$typeof: Rl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Cf() {
    return {
      controller: new bv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Hu(l) {
    l.refCount--, l.refCount === 0 && Tv(zv, function() {
      l.controller.abort();
    });
  }
  function Vr(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Ru = null;
  function Nv(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var qu = null, Hf = 0, ra = 0, Qa = null;
  function Ov(l, t) {
    if (qu === null) {
      var e = qu = [];
      Hf = 0, ra = ki(), Qa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Hf++, t.then(Lr, Lr), t;
  }
  function Lr() {
    if (--Hf === 0 && (Ru = null, qu !== null)) {
      Qa !== null && (Qa.status = "fulfilled");
      var l = qu;
      qu = null, ra = 0, Qa = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function _v(l, t) {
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
  var Kr = D.S;
  D.S = function(l, t) {
    if (Gs = ot(), typeof t == "object" && t !== null && typeof t.then == "function" && Ov(l, t), Ru !== null)
      for (var e = cu; e !== null; )
        Vr(e, Ru), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = cu; a !== null; )
        Vr(a, e), a = a.next;
      if (ra !== 0) {
        a = Ru, a === null && (a = Ru = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    Kr !== null && Kr(l, t);
  };
  var ma = Vt(null);
  function Rf() {
    var l = ma.current;
    return l !== null ? l : vl.pooledCache;
  }
  function Xn(l, t) {
    t === null ? yl(ma, ma.current) : yl(ma, t.pool);
  }
  function Jr() {
    var l = Rf();
    return l === null ? null : { parent: pl._currentValue, pool: l };
  }
  var Va = Error(h(460)), qf = Error(h(474)), Qn = Error(h(542)), Vn = { then: function() {
  } };
  function wr(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function kr(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Kt, Kt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, $r(l), l === void 0 && !("reason" in t) ? Error(h(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Kt, Kt);
        else {
          if (l = vl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(h(482));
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
            throw l = t.reason, $r(l), l;
        }
        throw va = t, Va;
    }
  }
  function sa(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (va = e, Va) : e;
    }
  }
  var va = null;
  function Wr() {
    if (va === null) throw Error(h(459));
    var l = va;
    return va = null, l;
  }
  function $r(l) {
    if (l === Va || l === Qn)
      throw Error(h(483));
  }
  var La = null, Yu = 0;
  function Ln(l) {
    var t = Yu;
    return Yu += 1, La === null && (La = []), kr(La, l, t);
  }
  function Ue(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Kn(l, t) {
    throw t.$$typeof === al ? Error(h(525)) : (l = Object.prototype.toString.call(t), Error(
      h(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function Fr(l) {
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
    function o(v, r, y, S) {
      var A = y.type;
      return A === Nt ? (v = E(
        v,
        r,
        y.props.children,
        S,
        y.key
      ), Ue(v, y), v) : r !== null && (r.elementType === A || typeof A == "object" && A !== null && A.$$typeof === cl && sa(A) === r.type) ? (r = u(r, y.props), Ue(r, y), r.return = v, r) : (r = qn(
        y.type,
        y.key,
        y.props,
        null,
        v.mode,
        S
      ), Ue(r, y), r.return = v, r);
    }
    function d(v, r, y, S) {
      return r === null || r.tag !== 4 || r.stateNode.containerInfo !== y.containerInfo || r.stateNode.implementation !== y.implementation ? (r = _f(y, v.mode, S), r.return = v, r) : (r = u(r, y.children || []), r.return = v, r);
    }
    function E(v, r, y, S, A) {
      return r === null || r.tag !== 7 ? (r = na(
        y,
        v.mode,
        S,
        A
      ), r.return = v, r) : (r = u(r, y), r.return = v, r);
    }
    function T(v, r, y) {
      if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint")
        return r = Of(
          "" + r,
          v.mode,
          y
        ), r.return = v, r;
      if (typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case Qt:
            return y = qn(
              r.type,
              r.key,
              r.props,
              null,
              v.mode,
              y
            ), Ue(y, r), y.return = v, y;
          case zt:
            return r = _f(
              r,
              v.mode,
              y
            ), r.return = v, r;
          case cl:
            return r = sa(r), T(v, r, y);
        }
        if (ul(r) || R(r))
          return r = na(
            r,
            v.mode,
            y,
            null
          ), r.return = v, r;
        if (typeof r.then == "function")
          return T(v, Ln(r), y);
        if (r.$$typeof === Rl)
          return T(
            v,
            jn(v, r),
            y
          );
        Kn(v, r);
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
            return y.key === A ? o(v, r, y, S) : null;
          case zt:
            return y.key === A ? d(v, r, y, S) : null;
          case cl:
            return y = sa(y), s(v, r, y, S);
        }
        if (ul(y) || R(y))
          return A !== null ? null : E(v, r, y, S, null);
        if (typeof y.then == "function")
          return s(
            v,
            r,
            Ln(y),
            S
          );
        if (y.$$typeof === Rl)
          return s(
            v,
            r,
            jn(v, y),
            S
          );
        Kn(v, y);
      }
      return null;
    }
    function g(v, r, y, S, A) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return v = v.get(y) || null, f(r, v, "" + S, A);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Qt:
            return v = v.get(
              S.key === null ? y : S.key
            ) || null, o(r, v, S, A);
          case zt:
            return v = v.get(
              S.key === null ? y : S.key
            ) || null, d(r, v, S, A);
          case cl:
            return S = sa(S), g(
              v,
              r,
              y,
              S,
              A
            );
        }
        if (ul(S) || R(S))
          return v = v.get(y) || null, E(r, v, S, A, null);
        if (typeof S.then == "function")
          return g(
            v,
            r,
            y,
            Ln(S),
            A
          );
        if (S.$$typeof === Rl)
          return g(
            v,
            r,
            y,
            jn(r, S),
            A
          );
        Kn(r, S);
      }
      return null;
    }
    function O(v, r, y, S) {
      for (var A = null, $ = null, C = r, q = r = 0, Ul = null; C !== null && q < y.length; q++) {
        C.index > q ? (Ul = C, C = null) : Ul = C.sibling;
        var F = s(
          v,
          C,
          y[q],
          S
        );
        if (F === null) {
          C === null && (C = Ul);
          break;
        }
        l && C && F.alternate === null && t(v, C), r = n(F, r, q), $ === null ? A = F : $.sibling = F, $ = F, C = Ul;
      }
      if (q === y.length)
        return e(v, C), K && re(v, q), A;
      if (C === null) {
        for (; q < y.length; q++)
          C = T(v, y[q], S), C !== null && (r = n(
            C,
            r,
            q
          ), $ === null ? A = C : $.sibling = C, $ = C);
        return K && re(v, q), A;
      }
      for (C = a(C); q < y.length; q++)
        Ul = g(
          C,
          v,
          q,
          y[q],
          S
        ), Ul !== null && (l && (F = Ul.alternate, F !== null && C.delete(F.key === null ? q : F.key)), r = n(
          Ul,
          r,
          q
        ), $ === null ? A = Ul : $.sibling = Ul, $ = Ul);
      return l && C.forEach(function(ke) {
        return t(v, ke);
      }), K && re(v, q), A;
    }
    function M(v, r, y, S) {
      if (y == null) throw Error(h(151));
      for (var A = null, $ = null, C = r, q = r = 0, Ul = null, F = y.next(); C !== null && !F.done; q++, F = y.next()) {
        C.index > q ? (Ul = C, C = null) : Ul = C.sibling;
        var ke = s(v, C, F.value, S);
        if (ke === null) {
          C === null && (C = Ul);
          break;
        }
        l && C && ke.alternate === null && t(v, C), r = n(ke, r, q), $ === null ? A = ke : $.sibling = ke, $ = ke, C = Ul;
      }
      if (F.done)
        return e(v, C), K && re(v, q), A;
      if (C === null) {
        for (; !F.done; q++, F = y.next())
          F = T(v, F.value, S), F !== null && (r = n(F, r, q), $ === null ? A = F : $.sibling = F, $ = F);
        return K && re(v, q), A;
      }
      for (C = a(C); !F.done; q++, F = y.next())
        F = g(C, v, q, F.value, S), F !== null && (l && (Ul = F.alternate, Ul !== null && C.delete(
          Ul.key === null ? q : Ul.key
        )), r = n(F, r, q), $ === null ? A = F : $.sibling = F, $ = F);
      return l && C.forEach(function(nh) {
        return t(v, nh);
      }), K && re(v, q), A;
    }
    function V(v, r, y, S) {
      if (typeof y == "object" && y !== null && y.type === Nt && y.key === null && y.props.ref === void 0 && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Qt:
            l: {
              for (var A = y.key; r !== null; ) {
                if (r.key === A) {
                  if (A = y.type, A === Nt) {
                    if (r.tag === 7) {
                      e(
                        v,
                        r.sibling
                      ), S = u(
                        r,
                        y.props.children
                      ), Ue(S, y), S.return = v, v = S;
                      break l;
                    }
                  } else if (r.elementType === A || typeof A == "object" && A !== null && A.$$typeof === cl && sa(A) === r.type) {
                    e(
                      v,
                      r.sibling
                    ), S = u(r, y.props), Ue(S, y), S.return = v, v = S;
                    break l;
                  }
                  e(v, r);
                  break;
                } else t(v, r);
                r = r.sibling;
              }
              y.type === Nt ? (S = na(
                y.props.children,
                v.mode,
                S,
                y.key
              ), Ue(S, y), S.return = v, v = S) : (S = qn(
                y.type,
                y.key,
                y.props,
                null,
                v.mode,
                S
              ), Ue(S, y), S.return = v, v = S);
            }
            return c(v);
          case zt:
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
              S = _f(y, v.mode, S), S.return = v, v = S;
            }
            return c(v);
          case cl:
            return y = sa(y), V(
              v,
              r,
              y,
              S
            );
        }
        if (ul(y))
          return O(
            v,
            r,
            y,
            S
          );
        if (R(y)) {
          if (A = R(y), typeof A != "function") throw Error(h(150));
          return y = A.call(y), M(
            v,
            r,
            y,
            S
          );
        }
        if (typeof y.then == "function")
          return V(
            v,
            r,
            Ln(y),
            S
          );
        if (y.$$typeof === Rl)
          return V(
            v,
            r,
            jn(v, y),
            S
          );
        Kn(v, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, r !== null && r.tag === 6 ? (e(v, r.sibling), S = u(r, y), S.return = v, v = S) : (e(v, r), S = Of(y, v.mode, S), S.return = v, v = S), c(v)) : e(v, r);
    }
    return function(v, r, y, S) {
      try {
        Yu = 0;
        var A = V(
          v,
          r,
          y,
          S
        );
        return La = null, A;
      } catch (C) {
        if (C === Va || C === Qn) throw C;
        var $ = lt(29, C, null, v.mode);
        return $.lanes = S, $.return = v, $;
      }
    };
  }
  var da = Fr(!0), Ir = Fr(!1), De = !1;
  function Yf(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Bf(l, t) {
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
    if (a = a.shared, (nl & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Rn(l), Yr(l, null, e), t;
    }
    return Hn(l, a, t, e), Rn(l);
  }
  function Bu(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, xo(l, e);
    }
  }
  function Gf(l, t) {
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
  var Zf = !1;
  function Gu() {
    if (Zf) {
      var l = Qa;
      if (l !== null) throw l;
    }
  }
  function Zu(l, t, e, a) {
    Zf = !1;
    var u = l.updateQueue;
    De = !1;
    var n = u.firstBaseUpdate, c = u.lastBaseUpdate, f = u.shared.pending;
    if (f !== null) {
      u.shared.pending = null;
      var o = f, d = o.next;
      o.next = null, c === null ? n = d : c.next = d, c = o;
      var E = l.alternate;
      E !== null && (E = E.updateQueue, f = E.lastBaseUpdate, f !== c && (f === null ? E.firstBaseUpdate = d : f.next = d, E.lastBaseUpdate = o));
    }
    if (n !== null) {
      var T = u.baseState;
      c = 0, E = d = o = null, f = n;
      do {
        var s = f.lane & -536870913, g = s !== f.lane;
        if (g ? (W & s) === s : (a & s) === s) {
          s !== 0 && s === ra && (Zf = !0), E !== null && (E = E.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          l: {
            var O = l, M = f;
            s = t;
            var V = e;
            switch (M.tag) {
              case 1:
                if (O = M.payload, typeof O == "function") {
                  T = O.call(V, T, s);
                  break l;
                }
                T = O;
                break l;
              case 3:
                O.flags = O.flags & -65537 | 128;
              case 0:
                if (O = M.payload, s = typeof O == "function" ? O.call(V, T, s) : O, s == null) break l;
                T = J({}, T, s);
                break l;
              case 2:
                De = !0;
            }
          }
          s = f.callback, s !== null && (l.flags |= 64, g && (l.flags |= 8192), g = u.callbacks, g === null ? u.callbacks = [s] : g.push(s));
        } else
          g = {
            lane: s,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, E === null ? (d = E = g, o = T) : E = E.next = g, c |= s;
        if (f = f.next, f === null) {
          if (f = u.shared.pending, f === null)
            break;
          g = f, f = g.next, g.next = null, u.lastBaseUpdate = g, u.shared.pending = null;
        }
      } while (!0);
      E === null && (o = T), u.baseState = o, u.firstBaseUpdate = d, u.lastBaseUpdate = E, n === null && (u.shared.lanes = 0), xe |= c, l.lanes = c, l.memoizedState = T;
    }
  }
  function Pr(l, t) {
    if (typeof l != "function")
      throw Error(h(191, l));
    l.call(t);
  }
  function lm(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        Pr(e[l], t);
  }
  var Re = Vt(null), Jn = Vt(0);
  function tm(l, t) {
    l = ge, yl(Jn, l), yl(Re, t), ge = l | t.baseLanes;
  }
  function xf() {
    yl(Jn, ge), yl(Re, Re.current);
  }
  function jf() {
    ge = Jn.current, xl(Re), xl(Jn);
  }
  var Ql = Vt(null), wl = null;
  function qe(l) {
    var t = l.alternate;
    yl(Vl, Vl.current & 1), yl(Ql, l), wl === null && (t === null || Re.current !== null || t.memoizedState !== null) && (wl = l);
  }
  function Xf(l) {
    yl(Vl, Vl.current), yl(Ql, l), wl === null && (wl = l);
  }
  function em(l) {
    l.tag === 22 ? (yl(Vl, Vl.current), yl(Ql, l), wl === null && (wl = l)) : Ye();
  }
  function Ye() {
    yl(Vl, Vl.current), yl(Ql, Ql.current);
  }
  function dt(l) {
    xl(Ql), wl === l && (wl = null), xl(Vl);
  }
  var Vl = Vt(0);
  function xu(l, t) {
    yl(Ql, Ql.current), yl(Vl, t);
  }
  function Qf(l) {
    xl(Vl), xl(Ql), wl === l && (wl = null);
  }
  function wn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || ro(e) || mo(e)))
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
  var ve = 0, Q = null, ml = null, Al = null, kn = !1, Ka = !1, ha = !1, Wn = 0, ju = 0, Ja = null, pv = 0;
  function zl() {
    throw Error(h(321));
  }
  function Vf(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!vt(l[e], t[e])) return !1;
    return !0;
  }
  function Lf(l, t, e, a, u, n) {
    return ve = n, Q = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = l === null || l.memoizedState === null ? xm : jm, ha = !1, n = e(a, u), ha = !1, Ka && (n = um(
      t,
      e,
      a,
      u
    )), am(l), n;
  }
  function am(l) {
    D.H = ec;
    var t = ml !== null && ml.next !== null;
    if (ve = 0, Al = ml = Q = null, kn = !1, ju = 0, Ja = null, t) throw Error(h(300));
    l === null || Ml || (l = l.dependencies, l !== null && xn(l) && (Ml = !0));
  }
  function um(l, t, e, a) {
    Q = l;
    var u = 0;
    do {
      if (Ka && (Ja = null), ju = 0, Ka = !1, 25 <= u) throw Error(h(301));
      if (u += 1, Al = ml = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      D.H = qv, n = t(e, a);
    } while (Ka);
    return n;
  }
  function Av() {
    var l = D.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Xu(t) : t, l = l.useState()[0], (ml !== null ? ml.memoizedState : null) !== l && (Q.flags |= 1024), t;
  }
  function Kf() {
    var l = Wn !== 0;
    return Wn = 0, l;
  }
  function Jf(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function wf(l) {
    if (kn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      kn = !1;
    }
    ve = 0, Al = ml = Q = null, Ka = !1, ju = Wn = 0, Ja = null;
  }
  function Wl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Al === null ? Q.memoizedState = Al = l : Al = Al.next = l, Al;
  }
  function Ol() {
    if (ml === null) {
      var l = Q.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = ml.next;
    var t = Al === null ? Q.memoizedState : Al.next;
    if (t !== null)
      Al = t, ml = l;
    else {
      if (l === null)
        throw Q.alternate === null ? Error(h(467)) : Error(h(310));
      ml = l, l = {
        memoizedState: ml.memoizedState,
        baseState: ml.baseState,
        baseQueue: ml.baseQueue,
        queue: ml.queue,
        next: null
      }, Al === null ? Q.memoizedState = Al = l : Al = Al.next = l;
    }
    return Al;
  }
  function $n() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Xu(l) {
    var t = ju;
    return ju += 1, Ja === null && (Ja = []), l = kr(Ja, l, t), t = Q, (Al === null ? t.memoizedState : Al.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? xm : jm), l;
  }
  function Fn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Xu(l);
      if (l.$$typeof === N) return;
      if (l.$$typeof === Rl) return Xl(l);
    }
    throw Error(h(438, String(l)));
  }
  function kf(l) {
    var t = null, e = Q.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = Q.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = $n(), Q.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = Ie;
    return t.index++, e;
  }
  function de(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function In(l) {
    var t = Ol();
    return Wf(t, ml, l);
  }
  function Wf(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(h(311));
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
      var f = c = null, o = null, d = t, E = !1;
      do {
        var T = d.lane & -536870913;
        if (T !== d.lane ? (W & T) === T : (ve & T) === T) {
          var s = d.revertLane;
          if (s === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: d.action,
              hasEagerState: d.hasEagerState,
              eagerState: d.eagerState,
              next: null
            }), T === ra && (E = !0);
          else if ((ve & s) === s) {
            d = d.next, s === ra && (E = !0);
            continue;
          } else
            T = {
              lane: 0,
              revertLane: d.revertLane,
              gesture: null,
              action: d.action,
              hasEagerState: d.hasEagerState,
              eagerState: d.eagerState,
              next: null
            }, o === null ? (f = o = T, c = n) : o = o.next = T, Q.lanes |= s, xe |= s;
          T = d.action, ha && e(n, T), n = d.hasEagerState ? d.eagerState : e(n, T);
        } else
          s = {
            lane: T,
            revertLane: d.revertLane,
            gesture: d.gesture,
            action: d.action,
            hasEagerState: d.hasEagerState,
            eagerState: d.eagerState,
            next: null
          }, o === null ? (f = o = s, c = n) : o = o.next = s, Q.lanes |= T, xe |= T;
        d = d.next;
      } while (d !== null && d !== t);
      if (o === null ? c = n : o.next = f, !vt(n, l.memoizedState) && (Ml = !0, E && (e = Qa, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = c, l.baseQueue = o, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function $f(l) {
    var t = Ol(), e = t.queue;
    if (e === null) throw Error(h(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var c = u = u.next;
      do
        n = l(n, c.action), c = c.next;
      while (c !== u);
      vt(n, t.memoizedState) || (Ml = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function nm(l, t, e) {
    var a = Q, u = Ol(), n = K;
    if (n) {
      if (e === void 0) throw Error(h(407));
      e = e();
    } else e = t();
    var c = !vt(
      (ml || u).memoizedState,
      e
    );
    if (c && (u.memoizedState = e, Ml = !0), u = u.queue, Pf(im.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || c || Al !== null && (Al.memoizedState.tag & 1) !== 0, wa(
      l ? 9 : 8,
      { destroy: void 0 },
      fm.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, vl === null) throw Error(h(349));
      n || (ve & 127) !== 0 || cm(a, t, e);
    }
    return e;
  }
  function cm(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = Q.updateQueue, t === null ? (t = $n(), Q.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function fm(l, t, e, a) {
    t.value = e, t.getSnapshot = a, om(t) && rm(l);
  }
  function im(l, t, e) {
    return e(function() {
      om(t) && rm(l);
    });
  }
  function om(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !vt(l, e);
    } catch {
      return !0;
    }
  }
  function rm(l) {
    var t = ua(l, 2);
    t !== null && ut(t, l, 2);
  }
  function Ff(l) {
    var t = Wl();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), ha) {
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
  function mm(l, t, e, a) {
    return l.baseState = e, Wf(
      l,
      ml,
      typeof a == "function" ? a : de
    );
  }
  function Mv(l, t, e, a, u) {
    if (tc(l)) throw Error(h(485));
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
      D.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, sm(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function sm(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = D.T, c = {};
      c.types = n !== null ? n.types : null, D.T = c;
      try {
        var f = e(u, a), o = D.S;
        o !== null && o(c, f), vm(l, t, f);
      } catch (d) {
        If(l, t, d);
      } finally {
        n !== null && c.types !== null && (n.types = c.types), D.T = n;
      }
    } else
      try {
        n = e(u, a), vm(l, t, n);
      } catch (d) {
        If(l, t, d);
      }
  }
  function vm(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        dm(l, t, a);
      },
      function(a) {
        return If(l, t, a);
      }
    ) : dm(l, t, e);
  }
  function dm(l, t, e) {
    t.status = "fulfilled", t.value = e, hm(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, sm(l, e)));
  }
  function If(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, hm(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function hm(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function ym(l, t) {
    return t;
  }
  function gm(l, t) {
    if (K) {
      var e = vl.formState;
      if (e !== null) {
        l: {
          var a = Q;
          if (K) {
            if (gl) {
              t: {
                for (var u = gl, n = Ut; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = Ct(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                gl = Ct(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            Ae(a);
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
      lastRenderedReducer: ym,
      lastRenderedState: t
    }, e.queue = a, e = Bm.bind(
      null,
      Q,
      a
    ), a.dispatch = e, a = Ff(!1), n = ui.bind(
      null,
      Q,
      !1,
      a.queue
    ), a = Wl(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = Mv.bind(
      null,
      Q,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function Em(l) {
    var t = Ol();
    return Sm(t, ml, l);
  }
  function Sm(l, t, e) {
    if (t = Wf(
      l,
      t,
      ym
    )[0], l = In(de)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Xu(t);
      } catch (c) {
        throw c === Va ? Qn : c;
      }
    else a = t;
    t = Ol();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (Q.flags |= 2048, wa(
      9,
      { destroy: void 0 },
      Uv.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function Uv(l, t) {
    l.action = t;
  }
  function bm(l) {
    var t = Ol(), e = ml;
    if (e !== null)
      return Sm(t, e, l);
    Ol(), t = t.memoizedState, e = Ol();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function wa(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = Q.updateQueue, t === null && (t = $n(), Q.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function Tm() {
    return Ol().memoizedState;
  }
  function Pn(l, t, e, a) {
    var u = Wl();
    Q.flags |= l, u.memoizedState = wa(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function lc(l, t, e, a) {
    var u = Ol();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    ml !== null && a !== null && Vf(a, ml.memoizedState.deps) ? u.memoizedState = wa(t, n, e, a) : (Q.flags |= l, u.memoizedState = wa(
      1 | t,
      n,
      e,
      a
    ));
  }
  function zm(l, t) {
    Pn(8390656, 8, l, t);
  }
  function Pf(l, t) {
    lc(2048, 8, l, t);
  }
  function Dv(l) {
    Q.flags |= 4;
    var t = Q.updateQueue;
    if (t === null)
      t = $n(), Q.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function Nm(l) {
    var t = Ol().memoizedState;
    return Dv({ ref: t, nextImpl: l }), function() {
      if ((nl & 2) !== 0) throw Error(h(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Om(l, t) {
    return lc(4, 2, l, t);
  }
  function _m(l, t) {
    return lc(4, 4, l, t);
  }
  function pm(l, t) {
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
  function Am(l, t, e) {
    e = e != null ? e.concat([l]) : null, lc(4, 4, pm.bind(null, t, l), e);
  }
  function li() {
  }
  function Mm(l, t) {
    var e = Ol();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Vf(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function Um(l, t) {
    var e = Ol();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Vf(t, a[1]))
      return a[0];
    if (a = l(), ha) {
      ze(!0);
      try {
        l();
      } finally {
        ze(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function ti(l, t, e) {
    return e === void 0 || (ve & 1073741824) !== 0 && (W & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = xs(), Q.lanes |= l, xe |= l, e);
  }
  function Dm(l, t, e, a) {
    return vt(e, t) ? e : Re.current !== null ? (l = ti(l, e, a), vt(l, t) || (Ml = !0), l) : (ve & 106) === 0 || (ve & 1073741824) !== 0 && (W & 261930) === 0 ? (Ml = !0, l.memoizedState = e) : (l = xs(), Q.lanes |= l, xe |= l, t);
  }
  function Cm(l, t, e, a, u) {
    var n = j.p;
    j.p = n !== 0 && 8 > n ? n : 8;
    var c = D.T, f = {};
    f.types = c !== null ? c.types : null, D.T = f, ui(l, !1, t, e);
    try {
      var o = u(), d = D.S;
      if (d !== null && d(f, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var E = _v(
          o,
          a
        );
        Qu(
          l,
          t,
          E,
          Et(l)
        );
      } else
        Qu(
          l,
          t,
          a,
          Et(l)
        );
    } catch (T) {
      Qu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: T },
        Et()
      );
    } finally {
      j.p = n, c !== null && f.types !== null && (c.types = f.types), D.T = c;
    }
  }
  function Cv() {
  }
  function ei(l, t, e, a) {
    if (l.tag !== 5) throw Error(h(476));
    var u = Hm(l).queue;
    Cm(
      l,
      u,
      t,
      ae,
      e === null ? Cv : function() {
        return Rm(l), e(a);
      }
    );
  }
  function Hm(l) {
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
  function Rm(l) {
    var t = Hm(l);
    t.next === null && (t = l.alternate.memoizedState), Qu(
      l,
      t.next.queue,
      {},
      Et()
    );
  }
  function ai() {
    return Xl(su);
  }
  function qm() {
    return Ol().memoizedState;
  }
  function Ym() {
    return Ol().memoizedState;
  }
  function Hv(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = Et();
          l = Ce(e);
          var a = He(t, l, e);
          a !== null && (ut(a, t, e), Bu(a, t, e)), t = { cache: Cf() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Rv(l, t, e) {
    var a = Et();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, tc(l) ? Gm(t, e) : (e = zf(l, t, e, a), e !== null && (ut(e, l, a), Zm(e, t, a)));
  }
  function Bm(l, t, e) {
    var a = Et();
    Qu(l, t, e, a);
  }
  function Qu(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (tc(l)) Gm(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var c = t.lastRenderedState, f = n(c, e);
          if (u.hasEagerState = !0, u.eagerState = f, vt(f, c))
            return Hn(l, t, u, 0), vl === null && Cn(), !1;
        } catch {
        }
      if (e = zf(l, t, u, a), e !== null)
        return ut(e, l, a), Zm(e, t, a), !0;
    }
    return !1;
  }
  function ui(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: ki(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, tc(l)) {
      if (t) throw Error(h(479));
    } else
      t = zf(
        l,
        e,
        a,
        2
      ), t !== null && ut(t, l, 2);
  }
  function tc(l) {
    var t = l.alternate;
    return l === Q || t !== null && t === Q;
  }
  function Gm(l, t) {
    Ka = kn = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Zm(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, xo(l, e);
    }
  }
  var ec = {
    readContext: Xl,
    use: Fn,
    useCallback: zl,
    useContext: zl,
    useEffect: zl,
    useImperativeHandle: zl,
    useLayoutEffect: zl,
    useInsertionEffect: zl,
    useMemo: zl,
    useReducer: zl,
    useRef: zl,
    useState: zl,
    useDebugValue: zl,
    useDeferredValue: zl,
    useTransition: zl,
    useSyncExternalStore: zl,
    useId: zl,
    useHostTransitionStatus: zl,
    useFormState: zl,
    useActionState: zl,
    useOptimistic: zl,
    useMemoCache: zl,
    useCacheRefresh: zl,
    useEffectEvent: zl
  }, xm = {
    readContext: Xl,
    use: Fn,
    useCallback: function(l, t) {
      return Wl().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Xl,
    useEffect: zm,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, Pn(
        4194308,
        4,
        pm.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return Pn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      Pn(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = Wl();
      t = t === void 0 ? null : t;
      var a = l();
      if (ha) {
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
        if (ha) {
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
      }, a.queue = l, l = l.dispatch = Rv.bind(
        null,
        Q,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = Wl();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = Ff(l);
      var t = l.queue, e = Bm.bind(null, Q, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: li,
    useDeferredValue: function(l, t) {
      var e = Wl();
      return ti(e, l, t);
    },
    useTransition: function() {
      var l = Ff(!1);
      return l = Cm.bind(
        null,
        Q,
        l.queue,
        !0,
        !1
      ), Wl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = Q, u = Wl();
      if (K) {
        if (e === void 0)
          throw Error(h(407));
        e = e();
      } else {
        if (e = t(), vl === null)
          throw Error(h(349));
        (W & 127) !== 0 || cm(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, zm(im.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, wa(
        9,
        { destroy: void 0 },
        fm.bind(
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
      var l = Wl(), t = vl.identifierPrefix;
      if (K) {
        var e = wt, a = Jt;
        e = (a & ~(1 << 32 - mt(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = Wn++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = pv++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: ai,
    useFormState: gm,
    useActionState: gm,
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
      return t.queue = e, t = ui.bind(
        null,
        Q,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: kf,
    useCacheRefresh: function() {
      return Wl().memoizedState = Hv.bind(
        null,
        Q
      );
    },
    useEffectEvent: function(l) {
      var t = Wl(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((nl & 2) !== 0)
          throw Error(h(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, jm = {
    readContext: Xl,
    use: Fn,
    useCallback: Mm,
    useContext: Xl,
    useEffect: Pf,
    useImperativeHandle: Am,
    useInsertionEffect: Om,
    useLayoutEffect: _m,
    useMemo: Um,
    useReducer: In,
    useRef: Tm,
    useState: function() {
      return In(de);
    },
    useDebugValue: li,
    useDeferredValue: function(l, t) {
      var e = Ol();
      return Dm(
        e,
        ml.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = In(de)[0], t = Ol().memoizedState;
      return [
        typeof l == "boolean" ? l : Xu(l),
        t
      ];
    },
    useSyncExternalStore: nm,
    useId: qm,
    useHostTransitionStatus: ai,
    useFormState: Em,
    useActionState: Em,
    useOptimistic: function(l, t) {
      var e = Ol();
      return mm(e, ml, l, t);
    },
    useMemoCache: kf,
    useCacheRefresh: Ym,
    useEffectEvent: Nm
  }, qv = {
    readContext: Xl,
    use: Fn,
    useCallback: Mm,
    useContext: Xl,
    useEffect: Pf,
    useImperativeHandle: Am,
    useInsertionEffect: Om,
    useLayoutEffect: _m,
    useMemo: Um,
    useReducer: $f,
    useRef: Tm,
    useState: function() {
      return $f(de);
    },
    useDebugValue: li,
    useDeferredValue: function(l, t) {
      var e = Ol();
      return ml === null ? ti(e, l, t) : Dm(
        e,
        ml.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = $f(de)[0], t = Ol().memoizedState;
      return [
        typeof l == "boolean" ? l : Xu(l),
        t
      ];
    },
    useSyncExternalStore: nm,
    useId: qm,
    useHostTransitionStatus: ai,
    useFormState: bm,
    useActionState: bm,
    useOptimistic: function(l, t) {
      var e = Ol();
      return ml !== null ? mm(e, ml, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: kf,
    useCacheRefresh: Ym,
    useEffectEvent: Nm
  };
  function ni(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : J({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var ci = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = Et(), u = Ce(a);
      u.payload = t, e != null && (u.callback = e), t = He(l, u, a), t !== null && (ut(t, l, a), Bu(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = Et(), u = Ce(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = He(l, u, a), t !== null && (ut(t, l, a), Bu(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = Et(), a = Ce(e);
      a.tag = 2, t != null && (a.callback = t), t = He(l, a, e), t !== null && (ut(t, l, e), Bu(t, l, e));
    }
  };
  function Xm(l, t, e, a, u, n, c) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, c) : t.prototype && t.prototype.isPureReactComponent ? !Mu(e, a) || !Mu(u, n) : !0;
  }
  function Qm(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && ci.enqueueReplaceState(t, t.state, null);
  }
  function ya(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = J({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function Vm(l) {
    Dn(l);
  }
  function Lm(l) {
    console.error(l);
  }
  function Km(l) {
    Dn(l);
  }
  function ac(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Jm(l, t, e) {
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
  function fi(l, t, e) {
    return e = Ce(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      ac(l, t);
    }, e;
  }
  function wm(l) {
    return l = Ce(l), l.tag = 3, l;
  }
  function km(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        Jm(t, e, a);
      };
    }
    var c = e.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (l.callback = function() {
      Jm(t, e, a), typeof u != "function" && (je === null ? je = /* @__PURE__ */ new Set([this]) : je.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function Yv(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && ia(
        t,
        e,
        u,
        !0
      ), e = Ql.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return wl === null ? Oc() : e.alternate === null && Nl === 0 && (Nl = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Vn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Ki(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Vn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Ki(l, a, u)), !1;
        }
        throw Error(h(435, e.tag));
      }
      return Ki(l, a, u), Oc(), !1;
    }
    if (K)
      return t = Ql.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Af && (l = Error(h(422), { cause: a }), Cu(pt(l, e)))) : (a !== Af && (t = Error(h(423), {
        cause: a
      }), Cu(
        pt(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = pt(a, e), u = fi(
        l.stateNode,
        a,
        u
      ), Gf(l, u), Nl !== 4 && (Nl = 2)), !1;
    var n = Error(h(520), { cause: a });
    if (n = pt(n, e), $u === null ? $u = [n] : $u.push(n), Nl !== 4 && (Nl = 2), t === null) return !0;
    a = pt(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = fi(e.stateNode, a, l), Gf(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (je === null || !je.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = wm(u), km(
              u,
              l,
              e,
              a
            ), Gf(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var ii = Error(h(461)), Ml = !1;
  function Cl(l, t, e, a) {
    t.child = l === null ? Ir(t, null, e, a) : da(
      t,
      l.child,
      e,
      a
    );
  }
  function Wm(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var c = {};
      for (var f in a)
        f !== "ref" && (c[f] = a[f]);
    } else c = a;
    return oa(t), a = Lf(
      l,
      t,
      e,
      c,
      n,
      u
    ), f = Kf(), l !== null && !Ml ? (Jf(l, t, u), he(l, t, u)) : (K && f && Bn(t), t.flags |= 1, Cl(l, t, a, u), t.child);
  }
  function $m(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !Nf(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, Fm(
        l,
        t,
        n,
        a,
        u
      )) : (l = qn(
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
      if (e = e.compare, e = e !== null ? e : Mu, e(c, a) && l.ref === t.ref)
        return he(l, t, u);
    }
    return t.flags |= 1, l = oe(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function Fm(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Mu(n, a) && l.ref === t.ref)
        if (Ml = !1, t.pendingProps = a = n, yi(l, u))
          (l.flags & 131072) !== 0 && (Ml = !0);
        else
          return t.lanes = l.lanes, he(l, t, u);
    }
    return oi(
      l,
      t,
      e,
      a,
      u
    );
  }
  function Im(l, t, e, a) {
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
        return Pm(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Xn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? tm(t, n) : xf(), em(t);
      else
        return a = t.lanes = 536870912, Pm(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (Xn(t, n.cachePool), tm(t, n), Ye(), t.memoizedState = null) : (l !== null && Xn(t, null), xf(), Ye());
    return Cl(l, t, u, e), t.child;
  }
  function Vu(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Pm(l, t, e, a, u) {
    var n = Rf();
    return n = n === null ? null : { parent: pl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && Xn(t, null), xf(), em(t), l !== null && ia(l, t, a, !0), t.childLanes = u, null;
  }
  function uc(l, t) {
    return t = nc(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function ls(l, t, e) {
    return da(t, l.child, null, e), l = uc(t, t.pendingProps), l.flags |= 2, dt(t), t.memoizedState = null, l;
  }
  function Bv(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (K) {
        if (a.mode === "hidden")
          return l = uc(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Vu(null, l);
        if (Xf(t), (l = gl) ? (l = p0(
          l,
          Ut
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: _e !== null ? { id: Jt, overflow: wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Gr(l), e.return = t, t.child = e, Yl = t, gl = null)) : l = null, l === null) throw Ae(t);
        return t.lanes = 536870912, null;
      }
      return uc(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var c = n.dehydrated;
      if (Xf(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = ls(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(h(558));
      else if (Ml || ia(l, t, e, !1), u = (e & l.childLanes) !== 0, Ml || u) {
        if (Re.current === null) {
          if (a = vl, a !== null && (c = jo(a, e), c !== 0 && c !== n.retryLane))
            throw n.retryLane = c, ua(l, c), ut(a, l, c), ii;
          Oc();
        }
        t = ls(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, gl = Ct(c.nextSibling), Yl = t, K = !0, pe = null, Ut = !1, l !== null && jr(t, l), t = uc(t, a), t.flags |= 134221824;
      return t;
    }
    return l = oe(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function ka(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(h(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function oi(l, t, e, a, u) {
    return oa(t), e = Lf(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = Kf(), l !== null && !Ml ? (Jf(l, t, u), he(l, t, u)) : (K && a && Bn(t), t.flags |= 1, Cl(l, t, e, u), t.child);
  }
  function ts(l, t, e, a, u, n) {
    return oa(t), t.updateQueue = null, e = um(
      t,
      a,
      e,
      u
    ), am(l), a = Kf(), l !== null && !Ml ? (Jf(l, t, n), he(l, t, n)) : (K && a && Bn(t), t.flags |= 1, Cl(l, t, e, n), t.child);
  }
  function es(l, t, e, a, u) {
    if (oa(t), t.stateNode === null) {
      var n = Za, c = e.contextType;
      typeof c == "object" && c !== null && (n = Xl(c)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ci, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Yf(t), c = e.contextType, n.context = typeof c == "object" && c !== null ? Xl(c) : Za, n.state = t.memoizedState, c = e.getDerivedStateFromProps, typeof c == "function" && (ni(
        t,
        e,
        c,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (c = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), c !== n.state && ci.enqueueReplaceState(n, n.state, null), Zu(t, a, n, u), Gu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var f = t.memoizedProps, o = ya(e, f);
      n.props = o;
      var d = n.context, E = e.contextType;
      c = Za, typeof E == "object" && E !== null && (c = Xl(E));
      var T = e.getDerivedStateFromProps;
      E = typeof T == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = t.pendingProps !== f, E || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || d !== c) && Qm(
        t,
        n,
        a,
        c
      ), De = !1;
      var s = t.memoizedState;
      n.state = s, Zu(t, a, n, u), Gu(), d = t.memoizedState, f || s !== d || De ? (typeof T == "function" && (ni(
        t,
        e,
        T,
        a
      ), d = t.memoizedState), (o = De || Xm(
        t,
        e,
        o,
        a,
        s,
        d,
        c
      )) ? (E || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = d), n.props = a, n.state = d, n.context = c, a = o) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Bf(l, t), c = t.memoizedProps, E = ya(e, c), n.props = E, T = t.pendingProps, s = n.context, d = e.contextType, o = Za, typeof d == "object" && d !== null && (o = Xl(d)), f = e.getDerivedStateFromProps, (d = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c !== T || s !== o) && Qm(
        t,
        n,
        a,
        o
      ), De = !1, s = t.memoizedState, n.state = s, Zu(t, a, n, u), Gu();
      var g = t.memoizedState;
      c !== T || s !== g || De || l !== null && l.dependencies !== null && xn(l.dependencies) ? (typeof f == "function" && (ni(
        t,
        e,
        f,
        a
      ), g = t.memoizedState), (E = De || Xm(
        t,
        e,
        E,
        a,
        s,
        g,
        o
      ) || l !== null && l.dependencies !== null && xn(l.dependencies)) ? (d || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, g, o), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        g,
        o
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = g), n.props = a, n.state = g, n.context = o, a = E) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, ka(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = da(
      t,
      l.child,
      null,
      u
    ), t.child = da(
      t,
      null,
      e,
      u
    )) : Cl(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = he(
      l,
      t,
      u
    ), l;
  }
  function as(l, t, e, a) {
    return ca(), t.flags |= 256, Cl(l, t, e, a), t.child;
  }
  var ri = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function mi(l) {
    return { baseLanes: l, cachePool: Jr() };
  }
  function si(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= gt), l;
  }
  function us(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, c;
    if ((c = n) || (c = l !== null && l.memoizedState === null ? !1 : (Vl.current & 2) !== 0), c && (u = !0, t.flags &= -129), c = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (K) {
        if (u ? qe(t) : Ye(), (l = gl) ? (l = p0(
          l,
          Ut
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: _e !== null ? { id: Jt, overflow: wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Gr(l), e.return = t, t.child = e, Yl = t, gl = null)) : l = null, l === null) throw Ae(t);
        return mo(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (Ye(), u = t.mode, n = nc(
        { mode: "hidden", children: n },
        u
      ), a = na(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = mi(e), a.childLanes = si(
        l,
        c,
        e
      ), t.memoizedState = ri, Vu(null, a)) : (qe(t), vi(t, n));
    }
    var f = l.memoizedState;
    if (f !== null) {
      var o = f.dehydrated;
      if (o !== null)
        return Gv(
          l,
          t,
          n,
          c,
          a,
          o,
          f,
          e
        );
    }
    return u ? (Ye(), u = a.fallback, n = t.mode, f = l.child, o = f.sibling, a = oe(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, o !== null ? u = oe(o, u) : (u = na(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Vu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = mi(e) : (n = u.cachePool, n !== null ? (f = pl._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = Jr(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = si(
      l,
      c,
      e
    ), t.memoizedState = ri, Vu(l.child, a)) : (qe(t), e = l.child, l = e.sibling, e = oe(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (c = t.deletions, c === null ? (t.deletions = [l], t.flags |= 16) : c.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function vi(l, t) {
    return t = nc(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function nc(l, t) {
    return l = lt(22, l, null, t), l.lanes = 0, l;
  }
  function cc(l, t, e) {
    return da(t, l.child, null, e), l = vi(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Gv(l, t, e, a, u, n, c, f) {
    if (e)
      return t.flags & 256 ? (qe(t), t.flags &= -257, cc(
        l,
        t,
        f
      )) : t.memoizedState !== null ? (Ye(), t.child = l.child, t.flags |= 128, null) : (Ye(), n = u.fallback, c = t.mode, u = nc(
        { mode: "visible", children: u.children },
        c
      ), n = na(
        n,
        c,
        f,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, da(t, l.child, null, f), u = t.child, u.memoizedState = mi(f), u.childLanes = si(
        l,
        a,
        f
      ), t.memoizedState = ri, Vu(null, u));
    if (qe(t), mo(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (u = Error(h(419)), u.stack = "", u.digest = a, Cu({ value: u, source: null, stack: null })), cc(
        l,
        t,
        f
      );
    }
    if (Ml || ia(l, t, f, !1), a = (f & l.childLanes) !== 0, Ml || a) {
      if (Re.current !== null)
        return cc(
          l,
          t,
          f
        );
      if (a = vl, a !== null && (u = jo(
        a,
        f
      ), u !== 0 && u !== c.retryLane))
        throw c.retryLane = u, ua(l, u), ut(a, l, u), ii;
      return ro(n) || Oc(), cc(
        l,
        t,
        f
      );
    }
    return ro(n) ? (t.flags |= 192, t.child = l.child, null) : (l = c.treeContext, gl = Ct(n.nextSibling), Yl = t, K = !0, pe = null, Ut = !1, l !== null && jr(t, l), t = vi(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function ns(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Zn(l.return, t, e);
  }
  function cs(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && wn(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function fc(l, t, e, a, u, n) {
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
  function di(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function hi(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var c = Vl.current;
    if (t.flags & 128)
      return xu(t, c), null;
    var f = (c & 2) !== 0;
    if (f ? (c = c & 1 | 2, t.flags |= 128) : c &= 1, xu(t, c), u === "backwards" && l !== null ? (di(l), Cl(l, t, a, e), di(l)) : Cl(l, t, a, e), a = K ? Du : 0, !f && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && ns(l, e, t);
        else if (l.tag === 19)
          ns(l, e, t);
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
        e = cs(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, di(t)), fc(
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
          if (l = u.alternate, l !== null && wn(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        fc(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        fc(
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
        e = cs(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), fc(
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
  function fs(l, t, e) {
    var a = t.pendingProps;
    return Me(t, t.type, a.value), Cl(l, t, a.children, e), t.child;
  }
  function he(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), xe |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (ia(
          l,
          t,
          e,
          !1
        ), (e & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(h(153));
    if (t.child !== null) {
      for (l = t.child, e = oe(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = oe(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function yi(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && xn(l)));
  }
  function Zv(l, t, e) {
    switch (t.tag) {
      case 3:
        sn(t, t.stateNode.containerInfo), Me(t, pl, l.memoizedState.cache), ca();
        break;
      case 27:
      case 5:
        Qc(t);
        break;
      case 4:
        sn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Me(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Xf(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return qe(t), t.flags |= 128, null;
          a = ia(
            l,
            t,
            e,
            !1
          );
          var u = t.child.childLanes;
          return a || (e & u) !== 0 ? us(l, t, e) : (qe(t), l = he(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        qe(t);
        break;
      case 19:
        if (t.flags & 128)
          return hi(
            l,
            t,
            e
          );
        if (u = (l.flags & 128) !== 0, a = (e & t.childLanes) !== 0, a || (ia(
          l,
          t,
          e,
          !1
        ), a = (e & t.childLanes) !== 0), u) {
          if (a)
            return hi(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), xu(t, Vl.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Im(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        Me(t, pl, l.memoizedState.cache);
    }
    return he(l, t, e);
  }
  function is(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Ml = !0;
      else {
        if (!yi(l, e) && (t.flags & 128) === 0)
          return Ml = !1, Zv(
            l,
            t,
            e
          );
        Ml = (l.flags & 131072) !== 0;
      }
    else
      Ml = !1, K && (t.flags & 1048576) !== 0 && xr(t, Du, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = sa(t.elementType), t.type = l, typeof l == "function")
            Nf(l) ? (a = ya(l, a), t.tag = 1, t = es(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = oi(
              null,
              t,
              l,
              a,
              e
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === p) {
                t.tag = 11, t = Wm(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === sl) {
                t.tag = 14, t = $m(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Rl) {
                t.tag = 10, t.type = l, t = fs(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = tl(l) || l, Error(h(306, t, ""));
          }
        }
        return t;
      case 0:
        return oi(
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
        ), es(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (sn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(h(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Bf(l, t), Zu(t, a, null, e);
          var c = t.memoizedState;
          if (a = c.cache, Me(t, pl, a), a !== n.cache && Df(
            t,
            [pl],
            e,
            !0
          ), Gu(), a = c.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = as(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = pt(
                Error(h(424)),
                t
              ), Cu(u), t = as(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, gl = Ct(l.firstChild), Yl = t, K = !0, pe = null, Ut = !0, e = Ir(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (ca(), a === u) {
              t = he(
                l,
                t,
                e
              );
              break l;
            }
            Cl(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return ka(l, t), l === null ? (e = R0(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : K || (t.stateNode = s0(
          t.type,
          t.pendingProps,
          be.current,
          t
        )) : t.memoizedState = R0(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Qc(t), l === null && K && (a = t.stateNode = U0(
          t.type,
          t.pendingProps,
          be.current
        ), Yl = t, Ut = !0, u = gl, Ve(t.type) ? (so = u, gl = Ct(a.firstChild)) : gl = u), Cl(
          l,
          t,
          t.pendingProps.children,
          e
        ), ka(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && K && ((u = a = gl) && (a = Hd(
          a,
          t.type,
          t.pendingProps,
          Ut
        ), a !== null ? (t.stateNode = a, Yl = t, gl = Ct(a.firstChild), Ut = !1, u = !0) : u = !1), u || Ae(t)), Qc(t), u = t.type, n = t.pendingProps, c = l !== null ? l.memoizedProps : null, a = n.children, ao(u, n) ? a = null : c !== null && ao(u, c) && (t.flags |= 32), t.memoizedState !== null && (u = Lf(
          l,
          t,
          Av,
          null,
          null,
          e
        ), su._currentValue = u), ka(l, t), Cl(l, t, a, e), t.child;
      case 6:
        return l === null && K && ((l = e = gl) && (e = Rd(
          e,
          t.pendingProps,
          Ut
        ), e !== null ? (t.stateNode = e, Yl = t, gl = null, l = !0) : l = !1), l || Ae(t)), null;
      case 13:
        return us(l, t, e);
      case 4:
        return sn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = da(
          t,
          null,
          a,
          e
        ) : Cl(l, t, a, e), t.child;
      case 11:
        return Wm(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, ka(l, t), Cl(l, t, a, e), t.child;
      case 8:
        return Cl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return Cl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return fs(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, oa(t), u = Xl(u), a = a(u), t.flags |= 1, Cl(l, t, a, e), t.child;
      case 14:
        return $m(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return Fm(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return hi(l, t, e);
      case 31:
        return Bv(l, t, e);
      case 22:
        return Im(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return oa(t), a = Xl(pl), l === null ? (u = Rf(), u === null && (u = vl, n = Cf(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, Yf(t), Me(t, pl, u)) : ((l.lanes & e) !== 0 && (Bf(l, t), Zu(t, null, null, e), Gu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Me(t, pl, a)) : (a = n.cache, Me(t, pl, a), a !== u.cache && Df(
          t,
          [pl],
          e,
          !0
        ))), Cl(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : K && Bn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : ka(l, t), Cl(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(h(156, t.tag));
  }
  function ye(l) {
    l.flags |= 4;
  }
  function gi(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? G0(t, a) : G0(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Vs()) l.flags |= 8192;
        else
          throw va = Vn, qf;
    } else l.flags &= -16777217;
  }
  function os(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Z0(t))
      if (Vs()) l.flags |= 8192;
      else
        throw va = Vn, qf;
  }
  function ic(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Go() : 536870912, l.lanes |= t, Pa |= t);
  }
  function Lu(l, t) {
    if (!K)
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
  function El(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function xv(l, t, e) {
    var a = t.pendingProps;
    switch (pf(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return El(t), null;
      case 1:
        return El(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), se(pl), _a(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Xa(t) ? ye(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Mf())), El(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (ye(t), n !== null ? (El(t), os(t, n)) : (El(t), gi(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (ye(t), El(t), os(t, n)) : (El(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && ye(t), El(t), gi(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (vn(t), e = be.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ye(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(h(166));
            return El(t), t.subtreeFlags &= -33554433, null;
          }
          l = Lt.current, Xa(t) ? Xr(t) : (l = U0(u, a, e), t.stateNode = l, ye(t));
        }
        return El(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (vn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ye(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(h(166));
            return El(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Lt.current, Xa(t))
            Xr(t);
          else {
            var c = tn(
              be.current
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
            n[jl] = t, n[Pl] = a;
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
            l: switch (Kl(n, u, a), u) {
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
            a && ye(t);
          }
        }
        return El(t), t.subtreeFlags &= -33554433, gi(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && ye(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(h(166));
          if (l = be.current, Xa(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = Yl, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[jl] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || i0(l.nodeValue, e)), l || Ae(t, !0);
          } else
            l = tn(l).createTextNode(
              a
            ), l[jl] = t, t.stateNode = l;
        }
        return El(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Xa(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(h(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(h(557));
              l[jl] = t;
            } else
              ca(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            El(t), l = !1;
          } else
            e = Mf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (dt(t), t) : (dt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(h(558));
        }
        return El(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = Xa(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(h(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(h(317));
              u[jl] = t;
            } else
              ca(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            El(t), u = !1;
          } else
            u = Mf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (dt(t), t) : (dt(t), null);
        }
        return dt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), ic(t, t.updateQueue), El(t), null);
      case 4:
        return _a(), l === null && Ii(t.stateNode.containerInfo), t.flags |= 67108864, El(t), null;
      case 10:
        return se(t.type), El(t), null;
      case 19:
        if (Qf(t), a = t.memoizedState, a === null) return El(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Lu(a, !1);
          else {
            if (Nl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = wn(l), n !== null) {
                  for (t.flags |= 128, Lu(a, !1), l = n.updateQueue, t.updateQueue = l, ic(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    Br(e, l), e = e.sibling;
                  return xu(
                    t,
                    Vl.current & 1 | 2
                  ), K && re(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && ot() > bc && (t.flags |= 128, u = !0, Lu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = wn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, ic(t, l), Lu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !K)
                return El(t), null;
            } else
              2 * ot() - a.renderingStartTime > bc && e !== 536870912 && (t.flags |= 128, u = !0, Lu(a, !1), t.lanes = 4194304);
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
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = ot(), l.sibling = null, n = Vl.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || K ? xu(t, n) : (e = n, yl(Ql, t), yl(Vl, e), wl === null && (wl = t)), K && re(t, a.treeForkCount), l;
        }
        return El(t), null;
      case 22:
      case 23:
        return dt(t), jf(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (El(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : El(t), e = t.updateQueue, e !== null && ic(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && xl(ma), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), se(pl), El(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, El(t), null;
    }
    throw Error(h(156, t.tag));
  }
  function jv(l, t) {
    switch (pf(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return se(pl), _a(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return vn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (dt(t), t.alternate === null)
            throw Error(h(340));
          ca();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (dt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(h(340));
          ca();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Qf(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return _a(), null;
      case 10:
        return se(t.type), null;
      case 22:
      case 23:
        return dt(t), jf(), l !== null && xl(ma), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return se(pl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function rs(l, t) {
    switch (pf(t), t.tag) {
      case 3:
        se(pl), _a();
        break;
      case 26:
      case 27:
      case 5:
        vn(t);
        break;
      case 4:
        _a();
        break;
      case 31:
        t.memoizedState !== null && dt(t);
        break;
      case 13:
        dt(t);
        break;
      case 19:
        Qf(t);
        break;
      case 10:
        se(t.type);
        break;
      case 22:
      case 23:
        dt(t), jf(), l !== null && xl(ma);
        break;
      case 24:
        se(pl);
    }
  }
  function Ku(l, t) {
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
      ol(t, t.return, f);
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
              var o = e, d = f;
              try {
                d();
              } catch (E) {
                ol(
                  u,
                  o,
                  E
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (E) {
      ol(t, t.return, E);
    }
  }
  function ms(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        lm(t, e);
      } catch (a) {
        ol(l, l.return, a);
      }
    }
  }
  function ss(l, t, e) {
    e.props = ya(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      ol(l, t, a);
    }
  }
  function kt(l, t) {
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
            (u.ref === null || u.ref.name !== n) && (u.ref = S0(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var c = new St(l);
              b(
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
      ol(l, t, f);
    }
  }
  function Ll(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          ol(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          ol(l, t, u);
        }
      else e.current = null;
  }
  function oc(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        _0(
          l.stateNode,
          t[e]
        );
  }
  function vs(l) {
    for (var t = l.return; t !== null && (Si(t) && _0(l.stateNode, t.stateNode), !Ei(t)); )
      t = t.return;
  }
  function Ju(l) {
    for (var t = l.return; t !== null && (Si(t) && Cd(l.stateNode, t.stateNode), !Ei(t)); )
      t = t.return;
  }
  function Ei(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function Si(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function bi(l) {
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
      ol(l, l.return, u);
    }
  }
  function Ti(l, t, e) {
    try {
      var a = l.stateNode;
      sd(a, l.type, e, t), a[Pl] = t;
    } catch (u) {
      ol(l, l.return, u);
    }
  }
  function ds(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Ve(l.type) || l.tag === 4;
  }
  function zi(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || ds(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Ve(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Ni(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Kt)), oc(l, a), el = !0;
    else if (u !== 4 && (u === 27 && (oc(l, a), a = null, Ve(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (Ni(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        Ni(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function rc(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), oc(l, a), el = !0;
    else if (u !== 4 && (u === 27 && (oc(l, a), a = null, Ve(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (rc(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        rc(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function hs(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Kl(t, a, e), t[jl] = l, t[Pl] = e;
    } catch (n) {
      ol(l, l.return, n);
    }
  }
  var mc = !1, ht = null;
  function ys(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (mc = !0);
  }
  var Wt = null;
  function gs() {
    var l = Wt;
    return Wt = null, l;
  }
  var tt = 0;
  function Wa(l, t, e, a, u) {
    return tt = 0, Es(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function Es(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var c = l.stateNode;
        if (a !== null) {
          var f = co(c);
          a.push(f), f.view && (n = !0);
        } else
          n || co(c).view && (n = !0);
        mc = !0, g0(
          c,
          tt === 0 ? t : t + "_" + tt,
          e
        ), tt++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || Es(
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
  function $t(l, t) {
    for (; l !== null; )
      l.tag === 5 ? E0(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || $t(
        l.child,
        t
      )), l = l.sibling;
  }
  function sc(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (sc(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(h(544));
          var e = t.name;
          t = ie(t.default, t.share), t !== "none" && (Wa(
            l,
            e,
            t,
            null,
            !1
          ) || $t(l.child, !1));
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
      n !== "none" ? Wa(l, u, n, null, !1) ? (sc(l), e.paired || t || au(l, a.onEnter)) : $t(l.child, !1) : sc(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Oi(l, t), l = l.sibling;
    else sc(l);
  }
  function _i(l) {
    if (ht !== null && ht.size !== 0) {
      var t = ht;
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
                  if (n !== "none" && (Wa(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, au(l, e.onShare)) : $t(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            _i(l);
          }
          l = l.sibling;
        }
    }
  }
  function pi(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = fe(t, l.stateNode), a = ht !== null ? ht.get(e) : void 0, u = ie(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Wa(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, ht.delete(e), au(l, t.onShare)) : au(l, t.onExit) : $t(l.child, !1)), ht !== null && _i(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        pi(l), l = l.sibling;
    else
      ht !== null && _i(l);
  }
  function Ss(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = fe(t, l.stateNode);
        t = ie(t.default, t.update), l.flags &= -5, t !== "none" && Wa(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && Ss(l);
      l = l.sibling;
    }
  }
  function Ai(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, $t(l.child, !1));
          }
          Ai(l);
        }
        l = l.sibling;
      }
  }
  function vc(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, $t(l.child, !1), Ai(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        vc(l), l = l.sibling;
    else Ai(l);
  }
  function bs(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? $t(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && bs(l), l = l.sibling;
  }
  function Mi(l, t, e, a, u, n, c) {
    for (var f = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null && tt < n.length) {
          var d = n[tt], E = co(o);
          (d.view || E.view) && (f = !0);
          var T;
          if (T = (l.flags & 4) === 0)
            if (E.clip) T = !0;
            else {
              T = d.rect;
              var s = E.rect;
              T = T.y !== s.y || T.x !== s.x || T.height !== s.height || T.width !== s.width;
            }
          T && (l.flags |= 4), E.abs ? E = !d.abs : (d = d.rect, E = E.rect, E = d.height !== E.height || d.width !== E.width), E && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && g0(
          o,
          tt === 0 ? e : e + "_" + tt,
          u
        ), f && (l.flags & 4) !== 0 || (Wt === null && (Wt = []), Wt.push(
          o,
          tt === 0 ? a : a + "_" + tt,
          t.memoizedProps
        )), tt++;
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
  function Ts(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = fe(e, a), n = ie(e.default, e.update), c;
        c = l.memoizedState, l.memoizedState = null, a = l;
        var f = l.child;
        tt = 0, u = Mi(
          a,
          f,
          u,
          u,
          n,
          c,
          !1
        ), (l.flags & 4) !== 0 && u && au(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Ts(l);
      l = l.sibling;
    }
  }
  var Bl = !1, fl = !1, Ft = !1, Ui = !1, zs = typeof WeakSet == "function" ? WeakSet : Set, Gl = null, It = !1, wu = !1, dc = !1, Di = !1;
  function Xv(l, t, e) {
    if (l = l.containerInfo, to = vu, l = pr(l), yf(l)) {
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
            var f = 0, o = -1, d = -1, E = 0, T = 0, s = l, g = null;
            t: for (; ; ) {
              for (var O; s !== a || n !== 0 && s.nodeType !== 3 || (o = f + n), s !== c || u !== 0 && s.nodeType !== 3 || (d = f + u), s.nodeType === 3 && (f += s.nodeValue.length), (O = s.firstChild) !== null; )
                g = s, s = O;
              for (; ; ) {
                if (s === l) break t;
                if (g === a && ++E === n && (o = f), g === c && ++T === u && (d = f), (O = s.nextSibling) !== null) break;
                s = g, g = s.parentNode;
              }
              s = O;
            }
            a = o === -1 || d === -1 ? null : { start: o, end: d };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (eo = { focusedElem: l, selectionRange: a }, vu = !1, e = (e & 335544064) === e, Gl = t, t = e ? 9270 : 1024; Gl !== null; ) {
      if (l = Gl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && pi(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && ys(l), hc(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && pi(a), hc(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && ys(l), hc(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Gl = a) : (e && Ss(l), hc(e));
      }
    }
    ht = null;
  }
  function hc(l) {
    for (; Gl !== null; ) {
      var t = Gl, e = l, a = t.alternate, u = t.flags;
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
              ol(t, t.return, f);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              oo(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  oo(a);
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
          ), u = t.memoizedProps, u = ie(u.default, u.update), u !== "none" && Wa(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(h(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Gl = a;
        break;
      }
      Gl = t.return;
    }
  }
  function Ns(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Pt(l, e), a & 4 && Ku(5, e);
        break;
      case 1:
        if (Pt(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (c) {
              ol(e, e.return, c);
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
              ol(
                e,
                e.return,
                c
              );
            }
          }
        a & 64 && ms(e), a & 512 && kt(e, e.return);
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
            lm(l, t);
          } catch (c) {
            ol(e, e.return, c);
          }
        }
        break;
      case 27:
        t === null && a & 4 && hs(e);
      case 26:
      case 5:
        Pt(l, e), t === null && a & 4 && bi(e), a & 512 && kt(e, e.return);
        break;
      case 12:
        Pt(l, e);
        break;
      case 31:
        Pt(l, e), a & 4 && As(l, e);
        break;
      case 13:
        Pt(l, e), a & 4 && Ms(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = Pv.bind(
          null,
          e
        ), qd(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Bl, !a) {
          var n = t !== null && t.memoizedState !== null || fl;
          t = Bl, u = fl, Bl = a, (fl = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Gt(
            l,
            e,
            a
          )) : Pt(l, e), Bl = t, fl = u;
        }
        break;
      case 30:
        Pt(l, e), a & 512 && kt(e, e.return);
        break;
      case 7:
        a & 512 && kt(e, e.return);
      default:
        Pt(l, e);
    }
  }
  function Ci(l, t) {
    for (l = l.child; l !== null; )
      Os(l, t), l = l.sibling;
  }
  function Os(l, t) {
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
        } catch (o) {
          ol(l, l.return, o);
        }
        Hi(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, el = !0;
        } catch (o) {
          ol(l, l.return, o);
        }
        break;
      case 18:
        try {
          var f = l.stateNode;
          t ? y0(f, !0) : y0(l.stateNode, !1);
        } catch (o) {
          ol(l, l.return, o);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Ci(l, t);
        break;
      default:
        Ci(l, t);
    }
  }
  function Hi(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              Os(e, a);
              break l;
            case 22:
              e.memoizedState === null && Hi(e, a);
              break l;
            default:
              Hi(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function _s(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, _s(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && bn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var bl = null, et = !1;
  function Yt(l, t, e) {
    for (e = e.child; e !== null; )
      ps(l, t, e), e = e.sibling;
  }
  function ps(l, t, e) {
    if (rt && typeof rt.onCommitFiberUnmount == "function")
      try {
        rt.onCommitFiberUnmount(yu, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        fl || Ll(e, t), Yt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !fl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        fl || Ll(e, t), Ju(e);
        var a = bl, u = et;
        Ve(e.type) && (bl = e.stateNode, et = !1), Yt(
          l,
          t,
          e
        ), D0(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), bl = a, et = u;
        break;
      case 5:
        fl || Ll(e, t), Ju(e);
      case 6:
        if (e.tag === 6 && Ju(e), a = bl, u = et, bl = null, Yt(
          l,
          t,
          e
        ), bl = a, et = u, bl !== null)
          if (et)
            try {
              (bl.nodeType === 9 ? bl.body : bl.nodeName === "HTML" ? bl.ownerDocument.body : bl).removeChild(e.stateNode), el = !0;
            } catch (n) {
              ol(
                e,
                t,
                n
              );
            }
          else
            try {
              bl.removeChild(e.stateNode), el = !0;
            } catch (n) {
              ol(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        bl !== null && (et ? (l = bl, h0(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), du(l)) : h0(bl, e.stateNode));
        break;
      case 4:
        a = bl, u = et, bl = e.stateNode.containerInfo, et = !0, Yt(
          l,
          t,
          e
        ), bl = a, et = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Be(2, e, t), fl || Be(4, e, t), Yt(
          l,
          t,
          e
        );
        break;
      case 1:
        fl || (Ll(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && ss(
          e,
          t,
          a
        )), Yt(
          l,
          t,
          e
        );
        break;
      case 21:
        Yt(
          l,
          t,
          e
        );
        break;
      case 22:
        fl = (a = fl) || e.memoizedState !== null, Yt(
          l,
          t,
          e
        ), fl = a;
        break;
      case 30:
        Ll(e, t), Yt(
          l,
          t,
          e
        );
        break;
      case 7:
        fl || Ll(e, t), Yt(
          l,
          t,
          e
        );
        break;
      default:
        Yt(
          l,
          t,
          e
        );
    }
  }
  function As(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        du(l);
      } catch (e) {
        ol(t, t.return, e);
      }
    }
  }
  function Ms(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        du(l);
      } catch (e) {
        ol(t, t.return, e);
      }
  }
  function Qv(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new zs()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new zs()), t;
      default:
        throw Error(h(435, l.tag));
    }
  }
  function yc(l, t) {
    var e = Qv(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = ld.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function $l(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], c = l, f = t, o = f;
        l: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Ve(o.type)) {
                bl = o.stateNode, et = !1;
                break l;
              }
              break;
            case 5:
              bl = o.stateNode, et = !1;
              break l;
            case 3:
            case 4:
              bl = o.stateNode.containerInfo, et = !0;
              break l;
          }
          o = o.return;
        }
        if (bl === null) throw Error(h(160));
        ps(c, f, n), bl = null, et = !1, c = n.alternate, c !== null && (c.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Us(t, l, e), t = t.sibling;
  }
  var Bt = null;
  function Us(l, t, e) {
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
        $l(t, l, e), Fl(l), u & 4 && (Be(3, l, l.return), Ku(3, l), Be(5, l, l.return));
        break;
      case 1:
        $l(t, l, e), Fl(l), u & 512 && (fl || a === null || Ll(a, a.return)), u & 64 && Bl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Bt, $l(t, l, e), Fl(l), u & 512 && (fl || a === null || Ll(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (Bl)
                  l.stateNode = s0(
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
                        a = u.getElementsByTagName("title")[0], (!a || a[Su] || a[jl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), Kl(a, t, e), a[jl] = l, ql(a), t = a;
                        break l;
                      case "link":
                        if (n = B0(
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
                        a = u.createElement(t), Kl(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = B0(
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
                        a = u.createElement(t), Kl(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(h(468, t));
                    }
                    a[jl] = l, ql(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Bl || go(n, l.type, l.stateNode);
            else
              l.stateNode = Y0(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || fl || t.parentNode.removeChild(t)) : u.count--, e === null ? Bl || go(n, l.type, l.stateNode) : Y0(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Ti(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        $l(t, l, e), Fl(l), u & 512 && (fl || a === null || Ll(a, a.return)), a !== null && u & 4 && Ti(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = Ft, Ft = !1, $l(t, l, e), Ft = n, Fl(l), u & 512 && (fl || a === null || Ll(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Ca(t, ""), el = !0;
          } catch (E) {
            ol(l, l.return, E);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, Ti(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (Ui = !0);
        break;
      case 6:
        if ($l(t, l, e), Fl(l), u & 4) {
          if (l.stateNode === null)
            throw Error(h(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, el = !0;
          } catch (E) {
            ol(l, l.return, E);
          }
        }
        break;
      case 3:
        if (el = !1, Cc = null, n = Bt, Bt = en(t.containerInfo), $l(t, l, e), Bt = n, Fl(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            du(t.containerInfo);
          } catch (E) {
            ol(l, l.return, E);
          }
        Ui && (Ui = !1, Ds(l)), el = !1;
        break;
      case 4:
        u = Ft, Ft = Bl, a = $o(), n = Bt, Bt = en(
          l.stateNode.containerInfo
        ), $l(t, l, e), Fl(l), Bt = n, el && wu && (dc = !0), el = a, Ft = u;
        break;
      case 12:
        $l(t, l, e), Fl(l);
        break;
      case 31:
        $l(t, l, e), Fl(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, yc(l, t)));
        break;
      case 13:
        $l(t, l, e), Fl(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Sc = ot()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, yc(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var f = Bl, o = fl, d = Ft;
        Bl = f || n, Ft = d || n, fl = o || c, $l(t, l, e), fl = o, Ft = d, Bl = f, Fl(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || c || Bl || fl || (t = c || fl, e = Bl, a = fl, Bl = n || Bl, fl = t, Ge(l, 2), Bl = e, fl = a), !n && Ft || Ci(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, yc(l, e))));
        break;
      case 19:
        $l(t, l, e), Fl(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, yc(l, t)));
        break;
      case 30:
        u & 512 && (fl || a === null || Ll(a, a.return)), u = $o(), n = wu, c = (e & 335544064) === e, f = l.memoizedProps, wu = c && ie(
          f.default,
          f.update
        ) !== "none", $l(t, l, e), Fl(l), c && a !== null && el && (l.flags |= 4), wu = n, el = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (fl || a === null || Ll(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        $l(t, l, e), Fl(l);
    }
  }
  function Fl(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (ds(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (Si(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (Ei(u)) break;
          u = u.return;
        }
        var c = a;
        if (e == null) throw Error(h(160));
        switch (e.tag) {
          case 27:
            var f = e.stateNode, o = zi(l);
            rc(
              l,
              o,
              f,
              c
            );
            break;
          case 5:
            var d = e.stateNode;
            e.flags & 32 && (Ca(d, ""), e.flags &= -33);
            var E = zi(l);
            rc(
              l,
              E,
              d,
              c
            );
            break;
          case 3:
          case 4:
            var T = e.stateNode.containerInfo, s = zi(l);
            Ni(
              l,
              s,
              T,
              c
            );
            break;
          default:
            throw Error(h(161));
        }
      } catch (g) {
        ol(l, l.return, g);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Ds(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Ds(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, vu = !0, t.reset(), vu = !1), l = l.sibling;
      }
  }
  function $a(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Cs(t, l), t = t.sibling;
    else Ts(t);
  }
  function Cs(l, t) {
    var e = l.alternate;
    if (e === null) Oi(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Di = It = !1, gs(), $a(t, l), !It && !dc) {
            if (l = Wt, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                E0(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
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
            )), Di = !0;
          }
          Wt = null;
          break;
        case 5:
          $a(t, l);
          break;
        case 4:
          a = It, It = !1, $a(t, l), It && (dc = !0), It = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? Oi(l, !1) : $a(t, l));
          break;
        case 30:
          a = It, u = gs(), It = !1, $a(t, l), It && (l.flags |= 4);
          var n = l.memoizedProps, c = l.stateNode;
          t = fe(n, c), c = fe(e.memoizedProps, c);
          var f = ie(n.default, n.update);
          f === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, tt = 0, t = Mi(
            l,
            e,
            t,
            c,
            f,
            n,
            !0
          ), tt !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (au(
            l,
            l.memoizedProps.onUpdate
          ), Wt = u) : u !== null && (u.push.apply(u, Wt), Wt = u), It = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          $a(t, l);
      }
  }
  function Pt(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Ns(l, t.alternate, t), t = t.sibling;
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
          Ll(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && ss(
            e,
            e.return,
            u
          ), Ge(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && D0(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          Ll(e, e.return), e.tag !== 5 && e.tag !== 27 || Ju(e), Ge(
            e,
            a
          );
          break;
        case 6:
          Ju(e);
          break;
        case 26:
          Ll(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || fl || u.parentNode.removeChild(u), Ge(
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
          Ll(e, e.return), Ge(
            e,
            a
          );
          break;
        case 7:
          Ll(e, e.return);
        default:
          Ge(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function Gt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, c = n.flags, f = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Gt(
            u,
            n,
            e
          ), Ku(4, n);
          break;
        case 1:
          if (Gt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (E) {
              ol(a, a.return, E);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var o = a.stateNode;
            try {
              var d = u.shared.hiddenCallbacks;
              if (d !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < d.length; u++)
                  Pr(d[u], o);
            } catch (E) {
              ol(a, a.return, E);
            }
          }
          f && c & 64 && ms(n), kt(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && hs(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || vs(n), Gt(
            u,
            n,
            e
          ), f && a === null && c & 4 && bi(n), kt(n, n.return);
          break;
        case 6:
          vs(n);
          break;
        case 26:
          o = n.stateNode, n.memoizedState !== null || o === null || Bl || go(
            en(o.ownerDocument),
            n.type,
            o
          ), Gt(
            u,
            n,
            e
          ), f && a === null && c & 4 && bi(n), kt(n, n.return);
          break;
        case 12:
          Gt(
            u,
            n,
            e
          );
          break;
        case 31:
          Gt(
            u,
            n,
            e
          ), f && c & 4 && As(u, n);
          break;
        case 13:
          Gt(
            u,
            n,
            e
          ), f && c & 4 && Ms(u, n);
          break;
        case 22:
          n.memoizedState === null && Gt(
            u,
            n,
            e
          ), kt(n, n.return);
          break;
        case 30:
          Gt(
            u,
            n,
            e
          ), kt(n, n.return);
          break;
        case 7:
          kt(n, n.return);
        default:
          Gt(
            u,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Ri(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Hu(e));
  }
  function qi(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Hu(l));
  }
  function Dt(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Hs(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && bs(t);
  }
  function Hs(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && vc(t);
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
        ), n & 2048 && Ku(9, t);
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
        ), u && Di && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Hu(n)));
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
            var c = t.memoizedProps, f = c.id, o = c.onPostCommit;
            typeof o == "function" && o(
              f,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (d) {
            ol(t, t.return, d);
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
        c = t.stateNode, f = t.alternate, t.memoizedState !== null ? (u && f !== null && f.memoizedState === null && vc(f), c._visibility & 2 ? Dt(
          l,
          t,
          e,
          a
        ) : ku(
          l,
          t
        )) : (u && f !== null && f.memoizedState !== null && vc(t), c._visibility & 2 ? Dt(
          l,
          t,
          e,
          a
        ) : (c._visibility |= 2, Fa(
          l,
          t,
          e,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Ri(f, t);
        break;
      case 24:
        Dt(
          l,
          t,
          e,
          a
        ), n & 2048 && qi(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && ($t(n.child, !0), $t(t.child, !0))), Dt(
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
  function Fa(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, c = t, f = e, o = a, d = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          Fa(
            n,
            c,
            f,
            o,
            u
          ), Ku(8, c);
          break;
        case 23:
          break;
        case 22:
          var E = c.stateNode;
          c.memoizedState !== null ? E._visibility & 2 ? Fa(
            n,
            c,
            f,
            o,
            u
          ) : ku(
            n,
            c
          ) : (E._visibility |= 2, Fa(
            n,
            c,
            f,
            o,
            u
          )), u && d & 2048 && Ri(
            c.alternate,
            c
          );
          break;
        case 24:
          Fa(
            n,
            c,
            f,
            o,
            u
          ), u && d & 2048 && qi(c.alternate, c);
          break;
        default:
          Fa(
            n,
            c,
            f,
            o,
            u
          );
      }
      t = t.sibling;
    }
  }
  function ku(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            ku(e, a), u & 2048 && Ri(
              a.alternate,
              a
            );
            break;
          case 24:
            ku(e, a), u & 2048 && qi(a.alternate, a);
            break;
          default:
            ku(e, a);
        }
        t = t.sibling;
      }
  }
  var ga = 8192;
  function Ea(l, t, e) {
    if (l.subtreeFlags & ga)
      for (l = l.child; l !== null; )
        Rs(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Rs(l, t, e) {
    switch (l.tag) {
      case 26:
        Ea(
          l,
          t,
          e
        ), l.flags & ga && (l.memoizedState !== null ? kd(
          e,
          Bt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && j0(e, l)));
        break;
      case 5:
        Ea(
          l,
          t,
          e
        ), l.flags & ga && (l = l.stateNode, (t & 335544128) === t && j0(e, l));
        break;
      case 3:
      case 4:
        var a = Bt;
        Bt = en(l.stateNode.containerInfo), Ea(
          l,
          t,
          e
        ), Bt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ga, ga = 16777216, Ea(
          l,
          t,
          e
        ), ga = a) : Ea(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & ga) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var u = l.stateNode;
          u.paired = null, ht === null && (ht = /* @__PURE__ */ new Map()), ht.set(a, u);
        }
        Ea(
          l,
          t,
          e
        );
        break;
      default:
        Ea(
          l,
          t,
          e
        );
    }
  }
  function qs(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Wu(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Gl = a, Bs(
            a,
            l
          );
        }
      qs(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Ys(l), l = l.sibling;
  }
  function Ys(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Wu(l), l.flags & 2048 && Be(9, l, l.return);
        break;
      case 3:
        Wu(l);
        break;
      case 12:
        Wu(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, gc(l)) : Wu(l);
        break;
      default:
        Wu(l);
    }
  }
  function gc(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Gl = a, Bs(
            a,
            l
          );
        }
      qs(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Be(8, t, t.return), gc(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, gc(t));
          break;
        default:
          gc(t);
      }
      l = l.sibling;
    }
  }
  function Bs(l, t) {
    for (; Gl !== null; ) {
      var e = Gl;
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
          Hu(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Gl = a;
      else
        l: for (e = l; Gl !== null; ) {
          a = Gl;
          var u = a.sibling, n = a.return;
          if (_s(a), a === e) {
            Gl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Gl = u;
            break l;
          }
          Gl = n;
        }
    }
  }
  var Vv = {
    getCacheForType: function(l) {
      var t = Xl(pl), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Xl(pl).controller.signal;
    }
  }, Lv = typeof WeakMap == "function" ? WeakMap : Map, nl = 0, vl = null, w = null, W = 0, il = 0, yt = null, Ze = !1, Ia = !1, Yi = !1, ge = 0, Nl = 0, xe = 0, Sa = 0, Ec = 0, gt = 0, Pa = 0, $u = null, at = null, Bi = !1, Sc = 0, Gs = 0, bc = 1 / 0, Tc = null, je = null, Tl = 0, Zt = null, ba = null, le = 0, Gi = 0, Zi = null, Zs = null, lu = null, tu = null, eu = null, Fu = 0, zc = null;
  function Et() {
    return (nl & 2) !== 0 && W !== 0 ? W & -W : D.T !== null ? ki() : Xo();
  }
  function xs() {
    if (gt === 0)
      if ((W & 536870912) === 0 || K) {
        var l = yn;
        yn <<= 1, (yn & 3932160) === 0 && (yn = 262144), gt = l;
      } else gt = 536870912;
    return l = Ql.current, l !== null && (l.flags |= 32), gt;
  }
  function au(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = S0(
        fe(l.memoizedProps, e)
      )), tu === null && (tu = []), tu.push(t.bind(null, a));
    }
  }
  function ut(l, t, e) {
    (l === vl && (il === 2 || il === 9) || l.cancelPendingCommit !== null) && (uu(l, 0), Xe(
      l,
      W,
      gt,
      !1
    )), Eu(l, e), ((nl & 2) === 0 || l !== vl) && (l === vl && ((nl & 2) === 0 && (Sa |= e), Nl === 4 && Xe(
      l,
      W,
      gt,
      !1
    )), te(l));
  }
  function js(l, t, e) {
    if ((nl & 6) !== 0) throw Error(h(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || gu(l, t), u = a ? wv(l, t) : ji(l, t, !0), n = a;
    do {
      if (u === 0) {
        Ia && !a && Xe(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !Kv(e)) {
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
              u = $u;
              var o = f.current.memoizedState.isDehydrated;
              if (o && (uu(f, c).flags |= 256), c = ji(
                f,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (Yi && !o) {
                  f.errorRecoveryDisabledLanes |= n, Sa |= n, u = 4;
                  break l;
                }
                n = at, at = u, n !== null && (at === null ? at = n : at.push.apply(
                  at,
                  n
                ));
              }
              u = c;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          uu(l, 0), Xe(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = u, n) {
            case 0:
            case 1:
              throw Error(h(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Xe(
                a,
                t,
                gt,
                !Ze
              );
              break l;
            case 2:
              at = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(h(329));
          }
          if ((t & 62914560) === t && (u = Sc + 300 - ot(), 10 < u)) {
            if (Xe(
              a,
              t,
              gt,
              !Ze
            ), En(a, 0, !0) !== 0) break l;
            le = t, a.timeoutHandle = no(
              Xs.bind(
                null,
                a,
                e,
                at,
                Tc,
                Bi,
                t,
                gt,
                Sa,
                Pa,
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
          Xs(
            a,
            e,
            at,
            Tc,
            Bi,
            t,
            gt,
            Sa,
            Pa,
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
  function Xs(l, t, e, a, u, n, c, f, o, d, E, T, s, g) {
    l.timeoutHandle = -1;
    var O = t.subtreeFlags, M = (n & 335544064) === n;
    if (T = null, (M || O & 8192 || (O & 16785408) === 16785408) && (T = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Kt
    }, ht = null, Rs(
      t,
      n,
      T
    ), M && (O = T, M = l.containerInfo, M = (M.nodeType === 9 ? M : M.ownerDocument).__reactViewTransition, M != null && (O.count++, O.waitingForViewTransition = !0, O = nn.bind(O), M.finished.then(O, O))), O = (n & 62914560) === n ? Sc - ot() : (n & 4194048) === n ? Gs - ot() : 0, O = Wd(
      T,
      O
    ), O !== null)) {
      le = n, l.cancelPendingCommit = O(
        Ws.bind(
          null,
          l,
          t,
          n,
          e,
          a,
          u,
          c,
          f,
          o,
          d,
          E,
          T,
          null,
          s,
          g
        )
      ), Xe(l, n, c, !d);
      return;
    }
    Ws(
      l,
      t,
      n,
      e,
      a,
      u,
      c,
      f,
      o,
      d,
      E,
      T
    );
  }
  function Kv(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!vt(n(), u)) return !1;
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
    t = Bo(l, t), t &= ~Ec, t &= ~Sa, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - mt(u), c = 1 << n;
      a[n] = -1, u &= ~c;
    }
    e !== 0 && Zo(l, e, t);
  }
  function Nc() {
    return (nl & 6) === 0 ? (Iu(0), !1) : !0;
  }
  function xi() {
    if (w !== null) {
      if (il === 0)
        var l = w.return;
      else
        l = w, me = fa = null, wf(l), La = null, Yu = 0, l = w;
      for (; l !== null; )
        rs(l.alternate, l), l = l.return;
      w = null;
    }
  }
  function uu(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, hd(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), le = 0, xi(), vl = l, w = e = oe(l.current, null), W = t, il = 0, yt = null, Ze = !1, Ia = gu(l, t), Yi = !1, Pa = gt = Ec = Sa = xe = Nl = 0, at = $u = null, Bi = !1, ge = Bo(l, t), Cn(), e;
  }
  function Qs(l, t) {
    Q = null, D.H = ec, t === Va || t === Qn ? (t = Wr(), il = 3) : t === qf ? (t = Wr(), il = 4) : il = t === ii ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, yt = t, w === null && (Nl = 1, ac(
      l,
      pt(t, l.current)
    ));
  }
  function Vs() {
    var l = Ql.current;
    return l === null ? !0 : (W & 4194048) === W ? wl === null : (W & 62914560) === W || (W & 536870912) !== 0 ? l === wl : !1;
  }
  function Ls() {
    var l = D.H;
    return D.H = ec, l === null ? ec : l;
  }
  function Ks() {
    var l = D.A;
    return D.A = Vv, l;
  }
  function Oc() {
    Nl = 4, Ze || (W & 4194048) !== W && Ql.current !== null || (Ia = !0), (xe & 134217727) === 0 && (Sa & 134217727) === 0 || vl === null || Xe(
      vl,
      W,
      gt,
      !1
    );
  }
  function ji(l, t, e) {
    var a = nl;
    nl |= 2;
    var u = Ls(), n = Ks();
    (vl !== l || W !== t) && (Tc = null, uu(l, t)), t = !1;
    var c = Nl;
    l: do
      try {
        if (il !== 0 && w !== null) {
          var f = w, o = yt;
          switch (il) {
            case 8:
              xi(), c = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Ql.current === null && (t = !0);
              var d = il;
              if (il = 0, yt = null, nu(l, f, o, d), e && Ia) {
                c = 0;
                break l;
              }
              break;
            default:
              d = il, il = 0, yt = null, nu(l, f, o, d);
          }
        }
        Jv(), c = Nl;
        break;
      } catch (E) {
        Qs(l, E);
      }
    while (!0);
    return t && l.shellSuspendCounter++, me = fa = null, nl = a, D.H = u, D.A = n, w === null && (vl = null, W = 0, Cn()), c;
  }
  function Jv() {
    for (; w !== null; ) Js(w);
  }
  function wv(l, t) {
    var e = nl;
    nl |= 2;
    var a = Ls(), u = Ks();
    vl !== l || W !== t ? (Tc = null, bc = ot() + 500, uu(l, t)) : Ia = gu(
      l,
      t
    );
    l: do
      try {
        if (il !== 0 && w !== null) {
          t = w;
          var n = yt;
          t: switch (il) {
            case 1:
              il = 0, yt = null, nu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (wr(n)) {
                il = 0, yt = null, ws(t);
                break;
              }
              t = function() {
                il !== 2 && il !== 9 || vl !== l || (il = 7), te(l);
              }, n.then(t, t);
              break l;
            case 3:
              il = 7;
              break l;
            case 4:
              il = 5;
              break l;
            case 7:
              wr(n) ? (il = 0, yt = null, ws(t)) : (il = 0, yt = null, nu(l, t, n, 7));
              break;
            case 5:
              var c = null;
              switch (w.tag) {
                case 26:
                  c = w.memoizedState;
                case 5:
                case 27:
                  var f = w;
                  if (c ? Z0(c) : f.stateNode.complete) {
                    il = 0, yt = null;
                    var o = f.sibling;
                    if (o !== null) w = o;
                    else {
                      var d = f.return;
                      d !== null ? (w = d, _c(d)) : w = null;
                    }
                    break t;
                  }
              }
              il = 0, yt = null, nu(l, t, n, 5);
              break;
            case 6:
              il = 0, yt = null, nu(l, t, n, 6);
              break;
            case 8:
              xi(), Nl = 6;
              break l;
            default:
              throw Error(h(462));
          }
        }
        kv();
        break;
      } catch (E) {
        Qs(l, E);
      }
    while (!0);
    return me = fa = null, D.H = a, D.A = u, nl = e, w !== null ? 0 : (vl = null, W = 0, Cn(), Nl);
  }
  function kv() {
    for (; w !== null && !m1(); )
      Js(w);
  }
  function Js(l) {
    var t = is(l.alternate, l, ge);
    l.memoizedProps = l.pendingProps, t === null ? _c(l) : w = t;
  }
  function ws(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = ts(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          W
        );
        break;
      case 11:
        t = ts(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          W
        );
        break;
      case 5:
        wf(t);
        var a = t;
        a === Yl && (K ? (Gn(a), a.tag === 5 && a.stateNode != null && (gl = a.stateNode)) : (Gn(a), K = !0));
      default:
        rs(e, t), t = w = Br(t, ge), t = is(e, t, ge);
    }
    l.memoizedProps = l.pendingProps, t === null ? _c(l) : w = t;
  }
  function nu(l, t, e, a) {
    me = fa = null, wf(t), La = null, Yu = 0;
    var u = t.return;
    try {
      if (Yv(
        l,
        u,
        t,
        e,
        W
      )) {
        Nl = 1, ac(
          l,
          pt(e, l.current)
        ), w = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw w = u, n;
      Nl = 1, ac(
        l,
        pt(e, l.current)
      ), w = null;
      return;
    }
    t.flags & 32768 ? (K || a === 1 ? l = !0 : Ia || (W & 536870912) !== 0 ? l = !1 : (Ze = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Ql.current, a !== null && a.tag === 13 && (a.flags |= 16384))), ks(t, l)) : _c(t);
  }
  function _c(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        ks(
          t,
          Ze
        );
        return;
      }
      l = t.return;
      var e = xv(
        t.alternate,
        t,
        ge
      );
      if (e !== null) {
        w = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        w = t;
        return;
      }
      w = t = l;
    } while (t !== null);
    Nl === 0 && (Nl = 5);
  }
  function ks(l, t) {
    do {
      var e = jv(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, w = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        w = l;
        return;
      }
      w = l = e;
    } while (l !== null);
    Nl = 6, w = null;
  }
  function Ws(l, t, e, a, u, n, c, f, o, d, E, T) {
    l.cancelPendingCommit = null;
    do
      pc();
    while (Tl !== 0);
    if ((nl & 6) !== 0) throw Error(h(327));
    if (t !== null) {
      if (t === l.current) throw Error(h(177));
      l === vl && (w = vl = null, W = 0), ba = t, Zt = l, le = e, Zi = u, Zs = a, Wv(
        l,
        t,
        e,
        c,
        f,
        o,
        T
      );
    }
  }
  function Wv(l, t, e, a, u, n, c) {
    var f = t.lanes | t.childLanes;
    if (Gi = f, f |= Tf, T1(
      l,
      e,
      f,
      a,
      u,
      n
    ), tu = null, (e & 335544064) === e ? (eu = Nv(l), a = 10262) : (eu = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, td(dn, function() {
      return Li(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), mc = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = D.T, D.T = null, u = j.p, j.p = 2, n = nl, nl |= 4;
      try {
        Xv(l, t, e);
      } finally {
        nl = n, j.p = u, D.T = a;
      }
    }
    Tl = 1, mc ? lu = Td(
      c,
      l.containerInfo,
      eu,
      Xi,
      Qi,
      Fv,
      Vi,
      Li,
      $v
    ) : (Xi(), Qi(), Vi());
  }
  function $v(l) {
    if (Tl !== 0) {
      var t = Zt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function Fv() {
    Tl === 3 && (Tl = 0, Cs(ba, Zt), Tl = 4);
  }
  function Xi() {
    if (Tl === 1) {
      Tl = 0;
      var l = Zt, t = ba, e = le, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = D.T, D.T = null;
        var u = j.p;
        j.p = 2;
        var n = nl;
        nl |= 4;
        try {
          wu = dc = !1, Us(t, l, e), e = eo;
          var c = pr(l.containerInfo), f = e.focusedElem, o = e.selectionRange;
          if (c !== f && f && f.ownerDocument && _r(
            f.ownerDocument.documentElement,
            f
          )) {
            if (o !== null && yf(f)) {
              var d = o.start, E = o.end;
              if (E === void 0 && (E = d), "selectionStart" in f)
                f.selectionStart = d, f.selectionEnd = Math.min(
                  E,
                  f.value.length
                );
              else {
                var T = f.ownerDocument || document, s = T && T.defaultView || window;
                if (s.getSelection) {
                  var g = s.getSelection(), O = f.textContent.length, M = Math.min(o.start, O), V = o.end === void 0 ? M : Math.min(o.end, O);
                  !g.extend && M > V && (c = V, V = M, M = c);
                  var v = Or(
                    f,
                    M
                  ), r = Or(
                    f,
                    V
                  );
                  if (v && r && (g.rangeCount !== 1 || g.anchorNode !== v.node || g.anchorOffset !== v.offset || g.focusNode !== r.node || g.focusOffset !== r.offset)) {
                    var y = T.createRange();
                    y.setStart(v.node, v.offset), g.removeAllRanges(), M > V ? (g.addRange(y), g.extend(r.node, r.offset)) : (y.setEnd(r.node, r.offset), g.addRange(y));
                  }
                }
              }
            }
            for (T = [], g = f; g = g.parentNode; )
              g.nodeType === 1 && T.push({
                element: g,
                left: g.scrollLeft,
                top: g.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < T.length; f++) {
              var S = T[f];
              S.element.scrollLeft = S.left, S.element.scrollTop = S.top;
            }
          }
          vu = !!to, eo = to = null;
        } finally {
          nl = n, j.p = u, D.T = a;
        }
      }
      l.current = t, Tl = 2;
    }
  }
  function Qi() {
    if (Tl === 2) {
      Tl = 0;
      var l = Zt, t = ba, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = D.T, D.T = null;
        var a = j.p;
        j.p = 2;
        var u = nl;
        nl |= 4;
        try {
          Ns(l, t.alternate, t);
        } finally {
          nl = u, j.p = a, D.T = e;
        }
      }
      Tl = 3;
    }
  }
  function Vi() {
    if (Tl === 4 || Tl === 3) {
      Tl = 0;
      var l = lu;
      lu = null, s1();
      var t = Zt, e = ba, a = le, u = Zs, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Tl = 5 : (Tl = 0, ba = Zt = null, $s(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (je = null), Fc(a), e = e.stateNode, rt && typeof rt.onCommitFiberRoot == "function")
        try {
          rt.onCommitFiberRoot(
            yu,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = D.T, n = j.p, j.p = 2, D.T = null;
        try {
          for (var c = t.onRecoverableError, f = 0; f < u.length; f++) {
            var o = u[f];
            c(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          D.T = e, j.p = n;
        }
      }
      if (u = tu, c = eu, eu = null, u !== null && (tu = null, c === null && (c = []), l !== null))
        for (o = 0; o < u.length; o++)
          e = (0, u[o])(
            c
          ), e !== void 0 && l.finished.finally(e);
      (le & 3) !== 0 && pc(), te(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === zc ? Fu++ : (Fu = 0, zc = t) : (Fu = 0, zc = null), Iu(0);
    }
  }
  function $s(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Hu(t)));
  }
  function pc() {
    return lu !== null && (lu.skipTransition(), lu = null), Xi(), Qi(), Vi(), Li();
  }
  function Li() {
    if (Tl !== 5) return !1;
    var l = Zt, t = Gi;
    Gi = 0;
    var e = Fc(le), a = D.T, u = j.p;
    try {
      j.p = 32 > e ? 32 : e, D.T = null, e = Zi, Zi = null;
      var n = Zt, c = le;
      if (Tl = 0, ba = Zt = null, le = 0, (nl & 6) !== 0) throw Error(h(331));
      var f = nl;
      if (nl |= 4, Ys(n.current), Hs(
        n,
        n.current,
        c,
        e
      ), nl = f, Iu(0, !1), rt && typeof rt.onPostCommitFiberRoot == "function")
        try {
          rt.onPostCommitFiberRoot(yu, n);
        } catch {
        }
      return !0;
    } finally {
      j.p = u, D.T = a, $s(l, t);
    }
  }
  function Fs(l, t, e) {
    t = pt(e, t), t = fi(l.stateNode, t, 2), l = He(l, t, 2), l !== null && (Eu(l, 2), te(l));
  }
  function ol(l, t, e) {
    if (l.tag === 3)
      Fs(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Fs(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (je === null || !je.has(a))) {
            l = pt(e, l), e = wm(2), a = He(t, e, 2), a !== null && (km(
              e,
              a,
              t,
              l
            ), Eu(a, 2), te(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Ki(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new Lv();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (Yi = !0, u.add(e), l = Iv.bind(null, l, t, e), t.then(l, l));
  }
  function Iv(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, vl === l && (W & e) === e && ((Nl === 4 || Nl === 3 && (W & 62914560) === W && 300 > ot() - Sc) && (nl & 2) === 0 ? uu(l, 0) : Ec |= e, Pa === W && (Pa = 0)), te(l);
  }
  function Is(l, t) {
    t === 0 && (t = Go()), l = ua(l, t), l !== null && (Eu(l, t), te(l));
  }
  function Pv(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), Is(l, e);
  }
  function ld(l, t) {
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
        throw Error(h(314));
    }
    a !== null && a.delete(t), Is(l, e);
  }
  function td(l, t) {
    return wc(l, t);
  }
  var cu = null, fu = null, Ji = !1, Ac = !1, wi = !1, Qe = 0;
  function te(l) {
    l !== fu && l.next === null && (fu === null ? cu = fu = l : fu = fu.next = l), Ac = !0, Ji || (Ji = !0, ad());
  }
  function Iu(l, t) {
    if (!wi && Ac) {
      wi = !0;
      do
        for (var e = !1, a = cu; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var c = a.suspendedLanes, f = a.pingedLanes;
              n = (1 << 31 - mt(42 | l) + 1) - 1, n &= u & ~(c & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, e0(a, n));
          } else
            n = W, n = En(
              a,
              a === vl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || gu(a, n) || (e = !0, e0(a, n));
          a = a.next;
        }
      while (e);
      wi = !1;
    }
  }
  function ed() {
    Ps();
  }
  function Ps() {
    Ac = Ji = !1;
    var l = 0;
    Qe !== 0 && dd() && (l = Qe);
    for (var t = ot(), e = null, a = cu; a !== null; ) {
      var u = a.next, n = l0(a, t);
      n === 0 ? (a.next = null, e === null ? cu = u : e.next = u, u === null && (fu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (Ac = !0)), a = u;
    }
    Tl !== 0 && Tl !== 5 || Iu(l), Qe !== 0 && (Qe = 0);
  }
  function l0(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var c = 31 - mt(n), f = 1 << c, o = u[c];
      o === -1 ? ((f & e) === 0 || (f & a) !== 0) && (u[c] = b1(f, t)) : o <= t && (l.expiredLanes |= f), n &= ~f;
    }
    if (t = vl, e = W, e = En(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (il === 2 || il === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && kc(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || gu(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && kc(a), Fc(e)) {
        case 2:
        case 8:
          e = qo;
          break;
        case 32:
          e = dn;
          break;
        case 268435456:
          e = Yo;
          break;
        default:
          e = dn;
      }
      return a = t0.bind(null, l), e = wc(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && kc(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function t0(l, t) {
    if (Tl !== 0 && Tl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (pc() && l.callbackNode !== e)
      return null;
    var a = W;
    return a = En(
      l,
      l === vl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (js(l, a, t), l0(l, ot()), l.callbackNode != null && l.callbackNode === e ? t0.bind(null, l) : null);
  }
  function e0(l, t) {
    if (pc()) return null;
    js(l, t, !0);
  }
  function ad() {
    yd(function() {
      (nl & 6) !== 0 ? wc(
        Ro,
        ed
      ) : Ps();
    });
  }
  function ki() {
    if (Qe === 0) {
      var l = ra;
      l === 0 && (l = hn, hn <<= 1, (hn & 261888) === 0 && (hn = 256)), Qe = l;
    }
    return Qe;
  }
  function a0(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Nn(l);
  }
  function ud(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = a0(
        (u[Pl] || null).action
      ), c = a.submitter;
      c && (t = (t = c[Pl] || null) ? a0(t.formAction) : c.getAttribute("formAction"), t !== null && (n = t, c = null));
      var f = new An(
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
                  var o = new FormData(u, c);
                  ei(
                    e,
                    {
                      pending: !0,
                      data: o,
                      method: u.method,
                      action: n
                    },
                    null,
                    o
                  );
                }
              } else
                typeof n == "function" && (f.preventDefault(), o = new FormData(u, c), ei(
                  e,
                  {
                    pending: !0,
                    data: o,
                    method: u.method,
                    action: n
                  },
                  n,
                  o
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Wi = 0; Wi < bf.length; Wi++) {
    var $i = bf[Wi], nd = $i.toLowerCase(), cd = $i[0].toUpperCase() + $i.slice(1);
    qt(
      nd,
      "on" + cd
    );
  }
  qt(Ur, "onAnimationEnd"), qt(Dr, "onAnimationIteration"), qt(Cr, "onAnimationStart"), qt("dblclick", "onDoubleClick"), qt("focusin", "onFocus"), qt("focusout", "onBlur"), qt(hv, "onTransitionRun"), qt(yv, "onTransitionStart"), qt(gv, "onTransitionCancel"), qt(Hr, "onTransitionEnd"), Ua("onMouseEnter", ["mouseout", "mouseover"]), Ua("onMouseLeave", ["mouseout", "mouseover"]), Ua("onPointerEnter", ["pointerout", "pointerover"]), Ua("onPointerLeave", ["pointerout", "pointerover"]), ta(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ta(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ta("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ta(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ta(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ta(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Pu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), fd = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Pu)
  );
  function u0(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var c = a.length - 1; 0 <= c; c--) {
            var f = a[c], o = f.instance, d = f.currentTarget;
            if (f = f.listener, o !== n && u.isPropagationStopped())
              break l;
            n = f, u.currentTarget = d;
            try {
              n(u);
            } catch (E) {
              Dn(E);
            }
            u.currentTarget = null, n = o;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (f = a[c], o = f.instance, d = f.currentTarget, f = f.listener, o !== n && u.isPropagationStopped())
              break l;
            n = f, u.currentTarget = d;
            try {
              n(u);
            } catch (E) {
              Dn(E);
            }
            u.currentTarget = null, n = o;
          }
      }
    }
  }
  function k(l, t) {
    var e = t[Vo];
    e === void 0 && (e = t[Vo] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (n0(t, l, 2, !1), e.add(a));
  }
  function Fi(l, t, e) {
    var a = 0;
    t && (a |= 4), n0(
      e,
      l,
      a,
      t
    );
  }
  var Mc = "_reactListening" + Math.random().toString(36).slice(2);
  function Ii(l) {
    if (!l[Mc]) {
      l[Mc] = !0, Jo.forEach(function(e) {
        e !== "selectionchange" && (fd.has(e) || Fi(e, !1, l), Fi(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Mc] || (t[Mc] = !0, Fi("selectionchange", !1, t));
    }
  }
  function n0(l, t, e, a) {
    switch (k0(t)) {
      case 2:
        var u = Pd;
        break;
      case 8:
        u = lh;
        break;
      default:
        u = So;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !nf || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function Pi(l, t, e, a, u) {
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
              var o = c.tag;
              if ((o === 3 || o === 4) && c.stateNode.containerInfo === u)
                return;
              c = c.return;
            }
          for (; f !== null; ) {
            if (c = la(f), c === null) return;
            if (o = c.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = n = c;
              continue l;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    nr(function() {
      var d = n, E = af(e), T = [];
      l: {
        var s = Rr.get(l);
        if (s !== void 0) {
          var g = An, O = l;
          switch (l) {
            case "keypress":
              if (_n(e) === 0) break l;
            case "keydown":
            case "keyup":
              g = K1;
              break;
            case "focusin":
              O = "focus", g = rf;
              break;
            case "focusout":
              O = "blur", g = rf;
              break;
            case "beforeblur":
            case "afterblur":
              g = rf;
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
              g = ir;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              g = R1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              g = $1;
              break;
            case Ur:
            case Dr:
            case Cr:
              g = B1;
              break;
            case Hr:
              g = I1;
              break;
            case "scroll":
            case "scrollend":
              g = C1;
              break;
            case "wheel":
              g = lv;
              break;
            case "copy":
            case "cut":
            case "paste":
              g = Z1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              g = rr;
              break;
            case "submit":
              g = k1;
              break;
            case "toggle":
            case "beforetoggle":
              g = ev;
          }
          var M = (t & 4) !== 0, V = !M && (l === "scroll" || l === "scrollend"), v = M ? s !== null ? s + "Capture" : null : s;
          M = [];
          for (var r = d, y; r !== null; ) {
            var S = r;
            if (y = S.stateNode, S = S.tag, S !== 5 && S !== 26 && S !== 27 || y === null || v === null || (S = Tu(r, v), S != null && M.push(
              ln(r, S, y)
            )), V) break;
            r = r.return;
          }
          0 < M.length && (s = new g(
            s,
            O,
            null,
            e,
            E
          ), T.push({ event: s, listeners: M }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (g = l === "mouseover" || l === "pointerover", s = l === "mouseout" || l === "pointerout", g && e !== ef && (O = e.relatedTarget || e.fromElement) && (la(O) || O[pa]))
            break l;
          (s || g) && (O = E.window === E ? E : (g = E.ownerDocument) ? g.defaultView || g.parentWindow : window, s ? (g = e.relatedTarget || e.toElement, s = d, g = g ? la(g) : null, g !== null && (V = Sl(g), M = g.tag, g !== V || M !== 5 && M !== 27 && M !== 6) && (g = null)) : (s = null, g = d), s !== g && (M = ir, S = "onMouseLeave", v = "onMouseEnter", r = "mouse", (l === "pointerout" || l === "pointerover") && (M = rr, S = "onPointerLeave", v = "onPointerEnter", r = "pointer"), V = s == null ? O : bu(s), y = g == null ? O : bu(g), O = new M(
            S,
            r + "leave",
            s,
            e,
            E
          ), O.target = V, O.relatedTarget = y, S = null, la(E) === d && (M = new M(
            v,
            r + "enter",
            g,
            e,
            E
          ), M.target = y, M.relatedTarget = V, S = M), V = S, M = s && g ? ft(
            s,
            g,
            id
          ) : null, s !== null && c0(
            T,
            O,
            s,
            M,
            !1
          ), g !== null && V !== null && c0(
            T,
            V,
            g,
            M,
            !0
          )));
        }
        l: {
          if (s = d ? bu(d) : window, g = s.nodeName && s.nodeName.toLowerCase(), g === "select" || g === "input" && s.type === "file")
            var A = Er;
          else if (yr(s))
            if (Sr)
              A = sv;
            else {
              A = rv;
              var $ = ov;
            }
          else
            g = s.nodeName, !g || g.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? d && tf(d.elementType) && (A = Er) : A = mv;
          if (A && (A = A(l, d))) {
            gr(
              T,
              A,
              e,
              E
            );
            break l;
          }
          $ && $(l, s, d);
        }
        switch ($ = d ? bu(d) : window, l) {
          case "focusin":
            (yr($) || $.contentEditable === "true") && (Ya = $, gf = d, Uu = null);
            break;
          case "focusout":
            Uu = gf = Ya = null;
            break;
          case "mousedown":
            Ef = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ef = !1, Ar(T, e, E);
            break;
          case "selectionchange":
            if (dv) break;
          case "keydown":
          case "keyup":
            Ar(T, e, E);
        }
        var C;
        if (sf)
          l: {
            switch (l) {
              case "compositionstart":
                var q = "onCompositionStart";
                break l;
              case "compositionend":
                q = "onCompositionEnd";
                break l;
              case "compositionupdate":
                q = "onCompositionUpdate";
                break l;
            }
            q = void 0;
          }
        else
          qa ? dr(l, e) && (q = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (q = "onCompositionStart");
        q && (mr && e.locale !== "ko" && (qa || q !== "onCompositionStart" ? q === "onCompositionEnd" && qa && (C = cr()) : (Ne = E, cf = "value" in Ne ? Ne.value : Ne.textContent, qa = !0)), $ = Uc(d, q), 0 < $.length && (q = new or(
          q,
          l,
          null,
          e,
          E
        ), T.push({ event: q, listeners: $ }), C ? q.data = C : (C = hr(e), C !== null && (q.data = C)))), (C = uv ? nv(l, e) : cv(l, e)) && (q = Uc(d, "onBeforeInput"), 0 < q.length && ($ = new or(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          E
        ), T.push({
          event: $,
          listeners: q
        }), $.data = C)), ud(
          T,
          l,
          d,
          e,
          E
        );
      }
      u0(T, t);
    });
  }
  function ln(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function Uc(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = Tu(l, e), u != null && a.unshift(
        ln(l, u, n)
      ), u = Tu(l, t), u != null && a.push(
        ln(l, u, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function id(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function c0(l, t, e, a, u) {
    for (var n = t._reactName, c = []; e !== null && e !== a; ) {
      var f = e, o = f.alternate, d = f.stateNode;
      if (f = f.tag, o !== null && o === a) break;
      f !== 5 && f !== 26 && f !== 27 || d === null || (o = d, u ? (d = Tu(e, n), d != null && c.unshift(
        ln(e, d, o)
      )) : u || (d = Tu(e, n), d != null && c.push(
        ln(e, d, o)
      ))), e = e.return;
    }
    c.length !== 0 && l.push({ event: t, listeners: c });
  }
  var od = /\r\n?/g, rd = /\u0000|\uFFFD/g;
  function f0(l) {
    return (typeof l == "string" ? l : "" + l).replace(od, `
`).replace(rd, "");
  }
  function i0(l, t) {
    return t = f0(t), f0(l) === t;
  }
  function rl(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Ca(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Ca(l, "" + a);
        else return;
        break;
      case "className":
        zn(l, "class", a);
        break;
      case "tabIndex":
        zn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        zn(l, e, a);
        break;
      case "style":
        ar(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          zn(l, "data", a);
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
        a = Nn(a), l.setAttribute(e, a);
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
          typeof n == "function" && (e === "formAction" ? (t !== "input" && rl(l, t, "name", u.name, u, null), rl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), rl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), rl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (rl(l, t, "encType", u.encType, u, null), rl(l, t, "method", u.method, u, null), rl(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Nn(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Kt);
        return;
      case "onScroll":
        a != null && k("scroll", l);
        return;
      case "onScrollEnd":
        a != null && k("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(h(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(h(60));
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
        e = Nn(a), l.setAttributeNS(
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
        k("beforetoggle", l), k("toggle", l), Tn(l, "popover", a);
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
        Tn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = U1.get(e) || e, Tn(l, e, a);
        else return;
    }
    el = !0;
  }
  function lo(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        ar(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(h(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(h(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ca(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ca(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && k("scroll", l);
        return;
      case "onScrollEnd":
        a != null && k("scrollend", l);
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
        if (!wo.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[Pl] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            el = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : Tn(l, e, a);
          }
        return;
    }
    el = !0;
  }
  function Kl(l, t, e) {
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
        k("error", l), k("load", l);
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
                  throw Error(h(137, t));
                default:
                  rl(l, t, n, c, e, null);
              }
          }
        u && rl(l, t, "srcSet", e.srcSet, e, null), a && rl(l, t, "src", e.src, e, null);
        return;
      case "input":
        k("invalid", l);
        var f = n = c = u = null, o = null, d = null;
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
                  o = E;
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
                    throw Error(h(137, t));
                  break;
                default:
                  rl(l, t, a, E, e, null);
              }
          }
        Po(
          l,
          n,
          f,
          o,
          d,
          c,
          u,
          !1
        );
        return;
      case "select":
        k("invalid", l), a = c = n = null;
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
                rl(l, t, u, f, e, null);
            }
        t = n, e = c, l.multiple = !!a, t != null ? Da(l, !!a, t, !1) : e != null && Da(l, !!a, e, !0);
        return;
      case "textarea":
        k("invalid", l), n = u = a = null;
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
                if (f != null) throw Error(h(91));
                break;
              default:
                rl(l, t, c, f, e, null);
            }
        tr(l, a, u, n);
        return;
      case "option":
        for (o in e)
          e.hasOwnProperty(o) && (a = e[o], a != null) && (o === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : rl(l, t, o, a, e, null));
        return;
      case "dialog":
        k("beforetoggle", l), k("toggle", l), k("cancel", l), k("close", l);
        break;
      case "iframe":
      case "object":
        k("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Pu.length; a++)
          k(Pu[a], l);
        break;
      case "image":
        k("error", l), k("load", l);
        break;
      case "details":
        k("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        k("error", l), k("load", l);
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
                throw Error(h(137, t));
              default:
                rl(l, t, d, a, e, null);
            }
        return;
      default:
        if (tf(t)) {
          for (E in e)
            e.hasOwnProperty(E) && (a = e[E], a !== void 0 && lo(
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
      e.hasOwnProperty(f) && (a = e[f], a != null && rl(l, t, f, a, e, null));
  }
  var md = {};
  function sd(l, t, e, a) {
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
        var u = null, n = null, c = null, f = null, o = null, d = null, E = null;
        for (g in e) {
          var T = e[g];
          if (e.hasOwnProperty(g) && T != null)
            switch (g) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = T;
              default:
                a.hasOwnProperty(g) || rl(l, t, g, null, a, T);
            }
        }
        for (var s in a) {
          var g = a[s];
          if (T = e[s], a.hasOwnProperty(s) && (g != null || T != null))
            switch (s) {
              case "type":
                g !== T && (el = !0), n = g;
                break;
              case "name":
                g !== T && (el = !0), u = g;
                break;
              case "checked":
                g !== T && (el = !0), d = g;
                break;
              case "defaultChecked":
                g !== T && (el = !0), E = g;
                break;
              case "value":
                g !== T && (el = !0), c = g;
                break;
              case "defaultValue":
                g !== T && (el = !0), f = g;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(h(137, t));
                break;
              default:
                g !== T && rl(
                  l,
                  t,
                  s,
                  g,
                  a,
                  T
                );
            }
        }
        Pc(
          l,
          c,
          f,
          o,
          d,
          E,
          n,
          u
        );
        return;
      case "select":
        g = c = f = s = null;
        for (n in e)
          if (o = e[n], e.hasOwnProperty(n) && o != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                g = o;
              default:
                a.hasOwnProperty(n) || rl(
                  l,
                  t,
                  n,
                  null,
                  a,
                  o
                );
            }
        for (u in a)
          if (n = a[u], o = e[u], a.hasOwnProperty(u) && (n != null || o != null))
            switch (u) {
              case "value":
                n !== o && (el = !0), s = n;
                break;
              case "defaultValue":
                n !== o && (el = !0), f = n;
                break;
              case "multiple":
                n !== o && (el = !0), c = n;
              default:
                n !== o && rl(
                  l,
                  t,
                  u,
                  n,
                  a,
                  o
                );
            }
        t = f, e = c, a = g, s != null ? Da(l, !!e, s, !1) : !!a != !!e && (t != null ? Da(l, !!e, t, !0) : Da(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        g = s = null;
        for (f in e)
          if (u = e[f], e.hasOwnProperty(f) && u != null && !a.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                rl(l, t, f, null, a, u);
            }
        for (c in a)
          if (u = a[c], n = e[c], a.hasOwnProperty(c) && (u != null || n != null))
            switch (c) {
              case "value":
                u !== n && (el = !0), s = u;
                break;
              case "defaultValue":
                u !== n && (el = !0), g = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(h(91));
                break;
              default:
                u !== n && rl(l, t, c, u, a, n);
            }
        lr(l, s, g);
        return;
      case "option":
        for (var O in e)
          s = e[O], e.hasOwnProperty(O) && s != null && !a.hasOwnProperty(O) && (O === "selected" ? l.selected = !1 : rl(
            l,
            t,
            O,
            null,
            a,
            s
          ));
        for (o in a)
          s = a[o], g = e[o], a.hasOwnProperty(o) && s !== g && (s != null || g != null) && (o === "selected" ? (s !== g && (el = !0), l.selected = s && typeof s != "function" && typeof s != "symbol") : rl(
            l,
            t,
            o,
            s,
            a,
            g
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
          s = e[M], e.hasOwnProperty(M) && s != null && !a.hasOwnProperty(M) && rl(l, t, M, null, a, s);
        for (d in a)
          if (s = a[d], g = e[d], a.hasOwnProperty(d) && s !== g && (s != null || g != null))
            switch (d) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (s != null)
                  throw Error(h(137, t));
                break;
              default:
                rl(
                  l,
                  t,
                  d,
                  s,
                  a,
                  g
                );
            }
        return;
      default:
        if (tf(t)) {
          for (var V in e)
            s = e[V], e.hasOwnProperty(V) && s !== void 0 && !a.hasOwnProperty(V) && lo(
              l,
              t,
              V,
              void 0,
              a,
              s
            );
          for (E in a)
            s = a[E], g = e[E], !a.hasOwnProperty(E) || s === g || s === void 0 && g === void 0 || lo(
              l,
              t,
              E,
              s,
              a,
              g
            );
          return;
        }
    }
    for (var v in e)
      s = e[v], e.hasOwnProperty(v) && s != null && !a.hasOwnProperty(v) && rl(l, t, v, null, a, s);
    for (T in a)
      s = a[T], g = e[T], !a.hasOwnProperty(T) || s === g || s == null && g == null || rl(l, t, T, s, a, g);
  }
  function o0(l) {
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
  function vd() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, c = u.initiatorType, f = u.duration;
        if (n && f && o0(c)) {
          for (c = 0, f = u.responseEnd, a += 1; a < e.length; a++) {
            var o = e[a], d = o.startTime;
            if (d > f) break;
            var E = o.transferSize, T = o.initiatorType;
            E && o0(T) && (o = o.responseEnd, c += E * (o < f ? 1 : (f - d) / (o - d)));
          }
          if (--a, t += 8 * (n + c) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var to = null, eo = null;
  function tn(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function r0(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function m0(l, t) {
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
  function s0(l, t, e, a) {
    return e = tn(
      e
    ).createElement(l), e[jl] = a, e[Pl] = t, Kl(e, l, t), ql(e), e;
  }
  function ao(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var uo = null;
  function dd() {
    var l = window.event;
    return l && l.type === "popstate" ? l === uo ? !1 : (uo = l, !0) : (uo = null, !1);
  }
  var no = typeof setTimeout == "function" ? setTimeout : void 0, hd = typeof clearTimeout == "function" ? clearTimeout : void 0, v0 = typeof Promise == "function" ? Promise : void 0, d0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : no, yd = typeof queueMicrotask == "function" ? queueMicrotask : typeof v0 < "u" ? function(l) {
    return v0.resolve(null).then(l).catch(gd);
  } : no;
  function gd(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Ve(l) {
    return l === "head";
  }
  function h0(l, t) {
    var e = t, a = 0;
    do {
      var u = e.nextSibling;
      if (l.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(u), du(t);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          vo(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, vo(e);
          for (var n = e.firstChild; n; ) {
            var c = n.nextSibling, f = n.nodeName;
            n[Su] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = c;
          }
        } else
          e === "body" && vo(l.ownerDocument.body);
      e = u;
    } while (e);
    du(t);
  }
  function y0(l, t) {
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
  function g0(l, t, e) {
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
  function E0(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Ed(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function co(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return Ed(t, e, l);
  }
  function Sd(l) {
    return l.documentElement.clientHeight;
  }
  function bd(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function Td(l, t, e, a, u, n, c, f, o) {
    var d = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var E = d.startViewTransition({
        update: function() {
          var s = d.defaultView, g = s.navigation && s.navigation.transition, O = d.fonts.status;
          a();
          var M = [];
          if (O === "loaded" && (Sd(d), d.fonts.status === "loading" && M.push(d.fonts.ready)), O = M.length, l !== null)
            for (var V = l.suspenseyImages, v = 0, r = 0; r < V.length; r++) {
              var y = V[r];
              if (!y.complete) {
                var S = y.getBoundingClientRect();
                if (0 < S.bottom && 0 < S.right && S.top < s.innerHeight && S.left < s.innerWidth) {
                  if (v += x0(y), v > Hc) {
                    M.length = O;
                    break;
                  }
                  y = new Promise(
                    bd.bind(y)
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
            ]).then(u, u), (g ? Promise.allSettled([g.finished, s]) : s).then(n, n);
          if (u(), g)
            return g.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      d.__reactViewTransition = E;
      var T = [];
      return E.ready.then(
        function() {
          for (var s = d.documentElement.getAnimations({
            subtree: !0
          }), g = 0; g < s.length; g++) {
            var O = s[g], M = O.effect, V = M.pseudoElement;
            if (V != null && V.startsWith("::view-transition")) {
              T.push(O), O = M.getKeyframes();
              for (var v = V = void 0, r = !0, y = 0; y < O.length; y++) {
                var S = O[y], A = S.width;
                if (V === void 0) V = A;
                else if (V !== A) {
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
              r && V !== void 0 && v !== void 0 && (M.setKeyframes(O), r = getComputedStyle(
                M.target,
                M.pseudoElement
              ), r.width !== V || r.height !== v) && (r = O[0], r.width = V, r.height = v, r = O[O.length - 1], r.width = V, r.height = v, M.setKeyframes(O));
            }
          }
          c();
        },
        function(s) {
          d.__reactViewTransition === E && (d.__reactViewTransition = null);
          try {
            typeof s == "object" && s !== null && s.name === "InvalidStateError" && (s.message === "View transition was skipped because document visibility state is hidden." || s.message === "Skipping view transition because document visibility state has become hidden." || s.message === "Skipping view transition because viewport size changed." || s.message === "Transition was aborted because of invalid state") && (s = null), s !== null && o(s);
          } finally {
            a(), u(), c();
          }
        }
      ), E.finished.finally(function() {
        for (var s = 0; s < T.length; s++)
          T[s].cancel();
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
    return t = typeof t == "number" ? { duration: t } : J({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, Ta.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, Ta.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function S0(l) {
    return {
      name: l,
      group: new Ta("group", l),
      imagePair: new Ta("image-pair", l),
      old: new Ta("old", l),
      new: new Ta("new", l)
    };
  }
  function St(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  St.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (T0(n, l, t, e) === -1) {
        var c = this, f = t;
        e != null && typeof e != "boolean" && e.once === !0 && (f = function(o) {
          c.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, o) : t.handleEvent(o);
        }), a !== null && (u = c.removeEventListener.bind(
          c,
          l,
          t,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = iu(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: f,
          cleanup: u
        }), b(
          this._fragmentFiber.child,
          !1,
          zd,
          l,
          f,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function zd(l, t, e, a) {
    return hl(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  St.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = T0(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = iu(u.optionsOrUseCapture), b(
        this._fragmentFiber.child,
        !1,
        Nd,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function Nd(l, t, e, a) {
    return hl(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function iu(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function b0(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function T0(l, t, e, a) {
    if (l.length === 0) return -1;
    a = b0(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && b0(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  St.prototype.dispatchEvent = function(l) {
    var t = B(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = hl(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            iu(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            iu(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, St.prototype.focus = function(l) {
    b(
      this._fragmentFiber.child,
      !0,
      z0,
      l,
      void 0,
      void 0
    );
  };
  function z0(l, t) {
    return l.tag === 6 ? !1 : (l = hl(l), Yd(l, t));
  }
  St.prototype.focusLast = function(l) {
    var t = [];
    b(
      this._fragmentFiber.child,
      !0,
      fo,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !z0(t[e], l); e--) ;
  };
  function fo(l, t) {
    return t.push(l), !1;
  }
  St.prototype.blur = function() {
    var l = B(
      this._fragmentFiber
    );
    l !== null && (l = hl(l), l = tn(l).activeElement, l !== null && b(
      this._fragmentFiber.child,
      !1,
      Od,
      l,
      void 0,
      void 0
    ));
  };
  function Od(l, t) {
    return l.tag === 6 ? !1 : (l = hl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  St.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), b(
      this._fragmentFiber.child,
      !1,
      _d,
      l,
      void 0,
      void 0
    );
  };
  function _d(l, t) {
    return l.tag === 6 || (l = hl(l), t.observe(l)), !1;
  }
  St.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), b(
        this._fragmentFiber.child,
        !1,
        pd,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < xt.length; e++) {
        var a = xt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : xt[t++] = a;
      }
      xt.length = t;
    }
  };
  function pd(l, t) {
    return l.tag === 6 || (l = hl(l), t.unobserve(l)), !1;
  }
  var xt = [], io = !1;
  function Ad(l, t, e) {
    xt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), io || (io = !0, Bd(function() {
      io = !1;
      var a = xt;
      xt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  St.prototype.getClientRects = function() {
    var l = [];
    return b(
      this._fragmentFiber.child,
      !1,
      Md,
      l,
      void 0,
      void 0
    ), l;
  };
  function Md(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = hl(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  St.prototype.getRootNode = function(l) {
    var t = B(
      this._fragmentFiber
    );
    return t === null ? this : hl(t).getRootNode(l);
  }, St.prototype.compareDocumentPosition = function(l) {
    var t = B(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    b(
      this._fragmentFiber.child,
      !1,
      fo,
      e,
      void 0,
      void 0
    );
    var a = hl(t);
    if (e.length === 0) {
      if (e = a, Hl(this._fragmentFiber)) {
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
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = nt(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = hl(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = hl(e[0]), u = hl(e[e.length - 1]);
    var n = Hl(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = t.compareDocumentPosition(l), f = u.compareDocumentPosition(l), o = c & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && n && c & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || o || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Ud(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Ud(l, t, e, a, u) {
    var n = la(u);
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
        for (n = t, t = B(t); n !== null; ) {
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = ft(
      e,
      n,
      Xt
    ), t === null ? t = !1 : (b(
      t,
      !0,
      $e,
      n,
      e
    ), n = Tt, Tt = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = ft(
      a,
      n,
      Xt
    ), t === null ? t = !1 : (b(
      t,
      !0,
      jt,
      n,
      a
    ), n = Tt, ct = Tt = null, t = n !== null)), t) : !1;
  }
  function N0(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  St.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(h(566));
    var t = [];
    b(
      this._fragmentFiber.child,
      !1,
      fo,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = nt(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || B(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = hl(a), N0(l, e);
        return;
      }
      if (a = hl(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = hl(u), N0(u, e)) : hl(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function Dd(l, t) {
    return l = hl(l), O0(l, t), !1;
  }
  function O0(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function _0(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.addEventListener(
          u.type,
          u.attachedListener,
          iu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      for (var c = 0, f = 0; f < xt.length; f++) {
        var o = xt[f];
        (o.fragmentInstance !== t || o.observer !== n || o.instance !== l) && (xt[c++] = o);
      }
      xt.length = c, n.observe(l);
    }), O0(l, t));
  }
  function Cd(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.removeEventListener(
          u.type,
          u.attachedListener,
          iu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? Ad(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function oo(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          oo(e), bn(e);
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
  function Hd(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var u = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[Su])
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
      if (l = Ct(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Rd(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Ct(l.nextSibling), l === null)) return null;
    return l;
  }
  function p0(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ct(l.nextSibling), l === null)) return null;
    return l;
  }
  function ro(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function mo(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function qd(l, t) {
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
  function Ct(l) {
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
  var so = null;
  function A0(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return Ct(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function M0(l) {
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
  function Yd(l, t) {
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
  function Bd(l) {
    d0(function() {
      d0(function(t) {
        return l(t);
      });
    });
  }
  function U0(l, t, e) {
    switch (t = tn(e), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(h(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(h(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(h(454));
        return l;
      default:
        throw Error(h(451));
    }
  }
  function D0(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && rl(l, t, a, null, md, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Kt && (l.onclick = null), bn(l);
  }
  function vo(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    bn(l);
  }
  var Ht = /* @__PURE__ */ new Map(), C0 = /* @__PURE__ */ new Set();
  function en(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var Ee = j.d;
  j.d = {
    f: Gd,
    r: Zd,
    D: xd,
    C: jd,
    L: Xd,
    m: Qd,
    X: Ld,
    S: Vd,
    M: Kd
  };
  function Gd() {
    var l = Ee.f(), t = Nc();
    return l || t;
  }
  function Zd(l) {
    var t = Aa(l);
    t !== null && t.tag === 5 && t.type === "form" ? Rm(t) : Ee.r(l);
  }
  var ou = typeof document > "u" ? null : document;
  function H0(l, t, e) {
    var a = ou;
    if (a && typeof t == "string" && t) {
      var u = Ot(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), C0.has(u) || (C0.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), Kl(t, "link", l), ql(t), a.head.appendChild(t)));
    }
  }
  function xd(l) {
    Ee.D(l), H0("dns-prefetch", l, null);
  }
  function jd(l, t) {
    Ee.C(l, t), H0("preconnect", l, t);
  }
  function Xd(l, t, e) {
    Ee.L(l, t, e);
    var a = ou;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + Ot(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + Ot(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + Ot(
        e.imageSizes
      ) + '"]')) : u += '[href="' + Ot(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = ru(l);
          break;
        case "script":
          n = mu(l);
      }
      if (!(Ht.has(n) || (l = J(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Ht.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(an(n)) || t === "script" && a.querySelector(un(n))))) {
        var c = a.createElement("link");
        Kl(c, "link", l), t === "style" && (c[Sn] = !0, c.onload = c.onerror = function() {
          Ko(c);
        }), ql(c), a.head.appendChild(c);
      }
    }
  }
  function Qd(l, t) {
    Ee.m(l, t);
    var e = ou;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + Ot(a) + '"][href="' + Ot(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = mu(l);
      }
      if (!Ht.has(n) && (l = J({ rel: "modulepreload", href: l }, t), Ht.set(n, l), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(un(n)))
              return;
        }
        a = e.createElement("link"), Kl(a, "link", l), ql(a), e.head.appendChild(a);
      }
    }
  }
  function Vd(l, t, e) {
    Ee.S(l, t, e);
    var a = ou;
    if (a && l) {
      var u = Ma(a).hoistableStyles, n = ru(l);
      t = t || "default";
      var c = u.get(n);
      if (!c) {
        var f = { loading: 0, preload: null };
        if (c = a.querySelector(
          an(n)
        ))
          f.loading = 5;
        else {
          l = J(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Ht.get(n)) && ho(l, e);
          var o = c = a.createElement("link");
          ql(o), Kl(o, "link", l), o._p = new Promise(function(d, E) {
            o.onload = d, o.onerror = E;
          }), o.addEventListener("load", function() {
            f.loading |= 1;
          }), o.addEventListener("error", function() {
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
  function Ld(l, t) {
    Ee.X(l, t);
    var e = ou;
    if (e && l) {
      var a = Ma(e).hoistableScripts, u = mu(l), n = a.get(u);
      n || (n = e.querySelector(un(u)), n || (l = J({ src: l, async: !0 }, t), (t = Ht.get(u)) && yo(l, t), n = e.createElement("script"), ql(n), Kl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Kd(l, t) {
    Ee.M(l, t);
    var e = ou;
    if (e && l) {
      var a = Ma(e).hoistableScripts, u = mu(l), n = a.get(u);
      n || (n = e.querySelector(un(u)), n || (l = J({ src: l, async: !0, type: "module" }, t), (t = Ht.get(u)) && yo(l, t), n = e.createElement("script"), ql(n), Kl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function R0(l, t, e, a) {
    var u = (u = be.current) ? en(u) : null;
    if (!u) throw Error(h(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = ru(e.href), t = Ma(
          u
        ).hoistableStyles, a = t.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = ru(e.href);
          var n = Ma(
            u
          ).hoistableStyles, c = n.get(l);
          if (c || (u = u.ownerDocument || u, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, c), (n = u.querySelector(
            an(l)
          )) ? n._p || (c.instance = n, c.state.loading = 5) : (n = Ht.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Ht.set(l, n)), Jd(
            u,
            l,
            n,
            c.state
          ))), t && a === null)
            throw Error(h(528, ""));
          return c;
        }
        if (t && a !== null)
          throw Error(h(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = mu(e), t = Ma(
          u
        ).hoistableScripts, a = t.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(h(444, l));
    }
  }
  function ru(l) {
    return 'href="' + Ot(l) + '"';
  }
  function an(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function q0(l) {
    return J({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Jd(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Sn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[Sn] = !0, t.onload = t.onerror = Ko.bind(null, t), Kl(t, "link", e), ql(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function mu(l) {
    return '[src="' + Ot(l) + '"]';
  }
  function un(l) {
    return "script[async]" + l;
  }
  function Y0(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + Ot(e.href) + '"]'
          );
          if (a)
            return t.instance = a, ql(a), a;
          var u = J({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), ql(a), Kl(a, "style", u), Dc(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = ru(e.href);
          var n = l.querySelector(
            an(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, ql(n), n;
          a = q0(e), (u = Ht.get(u)) && ho(a, u), n = (l.ownerDocument || l).createElement("link"), ql(n);
          var c = n;
          return c._p = new Promise(function(f, o) {
            c.onload = f, c.onerror = o;
          }), Kl(n, "link", a), t.state.loading |= 4, Dc(n, e.precedence, l), t.instance = n;
        case "script":
          return n = mu(e.src), (u = l.querySelector(
            un(n)
          )) ? (t.instance = u, ql(u), u) : (a = e, (u = Ht.get(n)) && (a = J({}, e), yo(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), ql(u), Kl(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(h(443, t.type));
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
  function ho(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function yo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Cc = null;
  function B0(l, t, e) {
    if (Cc === null) {
      var a = /* @__PURE__ */ new Map(), u = Cc = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Cc, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[Su] || n[jl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = n.getAttribute(t) || "";
        c = l + c;
        var f = a.get(c);
        f ? f.push(n) : a.set(c, [n]);
      }
    }
    return a;
  }
  function go(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function wd(l, t, e) {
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
  function G0(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Z0(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function x0(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function j0(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += x0(t), l.suspenseyImages.push(t)), l = $d.bind(l), t.decode().then(l, l));
  }
  function kd(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = ru(a.href), n = t.querySelector(
          an(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = nn.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, ql(n);
          return;
        }
        n = t.ownerDocument || t, a = q0(a), (u = Ht.get(u)) && ho(a, u), n = n.createElement("link"), ql(n);
        var c = n;
        c._p = new Promise(function(f, o) {
          c.onload = f, c.onerror = o;
        }), Kl(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = nn.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Hc = 0;
  function Wd(l, t) {
    return l.stylesheets && l.count === 0 && qc(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && qc(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Hc === 0 && (Hc = 62500 * vd());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && qc(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Hc ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function X0(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) qc(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function nn() {
    this.count--, X0(this);
  }
  function $d() {
    this.imgCount--, X0(this);
  }
  var Rc = null;
  function qc(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Rc = /* @__PURE__ */ new Map(), t.forEach(Fd, l), Rc = null, nn.call(l));
  }
  function Fd(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Rc.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Rc.set(l, e);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var c = u[n];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (e.set(c.dataset.precedence, c), a = c);
        }
        a && e.set(null, a);
      }
      u = t.instance, c = u.getAttribute("data-precedence"), n = e.get(c) || a, n === a && e.set(null, u), e.set(c, u), this.count++, a = nn.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var su = {
    $$typeof: Rl,
    Provider: null,
    Consumer: null,
    _currentValue: ae,
    _currentValue2: ae,
    _threadCount: 0
  };
  function Id(l, t, e, a, u, n, c, f, o) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Wc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Wc(0), this.hiddenUpdates = Wc(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Q0(l, t, e, a, u, n, c, f, o, d, E, T) {
    return l = new Id(
      l,
      t,
      e,
      c,
      o,
      d,
      E,
      T,
      f
    ), t = 1, n === !0 && (t |= 24), n = lt(3, null, null, t), l.current = n, n.stateNode = l, t = Cf(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, Yf(n), l;
  }
  function V0(l) {
    return l ? (l = Za, l) : Za;
  }
  function L0(l, t, e, a, u, n) {
    u = V0(u), a.context === null ? a.context = u : a.pendingContext = u, a = Ce(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = He(l, a, t), e !== null && (ut(e, l, t), Bu(e, l, t));
  }
  function K0(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function Eo(l, t) {
    K0(l, t), (l = l.alternate) && K0(l, t);
  }
  function J0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = ua(l, 67108864);
      t !== null && ut(t, l, 67108864), Eo(l, 67108864);
    }
  }
  function w0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Et();
      t = $c(t);
      var e = ua(l, t);
      e !== null && ut(e, l, t), Eo(l, t);
    }
  }
  var vu = !0;
  function Pd(l, t, e, a) {
    var u = D.T;
    D.T = null;
    var n = j.p;
    try {
      j.p = 2, So(l, t, e, a);
    } finally {
      j.p = n, D.T = u;
    }
  }
  function lh(l, t, e, a) {
    var u = D.T;
    D.T = null;
    var n = j.p;
    try {
      j.p = 8, So(l, t, e, a);
    } finally {
      j.p = n, D.T = u;
    }
  }
  function So(l, t, e, a) {
    if (vu) {
      var u = bo(a);
      if (u === null)
        Pi(
          l,
          t,
          a,
          Yc,
          e
        ), W0(l, a);
      else if (eh(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (W0(l, a), t & 4 && -1 < th.indexOf(l)) {
        for (; u !== null; ) {
          var n = Aa(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var c = Pe(n.pendingLanes);
                  if (c !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; c; ) {
                      var o = 1 << 31 - mt(c);
                      f.entanglements[1] |= o, c &= ~o;
                    }
                    te(n), (nl & 6) === 0 && (bc = ot() + 500, Iu(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = ua(n, 2), f !== null && ut(f, n, 2), Nc(), Eo(n, 2);
            }
          if (n = bo(a), n === null && Pi(
            l,
            t,
            a,
            Yc,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        Pi(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function bo(l) {
    return l = af(l), To(l);
  }
  var Yc = null;
  function To(l) {
    if (Yc = null, l = la(l), l !== null) {
      var t = Sl(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = Zl(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = _l(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Yc = l, null;
  }
  function k0(l) {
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
        switch (v1()) {
          case Ro:
            return 2;
          case qo:
            return 8;
          case dn:
          case d1:
            return 32;
          case Yo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var zo = !1, Le = null, Ke = null, Je = null, cn = /* @__PURE__ */ new Map(), fn = /* @__PURE__ */ new Map(), we = [], th = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function W0(l, t) {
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
        cn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        fn.delete(t.pointerId);
    }
  }
  function on(l, t, e, a, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = Aa(t), t !== null && J0(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function eh(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return Le = on(
          Le,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return Ke = on(
          Ke,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return Je = on(
          Je,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return cn.set(
          n,
          on(
            cn.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, fn.set(
          n,
          on(
            fn.get(n) || null,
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
  function $0(l) {
    var t = la(l.target);
    if (t !== null) {
      var e = Sl(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = Zl(e), t !== null) {
            l.blockedOn = t, Qo(l.priority, function() {
              w0(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = _l(e), t !== null) {
            l.blockedOn = t, Qo(l.priority, function() {
              w0(e);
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
  function Bc(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = bo(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        ef = a, e.target.dispatchEvent(a), ef = null;
      } else
        return t = Aa(e), t !== null && J0(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function F0(l, t, e) {
    Bc(l) && e.delete(t);
  }
  function ah() {
    zo = !1, Le !== null && Bc(Le) && (Le = null), Ke !== null && Bc(Ke) && (Ke = null), Je !== null && Bc(Je) && (Je = null), cn.forEach(F0), fn.forEach(F0);
  }
  function Gc(l, t) {
    l.blockedOn === t && (l.blockedOn = null, zo || (zo = !0, z.unstable_scheduleCallback(
      z.unstable_NormalPriority,
      ah
    )));
  }
  var Zc = null;
  function I0(l) {
    Zc !== l && (Zc = l, z.unstable_scheduleCallback(
      z.unstable_NormalPriority,
      function() {
        Zc === l && (Zc = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (To(a || e) === null)
              continue;
            break;
          }
          var n = Aa(e);
          n !== null && (l.splice(t, 3), t -= 3, ei(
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
  function du(l) {
    function t(o) {
      return Gc(o, l);
    }
    Le !== null && Gc(Le, l), Ke !== null && Gc(Ke, l), Je !== null && Gc(Je, l), cn.forEach(t), fn.forEach(t);
    for (var e = 0; e < we.length; e++) {
      var a = we[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < we.length && (e = we[0], e.blockedOn === null); )
      $0(e), e.blockedOn === null && we.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], c = u[Pl] || null;
        if (typeof n == "function")
          c || I0(e);
        else if (c) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, c = n[Pl] || null)
              f = c.formAction;
            else if (To(u) !== null) continue;
          } else f = c.action;
          typeof f == "function" ? e[a + 1] = f : (e.splice(a, 3), a -= 3), I0(e);
        }
      }
  }
  function P0() {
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
  function No(l) {
    this._internalRoot = l;
  }
  xc.prototype.render = No.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(h(409));
    var e = t.current, a = Et();
    L0(e, a, l, t, null, null);
  }, xc.prototype.unmount = No.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      L0(l.current, 2, null, l, null, null), Nc(), t[pa] = null;
    }
  };
  function xc(l) {
    this._internalRoot = l;
  }
  xc.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Xo();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < we.length && t !== 0 && t < we[e].priority; e++) ;
      we.splice(e, 0, l), e === 0 && $0(l);
    }
  };
  var l1 = L.version;
  if (l1 !== "19.3.1")
    throw Error(
      h(
        527,
        l1,
        "19.3.1"
      )
    );
  j.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(h(188)) : (l = Object.keys(l).join(","), Error(h(268, l)));
    return l = Dl(t), l = l !== null ? G(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var uh = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: D,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var jc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!jc.isDisabled && jc.supportsFiber)
      try {
        yu = jc.inject(
          uh
        ), rt = jc;
      } catch {
      }
  }
  return rn.createRoot = function(l, t) {
    if (!dl(l)) throw Error(h(299));
    var e = !1, a = "", u = Vm, n = Lm, c = Km;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = Q0(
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
      P0
    ), l[pa] = t.current, Ii(l), new No(t);
  }, rn.hydrateRoot = function(l, t, e) {
    if (!dl(l)) throw Error(h(299));
    var a = !1, u = "", n = Vm, c = Lm, f = Km, o = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (c = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError), e.formState !== void 0 && (o = e.formState)), t = Q0(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      u,
      o,
      n,
      c,
      f,
      P0
    ), t.context = V0(null), e = t.current, a = Et(), a = $c(a), u = Ce(a), u.callback = null, He(e, u, a), e = a, t.current.lanes = e, Eu(t, e), te(t), l[pa] = t.current, Ii(l), new xc(t);
  }, rn.version = "19.3.1", rn;
}
var i1;
function vh() {
  if (i1) return _o.exports;
  i1 = 1;
  function z() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(z);
      } catch (L) {
        console.error(L);
      }
  }
  return z(), _o.exports = sh(), _o.exports;
}
var dh = vh();
const U = JSON.parse(document.getElementById("landing-data").textContent), Na = U.language === "fa" ? "fa" : "en", _ = {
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
    eyebrow: "THE CHARSU SHOPPING JOURNEY",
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
    eyebrow: "مسیر خرید در CHARSU",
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
}[Na];
Na === "en" ? _.title = ["From your cart.", "To your door."] : _.title = ["از سبد خرید.", "تا درِ خانه."];
const We = new Intl.NumberFormat(Na === "fa" ? "fa-IR" : "en-US"), hh = new Intl.NumberFormat(Na === "fa" ? "fa-IR" : "en-US", { style: "currency", currency: "USD" });
function I({ kind: z = "arrow", size: L = 20 }) {
  const Y = { arrow: "M5 12h14m-6-6 6 6-6 6", diagonal: "M6 18 18 6M6 6h12v12", bag: "M5 7h14l1 14H4L5 7Zm3 0V5a4 4 0 0 1 8 0v2", menu: "M4 8h16M4 16h16", close: "m6 6 12 12M6 18 18 6", search: "m16 16 5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0", chevron: "m7 10 5 5 5-5", user: "M20 21v-2a7 7 0 0 0-14 0v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0", globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18Z", shop: "M3 10h18M5 10v11h14V10M3 10l2-7h14l2 7M9 21v-7h6v7", grid: "M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z", spark: "m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z", contact: "M4 4h16v12H8l-4 4V4ZM8 8h8M8 12h5", box: "m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5M12 12v10M7 4l9 5", truck: "M2 5h12v12H2V5ZM14 9h4l4 4v4h-8M8 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z", home: "m3 10 9-8 9 8M5 9v13h14V9M9 22v-8h6v8", play: "m8 4 12 8-12 8V4Z", pause: "M8 4v16M16 4v16", back: "M19 12H5m6-6-6 6 6 6" };
  return /* @__PURE__ */ i.createElement("svg", { width: L, height: L, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ i.createElement("path", { d: Y[z] || Y.grid }));
}
function yh({ dark: z = !1 }) {
  return /* @__PURE__ */ i.createElement("img", { className: "store-logo", src: z ? U.logoDarkUrl : U.logoUrl, width: "286", height: "60", alt: "CHARSU" });
}
function o1({ product: z, ...L }) {
  const [Y, h] = bt.useState(!1);
  return Y || z.image === U.fallbackImage ? /* @__PURE__ */ i.createElement("div", { className: "image-placeholder", role: "img", "aria-label": z.name }, /* @__PURE__ */ i.createElement(I, { kind: "bag", size: 56 })) : /* @__PURE__ */ i.createElement("img", { ...L, src: z.image, alt: z.name, onError: () => h(!0) });
}
function za(z = {}) {
  const L = new URLSearchParams(), Y = { q: U.query || "", category: U.selectedCategory || "", sort: U.sort || "latest", ...z };
  for (const [h, dl] of Object.entries(Y)) dl !== "" && dl != null && L.set(h, String(dl));
  return `${U.shopUrl}?${L}`;
}
function gh({ dark: z = !1 }) {
  const [L, Y] = bt.useState(!1), h = bt.useRef(null);
  return bt.useEffect(() => {
    const dl = (Sl) => {
      Sl.key === "Escape" && (Y(!1), h.current?.querySelectorAll("details[open]").forEach((Zl) => {
        Zl.open = !1, Zl.querySelector("summary")?.focus();
      })), Sl.type === "pointerdown" && !h.current?.contains(Sl.target) && (Y(!1), h.current?.querySelectorAll("details[open]").forEach((Zl) => Zl.open = !1));
    };
    return document.addEventListener("keydown", dl), document.addEventListener("pointerdown", dl), () => {
      document.removeEventListener("keydown", dl), document.removeEventListener("pointerdown", dl);
    };
  }, []), /* @__PURE__ */ i.createElement("header", { className: `site-header ${z ? "theme-dark" : ""}`, ref: h }, /* @__PURE__ */ i.createElement("div", { className: "header-inner shell" }, /* @__PURE__ */ i.createElement("a", { className: "brand", href: U.homeUrl, "aria-label": _.home }, /* @__PURE__ */ i.createElement(yh, { dark: z })), /* @__PURE__ */ i.createElement("nav", { className: `navigation ${L ? "is-open" : ""}`, id: "main-navigation", "aria-label": _.shop }, /* @__PURE__ */ i.createElement("a", { className: "nav-tile", href: U.shopUrl }, /* @__PURE__ */ i.createElement(I, { kind: "shop" }), /* @__PURE__ */ i.createElement("span", null, _.shop)), /* @__PURE__ */ i.createElement("a", { className: "nav-tile", href: `${U.shopUrl}#catalog` }, /* @__PURE__ */ i.createElement(I, { kind: "grid" }), /* @__PURE__ */ i.createElement("span", null, _.categories)), /* @__PURE__ */ i.createElement("a", { className: "nav-tile", href: U.contactUrl }, /* @__PURE__ */ i.createElement(I, { kind: "contact" }), /* @__PURE__ */ i.createElement("span", null, _.contact))), /* @__PURE__ */ i.createElement("div", { className: "header-actions" }, /* @__PURE__ */ i.createElement("form", { className: "language-switch", action: U.languageUrl, method: "post" }, /* @__PURE__ */ i.createElement("input", { type: "hidden", name: "csrfmiddlewaretoken", value: U.csrfToken }), /* @__PURE__ */ i.createElement("input", { type: "hidden", name: "next", value: U.page === "shop" ? za() : U.homeUrl }), /* @__PURE__ */ i.createElement("button", { name: "language", value: Na === "en" ? "fa" : "en", "aria-label": _.language }, /* @__PURE__ */ i.createElement(I, { kind: "globe", size: 17 }), /* @__PURE__ */ i.createElement("span", { lang: Na === "en" ? "fa" : "en" }, Na === "en" ? "فارسی" : "EN"))), /* @__PURE__ */ i.createElement("details", { className: "account-menu" }, /* @__PURE__ */ i.createElement("summary", { className: "round-button", "aria-label": U.username || _.login }, /* @__PURE__ */ i.createElement(I, { kind: "user" })), /* @__PURE__ */ i.createElement("div", { className: "account-dropdown" }, U.username ? /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement("strong", null, U.username), /* @__PURE__ */ i.createElement("a", { href: U.accountUrl }, _.logout)) : /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement("a", { href: U.accountUrl }, _.login), /* @__PURE__ */ i.createElement("a", { href: U.signupUrl }, _.signup)))), /* @__PURE__ */ i.createElement("a", { className: "cart-link round-button", href: U.cartUrl, "aria-label": `${_.bag}: ${U.cartCount}` }, /* @__PURE__ */ i.createElement(I, { kind: "bag" }), /* @__PURE__ */ i.createElement("span", null, We.format(U.cartCount))), /* @__PURE__ */ i.createElement("button", { className: "round-button mobile-menu", "aria-controls": "main-navigation", "aria-expanded": L, "aria-label": L ? _.close : _.menu, onClick: () => Y(!L) }, /* @__PURE__ */ i.createElement(I, { kind: L ? "close" : "menu" })))));
}
function Eh({ product: z }) {
  return /* @__PURE__ */ i.createElement("article", { className: "catalog-card group" }, /* @__PURE__ */ i.createElement("a", { className: "product-media", href: z.url }, /* @__PURE__ */ i.createElement("span", null, z.category), /* @__PURE__ */ i.createElement(o1, { product: z, loading: "lazy" })), /* @__PURE__ */ i.createElement("div", { className: "product-card-copy" }, /* @__PURE__ */ i.createElement("a", { href: z.url }, /* @__PURE__ */ i.createElement("h3", null, z.name)), /* @__PURE__ */ i.createElement("small", null, z.category), /* @__PURE__ */ i.createElement("div", { className: "product-bottom" }, /* @__PURE__ */ i.createElement("strong", { dir: "ltr" }, hh.format(Number(z.price))), /* @__PURE__ */ i.createElement("form", { method: "post", action: z.addUrl }, /* @__PURE__ */ i.createElement("input", { type: "hidden", name: "csrfmiddlewaretoken", value: U.csrfToken }), /* @__PURE__ */ i.createElement("input", { type: "hidden", name: "quantity", value: "1" }), /* @__PURE__ */ i.createElement("button", { className: "add-button", "aria-label": `${_.add}: ${z.name}`, title: _.add }, /* @__PURE__ */ i.createElement(I, { kind: "bag", size: 17 }))))));
}
function Uo({ x: z = 0, y: L = 0, scale: Y = 1 }) {
  return /* @__PURE__ */ i.createElement("g", { transform: `translate(${z} ${L}) scale(${Y})` }, /* @__PURE__ */ i.createElement("path", { d: "m0 36 85-40 90 40-86 44Z", fill: "url(#box-top)" }), /* @__PURE__ */ i.createElement("path", { d: "M0 36v102l89 44V80Z", fill: "url(#box-front)" }), /* @__PURE__ */ i.createElement("path", { d: "m89 80 86-44v102l-86 44Z", fill: "#d88338" }), /* @__PURE__ */ i.createElement("path", { d: "m64 6 26-12 24 12-88 43v30L0 66V49Z", fill: "#ffd7a5", opacity: ".9" }), /* @__PURE__ */ i.createElement("path", { d: "m89 80 27-14v102l-27 14Z", fill: "#f9c387" }), /* @__PURE__ */ i.createElement("rect", { x: "18", y: "82", width: "44", height: "36", rx: "4", fill: "#fff5df", transform: "skewY(26)" }), /* @__PURE__ */ i.createElement("path", { d: "M30 103v-12h18v12M34 91v-5a5 5 0 0 1 10 0v5", stroke: "#b96c2e", strokeWidth: "3", fill: "none", transform: "skewY(26)" }));
}
function Sh() {
  return /* @__PURE__ */ i.createElement("g", null, /* @__PURE__ */ i.createElement("path", { d: "M-74 13v-35a74 74 0 0 1 148 0v35", stroke: "#fb9e4c", strokeWidth: "23", fill: "none" }), /* @__PURE__ */ i.createElement("path", { d: "M-74 0v-22a74 74 0 0 1 148 0V0", stroke: "#ffd1a0", strokeWidth: "5", fill: "none" }), /* @__PURE__ */ i.createElement("rect", { x: "-97", y: "0", width: "44", height: "80", rx: "19", fill: "url(#orange)" }), /* @__PURE__ */ i.createElement("rect", { x: "53", y: "0", width: "44", height: "80", rx: "19", fill: "url(#orange)" }), /* @__PURE__ */ i.createElement("rect", { x: "-57", y: "7", width: "15", height: "68", rx: "7", fill: "#33333a" }), /* @__PURE__ */ i.createElement("rect", { x: "42", y: "7", width: "15", height: "68", rx: "7", fill: "#33333a" }));
}
function bh({ step: z, progress: L }) {
  const Y = L * 4 % 1;
  return /* @__PURE__ */ i.createElement("svg", { className: "journey-art", viewBox: "0 0 900 490", fill: "none", "aria-hidden": "true", style: { "--travel": Y } }, /* @__PURE__ */ i.createElement("defs", null, /* @__PURE__ */ i.createElement("linearGradient", { id: "orange", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ i.createElement("stop", { stopColor: "#ffd3a2" }), /* @__PURE__ */ i.createElement("stop", { offset: ".45", stopColor: "#ff9b45" }), /* @__PURE__ */ i.createElement("stop", { offset: "1", stopColor: "#d9661f" })), /* @__PURE__ */ i.createElement("linearGradient", { id: "screen", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ i.createElement("stop", { stopColor: "#30303a" }), /* @__PURE__ */ i.createElement("stop", { offset: "1", stopColor: "#111117" })), /* @__PURE__ */ i.createElement("linearGradient", { id: "box-top" }, /* @__PURE__ */ i.createElement("stop", { stopColor: "#ffcf94" }), /* @__PURE__ */ i.createElement("stop", { offset: "1", stopColor: "#edaa61" })), /* @__PURE__ */ i.createElement("linearGradient", { id: "box-front", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ i.createElement("stop", { stopColor: "#efb271" }), /* @__PURE__ */ i.createElement("stop", { offset: "1", stopColor: "#d9883a" })), /* @__PURE__ */ i.createElement("radialGradient", { id: "ground" }, /* @__PURE__ */ i.createElement("stop", { stopColor: "#ff8c3930" }), /* @__PURE__ */ i.createElement("stop", { offset: "1", stopColor: "#ff8c3900" })), /* @__PURE__ */ i.createElement("filter", { id: "shadow" }, /* @__PURE__ */ i.createElement("feDropShadow", { dx: "0", dy: "16", stdDeviation: "16", floodOpacity: ".25" }))), /* @__PURE__ */ i.createElement("ellipse", { cx: "450", cy: "416", rx: "355", ry: "60", fill: "url(#ground)" }), /* @__PURE__ */ i.createElement("path", { d: "M80 420h740", stroke: "#ffffff0a" }), /* @__PURE__ */ i.createElement("g", { className: `story-scene ${z === 0 ? "scene-active" : ""}` }, /* @__PURE__ */ i.createElement("circle", { cx: "465", cy: "230", r: "174", stroke: "#ffac5d10" }), /* @__PURE__ */ i.createElement("circle", { cx: "465", cy: "230", r: "204", stroke: "#ffac5d08" }), /* @__PURE__ */ i.createElement("g", { filter: "url(#shadow)" }, /* @__PURE__ */ i.createElement("path", { d: "M211 119a18 18 0 0 1 18-18h432a18 18 0 0 1 18 18v266H211Z", fill: "#45454d" }), /* @__PURE__ */ i.createElement("path", { d: "M225 123h440v247H225Z", fill: "url(#screen)" }), /* @__PURE__ */ i.createElement("path", { d: "M170 385h550l-33 25H206Z", fill: "#66656b" }), /* @__PURE__ */ i.createElement("path", { d: "M385 385h120l-10 8H394Z", fill: "#29292e" })), /* @__PURE__ */ i.createElement("rect", { x: "245", y: "142", width: "93", height: "9", rx: "4", fill: "#eeeeef" }), /* @__PURE__ */ i.createElement("rect", { x: "570", y: "142", width: "70", height: "7", rx: "3", fill: "#595961" }), /* @__PURE__ */ i.createElement("rect", { x: "245", y: "173", width: "220", height: "176", rx: "16", fill: "#fce9d8" }), /* @__PURE__ */ i.createElement("g", { transform: "translate(355 248) scale(.66)" }, /* @__PURE__ */ i.createElement(Sh, null)), /* @__PURE__ */ i.createElement("rect", { x: "492", y: "187", width: "125", height: "10", rx: "5", fill: "#eeeef0" }), /* @__PURE__ */ i.createElement("rect", { x: "492", y: "211", width: "103", height: "6", rx: "3", fill: "#73737d" }), /* @__PURE__ */ i.createElement("rect", { x: "492", y: "225", width: "120", height: "6", rx: "3", fill: "#55555e" }), /* @__PURE__ */ i.createElement("rect", { x: "492", y: "258", width: "68", height: "13", rx: "4", fill: "#ffb56b" }), /* @__PURE__ */ i.createElement("rect", { x: "492", y: "295", width: "145", height: "37", rx: "18", fill: "url(#orange)" }), /* @__PURE__ */ i.createElement("path", { d: "M516 307h11l2 12h-15l2-12Zm2 0v-2a4 4 0 0 1 8 0v2", stroke: "#3e2110", strokeWidth: "1.8" }), /* @__PURE__ */ i.createElement("path", { className: "illustrated-cursor", d: "m607 315 6 33 9-12 14-3Z", fill: "#fff", stroke: "#111", strokeWidth: "2" }), /* @__PURE__ */ i.createElement("g", { className: "floating-chip", transform: "translate(680 219)" }, /* @__PURE__ */ i.createElement("rect", { width: "92", height: "92", rx: "27", fill: "#24242d", stroke: "#4e4438" }), /* @__PURE__ */ i.createElement("path", { d: "M28 36h37l-4 27H31l-3-27ZM36 36v-5a10 10 0 0 1 20 0v5", stroke: "#ffb374", strokeWidth: "3" }), /* @__PURE__ */ i.createElement("circle", { cx: "75", cy: "12", r: "15", fill: "#ffad61" }), /* @__PURE__ */ i.createElement("path", { d: "m69 12 4 4 7-8", stroke: "#352014", strokeWidth: "2" })), /* @__PURE__ */ i.createElement("circle", { cx: "180", cy: "238", r: "7", fill: "#ffad61" }), /* @__PURE__ */ i.createElement("circle", { cx: "735", cy: "128", r: "4", fill: "#fff", opacity: ".5" })), /* @__PURE__ */ i.createElement("g", { className: `story-scene ${z === 1 ? "scene-active" : ""}` }, /* @__PURE__ */ i.createElement("path", { d: "M165 392h560", stroke: "#52505a", strokeWidth: "8", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "M220 400v45M670 400v45", stroke: "#35343d", strokeWidth: "10" }), /* @__PURE__ */ i.createElement("g", { className: "packing-parcel", filter: "url(#shadow)" }, /* @__PURE__ */ i.createElement(Uo, { x: 327, y: 150, scale: 1.35 })), /* @__PURE__ */ i.createElement("path", { className: "packing-hand", d: "m213 136 87 14 60 48-21 29-70-33-68-5", stroke: "#edb78c", strokeWidth: "30", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "m690 174-65-5-60 34", stroke: "#e4aa80", strokeWidth: "30", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "m712 170-27 60-47-14 28-60Z", fill: "#ffb369" }), /* @__PURE__ */ i.createElement("path", { d: "M412 120h85", stroke: "#ffd4a7", strokeWidth: "20", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("circle", { cx: "620", cy: "114", r: "34", fill: "#24242e", stroke: "#65503a" }), /* @__PURE__ */ i.createElement("path", { d: "m605 114 11 11 20-24", stroke: "#ffb474", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "M214 302h65M219 319h43", stroke: "#62616b", strokeWidth: "5", strokeLinecap: "round" })), /* @__PURE__ */ i.createElement("g", { className: `story-scene ${z === 2 ? "scene-active" : ""}` }, /* @__PURE__ */ i.createElement("path", { d: "M120 386h660", stroke: "#44414b", strokeWidth: "4" }), /* @__PURE__ */ i.createElement("path", { className: "road-dashes", d: "M120 427h110m70 0h100m70 0h100m70 0h110", stroke: "#8c7565", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "M170 355V188m0 8-45 70h90Z", fill: "#25252e", stroke: "#36353f", strokeWidth: "5" }), /* @__PURE__ */ i.createElement("path", { d: "M748 351V155m0 8-50 96h100Z", fill: "#25252e", stroke: "#36353f", strokeWidth: "5" }), /* @__PURE__ */ i.createElement("g", { className: "delivery-van", filter: "url(#shadow)" }, /* @__PURE__ */ i.createElement("path", { d: "M255 176q0-20 20-20h260v206H255Z", fill: "url(#orange)" }), /* @__PURE__ */ i.createElement("path", { d: "M535 213h74l65 71v78H535Z", fill: "#f6a252" }), /* @__PURE__ */ i.createElement("path", { d: "M554 229h47l44 52h-91Z", fill: "#252832" }), /* @__PURE__ */ i.createElement("path", { d: "M255 327h419v35H255Z", fill: "#cf6a2a" }), /* @__PURE__ */ i.createElement("rect", { x: "570", y: "300", width: "27", height: "7", rx: "3", fill: "#7b431f" }), /* @__PURE__ */ i.createElement("rect", { x: "658", y: "303", width: "16", height: "14", rx: "4", fill: "#ffe6bd" }), /* @__PURE__ */ i.createElement("circle", { cx: "332", cy: "361", r: "37", fill: "#15151c" }), /* @__PURE__ */ i.createElement("circle", { cx: "332", cy: "361", r: "20", fill: "#6b6970" }), /* @__PURE__ */ i.createElement("circle", { cx: "332", cy: "361", r: "9", fill: "#b2a9a1" }), /* @__PURE__ */ i.createElement("circle", { cx: "605", cy: "361", r: "37", fill: "#15151c" }), /* @__PURE__ */ i.createElement("circle", { cx: "605", cy: "361", r: "20", fill: "#6b6970" }), /* @__PURE__ */ i.createElement("circle", { cx: "605", cy: "361", r: "9", fill: "#b2a9a1" }), /* @__PURE__ */ i.createElement("g", { transform: "translate(363 212) scale(.42)" }, /* @__PURE__ */ i.createElement(Uo, null)), /* @__PURE__ */ i.createElement("path", { d: "M286 290h59M286 306h42", stroke: "#ffe1bc", strokeWidth: "7", strokeLinecap: "round" })), /* @__PURE__ */ i.createElement("path", { className: "speed-lines", d: "M190 237h43M164 266h68M197 297h36", stroke: "#f5b475", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("circle", { cx: "668", cy: "113", r: "21", stroke: "#ffb16a", strokeWidth: "2" }), /* @__PURE__ */ i.createElement("path", { d: "M668 100v13l8 5", stroke: "#ffb16a", strokeWidth: "2", strokeLinecap: "round" })), /* @__PURE__ */ i.createElement("g", { className: `story-scene ${z === 3 ? "scene-active" : ""}` }, /* @__PURE__ */ i.createElement("path", { d: "m425 169 149-111 151 111v245H425Z", fill: "#24242e" }), /* @__PURE__ */ i.createElement("path", { d: "m397 174 177-135 180 135", stroke: "#46434d", strokeWidth: "13", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ i.createElement("rect", { x: "557", y: "220", width: "103", height: "194", rx: "9", fill: "#ffd2a1" }), /* @__PURE__ */ i.createElement("rect", { x: "575", y: "240", width: "68", height: "143", rx: "4", fill: "#e8ab70" }), /* @__PURE__ */ i.createElement("circle", { cx: "636", cy: "313", r: "4", fill: "#654121" }), /* @__PURE__ */ i.createElement("rect", { x: "457", y: "207", width: "62", height: "75", rx: "7", fill: "#ffb86a" }), /* @__PURE__ */ i.createElement("path", { d: "M488 208v74m-30-38h61", stroke: "#3e3740", strokeWidth: "6" }), /* @__PURE__ */ i.createElement("path", { d: "M420 414h324", stroke: "#6e5b50", strokeWidth: "9", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("ellipse", { cx: "381", cy: "423", rx: "93", ry: "14", fill: "#0004" }), /* @__PURE__ */ i.createElement("g", { className: "happy-person" }, /* @__PURE__ */ i.createElement("path", { d: "m351 331-9 79m53-79 13 79", stroke: "#707586", strokeWidth: "24", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "M333 413h25m43 0h27", stroke: "#ded2c2", strokeWidth: "12", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "M338 245q38-28 75 0l9 90h-94Z", fill: "url(#orange)" }), /* @__PURE__ */ i.createElement("rect", { x: "364", y: "220", width: "22", height: "29", rx: "9", fill: "#e8ad82" }), /* @__PURE__ */ i.createElement("ellipse", { cx: "375", cy: "195", rx: "34", ry: "43", fill: "#efbc95" }), /* @__PURE__ */ i.createElement("path", { d: "M340 194q-11-64 42-54 45-3 30 64l-14-29q-17 13-48 2Z", fill: "#49382f" }), /* @__PURE__ */ i.createElement("path", { d: "m359 195 6-2m19 0 6 2", stroke: "#4a3027", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "M365 210q12 13 23-2", stroke: "#884528", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { className: "happy-arm", d: "m339 258-35 31-28-44", stroke: "#e9b187", strokeWidth: "16", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "m412 256 25 38-27 22", stroke: "#e9b187", strokeWidth: "16", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("g", { transform: "translate(351 266) scale(.43)" }, /* @__PURE__ */ i.createElement(Uo, null))), /* @__PURE__ */ i.createElement("g", { className: "confetti" }, /* @__PURE__ */ i.createElement("path", { d: "m277 146 10 12m170-37-8 15m-153 50-14 4m167-15 11 7m-89-75 3 13", stroke: "#ffc16e", strokeWidth: "5", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "M469 217c-14-18-29 6 0 21 28-16 13-39 0-21Z", fill: "#ed9f7e" })), /* @__PURE__ */ i.createElement("path", { d: "M720 361v48m-15-35q-17-30-4-36 20 2 19 38m0 8q7-35 23-29 13 17-20 37", stroke: "#8e947d", strokeWidth: "7", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "m695 396 9 24h34l8-24Z", fill: "#b97749" })));
}
function Th() {
  const [z, L] = bt.useState(0), [Y, h] = bt.useState(!1), dl = bt.useRef(null), Sl = Math.min(3, Math.floor(z * 4));
  bt.useEffect(() => {
    if (!Y) return;
    const _l = setInterval(() => L((ll) => Math.min(1, ll + 6e-3)), 40);
    return () => clearInterval(_l);
  }, [Y]), bt.useEffect(() => {
    z >= 1 && h(!1);
  }, [z]), bt.useEffect(() => () => cancelAnimationFrame(dl.current), []);
  function Zl(_l) {
    if (_l.pointerType !== "mouse" && _l.pointerType !== "pen") return;
    const ll = _l.currentTarget.getBoundingClientRect(), Dl = Math.max(0, Math.min(1, (_l.clientX - ll.left) / ll.width));
    h(!1), cancelAnimationFrame(dl.current), dl.current = requestAnimationFrame(() => L(Dl));
  }
  return /* @__PURE__ */ i.createElement("main", { id: "main", className: "journey-main" }, /* @__PURE__ */ i.createElement("div", { className: "ambient ambient-one" }), /* @__PURE__ */ i.createElement("div", { className: "ambient ambient-two" }), /* @__PURE__ */ i.createElement("div", { className: "shell" }, /* @__PURE__ */ i.createElement("div", { className: "journey-heading" }, /* @__PURE__ */ i.createElement("div", null, /* @__PURE__ */ i.createElement("span", { className: "eyebrow" }, /* @__PURE__ */ i.createElement("i", null), _.eyebrow), /* @__PURE__ */ i.createElement("h1", null, _.title[0], /* @__PURE__ */ i.createElement("br", null), /* @__PURE__ */ i.createElement("span", null, _.title[1]))), /* @__PURE__ */ i.createElement("div", { className: "journey-intro" }, /* @__PURE__ */ i.createElement("p", null, _.intro), /* @__PURE__ */ i.createElement("a", { className: "primary-button", href: U.shopUrl }, _.enter, /* @__PURE__ */ i.createElement(I, { kind: "arrow" })))), /* @__PURE__ */ i.createElement("section", { className: "journey-console", "aria-label": _.journey }, /* @__PURE__ */ i.createElement("div", { className: "console-top" }, /* @__PURE__ */ i.createElement("span", { className: "console-brand" }, "CHARSU", /* @__PURE__ */ i.createElement("span", null, " / "), "STUDIO"), /* @__PURE__ */ i.createElement("span", { className: "scene-counter" }, We.format(Sl + 1).padStart(2, "0"), /* @__PURE__ */ i.createElement("span", null, " / 04"))), /* @__PURE__ */ i.createElement("div", { className: "story-viewport", onPointerMove: Zl, "data-step": Sl }, /* @__PURE__ */ i.createElement("div", { className: "scene-halo", style: { left: `${25 + z * 50}%` } }), /* @__PURE__ */ i.createElement(bh, { step: Sl, progress: z }), /* @__PURE__ */ i.createElement("div", { className: "scene-caption", "aria-live": "polite" }, /* @__PURE__ */ i.createElement("span", null, _.step, " ", We.format(Sl + 1)), /* @__PURE__ */ i.createElement("h2", null, _.steps[Sl]), /* @__PURE__ */ i.createElement("p", null, _.details[Sl])), /* @__PURE__ */ i.createElement("div", { className: "mouse-hint" }, /* @__PURE__ */ i.createElement("span", { className: "cursor-symbol" }, "↔"), /* @__PURE__ */ i.createElement("span", null, _.move))), /* @__PURE__ */ i.createElement("div", { className: "journey-controls" }, /* @__PURE__ */ i.createElement("button", { className: "play-button", "aria-label": Y ? _.pause : _.play, onClick: () => {
    z >= 1 && L(0), h(!Y);
  } }, /* @__PURE__ */ i.createElement(I, { kind: Y ? "pause" : "play", size: 16 })), /* @__PURE__ */ i.createElement("label", { className: "journey-range" }, /* @__PURE__ */ i.createElement("span", { className: "sr-only" }, _.touch), /* @__PURE__ */ i.createElement("input", { type: "range", min: "0", max: "100", step: "1", value: Math.round(z * 100), "aria-label": _.journey, "aria-valuetext": _.steps[Sl], onChange: (_l) => {
    h(!1), L(Number(_l.target.value) / 100);
  }, style: { "--progress": `${z * 100}%` } })), /* @__PURE__ */ i.createElement("span", { className: "progress-label" }, We.format(Math.round(z * 100)), "%")), /* @__PURE__ */ i.createElement("div", { className: "journey-steps" }, _.steps.map((_l, ll) => /* @__PURE__ */ i.createElement("button", { key: _l, className: Sl === ll ? "is-current" : "", "aria-current": Sl === ll ? "step" : void 0, onClick: () => {
    h(!1), L(ll === 3 ? 1 : ll / 4 + 0.05);
  } }, /* @__PURE__ */ i.createElement("span", { className: "step-icon" }, /* @__PURE__ */ i.createElement(I, { kind: ["bag", "box", "truck", "home"][ll], size: 20 })), /* @__PURE__ */ i.createElement("span", null, /* @__PURE__ */ i.createElement("small", null, "0", ll + 1), _l), /* @__PURE__ */ i.createElement("span", { className: "step-dot" }))))), /* @__PURE__ */ i.createElement("div", { className: "journey-bottom" }, /* @__PURE__ */ i.createElement("p", null, _.simulation), /* @__PURE__ */ i.createElement("a", { href: U.shopUrl }, _.scroll, /* @__PURE__ */ i.createElement(I, { kind: "diagonal", size: 16 })))));
}
function zh() {
  const [z, L] = bt.useState(U.query || ""), Y = U.products[0];
  return /* @__PURE__ */ i.createElement("main", { id: "main", className: "shop-layout shell" }, /* @__PURE__ */ i.createElement("aside", { className: "category-sidebar", "aria-label": _.categoryLabel }, /* @__PURE__ */ i.createElement("div", { className: "sidebar-title" }, _.shop), /* @__PURE__ */ i.createElement("a", { className: U.selectedCategory ? "category-link" : "category-link active", href: za({ category: "", page: 1 }) }, /* @__PURE__ */ i.createElement(I, { kind: "grid", size: 17 }), /* @__PURE__ */ i.createElement("span", null, _.all)), U.categories.map((h, dl) => /* @__PURE__ */ i.createElement("a", { key: h.id, className: String(h.id) === U.selectedCategory ? "category-link active" : "category-link", href: za({ category: h.id, page: 1 }) }, /* @__PURE__ */ i.createElement(I, { kind: ["shop", "bag", "home", "spark", "box"][dl % 5], size: 17 }), /* @__PURE__ */ i.createElement("span", null, h.name), /* @__PURE__ */ i.createElement(I, { kind: "chevron", size: 13 }))), /* @__PURE__ */ i.createElement("a", { className: "sidebar-journey", href: U.homeUrl }, /* @__PURE__ */ i.createElement(I, { kind: "spark", size: 25 }), /* @__PURE__ */ i.createElement("strong", null, "CHARSU Studio"), /* @__PURE__ */ i.createElement("span", null, _.back), /* @__PURE__ */ i.createElement(I, { kind: "diagonal", size: 16 }))), /* @__PURE__ */ i.createElement("div", { className: "shop-content" }, /* @__PURE__ */ i.createElement("section", { className: "search-banner" }, /* @__PURE__ */ i.createElement("div", { className: "search-banner-copy" }, /* @__PURE__ */ i.createElement("span", { className: "eyebrow" }, _.catalog), /* @__PURE__ */ i.createElement("h1", null, _.find, /* @__PURE__ */ i.createElement("br", null), /* @__PURE__ */ i.createElement("span", null, _.pick)), /* @__PURE__ */ i.createElement("p", null, _.searchHelp)), /* @__PURE__ */ i.createElement("div", { className: "search-art", "aria-hidden": "true" }, /* @__PURE__ */ i.createElement("div", { className: "search-orbit" }), /* @__PURE__ */ i.createElement("span", { className: "showcase-bag" }, /* @__PURE__ */ i.createElement(I, { kind: "bag", size: 65 })), /* @__PURE__ */ i.createElement("span", { className: "showcase-box" }, /* @__PURE__ */ i.createElement(I, { kind: "box", size: 42 })), /* @__PURE__ */ i.createElement("span", { className: "showcase-spark" }, /* @__PURE__ */ i.createElement(I, { kind: "spark", size: 28 }))), /* @__PURE__ */ i.createElement("form", { className: "shop-search", action: U.shopUrl, method: "get" }, /* @__PURE__ */ i.createElement(I, { kind: "search" }), /* @__PURE__ */ i.createElement("input", { type: "search", name: "q", value: z, onChange: (h) => L(h.target.value), placeholder: _.search, "aria-label": _.search }), /* @__PURE__ */ i.createElement("select", { name: "category", "aria-label": _.categories, defaultValue: U.selectedCategory || "" }, /* @__PURE__ */ i.createElement("option", { value: "" }, _.all), U.categories.map((h) => /* @__PURE__ */ i.createElement("option", { key: h.id, value: h.id }, h.name))), /* @__PURE__ */ i.createElement("input", { type: "hidden", name: "sort", value: U.sort }), /* @__PURE__ */ i.createElement("button", { className: "primary-button", type: "submit" }, _.search, /* @__PURE__ */ i.createElement(I, { kind: "arrow", size: 16 })))), /* @__PURE__ */ i.createElement("div", { className: "shop-columns" }, /* @__PURE__ */ i.createElement("div", { className: "catalog-main" }, /* @__PURE__ */ i.createElement("section", { className: "catalog-section", id: "catalog" }, /* @__PURE__ */ i.createElement("div", { className: "catalog-heading" }, /* @__PURE__ */ i.createElement("div", null, /* @__PURE__ */ i.createElement("span", { className: "eyebrow" }, _.latest), /* @__PURE__ */ i.createElement("h2", null, _.recommendations)), /* @__PURE__ */ i.createElement("form", { action: U.shopUrl, method: "get", className: "sort-form" }, /* @__PURE__ */ i.createElement("input", { type: "hidden", name: "q", value: U.query }), /* @__PURE__ */ i.createElement("input", { type: "hidden", name: "category", value: U.selectedCategory }), /* @__PURE__ */ i.createElement("select", { name: "sort", "aria-label": _.sort, defaultValue: U.sort, onChange: (h) => h.currentTarget.form.requestSubmit() }, /* @__PURE__ */ i.createElement("option", { value: "latest" }, _.newest), /* @__PURE__ */ i.createElement("option", { value: "price" }, _.low), /* @__PURE__ */ i.createElement("option", { value: "-price" }, _.high)))), /* @__PURE__ */ i.createElement("div", { className: "catalog-tabs" }, /* @__PURE__ */ i.createElement("a", { className: U.selectedCategory ? "" : "selected", href: za({ category: "", page: 1 }) }, _.all), U.categories.slice(0, 5).map((h) => /* @__PURE__ */ i.createElement("a", { key: h.id, className: String(h.id) === U.selectedCategory ? "selected" : "", href: za({ category: h.id, page: 1 }) }, h.name)), /* @__PURE__ */ i.createElement("span", null, We.format(U.totalProducts), " ", _.results)), U.products.length > 0 ? /* @__PURE__ */ i.createElement("div", { className: "catalog-grid" }, U.products.map((h) => /* @__PURE__ */ i.createElement(Eh, { key: h.id, product: h }))) : /* @__PURE__ */ i.createElement("div", { className: "empty-state" }, /* @__PURE__ */ i.createElement(I, { kind: "search", size: 32 }), /* @__PURE__ */ i.createElement("h3", null, _.empty), /* @__PURE__ */ i.createElement("p", null, _.emptyHelp), /* @__PURE__ */ i.createElement("a", { className: "primary-button", href: U.shopUrl }, _.reset)), U.pagination.pages > 1 && /* @__PURE__ */ i.createElement("nav", { className: "pagination", "aria-label": _.page }, U.pagination.hasPrevious && /* @__PURE__ */ i.createElement("a", { href: za({ page: U.pagination.current - 1 }) }, /* @__PURE__ */ i.createElement(I, { kind: "back", size: 16 }), _.previous), /* @__PURE__ */ i.createElement("span", null, _.page, " ", We.format(U.pagination.current), " / ", We.format(U.pagination.pages)), U.pagination.hasNext && /* @__PURE__ */ i.createElement("a", { href: za({ page: U.pagination.current + 1 }) }, _.next, /* @__PURE__ */ i.createElement(I, { kind: "arrow", size: 16 }))))), /* @__PURE__ */ i.createElement("aside", { className: "shop-rail" }, /* @__PURE__ */ i.createElement("div", { className: "quick-links" }, /* @__PURE__ */ i.createElement("span", { className: "eyebrow" }, _.shortcuts), /* @__PURE__ */ i.createElement("a", { href: U.accountUrl }, /* @__PURE__ */ i.createElement(I, { kind: "user", size: 16 }), U.username || _.login, /* @__PURE__ */ i.createElement(I, { kind: "diagonal", size: 14 })), /* @__PURE__ */ i.createElement("a", { href: U.cartUrl }, /* @__PURE__ */ i.createElement(I, { kind: "bag", size: 16 }), _.bag, /* @__PURE__ */ i.createElement("span", null, We.format(U.cartCount))), /* @__PURE__ */ i.createElement("a", { href: U.contactUrl }, /* @__PURE__ */ i.createElement(I, { kind: "contact", size: 16 }), _.contact, /* @__PURE__ */ i.createElement(I, { kind: "diagonal", size: 14 }))), /* @__PURE__ */ i.createElement("a", { className: "bag-promo", href: U.cartUrl }, /* @__PURE__ */ i.createElement("span", { className: "eyebrow" }, "CHARSU / SHOP"), /* @__PURE__ */ i.createElement("h3", null, _.bag), /* @__PURE__ */ i.createElement("p", null, _.bagCaption), /* @__PURE__ */ i.createElement("div", { className: "promo-bag" }, /* @__PURE__ */ i.createElement(I, { kind: "bag", size: 62 })), /* @__PURE__ */ i.createElement("span", { className: "rail-button" }, _.bagLink, /* @__PURE__ */ i.createElement(I, { kind: "arrow", size: 15 }))), Y && /* @__PURE__ */ i.createElement("a", { className: "spotlight", href: Y.url }, /* @__PURE__ */ i.createElement("span", { className: "eyebrow" }, _.featured), /* @__PURE__ */ i.createElement(o1, { product: Y, loading: "lazy" }), /* @__PURE__ */ i.createElement("h3", null, Y.name), /* @__PURE__ */ i.createElement("span", null, _.productDetails, /* @__PURE__ */ i.createElement(I, { kind: "diagonal", size: 15 })))))));
}
function Nh() {
  const z = U.page === "shop";
  return bt.useEffect(() => {
    document.title = `CHARSU / ${z ? _.shop : _.journey}`;
  }, [z]), /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement("a", { className: "skip-link", href: "#main" }, _.skip), /* @__PURE__ */ i.createElement(gh, { dark: !z }), z ? /* @__PURE__ */ i.createElement(zh, null) : /* @__PURE__ */ i.createElement(Th, null));
}
dh.createRoot(document.getElementById("landing-root")).render(/* @__PURE__ */ i.createElement(Nh, null));
