var na = Object.defineProperty;
var sa = (e, t, n) => t in e ? na(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var ei = (e, t, n) => sa(e, typeof t != "symbol" ? t + "" : t, n);
import * as ys from "react";
import vs, { createContext as Dt, useRef as re, useId as xs, useContext as he, useInsertionEffect as wr, useCallback as Yt, useMemo as ft, useEffect as Te, Children as ia, isValidElement as ra, useLayoutEffect as oa, useState as te, forwardRef as aa, Fragment as Tr, createElement as la, Component as ca } from "react";
import ua from "react-draggable";
import { XMarkIcon as Jn, StopIcon as da, PlayIcon as Qn, PauseIcon as Pr, TrashIcon as fa, PaperAirplaneIcon as Sr, ChatBubbleLeftIcon as ti, MicrophoneIcon as ha } from "@heroicons/react/24/outline";
import { v4 as bt } from "uuid";
import ma from "openai";
var es = { exports: {} }, Ot = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ni;
function pa() {
  if (ni) return Ot;
  ni = 1;
  var e = vs, t = Symbol.for("react.element"), n = Symbol.for("react.fragment"), s = Object.prototype.hasOwnProperty, i = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, o = { key: !0, ref: !0, __self: !0, __source: !0 };
  function r(a, l, c) {
    var u, f = {}, h = null, m = null;
    c !== void 0 && (h = "" + c), l.key !== void 0 && (h = "" + l.key), l.ref !== void 0 && (m = l.ref);
    for (u in l) s.call(l, u) && !o.hasOwnProperty(u) && (f[u] = l[u]);
    if (a && a.defaultProps) for (u in l = a.defaultProps, l) f[u] === void 0 && (f[u] = l[u]);
    return { $$typeof: t, type: a, key: h, ref: m, props: f, _owner: i.current };
  }
  return Ot.Fragment = n, Ot.jsx = r, Ot.jsxs = r, Ot;
}
var _t = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var si;
function ga() {
  return si || (si = 1, process.env.NODE_ENV !== "production" && function() {
    var e = vs, t = Symbol.for("react.element"), n = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), r = Symbol.for("react.provider"), a = Symbol.for("react.context"), l = Symbol.for("react.forward_ref"), c = Symbol.for("react.suspense"), u = Symbol.for("react.suspense_list"), f = Symbol.for("react.memo"), h = Symbol.for("react.lazy"), m = Symbol.for("react.offscreen"), v = Symbol.iterator, g = "@@iterator";
    function w(d) {
      if (d === null || typeof d != "object")
        return null;
      var y = v && d[v] || d[g];
      return typeof y == "function" ? y : null;
    }
    var x = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function b(d) {
      {
        for (var y = arguments.length, P = new Array(y > 1 ? y - 1 : 0), M = 1; M < y; M++)
          P[M - 1] = arguments[M];
        A("error", d, P);
      }
    }
    function A(d, y, P) {
      {
        var M = x.ReactDebugCurrentFrame, G = M.getStackAddendum();
        G !== "" && (y += "%s", P = P.concat([G]));
        var W = P.map(function(_) {
          return String(_);
        });
        W.unshift("Warning: " + y), Function.prototype.apply.call(console[d], console, W);
      }
    }
    var R = !1, T = !1, V = !1, F = !1, D = !1, Y;
    Y = Symbol.for("react.module.reference");
    function oe(d) {
      return !!(typeof d == "string" || typeof d == "function" || d === s || d === o || D || d === i || d === c || d === u || F || d === m || R || T || V || typeof d == "object" && d !== null && (d.$$typeof === h || d.$$typeof === f || d.$$typeof === r || d.$$typeof === a || d.$$typeof === l || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      d.$$typeof === Y || d.getModuleId !== void 0));
    }
    function le(d, y, P) {
      var M = d.displayName;
      if (M)
        return M;
      var G = y.displayName || y.name || "";
      return G !== "" ? P + "(" + G + ")" : P;
    }
    function Se(d) {
      return d.displayName || "Context";
    }
    function pe(d) {
      if (d == null)
        return null;
      if (typeof d.tag == "number" && b("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof d == "function")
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
            var y = d;
            return Se(y) + ".Consumer";
          case r:
            var P = d;
            return Se(P._context) + ".Provider";
          case l:
            return le(d, d.render, "ForwardRef");
          case f:
            var M = d.displayName || null;
            return M !== null ? M : pe(d.type) || "Memo";
          case h: {
            var G = d, W = G._payload, _ = G._init;
            try {
              return pe(_(W));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var ye = Object.assign, j = 0, K, U, $, ce, k, Ge, J;
    function ve() {
    }
    ve.__reactDisabledLog = !0;
    function ue() {
      {
        if (j === 0) {
          K = console.log, U = console.info, $ = console.warn, ce = console.error, k = console.group, Ge = console.groupCollapsed, J = console.groupEnd;
          var d = {
            configurable: !0,
            enumerable: !0,
            value: ve,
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
    function et() {
      {
        if (j--, j === 0) {
          var d = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: ye({}, d, {
              value: K
            }),
            info: ye({}, d, {
              value: U
            }),
            warn: ye({}, d, {
              value: $
            }),
            error: ye({}, d, {
              value: ce
            }),
            group: ye({}, d, {
              value: k
            }),
            groupCollapsed: ye({}, d, {
              value: Ge
            }),
            groupEnd: ye({}, d, {
              value: J
            })
          });
        }
        j < 0 && b("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var tt = x.ReactCurrentDispatcher, Oe;
    function Ae(d, y, P) {
      {
        if (Oe === void 0)
          try {
            throw Error();
          } catch (G) {
            var M = G.stack.trim().match(/\n( *(at )?)/);
            Oe = M && M[1] || "";
          }
        return `
` + Oe + d;
      }
    }
    var We = !1, je;
    {
      var Vn = typeof WeakMap == "function" ? WeakMap : Map;
      je = new Vn();
    }
    function mt(d, y) {
      if (!d || We)
        return "";
      {
        var P = je.get(d);
        if (P !== void 0)
          return P;
      }
      var M;
      We = !0;
      var G = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var W;
      W = tt.current, tt.current = null, ue();
      try {
        if (y) {
          var _ = function() {
            throw Error();
          };
          if (Object.defineProperty(_.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(_, []);
            } catch (we) {
              M = we;
            }
            Reflect.construct(d, [], _);
          } else {
            try {
              _.call();
            } catch (we) {
              M = we;
            }
            d.call(_.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (we) {
            M = we;
          }
          d();
        }
      } catch (we) {
        if (we && M && typeof we.stack == "string") {
          for (var L = we.stack.split(`
`), ge = M.stack.split(`
`), Q = L.length - 1, ie = ge.length - 1; Q >= 1 && ie >= 0 && L[Q] !== ge[ie]; )
            ie--;
          for (; Q >= 1 && ie >= 0; Q--, ie--)
            if (L[Q] !== ge[ie]) {
              if (Q !== 1 || ie !== 1)
                do
                  if (Q--, ie--, ie < 0 || L[Q] !== ge[ie]) {
                    var De = `
` + L[Q].replace(" at new ", " at ");
                    return d.displayName && De.includes("<anonymous>") && (De = De.replace("<anonymous>", d.displayName)), typeof d == "function" && je.set(d, De), De;
                  }
                while (Q >= 1 && ie >= 0);
              break;
            }
        }
      } finally {
        We = !1, tt.current = W, et(), Error.prepareStackTrace = G;
      }
      var xt = d ? d.displayName || d.name : "", ot = xt ? Ae(xt) : "";
      return typeof d == "function" && je.set(d, ot), ot;
    }
    function Mn(d, y, P) {
      return mt(d, !1);
    }
    function pt(d) {
      var y = d.prototype;
      return !!(y && y.isReactComponent);
    }
    function gt(d, y, P) {
      if (d == null)
        return "";
      if (typeof d == "function")
        return mt(d, pt(d));
      if (typeof d == "string")
        return Ae(d);
      switch (d) {
        case c:
          return Ae("Suspense");
        case u:
          return Ae("SuspenseList");
      }
      if (typeof d == "object")
        switch (d.$$typeof) {
          case l:
            return Mn(d.render);
          case f:
            return gt(d.type, y, P);
          case h: {
            var M = d, G = M._payload, W = M._init;
            try {
              return gt(W(G), y, P);
            } catch {
            }
          }
        }
      return "";
    }
    var Ke = Object.prototype.hasOwnProperty, jn = {}, kt = x.ReactDebugCurrentFrame;
    function nt(d) {
      if (d) {
        var y = d._owner, P = gt(d.type, d._source, y ? y.type : null);
        kt.setExtraStackFrame(P);
      } else
        kt.setExtraStackFrame(null);
    }
    function st(d, y, P, M, G) {
      {
        var W = Function.call.bind(Ke);
        for (var _ in d)
          if (W(d, _)) {
            var L = void 0;
            try {
              if (typeof d[_] != "function") {
                var ge = Error((M || "React class") + ": " + P + " type `" + _ + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof d[_] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw ge.name = "Invariant Violation", ge;
              }
              L = d[_](y, _, M, P, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (Q) {
              L = Q;
            }
            L && !(L instanceof Error) && (nt(G), b("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", M || "React class", P, _, typeof L), nt(null)), L instanceof Error && !(L.message in jn) && (jn[L.message] = !0, nt(G), b("Failed %s type: %s", P, L.message), nt(null));
          }
      }
    }
    var rn = Array.isArray;
    function xe(d) {
      return rn(d);
    }
    function Ce(d) {
      {
        var y = typeof Symbol == "function" && Symbol.toStringTag, P = y && d[Symbol.toStringTag] || d.constructor.name || "Object";
        return P;
      }
    }
    function ze(d) {
      try {
        return yt(d), !1;
      } catch {
        return !0;
      }
    }
    function yt(d) {
      return "" + d;
    }
    function vt(d) {
      if (ze(d))
        return b("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", Ce(d)), yt(d);
    }
    var it = x.ReactCurrentOwner, kn = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, be, _e;
    function In(d) {
      if (Ke.call(d, "ref")) {
        var y = Object.getOwnPropertyDescriptor(d, "ref").get;
        if (y && y.isReactWarning)
          return !1;
      }
      return d.ref !== void 0;
    }
    function It(d) {
      if (Ke.call(d, "key")) {
        var y = Object.getOwnPropertyDescriptor(d, "key").get;
        if (y && y.isReactWarning)
          return !1;
      }
      return d.key !== void 0;
    }
    function Nn(d, y) {
      typeof d.ref == "string" && it.current;
    }
    function Ln(d, y) {
      {
        var P = function() {
          be || (be = !0, b("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", y));
        };
        P.isReactWarning = !0, Object.defineProperty(d, "key", {
          get: P,
          configurable: !0
        });
      }
    }
    function Nt(d, y) {
      {
        var P = function() {
          _e || (_e = !0, b("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", y));
        };
        P.isReactWarning = !0, Object.defineProperty(d, "ref", {
          get: P,
          configurable: !0
        });
      }
    }
    var Fn = function(d, y, P, M, G, W, _) {
      var L = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: t,
        // Built-in properties that belong on the element
        type: d,
        key: y,
        ref: P,
        props: _,
        // Record the component responsible for creating this element.
        _owner: W
      };
      return L._store = {}, Object.defineProperty(L._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(L, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: M
      }), Object.defineProperty(L, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: G
      }), Object.freeze && (Object.freeze(L.props), Object.freeze(L)), L;
    };
    function on(d, y, P, M, G) {
      {
        var W, _ = {}, L = null, ge = null;
        P !== void 0 && (vt(P), L = "" + P), It(y) && (vt(y.key), L = "" + y.key), In(y) && (ge = y.ref, Nn(y, G));
        for (W in y)
          Ke.call(y, W) && !kn.hasOwnProperty(W) && (_[W] = y[W]);
        if (d && d.defaultProps) {
          var Q = d.defaultProps;
          for (W in Q)
            _[W] === void 0 && (_[W] = Q[W]);
        }
        if (L || ge) {
          var ie = typeof d == "function" ? d.displayName || d.name || "Unknown" : d;
          L && Ln(_, ie), ge && Nt(_, ie);
        }
        return Fn(d, L, ge, G, M, it.current, _);
      }
    }
    var rt = x.ReactCurrentOwner, an = x.ReactDebugCurrentFrame;
    function He(d) {
      if (d) {
        var y = d._owner, P = gt(d.type, d._source, y ? y.type : null);
        an.setExtraStackFrame(P);
      } else
        an.setExtraStackFrame(null);
    }
    var Lt;
    Lt = !1;
    function Ft(d) {
      return typeof d == "object" && d !== null && d.$$typeof === t;
    }
    function S() {
      {
        if (rt.current) {
          var d = pe(rt.current.type);
          if (d)
            return `

Check the render method of \`` + d + "`.";
        }
        return "";
      }
    }
    function N(d) {
      return "";
    }
    var E = {};
    function O(d) {
      {
        var y = S();
        if (!y) {
          var P = typeof d == "string" ? d : d.displayName || d.name;
          P && (y = `

Check the top-level render call using <` + P + ">.");
        }
        return y;
      }
    }
    function q(d, y) {
      {
        if (!d._store || d._store.validated || d.key != null)
          return;
        d._store.validated = !0;
        var P = O(y);
        if (E[P])
          return;
        E[P] = !0;
        var M = "";
        d && d._owner && d._owner !== rt.current && (M = " It was passed a child from " + pe(d._owner.type) + "."), He(d), b('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', P, M), He(null);
      }
    }
    function ne(d, y) {
      {
        if (typeof d != "object")
          return;
        if (xe(d))
          for (var P = 0; P < d.length; P++) {
            var M = d[P];
            Ft(M) && q(M, y);
          }
        else if (Ft(d))
          d._store && (d._store.validated = !0);
        else if (d) {
          var G = w(d);
          if (typeof G == "function" && G !== d.entries)
            for (var W = G.call(d), _; !(_ = W.next()).done; )
              Ft(_.value) && q(_.value, y);
        }
      }
    }
    function Be(d) {
      {
        var y = d.type;
        if (y == null || typeof y == "string")
          return;
        var P;
        if (typeof y == "function")
          P = y.propTypes;
        else if (typeof y == "object" && (y.$$typeof === l || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        y.$$typeof === f))
          P = y.propTypes;
        else
          return;
        if (P) {
          var M = pe(y);
          st(P, d.props, "prop", M, d);
        } else if (y.PropTypes !== void 0 && !Lt) {
          Lt = !0;
          var G = pe(y);
          b("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", G || "Unknown");
        }
        typeof y.getDefaultProps == "function" && !y.getDefaultProps.isReactClassApproved && b("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function Re(d) {
      {
        for (var y = Object.keys(d.props), P = 0; P < y.length; P++) {
          var M = y[P];
          if (M !== "children" && M !== "key") {
            He(d), b("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", M), He(null);
            break;
          }
        }
        d.ref !== null && (He(d), b("Invalid attribute `ref` supplied to `React.Fragment`."), He(null));
      }
    }
    var B = {};
    function z(d, y, P, M, G, W) {
      {
        var _ = oe(d);
        if (!_) {
          var L = "";
          (d === void 0 || typeof d == "object" && d !== null && Object.keys(d).length === 0) && (L += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var ge = N();
          ge ? L += ge : L += S();
          var Q;
          d === null ? Q = "null" : xe(d) ? Q = "array" : d !== void 0 && d.$$typeof === t ? (Q = "<" + (pe(d.type) || "Unknown") + " />", L = " Did you accidentally export a JSX literal instead of a component?") : Q = typeof d, b("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", Q, L);
        }
        var ie = on(d, y, P, G, W);
        if (ie == null)
          return ie;
        if (_) {
          var De = y.children;
          if (De !== void 0)
            if (M)
              if (xe(De)) {
                for (var xt = 0; xt < De.length; xt++)
                  ne(De[xt], d);
                Object.freeze && Object.freeze(De);
              } else
                b("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              ne(De, d);
        }
        if (Ke.call(y, "key")) {
          var ot = pe(d), we = Object.keys(y).filter(function(ta) {
            return ta !== "key";
          }), On = we.length > 0 ? "{key: someKey, " + we.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!B[ot + On]) {
            var ea = we.length > 0 ? "{" + we.join(": ..., ") + ": ...}" : "{}";
            b(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, On, ot, ea, ot), B[ot + On] = !0;
          }
        }
        return d === s ? Re(ie) : Be(ie), ie;
      }
    }
    function I(d, y, P) {
      return z(d, y, P, !0);
    }
    function se(d, y, P) {
      return z(d, y, P, !1);
    }
    var de = se, Ie = I;
    _t.Fragment = s, _t.jsx = de, _t.jsxs = Ie;
  }()), _t;
}
process.env.NODE_ENV === "production" ? es.exports = pa() : es.exports = ga();
var p = es.exports;
const bs = Dt({});
function ws(e) {
  const t = re(null);
  return t.current === null && (t.current = e()), t.current;
}
const Pn = Dt(null), Ts = Dt({
  transformPagePoint: (e) => e,
  isStatic: !1,
  reducedMotion: "never"
});
class ya extends ys.Component {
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
  const n = xs(), s = re(null), i = re({
    width: 0,
    height: 0,
    top: 0,
    left: 0
  }), { nonce: o } = he(Ts);
  return wr(() => {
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
  }, [t]), p.jsx(ya, { isPresent: t, childRef: s, sizeRef: i, children: ys.cloneElement(e, { ref: s }) });
}
const xa = ({ children: e, initial: t, isPresent: n, onExitComplete: s, custom: i, presenceAffectsLayout: o, mode: r }) => {
  const a = ws(ba), l = xs(), c = Yt((f) => {
    a.set(f, !0);
    for (const h of a.values())
      if (!h)
        return;
    s && s();
  }, [a, s]), u = ft(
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
  return ft(() => {
    a.forEach((f, h) => a.set(h, !1));
  }, [n]), ys.useEffect(() => {
    !n && !a.size && s && s();
  }, [n]), r === "popLayout" && (e = p.jsx(va, { isPresent: n, children: e })), p.jsx(Pn.Provider, { value: u, children: e });
};
function ba() {
  return /* @__PURE__ */ new Map();
}
function Ar(e = !0) {
  const t = he(Pn);
  if (t === null)
    return [!0, null];
  const { isPresent: n, onExitComplete: s, register: i } = t, o = xs();
  Te(() => {
    e && i(o);
  }, [e]);
  const r = Yt(() => e && s && s(o), [o, s, e]);
  return !n && s ? [!1, r] : [!0];
}
const ln = (e) => e.key || "";
function ii(e) {
  const t = [];
  return ia.forEach(e, (n) => {
    ra(n) && t.push(n);
  }), t;
}
const Ps = typeof window < "u", Rr = Ps ? oa : Te, wa = ({ children: e, custom: t, initial: n = !0, onExitComplete: s, presenceAffectsLayout: i = !0, mode: o = "sync", propagate: r = !1 }) => {
  const [a, l] = Ar(r), c = ft(() => ii(e), [e]), u = r && !a ? [] : c.map(ln), f = re(!0), h = re(c), m = ws(() => /* @__PURE__ */ new Map()), [v, g] = te(c), [w, x] = te(c);
  Rr(() => {
    f.current = !1, h.current = c;
    for (let R = 0; R < w.length; R++) {
      const T = ln(w[R]);
      u.includes(T) ? m.delete(T) : m.get(T) !== !0 && m.set(T, !1);
    }
  }, [w, u.length, u.join("-")]);
  const b = [];
  if (c !== v) {
    let R = [...c];
    for (let T = 0; T < w.length; T++) {
      const V = w[T], F = ln(V);
      u.includes(F) || (R.splice(T, 0, V), b.push(V));
    }
    o === "wait" && b.length && (R = b), x(ii(R)), g(c);
    return;
  }
  process.env.NODE_ENV !== "production" && o === "wait" && w.length > 1 && console.warn(`You're attempting to animate multiple children within AnimatePresence, but its mode is set to "wait". This will lead to odd visual behaviour.`);
  const { forceRender: A } = he(bs);
  return p.jsx(p.Fragment, { children: w.map((R) => {
    const T = ln(R), V = r && !a ? !1 : c === w || u.includes(T), F = () => {
      if (m.has(T))
        m.set(T, !0);
      else
        return;
      let D = !0;
      m.forEach((Y) => {
        Y || (D = !1);
      }), D && (A == null || A(), x(h.current), r && (l == null || l()), s && s());
    };
    return p.jsx(xa, { isPresent: V, initial: !f.current || n ? void 0 : !1, custom: V ? void 0 : t, presenceAffectsLayout: i, mode: o, onExitComplete: V ? void 0 : F, children: R }, T);
  }) });
}, Pe = /* @__NO_SIDE_EFFECTS__ */ (e) => e;
let Vt = Pe, Xe = Pe;
process.env.NODE_ENV !== "production" && (Vt = (e, t) => {
  !e && typeof console < "u" && console.warn(t);
}, Xe = (e, t) => {
  if (!e)
    throw new Error(t);
});
// @__NO_SIDE_EFFECTS__
function Ss(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const Rt = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
  const s = t - e;
  return s === 0 ? 1 : (n - e) / s;
}, Ne = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, Ue = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, Ta = {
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
const cn = [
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
function Er(e, t) {
  let n = !1, s = !0;
  const i = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, o = () => n = !0, r = cn.reduce((x, b) => (x[b] = Pa(o), x), {}), { read: a, resolveKeyframes: l, update: c, preRender: u, render: f, postRender: h } = r, m = () => {
    const x = performance.now();
    n = !1, i.delta = s ? 1e3 / 60 : Math.max(Math.min(x - i.timestamp, Sa), 1), i.timestamp = x, i.isProcessing = !0, a.process(i), l.process(i), c.process(i), u.process(i), f.process(i), h.process(i), i.isProcessing = !1, n && t && (s = !1, e(m));
  }, v = () => {
    n = !0, s = !0, i.isProcessing || e(m);
  };
  return { schedule: cn.reduce((x, b) => {
    const A = r[b];
    return x[b] = (R, T = !1, V = !1) => (n || v(), A.schedule(R, T, V)), x;
  }, {}), cancel: (x) => {
    for (let b = 0; b < cn.length; b++)
      r[cn[b]].cancel(x);
  }, state: i, steps: r };
}
const { schedule: H, cancel: Ze, state: ae, steps: _n } = Er(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Pe, !0), Cr = Dt({ strict: !1 }), ri = {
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
}, Et = {};
for (const e in ri)
  Et[e] = {
    isEnabled: (t) => ri[e].some((n) => !!t[n])
  };
function Aa(e) {
  for (const t in e)
    Et[t] = {
      ...Et[t],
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
function gn(e) {
  return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || Ra.has(e);
}
let Dr = (e) => !gn(e);
function Ea(e) {
  e && (Dr = (t) => t.startsWith("on") ? !gn(t) : e(t));
}
try {
  Ea(require("@emotion/is-prop-valid").default);
} catch {
}
function Ca(e, t, n) {
  const s = {};
  for (const i in e)
    i === "values" && typeof e.values == "object" || (Dr(i) || n === !0 && gn(i) || !t && !gn(i) || // If trying to use native HTML drag events, forward drag listeners
    e.draggable && i.startsWith("onDrag")) && (s[i] = e[i]);
  return s;
}
const oi = /* @__PURE__ */ new Set();
function Sn(e, t, n) {
  e || oi.has(t) || (console.warn(t), oi.add(t));
}
function Da(e) {
  if (typeof Proxy > "u")
    return e;
  const t = /* @__PURE__ */ new Map(), n = (...s) => (process.env.NODE_ENV !== "production" && Sn(!1, "motion() is deprecated. Use motion.create() instead."), e(...s));
  return new Proxy(n, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (s, i) => i === "create" ? e : (t.has(i) || t.set(i, e(i)), t.get(i))
  });
}
const An = Dt({});
function qt(e) {
  return typeof e == "string" || Array.isArray(e);
}
function Rn(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
const As = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], Rs = ["initial", ...As];
function En(e) {
  return Rn(e.animate) || Rs.some((t) => qt(e[t]));
}
function Vr(e) {
  return !!(En(e) || e.variants);
}
function Va(e, t) {
  if (En(e)) {
    const { initial: n, animate: s } = e;
    return {
      initial: n === !1 || qt(n) ? n : void 0,
      animate: qt(s) ? s : void 0
    };
  }
  return e.inherit !== !1 ? t : {};
}
function Ma(e) {
  const { initial: t, animate: n } = Va(e, he(An));
  return ft(() => ({ initial: t, animate: n }), [ai(t), ai(n)]);
}
function ai(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const ja = Symbol.for("motionComponentSymbol");
function wt(e) {
  return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
function ka(e, t, n) {
  return Yt(
    (s) => {
      s && e.onMount && e.onMount(s), t && (s ? t.mount(s) : t.unmount()), n && (typeof n == "function" ? n(s) : wt(n) && (n.current = s));
    },
    /**
     * Only pass a new ref callback to React if we've received a visual element
     * factory. Otherwise we'll be mounting/remounting every time externalRef
     * or other dependencies change.
     */
    [t]
  );
}
const Es = (e) => e.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(), Ia = "framerAppearId", Mr = "data-" + Es(Ia), { schedule: Cs } = Er(queueMicrotask, !1), jr = Dt({});
function Na(e, t, n, s, i) {
  var o, r;
  const { visualElement: a } = he(An), l = he(Cr), c = he(Pn), u = he(Ts).reducedMotion, f = re(null);
  s = s || l.renderer, !f.current && s && (f.current = s(e, {
    visualState: t,
    parent: a,
    props: n,
    presenceContext: c,
    blockInitialAnimation: c ? c.initial === !1 : !1,
    reducedMotionConfig: u
  }));
  const h = f.current, m = he(jr);
  h && !h.projection && i && (h.type === "html" || h.type === "svg") && La(f.current, n, i, m);
  const v = re(!1);
  wr(() => {
    h && v.current && h.update(n, c);
  });
  const g = n[Mr], w = re(!!g && !(!((o = window.MotionHandoffIsComplete) === null || o === void 0) && o.call(window, g)) && ((r = window.MotionHasOptimisedAnimation) === null || r === void 0 ? void 0 : r.call(window, g)));
  return Rr(() => {
    h && (v.current = !0, window.MotionIsMounted = !0, h.updateFeatures(), Cs.render(h.render), w.current && h.animationState && h.animationState.animateChanges());
  }), Te(() => {
    h && (!w.current && h.animationState && h.animationState.animateChanges(), w.current && (queueMicrotask(() => {
      var x;
      (x = window.MotionHandoffMarkAsComplete) === null || x === void 0 || x.call(window, g);
    }), w.current = !1));
  }), h;
}
function La(e, t, n, s) {
  const { layoutId: i, layout: o, drag: r, dragConstraints: a, layoutScroll: l, layoutRoot: c } = t;
  e.projection = new n(e.latestValues, t["data-framer-portal-id"] ? void 0 : kr(e.parent)), e.projection.setOptions({
    layoutId: i,
    layout: o,
    alwaysMeasureLayout: !!r || a && wt(a),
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
function kr(e) {
  if (e)
    return e.options.allowProjection !== !1 ? e.projection : kr(e.parent);
}
function Fa({ preloadedFeatures: e, createVisualElement: t, useRender: n, useVisualState: s, Component: i }) {
  var o, r;
  e && Aa(e);
  function a(c, u) {
    let f;
    const h = {
      ...he(Ts),
      ...c,
      layoutId: Oa(c)
    }, { isStatic: m } = h, v = Ma(c), g = s(c, m);
    if (!m && Ps) {
      _a(h, e);
      const w = Ba(h);
      f = w.MeasureLayout, v.visualElement = Na(i, g, h, t, w.ProjectionNode);
    }
    return p.jsxs(An.Provider, { value: v, children: [f && v.visualElement ? p.jsx(f, { visualElement: v.visualElement, ...h }) : null, n(i, c, ka(g, v.visualElement, u), g, m, v.visualElement)] });
  }
  a.displayName = `motion.${typeof i == "string" ? i : `create(${(r = (o = i.displayName) !== null && o !== void 0 ? o : i.name) !== null && r !== void 0 ? r : ""})`}`;
  const l = aa(a);
  return l[ja] = i, l;
}
function Oa({ layoutId: e }) {
  const t = he(bs).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
function _a(e, t) {
  const n = he(Cr).strict;
  if (process.env.NODE_ENV !== "production" && t && n) {
    const s = "You have rendered a `motion` component within a `LazyMotion` component. This will break tree shaking. Import and render a `m` component instead.";
    e.ignoreStrict ? Vt(!1, s) : Xe(!1, s);
  }
}
function Ba(e) {
  const { drag: t, layout: n } = Et;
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
function Ds(e) {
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
function li(e) {
  const t = [{}, {}];
  return e == null || e.values.forEach((n, s) => {
    t[0][s] = n.get(), t[1][s] = n.getVelocity();
  }), t;
}
function Vs(e, t, n, s) {
  if (typeof t == "function") {
    const [i, o] = li(s);
    t = t(n !== void 0 ? n : e.custom, i, o);
  }
  if (typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function") {
    const [i, o] = li(s);
    t = t(n !== void 0 ? n : e.custom, i, o);
  }
  return t;
}
const ts = (e) => Array.isArray(e), $a = (e) => !!(e && typeof e == "object" && e.mix && e.toValue), Ga = (e) => ts(e) ? e[e.length - 1] || 0 : e, me = (e) => !!(e && e.getVelocity);
function hn(e) {
  const t = me(e) ? e.get() : e;
  return $a(t) ? t.toValue() : t;
}
function Wa({ scrapeMotionValuesFromProps: e, createRenderState: t, onUpdate: n }, s, i, o) {
  const r = {
    latestValues: Ka(s, i, o, e),
    renderState: t()
  };
  return n && (r.onMount = (a) => n({ props: s, current: a, ...r }), r.onUpdate = (a) => n(a)), r;
}
const Ir = (e) => (t, n) => {
  const s = he(An), i = he(Pn), o = () => Wa(e, t, s, i);
  return n ? o() : ws(o);
};
function Ka(e, t, n, s) {
  const i = {}, o = s(e, {});
  for (const h in o)
    i[h] = hn(o[h]);
  let { initial: r, animate: a } = e;
  const l = En(e), c = Vr(e);
  t && c && !l && e.inherit !== !1 && (r === void 0 && (r = t.initial), a === void 0 && (a = t.animate));
  let u = n ? n.initial === !1 : !1;
  u = u || r === !1;
  const f = u ? a : r;
  if (f && typeof f != "boolean" && !Rn(f)) {
    const h = Array.isArray(f) ? f : [f];
    for (let m = 0; m < h.length; m++) {
      const v = Vs(e, h[m]);
      if (v) {
        const { transitionEnd: g, transition: w, ...x } = v;
        for (const b in x) {
          let A = x[b];
          if (Array.isArray(A)) {
            const R = u ? A.length - 1 : 0;
            A = A[R];
          }
          A !== null && (i[b] = A);
        }
        for (const b in g)
          i[b] = g[b];
      }
    }
  }
  return i;
}
const Mt = [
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
], ht = new Set(Mt), Nr = (e) => (t) => typeof t == "string" && t.startsWith(e), Lr = /* @__PURE__ */ Nr("--"), za = /* @__PURE__ */ Nr("var(--"), Ms = (e) => za(e) ? Ha.test(e.split("/*")[0].trim()) : !1, Ha = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu, Fr = (e, t) => t && typeof e == "number" ? t.transform(e) : e, $e = (e, t, n) => n > t ? t : n < e ? e : n, jt = {
  test: (e) => typeof e == "number",
  parse: parseFloat,
  transform: (e) => e
}, Xt = {
  ...jt,
  transform: (e) => $e(0, 1, e)
}, un = {
  ...jt,
  default: 1
}, en = (e) => ({
  test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
  parse: parseFloat,
  transform: (t) => `${t}${e}`
}), qe = /* @__PURE__ */ en("deg"), Le = /* @__PURE__ */ en("%"), C = /* @__PURE__ */ en("px"), Ya = /* @__PURE__ */ en("vh"), qa = /* @__PURE__ */ en("vw"), ci = {
  ...Le,
  parse: (e) => Le.parse(e) / 100,
  transform: (e) => Le.transform(e * 100)
}, Xa = {
  // Border props
  borderWidth: C,
  borderTopWidth: C,
  borderRightWidth: C,
  borderBottomWidth: C,
  borderLeftWidth: C,
  borderRadius: C,
  radius: C,
  borderTopLeftRadius: C,
  borderTopRightRadius: C,
  borderBottomRightRadius: C,
  borderBottomLeftRadius: C,
  // Positioning props
  width: C,
  maxWidth: C,
  height: C,
  maxHeight: C,
  top: C,
  right: C,
  bottom: C,
  left: C,
  // Spacing props
  padding: C,
  paddingTop: C,
  paddingRight: C,
  paddingBottom: C,
  paddingLeft: C,
  margin: C,
  marginTop: C,
  marginRight: C,
  marginBottom: C,
  marginLeft: C,
  // Misc
  backgroundPositionX: C,
  backgroundPositionY: C
}, Za = {
  rotate: qe,
  rotateX: qe,
  rotateY: qe,
  rotateZ: qe,
  scale: un,
  scaleX: un,
  scaleY: un,
  scaleZ: un,
  skew: qe,
  skewX: qe,
  skewY: qe,
  distance: C,
  translateX: C,
  translateY: C,
  translateZ: C,
  x: C,
  y: C,
  z: C,
  perspective: C,
  transformPerspective: C,
  opacity: Xt,
  originX: ci,
  originY: ci,
  originZ: C
}, ui = {
  ...jt,
  transform: Math.round
}, js = {
  ...Xa,
  ...Za,
  zIndex: ui,
  size: C,
  // SVG
  fillOpacity: Xt,
  strokeOpacity: Xt,
  numOctaves: ui
}, Ja = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Qa = Mt.length;
function el(e, t, n) {
  let s = "", i = !0;
  for (let o = 0; o < Qa; o++) {
    const r = Mt[o], a = e[r];
    if (a === void 0)
      continue;
    let l = !0;
    if (typeof a == "number" ? l = a === (r.startsWith("scale") ? 1 : 0) : l = parseFloat(a) === 0, !l || n) {
      const c = Fr(a, js[r]);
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
function ks(e, t, n) {
  const { style: s, vars: i, transformOrigin: o } = e;
  let r = !1, a = !1;
  for (const l in t) {
    const c = t[l];
    if (ht.has(l)) {
      r = !0;
      continue;
    } else if (Lr(l)) {
      i[l] = c;
      continue;
    } else {
      const u = Fr(c, js[l]);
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
  e[o.offset] = C.transform(-s);
  const r = C.transform(t), a = C.transform(n);
  e[o.array] = `${r} ${a}`;
}
function di(e, t, n) {
  return typeof e == "string" ? e : C.transform(t + n * e);
}
function il(e, t, n) {
  const s = di(t, e.x, e.width), i = di(n, e.y, e.height);
  return `${s} ${i}`;
}
function Is(e, {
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
  if (ks(e, c, f), u) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  e.attrs = e.style, e.style = {};
  const { attrs: h, style: m, dimensions: v } = e;
  h.transform && (v && (m.transform = h.transform), delete h.transform), v && (i !== void 0 || o !== void 0 || m.transform) && (m.transformOrigin = il(v, i !== void 0 ? i : 0.5, o !== void 0 ? o : 0.5)), t !== void 0 && (h.x = t), n !== void 0 && (h.y = n), s !== void 0 && (h.scale = s), r !== void 0 && sl(h, r, a, l, !1);
}
const Ns = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
}), Or = () => ({
  ...Ns(),
  attrs: {}
}), Ls = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function _r(e, { style: t, vars: n }, s, i) {
  Object.assign(e.style, t, i && i.getProjectionStyles(s));
  for (const o in n)
    e.style.setProperty(o, n[o]);
}
const Br = /* @__PURE__ */ new Set([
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
function Ur(e, t, n, s) {
  _r(e, t, void 0, s);
  for (const i in t.attrs)
    e.setAttribute(Br.has(i) ? i : Es(i), t.attrs[i]);
}
const yn = {};
function rl(e) {
  Object.assign(yn, e);
}
function $r(e, { layout: t, layoutId: n }) {
  return ht.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!yn[e] || e === "opacity");
}
function Fs(e, t, n) {
  var s;
  const { style: i } = e, o = {};
  for (const r in i)
    (me(i[r]) || t.style && me(t.style[r]) || $r(r, e) || ((s = n == null ? void 0 : n.getValue(r)) === null || s === void 0 ? void 0 : s.liveStyle) !== void 0) && (o[r] = i[r]);
  return o;
}
function Gr(e, t, n) {
  const s = Fs(e, t, n);
  for (const i in e)
    if (me(e[i]) || me(t[i])) {
      const o = Mt.indexOf(i) !== -1 ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i;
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
const fi = ["x", "y", "width", "height", "cx", "cy", "r"], al = {
  useVisualState: Ir({
    scrapeMotionValuesFromProps: Gr,
    createRenderState: Or,
    onUpdate: ({ props: e, prevProps: t, current: n, renderState: s, latestValues: i }) => {
      if (!n)
        return;
      let o = !!e.drag;
      if (!o) {
        for (const a in i)
          if (ht.has(a)) {
            o = !0;
            break;
          }
      }
      if (!o)
        return;
      let r = !t;
      if (t)
        for (let a = 0; a < fi.length; a++) {
          const l = fi[a];
          e[l] !== t[l] && (r = !0);
        }
      r && H.read(() => {
        ol(n, s), H.render(() => {
          Is(s, i, Ls(n.tagName), e.transformTemplate), Ur(n, s);
        });
      });
    }
  })
}, ll = {
  useVisualState: Ir({
    scrapeMotionValuesFromProps: Fs,
    createRenderState: Ns
  })
};
function Wr(e, t, n) {
  for (const s in t)
    !me(t[s]) && !$r(s, n) && (e[s] = t[s]);
}
function cl({ transformTemplate: e }, t) {
  return ft(() => {
    const n = Ns();
    return ks(n, t, e), Object.assign({}, n.vars, n.style);
  }, [t]);
}
function ul(e, t) {
  const n = e.style || {}, s = {};
  return Wr(s, n, e), Object.assign(s, cl(e, t)), s;
}
function dl(e, t) {
  const n = {}, s = ul(e, t);
  return e.drag && e.dragListener !== !1 && (n.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0), n.style = s, n;
}
function fl(e, t, n, s) {
  const i = ft(() => {
    const o = Or();
    return Is(o, t, Ls(s), e.transformTemplate), {
      ...o.attrs,
      style: { ...o.style }
    };
  }, [t]);
  if (e.style) {
    const o = {};
    Wr(o, e.style, e), i.style = { ...o, ...i.style };
  }
  return i;
}
function hl(e = !1) {
  return (n, s, i, { latestValues: o }, r) => {
    const l = (Ds(n) ? fl : dl)(s, o, r, n), c = Ca(s, typeof n == "string", e), u = n !== Tr ? { ...c, ...l, ref: i } : {}, { children: f } = s, h = ft(() => me(f) ? f.get() : f, [f]);
    return la(n, {
      ...u,
      children: h
    });
  };
}
function ml(e, t) {
  return function(s, { forwardMotionProps: i } = { forwardMotionProps: !1 }) {
    const r = {
      ...Ds(s) ? al : ll,
      preloadedFeatures: e,
      useRender: hl(i),
      createVisualElement: t,
      Component: s
    };
    return Fa(r);
  };
}
function Kr(e, t) {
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
function Cn(e, t, n) {
  const s = e.getProps();
  return Vs(s, t, n !== void 0 ? n : s.custom, e);
}
const pl = /* @__PURE__ */ Ss(() => window.ScrollTimeline !== void 0);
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
function Os(e, t) {
  return e ? e[t] || e.default || e : void 0;
}
const ns = 2e4;
function zr(e) {
  let t = 0;
  const n = 50;
  let s = e.next(t);
  for (; !s.done && t < ns; )
    t += n, s = e.next(t);
  return t >= ns ? 1 / 0 : t;
}
function _s(e) {
  return typeof e == "function";
}
function hi(e, t) {
  e.timeline = t, e.onfinish = null;
}
const Bs = (e) => Array.isArray(e) && typeof e[0] == "number", vl = {
  linearEasing: void 0
};
function xl(e, t) {
  const n = /* @__PURE__ */ Ss(e);
  return () => {
    var s;
    return (s = vl[t]) !== null && s !== void 0 ? s : n();
  };
}
const vn = /* @__PURE__ */ xl(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Hr = (e, t, n = 10) => {
  let s = "";
  const i = Math.max(Math.round(t / n), 2);
  for (let o = 0; o < i; o++)
    s += e(/* @__PURE__ */ Rt(0, i - 1, o)) + ", ";
  return `linear(${s.substring(0, s.length - 2)})`;
};
function Yr(e) {
  return !!(typeof e == "function" && vn() || !e || typeof e == "string" && (e in ss || vn()) || Bs(e) || Array.isArray(e) && e.every(Yr));
}
const Ut = ([e, t, n, s]) => `cubic-bezier(${e}, ${t}, ${n}, ${s})`, ss = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Ut([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Ut([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Ut([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Ut([0.33, 1.53, 0.69, 0.99])
};
function qr(e, t) {
  if (e)
    return typeof e == "function" && vn() ? Hr(e, t) : Bs(e) ? Ut(e) : Array.isArray(e) ? e.map((n) => qr(n, t) || ss.easeOut) : ss[e];
}
const ke = {
  x: !1,
  y: !1
};
function Xr() {
  return ke.x || ke.y;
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
function Zr(e, t) {
  const n = bl(e), s = new AbortController(), i = {
    passive: !0,
    ...t,
    signal: s.signal
  };
  return [n, i, () => s.abort()];
}
function mi(e) {
  return (t) => {
    t.pointerType === "touch" || Xr() || e(t);
  };
}
function wl(e, t, n = {}) {
  const [s, i, o] = Zr(e, n), r = mi((a) => {
    const { target: l } = a, c = t(a);
    if (typeof c != "function" || !l)
      return;
    const u = mi((f) => {
      c(f), l.removeEventListener("pointerleave", u);
    });
    l.addEventListener("pointerleave", u, i);
  });
  return s.forEach((a) => {
    a.addEventListener("pointerenter", r, i);
  }), o;
}
const Jr = (e, t) => t ? e === t ? !0 : Jr(e, t.parentElement) : !1, Us = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1, Tl = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function Pl(e) {
  return Tl.has(e.tagName) || e.tabIndex !== -1;
}
const $t = /* @__PURE__ */ new WeakSet();
function pi(e) {
  return (t) => {
    t.key === "Enter" && e(t);
  };
}
function Bn(e, t) {
  e.dispatchEvent(new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 }));
}
const Sl = (e, t) => {
  const n = e.currentTarget;
  if (!n)
    return;
  const s = pi(() => {
    if ($t.has(n))
      return;
    Bn(n, "down");
    const i = pi(() => {
      Bn(n, "up");
    }), o = () => Bn(n, "cancel");
    n.addEventListener("keyup", i, t), n.addEventListener("blur", o, t);
  });
  n.addEventListener("keydown", s, t), n.addEventListener("blur", () => n.removeEventListener("keydown", s), t);
};
function gi(e) {
  return Us(e) && !Xr();
}
function Al(e, t, n = {}) {
  const [s, i, o] = Zr(e, n), r = (a) => {
    const l = a.currentTarget;
    if (!gi(a) || $t.has(l))
      return;
    $t.add(l);
    const c = t(a), u = (m, v) => {
      window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", h), !(!gi(m) || !$t.has(l)) && ($t.delete(l), typeof c == "function" && c(m, { success: v }));
    }, f = (m) => {
      u(m, n.useGlobalTarget || Jr(l, m.target));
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
  return e === "x" || e === "y" ? ke[e] ? null : (ke[e] = !0, () => {
    ke[e] = !1;
  }) : ke.x || ke.y ? null : (ke.x = ke.y = !0, () => {
    ke.x = ke.y = !1;
  });
}
const Qr = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...Mt
]);
let mn;
function El() {
  mn = void 0;
}
const Fe = {
  now: () => (mn === void 0 && Fe.set(ae.isProcessing || Ta.useManualTiming ? ae.timestamp : performance.now()), mn),
  set: (e) => {
    mn = e, queueMicrotask(El);
  }
};
function $s(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function Gs(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
class Ws {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return $s(this.subscriptions, t), () => Gs(this.subscriptions, t);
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
function eo(e, t) {
  return t ? e * (1e3 / t) : 0;
}
const yi = 30, Cl = (e) => !isNaN(parseFloat(e));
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
      const o = Fe.now();
      this.updatedAt !== o && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(s), this.current !== this.prev && this.events.change && this.events.change.notify(this.current), i && this.events.renderRequest && this.events.renderRequest.notify(this.current);
    }, this.hasAnimated = !1, this.setCurrent(t), this.owner = n.owner;
  }
  setCurrent(t) {
    this.current = t, this.updatedAt = Fe.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = Cl(this.current));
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
    return process.env.NODE_ENV !== "production" && Sn(!1, 'value.onChange(callback) is deprecated. Switch to value.on("change", callback).'), this.on("change", t);
  }
  on(t, n) {
    this.events[t] || (this.events[t] = new Ws());
    const s = this.events[t].add(n);
    return t === "change" ? () => {
      s(), H.read(() => {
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
    const t = Fe.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > yi)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, yi);
    return eo(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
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
function Zt(e, t) {
  return new Dl(e, t);
}
function Vl(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Zt(n));
}
function Ml(e, t) {
  const n = Cn(e, t);
  let { transitionEnd: s = {}, transition: i = {}, ...o } = n || {};
  o = { ...o, ...s };
  for (const r in o) {
    const a = Ga(o[r]);
    Vl(e, r, a);
  }
}
function jl(e) {
  return !!(me(e) && e.add);
}
function is(e, t) {
  const n = e.getValue("willChange");
  if (jl(n))
    return n.add(t);
}
function to(e) {
  return e.props[Mr];
}
const no = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e, kl = 1e-7, Il = 12;
function Nl(e, t, n, s, i) {
  let o, r, a = 0;
  do
    r = t + (n - t) / 2, o = no(r, s, i) - e, o > 0 ? n = r : t = r;
  while (Math.abs(o) > kl && ++a < Il);
  return r;
}
function tn(e, t, n, s) {
  if (e === t && n === s)
    return Pe;
  const i = (o) => Nl(o, 0, 1, e, n);
  return (o) => o === 0 || o === 1 ? o : no(i(o), t, s);
}
const so = (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, io = (e) => (t) => 1 - e(1 - t), ro = /* @__PURE__ */ tn(0.33, 1.53, 0.69, 0.99), Ks = /* @__PURE__ */ io(ro), oo = /* @__PURE__ */ so(Ks), ao = (e) => (e *= 2) < 1 ? 0.5 * Ks(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), zs = (e) => 1 - Math.sin(Math.acos(e)), lo = io(zs), co = so(zs), uo = (e) => /^0[^.\s]+$/u.test(e);
function Ll(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || uo(e) : !0;
}
const Wt = (e) => Math.round(e * 1e5) / 1e5, Hs = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Fl(e) {
  return e == null;
}
const Ol = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Ys = (e, t) => (n) => !!(typeof n == "string" && Ol.test(n) && n.startsWith(e) || t && !Fl(n) && Object.prototype.hasOwnProperty.call(n, t)), fo = (e, t, n) => (s) => {
  if (typeof s != "string")
    return s;
  const [i, o, r, a] = s.match(Hs);
  return {
    [e]: parseFloat(i),
    [t]: parseFloat(o),
    [n]: parseFloat(r),
    alpha: a !== void 0 ? parseFloat(a) : 1
  };
}, _l = (e) => $e(0, 255, e), Un = {
  ...jt,
  transform: (e) => Math.round(_l(e))
}, ut = {
  test: /* @__PURE__ */ Ys("rgb", "red"),
  parse: /* @__PURE__ */ fo("red", "green", "blue"),
  transform: ({ red: e, green: t, blue: n, alpha: s = 1 }) => "rgba(" + Un.transform(e) + ", " + Un.transform(t) + ", " + Un.transform(n) + ", " + Wt(Xt.transform(s)) + ")"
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
const rs = {
  test: /* @__PURE__ */ Ys("#"),
  parse: Bl,
  transform: ut.transform
}, Tt = {
  test: /* @__PURE__ */ Ys("hsl", "hue"),
  parse: /* @__PURE__ */ fo("hue", "saturation", "lightness"),
  transform: ({ hue: e, saturation: t, lightness: n, alpha: s = 1 }) => "hsla(" + Math.round(e) + ", " + Le.transform(Wt(t)) + ", " + Le.transform(Wt(n)) + ", " + Wt(Xt.transform(s)) + ")"
}, fe = {
  test: (e) => ut.test(e) || rs.test(e) || Tt.test(e),
  parse: (e) => ut.test(e) ? ut.parse(e) : Tt.test(e) ? Tt.parse(e) : rs.parse(e),
  transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? ut.transform(e) : Tt.transform(e)
}, Ul = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function $l(e) {
  var t, n;
  return isNaN(e) && typeof e == "string" && (((t = e.match(Hs)) === null || t === void 0 ? void 0 : t.length) || 0) + (((n = e.match(Ul)) === null || n === void 0 ? void 0 : n.length) || 0) > 0;
}
const ho = "number", mo = "color", Gl = "var", Wl = "var(", vi = "${}", Kl = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Jt(e) {
  const t = e.toString(), n = [], s = {
    color: [],
    number: [],
    var: []
  }, i = [];
  let o = 0;
  const a = t.replace(Kl, (l) => (fe.test(l) ? (s.color.push(o), i.push(mo), n.push(fe.parse(l))) : l.startsWith(Wl) ? (s.var.push(o), i.push(Gl), n.push(l)) : (s.number.push(o), i.push(ho), n.push(parseFloat(l))), ++o, vi)).split(vi);
  return { values: n, split: a, indexes: s, types: i };
}
function po(e) {
  return Jt(e).values;
}
function go(e) {
  const { split: t, types: n } = Jt(e), s = t.length;
  return (i) => {
    let o = "";
    for (let r = 0; r < s; r++)
      if (o += t[r], i[r] !== void 0) {
        const a = n[r];
        a === ho ? o += Wt(i[r]) : a === mo ? o += fe.transform(i[r]) : o += i[r];
      }
    return o;
  };
}
const zl = (e) => typeof e == "number" ? 0 : e;
function Hl(e) {
  const t = po(e);
  return go(e)(t.map(zl));
}
const Je = {
  test: $l,
  parse: po,
  createTransformer: go,
  getAnimatableNone: Hl
}, Yl = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function ql(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow")
    return e;
  const [s] = n.match(Hs) || [];
  if (!s)
    return e;
  const i = n.replace(s, "");
  let o = Yl.has(t) ? 1 : 0;
  return s !== n && (o *= 100), t + "(" + o + i + ")";
}
const Xl = /\b([a-z-]*)\(.*?\)/gu, os = {
  ...Je,
  getAnimatableNone: (e) => {
    const t = e.match(Xl);
    return t ? t.map(ql).join(" ") : e;
  }
}, Zl = {
  ...js,
  // Color props
  color: fe,
  backgroundColor: fe,
  outlineColor: fe,
  fill: fe,
  stroke: fe,
  // Border props
  borderColor: fe,
  borderTopColor: fe,
  borderRightColor: fe,
  borderBottomColor: fe,
  borderLeftColor: fe,
  filter: os,
  WebkitFilter: os
}, qs = (e) => Zl[e];
function yo(e, t) {
  let n = qs(e);
  return n !== os && (n = Je), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0;
}
const Jl = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function Ql(e, t, n) {
  let s = 0, i;
  for (; s < e.length && !i; ) {
    const o = e[s];
    typeof o == "string" && !Jl.has(o) && Jt(o).values.length && (i = e[s]), s++;
  }
  if (i && n)
    for (const o of t)
      e[o] = yo(n, i);
}
const xi = (e) => e === jt || e === C, bi = (e, t) => parseFloat(e.split(", ")[t]), wi = (e, t) => (n, { transform: s }) => {
  if (s === "none" || !s)
    return 0;
  const i = s.match(/^matrix3d\((.+)\)$/u);
  if (i)
    return bi(i[1], t);
  {
    const o = s.match(/^matrix\((.+)\)$/u);
    return o ? bi(o[1], e) : 0;
  }
}, ec = /* @__PURE__ */ new Set(["x", "y", "z"]), tc = Mt.filter((e) => !ec.has(e));
function nc(e) {
  const t = [];
  return tc.forEach((n) => {
    const s = e.getValue(n);
    s !== void 0 && (t.push([n, s.get()]), s.set(n.startsWith("scale") ? 1 : 0));
  }), t;
}
const Ct = {
  // Dimensions
  width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0" }) => e.max - e.min - parseFloat(t) - parseFloat(n),
  height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0" }) => e.max - e.min - parseFloat(t) - parseFloat(n),
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  // Transform
  x: wi(4, 13),
  y: wi(5, 14)
};
Ct.translateX = Ct.x;
Ct.translateY = Ct.y;
const dt = /* @__PURE__ */ new Set();
let as = !1, ls = !1;
function vo() {
  if (ls) {
    const e = Array.from(dt).filter((s) => s.needsMeasurement), t = new Set(e.map((s) => s.element)), n = /* @__PURE__ */ new Map();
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
  ls = !1, as = !1, dt.forEach((e) => e.complete()), dt.clear();
}
function xo() {
  dt.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (ls = !0);
  });
}
function sc() {
  xo(), vo();
}
class Xs {
  constructor(t, n, s, i, o, r = !1) {
    this.isComplete = !1, this.isAsync = !1, this.needsMeasurement = !1, this.isScheduled = !1, this.unresolvedKeyframes = [...t], this.onComplete = n, this.name = s, this.motionValue = i, this.element = o, this.isAsync = r;
  }
  scheduleResolve() {
    this.isScheduled = !0, this.isAsync ? (dt.add(this), as || (as = !0, H.read(xo), H.resolveKeyframes(vo))) : (this.readKeyframes(), this.complete());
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
    this.isComplete = !0, this.onComplete(this.unresolvedKeyframes, this.finalKeyframe), dt.delete(this);
  }
  cancel() {
    this.isComplete || (this.isScheduled = !1, dt.delete(this));
  }
  resume() {
    this.isComplete || this.scheduleResolve();
  }
}
const bo = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), ic = (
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
function wo(e, t, n = 1) {
  Xe(n <= oc, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`);
  const [s, i] = rc(e);
  if (!s)
    return;
  const o = window.getComputedStyle(t).getPropertyValue(s);
  if (o) {
    const r = o.trim();
    return bo(r) ? parseFloat(r) : r;
  }
  return Ms(i) ? wo(i, t, n + 1) : i;
}
const To = (e) => (t) => t.test(e), ac = {
  test: (e) => e === "auto",
  parse: (e) => e
}, Po = [jt, C, Le, qe, qa, Ya, ac], Ti = (e) => Po.find(To(e));
class So extends Xs {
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
      if (typeof c == "string" && (c = c.trim(), Ms(c))) {
        const u = wo(c, n.current);
        u !== void 0 && (t[l] = u), l === t.length - 1 && (this.finalKeyframe = c);
      }
    }
    if (this.resolveNoneKeyframes(), !Qr.has(s) || t.length !== 2)
      return;
    const [i, o] = t, r = Ti(i), a = Ti(o);
    if (r !== a)
      if (xi(r) && xi(a))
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
    s === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = Ct[s](t.measureViewportBox(), window.getComputedStyle(t.current)), n[0] = this.measuredOrigin;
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
    i[r] = Ct[s](n.measureViewportBox(), window.getComputedStyle(n.current)), a !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a), !((t = this.removedTransforms) === null || t === void 0) && t.length && this.removedTransforms.forEach(([l, c]) => {
      n.getValue(l).set(c);
    }), this.resolveNoneKeyframes();
  }
}
const Pi = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && // It's animatable if we have a string
(Je.test(e) || e === "0") && // And it contains numbers and/or colors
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
  const o = e[e.length - 1], r = Pi(i, t), a = Pi(o, t);
  return Vt(r === a, `You are trying to animate ${t} from "${i}" to "${o}". ${i} is not an animatable value - to enable this animation set ${i} to a value animatable to ${o} via the \`style\` property.`), !r || !a ? !1 : lc(e) || (n === "spring" || _s(n)) && s;
}
const uc = (e) => e !== null;
function Dn(e, { repeat: t, repeatType: n = "loop" }, s) {
  const i = e.filter(uc), o = t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
  return !o || s === void 0 ? i[o] : s;
}
const dc = 40;
class Ao {
  constructor({ autoplay: t = !0, delay: n = 0, type: s = "keyframes", repeat: i = 0, repeatDelay: o = 0, repeatType: r = "loop", ...a }) {
    this.isStopped = !1, this.hasAttemptedResolve = !1, this.createdAt = Fe.now(), this.options = {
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
    this.resolvedAt = Fe.now(), this.hasAttemptedResolve = !0;
    const { name: s, type: i, velocity: o, delay: r, onComplete: a, onUpdate: l, isGenerator: c } = this.options;
    if (!c && !cc(t, s, i, o))
      if (r)
        this.options.duration = 0;
      else {
        l && l(Dn(t, this.options, n)), a && a(), this.resolveFinishedPromise();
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
const Z = (e, t, n) => e + (t - e) * n;
function $n(e, t, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function fc({ hue: e, saturation: t, lightness: n, alpha: s }) {
  e /= 360, t /= 100, n /= 100;
  let i = 0, o = 0, r = 0;
  if (!t)
    i = o = r = n;
  else {
    const a = n < 0.5 ? n * (1 + t) : n + t - n * t, l = 2 * n - a;
    i = $n(l, a, e + 1 / 3), o = $n(l, a, e), r = $n(l, a, e - 1 / 3);
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(o * 255),
    blue: Math.round(r * 255),
    alpha: s
  };
}
function xn(e, t) {
  return (n) => n > 0 ? t : e;
}
const Gn = (e, t, n) => {
  const s = e * e, i = n * (t * t - s) + s;
  return i < 0 ? 0 : Math.sqrt(i);
}, hc = [rs, ut, Tt], mc = (e) => hc.find((t) => t.test(e));
function Si(e) {
  const t = mc(e);
  if (Vt(!!t, `'${e}' is not an animatable color. Use the equivalent color code instead.`), !t)
    return !1;
  let n = t.parse(e);
  return t === Tt && (n = fc(n)), n;
}
const Ai = (e, t) => {
  const n = Si(e), s = Si(t);
  if (!n || !s)
    return xn(e, t);
  const i = { ...n };
  return (o) => (i.red = Gn(n.red, s.red, o), i.green = Gn(n.green, s.green, o), i.blue = Gn(n.blue, s.blue, o), i.alpha = Z(n.alpha, s.alpha, o), ut.transform(i));
}, pc = (e, t) => (n) => t(e(n)), nn = (...e) => e.reduce(pc), cs = /* @__PURE__ */ new Set(["none", "hidden"]);
function gc(e, t) {
  return cs.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
function yc(e, t) {
  return (n) => Z(e, t, n);
}
function Zs(e) {
  return typeof e == "number" ? yc : typeof e == "string" ? Ms(e) ? xn : fe.test(e) ? Ai : bc : Array.isArray(e) ? Ro : typeof e == "object" ? fe.test(e) ? Ai : vc : xn;
}
function Ro(e, t) {
  const n = [...e], s = n.length, i = e.map((o, r) => Zs(o)(o, t[r]));
  return (o) => {
    for (let r = 0; r < s; r++)
      n[r] = i[r](o);
    return n;
  };
}
function vc(e, t) {
  const n = { ...e, ...t }, s = {};
  for (const i in n)
    e[i] !== void 0 && t[i] !== void 0 && (s[i] = Zs(e[i])(e[i], t[i]));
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
  const n = Je.createTransformer(t), s = Jt(e), i = Jt(t);
  return s.indexes.var.length === i.indexes.var.length && s.indexes.color.length === i.indexes.color.length && s.indexes.number.length >= i.indexes.number.length ? cs.has(e) && !i.values.length || cs.has(t) && !s.values.length ? gc(e, t) : nn(Ro(xc(s, i), i.values), n) : (Vt(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`), xn(e, t));
};
function Eo(e, t, n) {
  return typeof e == "number" && typeof t == "number" && typeof n == "number" ? Z(e, t, n) : Zs(e)(e, t);
}
const wc = 5;
function Co(e, t, n) {
  const s = Math.max(t - wc, 0);
  return eo(n - e(s), t - s);
}
const X = {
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
}, Wn = 1e-3;
function Tc({ duration: e = X.duration, bounce: t = X.bounce, velocity: n = X.velocity, mass: s = X.mass }) {
  let i, o;
  Vt(e <= /* @__PURE__ */ Ne(X.maxDuration), "Spring duration must be 10 seconds or less");
  let r = 1 - t;
  r = $e(X.minDamping, X.maxDamping, r), e = $e(X.minDuration, X.maxDuration, /* @__PURE__ */ Ue(e)), r < 1 ? (i = (c) => {
    const u = c * r, f = u * e, h = u - n, m = us(c, r), v = Math.exp(-f);
    return Wn - h / m * v;
  }, o = (c) => {
    const f = c * r * e, h = f * n + n, m = Math.pow(r, 2) * Math.pow(c, 2) * e, v = Math.exp(-f), g = us(Math.pow(c, 2), r);
    return (-i(c) + Wn > 0 ? -1 : 1) * ((h - m) * v) / g;
  }) : (i = (c) => {
    const u = Math.exp(-c * e), f = (c - n) * e + 1;
    return -Wn + u * f;
  }, o = (c) => {
    const u = Math.exp(-c * e), f = (n - c) * (e * e);
    return u * f;
  });
  const a = 5 / e, l = Sc(i, o, a);
  if (e = /* @__PURE__ */ Ne(e), isNaN(l))
    return {
      stiffness: X.stiffness,
      damping: X.damping,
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
function us(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const Ac = ["duration", "bounce"], Rc = ["stiffness", "damping", "mass"];
function Ri(e, t) {
  return t.some((n) => e[n] !== void 0);
}
function Ec(e) {
  let t = {
    velocity: X.velocity,
    stiffness: X.stiffness,
    damping: X.damping,
    mass: X.mass,
    isResolvedFromDuration: !1,
    ...e
  };
  if (!Ri(e, Rc) && Ri(e, Ac))
    if (e.visualDuration) {
      const n = e.visualDuration, s = 2 * Math.PI / (n * 1.2), i = s * s, o = 2 * $e(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
      t = {
        ...t,
        mass: X.mass,
        stiffness: i,
        damping: o
      };
    } else {
      const n = Tc(e);
      t = {
        ...t,
        ...n,
        mass: X.mass
      }, t.isResolvedFromDuration = !0;
    }
  return t;
}
function Do(e = X.visualDuration, t = X.bounce) {
  const n = typeof e != "object" ? {
    visualDuration: e,
    keyframes: [0, 1],
    bounce: t
  } : e;
  let { restSpeed: s, restDelta: i } = n;
  const o = n.keyframes[0], r = n.keyframes[n.keyframes.length - 1], a = { done: !1, value: o }, { stiffness: l, damping: c, mass: u, duration: f, velocity: h, isResolvedFromDuration: m } = Ec({
    ...n,
    velocity: -/* @__PURE__ */ Ue(n.velocity || 0)
  }), v = h || 0, g = c / (2 * Math.sqrt(l * u)), w = r - o, x = /* @__PURE__ */ Ue(Math.sqrt(l / u)), b = Math.abs(w) < 5;
  s || (s = b ? X.restSpeed.granular : X.restSpeed.default), i || (i = b ? X.restDelta.granular : X.restDelta.default);
  let A;
  if (g < 1) {
    const T = us(x, g);
    A = (V) => {
      const F = Math.exp(-g * x * V);
      return r - F * ((v + g * x * w) / T * Math.sin(T * V) + w * Math.cos(T * V));
    };
  } else if (g === 1)
    A = (T) => r - Math.exp(-x * T) * (w + (v + x * w) * T);
  else {
    const T = x * Math.sqrt(g * g - 1);
    A = (V) => {
      const F = Math.exp(-g * x * V), D = Math.min(T * V, 300);
      return r - F * ((v + g * x * w) * Math.sinh(D) + T * w * Math.cosh(D)) / T;
    };
  }
  const R = {
    calculatedDuration: m && f || null,
    next: (T) => {
      const V = A(T);
      if (m)
        a.done = T >= f;
      else {
        let F = 0;
        g < 1 && (F = T === 0 ? /* @__PURE__ */ Ne(v) : Co(A, T, V));
        const D = Math.abs(F) <= s, Y = Math.abs(r - V) <= i;
        a.done = D && Y;
      }
      return a.value = a.done ? r : V, a;
    },
    toString: () => {
      const T = Math.min(zr(R), ns), V = Hr((F) => R.next(T * F).value, T, 30);
      return T + "ms " + V;
    }
  };
  return R;
}
function Ei({ keyframes: e, velocity: t = 0, power: n = 0.8, timeConstant: s = 325, bounceDamping: i = 10, bounceStiffness: o = 500, modifyTarget: r, min: a, max: l, restDelta: c = 0.5, restSpeed: u }) {
  const f = e[0], h = {
    done: !1,
    value: f
  }, m = (D) => a !== void 0 && D < a || l !== void 0 && D > l, v = (D) => a === void 0 ? l : l === void 0 || Math.abs(a - D) < Math.abs(l - D) ? a : l;
  let g = n * t;
  const w = f + g, x = r === void 0 ? w : r(w);
  x !== w && (g = x - f);
  const b = (D) => -g * Math.exp(-D / s), A = (D) => x + b(D), R = (D) => {
    const Y = b(D), oe = A(D);
    h.done = Math.abs(Y) <= c, h.value = h.done ? x : oe;
  };
  let T, V;
  const F = (D) => {
    m(h.value) && (T = D, V = Do({
      keyframes: [h.value, v(h.value)],
      velocity: Co(A, D, h.value),
      // TODO: This should be passing * 1000
      damping: i,
      stiffness: o,
      restDelta: c,
      restSpeed: u
    }));
  };
  return F(0), {
    calculatedDuration: null,
    next: (D) => {
      let Y = !1;
      return !V && T === void 0 && (Y = !0, R(D), F(D)), T !== void 0 && D >= T ? V.next(D - T) : (!Y && R(D), h);
    }
  };
}
const Cc = /* @__PURE__ */ tn(0.42, 0, 1, 1), Dc = /* @__PURE__ */ tn(0, 0, 0.58, 1), Vo = /* @__PURE__ */ tn(0.42, 0, 0.58, 1), Vc = (e) => Array.isArray(e) && typeof e[0] != "number", Ci = {
  linear: Pe,
  easeIn: Cc,
  easeInOut: Vo,
  easeOut: Dc,
  circIn: zs,
  circInOut: co,
  circOut: lo,
  backIn: Ks,
  backInOut: oo,
  backOut: ro,
  anticipate: ao
}, Di = (e) => {
  if (Bs(e)) {
    Xe(e.length === 4, "Cubic bezier arrays must contain four numerical values.");
    const [t, n, s, i] = e;
    return tn(t, n, s, i);
  } else if (typeof e == "string")
    return Xe(Ci[e] !== void 0, `Invalid easing type '${e}'`), Ci[e];
  return e;
};
function Mc(e, t, n) {
  const s = [], i = n || Eo, o = e.length - 1;
  for (let r = 0; r < o; r++) {
    let a = i(e[r], e[r + 1]);
    if (t) {
      const l = Array.isArray(t) ? t[r] || Pe : t;
      a = nn(l, a);
    }
    s.push(a);
  }
  return s;
}
function jc(e, t, { clamp: n = !0, ease: s, mixer: i } = {}) {
  const o = e.length;
  if (Xe(o === t.length, "Both input and output ranges must be the same length"), o === 1)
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
    const h = /* @__PURE__ */ Rt(e[f], e[f + 1], u);
    return a[f](h);
  };
  return n ? (u) => c($e(e[0], e[o - 1], u)) : c;
}
function kc(e, t) {
  const n = e[e.length - 1];
  for (let s = 1; s <= t; s++) {
    const i = /* @__PURE__ */ Rt(0, t, s);
    e.push(Z(n, 1, i));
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
  return e.map(() => t || Vo).splice(0, e.length - 1);
}
function bn({ duration: e = 300, keyframes: t, times: n, ease: s = "easeInOut" }) {
  const i = Vc(s) ? s.map(Di) : Di(s), o = {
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
const Fc = (e) => {
  const t = ({ timestamp: n }) => e(n);
  return {
    start: () => H.update(t, !0),
    stop: () => Ze(t),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => ae.isProcessing ? ae.timestamp : Fe.now()
  };
}, Oc = {
  decay: Ei,
  inertia: Ei,
  tween: bn,
  keyframes: bn,
  spring: Do
}, _c = (e) => e / 100;
class Js extends Ao {
  constructor(t) {
    super(t), this.holdTime = null, this.cancelTime = null, this.currentTime = 0, this.playbackSpeed = 1, this.pendingPlayState = "running", this.startTime = null, this.state = "idle", this.stop = () => {
      if (this.resolver.cancel(), this.isStopped = !0, this.state === "idle")
        return;
      this.teardown();
      const { onStop: l } = this.options;
      l && l();
    };
    const { name: n, motionValue: s, element: i, keyframes: o } = this.options, r = (i == null ? void 0 : i.KeyframeResolver) || Xs, a = (l, c) => this.onKeyframesResolved(l, c);
    this.resolver = new r(o, a, n, s, i), this.resolver.scheduleResolve();
  }
  flatten() {
    super.flatten(), this._resolved && Object.assign(this._resolved, this.initPlayback(this._resolved.keyframes));
  }
  initPlayback(t) {
    const { type: n = "keyframes", repeat: s = 0, repeatDelay: i = 0, repeatType: o, velocity: r = 0 } = this.options, a = _s(n) ? n : Oc[n] || bn;
    let l, c;
    a !== bn && typeof t[0] != "number" && (process.env.NODE_ENV !== "production" && Xe(t.length === 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${t}`), l = nn(_c, Eo(t[0], t[1])), t = [0, 100]);
    const u = a({ ...this.options, keyframes: t });
    o === "mirror" && (c = a({
      ...this.options,
      keyframes: [...t].reverse(),
      velocity: -r
    })), u.calculatedDuration === null && (u.calculatedDuration = zr(u));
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
      const { keyframes: D } = this.options;
      return { done: !0, value: D[D.length - 1] };
    }
    const { finalKeyframe: i, generator: o, mirroredGenerator: r, mapPercentToKeyframes: a, keyframes: l, calculatedDuration: c, totalDuration: u, resolvedDuration: f } = s;
    if (this.startTime === null)
      return o.next(0);
    const { delay: h, repeat: m, repeatType: v, repeatDelay: g, onUpdate: w } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - u / this.speed, this.startTime)), n ? this.currentTime = t : this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = Math.round(t - this.startTime) * this.speed;
    const x = this.currentTime - h * (this.speed >= 0 ? 1 : -1), b = this.speed >= 0 ? x < 0 : x > u;
    this.currentTime = Math.max(x, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = u);
    let A = this.currentTime, R = o;
    if (m) {
      const D = Math.min(this.currentTime, u) / f;
      let Y = Math.floor(D), oe = D % 1;
      !oe && D >= 1 && (oe = 1), oe === 1 && Y--, Y = Math.min(Y, m + 1), !!(Y % 2) && (v === "reverse" ? (oe = 1 - oe, g && (oe -= g / f)) : v === "mirror" && (R = r)), A = $e(0, 1, oe) * f;
    }
    const T = b ? { done: !1, value: l[0] } : R.next(A);
    a && (T.value = a(T.value));
    let { done: V } = T;
    !b && c !== null && (V = this.speed >= 0 ? this.currentTime >= u : this.currentTime <= 0);
    const F = this.holdTime === null && (this.state === "finished" || this.state === "running" && V);
    return F && i !== void 0 && (T.value = Dn(l, this.options, i)), w && w(T.value), F && this.finish(), T;
  }
  get duration() {
    const { resolved: t } = this;
    return t ? /* @__PURE__ */ Ue(t.calculatedDuration) : 0;
  }
  get time() {
    return /* @__PURE__ */ Ue(this.currentTime);
  }
  set time(t) {
    t = /* @__PURE__ */ Ne(t), this.currentTime = t, this.holdTime !== null || this.speed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.speed);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    const n = this.playbackSpeed !== t;
    this.playbackSpeed = t, n && (this.time = /* @__PURE__ */ Ue(this.currentTime));
  }
  play() {
    if (this.resolver.isScheduled || this.resolver.resume(), !this._resolved) {
      this.pendingPlayState = "running";
      return;
    }
    if (this.isStopped)
      return;
    const { driver: t = Fc, onPlay: n, startTime: s } = this.options;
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
  const u = qr(a, i);
  return Array.isArray(u) && (c.easing = u), e.animate(c, {
    delay: s,
    duration: i,
    easing: Array.isArray(u) ? "linear" : u,
    fill: "both",
    iterations: o + 1,
    direction: r === "reverse" ? "alternate" : "normal"
  });
}
const $c = /* @__PURE__ */ Ss(() => Object.hasOwnProperty.call(Element.prototype, "animate")), wn = 10, Gc = 2e4;
function Wc(e) {
  return _s(e.type) || e.type === "spring" || !Yr(e.ease);
}
function Kc(e, t) {
  const n = new Js({
    ...t,
    keyframes: e,
    repeat: 0,
    delay: 0,
    isGenerator: !0
  });
  let s = { done: !1, value: e[0] };
  const i = [];
  let o = 0;
  for (; !s.done && o < Gc; )
    s = n.sample(o), i.push(s.value), o += wn;
  return {
    times: void 0,
    keyframes: i,
    duration: o - wn,
    ease: "linear"
  };
}
const Mo = {
  anticipate: ao,
  backInOut: oo,
  circInOut: co
};
function zc(e) {
  return e in Mo;
}
class Vi extends Ao {
  constructor(t) {
    super(t);
    const { name: n, motionValue: s, element: i, keyframes: o } = this.options;
    this.resolver = new So(o, (r, a) => this.onKeyframesResolved(r, a), n, s, i), this.resolver.scheduleResolve();
  }
  initPlayback(t, n) {
    let { duration: s = 300, times: i, ease: o, type: r, motionValue: a, name: l, startTime: c } = this.options;
    if (!a.owner || !a.owner.current)
      return !1;
    if (typeof o == "string" && vn() && zc(o) && (o = Mo[o]), Wc(this.options)) {
      const { onComplete: f, onUpdate: h, motionValue: m, element: v, ...g } = this.options, w = Kc(t, g);
      t = w.keyframes, t.length === 1 && (t[1] = t[0]), s = w.duration, i = w.times, o = w.ease, r = "keyframes";
    }
    const u = Uc(a.owner.current, l, t, { ...this.options, duration: s, times: i, ease: o });
    return u.startTime = c ?? this.calcStartTime(), this.pendingTimeline ? (hi(u, this.pendingTimeline), this.pendingTimeline = void 0) : u.onfinish = () => {
      const { onComplete: f } = this.options;
      a.set(Dn(t, this.options, n)), f && f(), this.cancel(), this.resolveFinishedPromise();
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
    return /* @__PURE__ */ Ue(n);
  }
  get time() {
    const { resolved: t } = this;
    if (!t)
      return 0;
    const { animation: n } = t;
    return /* @__PURE__ */ Ue(n.currentTime || 0);
  }
  set time(t) {
    const { resolved: n } = this;
    if (!n)
      return;
    const { animation: s } = n;
    s.currentTime = /* @__PURE__ */ Ne(t);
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
        return Pe;
      const { animation: s } = n;
      hi(s, t);
    }
    return Pe;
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
      const { motionValue: c, onUpdate: u, onComplete: f, element: h, ...m } = this.options, v = new Js({
        ...m,
        keyframes: s,
        duration: i,
        type: o,
        ease: r,
        times: a,
        isGenerator: !0
      }), g = /* @__PURE__ */ Ne(this.time);
      c.setWithVelocity(v.sample(g - wn).value, v.sample(g).value, wn);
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
    return $c() && s && Bc.has(s) && /**
     * If we're outputting values to onUpdate then we can't use WAAPI as there's
     * no way to read the value from WAAPI every frame.
     */
    !l && !c && !i && o !== "mirror" && r !== 0 && a !== "inertia";
  }
}
const Hc = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, Yc = (e) => ({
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
}, Zc = (e, { keyframes: t }) => t.length > 2 ? qc : ht.has(e) ? e.startsWith("scale") ? Yc(t[1]) : Hc : Xc;
function Jc({ when: e, delay: t, delayChildren: n, staggerChildren: s, staggerDirection: i, repeat: o, repeatType: r, repeatDelay: a, from: l, elapsed: c, ...u }) {
  return !!Object.keys(u).length;
}
const Qs = (e, t, n, s = {}, i, o) => (r) => {
  const a = Os(s, e) || {}, l = a.delay || s.delay || 0;
  let { elapsed: c = 0 } = s;
  c = c - /* @__PURE__ */ Ne(l);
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
  }), u.duration && (u.duration = /* @__PURE__ */ Ne(u.duration)), u.repeatDelay && (u.repeatDelay = /* @__PURE__ */ Ne(u.repeatDelay)), u.from !== void 0 && (u.keyframes[0] = u.from);
  let f = !1;
  if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (u.duration = 0, u.delay === 0 && (f = !0)), f && !o && t.get() !== void 0) {
    const h = Dn(u.keyframes, a);
    if (h !== void 0)
      return H.update(() => {
        u.onUpdate(h), u.onComplete();
      }), new yl([]);
  }
  return !o && Vi.supports(u) ? new Vi(u) : new Js(u);
};
function Qc({ protectedKeys: e, needsAnimating: t }, n) {
  const s = e.hasOwnProperty(n) && t[n] !== !0;
  return t[n] = !1, s;
}
function jo(e, t, { delay: n = 0, transitionOverride: s, type: i } = {}) {
  var o;
  let { transition: r = e.getDefaultTransition(), transitionEnd: a, ...l } = t;
  s && (r = s);
  const c = [], u = i && e.animationState && e.animationState.getState()[i];
  for (const f in l) {
    const h = e.getValue(f, (o = e.latestValues[f]) !== null && o !== void 0 ? o : null), m = l[f];
    if (m === void 0 || u && Qc(u, f))
      continue;
    const v = {
      delay: n,
      ...Os(r || {}, f)
    };
    let g = !1;
    if (window.MotionHandoffAnimation) {
      const x = to(e);
      if (x) {
        const b = window.MotionHandoffAnimation(x, f, H);
        b !== null && (v.startTime = b, g = !0);
      }
    }
    is(e, f), h.start(Qs(f, h, m, e.shouldReduceMotion && Qr.has(f) ? { type: !1 } : v, e, g));
    const w = h.animation;
    w && c.push(w);
  }
  return a && Promise.all(c).then(() => {
    H.update(() => {
      a && Ml(e, a);
    });
  }), c;
}
function ds(e, t, n = {}) {
  var s;
  const i = Cn(e, t, n.type === "exit" ? (s = e.presenceContext) === null || s === void 0 ? void 0 : s.custom : void 0);
  let { transition: o = e.getDefaultTransition() || {} } = i || {};
  n.transitionOverride && (o = n.transitionOverride);
  const r = i ? () => Promise.all(jo(e, i, n)) : () => Promise.resolve(), a = e.variantChildren && e.variantChildren.size ? (c = 0) => {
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
    c.notify("AnimationStart", t), r.push(ds(c, t, {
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
    const i = t.map((o) => ds(e, o, n));
    s = Promise.all(i);
  } else if (typeof t == "string")
    s = ds(e, t, n);
  else {
    const i = typeof t == "function" ? Cn(e, t, n.custom) : t;
    s = Promise.all(jo(e, i, n));
  }
  return s.then(() => {
    e.notify("AnimationComplete", t);
  });
}
const su = Rs.length;
function ko(e) {
  if (!e)
    return;
  if (!e.isControllingVariants) {
    const n = e.parent ? ko(e.parent) || {} : {};
    return e.props.initial !== void 0 && (n.initial = e.props.initial), n;
  }
  const t = {};
  for (let n = 0; n < su; n++) {
    const s = Rs[n], i = e.props[s];
    (qt(i) || i === !1) && (t[s] = i);
  }
  return t;
}
const iu = [...As].reverse(), ru = As.length;
function ou(e) {
  return (t) => Promise.all(t.map(({ animation: n, options: s }) => nu(e, n, s)));
}
function au(e) {
  let t = ou(e), n = Mi(), s = !0;
  const i = (l) => (c, u) => {
    var f;
    const h = Cn(e, u, l === "exit" ? (f = e.presenceContext) === null || f === void 0 ? void 0 : f.custom : void 0);
    if (h) {
      const { transition: m, transitionEnd: v, ...g } = h;
      c = { ...c, ...g, ...v };
    }
    return c;
  };
  function o(l) {
    t = l(e);
  }
  function r(l) {
    const { props: c } = e, u = ko(e.parent) || {}, f = [], h = /* @__PURE__ */ new Set();
    let m = {}, v = 1 / 0;
    for (let w = 0; w < ru; w++) {
      const x = iu[w], b = n[x], A = c[x] !== void 0 ? c[x] : u[x], R = qt(A), T = x === l ? b.isActive : null;
      T === !1 && (v = w);
      let V = A === u[x] && A !== c[x] && R;
      if (V && s && e.manuallyAnimateOnMount && (V = !1), b.protectedKeys = { ...m }, // If it isn't active and hasn't *just* been set as inactive
      !b.isActive && T === null || // If we didn't and don't have any defined prop for this animation type
      !A && !b.prevProp || // Or if the prop doesn't define an animation
      Rn(A) || typeof A == "boolean")
        continue;
      const F = lu(b.prevProp, A);
      let D = F || // If we're making this variant active, we want to always make it active
      x === l && b.isActive && !V && R || // If we removed a higher-priority variant (i is in reverse order)
      w > v && R, Y = !1;
      const oe = Array.isArray(A) ? A : [A];
      let le = oe.reduce(i(x), {});
      T === !1 && (le = {});
      const { prevResolvedValues: Se = {} } = b, pe = {
        ...Se,
        ...le
      }, ye = (U) => {
        D = !0, h.has(U) && (Y = !0, h.delete(U)), b.needsAnimating[U] = !0;
        const $ = e.getValue(U);
        $ && ($.liveStyle = !1);
      };
      for (const U in pe) {
        const $ = le[U], ce = Se[U];
        if (m.hasOwnProperty(U))
          continue;
        let k = !1;
        ts($) && ts(ce) ? k = !Kr($, ce) : k = $ !== ce, k ? $ != null ? ye(U) : h.add(U) : $ !== void 0 && h.has(U) ? ye(U) : b.protectedKeys[U] = !0;
      }
      b.prevProp = A, b.prevResolvedValues = le, b.isActive && (m = { ...m, ...le }), s && e.blockInitialAnimation && (D = !1), D && (!(V && F) || Y) && f.push(...oe.map((U) => ({
        animation: U,
        options: { type: x }
      })));
    }
    if (h.size) {
      const w = {};
      h.forEach((x) => {
        const b = e.getBaseTarget(x), A = e.getValue(x);
        A && (A.liveStyle = !0), w[x] = b ?? null;
      }), f.push({ animation: w });
    }
    let g = !!f.length;
    return s && (c.initial === !1 || c.initial === c.animate) && !e.manuallyAnimateOnMount && (g = !1), s = !1, g ? t(f) : Promise.resolve();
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
      n = Mi(), s = !0;
    }
  };
}
function lu(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !Kr(t, e) : !1;
}
function at(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Mi() {
  return {
    animate: at(!0),
    whileInView: at(),
    whileHover: at(),
    whileTap: at(),
    whileDrag: at(),
    whileFocus: at(),
    exit: at()
  };
}
class Qe {
  constructor(t) {
    this.isMounted = !1, this.node = t;
  }
  update() {
  }
}
class cu extends Qe {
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
    Rn(t) && (this.unmountControls = t.subscribe(this.node));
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
class du extends Qe {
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
function Qt(e, t, n, s = { passive: !0 }) {
  return e.addEventListener(t, n, s), () => e.removeEventListener(t, n);
}
function sn(e) {
  return {
    point: {
      x: e.pageX,
      y: e.pageY
    }
  };
}
const hu = (e) => (t) => Us(t) && e(t, sn(t));
function Kt(e, t, n, s) {
  return Qt(e, t, hu(n), s);
}
const ji = (e, t) => Math.abs(e - t);
function mu(e, t) {
  const n = ji(e.x, t.x), s = ji(e.y, t.y);
  return Math.sqrt(n ** 2 + s ** 2);
}
class Io {
  constructor(t, n, { transformPagePoint: s, contextWindow: i, dragSnapToOrigin: o = !1 } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const f = zn(this.lastMoveEventInfo, this.history), h = this.startEvent !== null, m = mu(f.offset, { x: 0, y: 0 }) >= 3;
      if (!h && !m)
        return;
      const { point: v } = f, { timestamp: g } = ae;
      this.history.push({ ...v, timestamp: g });
      const { onStart: w, onMove: x } = this.handlers;
      h || (w && w(this.lastMoveEvent, f), this.startEvent = this.lastMoveEvent), x && x(this.lastMoveEvent, f);
    }, this.handlePointerMove = (f, h) => {
      this.lastMoveEvent = f, this.lastMoveEventInfo = Kn(h, this.transformPagePoint), H.update(this.updatePoint, !0);
    }, this.handlePointerUp = (f, h) => {
      this.end();
      const { onEnd: m, onSessionEnd: v, resumeAnimation: g } = this.handlers;
      if (this.dragSnapToOrigin && g && g(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const w = zn(f.type === "pointercancel" ? this.lastMoveEventInfo : Kn(h, this.transformPagePoint), this.history);
      this.startEvent && m && m(f, w), v && v(f, w);
    }, !Us(t))
      return;
    this.dragSnapToOrigin = o, this.handlers = n, this.transformPagePoint = s, this.contextWindow = i || window;
    const r = sn(t), a = Kn(r, this.transformPagePoint), { point: l } = a, { timestamp: c } = ae;
    this.history = [{ ...l, timestamp: c }];
    const { onSessionStart: u } = n;
    u && u(t, zn(a, this.history)), this.removeListeners = nn(Kt(this.contextWindow, "pointermove", this.handlePointerMove), Kt(this.contextWindow, "pointerup", this.handlePointerUp), Kt(this.contextWindow, "pointercancel", this.handlePointerUp));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    this.removeListeners && this.removeListeners(), Ze(this.updatePoint);
  }
}
function Kn(e, t) {
  return t ? { point: t(e.point) } : e;
}
function ki(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function zn({ point: e }, t) {
  return {
    point: e,
    delta: ki(e, No(t)),
    offset: ki(e, pu(t)),
    velocity: gu(t, 0.1)
  };
}
function pu(e) {
  return e[0];
}
function No(e) {
  return e[e.length - 1];
}
function gu(e, t) {
  if (e.length < 2)
    return { x: 0, y: 0 };
  let n = e.length - 1, s = null;
  const i = No(e);
  for (; n >= 0 && (s = e[n], !(i.timestamp - s.timestamp > /* @__PURE__ */ Ne(t))); )
    n--;
  if (!s)
    return { x: 0, y: 0 };
  const o = /* @__PURE__ */ Ue(i.timestamp - s.timestamp);
  if (o === 0)
    return { x: 0, y: 0 };
  const r = {
    x: (i.x - s.x) / o,
    y: (i.y - s.y) / o
  };
  return r.x === 1 / 0 && (r.x = 0), r.y === 1 / 0 && (r.y = 0), r;
}
const Lo = 1e-4, yu = 1 - Lo, vu = 1 + Lo, Fo = 0.01, xu = 0 - Fo, bu = 0 + Fo;
function Ee(e) {
  return e.max - e.min;
}
function wu(e, t, n) {
  return Math.abs(e - t) <= n;
}
function Ii(e, t, n, s = 0.5) {
  e.origin = s, e.originPoint = Z(t.min, t.max, e.origin), e.scale = Ee(n) / Ee(t), e.translate = Z(n.min, n.max, e.origin) - e.originPoint, (e.scale >= yu && e.scale <= vu || isNaN(e.scale)) && (e.scale = 1), (e.translate >= xu && e.translate <= bu || isNaN(e.translate)) && (e.translate = 0);
}
function zt(e, t, n, s) {
  Ii(e.x, t.x, n.x, s ? s.originX : void 0), Ii(e.y, t.y, n.y, s ? s.originY : void 0);
}
function Ni(e, t, n) {
  e.min = n.min + t.min, e.max = e.min + Ee(t);
}
function Tu(e, t, n) {
  Ni(e.x, t.x, n.x), Ni(e.y, t.y, n.y);
}
function Li(e, t, n) {
  e.min = t.min - n.min, e.max = e.min + Ee(t);
}
function Ht(e, t, n) {
  Li(e.x, t.x, n.x), Li(e.y, t.y, n.y);
}
function Pu(e, { min: t, max: n }, s) {
  return t !== void 0 && e < t ? e = s ? Z(t, e, s.min) : Math.max(e, t) : n !== void 0 && e > n && (e = s ? Z(n, e, s.max) : Math.min(e, n)), e;
}
function Fi(e, t, n) {
  return {
    min: t !== void 0 ? e.min + t : void 0,
    max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
  };
}
function Su(e, { top: t, left: n, bottom: s, right: i }) {
  return {
    x: Fi(e.x, n, i),
    y: Fi(e.y, t, s)
  };
}
function Oi(e, t) {
  let n = t.min - e.min, s = t.max - e.max;
  return t.max - t.min < e.max - e.min && ([n, s] = [s, n]), { min: n, max: s };
}
function Au(e, t) {
  return {
    x: Oi(e.x, t.x),
    y: Oi(e.y, t.y)
  };
}
function Ru(e, t) {
  let n = 0.5;
  const s = Ee(e), i = Ee(t);
  return i > s ? n = /* @__PURE__ */ Rt(t.min, t.max - s, e.min) : s > i && (n = /* @__PURE__ */ Rt(e.min, e.max - i, t.min)), $e(0, 1, n);
}
function Eu(e, t) {
  const n = {};
  return t.min !== void 0 && (n.min = t.min - e.min), t.max !== void 0 && (n.max = t.max - e.min), n;
}
const fs = 0.35;
function Cu(e = fs) {
  return e === !1 ? e = 0 : e === !0 && (e = fs), {
    x: _i(e, "left", "right"),
    y: _i(e, "top", "bottom")
  };
}
function _i(e, t, n) {
  return {
    min: Bi(e, t),
    max: Bi(e, n)
  };
}
function Bi(e, t) {
  return typeof e == "number" ? e : e[t] || 0;
}
const Ui = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Pt = () => ({
  x: Ui(),
  y: Ui()
}), $i = () => ({ min: 0, max: 0 }), ee = () => ({
  x: $i(),
  y: $i()
});
function Me(e) {
  return [e("x"), e("y")];
}
function Oo({ top: e, left: t, right: n, bottom: s }) {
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
function Hn(e) {
  return e === void 0 || e === 1;
}
function hs({ scale: e, scaleX: t, scaleY: n }) {
  return !Hn(e) || !Hn(t) || !Hn(n);
}
function lt(e) {
  return hs(e) || _o(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
function _o(e) {
  return Gi(e.x) || Gi(e.y);
}
function Gi(e) {
  return e && e !== "0%";
}
function Tn(e, t, n) {
  const s = e - n, i = t * s;
  return n + i;
}
function Wi(e, t, n, s, i) {
  return i !== void 0 && (e = Tn(e, i, s)), Tn(e, n, s) + t;
}
function ms(e, t = 0, n = 1, s, i) {
  e.min = Wi(e.min, t, n, s, i), e.max = Wi(e.max, t, n, s, i);
}
function Bo(e, { x: t, y: n }) {
  ms(e.x, t.translate, t.scale, t.originPoint), ms(e.y, n.translate, n.scale, n.originPoint);
}
const Ki = 0.999999999999, zi = 1.0000000000001;
function Mu(e, t, n, s = !1) {
  const i = n.length;
  if (!i)
    return;
  t.x = t.y = 1;
  let o, r;
  for (let a = 0; a < i; a++) {
    o = n[a], r = o.projectionDelta;
    const { visualElement: l } = o.options;
    l && l.props.style && l.props.style.display === "contents" || (s && o.options.layoutScroll && o.scroll && o !== o.root && At(e, {
      x: -o.scroll.offset.x,
      y: -o.scroll.offset.y
    }), r && (t.x *= r.x.scale, t.y *= r.y.scale, Bo(e, r)), s && lt(o.latestValues) && At(e, o.latestValues));
  }
  t.x < zi && t.x > Ki && (t.x = 1), t.y < zi && t.y > Ki && (t.y = 1);
}
function St(e, t) {
  e.min = e.min + t, e.max = e.max + t;
}
function Hi(e, t, n, s, i = 0.5) {
  const o = Z(e.min, e.max, i);
  ms(e, t, n, o, s);
}
function At(e, t) {
  Hi(e.x, t.x, t.scaleX, t.scale, t.originX), Hi(e.y, t.y, t.scaleY, t.scale, t.originY);
}
function Uo(e, t) {
  return Oo(Vu(e.getBoundingClientRect(), t));
}
function ju(e, t, n) {
  const s = Uo(e, n), { scroll: i } = t;
  return i && (St(s.x, i.offset.x), St(s.y, i.offset.y)), s;
}
const $o = ({ current: e }) => e ? e.ownerDocument.defaultView : null, ku = /* @__PURE__ */ new WeakMap();
class Iu {
  constructor(t) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = ee(), this.visualElement = t;
  }
  start(t, { snapToCursor: n = !1 } = {}) {
    const { presenceContext: s } = this.visualElement;
    if (s && s.isPresent === !1)
      return;
    const i = (u) => {
      const { dragSnapToOrigin: f } = this.getProps();
      f ? this.pauseAnimation() : this.stopAnimation(), n && this.snapToCursor(sn(u).point);
    }, o = (u, f) => {
      const { drag: h, dragPropagation: m, onDragStart: v } = this.getProps();
      if (h && !m && (this.openDragLock && this.openDragLock(), this.openDragLock = Rl(h), !this.openDragLock))
        return;
      this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Me((w) => {
        let x = this.getAxisMotionValue(w).get() || 0;
        if (Le.test(x)) {
          const { projection: b } = this.visualElement;
          if (b && b.layout) {
            const A = b.layout.layoutBox[w];
            A && (x = Ee(A) * (parseFloat(x) / 100));
          }
        }
        this.originPoint[w] = x;
      }), v && H.postRender(() => v(u, f)), is(this.visualElement, "transform");
      const { animationState: g } = this.visualElement;
      g && g.setActive("whileDrag", !0);
    }, r = (u, f) => {
      const { dragPropagation: h, dragDirectionLock: m, onDirectionLock: v, onDrag: g } = this.getProps();
      if (!h && !this.openDragLock)
        return;
      const { offset: w } = f;
      if (m && this.currentDirection === null) {
        this.currentDirection = Nu(w), this.currentDirection !== null && v && v(this.currentDirection);
        return;
      }
      this.updateAxis("x", f.point, w), this.updateAxis("y", f.point, w), this.visualElement.render(), g && g(u, f);
    }, a = (u, f) => this.stop(u, f), l = () => Me((u) => {
      var f;
      return this.getAnimationState(u) === "paused" && ((f = this.getAxisMotionValue(u).animation) === null || f === void 0 ? void 0 : f.play());
    }), { dragSnapToOrigin: c } = this.getProps();
    this.panSession = new Io(t, {
      onSessionStart: i,
      onStart: o,
      onMove: r,
      onSessionEnd: a,
      resumeAnimation: l
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: c,
      contextWindow: $o(this.visualElement)
    });
  }
  stop(t, n) {
    const s = this.isDragging;
    if (this.cancel(), !s)
      return;
    const { velocity: i } = n;
    this.startAnimation(i);
    const { onDragEnd: o } = this.getProps();
    o && H.postRender(() => o(t, n));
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
    if (!s || !dn(t, i, this.currentDirection))
      return;
    const o = this.getAxisMotionValue(t);
    let r = this.originPoint[t] + s[t];
    this.constraints && this.constraints[t] && (r = Pu(r, this.constraints[t], this.elastic[t])), o.set(r);
  }
  resolveConstraints() {
    var t;
    const { dragConstraints: n, dragElastic: s } = this.getProps(), i = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (t = this.visualElement.projection) === null || t === void 0 ? void 0 : t.layout, o = this.constraints;
    n && wt(n) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : n && i ? this.constraints = Su(i.layoutBox, n) : this.constraints = !1, this.elastic = Cu(s), o !== this.constraints && i && this.constraints && !this.hasMutatedConstraints && Me((r) => {
      this.constraints !== !1 && this.getAxisMotionValue(r) && (this.constraints[r] = Eu(i.layoutBox[r], this.constraints[r]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: n } = this.getProps();
    if (!t || !wt(t))
      return !1;
    const s = t.current;
    Xe(s !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.");
    const { projection: i } = this.visualElement;
    if (!i || !i.layout)
      return !1;
    const o = ju(s, i.root, this.visualElement.getTransformPagePoint());
    let r = Au(i.layout.layoutBox, o);
    if (n) {
      const a = n(Du(r));
      this.hasMutatedConstraints = !!a, a && (r = Oo(a));
    }
    return r;
  }
  startAnimation(t) {
    const { drag: n, dragMomentum: s, dragElastic: i, dragTransition: o, dragSnapToOrigin: r, onDragTransitionEnd: a } = this.getProps(), l = this.constraints || {}, c = Me((u) => {
      if (!dn(u, n, this.currentDirection))
        return;
      let f = l && l[u] || {};
      r && (f = { min: 0, max: 0 });
      const h = i ? 200 : 1e6, m = i ? 40 : 1e7, v = {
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
      return this.startAxisValueAnimation(u, v);
    });
    return Promise.all(c).then(a);
  }
  startAxisValueAnimation(t, n) {
    const s = this.getAxisMotionValue(t);
    return is(this.visualElement, t), s.start(Qs(t, s, 0, n, this.visualElement, !1));
  }
  stopAnimation() {
    Me((t) => this.getAxisMotionValue(t).stop());
  }
  pauseAnimation() {
    Me((t) => {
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
    Me((n) => {
      const { drag: s } = this.getProps();
      if (!dn(n, s, this.currentDirection))
        return;
      const { projection: i } = this.visualElement, o = this.getAxisMotionValue(n);
      if (i && i.layout) {
        const { min: r, max: a } = i.layout.layoutBox[n];
        o.set(t[n] - Z(r, a, 0.5));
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
    if (!wt(n) || !s || !this.constraints)
      return;
    this.stopAnimation();
    const i = { x: 0, y: 0 };
    Me((r) => {
      const a = this.getAxisMotionValue(r);
      if (a && this.constraints !== !1) {
        const l = a.get();
        i[r] = Ru({ min: l, max: l }, this.constraints[r]);
      }
    });
    const { transformTemplate: o } = this.visualElement.getProps();
    this.visualElement.current.style.transform = o ? o({}, "") : "none", s.root && s.root.updateScroll(), s.updateLayout(), this.resolveConstraints(), Me((r) => {
      if (!dn(r, t, null))
        return;
      const a = this.getAxisMotionValue(r), { min: l, max: c } = this.constraints[r];
      a.set(Z(l, c, i[r]));
    });
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    ku.set(this.visualElement, this);
    const t = this.visualElement.current, n = Kt(t, "pointerdown", (l) => {
      const { drag: c, dragListener: u = !0 } = this.getProps();
      c && u && this.start(l);
    }), s = () => {
      const { dragConstraints: l } = this.getProps();
      wt(l) && l.current && (this.constraints = this.resolveRefConstraints());
    }, { projection: i } = this.visualElement, o = i.addEventListener("measure", s);
    i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), H.read(s);
    const r = Qt(window, "resize", () => this.scalePositionWithinConstraints()), a = i.addEventListener("didUpdate", ({ delta: l, hasLayoutChanged: c }) => {
      this.isDragging && c && (Me((u) => {
        const f = this.getAxisMotionValue(u);
        f && (this.originPoint[u] += l[u].translate, f.set(f.get() + l[u].translate));
      }), this.visualElement.render());
    });
    return () => {
      r(), n(), o(), a && a();
    };
  }
  getProps() {
    const t = this.visualElement.getProps(), { drag: n = !1, dragDirectionLock: s = !1, dragPropagation: i = !1, dragConstraints: o = !1, dragElastic: r = fs, dragMomentum: a = !0 } = t;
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
function dn(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function Nu(e, t = 10) {
  let n = null;
  return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"), n;
}
class Lu extends Qe {
  constructor(t) {
    super(t), this.removeGroupControls = Pe, this.removeListeners = Pe, this.controls = new Iu(t);
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Pe;
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners();
  }
}
const Yi = (e) => (t, n) => {
  e && H.postRender(() => e(t, n));
};
class Fu extends Qe {
  constructor() {
    super(...arguments), this.removePointerDownListener = Pe;
  }
  onPointerDown(t) {
    this.session = new Io(t, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: $o(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: t, onPanStart: n, onPan: s, onPanEnd: i } = this.node.getProps();
    return {
      onSessionStart: Yi(t),
      onStart: Yi(n),
      onMove: s,
      onEnd: (o, r) => {
        delete this.session, i && H.postRender(() => i(o, r));
      }
    };
  }
  mount() {
    this.removePointerDownListener = Kt(this.node.current, "pointerdown", (t) => this.onPointerDown(t));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
const pn = {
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
function qi(e, t) {
  return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
const Bt = {
  correct: (e, t) => {
    if (!t.target)
      return e;
    if (typeof e == "string")
      if (C.test(e))
        e = parseFloat(e);
      else
        return e;
    const n = qi(e, t.target.x), s = qi(e, t.target.y);
    return `${n}% ${s}%`;
  }
}, Ou = {
  correct: (e, { treeScale: t, projectionDelta: n }) => {
    const s = e, i = Je.parse(e);
    if (i.length > 5)
      return s;
    const o = Je.createTransformer(e), r = typeof i[0] != "number" ? 1 : 0, a = n.x.scale * t.x, l = n.y.scale * t.y;
    i[0 + r] /= a, i[1 + r] /= l;
    const c = Z(a, l, 0.5);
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
    })), pn.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(t) {
    const { layoutDependency: n, visualElement: s, drag: i, isPresent: o } = this.props, r = s.projection;
    return r && (r.isPresent = o, i || t.layoutDependency !== n || n === void 0 ? r.willUpdate() : this.safeToRemove(), t.isPresent !== o && (o ? r.promote() : r.relegate() || H.postRender(() => {
      const a = r.getStack();
      (!a || !a.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { projection: t } = this.props.visualElement;
    t && (t.root.didUpdate(), Cs.postRender(() => {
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
function Go(e) {
  const [t, n] = Ar(), s = he(bs);
  return p.jsx(_u, { ...e, layoutGroup: s, switchLayoutGroup: he(jr), isPresent: t, safeToRemove: n });
}
const Bu = {
  borderRadius: {
    ...Bt,
    applyTo: [
      "borderTopLeftRadius",
      "borderTopRightRadius",
      "borderBottomLeftRadius",
      "borderBottomRightRadius"
    ]
  },
  borderTopLeftRadius: Bt,
  borderTopRightRadius: Bt,
  borderBottomLeftRadius: Bt,
  borderBottomRightRadius: Bt,
  boxShadow: Ou
};
function Uu(e, t, n) {
  const s = me(e) ? e : Zt(e);
  return s.start(Qs("", s, t, n)), s.animation;
}
function $u(e) {
  return e instanceof SVGElement && e.tagName !== "svg";
}
const Gu = (e, t) => e.depth - t.depth;
class Wu {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(t) {
    $s(this.children, t), this.isDirty = !0;
  }
  remove(t) {
    Gs(this.children, t), this.isDirty = !0;
  }
  forEach(t) {
    this.isDirty && this.children.sort(Gu), this.isDirty = !1, this.children.forEach(t);
  }
}
function Ku(e, t) {
  const n = Fe.now(), s = ({ timestamp: i }) => {
    const o = i - n;
    o >= t && (Ze(s), e(o - t));
  };
  return H.read(s, !0), () => Ze(s);
}
const Wo = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"], zu = Wo.length, Xi = (e) => typeof e == "string" ? parseFloat(e) : e, Zi = (e) => typeof e == "number" || C.test(e);
function Hu(e, t, n, s, i, o) {
  i ? (e.opacity = Z(
    0,
    // TODO Reinstate this if only child
    n.opacity !== void 0 ? n.opacity : 1,
    Yu(s)
  ), e.opacityExit = Z(t.opacity !== void 0 ? t.opacity : 1, 0, qu(s))) : o && (e.opacity = Z(t.opacity !== void 0 ? t.opacity : 1, n.opacity !== void 0 ? n.opacity : 1, s));
  for (let r = 0; r < zu; r++) {
    const a = `border${Wo[r]}Radius`;
    let l = Ji(t, a), c = Ji(n, a);
    if (l === void 0 && c === void 0)
      continue;
    l || (l = 0), c || (c = 0), l === 0 || c === 0 || Zi(l) === Zi(c) ? (e[a] = Math.max(Z(Xi(l), Xi(c), s), 0), (Le.test(c) || Le.test(l)) && (e[a] += "%")) : e[a] = c;
  }
  (t.rotate || n.rotate) && (e.rotate = Z(t.rotate || 0, n.rotate || 0, s));
}
function Ji(e, t) {
  return e[t] !== void 0 ? e[t] : e.borderRadius;
}
const Yu = /* @__PURE__ */ Ko(0, 0.5, lo), qu = /* @__PURE__ */ Ko(0.5, 0.95, Pe);
function Ko(e, t, n) {
  return (s) => s < e ? 0 : s > t ? 1 : n(/* @__PURE__ */ Rt(e, t, s));
}
function Qi(e, t) {
  e.min = t.min, e.max = t.max;
}
function Ve(e, t) {
  Qi(e.x, t.x), Qi(e.y, t.y);
}
function er(e, t) {
  e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin;
}
function tr(e, t, n, s, i) {
  return e -= t, e = Tn(e, 1 / n, s), i !== void 0 && (e = Tn(e, 1 / i, s)), e;
}
function Xu(e, t = 0, n = 1, s = 0.5, i, o = e, r = e) {
  if (Le.test(t) && (t = parseFloat(t), t = Z(r.min, r.max, t / 100) - r.min), typeof t != "number")
    return;
  let a = Z(o.min, o.max, s);
  e === o && (a -= t), e.min = tr(e.min, t, n, a, i), e.max = tr(e.max, t, n, a, i);
}
function nr(e, t, [n, s, i], o, r) {
  Xu(e, t[n], t[s], t[i], t.scale, o, r);
}
const Zu = ["x", "scaleX", "originX"], Ju = ["y", "scaleY", "originY"];
function sr(e, t, n, s) {
  nr(e.x, t, Zu, n ? n.x : void 0, s ? s.x : void 0), nr(e.y, t, Ju, n ? n.y : void 0, s ? s.y : void 0);
}
function ir(e) {
  return e.translate === 0 && e.scale === 1;
}
function zo(e) {
  return ir(e.x) && ir(e.y);
}
function rr(e, t) {
  return e.min === t.min && e.max === t.max;
}
function Qu(e, t) {
  return rr(e.x, t.x) && rr(e.y, t.y);
}
function or(e, t) {
  return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function Ho(e, t) {
  return or(e.x, t.x) && or(e.y, t.y);
}
function ar(e) {
  return Ee(e.x) / Ee(e.y);
}
function lr(e, t) {
  return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
class ed {
  constructor() {
    this.members = [];
  }
  add(t) {
    $s(this.members, t), t.scheduleRender();
  }
  remove(t) {
    if (Gs(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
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
    const { transformPerspective: c, rotate: u, rotateX: f, rotateY: h, skewX: m, skewY: v } = n;
    c && (s = `perspective(${c}px) ${s}`), u && (s += `rotate(${u}deg) `), f && (s += `rotateX(${f}deg) `), h && (s += `rotateY(${h}deg) `), m && (s += `skewX(${m}deg) `), v && (s += `skewY(${v}deg) `);
  }
  const a = e.x.scale * t.x, l = e.y.scale * t.y;
  return (a !== 1 || l !== 1) && (s += `scale(${a}, ${l})`), s || "none";
}
const ct = {
  type: "projectionFrame",
  totalNodes: 0,
  resolvedTargetDeltas: 0,
  recalculatedProjection: 0
}, Gt = typeof window < "u" && window.MotionDebug !== void 0, Yn = ["", "X", "Y", "Z"], nd = { visibility: "hidden" }, cr = 1e3;
let sd = 0;
function qn(e, t, n, s) {
  const { latestValues: i } = t;
  i[e] && (n[e] = i[e], t.setStaticValue(e, 0), s && (s[e] = 0));
}
function Yo(e) {
  if (e.hasCheckedOptimisedAppear = !0, e.root === e)
    return;
  const { visualElement: t } = e.options;
  if (!t)
    return;
  const n = to(t);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: i, layoutId: o } = e.options;
    window.MotionCancelOptimisedAnimation(n, "transform", H, !(i || o));
  }
  const { parent: s } = e;
  s && !s.hasCheckedOptimisedAppear && Yo(s);
}
function qo({ attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: s, resetTransform: i }) {
  return class {
    constructor(r = {}, a = t == null ? void 0 : t()) {
      this.id = sd++, this.animationId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, Gt && (ct.totalNodes = ct.resolvedTargetDeltas = ct.recalculatedProjection = 0), this.nodes.forEach(od), this.nodes.forEach(dd), this.nodes.forEach(fd), this.nodes.forEach(ad), Gt && window.MotionDebug.record(ct);
      }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = r, this.root = a ? a.root || a : this, this.path = a ? [...a.path, a] : [], this.parent = a, this.depth = a ? a.depth + 1 : 0;
      for (let l = 0; l < this.path.length; l++)
        this.path[l].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Wu());
    }
    addEventListener(r, a) {
      return this.eventHandlers.has(r) || this.eventHandlers.set(r, new Ws()), this.eventHandlers.get(r).add(a);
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
      this.isSVG = $u(r), this.instance = r;
      const { layoutId: l, layout: c, visualElement: u } = this.options;
      if (u && !u.current && u.mount(r), this.root.nodes.add(this), this.parent && this.parent.children.add(this), a && (c || l) && (this.isLayoutDirty = !0), e) {
        let f;
        const h = () => this.root.updateBlockedByResize = !1;
        e(r, () => {
          this.root.updateBlockedByResize = !0, f && f(), f = Ku(h, 250), pn.hasAnimatedSinceResize && (pn.hasAnimatedSinceResize = !1, this.nodes.forEach(dr));
        });
      }
      l && this.root.registerSharedNode(l, this), this.options.animate !== !1 && u && (l || c) && this.addEventListener("didUpdate", ({ delta: f, hasLayoutChanged: h, hasRelativeTargetChanged: m, layout: v }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const g = this.options.transition || u.getDefaultTransition() || yd, { onLayoutAnimationStart: w, onLayoutAnimationComplete: x } = u.getProps(), b = !this.targetLayout || !Ho(this.targetLayout, v) || m, A = !h && m;
        if (this.options.layoutRoot || this.resumeFrom && this.resumeFrom.instance || A || h && (b || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0), this.setAnimationOrigin(f, A);
          const R = {
            ...Os(g, "layout"),
            onPlay: w,
            onComplete: x
          };
          (u.shouldReduceMotion || this.options.layoutRoot) && (R.delay = 0, R.type = !1), this.startAnimation(R);
        } else
          h || dr(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = v;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const r = this.getStack();
      r && r.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, Ze(this.updateProjection);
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
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Yo(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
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
        this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(ur);
        return;
      }
      this.isUpdating || this.nodes.forEach(cd), this.isUpdating = !1, this.nodes.forEach(ud), this.nodes.forEach(id), this.nodes.forEach(rd), this.clearAllSnapshots();
      const a = Fe.now();
      ae.delta = $e(0, 1e3 / 60, a - ae.timestamp), ae.timestamp = a, ae.isProcessing = !0, _n.update.process(ae), _n.preRender.process(ae), _n.render.process(ae), ae.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, Cs.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(ld), this.sharedNodes.forEach(md);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, H.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      H.postRender(() => {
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
      this.layout = this.measure(!1), this.layoutCorrected = ee(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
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
      const r = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, a = this.projectionDelta && !zo(this.projectionDelta), l = this.getTransformTemplate(), c = l ? l(this.latestValues, "") : void 0, u = c !== this.prevTransformTemplateValue;
      r && (a || lt(this.latestValues) || u) && (i(this.instance, c), this.shouldResetTransform = !1, this.scheduleRender());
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
        return ee();
      const l = a.measureViewportBox();
      if (!(((r = this.scroll) === null || r === void 0 ? void 0 : r.wasRoot) || this.path.some(xd))) {
        const { scroll: u } = this.root;
        u && (St(l.x, u.offset.x), St(l.y, u.offset.y));
      }
      return l;
    }
    removeElementScroll(r) {
      var a;
      const l = ee();
      if (Ve(l, r), !((a = this.scroll) === null || a === void 0) && a.wasRoot)
        return l;
      for (let c = 0; c < this.path.length; c++) {
        const u = this.path[c], { scroll: f, options: h } = u;
        u !== this.root && f && h.layoutScroll && (f.wasRoot && Ve(l, r), St(l.x, f.offset.x), St(l.y, f.offset.y));
      }
      return l;
    }
    applyTransform(r, a = !1) {
      const l = ee();
      Ve(l, r);
      for (let c = 0; c < this.path.length; c++) {
        const u = this.path[c];
        !a && u.options.layoutScroll && u.scroll && u !== u.root && At(l, {
          x: -u.scroll.offset.x,
          y: -u.scroll.offset.y
        }), lt(u.latestValues) && At(l, u.latestValues);
      }
      return lt(this.latestValues) && At(l, this.latestValues), l;
    }
    removeTransform(r) {
      const a = ee();
      Ve(a, r);
      for (let l = 0; l < this.path.length; l++) {
        const c = this.path[l];
        if (!c.instance || !lt(c.latestValues))
          continue;
        hs(c.latestValues) && c.updateSnapshot();
        const u = ee(), f = c.measurePageBox();
        Ve(u, f), sr(a, c.latestValues, c.snapshot ? c.snapshot.layoutBox : void 0, u);
      }
      return lt(this.latestValues) && sr(a, this.latestValues), a;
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
          m && m.layout && this.animationProgress !== 1 ? (this.relativeParent = m, this.forceRelativeParentToResolveTarget(), this.relativeTarget = ee(), this.relativeTargetOrigin = ee(), Ht(this.relativeTargetOrigin, this.layout.layoutBox, m.layout.layoutBox), Ve(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0;
        }
        if (!(!this.relativeTarget && !this.targetDelta)) {
          if (this.target || (this.target = ee(), this.targetWithTransforms = ee()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Tu(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Ve(this.target, this.layout.layoutBox), Bo(this.target, this.targetDelta)) : Ve(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget) {
            this.attemptToResolveRelativeTarget = !1;
            const m = this.getClosestProjectingParent();
            m && !!m.resumingFrom == !!this.resumingFrom && !m.options.layoutScroll && m.target && this.animationProgress !== 1 ? (this.relativeParent = m, this.forceRelativeParentToResolveTarget(), this.relativeTarget = ee(), this.relativeTargetOrigin = ee(), Ht(this.relativeTargetOrigin, this.target, m.target), Ve(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0;
          }
          Gt && ct.resolvedTargetDeltas++;
        }
      }
    }
    getClosestProjectingParent() {
      if (!(!this.parent || hs(this.parent.latestValues) || _o(this.parent.latestValues)))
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
      Ve(this.layoutCorrected, this.layout.layoutBox);
      const h = this.treeScale.x, m = this.treeScale.y;
      Mu(this.layoutCorrected, this.treeScale, this.path, l), a.layout && !a.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (a.target = a.layout.layoutBox, a.targetWithTransforms = ee());
      const { target: v } = a;
      if (!v) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (er(this.prevProjectionDelta.x, this.projectionDelta.x), er(this.prevProjectionDelta.y, this.projectionDelta.y)), zt(this.projectionDelta, this.layoutCorrected, v, this.latestValues), (this.treeScale.x !== h || this.treeScale.y !== m || !lr(this.projectionDelta.x, this.prevProjectionDelta.x) || !lr(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", v)), Gt && ct.recalculatedProjection++;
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
      this.prevProjectionDelta = Pt(), this.projectionDelta = Pt(), this.projectionDeltaWithTransform = Pt();
    }
    setAnimationOrigin(r, a = !1) {
      const l = this.snapshot, c = l ? l.latestValues : {}, u = { ...this.latestValues }, f = Pt();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !a;
      const h = ee(), m = l ? l.source : void 0, v = this.layout ? this.layout.source : void 0, g = m !== v, w = this.getStack(), x = !w || w.members.length <= 1, b = !!(g && !x && this.options.crossfade === !0 && !this.path.some(gd));
      this.animationProgress = 0;
      let A;
      this.mixTargetDelta = (R) => {
        const T = R / 1e3;
        fr(f.x, r.x, T), fr(f.y, r.y, T), this.setTargetDelta(f), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Ht(h, this.layout.layoutBox, this.relativeParent.layout.layoutBox), pd(this.relativeTarget, this.relativeTargetOrigin, h, T), A && Qu(this.relativeTarget, A) && (this.isProjectionDirty = !1), A || (A = ee()), Ve(A, this.relativeTarget)), g && (this.animationValues = u, Hu(u, c, this.latestValues, T, b, x)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = T;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(r) {
      this.notifyListeners("animationStart"), this.currentAnimation && this.currentAnimation.stop(), this.resumingFrom && this.resumingFrom.currentAnimation && this.resumingFrom.currentAnimation.stop(), this.pendingAnimation && (Ze(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = H.update(() => {
        pn.hasAnimatedSinceResize = !0, this.currentAnimation = Uu(0, cr, {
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
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(cr), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const r = this.getLead();
      let { targetWithTransforms: a, target: l, layout: c, latestValues: u } = r;
      if (!(!a || !l || !c)) {
        if (this !== r && this.layout && c && Xo(this.options.animationType, this.layout.layoutBox, c.layoutBox)) {
          l = this.target || ee();
          const f = Ee(this.layout.layoutBox.x);
          l.x.min = r.target.x.min, l.x.max = l.x.min + f;
          const h = Ee(this.layout.layoutBox.y);
          l.y.min = r.target.y.min, l.y.max = l.y.min + h;
        }
        Ve(a, l), At(a, u), zt(this.projectionDeltaWithTransform, this.layoutCorrected, a, u);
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
      l.z && qn("z", r, c, this.animationValues);
      for (let u = 0; u < Yn.length; u++)
        qn(`rotate${Yn[u]}`, r, c, this.animationValues), qn(`skew${Yn[u]}`, r, c, this.animationValues);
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
        return this.needsReset = !1, c.opacity = "", c.pointerEvents = hn(r == null ? void 0 : r.pointerEvents) || "", c.transform = u ? u(this.latestValues, "") : "none", c;
      const f = this.getLead();
      if (!this.projectionDelta || !this.layout || !f.target) {
        const g = {};
        return this.options.layoutId && (g.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, g.pointerEvents = hn(r == null ? void 0 : r.pointerEvents) || ""), this.hasProjected && !lt(this.latestValues) && (g.transform = u ? u({}, "") : "none", this.hasProjected = !1), g;
      }
      const h = f.animationValues || f.latestValues;
      this.applyTransformsToTarget(), c.transform = td(this.projectionDeltaWithTransform, this.treeScale, h), u && (c.transform = u(h, c.transform));
      const { x: m, y: v } = this.projectionDelta;
      c.transformOrigin = `${m.origin * 100}% ${v.origin * 100}% 0`, f.animationValues ? c.opacity = f === this ? (l = (a = h.opacity) !== null && a !== void 0 ? a : this.latestValues.opacity) !== null && l !== void 0 ? l : 1 : this.preserveOpacity ? this.latestValues.opacity : h.opacityExit : c.opacity = f === this ? h.opacity !== void 0 ? h.opacity : "" : h.opacityExit !== void 0 ? h.opacityExit : 0;
      for (const g in yn) {
        if (h[g] === void 0)
          continue;
        const { correct: w, applyTo: x } = yn[g], b = c.transform === "none" ? h[g] : w(h[g], f);
        if (x) {
          const A = x.length;
          for (let R = 0; R < A; R++)
            c[x[R]] = b;
        } else
          c[g] = b;
      }
      return this.options.layoutId && (c.pointerEvents = f === this ? hn(r == null ? void 0 : r.pointerEvents) || "" : "none"), c;
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((r) => {
        var a;
        return (a = r.currentAnimation) === null || a === void 0 ? void 0 : a.stop();
      }), this.root.nodes.forEach(ur), this.root.sharedNodes.clear();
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
    o === "size" ? Me((f) => {
      const h = r ? n.measuredBox[f] : n.layoutBox[f], m = Ee(h);
      h.min = s[f].min, h.max = h.min + m;
    }) : Xo(o, n.layoutBox, s) && Me((f) => {
      const h = r ? n.measuredBox[f] : n.layoutBox[f], m = Ee(s[f]);
      h.max = h.min + m, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[f].max = e.relativeTarget[f].min + m);
    });
    const a = Pt();
    zt(a, s, n.layoutBox);
    const l = Pt();
    r ? zt(l, e.applyTransform(i, !0), n.measuredBox) : zt(l, s, n.layoutBox);
    const c = !zo(a);
    let u = !1;
    if (!e.resumeFrom) {
      const f = e.getClosestProjectingParent();
      if (f && !f.resumeFrom) {
        const { snapshot: h, layout: m } = f;
        if (h && m) {
          const v = ee();
          Ht(v, n.layoutBox, h.layoutBox);
          const g = ee();
          Ht(g, s, m.layoutBox), Ho(v, g) || (u = !0), f.options.layoutRoot && (e.relativeTarget = g, e.relativeTargetOrigin = v, e.relativeParent = f);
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
  Gt && ct.totalNodes++, e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function ad(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function ld(e) {
  e.clearSnapshot();
}
function ur(e) {
  e.clearMeasurements();
}
function cd(e) {
  e.isLayoutDirty = !1;
}
function ud(e) {
  const { visualElement: t } = e.options;
  t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function dr(e) {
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
function fr(e, t, n) {
  e.translate = Z(t.translate, 0, n), e.scale = Z(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint;
}
function hr(e, t, n, s) {
  e.min = Z(t.min, n.min, s), e.max = Z(t.max, n.max, s);
}
function pd(e, t, n, s) {
  hr(e.x, t.x, n.x, s), hr(e.y, t.y, n.y, s);
}
function gd(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
const yd = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, mr = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), pr = mr("applewebkit/") && !mr("chrome/") ? Math.round : Pe;
function gr(e) {
  e.min = pr(e.min), e.max = pr(e.max);
}
function vd(e) {
  gr(e.x), gr(e.y);
}
function Xo(e, t, n) {
  return e === "position" || e === "preserve-aspect" && !wu(ar(t), ar(n), 0.2);
}
function xd(e) {
  var t;
  return e !== e.root && ((t = e.scroll) === null || t === void 0 ? void 0 : t.wasRoot);
}
const bd = qo({
  attachResizeListener: (e, t) => Qt(e, "resize", t),
  measureScroll: () => ({
    x: document.documentElement.scrollLeft || document.body.scrollLeft,
    y: document.documentElement.scrollTop || document.body.scrollTop
  }),
  checkIsScrollRoot: () => !0
}), Xn = {
  current: void 0
}, Zo = qo({
  measureScroll: (e) => ({
    x: e.scrollLeft,
    y: e.scrollTop
  }),
  defaultParent: () => {
    if (!Xn.current) {
      const e = new bd({});
      e.mount(window), e.setOptions({ layoutScroll: !0 }), Xn.current = e;
    }
    return Xn.current;
  },
  resetTransform: (e, t) => {
    e.style.transform = t !== void 0 ? t : "none";
  },
  checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed"
}), wd = {
  pan: {
    Feature: Fu
  },
  drag: {
    Feature: Lu,
    ProjectionNode: Zo,
    MeasureLayout: Go
  }
};
function yr(e, t, n) {
  const { props: s } = e;
  e.animationState && s.whileHover && e.animationState.setActive("whileHover", n === "Start");
  const i = "onHover" + n, o = s[i];
  o && H.postRender(() => o(t, sn(t)));
}
class Td extends Qe {
  mount() {
    const { current: t } = this.node;
    t && (this.unmount = wl(t, (n) => (yr(this.node, n, "Start"), (s) => yr(this.node, s, "End"))));
  }
  unmount() {
  }
}
class Pd extends Qe {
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
    this.unmount = nn(Qt(this.node.current, "focus", () => this.onFocus()), Qt(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function vr(e, t, n) {
  const { props: s } = e;
  e.animationState && s.whileTap && e.animationState.setActive("whileTap", n === "Start");
  const i = "onTap" + (n === "End" ? "" : n), o = s[i];
  o && H.postRender(() => o(t, sn(t)));
}
class Sd extends Qe {
  mount() {
    const { current: t } = this.node;
    t && (this.unmount = Al(t, (n) => (vr(this.node, n, "Start"), (s, { success: i }) => vr(this.node, s, i ? "End" : "Cancel")), { useGlobalTarget: this.node.props.globalTapTarget }));
  }
  unmount() {
  }
}
const ps = /* @__PURE__ */ new WeakMap(), Zn = /* @__PURE__ */ new WeakMap(), Ad = (e) => {
  const t = ps.get(e.target);
  t && t(e);
}, Rd = (e) => {
  e.forEach(Ad);
};
function Ed({ root: e, ...t }) {
  const n = e || document;
  Zn.has(n) || Zn.set(n, {});
  const s = Zn.get(n), i = JSON.stringify(t);
  return s[i] || (s[i] = new IntersectionObserver(Rd, { root: e, ...t })), s[i];
}
function Cd(e, t, n) {
  const s = Ed(t);
  return ps.set(e, n), s.observe(e), () => {
    ps.delete(e), s.unobserve(e);
  };
}
const Dd = {
  some: 0,
  all: 1
};
class Vd extends Qe {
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
    ProjectionNode: Zo,
    MeasureLayout: Go
  }
}, gs = { current: null }, Jo = { current: !1 };
function Id() {
  if (Jo.current = !0, !!Ps)
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"), t = () => gs.current = e.matches;
      e.addListener(t), t();
    } else
      gs.current = !1;
}
const Nd = [...Po, fe, Je], Ld = (e) => Nd.find(To(e)), xr = /* @__PURE__ */ new WeakMap();
function Fd(e, t, n) {
  for (const s in t) {
    const i = t[s], o = n[s];
    if (me(i))
      e.addValue(s, i), process.env.NODE_ENV === "development" && Sn(i.version === "11.18.2", `Attempting to mix Motion versions ${i.version} with 11.18.2 may not work as expected.`);
    else if (me(o))
      e.addValue(s, Zt(i, { owner: e }));
    else if (o !== i)
      if (e.hasValue(s)) {
        const r = e.getValue(s);
        r.liveStyle === !0 ? r.jump(i) : r.hasAnimated || r.set(i);
      } else {
        const r = e.getStaticValue(s);
        e.addValue(s, Zt(r !== void 0 ? r : i, { owner: e }));
      }
  }
  for (const s in n)
    t[s] === void 0 && e.removeValue(s);
  return t;
}
const br = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
class Od {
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
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = Xs, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const m = Fe.now();
      this.renderScheduledAt < m && (this.renderScheduledAt = m, H.render(this.render, !1, !0));
    };
    const { latestValues: l, renderState: c, onUpdate: u } = r;
    this.onUpdate = u, this.latestValues = l, this.baseTarget = { ...l }, this.initialValues = n.initial ? { ...l } : {}, this.renderState = c, this.parent = t, this.props = n, this.presenceContext = s, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = i, this.options = a, this.blockInitialAnimation = !!o, this.isControllingVariants = En(n), this.isVariantNode = Vr(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(t && t.current);
    const { willChange: f, ...h } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const m in h) {
      const v = h[m];
      l[m] !== void 0 && me(v) && v.set(l[m], !1);
    }
  }
  mount(t) {
    this.current = t, xr.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((n, s) => this.bindToMotionValue(s, n)), Jo.current || Id(), this.shouldReduceMotion = this.reducedMotionConfig === "never" ? !1 : this.reducedMotionConfig === "always" ? !0 : gs.current, process.env.NODE_ENV !== "production" && Sn(this.shouldReduceMotion !== !0, "You have Reduced Motion enabled on your device. Animations may not appear as expected."), this.parent && this.parent.children.add(this), this.update(this.props, this.presenceContext);
  }
  unmount() {
    xr.delete(this.current), this.projection && this.projection.unmount(), Ze(this.notifyUpdate), Ze(this.render), this.valueSubscriptions.forEach((t) => t()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent && this.parent.children.delete(this);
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
    const s = ht.has(t), i = n.on("change", (a) => {
      this.latestValues[t] = a, this.props.onUpdate && H.preRender(this.notifyUpdate), s && this.projection && (this.projection.isTransformDirty = !0);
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
    for (t in Et) {
      const n = Et[t];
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
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : ee();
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
    for (let s = 0; s < br.length; s++) {
      const i = br[s];
      this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
      const o = "on" + i, r = t[o];
      r && (this.propEventSubscriptions[i] = this.on(i, r));
    }
    this.prevMotionValues = Fd(this, this.scrapeMotionValuesFromProps(t, this.prevProps, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue(), this.onUpdate && this.onUpdate(this);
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
    return s === void 0 && n !== void 0 && (s = Zt(n === null ? void 0 : n, { owner: this }), this.addValue(t, s)), s;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(t, n) {
    var s;
    let i = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : (s = this.getBaseTargetFromProps(this.props, t)) !== null && s !== void 0 ? s : this.readValueFromInstance(this.current, t, this.options);
    return i != null && (typeof i == "string" && (bo(i) || uo(i)) ? i = parseFloat(i) : !Ld(i) && Je.test(n) && (i = yo(t, n)), this.setBaseTarget(t, me(i) ? i.get() : i)), me(i) ? i.get() : i;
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
      const r = Vs(this.props, s, (n = this.presenceContext) === null || n === void 0 ? void 0 : n.custom);
      r && (i = r[t]);
    }
    if (s && i !== void 0)
      return i;
    const o = this.getBaseTargetFromProps(this.props, t);
    return o !== void 0 && !me(o) ? o : this.initialValues[t] !== void 0 && i === void 0 ? void 0 : this.baseTarget[t];
  }
  on(t, n) {
    return this.events[t] || (this.events[t] = new Ws()), this.events[t].add(n);
  }
  notify(t, ...n) {
    this.events[t] && this.events[t].notify(...n);
  }
}
class Qo extends Od {
  constructor() {
    super(...arguments), this.KeyframeResolver = So;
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
    me(t) && (this.childSubscription = t.on("change", (n) => {
      this.current && (this.current.textContent = `${n}`);
    }));
  }
}
function _d(e) {
  return window.getComputedStyle(e);
}
class Bd extends Qo {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = _r;
  }
  readValueFromInstance(t, n) {
    if (ht.has(n)) {
      const s = qs(n);
      return s && s.default || 0;
    } else {
      const s = _d(t), i = (Lr(n) ? s.getPropertyValue(n) : s[n]) || 0;
      return typeof i == "string" ? i.trim() : i;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: n }) {
    return Uo(t, n);
  }
  build(t, n, s) {
    ks(t, n, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, n, s) {
    return Fs(t, n, s);
  }
}
class Ud extends Qo {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = ee;
  }
  getBaseTargetFromProps(t, n) {
    return t[n];
  }
  readValueFromInstance(t, n) {
    if (ht.has(n)) {
      const s = qs(n);
      return s && s.default || 0;
    }
    return n = Br.has(n) ? n : Es(n), t.getAttribute(n);
  }
  scrapeMotionValuesFromProps(t, n, s) {
    return Gr(t, n, s);
  }
  build(t, n, s) {
    Is(t, n, this.isSVGTag, s.transformTemplate);
  }
  renderInstance(t, n, s, i) {
    Ur(t, n, s, i);
  }
  mount(t) {
    this.isSVGTag = Ls(t.tagName), super.mount(t);
  }
}
const $d = (e, t) => Ds(e) ? new Ud(t) : new Bd(t, {
  allowProjection: e !== Tr
}), Gd = /* @__PURE__ */ ml({
  ...fu,
  ...jd,
  ...wd,
  ...kd
}, $d), Ye = /* @__PURE__ */ Da(Gd), Wd = ({
  onSendVoiceMessage: e,
  disabled: t = !1
}) => {
  const [n, s] = te("idle"), [i, o] = te(0), [r, a] = te(null), [l, c] = te(null), [u, f] = te(!1), [h, m] = te(Array(40).fill(0)), [v, g] = te(Array(15).fill(6)), [w, x] = te(null), b = re(null), A = re(null), R = re(null), T = re(null), V = re(null), F = re(null), D = re(!1);
  Te(() => {
    (async () => {
      try {
        if (navigator.permissions) {
          const K = await navigator.permissions.query({ name: "microphone" });
          x(K.state === "granted");
        } else
          x(null);
      } catch (K) {
        console.warn("Could not check microphone permissions:", K), x(null);
      }
    })();
  }, []);
  const Y = (j) => {
    const K = Math.floor(j / 60).toString().padStart(2, "0"), U = (j % 60).toString().padStart(2, "0");
    return `${K}:${U}`;
  }, oe = async () => {
    if (R.current || D.current) {
      console.log("⚠️ Recording already in progress, skipping...");
      return;
    }
    D.current = !0;
    try {
      console.log("🎤 Starting recording...");
      const j = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: !0,
          noiseSuppression: !0,
          sampleRate: 44100
        }
      });
      A.current = j, x(!0);
      let K = "audio/webm";
      MediaRecorder.isTypeSupported("audio/webm") || (MediaRecorder.isTypeSupported("audio/wav") ? K = "audio/wav" : MediaRecorder.isTypeSupported("audio/mp4") ? K = "audio/mp4" : K = "audio/ogg");
      const U = new MediaRecorder(j, { mimeType: K }), $ = [];
      U.ondataavailable = (k) => {
        k.data.size > 0 && $.push(k.data);
      }, U.onstop = () => {
        if ($.length === 0) {
          console.warn("⚠️ No audio data recorded"), s("idle");
          return;
        }
        const k = new Blob($, { type: K });
        a(k);
        const Ge = URL.createObjectURL(k);
        c(Ge), s("preview"), console.log("✅ Recording completed, blob size:", k.size);
      }, U.onerror = (k) => {
        console.error("❌ Recording error:", k), le();
      }, b.current = U, U.start(100), s("recording"), o(0);
      let ce = Date.now();
      R.current = setInterval(() => {
        const k = Math.floor((Date.now() - ce) / 1e3);
        o(k), k >= 300 && le();
      }, 1e3), T.current = setInterval(() => {
        m(
          (k) => k.map((Ge, J) => {
            const ve = Math.sin(J * 0.3 + Date.now() * 5e-3) * 15 + 20, ue = Math.random() * 25;
            return Math.max(5, Math.min(50, ve + ue));
          })
        );
      }, 100), console.log("✅ Recording started");
    } catch (j) {
      if (console.error("❌ Error starting recording:", j), x(!1), s("idle"), D.current = !1, j instanceof DOMException)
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
      D.current = !1;
    }
  }, le = () => {
    console.log("⏹️ Stopping recording..."), console.log("🕒 Current timerRef.current:", R.current), console.log("🕒 Current recordingTime before clearing:", i), R.current ? (clearInterval(R.current), R.current = null, console.log("✅ Timer cleared")) : console.log("❌ No timer to clear"), T.current && (clearInterval(T.current), T.current = null), b.current && b.current.state !== "inactive" && b.current.stop(), A.current && (A.current.getTracks().forEach((j) => j.stop()), A.current = null), m(Array(40).fill(0));
  }, Se = () => {
    console.log("❌ Canceling recording..."), le(), o(0), a(null), l && (URL.revokeObjectURL(l), c(null)), e(null, 0);
  }, pe = () => {
    var j;
    l && (u ? ((j = F.current) == null || j.pause(), f(!1), V.current && (clearInterval(V.current), V.current = null), g(Array(15).fill(6))) : (F.current ? F.current.currentTime = 0 : (F.current = new Audio(l), F.current.onended = () => {
      f(!1), V.current && (clearInterval(V.current), V.current = null), g(Array(15).fill(6));
    }), F.current.play(), f(!0), V.current = setInterval(() => {
      g(
        (K) => K.map((U, $) => {
          const ce = Math.sin($ * 0.4 + Date.now() * 3e-3) * 6 + 8, k = Math.random() * 4;
          return Math.max(4, Math.min(16, ce + k));
        })
      );
    }, 100)));
  }, ye = () => {
    if (r) {
      if (i < 1) {
        alert("Recording too short. Please record for at least 1 second.");
        return;
      }
      e(r, i), l && URL.revokeObjectURL(l), s("idle"), a(null), c(null), o(0), f(!1);
    }
  };
  return Te(() => {
    const j = (K) => {
      K.key === "Escape" && Se();
    };
    return document.addEventListener("keydown", j), () => document.removeEventListener("keydown", j);
  }, []), Te(() => {
    let j = !0;
    return (async () => {
      n === "idle" && !R.current && j && await oe();
    })(), () => {
      j = !1;
    };
  }, []), Te(() => () => {
    R.current && clearInterval(R.current), T.current && clearInterval(T.current), V.current && clearInterval(V.current), A.current && A.current.getTracks().forEach((j) => j.stop()), l && URL.revokeObjectURL(l), F.current && F.current.pause();
  }, [l]), n === "idle" ? null : /* @__PURE__ */ p.jsx(wa, { children: /* @__PURE__ */ p.jsx(
    Ye.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      className: "fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 no-drag p-4",
      onClick: (j) => j.target === j.currentTarget && Se(),
      children: /* @__PURE__ */ p.jsx(
        Ye.div,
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
                    Ye.div,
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
                    onClick: Se,
                    className: "w-6 h-6 rounded-full bg-GreatifyNeutral-100 hover:bg-GreatifyNeutral-200 flex items-center justify-center transition-colors",
                    children: /* @__PURE__ */ p.jsx(Jn, { className: "h-4 w-4 text-GreatifyNeutral-600" })
                  }
                )
              ] }),
              /* @__PURE__ */ p.jsx("div", { className: "text-center mb-4", children: /* @__PURE__ */ p.jsx("div", { className: "text-2xl font-mono font-bold text-GreatifyNeutral-800", children: Y(i) }) }),
              /* @__PURE__ */ p.jsx("div", { className: "flex items-end justify-center h-12 gap-0.5 mb-4", children: h.slice(0, 20).map((j, K) => /* @__PURE__ */ p.jsx(
                Ye.div,
                {
                  className: "bg-GreatifyGreen-500 rounded-full w-1",
                  animate: { height: `${Math.max(2, j * 0.3)}px` },
                  transition: { duration: 0.1 }
                },
                K
              )) }),
              /* @__PURE__ */ p.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ p.jsx(
                Ye.button,
                {
                  whileHover: { scale: 1.05 },
                  whileTap: { scale: 0.95 },
                  onClick: le,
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
                  /* @__PURE__ */ p.jsx(Qn, { className: "h-4 w-4 text-GreatifyPurple-500" }),
                  /* @__PURE__ */ p.jsx("span", { className: "text-sm font-medium text-GreatifyNeutral-700", children: "Preview" })
                ] }),
                /* @__PURE__ */ p.jsx(
                  "button",
                  {
                    onClick: Se,
                    className: "w-6 h-6 rounded-full bg-GreatifyNeutral-100 hover:bg-GreatifyNeutral-200 flex items-center justify-center transition-colors",
                    children: /* @__PURE__ */ p.jsx(Jn, { className: "h-4 w-4 text-GreatifyNeutral-600" })
                  }
                )
              ] }),
              /* @__PURE__ */ p.jsxs("div", { className: "flex items-center gap-3 mb-4 p-3 bg-GreatifyNeutral-50 rounded-xl", children: [
                /* @__PURE__ */ p.jsx(
                  Ye.button,
                  {
                    whileHover: { scale: 1.05 },
                    whileTap: { scale: 0.95 },
                    onClick: pe,
                    className: "w-10 h-10 bg-GreatifyPurple-500 hover:bg-GreatifyPurple-600 rounded-full flex items-center justify-center text-white transition-colors",
                    children: u ? /* @__PURE__ */ p.jsx(Pr, { className: "h-4 w-4" }) : /* @__PURE__ */ p.jsx(Qn, { className: "h-4 w-4 ml-0.5" })
                  }
                ),
                /* @__PURE__ */ p.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ p.jsx("div", { className: "text-xs text-GreatifyNeutral-600 mb-1", children: Y(i) }),
                  /* @__PURE__ */ p.jsx("div", { className: "flex items-center gap-0.5 h-4", children: v.map((j, K) => /* @__PURE__ */ p.jsx(
                    "div",
                    {
                      className: "bg-GreatifyPurple-300 rounded-full w-0.5",
                      style: {
                        height: `${j}px`
                      }
                    },
                    K
                  )) })
                ] })
              ] }),
              /* @__PURE__ */ p.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ p.jsxs(
                  Ye.button,
                  {
                    whileHover: { scale: 1.02 },
                    whileTap: { scale: 0.98 },
                    onClick: Se,
                    className: "flex-1 bg-GreatifyNeutral-100 hover:bg-GreatifyNeutral-200 text-GreatifyNeutral-700 py-3 px-4 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2",
                    children: [
                      /* @__PURE__ */ p.jsx(fa, { className: "h-4 w-4" }),
                      "Delete"
                    ]
                  }
                ),
                /* @__PURE__ */ p.jsxs(
                  Ye.button,
                  {
                    whileHover: { scale: 1.02 },
                    whileTap: { scale: 0.98 },
                    onClick: ye,
                    className: "flex-1 bg-GreatifyGreen-500 hover:bg-GreatifyGreen-600 text-white py-3 px-4 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2",
                    children: [
                      /* @__PURE__ */ p.jsx(Sr, { className: "h-4 w-4" }),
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
class fn {
  constructor(t) {
    ei(this, "openai");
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
const Kd = {
  primary: "#00773F",
  secondary: "#00373A",
  accent: "#F59E0B",
  background: "#FFFFFF",
  surface: "#F8F9FA",
  text: "#111827",
  textSecondary: "#6B7280",
  border: "#E5E7EB",
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444"
}, zd = {
  header: "linear-gradient(135deg, #00373A 0%, #00773F 100%)",
  background: "linear-gradient(135deg, #F8F9FA 0%, #E5E7EB 100%)",
  button: "linear-gradient(135deg, #00773F 0%, #059669 100%)",
  messageUser: "linear-gradient(135deg, #00773F 0%, #059669 100%)",
  messageAssistant: "linear-gradient(135deg, #F3F4F6 0%, #E5E7EB 100%)"
}, Hd = {
  width: 500,
  height: "85vh",
  maxWidth: "90vw",
  maxHeight: "90vh",
  borderRadius: "12px",
  headerHeight: 60,
  fontSize: "14px",
  messageBubbleRadius: "8px"
}, Yd = {
  x: 50,
  y: 50,
  defaultPosition: "bottom-right"
}, nf = (e) => {
  const {
    onClose: t,
    // AI Configuration
    openaiApiKey: n,
    aiProvider: s,
    apiEndpoint: i,
    // Context
    chatContext: o = "general",
    chatContextContent: r = "",
    // Basic Customization
    title: a = "Arya AI Assistant",
    subtitle: l = "Online • Ready to help",
    welcomeMessage: c,
    placeholder: u = "Type a message...",
    // theme = 'light', // TODO: Implement theme switching
    // Visual Customization
    colors: f = {},
    gradients: h = {},
    icons: m = {},
    sizing: v = {},
    branding: g = {},
    position: w = {},
    // Features
    enableVoice: x = !0,
    enableDragging: b = !0,
    enableMinimize: A = !1,
    showNewChatButton: R = !0,
    // showTimestamps = false, // TODO: Implement timestamps
    // showTypingIndicator = true, // TODO: Implement typing indicator control
    showBranding: T = !0,
    // enableSoundEffects = false, // TODO: Implement sound effects
    // Behavior
    autoFocus: V = !0,
    closeOnEscape: F = !0,
    // savePosition = false, // TODO: Implement position saving
    // saveHistory = false, // TODO: Implement history saving
    // maxMessages = 100, // TODO: Implement message limit
    // typingSpeed = 50, // TODO: Implement typing speed control
    // Styling Classes
    className: D = "",
    headerClassName: Y = "",
    // bodyClassName = '', // TODO: Apply to message body
    inputClassName: oe = "",
    buttonClassName: le = "",
    // Custom Components
    customHeader: Se,
    customFooter: pe,
    // customMessageBubble, // TODO: Implement custom message renderer
    customInputArea: ye,
    // Callbacks
    // onMessageSent, // TODO: Implement message sent callback
    // onMessageReceived, // TODO: Implement message received callback
    onError: j,
    onMinimize: K,
    // onMaximize, // TODO: Implement maximize callback
    onPositionChange: U
    // onThemeChange // TODO: Implement theme change callback
  } = e, $ = { ...Kd, ...f }, ce = { ...zd, ...h }, k = { ...Hd, ...v }, Ge = { ...Yd, ...w }, J = {
    "--chat-primary": $.primary,
    "--chat-secondary": $.secondary,
    "--chat-accent": $.accent,
    "--chat-background": $.background,
    "--chat-surface": $.surface,
    "--chat-text": $.text,
    "--chat-text-secondary": $.textSecondary,
    "--chat-border": $.border,
    "--chat-success": $.success,
    "--chat-warning": $.warning,
    "--chat-error": $.error,
    "--chat-gradient-header": ce.header,
    "--chat-gradient-background": ce.background,
    "--chat-gradient-button": ce.button,
    "--chat-gradient-user": ce.messageUser,
    "--chat-gradient-assistant": ce.messageAssistant,
    "--chat-width": typeof k.width == "number" ? `${k.width}px` : k.width,
    "--chat-height": typeof k.height == "number" ? `${k.height}px` : k.height,
    "--chat-border-radius": k.borderRadius,
    "--chat-header-height": typeof k.headerHeight == "number" ? `${k.headerHeight}px` : k.headerHeight,
    "--chat-font-size": k.fontSize,
    "--chat-bubble-radius": k.messageBubbleRadius
  }, [ve, ue] = te([]), [et, tt] = te(""), [Oe, Ae] = te(!1), [We, je] = te(null), [Vn, mt] = te(!1), [Mn, pt] = te({}), [gt, Ke] = te(!1), [jn, kt] = te(null), [nt, st] = te(null), [rn, xe] = te(null), [Ce, ze] = te(null), yt = re(null), vt = re(null), it = re(null), kn = re(null), be = re(null), _e = Yt((S = !0) => {
    yt.current && yt.current.scrollIntoView({
      behavior: S ? "smooth" : "auto",
      block: "end"
    });
  }, []), In = () => {
    if (!vt.current) return !0;
    const { scrollTop: S, scrollHeight: N, clientHeight: E } = vt.current;
    return S + E >= N - 100;
  };
  Te(() => {
    ve.length > 0 && In() && setTimeout(() => {
      _e(!0);
    }, 50);
  }, [ve]), Te(() => {
    try {
      const S = [n, s, i].filter(Boolean).length;
      if (S === 0) {
        st("external"), xe(null);
        return;
      }
      if (S > 1) {
        xe("Please provide only one AI configuration: openaiApiKey, aiProvider, or apiEndpoint");
        return;
      }
      if (n) {
        if (!fn.isValidApiKey(n)) {
          xe("Invalid OpenAI API key format");
          return;
        }
        kt(new fn(n)), st("openai"), xe(null);
      } else if (s)
        if (s.type === "openai" && s.apiKey) {
          if (!fn.isValidApiKey(s.apiKey)) {
            xe("Invalid OpenAI API key format");
            return;
          }
          kt(new fn(s.apiKey)), st("openai"), xe(null);
        } else if (s.type === "external")
          st("external"), xe(null);
        else {
          xe("Invalid AI provider configuration");
          return;
        }
      else i && (st("external"), xe(null));
    } catch (S) {
      const N = S instanceof Error ? S.message : "Failed to initialize AI service";
      xe(N), j && j(N);
    }
  }, [n, s, i, j]);
  const It = Yt(() => {
    const S = () => o === "liveexam" ? "I'm here to help you with your exam. Feel free to ask for hints or clarifications!" : o === "support" ? "Hello! I'm your support assistant. How can I help you today?" : "Hello! I'm your AI assistant. How can I help you today?", N = {
      id: bt(),
      type: "assistant",
      content: [{
        type: "text",
        content: c || S()
      }],
      isComplete: !0,
      timestamp: Date.now(),
      chatContext: o,
      chatContextContent: r
    };
    ue([N]), setTimeout(() => {
      _e(!1);
    }, 100);
  }, [o, r, c, _e]);
  Te(() => {
    nt && !rn && It();
  }, [nt, rn, It]);
  const Nn = () => {
    Ke(!0);
  }, Ln = (S, N) => {
    Ke(!1), U && U({ x: N.x, y: N.y });
  };
  Te(() => {
    if (F) {
      const S = (N) => {
        N.key === "Escape" && t();
      };
      return document.addEventListener("keydown", S), () => document.removeEventListener("keydown", S);
    }
  }, [F, t]), Te(() => {
    const S = () => {
      document.body.style.overflow = "hidden";
    }, N = () => {
      document.body.style.overflow = "";
    }, E = document.getElementById("ai-chat-modal");
    return E && (E.addEventListener("mouseenter", S), E.addEventListener("mouseleave", N)), () => {
      E && (E.removeEventListener("mouseenter", S), E.removeEventListener("mouseleave", N)), document.body.style.overflow = "";
    };
  }, []);
  const Nt = () => (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: !0
  }), Fn = (S, N = 0) => {
    const E = [];
    for (let O = 0; O < S; O++) {
      const q = Math.abs(
        Math.sin(O * 0.4) * 0.5 + Math.sin(O * 0.12) * 0.3 + Math.sin(O * 0.88) * 0.2 + Math.random() * 0.3
      ) * 100, ne = Math.floor(q * 0.16 + 10);
      E.push({
        height: ne,
        isPlayed: O < S * N / 100
      });
    }
    return E;
  }, on = (S) => {
    const N = S.reduce((q, ne) => q + (ne.type === "text" ? ne.content.length : 0), 0);
    let E, O;
    return N < 100 ? (E = 50, O = 1) : N < 300 ? (E = 30, O = 2) : N < 600 ? (E = 20, O = 3) : (E = 15, O = 4), new Promise((q) => {
      let ne = 0, Be = 0, Re = "";
      be.current = setInterval(() => {
        if (ne < S.length) {
          const B = S[ne];
          if (B.type === "text")
            if (Be < B.content.length) {
              const z = Math.min(Be + O, B.content.length), I = B.content.slice(Be, z);
              Re += I, Be = z, ue((se) => {
                const de = [...se], Ie = de.length - 1;
                return de[Ie] && (de[Ie] = {
                  ...de[Ie],
                  content: [{
                    type: "text",
                    content: Re
                  }],
                  isComplete: !1
                }), de;
              });
            } else
              ne++, Be = 0;
          else B.type === "button" && (ue((z) => {
            const I = [...z], se = I.length - 1;
            if (I[se]) {
              const de = [...I[se].content || []];
              de.push(B), I[se] = {
                ...I[se],
                content: de,
                isComplete: !1
              };
            }
            return I;
          }), ne++);
        } else
          ue((B) => {
            const z = [...B], I = z.length - 1;
            return z[I] && (z[I] = {
              ...z[I],
              isComplete: !0
            }), z;
          }), clearInterval(be.current), Ae(!1), q();
      }, E);
    });
  };
  Te(() => () => {
    be.current && (clearInterval(be.current), be.current = null);
  }, []);
  const rt = async (S, N = "text", E, O = !1) => {
    if (N === "voice" && E) {
      const Re = {
        id: bt(),
        type: "assistant",
        content: [],
        // Empty content will show loading dots
        isComplete: !1,
        timestamp: Date.now(),
        chatContext: o,
        chatContextContent: r
      };
      ue((B) => [...B, Re]), Ae(!0);
      try {
        const B = new FormData();
        B.append("message", E.audioBlob, `voice_${E.messageId}.webm`), B.append("duration", E.duration.toString()), B.append("chat_context", o), B.append("chat_context_content", r), B.append("message_history", JSON.stringify(ve.slice(-5)));
        const z = await fetch(`https://arya-backend-go68.onrender.com/api/chat_bot_v3/${bt()}`, {
          method: "POST",
          body: B
        });
        if (!z.ok)
          throw new Error("Failed to send voice message");
        const I = await z.json();
        if (I.success && I.message)
          ue((se) => {
            const de = [...se], Ie = de.length - 1;
            return Ie >= 0 && de[Ie].type === "assistant" && (de[Ie].id = I.message.id, de[Ie].timestamp = I.message.timestamp), de;
          }), await on([{ type: "text", content: I.message.content || "I've received your voice message. How else can I help you?" }]);
        else
          throw Ae(!1), new Error(I.error || "Failed to get response");
      } catch (B) {
        console.error("Error sending voice message:", B), Ae(!1), ue((z) => {
          const I = [...z], se = I.length - 1;
          return se >= 0 && I[se].type === "assistant" && (I[se] = {
            ...I[se],
            content: [{
              type: "text",
              content: "Sorry, I encountered an error processing your voice message. Please try again."
            }],
            isComplete: !0
          }), I;
        });
      }
      return;
    }
    if (!(S || et.trim()) || Oe) return;
    be.current && (clearInterval(be.current), be.current = null);
    const ne = {
      id: bt(),
      type: "user",
      content: [{
        type: "text",
        content: et.trim()
      }],
      isComplete: !0,
      timestamp: Date.now(),
      chatContext: o,
      chatContextContent: r
    }, Be = {
      id: bt(),
      type: "assistant",
      content: [],
      // Empty content will show loading dots
      isComplete: !1,
      timestamp: Date.now(),
      chatContext: o,
      chatContextContent: r
    };
    ue((Re) => [...Re, ne, Be]), tt(""), Ae(!0), setTimeout(() => {
      _e(!0);
    }, 100);
    try {
      const Re = await fetch(`https://arya-backend-go68.onrender.com/api/chat_bot_v3/${bt()}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: et.trim(),
          chat_context: o,
          chat_context_content: r,
          message_history: ve.slice(-5)
          // Last 5 messages for context
        })
      });
      if (!Re.ok)
        throw new Error("Failed to send message");
      const B = await Re.json();
      if (B.success && B.message)
        ue((z) => {
          const I = [...z], se = I.length - 1;
          return se >= 0 && I[se].type === "assistant" && (I[se].id = B.message.id, I[se].timestamp = B.message.timestamp), I;
        }), await on(B.message.content);
      else
        throw Ae(!1), new Error(B.error || "Failed to get response");
    } catch (Re) {
      console.error("Error sending message:", Re), Ae(!1), ue((B) => {
        const z = [...B], I = z.length - 1;
        return I >= 0 && z[I].type === "assistant" && (z[I] = {
          ...z[I],
          content: [{
            type: "text",
            content: "Sorry, I encountered an error. Please try again."
          }],
          isComplete: !0
        }), z;
      });
    }
  }, an = (S, N) => {
    if (mt(!1), !S) {
      console.log("🎤 Voice recording canceled");
      return;
    }
    console.log("🎤 Received voice message:", { size: S.size, duration: N });
    const E = URL.createObjectURL(S), O = `voice_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`, q = {
      id: O,
      type: "user",
      content: [],
      isComplete: !0,
      timestamp: Date.now(),
      voiceData: {
        duration: N,
        audioUrl: E,
        progress: 0,
        status: "completed",
        transcription: void 0
      }
    };
    ue((ne) => [...ne, q]), pt((ne) => ({ ...ne, [O]: 0 })), setTimeout(() => {
      _e(!0);
    }, 100), rt("", "voice", { audioBlob: S, duration: N, messageId: O });
  }, He = (S) => {
    if (console.log("🔊 Toggle play voice message, messageId:", S), console.log("🔊 Currently playing:", We), We === S)
      console.log("⏸️ Pausing currently playing audio"), Ce && (console.log("⏸️ Pausing audio element"), Ce.pause()), je(null), it.current && clearInterval(it.current);
    else {
      console.log("▶️ Starting new audio playback"), Ce && (console.log("⏹️ Stopping previous audio"), Ce.pause(), Ce.currentTime = 0), We !== null && it.current && clearInterval(it.current), console.log("🔍 Looking for message with ID:", S), console.log("🔍 Total messages:", ve.length);
      const N = ve.find((O) => O.id === S);
      if (console.log("🔍 Found message:", N), !N || !N.voiceData) {
        console.log("❌ No message or voice data found");
        return;
      }
      console.log("🔊 Voice data:", N.voiceData), console.log("🔊 Audio URL:", N.voiceData.audioUrl);
      const E = new Audio(N.voiceData.audioUrl);
      console.log("🔊 Audio element created:", E), ze(E), je(S), E.onloadedmetadata = () => {
        console.log("✅ Audio metadata loaded");
        const O = E.duration;
        console.log("⏱️ Audio duration:", O, "seconds"), E.ontimeupdate = () => {
          const q = E.currentTime / O * 100;
          console.log("⏱️ Playback progress:", q.toFixed(1) + "%"), pt((ne) => ({ ...ne, [S]: q }));
        }, E.onended = () => {
          console.log("✅ Audio playback ended"), je(null), pt((q) => ({ ...q, [S]: 0 })), ze(null);
        }, E.onerror = (q) => {
          console.error("❌ Audio error event:", q), console.error("❌ Audio error details:", {
            error: E.error,
            networkState: E.networkState,
            readyState: E.readyState,
            src: E.src
          }), je(null), ze(null), console.error("Error playing voice message");
        }, E.oncanplay = () => {
          console.log("✅ Audio can start playing");
        }, E.oncanplaythrough = () => {
          console.log("✅ Audio can play through without buffering");
        }, console.log("▶️ Starting audio playback..."), E.play().then(() => {
          console.log("✅ Audio playback started successfully");
        }).catch((q) => {
          console.error("❌ Error starting audio playback:", q), je(null), ze(null), console.error("Could not play voice message");
        });
      }, E.onloadstart = () => {
        console.log("🔄 Audio load started");
      }, E.onloadeddata = () => {
        console.log("📥 Audio data loaded");
      };
    }
  }, Lt = (S) => {
    S.key === "Enter" && !S.shiftKey && (S.preventDefault(), rt());
  }, Ft = () => {
    be.current && (clearInterval(be.current), be.current = null), Ce && (Ce.pause(), Ce.currentTime = 0, ze(null)), mt(!1), ue([]), tt(""), Ae(!1), je(null), pt({}), It(), setTimeout(() => {
      _e(!1);
    }, 100);
  };
  return Te(() => () => {
    Ce && (Ce.pause(), ze(null)), ve.forEach((S) => {
      S.voiceData && S.voiceData.audioUrl && S.voiceData.audioUrl.startsWith("blob:") && URL.revokeObjectURL(S.voiceData.audioUrl);
    });
  }, []), /* @__PURE__ */ p.jsx(
    ua,
    {
      onStart: Nn,
      onStop: Ln,
      handle: ".draggable-handle",
      cancel: ".no-drag",
      bounds: "parent",
      defaultPosition: { x: Ge.x, y: Ge.y },
      disabled: !b,
      children: /* @__PURE__ */ p.jsx(
        "div",
        {
          className: `fixed z-[999999] bottom-14 right-5 ${gt ? "cursor-grabbing" : b ? "cursor-grab" : ""} ${D}`,
          style: {
            ...J,
            fontFamily: k.fontSize || "Yellix, sans-serif"
          },
          id: "ai-chat-modal",
          children: /* @__PURE__ */ p.jsx(
            "div",
            {
              className: "min-h-[400px] relative",
              style: {
                width: J["--chat-width"],
                height: J["--chat-height"],
                maxWidth: k.maxWidth,
                maxHeight: k.maxHeight
              },
              children: /* @__PURE__ */ p.jsxs(
                "div",
                {
                  className: "h-full w-full flex flex-col overflow-hidden shadow-2xl border border-GreatifyNeutral-200/50",
                  style: {
                    borderRadius: J["--chat-border-radius"],
                    backgroundColor: J["--chat-background"]
                  },
                  children: [
                    Se || /* @__PURE__ */ p.jsxs(
                      "div",
                      {
                        style: {
                          background: J["--chat-gradient-header"],
                          boxShadow: "0 4px 30px rgba(0, 55, 58, 0.1)",
                          height: J["--chat-header-height"]
                        },
                        className: `flex items-center justify-between px-4 py-3 relative z-10 ${b ? "draggable-handle" : ""} ${Y}`,
                        children: [
                          /* @__PURE__ */ p.jsxs("div", { className: "flex items-center gap-3", children: [
                            /* @__PURE__ */ p.jsxs("div", { className: "relative", children: [
                              g != null && g.logo ? typeof g.logo == "string" ? /* @__PURE__ */ p.jsx("img", { src: g.logo, alt: "Logo", className: "w-8 h-8 rounded-lg" }) : g.logo : /* @__PURE__ */ p.jsx("div", { className: "w-8 h-8 rounded-lg bg-white/10 backdrop-blur-xl flex items-center justify-center", children: m.assistant || /* @__PURE__ */ p.jsx(ti, { className: "h-5 w-5 text-white" }) }),
                              /* @__PURE__ */ p.jsx(
                                "div",
                                {
                                  className: "absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white",
                                  style: { backgroundColor: J["--chat-success"] }
                                }
                              )
                            ] }),
                            /* @__PURE__ */ p.jsxs("div", { className: "flex flex-col", children: [
                              /* @__PURE__ */ p.jsxs("span", { className: "text-white/90 text-base font-semibold", children: [
                                (g == null ? void 0 : g.brandName) || a,
                                o === "liveexam" && /* @__PURE__ */ p.jsx("span", { className: "text-white/60 text-xs ml-2", children: "• Exam Mode" })
                              ] }),
                              /* @__PURE__ */ p.jsx("span", { className: "text-white/60 text-[11px]", children: (g == null ? void 0 : g.brandSubtitle) || l })
                            ] })
                          ] }),
                          /* @__PURE__ */ p.jsxs("div", { className: "flex items-center gap-2", children: [
                            R && ve.length > 0 && /* @__PURE__ */ p.jsx(
                              "button",
                              {
                                onClick: Ft,
                                className: "bg-white/10 backdrop-blur-sm font-medium text-sm text-white py-1 px-3 rounded-md hover:bg-white/20 transition-all duration-200 no-drag",
                                children: m.newChat ? (typeof m.newChat == "string", m.newChat) : "New Chat"
                              }
                            ),
                            A && /* @__PURE__ */ p.jsx(
                              "button",
                              {
                                onClick: K,
                                className: "w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/10 transition-all duration-200 no-drag",
                                children: m.minimize || /* @__PURE__ */ p.jsx("span", { className: "text-white text-sm", children: "−" })
                              }
                            ),
                            /* @__PURE__ */ p.jsx(
                              "button",
                              {
                                onClick: t,
                                className: "w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/10 transition-all duration-200 no-drag",
                                style: { color: J["--chat-success"] },
                                children: m.close || /* @__PURE__ */ p.jsx(Jn, { className: "h-5 w-5 stroke-2" })
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ p.jsx(
                      "div",
                      {
                        ref: vt,
                        className: "flex-1 p-4 overflow-y-auto flex flex-col gap-4 bg-gray-50 min-h-0",
                        children: /* @__PURE__ */ p.jsxs("div", { className: "", children: [
                          ve.map((S, N) => {
                            const E = S.id || `message_${N}_${Date.now()}`;
                            return S.voiceData ? /* @__PURE__ */ p.jsx("div", { className: "flex mb-3 justify-end", children: /* @__PURE__ */ p.jsxs("div", { className: "max-w-[85%]", children: [
                              /* @__PURE__ */ p.jsx("div", { className: "bg-GreatifyGreen-600 py-2 px-3 rounded-lg w-56 overflow-hidden", children: /* @__PURE__ */ p.jsxs("div", { className: "flex items-center", children: [
                                /* @__PURE__ */ p.jsx(
                                  "button",
                                  {
                                    className: "w-8 h-8 rounded-lg bg-white/20 flex-shrink-0 flex items-center justify-center mr-3 hover:bg-white/30 transition-all duration-200",
                                    onClick: () => {
                                      console.log(
                                        "🔊 Voice message play button clicked for messageId:",
                                        E
                                      ), He(E);
                                    },
                                    children: We === E ? /* @__PURE__ */ p.jsx(Pr, { className: "h-3 w-3 text-white" }) : /* @__PURE__ */ p.jsx(Qn, { className: "h-3 w-3 text-white" })
                                  }
                                ),
                                /* @__PURE__ */ p.jsx("div", { className: "flex-1 h-6 flex items-center overflow-hidden", children: Fn(24, Mn[E] || 0).map((O, q) => /* @__PURE__ */ p.jsx(
                                  "div",
                                  {
                                    className: `w-0.5 mx-0.5 rounded-full ${O.isPlayed ? "bg-white" : "bg-white/40"}`,
                                    style: {
                                      height: `${O.height * 0.6}px`
                                    }
                                  },
                                  q
                                )) })
                              ] }) }),
                              /* @__PURE__ */ p.jsx("div", { className: "text-[10px] text-GreatifyNeutral-400 mt-2 text-right", children: Nt() })
                            ] }) }, E) : /* @__PURE__ */ p.jsx("div", { className: `flex mb-3 mt-4 ${S.type === "assistant" ? "justify-start" : "justify-end"}`, children: S.type === "assistant" ? /* @__PURE__ */ p.jsxs("div", { className: "flex gap-2 max-w-[85%]", children: [
                              /* @__PURE__ */ p.jsx("div", { className: "w-8 h-8 rounded-full bg-GreatifyGreen-600 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ p.jsx(ti, { className: "h-4 w-4 text-white stroke-2" }) }),
                              /* @__PURE__ */ p.jsxs("div", { children: [
                                /* @__PURE__ */ p.jsx("div", { className: "bg-white text-GreatifyNeutral-900 border border-GreatifyNeutral-200/50 py-2 px-3 rounded-lg text-sm leading-relaxed", children: S.content.length === 0 ? /* @__PURE__ */ p.jsx("div", { className: "flex items-center", children: /* @__PURE__ */ p.jsxs("div", { className: "flex gap-1.5", children: [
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
                                ] }) }) : /* @__PURE__ */ p.jsx("div", { className: "whitespace-pre-line", children: S.content.map((O, q) => /* @__PURE__ */ p.jsxs(vs.Fragment, { children: [
                                  O.type === "text" && /* @__PURE__ */ p.jsx(
                                    "span",
                                    {
                                      dangerouslySetInnerHTML: {
                                        __html: O.content
                                      }
                                    }
                                  ),
                                  O.type === "button" && /* @__PURE__ */ p.jsx(
                                    "a",
                                    {
                                      href: O.link,
                                      className: "inline-flex items-center px-3 py-2 bg-GreatifyGreen-500 text-white rounded-md hover:bg-GreatifyGreen-600 transition-colors duration-200 mt-4",
                                      children: O.content
                                    }
                                  )
                                ] }, q)) }) }),
                                /* @__PURE__ */ p.jsx("div", { className: "text-[10px] text-GreatifyNeutral-500 mt-2 text-right", children: Nt() })
                              ] })
                            ] }) : /* @__PURE__ */ p.jsxs("div", { className: "max-w-[85%]", children: [
                              /* @__PURE__ */ p.jsx("div", { className: "bg-GreatifyGreen-600 text-white py-2 px-3 rounded-lg text-sm leading-relaxed", children: S.content.length > 0 && S.content[0].content }),
                              /* @__PURE__ */ p.jsx("div", { className: "text-[10px] text-GreatifyNeutral-400 mt-2 text-right", children: Nt() })
                            ] }) }, E);
                          }),
                          /* @__PURE__ */ p.jsx(
                            "div",
                            {
                              ref: yt,
                              style: { height: "1px" }
                            }
                          )
                        ] })
                      }
                    ),
                    /* @__PURE__ */ p.jsxs("div", { className: "p-4 border-t border-GreatifyNeutral-200/50 relative bg-white sticky bottom-0", children: [
                      ye || /* @__PURE__ */ p.jsxs(
                        "form",
                        {
                          onSubmit: (S) => {
                            S.preventDefault(), rt();
                          },
                          className: `flex items-center rounded-lg px-2 py-1 border ${oe}`,
                          style: {
                            backgroundColor: J["--chat-surface"],
                            borderColor: J["--chat-border"]
                          },
                          children: [
                            /* @__PURE__ */ p.jsx(
                              "textarea",
                              {
                                ref: kn,
                                value: et,
                                onChange: (S) => tt(S.target.value),
                                onKeyPress: Lt,
                                className: "flex-1 bg-transparent border-none py-2 px-2 text-sm resize-none min-h-8 max-h-20 overflow-y-auto focus:outline-none no-drag",
                                style: {
                                  color: J["--chat-text"],
                                  fontSize: J["--chat-font-size"]
                                },
                                placeholder: u,
                                rows: 1,
                                disabled: Oe,
                                autoFocus: V
                              }
                            ),
                            /* @__PURE__ */ p.jsxs("div", { className: "flex items-center justify-center gap-2 pl-2", children: [
                              x && /* @__PURE__ */ p.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: `w-8 h-8 rounded-md flex items-center justify-center transition-all duration-200 no-drag ${le}`,
                                  style: {
                                    color: J["--chat-text-secondary"],
                                    backgroundColor: "transparent"
                                  },
                                  onClick: () => mt(!0),
                                  disabled: Oe,
                                  children: m.microphone || /* @__PURE__ */ p.jsx(ha, { className: "h-4 w-4" })
                                }
                              ),
                              /* @__PURE__ */ p.jsx(
                                "button",
                                {
                                  type: "submit",
                                  disabled: !et.trim() || Oe,
                                  className: `w-8 h-8 rounded-md flex items-center justify-center text-white hover:opacity-90 transition-all duration-200 no-drag disabled:opacity-50 disabled:cursor-not-allowed ${le}`,
                                  style: {
                                    background: J["--chat-gradient-button"]
                                  },
                                  children: m.send || /* @__PURE__ */ p.jsx(Sr, { className: "h-4 w-4" })
                                }
                              )
                            ] })
                          ]
                        }
                      ),
                      x && Vn && /* @__PURE__ */ p.jsx(
                        Wd,
                        {
                          onSendVoiceMessage: an,
                          disabled: Oe
                        }
                      ),
                      (pe || T && ((g == null ? void 0 : g.footerText) || (g == null ? void 0 : g.watermark))) && /* @__PURE__ */ p.jsx("div", { className: "mt-2 text-center", children: pe || /* @__PURE__ */ p.jsx("div", { className: "text-xs", style: { color: J["--chat-text-secondary"] }, children: (g == null ? void 0 : g.footerText) || (g == null ? void 0 : g.watermark) }) })
                    ] })
                  ]
                }
              )
            }
          )
        }
      )
    }
  );
};
export {
  nf as AIChat,
  fn as OpenAIService,
  nf as default
};
//# sourceMappingURL=index.esm.js.map
