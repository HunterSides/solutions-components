/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
var m = {
  allRenderFn: !1,
  cmpDidLoad: !0,
  cmpDidUnload: !1,
  cmpDidUpdate: !0,
  cmpDidRender: !0,
  cmpWillLoad: !0,
  cmpWillUpdate: !0,
  cmpWillRender: !0,
  connectedCallback: !0,
  disconnectedCallback: !0,
  element: !0,
  event: !0,
  hasRenderFn: !0,
  lifecycle: !0,
  hostListener: !0,
  hostListenerTargetWindow: !0,
  hostListenerTargetDocument: !0,
  hostListenerTargetBody: !0,
  hostListenerTargetParent: !1,
  hostListenerTarget: !0,
  member: !0,
  method: !0,
  mode: !0,
  observeAttribute: !0,
  prop: !0,
  propMutable: !0,
  reflect: !0,
  scoped: !0,
  shadowDom: !0,
  slot: !0,
  cssAnnotations: !0,
  state: !0,
  style: !0,
  formAssociated: !1,
  svg: !0,
  updatable: !0,
  vdomAttribute: !0,
  vdomXlink: !0,
  vdomClass: !0,
  vdomFunctional: !0,
  vdomKey: !0,
  vdomListener: !0,
  vdomRef: !0,
  vdomPropOrAttr: !0,
  vdomRender: !0,
  vdomStyle: !0,
  vdomText: !0,
  watchCallback: !0,
  taskQueue: !0,
  hotModuleReplacement: !1,
  isDebug: !1,
  isDev: !1,
  isTesting: !1,
  hydrateServerSide: !1,
  hydrateClientSide: !1,
  lifecycleDOMEvents: !1,
  lazyLoad: !1,
  profile: !1,
  slotRelocation: !0,
  // TODO(STENCIL-914): remove this option when `experimentalSlotFixes` is the default behavior
  appendChildSlotFix: !1,
  // TODO(STENCIL-914): remove this option when `experimentalSlotFixes` is the default behavior
  cloneNodeFix: !1,
  hydratedAttribute: !1,
  hydratedClass: !0,
  // TODO(STENCIL-1305): remove this option
  scriptDataOpts: !1,
  // TODO(STENCIL-914): remove this option when `experimentalSlotFixes` is the default behavior
  scopedSlotTextContentFix: !1,
  // TODO(STENCIL-854): Remove code related to legacy shadowDomShim field
  shadowDomShim: !1,
  // TODO(STENCIL-914): remove this option when `experimentalSlotFixes` is the default behavior
  slotChildNodesFix: !1,
  invisiblePrehydration: !0,
  propBoolean: !0,
  propNumber: !0,
  propString: !0,
  constructableCSS: !0,
  cmpShouldUpdate: !0,
  devTools: !1,
  shadowDelegatesFocus: !0,
  initializeNextTick: !1,
  asyncLoading: !1,
  asyncQueue: !1,
  transformTagName: !1,
  attachStyles: !0,
  // TODO(STENCIL-914): remove this option when `experimentalSlotFixes` is the default behavior
  experimentalSlotFixes: !1
}, Se = Object.defineProperty, me = (e, t) => {
  for (var r in t)
    Se(e, r, { get: t[r], enumerable: !0 });
}, Te = /* @__PURE__ */ new WeakMap(), ke = (e) => Te.get(e), X = (e, t) => t in e, H = (e, t) => (0, console.error)(e, t), K = "http://www.w3.org/1999/xlink", ne = typeof window < "u" ? window : {}, b = ne.document || { head: {} }, k = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (e) => e(),
  raf: (e) => requestAnimationFrame(e),
  ael: (e, t, r, s) => e.addEventListener(t, r, s),
  rel: (e, t, r, s) => e.removeEventListener(t, r, s),
  ce: (e, t) => new CustomEvent(e, t)
}, xe = (e) => Promise.resolve(e), C = !1, G = [], le = [], Ee = (e, t) => (r) => {
  e.push(r), C || (C = !0, t && k.$flags$ & 4 ? Re(w) : k.raf(w));
}, J = (e) => {
  for (let t = 0; t < e.length; t++)
    try {
      e[t](performance.now());
    } catch (r) {
      H(r);
    }
  e.length = 0;
}, w = () => {
  J(G), J(le), (C = G.length > 0) && k.raf(w);
}, Re = (e) => xe().then(e), Ae = /* @__PURE__ */ Ee(le, !0), Y = {}, Le = "http://www.w3.org/2000/svg", _e = "http://www.w3.org/1999/xhtml", De = (e) => e != null, ie = (e) => (e = typeof e, e === "object" || e === "function"), be = {};
me(be, {
  err: () => ae,
  map: () => Oe,
  ok: () => j,
  unwrap: () => Ue,
  unwrapErr: () => Me
});
var j = (e) => ({
  isOk: !0,
  isErr: !1,
  value: e
}), ae = (e) => ({
  isOk: !1,
  isErr: !0,
  value: e
});
function Oe(e, t) {
  if (e.isOk) {
    const r = t(e.value);
    return r instanceof Promise ? r.then((s) => j(s)) : j(r);
  }
  if (e.isErr) {
    const r = e.value;
    return ae(r);
  }
  throw "should never get here";
}
var Ue = (e) => {
  if (e.isOk)
    return e.value;
  throw e.value;
}, Me = (e) => {
  if (e.isErr)
    return e.value;
  throw e.value;
}, O = (e, t = "") => () => {
}, Ne = (e, t, ...r) => {
  let s = null, o = null, n = null, l = !1, i = !1;
  const a = [], v = (d) => {
    for (let u = 0; u < d.length; u++)
      s = d[u], Array.isArray(s) ? v(s) : s != null && typeof s != "boolean" && ((l = !ie(s)) && (s = String(s)), l && i ? a[a.length - 1].$text$ += s : a.push(l ? P(null, s) : s), i = l);
  };
  v(r);
  const $ = P(e, null);
  return $.$attrs$ = t, a.length > 0 && ($.$children$ = a), $.$key$ = o, $.$name$ = n, $;
}, P = (e, t) => {
  const r = {
    $flags$: 0,
    $tag$: e,
    $text$: t,
    $elm$: null,
    $children$: null
  };
  return r.$attrs$ = null, r.$key$ = null, r.$name$ = null, r;
}, Fe = {}, Ce = (e) => e && e.$tag$ === Fe, I = (e, t, r, s, o, n) => {
  if (r !== s) {
    let l = X(e, t), i = t.toLowerCase();
    if (t === "class") {
      const a = e.classList, v = Z(r), $ = Z(s);
      a.remove(...v.filter((d) => d && !$.includes(d))), a.add(...$.filter((d) => d && !v.includes(d)));
    } else if (t === "style") {
      for (const a in r)
        (!s || s[a] == null) && (a.includes("-") ? e.style.removeProperty(a) : e.style[a] = "");
      for (const a in s)
        (!r || s[a] !== r[a]) && (a.includes("-") ? e.style.setProperty(a, s[a]) : e.style[a] = s[a]);
    } else if (t !== "key") if (t === "ref")
      s && s(e);
    else if (!e.__lookupSetter__(t) && t[0] === "o" && t[1] === "n") {
      if (t[2] === "-" ? t = t.slice(3) : X(ne, i) ? t = i.slice(2) : t = i[2] + t.slice(3), r || s) {
        const a = t.endsWith(fe);
        t = t.replace(je, ""), r && k.rel(e, t, r, a), s && k.ael(e, t, s, a);
      }
    } else {
      const a = ie(s);
      if ((l || a && s !== null) && !o)
        try {
          if (e.tagName.includes("-"))
            e[t] = s;
          else {
            const $ = s ?? "";
            t === "list" ? l = !1 : (r == null || e[t] != $) && (e[t] = $);
          }
        } catch {
        }
      let v = !1;
      i !== (i = i.replace(/^xlink\:?/, "")) && (t = i, v = !0), s == null || s === !1 ? (s !== !1 || e.getAttribute(t) === "") && (v ? e.removeAttributeNS(K, t) : e.removeAttribute(t)) : (!l || n & 4 || o) && !a && (s = s === !0 ? "" : s, v ? e.setAttributeNS(K, t, s) : e.setAttribute(t, s));
    }
  }
}, we = /\s/, Z = (e) => e ? e.split(we) : [], fe = "Capture", je = new RegExp(fe + "$"), ce = (e, t, r) => {
  const s = t.$elm$.nodeType === 11 && t.$elm$.host ? t.$elm$.host : t.$elm$, o = e && e.$attrs$ || Y, n = t.$attrs$ || Y;
  for (const l of V(Object.keys(o)))
    l in n || I(s, l, o[l], void 0, r, t.$flags$);
  for (const l of V(Object.keys(n)))
    I(s, l, o[l], n[l], r, t.$flags$);
};
function V(e) {
  return e.includes("ref") ? (
    // we need to sort these to ensure that `'ref'` is the last attr
    [...e.filter((t) => t !== "ref"), "ref"]
  ) : (
    // no need to sort, return the original array
    e
  );
}
var E, W, L, U = !1, M = !1, q = !1, S = !1, N = (e, t, r, s) => {
  var o;
  const n = t.$children$[r];
  let l = 0, i, a, v;
  if (U || (q = !0, n.$tag$ === "slot" && (E && s.classList.add(E + "-s"), n.$flags$ |= n.$children$ ? (
    // slot element has fallback content
    // still create an element that "mocks" the slot element
    2
  ) : (
    // slot element does not have fallback content
    // create an html comment we'll use to always reference
    // where actual slot content should sit next to
    1
  ))), n.$text$ !== null)
    i = n.$elm$ = b.createTextNode(n.$text$);
  else if (n.$flags$ & 1)
    i = n.$elm$ = b.createTextNode("");
  else {
    if (S || (S = n.$tag$ === "svg"), i = n.$elm$ = b.createElementNS(
      S ? Le : _e,
      !U && m.slotRelocation && n.$flags$ & 2 ? "slot-fb" : n.$tag$
    ), S && n.$tag$ === "foreignObject" && (S = !1), ce(null, n, S), !!i.getRootNode().querySelector("body") && m.scoped && De(E) && i["s-si"] !== E && i.classList.add(i["s-si"] = E), Q(i, s), n.$children$)
      for (l = 0; l < n.$children$.length; ++l)
        a = N(e, n, l, i), a && i.appendChild(a);
    n.$tag$ === "svg" ? S = !1 : i.tagName === "foreignObject" && (S = !0);
  }
  return i["s-hn"] = L, n.$flags$ & 3 && (i["s-sr"] = !0, i["s-cr"] = W, i["s-sn"] = n.$name$ || "", i["s-rf"] = (o = n.$attrs$) == null ? void 0 : o.ref, v = e && e.$children$ && e.$children$[r], v && v.$tag$ === n.$tag$ && e.$elm$ && _(e.$elm$, !1)), i;
}, _ = (e, t) => {
  k.$flags$ |= 1;
  const r = Array.from(e.childNodes);
  e["s-sr"] && m.experimentalSlotFixes;
  for (let s = r.length - 1; s >= 0; s--) {
    const o = r[s];
    o["s-hn"] !== L && o["s-ol"] && (x(ue(o), o, z(o)), o["s-ol"].remove(), o["s-ol"] = void 0, o["s-sh"] = void 0, q = !0), t && _(o, t);
  }
  k.$flags$ &= -2;
}, $e = (e, t, r, s, o, n) => {
  let l = e["s-cr"] && e["s-cr"].parentNode || e, i;
  for (l.shadowRoot && l.tagName === L && (l = l.shadowRoot); o <= n; ++o)
    s[o] && (i = N(null, r, o, e), i && (s[o].$elm$ = i, x(l, i, z(t))));
}, de = (e, t, r) => {
  for (let s = t; s <= r; ++s) {
    const o = e[s];
    if (o) {
      const n = o.$elm$;
      ge(o), n && (M = !0, n["s-ol"] ? n["s-ol"].remove() : _(n, !0), n.remove());
    }
  }
}, Pe = (e, t, r, s, o = !1) => {
  let n = 0, l = 0, i = 0, a = 0, v = t.length - 1, $ = t[0], d = t[v], u = s.length - 1, c = s[0], f = s[u], p, g;
  for (; n <= v && l <= u; )
    if ($ == null)
      $ = t[++n];
    else if (d == null)
      d = t[--v];
    else if (c == null)
      c = s[++l];
    else if (f == null)
      f = s[--u];
    else if (D($, c, o))
      R($, c, o), $ = t[++n], c = s[++l];
    else if (D(d, f, o))
      R(d, f, o), d = t[--v], f = s[--u];
    else if (D($, f, o))
      ($.$tag$ === "slot" || f.$tag$ === "slot") && _($.$elm$.parentNode, !1), R($, f, o), x(e, $.$elm$, d.$elm$.nextSibling), $ = t[++n], f = s[--u];
    else if (D(d, c, o))
      ($.$tag$ === "slot" || f.$tag$ === "slot") && _(d.$elm$.parentNode, !1), R(d, c, o), x(e, d.$elm$, $.$elm$), d = t[--v], c = s[++l];
    else {
      for (i = -1, a = n; a <= v; ++a)
        if (t[a] && t[a].$key$ !== null && t[a].$key$ === c.$key$) {
          i = a;
          break;
        }
      i >= 0 ? (g = t[i], g.$tag$ !== c.$tag$ ? p = N(t && t[l], r, i, e) : (R(g, c, o), t[i] = void 0, p = g.$elm$), c = s[++l]) : (p = N(t && t[l], r, l, e), c = s[++l]), p && x(ue($.$elm$), p, z($.$elm$));
    }
  n > v ? $e(
    e,
    s[u + 1] == null ? null : s[u + 1].$elm$,
    r,
    s,
    l,
    u
  ) : l > u && de(t, n, v);
}, D = (e, t, r = !1) => e.$tag$ === t.$tag$ ? e.$tag$ === "slot" ? (
  // The component gets hydrated and no VDOM has been initialized.
  // Here the comparison can't happen as $name$ property is not set for `leftNode`.
  "$nodeId$" in e && r && // `leftNode` is not from type HTMLComment which would cause many
  // hydration comments to be removed
  e.$elm$.nodeType !== 8 ? !1 : e.$name$ === t.$name$
) : r ? !0 : e.$key$ === t.$key$ : !1, z = (e) => e && e["s-ol"] || e, ue = (e) => (e["s-ol"] ? e["s-ol"] : e).parentNode, R = (e, t, r = !1) => {
  const s = t.$elm$ = e.$elm$, o = e.$children$, n = t.$children$, l = t.$tag$, i = t.$text$;
  let a;
  i === null ? (S = l === "svg" ? !0 : l === "foreignObject" ? !1 : S, l === "slot" && !U || ce(e, t, S), o !== null && n !== null ? Pe(s, o, t, n, r) : n !== null ? (e.$text$ !== null && (s.textContent = ""), $e(s, null, t, n, 0, n.length - 1)) : (
    // don't do this on initial render as it can cause non-hydrated content to be removed
    !r && m.updatable && o !== null && de(o, 0, o.length - 1)
  ), S && l === "svg" && (S = !1)) : (a = s["s-cr"]) ? a.parentNode.textContent = i : e.$text$ !== i && (s.data = i);
}, pe = (e) => {
  const t = e.childNodes;
  for (const r of t)
    if (r.nodeType === 1) {
      if (r["s-sr"]) {
        const s = r["s-sn"];
        r.hidden = !1;
        for (const o of t)
          if (o !== r) {
            if (o["s-hn"] !== r["s-hn"] || s !== "") {
              if (o.nodeType === 1 && (s === o.getAttribute("slot") || s === o["s-sn"]) || o.nodeType === 3 && s === o["s-sn"]) {
                r.hidden = !0;
                break;
              }
            } else if (o.nodeType === 1 || o.nodeType === 3 && o.textContent.trim() !== "") {
              r.hidden = !0;
              break;
            }
          }
      }
      pe(r);
    }
}, T = [], ve = (e) => {
  let t, r, s;
  for (const o of e.childNodes) {
    if (o["s-sr"] && (t = o["s-cr"]) && t.parentNode) {
      r = t.parentNode.childNodes;
      const n = o["s-sn"];
      for (s = r.length - 1; s >= 0; s--)
        if (t = r[s], !t["s-cn"] && !t["s-nr"] && t["s-hn"] !== o["s-hn"])
          if (ee(t, n)) {
            let l = T.find((i) => i.$nodeToRelocate$ === t);
            M = !0, t["s-sn"] = t["s-sn"] || n, l ? (l.$nodeToRelocate$["s-sh"] = o["s-hn"], l.$slotRefNode$ = o) : (t["s-sh"] = o["s-hn"], T.push({
              $slotRefNode$: o,
              $nodeToRelocate$: t
            })), t["s-sr"] && T.map((i) => {
              ee(i.$nodeToRelocate$, t["s-sn"]) && (l = T.find((a) => a.$nodeToRelocate$ === t), l && !i.$slotRefNode$ && (i.$slotRefNode$ = l.$slotRefNode$));
            });
          } else T.some((l) => l.$nodeToRelocate$ === t) || T.push({
            $nodeToRelocate$: t
          });
    }
    o.nodeType === 1 && ve(o);
  }
}, ee = (e, t) => e.nodeType === 1 ? e.getAttribute("slot") === null && t === "" || e.getAttribute("slot") === t : e["s-sn"] === t ? !0 : t === "", ge = (e) => {
  e.$attrs$ && e.$attrs$.ref && e.$attrs$.ref(null), e.$children$ && e.$children$.map(ge);
}, x = (e, t, r) => {
  const s = e?.insertBefore(t, r);
  return Q(t, e), s;
}, he = (e) => {
  const t = [];
  return e && t.push(
    ...e["s-scs"] || [],
    e["s-si"],
    e["s-sc"],
    ...he(e.parentElement)
  ), t;
}, Q = (e, t, r = !1) => {
  var s;
  if (e && t && e.nodeType === 1) {
    const o = new Set(he(t).filter(Boolean));
    if (o.size && ((s = e.classList) == null || s.add(...e["s-scs"] = [...o]), e["s-ol"] || r))
      for (const n of Array.from(e.childNodes))
        Q(n, e, !0);
  }
}, We = (e, t, r = !1) => {
  var s, o, n, l, i;
  const a = e.$hostElement$, v = e.$cmpMeta$, $ = e.$vnode$ || P(null, null), d = Ce(t) ? t : Ne(null, null, t);
  if (L = a.tagName, v.$attrsToReflect$ && (d.$attrs$ = d.$attrs$ || {}, v.$attrsToReflect$.map(
    ([u, c]) => d.$attrs$[c] = a[u]
  )), r && d.$attrs$)
    for (const u of Object.keys(d.$attrs$))
      a.hasAttribute(u) && !["key", "ref", "style", "class"].includes(u) && (d.$attrs$[u] = a[u]);
  d.$tag$ = null, d.$flags$ |= 4, e.$vnode$ = d, d.$elm$ = $.$elm$ = a.shadowRoot || a, E = a["s-sc"], U = (v.$flags$ & 1) !== 0, W = a["s-cr"], M = !1, R($, d, r);
  {
    if (k.$flags$ |= 1, q) {
      ve(d.$elm$);
      for (const u of T) {
        const c = u.$nodeToRelocate$;
        if (!c["s-ol"]) {
          const f = b.createTextNode("");
          f["s-nr"] = c, x(c.parentNode, c["s-ol"] = f, c);
        }
      }
      for (const u of T) {
        const c = u.$nodeToRelocate$, f = u.$slotRefNode$;
        if (f) {
          const p = f.parentNode;
          let g = f.nextSibling;
          {
            let h = (s = c["s-ol"]) == null ? void 0 : s.previousSibling;
            for (; h; ) {
              let y = (o = h["s-nr"]) != null ? o : null;
              if (y && y["s-sn"] === c["s-sn"] && p === y.parentNode) {
                for (y = y.nextSibling; y === c || y?.["s-sr"]; )
                  y = y?.nextSibling;
                if (!y || !y["s-nr"]) {
                  g = y;
                  break;
                }
              }
              h = h.previousSibling;
            }
          }
          (!g && p !== c.parentNode || c.nextSibling !== g) && c !== g && (!c["s-hn"] && c["s-ol"] && (c["s-hn"] = c["s-ol"].parentNode.nodeName), x(p, c, g), c.nodeType === 1 && (c.hidden = (n = c["s-ih"]) != null ? n : !1)), c && typeof f["s-rf"] == "function" && f["s-rf"](c);
        } else
          c.nodeType === 1 && (r && (c["s-ih"] = (l = c.hidden) != null ? l : !1), c.hidden = !0);
      }
    }
    M && pe(d.$elm$), k.$flags$ &= -2, T.length = 0;
  }
  if (m.experimentalScopedSlotChanges && v.$flags$ & 2)
    for (const u of d.$elm$.childNodes)
      u["s-hn"] !== L && !u["s-sh"] && (r && u["s-ih"] == null && (u["s-ih"] = (i = u.hidden) != null ? i : !1), u.hidden = !0);
  W = void 0;
}, Be = (e, t) => {
}, He = (e, t) => (e.$flags$ |= 16, Be(e, e.$ancestorComponent$), Ae(() => qe(e, t))), qe = (e, t) => {
  const r = e.$hostElement$, s = O("scheduleUpdate", e.$cmpMeta$.$tagName$), o = r;
  if (!o)
    throw new Error(
      `Can't render component <${r.tagName.toLowerCase()} /> with invalid Stencil runtime! Make sure this imported component is compiled with a \`externalRuntime: true\` flag. For more information, please refer to https://stenciljs.com/docs/custom-elements#externalruntime`
    );
  let n;
  return n = A(o, "componentWillUpdate"), n = te(n, () => A(o, "componentWillRender")), s(), te(n, () => Qe(e, o, t));
}, te = (e, t) => ze(e) ? e.then(t).catch((r) => {
  console.error(r), t();
}) : t(), ze = (e) => e instanceof Promise || e && e.then && typeof e.then == "function", Qe = async (e, t, r) => {
  const s = e.$hostElement$, o = O("update", e.$cmpMeta$.$tagName$);
  s["s-rc"];
  const n = O("render", e.$cmpMeta$.$tagName$);
  Xe(e, t, s, r), n(), o(), Ke(e);
}, B = null, Xe = (e, t, r, s) => {
  try {
    B = t, t = t.render && t.render(), e.$flags$ &= -17, e.$flags$ |= 2, (m.hasRenderFn || m.reflect) && (m.vdomRender || m.reflect) && (m.hydrateServerSide || We(e, t, s));
  } catch (a) {
    H(a, e.$hostElement$);
  }
  return B = null, null;
}, se = () => B, Ke = (e) => {
  const t = e.$cmpMeta$.$tagName$, r = e.$hostElement$, s = O("postUpdate", t), o = r;
  e.$ancestorComponent$, A(o, "componentDidRender"), e.$flags$ & 64 ? (A(o, "componentDidUpdate"), s()) : (e.$flags$ |= 64, A(o, "componentDidLoad"), s());
}, re = (e) => {
  {
    const t = ke(e), r = t.$hostElement$.isConnected;
    return r && (t.$flags$ & 18) === 2 && He(t, !1), r;
  }
}, A = (e, t, r) => {
  if (e && e[t])
    try {
      return e[t](r);
    } catch (s) {
      H(s);
    }
};
const Ge = (e, t, r) => {
  const s = e.get(t);
  s ? s.includes(r) || s.push(r) : e.set(t, [r]);
}, Je = (e, t) => {
  let r;
  return (...s) => {
    r && clearTimeout(r), r = setTimeout(() => {
      r = 0, e(...s);
    }, t);
  };
}, Ye = (e) => !("isConnected" in e) || e.isConnected, oe = Je((e) => {
  for (let t of e.keys())
    e.set(t, e.get(t).filter(Ye));
}, 2e3), Ie = () => {
  if (typeof se != "function")
    return {};
  const e = /* @__PURE__ */ new Map();
  return {
    dispose: () => e.clear(),
    get: (t) => {
      const r = se();
      r && Ge(e, t, r);
    },
    set: (t) => {
      const r = e.get(t);
      r && e.set(t, r.filter(re)), oe(e);
    },
    reset: () => {
      e.forEach((t) => t.forEach(re)), oe(e);
    }
  };
}, F = (e) => typeof e == "function" ? e() : e, Ze = (e, t = (r, s) => r !== s) => {
  const r = F(e);
  let s = new Map(Object.entries(r ?? {}));
  const o = {
    dispose: [],
    get: [],
    set: [],
    reset: []
  }, n = () => {
    s = new Map(Object.entries(F(e) ?? {})), o.reset.forEach((f) => f());
  }, l = () => {
    o.dispose.forEach((f) => f()), n();
  }, i = (f) => (o.get.forEach((p) => p(f)), s.get(f)), a = (f, p) => {
    const g = s.get(f);
    t(p, g, f) && (s.set(f, p), o.set.forEach((h) => h(f, p, g)));
  }, v = typeof Proxy > "u" ? {} : new Proxy(r, {
    get(f, p) {
      return i(p);
    },
    ownKeys(f) {
      return Array.from(s.keys());
    },
    getOwnPropertyDescriptor() {
      return {
        enumerable: !0,
        configurable: !0
      };
    },
    has(f, p) {
      return s.has(p);
    },
    set(f, p, g) {
      return a(p, g), !0;
    }
  }), $ = (f, p) => (o[f].push(p), () => {
    Ve(o[f], p);
  });
  return {
    state: v,
    get: i,
    set: a,
    on: $,
    onChange: (f, p) => {
      const g = $("set", (y, ye) => {
        y === f && p(ye);
      }), h = $("reset", () => p(F(e)[f]));
      return () => {
        g(), h();
      };
    },
    use: (...f) => {
      const p = f.reduce((g, h) => (h.set && g.push($("set", h.set)), h.get && g.push($("get", h.get)), h.reset && g.push($("reset", h.reset)), h.dispose && g.push($("dispose", h.dispose)), g), []);
      return () => p.forEach((g) => g());
    },
    dispose: l,
    reset: n,
    forceUpdate: (f) => {
      const p = s.get(f);
      o.set.forEach((g) => g(f, p, p));
    }
  };
}, Ve = (e, t) => {
  const r = e.indexOf(t);
  r >= 0 && (e[r] = e[e.length - 1], e.length--);
}, et = (e, t) => {
  const r = Ze(e, t);
  return r.use(Ie()), r;
};
export {
  et as c
};
