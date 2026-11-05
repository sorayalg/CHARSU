function oh(S) {
  return S && S.__esModule && Object.prototype.hasOwnProperty.call(S, "default") ? S.default : S;
}
var Oo = { exports: {} }, Q = {};
var a1;
function rh() {
  if (a1) return Q;
  a1 = 1;
  var S = /* @__PURE__ */ Symbol.for("react.transitional.element"), R = /* @__PURE__ */ Symbol.for("react.portal"), q = /* @__PURE__ */ Symbol.for("react.fragment"), g = /* @__PURE__ */ Symbol.for("react.strict_mode"), _l = /* @__PURE__ */ Symbol.for("react.profiler"), p = /* @__PURE__ */ Symbol.for("react.consumer"), ol = /* @__PURE__ */ Symbol.for("react.context"), bl = /* @__PURE__ */ Symbol.for("react.forward_ref"), ll = /* @__PURE__ */ Symbol.for("react.suspense"), Cl = /* @__PURE__ */ Symbol.for("react.memo"), x = /* @__PURE__ */ Symbol.for("react.lazy"), T = /* @__PURE__ */ Symbol.for("react.activity"), B = /* @__PURE__ */ Symbol.for("react.view_transition"), Rl = Symbol.iterator;
  function ct(m) {
    return m === null || typeof m != "object" ? null : (m = Rl && m[Rl] || m["@@iterator"], typeof m == "function" ? m : null);
  }
  var Pl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, yl = Object.assign, Tt = {};
  function it(m, N, C) {
    this.props = m, this.context = N, this.refs = Tt, this.updater = C || Pl;
  }
  it.prototype.isReactComponent = {}, it.prototype.setState = function(m, N) {
    if (typeof m != "object" && typeof m != "function" && m != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, m, N, "setState");
  }, it.prototype.forceUpdate = function(m) {
    this.updater.enqueueForceUpdate(this, m, "forceUpdate");
  };
  function Fe() {
  }
  Fe.prototype = it.prototype;
  function jt(m, N, C) {
    this.props = m, this.context = N, this.refs = Tt, this.updater = C || Pl;
  }
  var Xt = jt.prototype = new Fe();
  Xt.constructor = jt, yl(Xt, it.prototype), Xt.isPureReactComponent = !0;
  var ft = Array.isArray;
  function w() {
  }
  var al = { H: null, A: null, T: null, S: null }, Qt = Object.prototype.hasOwnProperty;
  function zt(m, N, C) {
    var H = C.ref;
    return {
      $$typeof: S,
      type: m,
      key: N,
      ref: H !== void 0 ? H : null,
      props: C
    };
  }
  function Nt(m, N) {
    return zt(m.type, N, m.props);
  }
  function ot(m) {
    return typeof m == "object" && m !== null && m.$$typeof === S;
  }
  function Te(m) {
    var N = { "=": "=0", ":": "=2" };
    return "$" + m.replace(/[=:]/g, function(C) {
      return N[C];
    });
  }
  var Ie = /\/+/g;
  function ql(m, N) {
    return typeof m == "object" && m !== null && m.key != null ? Te("" + m.key) : N.toString(36);
  }
  function O(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (typeof m.status == "string" ? m.then(w, w) : (m.status = "pending", m.then(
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
  function G(m, N, C, H, P) {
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
            case S:
            case R:
              ul = !0;
              break;
            case x:
              return ul = m._init, G(
                ul(m._payload),
                N,
                C,
                H,
                P
              );
          }
      }
    if (ul)
      return P = P(m), ul = H === "" ? "." + ql(m, 0) : H, ft(P) ? (C = "", ul != null && (C = ul.replace(Ie, "$&/") + "/"), G(P, N, C, "", function(ae) {
        return ae;
      })) : P != null && (ot(P) && (P = Nt(
        P,
        C + (P.key == null || m && m.key === P.key ? "" : ("" + P.key).replace(
          Ie,
          "$&/"
        ) + "/") + ul
      )), N.push(P)), 1;
    ul = 0;
    var D = H === "" ? "." : H + ":";
    if (ft(m))
      for (var X = 0; X < m.length; X++)
        H = m[X], tl = D + ql(H, X), ul += G(
          H,
          N,
          C,
          tl,
          P
        );
    else if (X = ct(m), typeof X == "function")
      for (m = X.call(m), X = 0; !(H = m.next()).done; )
        H = H.value, tl = D + ql(H, X++), ul += G(
          H,
          N,
          C,
          tl,
          P
        );
    else if (tl === "object") {
      if (typeof m.then == "function")
        return G(
          O(m),
          N,
          C,
          H,
          P
        );
      throw N = String(m), Error(
        "Objects are not valid as a React child (found: " + (N === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : N) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ul;
  }
  function Z(m, N, C) {
    if (m == null) return m;
    var H = [], P = 0;
    return G(m, H, "", "", function(tl) {
      return N.call(C, tl, P++);
    }), H;
  }
  function dl(m) {
    if (m._status === -1) {
      var N = m._result, C = N();
      C.then(
        function(H) {
          (m._status === 0 || m._status === -1) && (m._status = 1, m._result = H, C.status === void 0 && (C.status = "fulfilled", C.value = H));
        },
        function(H) {
          (m._status === 0 || m._status === -1) && (m._status = 2, m._result = H, C.status === void 0 && (C.status = "rejected", C.reason = H));
        }
      ), m._status === -1 && (m._status = 0, m._result = C);
    }
    if (m._status === 1) return m._result.default;
    throw m._result;
  }
  var il = typeof reportError == "function" ? reportError : function(m) {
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
    var N = al.T, C = {};
    C.types = N !== null ? N.types : null, al.T = C;
    try {
      var H = m(), P = al.S;
      P !== null && P(C, H), typeof H == "object" && H !== null && typeof H.then == "function" && H.then(w, il);
    } catch (tl) {
      il(tl);
    } finally {
      N !== null && C.types !== null && (N.types = C.types), al.T = N;
    }
  }
  function ee(m) {
    var N = al.T;
    if (N !== null) {
      var C = N.types;
      C === null ? N.types = [m] : C.indexOf(m) === -1 && C.push(m);
    } else Rt(ee.bind(null, m));
  }
  var Pe = {
    map: Z,
    forEach: function(m, N, C) {
      Z(
        m,
        function() {
          N.apply(this, arguments);
        },
        C
      );
    },
    count: function(m) {
      var N = 0;
      return Z(m, function() {
        N++;
      }), N;
    },
    toArray: function(m) {
      return Z(m, function(N) {
        return N;
      }) || [];
    },
    only: function(m) {
      if (!ot(m))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return m;
    }
  };
  return Q.Activity = T, Q.Children = Pe, Q.Component = it, Q.Fragment = q, Q.Profiler = _l, Q.PureComponent = jt, Q.StrictMode = g, Q.Suspense = ll, Q.ViewTransition = B, Q.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = al, Q.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(m) {
      return al.H.useMemoCache(m);
    }
  }, Q.addTransitionType = ee, Q.cache = function(m) {
    return function() {
      return m.apply(null, arguments);
    };
  }, Q.cacheSignal = function() {
    return null;
  }, Q.cloneElement = function(m, N, C) {
    if (m == null)
      throw Error(
        "The argument must be a React element, but you passed " + m + "."
      );
    var H = yl({}, m.props), P = m.key;
    if (N != null)
      for (tl in N.key !== void 0 && (P = "" + N.key), N)
        !Qt.call(N, tl) || tl === "key" || tl === "__self" || tl === "__source" || tl === "ref" && N.ref === void 0 || (H[tl] = N[tl]);
    var tl = arguments.length - 2;
    if (tl === 1) H.children = C;
    else if (1 < tl) {
      for (var ul = Array(tl), D = 0; D < tl; D++)
        ul[D] = arguments[D + 2];
      H.children = ul;
    }
    return zt(m.type, P, H);
  }, Q.createContext = function(m) {
    return m = {
      $$typeof: ol,
      _currentValue: m,
      _currentValue2: m,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, m.Provider = m, m.Consumer = {
      $$typeof: p,
      _context: m
    }, m;
  }, Q.createElement = function(m, N, C) {
    var H, P = {}, tl = null;
    if (N != null)
      for (H in N.key !== void 0 && (tl = "" + N.key), N)
        Qt.call(N, H) && H !== "key" && H !== "__self" && H !== "__source" && (P[H] = N[H]);
    var ul = arguments.length - 2;
    if (ul === 1) P.children = C;
    else if (1 < ul) {
      for (var D = Array(ul), X = 0; X < ul; X++)
        D[X] = arguments[X + 2];
      P.children = D;
    }
    if (m && m.defaultProps)
      for (H in ul = m.defaultProps, ul)
        P[H] === void 0 && (P[H] = ul[H]);
    return zt(m, tl, P);
  }, Q.createRef = function() {
    return { current: null };
  }, Q.forwardRef = function(m) {
    return { $$typeof: bl, render: m };
  }, Q.isValidElement = ot, Q.lazy = function(m) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: m },
      _init: dl
    };
  }, Q.memo = function(m, N) {
    return {
      $$typeof: Cl,
      type: m,
      compare: N === void 0 ? null : N
    };
  }, Q.startTransition = Rt, Q.unstable_useCacheRefresh = function() {
    return al.H.useCacheRefresh();
  }, Q.use = function(m) {
    return al.H.use(m);
  }, Q.useActionState = function(m, N, C) {
    return al.H.useActionState(m, N, C);
  }, Q.useCallback = function(m, N) {
    return al.H.useCallback(m, N);
  }, Q.useContext = function(m) {
    return al.H.useContext(m);
  }, Q.useDebugValue = function() {
  }, Q.useDeferredValue = function(m, N) {
    return al.H.useDeferredValue(m, N);
  }, Q.useEffect = function(m, N) {
    return al.H.useEffect(m, N);
  }, Q.useEffectEvent = function(m) {
    return al.H.useEffectEvent(m);
  }, Q.useId = function() {
    return al.H.useId();
  }, Q.useImperativeHandle = function(m, N, C) {
    return al.H.useImperativeHandle(m, N, C);
  }, Q.useInsertionEffect = function(m, N) {
    return al.H.useInsertionEffect(m, N);
  }, Q.useLayoutEffect = function(m, N) {
    return al.H.useLayoutEffect(m, N);
  }, Q.useMemo = function(m, N) {
    return al.H.useMemo(m, N);
  }, Q.useOptimistic = function(m, N) {
    return al.H.useOptimistic(m, N);
  }, Q.useReducer = function(m, N, C) {
    return al.H.useReducer(m, N, C);
  }, Q.useRef = function(m) {
    return al.H.useRef(m);
  }, Q.useState = function(m) {
    return al.H.useState(m);
  }, Q.useSyncExternalStore = function(m, N, C) {
    return al.H.useSyncExternalStore(
      m,
      N,
      C
    );
  }, Q.useTransition = function() {
    return al.H.useTransition();
  }, Q.version = "19.3.1", Q;
}
var u1;
function Ho() {
  return u1 || (u1 = 1, Oo.exports = rh()), Oo.exports;
}
var Se = Ho();
const f = /* @__PURE__ */ oh(Se);
var Ao = { exports: {} }, rn = {}, Mo = { exports: {} }, Do = {};
var n1;
function mh() {
  return n1 || (n1 = 1, (function(S) {
    function R(O, G) {
      var Z = O.length;
      O.push(G);
      l: for (; 0 < Z; ) {
        var dl = Z - 1 >>> 1, il = O[dl];
        if (0 < _l(il, G))
          O[dl] = G, O[Z] = il, Z = dl;
        else break l;
      }
    }
    function q(O) {
      return O.length === 0 ? null : O[0];
    }
    function g(O) {
      if (O.length === 0) return null;
      var G = O[0], Z = O.pop();
      if (Z !== G) {
        O[0] = Z;
        l: for (var dl = 0, il = O.length, Rt = il >>> 1; dl < Rt; ) {
          var ee = 2 * (dl + 1) - 1, Pe = O[ee], m = ee + 1, N = O[m];
          if (0 > _l(Pe, Z))
            m < il && 0 > _l(N, Pe) ? (O[dl] = N, O[m] = Z, dl = m) : (O[dl] = Pe, O[ee] = Z, dl = ee);
          else if (m < il && 0 > _l(N, Z))
            O[dl] = N, O[m] = Z, dl = m;
          else break l;
        }
      }
      return G;
    }
    function _l(O, G) {
      var Z = O.sortIndex - G.sortIndex;
      return Z !== 0 ? Z : O.id - G.id;
    }
    if (S.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var p = performance;
      S.unstable_now = function() {
        return p.now();
      };
    } else {
      var ol = Date, bl = ol.now();
      S.unstable_now = function() {
        return ol.now() - bl;
      };
    }
    var ll = [], Cl = [], x = 1, T = null, B = 3, Rl = !1, ct = !1, Pl = !1, yl = !1, Tt = typeof setTimeout == "function" ? setTimeout : null, it = typeof clearTimeout == "function" ? clearTimeout : null, Fe = typeof setImmediate < "u" ? setImmediate : null;
    function jt(O) {
      for (var G = q(Cl); G !== null; ) {
        if (G.callback === null) g(Cl);
        else if (G.startTime <= O)
          g(Cl), G.sortIndex = G.expirationTime, R(ll, G);
        else break;
        G = q(Cl);
      }
    }
    function Xt(O) {
      if (Pl = !1, jt(O), !ct)
        if (q(ll) !== null)
          ct = !0, ft || (ft = !0, ot());
        else {
          var G = q(Cl);
          G !== null && ql(Xt, G.startTime - O);
        }
    }
    var ft = !1, w = -1, al = 5, Qt = -1;
    function zt() {
      return yl ? !0 : !(S.unstable_now() - Qt < al);
    }
    function Nt() {
      if (yl = !1, ft) {
        var O = S.unstable_now();
        Qt = O;
        var G = !0;
        try {
          l: {
            ct = !1, Pl && (Pl = !1, it(w), w = -1), Rl = !0;
            var Z = B;
            try {
              t: {
                for (jt(O), T = q(ll); T !== null && !(T.expirationTime > O && zt()); ) {
                  var dl = T.callback;
                  if (typeof dl == "function") {
                    T.callback = null, B = T.priorityLevel;
                    var il = dl(
                      T.expirationTime <= O
                    );
                    if (O = S.unstable_now(), typeof il == "function") {
                      T.callback = il, jt(O), G = !0;
                      break t;
                    }
                    T === q(ll) && g(ll), jt(O);
                  } else g(ll);
                  T = q(ll);
                }
                if (T !== null) G = !0;
                else {
                  var Rt = q(Cl);
                  Rt !== null && ql(
                    Xt,
                    Rt.startTime - O
                  ), G = !1;
                }
              }
              break l;
            } finally {
              T = null, B = Z, Rl = !1;
            }
            G = void 0;
          }
        } finally {
          G ? ot() : ft = !1;
        }
      }
    }
    var ot;
    if (typeof Fe == "function")
      ot = function() {
        Fe(Nt);
      };
    else if (typeof MessageChannel < "u") {
      var Te = new MessageChannel(), Ie = Te.port2;
      Te.port1.onmessage = Nt, ot = function() {
        Ie.postMessage(null);
      };
    } else
      ot = function() {
        Tt(Nt, 0);
      };
    function ql(O, G) {
      w = Tt(function() {
        O(S.unstable_now());
      }, G);
    }
    S.unstable_IdlePriority = 5, S.unstable_ImmediatePriority = 1, S.unstable_LowPriority = 4, S.unstable_NormalPriority = 3, S.unstable_Profiling = null, S.unstable_UserBlockingPriority = 2, S.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, S.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : al = 0 < O ? Math.floor(1e3 / O) : 5;
    }, S.unstable_getCurrentPriorityLevel = function() {
      return B;
    }, S.unstable_next = function(O) {
      switch (B) {
        case 1:
        case 2:
        case 3:
          var G = 3;
          break;
        default:
          G = B;
      }
      var Z = B;
      B = G;
      try {
        return O();
      } finally {
        B = Z;
      }
    }, S.unstable_requestPaint = function() {
      yl = !0;
    }, S.unstable_runWithPriority = function(O, G) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var Z = B;
      B = O;
      try {
        return G();
      } finally {
        B = Z;
      }
    }, S.unstable_scheduleCallback = function(O, G, Z) {
      var dl = S.unstable_now();
      switch (typeof Z == "object" && Z !== null ? (Z = Z.delay, Z = typeof Z == "number" && 0 < Z ? dl + Z : dl) : Z = dl, O) {
        case 1:
          var il = -1;
          break;
        case 2:
          il = 250;
          break;
        case 5:
          il = 1073741823;
          break;
        case 4:
          il = 1e4;
          break;
        default:
          il = 5e3;
      }
      return il = Z + il, O = {
        id: x++,
        callback: G,
        priorityLevel: O,
        startTime: Z,
        expirationTime: il,
        sortIndex: -1
      }, Z > dl ? (O.sortIndex = Z, R(Cl, O), q(ll) === null && O === q(Cl) && (Pl ? (it(w), w = -1) : Pl = !0, ql(Xt, Z - dl))) : (O.sortIndex = il, R(ll, O), ct || Rl || (ct = !0, ft || (ft = !0, ot()))), O;
    }, S.unstable_shouldYield = zt, S.unstable_wrapCallback = function(O) {
      var G = B;
      return function() {
        var Z = B;
        B = G;
        try {
          return O.apply(this, arguments);
        } finally {
          B = Z;
        }
      };
    };
  })(Do)), Do;
}
var c1;
function sh() {
  return c1 || (c1 = 1, Mo.exports = mh()), Mo.exports;
}
var Uo = { exports: {} }, wl = {};
var i1;
function vh() {
  if (i1) return wl;
  i1 = 1;
  var S = Ho();
  function R(x) {
    var T = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      T += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var B = 2; B < arguments.length; B++)
        T += "&args[]=" + encodeURIComponent(arguments[B]);
    }
    return "Minified React error #" + x + "; visit " + T + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function q() {
  }
  var g = {
    d: {
      f: q,
      r: function() {
        throw Error(R(522));
      },
      D: q,
      C: q,
      L: q,
      m: q,
      X: q,
      S: q,
      M: q
    },
    p: 0,
    findDOMNode: null
  }, _l = /* @__PURE__ */ Symbol.for("react.portal"), p = /* @__PURE__ */ Symbol.for("react.recoverable"), ol = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function bl(x, T, B) {
    var Rl = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: _l,
      key: Rl == null ? null : Rl === ol ? ol : "" + Rl,
      children: x,
      containerInfo: T,
      implementation: B
    };
  }
  var ll = S.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Cl(x, T) {
    if (x === "font") return "";
    if (typeof T == "string")
      return T === "use-credentials" ? T : "";
  }
  return wl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = g, wl.browser = function(x) {
    return { $$typeof: p, _reason: x };
  }, wl.createPortal = function(x, T) {
    var B = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!T || T.nodeType !== 1 && T.nodeType !== 9 && T.nodeType !== 11)
      throw Error(R(299));
    return bl(x, T, null, B);
  }, wl.flushSync = function(x) {
    var T = ll.T, B = g.p;
    try {
      if (ll.T = null, g.p = 2, x) return x();
    } finally {
      ll.T = T, g.p = B, g.d.f();
    }
  }, wl.preconnect = function(x, T) {
    typeof x == "string" && (T ? (T = T.crossOrigin, T = typeof T == "string" ? T === "use-credentials" ? T : "" : void 0) : T = null, g.d.C(x, T));
  }, wl.prefetchDNS = function(x) {
    typeof x == "string" && g.d.D(x);
  }, wl.preinit = function(x, T) {
    if (typeof x == "string" && T && typeof T.as == "string") {
      var B = T.as, Rl = Cl(B, T.crossOrigin), ct = typeof T.integrity == "string" ? T.integrity : void 0, Pl = typeof T.fetchPriority == "string" ? T.fetchPriority : void 0;
      B === "style" ? g.d.S(
        x,
        typeof T.precedence == "string" ? T.precedence : void 0,
        {
          crossOrigin: Rl,
          integrity: ct,
          fetchPriority: Pl
        }
      ) : B === "script" && g.d.X(x, {
        crossOrigin: Rl,
        integrity: ct,
        fetchPriority: Pl,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0
      });
    }
  }, wl.preinitModule = function(x, T) {
    if (typeof x == "string")
      if (typeof T == "object" && T !== null) {
        if (T.as == null || T.as === "script") {
          var B = Cl(
            T.as,
            T.crossOrigin
          );
          g.d.M(x, {
            crossOrigin: B,
            integrity: typeof T.integrity == "string" ? T.integrity : void 0,
            nonce: typeof T.nonce == "string" ? T.nonce : void 0,
            fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
          });
        }
      } else T == null && g.d.M(x);
  }, wl.preload = function(x, T) {
    if (typeof x == "string" && typeof T == "object" && T !== null && typeof T.as == "string") {
      var B = T.as, Rl = Cl(B, T.crossOrigin);
      g.d.L(x, B, {
        crossOrigin: Rl,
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
  }, wl.preloadModule = function(x, T) {
    if (typeof x == "string")
      if (T) {
        var B = Cl(T.as, T.crossOrigin);
        g.d.m(x, {
          as: typeof T.as == "string" && T.as !== "script" ? T.as : void 0,
          crossOrigin: B,
          integrity: typeof T.integrity == "string" ? T.integrity : void 0,
          nonce: typeof T.nonce == "string" ? T.nonce : void 0,
          fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
        });
      } else g.d.m(x);
  }, wl.requestFormReset = function(x) {
    g.d.r(x);
  }, wl.unstable_batchedUpdates = function(x, T) {
    return x(T);
  }, wl.useFormState = function(x, T, B) {
    return ll.H.useFormState(x, T, B);
  }, wl.useFormStatus = function() {
    return ll.H.useHostTransitionStatus();
  }, wl.version = "19.3.1", wl;
}
var f1;
function dh() {
  if (f1) return Uo.exports;
  f1 = 1;
  function S() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(S);
      } catch (R) {
        console.error(R);
      }
  }
  return S(), Uo.exports = vh(), Uo.exports;
}
var o1;
function hh() {
  if (o1) return rn;
  o1 = 1;
  var S = sh(), R = Ho(), q = dh();
  function g(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function _l(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function p(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function ol(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function bl(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function ll(l) {
    if (p(l) !== l)
      throw Error(g(188));
  }
  function Cl(l) {
    var t = l.alternate;
    if (!t) {
      if (t = p(l), t === null) throw Error(g(188));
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
        throw Error(g(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var c = !1, i = u.child; i; ) {
          if (i === e) {
            c = !0, e = u, a = n;
            break;
          }
          if (i === a) {
            c = !0, a = u, e = n;
            break;
          }
          i = i.sibling;
        }
        if (!c) {
          for (i = n.child; i; ) {
            if (i === e) {
              c = !0, e = n, a = u;
              break;
            }
            if (i === a) {
              c = !0, a = n, e = u;
              break;
            }
            i = i.sibling;
          }
          if (!c) throw Error(g(189));
        }
      }
      if (e.alternate !== a) throw Error(g(190));
    }
    if (e.tag !== 3) throw Error(g(188));
    return e.stateNode.current === e ? l : t;
  }
  function x(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = x(l), t !== null) return t;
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
  function B(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function Rl(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function ct(l) {
    var t = [null, null], e = B(l);
    return e === null || Pl(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function Pl(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && Pl(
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
  function yl(l) {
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
  var Tt = null, it = null;
  function Fe(l, t, e) {
    return l === e ? !0 : l === t ? (Tt = l, !0) : !1;
  }
  function jt(l, t, e) {
    return l === e ? (it = l, !1) : l === t ? (it !== null && (Tt = l), !0) : !1;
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
  var w = Object.assign, al = /* @__PURE__ */ Symbol.for("react.element"), Qt = /* @__PURE__ */ Symbol.for("react.transitional.element"), zt = /* @__PURE__ */ Symbol.for("react.portal"), Nt = /* @__PURE__ */ Symbol.for("react.fragment"), ot = /* @__PURE__ */ Symbol.for("react.strict_mode"), Te = /* @__PURE__ */ Symbol.for("react.profiler"), Ie = /* @__PURE__ */ Symbol.for("react.consumer"), ql = /* @__PURE__ */ Symbol.for("react.context"), O = /* @__PURE__ */ Symbol.for("react.forward_ref"), G = /* @__PURE__ */ Symbol.for("react.suspense"), Z = /* @__PURE__ */ Symbol.for("react.suspense_list"), dl = /* @__PURE__ */ Symbol.for("react.memo"), il = /* @__PURE__ */ Symbol.for("react.lazy"), Rt = /* @__PURE__ */ Symbol.for("react.activity"), ee = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Pe = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), m = /* @__PURE__ */ Symbol.for("react.view_transition"), N = /* @__PURE__ */ Symbol.for("react.recoverable"), C = Symbol.iterator;
  function H(l) {
    return l === null || typeof l != "object" ? null : (l = C && l[C] || l["@@iterator"], typeof l == "function" ? l : null);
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
      case Te:
        return "Profiler";
      case ot:
        return "StrictMode";
      case G:
        return "Suspense";
      case Z:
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
        case ql:
          return l.displayName || "Context";
        case Ie:
          return (l._context.displayName || "Context") + ".Consumer";
        case O:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case dl:
          return t = l.displayName || null, t !== null ? t : tl(l.type) || "Memo";
        case il:
          t = l._payload, l = l._init;
          try {
            return tl(l(t));
          } catch {
          }
      }
    return null;
  }
  var ul = Array.isArray, D = R.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = q.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Vc = [], pa = -1;
  function Vt(l) {
    return { current: l };
  }
  function jl(l) {
    0 > pa || (l.current = Vc[pa], Vc[pa] = null, pa--);
  }
  function gl(l, t) {
    pa++, Vc[pa] = l.current, l.current = t;
  }
  var Lt = Vt(null), hu = Vt(null), ze = Vt(null), sn = Vt(null);
  function vn(l, t) {
    switch (gl(ze, t), gl(hu, l), gl(Lt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? ss(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = ss(t), l = vs(t, l);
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
    jl(Lt), gl(Lt, l);
  }
  function _a() {
    jl(Lt), jl(hu), jl(ze);
  }
  function Lc(l) {
    var t = l.memoizedState;
    t !== null && (su._currentValue = t.memoizedState, gl(sn, l)), t = Lt.current;
    var e = vs(t, l.type);
    t !== e && (gl(hu, l), gl(Lt, e));
  }
  function dn(l) {
    hu.current === l && (jl(Lt), jl(hu)), sn.current === l && (jl(sn), su._currentValue = ae);
  }
  var Kc, Ro;
  function Ne(l) {
    if (Kc === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Kc = t && t[1] || "", Ro = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Kc + l + Ro;
  }
  var Jc = !1;
  function wc(l, t) {
    if (!l || Jc) return "";
    Jc = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var z = function() {
                throw Error();
              };
              if (Object.defineProperty(z.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(z, []);
                } catch (_) {
                  var s = _;
                }
                Reflect.construct(l, [], z);
              } else {
                try {
                  z.call();
                } catch (_) {
                  s = _;
                }
                z = !1;
                try {
                  var y = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), z = !0, new l();
                } finally {
                  z && (y !== void 0 ? Object.defineProperty(l.prototype, "props", y) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (_) {
                s = _;
              }
              (z = l()) && typeof z.catch == "function" && z.catch(function() {
              });
            }
          } catch (_) {
            if (_ && s && typeof _.stack == "string")
              return [_.stack, s.stack];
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
      var n = a.DetermineComponentFrameRoot(), c = n[0], i = n[1];
      if (c && i) {
        var o = c.split(`
`), d = i.split(`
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
      Jc = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? Ne(e) : "";
  }
  function v1(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Ne(l.type);
      case 16:
        return Ne("Lazy");
      case 13:
        return l.child !== t && t !== null ? Ne("Suspense Fallback") : Ne("Suspense");
      case 19:
        return Ne("SuspenseList");
      case 0:
      case 15:
        return wc(l.type, !1);
      case 11:
        return wc(l.type.render, !1);
      case 1:
        return wc(l.type, !0);
      case 31:
        return Ne("Activity");
      case 30:
        return Ne("ViewTransition");
      default:
        return "";
    }
  }
  function qo(l) {
    try {
      var t = "", e = null;
      do
        t += v1(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var kc = Object.prototype.hasOwnProperty, $c = S.unstable_scheduleCallback, Wc = S.unstable_cancelCallback, d1 = S.unstable_shouldYield, h1 = S.unstable_requestPaint, rt = S.unstable_now, y1 = S.unstable_getCurrentPriorityLevel, Yo = S.unstable_ImmediatePriority, Bo = S.unstable_UserBlockingPriority, hn = S.unstable_NormalPriority, g1 = S.unstable_LowPriority, xo = S.unstable_IdlePriority, E1 = S.log, S1 = S.unstable_setDisableYieldValue, yu = null, mt = null;
  function pe(l) {
    if (typeof E1 == "function" && S1(l), mt && typeof mt.setStrictMode == "function")
      try {
        mt.setStrictMode(yu, l);
      } catch {
      }
  }
  var st = Math.clz32 ? Math.clz32 : z1, b1 = Math.log, T1 = Math.LN2;
  function z1(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (b1(l) / T1 | 0) | 0;
  }
  var yn = 256, gn = 262144, En = 4194304;
  function la(l) {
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
  function Sn(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, c = l.pingedLanes;
    l = l.warmLanes;
    var i = a & 134217727;
    return i !== 0 ? (a = i & ~n, a !== 0 ? u = la(a) : (c &= i, c !== 0 ? u = la(c) : e || (e = i & ~l, e !== 0 && (u = la(e))))) : (i = a & ~n, i !== 0 ? u = la(i) : c !== 0 ? u = la(c) : e || (e = a & ~l, e !== 0 && (u = la(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function gu(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Go(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - st(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function N1(l, t) {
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
  function Zo() {
    var l = En;
    return En <<= 1, (En & 62914560) === 0 && (En = 4194304), l;
  }
  function Fc(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function Eu(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function p1(l, t, e, a, u, n) {
    var c = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var i = l.entanglements, o = l.expirationTimes, d = l.hiddenUpdates;
    for (e = c & ~e; 0 < e; ) {
      var E = 31 - st(e), z = 1 << E;
      i[E] = 0, o[E] = -1;
      var s = d[E];
      if (s !== null)
        for (d[E] = null, E = 0; E < s.length; E++) {
          var y = s[E];
          y !== null && (y.lane &= -536870913);
        }
      e &= ~z;
    }
    a !== 0 && jo(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(c & ~t));
  }
  function jo(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - st(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Xo(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - st(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function Qo(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : Ic(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function Ic(l) {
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
  function Pc(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Vo() {
    var l = X.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Ws(l.type));
  }
  function Lo(l, t) {
    var e = X.p;
    try {
      return X.p = l, t();
    } finally {
      X.p = e;
    }
  }
  var ue = Math.random().toString(36).slice(2), Xl = "__reactFiber$" + ue, lt = "__reactProps$" + ue, Oa = "__reactContainer$" + ue, Ko = "__reactEvents$" + ue, _1 = "__reactListeners$" + ue, O1 = "__reactHandles$" + ue, Jo = "__reactResources$" + ue, Su = "__reactMarker$" + ue, bn = "__reactLoad$" + ue;
  function Tn(l) {
    delete l[Xl], delete l[lt], delete l[_1], delete l[O1];
  }
  function ta(l) {
    var t;
    if (t = l[Xl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Oa] || e[Xl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = Us(l); l !== null; ) {
            if (e = l[Xl]) return e;
            l = Us(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function Aa(l) {
    if (l = l[Xl] || l[Oa]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function bu(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(g(33));
  }
  function Ma(l) {
    var t = l[Jo];
    return t || (t = l[Jo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Yl(l) {
    l[Su] = !0;
  }
  function wo(l) {
    l[bn] = void 0;
  }
  var ko = /* @__PURE__ */ new Set(), $o = {};
  function ea(l, t) {
    Da(l, t), Da(l + "Capture", t);
  }
  function Da(l, t) {
    for ($o[l] = t, l = 0; l < t.length; l++)
      ko.add(t[l]);
  }
  var A1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Wo = {}, Fo = {};
  function M1(l) {
    return kc.call(Fo, l) ? !0 : kc.call(Wo, l) ? !1 : A1.test(l) ? Fo[l] = !0 : (Wo[l] = !0, !1);
  }
  var el = !1;
  function Io() {
    var l = el;
    return el = !1, l;
  }
  function zn(l, t, e) {
    if (M1(t))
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
  function Nn(l, t, e) {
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
  function vt(l) {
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
  function Po(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function D1(l, t, e) {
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
  function li(l) {
    if (!l._valueTracker) {
      var t = Po(l) ? "checked" : "value";
      l._valueTracker = D1(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function lr(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), a = "";
    return l && (a = Po(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), !0) : !1;
  }
  var U1 = /[\n"\\]/g;
  function pt(l) {
    return l.replace(
      U1,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ti(l, t, e, a, u, n, c, i) {
    l.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.type = c : l.removeAttribute("type"), t != null ? c === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + vt(t)) : l.value !== "" + vt(t) && (l.value = "" + vt(t)) : c !== "submit" && c !== "reset" || l.removeAttribute("value"), t != null ? c === "number" && l.value == t ? ei(l, vt(l.value)) : ei(l, vt(t)) : e != null ? ei(l, vt(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.name = "" + vt(i) : l.removeAttribute("name");
  }
  function tr(l, t, e, a, u, n, c, i) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        li(l);
        return;
      }
      e = e != null ? "" + vt(e) : "", t = t != null ? "" + vt(t) : e, i || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = i ? l.checked : !!a, l.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (l.name = c), li(l);
  }
  function ei(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Ua(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + vt(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          l[u].selected = !0, a && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function er(l, t, e) {
    if (t != null && (t = "" + vt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + vt(e) : "";
  }
  function ar(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(g(92));
        if (ul(a)) {
          if (1 < a.length) throw Error(g(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = vt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), li(l);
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
  var C1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function ur(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || C1.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function nr(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(g(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", el = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (ur(l, u, a), el = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && ur(l, n, t[n]);
  }
  function ai(l) {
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
  var H1 = /* @__PURE__ */ new Map([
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
  ]), R1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function pn(l) {
    return R1.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Kt() {
  }
  var ui = null;
  function ni(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Ha = null, Ra = null;
  function cr(l) {
    var t = Aa(l);
    if (t && (l = t.stateNode)) {
      var e = l[lt] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (ti(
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
              'input[name="' + pt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[lt] || null;
                if (!u) throw Error(g(90));
                ti(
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
              a = e[t], a.form === l.form && lr(a);
          }
          break l;
        case "textarea":
          er(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && Ua(l, !!e.multiple, t, !1);
      }
    }
  }
  var ci = !1;
  function ir(l, t, e) {
    if (ci) return l(t, e);
    ci = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (ci = !1, (Ha !== null || Ra !== null) && (pc(), Ha && (t = Ha, l = Ra, Ra = Ha = null, cr(t), l)))
        for (t = 0; t < l.length; t++) cr(l[t]);
    }
  }
  function Tu(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[lt] || null;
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
  var ce = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ii = !1;
  if (ce)
    try {
      var zu = {};
      Object.defineProperty(zu, "passive", {
        get: function() {
          ii = !0;
        }
      }), window.addEventListener("test", zu, zu), window.removeEventListener("test", zu, zu);
    } catch {
      ii = !1;
    }
  var _e = null, fi = null, _n = null;
  function fr() {
    if (_n) return _n;
    var l, t = fi, e = t.length, a, u = "value" in _e ? _e.value : _e.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var c = e - l;
    for (a = 1; a <= c && t[e - a] === u[n - a]; a++) ;
    return _n = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function On(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function An() {
    return !0;
  }
  function or() {
    return !1;
  }
  function $l(l) {
    function t(e, a, u, n, c) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = c, this.currentTarget = null;
      for (var i in l)
        l.hasOwnProperty(i) && (e = l[i], this[i] = e ? e(n) : n[i]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? An : or, this.isPropagationStopped = or, this;
    }
    return w(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = An);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = An);
      },
      persist: function() {
      },
      isPersistent: An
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
  }, Mn = $l(Oe), Nu = w({}, Oe, { view: 0, detail: 0 }), q1 = $l(Nu), oi, ri, pu, Dn = w({}, Nu, {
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
    getModifierState: si,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== pu && (pu && l.type === "mousemove" ? (oi = l.screenX - pu.screenX, ri = l.screenY - pu.screenY) : ri = oi = 0, pu = l), oi);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : ri;
    }
  }), rr = $l(Dn), Y1 = w({}, Dn, { dataTransfer: 0 }), B1 = $l(Y1), x1 = w({}, Nu, { relatedTarget: 0 }), mi = $l(x1), G1 = w({}, Oe, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Z1 = $l(G1), j1 = w({}, Oe, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), X1 = $l(j1), Q1 = w({}, Oe, { data: 0 }), mr = $l(Q1), V1 = {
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
  }, L1 = {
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
  function J1(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = K1[l]) ? !!t[l] : !1;
  }
  function si() {
    return J1;
  }
  var w1 = w({}, Nu, {
    key: function(l) {
      if (l.key) {
        var t = V1[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = On(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? L1[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: si,
    charCode: function(l) {
      return l.type === "keypress" ? On(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? On(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), k1 = $l(w1), $1 = w({}, Dn, {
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
  }), sr = $l($1), W1 = w({}, Oe, { submitter: 0 }), F1 = $l(W1), I1 = w({}, Nu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: si
  }), P1 = $l(I1), lv = w({}, Oe, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), tv = $l(lv), ev = w({}, Dn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), av = $l(ev), uv = w({}, Oe, {
    newState: 0,
    oldState: 0,
    source: 0
  }), nv = $l(uv), cv = [9, 13, 27, 32], vi = ce && "CompositionEvent" in window, _u = null;
  ce && "documentMode" in document && (_u = document.documentMode);
  var iv = ce && "TextEvent" in window && !_u, vr = ce && (!vi || _u && 8 < _u && 11 >= _u), dr = " ", hr = !1;
  function yr(l, t) {
    switch (l) {
      case "keyup":
        return cv.indexOf(t.keyCode) !== -1;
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
  function gr(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var qa = !1;
  function fv(l, t) {
    switch (l) {
      case "compositionend":
        return gr(t);
      case "keypress":
        return t.which !== 32 ? null : (hr = !0, dr);
      case "textInput":
        return l = t.data, l === dr && hr ? null : l;
      default:
        return null;
    }
  }
  function ov(l, t) {
    if (qa)
      return l === "compositionend" || !vi && yr(l, t) ? (l = fr(), _n = fi = _e = null, qa = !1, l) : null;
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
        return vr && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var rv = {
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
  function Er(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!rv[l.type] : t === "textarea";
  }
  function Sr(l, t, e, a) {
    Ha ? Ra ? Ra.push(a) : Ra = [a] : Ha = a, t = Uc(t, "onChange"), 0 < t.length && (e = new Mn(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var Ou = null, Au = null;
  function mv(l) {
    cs(l, 0);
  }
  function Un(l) {
    var t = bu(l);
    if (lr(t)) return l;
  }
  function br(l, t) {
    if (l === "change") return t;
  }
  var Tr = !1;
  if (ce) {
    var di;
    if (ce) {
      var hi = "oninput" in document;
      if (!hi) {
        var zr = document.createElement("div");
        zr.setAttribute("oninput", "return;"), hi = typeof zr.oninput == "function";
      }
      di = hi;
    } else di = !1;
    Tr = di && (!document.documentMode || 9 < document.documentMode);
  }
  function Nr() {
    Ou && (Ou.detachEvent("onpropertychange", pr), Au = Ou = null);
  }
  function pr(l) {
    if (l.propertyName === "value" && Un(Au)) {
      var t = [];
      Sr(
        t,
        Au,
        l,
        ni(l)
      ), ir(mv, t);
    }
  }
  function sv(l, t, e) {
    l === "focusin" ? (Nr(), Ou = t, Au = e, Ou.attachEvent("onpropertychange", pr)) : l === "focusout" && Nr();
  }
  function vv(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Un(Au);
  }
  function dv(l, t) {
    if (l === "click") return Un(t);
  }
  function hv(l, t) {
    if (l === "input" || l === "change")
      return Un(t);
  }
  function yv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var dt = typeof Object.is == "function" ? Object.is : yv;
  function Mu(l, t) {
    if (dt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!kc.call(t, u) || !dt(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function yi(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function _r(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Or(l, t) {
    var e = _r(l);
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
      e = _r(e);
    }
  }
  function Ar(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ar(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Mr(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = yi(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = yi(l.document);
    }
    return t;
  }
  function gi(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var gv = ce && "documentMode" in document && 11 >= document.documentMode, Ya = null, Ei = null, Du = null, Si = !1;
  function Dr(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    Si || Ya == null || Ya !== yi(a) || (a = Ya, "selectionStart" in a && gi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Du && Mu(Du, a) || (Du = a, a = Uc(Ei, "onSelect"), 0 < a.length && (t = new Mn(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = Ya)));
  }
  function aa(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Ba = {
    animationend: aa("Animation", "AnimationEnd"),
    animationiteration: aa("Animation", "AnimationIteration"),
    animationstart: aa("Animation", "AnimationStart"),
    transitionrun: aa("Transition", "TransitionRun"),
    transitionstart: aa("Transition", "TransitionStart"),
    transitioncancel: aa("Transition", "TransitionCancel"),
    transitionend: aa("Transition", "TransitionEnd")
  }, bi = {}, Ur = {};
  ce && (Ur = document.createElement("div").style, "AnimationEvent" in window || (delete Ba.animationend.animation, delete Ba.animationiteration.animation, delete Ba.animationstart.animation), "TransitionEvent" in window || delete Ba.transitionend.transition);
  function ua(l) {
    if (bi[l]) return bi[l];
    if (!Ba[l]) return l;
    var t = Ba[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in Ur)
        return bi[l] = t[e];
    return l;
  }
  var Cr = ua("animationend"), Hr = ua("animationiteration"), Rr = ua("animationstart"), Ev = ua("transitionrun"), Sv = ua("transitionstart"), bv = ua("transitioncancel"), qr = ua("transitionend"), Yr = /* @__PURE__ */ new Map(), Ti = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ti.push("scrollEnd");
  function qt(l, t) {
    Yr.set(l, t), ea(t, [l]);
  }
  var Tv = 0;
  function ie(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Gt.identifierPrefix;
    var e = Tv++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function Br(l) {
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
  function fe(l, t) {
    return l = Br(l), t = Br(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var Cn = typeof reportError == "function" ? reportError : function(l) {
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
  }, _t = [], xa = 0, zi = 0;
  function Hn() {
    for (var l = xa, t = zi = xa = 0; t < l; ) {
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
      n !== 0 && xr(e, u, n);
    }
  }
  function Rn(l, t, e, a) {
    _t[xa++] = l, _t[xa++] = t, _t[xa++] = e, _t[xa++] = a, zi |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Ni(l, t, e, a) {
    return Rn(l, t, e, a), qn(l);
  }
  function na(l, t) {
    return Rn(l, null, null, t), qn(l);
  }
  function xr(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - st(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function qn(l) {
    if (50 < Fu)
      throw Fu = 0, Nc = null, Error(g(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ga = {};
  function zv(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function tt(l, t, e, a) {
    return new zv(l, t, e, a);
  }
  function pi(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function oe(l, t) {
    var e = l.alternate;
    return e === null ? (e = tt(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function Gr(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Yn(l, t, e, a, u, n) {
    var c = 0;
    if (a = l, typeof a == "function") pi(a) && (c = 1);
    else if (typeof a == "string")
      c = Wd(
        l,
        e,
        Lt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Rt:
          return l = tt(31, e, t, u), l.elementType = Rt, l.lanes = n, l;
        case Nt:
          return ca(e.children, u, n, t);
        case ot:
          c = 8, u |= 24;
          break;
        case Te:
          return l = tt(12, e, t, u | 2), l.elementType = Te, l.lanes = n, l;
        case G:
          return l = tt(13, e, t, u), l.elementType = G, l.lanes = n, l;
        case Z:
          return l = tt(19, e, t, u), l.elementType = Z, l.lanes = n, l;
        case ee:
        case m:
          return l = u | 32, l = tt(30, e, t, l), l.elementType = m, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case ql:
                c = 10;
                break l;
              case Ie:
                c = 9;
                break l;
              case O:
                c = 11;
                break l;
              case dl:
                c = 14;
                break l;
              case il:
                c = 16, a = null;
                break l;
            }
          c = 29, e = Error(
            g(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = tt(c, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ca(l, t, e, a) {
    return l = tt(7, l, a, t), l.lanes = e, l;
  }
  function _i(l, t, e) {
    return l = tt(6, l, null, t), l.lanes = e, l;
  }
  function Zr(l) {
    var t = tt(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Oi(l, t, e) {
    return t = tt(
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
  var jr = /* @__PURE__ */ new WeakMap();
  function Ot(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = jr.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: qo(t)
      }, jr.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: qo(t)
    };
  }
  var Za = [], ja = 0, Bn = null, Uu = 0, At = [], Mt = 0, Ae = null, Jt = 1, wt = "";
  function re(l, t) {
    Za[ja++] = Uu, Za[ja++] = Bn, Bn = l, Uu = t;
  }
  function Xr(l, t, e) {
    At[Mt++] = Jt, At[Mt++] = wt, At[Mt++] = Ae, Ae = l;
    var a = Jt;
    l = wt;
    var u = 32 - st(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - st(t) + u;
    if (30 < n) {
      var c = u - u % 5;
      n = (a & (1 << c) - 1).toString(32), a >>= c, u -= c, Jt = 1 << 32 - st(t) + u | e << u | a, wt = n + l;
    } else
      Jt = 1 << n | e << u | a, wt = l;
  }
  function xn(l) {
    l.return !== null && (re(l, 1), Xr(l, 1, 0));
  }
  function Ai(l) {
    for (; l === Bn; )
      Bn = Za[--ja], Za[ja] = null, Uu = Za[--ja], Za[ja] = null;
    for (; l === Ae; )
      Ae = At[--Mt], At[Mt] = null, wt = At[--Mt], At[Mt] = null, Jt = At[--Mt], At[Mt] = null;
  }
  function Qr(l, t) {
    At[Mt++] = Jt, At[Mt++] = wt, At[Mt++] = Ae, Jt = t.id, wt = t.overflow, Ae = l;
  }
  var Bl = null, El = null, J = !1, Me = null, Dt = !1, Mi = Error(g(519));
  function De(l) {
    var t = Error(
      g(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Cu(Ot(t, l)), Mi;
  }
  function Vr(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[Xl] = l, t[lt] = a, e) {
      case "dialog":
        $("cancel", t), $("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        $("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Pu.length; e++)
          $(Pu[e], t);
        break;
      case "source":
        $("error", t);
        break;
      case "img":
      case "image":
      case "link":
        $("error", t), $("load", t);
        break;
      case "details":
        $("toggle", t);
        break;
      case "input":
        $("invalid", t), tr(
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
        $("invalid", t);
        break;
      case "textarea":
        $("invalid", t), ar(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || rs(t.textContent, e) ? (a.popover != null && ($("beforetoggle", t), $("toggle", t)), a.onScroll != null && $("scroll", t), a.onScrollEnd != null && $("scrollend", t), a.onClick != null && (t.onclick = Kt), t = !0) : t = !1, t || De(l, !0);
  }
  function Gn(l) {
    for (Bl = l.return; Bl; )
      switch (Bl.tag) {
        case 5:
        case 31:
        case 13:
          Dt = !1;
          return;
        case 27:
        case 3:
          Dt = !0;
          return;
        default:
          Bl = Bl.return;
      }
  }
  function Xa(l) {
    if (l !== Bl) return !1;
    if (!J) return Gn(l), J = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || no(l.type, l.memoizedProps)), e = !e), e && El && De(l), Gn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(g(317));
      El = Ds(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(g(317));
      El = Ds(l);
    } else
      t === 27 ? (t = El, Ke(l.type) ? (l = ho, ho = null, El = l) : El = t) : El = Bl ? Ct(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ia() {
    El = Bl = null, J = !1;
  }
  function Di() {
    var l = Me;
    return l !== null && (ut === null ? ut = l : ut.push.apply(
      ut,
      l
    ), Me = null), l;
  }
  function Cu(l) {
    Me === null ? Me = [l] : Me.push(l);
  }
  var Ui = Vt(null), fa = null, me = null;
  function Ue(l, t, e) {
    gl(Ui, t._currentValue), t._currentValue = e;
  }
  function se(l) {
    l._currentValue = Ui.current, jl(Ui);
  }
  function Zn(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Ci(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var c = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var i = n;
          n = u;
          for (var o = 0; o < t.length; o++)
            if (i.context === t[o]) {
              n.lanes |= e, i = n.alternate, i !== null && (i.lanes |= e), Zn(
                n.return,
                e,
                l
              ), a || (c = null);
              break l;
            }
          n = i.next;
        }
      } else if (u.tag === 18) {
        if (c = u.return, c === null) throw Error(g(341));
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
  function oa(l, t, e, a) {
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
          var i = u.type;
          dt(u.pendingProps.value, c.value) || (l !== null ? l.push(i) : l = [i]);
        }
      } else if (u === sn.current) {
        if (c = u.alternate, c === null) throw Error(g(387));
        c.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(su) : l = [su]);
      }
      u = u.return;
    }
    return l !== null && Ci(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function jn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!dt(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function ra(l) {
    fa = l, me = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Ql(l) {
    return Lr(fa, l);
  }
  function Xn(l, t) {
    return fa === null && ra(l), Lr(l, t);
  }
  function Lr(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, me === null) {
      if (l === null) throw Error(g(308));
      me = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else me = me.next = t;
    return e;
  }
  var Nv = typeof AbortController < "u" ? AbortController : function() {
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
  }, pv = S.unstable_scheduleCallback, _v = S.unstable_NormalPriority, Al = {
    $$typeof: ql,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Hi() {
    return {
      controller: new Nv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Hu(l) {
    l.refCount--, l.refCount === 0 && pv(_v, function() {
      l.controller.abort();
    });
  }
  function Kr(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Ru = null;
  function Ov(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var qu = null, Ri = 0, ma = 0, Qa = null;
  function Av(l, t) {
    if (qu === null) {
      var e = qu = [];
      Ri = 0, ma = Wf(), Qa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Ri++, t.then(Jr, Jr), t;
  }
  function Jr() {
    if (--Ri === 0 && (Ru = null, qu !== null)) {
      Qa !== null && (Qa.status = "fulfilled");
      var l = qu;
      qu = null, ma = 0, Qa = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Mv(l, t) {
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
  var wr = D.S;
  D.S = function(l, t) {
    if (Z0 = rt(), typeof t == "object" && t !== null && typeof t.then == "function" && Av(l, t), Ru !== null)
      for (var e = cu; e !== null; )
        Kr(e, Ru), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = cu; a !== null; )
        Kr(a, e), a = a.next;
      if (ma !== 0) {
        a = Ru, a === null && (a = Ru = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    wr !== null && wr(l, t);
  };
  var sa = Vt(null);
  function qi() {
    var l = sa.current;
    return l !== null ? l : hl.pooledCache;
  }
  function Qn(l, t) {
    t === null ? gl(sa, sa.current) : gl(sa, t.pool);
  }
  function kr() {
    var l = qi();
    return l === null ? null : { parent: Al._currentValue, pool: l };
  }
  var Va = Error(g(460)), Yi = Error(g(474)), Vn = Error(g(542)), Ln = { then: function() {
  } };
  function $r(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Wr(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Kt, Kt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Ir(l), l === void 0 && !("reason" in t) ? Error(g(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Kt, Kt);
        else {
          if (l = hl, l !== null && 100 < l.shellSuspendCounter)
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
            throw l = t.reason, Ir(l), l;
        }
        throw da = t, Va;
    }
  }
  function va(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (da = e, Va) : e;
    }
  }
  var da = null;
  function Fr() {
    if (da === null) throw Error(g(459));
    var l = da;
    return da = null, l;
  }
  function Ir(l) {
    if (l === Va || l === Vn)
      throw Error(g(483));
  }
  var La = null, Yu = 0;
  function Kn(l) {
    var t = Yu;
    return Yu += 1, La === null && (La = []), Wr(La, l, t);
  }
  function Ce(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Jn(l, t) {
    throw t.$$typeof === al ? Error(g(525)) : (l = Object.prototype.toString.call(t), Error(
      g(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function Pr(l) {
    function t(v, r) {
      if (l) {
        var h = v.deletions;
        h === null ? (v.deletions = [r], v.flags |= 16) : h.push(r);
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
    function n(v, r, h) {
      return v.index = h, l ? (h = v.alternate, h !== null ? (h = h.index, h < r ? (v.flags |= 2, r) : h) : (v.flags |= 134217730, r)) : (v.flags |= 1048576, r);
    }
    function c(v) {
      return l && v.alternate === null && (v.flags |= 134217730), v;
    }
    function i(v, r, h, b) {
      return r === null || r.tag !== 6 ? (r = _i(h, v.mode, b), r.return = v, r) : (r = u(r, h), r.return = v, r);
    }
    function o(v, r, h, b) {
      var A = h.type;
      return A === Nt ? (v = E(
        v,
        r,
        h.props.children,
        b,
        h.key
      ), Ce(v, h), v) : r !== null && (r.elementType === A || typeof A == "object" && A !== null && A.$$typeof === il && va(A) === r.type) ? (r = u(r, h.props), Ce(r, h), r.return = v, r) : (r = Yn(
        h.type,
        h.key,
        h.props,
        null,
        v.mode,
        b
      ), Ce(r, h), r.return = v, r);
    }
    function d(v, r, h, b) {
      return r === null || r.tag !== 4 || r.stateNode.containerInfo !== h.containerInfo || r.stateNode.implementation !== h.implementation ? (r = Oi(h, v.mode, b), r.return = v, r) : (r = u(r, h.children || []), r.return = v, r);
    }
    function E(v, r, h, b, A) {
      return r === null || r.tag !== 7 ? (r = ca(
        h,
        v.mode,
        b,
        A
      ), r.return = v, r) : (r = u(r, h), r.return = v, r);
    }
    function z(v, r, h) {
      if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint")
        return r = _i(
          "" + r,
          v.mode,
          h
        ), r.return = v, r;
      if (typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case Qt:
            return h = Yn(
              r.type,
              r.key,
              r.props,
              null,
              v.mode,
              h
            ), Ce(h, r), h.return = v, h;
          case zt:
            return r = Oi(
              r,
              v.mode,
              h
            ), r.return = v, r;
          case il:
            return r = va(r), z(v, r, h);
        }
        if (ul(r) || H(r))
          return r = ca(
            r,
            v.mode,
            h,
            null
          ), r.return = v, r;
        if (typeof r.then == "function")
          return z(v, Kn(r), h);
        if (r.$$typeof === ql)
          return z(
            v,
            Xn(v, r),
            h
          );
        Jn(v, r);
      }
      return null;
    }
    function s(v, r, h, b) {
      var A = r !== null ? r.key : null;
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return A !== null ? null : i(v, r, "" + h, b);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Qt:
            return h.key === A ? o(v, r, h, b) : null;
          case zt:
            return h.key === A ? d(v, r, h, b) : null;
          case il:
            return h = va(h), s(v, r, h, b);
        }
        if (ul(h) || H(h))
          return A !== null ? null : E(v, r, h, b, null);
        if (typeof h.then == "function")
          return s(
            v,
            r,
            Kn(h),
            b
          );
        if (h.$$typeof === ql)
          return s(
            v,
            r,
            Xn(v, h),
            b
          );
        Jn(v, h);
      }
      return null;
    }
    function y(v, r, h, b, A) {
      if (typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint")
        return v = v.get(h) || null, i(r, v, "" + b, A);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case Qt:
            return v = v.get(
              b.key === null ? h : b.key
            ) || null, o(r, v, b, A);
          case zt:
            return v = v.get(
              b.key === null ? h : b.key
            ) || null, d(r, v, b, A);
          case il:
            return b = va(b), y(
              v,
              r,
              h,
              b,
              A
            );
        }
        if (ul(b) || H(b))
          return v = v.get(h) || null, E(r, v, b, A, null);
        if (typeof b.then == "function")
          return y(
            v,
            r,
            h,
            Kn(b),
            A
          );
        if (b.$$typeof === ql)
          return y(
            v,
            r,
            h,
            Xn(r, b),
            A
          );
        Jn(r, b);
      }
      return null;
    }
    function _(v, r, h, b) {
      for (var A = null, F = null, U = r, Y = r = 0, Ul = null; U !== null && Y < h.length; Y++) {
        U.index > Y ? (Ul = U, U = null) : Ul = U.sibling;
        var I = s(
          v,
          U,
          h[Y],
          b
        );
        if (I === null) {
          U === null && (U = Ul);
          break;
        }
        l && U && I.alternate === null && t(v, U), r = n(I, r, Y), F === null ? A = I : F.sibling = I, F = I, U = Ul;
      }
      if (Y === h.length)
        return e(v, U), J && re(v, Y), A;
      if (U === null) {
        for (; Y < h.length; Y++)
          U = z(v, h[Y], b), U !== null && (r = n(
            U,
            r,
            Y
          ), F === null ? A = U : F.sibling = U, F = U);
        return J && re(v, Y), A;
      }
      for (U = a(U); Y < h.length; Y++)
        Ul = y(
          U,
          v,
          Y,
          h[Y],
          b
        ), Ul !== null && (l && (I = Ul.alternate, I !== null && U.delete(I.key === null ? Y : I.key)), r = n(
          Ul,
          r,
          Y
        ), F === null ? A = Ul : F.sibling = Ul, F = Ul);
      return l && U.forEach(function(We) {
        return t(v, We);
      }), J && re(v, Y), A;
    }
    function M(v, r, h, b) {
      if (h == null) throw Error(g(151));
      for (var A = null, F = null, U = r, Y = r = 0, Ul = null, I = h.next(); U !== null && !I.done; Y++, I = h.next()) {
        U.index > Y ? (Ul = U, U = null) : Ul = U.sibling;
        var We = s(v, U, I.value, b);
        if (We === null) {
          U === null && (U = Ul);
          break;
        }
        l && U && We.alternate === null && t(v, U), r = n(We, r, Y), F === null ? A = We : F.sibling = We, F = We, U = Ul;
      }
      if (I.done)
        return e(v, U), J && re(v, Y), A;
      if (U === null) {
        for (; !I.done; Y++, I = h.next())
          I = z(v, I.value, b), I !== null && (r = n(I, r, Y), F === null ? A = I : F.sibling = I, F = I);
        return J && re(v, Y), A;
      }
      for (U = a(U); !I.done; Y++, I = h.next())
        I = y(U, v, Y, I.value, b), I !== null && (l && (Ul = I.alternate, Ul !== null && U.delete(
          Ul.key === null ? Y : Ul.key
        )), r = n(I, r, Y), F === null ? A = I : F.sibling = I, F = I);
      return l && U.forEach(function(fh) {
        return t(v, fh);
      }), J && re(v, Y), A;
    }
    function L(v, r, h, b) {
      if (typeof h == "object" && h !== null && h.type === Nt && h.key === null && h.props.ref === void 0 && (h = h.props.children), typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Qt:
            l: {
              for (var A = h.key; r !== null; ) {
                if (r.key === A) {
                  if (A = h.type, A === Nt) {
                    if (r.tag === 7) {
                      e(
                        v,
                        r.sibling
                      ), b = u(
                        r,
                        h.props.children
                      ), Ce(b, h), b.return = v, v = b;
                      break l;
                    }
                  } else if (r.elementType === A || typeof A == "object" && A !== null && A.$$typeof === il && va(A) === r.type) {
                    e(
                      v,
                      r.sibling
                    ), b = u(r, h.props), Ce(b, h), b.return = v, v = b;
                    break l;
                  }
                  e(v, r);
                  break;
                } else t(v, r);
                r = r.sibling;
              }
              h.type === Nt ? (b = ca(
                h.props.children,
                v.mode,
                b,
                h.key
              ), Ce(b, h), b.return = v, v = b) : (b = Yn(
                h.type,
                h.key,
                h.props,
                null,
                v.mode,
                b
              ), Ce(b, h), b.return = v, v = b);
            }
            return c(v);
          case zt:
            l: {
              for (A = h.key; r !== null; ) {
                if (r.key === A)
                  if (r.tag === 4 && r.stateNode.containerInfo === h.containerInfo && r.stateNode.implementation === h.implementation) {
                    e(
                      v,
                      r.sibling
                    ), b = u(r, h.children || []), b.return = v, v = b;
                    break l;
                  } else {
                    e(v, r);
                    break;
                  }
                else t(v, r);
                r = r.sibling;
              }
              b = Oi(h, v.mode, b), b.return = v, v = b;
            }
            return c(v);
          case il:
            return h = va(h), L(
              v,
              r,
              h,
              b
            );
        }
        if (ul(h))
          return _(
            v,
            r,
            h,
            b
          );
        if (H(h)) {
          if (A = H(h), typeof A != "function") throw Error(g(150));
          return h = A.call(h), M(
            v,
            r,
            h,
            b
          );
        }
        if (typeof h.then == "function")
          return L(
            v,
            r,
            Kn(h),
            b
          );
        if (h.$$typeof === ql)
          return L(
            v,
            r,
            Xn(v, h),
            b
          );
        Jn(v, h);
      }
      return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, r !== null && r.tag === 6 ? (e(v, r.sibling), b = u(r, h), b.return = v, v = b) : (e(v, r), b = _i(h, v.mode, b), b.return = v, v = b), c(v)) : e(v, r);
    }
    return function(v, r, h, b) {
      try {
        Yu = 0;
        var A = L(
          v,
          r,
          h,
          b
        );
        return La = null, A;
      } catch (U) {
        if (U === Va || U === Vn) throw U;
        var F = tt(29, U, null, v.mode);
        return F.lanes = b, F.return = v, F;
      }
    };
  }
  var ha = Pr(!0), lm = Pr(!1), He = !1;
  function Bi(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function xi(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Re(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function qe(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (nl & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = qn(l), xr(l, null, e), t;
    }
    return Rn(l, a, t, e), qn(l);
  }
  function Bu(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Xo(l, e);
    }
  }
  function Gi(l, t) {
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
  var Zi = !1;
  function xu() {
    if (Zi) {
      var l = Qa;
      if (l !== null) throw l;
    }
  }
  function Gu(l, t, e, a) {
    Zi = !1;
    var u = l.updateQueue;
    He = !1;
    var n = u.firstBaseUpdate, c = u.lastBaseUpdate, i = u.shared.pending;
    if (i !== null) {
      u.shared.pending = null;
      var o = i, d = o.next;
      o.next = null, c === null ? n = d : c.next = d, c = o;
      var E = l.alternate;
      E !== null && (E = E.updateQueue, i = E.lastBaseUpdate, i !== c && (i === null ? E.firstBaseUpdate = d : i.next = d, E.lastBaseUpdate = o));
    }
    if (n !== null) {
      var z = u.baseState;
      c = 0, E = d = o = null, i = n;
      do {
        var s = i.lane & -536870913, y = s !== i.lane;
        if (y ? (W & s) === s : (a & s) === s) {
          s !== 0 && s === ma && (Zi = !0), E !== null && (E = E.next = {
            lane: 0,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          });
          l: {
            var _ = l, M = i;
            s = t;
            var L = e;
            switch (M.tag) {
              case 1:
                if (_ = M.payload, typeof _ == "function") {
                  z = _.call(L, z, s);
                  break l;
                }
                z = _;
                break l;
              case 3:
                _.flags = _.flags & -65537 | 128;
              case 0:
                if (_ = M.payload, s = typeof _ == "function" ? _.call(L, z, s) : _, s == null) break l;
                z = w({}, z, s);
                break l;
              case 2:
                He = !0;
            }
          }
          s = i.callback, s !== null && (l.flags |= 64, y && (l.flags |= 8192), y = u.callbacks, y === null ? u.callbacks = [s] : y.push(s));
        } else
          y = {
            lane: s,
            tag: i.tag,
            payload: i.payload,
            callback: i.callback,
            next: null
          }, E === null ? (d = E = y, o = z) : E = E.next = y, c |= s;
        if (i = i.next, i === null) {
          if (i = u.shared.pending, i === null)
            break;
          y = i, i = y.next, y.next = null, u.lastBaseUpdate = y, u.shared.pending = null;
        }
      } while (!0);
      E === null && (o = z), u.baseState = o, u.firstBaseUpdate = d, u.lastBaseUpdate = E, n === null && (u.shared.lanes = 0), Xe |= c, l.lanes = c, l.memoizedState = z;
    }
  }
  function tm(l, t) {
    if (typeof l != "function")
      throw Error(g(191, l));
    l.call(t);
  }
  function em(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        tm(e[l], t);
  }
  var Ye = Vt(null), wn = Vt(0);
  function am(l, t) {
    l = ge, gl(wn, l), gl(Ye, t), ge = l | t.baseLanes;
  }
  function ji() {
    gl(wn, ge), gl(Ye, Ye.current);
  }
  function Xi() {
    ge = wn.current, jl(Ye), jl(wn);
  }
  var Vl = Vt(null), kl = null;
  function Be(l) {
    var t = l.alternate;
    gl(Ll, Ll.current & 1), gl(Vl, l), kl === null && (t === null || Ye.current !== null || t.memoizedState !== null) && (kl = l);
  }
  function Qi(l) {
    gl(Ll, Ll.current), gl(Vl, l), kl === null && (kl = l);
  }
  function um(l) {
    l.tag === 22 ? (gl(Ll, Ll.current), gl(Vl, l), kl === null && (kl = l)) : xe();
  }
  function xe() {
    gl(Ll, Ll.current), gl(Vl, Vl.current);
  }
  function ht(l) {
    jl(Vl), kl === l && (kl = null), jl(Ll);
  }
  var Ll = Vt(0);
  function Zu(l, t) {
    gl(Vl, Vl.current), gl(Ll, t);
  }
  function Vi(l) {
    jl(Ll), jl(Vl), kl === l && (kl = null);
  }
  function kn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || so(e) || vo(e)))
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
  var ve = 0, V = null, vl = null, Ml = null, $n = !1, Ka = !1, ya = !1, Wn = 0, ju = 0, Ja = null, Dv = 0;
  function Nl() {
    throw Error(g(321));
  }
  function Li(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!dt(l[e], t[e])) return !1;
    return !0;
  }
  function Ki(l, t, e, a, u, n) {
    return ve = n, V = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = l === null || l.memoizedState === null ? Xm : Qm, ya = !1, n = e(a, u), ya = !1, Ka && (n = cm(
      t,
      e,
      a,
      u
    )), nm(l), n;
  }
  function nm(l) {
    D.H = ac;
    var t = vl !== null && vl.next !== null;
    if (ve = 0, Ml = vl = V = null, $n = !1, ju = 0, Ja = null, t) throw Error(g(300));
    l === null || Dl || (l = l.dependencies, l !== null && jn(l) && (Dl = !0));
  }
  function cm(l, t, e, a) {
    V = l;
    var u = 0;
    do {
      if (Ka && (Ja = null), ju = 0, Ka = !1, 25 <= u) throw Error(g(301));
      if (u += 1, Ml = vl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      D.H = xv, n = t(e, a);
    } while (Ka);
    return n;
  }
  function Uv() {
    var l = D.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Xu(t) : t, l = l.useState()[0], (vl !== null ? vl.memoizedState : null) !== l && (V.flags |= 1024), t;
  }
  function Ji() {
    var l = Wn !== 0;
    return Wn = 0, l;
  }
  function wi(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function ki(l) {
    if ($n) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      $n = !1;
    }
    ve = 0, Ml = vl = V = null, Ka = !1, ju = Wn = 0, Ja = null;
  }
  function Wl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ml === null ? V.memoizedState = Ml = l : Ml = Ml.next = l, Ml;
  }
  function Ol() {
    if (vl === null) {
      var l = V.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = vl.next;
    var t = Ml === null ? V.memoizedState : Ml.next;
    if (t !== null)
      Ml = t, vl = l;
    else {
      if (l === null)
        throw V.alternate === null ? Error(g(467)) : Error(g(310));
      vl = l, l = {
        memoizedState: vl.memoizedState,
        baseState: vl.baseState,
        baseQueue: vl.baseQueue,
        queue: vl.queue,
        next: null
      }, Ml === null ? V.memoizedState = Ml = l : Ml = Ml.next = l;
    }
    return Ml;
  }
  function Fn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Xu(l) {
    var t = ju;
    return ju += 1, Ja === null && (Ja = []), l = Wr(Ja, l, t), t = V, (Ml === null ? t.memoizedState : Ml.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? Xm : Qm), l;
  }
  function In(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Xu(l);
      if (l.$$typeof === N) return;
      if (l.$$typeof === ql) return Ql(l);
    }
    throw Error(g(438, String(l)));
  }
  function $i(l) {
    var t = null, e = V.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = V.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = Fn(), V.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = Pe;
    return t.index++, e;
  }
  function de(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Pn(l) {
    var t = Ol();
    return Wi(t, vl, l);
  }
  function Wi(l, t, e) {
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
      var i = c = null, o = null, d = t, E = !1;
      do {
        var z = d.lane & -536870913;
        if (z !== d.lane ? (W & z) === z : (ve & z) === z) {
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
            }), z === ma && (E = !0);
          else if ((ve & s) === s) {
            d = d.next, s === ma && (E = !0);
            continue;
          } else
            z = {
              lane: 0,
              revertLane: d.revertLane,
              gesture: null,
              action: d.action,
              hasEagerState: d.hasEagerState,
              eagerState: d.eagerState,
              next: null
            }, o === null ? (i = o = z, c = n) : o = o.next = z, V.lanes |= s, Xe |= s;
          z = d.action, ya && e(n, z), n = d.hasEagerState ? d.eagerState : e(n, z);
        } else
          s = {
            lane: z,
            revertLane: d.revertLane,
            gesture: d.gesture,
            action: d.action,
            hasEagerState: d.hasEagerState,
            eagerState: d.eagerState,
            next: null
          }, o === null ? (i = o = s, c = n) : o = o.next = s, V.lanes |= z, Xe |= z;
        d = d.next;
      } while (d !== null && d !== t);
      if (o === null ? c = n : o.next = i, !dt(n, l.memoizedState) && (Dl = !0, E && (e = Qa, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = c, l.baseQueue = o, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function Fi(l) {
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
      dt(n, t.memoizedState) || (Dl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function im(l, t, e) {
    var a = V, u = Ol(), n = J;
    if (n) {
      if (e === void 0) throw Error(g(407));
      e = e();
    } else e = t();
    var c = !dt(
      (vl || u).memoizedState,
      e
    );
    if (c && (u.memoizedState = e, Dl = !0), u = u.queue, lf(rm.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || c || Ml !== null && (Ml.memoizedState.tag & 1) !== 0, wa(
      l ? 9 : 8,
      { destroy: void 0 },
      om.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, hl === null) throw Error(g(349));
      n || (ve & 127) !== 0 || fm(a, t, e);
    }
    return e;
  }
  function fm(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = V.updateQueue, t === null ? (t = Fn(), V.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function om(l, t, e, a) {
    t.value = e, t.getSnapshot = a, mm(t) && sm(l);
  }
  function rm(l, t, e) {
    return e(function() {
      mm(t) && sm(l);
    });
  }
  function mm(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !dt(l, e);
    } catch {
      return !0;
    }
  }
  function sm(l) {
    var t = na(l, 2);
    t !== null && nt(t, l, 2);
  }
  function Ii(l) {
    var t = Wl();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), ya) {
        pe(!0);
        try {
          e();
        } finally {
          pe(!1);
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
  function vm(l, t, e, a) {
    return l.baseState = e, Wi(
      l,
      vl,
      typeof a == "function" ? a : de
    );
  }
  function Cv(l, t, e, a, u) {
    if (ec(l)) throw Error(g(485));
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
      D.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, dm(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function dm(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = D.T, c = {};
      c.types = n !== null ? n.types : null, D.T = c;
      try {
        var i = e(u, a), o = D.S;
        o !== null && o(c, i), hm(l, t, i);
      } catch (d) {
        Pi(l, t, d);
      } finally {
        n !== null && c.types !== null && (n.types = c.types), D.T = n;
      }
    } else
      try {
        n = e(u, a), hm(l, t, n);
      } catch (d) {
        Pi(l, t, d);
      }
  }
  function hm(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        ym(l, t, a);
      },
      function(a) {
        return Pi(l, t, a);
      }
    ) : ym(l, t, e);
  }
  function ym(l, t, e) {
    t.status = "fulfilled", t.value = e, gm(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, dm(l, e)));
  }
  function Pi(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, gm(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function gm(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function Em(l, t) {
    return t;
  }
  function Sm(l, t) {
    if (J) {
      var e = hl.formState;
      if (e !== null) {
        l: {
          var a = V;
          if (J) {
            if (El) {
              t: {
                for (var u = El, n = Dt; u.nodeType !== 8; ) {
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
                El = Ct(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            De(a);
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
      lastRenderedReducer: Em,
      lastRenderedState: t
    }, e.queue = a, e = Gm.bind(
      null,
      V,
      a
    ), a.dispatch = e, a = Ii(!1), n = nf.bind(
      null,
      V,
      !1,
      a.queue
    ), a = Wl(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = Cv.bind(
      null,
      V,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function bm(l) {
    var t = Ol();
    return Tm(t, vl, l);
  }
  function Tm(l, t, e) {
    if (t = Wi(
      l,
      t,
      Em
    )[0], l = Pn(de)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Xu(t);
      } catch (c) {
        throw c === Va ? Vn : c;
      }
    else a = t;
    t = Ol();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (V.flags |= 2048, wa(
      9,
      { destroy: void 0 },
      Hv.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function Hv(l, t) {
    l.action = t;
  }
  function zm(l) {
    var t = Ol(), e = vl;
    if (e !== null)
      return Tm(t, e, l);
    Ol(), t = t.memoizedState, e = Ol();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function wa(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = V.updateQueue, t === null && (t = Fn(), V.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function Nm() {
    return Ol().memoizedState;
  }
  function lc(l, t, e, a) {
    var u = Wl();
    V.flags |= l, u.memoizedState = wa(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function tc(l, t, e, a) {
    var u = Ol();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    vl !== null && a !== null && Li(a, vl.memoizedState.deps) ? u.memoizedState = wa(t, n, e, a) : (V.flags |= l, u.memoizedState = wa(
      1 | t,
      n,
      e,
      a
    ));
  }
  function pm(l, t) {
    lc(8390656, 8, l, t);
  }
  function lf(l, t) {
    tc(2048, 8, l, t);
  }
  function Rv(l) {
    V.flags |= 4;
    var t = V.updateQueue;
    if (t === null)
      t = Fn(), V.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function _m(l) {
    var t = Ol().memoizedState;
    return Rv({ ref: t, nextImpl: l }), function() {
      if ((nl & 2) !== 0) throw Error(g(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Om(l, t) {
    return tc(4, 2, l, t);
  }
  function Am(l, t) {
    return tc(4, 4, l, t);
  }
  function Mm(l, t) {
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
  function Dm(l, t, e) {
    e = e != null ? e.concat([l]) : null, tc(4, 4, Mm.bind(null, t, l), e);
  }
  function tf() {
  }
  function Um(l, t) {
    var e = Ol();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Li(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function Cm(l, t) {
    var e = Ol();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Li(t, a[1]))
      return a[0];
    if (a = l(), ya) {
      pe(!0);
      try {
        l();
      } finally {
        pe(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function ef(l, t, e) {
    return e === void 0 || (ve & 1073741824) !== 0 && (W & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = X0(), V.lanes |= l, Xe |= l, e);
  }
  function Hm(l, t, e, a) {
    return dt(e, t) ? e : Ye.current !== null ? (l = ef(l, e, a), dt(l, t) || (Dl = !0), l) : (ve & 106) === 0 || (ve & 1073741824) !== 0 && (W & 261930) === 0 ? (Dl = !0, l.memoizedState = e) : (l = X0(), V.lanes |= l, Xe |= l, t);
  }
  function Rm(l, t, e, a, u) {
    var n = X.p;
    X.p = n !== 0 && 8 > n ? n : 8;
    var c = D.T, i = {};
    i.types = c !== null ? c.types : null, D.T = i, nf(l, !1, t, e);
    try {
      var o = u(), d = D.S;
      if (d !== null && d(i, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var E = Mv(
          o,
          a
        );
        Qu(
          l,
          t,
          E,
          St(l)
        );
      } else
        Qu(
          l,
          t,
          a,
          St(l)
        );
    } catch (z) {
      Qu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: z },
        St()
      );
    } finally {
      X.p = n, c !== null && i.types !== null && (c.types = i.types), D.T = c;
    }
  }
  function qv() {
  }
  function af(l, t, e, a) {
    if (l.tag !== 5) throw Error(g(476));
    var u = qm(l).queue;
    Rm(
      l,
      u,
      t,
      ae,
      e === null ? qv : function() {
        return Ym(l), e(a);
      }
    );
  }
  function qm(l) {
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
  function Ym(l) {
    var t = qm(l);
    t.next === null && (t = l.alternate.memoizedState), Qu(
      l,
      t.next.queue,
      {},
      St()
    );
  }
  function uf() {
    return Ql(su);
  }
  function Bm() {
    return Ol().memoizedState;
  }
  function xm() {
    return Ol().memoizedState;
  }
  function Yv(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = St();
          l = Re(e);
          var a = qe(t, l, e);
          a !== null && (nt(a, t, e), Bu(a, t, e)), t = { cache: Hi() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Bv(l, t, e) {
    var a = St();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ec(l) ? Zm(t, e) : (e = Ni(l, t, e, a), e !== null && (nt(e, l, a), jm(e, t, a)));
  }
  function Gm(l, t, e) {
    var a = St();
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
    if (ec(l)) Zm(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var c = t.lastRenderedState, i = n(c, e);
          if (u.hasEagerState = !0, u.eagerState = i, dt(i, c))
            return Rn(l, t, u, 0), hl === null && Hn(), !1;
        } catch {
        }
      if (e = Ni(l, t, u, a), e !== null)
        return nt(e, l, a), jm(e, t, a), !0;
    }
    return !1;
  }
  function nf(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: Wf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ec(l)) {
      if (t) throw Error(g(479));
    } else
      t = Ni(
        l,
        e,
        a,
        2
      ), t !== null && nt(t, l, 2);
  }
  function ec(l) {
    var t = l.alternate;
    return l === V || t !== null && t === V;
  }
  function Zm(l, t) {
    Ka = $n = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function jm(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Xo(l, e);
    }
  }
  var ac = {
    readContext: Ql,
    use: In,
    useCallback: Nl,
    useContext: Nl,
    useEffect: Nl,
    useImperativeHandle: Nl,
    useLayoutEffect: Nl,
    useInsertionEffect: Nl,
    useMemo: Nl,
    useReducer: Nl,
    useRef: Nl,
    useState: Nl,
    useDebugValue: Nl,
    useDeferredValue: Nl,
    useTransition: Nl,
    useSyncExternalStore: Nl,
    useId: Nl,
    useHostTransitionStatus: Nl,
    useFormState: Nl,
    useActionState: Nl,
    useOptimistic: Nl,
    useMemoCache: Nl,
    useCacheRefresh: Nl,
    useEffectEvent: Nl
  }, Xm = {
    readContext: Ql,
    use: In,
    useCallback: function(l, t) {
      return Wl().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Ql,
    useEffect: pm,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, lc(
        4194308,
        4,
        Mm.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return lc(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      lc(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = Wl();
      t = t === void 0 ? null : t;
      var a = l();
      if (ya) {
        pe(!0);
        try {
          l();
        } finally {
          pe(!1);
        }
      }
      return e.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, e) {
      var a = Wl();
      if (e !== void 0) {
        var u = e(t);
        if (ya) {
          pe(!0);
          try {
            e(t);
          } finally {
            pe(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, a.queue = l, l = l.dispatch = Bv.bind(
        null,
        V,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = Wl();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = Ii(l);
      var t = l.queue, e = Gm.bind(null, V, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: tf,
    useDeferredValue: function(l, t) {
      var e = Wl();
      return ef(e, l, t);
    },
    useTransition: function() {
      var l = Ii(!1);
      return l = Rm.bind(
        null,
        V,
        l.queue,
        !0,
        !1
      ), Wl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = V, u = Wl();
      if (J) {
        if (e === void 0)
          throw Error(g(407));
        e = e();
      } else {
        if (e = t(), hl === null)
          throw Error(g(349));
        (W & 127) !== 0 || fm(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, pm(rm.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, wa(
        9,
        { destroy: void 0 },
        om.bind(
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
      var l = Wl(), t = hl.identifierPrefix;
      if (J) {
        var e = wt, a = Jt;
        e = (a & ~(1 << 32 - st(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = Wn++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = Dv++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: uf,
    useFormState: Sm,
    useActionState: Sm,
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
      return t.queue = e, t = nf.bind(
        null,
        V,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: $i,
    useCacheRefresh: function() {
      return Wl().memoizedState = Yv.bind(
        null,
        V
      );
    },
    useEffectEvent: function(l) {
      var t = Wl(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((nl & 2) !== 0)
          throw Error(g(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Qm = {
    readContext: Ql,
    use: In,
    useCallback: Um,
    useContext: Ql,
    useEffect: lf,
    useImperativeHandle: Dm,
    useInsertionEffect: Om,
    useLayoutEffect: Am,
    useMemo: Cm,
    useReducer: Pn,
    useRef: Nm,
    useState: function() {
      return Pn(de);
    },
    useDebugValue: tf,
    useDeferredValue: function(l, t) {
      var e = Ol();
      return Hm(
        e,
        vl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Pn(de)[0], t = Ol().memoizedState;
      return [
        typeof l == "boolean" ? l : Xu(l),
        t
      ];
    },
    useSyncExternalStore: im,
    useId: Bm,
    useHostTransitionStatus: uf,
    useFormState: bm,
    useActionState: bm,
    useOptimistic: function(l, t) {
      var e = Ol();
      return vm(e, vl, l, t);
    },
    useMemoCache: $i,
    useCacheRefresh: xm,
    useEffectEvent: _m
  }, xv = {
    readContext: Ql,
    use: In,
    useCallback: Um,
    useContext: Ql,
    useEffect: lf,
    useImperativeHandle: Dm,
    useInsertionEffect: Om,
    useLayoutEffect: Am,
    useMemo: Cm,
    useReducer: Fi,
    useRef: Nm,
    useState: function() {
      return Fi(de);
    },
    useDebugValue: tf,
    useDeferredValue: function(l, t) {
      var e = Ol();
      return vl === null ? ef(e, l, t) : Hm(
        e,
        vl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Fi(de)[0], t = Ol().memoizedState;
      return [
        typeof l == "boolean" ? l : Xu(l),
        t
      ];
    },
    useSyncExternalStore: im,
    useId: Bm,
    useHostTransitionStatus: uf,
    useFormState: zm,
    useActionState: zm,
    useOptimistic: function(l, t) {
      var e = Ol();
      return vl !== null ? vm(e, vl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: $i,
    useCacheRefresh: xm,
    useEffectEvent: _m
  };
  function cf(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : w({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var ff = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = St(), u = Re(a);
      u.payload = t, e != null && (u.callback = e), t = qe(l, u, a), t !== null && (nt(t, l, a), Bu(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = St(), u = Re(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = qe(l, u, a), t !== null && (nt(t, l, a), Bu(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = St(), a = Re(e);
      a.tag = 2, t != null && (a.callback = t), t = qe(l, a, e), t !== null && (nt(t, l, e), Bu(t, l, e));
    }
  };
  function Vm(l, t, e, a, u, n, c) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, c) : t.prototype && t.prototype.isPureReactComponent ? !Mu(e, a) || !Mu(u, n) : !0;
  }
  function Lm(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && ff.enqueueReplaceState(t, t.state, null);
  }
  function ga(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = w({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function Km(l) {
    Cn(l);
  }
  function Jm(l) {
    console.error(l);
  }
  function wm(l) {
    Cn(l);
  }
  function uc(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function km(l, t, e) {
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
  function of(l, t, e) {
    return e = Re(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      uc(l, t);
    }, e;
  }
  function $m(l) {
    return l = Re(l), l.tag = 3, l;
  }
  function Wm(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        km(t, e, a);
      };
    }
    var c = e.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (l.callback = function() {
      km(t, e, a), typeof u != "function" && (Qe === null ? Qe = /* @__PURE__ */ new Set([this]) : Qe.add(this));
      var i = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: i !== null ? i : ""
      });
    });
  }
  function Gv(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && oa(
        t,
        e,
        u,
        !0
      ), e = Vl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return kl === null ? _c() : e.alternate === null && pl === 0 && (pl = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Ln ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), wf(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Ln ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), wf(l, a, u)), !1;
        }
        throw Error(g(435, e.tag));
      }
      return wf(l, a, u), _c(), !1;
    }
    if (J)
      return t = Vl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Mi && (l = Error(g(422), { cause: a }), Cu(Ot(l, e)))) : (a !== Mi && (t = Error(g(423), {
        cause: a
      }), Cu(
        Ot(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = Ot(a, e), u = of(
        l.stateNode,
        a,
        u
      ), Gi(l, u), pl !== 4 && (pl = 2)), !1;
    var n = Error(g(520), { cause: a });
    if (n = Ot(n, e), Wu === null ? Wu = [n] : Wu.push(n), pl !== 4 && (pl = 2), t === null) return !0;
    a = Ot(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = of(e.stateNode, a, l), Gi(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Qe === null || !Qe.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = $m(u), Wm(
              u,
              l,
              e,
              a
            ), Gi(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var rf = Error(g(461)), Dl = !1;
  function Hl(l, t, e, a) {
    t.child = l === null ? lm(t, null, e, a) : ha(
      t,
      l.child,
      e,
      a
    );
  }
  function Fm(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var c = {};
      for (var i in a)
        i !== "ref" && (c[i] = a[i]);
    } else c = a;
    return ra(t), a = Ki(
      l,
      t,
      e,
      c,
      n,
      u
    ), i = Ji(), l !== null && !Dl ? (wi(l, t, u), he(l, t, u)) : (J && i && xn(t), t.flags |= 1, Hl(l, t, a, u), t.child);
  }
  function Im(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !pi(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, Pm(
        l,
        t,
        n,
        a,
        u
      )) : (l = Yn(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !Ef(l, u)) {
      var c = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Mu, e(c, a) && l.ref === t.ref)
        return he(l, t, u);
    }
    return t.flags |= 1, l = oe(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function Pm(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Mu(n, a) && l.ref === t.ref)
        if (Dl = !1, t.pendingProps = a = n, Ef(l, u))
          (l.flags & 131072) !== 0 && (Dl = !0);
        else
          return t.lanes = l.lanes, he(l, t, u);
    }
    return mf(
      l,
      t,
      e,
      a,
      u
    );
  }
  function l0(l, t, e, a) {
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
        return t0(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Qn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? am(t, n) : ji(), um(t);
      else
        return a = t.lanes = 536870912, t0(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (Qn(t, n.cachePool), am(t, n), xe(), t.memoizedState = null) : (l !== null && Qn(t, null), ji(), xe());
    return Hl(l, t, u, e), t.child;
  }
  function Vu(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function t0(l, t, e, a, u) {
    var n = qi();
    return n = n === null ? null : { parent: Al._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && Qn(t, null), ji(), um(t), l !== null && oa(l, t, a, !0), t.childLanes = u, null;
  }
  function nc(l, t) {
    return t = cc(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function e0(l, t, e) {
    return ha(t, l.child, null, e), l = nc(t, t.pendingProps), l.flags |= 2, ht(t), t.memoizedState = null, l;
  }
  function Zv(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (J) {
        if (a.mode === "hidden")
          return l = nc(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Vu(null, l);
        if (Qi(t), (l = El) ? (l = Ms(
          l,
          Dt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ae !== null ? { id: Jt, overflow: wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Zr(l), e.return = t, t.child = e, Bl = t, El = null)) : l = null, l === null) throw De(t);
        return t.lanes = 536870912, null;
      }
      return nc(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var c = n.dehydrated;
      if (Qi(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = e0(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(g(558));
      else if (Dl || oa(l, t, e, !1), u = (e & l.childLanes) !== 0, Dl || u) {
        if (Ye.current === null) {
          if (a = hl, a !== null && (c = Qo(a, e), c !== 0 && c !== n.retryLane))
            throw n.retryLane = c, na(l, c), nt(a, l, c), rf;
          _c();
        }
        t = e0(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, El = Ct(c.nextSibling), Bl = t, J = !0, Me = null, Dt = !1, l !== null && Qr(t, l), t = nc(t, a), t.flags |= 134221824;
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
        throw Error(g(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function mf(l, t, e, a, u) {
    return ra(t), e = Ki(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = Ji(), l !== null && !Dl ? (wi(l, t, u), he(l, t, u)) : (J && a && xn(t), t.flags |= 1, Hl(l, t, e, u), t.child);
  }
  function a0(l, t, e, a, u, n) {
    return ra(t), t.updateQueue = null, e = cm(
      t,
      a,
      e,
      u
    ), nm(l), a = Ji(), l !== null && !Dl ? (wi(l, t, n), he(l, t, n)) : (J && a && xn(t), t.flags |= 1, Hl(l, t, e, n), t.child);
  }
  function u0(l, t, e, a, u) {
    if (ra(t), t.stateNode === null) {
      var n = Ga, c = e.contextType;
      typeof c == "object" && c !== null && (n = Ql(c)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ff, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Bi(t), c = e.contextType, n.context = typeof c == "object" && c !== null ? Ql(c) : Ga, n.state = t.memoizedState, c = e.getDerivedStateFromProps, typeof c == "function" && (cf(
        t,
        e,
        c,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (c = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), c !== n.state && ff.enqueueReplaceState(n, n.state, null), Gu(t, a, n, u), xu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var i = t.memoizedProps, o = ga(e, i);
      n.props = o;
      var d = n.context, E = e.contextType;
      c = Ga, typeof E == "object" && E !== null && (c = Ql(E));
      var z = e.getDerivedStateFromProps;
      E = typeof z == "function" || typeof n.getSnapshotBeforeUpdate == "function", i = t.pendingProps !== i, E || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i || d !== c) && Lm(
        t,
        n,
        a,
        c
      ), He = !1;
      var s = t.memoizedState;
      n.state = s, Gu(t, a, n, u), xu(), d = t.memoizedState, i || s !== d || He ? (typeof z == "function" && (cf(
        t,
        e,
        z,
        a
      ), d = t.memoizedState), (o = He || Vm(
        t,
        e,
        o,
        a,
        s,
        d,
        c
      )) ? (E || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = d), n.props = a, n.state = d, n.context = c, a = o) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, xi(l, t), c = t.memoizedProps, E = ga(e, c), n.props = E, z = t.pendingProps, s = n.context, d = e.contextType, o = Ga, typeof d == "object" && d !== null && (o = Ql(d)), i = e.getDerivedStateFromProps, (d = typeof i == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c !== z || s !== o) && Lm(
        t,
        n,
        a,
        o
      ), He = !1, s = t.memoizedState, n.state = s, Gu(t, a, n, u), xu();
      var y = t.memoizedState;
      c !== z || s !== y || He || l !== null && l.dependencies !== null && jn(l.dependencies) ? (typeof i == "function" && (cf(
        t,
        e,
        i,
        a
      ), y = t.memoizedState), (E = He || Vm(
        t,
        e,
        E,
        a,
        s,
        y,
        o
      ) || l !== null && l.dependencies !== null && jn(l.dependencies)) ? (d || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, y, o), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        y,
        o
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = y), n.props = a, n.state = y, n.context = o, a = E) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, ka(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = ha(
      t,
      l.child,
      null,
      u
    ), t.child = ha(
      t,
      null,
      e,
      u
    )) : Hl(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = he(
      l,
      t,
      u
    ), l;
  }
  function n0(l, t, e, a) {
    return ia(), t.flags |= 256, Hl(l, t, e, a), t.child;
  }
  var sf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function vf(l) {
    return { baseLanes: l, cachePool: kr() };
  }
  function df(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= Et), l;
  }
  function c0(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, c;
    if ((c = n) || (c = l !== null && l.memoizedState === null ? !1 : (Ll.current & 2) !== 0), c && (u = !0, t.flags &= -129), c = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (J) {
        if (u ? Be(t) : xe(), (l = El) ? (l = Ms(
          l,
          Dt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ae !== null ? { id: Jt, overflow: wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Zr(l), e.return = t, t.child = e, Bl = t, El = null)) : l = null, l === null) throw De(t);
        return vo(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (xe(), u = t.mode, n = cc(
        { mode: "hidden", children: n },
        u
      ), a = ca(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = vf(e), a.childLanes = df(
        l,
        c,
        e
      ), t.memoizedState = sf, Vu(null, a)) : (Be(t), hf(t, n));
    }
    var i = l.memoizedState;
    if (i !== null) {
      var o = i.dehydrated;
      if (o !== null)
        return jv(
          l,
          t,
          n,
          c,
          a,
          o,
          i,
          e
        );
    }
    return u ? (xe(), u = a.fallback, n = t.mode, i = l.child, o = i.sibling, a = oe(i, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = i.subtreeFlags & 1206910976, o !== null ? u = oe(o, u) : (u = ca(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Vu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = vf(e) : (n = u.cachePool, n !== null ? (i = Al._currentValue, n = n.parent !== i ? { parent: i, pool: i } : n) : n = kr(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = df(
      l,
      c,
      e
    ), t.memoizedState = sf, Vu(l.child, a)) : (Be(t), e = l.child, l = e.sibling, e = oe(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (c = t.deletions, c === null ? (t.deletions = [l], t.flags |= 16) : c.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function hf(l, t) {
    return t = cc(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function cc(l, t) {
    return l = tt(22, l, null, t), l.lanes = 0, l;
  }
  function ic(l, t, e) {
    return ha(t, l.child, null, e), l = hf(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function jv(l, t, e, a, u, n, c, i) {
    if (e)
      return t.flags & 256 ? (Be(t), t.flags &= -257, ic(
        l,
        t,
        i
      )) : t.memoizedState !== null ? (xe(), t.child = l.child, t.flags |= 128, null) : (xe(), n = u.fallback, c = t.mode, u = cc(
        { mode: "visible", children: u.children },
        c
      ), n = ca(
        n,
        c,
        i,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, ha(t, l.child, null, i), u = t.child, u.memoizedState = vf(i), u.childLanes = df(
        l,
        a,
        i
      ), t.memoizedState = sf, Vu(null, u));
    if (Be(t), vo(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (u = Error(g(419)), u.stack = "", u.digest = a, Cu({ value: u, source: null, stack: null })), ic(
        l,
        t,
        i
      );
    }
    if (Dl || oa(l, t, i, !1), a = (i & l.childLanes) !== 0, Dl || a) {
      if (Ye.current !== null)
        return ic(
          l,
          t,
          i
        );
      if (a = hl, a !== null && (u = Qo(
        a,
        i
      ), u !== 0 && u !== c.retryLane))
        throw c.retryLane = u, na(l, u), nt(a, l, u), rf;
      return so(n) || _c(), ic(
        l,
        t,
        i
      );
    }
    return so(n) ? (t.flags |= 192, t.child = l.child, null) : (l = c.treeContext, El = Ct(n.nextSibling), Bl = t, J = !0, Me = null, Dt = !1, l !== null && Qr(t, l), t = hf(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function i0(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Zn(l.return, t, e);
  }
  function f0(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && kn(e) === null && (t = l), l = l.sibling;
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
  function yf(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function gf(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var c = Ll.current;
    if (t.flags & 128)
      return Zu(t, c), null;
    var i = (c & 2) !== 0;
    if (i ? (c = c & 1 | 2, t.flags |= 128) : c &= 1, Zu(t, c), u === "backwards" && l !== null ? (yf(l), Hl(l, t, a, e), yf(l)) : Hl(l, t, a, e), a = J ? Uu : 0, !i && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && i0(l, e, t);
        else if (l.tag === 19)
          i0(l, e, t);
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
        e = f0(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, yf(t)), fc(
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
          if (l = u.alternate, l !== null && kn(l) === null) {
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
        e = f0(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), fc(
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
  function o0(l, t, e) {
    var a = t.pendingProps;
    return Ue(t, t.type, a.value), Hl(l, t, a.children, e), t.child;
  }
  function he(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), Xe |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (oa(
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
  function Ef(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && jn(l)));
  }
  function Xv(l, t, e) {
    switch (t.tag) {
      case 3:
        vn(t, t.stateNode.containerInfo), Ue(t, Al, l.memoizedState.cache), ia();
        break;
      case 27:
      case 5:
        Lc(t);
        break;
      case 4:
        vn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ue(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Qi(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Be(t), t.flags |= 128, null;
          a = oa(
            l,
            t,
            e,
            !1
          );
          var u = t.child.childLanes;
          return a || (e & u) !== 0 ? c0(l, t, e) : (Be(t), l = he(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        Be(t);
        break;
      case 19:
        if (t.flags & 128)
          return gf(
            l,
            t,
            e
          );
        if (u = (l.flags & 128) !== 0, a = (e & t.childLanes) !== 0, a || (oa(
          l,
          t,
          e,
          !1
        ), a = (e & t.childLanes) !== 0), u) {
          if (a)
            return gf(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Zu(t, Ll.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, l0(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        Ue(t, Al, l.memoizedState.cache);
    }
    return he(l, t, e);
  }
  function r0(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Dl = !0;
      else {
        if (!Ef(l, e) && (t.flags & 128) === 0)
          return Dl = !1, Xv(
            l,
            t,
            e
          );
        Dl = (l.flags & 131072) !== 0;
      }
    else
      Dl = !1, J && (t.flags & 1048576) !== 0 && Xr(t, Uu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = va(t.elementType), t.type = l, typeof l == "function")
            pi(l) ? (a = ga(l, a), t.tag = 1, t = u0(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = mf(
              null,
              t,
              l,
              a,
              e
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === O) {
                t.tag = 11, t = Fm(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === dl) {
                t.tag = 14, t = Im(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === ql) {
                t.tag = 10, t.type = l, t = o0(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = tl(l) || l, Error(g(306, t, ""));
          }
        }
        return t;
      case 0:
        return mf(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 1:
        return a = t.type, u = ga(
          a,
          t.pendingProps
        ), u0(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (vn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(g(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, xi(l, t), Gu(t, a, null, e);
          var c = t.memoizedState;
          if (a = c.cache, Ue(t, Al, a), a !== n.cache && Ci(
            t,
            [Al],
            e,
            !0
          ), xu(), a = c.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = n0(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = Ot(
                Error(g(424)),
                t
              ), Cu(u), t = n0(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, El = Ct(l.firstChild), Bl = t, J = !0, Me = null, Dt = !0, e = lm(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (ia(), a === u) {
              t = he(
                l,
                t,
                e
              );
              break l;
            }
            Hl(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return ka(l, t), l === null ? (e = Ys(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : J || (t.stateNode = ds(
          t.type,
          t.pendingProps,
          ze.current,
          t
        )) : t.memoizedState = Ys(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Lc(t), l === null && J && (a = t.stateNode = Cs(
          t.type,
          t.pendingProps,
          ze.current
        ), Bl = t, Dt = !0, u = El, Ke(t.type) ? (ho = u, El = Ct(a.firstChild)) : El = u), Hl(
          l,
          t,
          t.pendingProps.children,
          e
        ), ka(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && J && ((u = a = El) && (a = Yd(
          a,
          t.type,
          t.pendingProps,
          Dt
        ), a !== null ? (t.stateNode = a, Bl = t, El = Ct(a.firstChild), Dt = !1, u = !0) : u = !1), u || De(t)), Lc(t), u = t.type, n = t.pendingProps, c = l !== null ? l.memoizedProps : null, a = n.children, no(u, n) ? a = null : c !== null && no(u, c) && (t.flags |= 32), t.memoizedState !== null && (u = Ki(
          l,
          t,
          Uv,
          null,
          null,
          e
        ), su._currentValue = u), ka(l, t), Hl(l, t, a, e), t.child;
      case 6:
        return l === null && J && ((l = e = El) && (e = Bd(
          e,
          t.pendingProps,
          Dt
        ), e !== null ? (t.stateNode = e, Bl = t, El = null, l = !0) : l = !1), l || De(t)), null;
      case 13:
        return c0(l, t, e);
      case 4:
        return vn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = ha(
          t,
          null,
          a,
          e
        ) : Hl(l, t, a, e), t.child;
      case 11:
        return Fm(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, ka(l, t), Hl(l, t, a, e), t.child;
      case 8:
        return Hl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return Hl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return o0(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, ra(t), u = Ql(u), a = a(u), t.flags |= 1, Hl(l, t, a, e), t.child;
      case 14:
        return Im(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return Pm(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return gf(l, t, e);
      case 31:
        return Zv(l, t, e);
      case 22:
        return l0(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return ra(t), a = Ql(Al), l === null ? (u = qi(), u === null && (u = hl, n = Hi(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, Bi(t), Ue(t, Al, u)) : ((l.lanes & e) !== 0 && (xi(l, t), Gu(t, null, null, e), xu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Ue(t, Al, a)) : (a = n.cache, Ue(t, Al, a), a !== u.cache && Ci(
          t,
          [Al],
          e,
          !0
        ))), Hl(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : J && xn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : ka(l, t), Hl(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(g(156, t.tag));
  }
  function ye(l) {
    l.flags |= 4;
  }
  function Sf(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? Zs(t, a) : Zs(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (K0()) l.flags |= 8192;
        else
          throw da = Ln, Yi;
    } else l.flags &= -16777217;
  }
  function m0(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !js(t))
      if (K0()) l.flags |= 8192;
      else
        throw da = Ln, Yi;
  }
  function oc(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Zo() : 536870912, l.lanes |= t, Pa |= t);
  }
  function Lu(l, t) {
    if (!J)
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
  function Sl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function Qv(l, t, e) {
    var a = t.pendingProps;
    switch (Ai(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Sl(t), null;
      case 1:
        return Sl(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), se(Al), _a(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Xa(t) ? ye(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Di())), Sl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (ye(t), n !== null ? (Sl(t), m0(t, n)) : (Sl(t), Sf(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (ye(t), Sl(t), m0(t, n)) : (Sl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && ye(t), Sl(t), Sf(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (dn(t), e = ze.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ye(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(g(166));
            return Sl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Lt.current, Xa(t) ? Vr(t) : (l = Cs(u, a, e), t.stateNode = l, ye(t));
        }
        return Sl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (dn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ye(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(g(166));
            return Sl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Lt.current, Xa(t))
            Vr(t);
          else {
            var c = tn(
              ze.current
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
            n[Xl] = t, n[lt] = a;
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
            l: switch (Jl(n, u, a), u) {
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
        return Sl(t), t.subtreeFlags &= -33554433, Sf(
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
            throw Error(g(166));
          if (l = ze.current, Xa(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = Bl, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[Xl] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || rs(l.nodeValue, e)), l || De(t, !0);
          } else
            l = tn(l).createTextNode(
              a
            ), l[Xl] = t, t.stateNode = l;
        }
        return Sl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Xa(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(g(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(g(557));
              l[Xl] = t;
            } else
              ia(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), l = !1;
          } else
            e = Di(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (ht(t), t) : (ht(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(g(558));
        }
        return Sl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = Xa(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(g(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(g(317));
              u[Xl] = t;
            } else
              ia(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), u = !1;
          } else
            u = Di(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (ht(t), t) : (ht(t), null);
        }
        return ht(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), oc(t, t.updateQueue), Sl(t), null);
      case 4:
        return _a(), l === null && lo(t.stateNode.containerInfo), t.flags |= 67108864, Sl(t), null;
      case 10:
        return se(t.type), Sl(t), null;
      case 19:
        if (Vi(t), a = t.memoizedState, a === null) return Sl(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Lu(a, !1);
          else {
            if (pl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = kn(l), n !== null) {
                  for (t.flags |= 128, Lu(a, !1), l = n.updateQueue, t.updateQueue = l, oc(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    Gr(e, l), e = e.sibling;
                  return Zu(
                    t,
                    Ll.current & 1 | 2
                  ), J && re(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && rt() > Tc && (t.flags |= 128, u = !0, Lu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = kn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, oc(t, l), Lu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !J)
                return Sl(t), null;
            } else
              2 * rt() - a.renderingStartTime > Tc && e !== 536870912 && (t.flags |= 128, u = !0, Lu(a, !1), t.lanes = 4194304);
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
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = rt(), l.sibling = null, n = Ll.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || J ? Zu(t, n) : (e = n, gl(Vl, t), gl(Ll, e), kl === null && (kl = t)), J && re(t, a.treeForkCount), l;
        }
        return Sl(t), null;
      case 22:
      case 23:
        return ht(t), Xi(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (Sl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Sl(t), e = t.updateQueue, e !== null && oc(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && jl(sa), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), se(Al), Sl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Sl(t), null;
    }
    throw Error(g(156, t.tag));
  }
  function Vv(l, t) {
    switch (Ai(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return se(Al), _a(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return dn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (ht(t), t.alternate === null)
            throw Error(g(340));
          ia();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (ht(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(g(340));
          ia();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Vi(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return _a(), null;
      case 10:
        return se(t.type), null;
      case 22:
      case 23:
        return ht(t), Xi(), l !== null && jl(sa), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return se(Al), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function s0(l, t) {
    switch (Ai(t), t.tag) {
      case 3:
        se(Al), _a();
        break;
      case 26:
      case 27:
      case 5:
        dn(t);
        break;
      case 4:
        _a();
        break;
      case 31:
        t.memoizedState !== null && ht(t);
        break;
      case 13:
        ht(t);
        break;
      case 19:
        Vi(t);
        break;
      case 10:
        se(t.type);
        break;
      case 22:
      case 23:
        ht(t), Xi(), l !== null && jl(sa);
        break;
      case 24:
        se(Al);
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
    } catch (i) {
      ml(t, t.return, i);
    }
  }
  function Ge(l, t, e) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var c = a.inst, i = c.destroy;
            if (i !== void 0) {
              c.destroy = void 0, u = t;
              var o = e, d = i;
              try {
                d();
              } catch (E) {
                ml(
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
      ml(t, t.return, E);
    }
  }
  function v0(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        em(t, e);
      } catch (a) {
        ml(l, l.return, a);
      }
    }
  }
  function d0(l, t, e) {
    e.props = ga(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      ml(l, t, a);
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
            var u = l.stateNode, n = ie(l.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = Ts(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var c = new bt(l);
              T(
                l.child,
                !1,
                Rd,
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
    } catch (i) {
      ml(l, t, i);
    }
  }
  function Kl(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          ml(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          ml(l, t, u);
        }
      else e.current = null;
  }
  function rc(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        As(
          l.stateNode,
          t[e]
        );
  }
  function h0(l) {
    for (var t = l.return; t !== null && (Tf(t) && As(l.stateNode, t.stateNode), !bf(t)); )
      t = t.return;
  }
  function Ju(l) {
    for (var t = l.return; t !== null && (Tf(t) && qd(l.stateNode, t.stateNode), !bf(t)); )
      t = t.return;
  }
  function bf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function Tf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function zf(l) {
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
      ml(l, l.return, u);
    }
  }
  function Nf(l, t, e) {
    try {
      var a = l.stateNode;
      hd(a, l.type, e, t), a[lt] = t;
    } catch (u) {
      ml(l, l.return, u);
    }
  }
  function y0(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Ke(l.type) || l.tag === 4;
  }
  function pf(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || y0(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Ke(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function _f(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Kt)), rc(l, a), el = !0;
    else if (u !== 4 && (u === 27 && (rc(l, a), a = null, Ke(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (_f(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        _f(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function mc(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), rc(l, a), el = !0;
    else if (u !== 4 && (u === 27 && (rc(l, a), a = null, Ke(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (mc(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        mc(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function g0(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Jl(t, a, e), t[Xl] = l, t[lt] = e;
    } catch (n) {
      ml(l, l.return, n);
    }
  }
  var sc = !1, yt = null;
  function E0(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (sc = !0);
  }
  var $t = null;
  function S0() {
    var l = $t;
    return $t = null, l;
  }
  var et = 0;
  function $a(l, t, e, a, u) {
    return et = 0, b0(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function b0(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var c = l.stateNode;
        if (a !== null) {
          var i = fo(c);
          a.push(i), i.view && (n = !0);
        } else
          n || fo(c).view && (n = !0);
        sc = !0, Ss(
          c,
          et === 0 ? t : t + "_" + et,
          e
        ), et++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || b0(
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
  function Wt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? bs(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || Wt(
        l.child,
        t
      )), l = l.sibling;
  }
  function vc(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (vc(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(g(544));
          var e = t.name;
          t = fe(t.default, t.share), t !== "none" && ($a(
            l,
            e,
            t,
            null,
            !1
          ) || Wt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function Of(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = ie(a, e), n = fe(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? $a(l, u, n, null, !1) ? (vc(l), e.paired || t || au(l, a.onEnter)) : Wt(l.child, !1) : vc(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Of(l, t), l = l.sibling;
    else vc(l);
  }
  function Af(l) {
    if (yt !== null && yt.size !== 0) {
      var t = yt;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var n = fe(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && ($a(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, au(l, e.onShare)) : Wt(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Af(l);
          }
          l = l.sibling;
        }
    }
  }
  function Mf(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = ie(t, l.stateNode), a = yt !== null ? yt.get(e) : void 0, u = fe(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && ($a(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, yt.delete(e), au(l, t.onShare)) : au(l, t.onExit) : Wt(l.child, !1)), yt !== null && Af(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Mf(l), l = l.sibling;
    else
      yt !== null && Af(l);
  }
  function T0(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = ie(t, l.stateNode);
        t = fe(t.default, t.update), l.flags &= -5, t !== "none" && $a(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && T0(l);
      l = l.sibling;
    }
  }
  function Df(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, Wt(l.child, !1));
          }
          Df(l);
        }
        l = l.sibling;
      }
  }
  function dc(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, Wt(l.child, !1), Df(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        dc(l), l = l.sibling;
    else Df(l);
  }
  function z0(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? Wt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && z0(l), l = l.sibling;
  }
  function Uf(l, t, e, a, u, n, c) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null && et < n.length) {
          var d = n[et], E = fo(o);
          (d.view || E.view) && (i = !0);
          var z;
          if (z = (l.flags & 4) === 0)
            if (E.clip) z = !0;
            else {
              z = d.rect;
              var s = E.rect;
              z = z.y !== s.y || z.x !== s.x || z.height !== s.height || z.width !== s.width;
            }
          z && (l.flags |= 4), E.abs ? E = !d.abs : (d = d.rect, E = E.rect, E = d.height !== E.height || d.width !== E.width), E && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && Ss(
          o,
          et === 0 ? e : e + "_" + et,
          u
        ), i && (l.flags & 4) !== 0 || ($t === null && ($t = []), $t.push(
          o,
          et === 0 ? a : a + "_" + et,
          t.memoizedProps
        )), et++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && c ? l.flags |= t.flags & 32 : Uf(
        l,
        t.child,
        e,
        a,
        u,
        n,
        c
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function N0(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = ie(e, a), n = fe(e.default, e.update), c;
        c = l.memoizedState, l.memoizedState = null, a = l;
        var i = l.child;
        et = 0, u = Uf(
          a,
          i,
          u,
          u,
          n,
          c,
          !1
        ), (l.flags & 4) !== 0 && u && au(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && N0(l);
      l = l.sibling;
    }
  }
  var xl = !1, fl = !1, Ft = !1, Cf = !1, p0 = typeof WeakSet == "function" ? WeakSet : Set, Gl = null, It = !1, wu = !1, hc = !1, Hf = !1;
  function Lv(l, t, e) {
    if (l = l.containerInfo, ao = vu, l = Mr(l), gi(l)) {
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
            var i = 0, o = -1, d = -1, E = 0, z = 0, s = l, y = null;
            t: for (; ; ) {
              for (var _; s !== a || n !== 0 && s.nodeType !== 3 || (o = i + n), s !== c || u !== 0 && s.nodeType !== 3 || (d = i + u), s.nodeType === 3 && (i += s.nodeValue.length), (_ = s.firstChild) !== null; )
                y = s, s = _;
              for (; ; ) {
                if (s === l) break t;
                if (y === a && ++E === n && (o = i), y === c && ++z === u && (d = i), (_ = s.nextSibling) !== null) break;
                s = y, y = s.parentNode;
              }
              s = _;
            }
            a = o === -1 || d === -1 ? null : { start: o, end: d };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (uo = { focusedElem: l, selectionRange: a }, vu = !1, e = (e & 335544064) === e, Gl = t, t = e ? 9270 : 1024; Gl !== null; ) {
      if (l = Gl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && Mf(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && E0(l), yc(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && Mf(a), yc(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && E0(l), yc(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Gl = a) : (e && T0(l), yc(e));
      }
    }
    yt = null;
  }
  function yc(l) {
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
              var c = ga(
                t.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                c,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (i) {
              ml(t, t.return, i);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              mo(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  mo(a);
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
          e && a !== null && (e = ie(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = fe(u.default, u.update), u !== "none" && $a(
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
        a.return = t.return, Gl = a;
        break;
      }
      Gl = t.return;
    }
  }
  function _0(l, t, e) {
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
              ml(e, e.return, c);
            }
          else {
            var u = ga(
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
              ml(
                e,
                e.return,
                c
              );
            }
          }
        a & 64 && v0(e), a & 512 && kt(e, e.return);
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
            em(l, t);
          } catch (c) {
            ml(e, e.return, c);
          }
        }
        break;
      case 27:
        t === null && a & 4 && g0(e);
      case 26:
      case 5:
        Pt(l, e), t === null && a & 4 && zf(e), a & 512 && kt(e, e.return);
        break;
      case 12:
        Pt(l, e);
        break;
      case 31:
        Pt(l, e), a & 4 && D0(l, e);
        break;
      case 13:
        Pt(l, e), a & 4 && U0(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = ed.bind(
          null,
          e
        ), xd(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || xl, !a) {
          var n = t !== null && t.memoizedState !== null || fl;
          t = xl, u = fl, xl = a, (fl = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), xt(
            l,
            e,
            a
          )) : Pt(l, e), xl = t, fl = u;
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
  function Rf(l, t) {
    for (l = l.child; l !== null; )
      O0(l, t), l = l.sibling;
  }
  function O0(l, t) {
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
          ml(l, l.return, o);
        }
        qf(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, el = !0;
        } catch (o) {
          ml(l, l.return, o);
        }
        break;
      case 18:
        try {
          var i = l.stateNode;
          t ? Es(i, !0) : Es(l.stateNode, !1);
        } catch (o) {
          ml(l, l.return, o);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Rf(l, t);
        break;
      default:
        Rf(l, t);
    }
  }
  function qf(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              O0(e, a);
              break l;
            case 22:
              e.memoizedState === null && qf(e, a);
              break l;
            default:
              qf(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function A0(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, A0(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && Tn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Tl = null, at = !1;
  function Yt(l, t, e) {
    for (e = e.child; e !== null; )
      M0(l, t, e), e = e.sibling;
  }
  function M0(l, t, e) {
    if (mt && typeof mt.onCommitFiberUnmount == "function")
      try {
        mt.onCommitFiberUnmount(yu, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        fl || Kl(e, t), Yt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !fl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        fl || Kl(e, t), Ju(e);
        var a = Tl, u = at;
        Ke(e.type) && (Tl = e.stateNode, at = !1), Yt(
          l,
          t,
          e
        ), Hs(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Tl = a, at = u;
        break;
      case 5:
        fl || Kl(e, t), Ju(e);
      case 6:
        if (e.tag === 6 && Ju(e), a = Tl, u = at, Tl = null, Yt(
          l,
          t,
          e
        ), Tl = a, at = u, Tl !== null)
          if (at)
            try {
              (Tl.nodeType === 9 ? Tl.body : Tl.nodeName === "HTML" ? Tl.ownerDocument.body : Tl).removeChild(e.stateNode), el = !0;
            } catch (n) {
              ml(
                e,
                t,
                n
              );
            }
          else
            try {
              Tl.removeChild(e.stateNode), el = !0;
            } catch (n) {
              ml(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        Tl !== null && (at ? (l = Tl, gs(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), du(l)) : gs(Tl, e.stateNode));
        break;
      case 4:
        a = Tl, u = at, Tl = e.stateNode.containerInfo, at = !0, Yt(
          l,
          t,
          e
        ), Tl = a, at = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ge(2, e, t), fl || Ge(4, e, t), Yt(
          l,
          t,
          e
        );
        break;
      case 1:
        fl || (Kl(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && d0(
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
        Kl(e, t), Yt(
          l,
          t,
          e
        );
        break;
      case 7:
        fl || Kl(e, t), Yt(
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
  function D0(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        du(l);
      } catch (e) {
        ml(t, t.return, e);
      }
    }
  }
  function U0(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        du(l);
      } catch (e) {
        ml(t, t.return, e);
      }
  }
  function Kv(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new p0()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new p0()), t;
      default:
        throw Error(g(435, l.tag));
    }
  }
  function gc(l, t) {
    var e = Kv(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = ad.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function Fl(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], c = l, i = t, o = i;
        l: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Ke(o.type)) {
                Tl = o.stateNode, at = !1;
                break l;
              }
              break;
            case 5:
              Tl = o.stateNode, at = !1;
              break l;
            case 3:
            case 4:
              Tl = o.stateNode.containerInfo, at = !0;
              break l;
          }
          o = o.return;
        }
        if (Tl === null) throw Error(g(160));
        M0(c, i, n), Tl = null, at = !1, c = n.alternate, c !== null && (c.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        C0(t, l, e), t = t.sibling;
  }
  var Bt = null;
  function C0(l, t, e) {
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
        Fl(t, l, e), Il(l), u & 4 && (Ge(3, l, l.return), Ku(3, l), Ge(5, l, l.return));
        break;
      case 1:
        Fl(t, l, e), Il(l), u & 512 && (fl || a === null || Kl(a, a.return)), u & 64 && xl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Bt, Fl(t, l, e), Il(l), u & 512 && (fl || a === null || Kl(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (xl)
                  l.stateNode = ds(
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
                        a = u.getElementsByTagName("title")[0], (!a || a[Su] || a[Xl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), Jl(a, t, e), a[Xl] = l, Yl(a), t = a;
                        break l;
                      case "link":
                        if (n = Gs(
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
                        a = u.createElement(t), Jl(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = Gs(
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
                        a = u.createElement(t), Jl(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(g(468, t));
                    }
                    a[Xl] = l, Yl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                xl || So(n, l.type, l.stateNode);
            else
              l.stateNode = xs(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || fl || t.parentNode.removeChild(t)) : u.count--, e === null ? xl || So(n, l.type, l.stateNode) : xs(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Nf(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Fl(t, l, e), Il(l), u & 512 && (fl || a === null || Kl(a, a.return)), a !== null && u & 4 && Nf(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = Ft, Ft = !1, Fl(t, l, e), Ft = n, Il(l), u & 512 && (fl || a === null || Kl(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Ca(t, ""), el = !0;
          } catch (E) {
            ml(l, l.return, E);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, Nf(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (Cf = !0);
        break;
      case 6:
        if (Fl(t, l, e), Il(l), u & 4) {
          if (l.stateNode === null)
            throw Error(g(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, el = !0;
          } catch (E) {
            ml(l, l.return, E);
          }
        }
        break;
      case 3:
        if (el = !1, Hc = null, n = Bt, Bt = en(t.containerInfo), Fl(t, l, e), Bt = n, Il(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            du(t.containerInfo);
          } catch (E) {
            ml(l, l.return, E);
          }
        Cf && (Cf = !1, H0(l)), el = !1;
        break;
      case 4:
        u = Ft, Ft = xl, a = Io(), n = Bt, Bt = en(
          l.stateNode.containerInfo
        ), Fl(t, l, e), Il(l), Bt = n, el && wu && (hc = !0), el = a, Ft = u;
        break;
      case 12:
        Fl(t, l, e), Il(l);
        break;
      case 31:
        Fl(t, l, e), Il(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, gc(l, t)));
        break;
      case 13:
        Fl(t, l, e), Il(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (bc = rt()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, gc(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var i = xl, o = fl, d = Ft;
        xl = i || n, Ft = d || n, fl = o || c, Fl(t, l, e), fl = o, Ft = d, xl = i, Il(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || c || xl || fl || (t = c || fl, e = xl, a = fl, xl = n || xl, fl = t, Ze(l, 2), xl = e, fl = a), !n && Ft || Rf(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, gc(l, e))));
        break;
      case 19:
        Fl(t, l, e), Il(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, gc(l, t)));
        break;
      case 30:
        u & 512 && (fl || a === null || Kl(a, a.return)), u = Io(), n = wu, c = (e & 335544064) === e, i = l.memoizedProps, wu = c && fe(
          i.default,
          i.update
        ) !== "none", Fl(t, l, e), Il(l), c && a !== null && el && (l.flags |= 4), wu = n, el = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (fl || a === null || Kl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        Fl(t, l, e), Il(l);
    }
  }
  function Il(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (y0(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (Tf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (bf(u)) break;
          u = u.return;
        }
        var c = a;
        if (e == null) throw Error(g(160));
        switch (e.tag) {
          case 27:
            var i = e.stateNode, o = pf(l);
            mc(
              l,
              o,
              i,
              c
            );
            break;
          case 5:
            var d = e.stateNode;
            e.flags & 32 && (Ca(d, ""), e.flags &= -33);
            var E = pf(l);
            mc(
              l,
              E,
              d,
              c
            );
            break;
          case 3:
          case 4:
            var z = e.stateNode.containerInfo, s = pf(l);
            _f(
              l,
              s,
              z,
              c
            );
            break;
          default:
            throw Error(g(161));
        }
      } catch (y) {
        ml(l, l.return, y);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function H0(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        H0(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, vu = !0, t.reset(), vu = !1), l = l.sibling;
      }
  }
  function Wa(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        R0(t, l), t = t.sibling;
    else N0(t);
  }
  function R0(l, t) {
    var e = l.alternate;
    if (e === null) Of(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Hf = It = !1, S0(), Wa(t, l), !It && !hc) {
            if (l = $t, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                bs(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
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
            )), Hf = !0;
          }
          $t = null;
          break;
        case 5:
          Wa(t, l);
          break;
        case 4:
          a = It, It = !1, Wa(t, l), It && (hc = !0), It = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? Of(l, !1) : Wa(t, l));
          break;
        case 30:
          a = It, u = S0(), It = !1, Wa(t, l), It && (l.flags |= 4);
          var n = l.memoizedProps, c = l.stateNode;
          t = ie(n, c), c = ie(e.memoizedProps, c);
          var i = fe(n.default, n.update);
          i === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, et = 0, t = Uf(
            l,
            e,
            t,
            c,
            i,
            n,
            !0
          ), et !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (au(
            l,
            l.memoizedProps.onUpdate
          ), $t = u) : u !== null && (u.push.apply(u, $t), $t = u), It = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Wa(t, l);
      }
  }
  function Pt(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        _0(l, t.alternate, t), t = t.sibling;
  }
  function Ze(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, a = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ge(4, e, e.return), Ze(
            e,
            a
          );
          break;
        case 1:
          Kl(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && d0(
            e,
            e.return,
            u
          ), Ze(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Hs(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          Kl(e, e.return), e.tag !== 5 && e.tag !== 27 || Ju(e), Ze(
            e,
            a
          );
          break;
        case 6:
          Ju(e);
          break;
        case 26:
          Kl(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || fl || u.parentNode.removeChild(u), Ze(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && Ze(
            e,
            a
          );
          break;
        case 30:
          Kl(e, e.return), Ze(
            e,
            a
          );
          break;
        case 7:
          Kl(e, e.return);
        default:
          Ze(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function xt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, c = n.flags, i = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          xt(
            u,
            n,
            e
          ), Ku(4, n);
          break;
        case 1:
          if (xt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (E) {
              ml(a, a.return, E);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var o = a.stateNode;
            try {
              var d = u.shared.hiddenCallbacks;
              if (d !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < d.length; u++)
                  tm(d[u], o);
            } catch (E) {
              ml(a, a.return, E);
            }
          }
          i && c & 64 && v0(n), kt(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && g0(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || h0(n), xt(
            u,
            n,
            e
          ), i && a === null && c & 4 && zf(n), kt(n, n.return);
          break;
        case 6:
          h0(n);
          break;
        case 26:
          o = n.stateNode, n.memoizedState !== null || o === null || xl || So(
            en(o.ownerDocument),
            n.type,
            o
          ), xt(
            u,
            n,
            e
          ), i && a === null && c & 4 && zf(n), kt(n, n.return);
          break;
        case 12:
          xt(
            u,
            n,
            e
          );
          break;
        case 31:
          xt(
            u,
            n,
            e
          ), i && c & 4 && D0(u, n);
          break;
        case 13:
          xt(
            u,
            n,
            e
          ), i && c & 4 && U0(u, n);
          break;
        case 22:
          n.memoizedState === null && xt(
            u,
            n,
            e
          ), kt(n, n.return);
          break;
        case 30:
          xt(
            u,
            n,
            e
          ), kt(n, n.return);
          break;
        case 7:
          kt(n, n.return);
        default:
          xt(
            u,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Yf(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Hu(e));
  }
  function Bf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Hu(l));
  }
  function Ut(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        q0(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && z0(t);
  }
  function q0(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && dc(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ut(
          l,
          t,
          e,
          a
        ), n & 2048 && Ku(9, t);
        break;
      case 1:
        Ut(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        Ut(
          l,
          t,
          e,
          a
        ), u && Hf && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Hu(n)));
        break;
      case 12:
        if (n & 2048) {
          Ut(
            l,
            t,
            e,
            a
          ), n = t.stateNode;
          try {
            var c = t.memoizedProps, i = c.id, o = c.onPostCommit;
            typeof o == "function" && o(
              i,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (d) {
            ml(t, t.return, d);
          }
        } else
          Ut(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        Ut(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        Ut(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = t.stateNode, i = t.alternate, t.memoizedState !== null ? (u && i !== null && i.memoizedState === null && dc(i), c._visibility & 2 ? Ut(
          l,
          t,
          e,
          a
        ) : ku(
          l,
          t
        )) : (u && i !== null && i.memoizedState !== null && dc(t), c._visibility & 2 ? Ut(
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
        ))), n & 2048 && Yf(i, t);
        break;
      case 24:
        Ut(
          l,
          t,
          e,
          a
        ), n & 2048 && Bf(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && (Wt(n.child, !0), Wt(t.child, !0))), Ut(
          l,
          t,
          e,
          a
        );
        break;
      default:
        Ut(
          l,
          t,
          e,
          a
        );
    }
  }
  function Fa(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, c = t, i = e, o = a, d = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          Fa(
            n,
            c,
            i,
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
            i,
            o,
            u
          ) : ku(
            n,
            c
          ) : (E._visibility |= 2, Fa(
            n,
            c,
            i,
            o,
            u
          )), u && d & 2048 && Yf(
            c.alternate,
            c
          );
          break;
        case 24:
          Fa(
            n,
            c,
            i,
            o,
            u
          ), u && d & 2048 && Bf(c.alternate, c);
          break;
        default:
          Fa(
            n,
            c,
            i,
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
            ku(e, a), u & 2048 && Yf(
              a.alternate,
              a
            );
            break;
          case 24:
            ku(e, a), u & 2048 && Bf(a.alternate, a);
            break;
          default:
            ku(e, a);
        }
        t = t.sibling;
      }
  }
  var Ea = 8192;
  function Sa(l, t, e) {
    if (l.subtreeFlags & Ea)
      for (l = l.child; l !== null; )
        Y0(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Y0(l, t, e) {
    switch (l.tag) {
      case 26:
        Sa(
          l,
          t,
          e
        ), l.flags & Ea && (l.memoizedState !== null ? Fd(
          e,
          Bt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Qs(e, l)));
        break;
      case 5:
        Sa(
          l,
          t,
          e
        ), l.flags & Ea && (l = l.stateNode, (t & 335544128) === t && Qs(e, l));
        break;
      case 3:
      case 4:
        var a = Bt;
        Bt = en(l.stateNode.containerInfo), Sa(
          l,
          t,
          e
        ), Bt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = Ea, Ea = 16777216, Sa(
          l,
          t,
          e
        ), Ea = a) : Sa(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & Ea) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var u = l.stateNode;
          u.paired = null, yt === null && (yt = /* @__PURE__ */ new Map()), yt.set(a, u);
        }
        Sa(
          l,
          t,
          e
        );
        break;
      default:
        Sa(
          l,
          t,
          e
        );
    }
  }
  function B0(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function $u(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Gl = a, G0(
            a,
            l
          );
        }
      B0(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        x0(l), l = l.sibling;
  }
  function x0(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        $u(l), l.flags & 2048 && Ge(9, l, l.return);
        break;
      case 3:
        $u(l);
        break;
      case 12:
        $u(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, Ec(l)) : $u(l);
        break;
      default:
        $u(l);
    }
  }
  function Ec(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Gl = a, G0(
            a,
            l
          );
        }
      B0(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Ge(8, t, t.return), Ec(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, Ec(t));
          break;
        default:
          Ec(t);
      }
      l = l.sibling;
    }
  }
  function G0(l, t) {
    for (; Gl !== null; ) {
      var e = Gl;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Ge(8, e, t);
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
          if (A0(a), a === e) {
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
  var Jv = {
    getCacheForType: function(l) {
      var t = Ql(Al), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Ql(Al).controller.signal;
    }
  }, wv = typeof WeakMap == "function" ? WeakMap : Map, nl = 0, hl = null, k = null, W = 0, rl = 0, gt = null, je = !1, Ia = !1, xf = !1, ge = 0, pl = 0, Xe = 0, ba = 0, Sc = 0, Et = 0, Pa = 0, Wu = null, ut = null, Gf = !1, bc = 0, Z0 = 0, Tc = 1 / 0, zc = null, Qe = null, zl = 0, Gt = null, Ta = null, le = 0, Zf = 0, jf = null, j0 = null, lu = null, tu = null, eu = null, Fu = 0, Nc = null;
  function St() {
    return (nl & 2) !== 0 && W !== 0 ? W & -W : D.T !== null ? Wf() : Vo();
  }
  function X0() {
    if (Et === 0)
      if ((W & 536870912) === 0 || J) {
        var l = gn;
        gn <<= 1, (gn & 3932160) === 0 && (gn = 262144), Et = l;
      } else Et = 536870912;
    return l = Vl.current, l !== null && (l.flags |= 32), Et;
  }
  function au(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = Ts(
        ie(l.memoizedProps, e)
      )), tu === null && (tu = []), tu.push(t.bind(null, a));
    }
  }
  function nt(l, t, e) {
    (l === hl && (rl === 2 || rl === 9) || l.cancelPendingCommit !== null) && (uu(l, 0), Ve(
      l,
      W,
      Et,
      !1
    )), Eu(l, e), ((nl & 2) === 0 || l !== hl) && (l === hl && ((nl & 2) === 0 && (ba |= e), pl === 4 && Ve(
      l,
      W,
      Et,
      !1
    )), te(l));
  }
  function Q0(l, t, e) {
    if ((nl & 6) !== 0) throw Error(g(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || gu(l, t), u = a ? Wv(l, t) : Qf(l, t, !0), n = a;
    do {
      if (u === 0) {
        Ia && !a && Ve(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !kv(e)) {
          u = Qf(l, t, !1), n = !1;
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
              var i = l;
              u = Wu;
              var o = i.current.memoizedState.isDehydrated;
              if (o && (uu(i, c).flags |= 256), c = Qf(
                i,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (xf && !o) {
                  i.errorRecoveryDisabledLanes |= n, ba |= n, u = 4;
                  break l;
                }
                n = ut, ut = u, n !== null && (ut === null ? ut = n : ut.push.apply(
                  ut,
                  n
                ));
              }
              u = c;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          uu(l, 0), Ve(l, t, 0, !0);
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
              Ve(
                a,
                t,
                Et,
                !je
              );
              break l;
            case 2:
              ut = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(g(329));
          }
          if ((t & 62914560) === t && (u = bc + 300 - rt(), 10 < u)) {
            if (Ve(
              a,
              t,
              Et,
              !je
            ), Sn(a, 0, !0) !== 0) break l;
            le = t, a.timeoutHandle = io(
              V0.bind(
                null,
                a,
                e,
                ut,
                zc,
                Gf,
                t,
                Et,
                ba,
                Pa,
                je,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          V0(
            a,
            e,
            ut,
            zc,
            Gf,
            t,
            Et,
            ba,
            Pa,
            je,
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
  function V0(l, t, e, a, u, n, c, i, o, d, E, z, s, y) {
    l.timeoutHandle = -1;
    var _ = t.subtreeFlags, M = (n & 335544064) === n;
    if (z = null, (M || _ & 8192 || (_ & 16785408) === 16785408) && (z = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Kt
    }, yt = null, Y0(
      t,
      n,
      z
    ), M && (_ = z, M = l.containerInfo, M = (M.nodeType === 9 ? M : M.ownerDocument).__reactViewTransition, M != null && (_.count++, _.waitingForViewTransition = !0, _ = nn.bind(_), M.finished.then(_, _))), _ = (n & 62914560) === n ? bc - rt() : (n & 4194048) === n ? Z0 - rt() : 0, _ = Id(
      z,
      _
    ), _ !== null)) {
      le = n, l.cancelPendingCommit = _(
        F0.bind(
          null,
          l,
          t,
          n,
          e,
          a,
          u,
          c,
          i,
          o,
          d,
          E,
          z,
          null,
          s,
          y
        )
      ), Ve(l, n, c, !d);
      return;
    }
    F0(
      l,
      t,
      n,
      e,
      a,
      u,
      c,
      i,
      o,
      d,
      E,
      z
    );
  }
  function kv(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!dt(n(), u)) return !1;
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
  function Ve(l, t, e, a) {
    t = Go(l, t), t &= ~Sc, t &= ~ba, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - st(u), c = 1 << n;
      a[n] = -1, u &= ~c;
    }
    e !== 0 && jo(l, e, t);
  }
  function pc() {
    return (nl & 6) === 0 ? (Iu(0), !1) : !0;
  }
  function Xf() {
    if (k !== null) {
      if (rl === 0)
        var l = k.return;
      else
        l = k, me = fa = null, ki(l), La = null, Yu = 0, l = k;
      for (; l !== null; )
        s0(l.alternate, l), l = l.return;
      k = null;
    }
  }
  function uu(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, Ed(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), le = 0, Xf(), hl = l, k = e = oe(l.current, null), W = t, rl = 0, gt = null, je = !1, Ia = gu(l, t), xf = !1, Pa = Et = Sc = ba = Xe = pl = 0, ut = Wu = null, Gf = !1, ge = Go(l, t), Hn(), e;
  }
  function L0(l, t) {
    V = null, D.H = ac, t === Va || t === Vn ? (t = Fr(), rl = 3) : t === Yi ? (t = Fr(), rl = 4) : rl = t === rf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, gt = t, k === null && (pl = 1, uc(
      l,
      Ot(t, l.current)
    ));
  }
  function K0() {
    var l = Vl.current;
    return l === null ? !0 : (W & 4194048) === W ? kl === null : (W & 62914560) === W || (W & 536870912) !== 0 ? l === kl : !1;
  }
  function J0() {
    var l = D.H;
    return D.H = ac, l === null ? ac : l;
  }
  function w0() {
    var l = D.A;
    return D.A = Jv, l;
  }
  function _c() {
    pl = 4, je || (W & 4194048) !== W && Vl.current !== null || (Ia = !0), (Xe & 134217727) === 0 && (ba & 134217727) === 0 || hl === null || Ve(
      hl,
      W,
      Et,
      !1
    );
  }
  function Qf(l, t, e) {
    var a = nl;
    nl |= 2;
    var u = J0(), n = w0();
    (hl !== l || W !== t) && (zc = null, uu(l, t)), t = !1;
    var c = pl;
    l: do
      try {
        if (rl !== 0 && k !== null) {
          var i = k, o = gt;
          switch (rl) {
            case 8:
              Xf(), c = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Vl.current === null && (t = !0);
              var d = rl;
              if (rl = 0, gt = null, nu(l, i, o, d), e && Ia) {
                c = 0;
                break l;
              }
              break;
            default:
              d = rl, rl = 0, gt = null, nu(l, i, o, d);
          }
        }
        $v(), c = pl;
        break;
      } catch (E) {
        L0(l, E);
      }
    while (!0);
    return t && l.shellSuspendCounter++, me = fa = null, nl = a, D.H = u, D.A = n, k === null && (hl = null, W = 0, Hn()), c;
  }
  function $v() {
    for (; k !== null; ) k0(k);
  }
  function Wv(l, t) {
    var e = nl;
    nl |= 2;
    var a = J0(), u = w0();
    hl !== l || W !== t ? (zc = null, Tc = rt() + 500, uu(l, t)) : Ia = gu(
      l,
      t
    );
    l: do
      try {
        if (rl !== 0 && k !== null) {
          t = k;
          var n = gt;
          t: switch (rl) {
            case 1:
              rl = 0, gt = null, nu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if ($r(n)) {
                rl = 0, gt = null, $0(t);
                break;
              }
              t = function() {
                rl !== 2 && rl !== 9 || hl !== l || (rl = 7), te(l);
              }, n.then(t, t);
              break l;
            case 3:
              rl = 7;
              break l;
            case 4:
              rl = 5;
              break l;
            case 7:
              $r(n) ? (rl = 0, gt = null, $0(t)) : (rl = 0, gt = null, nu(l, t, n, 7));
              break;
            case 5:
              var c = null;
              switch (k.tag) {
                case 26:
                  c = k.memoizedState;
                case 5:
                case 27:
                  var i = k;
                  if (c ? js(c) : i.stateNode.complete) {
                    rl = 0, gt = null;
                    var o = i.sibling;
                    if (o !== null) k = o;
                    else {
                      var d = i.return;
                      d !== null ? (k = d, Oc(d)) : k = null;
                    }
                    break t;
                  }
              }
              rl = 0, gt = null, nu(l, t, n, 5);
              break;
            case 6:
              rl = 0, gt = null, nu(l, t, n, 6);
              break;
            case 8:
              Xf(), pl = 6;
              break l;
            default:
              throw Error(g(462));
          }
        }
        Fv();
        break;
      } catch (E) {
        L0(l, E);
      }
    while (!0);
    return me = fa = null, D.H = a, D.A = u, nl = e, k !== null ? 0 : (hl = null, W = 0, Hn(), pl);
  }
  function Fv() {
    for (; k !== null && !d1(); )
      k0(k);
  }
  function k0(l) {
    var t = r0(l.alternate, l, ge);
    l.memoizedProps = l.pendingProps, t === null ? Oc(l) : k = t;
  }
  function $0(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = a0(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          W
        );
        break;
      case 11:
        t = a0(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          W
        );
        break;
      case 5:
        ki(t);
        var a = t;
        a === Bl && (J ? (Gn(a), a.tag === 5 && a.stateNode != null && (El = a.stateNode)) : (Gn(a), J = !0));
      default:
        s0(e, t), t = k = Gr(t, ge), t = r0(e, t, ge);
    }
    l.memoizedProps = l.pendingProps, t === null ? Oc(l) : k = t;
  }
  function nu(l, t, e, a) {
    me = fa = null, ki(t), La = null, Yu = 0;
    var u = t.return;
    try {
      if (Gv(
        l,
        u,
        t,
        e,
        W
      )) {
        pl = 1, uc(
          l,
          Ot(e, l.current)
        ), k = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw k = u, n;
      pl = 1, uc(
        l,
        Ot(e, l.current)
      ), k = null;
      return;
    }
    t.flags & 32768 ? (J || a === 1 ? l = !0 : Ia || (W & 536870912) !== 0 ? l = !1 : (je = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Vl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), W0(t, l)) : Oc(t);
  }
  function Oc(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        W0(
          t,
          je
        );
        return;
      }
      l = t.return;
      var e = Qv(
        t.alternate,
        t,
        ge
      );
      if (e !== null) {
        k = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        k = t;
        return;
      }
      k = t = l;
    } while (t !== null);
    pl === 0 && (pl = 5);
  }
  function W0(l, t) {
    do {
      var e = Vv(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, k = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        k = l;
        return;
      }
      k = l = e;
    } while (l !== null);
    pl = 6, k = null;
  }
  function F0(l, t, e, a, u, n, c, i, o, d, E, z) {
    l.cancelPendingCommit = null;
    do
      Ac();
    while (zl !== 0);
    if ((nl & 6) !== 0) throw Error(g(327));
    if (t !== null) {
      if (t === l.current) throw Error(g(177));
      l === hl && (k = hl = null, W = 0), Ta = t, Gt = l, le = e, jf = u, j0 = a, Iv(
        l,
        t,
        e,
        c,
        i,
        o,
        z
      );
    }
  }
  function Iv(l, t, e, a, u, n, c) {
    var i = t.lanes | t.childLanes;
    if (Zf = i, i |= zi, p1(
      l,
      e,
      i,
      a,
      u,
      n
    ), tu = null, (e & 335544064) === e ? (eu = Ov(l), a = 10262) : (eu = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, ud(hn, function() {
      return Jf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), sc = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = D.T, D.T = null, u = X.p, X.p = 2, n = nl, nl |= 4;
      try {
        Lv(l, t, e);
      } finally {
        nl = n, X.p = u, D.T = a;
      }
    }
    zl = 1, sc ? lu = pd(
      c,
      l.containerInfo,
      eu,
      Vf,
      Lf,
      ld,
      Kf,
      Jf,
      Pv
    ) : (Vf(), Lf(), Kf());
  }
  function Pv(l) {
    if (zl !== 0) {
      var t = Gt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function ld() {
    zl === 3 && (zl = 0, R0(Ta, Gt), zl = 4);
  }
  function Vf() {
    if (zl === 1) {
      zl = 0;
      var l = Gt, t = Ta, e = le, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = D.T, D.T = null;
        var u = X.p;
        X.p = 2;
        var n = nl;
        nl |= 4;
        try {
          wu = hc = !1, C0(t, l, e), e = uo;
          var c = Mr(l.containerInfo), i = e.focusedElem, o = e.selectionRange;
          if (c !== i && i && i.ownerDocument && Ar(
            i.ownerDocument.documentElement,
            i
          )) {
            if (o !== null && gi(i)) {
              var d = o.start, E = o.end;
              if (E === void 0 && (E = d), "selectionStart" in i)
                i.selectionStart = d, i.selectionEnd = Math.min(
                  E,
                  i.value.length
                );
              else {
                var z = i.ownerDocument || document, s = z && z.defaultView || window;
                if (s.getSelection) {
                  var y = s.getSelection(), _ = i.textContent.length, M = Math.min(o.start, _), L = o.end === void 0 ? M : Math.min(o.end, _);
                  !y.extend && M > L && (c = L, L = M, M = c);
                  var v = Or(
                    i,
                    M
                  ), r = Or(
                    i,
                    L
                  );
                  if (v && r && (y.rangeCount !== 1 || y.anchorNode !== v.node || y.anchorOffset !== v.offset || y.focusNode !== r.node || y.focusOffset !== r.offset)) {
                    var h = z.createRange();
                    h.setStart(v.node, v.offset), y.removeAllRanges(), M > L ? (y.addRange(h), y.extend(r.node, r.offset)) : (h.setEnd(r.node, r.offset), y.addRange(h));
                  }
                }
              }
            }
            for (z = [], y = i; y = y.parentNode; )
              y.nodeType === 1 && z.push({
                element: y,
                left: y.scrollLeft,
                top: y.scrollTop
              });
            for (typeof i.focus == "function" && i.focus(), i = 0; i < z.length; i++) {
              var b = z[i];
              b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
            }
          }
          vu = !!ao, uo = ao = null;
        } finally {
          nl = n, X.p = u, D.T = a;
        }
      }
      l.current = t, zl = 2;
    }
  }
  function Lf() {
    if (zl === 2) {
      zl = 0;
      var l = Gt, t = Ta, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = D.T, D.T = null;
        var a = X.p;
        X.p = 2;
        var u = nl;
        nl |= 4;
        try {
          _0(l, t.alternate, t);
        } finally {
          nl = u, X.p = a, D.T = e;
        }
      }
      zl = 3;
    }
  }
  function Kf() {
    if (zl === 4 || zl === 3) {
      zl = 0;
      var l = lu;
      lu = null, h1();
      var t = Gt, e = Ta, a = le, u = j0, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? zl = 5 : (zl = 0, Ta = Gt = null, I0(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Qe = null), Pc(a), e = e.stateNode, mt && typeof mt.onCommitFiberRoot == "function")
        try {
          mt.onCommitFiberRoot(
            yu,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = D.T, n = X.p, X.p = 2, D.T = null;
        try {
          for (var c = t.onRecoverableError, i = 0; i < u.length; i++) {
            var o = u[i];
            c(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          D.T = e, X.p = n;
        }
      }
      if (u = tu, c = eu, eu = null, u !== null && (tu = null, c === null && (c = []), l !== null))
        for (o = 0; o < u.length; o++)
          e = (0, u[o])(
            c
          ), e !== void 0 && l.finished.finally(e);
      (le & 3) !== 0 && Ac(), te(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Nc ? Fu++ : (Fu = 0, Nc = t) : (Fu = 0, Nc = null), Iu(0);
    }
  }
  function I0(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Hu(t)));
  }
  function Ac() {
    return lu !== null && (lu.skipTransition(), lu = null), Vf(), Lf(), Kf(), Jf();
  }
  function Jf() {
    if (zl !== 5) return !1;
    var l = Gt, t = Zf;
    Zf = 0;
    var e = Pc(le), a = D.T, u = X.p;
    try {
      X.p = 32 > e ? 32 : e, D.T = null, e = jf, jf = null;
      var n = Gt, c = le;
      if (zl = 0, Ta = Gt = null, le = 0, (nl & 6) !== 0) throw Error(g(331));
      var i = nl;
      if (nl |= 4, x0(n.current), q0(
        n,
        n.current,
        c,
        e
      ), nl = i, Iu(0, !1), mt && typeof mt.onPostCommitFiberRoot == "function")
        try {
          mt.onPostCommitFiberRoot(yu, n);
        } catch {
        }
      return !0;
    } finally {
      X.p = u, D.T = a, I0(l, t);
    }
  }
  function P0(l, t, e) {
    t = Ot(e, t), t = of(l.stateNode, t, 2), l = qe(l, t, 2), l !== null && (Eu(l, 2), te(l));
  }
  function ml(l, t, e) {
    if (l.tag === 3)
      P0(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          P0(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Qe === null || !Qe.has(a))) {
            l = Ot(e, l), e = $m(2), a = qe(t, e, 2), a !== null && (Wm(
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
  function wf(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new wv();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (xf = !0, u.add(e), l = td.bind(null, l, t, e), t.then(l, l));
  }
  function td(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, hl === l && (W & e) === e && ((pl === 4 || pl === 3 && (W & 62914560) === W && 300 > rt() - bc) && (nl & 2) === 0 ? uu(l, 0) : Sc |= e, Pa === W && (Pa = 0)), te(l);
  }
  function ls(l, t) {
    t === 0 && (t = Zo()), l = na(l, t), l !== null && (Eu(l, t), te(l));
  }
  function ed(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), ls(l, e);
  }
  function ad(l, t) {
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
    a !== null && a.delete(t), ls(l, e);
  }
  function ud(l, t) {
    return $c(l, t);
  }
  var cu = null, iu = null, kf = !1, Mc = !1, $f = !1, Le = 0;
  function te(l) {
    l !== iu && l.next === null && (iu === null ? cu = iu = l : iu = iu.next = l), Mc = !0, kf || (kf = !0, cd());
  }
  function Iu(l, t) {
    if (!$f && Mc) {
      $f = !0;
      do
        for (var e = !1, a = cu; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var c = a.suspendedLanes, i = a.pingedLanes;
              n = (1 << 31 - st(42 | l) + 1) - 1, n &= u & ~(c & ~i), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, us(a, n));
          } else
            n = W, n = Sn(
              a,
              a === hl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || gu(a, n) || (e = !0, us(a, n));
          a = a.next;
        }
      while (e);
      $f = !1;
    }
  }
  function nd() {
    ts();
  }
  function ts() {
    Mc = kf = !1;
    var l = 0;
    Le !== 0 && gd() && (l = Le);
    for (var t = rt(), e = null, a = cu; a !== null; ) {
      var u = a.next, n = es(a, t);
      n === 0 ? (a.next = null, e === null ? cu = u : e.next = u, u === null && (iu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (Mc = !0)), a = u;
    }
    zl !== 0 && zl !== 5 || Iu(l), Le !== 0 && (Le = 0);
  }
  function es(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var c = 31 - st(n), i = 1 << c, o = u[c];
      o === -1 ? ((i & e) === 0 || (i & a) !== 0) && (u[c] = N1(i, t)) : o <= t && (l.expiredLanes |= i), n &= ~i;
    }
    if (t = hl, e = W, e = Sn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (rl === 2 || rl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Wc(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || gu(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && Wc(a), Pc(e)) {
        case 2:
        case 8:
          e = Bo;
          break;
        case 32:
          e = hn;
          break;
        case 268435456:
          e = xo;
          break;
        default:
          e = hn;
      }
      return a = as.bind(null, l), e = $c(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && Wc(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function as(l, t) {
    if (zl !== 0 && zl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (Ac() && l.callbackNode !== e)
      return null;
    var a = W;
    return a = Sn(
      l,
      l === hl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Q0(l, a, t), es(l, rt()), l.callbackNode != null && l.callbackNode === e ? as.bind(null, l) : null);
  }
  function us(l, t) {
    if (Ac()) return null;
    Q0(l, t, !0);
  }
  function cd() {
    Sd(function() {
      (nl & 6) !== 0 ? $c(
        Yo,
        nd
      ) : ts();
    });
  }
  function Wf() {
    if (Le === 0) {
      var l = ma;
      l === 0 && (l = yn, yn <<= 1, (yn & 261888) === 0 && (yn = 256)), Le = l;
    }
    return Le;
  }
  function ns(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : pn(l);
  }
  function id(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = ns(
        (u[lt] || null).action
      ), c = a.submitter;
      c && (t = (t = c[lt] || null) ? ns(t.formAction) : c.getAttribute("formAction"), t !== null && (n = t, c = null));
      var i = new Mn(
        "action",
        "action",
        null,
        a,
        u
      );
      l.push({
        event: i,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Le !== 0) {
                  var o = new FormData(u, c);
                  af(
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
                typeof n == "function" && (i.preventDefault(), o = new FormData(u, c), af(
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
  for (var Ff = 0; Ff < Ti.length; Ff++) {
    var If = Ti[Ff], fd = If.toLowerCase(), od = If[0].toUpperCase() + If.slice(1);
    qt(
      fd,
      "on" + od
    );
  }
  qt(Cr, "onAnimationEnd"), qt(Hr, "onAnimationIteration"), qt(Rr, "onAnimationStart"), qt("dblclick", "onDoubleClick"), qt("focusin", "onFocus"), qt("focusout", "onBlur"), qt(Ev, "onTransitionRun"), qt(Sv, "onTransitionStart"), qt(bv, "onTransitionCancel"), qt(qr, "onTransitionEnd"), Da("onMouseEnter", ["mouseout", "mouseover"]), Da("onMouseLeave", ["mouseout", "mouseover"]), Da("onPointerEnter", ["pointerout", "pointerover"]), Da("onPointerLeave", ["pointerout", "pointerover"]), ea(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ea(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ea("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ea(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ea(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ea(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Pu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), rd = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Pu)
  );
  function cs(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var c = a.length - 1; 0 <= c; c--) {
            var i = a[c], o = i.instance, d = i.currentTarget;
            if (i = i.listener, o !== n && u.isPropagationStopped())
              break l;
            n = i, u.currentTarget = d;
            try {
              n(u);
            } catch (E) {
              Cn(E);
            }
            u.currentTarget = null, n = o;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (i = a[c], o = i.instance, d = i.currentTarget, i = i.listener, o !== n && u.isPropagationStopped())
              break l;
            n = i, u.currentTarget = d;
            try {
              n(u);
            } catch (E) {
              Cn(E);
            }
            u.currentTarget = null, n = o;
          }
      }
    }
  }
  function $(l, t) {
    var e = t[Ko];
    e === void 0 && (e = t[Ko] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (is(t, l, 2, !1), e.add(a));
  }
  function Pf(l, t, e) {
    var a = 0;
    t && (a |= 4), is(
      e,
      l,
      a,
      t
    );
  }
  var Dc = "_reactListening" + Math.random().toString(36).slice(2);
  function lo(l) {
    if (!l[Dc]) {
      l[Dc] = !0, ko.forEach(function(e) {
        e !== "selectionchange" && (rd.has(e) || Pf(e, !1, l), Pf(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Dc] || (t[Dc] = !0, Pf("selectionchange", !1, t));
    }
  }
  function is(l, t, e, a) {
    switch (Ws(t)) {
      case 2:
        var u = eh;
        break;
      case 8:
        u = ah;
        break;
      default:
        u = To;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !ii || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function to(l, t, e, a, u) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var i = a.stateNode.containerInfo;
          if (i === u) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var o = c.tag;
              if ((o === 3 || o === 4) && c.stateNode.containerInfo === u)
                return;
              c = c.return;
            }
          for (; i !== null; ) {
            if (c = ta(i), c === null) return;
            if (o = c.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = n = c;
              continue l;
            }
            i = i.parentNode;
          }
        }
        a = a.return;
      }
    ir(function() {
      var d = n, E = ni(e), z = [];
      l: {
        var s = Yr.get(l);
        if (s !== void 0) {
          var y = Mn, _ = l;
          switch (l) {
            case "keypress":
              if (On(e) === 0) break l;
            case "keydown":
            case "keyup":
              y = k1;
              break;
            case "focusin":
              _ = "focus", y = mi;
              break;
            case "focusout":
              _ = "blur", y = mi;
              break;
            case "beforeblur":
            case "afterblur":
              y = mi;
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
              y = rr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              y = B1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              y = P1;
              break;
            case Cr:
            case Hr:
            case Rr:
              y = Z1;
              break;
            case qr:
              y = tv;
              break;
            case "scroll":
            case "scrollend":
              y = q1;
              break;
            case "wheel":
              y = av;
              break;
            case "copy":
            case "cut":
            case "paste":
              y = X1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              y = sr;
              break;
            case "submit":
              y = F1;
              break;
            case "toggle":
            case "beforetoggle":
              y = nv;
          }
          var M = (t & 4) !== 0, L = !M && (l === "scroll" || l === "scrollend"), v = M ? s !== null ? s + "Capture" : null : s;
          M = [];
          for (var r = d, h; r !== null; ) {
            var b = r;
            if (h = b.stateNode, b = b.tag, b !== 5 && b !== 26 && b !== 27 || h === null || v === null || (b = Tu(r, v), b != null && M.push(
              ln(r, b, h)
            )), L) break;
            r = r.return;
          }
          0 < M.length && (s = new y(
            s,
            _,
            null,
            e,
            E
          ), z.push({ event: s, listeners: M }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (y = l === "mouseover" || l === "pointerover", s = l === "mouseout" || l === "pointerout", y && e !== ui && (_ = e.relatedTarget || e.fromElement) && (ta(_) || _[Oa]))
            break l;
          (s || y) && (_ = E.window === E ? E : (y = E.ownerDocument) ? y.defaultView || y.parentWindow : window, s ? (y = e.relatedTarget || e.toElement, s = d, y = y ? ta(y) : null, y !== null && (L = p(y), M = y.tag, y !== L || M !== 5 && M !== 27 && M !== 6) && (y = null)) : (s = null, y = d), s !== y && (M = rr, b = "onMouseLeave", v = "onMouseEnter", r = "mouse", (l === "pointerout" || l === "pointerover") && (M = sr, b = "onPointerLeave", v = "onPointerEnter", r = "pointer"), L = s == null ? _ : bu(s), h = y == null ? _ : bu(y), _ = new M(
            b,
            r + "leave",
            s,
            e,
            E
          ), _.target = L, _.relatedTarget = h, b = null, ta(E) === d && (M = new M(
            v,
            r + "enter",
            y,
            e,
            E
          ), M.target = h, M.relatedTarget = L, b = M), L = b, M = s && y ? ft(
            s,
            y,
            md
          ) : null, s !== null && fs(
            z,
            _,
            s,
            M,
            !1
          ), y !== null && L !== null && fs(
            z,
            L,
            y,
            M,
            !0
          )));
        }
        l: {
          if (s = d ? bu(d) : window, y = s.nodeName && s.nodeName.toLowerCase(), y === "select" || y === "input" && s.type === "file")
            var A = br;
          else if (Er(s))
            if (Tr)
              A = hv;
            else {
              A = vv;
              var F = sv;
            }
          else
            y = s.nodeName, !y || y.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? d && ai(d.elementType) && (A = br) : A = dv;
          if (A && (A = A(l, d))) {
            Sr(
              z,
              A,
              e,
              E
            );
            break l;
          }
          F && F(l, s, d);
        }
        switch (F = d ? bu(d) : window, l) {
          case "focusin":
            (Er(F) || F.contentEditable === "true") && (Ya = F, Ei = d, Du = null);
            break;
          case "focusout":
            Du = Ei = Ya = null;
            break;
          case "mousedown":
            Si = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Si = !1, Dr(z, e, E);
            break;
          case "selectionchange":
            if (gv) break;
          case "keydown":
          case "keyup":
            Dr(z, e, E);
        }
        var U;
        if (vi)
          l: {
            switch (l) {
              case "compositionstart":
                var Y = "onCompositionStart";
                break l;
              case "compositionend":
                Y = "onCompositionEnd";
                break l;
              case "compositionupdate":
                Y = "onCompositionUpdate";
                break l;
            }
            Y = void 0;
          }
        else
          qa ? yr(l, e) && (Y = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (Y = "onCompositionStart");
        Y && (vr && e.locale !== "ko" && (qa || Y !== "onCompositionStart" ? Y === "onCompositionEnd" && qa && (U = fr()) : (_e = E, fi = "value" in _e ? _e.value : _e.textContent, qa = !0)), F = Uc(d, Y), 0 < F.length && (Y = new mr(
          Y,
          l,
          null,
          e,
          E
        ), z.push({ event: Y, listeners: F }), U ? Y.data = U : (U = gr(e), U !== null && (Y.data = U)))), (U = iv ? fv(l, e) : ov(l, e)) && (Y = Uc(d, "onBeforeInput"), 0 < Y.length && (F = new mr(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          E
        ), z.push({
          event: F,
          listeners: Y
        }), F.data = U)), id(
          z,
          l,
          d,
          e,
          E
        );
      }
      cs(z, t);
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
  function md(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function fs(l, t, e, a, u) {
    for (var n = t._reactName, c = []; e !== null && e !== a; ) {
      var i = e, o = i.alternate, d = i.stateNode;
      if (i = i.tag, o !== null && o === a) break;
      i !== 5 && i !== 26 && i !== 27 || d === null || (o = d, u ? (d = Tu(e, n), d != null && c.unshift(
        ln(e, d, o)
      )) : u || (d = Tu(e, n), d != null && c.push(
        ln(e, d, o)
      ))), e = e.return;
    }
    c.length !== 0 && l.push({ event: t, listeners: c });
  }
  var sd = /\r\n?/g, vd = /\u0000|\uFFFD/g;
  function os(l) {
    return (typeof l == "string" ? l : "" + l).replace(sd, `
`).replace(vd, "");
  }
  function rs(l, t) {
    return t = os(t), os(l) === t;
  }
  function sl(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Ca(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Ca(l, "" + a);
        else return;
        break;
      case "className":
        Nn(l, "class", a);
        break;
      case "tabIndex":
        Nn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Nn(l, e, a);
        break;
      case "style":
        nr(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          Nn(l, "data", a);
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
        a = pn(a), l.setAttribute(e, a);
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
          typeof n == "function" && (e === "formAction" ? (t !== "input" && sl(l, t, "name", u.name, u, null), sl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), sl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), sl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (sl(l, t, "encType", u.encType, u, null), sl(l, t, "method", u.method, u, null), sl(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = pn(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Kt);
        return;
      case "onScroll":
        a != null && $("scroll", l);
        return;
      case "onScrollEnd":
        a != null && $("scrollend", l);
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
        e = pn(a), l.setAttributeNS(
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
        $("beforetoggle", l), $("toggle", l), zn(l, "popover", a);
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
        zn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = H1.get(e) || e, zn(l, e, a);
        else return;
    }
    el = !0;
  }
  function eo(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        nr(l, a, n);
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
        if (typeof a == "string") Ca(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ca(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && $("scroll", l);
        return;
      case "onScrollEnd":
        a != null && $("scrollend", l);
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
        if (!$o.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[lt] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            el = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : zn(l, e, a);
          }
        return;
    }
    el = !0;
  }
  function Jl(l, t, e) {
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
        $("error", l), $("load", l);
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
                  sl(l, t, n, c, e, null);
              }
          }
        u && sl(l, t, "srcSet", e.srcSet, e, null), a && sl(l, t, "src", e.src, e, null);
        return;
      case "input":
        $("invalid", l);
        var i = n = c = u = null, o = null, d = null;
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
                  i = E;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (E != null)
                    throw Error(g(137, t));
                  break;
                default:
                  sl(l, t, a, E, e, null);
              }
          }
        tr(
          l,
          n,
          i,
          o,
          d,
          c,
          u,
          !1
        );
        return;
      case "select":
        $("invalid", l), a = c = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (i = e[u], i != null))
            switch (u) {
              case "value":
                n = i;
                break;
              case "defaultValue":
                c = i;
                break;
              case "multiple":
                a = i;
              default:
                sl(l, t, u, i, e, null);
            }
        t = n, e = c, l.multiple = !!a, t != null ? Ua(l, !!a, t, !1) : e != null && Ua(l, !!a, e, !0);
        return;
      case "textarea":
        $("invalid", l), n = u = a = null;
        for (c in e)
          if (e.hasOwnProperty(c) && (i = e[c], i != null))
            switch (c) {
              case "value":
                a = i;
                break;
              case "defaultValue":
                u = i;
                break;
              case "children":
                n = i;
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(g(91));
                break;
              default:
                sl(l, t, c, i, e, null);
            }
        ar(l, a, u, n);
        return;
      case "option":
        for (o in e)
          e.hasOwnProperty(o) && (a = e[o], a != null) && (o === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : sl(l, t, o, a, e, null));
        return;
      case "dialog":
        $("beforetoggle", l), $("toggle", l), $("cancel", l), $("close", l);
        break;
      case "iframe":
      case "object":
        $("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Pu.length; a++)
          $(Pu[a], l);
        break;
      case "image":
        $("error", l), $("load", l);
        break;
      case "details":
        $("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        $("error", l), $("load", l);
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
                sl(l, t, d, a, e, null);
            }
        return;
      default:
        if (ai(t)) {
          for (E in e)
            e.hasOwnProperty(E) && (a = e[E], a !== void 0 && eo(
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
    for (i in e)
      e.hasOwnProperty(i) && (a = e[i], a != null && sl(l, t, i, a, e, null));
  }
  var dd = {};
  function hd(l, t, e, a) {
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
        var u = null, n = null, c = null, i = null, o = null, d = null, E = null;
        for (y in e) {
          var z = e[y];
          if (e.hasOwnProperty(y) && z != null)
            switch (y) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = z;
              default:
                a.hasOwnProperty(y) || sl(l, t, y, null, a, z);
            }
        }
        for (var s in a) {
          var y = a[s];
          if (z = e[s], a.hasOwnProperty(s) && (y != null || z != null))
            switch (s) {
              case "type":
                y !== z && (el = !0), n = y;
                break;
              case "name":
                y !== z && (el = !0), u = y;
                break;
              case "checked":
                y !== z && (el = !0), d = y;
                break;
              case "defaultChecked":
                y !== z && (el = !0), E = y;
                break;
              case "value":
                y !== z && (el = !0), c = y;
                break;
              case "defaultValue":
                y !== z && (el = !0), i = y;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(g(137, t));
                break;
              default:
                y !== z && sl(
                  l,
                  t,
                  s,
                  y,
                  a,
                  z
                );
            }
        }
        ti(
          l,
          c,
          i,
          o,
          d,
          E,
          n,
          u
        );
        return;
      case "select":
        y = c = i = s = null;
        for (n in e)
          if (o = e[n], e.hasOwnProperty(n) && o != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                y = o;
              default:
                a.hasOwnProperty(n) || sl(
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
                n !== o && (el = !0), i = n;
                break;
              case "multiple":
                n !== o && (el = !0), c = n;
              default:
                n !== o && sl(
                  l,
                  t,
                  u,
                  n,
                  a,
                  o
                );
            }
        t = i, e = c, a = y, s != null ? Ua(l, !!e, s, !1) : !!a != !!e && (t != null ? Ua(l, !!e, t, !0) : Ua(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        y = s = null;
        for (i in e)
          if (u = e[i], e.hasOwnProperty(i) && u != null && !a.hasOwnProperty(i))
            switch (i) {
              case "value":
                break;
              case "children":
                break;
              default:
                sl(l, t, i, null, a, u);
            }
        for (c in a)
          if (u = a[c], n = e[c], a.hasOwnProperty(c) && (u != null || n != null))
            switch (c) {
              case "value":
                u !== n && (el = !0), s = u;
                break;
              case "defaultValue":
                u !== n && (el = !0), y = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(g(91));
                break;
              default:
                u !== n && sl(l, t, c, u, a, n);
            }
        er(l, s, y);
        return;
      case "option":
        for (var _ in e)
          s = e[_], e.hasOwnProperty(_) && s != null && !a.hasOwnProperty(_) && (_ === "selected" ? l.selected = !1 : sl(
            l,
            t,
            _,
            null,
            a,
            s
          ));
        for (o in a)
          s = a[o], y = e[o], a.hasOwnProperty(o) && s !== y && (s != null || y != null) && (o === "selected" ? (s !== y && (el = !0), l.selected = s && typeof s != "function" && typeof s != "symbol") : sl(
            l,
            t,
            o,
            s,
            a,
            y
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
          s = e[M], e.hasOwnProperty(M) && s != null && !a.hasOwnProperty(M) && sl(l, t, M, null, a, s);
        for (d in a)
          if (s = a[d], y = e[d], a.hasOwnProperty(d) && s !== y && (s != null || y != null))
            switch (d) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (s != null)
                  throw Error(g(137, t));
                break;
              default:
                sl(
                  l,
                  t,
                  d,
                  s,
                  a,
                  y
                );
            }
        return;
      default:
        if (ai(t)) {
          for (var L in e)
            s = e[L], e.hasOwnProperty(L) && s !== void 0 && !a.hasOwnProperty(L) && eo(
              l,
              t,
              L,
              void 0,
              a,
              s
            );
          for (E in a)
            s = a[E], y = e[E], !a.hasOwnProperty(E) || s === y || s === void 0 && y === void 0 || eo(
              l,
              t,
              E,
              s,
              a,
              y
            );
          return;
        }
    }
    for (var v in e)
      s = e[v], e.hasOwnProperty(v) && s != null && !a.hasOwnProperty(v) && sl(l, t, v, null, a, s);
    for (z in a)
      s = a[z], y = e[z], !a.hasOwnProperty(z) || s === y || s == null && y == null || sl(l, t, z, s, a, y);
  }
  function ms(l) {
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
  function yd() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, c = u.initiatorType, i = u.duration;
        if (n && i && ms(c)) {
          for (c = 0, i = u.responseEnd, a += 1; a < e.length; a++) {
            var o = e[a], d = o.startTime;
            if (d > i) break;
            var E = o.transferSize, z = o.initiatorType;
            E && ms(z) && (o = o.responseEnd, c += E * (o < i ? 1 : (i - d) / (o - d)));
          }
          if (--a, t += 8 * (n + c) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var ao = null, uo = null;
  function tn(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function ss(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function vs(l, t) {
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
  function ds(l, t, e, a) {
    return e = tn(
      e
    ).createElement(l), e[Xl] = a, e[lt] = t, Jl(e, l, t), Yl(e), e;
  }
  function no(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var co = null;
  function gd() {
    var l = window.event;
    return l && l.type === "popstate" ? l === co ? !1 : (co = l, !0) : (co = null, !1);
  }
  var io = typeof setTimeout == "function" ? setTimeout : void 0, Ed = typeof clearTimeout == "function" ? clearTimeout : void 0, hs = typeof Promise == "function" ? Promise : void 0, ys = typeof requestAnimationFrame == "function" ? requestAnimationFrame : io, Sd = typeof queueMicrotask == "function" ? queueMicrotask : typeof hs < "u" ? function(l) {
    return hs.resolve(null).then(l).catch(bd);
  } : io;
  function bd(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Ke(l) {
    return l === "head";
  }
  function gs(l, t) {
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
          yo(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, yo(e);
          for (var n = e.firstChild; n; ) {
            var c = n.nextSibling, i = n.nodeName;
            n[Su] || i === "SCRIPT" || i === "STYLE" || i === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = c;
          }
        } else
          e === "body" && yo(l.ownerDocument.body);
      e = u;
    } while (e);
    du(t);
  }
  function Es(l, t) {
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
  function Ss(l, t, e) {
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
  function bs(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Td(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function fo(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return Td(t, e, l);
  }
  function zd(l) {
    return l.documentElement.clientHeight;
  }
  function Nd(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function pd(l, t, e, a, u, n, c, i, o) {
    var d = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var E = d.startViewTransition({
        update: function() {
          var s = d.defaultView, y = s.navigation && s.navigation.transition, _ = d.fonts.status;
          a();
          var M = [];
          if (_ === "loaded" && (zd(d), d.fonts.status === "loading" && M.push(d.fonts.ready)), _ = M.length, l !== null)
            for (var L = l.suspenseyImages, v = 0, r = 0; r < L.length; r++) {
              var h = L[r];
              if (!h.complete) {
                var b = h.getBoundingClientRect();
                if (0 < b.bottom && 0 < b.right && b.top < s.innerHeight && b.left < s.innerWidth) {
                  if (v += Xs(h), v > Rc) {
                    M.length = _;
                    break;
                  }
                  h = new Promise(
                    Nd.bind(h)
                  ), M.push(h);
                }
              }
            }
          if (0 < M.length)
            return s = Promise.race([
              Promise.all(M),
              new Promise(function(A) {
                return setTimeout(A, 500);
              })
            ]).then(u, u), (y ? Promise.allSettled([y.finished, s]) : s).then(n, n);
          if (u(), y)
            return y.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      d.__reactViewTransition = E;
      var z = [];
      return E.ready.then(
        function() {
          for (var s = d.documentElement.getAnimations({
            subtree: !0
          }), y = 0; y < s.length; y++) {
            var _ = s[y], M = _.effect, L = M.pseudoElement;
            if (L != null && L.startsWith("::view-transition")) {
              z.push(_), _ = M.getKeyframes();
              for (var v = L = void 0, r = !0, h = 0; h < _.length; h++) {
                var b = _[h], A = b.width;
                if (L === void 0) L = A;
                else if (L !== A) {
                  r = !1;
                  break;
                }
                if (A = b.height, v === void 0) v = A;
                else if (v !== A) {
                  r = !1;
                  break;
                }
                delete b.width, delete b.height, b.transform === "none" && delete b.transform;
              }
              r && L !== void 0 && v !== void 0 && (M.setKeyframes(_), r = getComputedStyle(
                M.target,
                M.pseudoElement
              ), r.width !== L || r.height !== v) && (r = _[0], r.width = L, r.height = v, r = _[_.length - 1], r.width = L, r.height = v, M.setKeyframes(_));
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
        for (var s = 0; s < z.length; s++)
          z[s].cancel();
        d.__reactViewTransition === E && (d.__reactViewTransition = null), i();
      }), E;
    } catch {
      return a(), u(), c(), null;
    }
  }
  function za(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  za.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : w({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, za.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, za.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Ts(l) {
    return {
      name: l,
      group: new za("group", l),
      imagePair: new za("image-pair", l),
      old: new za("old", l),
      new: new za("new", l)
    };
  }
  function bt(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  bt.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Ns(n, l, t, e) === -1) {
        var c = this, i = t;
        e != null && typeof e != "boolean" && e.once === !0 && (i = function(o) {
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
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = fu(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: i,
          cleanup: u
        }), T(
          this._fragmentFiber.child,
          !1,
          _d,
          l,
          i,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function _d(l, t, e, a) {
    return yl(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  bt.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = Ns(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = fu(u.optionsOrUseCapture), T(
        this._fragmentFiber.child,
        !1,
        Od,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function Od(l, t, e, a) {
    return yl(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function fu(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function zs(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Ns(l, t, e, a) {
    if (l.length === 0) return -1;
    a = zs(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && zs(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  bt.prototype.dispatchEvent = function(l) {
    var t = B(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = yl(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            fu(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            fu(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, bt.prototype.focus = function(l) {
    T(
      this._fragmentFiber.child,
      !0,
      ps,
      l,
      void 0,
      void 0
    );
  };
  function ps(l, t) {
    return l.tag === 6 ? !1 : (l = yl(l), Gd(l, t));
  }
  bt.prototype.focusLast = function(l) {
    var t = [];
    T(
      this._fragmentFiber.child,
      !0,
      oo,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !ps(t[e], l); e--) ;
  };
  function oo(l, t) {
    return t.push(l), !1;
  }
  bt.prototype.blur = function() {
    var l = B(
      this._fragmentFiber
    );
    l !== null && (l = yl(l), l = tn(l).activeElement, l !== null && T(
      this._fragmentFiber.child,
      !1,
      Ad,
      l,
      void 0,
      void 0
    ));
  };
  function Ad(l, t) {
    return l.tag === 6 ? !1 : (l = yl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  bt.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), T(
      this._fragmentFiber.child,
      !1,
      Md,
      l,
      void 0,
      void 0
    );
  };
  function Md(l, t) {
    return l.tag === 6 || (l = yl(l), t.observe(l)), !1;
  }
  bt.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), T(
        this._fragmentFiber.child,
        !1,
        Dd,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Zt.length; e++) {
        var a = Zt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Zt[t++] = a;
      }
      Zt.length = t;
    }
  };
  function Dd(l, t) {
    return l.tag === 6 || (l = yl(l), t.unobserve(l)), !1;
  }
  var Zt = [], ro = !1;
  function Ud(l, t, e) {
    Zt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), ro || (ro = !0, Zd(function() {
      ro = !1;
      var a = Zt;
      Zt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  bt.prototype.getClientRects = function() {
    var l = [];
    return T(
      this._fragmentFiber.child,
      !1,
      Cd,
      l,
      void 0,
      void 0
    ), l;
  };
  function Cd(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = yl(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  bt.prototype.getRootNode = function(l) {
    var t = B(
      this._fragmentFiber
    );
    return t === null ? this : yl(t).getRootNode(l);
  }, bt.prototype.compareDocumentPosition = function(l) {
    var t = B(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    T(
      this._fragmentFiber.child,
      !1,
      oo,
      e,
      void 0,
      void 0
    );
    var a = yl(t);
    if (e.length === 0) {
      if (e = a, Rl(this._fragmentFiber)) {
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
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = ct(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = yl(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = yl(e[0]), u = yl(e[e.length - 1]);
    var n = Rl(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = t.compareDocumentPosition(l), i = u.compareDocumentPosition(l), o = c & Node.DOCUMENT_POSITION_CONTAINED_BY || i & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return i = a && n && c & Node.DOCUMENT_POSITION_FOLLOWING && i & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || o || i ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Hd(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Hd(l, t, e, a, u) {
    var n = ta(u);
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
    ), t === null ? t = !1 : (T(
      t,
      !0,
      Fe,
      n,
      e
    ), n = Tt, Tt = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = ft(
      a,
      n,
      Xt
    ), t === null ? t = !1 : (T(
      t,
      !0,
      jt,
      n,
      a
    ), n = Tt, it = Tt = null, t = n !== null)), t) : !1;
  }
  function _s(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  bt.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(g(566));
    var t = [];
    T(
      this._fragmentFiber.child,
      !1,
      oo,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = ct(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || B(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = yl(a), _s(l, e);
        return;
      }
      if (a = yl(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = yl(u), _s(u, e)) : yl(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function Rd(l, t) {
    return l = yl(l), Os(l, t), !1;
  }
  function Os(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function As(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.addEventListener(
          u.type,
          u.attachedListener,
          fu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      for (var c = 0, i = 0; i < Zt.length; i++) {
        var o = Zt[i];
        (o.fragmentInstance !== t || o.observer !== n || o.instance !== l) && (Zt[c++] = o);
      }
      Zt.length = c, n.observe(l);
    }), Os(l, t));
  }
  function qd(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.removeEventListener(
          u.type,
          u.attachedListener,
          fu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? Ud(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function mo(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          mo(e), Tn(e);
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
  function Yd(l, t, e, a) {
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
  function Bd(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Ct(l.nextSibling), l === null)) return null;
    return l;
  }
  function Ms(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ct(l.nextSibling), l === null)) return null;
    return l;
  }
  function so(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function vo(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function xd(l, t) {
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
  var ho = null;
  function Ds(l) {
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
  function Us(l) {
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
  function Gd(l, t) {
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
  function Zd(l) {
    ys(function() {
      ys(function(t) {
        return l(t);
      });
    });
  }
  function Cs(l, t, e) {
    switch (t = tn(e), l) {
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
  function Hs(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && sl(l, t, a, null, dd, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Kt && (l.onclick = null), Tn(l);
  }
  function yo(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    Tn(l);
  }
  var Ht = /* @__PURE__ */ new Map(), Rs = /* @__PURE__ */ new Set();
  function en(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var Ee = X.d;
  X.d = {
    f: jd,
    r: Xd,
    D: Qd,
    C: Vd,
    L: Ld,
    m: Kd,
    X: wd,
    S: Jd,
    M: kd
  };
  function jd() {
    var l = Ee.f(), t = pc();
    return l || t;
  }
  function Xd(l) {
    var t = Aa(l);
    t !== null && t.tag === 5 && t.type === "form" ? Ym(t) : Ee.r(l);
  }
  var ou = typeof document > "u" ? null : document;
  function qs(l, t, e) {
    var a = ou;
    if (a && typeof t == "string" && t) {
      var u = pt(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Rs.has(u) || (Rs.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), Jl(t, "link", l), Yl(t), a.head.appendChild(t)));
    }
  }
  function Qd(l) {
    Ee.D(l), qs("dns-prefetch", l, null);
  }
  function Vd(l, t) {
    Ee.C(l, t), qs("preconnect", l, t);
  }
  function Ld(l, t, e) {
    Ee.L(l, t, e);
    var a = ou;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + pt(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + pt(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + pt(
        e.imageSizes
      ) + '"]')) : u += '[href="' + pt(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = ru(l);
          break;
        case "script":
          n = mu(l);
      }
      if (!(Ht.has(n) || (l = w(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Ht.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(an(n)) || t === "script" && a.querySelector(un(n))))) {
        var c = a.createElement("link");
        Jl(c, "link", l), t === "style" && (c[bn] = !0, c.onload = c.onerror = function() {
          wo(c);
        }), Yl(c), a.head.appendChild(c);
      }
    }
  }
  function Kd(l, t) {
    Ee.m(l, t);
    var e = ou;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + pt(a) + '"][href="' + pt(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = mu(l);
      }
      if (!Ht.has(n) && (l = w({ rel: "modulepreload", href: l }, t), Ht.set(n, l), e.querySelector(u) === null)) {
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
        a = e.createElement("link"), Jl(a, "link", l), Yl(a), e.head.appendChild(a);
      }
    }
  }
  function Jd(l, t, e) {
    Ee.S(l, t, e);
    var a = ou;
    if (a && l) {
      var u = Ma(a).hoistableStyles, n = ru(l);
      t = t || "default";
      var c = u.get(n);
      if (!c) {
        var i = { loading: 0, preload: null };
        if (c = a.querySelector(
          an(n)
        ))
          i.loading = 5;
        else {
          l = w(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Ht.get(n)) && go(l, e);
          var o = c = a.createElement("link");
          Yl(o), Jl(o, "link", l), o._p = new Promise(function(d, E) {
            o.onload = d, o.onerror = E;
          }), o.addEventListener("load", function() {
            i.loading |= 1;
          }), o.addEventListener("error", function() {
            i.loading |= 2;
          }), i.loading |= 4, Cc(c, t, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: i
        }, u.set(n, c);
      }
    }
  }
  function wd(l, t) {
    Ee.X(l, t);
    var e = ou;
    if (e && l) {
      var a = Ma(e).hoistableScripts, u = mu(l), n = a.get(u);
      n || (n = e.querySelector(un(u)), n || (l = w({ src: l, async: !0 }, t), (t = Ht.get(u)) && Eo(l, t), n = e.createElement("script"), Yl(n), Jl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function kd(l, t) {
    Ee.M(l, t);
    var e = ou;
    if (e && l) {
      var a = Ma(e).hoistableScripts, u = mu(l), n = a.get(u);
      n || (n = e.querySelector(un(u)), n || (l = w({ src: l, async: !0, type: "module" }, t), (t = Ht.get(u)) && Eo(l, t), n = e.createElement("script"), Yl(n), Jl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Ys(l, t, e, a) {
    var u = (u = ze.current) ? en(u) : null;
    if (!u) throw Error(g(446));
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
          }, Ht.set(l, n)), $d(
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
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = mu(e), t = Ma(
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
  function ru(l) {
    return 'href="' + pt(l) + '"';
  }
  function an(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Bs(l) {
    return w({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function $d(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[bn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[bn] = !0, t.onload = t.onerror = wo.bind(null, t), Jl(t, "link", e), Yl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function mu(l) {
    return '[src="' + pt(l) + '"]';
  }
  function un(l) {
    return "script[async]" + l;
  }
  function xs(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + pt(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Yl(a), a;
          var u = w({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Yl(a), Jl(a, "style", u), Cc(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = ru(e.href);
          var n = l.querySelector(
            an(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Yl(n), n;
          a = Bs(e), (u = Ht.get(u)) && go(a, u), n = (l.ownerDocument || l).createElement("link"), Yl(n);
          var c = n;
          return c._p = new Promise(function(i, o) {
            c.onload = i, c.onerror = o;
          }), Jl(n, "link", a), t.state.loading |= 4, Cc(n, e.precedence, l), t.instance = n;
        case "script":
          return n = mu(e.src), (u = l.querySelector(
            un(n)
          )) ? (t.instance = u, Yl(u), u) : (a = e, (u = Ht.get(n)) && (a = w({}, e), Eo(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Yl(u), Jl(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(g(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Cc(a, e.precedence, l));
    return t.instance;
  }
  function Cc(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, c = 0; c < a.length; c++) {
      var i = a[c];
      if (i.dataset.precedence === t) n = i;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function go(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function Eo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Hc = null;
  function Gs(l, t, e) {
    if (Hc === null) {
      var a = /* @__PURE__ */ new Map(), u = Hc = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Hc, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[Su] || n[Xl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = n.getAttribute(t) || "";
        c = l + c;
        var i = a.get(c);
        i ? i.push(n) : a.set(c, [n]);
      }
    }
    return a;
  }
  function So(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function Wd(l, t, e) {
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
  function Zs(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function js(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Xs(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Qs(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Xs(t), l.suspenseyImages.push(t)), l = Pd.bind(l), t.decode().then(l, l));
  }
  function Fd(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = ru(a.href), n = t.querySelector(
          an(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = nn.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Yl(n);
          return;
        }
        n = t.ownerDocument || t, a = Bs(a), (u = Ht.get(u)) && go(a, u), n = n.createElement("link"), Yl(n);
        var c = n;
        c._p = new Promise(function(i, o) {
          c.onload = i, c.onerror = o;
        }), Jl(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = nn.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Rc = 0;
  function Id(l, t) {
    return l.stylesheets && l.count === 0 && Yc(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Yc(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Rc === 0 && (Rc = 62500 * yd());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Yc(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Rc ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Vs(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Yc(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function nn() {
    this.count--, Vs(this);
  }
  function Pd() {
    this.imgCount--, Vs(this);
  }
  var qc = null;
  function Yc(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, qc = /* @__PURE__ */ new Map(), t.forEach(lh, l), qc = null, nn.call(l));
  }
  function lh(l, t) {
    if (!(t.state.loading & 4)) {
      var e = qc.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), qc.set(l, e);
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
    $$typeof: ql,
    Provider: null,
    Consumer: null,
    _currentValue: ae,
    _currentValue2: ae,
    _threadCount: 0
  };
  function th(l, t, e, a, u, n, c, i, o) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Fc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Fc(0), this.hiddenUpdates = Fc(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Ls(l, t, e, a, u, n, c, i, o, d, E, z) {
    return l = new th(
      l,
      t,
      e,
      c,
      o,
      d,
      E,
      z,
      i
    ), t = 1, n === !0 && (t |= 24), n = tt(3, null, null, t), l.current = n, n.stateNode = l, t = Hi(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, Bi(n), l;
  }
  function Ks(l) {
    return l ? (l = Ga, l) : Ga;
  }
  function Js(l, t, e, a, u, n) {
    u = Ks(u), a.context === null ? a.context = u : a.pendingContext = u, a = Re(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = qe(l, a, t), e !== null && (nt(e, l, t), Bu(e, l, t));
  }
  function ws(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function bo(l, t) {
    ws(l, t), (l = l.alternate) && ws(l, t);
  }
  function ks(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = na(l, 67108864);
      t !== null && nt(t, l, 67108864), bo(l, 67108864);
    }
  }
  function $s(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = St();
      t = Ic(t);
      var e = na(l, t);
      e !== null && nt(e, l, t), bo(l, t);
    }
  }
  var vu = !0;
  function eh(l, t, e, a) {
    var u = D.T;
    D.T = null;
    var n = X.p;
    try {
      X.p = 2, To(l, t, e, a);
    } finally {
      X.p = n, D.T = u;
    }
  }
  function ah(l, t, e, a) {
    var u = D.T;
    D.T = null;
    var n = X.p;
    try {
      X.p = 8, To(l, t, e, a);
    } finally {
      X.p = n, D.T = u;
    }
  }
  function To(l, t, e, a) {
    if (vu) {
      var u = zo(a);
      if (u === null)
        to(
          l,
          t,
          a,
          Bc,
          e
        ), Fs(l, a);
      else if (nh(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (Fs(l, a), t & 4 && -1 < uh.indexOf(l)) {
        for (; u !== null; ) {
          var n = Aa(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var c = la(n.pendingLanes);
                  if (c !== 0) {
                    var i = n;
                    for (i.pendingLanes |= 2, i.entangledLanes |= 2; c; ) {
                      var o = 1 << 31 - st(c);
                      i.entanglements[1] |= o, c &= ~o;
                    }
                    te(n), (nl & 6) === 0 && (Tc = rt() + 500, Iu(0));
                  }
                }
                break;
              case 31:
              case 13:
                i = na(n, 2), i !== null && nt(i, n, 2), pc(), bo(n, 2);
            }
          if (n = zo(a), n === null && to(
            l,
            t,
            a,
            Bc,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        to(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function zo(l) {
    return l = ni(l), No(l);
  }
  var Bc = null;
  function No(l) {
    if (Bc = null, l = ta(l), l !== null) {
      var t = p(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = ol(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = bl(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Bc = l, null;
  }
  function Ws(l) {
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
        switch (y1()) {
          case Yo:
            return 2;
          case Bo:
            return 8;
          case hn:
          case g1:
            return 32;
          case xo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var po = !1, Je = null, we = null, ke = null, cn = /* @__PURE__ */ new Map(), fn = /* @__PURE__ */ new Map(), $e = [], uh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Fs(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Je = null;
        break;
      case "dragenter":
      case "dragleave":
        we = null;
        break;
      case "mouseover":
      case "mouseout":
        ke = null;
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
    }, t !== null && (t = Aa(t), t !== null && ks(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function nh(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return Je = on(
          Je,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return we = on(
          we,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return ke = on(
          ke,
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
  function Is(l) {
    var t = ta(l.target);
    if (t !== null) {
      var e = p(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = ol(e), t !== null) {
            l.blockedOn = t, Lo(l.priority, function() {
              $s(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = bl(e), t !== null) {
            l.blockedOn = t, Lo(l.priority, function() {
              $s(e);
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
  function xc(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = zo(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        ui = a, e.target.dispatchEvent(a), ui = null;
      } else
        return t = Aa(e), t !== null && ks(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function Ps(l, t, e) {
    xc(l) && e.delete(t);
  }
  function ch() {
    po = !1, Je !== null && xc(Je) && (Je = null), we !== null && xc(we) && (we = null), ke !== null && xc(ke) && (ke = null), cn.forEach(Ps), fn.forEach(Ps);
  }
  function Gc(l, t) {
    l.blockedOn === t && (l.blockedOn = null, po || (po = !0, S.unstable_scheduleCallback(
      S.unstable_NormalPriority,
      ch
    )));
  }
  var Zc = null;
  function l1(l) {
    Zc !== l && (Zc = l, S.unstable_scheduleCallback(
      S.unstable_NormalPriority,
      function() {
        Zc === l && (Zc = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (No(a || e) === null)
              continue;
            break;
          }
          var n = Aa(e);
          n !== null && (l.splice(t, 3), t -= 3, af(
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
    Je !== null && Gc(Je, l), we !== null && Gc(we, l), ke !== null && Gc(ke, l), cn.forEach(t), fn.forEach(t);
    for (var e = 0; e < $e.length; e++) {
      var a = $e[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < $e.length && (e = $e[0], e.blockedOn === null); )
      Is(e), e.blockedOn === null && $e.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], c = u[lt] || null;
        if (typeof n == "function")
          c || l1(e);
        else if (c) {
          var i = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, c = n[lt] || null)
              i = c.formAction;
            else if (No(u) !== null) continue;
          } else i = c.action;
          typeof i == "function" ? e[a + 1] = i : (e.splice(a, 3), a -= 3), l1(e);
        }
      }
  }
  function t1() {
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
  function _o(l) {
    this._internalRoot = l;
  }
  jc.prototype.render = _o.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(g(409));
    var e = t.current, a = St();
    Js(e, a, l, t, null, null);
  }, jc.prototype.unmount = _o.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Js(l.current, 2, null, l, null, null), pc(), t[Oa] = null;
    }
  };
  function jc(l) {
    this._internalRoot = l;
  }
  jc.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Vo();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < $e.length && t !== 0 && t < $e[e].priority; e++) ;
      $e.splice(e, 0, l), e === 0 && Is(l);
    }
  };
  var e1 = R.version;
  if (e1 !== "19.3.1")
    throw Error(
      g(
        527,
        e1,
        "19.3.1"
      )
    );
  X.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(g(188)) : (l = Object.keys(l).join(","), Error(g(268, l)));
    return l = Cl(t), l = l !== null ? x(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var ih = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: D,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Xc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Xc.isDisabled && Xc.supportsFiber)
      try {
        yu = Xc.inject(
          ih
        ), mt = Xc;
      } catch {
      }
  }
  return rn.createRoot = function(l, t) {
    if (!_l(l)) throw Error(g(299));
    var e = !1, a = "", u = Km, n = Jm, c = wm;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = Ls(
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
      t1
    ), l[Oa] = t.current, lo(l), new _o(t);
  }, rn.hydrateRoot = function(l, t, e) {
    if (!_l(l)) throw Error(g(299));
    var a = !1, u = "", n = Km, c = Jm, i = wm, o = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (c = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError), e.formState !== void 0 && (o = e.formState)), t = Ls(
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
      i,
      t1
    ), t.context = Ks(null), e = t.current, a = St(), a = Ic(a), u = Re(a), u.callback = null, qe(e, u, a), e = a, t.current.lanes = e, Eu(t, e), te(t), l[Oa] = t.current, lo(l), new jc(t);
  }, rn.version = "19.3.1", rn;
}
var r1;
function yh() {
  if (r1) return Ao.exports;
  r1 = 1;
  function S() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(S);
      } catch (R) {
        console.error(R);
      }
  }
  return S(), Ao.exports = hh(), Ao.exports;
}
var gh = yh();
const K = JSON.parse(document.getElementById("landing-data").textContent), Na = K.language === "fa" ? "fa" : "en", j = {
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
Na === "en" ? j.title = ["From your cart.", "To your door."] : j.title = ["از سبد خرید.", "تا درِ خانه."];
const be = new Intl.NumberFormat(Na === "fa" ? "fa-IR" : "en-US"), Eh = new Intl.NumberFormat(Na === "fa" ? "fa-IR" : "en-US", { style: "currency", currency: "USD" });
function Zl({ kind: S = "arrow", size: R = 20 }) {
  const q = { arrow: "M5 12h14m-6-6 6 6-6 6", diagonal: "M6 18 18 6M6 6h12v12", bag: "M5 7h14l1 14H4L5 7Zm3 0V5a4 4 0 0 1 8 0v2", menu: "M4 8h16M4 16h16", close: "m6 6 12 12M6 18 18 6", search: "m16 16 5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0", chevron: "m7 10 5 5 5-5", user: "M20 21v-2a7 7 0 0 0-14 0v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0", globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18Z", shop: "M3 10h18M5 10v11h14V10M3 10l2-7h14l2 7M9 21v-7h6v7", grid: "M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z", spark: "m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z", contact: "M4 4h16v12H8l-4 4V4ZM8 8h8M8 12h5", box: "m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5M12 12v10M7 4l9 5", truck: "M2 5h12v12H2V5ZM14 9h4l4 4v4h-8M8 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z", home: "m3 10 9-8 9 8M5 9v13h14V9M9 22v-8h6v8", play: "m8 4 12 8-12 8V4Z", pause: "M8 4v16M16 4v16", back: "M19 12H5m6-6-6 6 6 6" };
  return /* @__PURE__ */ f.createElement("svg", { width: R, height: R, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ f.createElement("path", { d: q[S] || q.grid }));
}
function Sh({ product: S, ...R }) {
  const [q, g] = Se.useState(!1);
  return q || S.image === K.fallbackImage ? /* @__PURE__ */ f.createElement("div", { className: "image-placeholder", role: "img", "aria-label": S.name }, /* @__PURE__ */ f.createElement(Zl, { kind: "bag", size: 56 })) : /* @__PURE__ */ f.createElement("img", { ...R, src: S.image, alt: S.name, onError: () => g(!0) });
}
function Qc(S = {}) {
  const R = new URLSearchParams(), q = { q: K.query || "", ...K.filters || { category: K.selectedCategory || "" }, sort: K.sort || "latest", ...S };
  for (const [g, _l] of Object.entries(q)) for (const p of Array.isArray(_l) ? _l : [_l]) p !== "" && p != null && R.append(g, String(p));
  return `${K.shopUrl}?${R}`;
}
function bh({ product: S }) {
  return /* @__PURE__ */ f.createElement("article", { className: "catalog-card group" }, /* @__PURE__ */ f.createElement("a", { className: "product-media", href: S.url }, /* @__PURE__ */ f.createElement("span", null, S.category), /* @__PURE__ */ f.createElement(Sh, { product: S, loading: "lazy" })), /* @__PURE__ */ f.createElement("div", { className: "product-card-copy" }, /* @__PURE__ */ f.createElement("a", { href: S.url }, /* @__PURE__ */ f.createElement("h3", null, S.name)), /* @__PURE__ */ f.createElement("small", null, S.category), /* @__PURE__ */ f.createElement("div", { className: "product-bottom" }, /* @__PURE__ */ f.createElement("strong", { dir: "ltr" }, Eh.format(Number(S.price))), /* @__PURE__ */ f.createElement("form", { method: "post", action: S.addUrl }, /* @__PURE__ */ f.createElement("input", { type: "hidden", name: "csrfmiddlewaretoken", value: K.csrfToken }), /* @__PURE__ */ f.createElement("input", { type: "hidden", name: "quantity", value: "1" }), /* @__PURE__ */ f.createElement("button", { type: "submit", className: "add-button", "aria-label": `${j.add}: ${S.name}`, title: j.add }, /* @__PURE__ */ f.createElement(Zl, { kind: "bag", size: 17 }), /* @__PURE__ */ f.createElement("span", { className: "product-add-label" }, j.add))))));
}
function Co({ x: S = 0, y: R = 0, scale: q = 1 }) {
  return /* @__PURE__ */ f.createElement("g", { transform: `translate(${S} ${R}) scale(${q})` }, /* @__PURE__ */ f.createElement("path", { d: "m0 36 85-40 90 40-86 44Z", fill: "url(#box-top)" }), /* @__PURE__ */ f.createElement("path", { d: "M0 36v102l89 44V80Z", fill: "url(#box-front)" }), /* @__PURE__ */ f.createElement("path", { d: "m89 80 86-44v102l-86 44Z", fill: "#d88338" }), /* @__PURE__ */ f.createElement("path", { d: "m64 6 26-12 24 12-88 43v30L0 66V49Z", fill: "#ffd7a5", opacity: ".9" }), /* @__PURE__ */ f.createElement("path", { d: "m89 80 27-14v102l-27 14Z", fill: "#f9c387" }), /* @__PURE__ */ f.createElement("rect", { x: "18", y: "82", width: "44", height: "36", rx: "4", fill: "#fff5df", transform: "skewY(26)" }), /* @__PURE__ */ f.createElement("path", { d: "M30 103v-12h18v12M34 91v-5a5 5 0 0 1 10 0v5", stroke: "#b96c2e", strokeWidth: "3", fill: "none", transform: "skewY(26)" }));
}
function Th() {
  return /* @__PURE__ */ f.createElement("g", null, /* @__PURE__ */ f.createElement("path", { d: "M-74 13v-35a74 74 0 0 1 148 0v35", stroke: "#fb9e4c", strokeWidth: "23", fill: "none" }), /* @__PURE__ */ f.createElement("path", { d: "M-74 0v-22a74 74 0 0 1 148 0V0", stroke: "#ffd1a0", strokeWidth: "5", fill: "none" }), /* @__PURE__ */ f.createElement("rect", { x: "-97", y: "0", width: "44", height: "80", rx: "19", fill: "url(#orange)" }), /* @__PURE__ */ f.createElement("rect", { x: "53", y: "0", width: "44", height: "80", rx: "19", fill: "url(#orange)" }), /* @__PURE__ */ f.createElement("rect", { x: "-57", y: "7", width: "15", height: "68", rx: "7", fill: "#33333a" }), /* @__PURE__ */ f.createElement("rect", { x: "42", y: "7", width: "15", height: "68", rx: "7", fill: "#33333a" }));
}
function zh({ step: S, progress: R }) {
  const q = R * 4 % 1;
  return /* @__PURE__ */ f.createElement("svg", { className: "journey-art", viewBox: "0 0 900 490", fill: "none", "aria-hidden": "true", style: { "--travel": q } }, /* @__PURE__ */ f.createElement("defs", null, /* @__PURE__ */ f.createElement("linearGradient", { id: "orange", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ f.createElement("stop", { stopColor: "#ffd3a2" }), /* @__PURE__ */ f.createElement("stop", { offset: ".45", stopColor: "#ff9b45" }), /* @__PURE__ */ f.createElement("stop", { offset: "1", stopColor: "#d9661f" })), /* @__PURE__ */ f.createElement("linearGradient", { id: "screen", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ f.createElement("stop", { stopColor: "#30303a" }), /* @__PURE__ */ f.createElement("stop", { offset: "1", stopColor: "#111117" })), /* @__PURE__ */ f.createElement("linearGradient", { id: "box-top" }, /* @__PURE__ */ f.createElement("stop", { stopColor: "#ffcf94" }), /* @__PURE__ */ f.createElement("stop", { offset: "1", stopColor: "#edaa61" })), /* @__PURE__ */ f.createElement("linearGradient", { id: "box-front", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ f.createElement("stop", { stopColor: "#efb271" }), /* @__PURE__ */ f.createElement("stop", { offset: "1", stopColor: "#d9883a" })), /* @__PURE__ */ f.createElement("radialGradient", { id: "ground" }, /* @__PURE__ */ f.createElement("stop", { stopColor: "#ff8c3930" }), /* @__PURE__ */ f.createElement("stop", { offset: "1", stopColor: "#ff8c3900" })), /* @__PURE__ */ f.createElement("filter", { id: "shadow" }, /* @__PURE__ */ f.createElement("feDropShadow", { dx: "0", dy: "16", stdDeviation: "16", floodOpacity: ".25" }))), /* @__PURE__ */ f.createElement("ellipse", { cx: "450", cy: "416", rx: "355", ry: "60", fill: "url(#ground)" }), /* @__PURE__ */ f.createElement("path", { d: "M80 420h740", stroke: "#ffffff0a" }), /* @__PURE__ */ f.createElement("g", { className: `story-scene ${S === 0 ? "scene-active" : ""}` }, /* @__PURE__ */ f.createElement("circle", { cx: "465", cy: "230", r: "174", stroke: "#ffac5d10" }), /* @__PURE__ */ f.createElement("circle", { cx: "465", cy: "230", r: "204", stroke: "#ffac5d08" }), /* @__PURE__ */ f.createElement("g", { filter: "url(#shadow)" }, /* @__PURE__ */ f.createElement("path", { d: "M211 119a18 18 0 0 1 18-18h432a18 18 0 0 1 18 18v266H211Z", fill: "#45454d" }), /* @__PURE__ */ f.createElement("path", { d: "M225 123h440v247H225Z", fill: "url(#screen)" }), /* @__PURE__ */ f.createElement("path", { d: "M170 385h550l-33 25H206Z", fill: "#66656b" }), /* @__PURE__ */ f.createElement("path", { d: "M385 385h120l-10 8H394Z", fill: "#29292e" })), /* @__PURE__ */ f.createElement("rect", { x: "245", y: "142", width: "93", height: "9", rx: "4", fill: "#eeeeef" }), /* @__PURE__ */ f.createElement("rect", { x: "570", y: "142", width: "70", height: "7", rx: "3", fill: "#595961" }), /* @__PURE__ */ f.createElement("rect", { x: "245", y: "173", width: "220", height: "176", rx: "16", fill: "#fce9d8" }), /* @__PURE__ */ f.createElement("g", { transform: "translate(355 248) scale(.66)" }, /* @__PURE__ */ f.createElement(Th, null)), /* @__PURE__ */ f.createElement("rect", { x: "492", y: "187", width: "125", height: "10", rx: "5", fill: "#eeeef0" }), /* @__PURE__ */ f.createElement("rect", { x: "492", y: "211", width: "103", height: "6", rx: "3", fill: "#73737d" }), /* @__PURE__ */ f.createElement("rect", { x: "492", y: "225", width: "120", height: "6", rx: "3", fill: "#55555e" }), /* @__PURE__ */ f.createElement("rect", { x: "492", y: "258", width: "68", height: "13", rx: "4", fill: "#ffb56b" }), /* @__PURE__ */ f.createElement("rect", { x: "492", y: "295", width: "145", height: "37", rx: "18", fill: "url(#orange)" }), /* @__PURE__ */ f.createElement("path", { d: "M516 307h11l2 12h-15l2-12Zm2 0v-2a4 4 0 0 1 8 0v2", stroke: "#3e2110", strokeWidth: "1.8" }), /* @__PURE__ */ f.createElement("path", { className: "illustrated-cursor", d: "m607 315 6 33 9-12 14-3Z", fill: "#fff", stroke: "#111", strokeWidth: "2" }), /* @__PURE__ */ f.createElement("g", { className: "floating-chip", transform: "translate(680 219)" }, /* @__PURE__ */ f.createElement("rect", { width: "92", height: "92", rx: "27", fill: "#24242d", stroke: "#4e4438" }), /* @__PURE__ */ f.createElement("path", { d: "M28 36h37l-4 27H31l-3-27ZM36 36v-5a10 10 0 0 1 20 0v5", stroke: "#ffb374", strokeWidth: "3" }), /* @__PURE__ */ f.createElement("circle", { cx: "75", cy: "12", r: "15", fill: "#ffad61" }), /* @__PURE__ */ f.createElement("path", { d: "m69 12 4 4 7-8", stroke: "#352014", strokeWidth: "2" })), /* @__PURE__ */ f.createElement("circle", { cx: "180", cy: "238", r: "7", fill: "#ffad61" }), /* @__PURE__ */ f.createElement("circle", { cx: "735", cy: "128", r: "4", fill: "#fff", opacity: ".5" })), /* @__PURE__ */ f.createElement("g", { className: `story-scene ${S === 1 ? "scene-active" : ""}` }, /* @__PURE__ */ f.createElement("path", { d: "M165 392h560", stroke: "#52505a", strokeWidth: "8", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "M220 400v45M670 400v45", stroke: "#35343d", strokeWidth: "10" }), /* @__PURE__ */ f.createElement("g", { className: "packing-parcel", filter: "url(#shadow)" }, /* @__PURE__ */ f.createElement(Co, { x: 327, y: 150, scale: 1.35 })), /* @__PURE__ */ f.createElement("path", { className: "packing-hand", d: "m213 136 87 14 60 48-21 29-70-33-68-5", stroke: "#edb78c", strokeWidth: "30", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "m690 174-65-5-60 34", stroke: "#e4aa80", strokeWidth: "30", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "m712 170-27 60-47-14 28-60Z", fill: "#ffb369" }), /* @__PURE__ */ f.createElement("path", { d: "M412 120h85", stroke: "#ffd4a7", strokeWidth: "20", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("circle", { cx: "620", cy: "114", r: "34", fill: "#24242e", stroke: "#65503a" }), /* @__PURE__ */ f.createElement("path", { d: "m605 114 11 11 20-24", stroke: "#ffb474", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "M214 302h65M219 319h43", stroke: "#62616b", strokeWidth: "5", strokeLinecap: "round" })), /* @__PURE__ */ f.createElement("g", { className: `story-scene ${S === 2 ? "scene-active" : ""}` }, /* @__PURE__ */ f.createElement("path", { d: "M120 386h660", stroke: "#44414b", strokeWidth: "4" }), /* @__PURE__ */ f.createElement("path", { className: "road-dashes", d: "M120 427h110m70 0h100m70 0h100m70 0h110", stroke: "#8c7565", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "M170 355V188m0 8-45 70h90Z", fill: "#25252e", stroke: "#36353f", strokeWidth: "5" }), /* @__PURE__ */ f.createElement("path", { d: "M748 351V155m0 8-50 96h100Z", fill: "#25252e", stroke: "#36353f", strokeWidth: "5" }), /* @__PURE__ */ f.createElement("g", { className: "delivery-van", filter: "url(#shadow)" }, /* @__PURE__ */ f.createElement("path", { d: "M255 176q0-20 20-20h260v206H255Z", fill: "url(#orange)" }), /* @__PURE__ */ f.createElement("path", { d: "M535 213h74l65 71v78H535Z", fill: "#f6a252" }), /* @__PURE__ */ f.createElement("path", { d: "M554 229h47l44 52h-91Z", fill: "#252832" }), /* @__PURE__ */ f.createElement("path", { d: "M255 327h419v35H255Z", fill: "#cf6a2a" }), /* @__PURE__ */ f.createElement("rect", { x: "570", y: "300", width: "27", height: "7", rx: "3", fill: "#7b431f" }), /* @__PURE__ */ f.createElement("rect", { x: "658", y: "303", width: "16", height: "14", rx: "4", fill: "#ffe6bd" }), /* @__PURE__ */ f.createElement("circle", { cx: "332", cy: "361", r: "37", fill: "#15151c" }), /* @__PURE__ */ f.createElement("circle", { cx: "332", cy: "361", r: "20", fill: "#6b6970" }), /* @__PURE__ */ f.createElement("circle", { cx: "332", cy: "361", r: "9", fill: "#b2a9a1" }), /* @__PURE__ */ f.createElement("circle", { cx: "605", cy: "361", r: "37", fill: "#15151c" }), /* @__PURE__ */ f.createElement("circle", { cx: "605", cy: "361", r: "20", fill: "#6b6970" }), /* @__PURE__ */ f.createElement("circle", { cx: "605", cy: "361", r: "9", fill: "#b2a9a1" }), /* @__PURE__ */ f.createElement("g", { transform: "translate(363 212) scale(.42)" }, /* @__PURE__ */ f.createElement(Co, null)), /* @__PURE__ */ f.createElement("path", { d: "M286 290h59M286 306h42", stroke: "#ffe1bc", strokeWidth: "7", strokeLinecap: "round" })), /* @__PURE__ */ f.createElement("path", { className: "speed-lines", d: "M190 237h43M164 266h68M197 297h36", stroke: "#f5b475", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("circle", { cx: "668", cy: "113", r: "21", stroke: "#ffb16a", strokeWidth: "2" }), /* @__PURE__ */ f.createElement("path", { d: "M668 100v13l8 5", stroke: "#ffb16a", strokeWidth: "2", strokeLinecap: "round" })), /* @__PURE__ */ f.createElement("g", { className: `story-scene ${S === 3 ? "scene-active" : ""}` }, /* @__PURE__ */ f.createElement("path", { d: "m425 169 149-111 151 111v245H425Z", fill: "#24242e" }), /* @__PURE__ */ f.createElement("path", { d: "m397 174 177-135 180 135", stroke: "#46434d", strokeWidth: "13", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ f.createElement("rect", { x: "557", y: "220", width: "103", height: "194", rx: "9", fill: "#ffd2a1" }), /* @__PURE__ */ f.createElement("rect", { x: "575", y: "240", width: "68", height: "143", rx: "4", fill: "#e8ab70" }), /* @__PURE__ */ f.createElement("circle", { cx: "636", cy: "313", r: "4", fill: "#654121" }), /* @__PURE__ */ f.createElement("rect", { x: "457", y: "207", width: "62", height: "75", rx: "7", fill: "#ffb86a" }), /* @__PURE__ */ f.createElement("path", { d: "M488 208v74m-30-38h61", stroke: "#3e3740", strokeWidth: "6" }), /* @__PURE__ */ f.createElement("path", { d: "M420 414h324", stroke: "#6e5b50", strokeWidth: "9", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("ellipse", { cx: "381", cy: "423", rx: "93", ry: "14", fill: "#0004" }), /* @__PURE__ */ f.createElement("g", { className: "happy-person" }, /* @__PURE__ */ f.createElement("path", { d: "m351 331-9 79m53-79 13 79", stroke: "#707586", strokeWidth: "24", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "M333 413h25m43 0h27", stroke: "#ded2c2", strokeWidth: "12", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "M338 245q38-28 75 0l9 90h-94Z", fill: "url(#orange)" }), /* @__PURE__ */ f.createElement("rect", { x: "364", y: "220", width: "22", height: "29", rx: "9", fill: "#e8ad82" }), /* @__PURE__ */ f.createElement("ellipse", { cx: "375", cy: "195", rx: "34", ry: "43", fill: "#efbc95" }), /* @__PURE__ */ f.createElement("path", { d: "M340 194q-11-64 42-54 45-3 30 64l-14-29q-17 13-48 2Z", fill: "#49382f" }), /* @__PURE__ */ f.createElement("path", { d: "m359 195 6-2m19 0 6 2", stroke: "#4a3027", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "M365 210q12 13 23-2", stroke: "#884528", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { className: "happy-arm", d: "m339 258-35 31-28-44", stroke: "#e9b187", strokeWidth: "16", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "m412 256 25 38-27 22", stroke: "#e9b187", strokeWidth: "16", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("g", { transform: "translate(351 266) scale(.43)" }, /* @__PURE__ */ f.createElement(Co, null))), /* @__PURE__ */ f.createElement("g", { className: "confetti" }, /* @__PURE__ */ f.createElement("path", { d: "m277 146 10 12m170-37-8 15m-153 50-14 4m167-15 11 7m-89-75 3 13", stroke: "#ffc16e", strokeWidth: "5", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "M469 217c-14-18-29 6 0 21 28-16 13-39 0-21Z", fill: "#ed9f7e" })), /* @__PURE__ */ f.createElement("path", { d: "M720 361v48m-15-35q-17-30-4-36 20 2 19 38m0 8q7-35 23-29 13 17-20 37", stroke: "#8e947d", strokeWidth: "7", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "m695 396 9 24h34l8-24Z", fill: "#b97749" })));
}
function Nh() {
  const [S, R] = Se.useState(0), [q, g] = Se.useState(!1), _l = Se.useRef(null), p = Math.min(3, Math.floor(S * 4));
  Se.useEffect(() => {
    if (!q) return;
    const bl = setInterval(() => R((ll) => Math.min(1, ll + 6e-3)), 40);
    return () => clearInterval(bl);
  }, [q]), Se.useEffect(() => {
    S >= 1 && g(!1);
  }, [S]), Se.useEffect(() => () => cancelAnimationFrame(_l.current), []);
  function ol(bl) {
    if (bl.pointerType !== "mouse" && bl.pointerType !== "pen") return;
    const ll = bl.currentTarget.getBoundingClientRect(), Cl = Math.max(0, Math.min(1, (bl.clientX - ll.left) / ll.width));
    g(!1), cancelAnimationFrame(_l.current), _l.current = requestAnimationFrame(() => R(Cl));
  }
  return /* @__PURE__ */ f.createElement("main", { id: "main", className: "journey-main" }, /* @__PURE__ */ f.createElement("div", { className: "ambient ambient-one" }), /* @__PURE__ */ f.createElement("div", { className: "ambient ambient-two" }), /* @__PURE__ */ f.createElement("div", { className: "shell" }, /* @__PURE__ */ f.createElement("div", { className: "journey-heading" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("span", { className: "eyebrow" }, /* @__PURE__ */ f.createElement("i", null), j.eyebrow), /* @__PURE__ */ f.createElement("h1", null, j.title[0], /* @__PURE__ */ f.createElement("br", null), /* @__PURE__ */ f.createElement("span", null, j.title[1]))), /* @__PURE__ */ f.createElement("div", { className: "journey-intro" }, /* @__PURE__ */ f.createElement("p", null, j.intro), /* @__PURE__ */ f.createElement("a", { className: "primary-button", href: K.shopUrl }, j.enter, /* @__PURE__ */ f.createElement(Zl, { kind: "arrow" })))), /* @__PURE__ */ f.createElement("section", { className: "journey-console", "aria-label": j.journey }, /* @__PURE__ */ f.createElement("div", { className: "console-top" }, /* @__PURE__ */ f.createElement("span", { className: "console-brand" }, "CHARSU", /* @__PURE__ */ f.createElement("span", null, " / "), "STUDIO"), /* @__PURE__ */ f.createElement("span", { className: "scene-counter" }, be.format(p + 1).padStart(2, "0"), /* @__PURE__ */ f.createElement("span", null, " / 04"))), /* @__PURE__ */ f.createElement("div", { className: "story-viewport", onPointerMove: ol, "data-step": p }, /* @__PURE__ */ f.createElement("div", { className: "scene-halo", style: { left: `${25 + S * 50}%` } }), /* @__PURE__ */ f.createElement(zh, { step: p, progress: S }), /* @__PURE__ */ f.createElement("div", { className: "scene-caption", "aria-live": "polite" }, /* @__PURE__ */ f.createElement("span", null, j.step, " ", be.format(p + 1)), /* @__PURE__ */ f.createElement("h2", null, j.steps[p]), /* @__PURE__ */ f.createElement("p", null, j.details[p])), /* @__PURE__ */ f.createElement("div", { className: "mouse-hint" }, /* @__PURE__ */ f.createElement("span", { className: "cursor-symbol" }, "↔"), /* @__PURE__ */ f.createElement("span", null, j.move))), /* @__PURE__ */ f.createElement("div", { className: "journey-controls" }, /* @__PURE__ */ f.createElement("button", { className: "play-button", "aria-label": q ? j.pause : j.play, onClick: () => {
    S >= 1 && R(0), g(!q);
  } }, /* @__PURE__ */ f.createElement(Zl, { kind: q ? "pause" : "play", size: 16 })), /* @__PURE__ */ f.createElement("label", { className: "journey-range" }, /* @__PURE__ */ f.createElement("span", { className: "sr-only" }, j.touch), /* @__PURE__ */ f.createElement("input", { type: "range", min: "0", max: "100", step: "1", value: Math.round(S * 100), "aria-label": j.journey, "aria-valuetext": j.steps[p], onChange: (bl) => {
    g(!1), R(Number(bl.target.value) / 100);
  }, style: { "--progress": `${S * 100}%` } })), /* @__PURE__ */ f.createElement("span", { className: "progress-label" }, be.format(Math.round(S * 100)), "%")), /* @__PURE__ */ f.createElement("div", { className: "journey-steps" }, j.steps.map((bl, ll) => /* @__PURE__ */ f.createElement("button", { key: bl, className: p === ll ? "is-current" : "", "aria-current": p === ll ? "step" : void 0, onClick: () => {
    g(!1), R(ll === 3 ? 1 : ll / 4 + 0.05);
  } }, /* @__PURE__ */ f.createElement("span", { className: "step-icon" }, /* @__PURE__ */ f.createElement(Zl, { kind: ["bag", "box", "truck", "home"][ll], size: 20 })), /* @__PURE__ */ f.createElement("span", null, /* @__PURE__ */ f.createElement("small", null, "0", ll + 1), bl), /* @__PURE__ */ f.createElement("span", { className: "step-dot" }))))), /* @__PURE__ */ f.createElement("div", { className: "journey-bottom" }, /* @__PURE__ */ f.createElement("p", null, j.simulation), /* @__PURE__ */ f.createElement("a", { href: K.shopUrl }, j.scroll, /* @__PURE__ */ f.createElement(Zl, { kind: "diagonal", size: 16 })))));
}
const cl = Na === "fa" ? {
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
  ratingLabel: (S) => `${be.format(S)} ستاره و بیشتر`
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
  ratingLabel: (S) => `${S} stars and up`
}, m1 = [["0-50", "$0–$50"], ["50-75", "$50–$75"], ["75-150", "$75–$150"], ["150-plus", "$150+"]], s1 = ["red", "blue", "orange", "black"];
function ph() {
  return (K.filterParams || []).map(([S, R]) => /* @__PURE__ */ f.createElement("input", { key: `${S}-${R}`, type: "hidden", name: S, value: R }));
}
function mn({ title: S, children: R }) {
  return /* @__PURE__ */ f.createElement("details", { className: "filter-section", open: !0 }, /* @__PURE__ */ f.createElement("summary", null, S, /* @__PURE__ */ f.createElement(Zl, { kind: "chevron", size: 13 })), /* @__PURE__ */ f.createElement("div", { className: "filter-section-body" }, R));
}
function _h() {
  const S = K.filters || {}, R = (p) => S[p] || [], q = [];
  K.query && q.push({ key: "q", value: K.query, label: `${cl.search}: ${K.query}` });
  for (const p of R("category")) {
    const ol = K.categories.find((bl) => String(bl.id) === p);
    ol && q.push({ key: "category", value: p, label: `${cl.category}: ${ol.name}` });
  }
  for (const p of R("price")) q.push({ key: "price", value: p, label: m1.find((ol) => ol[0] === p)?.[1] });
  for (const p of ["min_price", "max_price"])
    S[p] && q.push({ key: p, value: S[p], label: `${p === "min_price" ? cl.min : cl.max}: $${be.format(Number(S[p]))}` });
  for (const p of R("color")) q.push({ key: "color", value: p, label: `${cl.color}: ${cl.colors[s1.indexOf(p)]}` });
  S.rating && q.push({ key: "rating", value: S.rating, label: cl.ratingLabel(S.rating) }), R("shipping").length && q.push({ key: "shipping", value: "regular", label: `${cl.shipping}: ${cl.shippingNames[0]}` });
  function g(p) {
    const ol = Array.isArray(S[p.key]) ? S[p.key].filter((bl) => bl !== p.value) : "";
    return Qc({ [p.key]: ol, page: 1 });
  }
  function _l(p) {
    ["checkbox", "radio"].includes(p.target.type) && p.currentTarget.requestSubmit();
  }
  return /* @__PURE__ */ f.createElement("aside", { id: "shop-filters", className: "category-sidebar catalog-filters", "aria-label": cl.filters }, /* @__PURE__ */ f.createElement("div", { className: "filter-heading" }, /* @__PURE__ */ f.createElement("strong", null, /* @__PURE__ */ f.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", "aria-hidden": "true" }, /* @__PURE__ */ f.createElement("path", { d: "M4 6h16M4 12h16M4 18h16M8 4v4M16 10v4M10 16v4" })), cl.filters), /* @__PURE__ */ f.createElement("a", { href: K.shopUrl }, cl.clear)), q.length > 0 && /* @__PURE__ */ f.createElement("div", { className: "filter-chips", "aria-label": cl.selected }, q.map((p) => /* @__PURE__ */ f.createElement("a", { key: `${p.key}-${p.value}`, href: g(p), "aria-label": `${cl.remove}: ${p.label}` }, /* @__PURE__ */ f.createElement("span", null, p.label), /* @__PURE__ */ f.createElement(Zl, { kind: "close", size: 11 })))), /* @__PURE__ */ f.createElement("form", { className: "catalog-filter-form", action: K.shopUrl, method: "get", onChange: _l }, /* @__PURE__ */ f.createElement("input", { type: "hidden", name: "q", value: K.query || "" }), /* @__PURE__ */ f.createElement("input", { type: "hidden", name: "sort", value: K.sort || "latest" }), /* @__PURE__ */ f.createElement(mn, { title: cl.category }, K.categories.map((p) => /* @__PURE__ */ f.createElement("label", { className: "filter-check", key: p.id }, /* @__PURE__ */ f.createElement("input", { type: "checkbox", name: "category", value: p.id, defaultChecked: R("category").includes(String(p.id)) }), /* @__PURE__ */ f.createElement("span", null, p.name))), !K.categories.length && /* @__PURE__ */ f.createElement("span", { className: "filter-muted" }, j.all)), /* @__PURE__ */ f.createElement(mn, { title: cl.price }, m1.map(([p, ol]) => /* @__PURE__ */ f.createElement("label", { className: "filter-check", key: p }, /* @__PURE__ */ f.createElement("input", { type: "checkbox", name: "price", value: p, defaultChecked: R("price").includes(p) }), /* @__PURE__ */ f.createElement("span", { dir: "ltr" }, ol))), /* @__PURE__ */ f.createElement("div", { className: "filter-price-range" }, /* @__PURE__ */ f.createElement("label", null, /* @__PURE__ */ f.createElement("input", { type: "number", name: "min_price", min: "0", max: "99999999.99", step: "0.01", defaultValue: S.min_price || "", placeholder: "0", "aria-label": `${cl.price}: ${cl.min}` }), /* @__PURE__ */ f.createElement("span", null, cl.min)), /* @__PURE__ */ f.createElement("span", { "aria-hidden": "true" }, "–"), /* @__PURE__ */ f.createElement("label", null, /* @__PURE__ */ f.createElement("input", { type: "number", name: "max_price", min: "0", max: "99999999.99", step: "0.01", defaultValue: S.max_price || "", placeholder: "0", "aria-label": `${cl.price}: ${cl.max}` }), /* @__PURE__ */ f.createElement("span", null, cl.max)), /* @__PURE__ */ f.createElement("button", { type: "submit", className: "filter-price-apply", "aria-label": cl.apply, title: cl.apply }, /* @__PURE__ */ f.createElement(Zl, { kind: "arrow", size: 13 })))), /* @__PURE__ */ f.createElement(mn, { title: cl.color }, /* @__PURE__ */ f.createElement("div", { className: "filter-colors" }, s1.map((p, ol) => /* @__PURE__ */ f.createElement("label", { key: p, className: `filter-color filter-color-${p}` }, /* @__PURE__ */ f.createElement("input", { type: "checkbox", name: "color", value: p, defaultChecked: R("color").includes(p) }), /* @__PURE__ */ f.createElement("span", null, /* @__PURE__ */ f.createElement("i", { "aria-hidden": "true" }), cl.colors[ol]))))), /* @__PURE__ */ f.createElement(mn, { title: cl.rating }, /* @__PURE__ */ f.createElement("div", { className: "filter-ratings" }, [5, 4, 3, 2, 1].map((p) => /* @__PURE__ */ f.createElement("label", { className: "filter-rating", key: p }, /* @__PURE__ */ f.createElement("input", { type: "checkbox", name: "rating", value: p, checked: S.rating === String(p), "aria-label": cl.ratingLabel(p), onChange: (ol) => {
    ol.stopPropagation(), window.location.assign(Qc({ rating: S.rating === String(p) ? "" : String(p), page: 1 }));
  } }), /* @__PURE__ */ f.createElement("span", { dir: "ltr" }, p < 5 ? "≥" : "", be.format(p), /* @__PURE__ */ f.createElement("i", { "aria-hidden": "true" }, "★")))))), /* @__PURE__ */ f.createElement(mn, { title: cl.shipping }, ["regular", "economic", "next-day", "instant"].map((p, ol) => /* @__PURE__ */ f.createElement("label", { className: "filter-check", key: p, title: ol ? cl.unavailable : void 0 }, /* @__PURE__ */ f.createElement("input", { type: "checkbox", name: "shipping", value: p, defaultChecked: R("shipping").includes(p), disabled: ol > 0 }), /* @__PURE__ */ f.createElement("span", null, cl.shippingNames[ol]))))));
}
function Oh() {
  const S = Na === "fa" ? { products: "محصولات", newest: "جدیدترین", ratings: "امتیاز", low: "ارزان‌ترین", high: "گران‌ترین" } : { products: "Products", newest: "Newest", ratings: "Ratings", low: "Price ↑", high: "Price ↓" };
  return /* @__PURE__ */ f.createElement("main", { id: "main", className: "shop-layout shell shop-streamlined shop-dashboard" }, /* @__PURE__ */ f.createElement("nav", { className: "shop-icon-rail", "aria-label": j.menu }, /* @__PURE__ */ f.createElement("a", { href: K.homeUrl, title: j.home, "aria-label": j.home }, /* @__PURE__ */ f.createElement(Zl, { kind: "home" })), /* @__PURE__ */ f.createElement("a", { href: K.shopUrl, className: "active", title: j.shop, "aria-label": j.shop, "aria-current": "page" }, /* @__PURE__ */ f.createElement(Zl, { kind: "shop" })), /* @__PURE__ */ f.createElement("a", { href: "#shop-filters", title: j.categories, "aria-label": j.categories }, /* @__PURE__ */ f.createElement(Zl, { kind: "grid" })), /* @__PURE__ */ f.createElement("a", { href: K.cartUrl, title: j.bag, "aria-label": j.bag }, /* @__PURE__ */ f.createElement(Zl, { kind: "bag" })), /* @__PURE__ */ f.createElement("a", { href: K.contactUrl, title: j.contact, "aria-label": j.contact }, /* @__PURE__ */ f.createElement(Zl, { kind: "contact" }))), /* @__PURE__ */ f.createElement(_h, null), /* @__PURE__ */ f.createElement("div", { className: "shop-content" }, /* @__PURE__ */ f.createElement("section", { className: "catalog-section", id: "catalog", "aria-label": j.recommendations }, /* @__PURE__ */ f.createElement("div", { className: "catalog-heading shop-results-toolbar" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("h1", { id: "shop-title" }, S.products), /* @__PURE__ */ f.createElement("span", { className: "shop-result-count", "aria-live": "polite" }, be.format(K.totalProducts), " ", j.results)), /* @__PURE__ */ f.createElement("form", { action: K.shopUrl, method: "get", className: "sort-form catalog-sort" }, /* @__PURE__ */ f.createElement("input", { type: "hidden", name: "q", value: K.query }), /* @__PURE__ */ f.createElement(ph, null), /* @__PURE__ */ f.createElement("label", { htmlFor: "catalog-sort" }, j.sort, Na === "en" ? ":" : ""), /* @__PURE__ */ f.createElement("span", { className: "catalog-sort-control" }, /* @__PURE__ */ f.createElement("span", { className: "catalog-sort-star", "aria-hidden": "true" }, "★"), /* @__PURE__ */ f.createElement("select", { id: "catalog-sort", name: "sort", defaultValue: K.sort, onChange: (R) => R.currentTarget.form.requestSubmit() }, /* @__PURE__ */ f.createElement("option", { value: "latest" }, S.newest), /* @__PURE__ */ f.createElement("option", { value: "rating" }, S.ratings), /* @__PURE__ */ f.createElement("option", { value: "price" }, S.low), /* @__PURE__ */ f.createElement("option", { value: "-price" }, S.high)), /* @__PURE__ */ f.createElement(Zl, { kind: "chevron", size: 11 })))), K.products.length > 0 ? /* @__PURE__ */ f.createElement("div", { className: "catalog-grid" }, K.products.map((R) => /* @__PURE__ */ f.createElement(bh, { key: R.id, product: R }))) : /* @__PURE__ */ f.createElement("div", { className: "empty-state" }, /* @__PURE__ */ f.createElement(Zl, { kind: "search", size: 32 }), /* @__PURE__ */ f.createElement("h3", null, j.empty), /* @__PURE__ */ f.createElement("p", null, j.emptyHelp), /* @__PURE__ */ f.createElement("a", { className: "primary-button", href: K.shopUrl }, j.reset)), K.pagination.pages > 1 && /* @__PURE__ */ f.createElement("nav", { className: "pagination", "aria-label": j.page }, K.pagination.hasPrevious && /* @__PURE__ */ f.createElement("a", { href: Qc({ page: K.pagination.current - 1 }) }, /* @__PURE__ */ f.createElement(Zl, { kind: "back", size: 16 }), j.previous), /* @__PURE__ */ f.createElement("span", null, j.page, " ", be.format(K.pagination.current), " / ", be.format(K.pagination.pages)), K.pagination.hasNext && /* @__PURE__ */ f.createElement("a", { href: Qc({ page: K.pagination.current + 1 }) }, j.next, /* @__PURE__ */ f.createElement(Zl, { kind: "arrow", size: 16 }))))));
}
function Ah() {
  const S = K.page === "shop";
  return Se.useEffect(() => {
    document.title = `CHARSU / ${S ? j.shop : j.journey}`;
  }, [S]), /* @__PURE__ */ f.createElement(f.Fragment, null, S ? /* @__PURE__ */ f.createElement(Oh, null) : /* @__PURE__ */ f.createElement(Nh, null));
}
gh.createRoot(document.getElementById("landing-root")).render(/* @__PURE__ */ f.createElement(Ah, null));
