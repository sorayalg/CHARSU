function cy(z) {
  return z && z.__esModule && Object.prototype.hasOwnProperty.call(z, "default") ? z.default : z;
}
var Oo = { exports: {} }, x = {};
var t1;
function fy() {
  if (t1) return x;
  t1 = 1;
  var z = /* @__PURE__ */ Symbol.for("react.transitional.element"), $ = /* @__PURE__ */ Symbol.for("react.portal"), j = /* @__PURE__ */ Symbol.for("react.fragment"), y = /* @__PURE__ */ Symbol.for("react.strict_mode"), zl = /* @__PURE__ */ Symbol.for("react.profiler"), Nl = /* @__PURE__ */ Symbol.for("react.consumer"), St = /* @__PURE__ */ Symbol.for("react.context"), _l = /* @__PURE__ */ Symbol.for("react.forward_ref"), P = /* @__PURE__ */ Symbol.for("react.suspense"), Ul = /* @__PURE__ */ Symbol.for("react.memo"), Y = /* @__PURE__ */ Symbol.for("react.lazy"), b = /* @__PURE__ */ Symbol.for("react.activity"), q = /* @__PURE__ */ Symbol.for("react.view_transition"), Hl = Symbol.iterator;
  function ut(m) {
    return m === null || typeof m != "object" ? null : (m = Hl && m[Hl] || m["@@iterator"], typeof m == "function" ? m : null);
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
  }, dl = Object.assign, bt = {};
  function nt(m, N, C) {
    this.props = m, this.context = N, this.refs = bt, this.updater = C || Fl;
  }
  nt.prototype.isReactComponent = {}, nt.prototype.setState = function(m, N) {
    if (typeof m != "object" && typeof m != "function" && m != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, m, N, "setState");
  }, nt.prototype.forceUpdate = function(m) {
    this.updater.enqueueForceUpdate(this, m, "forceUpdate");
  };
  function ke() {
  }
  ke.prototype = nt.prototype;
  function xt(m, N, C) {
    this.props = m, this.context = N, this.refs = bt, this.updater = C || Fl;
  }
  var jt = xt.prototype = new ke();
  jt.constructor = xt, dl(jt, nt.prototype), jt.isPureReactComponent = !0;
  var ct = Array.isArray;
  function K() {
  }
  var el = { H: null, A: null, T: null, S: null }, Xt = Object.prototype.hasOwnProperty;
  function Tt(m, N, C) {
    var H = C.ref;
    return {
      $$typeof: z,
      type: m,
      key: N,
      ref: H !== void 0 ? H : null,
      props: C
    };
  }
  function zt(m, N) {
    return Tt(m.type, N, m.props);
  }
  function ft(m) {
    return typeof m == "object" && m !== null && m.$$typeof === z;
  }
  function Se(m) {
    var N = { "=": "=0", ":": "=2" };
    return "$" + m.replace(/[=:]/g, function(C) {
      return N[C];
    });
  }
  var $e = /\/+/g;
  function Rl(m, N) {
    return typeof m == "object" && m !== null && m.key != null ? Se("" + m.key) : N.toString(36);
  }
  function _(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (typeof m.status == "string" ? m.then(K, K) : (m.status = "pending", m.then(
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
  function B(m, N, C, H, I) {
    var ll = typeof m;
    (ll === "undefined" || ll === "boolean") && (m = null);
    var al = !1;
    if (m === null) al = !0;
    else
      switch (ll) {
        case "bigint":
        case "string":
        case "number":
          al = !0;
          break;
        case "object":
          switch (m.$$typeof) {
            case z:
            case $:
              al = !0;
              break;
            case Y:
              return al = m._init, B(
                al(m._payload),
                N,
                C,
                H,
                I
              );
          }
      }
    if (al)
      return I = I(m), al = H === "" ? "." + Rl(m, 0) : H, ct(I) ? (C = "", al != null && (C = al.replace($e, "$&/") + "/"), B(I, N, C, "", function(ae) {
        return ae;
      })) : I != null && (ft(I) && (I = zt(
        I,
        C + (I.key == null || m && m.key === I.key ? "" : ("" + I.key).replace(
          $e,
          "$&/"
        ) + "/") + al
      )), N.push(I)), 1;
    al = 0;
    var D = H === "" ? "." : H + ":";
    if (ct(m))
      for (var Z = 0; Z < m.length; Z++)
        H = m[Z], ll = D + Rl(H, Z), al += B(
          H,
          N,
          C,
          ll,
          I
        );
    else if (Z = ut(m), typeof Z == "function")
      for (m = Z.call(m), Z = 0; !(H = m.next()).done; )
        H = H.value, ll = D + Rl(H, Z++), al += B(
          H,
          N,
          C,
          ll,
          I
        );
    else if (ll === "object") {
      if (typeof m.then == "function")
        return B(
          _(m),
          N,
          C,
          H,
          I
        );
      throw N = String(m), Error(
        "Objects are not valid as a React child (found: " + (N === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : N) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return al;
  }
  function G(m, N, C) {
    if (m == null) return m;
    var H = [], I = 0;
    return B(m, H, "", "", function(ll) {
      return N.call(C, ll, I++);
    }), H;
  }
  function ml(m) {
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
  var nl = typeof reportError == "function" ? reportError : function(m) {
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
  function Ht(m) {
    var N = el.T, C = {};
    C.types = N !== null ? N.types : null, el.T = C;
    try {
      var H = m(), I = el.S;
      I !== null && I(C, H), typeof H == "object" && H !== null && typeof H.then == "function" && H.then(K, nl);
    } catch (ll) {
      nl(ll);
    } finally {
      N !== null && C.types !== null && (N.types = C.types), el.T = N;
    }
  }
  function ee(m) {
    var N = el.T;
    if (N !== null) {
      var C = N.types;
      C === null ? N.types = [m] : C.indexOf(m) === -1 && C.push(m);
    } else Ht(ee.bind(null, m));
  }
  var Fe = {
    map: G,
    forEach: function(m, N, C) {
      G(
        m,
        function() {
          N.apply(this, arguments);
        },
        C
      );
    },
    count: function(m) {
      var N = 0;
      return G(m, function() {
        N++;
      }), N;
    },
    toArray: function(m) {
      return G(m, function(N) {
        return N;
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
  return x.Activity = b, x.Children = Fe, x.Component = nt, x.Fragment = j, x.Profiler = zl, x.PureComponent = xt, x.StrictMode = y, x.Suspense = P, x.ViewTransition = q, x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = el, x.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(m) {
      return el.H.useMemoCache(m);
    }
  }, x.addTransitionType = ee, x.cache = function(m) {
    return function() {
      return m.apply(null, arguments);
    };
  }, x.cacheSignal = function() {
    return null;
  }, x.cloneElement = function(m, N, C) {
    if (m == null)
      throw Error(
        "The argument must be a React element, but you passed " + m + "."
      );
    var H = dl({}, m.props), I = m.key;
    if (N != null)
      for (ll in N.key !== void 0 && (I = "" + N.key), N)
        !Xt.call(N, ll) || ll === "key" || ll === "__self" || ll === "__source" || ll === "ref" && N.ref === void 0 || (H[ll] = N[ll]);
    var ll = arguments.length - 2;
    if (ll === 1) H.children = C;
    else if (1 < ll) {
      for (var al = Array(ll), D = 0; D < ll; D++)
        al[D] = arguments[D + 2];
      H.children = al;
    }
    return Tt(m.type, I, H);
  }, x.createContext = function(m) {
    return m = {
      $$typeof: St,
      _currentValue: m,
      _currentValue2: m,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, m.Provider = m, m.Consumer = {
      $$typeof: Nl,
      _context: m
    }, m;
  }, x.createElement = function(m, N, C) {
    var H, I = {}, ll = null;
    if (N != null)
      for (H in N.key !== void 0 && (ll = "" + N.key), N)
        Xt.call(N, H) && H !== "key" && H !== "__self" && H !== "__source" && (I[H] = N[H]);
    var al = arguments.length - 2;
    if (al === 1) I.children = C;
    else if (1 < al) {
      for (var D = Array(al), Z = 0; Z < al; Z++)
        D[Z] = arguments[Z + 2];
      I.children = D;
    }
    if (m && m.defaultProps)
      for (H in al = m.defaultProps, al)
        I[H] === void 0 && (I[H] = al[H]);
    return Tt(m, ll, I);
  }, x.createRef = function() {
    return { current: null };
  }, x.forwardRef = function(m) {
    return { $$typeof: _l, render: m };
  }, x.isValidElement = ft, x.lazy = function(m) {
    return {
      $$typeof: Y,
      _payload: { _status: -1, _result: m },
      _init: ml
    };
  }, x.memo = function(m, N) {
    return {
      $$typeof: Ul,
      type: m,
      compare: N === void 0 ? null : N
    };
  }, x.startTransition = Ht, x.unstable_useCacheRefresh = function() {
    return el.H.useCacheRefresh();
  }, x.use = function(m) {
    return el.H.use(m);
  }, x.useActionState = function(m, N, C) {
    return el.H.useActionState(m, N, C);
  }, x.useCallback = function(m, N) {
    return el.H.useCallback(m, N);
  }, x.useContext = function(m) {
    return el.H.useContext(m);
  }, x.useDebugValue = function() {
  }, x.useDeferredValue = function(m, N) {
    return el.H.useDeferredValue(m, N);
  }, x.useEffect = function(m, N) {
    return el.H.useEffect(m, N);
  }, x.useEffectEvent = function(m) {
    return el.H.useEffectEvent(m);
  }, x.useId = function() {
    return el.H.useId();
  }, x.useImperativeHandle = function(m, N, C) {
    return el.H.useImperativeHandle(m, N, C);
  }, x.useInsertionEffect = function(m, N) {
    return el.H.useInsertionEffect(m, N);
  }, x.useLayoutEffect = function(m, N) {
    return el.H.useLayoutEffect(m, N);
  }, x.useMemo = function(m, N) {
    return el.H.useMemo(m, N);
  }, x.useOptimistic = function(m, N) {
    return el.H.useOptimistic(m, N);
  }, x.useReducer = function(m, N, C) {
    return el.H.useReducer(m, N, C);
  }, x.useRef = function(m) {
    return el.H.useRef(m);
  }, x.useState = function(m) {
    return el.H.useState(m);
  }, x.useSyncExternalStore = function(m, N, C) {
    return el.H.useSyncExternalStore(
      m,
      N,
      C
    );
  }, x.useTransition = function() {
    return el.H.useTransition();
  }, x.version = "19.3.1", x;
}
var e1;
function Uo() {
  return e1 || (e1 = 1, Oo.exports = fy()), Oo.exports;
}
var te = Uo();
const i = /* @__PURE__ */ cy(te);
var _o = { exports: {} }, on = {}, Ao = { exports: {} }, Mo = {};
var a1;
function iy() {
  return a1 || (a1 = 1, (function(z) {
    function $(_, B) {
      var G = _.length;
      _.push(B);
      l: for (; 0 < G; ) {
        var ml = G - 1 >>> 1, nl = _[ml];
        if (0 < zl(nl, B))
          _[ml] = B, _[G] = nl, G = ml;
        else break l;
      }
    }
    function j(_) {
      return _.length === 0 ? null : _[0];
    }
    function y(_) {
      if (_.length === 0) return null;
      var B = _[0], G = _.pop();
      if (G !== B) {
        _[0] = G;
        l: for (var ml = 0, nl = _.length, Ht = nl >>> 1; ml < Ht; ) {
          var ee = 2 * (ml + 1) - 1, Fe = _[ee], m = ee + 1, N = _[m];
          if (0 > zl(Fe, G))
            m < nl && 0 > zl(N, Fe) ? (_[ml] = N, _[m] = G, ml = m) : (_[ml] = Fe, _[ee] = G, ml = ee);
          else if (m < nl && 0 > zl(N, G))
            _[ml] = N, _[m] = G, ml = m;
          else break l;
        }
      }
      return B;
    }
    function zl(_, B) {
      var G = _.sortIndex - B.sortIndex;
      return G !== 0 ? G : _.id - B.id;
    }
    if (z.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var Nl = performance;
      z.unstable_now = function() {
        return Nl.now();
      };
    } else {
      var St = Date, _l = St.now();
      z.unstable_now = function() {
        return St.now() - _l;
      };
    }
    var P = [], Ul = [], Y = 1, b = null, q = 3, Hl = !1, ut = !1, Fl = !1, dl = !1, bt = typeof setTimeout == "function" ? setTimeout : null, nt = typeof clearTimeout == "function" ? clearTimeout : null, ke = typeof setImmediate < "u" ? setImmediate : null;
    function xt(_) {
      for (var B = j(Ul); B !== null; ) {
        if (B.callback === null) y(Ul);
        else if (B.startTime <= _)
          y(Ul), B.sortIndex = B.expirationTime, $(P, B);
        else break;
        B = j(Ul);
      }
    }
    function jt(_) {
      if (Fl = !1, xt(_), !ut)
        if (j(P) !== null)
          ut = !0, ct || (ct = !0, ft());
        else {
          var B = j(Ul);
          B !== null && Rl(jt, B.startTime - _);
        }
    }
    var ct = !1, K = -1, el = 5, Xt = -1;
    function Tt() {
      return dl ? !0 : !(z.unstable_now() - Xt < el);
    }
    function zt() {
      if (dl = !1, ct) {
        var _ = z.unstable_now();
        Xt = _;
        var B = !0;
        try {
          l: {
            ut = !1, Fl && (Fl = !1, nt(K), K = -1), Hl = !0;
            var G = q;
            try {
              t: {
                for (xt(_), b = j(P); b !== null && !(b.expirationTime > _ && Tt()); ) {
                  var ml = b.callback;
                  if (typeof ml == "function") {
                    b.callback = null, q = b.priorityLevel;
                    var nl = ml(
                      b.expirationTime <= _
                    );
                    if (_ = z.unstable_now(), typeof nl == "function") {
                      b.callback = nl, xt(_), B = !0;
                      break t;
                    }
                    b === j(P) && y(P), xt(_);
                  } else y(P);
                  b = j(P);
                }
                if (b !== null) B = !0;
                else {
                  var Ht = j(Ul);
                  Ht !== null && Rl(
                    jt,
                    Ht.startTime - _
                  ), B = !1;
                }
              }
              break l;
            } finally {
              b = null, q = G, Hl = !1;
            }
            B = void 0;
          }
        } finally {
          B ? ft() : ct = !1;
        }
      }
    }
    var ft;
    if (typeof ke == "function")
      ft = function() {
        ke(zt);
      };
    else if (typeof MessageChannel < "u") {
      var Se = new MessageChannel(), $e = Se.port2;
      Se.port1.onmessage = zt, ft = function() {
        $e.postMessage(null);
      };
    } else
      ft = function() {
        bt(zt, 0);
      };
    function Rl(_, B) {
      K = bt(function() {
        _(z.unstable_now());
      }, B);
    }
    z.unstable_IdlePriority = 5, z.unstable_ImmediatePriority = 1, z.unstable_LowPriority = 4, z.unstable_NormalPriority = 3, z.unstable_Profiling = null, z.unstable_UserBlockingPriority = 2, z.unstable_cancelCallback = function(_) {
      _.callback = null;
    }, z.unstable_forceFrameRate = function(_) {
      0 > _ || 125 < _ ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : el = 0 < _ ? Math.floor(1e3 / _) : 5;
    }, z.unstable_getCurrentPriorityLevel = function() {
      return q;
    }, z.unstable_next = function(_) {
      switch (q) {
        case 1:
        case 2:
        case 3:
          var B = 3;
          break;
        default:
          B = q;
      }
      var G = q;
      q = B;
      try {
        return _();
      } finally {
        q = G;
      }
    }, z.unstable_requestPaint = function() {
      dl = !0;
    }, z.unstable_runWithPriority = function(_, B) {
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
      var G = q;
      q = _;
      try {
        return B();
      } finally {
        q = G;
      }
    }, z.unstable_scheduleCallback = function(_, B, G) {
      var ml = z.unstable_now();
      switch (typeof G == "object" && G !== null ? (G = G.delay, G = typeof G == "number" && 0 < G ? ml + G : ml) : G = ml, _) {
        case 1:
          var nl = -1;
          break;
        case 2:
          nl = 250;
          break;
        case 5:
          nl = 1073741823;
          break;
        case 4:
          nl = 1e4;
          break;
        default:
          nl = 5e3;
      }
      return nl = G + nl, _ = {
        id: Y++,
        callback: B,
        priorityLevel: _,
        startTime: G,
        expirationTime: nl,
        sortIndex: -1
      }, G > ml ? (_.sortIndex = G, $(Ul, _), j(P) === null && _ === j(Ul) && (Fl ? (nt(K), K = -1) : Fl = !0, Rl(jt, G - ml))) : (_.sortIndex = nl, $(P, _), ut || Hl || (ut = !0, ct || (ct = !0, ft()))), _;
    }, z.unstable_shouldYield = Tt, z.unstable_wrapCallback = function(_) {
      var B = q;
      return function() {
        var G = q;
        q = B;
        try {
          return _.apply(this, arguments);
        } finally {
          q = G;
        }
      };
    };
  })(Mo)), Mo;
}
var u1;
function oy() {
  return u1 || (u1 = 1, Ao.exports = iy()), Ao.exports;
}
var po = { exports: {} }, Kl = {};
var n1;
function ry() {
  if (n1) return Kl;
  n1 = 1;
  var z = Uo();
  function $(Y) {
    var b = "https://react.dev/errors/" + Y;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var q = 2; q < arguments.length; q++)
        b += "&args[]=" + encodeURIComponent(arguments[q]);
    }
    return "Minified React error #" + Y + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function j() {
  }
  var y = {
    d: {
      f: j,
      r: function() {
        throw Error($(522));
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
  }, zl = /* @__PURE__ */ Symbol.for("react.portal"), Nl = /* @__PURE__ */ Symbol.for("react.recoverable"), St = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function _l(Y, b, q) {
    var Hl = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: zl,
      key: Hl == null ? null : Hl === St ? St : "" + Hl,
      children: Y,
      containerInfo: b,
      implementation: q
    };
  }
  var P = z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Ul(Y, b) {
    if (Y === "font") return "";
    if (typeof b == "string")
      return b === "use-credentials" ? b : "";
  }
  return Kl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = y, Kl.browser = function(Y) {
    return { $$typeof: Nl, _reason: Y };
  }, Kl.createPortal = function(Y, b) {
    var q = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!b || b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11)
      throw Error($(299));
    return _l(Y, b, null, q);
  }, Kl.flushSync = function(Y) {
    var b = P.T, q = y.p;
    try {
      if (P.T = null, y.p = 2, Y) return Y();
    } finally {
      P.T = b, y.p = q, y.d.f();
    }
  }, Kl.preconnect = function(Y, b) {
    typeof Y == "string" && (b ? (b = b.crossOrigin, b = typeof b == "string" ? b === "use-credentials" ? b : "" : void 0) : b = null, y.d.C(Y, b));
  }, Kl.prefetchDNS = function(Y) {
    typeof Y == "string" && y.d.D(Y);
  }, Kl.preinit = function(Y, b) {
    if (typeof Y == "string" && b && typeof b.as == "string") {
      var q = b.as, Hl = Ul(q, b.crossOrigin), ut = typeof b.integrity == "string" ? b.integrity : void 0, Fl = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
      q === "style" ? y.d.S(
        Y,
        typeof b.precedence == "string" ? b.precedence : void 0,
        {
          crossOrigin: Hl,
          integrity: ut,
          fetchPriority: Fl
        }
      ) : q === "script" && y.d.X(Y, {
        crossOrigin: Hl,
        integrity: ut,
        fetchPriority: Fl,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0
      });
    }
  }, Kl.preinitModule = function(Y, b) {
    if (typeof Y == "string")
      if (typeof b == "object" && b !== null) {
        if (b.as == null || b.as === "script") {
          var q = Ul(
            b.as,
            b.crossOrigin
          );
          y.d.M(Y, {
            crossOrigin: q,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
            nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
          });
        }
      } else b == null && y.d.M(Y);
  }, Kl.preload = function(Y, b) {
    if (typeof Y == "string" && typeof b == "object" && b !== null && typeof b.as == "string") {
      var q = b.as, Hl = Ul(q, b.crossOrigin);
      y.d.L(Y, q, {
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
  }, Kl.preloadModule = function(Y, b) {
    if (typeof Y == "string")
      if (b) {
        var q = Ul(b.as, b.crossOrigin);
        y.d.m(Y, {
          as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
          crossOrigin: q,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          nonce: typeof b.nonce == "string" ? b.nonce : void 0,
          fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
        });
      } else y.d.m(Y);
  }, Kl.requestFormReset = function(Y) {
    y.d.r(Y);
  }, Kl.unstable_batchedUpdates = function(Y, b) {
    return Y(b);
  }, Kl.useFormState = function(Y, b, q) {
    return P.H.useFormState(Y, b, q);
  }, Kl.useFormStatus = function() {
    return P.H.useHostTransitionStatus();
  }, Kl.version = "19.3.1", Kl;
}
var c1;
function my() {
  if (c1) return po.exports;
  c1 = 1;
  function z() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(z);
      } catch ($) {
        console.error($);
      }
  }
  return z(), po.exports = ry(), po.exports;
}
var f1;
function sy() {
  if (f1) return on;
  f1 = 1;
  var z = oy(), $ = Uo(), j = my();
  function y(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function zl(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function Nl(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function St(l) {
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
  function P(l) {
    if (Nl(l) !== l)
      throw Error(y(188));
  }
  function Ul(l) {
    var t = l.alternate;
    if (!t) {
      if (t = Nl(l), t === null) throw Error(y(188));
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
          if (n === e) return P(u), l;
          if (n === a) return P(u), t;
          n = n.sibling;
        }
        throw Error(y(188));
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
          if (!c) throw Error(y(189));
        }
      }
      if (e.alternate !== a) throw Error(y(190));
    }
    if (e.tag !== 3) throw Error(y(188));
    return e.stateNode.current === e ? l : t;
  }
  function Y(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = Y(l), t !== null) return t;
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
  function q(l) {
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
  function ut(l) {
    var t = [null, null], e = q(l);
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
  function dl(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(y(559));
    }
  }
  var bt = null, nt = null;
  function ke(l, t, e) {
    return l === e ? !0 : l === t ? (bt = l, !0) : !1;
  }
  function xt(l, t, e) {
    return l === e ? (nt = l, !1) : l === t ? (nt !== null && (bt = l), !0) : !1;
  }
  function jt(l) {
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
  var K = Object.assign, el = /* @__PURE__ */ Symbol.for("react.element"), Xt = /* @__PURE__ */ Symbol.for("react.transitional.element"), Tt = /* @__PURE__ */ Symbol.for("react.portal"), zt = /* @__PURE__ */ Symbol.for("react.fragment"), ft = /* @__PURE__ */ Symbol.for("react.strict_mode"), Se = /* @__PURE__ */ Symbol.for("react.profiler"), $e = /* @__PURE__ */ Symbol.for("react.consumer"), Rl = /* @__PURE__ */ Symbol.for("react.context"), _ = /* @__PURE__ */ Symbol.for("react.forward_ref"), B = /* @__PURE__ */ Symbol.for("react.suspense"), G = /* @__PURE__ */ Symbol.for("react.suspense_list"), ml = /* @__PURE__ */ Symbol.for("react.memo"), nl = /* @__PURE__ */ Symbol.for("react.lazy"), Ht = /* @__PURE__ */ Symbol.for("react.activity"), ee = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Fe = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), m = /* @__PURE__ */ Symbol.for("react.view_transition"), N = /* @__PURE__ */ Symbol.for("react.recoverable"), C = Symbol.iterator;
  function H(l) {
    return l === null || typeof l != "object" ? null : (l = C && l[C] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var I = /* @__PURE__ */ Symbol.for("react.client.reference");
  function ll(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === I ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case zt:
        return "Fragment";
      case Se:
        return "Profiler";
      case ft:
        return "StrictMode";
      case B:
        return "Suspense";
      case G:
        return "SuspenseList";
      case Ht:
        return "Activity";
      case m:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Tt:
          return "Portal";
        case Rl:
          return l.displayName || "Context";
        case $e:
          return (l._context.displayName || "Context") + ".Consumer";
        case _:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case ml:
          return t = l.displayName || null, t !== null ? t : ll(l.type) || "Memo";
        case nl:
          t = l._payload, l = l._init;
          try {
            return ll(l(t));
          } catch {
          }
      }
    return null;
  }
  var al = Array.isArray, D = $.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Z = j.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Xc = [], za = -1;
  function Qt(l) {
    return { current: l };
  }
  function Zl(l) {
    0 > za || (l.current = Xc[za], Xc[za] = null, za--);
  }
  function yl(l, t) {
    za++, Xc[za] = l.current, l.current = t;
  }
  var Vt = Qt(null), du = Qt(null), be = Qt(null), rn = Qt(null);
  function mn(l, t) {
    switch (yl(be, t), yl(du, l), yl(Vt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? rs(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = rs(t), l = ms(t, l);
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
    Zl(Vt), yl(Vt, l);
  }
  function Na() {
    Zl(Vt), Zl(du), Zl(be);
  }
  function Qc(l) {
    var t = l.memoizedState;
    t !== null && (ru._currentValue = t.memoizedState, yl(rn, l)), t = Vt.current;
    var e = ms(t, l.type);
    t !== e && (yl(du, l), yl(Vt, e));
  }
  function sn(l) {
    du.current === l && (Zl(Vt), Zl(du)), rn.current === l && (Zl(rn), ru._currentValue = ae);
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
  var Jc = Object.prototype.hasOwnProperty, wc = z.unstable_scheduleCallback, Wc = z.unstable_cancelCallback, m1 = z.unstable_shouldYield, s1 = z.unstable_requestPaint, it = z.unstable_now, v1 = z.unstable_getCurrentPriorityLevel, Ro = z.unstable_ImmediatePriority, qo = z.unstable_UserBlockingPriority, vn = z.unstable_NormalPriority, d1 = z.unstable_LowPriority, Yo = z.unstable_IdlePriority, y1 = z.log, h1 = z.unstable_setDisableYieldValue, yu = null, ot = null;
  function ze(l) {
    if (typeof y1 == "function" && h1(l), ot && typeof ot.setStrictMode == "function")
      try {
        ot.setStrictMode(yu, l);
      } catch {
      }
  }
  var rt = Math.clz32 ? Math.clz32 : S1, g1 = Math.log, E1 = Math.LN2;
  function S1(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (g1(l) / E1 | 0) | 0;
  }
  var dn = 256, yn = 262144, hn = 4194304;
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
  function gn(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, c = l.pingedLanes;
    l = l.warmLanes;
    var f = a & 134217727;
    return f !== 0 ? (a = f & ~n, a !== 0 ? u = Ie(a) : (c &= f, c !== 0 ? u = Ie(c) : e || (e = f & ~l, e !== 0 && (u = Ie(e))))) : (f = a & ~n, f !== 0 ? u = Ie(f) : c !== 0 ? u = Ie(c) : e || (e = a & ~l, e !== 0 && (u = Ie(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function hu(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Bo(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - rt(e), u = 1 << a;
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
    var l = hn;
    return hn <<= 1, (hn & 62914560) === 0 && (hn = 4194304), l;
  }
  function kc(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function gu(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function T1(l, t, e, a, u, n) {
    var c = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var f = l.entanglements, o = l.expirationTimes, d = l.hiddenUpdates;
    for (e = c & ~e; 0 < e; ) {
      var E = 31 - rt(e), T = 1 << E;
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
    var a = 31 - rt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function xo(l, t) {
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
  function Fc(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Xo() {
    var l = Z.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Ws(l.type));
  }
  function Qo(l, t) {
    var e = Z.p;
    try {
      return Z.p = l, t();
    } finally {
      Z.p = e;
    }
  }
  var ue = Math.random().toString(36).slice(2), xl = "__reactFiber$" + ue, Il = "__reactProps$" + ue, Oa = "__reactContainer$" + ue, Vo = "__reactEvents$" + ue, z1 = "__reactListeners$" + ue, N1 = "__reactHandles$" + ue, Lo = "__reactResources$" + ue, Eu = "__reactMarker$" + ue, En = "__reactLoad$" + ue;
  function Sn(l) {
    delete l[xl], delete l[Il], delete l[z1], delete l[N1];
  }
  function Pe(l) {
    var t;
    if (t = l[xl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Oa] || e[xl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = ps(l); l !== null; ) {
            if (e = l[xl]) return e;
            l = ps(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function _a(l) {
    if (l = l[xl] || l[Oa]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function Su(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(y(33));
  }
  function Aa(l) {
    var t = l[Lo];
    return t || (t = l[Lo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ql(l) {
    l[Eu] = !0;
  }
  function Ko(l) {
    l[En] = void 0;
  }
  var Jo = /* @__PURE__ */ new Set(), wo = {};
  function la(l, t) {
    Ma(l, t), Ma(l + "Capture", t);
  }
  function Ma(l, t) {
    for (wo[l] = t, l = 0; l < t.length; l++)
      Jo.add(t[l]);
  }
  var O1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Wo = {}, ko = {};
  function _1(l) {
    return Jc.call(ko, l) ? !0 : Jc.call(Wo, l) ? !1 : O1.test(l) ? ko[l] = !0 : (Wo[l] = !0, !1);
  }
  var tl = !1;
  function $o() {
    var l = tl;
    return tl = !1, l;
  }
  function bn(l, t, e) {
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
  function Fo(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function A1(l, t, e) {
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
      l._valueTracker = A1(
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
  var M1 = /[\n"\\]/g;
  function Nt(l) {
    return l.replace(
      M1,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Pc(l, t, e, a, u, n, c, f) {
    l.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.type = c : l.removeAttribute("type"), t != null ? c === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + mt(t)) : l.value !== "" + mt(t) && (l.value = "" + mt(t)) : c !== "submit" && c !== "reset" || l.removeAttribute("value"), t != null ? c === "number" && l.value == t ? lf(l, mt(l.value)) : lf(l, mt(t)) : e != null ? lf(l, mt(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.name = "" + mt(f) : l.removeAttribute("name");
  }
  function Po(l, t, e, a, u, n, c, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Ic(l);
        return;
      }
      e = e != null ? "" + mt(e) : "", t = t != null ? "" + mt(t) : e, f || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = f ? l.checked : !!a, l.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (l.name = c), Ic(l);
  }
  function lf(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function pa(l, t, e, a) {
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
  function lr(l, t, e) {
    if (t != null && (t = "" + mt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + mt(e) : "";
  }
  function tr(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(y(92));
        if (al(a)) {
          if (1 < a.length) throw Error(y(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = mt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), Ic(l);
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
  var p1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function er(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || p1.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function ar(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(y(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", tl = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (er(l, u, a), tl = !0);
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
  ]), U1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function zn(l) {
    return U1.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Lt() {
  }
  var ef = null;
  function af(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Ua = null, Ca = null;
  function ur(l) {
    var t = _a(l);
    if (t && (l = t.stateNode)) {
      var e = l[Il] || null;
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
              'input[name="' + Nt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[Il] || null;
                if (!u) throw Error(y(90));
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
          t = e.value, t != null && pa(l, !!e.multiple, t, !1);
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
      if (uf = !1, (Ua !== null || Ca !== null) && (zc(), Ua && (t = Ua, l = Ca, Ca = Ua = null, ur(t), l)))
        for (t = 0; t < l.length; t++) ur(l[t]);
    }
  }
  function bu(l, t) {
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
        y(231, t, typeof e)
      );
    return e;
  }
  var ce = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), nf = !1;
  if (ce)
    try {
      var Tu = {};
      Object.defineProperty(Tu, "passive", {
        get: function() {
          nf = !0;
        }
      }), window.addEventListener("test", Tu, Tu), window.removeEventListener("test", Tu, Tu);
    } catch {
      nf = !1;
    }
  var Ne = null, cf = null, Nn = null;
  function cr() {
    if (Nn) return Nn;
    var l, t = cf, e = t.length, a, u = "value" in Ne ? Ne.value : Ne.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var c = e - l;
    for (a = 1; a <= c && t[e - a] === u[n - a]; a++) ;
    return Nn = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function On(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function _n() {
    return !0;
  }
  function fr() {
    return !1;
  }
  function wl(l) {
    function t(e, a, u, n, c) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = c, this.currentTarget = null;
      for (var f in l)
        l.hasOwnProperty(f) && (e = l[f], this[f] = e ? e(n) : n[f]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? _n : fr, this.isPropagationStopped = fr, this;
    }
    return K(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = _n);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = _n);
      },
      persist: function() {
      },
      isPersistent: _n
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
  }, An = wl(Oe), zu = K({}, Oe, { view: 0, detail: 0 }), C1 = wl(zu), ff, of, Nu, Mn = K({}, zu, {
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
      return "movementX" in l ? l.movementX : (l !== Nu && (Nu && l.type === "mousemove" ? (ff = l.screenX - Nu.screenX, of = l.screenY - Nu.screenY) : of = ff = 0, Nu = l), ff);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : of;
    }
  }), ir = wl(Mn), H1 = K({}, Mn, { dataTransfer: 0 }), R1 = wl(H1), q1 = K({}, zu, { relatedTarget: 0 }), rf = wl(q1), Y1 = K({}, Oe, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), B1 = wl(Y1), G1 = K({}, Oe, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Z1 = wl(G1), x1 = K({}, Oe, { data: 0 }), or = wl(x1), j1 = {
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
  var L1 = K({}, zu, {
    key: function(l) {
      if (l.key) {
        var t = j1[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = On(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? X1[l.keyCode] || "Unidentified" : "";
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
      return l.type === "keypress" ? On(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? On(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), K1 = wl(L1), J1 = K({}, Mn, {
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
  }), rr = wl(J1), w1 = K({}, Oe, { submitter: 0 }), W1 = wl(w1), k1 = K({}, zu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: mf
  }), $1 = wl(k1), F1 = K({}, Oe, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), I1 = wl(F1), P1 = K({}, Mn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), lv = wl(P1), tv = K({}, Oe, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ev = wl(tv), av = [9, 13, 27, 32], sf = ce && "CompositionEvent" in window, Ou = null;
  ce && "documentMode" in document && (Ou = document.documentMode);
  var uv = ce && "TextEvent" in window && !Ou, mr = ce && (!sf || Ou && 8 < Ou && 11 >= Ou), sr = " ", vr = !1;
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
  function yr(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Ha = !1;
  function nv(l, t) {
    switch (l) {
      case "compositionend":
        return yr(t);
      case "keypress":
        return t.which !== 32 ? null : (vr = !0, sr);
      case "textInput":
        return l = t.data, l === sr && vr ? null : l;
      default:
        return null;
    }
  }
  function cv(l, t) {
    if (Ha)
      return l === "compositionend" || !sf && dr(l, t) ? (l = cr(), Nn = cf = Ne = null, Ha = !1, l) : null;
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
  function hr(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!fv[l.type] : t === "textarea";
  }
  function gr(l, t, e, a) {
    Ua ? Ca ? Ca.push(a) : Ca = [a] : Ua = a, t = pc(t, "onChange"), 0 < t.length && (e = new An(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var _u = null, Au = null;
  function iv(l) {
    us(l, 0);
  }
  function pn(l) {
    var t = Su(l);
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
    _u && (_u.detachEvent("onpropertychange", zr), Au = _u = null);
  }
  function zr(l) {
    if (l.propertyName === "value" && pn(Au)) {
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
    l === "focusin" ? (Tr(), _u = t, Au = e, _u.attachEvent("onpropertychange", zr)) : l === "focusout" && Tr();
  }
  function rv(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return pn(Au);
  }
  function mv(l, t) {
    if (l === "click") return pn(t);
  }
  function sv(l, t) {
    if (l === "input" || l === "change")
      return pn(t);
  }
  function vv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var st = typeof Object.is == "function" ? Object.is : vv;
  function Mu(l, t) {
    if (st(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Jc.call(t, u) || !st(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function yf(l) {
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
  function Ar(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = yf(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = yf(l.document);
    }
    return t;
  }
  function hf(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var dv = ce && "documentMode" in document && 11 >= document.documentMode, Ra = null, gf = null, pu = null, Ef = !1;
  function Mr(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    Ef || Ra == null || Ra !== yf(a) || (a = Ra, "selectionStart" in a && hf(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), pu && Mu(pu, a) || (pu = a, a = pc(gf, "onSelect"), 0 < a.length && (t = new An(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = Ra)));
  }
  function ta(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var qa = {
    animationend: ta("Animation", "AnimationEnd"),
    animationiteration: ta("Animation", "AnimationIteration"),
    animationstart: ta("Animation", "AnimationStart"),
    transitionrun: ta("Transition", "TransitionRun"),
    transitionstart: ta("Transition", "TransitionStart"),
    transitioncancel: ta("Transition", "TransitionCancel"),
    transitionend: ta("Transition", "TransitionEnd")
  }, Sf = {}, pr = {};
  ce && (pr = document.createElement("div").style, "AnimationEvent" in window || (delete qa.animationend.animation, delete qa.animationiteration.animation, delete qa.animationstart.animation), "TransitionEvent" in window || delete qa.transitionend.transition);
  function ea(l) {
    if (Sf[l]) return Sf[l];
    if (!qa[l]) return l;
    var t = qa[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in pr)
        return Sf[l] = t[e];
    return l;
  }
  var Dr = ea("animationend"), Ur = ea("animationiteration"), Cr = ea("animationstart"), yv = ea("transitionrun"), hv = ea("transitionstart"), gv = ea("transitioncancel"), Hr = ea("transitionend"), Rr = /* @__PURE__ */ new Map(), bf = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  bf.push("scrollEnd");
  function Rt(l, t) {
    Rr.set(l, t), la(t, [l]);
  }
  var Ev = 0;
  function fe(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Gt.identifierPrefix;
    var e = Ev++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function qr(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = lu;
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
  }, Ot = [], Ya = 0, Tf = 0;
  function Un() {
    for (var l = Ya, t = Tf = Ya = 0; t < l; ) {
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
      n !== 0 && Yr(e, u, n);
    }
  }
  function Cn(l, t, e, a) {
    Ot[Ya++] = l, Ot[Ya++] = t, Ot[Ya++] = e, Ot[Ya++] = a, Tf |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function zf(l, t, e, a) {
    return Cn(l, t, e, a), Hn(l);
  }
  function aa(l, t) {
    return Cn(l, null, null, t), Hn(l);
  }
  function Yr(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - rt(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Hn(l) {
    if (50 < $u)
      throw $u = 0, Tc = null, Error(y(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ba = {};
  function Sv(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Pl(l, t, e, a) {
    return new Sv(l, t, e, a);
  }
  function Nf(l) {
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
  function Br(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Rn(l, t, e, a, u, n) {
    var c = 0;
    if (a = l, typeof a == "function") Nf(a) && (c = 1);
    else if (typeof a == "string")
      c = wd(
        l,
        e,
        Vt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Ht:
          return l = Pl(31, e, t, u), l.elementType = Ht, l.lanes = n, l;
        case zt:
          return ua(e.children, u, n, t);
        case ft:
          c = 8, u |= 24;
          break;
        case Se:
          return l = Pl(12, e, t, u | 2), l.elementType = Se, l.lanes = n, l;
        case B:
          return l = Pl(13, e, t, u), l.elementType = B, l.lanes = n, l;
        case G:
          return l = Pl(19, e, t, u), l.elementType = G, l.lanes = n, l;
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
              case Rl:
                c = 10;
                break l;
              case $e:
                c = 9;
                break l;
              case _:
                c = 11;
                break l;
              case ml:
                c = 14;
                break l;
              case nl:
                c = 16, a = null;
                break l;
            }
          c = 29, e = Error(
            y(130, l === null ? "null" : typeof l, "")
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
  function Gr(l) {
    var t = Pl(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function _f(l, t, e) {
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
  var Zr = /* @__PURE__ */ new WeakMap();
  function _t(l, t) {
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
  var Ga = [], Za = 0, qn = null, Du = 0, At = [], Mt = 0, _e = null, Kt = 1, Jt = "";
  function re(l, t) {
    Ga[Za++] = Du, Ga[Za++] = qn, qn = l, Du = t;
  }
  function xr(l, t, e) {
    At[Mt++] = Kt, At[Mt++] = Jt, At[Mt++] = _e, _e = l;
    var a = Kt;
    l = Jt;
    var u = 32 - rt(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - rt(t) + u;
    if (30 < n) {
      var c = u - u % 5;
      n = (a & (1 << c) - 1).toString(32), a >>= c, u -= c, Kt = 1 << 32 - rt(t) + u | e << u | a, Jt = n + l;
    } else
      Kt = 1 << n | e << u | a, Jt = l;
  }
  function Yn(l) {
    l.return !== null && (re(l, 1), xr(l, 1, 0));
  }
  function Af(l) {
    for (; l === qn; )
      qn = Ga[--Za], Ga[Za] = null, Du = Ga[--Za], Ga[Za] = null;
    for (; l === _e; )
      _e = At[--Mt], At[Mt] = null, Jt = At[--Mt], At[Mt] = null, Kt = At[--Mt], At[Mt] = null;
  }
  function jr(l, t) {
    At[Mt++] = Kt, At[Mt++] = Jt, At[Mt++] = _e, Kt = t.id, Jt = t.overflow, _e = l;
  }
  var Yl = null, hl = null, L = !1, Ae = null, pt = !1, Mf = Error(y(519));
  function Me(l) {
    var t = Error(
      y(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Uu(_t(t, l)), Mf;
  }
  function Xr(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[xl] = l, t[Il] = a, e) {
      case "dialog":
        w("cancel", t), w("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        w("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Iu.length; e++)
          w(Iu[e], t);
        break;
      case "source":
        w("error", t);
        break;
      case "img":
      case "image":
      case "link":
        w("error", t), w("load", t);
        break;
      case "details":
        w("toggle", t);
        break;
      case "input":
        w("invalid", t), Po(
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
        w("invalid", t);
        break;
      case "textarea":
        w("invalid", t), tr(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || is(t.textContent, e) ? (a.popover != null && (w("beforetoggle", t), w("toggle", t)), a.onScroll != null && w("scroll", t), a.onScrollEnd != null && w("scrollend", t), a.onClick != null && (t.onclick = Lt), t = !0) : t = !1, t || Me(l, !0);
  }
  function Bn(l) {
    for (Yl = l.return; Yl; )
      switch (Yl.tag) {
        case 5:
        case 31:
        case 13:
          pt = !1;
          return;
        case 27:
        case 3:
          pt = !0;
          return;
        default:
          Yl = Yl.return;
      }
  }
  function xa(l) {
    if (l !== Yl) return !1;
    if (!L) return Bn(l), L = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || ao(l.type, l.memoizedProps)), e = !e), e && hl && Me(l), Bn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(y(317));
      hl = Ms(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(y(317));
      hl = Ms(l);
    } else
      t === 27 ? (t = hl, Ve(l.type) ? (l = so, so = null, hl = l) : hl = t) : hl = Yl ? Ut(l.stateNode.nextSibling) : null;
    return !0;
  }
  function na() {
    hl = Yl = null, L = !1;
  }
  function pf() {
    var l = Ae;
    return l !== null && (et === null ? et = l : et.push.apply(
      et,
      l
    ), Ae = null), l;
  }
  function Uu(l) {
    Ae === null ? Ae = [l] : Ae.push(l);
  }
  var Df = Qt(null), ca = null, me = null;
  function pe(l, t, e) {
    yl(Df, t._currentValue), t._currentValue = e;
  }
  function se(l) {
    l._currentValue = Df.current, Zl(Df);
  }
  function Gn(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Uf(l, t, e, a) {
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
              n.lanes |= e, f = n.alternate, f !== null && (f.lanes |= e), Gn(
                n.return,
                e,
                l
              ), a || (c = null);
              break l;
            }
          n = f.next;
        }
      } else if (u.tag === 18) {
        if (c = u.return, c === null) throw Error(y(341));
        c.lanes |= e, n = c.alternate, n !== null && (n.lanes |= e), Gn(c, e, l), c = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, c = u.alternate, c !== null && (c.lanes |= e), Gn(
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
        if (c === null) throw Error(y(387));
        if (c = c.memoizedProps, c !== null) {
          var f = u.type;
          st(u.pendingProps.value, c.value) || (l !== null ? l.push(f) : l = [f]);
        }
      } else if (u === rn.current) {
        if (c = u.alternate, c === null) throw Error(y(387));
        c.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(ru) : l = [ru]);
      }
      u = u.return;
    }
    return l !== null && Uf(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function Zn(l) {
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
  function jl(l) {
    return Qr(ca, l);
  }
  function xn(l, t) {
    return ca === null && ia(l), Qr(l, t);
  }
  function Qr(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, me === null) {
      if (l === null) throw Error(y(308));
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
  }, Tv = z.unstable_scheduleCallback, zv = z.unstable_NormalPriority, Al = {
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
  function Cu(l) {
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
  var Hu = null;
  function Nv(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Ru = null, Hf = 0, oa = 0, ja = null;
  function Ov(l, t) {
    if (Ru === null) {
      var e = Ru = [];
      Hf = 0, oa = Wi(), ja = {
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
    if (--Hf === 0 && (Hu = null, Ru !== null)) {
      ja !== null && (ja.status = "fulfilled");
      var l = Ru;
      Ru = null, oa = 0, ja = null;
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
    if (Gm = it(), typeof t == "object" && t !== null && typeof t.then == "function" && Ov(l, t), Hu !== null)
      for (var e = uu; e !== null; )
        Vr(e, Hu), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = uu; a !== null; )
        Vr(a, e), a = a.next;
      if (oa !== 0) {
        a = Hu, a === null && (a = Hu = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    Kr !== null && Kr(l, t);
  };
  var ra = Qt(null);
  function Rf() {
    var l = ra.current;
    return l !== null ? l : sl.pooledCache;
  }
  function jn(l, t) {
    t === null ? yl(ra, ra.current) : yl(ra, t.pool);
  }
  function Jr() {
    var l = Rf();
    return l === null ? null : { parent: Al._currentValue, pool: l };
  }
  var Xa = Error(y(460)), qf = Error(y(474)), Xn = Error(y(542)), Qn = { then: function() {
  } };
  function wr(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Wr(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Lt, Lt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, $r(l), l === void 0 && !("reason" in t) ? Error(y(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Lt, Lt);
        else {
          if (l = sl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(y(482));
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
        throw sa = t, Xa;
    }
  }
  function ma(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (sa = e, Xa) : e;
    }
  }
  var sa = null;
  function kr() {
    if (sa === null) throw Error(y(459));
    var l = sa;
    return sa = null, l;
  }
  function $r(l) {
    if (l === Xa || l === Xn)
      throw Error(y(483));
  }
  var Qa = null, qu = 0;
  function Vn(l) {
    var t = qu;
    return qu += 1, Qa === null && (Qa = []), Wr(Qa, l, t);
  }
  function De(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Ln(l, t) {
    throw t.$$typeof === el ? Error(y(525)) : (l = Object.prototype.toString.call(t), Error(
      y(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function Fr(l) {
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
    function f(v, r, h, S) {
      return r === null || r.tag !== 6 ? (r = Of(h, v.mode, S), r.return = v, r) : (r = u(r, h), r.return = v, r);
    }
    function o(v, r, h, S) {
      var A = h.type;
      return A === zt ? (v = E(
        v,
        r,
        h.props.children,
        S,
        h.key
      ), De(v, h), v) : r !== null && (r.elementType === A || typeof A == "object" && A !== null && A.$$typeof === nl && ma(A) === r.type) ? (r = u(r, h.props), De(r, h), r.return = v, r) : (r = Rn(
        h.type,
        h.key,
        h.props,
        null,
        v.mode,
        S
      ), De(r, h), r.return = v, r);
    }
    function d(v, r, h, S) {
      return r === null || r.tag !== 4 || r.stateNode.containerInfo !== h.containerInfo || r.stateNode.implementation !== h.implementation ? (r = _f(h, v.mode, S), r.return = v, r) : (r = u(r, h.children || []), r.return = v, r);
    }
    function E(v, r, h, S, A) {
      return r === null || r.tag !== 7 ? (r = ua(
        h,
        v.mode,
        S,
        A
      ), r.return = v, r) : (r = u(r, h), r.return = v, r);
    }
    function T(v, r, h) {
      if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint")
        return r = Of(
          "" + r,
          v.mode,
          h
        ), r.return = v, r;
      if (typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case Xt:
            return h = Rn(
              r.type,
              r.key,
              r.props,
              null,
              v.mode,
              h
            ), De(h, r), h.return = v, h;
          case Tt:
            return r = _f(
              r,
              v.mode,
              h
            ), r.return = v, r;
          case nl:
            return r = ma(r), T(v, r, h);
        }
        if (al(r) || H(r))
          return r = ua(
            r,
            v.mode,
            h,
            null
          ), r.return = v, r;
        if (typeof r.then == "function")
          return T(v, Vn(r), h);
        if (r.$$typeof === Rl)
          return T(
            v,
            xn(v, r),
            h
          );
        Ln(v, r);
      }
      return null;
    }
    function s(v, r, h, S) {
      var A = r !== null ? r.key : null;
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return A !== null ? null : f(v, r, "" + h, S);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Xt:
            return h.key === A ? o(v, r, h, S) : null;
          case Tt:
            return h.key === A ? d(v, r, h, S) : null;
          case nl:
            return h = ma(h), s(v, r, h, S);
        }
        if (al(h) || H(h))
          return A !== null ? null : E(v, r, h, S, null);
        if (typeof h.then == "function")
          return s(
            v,
            r,
            Vn(h),
            S
          );
        if (h.$$typeof === Rl)
          return s(
            v,
            r,
            xn(v, h),
            S
          );
        Ln(v, h);
      }
      return null;
    }
    function g(v, r, h, S, A) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return v = v.get(h) || null, f(r, v, "" + S, A);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Xt:
            return v = v.get(
              S.key === null ? h : S.key
            ) || null, o(r, v, S, A);
          case Tt:
            return v = v.get(
              S.key === null ? h : S.key
            ) || null, d(r, v, S, A);
          case nl:
            return S = ma(S), g(
              v,
              r,
              h,
              S,
              A
            );
        }
        if (al(S) || H(S))
          return v = v.get(h) || null, E(r, v, S, A, null);
        if (typeof S.then == "function")
          return g(
            v,
            r,
            h,
            Vn(S),
            A
          );
        if (S.$$typeof === Rl)
          return g(
            v,
            r,
            h,
            xn(r, S),
            A
          );
        Ln(r, S);
      }
      return null;
    }
    function O(v, r, h, S) {
      for (var A = null, k = null, U = r, R = r = 0, Dl = null; U !== null && R < h.length; R++) {
        U.index > R ? (Dl = U, U = null) : Dl = U.sibling;
        var F = s(
          v,
          U,
          h[R],
          S
        );
        if (F === null) {
          U === null && (U = Dl);
          break;
        }
        l && U && F.alternate === null && t(v, U), r = n(F, r, R), k === null ? A = F : k.sibling = F, k = F, U = Dl;
      }
      if (R === h.length)
        return e(v, U), L && re(v, R), A;
      if (U === null) {
        for (; R < h.length; R++)
          U = T(v, h[R], S), U !== null && (r = n(
            U,
            r,
            R
          ), k === null ? A = U : k.sibling = U, k = U);
        return L && re(v, R), A;
      }
      for (U = a(U); R < h.length; R++)
        Dl = g(
          U,
          v,
          R,
          h[R],
          S
        ), Dl !== null && (l && (F = Dl.alternate, F !== null && U.delete(F.key === null ? R : F.key)), r = n(
          Dl,
          r,
          R
        ), k === null ? A = Dl : k.sibling = Dl, k = Dl);
      return l && U.forEach(function(We) {
        return t(v, We);
      }), L && re(v, R), A;
    }
    function M(v, r, h, S) {
      if (h == null) throw Error(y(151));
      for (var A = null, k = null, U = r, R = r = 0, Dl = null, F = h.next(); U !== null && !F.done; R++, F = h.next()) {
        U.index > R ? (Dl = U, U = null) : Dl = U.sibling;
        var We = s(v, U, F.value, S);
        if (We === null) {
          U === null && (U = Dl);
          break;
        }
        l && U && We.alternate === null && t(v, U), r = n(We, r, R), k === null ? A = We : k.sibling = We, k = We, U = Dl;
      }
      if (F.done)
        return e(v, U), L && re(v, R), A;
      if (U === null) {
        for (; !F.done; R++, F = h.next())
          F = T(v, F.value, S), F !== null && (r = n(F, r, R), k === null ? A = F : k.sibling = F, k = F);
        return L && re(v, R), A;
      }
      for (U = a(U); !F.done; R++, F = h.next())
        F = g(U, v, R, F.value, S), F !== null && (l && (Dl = F.alternate, Dl !== null && U.delete(
          Dl.key === null ? R : Dl.key
        )), r = n(F, r, R), k === null ? A = F : k.sibling = F, k = F);
      return l && U.forEach(function(ny) {
        return t(v, ny);
      }), L && re(v, R), A;
    }
    function V(v, r, h, S) {
      if (typeof h == "object" && h !== null && h.type === zt && h.key === null && h.props.ref === void 0 && (h = h.props.children), typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Xt:
            l: {
              for (var A = h.key; r !== null; ) {
                if (r.key === A) {
                  if (A = h.type, A === zt) {
                    if (r.tag === 7) {
                      e(
                        v,
                        r.sibling
                      ), S = u(
                        r,
                        h.props.children
                      ), De(S, h), S.return = v, v = S;
                      break l;
                    }
                  } else if (r.elementType === A || typeof A == "object" && A !== null && A.$$typeof === nl && ma(A) === r.type) {
                    e(
                      v,
                      r.sibling
                    ), S = u(r, h.props), De(S, h), S.return = v, v = S;
                    break l;
                  }
                  e(v, r);
                  break;
                } else t(v, r);
                r = r.sibling;
              }
              h.type === zt ? (S = ua(
                h.props.children,
                v.mode,
                S,
                h.key
              ), De(S, h), S.return = v, v = S) : (S = Rn(
                h.type,
                h.key,
                h.props,
                null,
                v.mode,
                S
              ), De(S, h), S.return = v, v = S);
            }
            return c(v);
          case Tt:
            l: {
              for (A = h.key; r !== null; ) {
                if (r.key === A)
                  if (r.tag === 4 && r.stateNode.containerInfo === h.containerInfo && r.stateNode.implementation === h.implementation) {
                    e(
                      v,
                      r.sibling
                    ), S = u(r, h.children || []), S.return = v, v = S;
                    break l;
                  } else {
                    e(v, r);
                    break;
                  }
                else t(v, r);
                r = r.sibling;
              }
              S = _f(h, v.mode, S), S.return = v, v = S;
            }
            return c(v);
          case nl:
            return h = ma(h), V(
              v,
              r,
              h,
              S
            );
        }
        if (al(h))
          return O(
            v,
            r,
            h,
            S
          );
        if (H(h)) {
          if (A = H(h), typeof A != "function") throw Error(y(150));
          return h = A.call(h), M(
            v,
            r,
            h,
            S
          );
        }
        if (typeof h.then == "function")
          return V(
            v,
            r,
            Vn(h),
            S
          );
        if (h.$$typeof === Rl)
          return V(
            v,
            r,
            xn(v, h),
            S
          );
        Ln(v, h);
      }
      return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, r !== null && r.tag === 6 ? (e(v, r.sibling), S = u(r, h), S.return = v, v = S) : (e(v, r), S = Of(h, v.mode, S), S.return = v, v = S), c(v)) : e(v, r);
    }
    return function(v, r, h, S) {
      try {
        qu = 0;
        var A = V(
          v,
          r,
          h,
          S
        );
        return Qa = null, A;
      } catch (U) {
        if (U === Xa || U === Xn) throw U;
        var k = Pl(29, U, null, v.mode);
        return k.lanes = S, k.return = v, k;
      }
    };
  }
  var va = Fr(!0), Ir = Fr(!1), Ue = !1;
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
    if (a = a.shared, (ul & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Hn(l), Yr(l, null, e), t;
    }
    return Cn(l, a, t, e), Hn(l);
  }
  function Yu(l, t, e) {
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
  function Bu() {
    if (Zf) {
      var l = ja;
      if (l !== null) throw l;
    }
  }
  function Gu(l, t, e, a) {
    Zf = !1;
    var u = l.updateQueue;
    Ue = !1;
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
          s !== 0 && s === oa && (Zf = !0), E !== null && (E = E.next = {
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
                T = K({}, T, s);
                break l;
              case 2:
                Ue = !0;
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
      throw Error(y(191, l));
    l.call(t);
  }
  function l0(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        Pr(e[l], t);
  }
  var Re = Qt(null), Kn = Qt(0);
  function t0(l, t) {
    l = ge, yl(Kn, l), yl(Re, t), ge = l | t.baseLanes;
  }
  function xf() {
    yl(Kn, ge), yl(Re, Re.current);
  }
  function jf() {
    ge = Kn.current, Zl(Re), Zl(Kn);
  }
  var Xl = Qt(null), Jl = null;
  function qe(l) {
    var t = l.alternate;
    yl(Ql, Ql.current & 1), yl(Xl, l), Jl === null && (t === null || Re.current !== null || t.memoizedState !== null) && (Jl = l);
  }
  function Xf(l) {
    yl(Ql, Ql.current), yl(Xl, l), Jl === null && (Jl = l);
  }
  function e0(l) {
    l.tag === 22 ? (yl(Ql, Ql.current), yl(Xl, l), Jl === null && (Jl = l)) : Ye();
  }
  function Ye() {
    yl(Ql, Ql.current), yl(Xl, Xl.current);
  }
  function vt(l) {
    Zl(Xl), Jl === l && (Jl = null), Zl(Ql);
  }
  var Ql = Qt(0);
  function Zu(l, t) {
    yl(Xl, Xl.current), yl(Ql, t);
  }
  function Qf(l) {
    Zl(Ql), Zl(Xl), Jl === l && (Jl = null);
  }
  function Jn(l) {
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
  var ve = 0, Q = null, rl = null, Ml = null, wn = !1, Va = !1, da = !1, Wn = 0, xu = 0, La = null, Av = 0;
  function bl() {
    throw Error(y(321));
  }
  function Vf(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!st(l[e], t[e])) return !1;
    return !0;
  }
  function Lf(l, t, e, a, u, n) {
    return ve = n, Q = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = l === null || l.memoizedState === null ? x0 : j0, da = !1, n = e(a, u), da = !1, Va && (n = u0(
      t,
      e,
      a,
      u
    )), a0(l), n;
  }
  function a0(l) {
    D.H = tc;
    var t = rl !== null && rl.next !== null;
    if (ve = 0, Ml = rl = Q = null, wn = !1, xu = 0, La = null, t) throw Error(y(300));
    l === null || pl || (l = l.dependencies, l !== null && Zn(l) && (pl = !0));
  }
  function u0(l, t, e, a) {
    Q = l;
    var u = 0;
    do {
      if (Va && (La = null), xu = 0, Va = !1, 25 <= u) throw Error(y(301));
      if (u += 1, Ml = rl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      D.H = qv, n = t(e, a);
    } while (Va);
    return n;
  }
  function Mv() {
    var l = D.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? ju(t) : t, l = l.useState()[0], (rl !== null ? rl.memoizedState : null) !== l && (Q.flags |= 1024), t;
  }
  function Kf() {
    var l = Wn !== 0;
    return Wn = 0, l;
  }
  function Jf(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function wf(l) {
    if (wn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      wn = !1;
    }
    ve = 0, Ml = rl = Q = null, Va = !1, xu = Wn = 0, La = null;
  }
  function Wl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ml === null ? Q.memoizedState = Ml = l : Ml = Ml.next = l, Ml;
  }
  function Ol() {
    if (rl === null) {
      var l = Q.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = rl.next;
    var t = Ml === null ? Q.memoizedState : Ml.next;
    if (t !== null)
      Ml = t, rl = l;
    else {
      if (l === null)
        throw Q.alternate === null ? Error(y(467)) : Error(y(310));
      rl = l, l = {
        memoizedState: rl.memoizedState,
        baseState: rl.baseState,
        baseQueue: rl.baseQueue,
        queue: rl.queue,
        next: null
      }, Ml === null ? Q.memoizedState = Ml = l : Ml = Ml.next = l;
    }
    return Ml;
  }
  function kn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ju(l) {
    var t = xu;
    return xu += 1, La === null && (La = []), l = Wr(La, l, t), t = Q, (Ml === null ? t.memoizedState : Ml.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? x0 : j0), l;
  }
  function $n(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return ju(l);
      if (l.$$typeof === N) return;
      if (l.$$typeof === Rl) return jl(l);
    }
    throw Error(y(438, String(l)));
  }
  function Wf(l) {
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
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = kn(), Q.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = Fe;
    return t.index++, e;
  }
  function de(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Fn(l) {
    var t = Ol();
    return kf(t, rl, l);
  }
  function kf(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(y(311));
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
            }), T === oa && (E = !0);
          else if ((ve & s) === s) {
            d = d.next, s === oa && (E = !0);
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
          T = d.action, da && e(n, T), n = d.hasEagerState ? d.eagerState : e(n, T);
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
      if (o === null ? c = n : o.next = f, !st(n, l.memoizedState) && (pl = !0, E && (e = ja, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = c, l.baseQueue = o, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function $f(l) {
    var t = Ol(), e = t.queue;
    if (e === null) throw Error(y(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var c = u = u.next;
      do
        n = l(n, c.action), c = c.next;
      while (c !== u);
      st(n, t.memoizedState) || (pl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function n0(l, t, e) {
    var a = Q, u = Ol(), n = L;
    if (n) {
      if (e === void 0) throw Error(y(407));
      e = e();
    } else e = t();
    var c = !st(
      (rl || u).memoizedState,
      e
    );
    if (c && (u.memoizedState = e, pl = !0), u = u.queue, Pf(i0.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || c || Ml !== null && (Ml.memoizedState.tag & 1) !== 0, Ka(
      l ? 9 : 8,
      { destroy: void 0 },
      f0.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, sl === null) throw Error(y(349));
      n || (ve & 127) !== 0 || c0(a, t, e);
    }
    return e;
  }
  function c0(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = Q.updateQueue, t === null ? (t = kn(), Q.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function f0(l, t, e, a) {
    t.value = e, t.getSnapshot = a, o0(t) && r0(l);
  }
  function i0(l, t, e) {
    return e(function() {
      o0(t) && r0(l);
    });
  }
  function o0(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !st(l, e);
    } catch {
      return !0;
    }
  }
  function r0(l) {
    var t = aa(l, 2);
    t !== null && at(t, l, 2);
  }
  function Ff(l) {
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
  function m0(l, t, e, a) {
    return l.baseState = e, kf(
      l,
      rl,
      typeof a == "function" ? a : de
    );
  }
  function pv(l, t, e, a, u) {
    if (lc(l)) throw Error(y(485));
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
      D.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, s0(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function s0(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = D.T, c = {};
      c.types = n !== null ? n.types : null, D.T = c;
      try {
        var f = e(u, a), o = D.S;
        o !== null && o(c, f), v0(l, t, f);
      } catch (d) {
        If(l, t, d);
      } finally {
        n !== null && c.types !== null && (n.types = c.types), D.T = n;
      }
    } else
      try {
        n = e(u, a), v0(l, t, n);
      } catch (d) {
        If(l, t, d);
      }
  }
  function v0(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        d0(l, t, a);
      },
      function(a) {
        return If(l, t, a);
      }
    ) : d0(l, t, e);
  }
  function d0(l, t, e) {
    t.status = "fulfilled", t.value = e, y0(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, s0(l, e)));
  }
  function If(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, y0(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function y0(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function h0(l, t) {
    return t;
  }
  function g0(l, t) {
    if (L) {
      var e = sl.formState;
      if (e !== null) {
        l: {
          var a = Q;
          if (L) {
            if (hl) {
              t: {
                for (var u = hl, n = pt; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = Ut(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                hl = Ut(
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
      lastRenderedReducer: h0,
      lastRenderedState: t
    }, e.queue = a, e = B0.bind(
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
    }, a.queue = u, e = pv.bind(
      null,
      Q,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function E0(l) {
    var t = Ol();
    return S0(t, rl, l);
  }
  function S0(l, t, e) {
    if (t = kf(
      l,
      t,
      h0
    )[0], l = Fn(de)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = ju(t);
      } catch (c) {
        throw c === Xa ? Xn : c;
      }
    else a = t;
    t = Ol();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (Q.flags |= 2048, Ka(
      9,
      { destroy: void 0 },
      Dv.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function Dv(l, t) {
    l.action = t;
  }
  function b0(l) {
    var t = Ol(), e = rl;
    if (e !== null)
      return S0(t, e, l);
    Ol(), t = t.memoizedState, e = Ol();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function Ka(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = Q.updateQueue, t === null && (t = kn(), Q.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function T0() {
    return Ol().memoizedState;
  }
  function In(l, t, e, a) {
    var u = Wl();
    Q.flags |= l, u.memoizedState = Ka(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function Pn(l, t, e, a) {
    var u = Ol();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    rl !== null && a !== null && Vf(a, rl.memoizedState.deps) ? u.memoizedState = Ka(t, n, e, a) : (Q.flags |= l, u.memoizedState = Ka(
      1 | t,
      n,
      e,
      a
    ));
  }
  function z0(l, t) {
    In(8390656, 8, l, t);
  }
  function Pf(l, t) {
    Pn(2048, 8, l, t);
  }
  function Uv(l) {
    Q.flags |= 4;
    var t = Q.updateQueue;
    if (t === null)
      t = kn(), Q.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function N0(l) {
    var t = Ol().memoizedState;
    return Uv({ ref: t, nextImpl: l }), function() {
      if ((ul & 2) !== 0) throw Error(y(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function O0(l, t) {
    return Pn(4, 2, l, t);
  }
  function _0(l, t) {
    return Pn(4, 4, l, t);
  }
  function A0(l, t) {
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
  function M0(l, t, e) {
    e = e != null ? e.concat([l]) : null, Pn(4, 4, A0.bind(null, t, l), e);
  }
  function li() {
  }
  function p0(l, t) {
    var e = Ol();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Vf(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function D0(l, t) {
    var e = Ol();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Vf(t, a[1]))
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
  function ti(l, t, e) {
    return e === void 0 || (ve & 1073741824) !== 0 && (W & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = xm(), Q.lanes |= l, xe |= l, e);
  }
  function U0(l, t, e, a) {
    return st(e, t) ? e : Re.current !== null ? (l = ti(l, e, a), st(l, t) || (pl = !0), l) : (ve & 106) === 0 || (ve & 1073741824) !== 0 && (W & 261930) === 0 ? (pl = !0, l.memoizedState = e) : (l = xm(), Q.lanes |= l, xe |= l, t);
  }
  function C0(l, t, e, a, u) {
    var n = Z.p;
    Z.p = n !== 0 && 8 > n ? n : 8;
    var c = D.T, f = {};
    f.types = c !== null ? c.types : null, D.T = f, ui(l, !1, t, e);
    try {
      var o = u(), d = D.S;
      if (d !== null && d(f, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var E = _v(
          o,
          a
        );
        Xu(
          l,
          t,
          E,
          gt(l)
        );
      } else
        Xu(
          l,
          t,
          a,
          gt(l)
        );
    } catch (T) {
      Xu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: T },
        gt()
      );
    } finally {
      Z.p = n, c !== null && f.types !== null && (c.types = f.types), D.T = c;
    }
  }
  function Cv() {
  }
  function ei(l, t, e, a) {
    if (l.tag !== 5) throw Error(y(476));
    var u = H0(l).queue;
    C0(
      l,
      u,
      t,
      ae,
      e === null ? Cv : function() {
        return R0(l), e(a);
      }
    );
  }
  function H0(l) {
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
  function R0(l) {
    var t = H0(l);
    t.next === null && (t = l.alternate.memoizedState), Xu(
      l,
      t.next.queue,
      {},
      gt()
    );
  }
  function ai() {
    return jl(ru);
  }
  function q0() {
    return Ol().memoizedState;
  }
  function Y0() {
    return Ol().memoizedState;
  }
  function Hv(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = gt();
          l = Ce(e);
          var a = He(t, l, e);
          a !== null && (at(a, t, e), Yu(a, t, e)), t = { cache: Cf() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Rv(l, t, e) {
    var a = gt();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, lc(l) ? G0(t, e) : (e = zf(l, t, e, a), e !== null && (at(e, l, a), Z0(e, t, a)));
  }
  function B0(l, t, e) {
    var a = gt();
    Xu(l, t, e, a);
  }
  function Xu(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (lc(l)) G0(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var c = t.lastRenderedState, f = n(c, e);
          if (u.hasEagerState = !0, u.eagerState = f, st(f, c))
            return Cn(l, t, u, 0), sl === null && Un(), !1;
        } catch {
        }
      if (e = zf(l, t, u, a), e !== null)
        return at(e, l, a), Z0(e, t, a), !0;
    }
    return !1;
  }
  function ui(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: Wi(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, lc(l)) {
      if (t) throw Error(y(479));
    } else
      t = zf(
        l,
        e,
        a,
        2
      ), t !== null && at(t, l, 2);
  }
  function lc(l) {
    var t = l.alternate;
    return l === Q || t !== null && t === Q;
  }
  function G0(l, t) {
    Va = wn = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Z0(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, xo(l, e);
    }
  }
  var tc = {
    readContext: jl,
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
  }, x0 = {
    readContext: jl,
    use: $n,
    useCallback: function(l, t) {
      return Wl().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: jl,
    useEffect: z0,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, In(
        4194308,
        4,
        A0.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return In(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      In(4, 2, l, t);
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
      var t = l.queue, e = B0.bind(null, Q, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: li,
    useDeferredValue: function(l, t) {
      var e = Wl();
      return ti(e, l, t);
    },
    useTransition: function() {
      var l = Ff(!1);
      return l = C0.bind(
        null,
        Q,
        l.queue,
        !0,
        !1
      ), Wl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = Q, u = Wl();
      if (L) {
        if (e === void 0)
          throw Error(y(407));
        e = e();
      } else {
        if (e = t(), sl === null)
          throw Error(y(349));
        (W & 127) !== 0 || c0(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, z0(i0.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Ka(
        9,
        { destroy: void 0 },
        f0.bind(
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
      var l = Wl(), t = sl.identifierPrefix;
      if (L) {
        var e = Jt, a = Kt;
        e = (a & ~(1 << 32 - rt(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = Wn++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = Av++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: ai,
    useFormState: g0,
    useActionState: g0,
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
    useMemoCache: Wf,
    useCacheRefresh: function() {
      return Wl().memoizedState = Hv.bind(
        null,
        Q
      );
    },
    useEffectEvent: function(l) {
      var t = Wl(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((ul & 2) !== 0)
          throw Error(y(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, j0 = {
    readContext: jl,
    use: $n,
    useCallback: p0,
    useContext: jl,
    useEffect: Pf,
    useImperativeHandle: M0,
    useInsertionEffect: O0,
    useLayoutEffect: _0,
    useMemo: D0,
    useReducer: Fn,
    useRef: T0,
    useState: function() {
      return Fn(de);
    },
    useDebugValue: li,
    useDeferredValue: function(l, t) {
      var e = Ol();
      return U0(
        e,
        rl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Fn(de)[0], t = Ol().memoizedState;
      return [
        typeof l == "boolean" ? l : ju(l),
        t
      ];
    },
    useSyncExternalStore: n0,
    useId: q0,
    useHostTransitionStatus: ai,
    useFormState: E0,
    useActionState: E0,
    useOptimistic: function(l, t) {
      var e = Ol();
      return m0(e, rl, l, t);
    },
    useMemoCache: Wf,
    useCacheRefresh: Y0,
    useEffectEvent: N0
  }, qv = {
    readContext: jl,
    use: $n,
    useCallback: p0,
    useContext: jl,
    useEffect: Pf,
    useImperativeHandle: M0,
    useInsertionEffect: O0,
    useLayoutEffect: _0,
    useMemo: D0,
    useReducer: $f,
    useRef: T0,
    useState: function() {
      return $f(de);
    },
    useDebugValue: li,
    useDeferredValue: function(l, t) {
      var e = Ol();
      return rl === null ? ti(e, l, t) : U0(
        e,
        rl.memoizedState,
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
    useSyncExternalStore: n0,
    useId: q0,
    useHostTransitionStatus: ai,
    useFormState: b0,
    useActionState: b0,
    useOptimistic: function(l, t) {
      var e = Ol();
      return rl !== null ? m0(e, rl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: Wf,
    useCacheRefresh: Y0,
    useEffectEvent: N0
  };
  function ni(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : K({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var ci = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = gt(), u = Ce(a);
      u.payload = t, e != null && (u.callback = e), t = He(l, u, a), t !== null && (at(t, l, a), Yu(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = gt(), u = Ce(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = He(l, u, a), t !== null && (at(t, l, a), Yu(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = gt(), a = Ce(e);
      a.tag = 2, t != null && (a.callback = t), t = He(l, a, e), t !== null && (at(t, l, e), Yu(t, l, e));
    }
  };
  function X0(l, t, e, a, u, n, c) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, c) : t.prototype && t.prototype.isPureReactComponent ? !Mu(e, a) || !Mu(u, n) : !0;
  }
  function Q0(l, t, e, a) {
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
      e === t && (e = K({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function V0(l) {
    Dn(l);
  }
  function L0(l) {
    console.error(l);
  }
  function K0(l) {
    Dn(l);
  }
  function ec(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function J0(l, t, e) {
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
      ec(l, t);
    }, e;
  }
  function w0(l) {
    return l = Ce(l), l.tag = 3, l;
  }
  function W0(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        J0(t, e, a);
      };
    }
    var c = e.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (l.callback = function() {
      J0(t, e, a), typeof u != "function" && (je === null ? je = /* @__PURE__ */ new Set([this]) : je.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function Yv(l, t, e, a, u) {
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
            return Jl === null ? Nc() : e.alternate === null && Tl === 0 && (Tl = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Qn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Ki(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Qn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Ki(l, a, u)), !1;
        }
        throw Error(y(435, e.tag));
      }
      return Ki(l, a, u), Nc(), !1;
    }
    if (L)
      return t = Xl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Mf && (l = Error(y(422), { cause: a }), Uu(_t(l, e)))) : (a !== Mf && (t = Error(y(423), {
        cause: a
      }), Uu(
        _t(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = _t(a, e), u = fi(
        l.stateNode,
        a,
        u
      ), Gf(l, u), Tl !== 4 && (Tl = 2)), !1;
    var n = Error(y(520), { cause: a });
    if (n = _t(n, e), ku === null ? ku = [n] : ku.push(n), Tl !== 4 && (Tl = 2), t === null) return !0;
    a = _t(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = fi(e.stateNode, a, l), Gf(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (je === null || !je.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = w0(u), W0(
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
  var ii = Error(y(461)), pl = !1;
  function Cl(l, t, e, a) {
    t.child = l === null ? Ir(t, null, e, a) : va(
      t,
      l.child,
      e,
      a
    );
  }
  function k0(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var c = {};
      for (var f in a)
        f !== "ref" && (c[f] = a[f]);
    } else c = a;
    return ia(t), a = Lf(
      l,
      t,
      e,
      c,
      n,
      u
    ), f = Kf(), l !== null && !pl ? (Jf(l, t, u), ye(l, t, u)) : (L && f && Yn(t), t.flags |= 1, Cl(l, t, a, u), t.child);
  }
  function $0(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !Nf(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, F0(
        l,
        t,
        n,
        a,
        u
      )) : (l = Rn(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !hi(l, u)) {
      var c = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Mu, e(c, a) && l.ref === t.ref)
        return ye(l, t, u);
    }
    return t.flags |= 1, l = oe(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function F0(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Mu(n, a) && l.ref === t.ref)
        if (pl = !1, t.pendingProps = a = n, hi(l, u))
          (l.flags & 131072) !== 0 && (pl = !0);
        else
          return t.lanes = l.lanes, ye(l, t, u);
    }
    return oi(
      l,
      t,
      e,
      a,
      u
    );
  }
  function I0(l, t, e, a) {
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
        return P0(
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
        ), n !== null ? t0(t, n) : xf(), e0(t);
      else
        return a = t.lanes = 536870912, P0(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (jn(t, n.cachePool), t0(t, n), Ye(), t.memoizedState = null) : (l !== null && jn(t, null), xf(), Ye());
    return Cl(l, t, u, e), t.child;
  }
  function Qu(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function P0(l, t, e, a, u) {
    var n = Rf();
    return n = n === null ? null : { parent: Al._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && jn(t, null), xf(), e0(t), l !== null && fa(l, t, a, !0), t.childLanes = u, null;
  }
  function ac(l, t) {
    return t = uc(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function lm(l, t, e) {
    return va(t, l.child, null, e), l = ac(t, t.pendingProps), l.flags |= 2, vt(t), t.memoizedState = null, l;
  }
  function Bv(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (L) {
        if (a.mode === "hidden")
          return l = ac(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Qu(null, l);
        if (Xf(t), (l = hl) ? (l = As(
          l,
          pt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: _e !== null ? { id: Kt, overflow: Jt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Gr(l), e.return = t, t.child = e, Yl = t, hl = null)) : l = null, l === null) throw Me(t);
        return t.lanes = 536870912, null;
      }
      return ac(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var c = n.dehydrated;
      if (Xf(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = lm(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(y(558));
      else if (pl || fa(l, t, e, !1), u = (e & l.childLanes) !== 0, pl || u) {
        if (Re.current === null) {
          if (a = sl, a !== null && (c = jo(a, e), c !== 0 && c !== n.retryLane))
            throw n.retryLane = c, aa(l, c), at(a, l, c), ii;
          Nc();
        }
        t = lm(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, hl = Ut(c.nextSibling), Yl = t, L = !0, Ae = null, pt = !1, l !== null && jr(t, l), t = ac(t, a), t.flags |= 134221824;
      return t;
    }
    return l = oe(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Ja(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(y(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function oi(l, t, e, a, u) {
    return ia(t), e = Lf(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = Kf(), l !== null && !pl ? (Jf(l, t, u), ye(l, t, u)) : (L && a && Yn(t), t.flags |= 1, Cl(l, t, e, u), t.child);
  }
  function tm(l, t, e, a, u, n) {
    return ia(t), t.updateQueue = null, e = u0(
      t,
      a,
      e,
      u
    ), a0(l), a = Kf(), l !== null && !pl ? (Jf(l, t, n), ye(l, t, n)) : (L && a && Yn(t), t.flags |= 1, Cl(l, t, e, n), t.child);
  }
  function em(l, t, e, a, u) {
    if (ia(t), t.stateNode === null) {
      var n = Ba, c = e.contextType;
      typeof c == "object" && c !== null && (n = jl(c)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ci, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Yf(t), c = e.contextType, n.context = typeof c == "object" && c !== null ? jl(c) : Ba, n.state = t.memoizedState, c = e.getDerivedStateFromProps, typeof c == "function" && (ni(
        t,
        e,
        c,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (c = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), c !== n.state && ci.enqueueReplaceState(n, n.state, null), Gu(t, a, n, u), Bu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var f = t.memoizedProps, o = ya(e, f);
      n.props = o;
      var d = n.context, E = e.contextType;
      c = Ba, typeof E == "object" && E !== null && (c = jl(E));
      var T = e.getDerivedStateFromProps;
      E = typeof T == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = t.pendingProps !== f, E || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || d !== c) && Q0(
        t,
        n,
        a,
        c
      ), Ue = !1;
      var s = t.memoizedState;
      n.state = s, Gu(t, a, n, u), Bu(), d = t.memoizedState, f || s !== d || Ue ? (typeof T == "function" && (ni(
        t,
        e,
        T,
        a
      ), d = t.memoizedState), (o = Ue || X0(
        t,
        e,
        o,
        a,
        s,
        d,
        c
      )) ? (E || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = d), n.props = a, n.state = d, n.context = c, a = o) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Bf(l, t), c = t.memoizedProps, E = ya(e, c), n.props = E, T = t.pendingProps, s = n.context, d = e.contextType, o = Ba, typeof d == "object" && d !== null && (o = jl(d)), f = e.getDerivedStateFromProps, (d = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c !== T || s !== o) && Q0(
        t,
        n,
        a,
        o
      ), Ue = !1, s = t.memoizedState, n.state = s, Gu(t, a, n, u), Bu();
      var g = t.memoizedState;
      c !== T || s !== g || Ue || l !== null && l.dependencies !== null && Zn(l.dependencies) ? (typeof f == "function" && (ni(
        t,
        e,
        f,
        a
      ), g = t.memoizedState), (E = Ue || X0(
        t,
        e,
        E,
        a,
        s,
        g,
        o
      ) || l !== null && l.dependencies !== null && Zn(l.dependencies)) ? (d || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, g, o), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        g,
        o
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = g), n.props = a, n.state = g, n.context = o, a = E) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Ja(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = va(
      t,
      l.child,
      null,
      u
    ), t.child = va(
      t,
      null,
      e,
      u
    )) : Cl(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = ye(
      l,
      t,
      u
    ), l;
  }
  function am(l, t, e, a) {
    return na(), t.flags |= 256, Cl(l, t, e, a), t.child;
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
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= ht), l;
  }
  function um(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, c;
    if ((c = n) || (c = l !== null && l.memoizedState === null ? !1 : (Ql.current & 2) !== 0), c && (u = !0, t.flags &= -129), c = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (L) {
        if (u ? qe(t) : Ye(), (l = hl) ? (l = As(
          l,
          pt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: _e !== null ? { id: Kt, overflow: Jt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Gr(l), e.return = t, t.child = e, Yl = t, hl = null)) : l = null, l === null) throw Me(t);
        return mo(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (Ye(), u = t.mode, n = uc(
        { mode: "hidden", children: n },
        u
      ), a = ua(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = mi(e), a.childLanes = si(
        l,
        c,
        e
      ), t.memoizedState = ri, Qu(null, a)) : (qe(t), vi(t, n));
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
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, o !== null ? u = oe(o, u) : (u = ua(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Qu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = mi(e) : (n = u.cachePool, n !== null ? (f = Al._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = Jr(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = si(
      l,
      c,
      e
    ), t.memoizedState = ri, Qu(l.child, a)) : (qe(t), e = l.child, l = e.sibling, e = oe(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (c = t.deletions, c === null ? (t.deletions = [l], t.flags |= 16) : c.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function vi(l, t) {
    return t = uc(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function uc(l, t) {
    return l = Pl(22, l, null, t), l.lanes = 0, l;
  }
  function nc(l, t, e) {
    return va(t, l.child, null, e), l = vi(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Gv(l, t, e, a, u, n, c, f) {
    if (e)
      return t.flags & 256 ? (qe(t), t.flags &= -257, nc(
        l,
        t,
        f
      )) : t.memoizedState !== null ? (Ye(), t.child = l.child, t.flags |= 128, null) : (Ye(), n = u.fallback, c = t.mode, u = uc(
        { mode: "visible", children: u.children },
        c
      ), n = ua(
        n,
        c,
        f,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, va(t, l.child, null, f), u = t.child, u.memoizedState = mi(f), u.childLanes = si(
        l,
        a,
        f
      ), t.memoizedState = ri, Qu(null, u));
    if (qe(t), mo(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (u = Error(y(419)), u.stack = "", u.digest = a, Uu({ value: u, source: null, stack: null })), nc(
        l,
        t,
        f
      );
    }
    if (pl || fa(l, t, f, !1), a = (f & l.childLanes) !== 0, pl || a) {
      if (Re.current !== null)
        return nc(
          l,
          t,
          f
        );
      if (a = sl, a !== null && (u = jo(
        a,
        f
      ), u !== 0 && u !== c.retryLane))
        throw c.retryLane = u, aa(l, u), at(a, l, u), ii;
      return ro(n) || Nc(), nc(
        l,
        t,
        f
      );
    }
    return ro(n) ? (t.flags |= 192, t.child = l.child, null) : (l = c.treeContext, hl = Ut(n.nextSibling), Yl = t, L = !0, Ae = null, pt = !1, l !== null && jr(t, l), t = vi(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function nm(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Gn(l.return, t, e);
  }
  function cm(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && Jn(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function cc(l, t, e, a, u, n) {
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
  function yi(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var c = Ql.current;
    if (t.flags & 128)
      return Zu(t, c), null;
    var f = (c & 2) !== 0;
    if (f ? (c = c & 1 | 2, t.flags |= 128) : c &= 1, Zu(t, c), u === "backwards" && l !== null ? (di(l), Cl(l, t, a, e), di(l)) : Cl(l, t, a, e), a = L ? Du : 0, !f && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && nm(l, e, t);
        else if (l.tag === 19)
          nm(l, e, t);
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
        e = cm(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, di(t)), cc(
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
          if (l = u.alternate, l !== null && Jn(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        cc(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        cc(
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
        e = cm(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), cc(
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
  function fm(l, t, e) {
    var a = t.pendingProps;
    return pe(t, t.type, a.value), Cl(l, t, a.children, e), t.child;
  }
  function ye(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), xe |= t.lanes, (e & t.childLanes) === 0)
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
      throw Error(y(153));
    if (t.child !== null) {
      for (l = t.child, e = oe(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = oe(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function hi(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Zn(l)));
  }
  function Zv(l, t, e) {
    switch (t.tag) {
      case 3:
        mn(t, t.stateNode.containerInfo), pe(t, Al, l.memoizedState.cache), na();
        break;
      case 27:
      case 5:
        Qc(t);
        break;
      case 4:
        mn(t, t.stateNode.containerInfo);
        break;
      case 10:
        pe(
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
          a = fa(
            l,
            t,
            e,
            !1
          );
          var u = t.child.childLanes;
          return a || (e & u) !== 0 ? um(l, t, e) : (qe(t), l = ye(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        qe(t);
        break;
      case 19:
        if (t.flags & 128)
          return yi(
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
            return yi(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Zu(t, Ql.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, I0(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        pe(t, Al, l.memoizedState.cache);
    }
    return ye(l, t, e);
  }
  function im(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        pl = !0;
      else {
        if (!hi(l, e) && (t.flags & 128) === 0)
          return pl = !1, Zv(
            l,
            t,
            e
          );
        pl = (l.flags & 131072) !== 0;
      }
    else
      pl = !1, L && (t.flags & 1048576) !== 0 && xr(t, Du, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = ma(t.elementType), t.type = l, typeof l == "function")
            Nf(l) ? (a = ya(l, a), t.tag = 1, t = em(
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
              if (u === _) {
                t.tag = 11, t = k0(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === ml) {
                t.tag = 14, t = $0(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Rl) {
                t.tag = 10, t.type = l, t = fm(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = ll(l) || l, Error(y(306, t, ""));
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
        ), em(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (mn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(y(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Bf(l, t), Gu(t, a, null, e);
          var c = t.memoizedState;
          if (a = c.cache, pe(t, Al, a), a !== n.cache && Uf(
            t,
            [Al],
            e,
            !0
          ), Bu(), a = c.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = am(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = _t(
                Error(y(424)),
                t
              ), Uu(u), t = am(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, hl = Ut(l.firstChild), Yl = t, L = !0, Ae = null, pt = !0, e = Ir(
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
            Cl(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ja(l, t), l === null ? (e = Rs(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : L || (t.stateNode = ss(
          t.type,
          t.pendingProps,
          be.current,
          t
        )) : t.memoizedState = Rs(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Qc(t), l === null && L && (a = t.stateNode = Ds(
          t.type,
          t.pendingProps,
          be.current
        ), Yl = t, pt = !0, u = hl, Ve(t.type) ? (so = u, hl = Ut(a.firstChild)) : hl = u), Cl(
          l,
          t,
          t.pendingProps.children,
          e
        ), Ja(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && L && ((u = a = hl) && (a = Hd(
          a,
          t.type,
          t.pendingProps,
          pt
        ), a !== null ? (t.stateNode = a, Yl = t, hl = Ut(a.firstChild), pt = !1, u = !0) : u = !1), u || Me(t)), Qc(t), u = t.type, n = t.pendingProps, c = l !== null ? l.memoizedProps : null, a = n.children, ao(u, n) ? a = null : c !== null && ao(u, c) && (t.flags |= 32), t.memoizedState !== null && (u = Lf(
          l,
          t,
          Mv,
          null,
          null,
          e
        ), ru._currentValue = u), Ja(l, t), Cl(l, t, a, e), t.child;
      case 6:
        return l === null && L && ((l = e = hl) && (e = Rd(
          e,
          t.pendingProps,
          pt
        ), e !== null ? (t.stateNode = e, Yl = t, hl = null, l = !0) : l = !1), l || Me(t)), null;
      case 13:
        return um(l, t, e);
      case 4:
        return mn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = va(
          t,
          null,
          a,
          e
        ) : Cl(l, t, a, e), t.child;
      case 11:
        return k0(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, Ja(l, t), Cl(l, t, a, e), t.child;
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
        return fm(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, ia(t), u = jl(u), a = a(u), t.flags |= 1, Cl(l, t, a, e), t.child;
      case 14:
        return $0(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return F0(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return yi(l, t, e);
      case 31:
        return Bv(l, t, e);
      case 22:
        return I0(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return ia(t), a = jl(Al), l === null ? (u = Rf(), u === null && (u = sl, n = Cf(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, Yf(t), pe(t, Al, u)) : ((l.lanes & e) !== 0 && (Bf(l, t), Gu(t, null, null, e), Bu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), pe(t, Al, a)) : (a = n.cache, pe(t, Al, a), a !== u.cache && Uf(
          t,
          [Al],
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : L && Yn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Ja(l, t), Cl(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(y(156, t.tag));
  }
  function he(l) {
    l.flags |= 4;
  }
  function gi(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? Gs(t, a) : Gs(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Vm()) l.flags |= 8192;
        else
          throw sa = Qn, qf;
    } else l.flags &= -16777217;
  }
  function om(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Zs(t))
      if (Vm()) l.flags |= 8192;
      else
        throw sa = Qn, qf;
  }
  function fc(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Go() : 536870912, l.lanes |= t, Fa |= t);
  }
  function Vu(l, t) {
    if (!L)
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
  function gl(l) {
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
    switch (Af(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return gl(t), null;
      case 1:
        return gl(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), se(Al), Na(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (xa(t) ? he(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, pf())), gl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (he(t), n !== null ? (gl(t), om(t, n)) : (gl(t), gi(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (he(t), gl(t), om(t, n)) : (gl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && he(t), gl(t), gi(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (sn(t), e = be.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(y(166));
            return gl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Vt.current, xa(t) ? Xr(t) : (l = Ds(u, a, e), t.stateNode = l, he(t));
        }
        return gl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (sn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(y(166));
            return gl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Vt.current, xa(t))
            Xr(t);
          else {
            var c = ln(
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
            n[xl] = t, n[Il] = a;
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
        return gl(t), t.subtreeFlags &= -33554433, gi(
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
            throw Error(y(166));
          if (l = be.current, xa(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = Yl, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[xl] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || is(l.nodeValue, e)), l || Me(t, !0);
          } else
            l = ln(l).createTextNode(
              a
            ), l[xl] = t, t.stateNode = l;
        }
        return gl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = xa(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(y(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(y(557));
              l[xl] = t;
            } else
              na(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            gl(t), l = !1;
          } else
            e = pf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (vt(t), t) : (vt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(y(558));
        }
        return gl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = xa(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(y(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(y(317));
              u[xl] = t;
            } else
              na(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            gl(t), u = !1;
          } else
            u = pf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (vt(t), t) : (vt(t), null);
        }
        return vt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), fc(t, t.updateQueue), gl(t), null);
      case 4:
        return Na(), l === null && Ii(t.stateNode.containerInfo), t.flags |= 67108864, gl(t), null;
      case 10:
        return se(t.type), gl(t), null;
      case 19:
        if (Qf(t), a = t.memoizedState, a === null) return gl(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Vu(a, !1);
          else {
            if (Tl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Jn(l), n !== null) {
                  for (t.flags |= 128, Vu(a, !1), l = n.updateQueue, t.updateQueue = l, fc(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    Br(e, l), e = e.sibling;
                  return Zu(
                    t,
                    Ql.current & 1 | 2
                  ), L && re(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && it() > Sc && (t.flags |= 128, u = !0, Vu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = Jn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, fc(t, l), Vu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !L)
                return gl(t), null;
            } else
              2 * it() - a.renderingStartTime > Sc && e !== 536870912 && (t.flags |= 128, u = !0, Vu(a, !1), t.lanes = 4194304);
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
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = it(), l.sibling = null, n = Ql.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || L ? Zu(t, n) : (e = n, yl(Xl, t), yl(Ql, e), Jl === null && (Jl = t)), L && re(t, a.treeForkCount), l;
        }
        return gl(t), null;
      case 22:
      case 23:
        return vt(t), jf(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (gl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : gl(t), e = t.updateQueue, e !== null && fc(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && Zl(ra), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), se(Al), gl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, gl(t), null;
    }
    throw Error(y(156, t.tag));
  }
  function jv(l, t) {
    switch (Af(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return se(Al), Na(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return sn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (vt(t), t.alternate === null)
            throw Error(y(340));
          na();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (vt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(y(340));
          na();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Qf(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Na(), null;
      case 10:
        return se(t.type), null;
      case 22:
      case 23:
        return vt(t), jf(), l !== null && Zl(ra), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return se(Al), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function rm(l, t) {
    switch (Af(t), t.tag) {
      case 3:
        se(Al), Na();
        break;
      case 26:
      case 27:
      case 5:
        sn(t);
        break;
      case 4:
        Na();
        break;
      case 31:
        t.memoizedState !== null && vt(t);
        break;
      case 13:
        vt(t);
        break;
      case 19:
        Qf(t);
        break;
      case 10:
        se(t.type);
        break;
      case 22:
      case 23:
        vt(t), jf(), l !== null && Zl(ra);
        break;
      case 24:
        se(Al);
    }
  }
  function Lu(l, t) {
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
      il(t, t.return, f);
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
                il(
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
      il(t, t.return, E);
    }
  }
  function mm(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        l0(t, e);
      } catch (a) {
        il(l, l.return, a);
      }
    }
  }
  function sm(l, t, e) {
    e.props = ya(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      il(l, t, a);
    }
  }
  function wt(l, t) {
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
            (u.ref === null || u.ref.name !== n) && (u.ref = Ss(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var c = new Et(l);
              b(
                l.child,
                !1,
                Ud,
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
      il(l, t, f);
    }
  }
  function Vl(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          il(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          il(l, t, u);
        }
      else e.current = null;
  }
  function ic(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        _s(
          l.stateNode,
          t[e]
        );
  }
  function vm(l) {
    for (var t = l.return; t !== null && (Si(t) && _s(l.stateNode, t.stateNode), !Ei(t)); )
      t = t.return;
  }
  function Ku(l) {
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
      il(l, l.return, u);
    }
  }
  function Ti(l, t, e) {
    try {
      var a = l.stateNode;
      sd(a, l.type, e, t), a[Il] = t;
    } catch (u) {
      il(l, l.return, u);
    }
  }
  function dm(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Ve(l.type) || l.tag === 4;
  }
  function zi(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || dm(l.return)) return null;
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
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Lt)), ic(l, a), tl = !0;
    else if (u !== 4 && (u === 27 && (ic(l, a), a = null, Ve(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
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
  function oc(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), ic(l, a), tl = !0;
    else if (u !== 4 && (u === 27 && (ic(l, a), a = null, Ve(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (oc(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        oc(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function ym(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Ll(t, a, e), t[xl] = l, t[Il] = e;
    } catch (n) {
      il(l, l.return, n);
    }
  }
  var rc = !1, dt = null;
  function hm(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (rc = !0);
  }
  var Wt = null;
  function gm() {
    var l = Wt;
    return Wt = null, l;
  }
  var lt = 0;
  function wa(l, t, e, a, u) {
    return lt = 0, Em(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function Em(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var c = l.stateNode;
        if (a !== null) {
          var f = co(c);
          a.push(f), f.view && (n = !0);
        } else
          n || co(c).view && (n = !0);
        rc = !0, gs(
          c,
          lt === 0 ? t : t + "_" + lt,
          e
        ), lt++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || Em(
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
      l.tag === 5 ? Es(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || kt(
        l.child,
        t
      )), l = l.sibling;
  }
  function mc(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (mc(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(y(544));
          var e = t.name;
          t = ie(t.default, t.share), t !== "none" && (wa(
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
      n !== "none" ? wa(l, u, n, null, !1) ? (mc(l), e.paired || t || tu(l, a.onEnter)) : kt(l.child, !1) : mc(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Oi(l, t), l = l.sibling;
    else mc(l);
  }
  function _i(l) {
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
                  if (n !== "none" && (wa(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, tu(l, e.onShare)) : kt(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            _i(l);
          }
          l = l.sibling;
        }
    }
  }
  function Ai(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = fe(t, l.stateNode), a = dt !== null ? dt.get(e) : void 0, u = ie(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (wa(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, dt.delete(e), tu(l, t.onShare)) : tu(l, t.onExit) : kt(l.child, !1)), dt !== null && _i(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Ai(l), l = l.sibling;
    else
      dt !== null && _i(l);
  }
  function Sm(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = fe(t, l.stateNode);
        t = ie(t.default, t.update), l.flags &= -5, t !== "none" && wa(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && Sm(l);
      l = l.sibling;
    }
  }
  function Mi(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, kt(l.child, !1));
          }
          Mi(l);
        }
        l = l.sibling;
      }
  }
  function sc(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, kt(l.child, !1), Mi(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        sc(l), l = l.sibling;
    else Mi(l);
  }
  function bm(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? kt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && bm(l), l = l.sibling;
  }
  function pi(l, t, e, a, u, n, c) {
    for (var f = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null && lt < n.length) {
          var d = n[lt], E = co(o);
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
        (l.flags & 4) !== 0 && gs(
          o,
          lt === 0 ? e : e + "_" + lt,
          u
        ), f && (l.flags & 4) !== 0 || (Wt === null && (Wt = []), Wt.push(
          o,
          lt === 0 ? a : a + "_" + lt,
          t.memoizedProps
        )), lt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && c ? l.flags |= t.flags & 32 : pi(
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
        lt = 0, u = pi(
          a,
          f,
          u,
          u,
          n,
          c,
          !1
        ), (l.flags & 4) !== 0 && u && tu(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Tm(l);
      l = l.sibling;
    }
  }
  var Bl = !1, cl = !1, $t = !1, Di = !1, zm = typeof WeakSet == "function" ? WeakSet : Set, Gl = null, Ft = !1, Ju = !1, vc = !1, Ui = !1;
  function Xv(l, t, e) {
    if (l = l.containerInfo, to = mu, l = Ar(l), hf(l)) {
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
    for (eo = { focusedElem: l, selectionRange: a }, mu = !1, e = (e & 335544064) === e, Gl = t, t = e ? 9270 : 1024; Gl !== null; ) {
      if (l = Gl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && Ai(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && hm(l), dc(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && Ai(a), dc(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && hm(l), dc(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Gl = a) : (e && Sm(l), dc(e));
      }
    }
    dt = null;
  }
  function dc(l) {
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
              il(t, t.return, f);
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
          ), u = t.memoizedProps, u = ie(u.default, u.update), u !== "none" && wa(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(y(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Gl = a;
        break;
      }
      Gl = t.return;
    }
  }
  function Nm(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        It(l, e), a & 4 && Lu(5, e);
        break;
      case 1:
        if (It(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (c) {
              il(e, e.return, c);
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
              il(
                e,
                e.return,
                c
              );
            }
          }
        a & 64 && mm(e), a & 512 && wt(e, e.return);
        break;
      case 3:
        if (It(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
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
            l0(l, t);
          } catch (c) {
            il(e, e.return, c);
          }
        }
        break;
      case 27:
        t === null && a & 4 && ym(e);
      case 26:
      case 5:
        It(l, e), t === null && a & 4 && bi(e), a & 512 && wt(e, e.return);
        break;
      case 12:
        It(l, e);
        break;
      case 31:
        It(l, e), a & 4 && Mm(l, e);
        break;
      case 13:
        It(l, e), a & 4 && pm(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = Pv.bind(
          null,
          e
        ), qd(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Bl, !a) {
          var n = t !== null && t.memoizedState !== null || cl;
          t = Bl, u = cl, Bl = a, (cl = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Bt(
            l,
            e,
            a
          )) : It(l, e), Bl = t, cl = u;
        }
        break;
      case 30:
        It(l, e), a & 512 && wt(e, e.return);
        break;
      case 7:
        a & 512 && wt(e, e.return);
      default:
        It(l, e);
    }
  }
  function Ci(l, t) {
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
        } catch (o) {
          il(l, l.return, o);
        }
        Hi(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, tl = !0;
        } catch (o) {
          il(l, l.return, o);
        }
        break;
      case 18:
        try {
          var f = l.stateNode;
          t ? hs(f, !0) : hs(l.stateNode, !1);
        } catch (o) {
          il(l, l.return, o);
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
              Om(e, a);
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
  function _m(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, _m(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && Sn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var El = null, tt = !1;
  function qt(l, t, e) {
    for (e = e.child; e !== null; )
      Am(l, t, e), e = e.sibling;
  }
  function Am(l, t, e) {
    if (ot && typeof ot.onCommitFiberUnmount == "function")
      try {
        ot.onCommitFiberUnmount(yu, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        cl || Vl(e, t), qt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !cl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        cl || Vl(e, t), Ku(e);
        var a = El, u = tt;
        Ve(e.type) && (El = e.stateNode, tt = !1), qt(
          l,
          t,
          e
        ), Us(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), El = a, tt = u;
        break;
      case 5:
        cl || Vl(e, t), Ku(e);
      case 6:
        if (e.tag === 6 && Ku(e), a = El, u = tt, El = null, qt(
          l,
          t,
          e
        ), El = a, tt = u, El !== null)
          if (tt)
            try {
              (El.nodeType === 9 ? El.body : El.nodeName === "HTML" ? El.ownerDocument.body : El).removeChild(e.stateNode), tl = !0;
            } catch (n) {
              il(
                e,
                t,
                n
              );
            }
          else
            try {
              El.removeChild(e.stateNode), tl = !0;
            } catch (n) {
              il(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        El !== null && (tt ? (l = El, ys(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), su(l)) : ys(El, e.stateNode));
        break;
      case 4:
        a = El, u = tt, El = e.stateNode.containerInfo, tt = !0, qt(
          l,
          t,
          e
        ), El = a, tt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Be(2, e, t), cl || Be(4, e, t), qt(
          l,
          t,
          e
        );
        break;
      case 1:
        cl || (Vl(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && sm(
          e,
          t,
          a
        )), qt(
          l,
          t,
          e
        );
        break;
      case 21:
        qt(
          l,
          t,
          e
        );
        break;
      case 22:
        cl = (a = cl) || e.memoizedState !== null, qt(
          l,
          t,
          e
        ), cl = a;
        break;
      case 30:
        Vl(e, t), qt(
          l,
          t,
          e
        );
        break;
      case 7:
        cl || Vl(e, t), qt(
          l,
          t,
          e
        );
        break;
      default:
        qt(
          l,
          t,
          e
        );
    }
  }
  function Mm(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        su(l);
      } catch (e) {
        il(t, t.return, e);
      }
    }
  }
  function pm(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        su(l);
      } catch (e) {
        il(t, t.return, e);
      }
  }
  function Qv(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new zm()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new zm()), t;
      default:
        throw Error(y(435, l.tag));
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
  function kl(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], c = l, f = t, o = f;
        l: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Ve(o.type)) {
                El = o.stateNode, tt = !1;
                break l;
              }
              break;
            case 5:
              El = o.stateNode, tt = !1;
              break l;
            case 3:
            case 4:
              El = o.stateNode.containerInfo, tt = !0;
              break l;
          }
          o = o.return;
        }
        if (El === null) throw Error(y(160));
        Am(c, f, n), El = null, tt = !1, c = n.alternate, c !== null && (c.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Dm(t, l, e), t = t.sibling;
  }
  var Yt = null;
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
        kl(t, l, e), $l(l), u & 4 && (Be(3, l, l.return), Lu(3, l), Be(5, l, l.return));
        break;
      case 1:
        kl(t, l, e), $l(l), u & 512 && (cl || a === null || Vl(a, a.return)), u & 64 && Bl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Yt, kl(t, l, e), $l(l), u & 512 && (cl || a === null || Vl(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (Bl)
                  l.stateNode = ss(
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
                        a = u.getElementsByTagName("title")[0], (!a || a[Eu] || a[xl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), Ll(a, t, e), a[xl] = l, ql(a), t = a;
                        break l;
                      case "link":
                        if (n = Bs(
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
                        if (n = Bs(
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
                        throw Error(y(468, t));
                    }
                    a[xl] = l, ql(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Bl || go(n, l.type, l.stateNode);
            else
              l.stateNode = Ys(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || cl || t.parentNode.removeChild(t)) : u.count--, e === null ? Bl || go(n, l.type, l.stateNode) : Ys(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Ti(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        kl(t, l, e), $l(l), u & 512 && (cl || a === null || Vl(a, a.return)), a !== null && u & 4 && Ti(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = $t, $t = !1, kl(t, l, e), $t = n, $l(l), u & 512 && (cl || a === null || Vl(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Da(t, ""), tl = !0;
          } catch (E) {
            il(l, l.return, E);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, Ti(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (Di = !0);
        break;
      case 6:
        if (kl(t, l, e), $l(l), u & 4) {
          if (l.stateNode === null)
            throw Error(y(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, tl = !0;
          } catch (E) {
            il(l, l.return, E);
          }
        }
        break;
      case 3:
        if (tl = !1, Uc = null, n = Yt, Yt = tn(t.containerInfo), kl(t, l, e), Yt = n, $l(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            su(t.containerInfo);
          } catch (E) {
            il(l, l.return, E);
          }
        Di && (Di = !1, Um(l)), tl = !1;
        break;
      case 4:
        u = $t, $t = Bl, a = $o(), n = Yt, Yt = tn(
          l.stateNode.containerInfo
        ), kl(t, l, e), $l(l), Yt = n, tl && Ju && (vc = !0), tl = a, $t = u;
        break;
      case 12:
        kl(t, l, e), $l(l);
        break;
      case 31:
        kl(t, l, e), $l(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, yc(l, t)));
        break;
      case 13:
        kl(t, l, e), $l(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ec = it()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, yc(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var f = Bl, o = cl, d = $t;
        Bl = f || n, $t = d || n, cl = o || c, kl(t, l, e), cl = o, $t = d, Bl = f, $l(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || c || Bl || cl || (t = c || cl, e = Bl, a = cl, Bl = n || Bl, cl = t, Ge(l, 2), Bl = e, cl = a), !n && $t || Ci(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, yc(l, e))));
        break;
      case 19:
        kl(t, l, e), $l(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, yc(l, t)));
        break;
      case 30:
        u & 512 && (cl || a === null || Vl(a, a.return)), u = $o(), n = Ju, c = (e & 335544064) === e, f = l.memoizedProps, Ju = c && ie(
          f.default,
          f.update
        ) !== "none", kl(t, l, e), $l(l), c && a !== null && tl && (l.flags |= 4), Ju = n, tl = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (cl || a === null || Vl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        kl(t, l, e), $l(l);
    }
  }
  function $l(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (dm(a)) {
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
        if (e == null) throw Error(y(160));
        switch (e.tag) {
          case 27:
            var f = e.stateNode, o = zi(l);
            oc(
              l,
              o,
              f,
              c
            );
            break;
          case 5:
            var d = e.stateNode;
            e.flags & 32 && (Da(d, ""), e.flags &= -33);
            var E = zi(l);
            oc(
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
            throw Error(y(161));
        }
      } catch (g) {
        il(l, l.return, g);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Um(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Um(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, mu = !0, t.reset(), mu = !1), l = l.sibling;
      }
  }
  function Wa(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Cm(t, l), t = t.sibling;
    else Tm(t);
  }
  function Cm(l, t) {
    var e = l.alternate;
    if (e === null) Oi(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Ui = Ft = !1, gm(), Wa(t, l), !Ft && !vc) {
            if (l = Wt, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                Es(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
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
            )), Ui = !0;
          }
          Wt = null;
          break;
        case 5:
          Wa(t, l);
          break;
        case 4:
          a = Ft, Ft = !1, Wa(t, l), Ft && (vc = !0), Ft = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? Oi(l, !1) : Wa(t, l));
          break;
        case 30:
          a = Ft, u = gm(), Ft = !1, Wa(t, l), Ft && (l.flags |= 4);
          var n = l.memoizedProps, c = l.stateNode;
          t = fe(n, c), c = fe(e.memoizedProps, c);
          var f = ie(n.default, n.update);
          f === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, lt = 0, t = pi(
            l,
            e,
            t,
            c,
            f,
            n,
            !0
          ), lt !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (tu(
            l,
            l.memoizedProps.onUpdate
          ), Wt = u) : u !== null && (u.push.apply(u, Wt), Wt = u), Ft = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Wa(t, l);
      }
  }
  function It(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Nm(l, t.alternate, t), t = t.sibling;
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
          typeof u.componentWillUnmount == "function" && sm(
            e,
            e.return,
            u
          ), Ge(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Us(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          Vl(e, e.return), e.tag !== 5 && e.tag !== 27 || Ku(e), Ge(
            e,
            a
          );
          break;
        case 6:
          Ku(e);
          break;
        case 26:
          Vl(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || cl || u.parentNode.removeChild(u), Ge(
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
  function Bt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, c = n.flags, f = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Bt(
            u,
            n,
            e
          ), Lu(4, n);
          break;
        case 1:
          if (Bt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (E) {
              il(a, a.return, E);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var o = a.stateNode;
            try {
              var d = u.shared.hiddenCallbacks;
              if (d !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < d.length; u++)
                  Pr(d[u], o);
            } catch (E) {
              il(a, a.return, E);
            }
          }
          f && c & 64 && mm(n), wt(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && ym(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || vm(n), Bt(
            u,
            n,
            e
          ), f && a === null && c & 4 && bi(n), wt(n, n.return);
          break;
        case 6:
          vm(n);
          break;
        case 26:
          o = n.stateNode, n.memoizedState !== null || o === null || Bl || go(
            tn(o.ownerDocument),
            n.type,
            o
          ), Bt(
            u,
            n,
            e
          ), f && a === null && c & 4 && bi(n), wt(n, n.return);
          break;
        case 12:
          Bt(
            u,
            n,
            e
          );
          break;
        case 31:
          Bt(
            u,
            n,
            e
          ), f && c & 4 && Mm(u, n);
          break;
        case 13:
          Bt(
            u,
            n,
            e
          ), f && c & 4 && pm(u, n);
          break;
        case 22:
          n.memoizedState === null && Bt(
            u,
            n,
            e
          ), wt(n, n.return);
          break;
        case 30:
          Bt(
            u,
            n,
            e
          ), wt(n, n.return);
          break;
        case 7:
          wt(n, n.return);
        default:
          Bt(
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
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Cu(e));
  }
  function qi(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Cu(l));
  }
  function Dt(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Hm(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && bm(t);
  }
  function Hm(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && sc(t);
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
        ), n & 2048 && Lu(9, t);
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
        ), u && Ui && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Cu(n)));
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
            il(t, t.return, d);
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
        c = t.stateNode, f = t.alternate, t.memoizedState !== null ? (u && f !== null && f.memoizedState === null && sc(f), c._visibility & 2 ? Dt(
          l,
          t,
          e,
          a
        ) : wu(
          l,
          t
        )) : (u && f !== null && f.memoizedState !== null && sc(t), c._visibility & 2 ? Dt(
          l,
          t,
          e,
          a
        ) : (c._visibility |= 2, ka(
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
  function ka(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, c = t, f = e, o = a, d = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          ka(
            n,
            c,
            f,
            o,
            u
          ), Lu(8, c);
          break;
        case 23:
          break;
        case 22:
          var E = c.stateNode;
          c.memoizedState !== null ? E._visibility & 2 ? ka(
            n,
            c,
            f,
            o,
            u
          ) : wu(
            n,
            c
          ) : (E._visibility |= 2, ka(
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
          ka(
            n,
            c,
            f,
            o,
            u
          ), u && d & 2048 && qi(c.alternate, c);
          break;
        default:
          ka(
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
  function wu(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            wu(e, a), u & 2048 && Ri(
              a.alternate,
              a
            );
            break;
          case 24:
            wu(e, a), u & 2048 && qi(a.alternate, a);
            break;
          default:
            wu(e, a);
        }
        t = t.sibling;
      }
  }
  var ha = 8192;
  function ga(l, t, e) {
    if (l.subtreeFlags & ha)
      for (l = l.child; l !== null; )
        Rm(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Rm(l, t, e) {
    switch (l.tag) {
      case 26:
        ga(
          l,
          t,
          e
        ), l.flags & ha && (l.memoizedState !== null ? Wd(
          e,
          Yt,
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
        var a = Yt;
        Yt = tn(l.stateNode.containerInfo), ga(
          l,
          t,
          e
        ), Yt = a;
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
  function qm(l) {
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
          Gl = a, Bm(
            a,
            l
          );
        }
      qm(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Ym(l), l = l.sibling;
  }
  function Ym(l) {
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
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, hc(l)) : Wu(l);
        break;
      default:
        Wu(l);
    }
  }
  function hc(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Gl = a, Bm(
            a,
            l
          );
        }
      qm(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Be(8, t, t.return), hc(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, hc(t));
          break;
        default:
          hc(t);
      }
      l = l.sibling;
    }
  }
  function Bm(l, t) {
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
          Cu(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Gl = a;
      else
        l: for (e = l; Gl !== null; ) {
          a = Gl;
          var u = a.sibling, n = a.return;
          if (_m(a), a === e) {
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
      var t = jl(Al), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return jl(Al).controller.signal;
    }
  }, Lv = typeof WeakMap == "function" ? WeakMap : Map, ul = 0, sl = null, J = null, W = 0, fl = 0, yt = null, Ze = !1, $a = !1, Yi = !1, ge = 0, Tl = 0, xe = 0, Ea = 0, gc = 0, ht = 0, Fa = 0, ku = null, et = null, Bi = !1, Ec = 0, Gm = 0, Sc = 1 / 0, bc = null, je = null, Sl = 0, Gt = null, Sa = null, Pt = 0, Gi = 0, Zi = null, Zm = null, Ia = null, Pa = null, lu = null, $u = 0, Tc = null;
  function gt() {
    return (ul & 2) !== 0 && W !== 0 ? W & -W : D.T !== null ? Wi() : Xo();
  }
  function xm() {
    if (ht === 0)
      if ((W & 536870912) === 0 || L) {
        var l = yn;
        yn <<= 1, (yn & 3932160) === 0 && (yn = 262144), ht = l;
      } else ht = 536870912;
    return l = Xl.current, l !== null && (l.flags |= 32), ht;
  }
  function tu(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = Ss(
        fe(l.memoizedProps, e)
      )), Pa === null && (Pa = []), Pa.push(t.bind(null, a));
    }
  }
  function at(l, t, e) {
    (l === sl && (fl === 2 || fl === 9) || l.cancelPendingCommit !== null) && (eu(l, 0), Xe(
      l,
      W,
      ht,
      !1
    )), gu(l, e), ((ul & 2) === 0 || l !== sl) && (l === sl && ((ul & 2) === 0 && (Ea |= e), Tl === 4 && Xe(
      l,
      W,
      ht,
      !1
    )), le(l));
  }
  function jm(l, t, e) {
    if ((ul & 6) !== 0) throw Error(y(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || hu(l, t), u = a ? wv(l, t) : ji(l, t, !0), n = a;
    do {
      if (u === 0) {
        $a && !a && Xe(l, t, 0, !1);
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
              u = ku;
              var o = f.current.memoizedState.isDehydrated;
              if (o && (eu(f, c).flags |= 256), c = ji(
                f,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (Yi && !o) {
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
          eu(l, 0), Xe(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = u, n) {
            case 0:
            case 1:
              throw Error(y(345));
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
              throw Error(y(329));
          }
          if ((t & 62914560) === t && (u = Ec + 300 - it(), 10 < u)) {
            if (Xe(
              a,
              t,
              ht,
              !Ze
            ), gn(a, 0, !0) !== 0) break l;
            Pt = t, a.timeoutHandle = no(
              Xm.bind(
                null,
                a,
                e,
                et,
                bc,
                Bi,
                t,
                ht,
                Ea,
                Fa,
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
          Xm(
            a,
            e,
            et,
            bc,
            Bi,
            t,
            ht,
            Ea,
            Fa,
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
    le(l);
  }
  function Xm(l, t, e, a, u, n, c, f, o, d, E, T, s, g) {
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
      unsuspend: Lt
    }, dt = null, Rm(
      t,
      n,
      T
    ), M && (O = T, M = l.containerInfo, M = (M.nodeType === 9 ? M : M.ownerDocument).__reactViewTransition, M != null && (O.count++, O.waitingForViewTransition = !0, O = un.bind(O), M.finished.then(O, O))), O = (n & 62914560) === n ? Ec - it() : (n & 4194048) === n ? Gm - it() : 0, O = kd(
      T,
      O
    ), O !== null)) {
      Pt = n, l.cancelPendingCommit = O(
        km.bind(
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
    km(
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
    t = Bo(l, t), t &= ~gc, t &= ~Ea, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - rt(u), c = 1 << n;
      a[n] = -1, u &= ~c;
    }
    e !== 0 && Zo(l, e, t);
  }
  function zc() {
    return (ul & 6) === 0 ? (Fu(0), !1) : !0;
  }
  function xi() {
    if (J !== null) {
      if (fl === 0)
        var l = J.return;
      else
        l = J, me = ca = null, wf(l), Qa = null, qu = 0, l = J;
      for (; l !== null; )
        rm(l.alternate, l), l = l.return;
      J = null;
    }
  }
  function eu(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, yd(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), Pt = 0, xi(), sl = l, J = e = oe(l.current, null), W = t, fl = 0, yt = null, Ze = !1, $a = hu(l, t), Yi = !1, Fa = ht = gc = Ea = xe = Tl = 0, et = ku = null, Bi = !1, ge = Bo(l, t), Un(), e;
  }
  function Qm(l, t) {
    Q = null, D.H = tc, t === Xa || t === Xn ? (t = kr(), fl = 3) : t === qf ? (t = kr(), fl = 4) : fl = t === ii ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, yt = t, J === null && (Tl = 1, ec(
      l,
      _t(t, l.current)
    ));
  }
  function Vm() {
    var l = Xl.current;
    return l === null ? !0 : (W & 4194048) === W ? Jl === null : (W & 62914560) === W || (W & 536870912) !== 0 ? l === Jl : !1;
  }
  function Lm() {
    var l = D.H;
    return D.H = tc, l === null ? tc : l;
  }
  function Km() {
    var l = D.A;
    return D.A = Vv, l;
  }
  function Nc() {
    Tl = 4, Ze || (W & 4194048) !== W && Xl.current !== null || ($a = !0), (xe & 134217727) === 0 && (Ea & 134217727) === 0 || sl === null || Xe(
      sl,
      W,
      ht,
      !1
    );
  }
  function ji(l, t, e) {
    var a = ul;
    ul |= 2;
    var u = Lm(), n = Km();
    (sl !== l || W !== t) && (bc = null, eu(l, t)), t = !1;
    var c = Tl;
    l: do
      try {
        if (fl !== 0 && J !== null) {
          var f = J, o = yt;
          switch (fl) {
            case 8:
              xi(), c = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Xl.current === null && (t = !0);
              var d = fl;
              if (fl = 0, yt = null, au(l, f, o, d), e && $a) {
                c = 0;
                break l;
              }
              break;
            default:
              d = fl, fl = 0, yt = null, au(l, f, o, d);
          }
        }
        Jv(), c = Tl;
        break;
      } catch (E) {
        Qm(l, E);
      }
    while (!0);
    return t && l.shellSuspendCounter++, me = ca = null, ul = a, D.H = u, D.A = n, J === null && (sl = null, W = 0, Un()), c;
  }
  function Jv() {
    for (; J !== null; ) Jm(J);
  }
  function wv(l, t) {
    var e = ul;
    ul |= 2;
    var a = Lm(), u = Km();
    sl !== l || W !== t ? (bc = null, Sc = it() + 500, eu(l, t)) : $a = hu(
      l,
      t
    );
    l: do
      try {
        if (fl !== 0 && J !== null) {
          t = J;
          var n = yt;
          t: switch (fl) {
            case 1:
              fl = 0, yt = null, au(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (wr(n)) {
                fl = 0, yt = null, wm(t);
                break;
              }
              t = function() {
                fl !== 2 && fl !== 9 || sl !== l || (fl = 7), le(l);
              }, n.then(t, t);
              break l;
            case 3:
              fl = 7;
              break l;
            case 4:
              fl = 5;
              break l;
            case 7:
              wr(n) ? (fl = 0, yt = null, wm(t)) : (fl = 0, yt = null, au(l, t, n, 7));
              break;
            case 5:
              var c = null;
              switch (J.tag) {
                case 26:
                  c = J.memoizedState;
                case 5:
                case 27:
                  var f = J;
                  if (c ? Zs(c) : f.stateNode.complete) {
                    fl = 0, yt = null;
                    var o = f.sibling;
                    if (o !== null) J = o;
                    else {
                      var d = f.return;
                      d !== null ? (J = d, Oc(d)) : J = null;
                    }
                    break t;
                  }
              }
              fl = 0, yt = null, au(l, t, n, 5);
              break;
            case 6:
              fl = 0, yt = null, au(l, t, n, 6);
              break;
            case 8:
              xi(), Tl = 6;
              break l;
            default:
              throw Error(y(462));
          }
        }
        Wv();
        break;
      } catch (E) {
        Qm(l, E);
      }
    while (!0);
    return me = ca = null, D.H = a, D.A = u, ul = e, J !== null ? 0 : (sl = null, W = 0, Un(), Tl);
  }
  function Wv() {
    for (; J !== null && !m1(); )
      Jm(J);
  }
  function Jm(l) {
    var t = im(l.alternate, l, ge);
    l.memoizedProps = l.pendingProps, t === null ? Oc(l) : J = t;
  }
  function wm(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = tm(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          W
        );
        break;
      case 11:
        t = tm(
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
        a === Yl && (L ? (Bn(a), a.tag === 5 && a.stateNode != null && (hl = a.stateNode)) : (Bn(a), L = !0));
      default:
        rm(e, t), t = J = Br(t, ge), t = im(e, t, ge);
    }
    l.memoizedProps = l.pendingProps, t === null ? Oc(l) : J = t;
  }
  function au(l, t, e, a) {
    me = ca = null, wf(t), Qa = null, qu = 0;
    var u = t.return;
    try {
      if (Yv(
        l,
        u,
        t,
        e,
        W
      )) {
        Tl = 1, ec(
          l,
          _t(e, l.current)
        ), J = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw J = u, n;
      Tl = 1, ec(
        l,
        _t(e, l.current)
      ), J = null;
      return;
    }
    t.flags & 32768 ? (L || a === 1 ? l = !0 : $a || (W & 536870912) !== 0 ? l = !1 : (Ze = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Xl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Wm(t, l)) : Oc(t);
  }
  function Oc(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Wm(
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
        J = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        J = t;
        return;
      }
      J = t = l;
    } while (t !== null);
    Tl === 0 && (Tl = 5);
  }
  function Wm(l, t) {
    do {
      var e = jv(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, J = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        J = l;
        return;
      }
      J = l = e;
    } while (l !== null);
    Tl = 6, J = null;
  }
  function km(l, t, e, a, u, n, c, f, o, d, E, T) {
    l.cancelPendingCommit = null;
    do
      _c();
    while (Sl !== 0);
    if ((ul & 6) !== 0) throw Error(y(327));
    if (t !== null) {
      if (t === l.current) throw Error(y(177));
      l === sl && (J = sl = null, W = 0), Sa = t, Gt = l, Pt = e, Zi = u, Zm = a, kv(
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
  function kv(l, t, e, a, u, n, c) {
    var f = t.lanes | t.childLanes;
    if (Gi = f, f |= Tf, T1(
      l,
      e,
      f,
      a,
      u,
      n
    ), Pa = null, (e & 335544064) === e ? (lu = Nv(l), a = 10262) : (lu = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, td(vn, function() {
      return Li(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), rc = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = D.T, D.T = null, u = Z.p, Z.p = 2, n = ul, ul |= 4;
      try {
        Xv(l, t, e);
      } finally {
        ul = n, Z.p = u, D.T = a;
      }
    }
    Sl = 1, rc ? Ia = Td(
      c,
      l.containerInfo,
      lu,
      Xi,
      Qi,
      Fv,
      Vi,
      Li,
      $v
    ) : (Xi(), Qi(), Vi());
  }
  function $v(l) {
    if (Sl !== 0) {
      var t = Gt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function Fv() {
    Sl === 3 && (Sl = 0, Cm(Sa, Gt), Sl = 4);
  }
  function Xi() {
    if (Sl === 1) {
      Sl = 0;
      var l = Gt, t = Sa, e = Pt, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = D.T, D.T = null;
        var u = Z.p;
        Z.p = 2;
        var n = ul;
        ul |= 4;
        try {
          Ju = vc = !1, Dm(t, l, e), e = eo;
          var c = Ar(l.containerInfo), f = e.focusedElem, o = e.selectionRange;
          if (c !== f && f && f.ownerDocument && _r(
            f.ownerDocument.documentElement,
            f
          )) {
            if (o !== null && hf(f)) {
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
                    var h = T.createRange();
                    h.setStart(v.node, v.offset), g.removeAllRanges(), M > V ? (g.addRange(h), g.extend(r.node, r.offset)) : (h.setEnd(r.node, r.offset), g.addRange(h));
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
          mu = !!to, eo = to = null;
        } finally {
          ul = n, Z.p = u, D.T = a;
        }
      }
      l.current = t, Sl = 2;
    }
  }
  function Qi() {
    if (Sl === 2) {
      Sl = 0;
      var l = Gt, t = Sa, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = D.T, D.T = null;
        var a = Z.p;
        Z.p = 2;
        var u = ul;
        ul |= 4;
        try {
          Nm(l, t.alternate, t);
        } finally {
          ul = u, Z.p = a, D.T = e;
        }
      }
      Sl = 3;
    }
  }
  function Vi() {
    if (Sl === 4 || Sl === 3) {
      Sl = 0;
      var l = Ia;
      Ia = null, s1();
      var t = Gt, e = Sa, a = Pt, u = Zm, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Sl = 5 : (Sl = 0, Sa = Gt = null, $m(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (je = null), Fc(a), e = e.stateNode, ot && typeof ot.onCommitFiberRoot == "function")
        try {
          ot.onCommitFiberRoot(
            yu,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = D.T, n = Z.p, Z.p = 2, D.T = null;
        try {
          for (var c = t.onRecoverableError, f = 0; f < u.length; f++) {
            var o = u[f];
            c(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          D.T = e, Z.p = n;
        }
      }
      if (u = Pa, c = lu, lu = null, u !== null && (Pa = null, c === null && (c = []), l !== null))
        for (o = 0; o < u.length; o++)
          e = (0, u[o])(
            c
          ), e !== void 0 && l.finished.finally(e);
      (Pt & 3) !== 0 && _c(), le(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Tc ? $u++ : ($u = 0, Tc = t) : ($u = 0, Tc = null), Fu(0);
    }
  }
  function $m(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Cu(t)));
  }
  function _c() {
    return Ia !== null && (Ia.skipTransition(), Ia = null), Xi(), Qi(), Vi(), Li();
  }
  function Li() {
    if (Sl !== 5) return !1;
    var l = Gt, t = Gi;
    Gi = 0;
    var e = Fc(Pt), a = D.T, u = Z.p;
    try {
      Z.p = 32 > e ? 32 : e, D.T = null, e = Zi, Zi = null;
      var n = Gt, c = Pt;
      if (Sl = 0, Sa = Gt = null, Pt = 0, (ul & 6) !== 0) throw Error(y(331));
      var f = ul;
      if (ul |= 4, Ym(n.current), Hm(
        n,
        n.current,
        c,
        e
      ), ul = f, Fu(0, !1), ot && typeof ot.onPostCommitFiberRoot == "function")
        try {
          ot.onPostCommitFiberRoot(yu, n);
        } catch {
        }
      return !0;
    } finally {
      Z.p = u, D.T = a, $m(l, t);
    }
  }
  function Fm(l, t, e) {
    t = _t(e, t), t = fi(l.stateNode, t, 2), l = He(l, t, 2), l !== null && (gu(l, 2), le(l));
  }
  function il(l, t, e) {
    if (l.tag === 3)
      Fm(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Fm(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (je === null || !je.has(a))) {
            l = _t(e, l), e = w0(2), a = He(t, e, 2), a !== null && (W0(
              e,
              a,
              t,
              l
            ), gu(a, 2), le(a));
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
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, sl === l && (W & e) === e && ((Tl === 4 || Tl === 3 && (W & 62914560) === W && 300 > it() - Ec) && (ul & 2) === 0 ? eu(l, 0) : gc |= e, Fa === W && (Fa = 0)), le(l);
  }
  function Im(l, t) {
    t === 0 && (t = Go()), l = aa(l, t), l !== null && (gu(l, t), le(l));
  }
  function Pv(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), Im(l, e);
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
        throw Error(y(314));
    }
    a !== null && a.delete(t), Im(l, e);
  }
  function td(l, t) {
    return wc(l, t);
  }
  var uu = null, nu = null, Ji = !1, Ac = !1, wi = !1, Qe = 0;
  function le(l) {
    l !== nu && l.next === null && (nu === null ? uu = nu = l : nu = nu.next = l), Ac = !0, Ji || (Ji = !0, ad());
  }
  function Fu(l, t) {
    if (!wi && Ac) {
      wi = !0;
      do
        for (var e = !1, a = uu; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var c = a.suspendedLanes, f = a.pingedLanes;
              n = (1 << 31 - rt(42 | l) + 1) - 1, n &= u & ~(c & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, es(a, n));
          } else
            n = W, n = gn(
              a,
              a === sl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || hu(a, n) || (e = !0, es(a, n));
          a = a.next;
        }
      while (e);
      wi = !1;
    }
  }
  function ed() {
    Pm();
  }
  function Pm() {
    Ac = Ji = !1;
    var l = 0;
    Qe !== 0 && dd() && (l = Qe);
    for (var t = it(), e = null, a = uu; a !== null; ) {
      var u = a.next, n = ls(a, t);
      n === 0 ? (a.next = null, e === null ? uu = u : e.next = u, u === null && (nu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (Ac = !0)), a = u;
    }
    Sl !== 0 && Sl !== 5 || Fu(l), Qe !== 0 && (Qe = 0);
  }
  function ls(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var c = 31 - rt(n), f = 1 << c, o = u[c];
      o === -1 ? ((f & e) === 0 || (f & a) !== 0) && (u[c] = b1(f, t)) : o <= t && (l.expiredLanes |= f), n &= ~f;
    }
    if (t = sl, e = W, e = gn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (fl === 2 || fl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Wc(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || hu(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && Wc(a), Fc(e)) {
        case 2:
        case 8:
          e = qo;
          break;
        case 32:
          e = vn;
          break;
        case 268435456:
          e = Yo;
          break;
        default:
          e = vn;
      }
      return a = ts.bind(null, l), e = wc(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && Wc(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function ts(l, t) {
    if (Sl !== 0 && Sl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (_c() && l.callbackNode !== e)
      return null;
    var a = W;
    return a = gn(
      l,
      l === sl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (jm(l, a, t), ls(l, it()), l.callbackNode != null && l.callbackNode === e ? ts.bind(null, l) : null);
  }
  function es(l, t) {
    if (_c()) return null;
    jm(l, t, !0);
  }
  function ad() {
    hd(function() {
      (ul & 6) !== 0 ? wc(
        Ro,
        ed
      ) : Pm();
    });
  }
  function Wi() {
    if (Qe === 0) {
      var l = oa;
      l === 0 && (l = dn, dn <<= 1, (dn & 261888) === 0 && (dn = 256)), Qe = l;
    }
    return Qe;
  }
  function as(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : zn(l);
  }
  function ud(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = as(
        (u[Il] || null).action
      ), c = a.submitter;
      c && (t = (t = c[Il] || null) ? as(t.formAction) : c.getAttribute("formAction"), t !== null && (n = t, c = null));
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
  for (var ki = 0; ki < bf.length; ki++) {
    var $i = bf[ki], nd = $i.toLowerCase(), cd = $i[0].toUpperCase() + $i.slice(1);
    Rt(
      nd,
      "on" + cd
    );
  }
  Rt(Dr, "onAnimationEnd"), Rt(Ur, "onAnimationIteration"), Rt(Cr, "onAnimationStart"), Rt("dblclick", "onDoubleClick"), Rt("focusin", "onFocus"), Rt("focusout", "onBlur"), Rt(yv, "onTransitionRun"), Rt(hv, "onTransitionStart"), Rt(gv, "onTransitionCancel"), Rt(Hr, "onTransitionEnd"), Ma("onMouseEnter", ["mouseout", "mouseover"]), Ma("onMouseLeave", ["mouseout", "mouseover"]), Ma("onPointerEnter", ["pointerout", "pointerover"]), Ma("onPointerLeave", ["pointerout", "pointerover"]), la(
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
  var Iu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), fd = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Iu)
  );
  function us(l, t) {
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
  function w(l, t) {
    var e = t[Vo];
    e === void 0 && (e = t[Vo] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (ns(t, l, 2, !1), e.add(a));
  }
  function Fi(l, t, e) {
    var a = 0;
    t && (a |= 4), ns(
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
  function ns(l, t, e, a) {
    switch (Ws(t)) {
      case 2:
        var u = Pd;
        break;
      case 8:
        u = ly;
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
            if (c = Pe(f), c === null) return;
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
              if (On(e) === 0) break l;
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
            case Dr:
            case Ur:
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
              g = W1;
              break;
            case "toggle":
            case "beforetoggle":
              g = ev;
          }
          var M = (t & 4) !== 0, V = !M && (l === "scroll" || l === "scrollend"), v = M ? s !== null ? s + "Capture" : null : s;
          M = [];
          for (var r = d, h; r !== null; ) {
            var S = r;
            if (h = S.stateNode, S = S.tag, S !== 5 && S !== 26 && S !== 27 || h === null || v === null || (S = bu(r, v), S != null && M.push(
              Pu(r, S, h)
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
          if (g = l === "mouseover" || l === "pointerover", s = l === "mouseout" || l === "pointerout", g && e !== ef && (O = e.relatedTarget || e.fromElement) && (Pe(O) || O[Oa]))
            break l;
          (s || g) && (O = E.window === E ? E : (g = E.ownerDocument) ? g.defaultView || g.parentWindow : window, s ? (g = e.relatedTarget || e.toElement, s = d, g = g ? Pe(g) : null, g !== null && (V = Nl(g), M = g.tag, g !== V || M !== 5 && M !== 27 && M !== 6) && (g = null)) : (s = null, g = d), s !== g && (M = ir, S = "onMouseLeave", v = "onMouseEnter", r = "mouse", (l === "pointerout" || l === "pointerover") && (M = rr, S = "onPointerLeave", v = "onPointerEnter", r = "pointer"), V = s == null ? O : Su(s), h = g == null ? O : Su(g), O = new M(
            S,
            r + "leave",
            s,
            e,
            E
          ), O.target = V, O.relatedTarget = h, S = null, Pe(E) === d && (M = new M(
            v,
            r + "enter",
            g,
            e,
            E
          ), M.target = h, M.relatedTarget = V, S = M), V = S, M = s && g ? ct(
            s,
            g,
            id
          ) : null, s !== null && cs(
            T,
            O,
            s,
            M,
            !1
          ), g !== null && V !== null && cs(
            T,
            V,
            g,
            M,
            !0
          )));
        }
        l: {
          if (s = d ? Su(d) : window, g = s.nodeName && s.nodeName.toLowerCase(), g === "select" || g === "input" && s.type === "file")
            var A = Er;
          else if (hr(s))
            if (Sr)
              A = sv;
            else {
              A = rv;
              var k = ov;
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
          k && k(l, s, d);
        }
        switch (k = d ? Su(d) : window, l) {
          case "focusin":
            (hr(k) || k.contentEditable === "true") && (Ra = k, gf = d, pu = null);
            break;
          case "focusout":
            pu = gf = Ra = null;
            break;
          case "mousedown":
            Ef = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ef = !1, Mr(T, e, E);
            break;
          case "selectionchange":
            if (dv) break;
          case "keydown":
          case "keyup":
            Mr(T, e, E);
        }
        var U;
        if (sf)
          l: {
            switch (l) {
              case "compositionstart":
                var R = "onCompositionStart";
                break l;
              case "compositionend":
                R = "onCompositionEnd";
                break l;
              case "compositionupdate":
                R = "onCompositionUpdate";
                break l;
            }
            R = void 0;
          }
        else
          Ha ? dr(l, e) && (R = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (R = "onCompositionStart");
        R && (mr && e.locale !== "ko" && (Ha || R !== "onCompositionStart" ? R === "onCompositionEnd" && Ha && (U = cr()) : (Ne = E, cf = "value" in Ne ? Ne.value : Ne.textContent, Ha = !0)), k = pc(d, R), 0 < k.length && (R = new or(
          R,
          l,
          null,
          e,
          E
        ), T.push({ event: R, listeners: k }), U ? R.data = U : (U = yr(e), U !== null && (R.data = U)))), (U = uv ? nv(l, e) : cv(l, e)) && (R = pc(d, "onBeforeInput"), 0 < R.length && (k = new or(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          E
        ), T.push({
          event: k,
          listeners: R
        }), k.data = U)), ud(
          T,
          l,
          d,
          e,
          E
        );
      }
      us(T, t);
    });
  }
  function Pu(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function pc(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = bu(l, e), u != null && a.unshift(
        Pu(l, u, n)
      ), u = bu(l, t), u != null && a.push(
        Pu(l, u, n)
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
  function cs(l, t, e, a, u) {
    for (var n = t._reactName, c = []; e !== null && e !== a; ) {
      var f = e, o = f.alternate, d = f.stateNode;
      if (f = f.tag, o !== null && o === a) break;
      f !== 5 && f !== 26 && f !== 27 || d === null || (o = d, u ? (d = bu(e, n), d != null && c.unshift(
        Pu(e, d, o)
      )) : u || (d = bu(e, n), d != null && c.push(
        Pu(e, d, o)
      ))), e = e.return;
    }
    c.length !== 0 && l.push({ event: t, listeners: c });
  }
  var od = /\r\n?/g, rd = /\u0000|\uFFFD/g;
  function fs(l) {
    return (typeof l == "string" ? l : "" + l).replace(od, `
`).replace(rd, "");
  }
  function is(l, t) {
    return t = fs(t), fs(l) === t;
  }
  function ol(l, t, e, a, u, n) {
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
        ar(l, a, n);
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
        a = zn(a), l.setAttribute(e, a);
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
          typeof n == "function" && (e === "formAction" ? (t !== "input" && ol(l, t, "name", u.name, u, null), ol(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), ol(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), ol(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (ol(l, t, "encType", u.encType, u, null), ol(l, t, "method", u.method, u, null), ol(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = zn(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Lt);
        return;
      case "onScroll":
        a != null && w("scroll", l);
        return;
      case "onScrollEnd":
        a != null && w("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(y(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(y(60));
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
        e = zn(a), l.setAttributeNS(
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
        w("beforetoggle", l), w("toggle", l), bn(l, "popover", a);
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
        bn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = D1.get(e) || e, bn(l, e, a);
        else return;
    }
    tl = !0;
  }
  function lo(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        ar(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(y(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(y(60));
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
        a != null && w("scroll", l);
        return;
      case "onScrollEnd":
        a != null && w("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Lt);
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
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[Il] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            tl = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : bn(l, e, a);
          }
        return;
    }
    tl = !0;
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
        w("error", l), w("load", l);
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
                  throw Error(y(137, t));
                default:
                  ol(l, t, n, c, e, null);
              }
          }
        u && ol(l, t, "srcSet", e.srcSet, e, null), a && ol(l, t, "src", e.src, e, null);
        return;
      case "input":
        w("invalid", l);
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
                    throw Error(y(137, t));
                  break;
                default:
                  ol(l, t, a, E, e, null);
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
        w("invalid", l), a = c = n = null;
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
                ol(l, t, u, f, e, null);
            }
        t = n, e = c, l.multiple = !!a, t != null ? pa(l, !!a, t, !1) : e != null && pa(l, !!a, e, !0);
        return;
      case "textarea":
        w("invalid", l), n = u = a = null;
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
                if (f != null) throw Error(y(91));
                break;
              default:
                ol(l, t, c, f, e, null);
            }
        tr(l, a, u, n);
        return;
      case "option":
        for (o in e)
          e.hasOwnProperty(o) && (a = e[o], a != null) && (o === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : ol(l, t, o, a, e, null));
        return;
      case "dialog":
        w("beforetoggle", l), w("toggle", l), w("cancel", l), w("close", l);
        break;
      case "iframe":
      case "object":
        w("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Iu.length; a++)
          w(Iu[a], l);
        break;
      case "image":
        w("error", l), w("load", l);
        break;
      case "details":
        w("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        w("error", l), w("load", l);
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
                throw Error(y(137, t));
              default:
                ol(l, t, d, a, e, null);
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
      e.hasOwnProperty(f) && (a = e[f], a != null && ol(l, t, f, a, e, null));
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
                a.hasOwnProperty(g) || ol(l, t, g, null, a, T);
            }
        }
        for (var s in a) {
          var g = a[s];
          if (T = e[s], a.hasOwnProperty(s) && (g != null || T != null))
            switch (s) {
              case "type":
                g !== T && (tl = !0), n = g;
                break;
              case "name":
                g !== T && (tl = !0), u = g;
                break;
              case "checked":
                g !== T && (tl = !0), d = g;
                break;
              case "defaultChecked":
                g !== T && (tl = !0), E = g;
                break;
              case "value":
                g !== T && (tl = !0), c = g;
                break;
              case "defaultValue":
                g !== T && (tl = !0), f = g;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(y(137, t));
                break;
              default:
                g !== T && ol(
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
                a.hasOwnProperty(n) || ol(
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
                n !== o && (tl = !0), s = n;
                break;
              case "defaultValue":
                n !== o && (tl = !0), f = n;
                break;
              case "multiple":
                n !== o && (tl = !0), c = n;
              default:
                n !== o && ol(
                  l,
                  t,
                  u,
                  n,
                  a,
                  o
                );
            }
        t = f, e = c, a = g, s != null ? pa(l, !!e, s, !1) : !!a != !!e && (t != null ? pa(l, !!e, t, !0) : pa(l, !!e, e ? [] : "", !1));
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
                ol(l, t, f, null, a, u);
            }
        for (c in a)
          if (u = a[c], n = e[c], a.hasOwnProperty(c) && (u != null || n != null))
            switch (c) {
              case "value":
                u !== n && (tl = !0), s = u;
                break;
              case "defaultValue":
                u !== n && (tl = !0), g = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(y(91));
                break;
              default:
                u !== n && ol(l, t, c, u, a, n);
            }
        lr(l, s, g);
        return;
      case "option":
        for (var O in e)
          s = e[O], e.hasOwnProperty(O) && s != null && !a.hasOwnProperty(O) && (O === "selected" ? l.selected = !1 : ol(
            l,
            t,
            O,
            null,
            a,
            s
          ));
        for (o in a)
          s = a[o], g = e[o], a.hasOwnProperty(o) && s !== g && (s != null || g != null) && (o === "selected" ? (s !== g && (tl = !0), l.selected = s && typeof s != "function" && typeof s != "symbol") : ol(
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
          s = e[M], e.hasOwnProperty(M) && s != null && !a.hasOwnProperty(M) && ol(l, t, M, null, a, s);
        for (d in a)
          if (s = a[d], g = e[d], a.hasOwnProperty(d) && s !== g && (s != null || g != null))
            switch (d) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (s != null)
                  throw Error(y(137, t));
                break;
              default:
                ol(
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
      s = e[v], e.hasOwnProperty(v) && s != null && !a.hasOwnProperty(v) && ol(l, t, v, null, a, s);
    for (T in a)
      s = a[T], g = e[T], !a.hasOwnProperty(T) || s === g || s == null && g == null || ol(l, t, T, s, a, g);
  }
  function os(l) {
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
        if (n && f && os(c)) {
          for (c = 0, f = u.responseEnd, a += 1; a < e.length; a++) {
            var o = e[a], d = o.startTime;
            if (d > f) break;
            var E = o.transferSize, T = o.initiatorType;
            E && os(T) && (o = o.responseEnd, c += E * (o < f ? 1 : (f - d) / (o - d)));
          }
          if (--a, t += 8 * (n + c) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var to = null, eo = null;
  function ln(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function rs(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ms(l, t) {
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
  function ss(l, t, e, a) {
    return e = ln(
      e
    ).createElement(l), e[xl] = a, e[Il] = t, Ll(e, l, t), ql(e), e;
  }
  function ao(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var uo = null;
  function dd() {
    var l = window.event;
    return l && l.type === "popstate" ? l === uo ? !1 : (uo = l, !0) : (uo = null, !1);
  }
  var no = typeof setTimeout == "function" ? setTimeout : void 0, yd = typeof clearTimeout == "function" ? clearTimeout : void 0, vs = typeof Promise == "function" ? Promise : void 0, ds = typeof requestAnimationFrame == "function" ? requestAnimationFrame : no, hd = typeof queueMicrotask == "function" ? queueMicrotask : typeof vs < "u" ? function(l) {
    return vs.resolve(null).then(l).catch(gd);
  } : no;
  function gd(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Ve(l) {
    return l === "head";
  }
  function ys(l, t) {
    var e = t, a = 0;
    do {
      var u = e.nextSibling;
      if (l.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(u), su(t);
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
            n[Eu] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = c;
          }
        } else
          e === "body" && vo(l.ownerDocument.body);
      e = u;
    } while (e);
    su(t);
  }
  function hs(l, t) {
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
  function gs(l, t, e) {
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
  function Es(l, t) {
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
              var h = V[r];
              if (!h.complete) {
                var S = h.getBoundingClientRect();
                if (0 < S.bottom && 0 < S.right && S.top < s.innerHeight && S.left < s.innerWidth) {
                  if (v += xs(h), v > Cc) {
                    M.length = O;
                    break;
                  }
                  h = new Promise(
                    bd.bind(h)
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
              for (var v = V = void 0, r = !0, h = 0; h < O.length; h++) {
                var S = O[h], A = S.width;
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
  function ba(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  ba.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : K({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, ba.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, ba.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Ss(l) {
    return {
      name: l,
      group: new ba("group", l),
      imagePair: new ba("image-pair", l),
      old: new ba("old", l),
      new: new ba("new", l)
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
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = cu(e), n.push({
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
    return dl(l).addEventListener(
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
      u = cu(u.optionsOrUseCapture), b(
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
    return dl(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function cu(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function bs(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Ts(l, t, e, a) {
    if (l.length === 0) return -1;
    a = bs(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && bs(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  Et.prototype.dispatchEvent = function(l) {
    var t = q(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = dl(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            cu(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            cu(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, Et.prototype.focus = function(l) {
    b(
      this._fragmentFiber.child,
      !0,
      zs,
      l,
      void 0,
      void 0
    );
  };
  function zs(l, t) {
    return l.tag === 6 ? !1 : (l = dl(l), Yd(l, t));
  }
  Et.prototype.focusLast = function(l) {
    var t = [];
    b(
      this._fragmentFiber.child,
      !0,
      fo,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !zs(t[e], l); e--) ;
  };
  function fo(l, t) {
    return t.push(l), !1;
  }
  Et.prototype.blur = function() {
    var l = q(
      this._fragmentFiber
    );
    l !== null && (l = dl(l), l = ln(l).activeElement, l !== null && b(
      this._fragmentFiber.child,
      !1,
      Od,
      l,
      void 0,
      void 0
    ));
  };
  function Od(l, t) {
    return l.tag === 6 ? !1 : (l = dl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  Et.prototype.observeUsing = function(l) {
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
    return l.tag === 6 || (l = dl(l), t.observe(l)), !1;
  }
  Et.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), b(
        this._fragmentFiber.child,
        !1,
        Ad,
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
  function Ad(l, t) {
    return l.tag === 6 || (l = dl(l), t.unobserve(l)), !1;
  }
  var Zt = [], io = !1;
  function Md(l, t, e) {
    Zt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), io || (io = !0, Bd(function() {
      io = !1;
      var a = Zt;
      Zt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Et.prototype.getClientRects = function() {
    var l = [];
    return b(
      this._fragmentFiber.child,
      !1,
      pd,
      l,
      void 0,
      void 0
    ), l;
  };
  function pd(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = dl(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  Et.prototype.getRootNode = function(l) {
    var t = q(
      this._fragmentFiber
    );
    return t === null ? this : dl(t).getRootNode(l);
  }, Et.prototype.compareDocumentPosition = function(l) {
    var t = q(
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
    var a = dl(t);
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
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = ut(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = dl(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = dl(e[0]), u = dl(e[e.length - 1]);
    var n = Hl(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = t.compareDocumentPosition(l), f = u.compareDocumentPosition(l), o = c & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && n && c & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || o || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Dd(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Dd(l, t, e, a, u) {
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
        for (n = t, t = q(t); n !== null; ) {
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
      jt
    ), t === null ? t = !1 : (b(
      t,
      !0,
      ke,
      n,
      e
    ), n = bt, bt = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = ct(
      a,
      n,
      jt
    ), t === null ? t = !1 : (b(
      t,
      !0,
      xt,
      n,
      a
    ), n = bt, nt = bt = null, t = n !== null)), t) : !1;
  }
  function Ns(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  Et.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(y(566));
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
      var a = ut(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || q(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = dl(a), Ns(l, e);
        return;
      }
      if (a = dl(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = dl(u), Ns(u, e)) : dl(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function Ud(l, t) {
    return l = dl(l), Os(l, t), !1;
  }
  function Os(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function _s(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.addEventListener(
          u.type,
          u.attachedListener,
          cu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      for (var c = 0, f = 0; f < Zt.length; f++) {
        var o = Zt[f];
        (o.fragmentInstance !== t || o.observer !== n || o.instance !== l) && (Zt[c++] = o);
      }
      Zt.length = c, n.observe(l);
    }), Os(l, t));
  }
  function Cd(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.removeEventListener(
          u.type,
          u.attachedListener,
          cu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? Md(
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
          oo(e), Sn(e);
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
        if (!l[Eu])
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
      if (l = Ut(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Rd(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Ut(l.nextSibling), l === null)) return null;
    return l;
  }
  function As(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ut(l.nextSibling), l === null)) return null;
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
  function Ut(l) {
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
  function Ms(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return Ut(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function ps(l) {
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
    ds(function() {
      ds(function(t) {
        return l(t);
      });
    });
  }
  function Ds(l, t, e) {
    switch (t = ln(e), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(y(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(y(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(y(454));
        return l;
      default:
        throw Error(y(451));
    }
  }
  function Us(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && ol(l, t, a, null, md, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Lt && (l.onclick = null), Sn(l);
  }
  function vo(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    Sn(l);
  }
  var Ct = /* @__PURE__ */ new Map(), Cs = /* @__PURE__ */ new Set();
  function tn(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var Ee = Z.d;
  Z.d = {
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
    var l = Ee.f(), t = zc();
    return l || t;
  }
  function Zd(l) {
    var t = _a(l);
    t !== null && t.tag === 5 && t.type === "form" ? R0(t) : Ee.r(l);
  }
  var fu = typeof document > "u" ? null : document;
  function Hs(l, t, e) {
    var a = fu;
    if (a && typeof t == "string" && t) {
      var u = Nt(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Cs.has(u) || (Cs.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), Ll(t, "link", l), ql(t), a.head.appendChild(t)));
    }
  }
  function xd(l) {
    Ee.D(l), Hs("dns-prefetch", l, null);
  }
  function jd(l, t) {
    Ee.C(l, t), Hs("preconnect", l, t);
  }
  function Xd(l, t, e) {
    Ee.L(l, t, e);
    var a = fu;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + Nt(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + Nt(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + Nt(
        e.imageSizes
      ) + '"]')) : u += '[href="' + Nt(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = iu(l);
          break;
        case "script":
          n = ou(l);
      }
      if (!(Ct.has(n) || (l = K(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Ct.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(en(n)) || t === "script" && a.querySelector(an(n))))) {
        var c = a.createElement("link");
        Ll(c, "link", l), t === "style" && (c[En] = !0, c.onload = c.onerror = function() {
          Ko(c);
        }), ql(c), a.head.appendChild(c);
      }
    }
  }
  function Qd(l, t) {
    Ee.m(l, t);
    var e = fu;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + Nt(a) + '"][href="' + Nt(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = ou(l);
      }
      if (!Ct.has(n) && (l = K({ rel: "modulepreload", href: l }, t), Ct.set(n, l), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(an(n)))
              return;
        }
        a = e.createElement("link"), Ll(a, "link", l), ql(a), e.head.appendChild(a);
      }
    }
  }
  function Vd(l, t, e) {
    Ee.S(l, t, e);
    var a = fu;
    if (a && l) {
      var u = Aa(a).hoistableStyles, n = iu(l);
      t = t || "default";
      var c = u.get(n);
      if (!c) {
        var f = { loading: 0, preload: null };
        if (c = a.querySelector(
          en(n)
        ))
          f.loading = 5;
        else {
          l = K(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Ct.get(n)) && yo(l, e);
          var o = c = a.createElement("link");
          ql(o), Ll(o, "link", l), o._p = new Promise(function(d, E) {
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
    var e = fu;
    if (e && l) {
      var a = Aa(e).hoistableScripts, u = ou(l), n = a.get(u);
      n || (n = e.querySelector(an(u)), n || (l = K({ src: l, async: !0 }, t), (t = Ct.get(u)) && ho(l, t), n = e.createElement("script"), ql(n), Ll(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Kd(l, t) {
    Ee.M(l, t);
    var e = fu;
    if (e && l) {
      var a = Aa(e).hoistableScripts, u = ou(l), n = a.get(u);
      n || (n = e.querySelector(an(u)), n || (l = K({ src: l, async: !0, type: "module" }, t), (t = Ct.get(u)) && ho(l, t), n = e.createElement("script"), ql(n), Ll(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Rs(l, t, e, a) {
    var u = (u = be.current) ? tn(u) : null;
    if (!u) throw Error(y(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = iu(e.href), t = Aa(
          u
        ).hoistableStyles, a = t.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = iu(e.href);
          var n = Aa(
            u
          ).hoistableStyles, c = n.get(l);
          if (c || (u = u.ownerDocument || u, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, c), (n = u.querySelector(
            en(l)
          )) ? n._p || (c.instance = n, c.state.loading = 5) : (n = Ct.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Ct.set(l, n)), Jd(
            u,
            l,
            n,
            c.state
          ))), t && a === null)
            throw Error(y(528, ""));
          return c;
        }
        if (t && a !== null)
          throw Error(y(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = ou(e), t = Aa(
          u
        ).hoistableScripts, a = t.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(y(444, l));
    }
  }
  function iu(l) {
    return 'href="' + Nt(l) + '"';
  }
  function en(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function qs(l) {
    return K({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Jd(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[En] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[En] = !0, t.onload = t.onerror = Ko.bind(null, t), Ll(t, "link", e), ql(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function ou(l) {
    return '[src="' + Nt(l) + '"]';
  }
  function an(l) {
    return "script[async]" + l;
  }
  function Ys(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + Nt(e.href) + '"]'
          );
          if (a)
            return t.instance = a, ql(a), a;
          var u = K({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), ql(a), Ll(a, "style", u), Dc(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = iu(e.href);
          var n = l.querySelector(
            en(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, ql(n), n;
          a = qs(e), (u = Ct.get(u)) && yo(a, u), n = (l.ownerDocument || l).createElement("link"), ql(n);
          var c = n;
          return c._p = new Promise(function(f, o) {
            c.onload = f, c.onerror = o;
          }), Ll(n, "link", a), t.state.loading |= 4, Dc(n, e.precedence, l), t.instance = n;
        case "script":
          return n = ou(e.src), (u = l.querySelector(
            an(n)
          )) ? (t.instance = u, ql(u), u) : (a = e, (u = Ct.get(n)) && (a = K({}, e), ho(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), ql(u), Ll(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(y(443, t.type));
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
  function yo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function ho(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Uc = null;
  function Bs(l, t, e) {
    if (Uc === null) {
      var a = /* @__PURE__ */ new Map(), u = Uc = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Uc, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[Eu] || n[xl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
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
  function Gs(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Zs(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function xs(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function js(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += xs(t), l.suspenseyImages.push(t)), l = $d.bind(l), t.decode().then(l, l));
  }
  function Wd(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = iu(a.href), n = t.querySelector(
          en(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = un.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, ql(n);
          return;
        }
        n = t.ownerDocument || t, a = qs(a), (u = Ct.get(u)) && yo(a, u), n = n.createElement("link"), ql(n);
        var c = n;
        c._p = new Promise(function(f, o) {
          c.onload = f, c.onerror = o;
        }), Ll(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = un.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Cc = 0;
  function kd(l, t) {
    return l.stylesheets && l.count === 0 && Rc(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Rc(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Cc === 0 && (Cc = 62500 * vd());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Rc(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Cc ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Xs(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Rc(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function un() {
    this.count--, Xs(this);
  }
  function $d() {
    this.imgCount--, Xs(this);
  }
  var Hc = null;
  function Rc(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Hc = /* @__PURE__ */ new Map(), t.forEach(Fd, l), Hc = null, un.call(l));
  }
  function Fd(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Hc.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Hc.set(l, e);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var c = u[n];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (e.set(c.dataset.precedence, c), a = c);
        }
        a && e.set(null, a);
      }
      u = t.instance, c = u.getAttribute("data-precedence"), n = e.get(c) || a, n === a && e.set(null, u), e.set(c, u), this.count++, a = un.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var ru = {
    $$typeof: Rl,
    Provider: null,
    Consumer: null,
    _currentValue: ae,
    _currentValue2: ae,
    _threadCount: 0
  };
  function Id(l, t, e, a, u, n, c, f, o) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = kc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = kc(0), this.hiddenUpdates = kc(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Qs(l, t, e, a, u, n, c, f, o, d, E, T) {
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
    ), t = 1, n === !0 && (t |= 24), n = Pl(3, null, null, t), l.current = n, n.stateNode = l, t = Cf(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, Yf(n), l;
  }
  function Vs(l) {
    return l ? (l = Ba, l) : Ba;
  }
  function Ls(l, t, e, a, u, n) {
    u = Vs(u), a.context === null ? a.context = u : a.pendingContext = u, a = Ce(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = He(l, a, t), e !== null && (at(e, l, t), Yu(e, l, t));
  }
  function Ks(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function Eo(l, t) {
    Ks(l, t), (l = l.alternate) && Ks(l, t);
  }
  function Js(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = aa(l, 67108864);
      t !== null && at(t, l, 67108864), Eo(l, 67108864);
    }
  }
  function ws(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = gt();
      t = $c(t);
      var e = aa(l, t);
      e !== null && at(e, l, t), Eo(l, t);
    }
  }
  var mu = !0;
  function Pd(l, t, e, a) {
    var u = D.T;
    D.T = null;
    var n = Z.p;
    try {
      Z.p = 2, So(l, t, e, a);
    } finally {
      Z.p = n, D.T = u;
    }
  }
  function ly(l, t, e, a) {
    var u = D.T;
    D.T = null;
    var n = Z.p;
    try {
      Z.p = 8, So(l, t, e, a);
    } finally {
      Z.p = n, D.T = u;
    }
  }
  function So(l, t, e, a) {
    if (mu) {
      var u = bo(a);
      if (u === null)
        Pi(
          l,
          t,
          a,
          qc,
          e
        ), ks(l, a);
      else if (ey(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (ks(l, a), t & 4 && -1 < ty.indexOf(l)) {
        for (; u !== null; ) {
          var n = _a(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var c = Ie(n.pendingLanes);
                  if (c !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; c; ) {
                      var o = 1 << 31 - rt(c);
                      f.entanglements[1] |= o, c &= ~o;
                    }
                    le(n), (ul & 6) === 0 && (Sc = it() + 500, Fu(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = aa(n, 2), f !== null && at(f, n, 2), zc(), Eo(n, 2);
            }
          if (n = bo(a), n === null && Pi(
            l,
            t,
            a,
            qc,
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
  var qc = null;
  function To(l) {
    if (qc = null, l = Pe(l), l !== null) {
      var t = Nl(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = St(t), l !== null) return l;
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
    return qc = l, null;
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
        switch (v1()) {
          case Ro:
            return 2;
          case qo:
            return 8;
          case vn:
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
  var zo = !1, Le = null, Ke = null, Je = null, nn = /* @__PURE__ */ new Map(), cn = /* @__PURE__ */ new Map(), we = [], ty = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function ks(l, t) {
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
        nn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        cn.delete(t.pointerId);
    }
  }
  function fn(l, t, e, a, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = _a(t), t !== null && Js(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function ey(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return Le = fn(
          Le,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return Ke = fn(
          Ke,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return Je = fn(
          Je,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return nn.set(
          n,
          fn(
            nn.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, cn.set(
          n,
          fn(
            cn.get(n) || null,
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
      var e = Nl(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = St(e), t !== null) {
            l.blockedOn = t, Qo(l.priority, function() {
              ws(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = _l(e), t !== null) {
            l.blockedOn = t, Qo(l.priority, function() {
              ws(e);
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
  function Yc(l) {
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
        return t = _a(e), t !== null && Js(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function Fs(l, t, e) {
    Yc(l) && e.delete(t);
  }
  function ay() {
    zo = !1, Le !== null && Yc(Le) && (Le = null), Ke !== null && Yc(Ke) && (Ke = null), Je !== null && Yc(Je) && (Je = null), nn.forEach(Fs), cn.forEach(Fs);
  }
  function Bc(l, t) {
    l.blockedOn === t && (l.blockedOn = null, zo || (zo = !0, z.unstable_scheduleCallback(
      z.unstable_NormalPriority,
      ay
    )));
  }
  var Gc = null;
  function Is(l) {
    Gc !== l && (Gc = l, z.unstable_scheduleCallback(
      z.unstable_NormalPriority,
      function() {
        Gc === l && (Gc = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (To(a || e) === null)
              continue;
            break;
          }
          var n = _a(e);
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
  function su(l) {
    function t(o) {
      return Bc(o, l);
    }
    Le !== null && Bc(Le, l), Ke !== null && Bc(Ke, l), Je !== null && Bc(Je, l), nn.forEach(t), cn.forEach(t);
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
          c || Is(e);
        else if (c) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, c = n[Il] || null)
              f = c.formAction;
            else if (To(u) !== null) continue;
          } else f = c.action;
          typeof f == "function" ? e[a + 1] = f : (e.splice(a, 3), a -= 3), Is(e);
        }
      }
  }
  function Ps() {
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
  Zc.prototype.render = No.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(y(409));
    var e = t.current, a = gt();
    Ls(e, a, l, t, null, null);
  }, Zc.prototype.unmount = No.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Ls(l.current, 2, null, l, null, null), zc(), t[Oa] = null;
    }
  };
  function Zc(l) {
    this._internalRoot = l;
  }
  Zc.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Xo();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < we.length && t !== 0 && t < we[e].priority; e++) ;
      we.splice(e, 0, l), e === 0 && $s(l);
    }
  };
  var l1 = $.version;
  if (l1 !== "19.3.1")
    throw Error(
      y(
        527,
        l1,
        "19.3.1"
      )
    );
  Z.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(y(188)) : (l = Object.keys(l).join(","), Error(y(268, l)));
    return l = Ul(t), l = l !== null ? Y(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var uy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: D,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var xc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!xc.isDisabled && xc.supportsFiber)
      try {
        yu = xc.inject(
          uy
        ), ot = xc;
      } catch {
      }
  }
  return on.createRoot = function(l, t) {
    if (!zl(l)) throw Error(y(299));
    var e = !1, a = "", u = V0, n = L0, c = K0;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = Qs(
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
      Ps
    ), l[Oa] = t.current, Ii(l), new No(t);
  }, on.hydrateRoot = function(l, t, e) {
    if (!zl(l)) throw Error(y(299));
    var a = !1, u = "", n = V0, c = L0, f = K0, o = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (c = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError), e.formState !== void 0 && (o = e.formState)), t = Qs(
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
      Ps
    ), t.context = Vs(null), e = t.current, a = gt(), a = $c(a), u = Ce(a), u.callback = null, He(e, u, a), e = a, t.current.lanes = e, gu(t, e), le(t), l[Oa] = t.current, Ii(l), new Zc(t);
  }, on.version = "19.3.1", on;
}
var i1;
function vy() {
  if (i1) return _o.exports;
  i1 = 1;
  function z() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(z);
      } catch ($) {
        console.error($);
      }
  }
  return z(), _o.exports = sy(), _o.exports;
}
var dy = vy();
const X = JSON.parse(document.getElementById("landing-data").textContent), jc = X.language === "fa" ? "fa" : "en", p = {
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
}[jc];
jc === "en" ? p.title = ["From your cart.", "To your door."] : p.title = ["از سبد خرید.", "تا درِ خانه."];
const Ta = new Intl.NumberFormat(jc === "fa" ? "fa-IR" : "en-US"), yy = new Intl.NumberFormat(jc === "fa" ? "fa-IR" : "en-US", { style: "currency", currency: "USD" });
function vl({ kind: z = "arrow", size: $ = 20 }) {
  const j = { arrow: "M5 12h14m-6-6 6 6-6 6", diagonal: "M6 18 18 6M6 6h12v12", bag: "M5 7h14l1 14H4L5 7Zm3 0V5a4 4 0 0 1 8 0v2", menu: "M4 8h16M4 16h16", close: "m6 6 12 12M6 18 18 6", search: "m16 16 5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0", chevron: "m7 10 5 5 5-5", user: "M20 21v-2a7 7 0 0 0-14 0v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0", globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18Z", shop: "M3 10h18M5 10v11h14V10M3 10l2-7h14l2 7M9 21v-7h6v7", grid: "M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z", spark: "m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z", contact: "M4 4h16v12H8l-4 4V4ZM8 8h8M8 12h5", box: "m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5M12 12v10M7 4l9 5", truck: "M2 5h12v12H2V5ZM14 9h4l4 4v4h-8M8 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z", home: "m3 10 9-8 9 8M5 9v13h14V9M9 22v-8h6v8", play: "m8 4 12 8-12 8V4Z", pause: "M8 4v16M16 4v16", back: "M19 12H5m6-6-6 6 6 6" };
  return /* @__PURE__ */ i.createElement("svg", { width: $, height: $, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ i.createElement("path", { d: j[z] || j.grid }));
}
function o1({ product: z, ...$ }) {
  const [j, y] = te.useState(!1);
  return j || z.image === X.fallbackImage ? /* @__PURE__ */ i.createElement("div", { className: "image-placeholder", role: "img", "aria-label": z.name }, /* @__PURE__ */ i.createElement(vl, { kind: "bag", size: 56 })) : /* @__PURE__ */ i.createElement("img", { ...$, src: z.image, alt: z.name, onError: () => y(!0) });
}
function vu(z = {}) {
  const $ = new URLSearchParams(), j = { q: X.query || "", category: X.selectedCategory || "", sort: X.sort || "latest", ...z };
  for (const [y, zl] of Object.entries(j)) zl !== "" && zl != null && $.set(y, String(zl));
  return `${X.shopUrl}?${$}`;
}
function hy({ product: z }) {
  return /* @__PURE__ */ i.createElement("article", { className: "catalog-card group" }, /* @__PURE__ */ i.createElement("a", { className: "product-media", href: z.url }, /* @__PURE__ */ i.createElement("span", null, z.category), /* @__PURE__ */ i.createElement(o1, { product: z, loading: "lazy" })), /* @__PURE__ */ i.createElement("div", { className: "product-card-copy" }, /* @__PURE__ */ i.createElement("a", { href: z.url }, /* @__PURE__ */ i.createElement("h3", null, z.name)), /* @__PURE__ */ i.createElement("small", null, z.category), /* @__PURE__ */ i.createElement("div", { className: "product-bottom" }, /* @__PURE__ */ i.createElement("strong", { dir: "ltr" }, yy.format(Number(z.price))), /* @__PURE__ */ i.createElement("form", { method: "post", action: z.addUrl }, /* @__PURE__ */ i.createElement("input", { type: "hidden", name: "csrfmiddlewaretoken", value: X.csrfToken }), /* @__PURE__ */ i.createElement("input", { type: "hidden", name: "quantity", value: "1" }), /* @__PURE__ */ i.createElement("button", { className: "add-button", "aria-label": `${p.add}: ${z.name}`, title: p.add }, /* @__PURE__ */ i.createElement(vl, { kind: "bag", size: 17 }))))));
}
function Do({ x: z = 0, y: $ = 0, scale: j = 1 }) {
  return /* @__PURE__ */ i.createElement("g", { transform: `translate(${z} ${$}) scale(${j})` }, /* @__PURE__ */ i.createElement("path", { d: "m0 36 85-40 90 40-86 44Z", fill: "url(#box-top)" }), /* @__PURE__ */ i.createElement("path", { d: "M0 36v102l89 44V80Z", fill: "url(#box-front)" }), /* @__PURE__ */ i.createElement("path", { d: "m89 80 86-44v102l-86 44Z", fill: "#d88338" }), /* @__PURE__ */ i.createElement("path", { d: "m64 6 26-12 24 12-88 43v30L0 66V49Z", fill: "#ffd7a5", opacity: ".9" }), /* @__PURE__ */ i.createElement("path", { d: "m89 80 27-14v102l-27 14Z", fill: "#f9c387" }), /* @__PURE__ */ i.createElement("rect", { x: "18", y: "82", width: "44", height: "36", rx: "4", fill: "#fff5df", transform: "skewY(26)" }), /* @__PURE__ */ i.createElement("path", { d: "M30 103v-12h18v12M34 91v-5a5 5 0 0 1 10 0v5", stroke: "#b96c2e", strokeWidth: "3", fill: "none", transform: "skewY(26)" }));
}
function gy() {
  return /* @__PURE__ */ i.createElement("g", null, /* @__PURE__ */ i.createElement("path", { d: "M-74 13v-35a74 74 0 0 1 148 0v35", stroke: "#fb9e4c", strokeWidth: "23", fill: "none" }), /* @__PURE__ */ i.createElement("path", { d: "M-74 0v-22a74 74 0 0 1 148 0V0", stroke: "#ffd1a0", strokeWidth: "5", fill: "none" }), /* @__PURE__ */ i.createElement("rect", { x: "-97", y: "0", width: "44", height: "80", rx: "19", fill: "url(#orange)" }), /* @__PURE__ */ i.createElement("rect", { x: "53", y: "0", width: "44", height: "80", rx: "19", fill: "url(#orange)" }), /* @__PURE__ */ i.createElement("rect", { x: "-57", y: "7", width: "15", height: "68", rx: "7", fill: "#33333a" }), /* @__PURE__ */ i.createElement("rect", { x: "42", y: "7", width: "15", height: "68", rx: "7", fill: "#33333a" }));
}
function Ey({ step: z, progress: $ }) {
  const j = $ * 4 % 1;
  return /* @__PURE__ */ i.createElement("svg", { className: "journey-art", viewBox: "0 0 900 490", fill: "none", "aria-hidden": "true", style: { "--travel": j } }, /* @__PURE__ */ i.createElement("defs", null, /* @__PURE__ */ i.createElement("linearGradient", { id: "orange", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ i.createElement("stop", { stopColor: "#ffd3a2" }), /* @__PURE__ */ i.createElement("stop", { offset: ".45", stopColor: "#ff9b45" }), /* @__PURE__ */ i.createElement("stop", { offset: "1", stopColor: "#d9661f" })), /* @__PURE__ */ i.createElement("linearGradient", { id: "screen", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ i.createElement("stop", { stopColor: "#30303a" }), /* @__PURE__ */ i.createElement("stop", { offset: "1", stopColor: "#111117" })), /* @__PURE__ */ i.createElement("linearGradient", { id: "box-top" }, /* @__PURE__ */ i.createElement("stop", { stopColor: "#ffcf94" }), /* @__PURE__ */ i.createElement("stop", { offset: "1", stopColor: "#edaa61" })), /* @__PURE__ */ i.createElement("linearGradient", { id: "box-front", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ i.createElement("stop", { stopColor: "#efb271" }), /* @__PURE__ */ i.createElement("stop", { offset: "1", stopColor: "#d9883a" })), /* @__PURE__ */ i.createElement("radialGradient", { id: "ground" }, /* @__PURE__ */ i.createElement("stop", { stopColor: "#ff8c3930" }), /* @__PURE__ */ i.createElement("stop", { offset: "1", stopColor: "#ff8c3900" })), /* @__PURE__ */ i.createElement("filter", { id: "shadow" }, /* @__PURE__ */ i.createElement("feDropShadow", { dx: "0", dy: "16", stdDeviation: "16", floodOpacity: ".25" }))), /* @__PURE__ */ i.createElement("ellipse", { cx: "450", cy: "416", rx: "355", ry: "60", fill: "url(#ground)" }), /* @__PURE__ */ i.createElement("path", { d: "M80 420h740", stroke: "#ffffff0a" }), /* @__PURE__ */ i.createElement("g", { className: `story-scene ${z === 0 ? "scene-active" : ""}` }, /* @__PURE__ */ i.createElement("circle", { cx: "465", cy: "230", r: "174", stroke: "#ffac5d10" }), /* @__PURE__ */ i.createElement("circle", { cx: "465", cy: "230", r: "204", stroke: "#ffac5d08" }), /* @__PURE__ */ i.createElement("g", { filter: "url(#shadow)" }, /* @__PURE__ */ i.createElement("path", { d: "M211 119a18 18 0 0 1 18-18h432a18 18 0 0 1 18 18v266H211Z", fill: "#45454d" }), /* @__PURE__ */ i.createElement("path", { d: "M225 123h440v247H225Z", fill: "url(#screen)" }), /* @__PURE__ */ i.createElement("path", { d: "M170 385h550l-33 25H206Z", fill: "#66656b" }), /* @__PURE__ */ i.createElement("path", { d: "M385 385h120l-10 8H394Z", fill: "#29292e" })), /* @__PURE__ */ i.createElement("rect", { x: "245", y: "142", width: "93", height: "9", rx: "4", fill: "#eeeeef" }), /* @__PURE__ */ i.createElement("rect", { x: "570", y: "142", width: "70", height: "7", rx: "3", fill: "#595961" }), /* @__PURE__ */ i.createElement("rect", { x: "245", y: "173", width: "220", height: "176", rx: "16", fill: "#fce9d8" }), /* @__PURE__ */ i.createElement("g", { transform: "translate(355 248) scale(.66)" }, /* @__PURE__ */ i.createElement(gy, null)), /* @__PURE__ */ i.createElement("rect", { x: "492", y: "187", width: "125", height: "10", rx: "5", fill: "#eeeef0" }), /* @__PURE__ */ i.createElement("rect", { x: "492", y: "211", width: "103", height: "6", rx: "3", fill: "#73737d" }), /* @__PURE__ */ i.createElement("rect", { x: "492", y: "225", width: "120", height: "6", rx: "3", fill: "#55555e" }), /* @__PURE__ */ i.createElement("rect", { x: "492", y: "258", width: "68", height: "13", rx: "4", fill: "#ffb56b" }), /* @__PURE__ */ i.createElement("rect", { x: "492", y: "295", width: "145", height: "37", rx: "18", fill: "url(#orange)" }), /* @__PURE__ */ i.createElement("path", { d: "M516 307h11l2 12h-15l2-12Zm2 0v-2a4 4 0 0 1 8 0v2", stroke: "#3e2110", strokeWidth: "1.8" }), /* @__PURE__ */ i.createElement("path", { className: "illustrated-cursor", d: "m607 315 6 33 9-12 14-3Z", fill: "#fff", stroke: "#111", strokeWidth: "2" }), /* @__PURE__ */ i.createElement("g", { className: "floating-chip", transform: "translate(680 219)" }, /* @__PURE__ */ i.createElement("rect", { width: "92", height: "92", rx: "27", fill: "#24242d", stroke: "#4e4438" }), /* @__PURE__ */ i.createElement("path", { d: "M28 36h37l-4 27H31l-3-27ZM36 36v-5a10 10 0 0 1 20 0v5", stroke: "#ffb374", strokeWidth: "3" }), /* @__PURE__ */ i.createElement("circle", { cx: "75", cy: "12", r: "15", fill: "#ffad61" }), /* @__PURE__ */ i.createElement("path", { d: "m69 12 4 4 7-8", stroke: "#352014", strokeWidth: "2" })), /* @__PURE__ */ i.createElement("circle", { cx: "180", cy: "238", r: "7", fill: "#ffad61" }), /* @__PURE__ */ i.createElement("circle", { cx: "735", cy: "128", r: "4", fill: "#fff", opacity: ".5" })), /* @__PURE__ */ i.createElement("g", { className: `story-scene ${z === 1 ? "scene-active" : ""}` }, /* @__PURE__ */ i.createElement("path", { d: "M165 392h560", stroke: "#52505a", strokeWidth: "8", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "M220 400v45M670 400v45", stroke: "#35343d", strokeWidth: "10" }), /* @__PURE__ */ i.createElement("g", { className: "packing-parcel", filter: "url(#shadow)" }, /* @__PURE__ */ i.createElement(Do, { x: 327, y: 150, scale: 1.35 })), /* @__PURE__ */ i.createElement("path", { className: "packing-hand", d: "m213 136 87 14 60 48-21 29-70-33-68-5", stroke: "#edb78c", strokeWidth: "30", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "m690 174-65-5-60 34", stroke: "#e4aa80", strokeWidth: "30", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "m712 170-27 60-47-14 28-60Z", fill: "#ffb369" }), /* @__PURE__ */ i.createElement("path", { d: "M412 120h85", stroke: "#ffd4a7", strokeWidth: "20", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("circle", { cx: "620", cy: "114", r: "34", fill: "#24242e", stroke: "#65503a" }), /* @__PURE__ */ i.createElement("path", { d: "m605 114 11 11 20-24", stroke: "#ffb474", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "M214 302h65M219 319h43", stroke: "#62616b", strokeWidth: "5", strokeLinecap: "round" })), /* @__PURE__ */ i.createElement("g", { className: `story-scene ${z === 2 ? "scene-active" : ""}` }, /* @__PURE__ */ i.createElement("path", { d: "M120 386h660", stroke: "#44414b", strokeWidth: "4" }), /* @__PURE__ */ i.createElement("path", { className: "road-dashes", d: "M120 427h110m70 0h100m70 0h100m70 0h110", stroke: "#8c7565", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "M170 355V188m0 8-45 70h90Z", fill: "#25252e", stroke: "#36353f", strokeWidth: "5" }), /* @__PURE__ */ i.createElement("path", { d: "M748 351V155m0 8-50 96h100Z", fill: "#25252e", stroke: "#36353f", strokeWidth: "5" }), /* @__PURE__ */ i.createElement("g", { className: "delivery-van", filter: "url(#shadow)" }, /* @__PURE__ */ i.createElement("path", { d: "M255 176q0-20 20-20h260v206H255Z", fill: "url(#orange)" }), /* @__PURE__ */ i.createElement("path", { d: "M535 213h74l65 71v78H535Z", fill: "#f6a252" }), /* @__PURE__ */ i.createElement("path", { d: "M554 229h47l44 52h-91Z", fill: "#252832" }), /* @__PURE__ */ i.createElement("path", { d: "M255 327h419v35H255Z", fill: "#cf6a2a" }), /* @__PURE__ */ i.createElement("rect", { x: "570", y: "300", width: "27", height: "7", rx: "3", fill: "#7b431f" }), /* @__PURE__ */ i.createElement("rect", { x: "658", y: "303", width: "16", height: "14", rx: "4", fill: "#ffe6bd" }), /* @__PURE__ */ i.createElement("circle", { cx: "332", cy: "361", r: "37", fill: "#15151c" }), /* @__PURE__ */ i.createElement("circle", { cx: "332", cy: "361", r: "20", fill: "#6b6970" }), /* @__PURE__ */ i.createElement("circle", { cx: "332", cy: "361", r: "9", fill: "#b2a9a1" }), /* @__PURE__ */ i.createElement("circle", { cx: "605", cy: "361", r: "37", fill: "#15151c" }), /* @__PURE__ */ i.createElement("circle", { cx: "605", cy: "361", r: "20", fill: "#6b6970" }), /* @__PURE__ */ i.createElement("circle", { cx: "605", cy: "361", r: "9", fill: "#b2a9a1" }), /* @__PURE__ */ i.createElement("g", { transform: "translate(363 212) scale(.42)" }, /* @__PURE__ */ i.createElement(Do, null)), /* @__PURE__ */ i.createElement("path", { d: "M286 290h59M286 306h42", stroke: "#ffe1bc", strokeWidth: "7", strokeLinecap: "round" })), /* @__PURE__ */ i.createElement("path", { className: "speed-lines", d: "M190 237h43M164 266h68M197 297h36", stroke: "#f5b475", strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("circle", { cx: "668", cy: "113", r: "21", stroke: "#ffb16a", strokeWidth: "2" }), /* @__PURE__ */ i.createElement("path", { d: "M668 100v13l8 5", stroke: "#ffb16a", strokeWidth: "2", strokeLinecap: "round" })), /* @__PURE__ */ i.createElement("g", { className: `story-scene ${z === 3 ? "scene-active" : ""}` }, /* @__PURE__ */ i.createElement("path", { d: "m425 169 149-111 151 111v245H425Z", fill: "#24242e" }), /* @__PURE__ */ i.createElement("path", { d: "m397 174 177-135 180 135", stroke: "#46434d", strokeWidth: "13", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ i.createElement("rect", { x: "557", y: "220", width: "103", height: "194", rx: "9", fill: "#ffd2a1" }), /* @__PURE__ */ i.createElement("rect", { x: "575", y: "240", width: "68", height: "143", rx: "4", fill: "#e8ab70" }), /* @__PURE__ */ i.createElement("circle", { cx: "636", cy: "313", r: "4", fill: "#654121" }), /* @__PURE__ */ i.createElement("rect", { x: "457", y: "207", width: "62", height: "75", rx: "7", fill: "#ffb86a" }), /* @__PURE__ */ i.createElement("path", { d: "M488 208v74m-30-38h61", stroke: "#3e3740", strokeWidth: "6" }), /* @__PURE__ */ i.createElement("path", { d: "M420 414h324", stroke: "#6e5b50", strokeWidth: "9", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("ellipse", { cx: "381", cy: "423", rx: "93", ry: "14", fill: "#0004" }), /* @__PURE__ */ i.createElement("g", { className: "happy-person" }, /* @__PURE__ */ i.createElement("path", { d: "m351 331-9 79m53-79 13 79", stroke: "#707586", strokeWidth: "24", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "M333 413h25m43 0h27", stroke: "#ded2c2", strokeWidth: "12", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "M338 245q38-28 75 0l9 90h-94Z", fill: "url(#orange)" }), /* @__PURE__ */ i.createElement("rect", { x: "364", y: "220", width: "22", height: "29", rx: "9", fill: "#e8ad82" }), /* @__PURE__ */ i.createElement("ellipse", { cx: "375", cy: "195", rx: "34", ry: "43", fill: "#efbc95" }), /* @__PURE__ */ i.createElement("path", { d: "M340 194q-11-64 42-54 45-3 30 64l-14-29q-17 13-48 2Z", fill: "#49382f" }), /* @__PURE__ */ i.createElement("path", { d: "m359 195 6-2m19 0 6 2", stroke: "#4a3027", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "M365 210q12 13 23-2", stroke: "#884528", strokeWidth: "3", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { className: "happy-arm", d: "m339 258-35 31-28-44", stroke: "#e9b187", strokeWidth: "16", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "m412 256 25 38-27 22", stroke: "#e9b187", strokeWidth: "16", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("g", { transform: "translate(351 266) scale(.43)" }, /* @__PURE__ */ i.createElement(Do, null))), /* @__PURE__ */ i.createElement("g", { className: "confetti" }, /* @__PURE__ */ i.createElement("path", { d: "m277 146 10 12m170-37-8 15m-153 50-14 4m167-15 11 7m-89-75 3 13", stroke: "#ffc16e", strokeWidth: "5", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "M469 217c-14-18-29 6 0 21 28-16 13-39 0-21Z", fill: "#ed9f7e" })), /* @__PURE__ */ i.createElement("path", { d: "M720 361v48m-15-35q-17-30-4-36 20 2 19 38m0 8q7-35 23-29 13 17-20 37", stroke: "#8e947d", strokeWidth: "7", strokeLinecap: "round" }), /* @__PURE__ */ i.createElement("path", { d: "m695 396 9 24h34l8-24Z", fill: "#b97749" })));
}
function Sy() {
  const [z, $] = te.useState(0), [j, y] = te.useState(!1), zl = te.useRef(null), Nl = Math.min(3, Math.floor(z * 4));
  te.useEffect(() => {
    if (!j) return;
    const _l = setInterval(() => $((P) => Math.min(1, P + 6e-3)), 40);
    return () => clearInterval(_l);
  }, [j]), te.useEffect(() => {
    z >= 1 && y(!1);
  }, [z]), te.useEffect(() => () => cancelAnimationFrame(zl.current), []);
  function St(_l) {
    if (_l.pointerType !== "mouse" && _l.pointerType !== "pen") return;
    const P = _l.currentTarget.getBoundingClientRect(), Ul = Math.max(0, Math.min(1, (_l.clientX - P.left) / P.width));
    y(!1), cancelAnimationFrame(zl.current), zl.current = requestAnimationFrame(() => $(Ul));
  }
  return /* @__PURE__ */ i.createElement("main", { id: "main", className: "journey-main" }, /* @__PURE__ */ i.createElement("div", { className: "ambient ambient-one" }), /* @__PURE__ */ i.createElement("div", { className: "ambient ambient-two" }), /* @__PURE__ */ i.createElement("div", { className: "shell" }, /* @__PURE__ */ i.createElement("div", { className: "journey-heading" }, /* @__PURE__ */ i.createElement("div", null, /* @__PURE__ */ i.createElement("span", { className: "eyebrow" }, /* @__PURE__ */ i.createElement("i", null), p.eyebrow), /* @__PURE__ */ i.createElement("h1", null, p.title[0], /* @__PURE__ */ i.createElement("br", null), /* @__PURE__ */ i.createElement("span", null, p.title[1]))), /* @__PURE__ */ i.createElement("div", { className: "journey-intro" }, /* @__PURE__ */ i.createElement("p", null, p.intro), /* @__PURE__ */ i.createElement("a", { className: "primary-button", href: X.shopUrl }, p.enter, /* @__PURE__ */ i.createElement(vl, { kind: "arrow" })))), /* @__PURE__ */ i.createElement("section", { className: "journey-console", "aria-label": p.journey }, /* @__PURE__ */ i.createElement("div", { className: "console-top" }, /* @__PURE__ */ i.createElement("span", { className: "console-brand" }, "CHARSU", /* @__PURE__ */ i.createElement("span", null, " / "), "STUDIO"), /* @__PURE__ */ i.createElement("span", { className: "scene-counter" }, Ta.format(Nl + 1).padStart(2, "0"), /* @__PURE__ */ i.createElement("span", null, " / 04"))), /* @__PURE__ */ i.createElement("div", { className: "story-viewport", onPointerMove: St, "data-step": Nl }, /* @__PURE__ */ i.createElement("div", { className: "scene-halo", style: { left: `${25 + z * 50}%` } }), /* @__PURE__ */ i.createElement(Ey, { step: Nl, progress: z }), /* @__PURE__ */ i.createElement("div", { className: "scene-caption", "aria-live": "polite" }, /* @__PURE__ */ i.createElement("span", null, p.step, " ", Ta.format(Nl + 1)), /* @__PURE__ */ i.createElement("h2", null, p.steps[Nl]), /* @__PURE__ */ i.createElement("p", null, p.details[Nl])), /* @__PURE__ */ i.createElement("div", { className: "mouse-hint" }, /* @__PURE__ */ i.createElement("span", { className: "cursor-symbol" }, "↔"), /* @__PURE__ */ i.createElement("span", null, p.move))), /* @__PURE__ */ i.createElement("div", { className: "journey-controls" }, /* @__PURE__ */ i.createElement("button", { className: "play-button", "aria-label": j ? p.pause : p.play, onClick: () => {
    z >= 1 && $(0), y(!j);
  } }, /* @__PURE__ */ i.createElement(vl, { kind: j ? "pause" : "play", size: 16 })), /* @__PURE__ */ i.createElement("label", { className: "journey-range" }, /* @__PURE__ */ i.createElement("span", { className: "sr-only" }, p.touch), /* @__PURE__ */ i.createElement("input", { type: "range", min: "0", max: "100", step: "1", value: Math.round(z * 100), "aria-label": p.journey, "aria-valuetext": p.steps[Nl], onChange: (_l) => {
    y(!1), $(Number(_l.target.value) / 100);
  }, style: { "--progress": `${z * 100}%` } })), /* @__PURE__ */ i.createElement("span", { className: "progress-label" }, Ta.format(Math.round(z * 100)), "%")), /* @__PURE__ */ i.createElement("div", { className: "journey-steps" }, p.steps.map((_l, P) => /* @__PURE__ */ i.createElement("button", { key: _l, className: Nl === P ? "is-current" : "", "aria-current": Nl === P ? "step" : void 0, onClick: () => {
    y(!1), $(P === 3 ? 1 : P / 4 + 0.05);
  } }, /* @__PURE__ */ i.createElement("span", { className: "step-icon" }, /* @__PURE__ */ i.createElement(vl, { kind: ["bag", "box", "truck", "home"][P], size: 20 })), /* @__PURE__ */ i.createElement("span", null, /* @__PURE__ */ i.createElement("small", null, "0", P + 1), _l), /* @__PURE__ */ i.createElement("span", { className: "step-dot" }))))), /* @__PURE__ */ i.createElement("div", { className: "journey-bottom" }, /* @__PURE__ */ i.createElement("p", null, p.simulation), /* @__PURE__ */ i.createElement("a", { href: X.shopUrl }, p.scroll, /* @__PURE__ */ i.createElement(vl, { kind: "diagonal", size: 16 })))));
}
function by() {
  const [z, $] = te.useState(X.query || ""), j = X.products[0];
  return /* @__PURE__ */ i.createElement("main", { id: "main", className: "shop-layout shell" }, /* @__PURE__ */ i.createElement("aside", { className: "category-sidebar", "aria-label": p.categoryLabel }, /* @__PURE__ */ i.createElement("div", { className: "sidebar-title" }, p.shop), /* @__PURE__ */ i.createElement("a", { className: X.selectedCategory ? "category-link" : "category-link active", href: vu({ category: "", page: 1 }) }, /* @__PURE__ */ i.createElement(vl, { kind: "grid", size: 17 }), /* @__PURE__ */ i.createElement("span", null, p.all)), X.categories.map((y, zl) => /* @__PURE__ */ i.createElement("a", { key: y.id, className: String(y.id) === X.selectedCategory ? "category-link active" : "category-link", href: vu({ category: y.id, page: 1 }) }, /* @__PURE__ */ i.createElement(vl, { kind: ["shop", "bag", "home", "spark", "box"][zl % 5], size: 17 }), /* @__PURE__ */ i.createElement("span", null, y.name), /* @__PURE__ */ i.createElement(vl, { kind: "chevron", size: 13 }))), /* @__PURE__ */ i.createElement("a", { className: "sidebar-journey", href: X.homeUrl }, /* @__PURE__ */ i.createElement(vl, { kind: "spark", size: 25 }), /* @__PURE__ */ i.createElement("strong", null, "CHARSU Studio"), /* @__PURE__ */ i.createElement("span", null, p.back), /* @__PURE__ */ i.createElement(vl, { kind: "diagonal", size: 16 }))), /* @__PURE__ */ i.createElement("div", { className: "shop-content" }, /* @__PURE__ */ i.createElement("section", { className: "search-banner" }, /* @__PURE__ */ i.createElement("div", { className: "search-banner-copy" }, /* @__PURE__ */ i.createElement("span", { className: "eyebrow" }, p.catalog), /* @__PURE__ */ i.createElement("h1", null, p.find, /* @__PURE__ */ i.createElement("br", null), /* @__PURE__ */ i.createElement("span", null, p.pick)), /* @__PURE__ */ i.createElement("p", null, p.searchHelp)), /* @__PURE__ */ i.createElement("div", { className: "search-art", "aria-hidden": "true" }, /* @__PURE__ */ i.createElement("div", { className: "search-orbit" }), /* @__PURE__ */ i.createElement("span", { className: "showcase-bag" }, /* @__PURE__ */ i.createElement(vl, { kind: "bag", size: 65 })), /* @__PURE__ */ i.createElement("span", { className: "showcase-box" }, /* @__PURE__ */ i.createElement(vl, { kind: "box", size: 42 })), /* @__PURE__ */ i.createElement("span", { className: "showcase-spark" }, /* @__PURE__ */ i.createElement(vl, { kind: "spark", size: 28 }))), /* @__PURE__ */ i.createElement("form", { className: "shop-search", action: X.shopUrl, method: "get" }, /* @__PURE__ */ i.createElement(vl, { kind: "search" }), /* @__PURE__ */ i.createElement("input", { type: "search", name: "q", value: z, onChange: (y) => $(y.target.value), placeholder: p.search, "aria-label": p.search }), /* @__PURE__ */ i.createElement("select", { name: "category", "aria-label": p.categories, defaultValue: X.selectedCategory || "" }, /* @__PURE__ */ i.createElement("option", { value: "" }, p.all), X.categories.map((y) => /* @__PURE__ */ i.createElement("option", { key: y.id, value: y.id }, y.name))), /* @__PURE__ */ i.createElement("input", { type: "hidden", name: "sort", value: X.sort }), /* @__PURE__ */ i.createElement("button", { className: "primary-button", type: "submit" }, p.search, /* @__PURE__ */ i.createElement(vl, { kind: "arrow", size: 16 })))), /* @__PURE__ */ i.createElement("div", { className: "shop-columns" }, /* @__PURE__ */ i.createElement("div", { className: "catalog-main" }, /* @__PURE__ */ i.createElement("section", { className: "catalog-section", id: "catalog" }, /* @__PURE__ */ i.createElement("div", { className: "catalog-heading" }, /* @__PURE__ */ i.createElement("div", null, /* @__PURE__ */ i.createElement("span", { className: "eyebrow" }, p.latest), /* @__PURE__ */ i.createElement("h2", null, p.recommendations)), /* @__PURE__ */ i.createElement("form", { action: X.shopUrl, method: "get", className: "sort-form" }, /* @__PURE__ */ i.createElement("input", { type: "hidden", name: "q", value: X.query }), /* @__PURE__ */ i.createElement("input", { type: "hidden", name: "category", value: X.selectedCategory }), /* @__PURE__ */ i.createElement("select", { name: "sort", "aria-label": p.sort, defaultValue: X.sort, onChange: (y) => y.currentTarget.form.requestSubmit() }, /* @__PURE__ */ i.createElement("option", { value: "latest" }, p.newest), /* @__PURE__ */ i.createElement("option", { value: "price" }, p.low), /* @__PURE__ */ i.createElement("option", { value: "-price" }, p.high)))), /* @__PURE__ */ i.createElement("div", { className: "catalog-tabs" }, /* @__PURE__ */ i.createElement("a", { className: X.selectedCategory ? "" : "selected", href: vu({ category: "", page: 1 }) }, p.all), X.categories.slice(0, 5).map((y) => /* @__PURE__ */ i.createElement("a", { key: y.id, className: String(y.id) === X.selectedCategory ? "selected" : "", href: vu({ category: y.id, page: 1 }) }, y.name)), /* @__PURE__ */ i.createElement("span", null, Ta.format(X.totalProducts), " ", p.results)), X.products.length > 0 ? /* @__PURE__ */ i.createElement("div", { className: "catalog-grid" }, X.products.map((y) => /* @__PURE__ */ i.createElement(hy, { key: y.id, product: y }))) : /* @__PURE__ */ i.createElement("div", { className: "empty-state" }, /* @__PURE__ */ i.createElement(vl, { kind: "search", size: 32 }), /* @__PURE__ */ i.createElement("h3", null, p.empty), /* @__PURE__ */ i.createElement("p", null, p.emptyHelp), /* @__PURE__ */ i.createElement("a", { className: "primary-button", href: X.shopUrl }, p.reset)), X.pagination.pages > 1 && /* @__PURE__ */ i.createElement("nav", { className: "pagination", "aria-label": p.page }, X.pagination.hasPrevious && /* @__PURE__ */ i.createElement("a", { href: vu({ page: X.pagination.current - 1 }) }, /* @__PURE__ */ i.createElement(vl, { kind: "back", size: 16 }), p.previous), /* @__PURE__ */ i.createElement("span", null, p.page, " ", Ta.format(X.pagination.current), " / ", Ta.format(X.pagination.pages)), X.pagination.hasNext && /* @__PURE__ */ i.createElement("a", { href: vu({ page: X.pagination.current + 1 }) }, p.next, /* @__PURE__ */ i.createElement(vl, { kind: "arrow", size: 16 }))))), /* @__PURE__ */ i.createElement("aside", { className: "shop-rail" }, /* @__PURE__ */ i.createElement("div", { className: "quick-links" }, /* @__PURE__ */ i.createElement("span", { className: "eyebrow" }, p.shortcuts), /* @__PURE__ */ i.createElement("a", { href: X.accountUrl }, /* @__PURE__ */ i.createElement(vl, { kind: "user", size: 16 }), X.username || p.login, /* @__PURE__ */ i.createElement(vl, { kind: "diagonal", size: 14 })), /* @__PURE__ */ i.createElement("a", { href: X.cartUrl }, /* @__PURE__ */ i.createElement(vl, { kind: "bag", size: 16 }), p.bag, /* @__PURE__ */ i.createElement("span", null, Ta.format(X.cartCount))), /* @__PURE__ */ i.createElement("a", { href: X.contactUrl }, /* @__PURE__ */ i.createElement(vl, { kind: "contact", size: 16 }), p.contact, /* @__PURE__ */ i.createElement(vl, { kind: "diagonal", size: 14 }))), /* @__PURE__ */ i.createElement("a", { className: "bag-promo", href: X.cartUrl }, /* @__PURE__ */ i.createElement("span", { className: "eyebrow" }, "CHARSU / SHOP"), /* @__PURE__ */ i.createElement("h3", null, p.bag), /* @__PURE__ */ i.createElement("p", null, p.bagCaption), /* @__PURE__ */ i.createElement("div", { className: "promo-bag" }, /* @__PURE__ */ i.createElement(vl, { kind: "bag", size: 62 })), /* @__PURE__ */ i.createElement("span", { className: "rail-button" }, p.bagLink, /* @__PURE__ */ i.createElement(vl, { kind: "arrow", size: 15 }))), j && /* @__PURE__ */ i.createElement("a", { className: "spotlight", href: j.url }, /* @__PURE__ */ i.createElement("span", { className: "eyebrow" }, p.featured), /* @__PURE__ */ i.createElement(o1, { product: j, loading: "lazy" }), /* @__PURE__ */ i.createElement("h3", null, j.name), /* @__PURE__ */ i.createElement("span", null, p.productDetails, /* @__PURE__ */ i.createElement(vl, { kind: "diagonal", size: 15 })))))));
}
function Ty() {
  const z = X.page === "shop";
  return te.useEffect(() => {
    document.title = `CHARSU / ${z ? p.shop : p.journey}`;
  }, [z]), /* @__PURE__ */ i.createElement(i.Fragment, null, z ? /* @__PURE__ */ i.createElement(by, null) : /* @__PURE__ */ i.createElement(Sy, null));
}
dy.createRoot(document.getElementById("landing-root")).render(/* @__PURE__ */ i.createElement(Ty, null));
