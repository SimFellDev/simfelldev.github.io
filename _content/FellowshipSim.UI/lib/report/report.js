// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), ee = (e) => x(e).slice(8, -1), S = (e) => x(e) === "[object Object]", te = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, C = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ne = 1e4, re = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > ne && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, ie = /-\w/g, w = /* @__PURE__ */ re((e) => e.replace(ie, (e) => e.slice(1).toUpperCase())), ae = /\B([A-Z])/g, oe = /* @__PURE__ */ re((e) => e.replace(ae, "-$1").toLowerCase()), se = /* @__PURE__ */ re((e) => e.charAt(0).toUpperCase() + e.slice(1)), ce = /* @__PURE__ */ re((e) => e ? `on${se(e)}` : ""), le = (e, t) => !Object.is(e, t), T = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ue = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, de = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, fe, pe = () => fe ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function E(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? _e(r) : E(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var me = /;(?![^(]*\))/g, he = /:([^]+)/, ge = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function _e(e) {
	let t = {};
	return e.replace(ge, (e) => e.startsWith("/*") ? "" : e).split(me).forEach((e) => {
		if (e) {
			let n = e.split(he);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function ve(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = ve(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var ye = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", be = /* @__PURE__ */ e(ye);
ye + "";
function xe(e) {
	return !!e || e === "";
}
function Se(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Ee(e[i], t[i], n);
	return r;
}
function Ce(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Ee(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function we(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? Ce(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !Ee(e[r], t[r], n)) return !1;
	}
	return Oe(e) === Oe(t);
}
function Te(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Ee(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? Te(e, t, n, Se) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : Te(e, t, n, we) : String(e) === String(t))));
}
function De(e, t) {
	return e.findIndex((e) => Ee(e, t));
}
function Oe(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
var ke = (e) => !!(e && e.__v_isRef === !0), D = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? ke(e) ? D(e.value) : JSON.stringify(e, Ae, 2) : String(e), Ae = (e, t) => ke(t) ? Ae(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[je(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => je(e)) } : _(t) ? je(t) : v(t) && !d(t) && !S(t) ? String(t) : t, je = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, O, Me = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && O && (O.active ? (this.parent = O, this.index = (O.scopes || (O.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = O;
			try {
				return O = this, e();
			} finally {
				O = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = O, O = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (O === this) O = this.prevScope;
			else {
				let e = O;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function Ne() {
	return O;
}
function Pe(e, t = !1) {
	O && (O.active ? O.cleanups.push(e) : e());
}
var k, Fe = /* @__PURE__ */ new WeakSet(), Ie = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, O && (O.active ? O.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Fe.has(this) && (Fe.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Be(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, $e(this), Ue(this);
		let e = k, t = Ye;
		k = this, Ye = !0;
		try {
			return this.fn();
		} finally {
			We(this), k = e, Ye = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) qe(e);
			this.deps = this.depsTail = void 0, $e(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Fe.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Ge(this) && this.run();
	}
	get dirty() {
		return Ge(this);
	}
}, Le = 0, Re, ze;
function Be(e, t = !1) {
	e.flags |= 8, t ? (e.next = ze, ze = e) : (e.next = Re, Re = e);
}
function Ve() {
	Le++;
}
function He() {
	if (--Le > 0) return;
	if (ze) {
		let e = ze;
		for (ze = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Re;) {
		let t = Re;
		for (Re = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Ue(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function We(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), qe(r), Je(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Ge(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Ke(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Ke(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === et) || (e.globalVersion = et, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ge(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = k, r = Ye;
	k = e, Ye = !0;
	try {
		Ue(e);
		let n = e.fn(e._value);
		(t.version === 0 || le(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		k = n, Ye = r, We(e), e.flags &= -3;
	}
}
function qe(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) qe(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Je(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Ye = !0, Xe = [];
function Ze() {
	Xe.push(Ye), Ye = !1;
}
function Qe() {
	let e = Xe.pop();
	Ye = e === void 0 || e;
}
function $e(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = k;
		k = void 0;
		try {
			t();
		} finally {
			k = e;
		}
	}
}
var et = 0, tt = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, nt = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!k || !Ye || k === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== k) t = this.activeLink = new tt(k, this), k.deps ? (t.prevDep = k.depsTail, k.depsTail.nextDep = t, k.depsTail = t) : k.deps = k.depsTail = t, rt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = k.depsTail, t.nextDep = void 0, k.depsTail.nextDep = t, k.depsTail = t, k.deps === t && (k.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, et++, this.notify(e);
	}
	notify(e) {
		Ve();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			He();
		}
	}
};
function rt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) rt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var it = /* @__PURE__ */ new WeakMap(), at = /* @__PURE__ */ Symbol(""), ot = /* @__PURE__ */ Symbol(""), st = /* @__PURE__ */ Symbol("");
function A(e, t, n) {
	if (Ye && k) {
		let t = it.get(e);
		t || it.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new nt()), r.map = t, r.key = n), r.track();
	}
}
function ct(e, t, n, r, i, a) {
	let o = it.get(e);
	if (!o) {
		et++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Ve(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && te(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === st || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(st)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(at)), f(e) && s(o.get(ot)));
				break;
			case "delete":
				i || (s(o.get(at)), f(e) && s(o.get(ot)));
				break;
			case "set": f(e) && s(o.get(at));
		}
	}
	He();
}
function lt(e) {
	let t = /* @__PURE__ */ j(e);
	return t === e || (A(t, "iterate", st), /* @__PURE__ */ Xt(e)) ? t : /* @__PURE__ */ Yt(e) ? /* @__PURE__ */ Jt(e) ? t.map((e) => en($t(e))) : t.map(en) : t.map($t);
}
function ut(e) {
	return A(e = /* @__PURE__ */ j(e), "iterate", st), e;
}
var dt = (e) => en($t(e));
function ft(e) {
	return /* @__PURE__ */ Yt(e) ? /* @__PURE__ */ Jt(e) ? dt : en : $t;
}
var pt = {
	__proto__: null,
	[Symbol.iterator]() {
		return mt(this, Symbol.iterator, ft(this));
	},
	concat(...e) {
		return lt(this).concat(...e.map((e) => d(e) ? lt(e) : e));
	},
	entries() {
		let e = ft(this);
		return mt(this, "entries", (t) => (t[1] = e(t[1]), t));
	},
	every(e, t) {
		return _t(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return _t(this, "filter", e, t, (e) => e.map(ft(this)), arguments);
	},
	find(e, t) {
		return _t(this, "find", e, t, (e) => ft(this)(e), arguments);
	},
	findIndex(e, t) {
		return _t(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return _t(this, "findLast", e, t, (e) => ft(this)(e), arguments);
	},
	findLastIndex(e, t) {
		return _t(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return _t(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return yt(this, "includes", e);
	},
	indexOf(...e) {
		return yt(this, "indexOf", e);
	},
	join(e) {
		return lt(this).join(e);
	},
	lastIndexOf(...e) {
		return yt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return _t(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return bt(this, "pop");
	},
	push(...e) {
		return bt(this, "push", e);
	},
	reduce(e, ...t) {
		return vt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return vt(this, "reduceRight", e, t);
	},
	shift() {
		return bt(this, "shift");
	},
	some(e, t) {
		return _t(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return bt(this, "splice", e);
	},
	toReversed() {
		return lt(this).toReversed();
	},
	toSorted(e) {
		return lt(this).toSorted(e);
	},
	toSpliced(...e) {
		return lt(this).toSpliced(...e);
	},
	unshift(...e) {
		return bt(this, "unshift", e);
	},
	values() {
		return mt(this, "values", ft(this));
	}
};
function mt(e, t, n) {
	let r = ut(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ Xt(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => ht(a.next(), n), i !== gt[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => ht(a._next(), n);
	}
	return a;
}
function ht(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var gt = Array.prototype;
function _t(e, t, n, r, i, a) {
	let o = ut(e), s = o !== e && !/* @__PURE__ */ Xt(e), c = o[t];
	if (c !== gt[t]) {
		let t = c.apply(e, a);
		return s ? $t(t) : t;
	}
	let l = n;
	if (o !== e) {
		if (s) {
			let t = ft(e);
			l = function(r, i) {
				return n.call(this, t(r), i, e);
			};
		} else n.length > 2 && (l = function(t, r) {
			return n.call(this, t, r, e);
		});
	}
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function vt(e, t, n, r) {
	let i = ut(e), a = i !== e && !/* @__PURE__ */ Xt(e), o = n, s = !1;
	if (i !== e) {
		if (a) {
			let t = ft(e);
			s = r.length === 0, o = function(r, i, a) {
				return s && (s = !1, r = t(r)), n.call(this, r, t(i), a, e);
			};
		} else n.length > 3 && (o = function(t, r, i) {
			return n.call(this, t, r, i, e);
		});
	}
	let c = i[t](o, ...r);
	return s ? ft(e)(c) : c;
}
function yt(e, t, n) {
	let r = /* @__PURE__ */ j(e);
	A(r, "iterate", st);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Zt(n[0]) ? (n[0] = /* @__PURE__ */ j(n[0]), r[t](...n)) : i;
}
function bt(e, t, n = []) {
	Ze(), Ve();
	let r = (/* @__PURE__ */ j(e))[t].apply(e, n);
	return He(), Qe(), r;
}
var xt = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), St = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function Ct(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ j(this);
	return A(t, "has", e), t.hasOwnProperty(e);
}
var wt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Ht : Vt : i ? Bt : zt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = pt[t])) return e;
			if (t === "hasOwnProperty") return Ct;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ M(e) ? e : n);
		if ((_(t) ? St.has(t) : xt(t)) || (r || A(e, "get", t), i)) return o;
		if (/* @__PURE__ */ M(o)) {
			let e = a && te(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ Kt(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ Kt(o) : /* @__PURE__ */ Wt(o) : o;
	}
}, Tt = class extends wt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && te(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Yt(i);
			if (!/* @__PURE__ */ Xt(n) && !/* @__PURE__ */ Yt(n) && (i = /* @__PURE__ */ j(i), n = /* @__PURE__ */ j(n)), !a && /* @__PURE__ */ M(i) && !/* @__PURE__ */ M(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ M(e) ? e : r);
		return e === /* @__PURE__ */ j(r) && s && (o ? le(n, i) && ct(e, "set", t, n, i) : ct(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && ct(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && St.has(t) || A(e, "has", t), n;
	}
	ownKeys(e) {
		return A(e, "iterate", d(e) ? "length" : at), Reflect.ownKeys(e);
	}
}, Et = class extends wt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Dt = /* @__PURE__ */ new Tt(), Ot = /* @__PURE__ */ new Et(), kt = /* @__PURE__ */ new Tt(!0), At = (e) => e, jt = (e) => Reflect.getPrototypeOf(e);
function Mt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ j(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? At : t ? en : $t;
		return !t && A(a, "iterate", l ? ot : at), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function Nt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Pt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ j(r), a = /* @__PURE__ */ j(n);
			e || (le(n, a) && A(i, "get", n), A(i, "get", a));
			let { has: o } = jt(i), s = t ? At : e ? en : $t;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && A(/* @__PURE__ */ j(t), "iterate", at), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ j(n), i = /* @__PURE__ */ j(t);
			return e || (le(t, i) && A(r, "has", t), A(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ j(a), s = t ? At : e ? en : $t;
			return !e && A(o, "iterate", at), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: Nt("add"),
		set: Nt("set"),
		delete: Nt("delete"),
		clear: Nt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ j(this), r = jt(n), i = /* @__PURE__ */ j(e), a = !t && !/* @__PURE__ */ Xt(e) && !/* @__PURE__ */ Yt(e) ? i : e;
			return r.has.call(n, a) || le(e, a) && r.has.call(n, e) || le(i, a) && r.has.call(n, i) || (n.add(a), ct(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ Xt(n) || /* @__PURE__ */ Yt(n) || (n = /* @__PURE__ */ j(n));
			let r = /* @__PURE__ */ j(this), { has: i, get: a } = jt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ j(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? le(n, s) && ct(r, "set", e, n, s) : ct(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ j(this), { has: n, get: r } = jt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ j(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && ct(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ j(this), t = e.size !== 0, n = e.clear();
			return t && ct(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Mt(r, e, t);
	}), n;
}
function Ft(e, t) {
	let n = Pt(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var It = { get: /* @__PURE__ */ Ft(!1, !1) }, Lt = { get: /* @__PURE__ */ Ft(!1, !0) }, Rt = { get: /* @__PURE__ */ Ft(!0, !1) }, zt = /* @__PURE__ */ new WeakMap(), Bt = /* @__PURE__ */ new WeakMap(), Vt = /* @__PURE__ */ new WeakMap(), Ht = /* @__PURE__ */ new WeakMap();
function Ut(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Wt(e) {
	return /* @__PURE__ */ Yt(e) ? e : qt(e, !1, Dt, It, zt);
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
	return qt(e, !1, kt, Lt, Bt);
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
	return qt(e, !0, Ot, Rt, Vt);
}
function qt(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Ut(ee(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
	return /* @__PURE__ */ Yt(e) ? /* @__PURE__ */ Jt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Yt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Xt(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Zt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function j(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ j(t) : e;
}
function Qt(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && ue(e, "__v_skip", !0), e;
}
var $t = (e) => v(e) ? /* @__PURE__ */ Wt(e) : e, en = (e) => v(e) ? /* @__PURE__ */ Kt(e) : e;
// @__NO_SIDE_EFFECTS__
function M(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function tn(e) {
	return nn(e, !1);
}
function nn(e, t) {
	return /* @__PURE__ */ M(e) ? e : new rn(e, t);
}
var rn = class {
	constructor(e, t) {
		this.dep = new nt(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ j(e), this._value = t ? e : $t(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Xt(e) || /* @__PURE__ */ Yt(e);
		e = n ? e : /* @__PURE__ */ j(e), le(e, t) && (this._rawValue = e, this._value = n ? e : $t(e), this.dep.trigger());
	}
};
function N(e) {
	return /* @__PURE__ */ M(e) ? e.value : e;
}
var an = {
	get: (e, t, n) => t === "__v_raw" ? e : N(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ M(i) && !/* @__PURE__ */ M(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function on(e) {
	return /* @__PURE__ */ Jt(e) ? e : new Proxy(e, an);
}
var sn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new nt(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = et - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && k !== this) return Be(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Ke(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function cn(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new sn(r, i, n);
}
var ln = {}, un = /* @__PURE__ */ new WeakMap(), dn = void 0;
function fn(e, t = !1, n = dn) {
	if (n) {
		let t = un.get(n);
		t || un.set(n, t = []), t.push(e);
	}
}
function pn(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f, onStop: p } = i, m = (e) => o ? e : /* @__PURE__ */ Xt(e) || o === !1 || o === 0 ? mn(e, 1) : mn(e), g, _, v, y, b = !1, x = !1;
	if (/* @__PURE__ */ M(e) ? (_ = () => e.value, b = /* @__PURE__ */ Xt(e)) : /* @__PURE__ */ Jt(e) ? (_ = () => m(e), b = !0) : d(e) ? (x = !0, b = e.some((e) => /* @__PURE__ */ Jt(e) || /* @__PURE__ */ Xt(e)), _ = () => e.map((e) => {
		if (/* @__PURE__ */ M(e)) return e.value;
		if (/* @__PURE__ */ Jt(e)) return m(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : _ = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (v) {
			Ze();
			try {
				v();
			} finally {
				Qe();
			}
		}
		let t = dn;
		dn = g;
		try {
			return f ? f(e, 3, [y]) : e(y);
		} finally {
			dn = t;
		}
	} : r, n && o) {
		let e = _, t = o === !0 ? 1e400 : o;
		_ = () => mn(e(), x ? t + 1 : t);
	}
	let ee = Ne(), S = () => {
		g.stop(), ee && ee.active && c(ee.effects, g);
	}, te = !1;
	if (s && n) {
		let e = n;
		n = (...t) => {
			te = !0;
			try {
				return e(...t);
			} finally {
				S();
			}
		};
	}
	let C = x ? Array(e.length).fill(ln) : ln, ne = (e) => {
		if (!te && g.flags & 1 && (g.dirty || e)) {
			if (n) {
				let t = g.run();
				if (e || o || b || (x ? t.some((e, t) => le(e, C[t])) : le(t, C))) {
					let e = dn;
					Ze();
					try {
						v && v(), dn = g;
						let e = [
							t,
							C === ln ? void 0 : x && C[0] === ln ? [] : C,
							y
						];
						C = t, f ? f(n, 3, e) : n(...e);
					} finally {
						dn = e, Qe();
					}
				}
			} else g.run();
		}
	};
	return u && u(ne), g = new Ie(_), g.scheduler = l ? () => l(ne, !1) : ne, y = (e) => fn(e, !1, g), v = g.onStop = () => {
		let e = un.get(g);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			un.delete(g);
		}
	}, p && (g.onStop = () => {
		v(), p();
	}), n ? a ? ne(!0) : C = g.run() : l ? l(ne.bind(null, !0), !0) : g.run(), S.pause = g.pause.bind(g), S.resume = g.resume.bind(g), S.stop = S, S;
}
function mn(e, t = 1e400, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ M(e)) mn(e.value, t, n);
	else if (d(e)) {
		if (/* @__PURE__ */ Jt(e) && !/* @__PURE__ */ Yt(e) && !/* @__PURE__ */ Xt(e)) {
			let r = /* @__PURE__ */ j(e);
			A(r, "iterate", st);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				mn(/* @__PURE__ */ M(i) ? i : $t(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) mn(e[r], t, n);
	} else if (p(e) || f(e)) e.forEach((e) => {
		mn(e, t, n);
	});
	else if (S(e)) {
		for (let r in e) mn(e[r], t, n);
		let r = /* @__PURE__ */ j(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && mn(e[i], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function hn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		_n(e, t, n);
	}
}
function gn(e, t, n, r) {
	if (h(e)) {
		let i = hn(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			_n(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(gn(e[a], t, n, r));
		return i;
	}
}
function _n(e, n, r, i = !0, a = !1) {
	let o = n ? n.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: c } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, o = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n && !t.isUnmounted && (!a || t.scope.active)) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, o) === !1) return;
			}
			t = t.parent;
		}
		if (s) {
			Ze(), hn(s, null, 10, [
				e,
				i,
				o
			]), Qe();
			return;
		}
	}
	vn(e, r, o, i, c);
}
function vn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var P = [], yn = -1, bn = [], xn = null, Sn = 0, Cn = /* @__PURE__ */ Promise.resolve(), wn = null;
function Tn(e) {
	let t = wn || Cn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function En(e) {
	let t = yn + 1, n = P.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = P[r], a = Pn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Dn(e) {
	if (!(e.flags & 1)) {
		let t = Pn(e), n = P[P.length - 1];
		!n || !(e.flags & 2) && t >= Pn(n) ? P.push(e) : P.splice(En(t), 0, e), e.flags |= 1, On();
	}
}
function On() {
	wn ||= Cn.then(Fn);
}
function kn(e) {
	if (!d(e)) xn && e.id === -1 ? xn.splice(Sn + 1, 0, e) : e.flags & 1 || (bn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) bn.push(e[t]);
	On();
}
function An(e, t, n, r = yn + 1) {
	for (; r < P.length; r++) {
		let n = P[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			P.splice(r, 1), r = e ? r - 1 : yn, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function jn(e, t, n = 0) {
	if (bn.length) {
		let e = bn, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < bn.length; i++) {
				let a = bn[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? bn[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Pn(e) - Pn(t));
		if (bn.length = r, xn) {
			for (let e = 0; e < i.length; e++) xn.push(i[e]);
			return;
		}
		for (xn = i, Sn = 0; Sn < xn.length; Sn++) {
			let e = xn[Sn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		xn = null, Sn = 0;
	}
}
var Mn = !1;
function Nn(e, t) {
	if (Mn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(bn);
	e(), Mn = !0;
	try {
		An(void 0, t), jn(void 0, n, t);
	} finally {
		Mn = !1;
	}
}
var Pn = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function Fn(e) {
	try {
		for (yn = 0; yn < P.length; yn++) {
			let e = P[yn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), hn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; yn < P.length; yn++) {
			let e = P[yn];
			e && (e.flags &= -2);
		}
		yn = -1, P.length = 0, jn(e), wn = null, (P.length || bn.length) && Fn(e);
	}
}
var F = null, In = null;
function Ln(e) {
	let t = F;
	return F = e, In = e && e.type.__scopeId || null, t;
}
function I(e, t = F, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && qi(-1);
		let i = Ln(t), a = Ui.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Ui.length; e > a; e--) Gi();
			Ln(i), r._d && qi(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Rn(e, n) {
	if (F === null) return e;
	let r = Ta(F), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (h(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && mn(o), i.push({
			dir: a,
			instance: r,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function zn(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let c = 0; c < a.length; c++) {
		let l = a[c];
		o ? l.oldValue = o[c].value : r === "mounted" && l.oldValue !== void 0 && (l = s({}, l, { oldValue: void 0 }));
		let u = l.dir[r];
		u && (Ze(), gn(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), Qe());
	}
}
function Bn(e, t) {
	if (Y) {
		let n = Y.provides, r = Y.parent && Y.parent.provides;
		r === n && (n = Y.provides = Object.create(r)), n[e] = t;
	}
}
function Vn(e, t, n = !1) {
	let r = da();
	if (r || Yr) {
		let i = Yr ? Yr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var Hn = /* @__PURE__ */ Symbol.for("v-scx"), Un = () => Vn(Hn);
function Wn(e, t, n) {
	return Gn(e, t, n);
}
function Gn(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (_a) {
		if (c === "sync") {
			let e = Un();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = Y, m;
	if (p && Ne() !== p.scope) {
		if (p.scope.active) {
			let e = p.scope.run(() => new Me());
			e.run(() => Pe(() => Promise.resolve().then(() => {
				p = null, m && (m.i = null);
			}))), u.onStop = () => e.stop();
		} else p = null;
	}
	u.call = (e, t, n) => gn(e, p, t, n);
	let h = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, B(e, p && p.suspense);
	} : c !== "sync" && (h = !0, u.scheduler = (e, t) => {
		t ? e() : Dn(e);
	}), u.augmentJob = (e) => {
		m = e, n && (e.flags |= 4), h && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let g = pn(e, n, u);
	return _a && (f ? f.push(g) : d && g()), g;
}
function Kn(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? qn(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = ma(this), s = Gn(i, a.bind(r), n);
	return o(), s;
}
function qn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Jn = /* @__PURE__ */ Symbol("_vte"), Yn = (e) => e.__isTeleport, Xn = /* @__PURE__ */ Symbol("_leaveCb");
function Zn(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Vi) {
			t = n;
			break;
		}
	}
	return t;
}
function Qn(e) {
	if (!sr(e)) return Yn(e.type) && e.children ? Zn(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function $n(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		$n(Yn(n.type) && Qn(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && $n(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === V && d(e.children)) {
		let n = ni(e.children, !1);
		n && $n(n, t);
	}
}
function er(e) {
	if (e.component) return er(e.component.subTree);
	if (e.type === V) {
		let t = d(e.children) && ni(e.children, !1);
		return t ? er(t) : void 0;
	}
	if (e.type !== Vi) return e;
}
// @__NO_SIDE_EFFECTS__
function L(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function tr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function nr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var rr = /* @__PURE__ */ new WeakMap();
function ir(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => ir(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (or(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && ir(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? Ta(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ j(v), b = v === t ? i : (e) => !nr(_, e) && u(y, e), x = (e, t) => !(t && nr(_, t));
	if (m != null && m !== p) {
		if (ar(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ M(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) hn(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ M(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
			};
			if (l) {
				let t = () => {
					i(), rr.delete(e);
				};
				t.id = -1, rr.set(e, t), B(t, r);
			} else ar(e), i();
		}
	}
}
function ar(e) {
	let t = rr.get(e);
	t && (t.flags |= 8, rr.delete(e));
}
pe().requestIdleCallback, pe().cancelIdleCallback;
var or = (e) => !!e.type.__asyncLoader, sr = (e) => e.type.__isKeepAlive;
function cr(e, t) {
	ur(e, "a", t);
}
function lr(e, t) {
	ur(e, "da", t);
}
function ur(e, t, n = Y) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (fr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) sr(e.parent.vnode) && dr(r, t, n, e), e = e.parent;
	}
}
function dr(e, t, n, r) {
	let i = fr(t, e, r, !0), a = fr("um", () => c(r[t], i), n);
	a.flags = 16;
}
function fr(e, t, n = Y, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ze();
			let i = ma(n), a = gn(t, n, e, r);
			return i(), Qe(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var pr = (e) => (t, n = Y) => {
	_a && e !== "sp" || fr(e, (...e) => t(...e), n);
}, mr = pr("bm"), hr = pr("m"), gr = pr("bu"), _r = pr("u"), vr = pr("bum"), yr = pr("um"), br = pr("sp"), xr = pr("rtg"), Sr = pr("rtc");
function Cr(e, t = Y) {
	fr("ec", e, t);
}
var wr = /* @__PURE__ */ Symbol.for("v-ndc");
function R(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ Jt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Xt(e), s = /* @__PURE__ */ Yt(e), e = ut(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? en($t(e[n])) : $t(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (v(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
function Tr(e, t, n, r, i, a) {
	if (n ??= {}, F.ce || F.parent && or(F.parent) && F.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), H(), W(V, null, [K("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = Ui.length;
	H();
	let l;
	try {
		let i = o && Er(o(n)), s = n.key || a || i && i.key;
		l = W(V, { key: (s && !_(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = Ui.length; e > c; e--) Gi();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function Er(e) {
	return e.some((e) => !Yi(e) || !(e.type === Vi || e.type === V && !Er(e.children))) ? e : null;
}
var Dr = (e) => e ? ga(e) ? Ta(e) : Dr(e.parent) : null, Or = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Dr(e.parent),
	$root: (e) => Dr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Lr(e),
	$forceUpdate: (e) => e.f ||= () => {
		Dn(e.update);
	},
	$nextTick: (e) => e.n ||= Tn.bind(e.proxy),
	$watch: (e) => Kn.bind(e)
}), kr = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), Ar = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (kr(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else Mr && (s[n] = 0);
		}
		let d = Or[n], f, p;
		if (d) return n === "$attrs" && A(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return kr(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || kr(n, c) || u(o, c) || u(i, c) || u(Or, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function jr(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Mr = !0;
function Nr(e) {
	let t = Lr(e), n = e.proxy, i = e.ctx;
	Mr = !1, t.beforeCreate && Fr(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: ee, destroyed: S, unmounted: te, render: C, renderTracked: ne, renderTriggered: re, errorCaptured: ie, serverPrefetch: w, expose: ae, inheritAttrs: oe, components: se, directives: ce, filters: le } = t;
	if (u && Pr(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ Wt(t));
	}
	if (Mr = !0, o) for (let e in o) {
		let t = o[e], a = X({
			get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r,
			set: !h(t) && h(t.set) ? t.set.bind(n) : r
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		});
	}
	if (c) for (let e in c) Ir(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			Bn(t, e[t]);
		});
	}
	f && Fr(f, e, "c");
	function T(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (T(mr, p), T(hr, m), T(gr, g), T(_r, _), T(cr, y), T(lr, b), T(Cr, ie), T(Sr, ne), T(xr, re), T(vr, ee), T(yr, te), T(br, w), d(ae)) {
		if (ae.length) {
			let t = e.exposed ||= {};
			ae.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	C && e.render === r && (e.render = C), oe != null && (e.inheritAttrs = oe), se && (e.components = se), ce && (e.directives = ce), w && tr(e);
}
function Pr(e, t, n = r) {
	d(e) && (e = Hr(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? Vn(r.from || n, r.default, !0) : Vn(r.from || n) : Vn(r), /* @__PURE__ */ M(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Fr(e, t, n) {
	gn(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Ir(e, t, n, r) {
	let i = r.includes(".") ? qn(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && Wn(i, n);
	} else if (h(e)) Wn(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => Ir(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && Wn(i, r, e);
		}
	}
}
function Lr(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Rr(c, e, o, !0)), Rr(c, t, o)), v(t) && a.set(t, c), c;
}
function Rr(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Rr(e, a, n, !0), i && i.forEach((t) => Rr(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = zr[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var zr = {
	data: Br,
	props: Wr,
	emits: Wr,
	methods: Ur,
	computed: Ur,
	beforeCreate: z,
	created: z,
	beforeMount: z,
	mounted: z,
	beforeUpdate: z,
	updated: z,
	beforeDestroy: z,
	beforeUnmount: z,
	destroyed: z,
	unmounted: z,
	activated: z,
	deactivated: z,
	errorCaptured: z,
	serverPrefetch: z,
	components: Ur,
	directives: Ur,
	watch: Gr,
	provide: Br,
	inject: Vr
};
function Br(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function Vr(e, t) {
	return Ur(Hr(e), Hr(t));
}
function Hr(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function z(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Ur(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Wr(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), jr(e), jr(t ?? {})) : t;
}
function Gr(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = z(e[r], t[r]);
	return n;
}
function Kr() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var qr = 0;
function Jr(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = Kr(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: qr++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Da,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || K(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, Ta(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (gn(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Yr;
				Yr = l;
				try {
					return e();
				} finally {
					Yr = t;
				}
			}
		};
		return l;
	};
}
var Yr = null, Xr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${w(t)}Modifiers`] || e[`${oe(t)}Modifiers`];
function Zr(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Xr(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(de)));
	let c, l = i[c = ce(n)] || i[c = ce(w(n))];
	!l && o && (l = i[c = ce(oe(n))]), l && gn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, gn(u, e, 6, a);
	}
}
var Qr = /* @__PURE__ */ new WeakMap();
function $r(e, t, n = !1) {
	let r = n ? Qr : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = $r(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function ei(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, oe(t)) || u(e, t));
}
function ti(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = Ln(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = na(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = na(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : ri(c);
		}
	} catch (t) {
		Ui.length = 0, _n(t, e, 1), v = K(Vi);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = ii(y, a)), b = ta(b, y, !1, !0));
	}
	return n.dirs && (b = ta(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && $n(Yn(b.type) && Qn(b) || b, n.transition), v = b, Ln(_), v;
}
function ni(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Yi(r)) {
			if (r.type !== Vi || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var ri = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, ii = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function ai(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? oi(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (si(o, r, n) && !ei(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || oi(r, o, l) : !!o;
	return !1;
}
function oi(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || si(t, e, a) && !ei(n, a)) return !0;
	}
	return !1;
}
function si(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !Ee(r, i) : r !== i;
}
function ci({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var li = {}, ui = () => Object.create(li), di = (e) => Object.getPrototypeOf(e) === li;
function fi(e, t, n, r = !1) {
	let i = {}, a = ui();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), mi(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Gt(i) : e.type.props ? i : a, e.attrs = a;
}
function pi(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ j(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (ei(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = w(o);
						i[t] = hi(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		mi(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = oe(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = hi(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && ct(e.attrs, "set", "");
}
function mi(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (C(t)) continue;
		let l = n[t], d;
		a && u(a, d = w(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : ei(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ j(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = hi(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function hi(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = ma(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === oe(n)) && (r = !0));
	}
	return r;
}
var gi = /* @__PURE__ */ new WeakMap();
function _i(e, r, i = !1) {
	let a = i ? gi : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = _i(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = w(c[e]);
		vi(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = w(e);
		if (vi(t)) {
			let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = h(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = h(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function vi(e) {
	return e[0] !== "$" && !C(e);
}
var yi = (e) => e === "_" || e === "_ctx" || e === "$stable", bi = (e) => d(e) ? e.map(na) : [na(e)], xi = (e, t, n) => {
	if (t._n) return t;
	let r = I((...e) => bi(t(...e)), n);
	return r._c = !1, r;
}, Si = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (yi(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = xi(n, i, r);
		else if (i != null) {
			let e = bi(i);
			t[n] = () => e;
		}
	}
}, Ci = (e, t) => {
	let n = bi(t);
	e.slots.default = () => n;
}, wi = (e, t, n) => {
	for (let r in t) (n || !yi(r)) && (e[r] = t[r]);
}, Ti = (e, t, n) => {
	let r = e.slots = ui();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (wi(r, t, n), n && ue(r, "_", e, !0)) : Si(t, r);
	} else t && Ci(e, t);
}, Ei = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : wi(a, n, r) : (o = !n.$stable, Si(n, a)), s = n;
	} else n && (Ci(e, n), s = { default: 1 });
	if (o) for (let e in a) !yi(e) && s[e] == null && delete a[e];
}, B = zi;
function Di(e) {
	return Oi(e);
}
function Oi(e, i) {
	let a = pe();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Xi(e, t) && (i = Se(e), _e(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case Bi:
				y(e, t, r, i);
				break;
			case Vi:
				b(e, t, r, i);
				break;
			case Hi:
				e ?? x(t, r, i, s);
				break;
			case V:
				se(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? te(e, t, r, i, a, o, s, c, l) : f & 6 ? ce(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, we);
		}
		d != null && a ? ir(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && ir(e.ref, null, o, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, ee = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, S = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, te = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ne(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), w(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ne = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && ie(e.children, d, null, r, i, ki(e, a), s, u), _ && zn(e, null, r, "created"), re(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !C(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && oa(f, r, e);
		}
		_ && zn(e, null, r, "beforeMount");
		let v = ji(i, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[Ri] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && B(() => {
			try {
				f && oa(f, r, e), v && g.enter(d), _ && zn(e, null, r, "mounted");
			} finally {}
		}, i);
	}, re = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Li(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				re(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ie = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? ra(e[l]) : na(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, w = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && Ai(r, !1), (g = h.onVnodeBeforeUpdate) && oa(g, r, n, e), f && zn(n, e, r, "beforeUpdate"), r && Ai(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? ae(e.dynamicChildren, d, l, r, i, ki(n, a), o) : s || E(e, n, l, null, r, i, ki(n, a), o, !1), u > 0) {
			if (u & 16) oe(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && oe(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && B(() => {
			g && oa(g, r, n, e), f && zn(n, e, r, "updated");
		}, i);
	}, ae = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Ii(c), d = u && (c.type === V || !Xi(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, oe = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !C(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (C(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, se = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), ie(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (ae(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Mi(e, t, !0)) : E(e, t, n, f, i, a, s, c, l);
	}, ce = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : le(t, n, r, i, a, o, c) : ue(e, t, c);
	}, le = (e, t, n, r, i, a, o) => {
		let s = e.component = ua(e, r, i);
		if (sr(e) && (s.ctx.renderer = we), va(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, de, o, a), !e.el) {
				let r = s.subTree = K(Vi);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else de(s, e, t, n, i, a, o);
	}, ue = (e, t, n) => {
		let r = t.component = e.component;
		if (ai(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, fe(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, de = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Pi(e);
					if (n) {
						t && (t.el = c.el, fe(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? B(t, i) : l());
							};
							t.flags = 48, B(t, i);
						});
						return;
					}
				}
				let u = t, d;
				Ai(e, !1), t ? (t.el = c.el, fe(e, t, o)) : t = c, n && T(n), (d = t.props && t.props.onVnodeBeforeUpdate) && oa(d, s, t, c), Ai(e, !0);
				let f = ti(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || Ii(p)), Se(p), e, i, a), t.el = f.el, u === null && ci(e, f.el), r && B(r, i), (d = t.props && t.props.onVnodeUpdated) && B(() => oa(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = or(t);
				if (Ai(e, !1), l && T(l), !m && (o = c && c.onVnodeBeforeMount) && oa(o, d, t), Ai(e, !0), s && Ee) {
					let t = () => {
						e.subTree = ti(e), Ee(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = ti(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && B(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					B(() => oa(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && or(d.vnode) && d.vnode.shapeFlag & 256) && e.a && B(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Ie(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Dn(u), Ai(e, !0), l();
	}, fe = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, pi(e, t.props, r, n), Ei(e, t.children, n), Ze(), An(e), Qe();
	}, E = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				he(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				me(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && xe(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? he(l, d, n, r, i, a, o, s, c) : xe(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && ie(d, n, r, i, a, o, s, c));
	}, me = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? ra(t[p]) : na(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? xe(e, a, o, !0, !1, f) : ie(t, r, i, a, o, s, c, l, f);
	}, he = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? ra(t[u]) : na(t[u]);
			if (Xi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? ra(t[p]) : na(t[p]);
			if (Xi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? ra(t[u]) : na(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) _e(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? ra(t[u]) : na(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, ee = 0, S = Array(b);
			for (u = 0; u < b; u++) S[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					_e(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (S[_ - h] === 0 && Xi(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? _e(n, a, o, !0) : (S[i - h] = u + 1, i >= ee ? ee = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let te = x ? Ni(S) : n;
			for (_ = te.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Ii(f) : i;
				S[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== te[_] ? ge(n, r, p, 2) : _--);
			}
		}
	}, ge = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ge(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, we);
		else if (c === V) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) ge(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === Hi) ee(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[Xn] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), B(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[Xn];
					a._isLeaving && a[Xn](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, _e = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Ze(), ir(s, null, n, e, !0), Qe()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !or(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && oa(_, t, e), u & 6) be(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && zn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, we, r) : l && !l.hasOnce && (a !== V || d > 0 && d & 64) ? xe(l, t, n, !1, !0) : (a === V && d & 384 || !i && u & 16) && xe(c, t, n), r && ve(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && B(() => {
			_ && oa(_, t, e), h && zn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ve = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === V;
		if (a && !i) {
			ye(n, r);
			return;
		}
		if (t === Hi) {
			S(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? er(e) : e, c = () => {
			a ? m(n) && ye(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, ye = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, be = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Fi(c), Fi(l), r && T(r), i.stop(), a ? (a.flags |= 8, _e(o, e, t, n)) : o && (o.transition = e.vnode.transition, _e(o, e, t, n)), s && B(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, B(u, t);
	}, xe = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) _e(e[o], t, n, r, i);
	}, Se = (e) => {
		if (e.shapeFlag & 6) return Se(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Jn];
		return n ? h(n) : t;
	}, Ce = (e, t, n) => {
		Nn(() => {
			e == null ? t._vnode && _e(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : la());
	}, we = {
		p: v,
		um: _e,
		m: ge,
		r: ve,
		mt: le,
		mc: ie,
		pc: E,
		pbc: ae,
		n: Se,
		o: e
	}, Te, Ee;
	return i && ([Te, Ee] = i(we)), {
		render: Ce,
		hydrate: Te,
		createApp: Jr(Ce, Te)
	};
}
function ki({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ai({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ji(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Mi(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ra(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Mi(t, a)), a.type === Bi && (a.patchFlag === -1 && (a = i[e] = ra(a)), a.el = t.el), a.type === Vi && !a.el && (a.el = t.el);
	}
}
function Ni(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function Pi(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Pi(t);
}
function Fi(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Ii(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return Ii(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? Ii(n.activeBranch) : null;
}
var Li = (e) => e.__isSuspense, Ri = /* @__PURE__ */ Symbol("_deferredEnter");
function zi(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : kn(e);
}
var V = /* @__PURE__ */ Symbol.for("v-fgt"), Bi = /* @__PURE__ */ Symbol.for("v-txt"), Vi = /* @__PURE__ */ Symbol.for("v-cmt"), Hi = /* @__PURE__ */ Symbol.for("v-stc"), Ui = [], Wi = null;
function H(e = !1) {
	Ui.push(Wi = e ? null : []);
}
function Gi() {
	Ui.pop(), Wi = Ui[Ui.length - 1] || null;
}
var Ki = 1;
function qi(e, t = !1) {
	Ki += e, e < 0 && Wi && t && (Wi.hasOnce = !0);
}
function Ji(e) {
	return e.dynamicChildren = Ki > 0 ? Wi || n : null, Gi(), Ki > 0 && Wi && Wi.push(e), e;
}
function U(e, t, n, r, i, a) {
	return Ji(G(e, t, n, r, i, a, !0));
}
function W(e, t, n, r, i) {
	return Ji(K(e, t, n, r, i, !0));
}
function Yi(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Xi(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Zi = ({ key: e }) => e ?? null, Qi = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ M(e) || h(e) ? {
	i: F,
	r: e,
	k: t,
	f: !!n
} : e);
function G(e, t = null, n = null, r = 0, i = null, a = e === V ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Zi(t),
		ref: t && Qi(t),
		scopeId: In,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: F
	};
	return s ? (ia(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), Ki > 0 && !o && Wi && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && Wi.push(c), c;
}
var K = $i;
function $i(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== wr || (e = Vi), Yi(e)) {
		let r = ta(e, t, !0);
		return n && ia(r, n), Ki > 0 && !a && Wi && (r.shapeFlag & 6 ? Wi[Wi.indexOf(e)] = r : Wi.push(r)), r.patchFlag = -2, r;
	}
	if (Ea(e) && (e = e.__vccOpts), t) {
		t = ea(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = ve(e)), v(n) && (/* @__PURE__ */ Zt(n) && !d(n) && (n = s({}, n)), t.style = E(n));
	}
	let o = g(e) ? 1 : Li(e) ? 128 : Yn(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return G(e, t, n, r, i, o, a, !0);
}
function ea(e) {
	return e ? /* @__PURE__ */ Zt(e) ? s({}, e) : di(e) ? s({}, e[Sa] || e) : e : null;
}
function ta(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? aa(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Zi(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(Qi(t)) : [a, Qi(t)] : Qi(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== V ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && ta(e.ssContent),
		ssFallback: e.ssFallback && ta(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && $n(u, c.clone(u)), u;
}
function q(e = " ", t = 0) {
	return K(Bi, null, e, t);
}
function J(e = "", t = !1) {
	return t ? (H(), W(Vi, null, e)) : K(Vi, null, e);
}
function na(e) {
	return e == null || typeof e == "boolean" ? K(Vi) : d(e) ? K(V, null, e.slice()) : Yi(e) ? ra(e) : K(Bi, null, String(e));
}
function ra(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : ta(e);
}
function ia(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), ia(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !di(t) ? t._ctx = F : r === 3 && F && (F.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			ia(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: F
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [q(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function aa(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = ve([t.class, r.class]));
		else if (e === "style") t.style = E([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function oa(e, t, n, r = null) {
	gn(e, t, 7, [n, r]);
}
var sa = /* @__PURE__ */ Kr(), ca = 0;
function la() {
	return ca;
}
function ua(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || sa, o = {
		uid: ca++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Me(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: _i(i, a),
		emitsOptions: $r(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = Zr.bind(null, o), e.ce && e.ce(o), o;
}
var Y = null, da = () => Y || F, fa, pa;
{
	let e = pe(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	fa = t("__VUE_INSTANCE_SETTERS__", (e) => Y = e), pa = t("__VUE_SSR_SETTERS__", (e) => _a = e);
}
var ma = (e) => {
	let t = Y;
	return fa(e), e.scope.on(), () => {
		e.scope.off(), fa(t);
	};
}, ha = () => {
	Y && Y.scope.off(), fa(null);
};
function ga(e) {
	return e.vnode.shapeFlag & 4;
}
var _a = !1;
function va(e, t = !1, n = !1) {
	t && pa(t);
	let { props: r, children: i } = e.vnode, a = ga(e);
	fi(e, r, a, t), Ti(e, i, n || t);
	let o = a ? ya(e, t) : void 0;
	return t && pa(!1), o;
}
function ya(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Ar);
	let { setup: r } = n;
	if (r) {
		Ze();
		let n = e.setupContext = r.length > 1 ? wa(e) : null, i = ma(e), a = hn(r, e, 0, [e.props, n]), o = y(a);
		if (Qe(), i(), (o || e.sp) && !or(e) && tr(e), o) {
			if (a.then(ha, ha), t) return a.then((n) => {
				pa(!0);
				try {
					ba(e, n, t);
				} finally {
					pa(!1);
				}
			}).catch((t) => {
				_n(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else ba(e, a, t);
	} else xa(e, t);
}
function ba(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = on(t)), xa(e, n);
}
function xa(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = ma(e);
		Ze();
		try {
			Nr(e);
		} finally {
			Qe(), t();
		}
	}
}
var Sa = /* @__PURE__ */ Symbol(), Ca = { get(e, t) {
	return A(e, "get", ""), t === Sa ? e : e[t];
} };
function wa(e) {
	return {
		attrs: new Proxy(e.attrs, Ca),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Ta(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(on(Qt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Or) return Or[n](e);
		},
		has(e, t) {
			return t in e || t in Or;
		}
	}) : e.proxy;
}
function Ea(e) {
	return h(e) && "__vccOpts" in e;
}
var X = (e, t) => /* @__PURE__ */ cn(e, t, _a), Da = "3.5.47", Oa = void 0, ka = typeof window < "u" && window.trustedTypes;
if (ka) try {
	Oa = /* @__PURE__ */ ka.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Aa = Oa ? (e) => Oa.createHTML(e) : (e) => e, ja = "http://www.w3.org/2000/svg", Ma = "http://www.w3.org/1998/Math/MathML", Na = typeof document < "u" ? document : null, Pa = Na && /* @__PURE__ */ Na.createElement("template"), Fa = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? Na.createElementNS(ja, e) : t === "mathml" ? Na.createElementNS(Ma, e) : n ? Na.createElement(e, { is: n }) : Na.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => Na.createTextNode(e),
	createComment: (e) => Na.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => Na.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Pa.innerHTML = Aa(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Pa.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Ia = /* @__PURE__ */ Symbol("_vtc");
function La(e, t, n) {
	let r = e[Ia];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Ra = /* @__PURE__ */ Symbol("_vod"), za = /* @__PURE__ */ Symbol("_vsh"), Ba = /* @__PURE__ */ Symbol(""), Va = /(?:^|;)\s*display\s*:/;
function Ha(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Wa(r, t, "");
			}
			else for (let e in t) n[e] ?? Wa(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Wa(r, i, "") : Ja(e, i, !g(t) && t ? t[i] : void 0, o) || Wa(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Ba];
			e && (n += ";" + e), r.cssText = n, a = Va.test(n);
		}
	} else t && e.removeAttribute("style");
	Ra in e && (i && t === n || (e[Ra] = a ? r.display : ""), e[za] && (r.display = "none"));
}
var Ua = /\s*!important$/;
function Wa(e, t, n) {
	if (d(n)) n.forEach((n) => Wa(e, t, n));
	else if (n ??= "", t.startsWith("--")) Ua.test(n) ? e.setProperty(t, n.replace(Ua, ""), "important") : e.setProperty(t, n);
	else {
		let r = qa(e, t);
		Ua.test(n) ? e.setProperty(oe(r), n.replace(Ua, ""), "important") : e[r] = n;
	}
}
var Ga = [
	"Webkit",
	"Moz",
	"ms"
], Ka = {};
function qa(e, t) {
	let n = Ka[t];
	if (n) return n;
	let r = w(t);
	if (r !== "filter" && r in e) return Ka[t] = r;
	r = se(r);
	for (let n = 0; n < Ga.length; n++) {
		let i = Ga[n] + r;
		if (i in e) return Ka[t] = i;
	}
	return t;
}
function Ja(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var Ya = "http://www.w3.org/1999/xlink";
function Xa(e, t, n, r, i, a = be(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ya, t.slice(6, t.length)) : e.setAttributeNS(Ya, t, n) : n == null || a && !xe(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function Za(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Aa(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = xe(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Qa(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function $a(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var eo = /* @__PURE__ */ Symbol("_vei");
function to(e, t, n, r, i = null) {
	let a = e[eo] || (e[eo] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = io(t);
		r ? Qa(e, n, a[t] = co(r, i), s) : o && ($a(e, n, o, s), a[t] = void 0);
	}
}
var no = /(Once|Passive|Capture)$/, ro = /^on:?(?:Once|Passive|Capture)$/;
function io(e) {
	let t, n;
	for (; (n = e.match(no)) && !ro.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : oe(e.slice(2)), t];
}
var ao = 0, oo = /* @__PURE__ */ Promise.resolve(), so = () => ao ||= (oo.then(() => ao = 0), Date.now());
function co(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && gn(e, t, 5, a);
			}
		} else gn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = so(), n;
}
var lo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, uo = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? La(e, r, c) : t === "style" ? Ha(e, n, r) : a(t) ? o(t) || to(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : fo(e, t, r, c)) ? (Za(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Xa(e, t, r, c, s, t !== "value")) : e._isVueCE && (po(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? Za(e, w(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Xa(e, t, r, c));
};
function fo(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && lo(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return lo(t) && g(n) ? !1 : t in e;
}
function po(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = w(t);
	return Array.isArray(n) ? n.some((e) => w(e) === r) : Object.keys(n).some((e) => w(e) === r);
}
var mo = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => T(t, e) : t;
}, ho = /* @__PURE__ */ Symbol("_assign"), go = {
	deep: !0,
	created(e, t, n) {
		e[ho] = mo(n), Qa(e, "change", () => {
			let t = e._modelValue, n = vo(e), r = e.checked, i = e[ho];
			if (d(t)) {
				let e = De(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(yo(e, r));
		});
	},
	mounted: _o,
	beforeUpdate(e, t, n) {
		e[ho] = mo(n), _o(e, t, n);
	}
};
function _o(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = De(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Ee(t, yo(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
function vo(e) {
	return "_value" in e ? e._value : e.value;
}
function yo(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var bo = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], xo = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => bo.some((n) => e[`${n}Key`] && !t.includes(n))
}, So = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = xo[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Co = /* @__PURE__ */ s({ patchProp: uo }, Fa), wo;
function To() {
	return wo ||= Di(Co);
}
var Eo = ((...e) => {
	let t = To().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Oo(e);
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Do(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Do(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Oo(e) {
	return g(e) ? document.querySelector(e) : e;
}
// src/format.ts
var ko = "en-US";
function Ao(e) {
	ko = e;
}
function jo(e, t) {
	return e.toLocaleString(ko, {
		minimumFractionDigits: t,
		maximumFractionDigits: t
	});
}
function Mo(e, t) {
	return e.toLocaleString(ko, { maximumFractionDigits: t });
}
var Z = (e) => jo(e, 0), Q = (e, t = 1) => `${jo(e * 100, t)}%`, No = (e) => jo(e, Math.abs(e) >= 100 ? 0 : Math.abs(e) >= 10 ? 1 : 2), Po = (e) => e > 0 ? jo(e, 1) : "–";
function Fo(e) {
	return e >= 1e6 ? `${Mo(e / 1e6, 1)}M` : e >= 1e3 ? `${Mo(e / 1e3, 1)}k` : Z(e);
}
function Io(e, t = 0) {
	let n = 10 ** t, r = t > 0 ? Math.round(e * n) : Math.trunc(e), i = r % (60 * n), a = t > 0 ? 3 + t : 2;
	return `${(r - i) / (60 * n)}:${(i / n).toFixed(t).padStart(a, "0")}`;
}
// src/abilities.ts
var Lo = {
	hits: "Hits",
	averageHit: "Avg hit",
	averageHitTip: "Damage per hit, crits included",
	rate: "DPS",
	kind: "damage",
	critTip: "The hits' mean chance to crit (steadier than the crits rolled)"
}, Ro = {
	hits: "Heals",
	averageHit: "Avg heal",
	averageHitTip: "Healing per heal or absorb, crits included",
	rate: "HPS",
	kind: "healing",
	critTip: "The share of the heals that were critical hits"
}, zo = (e, t) => e.reduce((e, n) => e + t(n), 0), Bo = (e, t) => e.reduce((e, n) => Math.max(e, t(n)), 0), Vo = (e, t) => [...e].sort((e, n) => t(n) - t(e));
function Ho(e) {
	return Vo(e.filter((e) => e.group === void 0).map((t) => {
		let n = e.filter((e) => e.group === t.name);
		if (n.length === 0) return {
			row: t,
			parts: []
		};
		let r = Vo([...n, t].filter((e) => e.damage > 0), (e) => e.damage), i = zo(r, (e) => e.damage), a = zo(r, (e) => e.hits);
		return {
			row: {
				name: t.name,
				damage: i,
				dps: zo(r, (e) => e.dps),
				casts: t.casts,
				hits: a,
				critChance: a > 0 ? zo(r, (e) => e.critChance * e.hits) / a : 0,
				averageHit: a > 0 ? i / a : 0,
				id: t.id === 0 ? r[0]?.id ?? 0 : t.id
			},
			parts: r
		};
	}), (e) => e.row.damage);
}
function Uo(e, t, n) {
	return Vo(e.map((e) => {
		let r = t ? e.heroAmount + e.heroAbsorbed : e.amount + e.absorbed, i = t ? e.heroHeals : e.heals, a = i > 0 ? i : e.heroAbsorbed > 0 ? e.absorbApplications : 0, o = t ? a : i + e.absorbApplications;
		return {
			name: e.name,
			damage: r,
			dps: n > 0 ? r / n : 0,
			casts: e.casts,
			hits: o,
			critChance: e.heals > 0 ? e.crits / e.heals : 0,
			averageHit: o > 0 ? r / o : 0,
			id: e.id
		};
	}).filter((e) => e.damage > 0), (e) => e.damage).map((e) => ({
		row: e,
		parts: []
	}));
}
function Wo(e, t) {
	let n = (e) => t ? e.heroOverheal : e.overheal, r = (e) => t ? e.heroAmount : e.amount, i = (e) => r(e) + n(e), a = new Map(e.filter((e) => i(e) > 0).map((e) => [e.name, n(e) / i(e)])), o = zo(e, i);
	return {
		byName: a,
		all: o > 0 ? zo(e, n) / o : void 0
	};
}
// src/AmountCell.vue?vue&type=script&setup=true&lang.ts
var Go = { class: "amount-cell" }, Ko = { class: "amount" }, qo = { class: "pct" }, Jo = { class: "bar" }, Yo = { class: "value" }, Xo = /* @__PURE__ */ L({
	__name: "AmountCell",
	props: {
		amount: {},
		total: {},
		most: {}
	},
	setup(e) {
		let t = (e, t) => t > 0 ? e / t : 0;
		return (n, r) => (H(), U("td", Go, [G("span", Ko, [
			G("span", qo, D(N(Q)(t(e.amount, e.total))), 1),
			G("span", Jo, [G("b", { style: E({ width: `${t(e.amount, e.most) * 100}%` }) }, null, 4)]),
			G("span", Yo, D(N(Z)(e.amount)), 1)
		])]));
	}
}), Zo = /* @__PURE__ */ L({
	__name: "AbilityCells",
	props: {
		ability: {},
		total: {},
		most: {}
	},
	setup(e) {
		return (t, n) => (H(), U(V, null, [
			K(Xo, {
				amount: e.ability.damage,
				total: e.total,
				most: e.most
			}, null, 8, [
				"amount",
				"total",
				"most"
			]),
			G("td", null, D(e.ability.casts > 0 ? N(jo)(e.ability.casts, 1) : "–"), 1),
			G("td", null, D(e.ability.casts > 0 ? N(Z)(e.ability.damage / e.ability.casts) : "–"), 1),
			G("td", null, D(N(jo)(e.ability.hits, 1)), 1),
			G("td", null, D(N(Z)(e.ability.averageHit)), 1),
			G("td", null, D(N(Q)(e.ability.critChance)), 1),
			G("td", null, D(N(Z)(e.ability.dps)), 1)
		], 64));
	}
}), Qo = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, $o = {}, es = {
	class: "icon chevron",
	viewBox: "0 0 16 16",
	"aria-hidden": "true"
};
function ts(e, t) {
	return H(), U("svg", es, [...t[0] ||= [G("path", {
		d: "M6 3.5 10.5 8 6 12.5",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "1.75",
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	}, null, -1)]]);
}
var ns = /*#__PURE__*/ Qo($o, [["render", ts]]), rs = Symbol("icons"), is = Symbol("outline"), as = Symbol("prefix");
function os(e) {
	let t = Vn(e);
	if (t === void 0) throw Error(`No ${e.description} above this component.`);
	return t;
}
// src/GameIcon.vue?vue&type=script&setup=true&lang.ts
var ss = [
	"src",
	"width",
	"height"
], cs = /* @__PURE__ */ L({
	__name: "GameIcon",
	props: {
		id: { default: 0 },
		name: {},
		size: { default: 22 }
	},
	setup(e) {
		let t = e, n = os(rs), r = X(() => n.ids[t.id] ?? n.names[t.name]);
		return (t, n) => r.value ? (H(), U("img", {
			key: 0,
			class: "icon",
			src: r.value,
			alt: "",
			width: e.size,
			height: e.size,
			loading: "lazy"
		}, null, 8, ss)) : (H(), U("span", {
			key: 1,
			class: "icon empty",
			style: E({
				width: `${e.size}px`,
				height: `${e.size}px`
			})
		}, null, 4));
	}
}), ls = {
	key: 0,
	class: "card-tools"
}, us = { class: "table-wrap" }, ds = { class: "report-table" }, fs = ["data-tooltip"], ps = ["data-tooltip"], ms = ["data-tooltip"], hs = {
	key: 0,
	"data-tooltip": "Healing past full health, as a share of the heals' raw amount"
}, gs = { class: "name" }, _s = [
	"aria-expanded",
	"data-tooltip",
	"onClick"
], vs = {
	key: 0,
	class: "chevron-space"
}, ys = { key: 0 }, bs = { class: "name" }, xs = { key: 0 }, Ss = { class: "total" }, Cs = { class: "amount-cell" }, ws = { class: "amount" }, Ts = { class: "value" }, Es = { key: 0 }, Ds = /* @__PURE__ */ L({
	__name: "AbilityTable",
	props: {
		groups: {},
		rate: {},
		columns: {},
		overheal: {}
	},
	setup(e) {
		let t = e, n = X(() => zo(t.groups, (e) => e.row.damage)), r = X(() => Bo(t.groups, (e) => e.row.damage)), i = X(() => t.groups.filter((e) => e.parts.length > 0).map((e) => e.row.name)), a = /* @__PURE__ */ tn(/* @__PURE__ */ new Set()), o = X(() => i.value.every((e) => a.value.has(e)));
		function s(e) {
			a.value.delete(e) || a.value.add(e);
		}
		function c() {
			a.value = new Set(o.value ? [] : i.value);
		}
		function l(e) {
			let n = t.overheal?.byName.get(e);
			return n === void 0 ? "–" : Q(n);
		}
		return (t, u) => (H(), U(V, null, [i.value.length > 0 ? (H(), U("div", ls, [G("button", {
			type: "button",
			class: "link-button",
			"data-tooltip": "Every ability's sources under other names",
			onClick: c
		}, D(o.value ? "Collapse all" : "Expand all"), 1)])) : J("", !0), G("div", us, [G("table", ds, [G("thead", null, [G("tr", null, [
			u[0] ||= G("th", null, "Ability", -1),
			u[1] ||= G("th", { class: "amount-cell" }, "Amount", -1),
			u[2] ||= G("th", null, "Casts", -1),
			G("th", { "data-tooltip": `The ${e.columns.kind} per cast` }, "Avg cast", 8, fs),
			G("th", null, D(e.columns.hits), 1),
			G("th", { "data-tooltip": e.columns.averageHitTip }, D(e.columns.averageHit), 9, ps),
			G("th", { "data-tooltip": e.columns.critTip }, "Crit %", 8, ms),
			G("th", null, D(e.columns.rate), 1),
			e.overheal ? (H(), U("th", hs, "Overheal %")) : J("", !0)
		])]), G("tbody", null, [(H(!0), U(V, null, R(e.groups, (t) => (H(), U(V, { key: t.row.name }, [G("tr", { class: ve({ group: t.parts.length > 0 }) }, [
			G("td", gs, [t.parts.length > 0 ? (H(), U("button", {
				key: 0,
				type: "button",
				class: ve(["group-toggle", { open: a.value.has(t.row.name) }]),
				"aria-expanded": a.value.has(t.row.name),
				"data-tooltip": a.value.has(t.row.name) ? "Collapse" : `Expand: ${t.parts.length} sources`,
				onClick: (e) => s(t.row.name)
			}, [
				K(ns),
				K(cs, {
					id: t.row.id,
					name: t.row.name
				}, null, 8, ["id", "name"]),
				G("span", null, D(t.row.name), 1)
			], 10, _s)) : (H(), U(V, { key: 1 }, [
				i.value.length > 0 ? (H(), U("span", vs)) : J("", !0),
				K(cs, {
					id: t.row.id,
					name: t.row.name
				}, null, 8, ["id", "name"]),
				G("span", null, D(t.row.name), 1)
			], 64))]),
			K(Zo, {
				ability: t.row,
				total: n.value,
				most: r.value
			}, null, 8, [
				"ability",
				"total",
				"most"
			]),
			e.overheal ? (H(), U("td", ys, D(l(t.row.name)), 1)) : J("", !0)
		], 2), a.value.has(t.row.name) ? (H(!0), U(V, { key: 0 }, R(t.parts, (i) => (H(), U("tr", {
			key: `${t.row.name}/${i.name}`,
			class: "part"
		}, [
			G("td", bs, [K(cs, {
				id: i.id,
				name: i.name
			}, null, 8, ["id", "name"]), G("span", null, D(i.name), 1)]),
			K(Zo, {
				ability: i,
				total: n.value,
				most: r.value
			}, null, 8, [
				"ability",
				"total",
				"most"
			]),
			e.overheal ? (H(), U("td", xs)) : J("", !0)
		]))), 128)) : J("", !0)], 64))), 128)), G("tr", Ss, [
			u[3] ||= G("td", { class: "name" }, "Total", -1),
			G("td", Cs, [G("span", ws, [G("span", Ts, D(N(Z)(n.value)), 1)])]),
			(H(), U(V, null, R(5, (e) => G("td", { key: e })), 64)),
			G("td", null, D(N(Z)(e.rate)), 1),
			e.overheal ? (H(), U("td", Es, D(e.overheal.all === void 0 ? "" : N(Q)(e.overheal.all)), 1)) : J("", !0)
		])])])])], 64));
	}
}), Os = (e, t = 1) => String(Number(e.toFixed(t)));
function ks(e) {
	if (e <= 0) return 1;
	let t = e / 4, n = 10 ** Math.floor(Math.log10(t));
	return ([
		1,
		1.5,
		2,
		2.5,
		3,
		4,
		5,
		6,
		8
	].find((e) => e * n >= t) ?? 10) * n * 4;
}
var As = (e, t) => [
	4,
	3,
	2,
	1,
	0
].map((n) => t(e * n / 4)), js = (e) => As(e, Fo), Ms = (e) => As(e, Z), Ns = (e, t) => Os(240 - e / t * 240);
function Ps(e, t) {
	let n = e.length > 1 ? 1e3 / (e.length - 1) : 0;
	return e.map((e, r) => `${r === 0 ? "M" : "L"}${Os(r * n)} ${Ns(e, t)}`).join(" ");
}
function Fs(e, t) {
	let n = 0;
	return e.map((r, i) => (n += r - (i >= t ? e[i - t] : 0), n / Math.min(i + 1, t)));
}
var Is = (e) => Math.max(1, Math.ceil(ks(Math.max(...e)) / 4)) * 4;
function Ls(e) {
	let t = [
		15,
		30,
		60,
		120,
		300,
		600
	].find((t) => Math.trunc(e / t) <= 10) ?? 600, n = [];
	for (let r = 0; r < e; r += t) {
		let t = e <= 1 ? 0 : Math.min(r * 100 / (e - 1), 100);
		n.push({
			text: `${Math.trunc(r / 60)}:${String(r % 60).padStart(2, "0")}`,
			left: `${Os(t, 2)}%`
		});
	}
	return n;
}
function Rs({ min: e, max: t, counts: n }, r) {
	return t > e ? Math.min(Math.max(Math.trunc((r - e) / (t - e) * n.length), 0), n.length - 1) : 0;
}
function zs({ min: e, max: t, counts: n }, r) {
	let i = Is(n), a = 1e3 / n.length, o = (t - e) / n.length;
	return n.map((t, n) => {
		let s = t / i * 240;
		return {
			x: Os(n * a + Math.min(2, a / 4), 2),
			y: Os(240 - s, 2),
			width: Os(a - Math.min(4, a / 2), 2),
			height: Os(s, 2),
			tip: `${Z(e + n * o)} – ${Z(e + (n + 1) * o)} ${r}: ${Z(t)} ${t === 1 ? "fight" : "fights"}`
		};
	});
}
function Bs({ min: e, max: t }, n) {
	return `${Os(t > e ? Math.min(Math.max((n - e) / (t - e) * 100, 15), 85) : 50, 2)}%`;
}
function Vs(e, t) {
	if (!e || e.length < 2 || t <= 0) return "";
	let n = "";
	for (let r = 0; r + 1 < e.length; r += 2) {
		let i = e[r] / t * 1e3, a = Math.max(i + 2, e[r + 1] / t * 1e3);
		n += `M${Os(i)} 2.5H${Os(a)}V5.5H${Os(i)}Z `;
	}
	return n;
}
// src/AuraTable.vue?vue&type=script&setup=true&lang.ts
var Hs = { class: "table-wrap" }, Us = { class: "report-table" }, Ws = { class: "name" }, Gs = { class: "amount-cell" }, Ks = { class: "amount" }, qs = { class: "pct" }, Js = ["aria-label"], Ys = ["d"], Xs = /* @__PURE__ */ L({
	__name: "AuraTable",
	props: {
		auras: {},
		kind: {},
		duration: {}
	},
	setup(e) {
		let t = (e) => `${jo(e, 1)} s`;
		return (n, r) => (H(), U("div", Hs, [G("table", Us, [G("thead", null, [G("tr", null, [
			G("th", null, D(e.kind), 1),
			r[0] ||= G("th", { class: "amount-cell" }, "Uptime", -1),
			r[1] ||= G("th", { "data-tooltip": "Applications: times it starts, per fight" }, "Apps", -1),
			r[2] ||= G("th", { "data-tooltip": "Refreshes: times it is applied again while up, per fight" }, "Refr.", -1),
			r[3] ||= G("th", { "data-tooltip": "Average duration" }, "Dur.", -1),
			r[4] ||= G("th", { "data-tooltip": "Average stacks while up" }, "Stacks", -1),
			r[5] ||= G("th", { "data-tooltip": "Most stacks" }, "Max", -1),
			r[6] ||= G("th", { "data-tooltip": "Share of the fight at the most stacks" }, "At max", -1),
			r[7] ||= G("th", { "data-tooltip": "Average gap: time from one ending to the next starting" }, "Gap", -1)
		])]), G("tbody", null, [(H(!0), U(V, null, R(e.auras, (n) => (H(), U("tr", { key: n.name }, [
			G("td", Ws, [K(cs, {
				id: n.logId,
				name: n.name
			}, null, 8, ["id", "name"]), G("span", null, D(n.name), 1)]),
			G("td", Gs, [G("span", Ks, [G("span", qs, D(N(Q)(n.uptime)), 1), (H(), U("svg", {
				class: "spans",
				viewBox: "0 0 1000 8",
				preserveAspectRatio: "none",
				role: "img",
				"aria-label": `When ${n.name} was up in a typical fight`
			}, [G("path", {
				d: N(Vs)(n.spans, e.duration),
				fill: "currentColor"
			}, null, 8, Ys)], 8, Js))])]),
			G("td", null, D(N(jo)(n.applications, 1)), 1),
			G("td", null, D(N(jo)(n.refreshes, 1)), 1),
			G("td", null, D(t(n.averageDuration)), 1),
			G("td", null, D(n.maxStacks > 1 ? N(jo)(n.averageStacks, 1) : "–"), 1),
			G("td", null, D(n.maxStacks > 1 ? n.maxStacks : "–"), 1),
			G("td", null, D(n.maxStacks > 1 && n.atMaxStacks > 0 ? N(Q)(n.atMaxStacks) : "–"), 1),
			G("td", null, D(n.averageGap > 0 ? t(n.averageGap) : "–"), 1)
		]))), 128))])])]));
	}
}), Zs = 30, Qs = "hit", $s = .05, ec = 1.1, tc = {
	Miss: "missed",
	Dodge: "dodged",
	Parry: "parried",
	Block: "blocked"
}, nc = (e) => [
	e.hitsTaken,
	e.heals,
	e.deathEvents
].some((e) => e !== void 0 && e.length > 0);
function rc(e) {
	return [...Map.groupBy(e, (e) => Math.trunc(e.time / Zs) * Zs)].map(([e, t]) => ({
		start: e,
		casts: t
	}));
}
function ic(e, t) {
	let n = (e) => `${e.time}/${e.name}`, r = Map.groupBy(e.hits ?? [], n), i = [];
	for (let t of e.casts ?? []) i.push({
		time: t.time,
		name: t.name,
		iconId: t.id,
		hits: r.get(n(t)) ?? []
	}), r.delete(n(t));
	for (let e of r.values()) for (let [t, n] of Map.groupBy(e, (e) => e.id)) i.push({
		time: n[0].time,
		name: n[0].name,
		iconId: t,
		kind: Qs,
		tip: `Damage ID ${t}`,
		hits: n
	});
	if (t.auras) for (let t of e.buffs ?? []) {
		let n = t.spans ?? [], r = {
			name: t.name,
			iconId: t.logId,
			hits: [],
			rowClass: "aura-row"
		}, a = t.onTarget ? "debuff" : "buff";
		for (let t = 0; t + 1 < n.length; t += 2) i.push({
			...r,
			time: n[t],
			kind: `${a} gained`
		}), n[t + 1] < e.durationSeconds - $s && i.push({
			...r,
			time: n[t + 1],
			kind: `${a} faded`
		});
	}
	if (t.events) {
		for (let t of e.hitsTaken ?? []) i.push({
			time: t.time,
			name: t.name,
			iconId: t.id,
			kind: tc[t.outcome] ?? "damage taken",
			tip: `${t.creature}: ${Z(t.unmitigated)} unmitigated, ${Z(t.mitigated)} mitigated, ${Z(t.absorbed)} absorbed`,
			hits: [{
				amount: t.amount,
				crit: t.outcome === "Crit"
			}],
			rowClass: "taken-row"
		});
		for (let t of e.heals ?? []) i.push({
			time: t.time,
			name: t.name,
			iconId: t.id,
			kind: t.isAbsorb ? "absorb" : "heal",
			tip: t.isAbsorb ? `On ${t.target}` : `On ${t.target}, ${Z(t.overheal)} overhealing`,
			hits: [t],
			rowClass: "heal-row"
		});
		for (let t of e.deathEvents ?? []) i.push({
			time: t.time,
			name: `${t.member} died`,
			iconId: t.id,
			kind: "death",
			tip: `Killed by ${t.name}`,
			hits: [],
			rowClass: "death-row"
		});
	}
	let a = (e) => e.kind === void 0 ? 0 : e.kind === Qs ? 1 : 2;
	return i.sort((e, t) => e.time - t.time || a(e) - a(t));
}
function ac({ auras: e, events: t }) {
	return e ? t ? "Cast, hit, buff, debuff or event" : "Cast, hit, buff or debuff" : t ? "Cast, hit or event" : "Cast or hit";
}
function oc(e, t) {
	let n = 0, r = t.length * ec, i = "", a = -1;
	for (let t of e) {
		n = Math.max(n, Io(t.time, 2).length), r = Math.max(r, t.name.length + (t.kind?.length ?? 0) * 11 / 13);
		let e = t.hits.reduce((e, t) => e + Z(t.amount).length, 0);
		e + t.hits.length > a && (a = e + t.hits.length, i = `calc(${e}ch + ${Math.max(0, t.hits.length - 1) * 10 + 20}px)`);
	}
	let o = `calc(${n}ch + 20px)`, s = `calc(${Math.ceil(r)}ch + 56px)`;
	return {
		table: `table-layout: fixed; width: max(100%, ${o} + ${s} + ${i || "20px"})`,
		time: `width: ${o}`,
		name: `width: ${s}`
	};
}
// src/CastSequence.vue?vue&type=script&setup=true&lang.ts
var sc = { class: "card-tools" }, cc = { class: "sequence-switches" }, lc = {
	key: 0,
	class: "switch",
	"data-tooltip": "Every cast and hit as a line with its time, and each hit's damage"
}, uc = {
	class: "switch",
	"data-tooltip": "When each buff on the hero and each debuff on a target starts and ends, in the same fight"
}, dc = {
	key: 0,
	class: "switch",
	"data-tooltip": "Each enemy hit on the hero, each heal and absorb of the hero's, and each death, in the same fight"
}, fc = { class: "time" }, pc = { class: "name" }, mc = ["data-tooltip"], hc = { class: "hits" }, gc = ["data-tooltip"], _c = {
	key: 0,
	class: "hit crit",
	"data-tooltip": "Critical hit"
}, vc = {
	key: 1,
	class: "hit"
}, yc = { class: "casts" }, bc = { class: "cast-time" }, xc = { class: "cast-list" }, Sc = ["data-tooltip"], Cc = 20, wc = 560, Tc = /* @__PURE__ */ L({
	__name: "CastSequence",
	props: { result: {} },
	setup(e) {
		let t = e, n = X(() => t.result.casts ?? []), r = X(() => nc(t.result)), i = /* @__PURE__ */ tn(!1), a = /* @__PURE__ */ tn(!1), o = /* @__PURE__ */ tn(!0), s = /* @__PURE__ */ tn(!1), c = /* @__PURE__ */ tn(0), l = X(() => i.value || n.value.length === 0), u = X(() => rc(n.value)), d = X(() => s.value ? u.value : u.value.slice(0, 2)), f = X(() => ({
			auras: a.value,
			events: o.value && r.value
		})), p = X(() => l.value ? ic(t.result, f.value) : []), m = X(() => ac(f.value)), h = X(() => oc(p.value, m.value)), g = X(() => Math.max(0, Math.min(Math.trunc(c.value / 37), p.value.length - 1) - Cc)), _ = X(() => Math.min(p.value.length, Math.ceil((c.value + wc) / 37) + Cc)), v = (e) => c.value = e.target.scrollTop;
		return (e, t) => (H(), U(V, null, [G("div", sc, [G("span", cc, [n.value.length > 0 ? (H(), U("label", lc, [Rn(G("input", {
			"onUpdate:modelValue": t[0] ||= (e) => i.value = e,
			type: "checkbox"
		}, null, 512), [[go, i.value]]), t[4] ||= G("span", null, "List mode", -1)])) : J("", !0), l.value ? (H(), U(V, { key: 1 }, [G("label", uc, [Rn(G("input", {
			"onUpdate:modelValue": t[1] ||= (e) => a.value = e,
			type: "checkbox"
		}, null, 512), [[go, a.value]]), t[5] ||= G("span", null, "Buffs and debuffs", -1)]), r.value ? (H(), U("label", dc, [Rn(G("input", {
			"onUpdate:modelValue": t[2] ||= (e) => o.value = e,
			type: "checkbox"
		}, null, 512), [[go, o.value]]), t[6] ||= G("span", null, "Damage taken, healing and deaths", -1)])) : J("", !0)], 64)) : J("", !0)])]), l.value ? (H(), U("div", {
			key: 0,
			class: "table-wrap cast-table",
			style: E({ maxHeight: `${wc}px` }),
			onScrollPassive: v
		}, [G("table", {
			class: "report-table",
			style: E(h.value.table)
		}, [
			G("colgroup", null, [
				G("col", { style: E(h.value.time) }, null, 4),
				G("col", { style: E(h.value.name) }, null, 4),
				t[7] ||= G("col", null, null, -1)
			]),
			G("thead", null, [G("tr", null, [
				t[8] ||= G("th", null, "Time", -1),
				G("th", null, D(m.value), 1),
				G("th", null, D(f.value.events ? "Amount" : "Damage"), 1)
			])]),
			G("tbody", null, [
				g.value > 0 ? (H(), U("tr", {
					key: 0,
					class: "spacer",
					style: E({ height: `${g.value * N(37)}px` })
				}, null, 4)) : J("", !0),
				(H(!0), U(V, null, R(p.value.slice(g.value, _.value), (e, n) => (H(), U("tr", {
					key: g.value + n,
					class: ve(e.rowClass)
				}, [
					G("td", fc, D(N(Io)(e.time, 2)), 1),
					G("td", pc, [
						K(cs, {
							id: e.iconId,
							name: e.name
						}, null, 8, ["id", "name"]),
						G("span", null, D(e.name), 1),
						e.kind ? (H(), U("span", {
							key: 0,
							class: "meta",
							"data-tooltip": e.tip
						}, D(e.kind), 9, mc)) : J("", !0)
					]),
					G("td", hc, [e.hits.length > 1 ? (H(), U("span", {
						key: 0,
						class: "count",
						"data-tooltip": `${e.hits.length} hits at this moment`
					}, D(e.hits.length) + "×", 9, gc)) : J("", !0), (H(!0), U(V, null, R(e.hits, (e, n) => (H(), U(V, { key: n }, [t[9] ||= q(D(" "), -1), e.crit ? (H(), U("strong", _c, D(N(Z)(e.amount)), 1)) : (H(), U("span", vc, D(N(Z)(e.amount)), 1))], 64))), 128))])
				], 2))), 128)),
				_.value < p.value.length ? (H(), U("tr", {
					key: 1,
					class: "spacer",
					style: E({ height: `${(p.value.length - _.value) * N(37)}px` })
				}, null, 4)) : J("", !0)
			])
		], 4)], 36)) : (H(), U(V, { key: 1 }, [G("div", yc, [(H(!0), U(V, null, R(d.value, (e) => (H(), U("div", {
			key: e.start,
			class: "cast-row"
		}, [G("span", bc, D(N(Io)(e.start)), 1), G("ol", xc, [(H(!0), U(V, null, R(e.casts, (e, t) => (H(), U("li", {
			key: t,
			"data-tooltip": `${e.name} at ${N(Io)(e.time, 2)}`
		}, [K(cs, {
			id: e.id,
			name: e.name,
			size: 30
		}, null, 8, ["id", "name"]), G("span", null, D(N(jo)(e.time, 1)), 1)], 8, Sc))), 128))])]))), 128))]), u.value.length > N(2) ? (H(), U("button", {
			key: 0,
			type: "button",
			class: "link-button",
			onClick: t[3] ||= (e) => s.value = !s.value
		}, D(s.value ? "Show the first minute" : `Show the whole fight (${N(Z)(n.value.length)} casts)`), 1)) : J("", !0)], 64))], 64));
	}
}), Ec = { class: "chart" }, Dc = { class: "y" }, Oc = ["aria-label"], kc = ["y1", "y2"], Ac = { class: "x" }, jc = /* @__PURE__ */ L({
	__name: "ChartFrame",
	props: {
		label: {},
		ticks: {},
		seconds: {}
	},
	setup(e) {
		return (t, n) => (H(), U("div", Ec, [
			G("div", Dc, [(H(!0), U(V, null, R(e.ticks, (e, t) => (H(), U("span", { key: t }, D(e), 1))), 128))]),
			(H(), U("svg", {
				viewBox: "0 0 1000 240",
				preserveAspectRatio: "none",
				role: "img",
				"aria-label": e.label
			}, [(H(), U(V, null, R(3, (e) => G("line", {
				key: e,
				x1: "0",
				x2: "1000",
				y1: e * 60,
				y2: e * 60,
				class: "grid"
			}, null, 8, kc)), 64)), Tr(t.$slots, "default")], 8, Oc)),
			G("div", Ac, [Tr(t.$slots, "x", {}, () => [(H(!0), U(V, null, R(N(Ls)(e.seconds ?? 0), (e) => (H(), U("span", {
				key: e.text,
				style: E({ left: e.left })
			}, D(e.text), 5))), 128))])])
		]));
	}
}), Mc = { class: "table-wrap" }, Nc = { class: "report-table" }, Pc = { class: "name" }, Fc = { class: "amount-cell" }, Ic = { class: "total" }, Lc = { class: "amount-cell" }, Rc = {
	key: 0,
	class: "table-wrap"
}, zc = { class: "report-table" }, Bc = { class: "name" }, Vc = { class: "amount-cell" }, Hc = /* @__PURE__ */ L({
	__name: "DeathTable",
	props: {
		deaths: {},
		members: {}
	},
	setup(e) {
		let t = e, n = X(() => Vo(t.deaths.byAbility, (e) => e.deaths));
		return (t, r) => (H(), U(V, null, [G("div", Mc, [G("table", Nc, [r[1] ||= G("thead", null, [G("tr", null, [G("th", null, "Killing ability"), G("th", { class: "amount-cell" }, "Deaths a fight")])], -1), G("tbody", null, [(H(!0), U(V, null, R(n.value, (e) => (H(), U("tr", { key: `${e.name}/${e.id}` }, [G("td", Pc, [K(cs, {
			id: e.id,
			name: e.name
		}, null, 8, ["id", "name"]), G("span", null, D(e.name), 1)]), G("td", Fc, D(N(Mo)(e.deaths, 3)), 1)]))), 128)), G("tr", Ic, [r[0] ||= G("td", { class: "name" }, "Total", -1), G("td", Lc, D(N(Mo)(e.deaths.deaths, 3)), 1)])])])]), e.members.length > 0 ? (H(), U("div", Rc, [G("table", zc, [r[2] ||= G("thead", null, [G("tr", null, [G("th", null, "Other member"), G("th", { class: "amount-cell" }, "Deaths a fight")])], -1), G("tbody", null, [(H(!0), U(V, null, R(e.members, (e) => (H(), U("tr", { key: e.name }, [G("td", Bc, D(e.name), 1), G("td", Vc, D(N(Mo)(e.deaths, 3)), 1)]))), 128))])])])) : J("", !0)], 64));
	}
}), Uc = ["data-tooltip"], Wc = [
	"x",
	"width",
	"height"
], Gc = [
	"x",
	"y",
	"width",
	"height"
], Kc = { class: "end" }, qc = /* @__PURE__ */ L({
	__name: "DistributionChart",
	props: {
		distribution: {},
		mean: {},
		unit: {}
	},
	setup(e) {
		let t = e, n = X(() => Rs(t.distribution, t.mean));
		return (t, r) => (H(), W(jc, {
			class: "distribution",
			label: `The fights by ${e.unit}`,
			ticks: N(Ms)(N(Is)(e.distribution.counts))
		}, {
			x: I(() => [
				G("span", null, "min " + D(N(Z)(e.distribution.min)), 1),
				G("span", { style: E({ left: N(Bs)(e.distribution, e.mean) }) }, "mean " + D(N(Z)(e.mean)), 5),
				G("span", Kc, "max " + D(N(Z)(e.distribution.max)), 1)
			]),
			default: I(() => [(H(!0), U(V, null, R(N(zs)(e.distribution, e.unit), (e, t) => (H(), U("g", {
				key: t,
				class: ve(["bin", { "mean-bin": t === n.value }]),
				"data-tooltip": e.tip
			}, [G("rect", {
				x: e.x,
				y: "0",
				width: e.width,
				height: N(240),
				class: "hover"
			}, null, 8, Wc), G("rect", {
				x: e.x,
				y: e.y,
				width: e.width,
				height: e.height,
				class: "fights"
			}, null, 8, Gc)], 10, Uc))), 128))]),
			_: 1
		}, 8, ["label", "ticks"]));
	}
}), Jc = ["y1", "y2"], Yc = ["d"], Xc = /* @__PURE__ */ L({
	__name: "LineChart",
	props: {
		label: {},
		lines: {},
		average: {},
		top: {},
		ticks: {}
	},
	setup(e) {
		let t = e, n = X(() => t.lines.reduce((e, t) => t.values.reduce((e, t) => Math.max(e, t), e), t.average ?? 0)), r = X(() => t.top ?? ks(n.value)), i = X(() => Math.max(...t.lines.map((e) => e.values.length)));
		return (t, n) => (H(), W(jc, {
			label: e.label,
			ticks: e.ticks ?? N(js)(r.value),
			seconds: i.value
		}, {
			default: I(() => [e.average === void 0 ? J("", !0) : (H(), U("line", {
				key: 0,
				x1: "0",
				x2: "1000",
				y1: N(Ns)(e.average, r.value),
				y2: N(Ns)(e.average, r.value),
				class: "average"
			}, null, 8, Jc)), (H(!0), U(V, null, R([...e.lines].reverse(), (e) => (H(), U("path", {
				key: e.kind,
				d: N(Ps)(e.values, r.value),
				class: ve(e.kind)
			}, null, 10, Yc))), 128))]),
			_: 1
		}, 8, [
			"label",
			"ticks",
			"seconds"
		]));
	}
}), Zc = { class: "table-wrap" }, Qc = { class: "report-table" }, $c = {
	key: 0,
	class: "creature"
}, el = { class: "name" }, tl = {
	key: 0,
	class: "name creature"
}, nl = /* @__PURE__ */ L({
	__name: "PartyTable",
	props: {
		rows: {},
		heading: {},
		creature: { type: Boolean }
	},
	setup(e) {
		let t = e, n = X(() => Vo(t.rows, (e) => e.amount)), r = X(() => zo(t.rows, (e) => e.amount)), i = X(() => Bo(t.rows, (e) => e.amount));
		return (t, a) => (H(), U("div", Zc, [G("table", Qc, [G("thead", null, [G("tr", null, [
			G("th", null, D(e.heading), 1),
			e.creature ? (H(), U("th", $c, "Creature")) : J("", !0),
			a[0] ||= G("th", { class: "amount-cell" }, "Amount", -1),
			a[1] ||= G("th", null, "Hits", -1),
			a[2] ||= G("th", { "data-tooltip": "Damage before armor, avoidance, blocks and absorbs" }, "Unmitigated", -1),
			a[3] ||= G("th", { "data-tooltip": "Damage absorbs took" }, "Absorbed", -1),
			a[4] ||= G("th", { "data-tooltip": "Amount a second of the fights" }, "DTPS", -1)
		])]), G("tbody", null, [(H(!0), U(V, null, R(n.value, (t) => (H(), U("tr", { key: `${t.name}/${t.id}/${t.creature}` }, [
			G("td", el, [e.creature ? (H(), W(cs, {
				key: 0,
				id: t.id,
				name: t.name
			}, null, 8, ["id", "name"])) : J("", !0), G("span", null, D(t.name), 1)]),
			e.creature ? (H(), U("td", tl, D(t.creature), 1)) : J("", !0),
			K(Xo, {
				amount: t.amount,
				total: r.value,
				most: i.value
			}, null, 8, [
				"amount",
				"total",
				"most"
			]),
			G("td", null, D(N(jo)(t.hits, 1)), 1),
			G("td", null, D(N(Z)(t.unmitigated)), 1),
			G("td", null, D(N(Z)(t.absorbed)), 1),
			G("td", null, D(N(Z)(t.dtps)), 1)
		]))), 128))])])]));
	}
}), rl = {
	class: "outline",
	"aria-label": "Report outline"
}, il = ["href", "onClick"], al = /* @__PURE__ */ L({
	__name: "ReportOutline",
	props: { entries: {} },
	setup(e) {
		function t(e) {
			let t = document.getElementById(e);
			t instanceof HTMLDetailsElement && (t.open = !0), t?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}
		return (n, r) => (H(), U("nav", rl, [r[0] ||= G("span", { class: "outline-title" }, "Outline", -1), G("ol", null, [(H(!0), U(V, null, R(e.entries, (e) => (H(), U("li", { key: e.id }, [G("a", {
			href: `#${e.id}`,
			onClick: So((n) => t(e.id), ["prevent"])
		}, D(e.title), 9, il)]))), 128))])]));
	}
}), ol = ["open"], sl = { class: "card-head" }, cl = { class: "section-title" }, ll = {
	key: 0,
	class: "legend"
}, $ = /* @__PURE__ */ L({
	__name: "ReportSection",
	props: {
		name: {},
		title: {},
		closed: { type: Boolean }
	},
	setup(e) {
		let t = e, n = `${os(as)}-${t.name}`;
		return os(is).push({
			id: n,
			title: t.title
		}), (t, r) => (H(), U("details", {
			id: n,
			class: "card section",
			open: !e.closed
		}, [G("summary", sl, [G("span", cl, [K(ns), G("h3", null, D(e.title), 1)]), t.$slots.legend ? (H(), U("span", ll, [Tr(t.$slots, "legend")])) : J("", !0)]), Tr(t.$slots, "default")], 8, ol));
	}
}), ul = ["data-tooltip"], dl = {
	key: 0,
	class: "icon tip-mark",
	viewBox: "0 0 16 16",
	"aria-hidden": "true"
}, fl = { key: 0 }, pl = /* @__PURE__ */ L({
	__name: "SummaryTile",
	props: {
		name: {},
		value: {},
		notes: {},
		tip: {},
		main: { type: Boolean }
	},
	setup(e) {
		return (t, n) => (H(), U("div", {
			class: ve(["tile", {
				main: e.main,
				tipped: e.tip !== void 0
			}]),
			"data-tooltip": e.tip
		}, [
			e.tip === void 0 ? J("", !0) : (H(), U("svg", dl, [...n[0] ||= [
				G("circle", {
					cx: "8",
					cy: "8",
					r: "6.25",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "1.3"
				}, null, -1),
				G("path", {
					d: "M8 7.25v4",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "1.5",
					"stroke-linecap": "round"
				}, null, -1),
				G("circle", {
					cx: "8",
					cy: "4.75",
					r: "0.9",
					fill: "currentColor"
				}, null, -1)
			]])),
			G("span", null, D(e.name), 1),
			G("strong", null, D(e.value), 1),
			(H(!0), U(V, null, R(e.notes, (e, t) => (H(), U(V, { key: t }, [e ? (H(), U("em", fl, D(e), 1)) : J("", !0)], 64))), 128))
		], 10, ul));
	}
}), ml = /* @__PURE__ */ L({
	__name: "SummaryTiles",
	props: { data: {} },
	setup(e) {
		let t = e, n = X(() => t.data.result), r = `${os(as)}-summary`;
		os(is).push({
			id: r,
			title: "Summary"
		});
		let i = (e) => Q(n.value.meanDps > 0 ? e / n.value.meanDps : 0), a = X(() => {
			let e = n.value.primaryTargetDps ?? 0;
			return e > 0 && e < n.value.meanDps * .999 ? e : void 0;
		}), o = X(() => {
			let { bossDps: e = 0, bossFightDps: t = 0 } = n.value;
			if (!(e <= 0)) return t > 0 ? {
				value: t,
				note: `${Q(e / t)} on bosses`
			} : {
				value: e,
				note: "to bosses alone"
			};
		}), s = X(() => {
			let { groupDamageShare: e, groupDamageShareBossFights: t, groupDamageShareTrash: r } = n.value;
			if (e === void 0) return;
			let i = [`${Q(e)} overall`];
			return t !== void 0 && i.push(`${Q(t)} in boss fights`), r !== void 0 && i.push(`${Q(r)} on trash`), i.length > 1 ? `Share of group damage: ${i.join(", ")}` : void 0;
		}), c = X(() => {
			let e = n.value.externalHealingInterval;
			return `Lower is better. The healing a second the hero needs from outside itself: its damage taken less its own heals, with the hero restored to full health ${e === void 0 ? "a moment" : `${Mo(e, 3)} s`} after a hit.`;
		}), l = X(() => {
			let e = n.value.meanUnmitigatedDtps, t = "Damage taken a second after mitigation and absorbs.";
			return e === void 0 ? t : `${t} Unmitigated: ${Z(e)} a second.`;
		}), u = X(() => {
			let { meanRawHps: e, overhealShare: t } = n.value, r = ["The hero's healing and absorbs a second, overhealing out."];
			return e !== void 0 && r.push(`Raw HPS, overhealing in: ${Z(e)}.`), t !== void 0 && r.push(`Overhealing: ${Q(t)} of the heals' raw amount.`), r.join(" ");
		}), d = (e, t) => e === void 0 ? void 0 : t(e);
		return (t, f) => (H(), U("div", {
			id: r,
			class: "tiles"
		}, [
			n.value.meanExternalHealingRequired === void 0 ? J("", !0) : (H(), W(pl, {
				key: 0,
				main: "",
				name: "External healing required",
				value: N(Z)(n.value.meanExternalHealingRequired),
				tip: c.value,
				notes: [d(n.value.meanExternalHealingRequiredShare, (e) => `${N(Q)(e, 2)} of max health a second`), d(n.value.externalHealingInterval, (e) => `restored every ${N(Mo)(e, 3)} s`)]
			}, null, 8, [
				"value",
				"tip",
				"notes"
			])),
			K(pl, {
				main: n.value.meanExternalHealingRequired === void 0,
				name: "Mean DPS",
				value: N(Z)(n.value.meanDps),
				notes: ["DPS"]
			}, null, 8, ["main", "value"]),
			a.value === void 0 ? J("", !0) : (H(), W(pl, {
				key: 1,
				name: "Main target DPS",
				value: N(Z)(a.value),
				notes: [`${i(a.value)} of damage`]
			}, null, 8, ["value", "notes"])),
			o.value ? (H(), W(pl, {
				key: 2,
				name: "Boss DPS",
				value: N(Z)(o.value.value),
				notes: [o.value.note]
			}, null, 8, ["value", "notes"])) : J("", !0),
			n.value.partyDps === void 0 ? J("", !0) : (H(), W(pl, {
				key: 3,
				name: "Party DPS",
				value: N(Z)(n.value.partyDps),
				tip: s.value,
				notes: [d(n.value.groupDamageShare, (e) => `${N(Q)(e)} of group damage`)]
			}, null, 8, [
				"value",
				"tip",
				"notes"
			])),
			n.value.meanDtps === void 0 ? J("", !0) : (H(), W(pl, {
				key: 4,
				name: "DTPS",
				value: N(Z)(n.value.meanDtps),
				tip: l.value,
				notes: ["damage taken a second", d(n.value.meanPartyDtps, (e) => `${N(Z)(e)} party DTPS`)]
			}, null, 8, [
				"value",
				"tip",
				"notes"
			])),
			n.value.meanHps === void 0 ? J("", !0) : (H(), W(pl, {
				key: 5,
				name: "HPS",
				value: N(Z)(n.value.meanHps),
				tip: u.value,
				notes: [d(n.value.overhealShare, (e) => `${N(Q)(e)} overhealing`)]
			}, null, 8, [
				"value",
				"tip",
				"notes"
			])),
			n.value.deaths ? (H(), W(pl, {
				key: 6,
				name: "Deaths",
				value: N(Mo)(n.value.deaths.deaths, 2),
				notes: [`${N(Q)(n.value.deaths.fightsWithDeath)} of fights with a death`]
			}, null, 8, ["value", "notes"])) : J("", !0),
			K(pl, {
				name: "Range",
				value: `${N(Z)(n.value.minDps)} – ${N(Z)(n.value.maxDps)}`,
				notes: ["DPS"]
			}, null, 8, ["value"]),
			K(pl, {
				name: "Std dev",
				value: N(Z)(n.value.standardDeviation),
				notes: [`${i(n.value.standardDeviation)} of mean`]
			}, null, 8, ["value", "notes"]),
			K(pl, {
				name: "Mean damage",
				value: N(Z)(n.value.meanDps * n.value.durationSeconds),
				notes: [!!n.value.abilities?.length && `${N(Z)(N(zo)(n.value.abilities, (e) => e.hits))} hits`]
			}, null, 8, ["value", "notes"]),
			K(pl, {
				name: "Fights",
				value: N(Z)(n.value.iterations),
				notes: [`mean ${N(Io)(n.value.durationSeconds)}`]
			}, null, 8, ["value", "notes"]),
			K(pl, {
				name: "Margin of error",
				value: e.data.marginPercent === void 0 ? "±–" : `±${N(Q)(e.data.marginPercent / 100, 2)}`,
				notes: [n.value.meanExternalHealingRequired === void 0 ? `±${N(No)(e.data.margin)} DPS` : `±${N(No)(e.data.externalMargin)} external healing required`, d(n.value.targetError, (e) => `target ±${N(Mo)(e, 3)}%`)]
			}, null, 8, ["value", "notes"])
		]));
	}
}), hl = { class: "table-wrap" }, gl = { class: "report-table" }, _l = {
	key: 2,
	"data-tooltip": "Mitigated damage a second"
}, vl = { class: "name" }, yl = { class: "name creature" }, bl = ["data-tooltip"], xl = { key: 2 }, Sl = { class: "total" }, Cl = { class: "amount-cell" }, wl = { class: "amount" }, Tl = { class: "value" }, El = ["data-tooltip"], Dl = { key: 2 }, Ol = "Hits missed, dodged, parried or blocked: hover a row for each", kl = "Damage armor, avoidance, resistances and blocks took", Al = /* @__PURE__ */ L({
	__name: "TakenTable",
	props: {
		rows: {},
		mitigation: { type: Boolean },
		duration: {}
	},
	setup(e) {
		let t = e, n = (e) => t.mitigation ? e.mitigated : e.amount, r = (e) => e.misses + e.dodges + e.parries + e.blocks, i = X(() => Vo(t.rows, n)), a = X(() => zo(t.rows, n)), o = X(() => Bo(t.rows, n)), s = (e) => zo(t.rows, e), c = (e) => Z(t.duration > 0 ? e / t.duration : 0), l = (e, t) => t > 0 ? Q(e / t) : "–", u = (e, t, n, r) => `${Mo(e, 2)} misses, ${Mo(t, 2)} dodges, ${Mo(n, 2)} parries, ${Mo(r, 2)} blocks a fight`;
		return (t, d) => (H(), U("div", hl, [G("table", gl, [G("thead", null, [G("tr", null, [
			d[5] ||= G("th", null, "Ability", -1),
			d[6] ||= G("th", { class: "creature" }, "Creature", -1),
			e.mitigation ? (H(), U(V, { key: 0 }, [
				G("th", {
					class: "amount-cell",
					"data-tooltip": kl
				}, "Mitigated"),
				d[0] ||= G("th", { "data-tooltip": "The mitigated damage as a share of the unmitigated damage" }, "Mitigated %", -1),
				d[1] ||= G("th", { "data-tooltip": "Damage blocks took, part of the mitigated damage" }, "Blocked", -1)
			], 64)) : (H(), U(V, { key: 1 }, [
				d[2] ||= G("th", {
					class: "amount-cell",
					"data-tooltip": "Damage that reached the hero's health: unmitigated less mitigated and absorbed"
				}, "Amount", -1),
				d[3] ||= G("th", null, "Hits", -1),
				d[4] ||= G("th", { "data-tooltip": "Damage before armor, avoidance, blocks and absorbs" }, "Unmitigated", -1),
				G("th", { "data-tooltip": kl }, "Mitigated")
			], 64)),
			d[7] ||= G("th", { "data-tooltip": "Damage absorbs took" }, "Absorbed", -1),
			G("th", { "data-tooltip": Ol }, "Avoided"),
			e.mitigation ? (H(), U("th", _l, "MPS")) : J("", !0)
		])]), G("tbody", null, [(H(!0), U(V, null, R(i.value, (t) => (H(), U("tr", { key: `${t.creature}/${t.id}/${t.name}` }, [
			G("td", vl, [K(cs, {
				id: t.id,
				name: t.name
			}, null, 8, ["id", "name"]), G("span", null, D(t.name), 1)]),
			G("td", yl, D(t.creature), 1),
			K(Xo, {
				amount: n(t),
				total: a.value,
				most: o.value
			}, null, 8, [
				"amount",
				"total",
				"most"
			]),
			e.mitigation ? (H(), U(V, { key: 0 }, [G("td", null, D(l(t.mitigated, t.unmitigated)), 1), G("td", null, D(N(Z)(t.blocked)), 1)], 64)) : (H(), U(V, { key: 1 }, [
				G("td", null, D(N(jo)(t.hits, 1)), 1),
				G("td", null, D(N(Z)(t.unmitigated)), 1),
				G("td", null, D(N(Z)(t.mitigated)), 1)
			], 64)),
			G("td", null, D(N(Z)(t.absorbed)), 1),
			G("td", { "data-tooltip": u(t.misses, t.dodges, t.parries, t.blocks) }, D(N(Po)(r(t))), 9, bl),
			e.mitigation ? (H(), U("td", xl, D(c(t.mitigated)), 1)) : J("", !0)
		]))), 128)), G("tr", Sl, [
			d[8] ||= G("td", { class: "name" }, "Total", -1),
			d[9] ||= G("td", null, null, -1),
			G("td", Cl, [G("span", wl, [G("span", Tl, D(N(Z)(a.value)), 1)])]),
			e.mitigation ? (H(), U(V, { key: 0 }, [G("td", null, D(l(a.value, s((e) => e.unmitigated))), 1), G("td", null, D(N(Z)(s((e) => e.blocked))), 1)], 64)) : (H(), U(V, { key: 1 }, [
				G("td", null, D(N(jo)(s((e) => e.hits), 1)), 1),
				G("td", null, D(N(Z)(s((e) => e.unmitigated))), 1),
				G("td", null, D(N(Z)(s((e) => e.mitigated))), 1)
			], 64)),
			G("td", null, D(N(Z)(s((e) => e.absorbed))), 1),
			G("td", { "data-tooltip": u(s((e) => e.misses), s((e) => e.dodges), s((e) => e.parries), s((e) => e.blocks)) }, D(N(Po)(s(r))), 9, El),
			e.mitigation ? (H(), U("td", Dl, D(c(a.value)), 1)) : J("", !0)
		])])])]));
	}
}), jl = { class: "sim-report" }, Ml = { class: "report" }, Nl = { class: "report-body" }, Pl = {
	key: 1,
	class: "table-wrap"
}, Fl = { class: "report-table" }, Il = { class: "name" }, Ll = ["data-tooltip"], Rl = ["data-tooltip"], zl = ["data-tooltip"], Bl = ["y1", "y2"], Vl = ["d"], Hl = { "data-tooltip": "Mean seconds into a fight of the hero's first death, over the fights with one" }, Ul = { "data-tooltip": "Seconds from each death to the revive or the fight's end, a fight" }, Wl = { "data-tooltip": "The sampled fight nearest the mean damage, fought again with its seed and with crits and damage spread rolled" }, Gl = { class: "profile" }, Kl = "Each value is a mean over the fights", ql = /* @__PURE__ */ L({
	__name: "SimReport",
	props: {
		data: {},
		prefix: { default: "section" }
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ Wt([]);
		Bn(rs, t.data.icons), Bn(is, n), Bn(as, t.prefix);
		let r = [
			"100%",
			"75%",
			"50%",
			"25%",
			"0%"
		], i = X(() => t.data.result), a = X(() => i.value.meanExternalHealingRequired !== void 0), o = X(() => i.value.heroSeries), s = X(() => Ho(i.value.abilities ?? [])), c = X(() => Vo(Object.entries(i.value.abilityDps), ([, e]) => e)), l = X(() => i.value.healing ?? []), u = X(() => Uo(l.value, a.value, i.value.durationSeconds)), d = X(() => Wo(l.value, a.value)), f = X(() => i.value.durationSeconds > 0 ? zo(u.value, (e) => e.row.damage) / i.value.durationSeconds : 0), p = X(() => i.value.damageTaken ?? []), m = X(() => i.value.casts ?? []), h = X(() => (i.value.buffs ?? []).filter((e) => !e.onTarget)), g = X(() => (i.value.buffs ?? []).filter((e) => e.onTarget)), _ = X(() => Math.max(40, Math.ceil((i.value.spirit?.max ?? 0) / 40) * 40)), v = X(() => (i.value.partyDeaths?.members ?? []).filter((e) => e.name.toLowerCase() !== t.data.hero.toLowerCase())), y = (e) => Fs(e, t.data.windowSeconds);
		return (t, b) => (H(), U("div", jl, [G("div", Ml, [G("div", Nl, [
			K(ml, { data: e.data }, null, 8, ["data"]),
			i.value.timeline && i.value.timeline.dps.length > 1 ? (H(), W($, {
				key: 0,
				name: "dps",
				title: "DPS"
			}, {
				legend: I(() => [
					b[2] ||= G("i", { class: "mean" }, null, -1),
					b[3] ||= q("Mean of every fight ", -1),
					b[4] ||= G("i", { class: "average" }, null, -1),
					b[5] ||= q("Mean DPS ", -1),
					i.value.timeline.partyDps ? (H(), U(V, { key: 0 }, [b[0] ||= G("i", { class: "party" }, null, -1), b[1] ||= q("Party DPS", -1)], 64)) : J("", !0)
				]),
				default: I(() => [K(Xc, {
					label: "DPS: the mean of every fight",
					average: i.value.meanDps,
					lines: [{
						values: i.value.timeline.dps,
						kind: "mean"
					}, ...i.value.timeline.partyDps ? [{
						values: i.value.timeline.partyDps,
						kind: "party"
					}] : []]
				}, null, 8, ["average", "lines"])]),
				_: 1
			})) : J("", !0),
			i.value.distribution ? (H(), W($, {
				key: 1,
				name: "dps-distribution",
				title: "DPS distribution"
			}, {
				legend: I(() => [...b[6] ||= [
					G("i", { class: "bin" }, null, -1),
					q("Fights ", -1),
					G("i", { class: "bin mean-bin" }, null, -1),
					q("Bin of the mean DPS", -1)
				]]),
				default: I(() => [K(qc, {
					distribution: i.value.distribution,
					mean: i.value.meanDps,
					unit: "DPS"
				}, null, 8, ["distribution", "mean"])]),
				_: 1
			})) : J("", !0),
			K($, {
				name: "damage",
				title: "Damage by ability"
			}, {
				legend: I(() => [G("span", { "data-tooltip": Kl }, "A fight")]),
				default: I(() => [s.value.length > 0 ? (H(), W(Ds, {
					key: 0,
					groups: s.value,
					rate: i.value.meanDps,
					columns: N(Lo)
				}, null, 8, [
					"groups",
					"rate",
					"columns"
				])) : (H(), U("div", Pl, [G("table", Fl, [b[7] ||= G("thead", null, [G("tr", null, [G("th", null, "Ability"), G("th", null, "DPS")])], -1), G("tbody", null, [(H(!0), U(V, null, R(c.value, ([e, t]) => (H(), U("tr", { key: e }, [G("td", Il, [K(cs, { name: e }, null, 8, ["name"]), G("span", null, D(e), 1)]), G("td", null, D(N(Z)(t)), 1)]))), 128))])])]))]),
				_: 1
			}),
			!a.value && l.value.length > 0 ? (H(), U(V, { key: 2 }, [
				o.value && o.value.healing.length > 1 ? (H(), W($, {
					key: 0,
					name: "hps",
					title: "HPS"
				}, {
					legend: I(() => [G("span", { "data-tooltip": `Heals and the damage the hero's absorbs took, over the last ${N(Z)(e.data.windowSeconds)} seconds` }, [...b[8] ||= [
						G("i", { class: "mean" }, null, -1),
						q("Mean of every fight ", -1),
						G("i", { class: "average" }, null, -1),
						q("Mean HPS ", -1)
					]], 8, Ll)]),
					default: I(() => [K(Xc, {
						label: "HPS: the mean of every fight",
						average: i.value.meanHps ?? 0,
						lines: [{
							values: y(o.value.healing),
							kind: "mean"
						}]
					}, null, 8, ["average", "lines"])]),
					_: 1
				})) : J("", !0),
				i.value.hpsDistribution ? (H(), W($, {
					key: 1,
					name: "hps-distribution",
					title: "HPS distribution"
				}, {
					legend: I(() => [...b[9] ||= [
						G("i", { class: "bin" }, null, -1),
						q("Fights ", -1),
						G("i", { class: "bin mean-bin" }, null, -1),
						q("Bin of the mean HPS", -1)
					]]),
					default: I(() => [K(qc, {
						distribution: i.value.hpsDistribution,
						mean: i.value.meanHps ?? 0,
						unit: "HPS"
					}, null, 8, ["distribution", "mean"])]),
					_: 1
				})) : J("", !0),
				K($, {
					name: "healing",
					title: "Healing by ability"
				}, {
					legend: I(() => [G("span", { "data-tooltip": Kl }, "A fight")]),
					default: I(() => [K(Ds, {
						groups: u.value,
						rate: i.value.meanHps ?? 0,
						columns: N(Ro),
						overheal: d.value
					}, null, 8, [
						"groups",
						"rate",
						"columns",
						"overheal"
					])]),
					_: 1
				})
			], 64)) : J("", !0),
			a.value && o.value && o.value.taken.length > 1 && i.value.meanDtps !== void 0 ? (H(), W($, {
				key: 3,
				name: "dtps",
				title: "Damage taken"
			}, {
				legend: I(() => [G("span", { "data-tooltip": `Damage that reached the hero's health, over the last ${N(Z)(e.data.windowSeconds)} seconds` }, [...b[10] ||= [
					G("i", { class: "mean" }, null, -1),
					q("Mean of every fight ", -1),
					G("i", { class: "average" }, null, -1),
					q("Mean DTPS ", -1)
				]], 8, Rl)]),
				default: I(() => [K(Xc, {
					label: "Damage taken a second: the mean of every fight",
					average: i.value.meanDtps,
					lines: [{
						values: y(o.value.taken),
						kind: "mean"
					}]
				}, null, 8, ["average", "lines"])]),
				_: 1
			})) : J("", !0),
			p.value.length > 0 ? (H(), W($, {
				key: 4,
				name: "taken",
				title: "Damage taken by ability"
			}, {
				legend: I(() => [G("span", { "data-tooltip": Kl }, "A fight")]),
				default: I(() => [K(Al, {
					rows: p.value,
					mitigation: !1,
					duration: i.value.durationSeconds
				}, null, 8, ["rows", "duration"])]),
				_: 1
			})) : J("", !0),
			a.value && o.value && o.value.mitigated.length > 1 ? (H(), W($, {
				key: 5,
				name: "sustain",
				title: "Self-sustain"
			}, {
				legend: I(() => [G("span", { "data-tooltip": `Each over the last ${N(Z)(e.data.windowSeconds)} seconds` }, [...b[11] ||= [
					G("i", { class: "mean" }, null, -1),
					q("Mitigated ", -1),
					G("i", { class: "party" }, null, -1),
					q("Self healing ", -1),
					G("i", { class: "average" }, null, -1),
					q("Mean DTPS ", -1)
				]], 8, zl)]),
				default: I(() => [K(Xc, {
					label: "Damage the hero's mitigation took and its own heals and absorbs on itself a second: the mean of every fight",
					average: i.value.meanDtps ?? 0,
					lines: [{
						values: y(o.value.mitigated),
						kind: "mean"
					}, {
						values: y(o.value.selfHealing),
						kind: "party"
					}]
				}, null, 8, ["average", "lines"])]),
				_: 1
			})) : J("", !0),
			a.value && N(zo)(p.value, (e) => e.mitigated) > 0 ? (H(), W($, {
				key: 6,
				name: "mitigation",
				title: "Mitigation by ability"
			}, {
				legend: I(() => [G("span", { "data-tooltip": Kl }, "A fight")]),
				default: I(() => [K(Al, {
					rows: p.value,
					mitigation: !0,
					duration: i.value.durationSeconds
				}, null, 8, ["rows", "duration"])]),
				_: 1
			})) : J("", !0),
			a.value && u.value.length > 0 ? (H(), W($, {
				key: 7,
				name: "self-healing",
				title: "Self healing by ability"
			}, {
				legend: I(() => [...b[12] ||= [G("span", { "data-tooltip": "The hero's heals on itself and the damage its absorbs on itself took. Each value is a mean over the fights" }, "A fight", -1)]]),
				default: I(() => [K(Ds, {
					groups: u.value,
					rate: f.value,
					columns: N(Ro),
					overheal: d.value
				}, null, 8, [
					"groups",
					"rate",
					"columns",
					"overheal"
				])]),
				_: 1
			})) : J("", !0),
			i.value.externalHealingTimeline && i.value.externalHealingTimeline.length > 1 ? (H(), W($, {
				key: 8,
				name: "external",
				title: "External healing required"
			}, {
				legend: I(() => [...b[13] ||= [
					G("i", { class: "mean" }, null, -1),
					q("Mean of every fight ", -1),
					G("i", { class: "average" }, null, -1),
					q("Mean external healing required ", -1),
					G("span", { "data-tooltip": "Each hit's amount at its second, less the hero's own heals. A second with more healing than damage shows as 0." }, "· lower is better", -1)
				]]),
				default: I(() => [K(Xc, {
					label: "External healing required: the mean of every fight",
					average: i.value.meanExternalHealingRequired ?? 0,
					lines: [{
						values: i.value.externalHealingTimeline.map((e) => Math.max(0, e)),
						kind: "mean"
					}]
				}, null, 8, ["average", "lines"])]),
				_: 1
			})) : J("", !0),
			i.value.healthTimeline && i.value.healthTimeline.mean.length > 1 ? (H(), W($, {
				key: 9,
				name: "health",
				title: "Health"
			}, {
				legend: I(() => [...b[14] ||= [
					G("i", { class: "mean" }, null, -1),
					q("Mean of the sampled fights ", -1),
					G("i", { class: "low" }, null, -1),
					q("10th percentile", -1)
				]]),
				default: I(() => [K(Xc, {
					label: "The hero's health share: the mean of the sampled fights and its 10th percentile",
					top: 1,
					ticks: r,
					lines: [{
						values: i.value.healthTimeline.mean,
						kind: "mean"
					}, {
						values: i.value.healthTimeline.percentile10 ?? [],
						kind: "low"
					}]
				}, null, 8, ["lines"])]),
				_: 1
			})) : J("", !0),
			i.value.spirit && i.value.spirit.mean.length > 1 && i.value.spirit.max > 0 ? (H(), W($, {
				key: 10,
				name: "spirit",
				title: "Spirit"
			}, {
				legend: I(() => [
					b[15] ||= G("i", { class: "spirit-mean" }, null, -1),
					b[16] ||= q("Mean of every fight ", -1),
					b[17] ||= G("i", { class: "average" }, null, -1),
					q("Most (" + D(N(Z)(i.value.spirit.max)) + ") ", 1)
				]),
				default: I(() => [K(jc, {
					label: "Spirit Points over the fight: the mean of every fight",
					ticks: N(Ms)(_.value),
					seconds: i.value.spirit.mean.length
				}, {
					default: I(() => [G("line", {
						x1: "0",
						x2: "1000",
						y1: 240 - i.value.spirit.max / _.value * 240,
						y2: 240 - i.value.spirit.max / _.value * 240,
						class: "average"
					}, null, 8, Bl), G("path", {
						d: N(Ps)(i.value.spirit.mean, _.value),
						class: "spirit-mean"
					}, null, 8, Vl)]),
					_: 1
				}, 8, ["ticks", "seconds"])]),
				_: 1
			})) : J("", !0),
			i.value.partyDamageTaken ? (H(), U(V, { key: 11 }, [i.value.partyDamageTaken.byAbility.length > 0 ? (H(), W($, {
				key: 0,
				name: "party-taken",
				title: "Party damage taken by ability"
			}, {
				legend: I(() => [...b[18] ||= [G("span", { "data-tooltip": "Every member's damage taken, the hero's among it" }, "A fight", -1)]]),
				default: I(() => [K(nl, {
					rows: i.value.partyDamageTaken.byAbility,
					heading: "Ability",
					creature: !0
				}, null, 8, ["rows"])]),
				_: 1
			})) : J("", !0), i.value.partyDamageTaken.byMember.length > 0 ? (H(), W($, {
				key: 1,
				name: "party-members",
				title: "Party damage taken by member"
			}, {
				legend: I(() => [...b[19] ||= [q("A fight", -1)]]),
				default: I(() => [K(nl, {
					rows: i.value.partyDamageTaken.byMember,
					heading: "Member",
					creature: !1
				}, null, 8, ["rows"])]),
				_: 1
			})) : J("", !0)], 64)) : J("", !0),
			i.value.deaths ? (H(), W($, {
				key: 12,
				name: "deaths",
				title: "Deaths"
			}, {
				legend: I(() => [i.value.deaths.firstDeathTime === void 0 ? J("", !0) : (H(), U(V, { key: 0 }, [G("span", Hl, "First death at " + D(N(Io)(i.value.deaths.firstDeathTime)), 1), b[20] ||= G("span", null, "·", -1)], 64)), G("span", Ul, D(N(No)(i.value.deaths.secondsDead)) + " s dead a fight", 1)]),
				default: I(() => [K(Hc, {
					deaths: i.value.deaths,
					members: v.value
				}, null, 8, ["deaths", "members"])]),
				_: 1
			})) : J("", !0),
			m.value.length > 0 || N(nc)(i.value) ? (H(), W($, {
				key: 13,
				name: "casts",
				title: "Cast sequence"
			}, {
				legend: I(() => [G("span", Wl, " One typical fight · " + D(N(Z)(m.value.length)) + " casts ", 1)]),
				default: I(() => [K(Tc, { result: i.value }, null, 8, ["result"])]),
				_: 1
			})) : J("", !0),
			h.value.length > 0 ? (H(), W($, {
				key: 14,
				name: "buffs",
				title: "Buffs"
			}, {
				default: I(() => [K(Xs, {
					auras: h.value,
					kind: "Buff",
					duration: i.value.durationSeconds
				}, null, 8, ["auras", "duration"])]),
				_: 1
			})) : J("", !0),
			g.value.length > 0 ? (H(), W($, {
				key: 15,
				name: "debuffs",
				title: "Debuffs"
			}, {
				default: I(() => [K(Xs, {
					auras: g.value,
					kind: "Debuff",
					duration: i.value.durationSeconds
				}, null, 8, ["auras", "duration"])]),
				_: 1
			})) : J("", !0),
			K($, {
				name: "advanced",
				title: "Advanced",
				closed: ""
			}, {
				default: I(() => [b[21] ||= G("p", { class: "hint" }, [
					q("The "),
					G("code", null, ".simc"),
					q(" profile this sim ran: the build, the sim settings, the dungeon of a dungeon fight, then the action list.")
				], -1), G("pre", Gl, D(e.data.profile), 1)]),
				_: 1
			})
		]), K(al, { entries: n }, null, 8, ["entries"])])]));
	}
}), Jl = 0;
function Yl(e, t, n) {
	Ao(n);
	let r = Eo(ql, {
		data: JSON.parse(t),
		prefix: `report-${++Jl}`
	});
	return r.mount(e), { dispose: () => r.unmount() };
}
export { Yl as mount };
