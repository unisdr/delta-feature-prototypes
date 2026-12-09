const aj = l(o((e, t, n)=>{
    ((n, r)=>{
        if (typeof e === `object` && t !== undefined) {
            r(e);
        } else if (typeof define === `function` && define.amd) {
            define([
                `exports`
            ], r);
        } else {
            n = typeof globalThis !== "undefined" ? globalThis : n || self;
            r(n.leaflet = {});
        }
    })(n, function(e) {
        const t = `1.9.4`;
        function extend(e) {
            let t;
            let i;
            for(let n = 1, r = arguments.length; n < r; n++){
                i = arguments[n];
                for(t in i){
                    e[t] = i[t];
                }
            }
            return e;
        }
        const r = Object.create || (()=>{
            function e() {}
            return function(t) {
                e.prototype = t;
                return new e;
            };
        })();
        function bind(e, t) {
            const slice = Array.prototype.slice;
            if (e.bind) {
                return e.bind.apply(e, slice.call(arguments, 1));
            }
            const r = slice.call(arguments, 2);
            return function() {
                return e.apply(t, r.length ? r.concat(slice.call(arguments)) : arguments);
            };
        }
        let lastId = 0;
        function stamp(e) {
            if (!(`_leaflet_id` in e)) {
                e._leaflet_id = ++lastId;
            }
            return e._leaflet_id;
        }
        function throttle(e, t, n) {
            let r;
            let i;
            let a;
            const o = function() {
                r = false;
                i &&= (a.apply(n, i), false);
            };
            a = function() {
                if (r) {
                    i = arguments;
                } else {
                    e.apply(n, arguments);
                    setTimeout(o, t);
                    r = true;
                }
            };
            return a;
        }
        function wrapNum(e, [i, r], n) {
            const a = r - i;
            if (e === r && n) {
                return e;
            }
            return ((e - i) % a + a) % a + i;
        }
        function l() {
            return false;
        }
        function formatNum(e, t) {
            if (t === false) {
                return e;
            }
            const n = 10 ** (t === undefined ? 6 : t);
            return Math.round(e * n) / n;
        }
        function trim(e) {
            if (e.trim) {
                return e.trim();
            }
            return e.replace(/^\s+|\s+$/g, ``);
        }
        function splitWords(e) {
            return trim(e).split(/\s+/);
        }
        function setOptions(e, t) {
            if (!Object.prototype.hasOwnProperty.call(e, `options`)) {
                e.options = e.options ? r(e.options) : {};
            }
            for(const n in t){
                e.options[n] = t[n];
            }
            return e.options;
        }
        function getParamString(e, t, n) {
            const r = [];
            for(const i in e){
                r.push(`${encodeURIComponent(n ? i.toUpperCase() : i)}=${encodeURIComponent(e[i])}`);
            }
            return (!t || t.indexOf(`?`) === -1 ? `?` : `&`) + r.join(`&`);
        }
        const h = /\{ *([\w_ -]+) *\}/g;
        function template(e, t) {
            return e.replace(h, (e, n)=>{
                let r = t[n];
                if (r === undefined) {
                    throw Error(`No value provided for variable ${e}`);
                }
                if (typeof r === `function`) {
                    r = r(t);
                }
                return r;
            });
        }
        const isArray = Array.isArray || function(e) {
            return Object.prototype.toString.call(e) === `[object Array]`;
        };
        function indexOf(e, t) {
            for(let n = 0; n < e.length; n++){
                if (e[n] === t) {
                    return n;
                }
            }
            return -1;
        }
        const emptyImageUrl = `data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=`;
        function b(e) {
            return window[`webkit${e}`] || window[`moz${e}`] || window[`ms${e}`];
        }
        let x = 0;
        function S(e) {
            const t = +new Date;
            const n = Math.max(0, 16 - (t - x));
            x = t + n;
            return window.setTimeout(e, n);
        }
        const requestFn = window.requestAnimationFrame || b(`RequestAnimationFrame`) || S;
        const cancelFn = window.cancelAnimationFrame || b(`CancelAnimationFrame`) || b(`CancelRequestAnimationFrame`) || function(e) {
            window.clearTimeout(e);
        };
        function requestAnimFrame(e, t, n) {
            if (n && requestFn === S) {
                e.call(t);
            } else {
                return requestFn.call(window, bind(e, t));
            }
        }
        function cancelAnimFrame(e) {
            if (e) {
                cancelFn.call(window, e);
            }
        }
        const D = {
            __proto__: null,
            extend,
            create: r,
            bind,
            get lastId () {
                return lastId;
            },
            stamp,
            throttle,
            wrapNum,
            falseFn: l,
            formatNum,
            trim,
            splitWords,
            setOptions,
            getParamString,
            template,
            isArray,
            indexOf,
            emptyImageUrl,
            requestFn,
            cancelFn,
            requestAnimFrame,
            cancelAnimFrame
        };
        function O() {}
        O.extend = function(e) {
            const t = function() {
                setOptions(this);
                if (this.initialize) {
                    this.initialize(...arguments);
                }
                this.callInitHooks();
            };
            const i = t.__super__ = this.prototype;
            const a = r(i);
            a.constructor = t;
            t.prototype = a;
            for(const o in this){
                if (Object.prototype.hasOwnProperty.call(this, o) && o !== `prototype` && o !== `__super__`) {
                    t[o] = this[o];
                }
            }
            if (e.statics) {
                extend(t, e.statics);
            }
            if (e.includes) {
                k(e.includes);
                extend.apply(null, [
                    a
                ].concat(e.includes));
            }
            extend(a, e);
            delete a.statics;
            delete a.includes;
            if (a.options) {
                a.options = i.options ? r(i.options) : {};
                extend(a.options, e.options);
            }
            a._initHooks = [];
            a.callInitHooks = function() {
                if (!this._initHooksCalled) {
                    if (i.callInitHooks) {
                        i.callInitHooks.call(this);
                    }
                    this._initHooksCalled = true;
                    for(let e = 0, t = a._initHooks.length; e < t; e++){
                        a._initHooks[e].call(this);
                    }
                }
            };
            return t;
        };
        O.include = function(e) {
            const options = this.prototype.options;
            extend(this.prototype, e);
            if (e.options) {
                this.prototype.options = options;
                this.mergeOptions(e.options);
            }
            return this;
        };
        O.mergeOptions = function(e) {
            extend(this.prototype.options, e);
            return this;
        };
        O.addInitHook = function(e) {
            const t = Array.prototype.slice.call(arguments, 1);
            const n = typeof e === `function` ? e : function() {
                this[e].apply(this, t);
            };
            this.prototype._initHooks = this.prototype._initHooks || [];
            this.prototype._initHooks.push(n);
            return this;
        };
        function k(e) {
            if (typeof L !== "undefined" && L && L.Mixin) {
                e = isArray(e) ? e : [
                    e
                ];
                for(let t = 0; t < e.length; t++){
                    if (e[t] === L.Mixin.Events) {
                        console.warn(`Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.`, Error().stack);
                    }
                }
            }
        }
        const Events = {
            on: function(e, t, n) {
                if (typeof e === `object`) {
                    for(const r in e){
                        this._on(r, e[r], t);
                    }
                } else {
                    e = splitWords(e);
                    for(let i = 0, a = e.length; i < a; i++){
                        this._on(e[i], t, n);
                    }
                }
                return this;
            },
            off: function(e, t, n) {
                if (!arguments.length) {
                    delete this._events;
                } else if (typeof e === `object`) {
                    for(const r in e){
                        this._off(r, e[r], t);
                    }
                } else {
                    e = splitWords(e);
                    const i = arguments.length === 1;
                    for(let a = 0, o = e.length; a < o; a++){
                        if (i) {
                            this._off(e[a]);
                        } else {
                            this._off(e[a], t, n);
                        }
                    }
                }
                return this;
            },
            _on: function(e, t, ctx, r) {
                if (typeof t !== `function`) {
                    console.warn(`wrong listener type: ${typeof t}`);
                } else if (this._listens(e, t, ctx) === false) {
                    if (ctx === this) {
                        ctx = undefined;
                    }
                    const i = {
                        fn: t,
                        ctx
                    };
                    if (r) {
                        i.once = true;
                    }
                    this._events = this._events || {};
                    this._events[e] = this._events[e] || [];
                    this._events[e].push(i);
                }
            },
            _off: function(e, t, n) {
                let r;
                let i;
                let a;
                if (this._events && (r = this._events[e], r)) {
                    if (arguments.length === 1) {
                        if (this._firingCount) {
                            i = 0;
                            for(a = r.length; i < a; i++){
                                r[i].fn = l;
                            }
                        }
                        delete this._events[e];
                    } else if (typeof t !== `function`) {
                        console.warn(`wrong listener type: ${typeof t}`);
                    } else {
                        const o = this._listens(e, t, n);
                        if (o !== false) {
                            const s = r[o];
                            if (this._firingCount) {
                                s.fn = l;
                                this._events[e] = r = r.slice();
                            }
                            r.splice(o, 1);
                        }
                    }
                }
            },
            fire: function(e, t, r) {
                if (!this.listens(e, r)) {
                    return this;
                }
                const i = extend({}, t, {
                    type: e,
                    target: this,
                    sourceTarget: t && t.sourceTarget || this
                });
                if (this._events) {
                    const a = this._events[e];
                    if (a) {
                        this._firingCount = this._firingCount + 1 || 1;
                        for(let o = 0, s = a.length; o < s; o++){
                            const c = a[o];
                            const l = c.fn;
                            if (c.once) {
                                this.off(e, l, c.ctx);
                            }
                            l.call(c.ctx || this, i);
                        }
                        this._firingCount--;
                    }
                }
                if (r) {
                    this._propagateEvent(i);
                }
                return this;
            },
            listens: function(e, t, n, r) {
                if (typeof e !== `string`) {
                    console.warn(`"string" type argument expected`);
                }
                let i = t;
                if (typeof t !== `function`) {
                    r = !!t;
                    i = undefined;
                    n = undefined;
                }
                const a = this._events && this._events[e];
                if (a && a.length && this._listens(e, i, n) !== false) {
                    return true;
                }
                if (r) {
                    for(const o in this._eventParents){
                        if (this._eventParents[o].listens(e, t, n, r)) {
                            return true;
                        }
                    }
                }
                return false;
            },
            _listens: function(e, t, n) {
                if (!this._events) {
                    return false;
                }
                const r = this._events[e] || [];
                if (!t) {
                    return !!r.length;
                }
                if (n === this) {
                    n = undefined;
                }
                for(let i = 0, a = r.length; i < a; i++){
                    if (r[i].fn === t && r[i].ctx === n) {
                        return i;
                    }
                }
                return false;
            },
            once: function(e, t, n) {
                if (typeof e === `object`) {
                    for(const r in e){
                        this._on(r, e[r], t, true);
                    }
                } else {
                    e = splitWords(e);
                    for(let i = 0, a = e.length; i < a; i++){
                        this._on(e[i], t, n, true);
                    }
                }
                return this;
            },
            addEventParent: function(e) {
                this._eventParents = this._eventParents || {};
                this._eventParents[stamp(e)] = e;
                return this;
            },
            removeEventParent: function(e) {
                if (this._eventParents) {
                    delete this._eventParents[stamp(e)];
                }
                return this;
            },
            _propagateEvent: function(e) {
                for(const t in this._eventParents){
                    this._eventParents[t].fire(e.type, extend({
                        layer: e.target,
                        propagatedFrom: e.target
                    }, e), true);
                }
            }
        };
        Events.addEventListener = Events.on;
        Events.removeEventListener = Events.clearAllEventListeners = Events.off;
        Events.addOneTimeEventListener = Events.once;
        Events.fireEvent = Events.fire;
        Events.hasEventListeners = Events.listens;
        const j = O.extend(Events);
        function M(e, t, n) {
            this.x = n ? Math.round(e) : e;
            this.y = n ? Math.round(t) : t;
        }
        const N = Math.trunc || ((e)=>{
            if (e > 0) {
                return Math.floor(e);
            }
            return Math.ceil(e);
        });
        M.prototype = {
            clone: function() {
                return new M(this.x, this.y);
            },
            add: function(e) {
                return this.clone()._add(P(e));
            },
            _add: function(e) {
                this.x += e.x;
                this.y += e.y;
                return this;
            },
            subtract: function(e) {
                return this.clone()._subtract(P(e));
            },
            _subtract: function(e) {
                this.x -= e.x;
                this.y -= e.y;
                return this;
            },
            divideBy: function(e) {
                return this.clone()._divideBy(e);
            },
            _divideBy: function(e) {
                this.x /= e;
                this.y /= e;
                return this;
            },
            multiplyBy: function(e) {
                return this.clone()._multiplyBy(e);
            },
            _multiplyBy: function(e) {
                this.x *= e;
                this.y *= e;
                return this;
            },
            scaleBy: function(e) {
                return new M(this.x * e.x, this.y * e.y);
            },
            unscaleBy: function(e) {
                return new M(this.x / e.x, this.y / e.y);
            },
            round: function() {
                return this.clone()._round();
            },
            _round: function() {
                this.x = Math.round(this.x);
                this.y = Math.round(this.y);
                return this;
            },
            floor: function() {
                return this.clone()._floor();
            },
            _floor: function() {
                this.x = Math.floor(this.x);
                this.y = Math.floor(this.y);
                return this;
            },
            ceil: function() {
                return this.clone()._ceil();
            },
            _ceil: function() {
                this.x = Math.ceil(this.x);
                this.y = Math.ceil(this.y);
                return this;
            },
            trunc: function() {
                return this.clone()._trunc();
            },
            _trunc: function() {
                this.x = N(this.x);
                this.y = N(this.y);
                return this;
            },
            distanceTo: function(e) {
                e = P(e);
                const t = e.x - this.x;
                const n = e.y - this.y;
                return Math.sqrt(t * t + n * n);
            },
            equals: function(e) {
                e = P(e);
                return e.x === this.x && e.y === this.y;
            },
            contains: function(e) {
                e = P(e);
                return Math.abs(e.x) <= Math.abs(this.x) && Math.abs(e.y) <= Math.abs(this.y);
            },
            toString: function() {
                return `Point(${formatNum(this.x)}, ${formatNum(this.y)})`;
            }
        };
        function P(e, t, n) {
            if (e instanceof M) {
                return e;
            }
            if (isArray(e)) {
                return new M(e[0], e[1]);
            }
            if (e == null) {
                return e;
            }
            if (typeof e === `object` && `x` in e && `y` in e) {
                return new M(e.x, e.y);
            }
            return new M(e, t, n);
        }
        function F(e, t) {
            if (e) {
                const n = t ? [
                    e,
                    t
                ] : e;
                for(let r = 0, i = n.length; r < i; r++){
                    this.extend(n[r]);
                }
            }
        }
        F.prototype = {
            extend: function(e) {
                let t;
                let n;
                if (!e) {
                    return this;
                }
                if (e instanceof M || typeof e[0] === `number` || `x` in e) {
                    t = n = P(e);
                } else {
                    e = I(e);
                    t = e.min;
                    n = e.max;
                    if (!t || !n) {
                        return this;
                    }
                }
                if (!this.min && !this.max) {
                    this.min = t.clone();
                    this.max = n.clone();
                } else {
                    this.min.x = Math.min(t.x, this.min.x);
                    this.max.x = Math.max(n.x, this.max.x);
                    this.min.y = Math.min(t.y, this.min.y);
                    this.max.y = Math.max(n.y, this.max.y);
                }
                return this;
            },
            getCenter: function(e) {
                return P((this.min.x + this.max.x) / 2, (this.min.y + this.max.y) / 2, e);
            },
            getBottomLeft: function() {
                return P(this.min.x, this.max.y);
            },
            getTopRight: function() {
                return P(this.max.x, this.min.y);
            },
            getTopLeft: function() {
                return this.min;
            },
            getBottomRight: function() {
                return this.max;
            },
            getSize: function() {
                return this.max.subtract(this.min);
            },
            contains: function(e) {
                let t;
                let n;
                e = typeof e[0] === `number` || e instanceof M ? P(e) : I(e);
                if (e instanceof F) {
                    t = e.min;
                    n = e.max;
                } else {
                    n = e;
                    t = e;
                }
                return t.x >= this.min.x && n.x <= this.max.x && t.y >= this.min.y && n.y <= this.max.y;
            },
            intersects: function(e) {
                e = I(e);
                const min_1 = this.min;
                const max_1 = this.max;
                const { min, max } = e;
                const a = max.x >= min_1.x && min.x <= max_1.x;
                const o = max.y >= min_1.y && min.y <= max_1.y;
                return a && o;
            },
            overlaps: function(e) {
                e = I(e);
                const min_1 = this.min;
                const max_1 = this.max;
                const { min, max } = e;
                const a = max.x > min_1.x && min.x < max_1.x;
                const o = max.y > min_1.y && min.y < max_1.y;
                return a && o;
            },
            isValid: function() {
                return !!(this.min && this.max);
            },
            pad: function(e) {
                const min = this.min;
                const max = this.max;
                const r = Math.abs(min.x - max.x) * e;
                const i = Math.abs(min.y - max.y) * e;
                return I(P(min.x - r, min.y - i), P(max.x + r, max.y + i));
            },
            equals: function(e) {
                if (e) {
                    e = I(e);
                    return this.min.equals(e.getTopLeft()) && this.max.equals(e.getBottomRight());
                }
                return false;
            }
        };
        function I(e, t) {
            if (!e || e instanceof F) {
                return e;
            }
            return new F(e, t);
        }
        function R(e, t) {
            if (e) {
                const n = t ? [
                    e,
                    t
                ] : e;
                for(let r = 0, i = n.length; r < i; r++){
                    this.extend(n[r]);
                }
            }
        }
        R.prototype = {
            extend: function(e) {
                const _southWest = this._southWest;
                const _northEast = this._northEast;
                let r;
                let i;
                if (e instanceof B) {
                    r = e;
                    i = e;
                } else if (e instanceof R) {
                    r = e._southWest;
                    i = e._northEast;
                    if (!r || !i) {
                        return this;
                    }
                } else {
                    if (e) {
                        return this.extend(V(e) || z(e));
                    }
                    return this;
                }
                if (!_southWest && !_northEast) {
                    this._southWest = new B(r.lat, r.lng);
                    this._northEast = new B(i.lat, i.lng);
                } else {
                    _southWest.lat = Math.min(r.lat, _southWest.lat);
                    _southWest.lng = Math.min(r.lng, _southWest.lng);
                    _northEast.lat = Math.max(i.lat, _northEast.lat);
                    _northEast.lng = Math.max(i.lng, _northEast.lng);
                }
                return this;
            },
            pad: function(e) {
                const _southWest = this._southWest;
                const _northEast = this._northEast;
                const r = Math.abs(_southWest.lat - _northEast.lat) * e;
                const i = Math.abs(_southWest.lng - _northEast.lng) * e;
                return new R(new B(_southWest.lat - r, _southWest.lng - i), new B(_northEast.lat + r, _northEast.lng + i));
            },
            getCenter: function() {
                return new B((this._southWest.lat + this._northEast.lat) / 2, (this._southWest.lng + this._northEast.lng) / 2);
            },
            getSouthWest: function() {
                return this._southWest;
            },
            getNorthEast: function() {
                return this._northEast;
            },
            getNorthWest: function() {
                return new B(this.getNorth(), this.getWest());
            },
            getSouthEast: function() {
                return new B(this.getSouth(), this.getEast());
            },
            getWest: function() {
                return this._southWest.lng;
            },
            getSouth: function() {
                return this._southWest.lat;
            },
            getEast: function() {
                return this._northEast.lng;
            },
            getNorth: function() {
                return this._northEast.lat;
            },
            contains: function(e) {
                e = typeof e[0] === `number` || e instanceof B || `lat` in e ? V(e) : z(e);
                const _southWest = this._southWest;
                const _northEast = this._northEast;
                let r;
                let i;
                if (e instanceof R) {
                    r = e.getSouthWest();
                    i = e.getNorthEast();
                } else {
                    i = e;
                    r = e;
                }
                return r.lat >= _southWest.lat && i.lat <= _northEast.lat && r.lng >= _southWest.lng && i.lng <= _northEast.lng;
            },
            intersects: function(e) {
                e = z(e);
                const _southWest = this._southWest;
                const _northEast = this._northEast;
                const r = e.getSouthWest();
                const i = e.getNorthEast();
                const a = i.lat >= _southWest.lat && r.lat <= _northEast.lat;
                const o = i.lng >= _southWest.lng && r.lng <= _northEast.lng;
                return a && o;
            },
            overlaps: function(e) {
                e = z(e);
                const _southWest = this._southWest;
                const _northEast = this._northEast;
                const r = e.getSouthWest();
                const i = e.getNorthEast();
                const a = i.lat > _southWest.lat && r.lat < _northEast.lat;
                const o = i.lng > _southWest.lng && r.lng < _northEast.lng;
                return a && o;
            },
            toBBoxString: function() {
                return [
                    this.getWest(),
                    this.getSouth(),
                    this.getEast(),
                    this.getNorth()
                ].join(`,`);
            },
            equals: function(e, t) {
                if (e) {
                    e = z(e);
                    return this._southWest.equals(e.getSouthWest(), t) && this._northEast.equals(e.getNorthEast(), t);
                }
                return false;
            },
            isValid: function() {
                return !!(this._southWest && this._northEast);
            }
        };
        function z(e, t) {
            if (e instanceof R) {
                return e;
            }
            return new R(e, t);
        }
        function B(e, t, n) {
            if (isNaN(e) || isNaN(t)) {
                throw Error(`Invalid LatLng object: (${e}, ${t})`);
            }
            this.lat = +e;
            this.lng = +t;
            if (n !== undefined) {
                this.alt = +n;
            }
        }
        B.prototype = {
            equals: function(e, t) {
                if (e) {
                    e = V(e);
                    return Math.max(Math.abs(this.lat - e.lat), Math.abs(this.lng - e.lng)) <= (t === undefined ? 1e-9 : t);
                }
                return false;
            },
            toString: function(e) {
                return `LatLng(${formatNum(this.lat, e)}, ${formatNum(this.lng, e)})`;
            },
            distanceTo: function(e) {
                return ee.distance(this, V(e));
            },
            wrap: function() {
                return ee.wrapLatLng(this);
            },
            toBounds: function(e) {
                const t = 180 * e / 40075017;
                const n = t / Math.cos(Math.PI / 180 * this.lat);
                return z([
                    this.lat - t,
                    this.lng - n
                ], [
                    this.lat + t,
                    this.lng + n
                ]);
            },
            clone: function() {
                return new B(this.lat, this.lng, this.alt);
            }
        };
        function V(e, t, n) {
            if (e instanceof B) {
                return e;
            }
            if (isArray(e) && typeof e[0] !== `object`) {
                if (e.length === 3) {
                    return new B(e[0], e[1], e[2]);
                }
                if (e.length === 2) {
                    return new B(e[0], e[1]);
                }
                return null;
            }
            if (e == null) {
                return e;
            }
            if (typeof e === `object` && `lat` in e) {
                return new B(e.lat, `lng` in e ? e.lng : e.lon, e.alt);
            }
            if (t === undefined) {
                return null;
            }
            return new B(e, t, n);
        }
        const H = {
            latLngToPoint: function(e, t) {
                const n = this.projection.project(e);
                const r = this.scale(t);
                return this.transformation._transform(n, r);
            },
            pointToLatLng: function(e, t) {
                const n = this.scale(t);
                const r = this.transformation.untransform(e, n);
                return this.projection.unproject(r);
            },
            project: function(e) {
                return this.projection.project(e);
            },
            unproject: function(e) {
                return this.projection.unproject(e);
            },
            scale: function(e) {
                return 256 * 2 ** e;
            },
            zoom: function(e) {
                return Math.log(e / 256) / Math.LN2;
            },
            getProjectedBounds: function(e) {
                if (this.infinite) {
                    return null;
                }
                const bounds = this.projection.bounds;
                const n = this.scale(e);
                return new F(this.transformation.transform(bounds.min, n), this.transformation.transform(bounds.max, n));
            },
            infinite: false,
            wrapLatLng: function(e) {
                const t = this.wrapLng ? wrapNum(e.lng, this.wrapLng, true) : e.lng;
                const n = this.wrapLat ? wrapNum(e.lat, this.wrapLat, true) : e.lat;
                const e_alt = e.alt;
                return new B(n, t, e_alt);
            },
            wrapLatLngBounds: function(e) {
                const t = e.getCenter();
                const n = this.wrapLatLng(t);
                const r = t.lat - n.lat;
                const i = t.lng - n.lng;
                if (r === 0 && i === 0) {
                    return e;
                }
                const a = e.getSouthWest();
                const o = e.getNorthEast();
                return new R(new B(a.lat - r, a.lng - i), new B(o.lat - r, o.lng - i));
            }
        };
        var ee = extend({}, H, {
            wrapLng: [
                -180,
                180
            ],
            R: 6371000,
            distance: function(e, t) {
                const n = Math.PI / 180;
                const r = e.lat * n;
                const i = t.lat * n;
                const a = Math.sin((t.lat - e.lat) * n / 2);
                const o = Math.sin((t.lng - e.lng) * n / 2);
                const s = a * a + Math.cos(r) * Math.cos(i) * o * o;
                const c = 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
                return this.R * c;
            }
        });
        const R_1 = 6378137;
        const ne = {
            R: R_1,
            MAX_LATITUDE: 85.0511287798,
            project: function(e) {
                const t = Math.PI / 180;
                const MAX_LATITUDE = this.MAX_LATITUDE;
                const r = Math.max(Math.min(MAX_LATITUDE, e.lat), -MAX_LATITUDE);
                const i = Math.sin(r * t);
                return new M(this.R * e.lng * t, this.R * Math.log((1 + i) / (1 - i)) / 2);
            },
            unproject: function(e) {
                const t = 180 / Math.PI;
                return new B((2 * Math.atan(Math.exp(e.y / this.R)) - Math.PI / 2) * t, e.x * t / this.R);
            },
            bounds: (()=>{
                const e = R_1 * Math.PI;
                return new F([
                    -e,
                    -e
                ], [
                    e,
                    e
                ]);
            })()
        };
        function U(e, t, n, r) {
            if (isArray(e)) {
                this._a = e[0];
                this._b = e[1];
                this._c = e[2];
                this._d = e[3];
            } else {
                this._a = e;
                this._b = t;
                this._c = n;
                this._d = r;
            }
        }
        U.prototype = {
            transform: function(e, t) {
                return this._transform(e.clone(), t);
            },
            _transform: function(e, t) {
                t ||= 1;
                e.x = t * (this._a * e.x + this._b);
                e.y = t * (this._c * e.y + this._d);
                return e;
            },
            untransform: function(e, t) {
                t ||= 1;
                return new M((e.x / t - this._b) / this._a, (e.y / t - this._d) / this._c);
            }
        };
        function re(e, t, n, r) {
            return new U(e, t, n, r);
        }
        const crs = extend({}, ee, {
            code: `EPSG:3857`,
            projection: ne,
            transformation: (()=>{
                const e = 0.5 / (Math.PI * ne.R);
                return re(e, 0.5, -e, 0.5);
            })()
        });
        const ae = extend({}, crs, {
            code: `EPSG:900913`
        });
        function W(e) {
            return document.createElementNS(`http://www.w3.org/2000/svg`, e);
        }
        function oe(e, t) {
            let n = ``;
            let i;
            let o;
            let s;
            let c;
            for(let r = 0, a = e.length; r < a; r++){
                s = e[r];
                i = 0;
                for(o = s.length; i < o; i++){
                    c = s[i];
                    n += `${(i ? `L` : `M`) + c.x} ${c.y}`;
                }
                n += t ? He.svg ? `z` : `x` : ``;
            }
            return n || `M0 0`;
        }
        const style = document.documentElement.style;
        const ie_1 = `ActiveXObject` in window;
        const ielt9 = ie_1 && !document.addEventListener;
        const edge = `msLaunchUri` in navigator && !(`documentMode` in document);
        const webkit = Ve(`webkit`);
        const android = Ve(`android`);
        const android23 = Ve(`android 2`) || Ve(`android 3`);
        const pe = parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1], 10);
        const androidStock = android && Ve(`Google`) && pe < 537 && !(`AudioNode` in window);
        const he = !!window.opera;
        const chrome = !edge && Ve(`chrome`);
        const gecko = Ve(`gecko`) && !webkit && !he && !ie_1;
        const safari = !chrome && Ve(`safari`);
        const phantom = Ve(`phantom`);
        const opera12 = `OTransition` in style;
        const win = navigator.platform.indexOf(`Win`) === 0;
        const ie3d = ie_1 && `transition` in style;
        const webkit3d = `WebKitCSSMatrix` in window && `m11` in new window.WebKitCSSMatrix && !android23;
        const gecko3d = `MozPerspective` in style;
        const any3d = !window.L_DISABLE_3D && (ie3d || webkit3d || gecko3d) && !opera12 && !phantom;
        const mobile = typeof orientation !== "undefined" || Ve(`mobile`);
        const mobileWebkit = mobile && webkit;
        const mobileWebkit3d = mobile && webkit3d;
        const msPointer = !window.PointerEvent && window.MSPointerEvent;
        const pointer = !!(window.PointerEvent || msPointer);
        const touchNative = `ontouchstart` in window || !!window.TouchEvent;
        const touch = !window.L_NO_TOUCH && (touchNative || pointer);
        const mobileOpera = mobile && he;
        const mobileGecko = mobile && gecko;
        const retina = (window.devicePixelRatio || window.screen.deviceXDPI / window.screen.logicalXDPI) > 1;
        const passiveEvents = (()=>{
            let e = false;
            try {
                const t = Object.defineProperty({}, "passive", {
                    get: function() {
                        e = true;
                    }
                });
                window.addEventListener(`testPassiveEventSupport`, l, t);
                window.removeEventListener(`testPassiveEventSupport`, l, t);
            } catch  {}
            return e;
        })();
        const canvas = !!document.createElement(`canvas`).getContext;
        const svg = !!(document.createElementNS && W(`svg`).createSVGRect);
        const inlineSvg = !!svg && (()=>{
            const divElement = document.createElement(`div`);
            divElement.innerHTML = `<svg/>`;
            return (divElement.firstChild && divElement.firstChild.namespaceURI) === `http://www.w3.org/2000/svg`;
        })();
        const vml = !svg && (()=>{
            try {
                const e = document.createElement(`div`);
                e.innerHTML = `<v:shape adj="1"/>`;
                const t = e.firstChild;
                t.style.behavior = `url(#default#VML)`;
                return t && typeof t.adj === `object`;
            } catch  {
                return false;
            }
        })();
        const mac = navigator.platform.indexOf(`Mac`) === 0;
        const linux = navigator.platform.indexOf(`Linux`) === 0;
        function Ve(e) {
            return navigator.userAgent.toLowerCase().indexOf(e) >= 0;
        }
        var He = {
            ie: ie_1,
            ielt9,
            edge,
            webkit,
            android,
            android23,
            androidStock,
            opera: he,
            chrome,
            gecko,
            safari,
            phantom,
            opera12,
            win,
            ie3d,
            webkit3d,
            gecko3d,
            any3d,
            mobile,
            mobileWebkit,
            mobileWebkit3d,
            msPointer,
            pointer,
            touch,
            touchNative,
            mobileOpera,
            mobileGecko,
            retina,
            passiveEvents,
            canvas,
            svg,
            vml,
            inlineSvg,
            mac,
            linux
        };
        const touchstart_1 = He.msPointer ? `MSPointerDown` : `pointerdown`;
        const touchmove = He.msPointer ? `MSPointerMove` : `pointermove`;
        const touchend = He.msPointer ? `MSPointerUp` : `pointerup`;
        const touchcancel = He.msPointer ? `MSPointerCancel` : `pointercancel`;
        const qe = {
            touchstart: touchstart_1,
            touchmove,
            touchend,
            touchcancel
        };
        const Je = {
            touchstart,
            touchmove: rt,
            touchend: rt,
            touchcancel: rt
        };
        var Ye = {};
        let Xe = false;
        function Ze(e, t, n) {
            if (t === `touchstart`) {
                nt();
            }
            if (Je[t]) {
                n = Je[t].bind(this, n);
                e.addEventListener(qe[t], n, false);
                return n;
            }
            console.warn(`wrong event specified:`, t);
            return l;
        }
        function Qe(e, t, n) {
            if (qe[t]) {
                e.removeEventListener(qe[t], n, false);
            } else {
                console.warn(`wrong event specified:`, t);
            }
        }
        function $e(e) {
            Ye[e.pointerId] = e;
        }
        function et(e) {
            if (Ye[e.pointerId]) {
                Ye[e.pointerId] = e;
            }
        }
        function tt(e) {
            delete Ye[e.pointerId];
        }
        function nt() {
            Xe ||= (document.addEventListener(touchstart_1, $e, true), document.addEventListener(touchmove, et, true), document.addEventListener(touchend, tt, true), document.addEventListener(touchcancel, tt, true), true);
        }
        function rt(e, t) {
            if (t.pointerType !== (t.MSPOINTER_TYPE_MOUSE || `mouse`)) {
                t.touches = [];
                for(const n in Ye){
                    t.touches.push(Ye[n]);
                }
                t.changedTouches = [
                    t
                ];
                e(t);
            }
        }
        function touchstart(e, t) {
            if (t.MSPOINTER_TYPE_TOUCH && t.pointerType === t.MSPOINTER_TYPE_TOUCH) {
                preventDefault(t);
            }
            rt(e, t);
        }
        function at(e) {
            const t = {};
            let n;
            let r;
            for(r in e){
                n = e[r];
                t[r] = n && n.bind ? n.bind(e) : n;
            }
            e = t;
            t.type = `dblclick`;
            t.detail = 2;
            t.isTrusted = false;
            t._simulated = true;
            return t;
        }
        const ot = 200;
        function st(e, dblclick) {
            e.addEventListener(`dblclick`, dblclick);
            let n = 0;
            let r;
            function simDblclick(e) {
                if (e.detail !== 1) {
                    r = e.detail;
                } else if (!(e.pointerType === `mouse` || e.sourceCapabilities && !e.sourceCapabilities.firesTouchEvents)) {
                    const i = getPropagationPath(e);
                    if (!i.some((e)=>e instanceof HTMLLabelElement && e.attributes.for) || i.some((e)=>e instanceof HTMLInputElement || e instanceof HTMLSelectElement)) {
                        const a = Date.now();
                        if (a - n <= ot) {
                            r++;
                            if (r === 2) {
                                dblclick(at(e));
                            }
                        } else {
                            r = 1;
                        }
                        n = a;
                    }
                }
            }
            e.addEventListener(`click`, simDblclick);
            return {
                dblclick,
                simDblclick
            };
        }
        function ct(e, t) {
            e.removeEventListener(`dblclick`, t.dblclick);
            e.removeEventListener(`click`, t.simDblclick);
        }
        const TRANSFORM = testProp([
            `transform`,
            `webkitTransform`,
            `OTransform`,
            `MozTransform`,
            `msTransform`
        ]);
        const TRANSITION = testProp([
            `webkitTransition`,
            `transition`,
            `OTransition`,
            `MozTransition`,
            `msTransition`
        ]);
        const TRANSITION_END = TRANSITION === `webkitTransition` || TRANSITION === `OTransition` ? `${TRANSITION}End` : `transitionend`;
        function get(e) {
            if (typeof e === `string`) {
                return document.getElementById(e);
            }
            return e;
        }
        function getStyle(e, t) {
            let n = e.style[t] || e.currentStyle && e.currentStyle[t];
            if ((!n || n === `auto`) && document.defaultView) {
                const r = document.defaultView.getComputedStyle(e, null);
                n = r ? r[t] : null;
            }
            if (n === `auto`) {
                return null;
            }
            return n;
        }
        function mt(e, t, n) {
            const r = document.createElement(e);
            r.className = t || ``;
            if (n) {
                n.appendChild(r);
            }
            return r;
        }
        function remove(e) {
            const e_parentNode = e.parentNode;
            if (e_parentNode) {
                e_parentNode.removeChild(e);
            }
        }
        function empty(e) {
            while(e.firstChild){
                e.removeChild(e.firstChild);
            }
        }
        function toFront(e) {
            const e_parentNode = e.parentNode;
            if (e_parentNode && e_parentNode.lastChild !== e) {
                e_parentNode.appendChild(e);
            }
        }
        function toBack(e) {
            const e_parentNode = e.parentNode;
            if (e_parentNode && e_parentNode.firstChild !== e) {
                e_parentNode.insertBefore(e, e_parentNode.firstChild);
            }
        }
        function hasClass(e, t) {
            if (e.classList !== undefined) {
                return e.classList.contains(t);
            }
            const n = getClass(e);
            return n.length > 0 && RegExp(`(^|\\s)${t}(\\s|\$)`).test(n);
        }
        function addClass(e, t) {
            if (e.classList !== undefined) {
                const n = splitWords(t);
                for(let r = 0, i = n.length; r < i; r++){
                    e.classList.add(n[r]);
                }
            } else if (!hasClass(e, t)) {
                const a = getClass(e);
                setClass(e, (a ? `${a} ` : ``) + t);
            }
        }
        function removeClass(e, t) {
            if (e.classList === undefined) {
                setClass(e, trim(` ${getClass(e)} `.replace(` ${t} `, ` `)));
            } else {
                e.classList.remove(t);
            }
        }
        function setClass(e, t) {
            if (e.className.baseVal === undefined) {
                e.className = t;
            } else {
                e.className.baseVal = t;
            }
        }
        function getClass(e) {
            if (e.correspondingElement) {
                e = e.correspondingElement;
            }
            if (e.className.baseVal === undefined) {
                return e.className;
            }
            return e.className.baseVal;
        }
        function setOpacity(e, t) {
            if (`opacity` in e.style) {
                e.style.opacity = t;
            } else if (`filter` in e.style) {
                Tt(e, t);
            }
        }
        function Tt(e, t) {
            let n = false;
            const r = `DXImageTransform.Microsoft.Alpha`;
            try {
                n = e.filters.item(r);
            } catch  {
                if (t === 1) {
                    return;
                }
            }
            t = Math.round(t * 100);
            if (n) {
                n.Enabled = t !== 100;
                n.Opacity = t;
            } else {
                e.style.filter += ` progid:${r}(opacity=${t})`;
            }
        }
        function testProp(e) {
            const style = document.documentElement.style;
            for(let n = 0; n < e.length; n++){
                if (e[n] in style) {
                    return e[n];
                }
            }
            return false;
        }
        function setTransform(e, t, n) {
            const r = t || new M(0, 0);
            e.style[TRANSFORM] = (He.ie3d ? `translate(${r.x}px,${r.y}px)` : `translate3d(${r.x}px,${r.y}px,0)`) + (n ? ` scale(${n})` : ``);
        }
        function setPosition(e, t) {
            e._leaflet_pos = t;
            if (He.any3d) {
                setTransform(e, t);
            } else {
                e.style.left = `${t.x}px`;
                e.style.top = `${t.y}px`;
            }
        }
        function kt(e) {
            return e._leaflet_pos || new M(0, 0);
        }
        let disableTextSelection;
        let enableTextSelection;
        let Mt;
        if (`onselectstart` in document) {
            disableTextSelection = function() {
                Ut(window, `selectstart`, preventDefault);
            };
            enableTextSelection = function() {
                Gt(window, `selectstart`, preventDefault);
            };
        } else {
            const Nt = testProp([
                `userSelect`,
                `WebkitUserSelect`,
                `OUserSelect`,
                `MozUserSelect`,
                `msUserSelect`
            ]);
            disableTextSelection = function() {
                if (Nt) {
                    const e = document.documentElement.style;
                    Mt = e[Nt];
                    e[Nt] = `none`;
                }
            };
            enableTextSelection = function() {
                if (Nt) {
                    document.documentElement.style[Nt] = Mt;
                    Mt = undefined;
                }
            };
        }
        function disableImageDrag() {
            Ut(window, `dragstart`, preventDefault);
        }
        function enableImageDrag() {
            Gt(window, `dragstart`, preventDefault);
        }
        let It;
        let Lt;
        function preventOutline(e) {
            while(e.tabIndex === -1){
                e = e.parentNode;
            }
            if (e.style) {
                restoreOutline();
                It = e;
                Lt = e.style.outlineStyle;
                e.style.outlineStyle = `none`;
                Ut(window, `keydown`, restoreOutline);
            }
        }
        function restoreOutline() {
            if (It) {
                It.style.outlineStyle = Lt;
                It = undefined;
                Lt = undefined;
                Gt(window, `keydown`, restoreOutline);
            }
        }
        function getSizedParentNode(e) {
            do {
                e = e.parentNode;
            }while ((!e.offsetWidth || !e.offsetHeight) && e !== document.body)
            return e;
        }
        function getScale(e) {
            const boundingClientRect = e.getBoundingClientRect();
            return {
                x: boundingClientRect.width / e.offsetWidth || 1,
                y: boundingClientRect.height / e.offsetHeight || 1,
                boundingClientRect
            };
        }
        const Ht = {
            __proto__: null,
            TRANSFORM,
            TRANSITION,
            TRANSITION_END,
            get,
            getStyle,
            create: mt,
            remove,
            empty,
            toFront,
            toBack,
            hasClass,
            addClass,
            removeClass,
            setClass,
            getClass,
            setOpacity,
            testProp,
            setTransform,
            setPosition,
            getPosition: kt,
            get disableTextSelection () {
                return disableTextSelection;
            },
            get enableTextSelection () {
                return enableTextSelection;
            },
            disableImageDrag,
            enableImageDrag,
            preventOutline,
            restoreOutline,
            getSizedParentNode,
            getScale
        };
        function Ut(e, t, n, r) {
            if (t && typeof t === `object`) {
                for(const i in t){
                    Jt(e, i, t[i], n);
                }
            } else {
                t = splitWords(t);
                for(let a = 0, o = t.length; a < o; a++){
                    Jt(e, t[a], n, r);
                }
            }
            return this;
        }
        var Wt = `_leaflet_events`;
        function Gt(e, t, n, r) {
            if (arguments.length === 1) {
                Kt(e);
                delete e[Wt];
            } else if (t && typeof t === `object`) {
                for(const i in t){
                    Yt(e, i, t[i], n);
                }
            } else {
                t = splitWords(t);
                if (arguments.length === 2) {
                    Kt(e, function(e) {
                        return indexOf(t, e) !== -1;
                    });
                } else {
                    for(let a = 0, o = t.length; a < o; a++){
                        Yt(e, t[a], n, r);
                    }
                }
            }
            return this;
        }
        function Kt(e, t) {
            for(const n in e[Wt]){
                const r = n.split(/\d/)[0];
                if (!t || t(r)) {
                    Yt(e, r, null, null, n);
                }
            }
        }
        var qt = {
            mouseenter: `mouseover`,
            mouseleave: `mouseout`,
            wheel: !(`onwheel` in window) && `mousewheel`
        };
        function Jt(e, t, n, r) {
            const i = t + stamp(n) + (r ? `_${stamp(r)}` : ``);
            if (e[Wt] && e[Wt][i]) {
                return this;
            }
            let a = function(t) {
                return n.call(r || e, t || window.event);
            };
            const s = a;
            if (!He.touchNative && He.pointer && t.indexOf(`touch`) === 0) {
                a = Ze(e, t, a);
            } else if (He.touch && t === `dblclick`) {
                a = st(e, a);
            } else if (`addEventListener` in e) {
                if (t === `touchstart` || t === `touchmove` || t === `wheel` || t === `mousewheel`) {
                    e.addEventListener(qt[t] || t, a, He.passiveEvents ? {
                        passive: false
                    } : false);
                } else if (t === `mouseenter` || t === `mouseleave`) {
                    a = function(t) {
                        t ||= window.event;
                        if (isExternalTarget(e, t)) {
                            s(t);
                        }
                    };
                    e.addEventListener(qt[t], a, false);
                } else {
                    e.addEventListener(t, s, false);
                }
            } else {
                e.attachEvent(`on${t}`, a);
            }
            e[Wt] = e[Wt] || {};
            e[Wt][i] = a;
        }
        function Yt(e, t, n, r, i) {
            i ||= t + stamp(n) + (r ? `_${stamp(r)}` : ``);
            const a = e[Wt] && e[Wt][i];
            if (!a) {
                return this;
            }
            if (!He.touchNative && He.pointer && t.indexOf(`touch`) === 0) {
                Qe(e, t, a);
            } else if (He.touch && t === `dblclick`) {
                ct(e, a);
            } else if (`removeEventListener` in e) {
                e.removeEventListener(qt[t] || t, a, false);
            } else {
                e.detachEvent(`on${t}`, a);
            }
            e[Wt][i] = null;
        }
        function stopPropagation(e) {
            if (e.stopPropagation) {
                e.stopPropagation();
            } else if (e.originalEvent) {
                e.originalEvent._stopped = true;
            } else {
                e.cancelBubble = true;
            }
            return this;
        }
        function disableScrollPropagation(e) {
            Jt(e, `wheel`, stopPropagation);
            return this;
        }
        function disableClickPropagation(e) {
            Ut(e, `mousedown touchstart dblclick contextmenu`, stopPropagation);
            e._leaflet_disable_click = true;
            return this;
        }
        function preventDefault(e) {
            if (e.preventDefault) {
                e.preventDefault();
            } else {
                e.returnValue = false;
            }
            return this;
        }
        function en(e) {
            preventDefault(e);
            stopPropagation(e);
            return this;
        }
        function getPropagationPath(e) {
            if (e.composedPath) {
                return e.composedPath();
            }
            const t = [];
            for(let n = e.target; n;){
                t.push(n);
                n = n.parentNode;
            }
            return t;
        }
        function getMousePosition(e, t) {
            if (!t) {
                return new M(e.clientX, e.clientY);
            }
            const n = getScale(t);
            const n_boundingClientRect = n.boundingClientRect;
            return new M((e.clientX - n_boundingClientRect.left) / n.x - t.clientLeft, (e.clientY - n_boundingClientRect.top) / n.y - t.clientTop);
        }
        const rn = He.linux && He.chrome ? window.devicePixelRatio : He.mac ? window.devicePixelRatio * 3 : window.devicePixelRatio > 0 ? 2 * window.devicePixelRatio : 1;
        function getWheelDelta(e) {
            if (He.edge) {
                return e.wheelDeltaY / 2;
            }
            if (e.deltaY && e.deltaMode === 0) {
                return -e.deltaY / rn;
            }
            if (e.deltaY && e.deltaMode === 1) {
                return -e.deltaY * 20;
            }
            if (e.deltaY && e.deltaMode === 2) {
                return -e.deltaY * 60;
            }
            if (e.deltaX || e.deltaZ) {
                return 0;
            }
            if (e.wheelDelta) {
                return (e.wheelDeltaY || e.wheelDelta) / 2;
            }
            if (e.detail && Math.abs(e.detail) < 32765) {
                return -e.detail * 20;
            }
            if (e.detail) {
                return e.detail / -32765 * 60;
            }
            return 0;
        }
        function isExternalTarget(e, { relatedTarget }) {
            if (!relatedTarget) {
                return true;
            }
            try {
                while(relatedTarget && relatedTarget !== e){
                    relatedTarget = relatedTarget.parentNode;
                }
            } catch  {
                return false;
            }
            return relatedTarget !== e;
        }
        const sn = {
            __proto__: null,
            on: Ut,
            off: Gt,
            stopPropagation,
            disableScrollPropagation,
            disableClickPropagation,
            preventDefault,
            stop: en,
            getPropagationPath,
            getMousePosition,
            getWheelDelta,
            isExternalTarget,
            addListener: Ut,
            removeListener: Gt
        };
        const cn = j.extend({
            run: function(e, t, n, r) {
                this.stop();
                this._el = e;
                this._inProgress = true;
                this._duration = n || 0.25;
                this._easeOutPower = 1 / Math.max(r || 0.5, 0.2);
                this._startPos = kt(e);
                this._offset = t.subtract(this._startPos);
                this._startTime = +new Date;
                this.fire(`start`);
                this._animate();
            },
            stop: function() {
                if (this._inProgress) {
                    this._step(true);
                    this._complete();
                }
            },
            _animate: function() {
                this._animId = requestAnimFrame(this._animate, this);
                this._step();
            },
            _step: function(e) {
                const t = +new Date - this._startTime;
                const n = this._duration * 1000;
                if (t < n) {
                    this._runFrame(this._easeOut(t / n), e);
                } else {
                    this._runFrame(1);
                    this._complete();
                }
            },
            _runFrame: function(e, t) {
                const n = this._startPos.add(this._offset.multiplyBy(e));
                if (t) {
                    n._round();
                }
                setPosition(this._el, n);
                this.fire(`step`);
            },
            _complete: function() {
                cancelAnimFrame(this._animId);
                this._inProgress = false;
                this.fire(`end`);
            },
            _easeOut: function(e) {
                return 1 - (1 - e) ** this._easeOutPower;
            }
        });
        const ln = j.extend({
            options: {
                crs,
                center: undefined,
                zoom: undefined,
                minZoom: undefined,
                maxZoom: undefined,
                layers: [],
                maxBounds: undefined,
                renderer: undefined,
                zoomAnimation: true,
                zoomAnimationThreshold: 4,
                fadeAnimation: true,
                markerZoomAnimation: true,
                transform3DLimit: 8388608,
                zoomSnap: 1,
                zoomDelta: 1,
                trackResize: true
            },
            initialize: function(e, t) {
                t = setOptions(this, t);
                this._handlers = [];
                this._layers = {};
                this._zoomBoundLayers = {};
                this._sizeChanged = true;
                this._initContainer(e);
                this._initLayout();
                this._onResize = bind(this._onResize, this);
                this._initEvents();
                if (t.maxBounds) {
                    this.setMaxBounds(t.maxBounds);
                }
                if (t.zoom !== undefined) {
                    this._zoom = this._limitZoom(t.zoom);
                }
                if (t.center && t.zoom !== undefined) {
                    this.setView(V(t.center), t.zoom, {
                        reset: true
                    });
                }
                this.callInitHooks();
                this._zoomAnimated = TRANSITION && He.any3d && !He.mobileOpera && this.options.zoomAnimation;
                if (this._zoomAnimated) {
                    this._createAnimProxy();
                    Ut(this._proxy, TRANSITION_END, this._catchTransitionEnd, this);
                }
                this._addLayers(this.options.layers);
            },
            setView: function(e, t, r) {
                t = t === undefined ? this._zoom : this._limitZoom(t);
                e = this._limitCenter(V(e), t, this.options.maxBounds);
                r ||= {};
                this._stop();
                if (this._loaded && !r.reset && r !== true && (r.animate !== undefined && (r.zoom = extend({
                    animate: r.animate
                }, r.zoom), r.pan = extend({
                    animate: r.animate,
                    duration: r.duration
                }, r.pan)), this._zoom === t ? this._tryAnimatedPan(e, r.pan) : this._tryAnimatedZoom && this._tryAnimatedZoom(e, t, r.zoom))) {
                    clearTimeout(this._sizeTimer);
                    return this;
                }
                this._resetView(e, t, r.pan && r.pan.noMoveStart);
                return this;
            },
            setZoom: function(e, t) {
                if (this._loaded) {
                    return this.setView(this.getCenter(), e, {
                        zoom: t
                    });
                }
                this._zoom = e;
                return this;
            },
            zoomIn: function(e, t) {
                e ||= He.any3d ? this.options.zoomDelta : 1;
                return this.setZoom(this._zoom + e, t);
            },
            zoomOut: function(e, t) {
                e ||= He.any3d ? this.options.zoomDelta : 1;
                return this.setZoom(this._zoom - e, t);
            },
            setZoomAround: function(e, t, n) {
                const r = this.getZoomScale(t);
                const i = this.getSize().divideBy(2);
                const a = (e instanceof M ? e : this.latLngToContainerPoint(e)).subtract(i).multiplyBy(1 - 1 / r);
                const o = this.containerPointToLatLng(i.add(a));
                return this.setView(o, t, {
                    zoom: n
                });
            },
            _getBoundsCenterZoom: function(e, t) {
                t ||= {};
                e = e.getBounds ? e.getBounds() : z(e);
                const n = P(t.paddingTopLeft || t.padding || [
                    0,
                    0
                ]);
                const r = P(t.paddingBottomRight || t.padding || [
                    0,
                    0
                ]);
                let i = this.getBoundsZoom(e, false, n.add(r));
                i = typeof t.maxZoom === `number` ? Math.min(t.maxZoom, i) : i;
                if (i === Infinity) {
                    return {
                        center: e.getCenter(),
                        zoom: i
                    };
                }
                const a = r.subtract(n).divideBy(2);
                const o = this.project(e.getSouthWest(), i);
                const s = this.project(e.getNorthEast(), i);
                return {
                    center: this.unproject(o.add(s).divideBy(2).add(a), i),
                    zoom: i
                };
            },
            fitBounds: function(e, t) {
                e = z(e);
                if (!e.isValid()) {
                    throw Error(`Bounds are not valid.`);
                }
                const n = this._getBoundsCenterZoom(e, t);
                return this.setView(n.center, n.zoom, t);
            },
            fitWorld: function(e) {
                return this.fitBounds([
                    [
                        -90,
                        -180
                    ],
                    [
                        90,
                        180
                    ]
                ], e);
            },
            panTo: function(e, pan) {
                return this.setView(e, this._zoom, {
                    pan
                });
            },
            panBy: function(e, t) {
                e = P(e).round();
                t ||= {};
                if (!e.x && !e.y) {
                    return this.fire(`moveend`);
                }
                if (t.animate !== true && !this.getSize().contains(e)) {
                    this._resetView(this.unproject(this.project(this.getCenter()).add(e)), this.getZoom());
                    return this;
                }
                if (!this._panAnim) {
                    this._panAnim = new cn;
                    this._panAnim.on({
                        step: this._onPanTransitionStep,
                        end: this._onPanTransitionEnd
                    }, this);
                }
                if (!t.noMoveStart) {
                    this.fire(`movestart`);
                }
                if (t.animate !== false) {
                    addClass(this._mapPane, `leaflet-pan-anim`);
                    const n = this._getMapPanePos().subtract(e).round();
                    this._panAnim.run(this._mapPane, n, t.duration || 0.25, t.easeLinearity);
                } else {
                    this._rawPanBy(e);
                    this.fire(`move`).fire(`moveend`);
                }
                return this;
            },
            flyTo: function(e, t, n) {
                n ||= {};
                if (n.animate === false || !He.any3d) {
                    return this.setView(e, t, n);
                }
                this._stop();
                const r = this.project(this.getCenter());
                const i = this.project(e);
                const a = this.getSize();
                const _zoom = this._zoom;
                e = V(e);
                t = t === undefined ? _zoom : t;
                const s = Math.max(a.x, a.y);
                const c = s * this.getZoomScale(_zoom, t);
                const l = i.distanceTo(r) || 1;
                const u = 1.42;
                const d = u * u;
                function f(e) {
                    const t = e ? -1 : 1;
                    const n = e ? c : s;
                    const r = (c * c - s * s + t * d * d * l * l) / (2 * n * d * l);
                    const i = Math.sqrt(r * r + 1) - r;
                    if (i < 1e-9) {
                        return -18;
                    }
                    return Math.log(i);
                }
                function p(e) {
                    return (Math.exp(e) - Math.exp(-e)) / 2;
                }
                function m(e) {
                    return (Math.exp(e) + Math.exp(-e)) / 2;
                }
                function h(e) {
                    return p(e) / m(e);
                }
                const g = f(0);
                function _(e) {
                    return s * (m(g) / m(g + u * e));
                }
                function v(e) {
                    return s * (m(g) * h(g + u * e) - p(g)) / d;
                }
                function y(e) {
                    return 1 - (1 - e) ** 1.5;
                }
                const b = Date.now();
                const x = (f(1) - g) / u;
                const S = n.duration ? 1000 * n.duration : 1000 * x * 0.8;
                function C() {
                    const n = (Date.now() - b) / S;
                    const a = y(n) * x;
                    if (n <= 1) {
                        this._flyToFrame = requestAnimFrame(C, this);
                        this._move(this.unproject(r.add(i.subtract(r).multiplyBy(v(a) / l)), _zoom), this.getScaleZoom(s / _(a), _zoom), {
                            flyTo: true
                        });
                    } else {
                        this._move(e, t)._moveEnd(true);
                    }
                }
                this._moveStart(true, n.noMoveStart);
                C.call(this);
                return this;
            },
            flyToBounds: function(e, t) {
                const n = this._getBoundsCenterZoom(e, t);
                return this.flyTo(n.center, n.zoom, t);
            },
            setMaxBounds: function(e) {
                e = z(e);
                if (this.listens(`moveend`, this._panInsideMaxBounds)) {
                    this.off(`moveend`, this._panInsideMaxBounds);
                }
                if (e.isValid()) {
                    this.options.maxBounds = e;
                    if (this._loaded) {
                        this._panInsideMaxBounds();
                    }
                    return this.on(`moveend`, this._panInsideMaxBounds);
                }
                this.options.maxBounds = null;
                return this;
            },
            setMinZoom: function(e) {
                const minZoom = this.options.minZoom;
                this.options.minZoom = e;
                if (this._loaded && minZoom !== e && (this.fire(`zoomlevelschange`), this.getZoom() < this.options.minZoom)) {
                    return this.setZoom(e);
                }
                return this;
            },
            setMaxZoom: function(e) {
                const maxZoom = this.options.maxZoom;
                this.options.maxZoom = e;
                if (this._loaded && maxZoom !== e && (this.fire(`zoomlevelschange`), this.getZoom() > this.options.maxZoom)) {
                    return this.setZoom(e);
                }
                return this;
            },
            panInsideBounds: function(e, t) {
                this._enforcingBounds = true;
                const n = this.getCenter();
                const r = this._limitCenter(n, this._zoom, z(e));
                if (!n.equals(r)) {
                    this.panTo(r, t);
                }
                this._enforcingBounds = false;
                return this;
            },
            panInside: function(e, t) {
                t ||= {};
                const n = P(t.paddingTopLeft || t.padding || [
                    0,
                    0
                ]);
                const r = P(t.paddingBottomRight || t.padding || [
                    0,
                    0
                ]);
                const i = this.project(this.getCenter());
                const a = this.project(e);
                const o = this.getPixelBounds();
                const s = I([
                    o.min.add(n),
                    o.max.subtract(r)
                ]);
                const c = s.getSize();
                if (!s.contains(a)) {
                    this._enforcingBounds = true;
                    const l = a.subtract(s.getCenter());
                    const u = s.extend(a).getSize().subtract(c);
                    i.x += l.x < 0 ? -u.x : u.x;
                    i.y += l.y < 0 ? -u.y : u.y;
                    this.panTo(this.unproject(i), t);
                    this._enforcingBounds = false;
                }
                return this;
            },
            invalidateSize: function(e) {
                if (!this._loaded) {
                    return this;
                }
                e = extend({
                    animate: false,
                    pan: true
                }, e === true ? {
                    animate: true
                } : e);
                const oldSize = this.getSize();
                this._sizeChanged = true;
                this._lastCenter = null;
                const newSize = this.getSize();
                const a = oldSize.divideBy(2).round();
                const o = newSize.divideBy(2).round();
                const s = a.subtract(o);
                if (!s.x && !s.y) {
                    return this;
                }
                if (e.animate && e.pan) {
                    this.panBy(s);
                } else {
                    if (e.pan) {
                        this._rawPanBy(s);
                    }
                    this.fire(`move`);
                    if (e.debounceMoveend) {
                        clearTimeout(this._sizeTimer);
                        this._sizeTimer = setTimeout(bind(this.fire, this, `moveend`), 200);
                    } else {
                        this.fire(`moveend`);
                    }
                }
                return this.fire(`resize`, {
                    oldSize,
                    newSize
                });
            },
            stop: function() {
                this.setZoom(this._limitZoom(this._zoom));
                if (!this.options.zoomSnap) {
                    this.fire(`viewreset`);
                }
                return this._stop();
            },
            locate: function(e) {
                e = this._locateOptions = extend({
                    timeout: 10000,
                    watch: false
                }, e);
                if (!(`geolocation` in navigator)) {
                    this._handleGeolocationError({
                        code: 0,
                        message: `Geolocation not supported.`
                    });
                    return this;
                }
                const t = bind(this._handleGeolocationResponse, this);
                const r = bind(this._handleGeolocationError, this);
                if (e.watch) {
                    this._locationWatchId = navigator.geolocation.watchPosition(t, r, e);
                } else {
                    navigator.geolocation.getCurrentPosition(t, r, e);
                }
                return this;
            },
            stopLocate: function() {
                if (navigator.geolocation && navigator.geolocation.clearWatch) {
                    navigator.geolocation.clearWatch(this._locationWatchId);
                }
                if (this._locateOptions) {
                    this._locateOptions.setView = false;
                }
                return this;
            },
            _handleGeolocationError: function(e) {
                if (this._container._leaflet_id) {
                    const code = e.code;
                    const n = e.message || (code === 1 ? `permission denied` : code === 2 ? `position unavailable` : `timeout`);
                    if (this._locateOptions.setView && !this._loaded) {
                        this.fitWorld();
                    }
                    this.fire(`locationerror`, {
                        code,
                        message: `Geolocation error: ${n}.`
                    });
                }
            },
            _handleGeolocationResponse: function(e) {
                if (this._container._leaflet_id) {
                    const t = e.coords.latitude;
                    const n = e.coords.longitude;
                    const r = new B(t, n);
                    const bounds = r.toBounds(e.coords.accuracy * 2);
                    const a = this._locateOptions;
                    if (a.setView) {
                        const o = this.getBoundsZoom(bounds);
                        this.setView(r, a.maxZoom ? Math.min(o, a.maxZoom) : o);
                    }
                    const s = {
                        latlng: r,
                        bounds,
                        timestamp: e.timestamp
                    };
                    for(const c in e.coords){
                        if (typeof e.coords[c] === `number`) {
                            s[c] = e.coords[c];
                        }
                    }
                    this.fire(`locationfound`, s);
                }
            },
            addHandler: function(e, t) {
                if (!t) {
                    return this;
                }
                const n = this[e] = new t(this);
                this._handlers.push(n);
                if (this.options[e]) {
                    n.enable();
                }
                return this;
            },
            remove: function() {
                this._initEvents(true);
                if (this.options.maxBounds) {
                    this.off(`moveend`, this._panInsideMaxBounds);
                }
                if (this._containerId !== this._container._leaflet_id) {
                    throw Error(`Map container is being reused by another instance`);
                }
                try {
                    delete this._container._leaflet_id;
                    delete this._containerId;
                } catch  {
                    this._container._leaflet_id = undefined;
                    this._containerId = undefined;
                }
                if (this._locationWatchId !== undefined) {
                    this.stopLocate();
                }
                this._stop();
                remove(this._mapPane);
                if (this._clearControlPos) {
                    this._clearControlPos();
                }
                this._resizeRequest &&= (cancelAnimFrame(this._resizeRequest), null);
                this._clearHandlers();
                if (this._loaded) {
                    this.fire(`unload`);
                }
                for(var e in this._layers){
                    this._layers[e].remove();
                }
                for(e in this._panes){
                    remove(this._panes[e]);
                }
                this._layers = [];
                this._panes = [];
                delete this._mapPane;
                delete this._renderer;
                return this;
            },
            createPane: function(e, t) {
                const n = mt(`div`, `leaflet-pane${e ? ` leaflet-${e.replace(`Pane`, ``)}-pane` : ``}`, t || this._mapPane);
                if (e) {
                    this._panes[e] = n;
                }
                return n;
            },
            getCenter: function() {
                this._checkIfLoaded();
                if (this._lastCenter && !this._moved()) {
                    return this._lastCenter.clone();
                }
                return this.layerPointToLatLng(this._getCenterLayerPoint());
            },
            getZoom: function() {
                return this._zoom;
            },
            getBounds: function() {
                const e = this.getPixelBounds();
                return new R(this.unproject(e.getBottomLeft()), this.unproject(e.getTopRight()));
            },
            getMinZoom: function() {
                if (this.options.minZoom === undefined) {
                    return this._layersMinZoom || 0;
                }
                return this.options.minZoom;
            },
            getMaxZoom: function() {
                if (this.options.maxZoom === undefined) {
                    if (this._layersMaxZoom === undefined) {
                        return Infinity;
                    }
                    return this._layersMaxZoom;
                }
                return this.options.maxZoom;
            },
            getBoundsZoom: function(e, t, n) {
                e = z(e);
                n = P(n || [
                    0,
                    0
                ]);
                let r = this.getZoom() || 0;
                const i = this.getMinZoom();
                const a = this.getMaxZoom();
                const o = e.getNorthWest();
                const s = e.getSouthEast();
                const c = this.getSize().subtract(n);
                const l = I(this.project(s, r), this.project(o, r)).getSize();
                const u = He.any3d ? this.options.zoomSnap : 1;
                const d = c.x / l.x;
                const f = c.y / l.y;
                const p = t ? Math.max(d, f) : Math.min(d, f);
                r = this.getScaleZoom(p, r);
                if (u) {
                    r = Math.round(r / (u / 100)) * (u / 100);
                    r = t ? Math.ceil(r / u) * u : Math.floor(r / u) * u;
                }
                return Math.max(i, Math.min(a, r));
            },
            getSize: function() {
                if (!this._size || this._sizeChanged) {
                    this._size = new M(this._container.clientWidth || 0, this._container.clientHeight || 0);
                    this._sizeChanged = false;
                }
                return this._size.clone();
            },
            getPixelBounds: function(e, t) {
                const n = this._getTopLeftPoint(e, t);
                return new F(n, n.add(this.getSize()));
            },
            getPixelOrigin: function() {
                this._checkIfLoaded();
                return this._pixelOrigin;
            },
            getPixelWorldBounds: function(e) {
                return this.options.crs.getProjectedBounds(e === undefined ? this.getZoom() : e);
            },
            getPane: function(e) {
                if (typeof e === `string`) {
                    return this._panes[e];
                }
                return e;
            },
            getPanes: function() {
                return this._panes;
            },
            getContainer: function() {
                return this._container;
            },
            getZoomScale: function(e, t) {
                const crs = this.options.crs;
                t = t === undefined ? this._zoom : t;
                return crs.scale(e) / crs.scale(t);
            },
            getScaleZoom: function(e, t) {
                const crs = this.options.crs;
                t = t === undefined ? this._zoom : t;
                const r = crs.zoom(e * crs.scale(t));
                if (isNaN(r)) {
                    return Infinity;
                }
                return r;
            },
            project: function(e, t) {
                t = t === undefined ? this._zoom : t;
                return this.options.crs.latLngToPoint(V(e), t);
            },
            unproject: function(e, t) {
                t = t === undefined ? this._zoom : t;
                return this.options.crs.pointToLatLng(P(e), t);
            },
            layerPointToLatLng: function(e) {
                const t = P(e).add(this.getPixelOrigin());
                return this.unproject(t);
            },
            latLngToLayerPoint: function(e) {
                return this.project(V(e))._round()._subtract(this.getPixelOrigin());
            },
            wrapLatLng: function(e) {
                return this.options.crs.wrapLatLng(V(e));
            },
            wrapLatLngBounds: function(e) {
                return this.options.crs.wrapLatLngBounds(z(e));
            },
            distance: function(e, t) {
                return this.options.crs.distance(V(e), V(t));
            },
            containerPointToLayerPoint: function(e) {
                return P(e).subtract(this._getMapPanePos());
            },
            layerPointToContainerPoint: function(e) {
                return P(e).add(this._getMapPanePos());
            },
            containerPointToLatLng: function(e) {
                const t = this.containerPointToLayerPoint(P(e));
                return this.layerPointToLatLng(t);
            },
            latLngToContainerPoint: function(e) {
                return this.layerPointToContainerPoint(this.latLngToLayerPoint(V(e)));
            },
            mouseEventToContainerPoint: function(e) {
                return getMousePosition(e, this._container);
            },
            mouseEventToLayerPoint: function(e) {
                return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(e));
            },
            mouseEventToLatLng: function(e) {
                return this.layerPointToLatLng(this.mouseEventToLayerPoint(e));
            },
            _initContainer: function(e) {
                const t = this._container = get(e);
                if (!t) {
                    throw Error(`Map container not found.`);
                }
                if (t._leaflet_id) {
                    throw Error(`Map container is already initialized.`);
                }
                Ut(t, `scroll`, this._onScroll, this);
                this._containerId = stamp(t);
            },
            _initLayout: function() {
                const _container = this._container;
                this._fadeAnimated = this.options.fadeAnimation && He.any3d;
                addClass(_container, `leaflet-container${He.touch ? ` leaflet-touch` : ``}${He.retina ? ` leaflet-retina` : ``}${He.ielt9 ? ` leaflet-oldie` : ``}${He.safari ? ` leaflet-safari` : ``}${this._fadeAnimated ? ` leaflet-fade-anim` : ``}`);
                const t = getStyle(_container, `position`);
                if (t !== `absolute` && t !== `relative` && t !== `fixed` && t !== `sticky`) {
                    _container.style.position = `relative`;
                }
                this._initPanes();
                if (this._initControlPos) {
                    this._initControlPos();
                }
            },
            _initPanes: function() {
                const e = this._panes = {};
                this._paneRenderers = {};
                this._mapPane = this.createPane(`mapPane`, this._container);
                setPosition(this._mapPane, new M(0, 0));
                this.createPane(`tilePane`);
                this.createPane(`overlayPane`);
                this.createPane(`shadowPane`);
                this.createPane(`markerPane`);
                this.createPane(`tooltipPane`);
                this.createPane(`popupPane`);
                if (!this.options.markerZoomAnimation) {
                    addClass(e.markerPane, `leaflet-zoom-hide`);
                    addClass(e.shadowPane, `leaflet-zoom-hide`);
                }
            },
            _resetView: function(e, t, n) {
                setPosition(this._mapPane, new M(0, 0));
                const r = !this._loaded;
                this._loaded = true;
                t = this._limitZoom(t);
                this.fire(`viewprereset`);
                const i = this._zoom !== t;
                this._moveStart(i, n)._move(e, t)._moveEnd(i);
                this.fire(`viewreset`);
                if (r) {
                    this.fire(`load`);
                }
            },
            _moveStart: function(e, t) {
                if (e) {
                    this.fire(`zoomstart`);
                }
                if (!t) {
                    this.fire(`movestart`);
                }
                return this;
            },
            _move: function(e, t = this._zoom, n, r) {
                const i = this._zoom !== t;
                this._zoom = t;
                this._lastCenter = e;
                this._pixelOrigin = this._getNewPixelOrigin(e);
                if (r) {
                    if (n && n.pinch) {
                        this.fire(`zoom`, n);
                    }
                } else {
                    if (i || n && n.pinch) {
                        this.fire(`zoom`, n);
                    }
                    this.fire(`move`, n);
                }
                return this;
            },
            _moveEnd: function(e) {
                if (e) {
                    this.fire(`zoomend`);
                }
                return this.fire(`moveend`);
            },
            _stop: function() {
                cancelAnimFrame(this._flyToFrame);
                if (this._panAnim) {
                    this._panAnim.stop();
                }
                return this;
            },
            _rawPanBy: function(e) {
                setPosition(this._mapPane, this._getMapPanePos().subtract(e));
            },
            _getZoomSpan: function() {
                return this.getMaxZoom() - this.getMinZoom();
            },
            _panInsideMaxBounds: function() {
                if (!this._enforcingBounds) {
                    this.panInsideBounds(this.options.maxBounds);
                }
            },
            _checkIfLoaded: function() {
                if (!this._loaded) {
                    throw Error(`Set map center and zoom first.`);
                }
            },
            _initEvents: function(e) {
                this._targets = {};
                this._targets[stamp(this._container)] = this;
                const t = e ? Gt : Ut;
                t(this._container, `click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup`, this._handleDOMEvent, this);
                if (this.options.trackResize) {
                    t(window, `resize`, this._onResize, this);
                }
                if (He.any3d && this.options.transform3DLimit) {
                    (e ? this.off : this.on).call(this, `moveend`, this._onMoveEnd);
                }
            },
            _onResize: function() {
                cancelAnimFrame(this._resizeRequest);
                this._resizeRequest = requestAnimFrame(function() {
                    this.invalidateSize({
                        debounceMoveend: true
                    });
                }, this);
            },
            _onScroll: function() {
                this._container.scrollTop = 0;
                this._container.scrollLeft = 0;
            },
            _onMoveEnd: function() {
                const e = this._getMapPanePos();
                if (Math.max(Math.abs(e.x), Math.abs(e.y)) >= this.options.transform3DLimit) {
                    this._resetView(this.getCenter(), this.getZoom());
                }
            },
            _findEventTargets: function(e, t) {
                let n = [];
                let r;
                const i = t === `mouseout` || t === `mouseover`;
                let s = false;
                for(let a = e.target || e.srcElement; a;){
                    r = this._targets[stamp(a)];
                    if (r && (t === `click` || t === `preclick`) && this._draggableMoved(r)) {
                        s = true;
                        break;
                    }
                    if (r && r.listens(t, true) && (i && !isExternalTarget(a, e) || (n.push(r), i)) || a === this._container) {
                        break;
                    }
                    a = a.parentNode;
                }
                if (!n.length && !s && !i && this.listens(t, true)) {
                    n = [
                        this
                    ];
                }
                return n;
            },
            _isClickDisabled: function(e) {
                while(e && e !== this._container){
                    if (e._leaflet_disable_click) {
                        return true;
                    }
                    e = e.parentNode;
                }
            },
            _handleDOMEvent: function(e) {
                const t = e.target || e.srcElement;
                if (!(!this._loaded || t._leaflet_disable_events || e.type === `click` && this._isClickDisabled(t))) {
                    const n = e.type;
                    if (n === `mousedown`) {
                        preventOutline(t);
                    }
                    this._fireDOMEvent(e, n);
                }
            },
            _mouseEvents: [
                `click`,
                `dblclick`,
                `mouseover`,
                `mouseout`,
                `contextmenu`
            ],
            _fireDOMEvent: function(originalEvent, t, r) {
                if (originalEvent.type === `click`) {
                    const i = extend({}, originalEvent);
                    i.type = `preclick`;
                    this._fireDOMEvent(i, i.type, r);
                }
                let a = this._findEventTargets(originalEvent, t);
                if (r) {
                    const o = [];
                    for(var s = 0; s < r.length; s++){
                        if (r[s].listens(t, true)) {
                            o.push(r[s]);
                        }
                    }
                    a = o.concat(a);
                }
                if (a.length) {
                    if (t === `contextmenu`) {
                        preventDefault(originalEvent);
                    }
                    const c = a[0];
                    const l = {
                        originalEvent
                    };
                    if (originalEvent.type !== `keypress` && originalEvent.type !== `keydown` && originalEvent.type !== `keyup`) {
                        const u = c.getLatLng && (!c._radius || c._radius <= 10);
                        l.containerPoint = u ? this.latLngToContainerPoint(c.getLatLng()) : this.mouseEventToContainerPoint(originalEvent);
                        l.layerPoint = this.containerPointToLayerPoint(l.containerPoint);
                        l.latlng = u ? c.getLatLng() : this.layerPointToLatLng(l.layerPoint);
                    }
                    for(s = 0; s < a.length; s++){
                        a[s].fire(t, l, true);
                        if (l.originalEvent._stopped || a[s].options.bubblingMouseEvents === false && indexOf(this._mouseEvents, t) !== -1) {
                            return;
                        }
                    }
                }
            },
            _draggableMoved: function(e) {
                e = e.dragging && e.dragging.enabled() ? e : this;
                return e.dragging && e.dragging.moved() || this.boxZoom && this.boxZoom.moved();
            },
            _clearHandlers: function() {
                for(let e = 0, t = this._handlers.length; e < t; e++){
                    this._handlers[e].disable();
                }
            },
            whenReady: function(e, t) {
                if (this._loaded) {
                    e.call(t || this, {
                        target: this
                    });
                } else {
                    this.on(`load`, e, t);
                }
                return this;
            },
            _getMapPanePos: function() {
                return kt(this._mapPane) || new M(0, 0);
            },
            _moved: function() {
                const e = this._getMapPanePos();
                return e && !e.equals([
                    0,
                    0
                ]);
            },
            _getTopLeftPoint: function(e, t) {
                return (e && t !== undefined ? this._getNewPixelOrigin(e, t) : this.getPixelOrigin()).subtract(this._getMapPanePos());
            },
            _getNewPixelOrigin: function(e, t) {
                const n = this.getSize()._divideBy(2);
                return this.project(e, t)._subtract(n)._add(this._getMapPanePos())._round();
            },
            _latLngToNewLayerPoint: function(e, t, n) {
                const r = this._getNewPixelOrigin(n, t);
                return this.project(e, t)._subtract(r);
            },
            _latLngBoundsToNewLayerBounds: function(e, t, n) {
                const r = this._getNewPixelOrigin(n, t);
                return I([
                    this.project(e.getSouthWest(), t)._subtract(r),
                    this.project(e.getNorthWest(), t)._subtract(r),
                    this.project(e.getSouthEast(), t)._subtract(r),
                    this.project(e.getNorthEast(), t)._subtract(r)
                ]);
            },
            _getCenterLayerPoint: function() {
                return this.containerPointToLayerPoint(this.getSize()._divideBy(2));
            },
            _getCenterOffset: function(e) {
                return this.latLngToLayerPoint(e).subtract(this._getCenterLayerPoint());
            },
            _limitCenter: function(e, t, n) {
                if (!n) {
                    return e;
                }
                const r = this.project(e, t);
                const i = this.getSize().divideBy(2);
                const a = new F(r.subtract(i), r.add(i));
                const o = this._getBoundsOffset(a, n, t);
                if (Math.abs(o.x) <= 1 && Math.abs(o.y) <= 1) {
                    return e;
                }
                return this.unproject(r.add(o), t);
            },
            _limitOffset: function(e, t) {
                if (!t) {
                    return e;
                }
                const n = this.getPixelBounds();
                const r = new F(n.min.add(e), n.max.add(e));
                return e.add(this._getBoundsOffset(r, t));
            },
            _getBoundsOffset: function(e, t, n) {
                const r = I(this.project(t.getNorthEast(), n), this.project(t.getSouthWest(), n));
                const i = r.min.subtract(e.min);
                const a = r.max.subtract(e.max);
                return new M(this._rebound(i.x, -a.x), this._rebound(i.y, -a.y));
            },
            _rebound: function(e, t) {
                if (e + t > 0) {
                    return Math.round(e - t) / 2;
                }
                return Math.max(0, Math.ceil(e)) - Math.max(0, Math.floor(t));
            },
            _limitZoom: function(e) {
                const t = this.getMinZoom();
                const n = this.getMaxZoom();
                const r = He.any3d ? this.options.zoomSnap : 1;
                if (r) {
                    e = Math.round(e / r) * r;
                }
                return Math.max(t, Math.min(n, e));
            },
            _onPanTransitionStep: function() {
                this.fire(`move`);
            },
            _onPanTransitionEnd: function() {
                removeClass(this._mapPane, `leaflet-pan-anim`);
                this.fire(`moveend`);
            },
            _tryAnimatedPan: function(e, t) {
                const n = this._getCenterOffset(e)._trunc();
                if ((t && t.animate) !== true && !this.getSize().contains(n)) {
                    return false;
                }
                this.panBy(n, t);
                return true;
            },
            _createAnimProxy: function() {
                const e = this._proxy = mt(`div`, `leaflet-proxy leaflet-zoom-animated`);
                this._panes.mapPane.appendChild(e);
                this.on(`zoomanim`, function(e) {
                    const t = TRANSFORM;
                    const n = this._proxy.style[t];
                    setTransform(this._proxy, this.project(e.center, e.zoom), this.getZoomScale(e.zoom, 1));
                    if (n === this._proxy.style[t] && this._animatingZoom) {
                        this._onZoomTransitionEnd();
                    }
                }, this);
                this.on(`load moveend`, this._animMoveEnd, this);
                this._on(`unload`, this._destroyAnimProxy, this);
            },
            _destroyAnimProxy: function() {
                remove(this._proxy);
                this.off(`load moveend`, this._animMoveEnd, this);
                delete this._proxy;
            },
            _animMoveEnd: function() {
                const e = this.getCenter();
                const t = this.getZoom();
                setTransform(this._proxy, this.project(e, t), this.getZoomScale(t, 1));
            },
            _catchTransitionEnd: function(e) {
                if (this._animatingZoom && e.propertyName.indexOf(`transform`) >= 0) {
                    this._onZoomTransitionEnd();
                }
            },
            _nothingToAnimate: function() {
                return !this._container.getElementsByClassName(`leaflet-zoom-animated`).length;
            },
            _tryAnimatedZoom: function(e, t, n) {
                if (this._animatingZoom) {
                    return true;
                }
                n ||= {};
                if (!this._zoomAnimated || n.animate === false || this._nothingToAnimate() || Math.abs(t - this._zoom) > this.options.zoomAnimationThreshold) {
                    return false;
                }
                const r = this.getZoomScale(t);
                const i = this._getCenterOffset(e)._divideBy(1 - 1 / r);
                if (n.animate !== true && !this.getSize().contains(i)) {
                    return false;
                }
                requestAnimFrame(function() {
                    this._moveStart(true, n.noMoveStart || false)._animateZoom(e, t, true);
                }, this);
                return true;
            },
            _animateZoom: function(e, t, n, noUpdate) {
                if (this._mapPane) {
                    if (n) {
                        this._animatingZoom = true;
                        this._animateToCenter = e;
                        this._animateToZoom = t;
                        addClass(this._mapPane, `leaflet-zoom-anim`);
                    }
                    this.fire(`zoomanim`, {
                        center: e,
                        zoom: t,
                        noUpdate
                    });
                    this._tempFireZoomEvent ||= this._zoom !== this._animateToZoom;
                    this._move(this._animateToCenter, this._animateToZoom, undefined, true);
                    setTimeout(bind(this._onZoomTransitionEnd, this), 250);
                }
            },
            _onZoomTransitionEnd: function() {
                if (this._animatingZoom) {
                    if (this._mapPane) {
                        removeClass(this._mapPane, `leaflet-zoom-anim`);
                    }
                    this._animatingZoom = false;
                    this._move(this._animateToCenter, this._animateToZoom, undefined, true);
                    if (this._tempFireZoomEvent) {
                        this.fire(`zoom`);
                    }
                    delete this._tempFireZoomEvent;
                    this.fire(`move`);
                    this._moveEnd(true);
                }
            }
        });
        function un(e, t) {
            return new ln(e, t);
        }
        const dn = O.extend({
            options: {
                position: `topright`
            },
            initialize: function(e) {
                setOptions(this, e);
            },
            getPosition: function() {
                return this.options.position;
            },
            setPosition: function(e) {
                const _map = this._map;
                if (_map) {
                    _map.removeControl(this);
                }
                this.options.position = e;
                if (_map) {
                    _map.addControl(this);
                }
                return this;
            },
            getContainer: function() {
                return this._container;
            },
            addTo: function(e) {
                this.remove();
                this._map = e;
                const t = this._container = this.onAdd(e);
                const n = this.getPosition();
                const r = e._controlCorners[n];
                addClass(t, `leaflet-control`);
                if (n.indexOf(`bottom`) === -1) {
                    r.appendChild(t);
                } else {
                    r.insertBefore(t, r.firstChild);
                }
                this._map.on(`unload`, this.remove, this);
                return this;
            },
            remove: function() {
                this._map &&= (remove(this._container), this.onRemove && this.onRemove(this._map), this._map.off(`unload`, this.remove, this), null);
                return this;
            },
            _refocusOnMap: function(e) {
                if (this._map && e && e.screenX > 0 && e.screenY > 0) {
                    this._map.getContainer().focus();
                }
            }
        });
        const fn = function(e) {
            return new dn(e);
        };
        ln.include({
            addControl: function(e) {
                e.addTo(this);
                return this;
            },
            removeControl: function(e) {
                e.remove();
                return this;
            },
            _initControlPos: function() {
                const e = this._controlCorners = {};
                const t = `leaflet-`;
                const n = this._controlContainer = mt(`div`, `${t}control-container`, this._container);
                function r(r, i) {
                    const a = `${t + r} ${t}${i}`;
                    e[r + i] = mt(`div`, a, n);
                }
                r(`top`, `left`);
                r(`top`, `right`);
                r(`bottom`, `left`);
                r(`bottom`, `right`);
            },
            _clearControlPos: function() {
                for(const e in this._controlCorners){
                    remove(this._controlCorners[e]);
                }
                remove(this._controlContainer);
                delete this._controlCorners;
                delete this._controlContainer;
            }
        });
        const pn = dn.extend({
            options: {
                collapsed: true,
                position: `topright`,
                autoZIndex: true,
                hideSingleBase: false,
                sortLayers: false,
                sortFunction: function(e, t, n, r) {
                    if (n < r) {
                        return -1;
                    }
                    return +(r < n);
                }
            },
            initialize: function(e, t, n) {
                setOptions(this, n);
                this._layerControlInputs = [];
                this._layers = [];
                this._lastZIndex = 0;
                this._handlingClick = false;
                this._preventClick = false;
                for(var r in e){
                    this._addLayer(e[r], r);
                }
                for(r in t){
                    this._addLayer(t[r], r, true);
                }
            },
            onAdd: function(e) {
                this._initLayout();
                this._update();
                this._map = e;
                e.on(`zoomend`, this._checkDisabledLayers, this);
                for(let t = 0; t < this._layers.length; t++){
                    this._layers[t].layer.on(`add remove`, this._onLayerChange, this);
                }
                return this._container;
            },
            addTo: function(e) {
                dn.prototype.addTo.call(this, e);
                return this._expandIfNotCollapsed();
            },
            onRemove: function() {
                this._map.off(`zoomend`, this._checkDisabledLayers, this);
                for(let e = 0; e < this._layers.length; e++){
                    this._layers[e].layer.off(`add remove`, this._onLayerChange, this);
                }
            },
            addBaseLayer: function(e, t) {
                this._addLayer(e, t);
                if (this._map) {
                    return this._update();
                }
                return this;
            },
            addOverlay: function(e, t) {
                this._addLayer(e, t, true);
                if (this._map) {
                    return this._update();
                }
                return this;
            },
            removeLayer: function(e) {
                e.off(`add remove`, this._onLayerChange, this);
                const t = this._getLayer(stamp(e));
                if (t) {
                    this._layers.splice(this._layers.indexOf(t), 1);
                }
                if (this._map) {
                    return this._update();
                }
                return this;
            },
            expand: function() {
                addClass(this._container, `leaflet-control-layers-expanded`);
                this._section.style.height = null;
                const e = this._map.getSize().y - (this._container.offsetTop + 50);
                if (e < this._section.clientHeight) {
                    addClass(this._section, `leaflet-control-layers-scrollbar`);
                    this._section.style.height = `${e}px`;
                } else {
                    removeClass(this._section, `leaflet-control-layers-scrollbar`);
                }
                this._checkDisabledLayers();
                return this;
            },
            collapse: function() {
                removeClass(this._container, `leaflet-control-layers-expanded`);
                return this;
            },
            _initLayout: function() {
                const e = `leaflet-control-layers`;
                const t = this._container = mt(`div`, e);
                const collapsed = this.options.collapsed;
                t.setAttribute(`aria-haspopup`, true);
                disableClickPropagation(t);
                disableScrollPropagation(t);
                const r = this._section = mt(`section`, `${e}-list`);
                if (collapsed) {
                    this._map.on(`click`, this.collapse, this);
                    Ut(t, {
                        mouseenter: this._expandSafely,
                        mouseleave: this.collapse
                    }, this);
                }
                const i = this._layersLink = mt(`a`, `${e}-toggle`, t);
                i.href = `#`;
                i.title = `Layers`;
                i.setAttribute(`role`, `button`);
                Ut(i, {
                    keydown: function(e) {
                        if (e.keyCode === 13) {
                            this._expandSafely();
                        }
                    },
                    click: function(e) {
                        preventDefault(e);
                        this._expandSafely();
                    }
                }, this);
                if (!collapsed) {
                    this.expand();
                }
                this._baseLayersList = mt(`div`, `${e}-base`, r);
                this._separator = mt(`div`, `${e}-separator`, r);
                this._overlaysList = mt(`div`, `${e}-overlays`, r);
                t.appendChild(r);
            },
            _getLayer: function(e) {
                for(let t = 0; t < this._layers.length; t++){
                    if (this._layers[t] && stamp(this._layers[t].layer) === e) {
                        return this._layers[t];
                    }
                }
            },
            _addLayer: function(e, t, overlay) {
                if (this._map) {
                    e.on(`add remove`, this._onLayerChange, this);
                }
                this._layers.push({
                    layer: e,
                    name: t,
                    overlay
                });
                if (this.options.sortLayers) {
                    this._layers.sort(bind(function(e, t) {
                        return this.options.sortFunction(e.layer, t.layer, e.name, t.name);
                    }, this));
                }
                if (this.options.autoZIndex && e.setZIndex) {
                    this._lastZIndex++;
                    e.setZIndex(this._lastZIndex);
                }
                this._expandIfNotCollapsed();
            },
            _update: function() {
                if (!this._container) {
                    return this;
                }
                empty(this._baseLayersList);
                empty(this._overlaysList);
                this._layerControlInputs = [];
                let e;
                let t;
                let n;
                let r;
                let i = 0;
                for(n = 0; n < this._layers.length; n++){
                    r = this._layers[n];
                    this._addItem(r);
                    t ||= r.overlay;
                    e ||= !r.overlay;
                    i += +!r.overlay;
                }
                if (this.options.hideSingleBase) {
                    e &&= i > 1;
                    this._baseLayersList.style.display = e ? `` : `none`;
                }
                this._separator.style.display = t && e ? `` : `none`;
                return this;
            },
            _onLayerChange: function(e) {
                if (!this._handlingClick) {
                    this._update();
                }
                const t = this._getLayer(stamp(e.target));
                const n = t.overlay ? e.type === `add` ? `overlayadd` : `overlayremove` : e.type === `add` ? `baselayerchange` : null;
                if (n) {
                    this._map.fire(n, t);
                }
            },
            _createRadioElement: function(e, t) {
                const n = `<input type="radio" class="leaflet-control-layers-selector" name="${e}"${t ? ` checked="checked"` : ``}/>`;
                const divElement = document.createElement(`div`);
                divElement.innerHTML = n;
                return divElement.firstChild;
            },
            _addItem: function(e) {
                const labelElement = document.createElement(`label`);
                const n = this._map.hasLayer(e.layer);
                let r;
                if (e.overlay) {
                    r = document.createElement(`input`);
                    r.type = `checkbox`;
                    r.className = `leaflet-control-layers-selector`;
                    r.defaultChecked = n;
                } else {
                    r = this._createRadioElement(`leaflet-base-layers_${stamp(this)}`, n);
                }
                this._layerControlInputs.push(r);
                r.layerId = stamp(e.layer);
                Ut(r, `click`, this._onInputClick, this);
                const spanElement = document.createElement(`span`);
                spanElement.innerHTML = ` ${e.name}`;
                const spanElement_1 = document.createElement(`span`);
                labelElement.appendChild(spanElement_1);
                spanElement_1.appendChild(r);
                spanElement_1.appendChild(spanElement);
                (e.overlay ? this._overlaysList : this._baseLayersList).appendChild(labelElement);
                this._checkDisabledLayers();
                return labelElement;
            },
            _onInputClick: function() {
                if (!this._preventClick) {
                    const e = this._layerControlInputs;
                    let t;
                    let n;
                    const r = [];
                    const i = [];
                    this._handlingClick = true;
                    for(var a = e.length - 1; a >= 0; a--){
                        t = e[a];
                        n = this._getLayer(t.layerId).layer;
                        if (t.checked) {
                            r.push(n);
                        } else if (!t.checked) {
                            i.push(n);
                        }
                    }
                    for(a = 0; a < i.length; a++){
                        if (this._map.hasLayer(i[a])) {
                            this._map.removeLayer(i[a]);
                        }
                    }
                    for(a = 0; a < r.length; a++){
                        if (!this._map.hasLayer(r[a])) {
                            this._map.addLayer(r[a]);
                        }
                    }
                    this._handlingClick = false;
                    this._refocusOnMap();
                }
            },
            _checkDisabledLayers: function() {
                const _layerControlInputs = this._layerControlInputs;
                let t;
                let n;
                const r = this._map.getZoom();
                for(let i = _layerControlInputs.length - 1; i >= 0; i--){
                    t = _layerControlInputs[i];
                    n = this._getLayer(t.layerId).layer;
                    t.disabled = n.options.minZoom !== undefined && r < n.options.minZoom || n.options.maxZoom !== undefined && r > n.options.maxZoom;
                }
            },
            _expandIfNotCollapsed: function() {
                if (this._map && !this.options.collapsed) {
                    this.expand();
                }
                return this;
            },
            _expandSafely: function() {
                const _section = this._section;
                this._preventClick = true;
                Ut(_section, `click`, preventDefault);
                this.expand();
                const _this = this;
                setTimeout(()=>{
                    Gt(_section, `click`, preventDefault);
                    _this._preventClick = false;
                });
            }
        });
        const mn = function(e, t, n) {
            return new pn(e, t, n);
        };
        const hn = dn.extend({
            options: {
                position: `topleft`,
                zoomInText: `<span aria-hidden="true">+</span>`,
                zoomInTitle: `Zoom in`,
                zoomOutText: `<span aria-hidden="true">&#x2212;</span>`,
                zoomOutTitle: `Zoom out`
            },
            onAdd: function(e) {
                const t = `leaflet-control-zoom`;
                const n = mt(`div`, `${t} leaflet-bar`);
                const options = this.options;
                this._zoomInButton = this._createButton(options.zoomInText, options.zoomInTitle, `${t}-in`, n, this._zoomIn);
                this._zoomOutButton = this._createButton(options.zoomOutText, options.zoomOutTitle, `${t}-out`, n, this._zoomOut);
                this._updateDisabled();
                e.on(`zoomend zoomlevelschange`, this._updateDisabled, this);
                return n;
            },
            onRemove: function(e) {
                e.off(`zoomend zoomlevelschange`, this._updateDisabled, this);
            },
            disable: function() {
                this._disabled = true;
                this._updateDisabled();
                return this;
            },
            enable: function() {
                this._disabled = false;
                this._updateDisabled();
                return this;
            },
            _zoomIn: function(e) {
                if (!this._disabled && this._map._zoom < this._map.getMaxZoom()) {
                    this._map.zoomIn(this._map.options.zoomDelta * (e.shiftKey ? 3 : 1));
                }
            },
            _zoomOut: function(e) {
                if (!this._disabled && this._map._zoom > this._map.getMinZoom()) {
                    this._map.zoomOut(this._map.options.zoomDelta * (e.shiftKey ? 3 : 1));
                }
            },
            _createButton: function(e, t, n, r, i) {
                const a = mt(`a`, n, r);
                a.innerHTML = e;
                a.href = `#`;
                a.title = t;
                a.setAttribute(`role`, `button`);
                a.setAttribute(`aria-label`, t);
                disableClickPropagation(a);
                Ut(a, `click`, en);
                Ut(a, `click`, i, this);
                Ut(a, `click`, this._refocusOnMap, this);
                return a;
            },
            _updateDisabled: function() {
                const _map = this._map;
                const t = `leaflet-disabled`;
                removeClass(this._zoomInButton, t);
                removeClass(this._zoomOutButton, t);
                this._zoomInButton.setAttribute(`aria-disabled`, `false`);
                this._zoomOutButton.setAttribute(`aria-disabled`, `false`);
                if (this._disabled || _map._zoom === _map.getMinZoom()) {
                    addClass(this._zoomOutButton, t);
                    this._zoomOutButton.setAttribute(`aria-disabled`, `true`);
                }
                if (this._disabled || _map._zoom === _map.getMaxZoom()) {
                    addClass(this._zoomInButton, t);
                    this._zoomInButton.setAttribute(`aria-disabled`, `true`);
                }
            }
        });
        ln.mergeOptions({
            zoomControl: true
        });
        ln.addInitHook(function() {
            if (this.options.zoomControl) {
                this.zoomControl = new hn;
                this.addControl(this.zoomControl);
            }
        });
        const gn = function(e) {
            return new hn(e);
        };
        const _n = dn.extend({
            options: {
                position: `bottomleft`,
                maxWidth: 100,
                metric: true,
                imperial: true
            },
            onAdd: function(e) {
                const t = `leaflet-control-scale`;
                const n = mt(`div`, t);
                const options = this.options;
                this._addScales(options, `${t}-line`, n);
                e.on(options.updateWhenIdle ? `moveend` : `move`, this._update, this);
                e.whenReady(this._update, this);
                return n;
            },
            onRemove: function(e) {
                e.off(this.options.updateWhenIdle ? `moveend` : `move`, this._update, this);
            },
            _addScales: function(e, t, n) {
                if (e.metric) {
                    this._mScale = mt(`div`, t, n);
                }
                if (e.imperial) {
                    this._iScale = mt(`div`, t, n);
                }
            },
            _update: function() {
                const _map = this._map;
                const t = _map.getSize().y / 2;
                const n = _map.distance(_map.containerPointToLatLng([
                    0,
                    t
                ]), _map.containerPointToLatLng([
                    this.options.maxWidth,
                    t
                ]));
                this._updateScales(n);
            },
            _updateScales: function(e) {
                if (this.options.metric && e) {
                    this._updateMetric(e);
                }
                if (this.options.imperial && e) {
                    this._updateImperial(e);
                }
            },
            _updateMetric: function(e) {
                const t = this._getRoundNum(e);
                const n = t < 1000 ? `${t} m` : `${t / 1000} km`;
                this._updateScale(this._mScale, n, t / e);
            },
            _updateImperial: function(e) {
                const t = e * 3.2808399;
                let n;
                let r;
                let i;
                if (t > 5280) {
                    n = t / 5280;
                    r = this._getRoundNum(n);
                    this._updateScale(this._iScale, `${r} mi`, r / n);
                } else {
                    i = this._getRoundNum(t);
                    this._updateScale(this._iScale, `${i} ft`, i / t);
                }
            },
            _updateScale: function(e, t, n) {
                e.style.width = `${Math.round(this.options.maxWidth * n)}px`;
                e.innerHTML = t;
            },
            _getRoundNum: function(e) {
                const t = 10 ** (`${Math.floor(e)}`.length - 1);
                let n = e / t;
                n = n >= 10 ? 10 : n >= 5 ? 5 : n >= 3 ? 3 : n >= 2 ? 2 : 1;
                return t * n;
            }
        });
        const vn = function(e) {
            return new _n(e);
        };
        const yn = dn.extend({
            options: {
                position: `bottomright`,
                prefix: `<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">${He.inlineSvg ? `<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg> ` : ``}Leaflet</a>`
            },
            initialize: function(e) {
                setOptions(this, e);
                this._attributions = {};
            },
            onAdd: function(e) {
                e.attributionControl = this;
                this._container = mt(`div`, `leaflet-control-attribution`);
                disableClickPropagation(this._container);
                for(const t in e._layers){
                    if (e._layers[t].getAttribution) {
                        this.addAttribution(e._layers[t].getAttribution());
                    }
                }
                this._update();
                e.on(`layeradd`, this._addAttribution, this);
                return this._container;
            },
            onRemove: function(e) {
                e.off(`layeradd`, this._addAttribution, this);
            },
            _addAttribution: function(e) {
                if (e.layer.getAttribution) {
                    this.addAttribution(e.layer.getAttribution());
                    e.layer.once(`remove`, function() {
                        this.removeAttribution(e.layer.getAttribution());
                    }, this);
                }
            },
            setPrefix: function(e) {
                this.options.prefix = e;
                this._update();
                return this;
            },
            addAttribution: function(e) {
                if (e) {
                    if (!this._attributions[e]) {
                        this._attributions[e] = 0;
                    }
                    this._attributions[e]++;
                    this._update();
                }
                return this;
            },
            removeAttribution: function(e) {
                if (e && this._attributions[e]) {
                    this._attributions[e]--;
                    this._update();
                }
                return this;
            },
            _update: function() {
                if (this._map) {
                    const e = [];
                    for(const t in this._attributions){
                        if (this._attributions[t]) {
                            e.push(t);
                        }
                    }
                    const n = [];
                    if (this.options.prefix) {
                        n.push(this.options.prefix);
                    }
                    if (e.length) {
                        n.push(e.join(`, `));
                    }
                    this._container.innerHTML = n.join(` <span aria-hidden="true">|</span> `);
                }
            }
        });
        ln.mergeOptions({
            attributionControl: true
        });
        ln.addInitHook(function() {
            if (this.options.attributionControl) {
                new yn().addTo(this);
            }
        });
        dn.Layers = pn;
        dn.Zoom = hn;
        dn.Scale = _n;
        dn.Attribution = yn;
        fn.layers = mn;
        fn.zoom = gn;
        fn.scale = vn;
        fn.attribution = function(e) {
            return new yn(e);
        };
        const bn = O.extend({
            initialize: function(e) {
                this._map = e;
            },
            enable: function() {
                if (!this._enabled) {
                    this._enabled = true;
                    this.addHooks();
                }
                return this;
            },
            disable: function() {
                if (this._enabled) {
                    this._enabled = false;
                    this.removeHooks();
                }
                return this;
            },
            enabled: function() {
                return !!this._enabled;
            }
        });
        bn.addTo = function(e, t) {
            e.addHandler(t, this);
            return this;
        };
        const xn = {
            Events
        };
        const Sn = He.touch ? `touchstart mousedown` : `mousedown`;
        var Cn = j.extend({
            options: {
                clickTolerance: 3
            },
            initialize: function(e, t, n, r) {
                setOptions(this, r);
                this._element = e;
                this._dragStartTarget = t || e;
                this._preventOutline = n;
            },
            enable: function() {
                this._enabled ||= (Ut(this._dragStartTarget, Sn, this._onDown, this), true);
            },
            disable: function() {
                if (this._enabled) {
                    if (Cn._dragging === this) {
                        this.finishDrag(true);
                    }
                    Gt(this._dragStartTarget, Sn, this._onDown, this);
                    this._enabled = false;
                    this._moved = false;
                }
            },
            _onDown: function(e) {
                if (this._enabled && (this._moved = false, !hasClass(this._element, `leaflet-zoom-anim`))) {
                    if (e.touches && e.touches.length !== 1) {
                        if (Cn._dragging === this) {
                            this.finishDrag();
                        }
                    } else if (!(Cn._dragging || e.shiftKey || e.which !== 1 && e.button !== 1 && !e.touches) && (Cn._dragging = this, this._preventOutline && preventOutline(this._element), disableImageDrag(), disableTextSelection(), !this._moving)) {
                        this.fire(`down`);
                        const t = e.touches ? e.touches[0] : e;
                        const n = getSizedParentNode(this._element);
                        this._startPoint = new M(t.clientX, t.clientY);
                        this._startPos = kt(this._element);
                        this._parentScale = getScale(n);
                        const r = e.type === `mousedown`;
                        Ut(document, r ? `mousemove` : `touchmove`, this._onMove, this);
                        Ut(document, r ? `mouseup` : `touchend touchcancel`, this._onUp, this);
                    }
                }
            },
            _onMove: function(e) {
                if (this._enabled) {
                    if (e.touches && e.touches.length > 1) {
                        this._moved = true;
                    } else {
                        const t = e.touches && e.touches.length === 1 ? e.touches[0] : e;
                        const n = new M(t.clientX, t.clientY)._subtract(this._startPoint);
                        if (n.x || n.y) {
                            if (!(Math.abs(n.x) + Math.abs(n.y) < this.options.clickTolerance)) {
                                n.x /= this._parentScale.x;
                                n.y /= this._parentScale.y;
                                preventDefault(e);
                                if (!this._moved) {
                                    this.fire(`dragstart`);
                                    this._moved = true;
                                    addClass(document.body, `leaflet-dragging`);
                                    this._lastTarget = e.target || e.srcElement;
                                    if (window.SVGElementInstance && this._lastTarget instanceof window.SVGElementInstance) {
                                        this._lastTarget = this._lastTarget.correspondingUseElement;
                                    }
                                    addClass(this._lastTarget, `leaflet-drag-target`);
                                }
                                this._newPos = this._startPos.add(n);
                                this._moving = true;
                                this._lastEvent = e;
                                this._updatePosition();
                            }
                        }
                    }
                }
            },
            _updatePosition: function() {
                const e = {
                    originalEvent: this._lastEvent
                };
                this.fire(`predrag`, e);
                setPosition(this._element, this._newPos);
                this.fire(`drag`, e);
            },
            _onUp: function() {
                if (this._enabled) {
                    this.finishDrag();
                }
            },
            finishDrag: function(noInertia) {
                removeClass(document.body, `leaflet-dragging`);
                this._lastTarget &&= (removeClass(this._lastTarget, `leaflet-drag-target`), null);
                Gt(document, `mousemove touchmove`, this._onMove, this);
                Gt(document, `mouseup touchend touchcancel`, this._onUp, this);
                enableImageDrag();
                enableTextSelection();
                const t = this._moved && this._moving;
                this._moving = false;
                Cn._dragging = false;
                if (t) {
                    this.fire(`dragend`, {
                        noInertia,
                        distance: this._newPos.distanceTo(this._startPos)
                    });
                }
            }
        });
        function clipPolygon(e, t, n) {
            let r;
            const i = [
                1,
                4,
                2,
                8
            ];
            let o;
            let s;
            let c;
            let l;
            let d;
            let f;
            for(var a = 0, u = e.length; a < u; a++){
                e[a]._code = _getBitCode(e[a], t);
            }
            for(s = 0; s < 4; s++){
                d = i[s];
                r = [];
                a = 0;
                u = e.length;
                for(o = u - 1; a < u; o = a++){
                    c = e[a];
                    l = e[o];
                    if (c._code & d) {
                        if (!(l._code & d)) {
                            f = _getEdgeIntersection(l, c, d, t, n);
                            f._code = _getBitCode(f, t);
                            r.push(f);
                        }
                    } else {
                        if (l._code & d) {
                            f = _getEdgeIntersection(l, c, d, t, n);
                            f._code = _getBitCode(f, t);
                            r.push(f);
                        }
                        r.push(c);
                    }
                }
                e = r;
            }
            return e;
        }
        function polygonCenter(e, t) {
            let n;
            let r;
            let i;
            let a;
            let o;
            let s;
            let c;
            let l;
            let u;
            if (!e || e.length === 0) {
                throw Error(`latlngs not passed`);
            }
            if (!isFlat(e)) {
                console.warn(`latlngs are not flat! Only the first ring will be used`);
                e = e[0];
            }
            let d = V([
                0,
                0
            ]);
            const f = z(e);
            if (f.getNorthWest().distanceTo(f.getSouthWest()) * f.getNorthEast().distanceTo(f.getNorthWest()) < 1700) {
                d = centroid(e);
            }
            const e_length = e.length;
            const m = [];
            for(n = 0; n < e_length; n++){
                const h = V(e[n]);
                m.push(t.project(V([
                    h.lat - d.lat,
                    h.lng - d.lng
                ])));
            }
            l = 0;
            c = 0;
            s = 0;
            n = 0;
            for(r = e_length - 1; n < e_length; r = n++){
                i = m[n];
                a = m[r];
                o = i.y * a.x - a.y * i.x;
                c += (i.x + a.x) * o;
                l += (i.y + a.y) * o;
                s += o * 3;
            }
            u = s === 0 ? m[0] : [
                c / s,
                l / s
            ];
            const g = t.unproject(P(u));
            return V([
                g.lat + d.lat,
                g.lng + d.lng
            ]);
        }
        function centroid(e) {
            let t = 0;
            let n = 0;
            let r = 0;
            for(let i = 0; i < e.length; i++){
                const a = V(e[i]);
                t += a.lat;
                n += a.lng;
                r++;
            }
            return V([
                t / r,
                n / r
            ]);
        }
        const Dn = {
            __proto__: null,
            clipPolygon,
            polygonCenter,
            centroid
        };
        function simplify(e, t) {
            if (!t || !e.length) {
                return e.slice();
            }
            const n = t * t;
            e = Nn(e, n);
            e = jn(e, n);
            return e;
        }
        function pointToSegmentDistance(e, t, n) {
            return Math.sqrt(_sqClosestPointOnSegment(e, t, n, true));
        }
        function closestPointOnSegment(e, t, n) {
            return _sqClosestPointOnSegment(e, t, n);
        }
        function jn(e, t) {
            const e_length = e.length;
            const r = new (typeof Uint8Array !== "undefined" ? Uint8Array : Array)(e_length);
            r[0] = r[e_length - 1] = 1;
            Mn(e, r, t, 0, e_length - 1);
            let i;
            const a = [];
            for(i = 0; i < e_length; i++){
                if (r[i]) {
                    a.push(e[i]);
                }
            }
            return a;
        }
        function Mn(e, t, n, r, i) {
            let a = 0;
            let o;
            let c;
            for(let s = r + 1; s <= i - 1; s++){
                c = _sqClosestPointOnSegment(e[s], e[r], e[i], true);
                if (c > a) {
                    o = s;
                    a = c;
                }
            }
            if (a > n) {
                t[o] = 1;
                Mn(e, t, n, r, o);
                Mn(e, t, n, o, i);
            }
        }
        function Nn(e, t) {
            const n = [
                e[0]
            ];
            let i = 0;
            for(var r = 1, a = e.length; r < a; r++){
                if (Rn(e[r], e[i]) > t) {
                    n.push(e[r]);
                    i = r;
                }
            }
            if (i < a - 1) {
                n.push(e[a - 1]);
            }
            return n;
        }
        let Pn;
        function clipSegment(e, t, n, r, i) {
            let a = r ? Pn : _getBitCode(e, n);
            let o = _getBitCode(t, n);
            let s;
            let c;
            let l;
            for(Pn = o;;){
                if (!(a | o)) {
                    return [
                        e,
                        t
                    ];
                }
                if (a & o) {
                    return false;
                }
                s = a || o;
                c = _getEdgeIntersection(e, t, s, n, i);
                l = _getBitCode(c, n);
                if (s === a) {
                    e = c;
                    a = l;
                } else {
                    t = c;
                    o = l;
                }
            }
        }
        function _getEdgeIntersection(e, t, n, r, i) {
            const a = t.x - e.x;
            const o = t.y - e.y;
            const { min, max } = r;
            let l;
            let u;
            if (n & 8) {
                l = e.x + a * (max.y - e.y) / o;
                u = max.y;
            } else if (n & 4) {
                l = e.x + a * (min.y - e.y) / o;
                u = min.y;
            } else if (n & 2) {
                l = max.x;
                u = e.y + o * (max.x - e.x) / a;
            } else if (n & 1) {
                l = min.x;
                u = e.y + o * (min.x - e.x) / a;
            }
            return new M(l, u, i);
        }
        function _getBitCode(e, t) {
            let n = 0;
            if (e.x < t.min.x) {
                n |= 1;
            } else if (e.x > t.max.x) {
                n |= 2;
            }
            if (e.y < t.min.y) {
                n |= 4;
            } else if (e.y > t.max.y) {
                n |= 8;
            }
            return n;
        }
        function Rn(e, t) {
            const n = t.x - e.x;
            const r = t.y - e.y;
            return n * n + r * r;
        }
        function _sqClosestPointOnSegment(e, { x, y }, n, r) {
            let o = n.x - x;
            let s = n.y - y;
            const c = o * o + s * s;
            let l;
            if (c > 0) {
                l = ((e.x - x) * o + (e.y - y) * s) / c;
                if (l > 1) {
                    x = n.x;
                    y = n.y;
                } else if (l > 0) {
                    x += o * l;
                    y += s * l;
                }
            }
            o = e.x - x;
            s = e.y - y;
            if (r) {
                return o * o + s * s;
            }
            return new M(x, y);
        }
        function isFlat(e) {
            return !isArray(e[0]) || typeof e[0][0] !== `object` && e[0][0] !== undefined;
        }
        function _flat(e) {
            console.warn(`Deprecated use of _flat, please use L.LineUtil.isFlat instead.`);
            return isFlat(e);
        }
        function polylineCenter(e, t) {
            let n;
            let r;
            let i;
            let a;
            let o;
            let s;
            let c;
            let l;
            if (!e || e.length === 0) {
                throw Error(`latlngs not passed`);
            }
            if (!isFlat(e)) {
                console.warn(`latlngs are not flat! Only the first ring will be used`);
                e = e[0];
            }
            let u = V([
                0,
                0
            ]);
            const d = z(e);
            if (d.getNorthWest().distanceTo(d.getSouthWest()) * d.getNorthEast().distanceTo(d.getNorthWest()) < 1700) {
                u = centroid(e);
            }
            const e_length = e.length;
            const p = [];
            for(n = 0; n < e_length; n++){
                const m = V(e[n]);
                p.push(t.project(V([
                    m.lat - u.lat,
                    m.lng - u.lng
                ])));
            }
            n = 0;
            for(r = 0; n < e_length - 1; n++){
                r += p[n].distanceTo(p[n + 1]) / 2;
            }
            if (r === 0) {
                l = p[0];
            } else {
                n = 0;
                for(a = 0; n < e_length - 1; n++){
                    o = p[n];
                    s = p[n + 1];
                    i = o.distanceTo(s);
                    a += i;
                    if (a > r) {
                        c = (a - r) / i;
                        l = [
                            s.x - c * (s.x - o.x),
                            s.y - c * (s.y - o.y)
                        ];
                        break;
                    }
                }
            }
            const h = t.unproject(P(l));
            return V([
                h.lat + u.lat,
                h.lng + u.lng
            ]);
        }
        const Un = {
            __proto__: null,
            simplify,
            pointToSegmentDistance,
            closestPointOnSegment,
            clipSegment,
            _getEdgeIntersection,
            _getBitCode,
            _sqClosestPointOnSegment,
            isFlat,
            _flat,
            polylineCenter
        };
        const Wn = {
            project: function(e) {
                return new M(e.lng, e.lat);
            },
            unproject: function(e) {
                return new B(e.y, e.x);
            },
            bounds: new F([
                -180,
                -90
            ], [
                180,
                90
            ])
        };
        const Gn = {
            R: 6378137,
            R_MINOR: 6356752.314245179,
            bounds: new F([
                -20037508.34279,
                -15496570.73972
            ], [
                20037508.34279,
                18764656.23138
            ]),
            project: function(e) {
                const t = Math.PI / 180;
                const n = this.R;
                let r = e.lat * t;
                const i = this.R_MINOR / n;
                const a = Math.sqrt(1 - i * i);
                const o = a * Math.sin(r);
                const s = Math.tan(Math.PI / 4 - r / 2) / ((1 - o) / (1 + o)) ** (a / 2);
                r = -n * Math.log(Math.max(s, 1e-10));
                return new M(e.lng * t * n, r);
            },
            unproject: function(e) {
                const t = 180 / Math.PI;
                const n = this.R;
                const r = this.R_MINOR / n;
                const i = Math.sqrt(1 - r * r);
                const a = Math.exp(-e.y / n);
                let o = Math.PI / 2 - 2 * Math.atan(a);
                let l;
                for(let s = 0, c = 0.1; s < 15 && Math.abs(c) > 1e-7; s++){
                    l = i * Math.sin(o);
                    l = ((1 - l) / (1 + l)) ** (i / 2);
                    c = Math.PI / 2 - 2 * Math.atan(a * l) - o;
                    o += c;
                }
                return new B(o * t, e.x * t / n);
            }
        };
        const Kn = {
            __proto__: null,
            LonLat: Wn,
            Mercator: Gn,
            SphericalMercator: ne
        };
        const qn = extend({}, ee, {
            code: `EPSG:3395`,
            projection: Gn,
            transformation: (()=>{
                const e = 0.5 / (Math.PI * Gn.R);
                return re(e, 0.5, -e, 0.5);
            })()
        });
        const Jn = extend({}, ee, {
            code: `EPSG:4326`,
            projection: Wn,
            transformation: re(1 / 180, 1, -1 / 180, 0.5)
        });
        const Yn = extend({}, H, {
            projection: Wn,
            transformation: re(1, 0, -1, 0),
            scale: function(e) {
                return 2 ** e;
            },
            zoom: function(e) {
                return Math.log(e) / Math.LN2;
            },
            distance: function(e, t) {
                const n = t.lng - e.lng;
                const r = t.lat - e.lat;
                return Math.sqrt(n * n + r * r);
            },
            infinite: true
        });
        H.Earth = ee;
        H.EPSG3395 = qn;
        H.EPSG3857 = crs;
        H.EPSG900913 = ae;
        H.EPSG4326 = Jn;
        H.Simple = Yn;
        const Xn = j.extend({
            options: {
                pane: `overlayPane`,
                attribution: null,
                bubblingMouseEvents: true
            },
            addTo: function(e) {
                e.addLayer(this);
                return this;
            },
            remove: function() {
                return this.removeFrom(this._map || this._mapToAdd);
            },
            removeFrom: function(e) {
                if (e) {
                    e.removeLayer(this);
                }
                return this;
            },
            getPane: function(e) {
                return this._map.getPane(e ? this.options[e] || e : this.options.pane);
            },
            addInteractiveTarget: function(e) {
                this._map._targets[stamp(e)] = this;
                return this;
            },
            removeInteractiveTarget: function(e) {
                delete this._map._targets[stamp(e)];
                return this;
            },
            getAttribution: function() {
                return this.options.attribution;
            },
            _layerAdd: function({ target }) {
                if (target.hasLayer(this)) {
                    this._map = target;
                    this._zoomAnimated = target._zoomAnimated;
                    if (this.getEvents) {
                        const n = this.getEvents();
                        target.on(n, this);
                        this.once(`remove`, function() {
                            target.off(n, this);
                        }, this);
                    }
                    this.onAdd(target);
                    this.fire(`add`);
                    target.fire(`layeradd`, {
                        layer: this
                    });
                }
            }
        });
        ln.include({
            addLayer: function(e) {
                if (!e._layerAdd) {
                    throw Error(`The provided object is not a Layer.`);
                }
                const t = stamp(e);
                if (!this._layers[t]) {
                    this._layers[t] = e;
                    e._mapToAdd = this;
                    if (e.beforeAdd) {
                        e.beforeAdd(this);
                    }
                    this.whenReady(e._layerAdd, e);
                }
                return this;
            },
            removeLayer: function(e) {
                const t = stamp(e);
                if (this._layers[t]) {
                    if (this._loaded) {
                        e.onRemove(this);
                    }
                    delete this._layers[t];
                    if (this._loaded) {
                        this.fire(`layerremove`, {
                            layer: e
                        });
                        e.fire(`remove`);
                    }
                    e._map = e._mapToAdd = null;
                }
                return this;
            },
            hasLayer: function(e) {
                return stamp(e) in this._layers;
            },
            eachLayer: function(e, t) {
                for(const n in this._layers){
                    e.call(t, this._layers[n]);
                }
                return this;
            },
            _addLayers: function(e) {
                e = e ? isArray(e) ? e : [
                    e
                ] : [];
                for(let t = 0, n = e.length; t < n; t++){
                    this.addLayer(e[t]);
                }
            },
            _addZoomLimit: function(e) {
                if (!(isNaN(e.options.maxZoom) && isNaN(e.options.minZoom))) {
                    this._zoomBoundLayers[stamp(e)] = e;
                    this._updateZoomLevels();
                }
            },
            _removeZoomLimit: function(e) {
                const t = stamp(e);
                if (this._zoomBoundLayers[t]) {
                    delete this._zoomBoundLayers[t];
                    this._updateZoomLevels();
                }
            },
            _updateZoomLevels: function() {
                let e = Infinity;
                let t = -Infinity;
                const n = this._getZoomSpan();
                for(const r in this._zoomBoundLayers){
                    const i = this._zoomBoundLayers[r].options;
                    e = i.minZoom === undefined ? e : Math.min(e, i.minZoom);
                    t = i.maxZoom === undefined ? t : Math.max(t, i.maxZoom);
                }
                this._layersMaxZoom = t === -Infinity ? undefined : t;
                this._layersMinZoom = e === Infinity ? undefined : e;
                if (n !== this._getZoomSpan()) {
                    this.fire(`zoomlevelschange`);
                }
                if (this.options.maxZoom === undefined && this._layersMaxZoom && this.getZoom() > this._layersMaxZoom) {
                    this.setZoom(this._layersMaxZoom);
                }
                if (this.options.minZoom === undefined && this._layersMinZoom && this.getZoom() < this._layersMinZoom) {
                    this.setZoom(this._layersMinZoom);
                }
            }
        });
        const Zn = Xn.extend({
            initialize: function(e, t) {
                setOptions(this, t);
                this._layers = {};
                let n;
                let r;
                if (e) {
                    n = 0;
                    for(r = e.length; n < r; n++){
                        this.addLayer(e[n]);
                    }
                }
            },
            addLayer: function(e) {
                const t = this.getLayerId(e);
                this._layers[t] = e;
                if (this._map) {
                    this._map.addLayer(e);
                }
                return this;
            },
            removeLayer: function(e) {
                const t = e in this._layers ? e : this.getLayerId(e);
                if (this._map && this._layers[t]) {
                    this._map.removeLayer(this._layers[t]);
                }
                delete this._layers[t];
                return this;
            },
            hasLayer: function(e) {
                return (typeof e === `number` ? e : this.getLayerId(e)) in this._layers;
            },
            clearLayers: function() {
                return this.eachLayer(this.removeLayer, this);
            },
            invoke: function(e) {
                const t = Array.prototype.slice.call(arguments, 1);
                let n;
                let r;
                for(n in this._layers){
                    r = this._layers[n];
                    if (r[e]) {
                        r[e].apply(r, t);
                    }
                }
                return this;
            },
            onAdd: function(e) {
                this.eachLayer(e.addLayer, e);
            },
            onRemove: function(e) {
                this.eachLayer(e.removeLayer, e);
            },
            eachLayer: function(e, t) {
                for(const n in this._layers){
                    e.call(t, this._layers[n]);
                }
                return this;
            },
            getLayer: function(e) {
                return this._layers[e];
            },
            getLayers: function() {
                const e = [];
                this.eachLayer(e.push, e);
                return e;
            },
            setZIndex: function(e) {
                return this.invoke(`setZIndex`, e);
            },
            getLayerId: function(e) {
                return stamp(e);
            }
        });
        const Qn = function(e, t) {
            return new Zn(e, t);
        };
        const $n = Zn.extend({
            addLayer: function(e) {
                if (this.hasLayer(e)) {
                    return this;
                }
                e.addEventParent(this);
                Zn.prototype.addLayer.call(this, e);
                return this.fire(`layeradd`, {
                    layer: e
                });
            },
            removeLayer: function(e) {
                if (this.hasLayer(e)) {
                    if (e in this._layers) {
                        e = this._layers[e];
                    }
                    e.removeEventParent(this);
                    Zn.prototype.removeLayer.call(this, e);
                    return this.fire(`layerremove`, {
                        layer: e
                    });
                }
                return this;
            },
            setStyle: function(e) {
                return this.invoke(`setStyle`, e);
            },
            bringToFront: function() {
                return this.invoke(`bringToFront`);
            },
            bringToBack: function() {
                return this.invoke(`bringToBack`);
            },
            getBounds: function() {
                const e = new R;
                for(const t in this._layers){
                    const n = this._layers[t];
                    e.extend(n.getBounds ? n.getBounds() : n.getLatLng());
                }
                return e;
            }
        });
        const er = function(e, t) {
            return new $n(e, t);
        };
        const tr = O.extend({
            options: {
                popupAnchor: [
                    0,
                    0
                ],
                tooltipAnchor: [
                    0,
                    0
                ],
                crossOrigin: false
            },
            initialize: function(e) {
                setOptions(this, e);
            },
            createIcon: function(e) {
                return this._createIcon(`icon`, e);
            },
            createShadow: function(e) {
                return this._createIcon(`shadow`, e);
            },
            _createIcon: function(e, t) {
                const n = this._getIconUrl(e);
                if (!n) {
                    if (e === `icon`) {
                        throw Error(`iconUrl not set in Icon options (see the docs).`);
                    }
                    return null;
                }
                const r = this._createImg(n, t && t.tagName === `IMG` ? t : null);
                this._setIconStyles(r, e);
                if (this.options.crossOrigin || this.options.crossOrigin === ``) {
                    r.crossOrigin = this.options.crossOrigin === true ? `` : this.options.crossOrigin;
                }
                return r;
            },
            _setIconStyles: function(e, t) {
                const options = this.options;
                let r = options[`${t}Size`];
                if (typeof r === `number`) {
                    r = [
                        r,
                        r
                    ];
                }
                const i = P(r);
                const a = P(t === `shadow` && options.shadowAnchor || options.iconAnchor || i && i.divideBy(2, true));
                e.className = `leaflet-marker-${t} ${options.className || ``}`;
                if (a) {
                    e.style.marginLeft = `${-a.x}px`;
                    e.style.marginTop = `${-a.y}px`;
                }
                if (i) {
                    e.style.width = `${i.x}px`;
                    e.style.height = `${i.y}px`;
                }
            },
            _createImg: function(e, t) {
                t ||= document.createElement(`img`);
                t.src = e;
                return t;
            },
            _getIconUrl: function(e) {
                return He.retina && this.options[`${e}RetinaUrl`] || this.options[`${e}Url`];
            }
        });
        function nr(e) {
            return new tr(e);
        }
        var rr = tr.extend({
            options: {
                iconUrl: `marker-icon.png`,
                iconRetinaUrl: `marker-icon-2x.png`,
                shadowUrl: `marker-shadow.png`,
                iconSize: [
                    25,
                    41
                ],
                iconAnchor: [
                    12,
                    41
                ],
                popupAnchor: [
                    1,
                    -34
                ],
                tooltipAnchor: [
                    16,
                    -28
                ],
                shadowSize: [
                    41,
                    41
                ]
            },
            _getIconUrl: function(e) {
                if (typeof rr.imagePath !== `string`) {
                    rr.imagePath = this._detectIconPath();
                }
                return (this.options.imagePath || rr.imagePath) + tr.prototype._getIconUrl.call(this, e);
            },
            _stripUrl: function(e) {
                const t = (e, t, n)=>{
                    const r = t.exec(e);
                    return r && r[n];
                };
                e = t(e, /^url\((['"])?(.+)\1\)$/, 2);
                return e && t(e, /^(.*)marker-icon\.png$/, 1);
            },
            _detectIconPath: function() {
                const e = mt(`div`, `leaflet-default-icon-path`, document.body);
                let t = getStyle(e, `background-image`) || getStyle(e, `backgroundImage`);
                document.body.removeChild(e);
                t = this._stripUrl(t);
                if (t) {
                    return t;
                }
                const n = document.querySelector(`link[href$="leaflet.css"]`);
                if (n) {
                    return n.href.substring(0, n.href.length - 11 - 1);
                }
                return ``;
            }
        });
        const ir = bn.extend({
            initialize: function(e) {
                this._marker = e;
            },
            addHooks: function() {
                const _icon = this._marker._icon;
                this._draggable ||= new Cn(_icon, _icon, true);
                this._draggable.on({
                    dragstart: this._onDragStart,
                    predrag: this._onPreDrag,
                    drag: this._onDrag,
                    dragend: this._onDragEnd
                }, this).enable();
                addClass(_icon, `leaflet-marker-draggable`);
            },
            removeHooks: function() {
                this._draggable.off({
                    dragstart: this._onDragStart,
                    predrag: this._onPreDrag,
                    drag: this._onDrag,
                    dragend: this._onDragEnd
                }, this).disable();
                if (this._marker._icon) {
                    removeClass(this._marker._icon, `leaflet-marker-draggable`);
                }
            },
            moved: function() {
                return this._draggable && this._draggable._moved;
            },
            _adjustPan: function(e) {
                const _marker = this._marker;
                const t__map = _marker._map;
                const autoPanSpeed = this._marker.options.autoPanSpeed;
                const autoPanPadding = this._marker.options.autoPanPadding;
                const a = kt(_marker._icon);
                const o = t__map.getPixelBounds();
                const s = t__map.getPixelOrigin();
                const c = I(o.min._subtract(s).add(autoPanPadding), o.max._subtract(s).subtract(autoPanPadding));
                if (!c.contains(a)) {
                    const l = P((Math.max(c.max.x, a.x) - c.max.x) / (o.max.x - c.max.x) - (Math.min(c.min.x, a.x) - c.min.x) / (o.min.x - c.min.x), (Math.max(c.max.y, a.y) - c.max.y) / (o.max.y - c.max.y) - (Math.min(c.min.y, a.y) - c.min.y) / (o.min.y - c.min.y)).multiplyBy(autoPanSpeed);
                    t__map.panBy(l, {
                        animate: false
                    });
                    this._draggable._newPos._add(l);
                    this._draggable._startPos._add(l);
                    setPosition(_marker._icon, this._draggable._newPos);
                    this._onDrag(e);
                    this._panRequest = requestAnimFrame(this._adjustPan.bind(this, e));
                }
            },
            _onDragStart: function() {
                this._oldLatLng = this._marker.getLatLng();
                if (this._marker.closePopup) {
                    this._marker.closePopup();
                }
                this._marker.fire(`movestart`).fire(`dragstart`);
            },
            _onPreDrag: function(e) {
                if (this._marker.options.autoPan) {
                    cancelAnimFrame(this._panRequest);
                    this._panRequest = requestAnimFrame(this._adjustPan.bind(this, e));
                }
            },
            _onDrag: function(e) {
                const _marker = this._marker;
                const t__shadow = _marker._shadow;
                const r = kt(_marker._icon);
                const i = _marker._map.layerPointToLatLng(r);
                if (t__shadow) {
                    setPosition(t__shadow, r);
                }
                _marker._latlng = i;
                e.latlng = i;
                e.oldLatLng = this._oldLatLng;
                _marker.fire(`move`, e).fire(`drag`, e);
            },
            _onDragEnd: function(e) {
                cancelAnimFrame(this._panRequest);
                delete this._oldLatLng;
                this._marker.fire(`moveend`).fire(`dragend`, e);
            }
        });
        const ar = Xn.extend({
            options: {
                icon: new rr,
                interactive: true,
                keyboard: true,
                title: ``,
                alt: `Marker`,
                zIndexOffset: 0,
                opacity: 1,
                riseOnHover: false,
                riseOffset: 250,
                pane: `markerPane`,
                shadowPane: `shadowPane`,
                bubblingMouseEvents: false,
                autoPanOnFocus: true,
                draggable: false,
                autoPan: false,
                autoPanPadding: [
                    50,
                    50
                ],
                autoPanSpeed: 10
            },
            initialize: function(e, t) {
                setOptions(this, t);
                this._latlng = V(e);
            },
            onAdd: function(e) {
                this._zoomAnimated = this._zoomAnimated && e.options.markerZoomAnimation;
                if (this._zoomAnimated) {
                    e.on(`zoomanim`, this._animateZoom, this);
                }
                this._initIcon();
                this.update();
            },
            onRemove: function(e) {
                if (this.dragging && this.dragging.enabled()) {
                    this.options.draggable = true;
                    this.dragging.removeHooks();
                }
                delete this.dragging;
                if (this._zoomAnimated) {
                    e.off(`zoomanim`, this._animateZoom, this);
                }
                this._removeIcon();
                this._removeShadow();
            },
            getEvents: function() {
                return {
                    zoom: this.update,
                    viewreset: this.update
                };
            },
            getLatLng: function() {
                return this._latlng;
            },
            setLatLng: function(e) {
                const _latlng = this._latlng;
                this._latlng = V(e);
                this.update();
                return this.fire(`move`, {
                    oldLatLng: _latlng,
                    latlng: this._latlng
                });
            },
            setZIndexOffset: function(e) {
                this.options.zIndexOffset = e;
                return this.update();
            },
            getIcon: function() {
                return this.options.icon;
            },
            setIcon: function(e) {
                this.options.icon = e;
                if (this._map) {
                    this._initIcon();
                    this.update();
                }
                if (this._popup) {
                    this.bindPopup(this._popup, this._popup.options);
                }
                return this;
            },
            getElement: function() {
                return this._icon;
            },
            update: function() {
                if (this._icon && this._map) {
                    const e = this._map.latLngToLayerPoint(this._latlng).round();
                    this._setPos(e);
                }
                return this;
            },
            _initIcon: function() {
                const options = this.options;
                const t = `leaflet-zoom-${this._zoomAnimated ? `animated` : `hide`}`;
                const n = options.icon.createIcon(this._icon);
                let r = false;
                if (n !== this._icon) {
                    if (this._icon) {
                        this._removeIcon();
                    }
                    r = true;
                    if (options.title) {
                        n.title = options.title;
                    }
                    if (n.tagName === `IMG`) {
                        n.alt = options.alt || ``;
                    }
                }
                addClass(n, t);
                if (options.keyboard) {
                    n.tabIndex = `0`;
                    n.setAttribute(`role`, `button`);
                }
                this._icon = n;
                if (options.riseOnHover) {
                    this.on({
                        mouseover: this._bringToFront,
                        mouseout: this._resetZIndex
                    });
                }
                if (this.options.autoPanOnFocus) {
                    Ut(n, `focus`, this._panOnFocus, this);
                }
                const i = options.icon.createShadow(this._shadow);
                let a = false;
                if (i !== this._shadow) {
                    this._removeShadow();
                    a = true;
                }
                if (i) {
                    addClass(i, t);
                    i.alt = ``;
                }
                this._shadow = i;
                if (options.opacity < 1) {
                    this._updateOpacity();
                }
                if (r) {
                    this.getPane().appendChild(this._icon);
                }
                this._initInteraction();
                if (i && a) {
                    this.getPane(options.shadowPane).appendChild(this._shadow);
                }
            },
            _removeIcon: function() {
                if (this.options.riseOnHover) {
                    this.off({
                        mouseover: this._bringToFront,
                        mouseout: this._resetZIndex
                    });
                }
                if (this.options.autoPanOnFocus) {
                    Gt(this._icon, `focus`, this._panOnFocus, this);
                }
                remove(this._icon);
                this.removeInteractiveTarget(this._icon);
                this._icon = null;
            },
            _removeShadow: function() {
                if (this._shadow) {
                    remove(this._shadow);
                }
                this._shadow = null;
            },
            _setPos: function(e) {
                if (this._icon) {
                    setPosition(this._icon, e);
                }
                if (this._shadow) {
                    setPosition(this._shadow, e);
                }
                this._zIndex = e.y + this.options.zIndexOffset;
                this._resetZIndex();
            },
            _updateZIndex: function(e) {
                if (this._icon) {
                    this._icon.style.zIndex = this._zIndex + e;
                }
            },
            _animateZoom: function(e) {
                const t = this._map._latLngToNewLayerPoint(this._latlng, e.zoom, e.center).round();
                this._setPos(t);
            },
            _initInteraction: function() {
                if (this.options.interactive && (addClass(this._icon, `leaflet-interactive`), this.addInteractiveTarget(this._icon), ir)) {
                    let e = this.options.draggable;
                    if (this.dragging) {
                        e = this.dragging.enabled();
                        this.dragging.disable();
                    }
                    this.dragging = new ir(this);
                    if (e) {
                        this.dragging.enable();
                    }
                }
            },
            setOpacity: function(e) {
                this.options.opacity = e;
                if (this._map) {
                    this._updateOpacity();
                }
                return this;
            },
            _updateOpacity: function() {
                const opacity = this.options.opacity;
                if (this._icon) {
                    setOpacity(this._icon, opacity);
                }
                if (this._shadow) {
                    setOpacity(this._shadow, opacity);
                }
            },
            _bringToFront: function() {
                this._updateZIndex(this.options.riseOffset);
            },
            _resetZIndex: function() {
                this._updateZIndex(0);
            },
            _panOnFocus: function() {
                const _map = this._map;
                if (_map) {
                    const t = this.options.icon.options;
                    const n = t.iconSize ? P(t.iconSize) : P(0, 0);
                    const paddingTopLeft = t.iconAnchor ? P(t.iconAnchor) : P(0, 0);
                    _map.panInside(this._latlng, {
                        paddingTopLeft,
                        paddingBottomRight: n.subtract(paddingTopLeft)
                    });
                }
            },
            _getPopupAnchor: function() {
                return this.options.icon.options.popupAnchor;
            },
            _getTooltipAnchor: function() {
                return this.options.icon.options.tooltipAnchor;
            }
        });
        function or(e, t) {
            return new ar(e, t);
        }
        const sr = Xn.extend({
            options: {
                stroke: true,
                color: `#3388ff`,
                weight: 3,
                opacity: 1,
                lineCap: `round`,
                lineJoin: `round`,
                dashArray: null,
                dashOffset: null,
                fill: false,
                fillColor: null,
                fillOpacity: 0.2,
                fillRule: `evenodd`,
                interactive: true,
                bubblingMouseEvents: true
            },
            beforeAdd: function(e) {
                this._renderer = e.getRenderer(this);
            },
            onAdd: function() {
                this._renderer._initPath(this);
                this._reset();
                this._renderer._addPath(this);
            },
            onRemove: function() {
                this._renderer._removePath(this);
            },
            redraw: function() {
                if (this._map) {
                    this._renderer._updatePath(this);
                }
                return this;
            },
            setStyle: function(e) {
                setOptions(this, e);
                if (this._renderer) {
                    this._renderer._updateStyle(this);
                    if (this.options.stroke && e && Object.prototype.hasOwnProperty.call(e, `weight`)) {
                        this._updateBounds();
                    }
                }
                return this;
            },
            bringToFront: function() {
                if (this._renderer) {
                    this._renderer._bringToFront(this);
                }
                return this;
            },
            bringToBack: function() {
                if (this._renderer) {
                    this._renderer._bringToBack(this);
                }
                return this;
            },
            getElement: function() {
                return this._path;
            },
            _reset: function() {
                this._project();
                this._update();
            },
            _clickTolerance: function() {
                return (this.options.stroke ? this.options.weight / 2 : 0) + (this._renderer.options.tolerance || 0);
            }
        });
        const cr = sr.extend({
            options: {
                fill: true,
                radius: 10
            },
            initialize: function(e, t) {
                setOptions(this, t);
                this._latlng = V(e);
                this._radius = this.options.radius;
            },
            setLatLng: function(e) {
                const _latlng = this._latlng;
                this._latlng = V(e);
                this.redraw();
                return this.fire(`move`, {
                    oldLatLng: _latlng,
                    latlng: this._latlng
                });
            },
            getLatLng: function() {
                return this._latlng;
            },
            setRadius: function(e) {
                this.options.radius = this._radius = e;
                return this.redraw();
            },
            getRadius: function() {
                return this._radius;
            },
            setStyle: function(e) {
                const t = e && e.radius || this._radius;
                sr.prototype.setStyle.call(this, e);
                this.setRadius(t);
                return this;
            },
            _project: function() {
                this._point = this._map.latLngToLayerPoint(this._latlng);
                this._updateBounds();
            },
            _updateBounds: function() {
                const _radius = this._radius;
                const t = this._radiusY || _radius;
                const n = this._clickTolerance();
                const r = [
                    _radius + n,
                    t + n
                ];
                this._pxBounds = new F(this._point.subtract(r), this._point.add(r));
            },
            _update: function() {
                if (this._map) {
                    this._updatePath();
                }
            },
            _updatePath: function() {
                this._renderer._updateCircle(this);
            },
            _empty: function() {
                return this._radius && !this._renderer._bounds.intersects(this._pxBounds);
            },
            _containsPoint: function(e) {
                return e.distanceTo(this._point) <= this._radius + this._clickTolerance();
            }
        });
        function lr(e, t) {
            return new cr(e, t);
        }
        const ur = cr.extend({
            initialize: function(e, t, r) {
                if (typeof t === `number`) {
                    t = extend({}, r, {
                        radius: t
                    });
                }
                setOptions(this, t);
                this._latlng = V(e);
                if (isNaN(this.options.radius)) {
                    throw Error(`Circle radius cannot be NaN`);
                }
                this._mRadius = this.options.radius;
            },
            setRadius: function(e) {
                this._mRadius = e;
                return this.redraw();
            },
            getRadius: function() {
                return this._mRadius;
            },
            getBounds: function() {
                const e = [
                    this._radius,
                    this._radiusY || this._radius
                ];
                return new R(this._map.layerPointToLatLng(this._point.subtract(e)), this._map.layerPointToLatLng(this._point.add(e)));
            },
            setStyle: sr.prototype.setStyle,
            _project: function() {
                const lng = this._latlng.lng;
                const lat = this._latlng.lat;
                const _map = this._map;
                const crs = _map.options.crs;
                if (crs.distance === ee.distance) {
                    const i = Math.PI / 180;
                    const a = this._mRadius / ee.R / i;
                    const o = _map.project([
                        lat + a,
                        lng
                    ]);
                    const s = _map.project([
                        lat - a,
                        lng
                    ]);
                    const c = o.add(s).divideBy(2);
                    const l = _map.unproject(c).lat;
                    let u = Math.acos((Math.cos(a * i) - Math.sin(lat * i) * Math.sin(l * i)) / (Math.cos(lat * i) * Math.cos(l * i))) / i;
                    if (isNaN(u) || u === 0) {
                        u = a / Math.cos(Math.PI / 180 * lat);
                    }
                    this._point = c.subtract(_map.getPixelOrigin());
                    this._radius = isNaN(u) ? 0 : c.x - _map.project([
                        l,
                        lng - u
                    ]).x;
                    this._radiusY = c.y - o.y;
                } else {
                    const d = crs.unproject(crs.project(this._latlng).subtract([
                        this._mRadius,
                        0
                    ]));
                    this._point = _map.latLngToLayerPoint(this._latlng);
                    this._radius = this._point.x - _map.latLngToLayerPoint(d).x;
                }
                this._updateBounds();
            }
        });
        function dr(e, t, n) {
            return new ur(e, t, n);
        }
        const fr = sr.extend({
            options: {
                smoothFactor: 1,
                noClip: false
            },
            initialize: function(e, t) {
                setOptions(this, t);
                this._setLatLngs(e);
            },
            getLatLngs: function() {
                return this._latlngs;
            },
            setLatLngs: function(e) {
                this._setLatLngs(e);
                return this.redraw();
            },
            isEmpty: function() {
                return !this._latlngs.length;
            },
            closestLayerPoint: function(e) {
                let t = Infinity;
                let n = null;
                const r = _sqClosestPointOnSegment;
                let i;
                let a;
                for(let o = 0, s = this._parts.length; o < s; o++){
                    const _part = this._parts[o];
                    for(let l = 1, u = _part.length; l < u; l++){
                        i = _part[l - 1];
                        a = _part[l];
                        const d = r(e, i, a, true);
                        if (d < t) {
                            t = d;
                            n = r(e, i, a);
                        }
                    }
                }
                if (n) {
                    n.distance = Math.sqrt(t);
                }
                return n;
            },
            getCenter: function() {
                if (!this._map) {
                    throw Error(`Must add layer to map before using getCenter()`);
                }
                return polylineCenter(this._defaultShape(), this._map.options.crs);
            },
            getBounds: function() {
                return this._bounds;
            },
            addLatLng: function(e, t) {
                t ||= this._defaultShape();
                e = V(e);
                t.push(e);
                this._bounds.extend(e);
                return this.redraw();
            },
            _setLatLngs: function(e) {
                this._bounds = new R;
                this._latlngs = this._convertLatLngs(e);
            },
            _defaultShape: function() {
                if (isFlat(this._latlngs)) {
                    return this._latlngs;
                }
                return this._latlngs[0];
            },
            _convertLatLngs: function(e) {
                const t = [];
                const n = isFlat(e);
                for(let r = 0, i = e.length; r < i; r++){
                    if (n) {
                        t[r] = V(e[r]);
                        this._bounds.extend(t[r]);
                    } else {
                        t[r] = this._convertLatLngs(e[r]);
                    }
                }
                return t;
            },
            _project: function() {
                const e = new F;
                this._rings = [];
                this._projectLatlngs(this._latlngs, this._rings, e);
                if (this._bounds.isValid() && e.isValid()) {
                    this._rawPxBounds = e;
                    this._updateBounds();
                }
            },
            _updateBounds: function() {
                const e = this._clickTolerance();
                const t = new M(e, e);
                if (this._rawPxBounds) {
                    this._pxBounds = new F([
                        this._rawPxBounds.min.subtract(t),
                        this._rawPxBounds.max.add(t)
                    ]);
                }
            },
            _projectLatlngs: function(e, t, n) {
                const r = e[0] instanceof B;
                const e_length = e.length;
                let a;
                let o;
                if (r) {
                    o = [];
                    for(a = 0; a < e_length; a++){
                        o[a] = this._map.latLngToLayerPoint(e[a]);
                        n.extend(o[a]);
                    }
                    t.push(o);
                } else {
                    for(a = 0; a < e_length; a++){
                        this._projectLatlngs(e[a], t, n);
                    }
                }
            },
            _clipPoints: function() {
                const _bounds = this._renderer._bounds;
                this._parts = [];
                if (this._pxBounds && this._pxBounds.intersects(_bounds)) {
                    if (this.options.noClip) {
                        this._parts = this._rings;
                    } else {
                        const t = this._parts;
                        let r;
                        let i = 0;
                        let o;
                        let s;
                        let c;
                        for(let n = 0, a = this._rings.length; n < a; n++){
                            c = this._rings[n];
                            r = 0;
                            for(o = c.length; r < o - 1; r++){
                                s = clipSegment(c[r], c[r + 1], _bounds, r, true);
                                if (s) {
                                    t[i] = t[i] || [];
                                    t[i].push(s[0]);
                                    if (s[1] !== c[r + 1] || r === o - 2) {
                                        t[i].push(s[1]);
                                        i++;
                                    }
                                }
                            }
                        }
                    }
                }
            },
            _simplifyPoints: function() {
                const _parts = this._parts;
                const smoothFactor = this.options.smoothFactor;
                for(let n = 0, r = _parts.length; n < r; n++){
                    _parts[n] = simplify(_parts[n], smoothFactor);
                }
            },
            _update: function() {
                if (this._map) {
                    this._clipPoints();
                    this._simplifyPoints();
                    this._updatePath();
                }
            },
            _updatePath: function() {
                this._renderer._updatePoly(this);
            },
            _containsPoint: function(e, t) {
                let n;
                let r;
                let i;
                let a;
                let o;
                let s;
                const c = this._clickTolerance();
                if (!this._pxBounds || !this._pxBounds.contains(e)) {
                    return false;
                }
                n = 0;
                for(a = this._parts.length; n < a; n++){
                    s = this._parts[n];
                    r = 0;
                    o = s.length;
                    for(i = o - 1; r < o; i = r++){
                        if ((t || r !== 0) && pointToSegmentDistance(e, s[i], s[r]) <= c) {
                            return true;
                        }
                    }
                }
                return false;
            }
        });
        function pr(e, t) {
            return new fr(e, t);
        }
        fr._flat = _flat;
        const mr = fr.extend({
            options: {
                fill: true
            },
            isEmpty: function() {
                return !this._latlngs.length || !this._latlngs[0].length;
            },
            getCenter: function() {
                if (!this._map) {
                    throw Error(`Must add layer to map before using getCenter()`);
                }
                return polygonCenter(this._defaultShape(), this._map.options.crs);
            },
            _convertLatLngs: function(e) {
                const t = fr.prototype._convertLatLngs.call(this, e);
                const t_length = t.length;
                if (t_length >= 2 && t[0] instanceof B && t[0].equals(t[t_length - 1])) {
                    t.pop();
                }
                return t;
            },
            _setLatLngs: function(e) {
                fr.prototype._setLatLngs.call(this, e);
                if (isFlat(this._latlngs)) {
                    this._latlngs = [
                        this._latlngs
                    ];
                }
            },
            _defaultShape: function() {
                if (isFlat(this._latlngs[0])) {
                    return this._latlngs[0];
                }
                return this._latlngs[0][0];
            },
            _clipPoints: function() {
                let _bounds = this._renderer._bounds;
                const weight = this.options.weight;
                const n = new M(weight, weight);
                _bounds = new F(_bounds.min.subtract(n), _bounds.max.add(n));
                this._parts = [];
                if (this._pxBounds && this._pxBounds.intersects(_bounds)) {
                    if (this.options.noClip) {
                        this._parts = this._rings;
                    } else {
                        let a;
                        for(let r = 0, i = this._rings.length; r < i; r++){
                            a = clipPolygon(this._rings[r], _bounds, true);
                            if (a.length) {
                                this._parts.push(a);
                            }
                        }
                    }
                }
            },
            _updatePath: function() {
                this._renderer._updatePoly(this, true);
            },
            _containsPoint: function(e) {
                let t = false;
                let n;
                let r;
                let i;
                let a;
                let o;
                let s;
                let c;
                let l;
                if (!this._pxBounds || !this._pxBounds.contains(e)) {
                    return false;
                }
                a = 0;
                for(c = this._parts.length; a < c; a++){
                    n = this._parts[a];
                    o = 0;
                    l = n.length;
                    for(s = l - 1; o < l; s = o++){
                        r = n[o];
                        i = n[s];
                        if (r.y > e.y != i.y > e.y && e.x < (i.x - r.x) * (e.y - r.y) / (i.y - r.y) + r.x) {
                            t = !t;
                        }
                    }
                }
                return t || fr.prototype._containsPoint.call(this, e, true);
            }
        });
        function hr(e, t) {
            return new mr(e, t);
        }
        const gr = $n.extend({
            initialize: function(e, t) {
                setOptions(this, t);
                this._layers = {};
                if (e) {
                    this.addData(e);
                }
            },
            addData: function(e) {
                const t = isArray(e) ? e : e.features;
                let n;
                let r;
                let i;
                if (t) {
                    n = 0;
                    for(r = t.length; n < r; n++){
                        i = t[n];
                        if (i.geometries || i.geometry || i.features || i.coordinates) {
                            this.addData(i);
                        }
                    }
                    return this;
                }
                const options = this.options;
                if (options.filter && !options.filter(e)) {
                    return this;
                }
                const o = _r(e, options);
                if (o) {
                    o.feature = wr(e);
                    o.defaultOptions = o.options;
                    this.resetStyle(o);
                    if (options.onEachFeature) {
                        options.onEachFeature(e, o);
                    }
                    return this.addLayer(o);
                }
                return this;
            },
            resetStyle: function(e) {
                if (e === undefined) {
                    return this.eachLayer(this.resetStyle, this);
                }
                e.options = extend({}, e.defaultOptions);
                this._setLayerStyle(e, this.options.style);
                return this;
            },
            setStyle: function(e) {
                return this.eachLayer(function(t) {
                    this._setLayerStyle(t, e);
                }, this);
            },
            _setLayerStyle: function(e, t) {
                if (e.setStyle) {
                    if (typeof t === `function`) {
                        t = t(e.feature);
                    }
                    e.setStyle(t);
                }
            }
        });
        function _r(e, t) {
            const n = e.type === `Feature` ? e.geometry : e;
            const r = n ? n.coordinates : null;
            const i = [];
            const a = t && t.pointToLayer;
            const o = t && t.coordsToLatLng || yr;
            let s;
            let c;
            let l;
            let u;
            if (!r && !n) {
                return null;
            }
            switch(n.type){
                case `Point`:
                    s = o(r);
                    return vr(a, e, s, t);
                case `MultiPoint`:
                    l = 0;
                    for(u = r.length; l < u; l++){
                        s = o(r[l]);
                        i.push(vr(a, e, s, t));
                    }
                    return new $n(i);
                case `LineString`:
                case `MultiLineString`:
                    c = br(r, n.type === `LineString` ? 0 : 1, o);
                    return new fr(c, t);
                case `Polygon`:
                case `MultiPolygon`:
                    c = br(r, n.type === `Polygon` ? 1 : 2, o);
                    return new mr(c, t);
                case `GeometryCollection`:
                    l = 0;
                    for(u = n.geometries.length; l < u; l++){
                        const d = _r({
                            geometry: n.geometries[l],
                            type: `Feature`,
                            properties: e.properties
                        }, t);
                        if (d) {
                            i.push(d);
                        }
                    }
                    return new $n(i);
                case `FeatureCollection`:
                    l = 0;
                    for(u = n.features.length; l < u; l++){
                        const f = _r(n.features[l], t);
                        if (f) {
                            i.push(f);
                        }
                    }
                    return new $n(i);
                default:
                    throw Error(`Invalid GeoJSON object.`);
            }
        }
        function vr(e, t, n, r) {
            if (e) {
                return e(t, n);
            }
            return new ar(n, r && r.markersInheritOptions && r);
        }
        function yr(e) {
            return new B(e[1], e[0], e[2]);
        }
        function br(e, t, n) {
            const r = [];
            let o;
            for(let i = 0, a = e.length; i < a; i++){
                o = t ? br(e[i], t - 1, n) : (n || yr)(e[i]);
                r.push(o);
            }
            return r;
        }
        function xr(e, t) {
            e = V(e);
            if (e.alt === undefined) {
                return [
                    formatNum(e.lng, t),
                    formatNum(e.lat, t)
                ];
            }
            return [
                formatNum(e.lng, t),
                formatNum(e.lat, t),
                formatNum(e.alt, t)
            ];
        }
        function Sr(e, t, n, r) {
            const i = [];
            for(let a = 0, o = e.length; a < o; a++){
                i.push(t ? Sr(e[a], isFlat(e[a]) ? 0 : t - 1, n, r) : xr(e[a], r));
            }
            if (!t && n && i.length > 0) {
                i.push(i[0].slice());
            }
            return i;
        }
        function Cr(e, t) {
            if (e.feature) {
                return extend({}, e.feature, {
                    geometry: t
                });
            }
            return wr(t);
        }
        function wr(e) {
            if (e.type === `Feature` || e.type === `FeatureCollection`) {
                return e;
            }
            return {
                type: `Feature`,
                properties: {},
                geometry: e
            };
        }
        const Tr = {
            toGeoJSON: function(e) {
                return Cr(this, {
                    type: `Point`,
                    coordinates: xr(this.getLatLng(), e)
                });
            }
        };
        ar.include(Tr);
        ur.include(Tr);
        cr.include(Tr);
        fr.include({
            toGeoJSON: function(e) {
                const t = !isFlat(this._latlngs);
                const coordinates = Sr(this._latlngs, +!!t, false, e);
                return Cr(this, {
                    type: `${t ? `Multi` : ``}LineString`,
                    coordinates
                });
            }
        });
        mr.include({
            toGeoJSON: function(e) {
                const t = !isFlat(this._latlngs);
                const n = t && !isFlat(this._latlngs[0]);
                let r = Sr(this._latlngs, n ? 2 : +!!t, true, e);
                if (!t) {
                    r = [
                        r
                    ];
                }
                return Cr(this, {
                    type: `${n ? `Multi` : ``}Polygon`,
                    coordinates: r
                });
            }
        });
        Zn.include({
            toMultiPoint: function(e) {
                const t = [];
                this.eachLayer(function(n) {
                    t.push(n.toGeoJSON(e).geometry.coordinates);
                });
                return Cr(this, {
                    type: `MultiPoint`,
                    coordinates: t
                });
            },
            toGeoJSON: function(e) {
                const t = this.feature && this.feature.geometry && this.feature.geometry.type;
                if (t === `MultiPoint`) {
                    return this.toMultiPoint(e);
                }
                const n = t === `GeometryCollection`;
                const r = [];
                this.eachLayer(function(t) {
                    if (t.toGeoJSON) {
                        const i = t.toGeoJSON(e);
                        if (n) {
                            r.push(i.geometry);
                        } else {
                            const a = wr(i);
                            if (a.type === `FeatureCollection`) {
                                r.push.apply(r, a.features);
                            } else {
                                r.push(a);
                            }
                        }
                    }
                });
                if (n) {
                    return Cr(this, {
                        geometries: r,
                        type: `GeometryCollection`
                    });
                }
                return {
                    type: `FeatureCollection`,
                    features: r
                };
            }
        });
        function Er(e, t) {
            return new gr(e, t);
        }
        const Dr = Er;
        const Or = Xn.extend({
            options: {
                opacity: 1,
                alt: ``,
                interactive: false,
                crossOrigin: false,
                errorOverlayUrl: ``,
                zIndex: 1,
                className: ``
            },
            initialize: function(e, t, n) {
                this._url = e;
                this._bounds = z(t);
                setOptions(this, n);
            },
            onAdd: function() {
                if (!this._image) {
                    this._initImage();
                    if (this.options.opacity < 1) {
                        this._updateOpacity();
                    }
                }
                if (this.options.interactive) {
                    addClass(this._image, `leaflet-interactive`);
                    this.addInteractiveTarget(this._image);
                }
                this.getPane().appendChild(this._image);
                this._reset();
            },
            onRemove: function() {
                remove(this._image);
                if (this.options.interactive) {
                    this.removeInteractiveTarget(this._image);
                }
            },
            setOpacity: function(e) {
                this.options.opacity = e;
                if (this._image) {
                    this._updateOpacity();
                }
                return this;
            },
            setStyle: function(e) {
                if (e.opacity) {
                    this.setOpacity(e.opacity);
                }
                return this;
            },
            bringToFront: function() {
                if (this._map) {
                    toFront(this._image);
                }
                return this;
            },
            bringToBack: function() {
                if (this._map) {
                    toBack(this._image);
                }
                return this;
            },
            setUrl: function(e) {
                this._url = e;
                if (this._image) {
                    this._image.src = e;
                }
                return this;
            },
            setBounds: function(e) {
                this._bounds = z(e);
                if (this._map) {
                    this._reset();
                }
                return this;
            },
            getEvents: function() {
                const e = {
                    zoom: this._reset,
                    viewreset: this._reset
                };
                if (this._zoomAnimated) {
                    e.zoomanim = this._animateZoom;
                }
                return e;
            },
            setZIndex: function(e) {
                this.options.zIndex = e;
                this._updateZIndex();
                return this;
            },
            getBounds: function() {
                return this._bounds;
            },
            getElement: function() {
                return this._image;
            },
            _initImage: function() {
                const e = this._url.tagName === `IMG`;
                const t = this._image = e ? this._url : mt(`img`);
                addClass(t, `leaflet-image-layer`);
                if (this._zoomAnimated) {
                    addClass(t, `leaflet-zoom-animated`);
                }
                if (this.options.className) {
                    addClass(t, this.options.className);
                }
                t.onselectstart = l;
                t.onmousemove = l;
                t.onload = bind(this.fire, this, `load`);
                t.onerror = bind(this._overlayOnError, this, `error`);
                if (this.options.crossOrigin || this.options.crossOrigin === ``) {
                    t.crossOrigin = this.options.crossOrigin === true ? `` : this.options.crossOrigin;
                }
                if (this.options.zIndex) {
                    this._updateZIndex();
                }
                if (e) {
                    this._url = t.src;
                } else {
                    t.src = this._url;
                    t.alt = this.options.alt;
                }
            },
            _animateZoom: function(e) {
                const t = this._map.getZoomScale(e.zoom);
                const min = this._map._latLngBoundsToNewLayerBounds(this._bounds, e.zoom, e.center).min;
                setTransform(this._image, min, t);
            },
            _reset: function() {
                const _image = this._image;
                const t = new F(this._map.latLngToLayerPoint(this._bounds.getNorthWest()), this._map.latLngToLayerPoint(this._bounds.getSouthEast()));
                const n = t.getSize();
                setPosition(_image, t.min);
                _image.style.width = `${n.x}px`;
                _image.style.height = `${n.y}px`;
            },
            _updateOpacity: function() {
                setOpacity(this._image, this.options.opacity);
            },
            _updateZIndex: function() {
                if (this._image && this.options.zIndex !== undefined && this.options.zIndex !== null) {
                    this._image.style.zIndex = this.options.zIndex;
                }
            },
            _overlayOnError: function() {
                this.fire(`error`);
                const errorOverlayUrl = this.options.errorOverlayUrl;
                if (errorOverlayUrl && this._url !== errorOverlayUrl) {
                    this._url = errorOverlayUrl;
                    this._image.src = errorOverlayUrl;
                }
            },
            getCenter: function() {
                return this._bounds.getCenter();
            }
        });
        const kr = function(e, t, n) {
            return new Or(e, t, n);
        };
        const Ar = Or.extend({
            options: {
                autoplay: true,
                loop: true,
                keepAspectRatio: true,
                muted: false,
                playsInline: true
            },
            _initImage: function() {
                const e = this._url.tagName === `VIDEO`;
                const t = this._image = e ? this._url : mt(`video`);
                addClass(t, `leaflet-image-layer`);
                if (this._zoomAnimated) {
                    addClass(t, `leaflet-zoom-animated`);
                }
                if (this.options.className) {
                    addClass(t, this.options.className);
                }
                t.onselectstart = l;
                t.onmousemove = l;
                t.onloadeddata = bind(this.fire, this, `load`);
                if (e) {
                    const r = [];
                    for(var n = t.getElementsByTagName(`source`), a = 0; a < n.length; a++){
                        r.push(n[a].src);
                    }
                    this._url = n.length > 0 ? r : [
                        t.src
                    ];
                } else {
                    if (!isArray(this._url)) {
                        this._url = [
                            this._url
                        ];
                    }
                    if (!this.options.keepAspectRatio && Object.prototype.hasOwnProperty.call(t.style, `objectFit`)) {
                        t.style.objectFit = `fill`;
                    }
                    t.autoplay = !!this.options.autoplay;
                    t.loop = !!this.options.loop;
                    t.muted = !!this.options.muted;
                    t.playsInline = !!this.options.playsInline;
                    for(let o = 0; o < this._url.length; o++){
                        const s = mt(`source`);
                        s.src = this._url[o];
                        t.appendChild(s);
                    }
                }
            }
        });
        function jr(e, t, n) {
            return new Ar(e, t, n);
        }
        const Mr = Or.extend({
            _initImage: function() {
                const e = this._image = this._url;
                addClass(e, `leaflet-image-layer`);
                if (this._zoomAnimated) {
                    addClass(e, `leaflet-zoom-animated`);
                }
                if (this.options.className) {
                    addClass(e, this.options.className);
                }
                e.onselectstart = l;
                e.onmousemove = l;
            }
        });
        function Nr(e, t, n) {
            return new Mr(e, t, n);
        }
        const Pr = Xn.extend({
            options: {
                interactive: false,
                offset: [
                    0,
                    0
                ],
                className: ``,
                pane: undefined,
                content: ``
            },
            initialize: function(e, t) {
                if (e && (e instanceof B || isArray(e))) {
                    this._latlng = V(e);
                    setOptions(this, t);
                } else {
                    setOptions(this, e);
                    this._source = t;
                }
                if (this.options.content) {
                    this._content = this.options.content;
                }
            },
            openOn: function(e) {
                e = arguments.length ? e : this._source._map;
                if (!e.hasLayer(this)) {
                    e.addLayer(this);
                }
                return this;
            },
            close: function() {
                if (this._map) {
                    this._map.removeLayer(this);
                }
                return this;
            },
            toggle: function(e) {
                if (this._map) {
                    this.close();
                } else {
                    if (arguments.length) {
                        this._source = e;
                    } else {
                        e = this._source;
                    }
                    this._prepareOpen();
                    this.openOn(e._map);
                }
                return this;
            },
            onAdd: function(e) {
                this._zoomAnimated = e._zoomAnimated;
                if (!this._container) {
                    this._initLayout();
                }
                if (e._fadeAnimated) {
                    setOpacity(this._container, 0);
                }
                clearTimeout(this._removeTimeout);
                this.getPane().appendChild(this._container);
                this.update();
                if (e._fadeAnimated) {
                    setOpacity(this._container, 1);
                }
                this.bringToFront();
                if (this.options.interactive) {
                    addClass(this._container, `leaflet-interactive`);
                    this.addInteractiveTarget(this._container);
                }
            },
            onRemove: function(e) {
                if (e._fadeAnimated) {
                    setOpacity(this._container, 0);
                    this._removeTimeout = setTimeout(bind(remove, undefined, this._container), 200);
                } else {
                    remove(this._container);
                }
                if (this.options.interactive) {
                    removeClass(this._container, `leaflet-interactive`);
                    this.removeInteractiveTarget(this._container);
                }
            },
            getLatLng: function() {
                return this._latlng;
            },
            setLatLng: function(e) {
                this._latlng = V(e);
                if (this._map) {
                    this._updatePosition();
                    this._adjustPan();
                }
                return this;
            },
            getContent: function() {
                return this._content;
            },
            setContent: function(e) {
                this._content = e;
                this.update();
                return this;
            },
            getElement: function() {
                return this._container;
            },
            update: function() {
                if (this._map) {
                    this._container.style.visibility = `hidden`;
                    this._updateContent();
                    this._updateLayout();
                    this._updatePosition();
                    this._container.style.visibility = ``;
                    this._adjustPan();
                }
            },
            getEvents: function() {
                const e = {
                    zoom: this._updatePosition,
                    viewreset: this._updatePosition
                };
                if (this._zoomAnimated) {
                    e.zoomanim = this._animateZoom;
                }
                return e;
            },
            isOpen: function() {
                return !!this._map && this._map.hasLayer(this);
            },
            bringToFront: function() {
                if (this._map) {
                    toFront(this._container);
                }
                return this;
            },
            bringToBack: function() {
                if (this._map) {
                    toBack(this._container);
                }
                return this;
            },
            _prepareOpen: function(e) {
                let _source = this._source;
                if (!_source._map) {
                    return false;
                }
                if (_source instanceof $n) {
                    _source = null;
                    const n = this._source._layers;
                    for(const r in n){
                        if (n[r]._map) {
                            _source = n[r];
                            break;
                        }
                    }
                    if (!_source) {
                        return false;
                    }
                    this._source = _source;
                }
                if (!e) {
                    if (_source.getCenter) {
                        e = _source.getCenter();
                    } else if (_source.getLatLng) {
                        e = _source.getLatLng();
                    } else if (_source.getBounds) {
                        e = _source.getBounds().getCenter();
                    } else {
                        throw Error(`Unable to get source layer LatLng.`);
                    }
                }
                this.setLatLng(e);
                if (this._map) {
                    this.update();
                }
                return true;
            },
            _updateContent: function() {
                if (this._content) {
                    const e = this._contentNode;
                    const t = typeof this._content === `function` ? this._content(this._source || this) : this._content;
                    if (typeof t === `string`) {
                        e.innerHTML = t;
                    } else {
                        while(e.hasChildNodes()){
                            e.removeChild(e.firstChild);
                        }
                        e.appendChild(t);
                    }
                    this.fire(`contentupdate`);
                }
            },
            _updatePosition: function() {
                if (this._map) {
                    const e = this._map.latLngToLayerPoint(this._latlng);
                    let t = P(this.options.offset);
                    const n = this._getAnchor();
                    if (this._zoomAnimated) {
                        setPosition(this._container, e.add(n));
                    } else {
                        t = t.add(e).add(n);
                    }
                    const r = this._containerBottom = -t.y;
                    const i = this._containerLeft = -Math.round(this._containerWidth / 2) + t.x;
                    this._container.style.bottom = `${r}px`;
                    this._container.style.left = `${i}px`;
                }
            },
            _getAnchor: function() {
                return [
                    0,
                    0
                ];
            }
        });
        ln.include({
            _initOverlay: function(e, t, n, r) {
                let i = t;
                if (!(i instanceof e)) {
                    i = new e(r).setContent(t);
                }
                if (n) {
                    i.setLatLng(n);
                }
                return i;
            }
        });
        Xn.include({
            _initOverlay: function(e, t, n, r) {
                let i = n;
                if (i instanceof e) {
                    setOptions(i, r);
                    i._source = this;
                } else {
                    i = t && !r ? t : new e(r, this);
                    i.setContent(n);
                }
                return i;
            }
        });
        const Fr = Pr.extend({
            options: {
                pane: `popupPane`,
                offset: [
                    0,
                    7
                ],
                maxWidth: 300,
                minWidth: 50,
                maxHeight: null,
                autoPan: true,
                autoPanPaddingTopLeft: null,
                autoPanPaddingBottomRight: null,
                autoPanPadding: [
                    5,
                    5
                ],
                keepInView: false,
                closeButton: true,
                autoClose: true,
                closeOnEscapeKey: true,
                className: ``
            },
            openOn: function(e) {
                e = arguments.length ? e : this._source._map;
                if (!e.hasLayer(this) && e._popup && e._popup.options.autoClose) {
                    e.removeLayer(e._popup);
                }
                e._popup = this;
                return Pr.prototype.openOn.call(this, e);
            },
            onAdd: function(e) {
                Pr.prototype.onAdd.call(this, e);
                e.fire(`popupopen`, {
                    popup: this
                });
                if (this._source) {
                    this._source.fire(`popupopen`, {
                        popup: this
                    }, true);
                    if (!(this._source instanceof sr)) {
                        this._source.on(`preclick`, stopPropagation);
                    }
                }
            },
            onRemove: function(e) {
                Pr.prototype.onRemove.call(this, e);
                e.fire(`popupclose`, {
                    popup: this
                });
                if (this._source) {
                    this._source.fire(`popupclose`, {
                        popup: this
                    }, true);
                    if (!(this._source instanceof sr)) {
                        this._source.off(`preclick`, stopPropagation);
                    }
                }
            },
            getEvents: function() {
                const e = Pr.prototype.getEvents.call(this);
                if (this.options.closeOnClick === undefined ? this._map.options.closePopupOnClick : this.options.closeOnClick) {
                    e.preclick = this.close;
                }
                if (this.options.keepInView) {
                    e.moveend = this._adjustPan;
                }
                return e;
            },
            _initLayout: function() {
                const e = `leaflet-popup`;
                const t = this._container = mt(`div`, `${e} ${this.options.className || ``} leaflet-zoom-animated`);
                const n = this._wrapper = mt(`div`, `${e}-content-wrapper`, t);
                this._contentNode = mt(`div`, `${e}-content`, n);
                disableClickPropagation(t);
                disableScrollPropagation(this._contentNode);
                Ut(t, `contextmenu`, stopPropagation);
                this._tipContainer = mt(`div`, `${e}-tip-container`, t);
                this._tip = mt(`div`, `${e}-tip`, this._tipContainer);
                if (this.options.closeButton) {
                    const r = this._closeButton = mt(`a`, `${e}-close-button`, t);
                    r.setAttribute(`role`, `button`);
                    r.setAttribute(`aria-label`, `Close popup`);
                    r.href = `#close`;
                    r.innerHTML = `<span aria-hidden="true">&#215;</span>`;
                    Ut(r, `click`, function(e) {
                        preventDefault(e);
                        this.close();
                    }, this);
                }
            },
            _updateLayout: function() {
                const _contentNode = this._contentNode;
                const e_style = _contentNode.style;
                e_style.width = ``;
                e_style.whiteSpace = `nowrap`;
                let e_offsetWidth = _contentNode.offsetWidth;
                e_offsetWidth = Math.min(e_offsetWidth, this.options.maxWidth);
                e_offsetWidth = Math.max(e_offsetWidth, this.options.minWidth);
                e_style.width = `${e_offsetWidth + 1}px`;
                e_style.whiteSpace = ``;
                e_style.height = ``;
                const e_offsetHeight = _contentNode.offsetHeight;
                const maxHeight = this.options.maxHeight;
                const a = `leaflet-popup-scrolled`;
                if (maxHeight && e_offsetHeight > maxHeight) {
                    e_style.height = `${maxHeight}px`;
                    addClass(_contentNode, a);
                } else {
                    removeClass(_contentNode, a);
                }
                this._containerWidth = this._container.offsetWidth;
            },
            _animateZoom: function(e) {
                const t = this._map._latLngToNewLayerPoint(this._latlng, e.zoom, e.center);
                const n = this._getAnchor();
                setPosition(this._container, t.add(n));
            },
            _adjustPan: function() {
                if (this.options.autoPan) {
                    if (this._map._panAnim) {
                        this._map._panAnim.stop();
                    }
                    if (this._autopanning) {
                        this._autopanning = false;
                    } else {
                        const e = this._map;
                        const t = parseInt(getStyle(this._container, `marginBottom`), 10) || 0;
                        const n = this._container.offsetHeight + t;
                        const r = this._containerWidth;
                        const i = new M(this._containerLeft, -n - this._containerBottom);
                        i._add(kt(this._container));
                        const a = e.layerPointToContainerPoint(i);
                        const o = P(this.options.autoPanPadding);
                        const s = P(this.options.autoPanPaddingTopLeft || o);
                        const c = P(this.options.autoPanPaddingBottomRight || o);
                        const l = e.getSize();
                        let u = 0;
                        let d = 0;
                        if (a.x + r + c.x > l.x) {
                            u = a.x + r - l.x + c.x;
                        }
                        if (a.x - u - s.x < 0) {
                            u = a.x - s.x;
                        }
                        if (a.y + n + c.y > l.y) {
                            d = a.y + n - l.y + c.y;
                        }
                        if (a.y - d - s.y < 0) {
                            d = a.y - s.y;
                        }
                        if (u || d) {
                            if (this.options.keepInView) {
                                this._autopanning = true;
                            }
                            e.fire(`autopanstart`).panBy([
                                u,
                                d
                            ]);
                        }
                    }
                }
            },
            _getAnchor: function() {
                return P(this._source && this._source._getPopupAnchor ? this._source._getPopupAnchor() : [
                    0,
                    0
                ]);
            }
        });
        const Ir = function(e, t) {
            return new Fr(e, t);
        };
        ln.mergeOptions({
            closePopupOnClick: true
        });
        ln.include({
            openPopup: function(e, t, n) {
                this._initOverlay(Fr, e, t, n).openOn(this);
                return this;
            },
            closePopup: function(e) {
                e = arguments.length ? e : this._popup;
                if (e) {
                    e.close();
                }
                return this;
            }
        });
        Xn.include({
            bindPopup: function(e, t) {
                this._popup = this._initOverlay(Fr, this._popup, e, t);
                this._popupHandlersAdded ||= (this.on({
                    click: this._openPopup,
                    keypress: this._onKeyPress,
                    remove: this.closePopup,
                    move: this._movePopup
                }), true);
                return this;
            },
            unbindPopup: function() {
                this._popup &&= (this.off({
                    click: this._openPopup,
                    keypress: this._onKeyPress,
                    remove: this.closePopup,
                    move: this._movePopup
                }), this._popupHandlersAdded = false, null);
                return this;
            },
            openPopup: function(e) {
                if (this._popup) {
                    if (!(this instanceof $n)) {
                        this._popup._source = this;
                    }
                    if (this._popup._prepareOpen(e || this._latlng)) {
                        this._popup.openOn(this._map);
                    }
                }
                return this;
            },
            closePopup: function() {
                if (this._popup) {
                    this._popup.close();
                }
                return this;
            },
            togglePopup: function() {
                if (this._popup) {
                    this._popup.toggle(this);
                }
                return this;
            },
            isPopupOpen: function() {
                if (this._popup) {
                    return this._popup.isOpen();
                }
                return false;
            },
            setPopupContent: function(e) {
                if (this._popup) {
                    this._popup.setContent(e);
                }
                return this;
            },
            getPopup: function() {
                return this._popup;
            },
            _openPopup: function(e) {
                if (this._popup && this._map) {
                    en(e);
                    const t = e.layer || e.target;
                    if (this._popup._source === t && !(t instanceof sr)) {
                        if (this._map.hasLayer(this._popup)) {
                            this.closePopup();
                        } else {
                            this.openPopup(e.latlng);
                        }
                    } else {
                        this._popup._source = t;
                        this.openPopup(e.latlng);
                    }
                }
            },
            _movePopup: function(e) {
                this._popup.setLatLng(e.latlng);
            },
            _onKeyPress: function(e) {
                if (e.originalEvent.keyCode === 13) {
                    this._openPopup(e);
                }
            }
        });
        const Lr = Pr.extend({
            options: {
                pane: `tooltipPane`,
                offset: [
                    0,
                    0
                ],
                direction: `auto`,
                permanent: false,
                sticky: false,
                opacity: 0.9
            },
            onAdd: function(e) {
                Pr.prototype.onAdd.call(this, e);
                this.setOpacity(this.options.opacity);
                e.fire(`tooltipopen`, {
                    tooltip: this
                });
                if (this._source) {
                    this.addEventParent(this._source);
                    this._source.fire(`tooltipopen`, {
                        tooltip: this
                    }, true);
                }
            },
            onRemove: function(e) {
                Pr.prototype.onRemove.call(this, e);
                e.fire(`tooltipclose`, {
                    tooltip: this
                });
                if (this._source) {
                    this.removeEventParent(this._source);
                    this._source.fire(`tooltipclose`, {
                        tooltip: this
                    }, true);
                }
            },
            getEvents: function() {
                const e = Pr.prototype.getEvents.call(this);
                if (!this.options.permanent) {
                    e.preclick = this.close;
                }
                return e;
            },
            _initLayout: function() {
                const e = `leaflet-tooltip ${this.options.className || ``} leaflet-zoom-${this._zoomAnimated ? `animated` : `hide`}`;
                this._contentNode = this._container = mt(`div`, e);
                this._container.setAttribute(`role`, `tooltip`);
                this._container.setAttribute(`id`, `leaflet-tooltip-${stamp(this)}`);
            },
            _updateLayout: function() {},
            _adjustPan: function() {},
            _setPosition: function(e) {
                let t;
                let n;
                const _map = this._map;
                const _container = this._container;
                const a = _map.latLngToContainerPoint(_map.getCenter());
                const o = _map.layerPointToContainerPoint(e);
                let direction = this.options.direction;
                const { offsetWidth, offsetHeight } = _container;
                const u = P(this.options.offset);
                const d = this._getAnchor();
                if (direction === `top`) {
                    t = offsetWidth / 2;
                    n = offsetHeight;
                } else if (direction === `bottom`) {
                    t = offsetWidth / 2;
                    n = 0;
                } else if (direction === `center`) {
                    t = offsetWidth / 2;
                    n = offsetHeight / 2;
                } else if (direction === `right`) {
                    t = 0;
                    n = offsetHeight / 2;
                } else if (direction === `left`) {
                    t = offsetWidth;
                    n = offsetHeight / 2;
                } else if (o.x < a.x) {
                    direction = `right`;
                    t = 0;
                    n = offsetHeight / 2;
                } else {
                    direction = `left`;
                    t = offsetWidth + (u.x + d.x) * 2;
                    n = offsetHeight / 2;
                }
                e = e.subtract(P(t, n, true)).add(u).add(d);
                removeClass(_container, `leaflet-tooltip-right`);
                removeClass(_container, `leaflet-tooltip-left`);
                removeClass(_container, `leaflet-tooltip-top`);
                removeClass(_container, `leaflet-tooltip-bottom`);
                addClass(_container, `leaflet-tooltip-${direction}`);
                setPosition(_container, e);
            },
            _updatePosition: function() {
                const e = this._map.latLngToLayerPoint(this._latlng);
                this._setPosition(e);
            },
            setOpacity: function(e) {
                this.options.opacity = e;
                if (this._container) {
                    setOpacity(this._container, e);
                }
            },
            _animateZoom: function(e) {
                const t = this._map._latLngToNewLayerPoint(this._latlng, e.zoom, e.center);
                this._setPosition(t);
            },
            _getAnchor: function() {
                return P(this._source && this._source._getTooltipAnchor && !this.options.sticky ? this._source._getTooltipAnchor() : [
                    0,
                    0
                ]);
            }
        });
        const Rr = function(e, t) {
            return new Lr(e, t);
        };
        ln.include({
            openTooltip: function(e, t, n) {
                this._initOverlay(Lr, e, t, n).openOn(this);
                return this;
            },
            closeTooltip: function(e) {
                e.close();
                return this;
            }
        });
        Xn.include({
            bindTooltip: function(e, t) {
                if (this._tooltip && this.isTooltipOpen()) {
                    this.unbindTooltip();
                }
                this._tooltip = this._initOverlay(Lr, this._tooltip, e, t);
                this._initTooltipInteractions();
                if (this._tooltip.options.permanent && this._map && this._map.hasLayer(this)) {
                    this.openTooltip();
                }
                return this;
            },
            unbindTooltip: function() {
                this._tooltip &&= (this._initTooltipInteractions(true), this.closeTooltip(), null);
                return this;
            },
            _initTooltipInteractions: function(e) {
                if (e || !this._tooltipHandlersAdded) {
                    const t = e ? `off` : `on`;
                    const n = {
                        remove: this.closeTooltip,
                        move: this._moveTooltip
                    };
                    if (this._tooltip.options.permanent) {
                        n.add = this._openTooltip;
                    } else {
                        n.mouseover = this._openTooltip;
                        n.mouseout = this.closeTooltip;
                        n.click = this._openTooltip;
                        if (this._map) {
                            this._addFocusListeners();
                        } else {
                            n.add = this._addFocusListeners;
                        }
                    }
                    if (this._tooltip.options.sticky) {
                        n.mousemove = this._moveTooltip;
                    }
                    this[t](n);
                    this._tooltipHandlersAdded = !e;
                }
            },
            openTooltip: function(e) {
                if (this._tooltip) {
                    if (!(this instanceof $n)) {
                        this._tooltip._source = this;
                    }
                    if (this._tooltip._prepareOpen(e)) {
                        this._tooltip.openOn(this._map);
                        if (this.getElement) {
                            this._setAriaDescribedByOnLayer(this);
                        } else if (this.eachLayer) {
                            this.eachLayer(this._setAriaDescribedByOnLayer, this);
                        }
                    }
                }
                return this;
            },
            closeTooltip: function() {
                if (this._tooltip) {
                    return this._tooltip.close();
                }
            },
            toggleTooltip: function() {
                if (this._tooltip) {
                    this._tooltip.toggle(this);
                }
                return this;
            },
            isTooltipOpen: function() {
                return this._tooltip.isOpen();
            },
            setTooltipContent: function(e) {
                if (this._tooltip) {
                    this._tooltip.setContent(e);
                }
                return this;
            },
            getTooltip: function() {
                return this._tooltip;
            },
            _addFocusListeners: function() {
                if (this.getElement) {
                    this._addFocusListenersOnLayer(this);
                } else if (this.eachLayer) {
                    this.eachLayer(this._addFocusListenersOnLayer, this);
                }
            },
            _addFocusListenersOnLayer: function(e) {
                const t = typeof e.getElement === `function` && e.getElement();
                if (t) {
                    Ut(t, `focus`, function() {
                        this._tooltip._source = e;
                        this.openTooltip();
                    }, this);
                    Ut(t, `blur`, this.closeTooltip, this);
                }
            },
            _setAriaDescribedByOnLayer: function(e) {
                const t = typeof e.getElement === `function` && e.getElement();
                if (t) {
                    t.setAttribute(`aria-describedby`, this._tooltip._container.id);
                }
            },
            _openTooltip: function(e) {
                if (this._tooltip && this._map) {
                    if (this._map.dragging && this._map.dragging.moving() && !this._openOnceFlag) {
                        this._openOnceFlag = true;
                        const t = this;
                        this._map.once(`moveend`, function() {
                            t._openOnceFlag = false;
                            t._openTooltip(e);
                        });
                    } else {
                        this._tooltip._source = e.layer || e.target;
                        this.openTooltip(this._tooltip.options.sticky ? e.latlng : undefined);
                    }
                }
            },
            _moveTooltip: function(e) {
                let e_latlng = e.latlng;
                let n;
                let r;
                if (this._tooltip.options.sticky && e.originalEvent) {
                    n = this._map.mouseEventToContainerPoint(e.originalEvent);
                    r = this._map.containerPointToLayerPoint(n);
                    e_latlng = this._map.layerPointToLatLng(r);
                }
                this._tooltip.setLatLng(e_latlng);
            }
        });
        const zr = tr.extend({
            options: {
                iconSize: [
                    12,
                    12
                ],
                html: false,
                bgPos: null,
                className: `leaflet-div-icon`
            },
            createIcon: function(e) {
                const t = e && e.tagName === `DIV` ? e : document.createElement(`div`);
                const options = this.options;
                if (options.html instanceof Element) {
                    empty(t);
                    t.appendChild(options.html);
                } else {
                    t.innerHTML = options.html === false ? `` : options.html;
                }
                if (options.bgPos) {
                    const r = P(options.bgPos);
                    t.style.backgroundPosition = `${-r.x}px ${-r.y}px`;
                }
                this._setIconStyles(t, `icon`);
                return t;
            },
            createShadow: function() {
                return null;
            }
        });
        function Br(e) {
            return new zr(e);
        }
        tr.Default = rr;
        const Vr = Xn.extend({
            options: {
                tileSize: 256,
                opacity: 1,
                updateWhenIdle: He.mobile,
                updateWhenZooming: true,
                updateInterval: 200,
                zIndex: 1,
                bounds: null,
                minZoom: 0,
                maxZoom: undefined,
                maxNativeZoom: undefined,
                minNativeZoom: undefined,
                noWrap: false,
                pane: `tilePane`,
                className: ``,
                keepBuffer: 2
            },
            initialize: function(e) {
                setOptions(this, e);
            },
            onAdd: function() {
                this._initContainer();
                this._levels = {};
                this._tiles = {};
                this._resetView();
            },
            beforeAdd: function(e) {
                e._addZoomLimit(this);
            },
            onRemove: function(e) {
                this._removeAllTiles();
                remove(this._container);
                e._removeZoomLimit(this);
                this._container = null;
                this._tileZoom = undefined;
            },
            bringToFront: function() {
                if (this._map) {
                    toFront(this._container);
                    this._setAutoZIndex(Math.max);
                }
                return this;
            },
            bringToBack: function() {
                if (this._map) {
                    toBack(this._container);
                    this._setAutoZIndex(Math.min);
                }
                return this;
            },
            getContainer: function() {
                return this._container;
            },
            setOpacity: function(e) {
                this.options.opacity = e;
                this._updateOpacity();
                return this;
            },
            setZIndex: function(e) {
                this.options.zIndex = e;
                this._updateZIndex();
                return this;
            },
            isLoading: function() {
                return this._loading;
            },
            redraw: function() {
                if (this._map) {
                    this._removeAllTiles();
                    const e = this._clampZoom(this._map.getZoom());
                    if (e !== this._tileZoom) {
                        this._tileZoom = e;
                        this._updateLevels();
                    }
                    this._update();
                }
                return this;
            },
            getEvents: function() {
                const e = {
                    viewprereset: this._invalidateAll,
                    viewreset: this._resetView,
                    zoom: this._resetView,
                    moveend: this._onMoveEnd
                };
                if (!this.options.updateWhenIdle) {
                    this._onMove ||= throttle(this._onMoveEnd, this.options.updateInterval, this);
                    e.move = this._onMove;
                }
                if (this._zoomAnimated) {
                    e.zoomanim = this._animateZoom;
                }
                return e;
            },
            createTile: function() {
                return document.createElement(`div`);
            },
            getTileSize: function() {
                const tileSize = this.options.tileSize;
                if (tileSize instanceof M) {
                    return tileSize;
                }
                return new M(tileSize, tileSize);
            },
            _updateZIndex: function() {
                if (this._container && this.options.zIndex !== undefined && this.options.zIndex !== null) {
                    this._container.style.zIndex = this.options.zIndex;
                }
            },
            _setAutoZIndex: function(e) {
                const children = this.getPane().children;
                let n = -e(-Infinity, Infinity);
                let a;
                for(let r = 0, i = children.length; r < i; r++){
                    a = children[r].style.zIndex;
                    if (children[r] !== this._container && a) {
                        n = e(n, +a);
                    }
                }
                if (isFinite(n)) {
                    this.options.zIndex = n + e(-1, 1);
                    this._updateZIndex();
                }
            },
            _updateOpacity: function() {
                if (this._map && !He.ielt9) {
                    setOpacity(this._container, this.options.opacity);
                    const e = +new Date;
                    let t = false;
                    let n = false;
                    for(const r in this._tiles){
                        const i = this._tiles[r];
                        if (i.current && i.loaded) {
                            const a = Math.min(1, (e - i.loaded) / 200);
                            setOpacity(i.el, a);
                            if (a < 1) {
                                t = true;
                            } else {
                                if (i.active) {
                                    n = true;
                                } else {
                                    this._onOpaqueTile(i);
                                }
                                i.active = true;
                            }
                        }
                    }
                    if (n && !this._noPrune) {
                        this._pruneTiles();
                    }
                    if (t) {
                        cancelAnimFrame(this._fadeFrame);
                        this._fadeFrame = requestAnimFrame(this._updateOpacity, this);
                    }
                }
            },
            _onOpaqueTile: l,
            _initContainer: function() {
                if (!this._container) {
                    this._container = mt(`div`, `leaflet-layer ${this.options.className || ``}`);
                    this._updateZIndex();
                    if (this.options.opacity < 1) {
                        this._updateOpacity();
                    }
                    this.getPane().appendChild(this._container);
                }
            },
            _updateLevels: function() {
                const _tileZoom = this._tileZoom;
                const maxZoom = this.options.maxZoom;
                if (_tileZoom !== undefined) {
                    for(let n in this._levels){
                        n = Number(n);
                        if (this._levels[n].el.children.length || n === _tileZoom) {
                            this._levels[n].el.style.zIndex = maxZoom - Math.abs(_tileZoom - n);
                            this._onUpdateLevel(n);
                        } else {
                            remove(this._levels[n].el);
                            this._removeTilesAtZoom(n);
                            this._onRemoveLevel(n);
                            delete this._levels[n];
                        }
                    }
                    let r = this._levels[_tileZoom];
                    const i = this._map;
                    if (!r) {
                        r = this._levels[_tileZoom] = {};
                        r.el = mt(`div`, `leaflet-tile-container leaflet-zoom-animated`, this._container);
                        r.el.style.zIndex = maxZoom;
                        r.origin = i.project(i.unproject(i.getPixelOrigin()), _tileZoom).round();
                        r.zoom = _tileZoom;
                        this._setZoomTransform(r, i.getCenter(), i.getZoom());
                        r.el.offsetWidth;
                        this._onCreateLevel(r);
                    }
                    this._level = r;
                    return r;
                }
            },
            _onUpdateLevel: l,
            _onRemoveLevel: l,
            _onCreateLevel: l,
            _pruneTiles: function() {
                if (this._map) {
                    let e;
                    let t;
                    const n = this._map.getZoom();
                    if (n > this.options.maxZoom || n < this.options.minZoom) {
                        this._removeAllTiles();
                    } else {
                        for(e in this._tiles){
                            t = this._tiles[e];
                            t.retain = t.current;
                        }
                        for(e in this._tiles){
                            t = this._tiles[e];
                            if (t.current && !t.active) {
                                const r = t.coords;
                                if (!this._retainParent(r.x, r.y, r.z, r.z - 5)) {
                                    this._retainChildren(r.x, r.y, r.z, r.z + 2);
                                }
                            }
                        }
                        for(e in this._tiles){
                            if (!this._tiles[e].retain) {
                                this._removeTile(e);
                            }
                        }
                    }
                }
            },
            _removeTilesAtZoom: function(e) {
                for(const t in this._tiles){
                    if (this._tiles[t].coords.z === e) {
                        this._removeTile(t);
                    }
                }
            },
            _removeAllTiles: function() {
                for(const e in this._tiles){
                    this._removeTile(e);
                }
            },
            _invalidateAll: function() {
                for(const e in this._levels){
                    remove(this._levels[e].el);
                    this._onRemoveLevel(Number(e));
                    delete this._levels[e];
                }
                this._removeAllTiles();
                this._tileZoom = undefined;
            },
            _retainParent: function(e, t, n, r) {
                const i = Math.floor(e / 2);
                const a = Math.floor(t / 2);
                const o = n - 1;
                const s = new M(+i, +a);
                s.z = +o;
                const c = this._tileCoordsToKey(s);
                const l = this._tiles[c];
                if (l && l.active) {
                    l.retain = true;
                    return true;
                }
                if (l && l.loaded) {
                    l.retain = true;
                }
                return o > r && this._retainParent(i, a, o, r);
            },
            _retainChildren: function(e, t, n, r) {
                for(let i = 2 * e; i < 2 * e + 2; i++){
                    for(let a = 2 * t; a < 2 * t + 2; a++){
                        const o = new M(i, a);
                        o.z = n + 1;
                        const s = this._tileCoordsToKey(o);
                        const c = this._tiles[s];
                        if (c && c.active) {
                            c.retain = true;
                        } else {
                            if (c && c.loaded) {
                                c.retain = true;
                            }
                            if (n + 1 < r) {
                                this._retainChildren(i, a, n + 1, r);
                            }
                        }
                    }
                }
            },
            _resetView: function(e) {
                const t = e && (e.pinch || e.flyTo);
                this._setView(this._map.getCenter(), this._map.getZoom(), t, t);
            },
            _animateZoom: function(e) {
                this._setView(e.center, e.zoom, true, e.noUpdate);
            },
            _clampZoom: function(e) {
                const options = this.options;
                if (options.minNativeZoom !== undefined && e < options.minNativeZoom) {
                    return options.minNativeZoom;
                }
                if (options.maxNativeZoom !== undefined && options.maxNativeZoom < e) {
                    return options.maxNativeZoom;
                }
                return e;
            },
            _setView: function(e, t, n, r) {
                let i = Math.round(t);
                i = this.options.maxZoom !== undefined && i > this.options.maxZoom || this.options.minZoom !== undefined && i < this.options.minZoom ? undefined : this._clampZoom(i);
                const a = this.options.updateWhenZooming && i !== this._tileZoom;
                if (!r || a) {
                    this._tileZoom = i;
                    if (this._abortLoading) {
                        this._abortLoading();
                    }
                    this._updateLevels();
                    this._resetGrid();
                    if (i !== undefined) {
                        this._update(e);
                    }
                    if (!n) {
                        this._pruneTiles();
                    }
                    this._noPrune = !!n;
                }
                this._setZoomTransforms(e, t);
            },
            _setZoomTransforms: function(e, t) {
                for(const n in this._levels){
                    this._setZoomTransform(this._levels[n], e, t);
                }
            },
            _setZoomTransform: function(e, t, n) {
                const r = this._map.getZoomScale(n, e.zoom);
                const i = e.origin.multiplyBy(r).subtract(this._map._getNewPixelOrigin(t, n)).round();
                if (He.any3d) {
                    setTransform(e.el, i, r);
                } else {
                    setPosition(e.el, i);
                }
            },
            _resetGrid: function() {
                const _map = this._map;
                const crs = _map.options.crs;
                const n = this._tileSize = this.getTileSize();
                const _tileZoom = this._tileZoom;
                const i = this._map.getPixelWorldBounds(this._tileZoom);
                if (i) {
                    this._globalTileRange = this._pxBoundsToTileRange(i);
                }
                this._wrapX = crs.wrapLng && !this.options.noWrap && [
                    Math.floor(_map.project([
                        0,
                        crs.wrapLng[0]
                    ], _tileZoom).x / n.x),
                    Math.ceil(_map.project([
                        0,
                        crs.wrapLng[1]
                    ], _tileZoom).x / n.y)
                ];
                this._wrapY = crs.wrapLat && !this.options.noWrap && [
                    Math.floor(_map.project([
                        crs.wrapLat[0],
                        0
                    ], _tileZoom).y / n.x),
                    Math.ceil(_map.project([
                        crs.wrapLat[1],
                        0
                    ], _tileZoom).y / n.y)
                ];
            },
            _onMoveEnd: function() {
                if (this._map && !this._map._animatingZoom) {
                    this._update();
                }
            },
            _getTiledPixelBounds: function(e) {
                const _map = this._map;
                const n = _map._animatingZoom ? Math.max(_map._animateToZoom, _map.getZoom()) : _map.getZoom();
                const r = _map.getZoomScale(n, this._tileZoom);
                const i = _map.project(e, this._tileZoom).floor();
                const a = _map.getSize().divideBy(r * 2);
                return new F(i.subtract(a), i.add(a));
            },
            _update: function(e) {
                const _map = this._map;
                if (_map) {
                    const n = this._clampZoom(_map.getZoom());
                    if (e === undefined) {
                        e = _map.getCenter();
                    }
                    if (this._tileZoom !== undefined) {
                        const r = this._getTiledPixelBounds(e);
                        const i = this._pxBoundsToTileRange(r);
                        const a = i.getCenter();
                        const o = [];
                        const s = this.options.keepBuffer;
                        const c = new F(i.getBottomLeft().subtract([
                            s,
                            -s
                        ]), i.getTopRight().add([
                            s,
                            -s
                        ]));
                        if (!(isFinite(i.min.x) && isFinite(i.min.y) && isFinite(i.max.x) && isFinite(i.max.y))) {
                            throw Error(`Attempted to load an infinite number of tiles`);
                        }
                        for(const l in this._tiles){
                            const u = this._tiles[l].coords;
                            if (!(u.z === this._tileZoom && c.contains(new M(u.x, u.y)))) {
                                this._tiles[l].current = false;
                            }
                        }
                        if (Math.abs(n - this._tileZoom) > 1) {
                            this._setView(e, n);
                        } else {
                            for(let d = i.min.y; d <= i.max.y; d++){
                                for(var f = i.min.x; f <= i.max.x; f++){
                                    const p = new M(f, d);
                                    p.z = this._tileZoom;
                                    if (this._isValidTile(p)) {
                                        const m = this._tiles[this._tileCoordsToKey(p)];
                                        if (m) {
                                            m.current = true;
                                        } else {
                                            o.push(p);
                                        }
                                    }
                                }
                            }
                            o.sort((e, t)=>e.distanceTo(a) - t.distanceTo(a));
                            if (o.length !== 0) {
                                if (!this._loading) {
                                    this._loading = true;
                                    this.fire(`loading`);
                                }
                                const h = document.createDocumentFragment();
                                for(f = 0; f < o.length; f++){
                                    this._addTile(o[f], h);
                                }
                                this._level.el.appendChild(h);
                            }
                        }
                    }
                }
            },
            _isValidTile: function(e) {
                const crs = this._map.options.crs;
                if (!crs.infinite) {
                    const n = this._globalTileRange;
                    if (!crs.wrapLng && (e.x < n.min.x || e.x > n.max.x) || !crs.wrapLat && (e.y < n.min.y || e.y > n.max.y)) {
                        return false;
                    }
                }
                if (!this.options.bounds) {
                    return true;
                }
                const r = this._tileCoordsToBounds(e);
                return z(this.options.bounds).overlaps(r);
            },
            _keyToBounds: function(e) {
                return this._tileCoordsToBounds(this._keyToTileCoords(e));
            },
            _tileCoordsToNwSe: function(e) {
                const _map = this._map;
                const n = this.getTileSize();
                const r = e.scaleBy(n);
                const i = r.add(n);
                return [
                    _map.unproject(r, e.z),
                    _map.unproject(i, e.z)
                ];
            },
            _tileCoordsToBounds: function(e) {
                const t = this._tileCoordsToNwSe(e);
                let n = new R(t[0], t[1]);
                if (!this.options.noWrap) {
                    n = this._map.wrapLatLngBounds(n);
                }
                return n;
            },
            _tileCoordsToKey: function(e) {
                return `${e.x}:${e.y}:${e.z}`;
            },
            _keyToTileCoords: function(e) {
                const t = e.split(`:`);
                const n = new M(+t[0], +t[1]);
                n.z = +t[2];
                return n;
            },
            _removeTile: function(e) {
                const t = this._tiles[e];
                if (t) {
                    remove(t.el);
                    delete this._tiles[e];
                    this.fire(`tileunload`, {
                        tile: t.el,
                        coords: this._keyToTileCoords(e)
                    });
                }
            },
            _initTile: function(e) {
                addClass(e, `leaflet-tile`);
                const t = this.getTileSize();
                e.style.width = `${t.x}px`;
                e.style.height = `${t.y}px`;
                e.onselectstart = l;
                e.onmousemove = l;
                if (He.ielt9 && this.options.opacity < 1) {
                    setOpacity(e, this.options.opacity);
                }
            },
            _addTile: function(e, t) {
                const n = this._getTilePos(e);
                const r = this._tileCoordsToKey(e);
                const a = this.createTile(this._wrapCoords(e), bind(this._tileReady, this, e));
                this._initTile(a);
                if (this.createTile.length < 2) {
                    requestAnimFrame(bind(this._tileReady, this, e, null, a));
                }
                setPosition(a, n);
                this._tiles[r] = {
                    el: a,
                    coords: e,
                    current: true
                };
                t.appendChild(a);
                this.fire(`tileloadstart`, {
                    tile: a,
                    coords: e
                });
            },
            _tileReady: function(e, t, n) {
                if (t) {
                    this.fire(`tileerror`, {
                        error: t,
                        tile: n,
                        coords: e
                    });
                }
                const r = this._tileCoordsToKey(e);
                n = this._tiles[r];
                if (n) {
                    n.loaded = +new Date;
                    if (this._map._fadeAnimated) {
                        setOpacity(n.el, 0);
                        cancelAnimFrame(this._fadeFrame);
                        this._fadeFrame = requestAnimFrame(this._updateOpacity, this);
                    } else {
                        n.active = true;
                        this._pruneTiles();
                    }
                    if (!t) {
                        addClass(n.el, `leaflet-tile-loaded`);
                        this.fire(`tileload`, {
                            tile: n.el,
                            coords: e
                        });
                    }
                    if (this._noTilesToLoad()) {
                        this._loading = false;
                        this.fire(`load`);
                        if (He.ielt9 || !this._map._fadeAnimated) {
                            requestAnimFrame(this._pruneTiles, this);
                        } else {
                            setTimeout(bind(this._pruneTiles, this), 250);
                        }
                    }
                }
            },
            _getTilePos: function(e) {
                return e.scaleBy(this.getTileSize()).subtract(this._level.origin);
            },
            _wrapCoords: function(e) {
                const t = new M(this._wrapX ? wrapNum(e.x, this._wrapX) : e.x, this._wrapY ? wrapNum(e.y, this._wrapY) : e.y);
                t.z = e.z;
                return t;
            },
            _pxBoundsToTileRange: function(e) {
                const t = this.getTileSize();
                return new F(e.min.unscaleBy(t).floor(), e.max.unscaleBy(t).ceil().subtract([
                    1,
                    1
                ]));
            },
            _noTilesToLoad: function() {
                for(const e in this._tiles){
                    if (!this._tiles[e].loaded) {
                        return false;
                    }
                }
                return true;
            }
        });
        function Hr(e) {
            return new Vr(e);
        }
        const Ur = Vr.extend({
            options: {
                minZoom: 0,
                maxZoom: 18,
                subdomains: `abc`,
                errorTileUrl: ``,
                zoomOffset: 0,
                tms: false,
                zoomReverse: false,
                detectRetina: false,
                crossOrigin: false,
                referrerPolicy: false
            },
            initialize: function(e, t) {
                this._url = e;
                t = setOptions(this, t);
                if (t.detectRetina && He.retina && t.maxZoom > 0) {
                    t.tileSize = Math.floor(t.tileSize / 2);
                    if (t.zoomReverse) {
                        t.zoomOffset--;
                        t.minZoom = Math.min(t.maxZoom, t.minZoom + 1);
                    } else {
                        t.zoomOffset++;
                        t.maxZoom = Math.max(t.minZoom, t.maxZoom - 1);
                    }
                    t.minZoom = Math.max(0, t.minZoom);
                } else if (t.zoomReverse) {
                    t.minZoom = Math.min(t.maxZoom, t.minZoom);
                } else {
                    t.maxZoom = Math.max(t.minZoom, t.maxZoom);
                }
                if (typeof t.subdomains === `string`) {
                    t.subdomains = t.subdomains.split(``);
                }
                this.on(`tileunload`, this._onTileRemove);
            },
            setUrl: function(e, t) {
                if (this._url === e && t === undefined) {
                    t = true;
                }
                this._url = e;
                if (!t) {
                    this.redraw();
                }
                return this;
            },
            createTile: function(e, t) {
                const imgElement = document.createElement(`img`);
                Ut(imgElement, `load`, bind(this._tileOnLoad, this, t, imgElement));
                Ut(imgElement, `error`, bind(this._tileOnError, this, t, imgElement));
                if (this.options.crossOrigin || this.options.crossOrigin === ``) {
                    imgElement.crossOrigin = this.options.crossOrigin === true ? `` : this.options.crossOrigin;
                }
                if (typeof this.options.referrerPolicy === `string`) {
                    imgElement.referrerPolicy = this.options.referrerPolicy;
                }
                imgElement.alt = ``;
                imgElement.src = this.getTileUrl(e);
                return imgElement;
            },
            getTileUrl: function(e) {
                const t = {
                    r: He.retina ? `@2x` : ``,
                    s: this._getSubdomain(e),
                    x: e.x,
                    y: e.y,
                    z: this._getZoomForUrl()
                };
                if (this._map && !this._map.options.crs.infinite) {
                    const r = this._globalTileRange.max.y - e.y;
                    if (this.options.tms) {
                        t.y = r;
                    }
                    t[`-y`] = r;
                }
                return template(this._url, extend(t, this.options));
            },
            _tileOnLoad: function(e, t) {
                if (He.ielt9) {
                    setTimeout(bind(e, this, null, t), 0);
                } else {
                    e(null, t);
                }
            },
            _tileOnError: function(e, t, n) {
                const errorTileUrl = this.options.errorTileUrl;
                if (errorTileUrl && t.getAttribute(`src`) !== errorTileUrl) {
                    t.src = errorTileUrl;
                }
                e(n, t);
            },
            _onTileRemove: function(e) {
                e.tile.onload = null;
            },
            _getZoomForUrl: function() {
                let _tileZoom = this._tileZoom;
                const maxZoom = this.options.maxZoom;
                const zoomReverse = this.options.zoomReverse;
                const zoomOffset = this.options.zoomOffset;
                if (zoomReverse) {
                    _tileZoom = maxZoom - _tileZoom;
                }
                return _tileZoom + zoomOffset;
            },
            _getSubdomain: function(e) {
                const t = Math.abs(e.x + e.y) % this.options.subdomains.length;
                return this.options.subdomains[t];
            },
            _abortLoading: function() {
                let e;
                let t;
                for(e in this._tiles){
                    if (this._tiles[e].coords.z !== this._tileZoom && (t = this._tiles[e].el, t.onload = l, t.onerror = l, !t.complete)) {
                        t.src = emptyImageUrl;
                        const coords = this._tiles[e].coords;
                        remove(t);
                        delete this._tiles[e];
                        this.fire(`tileabort`, {
                            tile: t,
                            coords
                        });
                    }
                }
            },
            _removeTile: function(e) {
                const t = this._tiles[e];
                if (t) {
                    t.el.setAttribute(`src`, emptyImageUrl);
                    return Vr.prototype._removeTile.call(this, e);
                }
            },
            _tileReady: function(e, t, n) {
                if (!(!this._map || n && n.getAttribute(`src`) === emptyImageUrl)) {
                    return Vr.prototype._tileReady.call(this, e, t, n);
                }
            }
        });
        function Wr(e, t) {
            return new Ur(e, t);
        }
        const Gr = Ur.extend({
            defaultWmsParams: {
                service: `WMS`,
                request: `GetMap`,
                layers: ``,
                styles: ``,
                format: `image/jpeg`,
                transparent: false,
                version: `1.1.1`
            },
            options: {
                crs: null,
                uppercase: false
            },
            initialize: function(e, t) {
                this._url = e;
                const r = extend({}, this.defaultWmsParams);
                for(const i in t){
                    if (!(i in this.options)) {
                        r[i] = t[i];
                    }
                }
                t = setOptions(this, t);
                const a = t.detectRetina && He.retina ? 2 : 1;
                const o = this.getTileSize();
                r.width = o.x * a;
                r.height = o.y * a;
                this.wmsParams = r;
            },
            onAdd: function(e) {
                this._crs = this.options.crs || e.options.crs;
                this._wmsVersion = parseFloat(this.wmsParams.version);
                const t = this._wmsVersion >= 1.3 ? `crs` : `srs`;
                this.wmsParams[t] = this._crs.code;
                Ur.prototype.onAdd.call(this, e);
            },
            getTileUrl: function(e) {
                const t = this._tileCoordsToNwSe(e);
                const _crs = this._crs;
                const r = I(_crs.project(t[0]), _crs.project(t[1]));
                const { min, max } = r;
                const o = (this._wmsVersion >= 1.3 && this._crs === Jn ? [
                    min.y,
                    min.x,
                    max.y,
                    max.x
                ] : [
                    min.x,
                    min.y,
                    max.x,
                    max.y
                ]).join(`,`);
                const s = Ur.prototype.getTileUrl.call(this, e);
                return s + getParamString(this.wmsParams, s, this.options.uppercase) + (this.options.uppercase ? `&BBOX=` : `&bbox=`) + o;
            },
            setParams: function(e, t) {
                extend(this.wmsParams, e);
                if (!t) {
                    this.redraw();
                }
                return this;
            }
        });
        function Kr(e, t) {
            return new Gr(e, t);
        }
        Ur.WMS = Gr;
        Wr.wms = Kr;
        const qr = Xn.extend({
            options: {
                padding: 0.1
            },
            initialize: function(e) {
                setOptions(this, e);
                stamp(this);
                this._layers = this._layers || {};
            },
            onAdd: function() {
                if (!this._container) {
                    this._initContainer();
                    addClass(this._container, `leaflet-zoom-animated`);
                }
                this.getPane().appendChild(this._container);
                this._update();
                this.on(`update`, this._updatePaths, this);
            },
            onRemove: function() {
                this.off(`update`, this._updatePaths, this);
                this._destroyContainer();
            },
            getEvents: function() {
                const e = {
                    viewreset: this._reset,
                    zoom: this._onZoom,
                    moveend: this._update,
                    zoomend: this._onZoomEnd
                };
                if (this._zoomAnimated) {
                    e.zoomanim = this._onAnimZoom;
                }
                return e;
            },
            _onAnimZoom: function(e) {
                this._updateTransform(e.center, e.zoom);
            },
            _onZoom: function() {
                this._updateTransform(this._map.getCenter(), this._map.getZoom());
            },
            _updateTransform: function(e, t) {
                const n = this._map.getZoomScale(t, this._zoom);
                const r = this._map.getSize().multiplyBy(0.5 + this.options.padding);
                const i = this._map.project(this._center, t);
                const a = r.multiplyBy(-n).add(i).subtract(this._map._getNewPixelOrigin(e, t));
                if (He.any3d) {
                    setTransform(this._container, a, n);
                } else {
                    setPosition(this._container, a);
                }
            },
            _reset: function() {
                this._update();
                this._updateTransform(this._center, this._zoom);
                for(const e in this._layers){
                    this._layers[e]._reset();
                }
            },
            _onZoomEnd: function() {
                for(const e in this._layers){
                    this._layers[e]._project();
                }
            },
            _updatePaths: function() {
                for(const e in this._layers){
                    this._layers[e]._update();
                }
            },
            _update: function() {
                const padding = this.options.padding;
                const t = this._map.getSize();
                const n = this._map.containerPointToLayerPoint(t.multiplyBy(-padding)).round();
                this._bounds = new F(n, n.add(t.multiplyBy(1 + padding * 2)).round());
                this._center = this._map.getCenter();
                this._zoom = this._map.getZoom();
            }
        });
        const Jr = qr.extend({
            options: {
                tolerance: 0
            },
            getEvents: function() {
                const e = qr.prototype.getEvents.call(this);
                e.viewprereset = this._onViewPreReset;
                return e;
            },
            _onViewPreReset: function() {
                this._postponeUpdatePaths = true;
            },
            onAdd: function() {
                qr.prototype.onAdd.call(this);
                this._draw();
            },
            _initContainer: function() {
                const e = this._container = document.createElement(`canvas`);
                Ut(e, `mousemove`, this._onMouseMove, this);
                Ut(e, `click dblclick mousedown mouseup contextmenu`, this._onClick, this);
                Ut(e, `mouseout`, this._handleMouseOut, this);
                e._leaflet_disable_events = true;
                this._ctx = e.getContext(`2d`);
            },
            _destroyContainer: function() {
                cancelAnimFrame(this._redrawRequest);
                delete this._ctx;
                remove(this._container);
                Gt(this._container);
                delete this._container;
            },
            _updatePaths: function() {
                if (!this._postponeUpdatePaths) {
                    let e;
                    this._redrawBounds = null;
                    for(const t in this._layers){
                        e = this._layers[t];
                        e._update();
                    }
                    this._redraw();
                }
            },
            _update: function() {
                if (!(this._map._animatingZoom && this._bounds)) {
                    qr.prototype._update.call(this);
                    const e = this._bounds;
                    const t = this._container;
                    const n = e.getSize();
                    const r = He.retina ? 2 : 1;
                    setPosition(t, e.min);
                    t.width = r * n.x;
                    t.height = r * n.y;
                    t.style.width = `${n.x}px`;
                    t.style.height = `${n.y}px`;
                    if (He.retina) {
                        this._ctx.scale(2, 2);
                    }
                    this._ctx.translate(-e.min.x, -e.min.y);
                    this.fire(`update`);
                }
            },
            _reset: function() {
                qr.prototype._reset.call(this);
                if (this._postponeUpdatePaths) {
                    this._postponeUpdatePaths = false;
                    this._updatePaths();
                }
            },
            _initPath: function(e) {
                this._updateDashArray(e);
                this._layers[stamp(e)] = e;
                const t = e._order = {
                    layer: e,
                    prev: this._drawLast,
                    next: null
                };
                if (this._drawLast) {
                    this._drawLast.next = t;
                }
                this._drawLast = t;
                this._drawFirst = this._drawFirst || this._drawLast;
            },
            _addPath: function(e) {
                this._requestRedraw(e);
            },
            _removePath: function(e) {
                const e__order = e._order;
                const { next, prev } = e__order;
                if (next) {
                    next.prev = prev;
                } else {
                    this._drawLast = prev;
                }
                if (prev) {
                    prev.next = next;
                } else {
                    this._drawFirst = next;
                }
                delete e._order;
                delete this._layers[stamp(e)];
                this._requestRedraw(e);
            },
            _updatePath: function(e) {
                this._extendRedrawBounds(e);
                e._project();
                e._update();
                this._requestRedraw(e);
            },
            _updateStyle: function(e) {
                this._updateDashArray(e);
                this._requestRedraw(e);
            },
            _updateDashArray: function(e) {
                if (typeof e.options.dashArray === `string`) {
                    const n = [];
                    let r;
                    for(let t = e.options.dashArray.split(/[, ]+/), i = 0; i < t.length; i++){
                        r = Number(t[i]);
                        if (isNaN(r)) {
                            return;
                        }
                        n.push(r);
                    }
                    e.options._dashArray = n;
                } else {
                    e.options._dashArray = e.options.dashArray;
                }
            },
            _requestRedraw: function(e) {
                if (this._map) {
                    this._extendRedrawBounds(e);
                    this._redrawRequest = this._redrawRequest || requestAnimFrame(this._redraw, this);
                }
            },
            _extendRedrawBounds: function(e) {
                if (e._pxBounds) {
                    const t = (e.options.weight || 0) + 1;
                    this._redrawBounds = this._redrawBounds || new F;
                    this._redrawBounds.extend(e._pxBounds.min.subtract([
                        t,
                        t
                    ]));
                    this._redrawBounds.extend(e._pxBounds.max.add([
                        t,
                        t
                    ]));
                }
            },
            _redraw: function() {
                this._redrawRequest = null;
                if (this._redrawBounds) {
                    this._redrawBounds.min._floor();
                    this._redrawBounds.max._ceil();
                }
                this._clear();
                this._draw();
                this._redrawBounds = null;
            },
            _clear: function() {
                const _redrawBounds = this._redrawBounds;
                if (_redrawBounds) {
                    const t = _redrawBounds.getSize();
                    this._ctx.clearRect(_redrawBounds.min.x, _redrawBounds.min.y, t.x, t.y);
                } else {
                    this._ctx.save();
                    this._ctx.setTransform(1, 0, 0, 1, 0, 0);
                    this._ctx.clearRect(0, 0, this._container.width, this._container.height);
                    this._ctx.restore();
                }
            },
            _draw: function() {
                let e;
                const _redrawBounds = this._redrawBounds;
                this._ctx.save();
                if (_redrawBounds) {
                    const n = _redrawBounds.getSize();
                    this._ctx.beginPath();
                    this._ctx.rect(_redrawBounds.min.x, _redrawBounds.min.y, n.x, n.y);
                    this._ctx.clip();
                }
                this._drawing = true;
                for(let r = this._drawFirst; r; r = r.next){
                    e = r.layer;
                    if (!_redrawBounds || e._pxBounds && e._pxBounds.intersects(_redrawBounds)) {
                        e._updatePath();
                    }
                }
                this._drawing = false;
                this._ctx.restore();
            },
            _updatePoly: function(e, t) {
                if (this._drawing) {
                    let n;
                    let r;
                    let i;
                    let a;
                    const o = e._parts;
                    const s = o.length;
                    const c = this._ctx;
                    if (s) {
                        c.beginPath();
                        for(n = 0; n < s; n++){
                            r = 0;
                            for(i = o[n].length; r < i; r++){
                                a = o[n][r];
                                c[r ? `lineTo` : `moveTo`](a.x, a.y);
                            }
                            if (t) {
                                c.closePath();
                            }
                        }
                        this._fillStroke(c, e);
                    }
                }
            },
            _updateCircle: function(e) {
                if (this._drawing && !e._empty()) {
                    const t = e._point;
                    const n = this._ctx;
                    const r = Math.max(Math.round(e._radius), 1);
                    const i = (Math.max(Math.round(e._radiusY), 1) || r) / r;
                    if (i !== 1) {
                        n.save();
                        n.scale(1, i);
                    }
                    n.beginPath();
                    n.arc(t.x, t.y / i, r, 0, Math.PI * 2, false);
                    if (i !== 1) {
                        n.restore();
                    }
                    this._fillStroke(n, e);
                }
            },
            _fillStroke: function(e, t) {
                const t_options = t.options;
                if (t_options.fill) {
                    e.globalAlpha = t_options.fillOpacity;
                    e.fillStyle = t_options.fillColor || t_options.color;
                    e.fill(t_options.fillRule || `evenodd`);
                }
                if (t_options.stroke && t_options.weight !== 0) {
                    if (e.setLineDash) {
                        e.setLineDash(t.options && t.options._dashArray || []);
                    }
                    e.globalAlpha = t_options.opacity;
                    e.lineWidth = t_options.weight;
                    e.strokeStyle = t_options.color;
                    e.lineCap = t_options.lineCap;
                    e.lineJoin = t_options.lineJoin;
                    e.stroke();
                }
            },
            _onClick: function(e) {
                const t = this._map.mouseEventToLayerPoint(e);
                let n;
                let r;
                for(let i = this._drawFirst; i; i = i.next){
                    n = i.layer;
                    if (n.options.interactive && n._containsPoint(t) && (e.type !== `click` && e.type !== `preclick` || !this._map._draggableMoved(n))) {
                        r = n;
                    }
                }
                this._fireEvent(r ? [
                    r
                ] : false, e);
            },
            _onMouseMove: function(e) {
                if (!(!this._map || this._map.dragging.moving() || this._map._animatingZoom)) {
                    const t = this._map.mouseEventToLayerPoint(e);
                    this._handleMouseHover(e, t);
                }
            },
            _handleMouseOut: function(e) {
                const _hoveredLayer = this._hoveredLayer;
                if (_hoveredLayer) {
                    removeClass(this._container, `leaflet-interactive`);
                    this._fireEvent([
                        _hoveredLayer
                    ], e, `mouseout`);
                    this._hoveredLayer = null;
                    this._mouseHoverThrottled = false;
                }
            },
            _handleMouseHover: function(e, t) {
                if (!this._mouseHoverThrottled) {
                    let n;
                    let r;
                    for(let a = this._drawFirst; a; a = a.next){
                        n = a.layer;
                        if (n.options.interactive && n._containsPoint(t)) {
                            r = n;
                        }
                    }
                    if (r !== this._hoveredLayer) {
                        this._handleMouseOut(e);
                        if (r) {
                            addClass(this._container, `leaflet-interactive`);
                            this._fireEvent([
                                r
                            ], e, `mouseover`);
                            this._hoveredLayer = r;
                        }
                    }
                    this._fireEvent(this._hoveredLayer ? [
                        this._hoveredLayer
                    ] : false, e);
                    this._mouseHoverThrottled = true;
                    setTimeout(bind(function() {
                        this._mouseHoverThrottled = false;
                    }, this), 32);
                }
            },
            _fireEvent: function(e, t, n) {
                this._map._fireDOMEvent(t, n || t.type, e);
            },
            _bringToFront: function(e) {
                const e__order = e._order;
                if (e__order) {
                    const { next, prev } = e__order;
                    if (next) {
                        next.prev = prev;
                    } else {
                        return;
                    }
                    if (prev) {
                        prev.next = next;
                    } else if (next) {
                        this._drawFirst = next;
                    }
                    e__order.prev = this._drawLast;
                    this._drawLast.next = e__order;
                    e__order.next = null;
                    this._drawLast = e__order;
                    this._requestRedraw(e);
                }
            },
            _bringToBack: function(e) {
                const e__order = e._order;
                if (e__order) {
                    const { next, prev } = e__order;
                    if (prev) {
                        prev.next = next;
                    } else {
                        return;
                    }
                    if (next) {
                        next.prev = prev;
                    } else if (prev) {
                        this._drawLast = prev;
                    }
                    e__order.prev = null;
                    e__order.next = this._drawFirst;
                    this._drawFirst.prev = e__order;
                    this._drawFirst = e__order;
                    this._requestRedraw(e);
                }
            }
        });
        function Yr(e) {
            if (He.canvas) {
                return new Jr(e);
            }
            return null;
        }
        const Xr = (()=>{
            try {
                document.namespaces.add(`lvml`, `urn:schemas-microsoft-com:vml`);
                return function(e) {
                    return document.createElement(`<lvml:${e} class="lvml">`);
                };
            } catch  {}
            return function(e) {
                return document.createElement(`<${e} xmlns="urn:schemas-microsoft.com:vml" class="lvml">`);
            };
        })();
        const Zr = {
            _initContainer: function() {
                this._container = mt(`div`, `leaflet-vml-container`);
            },
            _update: function() {
                if (!this._map._animatingZoom) {
                    qr.prototype._update.call(this);
                    this.fire(`update`);
                }
            },
            _initPath: function(e) {
                const t = e._container = Xr(`shape`);
                addClass(t, `leaflet-vml-shape ${this.options.className || ``}`);
                t.coordsize = `1 1`;
                e._path = Xr(`path`);
                t.appendChild(e._path);
                this._updateStyle(e);
                this._layers[stamp(e)] = e;
            },
            _addPath: function(e) {
                const e__container = e._container;
                this._container.appendChild(e__container);
                if (e.options.interactive) {
                    e.addInteractiveTarget(e__container);
                }
            },
            _removePath: function(e) {
                const e__container = e._container;
                remove(e__container);
                e.removeInteractiveTarget(e__container);
                delete this._layers[stamp(e)];
            },
            _updateStyle: function(e) {
                let e__stroke = e._stroke;
                let e__fill = e._fill;
                const { options, _container } = e;
                _container.stroked = !!options.stroke;
                _container.filled = !!options.fill;
                if (options.stroke) {
                    e__stroke ||= e._stroke = Xr(`stroke`);
                    _container.appendChild(e__stroke);
                    e__stroke.weight = `${options.weight}px`;
                    e__stroke.color = options.color;
                    e__stroke.opacity = options.opacity;
                    if (options.dashArray) {
                        e__stroke.dashStyle = isArray(options.dashArray) ? options.dashArray.join(` `) : options.dashArray.replace(/( *, *)/g, ` `);
                    } else {
                        e__stroke.dashStyle = ``;
                    }
                    e__stroke.endcap = options.lineCap.replace(`butt`, `flat`);
                    e__stroke.joinstyle = options.lineJoin;
                } else if (e__stroke) {
                    _container.removeChild(e__stroke);
                    e._stroke = null;
                }
                if (options.fill) {
                    e__fill ||= e._fill = Xr(`fill`);
                    _container.appendChild(e__fill);
                    e__fill.color = options.fillColor || options.color;
                    e__fill.opacity = options.fillOpacity;
                } else if (e__fill) {
                    _container.removeChild(e__fill);
                    e._fill = null;
                }
            },
            _updateCircle: function(e) {
                const t = e._point.round();
                const n = Math.round(e._radius);
                const r = Math.round(e._radiusY || n);
                this._setPath(e, e._empty() ? `M0 0` : `AL ${t.x},${t.y} ${n},${r} 0,23592600`);
            },
            _setPath: function(e, t) {
                e._path.v = t;
            },
            _bringToFront: function(e) {
                toFront(e._container);
            },
            _bringToBack: function(e) {
                toBack(e._container);
            }
        };
        const Qr = He.vml ? Xr : W;
        const $r = qr.extend({
            _initContainer: function() {
                this._container = Qr(`svg`);
                this._container.setAttribute(`pointer-events`, `none`);
                this._rootGroup = Qr(`g`);
                this._container.appendChild(this._rootGroup);
            },
            _destroyContainer: function() {
                remove(this._container);
                Gt(this._container);
                delete this._container;
                delete this._rootGroup;
                delete this._svgSize;
            },
            _update: function() {
                if (!(this._map._animatingZoom && this._bounds)) {
                    qr.prototype._update.call(this);
                    const e = this._bounds;
                    const t = e.getSize();
                    const n = this._container;
                    if (!(this._svgSize && this._svgSize.equals(t))) {
                        this._svgSize = t;
                        n.setAttribute(`width`, t.x);
                        n.setAttribute(`height`, t.y);
                    }
                    setPosition(n, e.min);
                    n.setAttribute(`viewBox`, [
                        e.min.x,
                        e.min.y,
                        t.x,
                        t.y
                    ].join(` `));
                    this.fire(`update`);
                }
            },
            _initPath: function(e) {
                const t = e._path = Qr(`path`);
                if (e.options.className) {
                    addClass(t, e.options.className);
                }
                if (e.options.interactive) {
                    addClass(t, `leaflet-interactive`);
                }
                this._updateStyle(e);
                this._layers[stamp(e)] = e;
            },
            _addPath: function(e) {
                if (!this._rootGroup) {
                    this._initContainer();
                }
                this._rootGroup.appendChild(e._path);
                e.addInteractiveTarget(e._path);
            },
            _removePath: function(e) {
                remove(e._path);
                e.removeInteractiveTarget(e._path);
                delete this._layers[stamp(e)];
            },
            _updatePath: function(e) {
                e._project();
                e._update();
            },
            _updateStyle: function({ _path, options }) {
                if (_path) {
                    if (options.stroke) {
                        _path.setAttribute(`stroke`, options.color);
                        _path.setAttribute(`stroke-opacity`, options.opacity);
                        _path.setAttribute(`stroke-width`, options.weight);
                        _path.setAttribute(`stroke-linecap`, options.lineCap);
                        _path.setAttribute(`stroke-linejoin`, options.lineJoin);
                        if (options.dashArray) {
                            _path.setAttribute(`stroke-dasharray`, options.dashArray);
                        } else {
                            _path.removeAttribute(`stroke-dasharray`);
                        }
                        if (options.dashOffset) {
                            _path.setAttribute(`stroke-dashoffset`, options.dashOffset);
                        } else {
                            _path.removeAttribute(`stroke-dashoffset`);
                        }
                    } else {
                        _path.setAttribute(`stroke`, `none`);
                    }
                    if (options.fill) {
                        _path.setAttribute(`fill`, options.fillColor || options.color);
                        _path.setAttribute(`fill-opacity`, options.fillOpacity);
                        _path.setAttribute(`fill-rule`, options.fillRule || `evenodd`);
                    } else {
                        _path.setAttribute(`fill`, `none`);
                    }
                }
            },
            _updatePoly: function(e, t) {
                this._setPath(e, oe(e._parts, t));
            },
            _updateCircle: function(e) {
                const e__point = e._point;
                const n = Math.max(Math.round(e._radius), 1);
                const r = Math.max(Math.round(e._radiusY), 1) || n;
                const i = `a${n},${r} 0 1,0 `;
                const a = e._empty() ? `M0 0` : `M${e__point.x - n},${e__point.y}${i}${n * 2},0 ${i}${-n * 2},0 `;
                this._setPath(e, a);
            },
            _setPath: function(e, t) {
                e._path.setAttribute(`d`, t);
            },
            _bringToFront: function(e) {
                toFront(e._path);
            },
            _bringToBack: function(e) {
                toBack(e._path);
            }
        });
        if (He.vml) {
            $r.include(Zr);
        }
        function ei(e) {
            if (He.svg || He.vml) {
                return new $r(e);
            }
            return null;
        }
        ln.include({
            getRenderer: function(e) {
                let t = e.options.renderer || this._getPaneRenderer(e.options.pane) || this.options.renderer || this._renderer;
                t ||= this._renderer = this._createRenderer();
                if (!this.hasLayer(t)) {
                    this.addLayer(t);
                }
                return t;
            },
            _getPaneRenderer: function(pane) {
                if (pane === `overlayPane` || pane === undefined) {
                    return false;
                }
                let t = this._paneRenderers[pane];
                if (t === undefined) {
                    t = this._createRenderer({
                        pane
                    });
                    this._paneRenderers[pane] = t;
                }
                return t;
            },
            _createRenderer: function(e) {
                return this.options.preferCanvas && Yr(e) || ei(e);
            }
        });
        const ti = mr.extend({
            initialize: function(e, t) {
                mr.prototype.initialize.call(this, this._boundsToLatLngs(e), t);
            },
            setBounds: function(e) {
                return this.setLatLngs(this._boundsToLatLngs(e));
            },
            _boundsToLatLngs: function(e) {
                e = z(e);
                return [
                    e.getSouthWest(),
                    e.getNorthWest(),
                    e.getNorthEast(),
                    e.getSouthEast()
                ];
            }
        });
        function ni(e, t) {
            return new ti(e, t);
        }
        $r.create = Qr;
        $r.pointsToPath = oe;
        gr.geometryToLayer = _r;
        gr.coordsToLatLng = yr;
        gr.coordsToLatLngs = br;
        gr.latLngToCoords = xr;
        gr.latLngsToCoords = Sr;
        gr.getFeature = Cr;
        gr.asFeature = wr;
        ln.mergeOptions({
            boxZoom: true
        });
        const ri = bn.extend({
            initialize: function(e) {
                this._map = e;
                this._container = e._container;
                this._pane = e._panes.overlayPane;
                this._resetStateTimeout = 0;
                e.on(`unload`, this._destroy, this);
            },
            addHooks: function() {
                Ut(this._container, `mousedown`, this._onMouseDown, this);
            },
            removeHooks: function() {
                Gt(this._container, `mousedown`, this._onMouseDown, this);
            },
            moved: function() {
                return this._moved;
            },
            _destroy: function() {
                remove(this._pane);
                delete this._pane;
            },
            _resetState: function() {
                this._resetStateTimeout = 0;
                this._moved = false;
            },
            _clearDeferredResetState: function() {
                if (this._resetStateTimeout !== 0) {
                    clearTimeout(this._resetStateTimeout);
                    this._resetStateTimeout = 0;
                }
            },
            _onMouseDown: function(e) {
                if (!e.shiftKey || e.which !== 1 && e.button !== 1) {
                    return false;
                }
                this._clearDeferredResetState();
                this._resetState();
                disableTextSelection();
                disableImageDrag();
                this._startPoint = this._map.mouseEventToContainerPoint(e);
                Ut(document, {
                    contextmenu: en,
                    mousemove: this._onMouseMove,
                    mouseup: this._onMouseUp,
                    keydown: this._onKeyDown
                }, this);
            },
            _onMouseMove: function(e) {
                if (!this._moved) {
                    this._moved = true;
                    this._box = mt(`div`, `leaflet-zoom-box`, this._container);
                    addClass(this._container, `leaflet-crosshair`);
                    this._map.fire(`boxzoomstart`);
                }
                this._point = this._map.mouseEventToContainerPoint(e);
                const t = new F(this._point, this._startPoint);
                const n = t.getSize();
                setPosition(this._box, t.min);
                this._box.style.width = `${n.x}px`;
                this._box.style.height = `${n.y}px`;
            },
            _finish: function() {
                if (this._moved) {
                    remove(this._box);
                    removeClass(this._container, `leaflet-crosshair`);
                }
                enableTextSelection();
                enableImageDrag();
                Gt(document, {
                    contextmenu: en,
                    mousemove: this._onMouseMove,
                    mouseup: this._onMouseUp,
                    keydown: this._onKeyDown
                }, this);
            },
            _onMouseUp: function(e) {
                if ((e.which === 1 || e.button === 1) && (this._finish(), this._moved)) {
                    this._clearDeferredResetState();
                    this._resetStateTimeout = setTimeout(bind(this._resetState, this), 0);
                    const boxZoomBounds = new R(this._map.containerPointToLatLng(this._startPoint), this._map.containerPointToLatLng(this._point));
                    this._map.fitBounds(boxZoomBounds).fire(`boxzoomend`, {
                        boxZoomBounds
                    });
                }
            },
            _onKeyDown: function(e) {
                if (e.keyCode === 27) {
                    this._finish();
                    this._clearDeferredResetState();
                    this._resetState();
                }
            }
        });
        ln.addInitHook(`addHandler`, `boxZoom`, ri);
        ln.mergeOptions({
            doubleClickZoom: true
        });
        const ii = bn.extend({
            addHooks: function() {
                this._map.on(`dblclick`, this._onDoubleClick, this);
            },
            removeHooks: function() {
                this._map.off(`dblclick`, this._onDoubleClick, this);
            },
            _onDoubleClick: function(e) {
                const _map = this._map;
                const n = _map.getZoom();
                const zoomDelta = _map.options.zoomDelta;
                const i = e.originalEvent.shiftKey ? n - zoomDelta : n + zoomDelta;
                if (_map.options.doubleClickZoom === `center`) {
                    _map.setZoom(i);
                } else {
                    _map.setZoomAround(e.containerPoint, i);
                }
            }
        });
        ln.addInitHook(`addHandler`, `doubleClickZoom`, ii);
        ln.mergeOptions({
            dragging: true,
            inertia: true,
            inertiaDeceleration: 3400,
            inertiaMaxSpeed: Infinity,
            easeLinearity: 0.2,
            worldCopyJump: false,
            maxBoundsViscosity: 0
        });
        const ai = bn.extend({
            addHooks: function() {
                if (!this._draggable) {
                    const e = this._map;
                    this._draggable = new Cn(e._mapPane, e._container);
                    this._draggable.on({
                        dragstart: this._onDragStart,
                        drag: this._onDrag,
                        dragend: this._onDragEnd
                    }, this);
                    this._draggable.on(`predrag`, this._onPreDragLimit, this);
                    if (e.options.worldCopyJump) {
                        this._draggable.on(`predrag`, this._onPreDragWrap, this);
                        e.on(`zoomend`, this._onZoomEnd, this);
                        e.whenReady(this._onZoomEnd, this);
                    }
                }
                addClass(this._map._container, `leaflet-grab leaflet-touch-drag`);
                this._draggable.enable();
                this._positions = [];
                this._times = [];
            },
            removeHooks: function() {
                removeClass(this._map._container, `leaflet-grab`);
                removeClass(this._map._container, `leaflet-touch-drag`);
                this._draggable.disable();
            },
            moved: function() {
                return this._draggable && this._draggable._moved;
            },
            moving: function() {
                return this._draggable && this._draggable._moving;
            },
            _onDragStart: function() {
                const _map = this._map;
                _map._stop();
                if (this._map.options.maxBounds && this._map.options.maxBoundsViscosity) {
                    const t = z(this._map.options.maxBounds);
                    this._offsetLimit = I(this._map.latLngToContainerPoint(t.getNorthWest()).multiplyBy(-1), this._map.latLngToContainerPoint(t.getSouthEast()).multiplyBy(-1).add(this._map.getSize()));
                    this._viscosity = Math.min(1, Math.max(0, this._map.options.maxBoundsViscosity));
                } else {
                    this._offsetLimit = null;
                }
                _map.fire(`movestart`).fire(`dragstart`);
                if (_map.options.inertia) {
                    this._positions = [];
                    this._times = [];
                }
            },
            _onDrag: function(e) {
                if (this._map.options.inertia) {
                    const t = this._lastTime = +new Date;
                    const n = this._lastPos = this._draggable._absPos || this._draggable._newPos;
                    this._positions.push(n);
                    this._times.push(t);
                    this._prunePositions(t);
                }
                this._map.fire(`move`, e).fire(`drag`, e);
            },
            _prunePositions: function(e) {
                while(this._positions.length > 1 && e - this._times[0] > 50){
                    this._positions.shift();
                    this._times.shift();
                }
            },
            _onZoomEnd: function() {
                const e = this._map.getSize().divideBy(2);
                const t = this._map.latLngToLayerPoint([
                    0,
                    0
                ]);
                this._initialWorldOffset = t.subtract(e).x;
                this._worldWidth = this._map.getPixelWorldBounds().getSize().x;
            },
            _viscousLimit: function(e, t) {
                return e - (e - t) * this._viscosity;
            },
            _onPreDragLimit: function() {
                if (this._viscosity && this._offsetLimit) {
                    const e = this._draggable._newPos.subtract(this._draggable._startPos);
                    const t = this._offsetLimit;
                    if (e.x < t.min.x) {
                        e.x = this._viscousLimit(e.x, t.min.x);
                    }
                    if (e.y < t.min.y) {
                        e.y = this._viscousLimit(e.y, t.min.y);
                    }
                    if (e.x > t.max.x) {
                        e.x = this._viscousLimit(e.x, t.max.x);
                    }
                    if (e.y > t.max.y) {
                        e.y = this._viscousLimit(e.y, t.max.y);
                    }
                    this._draggable._newPos = this._draggable._startPos.add(e);
                }
            },
            _onPreDragWrap: function() {
                const _worldWidth = this._worldWidth;
                const t = Math.round(_worldWidth / 2);
                const _initialWorldOffset = this._initialWorldOffset;
                const r = this._draggable._newPos.x;
                const i = (r - t + _initialWorldOffset) % _worldWidth + t - _initialWorldOffset;
                const a = (r + t + _initialWorldOffset) % _worldWidth - t - _initialWorldOffset;
                const o = Math.abs(i + _initialWorldOffset) < Math.abs(a + _initialWorldOffset) ? i : a;
                this._draggable._absPos = this._draggable._newPos.clone();
                this._draggable._newPos.x = o;
            },
            _onDragEnd: function(e) {
                const _map = this._map;
                const t_options = _map.options;
                const r = !t_options.inertia || e.noInertia || this._times.length < 2;
                _map.fire(`dragend`, e);
                if (r) {
                    _map.fire(`moveend`);
                } else {
                    this._prunePositions(+new Date);
                    const i = this._lastPos.subtract(this._positions[0]);
                    const a = (this._lastTime - this._times[0]) / 1000;
                    const easeLinearity = t_options.easeLinearity;
                    const s = i.multiplyBy(easeLinearity / a);
                    const c = s.distanceTo([
                        0,
                        0
                    ]);
                    const l = Math.min(t_options.inertiaMaxSpeed, c);
                    const u = s.multiplyBy(l / c);
                    const duration = l / (t_options.inertiaDeceleration * easeLinearity);
                    let f = u.multiplyBy(-duration / 2).round();
                    if (!f.x && !f.y) {
                        _map.fire(`moveend`);
                    } else {
                        f = _map._limitOffset(f, _map.options.maxBounds);
                        requestAnimFrame(function() {
                            _map.panBy(f, {
                                duration,
                                easeLinearity,
                                noMoveStart: true,
                                animate: true
                            });
                        });
                    }
                }
            }
        });
        ln.addInitHook(`addHandler`, `dragging`, ai);
        ln.mergeOptions({
            keyboard: true,
            keyboardPanDelta: 80
        });
        const oi = bn.extend({
            keyCodes: {
                left: [
                    37
                ],
                right: [
                    39
                ],
                down: [
                    40
                ],
                up: [
                    38
                ],
                zoomIn: [
                    187,
                    107,
                    61,
                    171
                ],
                zoomOut: [
                    189,
                    109,
                    54,
                    173
                ]
            },
            initialize: function(e) {
                this._map = e;
                this._setPanDelta(e.options.keyboardPanDelta);
                this._setZoomDelta(e.options.zoomDelta);
            },
            addHooks: function() {
                const _container = this._map._container;
                if (_container.tabIndex <= 0) {
                    _container.tabIndex = `0`;
                }
                Ut(_container, {
                    focus: this._onFocus,
                    blur: this._onBlur,
                    mousedown: this._onMouseDown
                }, this);
                this._map.on({
                    focus: this._addHooks,
                    blur: this._removeHooks
                }, this);
            },
            removeHooks: function() {
                this._removeHooks();
                Gt(this._map._container, {
                    focus: this._onFocus,
                    blur: this._onBlur,
                    mousedown: this._onMouseDown
                }, this);
                this._map.off({
                    focus: this._addHooks,
                    blur: this._removeHooks
                }, this);
            },
            _onMouseDown: function() {
                if (!this._focused) {
                    const { body, documentElement } = document;
                    const n = body.scrollTop || documentElement.scrollTop;
                    const r = body.scrollLeft || documentElement.scrollLeft;
                    this._map._container.focus();
                    window.scrollTo(r, n);
                }
            },
            _onFocus: function() {
                this._focused = true;
                this._map.fire(`focus`);
            },
            _onBlur: function() {
                this._focused = false;
                this._map.fire(`blur`);
            },
            _setPanDelta: function(e) {
                const t = this._panKeys = {};
                const keyCodes = this.keyCodes;
                for(var r = 0, i = keyCodes.left.length; r < i; r++){
                    t[keyCodes.left[r]] = [
                        -1 * e,
                        0
                    ];
                }
                r = 0;
                for(i = keyCodes.right.length; r < i; r++){
                    t[keyCodes.right[r]] = [
                        e,
                        0
                    ];
                }
                r = 0;
                for(i = keyCodes.down.length; r < i; r++){
                    t[keyCodes.down[r]] = [
                        0,
                        e
                    ];
                }
                r = 0;
                for(i = keyCodes.up.length; r < i; r++){
                    t[keyCodes.up[r]] = [
                        0,
                        -1 * e
                    ];
                }
            },
            _setZoomDelta: function(e) {
                const t = this._zoomKeys = {};
                const keyCodes = this.keyCodes;
                for(var r = 0, i = keyCodes.zoomIn.length; r < i; r++){
                    t[keyCodes.zoomIn[r]] = e;
                }
                r = 0;
                for(i = keyCodes.zoomOut.length; r < i; r++){
                    t[keyCodes.zoomOut[r]] = -e;
                }
            },
            _addHooks: function() {
                Ut(document, `keydown`, this._onKeyDown, this);
            },
            _removeHooks: function() {
                Gt(document, `keydown`, this._onKeyDown, this);
            },
            _onKeyDown: function(e) {
                if (!(e.altKey || e.ctrlKey || e.metaKey)) {
                    const t = e.keyCode;
                    const n = this._map;
                    let r;
                    if (t in this._panKeys) {
                        if (!n._panAnim || !n._panAnim._inProgress) {
                            r = this._panKeys[t];
                            if (e.shiftKey) {
                                r = P(r).multiplyBy(3);
                            }
                            if (n.options.maxBounds) {
                                r = n._limitOffset(P(r), n.options.maxBounds);
                            }
                            if (n.options.worldCopyJump) {
                                const i = n.wrapLatLng(n.unproject(n.project(n.getCenter()).add(r)));
                                n.panTo(i);
                            } else {
                                n.panBy(r);
                            }
                        }
                    } else if (t in this._zoomKeys) {
                        n.setZoom(n.getZoom() + (e.shiftKey ? 3 : 1) * this._zoomKeys[t]);
                    } else if (t === 27 && n._popup && n._popup.options.closeOnEscapeKey) {
                        n.closePopup();
                    } else {
                        return;
                    }
                    en(e);
                }
            }
        });
        ln.addInitHook(`addHandler`, `keyboard`, oi);
        ln.mergeOptions({
            scrollWheelZoom: true,
            wheelDebounceTime: 40,
            wheelPxPerZoomLevel: 60
        });
        const si = bn.extend({
            addHooks: function() {
                Ut(this._map._container, `wheel`, this._onWheelScroll, this);
                this._delta = 0;
            },
            removeHooks: function() {
                Gt(this._map._container, `wheel`, this._onWheelScroll, this);
            },
            _onWheelScroll: function(e) {
                const t = getWheelDelta(e);
                const wheelDebounceTime = this._map.options.wheelDebounceTime;
                this._delta += t;
                this._lastMousePos = this._map.mouseEventToContainerPoint(e);
                this._startTime ||= +new Date;
                const r = Math.max(wheelDebounceTime - (+new Date - this._startTime), 0);
                clearTimeout(this._timer);
                this._timer = setTimeout(bind(this._performZoom, this), r);
                en(e);
            },
            _performZoom: function() {
                const _map = this._map;
                const t = _map.getZoom();
                const n = this._map.options.zoomSnap || 0;
                _map._stop();
                const r = this._delta / (this._map.options.wheelPxPerZoomLevel * 4);
                const i = 4 * Math.log(2 / (1 + Math.exp(-Math.abs(r)))) / Math.LN2;
                const a = n ? Math.ceil(i / n) * n : i;
                const o = _map._limitZoom(t + (this._delta > 0 ? a : -a)) - t;
                this._delta = 0;
                this._startTime = null;
                if (o) {
                    if (_map.options.scrollWheelZoom === `center`) {
                        _map.setZoom(t + o);
                    } else {
                        _map.setZoomAround(this._lastMousePos, t + o);
                    }
                }
            }
        });
        ln.addInitHook(`addHandler`, `scrollWheelZoom`, si);
        const ci = 600;
        ln.mergeOptions({
            tapHold: He.touchNative && He.safari && He.mobile,
            tapTolerance: 15
        });
        const li = bn.extend({
            addHooks: function() {
                Ut(this._map._container, `touchstart`, this._onDown, this);
            },
            removeHooks: function() {
                Gt(this._map._container, `touchstart`, this._onDown, this);
            },
            _onDown: function(e) {
                clearTimeout(this._holdTimeout);
                if (e.touches.length === 1) {
                    const t = e.touches[0];
                    this._startPos = this._newPos = new M(t.clientX, t.clientY);
                    this._holdTimeout = setTimeout(bind(function() {
                        this._cancel();
                        if (this._isTapValid()) {
                            Ut(document, `touchend`, preventDefault);
                            Ut(document, `touchend touchcancel`, this._cancelClickPrevent);
                            this._simulateEvent(`contextmenu`, t);
                        }
                    }, this), ci);
                    Ut(document, `touchend touchcancel contextmenu`, this._cancel, this);
                    Ut(document, `touchmove`, this._onMove, this);
                }
            },
            _cancelClickPrevent: function e() {
                Gt(document, `touchend`, preventDefault);
                Gt(document, `touchend touchcancel`, e);
            },
            _cancel: function() {
                clearTimeout(this._holdTimeout);
                Gt(document, `touchend touchcancel contextmenu`, this._cancel, this);
                Gt(document, `touchmove`, this._onMove, this);
            },
            _onMove: function(e) {
                const t = e.touches[0];
                this._newPos = new M(t.clientX, t.clientY);
            },
            _isTapValid: function() {
                return this._newPos.distanceTo(this._startPos) <= this._map.options.tapTolerance;
            },
            _simulateEvent: function(e, t) {
                const n = new MouseEvent(e, {
                    bubbles: true,
                    cancelable: true,
                    view: window,
                    screenX: t.screenX,
                    screenY: t.screenY,
                    clientX: t.clientX,
                    clientY: t.clientY
                });
                n._simulated = true;
                t.target.dispatchEvent(n);
            }
        });
        ln.addInitHook(`addHandler`, `tapHold`, li);
        ln.mergeOptions({
            touchZoom: He.touch,
            bounceAtZoomLimits: true
        });
        const ui = bn.extend({
            addHooks: function() {
                addClass(this._map._container, `leaflet-touch-zoom`);
                Ut(this._map._container, `touchstart`, this._onTouchStart, this);
            },
            removeHooks: function() {
                removeClass(this._map._container, `leaflet-touch-zoom`);
                Gt(this._map._container, `touchstart`, this._onTouchStart, this);
            },
            _onTouchStart: function(e) {
                const _map = this._map;
                if (!(!e.touches || e.touches.length !== 2 || _map._animatingZoom || this._zooming)) {
                    const n = _map.mouseEventToContainerPoint(e.touches[0]);
                    const r = _map.mouseEventToContainerPoint(e.touches[1]);
                    this._centerPoint = _map.getSize()._divideBy(2);
                    this._startLatLng = _map.containerPointToLatLng(this._centerPoint);
                    if (_map.options.touchZoom !== `center`) {
                        this._pinchStartLatLng = _map.containerPointToLatLng(n.add(r)._divideBy(2));
                    }
                    this._startDist = n.distanceTo(r);
                    this._startZoom = _map.getZoom();
                    this._moved = false;
                    this._zooming = true;
                    _map._stop();
                    Ut(document, `touchmove`, this._onTouchMove, this);
                    Ut(document, `touchend touchcancel`, this._onTouchEnd, this);
                    preventDefault(e);
                }
            },
            _onTouchMove: function(e) {
                if (e.touches && e.touches.length === 2 && this._zooming) {
                    const t = this._map;
                    const n = t.mouseEventToContainerPoint(e.touches[0]);
                    const r = t.mouseEventToContainerPoint(e.touches[1]);
                    const a = n.distanceTo(r) / this._startDist;
                    this._zoom = t.getScaleZoom(a, this._startZoom);
                    if (!t.options.bounceAtZoomLimits && (this._zoom < t.getMinZoom() && a < 1 || this._zoom > t.getMaxZoom() && a > 1)) {
                        this._zoom = t._limitZoom(this._zoom);
                    }
                    if (t.options.touchZoom === `center`) {
                        this._center = this._startLatLng;
                        if (a === 1) {
                            return;
                        }
                    } else {
                        const o = n._add(r)._divideBy(2)._subtract(this._centerPoint);
                        if (a === 1 && o.x === 0 && o.y === 0) {
                            return;
                        }
                        this._center = t.unproject(t.project(this._pinchStartLatLng, this._zoom).subtract(o), this._zoom);
                    }
                    this._moved ||= (t._moveStart(true, false), true);
                    cancelAnimFrame(this._animRequest);
                    const s = bind(t._move, t, this._center, this._zoom, {
                        pinch: true,
                        round: false
                    }, undefined);
                    this._animRequest = requestAnimFrame(s, this, true);
                    preventDefault(e);
                }
            },
            _onTouchEnd: function() {
                if (!this._moved || !this._zooming) {
                    this._zooming = false;
                } else {
                    this._zooming = false;
                    cancelAnimFrame(this._animRequest);
                    Gt(document, `touchmove`, this._onTouchMove, this);
                    Gt(document, `touchend touchcancel`, this._onTouchEnd, this);
                    if (this._map.options.zoomAnimation) {
                        this._map._animateZoom(this._center, this._map._limitZoom(this._zoom), true, this._map.options.zoomSnap);
                    } else {
                        this._map._resetView(this._center, this._map._limitZoom(this._zoom));
                    }
                }
            }
        });
        ln.addInitHook(`addHandler`, `touchZoom`, ui);
        ln.BoxZoom = ri;
        ln.DoubleClickZoom = ii;
        ln.Drag = ai;
        ln.Keyboard = oi;
        ln.ScrollWheelZoom = si;
        ln.TapHold = li;
        ln.TouchZoom = ui;
        e.Bounds = F;
        e.Browser = He;
        e.CRS = H;
        e.Canvas = Jr;
        e.Circle = ur;
        e.CircleMarker = cr;
        e.Class = O;
        e.Control = dn;
        e.DivIcon = zr;
        e.DivOverlay = Pr;
        e.DomEvent = sn;
        e.DomUtil = Ht;
        e.Draggable = Cn;
        e.Evented = j;
        e.FeatureGroup = $n;
        e.GeoJSON = gr;
        e.GridLayer = Vr;
        e.Handler = bn;
        e.Icon = tr;
        e.ImageOverlay = Or;
        e.LatLng = B;
        e.LatLngBounds = R;
        e.Layer = Xn;
        e.LayerGroup = Zn;
        e.LineUtil = Un;
        e.Map = ln;
        e.Marker = ar;
        e.Mixin = xn;
        e.Path = sr;
        e.Point = M;
        e.PolyUtil = Dn;
        e.Polygon = mr;
        e.Polyline = fr;
        e.Popup = Fr;
        e.PosAnimation = cn;
        e.Projection = Kn;
        e.Rectangle = ti;
        e.Renderer = qr;
        e.SVG = $r;
        e.SVGOverlay = Mr;
        e.TileLayer = Ur;
        e.Tooltip = Lr;
        e.Transformation = U;
        e.Util = D;
        e.VideoOverlay = Ar;
        e.bind = bind;
        e.bounds = I;
        e.canvas = Yr;
        e.circle = dr;
        e.circleMarker = lr;
        e.control = fn;
        e.divIcon = Br;
        e.extend = extend;
        e.featureGroup = er;
        e.geoJSON = Er;
        e.geoJson = Dr;
        e.gridLayer = Hr;
        e.icon = nr;
        e.imageOverlay = kr;
        e.latLng = V;
        e.latLngBounds = z;
        e.layerGroup = Qn;
        e.map = un;
        e.marker = or;
        e.point = P;
        e.polygon = hr;
        e.polyline = pr;
        e.popup = Ir;
        e.rectangle = ni;
        e.setOptions = setOptions;
        e.stamp = stamp;
        e.svg = ei;
        e.svgOverlay = Nr;
        e.tileLayer = Wr;
        e.tooltip = Rr;
        e.transformation = re;
        e.version = t;
        e.videoOverlay = jr;
        const window_L = window.L;
        e.noConflict = function() {
            window.L = window_L;
            return this;
        };
        window.L = e;
    });
})(), 1);
