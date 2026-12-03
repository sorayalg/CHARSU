function o1(E) {
  return E && E.__esModule && Object.prototype.hasOwnProperty.call(E, "default") ? E.default : E;
}
var po = { exports: {} }, Z = {};
var av;
function r1() {
  if (av) return Z;
  av = 1;
  var E = /* @__PURE__ */ Symbol.for("react.transitional.element"), H = /* @__PURE__ */ Symbol.for("react.portal"), B = /* @__PURE__ */ Symbol.for("react.fragment"), h = /* @__PURE__ */ Symbol.for("react.strict_mode"), Ol = /* @__PURE__ */ Symbol.for("react.profiler"), A = /* @__PURE__ */ Symbol.for("react.consumer"), il = /* @__PURE__ */ Symbol.for("react.context"), Il = /* @__PURE__ */ Symbol.for("react.forward_ref"), bl = /* @__PURE__ */ Symbol.for("react.suspense"), Ml = /* @__PURE__ */ Symbol.for("react.memo"), N = /* @__PURE__ */ Symbol.for("react.lazy"), S = /* @__PURE__ */ Symbol.for("react.activity"), M = /* @__PURE__ */ Symbol.for("react.view_transition"), $ = Symbol.iterator;
  function Tl(r) {
    return r === null || typeof r != "object" ? null : (r = $ && r[$] || r["@@iterator"], typeof r == "function" ? r : null);
  }
  var zl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, sl = Object.assign, Wl = {};
  function Pl(r, _, q) {
    this.props = r, this.context = _, this.refs = Wl, this.updater = q || zl;
  }
  Pl.prototype.isReactComponent = {}, Pl.prototype.setState = function(r, _) {
    if (typeof r != "object" && typeof r != "function" && r != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, r, _, "setState");
  }, Pl.prototype.forceUpdate = function(r) {
    this.updater.enqueueForceUpdate(this, r, "forceUpdate");
  };
  function ut() {
  }
  ut.prototype = Pl.prototype;
  function Dl(r, _, q) {
    this.props = r, this.context = _, this.refs = Wl, this.updater = q || zl;
  }
  var Yl = Dl.prototype = new ut();
  Yl.constructor = Dl, sl(Yl, Pl.prototype), Yl.isPureReactComponent = !0;
  var mt = Array.isArray;
  function K() {
  }
  var el = { H: null, A: null, T: null, S: null }, xt = Object.prototype.hasOwnProperty;
  function Ot(r, _, q) {
    var Y = q.ref;
    return {
      $$typeof: E,
      type: r,
      key: _,
      ref: Y !== void 0 ? Y : null,
      props: q
    };
  }
  function Nt(r, _) {
    return Ot(r.type, _, r.props);
  }
  function st(r) {
    return typeof r == "object" && r !== null && r.$$typeof === E;
  }
  function Te(r) {
    var _ = { "=": "=0", ":": "=2" };
    return "$" + r.replace(/[=:]/g, function(q) {
      return _[q];
    });
  }
  var Ie = /\/+/g;
  function Bl(r, _) {
    return typeof r == "object" && r !== null && r.key != null ? Te("" + r.key) : _.toString(36);
  }
  function p(r) {
    switch (r.status) {
      case "fulfilled":
        return r.value;
      case "rejected":
        throw r.reason;
      default:
        switch (typeof r.status == "string" ? r.then(K, K) : (r.status = "pending", r.then(
          function(_) {
            r.status === "pending" && (r.status = "fulfilled", r.value = _);
          },
          function(_) {
            r.status === "pending" && (r.status = "rejected", r.reason = _);
          }
        )), r.status) {
          case "fulfilled":
            return r.value;
          case "rejected":
            throw r.reason;
        }
    }
    throw r;
  }
  function j(r, _, q, Y, P) {
    var ll = typeof r;
    (ll === "undefined" || ll === "boolean") && (r = null);
    var al = !1;
    if (r === null) al = !0;
    else
      switch (ll) {
        case "bigint":
        case "string":
        case "number":
          al = !0;
          break;
        case "object":
          switch (r.$$typeof) {
            case E:
            case H:
              al = !0;
              break;
            case N:
              return al = r._init, j(
                al(r._payload),
                _,
                q,
                Y,
                P
              );
          }
      }
    if (al)
      return P = P(r), al = Y === "" ? "." + Bl(r, 0) : Y, mt(P) ? (q = "", al != null && (q = al.replace(Ie, "$&/") + "/"), j(P, _, q, "", function(ne) {
        return ne;
      })) : P != null && (st(P) && (P = Nt(
        P,
        q + (P.key == null || r && r.key === P.key ? "" : ("" + P.key).replace(
          Ie,
          "$&/"
        ) + "/") + al
      )), _.push(P)), 1;
    al = 0;
    var U = Y === "" ? "." : Y + ":";
    if (mt(r))
      for (var Q = 0; Q < r.length; Q++)
        Y = r[Q], ll = U + Bl(Y, Q), al += j(
          Y,
          _,
          q,
          ll,
          P
        );
    else if (Q = Tl(r), typeof Q == "function")
      for (r = Q.call(r), Q = 0; !(Y = r.next()).done; )
        Y = Y.value, ll = U + Bl(Y, Q++), al += j(
          Y,
          _,
          q,
          ll,
          P
        );
    else if (ll === "object") {
      if (typeof r.then == "function")
        return j(
          p(r),
          _,
          q,
          Y,
          P
        );
      throw _ = String(r), Error(
        "Objects are not valid as a React child (found: " + (_ === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : _) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return al;
  }
  function X(r, _, q) {
    if (r == null) return r;
    var Y = [], P = 0;
    return j(r, Y, "", "", function(ll) {
      return _.call(q, ll, P++);
    }), Y;
  }
  function yl(r) {
    if (r._status === -1) {
      var _ = r._result, q = _();
      q.then(
        function(Y) {
          (r._status === 0 || r._status === -1) && (r._status = 1, r._result = Y, q.status === void 0 && (q.status = "fulfilled", q.value = Y));
        },
        function(Y) {
          (r._status === 0 || r._status === -1) && (r._status = 2, r._result = Y, q.status === void 0 && (q.status = "rejected", q.reason = Y));
        }
      ), r._status === -1 && (r._status = 0, r._result = q);
    }
    if (r._status === 1) return r._result.default;
    throw r._result;
  }
  var cl = typeof reportError == "function" ? reportError : function(r) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var _ = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof r == "object" && r !== null && typeof r.message == "string" ? String(r.message) : String(r),
        error: r
      });
      if (!window.dispatchEvent(_)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", r);
      return;
    }
    console.error(r);
  };
  function Bt(r) {
    var _ = el.T, q = {};
    q.types = _ !== null ? _.types : null, el.T = q;
    try {
      var Y = r(), P = el.S;
      P !== null && P(q, Y), typeof Y == "object" && Y !== null && typeof Y.then == "function" && Y.then(K, cl);
    } catch (ll) {
      cl(ll);
    } finally {
      _ !== null && q.types !== null && (_.types = q.types), el.T = _;
    }
  }
  function ue(r) {
    var _ = el.T;
    if (_ !== null) {
      var q = _.types;
      q === null ? _.types = [r] : q.indexOf(r) === -1 && q.push(r);
    } else Bt(ue.bind(null, r));
  }
  var Pe = {
    map: X,
    forEach: function(r, _, q) {
      X(
        r,
        function() {
          _.apply(this, arguments);
        },
        q
      );
    },
    count: function(r) {
      var _ = 0;
      return X(r, function() {
        _++;
      }), _;
    },
    toArray: function(r) {
      return X(r, function(_) {
        return _;
      }) || [];
    },
    only: function(r) {
      if (!st(r))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return r;
    }
  };
  return Z.Activity = S, Z.Children = Pe, Z.Component = Pl, Z.Fragment = B, Z.Profiler = Ol, Z.PureComponent = Dl, Z.StrictMode = h, Z.Suspense = bl, Z.ViewTransition = M, Z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = el, Z.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(r) {
      return el.H.useMemoCache(r);
    }
  }, Z.addTransitionType = ue, Z.cache = function(r) {
    return function() {
      return r.apply(null, arguments);
    };
  }, Z.cacheSignal = function() {
    return null;
  }, Z.cloneElement = function(r, _, q) {
    if (r == null)
      throw Error(
        "The argument must be a React element, but you passed " + r + "."
      );
    var Y = sl({}, r.props), P = r.key;
    if (_ != null)
      for (ll in _.key !== void 0 && (P = "" + _.key), _)
        !xt.call(_, ll) || ll === "key" || ll === "__self" || ll === "__source" || ll === "ref" && _.ref === void 0 || (Y[ll] = _[ll]);
    var ll = arguments.length - 2;
    if (ll === 1) Y.children = q;
    else if (1 < ll) {
      for (var al = Array(ll), U = 0; U < ll; U++)
        al[U] = arguments[U + 2];
      Y.children = al;
    }
    return Ot(r.type, P, Y);
  }, Z.createContext = function(r) {
    return r = {
      $$typeof: il,
      _currentValue: r,
      _currentValue2: r,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, r.Provider = r, r.Consumer = {
      $$typeof: A,
      _context: r
    }, r;
  }, Z.createElement = function(r, _, q) {
    var Y, P = {}, ll = null;
    if (_ != null)
      for (Y in _.key !== void 0 && (ll = "" + _.key), _)
        xt.call(_, Y) && Y !== "key" && Y !== "__self" && Y !== "__source" && (P[Y] = _[Y]);
    var al = arguments.length - 2;
    if (al === 1) P.children = q;
    else if (1 < al) {
      for (var U = Array(al), Q = 0; Q < al; Q++)
        U[Q] = arguments[Q + 2];
      P.children = U;
    }
    if (r && r.defaultProps)
      for (Y in al = r.defaultProps, al)
        P[Y] === void 0 && (P[Y] = al[Y]);
    return Ot(r, ll, P);
  }, Z.createRef = function() {
    return { current: null };
  }, Z.forwardRef = function(r) {
    return { $$typeof: Il, render: r };
  }, Z.isValidElement = st, Z.lazy = function(r) {
    return {
      $$typeof: N,
      _payload: { _status: -1, _result: r },
      _init: yl
    };
  }, Z.memo = function(r, _) {
    return {
      $$typeof: Ml,
      type: r,
      compare: _ === void 0 ? null : _
    };
  }, Z.startTransition = Bt, Z.unstable_useCacheRefresh = function() {
    return el.H.useCacheRefresh();
  }, Z.use = function(r) {
    return el.H.use(r);
  }, Z.useActionState = function(r, _, q) {
    return el.H.useActionState(r, _, q);
  }, Z.useCallback = function(r, _) {
    return el.H.useCallback(r, _);
  }, Z.useContext = function(r) {
    return el.H.useContext(r);
  }, Z.useDebugValue = function() {
  }, Z.useDeferredValue = function(r, _) {
    return el.H.useDeferredValue(r, _);
  }, Z.useEffect = function(r, _) {
    return el.H.useEffect(r, _);
  }, Z.useEffectEvent = function(r) {
    return el.H.useEffectEvent(r);
  }, Z.useId = function() {
    return el.H.useId();
  }, Z.useImperativeHandle = function(r, _, q) {
    return el.H.useImperativeHandle(r, _, q);
  }, Z.useInsertionEffect = function(r, _) {
    return el.H.useInsertionEffect(r, _);
  }, Z.useLayoutEffect = function(r, _) {
    return el.H.useLayoutEffect(r, _);
  }, Z.useMemo = function(r, _) {
    return el.H.useMemo(r, _);
  }, Z.useOptimistic = function(r, _) {
    return el.H.useOptimistic(r, _);
  }, Z.useReducer = function(r, _, q) {
    return el.H.useReducer(r, _, q);
  }, Z.useRef = function(r) {
    return el.H.useRef(r);
  }, Z.useState = function(r) {
    return el.H.useState(r);
  }, Z.useSyncExternalStore = function(r, _, q) {
    return el.H.useSyncExternalStore(
      r,
      _,
      q
    );
  }, Z.useTransition = function() {
    return el.H.useTransition();
  }, Z.version = "19.3.1", Z;
}
var uv;
function Ro() {
  return uv || (uv = 1, po.exports = r1()), po.exports;
}
var yu = Ro();
const z = /* @__PURE__ */ o1(yu);
var Mo = { exports: {} }, rn = {}, Do = { exports: {} }, Co = {};
var nv;
function m1() {
  return nv || (nv = 1, (function(E) {
    function H(p, j) {
      var X = p.length;
      p.push(j);
      l: for (; 0 < X; ) {
        var yl = X - 1 >>> 1, cl = p[yl];
        if (0 < Ol(cl, j))
          p[yl] = j, p[X] = cl, X = yl;
        else break l;
      }
    }
    function B(p) {
      return p.length === 0 ? null : p[0];
    }
    function h(p) {
      if (p.length === 0) return null;
      var j = p[0], X = p.pop();
      if (X !== j) {
        p[0] = X;
        l: for (var yl = 0, cl = p.length, Bt = cl >>> 1; yl < Bt; ) {
          var ue = 2 * (yl + 1) - 1, Pe = p[ue], r = ue + 1, _ = p[r];
          if (0 > Ol(Pe, X))
            r < cl && 0 > Ol(_, Pe) ? (p[yl] = _, p[r] = X, yl = r) : (p[yl] = Pe, p[ue] = X, yl = ue);
          else if (r < cl && 0 > Ol(_, X))
            p[yl] = _, p[r] = X, yl = r;
          else break l;
        }
      }
      return j;
    }
    function Ol(p, j) {
      var X = p.sortIndex - j.sortIndex;
      return X !== 0 ? X : p.id - j.id;
    }
    if (E.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var A = performance;
      E.unstable_now = function() {
        return A.now();
      };
    } else {
      var il = Date, Il = il.now();
      E.unstable_now = function() {
        return il.now() - Il;
      };
    }
    var bl = [], Ml = [], N = 1, S = null, M = 3, $ = !1, Tl = !1, zl = !1, sl = !1, Wl = typeof setTimeout == "function" ? setTimeout : null, Pl = typeof clearTimeout == "function" ? clearTimeout : null, ut = typeof setImmediate < "u" ? setImmediate : null;
    function Dl(p) {
      for (var j = B(Ml); j !== null; ) {
        if (j.callback === null) h(Ml);
        else if (j.startTime <= p)
          h(Ml), j.sortIndex = j.expirationTime, H(bl, j);
        else break;
        j = B(Ml);
      }
    }
    function Yl(p) {
      if (zl = !1, Dl(p), !Tl)
        if (B(bl) !== null)
          Tl = !0, mt || (mt = !0, st());
        else {
          var j = B(Ml);
          j !== null && Bl(Yl, j.startTime - p);
        }
    }
    var mt = !1, K = -1, el = 5, xt = -1;
    function Ot() {
      return sl ? !0 : !(E.unstable_now() - xt < el);
    }
    function Nt() {
      if (sl = !1, mt) {
        var p = E.unstable_now();
        xt = p;
        var j = !0;
        try {
          l: {
            Tl = !1, zl && (zl = !1, Pl(K), K = -1), $ = !0;
            var X = M;
            try {
              t: {
                for (Dl(p), S = B(bl); S !== null && !(S.expirationTime > p && Ot()); ) {
                  var yl = S.callback;
                  if (typeof yl == "function") {
                    S.callback = null, M = S.priorityLevel;
                    var cl = yl(
                      S.expirationTime <= p
                    );
                    if (p = E.unstable_now(), typeof cl == "function") {
                      S.callback = cl, Dl(p), j = !0;
                      break t;
                    }
                    S === B(bl) && h(bl), Dl(p);
                  } else h(bl);
                  S = B(bl);
                }
                if (S !== null) j = !0;
                else {
                  var Bt = B(Ml);
                  Bt !== null && Bl(
                    Yl,
                    Bt.startTime - p
                  ), j = !1;
                }
              }
              break l;
            } finally {
              S = null, M = X, $ = !1;
            }
            j = void 0;
          }
        } finally {
          j ? st() : mt = !1;
        }
      }
    }
    var st;
    if (typeof ut == "function")
      st = function() {
        ut(Nt);
      };
    else if (typeof MessageChannel < "u") {
      var Te = new MessageChannel(), Ie = Te.port2;
      Te.port1.onmessage = Nt, st = function() {
        Ie.postMessage(null);
      };
    } else
      st = function() {
        Wl(Nt, 0);
      };
    function Bl(p, j) {
      K = Wl(function() {
        p(E.unstable_now());
      }, j);
    }
    E.unstable_IdlePriority = 5, E.unstable_ImmediatePriority = 1, E.unstable_LowPriority = 4, E.unstable_NormalPriority = 3, E.unstable_Profiling = null, E.unstable_UserBlockingPriority = 2, E.unstable_cancelCallback = function(p) {
      p.callback = null;
    }, E.unstable_forceFrameRate = function(p) {
      0 > p || 125 < p ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : el = 0 < p ? Math.floor(1e3 / p) : 5;
    }, E.unstable_getCurrentPriorityLevel = function() {
      return M;
    }, E.unstable_next = function(p) {
      switch (M) {
        case 1:
        case 2:
        case 3:
          var j = 3;
          break;
        default:
          j = M;
      }
      var X = M;
      M = j;
      try {
        return p();
      } finally {
        M = X;
      }
    }, E.unstable_requestPaint = function() {
      sl = !0;
    }, E.unstable_runWithPriority = function(p, j) {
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
      var X = M;
      M = p;
      try {
        return j();
      } finally {
        M = X;
      }
    }, E.unstable_scheduleCallback = function(p, j, X) {
      var yl = E.unstable_now();
      switch (typeof X == "object" && X !== null ? (X = X.delay, X = typeof X == "number" && 0 < X ? yl + X : yl) : X = yl, p) {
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
      return cl = X + cl, p = {
        id: N++,
        callback: j,
        priorityLevel: p,
        startTime: X,
        expirationTime: cl,
        sortIndex: -1
      }, X > yl ? (p.sortIndex = X, H(Ml, p), B(bl) === null && p === B(Ml) && (zl ? (Pl(K), K = -1) : zl = !0, Bl(Yl, X - yl))) : (p.sortIndex = cl, H(bl, p), Tl || $ || (Tl = !0, mt || (mt = !0, st()))), p;
    }, E.unstable_shouldYield = Ot, E.unstable_wrapCallback = function(p) {
      var j = M;
      return function() {
        var X = M;
        M = j;
        try {
          return p.apply(this, arguments);
        } finally {
          M = X;
        }
      };
    };
  })(Co)), Co;
}
var iv;
function s1() {
  return iv || (iv = 1, Do.exports = m1()), Do.exports;
}
var Uo = { exports: {} }, Fl = {};
var cv;
function v1() {
  if (cv) return Fl;
  cv = 1;
  var E = Ro();
  function H(N) {
    var S = "https://react.dev/errors/" + N;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var M = 2; M < arguments.length; M++)
        S += "&args[]=" + encodeURIComponent(arguments[M]);
    }
    return "Minified React error #" + N + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function B() {
  }
  var h = {
    d: {
      f: B,
      r: function() {
        throw Error(H(522));
      },
      D: B,
      C: B,
      L: B,
      m: B,
      X: B,
      S: B,
      M: B
    },
    p: 0,
    findDOMNode: null
  }, Ol = /* @__PURE__ */ Symbol.for("react.portal"), A = /* @__PURE__ */ Symbol.for("react.recoverable"), il = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function Il(N, S, M) {
    var $ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: Ol,
      key: $ == null ? null : $ === il ? il : "" + $,
      children: N,
      containerInfo: S,
      implementation: M
    };
  }
  var bl = E.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Ml(N, S) {
    if (N === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return Fl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = h, Fl.browser = function(N) {
    return { $$typeof: A, _reason: N };
  }, Fl.createPortal = function(N, S) {
    var M = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(H(299));
    return Il(N, S, null, M);
  }, Fl.flushSync = function(N) {
    var S = bl.T, M = h.p;
    try {
      if (bl.T = null, h.p = 2, N) return N();
    } finally {
      bl.T = S, h.p = M, h.d.f();
    }
  }, Fl.preconnect = function(N, S) {
    typeof N == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, h.d.C(N, S));
  }, Fl.prefetchDNS = function(N) {
    typeof N == "string" && h.d.D(N);
  }, Fl.preinit = function(N, S) {
    if (typeof N == "string" && S && typeof S.as == "string") {
      var M = S.as, $ = Ml(M, S.crossOrigin), Tl = typeof S.integrity == "string" ? S.integrity : void 0, zl = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      M === "style" ? h.d.S(
        N,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: $,
          integrity: Tl,
          fetchPriority: zl
        }
      ) : M === "script" && h.d.X(N, {
        crossOrigin: $,
        integrity: Tl,
        fetchPriority: zl,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, Fl.preinitModule = function(N, S) {
    if (typeof N == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var M = Ml(
            S.as,
            S.crossOrigin
          );
          h.d.M(N, {
            crossOrigin: M,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && h.d.M(N);
  }, Fl.preload = function(N, S) {
    if (typeof N == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var M = S.as, $ = Ml(M, S.crossOrigin);
      h.d.L(N, M, {
        crossOrigin: $,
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
  }, Fl.preloadModule = function(N, S) {
    if (typeof N == "string")
      if (S) {
        var M = Ml(S.as, S.crossOrigin);
        h.d.m(N, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: M,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else h.d.m(N);
  }, Fl.requestFormReset = function(N) {
    h.d.r(N);
  }, Fl.unstable_batchedUpdates = function(N, S) {
    return N(S);
  }, Fl.useFormState = function(N, S, M) {
    return bl.H.useFormState(N, S, M);
  }, Fl.useFormStatus = function() {
    return bl.H.useHostTransitionStatus();
  }, Fl.version = "19.3.1", Fl;
}
var fv;
function y1() {
  if (fv) return Uo.exports;
  fv = 1;
  function E() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(E);
      } catch (H) {
        console.error(H);
      }
  }
  return E(), Uo.exports = v1(), Uo.exports;
}
var ov;
function d1() {
  if (ov) return rn;
  ov = 1;
  var E = s1(), H = Ro(), B = y1();
  function h(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function Ol(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function A(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function il(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Il(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function bl(l) {
    if (A(l) !== l)
      throw Error(h(188));
  }
  function Ml(l) {
    var t = l.alternate;
    if (!t) {
      if (t = A(l), t === null) throw Error(h(188));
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
          if (n === e) return bl(u), l;
          if (n === a) return bl(u), t;
          n = n.sibling;
        }
        throw Error(h(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var i = !1, c = u.child; c; ) {
          if (c === e) {
            i = !0, e = u, a = n;
            break;
          }
          if (c === a) {
            i = !0, a = u, e = n;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = n.child; c; ) {
            if (c === e) {
              i = !0, e = n, a = u;
              break;
            }
            if (c === a) {
              i = !0, a = n, e = u;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(h(189));
        }
      }
      if (e.alternate !== a) throw Error(h(190));
    }
    if (e.tag !== 3) throw Error(h(188));
    return e.stateNode.current === e ? l : t;
  }
  function N(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = N(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function S(l, t, e, a, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && S(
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
  function M(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function $(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function Tl(l) {
    var t = [null, null], e = M(l);
    return e === null || zl(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function zl(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && zl(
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
        throw Error(h(559));
    }
  }
  var Wl = null, Pl = null;
  function ut(l, t, e) {
    return l === e ? !0 : l === t ? (Wl = l, !0) : !1;
  }
  function Dl(l, t, e) {
    return l === e ? (Pl = l, !1) : l === t ? (Pl !== null && (Wl = l), !0) : !1;
  }
  function Yl(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function mt(l, t, e) {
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
  var K = Object.assign, el = /* @__PURE__ */ Symbol.for("react.element"), xt = /* @__PURE__ */ Symbol.for("react.transitional.element"), Ot = /* @__PURE__ */ Symbol.for("react.portal"), Nt = /* @__PURE__ */ Symbol.for("react.fragment"), st = /* @__PURE__ */ Symbol.for("react.strict_mode"), Te = /* @__PURE__ */ Symbol.for("react.profiler"), Ie = /* @__PURE__ */ Symbol.for("react.consumer"), Bl = /* @__PURE__ */ Symbol.for("react.context"), p = /* @__PURE__ */ Symbol.for("react.forward_ref"), j = /* @__PURE__ */ Symbol.for("react.suspense"), X = /* @__PURE__ */ Symbol.for("react.suspense_list"), yl = /* @__PURE__ */ Symbol.for("react.memo"), cl = /* @__PURE__ */ Symbol.for("react.lazy"), Bt = /* @__PURE__ */ Symbol.for("react.activity"), ue = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Pe = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), r = /* @__PURE__ */ Symbol.for("react.view_transition"), _ = /* @__PURE__ */ Symbol.for("react.recoverable"), q = Symbol.iterator;
  function Y(l) {
    return l === null || typeof l != "object" ? null : (l = q && l[q] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var P = /* @__PURE__ */ Symbol.for("react.client.reference");
  function ll(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === P ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Nt:
        return "Fragment";
      case Te:
        return "Profiler";
      case st:
        return "StrictMode";
      case j:
        return "Suspense";
      case X:
        return "SuspenseList";
      case Bt:
        return "Activity";
      case r:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Ot:
          return "Portal";
        case Bl:
          return l.displayName || "Context";
        case Ie:
          return (l._context.displayName || "Context") + ".Consumer";
        case p:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case yl:
          return t = l.displayName || null, t !== null ? t : ll(l.type) || "Memo";
        case cl:
          t = l._payload, l = l._init;
          try {
            return ll(l(t));
          } catch {
          }
      }
    return null;
  }
  var al = Array.isArray, U = H.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Q = B.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ne = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Li = [], _a = -1;
  function Lt(l) {
    return { current: l };
  }
  function Vl(l) {
    0 > _a || (l.current = Li[_a], Li[_a] = null, _a--);
  }
  function hl(l, t) {
    _a++, Li[_a] = l.current, l.current = t;
  }
  var Kt = Lt(null), du = Lt(null), ze = Lt(null), sn = Lt(null);
  function vn(l, t) {
    switch (hl(ze, t), hl(du, l), hl(Kt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? s0(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = s0(t), l = v0(t, l);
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
    Vl(Kt), hl(Kt, l);
  }
  function Oa() {
    Vl(Kt), Vl(du), Vl(ze);
  }
  function Ki(l) {
    var t = l.memoizedState;
    t !== null && (mu._currentValue = t.memoizedState, hl(sn, l)), t = Kt.current;
    var e = v0(t, l.type);
    t !== e && (hl(du, l), hl(Kt, e));
  }
  function yn(l) {
    du.current === l && (Vl(Kt), Vl(du)), sn.current === l && (Vl(sn), mu._currentValue = ne);
  }
  var Ji, Ho;
  function _e(l) {
    if (Ji === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Ji = t && t[1] || "", Ho = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ji + l + Ho;
  }
  var wi = !1;
  function $i(l, t) {
    if (!l || wi) return "";
    wi = !0;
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
                  var m = O;
                }
                Reflect.construct(l, [], T);
              } else {
                try {
                  T.call();
                } catch (O) {
                  m = O;
                }
                T = !1;
                try {
                  var d = Object.getOwnPropertyDescriptor(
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
                  T && (d !== void 0 ? Object.defineProperty(l.prototype, "props", d) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                m = O;
              }
              (T = l()) && typeof T.catch == "function" && T.catch(function() {
              });
            }
          } catch (O) {
            if (O && m && typeof O.stack == "string")
              return [O.stack, m.stack];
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
      var n = a.DetermineComponentFrameRoot(), i = n[0], c = n[1];
      if (i && c) {
        var f = i.split(`
`), v = c.split(`
`);
        for (u = a = 0; a < f.length && !f[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < v.length && !v[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === f.length || u === v.length)
          for (a = f.length - 1, u = v.length - 1; 1 <= a && 0 <= u && f[a] !== v[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (f[a] !== v[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || f[a] !== v[u]) {
                  var g = `
` + f[a].replace(" at new ", " at ");
                  return l.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", l.displayName)), g;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      wi = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? _e(e) : "";
  }
  function vv(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return _e(l.type);
      case 16:
        return _e("Lazy");
      case 13:
        return l.child !== t && t !== null ? _e("Suspense Fallback") : _e("Suspense");
      case 19:
        return _e("SuspenseList");
      case 0:
      case 15:
        return $i(l.type, !1);
      case 11:
        return $i(l.type.render, !1);
      case 1:
        return $i(l.type, !0);
      case 31:
        return _e("Activity");
      case 30:
        return _e("ViewTransition");
      default:
        return "";
    }
  }
  function qo(l) {
    try {
      var t = "", e = null;
      do
        t += vv(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Fi = Object.prototype.hasOwnProperty, Wi = E.unstable_scheduleCallback, ki = E.unstable_cancelCallback, yv = E.unstable_shouldYield, dv = E.unstable_requestPaint, vt = E.unstable_now, hv = E.unstable_getCurrentPriorityLevel, Yo = E.unstable_ImmediatePriority, Bo = E.unstable_UserBlockingPriority, dn = E.unstable_NormalPriority, gv = E.unstable_LowPriority, Go = E.unstable_IdlePriority, Sv = E.log, Ev = E.unstable_setDisableYieldValue, hu = null, yt = null;
  function Oe(l) {
    if (typeof Sv == "function" && Ev(l), yt && typeof yt.setStrictMode == "function")
      try {
        yt.setStrictMode(hu, l);
      } catch {
      }
  }
  var dt = Math.clz32 ? Math.clz32 : zv, bv = Math.log, Tv = Math.LN2;
  function zv(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (bv(l) / Tv | 0) | 0;
  }
  var hn = 256, gn = 262144, Sn = 4194304;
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
  function En(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~n, a !== 0 ? u = la(a) : (i &= c, i !== 0 ? u = la(i) : e || (e = c & ~l, e !== 0 && (u = la(e))))) : (c = a & ~n, c !== 0 ? u = la(c) : i !== 0 ? u = la(i) : e || (e = a & ~l, e !== 0 && (u = la(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function gu(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function jo(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - dt(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function _v(l, t) {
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
  function Xo() {
    var l = Sn;
    return Sn <<= 1, (Sn & 62914560) === 0 && (Sn = 4194304), l;
  }
  function Ii(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function Su(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function Ov(l, t, e, a, u, n) {
    var i = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var c = l.entanglements, f = l.expirationTimes, v = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var g = 31 - dt(e), T = 1 << g;
      c[g] = 0, f[g] = -1;
      var m = v[g];
      if (m !== null)
        for (v[g] = null, g = 0; g < m.length; g++) {
          var d = m[g];
          d !== null && (d.lane &= -536870913);
        }
      e &= ~T;
    }
    a !== 0 && Qo(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Qo(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - dt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Zo(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - dt(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function Vo(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : Pi(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function Pi(l) {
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
  function lc(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function xo() {
    var l = Q.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : W0(l.type));
  }
  function Lo(l, t) {
    var e = Q.p;
    try {
      return Q.p = l, t();
    } finally {
      Q.p = e;
    }
  }
  var ie = Math.random().toString(36).slice(2), xl = "__reactFiber$" + ie, nt = "__reactProps$" + ie, Na = "__reactContainer$" + ie, Ko = "__reactEvents$" + ie, Nv = "__reactListeners$" + ie, Av = "__reactHandles$" + ie, Jo = "__reactResources$" + ie, Eu = "__reactMarker$" + ie, bn = "__reactLoad$" + ie;
  function Tn(l) {
    delete l[xl], delete l[nt], delete l[Nv], delete l[Av];
  }
  function ta(l) {
    var t;
    if (t = l[xl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Na] || e[xl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = C0(l); l !== null; ) {
            if (e = l[xl]) return e;
            l = C0(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function Aa(l) {
    if (l = l[xl] || l[Na]) {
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
  function pa(l) {
    var t = l[Jo];
    return t || (t = l[Jo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Gl(l) {
    l[Eu] = !0;
  }
  function wo(l) {
    l[bn] = void 0;
  }
  var $o = /* @__PURE__ */ new Set(), Fo = {};
  function ea(l, t) {
    Ma(l, t), Ma(l + "Capture", t);
  }
  function Ma(l, t) {
    for (Fo[l] = t, l = 0; l < t.length; l++)
      $o.add(t[l]);
  }
  var pv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Wo = {}, ko = {};
  function Mv(l) {
    return Fi.call(ko, l) ? !0 : Fi.call(Wo, l) ? !1 : pv.test(l) ? ko[l] = !0 : (Wo[l] = !0, !1);
  }
  var tl = !1;
  function Io() {
    var l = tl;
    return tl = !1, l;
  }
  function zn(l, t, e) {
    if (Mv(t))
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
  function _n(l, t, e) {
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
  function ce(l, t, e, a) {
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
  function ht(l) {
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
  function Dv(l, t, e) {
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
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function tc(l) {
    if (!l._valueTracker) {
      var t = Po(l) ? "checked" : "value";
      l._valueTracker = Dv(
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
  var Cv = /[\n"\\]/g;
  function At(l) {
    return l.replace(
      Cv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ec(l, t, e, a, u, n, i, c) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + ht(t)) : l.value !== "" + ht(t) && (l.value = "" + ht(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? ac(l, ht(l.value)) : ac(l, ht(t)) : e != null ? ac(l, ht(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + ht(c) : l.removeAttribute("name");
  }
  function tr(l, t, e, a, u, n, i, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        tc(l);
        return;
      }
      e = e != null ? "" + ht(e) : "", t = t != null ? "" + ht(t) : e, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = c ? l.checked : !!a, l.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), tc(l);
  }
  function ac(l, t) {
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
      for (e = "" + ht(e), t = null, u = 0; u < l.length; u++) {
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
    if (t != null && (t = "" + ht(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + ht(e) : "";
  }
  function ar(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(h(92));
        if (al(a)) {
          if (1 < a.length) throw Error(h(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = ht(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), tc(l);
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
  var Uv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function ur(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || Uv.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function nr(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(h(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", tl = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (ur(l, u, a), tl = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && ur(l, n, t[n]);
  }
  function uc(l) {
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
  var Rv = /* @__PURE__ */ new Map([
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
  ]), Hv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function On(l) {
    return Hv.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Jt() {
  }
  var nc = null;
  function ic(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Ua = null, Ra = null;
  function ir(l) {
    var t = Aa(l);
    if (t && (l = t.stateNode)) {
      var e = l[nt] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (ec(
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
              'input[name="' + At(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[nt] || null;
                if (!u) throw Error(h(90));
                ec(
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
          t = e.value, t != null && Da(l, !!e.multiple, t, !1);
      }
    }
  }
  var cc = !1;
  function cr(l, t, e) {
    if (cc) return l(t, e);
    cc = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (cc = !1, (Ua !== null || Ra !== null) && (Oi(), Ua && (t = Ua, l = Ra, Ra = Ua = null, ir(t), l)))
        for (t = 0; t < l.length; t++) ir(l[t]);
    }
  }
  function Tu(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[nt] || null;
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
  var fe = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), fc = !1;
  if (fe)
    try {
      var zu = {};
      Object.defineProperty(zu, "passive", {
        get: function() {
          fc = !0;
        }
      }), window.addEventListener("test", zu, zu), window.removeEventListener("test", zu, zu);
    } catch {
      fc = !1;
    }
  var Ne = null, oc = null, Nn = null;
  function fr() {
    if (Nn) return Nn;
    var l, t = oc, e = t.length, a, u = "value" in Ne ? Ne.value : Ne.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var i = e - l;
    for (a = 1; a <= i && t[e - a] === u[n - a]; a++) ;
    return Nn = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function An(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function pn() {
    return !0;
  }
  function or() {
    return !1;
  }
  function lt(l) {
    function t(e, a, u, n, i) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (e = l[c], this[c] = e ? e(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? pn : or, this.isPropagationStopped = or, this;
    }
    return K(t.prototype, {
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
  var Ae = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Mn = lt(Ae), _u = K({}, Ae, { view: 0, detail: 0 }), qv = lt(_u), rc, mc, Ou, Dn = K({}, _u, {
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
    getModifierState: vc,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Ou && (Ou && l.type === "mousemove" ? (rc = l.screenX - Ou.screenX, mc = l.screenY - Ou.screenY) : mc = rc = 0, Ou = l), rc);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : mc;
    }
  }), rr = lt(Dn), Yv = K({}, Dn, { dataTransfer: 0 }), Bv = lt(Yv), Gv = K({}, _u, { relatedTarget: 0 }), sc = lt(Gv), jv = K({}, Ae, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Xv = lt(jv), Qv = K({}, Ae, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Zv = lt(Qv), Vv = K({}, Ae, { data: 0 }), mr = lt(Vv), xv = {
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
  }, Lv = {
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
  }, Kv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Jv(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Kv[l]) ? !!t[l] : !1;
  }
  function vc() {
    return Jv;
  }
  var wv = K({}, _u, {
    key: function(l) {
      if (l.key) {
        var t = xv[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = An(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Lv[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: vc,
    charCode: function(l) {
      return l.type === "keypress" ? An(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? An(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), $v = lt(wv), Fv = K({}, Dn, {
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
  }), sr = lt(Fv), Wv = K({}, Ae, { submitter: 0 }), kv = lt(Wv), Iv = K({}, _u, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: vc
  }), Pv = lt(Iv), ly = K({}, Ae, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ty = lt(ly), ey = K({}, Dn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ay = lt(ey), uy = K({}, Ae, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ny = lt(uy), iy = [9, 13, 27, 32], yc = fe && "CompositionEvent" in window, Nu = null;
  fe && "documentMode" in document && (Nu = document.documentMode);
  var cy = fe && "TextEvent" in window && !Nu, vr = fe && (!yc || Nu && 8 < Nu && 11 >= Nu), yr = " ", dr = !1;
  function hr(l, t) {
    switch (l) {
      case "keyup":
        return iy.indexOf(t.keyCode) !== -1;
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
  var Ha = !1;
  function fy(l, t) {
    switch (l) {
      case "compositionend":
        return gr(t);
      case "keypress":
        return t.which !== 32 ? null : (dr = !0, yr);
      case "textInput":
        return l = t.data, l === yr && dr ? null : l;
      default:
        return null;
    }
  }
  function oy(l, t) {
    if (Ha)
      return l === "compositionend" || !yc && hr(l, t) ? (l = fr(), Nn = oc = Ne = null, Ha = !1, l) : null;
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
  var ry = {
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
  function Sr(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!ry[l.type] : t === "textarea";
  }
  function Er(l, t, e, a) {
    Ua ? Ra ? Ra.push(a) : Ra = [a] : Ua = a, t = Ci(t, "onChange"), 0 < t.length && (e = new Mn(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var Au = null, pu = null;
  function my(l) {
    i0(l, 0);
  }
  function Cn(l) {
    var t = bu(l);
    if (lr(t)) return l;
  }
  function br(l, t) {
    if (l === "change") return t;
  }
  var Tr = !1;
  if (fe) {
    var dc;
    if (fe) {
      var hc = "oninput" in document;
      if (!hc) {
        var zr = document.createElement("div");
        zr.setAttribute("oninput", "return;"), hc = typeof zr.oninput == "function";
      }
      dc = hc;
    } else dc = !1;
    Tr = dc && (!document.documentMode || 9 < document.documentMode);
  }
  function _r() {
    Au && (Au.detachEvent("onpropertychange", Or), pu = Au = null);
  }
  function Or(l) {
    if (l.propertyName === "value" && Cn(pu)) {
      var t = [];
      Er(
        t,
        pu,
        l,
        ic(l)
      ), cr(my, t);
    }
  }
  function sy(l, t, e) {
    l === "focusin" ? (_r(), Au = t, pu = e, Au.attachEvent("onpropertychange", Or)) : l === "focusout" && _r();
  }
  function vy(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Cn(pu);
  }
  function yy(l, t) {
    if (l === "click") return Cn(t);
  }
  function dy(l, t) {
    if (l === "input" || l === "change")
      return Cn(t);
  }
  function hy(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var gt = typeof Object.is == "function" ? Object.is : hy;
  function Mu(l, t) {
    if (gt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Fi.call(t, u) || !gt(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function gc(l) {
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
  function Ar(l, t) {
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
  function pr(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? pr(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Mr(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = gc(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = gc(l.document);
    }
    return t;
  }
  function Sc(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var gy = fe && "documentMode" in document && 11 >= document.documentMode, qa = null, Ec = null, Du = null, bc = !1;
  function Dr(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    bc || qa == null || qa !== gc(a) || (a = qa, "selectionStart" in a && Sc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Du && Mu(Du, a) || (Du = a, a = Ci(Ec, "onSelect"), 0 < a.length && (t = new Mn(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = qa)));
  }
  function aa(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Ya = {
    animationend: aa("Animation", "AnimationEnd"),
    animationiteration: aa("Animation", "AnimationIteration"),
    animationstart: aa("Animation", "AnimationStart"),
    transitionrun: aa("Transition", "TransitionRun"),
    transitionstart: aa("Transition", "TransitionStart"),
    transitioncancel: aa("Transition", "TransitionCancel"),
    transitionend: aa("Transition", "TransitionEnd")
  }, Tc = {}, Cr = {};
  fe && (Cr = document.createElement("div").style, "AnimationEvent" in window || (delete Ya.animationend.animation, delete Ya.animationiteration.animation, delete Ya.animationstart.animation), "TransitionEvent" in window || delete Ya.transitionend.transition);
  function ua(l) {
    if (Tc[l]) return Tc[l];
    if (!Ya[l]) return l;
    var t = Ya[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in Cr)
        return Tc[l] = t[e];
    return l;
  }
  var Ur = ua("animationend"), Rr = ua("animationiteration"), Hr = ua("animationstart"), Sy = ua("transitionrun"), Ey = ua("transitionstart"), by = ua("transitioncancel"), qr = ua("transitionend"), Yr = /* @__PURE__ */ new Map(), zc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  zc.push("scrollEnd");
  function Gt(l, t) {
    Yr.set(l, t), ea(t, [l]);
  }
  var Ty = 0;
  function oe(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Zt.identifierPrefix;
    var e = Ty++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function Br(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = tu;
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
  function re(l, t) {
    return l = Br(l), t = Br(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var Un = typeof reportError == "function" ? reportError : function(l) {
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
  }, pt = [], Ba = 0, _c = 0;
  function Rn() {
    for (var l = Ba, t = _c = Ba = 0; t < l; ) {
      var e = pt[t];
      pt[t++] = null;
      var a = pt[t];
      pt[t++] = null;
      var u = pt[t];
      pt[t++] = null;
      var n = pt[t];
      if (pt[t++] = null, a !== null && u !== null) {
        var i = a.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
      }
      n !== 0 && Gr(e, u, n);
    }
  }
  function Hn(l, t, e, a) {
    pt[Ba++] = l, pt[Ba++] = t, pt[Ba++] = e, pt[Ba++] = a, _c |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Oc(l, t, e, a) {
    return Hn(l, t, e, a), qn(l);
  }
  function na(l, t) {
    return Hn(l, null, null, t), qn(l);
  }
  function Gr(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - dt(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function qn(l) {
    if (50 < ku)
      throw ku = 0, _i = null, Error(h(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ga = {};
  function zy(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function it(l, t, e, a) {
    return new zy(l, t, e, a);
  }
  function Nc(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function me(l, t) {
    var e = l.alternate;
    return e === null ? (e = it(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function jr(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Yn(l, t, e, a, u, n) {
    var i = 0;
    if (a = l, typeof a == "function") Nc(a) && (i = 1);
    else if (typeof a == "string")
      i = Wd(
        l,
        e,
        Kt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Bt:
          return l = it(31, e, t, u), l.elementType = Bt, l.lanes = n, l;
        case Nt:
          return ia(e.children, u, n, t);
        case st:
          i = 8, u |= 24;
          break;
        case Te:
          return l = it(12, e, t, u | 2), l.elementType = Te, l.lanes = n, l;
        case j:
          return l = it(13, e, t, u), l.elementType = j, l.lanes = n, l;
        case X:
          return l = it(19, e, t, u), l.elementType = X, l.lanes = n, l;
        case ue:
        case r:
          return l = u | 32, l = it(30, e, t, l), l.elementType = r, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Bl:
                i = 10;
                break l;
              case Ie:
                i = 9;
                break l;
              case p:
                i = 11;
                break l;
              case yl:
                i = 14;
                break l;
              case cl:
                i = 16, a = null;
                break l;
            }
          i = 29, e = Error(
            h(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = it(i, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ia(l, t, e, a) {
    return l = it(7, l, a, t), l.lanes = e, l;
  }
  function Ac(l, t, e) {
    return l = it(6, l, null, t), l.lanes = e, l;
  }
  function Xr(l) {
    var t = it(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function pc(l, t, e) {
    return t = it(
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
  var Qr = /* @__PURE__ */ new WeakMap();
  function Mt(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = Qr.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: qo(t)
      }, Qr.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: qo(t)
    };
  }
  var ja = [], Xa = 0, Bn = null, Cu = 0, Dt = [], Ct = 0, pe = null, wt = 1, $t = "";
  function se(l, t) {
    ja[Xa++] = Cu, ja[Xa++] = Bn, Bn = l, Cu = t;
  }
  function Zr(l, t, e) {
    Dt[Ct++] = wt, Dt[Ct++] = $t, Dt[Ct++] = pe, pe = l;
    var a = wt;
    l = $t;
    var u = 32 - dt(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - dt(t) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, wt = 1 << 32 - dt(t) + u | e << u | a, $t = n + l;
    } else
      wt = 1 << n | e << u | a, $t = l;
  }
  function Gn(l) {
    l.return !== null && (se(l, 1), Zr(l, 1, 0));
  }
  function Mc(l) {
    for (; l === Bn; )
      Bn = ja[--Xa], ja[Xa] = null, Cu = ja[--Xa], ja[Xa] = null;
    for (; l === pe; )
      pe = Dt[--Ct], Dt[Ct] = null, $t = Dt[--Ct], Dt[Ct] = null, wt = Dt[--Ct], Dt[Ct] = null;
  }
  function Vr(l, t) {
    Dt[Ct++] = wt, Dt[Ct++] = $t, Dt[Ct++] = pe, wt = t.id, $t = t.overflow, pe = l;
  }
  var jl = null, gl = null, L = !1, Me = null, Ut = !1, Dc = Error(h(519));
  function De(l) {
    var t = Error(
      h(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Uu(Mt(t, l)), Dc;
  }
  function xr(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[xl] = l, t[nt] = a, e) {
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
        for (e = 0; e < Pu.length; e++)
          w(Pu[e], t);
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
        w("invalid", t), tr(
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
        w("invalid", t), ar(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || r0(t.textContent, e) ? (a.popover != null && (w("beforetoggle", t), w("toggle", t)), a.onScroll != null && w("scroll", t), a.onScrollEnd != null && w("scrollend", t), a.onClick != null && (t.onclick = Jt), t = !0) : t = !1, t || De(l, !0);
  }
  function jn(l) {
    for (jl = l.return; jl; )
      switch (jl.tag) {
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
          jl = jl.return;
      }
  }
  function Qa(l) {
    if (l !== jl) return !1;
    if (!L) return jn(l), L = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || io(l.type, l.memoizedProps)), e = !e), e && gl && De(l), jn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(h(317));
      gl = D0(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(h(317));
      gl = D0(l);
    } else
      t === 27 ? (t = gl, Ke(l.type) ? (l = ho, ho = null, gl = l) : gl = t) : gl = jl ? Ht(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ca() {
    gl = jl = null, L = !1;
  }
  function Cc() {
    var l = Me;
    return l !== null && (ot === null ? ot = l : ot.push.apply(
      ot,
      l
    ), Me = null), l;
  }
  function Uu(l) {
    Me === null ? Me = [l] : Me.push(l);
  }
  var Uc = Lt(null), fa = null, ve = null;
  function Ce(l, t, e) {
    hl(Uc, t._currentValue), t._currentValue = e;
  }
  function ye(l) {
    l._currentValue = Uc.current, Vl(Uc);
  }
  function Xn(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Rc(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var c = n;
          n = u;
          for (var f = 0; f < t.length; f++)
            if (c.context === t[f]) {
              n.lanes |= e, c = n.alternate, c !== null && (c.lanes |= e), Xn(
                n.return,
                e,
                l
              ), a || (i = null);
              break l;
            }
          n = c.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(h(341));
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Xn(i, e, l), i = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, i = u.alternate, i !== null && (i.lanes |= e), Xn(
          u.return,
          e,
          l
        ), i = u.child, i = i !== null ? i.sibling : null) : i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (u = i.sibling, u !== null) {
            u.return = i.return, i = u;
            break;
          }
          i = i.return;
        }
      u = i;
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
        var i = u.alternate;
        if (i === null) throw Error(h(387));
        if (i = i.memoizedProps, i !== null) {
          var c = u.type;
          gt(u.pendingProps.value, i.value) || (l !== null ? l.push(c) : l = [c]);
        }
      } else if (u === sn.current) {
        if (i = u.alternate, i === null) throw Error(h(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(mu) : l = [mu]);
      }
      u = u.return;
    }
    return l !== null && Rc(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function Qn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!gt(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function ra(l) {
    fa = l, ve = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Ll(l) {
    return Lr(fa, l);
  }
  function Zn(l, t) {
    return fa === null && ra(l), Lr(l, t);
  }
  function Lr(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, ve === null) {
      if (l === null) throw Error(h(308));
      ve = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else ve = ve.next = t;
    return e;
  }
  var _y = typeof AbortController < "u" ? AbortController : function() {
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
  }, Oy = E.unstable_scheduleCallback, Ny = E.unstable_NormalPriority, Cl = {
    $$typeof: Bl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Hc() {
    return {
      controller: new _y(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ru(l) {
    l.refCount--, l.refCount === 0 && Oy(Ny, function() {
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
  var Hu = null;
  function Ay(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var qu = null, qc = 0, ma = 0, Za = null;
  function py(l, t) {
    if (qu === null) {
      var e = qu = [];
      qc = 0, ma = kf(), Za = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return qc++, t.then(Jr, Jr), t;
  }
  function Jr() {
    if (--qc === 0 && (Hu = null, qu !== null)) {
      Za !== null && (Za.status = "fulfilled");
      var l = qu;
      qu = null, ma = 0, Za = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function My(l, t) {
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
  var wr = U.S;
  U.S = function(l, t) {
    if (Xs = vt(), typeof t == "object" && t !== null && typeof t.then == "function" && py(l, t), Hu !== null)
      for (var e = nu; e !== null; )
        Kr(e, Hu), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = nu; a !== null; )
        Kr(a, e), a = a.next;
      if (ma !== 0) {
        a = Hu, a === null && (a = Hu = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    wr !== null && wr(l, t);
  };
  var sa = Lt(null);
  function Yc() {
    var l = sa.current;
    return l !== null ? l : dl.pooledCache;
  }
  function Vn(l, t) {
    t === null ? hl(sa, sa.current) : hl(sa, t.pool);
  }
  function $r() {
    var l = Yc();
    return l === null ? null : { parent: Cl._currentValue, pool: l };
  }
  var Va = Error(h(460)), Bc = Error(h(474)), xn = Error(h(542)), Ln = { then: function() {
  } };
  function Fr(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Wr(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Jt, Jt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Ir(l), l === void 0 && !("reason" in t) ? Error(h(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Jt, Jt);
        else {
          if (l = dl, l !== null && 100 < l.shellSuspendCounter)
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
            throw l = t.reason, Ir(l), l;
        }
        throw ya = t, Va;
    }
  }
  function va(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (ya = e, Va) : e;
    }
  }
  var ya = null;
  function kr() {
    if (ya === null) throw Error(h(459));
    var l = ya;
    return ya = null, l;
  }
  function Ir(l) {
    if (l === Va || l === xn)
      throw Error(h(483));
  }
  var xa = null, Yu = 0;
  function Kn(l) {
    var t = Yu;
    return Yu += 1, xa === null && (xa = []), Wr(xa, l, t);
  }
  function Ue(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Jn(l, t) {
    throw t.$$typeof === el ? Error(h(525)) : (l = Object.prototype.toString.call(t), Error(
      h(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function Pr(l) {
    function t(s, o) {
      if (l) {
        var y = s.deletions;
        y === null ? (s.deletions = [o], s.flags |= 16) : y.push(o);
      }
    }
    function e(s, o) {
      if (!l) return null;
      for (; o !== null; )
        t(s, o), o = o.sibling;
      return null;
    }
    function a(s) {
      for (var o = /* @__PURE__ */ new Map(); s !== null; )
        s.key === null ? o.set(s.index, s) : o.set(s.key, s), s = s.sibling;
      return o;
    }
    function u(s, o) {
      return s = me(s, o), s.index = 0, s.sibling = null, s;
    }
    function n(s, o, y) {
      return s.index = y, l ? (y = s.alternate, y !== null ? (y = y.index, y < o ? (s.flags |= 2, o) : y) : (s.flags |= 134217730, o)) : (s.flags |= 1048576, o);
    }
    function i(s) {
      return l && s.alternate === null && (s.flags |= 134217730), s;
    }
    function c(s, o, y, b) {
      return o === null || o.tag !== 6 ? (o = Ac(y, s.mode, b), o.return = s, o) : (o = u(o, y), o.return = s, o);
    }
    function f(s, o, y, b) {
      var D = y.type;
      return D === Nt ? (s = g(
        s,
        o,
        y.props.children,
        b,
        y.key
      ), Ue(s, y), s) : o !== null && (o.elementType === D || typeof D == "object" && D !== null && D.$$typeof === cl && va(D) === o.type) ? (o = u(o, y.props), Ue(o, y), o.return = s, o) : (o = Yn(
        y.type,
        y.key,
        y.props,
        null,
        s.mode,
        b
      ), Ue(o, y), o.return = s, o);
    }
    function v(s, o, y, b) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== y.containerInfo || o.stateNode.implementation !== y.implementation ? (o = pc(y, s.mode, b), o.return = s, o) : (o = u(o, y.children || []), o.return = s, o);
    }
    function g(s, o, y, b, D) {
      return o === null || o.tag !== 7 ? (o = ia(
        y,
        s.mode,
        b,
        D
      ), o.return = s, o) : (o = u(o, y), o.return = s, o);
    }
    function T(s, o, y) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = Ac(
          "" + o,
          s.mode,
          y
        ), o.return = s, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case xt:
            return y = Yn(
              o.type,
              o.key,
              o.props,
              null,
              s.mode,
              y
            ), Ue(y, o), y.return = s, y;
          case Ot:
            return o = pc(
              o,
              s.mode,
              y
            ), o.return = s, o;
          case cl:
            return o = va(o), T(s, o, y);
        }
        if (al(o) || Y(o))
          return o = ia(
            o,
            s.mode,
            y,
            null
          ), o.return = s, o;
        if (typeof o.then == "function")
          return T(s, Kn(o), y);
        if (o.$$typeof === Bl)
          return T(
            s,
            Zn(s, o),
            y
          );
        Jn(s, o);
      }
      return null;
    }
    function m(s, o, y, b) {
      var D = o !== null ? o.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return D !== null ? null : c(s, o, "" + y, b);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case xt:
            return y.key === D ? f(s, o, y, b) : null;
          case Ot:
            return y.key === D ? v(s, o, y, b) : null;
          case cl:
            return y = va(y), m(s, o, y, b);
        }
        if (al(y) || Y(y))
          return D !== null ? null : g(s, o, y, b, null);
        if (typeof y.then == "function")
          return m(
            s,
            o,
            Kn(y),
            b
          );
        if (y.$$typeof === Bl)
          return m(
            s,
            o,
            Zn(s, y),
            b
          );
        Jn(s, y);
      }
      return null;
    }
    function d(s, o, y, b, D) {
      if (typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint")
        return s = s.get(y) || null, c(o, s, "" + b, D);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case xt:
            return s = s.get(
              b.key === null ? y : b.key
            ) || null, f(o, s, b, D);
          case Ot:
            return s = s.get(
              b.key === null ? y : b.key
            ) || null, v(o, s, b, D);
          case cl:
            return b = va(b), d(
              s,
              o,
              y,
              b,
              D
            );
        }
        if (al(b) || Y(b))
          return s = s.get(y) || null, g(o, s, b, D, null);
        if (typeof b.then == "function")
          return d(
            s,
            o,
            y,
            Kn(b),
            D
          );
        if (b.$$typeof === Bl)
          return d(
            s,
            o,
            y,
            Zn(o, b),
            D
          );
        Jn(o, b);
      }
      return null;
    }
    function O(s, o, y, b) {
      for (var D = null, W = null, R = o, G = o = 0, Hl = null; R !== null && G < y.length; G++) {
        R.index > G ? (Hl = R, R = null) : Hl = R.sibling;
        var I = m(
          s,
          R,
          y[G],
          b
        );
        if (I === null) {
          R === null && (R = Hl);
          break;
        }
        l && R && I.alternate === null && t(s, R), o = n(I, o, G), W === null ? D = I : W.sibling = I, W = I, R = Hl;
      }
      if (G === y.length)
        return e(s, R), L && se(s, G), D;
      if (R === null) {
        for (; G < y.length; G++)
          R = T(s, y[G], b), R !== null && (o = n(
            R,
            o,
            G
          ), W === null ? D = R : W.sibling = R, W = R);
        return L && se(s, G), D;
      }
      for (R = a(R); G < y.length; G++)
        Hl = d(
          R,
          s,
          G,
          y[G],
          b
        ), Hl !== null && (l && (I = Hl.alternate, I !== null && R.delete(I.key === null ? G : I.key)), o = n(
          Hl,
          o,
          G
        ), W === null ? D = Hl : W.sibling = Hl, W = Hl);
      return l && R.forEach(function(We) {
        return t(s, We);
      }), L && se(s, G), D;
    }
    function C(s, o, y, b) {
      if (y == null) throw Error(h(151));
      for (var D = null, W = null, R = o, G = o = 0, Hl = null, I = y.next(); R !== null && !I.done; G++, I = y.next()) {
        R.index > G ? (Hl = R, R = null) : Hl = R.sibling;
        var We = m(s, R, I.value, b);
        if (We === null) {
          R === null && (R = Hl);
          break;
        }
        l && R && We.alternate === null && t(s, R), o = n(We, o, G), W === null ? D = We : W.sibling = We, W = We, R = Hl;
      }
      if (I.done)
        return e(s, R), L && se(s, G), D;
      if (R === null) {
        for (; !I.done; G++, I = y.next())
          I = T(s, I.value, b), I !== null && (o = n(I, o, G), W === null ? D = I : W.sibling = I, W = I);
        return L && se(s, G), D;
      }
      for (R = a(R); !I.done; G++, I = y.next())
        I = d(R, s, G, I.value, b), I !== null && (l && (Hl = I.alternate, Hl !== null && R.delete(
          Hl.key === null ? G : Hl.key
        )), o = n(I, o, G), W === null ? D = I : W.sibling = I, W = I);
      return l && R.forEach(function(f1) {
        return t(s, f1);
      }), L && se(s, G), D;
    }
    function x(s, o, y, b) {
      if (typeof y == "object" && y !== null && y.type === Nt && y.key === null && y.props.ref === void 0 && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case xt:
            l: {
              for (var D = y.key; o !== null; ) {
                if (o.key === D) {
                  if (D = y.type, D === Nt) {
                    if (o.tag === 7) {
                      e(
                        s,
                        o.sibling
                      ), b = u(
                        o,
                        y.props.children
                      ), Ue(b, y), b.return = s, s = b;
                      break l;
                    }
                  } else if (o.elementType === D || typeof D == "object" && D !== null && D.$$typeof === cl && va(D) === o.type) {
                    e(
                      s,
                      o.sibling
                    ), b = u(o, y.props), Ue(b, y), b.return = s, s = b;
                    break l;
                  }
                  e(s, o);
                  break;
                } else t(s, o);
                o = o.sibling;
              }
              y.type === Nt ? (b = ia(
                y.props.children,
                s.mode,
                b,
                y.key
              ), Ue(b, y), b.return = s, s = b) : (b = Yn(
                y.type,
                y.key,
                y.props,
                null,
                s.mode,
                b
              ), Ue(b, y), b.return = s, s = b);
            }
            return i(s);
          case Ot:
            l: {
              for (D = y.key; o !== null; ) {
                if (o.key === D)
                  if (o.tag === 4 && o.stateNode.containerInfo === y.containerInfo && o.stateNode.implementation === y.implementation) {
                    e(
                      s,
                      o.sibling
                    ), b = u(o, y.children || []), b.return = s, s = b;
                    break l;
                  } else {
                    e(s, o);
                    break;
                  }
                else t(s, o);
                o = o.sibling;
              }
              b = pc(y, s.mode, b), b.return = s, s = b;
            }
            return i(s);
          case cl:
            return y = va(y), x(
              s,
              o,
              y,
              b
            );
        }
        if (al(y))
          return O(
            s,
            o,
            y,
            b
          );
        if (Y(y)) {
          if (D = Y(y), typeof D != "function") throw Error(h(150));
          return y = D.call(y), C(
            s,
            o,
            y,
            b
          );
        }
        if (typeof y.then == "function")
          return x(
            s,
            o,
            Kn(y),
            b
          );
        if (y.$$typeof === Bl)
          return x(
            s,
            o,
            Zn(s, y),
            b
          );
        Jn(s, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, o !== null && o.tag === 6 ? (e(s, o.sibling), b = u(o, y), b.return = s, s = b) : (e(s, o), b = Ac(y, s.mode, b), b.return = s, s = b), i(s)) : e(s, o);
    }
    return function(s, o, y, b) {
      try {
        Yu = 0;
        var D = x(
          s,
          o,
          y,
          b
        );
        return xa = null, D;
      } catch (R) {
        if (R === Va || R === xn) throw R;
        var W = it(29, R, null, s.mode);
        return W.lanes = b, W.return = s, W;
      }
    };
  }
  var da = Pr(!0), lm = Pr(!1), Re = !1;
  function Gc(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function jc(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function He(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function qe(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (ul & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = qn(l), Gr(l, null, e), t;
    }
    return Hn(l, a, t, e), qn(l);
  }
  function Bu(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Zo(l, e);
    }
  }
  function Xc(l, t) {
    var e = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var u = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = i : n = n.next = i, e = e.next;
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
  var Qc = !1;
  function Gu() {
    if (Qc) {
      var l = Za;
      if (l !== null) throw l;
    }
  }
  function ju(l, t, e, a) {
    Qc = !1;
    var u = l.updateQueue;
    Re = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, c = u.shared.pending;
    if (c !== null) {
      u.shared.pending = null;
      var f = c, v = f.next;
      f.next = null, i === null ? n = v : i.next = v, i = f;
      var g = l.alternate;
      g !== null && (g = g.updateQueue, c = g.lastBaseUpdate, c !== i && (c === null ? g.firstBaseUpdate = v : c.next = v, g.lastBaseUpdate = f));
    }
    if (n !== null) {
      var T = u.baseState;
      i = 0, g = v = f = null, c = n;
      do {
        var m = c.lane & -536870913, d = m !== c.lane;
        if (d ? (F & m) === m : (a & m) === m) {
          m !== 0 && m === ma && (Qc = !0), g !== null && (g = g.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var O = l, C = c;
            m = t;
            var x = e;
            switch (C.tag) {
              case 1:
                if (O = C.payload, typeof O == "function") {
                  T = O.call(x, T, m);
                  break l;
                }
                T = O;
                break l;
              case 3:
                O.flags = O.flags & -65537 | 128;
              case 0:
                if (O = C.payload, m = typeof O == "function" ? O.call(x, T, m) : O, m == null) break l;
                T = K({}, T, m);
                break l;
              case 2:
                Re = !0;
            }
          }
          m = c.callback, m !== null && (l.flags |= 64, d && (l.flags |= 8192), d = u.callbacks, d === null ? u.callbacks = [m] : d.push(m));
        } else
          d = {
            lane: m,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, g === null ? (v = g = d, f = T) : g = g.next = d, i |= m;
        if (c = c.next, c === null) {
          if (c = u.shared.pending, c === null)
            break;
          d = c, c = d.next, d.next = null, u.lastBaseUpdate = d, u.shared.pending = null;
        }
      } while (!0);
      g === null && (f = T), u.baseState = f, u.firstBaseUpdate = v, u.lastBaseUpdate = g, n === null && (u.shared.lanes = 0), Ze |= i, l.lanes = i, l.memoizedState = T;
    }
  }
  function tm(l, t) {
    if (typeof l != "function")
      throw Error(h(191, l));
    l.call(t);
  }
  function em(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        tm(e[l], t);
  }
  var Ye = Lt(null), wn = Lt(0);
  function am(l, t) {
    l = Ee, hl(wn, l), hl(Ye, t), Ee = l | t.baseLanes;
  }
  function Zc() {
    hl(wn, Ee), hl(Ye, Ye.current);
  }
  function Vc() {
    Ee = wn.current, Vl(Ye), Vl(wn);
  }
  var Kl = Lt(null), kl = null;
  function Be(l) {
    var t = l.alternate;
    hl(Jl, Jl.current & 1), hl(Kl, l), kl === null && (t === null || Ye.current !== null || t.memoizedState !== null) && (kl = l);
  }
  function xc(l) {
    hl(Jl, Jl.current), hl(Kl, l), kl === null && (kl = l);
  }
  function um(l) {
    l.tag === 22 ? (hl(Jl, Jl.current), hl(Kl, l), kl === null && (kl = l)) : Ge();
  }
  function Ge() {
    hl(Jl, Jl.current), hl(Kl, Kl.current);
  }
  function St(l) {
    Vl(Kl), kl === l && (kl = null), Vl(Jl);
  }
  var Jl = Lt(0);
  function Xu(l, t) {
    hl(Kl, Kl.current), hl(Jl, t);
  }
  function Lc(l) {
    Vl(Jl), Vl(Kl), kl === l && (kl = null);
  }
  function $n(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || vo(e) || yo(e)))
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
  var de = 0, V = null, vl = null, Ul = null, Fn = !1, La = !1, ha = !1, Wn = 0, Qu = 0, Ka = null, Dy = 0;
  function Nl() {
    throw Error(h(321));
  }
  function Kc(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!gt(l[e], t[e])) return !1;
    return !0;
  }
  function Jc(l, t, e, a, u, n) {
    return de = n, V = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, U.H = l === null || l.memoizedState === null ? Zm : Vm, ha = !1, n = e(a, u), ha = !1, La && (n = im(
      t,
      e,
      a,
      u
    )), nm(l), n;
  }
  function nm(l) {
    U.H = ai;
    var t = vl !== null && vl.next !== null;
    if (de = 0, Ul = vl = V = null, Fn = !1, Qu = 0, Ka = null, t) throw Error(h(300));
    l === null || Rl || (l = l.dependencies, l !== null && Qn(l) && (Rl = !0));
  }
  function im(l, t, e, a) {
    V = l;
    var u = 0;
    do {
      if (La && (Ka = null), Qu = 0, La = !1, 25 <= u) throw Error(h(301));
      if (u += 1, Ul = vl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      U.H = Gy, n = t(e, a);
    } while (La);
    return n;
  }
  function Cy() {
    var l = U.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Zu(t) : t, l = l.useState()[0], (vl !== null ? vl.memoizedState : null) !== l && (V.flags |= 1024), t;
  }
  function wc() {
    var l = Wn !== 0;
    return Wn = 0, l;
  }
  function $c(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function Fc(l) {
    if (Fn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Fn = !1;
    }
    de = 0, Ul = vl = V = null, La = !1, Qu = Wn = 0, Ka = null;
  }
  function tt() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ul === null ? V.memoizedState = Ul = l : Ul = Ul.next = l, Ul;
  }
  function pl() {
    if (vl === null) {
      var l = V.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = vl.next;
    var t = Ul === null ? V.memoizedState : Ul.next;
    if (t !== null)
      Ul = t, vl = l;
    else {
      if (l === null)
        throw V.alternate === null ? Error(h(467)) : Error(h(310));
      vl = l, l = {
        memoizedState: vl.memoizedState,
        baseState: vl.baseState,
        baseQueue: vl.baseQueue,
        queue: vl.queue,
        next: null
      }, Ul === null ? V.memoizedState = Ul = l : Ul = Ul.next = l;
    }
    return Ul;
  }
  function kn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Zu(l) {
    var t = Qu;
    return Qu += 1, Ka === null && (Ka = []), l = Wr(Ka, l, t), t = V, (Ul === null ? t.memoizedState : Ul.next) === null && (t = t.alternate, U.H = t === null || t.memoizedState === null ? Zm : Vm), l;
  }
  function In(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Zu(l);
      if (l.$$typeof === _) return;
      if (l.$$typeof === Bl) return Ll(l);
    }
    throw Error(h(438, String(l)));
  }
  function Wc(l) {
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
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = kn(), V.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = Pe;
    return t.index++, e;
  }
  function he(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Pn(l) {
    var t = pl();
    return kc(t, vl, l);
  }
  function kc(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(h(311));
    a.lastRenderedReducer = e;
    var u = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        u.next = n.next, n.next = i;
      }
      t.baseQueue = u = n, a.pending = null;
    }
    if (n = l.baseState, u === null) l.memoizedState = n;
    else {
      t = u.next;
      var c = i = null, f = null, v = t, g = !1;
      do {
        var T = v.lane & -536870913;
        if (T !== v.lane ? (F & T) === T : (de & T) === T) {
          var m = v.revertLane;
          if (m === 0)
            f !== null && (f = f.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }), T === ma && (g = !0);
          else if ((de & m) === m) {
            v = v.next, m === ma && (g = !0);
            continue;
          } else
            T = {
              lane: 0,
              revertLane: v.revertLane,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }, f === null ? (c = f = T, i = n) : f = f.next = T, V.lanes |= m, Ze |= m;
          T = v.action, ha && e(n, T), n = v.hasEagerState ? v.eagerState : e(n, T);
        } else
          m = {
            lane: T,
            revertLane: v.revertLane,
            gesture: v.gesture,
            action: v.action,
            hasEagerState: v.hasEagerState,
            eagerState: v.eagerState,
            next: null
          }, f === null ? (c = f = m, i = n) : f = f.next = m, V.lanes |= T, Ze |= T;
        v = v.next;
      } while (v !== null && v !== t);
      if (f === null ? i = n : f.next = c, !gt(n, l.memoizedState) && (Rl = !0, g && (e = Za, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = i, l.baseQueue = f, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function Ic(l) {
    var t = pl(), e = t.queue;
    if (e === null) throw Error(h(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var i = u = u.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== u);
      gt(n, t.memoizedState) || (Rl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function cm(l, t, e) {
    var a = V, u = pl(), n = L;
    if (n) {
      if (e === void 0) throw Error(h(407));
      e = e();
    } else e = t();
    var i = !gt(
      (vl || u).memoizedState,
      e
    );
    if (i && (u.memoizedState = e, Rl = !0), u = u.queue, tf(rm.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || i || Ul !== null && (Ul.memoizedState.tag & 1) !== 0, Ja(
      l ? 9 : 8,
      { destroy: void 0 },
      om.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, dl === null) throw Error(h(349));
      n || (de & 127) !== 0 || fm(a, t, e);
    }
    return e;
  }
  function fm(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = V.updateQueue, t === null ? (t = kn(), V.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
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
      return !gt(l, e);
    } catch {
      return !0;
    }
  }
  function sm(l) {
    var t = na(l, 2);
    t !== null && rt(t, l, 2);
  }
  function Pc(l) {
    var t = tt();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), ha) {
        Oe(!0);
        try {
          e();
        } finally {
          Oe(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: he,
      lastRenderedState: l
    }, t;
  }
  function vm(l, t, e, a) {
    return l.baseState = e, kc(
      l,
      vl,
      typeof a == "function" ? a : he
    );
  }
  function Uy(l, t, e, a, u) {
    if (ei(l)) throw Error(h(485));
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
        then: function(i) {
          n.listeners.push(i);
        }
      };
      U.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, ym(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function ym(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = U.T, i = {};
      i.types = n !== null ? n.types : null, U.T = i;
      try {
        var c = e(u, a), f = U.S;
        f !== null && f(i, c), dm(l, t, c);
      } catch (v) {
        lf(l, t, v);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), U.T = n;
      }
    } else
      try {
        n = e(u, a), dm(l, t, n);
      } catch (v) {
        lf(l, t, v);
      }
  }
  function dm(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        hm(l, t, a);
      },
      function(a) {
        return lf(l, t, a);
      }
    ) : hm(l, t, e);
  }
  function hm(l, t, e) {
    t.status = "fulfilled", t.value = e, gm(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, ym(l, e)));
  }
  function lf(l, t, e) {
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
  function Sm(l, t) {
    return t;
  }
  function Em(l, t) {
    if (L) {
      var e = dl.formState;
      if (e !== null) {
        l: {
          var a = V;
          if (L) {
            if (gl) {
              t: {
                for (var u = gl, n = Ut; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = Ht(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                gl = Ht(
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
    return e = tt(), e.memoizedState = e.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Sm,
      lastRenderedState: t
    }, e.queue = a, e = jm.bind(
      null,
      V,
      a
    ), a.dispatch = e, a = Pc(!1), n = cf.bind(
      null,
      V,
      !1,
      a.queue
    ), a = tt(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = Uy.bind(
      null,
      V,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function bm(l) {
    var t = pl();
    return Tm(t, vl, l);
  }
  function Tm(l, t, e) {
    if (t = kc(
      l,
      t,
      Sm
    )[0], l = Pn(he)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Zu(t);
      } catch (i) {
        throw i === Va ? xn : i;
      }
    else a = t;
    t = pl();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (V.flags |= 2048, Ja(
      9,
      { destroy: void 0 },
      Ry.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function Ry(l, t) {
    l.action = t;
  }
  function zm(l) {
    var t = pl(), e = vl;
    if (e !== null)
      return Tm(t, e, l);
    pl(), t = t.memoizedState, e = pl();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function Ja(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = V.updateQueue, t === null && (t = kn(), V.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function _m() {
    return pl().memoizedState;
  }
  function li(l, t, e, a) {
    var u = tt();
    V.flags |= l, u.memoizedState = Ja(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function ti(l, t, e, a) {
    var u = pl();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    vl !== null && a !== null && Kc(a, vl.memoizedState.deps) ? u.memoizedState = Ja(t, n, e, a) : (V.flags |= l, u.memoizedState = Ja(
      1 | t,
      n,
      e,
      a
    ));
  }
  function Om(l, t) {
    li(8390656, 8, l, t);
  }
  function tf(l, t) {
    ti(2048, 8, l, t);
  }
  function Hy(l) {
    V.flags |= 4;
    var t = V.updateQueue;
    if (t === null)
      t = kn(), V.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function Nm(l) {
    var t = pl().memoizedState;
    return Hy({ ref: t, nextImpl: l }), function() {
      if ((ul & 2) !== 0) throw Error(h(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Am(l, t) {
    return ti(4, 2, l, t);
  }
  function pm(l, t) {
    return ti(4, 4, l, t);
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
    e = e != null ? e.concat([l]) : null, ti(4, 4, Mm.bind(null, t, l), e);
  }
  function ef() {
  }
  function Cm(l, t) {
    var e = pl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Kc(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function Um(l, t) {
    var e = pl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Kc(t, a[1]))
      return a[0];
    if (a = l(), ha) {
      Oe(!0);
      try {
        l();
      } finally {
        Oe(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function af(l, t, e) {
    return e === void 0 || (de & 1073741824) !== 0 && (F & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Zs(), V.lanes |= l, Ze |= l, e);
  }
  function Rm(l, t, e, a) {
    return gt(e, t) ? e : Ye.current !== null ? (l = af(l, e, a), gt(l, t) || (Rl = !0), l) : (de & 106) === 0 || (de & 1073741824) !== 0 && (F & 261930) === 0 ? (Rl = !0, l.memoizedState = e) : (l = Zs(), V.lanes |= l, Ze |= l, t);
  }
  function Hm(l, t, e, a, u) {
    var n = Q.p;
    Q.p = n !== 0 && 8 > n ? n : 8;
    var i = U.T, c = {};
    c.types = i !== null ? i.types : null, U.T = c, cf(l, !1, t, e);
    try {
      var f = u(), v = U.S;
      if (v !== null && v(c, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var g = My(
          f,
          a
        );
        Vu(
          l,
          t,
          g,
          zt(l)
        );
      } else
        Vu(
          l,
          t,
          a,
          zt(l)
        );
    } catch (T) {
      Vu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: T },
        zt()
      );
    } finally {
      Q.p = n, i !== null && c.types !== null && (i.types = c.types), U.T = i;
    }
  }
  function qy() {
  }
  function uf(l, t, e, a) {
    if (l.tag !== 5) throw Error(h(476));
    var u = qm(l).queue;
    Hm(
      l,
      u,
      t,
      ne,
      e === null ? qy : function() {
        return Ym(l), e(a);
      }
    );
  }
  function qm(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ne,
      baseState: ne,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: he,
        lastRenderedState: ne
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
        lastRenderedReducer: he,
        lastRenderedState: e
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Ym(l) {
    var t = qm(l);
    t.next === null && (t = l.alternate.memoizedState), Vu(
      l,
      t.next.queue,
      {},
      zt()
    );
  }
  function nf() {
    return Ll(mu);
  }
  function Bm() {
    return pl().memoizedState;
  }
  function Gm() {
    return pl().memoizedState;
  }
  function Yy(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = zt();
          l = He(e);
          var a = qe(t, l, e);
          a !== null && (rt(a, t, e), Bu(a, t, e)), t = { cache: Hc() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function By(l, t, e) {
    var a = zt();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ei(l) ? Xm(t, e) : (e = Oc(l, t, e, a), e !== null && (rt(e, l, a), Qm(e, t, a)));
  }
  function jm(l, t, e) {
    var a = zt();
    Vu(l, t, e, a);
  }
  function Vu(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ei(l)) Xm(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, c = n(i, e);
          if (u.hasEagerState = !0, u.eagerState = c, gt(c, i))
            return Hn(l, t, u, 0), dl === null && Rn(), !1;
        } catch {
        }
      if (e = Oc(l, t, u, a), e !== null)
        return rt(e, l, a), Qm(e, t, a), !0;
    }
    return !1;
  }
  function cf(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: kf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ei(l)) {
      if (t) throw Error(h(479));
    } else
      t = Oc(
        l,
        e,
        a,
        2
      ), t !== null && rt(t, l, 2);
  }
  function ei(l) {
    var t = l.alternate;
    return l === V || t !== null && t === V;
  }
  function Xm(l, t) {
    La = Fn = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Qm(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Zo(l, e);
    }
  }
  var ai = {
    readContext: Ll,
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
  }, Zm = {
    readContext: Ll,
    use: In,
    useCallback: function(l, t) {
      return tt().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Ll,
    useEffect: Om,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, li(
        4194308,
        4,
        Mm.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return li(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      li(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = tt();
      t = t === void 0 ? null : t;
      var a = l();
      if (ha) {
        Oe(!0);
        try {
          l();
        } finally {
          Oe(!1);
        }
      }
      return e.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, e) {
      var a = tt();
      if (e !== void 0) {
        var u = e(t);
        if (ha) {
          Oe(!0);
          try {
            e(t);
          } finally {
            Oe(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, a.queue = l, l = l.dispatch = By.bind(
        null,
        V,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = tt();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = Pc(l);
      var t = l.queue, e = jm.bind(null, V, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: ef,
    useDeferredValue: function(l, t) {
      var e = tt();
      return af(e, l, t);
    },
    useTransition: function() {
      var l = Pc(!1);
      return l = Hm.bind(
        null,
        V,
        l.queue,
        !0,
        !1
      ), tt().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = V, u = tt();
      if (L) {
        if (e === void 0)
          throw Error(h(407));
        e = e();
      } else {
        if (e = t(), dl === null)
          throw Error(h(349));
        (F & 127) !== 0 || fm(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, Om(rm.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Ja(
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
      var l = tt(), t = dl.identifierPrefix;
      if (L) {
        var e = $t, a = wt;
        e = (a & ~(1 << 32 - dt(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = Wn++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = Dy++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: nf,
    useFormState: Em,
    useActionState: Em,
    useOptimistic: function(l) {
      var t = tt();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = cf.bind(
        null,
        V,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: Wc,
    useCacheRefresh: function() {
      return tt().memoizedState = Yy.bind(
        null,
        V
      );
    },
    useEffectEvent: function(l) {
      var t = tt(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((ul & 2) !== 0)
          throw Error(h(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Vm = {
    readContext: Ll,
    use: In,
    useCallback: Cm,
    useContext: Ll,
    useEffect: tf,
    useImperativeHandle: Dm,
    useInsertionEffect: Am,
    useLayoutEffect: pm,
    useMemo: Um,
    useReducer: Pn,
    useRef: _m,
    useState: function() {
      return Pn(he);
    },
    useDebugValue: ef,
    useDeferredValue: function(l, t) {
      var e = pl();
      return Rm(
        e,
        vl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Pn(he)[0], t = pl().memoizedState;
      return [
        typeof l == "boolean" ? l : Zu(l),
        t
      ];
    },
    useSyncExternalStore: cm,
    useId: Bm,
    useHostTransitionStatus: nf,
    useFormState: bm,
    useActionState: bm,
    useOptimistic: function(l, t) {
      var e = pl();
      return vm(e, vl, l, t);
    },
    useMemoCache: Wc,
    useCacheRefresh: Gm,
    useEffectEvent: Nm
  }, Gy = {
    readContext: Ll,
    use: In,
    useCallback: Cm,
    useContext: Ll,
    useEffect: tf,
    useImperativeHandle: Dm,
    useInsertionEffect: Am,
    useLayoutEffect: pm,
    useMemo: Um,
    useReducer: Ic,
    useRef: _m,
    useState: function() {
      return Ic(he);
    },
    useDebugValue: ef,
    useDeferredValue: function(l, t) {
      var e = pl();
      return vl === null ? af(e, l, t) : Rm(
        e,
        vl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Ic(he)[0], t = pl().memoizedState;
      return [
        typeof l == "boolean" ? l : Zu(l),
        t
      ];
    },
    useSyncExternalStore: cm,
    useId: Bm,
    useHostTransitionStatus: nf,
    useFormState: zm,
    useActionState: zm,
    useOptimistic: function(l, t) {
      var e = pl();
      return vl !== null ? vm(e, vl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: Wc,
    useCacheRefresh: Gm,
    useEffectEvent: Nm
  };
  function ff(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : K({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var of = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = zt(), u = He(a);
      u.payload = t, e != null && (u.callback = e), t = qe(l, u, a), t !== null && (rt(t, l, a), Bu(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = zt(), u = He(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = qe(l, u, a), t !== null && (rt(t, l, a), Bu(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = zt(), a = He(e);
      a.tag = 2, t != null && (a.callback = t), t = qe(l, a, e), t !== null && (rt(t, l, e), Bu(t, l, e));
    }
  };
  function xm(l, t, e, a, u, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, i) : t.prototype && t.prototype.isPureReactComponent ? !Mu(e, a) || !Mu(u, n) : !0;
  }
  function Lm(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && of.enqueueReplaceState(t, t.state, null);
  }
  function ga(l, t) {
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
  function Km(l) {
    Un(l);
  }
  function Jm(l) {
    console.error(l);
  }
  function wm(l) {
    Un(l);
  }
  function ui(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function $m(l, t, e) {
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
  function rf(l, t, e) {
    return e = He(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      ui(l, t);
    }, e;
  }
  function Fm(l) {
    return l = He(l), l.tag = 3, l;
  }
  function Wm(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        $m(t, e, a);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      $m(t, e, a), typeof u != "function" && (Ve === null ? Ve = /* @__PURE__ */ new Set([this]) : Ve.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function jy(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && oa(
        t,
        e,
        u,
        !0
      ), e = Kl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return kl === null ? Ni() : e.alternate === null && Al === 0 && (Al = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Ln ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), $f(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Ln ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), $f(l, a, u)), !1;
        }
        throw Error(h(435, e.tag));
      }
      return $f(l, a, u), Ni(), !1;
    }
    if (L)
      return t = Kl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Dc && (l = Error(h(422), { cause: a }), Uu(Mt(l, e)))) : (a !== Dc && (t = Error(h(423), {
        cause: a
      }), Uu(
        Mt(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = Mt(a, e), u = rf(
        l.stateNode,
        a,
        u
      ), Xc(l, u), Al !== 4 && (Al = 2)), !1;
    var n = Error(h(520), { cause: a });
    if (n = Mt(n, e), Wu === null ? Wu = [n] : Wu.push(n), Al !== 4 && (Al = 2), t === null) return !0;
    a = Mt(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = rf(e.stateNode, a, l), Xc(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Ve === null || !Ve.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = Fm(u), Wm(
              u,
              l,
              e,
              a
            ), Xc(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var mf = Error(h(461)), Rl = !1;
  function ql(l, t, e, a) {
    t.child = l === null ? lm(t, null, e, a) : da(
      t,
      l.child,
      e,
      a
    );
  }
  function km(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return ra(t), a = Jc(
      l,
      t,
      e,
      i,
      n,
      u
    ), c = wc(), l !== null && !Rl ? ($c(l, t, u), ge(l, t, u)) : (L && c && Gn(t), t.flags |= 1, ql(l, t, a, u), t.child);
  }
  function Im(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !Nc(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, Pm(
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
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Mu, e(i, a) && l.ref === t.ref)
        return ge(l, t, u);
    }
    return t.flags |= 1, l = me(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function Pm(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Mu(n, a) && l.ref === t.ref)
        if (Rl = !1, t.pendingProps = a = n, Ef(l, u))
          (l.flags & 131072) !== 0 && (Rl = !0);
        else
          return t.lanes = l.lanes, ge(l, t, u);
    }
    return sf(
      l,
      t,
      e,
      a,
      u
    );
  }
  function ls(l, t, e, a) {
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
        return ts(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Vn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? am(t, n) : Zc(), um(t);
      else
        return a = t.lanes = 536870912, ts(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (Vn(t, n.cachePool), am(t, n), Ge(), t.memoizedState = null) : (l !== null && Vn(t, null), Zc(), Ge());
    return ql(l, t, u, e), t.child;
  }
  function xu(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function ts(l, t, e, a, u) {
    var n = Yc();
    return n = n === null ? null : { parent: Cl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && Vn(t, null), Zc(), um(t), l !== null && oa(l, t, a, !0), t.childLanes = u, null;
  }
  function ni(l, t) {
    return t = ii(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function es(l, t, e) {
    return da(t, l.child, null, e), l = ni(t, t.pendingProps), l.flags |= 2, St(t), t.memoizedState = null, l;
  }
  function Xy(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (L) {
        if (a.mode === "hidden")
          return l = ni(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, xu(null, l);
        if (xc(t), (l = gl) ? (l = M0(
          l,
          Ut
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: pe !== null ? { id: wt, overflow: $t } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Xr(l), e.return = t, t.child = e, jl = t, gl = null)) : l = null, l === null) throw De(t);
        return t.lanes = 536870912, null;
      }
      return ni(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (xc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = es(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(h(558));
      else if (Rl || oa(l, t, e, !1), u = (e & l.childLanes) !== 0, Rl || u) {
        if (Ye.current === null) {
          if (a = dl, a !== null && (i = Vo(a, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, na(l, i), rt(a, l, i), mf;
          Ni();
        }
        t = es(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, gl = Ht(i.nextSibling), jl = t, L = !0, Me = null, Ut = !1, l !== null && Vr(t, l), t = ni(t, a), t.flags |= 134221824;
      return t;
    }
    return l = me(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function wa(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(h(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function sf(l, t, e, a, u) {
    return ra(t), e = Jc(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = wc(), l !== null && !Rl ? ($c(l, t, u), ge(l, t, u)) : (L && a && Gn(t), t.flags |= 1, ql(l, t, e, u), t.child);
  }
  function as(l, t, e, a, u, n) {
    return ra(t), t.updateQueue = null, e = im(
      t,
      a,
      e,
      u
    ), nm(l), a = wc(), l !== null && !Rl ? ($c(l, t, n), ge(l, t, n)) : (L && a && Gn(t), t.flags |= 1, ql(l, t, e, n), t.child);
  }
  function us(l, t, e, a, u) {
    if (ra(t), t.stateNode === null) {
      var n = Ga, i = e.contextType;
      typeof i == "object" && i !== null && (n = Ll(i)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = of, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Gc(t), i = e.contextType, n.context = typeof i == "object" && i !== null ? Ll(i) : Ga, n.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (ff(
        t,
        e,
        i,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && of.enqueueReplaceState(n, n.state, null), ju(t, a, n, u), Gu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps, f = ga(e, c);
      n.props = f;
      var v = n.context, g = e.contextType;
      i = Ga, typeof g == "object" && g !== null && (i = Ll(g));
      var T = e.getDerivedStateFromProps;
      g = typeof T == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, g || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || v !== i) && Lm(
        t,
        n,
        a,
        i
      ), Re = !1;
      var m = t.memoizedState;
      n.state = m, ju(t, a, n, u), Gu(), v = t.memoizedState, c || m !== v || Re ? (typeof T == "function" && (ff(
        t,
        e,
        T,
        a
      ), v = t.memoizedState), (f = Re || xm(
        t,
        e,
        f,
        a,
        m,
        v,
        i
      )) ? (g || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = v), n.props = a, n.state = v, n.context = i, a = f) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, jc(l, t), i = t.memoizedProps, g = ga(e, i), n.props = g, T = t.pendingProps, m = n.context, v = e.contextType, f = Ga, typeof v == "object" && v !== null && (f = Ll(v)), c = e.getDerivedStateFromProps, (v = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== T || m !== f) && Lm(
        t,
        n,
        a,
        f
      ), Re = !1, m = t.memoizedState, n.state = m, ju(t, a, n, u), Gu();
      var d = t.memoizedState;
      i !== T || m !== d || Re || l !== null && l.dependencies !== null && Qn(l.dependencies) ? (typeof c == "function" && (ff(
        t,
        e,
        c,
        a
      ), d = t.memoizedState), (g = Re || xm(
        t,
        e,
        g,
        a,
        m,
        d,
        f
      ) || l !== null && l.dependencies !== null && Qn(l.dependencies)) ? (v || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, d, f), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        d,
        f
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = d), n.props = a, n.state = d, n.context = f, a = g) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, wa(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = da(
      t,
      l.child,
      null,
      u
    ), t.child = da(
      t,
      null,
      e,
      u
    )) : ql(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = ge(
      l,
      t,
      u
    ), l;
  }
  function ns(l, t, e, a) {
    return ca(), t.flags |= 256, ql(l, t, e, a), t.child;
  }
  var vf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function yf(l) {
    return { baseLanes: l, cachePool: $r() };
  }
  function df(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= Tt), l;
  }
  function is(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (Jl.current & 2) !== 0), i && (u = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (L) {
        if (u ? Be(t) : Ge(), (l = gl) ? (l = M0(
          l,
          Ut
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: pe !== null ? { id: wt, overflow: $t } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Xr(l), e.return = t, t.child = e, jl = t, gl = null)) : l = null, l === null) throw De(t);
        return yo(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (Ge(), u = t.mode, n = ii(
        { mode: "hidden", children: n },
        u
      ), a = ia(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = yf(e), a.childLanes = df(
        l,
        i,
        e
      ), t.memoizedState = vf, xu(null, a)) : (Be(t), hf(t, n));
    }
    var c = l.memoizedState;
    if (c !== null) {
      var f = c.dehydrated;
      if (f !== null)
        return Qy(
          l,
          t,
          n,
          i,
          a,
          f,
          c,
          e
        );
    }
    return u ? (Ge(), u = a.fallback, n = t.mode, c = l.child, f = c.sibling, a = me(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, f !== null ? u = me(f, u) : (u = ia(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, xu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = yf(e) : (n = u.cachePool, n !== null ? (c = Cl._currentValue, n = n.parent !== c ? { parent: c, pool: c } : n) : n = $r(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = df(
      l,
      i,
      e
    ), t.memoizedState = vf, xu(l.child, a)) : (Be(t), e = l.child, l = e.sibling, e = me(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function hf(l, t) {
    return t = ii(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function ii(l, t) {
    return l = it(22, l, null, t), l.lanes = 0, l;
  }
  function ci(l, t, e) {
    return da(t, l.child, null, e), l = hf(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Qy(l, t, e, a, u, n, i, c) {
    if (e)
      return t.flags & 256 ? (Be(t), t.flags &= -257, ci(
        l,
        t,
        c
      )) : t.memoizedState !== null ? (Ge(), t.child = l.child, t.flags |= 128, null) : (Ge(), n = u.fallback, i = t.mode, u = ii(
        { mode: "visible", children: u.children },
        i
      ), n = ia(
        n,
        i,
        c,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, da(t, l.child, null, c), u = t.child, u.memoizedState = yf(c), u.childLanes = df(
        l,
        a,
        c
      ), t.memoizedState = vf, xu(null, u));
    if (Be(t), yo(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var f = a.dgst;
      return a = f, a !== "" && (u = Error(h(419)), u.stack = "", u.digest = a, Uu({ value: u, source: null, stack: null })), ci(
        l,
        t,
        c
      );
    }
    if (Rl || oa(l, t, c, !1), a = (c & l.childLanes) !== 0, Rl || a) {
      if (Ye.current !== null)
        return ci(
          l,
          t,
          c
        );
      if (a = dl, a !== null && (u = Vo(
        a,
        c
      ), u !== 0 && u !== i.retryLane))
        throw i.retryLane = u, na(l, u), rt(a, l, u), mf;
      return vo(n) || Ni(), ci(
        l,
        t,
        c
      );
    }
    return vo(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, gl = Ht(n.nextSibling), jl = t, L = !0, Me = null, Ut = !1, l !== null && Vr(t, l), t = hf(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function cs(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Xn(l.return, t, e);
  }
  function fs(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && $n(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function fi(l, t, e, a, u, n) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = e, i.tailMode = u, i.treeForkCount = n);
  }
  function gf(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function Sf(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var i = Jl.current;
    if (t.flags & 128)
      return Xu(t, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, Xu(t, i), u === "backwards" && l !== null ? (gf(l), ql(l, t, a, e), gf(l)) : ql(l, t, a, e), a = L ? Cu : 0, !c && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && cs(l, e, t);
        else if (l.tag === 19)
          cs(l, e, t);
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
        e = fs(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, gf(t)), fi(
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
          if (l = u.alternate, l !== null && $n(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        fi(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        fi(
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
        e = fs(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), fi(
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
  function os(l, t, e) {
    var a = t.pendingProps;
    return Ce(t, t.type, a.value), ql(l, t, a.children, e), t.child;
  }
  function ge(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), Ze |= t.lanes, (e & t.childLanes) === 0)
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
      throw Error(h(153));
    if (t.child !== null) {
      for (l = t.child, e = me(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = me(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function Ef(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Qn(l)));
  }
  function Zy(l, t, e) {
    switch (t.tag) {
      case 3:
        vn(t, t.stateNode.containerInfo), Ce(t, Cl, l.memoizedState.cache), ca();
        break;
      case 27:
      case 5:
        Ki(t);
        break;
      case 4:
        vn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ce(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, xc(t), null;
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
          return a || (e & u) !== 0 ? is(l, t, e) : (Be(t), l = ge(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        Be(t);
        break;
      case 19:
        if (t.flags & 128)
          return Sf(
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
            return Sf(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Xu(t, Jl.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, ls(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        Ce(t, Cl, l.memoizedState.cache);
    }
    return ge(l, t, e);
  }
  function rs(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Rl = !0;
      else {
        if (!Ef(l, e) && (t.flags & 128) === 0)
          return Rl = !1, Zy(
            l,
            t,
            e
          );
        Rl = (l.flags & 131072) !== 0;
      }
    else
      Rl = !1, L && (t.flags & 1048576) !== 0 && Zr(t, Cu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = va(t.elementType), t.type = l, typeof l == "function")
            Nc(l) ? (a = ga(l, a), t.tag = 1, t = us(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = sf(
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
                t.tag = 11, t = km(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === yl) {
                t.tag = 14, t = Im(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Bl) {
                t.tag = 10, t.type = l, t = os(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = ll(l) || l, Error(h(306, t, ""));
          }
        }
        return t;
      case 0:
        return sf(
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
        ), us(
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
          ), l === null) throw Error(h(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, jc(l, t), ju(t, a, null, e);
          var i = t.memoizedState;
          if (a = i.cache, Ce(t, Cl, a), a !== n.cache && Rc(
            t,
            [Cl],
            e,
            !0
          ), Gu(), a = i.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = ns(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = Mt(
                Error(h(424)),
                t
              ), Uu(u), t = ns(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, gl = Ht(l.firstChild), jl = t, L = !0, Me = null, Ut = !0, e = lm(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (ca(), a === u) {
              t = ge(
                l,
                t,
                e
              );
              break l;
            }
            ql(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return wa(l, t), l === null ? (e = Y0(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : L || (t.stateNode = y0(
          t.type,
          t.pendingProps,
          ze.current,
          t
        )) : t.memoizedState = Y0(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Ki(t), l === null && L && (a = t.stateNode = U0(
          t.type,
          t.pendingProps,
          ze.current
        ), jl = t, Ut = !0, u = gl, Ke(t.type) ? (ho = u, gl = Ht(a.firstChild)) : gl = u), ql(
          l,
          t,
          t.pendingProps.children,
          e
        ), wa(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && L && ((u = a = gl) && (a = Yd(
          a,
          t.type,
          t.pendingProps,
          Ut
        ), a !== null ? (t.stateNode = a, jl = t, gl = Ht(a.firstChild), Ut = !1, u = !0) : u = !1), u || De(t)), Ki(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, a = n.children, io(u, n) ? a = null : i !== null && io(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = Jc(
          l,
          t,
          Cy,
          null,
          null,
          e
        ), mu._currentValue = u), wa(l, t), ql(l, t, a, e), t.child;
      case 6:
        return l === null && L && ((l = e = gl) && (e = Bd(
          e,
          t.pendingProps,
          Ut
        ), e !== null ? (t.stateNode = e, jl = t, gl = null, l = !0) : l = !1), l || De(t)), null;
      case 13:
        return is(l, t, e);
      case 4:
        return vn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = da(
          t,
          null,
          a,
          e
        ) : ql(l, t, a, e), t.child;
      case 11:
        return km(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, wa(l, t), ql(l, t, a, e), t.child;
      case 8:
        return ql(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return ql(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return os(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, ra(t), u = Ll(u), a = a(u), t.flags |= 1, ql(l, t, a, e), t.child;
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
        return Sf(l, t, e);
      case 31:
        return Xy(l, t, e);
      case 22:
        return ls(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return ra(t), a = Ll(Cl), l === null ? (u = Yc(), u === null && (u = dl, n = Hc(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, Gc(t), Ce(t, Cl, u)) : ((l.lanes & e) !== 0 && (jc(l, t), ju(t, null, null, e), Gu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Ce(t, Cl, a)) : (a = n.cache, Ce(t, Cl, a), a !== u.cache && Rc(
          t,
          [Cl],
          e,
          !0
        ))), ql(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : L && Gn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : wa(l, t), ql(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(h(156, t.tag));
  }
  function Se(l) {
    l.flags |= 4;
  }
  function bf(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? X0(t, a) : X0(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Ks()) l.flags |= 8192;
        else
          throw ya = Ln, Bc;
    } else l.flags &= -16777217;
  }
  function ms(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Q0(t))
      if (Ks()) l.flags |= 8192;
      else
        throw ya = Ln, Bc;
  }
  function oi(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Xo() : 536870912, l.lanes |= t, Ia |= t);
  }
  function Lu(l, t) {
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
  function Vy(l, t, e) {
    var a = t.pendingProps;
    switch (Mc(t), t.tag) {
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
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), ye(Cl), Oa(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Qa(t) ? Se(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Cc())), Sl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (Se(t), n !== null ? (Sl(t), ms(t, n)) : (Sl(t), bf(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (Se(t), Sl(t), ms(t, n)) : (Sl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && Se(t), Sl(t), bf(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (yn(t), e = ze.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && Se(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(h(166));
            return Sl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Kt.current, Qa(t) ? xr(t) : (l = U0(u, a, e), t.stateNode = l, Se(t));
        }
        return Sl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (yn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && Se(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(h(166));
            return Sl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Kt.current, Qa(t))
            xr(t);
          else {
            var i = tn(
              ze.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? i.createElement(u, { is: a.is }) : i.createElement(u);
                }
            }
            n[xl] = t, n[nt] = a;
            l: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === t) break l;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === t)
                  break l;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            t.stateNode = n;
            l: switch ($l(n, u, a), u) {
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
            a && Se(t);
          }
        }
        return Sl(t), t.subtreeFlags &= -33554433, bf(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && Se(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(h(166));
          if (l = ze.current, Qa(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = jl, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[xl] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || r0(l.nodeValue, e)), l || De(t, !0);
          } else
            l = tn(l).createTextNode(
              a
            ), l[xl] = t, t.stateNode = l;
        }
        return Sl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Qa(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(h(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(h(557));
              l[xl] = t;
            } else
              ca(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), l = !1;
          } else
            e = Cc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (St(t), t) : (St(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(h(558));
        }
        return Sl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = Qa(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(h(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(h(317));
              u[xl] = t;
            } else
              ca(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), u = !1;
          } else
            u = Cc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (St(t), t) : (St(t), null);
        }
        return St(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), oi(t, t.updateQueue), Sl(t), null);
      case 4:
        return Oa(), l === null && to(t.stateNode.containerInfo), t.flags |= 67108864, Sl(t), null;
      case 10:
        return ye(t.type), Sl(t), null;
      case 19:
        if (Lc(t), a = t.memoizedState, a === null) return Sl(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Lu(a, !1);
          else {
            if (Al !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = $n(l), n !== null) {
                  for (t.flags |= 128, Lu(a, !1), l = n.updateQueue, t.updateQueue = l, oi(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    jr(e, l), e = e.sibling;
                  return Xu(
                    t,
                    Jl.current & 1 | 2
                  ), L && se(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && vt() > Ti && (t.flags |= 128, u = !0, Lu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = $n(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, oi(t, l), Lu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !L)
                return Sl(t), null;
            } else
              2 * vt() - a.renderingStartTime > Ti && e !== 536870912 && (t.flags |= 128, u = !0, Lu(a, !1), t.lanes = 4194304);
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
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = vt(), l.sibling = null, n = Jl.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || L ? Xu(t, n) : (e = n, hl(Kl, t), hl(Jl, e), kl === null && (kl = t)), L && se(t, a.treeForkCount), l;
        }
        return Sl(t), null;
      case 22:
      case 23:
        return St(t), Vc(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (Sl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Sl(t), e = t.updateQueue, e !== null && oi(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && Vl(sa), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), ye(Cl), Sl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Sl(t), null;
    }
    throw Error(h(156, t.tag));
  }
  function xy(l, t) {
    switch (Mc(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return ye(Cl), Oa(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return yn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (St(t), t.alternate === null)
            throw Error(h(340));
          ca();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (St(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(h(340));
          ca();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Lc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Oa(), null;
      case 10:
        return ye(t.type), null;
      case 22:
      case 23:
        return St(t), Vc(), l !== null && Vl(sa), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return ye(Cl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ss(l, t) {
    switch (Mc(t), t.tag) {
      case 3:
        ye(Cl), Oa();
        break;
      case 26:
      case 27:
      case 5:
        yn(t);
        break;
      case 4:
        Oa();
        break;
      case 31:
        t.memoizedState !== null && St(t);
        break;
      case 13:
        St(t);
        break;
      case 19:
        Lc(t);
        break;
      case 10:
        ye(t.type);
        break;
      case 22:
      case 23:
        St(t), Vc(), l !== null && Vl(sa);
        break;
      case 24:
        ye(Cl);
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
            var n = e.create, i = e.inst;
            a = n(), i.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (c) {
      rl(t, t.return, c);
    }
  }
  function je(l, t, e) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var i = a.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, u = t;
              var f = e, v = c;
              try {
                v();
              } catch (g) {
                rl(
                  u,
                  f,
                  g
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (g) {
      rl(t, t.return, g);
    }
  }
  function vs(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        em(t, e);
      } catch (a) {
        rl(l, l.return, a);
      }
    }
  }
  function ys(l, t, e) {
    e.props = ga(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      rl(l, t, a);
    }
  }
  function Ft(l, t) {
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
            var u = l.stateNode, n = oe(l.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = T0(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new _t(l);
              S(
                l.child,
                !1,
                Hd,
                i,
                void 0,
                void 0
              ), l.stateNode = i;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof e == "function" ? l.refCleanup = e(a) : e.current = a;
      }
    } catch (c) {
      rl(l, t, c);
    }
  }
  function wl(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          rl(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          rl(l, t, u);
        }
      else e.current = null;
  }
  function ri(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        p0(
          l.stateNode,
          t[e]
        );
  }
  function ds(l) {
    for (var t = l.return; t !== null && (zf(t) && p0(l.stateNode, t.stateNode), !Tf(t)); )
      t = t.return;
  }
  function Ju(l) {
    for (var t = l.return; t !== null && (zf(t) && qd(l.stateNode, t.stateNode), !Tf(t)); )
      t = t.return;
  }
  function Tf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function zf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function _f(l) {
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
      rl(l, l.return, u);
    }
  }
  function Of(l, t, e) {
    try {
      var a = l.stateNode;
      dd(a, l.type, e, t), a[nt] = t;
    } catch (u) {
      rl(l, l.return, u);
    }
  }
  function hs(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Ke(l.type) || l.tag === 4;
  }
  function Nf(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || hs(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Ke(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Af(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Jt)), ri(l, a), tl = !0;
    else if (u !== 4 && (u === 27 && (ri(l, a), a = null, Ke(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (Af(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        Af(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function mi(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), ri(l, a), tl = !0;
    else if (u !== 4 && (u === 27 && (ri(l, a), a = null, Ke(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (mi(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        mi(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function gs(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      $l(t, a, e), t[xl] = l, t[nt] = e;
    } catch (n) {
      rl(l, l.return, n);
    }
  }
  var si = !1, Et = null;
  function Ss(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (si = !0);
  }
  var Wt = null;
  function Es() {
    var l = Wt;
    return Wt = null, l;
  }
  var ct = 0;
  function $a(l, t, e, a, u) {
    return ct = 0, bs(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function bs(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (a !== null) {
          var c = oo(i);
          a.push(c), c.view && (n = !0);
        } else
          n || oo(i).view && (n = !0);
        si = !0, E0(
          i,
          ct === 0 ? t : t + "_" + ct,
          e
        ), ct++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || bs(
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
      l.tag === 5 ? b0(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || kt(
        l.child,
        t
      )), l = l.sibling;
  }
  function vi(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (vi(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(h(544));
          var e = t.name;
          t = re(t.default, t.share), t !== "none" && ($a(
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
  function pf(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = oe(a, e), n = re(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? $a(l, u, n, null, !1) ? (vi(l), e.paired || t || eu(l, a.onEnter)) : kt(l.child, !1) : vi(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        pf(l, t), l = l.sibling;
    else vi(l);
  }
  function Mf(l) {
    if (Et !== null && Et.size !== 0) {
      var t = Et;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var n = re(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && ($a(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, eu(l, e.onShare)) : kt(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Mf(l);
          }
          l = l.sibling;
        }
    }
  }
  function Df(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = oe(t, l.stateNode), a = Et !== null ? Et.get(e) : void 0, u = re(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && ($a(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, Et.delete(e), eu(l, t.onShare)) : eu(l, t.onExit) : kt(l.child, !1)), Et !== null && Mf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Df(l), l = l.sibling;
    else
      Et !== null && Mf(l);
  }
  function Ts(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = oe(t, l.stateNode);
        t = re(t.default, t.update), l.flags &= -5, t !== "none" && $a(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && Ts(l);
      l = l.sibling;
    }
  }
  function Cf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, kt(l.child, !1));
          }
          Cf(l);
        }
        l = l.sibling;
      }
  }
  function yi(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, kt(l.child, !1), Cf(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        yi(l), l = l.sibling;
    else Cf(l);
  }
  function zs(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? kt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && zs(l), l = l.sibling;
  }
  function Uf(l, t, e, a, u, n, i) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var f = t.stateNode;
        if (n !== null && ct < n.length) {
          var v = n[ct], g = oo(f);
          (v.view || g.view) && (c = !0);
          var T;
          if (T = (l.flags & 4) === 0)
            if (g.clip) T = !0;
            else {
              T = v.rect;
              var m = g.rect;
              T = T.y !== m.y || T.x !== m.x || T.height !== m.height || T.width !== m.width;
            }
          T && (l.flags |= 4), g.abs ? g = !v.abs : (v = v.rect, g = g.rect, g = v.height !== g.height || v.width !== g.width), g && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && E0(
          f,
          ct === 0 ? e : e + "_" + ct,
          u
        ), c && (l.flags & 4) !== 0 || (Wt === null && (Wt = []), Wt.push(
          f,
          ct === 0 ? a : a + "_" + ct,
          t.memoizedProps
        )), ct++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : Uf(
        l,
        t.child,
        e,
        a,
        u,
        n,
        i
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function _s(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = oe(e, a), n = re(e.default, e.update), i;
        i = l.memoizedState, l.memoizedState = null, a = l;
        var c = l.child;
        ct = 0, u = Uf(
          a,
          c,
          u,
          u,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && u && eu(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && _s(l);
      l = l.sibling;
    }
  }
  var Xl = !1, fl = !1, It = !1, Rf = !1, Os = typeof WeakSet == "function" ? WeakSet : Set, Ql = null, Pt = !1, wu = !1, di = !1, Hf = !1;
  function Ly(l, t, e) {
    if (l = l.containerInfo, uo = su, l = Mr(l), Sc(l)) {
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
            var n = u.anchorOffset, i = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break l;
            }
            var c = 0, f = -1, v = -1, g = 0, T = 0, m = l, d = null;
            t: for (; ; ) {
              for (var O; m !== a || n !== 0 && m.nodeType !== 3 || (f = c + n), m !== i || u !== 0 && m.nodeType !== 3 || (v = c + u), m.nodeType === 3 && (c += m.nodeValue.length), (O = m.firstChild) !== null; )
                d = m, m = O;
              for (; ; ) {
                if (m === l) break t;
                if (d === a && ++g === n && (f = c), d === i && ++T === u && (v = c), (O = m.nextSibling) !== null) break;
                m = d, d = m.parentNode;
              }
              m = O;
            }
            a = f === -1 || v === -1 ? null : { start: f, end: v };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (no = { focusedElem: l, selectionRange: a }, su = !1, e = (e & 335544064) === e, Ql = t, t = e ? 9270 : 1024; Ql !== null; ) {
      if (l = Ql, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && Df(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && Ss(l), hi(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && Df(a), hi(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && Ss(l), hi(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Ql = a) : (e && Ts(l), hi(e));
      }
    }
    Et = null;
  }
  function hi(l) {
    for (; Ql !== null; ) {
      var t = Ql, e = l, a = t.alternate, u = t.flags;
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
              var i = ga(
                t.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                i,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (c) {
              rl(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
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
          e && a !== null && (e = oe(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = re(u.default, u.update), u !== "none" && $a(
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
        a.return = t.return, Ql = a;
        break;
      }
      Ql = t.return;
    }
  }
  function Ns(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        le(l, e), a & 4 && Ku(5, e);
        break;
      case 1:
        if (le(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              rl(e, e.return, i);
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
            } catch (i) {
              rl(
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && vs(e), a & 512 && Ft(e, e.return);
        break;
      case 3:
        if (le(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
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
          } catch (i) {
            rl(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && gs(e);
      case 26:
      case 5:
        le(l, e), t === null && a & 4 && _f(e), a & 512 && Ft(e, e.return);
        break;
      case 12:
        le(l, e);
        break;
      case 31:
        le(l, e), a & 4 && Ds(l, e);
        break;
      case 13:
        le(l, e), a & 4 && Cs(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = ed.bind(
          null,
          e
        ), Gd(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Xl, !a) {
          var n = t !== null && t.memoizedState !== null || fl;
          t = Xl, u = fl, Xl = a, (fl = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Qt(
            l,
            e,
            a
          )) : le(l, e), Xl = t, fl = u;
        }
        break;
      case 30:
        le(l, e), a & 512 && Ft(e, e.return);
        break;
      case 7:
        a & 512 && Ft(e, e.return);
      default:
        le(l, e);
    }
  }
  function qf(l, t) {
    for (l = l.child; l !== null; )
      As(l, t), l = l.sibling;
  }
  function As(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var e = l.stateNode;
          if (t) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = l.stateNode, n = l.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (f) {
          rl(l, l.return, f);
        }
        Yf(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, tl = !0;
        } catch (f) {
          rl(l, l.return, f);
        }
        break;
      case 18:
        try {
          var c = l.stateNode;
          t ? S0(c, !0) : S0(l.stateNode, !1);
        } catch (f) {
          rl(l, l.return, f);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && qf(l, t);
        break;
      default:
        qf(l, t);
    }
  }
  function Yf(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              As(e, a);
              break l;
            case 22:
              e.memoizedState === null && Yf(e, a);
              break l;
            default:
              Yf(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function ps(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, ps(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && Tn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var El = null, ft = !1;
  function jt(l, t, e) {
    for (e = e.child; e !== null; )
      Ms(l, t, e), e = e.sibling;
  }
  function Ms(l, t, e) {
    if (yt && typeof yt.onCommitFiberUnmount == "function")
      try {
        yt.onCommitFiberUnmount(hu, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        fl || wl(e, t), jt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !fl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        fl || wl(e, t), Ju(e);
        var a = El, u = ft;
        Ke(e.type) && (El = e.stateNode, ft = !1), jt(
          l,
          t,
          e
        ), R0(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), El = a, ft = u;
        break;
      case 5:
        fl || wl(e, t), Ju(e);
      case 6:
        if (e.tag === 6 && Ju(e), a = El, u = ft, El = null, jt(
          l,
          t,
          e
        ), El = a, ft = u, El !== null)
          if (ft)
            try {
              (El.nodeType === 9 ? El.body : El.nodeName === "HTML" ? El.ownerDocument.body : El).removeChild(e.stateNode), tl = !0;
            } catch (n) {
              rl(
                e,
                t,
                n
              );
            }
          else
            try {
              El.removeChild(e.stateNode), tl = !0;
            } catch (n) {
              rl(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        El !== null && (ft ? (l = El, g0(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), vu(l)) : g0(El, e.stateNode));
        break;
      case 4:
        a = El, u = ft, El = e.stateNode.containerInfo, ft = !0, jt(
          l,
          t,
          e
        ), El = a, ft = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        je(2, e, t), fl || je(4, e, t), jt(
          l,
          t,
          e
        );
        break;
      case 1:
        fl || (wl(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && ys(
          e,
          t,
          a
        )), jt(
          l,
          t,
          e
        );
        break;
      case 21:
        jt(
          l,
          t,
          e
        );
        break;
      case 22:
        fl = (a = fl) || e.memoizedState !== null, jt(
          l,
          t,
          e
        ), fl = a;
        break;
      case 30:
        wl(e, t), jt(
          l,
          t,
          e
        );
        break;
      case 7:
        fl || wl(e, t), jt(
          l,
          t,
          e
        );
        break;
      default:
        jt(
          l,
          t,
          e
        );
    }
  }
  function Ds(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        vu(l);
      } catch (e) {
        rl(t, t.return, e);
      }
    }
  }
  function Cs(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        vu(l);
      } catch (e) {
        rl(t, t.return, e);
      }
  }
  function Ky(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Os()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Os()), t;
      default:
        throw Error(h(435, l.tag));
    }
  }
  function gi(l, t) {
    var e = Ky(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = ad.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function et(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], i = l, c = t, f = c;
        l: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if (Ke(f.type)) {
                El = f.stateNode, ft = !1;
                break l;
              }
              break;
            case 5:
              El = f.stateNode, ft = !1;
              break l;
            case 3:
            case 4:
              El = f.stateNode.containerInfo, ft = !0;
              break l;
          }
          f = f.return;
        }
        if (El === null) throw Error(h(160));
        Ms(i, c, n), El = null, ft = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Us(t, l, e), t = t.sibling;
  }
  var Xt = null;
  function Us(l, t, e) {
    var a = l.alternate, u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var i = a[n];
            i.ref.impl = i.nextImpl;
          }
        et(t, l, e), at(l), u & 4 && (je(3, l, l.return), Ku(3, l), je(5, l, l.return));
        break;
      case 1:
        et(t, l, e), at(l), u & 512 && (fl || a === null || wl(a, a.return)), u & 64 && Xl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Xt, et(t, l, e), at(l), u & 512 && (fl || a === null || wl(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (Xl)
                  l.stateNode = y0(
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
                        )), $l(a, t, e), a[xl] = l, Gl(a), t = a;
                        break l;
                      case "link":
                        if (n = j0(
                          "link",
                          "href",
                          u
                        ).get(t + (e.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), $l(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = j0(
                          "meta",
                          "content",
                          u
                        ).get(t + (e.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), $l(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(h(468, t));
                    }
                    a[xl] = l, Gl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Xl || bo(n, l.type, l.stateNode);
            else
              l.stateNode = G0(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || fl || t.parentNode.removeChild(t)) : u.count--, e === null ? Xl || bo(n, l.type, l.stateNode) : G0(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Of(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        et(t, l, e), at(l), u & 512 && (fl || a === null || wl(a, a.return)), a !== null && u & 4 && Of(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = It, It = !1, et(t, l, e), It = n, at(l), u & 512 && (fl || a === null || wl(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Ca(t, ""), tl = !0;
          } catch (g) {
            rl(l, l.return, g);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, Of(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (Rf = !0);
        break;
      case 6:
        if (et(t, l, e), at(l), u & 4) {
          if (l.stateNode === null)
            throw Error(h(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, tl = !0;
          } catch (g) {
            rl(l, l.return, g);
          }
        }
        break;
      case 3:
        if (tl = !1, Ri = null, n = Xt, Xt = en(t.containerInfo), et(t, l, e), Xt = n, at(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            vu(t.containerInfo);
          } catch (g) {
            rl(l, l.return, g);
          }
        Rf && (Rf = !1, Rs(l)), tl = !1;
        break;
      case 4:
        u = It, It = Xl, a = Io(), n = Xt, Xt = en(
          l.stateNode.containerInfo
        ), et(t, l, e), at(l), Xt = n, tl && wu && (di = !0), tl = a, It = u;
        break;
      case 12:
        et(t, l, e), at(l);
        break;
      case 31:
        et(t, l, e), at(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, gi(l, t)));
        break;
      case 13:
        et(t, l, e), at(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (bi = vt()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, gi(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var c = Xl, f = fl, v = It;
        Xl = c || n, It = v || n, fl = f || i, et(t, l, e), fl = f, It = v, Xl = c, at(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || i || Xl || fl || (t = i || fl, e = Xl, a = fl, Xl = n || Xl, fl = t, Xe(l, 2), Xl = e, fl = a), !n && It || qf(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, gi(l, e))));
        break;
      case 19:
        et(t, l, e), at(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, gi(l, t)));
        break;
      case 30:
        u & 512 && (fl || a === null || wl(a, a.return)), u = Io(), n = wu, i = (e & 335544064) === e, c = l.memoizedProps, wu = i && re(
          c.default,
          c.update
        ) !== "none", et(t, l, e), at(l), i && a !== null && tl && (l.flags |= 4), wu = n, tl = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (fl || a === null || wl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        et(t, l, e), at(l);
    }
  }
  function at(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (hs(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (zf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (Tf(u)) break;
          u = u.return;
        }
        var i = a;
        if (e == null) throw Error(h(160));
        switch (e.tag) {
          case 27:
            var c = e.stateNode, f = Nf(l);
            mi(
              l,
              f,
              c,
              i
            );
            break;
          case 5:
            var v = e.stateNode;
            e.flags & 32 && (Ca(v, ""), e.flags &= -33);
            var g = Nf(l);
            mi(
              l,
              g,
              v,
              i
            );
            break;
          case 3:
          case 4:
            var T = e.stateNode.containerInfo, m = Nf(l);
            Af(
              l,
              m,
              T,
              i
            );
            break;
          default:
            throw Error(h(161));
        }
      } catch (d) {
        rl(l, l.return, d);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Rs(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Rs(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, su = !0, t.reset(), su = !1), l = l.sibling;
      }
  }
  function Fa(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Hs(t, l), t = t.sibling;
    else _s(t);
  }
  function Hs(l, t) {
    var e = l.alternate;
    if (e === null) pf(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Hf = Pt = !1, Es(), Fa(t, l), !Pt && !di) {
            if (l = Wt, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                b0(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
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
          Wt = null;
          break;
        case 5:
          Fa(t, l);
          break;
        case 4:
          a = Pt, Pt = !1, Fa(t, l), Pt && (di = !0), Pt = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? pf(l, !1) : Fa(t, l));
          break;
        case 30:
          a = Pt, u = Es(), Pt = !1, Fa(t, l), Pt && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = oe(n, i), i = oe(e.memoizedProps, i);
          var c = re(n.default, n.update);
          c === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, ct = 0, t = Uf(
            l,
            e,
            t,
            i,
            c,
            n,
            !0
          ), ct !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (eu(
            l,
            l.memoizedProps.onUpdate
          ), Wt = u) : u !== null && (u.push.apply(u, Wt), Wt = u), Pt = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Fa(t, l);
      }
  }
  function le(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Ns(l, t.alternate, t), t = t.sibling;
  }
  function Xe(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, a = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          je(4, e, e.return), Xe(
            e,
            a
          );
          break;
        case 1:
          wl(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && ys(
            e,
            e.return,
            u
          ), Xe(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && R0(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          wl(e, e.return), e.tag !== 5 && e.tag !== 27 || Ju(e), Xe(
            e,
            a
          );
          break;
        case 6:
          Ju(e);
          break;
        case 26:
          wl(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || fl || u.parentNode.removeChild(u), Xe(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && Xe(
            e,
            a
          );
          break;
        case 30:
          wl(e, e.return), Xe(
            e,
            a
          );
          break;
        case 7:
          wl(e, e.return);
        default:
          Xe(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function Qt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, i = n.flags, c = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Qt(
            u,
            n,
            e
          ), Ku(4, n);
          break;
        case 1:
          if (Qt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (g) {
              rl(a, a.return, g);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var f = a.stateNode;
            try {
              var v = u.shared.hiddenCallbacks;
              if (v !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < v.length; u++)
                  tm(v[u], f);
            } catch (g) {
              rl(a, a.return, g);
            }
          }
          c && i & 64 && vs(n), Ft(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && gs(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || ds(n), Qt(
            u,
            n,
            e
          ), c && a === null && i & 4 && _f(n), Ft(n, n.return);
          break;
        case 6:
          ds(n);
          break;
        case 26:
          f = n.stateNode, n.memoizedState !== null || f === null || Xl || bo(
            en(f.ownerDocument),
            n.type,
            f
          ), Qt(
            u,
            n,
            e
          ), c && a === null && i & 4 && _f(n), Ft(n, n.return);
          break;
        case 12:
          Qt(
            u,
            n,
            e
          );
          break;
        case 31:
          Qt(
            u,
            n,
            e
          ), c && i & 4 && Ds(u, n);
          break;
        case 13:
          Qt(
            u,
            n,
            e
          ), c && i & 4 && Cs(u, n);
          break;
        case 22:
          n.memoizedState === null && Qt(
            u,
            n,
            e
          ), Ft(n, n.return);
          break;
        case 30:
          Qt(
            u,
            n,
            e
          ), Ft(n, n.return);
          break;
        case 7:
          Ft(n, n.return);
        default:
          Qt(
            u,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Bf(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Ru(e));
  }
  function Gf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Ru(l));
  }
  function Rt(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        qs(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && zs(t);
  }
  function qs(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && yi(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Rt(
          l,
          t,
          e,
          a
        ), n & 2048 && Ku(9, t);
        break;
      case 1:
        Rt(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        Rt(
          l,
          t,
          e,
          a
        ), u && Hf && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Ru(n)));
        break;
      case 12:
        if (n & 2048) {
          Rt(
            l,
            t,
            e,
            a
          ), n = t.stateNode;
          try {
            var i = t.memoizedProps, c = i.id, f = i.onPostCommit;
            typeof f == "function" && f(
              c,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (v) {
            rl(t, t.return, v);
          }
        } else
          Rt(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        Rt(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        Rt(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, c = t.alternate, t.memoizedState !== null ? (u && c !== null && c.memoizedState === null && yi(c), i._visibility & 2 ? Rt(
          l,
          t,
          e,
          a
        ) : $u(
          l,
          t
        )) : (u && c !== null && c.memoizedState !== null && yi(t), i._visibility & 2 ? Rt(
          l,
          t,
          e,
          a
        ) : (i._visibility |= 2, Wa(
          l,
          t,
          e,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Bf(c, t);
        break;
      case 24:
        Rt(
          l,
          t,
          e,
          a
        ), n & 2048 && Gf(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && (kt(n.child, !0), kt(t.child, !0))), Rt(
          l,
          t,
          e,
          a
        );
        break;
      default:
        Rt(
          l,
          t,
          e,
          a
        );
    }
  }
  function Wa(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, c = e, f = a, v = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Wa(
            n,
            i,
            c,
            f,
            u
          ), Ku(8, i);
          break;
        case 23:
          break;
        case 22:
          var g = i.stateNode;
          i.memoizedState !== null ? g._visibility & 2 ? Wa(
            n,
            i,
            c,
            f,
            u
          ) : $u(
            n,
            i
          ) : (g._visibility |= 2, Wa(
            n,
            i,
            c,
            f,
            u
          )), u && v & 2048 && Bf(
            i.alternate,
            i
          );
          break;
        case 24:
          Wa(
            n,
            i,
            c,
            f,
            u
          ), u && v & 2048 && Gf(i.alternate, i);
          break;
        default:
          Wa(
            n,
            i,
            c,
            f,
            u
          );
      }
      t = t.sibling;
    }
  }
  function $u(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            $u(e, a), u & 2048 && Bf(
              a.alternate,
              a
            );
            break;
          case 24:
            $u(e, a), u & 2048 && Gf(a.alternate, a);
            break;
          default:
            $u(e, a);
        }
        t = t.sibling;
      }
  }
  var Sa = 8192;
  function Ea(l, t, e) {
    if (l.subtreeFlags & Sa)
      for (l = l.child; l !== null; )
        Ys(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Ys(l, t, e) {
    switch (l.tag) {
      case 26:
        Ea(
          l,
          t,
          e
        ), l.flags & Sa && (l.memoizedState !== null ? kd(
          e,
          Xt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && V0(e, l)));
        break;
      case 5:
        Ea(
          l,
          t,
          e
        ), l.flags & Sa && (l = l.stateNode, (t & 335544128) === t && V0(e, l));
        break;
      case 3:
      case 4:
        var a = Xt;
        Xt = en(l.stateNode.containerInfo), Ea(
          l,
          t,
          e
        ), Xt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = Sa, Sa = 16777216, Ea(
          l,
          t,
          e
        ), Sa = a) : Ea(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & Sa) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var u = l.stateNode;
          u.paired = null, Et === null && (Et = /* @__PURE__ */ new Map()), Et.set(a, u);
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
  function Bs(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Fu(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Ql = a, js(
            a,
            l
          );
        }
      Bs(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Gs(l), l = l.sibling;
  }
  function Gs(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Fu(l), l.flags & 2048 && je(9, l, l.return);
        break;
      case 3:
        Fu(l);
        break;
      case 12:
        Fu(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, Si(l)) : Fu(l);
        break;
      default:
        Fu(l);
    }
  }
  function Si(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Ql = a, js(
            a,
            l
          );
        }
      Bs(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          je(8, t, t.return), Si(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, Si(t));
          break;
        default:
          Si(t);
      }
      l = l.sibling;
    }
  }
  function js(l, t) {
    for (; Ql !== null; ) {
      var e = Ql;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          je(8, e, t);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Ru(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Ql = a;
      else
        l: for (e = l; Ql !== null; ) {
          a = Ql;
          var u = a.sibling, n = a.return;
          if (ps(a), a === e) {
            Ql = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Ql = u;
            break l;
          }
          Ql = n;
        }
    }
  }
  var Jy = {
    getCacheForType: function(l) {
      var t = Ll(Cl), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Ll(Cl).controller.signal;
    }
  }, wy = typeof WeakMap == "function" ? WeakMap : Map, ul = 0, dl = null, J = null, F = 0, ol = 0, bt = null, Qe = !1, ka = !1, jf = !1, Ee = 0, Al = 0, Ze = 0, ba = 0, Ei = 0, Tt = 0, Ia = 0, Wu = null, ot = null, Xf = !1, bi = 0, Xs = 0, Ti = 1 / 0, zi = null, Ve = null, _l = 0, Zt = null, Ta = null, te = 0, Qf = 0, Zf = null, Qs = null, Pa = null, lu = null, tu = null, ku = 0, _i = null;
  function zt() {
    return (ul & 2) !== 0 && F !== 0 ? F & -F : U.T !== null ? kf() : xo();
  }
  function Zs() {
    if (Tt === 0)
      if ((F & 536870912) === 0 || L) {
        var l = gn;
        gn <<= 1, (gn & 3932160) === 0 && (gn = 262144), Tt = l;
      } else Tt = 536870912;
    return l = Kl.current, l !== null && (l.flags |= 32), Tt;
  }
  function eu(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = T0(
        oe(l.memoizedProps, e)
      )), lu === null && (lu = []), lu.push(t.bind(null, a));
    }
  }
  function rt(l, t, e) {
    (l === dl && (ol === 2 || ol === 9) || l.cancelPendingCommit !== null) && (au(l, 0), xe(
      l,
      F,
      Tt,
      !1
    )), Su(l, e), ((ul & 2) === 0 || l !== dl) && (l === dl && ((ul & 2) === 0 && (ba |= e), Al === 4 && xe(
      l,
      F,
      Tt,
      !1
    )), ee(l));
  }
  function Vs(l, t, e) {
    if ((ul & 6) !== 0) throw Error(h(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || gu(l, t), u = a ? Wy(l, t) : xf(l, t, !0), n = a;
    do {
      if (u === 0) {
        ka && !a && xe(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !$y(e)) {
          u = xf(l, t, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = l.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            l: {
              var c = l;
              u = Wu;
              var f = c.current.memoizedState.isDehydrated;
              if (f && (au(c, i).flags |= 256), i = xf(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (jf && !f) {
                  c.errorRecoveryDisabledLanes |= n, ba |= n, u = 4;
                  break l;
                }
                n = ot, ot = u, n !== null && (ot === null ? ot = n : ot.push.apply(
                  ot,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          au(l, 0), xe(l, t, 0, !0);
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
              xe(
                a,
                t,
                Tt,
                !Qe
              );
              break l;
            case 2:
              ot = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(h(329));
          }
          if ((t & 62914560) === t && (u = bi + 300 - vt(), 10 < u)) {
            if (xe(
              a,
              t,
              Tt,
              !Qe
            ), En(a, 0, !0) !== 0) break l;
            te = t, a.timeoutHandle = fo(
              xs.bind(
                null,
                a,
                e,
                ot,
                zi,
                Xf,
                t,
                Tt,
                ba,
                Ia,
                Qe,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          xs(
            a,
            e,
            ot,
            zi,
            Xf,
            t,
            Tt,
            ba,
            Ia,
            Qe,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ee(l);
  }
  function xs(l, t, e, a, u, n, i, c, f, v, g, T, m, d) {
    l.timeoutHandle = -1;
    var O = t.subtreeFlags, C = (n & 335544064) === n;
    if (T = null, (C || O & 8192 || (O & 16785408) === 16785408) && (T = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Jt
    }, Et = null, Ys(
      t,
      n,
      T
    ), C && (O = T, C = l.containerInfo, C = (C.nodeType === 9 ? C : C.ownerDocument).__reactViewTransition, C != null && (O.count++, O.waitingForViewTransition = !0, O = nn.bind(O), C.finished.then(O, O))), O = (n & 62914560) === n ? bi - vt() : (n & 4194048) === n ? Xs - vt() : 0, O = Id(
      T,
      O
    ), O !== null)) {
      te = n, l.cancelPendingCommit = O(
        ks.bind(
          null,
          l,
          t,
          n,
          e,
          a,
          u,
          i,
          c,
          f,
          v,
          g,
          T,
          null,
          m,
          d
        )
      ), xe(l, n, i, !v);
      return;
    }
    ks(
      l,
      t,
      n,
      e,
      a,
      u,
      i,
      c,
      f,
      v,
      g,
      T
    );
  }
  function $y(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!gt(n(), u)) return !1;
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
  function xe(l, t, e, a) {
    t = jo(l, t), t &= ~Ei, t &= ~ba, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - dt(u), i = 1 << n;
      a[n] = -1, u &= ~i;
    }
    e !== 0 && Qo(l, e, t);
  }
  function Oi() {
    return (ul & 6) === 0 ? (Iu(0), !1) : !0;
  }
  function Vf() {
    if (J !== null) {
      if (ol === 0)
        var l = J.return;
      else
        l = J, ve = fa = null, Fc(l), xa = null, Yu = 0, l = J;
      for (; l !== null; )
        ss(l.alternate, l), l = l.return;
      J = null;
    }
  }
  function au(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, Sd(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), te = 0, Vf(), dl = l, J = e = me(l.current, null), F = t, ol = 0, bt = null, Qe = !1, ka = gu(l, t), jf = !1, Ia = Tt = Ei = ba = Ze = Al = 0, ot = Wu = null, Xf = !1, Ee = jo(l, t), Rn(), e;
  }
  function Ls(l, t) {
    V = null, U.H = ai, t === Va || t === xn ? (t = kr(), ol = 3) : t === Bc ? (t = kr(), ol = 4) : ol = t === mf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, bt = t, J === null && (Al = 1, ui(
      l,
      Mt(t, l.current)
    ));
  }
  function Ks() {
    var l = Kl.current;
    return l === null ? !0 : (F & 4194048) === F ? kl === null : (F & 62914560) === F || (F & 536870912) !== 0 ? l === kl : !1;
  }
  function Js() {
    var l = U.H;
    return U.H = ai, l === null ? ai : l;
  }
  function ws() {
    var l = U.A;
    return U.A = Jy, l;
  }
  function Ni() {
    Al = 4, Qe || (F & 4194048) !== F && Kl.current !== null || (ka = !0), (Ze & 134217727) === 0 && (ba & 134217727) === 0 || dl === null || xe(
      dl,
      F,
      Tt,
      !1
    );
  }
  function xf(l, t, e) {
    var a = ul;
    ul |= 2;
    var u = Js(), n = ws();
    (dl !== l || F !== t) && (zi = null, au(l, t)), t = !1;
    var i = Al;
    l: do
      try {
        if (ol !== 0 && J !== null) {
          var c = J, f = bt;
          switch (ol) {
            case 8:
              Vf(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Kl.current === null && (t = !0);
              var v = ol;
              if (ol = 0, bt = null, uu(l, c, f, v), e && ka) {
                i = 0;
                break l;
              }
              break;
            default:
              v = ol, ol = 0, bt = null, uu(l, c, f, v);
          }
        }
        Fy(), i = Al;
        break;
      } catch (g) {
        Ls(l, g);
      }
    while (!0);
    return t && l.shellSuspendCounter++, ve = fa = null, ul = a, U.H = u, U.A = n, J === null && (dl = null, F = 0, Rn()), i;
  }
  function Fy() {
    for (; J !== null; ) $s(J);
  }
  function Wy(l, t) {
    var e = ul;
    ul |= 2;
    var a = Js(), u = ws();
    dl !== l || F !== t ? (zi = null, Ti = vt() + 500, au(l, t)) : ka = gu(
      l,
      t
    );
    l: do
      try {
        if (ol !== 0 && J !== null) {
          t = J;
          var n = bt;
          t: switch (ol) {
            case 1:
              ol = 0, bt = null, uu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Fr(n)) {
                ol = 0, bt = null, Fs(t);
                break;
              }
              t = function() {
                ol !== 2 && ol !== 9 || dl !== l || (ol = 7), ee(l);
              }, n.then(t, t);
              break l;
            case 3:
              ol = 7;
              break l;
            case 4:
              ol = 5;
              break l;
            case 7:
              Fr(n) ? (ol = 0, bt = null, Fs(t)) : (ol = 0, bt = null, uu(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (J.tag) {
                case 26:
                  i = J.memoizedState;
                case 5:
                case 27:
                  var c = J;
                  if (i ? Q0(i) : c.stateNode.complete) {
                    ol = 0, bt = null;
                    var f = c.sibling;
                    if (f !== null) J = f;
                    else {
                      var v = c.return;
                      v !== null ? (J = v, Ai(v)) : J = null;
                    }
                    break t;
                  }
              }
              ol = 0, bt = null, uu(l, t, n, 5);
              break;
            case 6:
              ol = 0, bt = null, uu(l, t, n, 6);
              break;
            case 8:
              Vf(), Al = 6;
              break l;
            default:
              throw Error(h(462));
          }
        }
        ky();
        break;
      } catch (g) {
        Ls(l, g);
      }
    while (!0);
    return ve = fa = null, U.H = a, U.A = u, ul = e, J !== null ? 0 : (dl = null, F = 0, Rn(), Al);
  }
  function ky() {
    for (; J !== null && !yv(); )
      $s(J);
  }
  function $s(l) {
    var t = rs(l.alternate, l, Ee);
    l.memoizedProps = l.pendingProps, t === null ? Ai(l) : J = t;
  }
  function Fs(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = as(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          F
        );
        break;
      case 11:
        t = as(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          F
        );
        break;
      case 5:
        Fc(t);
        var a = t;
        a === jl && (L ? (jn(a), a.tag === 5 && a.stateNode != null && (gl = a.stateNode)) : (jn(a), L = !0));
      default:
        ss(e, t), t = J = jr(t, Ee), t = rs(e, t, Ee);
    }
    l.memoizedProps = l.pendingProps, t === null ? Ai(l) : J = t;
  }
  function uu(l, t, e, a) {
    ve = fa = null, Fc(t), xa = null, Yu = 0;
    var u = t.return;
    try {
      if (jy(
        l,
        u,
        t,
        e,
        F
      )) {
        Al = 1, ui(
          l,
          Mt(e, l.current)
        ), J = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw J = u, n;
      Al = 1, ui(
        l,
        Mt(e, l.current)
      ), J = null;
      return;
    }
    t.flags & 32768 ? (L || a === 1 ? l = !0 : ka || (F & 536870912) !== 0 ? l = !1 : (Qe = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Kl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Ws(t, l)) : Ai(t);
  }
  function Ai(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Ws(
          t,
          Qe
        );
        return;
      }
      l = t.return;
      var e = Vy(
        t.alternate,
        t,
        Ee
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
    Al === 0 && (Al = 5);
  }
  function Ws(l, t) {
    do {
      var e = xy(l.alternate, l);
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
    Al = 6, J = null;
  }
  function ks(l, t, e, a, u, n, i, c, f, v, g, T) {
    l.cancelPendingCommit = null;
    do
      pi();
    while (_l !== 0);
    if ((ul & 6) !== 0) throw Error(h(327));
    if (t !== null) {
      if (t === l.current) throw Error(h(177));
      l === dl && (J = dl = null, F = 0), Ta = t, Zt = l, te = e, Zf = u, Qs = a, Iy(
        l,
        t,
        e,
        i,
        c,
        f,
        T
      );
    }
  }
  function Iy(l, t, e, a, u, n, i) {
    var c = t.lanes | t.childLanes;
    if (Qf = c, c |= _c, Ov(
      l,
      e,
      c,
      a,
      u,
      n
    ), lu = null, (e & 335544064) === e ? (tu = Ay(l), a = 10262) : (tu = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, ud(dn, function() {
      return wf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), si = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = U.T, U.T = null, u = Q.p, Q.p = 2, n = ul, ul |= 4;
      try {
        Ly(l, t, e);
      } finally {
        ul = n, Q.p = u, U.T = a;
      }
    }
    _l = 1, si ? Pa = Od(
      i,
      l.containerInfo,
      tu,
      Lf,
      Kf,
      ld,
      Jf,
      wf,
      Py
    ) : (Lf(), Kf(), Jf());
  }
  function Py(l) {
    if (_l !== 0) {
      var t = Zt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function ld() {
    _l === 3 && (_l = 0, Hs(Ta, Zt), _l = 4);
  }
  function Lf() {
    if (_l === 1) {
      _l = 0;
      var l = Zt, t = Ta, e = te, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = U.T, U.T = null;
        var u = Q.p;
        Q.p = 2;
        var n = ul;
        ul |= 4;
        try {
          wu = di = !1, Us(t, l, e), e = no;
          var i = Mr(l.containerInfo), c = e.focusedElem, f = e.selectionRange;
          if (i !== c && c && c.ownerDocument && pr(
            c.ownerDocument.documentElement,
            c
          )) {
            if (f !== null && Sc(c)) {
              var v = f.start, g = f.end;
              if (g === void 0 && (g = v), "selectionStart" in c)
                c.selectionStart = v, c.selectionEnd = Math.min(
                  g,
                  c.value.length
                );
              else {
                var T = c.ownerDocument || document, m = T && T.defaultView || window;
                if (m.getSelection) {
                  var d = m.getSelection(), O = c.textContent.length, C = Math.min(f.start, O), x = f.end === void 0 ? C : Math.min(f.end, O);
                  !d.extend && C > x && (i = x, x = C, C = i);
                  var s = Ar(
                    c,
                    C
                  ), o = Ar(
                    c,
                    x
                  );
                  if (s && o && (d.rangeCount !== 1 || d.anchorNode !== s.node || d.anchorOffset !== s.offset || d.focusNode !== o.node || d.focusOffset !== o.offset)) {
                    var y = T.createRange();
                    y.setStart(s.node, s.offset), d.removeAllRanges(), C > x ? (d.addRange(y), d.extend(o.node, o.offset)) : (y.setEnd(o.node, o.offset), d.addRange(y));
                  }
                }
              }
            }
            for (T = [], d = c; d = d.parentNode; )
              d.nodeType === 1 && T.push({
                element: d,
                left: d.scrollLeft,
                top: d.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < T.length; c++) {
              var b = T[c];
              b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
            }
          }
          su = !!uo, no = uo = null;
        } finally {
          ul = n, Q.p = u, U.T = a;
        }
      }
      l.current = t, _l = 2;
    }
  }
  function Kf() {
    if (_l === 2) {
      _l = 0;
      var l = Zt, t = Ta, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = U.T, U.T = null;
        var a = Q.p;
        Q.p = 2;
        var u = ul;
        ul |= 4;
        try {
          Ns(l, t.alternate, t);
        } finally {
          ul = u, Q.p = a, U.T = e;
        }
      }
      _l = 3;
    }
  }
  function Jf() {
    if (_l === 4 || _l === 3) {
      _l = 0;
      var l = Pa;
      Pa = null, dv();
      var t = Zt, e = Ta, a = te, u = Qs, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? _l = 5 : (_l = 0, Ta = Zt = null, Is(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Ve = null), lc(a), e = e.stateNode, yt && typeof yt.onCommitFiberRoot == "function")
        try {
          yt.onCommitFiberRoot(
            hu,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = U.T, n = Q.p, Q.p = 2, U.T = null;
        try {
          for (var i = t.onRecoverableError, c = 0; c < u.length; c++) {
            var f = u[c];
            i(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          U.T = e, Q.p = n;
        }
      }
      if (u = lu, i = tu, tu = null, u !== null && (lu = null, i === null && (i = []), l !== null))
        for (f = 0; f < u.length; f++)
          e = (0, u[f])(
            i
          ), e !== void 0 && l.finished.finally(e);
      (te & 3) !== 0 && pi(), ee(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === _i ? ku++ : (ku = 0, _i = t) : (ku = 0, _i = null), Iu(0);
    }
  }
  function Is(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Ru(t)));
  }
  function pi() {
    return Pa !== null && (Pa.skipTransition(), Pa = null), Lf(), Kf(), Jf(), wf();
  }
  function wf() {
    if (_l !== 5) return !1;
    var l = Zt, t = Qf;
    Qf = 0;
    var e = lc(te), a = U.T, u = Q.p;
    try {
      Q.p = 32 > e ? 32 : e, U.T = null, e = Zf, Zf = null;
      var n = Zt, i = te;
      if (_l = 0, Ta = Zt = null, te = 0, (ul & 6) !== 0) throw Error(h(331));
      var c = ul;
      if (ul |= 4, Gs(n.current), qs(
        n,
        n.current,
        i,
        e
      ), ul = c, Iu(0, !1), yt && typeof yt.onPostCommitFiberRoot == "function")
        try {
          yt.onPostCommitFiberRoot(hu, n);
        } catch {
        }
      return !0;
    } finally {
      Q.p = u, U.T = a, Is(l, t);
    }
  }
  function Ps(l, t, e) {
    t = Mt(e, t), t = rf(l.stateNode, t, 2), l = qe(l, t, 2), l !== null && (Su(l, 2), ee(l));
  }
  function rl(l, t, e) {
    if (l.tag === 3)
      Ps(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Ps(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ve === null || !Ve.has(a))) {
            l = Mt(e, l), e = Fm(2), a = qe(t, e, 2), a !== null && (Wm(
              e,
              a,
              t,
              l
            ), Su(a, 2), ee(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function $f(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new wy();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (jf = !0, u.add(e), l = td.bind(null, l, t, e), t.then(l, l));
  }
  function td(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, dl === l && (F & e) === e && ((Al === 4 || Al === 3 && (F & 62914560) === F && 300 > vt() - bi) && (ul & 2) === 0 ? au(l, 0) : Ei |= e, Ia === F && (Ia = 0)), ee(l);
  }
  function l0(l, t) {
    t === 0 && (t = Xo()), l = na(l, t), l !== null && (Su(l, t), ee(l));
  }
  function ed(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), l0(l, e);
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
        throw Error(h(314));
    }
    a !== null && a.delete(t), l0(l, e);
  }
  function ud(l, t) {
    return Wi(l, t);
  }
  var nu = null, iu = null, Ff = !1, Mi = !1, Wf = !1, Le = 0;
  function ee(l) {
    l !== iu && l.next === null && (iu === null ? nu = iu = l : iu = iu.next = l), Mi = !0, Ff || (Ff = !0, id());
  }
  function Iu(l, t) {
    if (!Wf && Mi) {
      Wf = !0;
      do
        for (var e = !1, a = nu; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              n = (1 << 31 - dt(42 | l) + 1) - 1, n &= u & ~(i & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, u0(a, n));
          } else
            n = F, n = En(
              a,
              a === dl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || gu(a, n) || (e = !0, u0(a, n));
          a = a.next;
        }
      while (e);
      Wf = !1;
    }
  }
  function nd() {
    t0();
  }
  function t0() {
    Mi = Ff = !1;
    var l = 0;
    Le !== 0 && gd() && (l = Le);
    for (var t = vt(), e = null, a = nu; a !== null; ) {
      var u = a.next, n = e0(a, t);
      n === 0 ? (a.next = null, e === null ? nu = u : e.next = u, u === null && (iu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (Mi = !0)), a = u;
    }
    _l !== 0 && _l !== 5 || Iu(l), Le !== 0 && (Le = 0);
  }
  function e0(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - dt(n), c = 1 << i, f = u[i];
      f === -1 ? ((c & e) === 0 || (c & a) !== 0) && (u[i] = _v(c, t)) : f <= t && (l.expiredLanes |= c), n &= ~c;
    }
    if (t = dl, e = F, e = En(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (ol === 2 || ol === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && ki(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || gu(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && ki(a), lc(e)) {
        case 2:
        case 8:
          e = Bo;
          break;
        case 32:
          e = dn;
          break;
        case 268435456:
          e = Go;
          break;
        default:
          e = dn;
      }
      return a = a0.bind(null, l), e = Wi(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && ki(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function a0(l, t) {
    if (_l !== 0 && _l !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (pi() && l.callbackNode !== e)
      return null;
    var a = F;
    return a = En(
      l,
      l === dl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Vs(l, a, t), e0(l, vt()), l.callbackNode != null && l.callbackNode === e ? a0.bind(null, l) : null);
  }
  function u0(l, t) {
    if (pi()) return null;
    Vs(l, t, !0);
  }
  function id() {
    Ed(function() {
      (ul & 6) !== 0 ? Wi(
        Yo,
        nd
      ) : t0();
    });
  }
  function kf() {
    if (Le === 0) {
      var l = ma;
      l === 0 && (l = hn, hn <<= 1, (hn & 261888) === 0 && (hn = 256)), Le = l;
    }
    return Le;
  }
  function n0(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : On(l);
  }
  function cd(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = n0(
        (u[nt] || null).action
      ), i = a.submitter;
      i && (t = (t = i[nt] || null) ? n0(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var c = new Mn(
        "action",
        "action",
        null,
        a,
        u
      );
      l.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Le !== 0) {
                  var f = new FormData(u, i);
                  uf(
                    e,
                    {
                      pending: !0,
                      data: f,
                      method: u.method,
                      action: n
                    },
                    null,
                    f
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), f = new FormData(u, i), uf(
                  e,
                  {
                    pending: !0,
                    data: f,
                    method: u.method,
                    action: n
                  },
                  n,
                  f
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var If = 0; If < zc.length; If++) {
    var Pf = zc[If], fd = Pf.toLowerCase(), od = Pf[0].toUpperCase() + Pf.slice(1);
    Gt(
      fd,
      "on" + od
    );
  }
  Gt(Ur, "onAnimationEnd"), Gt(Rr, "onAnimationIteration"), Gt(Hr, "onAnimationStart"), Gt("dblclick", "onDoubleClick"), Gt("focusin", "onFocus"), Gt("focusout", "onBlur"), Gt(Sy, "onTransitionRun"), Gt(Ey, "onTransitionStart"), Gt(by, "onTransitionCancel"), Gt(qr, "onTransitionEnd"), Ma("onMouseEnter", ["mouseout", "mouseover"]), Ma("onMouseLeave", ["mouseout", "mouseover"]), Ma("onPointerEnter", ["pointerout", "pointerover"]), Ma("onPointerLeave", ["pointerout", "pointerover"]), ea(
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
  function i0(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], f = c.instance, v = c.currentTarget;
            if (c = c.listener, f !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = v;
            try {
              n(u);
            } catch (g) {
              Un(g);
            }
            u.currentTarget = null, n = f;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], f = c.instance, v = c.currentTarget, c = c.listener, f !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = v;
            try {
              n(u);
            } catch (g) {
              Un(g);
            }
            u.currentTarget = null, n = f;
          }
      }
    }
  }
  function w(l, t) {
    var e = t[Ko];
    e === void 0 && (e = t[Ko] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (c0(t, l, 2, !1), e.add(a));
  }
  function lo(l, t, e) {
    var a = 0;
    t && (a |= 4), c0(
      e,
      l,
      a,
      t
    );
  }
  var Di = "_reactListening" + Math.random().toString(36).slice(2);
  function to(l) {
    if (!l[Di]) {
      l[Di] = !0, $o.forEach(function(e) {
        e !== "selectionchange" && (rd.has(e) || lo(e, !1, l), lo(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Di] || (t[Di] = !0, lo("selectionchange", !1, t));
    }
  }
  function c0(l, t, e, a) {
    switch (W0(t)) {
      case 2:
        var u = e1;
        break;
      case 8:
        u = a1;
        break;
      default:
        u = zo;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !fc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function eo(l, t, e, a, u) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === u) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var f = i.tag;
              if ((f === 3 || f === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = ta(c), i === null) return;
            if (f = i.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              a = n = i;
              continue l;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    cr(function() {
      var v = n, g = ic(e), T = [];
      l: {
        var m = Yr.get(l);
        if (m !== void 0) {
          var d = Mn, O = l;
          switch (l) {
            case "keypress":
              if (An(e) === 0) break l;
            case "keydown":
            case "keyup":
              d = $v;
              break;
            case "focusin":
              O = "focus", d = sc;
              break;
            case "focusout":
              O = "blur", d = sc;
              break;
            case "beforeblur":
            case "afterblur":
              d = sc;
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
              d = rr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              d = Bv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              d = Pv;
              break;
            case Ur:
            case Rr:
            case Hr:
              d = Xv;
              break;
            case qr:
              d = ty;
              break;
            case "scroll":
            case "scrollend":
              d = qv;
              break;
            case "wheel":
              d = ay;
              break;
            case "copy":
            case "cut":
            case "paste":
              d = Zv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              d = sr;
              break;
            case "submit":
              d = kv;
              break;
            case "toggle":
            case "beforetoggle":
              d = ny;
          }
          var C = (t & 4) !== 0, x = !C && (l === "scroll" || l === "scrollend"), s = C ? m !== null ? m + "Capture" : null : m;
          C = [];
          for (var o = v, y; o !== null; ) {
            var b = o;
            if (y = b.stateNode, b = b.tag, b !== 5 && b !== 26 && b !== 27 || y === null || s === null || (b = Tu(o, s), b != null && C.push(
              ln(o, b, y)
            )), x) break;
            o = o.return;
          }
          0 < C.length && (m = new d(
            m,
            O,
            null,
            e,
            g
          ), T.push({ event: m, listeners: C }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (d = l === "mouseover" || l === "pointerover", m = l === "mouseout" || l === "pointerout", d && e !== nc && (O = e.relatedTarget || e.fromElement) && (ta(O) || O[Na]))
            break l;
          (m || d) && (O = g.window === g ? g : (d = g.ownerDocument) ? d.defaultView || d.parentWindow : window, m ? (d = e.relatedTarget || e.toElement, m = v, d = d ? ta(d) : null, d !== null && (x = A(d), C = d.tag, d !== x || C !== 5 && C !== 27 && C !== 6) && (d = null)) : (m = null, d = v), m !== d && (C = rr, b = "onMouseLeave", s = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (C = sr, b = "onPointerLeave", s = "onPointerEnter", o = "pointer"), x = m == null ? O : bu(m), y = d == null ? O : bu(d), O = new C(
            b,
            o + "leave",
            m,
            e,
            g
          ), O.target = x, O.relatedTarget = y, b = null, ta(g) === v && (C = new C(
            s,
            o + "enter",
            d,
            e,
            g
          ), C.target = y, C.relatedTarget = x, b = C), x = b, C = m && d ? mt(
            m,
            d,
            md
          ) : null, m !== null && f0(
            T,
            O,
            m,
            C,
            !1
          ), d !== null && x !== null && f0(
            T,
            x,
            d,
            C,
            !0
          )));
        }
        l: {
          if (m = v ? bu(v) : window, d = m.nodeName && m.nodeName.toLowerCase(), d === "select" || d === "input" && m.type === "file")
            var D = br;
          else if (Sr(m))
            if (Tr)
              D = dy;
            else {
              D = vy;
              var W = sy;
            }
          else
            d = m.nodeName, !d || d.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? v && uc(v.elementType) && (D = br) : D = yy;
          if (D && (D = D(l, v))) {
            Er(
              T,
              D,
              e,
              g
            );
            break l;
          }
          W && W(l, m, v);
        }
        switch (W = v ? bu(v) : window, l) {
          case "focusin":
            (Sr(W) || W.contentEditable === "true") && (qa = W, Ec = v, Du = null);
            break;
          case "focusout":
            Du = Ec = qa = null;
            break;
          case "mousedown":
            bc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            bc = !1, Dr(T, e, g);
            break;
          case "selectionchange":
            if (gy) break;
          case "keydown":
          case "keyup":
            Dr(T, e, g);
        }
        var R;
        if (yc)
          l: {
            switch (l) {
              case "compositionstart":
                var G = "onCompositionStart";
                break l;
              case "compositionend":
                G = "onCompositionEnd";
                break l;
              case "compositionupdate":
                G = "onCompositionUpdate";
                break l;
            }
            G = void 0;
          }
        else
          Ha ? hr(l, e) && (G = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (G = "onCompositionStart");
        G && (vr && e.locale !== "ko" && (Ha || G !== "onCompositionStart" ? G === "onCompositionEnd" && Ha && (R = fr()) : (Ne = g, oc = "value" in Ne ? Ne.value : Ne.textContent, Ha = !0)), W = Ci(v, G), 0 < W.length && (G = new mr(
          G,
          l,
          null,
          e,
          g
        ), T.push({ event: G, listeners: W }), R ? G.data = R : (R = gr(e), R !== null && (G.data = R)))), (R = cy ? fy(l, e) : oy(l, e)) && (G = Ci(v, "onBeforeInput"), 0 < G.length && (W = new mr(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          g
        ), T.push({
          event: W,
          listeners: G
        }), W.data = R)), cd(
          T,
          l,
          v,
          e,
          g
        );
      }
      i0(T, t);
    });
  }
  function ln(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function Ci(l, t) {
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
  function f0(l, t, e, a, u) {
    for (var n = t._reactName, i = []; e !== null && e !== a; ) {
      var c = e, f = c.alternate, v = c.stateNode;
      if (c = c.tag, f !== null && f === a) break;
      c !== 5 && c !== 26 && c !== 27 || v === null || (f = v, u ? (v = Tu(e, n), v != null && i.unshift(
        ln(e, v, f)
      )) : u || (v = Tu(e, n), v != null && i.push(
        ln(e, v, f)
      ))), e = e.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var sd = /\r\n?/g, vd = /\u0000|\uFFFD/g;
  function o0(l) {
    return (typeof l == "string" ? l : "" + l).replace(sd, `
`).replace(vd, "");
  }
  function r0(l, t) {
    return t = o0(t), o0(l) === t;
  }
  function ml(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Ca(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Ca(l, "" + a);
        else return;
        break;
      case "className":
        _n(l, "class", a);
        break;
      case "tabIndex":
        _n(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        _n(l, e, a);
        break;
      case "style":
        nr(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          _n(l, "data", a);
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
        a = On(a), l.setAttribute(e, a);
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
          typeof n == "function" && (e === "formAction" ? (t !== "input" && ml(l, t, "name", u.name, u, null), ml(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), ml(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), ml(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (ml(l, t, "encType", u.encType, u, null), ml(l, t, "method", u.method, u, null), ml(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = On(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Jt);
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
        e = On(a), l.setAttributeNS(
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
        w("beforetoggle", l), w("toggle", l), zn(l, "popover", a);
        break;
      case "xlinkActuate":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ce(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ce(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ce(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ce(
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
          e = Rv.get(e) || e, zn(l, e, a);
        else return;
    }
    tl = !0;
  }
  function ao(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        nr(l, a, n);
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
        a != null && w("scroll", l);
        return;
      case "onScrollEnd":
        a != null && w("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Jt);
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
        if (!Fo.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[nt] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            tl = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : zn(l, e, a);
          }
        return;
    }
    tl = !0;
  }
  function $l(l, t, e) {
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
            var i = e[n];
            if (i != null)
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
                  ml(l, t, n, i, e, null);
              }
          }
        u && ml(l, t, "srcSet", e.srcSet, e, null), a && ml(l, t, "src", e.src, e, null);
        return;
      case "input":
        w("invalid", l);
        var c = n = i = u = null, f = null, v = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var g = e[a];
            if (g != null)
              switch (a) {
                case "name":
                  u = g;
                  break;
                case "type":
                  i = g;
                  break;
                case "checked":
                  f = g;
                  break;
                case "defaultChecked":
                  v = g;
                  break;
                case "value":
                  n = g;
                  break;
                case "defaultValue":
                  c = g;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null)
                    throw Error(h(137, t));
                  break;
                default:
                  ml(l, t, a, g, e, null);
              }
          }
        tr(
          l,
          n,
          c,
          f,
          v,
          i,
          u,
          !1
        );
        return;
      case "select":
        w("invalid", l), a = i = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (c = e[u], c != null))
            switch (u) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                ml(l, t, u, c, e, null);
            }
        t = n, e = i, l.multiple = !!a, t != null ? Da(l, !!a, t, !1) : e != null && Da(l, !!a, e, !0);
        return;
      case "textarea":
        w("invalid", l), n = u = a = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (c = e[i], c != null))
            switch (i) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                u = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(h(91));
                break;
              default:
                ml(l, t, i, c, e, null);
            }
        ar(l, a, u, n);
        return;
      case "option":
        for (f in e)
          e.hasOwnProperty(f) && (a = e[f], a != null) && (f === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : ml(l, t, f, a, e, null));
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
        for (a = 0; a < Pu.length; a++)
          w(Pu[a], l);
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
        for (v in e)
          if (e.hasOwnProperty(v) && (a = e[v], a != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(h(137, t));
              default:
                ml(l, t, v, a, e, null);
            }
        return;
      default:
        if (uc(t)) {
          for (g in e)
            e.hasOwnProperty(g) && (a = e[g], a !== void 0 && ao(
              l,
              t,
              g,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (c in e)
      e.hasOwnProperty(c) && (a = e[c], a != null && ml(l, t, c, a, e, null));
  }
  var yd = {};
  function dd(l, t, e, a) {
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
        var u = null, n = null, i = null, c = null, f = null, v = null, g = null;
        for (d in e) {
          var T = e[d];
          if (e.hasOwnProperty(d) && T != null)
            switch (d) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = T;
              default:
                a.hasOwnProperty(d) || ml(l, t, d, null, a, T);
            }
        }
        for (var m in a) {
          var d = a[m];
          if (T = e[m], a.hasOwnProperty(m) && (d != null || T != null))
            switch (m) {
              case "type":
                d !== T && (tl = !0), n = d;
                break;
              case "name":
                d !== T && (tl = !0), u = d;
                break;
              case "checked":
                d !== T && (tl = !0), v = d;
                break;
              case "defaultChecked":
                d !== T && (tl = !0), g = d;
                break;
              case "value":
                d !== T && (tl = !0), i = d;
                break;
              case "defaultValue":
                d !== T && (tl = !0), c = d;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (d != null)
                  throw Error(h(137, t));
                break;
              default:
                d !== T && ml(
                  l,
                  t,
                  m,
                  d,
                  a,
                  T
                );
            }
        }
        ec(
          l,
          i,
          c,
          f,
          v,
          g,
          n,
          u
        );
        return;
      case "select":
        d = i = c = m = null;
        for (n in e)
          if (f = e[n], e.hasOwnProperty(n) && f != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                d = f;
              default:
                a.hasOwnProperty(n) || ml(
                  l,
                  t,
                  n,
                  null,
                  a,
                  f
                );
            }
        for (u in a)
          if (n = a[u], f = e[u], a.hasOwnProperty(u) && (n != null || f != null))
            switch (u) {
              case "value":
                n !== f && (tl = !0), m = n;
                break;
              case "defaultValue":
                n !== f && (tl = !0), c = n;
                break;
              case "multiple":
                n !== f && (tl = !0), i = n;
              default:
                n !== f && ml(
                  l,
                  t,
                  u,
                  n,
                  a,
                  f
                );
            }
        t = c, e = i, a = d, m != null ? Da(l, !!e, m, !1) : !!a != !!e && (t != null ? Da(l, !!e, t, !0) : Da(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        d = m = null;
        for (c in e)
          if (u = e[c], e.hasOwnProperty(c) && u != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                ml(l, t, c, null, a, u);
            }
        for (i in a)
          if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                u !== n && (tl = !0), m = u;
                break;
              case "defaultValue":
                u !== n && (tl = !0), d = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(h(91));
                break;
              default:
                u !== n && ml(l, t, i, u, a, n);
            }
        er(l, m, d);
        return;
      case "option":
        for (var O in e)
          m = e[O], e.hasOwnProperty(O) && m != null && !a.hasOwnProperty(O) && (O === "selected" ? l.selected = !1 : ml(
            l,
            t,
            O,
            null,
            a,
            m
          ));
        for (f in a)
          m = a[f], d = e[f], a.hasOwnProperty(f) && m !== d && (m != null || d != null) && (f === "selected" ? (m !== d && (tl = !0), l.selected = m && typeof m != "function" && typeof m != "symbol") : ml(
            l,
            t,
            f,
            m,
            a,
            d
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
          m = e[C], e.hasOwnProperty(C) && m != null && !a.hasOwnProperty(C) && ml(l, t, C, null, a, m);
        for (v in a)
          if (m = a[v], d = e[v], a.hasOwnProperty(v) && m !== d && (m != null || d != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (m != null)
                  throw Error(h(137, t));
                break;
              default:
                ml(
                  l,
                  t,
                  v,
                  m,
                  a,
                  d
                );
            }
        return;
      default:
        if (uc(t)) {
          for (var x in e)
            m = e[x], e.hasOwnProperty(x) && m !== void 0 && !a.hasOwnProperty(x) && ao(
              l,
              t,
              x,
              void 0,
              a,
              m
            );
          for (g in a)
            m = a[g], d = e[g], !a.hasOwnProperty(g) || m === d || m === void 0 && d === void 0 || ao(
              l,
              t,
              g,
              m,
              a,
              d
            );
          return;
        }
    }
    for (var s in e)
      m = e[s], e.hasOwnProperty(s) && m != null && !a.hasOwnProperty(s) && ml(l, t, s, null, a, m);
    for (T in a)
      m = a[T], d = e[T], !a.hasOwnProperty(T) || m === d || m == null && d == null || ml(l, t, T, m, a, d);
  }
  function m0(l) {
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
  function hd() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, i = u.initiatorType, c = u.duration;
        if (n && c && m0(i)) {
          for (i = 0, c = u.responseEnd, a += 1; a < e.length; a++) {
            var f = e[a], v = f.startTime;
            if (v > c) break;
            var g = f.transferSize, T = f.initiatorType;
            g && m0(T) && (f = f.responseEnd, i += g * (f < c ? 1 : (c - v) / (f - v)));
          }
          if (--a, t += 8 * (n + i) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var uo = null, no = null;
  function tn(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function s0(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function v0(l, t) {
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
  function y0(l, t, e, a) {
    return e = tn(
      e
    ).createElement(l), e[xl] = a, e[nt] = t, $l(e, l, t), Gl(e), e;
  }
  function io(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var co = null;
  function gd() {
    var l = window.event;
    return l && l.type === "popstate" ? l === co ? !1 : (co = l, !0) : (co = null, !1);
  }
  var fo = typeof setTimeout == "function" ? setTimeout : void 0, Sd = typeof clearTimeout == "function" ? clearTimeout : void 0, d0 = typeof Promise == "function" ? Promise : void 0, h0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : fo, Ed = typeof queueMicrotask == "function" ? queueMicrotask : typeof d0 < "u" ? function(l) {
    return d0.resolve(null).then(l).catch(bd);
  } : fo;
  function bd(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Ke(l) {
    return l === "head";
  }
  function g0(l, t) {
    var e = t, a = 0;
    do {
      var u = e.nextSibling;
      if (l.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(u), vu(t);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          go(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, go(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, c = n.nodeName;
            n[Eu] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && go(l.ownerDocument.body);
      e = u;
    } while (e);
    vu(t);
  }
  function S0(l, t) {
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
  function E0(l, t, e) {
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
  function b0(l, t) {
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
  function oo(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return Td(t, e, l);
  }
  function zd(l) {
    return l.documentElement.clientHeight;
  }
  function _d(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function Od(l, t, e, a, u, n, i, c, f) {
    var v = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var g = v.startViewTransition({
        update: function() {
          var m = v.defaultView, d = m.navigation && m.navigation.transition, O = v.fonts.status;
          a();
          var C = [];
          if (O === "loaded" && (zd(v), v.fonts.status === "loading" && C.push(v.fonts.ready)), O = C.length, l !== null)
            for (var x = l.suspenseyImages, s = 0, o = 0; o < x.length; o++) {
              var y = x[o];
              if (!y.complete) {
                var b = y.getBoundingClientRect();
                if (0 < b.bottom && 0 < b.right && b.top < m.innerHeight && b.left < m.innerWidth) {
                  if (s += Z0(y), s > Hi) {
                    C.length = O;
                    break;
                  }
                  y = new Promise(
                    _d.bind(y)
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
            ]).then(u, u), (d ? Promise.allSettled([d.finished, m]) : m).then(n, n);
          if (u(), d)
            return d.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      v.__reactViewTransition = g;
      var T = [];
      return g.ready.then(
        function() {
          for (var m = v.documentElement.getAnimations({
            subtree: !0
          }), d = 0; d < m.length; d++) {
            var O = m[d], C = O.effect, x = C.pseudoElement;
            if (x != null && x.startsWith("::view-transition")) {
              T.push(O), O = C.getKeyframes();
              for (var s = x = void 0, o = !0, y = 0; y < O.length; y++) {
                var b = O[y], D = b.width;
                if (x === void 0) x = D;
                else if (x !== D) {
                  o = !1;
                  break;
                }
                if (D = b.height, s === void 0) s = D;
                else if (s !== D) {
                  o = !1;
                  break;
                }
                delete b.width, delete b.height, b.transform === "none" && delete b.transform;
              }
              o && x !== void 0 && s !== void 0 && (C.setKeyframes(O), o = getComputedStyle(
                C.target,
                C.pseudoElement
              ), o.width !== x || o.height !== s) && (o = O[0], o.width = x, o.height = s, o = O[O.length - 1], o.width = x, o.height = s, C.setKeyframes(O));
            }
          }
          i();
        },
        function(m) {
          v.__reactViewTransition === g && (v.__reactViewTransition = null);
          try {
            typeof m == "object" && m !== null && m.name === "InvalidStateError" && (m.message === "View transition was skipped because document visibility state is hidden." || m.message === "Skipping view transition because document visibility state has become hidden." || m.message === "Skipping view transition because viewport size changed." || m.message === "Transition was aborted because of invalid state") && (m = null), m !== null && f(m);
          } finally {
            a(), u(), i();
          }
        }
      ), g.finished.finally(function() {
        for (var m = 0; m < T.length; m++)
          T[m].cancel();
        v.__reactViewTransition === g && (v.__reactViewTransition = null), c();
      }), g;
    } catch {
      return a(), u(), i(), null;
    }
  }
  function za(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  za.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : K({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, za.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, za.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function T0(l) {
    return {
      name: l,
      group: new za("group", l),
      imagePair: new za("image-pair", l),
      old: new za("old", l),
      new: new za("new", l)
    };
  }
  function _t(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  _t.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (_0(n, l, t, e) === -1) {
        var i = this, c = t;
        e != null && typeof e != "boolean" && e.once === !0 && (c = function(f) {
          i.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, f) : t.handleEvent(f);
        }), a !== null && (u = i.removeEventListener.bind(
          i,
          l,
          t,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = cu(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: c,
          cleanup: u
        }), S(
          this._fragmentFiber.child,
          !1,
          Nd,
          l,
          c,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function Nd(l, t, e, a) {
    return sl(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  _t.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = _0(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = cu(u.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        Ad,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function Ad(l, t, e, a) {
    return sl(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function cu(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function z0(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function _0(l, t, e, a) {
    if (l.length === 0) return -1;
    a = z0(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && z0(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  _t.prototype.dispatchEvent = function(l) {
    var t = M(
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
  }, _t.prototype.focus = function(l) {
    S(
      this._fragmentFiber.child,
      !0,
      O0,
      l,
      void 0,
      void 0
    );
  };
  function O0(l, t) {
    return l.tag === 6 ? !1 : (l = sl(l), jd(l, t));
  }
  _t.prototype.focusLast = function(l) {
    var t = [];
    S(
      this._fragmentFiber.child,
      !0,
      ro,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !O0(t[e], l); e--) ;
  };
  function ro(l, t) {
    return t.push(l), !1;
  }
  _t.prototype.blur = function() {
    var l = M(
      this._fragmentFiber
    );
    l !== null && (l = sl(l), l = tn(l).activeElement, l !== null && S(
      this._fragmentFiber.child,
      !1,
      pd,
      l,
      void 0,
      void 0
    ));
  };
  function pd(l, t) {
    return l.tag === 6 ? !1 : (l = sl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  _t.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), S(
      this._fragmentFiber.child,
      !1,
      Md,
      l,
      void 0,
      void 0
    );
  };
  function Md(l, t) {
    return l.tag === 6 || (l = sl(l), t.observe(l)), !1;
  }
  _t.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), S(
        this._fragmentFiber.child,
        !1,
        Dd,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Vt.length; e++) {
        var a = Vt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Vt[t++] = a;
      }
      Vt.length = t;
    }
  };
  function Dd(l, t) {
    return l.tag === 6 || (l = sl(l), t.unobserve(l)), !1;
  }
  var Vt = [], mo = !1;
  function Cd(l, t, e) {
    Vt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), mo || (mo = !0, Xd(function() {
      mo = !1;
      var a = Vt;
      Vt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  _t.prototype.getClientRects = function() {
    var l = [];
    return S(
      this._fragmentFiber.child,
      !1,
      Ud,
      l,
      void 0,
      void 0
    ), l;
  };
  function Ud(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = sl(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  _t.prototype.getRootNode = function(l) {
    var t = M(
      this._fragmentFiber
    );
    return t === null ? this : sl(t).getRootNode(l);
  }, _t.prototype.compareDocumentPosition = function(l) {
    var t = M(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    S(
      this._fragmentFiber.child,
      !1,
      ro,
      e,
      void 0,
      void 0
    );
    var a = sl(t);
    if (e.length === 0) {
      if (e = a, $(this._fragmentFiber)) {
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
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = Tl(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = sl(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = sl(e[0]), u = sl(e[e.length - 1]);
    var n = $(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), c = u.compareDocumentPosition(l), f = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && n && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || f || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Rd(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Rd(l, t, e, a, u) {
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
        for (n = t, t = M(t); n !== null; ) {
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = mt(
      e,
      n,
      Yl
    ), t === null ? t = !1 : (S(
      t,
      !0,
      ut,
      n,
      e
    ), n = Wl, Wl = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = mt(
      a,
      n,
      Yl
    ), t === null ? t = !1 : (S(
      t,
      !0,
      Dl,
      n,
      a
    ), n = Wl, Pl = Wl = null, t = n !== null)), t) : !1;
  }
  function N0(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  _t.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(h(566));
    var t = [];
    S(
      this._fragmentFiber.child,
      !1,
      ro,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = Tl(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || M(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = sl(a), N0(l, e);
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
      u.tag === 6 ? (u = sl(u), N0(u, e)) : sl(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function Hd(l, t) {
    return l = sl(l), A0(l, t), !1;
  }
  function A0(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function p0(l, t) {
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
      for (var i = 0, c = 0; c < Vt.length; c++) {
        var f = Vt[c];
        (f.fragmentInstance !== t || f.observer !== n || f.instance !== l) && (Vt[i++] = f);
      }
      Vt.length = i, n.observe(l);
    }), A0(l, t));
  }
  function qd(l, t) {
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
      typeof n.rootMargin == "string" ? Cd(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function so(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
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
      if (l = Ht(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Bd(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Ht(l.nextSibling), l === null)) return null;
    return l;
  }
  function M0(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ht(l.nextSibling), l === null)) return null;
    return l;
  }
  function vo(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function yo(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Gd(l, t) {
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
  function Ht(l) {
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
  function D0(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return Ht(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function C0(l) {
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
  function jd(l, t) {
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
  function Xd(l) {
    h0(function() {
      h0(function(t) {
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
  function R0(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && ml(l, t, a, null, yd, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Jt && (l.onclick = null), Tn(l);
  }
  function go(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    Tn(l);
  }
  var qt = /* @__PURE__ */ new Map(), H0 = /* @__PURE__ */ new Set();
  function en(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var be = Q.d;
  Q.d = {
    f: Qd,
    r: Zd,
    D: Vd,
    C: xd,
    L: Ld,
    m: Kd,
    X: wd,
    S: Jd,
    M: $d
  };
  function Qd() {
    var l = be.f(), t = Oi();
    return l || t;
  }
  function Zd(l) {
    var t = Aa(l);
    t !== null && t.tag === 5 && t.type === "form" ? Ym(t) : be.r(l);
  }
  var fu = typeof document > "u" ? null : document;
  function q0(l, t, e) {
    var a = fu;
    if (a && typeof t == "string" && t) {
      var u = At(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), H0.has(u) || (H0.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), $l(t, "link", l), Gl(t), a.head.appendChild(t)));
    }
  }
  function Vd(l) {
    be.D(l), q0("dns-prefetch", l, null);
  }
  function xd(l, t) {
    be.C(l, t), q0("preconnect", l, t);
  }
  function Ld(l, t, e) {
    be.L(l, t, e);
    var a = fu;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + At(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + At(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + At(
        e.imageSizes
      ) + '"]')) : u += '[href="' + At(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = ou(l);
          break;
        case "script":
          n = ru(l);
      }
      if (!(qt.has(n) || (l = K(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), qt.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(an(n)) || t === "script" && a.querySelector(un(n))))) {
        var i = a.createElement("link");
        $l(i, "link", l), t === "style" && (i[bn] = !0, i.onload = i.onerror = function() {
          wo(i);
        }), Gl(i), a.head.appendChild(i);
      }
    }
  }
  function Kd(l, t) {
    be.m(l, t);
    var e = fu;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + At(a) + '"][href="' + At(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = ru(l);
      }
      if (!qt.has(n) && (l = K({ rel: "modulepreload", href: l }, t), qt.set(n, l), e.querySelector(u) === null)) {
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
        a = e.createElement("link"), $l(a, "link", l), Gl(a), e.head.appendChild(a);
      }
    }
  }
  function Jd(l, t, e) {
    be.S(l, t, e);
    var a = fu;
    if (a && l) {
      var u = pa(a).hoistableStyles, n = ou(l);
      t = t || "default";
      var i = u.get(n);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          an(n)
        ))
          c.loading = 5;
        else {
          l = K(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = qt.get(n)) && So(l, e);
          var f = i = a.createElement("link");
          Gl(f), $l(f, "link", l), f._p = new Promise(function(v, g) {
            f.onload = v, f.onerror = g;
          }), f.addEventListener("load", function() {
            c.loading |= 1;
          }), f.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Ui(i, t, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, u.set(n, i);
      }
    }
  }
  function wd(l, t) {
    be.X(l, t);
    var e = fu;
    if (e && l) {
      var a = pa(e).hoistableScripts, u = ru(l), n = a.get(u);
      n || (n = e.querySelector(un(u)), n || (l = K({ src: l, async: !0 }, t), (t = qt.get(u)) && Eo(l, t), n = e.createElement("script"), Gl(n), $l(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function $d(l, t) {
    be.M(l, t);
    var e = fu;
    if (e && l) {
      var a = pa(e).hoistableScripts, u = ru(l), n = a.get(u);
      n || (n = e.querySelector(un(u)), n || (l = K({ src: l, async: !0, type: "module" }, t), (t = qt.get(u)) && Eo(l, t), n = e.createElement("script"), Gl(n), $l(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Y0(l, t, e, a) {
    var u = (u = ze.current) ? en(u) : null;
    if (!u) throw Error(h(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = ou(e.href), t = pa(
          u
        ).hoistableStyles, a = t.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = ou(e.href);
          var n = pa(
            u
          ).hoistableStyles, i = n.get(l);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = u.querySelector(
            an(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = qt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, qt.set(l, n)), Fd(
            u,
            l,
            n,
            i.state
          ))), t && a === null)
            throw Error(h(528, ""));
          return i;
        }
        if (t && a !== null)
          throw Error(h(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = ru(e), t = pa(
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
  function ou(l) {
    return 'href="' + At(l) + '"';
  }
  function an(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function B0(l) {
    return K({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Fd(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[bn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[bn] = !0, t.onload = t.onerror = wo.bind(null, t), $l(t, "link", e), Gl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function ru(l) {
    return '[src="' + At(l) + '"]';
  }
  function un(l) {
    return "script[async]" + l;
  }
  function G0(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + At(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Gl(a), a;
          var u = K({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Gl(a), $l(a, "style", u), Ui(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = ou(e.href);
          var n = l.querySelector(
            an(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Gl(n), n;
          a = B0(e), (u = qt.get(u)) && So(a, u), n = (l.ownerDocument || l).createElement("link"), Gl(n);
          var i = n;
          return i._p = new Promise(function(c, f) {
            i.onload = c, i.onerror = f;
          }), $l(n, "link", a), t.state.loading |= 4, Ui(n, e.precedence, l), t.instance = n;
        case "script":
          return n = ru(e.src), (u = l.querySelector(
            un(n)
          )) ? (t.instance = u, Gl(u), u) : (a = e, (u = qt.get(n)) && (a = K({}, e), Eo(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Gl(u), $l(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(h(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Ui(a, e.precedence, l));
    return t.instance;
  }
  function Ui(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === t) n = c;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function So(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function Eo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Ri = null;
  function j0(l, t, e) {
    if (Ri === null) {
      var a = /* @__PURE__ */ new Map(), u = Ri = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Ri, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[Eu] || n[xl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var c = a.get(i);
        c ? c.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function bo(l, t, e) {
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
  function X0(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Q0(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Z0(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function V0(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Z0(t), l.suspenseyImages.push(t)), l = Pd.bind(l), t.decode().then(l, l));
  }
  function kd(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = ou(a.href), n = t.querySelector(
          an(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = nn.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Gl(n);
          return;
        }
        n = t.ownerDocument || t, a = B0(a), (u = qt.get(u)) && So(a, u), n = n.createElement("link"), Gl(n);
        var i = n;
        i._p = new Promise(function(c, f) {
          i.onload = c, i.onerror = f;
        }), $l(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = nn.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Hi = 0;
  function Id(l, t) {
    return l.stylesheets && l.count === 0 && Yi(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Yi(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Hi === 0 && (Hi = 62500 * hd());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Yi(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Hi ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function x0(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Yi(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function nn() {
    this.count--, x0(this);
  }
  function Pd() {
    this.imgCount--, x0(this);
  }
  var qi = null;
  function Yi(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, qi = /* @__PURE__ */ new Map(), t.forEach(l1, l), qi = null, nn.call(l));
  }
  function l1(l, t) {
    if (!(t.state.loading & 4)) {
      var e = qi.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), qi.set(l, e);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), a = i);
        }
        a && e.set(null, a);
      }
      u = t.instance, i = u.getAttribute("data-precedence"), n = e.get(i) || a, n === a && e.set(null, u), e.set(i, u), this.count++, a = nn.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var mu = {
    $$typeof: Bl,
    Provider: null,
    Consumer: null,
    _currentValue: ne,
    _currentValue2: ne,
    _threadCount: 0
  };
  function t1(l, t, e, a, u, n, i, c, f) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ii(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ii(0), this.hiddenUpdates = Ii(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function L0(l, t, e, a, u, n, i, c, f, v, g, T) {
    return l = new t1(
      l,
      t,
      e,
      i,
      f,
      v,
      g,
      T,
      c
    ), t = 1, n === !0 && (t |= 24), n = it(3, null, null, t), l.current = n, n.stateNode = l, t = Hc(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, Gc(n), l;
  }
  function K0(l) {
    return l ? (l = Ga, l) : Ga;
  }
  function J0(l, t, e, a, u, n) {
    u = K0(u), a.context === null ? a.context = u : a.pendingContext = u, a = He(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = qe(l, a, t), e !== null && (rt(e, l, t), Bu(e, l, t));
  }
  function w0(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function To(l, t) {
    w0(l, t), (l = l.alternate) && w0(l, t);
  }
  function $0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = na(l, 67108864);
      t !== null && rt(t, l, 67108864), To(l, 67108864);
    }
  }
  function F0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = zt();
      t = Pi(t);
      var e = na(l, t);
      e !== null && rt(e, l, t), To(l, t);
    }
  }
  var su = !0;
  function e1(l, t, e, a) {
    var u = U.T;
    U.T = null;
    var n = Q.p;
    try {
      Q.p = 2, zo(l, t, e, a);
    } finally {
      Q.p = n, U.T = u;
    }
  }
  function a1(l, t, e, a) {
    var u = U.T;
    U.T = null;
    var n = Q.p;
    try {
      Q.p = 8, zo(l, t, e, a);
    } finally {
      Q.p = n, U.T = u;
    }
  }
  function zo(l, t, e, a) {
    if (su) {
      var u = _o(a);
      if (u === null)
        eo(
          l,
          t,
          a,
          Bi,
          e
        ), k0(l, a);
      else if (n1(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (k0(l, a), t & 4 && -1 < u1.indexOf(l)) {
        for (; u !== null; ) {
          var n = Aa(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = la(n.pendingLanes);
                  if (i !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var f = 1 << 31 - dt(i);
                      c.entanglements[1] |= f, i &= ~f;
                    }
                    ee(n), (ul & 6) === 0 && (Ti = vt() + 500, Iu(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = na(n, 2), c !== null && rt(c, n, 2), Oi(), To(n, 2);
            }
          if (n = _o(a), n === null && eo(
            l,
            t,
            a,
            Bi,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        eo(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function _o(l) {
    return l = ic(l), Oo(l);
  }
  var Bi = null;
  function Oo(l) {
    if (Bi = null, l = ta(l), l !== null) {
      var t = A(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = il(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = Il(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Bi = l, null;
  }
  function W0(l) {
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
        switch (hv()) {
          case Yo:
            return 2;
          case Bo:
            return 8;
          case dn:
          case gv:
            return 32;
          case Go:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var No = !1, Je = null, we = null, $e = null, cn = /* @__PURE__ */ new Map(), fn = /* @__PURE__ */ new Map(), Fe = [], u1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function k0(l, t) {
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
        $e = null;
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
    }, t !== null && (t = Aa(t), t !== null && $0(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function n1(l, t, e, a, u) {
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
        return $e = on(
          $e,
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
  function I0(l) {
    var t = ta(l.target);
    if (t !== null) {
      var e = A(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = il(e), t !== null) {
            l.blockedOn = t, Lo(l.priority, function() {
              F0(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = Il(e), t !== null) {
            l.blockedOn = t, Lo(l.priority, function() {
              F0(e);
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
  function Gi(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = _o(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        nc = a, e.target.dispatchEvent(a), nc = null;
      } else
        return t = Aa(e), t !== null && $0(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function P0(l, t, e) {
    Gi(l) && e.delete(t);
  }
  function i1() {
    No = !1, Je !== null && Gi(Je) && (Je = null), we !== null && Gi(we) && (we = null), $e !== null && Gi($e) && ($e = null), cn.forEach(P0), fn.forEach(P0);
  }
  function ji(l, t) {
    l.blockedOn === t && (l.blockedOn = null, No || (No = !0, E.unstable_scheduleCallback(
      E.unstable_NormalPriority,
      i1
    )));
  }
  var Xi = null;
  function lv(l) {
    Xi !== l && (Xi = l, E.unstable_scheduleCallback(
      E.unstable_NormalPriority,
      function() {
        Xi === l && (Xi = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (Oo(a || e) === null)
              continue;
            break;
          }
          var n = Aa(e);
          n !== null && (l.splice(t, 3), t -= 3, uf(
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
  function vu(l) {
    function t(f) {
      return ji(f, l);
    }
    Je !== null && ji(Je, l), we !== null && ji(we, l), $e !== null && ji($e, l), cn.forEach(t), fn.forEach(t);
    for (var e = 0; e < Fe.length; e++) {
      var a = Fe[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < Fe.length && (e = Fe[0], e.blockedOn === null); )
      I0(e), e.blockedOn === null && Fe.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], i = u[nt] || null;
        if (typeof n == "function")
          i || lv(e);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[nt] || null)
              c = i.formAction;
            else if (Oo(u) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? e[a + 1] = c : (e.splice(a, 3), a -= 3), lv(e);
        }
      }
  }
  function tv() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return u = i;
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
  function Ao(l) {
    this._internalRoot = l;
  }
  Qi.prototype.render = Ao.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(h(409));
    var e = t.current, a = zt();
    J0(e, a, l, t, null, null);
  }, Qi.prototype.unmount = Ao.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      J0(l.current, 2, null, l, null, null), Oi(), t[Na] = null;
    }
  };
  function Qi(l) {
    this._internalRoot = l;
  }
  Qi.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = xo();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < Fe.length && t !== 0 && t < Fe[e].priority; e++) ;
      Fe.splice(e, 0, l), e === 0 && I0(l);
    }
  };
  var ev = H.version;
  if (ev !== "19.3.1")
    throw Error(
      h(
        527,
        ev,
        "19.3.1"
      )
    );
  Q.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(h(188)) : (l = Object.keys(l).join(","), Error(h(268, l)));
    return l = Ml(t), l = l !== null ? N(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var c1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: U,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Zi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Zi.isDisabled && Zi.supportsFiber)
      try {
        hu = Zi.inject(
          c1
        ), yt = Zi;
      } catch {
      }
  }
  return rn.createRoot = function(l, t) {
    if (!Ol(l)) throw Error(h(299));
    var e = !1, a = "", u = Km, n = Jm, i = wm;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = L0(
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
      i,
      tv
    ), l[Na] = t.current, to(l), new Ao(t);
  }, rn.hydrateRoot = function(l, t, e) {
    if (!Ol(l)) throw Error(h(299));
    var a = !1, u = "", n = Km, i = Jm, c = wm, f = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError), e.formState !== void 0 && (f = e.formState)), t = L0(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      u,
      f,
      n,
      i,
      c,
      tv
    ), t.context = K0(null), e = t.current, a = zt(), a = Pi(a), u = He(a), u.callback = null, qe(e, u, a), e = a, t.current.lanes = e, Su(t, e), ee(t), l[Na] = t.current, to(l), new Qi(t);
  }, rn.version = "19.3.1", rn;
}
var rv;
function h1() {
  if (rv) return Mo.exports;
  rv = 1;
  function E() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(E);
      } catch (H) {
        console.error(H);
      }
  }
  return E(), Mo.exports = d1(), Mo.exports;
}
var g1 = h1();
(() => {
  if (!window.fetch || !window.FormData || document.documentElement.dataset.cartLive === "ready") return;
  const E = document.documentElement.lang === "fa", H = new Intl.NumberFormat(E ? "fa-IR" : "en-US"), B = new Intl.NumberFormat(E ? "fa-IR" : "en-US", { style: "currency", currency: "USD" }), h = E ? {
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
  class Ol extends Error {
  }
  function A(N) {
    if (!Array.isArray(N?.items)) return;
    const S = new Map(N.items.map((M) => [String(M.id), M]));
    if (document.querySelectorAll("[data-cart-item]").forEach((M) => {
      const $ = S.get(M.dataset.cartItem);
      if (!$) {
        M.remove();
        return;
      }
      M.querySelector("[data-cart-item-quantity]").textContent = H.format($.quantity), M.querySelector("[data-cart-unit-price]").textContent = B.format(Number($.price));
      const Tl = M.querySelector("[data-cart-original-price]");
      Tl && (Tl.hidden = $.original_price == null, Tl.textContent = $.original_price == null ? "" : B.format(Number($.original_price))), M.querySelector("[data-cart-line-total]").textContent = B.format(Number($.total));
      const zl = M.getAttribute("aria-busy") === "true";
      M.querySelector('[data-cart-action="increase"] button').disabled = zl || !$.available || $.quantity >= $.limit, M.querySelector('[data-cart-action="decrease"] button').disabled = zl || $.quantity <= 1, M.querySelector('[data-cart-action="remove"] button').disabled = zl;
    }), !N.items.length) {
      const M = document.querySelector("[data-cart-content]"), $ = document.getElementById("cart-empty-template");
      if (M && $ && !M.querySelector(".cart-empty")) {
        M.replaceChildren($.content.cloneNode(!0));
        const Tl = M.querySelector("h2");
        Tl?.setAttribute("tabindex", "-1"), Tl?.focus({ preventScroll: !0 });
      }
    }
  }
  function il(N) {
    !N || !Number.isInteger(N.quantity) || N.quantity < 0 || !Number.isFinite(Number(N.subtotal)) || (document.querySelectorAll("[data-cart-count]").forEach((S) => {
      S.textContent = H.format(N.quantity), S.hidden = N.quantity === 0;
    }), document.querySelectorAll("[data-cart-subtotal]").forEach((S) => {
      S.textContent = B.format(Number(N.subtotal)), S.dataset.amount = N.subtotal;
    }), document.querySelectorAll("[data-cart-summary]").forEach((S) => {
      S.dataset.quantity = String(N.quantity), S.setAttribute("aria-label", `${h.bag}: ${H.format(N.quantity)} ${h.items}, ${B.format(Number(N.subtotal))}`);
    }), document.querySelectorAll("[data-cart-page-count], [data-cart-page-quantity]").forEach((S) => {
      S.textContent = H.format(N.quantity), S.hidden = N.quantity === 0;
    }), document.querySelectorAll("[data-cart-page-subtotal]").forEach((S) => {
      S.textContent = B.format(Number(N.subtotal));
    }), N.total != null && document.querySelectorAll("[data-cart-grand-total]").forEach((S) => {
      S.textContent = B.format(Number(N.total));
    }), N.shipping_fee_toman != null && document.querySelectorAll("[data-cart-shipping]").forEach((S) => {
      S.textContent = `${H.format(N.shipping_fee_toman)} ${h.toman}`;
    }), A(N), document.dispatchEvent(new CustomEvent("cart:updated", { detail: N })));
  }
  let Il = Promise.resolve();
  document.addEventListener("submit", (N) => {
    const S = N.target;
    if (!(S instanceof HTMLFormElement)) return;
    const M = new URL(S.action, document.baseURI);
    if (M.origin !== window.location.origin) return;
    const $ = /\/cart\/(add|increase|decrease|remove)\/[^/]+\/$/.exec(M.pathname);
    if (!S.matches("[data-cart-add]") && !$) return;
    const Tl = $?.[1] || "add";
    N.preventDefault(), Tl === "add" && S.setAttribute("data-cart-add", "");
    const zl = S.closest("[data-cart-item]") || S;
    if (zl.getAttribute("aria-busy") === "true") return;
    const sl = new FormData(S), Wl = [...zl.querySelectorAll('button[type="submit"], button:not([type]), input[type="submit"]')], Pl = Wl.map((ut) => ut.disabled);
    zl.setAttribute("aria-busy", "true"), Wl.forEach((ut) => {
      ut.disabled = !0;
    }), Il = Il.then(async () => {
      let ut;
      try {
        const Dl = await fetch(S.action, {
          method: "POST",
          body: sl,
          credentials: "same-origin",
          headers: { Accept: "application/json", "X-Requested-With": "XMLHttpRequest", "Accept-Language": document.documentElement.lang }
        });
        if (Dl.status === 403) throw new Ol(h.session);
        if (!(Dl.headers.get("Content-Type") || "").includes("application/json")) throw new Ol(h.failed);
        const Yl = await Dl.json();
        if (ut = Yl.cart, il(Yl.cart), !Dl.ok || !Yl.ok) throw new Ol(Yl.message || h.failed);
        document.dispatchEvent(new CustomEvent("site:notify", { detail: { level: "success", message: Yl.message, ...Tl === "add" ? {} : { title: h.updated } } }));
      } catch (Dl) {
        document.dispatchEvent(new CustomEvent("site:notify", { detail: { level: "error", message: Dl instanceof Ol ? Dl.message : h.failed } }));
      } finally {
        zl.removeAttribute("aria-busy"), Wl.forEach((Dl, Yl) => {
          Dl.disabled = Pl[Yl];
        }), A(ut);
      }
    });
  }, !0), document.documentElement.dataset.cartLive = "ready";
  const bl = document.querySelector("[data-cart-summary]"), Ml = document.querySelector("[data-cart-subtotal]");
  bl && Ml && il({ quantity: Number(bl.dataset.quantity), subtotal: Ml.dataset.amount });
})();
const k = JSON.parse(document.getElementById("landing-data").textContent), Yt = k.language === "fa" ? "fa" : "en", Zl = {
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
}[Yt];
Yt === "en" ? Zl.title = ["From your cart.", "To your door."] : Zl.title = ["از سبد خرید.", "تا درِ خانه."];
const ke = new Intl.NumberFormat(Yt === "fa" ? "fa-IR" : "en-US"), Vi = new Intl.NumberFormat(Yt === "fa" ? "fa-IR" : "en-US", { style: "currency", currency: "USD" });
function ae({ kind: E = "arrow", size: H = 20 }) {
  const B = { check: "m5 12 4 4 10-10", arrow: "M5 12h14m-6-6 6 6-6 6", diagonal: "M6 18 18 6M6 6h12v12", bag: "M5 7h14l1 14H4L5 7Zm3 0V5a4 4 0 0 1 8 0v2", menu: "M4 8h16M4 16h16", close: "m6 6 12 12M6 18 18 6", search: "m16 16 5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0", chevron: "m7 10 5 5 5-5", user: "M20 21v-2a7 7 0 0 0-14 0v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0", globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18Z", shop: "M3 10h18M5 10v11h14V10M3 10l2-7h14l2 7M9 21v-7h6v7", grid: "M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z", spark: "m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z", contact: "M4 4h16v12H8l-4 4V4ZM8 8h8M8 12h5", box: "m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5M12 12v10M7 4l9 5", truck: "M2 5h12v12H2V5ZM14 9h4l4 4v4h-8M8 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z", home: "m3 10 9-8 9 8M5 9v13h14V9M9 22v-8h6v8", play: "m8 4 12 8-12 8V4Z", pause: "M8 4v16M16 4v16", back: "M19 12H5m6-6-6 6 6 6" };
  return /* @__PURE__ */ z.createElement("svg", { width: H, height: H, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ z.createElement("path", { d: B[E] || B.grid }));
}
function S1({ product: E, ...H }) {
  const [B, h] = yu.useState(!1);
  return B || E.image === k.fallbackImage ? /* @__PURE__ */ z.createElement("div", { className: "image-placeholder", role: "img", "aria-label": E.name }, /* @__PURE__ */ z.createElement(ae, { kind: "bag", size: 56 })) : /* @__PURE__ */ z.createElement("img", { ...H, src: E.image, alt: E.name, onError: () => h(!0) });
}
function xi(E = {}) {
  const H = new URLSearchParams(), B = { q: k.query || "", ...k.filters || { category: k.selectedCategory || "" }, sort: k.sort || "latest", ...E };
  for (const [h, Ol] of Object.entries(B)) for (const A of Array.isArray(Ol) ? Ol : [Ol]) A !== "" && A != null && H.append(h, String(A));
  return `${k.shopUrl}?${H}`;
}
function E1({ product: E, showSavings: H = !1 }) {
  return /* @__PURE__ */ z.createElement("span", { className: `product-price${E.originalPrice ? " is-on-sale" : ""}`, dir: "ltr" }, E.originalPrice && /* @__PURE__ */ z.createElement("del", { className: "pricing-original", "aria-label": Yt === "fa" ? "قیمت اصلی" : "Regular price" }, Vi.format(Number(E.originalPrice))), /* @__PURE__ */ z.createElement("strong", { className: "price-current" }, Vi.format(Number(E.price))), H && E.savings && /* @__PURE__ */ z.createElement("span", { className: "product-save", dir: Yt === "fa" ? "rtl" : "ltr" }, Yt === "fa" ? `${Vi.format(Number(E.savings))} صرفه‌جویی` : `Save ${Vi.format(Number(E.savings))}`));
}
function b1({ product: E }) {
  const H = !!E.originalPrice, B = E.discountPercent > 0 ? Yt === "fa" ? `${ke.format(E.discountPercent)}٪ تخفیف` : `${ke.format(E.discountPercent)}% OFF` : Yt === "fa" ? "تخفیف ویژه" : "SALE";
  return /* @__PURE__ */ z.createElement("article", { className: `catalog-card group${H ? " catalog-card-on-sale" : ""}` }, /* @__PURE__ */ z.createElement("a", { className: "product-media", href: E.url }, /* @__PURE__ */ z.createElement("span", { className: "product-category-label" }, E.category), H && /* @__PURE__ */ z.createElement("span", { className: "product-sale-badge" }, /* @__PURE__ */ z.createElement(ae, { kind: "spark", size: 13 }), B), /* @__PURE__ */ z.createElement(S1, { product: E, loading: "lazy" })), /* @__PURE__ */ z.createElement("div", { className: "product-card-copy" }, /* @__PURE__ */ z.createElement("a", { href: E.url }, /* @__PURE__ */ z.createElement("h3", null, E.name)), /* @__PURE__ */ z.createElement("small", null, E.category), /* @__PURE__ */ z.createElement("div", { className: "product-bottom" }, /* @__PURE__ */ z.createElement(E1, { product: E, showSavings: !0 }), /* @__PURE__ */ z.createElement("form", { "data-cart-add": "", method: "post", action: E.addUrl }, /* @__PURE__ */ z.createElement("input", { type: "hidden", name: "csrfmiddlewaretoken", value: k.csrfToken }), /* @__PURE__ */ z.createElement("input", { type: "hidden", name: "quantity", value: "1" }), /* @__PURE__ */ z.createElement("button", { type: "submit", className: "add-button", "aria-label": `${Zl.add}: ${E.name}`, title: Zl.add }, /* @__PURE__ */ z.createElement(ae, { kind: "bag", size: 17 }), /* @__PURE__ */ z.createElement("span", { className: "product-add-label" }, Zl.add))))));
}
const nl = Yt === "fa" ? {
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
  ratingLabel: (E) => `${ke.format(E)} ستاره و بیشتر`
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
  ratingLabel: (E) => `${E} stars and up`
}, mv = [["0-50", "$0–$50"], ["50-75", "$50–$75"], ["75-150", "$75–$150"], ["150-plus", "$150+"]], sv = ["red", "blue", "orange", "black"];
function T1() {
  return (k.filterParams || []).map(([E, H]) => /* @__PURE__ */ z.createElement("input", { key: `${E}-${H}`, type: "hidden", name: E, value: H }));
}
function mn({ title: E, children: H }) {
  return /* @__PURE__ */ z.createElement("details", { className: "filter-section", open: !0 }, /* @__PURE__ */ z.createElement("summary", null, E, /* @__PURE__ */ z.createElement(ae, { kind: "chevron", size: 13 })), /* @__PURE__ */ z.createElement("div", { className: "filter-section-body" }, H));
}
function z1() {
  const E = k.filters || {}, H = (A) => E[A] || [], B = [];
  k.query && B.push({ key: "q", value: k.query, label: `${nl.search}: ${k.query}` });
  for (const A of H("category")) {
    const il = k.categories.find((Il) => String(Il.id) === A);
    il && B.push({ key: "category", value: A, label: `${nl.category}: ${il.name}` });
  }
  for (const A of H("price")) B.push({ key: "price", value: A, label: mv.find((il) => il[0] === A)?.[1] });
  for (const A of ["min_price", "max_price"])
    E[A] && B.push({ key: A, value: E[A], label: `${A === "min_price" ? nl.min : nl.max}: $${ke.format(Number(E[A]))}` });
  for (const A of H("color")) B.push({ key: "color", value: A, label: `${nl.color}: ${nl.colors[sv.indexOf(A)]}` });
  E.rating && B.push({ key: "rating", value: E.rating, label: nl.ratingLabel(E.rating) }), H("shipping").length && B.push({ key: "shipping", value: "regular", label: `${nl.shipping}: ${nl.shippingNames[0]}` });
  function h(A) {
    const il = Array.isArray(E[A.key]) ? E[A.key].filter((Il) => Il !== A.value) : "";
    return xi({ [A.key]: il, page: 1 });
  }
  function Ol(A) {
    ["checkbox", "radio"].includes(A.target.type) && A.currentTarget.requestSubmit();
  }
  return /* @__PURE__ */ z.createElement("aside", { id: "shop-filters", className: "category-sidebar catalog-filters", "aria-label": nl.filters }, /* @__PURE__ */ z.createElement("div", { className: "filter-heading" }, /* @__PURE__ */ z.createElement("strong", null, /* @__PURE__ */ z.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", "aria-hidden": "true" }, /* @__PURE__ */ z.createElement("path", { d: "M4 6h16M4 12h16M4 18h16M8 4v4M16 10v4M10 16v4" })), nl.filters), /* @__PURE__ */ z.createElement("a", { href: k.shopUrl }, nl.clear)), B.length > 0 && /* @__PURE__ */ z.createElement("div", { className: "filter-chips", "aria-label": nl.selected }, B.map((A) => /* @__PURE__ */ z.createElement("a", { key: `${A.key}-${A.value}`, href: h(A), "aria-label": `${nl.remove}: ${A.label}` }, /* @__PURE__ */ z.createElement("span", null, A.label), /* @__PURE__ */ z.createElement(ae, { kind: "close", size: 11 })))), /* @__PURE__ */ z.createElement("form", { className: "catalog-filter-form", action: k.shopUrl, method: "get", onChange: Ol }, /* @__PURE__ */ z.createElement("input", { type: "hidden", name: "q", value: k.query || "" }), /* @__PURE__ */ z.createElement("input", { type: "hidden", name: "sort", value: k.sort || "latest" }), /* @__PURE__ */ z.createElement(mn, { title: nl.category }, k.categories.map((A) => /* @__PURE__ */ z.createElement("label", { className: "filter-check", key: A.id }, /* @__PURE__ */ z.createElement("input", { type: "checkbox", name: "category", value: A.id, defaultChecked: H("category").includes(String(A.id)) }), /* @__PURE__ */ z.createElement("span", null, A.name))), !k.categories.length && /* @__PURE__ */ z.createElement("span", { className: "filter-muted" }, Zl.all)), /* @__PURE__ */ z.createElement(mn, { title: nl.price }, mv.map(([A, il]) => /* @__PURE__ */ z.createElement("label", { className: "filter-check", key: A }, /* @__PURE__ */ z.createElement("input", { type: "checkbox", name: "price", value: A, defaultChecked: H("price").includes(A) }), /* @__PURE__ */ z.createElement("span", { dir: "ltr" }, il))), /* @__PURE__ */ z.createElement("div", { className: "filter-price-range" }, /* @__PURE__ */ z.createElement("label", null, /* @__PURE__ */ z.createElement("input", { type: "number", name: "min_price", min: "0", max: "99999999.99", step: "0.01", defaultValue: E.min_price || "", placeholder: "0", "aria-label": `${nl.price}: ${nl.min}` }), /* @__PURE__ */ z.createElement("span", null, nl.min)), /* @__PURE__ */ z.createElement("span", { "aria-hidden": "true" }, "–"), /* @__PURE__ */ z.createElement("label", null, /* @__PURE__ */ z.createElement("input", { type: "number", name: "max_price", min: "0", max: "99999999.99", step: "0.01", defaultValue: E.max_price || "", placeholder: "0", "aria-label": `${nl.price}: ${nl.max}` }), /* @__PURE__ */ z.createElement("span", null, nl.max)), /* @__PURE__ */ z.createElement("button", { type: "submit", className: "filter-price-apply", "aria-label": nl.apply, title: nl.apply }, /* @__PURE__ */ z.createElement(ae, { kind: "arrow", size: 13 })))), /* @__PURE__ */ z.createElement(mn, { title: nl.color }, /* @__PURE__ */ z.createElement("div", { className: "filter-colors" }, sv.map((A, il) => /* @__PURE__ */ z.createElement("label", { key: A, className: `filter-color filter-color-${A}` }, /* @__PURE__ */ z.createElement("input", { type: "checkbox", name: "color", value: A, defaultChecked: H("color").includes(A) }), /* @__PURE__ */ z.createElement("span", null, /* @__PURE__ */ z.createElement("i", { "aria-hidden": "true" }), nl.colors[il]))))), /* @__PURE__ */ z.createElement(mn, { title: nl.rating }, /* @__PURE__ */ z.createElement("div", { className: "filter-ratings" }, [5, 4, 3, 2, 1].map((A) => /* @__PURE__ */ z.createElement("label", { className: "filter-rating", key: A }, /* @__PURE__ */ z.createElement("input", { type: "checkbox", name: "rating", value: A, checked: E.rating === String(A), "aria-label": nl.ratingLabel(A), onChange: (il) => {
    il.stopPropagation(), window.location.assign(xi({ rating: E.rating === String(A) ? "" : String(A), page: 1 }));
  } }), /* @__PURE__ */ z.createElement("span", { dir: "ltr" }, A < 5 ? "≥" : "", ke.format(A), /* @__PURE__ */ z.createElement("i", { "aria-hidden": "true" }, "★")))))), /* @__PURE__ */ z.createElement(mn, { title: nl.shipping }, ["regular", "economic", "next-day", "instant"].map((A, il) => /* @__PURE__ */ z.createElement("label", { className: "filter-check", key: A, title: il ? nl.unavailable : void 0 }, /* @__PURE__ */ z.createElement("input", { type: "checkbox", name: "shipping", value: A, defaultChecked: H("shipping").includes(A), disabled: il > 0 }), /* @__PURE__ */ z.createElement("span", null, nl.shippingNames[il]))))));
}
function _1() {
  const E = Yt === "fa" ? { products: "محصولات", newest: "جدیدترین", ratings: "امتیاز", low: "ارزان‌ترین", high: "گران‌ترین" } : { products: "Products", newest: "Newest", ratings: "Ratings", low: "Price ↑", high: "Price ↓" };
  return /* @__PURE__ */ z.createElement("main", { id: "main", className: "shop-layout shell shop-streamlined shop-dashboard" }, /* @__PURE__ */ z.createElement(z1, null), /* @__PURE__ */ z.createElement("div", { className: "shop-content" }, /* @__PURE__ */ z.createElement("section", { className: "catalog-section", id: "catalog", "aria-label": Zl.recommendations }, /* @__PURE__ */ z.createElement("div", { className: "catalog-heading shop-results-toolbar" }, /* @__PURE__ */ z.createElement("div", null, /* @__PURE__ */ z.createElement("h1", { id: "shop-title" }, E.products), /* @__PURE__ */ z.createElement("span", { className: "shop-result-count", "aria-live": "polite" }, ke.format(k.totalProducts), " ", Zl.results)), /* @__PURE__ */ z.createElement("form", { action: k.shopUrl, method: "get", className: "sort-form catalog-sort" }, /* @__PURE__ */ z.createElement("input", { type: "hidden", name: "q", value: k.query }), /* @__PURE__ */ z.createElement(T1, null), /* @__PURE__ */ z.createElement("label", { htmlFor: "catalog-sort" }, Zl.sort, Yt === "en" ? ":" : ""), /* @__PURE__ */ z.createElement("span", { className: "catalog-sort-control" }, /* @__PURE__ */ z.createElement("span", { className: "catalog-sort-star", "aria-hidden": "true" }, "★"), /* @__PURE__ */ z.createElement("select", { id: "catalog-sort", name: "sort", defaultValue: k.sort, onChange: (H) => H.currentTarget.form.requestSubmit() }, /* @__PURE__ */ z.createElement("option", { value: "latest" }, E.newest), /* @__PURE__ */ z.createElement("option", { value: "rating" }, E.ratings), /* @__PURE__ */ z.createElement("option", { value: "price" }, E.low), /* @__PURE__ */ z.createElement("option", { value: "-price" }, E.high)), /* @__PURE__ */ z.createElement(ae, { kind: "chevron", size: 11 })))), k.products.length > 0 ? /* @__PURE__ */ z.createElement("div", { className: "catalog-grid" }, k.products.map((H) => /* @__PURE__ */ z.createElement(b1, { key: H.id, product: H }))) : /* @__PURE__ */ z.createElement("div", { className: "empty-state" }, /* @__PURE__ */ z.createElement(ae, { kind: "search", size: 32 }), /* @__PURE__ */ z.createElement("h3", null, Zl.empty), /* @__PURE__ */ z.createElement("p", null, Zl.emptyHelp), /* @__PURE__ */ z.createElement("a", { className: "primary-button", href: k.shopUrl }, Zl.reset)), k.pagination.pages > 1 && /* @__PURE__ */ z.createElement("nav", { className: "pagination", "aria-label": Zl.page }, k.pagination.hasPrevious && /* @__PURE__ */ z.createElement("a", { href: xi({ page: k.pagination.current - 1 }) }, /* @__PURE__ */ z.createElement(ae, { kind: "back", size: 16 }), Zl.previous), /* @__PURE__ */ z.createElement("span", null, Zl.page, " ", ke.format(k.pagination.current), " / ", ke.format(k.pagination.pages)), k.pagination.hasNext && /* @__PURE__ */ z.createElement("a", { href: xi({ page: k.pagination.current + 1 }) }, Zl.next, /* @__PURE__ */ z.createElement(ae, { kind: "arrow", size: 16 }))))));
}
const O1 = yu.lazy(() => import("./Journey--pb-Qg-g.js")), N1 = yu.lazy(() => import("./CinematicPreview-BI7zK0eB.js"));
function A1() {
  const E = k.page === "shop", H = !E && new URLSearchParams(window.location.search).get("hero") === "cinematic";
  return yu.useEffect(() => {
    document.title = `CHARSU / ${E ? Zl.shop : Zl.journey}`;
  }, [E]), /* @__PURE__ */ z.createElement(z.Fragment, null, E ? /* @__PURE__ */ z.createElement(_1, null) : /* @__PURE__ */ z.createElement(yu.Suspense, { fallback: /* @__PURE__ */ z.createElement("main", { className: "shell" }, /* @__PURE__ */ z.createElement("h1", null, "CHARSU"), /* @__PURE__ */ z.createElement("p", null, "Discover more. Shop smarter. Get it delivered.")) }, H ? /* @__PURE__ */ z.createElement(N1, null) : /* @__PURE__ */ z.createElement(O1, null)));
}
g1.createRoot(document.getElementById("landing-root")).render(/* @__PURE__ */ z.createElement(A1, null));
export {
  ae as I,
  S1 as P,
  z as R,
  E1 as a,
  k as d,
  Yt as l,
  yu as r
};
