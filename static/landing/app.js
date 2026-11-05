function oy(b) {
  return b && b.__esModule && Object.prototype.hasOwnProperty.call(b, "default") ? b.default : b;
}
var Oo = { exports: {} }, Q = {};
var ad;
function ry() {
  if (ad) return Q;
  ad = 1;
  var b = /* @__PURE__ */ Symbol.for("react.transitional.element"), H = /* @__PURE__ */ Symbol.for("react.portal"), R = /* @__PURE__ */ Symbol.for("react.fragment"), h = /* @__PURE__ */ Symbol.for("react.strict_mode"), St = /* @__PURE__ */ Symbol.for("react.profiler"), N = /* @__PURE__ */ Symbol.for("react.consumer"), et = /* @__PURE__ */ Symbol.for("react.context"), ht = /* @__PURE__ */ Symbol.for("react.forward_ref"), I = /* @__PURE__ */ Symbol.for("react.suspense"), Ot = /* @__PURE__ */ Symbol.for("react.memo"), O = /* @__PURE__ */ Symbol.for("react.lazy"), S = /* @__PURE__ */ Symbol.for("react.activity"), M = /* @__PURE__ */ Symbol.for("react.view_transition"), tt = Symbol.iterator;
  function Nt(s) {
    return s === null || typeof s != "object" ? null : (s = tt && s[tt] || s["@@iterator"], typeof s == "function" ? s : null);
  }
  var Yt = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, vt = Object.assign, It = {};
  function tl(s, z, Y) {
    this.props = s, this.context = z, this.refs = It, this.updater = Y || Yt;
  }
  tl.prototype.isReactComponent = {}, tl.prototype.setState = function(s, z) {
    if (typeof s != "object" && typeof s != "function" && s != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, s, z, "setState");
  }, tl.prototype.forceUpdate = function(s) {
    this.updater.enqueueForceUpdate(this, s, "forceUpdate");
  };
  function nl() {
  }
  nl.prototype = tl.prototype;
  function Ct(s, z, Y) {
    this.props = s, this.context = z, this.refs = It, this.updater = Y || Yt;
  }
  var xt = Ct.prototype = new nl();
  xt.constructor = Ct, vt(xt, tl.prototype), xt.isPureReactComponent = !0;
  var ml = Array.isArray;
  function w() {
  }
  var nt = { H: null, A: null, T: null, S: null }, Vl = Object.prototype.hasOwnProperty;
  function _l(s, z, Y) {
    var B = Y.ref;
    return {
      $$typeof: b,
      type: s,
      key: z,
      ref: B !== void 0 ? B : null,
      props: Y
    };
  }
  function Ol(s, z) {
    return _l(s.type, z, s.props);
  }
  function dl(s) {
    return typeof s == "object" && s !== null && s.$$typeof === b;
  }
  function pe(s) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + s.replace(/[=:]/g, function(Y) {
      return z[Y];
    });
  }
  var Ie = /\/+/g;
  function Gt(s, z) {
    return typeof s == "object" && s !== null && s.key != null ? pe("" + s.key) : z.toString(36);
  }
  function A(s) {
    switch (s.status) {
      case "fulfilled":
        return s.value;
      case "rejected":
        throw s.reason;
      default:
        switch (typeof s.status == "string" ? s.then(w, w) : (s.status = "pending", s.then(
          function(z) {
            s.status === "pending" && (s.status = "fulfilled", s.value = z);
          },
          function(z) {
            s.status === "pending" && (s.status = "rejected", s.reason = z);
          }
        )), s.status) {
          case "fulfilled":
            return s.value;
          case "rejected":
            throw s.reason;
        }
    }
    throw s;
  }
  function G(s, z, Y, B, lt) {
    var at = typeof s;
    (at === "undefined" || at === "boolean") && (s = null);
    var ct = !1;
    if (s === null) ct = !0;
    else
      switch (at) {
        case "bigint":
        case "string":
        case "number":
          ct = !0;
          break;
        case "object":
          switch (s.$$typeof) {
            case b:
            case H:
              ct = !0;
              break;
            case O:
              return ct = s._init, G(
                ct(s._payload),
                z,
                Y,
                B,
                lt
              );
          }
      }
    if (ct)
      return lt = lt(s), ct = B === "" ? "." + Gt(s, 0) : B, ml(lt) ? (Y = "", ct != null && (Y = ct.replace(Ie, "$&/") + "/"), G(lt, z, Y, "", function(ue) {
        return ue;
      })) : lt != null && (dl(lt) && (lt = Ol(
        lt,
        Y + (lt.key == null || s && s.key === lt.key ? "" : ("" + lt.key).replace(
          Ie,
          "$&/"
        ) + "/") + ct
      )), z.push(lt)), 1;
    ct = 0;
    var U = B === "" ? "." : B + ":";
    if (ml(s))
      for (var X = 0; X < s.length; X++)
        B = s[X], at = U + Gt(B, X), ct += G(
          B,
          z,
          Y,
          at,
          lt
        );
    else if (X = Nt(s), typeof X == "function")
      for (s = X.call(s), X = 0; !(B = s.next()).done; )
        B = B.value, at = U + Gt(B, X++), ct += G(
          B,
          z,
          Y,
          at,
          lt
        );
    else if (at === "object") {
      if (typeof s.then == "function")
        return G(
          A(s),
          z,
          Y,
          B,
          lt
        );
      throw z = String(s), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(s).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ct;
  }
  function Z(s, z, Y) {
    if (s == null) return s;
    var B = [], lt = 0;
    return G(s, B, "", "", function(at) {
      return z.call(Y, at, lt++);
    }), B;
  }
  function gt(s) {
    if (s._status === -1) {
      var z = s._result, Y = z();
      Y.then(
        function(B) {
          (s._status === 0 || s._status === -1) && (s._status = 1, s._result = B, Y.status === void 0 && (Y.status = "fulfilled", Y.value = B));
        },
        function(B) {
          (s._status === 0 || s._status === -1) && (s._status = 2, s._result = B, Y.status === void 0 && (Y.status = "rejected", Y.reason = B));
        }
      ), s._status === -1 && (s._status = 0, s._result = Y);
    }
    if (s._status === 1) return s._result.default;
    throw s._result;
  }
  var ot = typeof reportError == "function" ? reportError : function(s) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof s == "object" && s !== null && typeof s.message == "string" ? String(s.message) : String(s),
        error: s
      });
      if (!window.dispatchEvent(z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", s);
      return;
    }
    console.error(s);
  };
  function Bl(s) {
    var z = nt.T, Y = {};
    Y.types = z !== null ? z.types : null, nt.T = Y;
    try {
      var B = s(), lt = nt.S;
      lt !== null && lt(Y, B), typeof B == "object" && B !== null && typeof B.then == "function" && B.then(w, ot);
    } catch (at) {
      ot(at);
    } finally {
      z !== null && Y.types !== null && (z.types = Y.types), nt.T = z;
    }
  }
  function ae(s) {
    var z = nt.T;
    if (z !== null) {
      var Y = z.types;
      Y === null ? z.types = [s] : Y.indexOf(s) === -1 && Y.push(s);
    } else Bl(ae.bind(null, s));
  }
  var Pe = {
    map: Z,
    forEach: function(s, z, Y) {
      Z(
        s,
        function() {
          z.apply(this, arguments);
        },
        Y
      );
    },
    count: function(s) {
      var z = 0;
      return Z(s, function() {
        z++;
      }), z;
    },
    toArray: function(s) {
      return Z(s, function(z) {
        return z;
      }) || [];
    },
    only: function(s) {
      if (!dl(s))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return s;
    }
  };
  return Q.Activity = S, Q.Children = Pe, Q.Component = tl, Q.Fragment = R, Q.Profiler = St, Q.PureComponent = Ct, Q.StrictMode = h, Q.Suspense = I, Q.ViewTransition = M, Q.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = nt, Q.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(s) {
      return nt.H.useMemoCache(s);
    }
  }, Q.addTransitionType = ae, Q.cache = function(s) {
    return function() {
      return s.apply(null, arguments);
    };
  }, Q.cacheSignal = function() {
    return null;
  }, Q.cloneElement = function(s, z, Y) {
    if (s == null)
      throw Error(
        "The argument must be a React element, but you passed " + s + "."
      );
    var B = vt({}, s.props), lt = s.key;
    if (z != null)
      for (at in z.key !== void 0 && (lt = "" + z.key), z)
        !Vl.call(z, at) || at === "key" || at === "__self" || at === "__source" || at === "ref" && z.ref === void 0 || (B[at] = z[at]);
    var at = arguments.length - 2;
    if (at === 1) B.children = Y;
    else if (1 < at) {
      for (var ct = Array(at), U = 0; U < at; U++)
        ct[U] = arguments[U + 2];
      B.children = ct;
    }
    return _l(s.type, lt, B);
  }, Q.createContext = function(s) {
    return s = {
      $$typeof: et,
      _currentValue: s,
      _currentValue2: s,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, s.Provider = s, s.Consumer = {
      $$typeof: N,
      _context: s
    }, s;
  }, Q.createElement = function(s, z, Y) {
    var B, lt = {}, at = null;
    if (z != null)
      for (B in z.key !== void 0 && (at = "" + z.key), z)
        Vl.call(z, B) && B !== "key" && B !== "__self" && B !== "__source" && (lt[B] = z[B]);
    var ct = arguments.length - 2;
    if (ct === 1) lt.children = Y;
    else if (1 < ct) {
      for (var U = Array(ct), X = 0; X < ct; X++)
        U[X] = arguments[X + 2];
      lt.children = U;
    }
    if (s && s.defaultProps)
      for (B in ct = s.defaultProps, ct)
        lt[B] === void 0 && (lt[B] = ct[B]);
    return _l(s, at, lt);
  }, Q.createRef = function() {
    return { current: null };
  }, Q.forwardRef = function(s) {
    return { $$typeof: ht, render: s };
  }, Q.isValidElement = dl, Q.lazy = function(s) {
    return {
      $$typeof: O,
      _payload: { _status: -1, _result: s },
      _init: gt
    };
  }, Q.memo = function(s, z) {
    return {
      $$typeof: Ot,
      type: s,
      compare: z === void 0 ? null : z
    };
  }, Q.startTransition = Bl, Q.unstable_useCacheRefresh = function() {
    return nt.H.useCacheRefresh();
  }, Q.use = function(s) {
    return nt.H.use(s);
  }, Q.useActionState = function(s, z, Y) {
    return nt.H.useActionState(s, z, Y);
  }, Q.useCallback = function(s, z) {
    return nt.H.useCallback(s, z);
  }, Q.useContext = function(s) {
    return nt.H.useContext(s);
  }, Q.useDebugValue = function() {
  }, Q.useDeferredValue = function(s, z) {
    return nt.H.useDeferredValue(s, z);
  }, Q.useEffect = function(s, z) {
    return nt.H.useEffect(s, z);
  }, Q.useEffectEvent = function(s) {
    return nt.H.useEffectEvent(s);
  }, Q.useId = function() {
    return nt.H.useId();
  }, Q.useImperativeHandle = function(s, z, Y) {
    return nt.H.useImperativeHandle(s, z, Y);
  }, Q.useInsertionEffect = function(s, z) {
    return nt.H.useInsertionEffect(s, z);
  }, Q.useLayoutEffect = function(s, z) {
    return nt.H.useLayoutEffect(s, z);
  }, Q.useMemo = function(s, z) {
    return nt.H.useMemo(s, z);
  }, Q.useOptimistic = function(s, z) {
    return nt.H.useOptimistic(s, z);
  }, Q.useReducer = function(s, z, Y) {
    return nt.H.useReducer(s, z, Y);
  }, Q.useRef = function(s) {
    return nt.H.useRef(s);
  }, Q.useState = function(s) {
    return nt.H.useState(s);
  }, Q.useSyncExternalStore = function(s, z, Y) {
    return nt.H.useSyncExternalStore(
      s,
      z,
      Y
    );
  }, Q.useTransition = function() {
    return nt.H.useTransition();
  }, Q.version = "19.3.1", Q;
}
var ud;
function Ho() {
  return ud || (ud = 1, Oo.exports = ry()), Oo.exports;
}
var be = Ho();
const f = /* @__PURE__ */ oy(be);
var Ao = { exports: {} }, rn = {}, Mo = { exports: {} }, Do = {};
var nd;
function sy() {
  return nd || (nd = 1, (function(b) {
    function H(A, G) {
      var Z = A.length;
      A.push(G);
      t: for (; 0 < Z; ) {
        var gt = Z - 1 >>> 1, ot = A[gt];
        if (0 < St(ot, G))
          A[gt] = G, A[Z] = ot, Z = gt;
        else break t;
      }
    }
    function R(A) {
      return A.length === 0 ? null : A[0];
    }
    function h(A) {
      if (A.length === 0) return null;
      var G = A[0], Z = A.pop();
      if (Z !== G) {
        A[0] = Z;
        t: for (var gt = 0, ot = A.length, Bl = ot >>> 1; gt < Bl; ) {
          var ae = 2 * (gt + 1) - 1, Pe = A[ae], s = ae + 1, z = A[s];
          if (0 > St(Pe, Z))
            s < ot && 0 > St(z, Pe) ? (A[gt] = z, A[s] = Z, gt = s) : (A[gt] = Pe, A[ae] = Z, gt = ae);
          else if (s < ot && 0 > St(z, Z))
            A[gt] = z, A[s] = Z, gt = s;
          else break t;
        }
      }
      return G;
    }
    function St(A, G) {
      var Z = A.sortIndex - G.sortIndex;
      return Z !== 0 ? Z : A.id - G.id;
    }
    if (b.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var N = performance;
      b.unstable_now = function() {
        return N.now();
      };
    } else {
      var et = Date, ht = et.now();
      b.unstable_now = function() {
        return et.now() - ht;
      };
    }
    var I = [], Ot = [], O = 1, S = null, M = 3, tt = !1, Nt = !1, Yt = !1, vt = !1, It = typeof setTimeout == "function" ? setTimeout : null, tl = typeof clearTimeout == "function" ? clearTimeout : null, nl = typeof setImmediate < "u" ? setImmediate : null;
    function Ct(A) {
      for (var G = R(Ot); G !== null; ) {
        if (G.callback === null) h(Ot);
        else if (G.startTime <= A)
          h(Ot), G.sortIndex = G.expirationTime, H(I, G);
        else break;
        G = R(Ot);
      }
    }
    function xt(A) {
      if (Yt = !1, Ct(A), !Nt)
        if (R(I) !== null)
          Nt = !0, ml || (ml = !0, dl());
        else {
          var G = R(Ot);
          G !== null && Gt(xt, G.startTime - A);
        }
    }
    var ml = !1, w = -1, nt = 5, Vl = -1;
    function _l() {
      return vt ? !0 : !(b.unstable_now() - Vl < nt);
    }
    function Ol() {
      if (vt = !1, ml) {
        var A = b.unstable_now();
        Vl = A;
        var G = !0;
        try {
          t: {
            Nt = !1, Yt && (Yt = !1, tl(w), w = -1), tt = !0;
            var Z = M;
            try {
              l: {
                for (Ct(A), S = R(I); S !== null && !(S.expirationTime > A && _l()); ) {
                  var gt = S.callback;
                  if (typeof gt == "function") {
                    S.callback = null, M = S.priorityLevel;
                    var ot = gt(
                      S.expirationTime <= A
                    );
                    if (A = b.unstable_now(), typeof ot == "function") {
                      S.callback = ot, Ct(A), G = !0;
                      break l;
                    }
                    S === R(I) && h(I), Ct(A);
                  } else h(I);
                  S = R(I);
                }
                if (S !== null) G = !0;
                else {
                  var Bl = R(Ot);
                  Bl !== null && Gt(
                    xt,
                    Bl.startTime - A
                  ), G = !1;
                }
              }
              break t;
            } finally {
              S = null, M = Z, tt = !1;
            }
            G = void 0;
          }
        } finally {
          G ? dl() : ml = !1;
        }
      }
    }
    var dl;
    if (typeof nl == "function")
      dl = function() {
        nl(Ol);
      };
    else if (typeof MessageChannel < "u") {
      var pe = new MessageChannel(), Ie = pe.port2;
      pe.port1.onmessage = Ol, dl = function() {
        Ie.postMessage(null);
      };
    } else
      dl = function() {
        It(Ol, 0);
      };
    function Gt(A, G) {
      w = It(function() {
        A(b.unstable_now());
      }, G);
    }
    b.unstable_IdlePriority = 5, b.unstable_ImmediatePriority = 1, b.unstable_LowPriority = 4, b.unstable_NormalPriority = 3, b.unstable_Profiling = null, b.unstable_UserBlockingPriority = 2, b.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, b.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : nt = 0 < A ? Math.floor(1e3 / A) : 5;
    }, b.unstable_getCurrentPriorityLevel = function() {
      return M;
    }, b.unstable_next = function(A) {
      switch (M) {
        case 1:
        case 2:
        case 3:
          var G = 3;
          break;
        default:
          G = M;
      }
      var Z = M;
      M = G;
      try {
        return A();
      } finally {
        M = Z;
      }
    }, b.unstable_requestPaint = function() {
      vt = !0;
    }, b.unstable_runWithPriority = function(A, G) {
      switch (A) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          A = 3;
      }
      var Z = M;
      M = A;
      try {
        return G();
      } finally {
        M = Z;
      }
    }, b.unstable_scheduleCallback = function(A, G, Z) {
      var gt = b.unstable_now();
      switch (typeof Z == "object" && Z !== null ? (Z = Z.delay, Z = typeof Z == "number" && 0 < Z ? gt + Z : gt) : Z = gt, A) {
        case 1:
          var ot = -1;
          break;
        case 2:
          ot = 250;
          break;
        case 5:
          ot = 1073741823;
          break;
        case 4:
          ot = 1e4;
          break;
        default:
          ot = 5e3;
      }
      return ot = Z + ot, A = {
        id: O++,
        callback: G,
        priorityLevel: A,
        startTime: Z,
        expirationTime: ot,
        sortIndex: -1
      }, Z > gt ? (A.sortIndex = Z, H(Ot, A), R(I) === null && A === R(Ot) && (Yt ? (tl(w), w = -1) : Yt = !0, Gt(xt, Z - gt))) : (A.sortIndex = ot, H(I, A), Nt || tt || (Nt = !0, ml || (ml = !0, dl()))), A;
    }, b.unstable_shouldYield = _l, b.unstable_wrapCallback = function(A) {
      var G = M;
      return function() {
        var Z = M;
        M = G;
        try {
          return A.apply(this, arguments);
        } finally {
          M = Z;
        }
      };
    };
  })(Do)), Do;
}
var cd;
function my() {
  return cd || (cd = 1, Mo.exports = sy()), Mo.exports;
}
var Co = { exports: {} }, Ft = {};
var id;
function dy() {
  if (id) return Ft;
  id = 1;
  var b = Ho();
  function H(O) {
    var S = "https://react.dev/errors/" + O;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var M = 2; M < arguments.length; M++)
        S += "&args[]=" + encodeURIComponent(arguments[M]);
    }
    return "Minified React error #" + O + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function R() {
  }
  var h = {
    d: {
      f: R,
      r: function() {
        throw Error(H(522));
      },
      D: R,
      C: R,
      L: R,
      m: R,
      X: R,
      S: R,
      M: R
    },
    p: 0,
    findDOMNode: null
  }, St = /* @__PURE__ */ Symbol.for("react.portal"), N = /* @__PURE__ */ Symbol.for("react.recoverable"), et = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function ht(O, S, M) {
    var tt = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: St,
      key: tt == null ? null : tt === et ? et : "" + tt,
      children: O,
      containerInfo: S,
      implementation: M
    };
  }
  var I = b.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Ot(O, S) {
    if (O === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return Ft.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = h, Ft.browser = function(O) {
    return { $$typeof: N, _reason: O };
  }, Ft.createPortal = function(O, S) {
    var M = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(H(299));
    return ht(O, S, null, M);
  }, Ft.flushSync = function(O) {
    var S = I.T, M = h.p;
    try {
      if (I.T = null, h.p = 2, O) return O();
    } finally {
      I.T = S, h.p = M, h.d.f();
    }
  }, Ft.preconnect = function(O, S) {
    typeof O == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, h.d.C(O, S));
  }, Ft.prefetchDNS = function(O) {
    typeof O == "string" && h.d.D(O);
  }, Ft.preinit = function(O, S) {
    if (typeof O == "string" && S && typeof S.as == "string") {
      var M = S.as, tt = Ot(M, S.crossOrigin), Nt = typeof S.integrity == "string" ? S.integrity : void 0, Yt = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      M === "style" ? h.d.S(
        O,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: tt,
          integrity: Nt,
          fetchPriority: Yt
        }
      ) : M === "script" && h.d.X(O, {
        crossOrigin: tt,
        integrity: Nt,
        fetchPriority: Yt,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, Ft.preinitModule = function(O, S) {
    if (typeof O == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var M = Ot(
            S.as,
            S.crossOrigin
          );
          h.d.M(O, {
            crossOrigin: M,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && h.d.M(O);
  }, Ft.preload = function(O, S) {
    if (typeof O == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var M = S.as, tt = Ot(M, S.crossOrigin);
      h.d.L(O, M, {
        crossOrigin: tt,
        integrity: typeof S.integrity == "string" ? S.integrity : void 0,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0,
        type: typeof S.type == "string" ? S.type : void 0,
        fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0,
        referrerPolicy: typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0,
        imageSrcSet: typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0,
        imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0,
        media: typeof S.media == "string" ? S.media : void 0
      });
    }
  }, Ft.preloadModule = function(O, S) {
    if (typeof O == "string")
      if (S) {
        var M = Ot(S.as, S.crossOrigin);
        h.d.m(O, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: M,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else h.d.m(O);
  }, Ft.requestFormReset = function(O) {
    h.d.r(O);
  }, Ft.unstable_batchedUpdates = function(O, S) {
    return O(S);
  }, Ft.useFormState = function(O, S, M) {
    return I.H.useFormState(O, S, M);
  }, Ft.useFormStatus = function() {
    return I.H.useHostTransitionStatus();
  }, Ft.version = "19.3.1", Ft;
}
var fd;
function vy() {
  if (fd) return Co.exports;
  fd = 1;
  function b() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (H) {
        console.error(H);
      }
  }
  return b(), Co.exports = dy(), Co.exports;
}
var od;
function yy() {
  if (od) return rn;
  od = 1;
  var b = my(), H = Ho(), R = vy();
  function h(t) {
    var l = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      l += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        l += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + t + "; visit " + l + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function St(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function N(t) {
    for (var l = t, e = l; e && !e.alternate; )
      l = e, (l.flags & 4098) !== 0 && (t = l.return), e = l.return;
    for (; l.return; ) l = l.return;
    return l.tag === 3 ? t : null;
  }
  function et(t) {
    if (t.tag === 13) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function ht(t) {
    if (t.tag === 31) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function I(t) {
    if (N(t) !== t)
      throw Error(h(188));
  }
  function Ot(t) {
    var l = t.alternate;
    if (!l) {
      if (l = N(t), l === null) throw Error(h(188));
      return l !== t ? null : t;
    }
    for (var e = t, a = l; ; ) {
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
          if (n === e) return I(u), t;
          if (n === a) return I(u), l;
          n = n.sibling;
        }
        throw Error(h(188));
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
          if (!c) throw Error(h(189));
        }
      }
      if (e.alternate !== a) throw Error(h(190));
    }
    if (e.tag !== 3) throw Error(h(188));
    return e.stateNode.current === e ? t : l;
  }
  function O(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t;
    for (t = t.child; t !== null; ) {
      if (l = O(t), l !== null) return l;
      t = t.sibling;
    }
    return null;
  }
  function S(t, l, e, a, u, n) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && e(t, a, u, n) || (t.tag !== 22 || t.memoizedState === null) && (l || t.tag !== 5 && t.tag !== 27) && S(
        t.child,
        l,
        e,
        a,
        u,
        n
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function M(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function tt(t) {
    var l = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (l = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return l;
  }
  function Nt(t) {
    var l = [null, null], e = M(t);
    return e === null || Yt(
      l,
      t,
      e.child,
      { foundSelf: !1 }
    ), l;
  }
  function Yt(t, l, e, a) {
    for (; e !== null; ) {
      if (e === l) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return t[1] = e, !0;
        t[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && Yt(
        t,
        l,
        e.child,
        a
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function vt(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(h(559));
    }
  }
  var It = null, tl = null;
  function nl(t, l, e) {
    return t === e ? !0 : t === l ? (It = t, !0) : !1;
  }
  function Ct(t, l, e) {
    return t === e ? (tl = t, !1) : t === l ? (tl !== null && (It = t), !0) : !1;
  }
  function xt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function ml(t, l, e) {
    for (var a = 0, u = t; u; u = e(u)) a++;
    u = 0;
    for (var n = l; n; n = e(n)) u++;
    for (; 0 < a - u; ) t = e(t), a--;
    for (; 0 < u - a; ) l = e(l), u--;
    for (; a--; ) {
      if (t === l || l !== null && t === l.alternate)
        return t;
      t = e(t), l = e(l);
    }
    return null;
  }
  var w = Object.assign, nt = /* @__PURE__ */ Symbol.for("react.element"), Vl = /* @__PURE__ */ Symbol.for("react.transitional.element"), _l = /* @__PURE__ */ Symbol.for("react.portal"), Ol = /* @__PURE__ */ Symbol.for("react.fragment"), dl = /* @__PURE__ */ Symbol.for("react.strict_mode"), pe = /* @__PURE__ */ Symbol.for("react.profiler"), Ie = /* @__PURE__ */ Symbol.for("react.consumer"), Gt = /* @__PURE__ */ Symbol.for("react.context"), A = /* @__PURE__ */ Symbol.for("react.forward_ref"), G = /* @__PURE__ */ Symbol.for("react.suspense"), Z = /* @__PURE__ */ Symbol.for("react.suspense_list"), gt = /* @__PURE__ */ Symbol.for("react.memo"), ot = /* @__PURE__ */ Symbol.for("react.lazy"), Bl = /* @__PURE__ */ Symbol.for("react.activity"), ae = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Pe = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), s = /* @__PURE__ */ Symbol.for("react.view_transition"), z = /* @__PURE__ */ Symbol.for("react.recoverable"), Y = Symbol.iterator;
  function B(t) {
    return t === null || typeof t != "object" ? null : (t = Y && t[Y] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var lt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function at(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === lt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Ol:
        return "Fragment";
      case pe:
        return "Profiler";
      case dl:
        return "StrictMode";
      case G:
        return "Suspense";
      case Z:
        return "SuspenseList";
      case Bl:
        return "Activity";
      case s:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case _l:
          return "Portal";
        case Gt:
          return t.displayName || "Context";
        case Ie:
          return (t._context.displayName || "Context") + ".Consumer";
        case A:
          var l = t.render;
          return t = t.displayName, t || (t = l.displayName || l.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case gt:
          return l = t.displayName || null, l !== null ? l : at(t.type) || "Memo";
        case ot:
          l = t._payload, t = t._init;
          try {
            return at(t(l));
          } catch {
          }
      }
    return null;
  }
  var ct = Array.isArray, U = H.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = R.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ue = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Vc = [], Na = -1;
  function Ll(t) {
    return { current: t };
  }
  function Lt(t) {
    0 > Na || (t.current = Vc[Na], Vc[Na] = null, Na--);
  }
  function bt(t, l) {
    Na++, Vc[Na] = t.current, t.current = l;
  }
  var Kl = Ll(null), yu = Ll(null), ze = Ll(null), mn = Ll(null);
  function dn(t, l) {
    switch (bt(ze, l), bt(yu, t), bt(Kl, null), l.nodeType) {
      case 9:
      case 11:
        t = (t = l.documentElement) && (t = t.namespaceURI) ? m0(t) : 0;
        break;
      default:
        if (t = l.tagName, l = l.namespaceURI)
          l = m0(l), t = d0(l, t);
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
    Lt(Kl), bt(Kl, t);
  }
  function _a() {
    Lt(Kl), Lt(yu), Lt(ze);
  }
  function Lc(t) {
    var l = t.memoizedState;
    l !== null && (mu._currentValue = l.memoizedState, bt(mn, t)), l = Kl.current;
    var e = d0(l, t.type);
    l !== e && (bt(yu, t), bt(Kl, e));
  }
  function vn(t) {
    yu.current === t && (Lt(Kl), Lt(yu)), mn.current === t && (Lt(mn), mu._currentValue = ue);
  }
  var Kc, Ro;
  function Ne(t) {
    if (Kc === void 0)
      try {
        throw Error();
      } catch (e) {
        var l = e.stack.trim().match(/\n( *(at )?)/);
        Kc = l && l[1] || "", Ro = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Kc + t + Ro;
  }
  var Jc = !1;
  function wc(t, l) {
    if (!t || Jc) return "";
    Jc = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (l) {
              var p = function() {
                throw Error();
              };
              if (Object.defineProperty(p.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(p, []);
                } catch (_) {
                  var m = _;
                }
                Reflect.construct(t, [], p);
              } else {
                try {
                  p.call();
                } catch (_) {
                  m = _;
                }
                p = !1;
                try {
                  var g = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), p = !0, new t();
                } finally {
                  p && (g !== void 0 ? Object.defineProperty(t.prototype, "props", g) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (_) {
                m = _;
              }
              (p = t()) && typeof p.catch == "function" && p.catch(function() {
              });
            }
          } catch (_) {
            if (_ && m && typeof _.stack == "string")
              return [_.stack, m.stack];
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
`), v = i.split(`
`);
        for (u = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < v.length && !v[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === o.length || u === v.length)
          for (a = o.length - 1, u = v.length - 1; 1 <= a && 0 <= u && o[a] !== v[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (o[a] !== v[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || o[a] !== v[u]) {
                  var E = `
` + o[a].replace(" at new ", " at ");
                  return t.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", t.displayName)), E;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Jc = !1, Error.prepareStackTrace = e;
    }
    return (e = t ? t.displayName || t.name : "") ? Ne(e) : "";
  }
  function dd(t, l) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ne(t.type);
      case 16:
        return Ne("Lazy");
      case 13:
        return t.child !== l && l !== null ? Ne("Suspense Fallback") : Ne("Suspense");
      case 19:
        return Ne("SuspenseList");
      case 0:
      case 15:
        return wc(t.type, !1);
      case 11:
        return wc(t.type.render, !1);
      case 1:
        return wc(t.type, !0);
      case 31:
        return Ne("Activity");
      case 30:
        return Ne("ViewTransition");
      default:
        return "";
    }
  }
  function qo(t) {
    try {
      var l = "", e = null;
      do
        l += dd(t, e), e = t, t = t.return;
      while (t);
      return l;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var $c = Object.prototype.hasOwnProperty, kc = b.unstable_scheduleCallback, Wc = b.unstable_cancelCallback, vd = b.unstable_shouldYield, yd = b.unstable_requestPaint, vl = b.unstable_now, hd = b.unstable_getCurrentPriorityLevel, Yo = b.unstable_ImmediatePriority, Bo = b.unstable_UserBlockingPriority, yn = b.unstable_NormalPriority, gd = b.unstable_LowPriority, xo = b.unstable_IdlePriority, Ed = b.log, Sd = b.unstable_setDisableYieldValue, hu = null, yl = null;
  function _e(t) {
    if (typeof Ed == "function" && Sd(t), yl && typeof yl.setStrictMode == "function")
      try {
        yl.setStrictMode(hu, t);
      } catch {
      }
  }
  var hl = Math.clz32 ? Math.clz32 : pd, bd = Math.log, Td = Math.LN2;
  function pd(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (bd(t) / Td | 0) | 0;
  }
  var hn = 256, gn = 262144, En = 4194304;
  function ta(t) {
    var l = t & 42;
    if (l !== 0) return l;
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
  function Sn(t, l, e) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = t.suspendedLanes, c = t.pingedLanes;
    t = t.warmLanes;
    var i = a & 134217727;
    return i !== 0 ? (a = i & ~n, a !== 0 ? u = ta(a) : (c &= i, c !== 0 ? u = ta(c) : e || (e = i & ~t, e !== 0 && (u = ta(e))))) : (i = a & ~n, i !== 0 ? u = ta(i) : c !== 0 ? u = ta(c) : e || (e = a & ~t, e !== 0 && (u = ta(e)))), u === 0 ? 0 : l !== 0 && l !== u && (l & n) === 0 && (n = u & -u, e = l & -l, n >= e || n === 32 && (e & 4194048) !== 0) ? l : u;
  }
  function gu(t, l) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & l) === 0;
  }
  function Go(t, l) {
    (l & 8) !== 0 && (l |= l & 32);
    var e = t.entangledLanes;
    if (e !== 0)
      for (t = t.entanglements, e &= l; 0 < e; ) {
        var a = 31 - hl(e), u = 1 << a;
        l |= t[a], e &= ~u;
      }
    return l;
  }
  function zd(t, l) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return l + 250;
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
        return l + 5e3;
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
    var t = En;
    return En <<= 1, (En & 62914560) === 0 && (En = 4194304), t;
  }
  function Fc(t) {
    for (var l = [], e = 0; 31 > e; e++) l.push(t);
    return l;
  }
  function Eu(t, l) {
    t.pendingLanes |= l, l !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Nd(t, l, e, a, u, n) {
    var c = t.pendingLanes;
    t.pendingLanes = e, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= e, t.entangledLanes &= e, t.errorRecoveryDisabledLanes &= e, t.shellSuspendCounter = 0;
    var i = t.entanglements, o = t.expirationTimes, v = t.hiddenUpdates;
    for (e = c & ~e; 0 < e; ) {
      var E = 31 - hl(e), p = 1 << E;
      i[E] = 0, o[E] = -1;
      var m = v[E];
      if (m !== null)
        for (v[E] = null, E = 0; E < m.length; E++) {
          var g = m[E];
          g !== null && (g.lane &= -536870913);
        }
      e &= ~p;
    }
    a !== 0 && jo(t, a, 0), n !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= n & ~(c & ~l));
  }
  function jo(t, l, e) {
    t.pendingLanes |= l, t.suspendedLanes &= ~l;
    var a = 31 - hl(l);
    t.entangledLanes |= l, t.entanglements[a] = t.entanglements[a] | 1073741824 | e & 261930;
  }
  function Xo(t, l) {
    var e = t.entangledLanes |= l;
    for (t = t.entanglements; e; ) {
      var a = 31 - hl(e), u = 1 << a;
      u & l | t[a] & l && (t[a] |= l), e &= ~u;
    }
  }
  function Qo(t, l) {
    var e = l & -l;
    return e = (e & 42) !== 0 ? 1 : Ic(e), (e & (t.suspendedLanes | l)) !== 0 ? 0 : e;
  }
  function Ic(t) {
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
  function Pc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Vo() {
    var t = X.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : W0(t.type));
  }
  function Lo(t, l) {
    var e = X.p;
    try {
      return X.p = t, l();
    } finally {
      X.p = e;
    }
  }
  var ne = Math.random().toString(36).slice(2), Kt = "__reactFiber$" + ne, cl = "__reactProps$" + ne, Oa = "__reactContainer$" + ne, Ko = "__reactEvents$" + ne, _d = "__reactListeners$" + ne, Od = "__reactHandles$" + ne, Jo = "__reactResources$" + ne, Su = "__reactMarker$" + ne, bn = "__reactLoad$" + ne;
  function Tn(t) {
    delete t[Kt], delete t[cl], delete t[_d], delete t[Od];
  }
  function la(t) {
    var l;
    if (l = t[Kt]) return l;
    for (var e = t.parentNode; e; ) {
      if (l = e[Oa] || e[Kt]) {
        if (e = l.alternate, l.child !== null || e !== null && e.child !== null)
          for (t = C0(t); t !== null; ) {
            if (e = t[Kt]) return e;
            t = C0(t);
          }
        return l;
      }
      t = e, e = t.parentNode;
    }
    return null;
  }
  function Aa(t) {
    if (t = t[Kt] || t[Oa]) {
      var l = t.tag;
      if (l === 5 || l === 6 || l === 13 || l === 31 || l === 26 || l === 27 || l === 3)
        return t;
    }
    return null;
  }
  function bu(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t.stateNode;
    throw Error(h(33));
  }
  function Ma(t) {
    var l = t[Jo];
    return l || (l = t[Jo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), l;
  }
  function Zt(t) {
    t[Su] = !0;
  }
  function wo(t) {
    t[bn] = void 0;
  }
  var $o = /* @__PURE__ */ new Set(), ko = {};
  function ea(t, l) {
    Da(t, l), Da(t + "Capture", l);
  }
  function Da(t, l) {
    for (ko[t] = l, t = 0; t < l.length; t++)
      $o.add(l[t]);
  }
  var Ad = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Wo = {}, Fo = {};
  function Md(t) {
    return $c.call(Fo, t) ? !0 : $c.call(Wo, t) ? !1 : Ad.test(t) ? Fo[t] = !0 : (Wo[t] = !0, !1);
  }
  var ut = !1;
  function Io() {
    var t = ut;
    return ut = !1, t;
  }
  function pn(t, l, e) {
    if (Md(l))
      if (e === null) t.removeAttribute(l);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(l);
            return;
          case "boolean":
            var a = l.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(l);
              return;
            }
        }
        t.setAttribute(l, e);
      }
  }
  function zn(t, l, e) {
    if (e === null) t.removeAttribute(l);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttribute(l, e);
    }
  }
  function ce(t, l, e, a) {
    if (a === null) t.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttributeNS(l, e, a);
    }
  }
  function gl(t) {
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
  function Po(t) {
    var l = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (l === "checkbox" || l === "radio");
  }
  function Dd(t, l, e) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      l
    );
    if (!t.hasOwnProperty(l) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(t, l, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(c) {
          e = "" + c, n.call(this, c);
        }
      }), Object.defineProperty(t, l, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(c) {
          e = "" + c;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[l];
        }
      };
    }
  }
  function ti(t) {
    if (!t._valueTracker) {
      var l = Po(t) ? "checked" : "value";
      t._valueTracker = Dd(
        t,
        l,
        "" + t[l]
      );
    }
  }
  function tr(t) {
    if (!t) return !1;
    var l = t._valueTracker;
    if (!l) return !0;
    var e = l.getValue(), a = "";
    return t && (a = Po(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== e ? (l.setValue(t), !0) : !1;
  }
  var Cd = /[\n"\\]/g;
  function Al(t) {
    return t.replace(
      Cd,
      function(l) {
        return "\\" + l.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function li(t, l, e, a, u, n, c, i) {
    t.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"), l != null ? c === "number" ? (l === 0 && t.value === "" || t.value != l) && (t.value = "" + gl(l)) : t.value !== "" + gl(l) && (t.value = "" + gl(l)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"), l != null ? c === "number" && t.value == l ? ei(t, gl(t.value)) : ei(t, gl(l)) : e != null ? ei(t, gl(e)) : a != null && t.removeAttribute("value"), u == null && n != null && (t.defaultChecked = !!n), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.name = "" + gl(i) : t.removeAttribute("name");
  }
  function lr(t, l, e, a, u, n, c, i) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (t.type = n), l != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || l != null)) {
        ti(t);
        return;
      }
      e = e != null ? "" + gl(e) : "", l = l != null ? "" + gl(l) : e, i || l === t.value || (t.value = l), t.defaultValue = l;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = i ? t.checked : !!a, t.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c), ti(t);
  }
  function ei(t, l) {
    t.defaultValue !== "" + l && (t.defaultValue = "" + l);
  }
  function Ca(t, l, e, a) {
    if (t = t.options, l) {
      l = {};
      for (var u = 0; u < e.length; u++)
        l["$" + e[u]] = !0;
      for (e = 0; e < t.length; e++)
        u = l.hasOwnProperty("$" + t[e].value), t[e].selected !== u && (t[e].selected = u), u && a && (t[e].defaultSelected = !0);
    } else {
      for (e = "" + gl(e), l = null, u = 0; u < t.length; u++) {
        if (t[u].value === e) {
          t[u].selected = !0, a && (t[u].defaultSelected = !0);
          return;
        }
        l !== null || t[u].disabled || (l = t[u]);
      }
      l !== null && (l.selected = !0);
    }
  }
  function er(t, l, e) {
    if (l != null && (l = "" + gl(l), l !== t.value && (t.value = l), e == null)) {
      t.defaultValue !== l && (t.defaultValue = l);
      return;
    }
    t.defaultValue = e != null ? "" + gl(e) : "";
  }
  function ar(t, l, e, a) {
    if (l == null) {
      if (a != null) {
        if (e != null) throw Error(h(92));
        if (ct(a)) {
          if (1 < a.length) throw Error(h(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), l = e;
    }
    e = gl(l), t.defaultValue = e, a = t.textContent, a === e && a !== "" && a !== null && (t.value = a), ti(t);
  }
  function Ua(t, l) {
    if (l) {
      var e = t.firstChild;
      if (e && e === t.lastChild && e.nodeType === 3) {
        e.nodeValue = l;
        return;
      }
    }
    t.textContent = l;
  }
  var Ud = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function ur(t, l, e) {
    var a = l.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "" : a ? t.setProperty(l, e) : typeof e != "number" || e === 0 || Ud.has(l) ? l === "float" ? t.cssFloat = e : t[l] = ("" + e).trim() : t[l] = e + "px";
  }
  function nr(t, l, e) {
    if (l != null && typeof l != "object")
      throw Error(h(62));
    if (t = t.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || l != null && l.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", ut = !0);
      for (var u in l)
        a = l[u], l.hasOwnProperty(u) && e[u] !== a && (ur(t, u, a), ut = !0);
    } else
      for (var n in l)
        l.hasOwnProperty(n) && ur(t, n, l[n]);
  }
  function ai(t) {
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
  var Hd = /* @__PURE__ */ new Map([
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
  ]), Rd = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Nn(t) {
    return Rd.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Jl() {
  }
  var ui = null;
  function ni(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ha = null, Ra = null;
  function cr(t) {
    var l = Aa(t);
    if (l && (t = l.stateNode)) {
      var e = t[cl] || null;
      t: switch (t = l.stateNode, l.type) {
        case "input":
          if (li(
            t,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), l = e.name, e.type === "radio" && l != null) {
            for (e = t; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + Al(
                "" + l
              ) + '"][type="radio"]'
            ), l = 0; l < e.length; l++) {
              var a = e[l];
              if (a !== t && a.form === t.form) {
                var u = a[cl] || null;
                if (!u) throw Error(h(90));
                li(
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
            for (l = 0; l < e.length; l++)
              a = e[l], a.form === t.form && tr(a);
          }
          break t;
        case "textarea":
          er(t, e.value, e.defaultValue);
          break t;
        case "select":
          l = e.value, l != null && Ca(t, !!e.multiple, l, !1);
      }
    }
  }
  var ci = !1;
  function ir(t, l, e) {
    if (ci) return t(l, e);
    ci = !0;
    try {
      var a = t(l);
      return a;
    } finally {
      if (ci = !1, (Ha !== null || Ra !== null) && (Nc(), Ha && (l = Ha, t = Ra, Ra = Ha = null, cr(l), t)))
        for (l = 0; l < t.length; l++) cr(t[l]);
    }
  }
  function Tu(t, l) {
    var e = t.stateNode;
    if (e === null) return null;
    var a = e[cl] || null;
    if (a === null) return null;
    e = a[l];
    t: switch (l) {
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
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (e && typeof e != "function")
      throw Error(
        h(231, l, typeof e)
      );
    return e;
  }
  var ie = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ii = !1;
  if (ie)
    try {
      var pu = {};
      Object.defineProperty(pu, "passive", {
        get: function() {
          ii = !0;
        }
      }), window.addEventListener("test", pu, pu), window.removeEventListener("test", pu, pu);
    } catch {
      ii = !1;
    }
  var Oe = null, fi = null, _n = null;
  function fr() {
    if (_n) return _n;
    var t, l = fi, e = l.length, a, u = "value" in Oe ? Oe.value : Oe.textContent, n = u.length;
    for (t = 0; t < e && l[t] === u[t]; t++) ;
    var c = e - t;
    for (a = 1; a <= c && l[e - a] === u[n - a]; a++) ;
    return _n = u.slice(t, 1 < a ? 1 - a : void 0);
  }
  function On(t) {
    var l = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && l === 13 && (t = 13)) : t = l, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function An() {
    return !0;
  }
  function or() {
    return !1;
  }
  function ll(t) {
    function l(e, a, u, n, c) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = c, this.currentTarget = null;
      for (var i in t)
        t.hasOwnProperty(i) && (e = t[i], this[i] = e ? e(n) : n[i]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? An : or, this.isPropagationStopped = or, this;
    }
    return w(l.prototype, {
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
    }), l;
  }
  var Ae = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Mn = ll(Ae), zu = w({}, Ae, { view: 0, detail: 0 }), qd = ll(zu), oi, ri, Nu, Dn = w({}, zu, {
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
    getModifierState: mi,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Nu && (Nu && t.type === "mousemove" ? (oi = t.screenX - Nu.screenX, ri = t.screenY - Nu.screenY) : ri = oi = 0, Nu = t), oi);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : ri;
    }
  }), rr = ll(Dn), Yd = w({}, Dn, { dataTransfer: 0 }), Bd = ll(Yd), xd = w({}, zu, { relatedTarget: 0 }), si = ll(xd), Gd = w({}, Ae, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Zd = ll(Gd), jd = w({}, Ae, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Xd = ll(jd), Qd = w({}, Ae, { data: 0 }), sr = ll(Qd), Vd = {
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
  }, Ld = {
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
  }, Kd = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Jd(t) {
    var l = this.nativeEvent;
    return l.getModifierState ? l.getModifierState(t) : (t = Kd[t]) ? !!l[t] : !1;
  }
  function mi() {
    return Jd;
  }
  var wd = w({}, zu, {
    key: function(t) {
      if (t.key) {
        var l = Vd[t.key] || t.key;
        if (l !== "Unidentified") return l;
      }
      return t.type === "keypress" ? (t = On(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Ld[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: mi,
    charCode: function(t) {
      return t.type === "keypress" ? On(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? On(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), $d = ll(wd), kd = w({}, Dn, {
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
  }), mr = ll(kd), Wd = w({}, Ae, { submitter: 0 }), Fd = ll(Wd), Id = w({}, zu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: mi
  }), Pd = ll(Id), t1 = w({}, Ae, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), l1 = ll(t1), e1 = w({}, Dn, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), a1 = ll(e1), u1 = w({}, Ae, {
    newState: 0,
    oldState: 0,
    source: 0
  }), n1 = ll(u1), c1 = [9, 13, 27, 32], di = ie && "CompositionEvent" in window, _u = null;
  ie && "documentMode" in document && (_u = document.documentMode);
  var i1 = ie && "TextEvent" in window && !_u, dr = ie && (!di || _u && 8 < _u && 11 >= _u), vr = " ", yr = !1;
  function hr(t, l) {
    switch (t) {
      case "keyup":
        return c1.indexOf(l.keyCode) !== -1;
      case "keydown":
        return l.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function gr(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var qa = !1;
  function f1(t, l) {
    switch (t) {
      case "compositionend":
        return gr(l);
      case "keypress":
        return l.which !== 32 ? null : (yr = !0, vr);
      case "textInput":
        return t = l.data, t === vr && yr ? null : t;
      default:
        return null;
    }
  }
  function o1(t, l) {
    if (qa)
      return t === "compositionend" || !di && hr(t, l) ? (t = fr(), _n = fi = Oe = null, qa = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(l.ctrlKey || l.altKey || l.metaKey) || l.ctrlKey && l.altKey) {
          if (l.char && 1 < l.char.length)
            return l.char;
          if (l.which) return String.fromCharCode(l.which);
        }
        return null;
      case "compositionend":
        return dr && l.locale !== "ko" ? null : l.data;
      default:
        return null;
    }
  }
  var r1 = {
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
  function Er(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l === "input" ? !!r1[t.type] : l === "textarea";
  }
  function Sr(t, l, e, a) {
    Ha ? Ra ? Ra.push(a) : Ra = [a] : Ha = a, l = Cc(l, "onChange"), 0 < l.length && (e = new Mn(
      "onChange",
      "change",
      null,
      e,
      a
    ), t.push({ event: e, listeners: l }));
  }
  var Ou = null, Au = null;
  function s1(t) {
    c0(t, 0);
  }
  function Cn(t) {
    var l = bu(t);
    if (tr(l)) return t;
  }
  function br(t, l) {
    if (t === "change") return l;
  }
  var Tr = !1;
  if (ie) {
    var vi;
    if (ie) {
      var yi = "oninput" in document;
      if (!yi) {
        var pr = document.createElement("div");
        pr.setAttribute("oninput", "return;"), yi = typeof pr.oninput == "function";
      }
      vi = yi;
    } else vi = !1;
    Tr = vi && (!document.documentMode || 9 < document.documentMode);
  }
  function zr() {
    Ou && (Ou.detachEvent("onpropertychange", Nr), Au = Ou = null);
  }
  function Nr(t) {
    if (t.propertyName === "value" && Cn(Au)) {
      var l = [];
      Sr(
        l,
        Au,
        t,
        ni(t)
      ), ir(s1, l);
    }
  }
  function m1(t, l, e) {
    t === "focusin" ? (zr(), Ou = l, Au = e, Ou.attachEvent("onpropertychange", Nr)) : t === "focusout" && zr();
  }
  function d1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Cn(Au);
  }
  function v1(t, l) {
    if (t === "click") return Cn(l);
  }
  function y1(t, l) {
    if (t === "input" || t === "change")
      return Cn(l);
  }
  function h1(t, l) {
    return t === l && (t !== 0 || 1 / t === 1 / l) || t !== t && l !== l;
  }
  var El = typeof Object.is == "function" ? Object.is : h1;
  function Mu(t, l) {
    if (El(t, l)) return !0;
    if (typeof t != "object" || t === null || typeof l != "object" || l === null)
      return !1;
    var e = Object.keys(t), a = Object.keys(l);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!$c.call(l, u) || !El(t[u], l[u]))
        return !1;
    }
    return !0;
  }
  function hi(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function _r(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Or(t, l) {
    var e = _r(t);
    t = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = t + e.textContent.length, t <= l && a >= l)
          return { node: e, offset: l - t };
        t = a;
      }
      t: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break t;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = _r(e);
    }
  }
  function Ar(t, l) {
    return t && l ? t === l ? !0 : t && t.nodeType === 3 ? !1 : l && l.nodeType === 3 ? Ar(t, l.parentNode) : "contains" in t ? t.contains(l) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(l) & 16) : !1 : !1;
  }
  function Mr(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var l = hi(t.document); l instanceof t.HTMLIFrameElement; ) {
      try {
        var e = typeof l.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) t = l.contentWindow;
      else break;
      l = hi(t.document);
    }
    return l;
  }
  function gi(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l && (l === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || l === "textarea" || t.contentEditable === "true");
  }
  var g1 = ie && "documentMode" in document && 11 >= document.documentMode, Ya = null, Ei = null, Du = null, Si = !1;
  function Dr(t, l, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    Si || Ya == null || Ya !== hi(a) || (a = Ya, "selectionStart" in a && gi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Du && Mu(Du, a) || (Du = a, a = Cc(Ei, "onSelect"), 0 < a.length && (l = new Mn(
      "onSelect",
      "select",
      null,
      l,
      e
    ), t.push({ event: l, listeners: a }), l.target = Ya)));
  }
  function aa(t, l) {
    var e = {};
    return e[t.toLowerCase()] = l.toLowerCase(), e["Webkit" + t] = "webkit" + l, e["Moz" + t] = "moz" + l, e;
  }
  var Ba = {
    animationend: aa("Animation", "AnimationEnd"),
    animationiteration: aa("Animation", "AnimationIteration"),
    animationstart: aa("Animation", "AnimationStart"),
    transitionrun: aa("Transition", "TransitionRun"),
    transitionstart: aa("Transition", "TransitionStart"),
    transitioncancel: aa("Transition", "TransitionCancel"),
    transitionend: aa("Transition", "TransitionEnd")
  }, bi = {}, Cr = {};
  ie && (Cr = document.createElement("div").style, "AnimationEvent" in window || (delete Ba.animationend.animation, delete Ba.animationiteration.animation, delete Ba.animationstart.animation), "TransitionEvent" in window || delete Ba.transitionend.transition);
  function ua(t) {
    if (bi[t]) return bi[t];
    if (!Ba[t]) return t;
    var l = Ba[t], e;
    for (e in l)
      if (l.hasOwnProperty(e) && e in Cr)
        return bi[t] = l[e];
    return t;
  }
  var Ur = ua("animationend"), Hr = ua("animationiteration"), Rr = ua("animationstart"), E1 = ua("transitionrun"), S1 = ua("transitionstart"), b1 = ua("transitioncancel"), qr = ua("transitionend"), Yr = /* @__PURE__ */ new Map(), Ti = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ti.push("scrollEnd");
  function xl(t, l) {
    Yr.set(t, l), ea(l, [t]);
  }
  var T1 = 0;
  function fe(t, l) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (l.autoName !== null) return l.autoName;
    t = Xl.identifierPrefix;
    var e = T1++;
    return t = "_" + t + "t_" + e.toString(32) + "_", l.autoName = t;
  }
  function Br(t) {
    if (t == null || typeof t == "string")
      return t;
    var l = null, e = eu;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = t[e[a]];
        if (u != null) {
          if (u === "none") return "none";
          l = l == null ? u : l + (" " + u);
        }
      }
    return l ?? t.default;
  }
  function oe(t, l) {
    return t = Br(t), l = Br(l), l == null ? t === "auto" ? null : t : l === "auto" ? null : l;
  }
  var Un = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var l = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(l)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Ml = [], xa = 0, pi = 0;
  function Hn() {
    for (var t = xa, l = pi = xa = 0; l < t; ) {
      var e = Ml[l];
      Ml[l++] = null;
      var a = Ml[l];
      Ml[l++] = null;
      var u = Ml[l];
      Ml[l++] = null;
      var n = Ml[l];
      if (Ml[l++] = null, a !== null && u !== null) {
        var c = a.pending;
        c === null ? u.next = u : (u.next = c.next, c.next = u), a.pending = u;
      }
      n !== 0 && xr(e, u, n);
    }
  }
  function Rn(t, l, e, a) {
    Ml[xa++] = t, Ml[xa++] = l, Ml[xa++] = e, Ml[xa++] = a, pi |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function zi(t, l, e, a) {
    return Rn(t, l, e, a), qn(t);
  }
  function na(t, l) {
    return Rn(t, null, null, l), qn(t);
  }
  function xr(t, l, e) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = t.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (t = n.stateNode, t === null || t._visibility & 1 || (u = !0)), t = n, n = n.return;
    return t.tag === 3 ? (n = t.stateNode, u && l !== null && (u = 31 - hl(e), t = n.hiddenUpdates, a = t[u], a === null ? t[u] = [l] : a.push(l), l.lane = e | 536870912), n) : null;
  }
  function qn(t) {
    if (50 < Fu)
      throw Fu = 0, zc = null, Error(h(185));
    for (var l = t.return; l !== null; )
      t = l, l = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ga = {};
  function p1(t, l, e, a) {
    this.tag = t, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = l, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function il(t, l, e, a) {
    return new p1(t, l, e, a);
  }
  function Ni(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function re(t, l) {
    var e = t.alternate;
    return e === null ? (e = il(
      t.tag,
      l,
      t.key,
      t.mode
    ), e.elementType = t.elementType, e.type = t.type, e.stateNode = t.stateNode, e.alternate = t, t.alternate = e) : (e.pendingProps = l, e.type = t.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = t.flags & 1206910976, e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, l = t.dependencies, e.dependencies = l === null ? null : { lanes: l.lanes, firstContext: l.firstContext }, e.sibling = t.sibling, e.index = t.index, e.ref = t.ref, e.refCleanup = t.refCleanup, e;
  }
  function Gr(t, l) {
    t.flags &= 1206910978;
    var e = t.alternate;
    return e === null ? (t.childLanes = 0, t.lanes = l, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, t.type = e.type, l = e.dependencies, t.dependencies = l === null ? null : {
      lanes: l.lanes,
      firstContext: l.firstContext
    }), t;
  }
  function Yn(t, l, e, a, u, n) {
    var c = 0;
    if (a = t, typeof a == "function") Ni(a) && (c = 1);
    else if (typeof a == "string")
      c = Wv(
        t,
        e,
        Kl.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case Bl:
          return t = il(31, e, l, u), t.elementType = Bl, t.lanes = n, t;
        case Ol:
          return ca(e.children, u, n, l);
        case dl:
          c = 8, u |= 24;
          break;
        case pe:
          return t = il(12, e, l, u | 2), t.elementType = pe, t.lanes = n, t;
        case G:
          return t = il(13, e, l, u), t.elementType = G, t.lanes = n, t;
        case Z:
          return t = il(19, e, l, u), t.elementType = Z, t.lanes = n, t;
        case ae:
        case s:
          return t = u | 32, t = il(30, e, l, t), t.elementType = s, t.lanes = n, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Gt:
                c = 10;
                break t;
              case Ie:
                c = 9;
                break t;
              case A:
                c = 11;
                break t;
              case gt:
                c = 14;
                break t;
              case ot:
                c = 16, a = null;
                break t;
            }
          c = 29, e = Error(
            h(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return l = il(c, e, l, u), l.elementType = t, l.type = a, l.lanes = n, l;
  }
  function ca(t, l, e, a) {
    return t = il(7, t, a, l), t.lanes = e, t;
  }
  function _i(t, l, e) {
    return t = il(6, t, null, l), t.lanes = e, t;
  }
  function Zr(t) {
    var l = il(18, null, null, 0);
    return l.stateNode = t, l;
  }
  function Oi(t, l, e) {
    return l = il(
      4,
      t.children !== null ? t.children : [],
      t.key,
      l
    ), l.lanes = e, l.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, l;
  }
  var jr = /* @__PURE__ */ new WeakMap();
  function Dl(t, l) {
    if (typeof t == "object" && t !== null) {
      var e = jr.get(t);
      return e !== void 0 ? e : (l = {
        value: t,
        source: l,
        stack: qo(l)
      }, jr.set(t, l), l);
    }
    return {
      value: t,
      source: l,
      stack: qo(l)
    };
  }
  var Za = [], ja = 0, Bn = null, Cu = 0, Cl = [], Ul = 0, Me = null, wl = 1, $l = "";
  function se(t, l) {
    Za[ja++] = Cu, Za[ja++] = Bn, Bn = t, Cu = l;
  }
  function Xr(t, l, e) {
    Cl[Ul++] = wl, Cl[Ul++] = $l, Cl[Ul++] = Me, Me = t;
    var a = wl;
    t = $l;
    var u = 32 - hl(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - hl(l) + u;
    if (30 < n) {
      var c = u - u % 5;
      n = (a & (1 << c) - 1).toString(32), a >>= c, u -= c, wl = 1 << 32 - hl(l) + u | e << u | a, $l = n + t;
    } else
      wl = 1 << n | e << u | a, $l = t;
  }
  function xn(t) {
    t.return !== null && (se(t, 1), Xr(t, 1, 0));
  }
  function Ai(t) {
    for (; t === Bn; )
      Bn = Za[--ja], Za[ja] = null, Cu = Za[--ja], Za[ja] = null;
    for (; t === Me; )
      Me = Cl[--Ul], Cl[Ul] = null, $l = Cl[--Ul], Cl[Ul] = null, wl = Cl[--Ul], Cl[Ul] = null;
  }
  function Qr(t, l) {
    Cl[Ul++] = wl, Cl[Ul++] = $l, Cl[Ul++] = Me, wl = l.id, $l = l.overflow, Me = t;
  }
  var jt = null, Tt = null, J = !1, De = null, Hl = !1, Mi = Error(h(519));
  function Ce(t) {
    var l = Error(
      h(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Uu(Dl(l, t)), Mi;
  }
  function Vr(t) {
    var l = t.stateNode, e = t.type, a = t.memoizedProps;
    switch (l[Kt] = t, l[cl] = a, e) {
      case "dialog":
        k("cancel", l), k("close", l);
        break;
      case "iframe":
      case "object":
      case "embed":
        k("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Pu.length; e++)
          k(Pu[e], l);
        break;
      case "source":
        k("error", l);
        break;
      case "img":
      case "image":
      case "link":
        k("error", l), k("load", l);
        break;
      case "details":
        k("toggle", l);
        break;
      case "input":
        k("invalid", l), lr(
          l,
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
        k("invalid", l);
        break;
      case "textarea":
        k("invalid", l), ar(l, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || l.textContent === "" + e || a.suppressHydrationWarning === !0 || r0(l.textContent, e) ? (a.popover != null && (k("beforetoggle", l), k("toggle", l)), a.onScroll != null && k("scroll", l), a.onScrollEnd != null && k("scrollend", l), a.onClick != null && (l.onclick = Jl), l = !0) : l = !1, l || Ce(t, !0);
  }
  function Gn(t) {
    for (jt = t.return; jt; )
      switch (jt.tag) {
        case 5:
        case 31:
        case 13:
          Hl = !1;
          return;
        case 27:
        case 3:
          Hl = !0;
          return;
        default:
          jt = jt.return;
      }
  }
  function Xa(t) {
    if (t !== jt) return !1;
    if (!J) return Gn(t), J = !0, !1;
    var l = t.tag, e;
    if ((e = l !== 3 && l !== 27) && ((e = l === 5) && (e = t.type, e = !(e !== "form" && e !== "button") || no(t.type, t.memoizedProps)), e = !e), e && Tt && Ce(t), Gn(t), l === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(h(317));
      Tt = D0(t);
    } else if (l === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(h(317));
      Tt = D0(t);
    } else
      l === 27 ? (l = Tt, Je(t.type) ? (t = yo, yo = null, Tt = t) : Tt = l) : Tt = jt ? ql(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ia() {
    Tt = jt = null, J = !1;
  }
  function Di() {
    var t = De;
    return t !== null && (rl === null ? rl = t : rl.push.apply(
      rl,
      t
    ), De = null), t;
  }
  function Uu(t) {
    De === null ? De = [t] : De.push(t);
  }
  var Ci = Ll(null), fa = null, me = null;
  function Ue(t, l, e) {
    bt(Ci, l._currentValue), l._currentValue = e;
  }
  function de(t) {
    t._currentValue = Ci.current, Lt(Ci);
  }
  function Zn(t, l, e) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & l) !== l ? (t.childLanes |= l, a !== null && (a.childLanes |= l)) : a !== null && (a.childLanes & l) !== l && (a.childLanes |= l), t === e) break;
      t = t.return;
    }
  }
  function Ui(t, l, e, a) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var c = u.child;
        n = n.firstContext;
        t: for (; n !== null; ) {
          var i = n;
          n = u;
          for (var o = 0; o < l.length; o++)
            if (i.context === l[o]) {
              n.lanes |= e, i = n.alternate, i !== null && (i.lanes |= e), Zn(
                n.return,
                e,
                t
              ), a || (c = null);
              break t;
            }
          n = i.next;
        }
      } else if (u.tag === 18) {
        if (c = u.return, c === null) throw Error(h(341));
        c.lanes |= e, n = c.alternate, n !== null && (n.lanes |= e), Zn(c, e, t), c = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, c = u.alternate, c !== null && (c.lanes |= e), Zn(
          u.return,
          e,
          t
        ), c = u.child, c = c !== null ? c.sibling : null) : c = u.child;
      if (c !== null) c.return = u;
      else
        for (c = u; c !== null; ) {
          if (c === t) {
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
  function oa(t, l, e, a) {
    t = null;
    for (var u = l, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var c = u.alternate;
        if (c === null) throw Error(h(387));
        if (c = c.memoizedProps, c !== null) {
          var i = u.type;
          El(u.pendingProps.value, c.value) || (t !== null ? t.push(i) : t = [i]);
        }
      } else if (u === mn.current) {
        if (c = u.alternate, c === null) throw Error(h(387));
        c.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(mu) : t = [mu]);
      }
      u = u.return;
    }
    return t !== null && Ui(
      l,
      t,
      e,
      a
    ), l.flags |= 262144, t !== null;
  }
  function jn(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!El(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function ra(t) {
    fa = t, me = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Jt(t) {
    return Lr(fa, t);
  }
  function Xn(t, l) {
    return fa === null && ra(t), Lr(t, l);
  }
  function Lr(t, l) {
    var e = l._currentValue;
    if (l = { context: l, memoizedValue: e, next: null }, me === null) {
      if (t === null) throw Error(h(308));
      me = l, t.dependencies = { lanes: 0, firstContext: l }, t.flags |= 524288;
    } else me = me.next = l;
    return e;
  }
  var z1 = typeof AbortController < "u" ? AbortController : function() {
    var t = [], l = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      l.aborted = !0, t.forEach(function(e) {
        return e();
      });
    };
  }, N1 = b.unstable_scheduleCallback, _1 = b.unstable_NormalPriority, Ut = {
    $$typeof: Gt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Hi() {
    return {
      controller: new z1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Hu(t) {
    t.refCount--, t.refCount === 0 && N1(_1, function() {
      t.controller.abort();
    });
  }
  function Kr(t, l) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var e = t.transitionTypes;
      for (e === null && (e = t.transitionTypes = []), t = 0; t < l.length; t++) {
        var a = l[t];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Ru = null;
  function O1(t) {
    var l = t.transitionTypes;
    return t.transitionTypes = null, l;
  }
  var qu = null, Ri = 0, sa = 0, Qa = null;
  function A1(t, l) {
    if (qu === null) {
      var e = qu = [];
      Ri = 0, sa = Wf(), Qa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Ri++, l.then(Jr, Jr), l;
  }
  function Jr() {
    if (--Ri === 0 && (Ru = null, qu !== null)) {
      Qa !== null && (Qa.status = "fulfilled");
      var t = qu;
      qu = null, sa = 0, Qa = null;
      for (var l = 0; l < t.length; l++) (0, t[l])();
    }
  }
  function M1(t, l) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = l;
        for (var u = 0; u < e.length; u++) (0, e[u])(l);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var wr = U.S;
  U.S = function(t, l) {
    if (Zm = vl(), typeof l == "object" && l !== null && typeof l.then == "function" && A1(t, l), Ru !== null)
      for (var e = cu; e !== null; )
        Kr(e, Ru), e = e.next;
    if (e = t.types, e !== null) {
      for (var a = cu; a !== null; )
        Kr(a, e), a = a.next;
      if (sa !== 0) {
        a = Ru, a === null && (a = Ru = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    wr !== null && wr(t, l);
  };
  var ma = Ll(null);
  function qi() {
    var t = ma.current;
    return t !== null ? t : Et.pooledCache;
  }
  function Qn(t, l) {
    l === null ? bt(ma, ma.current) : bt(ma, l.pool);
  }
  function $r() {
    var t = qi();
    return t === null ? null : { parent: Ut._currentValue, pool: t };
  }
  var Va = Error(h(460)), Yi = Error(h(474)), Vn = Error(h(542)), Ln = { then: function() {
  } };
  function kr(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Wr(t, l, e) {
    switch (e = t[e], e === void 0 ? t.push(l) : e !== l && (l.then(Jl, Jl), l = e), l.status) {
      case "fulfilled":
        return l.value;
      case "rejected":
        throw t = l.reason, Ir(t), t === void 0 && !("reason" in l) ? Error(h(600)) : t;
      default:
        if (typeof l.status == "string") l.then(Jl, Jl);
        else {
          if (t = Et, t !== null && 100 < t.shellSuspendCounter)
            throw Error(h(482));
          t = l, t.status = "pending", t.then(
            function(a) {
              if (l.status === "pending") {
                var u = l;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (l.status === "pending") {
                var u = l;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (l.status) {
          case "fulfilled":
            return l.value;
          case "rejected":
            throw t = l.reason, Ir(t), t;
        }
        throw va = l, Va;
    }
  }
  function da(t) {
    try {
      var l = t._init;
      return l(t._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (va = e, Va) : e;
    }
  }
  var va = null;
  function Fr() {
    if (va === null) throw Error(h(459));
    var t = va;
    return va = null, t;
  }
  function Ir(t) {
    if (t === Va || t === Vn)
      throw Error(h(483));
  }
  var La = null, Yu = 0;
  function Kn(t) {
    var l = Yu;
    return Yu += 1, La === null && (La = []), Wr(La, t, l);
  }
  function He(t, l) {
    l = l.props.ref, t.ref = l !== void 0 ? l : null;
  }
  function Jn(t, l) {
    throw l.$$typeof === nt ? Error(h(525)) : (t = Object.prototype.toString.call(l), Error(
      h(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(l).join(", ") + "}" : t
      )
    ));
  }
  function Pr(t) {
    function l(d, r) {
      if (t) {
        var y = d.deletions;
        y === null ? (d.deletions = [r], d.flags |= 16) : y.push(r);
      }
    }
    function e(d, r) {
      if (!t) return null;
      for (; r !== null; )
        l(d, r), r = r.sibling;
      return null;
    }
    function a(d) {
      for (var r = /* @__PURE__ */ new Map(); d !== null; )
        d.key === null ? r.set(d.index, d) : r.set(d.key, d), d = d.sibling;
      return r;
    }
    function u(d, r) {
      return d = re(d, r), d.index = 0, d.sibling = null, d;
    }
    function n(d, r, y) {
      return d.index = y, t ? (y = d.alternate, y !== null ? (y = y.index, y < r ? (d.flags |= 2, r) : y) : (d.flags |= 134217730, r)) : (d.flags |= 1048576, r);
    }
    function c(d) {
      return t && d.alternate === null && (d.flags |= 134217730), d;
    }
    function i(d, r, y, T) {
      return r === null || r.tag !== 6 ? (r = _i(y, d.mode, T), r.return = d, r) : (r = u(r, y), r.return = d, r);
    }
    function o(d, r, y, T) {
      var D = y.type;
      return D === Ol ? (d = E(
        d,
        r,
        y.props.children,
        T,
        y.key
      ), He(d, y), d) : r !== null && (r.elementType === D || typeof D == "object" && D !== null && D.$$typeof === ot && da(D) === r.type) ? (r = u(r, y.props), He(r, y), r.return = d, r) : (r = Yn(
        y.type,
        y.key,
        y.props,
        null,
        d.mode,
        T
      ), He(r, y), r.return = d, r);
    }
    function v(d, r, y, T) {
      return r === null || r.tag !== 4 || r.stateNode.containerInfo !== y.containerInfo || r.stateNode.implementation !== y.implementation ? (r = Oi(y, d.mode, T), r.return = d, r) : (r = u(r, y.children || []), r.return = d, r);
    }
    function E(d, r, y, T, D) {
      return r === null || r.tag !== 7 ? (r = ca(
        y,
        d.mode,
        T,
        D
      ), r.return = d, r) : (r = u(r, y), r.return = d, r);
    }
    function p(d, r, y) {
      if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint")
        return r = _i(
          "" + r,
          d.mode,
          y
        ), r.return = d, r;
      if (typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case Vl:
            return y = Yn(
              r.type,
              r.key,
              r.props,
              null,
              d.mode,
              y
            ), He(y, r), y.return = d, y;
          case _l:
            return r = Oi(
              r,
              d.mode,
              y
            ), r.return = d, r;
          case ot:
            return r = da(r), p(d, r, y);
        }
        if (ct(r) || B(r))
          return r = ca(
            r,
            d.mode,
            y,
            null
          ), r.return = d, r;
        if (typeof r.then == "function")
          return p(d, Kn(r), y);
        if (r.$$typeof === Gt)
          return p(
            d,
            Xn(d, r),
            y
          );
        Jn(d, r);
      }
      return null;
    }
    function m(d, r, y, T) {
      var D = r !== null ? r.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return D !== null ? null : i(d, r, "" + y, T);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Vl:
            return y.key === D ? o(d, r, y, T) : null;
          case _l:
            return y.key === D ? v(d, r, y, T) : null;
          case ot:
            return y = da(y), m(d, r, y, T);
        }
        if (ct(y) || B(y))
          return D !== null ? null : E(d, r, y, T, null);
        if (typeof y.then == "function")
          return m(
            d,
            r,
            Kn(y),
            T
          );
        if (y.$$typeof === Gt)
          return m(
            d,
            r,
            Xn(d, y),
            T
          );
        Jn(d, y);
      }
      return null;
    }
    function g(d, r, y, T, D) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return d = d.get(y) || null, i(r, d, "" + T, D);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Vl:
            return d = d.get(
              T.key === null ? y : T.key
            ) || null, o(r, d, T, D);
          case _l:
            return d = d.get(
              T.key === null ? y : T.key
            ) || null, v(r, d, T, D);
          case ot:
            return T = da(T), g(
              d,
              r,
              y,
              T,
              D
            );
        }
        if (ct(T) || B(T))
          return d = d.get(y) || null, E(r, d, T, D, null);
        if (typeof T.then == "function")
          return g(
            d,
            r,
            y,
            Kn(T),
            D
          );
        if (T.$$typeof === Gt)
          return g(
            d,
            r,
            y,
            Xn(r, T),
            D
          );
        Jn(r, T);
      }
      return null;
    }
    function _(d, r, y, T) {
      for (var D = null, F = null, q = r, x = r = 0, qt = null; q !== null && x < y.length; x++) {
        q.index > x ? (qt = q, q = null) : qt = q.sibling;
        var P = m(
          d,
          q,
          y[x],
          T
        );
        if (P === null) {
          q === null && (q = qt);
          break;
        }
        t && q && P.alternate === null && l(d, q), r = n(P, r, x), F === null ? D = P : F.sibling = P, F = P, q = qt;
      }
      if (x === y.length)
        return e(d, q), J && se(d, x), D;
      if (q === null) {
        for (; x < y.length; x++)
          q = p(d, y[x], T), q !== null && (r = n(
            q,
            r,
            x
          ), F === null ? D = q : F.sibling = q, F = q);
        return J && se(d, x), D;
      }
      for (q = a(q); x < y.length; x++)
        qt = g(
          q,
          d,
          x,
          y[x],
          T
        ), qt !== null && (t && (P = qt.alternate, P !== null && q.delete(P.key === null ? x : P.key)), r = n(
          qt,
          r,
          x
        ), F === null ? D = qt : F.sibling = qt, F = qt);
      return t && q.forEach(function(Fe) {
        return l(d, Fe);
      }), J && se(d, x), D;
    }
    function C(d, r, y, T) {
      if (y == null) throw Error(h(151));
      for (var D = null, F = null, q = r, x = r = 0, qt = null, P = y.next(); q !== null && !P.done; x++, P = y.next()) {
        q.index > x ? (qt = q, q = null) : qt = q.sibling;
        var Fe = m(d, q, P.value, T);
        if (Fe === null) {
          q === null && (q = qt);
          break;
        }
        t && q && Fe.alternate === null && l(d, q), r = n(Fe, r, x), F === null ? D = Fe : F.sibling = Fe, F = Fe, q = qt;
      }
      if (P.done)
        return e(d, q), J && se(d, x), D;
      if (q === null) {
        for (; !P.done; x++, P = y.next())
          P = p(d, P.value, T), P !== null && (r = n(P, r, x), F === null ? D = P : F.sibling = P, F = P);
        return J && se(d, x), D;
      }
      for (q = a(q); !P.done; x++, P = y.next())
        P = g(q, d, x, P.value, T), P !== null && (t && (qt = P.alternate, qt !== null && q.delete(
          qt.key === null ? x : qt.key
        )), r = n(P, r, x), F === null ? D = P : F.sibling = P, F = P);
      return t && q.forEach(function(fy) {
        return l(d, fy);
      }), J && se(d, x), D;
    }
    function L(d, r, y, T) {
      if (typeof y == "object" && y !== null && y.type === Ol && y.key === null && y.props.ref === void 0 && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Vl:
            t: {
              for (var D = y.key; r !== null; ) {
                if (r.key === D) {
                  if (D = y.type, D === Ol) {
                    if (r.tag === 7) {
                      e(
                        d,
                        r.sibling
                      ), T = u(
                        r,
                        y.props.children
                      ), He(T, y), T.return = d, d = T;
                      break t;
                    }
                  } else if (r.elementType === D || typeof D == "object" && D !== null && D.$$typeof === ot && da(D) === r.type) {
                    e(
                      d,
                      r.sibling
                    ), T = u(r, y.props), He(T, y), T.return = d, d = T;
                    break t;
                  }
                  e(d, r);
                  break;
                } else l(d, r);
                r = r.sibling;
              }
              y.type === Ol ? (T = ca(
                y.props.children,
                d.mode,
                T,
                y.key
              ), He(T, y), T.return = d, d = T) : (T = Yn(
                y.type,
                y.key,
                y.props,
                null,
                d.mode,
                T
              ), He(T, y), T.return = d, d = T);
            }
            return c(d);
          case _l:
            t: {
              for (D = y.key; r !== null; ) {
                if (r.key === D)
                  if (r.tag === 4 && r.stateNode.containerInfo === y.containerInfo && r.stateNode.implementation === y.implementation) {
                    e(
                      d,
                      r.sibling
                    ), T = u(r, y.children || []), T.return = d, d = T;
                    break t;
                  } else {
                    e(d, r);
                    break;
                  }
                else l(d, r);
                r = r.sibling;
              }
              T = Oi(y, d.mode, T), T.return = d, d = T;
            }
            return c(d);
          case ot:
            return y = da(y), L(
              d,
              r,
              y,
              T
            );
        }
        if (ct(y))
          return _(
            d,
            r,
            y,
            T
          );
        if (B(y)) {
          if (D = B(y), typeof D != "function") throw Error(h(150));
          return y = D.call(y), C(
            d,
            r,
            y,
            T
          );
        }
        if (typeof y.then == "function")
          return L(
            d,
            r,
            Kn(y),
            T
          );
        if (y.$$typeof === Gt)
          return L(
            d,
            r,
            Xn(d, y),
            T
          );
        Jn(d, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, r !== null && r.tag === 6 ? (e(d, r.sibling), T = u(r, y), T.return = d, d = T) : (e(d, r), T = _i(y, d.mode, T), T.return = d, d = T), c(d)) : e(d, r);
    }
    return function(d, r, y, T) {
      try {
        Yu = 0;
        var D = L(
          d,
          r,
          y,
          T
        );
        return La = null, D;
      } catch (q) {
        if (q === Va || q === Vn) throw q;
        var F = il(29, q, null, d.mode);
        return F.lanes = T, F.return = d, F;
      }
    };
  }
  var ya = Pr(!0), ts = Pr(!1), Re = !1;
  function Bi(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function xi(t, l) {
    t = t.updateQueue, l.updateQueue === t && (l.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function qe(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ye(t, l, e) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (it & 2) !== 0) {
      var u = a.pending;
      return u === null ? l.next = l : (l.next = u.next, u.next = l), a.pending = l, l = qn(t), xr(t, null, e), l;
    }
    return Rn(t, a, l, e), qn(t);
  }
  function Bu(t, l, e) {
    if (l = l.updateQueue, l !== null && (l = l.shared, (e & 4194048) !== 0)) {
      var a = l.lanes;
      a &= t.pendingLanes, e |= a, l.lanes = e, Xo(t, e);
    }
  }
  function Gi(t, l) {
    var e = t.updateQueue, a = t.alternate;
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
        n === null ? u = n = l : n = n.next = l;
      } else u = n = l;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = e;
      return;
    }
    t = e.lastBaseUpdate, t === null ? e.firstBaseUpdate = l : t.next = l, e.lastBaseUpdate = l;
  }
  var Zi = !1;
  function xu() {
    if (Zi) {
      var t = Qa;
      if (t !== null) throw t;
    }
  }
  function Gu(t, l, e, a) {
    Zi = !1;
    var u = t.updateQueue;
    Re = !1;
    var n = u.firstBaseUpdate, c = u.lastBaseUpdate, i = u.shared.pending;
    if (i !== null) {
      u.shared.pending = null;
      var o = i, v = o.next;
      o.next = null, c === null ? n = v : c.next = v, c = o;
      var E = t.alternate;
      E !== null && (E = E.updateQueue, i = E.lastBaseUpdate, i !== c && (i === null ? E.firstBaseUpdate = v : i.next = v, E.lastBaseUpdate = o));
    }
    if (n !== null) {
      var p = u.baseState;
      c = 0, E = v = o = null, i = n;
      do {
        var m = i.lane & -536870913, g = m !== i.lane;
        if (g ? (W & m) === m : (a & m) === m) {
          m !== 0 && m === sa && (Zi = !0), E !== null && (E = E.next = {
            lane: 0,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          });
          t: {
            var _ = t, C = i;
            m = l;
            var L = e;
            switch (C.tag) {
              case 1:
                if (_ = C.payload, typeof _ == "function") {
                  p = _.call(L, p, m);
                  break t;
                }
                p = _;
                break t;
              case 3:
                _.flags = _.flags & -65537 | 128;
              case 0:
                if (_ = C.payload, m = typeof _ == "function" ? _.call(L, p, m) : _, m == null) break t;
                p = w({}, p, m);
                break t;
              case 2:
                Re = !0;
            }
          }
          m = i.callback, m !== null && (t.flags |= 64, g && (t.flags |= 8192), g = u.callbacks, g === null ? u.callbacks = [m] : g.push(m));
        } else
          g = {
            lane: m,
            tag: i.tag,
            payload: i.payload,
            callback: i.callback,
            next: null
          }, E === null ? (v = E = g, o = p) : E = E.next = g, c |= m;
        if (i = i.next, i === null) {
          if (i = u.shared.pending, i === null)
            break;
          g = i, i = g.next, g.next = null, u.lastBaseUpdate = g, u.shared.pending = null;
        }
      } while (!0);
      E === null && (o = p), u.baseState = o, u.firstBaseUpdate = v, u.lastBaseUpdate = E, n === null && (u.shared.lanes = 0), Qe |= c, t.lanes = c, t.memoizedState = p;
    }
  }
  function ls(t, l) {
    if (typeof t != "function")
      throw Error(h(191, t));
    t.call(l);
  }
  function es(t, l) {
    var e = t.callbacks;
    if (e !== null)
      for (t.callbacks = null, t = 0; t < e.length; t++)
        ls(e[t], l);
  }
  var Be = Ll(null), wn = Ll(0);
  function as(t, l) {
    t = Ee, bt(wn, t), bt(Be, l), Ee = t | l.baseLanes;
  }
  function ji() {
    bt(wn, Ee), bt(Be, Be.current);
  }
  function Xi() {
    Ee = wn.current, Lt(Be), Lt(wn);
  }
  var wt = Ll(null), Pt = null;
  function xe(t) {
    var l = t.alternate;
    bt($t, $t.current & 1), bt(wt, t), Pt === null && (l === null || Be.current !== null || l.memoizedState !== null) && (Pt = t);
  }
  function Qi(t) {
    bt($t, $t.current), bt(wt, t), Pt === null && (Pt = t);
  }
  function us(t) {
    t.tag === 22 ? (bt($t, $t.current), bt(wt, t), Pt === null && (Pt = t)) : Ge();
  }
  function Ge() {
    bt($t, $t.current), bt(wt, wt.current);
  }
  function Sl(t) {
    Lt(wt), Pt === t && (Pt = null), Lt($t);
  }
  var $t = Ll(0);
  function Zu(t, l) {
    bt(wt, wt.current), bt($t, l);
  }
  function Vi(t) {
    Lt($t), Lt(wt), Pt === t && (Pt = null);
  }
  function $n(t) {
    for (var l = t; l !== null; ) {
      if (l.tag === 13) {
        var e = l.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || mo(e) || vo(e)))
          return l;
      } else if (l.tag === 19 && l.memoizedProps.revealOrder !== "independent") {
        if ((l.flags & 128) !== 0) return l;
      } else if (l.child !== null) {
        l.child.return = l, l = l.child;
        continue;
      }
      if (l === t) break;
      for (; l.sibling === null; ) {
        if (l.return === null || l.return === t) return null;
        l = l.return;
      }
      l.sibling.return = l.return, l = l.sibling;
    }
    return null;
  }
  var ve = 0, V = null, yt = null, Ht = null, kn = !1, Ka = !1, ha = !1, Wn = 0, ju = 0, Ja = null, D1 = 0;
  function At() {
    throw Error(h(321));
  }
  function Li(t, l) {
    if (l === null) return !1;
    for (var e = 0; e < l.length && e < t.length; e++)
      if (!El(t[e], l[e])) return !1;
    return !0;
  }
  function Ki(t, l, e, a, u, n) {
    return ve = n, V = l, l.memoizedState = null, l.updateQueue = null, l.lanes = 0, U.H = t === null || t.memoizedState === null ? Xs : Qs, ha = !1, n = e(a, u), ha = !1, Ka && (n = cs(
      l,
      e,
      a,
      u
    )), ns(t), n;
  }
  function ns(t) {
    U.H = ac;
    var l = yt !== null && yt.next !== null;
    if (ve = 0, Ht = yt = V = null, kn = !1, ju = 0, Ja = null, l) throw Error(h(300));
    t === null || Rt || (t = t.dependencies, t !== null && jn(t) && (Rt = !0));
  }
  function cs(t, l, e, a) {
    V = t;
    var u = 0;
    do {
      if (Ka && (Ja = null), ju = 0, Ka = !1, 25 <= u) throw Error(h(301));
      if (u += 1, Ht = yt = null, t.updateQueue != null) {
        var n = t.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      U.H = x1, n = l(e, a);
    } while (Ka);
    return n;
  }
  function C1() {
    var t = U.H, l = t.useState()[0];
    return l = typeof l.then == "function" ? Xu(l) : l, t = t.useState()[0], (yt !== null ? yt.memoizedState : null) !== t && (V.flags |= 1024), l;
  }
  function Ji() {
    var t = Wn !== 0;
    return Wn = 0, t;
  }
  function wi(t, l, e) {
    l.updateQueue = t.updateQueue, l.flags &= -2053, t.lanes &= ~e;
  }
  function $i(t) {
    if (kn) {
      for (t = t.memoizedState; t !== null; ) {
        var l = t.queue;
        l !== null && (l.pending = null), t = t.next;
      }
      kn = !1;
    }
    ve = 0, Ht = yt = V = null, Ka = !1, ju = Wn = 0, Ja = null;
  }
  function el() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ht === null ? V.memoizedState = Ht = t : Ht = Ht.next = t, Ht;
  }
  function Dt() {
    if (yt === null) {
      var t = V.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = yt.next;
    var l = Ht === null ? V.memoizedState : Ht.next;
    if (l !== null)
      Ht = l, yt = t;
    else {
      if (t === null)
        throw V.alternate === null ? Error(h(467)) : Error(h(310));
      yt = t, t = {
        memoizedState: yt.memoizedState,
        baseState: yt.baseState,
        baseQueue: yt.baseQueue,
        queue: yt.queue,
        next: null
      }, Ht === null ? V.memoizedState = Ht = t : Ht = Ht.next = t;
    }
    return Ht;
  }
  function Fn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Xu(t) {
    var l = ju;
    return ju += 1, Ja === null && (Ja = []), t = Wr(Ja, t, l), l = V, (Ht === null ? l.memoizedState : Ht.next) === null && (l = l.alternate, U.H = l === null || l.memoizedState === null ? Xs : Qs), t;
  }
  function In(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Xu(t);
      if (t.$$typeof === z) return;
      if (t.$$typeof === Gt) return Jt(t);
    }
    throw Error(h(438, String(t)));
  }
  function ki(t) {
    var l = null, e = V.updateQueue;
    if (e !== null && (l = e.memoCache), l == null) {
      var a = V.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (l = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (l == null && (l = { data: [], index: 0 }), e === null && (e = Fn(), V.updateQueue = e), e.memoCache = l, e = l.data[l.index], e === void 0)
      for (e = l.data[l.index] = Array(t), a = 0; a < t; a++)
        e[a] = Pe;
    return l.index++, e;
  }
  function ye(t, l) {
    return typeof l == "function" ? l(t) : l;
  }
  function Pn(t) {
    var l = Dt();
    return Wi(l, yt, t);
  }
  function Wi(t, l, e) {
    var a = t.queue;
    if (a === null) throw Error(h(311));
    a.lastRenderedReducer = e;
    var u = t.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var c = u.next;
        u.next = n.next, n.next = c;
      }
      l.baseQueue = u = n, a.pending = null;
    }
    if (n = t.baseState, u === null) t.memoizedState = n;
    else {
      l = u.next;
      var i = c = null, o = null, v = l, E = !1;
      do {
        var p = v.lane & -536870913;
        if (p !== v.lane ? (W & p) === p : (ve & p) === p) {
          var m = v.revertLane;
          if (m === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }), p === sa && (E = !0);
          else if ((ve & m) === m) {
            v = v.next, m === sa && (E = !0);
            continue;
          } else
            p = {
              lane: 0,
              revertLane: v.revertLane,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }, o === null ? (i = o = p, c = n) : o = o.next = p, V.lanes |= m, Qe |= m;
          p = v.action, ha && e(n, p), n = v.hasEagerState ? v.eagerState : e(n, p);
        } else
          m = {
            lane: p,
            revertLane: v.revertLane,
            gesture: v.gesture,
            action: v.action,
            hasEagerState: v.hasEagerState,
            eagerState: v.eagerState,
            next: null
          }, o === null ? (i = o = m, c = n) : o = o.next = m, V.lanes |= p, Qe |= p;
        v = v.next;
      } while (v !== null && v !== l);
      if (o === null ? c = n : o.next = i, !El(n, t.memoizedState) && (Rt = !0, E && (e = Qa, e !== null)))
        throw e;
      t.memoizedState = n, t.baseState = c, t.baseQueue = o, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function Fi(t) {
    var l = Dt(), e = l.queue;
    if (e === null) throw Error(h(311));
    e.lastRenderedReducer = t;
    var a = e.dispatch, u = e.pending, n = l.memoizedState;
    if (u !== null) {
      e.pending = null;
      var c = u = u.next;
      do
        n = t(n, c.action), c = c.next;
      while (c !== u);
      El(n, l.memoizedState) || (Rt = !0), l.memoizedState = n, l.baseQueue === null && (l.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function is(t, l, e) {
    var a = V, u = Dt(), n = J;
    if (n) {
      if (e === void 0) throw Error(h(407));
      e = e();
    } else e = l();
    var c = !El(
      (yt || u).memoizedState,
      e
    );
    if (c && (u.memoizedState = e, Rt = !0), u = u.queue, tf(rs.bind(null, a, u, t), [
      t
    ]), t = u.getSnapshot !== l || c || Ht !== null && (Ht.memoizedState.tag & 1) !== 0, wa(
      t ? 9 : 8,
      { destroy: void 0 },
      os.bind(null, a, u, e, l),
      null
    ), t) {
      if (a.flags |= 2048, Et === null) throw Error(h(349));
      n || (ve & 127) !== 0 || fs(a, l, e);
    }
    return e;
  }
  function fs(t, l, e) {
    t.flags |= 16384, t = { getSnapshot: l, value: e }, l = V.updateQueue, l === null ? (l = Fn(), V.updateQueue = l, l.stores = [t]) : (e = l.stores, e === null ? l.stores = [t] : e.push(t));
  }
  function os(t, l, e, a) {
    l.value = e, l.getSnapshot = a, ss(l) && ms(t);
  }
  function rs(t, l, e) {
    return e(function() {
      ss(l) && ms(t);
    });
  }
  function ss(t) {
    var l = t.getSnapshot;
    t = t.value;
    try {
      var e = l();
      return !El(t, e);
    } catch {
      return !0;
    }
  }
  function ms(t) {
    var l = na(t, 2);
    l !== null && sl(l, t, 2);
  }
  function Ii(t) {
    var l = el();
    if (typeof t == "function") {
      var e = t;
      if (t = e(), ha) {
        _e(!0);
        try {
          e();
        } finally {
          _e(!1);
        }
      }
    }
    return l.memoizedState = l.baseState = t, l.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ye,
      lastRenderedState: t
    }, l;
  }
  function ds(t, l, e, a) {
    return t.baseState = e, Wi(
      t,
      yt,
      typeof a == "function" ? a : ye
    );
  }
  function U1(t, l, e, a, u) {
    if (ec(t)) throw Error(h(485));
    if (t = l.action, t !== null) {
      var n = {
        payload: u,
        action: t,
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
      U.T !== null ? e(!0) : n.isTransition = !1, a(n), e = l.pending, e === null ? (n.next = l.pending = n, vs(l, n)) : (n.next = e.next, l.pending = e.next = n);
    }
  }
  function vs(t, l) {
    var e = l.action, a = l.payload, u = t.state;
    if (l.isTransition) {
      var n = U.T, c = {};
      c.types = n !== null ? n.types : null, U.T = c;
      try {
        var i = e(u, a), o = U.S;
        o !== null && o(c, i), ys(t, l, i);
      } catch (v) {
        Pi(t, l, v);
      } finally {
        n !== null && c.types !== null && (n.types = c.types), U.T = n;
      }
    } else
      try {
        n = e(u, a), ys(t, l, n);
      } catch (v) {
        Pi(t, l, v);
      }
  }
  function ys(t, l, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        hs(t, l, a);
      },
      function(a) {
        return Pi(t, l, a);
      }
    ) : hs(t, l, e);
  }
  function hs(t, l, e) {
    l.status = "fulfilled", l.value = e, gs(l), t.state = e, l = t.pending, l !== null && (e = l.next, e === l ? t.pending = null : (e = e.next, l.next = e, vs(t, e)));
  }
  function Pi(t, l, e) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        l.status = "rejected", l.reason = e, gs(l), l = l.next;
      while (l !== a);
    }
    t.action = null;
  }
  function gs(t) {
    t = t.listeners;
    for (var l = 0; l < t.length; l++) (0, t[l])();
  }
  function Es(t, l) {
    return l;
  }
  function Ss(t, l) {
    if (J) {
      var e = Et.formState;
      if (e !== null) {
        t: {
          var a = V;
          if (J) {
            if (Tt) {
              l: {
                for (var u = Tt, n = Hl; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break l;
                  }
                  if (u = ql(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break l;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                Tt = ql(
                  u.nextSibling
                ), a = u.data === "F!";
                break t;
              }
            }
            Ce(a);
          }
          a = !1;
        }
        a && (l = e[0]);
      }
    }
    return e = el(), e.memoizedState = e.baseState = l, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Es,
      lastRenderedState: l
    }, e.queue = a, e = Gs.bind(
      null,
      V,
      a
    ), a.dispatch = e, a = Ii(!1), n = nf.bind(
      null,
      V,
      !1,
      a.queue
    ), a = el(), u = {
      state: l,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = u, e = U1.bind(
      null,
      V,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = t, [l, e, !1];
  }
  function bs(t) {
    var l = Dt();
    return Ts(l, yt, t);
  }
  function Ts(t, l, e) {
    if (l = Wi(
      t,
      l,
      Es
    )[0], t = Pn(ye)[0], typeof l == "object" && l !== null && typeof l.then == "function")
      try {
        var a = Xu(l);
      } catch (c) {
        throw c === Va ? Vn : c;
      }
    else a = l;
    l = Dt();
    var u = l.queue, n = u.dispatch;
    return e !== l.memoizedState && (V.flags |= 2048, wa(
      9,
      { destroy: void 0 },
      H1.bind(null, u, e),
      null
    )), [a, n, t];
  }
  function H1(t, l) {
    t.action = l;
  }
  function ps(t) {
    var l = Dt(), e = yt;
    if (e !== null)
      return Ts(l, e, t);
    Dt(), l = l.memoizedState, e = Dt();
    var a = e.queue.dispatch;
    return e.memoizedState = t, [l, a, !1];
  }
  function wa(t, l, e, a) {
    return t = { tag: t, create: e, deps: a, inst: l, next: null }, l = V.updateQueue, l === null && (l = Fn(), V.updateQueue = l), e = l.lastEffect, e === null ? l.lastEffect = t.next = t : (a = e.next, e.next = t, t.next = a, l.lastEffect = t), t;
  }
  function zs() {
    return Dt().memoizedState;
  }
  function tc(t, l, e, a) {
    var u = el();
    V.flags |= t, u.memoizedState = wa(
      1 | l,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function lc(t, l, e, a) {
    var u = Dt();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    yt !== null && a !== null && Li(a, yt.memoizedState.deps) ? u.memoizedState = wa(l, n, e, a) : (V.flags |= t, u.memoizedState = wa(
      1 | l,
      n,
      e,
      a
    ));
  }
  function Ns(t, l) {
    tc(8390656, 8, t, l);
  }
  function tf(t, l) {
    lc(2048, 8, t, l);
  }
  function R1(t) {
    V.flags |= 4;
    var l = V.updateQueue;
    if (l === null)
      l = Fn(), V.updateQueue = l, l.events = [t];
    else {
      var e = l.events;
      e === null ? l.events = [t] : e.push(t);
    }
  }
  function _s(t) {
    var l = Dt().memoizedState;
    return R1({ ref: l, nextImpl: t }), function() {
      if ((it & 2) !== 0) throw Error(h(440));
      return l.impl.apply(void 0, arguments);
    };
  }
  function Os(t, l) {
    return lc(4, 2, t, l);
  }
  function As(t, l) {
    return lc(4, 4, t, l);
  }
  function Ms(t, l) {
    if (typeof l == "function") {
      t = t();
      var e = l(t);
      return function() {
        typeof e == "function" ? e() : l(null);
      };
    }
    if (l != null)
      return t = t(), l.current = t, function() {
        l.current = null;
      };
  }
  function Ds(t, l, e) {
    e = e != null ? e.concat([t]) : null, lc(4, 4, Ms.bind(null, l, t), e);
  }
  function lf() {
  }
  function Cs(t, l) {
    var e = Dt();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    return l !== null && Li(l, a[1]) ? a[0] : (e.memoizedState = [t, l], t);
  }
  function Us(t, l) {
    var e = Dt();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    if (l !== null && Li(l, a[1]))
      return a[0];
    if (a = t(), ha) {
      _e(!0);
      try {
        t();
      } finally {
        _e(!1);
      }
    }
    return e.memoizedState = [a, l], a;
  }
  function ef(t, l, e) {
    return e === void 0 || (ve & 1073741824) !== 0 && (W & 261930) === 0 ? t.memoizedState = l : (t.memoizedState = e, t = Xm(), V.lanes |= t, Qe |= t, e);
  }
  function Hs(t, l, e, a) {
    return El(e, l) ? e : Be.current !== null ? (t = ef(t, e, a), El(t, l) || (Rt = !0), t) : (ve & 106) === 0 || (ve & 1073741824) !== 0 && (W & 261930) === 0 ? (Rt = !0, t.memoizedState = e) : (t = Xm(), V.lanes |= t, Qe |= t, l);
  }
  function Rs(t, l, e, a, u) {
    var n = X.p;
    X.p = n !== 0 && 8 > n ? n : 8;
    var c = U.T, i = {};
    i.types = c !== null ? c.types : null, U.T = i, nf(t, !1, l, e);
    try {
      var o = u(), v = U.S;
      if (v !== null && v(i, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var E = M1(
          o,
          a
        );
        Qu(
          t,
          l,
          E,
          zl(t)
        );
      } else
        Qu(
          t,
          l,
          a,
          zl(t)
        );
    } catch (p) {
      Qu(
        t,
        l,
        { then: function() {
        }, status: "rejected", reason: p },
        zl()
      );
    } finally {
      X.p = n, c !== null && i.types !== null && (c.types = i.types), U.T = c;
    }
  }
  function q1() {
  }
  function af(t, l, e, a) {
    if (t.tag !== 5) throw Error(h(476));
    var u = qs(t).queue;
    Rs(
      t,
      u,
      l,
      ue,
      e === null ? q1 : function() {
        return Ys(t), e(a);
      }
    );
  }
  function qs(t) {
    var l = t.memoizedState;
    if (l !== null) return l;
    l = {
      memoizedState: ue,
      baseState: ue,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ye,
        lastRenderedState: ue
      },
      next: null
    };
    var e = {};
    return l.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ye,
        lastRenderedState: e
      },
      next: null
    }, t.memoizedState = l, t = t.alternate, t !== null && (t.memoizedState = l), l;
  }
  function Ys(t) {
    var l = qs(t);
    l.next === null && (l = t.alternate.memoizedState), Qu(
      t,
      l.next.queue,
      {},
      zl()
    );
  }
  function uf() {
    return Jt(mu);
  }
  function Bs() {
    return Dt().memoizedState;
  }
  function xs() {
    return Dt().memoizedState;
  }
  function Y1(t) {
    for (var l = t.return; l !== null; ) {
      switch (l.tag) {
        case 24:
        case 3:
          var e = zl();
          t = qe(e);
          var a = Ye(l, t, e);
          a !== null && (sl(a, l, e), Bu(a, l, e)), l = { cache: Hi() }, t.payload = l;
          return;
      }
      l = l.return;
    }
  }
  function B1(t, l, e) {
    var a = zl();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ec(t) ? Zs(l, e) : (e = zi(t, l, e, a), e !== null && (sl(e, t, a), js(e, l, a)));
  }
  function Gs(t, l, e) {
    var a = zl();
    Qu(t, l, e, a);
  }
  function Qu(t, l, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ec(t)) Zs(l, u);
    else {
      var n = t.alternate;
      if (t.lanes === 0 && (n === null || n.lanes === 0) && (n = l.lastRenderedReducer, n !== null))
        try {
          var c = l.lastRenderedState, i = n(c, e);
          if (u.hasEagerState = !0, u.eagerState = i, El(i, c))
            return Rn(t, l, u, 0), Et === null && Hn(), !1;
        } catch {
        }
      if (e = zi(t, l, u, a), e !== null)
        return sl(e, t, a), js(e, l, a), !0;
    }
    return !1;
  }
  function nf(t, l, e, a) {
    if (a = {
      lane: 2,
      revertLane: Wf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ec(t)) {
      if (l) throw Error(h(479));
    } else
      l = zi(
        t,
        e,
        a,
        2
      ), l !== null && sl(l, t, 2);
  }
  function ec(t) {
    var l = t.alternate;
    return t === V || l !== null && l === V;
  }
  function Zs(t, l) {
    Ka = kn = !0;
    var e = t.pending;
    e === null ? l.next = l : (l.next = e.next, e.next = l), t.pending = l;
  }
  function js(t, l, e) {
    if ((e & 4194048) !== 0) {
      var a = l.lanes;
      a &= t.pendingLanes, e |= a, l.lanes = e, Xo(t, e);
    }
  }
  var ac = {
    readContext: Jt,
    use: In,
    useCallback: At,
    useContext: At,
    useEffect: At,
    useImperativeHandle: At,
    useLayoutEffect: At,
    useInsertionEffect: At,
    useMemo: At,
    useReducer: At,
    useRef: At,
    useState: At,
    useDebugValue: At,
    useDeferredValue: At,
    useTransition: At,
    useSyncExternalStore: At,
    useId: At,
    useHostTransitionStatus: At,
    useFormState: At,
    useActionState: At,
    useOptimistic: At,
    useMemoCache: At,
    useCacheRefresh: At,
    useEffectEvent: At
  }, Xs = {
    readContext: Jt,
    use: In,
    useCallback: function(t, l) {
      return el().memoizedState = [
        t,
        l === void 0 ? null : l
      ], t;
    },
    useContext: Jt,
    useEffect: Ns,
    useImperativeHandle: function(t, l, e) {
      e = e != null ? e.concat([t]) : null, tc(
        4194308,
        4,
        Ms.bind(null, l, t),
        e
      );
    },
    useLayoutEffect: function(t, l) {
      return tc(4194308, 4, t, l);
    },
    useInsertionEffect: function(t, l) {
      tc(4, 2, t, l);
    },
    useMemo: function(t, l) {
      var e = el();
      l = l === void 0 ? null : l;
      var a = t();
      if (ha) {
        _e(!0);
        try {
          t();
        } finally {
          _e(!1);
        }
      }
      return e.memoizedState = [a, l], a;
    },
    useReducer: function(t, l, e) {
      var a = el();
      if (e !== void 0) {
        var u = e(l);
        if (ha) {
          _e(!0);
          try {
            e(l);
          } finally {
            _e(!1);
          }
        }
      } else u = l;
      return a.memoizedState = a.baseState = u, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: u
      }, a.queue = t, t = t.dispatch = B1.bind(
        null,
        V,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var l = el();
      return t = { current: t }, l.memoizedState = t;
    },
    useState: function(t) {
      t = Ii(t);
      var l = t.queue, e = Gs.bind(null, V, l);
      return l.dispatch = e, [t.memoizedState, e];
    },
    useDebugValue: lf,
    useDeferredValue: function(t, l) {
      var e = el();
      return ef(e, t, l);
    },
    useTransition: function() {
      var t = Ii(!1);
      return t = Rs.bind(
        null,
        V,
        t.queue,
        !0,
        !1
      ), el().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, l, e) {
      var a = V, u = el();
      if (J) {
        if (e === void 0)
          throw Error(h(407));
        e = e();
      } else {
        if (e = l(), Et === null)
          throw Error(h(349));
        (W & 127) !== 0 || fs(a, l, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: l };
      return u.queue = n, Ns(rs.bind(null, a, n, t), [
        t
      ]), a.flags |= 2048, wa(
        9,
        { destroy: void 0 },
        os.bind(
          null,
          a,
          n,
          e,
          l
        ),
        null
      ), e;
    },
    useId: function() {
      var t = el(), l = Et.identifierPrefix;
      if (J) {
        var e = $l, a = wl;
        e = (a & ~(1 << 32 - hl(a) - 1)).toString(32) + e, l = "_" + l + "R_" + e, e = Wn++, 0 < e && (l += "H" + e.toString(32)), l += "_";
      } else
        e = D1++, l = "_" + l + "r_" + e.toString(32) + "_";
      return t.memoizedState = l;
    },
    useHostTransitionStatus: uf,
    useFormState: Ss,
    useActionState: Ss,
    useOptimistic: function(t) {
      var l = el();
      l.memoizedState = l.baseState = t;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return l.queue = e, l = nf.bind(
        null,
        V,
        !0,
        e
      ), e.dispatch = l, [t, l];
    },
    useMemoCache: ki,
    useCacheRefresh: function() {
      return el().memoizedState = Y1.bind(
        null,
        V
      );
    },
    useEffectEvent: function(t) {
      var l = el(), e = { impl: t };
      return l.memoizedState = e, function() {
        if ((it & 2) !== 0)
          throw Error(h(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Qs = {
    readContext: Jt,
    use: In,
    useCallback: Cs,
    useContext: Jt,
    useEffect: tf,
    useImperativeHandle: Ds,
    useInsertionEffect: Os,
    useLayoutEffect: As,
    useMemo: Us,
    useReducer: Pn,
    useRef: zs,
    useState: function() {
      return Pn(ye);
    },
    useDebugValue: lf,
    useDeferredValue: function(t, l) {
      var e = Dt();
      return Hs(
        e,
        yt.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = Pn(ye)[0], l = Dt().memoizedState;
      return [
        typeof t == "boolean" ? t : Xu(t),
        l
      ];
    },
    useSyncExternalStore: is,
    useId: Bs,
    useHostTransitionStatus: uf,
    useFormState: bs,
    useActionState: bs,
    useOptimistic: function(t, l) {
      var e = Dt();
      return ds(e, yt, t, l);
    },
    useMemoCache: ki,
    useCacheRefresh: xs,
    useEffectEvent: _s
  }, x1 = {
    readContext: Jt,
    use: In,
    useCallback: Cs,
    useContext: Jt,
    useEffect: tf,
    useImperativeHandle: Ds,
    useInsertionEffect: Os,
    useLayoutEffect: As,
    useMemo: Us,
    useReducer: Fi,
    useRef: zs,
    useState: function() {
      return Fi(ye);
    },
    useDebugValue: lf,
    useDeferredValue: function(t, l) {
      var e = Dt();
      return yt === null ? ef(e, t, l) : Hs(
        e,
        yt.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = Fi(ye)[0], l = Dt().memoizedState;
      return [
        typeof t == "boolean" ? t : Xu(t),
        l
      ];
    },
    useSyncExternalStore: is,
    useId: Bs,
    useHostTransitionStatus: uf,
    useFormState: ps,
    useActionState: ps,
    useOptimistic: function(t, l) {
      var e = Dt();
      return yt !== null ? ds(e, yt, t, l) : (e.baseState = t, [t, e.queue.dispatch]);
    },
    useMemoCache: ki,
    useCacheRefresh: xs,
    useEffectEvent: _s
  };
  function cf(t, l, e, a) {
    l = t.memoizedState, e = e(a, l), e = e == null ? l : w({}, l, e), t.memoizedState = e, t.lanes === 0 && (t.updateQueue.baseState = e);
  }
  var ff = {
    enqueueSetState: function(t, l, e) {
      t = t._reactInternals;
      var a = zl(), u = qe(a);
      u.payload = l, e != null && (u.callback = e), l = Ye(t, u, a), l !== null && (sl(l, t, a), Bu(l, t, a));
    },
    enqueueReplaceState: function(t, l, e) {
      t = t._reactInternals;
      var a = zl(), u = qe(a);
      u.tag = 1, u.payload = l, e != null && (u.callback = e), l = Ye(t, u, a), l !== null && (sl(l, t, a), Bu(l, t, a));
    },
    enqueueForceUpdate: function(t, l) {
      t = t._reactInternals;
      var e = zl(), a = qe(e);
      a.tag = 2, l != null && (a.callback = l), l = Ye(t, a, e), l !== null && (sl(l, t, e), Bu(l, t, e));
    }
  };
  function Vs(t, l, e, a, u, n, c) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, n, c) : l.prototype && l.prototype.isPureReactComponent ? !Mu(e, a) || !Mu(u, n) : !0;
  }
  function Ls(t, l, e, a) {
    t = l.state, typeof l.componentWillReceiveProps == "function" && l.componentWillReceiveProps(e, a), typeof l.UNSAFE_componentWillReceiveProps == "function" && l.UNSAFE_componentWillReceiveProps(e, a), l.state !== t && ff.enqueueReplaceState(l, l.state, null);
  }
  function ga(t, l) {
    var e = l;
    if ("ref" in l) {
      e = {};
      for (var a in l)
        a !== "ref" && (e[a] = l[a]);
    }
    if (t = t.defaultProps) {
      e === l && (e = w({}, e));
      for (var u in t)
        e[u] === void 0 && (e[u] = t[u]);
    }
    return e;
  }
  function Ks(t) {
    Un(t);
  }
  function Js(t) {
    console.error(t);
  }
  function ws(t) {
    Un(t);
  }
  function uc(t, l) {
    try {
      var e = t.onUncaughtError;
      e(l.value, { componentStack: l.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function $s(t, l, e) {
    try {
      var a = t.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: l.tag === 1 ? l.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function of(t, l, e) {
    return e = qe(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      uc(t, l);
    }, e;
  }
  function ks(t) {
    return t = qe(t), t.tag = 3, t;
  }
  function Ws(t, l, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      t.payload = function() {
        return u(n);
      }, t.callback = function() {
        $s(l, e, a);
      };
    }
    var c = e.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
      $s(l, e, a), typeof u != "function" && (Ve === null ? Ve = /* @__PURE__ */ new Set([this]) : Ve.add(this));
      var i = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: i !== null ? i : ""
      });
    });
  }
  function G1(t, l, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (l = e.alternate, l !== null && oa(
        l,
        e,
        u,
        !0
      ), e = wt.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return Pt === null ? _c() : e.alternate === null && Mt === 0 && (Mt = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Ln ? e.flags |= 16384 : (l = e.updateQueue, l === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : l.add(a), wf(t, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Ln ? e.flags |= 16384 : (l = e.updateQueue, l === null ? (l = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = l) : (e = l.retryQueue, e === null ? l.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), wf(t, a, u)), !1;
        }
        throw Error(h(435, e.tag));
      }
      return wf(t, a, u), _c(), !1;
    }
    if (J)
      return l = wt.current, l !== null ? ((l.flags & 65536) === 0 && (l.flags |= 256), l.flags |= 65536, l.lanes = u, a !== Mi && (t = Error(h(422), { cause: a }), Uu(Dl(t, e)))) : (a !== Mi && (l = Error(h(423), {
        cause: a
      }), Uu(
        Dl(l, e)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, a = Dl(a, e), u = of(
        t.stateNode,
        a,
        u
      ), Gi(t, u), Mt !== 4 && (Mt = 2)), !1;
    var n = Error(h(520), { cause: a });
    if (n = Dl(n, e), Wu === null ? Wu = [n] : Wu.push(n), Mt !== 4 && (Mt = 2), l === null) return !0;
    a = Dl(a, e), e = l;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, t = u & -u, e.lanes |= t, t = of(e.stateNode, a, t), Gi(e, t), !1;
        case 1:
          if (l = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof l.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Ve === null || !Ve.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = ks(u), Ws(
              u,
              t,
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
  var rf = Error(h(461)), Rt = !1;
  function Bt(t, l, e, a) {
    l.child = t === null ? ts(l, null, e, a) : ya(
      l,
      t.child,
      e,
      a
    );
  }
  function Fs(t, l, e, a, u) {
    e = e.render;
    var n = l.ref;
    if ("ref" in a) {
      var c = {};
      for (var i in a)
        i !== "ref" && (c[i] = a[i]);
    } else c = a;
    return ra(l), a = Ki(
      t,
      l,
      e,
      c,
      n,
      u
    ), i = Ji(), t !== null && !Rt ? (wi(t, l, u), he(t, l, u)) : (J && i && xn(l), l.flags |= 1, Bt(t, l, a, u), l.child);
  }
  function Is(t, l, e, a, u) {
    if (t === null) {
      var n = e.type;
      return typeof n == "function" && !Ni(n) && n.defaultProps === void 0 && e.compare === null ? (l.tag = 15, l.type = n, Ps(
        t,
        l,
        n,
        a,
        u
      )) : (t = Yn(
        e.type,
        null,
        a,
        l,
        l.mode,
        u
      ), t.ref = l.ref, t.return = l, l.child = t);
    }
    if (n = t.child, !Ef(t, u)) {
      var c = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Mu, e(c, a) && t.ref === l.ref)
        return he(t, l, u);
    }
    return l.flags |= 1, t = re(n, a), t.ref = l.ref, t.return = l, l.child = t;
  }
  function Ps(t, l, e, a, u) {
    if (t !== null) {
      var n = t.memoizedProps;
      if (Mu(n, a) && t.ref === l.ref)
        if (Rt = !1, l.pendingProps = a = n, Ef(t, u))
          (t.flags & 131072) !== 0 && (Rt = !0);
        else
          return l.lanes = t.lanes, he(t, l, u);
    }
    return sf(
      t,
      l,
      e,
      a,
      u
    );
  }
  function tm(t, l, e, a) {
    var u = a.children, n = t !== null ? t.memoizedState : null;
    if (t === null && l.stateNode === null && (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((l.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, t !== null) {
          for (a = l.child = t.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, l.child = null;
        return lm(
          t,
          l,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        l.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Qn(
          l,
          n !== null ? n.cachePool : null
        ), n !== null ? as(l, n) : ji(), us(l);
      else
        return a = l.lanes = 536870912, lm(
          t,
          l,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (Qn(l, n.cachePool), as(l, n), Ge(), l.memoizedState = null) : (t !== null && Qn(l, null), ji(), Ge());
    return Bt(t, l, u, e), l.child;
  }
  function Vu(t, l) {
    return t !== null && t.tag === 22 || l.stateNode !== null || (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.sibling;
  }
  function lm(t, l, e, a, u) {
    var n = qi();
    return n = n === null ? null : { parent: Ut._currentValue, pool: n }, l.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, t !== null && Qn(l, null), ji(), us(l), t !== null && oa(t, l, a, !0), l.childLanes = u, null;
  }
  function nc(t, l) {
    return l = cc(
      { mode: l.mode, children: l.children },
      t.mode
    ), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function em(t, l, e) {
    return ya(l, t.child, null, e), t = nc(l, l.pendingProps), t.flags |= 2, Sl(l), l.memoizedState = null, t;
  }
  function Z1(t, l, e) {
    var a = l.pendingProps, u = (l.flags & 128) !== 0;
    if (l.flags &= -129, t === null) {
      if (J) {
        if (a.mode === "hidden")
          return t = nc(l, a), l.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Vu(null, t);
        if (Qi(l), (t = Tt) ? (t = M0(
          t,
          Hl
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: Me !== null ? { id: wl, overflow: $l } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Zr(t), e.return = l, l.child = e, jt = l, Tt = null)) : t = null, t === null) throw Ce(l);
        return l.lanes = 536870912, null;
      }
      return nc(l, a);
    }
    var n = t.memoizedState;
    if (n !== null) {
      var c = n.dehydrated;
      if (Qi(l), u)
        if (l.flags & 256)
          l.flags &= -257, l = em(
            t,
            l,
            e
          );
        else if (l.memoizedState !== null)
          l.child = t.child, l.flags |= 128, l = null;
        else throw Error(h(558));
      else if (Rt || oa(t, l, e, !1), u = (e & t.childLanes) !== 0, Rt || u) {
        if (Be.current === null) {
          if (a = Et, a !== null && (c = Qo(a, e), c !== 0 && c !== n.retryLane))
            throw n.retryLane = c, na(t, c), sl(a, t, c), rf;
          _c();
        }
        l = em(
          t,
          l,
          e
        );
      } else
        t = n.treeContext, Tt = ql(c.nextSibling), jt = l, J = !0, De = null, Hl = !1, t !== null && Qr(l, t), l = nc(l, a), l.flags |= 134221824;
      return l;
    }
    return t = re(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function $a(t, l) {
    var e = l.ref;
    if (e === null)
      t !== null && t.ref !== null && (l.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(h(284));
      (t === null || t.ref !== e) && (l.flags |= 4194816);
    }
  }
  function sf(t, l, e, a, u) {
    return ra(l), e = Ki(
      t,
      l,
      e,
      a,
      void 0,
      u
    ), a = Ji(), t !== null && !Rt ? (wi(t, l, u), he(t, l, u)) : (J && a && xn(l), l.flags |= 1, Bt(t, l, e, u), l.child);
  }
  function am(t, l, e, a, u, n) {
    return ra(l), l.updateQueue = null, e = cs(
      l,
      a,
      e,
      u
    ), ns(t), a = Ji(), t !== null && !Rt ? (wi(t, l, n), he(t, l, n)) : (J && a && xn(l), l.flags |= 1, Bt(t, l, e, n), l.child);
  }
  function um(t, l, e, a, u) {
    if (ra(l), l.stateNode === null) {
      var n = Ga, c = e.contextType;
      typeof c == "object" && c !== null && (n = Jt(c)), n = new e(a, n), l.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ff, l.stateNode = n, n._reactInternals = l, n = l.stateNode, n.props = a, n.state = l.memoizedState, n.refs = {}, Bi(l), c = e.contextType, n.context = typeof c == "object" && c !== null ? Jt(c) : Ga, n.state = l.memoizedState, c = e.getDerivedStateFromProps, typeof c == "function" && (cf(
        l,
        e,
        c,
        a
      ), n.state = l.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (c = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), c !== n.state && ff.enqueueReplaceState(n, n.state, null), Gu(l, a, n, u), xu(), n.state = l.memoizedState), typeof n.componentDidMount == "function" && (l.flags |= 4194308), a = !0;
    } else if (t === null) {
      n = l.stateNode;
      var i = l.memoizedProps, o = ga(e, i);
      n.props = o;
      var v = n.context, E = e.contextType;
      c = Ga, typeof E == "object" && E !== null && (c = Jt(E));
      var p = e.getDerivedStateFromProps;
      E = typeof p == "function" || typeof n.getSnapshotBeforeUpdate == "function", i = l.pendingProps !== i, E || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i || v !== c) && Ls(
        l,
        n,
        a,
        c
      ), Re = !1;
      var m = l.memoizedState;
      n.state = m, Gu(l, a, n, u), xu(), v = l.memoizedState, i || m !== v || Re ? (typeof p == "function" && (cf(
        l,
        e,
        p,
        a
      ), v = l.memoizedState), (o = Re || Vs(
        l,
        e,
        o,
        a,
        m,
        v,
        c
      )) ? (E || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (l.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (l.flags |= 4194308), l.memoizedProps = a, l.memoizedState = v), n.props = a, n.state = v, n.context = c, a = o) : (typeof n.componentDidMount == "function" && (l.flags |= 4194308), a = !1);
    } else {
      n = l.stateNode, xi(t, l), c = l.memoizedProps, E = ga(e, c), n.props = E, p = l.pendingProps, m = n.context, v = e.contextType, o = Ga, typeof v == "object" && v !== null && (o = Jt(v)), i = e.getDerivedStateFromProps, (v = typeof i == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c !== p || m !== o) && Ls(
        l,
        n,
        a,
        o
      ), Re = !1, m = l.memoizedState, n.state = m, Gu(l, a, n, u), xu();
      var g = l.memoizedState;
      c !== p || m !== g || Re || t !== null && t.dependencies !== null && jn(t.dependencies) ? (typeof i == "function" && (cf(
        l,
        e,
        i,
        a
      ), g = l.memoizedState), (E = Re || Vs(
        l,
        e,
        E,
        a,
        m,
        g,
        o
      ) || t !== null && t.dependencies !== null && jn(t.dependencies)) ? (v || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, g, o), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        g,
        o
      )), typeof n.componentDidUpdate == "function" && (l.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (l.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || c === t.memoizedProps && m === t.memoizedState || (l.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && m === t.memoizedState || (l.flags |= 1024), l.memoizedProps = a, l.memoizedState = g), n.props = a, n.state = g, n.context = o, a = E) : (typeof n.componentDidUpdate != "function" || c === t.memoizedProps && m === t.memoizedState || (l.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && m === t.memoizedState || (l.flags |= 1024), a = !1);
    }
    return n = a, $a(t, l), a = (l.flags & 128) !== 0, n || a ? (n = l.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), l.flags |= 1, t !== null && a ? (l.child = ya(
      l,
      t.child,
      null,
      u
    ), l.child = ya(
      l,
      null,
      e,
      u
    )) : Bt(t, l, e, u), l.memoizedState = n.state, t = l.child) : t = he(
      t,
      l,
      u
    ), t;
  }
  function nm(t, l, e, a) {
    return ia(), l.flags |= 256, Bt(t, l, e, a), l.child;
  }
  var mf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function df(t) {
    return { baseLanes: t, cachePool: $r() };
  }
  function vf(t, l, e) {
    return t = t !== null ? t.childLanes & ~e : 0, l && (t |= pl), t;
  }
  function cm(t, l, e) {
    var a = l.pendingProps, u = !1, n = (l.flags & 128) !== 0, c;
    if ((c = n) || (c = t !== null && t.memoizedState === null ? !1 : ($t.current & 2) !== 0), c && (u = !0, l.flags &= -129), c = (l.flags & 32) !== 0, l.flags &= -33, t === null) {
      if (J) {
        if (u ? xe(l) : Ge(), (t = Tt) ? (t = M0(
          t,
          Hl
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: Me !== null ? { id: wl, overflow: $l } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Zr(t), e.return = l, l.child = e, jt = l, Tt = null)) : t = null, t === null) throw Ce(l);
        return vo(t) ? l.lanes = 32 : l.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (Ge(), u = l.mode, n = cc(
        { mode: "hidden", children: n },
        u
      ), a = ca(
        a,
        u,
        e,
        null
      ), n.return = l, a.return = l, n.sibling = a, l.child = n, a = l.child, a.memoizedState = df(e), a.childLanes = vf(
        t,
        c,
        e
      ), l.memoizedState = mf, Vu(null, a)) : (xe(l), yf(l, n));
    }
    var i = t.memoizedState;
    if (i !== null) {
      var o = i.dehydrated;
      if (o !== null)
        return j1(
          t,
          l,
          n,
          c,
          a,
          o,
          i,
          e
        );
    }
    return u ? (Ge(), u = a.fallback, n = l.mode, i = t.child, o = i.sibling, a = re(i, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = i.subtreeFlags & 1206910976, o !== null ? u = re(o, u) : (u = ca(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = l, a.return = l, a.sibling = u, l.child = a, Vu(null, a), a = l.child, u = t.child.memoizedState, u === null ? u = df(e) : (n = u.cachePool, n !== null ? (i = Ut._currentValue, n = n.parent !== i ? { parent: i, pool: i } : n) : n = $r(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = vf(
      t,
      c,
      e
    ), l.memoizedState = mf, Vu(t.child, a)) : (xe(l), e = t.child, t = e.sibling, e = re(e, {
      mode: "visible",
      children: a.children
    }), e.return = l, e.sibling = null, t !== null && (c = l.deletions, c === null ? (l.deletions = [t], l.flags |= 16) : c.push(t)), l.child = e, l.memoizedState = null, e);
  }
  function yf(t, l) {
    return l = cc(
      { mode: "visible", children: l },
      t.mode
    ), l.return = t, t.child = l;
  }
  function cc(t, l) {
    return t = il(22, t, null, l), t.lanes = 0, t;
  }
  function ic(t, l, e) {
    return ya(l, t.child, null, e), t = yf(
      l,
      l.pendingProps.children
    ), t.flags |= 2, l.memoizedState = null, t;
  }
  function j1(t, l, e, a, u, n, c, i) {
    if (e)
      return l.flags & 256 ? (xe(l), l.flags &= -257, ic(
        t,
        l,
        i
      )) : l.memoizedState !== null ? (Ge(), l.child = t.child, l.flags |= 128, null) : (Ge(), n = u.fallback, c = l.mode, u = cc(
        { mode: "visible", children: u.children },
        c
      ), n = ca(
        n,
        c,
        i,
        null
      ), n.flags |= 2, u.return = l, n.return = l, u.sibling = n, l.child = u, ya(l, t.child, null, i), u = l.child, u.memoizedState = df(i), u.childLanes = vf(
        t,
        a,
        i
      ), l.memoizedState = mf, Vu(null, u));
    if (xe(l), vo(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (u = Error(h(419)), u.stack = "", u.digest = a, Uu({ value: u, source: null, stack: null })), ic(
        t,
        l,
        i
      );
    }
    if (Rt || oa(t, l, i, !1), a = (i & t.childLanes) !== 0, Rt || a) {
      if (Be.current !== null)
        return ic(
          t,
          l,
          i
        );
      if (a = Et, a !== null && (u = Qo(
        a,
        i
      ), u !== 0 && u !== c.retryLane))
        throw c.retryLane = u, na(t, u), sl(a, t, u), rf;
      return mo(n) || _c(), ic(
        t,
        l,
        i
      );
    }
    return mo(n) ? (l.flags |= 192, l.child = t.child, null) : (t = c.treeContext, Tt = ql(n.nextSibling), jt = l, J = !0, De = null, Hl = !1, t !== null && Qr(l, t), l = yf(
      l,
      u.children
    ), l.flags |= 134221824, l);
  }
  function im(t, l, e) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l), Zn(t.return, l, e);
  }
  function fm(t) {
    for (var l = null; t !== null; ) {
      var e = t.alternate;
      e !== null && $n(e) === null && (l = t), t = t.sibling;
    }
    return l;
  }
  function fc(t, l, e, a, u, n) {
    var c = t.memoizedState;
    c === null ? t.memoizedState = {
      isBackwards: l,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (c.isBackwards = l, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = e, c.tailMode = u, c.treeForkCount = n);
  }
  function hf(t) {
    var l = t.child;
    for (t.child = null; l !== null; ) {
      var e = l.sibling;
      l.sibling = t.child, t.child = l, l = e;
    }
  }
  function gf(t, l, e) {
    var a = l.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var c = $t.current;
    if (l.flags & 128)
      return Zu(l, c), null;
    var i = (c & 2) !== 0;
    if (i ? (c = c & 1 | 2, l.flags |= 128) : c &= 1, Zu(l, c), u === "backwards" && t !== null ? (hf(t), Bt(t, l, a, e), hf(t)) : Bt(t, l, a, e), a = J ? Cu : 0, !i && t !== null && (t.flags & 128) !== 0)
      t: for (t = l.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && im(t, e, l);
        else if (t.tag === 19)
          im(t, e, l);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === l) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (u) {
      case "backwards":
        e = fm(l.child), e === null ? (u = l.child, l.child = null) : (u = e.sibling, e.sibling = null, hf(l)), fc(
          l,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, u = l.child, l.child = null; u !== null; ) {
          if (t = u.alternate, t !== null && $n(t) === null) {
            l.child = u;
            break;
          }
          t = u.sibling, u.sibling = e, e = u, u = t;
        }
        fc(
          l,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        fc(
          l,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        l.memoizedState = null;
        break;
      default:
        e = fm(l.child), e === null ? (u = l.child, l.child = null) : (u = e.sibling, e.sibling = null), fc(
          l,
          !1,
          u,
          e,
          n,
          a
        );
    }
    return l.child;
  }
  function om(t, l, e) {
    var a = l.pendingProps;
    return Ue(l, l.type, a.value), Bt(t, l, a.children, e), l.child;
  }
  function he(t, l, e) {
    if (t !== null && (l.dependencies = t.dependencies), Qe |= l.lanes, (e & l.childLanes) === 0)
      if (t !== null) {
        if (oa(
          t,
          l,
          e,
          !1
        ), (e & l.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && l.child !== t.child)
      throw Error(h(153));
    if (l.child !== null) {
      for (t = l.child, e = re(t, t.pendingProps), l.child = e, e.return = l; t.sibling !== null; )
        t = t.sibling, e = e.sibling = re(t, t.pendingProps), e.return = l;
      e.sibling = null;
    }
    return l.child;
  }
  function Ef(t, l) {
    return (t.lanes & l) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && jn(t)));
  }
  function X1(t, l, e) {
    switch (l.tag) {
      case 3:
        dn(l, l.stateNode.containerInfo), Ue(l, Ut, t.memoizedState.cache), ia();
        break;
      case 27:
      case 5:
        Lc(l);
        break;
      case 4:
        dn(l, l.stateNode.containerInfo);
        break;
      case 10:
        Ue(
          l,
          l.type,
          l.memoizedProps.value
        );
        break;
      case 31:
        if (l.memoizedState !== null)
          return l.flags |= 128, Qi(l), null;
        break;
      case 13:
        var a = l.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return xe(l), l.flags |= 128, null;
          a = oa(
            t,
            l,
            e,
            !1
          );
          var u = l.child.childLanes;
          return a || (e & u) !== 0 ? cm(t, l, e) : (xe(l), t = he(
            t,
            l,
            e
          ), t !== null ? t.sibling : null);
        }
        xe(l);
        break;
      case 19:
        if (l.flags & 128)
          return gf(
            t,
            l,
            e
          );
        if (u = (t.flags & 128) !== 0, a = (e & l.childLanes) !== 0, a || (oa(
          t,
          l,
          e,
          !1
        ), a = (e & l.childLanes) !== 0), u) {
          if (a)
            return gf(
              t,
              l,
              e
            );
          l.flags |= 128;
        }
        if (u = l.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Zu(l, $t.current), a) break;
        return null;
      case 22:
        return l.lanes = 0, tm(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        Ue(l, Ut, t.memoizedState.cache);
    }
    return he(t, l, e);
  }
  function rm(t, l, e) {
    if (t !== null)
      if (t.memoizedProps !== l.pendingProps)
        Rt = !0;
      else {
        if (!Ef(t, e) && (l.flags & 128) === 0)
          return Rt = !1, X1(
            t,
            l,
            e
          );
        Rt = (t.flags & 131072) !== 0;
      }
    else
      Rt = !1, J && (l.flags & 1048576) !== 0 && Xr(l, Cu, l.index);
    switch (l.lanes = 0, l.tag) {
      case 16:
        t: {
          var a = l.pendingProps;
          if (t = da(l.elementType), l.type = t, typeof t == "function")
            Ni(t) ? (a = ga(t, a), l.tag = 1, l = um(
              null,
              l,
              t,
              a,
              e
            )) : (l.tag = 0, l = sf(
              null,
              l,
              t,
              a,
              e
            ));
          else {
            if (t != null) {
              var u = t.$$typeof;
              if (u === A) {
                l.tag = 11, l = Fs(
                  null,
                  l,
                  t,
                  a,
                  e
                );
                break t;
              } else if (u === gt) {
                l.tag = 14, l = Is(
                  null,
                  l,
                  t,
                  a,
                  e
                );
                break t;
              } else if (u === Gt) {
                l.tag = 10, l.type = t, l = om(
                  null,
                  l,
                  e
                );
                break t;
              }
            }
            throw l = at(t) || t, Error(h(306, l, ""));
          }
        }
        return l;
      case 0:
        return sf(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 1:
        return a = l.type, u = ga(
          a,
          l.pendingProps
        ), um(
          t,
          l,
          a,
          u,
          e
        );
      case 3:
        t: {
          if (dn(
            l,
            l.stateNode.containerInfo
          ), t === null) throw Error(h(387));
          a = l.pendingProps;
          var n = l.memoizedState;
          u = n.element, xi(t, l), Gu(l, a, null, e);
          var c = l.memoizedState;
          if (a = c.cache, Ue(l, Ut, a), a !== n.cache && Ui(
            l,
            [Ut],
            e,
            !0
          ), xu(), a = c.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, l.updateQueue.baseState = n, l.memoizedState = n, l.flags & 256) {
              l = nm(
                t,
                l,
                a,
                e
              );
              break t;
            } else if (a !== u) {
              u = Dl(
                Error(h(424)),
                l
              ), Uu(u), l = nm(
                t,
                l,
                a,
                e
              );
              break t;
            } else
              for (t = l.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Tt = ql(t.firstChild), jt = l, J = !0, De = null, Hl = !0, e = ts(
                l,
                null,
                a,
                e
              ), l.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (ia(), a === u) {
              l = he(
                t,
                l,
                e
              );
              break t;
            }
            Bt(t, l, a, e);
          }
          l = l.child;
        }
        return l;
      case 26:
        return $a(t, l), t === null ? (e = Y0(
          l.type,
          null,
          l.pendingProps,
          null
        )) ? l.memoizedState = e : J || (l.stateNode = v0(
          l.type,
          l.pendingProps,
          ze.current,
          l
        )) : l.memoizedState = Y0(
          l.type,
          t.memoizedProps,
          l.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Lc(l), t === null && J && (a = l.stateNode = U0(
          l.type,
          l.pendingProps,
          ze.current
        ), jt = l, Hl = !0, u = Tt, Je(l.type) ? (yo = u, Tt = ql(a.firstChild)) : Tt = u), Bt(
          t,
          l,
          l.pendingProps.children,
          e
        ), $a(t, l), t === null && (l.flags |= 4194304), l.child;
      case 5:
        return t === null && J && ((u = a = Tt) && (a = Yv(
          a,
          l.type,
          l.pendingProps,
          Hl
        ), a !== null ? (l.stateNode = a, jt = l, Tt = ql(a.firstChild), Hl = !1, u = !0) : u = !1), u || Ce(l)), Lc(l), u = l.type, n = l.pendingProps, c = t !== null ? t.memoizedProps : null, a = n.children, no(u, n) ? a = null : c !== null && no(u, c) && (l.flags |= 32), l.memoizedState !== null && (u = Ki(
          t,
          l,
          C1,
          null,
          null,
          e
        ), mu._currentValue = u), $a(t, l), Bt(t, l, a, e), l.child;
      case 6:
        return t === null && J && ((t = e = Tt) && (e = Bv(
          e,
          l.pendingProps,
          Hl
        ), e !== null ? (l.stateNode = e, jt = l, Tt = null, t = !0) : t = !1), t || Ce(l)), null;
      case 13:
        return cm(t, l, e);
      case 4:
        return dn(
          l,
          l.stateNode.containerInfo
        ), a = l.pendingProps, t === null ? l.child = ya(
          l,
          null,
          a,
          e
        ) : Bt(t, l, a, e), l.child;
      case 11:
        return Fs(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 7:
        return a = l.pendingProps, $a(t, l), Bt(t, l, a, e), l.child;
      case 8:
        return Bt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 12:
        return Bt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 10:
        return om(t, l, e);
      case 9:
        return u = l.type._context, a = l.pendingProps.children, ra(l), u = Jt(u), a = a(u), l.flags |= 1, Bt(t, l, a, e), l.child;
      case 14:
        return Is(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 15:
        return Ps(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 19:
        return gf(t, l, e);
      case 31:
        return Z1(t, l, e);
      case 22:
        return tm(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        return ra(l), a = Jt(Ut), t === null ? (u = qi(), u === null && (u = Et, n = Hi(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), l.memoizedState = { parent: a, cache: u }, Bi(l), Ue(l, Ut, u)) : ((t.lanes & e) !== 0 && (xi(t, l), Gu(l, null, null, e), xu()), u = t.memoizedState, n = l.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, l.memoizedState = u, l.lanes === 0 && (l.memoizedState = l.updateQueue.baseState = u), Ue(l, Ut, a)) : (a = n.cache, Ue(l, Ut, a), a !== u.cache && Ui(
          l,
          [Ut],
          e,
          !0
        ))), Bt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 30:
        return l.stateNode === null && (l.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = l.pendingProps, a.name != null && a.name !== "auto" ? l.flags |= t === null ? 18882560 : 18874368 : J && xn(l), t !== null && t.memoizedProps.name !== a.name ? l.flags |= 4194816 : $a(t, l), Bt(t, l, a.children, e), l.child;
      case 29:
        throw l.pendingProps;
    }
    throw Error(h(156, l.tag));
  }
  function ge(t) {
    t.flags |= 4;
  }
  function Sf(t, l, e, a, u) {
    var n;
    if ((n = (t.mode & 32) !== 0) && (n = e === null ? Z0(l, a) : Z0(l, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (t.flags |= 16777216, (u & 335544128) === u)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Km()) t.flags |= 8192;
        else
          throw va = Ln, Yi;
    } else t.flags &= -16777217;
  }
  function sm(t, l) {
    if (l.type !== "stylesheet" || (l.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !j0(l))
      if (Km()) t.flags |= 8192;
      else
        throw va = Ln, Yi;
  }
  function oc(t, l) {
    l !== null && (t.flags |= 4), t.flags & 16384 && (l = t.tag !== 22 ? Zo() : 536870912, t.lanes |= l, Pa |= l);
  }
  function Lu(t, l) {
    if (!J)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = t.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? l || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (l = t.tail, e = null; l !== null; )
            l.alternate !== null && (e = l), l = l.sibling;
          e === null ? t.tail = null : e.sibling = null;
      }
  }
  function pt(t) {
    var l = t.alternate !== null && t.alternate.child === t.child, e = 0, a = 0;
    if (l)
      for (var u = t.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = t, u = u.sibling;
    else
      for (u = t.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= a, t.childLanes = e, l;
  }
  function Q1(t, l, e) {
    var a = l.pendingProps;
    switch (Ai(l), l.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return pt(l), null;
      case 1:
        return pt(l), null;
      case 3:
        return e = l.stateNode, a = null, t !== null && (a = t.memoizedState.cache), l.memoizedState.cache !== a && (l.flags |= 2048), de(Ut), _a(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (t === null || t.child === null) && (Xa(l) ? ge(l) : t === null || t.memoizedState.isDehydrated && (l.flags & 256) === 0 || (l.flags |= 1024, Di())), pt(l), null;
      case 26:
        var u = l.type, n = l.memoizedState;
        return t === null ? (ge(l), n !== null ? (pt(l), sm(l, n)) : (pt(l), Sf(
          l,
          u,
          null,
          a,
          e
        ))) : n ? n !== t.memoizedState ? (ge(l), pt(l), sm(l, n)) : (pt(l), l.flags &= -16777217) : (t = t.memoizedProps, t !== a && ge(l), pt(l), Sf(
          l,
          u,
          t,
          a,
          e
        )), null;
      case 27:
        if (vn(l), e = ze.current, u = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== a && ge(l);
        else {
          if (!a) {
            if (l.stateNode === null)
              throw Error(h(166));
            return pt(l), l.subtreeFlags &= -33554433, null;
          }
          t = Kl.current, Xa(l) ? Vr(l) : (t = U0(u, a, e), l.stateNode = t, ge(l));
        }
        return pt(l), l.subtreeFlags &= -33554433, null;
      case 5:
        if (vn(l), u = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== a && ge(l);
        else {
          if (!a) {
            if (l.stateNode === null)
              throw Error(h(166));
            return pt(l), l.subtreeFlags &= -33554433, null;
          }
          if (n = Kl.current, Xa(l))
            Vr(l);
          else {
            var c = ln(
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
            n[Kt] = l, n[cl] = a;
            t: for (c = l.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                n.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === l) break t;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === l)
                  break t;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            l.stateNode = n;
            t: switch (Wt(n, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && ge(l);
          }
        }
        return pt(l), l.subtreeFlags &= -33554433, Sf(
          l,
          l.type,
          t === null ? null : t.memoizedProps,
          l.pendingProps,
          e
        ), null;
      case 6:
        if (t && l.stateNode != null)
          t.memoizedProps !== a && ge(l);
        else {
          if (typeof a != "string" && l.stateNode === null)
            throw Error(h(166));
          if (t = ze.current, Xa(l)) {
            if (t = l.stateNode, e = l.memoizedProps, a = null, u = jt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            t[Kt] = l, t = !!(t.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || r0(t.nodeValue, e)), t || Ce(l, !0);
          } else
            t = ln(t).createTextNode(
              a
            ), t[Kt] = l, l.stateNode = t;
        }
        return pt(l), null;
      case 31:
        if (e = l.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Xa(l), e !== null) {
            if (t === null) {
              if (!a) throw Error(h(318));
              if (t = l.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(h(557));
              t[Kt] = l;
            } else
              ia(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            pt(l), t = !1;
          } else
            e = Di(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = e), t = !0;
          if (!t)
            return l.flags & 256 ? (Sl(l), l) : (Sl(l), null);
          if ((l.flags & 128) !== 0)
            throw Error(h(558));
        }
        return pt(l), null;
      case 13:
        if (a = l.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = Xa(l), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(h(318));
              if (u = l.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(h(317));
              u[Kt] = l;
            } else
              ia(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            pt(l), u = !1;
          } else
            u = Di(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return l.flags & 256 ? (Sl(l), l) : (Sl(l), null);
        }
        return Sl(l), (l.flags & 128) !== 0 ? (l.lanes = e, l) : (e = a !== null, t = t !== null && t.memoizedState !== null, e && (a = l.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== t && e && (l.child.flags |= 8192), oc(l, l.updateQueue), pt(l), null);
      case 4:
        return _a(), t === null && to(l.stateNode.containerInfo), l.flags |= 67108864, pt(l), null;
      case 10:
        return de(l.type), pt(l), null;
      case 19:
        if (Vi(l), a = l.memoizedState, a === null) return pt(l), null;
        if (u = (l.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Lu(a, !1);
          else {
            if (Mt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = l.child; t !== null; ) {
                if (n = $n(t), n !== null) {
                  for (l.flags |= 128, Lu(a, !1), t = n.updateQueue, l.updateQueue = t, oc(l, t), l.subtreeFlags = 0, t = e, e = l.child; e !== null; )
                    Gr(e, t), e = e.sibling;
                  return Zu(
                    l,
                    $t.current & 1 | 2
                  ), J && se(l, a.treeForkCount), l.child;
                }
                t = t.sibling;
              }
            a.tail !== null && vl() > Tc && (l.flags |= 128, u = !0, Lu(a, !1), l.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = $n(n), t !== null) {
              if (l.flags |= 128, u = !0, t = t.updateQueue, l.updateQueue = t, oc(l, t), Lu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !J)
                return pt(l), null;
            } else
              2 * vl() - a.renderingStartTime > Tc && e !== 536870912 && (l.flags |= 128, u = !0, Lu(a, !1), l.lanes = 4194304);
          a.isBackwards ? (n.sibling = l.child, l.child = n) : (t = a.last, t !== null ? t.sibling = n : l.child = n, a.last = n);
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (e = t; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break t;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = vl(), t.sibling = null, n = $t.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || J ? Zu(l, n) : (e = n, bt(wt, l), bt($t, e), Pt === null && (Pt = l)), J && se(l, a.treeForkCount), t;
        }
        return pt(l), null;
      case 22:
      case 23:
        return Sl(l), Xi(), a = l.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (l.flags |= 8192) : a && (l.flags |= 8192), a ? (e & 536870912) !== 0 && (l.flags & 128) === 0 && (pt(l), l.subtreeFlags & 6 && (l.flags |= 8192)) : pt(l), e = l.updateQueue, e !== null && oc(l, e.retryQueue), e = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), a = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), a !== e && (l.flags |= 2048), t !== null && Lt(ma), null;
      case 24:
        return e = null, t !== null && (e = t.memoizedState.cache), l.memoizedState.cache !== e && (l.flags |= 2048), de(Ut), pt(l), null;
      case 25:
        return null;
      case 30:
        return l.flags |= 33554432, pt(l), null;
    }
    throw Error(h(156, l.tag));
  }
  function V1(t, l) {
    switch (Ai(l), l.tag) {
      case 1:
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 3:
        return de(Ut), _a(), t = l.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (l.flags = t & -65537 | 128, l) : null;
      case 26:
      case 27:
      case 5:
        return vn(l), null;
      case 31:
        if (l.memoizedState !== null) {
          if (Sl(l), l.alternate === null)
            throw Error(h(340));
          ia();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 13:
        if (Sl(l), t = l.memoizedState, t !== null && t.dehydrated !== null) {
          if (l.alternate === null)
            throw Error(h(340));
          ia();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 19:
        return Vi(l), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, t = l.memoizedState, t !== null && (t.rendering = null, t.tail = null), l.flags |= 4, l) : null;
      case 4:
        return _a(), null;
      case 10:
        return de(l.type), null;
      case 22:
      case 23:
        return Sl(l), Xi(), t !== null && Lt(ma), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 24:
        return de(Ut), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function mm(t, l) {
    switch (Ai(l), l.tag) {
      case 3:
        de(Ut), _a();
        break;
      case 26:
      case 27:
      case 5:
        vn(l);
        break;
      case 4:
        _a();
        break;
      case 31:
        l.memoizedState !== null && Sl(l);
        break;
      case 13:
        Sl(l);
        break;
      case 19:
        Vi(l);
        break;
      case 10:
        de(l.type);
        break;
      case 22:
      case 23:
        Sl(l), Xi(), t !== null && Lt(ma);
        break;
      case 24:
        de(Ut);
    }
  }
  function Ku(t, l) {
    try {
      var e = l.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & t) === t) {
            a = void 0;
            var n = e.create, c = e.inst;
            a = n(), c.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (i) {
      mt(l, l.return, i);
    }
  }
  function Ze(t, l, e) {
    try {
      var a = l.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & t) === t) {
            var c = a.inst, i = c.destroy;
            if (i !== void 0) {
              c.destroy = void 0, u = l;
              var o = e, v = i;
              try {
                v();
              } catch (E) {
                mt(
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
      mt(l, l.return, E);
    }
  }
  function dm(t) {
    var l = t.updateQueue;
    if (l !== null) {
      var e = t.stateNode;
      try {
        es(l, e);
      } catch (a) {
        mt(t, t.return, a);
      }
    }
  }
  function vm(t, l, e) {
    e.props = ga(
      t.type,
      t.memoizedProps
    ), e.state = t.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      mt(t, l, a);
    }
  }
  function kl(t, l) {
    try {
      var e = t.ref;
      if (e !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var u = t.stateNode, n = fe(t.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = T0(n)), a = u.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var c = new Nl(t);
              S(
                t.child,
                !1,
                Rv,
                c,
                void 0,
                void 0
              ), t.stateNode = c;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof e == "function" ? t.refCleanup = e(a) : e.current = a;
      }
    } catch (i) {
      mt(t, l, i);
    }
  }
  function kt(t, l) {
    var e = t.ref, a = t.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          mt(t, l, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          mt(t, l, u);
        }
      else e.current = null;
  }
  function rc(t, l) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && l !== null)
      for (var e = 0; e < l.length; e++)
        A0(
          t.stateNode,
          l[e]
        );
  }
  function ym(t) {
    for (var l = t.return; l !== null && (Tf(l) && A0(t.stateNode, l.stateNode), !bf(l)); )
      l = l.return;
  }
  function Ju(t) {
    for (var l = t.return; l !== null && (Tf(l) && qv(t.stateNode, l.stateNode), !bf(l)); )
      l = l.return;
  }
  function bf(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Tf(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function pf(t) {
    var l = t.type, e = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (l) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break t;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      mt(t, t.return, u);
    }
  }
  function zf(t, l, e) {
    try {
      var a = t.stateNode;
      yv(a, t.type, e, l), a[cl] = l;
    } catch (u) {
      mt(t, t.return, u);
    }
  }
  function hm(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Je(t.type) || t.tag === 4;
  }
  function Nf(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || hm(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Je(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function _f(t, l, e, a) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, l ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, l) : (l = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, l.appendChild(u), e = e._reactRootContainer, e != null || l.onclick !== null || (l.onclick = Jl)), rc(t, a), ut = !0;
    else if (u !== 4 && (u === 27 && (rc(t, a), a = null, Je(t.type) && (e = t.stateNode, l = null)), t = t.child, t !== null))
      for (_f(
        t,
        l,
        e,
        a
      ), t = t.sibling; t !== null; )
        _f(
          t,
          l,
          e,
          a
        ), t = t.sibling;
  }
  function sc(t, l, e, a) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, l ? e.insertBefore(u, l) : e.appendChild(u), rc(t, a), ut = !0;
    else if (u !== 4 && (u === 27 && (rc(t, a), a = null, Je(t.type) && (e = t.stateNode)), t = t.child, t !== null))
      for (sc(
        t,
        l,
        e,
        a
      ), t = t.sibling; t !== null; )
        sc(
          t,
          l,
          e,
          a
        ), t = t.sibling;
  }
  function gm(t) {
    var l = t.stateNode, e = t.memoizedProps;
    try {
      for (var a = t.type, u = l.attributes; u.length; )
        l.removeAttributeNode(u[0]);
      Wt(l, a, e), l[Kt] = t, l[cl] = e;
    } catch (n) {
      mt(t, t.return, n);
    }
  }
  var mc = !1, bl = null;
  function Em(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (mc = !0);
  }
  var Wl = null;
  function Sm() {
    var t = Wl;
    return Wl = null, t;
  }
  var fl = 0;
  function ka(t, l, e, a, u) {
    return fl = 0, bm(
      t.child,
      l,
      e,
      a,
      u
    );
  }
  function bm(t, l, e, a, u) {
    for (var n = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (a !== null) {
          var i = fo(c);
          a.push(i), i.view && (n = !0);
        } else
          n || fo(c).view && (n = !0);
        mc = !0, S0(
          c,
          fl === 0 ? l : l + "_" + fl,
          e
        ), fl++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && u || bm(
        t.child,
        l,
        e,
        a,
        u
      ) && (n = !0));
      t = t.sibling;
    }
    return n;
  }
  function Fl(t, l) {
    for (; t !== null; )
      t.tag === 5 ? b0(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && l || Fl(
        t.child,
        l
      )), t = t.sibling;
  }
  function dc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (dc(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var l = t.memoizedProps;
          if (l.name == null || l.name === "auto")
            throw Error(h(544));
          var e = l.name;
          l = oe(l.default, l.share), l !== "none" && (ka(
            t,
            e,
            l,
            null,
            !1
          ) || Fl(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Of(t, l) {
    if (t.tag === 30) {
      var e = t.stateNode, a = t.memoizedProps, u = fe(a, e), n = oe(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? ka(t, u, n, null, !1) ? (dc(t), e.paired || l || au(t, a.onEnter)) : Fl(t.child, !1) : dc(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Of(t, l), t = t.sibling;
    else dc(t);
  }
  function Af(t) {
    if (bl !== null && bl.size !== 0) {
      var l = bl;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var e = t.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = l.get(a);
                if (u !== void 0) {
                  var n = oe(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (ka(
                    t,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = t.stateNode, u.paired = n, n.paired = u, au(t, e.onShare)) : Fl(t.child, !1)), l.delete(a), l.size === 0) break;
                }
              }
            }
            Af(t);
          }
          t = t.sibling;
        }
    }
  }
  function Mf(t) {
    if (t.tag === 30) {
      var l = t.memoizedProps, e = fe(l, t.stateNode), a = bl !== null ? bl.get(e) : void 0, u = oe(
        l.default,
        a !== void 0 ? l.share : l.exit
      );
      u !== "none" && (ka(t, e, u, null, !1) ? a !== void 0 ? (u = t.stateNode, a.paired = u, u.paired = a, bl.delete(e), au(t, l.onShare)) : au(t, l.onExit) : Fl(t.child, !1)), bl !== null && Af(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Mf(t), t = t.sibling;
    else
      bl !== null && Af(t);
  }
  function Tm(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, e = fe(l, t.stateNode);
        l = oe(l.default, l.update), t.flags &= -5, l !== "none" && ka(
          t,
          e,
          l,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Tm(t);
      t = t.sibling;
    }
  }
  function Df(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var l = t.stateNode;
            l.paired !== null && (l.paired = null, Fl(t.child, !1));
          }
          Df(t);
        }
        t = t.sibling;
      }
  }
  function vc(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Fl(t.child, !1), Df(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        vc(t), t = t.sibling;
    else Df(t);
  }
  function pm(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Fl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && pm(t), t = t.sibling;
  }
  function Cf(t, l, e, a, u, n, c) {
    for (var i = !1; l !== null; ) {
      if (l.tag === 5) {
        var o = l.stateNode;
        if (n !== null && fl < n.length) {
          var v = n[fl], E = fo(o);
          (v.view || E.view) && (i = !0);
          var p;
          if (p = (t.flags & 4) === 0)
            if (E.clip) p = !0;
            else {
              p = v.rect;
              var m = E.rect;
              p = p.y !== m.y || p.x !== m.x || p.height !== m.height || p.width !== m.width;
            }
          p && (t.flags |= 4), E.abs ? E = !v.abs : (v = v.rect, E = E.rect, E = v.height !== E.height || v.width !== E.width), E && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && S0(
          o,
          fl === 0 ? e : e + "_" + fl,
          u
        ), i && (t.flags & 4) !== 0 || (Wl === null && (Wl = []), Wl.push(
          o,
          fl === 0 ? a : a + "_" + fl,
          l.memoizedProps
        )), fl++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && c ? t.flags |= l.flags & 32 : Cf(
        t,
        l.child,
        e,
        a,
        u,
        n,
        c
      ) && (i = !0));
      l = l.sibling;
    }
    return i;
  }
  function zm(t, l) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, a = t.stateNode, u = fe(e, a), n = oe(e.default, e.update), c;
        c = t.memoizedState, t.memoizedState = null, a = t;
        var i = t.child;
        fl = 0, u = Cf(
          a,
          i,
          u,
          u,
          n,
          c,
          !1
        ), (t.flags & 4) !== 0 && u && au(t, e.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && zm(t);
      t = t.sibling;
    }
  }
  var Xt = !1, rt = !1, Il = !1, Uf = !1, Nm = typeof WeakSet == "function" ? WeakSet : Set, Qt = null, Pl = !1, wu = !1, yc = !1, Hf = !1;
  function L1(t, l, e) {
    if (t = t.containerInfo, ao = du, t = Mr(t), gi(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var n = u.anchorOffset, c = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break t;
            }
            var i = 0, o = -1, v = -1, E = 0, p = 0, m = t, g = null;
            l: for (; ; ) {
              for (var _; m !== a || n !== 0 && m.nodeType !== 3 || (o = i + n), m !== c || u !== 0 && m.nodeType !== 3 || (v = i + u), m.nodeType === 3 && (i += m.nodeValue.length), (_ = m.firstChild) !== null; )
                g = m, m = _;
              for (; ; ) {
                if (m === t) break l;
                if (g === a && ++E === n && (o = i), g === c && ++p === u && (v = i), (_ = m.nextSibling) !== null) break;
                m = g, g = m.parentNode;
              }
              m = _;
            }
            a = o === -1 || v === -1 ? null : { start: o, end: v };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (uo = { focusedElem: t, selectionRange: a }, du = !1, e = (e & 335544064) === e, Qt = l, l = e ? 9270 : 1024; Qt !== null; ) {
      if (t = Qt, e && (a = t.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && Mf(a[n]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        e && Em(t), hc(e);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && Mf(a), hc(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && Em(t), hc(e);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & l) !== 0 && a !== null ? (a.return = t, Qt = a) : (e && Tm(t), hc(e));
      }
    }
    bl = null;
  }
  function hc(t) {
    for (; Qt !== null; ) {
      var l = Qt, e = t, a = l.alternate, u = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            e = void 0, u = a.memoizedProps, a = a.memoizedState;
            var n = l.stateNode;
            try {
              var c = ga(
                l.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                c,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (i) {
              mt(l, l.return, i);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = l.stateNode.containerInfo, e = a.nodeType, e === 9)
              so(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  so(a);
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
          ), u = l.memoizedProps, u = oe(u.default, u.update), u !== "none" && ka(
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
      if (a = l.sibling, a !== null) {
        a.return = l.return, Qt = a;
        break;
      }
      Qt = l.return;
    }
  }
  function _m(t, l, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        te(t, e), a & 4 && Ku(5, e);
        break;
      case 1:
        if (te(t, e), a & 4)
          if (t = e.stateNode, l === null)
            try {
              t.componentDidMount();
            } catch (c) {
              mt(e, e.return, c);
            }
          else {
            var u = ga(
              e.type,
              l.memoizedProps
            );
            l = l.memoizedState;
            try {
              t.componentDidUpdate(
                u,
                l,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              mt(
                e,
                e.return,
                c
              );
            }
          }
        a & 64 && dm(e), a & 512 && kl(e, e.return);
        break;
      case 3:
        if (te(t, e), a & 64 && (t = e.updateQueue, t !== null)) {
          if (l = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                l = e.child.stateNode;
                break;
              case 1:
                l = e.child.stateNode;
            }
          try {
            es(t, l);
          } catch (c) {
            mt(e, e.return, c);
          }
        }
        break;
      case 27:
        l === null && a & 4 && gm(e);
      case 26:
      case 5:
        te(t, e), l === null && a & 4 && pf(e), a & 512 && kl(e, e.return);
        break;
      case 12:
        te(t, e);
        break;
      case 31:
        te(t, e), a & 4 && Dm(t, e);
        break;
      case 13:
        te(t, e), a & 4 && Cm(t, e), a & 64 && (t = e.memoizedState, t !== null && (t = t.dehydrated, t !== null && (e = ev.bind(
          null,
          e
        ), xv(t, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Xt, !a) {
          var n = l !== null && l.memoizedState !== null || rt;
          l = Xt, u = rt, Xt = a, (rt = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), jl(
            t,
            e,
            a
          )) : te(t, e), Xt = l, rt = u;
        }
        break;
      case 30:
        te(t, e), a & 512 && kl(e, e.return);
        break;
      case 7:
        a & 512 && kl(e, e.return);
      default:
        te(t, e);
    }
  }
  function Rf(t, l) {
    for (t = t.child; t !== null; )
      Om(t, l), t = t.sibling;
  }
  function Om(t, l) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var e = t.stateNode;
          if (l) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = t.stateNode, n = t.memoizedProps.style, c = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (o) {
          mt(t, t.return, o);
        }
        qf(t, l);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = l ? "" : t.memoizedProps, ut = !0;
        } catch (o) {
          mt(t, t.return, o);
        }
        break;
      case 18:
        try {
          var i = t.stateNode;
          l ? E0(i, !0) : E0(t.stateNode, !1);
        } catch (o) {
          mt(t, t.return, o);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Rf(t, l);
        break;
      default:
        Rf(t, l);
    }
  }
  function qf(t, l) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var e = t, a = l;
          switch (e.tag) {
            case 4:
              Om(e, a);
              break t;
            case 22:
              e.memoizedState === null && qf(e, a);
              break t;
            default:
              qf(e, a);
          }
        }
        t = t.sibling;
      }
  }
  function Am(t) {
    var l = t.alternate;
    l !== null && (t.alternate = null, Am(l)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (l = t.stateNode, l !== null && Tn(l)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var zt = null, ol = !1;
  function Gl(t, l, e) {
    for (e = e.child; e !== null; )
      Mm(t, l, e), e = e.sibling;
  }
  function Mm(t, l, e) {
    if (yl && typeof yl.onCommitFiberUnmount == "function")
      try {
        yl.onCommitFiberUnmount(hu, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        rt || kt(e, l), Gl(
          t,
          l,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !rt && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        rt || kt(e, l), Ju(e);
        var a = zt, u = ol;
        Je(e.type) && (zt = e.stateNode, ol = !1), Gl(
          t,
          l,
          e
        ), H0(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), zt = a, ol = u;
        break;
      case 5:
        rt || kt(e, l), Ju(e);
      case 6:
        if (e.tag === 6 && Ju(e), a = zt, u = ol, zt = null, Gl(
          t,
          l,
          e
        ), zt = a, ol = u, zt !== null)
          if (ol)
            try {
              (zt.nodeType === 9 ? zt.body : zt.nodeName === "HTML" ? zt.ownerDocument.body : zt).removeChild(e.stateNode), ut = !0;
            } catch (n) {
              mt(
                e,
                l,
                n
              );
            }
          else
            try {
              zt.removeChild(e.stateNode), ut = !0;
            } catch (n) {
              mt(
                e,
                l,
                n
              );
            }
        break;
      case 18:
        zt !== null && (ol ? (t = zt, g0(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          e.stateNode
        ), vu(t)) : g0(zt, e.stateNode));
        break;
      case 4:
        a = zt, u = ol, zt = e.stateNode.containerInfo, ol = !0, Gl(
          t,
          l,
          e
        ), zt = a, ol = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ze(2, e, l), rt || Ze(4, e, l), Gl(
          t,
          l,
          e
        );
        break;
      case 1:
        rt || (kt(e, l), a = e.stateNode, typeof a.componentWillUnmount == "function" && vm(
          e,
          l,
          a
        )), Gl(
          t,
          l,
          e
        );
        break;
      case 21:
        Gl(
          t,
          l,
          e
        );
        break;
      case 22:
        rt = (a = rt) || e.memoizedState !== null, Gl(
          t,
          l,
          e
        ), rt = a;
        break;
      case 30:
        kt(e, l), Gl(
          t,
          l,
          e
        );
        break;
      case 7:
        rt || kt(e, l), Gl(
          t,
          l,
          e
        );
        break;
      default:
        Gl(
          t,
          l,
          e
        );
    }
  }
  function Dm(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        vu(t);
      } catch (e) {
        mt(l, l.return, e);
      }
    }
  }
  function Cm(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        vu(t);
      } catch (e) {
        mt(l, l.return, e);
      }
  }
  function K1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var l = t.stateNode;
        return l === null && (l = t.stateNode = new Nm()), l;
      case 22:
        return t = t.stateNode, l = t._retryCache, l === null && (l = t._retryCache = new Nm()), l;
      default:
        throw Error(h(435, t.tag));
    }
  }
  function gc(t, l) {
    var e = K1(t);
    l.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = av.bind(null, t, a);
        a.then(u, u);
      }
    });
  }
  function al(t, l, e) {
    var a = l.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], c = t, i = l, o = i;
        t: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Je(o.type)) {
                zt = o.stateNode, ol = !1;
                break t;
              }
              break;
            case 5:
              zt = o.stateNode, ol = !1;
              break t;
            case 3:
            case 4:
              zt = o.stateNode.containerInfo, ol = !0;
              break t;
          }
          o = o.return;
        }
        if (zt === null) throw Error(h(160));
        Mm(c, i, n), zt = null, ol = !1, c = n.alternate, c !== null && (c.return = null), n.return = null;
      }
    if (l.subtreeFlags & 13886)
      for (l = l.child; l !== null; )
        Um(l, t, e), l = l.sibling;
  }
  var Zl = null;
  function Um(t, l, e) {
    var a = t.alternate, u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var c = a[n];
            c.ref.impl = c.nextImpl;
          }
        al(l, t, e), ul(t), u & 4 && (Ze(3, t, t.return), Ku(3, t), Ze(5, t, t.return));
        break;
      case 1:
        al(l, t, e), ul(t), u & 512 && (rt || a === null || kt(a, a.return)), u & 64 && Xt && (t = t.updateQueue, t !== null && (l = t.callbacks, l !== null && (e = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = e === null ? l : e.concat(l))));
        break;
      case 26:
        if (n = Zl, al(l, t, e), ul(t), u & 512 && (rt || a === null || kt(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = t.memoizedState, a === null)
            if (e === null)
              if (t.stateNode === null)
                if (Xt)
                  t.stateNode = v0(
                    t.type,
                    t.memoizedProps,
                    l.containerInfo,
                    t
                  );
                else {
                  t: {
                    l = t.type, e = t.memoizedProps, u = n.ownerDocument || n;
                    l: switch (l) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[Su] || a[Kt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(l), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), Wt(a, l, e), a[Kt] = t, Zt(a), l = a;
                        break t;
                      case "link":
                        if (n = G0(
                          "link",
                          "href",
                          u
                        ).get(l + (e.href || ""))) {
                          for (c = 0; c < n.length; c++)
                            if (a = n[c], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(c, 1);
                              break l;
                            }
                        }
                        a = u.createElement(l), Wt(a, l, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = G0(
                          "meta",
                          "content",
                          u
                        ).get(l + (e.content || ""))) {
                          for (c = 0; c < n.length; c++)
                            if (a = n[c], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(c, 1);
                              break l;
                            }
                        }
                        a = u.createElement(l), Wt(a, l, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(h(468, l));
                    }
                    a[Kt] = t, Zt(a), l = a;
                  }
                  t.stateNode = l;
                }
              else
                Xt || So(n, t.type, t.stateNode);
            else
              t.stateNode = x0(
                n,
                e,
                t.memoizedProps
              );
          else
            u !== e ? (u === null ? (l = a.stateNode, l === null || rt || l.parentNode.removeChild(l)) : u.count--, e === null ? Xt || So(n, t.type, t.stateNode) : x0(n, e, t.memoizedProps)) : e === null && t.stateNode !== null && zf(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        al(l, t, e), ul(t), u & 512 && (rt || a === null || kt(a, a.return)), a !== null && u & 4 && zf(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = Il, Il = !1, al(l, t, e), Il = n, ul(t), u & 512 && (rt || a === null || kt(a, a.return)), t.flags & 32) {
          l = t.stateNode;
          try {
            Ua(l, ""), ut = !0;
          } catch (E) {
            mt(t, t.return, E);
          }
        }
        u & 4 && t.stateNode != null && (l = t.memoizedProps, zf(
          t,
          l,
          a !== null ? a.memoizedProps : l
        )), u & 1024 && (Uf = !0);
        break;
      case 6:
        if (al(l, t, e), ul(t), u & 4) {
          if (t.stateNode === null)
            throw Error(h(162));
          l = t.memoizedProps, e = t.stateNode;
          try {
            e.nodeValue = l, ut = !0;
          } catch (E) {
            mt(t, t.return, E);
          }
        }
        break;
      case 3:
        if (ut = !1, Hc = null, n = Zl, Zl = en(l.containerInfo), al(l, t, e), Zl = n, ul(t), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            vu(l.containerInfo);
          } catch (E) {
            mt(t, t.return, E);
          }
        Uf && (Uf = !1, Hm(t)), ut = !1;
        break;
      case 4:
        u = Il, Il = Xt, a = Io(), n = Zl, Zl = en(
          t.stateNode.containerInfo
        ), al(l, t, e), ul(t), Zl = n, ut && wu && (yc = !0), ut = a, Il = u;
        break;
      case 12:
        al(l, t, e), ul(t);
        break;
      case 31:
        al(l, t, e), ul(t), u & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, gc(t, l)));
        break;
      case 13:
        al(l, t, e), ul(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (bc = vl()), u & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, gc(t, l)));
        break;
      case 22:
        n = t.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var i = Xt, o = rt, v = Il;
        Xt = i || n, Il = v || n, rt = o || c, al(l, t, e), rt = o, Il = v, Xt = i, ul(t), u & 8192 && (l = t.stateNode, l._visibility = n ? l._visibility & -2 : l._visibility | 1, !n || a === null || c || Xt || rt || (l = c || rt, e = Xt, a = rt, Xt = n || Xt, rt = l, je(t, 2), Xt = e, rt = a), !n && Il || Rf(t, n)), u & 4 && (l = t.updateQueue, l !== null && (e = l.retryQueue, e !== null && (l.retryQueue = null, gc(t, e))));
        break;
      case 19:
        al(l, t, e), ul(t), u & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, gc(t, l)));
        break;
      case 30:
        u & 512 && (rt || a === null || kt(a, a.return)), u = Io(), n = wu, c = (e & 335544064) === e, i = t.memoizedProps, wu = c && oe(
          i.default,
          i.update
        ) !== "none", al(l, t, e), ul(t), c && a !== null && ut && (t.flags |= 4), wu = n, ut = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (rt || a === null || kt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        al(l, t, e), ul(t);
    }
  }
  function ul(t) {
    var l = t.flags;
    if (l & 2) {
      try {
        for (var e, a = t.return; a !== null; ) {
          if (hm(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = t.return; u !== null; ) {
          if (Tf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (bf(u)) break;
          u = u.return;
        }
        var c = a;
        if (e == null) throw Error(h(160));
        switch (e.tag) {
          case 27:
            var i = e.stateNode, o = Nf(t);
            sc(
              t,
              o,
              i,
              c
            );
            break;
          case 5:
            var v = e.stateNode;
            e.flags & 32 && (Ua(v, ""), e.flags &= -33);
            var E = Nf(t);
            sc(
              t,
              E,
              v,
              c
            );
            break;
          case 3:
          case 4:
            var p = e.stateNode.containerInfo, m = Nf(t);
            _f(
              t,
              m,
              p,
              c
            );
            break;
          default:
            throw Error(h(161));
        }
      } catch (g) {
        mt(t, t.return, g);
      }
      t.flags &= -3;
    }
    l & 4096 && (t.flags &= -4097);
  }
  function Hm(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var l = t;
        Hm(l), l.tag === 5 && l.flags & 1024 && (l = l.stateNode, du = !0, l.reset(), du = !1), t = t.sibling;
      }
  }
  function Wa(t, l) {
    if (l.subtreeFlags & 9270)
      for (l = l.child; l !== null; )
        Rm(l, t), l = l.sibling;
    else zm(l);
  }
  function Rm(t, l) {
    var e = t.alternate;
    if (e === null) Of(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Hf = Pl = !1, Sm(), Wa(l, t), !Pl && !yc) {
            if (t = Wl, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                e = t[a];
                var u = t[a + 1];
                b0(e, t[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            t = l.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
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
            )), Hf = !0;
          }
          Wl = null;
          break;
        case 5:
          Wa(l, t);
          break;
        case 4:
          a = Pl, Pl = !1, Wa(l, t), Pl && (yc = !0), Pl = a;
          break;
        case 22:
          t.memoizedState === null && (e.memoizedState !== null ? Of(t, !1) : Wa(l, t));
          break;
        case 30:
          a = Pl, u = Sm(), Pl = !1, Wa(l, t), Pl && (t.flags |= 4);
          var n = t.memoizedProps, c = t.stateNode;
          l = fe(n, c), c = fe(e.memoizedProps, c);
          var i = oe(n.default, n.update);
          i === "none" ? l = !1 : (n = e.memoizedState, e.memoizedState = null, e = t.child, fl = 0, l = Cf(
            t,
            e,
            l,
            c,
            i,
            n,
            !0
          ), fl !== (n === null ? 0 : n.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && l ? (au(
            t,
            t.memoizedProps.onUpdate
          ), Wl = u) : u !== null && (u.push.apply(u, Wl), Wl = u), Pl = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Wa(l, t);
      }
  }
  function te(t, l) {
    if (l.subtreeFlags & 8772)
      for (l = l.child; l !== null; )
        _m(t, l.alternate, l), l = l.sibling;
  }
  function je(t, l) {
    for (t = t.child; t !== null; ) {
      var e = t, a = l;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ze(4, e, e.return), je(
            e,
            a
          );
          break;
        case 1:
          kt(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && vm(
            e,
            e.return,
            u
          ), je(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && H0(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          kt(e, e.return), e.tag !== 5 && e.tag !== 27 || Ju(e), je(
            e,
            a
          );
          break;
        case 6:
          Ju(e);
          break;
        case 26:
          kt(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || rt || u.parentNode.removeChild(u), je(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && je(
            e,
            a
          );
          break;
        case 30:
          kt(e, e.return), je(
            e,
            a
          );
          break;
        case 7:
          kt(e, e.return);
        default:
          je(
            e,
            a
          );
      }
      t = t.sibling;
    }
  }
  function jl(t, l, e) {
    for (e = (l.subtreeFlags & 8772) !== 0 ? e : e & -2, l = l.child; l !== null; ) {
      var a = l.alternate, u = t, n = l, c = n.flags, i = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          jl(
            u,
            n,
            e
          ), Ku(4, n);
          break;
        case 1:
          if (jl(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (E) {
              mt(a, a.return, E);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var o = a.stateNode;
            try {
              var v = u.shared.hiddenCallbacks;
              if (v !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < v.length; u++)
                  ls(v[u], o);
            } catch (E) {
              mt(a, a.return, E);
            }
          }
          i && c & 64 && dm(n), kl(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && gm(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || ym(n), jl(
            u,
            n,
            e
          ), i && a === null && c & 4 && pf(n), kl(n, n.return);
          break;
        case 6:
          ym(n);
          break;
        case 26:
          o = n.stateNode, n.memoizedState !== null || o === null || Xt || So(
            en(o.ownerDocument),
            n.type,
            o
          ), jl(
            u,
            n,
            e
          ), i && a === null && c & 4 && pf(n), kl(n, n.return);
          break;
        case 12:
          jl(
            u,
            n,
            e
          );
          break;
        case 31:
          jl(
            u,
            n,
            e
          ), i && c & 4 && Dm(u, n);
          break;
        case 13:
          jl(
            u,
            n,
            e
          ), i && c & 4 && Cm(u, n);
          break;
        case 22:
          n.memoizedState === null && jl(
            u,
            n,
            e
          ), kl(n, n.return);
          break;
        case 30:
          jl(
            u,
            n,
            e
          ), kl(n, n.return);
          break;
        case 7:
          kl(n, n.return);
        default:
          jl(
            u,
            n,
            e
          );
      }
      l = l.sibling;
    }
  }
  function Yf(t, l) {
    var e = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), t = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (t = l.memoizedState.cachePool.pool), t !== e && (t != null && t.refCount++, e != null && Hu(e));
  }
  function Bf(t, l) {
    t = null, l.alternate !== null && (t = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== t && (l.refCount++, t != null && Hu(t));
  }
  function Rl(t, l, e, a) {
    var u = (e & 335544064) === e;
    if (l.subtreeFlags & (u ? 10262 : 10256))
      for (l = l.child; l !== null; )
        qm(
          t,
          l,
          e,
          a
        ), l = l.sibling;
    else u && pm(l);
  }
  function qm(t, l, e, a) {
    var u = (e & 335544064) === e;
    u && l.alternate === null && l.return !== null && l.return.alternate !== null && vc(l);
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Rl(
          t,
          l,
          e,
          a
        ), n & 2048 && Ku(9, l);
        break;
      case 1:
        Rl(
          t,
          l,
          e,
          a
        );
        break;
      case 3:
        Rl(
          t,
          l,
          e,
          a
        ), u && Hf && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), n & 2048 && (n = null, l.alternate !== null && (n = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== n && (l.refCount++, n != null && Hu(n)));
        break;
      case 12:
        if (n & 2048) {
          Rl(
            t,
            l,
            e,
            a
          ), n = l.stateNode;
          try {
            var c = l.memoizedProps, i = c.id, o = c.onPostCommit;
            typeof o == "function" && o(
              i,
              l.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (v) {
            mt(l, l.return, v);
          }
        } else
          Rl(
            t,
            l,
            e,
            a
          );
        break;
      case 31:
        Rl(
          t,
          l,
          e,
          a
        );
        break;
      case 13:
        Rl(
          t,
          l,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = l.stateNode, i = l.alternate, l.memoizedState !== null ? (u && i !== null && i.memoizedState === null && vc(i), c._visibility & 2 ? Rl(
          t,
          l,
          e,
          a
        ) : $u(
          t,
          l
        )) : (u && i !== null && i.memoizedState !== null && vc(l), c._visibility & 2 ? Rl(
          t,
          l,
          e,
          a
        ) : (c._visibility |= 2, Fa(
          t,
          l,
          e,
          a,
          (l.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Yf(i, l);
        break;
      case 24:
        Rl(
          t,
          l,
          e,
          a
        ), n & 2048 && Bf(l.alternate, l);
        break;
      case 30:
        u && (n = l.alternate, n !== null && (Fl(n.child, !0), Fl(l.child, !0))), Rl(
          t,
          l,
          e,
          a
        );
        break;
      default:
        Rl(
          t,
          l,
          e,
          a
        );
    }
  }
  function Fa(t, l, e, a, u) {
    for (u = u && ((l.subtreeFlags & 10256) !== 0 || !1), l = l.child; l !== null; ) {
      var n = t, c = l, i = e, o = a, v = c.flags;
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
          ) : $u(
            n,
            c
          ) : (E._visibility |= 2, Fa(
            n,
            c,
            i,
            o,
            u
          )), u && v & 2048 && Yf(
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
          ), u && v & 2048 && Bf(c.alternate, c);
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
      l = l.sibling;
    }
  }
  function $u(t, l) {
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; ) {
        var e = t, a = l, u = a.flags;
        switch (a.tag) {
          case 22:
            $u(e, a), u & 2048 && Yf(
              a.alternate,
              a
            );
            break;
          case 24:
            $u(e, a), u & 2048 && Bf(a.alternate, a);
            break;
          default:
            $u(e, a);
        }
        l = l.sibling;
      }
  }
  var Ea = 8192;
  function Sa(t, l, e) {
    if (t.subtreeFlags & Ea)
      for (t = t.child; t !== null; )
        Ym(
          t,
          l,
          e
        ), t = t.sibling;
  }
  function Ym(t, l, e) {
    switch (t.tag) {
      case 26:
        Sa(
          t,
          l,
          e
        ), t.flags & Ea && (t.memoizedState !== null ? Fv(
          e,
          Zl,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (l & 335544128) === l && Q0(e, t)));
        break;
      case 5:
        Sa(
          t,
          l,
          e
        ), t.flags & Ea && (t = t.stateNode, (l & 335544128) === l && Q0(e, t));
        break;
      case 3:
      case 4:
        var a = Zl;
        Zl = en(t.stateNode.containerInfo), Sa(
          t,
          l,
          e
        ), Zl = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Ea, Ea = 16777216, Sa(
          t,
          l,
          e
        ), Ea = a) : Sa(
          t,
          l,
          e
        ));
        break;
      case 30:
        if ((t.flags & Ea) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var u = t.stateNode;
          u.paired = null, bl === null && (bl = /* @__PURE__ */ new Map()), bl.set(a, u);
        }
        Sa(
          t,
          l,
          e
        );
        break;
      default:
        Sa(
          t,
          l,
          e
        );
    }
  }
  function Bm(t) {
    var l = t.alternate;
    if (l !== null && (t = l.child, t !== null)) {
      l.child = null;
      do
        l = t.sibling, t.sibling = null, t = l;
      while (t !== null);
    }
  }
  function ku(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          Qt = a, Gm(
            a,
            t
          );
        }
      Bm(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        xm(t), t = t.sibling;
  }
  function xm(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ku(t), t.flags & 2048 && Ze(9, t, t.return);
        break;
      case 3:
        ku(t);
        break;
      case 12:
        ku(t);
        break;
      case 22:
        var l = t.stateNode;
        t.memoizedState !== null && l._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (l._visibility &= -3, Ec(t)) : ku(t);
        break;
      default:
        ku(t);
    }
  }
  function Ec(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          Qt = a, Gm(
            a,
            t
          );
        }
      Bm(t);
    }
    for (t = t.child; t !== null; ) {
      switch (l = t, l.tag) {
        case 0:
        case 11:
        case 15:
          Ze(8, l, l.return), Ec(l);
          break;
        case 22:
          e = l.stateNode, e._visibility & 2 && (e._visibility &= -3, Ec(l));
          break;
        default:
          Ec(l);
      }
      t = t.sibling;
    }
  }
  function Gm(t, l) {
    for (; Qt !== null; ) {
      var e = Qt;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Ze(8, e, l);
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
      if (a = e.child, a !== null) a.return = e, Qt = a;
      else
        t: for (e = t; Qt !== null; ) {
          a = Qt;
          var u = a.sibling, n = a.return;
          if (Am(a), a === e) {
            Qt = null;
            break t;
          }
          if (u !== null) {
            u.return = n, Qt = u;
            break t;
          }
          Qt = n;
        }
    }
  }
  var J1 = {
    getCacheForType: function(t) {
      var l = Jt(Ut), e = l.data.get(t);
      return e === void 0 && (e = t(), l.data.set(t, e)), e;
    },
    cacheSignal: function() {
      return Jt(Ut).controller.signal;
    }
  }, w1 = typeof WeakMap == "function" ? WeakMap : Map, it = 0, Et = null, $ = null, W = 0, st = 0, Tl = null, Xe = !1, Ia = !1, xf = !1, Ee = 0, Mt = 0, Qe = 0, ba = 0, Sc = 0, pl = 0, Pa = 0, Wu = null, rl = null, Gf = !1, bc = 0, Zm = 0, Tc = 1 / 0, pc = null, Ve = null, _t = 0, Xl = null, Ta = null, le = 0, Zf = 0, jf = null, jm = null, tu = null, lu = null, eu = null, Fu = 0, zc = null;
  function zl() {
    return (it & 2) !== 0 && W !== 0 ? W & -W : U.T !== null ? Wf() : Vo();
  }
  function Xm() {
    if (pl === 0)
      if ((W & 536870912) === 0 || J) {
        var t = gn;
        gn <<= 1, (gn & 3932160) === 0 && (gn = 262144), pl = t;
      } else pl = 536870912;
    return t = wt.current, t !== null && (t.flags |= 32), pl;
  }
  function au(t, l) {
    if (l != null) {
      var e = t.stateNode, a = e.ref;
      a === null && (a = e.ref = T0(
        fe(t.memoizedProps, e)
      )), lu === null && (lu = []), lu.push(l.bind(null, a));
    }
  }
  function sl(t, l, e) {
    (t === Et && (st === 2 || st === 9) || t.cancelPendingCommit !== null) && (uu(t, 0), Le(
      t,
      W,
      pl,
      !1
    )), Eu(t, e), ((it & 2) === 0 || t !== Et) && (t === Et && ((it & 2) === 0 && (ba |= e), Mt === 4 && Le(
      t,
      W,
      pl,
      !1
    )), ee(t));
  }
  function Qm(t, l, e) {
    if ((it & 6) !== 0) throw Error(h(327));
    var a = !e && (l & 127) === 0 && (l & t.expiredLanes) === 0 || gu(t, l), u = a ? W1(t, l) : Qf(t, l, !0), n = a;
    do {
      if (u === 0) {
        Ia && !a && Le(t, l, 0, !1);
        break;
      } else {
        if (e = t.current.alternate, n && !$1(e)) {
          u = Qf(t, l, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = l, t.errorRecoveryDisabledLanes & n)
            var c = 0;
          else
            c = t.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            l = c;
            t: {
              var i = t;
              u = Wu;
              var o = i.current.memoizedState.isDehydrated;
              if (o && (uu(i, c).flags |= 256), c = Qf(
                i,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (xf && !o) {
                  i.errorRecoveryDisabledLanes |= n, ba |= n, u = 4;
                  break t;
                }
                n = rl, rl = u, n !== null && (rl === null ? rl = n : rl.push.apply(
                  rl,
                  n
                ));
              }
              u = c;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          uu(t, 0), Le(t, l, 0, !0);
          break;
        }
        t: {
          switch (a = t, n = u, n) {
            case 0:
            case 1:
              throw Error(h(345));
            case 4:
              if ((l & 4194048) !== l && (l & 62914560) !== l)
                break;
            case 6:
              Le(
                a,
                l,
                pl,
                !Xe
              );
              break t;
            case 2:
              rl = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(h(329));
          }
          if ((l & 62914560) === l && (u = bc + 300 - vl(), 10 < u)) {
            if (Le(
              a,
              l,
              pl,
              !Xe
            ), Sn(a, 0, !0) !== 0) break t;
            le = l, a.timeoutHandle = io(
              Vm.bind(
                null,
                a,
                e,
                rl,
                pc,
                Gf,
                l,
                pl,
                ba,
                Pa,
                Xe,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break t;
          }
          Vm(
            a,
            e,
            rl,
            pc,
            Gf,
            l,
            pl,
            ba,
            Pa,
            Xe,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ee(t);
  }
  function Vm(t, l, e, a, u, n, c, i, o, v, E, p, m, g) {
    t.timeoutHandle = -1;
    var _ = l.subtreeFlags, C = (n & 335544064) === n;
    if (p = null, (C || _ & 8192 || (_ & 16785408) === 16785408) && (p = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Jl
    }, bl = null, Ym(
      l,
      n,
      p
    ), C && (_ = p, C = t.containerInfo, C = (C.nodeType === 9 ? C : C.ownerDocument).__reactViewTransition, C != null && (_.count++, _.waitingForViewTransition = !0, _ = nn.bind(_), C.finished.then(_, _))), _ = (n & 62914560) === n ? bc - vl() : (n & 4194048) === n ? Zm - vl() : 0, _ = Iv(
      p,
      _
    ), _ !== null)) {
      le = n, t.cancelPendingCommit = _(
        Fm.bind(
          null,
          t,
          l,
          n,
          e,
          a,
          u,
          c,
          i,
          o,
          v,
          E,
          p,
          null,
          m,
          g
        )
      ), Le(t, n, c, !v);
      return;
    }
    Fm(
      t,
      l,
      n,
      e,
      a,
      u,
      c,
      i,
      o,
      v,
      E,
      p
    );
  }
  function $1(t) {
    for (var l = t; ; ) {
      var e = l.tag;
      if ((e === 0 || e === 11 || e === 15) && l.flags & 16384 && (e = l.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!El(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = l.child, l.subtreeFlags & 16384 && e !== null)
        e.return = l, l = e;
      else {
        if (l === t) break;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t) return !0;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    }
    return !0;
  }
  function Le(t, l, e, a) {
    l = Go(t, l), l &= ~Sc, l &= ~ba, t.suspendedLanes |= l, t.pingedLanes &= ~l, a && (t.warmLanes |= l), a = t.expirationTimes;
    for (var u = l; 0 < u; ) {
      var n = 31 - hl(u), c = 1 << n;
      a[n] = -1, u &= ~c;
    }
    e !== 0 && jo(t, e, l);
  }
  function Nc() {
    return (it & 6) === 0 ? (Iu(0), !1) : !0;
  }
  function Xf() {
    if ($ !== null) {
      if (st === 0)
        var t = $.return;
      else
        t = $, me = fa = null, $i(t), La = null, Yu = 0, t = $;
      for (; t !== null; )
        mm(t.alternate, t), t = t.return;
      $ = null;
    }
  }
  function uu(t, l) {
    var e = t.timeoutHandle;
    return e !== -1 && (t.timeoutHandle = -1, Ev(e)), e = t.cancelPendingCommit, e !== null && (t.cancelPendingCommit = null, e()), le = 0, Xf(), Et = t, $ = e = re(t.current, null), W = l, st = 0, Tl = null, Xe = !1, Ia = gu(t, l), xf = !1, Pa = pl = Sc = ba = Qe = Mt = 0, rl = Wu = null, Gf = !1, Ee = Go(t, l), Hn(), e;
  }
  function Lm(t, l) {
    V = null, U.H = ac, l === Va || l === Vn ? (l = Fr(), st = 3) : l === Yi ? (l = Fr(), st = 4) : st = l === rf ? 8 : l !== null && typeof l == "object" && typeof l.then == "function" ? 6 : 1, Tl = l, $ === null && (Mt = 1, uc(
      t,
      Dl(l, t.current)
    ));
  }
  function Km() {
    var t = wt.current;
    return t === null ? !0 : (W & 4194048) === W ? Pt === null : (W & 62914560) === W || (W & 536870912) !== 0 ? t === Pt : !1;
  }
  function Jm() {
    var t = U.H;
    return U.H = ac, t === null ? ac : t;
  }
  function wm() {
    var t = U.A;
    return U.A = J1, t;
  }
  function _c() {
    Mt = 4, Xe || (W & 4194048) !== W && wt.current !== null || (Ia = !0), (Qe & 134217727) === 0 && (ba & 134217727) === 0 || Et === null || Le(
      Et,
      W,
      pl,
      !1
    );
  }
  function Qf(t, l, e) {
    var a = it;
    it |= 2;
    var u = Jm(), n = wm();
    (Et !== t || W !== l) && (pc = null, uu(t, l)), l = !1;
    var c = Mt;
    t: do
      try {
        if (st !== 0 && $ !== null) {
          var i = $, o = Tl;
          switch (st) {
            case 8:
              Xf(), c = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              wt.current === null && (l = !0);
              var v = st;
              if (st = 0, Tl = null, nu(t, i, o, v), e && Ia) {
                c = 0;
                break t;
              }
              break;
            default:
              v = st, st = 0, Tl = null, nu(t, i, o, v);
          }
        }
        k1(), c = Mt;
        break;
      } catch (E) {
        Lm(t, E);
      }
    while (!0);
    return l && t.shellSuspendCounter++, me = fa = null, it = a, U.H = u, U.A = n, $ === null && (Et = null, W = 0, Hn()), c;
  }
  function k1() {
    for (; $ !== null; ) $m($);
  }
  function W1(t, l) {
    var e = it;
    it |= 2;
    var a = Jm(), u = wm();
    Et !== t || W !== l ? (pc = null, Tc = vl() + 500, uu(t, l)) : Ia = gu(
      t,
      l
    );
    t: do
      try {
        if (st !== 0 && $ !== null) {
          l = $;
          var n = Tl;
          l: switch (st) {
            case 1:
              st = 0, Tl = null, nu(t, l, n, 1);
              break;
            case 2:
            case 9:
              if (kr(n)) {
                st = 0, Tl = null, km(l);
                break;
              }
              l = function() {
                st !== 2 && st !== 9 || Et !== t || (st = 7), ee(t);
              }, n.then(l, l);
              break t;
            case 3:
              st = 7;
              break t;
            case 4:
              st = 5;
              break t;
            case 7:
              kr(n) ? (st = 0, Tl = null, km(l)) : (st = 0, Tl = null, nu(t, l, n, 7));
              break;
            case 5:
              var c = null;
              switch ($.tag) {
                case 26:
                  c = $.memoizedState;
                case 5:
                case 27:
                  var i = $;
                  if (c ? j0(c) : i.stateNode.complete) {
                    st = 0, Tl = null;
                    var o = i.sibling;
                    if (o !== null) $ = o;
                    else {
                      var v = i.return;
                      v !== null ? ($ = v, Oc(v)) : $ = null;
                    }
                    break l;
                  }
              }
              st = 0, Tl = null, nu(t, l, n, 5);
              break;
            case 6:
              st = 0, Tl = null, nu(t, l, n, 6);
              break;
            case 8:
              Xf(), Mt = 6;
              break t;
            default:
              throw Error(h(462));
          }
        }
        F1();
        break;
      } catch (E) {
        Lm(t, E);
      }
    while (!0);
    return me = fa = null, U.H = a, U.A = u, it = e, $ !== null ? 0 : (Et = null, W = 0, Hn(), Mt);
  }
  function F1() {
    for (; $ !== null && !vd(); )
      $m($);
  }
  function $m(t) {
    var l = rm(t.alternate, t, Ee);
    t.memoizedProps = t.pendingProps, l === null ? Oc(t) : $ = l;
  }
  function km(t) {
    var l = t, e = l.alternate;
    switch (l.tag) {
      case 15:
      case 0:
        l = am(
          e,
          l,
          l.pendingProps,
          l.type,
          void 0,
          W
        );
        break;
      case 11:
        l = am(
          e,
          l,
          l.pendingProps,
          l.type.render,
          l.ref,
          W
        );
        break;
      case 5:
        $i(l);
        var a = l;
        a === jt && (J ? (Gn(a), a.tag === 5 && a.stateNode != null && (Tt = a.stateNode)) : (Gn(a), J = !0));
      default:
        mm(e, l), l = $ = Gr(l, Ee), l = rm(e, l, Ee);
    }
    t.memoizedProps = t.pendingProps, l === null ? Oc(t) : $ = l;
  }
  function nu(t, l, e, a) {
    me = fa = null, $i(l), La = null, Yu = 0;
    var u = l.return;
    try {
      if (G1(
        t,
        u,
        l,
        e,
        W
      )) {
        Mt = 1, uc(
          t,
          Dl(e, t.current)
        ), $ = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw $ = u, n;
      Mt = 1, uc(
        t,
        Dl(e, t.current)
      ), $ = null;
      return;
    }
    l.flags & 32768 ? (J || a === 1 ? t = !0 : Ia || (W & 536870912) !== 0 ? t = !1 : (Xe = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = wt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Wm(l, t)) : Oc(l);
  }
  function Oc(t) {
    var l = t;
    do {
      if ((l.flags & 32768) !== 0) {
        Wm(
          l,
          Xe
        );
        return;
      }
      t = l.return;
      var e = Q1(
        l.alternate,
        l,
        Ee
      );
      if (e !== null) {
        $ = e;
        return;
      }
      if (l = l.sibling, l !== null) {
        $ = l;
        return;
      }
      $ = l = t;
    } while (l !== null);
    Mt === 0 && (Mt = 5);
  }
  function Wm(t, l) {
    do {
      var e = V1(t.alternate, t);
      if (e !== null) {
        e.flags &= 32767, $ = e;
        return;
      }
      if (e = t.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !l && (t = t.sibling, t !== null)) {
        $ = t;
        return;
      }
      $ = t = e;
    } while (t !== null);
    Mt = 6, $ = null;
  }
  function Fm(t, l, e, a, u, n, c, i, o, v, E, p) {
    t.cancelPendingCommit = null;
    do
      Ac();
    while (_t !== 0);
    if ((it & 6) !== 0) throw Error(h(327));
    if (l !== null) {
      if (l === t.current) throw Error(h(177));
      t === Et && ($ = Et = null, W = 0), Ta = l, Xl = t, le = e, jf = u, jm = a, I1(
        t,
        l,
        e,
        c,
        i,
        o,
        p
      );
    }
  }
  function I1(t, l, e, a, u, n, c) {
    var i = l.lanes | l.childLanes;
    if (Zf = i, i |= pi, Nd(
      t,
      e,
      i,
      a,
      u,
      n
    ), lu = null, (e & 335544064) === e ? (eu = O1(t), a = 10262) : (eu = null, a = 10256), (l.subtreeFlags & a) !== 0 || (l.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, uv(yn, function() {
      return Jf(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), mc = !1, a = (l.flags & 13878) !== 0, (l.subtreeFlags & 13878) !== 0 || a) {
      a = U.T, U.T = null, u = X.p, X.p = 2, n = it, it |= 4;
      try {
        L1(t, l, e);
      } finally {
        it = n, X.p = u, U.T = a;
      }
    }
    _t = 1, mc ? tu = Nv(
      c,
      t.containerInfo,
      eu,
      Vf,
      Lf,
      tv,
      Kf,
      Jf,
      P1
    ) : (Vf(), Lf(), Kf());
  }
  function P1(t) {
    if (_t !== 0) {
      var l = Xl.onRecoverableError;
      l(t, { componentStack: null });
    }
  }
  function tv() {
    _t === 3 && (_t = 0, Rm(Ta, Xl), _t = 4);
  }
  function Vf() {
    if (_t === 1) {
      _t = 0;
      var t = Xl, l = Ta, e = le, a = (l.flags & 13878) !== 0;
      if ((l.subtreeFlags & 13878) !== 0 || a) {
        a = U.T, U.T = null;
        var u = X.p;
        X.p = 2;
        var n = it;
        it |= 4;
        try {
          wu = yc = !1, Um(l, t, e), e = uo;
          var c = Mr(t.containerInfo), i = e.focusedElem, o = e.selectionRange;
          if (c !== i && i && i.ownerDocument && Ar(
            i.ownerDocument.documentElement,
            i
          )) {
            if (o !== null && gi(i)) {
              var v = o.start, E = o.end;
              if (E === void 0 && (E = v), "selectionStart" in i)
                i.selectionStart = v, i.selectionEnd = Math.min(
                  E,
                  i.value.length
                );
              else {
                var p = i.ownerDocument || document, m = p && p.defaultView || window;
                if (m.getSelection) {
                  var g = m.getSelection(), _ = i.textContent.length, C = Math.min(o.start, _), L = o.end === void 0 ? C : Math.min(o.end, _);
                  !g.extend && C > L && (c = L, L = C, C = c);
                  var d = Or(
                    i,
                    C
                  ), r = Or(
                    i,
                    L
                  );
                  if (d && r && (g.rangeCount !== 1 || g.anchorNode !== d.node || g.anchorOffset !== d.offset || g.focusNode !== r.node || g.focusOffset !== r.offset)) {
                    var y = p.createRange();
                    y.setStart(d.node, d.offset), g.removeAllRanges(), C > L ? (g.addRange(y), g.extend(r.node, r.offset)) : (y.setEnd(r.node, r.offset), g.addRange(y));
                  }
                }
              }
            }
            for (p = [], g = i; g = g.parentNode; )
              g.nodeType === 1 && p.push({
                element: g,
                left: g.scrollLeft,
                top: g.scrollTop
              });
            for (typeof i.focus == "function" && i.focus(), i = 0; i < p.length; i++) {
              var T = p[i];
              T.element.scrollLeft = T.left, T.element.scrollTop = T.top;
            }
          }
          du = !!ao, uo = ao = null;
        } finally {
          it = n, X.p = u, U.T = a;
        }
      }
      t.current = l, _t = 2;
    }
  }
  function Lf() {
    if (_t === 2) {
      _t = 0;
      var t = Xl, l = Ta, e = (l.flags & 8772) !== 0;
      if ((l.subtreeFlags & 8772) !== 0 || e) {
        e = U.T, U.T = null;
        var a = X.p;
        X.p = 2;
        var u = it;
        it |= 4;
        try {
          _m(t, l.alternate, l);
        } finally {
          it = u, X.p = a, U.T = e;
        }
      }
      _t = 3;
    }
  }
  function Kf() {
    if (_t === 4 || _t === 3) {
      _t = 0;
      var t = tu;
      tu = null, yd();
      var l = Xl, e = Ta, a = le, u = jm, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? _t = 5 : (_t = 0, Ta = Xl = null, Im(l, l.pendingLanes)), n = l.pendingLanes, n === 0 && (Ve = null), Pc(a), e = e.stateNode, yl && typeof yl.onCommitFiberRoot == "function")
        try {
          yl.onCommitFiberRoot(
            hu,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = U.T, n = X.p, X.p = 2, U.T = null;
        try {
          for (var c = l.onRecoverableError, i = 0; i < u.length; i++) {
            var o = u[i];
            c(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          U.T = e, X.p = n;
        }
      }
      if (u = lu, c = eu, eu = null, u !== null && (lu = null, c === null && (c = []), t !== null))
        for (o = 0; o < u.length; o++)
          e = (0, u[o])(
            c
          ), e !== void 0 && t.finished.finally(e);
      (le & 3) !== 0 && Ac(), ee(l), n = l.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? l === zc ? Fu++ : (Fu = 0, zc = l) : (Fu = 0, zc = null), Iu(0);
    }
  }
  function Im(t, l) {
    (t.pooledCacheLanes &= l) === 0 && (l = t.pooledCache, l != null && (t.pooledCache = null, Hu(l)));
  }
  function Ac() {
    return tu !== null && (tu.skipTransition(), tu = null), Vf(), Lf(), Kf(), Jf();
  }
  function Jf() {
    if (_t !== 5) return !1;
    var t = Xl, l = Zf;
    Zf = 0;
    var e = Pc(le), a = U.T, u = X.p;
    try {
      X.p = 32 > e ? 32 : e, U.T = null, e = jf, jf = null;
      var n = Xl, c = le;
      if (_t = 0, Ta = Xl = null, le = 0, (it & 6) !== 0) throw Error(h(331));
      var i = it;
      if (it |= 4, xm(n.current), qm(
        n,
        n.current,
        c,
        e
      ), it = i, Iu(0, !1), yl && typeof yl.onPostCommitFiberRoot == "function")
        try {
          yl.onPostCommitFiberRoot(hu, n);
        } catch {
        }
      return !0;
    } finally {
      X.p = u, U.T = a, Im(t, l);
    }
  }
  function Pm(t, l, e) {
    l = Dl(e, l), l = of(t.stateNode, l, 2), t = Ye(t, l, 2), t !== null && (Eu(t, 2), ee(t));
  }
  function mt(t, l, e) {
    if (t.tag === 3)
      Pm(t, t, e);
    else
      for (; l !== null; ) {
        if (l.tag === 3) {
          Pm(
            l,
            t,
            e
          );
          break;
        } else if (l.tag === 1) {
          var a = l.stateNode;
          if (typeof l.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ve === null || !Ve.has(a))) {
            t = Dl(e, t), e = ks(2), a = Ye(l, e, 2), a !== null && (Ws(
              e,
              a,
              l,
              t
            ), Eu(a, 2), ee(a));
            break;
          }
        }
        l = l.return;
      }
  }
  function wf(t, l, e) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new w1();
      var u = /* @__PURE__ */ new Set();
      a.set(l, u);
    } else
      u = a.get(l), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(l, u));
    u.has(e) || (xf = !0, u.add(e), t = lv.bind(null, t, l, e), l.then(t, t));
  }
  function lv(t, l, e) {
    var a = t.pingCache;
    a !== null && a.delete(l), t.pingedLanes |= t.suspendedLanes & e, t.warmLanes &= ~e, Et === t && (W & e) === e && ((Mt === 4 || Mt === 3 && (W & 62914560) === W && 300 > vl() - bc) && (it & 2) === 0 ? uu(t, 0) : Sc |= e, Pa === W && (Pa = 0)), ee(t);
  }
  function t0(t, l) {
    l === 0 && (l = Zo()), t = na(t, l), t !== null && (Eu(t, l), ee(t));
  }
  function ev(t) {
    var l = t.memoizedState, e = 0;
    l !== null && (e = l.retryLane), t0(t, e);
  }
  function av(t, l) {
    var e = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, u = t.memoizedState;
        u !== null && (e = u.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(h(314));
    }
    a !== null && a.delete(l), t0(t, e);
  }
  function uv(t, l) {
    return kc(t, l);
  }
  var cu = null, iu = null, $f = !1, Mc = !1, kf = !1, Ke = 0;
  function ee(t) {
    t !== iu && t.next === null && (iu === null ? cu = iu = t : iu = iu.next = t), Mc = !0, $f || ($f = !0, cv());
  }
  function Iu(t, l) {
    if (!kf && Mc) {
      kf = !0;
      do
        for (var e = !1, a = cu; a !== null; ) {
          if (t !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var c = a.suspendedLanes, i = a.pingedLanes;
              n = (1 << 31 - hl(42 | t) + 1) - 1, n &= u & ~(c & ~i), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, u0(a, n));
          } else
            n = W, n = Sn(
              a,
              a === Et ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || gu(a, n) || (e = !0, u0(a, n));
          a = a.next;
        }
      while (e);
      kf = !1;
    }
  }
  function nv() {
    l0();
  }
  function l0() {
    Mc = $f = !1;
    var t = 0;
    Ke !== 0 && gv() && (t = Ke);
    for (var l = vl(), e = null, a = cu; a !== null; ) {
      var u = a.next, n = e0(a, l);
      n === 0 ? (a.next = null, e === null ? cu = u : e.next = u, u === null && (iu = e)) : (e = a, (t !== 0 || (n & 3) !== 0) && (Mc = !0)), a = u;
    }
    _t !== 0 && _t !== 5 || Iu(t), Ke !== 0 && (Ke = 0);
  }
  function e0(t, l) {
    for (var e = t.suspendedLanes, a = t.pingedLanes, u = t.expirationTimes, n = t.pendingLanes & -62914561; 0 < n; ) {
      var c = 31 - hl(n), i = 1 << c, o = u[c];
      o === -1 ? ((i & e) === 0 || (i & a) !== 0) && (u[c] = zd(i, l)) : o <= l && (t.expiredLanes |= i), n &= ~i;
    }
    if (l = Et, e = W, e = Sn(
      t,
      t === l ? e : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, e === 0 || t === l && (st === 2 || st === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && Wc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((e & 3) === 0 || gu(t, e)) {
      if (l = e & -e, l === t.callbackPriority) return l;
      switch (a !== null && Wc(a), Pc(e)) {
        case 2:
        case 8:
          e = Bo;
          break;
        case 32:
          e = yn;
          break;
        case 268435456:
          e = xo;
          break;
        default:
          e = yn;
      }
      return a = a0.bind(null, t), e = kc(e, a), t.callbackPriority = l, t.callbackNode = e, l;
    }
    return a !== null && a !== null && Wc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function a0(t, l) {
    if (_t !== 0 && _t !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var e = t.callbackNode;
    if (Ac() && t.callbackNode !== e)
      return null;
    var a = W;
    return a = Sn(
      t,
      t === Et ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Qm(t, a, l), e0(t, vl()), t.callbackNode != null && t.callbackNode === e ? a0.bind(null, t) : null);
  }
  function u0(t, l) {
    if (Ac()) return null;
    Qm(t, l, !0);
  }
  function cv() {
    Sv(function() {
      (it & 6) !== 0 ? kc(
        Yo,
        nv
      ) : l0();
    });
  }
  function Wf() {
    if (Ke === 0) {
      var t = sa;
      t === 0 && (t = hn, hn <<= 1, (hn & 261888) === 0 && (hn = 256)), Ke = t;
    }
    return Ke;
  }
  function n0(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Nn(t);
  }
  function iv(t, l, e, a, u) {
    if (l === "submit" && e && e.stateNode === u) {
      var n = n0(
        (u[cl] || null).action
      ), c = a.submitter;
      c && (l = (l = c[cl] || null) ? n0(l.formAction) : c.getAttribute("formAction"), l !== null && (n = l, c = null));
      var i = new Mn(
        "action",
        "action",
        null,
        a,
        u
      );
      t.push({
        event: i,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Ke !== 0) {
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
    var If = Ti[Ff], fv = If.toLowerCase(), ov = If[0].toUpperCase() + If.slice(1);
    xl(
      fv,
      "on" + ov
    );
  }
  xl(Ur, "onAnimationEnd"), xl(Hr, "onAnimationIteration"), xl(Rr, "onAnimationStart"), xl("dblclick", "onDoubleClick"), xl("focusin", "onFocus"), xl("focusout", "onBlur"), xl(E1, "onTransitionRun"), xl(S1, "onTransitionStart"), xl(b1, "onTransitionCancel"), xl(qr, "onTransitionEnd"), Da("onMouseEnter", ["mouseout", "mouseover"]), Da("onMouseLeave", ["mouseout", "mouseover"]), Da("onPointerEnter", ["pointerout", "pointerover"]), Da("onPointerLeave", ["pointerout", "pointerover"]), ea(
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
  ), rv = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Pu)
  );
  function c0(t, l) {
    l = (l & 4) !== 0;
    for (var e = 0; e < t.length; e++) {
      var a = t[e], u = a.event;
      a = a.listeners;
      t: {
        var n = void 0;
        if (l)
          for (var c = a.length - 1; 0 <= c; c--) {
            var i = a[c], o = i.instance, v = i.currentTarget;
            if (i = i.listener, o !== n && u.isPropagationStopped())
              break t;
            n = i, u.currentTarget = v;
            try {
              n(u);
            } catch (E) {
              Un(E);
            }
            u.currentTarget = null, n = o;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (i = a[c], o = i.instance, v = i.currentTarget, i = i.listener, o !== n && u.isPropagationStopped())
              break t;
            n = i, u.currentTarget = v;
            try {
              n(u);
            } catch (E) {
              Un(E);
            }
            u.currentTarget = null, n = o;
          }
      }
    }
  }
  function k(t, l) {
    var e = l[Ko];
    e === void 0 && (e = l[Ko] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    e.has(a) || (i0(l, t, 2, !1), e.add(a));
  }
  function Pf(t, l, e) {
    var a = 0;
    l && (a |= 4), i0(
      e,
      t,
      a,
      l
    );
  }
  var Dc = "_reactListening" + Math.random().toString(36).slice(2);
  function to(t) {
    if (!t[Dc]) {
      t[Dc] = !0, $o.forEach(function(e) {
        e !== "selectionchange" && (rv.has(e) || Pf(e, !1, t), Pf(e, !0, t));
      });
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      l === null || l[Dc] || (l[Dc] = !0, Pf("selectionchange", !1, l));
    }
  }
  function i0(t, l, e, a) {
    switch (W0(l)) {
      case 2:
        var u = ey;
        break;
      case 8:
        u = ay;
        break;
      default:
        u = To;
    }
    e = u.bind(
      null,
      l,
      e,
      t
    ), u = void 0, !ii || l !== "touchstart" && l !== "touchmove" && l !== "wheel" || (u = !0), a ? u !== void 0 ? t.addEventListener(l, e, {
      capture: !0,
      passive: u
    }) : t.addEventListener(l, e, !0) : u !== void 0 ? t.addEventListener(l, e, {
      passive: u
    }) : t.addEventListener(l, e, !1);
  }
  function lo(t, l, e, a, u) {
    var n = a;
    if ((l & 1) === 0 && (l & 2) === 0 && a !== null)
      t: for (; ; ) {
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
            if (c = la(i), c === null) return;
            if (o = c.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = n = c;
              continue t;
            }
            i = i.parentNode;
          }
        }
        a = a.return;
      }
    ir(function() {
      var v = n, E = ni(e), p = [];
      t: {
        var m = Yr.get(t);
        if (m !== void 0) {
          var g = Mn, _ = t;
          switch (t) {
            case "keypress":
              if (On(e) === 0) break t;
            case "keydown":
            case "keyup":
              g = $d;
              break;
            case "focusin":
              _ = "focus", g = si;
              break;
            case "focusout":
              _ = "blur", g = si;
              break;
            case "beforeblur":
            case "afterblur":
              g = si;
              break;
            case "click":
              if (e.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              g = rr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              g = Bd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              g = Pd;
              break;
            case Ur:
            case Hr:
            case Rr:
              g = Zd;
              break;
            case qr:
              g = l1;
              break;
            case "scroll":
            case "scrollend":
              g = qd;
              break;
            case "wheel":
              g = a1;
              break;
            case "copy":
            case "cut":
            case "paste":
              g = Xd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              g = mr;
              break;
            case "submit":
              g = Fd;
              break;
            case "toggle":
            case "beforetoggle":
              g = n1;
          }
          var C = (l & 4) !== 0, L = !C && (t === "scroll" || t === "scrollend"), d = C ? m !== null ? m + "Capture" : null : m;
          C = [];
          for (var r = v, y; r !== null; ) {
            var T = r;
            if (y = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || y === null || d === null || (T = Tu(r, d), T != null && C.push(
              tn(r, T, y)
            )), L) break;
            r = r.return;
          }
          0 < C.length && (m = new g(
            m,
            _,
            null,
            e,
            E
          ), p.push({ event: m, listeners: C }));
        }
      }
      if ((l & 7) === 0) {
        t: {
          if (g = t === "mouseover" || t === "pointerover", m = t === "mouseout" || t === "pointerout", g && e !== ui && (_ = e.relatedTarget || e.fromElement) && (la(_) || _[Oa]))
            break t;
          (m || g) && (_ = E.window === E ? E : (g = E.ownerDocument) ? g.defaultView || g.parentWindow : window, m ? (g = e.relatedTarget || e.toElement, m = v, g = g ? la(g) : null, g !== null && (L = N(g), C = g.tag, g !== L || C !== 5 && C !== 27 && C !== 6) && (g = null)) : (m = null, g = v), m !== g && (C = rr, T = "onMouseLeave", d = "onMouseEnter", r = "mouse", (t === "pointerout" || t === "pointerover") && (C = mr, T = "onPointerLeave", d = "onPointerEnter", r = "pointer"), L = m == null ? _ : bu(m), y = g == null ? _ : bu(g), _ = new C(
            T,
            r + "leave",
            m,
            e,
            E
          ), _.target = L, _.relatedTarget = y, T = null, la(E) === v && (C = new C(
            d,
            r + "enter",
            g,
            e,
            E
          ), C.target = y, C.relatedTarget = L, T = C), L = T, C = m && g ? ml(
            m,
            g,
            sv
          ) : null, m !== null && f0(
            p,
            _,
            m,
            C,
            !1
          ), g !== null && L !== null && f0(
            p,
            L,
            g,
            C,
            !0
          )));
        }
        t: {
          if (m = v ? bu(v) : window, g = m.nodeName && m.nodeName.toLowerCase(), g === "select" || g === "input" && m.type === "file")
            var D = br;
          else if (Er(m))
            if (Tr)
              D = y1;
            else {
              D = d1;
              var F = m1;
            }
          else
            g = m.nodeName, !g || g.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? v && ai(v.elementType) && (D = br) : D = v1;
          if (D && (D = D(t, v))) {
            Sr(
              p,
              D,
              e,
              E
            );
            break t;
          }
          F && F(t, m, v);
        }
        switch (F = v ? bu(v) : window, t) {
          case "focusin":
            (Er(F) || F.contentEditable === "true") && (Ya = F, Ei = v, Du = null);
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
            Si = !1, Dr(p, e, E);
            break;
          case "selectionchange":
            if (g1) break;
          case "keydown":
          case "keyup":
            Dr(p, e, E);
        }
        var q;
        if (di)
          t: {
            switch (t) {
              case "compositionstart":
                var x = "onCompositionStart";
                break t;
              case "compositionend":
                x = "onCompositionEnd";
                break t;
              case "compositionupdate":
                x = "onCompositionUpdate";
                break t;
            }
            x = void 0;
          }
        else
          qa ? hr(t, e) && (x = "onCompositionEnd") : t === "keydown" && e.keyCode === 229 && (x = "onCompositionStart");
        x && (dr && e.locale !== "ko" && (qa || x !== "onCompositionStart" ? x === "onCompositionEnd" && qa && (q = fr()) : (Oe = E, fi = "value" in Oe ? Oe.value : Oe.textContent, qa = !0)), F = Cc(v, x), 0 < F.length && (x = new sr(
          x,
          t,
          null,
          e,
          E
        ), p.push({ event: x, listeners: F }), q ? x.data = q : (q = gr(e), q !== null && (x.data = q)))), (q = i1 ? f1(t, e) : o1(t, e)) && (x = Cc(v, "onBeforeInput"), 0 < x.length && (F = new sr(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          E
        ), p.push({
          event: F,
          listeners: x
        }), F.data = q)), iv(
          p,
          t,
          v,
          e,
          E
        );
      }
      c0(p, l);
    });
  }
  function tn(t, l, e) {
    return {
      instance: t,
      listener: l,
      currentTarget: e
    };
  }
  function Cc(t, l) {
    for (var e = l + "Capture", a = []; t !== null; ) {
      var u = t, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = Tu(t, e), u != null && a.unshift(
        tn(t, u, n)
      ), u = Tu(t, l), u != null && a.push(
        tn(t, u, n)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function sv(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function f0(t, l, e, a, u) {
    for (var n = l._reactName, c = []; e !== null && e !== a; ) {
      var i = e, o = i.alternate, v = i.stateNode;
      if (i = i.tag, o !== null && o === a) break;
      i !== 5 && i !== 26 && i !== 27 || v === null || (o = v, u ? (v = Tu(e, n), v != null && c.unshift(
        tn(e, v, o)
      )) : u || (v = Tu(e, n), v != null && c.push(
        tn(e, v, o)
      ))), e = e.return;
    }
    c.length !== 0 && t.push({ event: l, listeners: c });
  }
  var mv = /\r\n?/g, dv = /\u0000|\uFFFD/g;
  function o0(t) {
    return (typeof t == "string" ? t : "" + t).replace(mv, `
`).replace(dv, "");
  }
  function r0(t, l) {
    return l = o0(l), o0(t) === l;
  }
  function dt(t, l, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          l === "body" || l === "textarea" && a === "" || Ua(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          l !== "body" && Ua(t, "" + a);
        else return;
        break;
      case "className":
        zn(t, "class", a);
        break;
      case "tabIndex":
        zn(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        zn(t, e, a);
        break;
      case "style":
        nr(t, a, n);
        return;
      case "data":
        if (l !== "object") {
          zn(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (l !== "a" || e !== "href")) {
          t.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(e);
          break;
        }
        a = Nn(a), t.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (l !== "input" && dt(t, l, "name", u.name, u, null), dt(
            t,
            l,
            "formEncType",
            u.formEncType,
            u,
            null
          ), dt(
            t,
            l,
            "formMethod",
            u.formMethod,
            u,
            null
          ), dt(
            t,
            l,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (dt(t, l, "encType", u.encType, u, null), dt(t, l, "method", u.method, u, null), dt(t, l, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(e);
          break;
        }
        a = Nn(a), t.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (t.onclick = Jl);
        return;
      case "onScroll":
        a != null && k("scroll", t);
        return;
      case "onScrollEnd":
        a != null && k("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(h(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(h(60));
            n?.__html !== e && (t.innerHTML = e);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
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
          t.removeAttribute("xlink:href");
          break;
        }
        e = Nn(a), t.setAttributeNS(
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
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, a) : t.removeAttribute(e);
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
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, "") : t.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, a) : t.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(e, a) : t.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(e) : t.setAttribute(e, a);
        break;
      case "popover":
        k("beforetoggle", t), k("toggle", t), pn(t, "popover", a);
        break;
      case "xlinkActuate":
        ce(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ce(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ce(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ce(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ce(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ce(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ce(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ce(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ce(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        pn(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = Hd.get(e) || e, pn(t, e, a);
        else return;
    }
    ut = !0;
  }
  function eo(t, l, e, a, u, n) {
    switch (e) {
      case "style":
        nr(t, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(h(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(h(60));
            n?.__html !== e && (t.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ua(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ua(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && k("scroll", t);
        return;
      case "onScrollEnd":
        a != null && k("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = Jl);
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
        if (!ko.hasOwnProperty(e))
          t: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), l = t[cl] || null, l = l != null ? l[e] : null, typeof l == "function" && t.removeEventListener(n, l, u), typeof a == "function")) {
              typeof l != "function" && l !== null && (e in t ? t[e] = null : t.hasAttribute(e) && t.removeAttribute(e)), t.addEventListener(n, a, u);
              break t;
            }
            ut = !0, e in t ? t[e] = a : a === !0 ? t.setAttribute(e, "") : pn(t, e, a);
          }
        return;
    }
    ut = !0;
  }
  function Wt(t, l, e) {
    switch (l) {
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
        k("error", t), k("load", t);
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
                  throw Error(h(137, l));
                default:
                  dt(t, l, n, c, e, null);
              }
          }
        u && dt(t, l, "srcSet", e.srcSet, e, null), a && dt(t, l, "src", e.src, e, null);
        return;
      case "input":
        k("invalid", t);
        var i = n = c = u = null, o = null, v = null;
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
                  v = E;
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
                    throw Error(h(137, l));
                  break;
                default:
                  dt(t, l, a, E, e, null);
              }
          }
        lr(
          t,
          n,
          i,
          o,
          v,
          c,
          u,
          !1
        );
        return;
      case "select":
        k("invalid", t), a = c = n = null;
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
                dt(t, l, u, i, e, null);
            }
        l = n, e = c, t.multiple = !!a, l != null ? Ca(t, !!a, l, !1) : e != null && Ca(t, !!a, e, !0);
        return;
      case "textarea":
        k("invalid", t), n = u = a = null;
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
                if (i != null) throw Error(h(91));
                break;
              default:
                dt(t, l, c, i, e, null);
            }
        ar(t, a, u, n);
        return;
      case "option":
        for (o in e)
          e.hasOwnProperty(o) && (a = e[o], a != null) && (o === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : dt(t, l, o, a, e, null));
        return;
      case "dialog":
        k("beforetoggle", t), k("toggle", t), k("cancel", t), k("close", t);
        break;
      case "iframe":
      case "object":
        k("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Pu.length; a++)
          k(Pu[a], t);
        break;
      case "image":
        k("error", t), k("load", t);
        break;
      case "details":
        k("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        k("error", t), k("load", t);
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
        for (v in e)
          if (e.hasOwnProperty(v) && (a = e[v], a != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(h(137, l));
              default:
                dt(t, l, v, a, e, null);
            }
        return;
      default:
        if (ai(l)) {
          for (E in e)
            e.hasOwnProperty(E) && (a = e[E], a !== void 0 && eo(
              t,
              l,
              E,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (i in e)
      e.hasOwnProperty(i) && (a = e[i], a != null && dt(t, l, i, a, e, null));
  }
  var vv = {};
  function yv(t, l, e, a) {
    switch (l) {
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
        var u = null, n = null, c = null, i = null, o = null, v = null, E = null;
        for (g in e) {
          var p = e[g];
          if (e.hasOwnProperty(g) && p != null)
            switch (g) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = p;
              default:
                a.hasOwnProperty(g) || dt(t, l, g, null, a, p);
            }
        }
        for (var m in a) {
          var g = a[m];
          if (p = e[m], a.hasOwnProperty(m) && (g != null || p != null))
            switch (m) {
              case "type":
                g !== p && (ut = !0), n = g;
                break;
              case "name":
                g !== p && (ut = !0), u = g;
                break;
              case "checked":
                g !== p && (ut = !0), v = g;
                break;
              case "defaultChecked":
                g !== p && (ut = !0), E = g;
                break;
              case "value":
                g !== p && (ut = !0), c = g;
                break;
              case "defaultValue":
                g !== p && (ut = !0), i = g;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(h(137, l));
                break;
              default:
                g !== p && dt(
                  t,
                  l,
                  m,
                  g,
                  a,
                  p
                );
            }
        }
        li(
          t,
          c,
          i,
          o,
          v,
          E,
          n,
          u
        );
        return;
      case "select":
        g = c = i = m = null;
        for (n in e)
          if (o = e[n], e.hasOwnProperty(n) && o != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                g = o;
              default:
                a.hasOwnProperty(n) || dt(
                  t,
                  l,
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
                n !== o && (ut = !0), m = n;
                break;
              case "defaultValue":
                n !== o && (ut = !0), i = n;
                break;
              case "multiple":
                n !== o && (ut = !0), c = n;
              default:
                n !== o && dt(
                  t,
                  l,
                  u,
                  n,
                  a,
                  o
                );
            }
        l = i, e = c, a = g, m != null ? Ca(t, !!e, m, !1) : !!a != !!e && (l != null ? Ca(t, !!e, l, !0) : Ca(t, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        g = m = null;
        for (i in e)
          if (u = e[i], e.hasOwnProperty(i) && u != null && !a.hasOwnProperty(i))
            switch (i) {
              case "value":
                break;
              case "children":
                break;
              default:
                dt(t, l, i, null, a, u);
            }
        for (c in a)
          if (u = a[c], n = e[c], a.hasOwnProperty(c) && (u != null || n != null))
            switch (c) {
              case "value":
                u !== n && (ut = !0), m = u;
                break;
              case "defaultValue":
                u !== n && (ut = !0), g = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(h(91));
                break;
              default:
                u !== n && dt(t, l, c, u, a, n);
            }
        er(t, m, g);
        return;
      case "option":
        for (var _ in e)
          m = e[_], e.hasOwnProperty(_) && m != null && !a.hasOwnProperty(_) && (_ === "selected" ? t.selected = !1 : dt(
            t,
            l,
            _,
            null,
            a,
            m
          ));
        for (o in a)
          m = a[o], g = e[o], a.hasOwnProperty(o) && m !== g && (m != null || g != null) && (o === "selected" ? (m !== g && (ut = !0), t.selected = m && typeof m != "function" && typeof m != "symbol") : dt(
            t,
            l,
            o,
            m,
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
        for (var C in e)
          m = e[C], e.hasOwnProperty(C) && m != null && !a.hasOwnProperty(C) && dt(t, l, C, null, a, m);
        for (v in a)
          if (m = a[v], g = e[v], a.hasOwnProperty(v) && m !== g && (m != null || g != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (m != null)
                  throw Error(h(137, l));
                break;
              default:
                dt(
                  t,
                  l,
                  v,
                  m,
                  a,
                  g
                );
            }
        return;
      default:
        if (ai(l)) {
          for (var L in e)
            m = e[L], e.hasOwnProperty(L) && m !== void 0 && !a.hasOwnProperty(L) && eo(
              t,
              l,
              L,
              void 0,
              a,
              m
            );
          for (E in a)
            m = a[E], g = e[E], !a.hasOwnProperty(E) || m === g || m === void 0 && g === void 0 || eo(
              t,
              l,
              E,
              m,
              a,
              g
            );
          return;
        }
    }
    for (var d in e)
      m = e[d], e.hasOwnProperty(d) && m != null && !a.hasOwnProperty(d) && dt(t, l, d, null, a, m);
    for (p in a)
      m = a[p], g = e[p], !a.hasOwnProperty(p) || m === g || m == null && g == null || dt(t, l, p, m, a, g);
  }
  function s0(t) {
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
  function hv() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, l = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, c = u.initiatorType, i = u.duration;
        if (n && i && s0(c)) {
          for (c = 0, i = u.responseEnd, a += 1; a < e.length; a++) {
            var o = e[a], v = o.startTime;
            if (v > i) break;
            var E = o.transferSize, p = o.initiatorType;
            E && s0(p) && (o = o.responseEnd, c += E * (o < i ? 1 : (i - v) / (o - v)));
          }
          if (--a, l += 8 * (n + c) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return l / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var ao = null, uo = null;
  function ln(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function m0(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function d0(t, l) {
    if (t === 0)
      switch (l) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && l === "foreignObject" ? 0 : t;
  }
  function v0(t, l, e, a) {
    return e = ln(
      e
    ).createElement(t), e[Kt] = a, e[cl] = l, Wt(e, t, l), Zt(e), e;
  }
  function no(t, l) {
    return t === "textarea" || t === "noscript" || typeof l.children == "string" || typeof l.children == "number" || typeof l.children == "bigint" || typeof l.dangerouslySetInnerHTML == "object" && l.dangerouslySetInnerHTML !== null && l.dangerouslySetInnerHTML.__html != null;
  }
  var co = null;
  function gv() {
    var t = window.event;
    return t && t.type === "popstate" ? t === co ? !1 : (co = t, !0) : (co = null, !1);
  }
  var io = typeof setTimeout == "function" ? setTimeout : void 0, Ev = typeof clearTimeout == "function" ? clearTimeout : void 0, y0 = typeof Promise == "function" ? Promise : void 0, h0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : io, Sv = typeof queueMicrotask == "function" ? queueMicrotask : typeof y0 < "u" ? function(t) {
    return y0.resolve(null).then(t).catch(bv);
  } : io;
  function bv(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Je(t) {
    return t === "head";
  }
  function g0(t, l) {
    var e = l, a = 0;
    do {
      var u = e.nextSibling;
      if (t.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            t.removeChild(u), vu(l);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          ho(
            t.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = t.ownerDocument.head, ho(e);
          for (var n = e.firstChild; n; ) {
            var c = n.nextSibling, i = n.nodeName;
            n[Su] || i === "SCRIPT" || i === "STYLE" || i === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = c;
          }
        } else
          e === "body" && ho(t.ownerDocument.body);
      e = u;
    } while (e);
    vu(l);
  }
  function E0(t, l) {
    var e = t;
    t = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? l ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (l ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (t === 0) break;
          t--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || t++;
      e = a;
    } while (e);
  }
  function S0(t, l, e) {
    if (l = CSS.escape(l) !== l ? "r-" + btoa(l).replace(/=/g, "") : l, t.style.viewTransitionName = l, e != null && (t.style.viewTransitionClass = e), e = getComputedStyle(t), e.display === "inline") {
      if (l = t.getClientRects(), l.length === 1) var a = 1;
      else
        for (var u = a = 0; u < l.length; u++) {
          var n = l[u];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (t = t.style, t.display = l.length === 1 ? "inline-block" : "block", t.marginTop = "-" + e.paddingTop, t.marginBottom = "-" + e.paddingBottom);
    }
  }
  function b0(t, l) {
    t = t.style, l = l.style;
    var e = l != null ? l.hasOwnProperty("viewTransitionName") ? l.viewTransitionName : l.hasOwnProperty("view-transition-name") ? l["view-transition-name"] : null : null;
    t.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = l != null ? l.hasOwnProperty("viewTransitionClass") ? l.viewTransitionClass : l.hasOwnProperty("view-transition-class") ? l["view-transition-class"] : null : null, t.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), t.display === "inline-block" && (l == null ? t.display = t.margin = "" : (e = l.display, t.display = e == null || typeof e == "boolean" ? "" : e, e = l.margin, e != null ? t.margin = e : (e = l.hasOwnProperty("marginTop") ? l.marginTop : l["margin-top"], t.marginTop = e == null || typeof e == "boolean" ? "" : e, l = l.hasOwnProperty("marginBottom") ? l.marginBottom : l["margin-bottom"], t.marginBottom = l == null || typeof l == "boolean" ? "" : l)));
  }
  function Tv(t, l, e) {
    return e = e.ownerDocument.defaultView, {
      rect: t,
      abs: l.position === "absolute" || l.position === "fixed",
      clip: l.clipPath !== "none" || l.overflow !== "visible" || l.filter !== "none" || l.mask !== "none" || l.mask !== "none" || l.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= e.innerHeight && t.left <= e.innerWidth
    };
  }
  function fo(t) {
    var l = t.getBoundingClientRect(), e = getComputedStyle(t);
    return Tv(l, e, t);
  }
  function pv(t) {
    return t.documentElement.clientHeight;
  }
  function zv(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Nv(t, l, e, a, u, n, c, i, o) {
    var v = l.nodeType === 9 ? l : l.ownerDocument;
    try {
      var E = v.startViewTransition({
        update: function() {
          var m = v.defaultView, g = m.navigation && m.navigation.transition, _ = v.fonts.status;
          a();
          var C = [];
          if (_ === "loaded" && (pv(v), v.fonts.status === "loading" && C.push(v.fonts.ready)), _ = C.length, t !== null)
            for (var L = t.suspenseyImages, d = 0, r = 0; r < L.length; r++) {
              var y = L[r];
              if (!y.complete) {
                var T = y.getBoundingClientRect();
                if (0 < T.bottom && 0 < T.right && T.top < m.innerHeight && T.left < m.innerWidth) {
                  if (d += X0(y), d > Rc) {
                    C.length = _;
                    break;
                  }
                  y = new Promise(
                    zv.bind(y)
                  ), C.push(y);
                }
              }
            }
          if (0 < C.length)
            return m = Promise.race([
              Promise.all(C),
              new Promise(function(D) {
                return setTimeout(D, 500);
              })
            ]).then(u, u), (g ? Promise.allSettled([g.finished, m]) : m).then(n, n);
          if (u(), g)
            return g.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      v.__reactViewTransition = E;
      var p = [];
      return E.ready.then(
        function() {
          for (var m = v.documentElement.getAnimations({
            subtree: !0
          }), g = 0; g < m.length; g++) {
            var _ = m[g], C = _.effect, L = C.pseudoElement;
            if (L != null && L.startsWith("::view-transition")) {
              p.push(_), _ = C.getKeyframes();
              for (var d = L = void 0, r = !0, y = 0; y < _.length; y++) {
                var T = _[y], D = T.width;
                if (L === void 0) L = D;
                else if (L !== D) {
                  r = !1;
                  break;
                }
                if (D = T.height, d === void 0) d = D;
                else if (d !== D) {
                  r = !1;
                  break;
                }
                delete T.width, delete T.height, T.transform === "none" && delete T.transform;
              }
              r && L !== void 0 && d !== void 0 && (C.setKeyframes(_), r = getComputedStyle(
                C.target,
                C.pseudoElement
              ), r.width !== L || r.height !== d) && (r = _[0], r.width = L, r.height = d, r = _[_.length - 1], r.width = L, r.height = d, C.setKeyframes(_));
            }
          }
          c();
        },
        function(m) {
          v.__reactViewTransition === E && (v.__reactViewTransition = null);
          try {
            typeof m == "object" && m !== null && m.name === "InvalidStateError" && (m.message === "View transition was skipped because document visibility state is hidden." || m.message === "Skipping view transition because document visibility state has become hidden." || m.message === "Skipping view transition because viewport size changed." || m.message === "Transition was aborted because of invalid state") && (m = null), m !== null && o(m);
          } finally {
            a(), u(), c();
          }
        }
      ), E.finished.finally(function() {
        for (var m = 0; m < p.length; m++)
          p[m].cancel();
        v.__reactViewTransition === E && (v.__reactViewTransition = null), i();
      }), E;
    } catch {
      return a(), u(), c(), null;
    }
  }
  function pa(t, l) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + l + ")";
  }
  pa.prototype.animate = function(t, l) {
    return l = typeof l == "number" ? { duration: l } : w({}, l), l.pseudoElement = this._selector, this._scope.animate(t, l);
  }, pa.prototype.getAnimations = function() {
    for (var t = this._scope, l = this._selector, e = t.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === t && n.pseudoElement === l && a.push(e[u]);
    }
    return a;
  }, pa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function T0(t) {
    return {
      name: t,
      group: new pa("group", t),
      imagePair: new pa("image-pair", t),
      old: new pa("old", t),
      new: new pa("new", t)
    };
  }
  function Nl(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Nl.prototype.addEventListener = function(t, l, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (z0(n, t, l, e) === -1) {
        var c = this, i = l;
        e != null && typeof e != "boolean" && e.once === !0 && (i = function(o) {
          c.removeEventListener(
            t,
            l,
            e
          ), typeof l == "function" ? l.call(this, o) : l.handleEvent(o);
        }), a !== null && (u = c.removeEventListener.bind(
          c,
          t,
          l,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = fu(e), n.push({
          type: t,
          listener: l,
          optionsOrUseCapture: e,
          attachedListener: i,
          cleanup: u
        }), S(
          this._fragmentFiber.child,
          !1,
          _v,
          t,
          i,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function _v(t, l, e, a) {
    return vt(t).addEventListener(
      l,
      e,
      a
    ), !1;
  }
  Nl.prototype.removeEventListener = function(t, l, e) {
    var a = this._eventListeners;
    if (a !== null && (l = z0(
      a,
      t,
      l,
      e
    ), l !== -1)) {
      var u = a[l];
      e = u.attachedListener;
      var n = u.cleanup;
      u = fu(u.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        Ov,
        t,
        e,
        u
      ), a.splice(l, 1), n !== null && n();
    }
  };
  function Ov(t, l, e, a) {
    return vt(t).removeEventListener(
      l,
      e,
      a
    ), !1;
  }
  function fu(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function p0(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function z0(t, l, e, a) {
    if (t.length === 0) return -1;
    a = p0(a);
    for (var u = 0; u < t.length; u++) {
      var n = t[u];
      if (n.type === l && n.listener === e && p0(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  Nl.prototype.dispatchEvent = function(t) {
    var l = M(
      this._fragmentFiber
    );
    if (l === null) return !0;
    l = vt(l);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !t.bubbles) {
      var a = l.nodeType === 9 ? l.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            fu(n.optionsOrUseCapture)
          );
        }
      if (l.appendChild(a), t = a.dispatchEvent(t), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            fu(n.optionsOrUseCapture)
          );
      return l.removeChild(a), t;
    }
    return l.dispatchEvent(t);
  }, Nl.prototype.focus = function(t) {
    S(
      this._fragmentFiber.child,
      !0,
      N0,
      t,
      void 0,
      void 0
    );
  };
  function N0(t, l) {
    return t.tag === 6 ? !1 : (t = vt(t), Gv(t, l));
  }
  Nl.prototype.focusLast = function(t) {
    var l = [];
    S(
      this._fragmentFiber.child,
      !0,
      oo,
      l,
      void 0,
      void 0
    );
    for (var e = l.length - 1; 0 <= e && !N0(l[e], t); e--) ;
  };
  function oo(t, l) {
    return l.push(t), !1;
  }
  Nl.prototype.blur = function() {
    var t = M(
      this._fragmentFiber
    );
    t !== null && (t = vt(t), t = ln(t).activeElement, t !== null && S(
      this._fragmentFiber.child,
      !1,
      Av,
      t,
      void 0,
      void 0
    ));
  };
  function Av(t, l) {
    return t.tag === 6 ? !1 : (t = vt(t), t === l || t.contains(l) ? (l.blur(), !0) : !1);
  }
  Nl.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), S(
      this._fragmentFiber.child,
      !1,
      Mv,
      t,
      void 0,
      void 0
    );
  };
  function Mv(t, l) {
    return t.tag === 6 || (t = vt(t), l.observe(t)), !1;
  }
  Nl.prototype.unobserveUsing = function(t) {
    var l = this._observers;
    if (l !== null && l.has(t)) {
      l.delete(t), S(
        this._fragmentFiber.child,
        !1,
        Dv,
        t,
        void 0,
        void 0
      );
      for (var e = l = 0; e < Ql.length; e++) {
        var a = Ql[e];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Ql[l++] = a;
      }
      Ql.length = l;
    }
  };
  function Dv(t, l) {
    return t.tag === 6 || (t = vt(t), l.unobserve(t)), !1;
  }
  var Ql = [], ro = !1;
  function Cv(t, l, e) {
    Ql.push({
      fragmentInstance: t,
      observer: l,
      instance: e
    }), ro || (ro = !0, Zv(function() {
      ro = !1;
      var a = Ql;
      Ql = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Nl.prototype.getClientRects = function() {
    var t = [];
    return S(
      this._fragmentFiber.child,
      !1,
      Uv,
      t,
      void 0,
      void 0
    ), t;
  };
  function Uv(t, l) {
    if (t.tag === 6) {
      t = t.stateNode;
      var e = t.ownerDocument.createRange();
      e.selectNodeContents(t), l.push.apply(l, e.getClientRects());
    } else
      t = vt(t), l.push.apply(l, t.getClientRects());
    return !1;
  }
  Nl.prototype.getRootNode = function(t) {
    var l = M(
      this._fragmentFiber
    );
    return l === null ? this : vt(l).getRootNode(t);
  }, Nl.prototype.compareDocumentPosition = function(t) {
    var l = M(
      this._fragmentFiber
    );
    if (l === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    S(
      this._fragmentFiber.child,
      !1,
      oo,
      e,
      void 0,
      void 0
    );
    var a = vt(l);
    if (e.length === 0) {
      if (e = a, tt(this._fragmentFiber)) {
        t: {
          for (l = this._fragmentFiber.return; l !== null; ) {
            if (l.tag === 4) {
              l = l.stateNode.containerInfo;
              break t;
            }
            if (l.tag === 3 || l.tag === 5 || l.tag === 27)
              break;
            l = l.return;
          }
          l = null;
        }
        l != null && (e = l);
      }
      l = this._fragmentFiber;
      var u = a = e.compareDocumentPosition(t);
      return e === t ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = Nt(l)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (t = vt(e).compareDocumentPosition(
        t
      ), u = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    l = vt(e[0]), u = vt(e[e.length - 1]);
    var n = tt(this._fragmentFiber) ? l.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = l.compareDocumentPosition(t), i = u.compareDocumentPosition(t), o = c & Node.DOCUMENT_POSITION_CONTAINED_BY || i & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return i = a && n && c & Node.DOCUMENT_POSITION_FOLLOWING && i & Node.DOCUMENT_POSITION_PRECEDING, l = a && l === t || n && u === t || o || i ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && l === t || !n && u === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, l & Node.DOCUMENT_POSITION_DISCONNECTED || l & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Hv(
      l,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      t
    ) ? l : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Hv(t, l, e, a, u) {
    var n = la(u);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        t: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === l || n.alternate === l)) {
              e = !0;
              break t;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
      t: {
        for (n = l, l = M(l); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== l && n.alternate !== l)) {
            n = !0;
            break t;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((l = !!n) && !(l = n === e) && (l = ml(
      e,
      n,
      xt
    ), l === null ? l = !1 : (S(
      l,
      !0,
      nl,
      n,
      e
    ), n = It, It = null, l = n !== null)), l) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((l = !!n) && !(l = n === a) && (l = ml(
      a,
      n,
      xt
    ), l === null ? l = !1 : (S(
      l,
      !0,
      Ct,
      n,
      a
    ), n = It, tl = It = null, l = n !== null)), l) : !1;
  }
  function _0(t, l) {
    var e = t.ownerDocument.createRange();
    e.selectNodeContents(t), t = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      l ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Nl.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(h(566));
    var l = [];
    S(
      this._fragmentFiber.child,
      !1,
      oo,
      l,
      void 0,
      void 0
    );
    var e = t !== !1;
    if (l.length === 0) {
      var a = Nt(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || M(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = vt(a), _0(t, e);
        return;
      }
      if (a = vt(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = e ? l.length - 1 : 0; a !== (e ? -1 : l.length); ) {
      var u = l[a];
      u.tag === 6 ? (u = vt(u), _0(u, e)) : vt(u).scrollIntoView(t), a += e ? -1 : 1;
    }
  };
  function Rv(t, l) {
    return t = vt(t), O0(t, l), !1;
  }
  function O0(t, l) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(l);
  }
  function A0(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        t.addEventListener(
          u.type,
          u.attachedListener,
          fu(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = l._observers, e !== null && e.forEach(function(n) {
      for (var c = 0, i = 0; i < Ql.length; i++) {
        var o = Ql[i];
        (o.fragmentInstance !== l || o.observer !== n || o.instance !== t) && (Ql[c++] = o);
      }
      Ql.length = c, n.observe(t);
    }), O0(t, l));
  }
  function qv(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        t.removeEventListener(
          u.type,
          u.attachedListener,
          fu(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = l._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? Cv(
        l,
        n,
        t
      ) : n.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(l));
  }
  function so(t) {
    var l = t.firstChild;
    for (l && l.nodeType === 10 && (l = l.nextSibling); l; ) {
      var e = l;
      switch (l = l.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          so(e), Tn(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(e);
    }
  }
  function Yv(t, l, e, a) {
    for (; t.nodeType === 1; ) {
      var u = e;
      if (t.nodeName.toLowerCase() !== l.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Su])
          switch (l) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (n = t.getAttribute("rel"), n === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || t.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || t.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (n = t.getAttribute("src"), (n !== (u.src == null ? null : u.src) || t.getAttribute("type") !== (u.type == null ? null : u.type) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (l === "input" && t.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && t.getAttribute("name") === n)
          return t;
      } else return t;
      if (t = ql(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Bv(t, l, e) {
    if (l === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = ql(t.nextSibling), t === null)) return null;
    return t;
  }
  function M0(t, l) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = ql(t.nextSibling), t === null)) return null;
    return t;
  }
  function mo(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function vo(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function xv(t, l) {
    var e = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = l;
    else if (t.data !== "$?" || e.readyState !== "loading")
      l();
    else {
      var a = function() {
        l(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function ql(t) {
    for (; t != null; t = t.nextSibling) {
      var l = t.nodeType;
      if (l === 1 || l === 3) break;
      if (l === 8) {
        if (l = t.data, l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&" || l === "F!" || l === "F")
          break;
        if (l === "/$" || l === "/&") return null;
      }
    }
    return t;
  }
  var yo = null;
  function D0(t) {
    t = t.nextSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "/$" || e === "/&") {
          if (l === 0)
            return ql(t.nextSibling);
          l--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || l++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function C0(t) {
    t = t.previousSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (l === 0) return t;
          l--;
        } else e !== "/$" && e !== "/&" || l++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Gv(t, l) {
    function e() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", e, !0), (t.focus || HTMLElement.prototype.focus).call(t, l);
    } finally {
      t.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function Zv(t) {
    h0(function() {
      h0(function(l) {
        return t(l);
      });
    });
  }
  function U0(t, l, e) {
    switch (l = ln(e), t) {
      case "html":
        if (t = l.documentElement, !t) throw Error(h(452));
        return t;
      case "head":
        if (t = l.head, !t) throw Error(h(453));
        return t;
      case "body":
        if (t = l.body, !t) throw Error(h(454));
        return t;
      default:
        throw Error(h(451));
    }
  }
  function H0(t, l, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && dt(t, l, a, null, vv, u);
    }
    e.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Jl && (t.onclick = null), Tn(t);
  }
  function ho(t) {
    for (var l = t.attributes; l.length; )
      t.removeAttributeNode(l[0]);
    Tn(t);
  }
  var Yl = /* @__PURE__ */ new Map(), R0 = /* @__PURE__ */ new Set();
  function en(t) {
    if (typeof t.getRootNode == "function") {
      var l = t.getRootNode();
      if (l.nodeType === 9 || l.nodeType === 11) return l;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Se = X.d;
  X.d = {
    f: jv,
    r: Xv,
    D: Qv,
    C: Vv,
    L: Lv,
    m: Kv,
    X: wv,
    S: Jv,
    M: $v
  };
  function jv() {
    var t = Se.f(), l = Nc();
    return t || l;
  }
  function Xv(t) {
    var l = Aa(t);
    l !== null && l.tag === 5 && l.type === "form" ? Ys(l) : Se.r(t);
  }
  var ou = typeof document > "u" ? null : document;
  function q0(t, l, e) {
    var a = ou;
    if (a && typeof l == "string" && l) {
      var u = Al(l);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), R0.has(u) || (R0.add(u), t = { rel: t, crossOrigin: e, href: l }, a.querySelector(u) === null && (l = a.createElement("link"), Wt(l, "link", t), Zt(l), a.head.appendChild(l)));
    }
  }
  function Qv(t) {
    Se.D(t), q0("dns-prefetch", t, null);
  }
  function Vv(t, l) {
    Se.C(t, l), q0("preconnect", t, l);
  }
  function Lv(t, l, e) {
    Se.L(t, l, e);
    var a = ou;
    if (a && t && l) {
      var u = 'link[rel="preload"][as="' + Al(l) + '"]';
      l === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + Al(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + Al(
        e.imageSizes
      ) + '"]')) : u += '[href="' + Al(t) + '"]';
      var n = u;
      switch (l) {
        case "style":
          n = ru(t);
          break;
        case "script":
          n = su(t);
      }
      if (!(Yl.has(n) || (t = w(
        {
          rel: "preload",
          href: l === "image" && e && e.imageSrcSet ? void 0 : t,
          as: l
        },
        e
      ), Yl.set(n, t), a.querySelector(u) !== null || l === "style" && a.querySelector(an(n)) || l === "script" && a.querySelector(un(n))))) {
        var c = a.createElement("link");
        Wt(c, "link", t), l === "style" && (c[bn] = !0, c.onload = c.onerror = function() {
          wo(c);
        }), Zt(c), a.head.appendChild(c);
      }
    }
  }
  function Kv(t, l) {
    Se.m(t, l);
    var e = ou;
    if (e && t) {
      var a = l && typeof l.as == "string" ? l.as : "script", u = 'link[rel="modulepreload"][as="' + Al(a) + '"][href="' + Al(t) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = su(t);
      }
      if (!Yl.has(n) && (t = w({ rel: "modulepreload", href: t }, l), Yl.set(n, t), e.querySelector(u) === null)) {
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
        a = e.createElement("link"), Wt(a, "link", t), Zt(a), e.head.appendChild(a);
      }
    }
  }
  function Jv(t, l, e) {
    Se.S(t, l, e);
    var a = ou;
    if (a && t) {
      var u = Ma(a).hoistableStyles, n = ru(t);
      l = l || "default";
      var c = u.get(n);
      if (!c) {
        var i = { loading: 0, preload: null };
        if (c = a.querySelector(
          an(n)
        ))
          i.loading = 5;
        else {
          t = w(
            { rel: "stylesheet", href: t, "data-precedence": l },
            e
          ), (e = Yl.get(n)) && go(t, e);
          var o = c = a.createElement("link");
          Zt(o), Wt(o, "link", t), o._p = new Promise(function(v, E) {
            o.onload = v, o.onerror = E;
          }), o.addEventListener("load", function() {
            i.loading |= 1;
          }), o.addEventListener("error", function() {
            i.loading |= 2;
          }), i.loading |= 4, Uc(c, l, a);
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
  function wv(t, l) {
    Se.X(t, l);
    var e = ou;
    if (e && t) {
      var a = Ma(e).hoistableScripts, u = su(t), n = a.get(u);
      n || (n = e.querySelector(un(u)), n || (t = w({ src: t, async: !0 }, l), (l = Yl.get(u)) && Eo(t, l), n = e.createElement("script"), Zt(n), Wt(n, "link", t), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function $v(t, l) {
    Se.M(t, l);
    var e = ou;
    if (e && t) {
      var a = Ma(e).hoistableScripts, u = su(t), n = a.get(u);
      n || (n = e.querySelector(un(u)), n || (t = w({ src: t, async: !0, type: "module" }, l), (l = Yl.get(u)) && Eo(t, l), n = e.createElement("script"), Zt(n), Wt(n, "link", t), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Y0(t, l, e, a) {
    var u = (u = ze.current) ? en(u) : null;
    if (!u) throw Error(h(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = ru(e.href), l = Ma(
          u
        ).hoistableStyles, a = l.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          t = ru(e.href);
          var n = Ma(
            u
          ).hoistableStyles, c = n.get(t);
          if (c || (u = u.ownerDocument || u, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(t, c), (n = u.querySelector(
            an(t)
          )) ? n._p || (c.instance = n, c.state.loading = 5) : (n = Yl.get(t), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Yl.set(t, n)), kv(
            u,
            t,
            n,
            c.state
          ))), l && a === null)
            throw Error(h(528, ""));
          return c;
        }
        if (l && a !== null)
          throw Error(h(529, ""));
        return null;
      case "script":
        return l = e.async, e = e.src, typeof e == "string" && l && typeof l != "function" && typeof l != "symbol" ? (e = su(e), l = Ma(
          u
        ).hoistableScripts, a = l.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(h(444, t));
    }
  }
  function ru(t) {
    return 'href="' + Al(t) + '"';
  }
  function an(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function B0(t) {
    return w({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function kv(t, l, e, a) {
    if (l = t.querySelector(
      'link[rel="preload"][as="style"][' + l + "]"
    )) {
      if (l[bn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      l = t.createElement("link"), l[bn] = !0, l.onload = l.onerror = wo.bind(null, l), Wt(l, "link", e), Zt(l), t.head.appendChild(l);
    a.preload = l, l.addEventListener("load", function() {
      return a.loading |= 1;
    }), l.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function su(t) {
    return '[src="' + Al(t) + '"]';
  }
  function un(t) {
    return "script[async]" + t;
  }
  function x0(t, l, e) {
    if (l.count++, l.instance === null)
      switch (l.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Al(e.href) + '"]'
          );
          if (a)
            return l.instance = a, Zt(a), a;
          var u = w({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Zt(a), Wt(a, "style", u), Uc(a, e.precedence, t), l.instance = a;
        case "stylesheet":
          u = ru(e.href);
          var n = t.querySelector(
            an(u)
          );
          if (n)
            return l.state.loading |= 4, l.instance = n, Zt(n), n;
          a = B0(e), (u = Yl.get(u)) && go(a, u), n = (t.ownerDocument || t).createElement("link"), Zt(n);
          var c = n;
          return c._p = new Promise(function(i, o) {
            c.onload = i, c.onerror = o;
          }), Wt(n, "link", a), l.state.loading |= 4, Uc(n, e.precedence, t), l.instance = n;
        case "script":
          return n = su(e.src), (u = t.querySelector(
            un(n)
          )) ? (l.instance = u, Zt(u), u) : (a = e, (u = Yl.get(n)) && (a = w({}, e), Eo(a, u)), t = t.ownerDocument || t, u = t.createElement("script"), Zt(u), Wt(u, "link", a), t.head.appendChild(u), l.instance = u);
        case "void":
          return null;
        default:
          throw Error(h(443, l.type));
      }
    else
      l.type === "stylesheet" && (l.state.loading & 4) === 0 && (a = l.instance, l.state.loading |= 4, Uc(a, e.precedence, t));
    return l.instance;
  }
  function Uc(t, l, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, c = 0; c < a.length; c++) {
      var i = a[c];
      if (i.dataset.precedence === l) n = i;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(t, n.nextSibling) : (l = e.nodeType === 9 ? e.head : e, l.insertBefore(t, l.firstChild));
  }
  function go(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.title == null && (t.title = l.title);
  }
  function Eo(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.integrity == null && (t.integrity = l.integrity);
  }
  var Hc = null;
  function G0(t, l, e) {
    if (Hc === null) {
      var a = /* @__PURE__ */ new Map(), u = Hc = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Hc, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(t)) return a;
    for (a.set(t, null), e = e.getElementsByTagName(t), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[Su] || n[Kt] || t === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = n.getAttribute(l) || "";
        c = t + c;
        var i = a.get(c);
        i ? i.push(n) : a.set(c, [n]);
      }
    }
    return a;
  }
  function So(t, l, e) {
    t = t.ownerDocument || t, t.head.insertBefore(
      e,
      l === "title" ? t.querySelector("head > title") : null
    );
  }
  function Wv(t, l, e) {
    if (e === 1 || l.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof l.precedence != "string" || typeof l.href != "string" || l.href === "")
          break;
        return !0;
      case "link":
        if (typeof l.rel != "string" || typeof l.href != "string" || l.href === "" || l.onLoad || l.onError)
          break;
        return l.rel === "stylesheet" ? (t = l.disabled, typeof l.precedence == "string" && t == null) : !0;
      case "script":
        if (l.async && typeof l.async != "function" && typeof l.async != "symbol" && !l.onLoad && !l.onError && l.src && typeof l.src == "string")
          return !0;
    }
    return !1;
  }
  function Z0(t, l) {
    return t === "img" && l.src != null && l.src !== "" && l.onLoad == null && l.loading !== "lazy";
  }
  function j0(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function X0(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Q0(t, l) {
    typeof l.decode == "function" && (t.imgCount++, l.complete || (t.imgBytes += X0(l), t.suspenseyImages.push(l)), t = Pv.bind(t), l.decode().then(t, t));
  }
  function Fv(t, l, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = ru(a.href), n = l.querySelector(
          an(u)
        );
        if (n) {
          l = n._p, l !== null && typeof l == "object" && typeof l.then == "function" && (t.count++, t = nn.bind(t), l.then(t, t)), e.state.loading |= 4, e.instance = n, Zt(n);
          return;
        }
        n = l.ownerDocument || l, a = B0(a), (u = Yl.get(u)) && go(a, u), n = n.createElement("link"), Zt(n);
        var c = n;
        c._p = new Promise(function(i, o) {
          c.onload = i, c.onerror = o;
        }), Wt(n, "link", a), e.instance = n;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(e, l), (l = e.state.preload) && (e.state.loading & 3) === 0 && (t.count++, e = nn.bind(t), l.addEventListener("load", e), l.addEventListener("error", e));
    }
  }
  var Rc = 0;
  function Iv(t, l) {
    return t.stylesheets && t.count === 0 && Yc(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (t.stylesheets && Yc(t, t.stylesheets), t.unsuspend) {
          var n = t.unsuspend;
          t.unsuspend = null, n();
        }
      }, 6e4 + l);
      0 < t.imgBytes && Rc === 0 && (Rc = 62500 * hv());
      var u = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Yc(t, t.stylesheets), t.unsuspend)) {
            var n = t.unsuspend;
            t.unsuspend = null, n();
          }
        },
        (t.imgBytes > Rc ? 50 : 800) + l
      );
      return t.unsuspend = e, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function V0(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Yc(t, t.stylesheets);
      else if (t.unsuspend) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }
  }
  function nn() {
    this.count--, V0(this);
  }
  function Pv() {
    this.imgCount--, V0(this);
  }
  var qc = null;
  function Yc(t, l) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, qc = /* @__PURE__ */ new Map(), l.forEach(ty, t), qc = null, nn.call(t));
  }
  function ty(t, l) {
    if (!(l.state.loading & 4)) {
      var e = qc.get(t);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), qc.set(t, e);
        for (var u = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var c = u[n];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (e.set(c.dataset.precedence, c), a = c);
        }
        a && e.set(null, a);
      }
      u = l.instance, c = u.getAttribute("data-precedence"), n = e.get(c) || a, n === a && e.set(null, u), e.set(c, u), this.count++, a = nn.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), l.state.loading |= 4;
    }
  }
  var mu = {
    $$typeof: Gt,
    Provider: null,
    Consumer: null,
    _currentValue: ue,
    _currentValue2: ue,
    _threadCount: 0
  };
  function ly(t, l, e, a, u, n, c, i, o) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Fc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Fc(0), this.hiddenUpdates = Fc(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function L0(t, l, e, a, u, n, c, i, o, v, E, p) {
    return t = new ly(
      t,
      l,
      e,
      c,
      o,
      v,
      E,
      p,
      i
    ), l = 1, n === !0 && (l |= 24), n = il(3, null, null, l), t.current = n, n.stateNode = t, l = Hi(), l.refCount++, t.pooledCache = l, l.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: l
    }, Bi(n), t;
  }
  function K0(t) {
    return t ? (t = Ga, t) : Ga;
  }
  function J0(t, l, e, a, u, n) {
    u = K0(u), a.context === null ? a.context = u : a.pendingContext = u, a = qe(l), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = Ye(t, a, l), e !== null && (sl(e, t, l), Bu(e, t, l));
  }
  function w0(t, l) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var e = t.retryLane;
      t.retryLane = e !== 0 && e < l ? e : l;
    }
  }
  function bo(t, l) {
    w0(t, l), (t = t.alternate) && w0(t, l);
  }
  function $0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = na(t, 67108864);
      l !== null && sl(l, t, 67108864), bo(t, 67108864);
    }
  }
  function k0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = zl();
      l = Ic(l);
      var e = na(t, l);
      e !== null && sl(e, t, l), bo(t, l);
    }
  }
  var du = !0;
  function ey(t, l, e, a) {
    var u = U.T;
    U.T = null;
    var n = X.p;
    try {
      X.p = 2, To(t, l, e, a);
    } finally {
      X.p = n, U.T = u;
    }
  }
  function ay(t, l, e, a) {
    var u = U.T;
    U.T = null;
    var n = X.p;
    try {
      X.p = 8, To(t, l, e, a);
    } finally {
      X.p = n, U.T = u;
    }
  }
  function To(t, l, e, a) {
    if (du) {
      var u = po(a);
      if (u === null)
        lo(
          t,
          l,
          a,
          Bc,
          e
        ), F0(t, a);
      else if (ny(
        u,
        t,
        l,
        e,
        a
      ))
        a.stopPropagation();
      else if (F0(t, a), l & 4 && -1 < uy.indexOf(t)) {
        for (; u !== null; ) {
          var n = Aa(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var c = ta(n.pendingLanes);
                  if (c !== 0) {
                    var i = n;
                    for (i.pendingLanes |= 2, i.entangledLanes |= 2; c; ) {
                      var o = 1 << 31 - hl(c);
                      i.entanglements[1] |= o, c &= ~o;
                    }
                    ee(n), (it & 6) === 0 && (Tc = vl() + 500, Iu(0));
                  }
                }
                break;
              case 31:
              case 13:
                i = na(n, 2), i !== null && sl(i, n, 2), Nc(), bo(n, 2);
            }
          if (n = po(a), n === null && lo(
            t,
            l,
            a,
            Bc,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        lo(
          t,
          l,
          a,
          null,
          e
        );
    }
  }
  function po(t) {
    return t = ni(t), zo(t);
  }
  var Bc = null;
  function zo(t) {
    if (Bc = null, t = la(t), t !== null) {
      var l = N(t);
      if (l === null) t = null;
      else {
        var e = l.tag;
        if (e === 13) {
          if (t = et(l), t !== null) return t;
          t = null;
        } else if (e === 31) {
          if (t = ht(l), t !== null) return t;
          t = null;
        } else if (e === 3) {
          if (l.stateNode.current.memoizedState.isDehydrated)
            return l.tag === 3 ? l.stateNode.containerInfo : null;
          t = null;
        } else l !== t && (t = null);
      }
    }
    return Bc = t, null;
  }
  function W0(t) {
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
        switch (hd()) {
          case Yo:
            return 2;
          case Bo:
            return 8;
          case yn:
          case gd:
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
  var No = !1, we = null, $e = null, ke = null, cn = /* @__PURE__ */ new Map(), fn = /* @__PURE__ */ new Map(), We = [], uy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function F0(t, l) {
    switch (t) {
      case "focusin":
      case "focusout":
        we = null;
        break;
      case "dragenter":
      case "dragleave":
        $e = null;
        break;
      case "mouseover":
      case "mouseout":
        ke = null;
        break;
      case "pointerover":
      case "pointerout":
        cn.delete(l.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        fn.delete(l.pointerId);
    }
  }
  function on(t, l, e, a, u, n) {
    return t === null || t.nativeEvent !== n ? (t = {
      blockedOn: l,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, l !== null && (l = Aa(l), l !== null && $0(l)), t) : (t.eventSystemFlags |= a, l = t.targetContainers, u !== null && l.indexOf(u) === -1 && l.push(u), t);
  }
  function ny(t, l, e, a, u) {
    switch (l) {
      case "focusin":
        return we = on(
          we,
          t,
          l,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return $e = on(
          $e,
          t,
          l,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return ke = on(
          ke,
          t,
          l,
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
            t,
            l,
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
            t,
            l,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function I0(t) {
    var l = la(t.target);
    if (l !== null) {
      var e = N(l);
      if (e !== null) {
        if (l = e.tag, l === 13) {
          if (l = et(e), l !== null) {
            t.blockedOn = l, Lo(t.priority, function() {
              k0(e);
            });
            return;
          }
        } else if (l === 31) {
          if (l = ht(e), l !== null) {
            t.blockedOn = l, Lo(t.priority, function() {
              k0(e);
            });
            return;
          }
        } else if (l === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function xc(t) {
    if (t.blockedOn !== null) return !1;
    for (var l = t.targetContainers; 0 < l.length; ) {
      var e = po(t.nativeEvent);
      if (e === null) {
        e = t.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        ui = a, e.target.dispatchEvent(a), ui = null;
      } else
        return l = Aa(e), l !== null && $0(l), t.blockedOn = e, !1;
      l.shift();
    }
    return !0;
  }
  function P0(t, l, e) {
    xc(t) && e.delete(l);
  }
  function cy() {
    No = !1, we !== null && xc(we) && (we = null), $e !== null && xc($e) && ($e = null), ke !== null && xc(ke) && (ke = null), cn.forEach(P0), fn.forEach(P0);
  }
  function Gc(t, l) {
    t.blockedOn === l && (t.blockedOn = null, No || (No = !0, b.unstable_scheduleCallback(
      b.unstable_NormalPriority,
      cy
    )));
  }
  var Zc = null;
  function td(t) {
    Zc !== t && (Zc = t, b.unstable_scheduleCallback(
      b.unstable_NormalPriority,
      function() {
        Zc === t && (Zc = null);
        for (var l = 0; l < t.length; l += 3) {
          var e = t[l], a = t[l + 1], u = t[l + 2];
          if (typeof a != "function") {
            if (zo(a || e) === null)
              continue;
            break;
          }
          var n = Aa(e);
          n !== null && (t.splice(l, 3), l -= 3, af(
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
  function vu(t) {
    function l(o) {
      return Gc(o, t);
    }
    we !== null && Gc(we, t), $e !== null && Gc($e, t), ke !== null && Gc(ke, t), cn.forEach(l), fn.forEach(l);
    for (var e = 0; e < We.length; e++) {
      var a = We[e];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < We.length && (e = We[0], e.blockedOn === null); )
      I0(e), e.blockedOn === null && We.shift();
    if (e = (t.ownerDocument || t).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], c = u[cl] || null;
        if (typeof n == "function")
          c || td(e);
        else if (c) {
          var i = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, c = n[cl] || null)
              i = c.formAction;
            else if (zo(u) !== null) continue;
          } else i = c.action;
          typeof i == "function" ? e[a + 1] = i : (e.splice(a, 3), a -= 3), td(e);
        }
      }
  }
  function ld() {
    function t(n) {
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
    function l() {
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
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", l), navigation.addEventListener("navigateerror", l), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", l), navigation.removeEventListener("navigateerror", l), u !== null && (u(), u = null);
      };
    }
  }
  function _o(t) {
    this._internalRoot = t;
  }
  jc.prototype.render = _o.prototype.render = function(t) {
    var l = this._internalRoot;
    if (l === null) throw Error(h(409));
    var e = l.current, a = zl();
    J0(e, a, t, l, null, null);
  }, jc.prototype.unmount = _o.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var l = t.containerInfo;
      J0(t.current, 2, null, t, null, null), Nc(), l[Oa] = null;
    }
  };
  function jc(t) {
    this._internalRoot = t;
  }
  jc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var l = Vo();
      t = { blockedOn: null, target: t, priority: l };
      for (var e = 0; e < We.length && l !== 0 && l < We[e].priority; e++) ;
      We.splice(e, 0, t), e === 0 && I0(t);
    }
  };
  var ed = H.version;
  if (ed !== "19.3.1")
    throw Error(
      h(
        527,
        ed,
        "19.3.1"
      )
    );
  X.findDOMNode = function(t) {
    var l = t._reactInternals;
    if (l === void 0)
      throw typeof t.render == "function" ? Error(h(188)) : (t = Object.keys(t).join(","), Error(h(268, t)));
    return t = Ot(l), t = t !== null ? O(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var iy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: U,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Xc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Xc.isDisabled && Xc.supportsFiber)
      try {
        hu = Xc.inject(
          iy
        ), yl = Xc;
      } catch {
      }
  }
  return rn.createRoot = function(t, l) {
    if (!St(t)) throw Error(h(299));
    var e = !1, a = "", u = Ks, n = Js, c = ws;
    return l != null && (l.unstable_strictMode === !0 && (e = !0), l.identifierPrefix !== void 0 && (a = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (n = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError)), l = L0(
      t,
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
      ld
    ), t[Oa] = l.current, to(t), new _o(l);
  }, rn.hydrateRoot = function(t, l, e) {
    if (!St(t)) throw Error(h(299));
    var a = !1, u = "", n = Ks, c = Js, i = ws, o = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (c = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError), e.formState !== void 0 && (o = e.formState)), l = L0(
      t,
      1,
      !0,
      l,
      e ?? null,
      a,
      u,
      o,
      n,
      c,
      i,
      ld
    ), l.context = K0(null), e = l.current, a = zl(), a = Ic(a), u = qe(a), u.callback = null, Ye(e, u, a), e = a, l.current.lanes = e, Eu(l, e), ee(l), t[Oa] = l.current, to(t), new jc(l);
  }, rn.version = "19.3.1", rn;
}
var rd;
function hy() {
  if (rd) return Ao.exports;
  rd = 1;
  function b() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (H) {
        console.error(H);
      }
  }
  return b(), Ao.exports = yy(), Ao.exports;
}
var gy = hy();
(() => {
  if (!window.fetch || !window.FormData || document.documentElement.dataset.cartLive === "ready") return;
  const b = document.documentElement.lang === "fa", H = new Intl.NumberFormat(b ? "fa-IR" : "en-US"), R = new Intl.NumberFormat(b ? "fa-IR" : "en-US", { style: "currency", currency: "USD" }), h = b ? {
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
  class St extends Error {
  }
  function N(O) {
    if (!Array.isArray(O?.items)) return;
    const S = new Map(O.items.map((M) => [String(M.id), M]));
    if (document.querySelectorAll("[data-cart-item]").forEach((M) => {
      const tt = S.get(M.dataset.cartItem);
      if (!tt) {
        M.remove();
        return;
      }
      M.querySelector("[data-cart-item-quantity]").textContent = H.format(tt.quantity), M.querySelector("[data-cart-unit-price]").textContent = R.format(Number(tt.price)), M.querySelector("[data-cart-line-total]").textContent = R.format(Number(tt.total));
      const Nt = M.getAttribute("aria-busy") === "true";
      M.querySelector('[data-cart-action="increase"] button').disabled = Nt || !tt.available || tt.quantity >= tt.limit, M.querySelector('[data-cart-action="decrease"] button').disabled = Nt || tt.quantity <= 1, M.querySelector('[data-cart-action="remove"] button').disabled = Nt;
    }), !O.items.length) {
      const M = document.querySelector("[data-cart-content]"), tt = document.getElementById("cart-empty-template");
      if (M && tt && !M.querySelector(".cart-empty")) {
        M.replaceChildren(tt.content.cloneNode(!0));
        const Nt = M.querySelector("h2");
        Nt?.setAttribute("tabindex", "-1"), Nt?.focus({ preventScroll: !0 });
      }
    }
  }
  function et(O) {
    !O || !Number.isInteger(O.quantity) || O.quantity < 0 || !Number.isFinite(Number(O.subtotal)) || (document.querySelectorAll("[data-cart-count]").forEach((S) => {
      S.textContent = H.format(O.quantity), S.hidden = O.quantity === 0;
    }), document.querySelectorAll("[data-cart-subtotal]").forEach((S) => {
      S.textContent = R.format(Number(O.subtotal)), S.dataset.amount = O.subtotal;
    }), document.querySelectorAll("[data-cart-summary]").forEach((S) => {
      S.dataset.quantity = String(O.quantity), S.setAttribute("aria-label", `${h.bag}: ${H.format(O.quantity)} ${h.items}, ${R.format(Number(O.subtotal))}`);
    }), document.querySelectorAll("[data-cart-page-count], [data-cart-page-quantity]").forEach((S) => {
      S.textContent = H.format(O.quantity), S.hidden = O.quantity === 0;
    }), document.querySelectorAll("[data-cart-page-subtotal]").forEach((S) => {
      S.textContent = R.format(Number(O.subtotal));
    }), O.total != null && document.querySelectorAll("[data-cart-grand-total]").forEach((S) => {
      S.textContent = R.format(Number(O.total));
    }), O.shipping_fee_toman != null && document.querySelectorAll("[data-cart-shipping]").forEach((S) => {
      S.textContent = `${H.format(O.shipping_fee_toman)} ${h.toman}`;
    }), N(O), document.dispatchEvent(new CustomEvent("cart:updated", { detail: O })));
  }
  let ht = Promise.resolve();
  document.addEventListener("submit", (O) => {
    const S = O.target;
    if (!(S instanceof HTMLFormElement)) return;
    const M = new URL(S.action, document.baseURI);
    if (M.origin !== window.location.origin) return;
    const tt = /\/cart\/(add|increase|decrease|remove)\/[^/]+\/$/.exec(M.pathname);
    if (!S.matches("[data-cart-add]") && !tt) return;
    const Nt = tt?.[1] || "add";
    O.preventDefault(), Nt === "add" && S.setAttribute("data-cart-add", "");
    const Yt = S.closest("[data-cart-item]") || S;
    if (Yt.getAttribute("aria-busy") === "true") return;
    const vt = new FormData(S), It = [...Yt.querySelectorAll('button[type="submit"], button:not([type]), input[type="submit"]')], tl = It.map((nl) => nl.disabled);
    Yt.setAttribute("aria-busy", "true"), It.forEach((nl) => {
      nl.disabled = !0;
    }), ht = ht.then(async () => {
      let nl;
      try {
        const Ct = await fetch(S.action, {
          method: "POST",
          body: vt,
          credentials: "same-origin",
          headers: { Accept: "application/json", "X-Requested-With": "XMLHttpRequest", "Accept-Language": document.documentElement.lang }
        });
        if (Ct.status === 403) throw new St(h.session);
        if (!(Ct.headers.get("Content-Type") || "").includes("application/json")) throw new St(h.failed);
        const xt = await Ct.json();
        if (nl = xt.cart, et(xt.cart), !Ct.ok || !xt.ok) throw new St(xt.message || h.failed);
        document.dispatchEvent(new CustomEvent("site:notify", { detail: { level: "success", message: xt.message, ...Nt === "add" ? {} : { title: h.updated } } }));
      } catch (Ct) {
        document.dispatchEvent(new CustomEvent("site:notify", { detail: { level: "error", message: Ct instanceof St ? Ct.message : h.failed } }));
      } finally {
        Yt.removeAttribute("aria-busy"), It.forEach((Ct, xt) => {
          Ct.disabled = tl[xt];
        }), N(nl);
      }
    });
  }, !0), document.documentElement.dataset.cartLive = "ready";
  const I = document.querySelector("[data-cart-summary]"), Ot = document.querySelector("[data-cart-subtotal]");
  I && Ot && et({ quantity: Number(I.dataset.quantity), subtotal: Ot.dataset.amount });
})();
const K = JSON.parse(document.getElementById("landing-data").textContent), za = K.language === "fa" ? "fa" : "en", j = {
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
}[za];
za === "en" ? j.title = ["From your cart.", "To your door."] : j.title = ["از سبد خرید.", "تا درِ خانه."];
const Te = new Intl.NumberFormat(za === "fa" ? "fa-IR" : "en-US"), Ey = new Intl.NumberFormat(za === "fa" ? "fa-IR" : "en-US", { style: "currency", currency: "USD" });
function Vt({ kind: b = "arrow", size: H = 20 }) {
  const R = { arrow: "M5 12h14m-6-6 6 6-6 6", diagonal: "M6 18 18 6M6 6h12v12", bag: "M5 7h14l1 14H4L5 7Zm3 0V5a4 4 0 0 1 8 0v2", menu: "M4 8h16M4 16h16", close: "m6 6 12 12M6 18 18 6", search: "m16 16 5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0", chevron: "m7 10 5 5 5-5", user: "M20 21v-2a7 7 0 0 0-14 0v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0", globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18Z", shop: "M3 10h18M5 10v11h14V10M3 10l2-7h14l2 7M9 21v-7h6v7", grid: "M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z", spark: "m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z", contact: "M4 4h16v12H8l-4 4V4ZM8 8h8M8 12h5", box: "m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5M12 12v10M7 4l9 5", truck: "M2 5h12v12H2V5ZM14 9h4l4 4v4h-8M8 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z", home: "m3 10 9-8 9 8M5 9v13h14V9M9 22v-8h6v8", play: "m8 4 12 8-12 8V4Z", pause: "M8 4v16M16 4v16", back: "M19 12H5m6-6-6 6 6 6" };
  return /* @__PURE__ */ f.createElement("svg", { width: H, height: H, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ f.createElement("path", { d: R[b] || R.grid }));
}
function Sy({ product: b, ...H }) {
  const [R, h] = be.useState(!1);
  return R || b.image === K.fallbackImage ? /* @__PURE__ */ f.createElement("div", { className: "image-placeholder", role: "img", "aria-label": b.name }, /* @__PURE__ */ f.createElement(Vt, { kind: "bag", size: 56 })) : /* @__PURE__ */ f.createElement("img", { ...H, src: b.image, alt: b.name, onError: () => h(!0) });
}
function Qc(b = {}) {
  const H = new URLSearchParams(), R = { q: K.query || "", ...K.filters || { category: K.selectedCategory || "" }, sort: K.sort || "latest", ...b };
  for (const [h, St] of Object.entries(R)) for (const N of Array.isArray(St) ? St : [St]) N !== "" && N != null && H.append(h, String(N));
  return `${K.shopUrl}?${H}`;
}
function by({ product: b }) {
  return /* @__PURE__ */ f.createElement("article", { className: "catalog-card group" }, /* @__PURE__ */ f.createElement("a", { className: "product-media", href: b.url }, /* @__PURE__ */ f.createElement("span", null, b.category), /* @__PURE__ */ f.createElement(Sy, { product: b, loading: "lazy" })), /* @__PURE__ */ f.createElement("div", { className: "product-card-copy" }, /* @__PURE__ */ f.createElement("a", { href: b.url }, /* @__PURE__ */ f.createElement("h3", null, b.name)), /* @__PURE__ */ f.createElement("small", null, b.category), /* @__PURE__ */ f.createElement("div", { className: "product-bottom" }, /* @__PURE__ */ f.createElement("strong", { dir: "ltr" }, Ey.format(Number(b.price))), /* @__PURE__ */ f.createElement("form", { "data-cart-add": "", method: "post", action: b.addUrl }, /* @__PURE__ */ f.createElement("input", { type: "hidden", name: "csrfmiddlewaretoken", value: K.csrfToken }), /* @__PURE__ */ f.createElement("input", { type: "hidden", name: "quantity", value: "1" }), /* @__PURE__ */ f.createElement("button", { type: "submit", className: "add-button", "aria-label": `${j.add}: ${b.name}`, title: j.add }, /* @__PURE__ */ f.createElement(Vt, { kind: "bag", size: 17 }), /* @__PURE__ */ f.createElement("span", { className: "product-add-label" }, j.add))))));
}
function Uo({ x: b = 0, y: H = 0, scale: R = 1 }) {
  return /* @__PURE__ */ f.createElement("g", { transform: `translate(${b} ${H}) scale(${R})` }, /* @__PURE__ */ f.createElement("path", { d: "m0 36 85-40 90 40-86 44Z", fill: "url(#box-top)" }), /* @__PURE__ */ f.createElement("path", { d: "M0 36v102l89 44V80Z", fill: "url(#box-front)" }), /* @__PURE__ */ f.createElement("path", { d: "m89 80 86-44v102l-86 44Z", fill: "#d88338" }), /* @__PURE__ */ f.createElement("path", { d: "m64 6 26-12 24 12-88 43v30L0 66V49Z", fill: "#ffd7a5", opacity: ".9" }), /* @__PURE__ */ f.createElement("path", { d: "m89 80 27-14v102l-27 14Z", fill: "#f9c387" }), /* @__PURE__ */ f.createElement("rect", { x: "18", y: "82", width: "44", height: "36", rx: "4", fill: "#fff5df", transform: "skewY(26)" }), /* @__PURE__ */ f.createElement("path", { d: "M30 103v-12h18v12M34 91v-5a5 5 0 0 1 10 0v5", stroke: "#b96c2e", strokeWidth: "3", fill: "none", transform: "skewY(26)" }));
}
function Ty() {
  return /* @__PURE__ */ f.createElement("g", null, /* @__PURE__ */ f.createElement("path", { d: "M-74 13v-35a74 74 0 0 1 148 0v35", stroke: "#fb9e4c", strokeWidth: "23", fill: "none" }), /* @__PURE__ */ f.createElement("path", { d: "M-74 0v-22a74 74 0 0 1 148 0V0", stroke: "#ffd1a0", strokeWidth: "5", fill: "none" }), /* @__PURE__ */ f.createElement("rect", { x: "-97", y: "0", width: "44", height: "80", rx: "19", fill: "url(#orange)" }), /* @__PURE__ */ f.createElement("rect", { x: "53", y: "0", width: "44", height: "80", rx: "19", fill: "url(#orange)" }), /* @__PURE__ */ f.createElement("rect", { x: "-57", y: "7", width: "15", height: "68", rx: "7", fill: "#33333a" }), /* @__PURE__ */ f.createElement("rect", { x: "42", y: "7", width: "15", height: "68", rx: "7", fill: "#33333a" }));
}
function py({ step: b, progress: H }) {
  const R = H * 4 % 1;
  return /* @__PURE__ */ f.createElement("svg", { className: "journey-art", viewBox: "0 0 900 490", fill: "none", "aria-hidden": "true", style: { "--travel": R } }, /* @__PURE__ */ f.createElement("defs", null, /* @__PURE__ */ f.createElement("linearGradient", { id: "orange", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ f.createElement("stop", { stopColor: "#ffd3a2" }), /* @__PURE__ */ f.createElement("stop", { offset: ".45", stopColor: "#ff9b45" }), /* @__PURE__ */ f.createElement("stop", { offset: "1", stopColor: "#d9661f" })), /* @__PURE__ */ f.createElement("linearGradient", { id: "screen", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ f.createElement("stop", { stopColor: "#30303a" }), /* @__PURE__ */ f.createElement("stop", { offset: "1", stopColor: "#111117" })), /* @__PURE__ */ f.createElement("linearGradient", { id: "box-top" }, /* @__PURE__ */ f.createElement("stop", { stopColor: "#ffcf94" }), /* @__PURE__ */ f.createElement("stop", { offset: "1", stopColor: "#edaa61" })), /* @__PURE__ */ f.createElement("linearGradient", { id: "box-front", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ f.createElement("stop", { stopColor: "#efb271" }), /* @__PURE__ */ f.createElement("stop", { offset: "1", stopColor: "#d9883a" })), /* @__PURE__ */ f.createElement("radialGradient", { id: "ground" }, /* @__PURE__ */ f.createElement("stop", { stopColor: "#ff8c3930" }), /* @__PURE__ */ f.createElement("stop", { offset: "1", stopColor: "#ff8c3900" })), /* @__PURE__ */ f.createElement("filter", { id: "shadow" }, /* @__PURE__ */ f.createElement("feDropShadow", { dx: "0", dy: "16", stdDeviation: "16", floodOpacity: ".25" }))), /* @__PURE__ */ f.createElement("ellipse", { cx: "450", cy: "416", rx: "355", ry: "60", fill: "url(#ground)" }), /* @__PURE__ */ f.createElement("path", { d: "M80 420h740", stroke: "#ffffff0a" }), /* @__PURE__ */ f.createElement("g", { className: `story-scene ${b === 0 ? "scene-active" : ""}` }, /* @__PURE__ */ f.createElement("circle", { cx: "465", cy: "230", r: "174", stroke: "#ffac5d10" }), /* @__PURE__ */ f.createElement("circle", { cx: "465", cy: "230", r: "204", stroke: "#ffac5d08" }), /* @__PURE__ */ f.createElement("g", { filter: "url(#shadow)" }, /* @__PURE__ */ f.createElement("path", { d: "M211 119a18 18 0 0 1 18-18h432a18 18 0 0 1 18 18v266H211Z", fill: "#45454d" }), /* @__PURE__ */ f.createElement("path", { d: "M225 123h440v247H225Z", fill: "url(#screen)" }), /* @__PURE__ */ f.createElement("path", { d: "M170 385h550l-33 25H206Z", fill: "#66656b" }), /* @__PURE__ */ f.createElement("path", { d: "M385 385h120l-10 8H394Z", fill: "#29292e" })), /* @__PURE__ */ f.createElement("rect", { x: "245", y: "142", width: "93", height: "9", rx: "4", fill: "#eeeeef" }), /* @__PURE__ */ f.createElement("rect", { x: "570", y: "142", width: "70", height: "7", rx: "3", fill: "#595961" }), /* @__PURE__ */ f.createElement("rect", { x: "245", y: "173", width: "220", height: "176", rx: "16", fill: "#fce9d8" }), /* @__PURE__ */ f.createElement("g", { transform: "translate(355 248) scale(.66)" }, /* @__PURE__ */ f.createElement(Ty, null)), /* @__PURE__ */ f.createElement("rect", { x: "492", y: "187", width: "125", height: "10", rx: "5", fill: "#eeeef0" }), /* @__PURE__ */ f.createElement("rect", { x: "492", y: "211", width: "103", height: "6", rx: "3", fill: "#73737d" }), /* @__PURE__ */ f.createElement("rect", { x: "492", y: "225", width: "120", height: "6", rx: "3", fill: "#55555e" }), /* @__PURE__ */ f.createElement("rect", { x: "492", y: "258", width: "68", height: "13", rx: "4", fill: "#ffb56b" }), /* @__PURE__ */ f.createElement("rect", { x: "492", y: "295", width: "145", height: "37", rx: "18", fill: "url(#orange)" }), /* @__PURE__ */ f.createElement("path", { d: "M516 307h11l2 12h-15l2-12Zm2 0v-2a4 4 0 0 1 8 0v2", stroke: "#3e2110", strokeWidth: "1.8" }), /* @__PURE__ */ f.createElement("path", { className: "illustrated-cursor", d: "m607 315 6 33 9-12 14-3Z", fill: "#fff", stroke: "#111", strokeWidth: "2" }), /* @__PURE__ */ f.createElement("g", { className: "floating-chip", transform: "translate(680 219)" }, /* @__PURE__ */ f.createElement("rect", { width: "92", height: "92", rx: "27", fill: "#24242d", stroke: "#4e4438" }), /* @__PURE__ */ f.createElement("path", { d: "M28 36h37l-4 27H31l-3-27ZM36 36v-5a10 10 0 0 1 20 0v5", stroke: "#ffb374", strokeWidth: "3" }), /* @__PURE__ */ f.createElement("circle", { cx: "75", cy: "12", r: "15", fill: "#ffad61" }), /* @__PURE__ */ f.createElement("path", { d: "m69 12 4 4 7-8", stroke: "#352014", strokeWidth: "2" })), /* @__PURE__ */ f.createElement("circle", { cx: "180", cy: "238", r: "7", fill: "#ffad61" }), /* @__PURE__ */ f.createElement("circle", { cx: "735", cy: "128", r: "4", fill: "#fff", opacity: ".5" })), /* @__PURE__ */ f.createElement("g", { className: `story-scene ${b === 1 ? "scene-active" : ""}` }, /* @__PURE__ */ f.createElement("path", { d: "M165 392h560", stroke: "#52505a", strokeWidth: "8", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "M220 400v45M670 400v45", stroke: "#35343d", strokeWidth: "10" }), /* @__PURE__ */ f.createElement("g", { className: "packing-parcel", filter: "url(#shadow)" }, /* @__PURE__ */ f.createElement(Uo, { x: 327, y: 150, scale: 1.35 })), /* @__PURE__ */ f.createElement("path", { className: "packing-hand", d: "m213 136 87 14 60 48-21 29-70-33-68-5", stroke: "#edb78c", strokeWidth: "30", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "m690 174-65-5-60 34", stroke: "#e4aa80", strokeWidth: "30", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "m712 170-27 60-47-14 28-60Z", fill: "#ffb369" }), /* @__PURE__ */ f.createElement("path", { d: "M412 120h85", stroke: "#ffd4a7", strokeWidth: "20", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("circle", { cx: "620", cy: "114", r: "34", fill: "#24242e", stroke: "#65503a" }), /* @__PURE__ */ f.createElement("path", { d: "m605 114 11 11 20-24", stroke: "#ffb474", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "M214 302h65M219 319h43", stroke: "#62616b", strokeWidth: "5", strokeLinecap: "round" })), /* @__PURE__ */ f.createElement("g", { className: `story-scene ${b === 2 ? "scene-active" : ""}` }, /* @__PURE__ */ f.createElement("path", { d: "M120 386h660", stroke: "#44414b", strokeWidth: "4" }), /* @__PURE__ */ f.createElement("path", { className: "road-dashes", d: "M120 427h110m70 0h100m70 0h100m70 0h110", stroke: "#8c7565", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "M170 355V188m0 8-45 70h90Z", fill: "#25252e", stroke: "#36353f", strokeWidth: "5" }), /* @__PURE__ */ f.createElement("path", { d: "M748 351V155m0 8-50 96h100Z", fill: "#25252e", stroke: "#36353f", strokeWidth: "5" }), /* @__PURE__ */ f.createElement("g", { className: "delivery-van", filter: "url(#shadow)" }, /* @__PURE__ */ f.createElement("path", { d: "M255 176q0-20 20-20h260v206H255Z", fill: "url(#orange)" }), /* @__PURE__ */ f.createElement("path", { d: "M535 213h74l65 71v78H535Z", fill: "#f6a252" }), /* @__PURE__ */ f.createElement("path", { d: "M554 229h47l44 52h-91Z", fill: "#252832" }), /* @__PURE__ */ f.createElement("path", { d: "M255 327h419v35H255Z", fill: "#cf6a2a" }), /* @__PURE__ */ f.createElement("rect", { x: "570", y: "300", width: "27", height: "7", rx: "3", fill: "#7b431f" }), /* @__PURE__ */ f.createElement("rect", { x: "658", y: "303", width: "16", height: "14", rx: "4", fill: "#ffe6bd" }), /* @__PURE__ */ f.createElement("circle", { cx: "332", cy: "361", r: "37", fill: "#15151c" }), /* @__PURE__ */ f.createElement("circle", { cx: "332", cy: "361", r: "20", fill: "#6b6970" }), /* @__PURE__ */ f.createElement("circle", { cx: "332", cy: "361", r: "9", fill: "#b2a9a1" }), /* @__PURE__ */ f.createElement("circle", { cx: "605", cy: "361", r: "37", fill: "#15151c" }), /* @__PURE__ */ f.createElement("circle", { cx: "605", cy: "361", r: "20", fill: "#6b6970" }), /* @__PURE__ */ f.createElement("circle", { cx: "605", cy: "361", r: "9", fill: "#b2a9a1" }), /* @__PURE__ */ f.createElement("g", { transform: "translate(363 212) scale(.42)" }, /* @__PURE__ */ f.createElement(Uo, null)), /* @__PURE__ */ f.createElement("path", { d: "M286 290h59M286 306h42", stroke: "#ffe1bc", strokeWidth: "7", strokeLinecap: "round" })), /* @__PURE__ */ f.createElement("path", { className: "speed-lines", d: "M190 237h43M164 266h68M197 297h36", stroke: "#f5b475", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("circle", { cx: "668", cy: "113", r: "21", stroke: "#ffb16a", strokeWidth: "2" }), /* @__PURE__ */ f.createElement("path", { d: "M668 100v13l8 5", stroke: "#ffb16a", strokeWidth: "2", strokeLinecap: "round" })), /* @__PURE__ */ f.createElement("g", { className: `story-scene ${b === 3 ? "scene-active" : ""}` }, /* @__PURE__ */ f.createElement("path", { d: "m425 169 149-111 151 111v245H425Z", fill: "#24242e" }), /* @__PURE__ */ f.createElement("path", { d: "m397 174 177-135 180 135", stroke: "#46434d", strokeWidth: "13", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ f.createElement("rect", { x: "557", y: "220", width: "103", height: "194", rx: "9", fill: "#ffd2a1" }), /* @__PURE__ */ f.createElement("rect", { x: "575", y: "240", width: "68", height: "143", rx: "4", fill: "#e8ab70" }), /* @__PURE__ */ f.createElement("circle", { cx: "636", cy: "313", r: "4", fill: "#654121" }), /* @__PURE__ */ f.createElement("rect", { x: "457", y: "207", width: "62", height: "75", rx: "7", fill: "#ffb86a" }), /* @__PURE__ */ f.createElement("path", { d: "M488 208v74m-30-38h61", stroke: "#3e3740", strokeWidth: "6" }), /* @__PURE__ */ f.createElement("path", { d: "M420 414h324", stroke: "#6e5b50", strokeWidth: "9", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("ellipse", { cx: "381", cy: "423", rx: "93", ry: "14", fill: "#0004" }), /* @__PURE__ */ f.createElement("g", { className: "happy-person" }, /* @__PURE__ */ f.createElement("path", { d: "m351 331-9 79m53-79 13 79", stroke: "#707586", strokeWidth: "24", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "M333 413h25m43 0h27", stroke: "#ded2c2", strokeWidth: "12", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "M338 245q38-28 75 0l9 90h-94Z", fill: "url(#orange)" }), /* @__PURE__ */ f.createElement("rect", { x: "364", y: "220", width: "22", height: "29", rx: "9", fill: "#e8ad82" }), /* @__PURE__ */ f.createElement("ellipse", { cx: "375", cy: "195", rx: "34", ry: "43", fill: "#efbc95" }), /* @__PURE__ */ f.createElement("path", { d: "M340 194q-11-64 42-54 45-3 30 64l-14-29q-17 13-48 2Z", fill: "#49382f" }), /* @__PURE__ */ f.createElement("path", { d: "m359 195 6-2m19 0 6 2", stroke: "#4a3027", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "M365 210q12 13 23-2", stroke: "#884528", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { className: "happy-arm", d: "m339 258-35 31-28-44", stroke: "#e9b187", strokeWidth: "16", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "m412 256 25 38-27 22", stroke: "#e9b187", strokeWidth: "16", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("g", { transform: "translate(351 266) scale(.43)" }, /* @__PURE__ */ f.createElement(Uo, null))), /* @__PURE__ */ f.createElement("g", { className: "confetti" }, /* @__PURE__ */ f.createElement("path", { d: "m277 146 10 12m170-37-8 15m-153 50-14 4m167-15 11 7m-89-75 3 13", stroke: "#ffc16e", strokeWidth: "5", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "M469 217c-14-18-29 6 0 21 28-16 13-39 0-21Z", fill: "#ed9f7e" })), /* @__PURE__ */ f.createElement("path", { d: "M720 361v48m-15-35q-17-30-4-36 20 2 19 38m0 8q7-35 23-29 13 17-20 37", stroke: "#8e947d", strokeWidth: "7", strokeLinecap: "round" }), /* @__PURE__ */ f.createElement("path", { d: "m695 396 9 24h34l8-24Z", fill: "#b97749" })));
}
function zy() {
  const [b, H] = be.useState(0), [R, h] = be.useState(!1), St = be.useRef(null), N = Math.min(3, Math.floor(b * 4));
  be.useEffect(() => {
    if (!R) return;
    const ht = setInterval(() => H((I) => Math.min(1, I + 6e-3)), 40);
    return () => clearInterval(ht);
  }, [R]), be.useEffect(() => {
    b >= 1 && h(!1);
  }, [b]), be.useEffect(() => () => cancelAnimationFrame(St.current), []);
  function et(ht) {
    if (ht.pointerType !== "mouse" && ht.pointerType !== "pen") return;
    const I = ht.currentTarget.getBoundingClientRect(), Ot = Math.max(0, Math.min(1, (ht.clientX - I.left) / I.width));
    h(!1), cancelAnimationFrame(St.current), St.current = requestAnimationFrame(() => H(Ot));
  }
  return /* @__PURE__ */ f.createElement("main", { id: "main", className: "journey-main" }, /* @__PURE__ */ f.createElement("div", { className: "ambient ambient-one" }), /* @__PURE__ */ f.createElement("div", { className: "ambient ambient-two" }), /* @__PURE__ */ f.createElement("div", { className: "shell" }, /* @__PURE__ */ f.createElement("div", { className: "journey-heading" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("span", { className: "eyebrow" }, /* @__PURE__ */ f.createElement("i", null), j.eyebrow), /* @__PURE__ */ f.createElement("h1", null, j.title[0], /* @__PURE__ */ f.createElement("br", null), /* @__PURE__ */ f.createElement("span", null, j.title[1]))), /* @__PURE__ */ f.createElement("div", { className: "journey-intro" }, /* @__PURE__ */ f.createElement("p", null, j.intro), /* @__PURE__ */ f.createElement("a", { className: "primary-button", href: K.shopUrl }, j.enter, /* @__PURE__ */ f.createElement(Vt, { kind: "arrow" })))), /* @__PURE__ */ f.createElement("section", { className: "journey-console", "aria-label": j.journey }, /* @__PURE__ */ f.createElement("div", { className: "console-top" }, /* @__PURE__ */ f.createElement("span", { className: "console-brand" }, "CHARSU", /* @__PURE__ */ f.createElement("span", null, " / "), "STUDIO"), /* @__PURE__ */ f.createElement("span", { className: "scene-counter" }, Te.format(N + 1).padStart(2, "0"), /* @__PURE__ */ f.createElement("span", null, " / 04"))), /* @__PURE__ */ f.createElement("div", { className: "story-viewport", onPointerMove: et, "data-step": N }, /* @__PURE__ */ f.createElement("div", { className: "scene-halo", style: { left: `${25 + b * 50}%` } }), /* @__PURE__ */ f.createElement(py, { step: N, progress: b }), /* @__PURE__ */ f.createElement("div", { className: "scene-caption", "aria-live": "polite" }, /* @__PURE__ */ f.createElement("span", null, j.step, " ", Te.format(N + 1)), /* @__PURE__ */ f.createElement("h2", null, j.steps[N]), /* @__PURE__ */ f.createElement("p", null, j.details[N])), /* @__PURE__ */ f.createElement("div", { className: "mouse-hint" }, /* @__PURE__ */ f.createElement("span", { className: "cursor-symbol" }, "↔"), /* @__PURE__ */ f.createElement("span", null, j.move))), /* @__PURE__ */ f.createElement("div", { className: "journey-controls" }, /* @__PURE__ */ f.createElement("button", { className: "play-button", "aria-label": R ? j.pause : j.play, onClick: () => {
    b >= 1 && H(0), h(!R);
  } }, /* @__PURE__ */ f.createElement(Vt, { kind: R ? "pause" : "play", size: 16 })), /* @__PURE__ */ f.createElement("label", { className: "journey-range" }, /* @__PURE__ */ f.createElement("span", { className: "sr-only" }, j.touch), /* @__PURE__ */ f.createElement("input", { type: "range", min: "0", max: "100", step: "1", value: Math.round(b * 100), "aria-label": j.journey, "aria-valuetext": j.steps[N], onChange: (ht) => {
    h(!1), H(Number(ht.target.value) / 100);
  }, style: { "--progress": `${b * 100}%` } })), /* @__PURE__ */ f.createElement("span", { className: "progress-label" }, Te.format(Math.round(b * 100)), "%")), /* @__PURE__ */ f.createElement("div", { className: "journey-steps" }, j.steps.map((ht, I) => /* @__PURE__ */ f.createElement("button", { key: ht, className: N === I ? "is-current" : "", "aria-current": N === I ? "step" : void 0, onClick: () => {
    h(!1), H(I === 3 ? 1 : I / 4 + 0.05);
  } }, /* @__PURE__ */ f.createElement("span", { className: "step-icon" }, /* @__PURE__ */ f.createElement(Vt, { kind: ["bag", "box", "truck", "home"][I], size: 20 })), /* @__PURE__ */ f.createElement("span", null, /* @__PURE__ */ f.createElement("small", null, "0", I + 1), ht), /* @__PURE__ */ f.createElement("span", { className: "step-dot" }))))), /* @__PURE__ */ f.createElement("div", { className: "journey-bottom" }, /* @__PURE__ */ f.createElement("p", null, j.simulation), /* @__PURE__ */ f.createElement("a", { href: K.shopUrl }, j.scroll, /* @__PURE__ */ f.createElement(Vt, { kind: "diagonal", size: 16 })))));
}
const ft = za === "fa" ? {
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
  ratingLabel: (b) => `${Te.format(b)} ستاره و بیشتر`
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
  ratingLabel: (b) => `${b} stars and up`
}, sd = [["0-50", "$0–$50"], ["50-75", "$50–$75"], ["75-150", "$75–$150"], ["150-plus", "$150+"]], md = ["red", "blue", "orange", "black"];
function Ny() {
  return (K.filterParams || []).map(([b, H]) => /* @__PURE__ */ f.createElement("input", { key: `${b}-${H}`, type: "hidden", name: b, value: H }));
}
function sn({ title: b, children: H }) {
  return /* @__PURE__ */ f.createElement("details", { className: "filter-section", open: !0 }, /* @__PURE__ */ f.createElement("summary", null, b, /* @__PURE__ */ f.createElement(Vt, { kind: "chevron", size: 13 })), /* @__PURE__ */ f.createElement("div", { className: "filter-section-body" }, H));
}
function _y() {
  const b = K.filters || {}, H = (N) => b[N] || [], R = [];
  K.query && R.push({ key: "q", value: K.query, label: `${ft.search}: ${K.query}` });
  for (const N of H("category")) {
    const et = K.categories.find((ht) => String(ht.id) === N);
    et && R.push({ key: "category", value: N, label: `${ft.category}: ${et.name}` });
  }
  for (const N of H("price")) R.push({ key: "price", value: N, label: sd.find((et) => et[0] === N)?.[1] });
  for (const N of ["min_price", "max_price"])
    b[N] && R.push({ key: N, value: b[N], label: `${N === "min_price" ? ft.min : ft.max}: $${Te.format(Number(b[N]))}` });
  for (const N of H("color")) R.push({ key: "color", value: N, label: `${ft.color}: ${ft.colors[md.indexOf(N)]}` });
  b.rating && R.push({ key: "rating", value: b.rating, label: ft.ratingLabel(b.rating) }), H("shipping").length && R.push({ key: "shipping", value: "regular", label: `${ft.shipping}: ${ft.shippingNames[0]}` });
  function h(N) {
    const et = Array.isArray(b[N.key]) ? b[N.key].filter((ht) => ht !== N.value) : "";
    return Qc({ [N.key]: et, page: 1 });
  }
  function St(N) {
    ["checkbox", "radio"].includes(N.target.type) && N.currentTarget.requestSubmit();
  }
  return /* @__PURE__ */ f.createElement("aside", { id: "shop-filters", className: "category-sidebar catalog-filters", "aria-label": ft.filters }, /* @__PURE__ */ f.createElement("div", { className: "filter-heading" }, /* @__PURE__ */ f.createElement("strong", null, /* @__PURE__ */ f.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", "aria-hidden": "true" }, /* @__PURE__ */ f.createElement("path", { d: "M4 6h16M4 12h16M4 18h16M8 4v4M16 10v4M10 16v4" })), ft.filters), /* @__PURE__ */ f.createElement("a", { href: K.shopUrl }, ft.clear)), R.length > 0 && /* @__PURE__ */ f.createElement("div", { className: "filter-chips", "aria-label": ft.selected }, R.map((N) => /* @__PURE__ */ f.createElement("a", { key: `${N.key}-${N.value}`, href: h(N), "aria-label": `${ft.remove}: ${N.label}` }, /* @__PURE__ */ f.createElement("span", null, N.label), /* @__PURE__ */ f.createElement(Vt, { kind: "close", size: 11 })))), /* @__PURE__ */ f.createElement("form", { className: "catalog-filter-form", action: K.shopUrl, method: "get", onChange: St }, /* @__PURE__ */ f.createElement("input", { type: "hidden", name: "q", value: K.query || "" }), /* @__PURE__ */ f.createElement("input", { type: "hidden", name: "sort", value: K.sort || "latest" }), /* @__PURE__ */ f.createElement(sn, { title: ft.category }, K.categories.map((N) => /* @__PURE__ */ f.createElement("label", { className: "filter-check", key: N.id }, /* @__PURE__ */ f.createElement("input", { type: "checkbox", name: "category", value: N.id, defaultChecked: H("category").includes(String(N.id)) }), /* @__PURE__ */ f.createElement("span", null, N.name))), !K.categories.length && /* @__PURE__ */ f.createElement("span", { className: "filter-muted" }, j.all)), /* @__PURE__ */ f.createElement(sn, { title: ft.price }, sd.map(([N, et]) => /* @__PURE__ */ f.createElement("label", { className: "filter-check", key: N }, /* @__PURE__ */ f.createElement("input", { type: "checkbox", name: "price", value: N, defaultChecked: H("price").includes(N) }), /* @__PURE__ */ f.createElement("span", { dir: "ltr" }, et))), /* @__PURE__ */ f.createElement("div", { className: "filter-price-range" }, /* @__PURE__ */ f.createElement("label", null, /* @__PURE__ */ f.createElement("input", { type: "number", name: "min_price", min: "0", max: "99999999.99", step: "0.01", defaultValue: b.min_price || "", placeholder: "0", "aria-label": `${ft.price}: ${ft.min}` }), /* @__PURE__ */ f.createElement("span", null, ft.min)), /* @__PURE__ */ f.createElement("span", { "aria-hidden": "true" }, "–"), /* @__PURE__ */ f.createElement("label", null, /* @__PURE__ */ f.createElement("input", { type: "number", name: "max_price", min: "0", max: "99999999.99", step: "0.01", defaultValue: b.max_price || "", placeholder: "0", "aria-label": `${ft.price}: ${ft.max}` }), /* @__PURE__ */ f.createElement("span", null, ft.max)), /* @__PURE__ */ f.createElement("button", { type: "submit", className: "filter-price-apply", "aria-label": ft.apply, title: ft.apply }, /* @__PURE__ */ f.createElement(Vt, { kind: "arrow", size: 13 })))), /* @__PURE__ */ f.createElement(sn, { title: ft.color }, /* @__PURE__ */ f.createElement("div", { className: "filter-colors" }, md.map((N, et) => /* @__PURE__ */ f.createElement("label", { key: N, className: `filter-color filter-color-${N}` }, /* @__PURE__ */ f.createElement("input", { type: "checkbox", name: "color", value: N, defaultChecked: H("color").includes(N) }), /* @__PURE__ */ f.createElement("span", null, /* @__PURE__ */ f.createElement("i", { "aria-hidden": "true" }), ft.colors[et]))))), /* @__PURE__ */ f.createElement(sn, { title: ft.rating }, /* @__PURE__ */ f.createElement("div", { className: "filter-ratings" }, [5, 4, 3, 2, 1].map((N) => /* @__PURE__ */ f.createElement("label", { className: "filter-rating", key: N }, /* @__PURE__ */ f.createElement("input", { type: "checkbox", name: "rating", value: N, checked: b.rating === String(N), "aria-label": ft.ratingLabel(N), onChange: (et) => {
    et.stopPropagation(), window.location.assign(Qc({ rating: b.rating === String(N) ? "" : String(N), page: 1 }));
  } }), /* @__PURE__ */ f.createElement("span", { dir: "ltr" }, N < 5 ? "≥" : "", Te.format(N), /* @__PURE__ */ f.createElement("i", { "aria-hidden": "true" }, "★")))))), /* @__PURE__ */ f.createElement(sn, { title: ft.shipping }, ["regular", "economic", "next-day", "instant"].map((N, et) => /* @__PURE__ */ f.createElement("label", { className: "filter-check", key: N, title: et ? ft.unavailable : void 0 }, /* @__PURE__ */ f.createElement("input", { type: "checkbox", name: "shipping", value: N, defaultChecked: H("shipping").includes(N), disabled: et > 0 }), /* @__PURE__ */ f.createElement("span", null, ft.shippingNames[et]))))));
}
function Oy() {
  const b = za === "fa" ? { products: "محصولات", newest: "جدیدترین", ratings: "امتیاز", low: "ارزان‌ترین", high: "گران‌ترین" } : { products: "Products", newest: "Newest", ratings: "Ratings", low: "Price ↑", high: "Price ↓" };
  return /* @__PURE__ */ f.createElement("main", { id: "main", className: "shop-layout shell shop-streamlined shop-dashboard" }, /* @__PURE__ */ f.createElement("nav", { className: "shop-icon-rail", "aria-label": j.menu }, /* @__PURE__ */ f.createElement("a", { href: K.homeUrl, title: j.home, "aria-label": j.home }, /* @__PURE__ */ f.createElement(Vt, { kind: "home" })), /* @__PURE__ */ f.createElement("a", { href: K.shopUrl, className: "active", title: j.shop, "aria-label": j.shop, "aria-current": "page" }, /* @__PURE__ */ f.createElement(Vt, { kind: "shop" })), /* @__PURE__ */ f.createElement("a", { href: "#shop-filters", title: j.categories, "aria-label": j.categories }, /* @__PURE__ */ f.createElement(Vt, { kind: "grid" })), /* @__PURE__ */ f.createElement("a", { href: K.cartUrl, title: j.bag, "aria-label": j.bag }, /* @__PURE__ */ f.createElement(Vt, { kind: "bag" })), /* @__PURE__ */ f.createElement("a", { href: K.contactUrl, title: j.contact, "aria-label": j.contact }, /* @__PURE__ */ f.createElement(Vt, { kind: "contact" }))), /* @__PURE__ */ f.createElement(_y, null), /* @__PURE__ */ f.createElement("div", { className: "shop-content" }, /* @__PURE__ */ f.createElement("section", { className: "catalog-section", id: "catalog", "aria-label": j.recommendations }, /* @__PURE__ */ f.createElement("div", { className: "catalog-heading shop-results-toolbar" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("h1", { id: "shop-title" }, b.products), /* @__PURE__ */ f.createElement("span", { className: "shop-result-count", "aria-live": "polite" }, Te.format(K.totalProducts), " ", j.results)), /* @__PURE__ */ f.createElement("form", { action: K.shopUrl, method: "get", className: "sort-form catalog-sort" }, /* @__PURE__ */ f.createElement("input", { type: "hidden", name: "q", value: K.query }), /* @__PURE__ */ f.createElement(Ny, null), /* @__PURE__ */ f.createElement("label", { htmlFor: "catalog-sort" }, j.sort, za === "en" ? ":" : ""), /* @__PURE__ */ f.createElement("span", { className: "catalog-sort-control" }, /* @__PURE__ */ f.createElement("span", { className: "catalog-sort-star", "aria-hidden": "true" }, "★"), /* @__PURE__ */ f.createElement("select", { id: "catalog-sort", name: "sort", defaultValue: K.sort, onChange: (H) => H.currentTarget.form.requestSubmit() }, /* @__PURE__ */ f.createElement("option", { value: "latest" }, b.newest), /* @__PURE__ */ f.createElement("option", { value: "rating" }, b.ratings), /* @__PURE__ */ f.createElement("option", { value: "price" }, b.low), /* @__PURE__ */ f.createElement("option", { value: "-price" }, b.high)), /* @__PURE__ */ f.createElement(Vt, { kind: "chevron", size: 11 })))), K.products.length > 0 ? /* @__PURE__ */ f.createElement("div", { className: "catalog-grid" }, K.products.map((H) => /* @__PURE__ */ f.createElement(by, { key: H.id, product: H }))) : /* @__PURE__ */ f.createElement("div", { className: "empty-state" }, /* @__PURE__ */ f.createElement(Vt, { kind: "search", size: 32 }), /* @__PURE__ */ f.createElement("h3", null, j.empty), /* @__PURE__ */ f.createElement("p", null, j.emptyHelp), /* @__PURE__ */ f.createElement("a", { className: "primary-button", href: K.shopUrl }, j.reset)), K.pagination.pages > 1 && /* @__PURE__ */ f.createElement("nav", { className: "pagination", "aria-label": j.page }, K.pagination.hasPrevious && /* @__PURE__ */ f.createElement("a", { href: Qc({ page: K.pagination.current - 1 }) }, /* @__PURE__ */ f.createElement(Vt, { kind: "back", size: 16 }), j.previous), /* @__PURE__ */ f.createElement("span", null, j.page, " ", Te.format(K.pagination.current), " / ", Te.format(K.pagination.pages)), K.pagination.hasNext && /* @__PURE__ */ f.createElement("a", { href: Qc({ page: K.pagination.current + 1 }) }, j.next, /* @__PURE__ */ f.createElement(Vt, { kind: "arrow", size: 16 }))))));
}
function Ay() {
  const b = K.page === "shop";
  return be.useEffect(() => {
    document.title = `CHARSU / ${b ? j.shop : j.journey}`;
  }, [b]), /* @__PURE__ */ f.createElement(f.Fragment, null, b ? /* @__PURE__ */ f.createElement(Oy, null) : /* @__PURE__ */ f.createElement(zy, null));
}
gy.createRoot(document.getElementById("landing-root")).render(/* @__PURE__ */ f.createElement(Ay, null));
