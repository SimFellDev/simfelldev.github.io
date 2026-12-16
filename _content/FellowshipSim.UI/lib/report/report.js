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
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), ee = (e) => x(e).slice(8, -1), te = (e) => x(e) === "[object Object]", ne = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, re = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ie = 1e4, ae = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > ie && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, oe = /-\w/g, S = /* @__PURE__ */ ae((e) => e.replace(oe, (e) => e.slice(1).toUpperCase())), se = /\B([A-Z])/g, ce = /* @__PURE__ */ ae((e) => e.replace(se, "-$1").toLowerCase()), le = /* @__PURE__ */ ae((e) => e.charAt(0).toUpperCase() + e.slice(1)), ue = /* @__PURE__ */ ae((e) => e ? `on${le(e)}` : ""), de = (e, t) => !Object.is(e, t), C = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, fe = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, pe = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, me, he = () => me ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function w(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? ye(r) : w(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var ge = /;(?![^(]*\))/g, _e = /:([^]+)/, ve = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function ye(e) {
	let t = {};
	return e.replace(ve, (e) => e.startsWith("/*") ? "" : e).split(ge).forEach((e) => {
		if (e) {
			let n = e.split(_e);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function be(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = be(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var xe = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Se = /* @__PURE__ */ e(xe);
xe + "";
function Ce(e) {
	return !!e || e === "";
}
function we(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Oe(e[i], t[i], n);
	return r;
}
function Te(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Oe(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Ee(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? Te(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !Oe(e[r], t[r], n)) return !1;
	}
	return Ae(e) === Ae(t);
}
function De(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Oe(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? De(e, t, n, we) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : De(e, t, n, Ee) : String(e) === String(t))));
}
function ke(e, t) {
	return e.findIndex((e) => Oe(e, t));
}
function Ae(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
var je = (e) => !!(e && e.__v_isRef === !0), T = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? je(e) ? T(e.value) : JSON.stringify(e, Me, 2) : String(e), Me = (e, t) => je(t) ? Me(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Ne(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Ne(e)) } : _(t) ? Ne(t) : v(t) && !d(t) && !te(t) ? String(t) : t, Ne = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, E, Pe = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && E && (E.active ? (this.parent = E, this.index = (E.scopes || (E.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = E;
			try {
				return E = this, e();
			} finally {
				E = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = E, E = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (E === this) E = this.prevScope;
			else {
				let e = E;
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
function Fe() {
	return E;
}
function Ie(e, t = !1) {
	E && (E.active ? E.cleanups.push(e) : e());
}
var D, Le = /* @__PURE__ */ new WeakSet(), Re = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, E && (E.active ? E.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Le.has(this) && (Le.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || He(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, tt(this), Ge(this);
		let e = D, t = Ze;
		D = this, Ze = !0;
		try {
			return this.fn();
		} finally {
			Ke(this), D = e, Ze = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ye(e);
			this.deps = this.depsTail = void 0, tt(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Le.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		qe(this) && this.run();
	}
	get dirty() {
		return qe(this);
	}
}, ze = 0, Be, Ve;
function He(e, t = !1) {
	e.flags |= 8, t ? (e.next = Ve, Ve = e) : (e.next = Be, Be = e);
}
function Ue() {
	ze++;
}
function We() {
	if (--ze > 0) return;
	if (Ve) {
		let e = Ve;
		for (Ve = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Be;) {
		let t = Be;
		for (Be = void 0; t;) {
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
function Ge(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ke(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ye(r), Xe(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function qe(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Je(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Je(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === nt) || (e.globalVersion = nt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !qe(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = D, r = Ze;
	D = e, Ze = !0;
	try {
		Ge(e);
		let n = e.fn(e._value);
		(t.version === 0 || de(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		D = n, Ze = r, Ke(e), e.flags &= -3;
	}
}
function Ye(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ye(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Xe(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Ze = !0, Qe = [];
function $e() {
	Qe.push(Ze), Ze = !1;
}
function et() {
	let e = Qe.pop();
	Ze = e === void 0 || e;
}
function tt(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = D;
		D = void 0;
		try {
			t();
		} finally {
			D = e;
		}
	}
}
var nt = 0, rt = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, it = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!D || !Ze || D === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== D) t = this.activeLink = new rt(D, this), D.deps ? (t.prevDep = D.depsTail, D.depsTail.nextDep = t, D.depsTail = t) : D.deps = D.depsTail = t, at(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = D.depsTail, t.nextDep = void 0, D.depsTail.nextDep = t, D.depsTail = t, D.deps === t && (D.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, nt++, this.notify(e);
	}
	notify(e) {
		Ue();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			We();
		}
	}
};
function at(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) at(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var ot = /* @__PURE__ */ new WeakMap(), st = /* @__PURE__ */ Symbol(""), ct = /* @__PURE__ */ Symbol(""), lt = /* @__PURE__ */ Symbol("");
function O(e, t, n) {
	if (Ze && D) {
		let t = ot.get(e);
		t || ot.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new it()), r.map = t, r.key = n), r.track();
	}
}
function ut(e, t, n, r, i, a) {
	let o = ot.get(e);
	if (!o) {
		nt++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Ue(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && ne(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === lt || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(lt)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(st)), f(e) && s(o.get(ct)));
				break;
			case "delete":
				i || (s(o.get(st)), f(e) && s(o.get(ct)));
				break;
			case "set": f(e) && s(o.get(st));
		}
	}
	We();
}
function dt(e) {
	let t = /* @__PURE__ */ k(e);
	return t === e || (O(t, "iterate", lt), /* @__PURE__ */ Qt(e)) ? t : /* @__PURE__ */ Zt(e) ? /* @__PURE__ */ Xt(e) ? t.map((e) => nn(tn(e))) : t.map(nn) : t.map(tn);
}
function ft(e) {
	return O(e = /* @__PURE__ */ k(e), "iterate", lt), e;
}
var pt = (e) => nn(tn(e));
function mt(e) {
	return /* @__PURE__ */ Zt(e) ? /* @__PURE__ */ Xt(e) ? pt : nn : tn;
}
var ht = {
	__proto__: null,
	[Symbol.iterator]() {
		return gt(this, Symbol.iterator, mt(this));
	},
	concat(...e) {
		return dt(this).concat(...e.map((e) => d(e) ? dt(e) : e));
	},
	entries() {
		let e = mt(this);
		return gt(this, "entries", (t) => (t[1] = e(t[1]), t));
	},
	every(e, t) {
		return yt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return yt(this, "filter", e, t, (e) => e.map(mt(this)), arguments);
	},
	find(e, t) {
		return yt(this, "find", e, t, (e) => mt(this)(e), arguments);
	},
	findIndex(e, t) {
		return yt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return yt(this, "findLast", e, t, (e) => mt(this)(e), arguments);
	},
	findLastIndex(e, t) {
		return yt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return yt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return xt(this, "includes", e);
	},
	indexOf(...e) {
		return xt(this, "indexOf", e);
	},
	join(e) {
		return dt(this).join(e);
	},
	lastIndexOf(...e) {
		return xt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return yt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return St(this, "pop");
	},
	push(...e) {
		return St(this, "push", e);
	},
	reduce(e, ...t) {
		return bt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return bt(this, "reduceRight", e, t);
	},
	shift() {
		return St(this, "shift");
	},
	some(e, t) {
		return yt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return St(this, "splice", e);
	},
	toReversed() {
		return dt(this).toReversed();
	},
	toSorted(e) {
		return dt(this).toSorted(e);
	},
	toSpliced(...e) {
		return dt(this).toSpliced(...e);
	},
	unshift(...e) {
		return St(this, "unshift", e);
	},
	values() {
		return gt(this, "values", mt(this));
	}
};
function gt(e, t, n) {
	let r = ft(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ Qt(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => _t(a.next(), n), i !== vt[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => _t(a._next(), n);
	}
	return a;
}
function _t(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var vt = Array.prototype;
function yt(e, t, n, r, i, a) {
	let o = ft(e), s = o !== e && !/* @__PURE__ */ Qt(e), c = o[t];
	if (c !== vt[t]) {
		let t = c.apply(e, a);
		return s ? tn(t) : t;
	}
	let l = n;
	if (o !== e) {
		if (s) {
			let t = mt(e);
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
function bt(e, t, n, r) {
	let i = ft(e), a = i !== e && !/* @__PURE__ */ Qt(e), o = n, s = !1;
	if (i !== e) {
		if (a) {
			let t = mt(e);
			s = r.length === 0, o = function(r, i, a) {
				return s && (s = !1, r = t(r)), n.call(this, r, t(i), a, e);
			};
		} else n.length > 3 && (o = function(t, r, i) {
			return n.call(this, t, r, i, e);
		});
	}
	let c = i[t](o, ...r);
	return s ? mt(e)(c) : c;
}
function xt(e, t, n) {
	let r = /* @__PURE__ */ k(e);
	O(r, "iterate", lt);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ $t(n[0]) ? (n[0] = /* @__PURE__ */ k(n[0]), r[t](...n)) : i;
}
function St(e, t, n = []) {
	$e(), Ue();
	let r = (/* @__PURE__ */ k(e))[t].apply(e, n);
	return We(), et(), r;
}
var Ct = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), wt = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function Tt(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ k(this);
	return O(t, "has", e), t.hasOwnProperty(e);
}
var Et = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Wt : Ut : i ? Ht : Vt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = ht[t])) return e;
			if (t === "hasOwnProperty") return Tt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ A(e) ? e : n);
		if ((_(t) ? wt.has(t) : Ct(t)) || (r || O(e, "get", t), i)) return o;
		if (/* @__PURE__ */ A(o)) {
			let e = a && ne(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ Jt(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ Jt(o) : /* @__PURE__ */ Kt(o) : o;
	}
}, Dt = class extends Et {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && ne(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Zt(i);
			if (!/* @__PURE__ */ Qt(n) && !/* @__PURE__ */ Zt(n) && (i = /* @__PURE__ */ k(i), n = /* @__PURE__ */ k(n)), !a && /* @__PURE__ */ A(i) && !/* @__PURE__ */ A(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ A(e) ? e : r);
		return e === /* @__PURE__ */ k(r) && s && (o ? de(n, i) && ut(e, "set", t, n, i) : ut(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && ut(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && wt.has(t) || O(e, "has", t), n;
	}
	ownKeys(e) {
		return O(e, "iterate", d(e) ? "length" : st), Reflect.ownKeys(e);
	}
}, Ot = class extends Et {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, kt = /* @__PURE__ */ new Dt(), At = /* @__PURE__ */ new Ot(), jt = /* @__PURE__ */ new Dt(!0), Mt = (e) => e, Nt = (e) => Reflect.getPrototypeOf(e);
function Pt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ k(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? Mt : t ? nn : tn;
		return !t && O(a, "iterate", l ? ct : st), s(Object.create(u), { next() {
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
function Ft(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function It(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ k(r), a = /* @__PURE__ */ k(n);
			e || (de(n, a) && O(i, "get", n), O(i, "get", a));
			let { has: o } = Nt(i), s = t ? Mt : e ? nn : tn;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && O(/* @__PURE__ */ k(t), "iterate", st), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ k(n), i = /* @__PURE__ */ k(t);
			return e || (de(t, i) && O(r, "has", t), O(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ k(a), s = t ? Mt : e ? nn : tn;
			return !e && O(o, "iterate", st), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: Ft("add"),
		set: Ft("set"),
		delete: Ft("delete"),
		clear: Ft("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ k(this), r = Nt(n), i = /* @__PURE__ */ k(e), a = !t && !/* @__PURE__ */ Qt(e) && !/* @__PURE__ */ Zt(e) ? i : e;
			return r.has.call(n, a) || de(e, a) && r.has.call(n, e) || de(i, a) && r.has.call(n, i) || (n.add(a), ut(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ Qt(n) || /* @__PURE__ */ Zt(n) || (n = /* @__PURE__ */ k(n));
			let r = /* @__PURE__ */ k(this), { has: i, get: a } = Nt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ k(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? de(n, s) && ut(r, "set", e, n, s) : ut(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ k(this), { has: n, get: r } = Nt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ k(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && ut(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ k(this), t = e.size !== 0, n = e.clear();
			return t && ut(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Pt(r, e, t);
	}), n;
}
function Lt(e, t) {
	let n = It(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var Rt = { get: /* @__PURE__ */ Lt(!1, !1) }, zt = { get: /* @__PURE__ */ Lt(!1, !0) }, Bt = { get: /* @__PURE__ */ Lt(!0, !1) }, Vt = /* @__PURE__ */ new WeakMap(), Ht = /* @__PURE__ */ new WeakMap(), Ut = /* @__PURE__ */ new WeakMap(), Wt = /* @__PURE__ */ new WeakMap();
function Gt(e) {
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
function Kt(e) {
	return /* @__PURE__ */ Zt(e) ? e : Yt(e, !1, kt, Rt, Vt);
}
// @__NO_SIDE_EFFECTS__
function qt(e) {
	return Yt(e, !1, jt, zt, Ht);
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
	return Yt(e, !0, At, Bt, Ut);
}
function Yt(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Gt(ee(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Xt(e) {
	return /* @__PURE__ */ Zt(e) ? /* @__PURE__ */ Xt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Zt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Qt(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function $t(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function k(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ k(t) : e;
}
function en(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && fe(e, "__v_skip", !0), e;
}
var tn = (e) => v(e) ? /* @__PURE__ */ Kt(e) : e, nn = (e) => v(e) ? /* @__PURE__ */ Jt(e) : e;
// @__NO_SIDE_EFFECTS__
function A(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function rn(e) {
	return an(e, !1);
}
function an(e, t) {
	return /* @__PURE__ */ A(e) ? e : new on(e, t);
}
var on = class {
	constructor(e, t) {
		this.dep = new it(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ k(e), this._value = t ? e : tn(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Qt(e) || /* @__PURE__ */ Zt(e);
		e = n ? e : /* @__PURE__ */ k(e), de(e, t) && (this._rawValue = e, this._value = n ? e : tn(e), this.dep.trigger());
	}
};
function j(e) {
	return /* @__PURE__ */ A(e) ? e.value : e;
}
var sn = {
	get: (e, t, n) => t === "__v_raw" ? e : j(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ A(i) && !/* @__PURE__ */ A(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function cn(e) {
	return /* @__PURE__ */ Xt(e) ? e : new Proxy(e, sn);
}
var ln = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new it(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = nt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && D !== this) return He(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Je(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function un(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new ln(r, i, n);
}
var dn = {}, fn = /* @__PURE__ */ new WeakMap(), pn = void 0;
function mn(e, t = !1, n = pn) {
	if (n) {
		let t = fn.get(n);
		t || fn.set(n, t = []), t.push(e);
	}
}
function hn(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f, onStop: p } = i, m = (e) => o ? e : /* @__PURE__ */ Qt(e) || o === !1 || o === 0 ? gn(e, 1) : gn(e), g, _, v, y, b = !1, x = !1;
	if (/* @__PURE__ */ A(e) ? (_ = () => e.value, b = /* @__PURE__ */ Qt(e)) : /* @__PURE__ */ Xt(e) ? (_ = () => m(e), b = !0) : d(e) ? (x = !0, b = e.some((e) => /* @__PURE__ */ Xt(e) || /* @__PURE__ */ Qt(e)), _ = () => e.map((e) => {
		if (/* @__PURE__ */ A(e)) return e.value;
		if (/* @__PURE__ */ Xt(e)) return m(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : _ = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (v) {
			$e();
			try {
				v();
			} finally {
				et();
			}
		}
		let t = pn;
		pn = g;
		try {
			return f ? f(e, 3, [y]) : e(y);
		} finally {
			pn = t;
		}
	} : r, n && o) {
		let e = _, t = o === !0 ? 1e400 : o;
		_ = () => gn(e(), x ? t + 1 : t);
	}
	let ee = Fe(), te = () => {
		g.stop(), ee && ee.active && c(ee.effects, g);
	}, ne = !1;
	if (s && n) {
		let e = n;
		n = (...t) => {
			ne = !0;
			try {
				return e(...t);
			} finally {
				te();
			}
		};
	}
	let re = x ? Array(e.length).fill(dn) : dn, ie = (e) => {
		if (!ne && g.flags & 1 && (g.dirty || e)) {
			if (n) {
				let t = g.run();
				if (e || o || b || (x ? t.some((e, t) => de(e, re[t])) : de(t, re))) {
					let e = pn;
					$e();
					try {
						v && v(), pn = g;
						let e = [
							t,
							re === dn ? void 0 : x && re[0] === dn ? [] : re,
							y
						];
						re = t, f ? f(n, 3, e) : n(...e);
					} finally {
						pn = e, et();
					}
				}
			} else g.run();
		}
	};
	return u && u(ie), g = new Re(_), g.scheduler = l ? () => l(ie, !1) : ie, y = (e) => mn(e, !1, g), v = g.onStop = () => {
		let e = fn.get(g);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			fn.delete(g);
		}
	}, p && (g.onStop = () => {
		v(), p();
	}), n ? a ? ie(!0) : re = g.run() : l ? l(ie.bind(null, !0), !0) : g.run(), te.pause = g.pause.bind(g), te.resume = g.resume.bind(g), te.stop = te, te;
}
function gn(e, t = 1e400, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ A(e)) gn(e.value, t, n);
	else if (d(e)) {
		if (/* @__PURE__ */ Xt(e) && !/* @__PURE__ */ Zt(e) && !/* @__PURE__ */ Qt(e)) {
			let r = /* @__PURE__ */ k(e);
			O(r, "iterate", lt);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				gn(/* @__PURE__ */ A(i) ? i : tn(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) gn(e[r], t, n);
	} else if (p(e) || f(e)) e.forEach((e) => {
		gn(e, t, n);
	});
	else if (te(e)) {
		for (let r in e) gn(e[r], t, n);
		let r = /* @__PURE__ */ k(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && gn(e[i], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function _n(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		yn(e, t, n);
	}
}
function vn(e, t, n, r) {
	if (h(e)) {
		let i = _n(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			yn(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(vn(e[a], t, n, r));
		return i;
	}
}
function yn(e, n, r, i = !0, a = !1) {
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
			$e(), _n(s, null, 10, [
				e,
				i,
				o
			]), et();
			return;
		}
	}
	bn(e, r, o, i, c);
}
function bn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var M = [], xn = -1, Sn = [], Cn = null, wn = 0, Tn = /* @__PURE__ */ Promise.resolve(), En = null;
function Dn(e) {
	let t = En || Tn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function On(e) {
	let t = xn + 1, n = M.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = M[r], a = In(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function kn(e) {
	if (!(e.flags & 1)) {
		let t = In(e), n = M[M.length - 1];
		!n || !(e.flags & 2) && t >= In(n) ? M.push(e) : M.splice(On(t), 0, e), e.flags |= 1, An();
	}
}
function An() {
	En ||= Tn.then(Ln);
}
function jn(e) {
	if (!d(e)) Cn && e.id === -1 ? Cn.splice(wn + 1, 0, e) : e.flags & 1 || (Sn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Sn.push(e[t]);
	An();
}
function Mn(e, t, n, r = xn + 1) {
	for (; r < M.length; r++) {
		let n = M[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			M.splice(r, 1), r = e ? r - 1 : xn, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function Nn(e, t, n = 0) {
	if (Sn.length) {
		let e = Sn, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Sn.length; i++) {
				let a = Sn[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Sn[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => In(e) - In(t));
		if (Sn.length = r, Cn) {
			for (let e = 0; e < i.length; e++) Cn.push(i[e]);
			return;
		}
		for (Cn = i, wn = 0; wn < Cn.length; wn++) {
			let e = Cn[wn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Cn = null, wn = 0;
	}
}
var Pn = !1;
function Fn(e, t) {
	if (Pn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Sn);
	e(), Pn = !0;
	try {
		Mn(void 0, t), Nn(void 0, n, t);
	} finally {
		Pn = !1;
	}
}
var In = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function Ln(e) {
	try {
		for (xn = 0; xn < M.length; xn++) {
			let e = M[xn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), _n(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; xn < M.length; xn++) {
			let e = M[xn];
			e && (e.flags &= -2);
		}
		xn = -1, M.length = 0, Nn(e), En = null, (M.length || Sn.length) && Ln(e);
	}
}
var N = null, Rn = null;
function zn(e) {
	let t = N;
	return N = e, Rn = e && e.type.__scopeId || null, t;
}
function P(e, t = N, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Yi(-1);
		let i = zn(t), a = Gi.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Gi.length; e > a; e--) qi();
			zn(i), r._d && Yi(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Bn(e, n) {
	if (N === null) return e;
	let r = Da(N), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (h(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && gn(o), i.push({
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
function Vn(e, t, n, r) {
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
		u && ($e(), vn(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), et());
	}
}
function Hn(e, t) {
	if (q) {
		let n = q.provides, r = q.parent && q.parent.provides;
		r === n && (n = q.provides = Object.create(r)), n[e] = t;
	}
}
function Un(e, t, n = !1) {
	let r = pa();
	if (r || Zr) {
		let i = Zr ? Zr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var Wn = /* @__PURE__ */ Symbol.for("v-scx"), Gn = () => Un(Wn);
function Kn(e, t, n) {
	return qn(e, t, n);
}
function qn(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (ya) {
		if (c === "sync") {
			let e = Gn();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = q, m;
	if (p && Fe() !== p.scope) {
		if (p.scope.active) {
			let e = p.scope.run(() => new Pe());
			e.run(() => Ie(() => Promise.resolve().then(() => {
				p = null, m && (m.i = null);
			}))), u.onStop = () => e.stop();
		} else p = null;
	}
	u.call = (e, t, n) => vn(e, p, t, n);
	let h = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, R(e, p && p.suspense);
	} : c !== "sync" && (h = !0, u.scheduler = (e, t) => {
		t ? e() : kn(e);
	}), u.augmentJob = (e) => {
		m = e, n && (e.flags |= 4), h && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let g = hn(e, n, u);
	return ya && (f ? f.push(g) : d && g()), g;
}
function Jn(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? Yn(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = ga(this), s = qn(i, a.bind(r), n);
	return o(), s;
}
function Yn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Xn = /* @__PURE__ */ Symbol("_vte"), Zn = (e) => e.__isTeleport, Qn = /* @__PURE__ */ Symbol("_leaveCb");
function $n(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Ui) {
			t = n;
			break;
		}
	}
	return t;
}
function er(e) {
	if (!lr(e)) return Zn(e.type) && e.children ? $n(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function tr(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		tr(Zn(n.type) && er(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && tr(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === z && d(e.children)) {
		let n = ii(e.children, !1);
		n && tr(n, t);
	}
}
function nr(e) {
	if (e.component) return nr(e.component.subTree);
	if (e.type === z) {
		let t = d(e.children) && ii(e.children, !1);
		return t ? nr(t) : void 0;
	}
	if (e.type !== Ui) return e;
}
// @__NO_SIDE_EFFECTS__
function F(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function rr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function ir(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var ar = /* @__PURE__ */ new WeakMap();
function or(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => or(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (cr(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && or(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? Da(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ k(v), b = v === t ? i : (e) => !ir(_, e) && u(y, e), x = (e, t) => !(t && ir(_, t));
	if (m != null && m !== p) {
		if (sr(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ A(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) _n(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ A(p);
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
					i(), ar.delete(e);
				};
				t.id = -1, ar.set(e, t), R(t, r);
			} else sr(e), i();
		}
	}
}
function sr(e) {
	let t = ar.get(e);
	t && (t.flags |= 8, ar.delete(e));
}
he().requestIdleCallback, he().cancelIdleCallback;
var cr = (e) => !!e.type.__asyncLoader, lr = (e) => e.type.__isKeepAlive;
function ur(e, t) {
	fr(e, "a", t);
}
function dr(e, t) {
	fr(e, "da", t);
}
function fr(e, t, n = q) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (mr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) lr(e.parent.vnode) && pr(r, t, n, e), e = e.parent;
	}
}
function pr(e, t, n, r) {
	let i = mr(t, e, r, !0), a = mr("um", () => c(r[t], i), n);
	a.flags = 16;
}
function mr(e, t, n = q, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			$e();
			let i = ga(n), a = vn(t, n, e, r);
			return i(), et(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var hr = (e) => (t, n = q) => {
	ya && e !== "sp" || mr(e, (...e) => t(...e), n);
}, gr = hr("bm"), _r = hr("m"), vr = hr("bu"), yr = hr("u"), br = hr("bum"), xr = hr("um"), Sr = hr("sp"), Cr = hr("rtg"), wr = hr("rtc");
function Tr(e, t = q) {
	mr("ec", e, t);
}
var Er = /* @__PURE__ */ Symbol.for("v-ndc");
function I(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ Xt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Qt(e), s = /* @__PURE__ */ Zt(e), e = ft(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? nn(tn(e[n])) : tn(e[n]) : e[n], n, void 0, a && a[n]);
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
function Dr(e, t, n, r, i, a) {
	if (n ??= {}, N.ce || N.parent && cr(N.parent) && N.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), B(), H(z, null, [W("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = Gi.length;
	B();
	let l;
	try {
		let i = o && Or(o(n)), s = n.key || a || i && i.key;
		l = H(z, { key: (s && !_(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = Gi.length; e > c; e--) qi();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function Or(e) {
	return e.some((e) => !Zi(e) || !(e.type === Ui || e.type === z && !Or(e.children))) ? e : null;
}
var kr = (e) => e ? va(e) ? Da(e) : kr(e.parent) : null, Ar = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => kr(e.parent),
	$root: (e) => kr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => zr(e),
	$forceUpdate: (e) => e.f ||= () => {
		kn(e.update);
	},
	$nextTick: (e) => e.n ||= Dn.bind(e.proxy),
	$watch: (e) => Jn.bind(e)
}), jr = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), Mr = {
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
			else if (jr(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else Pr && (s[n] = 0);
		}
		let d = Ar[n], f, p;
		if (d) return n === "$attrs" && O(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return jr(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || jr(n, c) || u(o, c) || u(i, c) || u(Ar, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Nr(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Pr = !0;
function Fr(e) {
	let t = zr(e), n = e.proxy, i = e.ctx;
	Pr = !1, t.beforeCreate && Lr(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: ee, destroyed: te, unmounted: ne, render: re, renderTracked: ie, renderTriggered: ae, errorCaptured: oe, serverPrefetch: S, expose: se, inheritAttrs: ce, components: le, directives: ue, filters: de } = t;
	if (u && Ir(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ Kt(t));
	}
	if (Pr = !0, o) for (let e in o) {
		let t = o[e], a = J({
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
	if (c) for (let e in c) Rr(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			Hn(t, e[t]);
		});
	}
	f && Lr(f, e, "c");
	function C(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (C(gr, p), C(_r, m), C(vr, g), C(yr, _), C(ur, y), C(dr, b), C(Tr, oe), C(wr, ie), C(Cr, ae), C(br, ee), C(xr, ne), C(Sr, S), d(se)) {
		if (se.length) {
			let t = e.exposed ||= {};
			se.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	re && e.render === r && (e.render = re), ce != null && (e.inheritAttrs = ce), le && (e.components = le), ue && (e.directives = ue), S && rr(e);
}
function Ir(e, t, n = r) {
	d(e) && (e = Wr(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? Un(r.from || n, r.default, !0) : Un(r.from || n) : Un(r), /* @__PURE__ */ A(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Lr(e, t, n) {
	vn(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Rr(e, t, n, r) {
	let i = r.includes(".") ? Yn(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && Kn(i, n);
	} else if (h(e)) Kn(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => Rr(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && Kn(i, r, e);
		}
	}
}
function zr(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Br(c, e, o, !0)), Br(c, t, o)), v(t) && a.set(t, c), c;
}
function Br(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Br(e, a, n, !0), i && i.forEach((t) => Br(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Vr[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Vr = {
	data: Hr,
	props: Kr,
	emits: Kr,
	methods: Gr,
	computed: Gr,
	beforeCreate: L,
	created: L,
	beforeMount: L,
	mounted: L,
	beforeUpdate: L,
	updated: L,
	beforeDestroy: L,
	beforeUnmount: L,
	destroyed: L,
	unmounted: L,
	activated: L,
	deactivated: L,
	errorCaptured: L,
	serverPrefetch: L,
	components: Gr,
	directives: Gr,
	watch: qr,
	provide: Hr,
	inject: Ur
};
function Hr(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function Ur(e, t) {
	return Gr(Wr(e), Wr(t));
}
function Wr(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function L(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Gr(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Kr(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), Nr(e), Nr(t ?? {})) : t;
}
function qr(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = L(e[r], t[r]);
	return n;
}
function Jr() {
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
var Yr = 0;
function Xr(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = Jr(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: Yr++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: ka,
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
					let u = l._ceVNode || W(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, Da(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (vn(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Zr;
				Zr = l;
				try {
					return e();
				} finally {
					Zr = t;
				}
			}
		};
		return l;
	};
}
var Zr = null, Qr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${S(t)}Modifiers`] || e[`${ce(t)}Modifiers`];
function $r(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Qr(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(pe)));
	let c, l = i[c = ue(n)] || i[c = ue(S(n))];
	!l && o && (l = i[c = ue(ce(n))]), l && vn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, vn(u, e, 6, a);
	}
}
var ei = /* @__PURE__ */ new WeakMap();
function ti(e, t, n = !1) {
	let r = n ? ei : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = ti(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function ni(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, ce(t)) || u(e, t));
}
function ri(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = zn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = ia(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = ia(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : ai(c);
		}
	} catch (t) {
		Gi.length = 0, yn(t, e, 1), v = W(Ui);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = oi(y, a)), b = ra(b, y, !1, !0));
	}
	return n.dirs && (b = ra(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && tr(Zn(b.type) && er(b) || b, n.transition), v = b, zn(_), v;
}
function ii(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Zi(r)) {
			if (r.type !== Ui || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var ai = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, oi = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function si(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? ci(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (li(o, r, n) && !ni(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || ci(r, o, l) : !!o;
	return !1;
}
function ci(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || li(t, e, a) && !ni(n, a)) return !0;
	}
	return !1;
}
function li(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !Oe(r, i) : r !== i;
}
function ui({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var di = {}, fi = () => Object.create(di), pi = (e) => Object.getPrototypeOf(e) === di;
function mi(e, t, n, r = !1) {
	let i = {}, a = fi();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), gi(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ qt(i) : e.type.props ? i : a, e.attrs = a;
}
function hi(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ k(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (ni(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = S(o);
						i[t] = _i(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		gi(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = ce(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = _i(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && ut(e.attrs, "set", "");
}
function gi(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (re(t)) continue;
		let l = n[t], d;
		a && u(a, d = S(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : ni(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ k(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = _i(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function _i(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = ga(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === ce(n)) && (r = !0));
	}
	return r;
}
var vi = /* @__PURE__ */ new WeakMap();
function yi(e, r, i = !1) {
	let a = i ? vi : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = yi(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = S(c[e]);
		bi(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = S(e);
		if (bi(t)) {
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
function bi(e) {
	return e[0] !== "$" && !re(e);
}
var xi = (e) => e === "_" || e === "_ctx" || e === "$stable", Si = (e) => d(e) ? e.map(ia) : [ia(e)], Ci = (e, t, n) => {
	if (t._n) return t;
	let r = P((...e) => Si(t(...e)), n);
	return r._c = !1, r;
}, wi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (xi(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = Ci(n, i, r);
		else if (i != null) {
			let e = Si(i);
			t[n] = () => e;
		}
	}
}, Ti = (e, t) => {
	let n = Si(t);
	e.slots.default = () => n;
}, Ei = (e, t, n) => {
	for (let r in t) (n || !xi(r)) && (e[r] = t[r]);
}, Di = (e, t, n) => {
	let r = e.slots = fi();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Ei(r, t, n), n && fe(r, "_", e, !0)) : wi(t, r);
	} else t && Ti(e, t);
}, Oi = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : Ei(a, n, r) : (o = !n.$stable, wi(n, a)), s = n;
	} else n && (Ti(e, n), s = { default: 1 });
	if (o) for (let e in a) !xi(e) && s[e] == null && delete a[e];
}, R = Vi;
function ki(e) {
	return Ai(e);
}
function Ai(e, i) {
	let a = he();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Qi(e, t) && (i = we(e), ye(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case Hi:
				y(e, t, r, i);
				break;
			case Ui:
				b(e, t, r, i);
				break;
			case Wi:
				e ?? x(t, r, i, s);
				break;
			case z:
				le(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? ne(e, t, r, i, a, o, s, c, l) : f & 6 ? ue(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, Ee);
		}
		d != null && a ? or(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && or(e.ref, null, o, e, !0);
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
	}, te = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ne = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ie(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), S(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ie = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && oe(e.children, d, null, r, i, ji(e, a), s, u), _ && Vn(e, null, r, "created"), ae(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !re(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && ca(f, r, e);
		}
		_ && Vn(e, null, r, "beforeMount");
		let v = Ni(i, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[Bi] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && R(() => {
			try {
				f && ca(f, r, e), v && g.enter(d), _ && Vn(e, null, r, "mounted");
			} finally {}
		}, i);
	}, ae = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || zi(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				ae(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, oe = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? aa(e[l]) : ia(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, S = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && Mi(r, !1), (g = h.onVnodeBeforeUpdate) && ca(g, r, n, e), f && Vn(n, e, r, "beforeUpdate"), r && Mi(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? se(e.dynamicChildren, d, l, r, i, ji(n, a), o) : s || w(e, n, l, null, r, i, ji(n, a), o, !1), u > 0) {
			if (u & 16) ce(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && ce(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && R(() => {
			g && ca(g, r, n, e), f && Vn(n, e, r, "updated");
		}, i);
	}, se = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Ri(c), d = u && (c.type === z || !Qi(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, ce = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !re(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (re(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, le = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), oe(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (se(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Pi(e, t, !0)) : w(e, t, n, f, i, a, s, c, l);
	}, ue = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : de(t, n, r, i, a, o, c) : fe(e, t, c);
	}, de = (e, t, n, r, i, a, o) => {
		let s = e.component = fa(e, r, i);
		if (lr(e) && (s.ctx.renderer = Ee), ba(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, pe, o, a), !e.el) {
				let r = s.subTree = W(Ui);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else pe(s, e, t, n, i, a, o);
	}, fe = (e, t, n) => {
		let r = t.component = e.component;
		if (si(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, me(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, pe = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Ii(e);
					if (n) {
						t && (t.el = c.el, me(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? R(t, i) : l());
							};
							t.flags = 48, R(t, i);
						});
						return;
					}
				}
				let u = t, d;
				Mi(e, !1), t ? (t.el = c.el, me(e, t, o)) : t = c, n && C(n), (d = t.props && t.props.onVnodeBeforeUpdate) && ca(d, s, t, c), Mi(e, !0);
				let f = ri(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || Ri(p)), we(p), e, i, a), t.el = f.el, u === null && ui(e, f.el), r && R(r, i), (d = t.props && t.props.onVnodeUpdated) && R(() => ca(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = cr(t);
				if (Mi(e, !1), l && C(l), !m && (o = c && c.onVnodeBeforeMount) && ca(o, d, t), Mi(e, !0), s && Oe) {
					let t = () => {
						e.subTree = ri(e), Oe(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = ri(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && R(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					R(() => ca(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && cr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && R(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Re(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => kn(u), Mi(e, !0), l();
	}, me = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, hi(e, t.props, r, n), Oi(e, t.children, n), $e(), Mn(e), et();
	}, w = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				_e(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				ge(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && Ce(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? _e(l, d, n, r, i, a, o, s, c) : Ce(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && oe(d, n, r, i, a, o, s, c));
	}, ge = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? aa(t[p]) : ia(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? Ce(e, a, o, !0, !1, f) : oe(t, r, i, a, o, s, c, l, f);
	}, _e = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? aa(t[u]) : ia(t[u]);
			if (Qi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? aa(t[p]) : ia(t[p]);
			if (Qi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? aa(t[u]) : ia(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) ye(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? aa(t[u]) : ia(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, ee = 0, te = Array(b);
			for (u = 0; u < b; u++) te[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					ye(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (te[_ - h] === 0 && Qi(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? ye(n, a, o, !0) : (te[i - h] = u + 1, i >= ee ? ee = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let ne = x ? Fi(te) : n;
			for (_ = ne.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Ri(f) : i;
				te[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== ne[_] ? ve(n, r, p, 2) : _--);
			}
		}
	}, ve = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ve(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, Ee);
		else if (c === z) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) ve(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === Wi) ee(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[Qn] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), R(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[Qn];
					a._isLeaving && a[Qn](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, ye = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && ($e(), or(s, null, n, e, !0), et()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !cr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && ca(_, t, e), u & 6) Se(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Vn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, Ee, r) : l && !l.hasOnce && (a !== z || d > 0 && d & 64) ? Ce(l, t, n, !1, !0) : (a === z && d & 384 || !i && u & 16) && Ce(c, t, n), r && be(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && R(() => {
			_ && ca(_, t, e), h && Vn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, be = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === z;
		if (a && !i) {
			xe(n, r);
			return;
		}
		if (t === Wi) {
			te(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? nr(e) : e, c = () => {
			a ? m(n) && xe(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, xe = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, Se = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Li(c), Li(l), r && C(r), i.stop(), a ? (a.flags |= 8, ye(o, e, t, n)) : o && (o.transition = e.vnode.transition, ye(o, e, t, n)), s && R(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, R(u, t);
	}, Ce = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) ye(e[o], t, n, r, i);
	}, we = (e) => {
		if (e.shapeFlag & 6) return we(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Xn];
		return n ? h(n) : t;
	}, Te = (e, t, n) => {
		Fn(() => {
			e == null ? t._vnode && ye(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : da());
	}, Ee = {
		p: v,
		um: ye,
		m: ve,
		r: be,
		mt: de,
		mc: oe,
		pc: w,
		pbc: se,
		n: we,
		o: e
	}, De, Oe;
	return i && ([De, Oe] = i(Ee)), {
		render: Te,
		hydrate: De,
		createApp: Xr(Te, De)
	};
}
function ji({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Mi({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ni(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Pi(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = aa(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Pi(t, a)), a.type === Hi && (a.patchFlag === -1 && (a = i[e] = aa(a)), a.el = t.el), a.type === Ui && !a.el && (a.el = t.el);
	}
}
function Fi(e) {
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
function Ii(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Ii(t);
}
function Li(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Ri(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return Ri(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? Ri(n.activeBranch) : null;
}
var zi = (e) => e.__isSuspense, Bi = /* @__PURE__ */ Symbol("_deferredEnter");
function Vi(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : jn(e);
}
var z = /* @__PURE__ */ Symbol.for("v-fgt"), Hi = /* @__PURE__ */ Symbol.for("v-txt"), Ui = /* @__PURE__ */ Symbol.for("v-cmt"), Wi = /* @__PURE__ */ Symbol.for("v-stc"), Gi = [], Ki = null;
function B(e = !1) {
	Gi.push(Ki = e ? null : []);
}
function qi() {
	Gi.pop(), Ki = Gi[Gi.length - 1] || null;
}
var Ji = 1;
function Yi(e, t = !1) {
	Ji += e, e < 0 && Ki && t && (Ki.hasOnce = !0);
}
function Xi(e) {
	return e.dynamicChildren = Ji > 0 ? Ki || n : null, qi(), Ji > 0 && Ki && Ki.push(e), e;
}
function V(e, t, n, r, i, a) {
	return Xi(U(e, t, n, r, i, a, !0));
}
function H(e, t, n, r, i) {
	return Xi(W(e, t, n, r, i, !0));
}
function Zi(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Qi(e, t) {
	return e.type === t.type && e.key === t.key;
}
var $i = ({ key: e }) => e ?? null, ea = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ A(e) || h(e) ? {
	i: N,
	r: e,
	k: t,
	f: !!n
} : e);
function U(e, t = null, n = null, r = 0, i = null, a = e === z ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && $i(t),
		ref: t && ea(t),
		scopeId: Rn,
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
		ctx: N
	};
	return s ? (oa(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), Ji > 0 && !o && Ki && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && Ki.push(c), c;
}
var W = ta;
function ta(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Er || (e = Ui), Zi(e)) {
		let r = ra(e, t, !0);
		return n && oa(r, n), Ji > 0 && !a && Ki && (r.shapeFlag & 6 ? Ki[Ki.indexOf(e)] = r : Ki.push(r)), r.patchFlag = -2, r;
	}
	if (Oa(e) && (e = e.__vccOpts), t) {
		t = na(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = be(e)), v(n) && (/* @__PURE__ */ $t(n) && !d(n) && (n = s({}, n)), t.style = w(n));
	}
	let o = g(e) ? 1 : zi(e) ? 128 : Zn(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return U(e, t, n, r, i, o, a, !0);
}
function na(e) {
	return e ? /* @__PURE__ */ $t(e) ? s({}, e) : pi(e) ? s({}, e[wa] || e) : e : null;
}
function ra(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? sa(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && $i(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(ea(t)) : [a, ea(t)] : ea(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== z ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && ra(e.ssContent),
		ssFallback: e.ssFallback && ra(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && tr(u, c.clone(u)), u;
}
function G(e = " ", t = 0) {
	return W(Hi, null, e, t);
}
function K(e = "", t = !1) {
	return t ? (B(), H(Ui, null, e)) : W(Ui, null, e);
}
function ia(e) {
	return e == null || typeof e == "boolean" ? W(Ui) : d(e) ? W(z, null, e.slice()) : Zi(e) ? aa(e) : W(Hi, null, String(e));
}
function aa(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : ra(e);
}
function oa(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), oa(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !pi(t) ? t._ctx = N : r === 3 && N && (N.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			oa(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: N
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [G(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function sa(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = be([t.class, r.class]));
		else if (e === "style") t.style = w([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function ca(e, t, n, r = null) {
	vn(e, t, 7, [n, r]);
}
var la = /* @__PURE__ */ Jr(), ua = 0;
function da() {
	return ua;
}
function fa(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || la, o = {
		uid: ua++,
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
		scope: new Pe(!0),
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
		propsOptions: yi(i, a),
		emitsOptions: ti(i, a),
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
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = $r.bind(null, o), e.ce && e.ce(o), o;
}
var q = null, pa = () => q || N, ma, ha;
{
	let e = he(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	ma = t("__VUE_INSTANCE_SETTERS__", (e) => q = e), ha = t("__VUE_SSR_SETTERS__", (e) => ya = e);
}
var ga = (e) => {
	let t = q;
	return ma(e), e.scope.on(), () => {
		e.scope.off(), ma(t);
	};
}, _a = () => {
	q && q.scope.off(), ma(null);
};
function va(e) {
	return e.vnode.shapeFlag & 4;
}
var ya = !1;
function ba(e, t = !1, n = !1) {
	t && ha(t);
	let { props: r, children: i } = e.vnode, a = va(e);
	mi(e, r, a, t), Di(e, i, n || t);
	let o = a ? xa(e, t) : void 0;
	return t && ha(!1), o;
}
function xa(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Mr);
	let { setup: r } = n;
	if (r) {
		$e();
		let n = e.setupContext = r.length > 1 ? Ea(e) : null, i = ga(e), a = _n(r, e, 0, [e.props, n]), o = y(a);
		if (et(), i(), (o || e.sp) && !cr(e) && rr(e), o) {
			if (a.then(_a, _a), t) return a.then((n) => {
				ha(!0);
				try {
					Sa(e, n, t);
				} finally {
					ha(!1);
				}
			}).catch((t) => {
				yn(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else Sa(e, a, t);
	} else Ca(e, t);
}
function Sa(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = cn(t)), Ca(e, n);
}
function Ca(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = ga(e);
		$e();
		try {
			Fr(e);
		} finally {
			et(), t();
		}
	}
}
var wa = /* @__PURE__ */ Symbol(), Ta = { get(e, t) {
	return O(e, "get", ""), t === wa ? e : e[t];
} };
function Ea(e) {
	return {
		attrs: new Proxy(e.attrs, Ta),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Da(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(cn(en(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Ar) return Ar[n](e);
		},
		has(e, t) {
			return t in e || t in Ar;
		}
	}) : e.proxy;
}
function Oa(e) {
	return h(e) && "__vccOpts" in e;
}
var J = (e, t) => /* @__PURE__ */ un(e, t, ya), ka = "3.5.47", Aa = void 0, ja = typeof window < "u" && window.trustedTypes;
if (ja) try {
	Aa = /* @__PURE__ */ ja.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Ma = Aa ? (e) => Aa.createHTML(e) : (e) => e, Na = "http://www.w3.org/2000/svg", Pa = "http://www.w3.org/1998/Math/MathML", Fa = typeof document < "u" ? document : null, Ia = Fa && /* @__PURE__ */ Fa.createElement("template"), La = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? Fa.createElementNS(Na, e) : t === "mathml" ? Fa.createElementNS(Pa, e) : n ? Fa.createElement(e, { is: n }) : Fa.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => Fa.createTextNode(e),
	createComment: (e) => Fa.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => Fa.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Ia.innerHTML = Ma(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Ia.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Ra = /* @__PURE__ */ Symbol("_vtc");
function za(e, t, n) {
	let r = e[Ra];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Ba = /* @__PURE__ */ Symbol("_vod"), Va = /* @__PURE__ */ Symbol("_vsh"), Ha = /* @__PURE__ */ Symbol(""), Ua = /(?:^|;)\s*display\s*:/;
function Wa(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Ka(r, t, "");
			}
			else for (let e in t) n[e] ?? Ka(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Ka(r, i, "") : Xa(e, i, !g(t) && t ? t[i] : void 0, o) || Ka(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Ha];
			e && (n += ";" + e), r.cssText = n, a = Ua.test(n);
		}
	} else t && e.removeAttribute("style");
	Ba in e && (i && t === n || (e[Ba] = a ? r.display : ""), e[Va] && (r.display = "none"));
}
var Ga = /\s*!important$/;
function Ka(e, t, n) {
	if (d(n)) n.forEach((n) => Ka(e, t, n));
	else if (n ??= "", t.startsWith("--")) Ga.test(n) ? e.setProperty(t, n.replace(Ga, ""), "important") : e.setProperty(t, n);
	else {
		let r = Ya(e, t);
		Ga.test(n) ? e.setProperty(ce(r), n.replace(Ga, ""), "important") : e[r] = n;
	}
}
var qa = [
	"Webkit",
	"Moz",
	"ms"
], Ja = {};
function Ya(e, t) {
	let n = Ja[t];
	if (n) return n;
	let r = S(t);
	if (r !== "filter" && r in e) return Ja[t] = r;
	r = le(r);
	for (let n = 0; n < qa.length; n++) {
		let i = qa[n] + r;
		if (i in e) return Ja[t] = i;
	}
	return t;
}
function Xa(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var Za = "http://www.w3.org/1999/xlink";
function Qa(e, t, n, r, i, a = Se(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Za, t.slice(6, t.length)) : e.setAttributeNS(Za, t, n) : n == null || a && !Ce(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function $a(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Ma(n) : n);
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
		r === "boolean" ? n = Ce(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function eo(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function to(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var no = /* @__PURE__ */ Symbol("_vei");
function ro(e, t, n, r, i = null) {
	let a = e[no] || (e[no] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = oo(t);
		r ? eo(e, n, a[t] = uo(r, i), s) : o && (to(e, n, o, s), a[t] = void 0);
	}
}
var io = /(Once|Passive|Capture)$/, ao = /^on:?(?:Once|Passive|Capture)$/;
function oo(e) {
	let t, n;
	for (; (n = e.match(io)) && !ao.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : ce(e.slice(2)), t];
}
var so = 0, co = /* @__PURE__ */ Promise.resolve(), lo = () => so ||= (co.then(() => so = 0), Date.now());
function uo(e, t) {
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
				e && vn(e, t, 5, a);
			}
		} else vn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = lo(), n;
}
var fo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, po = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? za(e, r, c) : t === "style" ? Wa(e, n, r) : a(t) ? o(t) || ro(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : mo(e, t, r, c)) ? ($a(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Qa(e, t, r, c, s, t !== "value")) : e._isVueCE && (ho(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? $a(e, S(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Qa(e, t, r, c));
};
function mo(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && fo(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return fo(t) && g(n) ? !1 : t in e;
}
function ho(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = S(t);
	return Array.isArray(n) ? n.some((e) => S(e) === r) : Object.keys(n).some((e) => S(e) === r);
}
var go = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => C(t, e) : t;
}, _o = /* @__PURE__ */ Symbol("_assign"), vo = {
	deep: !0,
	created(e, t, n) {
		e[_o] = go(n), eo(e, "change", () => {
			let t = e._modelValue, n = bo(e), r = e.checked, i = e[_o];
			if (d(t)) {
				let e = ke(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(xo(e, r));
		});
	},
	mounted: yo,
	beforeUpdate(e, t, n) {
		e[_o] = go(n), yo(e, t, n);
	}
};
function yo(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = ke(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Oe(t, xo(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
function bo(e) {
	return "_value" in e ? e._value : e.value;
}
function xo(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var So = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Co = {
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
	exact: (e, t) => So.some((n) => e[`${n}Key`] && !t.includes(n))
}, wo = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Co[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, To = /* @__PURE__ */ s({ patchProp: po }, La), Eo;
function Do() {
	return Eo ||= ki(To);
}
var Oo = ((...e) => {
	let t = Do().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Ao(e);
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, ko(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function ko(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Ao(e) {
	return g(e) ? document.querySelector(e) : e;
}
// src/format.ts
var jo = "en-US";
function Mo(e) {
	jo = e;
}
function Y(e, t) {
	return e.toLocaleString(jo, {
		minimumFractionDigits: t,
		maximumFractionDigits: t
	});
}
function No(e, t) {
	return e.toLocaleString(jo, { maximumFractionDigits: t });
}
var X = (e) => Y(e, 0), Z = (e, t = 1) => `${Y(e * 100, t)}%`, Po = (e) => Y(e, Math.abs(e) >= 100 ? 0 : Math.abs(e) >= 10 ? 1 : 2), Fo = (e) => e > 0 ? Y(e, 1) : "–";
function Io(e) {
	return e >= 1e6 ? `${No(e / 1e6, 1)}M` : e >= 1e3 ? `${No(e / 1e3, 1)}k` : X(e);
}
function Lo(e, t = 0) {
	let n = 10 ** t, r = t > 0 ? Math.round(e * n) : Math.trunc(e), i = r % (60 * n), a = t > 0 ? 3 + t : 2;
	return `${(r - i) / (60 * n)}:${(i / n).toFixed(t).padStart(a, "0")}`;
}
// src/abilities.ts
var Ro = {
	hits: "Hits",
	averageHit: "Avg hit",
	averageHitTip: "Damage per hit, crits included",
	rate: "DPS",
	kind: "damage",
	critTip: "The hits' mean chance to crit (steadier than the crits rolled)"
}, zo = {
	hits: "Heals",
	averageHit: "Avg heal",
	averageHitTip: "Healing per heal or absorb, crits included",
	rate: "HPS",
	kind: "healing",
	critTip: "The share of the heals that were critical hits"
}, Bo = (e, t) => e.reduce((e, n) => e + t(n), 0), Vo = (e, t) => e.reduce((e, n) => Math.max(e, t(n)), 0), Ho = (e, t) => [...e].sort((e, n) => t(n) - t(e));
function Uo(e) {
	return Ho(e.filter((e) => e.group === void 0).map((t) => {
		let n = e.filter((e) => e.group === t.name);
		if (n.length === 0) return {
			row: t,
			parts: []
		};
		let r = Ho([...n, t].filter((e) => e.damage > 0), (e) => e.damage), i = Bo(r, (e) => e.damage), a = Bo(r, (e) => e.hits);
		return {
			row: {
				name: t.name,
				damage: i,
				dps: Bo(r, (e) => e.dps),
				casts: t.casts,
				hits: a,
				critChance: a > 0 ? Bo(r, (e) => e.critChance * e.hits) / a : 0,
				averageHit: a > 0 ? i / a : 0,
				id: t.id === 0 ? r[0]?.id ?? 0 : t.id
			},
			parts: r
		};
	}), (e) => e.row.damage);
}
function Wo(e, t, n) {
	return Ho(e.map((e) => {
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
function Go(e, t, n) {
	let r = (e) => t ? e.heroOverheal : e.overheal, i = (e) => t ? e.heroAmount + e.heroOverheal + e.heroAbsorbed : e.amount + e.overheal + e.absorbed;
	return {
		byName: new Map(e.filter((e) => i(e) > 0).map((e) => [e.name, r(e) / i(e)])),
		all: n
	};
}
// src/AmountCell.vue?vue&type=script&setup=true&lang.ts
var Ko = { class: "amount-cell" }, qo = { class: "amount" }, Jo = { class: "pct" }, Yo = { class: "bar" }, Xo = { class: "value" }, Zo = /* @__PURE__ */ F({
	__name: "AmountCell",
	props: {
		amount: {},
		total: {},
		most: {}
	},
	setup(e) {
		let t = (e, t) => t > 0 ? e / t : 0;
		return (n, r) => (B(), V("td", Ko, [U("span", qo, [
			U("span", Jo, T(j(Z)(t(e.amount, e.total))), 1),
			U("span", Yo, [U("b", { style: w({ width: `${t(e.amount, e.most) * 100}%` }) }, null, 4)]),
			U("span", Xo, T(j(X)(e.amount)), 1)
		])]));
	}
}), Qo = /* @__PURE__ */ F({
	__name: "AbilityCells",
	props: {
		ability: {},
		total: {},
		most: {}
	},
	setup(e) {
		return (t, n) => (B(), V(z, null, [
			W(Zo, {
				amount: e.ability.damage,
				total: e.total,
				most: e.most
			}, null, 8, [
				"amount",
				"total",
				"most"
			]),
			U("td", null, T(e.ability.casts > 0 ? j(Y)(e.ability.casts, 1) : "–"), 1),
			U("td", null, T(e.ability.casts > 0 ? j(X)(e.ability.damage / e.ability.casts) : "–"), 1),
			U("td", null, T(j(Y)(e.ability.hits, 1)), 1),
			U("td", null, T(j(X)(e.ability.averageHit)), 1),
			U("td", null, T(j(Z)(e.ability.critChance)), 1),
			U("td", null, T(j(X)(e.ability.dps)), 1)
		], 64));
	}
}), $o = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, es = {}, ts = {
	class: "icon chevron",
	viewBox: "0 0 16 16",
	"aria-hidden": "true"
};
function ns(e, t) {
	return B(), V("svg", ts, [...t[0] ||= [U("path", {
		d: "M6 3.5 10.5 8 6 12.5",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "1.75",
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	}, null, -1)]]);
}
var rs = /*#__PURE__*/ $o(es, [["render", ns]]), is = Symbol("icons"), as = Symbol("outline"), os = Symbol("prefix");
function ss(e) {
	let t = Un(e);
	if (t === void 0) throw Error(`No ${e.description} above this component.`);
	return t;
}
// src/GameIcon.vue?vue&type=script&setup=true&lang.ts
var cs = [
	"src",
	"width",
	"height"
], ls = /* @__PURE__ */ F({
	__name: "GameIcon",
	props: {
		id: { default: 0 },
		name: {},
		size: { default: 22 }
	},
	setup(e) {
		let t = e, n = ss(is), r = J(() => n.ids[t.id] ?? n.names[t.name]);
		return (t, n) => r.value ? (B(), V("img", {
			key: 0,
			class: "icon",
			src: r.value,
			alt: "",
			width: e.size,
			height: e.size,
			loading: "lazy"
		}, null, 8, cs)) : (B(), V("span", {
			key: 1,
			class: "icon empty",
			style: w({
				width: `${e.size}px`,
				height: `${e.size}px`
			})
		}, null, 4));
	}
}), us = {
	key: 0,
	class: "card-tools"
}, ds = { class: "table-wrap" }, fs = { class: "report-table" }, ps = ["data-tooltip"], ms = ["data-tooltip"], hs = ["data-tooltip"], gs = {
	key: 0,
	"data-tooltip": "Healing past full health, as a share of the raw healing: heals, overhealing and the damage absorbs took"
}, _s = { class: "name" }, vs = [
	"aria-expanded",
	"data-tooltip",
	"onClick"
], ys = {
	key: 0,
	class: "chevron-space"
}, bs = { key: 0 }, xs = { class: "name" }, Ss = { key: 0 }, Cs = { class: "total" }, ws = { class: "amount-cell" }, Ts = { class: "amount" }, Es = { class: "value" }, Ds = { key: 0 }, Os = /* @__PURE__ */ F({
	__name: "AbilityTable",
	props: {
		groups: {},
		rate: {},
		columns: {},
		overheal: {}
	},
	setup(e) {
		let t = e, n = J(() => Bo(t.groups, (e) => e.row.damage)), r = J(() => Vo(t.groups, (e) => e.row.damage)), i = J(() => t.groups.filter((e) => e.parts.length > 0).map((e) => e.row.name)), a = /* @__PURE__ */ rn(/* @__PURE__ */ new Set()), o = J(() => i.value.every((e) => a.value.has(e)));
		function s(e) {
			a.value.delete(e) || a.value.add(e);
		}
		function c() {
			a.value = new Set(o.value ? [] : i.value);
		}
		function l(e) {
			let n = t.overheal?.byName.get(e);
			return n === void 0 ? "–" : Z(n);
		}
		return (t, u) => (B(), V(z, null, [i.value.length > 0 ? (B(), V("div", us, [U("button", {
			type: "button",
			class: "link-button",
			"data-tooltip": "Every ability's sources under other names",
			onClick: c
		}, T(o.value ? "Collapse all" : "Expand all"), 1)])) : K("", !0), U("div", ds, [U("table", fs, [U("thead", null, [U("tr", null, [
			u[0] ||= U("th", null, "Ability", -1),
			u[1] ||= U("th", { class: "amount-cell" }, "Amount", -1),
			u[2] ||= U("th", null, "Casts", -1),
			U("th", { "data-tooltip": `The ${e.columns.kind} per cast` }, "Avg cast", 8, ps),
			U("th", null, T(e.columns.hits), 1),
			U("th", { "data-tooltip": e.columns.averageHitTip }, T(e.columns.averageHit), 9, ms),
			U("th", { "data-tooltip": e.columns.critTip }, "Crit %", 8, hs),
			U("th", null, T(e.columns.rate), 1),
			e.overheal ? (B(), V("th", gs, "Overheal %")) : K("", !0)
		])]), U("tbody", null, [(B(!0), V(z, null, I(e.groups, (t) => (B(), V(z, { key: t.row.name }, [U("tr", { class: be({ group: t.parts.length > 0 }) }, [
			U("td", _s, [t.parts.length > 0 ? (B(), V("button", {
				key: 0,
				type: "button",
				class: be(["group-toggle", { open: a.value.has(t.row.name) }]),
				"aria-expanded": a.value.has(t.row.name),
				"data-tooltip": a.value.has(t.row.name) ? "Collapse" : `Expand: ${t.parts.length} sources`,
				onClick: (e) => s(t.row.name)
			}, [
				W(rs),
				W(ls, {
					id: t.row.id,
					name: t.row.name
				}, null, 8, ["id", "name"]),
				U("span", null, T(t.row.name), 1)
			], 10, vs)) : (B(), V(z, { key: 1 }, [
				i.value.length > 0 ? (B(), V("span", ys)) : K("", !0),
				W(ls, {
					id: t.row.id,
					name: t.row.name
				}, null, 8, ["id", "name"]),
				U("span", null, T(t.row.name), 1)
			], 64))]),
			W(Qo, {
				ability: t.row,
				total: n.value,
				most: r.value
			}, null, 8, [
				"ability",
				"total",
				"most"
			]),
			e.overheal ? (B(), V("td", bs, T(l(t.row.name)), 1)) : K("", !0)
		], 2), a.value.has(t.row.name) ? (B(!0), V(z, { key: 0 }, I(t.parts, (i) => (B(), V("tr", {
			key: `${t.row.name}/${i.name}`,
			class: "part"
		}, [
			U("td", xs, [W(ls, {
				id: i.id,
				name: i.name
			}, null, 8, ["id", "name"]), U("span", null, T(i.name), 1)]),
			W(Qo, {
				ability: i,
				total: n.value,
				most: r.value
			}, null, 8, [
				"ability",
				"total",
				"most"
			]),
			e.overheal ? (B(), V("td", Ss)) : K("", !0)
		]))), 128)) : K("", !0)], 64))), 128)), U("tr", Cs, [
			u[3] ||= U("td", { class: "name" }, "Total", -1),
			U("td", ws, [U("span", Ts, [U("span", Es, T(j(X)(n.value)), 1)])]),
			(B(), V(z, null, I(5, (e) => U("td", { key: e })), 64)),
			U("td", null, T(j(X)(e.rate)), 1),
			e.overheal ? (B(), V("td", Ds, T(e.overheal.all === void 0 ? "" : j(Z)(e.overheal.all)), 1)) : K("", !0)
		])])])])], 64));
	}
}), ks = (e, t = 1) => String(Number(e.toFixed(t)));
function As(e) {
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
var js = (e, t) => [
	4,
	3,
	2,
	1,
	0
].map((n) => t(e * n / 4)), Ms = (e) => js(e, Io), Ns = (e) => js(e, X), Ps = (e, t) => ks(240 - e / t * 240);
function Fs(e, t) {
	let n = e.length > 1 ? 1e3 / (e.length - 1) : 0;
	return e.map((e, r) => `${r === 0 ? "M" : "L"}${ks(r * n)} ${Ps(e, t)}`).join(" ");
}
function Is(e, t) {
	let n = 0;
	return e.map((r, i) => (n += r - (i >= t ? e[i - t] : 0), n / Math.min(i + 1, t)));
}
var Ls = (e) => Math.max(1, Math.ceil(As(Math.max(...e)) / 4)) * 4;
function Rs(e) {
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
			left: `${ks(t, 2)}%`
		});
	}
	return n;
}
function zs({ min: e, max: t, counts: n }, r) {
	return t > e ? Math.min(Math.max(Math.trunc((r - e) / (t - e) * n.length), 0), n.length - 1) : 0;
}
function Bs({ min: e, max: t, counts: n }, r) {
	let i = Ls(n), a = 1e3 / n.length, o = (t - e) / n.length;
	return n.map((t, n) => {
		let s = t / i * 240;
		return {
			x: ks(n * a + Math.min(2, a / 4), 2),
			y: ks(240 - s, 2),
			width: ks(a - Math.min(4, a / 2), 2),
			height: ks(s, 2),
			tip: `${X(e + n * o)} – ${X(e + (n + 1) * o)} ${r}: ${X(t)} ${t === 1 ? "fight" : "fights"}`
		};
	});
}
function Vs({ min: e, max: t }, n) {
	return `${ks(t > e ? Math.min(Math.max((n - e) / (t - e) * 100, 15), 85) : 50, 2)}%`;
}
function Hs(e, t) {
	if (!e || e.length < 2 || t <= 0) return "";
	let n = "";
	for (let r = 0; r + 1 < e.length; r += 2) {
		let i = e[r] / t * 1e3, a = Math.max(i + 2, e[r + 1] / t * 1e3);
		n += `M${ks(i)} 2.5H${ks(a)}V5.5H${ks(i)}Z `;
	}
	return n;
}
// src/AuraTable.vue?vue&type=script&setup=true&lang.ts
var Us = { class: "table-wrap" }, Ws = { class: "report-table" }, Gs = { class: "name" }, Ks = { class: "amount-cell" }, qs = { class: "amount" }, Js = { class: "pct" }, Ys = ["aria-label"], Xs = ["d"], Zs = /* @__PURE__ */ F({
	__name: "AuraTable",
	props: {
		auras: {},
		kind: {},
		duration: {}
	},
	setup(e) {
		let t = (e) => `${Y(e, 1)} s`;
		return (n, r) => (B(), V("div", Us, [U("table", Ws, [U("thead", null, [U("tr", null, [
			U("th", null, T(e.kind), 1),
			r[0] ||= U("th", { class: "amount-cell" }, "Uptime", -1),
			r[1] ||= U("th", { "data-tooltip": "Applications: times it starts, per fight" }, "Apps", -1),
			r[2] ||= U("th", { "data-tooltip": "Refreshes: times it is applied again while up, per fight" }, "Refr.", -1),
			r[3] ||= U("th", { "data-tooltip": "Average duration" }, "Dur.", -1),
			r[4] ||= U("th", { "data-tooltip": "Average stacks while up" }, "Stacks", -1),
			r[5] ||= U("th", { "data-tooltip": "Most stacks" }, "Max", -1),
			r[6] ||= U("th", { "data-tooltip": "Share of the fight at the most stacks" }, "At max", -1),
			r[7] ||= U("th", { "data-tooltip": "Average gap: time from one ending to the next starting" }, "Gap", -1)
		])]), U("tbody", null, [(B(!0), V(z, null, I(e.auras, (n) => (B(), V("tr", { key: n.name }, [
			U("td", Gs, [W(ls, {
				id: n.logId,
				name: n.name
			}, null, 8, ["id", "name"]), U("span", null, T(n.name), 1)]),
			U("td", Ks, [U("span", qs, [U("span", Js, T(j(Z)(n.uptime)), 1), (B(), V("svg", {
				class: "spans",
				viewBox: "0 0 1000 8",
				preserveAspectRatio: "none",
				role: "img",
				"aria-label": `When ${n.name} was up in a typical fight`
			}, [U("path", {
				d: j(Hs)(n.spans, e.duration),
				fill: "currentColor"
			}, null, 8, Xs)], 8, Ys))])]),
			U("td", null, T(j(Y)(n.applications, 1)), 1),
			U("td", null, T(j(Y)(n.refreshes, 1)), 1),
			U("td", null, T(t(n.averageDuration)), 1),
			U("td", null, T(n.maxStacks > 1 ? j(Y)(n.averageStacks, 1) : "–"), 1),
			U("td", null, T(n.maxStacks > 1 ? n.maxStacks : "–"), 1),
			U("td", null, T(n.maxStacks > 1 && n.atMaxStacks > 0 ? j(Z)(n.atMaxStacks) : "–"), 1),
			U("td", null, T(n.averageGap > 0 ? t(n.averageGap) : "–"), 1)
		]))), 128))])])]));
	}
}), Qs = 30, $s = "hit", ec = .05, tc = 1.1, nc = {
	Miss: "missed",
	Dodge: "dodged",
	Parry: "parried",
	Block: "blocked"
}, rc = (e) => [
	e.hitsTaken,
	e.heals,
	e.deathEvents
].some((e) => e !== void 0 && e.length > 0);
function ic(e) {
	return [...Map.groupBy(e, (e) => Math.trunc(e.time / Qs) * Qs)].map(([e, t]) => ({
		start: e,
		casts: t
	}));
}
function ac(e, t) {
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
		kind: $s,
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
		}), n[t + 1] < e.durationSeconds - ec && i.push({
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
			kind: nc[t.outcome] ?? "damage taken",
			tip: `${t.creature}: ${X(t.unmitigated)} unmitigated, ${X(t.mitigated)} mitigated, ${X(t.absorbed)} absorbed`,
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
			tip: t.isAbsorb ? `On ${t.target}` : `On ${t.target}, ${X(t.overheal)} overhealing`,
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
	let a = (e) => e.kind === void 0 ? 0 : e.kind === $s ? 1 : 2;
	return i.sort((e, t) => e.time - t.time || a(e) - a(t));
}
function oc({ auras: e, events: t }) {
	return e ? t ? "Cast, hit, buff, debuff or event" : "Cast, hit, buff or debuff" : t ? "Cast, hit or event" : "Cast or hit";
}
function sc(e, t) {
	let n = 0, r = t.length * tc, i = "", a = -1;
	for (let t of e) {
		n = Math.max(n, Lo(t.time, 2).length), r = Math.max(r, t.name.length + (t.kind?.length ?? 0) * 11 / 13);
		let e = t.hits.reduce((e, t) => e + X(t.amount).length, 0);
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
var cc = { class: "card-tools" }, lc = { class: "sequence-switches" }, uc = {
	key: 0,
	class: "switch",
	"data-tooltip": "Every cast and hit as a line with its time, and each hit's damage"
}, dc = {
	class: "switch",
	"data-tooltip": "When each buff on the hero and each debuff on a target starts and ends, in the same fight"
}, fc = {
	key: 0,
	class: "switch",
	"data-tooltip": "Each enemy hit on the hero, each heal and absorb of the hero's, and each death, in the same fight"
}, pc = { class: "time" }, mc = { class: "name" }, hc = ["data-tooltip"], gc = { class: "hits" }, _c = ["data-tooltip"], vc = {
	key: 0,
	class: "hit crit",
	"data-tooltip": "Critical hit"
}, yc = {
	key: 1,
	class: "hit"
}, bc = { class: "casts" }, xc = { class: "cast-time" }, Sc = { class: "cast-list" }, Cc = ["data-tooltip"], wc = 20, Tc = 560, Ec = /* @__PURE__ */ F({
	__name: "CastSequence",
	props: { result: {} },
	setup(e) {
		let t = e, n = J(() => t.result.casts ?? []), r = J(() => rc(t.result)), i = /* @__PURE__ */ rn(!1), a = /* @__PURE__ */ rn(!1), o = /* @__PURE__ */ rn(!0), s = /* @__PURE__ */ rn(!1), c = /* @__PURE__ */ rn(0), l = J(() => i.value || n.value.length === 0), u = J(() => ic(n.value)), d = J(() => s.value ? u.value : u.value.slice(0, 2)), f = J(() => ({
			auras: a.value,
			events: o.value && r.value
		})), p = J(() => l.value ? ac(t.result, f.value) : []), m = J(() => oc(f.value)), h = J(() => sc(p.value, m.value)), g = J(() => Math.max(0, Math.min(Math.trunc(c.value / 37), p.value.length - 1) - wc)), _ = J(() => Math.min(p.value.length, Math.ceil((c.value + Tc) / 37) + wc)), v = (e) => c.value = e.target.scrollTop;
		return (e, t) => (B(), V(z, null, [U("div", cc, [U("span", lc, [n.value.length > 0 ? (B(), V("label", uc, [Bn(U("input", {
			"onUpdate:modelValue": t[0] ||= (e) => i.value = e,
			type: "checkbox"
		}, null, 512), [[vo, i.value]]), t[4] ||= U("span", null, "List mode", -1)])) : K("", !0), l.value ? (B(), V(z, { key: 1 }, [U("label", dc, [Bn(U("input", {
			"onUpdate:modelValue": t[1] ||= (e) => a.value = e,
			type: "checkbox"
		}, null, 512), [[vo, a.value]]), t[5] ||= U("span", null, "Buffs and debuffs", -1)]), r.value ? (B(), V("label", fc, [Bn(U("input", {
			"onUpdate:modelValue": t[2] ||= (e) => o.value = e,
			type: "checkbox"
		}, null, 512), [[vo, o.value]]), t[6] ||= U("span", null, "Damage taken, healing and deaths", -1)])) : K("", !0)], 64)) : K("", !0)])]), l.value ? (B(), V("div", {
			key: 0,
			class: "table-wrap cast-table",
			style: w({ maxHeight: `${Tc}px` }),
			onScrollPassive: v
		}, [U("table", {
			class: "report-table",
			style: w(h.value.table)
		}, [
			U("colgroup", null, [
				U("col", { style: w(h.value.time) }, null, 4),
				U("col", { style: w(h.value.name) }, null, 4),
				t[7] ||= U("col", null, null, -1)
			]),
			U("thead", null, [U("tr", null, [
				t[8] ||= U("th", null, "Time", -1),
				U("th", null, T(m.value), 1),
				U("th", null, T(f.value.events ? "Amount" : "Damage"), 1)
			])]),
			U("tbody", null, [
				g.value > 0 ? (B(), V("tr", {
					key: 0,
					class: "spacer",
					style: w({ height: `${g.value * j(37)}px` })
				}, null, 4)) : K("", !0),
				(B(!0), V(z, null, I(p.value.slice(g.value, _.value), (e, n) => (B(), V("tr", {
					key: g.value + n,
					class: be(e.rowClass)
				}, [
					U("td", pc, T(j(Lo)(e.time, 2)), 1),
					U("td", mc, [
						W(ls, {
							id: e.iconId,
							name: e.name
						}, null, 8, ["id", "name"]),
						U("span", null, T(e.name), 1),
						e.kind ? (B(), V("span", {
							key: 0,
							class: "meta",
							"data-tooltip": e.tip
						}, T(e.kind), 9, hc)) : K("", !0)
					]),
					U("td", gc, [e.hits.length > 1 ? (B(), V("span", {
						key: 0,
						class: "count",
						"data-tooltip": `${e.hits.length} hits at this moment`
					}, T(e.hits.length) + "×", 9, _c)) : K("", !0), (B(!0), V(z, null, I(e.hits, (e, n) => (B(), V(z, { key: n }, [t[9] ||= G(T(" "), -1), e.crit ? (B(), V("strong", vc, T(j(X)(e.amount)), 1)) : (B(), V("span", yc, T(j(X)(e.amount)), 1))], 64))), 128))])
				], 2))), 128)),
				_.value < p.value.length ? (B(), V("tr", {
					key: 1,
					class: "spacer",
					style: w({ height: `${(p.value.length - _.value) * j(37)}px` })
				}, null, 4)) : K("", !0)
			])
		], 4)], 36)) : (B(), V(z, { key: 1 }, [U("div", bc, [(B(!0), V(z, null, I(d.value, (e) => (B(), V("div", {
			key: e.start,
			class: "cast-row"
		}, [U("span", xc, T(j(Lo)(e.start)), 1), U("ol", Sc, [(B(!0), V(z, null, I(e.casts, (e, t) => (B(), V("li", {
			key: t,
			"data-tooltip": `${e.name} at ${j(Lo)(e.time, 2)}`
		}, [W(ls, {
			id: e.id,
			name: e.name,
			size: 30
		}, null, 8, ["id", "name"]), U("span", null, T(j(Y)(e.time, 1)), 1)], 8, Cc))), 128))])]))), 128))]), u.value.length > j(2) ? (B(), V("button", {
			key: 0,
			type: "button",
			class: "link-button",
			onClick: t[3] ||= (e) => s.value = !s.value
		}, T(s.value ? "Show the first minute" : `Show the whole fight (${j(X)(n.value.length)} casts)`), 1)) : K("", !0)], 64))], 64));
	}
}), Dc = { class: "chart" }, Oc = { class: "y" }, kc = ["aria-label"], Ac = ["y1", "y2"], jc = { class: "x" }, Mc = /* @__PURE__ */ F({
	__name: "ChartFrame",
	props: {
		label: {},
		ticks: {},
		seconds: {}
	},
	setup(e) {
		return (t, n) => (B(), V("div", Dc, [
			U("div", Oc, [(B(!0), V(z, null, I(e.ticks, (e, t) => (B(), V("span", { key: t }, T(e), 1))), 128))]),
			(B(), V("svg", {
				viewBox: "0 0 1000 240",
				preserveAspectRatio: "none",
				role: "img",
				"aria-label": e.label
			}, [(B(), V(z, null, I(3, (e) => U("line", {
				key: e,
				x1: "0",
				x2: "1000",
				y1: e * 60,
				y2: e * 60,
				class: "grid"
			}, null, 8, Ac)), 64)), Dr(t.$slots, "default")], 8, kc)),
			U("div", jc, [Dr(t.$slots, "x", {}, () => [(B(!0), V(z, null, I(j(Rs)(e.seconds ?? 0), (e) => (B(), V("span", {
				key: e.text,
				style: w({ left: e.left })
			}, T(e.text), 5))), 128))])])
		]));
	}
}), Nc = { class: "table-wrap" }, Pc = { class: "report-table" }, Fc = { class: "name" }, Ic = { class: "amount-cell" }, Lc = { class: "total" }, Rc = { class: "amount-cell" }, zc = {
	key: 0,
	class: "table-wrap"
}, Bc = { class: "report-table" }, Vc = { class: "name" }, Hc = { class: "amount-cell" }, Uc = /* @__PURE__ */ F({
	__name: "DeathTable",
	props: {
		deaths: {},
		members: {}
	},
	setup(e) {
		let t = e, n = J(() => Ho(t.deaths.byAbility, (e) => e.deaths));
		return (t, r) => (B(), V(z, null, [U("div", Nc, [U("table", Pc, [r[1] ||= U("thead", null, [U("tr", null, [U("th", null, "Killing ability"), U("th", { class: "amount-cell" }, "Deaths a fight")])], -1), U("tbody", null, [(B(!0), V(z, null, I(n.value, (e) => (B(), V("tr", { key: `${e.name}/${e.id}` }, [U("td", Fc, [W(ls, {
			id: e.id,
			name: e.name
		}, null, 8, ["id", "name"]), U("span", null, T(e.name), 1)]), U("td", Ic, T(j(No)(e.deaths, 3)), 1)]))), 128)), U("tr", Lc, [r[0] ||= U("td", { class: "name" }, "Total", -1), U("td", Rc, T(j(No)(e.deaths.deaths, 3)), 1)])])])]), e.members.length > 0 ? (B(), V("div", zc, [U("table", Bc, [r[2] ||= U("thead", null, [U("tr", null, [U("th", null, "Other member"), U("th", { class: "amount-cell" }, "Deaths a fight")])], -1), U("tbody", null, [(B(!0), V(z, null, I(e.members, (e) => (B(), V("tr", { key: e.name }, [U("td", Vc, T(e.name), 1), U("td", Hc, T(j(No)(e.deaths, 3)), 1)]))), 128))])])])) : K("", !0)], 64));
	}
}), Wc = ["data-tooltip"], Gc = [
	"x",
	"width",
	"height"
], Kc = [
	"x",
	"y",
	"width",
	"height"
], qc = { class: "end" }, Jc = /* @__PURE__ */ F({
	__name: "DistributionChart",
	props: {
		distribution: {},
		mean: {},
		unit: {}
	},
	setup(e) {
		let t = e, n = J(() => zs(t.distribution, t.mean));
		return (t, r) => (B(), H(Mc, {
			class: "distribution",
			label: `The fights by ${e.unit}`,
			ticks: j(Ns)(j(Ls)(e.distribution.counts))
		}, {
			x: P(() => [
				U("span", null, "min " + T(j(X)(e.distribution.min)), 1),
				U("span", { style: w({ left: j(Vs)(e.distribution, e.mean) }) }, "mean " + T(j(X)(e.mean)), 5),
				U("span", qc, "max " + T(j(X)(e.distribution.max)), 1)
			]),
			default: P(() => [(B(!0), V(z, null, I(j(Bs)(e.distribution, e.unit), (e, t) => (B(), V("g", {
				key: t,
				class: be(["bin", { "mean-bin": t === n.value }]),
				"data-tooltip": e.tip
			}, [U("rect", {
				x: e.x,
				y: "0",
				width: e.width,
				height: j(240),
				class: "hover"
			}, null, 8, Gc), U("rect", {
				x: e.x,
				y: e.y,
				width: e.width,
				height: e.height,
				class: "fights"
			}, null, 8, Kc)], 10, Wc))), 128))]),
			_: 1
		}, 8, ["label", "ticks"]));
	}
}), Yc = ["y1", "y2"], Xc = ["d"], Zc = /* @__PURE__ */ F({
	__name: "LineChart",
	props: {
		label: {},
		lines: {},
		average: {},
		top: {},
		ticks: {}
	},
	setup(e) {
		let t = e, n = J(() => t.lines.reduce((e, t) => t.values.reduce((e, t) => Math.max(e, t), e), t.average ?? 0)), r = J(() => t.top ?? As(n.value)), i = J(() => Math.max(...t.lines.map((e) => e.values.length)));
		return (t, n) => (B(), H(Mc, {
			label: e.label,
			ticks: e.ticks ?? j(Ms)(r.value),
			seconds: i.value
		}, {
			default: P(() => [e.average === void 0 ? K("", !0) : (B(), V("line", {
				key: 0,
				x1: "0",
				x2: "1000",
				y1: j(Ps)(e.average, r.value),
				y2: j(Ps)(e.average, r.value),
				class: "average"
			}, null, 8, Yc)), (B(!0), V(z, null, I([...e.lines].reverse(), (e) => (B(), V("path", {
				key: e.kind,
				d: j(Fs)(e.values, r.value),
				class: be(e.kind)
			}, null, 10, Xc))), 128))]),
			_: 1
		}, 8, [
			"label",
			"ticks",
			"seconds"
		]));
	}
}), Qc = { class: "table-wrap" }, $c = { class: "report-table" }, el = {
	key: 0,
	class: "creature"
}, tl = { class: "name" }, nl = {
	key: 0,
	class: "name creature"
}, rl = /* @__PURE__ */ F({
	__name: "PartyTable",
	props: {
		rows: {},
		heading: {},
		creature: { type: Boolean }
	},
	setup(e) {
		let t = e, n = J(() => Ho(t.rows, (e) => e.amount)), r = J(() => Bo(t.rows, (e) => e.amount)), i = J(() => Vo(t.rows, (e) => e.amount));
		return (t, a) => (B(), V("div", Qc, [U("table", $c, [U("thead", null, [U("tr", null, [
			U("th", null, T(e.heading), 1),
			e.creature ? (B(), V("th", el, "Creature")) : K("", !0),
			a[0] ||= U("th", { class: "amount-cell" }, "Amount", -1),
			a[1] ||= U("th", null, "Hits", -1),
			a[2] ||= U("th", { "data-tooltip": "Damage before armor, avoidance, blocks and absorbs" }, "Unmitigated", -1),
			a[3] ||= U("th", { "data-tooltip": "Damage absorbs took" }, "Absorbed", -1),
			a[4] ||= U("th", { "data-tooltip": "Amount a second of the fights" }, "DTPS", -1)
		])]), U("tbody", null, [(B(!0), V(z, null, I(n.value, (t) => (B(), V("tr", { key: `${t.name}/${t.id}/${t.creature}` }, [
			U("td", tl, [e.creature ? (B(), H(ls, {
				key: 0,
				id: t.id,
				name: t.name
			}, null, 8, ["id", "name"])) : K("", !0), U("span", null, T(t.name), 1)]),
			e.creature ? (B(), V("td", nl, T(t.creature), 1)) : K("", !0),
			W(Zo, {
				amount: t.amount,
				total: r.value,
				most: i.value
			}, null, 8, [
				"amount",
				"total",
				"most"
			]),
			U("td", null, T(j(Y)(t.hits, 1)), 1),
			U("td", null, T(j(X)(t.unmitigated)), 1),
			U("td", null, T(j(X)(t.absorbed)), 1),
			U("td", null, T(j(X)(t.dtps)), 1)
		]))), 128))])])]));
	}
}), il = {
	class: "outline",
	"aria-label": "Report outline"
}, al = ["href", "onClick"], ol = /* @__PURE__ */ F({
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
		return (n, r) => (B(), V("nav", il, [r[0] ||= U("span", { class: "outline-title" }, "Outline", -1), U("ol", null, [(B(!0), V(z, null, I(e.entries, (e) => (B(), V("li", { key: e.id }, [U("a", {
			href: `#${e.id}`,
			onClick: wo((n) => t(e.id), ["prevent"])
		}, T(e.title), 9, al)]))), 128))])]));
	}
}), sl = ["open"], cl = { class: "card-head" }, ll = { class: "section-title" }, ul = {
	key: 0,
	class: "legend"
}, Q = /* @__PURE__ */ F({
	__name: "ReportSection",
	props: {
		name: {},
		title: {},
		closed: { type: Boolean }
	},
	setup(e) {
		let t = e, n = `${ss(os)}-${t.name}`;
		return ss(as).push({
			id: n,
			title: t.title
		}), (t, r) => (B(), V("details", {
			id: n,
			class: "card section",
			open: !e.closed
		}, [U("summary", cl, [U("span", ll, [W(rs), U("h3", null, T(e.title), 1)]), t.$slots.legend ? (B(), V("span", ul, [Dr(t.$slots, "legend")])) : K("", !0)]), Dr(t.$slots, "default")], 8, sl));
	}
}), dl = ["data-tooltip"], fl = {
	key: 0,
	class: "icon tip-mark",
	viewBox: "0 0 16 16",
	"aria-hidden": "true"
}, pl = { key: 0 }, $ = /* @__PURE__ */ F({
	__name: "SummaryTile",
	props: {
		name: {},
		value: {},
		notes: {},
		tip: {},
		main: { type: Boolean }
	},
	setup(e) {
		return (t, n) => (B(), V("div", {
			class: be(["tile", {
				main: e.main,
				tipped: e.tip !== void 0
			}]),
			"data-tooltip": e.tip
		}, [
			e.tip === void 0 ? K("", !0) : (B(), V("svg", fl, [...n[0] ||= [
				U("circle", {
					cx: "8",
					cy: "8",
					r: "6.25",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "1.3"
				}, null, -1),
				U("path", {
					d: "M8 7.25v4",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "1.5",
					"stroke-linecap": "round"
				}, null, -1),
				U("circle", {
					cx: "8",
					cy: "4.75",
					r: "0.9",
					fill: "currentColor"
				}, null, -1)
			]])),
			U("span", null, T(e.name), 1),
			U("strong", null, T(e.value), 1),
			(B(!0), V(z, null, I(e.notes, (e, t) => (B(), V(z, { key: t }, [e ? (B(), V("em", pl, T(e), 1)) : K("", !0)], 64))), 128))
		], 10, dl));
	}
}), ml = /* @__PURE__ */ F({
	__name: "SummaryTiles",
	props: { data: {} },
	setup(e) {
		let t = e, n = J(() => t.data.result), r = `${ss(os)}-summary`;
		ss(as).push({
			id: r,
			title: "Summary"
		});
		let i = (e) => Z(n.value.meanDps > 0 ? e / n.value.meanDps : 0), a = J(() => {
			let e = n.value.primaryTargetDps ?? 0;
			return e > 0 && e < n.value.meanDps * .999 ? e : void 0;
		}), o = J(() => {
			let { bossDps: e = 0, bossFightDps: t = 0 } = n.value;
			if (!(e <= 0)) return t > 0 ? {
				value: t,
				note: `${Z(e / t)} on bosses`
			} : {
				value: e,
				note: "to bosses alone"
			};
		}), s = J(() => {
			let { groupDamageShare: e, groupDamageShareBossFights: t, groupDamageShareTrash: r } = n.value;
			if (e === void 0) return;
			let i = [`${Z(e)} overall`];
			return t !== void 0 && i.push(`${Z(t)} in boss fights`), r !== void 0 && i.push(`${Z(r)} on trash`), i.length > 1 ? `Share of group damage: ${i.join(", ")}` : void 0;
		}), c = J(() => n.value.meanExternalHealingRequired === void 0 ? void 0 : n.value.dtps), l = J(() => {
			let e = "Lower is better. External healing required a second, as FellowshipLogs has it: the health the hero lost and the damage others' absorbs took, less its own effective heals on itself up to the health it lost since it was last at full health.", t = n.value.meanExternalHealingRequired;
			return t === void 0 ? e : `${e} A death-prevention heal leaves it at 30% to 70% of its health when a hit would kill it. Death-prevention healing: ${X(t)} a second.`;
		}), u = J(() => {
			let { meanUnmitigatedDtps: e, dtps: t } = n.value, r = ["Damage taken a second as FellowshipLogs has it: the health lost (Normal) and the damage absorbs took (Absorbed)."];
			return t !== void 0 && (r.push(`Normal: ${X(t.normal)}. Absorbed: ${X(t.absorbed)}. Blocked or Staggered: ${X(t.staggered)}.`), t.mitigatedShare !== void 0 && r.push(`Mitigated: ${Z(t.mitigatedShare)}.`)), e !== void 0 && r.push(`Unmitigated: ${X(e)} a second.`), r.join(" ");
		}), d = J(() => {
			let { meanRawHps: e, overhealShare: t, healingByTarget: r } = n.value, i = ["The hero's heals and the damage its absorbs took a second, overhealing out, on members who take damage."];
			if (e !== void 0 && i.push(`Raw HPS, overhealing in: ${X(e)}.`), t !== void 0 && i.push(`Overhealing: ${Z(t)} of raw HPS.`), r !== void 0) {
				let { selfHealing: e, selfAbsorbed: t, selfOverheal: n, otherHealing: a, otherAbsorbed: o, otherOverheal: s, absorbApplied: c } = r;
				i.push(`On the hero: ${X(e + t)}, ${X(n)} overhealing.`), i.push(`On others: ${X(a + o)}, ${X(s)} overhealing.`), i.push(`Absorbs applied: ${X(c)} of absorb pool a second.`);
				let l = r.undamagedHealing + r.undamagedOverheal;
				l > 0 && i.push(`Heals on members who take no damage, out of HPS: ${X(l)}.`);
			}
			return i.join(" ");
		}), f = (e, t) => e === void 0 ? void 0 : t(e);
		return (t, p) => (B(), V("div", {
			id: r,
			class: "tiles"
		}, [
			c.value ? (B(), H($, {
				key: 0,
				main: "",
				name: "EHRPS",
				value: j(X)(c.value.ehrps),
				tip: l.value,
				notes: [f(c.value.ehrpsMitigatedShare, (e) => `${j(Z)(e)} mitigated`)]
			}, null, 8, [
				"value",
				"tip",
				"notes"
			])) : K("", !0),
			W($, {
				main: !c.value,
				name: "Mean DPS",
				value: j(X)(n.value.meanDps),
				notes: ["DPS"]
			}, null, 8, ["main", "value"]),
			a.value === void 0 ? K("", !0) : (B(), H($, {
				key: 1,
				name: "Main target DPS",
				value: j(X)(a.value),
				notes: [`${i(a.value)} of damage`]
			}, null, 8, ["value", "notes"])),
			o.value ? (B(), H($, {
				key: 2,
				name: "Boss DPS",
				value: j(X)(o.value.value),
				notes: [o.value.note]
			}, null, 8, ["value", "notes"])) : K("", !0),
			n.value.partyDps === void 0 ? K("", !0) : (B(), H($, {
				key: 3,
				name: "Party DPS",
				value: j(X)(n.value.partyDps),
				tip: s.value,
				notes: [f(n.value.groupDamageShare, (e) => `${j(Z)(e)} of group damage`)]
			}, null, 8, [
				"value",
				"tip",
				"notes"
			])),
			n.value.dtps === void 0 ? K("", !0) : (B(), H($, {
				key: 4,
				name: "DTPS",
				value: j(X)(n.value.dtps.dtps),
				tip: u.value,
				notes: [`${j(X)(n.value.dtps.normal)} Normal`, f(n.value.meanPartyDtps, (e) => `${j(X)(e)} party DTPS`)]
			}, null, 8, [
				"value",
				"tip",
				"notes"
			])),
			n.value.meanHps === void 0 ? K("", !0) : (B(), H($, {
				key: 5,
				name: "HPS",
				value: j(X)(n.value.meanHps),
				tip: d.value,
				notes: [f(n.value.overhealShare, (e) => `${j(Z)(e)} of raw HPS overhealing`)]
			}, null, 8, [
				"value",
				"tip",
				"notes"
			])),
			n.value.deaths ? (B(), H($, {
				key: 6,
				name: "Deaths",
				value: j(No)(n.value.deaths.deaths, 2),
				notes: [`${j(Z)(n.value.deaths.fightsWithDeath)} of fights with a death`]
			}, null, 8, ["value", "notes"])) : K("", !0),
			W($, {
				name: "Range",
				value: `${j(X)(n.value.minDps)} – ${j(X)(n.value.maxDps)}`,
				notes: ["DPS"]
			}, null, 8, ["value"]),
			W($, {
				name: "Std dev",
				value: j(X)(n.value.standardDeviation),
				notes: [`${i(n.value.standardDeviation)} of mean`]
			}, null, 8, ["value", "notes"]),
			W($, {
				name: "Mean damage",
				value: j(X)(n.value.meanDps * n.value.durationSeconds),
				notes: [!!n.value.abilities?.length && `${j(X)(j(Bo)(n.value.abilities, (e) => e.hits))} hits`]
			}, null, 8, ["value", "notes"]),
			W($, {
				name: "Fights",
				value: j(X)(n.value.iterations),
				notes: [`mean ${j(Lo)(n.value.durationSeconds)}`]
			}, null, 8, ["value", "notes"]),
			W($, {
				name: "Margin of error",
				value: e.data.marginPercent === void 0 ? "±–" : `±${j(Z)(e.data.marginPercent / 100, 2)}`,
				notes: [c.value ? `±${j(Po)(e.data.externalMargin)} EHRPS` : `±${j(Po)(e.data.margin)} DPS`, f(n.value.targetError, (e) => `target ±${j(No)(e, 3)}%`)]
			}, null, 8, ["value", "notes"])
		]));
	}
}), hl = { class: "table-wrap" }, gl = { class: "report-table" }, _l = {
	key: 2,
	"data-tooltip": "Mitigated damage a second"
}, vl = { class: "name" }, yl = { class: "name creature" }, bl = ["data-tooltip"], xl = { key: 2 }, Sl = { class: "total" }, Cl = { class: "amount-cell" }, wl = { class: "amount" }, Tl = { class: "value" }, El = ["data-tooltip"], Dl = { key: 2 }, Ol = "Hits missed, dodged or parried: hover a row for each", kl = "Hits blocked. A blocked hit lands with the part the block took mitigated", Al = "Damage avoided hits, enemy debuffs, armor, Avoidance, damage reduction and blocks took", jl = /* @__PURE__ */ F({
	__name: "TakenTable",
	props: {
		rows: {},
		mitigation: { type: Boolean },
		duration: {}
	},
	setup(e) {
		let t = e, n = (e) => t.mitigation ? e.mitigated : e.amount, r = (e) => e.misses + e.dodges + e.parries, i = J(() => Ho(t.rows, n)), a = J(() => Bo(t.rows, n)), o = J(() => Vo(t.rows, n)), s = (e) => Bo(t.rows, e), c = (e) => X(t.duration > 0 ? e / t.duration : 0), l = (e, t) => t > 0 ? Z(e / t) : "–", u = (e, t, n) => `${No(e, 2)} misses, ${No(t, 2)} dodges, ${No(n, 2)} parries a fight`;
		return (t, d) => (B(), V("div", hl, [U("table", gl, [U("thead", null, [U("tr", null, [
			d[5] ||= U("th", null, "Ability", -1),
			d[6] ||= U("th", { class: "creature" }, "Creature", -1),
			e.mitigation ? (B(), V(z, { key: 0 }, [
				U("th", {
					class: "amount-cell",
					"data-tooltip": Al
				}, "Mitigated"),
				d[0] ||= U("th", { "data-tooltip": "The mitigated damage as a share of the unmitigated damage" }, "Mitigated %", -1),
				d[1] ||= U("th", { "data-tooltip": "Damage blocks took, part of the mitigated damage" }, "Blocked", -1)
			], 64)) : (B(), V(z, { key: 1 }, [
				d[2] ||= U("th", {
					class: "amount-cell",
					"data-tooltip": "Damage that reached the hero's health: unmitigated less mitigated and absorbed"
				}, "Amount", -1),
				d[3] ||= U("th", null, "Hits", -1),
				d[4] ||= U("th", { "data-tooltip": "Damage before enemy debuffs, avoided hits, armor, Avoidance, damage reduction, blocks and absorbs" }, "Unmitigated", -1),
				U("th", { "data-tooltip": Al }, "Mitigated")
			], 64)),
			d[7] ||= U("th", { "data-tooltip": "Damage absorbs took" }, "Absorbed", -1),
			U("th", { "data-tooltip": Ol }, "Avoided"),
			U("th", { "data-tooltip": kl }, "Blocks"),
			e.mitigation ? (B(), V("th", _l, "MPS")) : K("", !0)
		])]), U("tbody", null, [(B(!0), V(z, null, I(i.value, (t) => (B(), V("tr", { key: `${t.creature}/${t.id}/${t.name}` }, [
			U("td", vl, [W(ls, {
				id: t.id,
				name: t.name
			}, null, 8, ["id", "name"]), U("span", null, T(t.name), 1)]),
			U("td", yl, T(t.creature), 1),
			W(Zo, {
				amount: n(t),
				total: a.value,
				most: o.value
			}, null, 8, [
				"amount",
				"total",
				"most"
			]),
			e.mitigation ? (B(), V(z, { key: 0 }, [U("td", null, T(l(t.mitigated, t.unmitigated)), 1), U("td", null, T(j(X)(t.blocked)), 1)], 64)) : (B(), V(z, { key: 1 }, [
				U("td", null, T(j(Y)(t.hits, 1)), 1),
				U("td", null, T(j(X)(t.unmitigated)), 1),
				U("td", null, T(j(X)(t.mitigated)), 1)
			], 64)),
			U("td", null, T(j(X)(t.absorbed)), 1),
			U("td", { "data-tooltip": u(t.misses, t.dodges, t.parries) }, T(j(Fo)(r(t))), 9, bl),
			U("td", null, T(j(Fo)(t.blocks)), 1),
			e.mitigation ? (B(), V("td", xl, T(c(t.mitigated)), 1)) : K("", !0)
		]))), 128)), U("tr", Sl, [
			d[8] ||= U("td", { class: "name" }, "Total", -1),
			d[9] ||= U("td", null, null, -1),
			U("td", Cl, [U("span", wl, [U("span", Tl, T(j(X)(a.value)), 1)])]),
			e.mitigation ? (B(), V(z, { key: 0 }, [U("td", null, T(l(a.value, s((e) => e.unmitigated))), 1), U("td", null, T(j(X)(s((e) => e.blocked))), 1)], 64)) : (B(), V(z, { key: 1 }, [
				U("td", null, T(j(Y)(s((e) => e.hits), 1)), 1),
				U("td", null, T(j(X)(s((e) => e.unmitigated))), 1),
				U("td", null, T(j(X)(s((e) => e.mitigated))), 1)
			], 64)),
			U("td", null, T(j(X)(s((e) => e.absorbed))), 1),
			U("td", { "data-tooltip": u(s((e) => e.misses), s((e) => e.dodges), s((e) => e.parries)) }, T(j(Fo)(s(r))), 9, El),
			U("td", null, T(j(Fo)(s((e) => e.blocks))), 1),
			e.mitigation ? (B(), V("td", Dl, T(c(a.value)), 1)) : K("", !0)
		])])])]));
	}
}), Ml = { class: "tiles" }, Nl = {
	key: 0,
	class: "table-wrap"
}, Pl = { class: "report-table mechanics" }, Fl = { class: "name" }, Il = { class: "amount-cell" }, Ll = { class: "amount-cell" }, Rl = {
	class: "name",
	"data-tooltip": "Deaths a fight with this defensive ready and off"
}, zl = { class: "amount-cell" }, Bl = { class: "table-wrap" }, Vl = { class: "report-table incoming" }, Hl = ["data-tooltip"], Ul = { class: "total" }, Wl = { class: "amount-cell" }, Gl = { class: "amount" }, Kl = { class: "value" }, ql = { class: "table-wrap" }, Jl = { class: "report-table mitigation" }, Yl = ["data-tooltip"], Xl = { class: "total" }, Zl = { class: "amount-cell" }, Ql = { class: "amount" }, $l = { class: "value" }, eu = "Boss mechanic hits a fight that would have killed the hero after its mitigation and own absorbs, from full health. Each leaves the hero at 30% to 70% of its health, and the heal is external healing. A lethal hit with one of the hero's own defensives ready and off, whose reduction would have kept the hero alive, is a death instead.", tu = "Damage taken a second as FellowshipLogs has it: the health lost (Normal) and the damage absorbs took (Absorbed), over the whole fight. Blocked or Staggered is the share Deferred Fate and Aura of Solace move out of the hit, outside the 100%.", nu = "The mitigated damage over the mitigated damage and the damage taken (DTPS)", ru = "External healing required a second, lower is better: the health lost and the damage others' absorbs took, the staggered share out, less the hero's own effective heals up to the health it lost since it was last at full health. Its Mitigated % is the mitigated damage over the mitigated damage and EHRPS.", iu = "The share of the fight inside gaps of 10 seconds or less between hits on the hero", au = "The hero's effective heals on itself and the damage its own absorbs on itself took, as a share of its damage taken and absorbed. ADR 0065's tank sustain share from logs is 1 less this share.", ou = /* @__PURE__ */ F({
	__name: "TankSection",
	props: {
		tank: {},
		dtps: {},
		deaths: {}
	},
	setup(e) {
		let t = e, n = J(() => {
			let e = /* @__PURE__ */ new Map(), n = (t) => e.get(t) ?? e.set(t, {
				name: t,
				lethal: 0,
				deaths: 0
			}).get(t);
			for (let e of t.tank.lethalTankBustersByAbility ?? []) n(e.name).lethal += e.deaths;
			for (let e of t.deaths?.byAbility ?? []) n(e.name).deaths += e.deaths;
			return [...e.values()];
		}), r = J(() => (t.tank.missedDefensives ?? []).reduce((e, t) => e + t.deaths, 0)), i = (e) => Y(e, 2), a = J(() => t.tank.mitigation), o = J(() => [
			{
				name: "Avoided hits",
				amount: a.value.avoided,
				tip: "Hits missed, dodged or parried, at their whole amount"
			},
			{
				name: "Armor",
				amount: a.value.armor,
				tip: "Damage the hero's armor took"
			},
			{
				name: "Avoidance",
				amount: a.value.avoidance,
				tip: "Damage the hero's Avoidance took from area hits"
			},
			{
				name: "Block",
				amount: a.value.blocked,
				tip: "Damage blocks took"
			},
			{
				name: "Damage reduction",
				amount: a.value.damageReduction,
				tip: "Damage the damage reduction auras and incoming damage multipliers took, after armor and Avoidance"
			},
			{
				name: "Enemy debuffs",
				amount: a.value.debuffed,
				tip: "Damage the enemies' damage debuffs took before the hit"
			},
			{
				name: "Absorbs",
				amount: a.value.absorbed,
				tip: "Damage every absorb on the hero took, the hero's own and others'"
			},
			{
				name: "Damage taken",
				amount: a.value.amount,
				tip: "Damage that reached the hero's health"
			}
		]), s = J(() => Vo(o.value, (e) => e.amount)), c = J(() => t.dtps.mitigated + t.dtps.dtps), l = J(() => [
			{
				name: "Prevented",
				amount: t.dtps.mitigated,
				tip: "The mitigated damage, as Mitigated % has it"
			},
			{
				name: "Absorbed",
				amount: t.dtps.absorbed - t.dtps.othersAbsorbed,
				tip: "Damage the hero's own absorbs and hit reductions took"
			},
			{
				name: "Self-healed",
				amount: t.dtps.selfHealingDeducted,
				tip: "The hero's effective heals on itself, up to the health it lost since it was last at full health"
			},
			{
				name: "EHR",
				amount: t.dtps.ehrps,
				tip: "External healing required: the health lost and the damage others' absorbs took, less the self-healed part"
			}
		]), u = J(() => Vo(l.value, (e) => e.amount)), d = (e) => e === void 0 ? "–" : Z(e);
		return (t, f) => (B(), H(Q, {
			name: "tank",
			title: "Tank"
		}, {
			legend: P(() => [...f[0] ||= [U("span", { "data-tooltip": "Each value is a mean a second over the fights, apart from the shares" }, "A second", -1)]]),
			default: P(() => [
				U("div", Ml, [
					W($, {
						name: "DTPS",
						value: j(X)(e.dtps.dtps),
						tip: tu,
						notes: [
							`${j(X)(e.dtps.normal)} Normal`,
							`${j(X)(e.dtps.absorbed)} Absorbed`,
							`${j(X)(e.dtps.staggered)} Blocked or Staggered`
						]
					}, null, 8, ["value", "notes"]),
					W($, {
						name: "Mitigated %",
						value: d(e.dtps.mitigatedShare),
						tip: nu,
						notes: ["of DTPS"]
					}, null, 8, ["value"]),
					W($, {
						name: "EHRPS",
						value: j(X)(e.dtps.ehrps),
						tip: ru,
						notes: [`${d(e.dtps.ehrpsMitigatedShare)} mitigated`]
					}, null, 8, ["value", "notes"]),
					W($, {
						name: "Active %",
						value: j(Z)(e.dtps.activeShare),
						tip: iu,
						notes: ["of the fight"]
					}, null, 8, ["value"]),
					W($, {
						name: "Self-sustain",
						value: d(e.tank.selfSustainShare),
						tip: au,
						notes: ["of damage taken and absorbed"]
					}, null, 8, ["value"]),
					W($, {
						name: "Effective self-healing",
						value: j(X)(e.tank.selfHealing),
						tip: "Heals on the hero from its own abilities, overhealing out",
						notes: [`${j(X)(e.tank.selfOverheal)} overhealing a second`, `${j(X)(e.tank.selfAbsorbed)} own absorbs consumed a second`]
					}, null, 8, ["value", "notes"]),
					W($, {
						name: "Lethal tank busters",
						value: i(e.tank.lethalTankBusters),
						tip: eu,
						notes: ["a fight", `${i(r.value)} deaths with a defensive ready`]
					}, null, 8, ["value", "notes"])
				]),
				n.value.length ? (B(), V("div", Nl, [U("table", Pl, [f[2] ||= U("thead", null, [U("tr", null, [
					U("th", null, "Boss mechanic"),
					U("th", {
						class: "amount-cell",
						"data-tooltip": "Lethal hits a fight, each rescued by external healing"
					}, "Lethal"),
					U("th", {
						class: "amount-cell",
						"data-tooltip": "Deaths a fight, each with one of the hero's own defensives ready and off"
					}, "Deaths")
				])], -1), U("tbody", null, [(B(!0), V(z, null, I(n.value, (e) => (B(), V("tr", { key: e.name }, [
					U("td", Fl, T(e.name), 1),
					U("td", Il, T(i(e.lethal)), 1),
					U("td", Ll, T(i(e.deaths)), 1)
				]))), 128)), (B(!0), V(z, null, I(e.tank.missedDefensives ?? [], (e) => (B(), V("tr", { key: `missed-${e.name}` }, [
					U("td", Rl, T(e.name) + " ready", 1),
					f[1] ||= U("td", { class: "amount-cell" }, "–", -1),
					U("td", zl, T(i(e.deaths)), 1)
				]))), 128))])])])) : K("", !0),
				U("div", Bl, [U("table", Vl, [f[4] ||= U("thead", null, [U("tr", null, [U("th", null, "Incoming damage"), U("th", {
					class: "amount-cell",
					"data-tooltip": "Damage a second, and its share of the mitigated damage and DTPS"
				}, "Amount")])], -1), U("tbody", null, [(B(!0), V(z, null, I(l.value, (e) => (B(), V("tr", { key: e.name }, [U("td", {
					class: "name",
					"data-tooltip": e.tip
				}, T(e.name), 9, Hl), W(Zo, {
					amount: e.amount,
					total: c.value,
					most: u.value
				}, null, 8, [
					"amount",
					"total",
					"most"
				])]))), 128)), U("tr", Ul, [f[3] ||= U("td", {
					class: "name",
					"data-tooltip": "The mitigated damage and DTPS"
				}, "Incoming", -1), U("td", Wl, [U("span", Gl, [U("span", Kl, T(j(X)(c.value)), 1)])])])])])]),
				U("div", ql, [U("table", Jl, [f[6] ||= U("thead", null, [U("tr", null, [U("th", null, "Mitigation"), U("th", {
					class: "amount-cell",
					"data-tooltip": "Damage a second, and its share of the unmitigated damage"
				}, "Amount")])], -1), U("tbody", null, [(B(!0), V(z, null, I(o.value, (e) => (B(), V("tr", { key: e.name }, [U("td", {
					class: "name",
					"data-tooltip": e.tip
				}, T(e.name), 9, Yl), W(Zo, {
					amount: e.amount,
					total: a.value.unmitigated,
					most: s.value
				}, null, 8, [
					"amount",
					"total",
					"most"
				])]))), 128)), U("tr", Xl, [f[5] ||= U("td", {
					class: "name",
					"data-tooltip": "Damage before enemy debuffs, avoided hits, armor, Avoidance, damage reduction, blocks and absorbs"
				}, "Unmitigated", -1), U("td", Zl, [U("span", Ql, [U("span", $l, T(j(X)(a.value.unmitigated)), 1)])])])])])])
			]),
			_: 1
		}));
	}
}), su = { class: "sim-report" }, cu = { class: "report" }, lu = { class: "report-body" }, uu = {
	key: 1,
	class: "table-wrap"
}, du = { class: "report-table" }, fu = { class: "name" }, pu = ["data-tooltip"], mu = ["data-tooltip"], hu = ["data-tooltip"], gu = ["y1", "y2"], _u = ["d"], vu = { "data-tooltip": "Mean seconds into a fight of the hero's first death, over the fights with one" }, yu = { "data-tooltip": "Seconds from each death to the revive or the fight's end, a fight" }, bu = { "data-tooltip": "The sampled fight nearest the mean damage, fought again with its seed and with crits and damage spread rolled" }, xu = { class: "profile" }, Su = "Each value is a mean over the fights", Cu = /* @__PURE__ */ F({
	__name: "SimReport",
	props: {
		data: {},
		prefix: { default: "section" }
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ Kt([]);
		Hn(is, t.data.icons), Hn(as, n), Hn(os, t.prefix);
		let r = [
			"100%",
			"75%",
			"50%",
			"25%",
			"0%"
		], i = J(() => t.data.result), a = J(() => i.value.meanExternalHealingRequired !== void 0), o = J(() => i.value.heroSeries), s = J(() => Uo(i.value.abilities ?? [])), c = J(() => Ho(Object.entries(i.value.abilityDps), ([, e]) => e)), l = J(() => i.value.healing ?? []), u = J(() => Wo(l.value, a.value, i.value.durationSeconds)), d = J(() => Go(l.value, a.value, a.value ? i.value.healingByTarget?.selfOverhealShare : i.value.overhealShare)), f = J(() => i.value.durationSeconds > 0 ? Bo(u.value, (e) => e.row.damage) / i.value.durationSeconds : 0), p = J(() => i.value.damageTaken ?? []), m = J(() => i.value.casts ?? []), h = J(() => (i.value.buffs ?? []).filter((e) => !e.onTarget)), g = J(() => (i.value.buffs ?? []).filter((e) => e.onTarget)), _ = J(() => Math.max(40, Math.ceil((i.value.spirit?.max ?? 0) / 40) * 40)), v = J(() => (i.value.partyDeaths?.members ?? []).filter((e) => e.name.toLowerCase() !== t.data.hero.toLowerCase())), y = (e) => Is(e, t.data.windowSeconds);
		return (t, b) => (B(), V("div", su, [U("div", cu, [U("div", lu, [
			W(ml, { data: e.data }, null, 8, ["data"]),
			i.value.timeline && i.value.timeline.dps.length > 1 ? (B(), H(Q, {
				key: 0,
				name: "dps",
				title: "DPS"
			}, {
				legend: P(() => [
					b[2] ||= U("i", { class: "mean" }, null, -1),
					b[3] ||= G("Mean of every fight ", -1),
					b[4] ||= U("i", { class: "average" }, null, -1),
					b[5] ||= G("Mean DPS ", -1),
					i.value.timeline.partyDps ? (B(), V(z, { key: 0 }, [b[0] ||= U("i", { class: "party" }, null, -1), b[1] ||= G("Party DPS", -1)], 64)) : K("", !0)
				]),
				default: P(() => [W(Zc, {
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
			})) : K("", !0),
			i.value.distribution ? (B(), H(Q, {
				key: 1,
				name: "dps-distribution",
				title: "DPS distribution"
			}, {
				legend: P(() => [...b[6] ||= [
					U("i", { class: "bin" }, null, -1),
					G("Fights ", -1),
					U("i", { class: "bin mean-bin" }, null, -1),
					G("Bin of the mean DPS", -1)
				]]),
				default: P(() => [W(Jc, {
					distribution: i.value.distribution,
					mean: i.value.meanDps,
					unit: "DPS"
				}, null, 8, ["distribution", "mean"])]),
				_: 1
			})) : K("", !0),
			W(Q, {
				name: "damage",
				title: "Damage by ability"
			}, {
				legend: P(() => [U("span", { "data-tooltip": Su }, "A fight")]),
				default: P(() => [s.value.length > 0 ? (B(), H(Os, {
					key: 0,
					groups: s.value,
					rate: i.value.meanDps,
					columns: j(Ro)
				}, null, 8, [
					"groups",
					"rate",
					"columns"
				])) : (B(), V("div", uu, [U("table", du, [b[7] ||= U("thead", null, [U("tr", null, [U("th", null, "Ability"), U("th", null, "DPS")])], -1), U("tbody", null, [(B(!0), V(z, null, I(c.value, ([e, t]) => (B(), V("tr", { key: e }, [U("td", fu, [W(ls, { name: e }, null, 8, ["name"]), U("span", null, T(e), 1)]), U("td", null, T(j(X)(t)), 1)]))), 128))])])]))]),
				_: 1
			}),
			i.value.tank && i.value.dtps ? (B(), H(ou, {
				key: 2,
				tank: i.value.tank,
				dtps: i.value.dtps,
				deaths: i.value.deaths
			}, null, 8, [
				"tank",
				"dtps",
				"deaths"
			])) : K("", !0),
			!a.value && l.value.length > 0 ? (B(), V(z, { key: 3 }, [
				o.value && o.value.healing.length > 1 ? (B(), H(Q, {
					key: 0,
					name: "hps",
					title: "HPS"
				}, {
					legend: P(() => [U("span", { "data-tooltip": `Heals and the damage the hero's absorbs took, over the last ${j(X)(e.data.windowSeconds)} seconds` }, [...b[8] ||= [
						U("i", { class: "mean" }, null, -1),
						G("Mean of every fight ", -1),
						U("i", { class: "average" }, null, -1),
						G("Mean HPS ", -1)
					]], 8, pu)]),
					default: P(() => [W(Zc, {
						label: "HPS: the mean of every fight",
						average: i.value.meanHps ?? 0,
						lines: [{
							values: y(o.value.healing),
							kind: "mean"
						}]
					}, null, 8, ["average", "lines"])]),
					_: 1
				})) : K("", !0),
				i.value.hpsDistribution ? (B(), H(Q, {
					key: 1,
					name: "hps-distribution",
					title: "HPS distribution"
				}, {
					legend: P(() => [...b[9] ||= [
						U("i", { class: "bin" }, null, -1),
						G("Fights ", -1),
						U("i", { class: "bin mean-bin" }, null, -1),
						G("Bin of the mean HPS", -1)
					]]),
					default: P(() => [W(Jc, {
						distribution: i.value.hpsDistribution,
						mean: i.value.meanHps ?? 0,
						unit: "HPS"
					}, null, 8, ["distribution", "mean"])]),
					_: 1
				})) : K("", !0),
				W(Q, {
					name: "healing",
					title: "Healing by ability"
				}, {
					legend: P(() => [U("span", { "data-tooltip": Su }, "A fight")]),
					default: P(() => [W(Os, {
						groups: u.value,
						rate: i.value.meanHps ?? 0,
						columns: j(zo),
						overheal: d.value
					}, null, 8, [
						"groups",
						"rate",
						"columns",
						"overheal"
					])]),
					_: 1
				})
			], 64)) : K("", !0),
			a.value && o.value && o.value.taken.length > 1 && i.value.meanDtps !== void 0 ? (B(), H(Q, {
				key: 4,
				name: "dtps",
				title: "Normal damage taken"
			}, {
				legend: P(() => [U("span", { "data-tooltip": `Damage that reached the hero's health, over the last ${j(X)(e.data.windowSeconds)} seconds` }, [...b[10] ||= [
					U("i", { class: "mean" }, null, -1),
					G("Mean of every fight ", -1),
					U("i", { class: "average" }, null, -1),
					G("Mean Normal ", -1)
				]], 8, mu)]),
				default: P(() => [W(Zc, {
					label: "Normal damage taken a second, the health lost: the mean of every fight",
					average: i.value.meanDtps,
					lines: [{
						values: y(o.value.taken),
						kind: "mean"
					}]
				}, null, 8, ["average", "lines"])]),
				_: 1
			})) : K("", !0),
			p.value.length > 0 ? (B(), H(Q, {
				key: 5,
				name: "taken",
				title: "Damage taken by ability"
			}, {
				legend: P(() => [U("span", { "data-tooltip": Su }, "A fight")]),
				default: P(() => [W(jl, {
					rows: p.value,
					mitigation: !1,
					duration: i.value.durationSeconds
				}, null, 8, ["rows", "duration"])]),
				_: 1
			})) : K("", !0),
			a.value && o.value && o.value.mitigated.length > 1 ? (B(), H(Q, {
				key: 6,
				name: "sustain",
				title: "Self-sustain"
			}, {
				legend: P(() => [U("span", { "data-tooltip": `Each over the last ${j(X)(e.data.windowSeconds)} seconds` }, [...b[11] ||= [
					U("i", { class: "mean" }, null, -1),
					G("Mitigated ", -1),
					U("i", { class: "party" }, null, -1),
					G("Self healing ", -1),
					U("i", { class: "average" }, null, -1),
					G("Mean Normal ", -1)
				]], 8, hu)]),
				default: P(() => [W(Zc, {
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
			})) : K("", !0),
			a.value && j(Bo)(p.value, (e) => e.mitigated) > 0 ? (B(), H(Q, {
				key: 7,
				name: "mitigation",
				title: "Mitigation by ability"
			}, {
				legend: P(() => [U("span", { "data-tooltip": Su }, "A fight")]),
				default: P(() => [W(jl, {
					rows: p.value,
					mitigation: !0,
					duration: i.value.durationSeconds
				}, null, 8, ["rows", "duration"])]),
				_: 1
			})) : K("", !0),
			a.value && u.value.length > 0 ? (B(), H(Q, {
				key: 8,
				name: "self-healing",
				title: "Self healing by ability"
			}, {
				legend: P(() => [...b[12] ||= [U("span", { "data-tooltip": "The hero's heals on itself and the damage its absorbs on itself took. Each value is a mean over the fights" }, "A fight", -1)]]),
				default: P(() => [W(Os, {
					groups: u.value,
					rate: f.value,
					columns: j(zo),
					overheal: d.value
				}, null, 8, [
					"groups",
					"rate",
					"columns",
					"overheal"
				])]),
				_: 1
			})) : K("", !0),
			i.value.externalHealingTimeline && i.value.externalHealingTimeline.length > 1 ? (B(), H(Q, {
				key: 9,
				name: "external",
				title: "Death-prevention healing"
			}, {
				legend: P(() => [...b[13] ||= [
					U("i", { class: "mean" }, null, -1),
					G("Mean of every fight ", -1),
					U("i", { class: "average" }, null, -1),
					G("Mean death-prevention healing ", -1),
					U("span", { "data-tooltip": "The heal that leaves the hero at 30% to 70% of its health when a hit would kill it, at its second. EHRPS has it with the health lost over the fight." }, "· lower is better", -1)
				]]),
				default: P(() => [W(Zc, {
					label: "Death-prevention healing: the mean of every fight",
					average: i.value.meanExternalHealingRequired ?? 0,
					lines: [{
						values: i.value.externalHealingTimeline.map((e) => Math.max(0, e)),
						kind: "mean"
					}]
				}, null, 8, ["average", "lines"])]),
				_: 1
			})) : K("", !0),
			i.value.healthTimeline && i.value.healthTimeline.mean.length > 1 ? (B(), H(Q, {
				key: 10,
				name: "health",
				title: "Health"
			}, {
				legend: P(() => [...b[14] ||= [
					U("i", { class: "mean" }, null, -1),
					G("Mean of the sampled fights ", -1),
					U("i", { class: "low" }, null, -1),
					G("10th percentile", -1)
				]]),
				default: P(() => [W(Zc, {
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
			})) : K("", !0),
			i.value.spirit && i.value.spirit.mean.length > 1 && i.value.spirit.max > 0 ? (B(), H(Q, {
				key: 11,
				name: "spirit",
				title: "Spirit"
			}, {
				legend: P(() => [
					b[15] ||= U("i", { class: "spirit-mean" }, null, -1),
					b[16] ||= G("Mean of every fight ", -1),
					b[17] ||= U("i", { class: "average" }, null, -1),
					G("Most (" + T(j(X)(i.value.spirit.max)) + ") ", 1)
				]),
				default: P(() => [W(Mc, {
					label: "Spirit Points over the fight: the mean of every fight",
					ticks: j(Ns)(_.value),
					seconds: i.value.spirit.mean.length
				}, {
					default: P(() => [U("line", {
						x1: "0",
						x2: "1000",
						y1: 240 - i.value.spirit.max / _.value * 240,
						y2: 240 - i.value.spirit.max / _.value * 240,
						class: "average"
					}, null, 8, gu), U("path", {
						d: j(Fs)(i.value.spirit.mean, _.value),
						class: "spirit-mean"
					}, null, 8, _u)]),
					_: 1
				}, 8, ["ticks", "seconds"])]),
				_: 1
			})) : K("", !0),
			i.value.partyDamageTaken ? (B(), V(z, { key: 12 }, [i.value.partyDamageTaken.byAbility.length > 0 ? (B(), H(Q, {
				key: 0,
				name: "party-taken",
				title: "Party damage taken by ability"
			}, {
				legend: P(() => [...b[18] ||= [U("span", { "data-tooltip": "Every member's damage taken, the hero's among it" }, "A fight", -1)]]),
				default: P(() => [W(rl, {
					rows: i.value.partyDamageTaken.byAbility,
					heading: "Ability",
					creature: !0
				}, null, 8, ["rows"])]),
				_: 1
			})) : K("", !0), i.value.partyDamageTaken.byMember.length > 0 ? (B(), H(Q, {
				key: 1,
				name: "party-members",
				title: "Party damage taken by member"
			}, {
				legend: P(() => [...b[19] ||= [G("A fight", -1)]]),
				default: P(() => [W(rl, {
					rows: i.value.partyDamageTaken.byMember,
					heading: "Member",
					creature: !1
				}, null, 8, ["rows"])]),
				_: 1
			})) : K("", !0)], 64)) : K("", !0),
			i.value.deaths ? (B(), H(Q, {
				key: 13,
				name: "deaths",
				title: "Deaths"
			}, {
				legend: P(() => [i.value.deaths.firstDeathTime === void 0 ? K("", !0) : (B(), V(z, { key: 0 }, [U("span", vu, "First death at " + T(j(Lo)(i.value.deaths.firstDeathTime)), 1), b[20] ||= U("span", null, "·", -1)], 64)), U("span", yu, T(j(Po)(i.value.deaths.secondsDead)) + " s dead a fight", 1)]),
				default: P(() => [W(Uc, {
					deaths: i.value.deaths,
					members: v.value
				}, null, 8, ["deaths", "members"])]),
				_: 1
			})) : K("", !0),
			m.value.length > 0 || j(rc)(i.value) ? (B(), H(Q, {
				key: 14,
				name: "casts",
				title: "Cast sequence"
			}, {
				legend: P(() => [U("span", bu, " One typical fight · " + T(j(X)(m.value.length)) + " casts ", 1)]),
				default: P(() => [W(Ec, { result: i.value }, null, 8, ["result"])]),
				_: 1
			})) : K("", !0),
			h.value.length > 0 ? (B(), H(Q, {
				key: 15,
				name: "buffs",
				title: "Buffs"
			}, {
				default: P(() => [W(Zs, {
					auras: h.value,
					kind: "Buff",
					duration: i.value.durationSeconds
				}, null, 8, ["auras", "duration"])]),
				_: 1
			})) : K("", !0),
			g.value.length > 0 ? (B(), H(Q, {
				key: 16,
				name: "debuffs",
				title: "Debuffs"
			}, {
				default: P(() => [W(Zs, {
					auras: g.value,
					kind: "Debuff",
					duration: i.value.durationSeconds
				}, null, 8, ["auras", "duration"])]),
				_: 1
			})) : K("", !0),
			W(Q, {
				name: "advanced",
				title: "Advanced",
				closed: ""
			}, {
				default: P(() => [b[21] ||= U("p", { class: "hint" }, [
					G("The "),
					U("code", null, ".simc"),
					G(" profile this sim ran: the build, the sim settings, the dungeon of a dungeon fight, then the action list.")
				], -1), U("pre", xu, T(e.data.profile), 1)]),
				_: 1
			})
		]), W(ol, { entries: n }, null, 8, ["entries"])])]));
	}
}), wu = 0;
function Tu(e, t, n) {
	Mo(n);
	let r = Oo(Cu, {
		data: JSON.parse(t),
		prefix: `report-${++wu}`
	});
	return r.mount(e), { dispose: () => r.unmount() };
}
export { Tu as mount };
