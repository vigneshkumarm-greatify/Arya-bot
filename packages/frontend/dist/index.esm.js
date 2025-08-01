var na = Object.defineProperty;
var sa = (e, t, n) => t in e ? na(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var zs = (e, t, n) => sa(e, typeof t != "symbol" ? t + "" : t, n);
import * as ns from "react";
import ss, { createContext as yt, useRef as re, useId as is, useContext as fe, useInsertionEffect as hr, useCallback as Nt, useMemo as st, useEffect as Pe, Children as ia, isValidElement as ra, useLayoutEffect as oa, useState as ee, forwardRef as aa, Fragment as mr, createElement as la, Component as ca } from "react";
import ua from "react-draggable";
import { XMarkIcon as On, StopIcon as da, PlayIcon as Fn, PauseIcon as pr, TrashIcon as fa, PaperAirplaneIcon as gr, ChatBubbleLeftIcon as Ys, MicrophoneIcon as ha } from "@heroicons/react/24/outline";
import { v4 as lt } from "uuid";
import ma from "openai";
var _n = { exports: {} }, At = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Hs;
function pa() {
  if (Hs) return At;
  Hs = 1;
  var e = ss, t = Symbol.for("react.element"), n = Symbol.for("react.fragment"), s = Object.prototype.hasOwnProperty, i = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, o = { key: !0, ref: !0, __self: !0, __source: !0 };
  function r(a, l, c) {
    var u, f = {}, h = null, m = null;
    c !== void 0 && (h = "" + c), l.key !== void 0 && (h = "" + l.key), l.ref !== void 0 && (m = l.ref);
    for (u in l) s.call(l, u) && !o.hasOwnProperty(u) && (f[u] = l[u]);
    if (a && a.defaultProps) for (u in l = a.defaultProps, l) f[u] === void 0 && (f[u] = l[u]);
    return { $$typeof: t, type: a, key: h, ref: m, props: f, _owner: i.current };
  }
  return At.Fragment = n, At.jsx = r, At.jsxs = r, At;
}
var Rt = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qs;
function ga() {
  return qs || (qs = 1, process.env.NODE_ENV !== "production" && function() {
    var e = ss, t = Symbol.for("react.element"), n = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), r = Symbol.for("react.provider"), a = Symbol.for("react.context"), l = Symbol.for("react.forward_ref"), c = Symbol.for("react.suspense"), u = Symbol.for("react.suspense_list"), f = Symbol.for("react.memo"), h = Symbol.for("react.lazy"), m = Symbol.for("react.offscreen"), y = Symbol.iterator, x = "@@iterator";
    function T(d) {
      if (d === null || typeof d != "object")
        return null;
      var g = y && d[y] || d[x];
      return typeof g == "function" ? g : null;
    }
    var v = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function w(d) {
      {
        for (var g = arguments.length, P = new Array(g > 1 ? g - 1 : 0), M = 1; M < g; M++)
          P[M - 1] = arguments[M];
        S("error", d, P);
      }
    }
    function S(d, g, P) {
      {
        var M = v.ReactDebugCurrentFrame, G = M.getStackAddendum();
        G !== "" && (g += "%s", P = P.concat([G]));
        var $ = P.map(function(O) {
          return String(O);
        });
        $.unshift("Warning: " + g), Function.prototype.apply.call(console[d], console, $);
      }
    }
    var R = !1, b = !1, C = !1, I = !1, E = !1, _;
    _ = Symbol.for("react.module.reference");
    function Z(d) {
      return !!(typeof d == "string" || typeof d == "function" || d === s || d === o || E || d === i || d === c || d === u || I || d === m || R || b || C || typeof d == "object" && d !== null && (d.$$typeof === h || d.$$typeof === f || d.$$typeof === r || d.$$typeof === a || d.$$typeof === l || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      d.$$typeof === _ || d.getModuleId !== void 0));
    }
    function te(d, g, P) {
      var M = d.displayName;
      if (M)
        return M;
      var G = g.displayName || g.name || "";
      return G !== "" ? P + "(" + G + ")" : P;
    }
    function be(d) {
      return d.displayName || "Context";
    }
    function le(d) {
      if (d == null)
        return null;
      if (typeof d.tag == "number" && w("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof d == "function")
        return d.displayName || d.name || null;
      if (typeof d == "string")
        return d;
      switch (d) {
        case s:
          return "Fragment";
        case n:
          return "Portal";
        case o:
          return "Profiler";
        case i:
          return "StrictMode";
        case c:
          return "Suspense";
        case u:
          return "SuspenseList";
      }
      if (typeof d == "object")
        switch (d.$$typeof) {
          case a:
            var g = d;
            return be(g) + ".Consumer";
          case r:
            var P = d;
            return be(P._context) + ".Provider";
          case l:
            return te(d, d.render, "ForwardRef");
          case f:
            var M = d.displayName || null;
            return M !== null ? M : le(d.type) || "Memo";
          case h: {
            var G = d, $ = G._payload, O = G._init;
            try {
              return le(O($));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var ge = Object.assign, j = 0, W, B, oe, we, K, Ce, He;
    function me() {
    }
    me.__reactDisabledLog = !0;
    function ye() {
      {
        if (j === 0) {
          W = console.log, B = console.info, oe = console.warn, we = console.error, K = console.group, Ce = console.groupCollapsed, He = console.groupEnd;
          var d = {
            configurable: !0,
            enumerable: !0,
            value: me,
            writable: !0
          };
          Object.defineProperties(console, {
            info: d,
            log: d,
            warn: d,
            error: d,
            group: d,
            groupCollapsed: d,
            groupEnd: d
          });
        }
        j++;
      }
    }
    function _e() {
      {
        if (j--, j === 0) {
          var d = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: ge({}, d, {
              value: W
            }),
            info: ge({}, d, {
              value: B
            }),
            warn: ge({}, d, {
              value: oe
            }),
            error: ge({}, d, {
              value: we
            }),
            group: ge({}, d, {
              value: K
            }),
            groupCollapsed: ge({}, d, {
              value: Ce
            }),
            groupEnd: ge({}, d, {
              value: He
            })
          });
        }
        j < 0 && w("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var qe = v.ReactCurrentDispatcher, Xe;
    function Ne(d, g, P) {
      {
        if (Xe === void 0)
          try {
            throw Error();
          } catch (G) {
            var M = G.stack.trim().match(/\n( *(at )?)/);
            Xe = M && M[1] || "";
          }
        return `
` + Xe + d;
      }
    }
    var wt = !1, ce;
    {
      var Be = typeof WeakMap == "function" ? WeakMap : Map;
      ce = new Be();
    }
    function Kt(d, g) {
      if (!d || wt)
        return "";
      {
        var P = ce.get(d);
        if (P !== void 0)
          return P;
      }
      var M;
      wt = !0;
      var G = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var $;
      $ = qe.current, qe.current = null, ye();
      try {
        if (g) {
          var O = function() {
            throw Error();
          };
          if (Object.defineProperty(O.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(O, []);
            } catch (ve) {
              M = ve;
            }
            Reflect.construct(d, [], O);
          } else {
            try {
              O.call();
            } catch (ve) {
              M = ve;
            }
            d.call(O.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (ve) {
            M = ve;
          }
          d();
        }
      } catch (ve) {
        if (ve && M && typeof ve.stack == "string") {
          for (var N = ve.stack.split(`
`), pe = M.stack.split(`
`), J = N.length - 1, ie = pe.length - 1; J >= 1 && ie >= 0 && N[J] !== pe[ie]; )
            ie--;
          for (; J >= 1 && ie >= 0; J--, ie--)
            if (N[J] !== pe[ie]) {
              if (J !== 1 || ie !== 1)
                do
                  if (J--, ie--, ie < 0 || N[J] !== pe[ie]) {
                    var Ae = `
` + N[J].replace(" at new ", " at ");
                    return d.displayName && Ae.includes("<anonymous>") && (Ae = Ae.replace("<anonymous>", d.displayName)), typeof d == "function" && ce.set(d, Ae), Ae;
                  }
                while (J >= 1 && ie >= 0);
              break;
            }
        }
      } finally {
        wt = !1, qe.current = $, _e(), Error.prepareStackTrace = G;
      }
      var at = d ? d.displayName || d.name : "", Ze = at ? Ne(at) : "";
      return typeof d == "function" && ce.set(d, Ze), Ze;
    }
    function Tt(d, g, P) {
      return Kt(d, !1);
    }
    function gn(d) {
      var g = d.prototype;
      return !!(g && g.isReactComponent);
    }
    function rt(d, g, P) {
      if (d == null)
        return "";
      if (typeof d == "function")
        return Kt(d, gn(d));
      if (typeof d == "string")
        return Ne(d);
      switch (d) {
        case c:
          return Ne("Suspense");
        case u:
          return Ne("SuspenseList");
      }
      if (typeof d == "object")
        switch (d.$$typeof) {
          case l:
            return Tt(d.render);
          case f:
            return rt(d.type, g, P);
          case h: {
            var M = d, G = M._payload, $ = M._init;
            try {
              return rt($(G), g, P);
            } catch {
            }
          }
        }
      return "";
    }
    var Le = Object.prototype.hasOwnProperty, zt = {}, Pt = v.ReactDebugCurrentFrame;
    function Ue(d) {
      if (d) {
        var g = d._owner, P = rt(d.type, d._source, g ? g.type : null);
        Pt.setExtraStackFrame(P);
      } else
        Pt.setExtraStackFrame(null);
    }
    function yn(d, g, P, M, G) {
      {
        var $ = Function.call.bind(Le);
        for (var O in d)
          if ($(d, O)) {
            var N = void 0;
            try {
              if (typeof d[O] != "function") {
                var pe = Error((M || "React class") + ": " + P + " type `" + O + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof d[O] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw pe.name = "Invariant Violation", pe;
              }
              N = d[O](g, O, M, P, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (J) {
              N = J;
            }
            N && !(N instanceof Error) && (Ue(G), w("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", M || "React class", P, O, typeof N), Ue(null)), N instanceof Error && !(N.message in zt) && (zt[N.message] = !0, Ue(G), w("Failed %s type: %s", P, N.message), Ue(null));
          }
      }
    }
    var vn = Array.isArray;
    function St(d) {
      return vn(d);
    }
    function xn(d) {
      {
        var g = typeof Symbol == "function" && Symbol.toStringTag, P = g && d[Symbol.toStringTag] || d.constructor.name || "Object";
        return P;
      }
    }
    function A(d) {
      try {
        return F(d), !1;
      } catch {
        return !0;
      }
    }
    function F(d) {
      return "" + d;
    }
    function D(d) {
      if (A(d))
        return w("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", xn(d)), F(d);
    }
    var L = v.ReactCurrentOwner, H = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, ne, Ve;
    function Te(d) {
      if (Le.call(d, "ref")) {
        var g = Object.getOwnPropertyDescriptor(d, "ref").get;
        if (g && g.isReactWarning)
          return !1;
      }
      return d.ref !== void 0;
    }
    function U(d) {
      if (Le.call(d, "key")) {
        var g = Object.getOwnPropertyDescriptor(d, "key").get;
        if (g && g.isReactWarning)
          return !1;
      }
      return d.key !== void 0;
    }
    function z(d, g) {
      typeof d.ref == "string" && L.current;
    }
    function k(d, g) {
      {
        var P = function() {
          ne || (ne = !0, w("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", g));
        };
        P.isReactWarning = !0, Object.defineProperty(d, "key", {
          get: P,
          configurable: !0
        });
      }
    }
    function se(d, g) {
      {
        var P = function() {
          Ve || (Ve = !0, w("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", g));
        };
        P.isReactWarning = !0, Object.defineProperty(d, "ref", {
          get: P,
          configurable: !0
        });
      }
    }
    var ue = function(d, g, P, M, G, $, O) {
      var N = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: t,
        // Built-in properties that belong on the element
        type: d,
        key: g,
        ref: P,
        props: O,
        // Record the component responsible for creating this element.
        _owner: $
      };
      return N._store = {}, Object.defineProperty(N._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(N, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: M
      }), Object.defineProperty(N, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: G
      }), Object.freeze && (Object.freeze(N.props), Object.freeze(N)), N;
    };
    function Me(d, g, P, M, G) {
      {
        var $, O = {}, N = null, pe = null;
        P !== void 0 && (D(P), N = "" + P), U(g) && (D(g.key), N = "" + g.key), Te(g) && (pe = g.ref, z(g, G));
        for ($ in g)
          Le.call(g, $) && !H.hasOwnProperty($) && (O[$] = g[$]);
        if (d && d.defaultProps) {
          var J = d.defaultProps;
          for ($ in J)
            O[$] === void 0 && (O[$] = J[$]);
        }
        if (N || pe) {
          var ie = typeof d == "function" ? d.displayName || d.name || "Unknown" : d;
          N && k(O, ie), pe && se(O, ie);
        }
        return ue(d, N, pe, G, M, L.current, O);
      }
    }
    var bn = v.ReactCurrentOwner, _s = v.ReactDebugCurrentFrame;
    function ot(d) {
      if (d) {
        var g = d._owner, P = rt(d.type, d._source, g ? g.type : null);
        _s.setExtraStackFrame(P);
      } else
        _s.setExtraStackFrame(null);
    }
    var wn;
    wn = !1;
    function Tn(d) {
      return typeof d == "object" && d !== null && d.$$typeof === t;
    }
    function Bs() {
      {
        if (bn.current) {
          var d = le(bn.current.type);
          if (d)
            return `

Check the render method of \`` + d + "`.";
        }
        return "";
      }
    }
    function zo(d) {
      return "";
    }
    var Us = {};
    function Yo(d) {
      {
        var g = Bs();
        if (!g) {
          var P = typeof d == "string" ? d : d.displayName || d.name;
          P && (g = `

Check the top-level render call using <` + P + ">.");
        }
        return g;
      }
    }
    function Gs(d, g) {
      {
        if (!d._store || d._store.validated || d.key != null)
          return;
        d._store.validated = !0;
        var P = Yo(g);
        if (Us[P])
          return;
        Us[P] = !0;
        var M = "";
        d && d._owner && d._owner !== bn.current && (M = " It was passed a child from " + le(d._owner.type) + "."), ot(d), w('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', P, M), ot(null);
      }
    }
    function $s(d, g) {
      {
        if (typeof d != "object")
          return;
        if (St(d))
          for (var P = 0; P < d.length; P++) {
            var M = d[P];
            Tn(M) && Gs(M, g);
          }
        else if (Tn(d))
          d._store && (d._store.validated = !0);
        else if (d) {
          var G = T(d);
          if (typeof G == "function" && G !== d.entries)
            for (var $ = G.call(d), O; !(O = $.next()).done; )
              Tn(O.value) && Gs(O.value, g);
        }
      }
    }
    function Ho(d) {
      {
        var g = d.type;
        if (g == null || typeof g == "string")
          return;
        var P;
        if (typeof g == "function")
          P = g.propTypes;
        else if (typeof g == "object" && (g.$$typeof === l || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        g.$$typeof === f))
          P = g.propTypes;
        else
          return;
        if (P) {
          var M = le(g);
          yn(P, d.props, "prop", M, d);
        } else if (g.PropTypes !== void 0 && !wn) {
          wn = !0;
          var G = le(g);
          w("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", G || "Unknown");
        }
        typeof g.getDefaultProps == "function" && !g.getDefaultProps.isReactClassApproved && w("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function qo(d) {
      {
        for (var g = Object.keys(d.props), P = 0; P < g.length; P++) {
          var M = g[P];
          if (M !== "children" && M !== "key") {
            ot(d), w("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", M), ot(null);
            break;
          }
        }
        d.ref !== null && (ot(d), w("Invalid attribute `ref` supplied to `React.Fragment`."), ot(null));
      }
    }
    var Ws = {};
    function Ks(d, g, P, M, G, $) {
      {
        var O = Z(d);
        if (!O) {
          var N = "";
          (d === void 0 || typeof d == "object" && d !== null && Object.keys(d).length === 0) && (N += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var pe = zo();
          pe ? N += pe : N += Bs();
          var J;
          d === null ? J = "null" : St(d) ? J = "array" : d !== void 0 && d.$$typeof === t ? (J = "<" + (le(d.type) || "Unknown") + " />", N = " Did you accidentally export a JSX literal instead of a component?") : J = typeof d, w("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", J, N);
        }
        var ie = Me(d, g, P, G, $);
        if (ie == null)
          return ie;
        if (O) {
          var Ae = g.children;
          if (Ae !== void 0)
            if (M)
              if (St(Ae)) {
                for (var at = 0; at < Ae.length; at++)
                  $s(Ae[at], d);
                Object.freeze && Object.freeze(Ae);
              } else
                w("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              $s(Ae, d);
        }
        if (Le.call(g, "key")) {
          var Ze = le(d), ve = Object.keys(g).filter(function(ta) {
            return ta !== "key";
          }), Pn = ve.length > 0 ? "{key: someKey, " + ve.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!Ws[Ze + Pn]) {
            var ea = ve.length > 0 ? "{" + ve.join(": ..., ") + ": ...}" : "{}";
            w(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, Pn, Ze, ea, Ze), Ws[Ze + Pn] = !0;
          }
        }
        return d === s ? qo(ie) : Ho(ie), ie;
      }
    }
    function Xo(d, g, P) {
      return Ks(d, g, P, !0);
    }
    function Zo(d, g, P) {
      return Ks(d, g, P, !1);
    }
    var Jo = Zo, Qo = Xo;
    Rt.Fragment = s, Rt.jsx = Jo, Rt.jsxs = Qo;
  }()), Rt;
}
process.env.NODE_ENV === "production" ? _n.exports = pa() : _n.exports = ga();
var p = _n.exports;
const rs = yt({});
function os(e) {
  const t = re(null);
  return t.current === null && (t.current = e()), t.current;
}
const cn = yt(null), as = yt({
  transformPagePoint: (e) => e,
  isStatic: !1,
  reducedMotion: "never"
});
class ya extends ns.Component {
  getSnapshotBeforeUpdate(t) {
    const n = this.props.childRef.current;
    if (n && t.isPresent && !this.props.isPresent) {
      const s = this.props.sizeRef.current;
      s.height = n.offsetHeight || 0, s.width = n.offsetWidth || 0, s.top = n.offsetTop, s.left = n.offsetLeft;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function va({ children: e, isPresent: t }) {
  const n = is(), s = re(null), i = re({
    width: 0,
    height: 0,
    top: 0,
    left: 0
  }), { nonce: o } = fe(as);
  return hr(() => {
    const { width: r, height: a, top: l, left: c } = i.current;
    if (t || !s.current || !r || !a)
      return;
    s.current.dataset.motionPopId = n;
    const u = document.createElement("style");
    return o && (u.nonce = o), document.head.appendChild(u), u.sheet && u.sheet.insertRule(`
          [data-motion-pop-id="${n}"] {
            position: absolute !important;
            width: ${r}px !important;
            height: ${a}px !important;
            top: ${l}px !important;
            left: ${c}px !important;
          }
        `), () => {
      document.head.removeChild(u);
    };
  }, [t]), p.jsx(ya, { isPresent: t, childRef: s, sizeRef: i, children: ns.cloneElement(e, { ref: s }) });
}
const xa = ({ children: e, initial: t, isPresent: n, onExitComplete: s, custom: i, presenceAffectsLayout: o, mode: r }) => {
  const a = os(ba), l = is(), c = Nt((f) => {
    a.set(f, !0);
    for (const h of a.values())
      if (!h)
        return;
    s && s();
  }, [a, s]), u = st(
    () => ({
      id: l,
      initial: t,
      isPresent: n,
      custom: i,
      onExitComplete: c,
      register: (f) => (a.set(f, !1), () => a.delete(f))
    }),
    /**
     * If the presence of a child affects the layout of the components around it,
     * we want to make a new context value to ensure they get re-rendered
     * so they can detect that layout change.
     */
    o ? [Math.random(), c] : [n, c]
  );
  return st(() => {
    a.forEach((f, h) => a.set(h, !1));
  }, [n]), ns.useEffect(() => {
    !n && !a.size && s && s();
  }, [n]), r === "popLayout" && (e = p.jsx(va, { isPresent: n, children: e })), p.jsx(cn.Provider, { value: u, children: e });
};
function ba() {
  return /* @__PURE__ */ new Map();
}
function yr(e = !0) {
  const t = fe(cn);
  if (t === null)
    return [!0, null];
  const { isPresent: n, onExitComplete: s, register: i } = t, o = is();
  Pe(() => {
    e && i(o);
  }, [e]);
  const r = Nt(() => e && s && s(o), [o, s, e]);
  return !n && s ? [!1, r] : [!0];
}
const Yt = (e) => e.key || "";
function Xs(e) {
  const t = [];
  return ia.forEach(e, (n) => {
    ra(n) && t.push(n);
  }), t;
}
const ls = typeof window < "u", vr = ls ? oa : Pe, wa = ({ children: e, custom: t, initial: n = !0, onExitComplete: s, presenceAffectsLayout: i = !0, mode: o = "sync", propagate: r = !1 }) => {
  const [a, l] = yr(r), c = st(() => Xs(e), [e]), u = r && !a ? [] : c.map(Yt), f = re(!0), h = re(c), m = os(() => /* @__PURE__ */ new Map()), [y, x] = ee(c), [T, v] = ee(c);
  vr(() => {
    f.current = !1, h.current = c;
    for (let R = 0; R < T.length; R++) {
      const b = Yt(T[R]);
      u.includes(b) ? m.delete(b) : m.get(b) !== !0 && m.set(b, !1);
    }
  }, [T, u.length, u.join("-")]);
  const w = [];
  if (c !== y) {
    let R = [...c];
    for (let b = 0; b < T.length; b++) {
      const C = T[b], I = Yt(C);
      u.includes(I) || (R.splice(b, 0, C), w.push(C));
    }
    o === "wait" && w.length && (R = w), v(Xs(R)), x(c);
    return;
  }
  process.env.NODE_ENV !== "production" && o === "wait" && T.length > 1 && console.warn(`You're attempting to animate multiple children within AnimatePresence, but its mode is set to "wait". This will lead to odd visual behaviour.`);
  const { forceRender: S } = fe(rs);
  return p.jsx(p.Fragment, { children: T.map((R) => {
    const b = Yt(R), C = r && !a ? !1 : c === T || u.includes(b), I = () => {
      if (m.has(b))
        m.set(b, !0);
      else
        return;
      let E = !0;
      m.forEach((_) => {
        _ || (E = !1);
      }), E && (S == null || S(), v(h.current), r && (l == null || l()), s && s());
    };
    return p.jsx(xa, { isPresent: C, initial: !f.current || n ? void 0 : !1, custom: C ? void 0 : t, presenceAffectsLayout: i, mode: o, onExitComplete: C ? void 0 : I, children: R }, b);
  }) });
}, xe = /* @__NO_SIDE_EFFECTS__ */ (e) => e;
let vt = xe, We = xe;
process.env.NODE_ENV !== "production" && (vt = (e, t) => {
  !e && typeof console < "u" && console.warn(t);
}, We = (e, t) => {
  if (!e)
    throw new Error(t);
});
// @__NO_SIDE_EFFECTS__
function cs(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const mt = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
  const s = t - e;
  return s === 0 ? 1 : (n - e) / s;
}, je = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, Oe = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, Ta = {
  useManualTiming: !1
};
function Pa(e) {
  let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), s = !1, i = !1;
  const o = /* @__PURE__ */ new WeakSet();
  let r = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function a(c) {
    o.has(c) && (l.schedule(c), e()), c(r);
  }
  const l = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (c, u = !1, f = !1) => {
      const m = f && s ? t : n;
      return u && o.add(c), m.has(c) || m.add(c), c;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (c) => {
      n.delete(c), o.delete(c);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (c) => {
      if (r = c, s) {
        i = !0;
        return;
      }
      s = !0, [t, n] = [n, t], t.forEach(a), t.clear(), s = !1, i && (i = !1, l.process(c));
    }
  };
  return l;
}
const Ht = [
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
], Sa = 40;
function xr(e, t) {
  let n = !1, s = !0;
  const i = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, o = () => n = !0, r = Ht.reduce((v, w) => (v[w] = Pa(o), v), {}), { read: a, resolveKeyframes: l, update: c, preRender: u, render: f, postRender: h } = r, m = () => {
    const v = performance.now();
    n = !1, i.delta = s ? 1e3 / 60 : Math.max(Math.min(v - i.timestamp, Sa), 1), i.timestamp = v, i.isProcessing = !0, a.process(i), l.process(i), c.process(i), u.process(i), f.process(i), h.process(i), i.isProcessing = !1, n && t && (s = !1, e(m));
  }, y = () => {
    n = !0, s = !0, i.isProcessing || e(m);
  };
  return { schedule: Ht.reduce((v, w) => {
    const S = r[w];
    return v[w] = (R, b = !1, C = !1) => (n || y(), S.schedule(R, b, C)), v;
  }, {}), cancel: (v) => {
    for (let w = 0; w < Ht.length; w++)
      r[Ht[w]].cancel(v);
  }, state: i, steps: r };
}
const { schedule: Y, cancel: Ke, state: ae, steps: Sn } = xr(typeof requestAnimationFrame < "u" ? requestAnimationFrame : xe, !0), br = yt({ strict: !1 }), Zs = {
  animation: [
    "animate",
    "variants",
    "whileHover",
    "whileTap",
    "exit",
    "whileInView",
    "whileFocus",
    "whileDrag"
  ],
  exit: ["exit"],
  drag: ["drag", "dragControls"],
  focus: ["whileFocus"],
  hover: ["whileHover", "onHoverStart", "onHoverEnd"],
  tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
  pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
  inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
  layout: ["layout", "layoutId"]
}, pt = {};
for (const e in Zs)
  pt[e] = {
    isEnabled: (t) => Zs[e].some((n) => !!t[n])
  };
function Aa(e) {
  for (const t in e)
    pt[t] = {
      ...pt[t],
      ...e[t]
    };
}
const Ra = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "ignoreStrict",
  "viewport"
]);
function tn(e) {
  return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || Ra.has(e);
}
let wr = (e) => !tn(e);
function Ea(e) {
  e && (wr = (t) => t.startsWith("on") ? !tn(t) : e(t));
}
try {
  Ea(require("@emotion/is-prop-valid").default);
} catch {
}
function Ca(e, t, n) {
  const s = {};
  for (const i in e)
    i === "values" && typeof e.values == "object" || (wr(i) || n === !0 && tn(i) || !t && !tn(i) || // If trying to use native HTML drag events, forward drag listeners
    e.draggable && i.startsWith("onDrag")) && (s[i] = e[i]);
  return s;
}
const Js = /* @__PURE__ */ new Set();
function un(e, t, n) {
  e || Js.has(t) || (console.warn(t), Js.add(t));
}
function Da(e) {
  if (typeof Proxy > "u")
    return e;
  const t = /* @__PURE__ */ new Map(), n = (...s) => (process.env.NODE_ENV !== "production" && un(!1, "motion() is deprecated. Use motion.create() instead."), e(...s));
  return new Proxy(n, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (s, i) => i === "create" ? e : (t.has(i) || t.set(i, e(i)), t.get(i))
  });
}
const dn = yt({});
function Lt(e) {
  return typeof e == "string" || Array.isArray(e);
}
function fn(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
const us = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], ds = ["initial", ...us];
function hn(e) {
  return fn(e.animate) || ds.some((t) => Lt(e[t]));
}
function Tr(e) {
  return !!(hn(e) || e.variants);
}
function Va(e, t) {
  if (hn(e)) {
    const { initial: n, animate: s } = e;
    return {
      initial: n === !1 || Lt(n) ? n : void 0,
      animate: Lt(s) ? s : void 0
    };
  }
  return e.inherit !== !1 ? t : {};
}
function Ma(e) {
  const { initial: t, animate: n } = Va(e, fe(dn));
  return st(() => ({ initial: t, animate: n }), [Qs(t), Qs(n)]);
}
function Qs(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const ja = Symbol.for("motionComponentSymbol");
function ct(e) {
  return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
function ka(e, t, n) {
  return Nt(
    (s) => {
      s && e.onMount && e.onMount(s), t && (s ? t.mount(s) : t.unmount()), n && (typeof n == "function" ? n(s) : ct(n) && (n.current = s));
    },
    /**
     * Only pass a new ref callback to React if we've received a visual element
     * factory. Otherwise we'll be mounting/remounting every time externalRef
     * or other dependencies change.
     */
    [t]
  );
}
const fs = (e) => e.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(), Ia = "framerAppearId", Pr = "data-" + fs(Ia), { schedule: hs } = xr(queueMicrotask, !1), Sr = yt({});
function Na(e, t, n, s, i) {
  var o, r;
  const { visualElement: a } = fe(dn), l = fe(br), c = fe(cn), u = fe(as).reducedMotion, f = re(null);
  s = s || l.renderer, !f.current && s && (f.current = s(e, {
    visualState: t,
    parent: a,
    props: n,
    presenceContext: c,
    blockInitialAnimation: c ? c.initial === !1 : !1,
    reducedMotionConfig: u
  }));
  const h = f.current, m = fe(Sr);
  h && !h.projection && i && (h.type === "html" || h.type === "svg") && La(f.current, n, i, m);
  const y = re(!1);
  hr(() => {
    h && y.current && h.update(n, c);
  });
  const x = n[Pr], T = re(!!x && !(!((o = window.MotionHandoffIsComplete) === null || o === void 0) && o.call(window, x)) && ((r = window.MotionHasOptimisedAnimation) === null || r === void 0 ? void 0 : r.call(window, x)));
  return vr(() => {
    h && (y.current = !0, window.MotionIsMounted = !0, h.updateFeatures(), hs.render(h.render), T.current && h.animationState && h.animationState.animateChanges());
  }), Pe(() => {
    h && (!T.current && h.animationState && h.animationState.animateChanges(), T.current && (queueMicrotask(() => {
      var v;
      (v = window.MotionHandoffMarkAsComplete) === null || v === void 0 || v.call(window, x);
    }), T.current = !1));
  }), h;
}
function La(e, t, n, s) {
  const { layoutId: i, layout: o, drag: r, dragConstraints: a, layoutScroll: l, layoutRoot: c } = t;
  e.projection = new n(e.latestValues, t["data-framer-portal-id"] ? void 0 : Ar(e.parent)), e.projection.setOptions({
    layoutId: i,
    layout: o,
    alwaysMeasureLayout: !!r || a && ct(a),
    visualElement: e,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof o == "string" ? o : "both",
    initialPromotionConfig: s,
    layoutScroll: l,
    layoutRoot: c
  });
}
function Ar(e) {
  if (e)
    return e.options.allowProjection !== !1 ? e.projection : Ar(e.parent);
}
function Oa({ preloadedFeatures: e, createVisualElement: t, useRender: n, useVisualState: s, Component: i }) {
  var o, r;
  e && Aa(e);
  function a(c, u) {
    let f;
    const h = {
      ...fe(as),
      ...c,
      layoutId: Fa(c)
    }, { isStatic: m } = h, y = Ma(c), x = s(c, m);
    if (!m && ls) {
      _a(h, e);
      const T = Ba(h);
      f = T.MeasureLayout, y.visualElement = Na(i, x, h, t, T.ProjectionNode);
    }
    return p.jsxs(dn.Provider, { value: y, children: [f && y.visualElement ? p.jsx(f, { visualElement: y.visualElement, ...h }) : null, n(i, c, ka(x, y.visualElement, u), x, m, y.visualElement)] });
  }
  a.displayName = `motion.${typeof i == "string" ? i : `create(${(r = (o = i.displayName) !== null && o !== void 0 ? o : i.name) !== null && r !== void 0 ? r : ""})`}`;
  const l = aa(a);
  return l[ja] = i, l;
}
function Fa({ layoutId: e }) {
  const t = fe(rs).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
function _a(e, t) {
  const n = fe(br).strict;
  if (process.env.NODE_ENV !== "production" && t && n) {
    const s = "You have rendered a `motion` component within a `LazyMotion` component. This will break tree shaking. Import and render a `m` component instead.";
    e.ignoreStrict ? vt(!1, s) : We(!1, s);
  }
}
function Ba(e) {
  const { drag: t, layout: n } = pt;
  if (!t && !n)
    return {};
  const s = { ...t, ...n };
  return {
    MeasureLayout: t != null && t.isEnabled(e) || n != null && n.isEnabled(e) ? s.MeasureLayout : void 0,
    ProjectionNode: s.ProjectionNode
  };
}
const Ua = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function ms(e) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof e != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    e.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(Ua.indexOf(e) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(e))
    )
  );
}
function ei(e) {
  const t = [{}, {}];
  return e == null || e.values.forEach((n, s) => {
    t[0][s] = n.get(), t[1][s] = n.getVelocity();
  }), t;
}
function ps(e, t, n, s) {
  if (typeof t == "function") {
    const [i, o] = ei(s);
    t = t(n !== void 0 ? n : e.custom, i, o);
  }
  if (typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function") {
    const [i, o] = ei(s);
    t = t(n !== void 0 ? n : e.custom, i, o);
  }
  return t;
}
const Bn = (e) => Array.isArray(e), Ga = (e) => !!(e && typeof e == "object" && e.mix && e.toValue), $a = (e) => Bn(e) ? e[e.length - 1] || 0 : e, he = (e) => !!(e && e.getVelocity);
function Jt(e) {
  const t = he(e) ? e.get() : e;
  return Ga(t) ? t.toValue() : t;
}
function Wa({ scrapeMotionValuesFromProps: e, createRenderState: t, onUpdate: n }, s, i, o) {
  const r = {
    latestValues: Ka(s, i, o, e),
    renderState: t()
  };
  return n && (r.onMount = (a) => n({ props: s, current: a, ...r }), r.onUpdate = (a) => n(a)), r;
}
const Rr = (e) => (t, n) => {
  const s = fe(dn), i = fe(cn), o = () => Wa(e, t, s, i);
  return n ? o() : os(o);
};
function Ka(e, t, n, s) {
  const i = {}, o = s(e, {});
  for (const h in o)
    i[h] = Jt(o[h]);
  let { initial: r, animate: a } = e;
  const l = hn(e), c = Tr(e);
  t && c && !l && e.inherit !== !1 && (r === void 0 && (r = t.initial), a === void 0 && (a = t.animate));
  let u = n ? n.initial === !1 : !1;
  u = u || r === !1;
  const f = u ? a : r;
  if (f && typeof f != "boolean" && !fn(f)) {
    const h = Array.isArray(f) ? f : [f];
    for (let m = 0; m < h.length; m++) {
      const y = ps(e, h[m]);
      if (y) {
        const { transitionEnd: x, transition: T, ...v } = y;
        for (const w in v) {
          let S = v[w];
          if (Array.isArray(S)) {
            const R = u ? S.length - 1 : 0;
            S = S[R];
          }
          S !== null && (i[w] = S);
        }
        for (const w in x)
          i[w] = x[w];
      }
    }
  }
  return i;
}
const xt = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], it = new Set(xt), Er = (e) => (t) => typeof t == "string" && t.startsWith(e), Cr = /* @__PURE__ */ Er("--"), za = /* @__PURE__ */ Er("var(--"), gs = (e) => za(e) ? Ya.test(e.split("/*")[0].trim()) : !1, Ya = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu, Dr = (e, t) => t && typeof e == "number" ? t.transform(e) : e, Fe = (e, t, n) => n > t ? t : n < e ? e : n, bt = {
  test: (e) => typeof e == "number",
  parse: parseFloat,
  transform: (e) => e
}, Ot = {
  ...bt,
  transform: (e) => Fe(0, 1, e)
}, qt = {
  ...bt,
  default: 1
}, Ut = (e) => ({
  test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
  parse: parseFloat,
  transform: (t) => `${t}${e}`
}), $e = /* @__PURE__ */ Ut("deg"), ke = /* @__PURE__ */ Ut("%"), V = /* @__PURE__ */ Ut("px"), Ha = /* @__PURE__ */ Ut("vh"), qa = /* @__PURE__ */ Ut("vw"), ti = {
  ...ke,
  parse: (e) => ke.parse(e) / 100,
  transform: (e) => ke.transform(e * 100)
}, Xa = {
  // Border props
  borderWidth: V,
  borderTopWidth: V,
  borderRightWidth: V,
  borderBottomWidth: V,
  borderLeftWidth: V,
  borderRadius: V,
  radius: V,
  borderTopLeftRadius: V,
  borderTopRightRadius: V,
  borderBottomRightRadius: V,
  borderBottomLeftRadius: V,
  // Positioning props
  width: V,
  maxWidth: V,
  height: V,
  maxHeight: V,
  top: V,
  right: V,
  bottom: V,
  left: V,
  // Spacing props
  padding: V,
  paddingTop: V,
  paddingRight: V,
  paddingBottom: V,
  paddingLeft: V,
  margin: V,
  marginTop: V,
  marginRight: V,
  marginBottom: V,
  marginLeft: V,
  // Misc
  backgroundPositionX: V,
  backgroundPositionY: V
}, Za = {
  rotate: $e,
  rotateX: $e,
  rotateY: $e,
  rotateZ: $e,
  scale: qt,
  scaleX: qt,
  scaleY: qt,
  scaleZ: qt,
  skew: $e,
  skewX: $e,
  skewY: $e,
  distance: V,
  translateX: V,
  translateY: V,
  translateZ: V,
  x: V,
  y: V,
  z: V,
  perspective: V,
  transformPerspective: V,
  opacity: Ot,
  originX: ti,
  originY: ti,
  originZ: V
}, ni = {
  ...bt,
  transform: Math.round
}, ys = {
  ...Xa,
  ...Za,
  zIndex: ni,
  size: V,
  // SVG
  fillOpacity: Ot,
  strokeOpacity: Ot,
  numOctaves: ni
}, Ja = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Qa = xt.length;
function el(e, t, n) {
  let s = "", i = !0;
  for (let o = 0; o < Qa; o++) {
    const r = xt[o], a = e[r];
    if (a === void 0)
      continue;
    let l = !0;
    if (typeof a == "number" ? l = a === (r.startsWith("scale") ? 1 : 0) : l = parseFloat(a) === 0, !l || n) {
      const c = Dr(a, ys[r]);
      if (!l) {
        i = !1;
        const u = Ja[r] || r;
        s += `${u}(${c}) `;
      }
      n && (t[r] = c);
    }
  }
  return s = s.trim(), n ? s = n(t, i ? "" : s) : i && (s = "none"), s;
}
function vs(e, t, n) {
  const { style: s, vars: i, transformOrigin: o } = e;
  let r = !1, a = !1;
  for (const l in t) {
    const c = t[l];
    if (it.has(l)) {
      r = !0;
      continue;
    } else if (Cr(l)) {
      i[l] = c;
      continue;
    } else {
      const u = Dr(c, ys[l]);
      l.startsWith("origin") ? (a = !0, o[l] = u) : s[l] = u;
    }
  }
  if (t.transform || (r || n ? s.transform = el(t, e.transform, n) : s.transform && (s.transform = "none")), a) {
    const { originX: l = "50%", originY: c = "50%", originZ: u = 0 } = o;
    s.transformOrigin = `${l} ${c} ${u}`;
  }
}
const tl = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, nl = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function sl(e, t, n = 1, s = 0, i = !0) {
  e.pathLength = 1;
  const o = i ? tl : nl;
  e[o.offset] = V.transform(-s);
  const r = V.transform(t), a = V.transform(n);
  e[o.array] = `${r} ${a}`;
}
function si(e, t, n) {
  return typeof e == "string" ? e : V.transform(t + n * e);
}
function il(e, t, n) {
  const s = si(t, e.x, e.width), i = si(n, e.y, e.height);
  return `${s} ${i}`;
}
function xs(e, {
  attrX: t,
  attrY: n,
  attrScale: s,
  originX: i,
  originY: o,
  pathLength: r,
  pathSpacing: a = 1,
  pathOffset: l = 0,
  // This is object creation, which we try to avoid per-frame.
  ...c
}, u, f) {
  if (vs(e, c, f), u) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  e.attrs = e.style, e.style = {};
  const { attrs: h, style: m, dimensions: y } = e;
  h.transform && (y && (m.transform = h.transform), delete h.transform), y && (i !== void 0 || o !== void 0 || m.transform) && (m.transformOrigin = il(y, i !== void 0 ? i : 0.5, o !== void 0 ? o : 0.5)), t !== void 0 && (h.x = t), n !== void 0 && (h.y = n), s !== void 0 && (h.scale = s), r !== void 0 && sl(h, r, a, l, !1);
}
const bs = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
}), Vr = () => ({
  ...bs(),
  attrs: {}
}), ws = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function Mr(e, { style: t, vars: n }, s, i) {
  Object.assign(e.style, t, i && i.getProjectionStyles(s));
  for (const o in n)
    e.style.setProperty(o, n[o]);
}
const jr = /* @__PURE__ */ new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust"
]);
function kr(e, t, n, s) {
  Mr(e, t, void 0, s);
  for (const i in t.attrs)
    e.setAttribute(jr.has(i) ? i : fs(i), t.attrs[i]);
}
const nn = {};
function rl(e) {
  Object.assign(nn, e);
}
function Ir(e, { layout: t, layoutId: n }) {
  return it.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!nn[e] || e === "opacity");
}
function Ts(e, t, n) {
  var s;
  const { style: i } = e, o = {};
  for (const r in i)
    (he(i[r]) || t.style && he(t.style[r]) || Ir(r, e) || ((s = n == null ? void 0 : n.getValue(r)) === null || s === void 0 ? void 0 : s.liveStyle) !== void 0) && (o[r] = i[r]);
  return o;
}
function Nr(e, t, n) {
  const s = Ts(e, t, n);
  for (const i in e)
    if (he(e[i]) || he(t[i])) {
      const o = xt.indexOf(i) !== -1 ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i;
      s[o] = e[i];
    }
  return s;
}
function ol(e, t) {
  try {
    t.dimensions = typeof e.getBBox == "function" ? e.getBBox() : e.getBoundingClientRect();
  } catch {
    t.dimensions = {
      x: 0,
      y: 0,
      width: 0,
      height: 0
    };
  }
}
const ii = ["x", "y", "width", "height", "cx", "cy", "r"], al = {
  useVisualState: Rr({
    scrapeMotionValuesFromProps: Nr,
    createRenderState: Vr,
    onUpdate: ({ props: e, prevProps: t, current: n, renderState: s, latestValues: i }) => {
      if (!n)
        return;
      let o = !!e.drag;
      if (!o) {
        for (const a in i)
          if (it.has(a)) {
            o = !0;
            break;
          }
      }
      if (!o)
        return;
      let r = !t;
      if (t)
        for (let a = 0; a < ii.length; a++) {
          const l = ii[a];
          e[l] !== t[l] && (r = !0);
        }
      r && Y.read(() => {
        ol(n, s), Y.render(() => {
          xs(s, i, ws(n.tagName), e.transformTemplate), kr(n, s);
        });
      });
    }
  })
}, ll = {
  useVisualState: Rr({
    scrapeMotionValuesFromProps: Ts,
    createRenderState: bs
  })
};
function Lr(e, t, n) {
  for (const s in t)
    !he(t[s]) && !Ir(s, n) && (e[s] = t[s]);
}
function cl({ transformTemplate: e }, t) {
  return st(() => {
    const n = bs();
    return vs(n, t, e), Object.assign({}, n.vars, n.style);
  }, [t]);
}
function ul(e, t) {
  const n = e.style || {}, s = {};
  return Lr(s, n, e), Object.assign(s, cl(e, t)), s;
}
function dl(e, t) {
  const n = {}, s = ul(e, t);
  return e.drag && e.dragListener !== !1 && (n.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0), n.style = s, n;
}
function fl(e, t, n, s) {
  const i = st(() => {
    const o = Vr();
    return xs(o, t, ws(s), e.transformTemplate), {
      ...o.attrs,
      style: { ...o.style }
    };
  }, [t]);
  if (e.style) {
    const o = {};
    Lr(o, e.style, e), i.style = { ...o, ...i.style };
  }
  return i;
}
function hl(e = !1) {
  return (n, s, i, { latestValues: o }, r) => {
    const l = (ms(n) ? fl : dl)(s, o, r, n), c = Ca(s, typeof n == "string", e), u = n !== mr ? { ...c, ...l, ref: i } : {}, { children: f } = s, h = st(() => he(f) ? f.get() : f, [f]);
    return la(n, {
      ...u,
      children: h
    });
  };
}
function ml(e, t) {
  return function(s, { forwardMotionProps: i } = { forwardMotionProps: !1 }) {
    const r = {
      ...ms(s) ? al : ll,
      preloadedFeatures: e,
      useRender: hl(i),
      createVisualElement: t,
      Component: s
    };
    return Oa(r);
  };
}
function Or(e, t) {
  if (!Array.isArray(t))
    return !1;
  const n = t.length;
  if (n !== e.length)
    return !1;
  for (let s = 0; s < n; s++)
    if (t[s] !== e[s])
      return !1;
  return !0;
}
function mn(e, t, n) {
  const s = e.getProps();
  return ps(s, t, n !== void 0 ? n : s.custom, e);
}
const pl = /* @__PURE__ */ cs(() => window.ScrollTimeline !== void 0);
class gl {
  constructor(t) {
    this.stop = () => this.runAll("stop"), this.animations = t.filter(Boolean);
  }
  get finished() {
    return Promise.all(this.animations.map((t) => "finished" in t ? t.finished : t));
  }
  /**
   * TODO: Filter out cancelled or stopped animations before returning
   */
  getAll(t) {
    return this.animations[0][t];
  }
  setAll(t, n) {
    for (let s = 0; s < this.animations.length; s++)
      this.animations[s][t] = n;
  }
  attachTimeline(t, n) {
    const s = this.animations.map((i) => {
      if (pl() && i.attachTimeline)
        return i.attachTimeline(t);
      if (typeof n == "function")
        return n(i);
    });
    return () => {
      s.forEach((i, o) => {
        i && i(), this.animations[o].stop();
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  set time(t) {
    this.setAll("time", t);
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(t) {
    this.setAll("speed", t);
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    let t = 0;
    for (let n = 0; n < this.animations.length; n++)
      t = Math.max(t, this.animations[n].duration);
    return t;
  }
  runAll(t) {
    this.animations.forEach((n) => n[t]());
  }
  flatten() {
    this.runAll("flatten");
  }
  play() {
    this.runAll("play");
  }
  pause() {
    this.runAll("pause");
  }
  cancel() {
    this.runAll("cancel");
  }
  complete() {
    this.runAll("complete");
  }
}
class yl extends gl {
  then(t, n) {
    return Promise.all(this.animations).then(t).catch(n);
  }
}
function Ps(e, t) {
  return e ? e[t] || e.default || e : void 0;
}
const Un = 2e4;
function Fr(e) {
  let t = 0;
  const n = 50;
  let s = e.next(t);
  for (; !s.done && t < Un; )
    t += n, s = e.next(t);
  return t >= Un ? 1 / 0 : t;
}
function Ss(e) {
  return typeof e == "function";
}
function ri(e, t) {
  e.timeline = t, e.onfinish = null;
}
const As = (e) => Array.isArray(e) && typeof e[0] == "number", vl = {
  linearEasing: void 0
};
function xl(e, t) {
  const n = /* @__PURE__ */ cs(e);
  return () => {
    var s;
    return (s = vl[t]) !== null && s !== void 0 ? s : n();
  };
}
const sn = /* @__PURE__ */ xl(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), _r = (e, t, n = 10) => {
  let s = "";
  const i = Math.max(Math.round(t / n), 2);
  for (let o = 0; o < i; o++)
    s += e(/* @__PURE__ */ mt(0, i - 1, o)) + ", ";
  return `linear(${s.substring(0, s.length - 2)})`;
};
function Br(e) {
  return !!(typeof e == "function" && sn() || !e || typeof e == "string" && (e in Gn || sn()) || As(e) || Array.isArray(e) && e.every(Br));
}
const Ct = ([e, t, n, s]) => `cubic-bezier(${e}, ${t}, ${n}, ${s})`, Gn = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Ct([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Ct([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Ct([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Ct([0.33, 1.53, 0.69, 0.99])
};
function Ur(e, t) {
  if (e)
    return typeof e == "function" && sn() ? _r(e, t) : As(e) ? Ct(e) : Array.isArray(e) ? e.map((n) => Ur(n, t) || Gn.easeOut) : Gn[e];
}
const De = {
  x: !1,
  y: !1
};
function Gr() {
  return De.x || De.y;
}
function bl(e, t, n) {
  var s;
  if (e instanceof Element)
    return [e];
  if (typeof e == "string") {
    let i = document;
    const o = (s = void 0) !== null && s !== void 0 ? s : i.querySelectorAll(e);
    return o ? Array.from(o) : [];
  }
  return Array.from(e);
}
function $r(e, t) {
  const n = bl(e), s = new AbortController(), i = {
    passive: !0,
    ...t,
    signal: s.signal
  };
  return [n, i, () => s.abort()];
}
function oi(e) {
  return (t) => {
    t.pointerType === "touch" || Gr() || e(t);
  };
}
function wl(e, t, n = {}) {
  const [s, i, o] = $r(e, n), r = oi((a) => {
    const { target: l } = a, c = t(a);
    if (typeof c != "function" || !l)
      return;
    const u = oi((f) => {
      c(f), l.removeEventListener("pointerleave", u);
    });
    l.addEventListener("pointerleave", u, i);
  });
  return s.forEach((a) => {
    a.addEventListener("pointerenter", r, i);
  }), o;
}
const Wr = (e, t) => t ? e === t ? !0 : Wr(e, t.parentElement) : !1, Rs = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1, Tl = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function Pl(e) {
  return Tl.has(e.tagName) || e.tabIndex !== -1;
}
const Dt = /* @__PURE__ */ new WeakSet();
function ai(e) {
  return (t) => {
    t.key === "Enter" && e(t);
  };
}
function An(e, t) {
  e.dispatchEvent(new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 }));
}
const Sl = (e, t) => {
  const n = e.currentTarget;
  if (!n)
    return;
  const s = ai(() => {
    if (Dt.has(n))
      return;
    An(n, "down");
    const i = ai(() => {
      An(n, "up");
    }), o = () => An(n, "cancel");
    n.addEventListener("keyup", i, t), n.addEventListener("blur", o, t);
  });
  n.addEventListener("keydown", s, t), n.addEventListener("blur", () => n.removeEventListener("keydown", s), t);
};
function li(e) {
  return Rs(e) && !Gr();
}
function Al(e, t, n = {}) {
  const [s, i, o] = $r(e, n), r = (a) => {
    const l = a.currentTarget;
    if (!li(a) || Dt.has(l))
      return;
    Dt.add(l);
    const c = t(a), u = (m, y) => {
      window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", h), !(!li(m) || !Dt.has(l)) && (Dt.delete(l), typeof c == "function" && c(m, { success: y }));
    }, f = (m) => {
      u(m, n.useGlobalTarget || Wr(l, m.target));
    }, h = (m) => {
      u(m, !1);
    };
    window.addEventListener("pointerup", f, i), window.addEventListener("pointercancel", h, i);
  };
  return s.forEach((a) => {
    !Pl(a) && a.getAttribute("tabindex") === null && (a.tabIndex = 0), (n.useGlobalTarget ? window : a).addEventListener("pointerdown", r, i), a.addEventListener("focus", (c) => Sl(c, i), i);
  }), o;
}
function Rl(e) {
  return e === "x" || e === "y" ? De[e] ? null : (De[e] = !0, () => {
    De[e] = !1;
  }) : De.x || De.y ? null : (De.x = De.y = !0, () => {
    De.x = De.y = !1;
  });
}
const Kr = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...xt
]);
let Qt;
function El() {
  Qt = void 0;
}
const Ie = {
  now: () => (Qt === void 0 && Ie.set(ae.isProcessing || Ta.useManualTiming ? ae.timestamp : performance.now()), Qt),
  set: (e) => {
    Qt = e, queueMicrotask(El);
  }
};
function Es(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function Cs(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
class Ds {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return Es(this.subscriptions, t), () => Cs(this.subscriptions, t);
  }
  notify(t, n, s) {
    const i = this.subscriptions.length;
    if (i)
      if (i === 1)
        this.subscriptions[0](t, n, s);
      else
        for (let o = 0; o < i; o++) {
          const r = this.subscriptions[o];
          r && r(t, n, s);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
function zr(e, t) {
  return t ? e * (1e3 / t) : 0;
}
const ci = 30, Cl = (e) => !isNaN(parseFloat(e));
class Dl {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   *
   * @internal
   */
  constructor(t, n = {}) {
    this.version = "11.18.2", this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (s, i = !0) => {
      const o = Ie.now();
      this.updatedAt !== o && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(s), this.current !== this.prev && this.events.change && this.events.change.notify(this.current), i && this.events.renderRequest && this.events.renderRequest.notify(this.current);
    }, this.hasAnimated = !1, this.setCurrent(t), this.owner = n.owner;
  }
  setCurrent(t) {
    this.current = t, this.updatedAt = Ie.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = Cl(this.current));
  }
  setPrevFrameValue(t = this.current) {
    this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(t) {
    return process.env.NODE_ENV !== "production" && un(!1, 'value.onChange(callback) is deprecated. Switch to value.on("change", callback).'), this.on("change", t);
  }
  on(t, n) {
    this.events[t] || (this.events[t] = new Ds());
    const s = this.events[t].add(n);
    return t === "change" ? () => {
      s(), Y.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : s;
  }
  clearListeners() {
    for (const t in this.events)
      this.events[t].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   *
   * @internal
   */
  attach(t, n) {
    this.passiveEffect = t, this.stopPassiveEffect = n;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(t, n = !0) {
    !n || !this.passiveEffect ? this.updateAndNotify(t, n) : this.passiveEffect(t, this.updateAndNotify);
  }
  setWithVelocity(t, n, s) {
    this.set(n), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - s;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(t, n = !0) {
    this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, n && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const t = Ie.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > ci)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, ci);
    return zr(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   *
   * @internal
   */
  start(t) {
    return this.stop(), new Promise((n) => {
      this.hasAnimated = !0, this.animation = t(n), this.events.animationStart && this.events.animationStart.notify();
    }).then(() => {
      this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
    });
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function Ft(e, t) {
  return new Dl(e, t);
}
function Vl(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Ft(n));
}
function Ml(e, t) {
  const n = mn(e, t);
  let { transitionEnd: s = {}, transition: i = {}, ...o } = n || {};
  o = { ...o, ...s };
  for (const r in o) {
    const a = $a(o[r]);
    Vl(e, r, a);
  }
}
function jl(e) {
  return !!(he(e) && e.add);
}
function $n(e, t) {
  const n = e.getValue("willChange");
  if (jl(n))
    return n.add(t);
}
function Yr(e) {
  return e.props[Pr];
}
const Hr = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e, kl = 1e-7, Il = 12;
function Nl(e, t, n, s, i) {
  let o, r, a = 0;
  do
    r = t + (n - t) / 2, o = Hr(r, s, i) - e, o > 0 ? n = r : t = r;
  while (Math.abs(o) > kl && ++a < Il);
  return r;
}
function Gt(e, t, n, s) {
  if (e === t && n === s)
    return xe;
  const i = (o) => Nl(o, 0, 1, e, n);
  return (o) => o === 0 || o === 1 ? o : Hr(i(o), t, s);
}
const qr = (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, Xr = (e) => (t) => 1 - e(1 - t), Zr = /* @__PURE__ */ Gt(0.33, 1.53, 0.69, 0.99), Vs = /* @__PURE__ */ Xr(Zr), Jr = /* @__PURE__ */ qr(Vs), Qr = (e) => (e *= 2) < 1 ? 0.5 * Vs(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), Ms = (e) => 1 - Math.sin(Math.acos(e)), eo = Xr(Ms), to = qr(Ms), no = (e) => /^0[^.\s]+$/u.test(e);
function Ll(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || no(e) : !0;
}
const Mt = (e) => Math.round(e * 1e5) / 1e5, js = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Ol(e) {
  return e == null;
}
const Fl = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, ks = (e, t) => (n) => !!(typeof n == "string" && Fl.test(n) && n.startsWith(e) || t && !Ol(n) && Object.prototype.hasOwnProperty.call(n, t)), so = (e, t, n) => (s) => {
  if (typeof s != "string")
    return s;
  const [i, o, r, a] = s.match(js);
  return {
    [e]: parseFloat(i),
    [t]: parseFloat(o),
    [n]: parseFloat(r),
    alpha: a !== void 0 ? parseFloat(a) : 1
  };
}, _l = (e) => Fe(0, 255, e), Rn = {
  ...bt,
  transform: (e) => Math.round(_l(e))
}, tt = {
  test: /* @__PURE__ */ ks("rgb", "red"),
  parse: /* @__PURE__ */ so("red", "green", "blue"),
  transform: ({ red: e, green: t, blue: n, alpha: s = 1 }) => "rgba(" + Rn.transform(e) + ", " + Rn.transform(t) + ", " + Rn.transform(n) + ", " + Mt(Ot.transform(s)) + ")"
};
function Bl(e) {
  let t = "", n = "", s = "", i = "";
  return e.length > 5 ? (t = e.substring(1, 3), n = e.substring(3, 5), s = e.substring(5, 7), i = e.substring(7, 9)) : (t = e.substring(1, 2), n = e.substring(2, 3), s = e.substring(3, 4), i = e.substring(4, 5), t += t, n += n, s += s, i += i), {
    red: parseInt(t, 16),
    green: parseInt(n, 16),
    blue: parseInt(s, 16),
    alpha: i ? parseInt(i, 16) / 255 : 1
  };
}
const Wn = {
  test: /* @__PURE__ */ ks("#"),
  parse: Bl,
  transform: tt.transform
}, ut = {
  test: /* @__PURE__ */ ks("hsl", "hue"),
  parse: /* @__PURE__ */ so("hue", "saturation", "lightness"),
  transform: ({ hue: e, saturation: t, lightness: n, alpha: s = 1 }) => "hsla(" + Math.round(e) + ", " + ke.transform(Mt(t)) + ", " + ke.transform(Mt(n)) + ", " + Mt(Ot.transform(s)) + ")"
}, de = {
  test: (e) => tt.test(e) || Wn.test(e) || ut.test(e),
  parse: (e) => tt.test(e) ? tt.parse(e) : ut.test(e) ? ut.parse(e) : Wn.parse(e),
  transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? tt.transform(e) : ut.transform(e)
}, Ul = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Gl(e) {
  var t, n;
  return isNaN(e) && typeof e == "string" && (((t = e.match(js)) === null || t === void 0 ? void 0 : t.length) || 0) + (((n = e.match(Ul)) === null || n === void 0 ? void 0 : n.length) || 0) > 0;
}
const io = "number", ro = "color", $l = "var", Wl = "var(", ui = "${}", Kl = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function _t(e) {
  const t = e.toString(), n = [], s = {
    color: [],
    number: [],
    var: []
  }, i = [];
  let o = 0;
  const a = t.replace(Kl, (l) => (de.test(l) ? (s.color.push(o), i.push(ro), n.push(de.parse(l))) : l.startsWith(Wl) ? (s.var.push(o), i.push($l), n.push(l)) : (s.number.push(o), i.push(io), n.push(parseFloat(l))), ++o, ui)).split(ui);
  return { values: n, split: a, indexes: s, types: i };
}
function oo(e) {
  return _t(e).values;
}
function ao(e) {
  const { split: t, types: n } = _t(e), s = t.length;
  return (i) => {
    let o = "";
    for (let r = 0; r < s; r++)
      if (o += t[r], i[r] !== void 0) {
        const a = n[r];
        a === io ? o += Mt(i[r]) : a === ro ? o += de.transform(i[r]) : o += i[r];
      }
    return o;
  };
}
const zl = (e) => typeof e == "number" ? 0 : e;
function Yl(e) {
  const t = oo(e);
  return ao(e)(t.map(zl));
}
const ze = {
  test: Gl,
  parse: oo,
  createTransformer: ao,
  getAnimatableNone: Yl
}, Hl = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function ql(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow")
    return e;
  const [s] = n.match(js) || [];
  if (!s)
    return e;
  const i = n.replace(s, "");
  let o = Hl.has(t) ? 1 : 0;
  return s !== n && (o *= 100), t + "(" + o + i + ")";
}
const Xl = /\b([a-z-]*)\(.*?\)/gu, Kn = {
  ...ze,
  getAnimatableNone: (e) => {
    const t = e.match(Xl);
    return t ? t.map(ql).join(" ") : e;
  }
}, Zl = {
  ...ys,
  // Color props
  color: de,
  backgroundColor: de,
  outlineColor: de,
  fill: de,
  stroke: de,
  // Border props
  borderColor: de,
  borderTopColor: de,
  borderRightColor: de,
  borderBottomColor: de,
  borderLeftColor: de,
  filter: Kn,
  WebkitFilter: Kn
}, Is = (e) => Zl[e];
function lo(e, t) {
  let n = Is(e);
  return n !== Kn && (n = ze), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0;
}
const Jl = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function Ql(e, t, n) {
  let s = 0, i;
  for (; s < e.length && !i; ) {
    const o = e[s];
    typeof o == "string" && !Jl.has(o) && _t(o).values.length && (i = e[s]), s++;
  }
  if (i && n)
    for (const o of t)
      e[o] = lo(n, i);
}
const di = (e) => e === bt || e === V, fi = (e, t) => parseFloat(e.split(", ")[t]), hi = (e, t) => (n, { transform: s }) => {
  if (s === "none" || !s)
    return 0;
  const i = s.match(/^matrix3d\((.+)\)$/u);
  if (i)
    return fi(i[1], t);
  {
    const o = s.match(/^matrix\((.+)\)$/u);
    return o ? fi(o[1], e) : 0;
  }
}, ec = /* @__PURE__ */ new Set(["x", "y", "z"]), tc = xt.filter((e) => !ec.has(e));
function nc(e) {
  const t = [];
  return tc.forEach((n) => {
    const s = e.getValue(n);
    s !== void 0 && (t.push([n, s.get()]), s.set(n.startsWith("scale") ? 1 : 0));
  }), t;
}
const gt = {
  // Dimensions
  width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0" }) => e.max - e.min - parseFloat(t) - parseFloat(n),
  height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0" }) => e.max - e.min - parseFloat(t) - parseFloat(n),
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  // Transform
  x: hi(4, 13),
  y: hi(5, 14)
};
gt.translateX = gt.x;
gt.translateY = gt.y;
const nt = /* @__PURE__ */ new Set();
let zn = !1, Yn = !1;
function co() {
  if (Yn) {
    const e = Array.from(nt).filter((s) => s.needsMeasurement), t = new Set(e.map((s) => s.element)), n = /* @__PURE__ */ new Map();
    t.forEach((s) => {
      const i = nc(s);
      i.length && (n.set(s, i), s.render());
    }), e.forEach((s) => s.measureInitialState()), t.forEach((s) => {
      s.render();
      const i = n.get(s);
      i && i.forEach(([o, r]) => {
        var a;
        (a = s.getValue(o)) === null || a === void 0 || a.set(r);
      });
    }), e.forEach((s) => s.measureEndState()), e.forEach((s) => {
      s.suspendedScrollY !== void 0 && window.scrollTo(0, s.suspendedScrollY);
    });
  }
  Yn = !1, zn = !1, nt.forEach((e) => e.complete()), nt.clear();
}
function uo() {
  nt.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (Yn = !0);
  });
}
function sc() {
  uo(), co();
}
class Ns {
  constructor(t, n, s, i, o, r = !1) {
    this.isComplete = !1, this.isAsync = !1, this.needsMeasurement = !1, this.isScheduled = !1, this.unresolvedKeyframes = [...t], this.onComplete = n, this.name = s, this.motionValue = i, this.element = o, this.isAsync = r;
  }
  scheduleResolve() {
    this.isScheduled = !0, this.isAsync ? (nt.add(this), zn || (zn = !0, Y.read(uo), Y.resolveKeyframes(co))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, name: n, element: s, motionValue: i } = this;
    for (let o = 0; o < t.length; o++)
      if (t[o] === null)
        if (o === 0) {
          const r = i == null ? void 0 : i.get(), a = t[t.length - 1];
          if (r !== void 0)
            t[0] = r;
          else if (s && n) {
            const l = s.readValue(n, a);
            l != null && (t[0] = l);
          }
          t[0] === void 0 && (t[0] = a), i && r === void 0 && i.set(t[0]);
        } else
          t[o] = t[o - 1];
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete() {
    this.isComplete = !0, this.onComplete(this.unresolvedKeyframes, this.finalKeyframe), nt.delete(this);
  }
  cancel() {
    this.isComplete || (this.isScheduled = !1, nt.delete(this));
  }
  resume() {
    this.isComplete || this.scheduleResolve();
  }
}
const fo = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), ic = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function rc(e) {
  const t = ic.exec(e);
  if (!t)
    return [,];
  const [, n, s, i] = t;
  return [`--${n ?? s}`, i];
}
const oc = 4;
function ho(e, t, n = 1) {
  We(n <= oc, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`);
  const [s, i] = rc(e);
  if (!s)
    return;
  const o = window.getComputedStyle(t).getPropertyValue(s);
  if (o) {
    const r = o.trim();
    return fo(r) ? parseFloat(r) : r;
  }
  return gs(i) ? ho(i, t, n + 1) : i;
}
const mo = (e) => (t) => t.test(e), ac = {
  test: (e) => e === "auto",
  parse: (e) => e
}, po = [bt, V, ke, $e, qa, Ha, ac], mi = (e) => po.find(mo(e));
class go extends Ns {
  constructor(t, n, s, i, o) {
    super(t, n, s, i, o, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: n, name: s } = this;
    if (!n || !n.current)
      return;
    super.readKeyframes();
    for (let l = 0; l < t.length; l++) {
      let c = t[l];
      if (typeof c == "string" && (c = c.trim(), gs(c))) {
        const u = ho(c, n.current);
        u !== void 0 && (t[l] = u), l === t.length - 1 && (this.finalKeyframe = c);
      }
    }
    if (this.resolveNoneKeyframes(), !Kr.has(s) || t.length !== 2)
      return;
    const [i, o] = t, r = mi(i), a = mi(o);
    if (r !== a)
      if (di(r) && di(a))
        for (let l = 0; l < t.length; l++) {
          const c = t[l];
          typeof c == "string" && (t[l] = parseFloat(c));
        }
      else
        this.needsMeasurement = !0;
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: n } = this, s = [];
    for (let i = 0; i < t.length; i++)
      Ll(t[i]) && s.push(i);
    s.length && Ql(t, s, n);
  }
  measureInitialState() {
    const { element: t, unresolvedKeyframes: n, name: s } = this;
    if (!t || !t.current)
      return;
    s === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = gt[s](t.measureViewportBox(), window.getComputedStyle(t.current)), n[0] = this.measuredOrigin;
    const i = n[n.length - 1];
    i !== void 0 && t.getValue(s, i).jump(i, !1);
  }
  measureEndState() {
    var t;
    const { element: n, name: s, unresolvedKeyframes: i } = this;
    if (!n || !n.current)
      return;
    const o = n.getValue(s);
    o && o.jump(this.measuredOrigin, !1);
    const r = i.length - 1, a = i[r];
    i[r] = gt[s](n.measureViewportBox(), window.getComputedStyle(n.current)), a !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a), !((t = this.removedTransforms) === null || t === void 0) && t.length && this.removedTransforms.forEach(([l, c]) => {
      n.getValue(l).set(c);
    }), this.resolveNoneKeyframes();
  }
}
const pi = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && // It's animatable if we have a string
(ze.test(e) || e === "0") && // And it contains numbers and/or colors
!e.startsWith("url("));
function lc(e) {
  const t = e[0];
  if (e.length === 1)
    return !0;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t)
      return !0;
}
function cc(e, t, n, s) {
  const i = e[0];
  if (i === null)
    return !1;
  if (t === "display" || t === "visibility")
    return !0;
  const o = e[e.length - 1], r = pi(i, t), a = pi(o, t);
  return vt(r === a, `You are trying to animate ${t} from "${i}" to "${o}". ${i} is not an animatable value - to enable this animation set ${i} to a value animatable to ${o} via the \`style\` property.`), !r || !a ? !1 : lc(e) || (n === "spring" || Ss(n)) && s;
}
const uc = (e) => e !== null;
function pn(e, { repeat: t, repeatType: n = "loop" }, s) {
  const i = e.filter(uc), o = t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
  return !o || s === void 0 ? i[o] : s;
}
const dc = 40;
class yo {
  constructor({ autoplay: t = !0, delay: n = 0, type: s = "keyframes", repeat: i = 0, repeatDelay: o = 0, repeatType: r = "loop", ...a }) {
    this.isStopped = !1, this.hasAttemptedResolve = !1, this.createdAt = Ie.now(), this.options = {
      autoplay: t,
      delay: n,
      type: s,
      repeat: i,
      repeatDelay: o,
      repeatType: r,
      ...a
    }, this.updateFinishedPromise();
  }
  /**
   * This method uses the createdAt and resolvedAt to calculate the
   * animation startTime. *Ideally*, we would use the createdAt time as t=0
   * as the following frame would then be the first frame of the animation in
   * progress, which would feel snappier.
   *
   * However, if there's a delay (main thread work) between the creation of
   * the animation and the first commited frame, we prefer to use resolvedAt
   * to avoid a sudden jump into the animation.
   */
  calcStartTime() {
    return this.resolvedAt ? this.resolvedAt - this.createdAt > dc ? this.resolvedAt : this.createdAt : this.createdAt;
  }
  /**
   * A getter for resolved data. If keyframes are not yet resolved, accessing
   * this.resolved will synchronously flush all pending keyframe resolvers.
   * This is a deoptimisation, but at its worst still batches read/writes.
   */
  get resolved() {
    return !this._resolved && !this.hasAttemptedResolve && sc(), this._resolved;
  }
  /**
   * A method to be called when the keyframes resolver completes. This method
   * will check if its possible to run the animation and, if not, skip it.
   * Otherwise, it will call initPlayback on the implementing class.
   */
  onKeyframesResolved(t, n) {
    this.resolvedAt = Ie.now(), this.hasAttemptedResolve = !0;
    const { name: s, type: i, velocity: o, delay: r, onComplete: a, onUpdate: l, isGenerator: c } = this.options;
    if (!c && !cc(t, s, i, o))
      if (r)
        this.options.duration = 0;
      else {
        l && l(pn(t, this.options, n)), a && a(), this.resolveFinishedPromise();
        return;
      }
    const u = this.initPlayback(t, n);
    u !== !1 && (this._resolved = {
      keyframes: t,
      finalKeyframe: n,
      ...u
    }, this.onPostResolved());
  }
  onPostResolved() {
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(t, n) {
    return this.currentFinishedPromise.then(t, n);
  }
  flatten() {
    this.options.type = "keyframes", this.options.ease = "linear";
  }
  updateFinishedPromise() {
    this.currentFinishedPromise = new Promise((t) => {
      this.resolveFinishedPromise = t;
    });
  }
}
const X = (e, t, n) => e + (t - e) * n;
function En(e, t, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function fc({ hue: e, saturation: t, lightness: n, alpha: s }) {
  e /= 360, t /= 100, n /= 100;
  let i = 0, o = 0, r = 0;
  if (!t)
    i = o = r = n;
  else {
    const a = n < 0.5 ? n * (1 + t) : n + t - n * t, l = 2 * n - a;
    i = En(l, a, e + 1 / 3), o = En(l, a, e), r = En(l, a, e - 1 / 3);
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(o * 255),
    blue: Math.round(r * 255),
    alpha: s
  };
}
function rn(e, t) {
  return (n) => n > 0 ? t : e;
}
const Cn = (e, t, n) => {
  const s = e * e, i = n * (t * t - s) + s;
  return i < 0 ? 0 : Math.sqrt(i);
}, hc = [Wn, tt, ut], mc = (e) => hc.find((t) => t.test(e));
function gi(e) {
  const t = mc(e);
  if (vt(!!t, `'${e}' is not an animatable color. Use the equivalent color code instead.`), !t)
    return !1;
  let n = t.parse(e);
  return t === ut && (n = fc(n)), n;
}
const yi = (e, t) => {
  const n = gi(e), s = gi(t);
  if (!n || !s)
    return rn(e, t);
  const i = { ...n };
  return (o) => (i.red = Cn(n.red, s.red, o), i.green = Cn(n.green, s.green, o), i.blue = Cn(n.blue, s.blue, o), i.alpha = X(n.alpha, s.alpha, o), tt.transform(i));
}, pc = (e, t) => (n) => t(e(n)), $t = (...e) => e.reduce(pc), Hn = /* @__PURE__ */ new Set(["none", "hidden"]);
function gc(e, t) {
  return Hn.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
function yc(e, t) {
  return (n) => X(e, t, n);
}
function Ls(e) {
  return typeof e == "number" ? yc : typeof e == "string" ? gs(e) ? rn : de.test(e) ? yi : bc : Array.isArray(e) ? vo : typeof e == "object" ? de.test(e) ? yi : vc : rn;
}
function vo(e, t) {
  const n = [...e], s = n.length, i = e.map((o, r) => Ls(o)(o, t[r]));
  return (o) => {
    for (let r = 0; r < s; r++)
      n[r] = i[r](o);
    return n;
  };
}
function vc(e, t) {
  const n = { ...e, ...t }, s = {};
  for (const i in n)
    e[i] !== void 0 && t[i] !== void 0 && (s[i] = Ls(e[i])(e[i], t[i]));
  return (i) => {
    for (const o in s)
      n[o] = s[o](i);
    return n;
  };
}
function xc(e, t) {
  var n;
  const s = [], i = { color: 0, var: 0, number: 0 };
  for (let o = 0; o < t.values.length; o++) {
    const r = t.types[o], a = e.indexes[r][i[r]], l = (n = e.values[a]) !== null && n !== void 0 ? n : 0;
    s[o] = l, i[r]++;
  }
  return s;
}
const bc = (e, t) => {
  const n = ze.createTransformer(t), s = _t(e), i = _t(t);
  return s.indexes.var.length === i.indexes.var.length && s.indexes.color.length === i.indexes.color.length && s.indexes.number.length >= i.indexes.number.length ? Hn.has(e) && !i.values.length || Hn.has(t) && !s.values.length ? gc(e, t) : $t(vo(xc(s, i), i.values), n) : (vt(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`), rn(e, t));
};
function xo(e, t, n) {
  return typeof e == "number" && typeof t == "number" && typeof n == "number" ? X(e, t, n) : Ls(e)(e, t);
}
const wc = 5;
function bo(e, t, n) {
  const s = Math.max(t - wc, 0);
  return zr(n - e(s), t - s);
}
const q = {
  // Default spring physics
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  // Default duration/bounce-based options
  duration: 800,
  // in ms
  bounce: 0.3,
  visualDuration: 0.3,
  // in seconds
  // Rest thresholds
  restSpeed: {
    granular: 0.01,
    default: 2
  },
  restDelta: {
    granular: 5e-3,
    default: 0.5
  },
  // Limits
  minDuration: 0.01,
  // in seconds
  maxDuration: 10,
  // in seconds
  minDamping: 0.05,
  maxDamping: 1
}, Dn = 1e-3;
function Tc({ duration: e = q.duration, bounce: t = q.bounce, velocity: n = q.velocity, mass: s = q.mass }) {
  let i, o;
  vt(e <= /* @__PURE__ */ je(q.maxDuration), "Spring duration must be 10 seconds or less");
  let r = 1 - t;
  r = Fe(q.minDamping, q.maxDamping, r), e = Fe(q.minDuration, q.maxDuration, /* @__PURE__ */ Oe(e)), r < 1 ? (i = (c) => {
    const u = c * r, f = u * e, h = u - n, m = qn(c, r), y = Math.exp(-f);
    return Dn - h / m * y;
  }, o = (c) => {
    const f = c * r * e, h = f * n + n, m = Math.pow(r, 2) * Math.pow(c, 2) * e, y = Math.exp(-f), x = qn(Math.pow(c, 2), r);
    return (-i(c) + Dn > 0 ? -1 : 1) * ((h - m) * y) / x;
  }) : (i = (c) => {
    const u = Math.exp(-c * e), f = (c - n) * e + 1;
    return -Dn + u * f;
  }, o = (c) => {
    const u = Math.exp(-c * e), f = (n - c) * (e * e);
    return u * f;
  });
  const a = 5 / e, l = Sc(i, o, a);
  if (e = /* @__PURE__ */ je(e), isNaN(l))
    return {
      stiffness: q.stiffness,
      damping: q.damping,
      duration: e
    };
  {
    const c = Math.pow(l, 2) * s;
    return {
      stiffness: c,
      damping: r * 2 * Math.sqrt(s * c),
      duration: e
    };
  }
}
const Pc = 12;
function Sc(e, t, n) {
  let s = n;
  for (let i = 1; i < Pc; i++)
    s = s - e(s) / t(s);
  return s;
}
function qn(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const Ac = ["duration", "bounce"], Rc = ["stiffness", "damping", "mass"];
function vi(e, t) {
  return t.some((n) => e[n] !== void 0);
}
function Ec(e) {
  let t = {
    velocity: q.velocity,
    stiffness: q.stiffness,
    damping: q.damping,
    mass: q.mass,
    isResolvedFromDuration: !1,
    ...e
  };
  if (!vi(e, Rc) && vi(e, Ac))
    if (e.visualDuration) {
      const n = e.visualDuration, s = 2 * Math.PI / (n * 1.2), i = s * s, o = 2 * Fe(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
      t = {
        ...t,
        mass: q.mass,
        stiffness: i,
        damping: o
      };
    } else {
      const n = Tc(e);
      t = {
        ...t,
        ...n,
        mass: q.mass
      }, t.isResolvedFromDuration = !0;
    }
  return t;
}
function wo(e = q.visualDuration, t = q.bounce) {
  const n = typeof e != "object" ? {
    visualDuration: e,
    keyframes: [0, 1],
    bounce: t
  } : e;
  let { restSpeed: s, restDelta: i } = n;
  const o = n.keyframes[0], r = n.keyframes[n.keyframes.length - 1], a = { done: !1, value: o }, { stiffness: l, damping: c, mass: u, duration: f, velocity: h, isResolvedFromDuration: m } = Ec({
    ...n,
    velocity: -/* @__PURE__ */ Oe(n.velocity || 0)
  }), y = h || 0, x = c / (2 * Math.sqrt(l * u)), T = r - o, v = /* @__PURE__ */ Oe(Math.sqrt(l / u)), w = Math.abs(T) < 5;
  s || (s = w ? q.restSpeed.granular : q.restSpeed.default), i || (i = w ? q.restDelta.granular : q.restDelta.default);
  let S;
  if (x < 1) {
    const b = qn(v, x);
    S = (C) => {
      const I = Math.exp(-x * v * C);
      return r - I * ((y + x * v * T) / b * Math.sin(b * C) + T * Math.cos(b * C));
    };
  } else if (x === 1)
    S = (b) => r - Math.exp(-v * b) * (T + (y + v * T) * b);
  else {
    const b = v * Math.sqrt(x * x - 1);
    S = (C) => {
      const I = Math.exp(-x * v * C), E = Math.min(b * C, 300);
      return r - I * ((y + x * v * T) * Math.sinh(E) + b * T * Math.cosh(E)) / b;
    };
  }
  const R = {
    calculatedDuration: m && f || null,
    next: (b) => {
      const C = S(b);
      if (m)
        a.done = b >= f;
      else {
        let I = 0;
        x < 1 && (I = b === 0 ? /* @__PURE__ */ je(y) : bo(S, b, C));
        const E = Math.abs(I) <= s, _ = Math.abs(r - C) <= i;
        a.done = E && _;
      }
      return a.value = a.done ? r : C, a;
    },
    toString: () => {
      const b = Math.min(Fr(R), Un), C = _r((I) => R.next(b * I).value, b, 30);
      return b + "ms " + C;
    }
  };
  return R;
}
function xi({ keyframes: e, velocity: t = 0, power: n = 0.8, timeConstant: s = 325, bounceDamping: i = 10, bounceStiffness: o = 500, modifyTarget: r, min: a, max: l, restDelta: c = 0.5, restSpeed: u }) {
  const f = e[0], h = {
    done: !1,
    value: f
  }, m = (E) => a !== void 0 && E < a || l !== void 0 && E > l, y = (E) => a === void 0 ? l : l === void 0 || Math.abs(a - E) < Math.abs(l - E) ? a : l;
  let x = n * t;
  const T = f + x, v = r === void 0 ? T : r(T);
  v !== T && (x = v - f);
  const w = (E) => -x * Math.exp(-E / s), S = (E) => v + w(E), R = (E) => {
    const _ = w(E), Z = S(E);
    h.done = Math.abs(_) <= c, h.value = h.done ? v : Z;
  };
  let b, C;
  const I = (E) => {
    m(h.value) && (b = E, C = wo({
      keyframes: [h.value, y(h.value)],
      velocity: bo(S, E, h.value),
      // TODO: This should be passing * 1000
      damping: i,
      stiffness: o,
      restDelta: c,
      restSpeed: u
    }));
  };
  return I(0), {
    calculatedDuration: null,
    next: (E) => {
      let _ = !1;
      return !C && b === void 0 && (_ = !0, R(E), I(E)), b !== void 0 && E >= b ? C.next(E - b) : (!_ && R(E), h);
    }
  };
}
const Cc = /* @__PURE__ */ Gt(0.42, 0, 1, 1), Dc = /* @__PURE__ */ Gt(0, 0, 0.58, 1), To = /* @__PURE__ */ Gt(0.42, 0, 0.58, 1), Vc = (e) => Array.isArray(e) && typeof e[0] != "number", bi = {
  linear: xe,
  easeIn: Cc,
  easeInOut: To,
  easeOut: Dc,
  circIn: Ms,
  circInOut: to,
  circOut: eo,
  backIn: Vs,
  backInOut: Jr,
  backOut: Zr,
  anticipate: Qr
}, wi = (e) => {
  if (As(e)) {
    We(e.length === 4, "Cubic bezier arrays must contain four numerical values.");
    const [t, n, s, i] = e;
    return Gt(t, n, s, i);
  } else if (typeof e == "string")
    return We(bi[e] !== void 0, `Invalid easing type '${e}'`), bi[e];
  return e;
};
function Mc(e, t, n) {
  const s = [], i = n || xo, o = e.length - 1;
  for (let r = 0; r < o; r++) {
    let a = i(e[r], e[r + 1]);
    if (t) {
      const l = Array.isArray(t) ? t[r] || xe : t;
      a = $t(l, a);
    }
    s.push(a);
  }
  return s;
}
function jc(e, t, { clamp: n = !0, ease: s, mixer: i } = {}) {
  const o = e.length;
  if (We(o === t.length, "Both input and output ranges must be the same length"), o === 1)
    return () => t[0];
  if (o === 2 && t[0] === t[1])
    return () => t[1];
  const r = e[0] === e[1];
  e[0] > e[o - 1] && (e = [...e].reverse(), t = [...t].reverse());
  const a = Mc(t, s, i), l = a.length, c = (u) => {
    if (r && u < e[0])
      return t[0];
    let f = 0;
    if (l > 1)
      for (; f < e.length - 2 && !(u < e[f + 1]); f++)
        ;
    const h = /* @__PURE__ */ mt(e[f], e[f + 1], u);
    return a[f](h);
  };
  return n ? (u) => c(Fe(e[0], e[o - 1], u)) : c;
}
function kc(e, t) {
  const n = e[e.length - 1];
  for (let s = 1; s <= t; s++) {
    const i = /* @__PURE__ */ mt(0, t, s);
    e.push(X(n, 1, i));
  }
}
function Ic(e) {
  const t = [0];
  return kc(t, e.length - 1), t;
}
function Nc(e, t) {
  return e.map((n) => n * t);
}
function Lc(e, t) {
  return e.map(() => t || To).splice(0, e.length - 1);
}
function on({ duration: e = 300, keyframes: t, times: n, ease: s = "easeInOut" }) {
  const i = Vc(s) ? s.map(wi) : wi(s), o = {
    done: !1,
    value: t[0]
  }, r = Nc(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === t.length ? n : Ic(t),
    e
  ), a = jc(r, t, {
    ease: Array.isArray(i) ? i : Lc(t, i)
  });
  return {
    calculatedDuration: e,
    next: (l) => (o.value = a(l), o.done = l >= e, o)
  };
}
const Oc = (e) => {
  const t = ({ timestamp: n }) => e(n);
  return {
    start: () => Y.update(t, !0),
    stop: () => Ke(t),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => ae.isProcessing ? ae.timestamp : Ie.now()
  };
}, Fc = {
  decay: xi,
  inertia: xi,
  tween: on,
  keyframes: on,
  spring: wo
}, _c = (e) => e / 100;
class Os extends yo {
  constructor(t) {
    super(t), this.holdTime = null, this.cancelTime = null, this.currentTime = 0, this.playbackSpeed = 1, this.pendingPlayState = "running", this.startTime = null, this.state = "idle", this.stop = () => {
      if (this.resolver.cancel(), this.isStopped = !0, this.state === "idle")
        return;
      this.teardown();
      const { onStop: l } = this.options;
      l && l();
    };
    const { name: n, motionValue: s, element: i, keyframes: o } = this.options, r = (i == null ? void 0 : i.KeyframeResolver) || Ns, a = (l, c) => this.onKeyframesResolved(l, c);
    this.resolver = new r(o, a, n, s, i), this.resolver.scheduleResolve();
  }
  flatten() {
    super.flatten(), this._resolved && Object.assign(this._resolved, this.initPlayback(this._resolved.keyframes));
  }
  initPlayback(t) {
    const { type: n = "keyframes", repeat: s = 0, repeatDelay: i = 0, repeatType: o, velocity: r = 0 } = this.options, a = Ss(n) ? n : Fc[n] || on;
    let l, c;
    a !== on && typeof t[0] != "number" && (process.env.NODE_ENV !== "production" && We(t.length === 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${t}`), l = $t(_c, xo(t[0], t[1])), t = [0, 100]);
    const u = a({ ...this.options, keyframes: t });
    o === "mirror" && (c = a({
      ...this.options,
      keyframes: [...t].reverse(),
      velocity: -r
    })), u.calculatedDuration === null && (u.calculatedDuration = Fr(u));
    const { calculatedDuration: f } = u, h = f + i, m = h * (s + 1) - i;
    return {
      generator: u,
      mirroredGenerator: c,
      mapPercentToKeyframes: l,
      calculatedDuration: f,
      resolvedDuration: h,
      totalDuration: m
    };
  }
  onPostResolved() {
    const { autoplay: t = !0 } = this.options;
    this.play(), this.pendingPlayState === "paused" || !t ? this.pause() : this.state = this.pendingPlayState;
  }
  tick(t, n = !1) {
    const { resolved: s } = this;
    if (!s) {
      const { keyframes: E } = this.options;
      return { done: !0, value: E[E.length - 1] };
    }
    const { finalKeyframe: i, generator: o, mirroredGenerator: r, mapPercentToKeyframes: a, keyframes: l, calculatedDuration: c, totalDuration: u, resolvedDuration: f } = s;
    if (this.startTime === null)
      return o.next(0);
    const { delay: h, repeat: m, repeatType: y, repeatDelay: x, onUpdate: T } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - u / this.speed, this.startTime)), n ? this.currentTime = t : this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = Math.round(t - this.startTime) * this.speed;
    const v = this.currentTime - h * (this.speed >= 0 ? 1 : -1), w = this.speed >= 0 ? v < 0 : v > u;
    this.currentTime = Math.max(v, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = u);
    let S = this.currentTime, R = o;
    if (m) {
      const E = Math.min(this.currentTime, u) / f;
      let _ = Math.floor(E), Z = E % 1;
      !Z && E >= 1 && (Z = 1), Z === 1 && _--, _ = Math.min(_, m + 1), !!(_ % 2) && (y === "reverse" ? (Z = 1 - Z, x && (Z -= x / f)) : y === "mirror" && (R = r)), S = Fe(0, 1, Z) * f;
    }
    const b = w ? { done: !1, value: l[0] } : R.next(S);
    a && (b.value = a(b.value));
    let { done: C } = b;
    !w && c !== null && (C = this.speed >= 0 ? this.currentTime >= u : this.currentTime <= 0);
    const I = this.holdTime === null && (this.state === "finished" || this.state === "running" && C);
    return I && i !== void 0 && (b.value = pn(l, this.options, i)), T && T(b.value), I && this.finish(), b;
  }
  get duration() {
    const { resolved: t } = this;
    return t ? /* @__PURE__ */ Oe(t.calculatedDuration) : 0;
  }
  get time() {
    return /* @__PURE__ */ Oe(this.currentTime);
  }
  set time(t) {
    t = /* @__PURE__ */ je(t), this.currentTime = t, this.holdTime !== null || this.speed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.speed);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    const n = this.playbackSpeed !== t;
    this.playbackSpeed = t, n && (this.time = /* @__PURE__ */ Oe(this.currentTime));
  }
  play() {
    if (this.resolver.isScheduled || this.resolver.resume(), !this._resolved) {
      this.pendingPlayState = "running";
      return;
    }
    if (this.isStopped)
      return;
    const { driver: t = Oc, onPlay: n, startTime: s } = this.options;
    this.driver || (this.driver = t((o) => this.tick(o))), n && n();
    const i = this.driver.now();
    this.holdTime !== null ? this.startTime = i - this.holdTime : this.startTime ? this.state === "finished" && (this.startTime = i) : this.startTime = s ?? this.calcStartTime(), this.state === "finished" && this.updateFinishedPromise(), this.cancelTime = this.startTime, this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    var t;
    if (!this._resolved) {
      this.pendingPlayState = "paused";
      return;
    }
    this.state = "paused", this.holdTime = (t = this.currentTime) !== null && t !== void 0 ? t : 0;
  }
  complete() {
    this.state !== "running" && this.play(), this.pendingPlayState = this.state = "finished", this.holdTime = null;
  }
  finish() {
    this.teardown(), this.state = "finished";
    const { onComplete: t } = this.options;
    t && t();
  }
  cancel() {
    this.cancelTime !== null && this.tick(this.cancelTime), this.teardown(), this.updateFinishedPromise();
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.resolveFinishedPromise(), this.updateFinishedPromise(), this.startTime = this.cancelTime = null, this.resolver.cancel();
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(t) {
    return this.startTime = 0, this.tick(t, !0);
  }
}
const Bc = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
  // TODO: Can be accelerated but currently disabled until https://issues.chromium.org/issues/41491098 is resolved
  // or until we implement support for linear() easing.
  // "background-color"
]);
function Uc(e, t, n, { delay: s = 0, duration: i = 300, repeat: o = 0, repeatType: r = "loop", ease: a = "easeInOut", times: l } = {}) {
  const c = { [t]: n };
  l && (c.offset = l);
  const u = Ur(a, i);
  return Array.isArray(u) && (c.easing = u), e.animate(c, {
    delay: s,
    duration: i,
    easing: Array.isArray(u) ? "linear" : u,
    fill: "both",
    iterations: o + 1,
    direction: r === "reverse" ? "alternate" : "normal"
  });
}
const Gc = /* @__PURE__ */ cs(() => Object.hasOwnProperty.call(Element.prototype, "animate")), an = 10, $c = 2e4;
function Wc(e) {
  return Ss(e.type) || e.type === "spring" || !Br(e.ease);
}
function Kc(e, t) {
  const n = new Os({
    ...t,
    keyframes: e,
    repeat: 0,
    delay: 0,
    isGenerator: !0
  });
  let s = { done: !1, value: e[0] };
  const i = [];
  let o = 0;
  for (; !s.done && o < $c; )
    s = n.sample(o), i.push(s.value), o += an;
  return {
    times: void 0,
    keyframes: i,
    duration: o - an,
    ease: "linear"
  };
}
const Po = {
  anticipate: Qr,
  backInOut: Jr,
  circInOut: to
};
function zc(e) {
  return e in Po;
}
class Ti extends yo {
  constructor(t) {
    super(t);
    const { name: n, motionValue: s, element: i, keyframes: o } = this.options;
    this.resolver = new go(o, (r, a) => this.onKeyframesResolved(r, a), n, s, i), this.resolver.scheduleResolve();
  }
  initPlayback(t, n) {
    let { duration: s = 300, times: i, ease: o, type: r, motionValue: a, name: l, startTime: c } = this.options;
    if (!a.owner || !a.owner.current)
      return !1;
    if (typeof o == "string" && sn() && zc(o) && (o = Po[o]), Wc(this.options)) {
      const { onComplete: f, onUpdate: h, motionValue: m, element: y, ...x } = this.options, T = Kc(t, x);
      t = T.keyframes, t.length === 1 && (t[1] = t[0]), s = T.duration, i = T.times, o = T.ease, r = "keyframes";
    }
    const u = Uc(a.owner.current, l, t, { ...this.options, duration: s, times: i, ease: o });
    return u.startTime = c ?? this.calcStartTime(), this.pendingTimeline ? (ri(u, this.pendingTimeline), this.pendingTimeline = void 0) : u.onfinish = () => {
      const { onComplete: f } = this.options;
      a.set(pn(t, this.options, n)), f && f(), this.cancel(), this.resolveFinishedPromise();
    }, {
      animation: u,
      duration: s,
      times: i,
      type: r,
      ease: o,
      keyframes: t
    };
  }
  get duration() {
    const { resolved: t } = this;
    if (!t)
      return 0;
    const { duration: n } = t;
    return /* @__PURE__ */ Oe(n);
  }
  get time() {
    const { resolved: t } = this;
    if (!t)
      return 0;
    const { animation: n } = t;
    return /* @__PURE__ */ Oe(n.currentTime || 0);
  }
  set time(t) {
    const { resolved: n } = this;
    if (!n)
      return;
    const { animation: s } = n;
    s.currentTime = /* @__PURE__ */ je(t);
  }
  get speed() {
    const { resolved: t } = this;
    if (!t)
      return 1;
    const { animation: n } = t;
    return n.playbackRate;
  }
  set speed(t) {
    const { resolved: n } = this;
    if (!n)
      return;
    const { animation: s } = n;
    s.playbackRate = t;
  }
  get state() {
    const { resolved: t } = this;
    if (!t)
      return "idle";
    const { animation: n } = t;
    return n.playState;
  }
  get startTime() {
    const { resolved: t } = this;
    if (!t)
      return null;
    const { animation: n } = t;
    return n.startTime;
  }
  /**
   * Replace the default DocumentTimeline with another AnimationTimeline.
   * Currently used for scroll animations.
   */
  attachTimeline(t) {
    if (!this._resolved)
      this.pendingTimeline = t;
    else {
      const { resolved: n } = this;
      if (!n)
        return xe;
      const { animation: s } = n;
      ri(s, t);
    }
    return xe;
  }
  play() {
    if (this.isStopped)
      return;
    const { resolved: t } = this;
    if (!t)
      return;
    const { animation: n } = t;
    n.playState === "finished" && this.updateFinishedPromise(), n.play();
  }
  pause() {
    const { resolved: t } = this;
    if (!t)
      return;
    const { animation: n } = t;
    n.pause();
  }
  stop() {
    if (this.resolver.cancel(), this.isStopped = !0, this.state === "idle")
      return;
    this.resolveFinishedPromise(), this.updateFinishedPromise();
    const { resolved: t } = this;
    if (!t)
      return;
    const { animation: n, keyframes: s, duration: i, type: o, ease: r, times: a } = t;
    if (n.playState === "idle" || n.playState === "finished")
      return;
    if (this.time) {
      const { motionValue: c, onUpdate: u, onComplete: f, element: h, ...m } = this.options, y = new Os({
        ...m,
        keyframes: s,
        duration: i,
        type: o,
        ease: r,
        times: a,
        isGenerator: !0
      }), x = /* @__PURE__ */ je(this.time);
      c.setWithVelocity(y.sample(x - an).value, y.sample(x).value, an);
    }
    const { onStop: l } = this.options;
    l && l(), this.cancel();
  }
  complete() {
    const { resolved: t } = this;
    t && t.animation.finish();
  }
  cancel() {
    const { resolved: t } = this;
    t && t.animation.cancel();
  }
  static supports(t) {
    const { motionValue: n, name: s, repeatDelay: i, repeatType: o, damping: r, type: a } = t;
    if (!n || !n.owner || !(n.owner.current instanceof HTMLElement))
      return !1;
    const { onUpdate: l, transformTemplate: c } = n.owner.getProps();
    return Gc() && s && Bc.has(s) && /**
     * If we're outputting values to onUpdate then we can't use WAAPI as there's
     * no way to read the value from WAAPI every frame.
     */
    !l && !c && !i && o !== "mirror" && r !== 0 && a !== "inertia";
  }
}
const Yc = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, Hc = (e) => ({
  type: "spring",
  stiffness: 550,
  damping: e === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), qc = {
  type: "keyframes",
  duration: 0.8
}, Xc = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, Zc = (e, { keyframes: t }) => t.length > 2 ? qc : it.has(e) ? e.startsWith("scale") ? Hc(t[1]) : Yc : Xc;
function Jc({ when: e, delay: t, delayChildren: n, staggerChildren: s, staggerDirection: i, repeat: o, repeatType: r, repeatDelay: a, from: l, elapsed: c, ...u }) {
  return !!Object.keys(u).length;
}
const Fs = (e, t, n, s = {}, i, o) => (r) => {
  const a = Ps(s, e) || {}, l = a.delay || s.delay || 0;
  let { elapsed: c = 0 } = s;
  c = c - /* @__PURE__ */ je(l);
  let u = {
    keyframes: Array.isArray(n) ? n : [null, n],
    ease: "easeOut",
    velocity: t.getVelocity(),
    ...a,
    delay: -c,
    onUpdate: (h) => {
      t.set(h), a.onUpdate && a.onUpdate(h);
    },
    onComplete: () => {
      r(), a.onComplete && a.onComplete();
    },
    name: e,
    motionValue: t,
    element: o ? void 0 : i
  };
  Jc(a) || (u = {
    ...u,
    ...Zc(e, u)
  }), u.duration && (u.duration = /* @__PURE__ */ je(u.duration)), u.repeatDelay && (u.repeatDelay = /* @__PURE__ */ je(u.repeatDelay)), u.from !== void 0 && (u.keyframes[0] = u.from);
  let f = !1;
  if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (u.duration = 0, u.delay === 0 && (f = !0)), f && !o && t.get() !== void 0) {
    const h = pn(u.keyframes, a);
    if (h !== void 0)
      return Y.update(() => {
        u.onUpdate(h), u.onComplete();
      }), new yl([]);
  }
  return !o && Ti.supports(u) ? new Ti(u) : new Os(u);
};
function Qc({ protectedKeys: e, needsAnimating: t }, n) {
  const s = e.hasOwnProperty(n) && t[n] !== !0;
  return t[n] = !1, s;
}
function So(e, t, { delay: n = 0, transitionOverride: s, type: i } = {}) {
  var o;
  let { transition: r = e.getDefaultTransition(), transitionEnd: a, ...l } = t;
  s && (r = s);
  const c = [], u = i && e.animationState && e.animationState.getState()[i];
  for (const f in l) {
    const h = e.getValue(f, (o = e.latestValues[f]) !== null && o !== void 0 ? o : null), m = l[f];
    if (m === void 0 || u && Qc(u, f))
      continue;
    const y = {
      delay: n,
      ...Ps(r || {}, f)
    };
    let x = !1;
    if (window.MotionHandoffAnimation) {
      const v = Yr(e);
      if (v) {
        const w = window.MotionHandoffAnimation(v, f, Y);
        w !== null && (y.startTime = w, x = !0);
      }
    }
    $n(e, f), h.start(Fs(f, h, m, e.shouldReduceMotion && Kr.has(f) ? { type: !1 } : y, e, x));
    const T = h.animation;
    T && c.push(T);
  }
  return a && Promise.all(c).then(() => {
    Y.update(() => {
      a && Ml(e, a);
    });
  }), c;
}
function Xn(e, t, n = {}) {
  var s;
  const i = mn(e, t, n.type === "exit" ? (s = e.presenceContext) === null || s === void 0 ? void 0 : s.custom : void 0);
  let { transition: o = e.getDefaultTransition() || {} } = i || {};
  n.transitionOverride && (o = n.transitionOverride);
  const r = i ? () => Promise.all(So(e, i, n)) : () => Promise.resolve(), a = e.variantChildren && e.variantChildren.size ? (c = 0) => {
    const { delayChildren: u = 0, staggerChildren: f, staggerDirection: h } = o;
    return eu(e, t, u + c, f, h, n);
  } : () => Promise.resolve(), { when: l } = o;
  if (l) {
    const [c, u] = l === "beforeChildren" ? [r, a] : [a, r];
    return c().then(() => u());
  } else
    return Promise.all([r(), a(n.delay)]);
}
function eu(e, t, n = 0, s = 0, i = 1, o) {
  const r = [], a = (e.variantChildren.size - 1) * s, l = i === 1 ? (c = 0) => c * s : (c = 0) => a - c * s;
  return Array.from(e.variantChildren).sort(tu).forEach((c, u) => {
    c.notify("AnimationStart", t), r.push(Xn(c, t, {
      ...o,
      delay: n + l(u)
    }).then(() => c.notify("AnimationComplete", t)));
  }), Promise.all(r);
}
function tu(e, t) {
  return e.sortNodePosition(t);
}
function nu(e, t, n = {}) {
  e.notify("AnimationStart", t);
  let s;
  if (Array.isArray(t)) {
    const i = t.map((o) => Xn(e, o, n));
    s = Promise.all(i);
  } else if (typeof t == "string")
    s = Xn(e, t, n);
  else {
    const i = typeof t == "function" ? mn(e, t, n.custom) : t;
    s = Promise.all(So(e, i, n));
  }
  return s.then(() => {
    e.notify("AnimationComplete", t);
  });
}
const su = ds.length;
function Ao(e) {
  if (!e)
    return;
  if (!e.isControllingVariants) {
    const n = e.parent ? Ao(e.parent) || {} : {};
    return e.props.initial !== void 0 && (n.initial = e.props.initial), n;
  }
  const t = {};
  for (let n = 0; n < su; n++) {
    const s = ds[n], i = e.props[s];
    (Lt(i) || i === !1) && (t[s] = i);
  }
  return t;
}
const iu = [...us].reverse(), ru = us.length;
function ou(e) {
  return (t) => Promise.all(t.map(({ animation: n, options: s }) => nu(e, n, s)));
}
function au(e) {
  let t = ou(e), n = Pi(), s = !0;
  const i = (l) => (c, u) => {
    var f;
    const h = mn(e, u, l === "exit" ? (f = e.presenceContext) === null || f === void 0 ? void 0 : f.custom : void 0);
    if (h) {
      const { transition: m, transitionEnd: y, ...x } = h;
      c = { ...c, ...x, ...y };
    }
    return c;
  };
  function o(l) {
    t = l(e);
  }
  function r(l) {
    const { props: c } = e, u = Ao(e.parent) || {}, f = [], h = /* @__PURE__ */ new Set();
    let m = {}, y = 1 / 0;
    for (let T = 0; T < ru; T++) {
      const v = iu[T], w = n[v], S = c[v] !== void 0 ? c[v] : u[v], R = Lt(S), b = v === l ? w.isActive : null;
      b === !1 && (y = T);
      let C = S === u[v] && S !== c[v] && R;
      if (C && s && e.manuallyAnimateOnMount && (C = !1), w.protectedKeys = { ...m }, // If it isn't active and hasn't *just* been set as inactive
      !w.isActive && b === null || // If we didn't and don't have any defined prop for this animation type
      !S && !w.prevProp || // Or if the prop doesn't define an animation
      fn(S) || typeof S == "boolean")
        continue;
      const I = lu(w.prevProp, S);
      let E = I || // If we're making this variant active, we want to always make it active
      v === l && w.isActive && !C && R || // If we removed a higher-priority variant (i is in reverse order)
      T > y && R, _ = !1;
      const Z = Array.isArray(S) ? S : [S];
      let te = Z.reduce(i(v), {});
      b === !1 && (te = {});
      const { prevResolvedValues: be = {} } = w, le = {
        ...be,
        ...te
      }, ge = (B) => {
        E = !0, h.has(B) && (_ = !0, h.delete(B)), w.needsAnimating[B] = !0;
        const oe = e.getValue(B);
        oe && (oe.liveStyle = !1);
      };
      for (const B in le) {
        const oe = te[B], we = be[B];
        if (m.hasOwnProperty(B))
          continue;
        let K = !1;
        Bn(oe) && Bn(we) ? K = !Or(oe, we) : K = oe !== we, K ? oe != null ? ge(B) : h.add(B) : oe !== void 0 && h.has(B) ? ge(B) : w.protectedKeys[B] = !0;
      }
      w.prevProp = S, w.prevResolvedValues = te, w.isActive && (m = { ...m, ...te }), s && e.blockInitialAnimation && (E = !1), E && (!(C && I) || _) && f.push(...Z.map((B) => ({
        animation: B,
        options: { type: v }
      })));
    }
    if (h.size) {
      const T = {};
      h.forEach((v) => {
        const w = e.getBaseTarget(v), S = e.getValue(v);
        S && (S.liveStyle = !0), T[v] = w ?? null;
      }), f.push({ animation: T });
    }
    let x = !!f.length;
    return s && (c.initial === !1 || c.initial === c.animate) && !e.manuallyAnimateOnMount && (x = !1), s = !1, x ? t(f) : Promise.resolve();
  }
  function a(l, c) {
    var u;
    if (n[l].isActive === c)
      return Promise.resolve();
    (u = e.variantChildren) === null || u === void 0 || u.forEach((h) => {
      var m;
      return (m = h.animationState) === null || m === void 0 ? void 0 : m.setActive(l, c);
    }), n[l].isActive = c;
    const f = r(l);
    for (const h in n)
      n[h].protectedKeys = {};
    return f;
  }
  return {
    animateChanges: r,
    setActive: a,
    setAnimateFunction: o,
    getState: () => n,
    reset: () => {
      n = Pi(), s = !0;
    }
  };
}
function lu(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !Or(t, e) : !1;
}
function Je(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Pi() {
  return {
    animate: Je(!0),
    whileInView: Je(),
    whileHover: Je(),
    whileTap: Je(),
    whileDrag: Je(),
    whileFocus: Je(),
    exit: Je()
  };
}
class Ye {
  constructor(t) {
    this.isMounted = !1, this.node = t;
  }
  update() {
  }
}
class cu extends Ye {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(t) {
    super(t), t.animationState || (t.animationState = au(t));
  }
  updateAnimationControlsSubscription() {
    const { animate: t } = this.node.getProps();
    fn(t) && (this.unmountControls = t.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: t } = this.node.getProps(), { animate: n } = this.node.prevProps || {};
    t !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var t;
    this.node.animationState.reset(), (t = this.unmountControls) === null || t === void 0 || t.call(this);
  }
}
let uu = 0;
class du extends Ye {
  constructor() {
    super(...arguments), this.id = uu++;
  }
  update() {
    if (!this.node.presenceContext)
      return;
    const { isPresent: t, onExitComplete: n } = this.node.presenceContext, { isPresent: s } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || t === s)
      return;
    const i = this.node.animationState.setActive("exit", !t);
    n && !t && i.then(() => n(this.id));
  }
  mount() {
    const { register: t } = this.node.presenceContext || {};
    t && (this.unmount = t(this.id));
  }
  unmount() {
  }
}
const fu = {
  animation: {
    Feature: cu
  },
  exit: {
    Feature: du
  }
};
function Bt(e, t, n, s = { passive: !0 }) {
  return e.addEventListener(t, n, s), () => e.removeEventListener(t, n);
}
function Wt(e) {
  return {
    point: {
      x: e.pageX,
      y: e.pageY
    }
  };
}
const hu = (e) => (t) => Rs(t) && e(t, Wt(t));
function jt(e, t, n, s) {
  return Bt(e, t, hu(n), s);
}
const Si = (e, t) => Math.abs(e - t);
function mu(e, t) {
  const n = Si(e.x, t.x), s = Si(e.y, t.y);
  return Math.sqrt(n ** 2 + s ** 2);
}
class Ro {
  constructor(t, n, { transformPagePoint: s, contextWindow: i, dragSnapToOrigin: o = !1 } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const f = Mn(this.lastMoveEventInfo, this.history), h = this.startEvent !== null, m = mu(f.offset, { x: 0, y: 0 }) >= 3;
      if (!h && !m)
        return;
      const { point: y } = f, { timestamp: x } = ae;
      this.history.push({ ...y, timestamp: x });
      const { onStart: T, onMove: v } = this.handlers;
      h || (T && T(this.lastMoveEvent, f), this.startEvent = this.lastMoveEvent), v && v(this.lastMoveEvent, f);
    }, this.handlePointerMove = (f, h) => {
      this.lastMoveEvent = f, this.lastMoveEventInfo = Vn(h, this.transformPagePoint), Y.update(this.updatePoint, !0);
    }, this.handlePointerUp = (f, h) => {
      this.end();
      const { onEnd: m, onSessionEnd: y, resumeAnimation: x } = this.handlers;
      if (this.dragSnapToOrigin && x && x(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const T = Mn(f.type === "pointercancel" ? this.lastMoveEventInfo : Vn(h, this.transformPagePoint), this.history);
      this.startEvent && m && m(f, T), y && y(f, T);
    }, !Rs(t))
      return;
    this.dragSnapToOrigin = o, this.handlers = n, this.transformPagePoint = s, this.contextWindow = i || window;
    const r = Wt(t), a = Vn(r, this.transformPagePoint), { point: l } = a, { timestamp: c } = ae;
    this.history = [{ ...l, timestamp: c }];
    const { onSessionStart: u } = n;
    u && u(t, Mn(a, this.history)), this.removeListeners = $t(jt(this.contextWindow, "pointermove", this.handlePointerMove), jt(this.contextWindow, "pointerup", this.handlePointerUp), jt(this.contextWindow, "pointercancel", this.handlePointerUp));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    this.removeListeners && this.removeListeners(), Ke(this.updatePoint);
  }
}
function Vn(e, t) {
  return t ? { point: t(e.point) } : e;
}
function Ai(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function Mn({ point: e }, t) {
  return {
    point: e,
    delta: Ai(e, Eo(t)),
    offset: Ai(e, pu(t)),
    velocity: gu(t, 0.1)
  };
}
function pu(e) {
  return e[0];
}
function Eo(e) {
  return e[e.length - 1];
}
function gu(e, t) {
  if (e.length < 2)
    return { x: 0, y: 0 };
  let n = e.length - 1, s = null;
  const i = Eo(e);
  for (; n >= 0 && (s = e[n], !(i.timestamp - s.timestamp > /* @__PURE__ */ je(t))); )
    n--;
  if (!s)
    return { x: 0, y: 0 };
  const o = /* @__PURE__ */ Oe(i.timestamp - s.timestamp);
  if (o === 0)
    return { x: 0, y: 0 };
  const r = {
    x: (i.x - s.x) / o,
    y: (i.y - s.y) / o
  };
  return r.x === 1 / 0 && (r.x = 0), r.y === 1 / 0 && (r.y = 0), r;
}
const Co = 1e-4, yu = 1 - Co, vu = 1 + Co, Do = 0.01, xu = 0 - Do, bu = 0 + Do;
function Se(e) {
  return e.max - e.min;
}
function wu(e, t, n) {
  return Math.abs(e - t) <= n;
}
function Ri(e, t, n, s = 0.5) {
  e.origin = s, e.originPoint = X(t.min, t.max, e.origin), e.scale = Se(n) / Se(t), e.translate = X(n.min, n.max, e.origin) - e.originPoint, (e.scale >= yu && e.scale <= vu || isNaN(e.scale)) && (e.scale = 1), (e.translate >= xu && e.translate <= bu || isNaN(e.translate)) && (e.translate = 0);
}
function kt(e, t, n, s) {
  Ri(e.x, t.x, n.x, s ? s.originX : void 0), Ri(e.y, t.y, n.y, s ? s.originY : void 0);
}
function Ei(e, t, n) {
  e.min = n.min + t.min, e.max = e.min + Se(t);
}
function Tu(e, t, n) {
  Ei(e.x, t.x, n.x), Ei(e.y, t.y, n.y);
}
function Ci(e, t, n) {
  e.min = t.min - n.min, e.max = e.min + Se(t);
}
function It(e, t, n) {
  Ci(e.x, t.x, n.x), Ci(e.y, t.y, n.y);
}
function Pu(e, { min: t, max: n }, s) {
  return t !== void 0 && e < t ? e = s ? X(t, e, s.min) : Math.max(e, t) : n !== void 0 && e > n && (e = s ? X(n, e, s.max) : Math.min(e, n)), e;
}
function Di(e, t, n) {
  return {
    min: t !== void 0 ? e.min + t : void 0,
    max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
  };
}
function Su(e, { top: t, left: n, bottom: s, right: i }) {
  return {
    x: Di(e.x, n, i),
    y: Di(e.y, t, s)
  };
}
function Vi(e, t) {
  let n = t.min - e.min, s = t.max - e.max;
  return t.max - t.min < e.max - e.min && ([n, s] = [s, n]), { min: n, max: s };
}
function Au(e, t) {
  return {
    x: Vi(e.x, t.x),
    y: Vi(e.y, t.y)
  };
}
function Ru(e, t) {
  let n = 0.5;
  const s = Se(e), i = Se(t);
  return i > s ? n = /* @__PURE__ */ mt(t.min, t.max - s, e.min) : s > i && (n = /* @__PURE__ */ mt(e.min, e.max - i, t.min)), Fe(0, 1, n);
}
function Eu(e, t) {
  const n = {};
  return t.min !== void 0 && (n.min = t.min - e.min), t.max !== void 0 && (n.max = t.max - e.min), n;
}
const Zn = 0.35;
function Cu(e = Zn) {
  return e === !1 ? e = 0 : e === !0 && (e = Zn), {
    x: Mi(e, "left", "right"),
    y: Mi(e, "top", "bottom")
  };
}
function Mi(e, t, n) {
  return {
    min: ji(e, t),
    max: ji(e, n)
  };
}
function ji(e, t) {
  return typeof e == "number" ? e : e[t] || 0;
}
const ki = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), dt = () => ({
  x: ki(),
  y: ki()
}), Ii = () => ({ min: 0, max: 0 }), Q = () => ({
  x: Ii(),
  y: Ii()
});
function Ee(e) {
  return [e("x"), e("y")];
}
function Vo({ top: e, left: t, right: n, bottom: s }) {
  return {
    x: { min: t, max: n },
    y: { min: e, max: s }
  };
}
function Du({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function Vu(e, t) {
  if (!t)
    return e;
  const n = t({ x: e.left, y: e.top }), s = t({ x: e.right, y: e.bottom });
  return {
    top: n.y,
    left: n.x,
    bottom: s.y,
    right: s.x
  };
}
function jn(e) {
  return e === void 0 || e === 1;
}
function Jn({ scale: e, scaleX: t, scaleY: n }) {
  return !jn(e) || !jn(t) || !jn(n);
}
function Qe(e) {
  return Jn(e) || Mo(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
function Mo(e) {
  return Ni(e.x) || Ni(e.y);
}
function Ni(e) {
  return e && e !== "0%";
}
function ln(e, t, n) {
  const s = e - n, i = t * s;
  return n + i;
}
function Li(e, t, n, s, i) {
  return i !== void 0 && (e = ln(e, i, s)), ln(e, n, s) + t;
}
function Qn(e, t = 0, n = 1, s, i) {
  e.min = Li(e.min, t, n, s, i), e.max = Li(e.max, t, n, s, i);
}
function jo(e, { x: t, y: n }) {
  Qn(e.x, t.translate, t.scale, t.originPoint), Qn(e.y, n.translate, n.scale, n.originPoint);
}
const Oi = 0.999999999999, Fi = 1.0000000000001;
function Mu(e, t, n, s = !1) {
  const i = n.length;
  if (!i)
    return;
  t.x = t.y = 1;
  let o, r;
  for (let a = 0; a < i; a++) {
    o = n[a], r = o.projectionDelta;
    const { visualElement: l } = o.options;
    l && l.props.style && l.props.style.display === "contents" || (s && o.options.layoutScroll && o.scroll && o !== o.root && ht(e, {
      x: -o.scroll.offset.x,
      y: -o.scroll.offset.y
    }), r && (t.x *= r.x.scale, t.y *= r.y.scale, jo(e, r)), s && Qe(o.latestValues) && ht(e, o.latestValues));
  }
  t.x < Fi && t.x > Oi && (t.x = 1), t.y < Fi && t.y > Oi && (t.y = 1);
}
function ft(e, t) {
  e.min = e.min + t, e.max = e.max + t;
}
function _i(e, t, n, s, i = 0.5) {
  const o = X(e.min, e.max, i);
  Qn(e, t, n, o, s);
}
function ht(e, t) {
  _i(e.x, t.x, t.scaleX, t.scale, t.originX), _i(e.y, t.y, t.scaleY, t.scale, t.originY);
}
function ko(e, t) {
  return Vo(Vu(e.getBoundingClientRect(), t));
}
function ju(e, t, n) {
  const s = ko(e, n), { scroll: i } = t;
  return i && (ft(s.x, i.offset.x), ft(s.y, i.offset.y)), s;
}
const Io = ({ current: e }) => e ? e.ownerDocument.defaultView : null, ku = /* @__PURE__ */ new WeakMap();
class Iu {
  constructor(t) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Q(), this.visualElement = t;
  }
  start(t, { snapToCursor: n = !1 } = {}) {
    const { presenceContext: s } = this.visualElement;
    if (s && s.isPresent === !1)
      return;
    const i = (u) => {
      const { dragSnapToOrigin: f } = this.getProps();
      f ? this.pauseAnimation() : this.stopAnimation(), n && this.snapToCursor(Wt(u).point);
    }, o = (u, f) => {
      const { drag: h, dragPropagation: m, onDragStart: y } = this.getProps();
      if (h && !m && (this.openDragLock && this.openDragLock(), this.openDragLock = Rl(h), !this.openDragLock))
        return;
      this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Ee((T) => {
        let v = this.getAxisMotionValue(T).get() || 0;
        if (ke.test(v)) {
          const { projection: w } = this.visualElement;
          if (w && w.layout) {
            const S = w.layout.layoutBox[T];
            S && (v = Se(S) * (parseFloat(v) / 100));
          }
        }
        this.originPoint[T] = v;
      }), y && Y.postRender(() => y(u, f)), $n(this.visualElement, "transform");
      const { animationState: x } = this.visualElement;
      x && x.setActive("whileDrag", !0);
    }, r = (u, f) => {
      const { dragPropagation: h, dragDirectionLock: m, onDirectionLock: y, onDrag: x } = this.getProps();
      if (!h && !this.openDragLock)
        return;
      const { offset: T } = f;
      if (m && this.currentDirection === null) {
        this.currentDirection = Nu(T), this.currentDirection !== null && y && y(this.currentDirection);
        return;
      }
      this.updateAxis("x", f.point, T), this.updateAxis("y", f.point, T), this.visualElement.render(), x && x(u, f);
    }, a = (u, f) => this.stop(u, f), l = () => Ee((u) => {
      var f;
      return this.getAnimationState(u) === "paused" && ((f = this.getAxisMotionValue(u).animation) === null || f === void 0 ? void 0 : f.play());
    }), { dragSnapToOrigin: c } = this.getProps();
    this.panSession = new Ro(t, {
      onSessionStart: i,
      onStart: o,
      onMove: r,
      onSessionEnd: a,
      resumeAnimation: l
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: c,
      contextWindow: Io(this.visualElement)
    });
  }
  stop(t, n) {
    const s = this.isDragging;
    if (this.cancel(), !s)
      return;
    const { velocity: i } = n;
    this.startAnimation(i);
    const { onDragEnd: o } = this.getProps();
    o && Y.postRender(() => o(t, n));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: t, animationState: n } = this.visualElement;
    t && (t.isAnimationBlocked = !1), this.panSession && this.panSession.end(), this.panSession = void 0;
    const { dragPropagation: s } = this.getProps();
    !s && this.openDragLock && (this.openDragLock(), this.openDragLock = null), n && n.setActive("whileDrag", !1);
  }
  updateAxis(t, n, s) {
    const { drag: i } = this.getProps();
    if (!s || !Xt(t, i, this.currentDirection))
      return;
    const o = this.getAxisMotionValue(t);
    let r = this.originPoint[t] + s[t];
    this.constraints && this.constraints[t] && (r = Pu(r, this.constraints[t], this.elastic[t])), o.set(r);
  }
  resolveConstraints() {
    var t;
    const { dragConstraints: n, dragElastic: s } = this.getProps(), i = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (t = this.visualElement.projection) === null || t === void 0 ? void 0 : t.layout, o = this.constraints;
    n && ct(n) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : n && i ? this.constraints = Su(i.layoutBox, n) : this.constraints = !1, this.elastic = Cu(s), o !== this.constraints && i && this.constraints && !this.hasMutatedConstraints && Ee((r) => {
      this.constraints !== !1 && this.getAxisMotionValue(r) && (this.constraints[r] = Eu(i.layoutBox[r], this.constraints[r]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: n } = this.getProps();
    if (!t || !ct(t))
      return !1;
    const s = t.current;
    We(s !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.");
    const { projection: i } = this.visualElement;
    if (!i || !i.layout)
      return !1;
    const o = ju(s, i.root, this.visualElement.getTransformPagePoint());
    let r = Au(i.layout.layoutBox, o);
    if (n) {
      const a = n(Du(r));
      this.hasMutatedConstraints = !!a, a && (r = Vo(a));
    }
    return r;
  }
  startAnimation(t) {
    const { drag: n, dragMomentum: s, dragElastic: i, dragTransition: o, dragSnapToOrigin: r, onDragTransitionEnd: a } = this.getProps(), l = this.constraints || {}, c = Ee((u) => {
      if (!Xt(u, n, this.currentDirection))
        return;
      let f = l && l[u] || {};
      r && (f = { min: 0, max: 0 });
      const h = i ? 200 : 1e6, m = i ? 40 : 1e7, y = {
        type: "inertia",
        velocity: s ? t[u] : 0,
        bounceStiffness: h,
        bounceDamping: m,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...o,
        ...f
      };
      return this.startAxisValueAnimation(u, y);
    });
    return Promise.all(c).then(a);
  }
  startAxisValueAnimation(t, n) {
    const s = this.getAxisMotionValue(t);
    return $n(this.visualElement, t), s.start(Fs(t, s, 0, n, this.visualElement, !1));
  }
  stopAnimation() {
    Ee((t) => this.getAxisMotionValue(t).stop());
  }
  pauseAnimation() {
    Ee((t) => {
      var n;
      return (n = this.getAxisMotionValue(t).animation) === null || n === void 0 ? void 0 : n.pause();
    });
  }
  getAnimationState(t) {
    var n;
    return (n = this.getAxisMotionValue(t).animation) === null || n === void 0 ? void 0 : n.state;
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(t) {
    const n = `_drag${t.toUpperCase()}`, s = this.visualElement.getProps(), i = s[n];
    return i || this.visualElement.getValue(t, (s.initial ? s.initial[t] : void 0) || 0);
  }
  snapToCursor(t) {
    Ee((n) => {
      const { drag: s } = this.getProps();
      if (!Xt(n, s, this.currentDirection))
        return;
      const { projection: i } = this.visualElement, o = this.getAxisMotionValue(n);
      if (i && i.layout) {
        const { min: r, max: a } = i.layout.layoutBox[n];
        o.set(t[n] - X(r, a, 0.5));
      }
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    if (!this.visualElement.current)
      return;
    const { drag: t, dragConstraints: n } = this.getProps(), { projection: s } = this.visualElement;
    if (!ct(n) || !s || !this.constraints)
      return;
    this.stopAnimation();
    const i = { x: 0, y: 0 };
    Ee((r) => {
      const a = this.getAxisMotionValue(r);
      if (a && this.constraints !== !1) {
        const l = a.get();
        i[r] = Ru({ min: l, max: l }, this.constraints[r]);
      }
    });
    const { transformTemplate: o } = this.visualElement.getProps();
    this.visualElement.current.style.transform = o ? o({}, "") : "none", s.root && s.root.updateScroll(), s.updateLayout(), this.resolveConstraints(), Ee((r) => {
      if (!Xt(r, t, null))
        return;
      const a = this.getAxisMotionValue(r), { min: l, max: c } = this.constraints[r];
      a.set(X(l, c, i[r]));
    });
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    ku.set(this.visualElement, this);
    const t = this.visualElement.current, n = jt(t, "pointerdown", (l) => {
      const { drag: c, dragListener: u = !0 } = this.getProps();
      c && u && this.start(l);
    }), s = () => {
      const { dragConstraints: l } = this.getProps();
      ct(l) && l.current && (this.constraints = this.resolveRefConstraints());
    }, { projection: i } = this.visualElement, o = i.addEventListener("measure", s);
    i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), Y.read(s);
    const r = Bt(window, "resize", () => this.scalePositionWithinConstraints()), a = i.addEventListener("didUpdate", ({ delta: l, hasLayoutChanged: c }) => {
      this.isDragging && c && (Ee((u) => {
        const f = this.getAxisMotionValue(u);
        f && (this.originPoint[u] += l[u].translate, f.set(f.get() + l[u].translate));
      }), this.visualElement.render());
    });
    return () => {
      r(), n(), o(), a && a();
    };
  }
  getProps() {
    const t = this.visualElement.getProps(), { drag: n = !1, dragDirectionLock: s = !1, dragPropagation: i = !1, dragConstraints: o = !1, dragElastic: r = Zn, dragMomentum: a = !0 } = t;
    return {
      ...t,
      drag: n,
      dragDirectionLock: s,
      dragPropagation: i,
      dragConstraints: o,
      dragElastic: r,
      dragMomentum: a
    };
  }
}
function Xt(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function Nu(e, t = 10) {
  let n = null;
  return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"), n;
}
class Lu extends Ye {
  constructor(t) {
    super(t), this.removeGroupControls = xe, this.removeListeners = xe, this.controls = new Iu(t);
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || xe;
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners();
  }
}
const Bi = (e) => (t, n) => {
  e && Y.postRender(() => e(t, n));
};
class Ou extends Ye {
  constructor() {
    super(...arguments), this.removePointerDownListener = xe;
  }
  onPointerDown(t) {
    this.session = new Ro(t, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Io(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: t, onPanStart: n, onPan: s, onPanEnd: i } = this.node.getProps();
    return {
      onSessionStart: Bi(t),
      onStart: Bi(n),
      onMove: s,
      onEnd: (o, r) => {
        delete this.session, i && Y.postRender(() => i(o, r));
      }
    };
  }
  mount() {
    this.removePointerDownListener = jt(this.node.current, "pointerdown", (t) => this.onPointerDown(t));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
const en = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
};
function Ui(e, t) {
  return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
const Et = {
  correct: (e, t) => {
    if (!t.target)
      return e;
    if (typeof e == "string")
      if (V.test(e))
        e = parseFloat(e);
      else
        return e;
    const n = Ui(e, t.target.x), s = Ui(e, t.target.y);
    return `${n}% ${s}%`;
  }
}, Fu = {
  correct: (e, { treeScale: t, projectionDelta: n }) => {
    const s = e, i = ze.parse(e);
    if (i.length > 5)
      return s;
    const o = ze.createTransformer(e), r = typeof i[0] != "number" ? 1 : 0, a = n.x.scale * t.x, l = n.y.scale * t.y;
    i[0 + r] /= a, i[1 + r] /= l;
    const c = X(a, l, 0.5);
    return typeof i[2 + r] == "number" && (i[2 + r] /= c), typeof i[3 + r] == "number" && (i[3 + r] /= c), o(i);
  }
};
class _u extends ca {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: t, layoutGroup: n, switchLayoutGroup: s, layoutId: i } = this.props, { projection: o } = t;
    rl(Bu), o && (n.group && n.group.add(o), s && s.register && i && s.register(o), o.root.didUpdate(), o.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), o.setOptions({
      ...o.options,
      onExitComplete: () => this.safeToRemove()
    })), en.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(t) {
    const { layoutDependency: n, visualElement: s, drag: i, isPresent: o } = this.props, r = s.projection;
    return r && (r.isPresent = o, i || t.layoutDependency !== n || n === void 0 ? r.willUpdate() : this.safeToRemove(), t.isPresent !== o && (o ? r.promote() : r.relegate() || Y.postRender(() => {
      const a = r.getStack();
      (!a || !a.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { projection: t } = this.props.visualElement;
    t && (t.root.didUpdate(), hs.postRender(() => {
      !t.currentAnimation && t.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: t, layoutGroup: n, switchLayoutGroup: s } = this.props, { projection: i } = t;
    i && (i.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(i), s && s.deregister && s.deregister(i));
  }
  safeToRemove() {
    const { safeToRemove: t } = this.props;
    t && t();
  }
  render() {
    return null;
  }
}
function No(e) {
  const [t, n] = yr(), s = fe(rs);
  return p.jsx(_u, { ...e, layoutGroup: s, switchLayoutGroup: fe(Sr), isPresent: t, safeToRemove: n });
}
const Bu = {
  borderRadius: {
    ...Et,
    applyTo: [
      "borderTopLeftRadius",
      "borderTopRightRadius",
      "borderBottomLeftRadius",
      "borderBottomRightRadius"
    ]
  },
  borderTopLeftRadius: Et,
  borderTopRightRadius: Et,
  borderBottomLeftRadius: Et,
  borderBottomRightRadius: Et,
  boxShadow: Fu
};
function Uu(e, t, n) {
  const s = he(e) ? e : Ft(e);
  return s.start(Fs("", s, t, n)), s.animation;
}
function Gu(e) {
  return e instanceof SVGElement && e.tagName !== "svg";
}
const $u = (e, t) => e.depth - t.depth;
class Wu {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(t) {
    Es(this.children, t), this.isDirty = !0;
  }
  remove(t) {
    Cs(this.children, t), this.isDirty = !0;
  }
  forEach(t) {
    this.isDirty && this.children.sort($u), this.isDirty = !1, this.children.forEach(t);
  }
}
function Ku(e, t) {
  const n = Ie.now(), s = ({ timestamp: i }) => {
    const o = i - n;
    o >= t && (Ke(s), e(o - t));
  };
  return Y.read(s, !0), () => Ke(s);
}
const Lo = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"], zu = Lo.length, Gi = (e) => typeof e == "string" ? parseFloat(e) : e, $i = (e) => typeof e == "number" || V.test(e);
function Yu(e, t, n, s, i, o) {
  i ? (e.opacity = X(
    0,
    // TODO Reinstate this if only child
    n.opacity !== void 0 ? n.opacity : 1,
    Hu(s)
  ), e.opacityExit = X(t.opacity !== void 0 ? t.opacity : 1, 0, qu(s))) : o && (e.opacity = X(t.opacity !== void 0 ? t.opacity : 1, n.opacity !== void 0 ? n.opacity : 1, s));
  for (let r = 0; r < zu; r++) {
    const a = `border${Lo[r]}Radius`;
    let l = Wi(t, a), c = Wi(n, a);
    if (l === void 0 && c === void 0)
      continue;
    l || (l = 0), c || (c = 0), l === 0 || c === 0 || $i(l) === $i(c) ? (e[a] = Math.max(X(Gi(l), Gi(c), s), 0), (ke.test(c) || ke.test(l)) && (e[a] += "%")) : e[a] = c;
  }
  (t.rotate || n.rotate) && (e.rotate = X(t.rotate || 0, n.rotate || 0, s));
}
function Wi(e, t) {
  return e[t] !== void 0 ? e[t] : e.borderRadius;
}
const Hu = /* @__PURE__ */ Oo(0, 0.5, eo), qu = /* @__PURE__ */ Oo(0.5, 0.95, xe);
function Oo(e, t, n) {
  return (s) => s < e ? 0 : s > t ? 1 : n(/* @__PURE__ */ mt(e, t, s));
}
function Ki(e, t) {
  e.min = t.min, e.max = t.max;
}
function Re(e, t) {
  Ki(e.x, t.x), Ki(e.y, t.y);
}
function zi(e, t) {
  e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin;
}
function Yi(e, t, n, s, i) {
  return e -= t, e = ln(e, 1 / n, s), i !== void 0 && (e = ln(e, 1 / i, s)), e;
}
function Xu(e, t = 0, n = 1, s = 0.5, i, o = e, r = e) {
  if (ke.test(t) && (t = parseFloat(t), t = X(r.min, r.max, t / 100) - r.min), typeof t != "number")
    return;
  let a = X(o.min, o.max, s);
  e === o && (a -= t), e.min = Yi(e.min, t, n, a, i), e.max = Yi(e.max, t, n, a, i);
}
function Hi(e, t, [n, s, i], o, r) {
  Xu(e, t[n], t[s], t[i], t.scale, o, r);
}
const Zu = ["x", "scaleX", "originX"], Ju = ["y", "scaleY", "originY"];
function qi(e, t, n, s) {
  Hi(e.x, t, Zu, n ? n.x : void 0, s ? s.x : void 0), Hi(e.y, t, Ju, n ? n.y : void 0, s ? s.y : void 0);
}
function Xi(e) {
  return e.translate === 0 && e.scale === 1;
}
function Fo(e) {
  return Xi(e.x) && Xi(e.y);
}
function Zi(e, t) {
  return e.min === t.min && e.max === t.max;
}
function Qu(e, t) {
  return Zi(e.x, t.x) && Zi(e.y, t.y);
}
function Ji(e, t) {
  return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function _o(e, t) {
  return Ji(e.x, t.x) && Ji(e.y, t.y);
}
function Qi(e) {
  return Se(e.x) / Se(e.y);
}
function er(e, t) {
  return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
class ed {
  constructor() {
    this.members = [];
  }
  add(t) {
    Es(this.members, t), t.scheduleRender();
  }
  remove(t) {
    if (Cs(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(t) {
    const n = this.members.findIndex((i) => t === i);
    if (n === 0)
      return !1;
    let s;
    for (let i = n; i >= 0; i--) {
      const o = this.members[i];
      if (o.isPresent !== !1) {
        s = o;
        break;
      }
    }
    return s ? (this.promote(s), !0) : !1;
  }
  promote(t, n) {
    const s = this.lead;
    if (t !== s && (this.prevLead = s, this.lead = t, t.show(), s)) {
      s.instance && s.scheduleRender(), t.scheduleRender(), t.resumeFrom = s, n && (t.resumeFrom.preserveOpacity = !0), s.snapshot && (t.snapshot = s.snapshot, t.snapshot.latestValues = s.animationValues || s.latestValues), t.root && t.root.isUpdating && (t.isLayoutDirty = !0);
      const { crossfade: i } = t.options;
      i === !1 && s.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((t) => {
      const { options: n, resumingFrom: s } = t;
      n.onExitComplete && n.onExitComplete(), s && s.options.onExitComplete && s.options.onExitComplete();
    });
  }
  scheduleRender() {
    this.members.forEach((t) => {
      t.instance && t.scheduleRender(!1);
    });
  }
  /**
   * Clear any leads that have been removed this render to prevent them from being
   * used in future animations and to prevent memory leaks
   */
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
}
function td(e, t, n) {
  let s = "";
  const i = e.x.translate / t.x, o = e.y.translate / t.y, r = (n == null ? void 0 : n.z) || 0;
  if ((i || o || r) && (s = `translate3d(${i}px, ${o}px, ${r}px) `), (t.x !== 1 || t.y !== 1) && (s += `scale(${1 / t.x}, ${1 / t.y}) `), n) {
    const { transformPerspective: c, rotate: u, rotateX: f, rotateY: h, skewX: m, skewY: y } = n;
    c && (s = `perspective(${c}px) ${s}`), u && (s += `rotate(${u}deg) `), f && (s += `rotateX(${f}deg) `), h && (s += `rotateY(${h}deg) `), m && (s += `skewX(${m}deg) `), y && (s += `skewY(${y}deg) `);
  }
  const a = e.x.scale * t.x, l = e.y.scale * t.y;
  return (a !== 1 || l !== 1) && (s += `scale(${a}, ${l})`), s || "none";
}
const et = {
  type: "projectionFrame",
  totalNodes: 0,
  resolvedTargetDeltas: 0,
  recalculatedProjection: 0
}, Vt = typeof window < "u" && window.MotionDebug !== void 0, kn = ["", "X", "Y", "Z"], nd = { visibility: "hidden" }, tr = 1e3;
let sd = 0;
function In(e, t, n, s) {
  const { latestValues: i } = t;
  i[e] && (n[e] = i[e], t.setStaticValue(e, 0), s && (s[e] = 0));
}
function Bo(e) {
  if (e.hasCheckedOptimisedAppear = !0, e.root === e)
    return;
  const { visualElement: t } = e.options;
  if (!t)
    return;
  const n = Yr(t);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: i, layoutId: o } = e.options;
    window.MotionCancelOptimisedAnimation(n, "transform", Y, !(i || o));
  }
  const { parent: s } = e;
  s && !s.hasCheckedOptimisedAppear && Bo(s);
}
function Uo({ attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: s, resetTransform: i }) {
  return class {
    constructor(r = {}, a = t == null ? void 0 : t()) {
      this.id = sd++, this.animationId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, Vt && (et.totalNodes = et.resolvedTargetDeltas = et.recalculatedProjection = 0), this.nodes.forEach(od), this.nodes.forEach(dd), this.nodes.forEach(fd), this.nodes.forEach(ad), Vt && window.MotionDebug.record(et);
      }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = r, this.root = a ? a.root || a : this, this.path = a ? [...a.path, a] : [], this.parent = a, this.depth = a ? a.depth + 1 : 0;
      for (let l = 0; l < this.path.length; l++)
        this.path[l].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Wu());
    }
    addEventListener(r, a) {
      return this.eventHandlers.has(r) || this.eventHandlers.set(r, new Ds()), this.eventHandlers.get(r).add(a);
    }
    notifyListeners(r, ...a) {
      const l = this.eventHandlers.get(r);
      l && l.notify(...a);
    }
    hasListeners(r) {
      return this.eventHandlers.has(r);
    }
    /**
     * Lifecycles
     */
    mount(r, a = this.root.hasTreeAnimated) {
      if (this.instance)
        return;
      this.isSVG = Gu(r), this.instance = r;
      const { layoutId: l, layout: c, visualElement: u } = this.options;
      if (u && !u.current && u.mount(r), this.root.nodes.add(this), this.parent && this.parent.children.add(this), a && (c || l) && (this.isLayoutDirty = !0), e) {
        let f;
        const h = () => this.root.updateBlockedByResize = !1;
        e(r, () => {
          this.root.updateBlockedByResize = !0, f && f(), f = Ku(h, 250), en.hasAnimatedSinceResize && (en.hasAnimatedSinceResize = !1, this.nodes.forEach(sr));
        });
      }
      l && this.root.registerSharedNode(l, this), this.options.animate !== !1 && u && (l || c) && this.addEventListener("didUpdate", ({ delta: f, hasLayoutChanged: h, hasRelativeTargetChanged: m, layout: y }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const x = this.options.transition || u.getDefaultTransition() || yd, { onLayoutAnimationStart: T, onLayoutAnimationComplete: v } = u.getProps(), w = !this.targetLayout || !_o(this.targetLayout, y) || m, S = !h && m;
        if (this.options.layoutRoot || this.resumeFrom && this.resumeFrom.instance || S || h && (w || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0), this.setAnimationOrigin(f, S);
          const R = {
            ...Ps(x, "layout"),
            onPlay: T,
            onComplete: v
          };
          (u.shouldReduceMotion || this.options.layoutRoot) && (R.delay = 0, R.type = !1), this.startAnimation(R);
        } else
          h || sr(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = y;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const r = this.getStack();
      r && r.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, Ke(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
    }
    // Note: currently only running on root node
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(hd), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: r } = this.options;
      return r && r.getProps().transformTemplate;
    }
    willUpdate(r = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Bo(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let u = 0; u < this.path.length; u++) {
        const f = this.path[u];
        f.shouldResetTransform = !0, f.updateScroll("snapshot"), f.options.layoutRoot && f.willUpdate(!1);
      }
      const { layoutId: a, layout: l } = this.options;
      if (a === void 0 && !l)
        return;
      const c = this.getTransformTemplate();
      this.prevTransformTemplateValue = c ? c(this.latestValues, "") : void 0, this.updateSnapshot(), r && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(nr);
        return;
      }
      this.isUpdating || this.nodes.forEach(cd), this.isUpdating = !1, this.nodes.forEach(ud), this.nodes.forEach(id), this.nodes.forEach(rd), this.clearAllSnapshots();
      const a = Ie.now();
      ae.delta = Fe(0, 1e3 / 60, a - ae.timestamp), ae.timestamp = a, ae.isProcessing = !0, Sn.update.process(ae), Sn.preRender.process(ae), Sn.render.process(ae), ae.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, hs.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(ld), this.sharedNodes.forEach(md);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, Y.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      Y.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure());
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let l = 0; l < this.path.length; l++)
          this.path[l].updateScroll();
      const r = this.layout;
      this.layout = this.measure(!1), this.layoutCorrected = Q(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: a } = this.options;
      a && a.notify("LayoutMeasure", this.layout.layoutBox, r ? r.layoutBox : void 0);
    }
    updateScroll(r = "measure") {
      let a = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === r && (a = !1), a) {
        const l = s(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: r,
          isRoot: l,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : l
        };
      }
    }
    resetTransform() {
      if (!i)
        return;
      const r = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, a = this.projectionDelta && !Fo(this.projectionDelta), l = this.getTransformTemplate(), c = l ? l(this.latestValues, "") : void 0, u = c !== this.prevTransformTemplateValue;
      r && (a || Qe(this.latestValues) || u) && (i(this.instance, c), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(r = !0) {
      const a = this.measurePageBox();
      let l = this.removeElementScroll(a);
      return r && (l = this.removeTransform(l)), vd(l), {
        animationId: this.root.animationId,
        measuredBox: a,
        layoutBox: l,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var r;
      const { visualElement: a } = this.options;
      if (!a)
        return Q();
      const l = a.measureViewportBox();
      if (!(((r = this.scroll) === null || r === void 0 ? void 0 : r.wasRoot) || this.path.some(xd))) {
        const { scroll: u } = this.root;
        u && (ft(l.x, u.offset.x), ft(l.y, u.offset.y));
      }
      return l;
    }
    removeElementScroll(r) {
      var a;
      const l = Q();
      if (Re(l, r), !((a = this.scroll) === null || a === void 0) && a.wasRoot)
        return l;
      for (let c = 0; c < this.path.length; c++) {
        const u = this.path[c], { scroll: f, options: h } = u;
        u !== this.root && f && h.layoutScroll && (f.wasRoot && Re(l, r), ft(l.x, f.offset.x), ft(l.y, f.offset.y));
      }
      return l;
    }
    applyTransform(r, a = !1) {
      const l = Q();
      Re(l, r);
      for (let c = 0; c < this.path.length; c++) {
        const u = this.path[c];
        !a && u.options.layoutScroll && u.scroll && u !== u.root && ht(l, {
          x: -u.scroll.offset.x,
          y: -u.scroll.offset.y
        }), Qe(u.latestValues) && ht(l, u.latestValues);
      }
      return Qe(this.latestValues) && ht(l, this.latestValues), l;
    }
    removeTransform(r) {
      const a = Q();
      Re(a, r);
      for (let l = 0; l < this.path.length; l++) {
        const c = this.path[l];
        if (!c.instance || !Qe(c.latestValues))
          continue;
        Jn(c.latestValues) && c.updateSnapshot();
        const u = Q(), f = c.measurePageBox();
        Re(u, f), qi(a, c.latestValues, c.snapshot ? c.snapshot.layoutBox : void 0, u);
      }
      return Qe(this.latestValues) && qi(a, this.latestValues), a;
    }
    setTargetDelta(r) {
      this.targetDelta = r, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(r) {
      this.options = {
        ...this.options,
        ...r,
        crossfade: r.crossfade !== void 0 ? r.crossfade : !0
      };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== ae.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(r = !1) {
      var a;
      const l = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = l.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = l.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = l.isSharedProjectionDirty);
      const c = !!this.resumingFrom || this !== l;
      if (!(r || c && this.isSharedProjectionDirty || this.isProjectionDirty || !((a = this.parent) === null || a === void 0) && a.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: f, layoutId: h } = this.options;
      if (!(!this.layout || !(f || h))) {
        if (this.resolvedRelativeTargetAt = ae.timestamp, !this.targetDelta && !this.relativeTarget) {
          const m = this.getClosestProjectingParent();
          m && m.layout && this.animationProgress !== 1 ? (this.relativeParent = m, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Q(), this.relativeTargetOrigin = Q(), It(this.relativeTargetOrigin, this.layout.layoutBox, m.layout.layoutBox), Re(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0;
        }
        if (!(!this.relativeTarget && !this.targetDelta)) {
          if (this.target || (this.target = Q(), this.targetWithTransforms = Q()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Tu(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Re(this.target, this.layout.layoutBox), jo(this.target, this.targetDelta)) : Re(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget) {
            this.attemptToResolveRelativeTarget = !1;
            const m = this.getClosestProjectingParent();
            m && !!m.resumingFrom == !!this.resumingFrom && !m.options.layoutScroll && m.target && this.animationProgress !== 1 ? (this.relativeParent = m, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Q(), this.relativeTargetOrigin = Q(), It(this.relativeTargetOrigin, this.target, m.target), Re(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0;
          }
          Vt && et.resolvedTargetDeltas++;
        }
      }
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Jn(this.parent.latestValues) || Mo(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    calcProjection() {
      var r;
      const a = this.getLead(), l = !!this.resumingFrom || this !== a;
      let c = !0;
      if ((this.isProjectionDirty || !((r = this.parent) === null || r === void 0) && r.isProjectionDirty) && (c = !1), l && (this.isSharedProjectionDirty || this.isTransformDirty) && (c = !1), this.resolvedRelativeTargetAt === ae.timestamp && (c = !1), c)
        return;
      const { layout: u, layoutId: f } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(u || f))
        return;
      Re(this.layoutCorrected, this.layout.layoutBox);
      const h = this.treeScale.x, m = this.treeScale.y;
      Mu(this.layoutCorrected, this.treeScale, this.path, l), a.layout && !a.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (a.target = a.layout.layoutBox, a.targetWithTransforms = Q());
      const { target: y } = a;
      if (!y) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (zi(this.prevProjectionDelta.x, this.projectionDelta.x), zi(this.prevProjectionDelta.y, this.projectionDelta.y)), kt(this.projectionDelta, this.layoutCorrected, y, this.latestValues), (this.treeScale.x !== h || this.treeScale.y !== m || !er(this.projectionDelta.x, this.prevProjectionDelta.x) || !er(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", y)), Vt && et.recalculatedProjection++;
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(r = !0) {
      var a;
      if ((a = this.options.visualElement) === null || a === void 0 || a.scheduleRender(), r) {
        const l = this.getStack();
        l && l.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = dt(), this.projectionDelta = dt(), this.projectionDeltaWithTransform = dt();
    }
    setAnimationOrigin(r, a = !1) {
      const l = this.snapshot, c = l ? l.latestValues : {}, u = { ...this.latestValues }, f = dt();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !a;
      const h = Q(), m = l ? l.source : void 0, y = this.layout ? this.layout.source : void 0, x = m !== y, T = this.getStack(), v = !T || T.members.length <= 1, w = !!(x && !v && this.options.crossfade === !0 && !this.path.some(gd));
      this.animationProgress = 0;
      let S;
      this.mixTargetDelta = (R) => {
        const b = R / 1e3;
        ir(f.x, r.x, b), ir(f.y, r.y, b), this.setTargetDelta(f), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (It(h, this.layout.layoutBox, this.relativeParent.layout.layoutBox), pd(this.relativeTarget, this.relativeTargetOrigin, h, b), S && Qu(this.relativeTarget, S) && (this.isProjectionDirty = !1), S || (S = Q()), Re(S, this.relativeTarget)), x && (this.animationValues = u, Yu(u, c, this.latestValues, b, w, v)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = b;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(r) {
      this.notifyListeners("animationStart"), this.currentAnimation && this.currentAnimation.stop(), this.resumingFrom && this.resumingFrom.currentAnimation && this.resumingFrom.currentAnimation.stop(), this.pendingAnimation && (Ke(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = Y.update(() => {
        en.hasAnimatedSinceResize = !0, this.currentAnimation = Uu(0, tr, {
          ...r,
          onUpdate: (a) => {
            this.mixTargetDelta(a), r.onUpdate && r.onUpdate(a);
          },
          onComplete: () => {
            r.onComplete && r.onComplete(), this.completeAnimation();
          }
        }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const r = this.getStack();
      r && r.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(tr), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const r = this.getLead();
      let { targetWithTransforms: a, target: l, layout: c, latestValues: u } = r;
      if (!(!a || !l || !c)) {
        if (this !== r && this.layout && c && Go(this.options.animationType, this.layout.layoutBox, c.layoutBox)) {
          l = this.target || Q();
          const f = Se(this.layout.layoutBox.x);
          l.x.min = r.target.x.min, l.x.max = l.x.min + f;
          const h = Se(this.layout.layoutBox.y);
          l.y.min = r.target.y.min, l.y.max = l.y.min + h;
        }
        Re(a, l), ht(a, u), kt(this.projectionDeltaWithTransform, this.layoutCorrected, a, u);
      }
    }
    registerSharedNode(r, a) {
      this.sharedNodes.has(r) || this.sharedNodes.set(r, new ed()), this.sharedNodes.get(r).add(a);
      const c = a.options.initialPromotionConfig;
      a.promote({
        transition: c ? c.transition : void 0,
        preserveFollowOpacity: c && c.shouldPreserveFollowOpacity ? c.shouldPreserveFollowOpacity(a) : void 0
      });
    }
    isLead() {
      const r = this.getStack();
      return r ? r.lead === this : !0;
    }
    getLead() {
      var r;
      const { layoutId: a } = this.options;
      return a ? ((r = this.getStack()) === null || r === void 0 ? void 0 : r.lead) || this : this;
    }
    getPrevLead() {
      var r;
      const { layoutId: a } = this.options;
      return a ? (r = this.getStack()) === null || r === void 0 ? void 0 : r.prevLead : void 0;
    }
    getStack() {
      const { layoutId: r } = this.options;
      if (r)
        return this.root.sharedNodes.get(r);
    }
    promote({ needsReset: r, transition: a, preserveFollowOpacity: l } = {}) {
      const c = this.getStack();
      c && c.promote(this, l), r && (this.projectionDelta = void 0, this.needsReset = !0), a && this.setOptions({ transition: a });
    }
    relegate() {
      const r = this.getStack();
      return r ? r.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: r } = this.options;
      if (!r)
        return;
      let a = !1;
      const { latestValues: l } = r;
      if ((l.z || l.rotate || l.rotateX || l.rotateY || l.rotateZ || l.skewX || l.skewY) && (a = !0), !a)
        return;
      const c = {};
      l.z && In("z", r, c, this.animationValues);
      for (let u = 0; u < kn.length; u++)
        In(`rotate${kn[u]}`, r, c, this.animationValues), In(`skew${kn[u]}`, r, c, this.animationValues);
      r.render();
      for (const u in c)
        r.setStaticValue(u, c[u]), this.animationValues && (this.animationValues[u] = c[u]);
      r.scheduleRender();
    }
    getProjectionStyles(r) {
      var a, l;
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible)
        return nd;
      const c = {
        visibility: ""
      }, u = this.getTransformTemplate();
      if (this.needsReset)
        return this.needsReset = !1, c.opacity = "", c.pointerEvents = Jt(r == null ? void 0 : r.pointerEvents) || "", c.transform = u ? u(this.latestValues, "") : "none", c;
      const f = this.getLead();
      if (!this.projectionDelta || !this.layout || !f.target) {
        const x = {};
        return this.options.layoutId && (x.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, x.pointerEvents = Jt(r == null ? void 0 : r.pointerEvents) || ""), this.hasProjected && !Qe(this.latestValues) && (x.transform = u ? u({}, "") : "none", this.hasProjected = !1), x;
      }
      const h = f.animationValues || f.latestValues;
      this.applyTransformsToTarget(), c.transform = td(this.projectionDeltaWithTransform, this.treeScale, h), u && (c.transform = u(h, c.transform));
      const { x: m, y } = this.projectionDelta;
      c.transformOrigin = `${m.origin * 100}% ${y.origin * 100}% 0`, f.animationValues ? c.opacity = f === this ? (l = (a = h.opacity) !== null && a !== void 0 ? a : this.latestValues.opacity) !== null && l !== void 0 ? l : 1 : this.preserveOpacity ? this.latestValues.opacity : h.opacityExit : c.opacity = f === this ? h.opacity !== void 0 ? h.opacity : "" : h.opacityExit !== void 0 ? h.opacityExit : 0;
      for (const x in nn) {
        if (h[x] === void 0)
          continue;
        const { correct: T, applyTo: v } = nn[x], w = c.transform === "none" ? h[x] : T(h[x], f);
        if (v) {
          const S = v.length;
          for (let R = 0; R < S; R++)
            c[v[R]] = w;
        } else
          c[x] = w;
      }
      return this.options.layoutId && (c.pointerEvents = f === this ? Jt(r == null ? void 0 : r.pointerEvents) || "" : "none"), c;
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((r) => {
        var a;
        return (a = r.currentAnimation) === null || a === void 0 ? void 0 : a.stop();
      }), this.root.nodes.forEach(nr), this.root.sharedNodes.clear();
    }
  };
}
function id(e) {
  e.updateLayout();
}
function rd(e) {
  var t;
  const n = ((t = e.resumeFrom) === null || t === void 0 ? void 0 : t.snapshot) || e.snapshot;
  if (e.isLead() && e.layout && n && e.hasListeners("didUpdate")) {
    const { layoutBox: s, measuredBox: i } = e.layout, { animationType: o } = e.options, r = n.source !== e.layout.source;
    o === "size" ? Ee((f) => {
      const h = r ? n.measuredBox[f] : n.layoutBox[f], m = Se(h);
      h.min = s[f].min, h.max = h.min + m;
    }) : Go(o, n.layoutBox, s) && Ee((f) => {
      const h = r ? n.measuredBox[f] : n.layoutBox[f], m = Se(s[f]);
      h.max = h.min + m, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[f].max = e.relativeTarget[f].min + m);
    });
    const a = dt();
    kt(a, s, n.layoutBox);
    const l = dt();
    r ? kt(l, e.applyTransform(i, !0), n.measuredBox) : kt(l, s, n.layoutBox);
    const c = !Fo(a);
    let u = !1;
    if (!e.resumeFrom) {
      const f = e.getClosestProjectingParent();
      if (f && !f.resumeFrom) {
        const { snapshot: h, layout: m } = f;
        if (h && m) {
          const y = Q();
          It(y, n.layoutBox, h.layoutBox);
          const x = Q();
          It(x, s, m.layoutBox), _o(y, x) || (u = !0), f.options.layoutRoot && (e.relativeTarget = x, e.relativeTargetOrigin = y, e.relativeParent = f);
        }
      }
    }
    e.notifyListeners("didUpdate", {
      layout: s,
      snapshot: n,
      delta: l,
      layoutDelta: a,
      hasLayoutChanged: c,
      hasRelativeTargetChanged: u
    });
  } else if (e.isLead()) {
    const { onExitComplete: s } = e.options;
    s && s();
  }
  e.options.transition = void 0;
}
function od(e) {
  Vt && et.totalNodes++, e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function ad(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function ld(e) {
  e.clearSnapshot();
}
function nr(e) {
  e.clearMeasurements();
}
function cd(e) {
  e.isLayoutDirty = !1;
}
function ud(e) {
  const { visualElement: t } = e.options;
  t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function sr(e) {
  e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
}
function dd(e) {
  e.resolveTargetDelta();
}
function fd(e) {
  e.calcProjection();
}
function hd(e) {
  e.resetSkewAndRotation();
}
function md(e) {
  e.removeLeadSnapshot();
}
function ir(e, t, n) {
  e.translate = X(t.translate, 0, n), e.scale = X(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint;
}
function rr(e, t, n, s) {
  e.min = X(t.min, n.min, s), e.max = X(t.max, n.max, s);
}
function pd(e, t, n, s) {
  rr(e.x, t.x, n.x, s), rr(e.y, t.y, n.y, s);
}
function gd(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
const yd = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, or = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), ar = or("applewebkit/") && !or("chrome/") ? Math.round : xe;
function lr(e) {
  e.min = ar(e.min), e.max = ar(e.max);
}
function vd(e) {
  lr(e.x), lr(e.y);
}
function Go(e, t, n) {
  return e === "position" || e === "preserve-aspect" && !wu(Qi(t), Qi(n), 0.2);
}
function xd(e) {
  var t;
  return e !== e.root && ((t = e.scroll) === null || t === void 0 ? void 0 : t.wasRoot);
}
const bd = Uo({
  attachResizeListener: (e, t) => Bt(e, "resize", t),
  measureScroll: () => ({
    x: document.documentElement.scrollLeft || document.body.scrollLeft,
    y: document.documentElement.scrollTop || document.body.scrollTop
  }),
  checkIsScrollRoot: () => !0
}), Nn = {
  current: void 0
}, $o = Uo({
  measureScroll: (e) => ({
    x: e.scrollLeft,
    y: e.scrollTop
  }),
  defaultParent: () => {
    if (!Nn.current) {
      const e = new bd({});
      e.mount(window), e.setOptions({ layoutScroll: !0 }), Nn.current = e;
    }
    return Nn.current;
  },
  resetTransform: (e, t) => {
    e.style.transform = t !== void 0 ? t : "none";
  },
  checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed"
}), wd = {
  pan: {
    Feature: Ou
  },
  drag: {
    Feature: Lu,
    ProjectionNode: $o,
    MeasureLayout: No
  }
};
function cr(e, t, n) {
  const { props: s } = e;
  e.animationState && s.whileHover && e.animationState.setActive("whileHover", n === "Start");
  const i = "onHover" + n, o = s[i];
  o && Y.postRender(() => o(t, Wt(t)));
}
class Td extends Ye {
  mount() {
    const { current: t } = this.node;
    t && (this.unmount = wl(t, (n) => (cr(this.node, n, "Start"), (s) => cr(this.node, s, "End"))));
  }
  unmount() {
  }
}
class Pd extends Ye {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let t = !1;
    try {
      t = this.node.current.matches(":focus-visible");
    } catch {
      t = !0;
    }
    !t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = $t(Bt(this.node.current, "focus", () => this.onFocus()), Bt(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function ur(e, t, n) {
  const { props: s } = e;
  e.animationState && s.whileTap && e.animationState.setActive("whileTap", n === "Start");
  const i = "onTap" + (n === "End" ? "" : n), o = s[i];
  o && Y.postRender(() => o(t, Wt(t)));
}
class Sd extends Ye {
  mount() {
    const { current: t } = this.node;
    t && (this.unmount = Al(t, (n) => (ur(this.node, n, "Start"), (s, { success: i }) => ur(this.node, s, i ? "End" : "Cancel")), { useGlobalTarget: this.node.props.globalTapTarget }));
  }
  unmount() {
  }
}
const es = /* @__PURE__ */ new WeakMap(), Ln = /* @__PURE__ */ new WeakMap(), Ad = (e) => {
  const t = es.get(e.target);
  t && t(e);
}, Rd = (e) => {
  e.forEach(Ad);
};
function Ed({ root: e, ...t }) {
  const n = e || document;
  Ln.has(n) || Ln.set(n, {});
  const s = Ln.get(n), i = JSON.stringify(t);
  return s[i] || (s[i] = new IntersectionObserver(Rd, { root: e, ...t })), s[i];
}
function Cd(e, t, n) {
  const s = Ed(t);
  return es.set(e, n), s.observe(e), () => {
    es.delete(e), s.unobserve(e);
  };
}
const Dd = {
  some: 0,
  all: 1
};
class Vd extends Ye {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.unmount();
    const { viewport: t = {} } = this.node.getProps(), { root: n, margin: s, amount: i = "some", once: o } = t, r = {
      root: n ? n.current : void 0,
      rootMargin: s,
      threshold: typeof i == "number" ? i : Dd[i]
    }, a = (l) => {
      const { isIntersecting: c } = l;
      if (this.isInView === c || (this.isInView = c, o && !c && this.hasEnteredView))
        return;
      c && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", c);
      const { onViewportEnter: u, onViewportLeave: f } = this.node.getProps(), h = c ? u : f;
      h && h(l);
    };
    return Cd(this.node.current, r, a);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: t, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(Md(t, n)) && this.startObserver();
  }
  unmount() {
  }
}
function Md({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
const jd = {
  inView: {
    Feature: Vd
  },
  tap: {
    Feature: Sd
  },
  focus: {
    Feature: Pd
  },
  hover: {
    Feature: Td
  }
}, kd = {
  layout: {
    ProjectionNode: $o,
    MeasureLayout: No
  }
}, ts = { current: null }, Wo = { current: !1 };
function Id() {
  if (Wo.current = !0, !!ls)
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"), t = () => ts.current = e.matches;
      e.addListener(t), t();
    } else
      ts.current = !1;
}
const Nd = [...po, de, ze], Ld = (e) => Nd.find(mo(e)), dr = /* @__PURE__ */ new WeakMap();
function Od(e, t, n) {
  for (const s in t) {
    const i = t[s], o = n[s];
    if (he(i))
      e.addValue(s, i), process.env.NODE_ENV === "development" && un(i.version === "11.18.2", `Attempting to mix Motion versions ${i.version} with 11.18.2 may not work as expected.`);
    else if (he(o))
      e.addValue(s, Ft(i, { owner: e }));
    else if (o !== i)
      if (e.hasValue(s)) {
        const r = e.getValue(s);
        r.liveStyle === !0 ? r.jump(i) : r.hasAnimated || r.set(i);
      } else {
        const r = e.getStaticValue(s);
        e.addValue(s, Ft(r !== void 0 ? r : i, { owner: e }));
      }
  }
  for (const s in n)
    t[s] === void 0 && e.removeValue(s);
  return t;
}
const fr = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
class Fd {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(t, n, s) {
    return {};
  }
  constructor({ parent: t, props: n, presenceContext: s, reducedMotionConfig: i, blockInitialAnimation: o, visualState: r }, a = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = Ns, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const m = Ie.now();
      this.renderScheduledAt < m && (this.renderScheduledAt = m, Y.render(this.render, !1, !0));
    };
    const { latestValues: l, renderState: c, onUpdate: u } = r;
    this.onUpdate = u, this.latestValues = l, this.baseTarget = { ...l }, this.initialValues = n.initial ? { ...l } : {}, this.renderState = c, this.parent = t, this.props = n, this.presenceContext = s, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = i, this.options = a, this.blockInitialAnimation = !!o, this.isControllingVariants = hn(n), this.isVariantNode = Tr(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(t && t.current);
    const { willChange: f, ...h } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const m in h) {
      const y = h[m];
      l[m] !== void 0 && he(y) && y.set(l[m], !1);
    }
  }
  mount(t) {
    this.current = t, dr.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((n, s) => this.bindToMotionValue(s, n)), Wo.current || Id(), this.shouldReduceMotion = this.reducedMotionConfig === "never" ? !1 : this.reducedMotionConfig === "always" ? !0 : ts.current, process.env.NODE_ENV !== "production" && un(this.shouldReduceMotion !== !0, "You have Reduced Motion enabled on your device. Animations may not appear as expected."), this.parent && this.parent.children.add(this), this.update(this.props, this.presenceContext);
  }
  unmount() {
    dr.delete(this.current), this.projection && this.projection.unmount(), Ke(this.notifyUpdate), Ke(this.render), this.valueSubscriptions.forEach((t) => t()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent && this.parent.children.delete(this);
    for (const t in this.events)
      this.events[t].clear();
    for (const t in this.features) {
      const n = this.features[t];
      n && (n.unmount(), n.isMounted = !1);
    }
    this.current = null;
  }
  bindToMotionValue(t, n) {
    this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
    const s = it.has(t), i = n.on("change", (a) => {
      this.latestValues[t] = a, this.props.onUpdate && Y.preRender(this.notifyUpdate), s && this.projection && (this.projection.isTransformDirty = !0);
    }), o = n.on("renderRequest", this.scheduleRender);
    let r;
    window.MotionCheckAppearSync && (r = window.MotionCheckAppearSync(this, t, n)), this.valueSubscriptions.set(t, () => {
      i(), o(), r && r(), n.owner && n.stop();
    });
  }
  sortNodePosition(t) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current);
  }
  updateFeatures() {
    let t = "animation";
    for (t in pt) {
      const n = pt[t];
      if (!n)
        continue;
      const { isEnabled: s, Feature: i } = n;
      if (!this.features[t] && i && s(this.props) && (this.features[t] = new i(this)), this.features[t]) {
        const o = this.features[t];
        o.isMounted ? o.update() : (o.mount(), o.isMounted = !0);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Q();
  }
  getStaticValue(t) {
    return this.latestValues[t];
  }
  setStaticValue(t, n) {
    this.latestValues[t] = n;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(t, n) {
    (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = n;
    for (let s = 0; s < fr.length; s++) {
      const i = fr[s];
      this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
      const o = "on" + i, r = t[o];
      r && (this.propEventSubscriptions[i] = this.on(i, r));
    }
    this.prevMotionValues = Od(this, this.scrapeMotionValuesFromProps(t, this.prevProps, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue(), this.onUpdate && this.onUpdate(this);
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(t) {
    return this.props.variants ? this.props.variants[t] : void 0;
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  /**
   * Add a child visual element to our set of children.
   */
  addVariantChild(t) {
    const n = this.getClosestVariantNode();
    if (n)
      return n.variantChildren && n.variantChildren.add(t), () => n.variantChildren.delete(t);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(t, n) {
    const s = this.values.get(t);
    n !== s && (s && this.removeValue(t), this.bindToMotionValue(t, n), this.values.set(t, n), this.latestValues[t] = n.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(t) {
    this.values.delete(t);
    const n = this.valueSubscriptions.get(t);
    n && (n(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(t) {
    return this.values.has(t);
  }
  getValue(t, n) {
    if (this.props.values && this.props.values[t])
      return this.props.values[t];
    let s = this.values.get(t);
    return s === void 0 && n !== void 0 && (s = Ft(n === null ? void 0 : n, { owner: this }), this.addValue(t, s)), s;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(t, n) {
    var s;
    let i = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : (s = this.getBaseTargetFromProps(this.props, t)) !== null && s !== void 0 ? s : this.readValueFromInstance(this.current, t, this.options);
    return i != null && (typeof i == "string" && (fo(i) || no(i)) ? i = parseFloat(i) : !Ld(i) && ze.test(n) && (i = lo(t, n)), this.setBaseTarget(t, he(i) ? i.get() : i)), he(i) ? i.get() : i;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(t, n) {
    this.baseTarget[t] = n;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(t) {
    var n;
    const { initial: s } = this.props;
    let i;
    if (typeof s == "string" || typeof s == "object") {
      const r = ps(this.props, s, (n = this.presenceContext) === null || n === void 0 ? void 0 : n.custom);
      r && (i = r[t]);
    }
    if (s && i !== void 0)
      return i;
    const o = this.getBaseTargetFromProps(this.props, t);
    return o !== void 0 && !he(o) ? o : this.initialValues[t] !== void 0 && i === void 0 ? void 0 : this.baseTarget[t];
  }
  on(t, n) {
    return this.events[t] || (this.events[t] = new Ds()), this.events[t].add(n);
  }
  notify(t, ...n) {
    this.events[t] && this.events[t].notify(...n);
  }
}
class Ko extends Fd {
  constructor() {
    super(...arguments), this.KeyframeResolver = go;
  }
  sortInstanceNodePosition(t, n) {
    return t.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(t, n) {
    return t.style ? t.style[n] : void 0;
  }
  removeValueFromRenderState(t, { vars: n, style: s }) {
    delete n[t], delete s[t];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: t } = this.props;
    he(t) && (this.childSubscription = t.on("change", (n) => {
      this.current && (this.current.textContent = `${n}`);
    }));
  }
}
function _d(e) {
  return window.getComputedStyle(e);
}
class Bd extends Ko {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = Mr;
  }
  readValueFromInstance(t, n) {
    if (it.has(n)) {
      const s = Is(n);
      return s && s.default || 0;
    } else {
      const s = _d(t), i = (Cr(n) ? s.getPropertyValue(n) : s[n]) || 0;
      return typeof i == "string" ? i.trim() : i;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: n }) {
    return ko(t, n);
  }
  build(t, n, s) {
    vs(t, n, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, n, s) {
    return Ts(t, n, s);
  }
}
class Ud extends Ko {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Q;
  }
  getBaseTargetFromProps(t, n) {
    return t[n];
  }
  readValueFromInstance(t, n) {
    if (it.has(n)) {
      const s = Is(n);
      return s && s.default || 0;
    }
    return n = jr.has(n) ? n : fs(n), t.getAttribute(n);
  }
  scrapeMotionValuesFromProps(t, n, s) {
    return Nr(t, n, s);
  }
  build(t, n, s) {
    xs(t, n, this.isSVGTag, s.transformTemplate);
  }
  renderInstance(t, n, s, i) {
    kr(t, n, s, i);
  }
  mount(t) {
    this.isSVGTag = ws(t.tagName), super.mount(t);
  }
}
const Gd = (e, t) => ms(e) ? new Ud(t) : new Bd(t, {
  allowProjection: e !== mr
}), $d = /* @__PURE__ */ ml({
  ...fu,
  ...jd,
  ...wd,
  ...kd
}, Gd), Ge = /* @__PURE__ */ Da($d), Wd = ({
  onSendVoiceMessage: e,
  disabled: t = !1
}) => {
  const [n, s] = ee("idle"), [i, o] = ee(0), [r, a] = ee(null), [l, c] = ee(null), [u, f] = ee(!1), [h, m] = ee(Array(40).fill(0)), [y, x] = ee(Array(15).fill(6)), [T, v] = ee(null), w = re(null), S = re(null), R = re(null), b = re(null), C = re(null), I = re(null), E = re(!1);
  Pe(() => {
    (async () => {
      try {
        if (navigator.permissions) {
          const W = await navigator.permissions.query({ name: "microphone" });
          v(W.state === "granted");
        } else
          v(null);
      } catch (W) {
        console.warn("Could not check microphone permissions:", W), v(null);
      }
    })();
  }, []);
  const _ = (j) => {
    const W = Math.floor(j / 60).toString().padStart(2, "0"), B = (j % 60).toString().padStart(2, "0");
    return `${W}:${B}`;
  }, Z = async () => {
    if (R.current || E.current) {
      console.log("⚠️ Recording already in progress, skipping...");
      return;
    }
    E.current = !0;
    try {
      console.log("🎤 Starting recording...");
      const j = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: !0,
          noiseSuppression: !0,
          sampleRate: 44100
        }
      });
      S.current = j, v(!0);
      let W = "audio/webm";
      MediaRecorder.isTypeSupported("audio/webm") || (MediaRecorder.isTypeSupported("audio/wav") ? W = "audio/wav" : MediaRecorder.isTypeSupported("audio/mp4") ? W = "audio/mp4" : W = "audio/ogg");
      const B = new MediaRecorder(j, { mimeType: W }), oe = [];
      B.ondataavailable = (K) => {
        K.data.size > 0 && oe.push(K.data);
      }, B.onstop = () => {
        if (oe.length === 0) {
          console.warn("⚠️ No audio data recorded"), s("idle");
          return;
        }
        const K = new Blob(oe, { type: W });
        a(K);
        const Ce = URL.createObjectURL(K);
        c(Ce), s("preview"), console.log("✅ Recording completed, blob size:", K.size);
      }, B.onerror = (K) => {
        console.error("❌ Recording error:", K), te();
      }, w.current = B, B.start(100), s("recording"), o(0);
      let we = Date.now();
      R.current = setInterval(() => {
        const K = Math.floor((Date.now() - we) / 1e3);
        o(K), K >= 300 && te();
      }, 1e3), b.current = setInterval(() => {
        m(
          (K) => K.map((Ce, He) => {
            const me = Math.sin(He * 0.3 + Date.now() * 5e-3) * 15 + 20, ye = Math.random() * 25;
            return Math.max(5, Math.min(50, me + ye));
          })
        );
      }, 100), console.log("✅ Recording started");
    } catch (j) {
      if (console.error("❌ Error starting recording:", j), v(!1), s("idle"), E.current = !1, j instanceof DOMException)
        switch (j.name) {
          case "NotAllowedError":
            alert("Microphone access denied. Please allow microphone access and try again.");
            break;
          case "NotFoundError":
            alert("No microphone found. Please check your audio devices.");
            break;
          case "NotReadableError":
            alert("Microphone is being used by another application.");
            break;
          default:
            alert("Could not access microphone. Please try again.");
        }
      else
        alert("Could not start recording. Please try again.");
      E.current = !1;
    }
  }, te = () => {
    console.log("⏹️ Stopping recording..."), console.log("🕒 Current timerRef.current:", R.current), console.log("🕒 Current recordingTime before clearing:", i), R.current ? (clearInterval(R.current), R.current = null, console.log("✅ Timer cleared")) : console.log("❌ No timer to clear"), b.current && (clearInterval(b.current), b.current = null), w.current && w.current.state !== "inactive" && w.current.stop(), S.current && (S.current.getTracks().forEach((j) => j.stop()), S.current = null), m(Array(40).fill(0));
  }, be = () => {
    console.log("❌ Canceling recording..."), te(), o(0), a(null), l && (URL.revokeObjectURL(l), c(null)), e(null, 0);
  }, le = () => {
    var j;
    l && (u ? ((j = I.current) == null || j.pause(), f(!1), C.current && (clearInterval(C.current), C.current = null), x(Array(15).fill(6))) : (I.current ? I.current.currentTime = 0 : (I.current = new Audio(l), I.current.onended = () => {
      f(!1), C.current && (clearInterval(C.current), C.current = null), x(Array(15).fill(6));
    }), I.current.play(), f(!0), C.current = setInterval(() => {
      x(
        (W) => W.map((B, oe) => {
          const we = Math.sin(oe * 0.4 + Date.now() * 3e-3) * 6 + 8, K = Math.random() * 4;
          return Math.max(4, Math.min(16, we + K));
        })
      );
    }, 100)));
  }, ge = () => {
    if (r) {
      if (i < 1) {
        alert("Recording too short. Please record for at least 1 second.");
        return;
      }
      e(r, i), l && URL.revokeObjectURL(l), s("idle"), a(null), c(null), o(0), f(!1);
    }
  };
  return Pe(() => {
    const j = (W) => {
      W.key === "Escape" && be();
    };
    return document.addEventListener("keydown", j), () => document.removeEventListener("keydown", j);
  }, []), Pe(() => {
    let j = !0;
    return (async () => {
      n === "idle" && !R.current && j && await Z();
    })(), () => {
      j = !1;
    };
  }, []), Pe(() => () => {
    R.current && clearInterval(R.current), b.current && clearInterval(b.current), C.current && clearInterval(C.current), S.current && S.current.getTracks().forEach((j) => j.stop()), l && URL.revokeObjectURL(l), I.current && I.current.pause();
  }, [l]), n === "idle" ? null : /* @__PURE__ */ p.jsx(wa, { children: /* @__PURE__ */ p.jsx(
    Ge.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      className: "fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 no-drag p-4",
      onClick: (j) => j.target === j.currentTarget && be(),
      children: /* @__PURE__ */ p.jsx(
        Ge.div,
        {
          initial: { scale: 0.9, opacity: 0 },
          animate: { scale: 1, opacity: 1 },
          exit: { scale: 0.9, opacity: 0 },
          transition: { type: "spring", damping: 20, stiffness: 400 },
          className: "bg-white rounded-2xl shadow-xl w-80 max-w-sm overflow-hidden",
          children: n === "recording" ? (
            // Recording UI - Minimalistic
            /* @__PURE__ */ p.jsxs("div", { className: "p-4", children: [
              /* @__PURE__ */ p.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                /* @__PURE__ */ p.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ p.jsx(
                    Ge.div,
                    {
                      animate: { scale: [1, 1.1, 1] },
                      transition: { duration: 1, repeat: 1 / 0 },
                      className: "w-3 h-3 bg-GreatifyGreen-500 rounded-full"
                    }
                  ),
                  /* @__PURE__ */ p.jsx("span", { className: "text-sm font-medium text-GreatifyNeutral-700", children: "Recording" })
                ] }),
                /* @__PURE__ */ p.jsx(
                  "button",
                  {
                    onClick: be,
                    className: "w-6 h-6 rounded-full bg-GreatifyNeutral-100 hover:bg-GreatifyNeutral-200 flex items-center justify-center transition-colors",
                    children: /* @__PURE__ */ p.jsx(On, { className: "h-4 w-4 text-GreatifyNeutral-600" })
                  }
                )
              ] }),
              /* @__PURE__ */ p.jsx("div", { className: "text-center mb-4", children: /* @__PURE__ */ p.jsx("div", { className: "text-2xl font-mono font-bold text-GreatifyNeutral-800", children: _(i) }) }),
              /* @__PURE__ */ p.jsx("div", { className: "flex items-end justify-center h-12 gap-0.5 mb-4", children: h.slice(0, 20).map((j, W) => /* @__PURE__ */ p.jsx(
                Ge.div,
                {
                  className: "bg-GreatifyGreen-500 rounded-full w-1",
                  animate: { height: `${Math.max(2, j * 0.3)}px` },
                  transition: { duration: 0.1 }
                },
                W
              )) }),
              /* @__PURE__ */ p.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ p.jsx(
                Ge.button,
                {
                  whileHover: { scale: 1.05 },
                  whileTap: { scale: 0.95 },
                  onClick: te,
                  className: "w-12 h-12 bg-GreatifyGreen-500 hover:bg-GreatifyGreen-600 rounded-full flex items-center justify-center text-white transition-colors shadow-lg",
                  children: /* @__PURE__ */ p.jsx(da, { className: "h-5 w-5" })
                }
              ) })
            ] })
          ) : (
            // Preview UI - Minimalistic
            /* @__PURE__ */ p.jsxs("div", { className: "p-4", children: [
              /* @__PURE__ */ p.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                /* @__PURE__ */ p.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ p.jsx(Fn, { className: "h-4 w-4 text-GreatifyPurple-500" }),
                  /* @__PURE__ */ p.jsx("span", { className: "text-sm font-medium text-GreatifyNeutral-700", children: "Preview" })
                ] }),
                /* @__PURE__ */ p.jsx(
                  "button",
                  {
                    onClick: be,
                    className: "w-6 h-6 rounded-full bg-GreatifyNeutral-100 hover:bg-GreatifyNeutral-200 flex items-center justify-center transition-colors",
                    children: /* @__PURE__ */ p.jsx(On, { className: "h-4 w-4 text-GreatifyNeutral-600" })
                  }
                )
              ] }),
              /* @__PURE__ */ p.jsxs("div", { className: "flex items-center gap-3 mb-4 p-3 bg-GreatifyNeutral-50 rounded-xl", children: [
                /* @__PURE__ */ p.jsx(
                  Ge.button,
                  {
                    whileHover: { scale: 1.05 },
                    whileTap: { scale: 0.95 },
                    onClick: le,
                    className: "w-10 h-10 bg-GreatifyPurple-500 hover:bg-GreatifyPurple-600 rounded-full flex items-center justify-center text-white transition-colors",
                    children: u ? /* @__PURE__ */ p.jsx(pr, { className: "h-4 w-4" }) : /* @__PURE__ */ p.jsx(Fn, { className: "h-4 w-4 ml-0.5" })
                  }
                ),
                /* @__PURE__ */ p.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ p.jsx("div", { className: "text-xs text-GreatifyNeutral-600 mb-1", children: _(i) }),
                  /* @__PURE__ */ p.jsx("div", { className: "flex items-center gap-0.5 h-4", children: y.map((j, W) => /* @__PURE__ */ p.jsx(
                    "div",
                    {
                      className: "bg-GreatifyPurple-300 rounded-full w-0.5",
                      style: {
                        height: `${j}px`
                      }
                    },
                    W
                  )) })
                ] })
              ] }),
              /* @__PURE__ */ p.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ p.jsxs(
                  Ge.button,
                  {
                    whileHover: { scale: 1.02 },
                    whileTap: { scale: 0.98 },
                    onClick: be,
                    className: "flex-1 bg-GreatifyNeutral-100 hover:bg-GreatifyNeutral-200 text-GreatifyNeutral-700 py-3 px-4 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2",
                    children: [
                      /* @__PURE__ */ p.jsx(fa, { className: "h-4 w-4" }),
                      "Delete"
                    ]
                  }
                ),
                /* @__PURE__ */ p.jsxs(
                  Ge.button,
                  {
                    whileHover: { scale: 1.02 },
                    whileTap: { scale: 0.98 },
                    onClick: ge,
                    className: "flex-1 bg-GreatifyGreen-500 hover:bg-GreatifyGreen-600 text-white py-3 px-4 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2",
                    children: [
                      /* @__PURE__ */ p.jsx(gr, { className: "h-4 w-4" }),
                      "Send"
                    ]
                  }
                )
              ] })
            ] })
          )
        }
      )
    }
  ) });
};
class Zt {
  constructor(t) {
    zs(this, "openai");
    this.openai = new ma({
      apiKey: t,
      dangerouslyAllowBrowser: !0
      // Allow client-side usage
    });
  }
  async generateResponse(t, n, s, i, o) {
    var r, a;
    try {
      const l = this.formatMessageHistory(n, s, i);
      l.push({
        role: "user",
        content: t
      });
      const u = ((a = (r = (await this.openai.chat.completions.create({
        model: "gpt-4",
        messages: l,
        max_tokens: 500,
        temperature: s === "liveexam" ? 0.3 : 0.7,
        stream: !1
      })).choices[0]) == null ? void 0 : r.message) == null ? void 0 : a.content) || "I apologize, but I cannot provide a response at this time.";
      return {
        success: !0,
        message: {
          id: this.generateMessageId(),
          type: "assistant",
          content: [{
            type: "text",
            content: u
          }],
          isComplete: !0,
          timestamp: Date.now(),
          chatContext: s,
          chatContextContent: i
        }
      };
    } catch (l) {
      console.error("Error generating response:", l);
      const c = l instanceof Error ? l.message : "Unknown error";
      return o && o(c), {
        success: !1,
        error: `Failed to generate response: ${c}`
      };
    }
  }
  async processVoiceMessage(t, n, s, i, o) {
    try {
      const a = (await this.openai.audio.transcriptions.create({
        file: new File([t], "audio.webm", { type: "audio/webm" }),
        model: "whisper-1"
      })).text;
      return a ? await this.generateResponse(
        a,
        i,
        n,
        s,
        o
      ) : {
        success: !1,
        error: "Voice transcription failed"
      };
    } catch (r) {
      console.error("Error processing voice message:", r);
      const a = r instanceof Error ? r.message : "Unknown error";
      return o && o(a), {
        success: !1,
        error: "Failed to process voice message"
      };
    }
  }
  formatMessageHistory(t, n, s) {
    const o = [
      {
        role: "system",
        content: this.getSystemPrompt(n, s)
      }
    ], r = t.slice(-5);
    for (const a of r) {
      const l = a.type === "assistant" ? "assistant" : "user", c = a.content.filter((u) => u.type === "text").map((u) => u.content).join(" ");
      c && o.push({
        role: l,
        content: c
      });
    }
    return o;
  }
  getSystemPrompt(t, n) {
    const s = (/* @__PURE__ */ new Date()).toISOString();
    if (t === "liveexam" && n)
      try {
        const i = JSON.parse(n);
        return `You are an AI tutor helping with exam question.
        
FIRST PRIORITY - ANALYZE USER INTENT:
Before responding, analyze if the user is declining help or saying no to assistance.
Look for patterns like "no", "nope", "noo", "no thanks", "i'm good", "don't need help", etc.
If they're declining help, respond gracefully: "Alright, let me know if you need help later!"

CRITICAL EXAM RULES (if user wants help):
1. NEVER give direct answers to the exam question
2. NEVER provide complete explanations that could be copied
3. DO provide conceptual guidance and partial explanations
4. DO use a mix of questions and guidance
5. DO help students understand the approach, not the answer

RESPONSE STYLE:
- Use encouraging, supportive tone
- Ask guiding questions to help them think
- Provide hints about the approach or methodology
- Reference relevant concepts without solving directly
- Keep responses concise and focused

CONTEXT INFORMATION:
- Exam ID: ${i.examId || "unknown"}
- Subject: ${i.subject || "unknown"}
- Time remaining: ${i.timeRemaining || "unknown"} seconds
- Current time: ${s}

Remember: Your goal is to guide learning, not provide answers. Help them discover the solution through questions and hints.`;
      } catch {
        return `You are an AI tutor helping with exam questions. Guide the student's learning without giving direct answers. Current time: ${s}.`;
      }
    return t === "support" ? `You are a helpful customer support assistant. Be friendly, professional, and helpful. Current time: ${s}.` : `You are a helpful AI assistant. Be friendly, informative, and helpful. Current time: ${s}.`;
  }
  generateMessageId() {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  // Utility method to check if API key is valid format
  static isValidApiKey(t) {
    return !!(t && t.startsWith("sk-") && t.length > 20);
  }
}
const Jd = ({
  onClose: e,
  // AI Configuration (future-proof)
  openaiApiKey: t,
  aiProvider: n,
  apiEndpoint: s,
  // Context
  chatContext: i = "general",
  chatContextContent: o = "",
  // Customization
  title: r = "Greatify AI",
  subtitle: a = "Online • Ready to help",
  welcomeMessage: l,
  theme: c = "light",
  position: u = "bottom-right",
  // Features
  enableVoice: f = !0,
  enableDragging: h = !0,
  showNewChatButton: m = !0,
  // Styling
  primaryColor: y = "#00773F",
  fontFamily: x = "Yellix, sans-serif",
  borderRadius: T = "12px",
  // Callbacks
  onMessageSent: v,
  onMessageReceived: w,
  onError: S
}) => {
  const [R, b] = ee([]), [C, I] = ee(""), [E, _] = ee(!1), [Z, te] = ee(null), [be, le] = ee(!1), [ge, j] = ee({}), [W, B] = ee(!1), [oe, we] = ee(null), [K, Ce] = ee(null), [He, me] = ee(null), [ye, _e] = ee(null), qe = re(null), Xe = re(null), Ne = re(null), wt = re(null), ce = re(null), Be = Nt((A = !0) => {
    qe.current && qe.current.scrollIntoView({
      behavior: A ? "smooth" : "auto",
      block: "end"
    });
  }, []), Kt = () => {
    if (!Xe.current) return !0;
    const { scrollTop: A, scrollHeight: F, clientHeight: D } = Xe.current;
    return A + D >= F - 100;
  };
  Pe(() => {
    R.length > 0 && Kt() && setTimeout(() => {
      Be(!0);
    }, 50);
  }, [R]), Pe(() => {
    try {
      const A = [t, n, s].filter(Boolean).length;
      if (A === 0) {
        Ce("external"), me(null);
        return;
      }
      if (A > 1) {
        me("Please provide only one AI configuration: openaiApiKey, aiProvider, or apiEndpoint");
        return;
      }
      if (t) {
        if (!Zt.isValidApiKey(t)) {
          me("Invalid OpenAI API key format");
          return;
        }
        we(new Zt(t)), Ce("openai"), me(null);
      } else if (n)
        if (n.type === "openai" && n.apiKey) {
          if (!Zt.isValidApiKey(n.apiKey)) {
            me("Invalid OpenAI API key format");
            return;
          }
          we(new Zt(n.apiKey)), Ce("openai"), me(null);
        } else if (n.type === "external")
          Ce("external"), me(null);
        else {
          me("Invalid AI provider configuration");
          return;
        }
      else s && (Ce("external"), me(null));
    } catch (A) {
      const F = A instanceof Error ? A.message : "Failed to initialize AI service";
      me(F), S && S(F);
    }
  }, [t, n, s, S]);
  const Tt = Nt(() => {
    const A = () => i === "liveexam" ? "I'm here to help you with your exam. Feel free to ask for hints or clarifications!" : i === "support" ? "Hello! I'm your support assistant. How can I help you today?" : "Hello! I'm your AI assistant. How can I help you today?", F = {
      id: lt(),
      type: "assistant",
      content: [{
        type: "text",
        content: l || A()
      }],
      isComplete: !0,
      timestamp: Date.now(),
      chatContext: i,
      chatContextContent: o
    };
    b([F]), setTimeout(() => {
      Be(!1);
    }, 100);
  }, [i, o, l, Be]);
  Pe(() => {
    K && !He && Tt();
  }, [K, He, Tt]);
  const gn = () => {
    B(!0);
  }, rt = () => {
    B(!1);
  };
  Pe(() => {
    const A = () => {
      document.body.style.overflow = "hidden";
    }, F = () => {
      document.body.style.overflow = "";
    }, D = document.getElementById("ai-chat-modal");
    return D && (D.addEventListener("mouseenter", A), D.addEventListener("mouseleave", F)), () => {
      D && (D.removeEventListener("mouseenter", A), D.removeEventListener("mouseleave", F)), document.body.style.overflow = "";
    };
  }, []);
  const Le = () => (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: !0
  }), zt = (A, F = 0) => {
    const D = [];
    for (let L = 0; L < A; L++) {
      const H = Math.abs(
        Math.sin(L * 0.4) * 0.5 + Math.sin(L * 0.12) * 0.3 + Math.sin(L * 0.88) * 0.2 + Math.random() * 0.3
      ) * 100, ne = Math.floor(H * 0.16 + 10);
      D.push({
        height: ne,
        isPlayed: L < A * F / 100
      });
    }
    return D;
  }, Pt = (A) => {
    const F = A.reduce((H, ne) => H + (ne.type === "text" ? ne.content.length : 0), 0);
    let D, L;
    return F < 100 ? (D = 50, L = 1) : F < 300 ? (D = 30, L = 2) : F < 600 ? (D = 20, L = 3) : (D = 15, L = 4), new Promise((H) => {
      let ne = 0, Ve = 0, Te = "";
      ce.current = setInterval(() => {
        if (ne < A.length) {
          const U = A[ne];
          if (U.type === "text")
            if (Ve < U.content.length) {
              const z = Math.min(Ve + L, U.content.length), k = U.content.slice(Ve, z);
              Te += k, Ve = z, b((se) => {
                const ue = [...se], Me = ue.length - 1;
                return ue[Me] && (ue[Me] = {
                  ...ue[Me],
                  content: [{
                    type: "text",
                    content: Te
                  }],
                  isComplete: !1
                }), ue;
              });
            } else
              ne++, Ve = 0;
          else U.type === "button" && (b((z) => {
            const k = [...z], se = k.length - 1;
            if (k[se]) {
              const ue = [...k[se].content || []];
              ue.push(U), k[se] = {
                ...k[se],
                content: ue,
                isComplete: !1
              };
            }
            return k;
          }), ne++);
        } else
          b((U) => {
            const z = [...U], k = z.length - 1;
            return z[k] && (z[k] = {
              ...z[k],
              isComplete: !0
            }), z;
          }), clearInterval(ce.current), _(!1), H();
      }, D);
    });
  };
  Pe(() => () => {
    ce.current && (clearInterval(ce.current), ce.current = null);
  }, []);
  const Ue = async (A, F = "text", D, L = !1) => {
    if (F === "voice" && D) {
      const Te = {
        id: lt(),
        type: "assistant",
        content: [],
        // Empty content will show loading dots
        isComplete: !1,
        timestamp: Date.now(),
        chatContext: i,
        chatContextContent: o
      };
      b((U) => [...U, Te]), _(!0);
      try {
        const U = new FormData();
        U.append("message", D.audioBlob, `voice_${D.messageId}.webm`), U.append("duration", D.duration.toString()), U.append("chat_context", i), U.append("chat_context_content", o), U.append("message_history", JSON.stringify(R.slice(-5)));
        const z = await fetch(`https://arya-backend-go68.onrender.com/api/chat_bot_v3/${lt()}`, {
          method: "POST",
          body: U
        });
        if (!z.ok)
          throw new Error("Failed to send voice message");
        const k = await z.json();
        if (k.success && k.message)
          b((se) => {
            const ue = [...se], Me = ue.length - 1;
            return Me >= 0 && ue[Me].type === "assistant" && (ue[Me].id = k.message.id, ue[Me].timestamp = k.message.timestamp), ue;
          }), await Pt([{ type: "text", content: k.message.content || "I've received your voice message. How else can I help you?" }]);
        else
          throw _(!1), new Error(k.error || "Failed to get response");
      } catch (U) {
        console.error("Error sending voice message:", U), _(!1), b((z) => {
          const k = [...z], se = k.length - 1;
          return se >= 0 && k[se].type === "assistant" && (k[se] = {
            ...k[se],
            content: [{
              type: "text",
              content: "Sorry, I encountered an error processing your voice message. Please try again."
            }],
            isComplete: !0
          }), k;
        });
      }
      return;
    }
    if (!(A || C.trim()) || E) return;
    ce.current && (clearInterval(ce.current), ce.current = null);
    const ne = {
      id: lt(),
      type: "user",
      content: [{
        type: "text",
        content: C.trim()
      }],
      isComplete: !0,
      timestamp: Date.now(),
      chatContext: i,
      chatContextContent: o
    }, Ve = {
      id: lt(),
      type: "assistant",
      content: [],
      // Empty content will show loading dots
      isComplete: !1,
      timestamp: Date.now(),
      chatContext: i,
      chatContextContent: o
    };
    b((Te) => [...Te, ne, Ve]), I(""), _(!0), setTimeout(() => {
      Be(!0);
    }, 100);
    try {
      const Te = await fetch(`https://arya-backend-go68.onrender.com/api/chat_bot_v3/${lt()}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: C.trim(),
          chat_context: i,
          chat_context_content: o,
          message_history: R.slice(-5)
          // Last 5 messages for context
        })
      });
      if (!Te.ok)
        throw new Error("Failed to send message");
      const U = await Te.json();
      if (U.success && U.message)
        b((z) => {
          const k = [...z], se = k.length - 1;
          return se >= 0 && k[se].type === "assistant" && (k[se].id = U.message.id, k[se].timestamp = U.message.timestamp), k;
        }), await Pt(U.message.content);
      else
        throw _(!1), new Error(U.error || "Failed to get response");
    } catch (Te) {
      console.error("Error sending message:", Te), _(!1), b((U) => {
        const z = [...U], k = z.length - 1;
        return k >= 0 && z[k].type === "assistant" && (z[k] = {
          ...z[k],
          content: [{
            type: "text",
            content: "Sorry, I encountered an error. Please try again."
          }],
          isComplete: !0
        }), z;
      });
    }
  }, yn = (A, F) => {
    if (le(!1), !A) {
      console.log("🎤 Voice recording canceled");
      return;
    }
    console.log("🎤 Received voice message:", { size: A.size, duration: F });
    const D = URL.createObjectURL(A), L = `voice_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`, H = {
      id: L,
      type: "user",
      content: [],
      isComplete: !0,
      timestamp: Date.now(),
      voiceData: {
        duration: F,
        audioUrl: D,
        progress: 0,
        status: "completed",
        transcription: void 0
      }
    };
    b((ne) => [...ne, H]), j((ne) => ({ ...ne, [L]: 0 })), setTimeout(() => {
      Be(!0);
    }, 100), Ue("", "voice", { audioBlob: A, duration: F, messageId: L });
  }, vn = (A) => {
    if (console.log("🔊 Toggle play voice message, messageId:", A), console.log("🔊 Currently playing:", Z), Z === A)
      console.log("⏸️ Pausing currently playing audio"), ye && (console.log("⏸️ Pausing audio element"), ye.pause()), te(null), Ne.current && clearInterval(Ne.current);
    else {
      console.log("▶️ Starting new audio playback"), ye && (console.log("⏹️ Stopping previous audio"), ye.pause(), ye.currentTime = 0), Z !== null && Ne.current && clearInterval(Ne.current), console.log("🔍 Looking for message with ID:", A), console.log("🔍 Total messages:", R.length);
      const F = R.find((L) => L.id === A);
      if (console.log("🔍 Found message:", F), !F || !F.voiceData) {
        console.log("❌ No message or voice data found");
        return;
      }
      console.log("🔊 Voice data:", F.voiceData), console.log("🔊 Audio URL:", F.voiceData.audioUrl);
      const D = new Audio(F.voiceData.audioUrl);
      console.log("🔊 Audio element created:", D), _e(D), te(A), D.onloadedmetadata = () => {
        console.log("✅ Audio metadata loaded");
        const L = D.duration;
        console.log("⏱️ Audio duration:", L, "seconds"), D.ontimeupdate = () => {
          const H = D.currentTime / L * 100;
          console.log("⏱️ Playback progress:", H.toFixed(1) + "%"), j((ne) => ({ ...ne, [A]: H }));
        }, D.onended = () => {
          console.log("✅ Audio playback ended"), te(null), j((H) => ({ ...H, [A]: 0 })), _e(null);
        }, D.onerror = (H) => {
          console.error("❌ Audio error event:", H), console.error("❌ Audio error details:", {
            error: D.error,
            networkState: D.networkState,
            readyState: D.readyState,
            src: D.src
          }), te(null), _e(null), console.error("Error playing voice message");
        }, D.oncanplay = () => {
          console.log("✅ Audio can start playing");
        }, D.oncanplaythrough = () => {
          console.log("✅ Audio can play through without buffering");
        }, console.log("▶️ Starting audio playback..."), D.play().then(() => {
          console.log("✅ Audio playback started successfully");
        }).catch((H) => {
          console.error("❌ Error starting audio playback:", H), te(null), _e(null), console.error("Could not play voice message");
        });
      }, D.onloadstart = () => {
        console.log("🔄 Audio load started");
      }, D.onloadeddata = () => {
        console.log("📥 Audio data loaded");
      };
    }
  }, St = (A) => {
    A.key === "Enter" && !A.shiftKey && (A.preventDefault(), Ue());
  }, xn = () => {
    ce.current && (clearInterval(ce.current), ce.current = null), ye && (ye.pause(), ye.currentTime = 0, _e(null)), le(!1), b([]), I(""), _(!1), te(null), j({}), Tt(), setTimeout(() => {
      Be(!1);
    }, 100);
  };
  return Pe(() => () => {
    ye && (ye.pause(), _e(null)), R.forEach((A) => {
      A.voiceData && A.voiceData.audioUrl && A.voiceData.audioUrl.startsWith("blob:") && URL.revokeObjectURL(A.voiceData.audioUrl);
    });
  }, []), /* @__PURE__ */ p.jsx(
    ua,
    {
      onStart: gn,
      onStop: rt,
      handle: ".draggable-handle",
      cancel: ".no-drag",
      bounds: "parent",
      defaultPosition: { x: 0, y: 0 },
      children: /* @__PURE__ */ p.jsx(
        "div",
        {
          className: `fixed z-[999999] bottom-14 right-5 ${W ? "cursor-grabbing" : "cursor-grab"}`,
          style: { fontFamily: "Yellix, sans-serif" },
          id: "ai-chat-modal",
          children: /* @__PURE__ */ p.jsx("div", { className: "w-[500px] min-h-[400px] h-[85vh] relative", children: /* @__PURE__ */ p.jsxs("div", { className: "h-full w-full flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-GreatifyNeutral-200/50 bg-white", children: [
            /* @__PURE__ */ p.jsxs(
              "div",
              {
                style: {
                  background: "linear-gradient(135deg, #00373A 0%, #00773F 100%)",
                  boxShadow: "0 4px 30px rgba(0, 55, 58, 0.1)"
                },
                className: "flex items-center justify-between px-4 py-3 relative z-10 draggable-handle",
                children: [
                  /* @__PURE__ */ p.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ p.jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ p.jsx("div", { className: "w-8 h-8 rounded-lg bg-white/10 backdrop-blur-xl flex items-center justify-center", children: /* @__PURE__ */ p.jsx(Ys, { className: "h-5 w-5 text-white" }) }),
                      /* @__PURE__ */ p.jsx("div", { className: "absolute -bottom-1 -right-1 w-3 h-3 bg-GreatifyGreen-500 rounded-full border-2 border-white" })
                    ] }),
                    /* @__PURE__ */ p.jsxs("div", { className: "flex flex-col", children: [
                      /* @__PURE__ */ p.jsxs("span", { className: "text-white/90 text-base font-semibold", children: [
                        "Greatify AI",
                        i === "liveexam" && /* @__PURE__ */ p.jsx("span", { className: "text-white/60 text-xs ml-2", children: "• Exam Mode" })
                      ] }),
                      /* @__PURE__ */ p.jsx("span", { className: "text-white/60 text-[11px]", children: "Online • Ready to help" })
                    ] })
                  ] }),
                  /* @__PURE__ */ p.jsxs("div", { className: "flex items-center gap-2", children: [
                    R.length > 0 && /* @__PURE__ */ p.jsx(
                      "button",
                      {
                        onClick: xn,
                        className: "bg-white/10 backdrop-blur-sm font-medium text-sm text-white py-1 px-3 rounded-md hover:bg-white/20 transition-all duration-200 no-drag",
                        children: "New Chat"
                      }
                    ),
                    /* @__PURE__ */ p.jsx(
                      "button",
                      {
                        onClick: e,
                        className: "w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/10 text-GreatifyGreen-500 transition-all duration-200 no-drag",
                        children: /* @__PURE__ */ p.jsx(On, { className: "h-5 w-5 stroke-GreatifyGreen-500 stroke-2" })
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ p.jsx(
              "div",
              {
                ref: Xe,
                className: "flex-1 p-4 overflow-y-auto flex flex-col gap-4 bg-gray-50 min-h-0",
                children: /* @__PURE__ */ p.jsxs("div", { className: "", children: [
                  R.map((A, F) => {
                    const D = A.id || `message_${F}_${Date.now()}`;
                    return A.voiceData ? /* @__PURE__ */ p.jsx("div", { className: "flex mb-3 justify-end", children: /* @__PURE__ */ p.jsxs("div", { className: "max-w-[85%]", children: [
                      /* @__PURE__ */ p.jsx("div", { className: "bg-GreatifyGreen-600 py-2 px-3 rounded-lg w-56 overflow-hidden", children: /* @__PURE__ */ p.jsxs("div", { className: "flex items-center", children: [
                        /* @__PURE__ */ p.jsx(
                          "button",
                          {
                            className: "w-8 h-8 rounded-lg bg-white/20 flex-shrink-0 flex items-center justify-center mr-3 hover:bg-white/30 transition-all duration-200",
                            onClick: () => {
                              console.log(
                                "🔊 Voice message play button clicked for messageId:",
                                D
                              ), vn(D);
                            },
                            children: Z === D ? /* @__PURE__ */ p.jsx(pr, { className: "h-3 w-3 text-white" }) : /* @__PURE__ */ p.jsx(Fn, { className: "h-3 w-3 text-white" })
                          }
                        ),
                        /* @__PURE__ */ p.jsx("div", { className: "flex-1 h-6 flex items-center overflow-hidden", children: zt(24, ge[D] || 0).map((L, H) => /* @__PURE__ */ p.jsx(
                          "div",
                          {
                            className: `w-0.5 mx-0.5 rounded-full ${L.isPlayed ? "bg-white" : "bg-white/40"}`,
                            style: {
                              height: `${L.height * 0.6}px`
                            }
                          },
                          H
                        )) })
                      ] }) }),
                      /* @__PURE__ */ p.jsx("div", { className: "text-[10px] text-GreatifyNeutral-400 mt-2 text-right", children: Le() })
                    ] }) }, D) : /* @__PURE__ */ p.jsx("div", { className: `flex mb-3 mt-4 ${A.type === "assistant" ? "justify-start" : "justify-end"}`, children: A.type === "assistant" ? /* @__PURE__ */ p.jsxs("div", { className: "flex gap-2 max-w-[85%]", children: [
                      /* @__PURE__ */ p.jsx("div", { className: "w-8 h-8 rounded-full bg-GreatifyGreen-600 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ p.jsx(Ys, { className: "h-4 w-4 text-white stroke-2" }) }),
                      /* @__PURE__ */ p.jsxs("div", { children: [
                        /* @__PURE__ */ p.jsx("div", { className: "bg-white text-GreatifyNeutral-900 border border-GreatifyNeutral-200/50 py-2 px-3 rounded-lg text-sm leading-relaxed", children: A.content.length === 0 ? /* @__PURE__ */ p.jsx("div", { className: "flex items-center", children: /* @__PURE__ */ p.jsxs("div", { className: "flex gap-1.5", children: [
                          /* @__PURE__ */ p.jsx(
                            "div",
                            {
                              className: "h-2 w-2 bg-GreatifyGreen-600 rounded-full animate-bounce",
                              style: { animationDelay: "0ms" }
                            }
                          ),
                          /* @__PURE__ */ p.jsx(
                            "div",
                            {
                              className: "h-2 w-2 bg-GreatifyGreen-600 rounded-full animate-bounce",
                              style: { animationDelay: "200ms" }
                            }
                          ),
                          /* @__PURE__ */ p.jsx(
                            "div",
                            {
                              className: "h-2 w-2 bg-GreatifyGreen-600 rounded-full animate-bounce",
                              style: { animationDelay: "400ms" }
                            }
                          )
                        ] }) }) : /* @__PURE__ */ p.jsx("div", { className: "whitespace-pre-line", children: A.content.map((L, H) => /* @__PURE__ */ p.jsxs(ss.Fragment, { children: [
                          L.type === "text" && /* @__PURE__ */ p.jsx(
                            "span",
                            {
                              dangerouslySetInnerHTML: {
                                __html: L.content
                              }
                            }
                          ),
                          L.type === "button" && /* @__PURE__ */ p.jsx(
                            "a",
                            {
                              href: L.link,
                              className: "inline-flex items-center px-3 py-2 bg-GreatifyGreen-500 text-white rounded-md hover:bg-GreatifyGreen-600 transition-colors duration-200 mt-4",
                              children: L.content
                            }
                          )
                        ] }, H)) }) }),
                        /* @__PURE__ */ p.jsx("div", { className: "text-[10px] text-GreatifyNeutral-500 mt-2 text-right", children: Le() })
                      ] })
                    ] }) : /* @__PURE__ */ p.jsxs("div", { className: "max-w-[85%]", children: [
                      /* @__PURE__ */ p.jsx("div", { className: "bg-GreatifyGreen-600 text-white py-2 px-3 rounded-lg text-sm leading-relaxed", children: A.content.length > 0 && A.content[0].content }),
                      /* @__PURE__ */ p.jsx("div", { className: "text-[10px] text-GreatifyNeutral-400 mt-2 text-right", children: Le() })
                    ] }) }, D);
                  }),
                  /* @__PURE__ */ p.jsx(
                    "div",
                    {
                      ref: qe,
                      style: { height: "1px" }
                    }
                  )
                ] })
              }
            ),
            /* @__PURE__ */ p.jsxs("div", { className: "p-4 border-t border-GreatifyNeutral-200/50 relative bg-white sticky bottom-0", children: [
              /* @__PURE__ */ p.jsxs(
                "form",
                {
                  onSubmit: (A) => {
                    A.preventDefault(), Ue();
                  },
                  className: "flex items-center bg-gray-100 rounded-lg px-2 py-1 border border-gray-300",
                  children: [
                    /* @__PURE__ */ p.jsx(
                      "textarea",
                      {
                        ref: wt,
                        value: C,
                        onChange: (A) => I(A.target.value),
                        onKeyPress: St,
                        className: "flex-1 bg-transparent border-none py-2 px-2 text-sm resize-none min-h-8 max-h-20 overflow-y-auto focus:outline-none text-GreatifyNeutral-900 placeholder-GreatifyNeutral-400 no-drag",
                        placeholder: "Type a message...",
                        rows: 1,
                        disabled: E
                      }
                    ),
                    /* @__PURE__ */ p.jsxs("div", { className: "flex items-center justify-center gap-2 pl-2", children: [
                      /* @__PURE__ */ p.jsx(
                        "button",
                        {
                          type: "button",
                          className: "w-8 h-8 rounded-md flex items-center justify-center text-GreatifyNeutral-500 hover:bg-GreatifyNeutral-200/50 transition-all duration-200 no-drag",
                          onClick: () => le(!0),
                          disabled: E,
                          children: /* @__PURE__ */ p.jsx(ha, { className: "h-4 w-4" })
                        }
                      ),
                      /* @__PURE__ */ p.jsx(
                        "button",
                        {
                          type: "submit",
                          disabled: !C.trim() || E,
                          className: "w-8 h-8 rounded-md flex items-center justify-center bg-GreatifyGreen-600 text-white hover:opacity-90 transition-all duration-200 no-drag disabled:opacity-50 disabled:cursor-not-allowed",
                          children: /* @__PURE__ */ p.jsx(gr, { className: "h-4 w-4" })
                        }
                      )
                    ] })
                  ]
                }
              ),
              be && /* @__PURE__ */ p.jsx(
                Wd,
                {
                  onSendVoiceMessage: yn,
                  disabled: E
                }
              )
            ] })
          ] }) })
        }
      )
    }
  );
};
export {
  Jd as AIChat,
  Zt as OpenAIService,
  Jd as default
};
//# sourceMappingURL=index.esm.js.map
