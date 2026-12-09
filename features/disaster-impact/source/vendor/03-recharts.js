const Bte = `dangerouslySetInnerHTML.onCopy.onCopyCapture.onCut.onCutCapture.onPaste.onPasteCapture.onCompositionEnd.onCompositionEndCapture.onCompositionStart.onCompositionStartCapture.onCompositionUpdate.onCompositionUpdateCapture.onFocus.onFocusCapture.onBlur.onBlurCapture.onChange.onChangeCapture.onBeforeInput.onBeforeInputCapture.onInput.onInputCapture.onReset.onResetCapture.onSubmit.onSubmitCapture.onInvalid.onInvalidCapture.onLoad.onLoadCapture.onError.onErrorCapture.onKeyDown.onKeyDownCapture.onKeyPress.onKeyPressCapture.onKeyUp.onKeyUpCapture.onAbort.onAbortCapture.onCanPlay.onCanPlayCapture.onCanPlayThrough.onCanPlayThroughCapture.onDurationChange.onDurationChangeCapture.onEmptied.onEmptiedCapture.onEncrypted.onEncryptedCapture.onEnded.onEndedCapture.onLoadedData.onLoadedDataCapture.onLoadedMetadata.onLoadedMetadataCapture.onLoadStart.onLoadStartCapture.onPause.onPauseCapture.onPlay.onPlayCapture.onPlaying.onPlayingCapture.onProgress.onProgressCapture.onRateChange.onRateChangeCapture.onSeeked.onSeekedCapture.onSeeking.onSeekingCapture.onStalled.onStalledCapture.onSuspend.onSuspendCapture.onTimeUpdate.onTimeUpdateCapture.onVolumeChange.onVolumeChangeCapture.onWaiting.onWaitingCapture.onAuxClick.onAuxClickCapture.onClick.onClickCapture.onContextMenu.onContextMenuCapture.onDoubleClick.onDoubleClickCapture.onDrag.onDragCapture.onDragEnd.onDragEndCapture.onDragEnter.onDragEnterCapture.onDragExit.onDragExitCapture.onDragLeave.onDragLeaveCapture.onDragOver.onDragOverCapture.onDragStart.onDragStartCapture.onDrop.onDropCapture.onMouseDown.onMouseDownCapture.onMouseEnter.onMouseLeave.onMouseMove.onMouseMoveCapture.onMouseOut.onMouseOutCapture.onMouseOver.onMouseOverCapture.onMouseUp.onMouseUpCapture.onSelect.onSelectCapture.onTouchCancel.onTouchCancelCapture.onTouchEnd.onTouchEndCapture.onTouchMove.onTouchMoveCapture.onTouchStart.onTouchStartCapture.onPointerDown.onPointerDownCapture.onPointerMove.onPointerMoveCapture.onPointerUp.onPointerUpCapture.onPointerCancel.onPointerCancelCapture.onPointerEnter.onPointerEnterCapture.onPointerLeave.onPointerLeaveCapture.onPointerOver.onPointerOverCapture.onPointerOut.onPointerOutCapture.onGotPointerCapture.onGotPointerCaptureCapture.onLostPointerCapture.onLostPointerCaptureCapture.onScroll.onScrollCapture.onWheel.onWheelCapture.onAnimationStart.onAnimationStartCapture.onAnimationEnd.onAnimationEndCapture.onAnimationIteration.onAnimationIterationCapture.onTransitionEnd.onTransitionEndCapture`.split(`.`);
function sM(e) {
    return typeof e === `string` && Bte.includes(e);
}
const Vte = new Set(`aria-activedescendant.aria-atomic.aria-autocomplete.aria-busy.aria-checked.aria-colcount.aria-colindex.aria-colspan.aria-controls.aria-current.aria-describedby.aria-details.aria-disabled.aria-errormessage.aria-expanded.aria-flowto.aria-haspopup.aria-hidden.aria-invalid.aria-keyshortcuts.aria-label.aria-labelledby.aria-level.aria-live.aria-modal.aria-multiline.aria-multiselectable.aria-orientation.aria-owns.aria-placeholder.aria-posinset.aria-pressed.aria-readonly.aria-relevant.aria-required.aria-roledescription.aria-rowcount.aria-rowindex.aria-rowspan.aria-selected.aria-setsize.aria-sort.aria-valuemax.aria-valuemin.aria-valuenow.aria-valuetext.className.color.height.id.lang.max.media.method.min.name.style.target.width.role.tabIndex.accentHeight.accumulate.additive.alignmentBaseline.allowReorder.alphabetic.amplitude.arabicForm.ascent.attributeName.attributeType.autoReverse.azimuth.baseFrequency.baselineShift.baseProfile.bbox.begin.bias.by.calcMode.capHeight.clip.clipPath.clipPathUnits.clipRule.colorInterpolation.colorInterpolationFilters.colorProfile.colorRendering.contentScriptType.contentStyleType.cursor.cx.cy.d.decelerate.descent.diffuseConstant.direction.display.divisor.dominantBaseline.dur.dx.dy.edgeMode.elevation.enableBackground.end.exponent.externalResourcesRequired.fill.fillOpacity.fillRule.filter.filterRes.filterUnits.floodColor.floodOpacity.focusable.fontFamily.fontSize.fontSizeAdjust.fontStretch.fontStyle.fontVariant.fontWeight.format.from.fx.fy.g1.g2.glyphName.glyphOrientationHorizontal.glyphOrientationVertical.glyphRef.gradientTransform.gradientUnits.hanging.horizAdvX.horizOriginX.href.ideographic.imageRendering.in2.in.intercept.k1.k2.k3.k4.k.kernelMatrix.kernelUnitLength.kerning.keyPoints.keySplines.keyTimes.lengthAdjust.letterSpacing.lightingColor.limitingConeAngle.local.markerEnd.markerHeight.markerMid.markerStart.markerUnits.markerWidth.mask.maskContentUnits.maskUnits.mathematical.mode.numOctaves.offset.opacity.operator.order.orient.orientation.origin.overflow.overlinePosition.overlineThickness.paintOrder.panose1.pathLength.patternContentUnits.patternTransform.patternUnits.pointerEvents.pointsAtX.pointsAtY.pointsAtZ.preserveAlpha.preserveAspectRatio.primitiveUnits.r.radius.refX.refY.renderingIntent.repeatCount.repeatDur.requiredExtensions.requiredFeatures.restart.result.rotate.rx.ry.seed.shapeRendering.slope.spacing.specularConstant.specularExponent.speed.spreadMethod.startOffset.stdDeviation.stemh.stemv.stitchTiles.stopColor.stopOpacity.strikethroughPosition.strikethroughThickness.string.stroke.strokeDasharray.strokeDashoffset.strokeLinecap.strokeLinejoin.strokeMiterlimit.strokeOpacity.strokeWidth.surfaceScale.systemLanguage.tableValues.targetX.targetY.textAnchor.textDecoration.textLength.textRendering.to.transform.u1.u2.underlinePosition.underlineThickness.unicode.unicodeBidi.unicodeRange.unitsPerEm.vAlphabetic.values.vectorEffect.version.vertAdvY.vertOriginX.vertOriginY.vHanging.vIdeographic.viewTarget.visibility.vMathematical.widths.wordSpacing.writingMode.x1.x2.x.xChannelSelector.xHeight.xlinkActuate.xlinkArcrole.xlinkHref.xlinkRole.xlinkShow.xlinkTitle.xlinkType.xmlBase.xmlLang.xmlns.xmlnsXlink.xmlSpace.y1.y2.y.yChannelSelector.z.zoomAndPan.ref.key.angle`.split(`.`));
function cM(e) {
    return typeof e === `string` && Vte.has(e);
}
function lM(e) {
    return typeof e === `string` && e.startsWith(`data-`);
}
function uM(e) {
    if (typeof e !== `object` || !e) {
        return {};
    }
    const t = {};
    for(const n in e){
        if (Object.prototype.hasOwnProperty.call(e, n) && (cM(n) || lM(n))) {
            t[n] = e[n];
        }
    }
    return t;
}
function dM(e) {
    if (e == null) {
        return null;
    }
    if (_.isValidElement(e) && typeof e.props === `object` && e.props !== null) {
        const t = e.props;
        return uM(t);
    }
    if (typeof e === `object` && !Array.isArray(e)) {
        return uM(e);
    }
    return null;
}
function fM(e) {
    const t = {};
    for(const n in e){
        if (Object.prototype.hasOwnProperty.call(e, n) && (cM(n) || lM(n) || sM(n))) {
            t[n] = e[n];
        }
    }
    return t;
}
const MM1 = _.forwardRef(({ children, width, height, viewBox, className, style, title: title_1, desc: desc_1, ...rest }, t)=>{
    var d = viewBox || {
        width,
        height,
        x: 0,
        y: 0
    };
    var f = ne(`recharts-surface`, className);
    return <svg {...fM(rest)} className={f} width={width} height={height} style={style} viewBox={`${d.x} ${d.y} ${d.width} ${d.height}`} ref={t}><title>{title_1}</title><desc>{desc_1}</desc>{children}</svg>;
});
const GM = _.forwardRef(({ children, className, ...rest }, t)=>{
    var a = ne(`recharts-layer`, className);
    return <g className={a} {...fM(rest)} ref={t}>{children}</g>;
});
function _M(e) {
    return e === `__proto__`;
}
const Jte = Object.prototype.hasOwnProperty;
function vM(e, t) {
    return Jte.call(e, t);
}
const Yte = /\.|(\[(?:[^[\]]*|(["'])(?:(?!\2)[^\\]|\\.)*?\2)\])/;
function yM(e) {
    switch(typeof e){
        case `number`:
        case `symbol`:
            return false;
        case `string`:
            if (e === `` || e.startsWith(`.`) || e.endsWith(`.`)) {
                return false;
            }
            return Yte.test(e);
        default:
            return false;
    }
}
function bM(e) {
    if (typeof e === `string` || typeof e === `symbol`) {
        return e;
    }
    if (Object.is(e?.valueOf?.(), -0)) {
        return `-0`;
    }
    return String(e);
}
function xM(e) {
    return typeof e === `symbol` || e instanceof Symbol;
}
function SM(e) {
    if (typeof e === `string`) {
        return e;
    }
    if (Array.isArray(e)) {
        let t = ``;
        for(let n = 0; n < e.length; n++){
            if (n > 0) {
                t += `,`;
            }
            t += SM(e[n]);
        }
        return t;
    }
    if (xM(e)) {
        return e.toString();
    }
    let t = `${e}`;
    if (t === `0` && Object.is(Number(e), -0)) {
        return `-0`;
    }
    return t;
}
function Xte(e) {
    if (e == null) {
        return ``;
    }
    return SM(e);
}
function CM(e) {
    if (Array.isArray(e)) {
        return e.map(bM);
    }
    if (typeof e === `symbol`) {
        return [
            e
        ];
    }
    e = Xte(e);
    let t = [];
    let e_length = e.length;
    if (e_length === 0) {
        return t;
    }
    let r = 0;
    let i = ``;
    let a = ``;
    let o = false;
    let s = false;
    let c = /^-?\d+(?:\.\d+)?$/;
    for(e.charCodeAt(0) === 46 && t.push(``); r < e_length;){
        let l = e[r];
        if (a) {
            if (l === `\\` && r + 1 < e_length) {
                r++;
                i += e[r];
            } else if (l === a) {
                a = ``;
            } else {
                i += l;
            }
        } else if (o) {
            if (l === `"` || l === `'`) {
                a = l;
                s = true;
            } else if (l === `]`) {
                o = false;
                if (!s && i.includes(`.`) && !c.test(i)) {
                    let e = i.split(`.`);
                    for(let n = 0; n < e.length; n++){
                        if (e[n] !== ``) {
                            t.push(e[n]);
                        }
                    }
                } else {
                    t.push(i);
                }
                i = ``;
            } else {
                i += l;
            }
        } else if (l === `[`) {
            o = true;
            s = false;
            i &&= (t.push(i), ``);
        } else if (l === `.`) {
            i &&= (t.push(i), ``);
            let n = e[r + 1];
            if (n === undefined || n === `.`) {
                t.push(``);
            }
        } else {
            i += l;
        }
        r++;
    }
    if (i) {
        t.push(i);
    }
    return t;
}
function wM(e, t, n) {
    if (e == null) {
        return n;
    }
    switch(typeof t){
        case `string`:
            {
                if (_M(t)) {
                    return n;
                }
                let r = e[t];
                if (r === undefined) {
                    if (yM(t) && !vM(e, t)) {
                        return wM(e, CM(t), n);
                    }
                    return n;
                }
                return r;
            }
        case `number`:
        case `symbol`:
            {
                if (typeof t === `number`) {
                    t = bM(t);
                }
                let r = e[t];
                if (r === undefined) {
                    return n;
                }
                return r;
            }
        default:
            {
                if (Array.isArray(t)) {
                    return Zte(e, t, n);
                }
                t = Object.is(t?.valueOf(), -0) ? `-0` : String(t);
                if (_M(t)) {
                    return n;
                }
                let r = e[t];
                if (r === undefined) {
                    return n;
                }
                return r;
            }
    }
}
function Zte(e, t, n) {
    if (t.length === 0) {
        return n;
    }
    let r = e;
    for(let e = 0; e < t.length; e++){
        if (r == null || _M(t[e])) {
            return n;
        }
        r = r[t[e]];
    }
    if (r === undefined) {
        return n;
    }
    return r;
}
const Qte = 4;
function TM(e, _param_1 = Qte) {
    const t = 10 ** _param_1;
    const n = Math.round(e * t) / t;
    if (Object.is(n, -0)) {
        return 0;
    }
    return n;
}
function EM(e) {
    const t = [
        ...arguments
    ].slice(1);
    return e.reduce((acc, item, index)=>{
        var i = t[index - 1];
        if (typeof i === `string`) {
            return acc + i + item;
        }
        if (i === undefined) {
            return acc + item;
        }
        return acc + TM(i) + item;
    }, ``);
}
const DM = (e)=>{
    if (e === 0) {
        return 0;
    }
    if (e > 0) {
        return 1;
    }
    return -1;
};
const OM = (e)=>typeof e === `number` && e != +e;
const kM = (e)=>typeof e === `string` && e.length > 1 && e.indexOf(`%`) === e.length - 1;
const AM = (e)=>(typeof e === `number` || e instanceof Number) && !OM(e);
const jM = (e)=>AM(e) || typeof e === `string`;
let $te = 0;
const MM = (e)=>{
    var t = ++$te;
    return `${e || ``}${t}`;
};
const NM = function(e, t, n = 0) {
    const r = arguments.length > 3 && arguments[3] !== undefined && arguments[3];
    if (!AM(e) && typeof e !== `string`) {
        return n;
    }
    let i;
    if (kM(e)) {
        if (t == null) {
            return n;
        }
        const a = e.indexOf(`%`);
        i = t * parseFloat(e.slice(0, a)) / 100;
    } else {
        i = +e;
    }
    if (OM(i)) {
        i = n;
    }
    if (r && t != null && i > t) {
        i = t;
    }
    return i;
};
const PM = (e)=>{
    if (!Array.isArray(e)) {
        return false;
    }
    var n = {};
    for(var t = e.length, r = 0; r < t; r++){
        if (!n[String(e[r])]) {
            n[String(e[r])] = true;
        } else {
            return true;
        }
    }
    return false;
};
function FM(e, t, n) {
    if (AM(e) && AM(t)) {
        return TM(e + n * (t - e));
    }
    return t;
}
function ene(e, t, n) {
    if (e && e.length) {
        return e.find((e)=>e && (typeof t === `function` ? t(e) : wM(e, t)) === n);
    }
}
const IM = (e)=>e == null;
const LM = (e)=>{
    if (IM(e)) {
        return e;
    }
    return `${e.charAt(0).toUpperCase()}${e.slice(1)}`;
};
function RM(e) {
    return e != null;
}
function zM() {}
function BM(e) {
    if (e) {
        return {
            x: e.x,
            y: e.y,
            upperWidth: `upperWidth` in e ? e.upperWidth : e.width,
            lowerWidth: `lowerWidth` in e ? e.lowerWidth : e.width,
            width: e.width,
            height: e.height
        };
    }
}
const KM = (e)=>{
    var e_viewBox = e.viewBox;
    var e_position = e.position;
    var e_offset = e.offset;
    var i = e_offset === undefined ? 0 : e_offset;
    var e_parentViewBox = e.parentViewBox;
    var e_clamp = e.clamp;
    var s = BM(e_viewBox);
    var c = s.x;
    var l = s.y;
    var s_height = s.height;
    var s_upperWidth = s.upperWidth;
    var s_lowerWidth = s.lowerWidth;
    var p = c;
    var m = c + (s_upperWidth - s_lowerWidth) / 2;
    var h = (p + m) / 2;
    var g = (s_upperWidth + s_lowerWidth) / 2;
    var _ = p + s_upperWidth / 2;
    var v = s_height >= 0 ? 1 : -1;
    var y = v * i;
    var b = v > 0 ? `end` : `start`;
    var x = v > 0 ? `start` : `end`;
    var S = s_upperWidth >= 0 ? 1 : -1;
    var C = S * i;
    var w = S > 0 ? `end` : `start`;
    var T = S > 0 ? `start` : `end`;
    var E = e_parentViewBox;
    if (e_position === `top`) {
        var D = {
            x: p + s_upperWidth / 2,
            y: l - y,
            horizontalAnchor: `middle`,
            verticalAnchor: b
        };
        if (e_clamp && E) {
            D.height = Math.max(l - E.y, 0);
            D.width = s_upperWidth;
        }
        return D;
    }
    if (e_position === `bottom`) {
        var O = {
            x: m + s_lowerWidth / 2,
            y: l + s_height + y,
            horizontalAnchor: `middle`,
            verticalAnchor: x
        };
        if (e_clamp && E) {
            O.height = Math.max(E.y + E.height - (l + s_height), 0);
            O.width = s_lowerWidth;
        }
        return O;
    }
    if (e_position === `left`) {
        var k = {
            x: h - C,
            y: l + s_height / 2,
            horizontalAnchor: w,
            verticalAnchor: `middle`
        };
        if (e_clamp && E) {
            k.width = Math.max(k.x - E.x, 0);
            k.height = s_height;
        }
        return k;
    }
    if (e_position === `right`) {
        var A = {
            x: h + g + C,
            y: l + s_height / 2,
            horizontalAnchor: T,
            verticalAnchor: `middle`
        };
        if (e_clamp && E) {
            A.width = Math.max(E.x + E.width - A.x, 0);
            A.height = s_height;
        }
        return A;
    }
    var j = e_clamp && E ? {
        width: g,
        height: s_height
    } : {};
    if (e_position === `insideLeft`) {
        return {
            x: h + C,
            y: l + s_height / 2,
            horizontalAnchor: T,
            verticalAnchor: `middle`,
            ...j
        };
    }
    if (e_position === `insideRight`) {
        return {
            x: h + g - C,
            y: l + s_height / 2,
            horizontalAnchor: w,
            verticalAnchor: `middle`,
            ...j
        };
    }
    if (e_position === `insideTop`) {
        return {
            x: p + s_upperWidth / 2,
            y: l + y,
            horizontalAnchor: `middle`,
            verticalAnchor: x,
            ...j
        };
    }
    if (e_position === `insideBottom`) {
        return {
            x: m + s_lowerWidth / 2,
            y: l + s_height - y,
            horizontalAnchor: `middle`,
            verticalAnchor: b,
            ...j
        };
    }
    if (e_position === `insideTopLeft`) {
        return {
            x: p + C,
            y: l + y,
            horizontalAnchor: T,
            verticalAnchor: x,
            ...j
        };
    }
    if (e_position === `insideTopRight`) {
        return {
            x: p + s_upperWidth - C,
            y: l + y,
            horizontalAnchor: w,
            verticalAnchor: x,
            ...j
        };
    }
    if (e_position === `insideBottomLeft`) {
        return {
            x: m + C,
            y: l + s_height - y,
            horizontalAnchor: T,
            verticalAnchor: b,
            ...j
        };
    }
    if (e_position === `insideBottomRight`) {
        return {
            x: m + s_lowerWidth - C,
            y: l + s_height - y,
            horizontalAnchor: w,
            verticalAnchor: b,
            ...j
        };
    }
    if (e_position && typeof e_position === `object` && (AM(e_position.x) || kM(e_position.x)) && (AM(e_position.y) || kM(e_position.y))) {
        return {
            x: c + NM(e_position.x, g),
            y: l + NM(e_position.y, s_height),
            horizontalAnchor: `end`,
            verticalAnchor: `end`,
            ...j
        };
    }
    return {
        x: _,
        y: l + s_height / 2,
        horizontalAnchor: `middle`,
        verticalAnchor: `middle`,
        ...j
    };
};
const qM = [
    `top`,
    `left`,
    `right`,
    `bottom`
];
function JM(e) {
    if (e == null) {
        return false;
    }
    return typeof e === `object` || qM.includes(e);
}
const YMContext = _.createContext(null);
const ZM = 2 * Math.PI;
const QM = 0.000001;
const $M = ZM - QM;
function eN(e) {
    this._ += e[0];
    for(let t = 1, n = e.length; t < n; ++t){
        this._ += arguments[t] + e[t];
    }
}
function tN(e) {
    let t = Math.floor(e);
    if (!(t >= 0)) {
        throw Error(`invalid digits: ${e}`);
    }
    if (t > 15) {
        return eN;
    }
    let n = 10 ** t;
    return function(e) {
        this._ += e[0];
        for(let t = 1, r = e.length; t < r; ++t){
            this._ += Math.round(arguments[t] * n) / n + e[t];
        }
    };
}
function nN(e, t, n, r) {
    return e === n && t === r;
}
function rN(e) {
    let t = Math.floor(e);
    if (!(t <= 15)) {
        return nN;
    }
    let n = 10 ** t;
    let r = (e)=>Math.round(e * n);
    return function(e, t, n, i) {
        return r(e) === r(n) && r(t) === r(i);
    };
}
class iN {
    constructor(e){
        this._x0 = this._y0 = this._x1 = this._y1 = null;
        this._ = ``;
        this._append = e == null ? eN : tN(e);
        this._equal = e == null ? nN : rN(e);
    }
    moveTo(e, t) {
        this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}`;
    }
    closePath() {
        if (this._x1 !== null) {
            this._x1 = this._x0;
            this._y1 = this._y0;
            this._append`Z`;
        }
    }
    lineTo(e, t) {
        this._append`L${this._x1 = +e},${this._y1 = +t}`;
    }
    quadraticCurveTo(e, t, n, r) {
        this._append`Q${+e},${+t},${this._x1 = +n},${this._y1 = +r}`;
    }
    bezierCurveTo(e, t, n, r, i, a) {
        this._append`C${+e},${+t},${+n},${+r},${this._x1 = +i},${this._y1 = +a}`;
    }
    arcTo(e, t, n, r, i) {
        e = +e;
        t = +t;
        n = +n;
        r = +r;
        i = +i;
        if (i < 0) {
            throw Error(`negative radius: ${i}`);
        }
        let _x1 = this._x1;
        let _y1 = this._y1;
        let s = n - e;
        let c = r - t;
        let l = _x1 - e;
        let u = _y1 - t;
        let d = l * l + u * u;
        if (this._x1 === null) {
            this._append`M${this._x1 = e},${this._y1 = t}`;
        } else if (d > QM) {
            if (!(Math.abs(u * s - c * l) > QM) || !i) {
                this._append`L${this._x1 = e},${this._y1 = t}`;
            } else {
                let f = n - _x1;
                let p = r - _y1;
                let m = s * s + c * c;
                let h = f * f + p * p;
                let g = Math.sqrt(m);
                let _ = Math.sqrt(d);
                let v = i * Math.tan((Math.PI - Math.acos((m + d - h) / (2 * g * _))) / 2);
                let y = v / _;
                let b = v / g;
                Math.abs(y - 1) > QM && this._append`L${e + y * l},${t + y * u}`;
                this._append`A${i},${i},0,0,${+(u * f > l * p)},${this._x1 = e + b * s},${this._y1 = t + b * c}`;
            }
        }
    }
    arc(e, t, n, r, i, a) {
        e = +e;
        t = +t;
        n = +n;
        a = !!a;
        if (n < 0) {
            throw Error(`negative radius: ${n}`);
        }
        let o = n * Math.cos(r);
        let s = n * Math.sin(r);
        let c = e + o;
        let l = t + s;
        let u = 1 ^ a;
        let d = a ? r - i : i - r;
        this._x1 === null ? this._append`M${c},${l}` : (Math.abs(this._x1 - c) > QM || Math.abs(this._y1 - l) > QM) && this._append`L${c},${l}`;
        if (n) {
            if (d < 0) {
                d = d % ZM + ZM;
            }
            if (d > $M) {
                this._append`A${n},${n},0,1,${u},${e - o},${t - s}A${n},${n},0,1,${u},${this._x1 = c},${this._y1 = l}`;
            } else if (d > QM) {
                let a = e + n * Math.cos(i);
                let o = t + n * Math.sin(i);
                if (d >= Math.PI && this._equal(c, l, a, o)) {
                    d /= 2;
                    let i = r + d;
                    this._append`A${n},${n},0,${+(d >= Math.PI)},${u},${e + n * Math.cos(i)},${t + n * Math.sin(i)}`;
                }
                this._append`A${n},${n},0,${+(d >= Math.PI)},${u},${this._x1 = a},${this._y1 = o}`;
            }
        }
    }
    rect(e, t, n, r) {
        this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}h${n = +n}v${+r}h${-n}Z`;
    }
    toString() {
        return this._;
    }
}
iN.prototype;
function aN(e) {
    return function() {
        return e;
    };
}
const lN = 1e-12;
Math.PI / 2;
const dN = 2 * Math.PI;
function fN(e) {
    let t = 3;
    e.digits = function(n) {
        if (!arguments.length) {
            return t;
        }
        if (n == null) {
            t = null;
        } else {
            let e = Math.floor(n);
            if (!(e >= 0)) {
                throw RangeError(`invalid digits: ${n}`);
            }
            t = e;
        }
        return e;
    };
    return ()=>new iN(t);
}
Array.prototype.slice;
function pN(e) {
    if (typeof e === `object` && `length` in e) {
        return e;
    }
    return Array.from(e);
}
function mN(e) {
    this._context = e;
}
mN.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._point = 0;
    },
    lineEnd: function() {
        if (this._line || this._line !== 0 && this._point === 1) {
            this._context.closePath();
        }
        this._line = 1 - this._line;
    },
    point: function(e, t) {
        e = +e;
        t = +t;
        switch(this._point){
            case 0:
                this._point = 1;
                if (this._line) {
                    this._context.lineTo(e, t);
                } else {
                    this._context.moveTo(e, t);
                }
                break;
            case 1:
                this._point = 2;
            default:
                this._context.lineTo(e, t);
        }
    }
};
function curveLinear(e) {
    return new mN(e);
}
function gN(e) {
    return e[0];
}
function _N(e) {
    return e[1];
}
function vN(e, t) {
    let n = aN(true);
    let r = null;
    let i = curveLinear;
    let a = null;
    var o = fN(s);
    e = typeof e === `function` ? e : e === undefined ? gN : aN(e);
    t = typeof t === `function` ? t : t === undefined ? _N : aN(t);
    function s(s) {
        let c;
        const length = (s = pN(s)).length;
        let u;
        let d = false;
        let f;
        r ?? (a = i(f = o()));
        for(c = 0; c <= length; ++c){
            if (!(c < length && n(u = s[c], c, s)) === d) {
                if (d = !d) {
                    a.lineStart();
                } else {
                    a.lineEnd();
                }
            }
            if (d) {
                a.point(+e(u, c, s), +t(u, c, s));
            }
        }
        if (f) {
            a = null;
            return `${f}` || null;
        }
    }
    s.x = function(t) {
        if (arguments.length) {
            e = typeof t === `function` ? t : aN(+t);
            return s;
        }
        return e;
    };
    s.y = function(e) {
        if (arguments.length) {
            t = typeof e === `function` ? e : aN(+e);
            return s;
        }
        return t;
    };
    s.defined = function(e) {
        if (arguments.length) {
            n = typeof e === `function` ? e : aN(!!e);
            return s;
        }
        return n;
    };
    s.curve = function(e) {
        if (arguments.length) {
            i = e;
            if (r != null) {
                a = i(r);
            }
            return s;
        }
        return i;
    };
    s.context = function(e) {
        if (arguments.length) {
            if (e == null) {
                a = null;
                r = null;
            } else {
                a = i(r = e);
            }
            return s;
        }
        return r;
    };
    return s;
}
function yN(e, t, n) {
    let r = null;
    let i = aN(true);
    let a = null;
    let o = curveLinear;
    let s = null;
    var c = fN(l);
    e = typeof e === `function` ? e : e === undefined ? gN : aN(+e);
    t = typeof t === `function` ? t : aN(t === undefined ? 0 : +t);
    n = typeof n === `function` ? n : n === undefined ? _N : aN(+n);
    function l(l) {
        let u;
        let d;
        let f;
        const length = (l = pN(l)).length;
        let m;
        let h = false;
        let g;
        const _ = Array(length);
        const v = Array(length);
        a ?? (s = o(g = c()));
        for(u = 0; u <= length; ++u){
            if (!(u < length && i(m = l[u], u, l)) === h) {
                if (h = !h) {
                    d = u;
                    s.areaStart();
                    s.lineStart();
                } else {
                    s.lineEnd();
                    s.lineStart();
                    for(f = u - 1; f >= d; --f){
                        s.point(_[f], v[f]);
                    }
                    s.lineEnd();
                    s.areaEnd();
                }
            }
            if (h) {
                _[u] = +e(m, u, l);
                v[u] = +t(m, u, l);
                s.point(r ? +r(m, u, l) : _[u], n ? +n(m, u, l) : v[u]);
            }
        }
        if (g) {
            s = null;
            return `${g}` || null;
        }
    }
    function u() {
        return vN().defined(i).curve(o).context(a);
    }
    l.x = function(t) {
        if (arguments.length) {
            e = typeof t === `function` ? t : aN(+t);
            r = null;
            return l;
        }
        return e;
    };
    l.x0 = function(t) {
        if (arguments.length) {
            e = typeof t === `function` ? t : aN(+t);
            return l;
        }
        return e;
    };
    l.x1 = function(e) {
        if (arguments.length) {
            r = e == null ? null : typeof e === `function` ? e : aN(+e);
            return l;
        }
        return r;
    };
    l.y = function(e) {
        if (arguments.length) {
            t = typeof e === `function` ? e : aN(+e);
            n = null;
            return l;
        }
        return t;
    };
    l.y0 = function(e) {
        if (arguments.length) {
            t = typeof e === `function` ? e : aN(+e);
            return l;
        }
        return t;
    };
    l.y1 = function(e) {
        if (arguments.length) {
            n = e == null ? null : typeof e === `function` ? e : aN(+e);
            return l;
        }
        return n;
    };
    l.lineX0 = l.lineY0 = function() {
        return u().x(e).y(t);
    };
    l.lineY1 = function() {
        return u().x(e).y(n);
    };
    l.lineX1 = function() {
        return u().x(r).y(t);
    };
    l.defined = function(e) {
        if (arguments.length) {
            i = typeof e === `function` ? e : aN(!!e);
            return l;
        }
        return i;
    };
    l.curve = function(e) {
        if (arguments.length) {
            o = e;
            if (a != null) {
                s = o(a);
            }
            return l;
        }
        return o;
    };
    l.context = function(e) {
        if (arguments.length) {
            if (e == null) {
                s = null;
                a = null;
            } else {
                s = o(a = e);
            }
            return l;
        }
        return a;
    };
    return l;
}
xN(curveLinear);
function bN(e) {
    this._curve = e;
}
bN.prototype = {
    areaStart: function() {
        this._curve.areaStart();
    },
    areaEnd: function() {
        this._curve.areaEnd();
    },
    lineStart: function() {
        this._curve.lineStart();
    },
    lineEnd: function() {
        this._curve.lineEnd();
    },
    point: function(e, t) {
        this._curve.point(t * Math.sin(e), t * -Math.cos(e));
    }
};
function xN(curveLinear) {
    function t(t) {
        return new bN(curveLinear(t));
    }
    t._curve = curveLinear;
    return t;
}
class SN {
    constructor(e, t){
        this._context = e;
        this._x = t;
    }
    areaStart() {
        this._line = 0;
    }
    areaEnd() {
        this._line = NaN;
    }
    lineStart() {
        this._point = 0;
    }
    lineEnd() {
        if (this._line || this._line !== 0 && this._point === 1) {
            this._context.closePath();
        }
        this._line = 1 - this._line;
    }
    point(e, t) {
        e = +e;
        t = +t;
        switch(this._point){
            case 0:
                this._point = 1;
                if (this._line) {
                    this._context.lineTo(e, t);
                } else {
                    this._context.moveTo(e, t);
                }
                break;
            case 1:
                this._point = 2;
            default:
                if (this._x) {
                    this._context.bezierCurveTo(this._x0 = (this._x0 + e) / 2, this._y0, this._x0, t, e, t);
                } else {
                    this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + t) / 2, e, this._y0, e, t);
                }
        }
        this._x0 = e;
        this._y0 = t;
    }
}
function curveBumpX(e) {
    return new SN(e, true);
}
function curveBumpY(e) {
    return new SN(e, false);
}
Math.sqrt(3);
Math.sqrt(1 / 3) * 2;
const TN = Math.sin(Math.PI / 10) / Math.sin(7 * Math.PI / 10);
Math.sin(dN / 10) * TN;
-Math.cos(dN / 10) * TN;
Math.sqrt(3);
Math.sqrt(3);
Math.sqrt(3) / 2;
(1 / Math.sqrt(12) / 2 + 1) * 3;
function EN() {}
function DN(e, t, n) {
    e._context.bezierCurveTo((2 * e._x0 + e._x1) / 3, (2 * e._y0 + e._y1) / 3, (e._x0 + 2 * e._x1) / 3, (e._y0 + 2 * e._y1) / 3, (e._x0 + 4 * e._x1 + t) / 6, (e._y0 + 4 * e._y1 + n) / 6);
}
function ON(e) {
    this._context = e;
}
ON.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = NaN;
        this._point = 0;
    },
    lineEnd: function() {
        switch(this._point){
            case 3:
                DN(this, this._x1, this._y1);
            case 2:
                this._context.lineTo(this._x1, this._y1);
        }
        if (this._line || this._line !== 0 && this._point === 1) {
            this._context.closePath();
        }
        this._line = 1 - this._line;
    },
    point: function(e, t) {
        e = +e;
        t = +t;
        switch(this._point){
            case 0:
                this._point = 1;
                if (this._line) {
                    this._context.lineTo(e, t);
                } else {
                    this._context.moveTo(e, t);
                }
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3;
                this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
            default:
                DN(this, e, t);
        }
        this._x0 = this._x1;
        this._x1 = e;
        this._y0 = this._y1;
        this._y1 = t;
    }
};
function curveBasis(e) {
    return new ON(e);
}
function AN(e) {
    this._context = e;
}
AN.prototype = {
    areaStart: EN,
    areaEnd: EN,
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN;
        this._point = 0;
    },
    lineEnd: function() {
        switch(this._point){
            case 1:
                this._context.moveTo(this._x2, this._y2);
                this._context.closePath();
                break;
            case 2:
                this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3);
                this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3);
                this._context.closePath();
                break;
            case 3:
                this.point(this._x2, this._y2);
                this.point(this._x3, this._y3);
                this.point(this._x4, this._y4);
        }
    },
    point: function(e, t) {
        e = +e;
        t = +t;
        switch(this._point){
            case 0:
                this._point = 1;
                this._x2 = e;
                this._y2 = t;
                break;
            case 1:
                this._point = 2;
                this._x3 = e;
                this._y3 = t;
                break;
            case 2:
                this._point = 3;
                this._x4 = e;
                this._y4 = t;
                this._context.moveTo((this._x0 + 4 * this._x1 + e) / 6, (this._y0 + 4 * this._y1 + t) / 6);
                break;
            default:
                DN(this, e, t);
        }
        this._x0 = this._x1;
        this._x1 = e;
        this._y0 = this._y1;
        this._y1 = t;
    }
};
function curveBasisClosed(e) {
    return new AN(e);
}
function MN(e) {
    this._context = e;
}
MN.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = NaN;
        this._point = 0;
    },
    lineEnd: function() {
        if (this._line || this._line !== 0 && this._point === 3) {
            this._context.closePath();
        }
        this._line = 1 - this._line;
    },
    point: function(e, t) {
        e = +e;
        t = +t;
        switch(this._point){
            case 0:
                this._point = 1;
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3;
                const n = (this._x0 + 4 * this._x1 + e) / 6;
                const r = (this._y0 + 4 * this._y1 + t) / 6;
                if (this._line) {
                    this._context.lineTo(n, r);
                } else {
                    this._context.moveTo(n, r);
                }
                break;
            case 3:
                this._point = 4;
            default:
                DN(this, e, t);
        }
        this._x0 = this._x1;
        this._x1 = e;
        this._y0 = this._y1;
        this._y1 = t;
    }
};
function curveBasisOpen(e) {
    return new MN(e);
}
function PN(e, t) {
    this._basis = new ON(e);
    this._beta = t;
}
PN.prototype = {
    lineStart: function() {
        this._x = [];
        this._y = [];
        this._basis.lineStart();
    },
    lineEnd: function() {
        const e = this._x;
        const t = this._y;
        const n = e.length - 1;
        if (n > 0) {
            const r = e[0];
            const i = t[0];
            const a = e[n] - r;
            const o = t[n] - i;
            let c;
            for(let s = -1; ++s <= n;){
                c = s / n;
                this._basis.point(this._beta * e[s] + (1 - this._beta) * (r + c * a), this._beta * t[s] + (1 - this._beta) * (i + c * o));
            }
        }
        this._x = this._y = null;
        this._basis.lineEnd();
    },
    point: function(e, t) {
        this._x.push(+e);
        this._y.push(+t);
    }
};
(function e(t) {
    function n(e) {
        if (t === 1) {
            return new ON(e);
        }
        return new PN(e, t);
    }
    n.beta = function(t) {
        return e(+t);
    };
    return n;
})(0.85);
function FN(e, t, n) {
    e._context.bezierCurveTo(e._x1 + e._k * (e._x2 - e._x0), e._y1 + e._k * (e._y2 - e._y0), e._x2 + e._k * (e._x1 - t), e._y2 + e._k * (e._y1 - n), e._x2, e._y2);
}
function IN(e, t) {
    this._context = e;
    this._k = (1 - t) / 6;
}
IN.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
        this._point = 0;
    },
    lineEnd: function() {
        switch(this._point){
            case 2:
                this._context.lineTo(this._x2, this._y2);
                break;
            case 3:
                FN(this, this._x1, this._y1);
        }
        if (this._line || this._line !== 0 && this._point === 1) {
            this._context.closePath();
        }
        this._line = 1 - this._line;
    },
    point: function(e, t) {
        e = +e;
        t = +t;
        switch(this._point){
            case 0:
                this._point = 1;
                if (this._line) {
                    this._context.lineTo(e, t);
                } else {
                    this._context.moveTo(e, t);
                }
                break;
            case 1:
                this._point = 2;
                this._x1 = e;
                this._y1 = t;
                break;
            case 2:
                this._point = 3;
            default:
                FN(this, e, t);
        }
        this._x0 = this._x1;
        this._x1 = this._x2;
        this._x2 = e;
        this._y0 = this._y1;
        this._y1 = this._y2;
        this._y2 = t;
    }
};
(function e(t) {
    function n(e) {
        return new IN(e, t);
    }
    n.tension = function(t) {
        return e(+t);
    };
    return n;
})(0);
function LN(e, t) {
    this._context = e;
    this._k = (1 - t) / 6;
}
LN.prototype = {
    areaStart: EN,
    areaEnd: EN,
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN;
        this._point = 0;
    },
    lineEnd: function() {
        switch(this._point){
            case 1:
                this._context.moveTo(this._x3, this._y3);
                this._context.closePath();
                break;
            case 2:
                this._context.lineTo(this._x3, this._y3);
                this._context.closePath();
                break;
            case 3:
                this.point(this._x3, this._y3);
                this.point(this._x4, this._y4);
                this.point(this._x5, this._y5);
        }
    },
    point: function(e, t) {
        e = +e;
        t = +t;
        switch(this._point){
            case 0:
                this._point = 1;
                this._x3 = e;
                this._y3 = t;
                break;
            case 1:
                this._point = 2;
                this._context.moveTo(this._x4 = e, this._y4 = t);
                break;
            case 2:
                this._point = 3;
                this._x5 = e;
                this._y5 = t;
                break;
            default:
                FN(this, e, t);
        }
        this._x0 = this._x1;
        this._x1 = this._x2;
        this._x2 = e;
        this._y0 = this._y1;
        this._y1 = this._y2;
        this._y2 = t;
    }
};
(function e(t) {
    function n(e) {
        return new LN(e, t);
    }
    n.tension = function(t) {
        return e(+t);
    };
    return n;
})(0);
function RN(e, t) {
    this._context = e;
    this._k = (1 - t) / 6;
}
RN.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
        this._point = 0;
    },
    lineEnd: function() {
        if (this._line || this._line !== 0 && this._point === 3) {
            this._context.closePath();
        }
        this._line = 1 - this._line;
    },
    point: function(e, t) {
        e = +e;
        t = +t;
        switch(this._point){
            case 0:
                this._point = 1;
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3;
                if (this._line) {
                    this._context.lineTo(this._x2, this._y2);
                } else {
                    this._context.moveTo(this._x2, this._y2);
                }
                break;
            case 3:
                this._point = 4;
            default:
                FN(this, e, t);
        }
        this._x0 = this._x1;
        this._x1 = this._x2;
        this._x2 = e;
        this._y0 = this._y1;
        this._y1 = this._y2;
        this._y2 = t;
    }
};
(function e(t) {
    function n(e) {
        return new RN(e, t);
    }
    n.tension = function(t) {
        return e(+t);
    };
    return n;
})(0);
function zN(e, t, n) {
    let e__x1 = e._x1;
    let e__y1 = e._y1;
    let e__x2 = e._x2;
    let e__y2 = e._y2;
    if (e._l01_a > lN) {
        const s = 2 * e._l01_2a + 3 * e._l01_a * e._l12_a + e._l12_2a;
        const c = 3 * e._l01_a * (e._l01_a + e._l12_a);
        e__x1 = (e__x1 * s - e._x0 * e._l12_2a + e._x2 * e._l01_2a) / c;
        e__y1 = (e__y1 * s - e._y0 * e._l12_2a + e._y2 * e._l01_2a) / c;
    }
    if (e._l23_a > lN) {
        const l = 2 * e._l23_2a + 3 * e._l23_a * e._l12_a + e._l12_2a;
        const u = 3 * e._l23_a * (e._l23_a + e._l12_a);
        e__x2 = (e__x2 * l + e._x1 * e._l23_2a - t * e._l12_2a) / u;
        e__y2 = (e__y2 * l + e._y1 * e._l23_2a - n * e._l12_2a) / u;
    }
    e._context.bezierCurveTo(e__x1, e__y1, e__x2, e__y2, e._x2, e._y2);
}
function BN(e, t) {
    this._context = e;
    this._alpha = t;
}
BN.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
        this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
    },
    lineEnd: function() {
        switch(this._point){
            case 2:
                this._context.lineTo(this._x2, this._y2);
                break;
            case 3:
                this.point(this._x2, this._y2);
        }
        if (this._line || this._line !== 0 && this._point === 1) {
            this._context.closePath();
        }
        this._line = 1 - this._line;
    },
    point: function(e, t) {
        e = +e;
        t = +t;
        if (this._point) {
            const n = this._x2 - e;
            const r = this._y2 - t;
            this._l23_a = Math.sqrt(this._l23_2a = (n * n + r * r) ** +this._alpha);
        }
        switch(this._point){
            case 0:
                this._point = 1;
                if (this._line) {
                    this._context.lineTo(e, t);
                } else {
                    this._context.moveTo(e, t);
                }
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3;
            default:
                zN(this, e, t);
        }
        this._l01_a = this._l12_a;
        this._l12_a = this._l23_a;
        this._l01_2a = this._l12_2a;
        this._l12_2a = this._l23_2a;
        this._x0 = this._x1;
        this._x1 = this._x2;
        this._x2 = e;
        this._y0 = this._y1;
        this._y1 = this._y2;
        this._y2 = t;
    }
};
(function e(t) {
    function n(e) {
        if (t) {
            return new BN(e, t);
        }
        return new IN(e, 0);
    }
    n.alpha = function(t) {
        return e(+t);
    };
    return n;
})(0.5);
function VN(e, t) {
    this._context = e;
    this._alpha = t;
}
VN.prototype = {
    areaStart: EN,
    areaEnd: EN,
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN;
        this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
    },
    lineEnd: function() {
        switch(this._point){
            case 1:
                this._context.moveTo(this._x3, this._y3);
                this._context.closePath();
                break;
            case 2:
                this._context.lineTo(this._x3, this._y3);
                this._context.closePath();
                break;
            case 3:
                this.point(this._x3, this._y3);
                this.point(this._x4, this._y4);
                this.point(this._x5, this._y5);
        }
    },
    point: function(e, t) {
        e = +e;
        t = +t;
        if (this._point) {
            const n = this._x2 - e;
            const r = this._y2 - t;
            this._l23_a = Math.sqrt(this._l23_2a = (n * n + r * r) ** +this._alpha);
        }
        switch(this._point){
            case 0:
                this._point = 1;
                this._x3 = e;
                this._y3 = t;
                break;
            case 1:
                this._point = 2;
                this._context.moveTo(this._x4 = e, this._y4 = t);
                break;
            case 2:
                this._point = 3;
                this._x5 = e;
                this._y5 = t;
                break;
            default:
                zN(this, e, t);
        }
        this._l01_a = this._l12_a;
        this._l12_a = this._l23_a;
        this._l01_2a = this._l12_2a;
        this._l12_2a = this._l23_2a;
        this._x0 = this._x1;
        this._x1 = this._x2;
        this._x2 = e;
        this._y0 = this._y1;
        this._y1 = this._y2;
        this._y2 = t;
    }
};
(function e(t) {
    function n(e) {
        if (t) {
            return new VN(e, t);
        }
        return new LN(e, 0);
    }
    n.alpha = function(t) {
        return e(+t);
    };
    return n;
})(0.5);
function HN(e, t) {
    this._context = e;
    this._alpha = t;
}
HN.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
        this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
    },
    lineEnd: function() {
        if (this._line || this._line !== 0 && this._point === 3) {
            this._context.closePath();
        }
        this._line = 1 - this._line;
    },
    point: function(e, t) {
        e = +e;
        t = +t;
        if (this._point) {
            const n = this._x2 - e;
            const r = this._y2 - t;
            this._l23_a = Math.sqrt(this._l23_2a = (n * n + r * r) ** +this._alpha);
        }
        switch(this._point){
            case 0:
                this._point = 1;
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3;
                if (this._line) {
                    this._context.lineTo(this._x2, this._y2);
                } else {
                    this._context.moveTo(this._x2, this._y2);
                }
                break;
            case 3:
                this._point = 4;
            default:
                zN(this, e, t);
        }
        this._l01_a = this._l12_a;
        this._l12_a = this._l23_a;
        this._l01_2a = this._l12_2a;
        this._l12_2a = this._l23_2a;
        this._x0 = this._x1;
        this._x1 = this._x2;
        this._x2 = e;
        this._y0 = this._y1;
        this._y1 = this._y2;
        this._y2 = t;
    }
};
(function e(t) {
    function n(e) {
        if (t) {
            return new HN(e, t);
        }
        return new RN(e, 0);
    }
    n.alpha = function(t) {
        return e(+t);
    };
    return n;
})(0.5);
function UN(e) {
    this._context = e;
}
UN.prototype = {
    areaStart: EN,
    areaEnd: EN,
    lineStart: function() {
        this._point = 0;
    },
    lineEnd: function() {
        if (this._point) {
            this._context.closePath();
        }
    },
    point: function(e, t) {
        e = +e;
        t = +t;
        if (this._point) {
            this._context.lineTo(e, t);
        } else {
            this._point = 1;
            this._context.moveTo(e, t);
        }
    }
};
function curveLinearClosed(e) {
    return new UN(e);
}
function GN(e) {
    if (e < 0) {
        return -1;
    }
    return 1;
}
function KN(e, t, n) {
    const r = e._x1 - e._x0;
    const i = t - e._x1;
    const a = (e._y1 - e._y0) / (r || i < 0 && -0);
    const o = (n - e._y1) / (i || r < 0 && -0);
    const s = (a * i + o * r) / (r + i);
    return (GN(a) + GN(o)) * Math.min(Math.abs(a), Math.abs(o), 0.5 * Math.abs(s)) || 0;
}
function qN(e, t) {
    const n = e._x1 - e._x0;
    if (n) {
        return (3 * (e._y1 - e._y0) / n - t) / 2;
    }
    return t;
}
function JN(e, t, n) {
    const { _x0, _y0, _x1, _y1 } = e;
    const s = (_x1 - _x0) / 3;
    e._context.bezierCurveTo(_x0 + s, _y0 + s * t, _x1 - s, _y1 - s * n, _x1, _y1);
}
function YN(e) {
    this._context = e;
}
YN.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN;
        this._point = 0;
    },
    lineEnd: function() {
        switch(this._point){
            case 2:
                this._context.lineTo(this._x1, this._y1);
                break;
            case 3:
                JN(this, this._t0, qN(this, this._t0));
        }
        if (this._line || this._line !== 0 && this._point === 1) {
            this._context.closePath();
        }
        this._line = 1 - this._line;
    },
    point: function(e, t) {
        let n = NaN;
        e = +e;
        t = +t;
        if (e !== this._x1 || t !== this._y1) {
            switch(this._point){
                case 0:
                    this._point = 1;
                    if (this._line) {
                        this._context.lineTo(e, t);
                    } else {
                        this._context.moveTo(e, t);
                    }
                    break;
                case 1:
                    this._point = 2;
                    break;
                case 2:
                    this._point = 3;
                    JN(this, qN(this, n = KN(this, e, t)), n);
                    break;
                default:
                    JN(this, this._t0, n = KN(this, e, t));
            }
            this._x0 = this._x1;
            this._x1 = e;
            this._y0 = this._y1;
            this._y1 = t;
            this._t0 = n;
        }
    }
};
function XN(e) {
    this._context = new ZN(e);
}
(XN.prototype = Object.create(YN.prototype)).point = function(e, t) {
    YN.prototype.point.call(this, t, e);
};
function ZN(e) {
    this._context = e;
}
ZN.prototype = {
    moveTo: function(e, t) {
        this._context.moveTo(t, e);
    },
    closePath: function() {
        this._context.closePath();
    },
    lineTo: function(e, t) {
        this._context.lineTo(t, e);
    },
    bezierCurveTo: function(e, t, n, r, i, a) {
        this._context.bezierCurveTo(t, e, r, n, a, i);
    }
};
function curveMonotoneX(e) {
    return new YN(e);
}
function curveMonotoneY(e) {
    return new XN(e);
}
function eP(e) {
    this._context = e;
}
eP.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x = [];
        this._y = [];
    },
    lineEnd: function() {
        const e = this._x;
        const t = this._y;
        const e_length = e.length;
        if (e_length) {
            if (this._line) {
                this._context.lineTo(e[0], t[0]);
            } else {
                this._context.moveTo(e[0], t[0]);
            }
            if (e_length === 2) {
                this._context.lineTo(e[1], t[1]);
            } else {
                const r = tP(e);
                const i = tP(t);
                for(let a = 0, o = 1; o < e_length; ++a, ++o){
                    this._context.bezierCurveTo(r[0][a], i[0][a], r[1][a], i[1][a], e[o], t[o]);
                }
            }
        }
        if (this._line || this._line !== 0 && e_length === 1) {
            this._context.closePath();
        }
        this._line = 1 - this._line;
        this._x = this._y = null;
    },
    point: function(e, t) {
        this._x.push(+e);
        this._y.push(+t);
    }
};
function tP(e) {
    let t;
    const n = e.length - 1;
    let r;
    const i = Array(n);
    const a = Array(n);
    const o = Array(n);
    i[0] = 0;
    a[0] = 2;
    o[0] = e[0] + 2 * e[1];
    for(t = 1; t < n - 1; ++t){
        i[t] = 1;
        a[t] = 4;
        o[t] = 4 * e[t] + 2 * e[t + 1];
    }
    i[n - 1] = 2;
    a[n - 1] = 7;
    o[n - 1] = 8 * e[n - 1] + e[n];
    for(t = 1; t < n; ++t){
        r = i[t] / a[t - 1];
        a[t] -= r;
        o[t] -= r * o[t - 1];
    }
    i[n - 1] = o[n - 1] / a[n - 1];
    for(t = n - 2; t >= 0; --t){
        i[t] = (o[t] - i[t + 1]) / a[t];
    }
    a[n - 1] = (e[n] + i[n - 1]) / 2;
    for(t = 0; t < n - 1; ++t){
        a[t] = 2 * e[t + 1] - i[t + 1];
    }
    return [
        i,
        a
    ];
}
function curveNatural(e) {
    return new eP(e);
}
function rP(e, t) {
    this._context = e;
    this._t = t;
}
rP.prototype = {
    areaStart: function() {
        this._line = 0;
    },
    areaEnd: function() {
        this._line = NaN;
    },
    lineStart: function() {
        this._x = this._y = NaN;
        this._point = 0;
    },
    lineEnd: function() {
        if (this._t > 0 && this._t < 1 && this._point === 2) {
            this._context.lineTo(this._x, this._y);
        }
        if (this._line || this._line !== 0 && this._point === 1) {
            this._context.closePath();
        }
        if (this._line >= 0) {
            this._t = 1 - this._t;
            this._line = 1 - this._line;
        }
    },
    point: function(e, t) {
        e = +e;
        t = +t;
        switch(this._point){
            case 0:
                this._point = 1;
                if (this._line) {
                    this._context.lineTo(e, t);
                } else {
                    this._context.moveTo(e, t);
                }
                break;
            case 1:
                this._point = 2;
            default:
                if (this._t <= 0) {
                    this._context.lineTo(this._x, t);
                    this._context.lineTo(e, t);
                } else {
                    const n = this._x * (1 - this._t) + e * this._t;
                    this._context.lineTo(n, this._y);
                    this._context.lineTo(n, t);
                }
        }
        this._x = e;
        this._y = t;
    }
};
function curveStep(e) {
    return new rP(e, 0.5);
}
function curveStepBefore(e) {
    return new rP(e, 0);
}
function curveStepAfter(e) {
    return new rP(e, 1);
}
function none(e, t) {
    if ((o = e.length) > 1) {
        let r;
        let i;
        for(var n = 1, a = e[t[0]], o, s = a.length; n < o; ++n){
            i = a;
            a = e[t[n]];
            for(r = 0; r < s; ++r){
                a[r][1] += a[r][0] = isNaN(i[r][1]) ? i[r][0] : i[r][1];
            }
        }
    }
}
function cP(e) {
    for(var t = e.length, n = Array(t); --t >= 0;){
        n[t] = t;
    }
    return n;
}
function lP(e, t) {
    return e[t];
}
function uP(e) {
    let t = [];
    t.key = e;
    return t;
}
function dP() {
    let e = aN([]);
    let t = cP;
    let n = none;
    let r = lP;
    function i(i) {
        const a = Array.from(e.apply(this, arguments), uP);
        let o;
        const a_length = a.length;
        let c = -1;
        let l;
        for (let e of i){
            o = 0;
            ++c;
            for(; o < a_length; ++o){
                (a[o][c] = [
                    0,
                    +r(e, a[o].key, c, i)
                ]).data = e;
            }
        }
        o = 0;
        for(l = pN(t(a)); o < a_length; ++o){
            a[l[o]].index = o;
        }
        n(a, l);
        return a;
    }
    i.keys = function(t) {
        if (arguments.length) {
            e = typeof t === `function` ? t : aN(Array.from(t));
            return i;
        }
        return e;
    };
    i.value = function(e) {
        if (arguments.length) {
            r = typeof e === `function` ? e : aN(+e);
            return i;
        }
        return r;
    };
    i.order = function(e) {
        if (arguments.length) {
            t = e == null ? cP : typeof e === `function` ? e : aN(Array.from(e));
            return i;
        }
        return t;
    };
    i.offset = function(e) {
        if (arguments.length) {
            n = e ?? none;
            return i;
        }
        return n;
    };
    return i;
}
function expand(e, t) {
    if ((r = e.length) > 0) {
        let n;
        var r;
        let o;
        for(let i = 0, a = e[0].length; i < a; ++i){
            for(o = n = 0; n < r; ++n){
                o += e[n][i][1] || 0;
            }
            if (o) {
                for(n = 0; n < r; ++n){
                    e[n][i][1] /= o;
                }
            }
        }
        none(e, t);
    }
}
function silhouette(e, t) {
    if ((i = e.length) > 0) {
        var i;
        for(let n = 0, r = e[t[0]], a = r.length; n < a; ++n){
            let s = 0;
            for(let o = 0; o < i; ++o){
                s += e[o][n][1] || 0;
            }
            r[n][1] += r[n][0] = -s / 2;
        }
        none(e, t);
    }
}
function wiggle(e, t) {
    if ((o = e.length) > 0 && (a = (i = e[t[0]]).length) > 0) {
        let n = 0;
        var i;
        var o;
        for(var r = 1, a; r < a; ++r){
            let c = 0;
            let l = 0;
            for(let s = 0; s < o; ++s){
                const u = e[t[s]];
                const d = u[r][1] || 0;
                let f = (d - (u[r - 1][1] || 0)) / 2;
                for(let p = 0; p < s; ++p){
                    const m = e[t[p]];
                    const h = m[r][1] || 0;
                    const g = m[r - 1][1] || 0;
                    f += h - g;
                }
                c += d;
                l += f * d;
            }
            i[r - 1][1] += i[r - 1][0] = n;
            if (c) {
                n -= l / c;
            }
        }
        i[r - 1][1] += i[r - 1][0] = n;
        none(e, t);
    }
}
const hP = (e)=>`radius` in e && `startAngle` in e && `endAngle` in e;
const gP = (e, t)=>{
    if (!e || typeof e === `function` || typeof e === `boolean`) {
        return null;
    }
    var n = e;
    if (_.isValidElement(e)) {
        n = e.props;
    }
    if (typeof n !== `object` && typeof n !== `function`) {
        return null;
    }
    var r = {};
    Object.keys(n).forEach((e)=>{
        if (sM(e) && typeof n[e] === `function`) {
            r[e] = t || ((t)=>n[e](n, t));
        }
    });
    return r;
};
const _P = (e, t, n)=>(r)=>{
        e(t, n, r);
        return null;
    };
const vP = (e, t, n)=>{
    if (e === null || typeof e !== `object` && typeof e !== `function`) {
        return null;
    }
    var r = null;
    Object.keys(e).forEach((i)=>{
        var a = e[i];
        if (sM(i) && typeof a === `function`) {
            r ||= {};
            r[i] = _P(a, t, n);
        }
    });
    return r;
};
function wP(e, t) {
    const n = {
        ...e
    };
    const r = t;
    return Object.keys(t).reduce((acc, key)=>{
        if (acc[key] === undefined && r[key] !== undefined) {
            acc[key] = r[key];
        }
        return acc;
    }, n);
}
function TP(e, t) {
    let map = new Map;
    for(let r = 0; r < e.length; r++){
        let i = e[r];
        let a = t(i, r, e);
        if (!map.has(a)) {
            map.set(a, i);
        }
    }
    return Array.from(map.values());
}
function EP(e, t) {
    return function(...n) {
        return e.apply(this, n.slice(0, t));
    };
}
function DP(e) {
    return e;
}
function OP(e) {
    return Number.isSafeInteger(e) && e >= 0;
}
function kP(e) {
    return e != null && typeof e !== `function` && OP(e.length);
}
function AP(e) {
    return function(t) {
        return wM(t, e);
    };
}
function jP(e) {
    return e == null || typeof e !== `object` && typeof e !== `function`;
}
function MP(e) {
    if (e == null) {
        if (e === undefined) {
            return `[object Undefined]`;
        }
        return `[object Null]`;
    }
    return Object.prototype.toString.call(e);
}
const NP = `[object RegExp]`;
const PP = `[object String]`;
const FP = `[object Number]`;
const IP = `[object Boolean]`;
const LP = `[object Arguments]`;
const RP = `[object Symbol]`;
const zP = `[object Date]`;
const BP = `[object Map]`;
const VP = `[object Set]`;
const HP = `[object Array]`;
const UP = `[object Function]`;
const WP = `[object ArrayBuffer]`;
const GP = `[object Object]`;
const KP = `[object Error]`;
const qP = `[object DataView]`;
const JP = `[object Uint8Array]`;
const YP = `[object Uint8ClampedArray]`;
const XP = `[object Uint16Array]`;
const ZP = `[object Uint32Array]`;
const QP = `[object BigUint64Array]`;
const $P = `[object Int8Array]`;
const eF = `[object Int16Array]`;
const tF = `[object Int32Array]`;
const nF = `[object BigInt64Array]`;
const rF = `[object Float32Array]`;
const iF = `[object Float64Array]`;
function aF(e, t) {
    return e === t || Number.isNaN(e) && Number.isNaN(t);
}
function oF(e) {
    return e !== null && (typeof e === `object` || typeof e === `function`);
}
function sF(e, t, n) {
    if (typeof n === `function`) {
        return cF(e, t, function e(t, r, i, a, o, s) {
            let c = n(t, r, i, a, o, s);
            if (c === undefined) {
                return cF(t, r, e, s, false);
            }
            return !!c;
        }, new Map, true);
    }
    return sF(e, t, ()=>undefined);
}
function cF(e, t, n, r, i = false) {
    if (t === e) {
        return true;
    }
    switch(typeof t){
        case `object`:
            return lF(e, t, n, r, i);
        case `function`:
            if (Object.keys(t).length > 0) {
                return cF(e, Object.assign({}, t), n, r, i);
            }
            return aF(e, t);
        default:
            if (oF(e) && i) {
                return typeof t !== `string` || t === ``;
            }
            return aF(e, t);
    }
}
function lF(e, t, n, r, i = false) {
    if (t == null) {
        return true;
    }
    if (Array.isArray(t)) {
        return dF(e, t, n, r);
    }
    if (t instanceof Map) {
        return uF(e, t, n, r);
    }
    if (t instanceof Set) {
        return fF(e, t, n, r);
    }
    let a = Object.keys(t);
    if (e == null) {
        return i && a.length === 0;
    }
    if (i) {
        if (jP(e)) {
            e = Object(e);
        }
    } else {
        if (MP(t) === `[object Error]`) {
            return MP(e) === `[object Error]` && e.name === t.name && e.message === t.message;
        }
        let n = MP(e);
        if (n !== `[object Object]` && n !== `[object Arguments]`) {
            return false;
        }
    }
    if (a.length === 0) {
        return true;
    }
    if (r?.has(t)) {
        return r.get(t) === e;
    }
    r?.set(t, e);
    try {
        for (const o of a){
            if (!(o in e) || t[o] === undefined && e[o] !== undefined || t[o] === null && e[o] !== null || !n(e[o], t[o], o, e, t, r)) {
                return false;
            }
        }
        return true;
    } finally{
        r?.delete(t);
    }
}
function uF(e, t, n, r) {
    if (t.size === 0) {
        return true;
    }
    if (!(e instanceof Map)) {
        return false;
    }
    for (let [i, a] of t.entries()){
        if (n(e.get(i), a, i, e, t, r) === false) {
            return false;
        }
    }
    return true;
}
function dF(e, t, n, r) {
    if (t.length === 0) {
        return true;
    }
    if (!Array.isArray(e)) {
        return false;
    }
    let set = new Set;
    for(let a = 0; a < t.length; a++){
        let o = t[a];
        let s = false;
        for(let c = 0; c < e.length; c++){
            if (set.has(c)) {
                continue;
            }
            let l = e[c];
            let u = false;
            if (n(l, o, a, e, t, r)) {
                u = true;
            }
            if (u) {
                set.add(c);
                s = true;
                break;
            }
        }
        if (!s) {
            return false;
        }
    }
    return true;
}
function fF(e, t, n, r) {
    return t.size === 0 || e instanceof Set && dF([
        ...e
    ], [
        ...t
    ], n, r);
}
function pF(e, t) {
    return sF(e, t, ()=>undefined);
}
function mF(e) {
    return Object.getOwnPropertySymbols(e).filter((t)=>Object.prototype.propertyIsEnumerable.call(e, t));
}
const hF = typeof globalThis === `object` && globalThis || typeof window === `object` && window || typeof self === `object` && self || typeof global === `object` && global || function() {
    return this;
}();
function gF(e) {
    return hF.Buffer !== undefined && hF.Buffer.isBuffer(e);
}
function _F(e) {
    return gF(e);
}
function vF(e) {
    return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function yF(e) {
    return vF(e);
}
function bF(e, t) {
    return xF(e, undefined, e, new Map, t);
}
function xF(e, t, n, r, i) {
    if (i != null) {
        let a = i(e, t, n, r);
        if (a !== undefined) {
            return a;
        }
    }
    if (jP(e)) {
        return e;
    }
    if (r.has(e)) {
        return r.get(e);
    }
    if (Array.isArray(e)) {
        let t = Array(e.length);
        r.set(e, t);
        for(let a = 0; a < e.length; a++){
            t[a] = xF(e[a], a, n, r, i);
        }
        if (vM(e, `index`)) {
            t.index = e.index;
        }
        if (vM(e, `input`)) {
            t.input = e.input;
        }
        return t;
    }
    if (e instanceof Date) {
        return new Date(e.getTime());
    }
    if (e instanceof RegExp) {
        let t = new RegExp(e.source, e.flags);
        t.lastIndex = e.lastIndex;
        return t;
    }
    if (e instanceof Map) {
        let t = new Map;
        r.set(e, t);
        e.forEach((e, a)=>{
            t.set(a, xF(e, a, n, r, i));
        });
        return t;
    }
    if (e instanceof Set) {
        let t = new Set;
        r.set(e, t);
        e.forEach((e)=>{
            t.add(xF(e, undefined, n, r, i));
        });
        return t;
    }
    if (_F(e)) {
        return e.subarray();
    }
    if (yF(e)) {
        let t = new (Object.getPrototypeOf(e)).constructor(e.length);
        r.set(e, t);
        for(let a = 0; a < e.length; a++){
            t[a] = xF(e[a], a, n, r, i);
        }
        return t;
    }
    if (e instanceof ArrayBuffer || typeof SharedArrayBuffer !== "undefined" && e instanceof SharedArrayBuffer) {
        return e.slice(0);
    }
    if (e instanceof DataView) {
        let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
        r.set(e, t);
        SF(t, e, n, r, i);
        return t;
    }
    if (typeof File !== "undefined" && e instanceof File) {
        let t = new File([
            e
        ], e.name, {
            type: e.type
        });
        r.set(e, t);
        SF(t, e, n, r, i);
        return t;
    }
    if (typeof Blob !== "undefined" && e instanceof Blob) {
        let t = new Blob([
            e
        ], {
            type: e.type
        });
        r.set(e, t);
        SF(t, e, n, r, i);
        return t;
    }
    let a = MP(e);
    if (a === `[object Error]`) {
        if (e === n) {
            return {};
        }
        return e;
    }
    switch(a){
        case FP:
        case PP:
        case IP:
            {
                let t = new e.constructor(e.valueOf());
                r.set(e, t);
                SF(t, e, n, r, i);
                return t;
            }
        case LP:
            {
                let t = {};
                r.set(e, t);
                SF(t, e, n, r, i);
                t.length = e.length;
                t[Symbol.iterator] = e[Symbol.iterator];
                return t;
            }
    }
    if (typeof e === `object` && CF(a)) {
        let t = a === `[object Object]` && typeof e.constructor !== `function` ? {} : Object.create(Object.getPrototypeOf(e));
        r.set(e, t);
        SF(t, e, n, r, i);
        return t;
    }
    return e;
}
function SF(e, t, n, r, i) {
    let a = [
        ...Object.keys(t),
        ...mF(t)
    ];
    for (const s of a){
        let c = Object.getOwnPropertyDescriptor(e, s);
        if (c == null || c.writable) {
            e[s] = xF(t[s], s, n, r, i);
        }
    }
}
function CF(e) {
    switch(e){
        case LP:
        case HP:
        case WP:
        case qP:
        case IP:
        case zP:
        case rF:
        case iF:
        case $P:
        case eF:
        case tF:
        case BP:
        case FP:
        case GP:
        case NP:
        case VP:
        case PP:
        case RP:
        case JP:
        case YP:
        case XP:
        case ZP:
            return true;
        default:
            return false;
    }
}
function wF(e) {
    return bF(e);
}
function TF(e) {
    e = wF(e);
    return (t)=>pF(t, e);
}
const EF = /^(?:0|[1-9]\d*)$/;
function DF(e, t = 2 ** 53 - 1) {
    switch(typeof e){
        case `number`:
            return Number.isInteger(e) && e >= 0 && e < t;
        case `symbol`:
            return false;
        case `string`:
            return EF.test(e);
    }
}
function OF(e) {
    return typeof e === `object` && !!e && MP(e) === `[object Arguments]`;
}
function kF(e, t) {
    let n;
    n = Array.isArray(t) ? t : typeof t === `string` && yM(t) && !(t in Object(e)) ? CM(t) : [
        t
    ];
    if (n.length === 0) {
        return false;
    }
    let r = e;
    for(let e = 0; e < n.length; e++){
        let t = bM(n[e]);
        if ((r == null || !vM(r, t)) && !((Array.isArray(r) || OF(r)) && DF(t) && Number(t) < r.length)) {
            return false;
        }
        r = r[t];
    }
    return true;
}
function AF(e, t) {
    switch(typeof e){
        case `object`:
            if (Object.is(e?.valueOf(), -0)) {
                e = `-0`;
            }
            break;
        case `number`:
            e = bM(e);
    }
    t = wF(t);
    return function(n) {
        let r = wM(n, e);
        if (r === undefined) {
            return kF(n, e);
        }
        if (t === undefined) {
            return r === undefined;
        }
        return pF(r, t);
    };
}
function jF(e) {
    if (e == null) {
        return DP;
    }
    switch(typeof e){
        case `function`:
            return e;
        case `object`:
            if (Array.isArray(e) && e.length === 2) {
                return AF(e[0], e[1]);
            }
            return TF(e);
        default:
            return AP(e);
    }
}
function MF(e) {
    if (e === 0) {
        return 0;
    }
    return e;
}
function NF(e, t = DP) {
    if (kP(e)) {
        return TP(Array.from(e), EP(jF(t), 1)).map(MF);
    }
    return [];
}
function PF(e, payloadUniqBy, n) {
    if (payloadUniqBy === true) {
        return NF(e, n);
    }
    if (typeof payloadUniqBy === `function`) {
        return NF(e, payloadUniqBy);
    }
    return e;
}
const FF = o((e)=>{
    var t = d();
    var n = _i();
    function r(e, t) {
        return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
    }
    var i = typeof Object.is === `function` ? Object.is : r;
    var n_useSyncExternalStore = n.useSyncExternalStore;
    var t_useRef = t.useRef;
    var t_useEffect = t.useEffect;
    var t_useMemo = t.useMemo;
    var t_useDebugValue = t.useDebugValue;
    e.useSyncExternalStoreWithSelector = function(e, t, n, r, u) {
        let d = t_useRef(null);
        if (d.current === null) {
            var f = {
                hasValue: false,
                value: null
            };
            d.current = f;
        } else {
            f = d.current;
        }
        d = t_useMemo(function() {
            function e(e) {
                if (!a) {
                    a = true;
                    o = e;
                    e = r(e);
                    if (u !== undefined && f.hasValue) {
                        var t = f.value;
                        if (u(t, e)) {
                            return s = t;
                        }
                    }
                    return s = e;
                }
                t = s;
                if (i(o, e)) {
                    return t;
                }
                const n = r(e);
                if (u !== undefined && u(t, n)) {
                    o = e;
                    return t;
                }
                o = e;
                return s = n;
            }
            var a = false;
            var o;
            var s;
            const c = n === undefined ? null : n;
            return [
                function() {
                    return e(t());
                },
                c === null ? undefined : function() {
                    return e(c());
                }
            ];
        }, [
            t,
            n,
            r,
            u
        ]);
        const p = n_useSyncExternalStore(e, d[0], d[1]);
        t_useEffect(function() {
            f.hasValue = true;
            f.value = p;
        }, [
            p
        ]);
        t_useDebugValue(p);
        return p;
    };
});
const IF = o((e, t)=>{
    t.exports = FF();
});
const LFContext = _.createContext(null);
const RF = IF();
const zF = (e)=>e;
const useBF = ()=>{
    var e = _.useContext(LFContext);
    if (e) {
        return e.store.dispatch;
    }
    return zF;
};
const VF = ()=>{};
const HF = ()=>VF;
const UF = (e, t)=>e === t;
function useWF(e) {
    const t = _.useContext(LFContext);
    const n = _.useMemo(()=>{
        if (t) {
            return (t)=>{
                if (t != null) {
                    return e(t);
                }
            };
        }
        return VF;
    }, [
        t,
        e
    ]);
    return RF.useSyncExternalStoreWithSelector(t ? t.subscription.addNestedSub : HF, t ? t.store.getState : VF, t ? t.store.getState : VF, n, UF);
}
function GF(resultFunc, t = `expected a function, instead received ${typeof resultFunc}`) {
    if (typeof resultFunc !== `function`) {
        throw TypeError(t);
    }
}
function KF(e, t = `expected all items to be functions, instead received the following types: `) {
    if (!e.every((e)=>typeof e === `function`)) {
        let n = e.map((e)=>{
            if (typeof e === `function`) {
                return `function ${e.name || `unnamed`}()`;
            }
            return typeof e;
        }).join(`, `);
        throw TypeError(`${t}[${n}]`);
    }
}
const qF = (e)=>{
    if (Array.isArray(e)) {
        return e;
    }
    return [
        e
    ];
};
function JF(e) {
    let t = Array.isArray(e[0]) ? e[0] : e;
    KF(t, `createSelector expects all input-selectors to be functions, but received the following types: `);
    return t;
}
function YF(e, t) {
    let n = [];
    let { length } = e;
    for(let i = 0; i < length; i++){
        n.push(e[i].apply(null, t));
    }
    return n;
}
class XF {
    constructor(e){
        this.value = e;
    }
    deref() {
        return this.value;
    }
}
const ZF = typeof WeakRef === "undefined" ? XF : WeakRef;
const QF = 0;
const $F = 1;
function eI() {
    return {
        s: QF,
        v: undefined,
        o: null,
        p: null
    };
}
function tI(e) {
    if (e instanceof ZF) {
        return e.deref();
    }
    return e;
}
function nI(e, t = {}) {
    let n = eI();
    let { resultEqualityCheck } = t;
    let i;
    let a = 0;
    function o() {
        let t = n;
        let { length } = arguments;
        for(let e = 0, n = length; e < n; e++){
            let n = arguments[e];
            if (typeof n === `function` || typeof n === `object` && n) {
                let e = t.o;
                if (e === null) {
                    t.o = e = new WeakMap;
                }
                let r = e.get(n);
                if (r === undefined) {
                    t = eI();
                    e.set(n, t);
                } else {
                    t = r;
                }
            } else {
                let e = t.p;
                if (e === null) {
                    t.p = e = new Map;
                }
                let r = e.get(n);
                if (r === undefined) {
                    t = eI();
                    e.set(n, t);
                } else {
                    t = r;
                }
            }
        }
        let s = t;
        let c;
        if (t.s === $F) {
            c = t.v;
        } else {
            c = e.apply(null, arguments);
            a++;
            if (resultEqualityCheck) {
                let e = tI(i);
                if (e != null && resultEqualityCheck(e, c)) {
                    c = e;
                    if (a !== 0) {
                        a--;
                    }
                }
                i = typeof c === `object` && c || typeof c === `function` ? new ZF(c) : c;
            }
        }
        s.s = $F;
        s.v = c;
        return c;
    }
    o.clearCache = ()=>{
        n = eI();
        o.resetResultsCount();
    };
    o.resultsCount = ()=>a;
    o.resetResultsCount = ()=>{
        a = 0;
    };
    return o;
}
function rI(memoize, ...memoizeOptions) {
    let n = typeof memoize === `function` ? {
        memoize,
        memoizeOptions
    } : memoize;
    let r = (...e)=>{
        let t = 0;
        let r = 0;
        let i;
        let a = {};
        let resultFunc = e.pop();
        if (typeof resultFunc === `object`) {
            a = resultFunc;
            resultFunc = e.pop();
        }
        GF(resultFunc, `createSelector expects an output function after the inputs, but received: [${typeof resultFunc}]`);
        let { memoize, memoizeOptions = [], argsMemoize = nI, argsMemoizeOptions = [] } = {
            ...n,
            ...a
        };
        let d = qF(memoizeOptions);
        let f = qF(argsMemoizeOptions);
        let p = JF(e);
        let memoizedResultFunc = memoize(function() {
            t++;
            return resultFunc.apply(null, arguments);
        }, ...d);
        let h = argsMemoize(function() {
            r++;
            let e = YF(p, arguments);
            i = memoizedResultFunc.apply(null, e);
            return i;
        }, ...f);
        return Object.assign(h, {
            resultFunc,
            memoizedResultFunc,
            dependencies: p,
            dependencyRecomputations: ()=>r,
            resetDependencyRecomputations: ()=>{
                r = 0;
            },
            lastResult: ()=>i,
            recomputations: ()=>t,
            resetRecomputations: ()=>{
                t = 0;
            },
            memoize,
            argsMemoize
        });
    };
    Object.assign(r, {
        withTypes: ()=>r
    });
    return r;
}
const $ = rI(nI);
function iI(e, t = 1) {
    let n = [];
    let r = Math.floor(t);
    let i = (e, t)=>{
        for (const o of e){
            if (Array.isArray(o) && t < r) {
                i(o, t + 1);
            } else {
                n.push(o);
            }
        }
    };
    i(e, 0);
    return n;
}
function aI(e, t, n) {
    if (oF(n) && (typeof t === `number` && kP(n) && DF(t) && t < n.length || typeof t === `string` && t in n)) {
        return aF(n[t], e);
    }
    return false;
}
function oI(e) {
    let t = Object.keys(e);
    let n = Array(t.length);
    for(let r = 0; r < t.length; r++){
        n[r] = e[t[r]];
    }
    return n;
}
function sI(e) {
    if (typeof e === `symbol`) {
        return 1;
    }
    if (e === null) {
        return 2;
    }
    if (e === undefined) {
        return 3;
    }
    if (e === e) {
        return 0;
    }
    return 4;
}
const cI = (e, t, n)=>{
    if (e !== t) {
        let r = sI(e);
        let i = sI(t);
        if (r === i && r === 0) {
            if (e < t) {
                if (n === `desc`) {
                    return 1;
                }
                return -1;
            }
            if (e > t) {
                if (n === `desc`) {
                    return -1;
                }
                return 1;
            }
        }
        if (n === `desc`) {
            return i - r;
        }
        return r - i;
    }
    return 0;
};
const lI = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/;
const uI = /^\w*$/;
function dI(e, t) {
    if (Array.isArray(e)) {
        return false;
    }
    if (typeof e === `number` || typeof e === `boolean` || e == null || xM(e)) {
        return true;
    }
    return typeof e === `string` && (uI.test(e) || !lI.test(e)) || t != null && vM(t, e);
}
function fI(e, t, n, r) {
    if (e == null) {
        return [];
    }
    n = r ? undefined : n;
    if (!Array.isArray(e)) {
        e = kP(e) ? Array.from(e) : oI(e);
    }
    if (!Array.isArray(t)) {
        t = t == null ? [
            null
        ] : [
            t
        ];
    }
    if (t.length === 0) {
        t = [
            null
        ];
    }
    if (!Array.isArray(n)) {
        n = n == null ? [] : [
            n
        ];
    }
    n = n.map((e)=>String(e));
    let i = (e, t)=>{
        let n = e;
        let r = 0;
        for(; r < t.length && n != null; ++r){
            n = n[t[r]];
        }
        if (r > 0 && r === t.length) {
            return n;
        }
    };
    let a = (e, original)=>{
        if (e == null) {
            return original;
        }
        if (original != null) {
            if (typeof e === `object` && `key` in e) {
                if (vM(original, e.key)) {
                    return original[e.key];
                }
                return i(original, e.path);
            }
            if (typeof e === `function`) {
                return e(original);
            }
            if (Array.isArray(e)) {
                return i(original, e);
            }
            return original[e];
        }
    };
    let o = t.map((e)=>{
        if (Array.isArray(e) && e.length === 1) {
            e = e[0];
        }
        if (e == null || typeof e === `function` || Array.isArray(e) || dI(e)) {
            return e;
        }
        return {
            key: e,
            path: CM(e)
        };
    });
    return e.map((original)=>({
            original,
            criteria: o.map((t)=>a(t, original))
        })).slice().sort((e, t)=>{
        for(let r = 0; r < o.length; r++){
            let i = cI(e.criteria[r], t.criteria[r], n[r]);
            if (i !== 0) {
                return i;
            }
        }
        return 0;
    }).map((e)=>e.original);
}
function pI(e, ...t) {
    let t_length = t.length;
    if (t_length > 1 && aI(e, t[0], t[1])) {
        t = [];
    } else if (t_length > 2 && aI(t[0], t[1], t[2])) {
        t = [
            t[0]
        ];
    }
    return fI(e, iI(t), [
        `asc`
    ]);
}
const mI = (e)=>e.legend.settings;
const hI = (e)=>e.legend.size;
$([
    (e)=>e.legend.payload,
    mI
], (e, t)=>{
    var t_itemSorter = t.itemSorter;
    var r = e.flat(1);
    if (t_itemSorter) {
        return pI(r, t_itemSorter);
    }
    return r;
});
const SI = 1;
function CI(e, t) {
    return Math.abs(e.height - t.height) > SI || Math.abs(e.left - t.left) > SI || Math.abs(e.top - t.top) > SI || Math.abs(e.width - t.width) > SI;
}
function wI(e) {
    const t = e.getBoundingClientRect();
    return {
        height: t.height,
        left: t.left,
        top: t.top,
        width: t.width
    };
}
function useTI(e = []) {
    const [n, setN] = _.useState({
        height: 0,
        left: 0,
        top: 0,
        width: 0
    });
    const iRef = _.useRef(null);
    const aRef = _.useRef(n);
    aRef.current = n;
    const o = _.useCallback((e)=>{
        if (iRef.current != null) {
            iRef.current.disconnect();
            iRef.current = null;
        }
        if (e != null) {
            var t = wI(e);
            if (CI(t, aRef.current)) {
                setN(t);
            }
            if (typeof ResizeObserver !== "undefined") {
                var n = new ResizeObserver(()=>{
                    var t = wI(e);
                    if (CI(t, aRef.current)) {
                        setN(t);
                    }
                });
                n.observe(e);
                iRef.current = n;
            }
        }
    }, [
        ...e
    ]);
    _.useEffect(()=>()=>{
            iRef.current?.disconnect();
        }, []);
    return [
        n,
        o
    ];
}
function EI(e) {
    return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
const DI = typeof Symbol === `function` && Symbol.observable || `@@observable`;
const OI = ()=>Math.random().toString(36).substring(7).split(``).join(`.`);
const kI = {
    INIT: `@@redux/INIT${OI()}`,
    REPLACE: `@@redux/REPLACE${OI()}`,
    PROBE_UNKNOWN_ACTION: ()=>`@@redux/PROBE_UNKNOWN_ACTION${OI()}`
};
function AI(e) {
    if (typeof e !== `object` || !e) {
        return false;
    }
    let t = e;
    while(Object.getPrototypeOf(t) !== null){
        t = Object.getPrototypeOf(t);
    }
    return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function jI(e, t, n, ...args) {
    if (typeof e !== `function`) {
        throw Error(EI(2));
    }
    if (typeof t === `function` && typeof n === `function` || typeof n === `function` && typeof args[0] === `function`) {
        throw Error(EI(0));
    }
    if (typeof t === `function` && n === undefined) {
        n = t;
        t = undefined;
    }
    if (n !== undefined) {
        if (typeof n !== `function`) {
            throw Error(EI(1));
        }
        return n(jI)(e, t);
    }
    let r = e;
    let i = t;
    let a = new Map;
    let o = a;
    let s = 0;
    let c = false;
    function l() {
        if (o === a) {
            o = new Map;
            a.forEach((e, t)=>{
                o.set(t, e);
            });
        }
    }
    function getState() {
        if (c) {
            throw Error(EI(3));
        }
        return i;
    }
    function subscribe(e) {
        if (typeof e !== `function`) {
            throw Error(EI(4));
        }
        if (c) {
            throw Error(EI(5));
        }
        let t = true;
        l();
        let n = s++;
        o.set(n, e);
        return function() {
            if (t) {
                if (c) {
                    throw Error(EI(6));
                }
                t = false;
                l();
                o.delete(n);
                a = null;
            }
        };
    }
    function f(e) {
        if (!AI(e)) {
            throw Error(EI(7));
        }
        if (e.type === undefined) {
            throw Error(EI(8));
        }
        if (typeof e.type !== `string`) {
            throw Error(EI(17));
        }
        if (c) {
            throw Error(EI(9));
        }
        try {
            c = true;
            i = r(i, e);
        } finally{
            c = false;
        }
        (a = o).forEach((e)=>{
            e();
        });
        return e;
    }
    function replaceReducer(e) {
        if (typeof e !== `function`) {
            throw Error(EI(10));
        }
        r = e;
        f({
            type: kI.REPLACE
        });
    }
    function m() {
        let e = subscribe;
        return {
            subscribe (t) {
                if (typeof t !== `object` || !t) {
                    throw Error(EI(11));
                }
                function n() {
                    let e = t;
                    if (e.next) {
                        e.next(getState());
                    }
                }
                n();
                return {
                    unsubscribe: e(n)
                };
            },
            [DI] () {
                return this;
            }
        };
    }
    f({
        type: kI.INIT
    });
    return {
        dispatch: f,
        subscribe,
        getState,
        replaceReducer,
        [DI]: m
    };
}
function MI(e) {
    Object.keys(e).forEach((t)=>{
        let n = e[t];
        if (n(undefined, {
            type: kI.INIT
        }) === undefined) {
            throw Error(EI(12));
        }
        if (n(undefined, {
            type: kI.PROBE_UNKNOWN_ACTION()
        }) === undefined) {
            throw Error(EI(13));
        }
    });
}
function NI(e) {
    let t = Object.keys(e);
    let n = {};
    for (const i of t){
        if (typeof e[i] === `function`) {
            n[i] = e[i];
        }
    }
    let r = Object.keys(n);
    let i;
    try {
        MI(n);
    } catch (error) {
        i = error;
    }
    return function(e = {}, t) {
        if (i) {
            throw i;
        }
        let a = false;
        let o = {};
        for (const s of r){
            let c = n[s];
            let l = e[s];
            let u = c(l, t);
            if (u === undefined) {
                t && t.type;
                throw Error(EI(14));
            }
            o[s] = u;
            a ||= u !== l;
        }
        a ||= r.length !== Object.keys(e).length;
        if (a) {
            return o;
        }
        return e;
    };
}
function PI(...e) {
    if (e.length === 0) {
        return (e)=>e;
    }
    if (e.length === 1) {
        return e[0];
    }
    return e.reduce((acc, item)=>(...n)=>acc(item(...n)));
}
function FI(...e) {
    return (t)=>(n, r)=>{
            let i = t(n, r);
            let a = ()=>{
                throw Error(EI(15));
            };
            let o = {
                getState: i.getState,
                dispatch: (e, ...t)=>a(e, ...t)
            };
            a = PI(...e.map((e)=>e(o)))(i.dispatch);
            return {
                ...i,
                dispatch: a
            };
        };
}
function II(e) {
    return AI(e) && `type` in e && typeof e.type === `string`;
}
const LI = Symbol.for(`immer-nothing`);
const RI = Symbol.for(`immer-draftable`);
const zI = Symbol.for(`immer-state`);
function BI(e, ...t) {
    throw Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`);
}
const UI = `constructor`;
const WI = `prototype`;
const GI = `configurable`;
const KI = `enumerable`;
const qI = `writable`;
const JI = `value`;
const YI = (e)=>!!e && !!e[zI];
function XI(e) {
    if (e) {
        return $I(e) || Array_isArray(e) || !!e[RI] || !!e[UI]?.[RI] || sL(e) || cL(e);
    }
    return false;
}
const ZI = Object[WI][UI].toString();
const weakMap_22 = new WeakMap;
function $I(e) {
    if (!e || !lL(e)) {
        return false;
    }
    let t = Object.getPrototypeOf(e);
    if (t === null || t === Object[WI]) {
        return true;
    }
    let n = Object.hasOwnProperty.call(t, UI) && t[UI];
    if (n === Object) {
        return true;
    }
    if (!uL(n)) {
        return false;
    }
    let r = weakMap_22.get(n);
    if (r === undefined) {
        r = Function.toString.call(n);
        weakMap_22.set(n, r);
    }
    return r === ZI;
}
function eL(e, t, n = true) {
    if (tL(e) === 0) {
        (n ? Reflect.ownKeys(e) : Object.keys(e)).forEach((n)=>{
            t(n, e[n], e);
        });
    } else {
        e.forEach((n, r)=>t(r, n, e));
    }
}
function tL(e) {
    let t = e[zI];
    if (t) {
        return t.type_;
    }
    if (Array_isArray(e)) {
        return 1;
    }
    if (sL(e)) {
        return 2;
    }
    if (cL(e)) {
        return 3;
    }
    return 0;
}
const nL = (e, t, n = tL(e))=>{
    if (n === 2) {
        return e.has(t);
    }
    return Object[WI].hasOwnProperty.call(e, t);
};
const rL = (e, t, n = tL(e))=>{
    if (n === 2) {
        return e.get(t);
    }
    return e[t];
};
const iL = (e, t, n, r = tL(e))=>{
    switch(r){
        case 2:
            e.set(t, n);
            break;
        case 3:
            e.add(n);
            break;
        default:
            e[t] = n;
    }
};
function aL(e, t) {
    if (e === t) {
        return e !== 0 || 1 / e == 1 / t;
    }
    return e !== e && t !== t;
}
var Array_isArray = Array.isArray;
var sL = (e)=>e instanceof Map;
var cL = (e)=>e instanceof Set;
var lL = (e)=>typeof e === `object`;
var uL = (e)=>typeof e === `function`;
const dL = (e)=>typeof e === `boolean`;
function fL(e) {
    let t = +e;
    return Number.isInteger(t) && String(t) === e;
}
const pL = (e)=>e.copy_ || e.base_;
const mL = (e)=>{
    if (e.modified_) {
        return e.copy_;
    }
    return e.base_;
};
function hL(e, t) {
    if (sL(e)) {
        return new Map(e);
    }
    if (cL(e)) {
        return new Set(e);
    }
    if (Array_isArray(e)) {
        return Array[WI].slice.call(e);
    }
    let n = $I(e);
    if (t === true || t === `class_only` && !n) {
        let t = Object.getOwnPropertyDescriptors(e);
        delete t[zI];
        let n = Reflect.ownKeys(t);
        for (const i of n){
            let a = t[i];
            if (a[qI] === false) {
                a[qI] = true;
                a[GI] = true;
            }
            if (a.get || a.set) {
                t[i] = {
                    [GI]: true,
                    [qI]: true,
                    [KI]: a[KI],
                    [JI]: e[i]
                };
            }
        }
        return Object.create(Object.getPrototypeOf(e), t);
    }
    {
        let t = Object.getPrototypeOf(e);
        if (t !== null && n) {
            return {
                ...e
            };
        }
        let r = Object.create(t);
        return Object.assign(r, e);
    }
}
function gL(e, t = false) {
    if (!(yL(e) || YI(e) || !XI(e))) {
        if (tL(e) > 1) {
            Object.defineProperties(e, {
                set: vL,
                add: vL,
                clear: vL,
                delete: vL
            });
        }
        Object.freeze(e);
        if (t) {
            eL(e, (e, t)=>{
                gL(t, true);
            }, false);
        }
    }
    return e;
}
function _L() {
    BI(2);
}
var vL = {
    [JI]: _L
};
function yL(e) {
    return e === null || !lL(e) || Object.isFrozen(e);
}
const bL = `MapSet`;
const xL = `Patches`;
const SL = `ArrayMethods`;
const CL = {};
function wL(e) {
    let t = CL[e];
    if (!t) {
        BI(0, e);
    }
    return t;
}
const TL = (e)=>!!CL[e];
let EL;
const OL = (parent_, immer_)=>({
        drafts_: [],
        parent_,
        immer_,
        canAutoFreeze_: true,
        unfinalizedDrafts_: 0,
        handledSet_: new Set,
        processedForPatches_: new Set,
        mapSetPlugin_: TL(bL) ? wL(bL) : undefined,
        arrayMethodsPlugin_: TL(SL) ? wL(SL) : undefined
    });
function kL(e, t) {
    if (t) {
        e.patchPlugin_ = wL(xL);
        e.patches_ = [];
        e.inversePatches_ = [];
        e.patchListener_ = t;
    }
}
function AL(e) {
    jL(e);
    e.drafts_.forEach(NL);
    e.drafts_ = null;
}
function jL(e) {
    if (e === EL) {
        EL = e.parent_;
    }
}
const ML = (e)=>EL = OL(EL, e);
function NL(e) {
    let t = e[zI];
    if (t.type_ === 0 || t.type_ === 1) {
        t.revoke_();
    } else {
        t.revoked_ = true;
    }
}
function PL(e, t) {
    t.unfinalizedDrafts_ = t.drafts_.length;
    let n = t.drafts_[0];
    if (e !== undefined && e !== n) {
        if (n[zI].modified_) {
            AL(t);
            BI(4);
        }
        if (XI(e)) {
            e = FL(t, e);
        }
        let { patchPlugin_ } = t;
        if (patchPlugin_) {
            patchPlugin_.generateReplacementPatches_(n[zI].base_, e, t);
        }
    } else {
        e = FL(t, n);
    }
    IL(t, e, true);
    AL(t);
    if (t.patches_) {
        t.patchListener_(t.patches_, t.inversePatches_);
    }
    if (e === LI) {
        return undefined;
    }
    return e;
}
function FL(e, t) {
    if (yL(t)) {
        return t;
    }
    let n = t[zI];
    if (!n) {
        return WL(t, e.handledSet_, e);
    }
    if (!RL(n, e)) {
        return t;
    }
    if (!n.modified_) {
        return n.base_;
    }
    if (!n.finalized_) {
        let { callbacks_ } = n;
        if (callbacks_) {
            while(callbacks_.length > 0){
                callbacks_.pop()(e);
            }
        }
        HL(n, e);
    }
    return n.copy_;
}
function IL(e, t, n = false) {
    if (!e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_) {
        gL(t, n);
    }
}
function LL(e) {
    e.finalized_ = true;
    e.scope_.unfinalizedDrafts_--;
}
var RL = (e, t)=>e.scope_ === t;
const zL = [];
function BL(e, t, n, r) {
    let i = pL(e);
    let e_type_ = e.type_;
    if (r !== undefined && rL(i, r, e_type_) === t) {
        iL(i, r, n, e_type_);
        return;
    }
    if (!e.draftLocations_) {
        let t = e.draftLocations_ = new Map;
        eL(i, (e, n)=>{
            if (YI(n)) {
                let r = t.get(n) || [];
                r.push(e);
                t.set(n, r);
            }
        });
    }
    let o = e.draftLocations_.get(t) ?? zL;
    for (let e of o){
        iL(i, e, n, e_type_);
    }
}
function VL(e, t, n) {
    e.callbacks_.push(function(r) {
        let i = t;
        if (!i || !RL(i, r)) {
            return;
        }
        r.mapSetPlugin_?.fixSetContents(i);
        let a = mL(i);
        BL(e, i.draft_ ?? i, a, n);
        HL(i, r);
    });
}
function HL(e, t) {
    if (e.modified_ && !e.finalized_ && (e.type_ === 3 || e.type_ === 1 && e.allIndicesReassigned_ || (e.assigned_?.size ?? 0) > 0)) {
        let { patchPlugin_ } = t;
        if (patchPlugin_) {
            let r = patchPlugin_.getPath(e);
            if (r) {
                patchPlugin_.generatePatches_(e, r, t);
            }
        }
        LL(e);
    }
}
function UL(e, t, n) {
    let { scope_ } = e;
    if (YI(n)) {
        let i = n[zI];
        if (RL(i, scope_)) {
            i.callbacks_.push(function() {
                $L(e);
                BL(e, n, mL(i), t);
            });
        }
    } else {
        if (XI(n)) {
            e.callbacks_.push(function() {
                let i = pL(e);
                if (e.type_ === 3) {
                    if (i.has(n)) {
                        WL(n, scope_.handledSet_, scope_);
                    }
                } else if (rL(i, t, e.type_) === n && scope_.drafts_.length > 1 && (e.assigned_.get(t) ?? false) === true && e.copy_) {
                    WL(rL(e.copy_, t, e.type_), scope_.handledSet_, scope_);
                }
            });
        }
    }
}
function WL(e, t, n) {
    if (!(!n.immer_.autoFreeze_ && n.unfinalizedDrafts_ < 1 || YI(e) || t.has(e) || !XI(e) || yL(e))) {
        t.add(e);
        eL(e, (r, i)=>{
            if (YI(i)) {
                let t = i[zI];
                if (RL(t, n)) {
                    iL(e, r, mL(t), e.type_);
                    LL(t);
                }
            } else {
                if (XI(i)) {
                    WL(i, t, n);
                }
            }
        });
    }
    return e;
}
function GL(base_, parent_) {
    let n = Array_isArray(base_);
    let r = {
        type_: +!!n,
        scope_: parent_ ? parent_.scope_ : EL,
        modified_: false,
        finalized_: false,
        assigned_: undefined,
        parent_,
        base_,
        draft_: null,
        copy_: null,
        revoke_: null,
        isManual_: false,
        callbacks_: undefined
    };
    let i = r;
    let a = KL;
    if (n) {
        i = [
            r
        ];
        a = qL;
    }
    let { revoke, proxy } = Proxy.revocable(i, a);
    r.draft_ = proxy;
    r.revoke_ = revoke;
    return [
        proxy,
        r
    ];
}
var KL = {
    get (e, t) {
        if (t === zI) {
            return e;
        }
        let arrayMethodsPlugin_ = e.scope_.arrayMethodsPlugin_;
        let r = e.type_ === 1 && typeof t === `string`;
        if (r && arrayMethodsPlugin_?.isArrayOperationMethod(t)) {
            return arrayMethodsPlugin_.createMethodInterceptor(e, t);
        }
        let i = pL(e);
        if (!nL(i, t, e.type_)) {
            return XL(e, i, t);
        }
        let a = i[t];
        if (e.finalized_ || !XI(a) || r && e.operationMethod && arrayMethodsPlugin_?.isMutatingArrayMethod(e.operationMethod) && fL(t)) {
            return a;
        }
        if (a === JL(e.base_, t) || YL(e, t, a)) {
            $L(e);
            let n = e.type_ === 1 ? +t : t;
            let r = tR(e.scope_, a, e, n);
            return e.copy_[n] = r;
        }
        return a;
    },
    has (e, t) {
        return t in pL(e);
    },
    ownKeys (e) {
        return Reflect.ownKeys(pL(e));
    },
    set (e, t, n) {
        let r = ZL(pL(e), t);
        if (r?.set) {
            r.set.call(e.draft_, n);
            return true;
        }
        if (!e.modified_) {
            let r = JL(pL(e), t);
            let i = r?.[zI];
            if (i && i.base_ === n) {
                e.copy_[t] = n;
                e.assigned_.delete(t);
                return true;
            }
            if (aL(n, r) && (n !== undefined || nL(e.base_, t, e.type_))) {
                return true;
            }
            $L(e);
            QL(e);
        }
        if (!(e.copy_[t] === n && (n !== undefined || nL(e.copy_, t, e.type_)) || Number.isNaN(n) && Number.isNaN(e.copy_[t]))) {
            e.copy_[t] = n;
            e.assigned_.set(t, true);
            UL(e, t, n);
        }
        return true;
    },
    deleteProperty (e, t) {
        $L(e);
        if (JL(e.base_, t) !== undefined || t in e.base_) {
            e.assigned_.set(t, false);
            QL(e);
        } else {
            e.assigned_.delete(t);
        }
        if (e.copy_) {
            delete e.copy_[t];
        }
        return true;
    },
    getOwnPropertyDescriptor (e, t) {
        let n = pL(e);
        let r = Reflect.getOwnPropertyDescriptor(n, t);
        return r && {
            [qI]: true,
            [GI]: e.type_ !== 1 || t !== `length`,
            [KI]: r[KI],
            [JI]: n[t]
        };
    },
    defineProperty () {
        BI(11);
    },
    getPrototypeOf (e) {
        return Object.getPrototypeOf(e.base_);
    },
    setPrototypeOf () {
        BI(12);
    }
};
var qL = {};
for(let e in KL){
    let t = KL[e];
    qL[e] = function() {
        let e = arguments;
        e[0] = e[0][0];
        return t.apply(this, e);
    };
}
qL.deleteProperty = function(e, t) {
    return qL.set.call(this, e, t, undefined);
};
qL.set = function(e, t, n) {
    return KL.set.call(this, e[0], t, n, e[0]);
};
function JL(e, t) {
    let n = e[zI];
    return (n ? pL(n) : e)[t];
}
function YL(e, t, n) {
    if (e.type_ !== 1 || !e.allIndicesReassigned_ || !XI(n) || n[zI]) {
        return false;
    }
    return e.baseRefs_.has(n);
}
function XL(e, t, n) {
    let r = ZL(t, n);
    if (r) {
        if (JI in r) {
            return r[JI];
        }
        return r.get?.call(e.draft_);
    }
}
function ZL(e, t) {
    if (!(t in e)) {
        return;
    }
    let n = Object.getPrototypeOf(e);
    while(n){
        let e = Object.getOwnPropertyDescriptor(n, t);
        if (e) {
            return e;
        }
        n = Object.getPrototypeOf(n);
    }
}
function QL(e) {
    if (!e.modified_) {
        e.modified_ = true;
        if (e.parent_) {
            QL(e.parent_);
        }
    }
}
function $L(e) {
    e.copy_ ||= (e.assigned_ = new Map, hL(e.base_, e.scope_.immer_.useStrictShallowCopy_));
}
class eR {
    constructor(e){
        this.autoFreeze_ = true;
        this.useStrictShallowCopy_ = false;
        this.useStrictIteration_ = false;
        this.produce = (e, t, n)=>{
            if (uL(e) && !uL(t)) {
                let n = t;
                t = e;
                let r = this;
                return function(e = n, ...i) {
                    return r.produce(e, (e)=>t.call(this, e, ...i));
                };
            }
            if (!uL(t)) {
                BI(6);
            }
            if (n !== undefined && !uL(n)) {
                BI(7);
            }
            let r;
            if (XI(e)) {
                let i = ML(this);
                let a = tR(i, e, undefined);
                let o = true;
                try {
                    r = t(a);
                    o = false;
                } finally{
                    if (o) {
                        AL(i);
                    } else {
                        jL(i);
                    }
                }
                kL(i, n);
                return PL(r, i);
            }
            if (!e || !lL(e)) {
                r = t(e);
                if (r === undefined) {
                    r = e;
                }
                if (r === LI) {
                    r = undefined;
                }
                if (this.autoFreeze_) {
                    gL(r, true);
                }
                if (n) {
                    let patches_ = [];
                    let inversePatches_ = [];
                    wL(xL).generateReplacementPatches_(e, r, {
                        patches_,
                        inversePatches_
                    });
                    n(patches_, inversePatches_);
                }
                return r;
            }
            BI(1, e);
        };
        this.produceWithPatches = (e, t)=>{
            if (uL(e)) {
                return (t, ...n)=>this.produceWithPatches(t, (t)=>e(t, ...n));
            }
            let n;
            let r;
            return [
                this.produce(e, t, (e, t)=>{
                    n = e;
                    r = t;
                }),
                n,
                r
            ];
        };
        if (dL(e?.autoFreeze)) {
            this.setAutoFreeze(e.autoFreeze);
        }
        if (dL(e?.useStrictShallowCopy)) {
            this.setUseStrictShallowCopy(e.useStrictShallowCopy);
        }
        if (dL(e?.useStrictIteration)) {
            this.setUseStrictIteration(e.useStrictIteration);
        }
    }
    createDraft(e) {
        if (!XI(e)) {
            BI(8);
        }
        if (YI(e)) {
            e = nR(e);
        }
        let t = ML(this);
        let n = tR(t, e, undefined);
        n[zI].isManual_ = true;
        jL(t);
        return n;
    }
    finishDraft(e, t) {
        let n = e && e[zI];
        if (!(n && n.isManual_)) {
            BI(9);
        }
        let { scope_ } = n;
        kL(scope_, t);
        return PL(undefined, scope_);
    }
    setAutoFreeze(e) {
        this.autoFreeze_ = e;
    }
    setUseStrictShallowCopy(e) {
        this.useStrictShallowCopy_ = e;
    }
    setUseStrictIteration(e) {
        this.useStrictIteration_ = e;
    }
    shouldUseStrictIteration() {
        return this.useStrictIteration_;
    }
    applyPatches(e, t) {
        let n;
        for(n = t.length - 1; n >= 0; n--){
            let r = t[n];
            if (r.path.length === 0 && r.op === `replace`) {
                e = r.value;
                break;
            }
        }
        if (n > -1) {
            t = t.slice(n + 1);
        }
        let applyPatches_ = wL(xL).applyPatches_;
        if (YI(e)) {
            return applyPatches_(e, t);
        }
        return this.produce(e, (e)=>applyPatches_(e, t));
    }
}
function tR(e, t, n, r) {
    let [i, a] = sL(t) ? wL(bL).proxyMap_(t, n) : cL(t) ? wL(bL).proxySet_(t, n) : GL(t, n);
    (n?.scope_ ?? EL).drafts_.push(i);
    a.callbacks_ = n?.callbacks_ ?? [];
    a.key_ = r;
    if (n && r !== undefined) {
        VL(n, a, r);
    } else {
        a.callbacks_.push(function(e) {
            e.mapSetPlugin_?.fixSetContents(a);
            let { patchPlugin_ } = e;
            if (a.modified_ && patchPlugin_) {
                patchPlugin_.generatePatches_(a, [], e);
            }
        });
    }
    return i;
}
function nR(e) {
    if (!YI(e)) {
        BI(10, e);
    }
    return rR(e);
}
function rR(e) {
    if (!XI(e) || yL(e)) {
        return e;
    }
    let t = e[zI];
    let n;
    let r = true;
    if (t) {
        if (!t.modified_) {
            return t.base_;
        }
        t.finalized_ = true;
        n = hL(e, t.scope_.immer_.useStrictShallowCopy_);
        r = t.scope_.immer_.shouldUseStrictIteration();
    } else {
        n = hL(e, true);
    }
    let i = n;
    if (cL(n)) {
        n = new Set;
    }
    eL(i, (e, t)=>{
        iL(n, e, rR(t));
    }, r);
    if (t) {
        t.finalized_ = false;
    }
    return n;
}
globalThis.Iterator?.from;
const produce = new eR().produce;
const aR = (e)=>e;
function oR(e) {
    return ({ dispatch, getState })=>(r)=>(i)=>{
                if (typeof i === `function`) {
                    return i(dispatch, getState, e);
                }
                return r(i);
            };
}
const sR = oR();
const cR = oR;
const lR = typeof window !== "undefined" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ : function() {
    if (arguments.length !== 0) {
        if (typeof arguments[0] === `object`) {
            return PI;
        }
        return PI.apply(null, arguments);
    }
};
typeof window !== "undefined" && window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__;
function uR(e, t) {
    function n(...n) {
        if (t) {
            let r = t(...n);
            if (!r) {
                throw Error(yz(0));
            }
            return {
                type: e,
                payload: r.payload,
                ...`meta` in r && {
                    meta: r.meta
                },
                ...`error` in r && {
                    error: r.error
                }
            };
        }
        return {
            type: e,
            payload: n[0]
        };
    }
    n.toString = ()=>`${e}`;
    n.type = e;
    n.match = (t)=>t != null && t.type === e && II(t);
    return n;
}
const dR = class e extends Array {
    constructor(...t){
        super(...t);
        Object.setPrototypeOf(this, e.prototype);
    }
    static get [Symbol.species]() {
        return e;
    }
    concat(...e) {
        return super.concat.apply(this, e);
    }
    prepend(...t) {
        if (t.length === 1 && Array.isArray(t[0])) {
            return new e(...t[0].concat(this));
        }
        return new e(...t.concat(this));
    }
};
function fR(e) {
    if (XI(e)) {
        return produce(e, ()=>{});
    }
    return e;
}
function pR(e, t, n) {
    if (e.has(t)) {
        return e.get(t);
    }
    return e.set(t, n(t)).get(t);
}
function mR(thunk) {
    return typeof thunk === `boolean`;
}
const hR = ()=>function(e) {
        let { thunk = true, immutableCheck = true, serializableCheck = true, actionCreatorCheck = true } = e ?? {};
        let a = new dR;
        if (thunk) {
            if (mR(thunk)) {
                a.push(sR);
            } else {
                a.push(cR(thunk.extraArgument));
            }
        }
        return a;
    };
const gR = `RTK_autoBatch`;
const _R = ()=>(e)=>({
            payload: e,
            meta: {
                [gR]: true
            }
        });
const vR = (e)=>(t)=>{
        setTimeout(t, e);
    };
const yR = (requestAnimationFrame, cancelAnimationFrame, n)=>(r)=>{
        let i = false;
        let a;
        let o;
        let s = ()=>{
            if (!i) {
                i = true;
                cancelAnimationFrame?.(a);
                clearTimeout(o);
                r();
            }
        };
        a = requestAnimationFrame(s);
        o = setTimeout(s, n);
    };
const bR = (e = {
    type: `raf`
})=>(t)=>(...n)=>{
            let r = t(...n);
            let i = true;
            let a = false;
            let o = false;
            let set = new Set;
            let c = e.type === `tick` ? queueMicrotask : e.type === `raf` ? typeof window !== "undefined" && window.requestAnimationFrame ? yR(window.requestAnimationFrame, window.cancelAnimationFrame, 100) : vR(10) : e.type === `callback` ? e.queueNotification : vR(e.timeout);
            let l = ()=>{
                o = false;
                if (a) {
                    a = false;
                    set.forEach((e)=>e());
                }
            };
            return Object.assign({}, r, {
                subscribe (e) {
                    let t = r.subscribe(()=>i && e());
                    set.add(e);
                    return ()=>{
                        t();
                        set.delete(e);
                    };
                },
                dispatch (e) {
                    try {
                        i = !e?.meta?.[gR];
                        a = !i;
                        if (a) {
                            if (!o) {
                                o = true;
                                c(l);
                            }
                        }
                        return r.dispatch(e);
                    } finally{
                        i = true;
                    }
                }
            });
        };
const xR = (e)=>function(t) {
        let { autoBatch = true } = t ?? {};
        let r = new dR(e);
        if (autoBatch) {
            r.push(bR(typeof autoBatch === `object` ? autoBatch : undefined));
        }
        return r;
    };
function SR(e) {
    let t = hR();
    let { reducer = undefined, middleware, devTools = true, duplicateMiddlewareCheck = true, preloadedState = undefined, enhancers = undefined } = e || {};
    let c;
    if (typeof reducer === `function`) {
        c = reducer;
    } else if (AI(reducer)) {
        c = NI(reducer);
    } else {
        throw Error(yz(1));
    }
    let l;
    l = typeof middleware === `function` ? middleware(t) : t();
    let u = PI;
    if (devTools) {
        u = lR({
            trace: false,
            ...typeof devTools === `object` && devTools
        });
    }
    let d = xR(FI(...l));
    let f = typeof enhancers === `function` ? enhancers(d) : d();
    let p = u(...f);
    return jI(c, preloadedState, p);
}
function CR(e) {
    let t = {};
    let n = [];
    let r;
    let i = {
        addCase (e, n) {
            let r = typeof e === `string` ? e : e.type;
            if (!r) {
                throw Error(yz(28));
            }
            if (r in t) {
                throw Error(yz(29));
            }
            t[r] = n;
            return i;
        },
        addAsyncThunk (e, r) {
            if (r.pending) {
                t[e.pending.type] = r.pending;
            }
            if (r.rejected) {
                t[e.rejected.type] = r.rejected;
            }
            if (r.fulfilled) {
                t[e.fulfilled.type] = r.fulfilled;
            }
            if (r.settled) {
                n.push({
                    matcher: e.settled,
                    reducer: r.settled
                });
            }
            return i;
        },
        addMatcher (e, t) {
            n.push({
                matcher: e,
                reducer: t
            });
            return i;
        },
        addDefaultCase (e) {
            r = e;
            return i;
        }
    };
    e(i);
    return [
        t,
        n,
        r
    ];
}
function wR(e) {
    return typeof e === `function`;
}
function TR(initialState, t) {
    let [n, r, i] = CR(t);
    let a;
    if (wR(initialState)) {
        a = ()=>fR(initialState());
    } else {
        let t = fR(initialState);
        a = ()=>t;
    }
    function o(e, t, n) {
        if (YI(e)) {
            let r = t(e, n);
            if (r === undefined) {
                return e;
            }
            return r;
        }
        if (XI(e)) {
            return produce(e, (e)=>t(e, n));
        }
        {
            let r = t(e, n);
            if (r === undefined) {
                if (e === null) {
                    return e;
                }
                throw Error(yz(9));
            }
            return r;
        }
    }
    function s(e = a(), t) {
        let s = n[t.type];
        let c;
        for (let { matcher, reducer } of r){
            if (matcher(t) && reducer) {
                (c ??= []).push(reducer);
            }
        }
        if (!s && !c) {
            if (i) {
                return o(e, i, t);
            }
            return e;
        }
        if (s) {
            e = o(e, s, t);
        }
        if (c) {
            for (let n of c){
                e = o(e, n, t);
            }
        }
        return e;
    }
    s.getInitialState = a;
    return s;
}
const ER = `ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW`;
const DR = (e = 21)=>{
    let t = ``;
    let n = e;
    while(n--){
        t += ER[Math.random() * 64 | 0];
    }
    return t;
};
const OR = Symbol.for(`rtk-slice-createasyncthunk`);
function kR(name, reducerName) {
    return `${name}/${reducerName}`;
}
function AR({ creators } = {}) {
    let t = creators?.asyncThunk?.[OR];
    return function(e) {
        let { name, reducerPath = name } = e;
        if (!name) {
            throw Error(yz(11));
        }
        let i = (typeof e.reducers === `function` ? e.reducers(NR()) : e.reducers) || {};
        let a = Object.keys(i);
        let o = {
            sliceCaseReducersByName: {},
            sliceCaseReducersByType: {},
            actionCreators: {},
            sliceMatchers: []
        };
        let s = {
            addCase (e, t) {
                let n = typeof e === `string` ? e : e.type;
                if (!n) {
                    throw Error(yz(12));
                }
                if (n in o.sliceCaseReducersByType) {
                    throw Error(yz(13));
                }
                o.sliceCaseReducersByType[n] = t;
                return s;
            },
            addMatcher (e, t) {
                o.sliceMatchers.push({
                    matcher: e,
                    reducer: t
                });
                return s;
            },
            exposeAction (e, t) {
                o.actionCreators[e] = t;
                return s;
            },
            exposeCaseReducer (e, t) {
                o.sliceCaseReducersByName[e] = t;
                return s;
            }
        };
        a.forEach((reducerName)=>{
            let a = i[reducerName];
            let o = {
                reducerName,
                type: kR(name, reducerName),
                createNotation: typeof e.reducers === `function`
            };
            if (FR(a)) {
                LR(o, a, s, t);
            } else {
                PR(o, a, s);
            }
        });
        function c() {
            let [t = {}, n = [], r = undefined] = typeof e.extraReducers === `function` ? CR(e.extraReducers) : [
                e.extraReducers
            ];
            let i = {
                ...t,
                ...o.sliceCaseReducersByType
            };
            return TR(e.initialState, (e)=>{
                for(let t in i){
                    e.addCase(t, i[t]);
                }
                for (let t of o.sliceMatchers){
                    e.addMatcher(t.matcher, t.reducer);
                }
                for (let t of n){
                    e.addMatcher(t.matcher, t.reducer);
                }
                if (r) {
                    e.addDefaultCase(r);
                }
            });
        }
        let l = (e)=>e;
        let map = new Map;
        let weakMap = new WeakMap;
        let f;
        function p(e, t) {
            f ||= c();
            return f(e, t);
        }
        function getInitialState() {
            f ||= c();
            return f.getInitialState();
        }
        function h(t, n = false) {
            function selectSlice(e) {
                let i = e[t];
                if (i === undefined && n) {
                    i = pR(weakMap, selectSlice, getInitialState);
                }
                return i;
            }
            function getSelectors(t = l) {
                return pR(pR(map, n, ()=>new WeakMap), t, ()=>{
                    let r = {};
                    for (let [i, a] of Object.entries(e.selectors ?? {})){
                        r[i] = jR(a, t, ()=>pR(weakMap, t, getInitialState), n);
                    }
                    return r;
                });
            }
            return {
                reducerPath: t,
                getSelectors,
                get selectors () {
                    return getSelectors(selectSlice);
                },
                selectSlice
            };
        }
        let g = {
            name,
            reducer: p,
            actions: o.actionCreators,
            caseReducers: o.sliceCaseReducersByName,
            getInitialState,
            ...h(reducerPath),
            injectInto (e, { reducerPath: reducerPath_1, ...rest } = {}) {
                let i = reducerPath_1 ?? reducerPath;
                e.inject({
                    reducerPath: i,
                    reducer: p
                }, rest);
                return {
                    ...g,
                    ...h(i, true)
                };
            }
        };
        return g;
    };
}
function jR(e, t, n, r) {
    function i(i, ...a) {
        let o = t(i);
        if (o === undefined && r) {
            o = n();
        }
        return e(o, ...a);
    }
    i.unwrapped = e;
    return i;
}
const MR = AR();
function NR() {
    function asyncThunk(payloadCreator, t) {
        return {
            _reducerDefinitionType: `asyncThunk`,
            payloadCreator,
            ...t
        };
    }
    asyncThunk.withTypes = ()=>asyncThunk;
    return {
        reducer (e) {
            return Object.assign({
                [e.name] (...t) {
                    return e(...t);
                }
            }[e.name], {
                _reducerDefinitionType: `reducer`
            });
        },
        preparedReducer (prepare, t) {
            return {
                _reducerDefinitionType: `reducerWithPrepare`,
                prepare,
                reducer: t
            };
        },
        asyncThunk
    };
}
function PR({ type, reducerName, createNotation }, r, i) {
    let a;
    let o;
    if (`reducer` in r) {
        if (createNotation && !IR(r)) {
            throw Error(yz(17));
        }
        a = r.reducer;
        o = r.prepare;
    } else {
        a = r;
    }
    i.addCase(type, a).exposeCaseReducer(reducerName, a).exposeAction(reducerName, o ? uR(type, o) : uR(type));
}
function FR(e) {
    return e._reducerDefinitionType === `asyncThunk`;
}
function IR(e) {
    return e._reducerDefinitionType === `reducerWithPrepare`;
}
function LR({ type, reducerName }, n, r, i) {
    if (!i) {
        throw Error(yz(18));
    }
    let { payloadCreator, fulfilled, pending, rejected, settled, options } = n;
    let d = i(type, payloadCreator, options);
    r.exposeAction(reducerName, d);
    if (fulfilled) {
        r.addCase(d.fulfilled, fulfilled);
    }
    if (pending) {
        r.addCase(d.pending, pending);
    }
    if (rejected) {
        r.addCase(d.rejected, rejected);
    }
    if (settled) {
        r.addMatcher(d.settled, settled);
    }
    r.exposeCaseReducer(reducerName, {
        fulfilled: fulfilled || RR,
        pending: pending || RR,
        rejected: rejected || RR,
        settled: settled || RR
    });
}
function RR() {}
const zR = `task`;
const BR = `listener`;
const VR = `completed`;
const HR = `cancelled`;
const UR = `task-${HR}`;
const WR = `task-${VR}`;
const GR = `${BR}-${HR}`;
const KR = `${BR}-${VR}`;
class qR {
    code;
    name = `TaskAbortError`;
    message;
    constructor(e){
        this.code = e;
        this.message = `${zR} ${HR} (reason: ${e})`;
    }
}
const JR = (e, t)=>{
    if (typeof e !== `function`) {
        throw TypeError(yz(32));
    }
};
const YR = ()=>{};
const XR = (e, t = YR)=>{
    e.catch(t);
    return e;
};
const ZR = (e, t)=>{
    e.addEventListener(`abort`, t, {
        once: true
    });
    return ()=>e.removeEventListener(`abort`, t);
};
const QR = (e)=>{
    if (e.aborted) {
        throw new qR(e.reason);
    }
};
function $R(e, t) {
    let n = YR;
    return new Promise((resolve, reject)=>{
        let a = ()=>reject(new qR(e.reason));
        if (e.aborted) {
            a();
        } else {
            n = ZR(e, a);
            t.finally(()=>n()).then(resolve, reject);
        }
    }).finally(()=>{
        n = YR;
    });
}
const ez = async (e, t)=>{
    try {
        await Promise.resolve();
        return {
            status: `ok`,
            value: await e()
        };
    } catch (error) {
        return {
            status: error instanceof qR ? `cancelled` : `rejected`,
            error
        };
    } finally{
        t?.();
    }
};
const tz = (e)=>(t)=>XR($R(e, t).then((t)=>{
            QR(e);
            return t;
        }));
const nz = (signal)=>{
    let t = tz(signal);
    return (e)=>{
        let n;
        return XR(t(new Promise((resolve)=>{
            n = setTimeout(resolve, e);
        })).finally(()=>clearTimeout(n)));
    };
};
const { assign } = Object;
const iz = {};
const az = `listenerMiddleware`;
const oz = (signal, t)=>{
    let n = (t)=>ZR(signal, ()=>t.abort(signal.reason));
    return (r, i)=>{
        JR(r, `taskExecutor`);
        let abortController = new AbortController;
        n(abortController);
        let o = ez(async ()=>{
            QR(signal);
            QR(abortController.signal);
            let t = await r({
                pause: tz(abortController.signal),
                delay: nz(abortController.signal),
                signal: abortController.signal
            });
            QR(abortController.signal);
            return t;
        }, ()=>abortController.abort(WR));
        if (i?.autoJoin) {
            t.push(o.catch(YR));
        }
        return {
            result: tz(signal)(o),
            cancel () {
                abortController.abort(UR);
            }
        };
    };
};
const sz = (startListening, signal)=>{
    let n = async (predicate, r)=>{
        QR(signal);
        let i = ()=>{};
        let a = [
            new Promise((resolve, reject)=>{
                let a = startListening({
                    predicate,
                    effect: (e, n)=>{
                        n.unsubscribe();
                        resolve([
                            e,
                            n.getState(),
                            n.getOriginalState()
                        ]);
                    }
                });
                i = ()=>{
                    a();
                    reject();
                };
            })
        ];
        let o;
        if (r != null) {
            a.push(new Promise((resolve)=>{
                o = setTimeout(resolve, r, null);
            }));
        }
        try {
            let e = await $R(signal, Promise.race(a));
            QR(signal);
            return e;
        } finally{
            clearTimeout(o);
            i();
        }
    };
    return (e, t)=>XR(n(e, t));
};
const cz = ({ type, actionCreator, matcher, predicate, effect })=>{
    if (type) {
        predicate = uR(type).match;
    } else if (actionCreator) {
        type = actionCreator.type;
        predicate = actionCreator.match;
    } else if (matcher) {
        predicate = matcher;
    } else if (!predicate) {
        throw Error(yz(21));
    }
    JR(effect, `options.listener`);
    return {
        predicate,
        type,
        effect
    };
};
var lz = assign((e)=>{
    let { type, predicate, effect } = cz(e);
    return {
        id: DR(),
        effect,
        type,
        predicate,
        pending: new Set,
        unsubscribe: ()=>{
            throw Error(yz(22));
        }
    };
}, {
    withTypes: ()=>lz
});
const uz = (e, t)=>{
    let { type, effect, predicate } = cz(t);
    return Array.from(e.values()).find((e)=>(typeof type === `string` ? e.type === type : e.predicate === predicate) && e.effect === effect);
};
const dz = (e)=>{
    e.pending.forEach((e)=>{
        e.abort(GR);
    });
};
const fz = (e, t)=>()=>{
        for (let e of t.keys()){
            dz(e);
        }
        e.clear();
    };
const pz = (onError, t, n)=>{
    try {
        onError(t, n);
    } catch (error) {
        setTimeout(()=>{
            throw error;
        }, 0);
    }
};
var mz = assign(uR(`${az}/add`), {
    withTypes: ()=>mz
});
const hz = uR(`${az}/removeAll`);
var gz = assign(uR(`${az}/remove`), {
    withTypes: ()=>gz
});
const _z = (...e)=>{
    console.error(`${az}/error`, ...e);
};
const vz = (e = {})=>{
    let map = new Map;
    let map_1 = new Map;
    let r = (e)=>{
        let t = map_1.get(e) ?? 0;
        map_1.set(e, t + 1);
    };
    let i = (e)=>{
        let t = map_1.get(e) ?? 1;
        if (t === 1) {
            map_1.delete(e);
        } else {
            map_1.set(e, t - 1);
        }
    };
    let { extra, onError = _z } = e;
    JR(onError, `onError`);
    let s;
    let c = ()=>{
        if (!s) {
            let e = Array.from(map.values());
            let n = new Set;
            let anyType = false;
            for (let t of e){
                if (typeof t.type === `string`) {
                    n.add(t.type);
                } else {
                    anyType = true;
                }
            }
            s = {
                entries: e,
                types: n,
                anyType
            };
        }
        return s;
    };
    let l = (e)=>{
        if (!map.has(e.id)) {
            map.set(e.id, e);
            s = undefined;
        }
    };
    let u = (e)=>{
        e.unsubscribe = ()=>{
            if (map.delete(e.id)) {
                s = undefined;
            }
        };
        l(e);
        return (t)=>{
            e.unsubscribe();
            if (t?.cancelActive) {
                dz(e);
            }
        };
    };
    let startListening = (e)=>{
        let n = uz(map, e) ?? lz(e);
        return u(n);
    };
    assign(startListening, {
        withTypes: ()=>startListening
    });
    let stopListening = (e)=>{
        let n = uz(map, e);
        if (n) {
            n.unsubscribe();
            if (e.cancelActive) {
                dz(n);
            }
        }
        return !!n;
    };
    assign(stopListening, {
        withTypes: ()=>stopListening
    });
    let p = async (e, t, n, getOriginalState)=>{
        let abortController = new AbortController;
        let take = sz(startListening, abortController.signal);
        let f = [];
        try {
            e.pending.add(abortController);
            r(e);
            await Promise.resolve(e.effect(t, assign({}, n, {
                getOriginalState,
                condition: (e, t)=>take(e, t).then(Boolean),
                take,
                delay: nz(abortController.signal),
                pause: tz(abortController.signal),
                extra,
                signal: abortController.signal,
                fork: oz(abortController.signal, f),
                unsubscribe: e.unsubscribe,
                subscribe: ()=>{
                    l(e);
                },
                cancelActiveListeners: ()=>{
                    e.pending.forEach((e, t, n)=>{
                        if (e !== abortController) {
                            e.abort(GR);
                            n.delete(e);
                        }
                    });
                },
                cancel: ()=>{
                    abortController.abort(GR);
                    e.pending.delete(abortController);
                },
                throwIfCancelled: ()=>{
                    QR(abortController.signal);
                }
            })));
        } catch (error) {
            if (!(error instanceof qR)) {
                pz(onError, error, {
                    raisedBy: `effect`
                });
            }
        } finally{
            await Promise.all(f);
            abortController.abort(KR);
            i(e);
            e.pending.delete(abortController);
        }
    };
    let m = fz(map, map_1);
    let clearListeners = ()=>{
        m();
        s = undefined;
    };
    return {
        middleware: (e)=>(t)=>(n)=>{
                    if (!II(n)) {
                        return t(n);
                    }
                    if (mz.match(n)) {
                        return startListening(n.payload);
                    }
                    if (hz.match(n)) {
                        clearListeners();
                        return;
                    }
                    if (gz.match(n)) {
                        return stopListening(n.payload);
                    }
                    let r = e.getState();
                    let i = ()=>{
                        if (r === iz) {
                            throw Error(yz(23));
                        }
                        return r;
                    };
                    let a;
                    try {
                        a = t(n);
                        let { entries, types, anyType } = c();
                        if (anyType || types.has(n.type)) {
                            let t = e.getState();
                            for (let a of entries){
                                if (typeof a.type === `string` && a.type !== n.type) {
                                    continue;
                                }
                                let s = false;
                                try {
                                    s = a.predicate(n, t, r);
                                } catch (error) {
                                    s = false;
                                    pz(onError, error, {
                                        raisedBy: `predicate`
                                    });
                                }
                                if (s) {
                                    p(a, n, e, i);
                                }
                            }
                        }
                    } finally{
                        r = iz;
                    }
                    return a;
                },
        startListening,
        stopListening,
        clearListeners
    };
};
function yz(e) {
    return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
const bz = MR({
    name: `chartLayout`,
    initialState: {
        layoutType: `horizontal`,
        width: 0,
        height: 0,
        margin: {
            top: 5,
            right: 5,
            bottom: 5,
            left: 5
        },
        scale: 1
    },
    reducers: {
        setLayout (e, t) {
            e.layoutType = t.payload;
        },
        setChartSize (e, t) {
            e.width = t.payload.width;
            e.height = t.payload.height;
        },
        setMargin (e, t) {
            e.margin.top = t.payload.top ?? 0;
            e.margin.right = t.payload.right ?? 0;
            e.margin.bottom = t.payload.bottom ?? 0;
            e.margin.left = t.payload.left ?? 0;
        },
        setScale (e, t) {
            e.scale = t.payload;
        }
    }
});
const bz_actions = bz.actions;
const { setMargin, setLayout, setChartSize, setScale } = bz_actions;
const bz_reducer = bz.reducer;
function Dz(e, t, n) {
    if (Array.isArray(e) && e && t + n !== 0) {
        return e.slice(t, n + 1);
    }
    return e;
}
function Oz(e) {
    return Number.isFinite(e);
}
function kz(e) {
    return typeof e === `number` && e > 0 && Number.isFinite(e);
}
function Fz(e, t, n) {
    if (IM(e) || IM(t)) {
        return n;
    }
    if (jM(t)) {
        return wM(e, t, n);
    }
    if (typeof t === `function`) {
        return t(e);
    }
    return n;
}
const Iz = (e, t, n)=>{
    if (t && n) {
        var r = n.width;
        var i = n.height;
        var a = t.align;
        var o = t.verticalAlign;
        var s = t.layout;
        var c = t.position;
        var l = t.offset;
        var u = l === undefined ? 0 : l;
        if (c != null) {
            if (JM(c)) {
                if (c === `top` && AM(e.top)) {
                    return {
                        ...e,
                        top: e.top + (i || 0) + u
                    };
                }
                if (c === `bottom` && AM(e.bottom)) {
                    return {
                        ...e,
                        bottom: e.bottom + (i || 0) + u
                    };
                }
                if (c === `left` && AM(e.left)) {
                    return {
                        ...e,
                        left: e.left + (r || 0) + u
                    };
                }
                if (c === `right` && AM(e.right)) {
                    return {
                        ...e,
                        right: e.right + (r || 0) + u
                    };
                }
            }
            return e;
        }
        if ((s === `vertical` || s === `horizontal` && o === `middle`) && a !== `center` && AM(e[a])) {
            return {
                ...e,
                [a]: e[a] + (r || 0)
            };
        }
        if ((s === `horizontal` || s === `vertical` && a === `center`) && o !== `middle` && AM(e[o])) {
            return {
                ...e,
                [o]: e[o] + (i || 0)
            };
        }
    }
    return e;
};
const Lz = (e, t)=>e === `horizontal` && t === `xAxis` || e === `vertical` && t === `yAxis` || e === `centric` && t === `angleAxis` || e === `radial` && t === `radiusAxis`;
const Rz = (e, t)=>{
    if (!t || t.length !== 2 || !AM(t[0]) || !AM(t[1])) {
        return e;
    }
    var n = Math.min(t[0], t[1]);
    var r = Math.max(t[0], t[1]);
    var i = [
        e[0],
        e[1]
    ];
    if (!AM(e[0]) || e[0] < n) {
        i[0] = n;
    }
    if (!AM(e[1]) || e[1] > r) {
        i[1] = r;
    }
    if (i[0] > r) {
        i[0] = r;
    }
    if (i[1] < n) {
        i[1] = n;
    }
    return i;
};
const zz = {
    sign: (e)=>{
        var e_length = e.length;
        if (!(e_length <= 0)) {
            var n = e[0]?.length;
            if (!(n == null || n <= 0)) {
                for(var r = 0; r < n; ++r){
                    var i = 0;
                    var a = 0;
                    for(var o = 0; o < e_length; ++o){
                        var s = e[o]?.[r];
                        if (s != null) {
                            var c = s[1];
                            var l = s[0];
                            var u = OM(c) ? l : c;
                            if (u >= 0) {
                                s[0] = i;
                                i += u;
                                s[1] = i;
                            } else {
                                s[0] = a;
                                a += u;
                                s[1] = a;
                            }
                        }
                    }
                }
            }
        }
    },
    expand,
    none,
    silhouette,
    wiggle,
    positive: (e)=>{
        var e_length = e.length;
        if (!(e_length <= 0)) {
            var n = e[0]?.length;
            if (!(n == null || n <= 0)) {
                for(var r = 0; r < n; ++r){
                    var i = 0;
                    for(var a = 0; a < e_length; ++a){
                        var o = e[a]?.[r];
                        if (o != null) {
                            var s = OM(o[1]) ? o[0] : o[1];
                            if (s >= 0) {
                                o[0] = i;
                                i += s;
                                o[1] = i;
                            } else {
                                o[0] = 0;
                                o[1] = 0;
                            }
                        }
                    }
                }
            }
        }
    }
};
const Bz = (e, t, n)=>{
    var r = zz[n] ?? none;
    var i = dP().keys(t).value((e, t)=>Number(Fz(e, t, 0))).order(cP).offset(r)(e);
    i.forEach((n, r)=>{
        n.forEach((n, i)=>{
            var a = Fz(e[i], t[r], 0);
            if (Array.isArray(a) && a.length === 2 && AM(a[0]) && AM(a[1])) {
                n[0] = a[0];
                n[1] = a[1];
            }
        });
    });
    return i;
};
function Vz(e) {
    if (e == null) {
        return undefined;
    }
    return String(e);
}
const Hz = (e)=>{
    var e_axis = e.axis;
    var e_ticks = e.ticks;
    var e_offset = e.offset;
    var e_bandSize = e.bandSize;
    var e_entry = e.entry;
    var e_index = e.index;
    if (e_axis.type === `category`) {
        if (e_ticks[e_index]) {
            return e_ticks[e_index].coordinate + e_offset;
        }
        return null;
    }
    var s = Fz(e_entry, e_axis.dataKey, e_axis.scale.domain()[e_index]);
    if (IM(s)) {
        return null;
    }
    var c = e_axis.scale.map(s);
    if (AM(c)) {
        return c - e_bandSize / 2 + e_offset;
    }
    return null;
};
const Uz = (e)=>{
    var e_numericAxis = e.numericAxis;
    var n = e_numericAxis.scale.domain();
    if (e_numericAxis.type === `number`) {
        var r = Math.min(n[0], n[1]);
        var i = Math.max(n[0], n[1]);
        if (r <= 0 && i >= 0) {
            return 0;
        }
        if (i < 0) {
            return i;
        }
        return r;
    }
    return n[0];
};
const Wz = (e)=>{
    var t = e.flat(2).filter(AM);
    return [
        Math.min(...t),
        Math.max(...t)
    ];
};
const Gz = (e)=>[
        e[0] === Infinity ? 0 : e[0],
        e[1] === -Infinity ? 0 : e[1]
    ];
const Kz = (e, t, n)=>{
    if (e != null && Object.keys(e).length !== 0) {
        return Gz(Object.keys(e).reduce((acc, key)=>{
            var a = e[key];
            if (!a) {
                return acc;
            }
            var o = a.stackedData.reduce((acc_1, item)=>{
                var i = Wz(Dz(item, t, n));
                if (!Oz(i[0]) || !Oz(i[1])) {
                    return acc_1;
                }
                return [
                    Math.min(acc_1[0], i[0]),
                    Math.max(acc_1[1], i[1])
                ];
            }, [
                Infinity,
                -Infinity
            ]);
            return [
                Math.min(o[0], acc[0]),
                Math.max(o[1], acc[1])
            ];
        }, [
            Infinity,
            -Infinity
        ]));
    }
};
const qz = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/;
const Jz = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/;
const Yz = (e, t, n)=>{
    if (e && e.scale && e.scale.bandwidth) {
        var r = e.scale.bandwidth();
        if (!n || r > 0) {
            return r;
        }
    }
    if (e && t && t.length >= 2) {
        var i = pI(t, (e)=>e.coordinate);
        var a = [];
        var o = 0;
        for(var s = 1, c = i.length; s < c; s++){
            var l = (i[s]?.coordinate || 0) - (i[s - 1]?.coordinate || 0);
            a.push(l);
            o = Math.max(l, o);
        }
        var u = o * 0.0001;
        var d = Infinity;
        for (var f of a){
            if (f > u) {
                d = Math.min(f, d);
            }
        }
        if (d === Infinity) {
            return 0;
        }
        return d;
    }
    if (n) {
        return undefined;
    }
    return 0;
};
function Xz({ tooltipEntrySettings, dataKey, payload, value, name }) {
    return {
        ...tooltipEntrySettings,
        dataKey,
        payload,
        value,
        name
    };
}
function Zz(e, t) {
    if (e != null) {
        return String(e);
    }
    if (typeof t === `string`) {
        return t;
    }
}
const Qz = (e, t)=>{
    if (t === `horizontal`) {
        return e.relativeX;
    }
    if (t === `vertical`) {
        return e.relativeY;
    }
};
const $z = (e, t)=>{
    if (t === `centric`) {
        return e.angle;
    }
    return e.radius;
};
const eB = (e)=>e.layout.width;
const tB = (e)=>e.layout.height;
const nB = (e)=>e.layout.scale;
const rB = (e)=>e.layout.margin;
const iB = $((e)=>e.cartesianAxis.xAxis, (e)=>Object.values(e));
const aB = $((e)=>e.cartesianAxis.yAxis, (e)=>Object.values(e));
const oB = `data-recharts-item-index`;
const fB = (e)=>e.brush.height;
function pB(e) {
    return aB(e).reduce((acc, item)=>{
        if (item.orientation === `left` && !item.mirror && !item.hide) {
            return acc + (typeof item.width === `number` ? item.width : 60);
        }
        return acc;
    }, 0);
}
function mB(e) {
    return aB(e).reduce((acc, item)=>{
        if (item.orientation === `right` && !item.mirror && !item.hide) {
            return acc + (typeof item.width === `number` ? item.width : 60);
        }
        return acc;
    }, 0);
}
function hB(e) {
    return iB(e).reduce((acc, item)=>{
        if (item.orientation === `top` && !item.mirror && !item.hide) {
            return acc + (typeof item.height === `number` ? item.height : 30);
        }
        return acc;
    }, 0);
}
function gB(e) {
    return iB(e).reduce((acc, item)=>{
        if (item.orientation === `bottom` && !item.mirror && !item.hide) {
            return acc + (typeof item.height === `number` ? item.height : 30);
        }
        return acc;
    }, 0);
}
const _B = $([
    eB,
    tB,
    rB,
    fB,
    pB,
    mB,
    hB,
    gB,
    mI,
    hI
], (e, t, n, r, i, a, o, s, c, l)=>{
    var u = {
        left: (n.left || 0) + i,
        right: (n.right || 0) + a
    };
    var d = {
        top: (n.top || 0) + o,
        bottom: (n.bottom || 0) + s,
        ...u
    };
    var d_bottom = d.bottom;
    d.bottom += r;
    d = Iz(d, c, l);
    var p = e - d.left - d.right;
    var m = t - d.top - d.bottom;
    return {
        brushBottom: d_bottom,
        ...d,
        width: Math.max(p, 0),
        height: Math.max(m, 0)
    };
});
const vB = $(_B, (e)=>({
        x: e.left,
        y: e.top,
        width: e.width,
        height: e.height
    }));
const yB = $(eB, tB, (e, t)=>({
        x: 0,
        y: 0,
        width: e,
        height: t
    }));
const BBContext = _.createContext(null);
const useXB = ()=>_.useContext(BBContext) != null;
const SB = (e)=>e.brush;
const CB = $([
    SB,
    _B,
    rB
], (e, t, n)=>({
        height: e.height,
        x: AM(e.x) ? e.x : t.left,
        y: AM(e.y) ? e.y : t.top + t.height + t.brushBottom - (n?.bottom || 0),
        width: AM(e.width) ? e.width : t.width
    }));
function wB(e, t, { signal, edges } = {}) {
    let i;
    let a = null;
    let o = edges != null && edges.includes(`leading`);
    let s = edges == null || edges.includes(`trailing`);
    let c = ()=>{
        if (a !== null) {
            e.apply(i, a);
            i = undefined;
            a = null;
        }
    };
    let l = ()=>{
        if (s) {
            c();
        }
        p();
    };
    let u = null;
    let d = ()=>{
        if (u != null) {
            clearTimeout(u);
        }
        u = setTimeout(()=>{
            u = null;
            l();
        }, t);
    };
    let f = ()=>{
        if (u !== null) {
            clearTimeout(u);
            u = null;
        }
    };
    let p = ()=>{
        f();
        i = undefined;
        a = null;
    };
    let m = ()=>{
        c();
    };
    let h = function(...e) {
        if (signal?.aborted) {
            return;
        }
        i = this;
        a = e;
        let t = u == null;
        d();
        if (o && t) {
            c();
        }
    };
    h.schedule = d;
    h.cancel = p;
    h.flush = m;
    signal?.addEventListener(`abort`, p, {
        once: true
    });
    return h;
}
function TB(e, t = 0, n = {}) {
    if (typeof n !== `object`) {
        n = {};
    }
    let { leading = false, trailing = true, maxWait } = n;
    let edges = [
        ,
        , 
    ];
    if (leading) {
        edges[0] = `leading`;
    }
    if (trailing) {
        edges[1] = `trailing`;
    }
    let s;
    let c = null;
    let l = wB(function(...t) {
        s = e.apply(this, t);
        c = null;
    }, t, {
        edges
    });
    let u = function(...t) {
        if (maxWait != null && (c === null && (c = Date.now()), Date.now() - c >= maxWait)) {
            if (leading || trailing) {
                s = e.apply(this, t);
            }
            c = Date.now();
            l.cancel();
            l.schedule();
            return s;
        }
        l.apply(this, t);
        return s;
    };
    u.cancel = l.cancel;
    u.flush = ()=>{
        l.flush();
        return s;
    };
    return u;
}
function EB(e, maxWait = 0, { leading = true, trailing = true } = {}) {
    return TB(e, maxWait, {
        leading,
        maxWait,
        trailing
    });
}
const DB = function(e, t) {
    const n = [
        ...arguments
    ].slice(2);
    if (typeof console !== "undefined" && console.warn && (t === undefined && console.warn(`LogUtils requires an error message argument`), !e)) {
        if (t === undefined) {
            console.warn(`Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.`);
        } else {
            let r = 0;
            console.warn(t.replace(/%s/g, ()=>n[r++]));
        }
    }
};
const OB = {
    width: `100%`,
    height: `100%`,
    debounce: 0,
    minWidth: 0,
    initialDimension: {
        width: -1,
        height: -1
    }
};
const kB = (e, t, n)=>{
    var n_width = n.width;
    var i = n_width === undefined ? OB.width : n_width;
    var n_height = n.height;
    var o = n_height === undefined ? OB.height : n_height;
    var n_aspect = n.aspect;
    var n_maxHeight = n.maxHeight;
    var calculatedWidth = kM(i) ? e : Number(i);
    var calculatedHeight = kM(o) ? t : Number(o);
    if (n_aspect && n_aspect > 0) {
        if (calculatedWidth) {
            calculatedHeight = calculatedWidth / n_aspect;
        } else if (calculatedHeight) {
            calculatedWidth = calculatedHeight * n_aspect;
        }
        if (n_maxHeight && calculatedHeight != null && calculatedHeight > n_maxHeight) {
            calculatedHeight = n_maxHeight;
        }
    }
    return {
        calculatedWidth,
        calculatedHeight
    };
};
const AB = {
    width: 0,
    height: 0,
    overflow: `visible`
};
const jB = {
    width: 0,
    overflowX: `visible`
};
const MB = {
    height: 0,
    overflowY: `visible`
};
const NB = {};
const PB = (e)=>{
    var e_width = e.width;
    var e_height = e.height;
    var r = kM(e_width);
    var i = kM(e_height);
    if (r && i) {
        return AB;
    }
    if (r) {
        return jB;
    }
    if (i) {
        return MB;
    }
    return NB;
};
function FB({ width, height, aspect }) {
    let i = width;
    let a = height;
    if (i === undefined && a === undefined) {
        i = OB.width;
        a = OB.height;
    } else if (i === undefined) {
        i = aspect && aspect > 0 ? undefined : OB.width;
    } else if (a === undefined) {
        a = aspect && aspect > 0 ? undefined : OB.height;
    }
    return {
        width: i,
        height: a
    };
}
const ZBContext = _.createContext(OB.initialDimension);
function tne(e) {
    return kz(e.width) && kz(e.height);
}
function QBComponent({ children, width, height }) {
    const i = _.useMemo(()=>({
            width,
            height
        }), [
        width,
        height
    ]);
    if (tne(i)) {
        return <ZBContext.Provider value={i}>{children}</ZBContext.Provider>;
    }
    return null;
}
const useB = ()=>_.useContext(ZBContext);
const Nne1 = _.forwardRef(({ aspect, initialDimension = OB.initialDimension, width, height, minWidth = OB.minWidth, minHeight, maxHeight, children, debounce = OB.debounce, id, className, onResize, style = {}, ...rest }, t)=>{
    var xRef = _.useRef(null);
    var SRef = _.useRef();
    SRef.current = onResize;
    _.useImperativeHandle(t, ()=>xRef.current);
    var [w, setW] = _.useState({
        containerWidth: initialDimension.width,
        containerHeight: initialDimension.height
    });
    var E = _.useCallback((e, t)=>{
        setW((n)=>{
            var r = Math.round(e);
            var i = Math.round(t);
            if (n.containerWidth === r && n.containerHeight === i) {
                return n;
            }
            return {
                containerWidth: r,
                containerHeight: i
            };
        });
    }, []);
    _.useEffect(()=>{
        if (xRef.current == null || typeof ResizeObserver === "undefined") {
            return zM;
        }
        var e = (e)=>{
            var n = e[0];
            if (n != null) {
                var r = n.contentRect;
                var i = r.width;
                var a = r.height;
                E(i, a);
                SRef.current?.(i, a);
            }
        };
        if (debounce > 0) {
            e = EB(e, debounce, {
                trailing: true,
                leading: false
            });
        }
        var t = new ResizeObserver(e);
        var n = xRef.current.getBoundingClientRect();
        var n_width = n.width;
        var n_height = n.height;
        E(n_width, n_height);
        t.observe(xRef.current);
        return ()=>{
            t.disconnect();
        };
    }, [
        E,
        debounce
    ]);
    var w_containerWidth = w.containerWidth;
    var w_containerHeight = w.containerHeight;
    DB(!aspect || aspect > 0, `The aspect(%s) must be greater than zero.`, aspect);
    var k = kB(w_containerWidth, w_containerHeight, {
        width,
        height,
        aspect,
        maxHeight
    });
    var k_calculatedWidth = k.calculatedWidth;
    var k_calculatedHeight = k.calculatedHeight;
    DB(w_containerWidth < 0 || w_containerHeight < 0 || k_calculatedWidth != null && k_calculatedWidth > 0 || k_calculatedHeight != null && k_calculatedHeight > 0, `The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`, k_calculatedWidth, k_calculatedHeight, width, height, minWidth, minHeight, aspect);
    return <div id={id ? `${id}` : undefined} className={ne(`recharts-responsive-container`, className)} style={{
        ...style,
        width,
        height,
        minWidth,
        minHeight,
        maxHeight
    }} ref={xRef} {...rest}><div style={PB({
        width,
        height
    })}><QBComponent width={k_calculatedWidth} height={k_calculatedHeight}>{children}</QBComponent></div></div>;
});
const Rne1 = _.forwardRef((e, t)=>{
    var n = useB();
    if (kz(n.width) && kz(n.height)) {
        return e.children;
    }
    var r = FB({
        width: e.width,
        height: e.height,
        aspect: e.aspect
    });
    var r_width = r.width;
    var r_height = r.height;
    var o = kB(undefined, undefined, {
        width: r_width,
        height: r_height,
        aspect: e.aspect,
        maxHeight: e.maxHeight
    });
    var o_calculatedWidth = o.calculatedWidth;
    var o_calculatedHeight = o.calculatedHeight;
    if (AM(o_calculatedWidth) && AM(o_calculatedHeight)) {
        return <QBComponent width={o_calculatedWidth} height={o_calculatedHeight}>{e.children}</QBComponent>;
    }
    return <Nne1 {...e} width={r_width} height={r_height} ref={t}/>;
});
const eV = ()=>{
    var e = useXB();
    var t = useWF(vB);
    var n = useWF(CB);
    var r = useWF(SB)?.padding;
    if (!e || !n || !r) {
        return t;
    }
    return {
        width: n.width - r.left - r.right,
        height: n.height - r.top - r.bottom,
        x: r.left,
        y: r.top
    };
};
const ine = {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    width: 0,
    height: 0,
    brushBottom: 0
};
const ane = ()=>useWF(_B) ?? ine;
const one = ()=>useWF(eB);
const sne = ()=>useWF(tB);
const tV = (e)=>e.layout.layoutType;
const nV = ()=>useWF(tV);
const rV = ()=>{
    var e = nV();
    if (e === `horizontal` || e === `vertical`) {
        return e;
    }
};
const iV = (e)=>{
    var layoutType = e.layout.layoutType;
    if (layoutType === `centric` || layoutType === `radial`) {
        return layoutType;
    }
};
const cne = ()=>nV() !== undefined;
const AVComponent = (e)=>{
    var t = useBF();
    var n = useXB();
    var e_width = e.width;
    var e_height = e.height;
    var a = useB();
    var o = e_width;
    var s = e_height;
    if (a) {
        o = a.width > 0 ? a.width : e_width;
        s = a.height > 0 ? a.height : e_height;
    }
    _.useEffect(()=>{
        if (!n && kz(o) && kz(s)) {
            t(setChartSize({
                width: o,
                height: s
            }));
        }
    }, [
        t,
        n,
        o,
        s
    ]);
    return null;
};
const oV = MR({
    name: `legend`,
    initialState: {
        settings: {
            layout: `horizontal`,
            align: `center`,
            verticalAlign: `bottom`,
            itemSorter: `value`,
            position: undefined,
            offset: 0
        },
        size: {
            width: 0,
            height: 0
        },
        payload: []
    },
    reducers: {
        setLegendSize (e, t) {
            e.size.width = t.payload.width;
            e.size.height = t.payload.height;
        },
        setLegendSettings (e, t) {
            e.settings.align = t.payload.align;
            e.settings.layout = t.payload.layout;
            e.settings.verticalAlign = t.payload.verticalAlign;
            e.settings.itemSorter = t.payload.itemSorter;
            e.settings.position = t.payload.position;
            e.settings.offset = t.payload.offset;
        },
        addLegendPayload: {
            reducer (e, t) {
                e.payload.push(aR(t.payload));
            },
            prepare: _R()
        },
        replaceLegendPayload: {
            reducer (e, { payload }) {
                const { prev, next } = payload;
                const a = nR(e).payload.indexOf(aR(prev));
                if (a > -1) {
                    e.payload[a] = aR(next);
                }
            },
            prepare: _R()
        },
        removeLegendPayload: {
            reducer (e, t) {
                const n = nR(e).payload.indexOf(aR(t.payload));
                if (n > -1) {
                    e.payload.splice(n, 1);
                }
            },
            prepare: _R()
        }
    }
});
const oV_actions = oV.actions;
oV_actions.setLegendSize;
oV_actions.setLegendSettings;
const { addLegendPayload: lne, replaceLegendPayload: une, removeLegendPayload: dne } = oV_actions;
const fne = oV.reducer;
const pne = o((e)=>{
    var t = d();
    t.useSyncExternalStore;
    t.useRef;
    t.useEffect;
    t.useMemo;
    t.useDebugValue;
});
o((e, t)=>{
    t.exports = pne();
})();
function mne(e) {
    e();
}
function hne() {
    let e = null;
    let t = null;
    return {
        clear () {
            e = null;
            t = null;
        },
        notify () {
            mne(()=>{
                let t = e;
                while(t){
                    t.callback();
                    t = t.next;
                }
            });
        },
        get () {
            let t = [];
            let n = e;
            while(n){
                t.push(n);
                n = n.next;
            }
            return t;
        },
        subscribe (n) {
            let r = true;
            let i = t = {
                callback: n,
                next: null,
                prev: t
            };
            if (i.prev) {
                i.prev.next = i;
            } else {
                e = i;
            }
            return function() {
                if (r && e !== null) {
                    r = false;
                    if (i.next) {
                        i.next.prev = i.prev;
                    } else {
                        t = i.prev;
                    }
                    if (i.prev) {
                        i.prev.next = i.next;
                    } else {
                        e = i.next;
                    }
                }
            };
        }
    };
}
const cV = {
    notify () {},
    get: ()=>[]
};
function gne(store, t) {
    let n;
    let r = cV;
    let i = 0;
    let a = false;
    function addNestedSub(e) {
        u();
        let t = r.subscribe(e);
        let n = false;
        return ()=>{
            if (!n) {
                n = true;
                t();
                d();
            }
        };
    }
    function notifyNestedSubs() {
        r.notify();
    }
    function handleChangeWrapper() {
        if (m.onStateChange) {
            m.onStateChange();
        }
    }
    function isSubscribed() {
        return a;
    }
    function u() {
        i++;
        if (!n) {
            n = t ? t.addNestedSub(handleChangeWrapper) : store.subscribe(handleChangeWrapper);
            r = hne();
        }
    }
    function d() {
        i--;
        if (n && i === 0) {
            n();
            n = undefined;
            r.clear();
            r = cV;
        }
    }
    function trySubscribe() {
        if (!a) {
            a = true;
            u();
        }
    }
    function tryUnsubscribe() {
        if (a) {
            a = false;
            d();
        }
    }
    let m = {
        addNestedSub,
        notifyNestedSubs,
        handleChangeWrapper,
        isSubscribed,
        trySubscribe,
        tryUnsubscribe,
        getListeners: ()=>r
    };
    return m;
}
const _ne = typeof window !== "undefined" && window.document !== undefined && window.document.createElement !== undefined;
const vne = typeof navigator !== "undefined" && navigator.product === `ReactNative`;
const yne = _ne || vne ? _.useLayoutEffect : _.useEffect;
function lV(e, t) {
    if (e === t) {
        return e !== 0 || t !== 0 || 1 / e == 1 / t;
    }
    return e !== e && t !== t;
}
function bne(e, t) {
    if (lV(e, t)) {
        return true;
    }
    if (typeof e !== `object` || !e || typeof t !== `object` || !t) {
        return false;
    }
    let n = Object.keys(e);
    let r = Object.keys(t);
    if (n.length !== r.length) {
        return false;
    }
    for(let r = 0; r < n.length; r++){
        if (!Object.prototype.hasOwnProperty.call(t, n[r]) || !lV(e[n[r]], t[n[r]])) {
            return false;
        }
    }
    return true;
}
const xne = Symbol.for(`react-redux-context`);
const Sne = typeof globalThis !== "undefined" ? globalThis : {};
function Cne() {
    if (!_.createContext) {
        return {};
    }
    let e = Sne[xne] ??= new Map;
    let t = e.get(_.createContext);
    if (!t) {
        t = _.createContext(null);
        e.set(_.createContext, t);
    }
    return t;
}
const wne = Cne();
function Tne({ children, context, serverState, store }) {
    let a = _.useMemo(()=>{
        let subscription = gne(store);
        return {
            store,
            subscription,
            getServerState: serverState == null ? undefined : ()=>serverState
        };
    }, [
        store,
        serverState
    ]);
    let o = _.useMemo(()=>store.getState(), [
        store
    ]);
    yne(()=>{
        let { subscription } = a;
        subscription.onStateChange = subscription.notifyNestedSubs;
        subscription.trySubscribe();
        if (o !== store.getState()) {
            subscription.notifyNestedSubs();
        }
        return ()=>{
            subscription.tryUnsubscribe();
            subscription.onStateChange = undefined;
        };
    }, [
        a,
        o
    ]);
    let s = context || wne;
    return <s.Provider value={a}>{children}</s.Provider>;
}
const Ene = new Set([
    `axisLine`,
    `tickLine`,
    `activeBar`,
    `activeDot`,
    `activeLabel`,
    `activeShape`,
    `allowEscapeViewBox`,
    `background`,
    `cursor`,
    `dot`,
    `label`,
    `line`,
    `margin`,
    `padding`,
    `position`,
    `shape`,
    `style`,
    `tick`,
    `wrapperStyle`,
    `radius`,
    `throttledEvents`
]);
function Dne(e, t) {
    if (e == null && t == null) {
        return true;
    }
    if (typeof e === `number` && typeof t === `number`) {
        return e === t || e !== e && t !== t;
    }
    return e === t;
}
function uV(e, t) {
    for (const n of new Set([
        ...Object.keys(e),
        ...Object.keys(t)
    ])){
        if (Ene.has(n)) {
            if (e[n] == null && t[n] == null) {
                continue;
            }
            if (!bne(e[n], t[n])) {
                return false;
            }
        } else if (!Dne(e[n], t[n])) {
            return false;
        }
    }
    return true;
}
function jne(e, t) {
    return Fne(e) || Pne(e, t) || Nne(e, t) || Mne();
}
function Mne() {
    throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Nne(e, t) {
    if (e) {
        if (typeof e === `string`) {
            return mV(e, t);
        }
        let n = Object.prototype.toString.call(e).slice(8, -1);
        if (n === `Object` && e.constructor) {
            n = e.constructor.name;
        }
        if (n === `Map` || n === `Set`) {
            return Array.from(e);
        }
        if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
            return mV(e, t);
        }
        return undefined;
    }
}
function mV(e, t) {
    if (t == null || t > e.length) {
        t = e.length;
    }
    for(var n = 0, r = Array(t); n < t; n++){
        r[n] = e[n];
    }
    return r;
}
function Pne(e, t) {
    let n = e == null ? null : typeof Symbol !== "undefined" && e[Symbol.iterator] || e[`@@iterator`];
    if (n != null) {
        let r;
        let i;
        let a;
        let o;
        const s = [];
        let c = true;
        let l = false;
        try {
            a = (n = n.call(e)).next;
            if (t === 0) {
                if (Object(n) !== n) {
                    return;
                }
                c = false;
            } else {
                for(; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
            }
        } catch (error) {
            l = true;
            i = error;
        } finally{
            try {
                if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
                    return;
                }
            } finally{
                if (l) {
                    throw i;
                }
            }
        }
        return s;
    }
}
function Fne(e) {
    if (Array.isArray(e)) {
        return e;
    }
}
function Ine(e) {
    if (Array.isArray(e) && jM(e[0]) && jM(e[1])) {
        return e.join(` ~ `);
    }
    return e;
}
const hV = {
    separator: ` : `,
    contentStyle: {
        margin: 0,
        padding: 10,
        backgroundColor: `#fff`,
        border: `1px solid #ccc`,
        whiteSpace: `nowrap`
    },
    itemStyle: {
        display: `block`,
        paddingTop: 4,
        paddingBottom: 4,
        color: `#000`
    },
    labelStyle: {},
    accessibilityLayer: false
};
function Lne(e, t) {
    if (t == null) {
        return e;
    }
    return pI(e, t);
}
const Rne = (e)=>{
    var e_separator = e.separator;
    var n = e_separator === undefined ? hV.separator : e_separator;
    var e_contentStyle = e.contentStyle;
    var e_itemStyle = e.itemStyle;
    var e_labelStyle = e.labelStyle;
    var o = e_labelStyle === undefined ? hV.labelStyle : e_labelStyle;
    var e_payload = e.payload;
    var e_formatter = e.formatter;
    var e_itemSorter = e.itemSorter;
    var e_wrapperClassName = e.wrapperClassName;
    var e_labelClassName = e.labelClassName;
    var e_label = e.label;
    var e_labelFormatter = e.labelFormatter;
    var e_accessibilityLayer = e.accessibilityLayer;
    var h = e_accessibilityLayer === undefined ? hV.accessibilityLayer : e_accessibilityLayer;
    var GComponent = ()=>{
        if (e_payload && e_payload.length) {
            var e = {
                padding: 0,
                margin: 0
            };
            var t = Lne(e_payload, e_itemSorter).map((e, t)=>{
                if (!e || e.type === `none`) {
                    return null;
                }
                var r = e.formatter || e_formatter || Ine;
                var e_value = e.value;
                var e_name = e.name;
                var l = e_value;
                var u = e_name;
                if (r) {
                    var d = r(e_value, e_name, e, t, e_payload);
                    if (Array.isArray(d)) {
                        var f = jne(d, 2);
                        l = f[0];
                        u = f[1];
                    } else if (d != null) {
                        l = d;
                    } else {
                        return null;
                    }
                }
                var p = {
                    ...hV.itemStyle,
                    color: e.color || hV.itemStyle.color,
                    ...e_itemStyle
                };
                return <li className={`recharts-tooltip-item`} key={`tooltip-item-${t}`} style={p}>{jM(u) ? <span className={`recharts-tooltip-item-name`}>{u}</span> : null}{jM(u) ? <span className={`recharts-tooltip-item-separator`}>{n}</span> : null}<span className={`recharts-tooltip-item-value`}>{l}</span><span className={`recharts-tooltip-item-unit`}>{e.unit || ``}</span></li>;
            });
            return <ul className={`recharts-tooltip-item-list`} style={e}>{t}</ul>;
        }
        return null;
    };
    var v = {
        ...hV.contentStyle,
        ...e_contentStyle
    };
    var y = {
        margin: 0,
        ...o
    };
    var b = !IM(e_label);
    var x = b ? e_label : ``;
    var S = ne(`recharts-default-tooltip`, e_wrapperClassName);
    var C = ne(`recharts-tooltip-label`, e_labelClassName);
    if (b && e_labelFormatter && e_payload != null) {
        x = e_labelFormatter(e_label, e_payload);
    }
    var w = h ? {
        role: `status`,
        "aria-live": `assertive`
    } : {};
    return <div className={S} style={v} {...w}><p className={C} style={y}>{_.isValidElement(x) ? x : `${x}`}</p>{GComponent()}</div>;
};
const gV = `recharts-tooltip-wrapper`;
const zne = {
    visibility: `hidden`
};
function Bne({ coordinate, translateX, translateY }) {
    return ne(gV, {
        [`${gV}-right`]: AM(translateX) && coordinate && AM(coordinate.x) && translateX >= coordinate.x,
        [`${gV}-left`]: AM(translateX) && coordinate && AM(coordinate.x) && translateX < coordinate.x,
        [`${gV}-bottom`]: AM(translateY) && coordinate && AM(coordinate.y) && translateY >= coordinate.y,
        [`${gV}-top`]: AM(translateY) && coordinate && AM(coordinate.y) && translateY < coordinate.y
    });
}
function _V({ allowEscapeViewBox, coordinate, key, offset, position, reverseDirection, tooltipDimension, viewBox, viewBoxDimension }) {
    if (position && AM(position[key])) {
        return position[key];
    }
    const u = coordinate[key] - tooltipDimension - (offset > 0 ? offset : 0);
    const d = coordinate[key] + offset;
    if (allowEscapeViewBox[key]) {
        if (reverseDirection[key]) {
            return u;
        }
        return d;
    }
    const f = viewBox[key];
    if (f == null) {
        return 0;
    }
    if (reverseDirection[key]) {
        return Math.max(u < f ? d : u, f);
    }
    if (viewBoxDimension == null) {
        return 0;
    }
    if (d + tooltipDimension > f + viewBoxDimension) {
        return Math.max(u, f);
    }
    return Math.max(d, f);
}
function Vne(e) {
    const { translateX, translateY } = e;
    return {
        transform: e.useTranslate3d ? `translate3d(${translateX}px, ${translateY}px, 0)` : `translate(${translateX}px, ${translateY}px)`
    };
}
function Hne({ allowEscapeViewBox, coordinate, offsetTop, offsetLeft, position, reverseDirection, tooltipBox, useTranslate3d, viewBox }) {
    let cssProperties;
    let translateX;
    let translateY;
    if (tooltipBox && tooltipBox.height > 0 && tooltipBox.width > 0 && coordinate) {
        translateX = _V({
            allowEscapeViewBox,
            coordinate,
            key: `x`,
            offset: offsetLeft,
            position,
            reverseDirection,
            tooltipDimension: tooltipBox.width,
            viewBox,
            viewBoxDimension: viewBox.width
        });
        translateY = _V({
            allowEscapeViewBox,
            coordinate,
            key: `y`,
            offset: offsetTop,
            position,
            reverseDirection,
            tooltipDimension: tooltipBox.height,
            viewBox,
            viewBoxDimension: viewBox.height
        });
        cssProperties = Vne({
            translateX,
            translateY,
            useTranslate3d
        });
    } else {
        cssProperties = zne;
    }
    return {
        cssProperties,
        cssClasses: Bne({
            translateX,
            translateY,
            coordinate
        })
    };
}
const vV = {
    devToolsEnabled: true,
    isSsr: !(typeof window !== "undefined" && window.document && window.document.createElement && window.setTimeout)
};
function useBV() {
    const [t, setT] = _.useState(()=>{
        if (vV.isSsr || !window.matchMedia) {
            return false;
        }
        return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
    });
    _.useEffect(()=>{
        if (window.matchMedia) {
            var e = window.matchMedia(`(prefers-reduced-motion: reduce)`);
            var t = ()=>{
                setT(e.matches);
            };
            e.addEventListener(`change`, t);
            return ()=>{
                e.removeEventListener(`change`, t);
            };
        }
    }, []);
    return t;
}
function nre(e) {
    if (!(e.prefersReducedMotion && e.isAnimationActive === `auto`) && e.isAnimationActive && e.active) {
        const t = typeof e.animationEasing === `string` ? e.animationEasing : `ease`;
        return `transform ${e.animationDuration}ms ${t}`;
    }
}
function rre(e) {
    const prefersReducedMotion = useBV();
    const [r, setR] = _.useState(()=>({
            dismissed: false,
            dismissedAtCoordinate: {
                x: 0,
                y: 0
            }
        }));
    _.useEffect(()=>{
        var t = (t)=>{
            if (t.key === `Escape`) {
                setR({
                    dismissed: true,
                    dismissedAtCoordinate: {
                        x: e.coordinate?.x ?? 0,
                        y: e.coordinate?.y ?? 0
                    }
                });
            }
        };
        document.addEventListener(`keydown`, t);
        return ()=>{
            document.removeEventListener(`keydown`, t);
        };
    }, [
        e.coordinate?.x,
        e.coordinate?.y
    ]);
    if (r.dismissed && ((e.coordinate?.x ?? 0) !== r.dismissedAtCoordinate.x || (e.coordinate?.y ?? 0) !== r.dismissedAtCoordinate.y)) {
        setR({
            ...r,
            dismissed: false
        });
    }
    const a = Hne({
        allowEscapeViewBox: e.allowEscapeViewBox,
        coordinate: e.coordinate,
        offsetLeft: typeof e.offset === `number` ? e.offset : e.offset.x,
        offsetTop: typeof e.offset === `number` ? e.offset : e.offset.y,
        position: e.position,
        reverseDirection: e.reverseDirection,
        tooltipBox: e.lastBoundingBox,
        useTranslate3d: e.useTranslate3d,
        viewBox: e.viewBox
    });
    const { cssClasses, cssProperties } = a;
    const c = {
        ...!e.hasPortalFromProps ? {
            transition: nre({
                prefersReducedMotion,
                isAnimationActive: e.isAnimationActive,
                active: e.active,
                animationDuration: e.animationDuration,
                animationEasing: e.animationEasing
            }),
            ...cssProperties,
            pointerEvents: `none`,
            position: `absolute`,
            top: 0,
            left: 0
        } : {},
        visibility: !r.dismissed && e.active && e.hasPayload ? `visible` : `hidden`,
        ...e.wrapperStyle
    };
    return <div xmlns={`http://www.w3.org/1999/xhtml`} tabIndex={-1} className={cssClasses} style={c} ref={e.innerRef}>{e.children}</div>;
}
const Ire = _.memo(rre);
const wV = ()=>useWF((e)=>e.rootProps.accessibilityLayer) ?? true;
const OV = {
    curveBasisClosed,
    curveBasisOpen,
    curveBasis,
    curveBumpX,
    curveBumpY,
    curveLinearClosed,
    curveLinear,
    curveMonotoneX,
    curveMonotoneY,
    curveNatural,
    curveStep,
    curveStepAfter,
    curveStepBefore
};
const kV = (e)=>Oz(e.x) && Oz(e.y);
const AV = (e)=>e.base != null && kV(e.base) && kV(e);
const jV = (e)=>e.x;
const MV = (e)=>e.y;
const cre = (e, t)=>{
    if (typeof e === `function`) {
        return e;
    }
    var n = `curve${LM(e)}`;
    if ((n === `curveMonotone` || n === `curveBump`) && t) {
        var r = OV[`${n}${t === `vertical` ? `Y` : `X`}`];
        if (r) {
            return r;
        }
    }
    return OV[n] || curveLinear;
};
const NV = {
    connectNulls: false,
    type: `linear`
};
const lre = (e)=>{
    var e_type = e.type;
    var n = e_type === undefined ? NV.type : e_type;
    var e_points = e.points;
    var i = e_points === undefined ? [] : e_points;
    var e_baseLine = e.baseLine;
    var e_layout = e.layout;
    var e_connectNulls = e.connectNulls;
    var c = e_connectNulls === undefined ? NV.connectNulls : e_connectNulls;
    var l = cre(n, e_layout);
    var u = c ? i.filter(kV) : i;
    if (Array.isArray(e_baseLine)) {
        var d;
        var f = i.map((e, t)=>({
                ...e,
                base: e_baseLine[t]
            }));
        d = e_layout === `vertical` ? yN().y(MV).x1(jV).x0((e)=>e.base.x) : yN().x(jV).y1(MV).y0((e)=>e.base.y);
        return d.defined(AV).curve(l)(c ? f.filter(AV) : f);
    }
    return (e_layout === `vertical` && AM(e_baseLine) ? yN().y(MV).x1(jV).x0(e_baseLine) : AM(e_baseLine) ? yN().x(jV).y1(MV).y0(e_baseLine) : vN().x(jV).y(MV)).defined(kV).curve(l)(u);
};
const ure = (e)=>{
    var e_className = e.className;
    var e_points = e.points;
    var e_path = e.path;
    var e_pathRef = e.pathRef;
    var a = nV();
    if ((!e_points || !e_points.length) && !e_path) {
        return null;
    }
    var o = {
        type: e.type,
        points: e.points,
        baseLine: e.baseLine,
        layout: e.layout || a,
        connectNulls: e.connectNulls
    };
    var s = e_points && e_points.length ? lre(o) : e_path;
    return <path {...uM(e)} {...gP(e)} className={ne(`recharts-curve`, e_className)} d={s === null ? undefined : s} ref={e_pathRef}/>;
};
const vre = (e, t, width, height, top, left)=>`M${e},${top}v${height}M${left},${t}h${width}`;
const yre = ({ x = 0, y = 0, top = 0, left = 0, width = 0, height = 0, className, ...rest })=>{
    var h = {
        x,
        y,
        top,
        left,
        width,
        height,
        ...rest
    };
    if (!AM(x) || !AM(y) || !AM(width) || !AM(height) || !AM(top) || !AM(left)) {
        return null;
    }
    return <path {...fM(h)} className={ne(`recharts-cross`, className)} d={vre(x, y, width, height, top, left)}/>;
};
function bre(layout, t, offset, tooltipAxisBandSize) {
    const i = tooltipAxisBandSize / 2;
    return {
        stroke: `none`,
        fill: `#ccc`,
        x: layout === `horizontal` ? t.x - i : offset.left + 0.5,
        y: layout === `horizontal` ? offset.top + 0.5 : t.y - i,
        width: layout === `horizontal` ? tooltipAxisBandSize : offset.width - 1,
        height: layout === `horizontal` ? offset.height - 1 : tooltipAxisBandSize
    };
}
const IV = (e, t)=>[
        0,
        3 * e,
        3 * t - 6 * e,
        3 * e - 3 * t + 1
    ];
const LV = (e, t)=>e.map((e, n)=>e * t ** n).reduce((acc, item)=>acc + item);
const RV = (e, t)=>(n)=>LV(IV(e, t), n);
const xre = (e, t)=>(n)=>LV([
            ...IV(e, t).map((e, t)=>e * t).slice(1),
            0
        ], n);
const Sre = (e)=>{
    var n = e.split(`(`);
    if (n.length !== 2 || n[0] !== `cubic-bezier`) {
        return null;
    }
    var r = n[1]?.split(`)`)[0]?.split(`,`);
    if (r == null || r.length !== 4) {
        return null;
    }
    var i = r.map((e)=>parseFloat(e));
    return [
        i[0],
        i[1],
        i[2],
        i[3]
    ];
};
const Cre = function() {
    const e = [
        ...arguments
    ];
    if (e.length === 1) {
        switch(e[0]){
            case `linear`:
                return [
                    0,
                    0,
                    1,
                    1
                ];
            case `ease`:
                return [
                    0.25,
                    0.1,
                    0.25,
                    1
                ];
            case `ease-in`:
                return [
                    0.42,
                    0,
                    1,
                    1
                ];
            case `ease-out`:
                return [
                    0.42,
                    0,
                    0.58,
                    1
                ];
            case `ease-in-out`:
                return [
                    0,
                    0,
                    0.58,
                    1
                ];
            default:
                const t = Sre(e[0]);
                if (t) {
                    return t;
                }
        }
    }
    if (e.length === 4) {
        return e;
    }
    return [
        0,
        0,
        1,
        1
    ];
};
const wre = (e, t, n, r)=>{
    var i = RV(e, n);
    var a = RV(t, r);
    var o = xre(e, n);
    var s = (e)=>{
        if (e > 1) {
            return 1;
        }
        if (e < 0) {
            return 0;
        }
        return e;
    };
    var c = (e)=>{
        var t = e > 1 ? 1 : e;
        var n = t;
        for(var r = 0; r < 8; ++r){
            var c = i(n) - t;
            var l = o(n);
            if (Math.abs(c - t) < 0.0001 || l < 0.0001) {
                return a(n);
            }
            n = s(n - c / l);
        }
        return a(n);
    };
    c.isStepper = false;
    return c;
};
const zV = function() {
    return wre(...Cre(...arguments));
};
const Tre = function({ stiff = 100, damping = 8, dt = 16.67 } = {}) {
    const s = 1;
    const c = [
        0
    ];
    let l = 0;
    let u = 0;
    for(let d = 10000, f = 0; f < d;){
        const p = -(l - s) * stiff;
        const m = u * damping;
        u += (p - m) * dt / 1000;
        l += u * dt / 1000;
        c.push(l);
        if (Math.abs(l - s) < 0.0001 && Math.abs(u) < 0.0001) {
            break;
        }
        f++;
    }
    c[c.length - 1] = s;
    const h = c.length - 1;
    return (e)=>{
        if (e <= 0) {
            return 0;
        }
        if (e >= 1) {
            return s;
        }
        var t = e * h;
        var n = Math.floor(t);
        var r = t - n;
        return (c[n] ?? 0) + ((c[n + 1] ?? 0) - (c[n] ?? 0)) * r;
    };
};
const Ere = (easing)=>{
    if (typeof easing === `string`) {
        switch(easing){
            case `ease`:
            case `ease-in-out`:
            case `ease-out`:
            case `ease-in`:
            case `linear`:
                return zV(easing);
            case `spring`:
                return Tre();
            default:
                if (easing.split(`(`)[0] === `cubic-bezier`) {
                    return zV(easing);
                }
        }
    }
    if (typeof easing === `function`) {
        return easing;
    }
    return null;
};
const BVContext = _.createContext((e, t, n)=>{
    var r;
    var i = (a)=>{
        var o = t.tick(a);
        if (t.getState() === `active`) {
            n(t.getInterpolated());
            if (t.getProgress() === 1) {
                t.complete();
                r = undefined;
                return;
            }
            r = e.setTimeout(i, o);
        } else {
            r = e.setTimeout(i, o);
        }
    };
    r = e.setTimeout(i, 0);
    return ()=>r?.();
});
BVContext.Provider;
function Dre(animationController) {
    const t = _.useContext(BVContext);
    return _.useMemo(()=>animationController ?? t, [
        animationController,
        t
    ]);
}
const VV = `init`;
const HV = `pending`;
const UV = `active`;
const jre = `completed`;
function WV(e) {
    return Math.max(0, e);
}
class Mre {
    getAnimationStartedTime() {
        return this.animationStartedTime;
    }
    getBeginStartedTime() {
        return this.beginStartedTime;
    }
    constructor(e){
        this[`state`] = VV;
        this.animationId = e.animationId;
        this.onAnimationEnd = e.onAnimationEnd;
        this.animationDuration = WV(e.animationDuration);
        this.animationBegin = WV(e.animationBegin);
        this.progress = 0;
        this.from = e.from;
        this.to = e.to;
        this.easing = e.easing;
        e.onAnimationStart?.();
    }
    getState() {
        return this.state;
    }
    getEasing() {
        return this.easing;
    }
    getAnimationDuration() {
        return this.animationDuration;
    }
    tick(e) {
        if (this.getState() === VV) {
            this.state = HV;
            this.beginStartedTime = e;
            return this.animationBegin;
        }
        if (this.getState() === HV) {
            if (this.beginStartedTime == null) {
                throw Error();
            }
            const t = e - this.beginStartedTime;
            if (t >= this.animationBegin) {
                this.state = UV;
                this.animationStartedTime = e;
                return this.nextAnimationUpdate(0);
            }
            return WV(this.animationBegin - t);
        }
        if (this.getState() === UV) {
            if (this.animationStartedTime == null) {
                throw Error();
            }
            const n = e - this.animationStartedTime;
            this.setProgress(n / this.animationDuration);
            return this.nextAnimationUpdate(n);
        }
        return 0;
    }
    setProgress(e) {
        this.progress = Math.min(1, Math.max(0, e));
    }
    getProgress() {
        return this.progress;
    }
    complete() {
        this.progress = 1;
        if (this.state === `active`) {
            this.onAnimationEnd?.();
        }
        this.state = jre;
    }
    getFrom() {
        return this.from;
    }
    getTo() {
        return this.to;
    }
    getAnimationId() {
        return this.animationId;
    }
    getAnimationBegin() {
        return this.animationBegin;
    }
}
class Nre extends Mre {
    nextAnimationUpdate() {
        return 0;
    }
    getInterpolated() {
        return this.easing(FM(this.getFrom(), this.getTo(), this.getProgress()));
    }
}
class Pre {
    setTimeout(e, t = 0) {
        const n = performance.now();
        let r = null;
        const i = (a)=>{
            if (a - n >= t) {
                e(a);
            } else {
                r = requestAnimationFrame(i);
            }
        };
        r = requestAnimationFrame(i);
        return ()=>{
            if (r != null) {
                cancelAnimationFrame(r);
            }
        };
    }
}
const Bre = {
    begin: 0,
    duration: 1000,
    easing: `ease`,
    isActive: true,
    canBegin: true,
    onAnimationEnd: ()=>{},
    onAnimationStart: ()=>{}
};
const from = 0;
const to = 1;
function JVComponent(e) {
    const t = wP(e, Bre);
    const { animationId, isActive, canBegin, duration, easing, begin, onAnimationEnd, onAnimationStart, children } = t;
    const d = useBV();
    const f = isActive === `auto` ? !vV.isSsr && !d : isActive;
    const p = Dre(t.animationController);
    const [h, setH] = _.useState(f ? from : to);
    _.useEffect(()=>{
        if (!f) {
            setH(to);
        }
    }, [
        f
    ]);
    _.useEffect(()=>{
        var easing_1 = Ere(easing);
        if (!f || !canBegin || easing_1 == null) {
            return zM;
        }
        return p(new Pre, new Nre({
            animationId,
            easing: easing_1,
            animationDuration: duration,
            animationBegin: begin,
            onAnimationStart,
            onAnimationEnd,
            from,
            to
        }), setH);
    }, [
        p,
        animationId,
        f,
        canBegin,
        duration,
        easing,
        begin,
        onAnimationStart,
        onAnimationEnd
    ]);
    return children(Number(h));
}
function useYV(e, t = `animation-`) {
    const nRef = _.useRef(MM(t));
    const rRef = _.useRef(e);
    if (rRef.current !== e) {
        nRef.current = MM(t);
        rRef.current = e;
    }
    return nRef.current;
}
const Vre = (e)=>e.replace(/([A-Z])/g, (e)=>`-${e.toLowerCase()}`);
const Hre = (e, t, n)=>e.map((e)=>`${Vre(e)} ${t}ms ${n}`).join(`,`);
let Gre;
let Kre;
let qre;
let Jre;
let Yre;
let Xre;
let Zre;
let Qre;
let $re;
let eie;
function tH(e, t) {
    t ||= e.slice(0);
    return Object.freeze(Object.defineProperties(e, {
        raw: {
            value: Object.freeze(t)
        }
    }));
}
const nH = (e, t, n, r, i)=>{
    var a = TM(n);
    var o = TM(r);
    var s = Math.min(Math.abs(a) / 2, Math.abs(o) / 2);
    var c = o >= 0 ? 1 : -1;
    var l = a >= 0 ? 1 : -1;
    var u = +(o >= 0 && a >= 0 || o < 0 && a < 0);
    var d;
    if (s > 0 && Array.isArray(i)) {
        var f = [
            0,
            0,
            0,
            0
        ];
        for(var p = 0, m = 4; p < m; p++){
            var h = i[p] ?? 0;
            f[p] = h > s ? s : h;
        }
        d = EM(Gre ||= tH([
            `M`,
            `,`,
            ``
        ]), e, t + c * f[0]);
        if (f[0] > 0) {
            d += EM(Kre ||= tH([
                `A `,
                `,`,
                `,0,0,`,
                `,`,
                `,`,
                ``
            ]), f[0], f[0], u, e + l * f[0], t);
        }
        d += EM(qre ||= tH([
            `L `,
            `,`,
            ``
        ]), e + n - l * f[1], t);
        if (f[1] > 0) {
            d += EM(Jre ||= tH([
                `A `,
                `,`,
                `,0,0,`,
                `,
        `,
                `,`,
                ``
            ]), f[1], f[1], u, e + n, t + c * f[1]);
        }
        d += EM(Yre ||= tH([
            `L `,
            `,`,
            ``
        ]), e + n, t + r - c * f[2]);
        if (f[2] > 0) {
            d += EM(Xre ||= tH([
                `A `,
                `,`,
                `,0,0,`,
                `,
        `,
                `,`,
                ``
            ]), f[2], f[2], u, e + n - l * f[2], t + r);
        }
        d += EM(Zre ||= tH([
            `L `,
            `,`,
            ``
        ]), e + l * f[3], t + r);
        if (f[3] > 0) {
            d += EM(Qre ||= tH([
                `A `,
                `,`,
                `,0,0,`,
                `,
        `,
                `,`,
                ``
            ]), f[3], f[3], u, e, t + r - c * f[3]);
        }
        d += `Z`;
    } else if (s > 0 && i === +i && i > 0) {
        var g = Math.min(s, i);
        d = EM($re ||= tH(`M .,.
            A .,.,0,0,.,.,.
            L .,.
            A .,.,0,0,.,.,.
            L .,.
            A .,.,0,0,.,.,.
            L .,.
            A .,.,0,0,.,.,. Z`.split(`.`)), e, t + c * g, g, g, u, e + l * g, t, e + n - l * g, t, g, g, u, e + n, t + c * g, e + n, t + r - c * g, g, g, u, e + n - l * g, t + r, e + l * g, t + r, g, g, u, e, t + r - c * g);
    } else {
        d = EM(eie ||= tH([
            `M `,
            `,`,
            ` h `,
            ` v `,
            ` h `,
            ` Z`
        ]), e, t, n, r, -n);
    }
    return d;
};
const rH = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    radius: 0,
    isAnimationActive: false,
    isUpdateAnimationActive: false,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: `ease`
};
const IHComponent = (e)=>{
    var t = wP(e, rH);
    var nRef = _.useRef(null);
    var [i, setI] = _.useState(-1);
    _.useEffect(()=>{
        if (nRef.current && nRef.current.getTotalLength) {
            try {
                var e = nRef.current.getTotalLength();
                if (e) {
                    setI(e);
                }
            } catch  {}
        }
    }, []);
    var o = t.x;
    var s = t.y;
    var t_width = t.width;
    var t_height = t.height;
    var t_radius = t.radius;
    var t_className = t.className;
    var t_animationEasing = t.animationEasing;
    var t_animationDuration = t.animationDuration;
    var t_animationBegin = t.animationBegin;
    var t_isAnimationActive = t.isAnimationActive;
    var t_isUpdateAnimationActive = t.isUpdateAnimationActive;
    var vRef = _.useRef(t_width);
    var yRef = _.useRef(t_height);
    var bRef = _.useRef(o);
    var xRef = _.useRef(s);
    var S = useYV(_.useMemo(()=>({
            x: o,
            y: s,
            width: t_width,
            height: t_height,
            radius: t_radius
        }), [
        o,
        s,
        t_width,
        t_height,
        t_radius
    ]), `rectangle-`);
    if (o !== +o || s !== +s || t_width !== +t_width || t_height !== +t_height || t_width === 0 || t_height === 0) {
        return null;
    }
    var C = ne(`recharts-rectangle`, t_className);
    if (!t_isUpdateAnimationActive) {
        var w = fM(t);
        var { radius: _radius, ...rest } = w;
        return <path {...rest} x={TM(o)} y={TM(s)} width={TM(t_width)} height={TM(t_height)} radius={typeof t_radius === `number` ? t_radius : undefined} className={C} d={nH(o, s, t_width, t_height, t_radius)}/>;
    }
    var vRef_current = vRef.current;
    var yRef_current = yRef.current;
    var bRef_current = bRef.current;
    var xRef_current = xRef.current;
    var A = `0px ${i === -1 ? 1 : i}px`;
    var j = `${i}px ${i}px`;
    var transition = Hre([
        `strokeDasharray`
    ], t_animationDuration, typeof t_animationEasing === `string` ? t_animationEasing : rH.animationEasing);
    return <JVComponent animationId={S} key={S} canBegin={i > 0} duration={t_animationDuration} easing={t_animationEasing} isActive={t_isUpdateAnimationActive} begin={t_animationBegin}>{(e)=>{
        var r = FM(vRef_current, t_width, e);
        var i = FM(yRef_current, t_height, e);
        var a = FM(bRef_current, o, e);
        var d = FM(xRef_current, s, e);
        if (nRef.current) {
            vRef.current = r;
            yRef.current = i;
            bRef.current = a;
            xRef.current = d;
        }
        var f = t_isAnimationActive ? e > 0 ? {
            transition,
            strokeDasharray: j
        } : {
            strokeDasharray: A
        } : {
            strokeDasharray: j
        };
        var p = fM(t);
        var { radius: _radius, ...rest } = p;
        return <path {...rest} radius={typeof t_radius === `number` ? t_radius : undefined} className={C} d={nH(a, d, r, i, t_radius)} ref={nRef} style={{
            ...f,
            ...t.style
        }}/>;
    }}</JVComponent>;
};
const sH = Math.PI / 180;
const pie = (angleInRadian)=>angleInRadian * 180 / Math.PI;
const cH = (e, t, n, r)=>({
        x: e + Math.cos(-sH * r) * n,
        y: t + Math.sin(-sH * r) * n
    });
const mie = function(e, t, n = {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: 0,
    height: 0,
    brushBottom: 0
}) {
    return Math.min(Math.abs(e - (n.left || 0) - (n.right || 0)), Math.abs(t - (n.top || 0) - (n.bottom || 0))) / 2;
};
const hie = (e, t)=>{
    var n = e.x;
    var r = e.y;
    var i = t.x;
    var a = t.y;
    return Math.sqrt((n - i) ** 2 + (r - a) ** 2);
};
const gie = (e, t)=>{
    var n = e.x;
    var r = e.y;
    var i = t.cx;
    var a = t.cy;
    var o = hie({
        x: n,
        y: r
    }, {
        x: i,
        y: a
    });
    if (o <= 0) {
        return {
            radius: o,
            angle: 0
        };
    }
    var s = (n - i) / o;
    var angleInRadian = Math.acos(s);
    if (r > a) {
        angleInRadian = 2 * Math.PI - angleInRadian;
    }
    return {
        radius: o,
        angle: pie(angleInRadian),
        angleInRadian
    };
};
const _ie = (e)=>{
    var e_startAngle = e.startAngle;
    var e_endAngle = e.endAngle;
    var r = Math.floor(e_startAngle / 360);
    var i = Math.floor(e_endAngle / 360);
    var a = Math.min(r, i);
    return {
        startAngle: e_startAngle - a * 360,
        endAngle: e_endAngle - a * 360
    };
};
const vie = (e, t)=>{
    var t_startAngle = t.startAngle;
    var t_endAngle = t.endAngle;
    var i = Math.floor(t_startAngle / 360);
    var a = Math.floor(t_endAngle / 360);
    return e + Math.min(i, a) * 360;
};
const yie = (e, t)=>{
    var e_relativeX = e.relativeX;
    var e_relativeY = e.relativeY;
    var i = gie({
        x: e_relativeX,
        y: e_relativeY
    }, t);
    var i_radius = i.radius;
    var i_angle = i.angle;
    var t_innerRadius = t.innerRadius;
    var t_outerRadius = t.outerRadius;
    if (i_radius < t_innerRadius || i_radius > t_outerRadius || i_radius === 0) {
        return null;
    }
    var l = _ie(t);
    var l_startAngle = l.startAngle;
    var l_endAngle = l.endAngle;
    var f = i_angle;
    var p;
    if (l_startAngle <= l_endAngle) {
        while(f > l_endAngle){
            f -= 360;
        }
        while(f < l_startAngle){
            f += 360;
        }
        p = f >= l_startAngle && f <= l_endAngle;
    } else {
        while(f > l_startAngle){
            f -= 360;
        }
        while(f < l_endAngle){
            f += 360;
        }
        p = f >= l_endAngle && f <= l_startAngle;
    }
    if (p) {
        return {
            ...t,
            radius: i_radius,
            angle: vie(f, t)
        };
    }
    return null;
};
function lH({ cx, cy, radius, startAngle, endAngle }) {
    return {
        points: [
            cH(cx, cy, radius, startAngle),
            cH(cx, cy, radius, endAngle)
        ],
        cx,
        cy,
        radius,
        startAngle,
        endAngle
    };
}
let bie;
let xie;
let Sie;
let Cie;
let wie;
let Tie;
let Eie;
function dH(e, t) {
    t ||= e.slice(0);
    return Object.freeze(Object.defineProperties(e, {
        raw: {
            value: Object.freeze(t)
        }
    }));
}
const Die = (e, t)=>DM(t - e) * Math.min(Math.abs(t - e), 359.999);
const fH = (e)=>{
    var t = e.cx;
    var n = e.cy;
    var e_radius = e.radius;
    var e_angle = e.angle;
    var e_sign = e.sign;
    var e_isExternal = e.isExternal;
    var e_cornerRadius = e.cornerRadius;
    var e_cornerIsExternal = e.cornerIsExternal;
    var l = e_cornerRadius * (e_isExternal ? 1 : -1) + e_radius;
    var theta = Math.asin(e_cornerRadius / l) / sH;
    var d = e_cornerIsExternal ? e_angle : e_angle + e_sign * theta;
    var f = cH(t, n, l, d);
    var circleTangency = cH(t, n, e_radius, d);
    var m = e_cornerIsExternal ? e_angle - e_sign * theta : e_angle;
    return {
        center: f,
        circleTangency,
        lineTangency: cH(t, n, l * Math.cos(theta * sH), m),
        theta
    };
};
const pH = (e)=>{
    var t = e.cx;
    var n = e.cy;
    var e_innerRadius = e.innerRadius;
    var e_outerRadius = e.outerRadius;
    var e_startAngle = e.startAngle;
    var e_endAngle = e.endAngle;
    var s = Die(e_startAngle, e_endAngle);
    var c = e_startAngle + s;
    var l = cH(t, n, e_outerRadius, e_startAngle);
    var u = cH(t, n, e_outerRadius, c);
    var d = EM(bie ||= dH([
        `M `,
        `,`,
        `
    A `,
        `,`,
        `,0,
    `,
        `,`,
        `,
    `,
        `,`,
        `
  `
    ]), l.x, l.y, e_outerRadius, e_outerRadius, +(Math.abs(s) > 180), +(e_startAngle > c), u.x, u.y);
    if (e_innerRadius > 0) {
        var f = cH(t, n, e_innerRadius, e_startAngle);
        var p = cH(t, n, e_innerRadius, c);
        d += EM(xie ||= dH([
            `L `,
            `,`,
            `
            A `,
            `,`,
            `,0,
            `,
            `,`,
            `,
            `,
            `,`,
            ` Z`
        ]), p.x, p.y, e_innerRadius, e_innerRadius, +(Math.abs(s) > 180), +(e_startAngle <= c), f.x, f.y);
    } else {
        d += EM(Sie ||= dH([
            `L `,
            `,`,
            ` Z`
        ]), t, n);
    }
    return d;
};
const Oie = (e)=>{
    var cx_1 = e.cx;
    var cy_1 = e.cy;
    var e_innerRadius = e.innerRadius;
    var e_outerRadius = e.outerRadius;
    var e_cornerRadius = e.cornerRadius;
    var e_forceCornerRadius = e.forceCornerRadius;
    var e_cornerIsExternal = e.cornerIsExternal;
    var e_startAngle = e.startAngle;
    var e_endAngle = e.endAngle;
    var sign = DM(e_endAngle - e_startAngle);
    var d = fH({
        cx: cx_1,
        cy: cy_1,
        radius: e_outerRadius,
        angle: e_startAngle,
        sign,
        cornerRadius: e_cornerRadius,
        cornerIsExternal: e_cornerIsExternal
    });
    var d_circleTangency = d.circleTangency;
    var d_lineTangency = d.lineTangency;
    var d_theta = d.theta;
    var h = fH({
        cx: cx_1,
        cy: cy_1,
        radius: e_outerRadius,
        angle: e_endAngle,
        sign: -sign,
        cornerRadius: e_cornerRadius,
        cornerIsExternal: e_cornerIsExternal
    });
    var h_circleTangency = h.circleTangency;
    var h_lineTangency = h.lineTangency;
    var h_theta = h.theta;
    var y = e_cornerIsExternal ? Math.abs(e_startAngle - e_endAngle) : Math.abs(e_startAngle - e_endAngle) - d_theta - h_theta;
    if (y < 0) {
        if (e_forceCornerRadius) {
            return EM(Cie ||= dH([
                `M `,
                `,`,
                `
        a`,
                `,`,
                `,0,0,1,`,
                `,0
        a`,
                `,`,
                `,0,0,1,`,
                `,0
      `
            ]), d_lineTangency.x, d_lineTangency.y, e_cornerRadius, e_cornerRadius, e_cornerRadius * 2, e_cornerRadius, e_cornerRadius, -e_cornerRadius * 2);
        }
        return pH({
            cx: cx_1,
            cy: cy_1,
            innerRadius: e_innerRadius,
            outerRadius: e_outerRadius,
            startAngle: e_startAngle,
            endAngle: e_endAngle
        });
    }
    var b = EM(wie ||= dH([
        `M `,
        `,`,
        `
    A`,
        `,`,
        `,0,0,`,
        `,`,
        `,`,
        `
    A`,
        `,`,
        `,0,`,
        `,`,
        `,`,
        `,`,
        `
    A`,
        `,`,
        `,0,0,`,
        `,`,
        `,`,
        `
  `
    ]), d_lineTangency.x, d_lineTangency.y, e_cornerRadius, e_cornerRadius, +(sign < 0), d_circleTangency.x, d_circleTangency.y, e_outerRadius, e_outerRadius, +(y > 180), +(sign < 0), h_circleTangency.x, h_circleTangency.y, e_cornerRadius, e_cornerRadius, +(sign < 0), h_lineTangency.x, h_lineTangency.y);
    if (e_innerRadius > 0) {
        var x = fH({
            cx: cx_1,
            cy: cy_1,
            radius: e_innerRadius,
            angle: e_startAngle,
            sign,
            isExternal: true,
            cornerRadius: e_cornerRadius,
            cornerIsExternal: e_cornerIsExternal
        });
        var S = x.circleTangency;
        var C = x.lineTangency;
        var w = x.theta;
        var T = fH({
            cx: cx_1,
            cy: cy_1,
            radius: e_innerRadius,
            angle: e_endAngle,
            sign: -sign,
            isExternal: true,
            cornerRadius: e_cornerRadius,
            cornerIsExternal: e_cornerIsExternal
        });
        var E = T.circleTangency;
        var D = T.lineTangency;
        var O = T.theta;
        var k = e_cornerIsExternal ? Math.abs(e_startAngle - e_endAngle) : Math.abs(e_startAngle - e_endAngle) - w - O;
        if (k < 0 && e_cornerRadius === 0) {
            return `${b}L${cx_1},${cy_1}Z`;
        }
        b += EM(Tie ||= dH([
            `L`,
            `,`,
            `
      A`,
            `,`,
            `,0,0,`,
            `,`,
            `,`,
            `
      A`,
            `,`,
            `,0,`,
            `,`,
            `,`,
            `,`,
            `
      A`,
            `,`,
            `,0,0,`,
            `,`,
            `,`,
            `Z`
        ]), D.x, D.y, e_cornerRadius, e_cornerRadius, +(sign < 0), E.x, E.y, e_innerRadius, e_innerRadius, +(k > 180), +(sign > 0), S.x, S.y, e_cornerRadius, e_cornerRadius, +(sign < 0), C.x, C.y);
    } else {
        b += EM(Eie ||= dH([
            `L`,
            `,`,
            `Z`
        ]), cx_1, cy_1);
    }
    return b;
};
const kie = {
    cx: 0,
    cy: 0,
    innerRadius: 0,
    outerRadius: 0,
    startAngle: 0,
    endAngle: 0,
    cornerRadius: 0,
    forceCornerRadius: false,
    cornerIsExternal: false
};
const Aie = (e)=>{
    var t = wP(e, kie);
    var cx_1 = t.cx;
    var cy_1 = t.cy;
    var t_innerRadius = t.innerRadius;
    var t_outerRadius = t.outerRadius;
    var t_cornerRadius = t.cornerRadius;
    var t_forceCornerRadius = t.forceCornerRadius;
    var t_cornerIsExternal = t.cornerIsExternal;
    var t_startAngle = t.startAngle;
    var t_endAngle = t.endAngle;
    var t_className = t.className;
    if (t_outerRadius < t_innerRadius || t_startAngle === t_endAngle) {
        return null;
    }
    var f = ne(`recharts-sector`, t_className);
    var p = t_outerRadius - t_innerRadius;
    var m = NM(t_cornerRadius, p, 0, true);
    var h = m > 0 && Math.abs(t_startAngle - t_endAngle) < 360 ? Oie({
        cx: cx_1,
        cy: cy_1,
        innerRadius: t_innerRadius,
        outerRadius: t_outerRadius,
        cornerRadius: Math.min(m, p / 2),
        forceCornerRadius: t_forceCornerRadius,
        cornerIsExternal: t_cornerIsExternal,
        startAngle: t_startAngle,
        endAngle: t_endAngle
    }) : pH({
        cx: cx_1,
        cy: cy_1,
        innerRadius: t_innerRadius,
        outerRadius: t_outerRadius,
        startAngle: t_startAngle,
        endAngle: t_endAngle
    });
    return <path {...fM(t)} className={f} d={h}/>;
};
function jie(layout, t, offset) {
    if (layout === `horizontal`) {
        return [
            {
                x: t.x,
                y: offset.top
            },
            {
                x: t.x,
                y: offset.top + offset.height
            }
        ];
    }
    if (layout === `vertical`) {
        return [
            {
                x: offset.left,
                y: t.y
            },
            {
                x: offset.left + offset.width,
                y: t.y
            }
        ];
    }
    if (hP(t)) {
        if (layout === `centric`) {
            const { cx, cy, innerRadius, outerRadius, angle } = t;
            const c = cH(cx, cy, innerRadius, angle);
            const l = cH(cx, cy, outerRadius, angle);
            return [
                {
                    x: c.x,
                    y: c.y
                },
                {
                    x: l.x,
                    y: l.y
                }
            ];
        }
        return lH(t);
    }
}
function Mie(e) {
    if (xM(e)) {
        return NaN;
    }
    return Number(e);
}
function mH(e) {
    if (e) {
        e = Mie(e);
        if (e === Infinity || e === -Infinity) {
            return (e < 0 ? -1 : 1) * Number.MAX_VALUE;
        }
        if (e === e) {
            return e;
        }
        return 0;
    }
    if (e === 0) {
        return e;
    }
    return 0;
}
function hH(e, t, n) {
    if (n && typeof n !== `number` && aI(e, t, n)) {
        n = undefined;
        t = undefined;
    }
    e = mH(e);
    if (t === undefined) {
        t = e;
        e = 0;
    } else {
        t = mH(t);
    }
    n = n === undefined ? e < t ? 1 : -1 : mH(n);
    let r = Math.max(Math.ceil((t - e) / (n || 1)), 0);
    let i = Array(r);
    for(let t = 0; t < r; t++){
        i[t] = e;
        e += n;
    }
    return i;
}
const gH = (e)=>e.chartData;
const _H = $([
    gH
], (e)=>{
    var dataEndIndex = e.chartData == null ? 0 : e.chartData.length - 1;
    return {
        chartData: e.chartData,
        computedData: e.computedData,
        dataEndIndex,
        dataStartIndex: 0
    };
});
const vH = (e, t, n, r)=>{
    if (r) {
        return _H(e);
    }
    return gH(e);
};
const Nie = (e, t, n)=>{
    if (n) {
        return _H(e);
    }
    return gH(e);
};
const Pie = $([
    vH
], (e)=>{
    var e_chartData = e.chartData;
    var e_dataStartIndex = e.dataStartIndex;
    var e_dataEndIndex = e.dataEndIndex;
    if (e_chartData == null) {
        return [];
    }
    return e_chartData.slice(e_dataStartIndex, e_dataEndIndex + 1);
});
$([
    _H
], (e)=>{
    var e_chartData = e.chartData;
    var e_dataStartIndex = e.dataStartIndex;
    var e_dataEndIndex = e.dataEndIndex;
    if (e_chartData == null) {
        return [];
    }
    return e_chartData.slice(e_dataStartIndex, e_dataEndIndex + 1);
});
const Fie = $([
    gH
], (e)=>{
    var e_chartData = e.chartData;
    var e_dataStartIndex = e.dataStartIndex;
    var e_dataEndIndex = e.dataEndIndex;
    if (e_chartData == null) {
        return [];
    }
    return e_chartData.slice(e_dataStartIndex, e_dataEndIndex + 1);
});
function xH(e) {
    if (Array.isArray(e) && e.length === 2) {
        const [n, r] = e;
        if (Oz(n) && Oz(r)) {
            return true;
        }
    }
    return false;
}
function SH(e, t, n) {
    if (n) {
        return e;
    }
    return [
        Math.min(e[0], t[0]),
        Math.max(e[1], t[1])
    ];
}
function CH(e, t) {
    if (t && typeof e !== `function` && Array.isArray(e) && e.length === 2) {
        const [r, i] = e;
        let a;
        let o;
        if (Oz(r)) {
            a = r;
        } else if (typeof r === `function`) {
            return;
        }
        if (Oz(i)) {
            o = i;
        } else if (typeof i === `function`) {
            return;
        }
        const s = [
            a,
            o
        ];
        if (xH(s)) {
            return s;
        }
    }
}
function Bie(e, t, allowDataOverflow) {
    if (allowDataOverflow || t != null) {
        if (typeof e === `function` && t != null) {
            try {
                const r = e(t, allowDataOverflow);
                if (xH(r)) {
                    return SH(r, t, allowDataOverflow);
                }
            } catch  {}
        }
        if (Array.isArray(e) && e.length === 2) {
            const [a, o] = e;
            let s;
            let c;
            if (a === `auto`) {
                if (t != null) {
                    s = Math.min(...t);
                }
            } else if (AM(a)) {
                s = a;
            } else if (typeof a === `function`) {
                try {
                    if (t != null) {
                        s = a(t?.[0]);
                    }
                } catch  {}
            } else if (typeof a === `string` && qz.test(a)) {
                const l = qz.exec(a);
                if (l == null || l[1] == null || t == null) {
                    s = undefined;
                } else {
                    const u = +l[1];
                    s = t[0] - u;
                }
            } else {
                s = t?.[0];
            }
            if (o === `auto`) {
                if (t != null) {
                    c = Math.max(...t);
                }
            } else if (AM(o)) {
                c = o;
            } else if (typeof o === `function`) {
                try {
                    if (t != null) {
                        c = o(t?.[1]);
                    }
                } catch  {}
            } else if (typeof o === `string` && Jz.test(o)) {
                const d = Jz.exec(o);
                if (d == null || d[1] == null || t == null) {
                    c = undefined;
                } else {
                    const f = +d[1];
                    c = t[1] + f;
                }
            } else {
                c = t?.[1];
            }
            const p = [
                s,
                c
            ];
            if (xH(p)) {
                if (t == null) {
                    return p;
                }
                return SH(p, t, allowDataOverflow);
            }
        }
    }
}
const wH = l(o((e, t, n)=>{
    ((e)=>{
        const n = 1000000000;
        let r = {
            precision: 20,
            rounding: 4,
            toExpNeg: -7,
            toExpPos: 21,
            LN10: `2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286`
        };
        let i = true;
        const a = `[DecimalError] `;
        const o = `${a}Invalid argument: `;
        const s = `${a}Exponent out of range: `;
        const u = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;
        let d;
        const f = 10000000;
        const p = 7;
        const m = 9007199254740991;
        const h = Math.floor(m / p);
        const g = {};
        g.absoluteValue = g.abs = function() {
            const e = new this.constructor(this);
            e.s &&= 1;
            return e;
        };
        g.comparedTo = g.cmp = function(e) {
            let t;
            let n;
            let r;
            let i;
            const _this = this;
            e = new _this.constructor(e);
            if (_this.s !== e.s) {
                return _this.s || -e.s;
            }
            if (_this.e !== e.e) {
                if (_this.e > e.e ^ _this.s < 0) {
                    return 1;
                }
                return -1;
            }
            r = _this.d.length;
            i = e.d.length;
            t = 0;
            for(n = r < i ? r : i; t < n; ++t){
                if (_this.d[t] !== e.d[t]) {
                    if (_this.d[t] > e.d[t] ^ _this.s < 0) {
                        return 1;
                    }
                    return -1;
                }
            }
            if (r === i) {
                return 0;
            }
            if (r > i ^ _this.s < 0) {
                return 1;
            }
            return -1;
        };
        g.decimalPlaces = g.dp = function() {
            const _this = this;
            let t = _this.d.length - 1;
            let n = (t - _this.e) * p;
            t = _this.d[t];
            if (t) {
                for(; t % 10 == 0; t /= 10){
                    n--;
                }
            }
            if (n < 0) {
                return 0;
            }
            return n;
        };
        g.dividedBy = g.div = function(e) {
            return b(this, new this.constructor(e));
        };
        g.dividedToIntegerBy = g.idiv = function(e) {
            const _this = this;
            const constructor = _this.constructor;
            return D(b(_this, new constructor(e), 0, 1), constructor.precision);
        };
        g.equals = g.eq = function(e) {
            return !this.cmp(e);
        };
        g.exponent = function() {
            return S(this);
        };
        g.greaterThan = g.gt = function(e) {
            return this.cmp(e) > 0;
        };
        g.greaterThanOrEqualTo = g.gte = function(e) {
            return this.cmp(e) >= 0;
        };
        g.isInteger = g.isint = function() {
            return this.e > this.d.length - 2;
        };
        g.isNegative = g.isneg = function() {
            return this.s < 0;
        };
        g.isPositive = g.ispos = function() {
            return this.s > 0;
        };
        g.isZero = function() {
            return this.s === 0;
        };
        g.lessThan = g.lt = function(e) {
            return this.cmp(e) < 0;
        };
        g.lessThanOrEqualTo = g.lte = function(e) {
            return this.cmp(e) < 1;
        };
        g.logarithm = g.log = function(e) {
            let t;
            const _this = this;
            const constructor = _this.constructor;
            const r_precision = constructor.precision;
            const s = r_precision + 5;
            if (e === undefined) {
                e = new constructor(10);
            } else {
                e = new constructor(e);
                if (e.s < 1 || e.eq(d)) {
                    throw Error(`${a}NaN`);
                }
            }
            if (_this.s < 1) {
                throw Error(a + (_this.s ? `NaN` : `-Infinity`));
            }
            if (_this.eq(d)) {
                return new constructor(0);
            }
            i = false;
            t = b(T(_this, s), T(e, s), s);
            i = true;
            return D(t, r_precision);
        };
        g.minus = g.sub = function(e) {
            const _this = this;
            e = new _this.constructor(e);
            if (_this.s == e.s) {
                return O(_this, e);
            }
            return _(_this, (e.s = -e.s, e));
        };
        g.modulo = g.mod = function(e) {
            let t;
            const _this = this;
            const constructor = _this.constructor;
            const r_precision = constructor.precision;
            e = new constructor(e);
            if (!e.s) {
                throw Error(`${a}NaN`);
            }
            if (_this.s) {
                i = false;
                t = b(_this, e, 0, 1).times(e);
                i = true;
                return _this.minus(t);
            }
            return D(new constructor(_this), r_precision);
        };
        g.naturalExponential = g.exp = function() {
            return x(this);
        };
        g.naturalLogarithm = g.ln = function() {
            return T(this);
        };
        g.negated = g.neg = function() {
            const e = new this.constructor(this);
            e.s = -e.s || 0;
            return e;
        };
        g.plus = g.add = function(e) {
            const _this = this;
            e = new _this.constructor(e);
            if (_this.s == e.s) {
                return _(_this, e);
            }
            return O(_this, (e.s = -e.s, e));
        };
        g.precision = g.sd = function(e) {
            let t;
            let n;
            let r;
            const _this = this;
            if (e !== undefined && e !== !!e && e !== 1 && e !== 0) {
                throw Error(o + e);
            }
            t = S(_this) + 1;
            r = _this.d.length - 1;
            n = r * p + 1;
            r = _this.d[r];
            if (r) {
                for(; r % 10 == 0; r /= 10){
                    n--;
                }
                for(r = _this.d[0]; r >= 10; r /= 10){
                    n++;
                }
            }
            if (e && t > n) {
                return t;
            }
            return n;
        };
        g.squareRoot = g.sqrt = function() {
            let e;
            let t;
            let n;
            let r;
            let o;
            let s;
            let l;
            const _this = this;
            const constructor = _this.constructor;
            if (_this.s < 1) {
                if (!_this.s) {
                    return new constructor(0);
                }
                throw Error(`${a}NaN`);
            }
            e = S(_this);
            i = false;
            o = Math.sqrt(+_this);
            if (o == 0 || o == Infinity) {
                t = y(_this.d);
                if ((t.length + e) % 2 == 0) {
                    t += `0`;
                }
                o = Math.sqrt(t);
                e = Math.floor((e + 1) / 2) - (e < 0 || e % 2);
                if (o == Infinity) {
                    t = `5e${e}`;
                } else {
                    t = o.toExponential();
                    t = t.slice(0, t.indexOf(`e`) + 1) + e;
                }
                r = new constructor(t);
            } else {
                r = new constructor(o.toString());
            }
            n = constructor.precision;
            for(o = l = n + 3;;){
                s = r;
                r = s.plus(b(_this, s, l + 2)).times(0.5);
                if (y(s.d).slice(0, l) === (t = y(r.d)).slice(0, l)) {
                    t = t.slice(l - 3, l + 1);
                    if (o == l && t == `4999`) {
                        D(s, n + 1, 0);
                        if (s.times(s).eq(_this)) {
                            r = s;
                            break;
                        }
                    } else if (t != `9999`) {
                        break;
                    }
                    l += 4;
                }
            }
            i = true;
            return D(r, n);
        };
        g.times = g.mul = function(e) {
            let t;
            let n;
            let r;
            let a;
            let o;
            let s;
            let c;
            let l;
            let u;
            const _this = this;
            const constructor = _this.constructor;
            let m = _this.d;
            let h = (e = new constructor(e)).d;
            if (!_this.s || !e.s) {
                return new constructor(0);
            }
            e.s *= _this.s;
            n = _this.e + e.e;
            l = m.length;
            u = h.length;
            if (l < u) {
                o = m;
                m = h;
                h = o;
                s = l;
                l = u;
                u = s;
            }
            o = [];
            s = l + u;
            for(r = s; r--;){
                o.push(0);
            }
            for(r = u; --r >= 0;){
                t = 0;
                for(a = l + r; a > r;){
                    c = o[a] + h[r] * m[a - r - 1] + t;
                    o[a--] = c % f | 0;
                    t = c / f | 0;
                }
                o[a] = (o[a] + t) % f | 0;
            }
            while(!o[--s]){
                o.pop();
            }
            if (t) {
                ++n;
            } else {
                o.shift();
            }
            e.d = o;
            e.e = n;
            if (i) {
                return D(e, constructor.precision);
            }
            return e;
        };
        g.toDecimalPlaces = g.todp = function(e, t) {
            let r = this;
            const r_constructor = r.constructor;
            r = new r_constructor(r);
            if (e === undefined) {
                return r;
            }
            v(e, 0, n);
            if (t === undefined) {
                t = r_constructor.rounding;
            } else {
                v(t, 0, 8);
            }
            return D(r, e + S(r) + 1, t);
        };
        g.toExponential = function(e, t) {
            let r;
            let i = this;
            const i_constructor = i.constructor;
            if (e === undefined) {
                r = k(i, true);
            } else {
                v(e, 0, n);
                if (t === undefined) {
                    t = i_constructor.rounding;
                } else {
                    v(t, 0, 8);
                }
                i = D(new i_constructor(i), e + 1, t);
                r = k(i, true, e + 1);
            }
            return r;
        };
        g.toFixed = function(e, t) {
            let r;
            let i;
            const _this = this;
            const constructor = _this.constructor;
            if (e === undefined) {
                return k(_this);
            }
            v(e, 0, n);
            if (t === undefined) {
                t = constructor.rounding;
            } else {
                v(t, 0, 8);
            }
            i = D(new constructor(_this), e + S(_this) + 1, t);
            r = k(i.abs(), false, e + S(i) + 1);
            if (_this.isneg() && !_this.isZero()) {
                return `-${r}`;
            }
            return r;
        };
        g.toInteger = g.toint = function() {
            const _this = this;
            const constructor = _this.constructor;
            return D(new constructor(_this), S(_this) + 1, constructor.rounding);
        };
        g.toNumber = function() {
            return +this;
        };
        g.toPower = g.pow = function(e) {
            let t;
            let n;
            let r;
            let o;
            let s;
            let l;
            let u = this;
            const u_constructor = u.constructor;
            const h = 12;
            const g = +(e = new u_constructor(e));
            if (!e.s) {
                return new u_constructor(d);
            }
            u = new u_constructor(u);
            if (!u.s) {
                if (e.s < 1) {
                    throw Error(`${a}Infinity`);
                }
                return u;
            }
            if (u.eq(d)) {
                return u;
            }
            r = u_constructor.precision;
            if (e.eq(d)) {
                return D(u, r);
            }
            t = e.e;
            n = e.d.length - 1;
            l = t >= n;
            s = u.s;
            if (!l) {
                if (s < 0) {
                    throw Error(`${a}NaN`);
                }
            } else if ((n = g < 0 ? -g : g) <= m) {
                o = new u_constructor(d);
                t = Math.ceil(r / p + 4);
                for(i = false; n % 2 && (o = o.times(u), A(o.d, t)), n = Math.floor(n / 2), n !== 0;){
                    u = u.times(u);
                    A(u.d, t);
                }
                i = true;
                if (e.s < 0) {
                    return new u_constructor(d).div(o);
                }
                return D(o, r);
            }
            s = s < 0 && e.d[Math.max(t, n)] & 1 ? -1 : 1;
            u.s = 1;
            i = false;
            o = e.times(T(u, r + h));
            i = true;
            o = x(o);
            o.s = s;
            return o;
        };
        g.toPrecision = function(e, t) {
            let r;
            let i;
            let a = this;
            const a_constructor = a.constructor;
            if (e === undefined) {
                r = S(a);
                i = k(a, r <= a_constructor.toExpNeg || r >= a_constructor.toExpPos);
            } else {
                v(e, 1, n);
                if (t === undefined) {
                    t = a_constructor.rounding;
                } else {
                    v(t, 0, 8);
                }
                a = D(new a_constructor(a), e, t);
                r = S(a);
                i = k(a, e <= r || r <= a_constructor.toExpNeg, e);
            }
            return i;
        };
        g.toSignificantDigits = g.tosd = function(e, t) {
            const _this = this;
            const constructor = _this.constructor;
            if (e === undefined) {
                e = constructor.precision;
                t = constructor.rounding;
            } else {
                v(e, 1, n);
                if (t === undefined) {
                    t = constructor.rounding;
                } else {
                    v(t, 0, 8);
                }
            }
            return D(new constructor(_this), e, t);
        };
        g.toString = g.valueOf = g.val = g.toJSON = function() {
            const _this = this;
            const t = S(_this);
            const constructor = _this.constructor;
            return k(_this, t <= constructor.toExpNeg || t >= constructor.toExpPos);
        };
        function _(_this, t) {
            let n;
            let r;
            let a;
            let o;
            let s;
            let c;
            let l;
            let u;
            const e_constructor = _this.constructor;
            const d_precision = e_constructor.precision;
            if (!_this.s || !t.s) {
                if (!t.s) {
                    t = new e_constructor(_this);
                }
                if (i) {
                    return D(t, d_precision);
                }
                return t;
            }
            l = _this.d;
            u = t.d;
            s = _this.e;
            a = t.e;
            l = l.slice();
            o = s - a;
            if (o) {
                if (o < 0) {
                    r = l;
                    o = -o;
                    c = u.length;
                } else {
                    r = u;
                    a = s;
                    c = l.length;
                }
                s = Math.ceil(d_precision / p);
                c = s > c ? s + 1 : c + 1;
                if (o > c) {
                    o = c;
                    r.length = 1;
                }
                r.reverse();
                while(o--){
                    r.push(0);
                }
                r.reverse();
            }
            c = l.length;
            o = u.length;
            if (c - o < 0) {
                o = c;
                r = u;
                u = l;
                l = r;
            }
            for(n = 0; o;){
                n = (l[--o] = l[o] + u[o] + n) / f | 0;
                l[o] %= f;
            }
            if (n) {
                l.unshift(n);
                ++a;
            }
            for(c = l.length; l[--c] == 0;){
                l.pop();
            }
            t.d = l;
            t.e = a;
            if (i) {
                return D(t, d_precision);
            }
            return t;
        }
        function v(e, t, n) {
            if (e !== ~~e || e < t || e > n) {
                throw Error(o + e);
            }
        }
        function y(e) {
            let t;
            let n;
            let r;
            const i = e.length - 1;
            let a = ``;
            let o = e[0];
            if (i > 0) {
                a += o;
                for(t = 1; t < i; t++){
                    r = `${e[t]}`;
                    n = p - r.length;
                    if (n) {
                        a += w(n);
                    }
                    a += r;
                }
                o = e[t];
                r = `${o}`;
                n = p - r.length;
                if (n) {
                    a += w(n);
                }
            } else if (o === 0) {
                return `0`;
            }
            while(o % 10 == 0){
                o /= 10;
            }
            return a + o;
        }
        var b = (()=>{
            function e(e, t) {
                let n;
                let r = 0;
                let e_length = e.length;
                for(e = e.slice(); e_length--;){
                    n = e[e_length] * t + r;
                    e[e_length] = n % f | 0;
                    r = n / f | 0;
                }
                if (r) {
                    e.unshift(r);
                }
                return e;
            }
            function t(e, t, n, r) {
                let i;
                let a;
                if (n != r) {
                    a = n > r ? 1 : -1;
                } else {
                    for(i = a = 0; i < n; i++){
                        if (e[i] != t[i]) {
                            a = e[i] > t[i] ? 1 : -1;
                            break;
                        }
                    }
                }
                return a;
            }
            function n(e, t, n) {
                let r = 0;
                while(n--){
                    e[n] -= r;
                    r = +(e[n] < t[n]);
                    e[n] = r * f + e[n] - t[n];
                }
                while(!e[0] && e.length > 1){
                    e.shift();
                }
            }
            return function(r, i, o, s) {
                let c;
                let l;
                let u;
                let d;
                let m;
                let h;
                let g;
                let _;
                let v;
                let y;
                let b;
                let x;
                let C;
                let w;
                let T;
                let E;
                let O;
                let k;
                const r_constructor = r.constructor;
                const j = r.s == i.s ? 1 : -1;
                let M = r.d;
                let N = i.d;
                if (!r.s) {
                    return new r_constructor(r);
                }
                if (!i.s) {
                    throw Error(`${a}Division by zero`);
                }
                l = r.e - i.e;
                O = N.length;
                T = M.length;
                g = new r_constructor(j);
                _ = g.d = [];
                for(u = 0; N[u] == (M[u] || 0);){
                    ++u;
                }
                if (N[u] > (M[u] || 0)) {
                    --l;
                }
                x = o == null ? o = r_constructor.precision : s ? o + (S(r) - S(i)) + 1 : o;
                if (x < 0) {
                    return new r_constructor(0);
                }
                x = x / p + 2 | 0;
                u = 0;
                if (O == 1) {
                    d = 0;
                    N = N[0];
                    x++;
                    for(; (u < T || d) && x--; u++){
                        C = d * f + (M[u] || 0);
                        _[u] = C / N | 0;
                        d = C % N | 0;
                    }
                } else {
                    d = f / (N[0] + 1) | 0;
                    if (d > 1) {
                        N = e(N, d);
                        M = e(M, d);
                        O = N.length;
                        T = M.length;
                    }
                    w = O;
                    v = M.slice(0, O);
                    for(y = v.length; y < O;){
                        v[y++] = 0;
                    }
                    k = N.slice();
                    k.unshift(0);
                    E = N[0];
                    if (N[1] >= f / 2) {
                        ++E;
                    }
                    do {
                        d = 0;
                        c = t(N, v, O, y);
                        if (c < 0) {
                            b = v[0];
                            if (O != y) {
                                b = b * f + (v[1] || 0);
                            }
                            d = b / E | 0;
                            if (d > 1) {
                                if (d >= f) {
                                    d = f - 1;
                                }
                                m = e(N, d);
                                h = m.length;
                                y = v.length;
                                c = t(m, v, h, y);
                                if (c == 1) {
                                    d--;
                                    n(m, O < h ? k : N, h);
                                }
                            } else {
                                if (d == 0) {
                                    d = 1;
                                    c = 1;
                                }
                                m = N.slice();
                            }
                            h = m.length;
                            if (h < y) {
                                m.unshift(0);
                            }
                            n(v, m, y);
                            if (c == -1) {
                                y = v.length;
                                c = t(N, v, O, y);
                                if (c < 1) {
                                    d++;
                                    n(v, O < y ? k : N, y);
                                }
                            }
                            y = v.length;
                        } else if (c === 0) {
                            d++;
                            v = [
                                0
                            ];
                        }
                        _[u++] = d;
                        if (c && v[0]) {
                            v[y++] = M[w] || 0;
                        } else {
                            v = [
                                M[w]
                            ];
                            y = 1;
                        }
                    }while ((w++ < T || v[0] !== undefined) && x--)
                }
                if (!_[0]) {
                    _.shift();
                }
                g.e = l;
                return D(g, s ? o + S(g) + 1 : o);
            };
        })();
        function x(e, t) {
            let n;
            let r;
            let a;
            let o;
            let c;
            let u;
            let f = 0;
            let p = 0;
            const e_constructor = e.constructor;
            const m_precision = e_constructor.precision;
            if (S(e) > 16) {
                throw Error(s + S(e));
            }
            if (!e.s) {
                return new e_constructor(d);
            }
            if (t == null) {
                i = false;
                u = m_precision;
            } else {
                u = t;
            }
            for(c = new e_constructor(0.03125); e.abs().gte(0.1);){
                e = e.times(c);
                p += 5;
            }
            r = Math.log(2 ** p) / Math.LN10 * 2 + 5 | 0;
            u += r;
            n = a = o = new e_constructor(d);
            for(e_constructor.precision = u;;){
                a = D(a.times(e), u);
                n = n.times(++f);
                c = o.plus(b(a, n, u));
                if (y(c.d).slice(0, u) === y(o.d).slice(0, u)) {
                    while(p--){
                        o = D(o.times(o), u);
                    }
                    e_constructor.precision = m_precision;
                    if (t == null) {
                        i = true;
                        return D(o, m_precision);
                    }
                    return o;
                }
                o = c;
            }
        }
        function S(e) {
            let t = e.e * p;
            for(let n = e.d[0]; n >= 10; n /= 10){
                t++;
            }
            return t;
        }
        function C(e, t, n) {
            if (t > e.LN10.sd()) {
                i = true;
                if (n) {
                    e.precision = n;
                }
                throw Error(`${a}LN10 precision limit exceeded`);
            }
            return D(new e(e.LN10), t);
        }
        function w(e) {
            let t = ``;
            while(e--){
                t += `0`;
            }
            return t;
        }
        function T(e, t) {
            let n;
            let r;
            let o;
            let s;
            let c;
            let l;
            let u;
            let f;
            let p;
            let m = 1;
            const h = 10;
            let g = e;
            const { d: d_1, constructor } = g;
            const constructor_precision = constructor.precision;
            if (g.s < 1) {
                throw Error(a + (g.s ? `NaN` : `-Infinity`));
            }
            if (g.eq(d)) {
                return new constructor(0);
            }
            if (t == null) {
                i = false;
                f = constructor_precision;
            } else {
                f = t;
            }
            if (g.eq(10)) {
                t ?? (i = true);
                return C(constructor, f);
            }
            f += h;
            constructor.precision = f;
            n = y(d_1);
            r = n.charAt(0);
            s = S(g);
            if (Math.abs(s) < 1500000000000000) {
                while(r < 7 && r != 1 || r == 1 && n.charAt(1) > 3){
                    g = g.times(e);
                    n = y(g.d);
                    r = n.charAt(0);
                    m++;
                }
                s = S(g);
                if (r > 1) {
                    g = new constructor(`0.${n}`);
                    s++;
                } else {
                    g = new constructor(`${r}.${n.slice(1)}`);
                }
            } else {
                u = C(constructor, f + 2, constructor_precision).times(`${s}`);
                g = T(new constructor(`${r}.${n.slice(1)}`), f - h).plus(u);
                constructor.precision = constructor_precision;
                if (t == null) {
                    i = true;
                    return D(g, constructor_precision);
                }
                return g;
            }
            l = c = g = b(g.minus(d), g.plus(d), f);
            p = D(g.times(g), f);
            for(o = 3;;){
                c = D(c.times(p), f);
                u = l.plus(b(c, new constructor(o), f));
                if (y(u.d).slice(0, f) === y(l.d).slice(0, f)) {
                    l = l.times(2);
                    if (s !== 0) {
                        l = l.plus(C(constructor, f + 2, constructor_precision).times(`${s}`));
                    }
                    l = b(l, new constructor(m), f);
                    constructor.precision = constructor_precision;
                    if (t == null) {
                        i = true;
                        return D(l, constructor_precision);
                    }
                    return l;
                }
                l = u;
                o += 2;
            }
        }
        function E(_this, t) {
            let n;
            let r;
            let a;
            if ((n = t.indexOf(`.`)) > -1) {
                t = t.replace(`.`, ``);
            }
            if ((r = t.search(/e/i)) > 0) {
                if (n < 0) {
                    n = r;
                }
                n += +t.slice(r + 1);
                t = t.substring(0, r);
            } else if (n < 0) {
                n = t.length;
            }
            for(r = 0; t.charCodeAt(r) === 48;){
                ++r;
            }
            for(a = t.length; t.charCodeAt(a - 1) === 48;){
                --a;
            }
            t = t.slice(r, a);
            if (t) {
                a -= r;
                n = n - r - 1;
                _this.e = Math.floor(n / p);
                _this.d = [];
                r = (n + 1) % p;
                if (n < 0) {
                    r += p;
                }
                if (r < a) {
                    if (r) {
                        _this.d.push(+t.slice(0, r));
                    }
                    for(a -= p; r < a;){
                        _this.d.push(+t.slice(r, r += p));
                    }
                    t = t.slice(r);
                    r = p - t.length;
                } else {
                    r -= a;
                }
                while(r--){
                    t += `0`;
                }
                _this.d.push(+t);
                if (i && (_this.e > h || _this.e < -h)) {
                    throw Error(s + n);
                }
            } else {
                _this.s = 0;
                _this.e = 0;
                _this.d = [
                    0
                ];
            }
            return _this;
        }
        function D(e, t, n) {
            let r;
            let a;
            let o;
            let u;
            let d;
            let m;
            let g;
            let _;
            const v = e.d;
            u = 1;
            for(o = v[0]; o >= 10; o /= 10){
                u++;
            }
            r = t - u;
            if (r < 0) {
                r += p;
                a = t;
                g = v[_ = 0];
            } else {
                _ = Math.ceil((r + 1) / p);
                o = v.length;
                if (_ >= o) {
                    return e;
                }
                g = o = v[_];
                for(u = 1; o >= 10; o /= 10){
                    u++;
                }
                r %= p;
                a = r - p + u;
            }
            if (n !== undefined) {
                o = 10 ** (u - a - 1);
                d = g / o % 10 | 0;
                m = t < 0 || v[_ + 1] !== undefined || g % o;
                m = n < 4 ? (d || m) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : d > 5 || d == 5 && (n == 4 || m || n == 6 && (r > 0 ? a > 0 ? g / 10 ** (u - a) : 0 : v[_ - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7));
            }
            if (t < 1 || !v[0]) {
                if (m) {
                    o = S(e);
                    v.length = 1;
                    t = t - o - 1;
                    v[0] = 10 ** ((p - t % p) % p);
                    e.e = Math.floor(-t / p) || 0;
                } else {
                    v.length = 1;
                    v[0] = e.e = e.s = 0;
                }
                return e;
            }
            if (r == 0) {
                v.length = _;
                o = 1;
                _--;
            } else {
                v.length = _ + 1;
                o = 10 ** (p - r);
                v[_] = a > 0 ? (g / 10 ** (u - a) % 10 ** a | 0) * o : 0;
            }
            if (m) {
                while(true){
                    if (_ == 0) {
                        if ((v[0] += o) == f) {
                            v[0] = 1;
                            ++e.e;
                        }
                        break;
                    } else {
                        v[_] += o;
                        if (v[_] != f) {
                            break;
                        }
                        v[_--] = 0;
                        o = 1;
                    }
                }
            }
            for(r = v.length; v[--r] === 0;){
                v.pop();
            }
            if (i && (e.e > h || e.e < -h)) {
                throw Error(s + S(e));
            }
            return e;
        }
        function O(_this, t) {
            let n;
            let r;
            let a;
            let o;
            let s;
            let c;
            let l;
            let u;
            let d;
            let m;
            const e_constructor = _this.constructor;
            const h_precision = e_constructor.precision;
            if (!_this.s || !t.s) {
                if (t.s) {
                    t.s = -t.s;
                } else {
                    t = new e_constructor(_this);
                }
                if (i) {
                    return D(t, h_precision);
                }
                return t;
            }
            l = _this.d;
            m = t.d;
            r = t.e;
            u = _this.e;
            l = l.slice();
            s = u - r;
            if (s) {
                d = s < 0;
                if (d) {
                    n = l;
                    s = -s;
                    c = m.length;
                } else {
                    n = m;
                    r = u;
                    c = l.length;
                }
                a = Math.max(Math.ceil(h_precision / p), c) + 2;
                if (s > a) {
                    s = a;
                    n.length = 1;
                }
                n.reverse();
                for(a = s; a--;){
                    n.push(0);
                }
                n.reverse();
            } else {
                a = l.length;
                c = m.length;
                d = a < c;
                if (d) {
                    c = a;
                }
                for(a = 0; a < c; a++){
                    if (l[a] != m[a]) {
                        d = l[a] < m[a];
                        break;
                    }
                }
                s = 0;
            }
            if (d) {
                n = l;
                l = m;
                m = n;
                t.s = -t.s;
            }
            c = l.length;
            for(a = m.length - c; a > 0; --a){
                l[c++] = 0;
            }
            for(a = m.length; a > s;){
                if (l[--a] < m[a]) {
                    for(o = a; o && l[--o] === 0;){
                        l[o] = f - 1;
                    }
                    --l[o];
                    l[a] += f;
                }
                l[a] -= m[a];
            }
            while(l[--c] === 0){
                l.pop();
            }
            for(; l[0] === 0; l.shift()){
                --r;
            }
            if (l[0]) {
                t.d = l;
                t.e = r;
                if (i) {
                    return D(t, h_precision);
                }
                return t;
            }
            return new e_constructor(0);
        }
        function k(e, t, n) {
            let r;
            const i = S(e);
            let a = y(e.d);
            const a_length = a.length;
            if (t) {
                if (n && (r = n - a_length) > 0) {
                    a = `${a.charAt(0)}.${a.slice(1)}${w(r)}`;
                } else if (a_length > 1) {
                    a = `${a.charAt(0)}.${a.slice(1)}`;
                }
                a = a + (i < 0 ? `e` : `e+`) + i;
            } else if (i < 0) {
                a = `0.${w(-i - 1)}${a}`;
                if (n && (r = n - a_length) > 0) {
                    a += w(r);
                }
            } else if (i >= a_length) {
                a += w(i + 1 - a_length);
                if (n && (r = n - i - 1) > 0) {
                    a = `${a}.${w(r)}`;
                }
            } else {
                if ((r = i + 1) < a_length) {
                    a = `${a.slice(0, r)}.${a.slice(r)}`;
                }
                if (n && (r = n - a_length) > 0) {
                    if (i + 1 === a_length) {
                        a += `.`;
                    }
                    a += w(r);
                }
            }
            if (e.s < 0) {
                return `-${a}`;
            }
            return a;
        }
        function A(e, t) {
            if (e.length > t) {
                e.length = t;
                return true;
            }
        }
        function j(e) {
            let t;
            let n;
            let r;
            function i(e) {
                const _this = this;
                if (!(_this instanceof i)) {
                    return new i(e);
                }
                _this.constructor = i;
                if (e instanceof i) {
                    _this.s = e.s;
                    _this.e = e.e;
                    _this.d = (e = e.d) ? e.slice() : e;
                } else {
                    if (typeof e === `number`) {
                        if (e * 0 != 0) {
                            throw Error(o + e);
                        }
                        if (e > 0) {
                            _this.s = 1;
                        } else if (e < 0) {
                            e = -e;
                            _this.s = -1;
                        } else {
                            _this.s = 0;
                            _this.e = 0;
                            _this.d = [
                                0
                            ];
                            return;
                        }
                        if (e === ~~e && e < 10000000) {
                            _this.e = 0;
                            _this.d = [
                                e
                            ];
                            return;
                        }
                        return E(_this, e.toString());
                    }
                    if (typeof e !== `string`) {
                        throw Error(o + e);
                    }
                    if (e.charCodeAt(0) === 45) {
                        e = e.slice(1);
                        _this.s = -1;
                    } else {
                        _this.s = 1;
                    }
                    if (u.test(e)) {
                        E(_this, e);
                    } else {
                        throw Error(o + e);
                    }
                }
            }
            i.prototype = g;
            i.ROUND_UP = 0;
            i.ROUND_DOWN = 1;
            i.ROUND_CEIL = 2;
            i.ROUND_FLOOR = 3;
            i.ROUND_HALF_UP = 4;
            i.ROUND_HALF_DOWN = 5;
            i.ROUND_HALF_EVEN = 6;
            i.ROUND_HALF_CEIL = 7;
            i.ROUND_HALF_FLOOR = 8;
            i.clone = j;
            i.config = i.set = M;
            if (e === undefined) {
                e = {};
            }
            if (e) {
                r = [
                    `precision`,
                    `rounding`,
                    `toExpNeg`,
                    `toExpPos`,
                    `LN10`
                ];
                for(t = 0; t < r.length;){
                    if (!e.hasOwnProperty(n = r[t++])) {
                        e[n] = this[n];
                    }
                }
            }
            i.config(e);
            return i;
        }
        function M(e) {
            if (!e || typeof e !== `object`) {
                throw Error(`${a}Object expected`);
            }
            let t;
            let r;
            let i;
            const s = [
                `precision`,
                1,
                n,
                `rounding`,
                0,
                8,
                `toExpNeg`,
                -Infinity,
                0,
                `toExpPos`,
                0,
                Infinity
            ];
            for(t = 0; t < s.length; t += 3){
                if ((i = e[r = s[t]]) !== undefined) {
                    if (Math.floor(i) === i && i >= s[t + 1] && i <= s[t + 2]) {
                        this[r] = i;
                    } else {
                        throw Error(`${o + r}: ${i}`);
                    }
                }
            }
            if ((i = e[r = `LN10`]) !== undefined) {
                if (i == Math.LN10) {
                    this[r] = new this(i);
                } else {
                    throw Error(`${o + r}: ${i}`);
                }
            }
            return this;
        }
        r = j(r);
        r.default = r.Decimal = r;
        d = new r(1);
        if (typeof define === `function` && define.amd) {
            define(function() {
                return r;
            });
        } else if (t !== undefined && t.exports) {
            t.exports = r;
        } else {
            e ||= typeof self !== "undefined" && self && self.self == self ? self : Function(`return this`)();
            e.Decimal = r;
        }
    })(n);
})());
function TH(e) {
    if (e === 0) {
        return 1;
    }
    return Math.floor(new wH.default(e).abs().log(10).toNumber()) + 1;
}
function EH(e, t, n) {
    const a = [];
    for(let r = new wH.default(e), i = 0; r.lt(t) && i < 100000;){
        a.push(r.toNumber());
        r = r.add(n);
        i++;
    }
    return a;
}
const kH = ([n, r])=>{
    var i = n;
    var a = r;
    if (n > r) {
        i = r;
        a = n;
    }
    return [
        i,
        a
    ];
};
const AH = (e, t, n)=>{
    if (e.lte(0)) {
        return new wH.default(0);
    }
    var r = TH(e.toNumber());
    var i = new wH.default(10).pow(r);
    var a = e.div(i);
    var o = r === 1 ? 0.1 : 0.05;
    var s = new wH.default(Math.ceil(a.div(o).toNumber())).add(n).mul(o).mul(i);
    if (t) {
        return new wH.default(s.toNumber());
    }
    return new wH.default(Math.ceil(s.toNumber()));
};
const jH = (e, t, n)=>{
    if (e.lte(0)) {
        return new wH.default(0);
    }
    var r = [
        1,
        2,
        2.5,
        5
    ];
    var i = e.toNumber();
    var a = Math.floor(new wH.default(i).abs().log(10).toNumber());
    var o = new wH.default(10).pow(a);
    var s = e.div(o).toNumber();
    var c = r.findIndex((e)=>e >= s - 1e-10);
    if (c === -1) {
        o = o.mul(10);
        c = 0;
    }
    c += n;
    if (c >= r.length) {
        var l = Math.floor(c / r.length);
        c %= r.length;
        o = o.mul(new wH.default(10).pow(l));
    }
    var u = r[c] ?? 1;
    var d = new wH.default(u).mul(o);
    if (t) {
        return d;
    }
    return new wH.default(Math.ceil(d.toNumber()));
};
const Gie = (e, t, n)=>{
    var r = new wH.default(1);
    var i = new wH.default(e);
    if (!i.isint() && n) {
        var a = Math.abs(e);
        if (a < 1) {
            r = new wH.default(10).pow(TH(e) - 1);
            i = new wH.default(Math.floor(i.div(r).toNumber())).mul(r);
        } else if (a > 1) {
            i = new wH.default(Math.floor(e));
        }
    } else {
        if (e === 0) {
            i = new wH.default(Math.floor((t - 1) / 2));
        } else if (!n) {
            i = new wH.default(Math.floor(e));
        }
    }
    var o = Math.floor((t - 1) / 2);
    var s = [];
    for(var c = 0; c < t; c++){
        s.push(i.add(new wH.default(c - o).mul(r)).toNumber());
    }
    return s;
};
const MH = function(e, t, n, r, i = 0, a = AH) {
    if (!Number.isFinite((t - e) / (n - 1))) {
        return {
            step: new wH.default(0),
            tickMin: new wH.default(0),
            tickMax: new wH.default(0)
        };
    }
    const o = a(new wH.default(t).sub(e).div(n - 1), r, i);
    let s;
    if (e <= 0 && t >= 0) {
        s = new wH.default(0);
    } else {
        s = new wH.default(e).add(t).div(2);
        s = s.sub(new wH.default(s).mod(o));
    }
    let c = Math.ceil(s.sub(e).div(o).toNumber());
    let l = Math.ceil(new wH.default(t).sub(s).div(o).toNumber());
    const u = c + l + 1;
    if (u > n) {
        return MH(e, t, n, r, i + 1, a);
    }
    if (u < n) {
        l = t > 0 ? l + (n - u) : l;
        c = t > 0 ? c : c + (n - u);
    }
    return {
        step: o,
        tickMin: s.sub(new wH.default(c).mul(o)),
        tickMax: s.add(new wH.default(l).mul(o))
    };
};
const NH = function([n, r], i = 6, a = true, o = `auto`) {
    const s = Math.max(i, 2);
    const [l, u] = kH([
        n,
        r
    ]);
    if (l === -Infinity || u === Infinity) {
        const d = u === Infinity ? [
            l,
            ...Array(i - 1).fill(Infinity)
        ] : [
            ...Array(i - 1).fill(-Infinity),
            u
        ];
        if (n > r) {
            return d.reverse();
        }
        return d;
    }
    if (l === u) {
        return Gie(l, i, a);
    }
    const f = MH(l, u, s, a, 0, o === `snap125` ? jH : AH);
    const { step, tickMin, tickMax } = f;
    const g = EH(tickMin, tickMax.add(new wH.default(0.1).mul(step)), step);
    if (n > r) {
        return g.reverse();
    }
    return g;
};
const PH = function([r, i], tickCount, a = true, o = `auto`) {
    const [c, l] = kH([
        r,
        i
    ]);
    if (c === -Infinity || l === Infinity) {
        return [
            r,
            i
        ];
    }
    if (c === l) {
        return [
            c
        ];
    }
    const u = o === `snap125` ? jH : AH;
    const d = Math.max(tickCount, 2);
    const f = u(new wH.default(l).sub(c).div(d - 1), a, 0);
    let p = [
        ...EH(new wH.default(c), new wH.default(l), f),
        l
    ];
    if (a === false) {
        p = p.map((e)=>Math.round(e));
        const m = p.length - 1;
        if (m > 0 && p[m] === p[m - 1]) {
            p = p.slice(0, m);
        }
    }
    if (r > i) {
        return p.reverse();
    }
    return p;
};
const FH = (e)=>e.rootProps.maxBarSize;
const Kie = (e)=>e.rootProps.barGap;
const IH = (e)=>e.rootProps.barCategoryGap;
const qie = (e)=>e.rootProps.barSize;
const LH = (e)=>e.rootProps.stackOffset;
const RH = (e)=>e.rootProps.reverseStackOrder;
const zH = (e)=>e.options.chartName;
const BH = (e)=>e.rootProps.syncId;
const VH = (e)=>e.rootProps.syncMethod;
const HH = (e)=>e.options.eventEmitter;
const UH = {
    grid: -100,
    barBackground: -50,
    area: 100,
    cursorRectangle: 200,
    bar: 300,
    line: 400,
    axis: 500,
    scatter: 600,
    activeBar: 1000,
    cursorLine: 1100,
    activeDot: 1200,
    label: 2000
};
const WH = {
    allowDecimals: false,
    allowDuplicatedCategory: true,
    allowDataOverflow: false,
    angle: 0,
    angleAxisId: 0,
    axisLine: true,
    axisLineType: `polygon`,
    cx: 0,
    cy: 0,
    hide: false,
    includeHidden: false,
    label: false,
    niceTicks: `auto`,
    orientation: `outer`,
    reversed: false,
    scale: `auto`,
    tick: true,
    tickLine: true,
    tickSize: 8,
    type: `auto`,
    zIndex: UH.axis
};
const GH = {
    allowDataOverflow: false,
    allowDecimals: false,
    allowDuplicatedCategory: true,
    angle: 0,
    axisLine: true,
    includeHidden: false,
    hide: false,
    niceTicks: `auto`,
    label: false,
    orientation: `right`,
    radiusAxisId: 0,
    reversed: false,
    scale: `auto`,
    stroke: `#ccc`,
    tick: true,
    tickCount: 5,
    tickLine: true,
    type: `auto`,
    zIndex: UH.axis
};
const KH = (e, t)=>{
    if (e && t) {
        if (e != null && e.reversed) {
            return [
                t[1],
                t[0]
            ];
        }
        return t;
    }
};
function qH(e, t, type) {
    if (type !== `auto`) {
        return type;
    }
    if (e != null) {
        if (Lz(e, t)) {
            return `category`;
        }
        return `number`;
    }
}
const XH = {
    allowDataOverflow: WH.allowDataOverflow,
    allowDecimals: WH.allowDecimals,
    allowDuplicatedCategory: false,
    dataKey: undefined,
    domain: undefined,
    id: WH.angleAxisId,
    includeHidden: false,
    name: undefined,
    reversed: WH.reversed,
    scale: WH.scale,
    tick: WH.tick,
    tickCount: undefined,
    ticks: undefined,
    type: WH.type,
    unit: undefined,
    niceTicks: `auto`
};
const ZH = {
    allowDataOverflow: GH.allowDataOverflow,
    allowDecimals: GH.allowDecimals,
    allowDuplicatedCategory: GH.allowDuplicatedCategory,
    dataKey: undefined,
    domain: undefined,
    id: GH.radiusAxisId,
    includeHidden: GH.includeHidden,
    name: undefined,
    reversed: GH.reversed,
    scale: GH.scale,
    tick: GH.tick,
    tickCount: GH.tickCount,
    ticks: undefined,
    type: GH.type,
    unit: undefined,
    niceTicks: `auto`
};
const QH = $([
    (e, t)=>{
        if (t != null) {
            return e.polarAxis.angleAxis[t];
        }
    },
    iV
], (e, t)=>{
    if (e != null) {
        return e;
    }
    var n = qH(t, `angleAxis`, XH.type) ?? `category`;
    return {
        ...XH,
        type: n
    };
});
const $H = $([
    (e, t)=>e.polarAxis.radiusAxis[t],
    iV
], (e, t)=>{
    if (e != null) {
        return e;
    }
    var n = qH(t, `radiusAxis`, ZH.type) ?? `category`;
    return {
        ...ZH,
        type: n
    };
});
const eU = (e)=>e.polarOptions;
const tU = $([
    eB,
    tB,
    _B
], mie);
const nU = $([
    eU,
    tU
], (e, t)=>{
    if (e != null) {
        return NM(e.innerRadius, t, 0);
    }
});
const rU = $([
    eU,
    tU
], (e, t)=>{
    if (e != null) {
        return NM(e.outerRadius, t, t * 0.8);
    }
});
const iU = $([
    eU
], (e)=>{
    if (e == null) {
        return [
            0,
            0
        ];
    }
    return [
        e.startAngle,
        e.endAngle
    ];
});
$([
    QH,
    iU
], KH);
const aU = $([
    tU,
    nU,
    rU
], (e, t, n)=>{
    if (e != null && t != null && n != null) {
        return [
            t,
            n
        ];
    }
});
$([
    $H,
    aU
], KH);
const oU = $([
    tV,
    eU,
    nU,
    rU,
    eB,
    tB
], (e, t, innerRadius, outerRadius, i, a)=>{
    if (!(e !== `centric` && e !== `radial` || t == null || innerRadius == null || outerRadius == null)) {
        var o = t.cx;
        var s = t.cy;
        var startAngle = t.startAngle;
        var endAngle = t.endAngle;
        return {
            cx: NM(o, i, i / 2),
            cy: NM(s, a, a / 2),
            innerRadius,
            outerRadius,
            startAngle,
            endAngle,
            clockWise: false
        };
    }
});
const sU = (e, t)=>t;
const cU = (e, t, n)=>n;
function lU(e) {
    return e?.id;
}
function uU(e, { chartData = [] }, { allowDuplicatedCategory, dataKey }) {
    const map = new Map;
    e.forEach((e)=>{
        var t = e.data ?? chartData;
        if (t != null && t.length !== 0) {
            var n = lU(e);
            t.forEach((t, r)=>{
                var i = dataKey == null || allowDuplicatedCategory ? r : String(Fz(t, dataKey, null));
                var c = Fz(t, e.dataKey, 0);
                var l = map.has(i) ? map.get(i) : {};
                Object.assign(l, {
                    [n]: c
                });
                map.set(i, l);
            });
        }
    });
    return Array.from(map.values());
}
function dU(e) {
    return `stackId` in e && e.stackId != null && e.dataKey != null;
}
const fU = (e, t)=>{
    if (e === t) {
        return true;
    }
    if (e == null || t == null) {
        return false;
    }
    return e[0] === t[0] && e[1] === t[1];
};
function pU(e, t) {
    if (Array.isArray(e) && Array.isArray(t) && e.length === 0 && t.length === 0) {
        return true;
    }
    return e === t;
}
function mU(e, t) {
    if (e.length === t.length) {
        for(let n = 0; n < e.length; n++){
            if (e[n] !== t[n]) {
                return false;
            }
        }
        return true;
    }
    return false;
}
const hU = (e)=>{
    var t = tV(e);
    if (t === `horizontal`) {
        return `xAxis`;
    }
    if (t === `vertical`) {
        return `yAxis`;
    }
    if (t === `centric`) {
        return `angleAxis`;
    }
    return `radiusAxis`;
};
const gU = (e)=>e.tooltip.settings.axisId;
function _U(e) {
    if (e != null) {
        const { ticks, bandwidth } = e;
        const r = e.range();
        const i = [
            Math.min(...r),
            Math.max(...r)
        ];
        return {
            domain: ()=>e.domain(),
            range: ((e)=>{
                function t() {
                    return e.apply(this, arguments);
                }
                t.toString = function() {
                    return e.toString();
                };
                return t;
            })(()=>i),
            rangeMin: ()=>i[0],
            rangeMax: ()=>i[1],
            isInRange (e) {
                const t = i[0];
                const n = i[1];
                if (t <= n) {
                    return e >= t && e <= n;
                }
                return e >= n && e <= t;
            },
            bandwidth: bandwidth ? ()=>bandwidth.call(e) : undefined,
            ticks: ticks ? (n)=>ticks.call(e, n) : undefined,
            map: (t, n)=>{
                var r = e(t);
                if (r != null) {
                    if (e.bandwidth && n != null && n.position) {
                        var i = e.bandwidth();
                        switch(n.position){
                            case `middle`:
                                r += i / 2;
                                break;
                            case `end`:
                                r += i;
                        }
                    }
                    return r;
                }
            }
        };
    }
}
const vU = (e, t)=>{
    if (t != null) {
        switch(e){
            case `linear`:
                if (!xH(t)) {
                    var n;
                    var r;
                    for (var a of t){
                        if (Oz(a)) {
                            if (n === undefined || a < n) {
                                n = a;
                            }
                            if (r === undefined || a > r) {
                                r = a;
                            }
                        }
                    }
                    if (n !== undefined && r !== undefined) {
                        return [
                            n,
                            r
                        ];
                    }
                    return undefined;
                }
                return t;
            default:
                return t;
        }
    }
};
function yU(e, t) {
    if (e == null || t == null) {
        return NaN;
    }
    if (e < t) {
        return -1;
    }
    if (e > t) {
        return 1;
    }
    if (e >= t) {
        return 0;
    }
    return NaN;
}
function bU(e, t) {
    if (e == null || t == null) {
        return NaN;
    }
    if (t < e) {
        return -1;
    }
    if (t > e) {
        return 1;
    }
    if (t >= e) {
        return 0;
    }
    return NaN;
}
function xU(e) {
    let t;
    let n;
    let r;
    if (e.length === 2) {
        t = e === yU || e === bU ? e : SU;
        n = e;
        r = e;
    } else {
        t = yU;
        n = (t, n)=>yU(e(t), n);
        r = (t, n)=>e(t) - n;
    }
    function i(e, r, i = 0, a = e.length) {
        if (i < a) {
            if (t(r, r) !== 0) {
                return a;
            }
            do {
                let t = i + a >>> 1;
                if (n(e[t], r) < 0) {
                    i = t + 1;
                } else {
                    a = t;
                }
            }while (i < a)
        }
        return i;
    }
    function right(e, r, i = 0, a = e.length) {
        if (i < a) {
            if (t(r, r) !== 0) {
                return a;
            }
            do {
                let t = i + a >>> 1;
                if (n(e[t], r) <= 0) {
                    i = t + 1;
                } else {
                    a = t;
                }
            }while (i < a)
        }
        return i;
    }
    function o(e, t, n = 0, a = e.length) {
        let o = i(e, t, n, a - 1);
        if (o > n && r(e[o - 1], t) > -r(e[o], t)) {
            return o - 1;
        }
        return o;
    }
    return {
        left: i,
        center: o,
        right
    };
}
function SU() {
    return 0;
}
function CU(e) {
    if (e === null) {
        return NaN;
    }
    return +e;
}
function* wU(e, t) {
    if (t === undefined) {
        for (let t of e){
            if (t != null && (t = +t) >= t) {
                yield t;
            }
        }
    } else {
        let n = -1;
        for (let r of e){
            if ((r = t(r, ++n, e)) != null && (r = +r) >= r) {
                yield r;
            }
        }
    }
}
const TU = xU(yU);
const TU_right = TU.right;
TU.left;
xU(CU).center;
class DU extends Map {
    constructor(e, t = jU){
        super();
        Object.defineProperties(this, {
            _intern: {
                value: new Map
            },
            _key: {
                value: t
            }
        });
        if (e != null) {
            for (let [t, n] of e){
                this.set(t, n);
            }
        }
    }
    get(e) {
        return super.get(OU(this, e));
    }
    has(e) {
        return super.has(OU(this, e));
    }
    set(e, t) {
        return super.set(kU(this, e), t);
    }
    delete(e) {
        return super.delete(AU(this, e));
    }
}
function OU({ _intern, _key }, n) {
    let r = _key(n);
    if (_intern.has(r)) {
        return _intern.get(r);
    }
    return n;
}
function kU({ _intern, _key }, n) {
    let r = _key(n);
    if (_intern.has(r)) {
        return _intern.get(r);
    }
    _intern.set(r, n);
    return n;
}
function AU({ _intern, _key }, n) {
    let r = _key(n);
    if (_intern.has(r)) {
        n = _intern.get(r);
        _intern.delete(r);
    }
    return n;
}
function jU(e) {
    if (typeof e === `object` && e) {
        return e.valueOf();
    }
    return e;
}
function MU(e = yU) {
    if (e === yU) {
        return NU;
    }
    if (typeof e !== `function`) {
        throw TypeError(`compare is not a function`);
    }
    return (t, n)=>{
        let r = e(t, n);
        if (r || r === 0) {
            return r;
        }
        return (e(n, n) === 0) - (e(t, t) === 0);
    };
}
function NU(e, t) {
    return (e == null || !(e >= e)) - (t == null || !(t >= t)) || (e < t ? -1 : +(e > t));
}
Array.prototype.slice;
const PU = Math.sqrt(50);
const FU = Math.sqrt(10);
const IU = Math.sqrt(2);
function LU(e, t, n) {
    let r = (t - e) / Math.max(0, n);
    let i = Math.floor(Math.log10(r));
    let a = r / 10 ** i;
    let o = a >= PU ? 10 : a >= FU ? 5 : a >= IU ? 2 : 1;
    let s;
    let c;
    let l;
    if (i < 0) {
        l = 10 ** -i / o;
        s = Math.round(e * l);
        c = Math.round(t * l);
        if (s / l < e) {
            ++s;
        }
        if (c / l > t) {
            --c;
        }
        l = -l;
    } else {
        l = 10 ** i * o;
        s = Math.round(e / l);
        c = Math.round(t / l);
        if (s * l < e) {
            ++s;
        }
        if (c * l > t) {
            --c;
        }
    }
    if (c < s && n >= 0.5 && n < 2) {
        return LU(e, t, n * 2);
    }
    return [
        s,
        c,
        l
    ];
}
function RU(e, t, n) {
    t = +t;
    e = +e;
    n = +n;
    if (!(n > 0)) {
        return [];
    }
    if (e === t) {
        return [
            e
        ];
    }
    let r = t < e;
    let [i, a, o] = r ? LU(t, e, n) : LU(e, t, n);
    if (!(a >= i)) {
        return [];
    }
    let s = a - i + 1;
    let c = Array(s);
    if (r) {
        if (o < 0) {
            for(let e = 0; e < s; ++e){
                c[e] = (a - e) / -o;
            }
        } else {
            for(let e = 0; e < s; ++e){
                c[e] = (a - e) * o;
            }
        }
    } else if (o < 0) {
        for(let e = 0; e < s; ++e){
            c[e] = (i + e) / -o;
        }
    } else {
        for(let e = 0; e < s; ++e){
            c[e] = (i + e) * o;
        }
    }
    return c;
}
function zU(e, t, n) {
    t = +t;
    e = +e;
    n = +n;
    return LU(e, t, n)[2];
}
function BU(e, t, n) {
    t = +t;
    e = +e;
    n = +n;
    let r = t < e;
    let i = r ? zU(t, e, n) : zU(e, t, n);
    return (r ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function VU(e, t) {
    let n;
    if (t === undefined) {
        for (let t of e){
            if (t != null && (n < t || n === undefined && t >= t)) {
                n = t;
            }
        }
    } else {
        let r = -1;
        for (let i of e){
            if ((i = t(i, ++r, e)) != null && (n < i || n === undefined && i >= i)) {
                n = i;
            }
        }
    }
    return n;
}
function HU(e, t) {
    let n;
    if (t === undefined) {
        for (let t of e){
            if (t != null && (n > t || n === undefined && t >= t)) {
                n = t;
            }
        }
    } else {
        let r = -1;
        for (let i of e){
            if ((i = t(i, ++r, e)) != null && (n > i || n === undefined && i >= i)) {
                n = i;
            }
        }
    }
    return n;
}
function UU(e, t, n = 0, r = Infinity, i) {
    t = Math.floor(t);
    n = Math.floor(Math.max(0, n));
    r = Math.floor(Math.min(e.length - 1, r));
    if (!(n <= t && t <= r)) {
        return e;
    }
    for(i = i === undefined ? NU : MU(i); r > n;){
        if (r - n > 600) {
            let a = r - n + 1;
            let o = t - n + 1;
            let s = Math.log(a);
            let c = 0.5 * Math.exp(2 * s / 3);
            let l = 0.5 * Math.sqrt(s * c * (a - c) / a) * (o - a / 2 < 0 ? -1 : 1);
            let u = Math.max(n, Math.floor(t - o * c / a + l));
            let d = Math.min(r, Math.floor(t + (a - o) * c / a + l));
            UU(e, t, u, d, i);
        }
        let a = e[t];
        let o = n;
        let s = r;
        WU(e, n, t);
        if (i(e[r], a) > 0) {
            WU(e, n, r);
        }
        while(o < s){
            WU(e, o, s);
            ++o;
            --s;
            while(i(e[o], a) < 0){
                ++o;
            }
            while(i(e[s], a) > 0){
                --s;
            }
        }
        if (i(e[n], a) === 0) {
            WU(e, n, s);
        } else {
            ++s;
            WU(e, s, r);
        }
        if (s <= t) {
            n = s + 1;
        }
        if (t <= s) {
            r = s - 1;
        }
    }
    return e;
}
function WU(e, t, n) {
    let r = e[t];
    e[t] = e[n];
    e[n] = r;
}
function GU(e, t, n) {
    e = Float64Array.from(wU(e, n));
    if ((r = e.length) && !isNaN(t = +t)) {
        if (t <= 0 || r < 2) {
            return HU(e);
        }
        if (t >= 1) {
            return VU(e);
        }
        var r;
        const i = (r - 1) * t;
        const a = Math.floor(i);
        const o = VU(UU(e, a).subarray(0, a + 1));
        return o + (HU(e.subarray(a + 1)) - o) * (i - a);
    }
}
function KU(e, t, n = CU) {
    if ((r = e.length) && !isNaN(t = +t)) {
        if (t <= 0 || r < 2) {
            return +n(e[0], 0, e);
        }
        if (t >= 1) {
            return +n(e[r - 1], r - 1, e);
        }
        var r;
        const i = (r - 1) * t;
        const a = Math.floor(i);
        const o = +n(e[a], a, e);
        return o + (+n(e[a + 1], a + 1, e) - o) * (i - a);
    }
}
function qU(e, t, n) {
    e = +e;
    t = +t;
    n = (i = arguments.length) < 2 ? (t = e, e = 0, 1) : i < 3 ? 1 : +n;
    for(var r = -1, i = Math.max(0, Math.ceil((t - e) / n)) | 0, a = Array(i); ++r < i;){
        a[r] = e + r * n;
    }
    return a;
}
function JU(e, t, n) {
    e.prototype = t.prototype = n;
    n.constructor = e;
}
function YU(e, t) {
    const n = Object.create(e.prototype);
    for(const r in t){
        n[r] = t[r];
    }
    return n;
}
function XU() {}
const ZU = 0.7;
const QU = 1 / ZU;
const $U = `\\s*([+-]?\\d+)\\s*`;
const eW = `\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*`;
const tW = `\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*`;
const nW = /^#([0-9a-f]{3,8})$/;
const rW = RegExp(`^rgb\\(${$U},${$U},${$U}\\)$`);
const iW = RegExp(`^rgb\\(${tW},${tW},${tW}\\)$`);
const aW = RegExp(`^rgba\\(${$U},${$U},${$U},${eW}\\)$`);
const oW = RegExp(`^rgba\\(${tW},${tW},${tW},${eW}\\)$`);
const sW = RegExp(`^hsl\\(${eW},${tW},${tW}\\)$`);
const cW = RegExp(`^hsla\\(${eW},${tW},${tW},${eW}\\)$`);
const lW = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074
};
JU(XU, mW, {
    copy (e) {
        return Object.assign(new this.constructor, this, e);
    },
    displayable () {
        return this.rgb().displayable();
    },
    hex: uW,
    formatHex: uW,
    formatHex8: dW,
    formatHsl,
    formatRgb: pW,
    toString: pW
});
function uW() {
    return this.rgb().formatHex();
}
function dW() {
    return this.rgb().formatHex8();
}
function formatHsl() {
    return DW(this).formatHsl();
}
function pW() {
    return this.rgb().formatRgb();
}
function mW(e) {
    let t;
    let n;
    e = `${e}`.trim().toLowerCase();
    if (t = nW.exec(e)) {
        n = t[1].length;
        t = parseInt(t[1], 16);
        switch(n){
            case 6:
                return hW(t);
            case 3:
                return new yW(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1);
            case 8:
                return gW(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255);
            case 4:
                return gW(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255);
            default:
                return null;
        }
    }
    if (t = rW.exec(e)) {
        return new yW(t[1], t[2], t[3], 1);
    }
    if (t = iW.exec(e)) {
        return new yW(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1);
    }
    if (t = aW.exec(e)) {
        return gW(t[1], t[2], t[3], t[4]);
    }
    if (t = oW.exec(e)) {
        return gW(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]);
    }
    if (t = sW.exec(e)) {
        return EW(t[1], t[2] / 100, t[3] / 100, 1);
    }
    if (t = cW.exec(e)) {
        return EW(t[1], t[2] / 100, t[3] / 100, t[4]);
    }
    if (lW.hasOwnProperty(e)) {
        return hW(lW[e]);
    }
    if (e === `transparent`) {
        return new yW(NaN, NaN, NaN, 0);
    }
    return null;
}
function hW(e) {
    return new yW(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function gW(e, t, n, r) {
    if (r <= 0) {
        n = NaN;
        t = NaN;
        e = NaN;
    }
    return new yW(e, t, n, r);
}
function _W(e) {
    if (!(e instanceof XU)) {
        e = mW(e);
    }
    if (e) {
        e = e.rgb();
        return new yW(e.r, e.g, e.b, e.opacity);
    }
    return new yW;
}
function vW(e, t, n, r) {
    if (arguments.length === 1) {
        return _W(e);
    }
    return new yW(e, t, n, r ?? 1);
}
function yW(e, t, n, r) {
    this.r = +e;
    this.g = +t;
    this.b = +n;
    this.opacity = +r;
}
JU(yW, vW, YU(XU, {
    brighter (e) {
        e = e == null ? QU : QU ** +e;
        return new yW(this.r * e, this.g * e, this.b * e, this.opacity);
    },
    darker (e) {
        e = e == null ? ZU : ZU ** +e;
        return new yW(this.r * e, this.g * e, this.b * e, this.opacity);
    },
    rgb () {
        return this;
    },
    clamp () {
        return new yW(wW(this.r), wW(this.g), wW(this.b), CW(this.opacity));
    },
    displayable () {
        return this.r >= -0.5 && this.r < 255.5 && this.g >= -0.5 && this.g < 255.5 && this.b >= -0.5 && this.b < 255.5 && this.opacity >= 0 && this.opacity <= 1;
    },
    hex: bW,
    formatHex: bW,
    formatHex8: xW,
    formatRgb: SW,
    toString: SW
}));
function bW() {
    return `#${TW(this.r)}${TW(this.g)}${TW(this.b)}`;
}
function xW() {
    return `#${TW(this.r)}${TW(this.g)}${TW(this.b)}${TW((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function SW() {
    let e = CW(this.opacity);
    return `${e === 1 ? `rgb(` : `rgba(`}${wW(this.r)}, ${wW(this.g)}, ${wW(this.b)}${e === 1 ? `)` : `, ${e})`}`;
}
function CW(opacity) {
    if (isNaN(opacity)) {
        return 1;
    }
    return Math.max(0, Math.min(1, opacity));
}
function wW(e) {
    return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function TW(e) {
    e = wW(e);
    return (e < 16 ? `0` : ``) + e.toString(16);
}
function EW(e, t, n, r) {
    if (r <= 0) {
        n = NaN;
        t = NaN;
        e = NaN;
    } else if (n <= 0 || n >= 1) {
        t = NaN;
        e = NaN;
    } else if (t <= 0) {
        e = NaN;
    }
    return new kW(e, t, n, r);
}
function DW(e) {
    if (e instanceof kW) {
        return new kW(e.h, e.s, e.l, e.opacity);
    }
    if (!(e instanceof XU)) {
        e = mW(e);
    }
    if (!e) {
        return new kW;
    }
    if (e instanceof kW) {
        return e;
    }
    e = e.rgb();
    const t = e.r / 255;
    const n = e.g / 255;
    const r = e.b / 255;
    const i = Math.min(t, n, r);
    const a = Math.max(t, n, r);
    let o = NaN;
    let s = a - i;
    const c = (a + i) / 2;
    if (s) {
        o = t === a ? (n - r) / s + (n < r) * 6 : n === a ? (r - t) / s + 2 : (t - n) / s + 4;
        s /= c < 0.5 ? a + i : 2 - a - i;
        o *= 60;
    } else {
        s = c > 0 && c < 1 ? 0 : o;
    }
    return new kW(o, s, c, e.opacity);
}
function OW(e, t, n, r) {
    if (arguments.length === 1) {
        return DW(e);
    }
    return new kW(e, t, n, r ?? 1);
}
function kW(e, t, n, r) {
    this.h = +e;
    this.s = +t;
    this.l = +n;
    this.opacity = +r;
}
JU(kW, OW, YU(XU, {
    brighter (e) {
        e = e == null ? QU : QU ** +e;
        return new kW(this.h, this.s, this.l * e, this.opacity);
    },
    darker (e) {
        e = e == null ? ZU : ZU ** +e;
        return new kW(this.h, this.s, this.l * e, this.opacity);
    },
    rgb () {
        const e = this.h % 360 + (this.h < 0) * 360;
        const t = isNaN(e) || isNaN(this.s) ? 0 : this.s;
        const n = this.l;
        const r = n + (n < 0.5 ? n : 1 - n) * t;
        const i = 2 * n - r;
        return new yW(MW(e >= 240 ? e - 240 : e + 120, i, r), MW(e, i, r), MW(e < 120 ? e + 240 : e - 120, i, r), this.opacity);
    },
    clamp () {
        return new kW(AW(this.h), jW(this.s), jW(this.l), CW(this.opacity));
    },
    displayable () {
        return (this.s >= 0 && this.s <= 1 || isNaN(this.s)) && this.l >= 0 && this.l <= 1 && this.opacity >= 0 && this.opacity <= 1;
    },
    formatHsl () {
        let e = CW(this.opacity);
        return `${e === 1 ? `hsl(` : `hsla(`}${AW(this.h)}, ${jW(this.s) * 100}%, ${jW(this.l) * 100}%${e === 1 ? `)` : `, ${e})`}`;
    }
}));
function AW(e) {
    e = (e || 0) % 360;
    if (e < 0) {
        return e + 360;
    }
    return e;
}
function jW(e) {
    return Math.max(0, Math.min(1, e || 0));
}
function MW(e, t, n) {
    return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const NW = Math.PI / 180;
const PW = 180 / Math.PI;
const FW = 18;
const IW = 0.96422;
const LW = 1;
const RW = 0.82521;
const zW = 4 / 29;
const BW = 6 / 29;
const VW = 3 * BW * BW;
const HW = BW * BW * BW;
function UW(e) {
    if (e instanceof GW) {
        return new GW(e.l, e.a, e.b, e.opacity);
    }
    if (e instanceof QW) {
        return $W(e);
    }
    if (!(e instanceof yW)) {
        e = _W(e);
    }
    const t = YW(e.r);
    const n = YW(e.g);
    const r = YW(e.b);
    const i = KW((0.2225045 * t + 0.7168786 * n + 0.0606169 * r) / LW);
    let a;
    let o;
    if (t === n && n === r) {
        o = i;
        a = i;
    } else {
        a = KW((0.4360747 * t + 0.3850649 * n + 0.1430804 * r) / IW);
        o = KW((0.0139322 * t + 0.0971045 * n + 0.7141733 * r) / RW);
    }
    return new GW(116 * i - 16, 500 * (a - i), 200 * (i - o), e.opacity);
}
function WW(e, t, n, r) {
    if (arguments.length === 1) {
        return UW(e);
    }
    return new GW(e, t, n, r ?? 1);
}
function GW(e, t, n, r) {
    this.l = +e;
    this.a = +t;
    this.b = +n;
    this.opacity = +r;
}
JU(GW, WW, YU(XU, {
    brighter (e) {
        return new GW(this.l + FW * (e ?? 1), this.a, this.b, this.opacity);
    },
    darker (e) {
        return new GW(this.l - FW * (e ?? 1), this.a, this.b, this.opacity);
    },
    rgb () {
        let e = (this.l + 16) / 116;
        let t = isNaN(this.a) ? e : e + this.a / 500;
        let n = isNaN(this.b) ? e : e - this.b / 200;
        t = IW * qW(t);
        e = LW * qW(e);
        n = RW * qW(n);
        return new yW(JW(3.1338561 * t - 1.6168667 * e - 0.4906146 * n), JW(-0.9787684 * t + 1.9161415 * e + 0.033454 * n), JW(0.0719453 * t - 0.2289914 * e + 1.4052427 * n), this.opacity);
    }
}));
function KW(e) {
    if (e > HW) {
        return e ** (1 / 3);
    }
    return e / VW + zW;
}
function qW(e) {
    if (e > BW) {
        return e * e * e;
    }
    return VW * (e - zW);
}
function JW(e) {
    return 255 * (e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055);
}
function YW(e) {
    if ((e /= 255) <= 0.04045) {
        return e / 12.92;
    }
    return ((e + 0.055) / 1.055) ** 2.4;
}
function XW(e) {
    if (e instanceof QW) {
        return new QW(e.h, e.c, e.l, e.opacity);
    }
    if (!(e instanceof GW)) {
        e = UW(e);
    }
    if (e.a === 0 && e.b === 0) {
        return new QW(NaN, e.l > 0 && e.l < 100 ? 0 : NaN, e.l, e.opacity);
    }
    const t = Math.atan2(e.b, e.a) * PW;
    return new QW(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function ZW(e, t, n, r) {
    if (arguments.length === 1) {
        return XW(e);
    }
    return new QW(e, t, n, r ?? 1);
}
function QW(e, t, n, r) {
    this.h = +e;
    this.c = +t;
    this.l = +n;
    this.opacity = +r;
}
function $W(e) {
    if (isNaN(e.h)) {
        return new GW(e.l, 0, 0, e.opacity);
    }
    const t = e.h * NW;
    return new GW(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
JU(QW, ZW, YU(XU, {
    brighter (e) {
        return new QW(this.h, this.c, this.l + FW * (e ?? 1), this.opacity);
    },
    darker (e) {
        return new QW(this.h, this.c, this.l - FW * (e ?? 1), this.opacity);
    },
    rgb () {
        return $W(this).rgb();
    }
}));
const eG = -0.14861;
const tG = 1.78277;
const nG = -0.29227;
const rG = -0.90649;
const iG = 1.97294;
const aG = iG * rG;
const oG = iG * tG;
const sG = tG * nG - rG * eG;
function cG(e) {
    if (e instanceof uG) {
        return new uG(e.h, e.s, e.l, e.opacity);
    }
    if (!(e instanceof yW)) {
        e = _W(e);
    }
    const t = e.r / 255;
    const n = e.g / 255;
    const r = e.b / 255;
    const i = (sG * r + aG * t - oG * n) / (sG + aG - oG);
    const a = r - i;
    const o = (iG * (n - i) - nG * a) / rG;
    const s = Math.sqrt(o * o + a * a) / (iG * i * (1 - i));
    const c = s ? Math.atan2(o, a) * PW - 120 : NaN;
    return new uG(c < 0 ? c + 360 : c, s, i, e.opacity);
}
function lG(e, t, n, r) {
    if (arguments.length === 1) {
        return cG(e);
    }
    return new uG(e, t, n, r ?? 1);
}
function uG(e, t, n, r) {
    this.h = +e;
    this.s = +t;
    this.l = +n;
    this.opacity = +r;
}
JU(uG, lG, YU(XU, {
    brighter (e) {
        e = e == null ? QU : QU ** +e;
        return new uG(this.h, this.s, this.l * e, this.opacity);
    },
    darker (e) {
        e = e == null ? ZU : ZU ** +e;
        return new uG(this.h, this.s, this.l * e, this.opacity);
    },
    rgb () {
        const e = isNaN(this.h) ? 0 : (this.h + 120) * NW;
        const t = +this.l;
        const n = isNaN(this.s) ? 0 : this.s * t * (1 - t);
        const r = Math.cos(e);
        const i = Math.sin(e);
        return new yW(255 * (t + n * (eG * r + tG * i)), 255 * (t + n * (nG * r + rG * i)), 255 * (t + iG * r * n), this.opacity);
    }
}));
const dG = (e)=>()=>e;
function fG(e, t) {
    return function(n) {
        return e + n * t;
    };
}
function pG(e, t, n) {
    e **= +n;
    t = t ** +n - e;
    n = 1 / n;
    return function(r) {
        return (e + r * t) ** +n;
    };
}
function mG(e, t) {
    const n = t - e;
    if (n) {
        return fG(e, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n);
    }
    return dG(isNaN(e) ? t : e);
}
function hG(e) {
    if ((e = +e) == 1) {
        return gG;
    }
    return function(t, n) {
        if (n - t) {
            return pG(t, n, e);
        }
        return dG(isNaN(t) ? n : t);
    };
}
function gG(e, t) {
    const n = t - e;
    if (n) {
        return fG(e, n);
    }
    return dG(isNaN(e) ? t : e);
}
const _G = function e(t) {
    const n = hG(t);
    function r(e, t) {
        const r = n((e = vW(e)).r, (t = vW(t)).r);
        const i = n(e.g, t.g);
        const a = n(e.b, t.b);
        const o = gG(e.opacity, t.opacity);
        return function(t) {
            e.r = r(t);
            e.g = i(t);
            e.b = a(t);
            e.opacity = o(t);
            return `${e}`;
        };
    }
    r.gamma = e;
    return r;
}(1);
function vG(e, t) {
    t ||= [];
    const n = e ? Math.min(t.length, e.length) : 0;
    const r = t.slice();
    let i;
    return function(a) {
        for(i = 0; i < n; ++i){
            r[i] = e[i] * (1 - a) + t[i] * a;
        }
        return r;
    };
}
function yG(e) {
    return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function bG(e, t) {
    const n = t ? t.length : 0;
    for(var r = e ? Math.min(n, e.length) : 0, i = Array(r), a = Array(n), o = 0; o < r; ++o){
        i[o] = kG(e[o], t[o]);
    }
    for(; o < n; ++o){
        a[o] = t[o];
    }
    return function(e) {
        for(o = 0; o < r; ++o){
            a[o] = i[o](e);
        }
        return a;
    };
}
function xG(e, t) {
    const date = new Date;
    e = +e;
    t = +t;
    return function(r) {
        date.setTime(e * (1 - r) + t * r);
        return date;
    };
}
function SG(e, t) {
    e = +e;
    t = +t;
    return function(n) {
        return e * (1 - n) + t * n;
    };
}
function CG(e, t) {
    const n = {};
    const r = {};
    let i;
    if (!(typeof e === `object` && e)) {
        e = {};
    }
    if (!(typeof t === `object` && t)) {
        t = {};
    }
    for(i in t){
        if (i in e) {
            n[i] = kG(e[i], t[i]);
        } else {
            r[i] = t[i];
        }
    }
    return function(e) {
        for(i in n){
            r[i] = n[i](e);
        }
        return r;
    };
}
const wG = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;
const TG = new RegExp(wG.source, `g`);
function EG(e) {
    return function() {
        return e;
    };
}
function DG(e) {
    return function(t) {
        return `${e(t)}`;
    };
}
function OG(e, t) {
    let n = wG.lastIndex = TG.lastIndex = 0;
    let r;
    let i;
    let a;
    let o = -1;
    const s = [];
    const c = [];
    e += ``;
    for(t += ``; (r = wG.exec(e)) && (i = TG.exec(t));){
        if ((a = i.index) > n) {
            a = t.slice(n, a);
            if (s[o]) {
                s[o] += a;
            } else {
                s[++o] = a;
            }
        }
        if ((r = r[0]) === (i = i[0])) {
            if (s[o]) {
                s[o] += i;
            } else {
                s[++o] = i;
            }
        } else {
            s[++o] = null;
            c.push({
                i: o,
                x: SG(r, i)
            });
        }
        n = TG.lastIndex;
    }
    if (n < t.length) {
        a = t.slice(n);
        if (s[o]) {
            s[o] += a;
        } else {
            s[++o] = a;
        }
    }
    if (s.length < 2) {
        if (c[0]) {
            return DG(c[0].x);
        }
        return EG(t);
    }
    t = c.length;
    return function(e) {
        let r;
        for(let n = 0; n < t; ++n){
            s[(r = c[n]).i] = r.x(e);
        }
        return s.join(``);
    };
}
function kG(e, t) {
    const n = typeof t;
    let r;
    if (t == null || n === `boolean`) {
        return dG(t);
    }
    return (n === `number` ? SG : n === `string` ? (r = mW(t)) ? (t = r, _G) : OG : t instanceof mW ? _G : t instanceof Date ? xG : yG(t) ? vG : Array.isArray(t) ? bG : typeof t.valueOf !== `function` && typeof t.toString !== `function` || isNaN(t) ? CG : SG)(e, t);
}
function AG(e, t) {
    e = +e;
    t = +t;
    return function(n) {
        return Math.round(e * (1 - n) + t * n);
    };
}
const jG = 1e-12;
function MG(e) {
    return ((e = Math.exp(e)) + 1 / e) / 2;
}
function NG(e) {
    return ((e = Math.exp(e)) - 1 / e) / 2;
}
function PG(e) {
    return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
(function e(t, n, r) {
    function i([a, o, s], i) {
        const c = i[0];
        const l = i[1];
        const u = i[2];
        const d = c - a;
        const f = l - o;
        const p = d * d + f * f;
        let m;
        let h;
        if (p < jG) {
            h = Math.log(u / s) / t;
            m = function(e) {
                return [
                    a + e * d,
                    o + e * f,
                    s * Math.exp(t * e * h)
                ];
            };
        } else {
            const g = Math.sqrt(p);
            const _ = (u * u - s * s + r * p) / (2 * s * n * g);
            const v = (u * u - s * s - r * p) / (2 * u * n * g);
            const y = Math.log(Math.sqrt(_ * _ + 1) - _);
            h = (Math.log(Math.sqrt(v * v + 1) - v) - y) / t;
            m = function(e) {
                const r = e * h;
                const i = MG(y);
                const c = s / (n * g) * (i * PG(t * r + y) - NG(y));
                return [
                    a + c * d,
                    o + c * f,
                    s * i / MG(t * r + y)
                ];
            };
        }
        m.duration = Math.abs(h) * 1000 * t / Math.SQRT2;
        return m;
    }
    i.rho = function(t) {
        const n = Math.max(0.001, +t);
        const r = n * n;
        return e(n, r, r * r);
    };
    return i;
})(Math.SQRT2, 2, 4);
function FG(e) {
    return function t(n) {
        n = +n;
        function r(t, r) {
            const i = e((t = lG(t)).h, (r = lG(r)).h);
            const a = gG(t.s, r.s);
            const o = gG(t.l, r.l);
            const s = gG(t.opacity, r.opacity);
            return function(e) {
                t.h = i(e);
                t.s = a(e);
                t.l = o(e ** +n);
                t.opacity = s(e);
                return `${t}`;
            };
        }
        r.gamma = t;
        return r;
    }(1);
}
FG(mG);
FG(gG);
function IG(e, t) {
    if (t === undefined) {
        t = e;
        e = kG;
    }
    for(var n = 0, r = t.length - 1, i = t[0], a = Array(r < 0 ? 0 : r); n < r;){
        a[n] = e(i, i = t[++n]);
    }
    return function(e) {
        const t = Math.max(0, Math.min(r - 1, Math.floor(e *= r)));
        return a[t](e - t);
    };
}
function LG(e) {
    if (Math.abs(e = Math.round(e)) >= 1e+21) {
        return e.toLocaleString(`en`).replace(/,/g, ``);
    }
    return e.toString(10);
}
function RG(e, t) {
    if (!isFinite(e) || e === 0) {
        return null;
    }
    const n = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf(`e`);
    const r = e.slice(0, n);
    return [
        r.length > 1 ? r[0] + r.slice(2) : r,
        +e.slice(n + 1)
    ];
}
function zG(e) {
    e = RG(Math.abs(e));
    if (e) {
        return e[1];
    }
    return NaN;
}
function BG(e, t) {
    return function(n, r) {
        let o = 0;
        for(var i = n.length, a = [], s = e[0], c = 0; i > 0 && s > 0 && (c + s + 1 > r && (s = Math.max(1, r - c)), a.push(n.substring(i -= s, i + s)), !((c += s + 1) > r));){
            s = e[o = (o + 1) % e.length];
        }
        return a.reverse().join(t);
    };
}
function VG(e) {
    return function(t) {
        return t.replace(/[0-9]/g, (t)=>e[+t]);
    };
}
const HG = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function UG(e) {
    if (!(t = HG.exec(e))) {
        throw Error(`invalid format: ${e}`);
    }
    var t;
    return new WG({
        fill: t[1],
        align: t[2],
        sign: t[3],
        symbol: t[4],
        zero: t[5],
        width: t[6],
        comma: t[7],
        precision: t[8] && t[8].slice(1),
        trim: t[9],
        type: t[10]
    });
}
UG.prototype = WG.prototype;
function WG(e) {
    this.fill = e.fill === undefined ? ` ` : `${e.fill}`;
    this.align = e.align === undefined ? `>` : `${e.align}`;
    this.sign = e.sign === undefined ? `-` : `${e.sign}`;
    this.symbol = e.symbol === undefined ? `` : `${e.symbol}`;
    this.zero = !!e.zero;
    this.width = e.width === undefined ? undefined : +e.width;
    this.comma = !!e.comma;
    this.precision = e.precision === undefined ? undefined : +e.precision;
    this.trim = !!e.trim;
    this.type = e.type === undefined ? `` : `${e.type}`;
}
WG.prototype.toString = function() {
    return this.fill + this.align + this.sign + this.symbol + (this.zero ? `0` : ``) + (this.width === undefined ? `` : Math.max(1, this.width | 0)) + (this.comma ? `,` : ``) + (this.precision === undefined ? `` : `.${Math.max(0, this.precision | 0)}`) + (this.trim ? `~` : ``) + this.type;
};
function GG(e) {
    out: for(var t = e.length, n = 1, r = -1, i; n < t; ++n){
        switch(e[n]){
            case `.`:
                i = n;
                r = n;
                break;
            case `0`:
                if (r === 0) {
                    r = n;
                }
                i = n;
                break;
            default:
                if (!+e[n]) {
                    break out;
                }
                if (r > 0) {
                    r = 0;
                }
        }
    }
    if (r > 0) {
        return e.slice(0, r) + e.slice(i + 1);
    }
    return e;
}
let KG;
function qG(e, t) {
    const n = RG(e, t);
    if (!n) {
        KG = undefined;
        return e.toPrecision(t);
    }
    const r = n[0];
    const i = n[1];
    const a = i - (KG = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1;
    const r_length = r.length;
    if (a === r_length) {
        return r;
    }
    if (a > r_length) {
        return r + Array(a - r_length + 1).join(`0`);
    }
    if (a > 0) {
        return `${r.slice(0, a)}.${r.slice(a)}`;
    }
    return `0.${Array(1 - a).join(`0`)}${RG(e, Math.max(0, t + a - 1))[0]}`;
}
function r(e, t) {
    const n = RG(e, t);
    if (!n) {
        return `${e}`;
    }
    const r = n[0];
    const i = n[1];
    if (i < 0) {
        return `0.${Array(-i).join(`0`)}${r}`;
    }
    if (r.length > i + 1) {
        return `${r.slice(0, i + 1)}.${r.slice(i + 1)}`;
    }
    return r + Array(i - r.length + 2).join(`0`);
}
const YG = {
    "%": (e, t)=>(e * 100).toFixed(t),
    b: (e)=>Math.round(e).toString(2),
    c: (e)=>`${e}`,
    d: LG,
    e: (e, t)=>e.toExponential(t),
    f: (e, t)=>e.toFixed(t),
    g: (e, t)=>e.toPrecision(t),
    o: (e)=>Math.round(e).toString(8),
    p: (e, t)=>r(e * 100, t),
    r,
    s: qG,
    X: (e)=>Math.round(e).toString(16).toUpperCase(),
    x: (e)=>Math.round(e).toString(16)
};
function XG(e) {
    return e;
}
const map = Array.prototype.map;
const QG = [
    `y`,
    `z`,
    `a`,
    `f`,
    `p`,
    `n`,
    `µ`,
    `m`,
    ``,
    `k`,
    `M`,
    `G`,
    `T`,
    `P`,
    `E`,
    `Z`,
    `Y`
];
function $G(e) {
    const t = e.grouping === undefined || e.thousands === undefined ? XG : BG(map.call(e.grouping, Number), `${e.thousands}`);
    const n = e.currency === undefined ? `` : `${e.currency[0]}`;
    const r = e.currency === undefined ? `` : `${e.currency[1]}`;
    const i = e.decimal === undefined ? `.` : `${e.decimal}`;
    const a = e.numerals === undefined ? XG : VG(map.call(e.numerals, String));
    const o = e.percent === undefined ? `%` : `${e.percent}`;
    const s = e.minus === undefined ? `−` : `${e.minus}`;
    const c = e.nan === undefined ? `NaN` : `${e.nan}`;
    function format(e, l) {
        e = UG(e);
        let e_fill = e.fill;
        let e_align = e.align;
        const { sign, symbol } = e;
        let e_zero = e.zero;
        const e_width = e.width;
        let e_comma = e.comma;
        let e_precision = e.precision;
        let e_trim = e.trim;
        let e_type = e.type;
        if (e_type === `n`) {
            e_comma = true;
            e_type = `g`;
        } else if (!YG[e_type]) {
            if (e_precision === undefined) {
                e_precision = 12;
            }
            e_trim = true;
            e_type = `g`;
        }
        if (e_zero || e_fill === `0` && e_align === `=`) {
            e_zero = true;
            e_fill = `0`;
            e_align = `=`;
        }
        const b = (l && l.prefix !== undefined ? l.prefix : ``) + (symbol === `$` ? n : symbol === `#` && /[boxX]/.test(e_type) ? `0${e_type.toLowerCase()}` : ``);
        const x = (symbol === `$` ? r : /[%p]/.test(e_type) ? o : ``) + (l && l.suffix !== undefined ? l.suffix : ``);
        const S = YG[e_type];
        const C = /[defgprs%]/.test(e_type);
        e_precision = e_precision === undefined ? 6 : /[gprs]/.test(e_type) ? Math.max(1, Math.min(21, e_precision)) : Math.max(0, Math.min(20, e_precision));
        function w(e) {
            let n = b;
            let r = x;
            let o;
            let l;
            let p;
            if (e_type === `c`) {
                r = S(e) + r;
                e = ``;
            } else {
                e = +e;
                let w = e < 0 || 1 / e < 0;
                e = isNaN(e) ? c : S(Math.abs(e), e_precision);
                if (e_trim) {
                    e = GG(e);
                }
                if (w && +e == 0 && sign !== `+`) {
                    w = false;
                }
                n = (w ? sign === `(` ? sign : s : sign === `-` || sign === `(` ? `` : sign) + n;
                r = (e_type === `s` && !isNaN(e) && KG !== undefined ? QG[8 + KG / 3] : ``) + r + (w && sign === `(` ? `)` : ``);
                if (C) {
                    o = -1;
                    for(l = e.length; ++o < l;){
                        p = e.charCodeAt(o);
                        if (p < 48 || p > 57) {
                            r = (p === 46 ? i + e.slice(o + 1) : e.slice(o)) + r;
                            e = e.slice(0, o);
                            break;
                        }
                    }
                }
            }
            if (e_comma && !e_zero) {
                e = t(e, Infinity);
            }
            let T = n.length + e.length + r.length;
            let E = T < e_width ? Array(e_width - T + 1).join(e_fill) : ``;
            if (e_comma && e_zero) {
                e = t(E + e, E.length ? e_width - r.length : Infinity);
                E = ``;
            }
            switch(e_align){
                case `<`:
                    e = n + e + r + E;
                    break;
                case `=`:
                    e = n + E + e + r;
                    break;
                case `^`:
                    e = E.slice(0, T = E.length >> 1) + n + e + r + E.slice(T);
                    break;
                default:
                    e = E + n + e + r;
            }
            return a(e);
        }
        w.toString = function() {
            return `${e}`;
        };
        return w;
    }
    function formatPrefix(e, t) {
        const n = Math.max(-8, Math.min(8, Math.floor(zG(t) / 3))) * 3;
        const r = 10 ** -n;
        const i = format((e = UG(e), e.type = `f`, e), {
            suffix: QG[8 + n / 3]
        });
        return function(e) {
            return i(r * e);
        };
    }
    return {
        format,
        formatPrefix
    };
}
let eK;
let tK;
let nK;
rK({
    thousands: `,`,
    grouping: [
        3
    ],
    currency: [
        `$`,
        ``
    ]
});
function rK(e) {
    eK = $G(e);
    tK = eK.format;
    nK = eK.formatPrefix;
    return eK;
}
function iK(e) {
    return Math.max(0, -zG(Math.abs(e)));
}
function aK(e, t) {
    return Math.max(0, Math.max(-8, Math.min(8, Math.floor(zG(t) / 3))) * 3 - zG(Math.abs(e)));
}
function oK(e, t) {
    e = Math.abs(e);
    t = Math.abs(t) - e;
    return Math.max(0, zG(t) - zG(e)) + 1;
}
const date_1 = new Date;
const date_2 = new Date;
function lK(e, t, n, r) {
    function i(t) {
        e(t = arguments.length === 0 ? new Date : new Date(+t));
        return t;
    }
    i.floor = (t)=>{
        e(t = new Date(+t));
        return t;
    };
    i.ceil = (n)=>{
        e(n = new Date(n - 1));
        t(n, 1);
        e(n);
        return n;
    };
    i.round = (e)=>{
        let t = i(e);
        let n = i.ceil(e);
        if (e - t < n - e) {
            return t;
        }
        return n;
    };
    i.offset = (e, n)=>{
        t(e = new Date(+e), n == null ? 1 : Math.floor(n));
        return e;
    };
    i.range = (n, r, a)=>{
        let o = [];
        n = i.ceil(n);
        a = a == null ? 1 : Math.floor(a);
        if (!(n < r) || !(a > 0)) {
            return o;
        }
        let s;
        do {
            o.push(s = new Date(+n));
            t(n, a);
            e(n);
        }while (s < n && n < r)
        return o;
    };
    i.filter = (n)=>lK((t)=>{
            if (t >= t) {
                while(e(t), !n(t)){
                    t.setTime(t - 1);
                }
            }
        }, (e, r)=>{
            if (e >= e) {
                if (r < 0) {
                    while(++r <= 0){
                        while(t(e, -1), !n(e));
                    }
                } else {
                    while(--r >= 0){
                        while(t(e, 1), !n(e));
                    }
                }
            }
        });
    if (n) {
        i.count = (t, r)=>{
            date_1.setTime(+t);
            date_2.setTime(+r);
            e(date_1);
            e(date_2);
            return Math.floor(n(date_1, date_2));
        };
        i.every = (e)=>{
            e = Math.floor(e);
            if (!isFinite(e) || !(e > 0)) {
                return null;
            }
            if (e > 1) {
                return i.filter(r ? (t)=>r(t) % e === 0 : (t)=>i.count(0, t) % e === 0);
            }
            return i;
        };
    }
    return i;
}
const uK = lK(()=>{}, (e, t)=>{
    e.setTime(+e + t);
}, (e, t)=>t - e);
uK.every = (e)=>{
    e = Math.floor(e);
    if (!isFinite(e) || !(e > 0)) {
        return null;
    }
    if (e > 1) {
        return lK((t)=>{
            t.setTime(Math.floor(t / e) * e);
        }, (t, n)=>{
            t.setTime(+t + n * e);
        }, (t, n)=>(n - t) / e);
    }
    return uK;
};
uK.range;
const dK = 1000;
const fK = dK * 60;
const pK = fK * 60;
const mK = pK * 24;
const hK = mK * 7;
const gK = mK * 30;
const _K = mK * 365;
const vK = lK((e)=>{
    e.setTime(e - e.getMilliseconds());
}, (e, t)=>{
    e.setTime(+e + t * dK);
}, (e, t)=>(t - e) / dK, (e)=>e.getUTCSeconds());
vK.range;
const yK = lK((e)=>{
    e.setTime(e - e.getMilliseconds() - e.getSeconds() * dK);
}, (e, t)=>{
    e.setTime(+e + t * fK);
}, (e, t)=>(t - e) / fK, (e)=>e.getMinutes());
yK.range;
const bK = lK((e)=>{
    e.setUTCSeconds(0, 0);
}, (e, t)=>{
    e.setTime(+e + t * fK);
}, (e, t)=>(t - e) / fK, (e)=>e.getUTCMinutes());
bK.range;
const xK = lK((e)=>{
    e.setTime(e - e.getMilliseconds() - e.getSeconds() * dK - e.getMinutes() * fK);
}, (e, t)=>{
    e.setTime(+e + t * pK);
}, (e, t)=>(t - e) / pK, (e)=>e.getHours());
xK.range;
const SK = lK((e)=>{
    e.setUTCMinutes(0, 0, 0);
}, (e, t)=>{
    e.setTime(+e + t * pK);
}, (e, t)=>(t - e) / pK, (e)=>e.getUTCHours());
SK.range;
const CK = lK((e)=>e.setHours(0, 0, 0, 0), (e, t)=>e.setDate(e.getDate() + t), (e, t)=>(t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * fK) / mK, (e)=>e.getDate() - 1);
CK.range;
const wK = lK((e)=>{
    e.setUTCHours(0, 0, 0, 0);
}, (e, t)=>{
    e.setUTCDate(e.getUTCDate() + t);
}, (e, t)=>(t - e) / mK, (e)=>e.getUTCDate() - 1);
wK.range;
const TK = lK((e)=>{
    e.setUTCHours(0, 0, 0, 0);
}, (e, t)=>{
    e.setUTCDate(e.getUTCDate() + t);
}, (e, t)=>(t - e) / mK, (e)=>Math.floor(e / mK));
TK.range;
function EK(e) {
    return lK((t)=>{
        t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7);
        t.setHours(0, 0, 0, 0);
    }, (e, t)=>{
        e.setDate(e.getDate() + t * 7);
    }, (e, t)=>(t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * fK) / hK);
}
const DK = EK(0);
const OK = EK(1);
const kK = EK(2);
const AK = EK(3);
const jK = EK(4);
const MK = EK(5);
const NK = EK(6);
DK.range;
OK.range;
kK.range;
AK.range;
jK.range;
MK.range;
NK.range;
function PK(e) {
    return lK((t)=>{
        t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7);
        t.setUTCHours(0, 0, 0, 0);
    }, (e, t)=>{
        e.setUTCDate(e.getUTCDate() + t * 7);
    }, (e, t)=>(t - e) / hK);
}
const FK = PK(0);
const IK = PK(1);
const LK = PK(2);
const RK = PK(3);
const zK = PK(4);
const BK = PK(5);
const VK = PK(6);
FK.range;
IK.range;
LK.range;
RK.range;
zK.range;
BK.range;
VK.range;
const HK = lK((e)=>{
    e.setDate(1);
    e.setHours(0, 0, 0, 0);
}, (e, t)=>{
    e.setMonth(e.getMonth() + t);
}, (e, t)=>t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12, (e)=>e.getMonth());
HK.range;
const UK = lK((e)=>{
    e.setUTCDate(1);
    e.setUTCHours(0, 0, 0, 0);
}, (e, t)=>{
    e.setUTCMonth(e.getUTCMonth() + t);
}, (e, t)=>t.getUTCMonth() - e.getUTCMonth() + (t.getUTCFullYear() - e.getUTCFullYear()) * 12, (e)=>e.getUTCMonth());
UK.range;
const WK = lK((e)=>{
    e.setMonth(0, 1);
    e.setHours(0, 0, 0, 0);
}, (e, t)=>{
    e.setFullYear(e.getFullYear() + t);
}, (e, t)=>t.getFullYear() - e.getFullYear(), (e)=>e.getFullYear());
WK.every = (e)=>{
    if (!isFinite(e = Math.floor(e)) || !(e > 0)) {
        return null;
    }
    return lK((t)=>{
        t.setFullYear(Math.floor(t.getFullYear() / e) * e);
        t.setMonth(0, 1);
        t.setHours(0, 0, 0, 0);
    }, (t, n)=>{
        t.setFullYear(t.getFullYear() + n * e);
    });
};
WK.range;
const GK = lK((e)=>{
    e.setUTCMonth(0, 1);
    e.setUTCHours(0, 0, 0, 0);
}, (e, t)=>{
    e.setUTCFullYear(e.getUTCFullYear() + t);
}, (e, t)=>t.getUTCFullYear() - e.getUTCFullYear(), (e)=>e.getUTCFullYear());
GK.every = (e)=>{
    if (!isFinite(e = Math.floor(e)) || !(e > 0)) {
        return null;
    }
    return lK((t)=>{
        t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e);
        t.setUTCMonth(0, 1);
        t.setUTCHours(0, 0, 0, 0);
    }, (t, n)=>{
        t.setUTCFullYear(t.getUTCFullYear() + n * e);
    });
};
GK.range;
function KK(e, t, n, r, i, a) {
    let o = [
        [
            vK,
            1,
            dK
        ],
        [
            vK,
            5,
            5 * dK
        ],
        [
            vK,
            15,
            15 * dK
        ],
        [
            vK,
            30,
            30 * dK
        ],
        [
            a,
            1,
            fK
        ],
        [
            a,
            5,
            5 * fK
        ],
        [
            a,
            15,
            15 * fK
        ],
        [
            a,
            30,
            30 * fK
        ],
        [
            i,
            1,
            pK
        ],
        [
            i,
            3,
            3 * pK
        ],
        [
            i,
            6,
            6 * pK
        ],
        [
            i,
            12,
            12 * pK
        ],
        [
            r,
            1,
            mK
        ],
        [
            r,
            2,
            2 * mK
        ],
        [
            n,
            1,
            hK
        ],
        [
            t,
            1,
            gK
        ],
        [
            t,
            3,
            3 * gK
        ],
        [
            e,
            1,
            _K
        ]
    ];
    function s(e, t, n) {
        let r = t < e;
        if (r) {
            [e, t] = [
                t,
                e
            ];
        }
        let i = n && typeof n.range === `function` ? n : c(e, t, n);
        let a = i ? i.range(e, +t + 1) : [];
        if (r) {
            return a.reverse();
        }
        return a;
    }
    function c(t, n, r) {
        let i = Math.abs(n - t) / r;
        let a = xU(([, , e])=>e).right(o, i);
        if (a === o.length) {
            return e.every(BU(t / _K, n / _K, r));
        }
        if (a === 0) {
            return uK.every(Math.max(BU(t, n, r), 1));
        }
        let [s, c] = o[i / o[a - 1][2] < o[a][2] / i ? a - 1 : a];
        return s.every(c);
    }
    return [
        s,
        c
    ];
}
const [qK, JK] = KK(GK, UK, FK, TK, SK, bK);
const [YK, XK] = KK(WK, HK, DK, CK, xK, yK);
function ZK(e) {
    if (e.y >= 0 && e.y < 100) {
        const t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
        t.setFullYear(e.y);
        return t;
    }
    return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function QK(e) {
    if (e.y >= 0 && e.y < 100) {
        const t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
        t.setUTCFullYear(e.y);
        return t;
    }
    return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function $K(e, t, n) {
    return {
        y: e,
        m: t,
        d: n,
        H: 0,
        M: 0,
        S: 0,
        L: 0
    };
}
function eq({ dateTime, date, time, periods, days, shortDays, months, shortMonths }) {
    const l = sq(periods);
    const u = cq(periods);
    const d = sq(days);
    const f = cq(days);
    const p = sq(shortDays);
    const m = cq(shortDays);
    const h = sq(months);
    const g = cq(months);
    const _ = sq(shortMonths);
    const v = cq(shortMonths);
    const y = {
        a: N,
        A: P,
        b: F,
        B: I,
        c: null,
        d: kq,
        e: kq,
        f: Pq,
        g: Gq,
        G: qq,
        H: Aq,
        I: jq,
        j: Mq,
        L: Nq,
        m: Fq,
        M: Iq,
        p: R,
        q: z,
        Q: gJ,
        s: _J,
        S: Lq,
        u: Rq,
        U: zq,
        V: Vq,
        w: Hq,
        W: Uq,
        x: null,
        X: null,
        y: Wq,
        Y: Kq,
        Z: Jq,
        "%": hJ
    };
    const b = {
        a: B,
        A: V,
        b: H,
        B: ee,
        c: null,
        d: Yq,
        e: Yq,
        f: eJ,
        g: dJ,
        G: pJ,
        H: Xq,
        I: Zq,
        j: Qq,
        L: $q,
        m: tJ,
        M: nJ,
        p: te,
        q: ne,
        Q: gJ,
        s: _J,
        S: rJ,
        u: iJ,
        U: aJ,
        V: sJ,
        w: cJ,
        W: lJ,
        x: null,
        X: null,
        y: uJ,
        Y: fJ,
        Z: mJ,
        "%": hJ
    };
    var x = {
        a: E,
        A: D,
        b: O,
        B: k,
        c: c_1,
        d: yq,
        e: yq,
        f: Tq,
        g: hq,
        G: mq,
        H: xq,
        I: xq,
        j: bq,
        L: L_1,
        m: vq,
        M: Sq,
        p: T,
        q: _q,
        Q: Dq,
        s: Oq,
        S: Cq,
        u: uq,
        U: dq,
        V: fq,
        w: lq,
        W: pq,
        x: j,
        X: X_1,
        y: hq,
        Y: mq,
        Z: gq,
        "%": Eq
    };
    y.x = S(date, y);
    y.X = S(time, y);
    y.c = S(dateTime, y);
    b.x = S(date, b);
    b.X = S(time, b);
    b.c = S(dateTime, b);
    function S(e, t) {
        return function(n) {
            const r = [];
            let i = -1;
            let a = 0;
            const e_length = e.length;
            let s;
            let c;
            let l;
            for(n instanceof Date || (n = new Date(+n)); ++i < e_length;){
                if (e.charCodeAt(i) === 37) {
                    r.push(e.slice(a, i));
                    if ((c = tq[s = e.charAt(++i)]) == null) {
                        c = s === `e` ? ` ` : `0`;
                    } else {
                        s = e.charAt(++i);
                    }
                    if (l = t[s]) {
                        s = l(n, c);
                    }
                    r.push(s);
                    a = i + 1;
                }
            }
            r.push(e.slice(a, i));
            return r.join(``);
        };
    }
    function C(e, t) {
        return function(n) {
            const r = $K(1900, undefined, 1);
            const i = w(r, e, n += ``, 0);
            let a;
            let o;
            if (i != n.length) {
                return null;
            }
            if (`Q` in r) {
                return new Date(r.Q);
            }
            if (`s` in r) {
                return new Date(r.s * 1000 + (`L` in r ? r.L : 0));
            }
            if (t && !(`Z` in r)) {
                r.Z = 0;
            }
            if (`p` in r) {
                r.H = r.H % 12 + r.p * 12;
            }
            if (r.m === undefined) {
                r.m = `q` in r ? r.q : 0;
            }
            if (`V` in r) {
                if (r.V < 1 || r.V > 53) {
                    return null;
                }
                if (!(`w` in r)) {
                    r.w = 1;
                }
                if (`Z` in r) {
                    a = QK($K(r.y, 0, 1));
                    o = a.getUTCDay();
                    a = o > 4 || o === 0 ? IK.ceil(a) : IK(a);
                    a = wK.offset(a, (r.V - 1) * 7);
                    r.y = a.getUTCFullYear();
                    r.m = a.getUTCMonth();
                    r.d = a.getUTCDate() + (r.w + 6) % 7;
                } else {
                    a = ZK($K(r.y, 0, 1));
                    o = a.getDay();
                    a = o > 4 || o === 0 ? OK.ceil(a) : OK(a);
                    a = CK.offset(a, (r.V - 1) * 7);
                    r.y = a.getFullYear();
                    r.m = a.getMonth();
                    r.d = a.getDate() + (r.w + 6) % 7;
                }
            } else {
                if (`W` in r || `U` in r) {
                    if (!(`w` in r)) {
                        r.w = `u` in r ? r.u % 7 : +(`W` in r);
                    }
                    o = `Z` in r ? QK($K(r.y, 0, 1)).getUTCDay() : ZK($K(r.y, 0, 1)).getDay();
                    r.m = 0;
                    r.d = `W` in r ? (r.w + 6) % 7 + r.W * 7 - (o + 5) % 7 : r.w + r.U * 7 - (o + 6) % 7;
                }
            }
            if (`Z` in r) {
                r.H += r.Z / 100 | 0;
                r.M += r.Z % 100;
                return QK(r);
            }
            return ZK(r);
        };
    }
    function w(e, t, n, r) {
        let s;
        let c;
        for(let i = 0, a = t.length, o = n.length; i < a;){
            if (r >= o) {
                return -1;
            }
            s = t.charCodeAt(i++);
            if (s === 37) {
                s = t.charAt(i++);
                c = x[s in tq ? t.charAt(i++) : s];
                if (!c || (r = c(e, n, r)) < 0) {
                    return -1;
                }
            } else if (s != n.charCodeAt(r++)) {
                return -1;
            }
        }
        return r;
    }
    function T(e, t, n) {
        const r = l.exec(t.slice(n));
        if (r) {
            e.p = u.get(r[0].toLowerCase());
            return n + r[0].length;
        }
        return -1;
    }
    function E(e, t, n) {
        const r = p.exec(t.slice(n));
        if (r) {
            e.w = m.get(r[0].toLowerCase());
            return n + r[0].length;
        }
        return -1;
    }
    function D(e, t, n) {
        const r = d.exec(t.slice(n));
        if (r) {
            e.w = f.get(r[0].toLowerCase());
            return n + r[0].length;
        }
        return -1;
    }
    function O(e, t, n) {
        const r = _.exec(t.slice(n));
        if (r) {
            e.m = v.get(r[0].toLowerCase());
            return n + r[0].length;
        }
        return -1;
    }
    function k(e, t, n) {
        const r = h.exec(t.slice(n));
        if (r) {
            e.m = g.get(r[0].toLowerCase());
            return n + r[0].length;
        }
        return -1;
    }
    function c_1(e, n, r) {
        return w(e, dateTime, n, r);
    }
    function j(e, t, r) {
        return w(e, date, t, r);
    }
    function X_1(e, t, n) {
        return w(e, time, t, n);
    }
    function N(e) {
        return shortDays[e.getDay()];
    }
    function P(e) {
        return days[e.getDay()];
    }
    function F(e) {
        return shortMonths[e.getMonth()];
    }
    function I(e) {
        return months[e.getMonth()];
    }
    function R(e) {
        return periods[+(e.getHours() >= 12)];
    }
    function z(e) {
        return 1 + ~~(e.getMonth() / 3);
    }
    function B(e) {
        return shortDays[e.getUTCDay()];
    }
    function V(e) {
        return days[e.getUTCDay()];
    }
    function H(e) {
        return shortMonths[e.getUTCMonth()];
    }
    function ee(e) {
        return months[e.getUTCMonth()];
    }
    function te(e) {
        return periods[+(e.getUTCHours() >= 12)];
    }
    function ne(e) {
        return 1 + ~~(e.getUTCMonth() / 3);
    }
    return {
        format: function(e) {
            const t = S(e += ``, y);
            t.toString = function() {
                return e;
            };
            return t;
        },
        parse: function(e) {
            const t = C(e += ``, false);
            t.toString = function() {
                return e;
            };
            return t;
        },
        utcFormat: function(e) {
            const t = S(e += ``, b);
            t.toString = function() {
                return e;
            };
            return t;
        },
        utcParse: function(e) {
            const t = C(e += ``, true);
            t.toString = function() {
                return e;
            };
            return t;
        }
    };
}
var tq = {
    "-": ``,
    _: ` `,
    0: `0`
};
const nq = /^\s*\d+/;
const rq = /^%/;
const iq = /[\\^$*+?|[\]().{}]/g;
function aq(e, t, n) {
    const r = e < 0 ? `-` : ``;
    const i = `${r ? -e : e}`;
    const i_length = i.length;
    return r + (i_length < n ? Array(n - i_length + 1).join(t) + i : i);
}
function oq(e) {
    return e.replace(iq, `\\$&`);
}
function sq(e) {
    return RegExp(`^(?:${e.map(oq).join(`|`)})`, `i`);
}
function cq(e) {
    return new Map(e.map((e, t)=>[
            e.toLowerCase(),
            t
        ]));
}
function lq(e, t, n) {
    const r = nq.exec(t.slice(n, n + 1));
    if (r) {
        e.w = +r[0];
        return n + r[0].length;
    }
    return -1;
}
function uq(e, t, n) {
    const r = nq.exec(t.slice(n, n + 1));
    if (r) {
        e.u = +r[0];
        return n + r[0].length;
    }
    return -1;
}
function dq(e, t, n) {
    const r = nq.exec(t.slice(n, n + 2));
    if (r) {
        e.U = +r[0];
        return n + r[0].length;
    }
    return -1;
}
function fq(e, t, n) {
    const r = nq.exec(t.slice(n, n + 2));
    if (r) {
        e.V = +r[0];
        return n + r[0].length;
    }
    return -1;
}
function pq(e, t, n) {
    const r = nq.exec(t.slice(n, n + 2));
    if (r) {
        e.W = +r[0];
        return n + r[0].length;
    }
    return -1;
}
function mq(e, t, n) {
    const r = nq.exec(t.slice(n, n + 4));
    if (r) {
        e.y = +r[0];
        return n + r[0].length;
    }
    return -1;
}
function hq(e, t, n) {
    const r = nq.exec(t.slice(n, n + 2));
    if (r) {
        e.y = +r[0] + (+r[0] > 68 ? 1900 : 2000);
        return n + r[0].length;
    }
    return -1;
}
function gq(e, t, n) {
    const r = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n, n + 6));
    if (r) {
        e.Z = r[1] ? 0 : -(r[2] + (r[3] || `00`));
        return n + r[0].length;
    }
    return -1;
}
function _q(e, t, n) {
    const r = nq.exec(t.slice(n, n + 1));
    if (r) {
        e.q = r[0] * 3 - 3;
        return n + r[0].length;
    }
    return -1;
}
function vq(e, t, n) {
    const r = nq.exec(t.slice(n, n + 2));
    if (r) {
        e.m = r[0] - 1;
        return n + r[0].length;
    }
    return -1;
}
function yq(e, t, n) {
    const r = nq.exec(t.slice(n, n + 2));
    if (r) {
        e.d = +r[0];
        return n + r[0].length;
    }
    return -1;
}
function bq(e, t, n) {
    const r = nq.exec(t.slice(n, n + 3));
    if (r) {
        e.m = 0;
        e.d = +r[0];
        return n + r[0].length;
    }
    return -1;
}
function xq(e, t, n) {
    const r = nq.exec(t.slice(n, n + 2));
    if (r) {
        e.H = +r[0];
        return n + r[0].length;
    }
    return -1;
}
function Sq(e, t, n) {
    const r = nq.exec(t.slice(n, n + 2));
    if (r) {
        e.M = +r[0];
        return n + r[0].length;
    }
    return -1;
}
function Cq(e, t, n) {
    const r = nq.exec(t.slice(n, n + 2));
    if (r) {
        e.S = +r[0];
        return n + r[0].length;
    }
    return -1;
}
function L_1(e, t, n) {
    const r = nq.exec(t.slice(n, n + 3));
    if (r) {
        e.L = +r[0];
        return n + r[0].length;
    }
    return -1;
}
function Tq(e, t, n) {
    const r = nq.exec(t.slice(n, n + 6));
    if (r) {
        e.L = Math.floor(r[0] / 1000);
        return n + r[0].length;
    }
    return -1;
}
function Eq(e, t, n) {
    const r = rq.exec(t.slice(n, n + 1));
    if (r) {
        return n + r[0].length;
    }
    return -1;
}
function Dq(e, t, n) {
    const r = nq.exec(t.slice(n));
    if (r) {
        e.Q = +r[0];
        return n + r[0].length;
    }
    return -1;
}
function Oq(e, t, n) {
    const r = nq.exec(t.slice(n));
    if (r) {
        e.s = +r[0];
        return n + r[0].length;
    }
    return -1;
}
function kq(e, t) {
    return aq(e.getDate(), t, 2);
}
function Aq(e, t) {
    return aq(e.getHours(), t, 2);
}
function jq(e, t) {
    return aq(e.getHours() % 12 || 12, t, 2);
}
function Mq(e, t) {
    return aq(1 + CK.count(WK(e), e), t, 3);
}
function Nq(e, t) {
    return aq(e.getMilliseconds(), t, 3);
}
function Pq(e, t) {
    return `${Nq(e, t)}000`;
}
function Fq(e, t) {
    return aq(e.getMonth() + 1, t, 2);
}
function Iq(e, t) {
    return aq(e.getMinutes(), t, 2);
}
function Lq(e, t) {
    return aq(e.getSeconds(), t, 2);
}
function Rq(e) {
    const t = e.getDay();
    if (t === 0) {
        return 7;
    }
    return t;
}
function zq(e, t) {
    return aq(DK.count(WK(e) - 1, e), t, 2);
}
function Bq(e) {
    const t = e.getDay();
    if (t >= 4 || t === 0) {
        return jK(e);
    }
    return jK.ceil(e);
}
function Vq(e, t) {
    e = Bq(e);
    return aq(jK.count(WK(e), e) + (WK(e).getDay() === 4), t, 2);
}
function Hq(e) {
    return e.getDay();
}
function Uq(e, t) {
    return aq(OK.count(WK(e) - 1, e), t, 2);
}
function Wq(e, t) {
    return aq(e.getFullYear() % 100, t, 2);
}
function Gq(e, t) {
    e = Bq(e);
    return aq(e.getFullYear() % 100, t, 2);
}
function Kq(e, t) {
    return aq(e.getFullYear() % 10000, t, 4);
}
function qq(e, t) {
    const n = e.getDay();
    e = n >= 4 || n === 0 ? jK(e) : jK.ceil(e);
    return aq(e.getFullYear() % 10000, t, 4);
}
function Jq(e) {
    let t = e.getTimezoneOffset();
    return (t > 0 ? `-` : (t *= -1, `+`)) + aq(t / 60 | 0, `0`, 2) + aq(t % 60, `0`, 2);
}
function Yq(e, t) {
    return aq(e.getUTCDate(), t, 2);
}
function Xq(e, t) {
    return aq(e.getUTCHours(), t, 2);
}
function Zq(e, t) {
    return aq(e.getUTCHours() % 12 || 12, t, 2);
}
function Qq(e, t) {
    return aq(1 + wK.count(GK(e), e), t, 3);
}
function $q(e, t) {
    return aq(e.getUTCMilliseconds(), t, 3);
}
function eJ(e, t) {
    return `${$q(e, t)}000`;
}
function tJ(e, t) {
    return aq(e.getUTCMonth() + 1, t, 2);
}
function nJ(e, t) {
    return aq(e.getUTCMinutes(), t, 2);
}
function rJ(e, t) {
    return aq(e.getUTCSeconds(), t, 2);
}
function iJ(e) {
    const t = e.getUTCDay();
    if (t === 0) {
        return 7;
    }
    return t;
}
function aJ(e, t) {
    return aq(FK.count(GK(e) - 1, e), t, 2);
}
function oJ(e) {
    const t = e.getUTCDay();
    if (t >= 4 || t === 0) {
        return zK(e);
    }
    return zK.ceil(e);
}
function sJ(e, t) {
    e = oJ(e);
    return aq(zK.count(GK(e), e) + (GK(e).getUTCDay() === 4), t, 2);
}
function cJ(e) {
    return e.getUTCDay();
}
function lJ(e, t) {
    return aq(IK.count(GK(e) - 1, e), t, 2);
}
function uJ(e, t) {
    return aq(e.getUTCFullYear() % 100, t, 2);
}
function dJ(e, t) {
    e = oJ(e);
    return aq(e.getUTCFullYear() % 100, t, 2);
}
function fJ(e, t) {
    return aq(e.getUTCFullYear() % 10000, t, 4);
}
function pJ(e, t) {
    const n = e.getUTCDay();
    e = n >= 4 || n === 0 ? zK(e) : zK.ceil(e);
    return aq(e.getUTCFullYear() % 10000, t, 4);
}
function mJ() {
    return `+0000`;
}
function hJ() {
    return `%`;
}
function gJ(e) {
    return +e;
}
function _J(e) {
    return Math.floor(e / 1000);
}
let vJ;
let yJ;
let bJ;
let xJ;
SJ({
    dateTime: `%x, %X`,
    date: `%-m/%-d/%Y`,
    time: `%-I:%M:%S %p`,
    periods: [
        `AM`,
        `PM`
    ],
    days: [
        `Sunday`,
        `Monday`,
        `Tuesday`,
        `Wednesday`,
        `Thursday`,
        `Friday`,
        `Saturday`
    ],
    shortDays: [
        `Sun`,
        `Mon`,
        `Tue`,
        `Wed`,
        `Thu`,
        `Fri`,
        `Sat`
    ],
    months: [
        `January`,
        `February`,
        `March`,
        `April`,
        `May`,
        `June`,
        `July`,
        `August`,
        `September`,
        `October`,
        `November`,
        `December`
    ],
    shortMonths: [
        `Jan`,
        `Feb`,
        `Mar`,
        `Apr`,
        `May`,
        `Jun`,
        `Jul`,
        `Aug`,
        `Sep`,
        `Oct`,
        `Nov`,
        `Dec`
    ]
});
function SJ(e) {
    vJ = eq(e);
    yJ = vJ.format;
    vJ.parse;
    bJ = vJ.utcFormat;
    xJ = vJ.utcParse;
    return vJ;
}
const CJ = `%Y-%m-%dT%H:%M:%S.%LZ`;
if (!Date.prototype.toISOString) {
    bJ(CJ);
}
if (!+new Date(`2000-01-01T00:00:00.000Z`)) {
    xJ(CJ);
}
function wJ(e, t) {
    switch(arguments.length){
        case 0:
            break;
        case 1:
            this.range(e);
            break;
        default:
            this.range(t).domain(e);
    }
    return this;
}
function TJ(e, t) {
    switch(arguments.length){
        case 0:
            break;
        case 1:
            if (typeof e === `function`) {
                this.interpolator(e);
            } else {
                this.range(e);
            }
            break;
        default:
            this.domain(e);
            if (typeof t === `function`) {
                this.interpolator(t);
            } else {
                this.range(t);
            }
    }
    return this;
}
const EJ = Symbol(`implicit`);
function DJ() {
    let e = new DU;
    let t = [];
    let n = [];
    let r = EJ;
    function i(i) {
        let a = e.get(i);
        if (a === undefined) {
            if (r !== EJ) {
                return r;
            }
            e.set(i, a = t.push(i) - 1);
        }
        return n[a % n.length];
    }
    i.domain = function(n) {
        if (!arguments.length) {
            return t.slice();
        }
        t = [];
        e = new DU;
        for (let r of n){
            if (!e.has(r)) {
                e.set(r, t.push(r) - 1);
            }
        }
        return i;
    };
    i.range = function(e) {
        if (arguments.length) {
            n = Array.from(e);
            return i;
        }
        return n.slice();
    };
    i.unknown = function(e) {
        if (arguments.length) {
            r = e;
            return i;
        }
        return r;
    };
    i.copy = function() {
        return DJ(t, n).unknown(r);
    };
    wJ.apply(i, arguments);
    return i;
}
function OJ() {
    const e = DJ().unknown(undefined);
    const { domain, range } = e;
    let r = 0;
    let i = 1;
    let a;
    let o;
    let s = false;
    let c = 0;
    let l = 0;
    let u = 0.5;
    delete e.unknown;
    function d() {
        const length = domain().length;
        const d = i < r;
        let f = d ? i : r;
        const p = d ? r : i;
        a = (p - f) / Math.max(1, length - c + l * 2);
        if (s) {
            a = Math.floor(a);
        }
        f += (p - f - a * (length - c)) * u;
        o = a * (1 - c);
        if (s) {
            f = Math.round(f);
            o = Math.round(o);
        }
        const m = qU(length).map((e)=>f + a * e);
        return range(d ? m.reverse() : m);
    }
    e.domain = function(e) {
        if (arguments.length) {
            domain(e);
            return d();
        }
        return domain();
    };
    e.range = function(e) {
        if (arguments.length) {
            [r, i] = e;
            r = +r;
            i = +i;
            return d();
        }
        return [
            r,
            i
        ];
    };
    e.rangeRound = function(e) {
        [r, i] = e;
        r = +r;
        i = +i;
        s = true;
        return d();
    };
    e.bandwidth = function() {
        return o;
    };
    e.step = function() {
        return a;
    };
    e.round = function(e) {
        if (arguments.length) {
            s = !!e;
            return d();
        }
        return s;
    };
    e.padding = function(e) {
        if (arguments.length) {
            c = Math.min(1, l = +e);
            return d();
        }
        return c;
    };
    e.paddingInner = function(e) {
        if (arguments.length) {
            c = Math.min(1, e);
            return d();
        }
        return c;
    };
    e.paddingOuter = function(e) {
        if (arguments.length) {
            l = +e;
            return d();
        }
        return l;
    };
    e.align = function(e) {
        if (arguments.length) {
            u = Math.max(0, Math.min(1, e));
            return d();
        }
        return u;
    };
    e.copy = function() {
        return OJ(domain(), [
            r,
            i
        ]).round(s).paddingInner(c).paddingOuter(l).align(u);
    };
    return wJ.apply(d(), arguments);
}
function kJ(e) {
    const e_copy = e.copy;
    e.padding = e.paddingOuter;
    delete e.paddingInner;
    delete e.paddingOuter;
    e.copy = function() {
        return kJ(e_copy());
    };
    return e;
}
function AJ() {
    return kJ(OJ.apply(null, arguments).paddingInner(1));
}
function jJ(e) {
    return function() {
        return e;
    };
}
function MJ(e) {
    return +e;
}
const NJ = [
    0,
    1
];
function PJ(e) {
    return e;
}
function FJ(e, t) {
    if (t -= e = +e) {
        return function(n) {
            return (n - e) / t;
        };
    }
    return jJ(isNaN(t) ? NaN : 0.5);
}
function IJ(e, t) {
    let n;
    if (e > t) {
        n = e;
        e = t;
        t = n;
    }
    return function(n) {
        return Math.max(e, Math.min(t, n));
    };
}
function LJ([r, i], t, n) {
    let a = t[0];
    const o = t[1];
    if (i < r) {
        r = FJ(i, r);
        a = n(o, a);
    } else {
        r = FJ(r, i);
        a = n(a, o);
    }
    return function(e) {
        return a(r(e));
    };
}
function RJ(e, t, n) {
    const r = Math.min(e.length, t.length) - 1;
    const i = Array(r);
    const a = Array(r);
    let o = -1;
    for(e[r] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++o < r;){
        i[o] = FJ(e[o], e[o + 1]);
        a[o] = n(t[o], t[o + 1]);
    }
    return function(t) {
        const n = TU_right(e, t, 1, r) - 1;
        return a[n](i[n](t));
    };
}
function zJ(e, t) {
    return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown());
}
function BJ() {
    let e = NJ;
    let t = NJ;
    let n = kG;
    let r;
    let i;
    let a;
    let o = PJ;
    let s;
    let c;
    let l;
    function u() {
        const n = Math.min(e.length, t.length);
        if (o !== PJ) {
            o = IJ(e[0], e[n - 1]);
        }
        s = n > 2 ? RJ : LJ;
        l = null;
        c = null;
        return d;
    }
    function d(i) {
        if (i == null || isNaN(i = +i)) {
            return a;
        }
        return (c ||= s(e.map(r), t, n))(r(o(i)));
    }
    d.invert = function(n) {
        return o(i((l ||= s(t, e.map(r), SG))(n)));
    };
    d.domain = function(t) {
        if (arguments.length) {
            e = Array.from(t, MJ);
            return u();
        }
        return e.slice();
    };
    d.range = function(e) {
        if (arguments.length) {
            t = Array.from(e);
            return u();
        }
        return t.slice();
    };
    d.rangeRound = function(e) {
        t = Array.from(e);
        n = AG;
        return u();
    };
    d.clamp = function(e) {
        if (arguments.length) {
            o = e ? true : PJ;
            return u();
        }
        return o !== PJ;
    };
    d.interpolate = function(e) {
        if (arguments.length) {
            n = e;
            return u();
        }
        return n;
    };
    d.unknown = function(e) {
        if (arguments.length) {
            a = e;
            return d;
        }
        return a;
    };
    return function(e, t) {
        r = e;
        i = t;
        return u();
    };
}
function VJ() {
    return BJ()(PJ, PJ);
}
function HJ(e, t, n, r) {
    const i = BU(e, t, n);
    let a;
    r = UG(r ?? `,f`);
    switch(r.type){
        case `s`:
            const o = Math.max(Math.abs(e), Math.abs(t));
            if (r.precision == null && !isNaN(a = aK(i, o))) {
                r.precision = a;
            }
            return nK(r, o);
        case ``:
        case `e`:
        case `g`:
        case `p`:
        case `r`:
            if (r.precision == null && !isNaN(a = oK(i, Math.max(Math.abs(e), Math.abs(t))))) {
                r.precision = a - (r.type === `e`);
            }
            break;
        case `f`:
        case `%`:
            if (r.precision == null && !isNaN(a = iK(i))) {
                r.precision = a - (r.type === `%`) * 2;
            }
    }
    return tK(r);
}
function UJ(e) {
    const e_domain = e.domain;
    e.ticks = function(e) {
        const n = e_domain();
        return RU(n[0], n[n.length - 1], e ?? 10);
    };
    e.tickFormat = function(e, n) {
        const r = e_domain();
        return HJ(r[0], r[r.length - 1], e ?? 10, n);
    };
    e.nice = function(n) {
        n ??= 10;
        const r = e_domain();
        let i = 0;
        let a = r.length - 1;
        let o = r[i];
        let s = r[a];
        let c;
        let l;
        let u = 10;
        for(s < o && (l = o, o = s, s = l, l = i, i = a, a = l); u-- > 0;){
            l = zU(o, s, n);
            if (l === c) {
                r[i] = o;
                r[a] = s;
                return e_domain(r);
            }
            if (l > 0) {
                o = Math.floor(o / l) * l;
                s = Math.ceil(s / l) * l;
            } else if (l < 0) {
                o = Math.ceil(o * l) / l;
                s = Math.floor(s * l) / l;
            } else {
                break;
            }
            c = l;
        }
        return e;
    };
    return e;
}
function WJ() {
    const e = VJ();
    e.copy = function() {
        return zJ(e, WJ());
    };
    wJ.apply(e, arguments);
    return UJ(e);
}
function GJ(e) {
    let t;
    function n(e) {
        if (e == null || isNaN(e = +e)) {
            return t;
        }
        return e;
    }
    n.invert = n;
    n.domain = n.range = function(t) {
        if (arguments.length) {
            e = Array.from(t, MJ);
            return n;
        }
        return e.slice();
    };
    n.unknown = function(e) {
        if (arguments.length) {
            t = e;
            return n;
        }
        return t;
    };
    n.copy = function() {
        return GJ(e).unknown(t);
    };
    e = arguments.length ? Array.from(e, MJ) : [
        0,
        1
    ];
    return UJ(n);
}
function KJ(e, t) {
    e = e.slice();
    let n = 0;
    let r = e.length - 1;
    let i = e[n];
    let a = e[r];
    let o;
    if (a < i) {
        o = n;
        n = r;
        r = o;
        o = i;
        i = a;
        a = o;
    }
    e[n] = t.floor(i);
    e[r] = t.ceil(a);
    return e;
}
function qJ(e) {
    return Math.log(e);
}
function JJ(e) {
    return Math.exp(e);
}
function YJ(e) {
    return -Math.log(-e);
}
function XJ(e) {
    return -Math.exp(-e);
}
function ZJ(e) {
    if (isFinite(e)) {
        return +`1e${e}`;
    }
    if (e < 0) {
        return 0;
    }
    return e;
}
function QJ(e) {
    if (e === 10) {
        return ZJ;
    }
    if (e === Math.E) {
        return Math.exp;
    }
    return (t)=>e ** +t;
}
function $J(e) {
    if (e === Math.E) {
        return Math.log;
    }
    return e === 10 && Math.log10 || e === 2 && Math.log2 || (e = Math.log(e), (t)=>Math.log(t) / e);
}
function eY(e) {
    return (t, n)=>-e(-t, n);
}
function tY(e) {
    let t = e(qJ, JJ);
    let t_domain = t.domain;
    let r = 10;
    let i;
    let a;
    function o() {
        i = $J(r);
        a = QJ(r);
        if (t_domain()[0] < 0) {
            i = eY(i);
            a = eY(a);
            e(YJ, XJ);
        } else {
            e(qJ, JJ);
        }
        return t;
    }
    t.base = function(e) {
        if (arguments.length) {
            r = +e;
            return o();
        }
        return r;
    };
    t.domain = function(e) {
        if (arguments.length) {
            t_domain(e);
            return o();
        }
        return t_domain();
    };
    t.ticks = (e)=>{
        let t = t_domain();
        let o = t[0];
        let s = t[t.length - 1];
        let c = s < o;
        if (c) {
            [o, s] = [
                s,
                o
            ];
        }
        let l = i(o);
        let u = i(s);
        let d;
        let f;
        let p = e == null ? 10 : +e;
        let m = [];
        if (!(r % 1) && u - l < p) {
            l = Math.floor(l);
            u = Math.ceil(u);
            if (o > 0) {
                for(; l <= u; ++l){
                    for(d = 1; d < r; ++d){
                        f = l < 0 ? d / a(-l) : d * a(l);
                        if (!(f < o)) {
                            if (f > s) {
                                break;
                            }
                            m.push(f);
                        }
                    }
                }
            } else {
                for(; l <= u; ++l){
                    for(d = r - 1; d >= 1; --d){
                        f = l > 0 ? d / a(-l) : d * a(l);
                        if (!(f < o)) {
                            if (f > s) {
                                break;
                            }
                            m.push(f);
                        }
                    }
                }
            }
            if (m.length * 2 < p) {
                m = RU(o, s, p);
            }
        } else {
            m = RU(l, u, Math.min(u - l, p)).map(a);
        }
        if (c) {
            return m.reverse();
        }
        return m;
    };
    t.tickFormat = (e, n)=>{
        e ??= 10;
        n ??= r === 10 ? `s` : `,`;
        if (typeof n !== `function`) {
            if (!(r % 1) && (n = UG(n)).precision == null) {
                n.trim = true;
            }
            n = tK(n);
        }
        if (e === Infinity) {
            return n;
        }
        let o = Math.max(1, r * e / t.ticks().length);
        return (e)=>{
            let t = e / a(Math.round(i(e)));
            if (t * r < r - 0.5) {
                t *= r;
            }
            if (t <= o) {
                return n(e);
            }
            return ``;
        };
    };
    t.nice = ()=>t_domain(KJ(t_domain(), {
            floor: (e)=>a(Math.floor(i(e))),
            ceil: (e)=>a(Math.ceil(i(e)))
        }));
    return t;
}
function nY() {
    let e = tY(BJ()).domain([
        1,
        10
    ]);
    e.copy = ()=>zJ(e, nY()).base(e.base());
    wJ.apply(e, arguments);
    return e;
}
function rY(e) {
    return function(t) {
        return Math.sign(t) * Math.log1p(Math.abs(t / e));
    };
}
function iY(e) {
    return function(t) {
        return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
    };
}
function aY(e) {
    let t = 1;
    const n = e(rY(t), iY(t));
    n.constant = function(n) {
        if (arguments.length) {
            return e(rY(t = +n), iY(t));
        }
        return t;
    };
    return UJ(n);
}
function oY() {
    const e = aY(BJ());
    e.copy = function() {
        return zJ(e, oY()).constant(e.constant());
    };
    return wJ.apply(e, arguments);
}
function sY(e) {
    return function(t) {
        if (t < 0) {
            return -((-t) ** +e);
        }
        return t ** +e;
    };
}
function cY(e) {
    if (e < 0) {
        return -Math.sqrt(-e);
    }
    return Math.sqrt(e);
}
function lY(e) {
    if (e < 0) {
        return -e * e;
    }
    return e * e;
}
function uY(e) {
    const t = e(PJ, PJ);
    let n = 1;
    function r() {
        switch(n){
            case 1:
                return e(PJ, PJ);
            case 0.5:
                return e(cY, lY);
            default:
                return e(sY(n), sY(1 / n));
        }
    }
    t.exponent = function(e) {
        if (arguments.length) {
            n = +e;
            return r();
        }
        return n;
    };
    return UJ(t);
}
function dY() {
    const e = uY(BJ());
    e.copy = function() {
        return zJ(e, dY()).exponent(e.exponent());
    };
    wJ.apply(e, arguments);
    return e;
}
function fY() {
    return dY.apply(null, arguments).exponent(0.5);
}
function pY(e) {
    return Math.sign(e) * e * e;
}
function mY(e) {
    return Math.sign(e) * Math.sqrt(Math.abs(e));
}
function hY() {
    const e = VJ();
    let t = [
        0,
        1
    ];
    let n = false;
    let r;
    function i(t) {
        const i = mY(e(t));
        if (isNaN(i)) {
            return r;
        }
        if (n) {
            return Math.round(i);
        }
        return i;
    }
    i.invert = function(t) {
        return e.invert(pY(t));
    };
    i.domain = function(t) {
        if (arguments.length) {
            e.domain(t);
            return i;
        }
        return e.domain();
    };
    i.range = function(n) {
        if (arguments.length) {
            e.range((t = Array.from(n, MJ)).map(pY));
            return i;
        }
        return t.slice();
    };
    i.rangeRound = function(e) {
        return i.range(e).round(true);
    };
    i.round = function(e) {
        if (arguments.length) {
            n = !!e;
            return i;
        }
        return n;
    };
    i.clamp = function(t) {
        if (arguments.length) {
            e.clamp(t);
            return i;
        }
        return e.clamp();
    };
    i.unknown = function(e) {
        if (arguments.length) {
            r = e;
            return i;
        }
        return r;
    };
    i.copy = function() {
        return hY(e.domain(), t).round(n).clamp(e.clamp()).unknown(r);
    };
    wJ.apply(i, arguments);
    return UJ(i);
}
function gY() {
    let e = [];
    let t = [];
    let n = [];
    let r;
    function i() {
        let r = 0;
        const i = Math.max(1, t.length);
        for(n = Array(i - 1); ++r < i;){
            n[r - 1] = KU(e, r / i);
        }
        return a;
    }
    function a(e) {
        if (e == null || isNaN(e = +e)) {
            return r;
        }
        return t[TU_right(n, e)];
    }
    a.invertExtent = function(r) {
        const i = t.indexOf(r);
        if (i < 0) {
            return [
                NaN,
                NaN
            ];
        }
        return [
            i > 0 ? n[i - 1] : e[0],
            i < n.length ? n[i] : e[e.length - 1]
        ];
    };
    a.domain = function(t) {
        if (!arguments.length) {
            return e.slice();
        }
        e = [];
        for (let n of t){
            if (n != null && !isNaN(n = +n)) {
                e.push(n);
            }
        }
        e.sort(yU);
        return i();
    };
    a.range = function(e) {
        if (arguments.length) {
            t = Array.from(e);
            return i();
        }
        return t.slice();
    };
    a.unknown = function(e) {
        if (arguments.length) {
            r = e;
            return a;
        }
        return r;
    };
    a.quantiles = function() {
        return n.slice();
    };
    a.copy = function() {
        return gY().domain(e).range(t).unknown(r);
    };
    return wJ.apply(a, arguments);
}
function _Y() {
    let e = 0;
    let t = 1;
    let n = 1;
    let r = [
        0.5
    ];
    let i = [
        0,
        1
    ];
    let a;
    function o(e) {
        if (e != null && e <= e) {
            return i[TU_right(r, e, 0, n)];
        }
        return a;
    }
    function s() {
        let i = -1;
        for(r = Array(n); ++i < n;){
            r[i] = ((i + 1) * t - (i - n) * e) / (n + 1);
        }
        return o;
    }
    o.domain = function(n) {
        if (arguments.length) {
            [e, t] = n;
            e = +e;
            t = +t;
            return s();
        }
        return [
            e,
            t
        ];
    };
    o.range = function(e) {
        if (arguments.length) {
            n = (i = Array.from(e)).length - 1;
            return s();
        }
        return i.slice();
    };
    o.invertExtent = function(a) {
        const o = i.indexOf(a);
        if (o < 0) {
            return [
                NaN,
                NaN
            ];
        }
        if (o < 1) {
            return [
                e,
                r[0]
            ];
        }
        if (o >= n) {
            return [
                r[n - 1],
                t
            ];
        }
        return [
            r[o - 1],
            r[o]
        ];
    };
    o.unknown = function(e) {
        if (arguments.length) {
            a = e;
        }
        return o;
    };
    o.thresholds = function() {
        return r.slice();
    };
    o.copy = function() {
        return _Y().domain([
            e,
            t
        ]).range(i).unknown(a);
    };
    return wJ.apply(UJ(o), arguments);
}
function vY() {
    let e = [
        0.5
    ];
    let t = [
        0,
        1
    ];
    let n;
    let r = 1;
    function i(i) {
        if (i != null && i <= i) {
            return t[TU_right(e, i, 0, r)];
        }
        return n;
    }
    i.domain = function(n) {
        if (arguments.length) {
            e = Array.from(n);
            r = Math.min(e.length, t.length - 1);
            return i;
        }
        return e.slice();
    };
    i.range = function(n) {
        if (arguments.length) {
            t = Array.from(n);
            r = Math.min(e.length, t.length - 1);
            return i;
        }
        return t.slice();
    };
    i.invertExtent = function(n) {
        const r = t.indexOf(n);
        return [
            e[r - 1],
            e[r]
        ];
    };
    i.unknown = function(e) {
        if (arguments.length) {
            n = e;
            return i;
        }
        return n;
    };
    i.copy = function() {
        return vY().domain(e).range(t).unknown(n);
    };
    return wJ.apply(i, arguments);
}
function yY(e) {
    return new Date(e);
}
function bY(e) {
    if (e instanceof Date) {
        return +e;
    }
    return Math.round(e);
}
function xY(e, t, n, r, i, a, o, s, c, l) {
    const u = VJ();
    const { invert, domain } = u;
    const p = l(`.%L`);
    const m = l(`:%S`);
    const h = l(`%I:%M`);
    const g = l(`%I %p`);
    const _ = l(`%a %d`);
    const v = l(`%b %d`);
    const y = l(`%B`);
    const b = l(`%Y`);
    function x(e) {
        return (c(e) < e ? p : s(e) < e ? m : o(e) < e ? h : a(e) < e ? g : r(e) < e ? i(e) < e ? _ : v : n(e) < e ? y : b)(e);
    }
    u.invert = function(e) {
        return new Date(Math.round(invert(e)));
    };
    u.domain = function(e) {
        if (arguments.length) {
            return domain(Array.from(e, bY));
        }
        return domain().map(yY);
    };
    u.ticks = function(t) {
        const n = domain();
        return e(n[0], n[n.length - 1], t ?? 10);
    };
    u.tickFormat = function(e, t) {
        if (t == null) {
            return x;
        }
        return l(t);
    };
    u.nice = function(e) {
        const n = domain();
        if (!(e && typeof e.range === `function`)) {
            e = t(n[0], n[n.length - 1], e ?? 10);
        }
        if (e) {
            return domain(KJ(n, e));
        }
        return u;
    };
    u.copy = function() {
        return zJ(u, xY(e, t, n, r, i, a, o, s, c, l));
    };
    return u;
}
function SY() {
    return wJ.apply(xY(YK, XK, WK, HK, DK, CK, xK, yK, vK, yJ).domain([
        new Date(2000, 0, 1),
        new Date(2000, 0, 2)
    ]), arguments);
}
function CY() {
    return wJ.apply(xY(qK, JK, GK, UK, FK, wK, SK, bK, vK, bJ).domain([
        Date.UTC(2000, 0, 1),
        Date.UTC(2000, 0, 2)
    ]), arguments);
}
function wY() {
    let e = 0;
    let t = 1;
    let n;
    let r;
    let i;
    let a;
    let o = PJ;
    let s = false;
    let c;
    function l(e) {
        if (e == null || isNaN(e = +e)) {
            return c;
        }
        return o(i === 0 ? 0.5 : (e = (a(e) - n) * i, s ? Math.max(0, Math.min(1, e)) : e));
    }
    l.domain = function(o) {
        if (arguments.length) {
            [e, t] = o;
            n = a(e = +e);
            r = a(t = +t);
            i = n === r ? 0 : 1 / (r - n);
            return l;
        }
        return [
            e,
            t
        ];
    };
    l.clamp = function(e) {
        if (arguments.length) {
            s = !!e;
            return l;
        }
        return s;
    };
    l.interpolator = function(e) {
        if (arguments.length) {
            o = e;
            return l;
        }
        return o;
    };
    function u(e) {
        return function(t) {
            let n;
            let r;
            if (arguments.length) {
                [n, r] = t;
                o = e(n, r);
                return l;
            }
            return [
                o(0),
                o(1)
            ];
        };
    }
    l.range = u(kG);
    l.rangeRound = u(AG);
    l.unknown = function(e) {
        if (arguments.length) {
            c = e;
            return l;
        }
        return c;
    };
    return function(o) {
        a = o;
        n = o(e);
        r = o(t);
        i = n === r ? 0 : 1 / (r - n);
        return l;
    };
}
function TY(e, t) {
    return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown());
}
function EY() {
    const e = UJ(wY()(PJ));
    e.copy = function() {
        return TY(e, EY());
    };
    return TJ.apply(e, arguments);
}
function DY() {
    const e = tY(wY()).domain([
        1,
        10
    ]);
    e.copy = function() {
        return TY(e, DY()).base(e.base());
    };
    return TJ.apply(e, arguments);
}
function OY() {
    const e = aY(wY());
    e.copy = function() {
        return TY(e, OY()).constant(e.constant());
    };
    return TJ.apply(e, arguments);
}
function kY() {
    const e = uY(wY());
    e.copy = function() {
        return TY(e, kY()).exponent(e.exponent());
    };
    return TJ.apply(e, arguments);
}
function AY() {
    return kY.apply(null, arguments).exponent(0.5);
}
function jY() {
    let e = [];
    let t = PJ;
    function n(n) {
        if (n != null && !isNaN(n = +n)) {
            return t((TU_right(e, n, 1) - 1) / (e.length - 1));
        }
    }
    n.domain = function(t) {
        if (!arguments.length) {
            return e.slice();
        }
        e = [];
        for (let n of t){
            if (n != null && !isNaN(n = +n)) {
                e.push(n);
            }
        }
        e.sort(yU);
        return n;
    };
    n.interpolator = function(e) {
        if (arguments.length) {
            t = e;
            return n;
        }
        return t;
    };
    n.range = function() {
        return e.map((n, r)=>t(r / (e.length - 1)));
    };
    n.quantiles = function(t) {
        return Array.from({
            length: t + 1
        }, (n, r)=>GU(e, r / t));
    };
    n.copy = function() {
        return jY(t).domain(e);
    };
    return TJ.apply(n, arguments);
}
function MY() {
    let e = 0;
    let t = 0.5;
    let n = 1;
    let r = 1;
    let i;
    let a;
    let o;
    let s;
    let c;
    let l = PJ;
    let u;
    let d = false;
    let f;
    function p(e) {
        if (e == null || isNaN(e = +e)) {
            return f;
        }
        e = 0.5 + ((e = +u(e)) - a) * (r * e < r * a ? s : c);
        return l(d ? Math.max(0, Math.min(1, e)) : e);
    }
    p.domain = function(l) {
        if (arguments.length) {
            [e, t, n] = l;
            i = u(e = +e);
            a = u(t = +t);
            o = u(n = +n);
            s = i === a ? 0 : 0.5 / (a - i);
            c = a === o ? 0 : 0.5 / (o - a);
            r = a < i ? -1 : 1;
            return p;
        }
        return [
            e,
            t,
            n
        ];
    };
    p.clamp = function(e) {
        if (arguments.length) {
            d = !!e;
            return p;
        }
        return d;
    };
    p.interpolator = function(e) {
        if (arguments.length) {
            l = e;
            return p;
        }
        return l;
    };
    function m(e) {
        return function(t) {
            let n;
            let r;
            let i;
            if (arguments.length) {
                [n, r, i] = t;
                l = IG(e, [
                    n,
                    r,
                    i
                ]);
                return p;
            }
            return [
                l(0),
                l(0.5),
                l(1)
            ];
        };
    }
    p.range = m(kG);
    p.rangeRound = m(AG);
    p.unknown = function(e) {
        if (arguments.length) {
            f = e;
            return p;
        }
        return f;
    };
    return function(l) {
        u = l;
        i = l(e);
        a = l(t);
        o = l(n);
        s = i === a ? 0 : 0.5 / (a - i);
        c = a === o ? 0 : 0.5 / (o - a);
        r = a < i ? -1 : 1;
        return p;
    };
}
function NY() {
    const e = UJ(MY()(PJ));
    e.copy = function() {
        return TY(e, NY());
    };
    return TJ.apply(e, arguments);
}
function PY() {
    const e = tY(MY()).domain([
        0.1,
        1,
        10
    ]);
    e.copy = function() {
        return TY(e, PY()).base(e.base());
    };
    return TJ.apply(e, arguments);
}
function FY() {
    const e = aY(MY());
    e.copy = function() {
        return TY(e, FY()).constant(e.constant());
    };
    return TJ.apply(e, arguments);
}
function IY() {
    const e = uY(MY());
    e.copy = function() {
        return TY(e, IY()).exponent(e.exponent());
    };
    return TJ.apply(e, arguments);
}
function LY() {
    return IY.apply(null, arguments).exponent(0.5);
}
const RY = s({
    scaleBand: ()=>OJ,
    scaleDiverging: ()=>NY,
    scaleDivergingLog: ()=>PY,
    scaleDivergingPow: ()=>IY,
    scaleDivergingSqrt: ()=>LY,
    scaleDivergingSymlog: ()=>FY,
    scaleIdentity: ()=>GJ,
    scaleImplicit: ()=>EJ,
    scaleLinear: ()=>WJ,
    scaleLog: ()=>nY,
    scaleOrdinal: ()=>DJ,
    scalePoint: ()=>AJ,
    scalePow: ()=>dY,
    scaleQuantile: ()=>gY,
    scaleQuantize: ()=>_Y,
    scaleRadial: ()=>hY,
    scaleSequential: ()=>EY,
    scaleSequentialLog: ()=>DY,
    scaleSequentialPow: ()=>kY,
    scaleSequentialQuantile: ()=>jY,
    scaleSequentialSqrt: ()=>AY,
    scaleSequentialSymlog: ()=>OY,
    scaleSqrt: ()=>fY,
    scaleSymlog: ()=>oY,
    scaleThreshold: ()=>vY,
    scaleTime: ()=>SY,
    scaleUtc: ()=>CY,
    tickFormat: ()=>HJ
});
function zY(e) {
    const t = RY;
    if (e in t && typeof t[e] === `function`) {
        return t[e]();
    }
    const n = `scale${LM(e)}`;
    if (n in t && typeof t[n] === `function`) {
        return t[n]();
    }
}
function BY(e, t, n) {
    if (typeof e === `function`) {
        return e.copy().domain(t).range(n);
    }
    if (e != null) {
        const r = zY(e);
        if (r != null) {
            r.domain(t).range(n);
            return r;
        }
    }
}
function VY(e, t, n, r) {
    if (n != null && r != null) {
        if (typeof e.scale === `function`) {
            return BY(e.scale, n, r);
        }
        return BY(t, n, r);
    }
}
function HY(e) {
    return `scale${LM(e)}`;
}
function UY(e) {
    return HY(e) in RY;
}
const WY = (e, t, n)=>{
    if (e != null) {
        var r = e.scale;
        var i = e.type;
        if (r === `auto`) {
            if (i === `category` && n && (n.indexOf(`LineChart`) >= 0 || n.indexOf(`AreaChart`) >= 0 || n.indexOf(`ComposedChart`) >= 0 && !t)) {
                return `point`;
            }
            if (i === `category`) {
                return `band`;
            }
            return `linear`;
        }
        if (typeof r === `string`) {
            if (UY(r)) {
                return r;
            }
            return `point`;
        }
    }
};
function GY(e, t) {
    for(var n = 0, r = e.length, i = e[0] < e[e.length - 1]; n < r;){
        const a = Math.floor((n + r) / 2);
        if (i ? e[a] < t : e[a] > t) {
            n = a + 1;
        } else {
            r = a;
        }
    }
    return n;
}
function KY(e, t) {
    if (e) {
        const n = t ?? e.domain();
        const r = n.map((t)=>e(t) ?? 0);
        const i = e.range();
        if (!(n.length === 0 || i.length < 2)) {
            return (e)=>{
                var t = GY(r, e);
                if (t <= 0) {
                    return n[0];
                }
                if (t >= n.length) {
                    return n[n.length - 1];
                }
                var i = r[t - 1] ?? 0;
                var a = r[t] ?? 0;
                if (Math.abs(e - i) <= Math.abs(e - a)) {
                    return n[t - 1];
                }
                return n[t];
            };
        }
    }
}
function qY(e) {
    if (e != null) {
        if (`invert` in e && typeof e.invert === `function`) {
            return e.invert.bind(e);
        }
        return KY(e, undefined);
    }
}
function $Y(e, t) {
    return iX(e) || rX(e, t) || tX(e, t) || eX();
}
function eX() {
    throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function tX(e, t) {
    if (e) {
        if (typeof e === `string`) {
            return nX(e, t);
        }
        let n = Object.prototype.toString.call(e).slice(8, -1);
        if (n === `Object` && e.constructor) {
            n = e.constructor.name;
        }
        if (n === `Map` || n === `Set`) {
            return Array.from(e);
        }
        if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
            return nX(e, t);
        }
        return undefined;
    }
}
function nX(e, t) {
    if (t == null || t > e.length) {
        t = e.length;
    }
    for(var n = 0, r = Array(t); n < t; n++){
        r[n] = e[n];
    }
    return r;
}
function rX(e, t) {
    let n = e == null ? null : typeof Symbol !== "undefined" && e[Symbol.iterator] || e[`@@iterator`];
    if (n != null) {
        let r;
        let i;
        let a;
        let o;
        const s = [];
        let c = true;
        let l = false;
        try {
            a = (n = n.call(e)).next;
            if (t === 0) {
                if (Object(n) !== n) {
                    return;
                }
                c = false;
            } else {
                for(; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
            }
        } catch (error) {
            l = true;
            i = error;
        } finally{
            try {
                if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
                    return;
                }
            } finally{
                if (l) {
                    throw i;
                }
            }
        }
        return s;
    }
}
function iX(e) {
    if (Array.isArray(e)) {
        return e;
    }
}
const domain = [
    0,
    `auto`
];
const oX = {
    allowDataOverflow: false,
    allowDecimals: true,
    allowDuplicatedCategory: true,
    angle: 0,
    dataKey: undefined,
    domain: undefined,
    height: 30,
    hide: true,
    id: 0,
    includeHidden: false,
    interval: `preserveEnd`,
    minTickGap: 5,
    mirror: false,
    name: undefined,
    orientation: `bottom`,
    padding: {
        left: 0,
        right: 0
    },
    reversed: false,
    scale: `auto`,
    tick: true,
    tickCount: 5,
    tickFormatter: undefined,
    ticks: undefined,
    type: `category`,
    unit: undefined,
    niceTicks: `auto`
};
const sX = (e, t)=>e.cartesianAxis.xAxis[t];
const cX = (e, t)=>sX(e, t) ?? oX;
const lX = {
    allowDataOverflow: false,
    allowDecimals: true,
    allowDuplicatedCategory: true,
    angle: 0,
    dataKey: undefined,
    domain,
    hide: true,
    id: 0,
    includeHidden: false,
    interval: `preserveEnd`,
    minTickGap: 5,
    mirror: false,
    name: undefined,
    orientation: `left`,
    padding: {
        top: 0,
        bottom: 0
    },
    reversed: false,
    scale: `auto`,
    tick: true,
    tickCount: 5,
    tickFormatter: undefined,
    ticks: undefined,
    type: `number`,
    unit: undefined,
    niceTicks: `auto`,
    width: 60
};
const uX = (e, t)=>e.cartesianAxis.yAxis[t];
const dX = (e, t)=>uX(e, t) ?? lX;
const fX = {
    domain: [
        0,
        `auto`
    ],
    includeHidden: false,
    reversed: false,
    allowDataOverflow: false,
    allowDuplicatedCategory: false,
    dataKey: undefined,
    id: 0,
    name: ``,
    range: [
        64,
        64
    ],
    scale: `auto`,
    type: `number`,
    unit: ``
};
const pX = (e, t)=>e.cartesianAxis.zAxis[t] ?? fX;
const mX = (e, t, n)=>{
    switch(t){
        case `xAxis`:
            return cX(e, n);
        case `yAxis`:
            return dX(e, n);
        case `zAxis`:
            return pX(e, n);
        case `angleAxis`:
            return QH(e, n);
        case `radiusAxis`:
            return $H(e, n);
        default:
            throw Error(`Unexpected axis type: ${t}`);
    }
};
const hX = (e, t, n)=>{
    switch(t){
        case `xAxis`:
            return cX(e, n);
        case `yAxis`:
            return dX(e, n);
        default:
            throw Error(`Unexpected axis type: ${t}`);
    }
};
const gX = (e, t, n)=>{
    switch(t){
        case `xAxis`:
            return cX(e, n);
        case `yAxis`:
            return dX(e, n);
        case `angleAxis`:
            return QH(e, n);
        case `radiusAxis`:
            return $H(e, n);
        default:
            throw Error(`Unexpected axis type: ${t}`);
    }
};
const _X = (e)=>e.graphicalItems.cartesianItems.some((e)=>e.type === `bar`) || e.graphicalItems.polarItems.some((e)=>e.type === `radialBar`);
function vX(e, t) {
    return (n)=>{
        switch(e){
            case `xAxis`:
                return `xAxisId` in n && n.xAxisId === t;
            case `yAxis`:
                return `yAxisId` in n && n.yAxisId === t;
            case `zAxis`:
                return `zAxisId` in n && n.zAxisId === t;
            case `angleAxis`:
                return `angleAxisId` in n && n.angleAxisId === t;
            case `radiusAxis`:
                return `radiusAxisId` in n && n.radiusAxisId === t;
            default:
                return false;
        }
    };
}
const yX = (e)=>e.graphicalItems.cartesianItems;
const bX = $([
    sU,
    cU
], vX);
const xX = (e, t, n)=>e.filter(n).filter((e)=>t?.includeHidden === true || !e.hide);
const SX = $([
    yX,
    mX,
    bX
], xX, {
    memoizeOptions: {
        resultEqualityCheck: pU
    }
});
const CX = $([
    SX
], (e)=>e.filter((e)=>e.type === `area` || e.type === `bar`).filter(dU));
const wX = (e)=>e.filter((e)=>!(`stackId` in e) || e.stackId === undefined);
const TX = $([
    SX
], wX);
const EX = (e)=>e.map((e)=>e.data).filter(Boolean).flat(1);
const DX = $([
    SX
], (e)=>e.some((e)=>!e.data));
const OX = $([
    SX
], EX, {
    memoizeOptions: {
        resultEqualityCheck: pU
    }
});
const kX = (e, t)=>{
    var t_chartData = t.chartData;
    var r = t_chartData === undefined ? [] : t_chartData;
    var t_dataStartIndex = t.dataStartIndex;
    var t_dataEndIndex = t.dataEndIndex;
    if (e.length > 0) {
        return e;
    }
    return r.slice(t_dataStartIndex, t_dataEndIndex + 1);
};
const AX = $([
    OX,
    vH
], kX);
const jX = (e, t, n)=>{
    if (t?.dataKey == null) {
        if (n.length > 0) {
            return n.map((e)=>e.dataKey).flatMap((t)=>e.map((e)=>({
                        value: Fz(e, t)
                    })));
        }
        return e.map((e)=>({
                value: e
            }));
    }
    return e.map((e)=>({
            value: Fz(e, t.dataKey)
        }));
};
const MX = (e, t, n, r, i, a)=>{
    var r_chartData = r.chartData;
    var s = r_chartData === undefined ? [] : r_chartData;
    var r_dataStartIndex = r.dataStartIndex;
    var r_dataEndIndex = r.dataEndIndex;
    var u = jX(e, t, n);
    if (i && t?.dataKey != null && a.length > 0) {
        return [
            ...s.slice(r_dataStartIndex, r_dataEndIndex + 1).map((e)=>({
                    value: Fz(e, t.dataKey)
                })).filter((e)=>e.value != null),
            ...u
        ];
    }
    return u;
};
const NX = $([
    AX,
    mX,
    SX,
    vH,
    DX,
    OX
], MX);
function PX(e) {
    if (jM(e) || e instanceof Date) {
        const t = Number(e);
        if (Oz(t)) {
            return t;
        }
    }
}
function FX(e) {
    if (Array.isArray(e)) {
        const t = [
            PX(e[0]),
            PX(e[1])
        ];
        if (xH(t)) {
            return t;
        }
        return undefined;
    }
    const n = PX(e);
    if (n != null) {
        return [
            n,
            n
        ];
    }
}
function IX(e) {
    return e.map(PX).filter(RM);
}
function LX(e, t) {
    const n = PX(e);
    const r = PX(t);
    if (n == null && r == null) {
        return 0;
    }
    if (n == null) {
        return -1;
    }
    if (r == null) {
        return 1;
    }
    return n - r;
}
const RX = $([
    NX
], (e)=>e?.map((e)=>e.value).sort(LX));
function zX(e, t) {
    switch(e){
        case `xAxis`:
            return t.direction === `x`;
        case `yAxis`:
            return t.direction === `y`;
        default:
            return false;
    }
}
function BX(e, t, n) {
    if (!n || !n.length) {
        return [];
    }
    let r;
    if (typeof t === `number` && !OM(t)) {
        r = t;
    } else if (Array.isArray(t)) {
        const i = IX(t);
        if (i.length > 0) {
            r = Math.max(...i);
        }
    }
    if (r == null) {
        return [];
    }
    return IX(n.flatMap((t)=>{
        var n = Fz(e, t.dataKey);
        var i;
        var a;
        if (Array.isArray(n)) {
            var o = $Y(n, 2);
            i = o[0];
            a = o[1];
        } else {
            a = n;
            i = n;
        }
        if (Oz(i) && Oz(a)) {
            return [
                r - i,
                r + a
            ];
        }
    }));
}
const VX = (e)=>gX(e, hU(e), gU(e));
const HX = $([
    VX
], (e)=>e?.dataKey);
const UX = $([
    CX,
    vH,
    VX
], uU);
const WX = (e, t, n, r)=>{
    var i = t.reduce((acc, item)=>{
        if (item.stackId == null) {
            return acc;
        }
        var n = acc[item.stackId];
        n ??= [];
        n.push(item);
        acc[item.stackId] = n;
        return acc;
    }, {});
    return Object.fromEntries(Object.entries(i).map(([a, o])=>{
        var graphicalItems = r ? [
            ...o
        ].reverse() : o;
        return [
            a,
            {
                stackedData: Bz(e, graphicalItems.map(lU), n),
                graphicalItems
            }
        ];
    }));
};
const GX = $([
    UX,
    CX,
    LH,
    RH
], WX);
const KX = (e, t, n, r)=>{
    var t_dataStartIndex = t.dataStartIndex;
    var t_dataEndIndex = t.dataEndIndex;
    if (r == null && n !== `zAxis`) {
        return Kz(e, t_dataStartIndex, t_dataEndIndex);
    }
};
const qX = $([
    mX
], (e)=>e.allowDataOverflow);
const JX = (e)=>{
    if (e == null || !(`domain` in e)) {
        return domain;
    }
    if (e.domain != null) {
        return e.domain;
    }
    if (`ticks` in e && e.ticks != null) {
        if (e.type === `number`) {
            var t = IX(e.ticks);
            return [
                Math.min(...t),
                Math.max(...t)
            ];
        }
        if (e.type === `category`) {
            return e.ticks.map(String);
        }
    }
    return e?.domain ?? domain;
};
const YX = $([
    mX
], JX);
const XX = $([
    YX,
    qX
], CH);
const ZX = $([
    GX,
    gH,
    sU,
    XX
], KX, {
    memoizeOptions: {
        resultEqualityCheck: fU
    }
});
const QX = (e)=>e.errorBars;
const $X = (e, t, n)=>e.flatMap((e)=>t[e.id]).filter(Boolean).filter((e)=>zX(n, e));
const eZ = function() {
    const e = [
        ...arguments
    ].filter(Boolean);
    if (e.length !== 0) {
        const t = e.flat();
        return [
            Math.min(...t),
            Math.max(...t)
        ];
    }
};
const tZ = function(e, t, n, r, i, a = []) {
    let o;
    let s;
    if (n.length > 0) {
        n.forEach((e)=>{
            var n = e.data == null ? a : [
                ...e.data
            ];
            var c = r[e.id]?.filter((e)=>zX(i, e));
            n.forEach((n)=>{
                var r = Fz(n, t.dataKey ?? e.dataKey);
                var i = BX(n, r, c);
                if (i.length >= 2) {
                    var a = Math.min(...i);
                    var l = Math.max(...i);
                    if (o == null || a < o) {
                        o = a;
                    }
                    if (s == null || l > s) {
                        s = l;
                    }
                }
                var u = FX(r);
                if (u != null) {
                    o = o == null ? u[0] : Math.min(o, u[0]);
                    s = s == null ? u[1] : Math.max(s, u[1]);
                }
            });
        });
    }
    if (t?.dataKey != null && n.length === 0) {
        e.forEach((e)=>{
            var n = FX(Fz(e, t.dataKey));
            if (n != null) {
                o = o == null ? n[0] : Math.min(o, n[0]);
                s = s == null ? n[1] : Math.max(s, n[1]);
            }
        });
    }
    if (Oz(o) && Oz(s)) {
        return [
            o,
            s
        ];
    }
};
const nZ = $([
    AX,
    mX,
    TX,
    QX,
    sU,
    Pie
], tZ, {
    memoizeOptions: {
        resultEqualityCheck: fU
    }
});
function rZ({ value }) {
    if (jM(value) || value instanceof Date) {
        return value;
    }
}
const iZ = (e, t, n)=>{
    var r = e.map(rZ).filter((e)=>e != null);
    if (n && (t.dataKey == null || t.allowDuplicatedCategory && PM(r))) {
        return hH(0, e.length);
    }
    if (t.allowDuplicatedCategory) {
        return r;
    }
    return Array.from(new Set(r));
};
const aZ = (e)=>e.referenceElements.dots;
const oZ = (e, t, n)=>e.filter((e)=>e.ifOverflow === `extendDomain`).filter((e)=>{
        if (t === `xAxis`) {
            return e.xAxisId === n;
        }
        return e.yAxisId === n;
    });
const sZ = $([
    aZ,
    sU,
    cU
], oZ);
const cZ = (e)=>e.referenceElements.areas;
const lZ = $([
    cZ,
    sU,
    cU
], oZ);
const uZ = (e)=>e.referenceElements.lines;
const dZ = $([
    uZ,
    sU,
    cU
], oZ);
const fZ = (e, t)=>{
    if (e != null) {
        var n = IX(e.map((e)=>{
            if (t === `xAxis`) {
                return e.x;
            }
            return e.y;
        }));
        if (n.length !== 0) {
            return [
                Math.min(...n),
                Math.max(...n)
            ];
        }
    }
};
const pZ = $(sZ, sU, fZ);
const mZ = (e, t)=>{
    if (e != null) {
        var n = IX(e.flatMap((e)=>[
                t === `xAxis` ? e.x1 : e.y1,
                t === `xAxis` ? e.x2 : e.y2
            ]));
        if (n.length !== 0) {
            return [
                Math.min(...n),
                Math.max(...n)
            ];
        }
    }
};
const hZ = $([
    lZ,
    sU
], mZ);
function gZ(e) {
    if (e.x != null) {
        return IX([
            e.x
        ]);
    }
    const t = e.segment?.map((e)=>e.x);
    if (t == null || t.length === 0) {
        return [];
    }
    return IX(t);
}
function _Z(e) {
    if (e.y != null) {
        return IX([
            e.y
        ]);
    }
    const t = e.segment?.map((e)=>e.y);
    if (t == null || t.length === 0) {
        return [];
    }
    return IX(t);
}
const vZ = (e, t)=>{
    if (e != null) {
        var n = e.flatMap((e)=>{
            if (t === `xAxis`) {
                return gZ(e);
            }
            return _Z(e);
        });
        if (n.length !== 0) {
            return [
                Math.min(...n),
                Math.max(...n)
            ];
        }
    }
};
const yZ = $(pZ, $([
    dZ,
    sU
], vZ), hZ, (e, t, n)=>eZ(e, n, t));
const bZ = (e, t, n, r, i, a, o, s, c)=>{
    if (n != null) {
        return n;
    }
    var l = o === `vertical` && s === `xAxis` || o === `horizontal` && s === `yAxis` ? eZ(r, a, i) : eZ(a, i);
    var u = Bie(t, l, e.allowDataOverflow);
    if (u == null && e.allowDataOverflow && l == null && c != null) {
        return c;
    }
    return u;
};
const xZ = $([
    mX,
    YX,
    XX,
    ZX,
    nZ,
    yZ,
    tV,
    sU,
    $([
        mX
    ], (e)=>{
        if (e != null && e.type === `number` && `ticks` in e && e.ticks != null) {
            var t = IX(e.ticks);
            if (t.length !== 0) {
                return [
                    Math.min(...t),
                    Math.max(...t)
                ];
            }
        }
    }, {
        memoizeOptions: {
            resultEqualityCheck: fU
        }
    })
], bZ, {
    memoizeOptions: {
        resultEqualityCheck: fU
    }
});
const SZ = [
    0,
    1
];
const CZ = (e, t, n, r, i, a, o)=>{
    if (e != null && n != null && n.length !== 0 || o !== undefined) {
        var s = e.dataKey;
        var c = e.type;
        var l = Lz(t, a);
        if (l && s == null) {
            return hH(0, n?.length ?? 0);
        }
        if (c === `category`) {
            return iZ(r, e, l);
        }
        if (i === `expand` && !l) {
            return SZ;
        }
        return o;
    }
};
const wZ = $([
    mX,
    tV,
    AX,
    NX,
    LH,
    sU,
    xZ
], CZ);
const TZ = $([
    mX,
    _X,
    zH
], WY);
const EZ = (e, t, n)=>{
    var t_niceTicks = t.niceTicks;
    if (t_niceTicks !== `none`) {
        var i = JX(t);
        var a = Array.isArray(i) && (i[0] === `auto` || i[1] === `auto`);
        if ((t_niceTicks === `snap125` || t_niceTicks === `adaptive`) && t?.tickCount && xH(e)) {
            if (a) {
                return NH(e, t.tickCount, t.allowDecimals, t_niceTicks);
            }
            if (t.type === `number`) {
                return PH(e, t.tickCount, t.allowDecimals, t_niceTicks);
            }
        }
        if (t_niceTicks === `auto` && n === `linear` && t != null && t.tickCount) {
            if (a && xH(e)) {
                return NH(e, t.tickCount, t.allowDecimals, `adaptive`);
            }
            if (t.type === `number` && xH(e)) {
                return PH(e, t.tickCount, t.allowDecimals, `adaptive`);
            }
        }
    }
};
const DZ = $([
    wZ,
    gX,
    TZ
], EZ);
const OZ = (e, t, n, r)=>{
    if (r !== `angleAxis` && e?.type === `number` && xH(t) && Array.isArray(n) && n.length > 0) {
        var i = t[0];
        var a = n[0] ?? 0;
        var o = t[1];
        var s = n[n.length - 1] ?? 0;
        return [
            Math.min(i, a),
            Math.max(o, s)
        ];
    }
    return t;
};
const kZ = $([
    mX,
    wZ,
    DZ,
    sU
], OZ);
const AZ = $($(NX, mX, (e, t)=>{
    if (t && t.type === `number`) {
        var n = Infinity;
        var r = Array.from(IX(e.map((e)=>e.value))).sort((e, t)=>e - t);
        var i = r[0];
        var a = r[r.length - 1];
        if (i == null || a == null) {
            return Infinity;
        }
        var o = a - i;
        if (o === 0) {
            return Infinity;
        }
        for(var s = 0; s < r.length - 1; s++){
            var c = r[s];
            var l = r[s + 1];
            if (c != null && l != null) {
                var u = l - c;
                n = Math.min(n, u);
            }
        }
        return n / o;
    }
}), tV, IH, _B, (e, t, n, r, i)=>i, (e, t, n, r, i)=>{
    if (!Oz(e)) {
        return 0;
    }
    var a = t === `vertical` ? r.height : r.width;
    if (i === `gap`) {
        return e * a / 2;
    }
    if (i === `no-gap`) {
        var o = NM(n, e * a);
        var s = e * a / 2;
        return s - o - (s - o) / a * o;
    }
    return 0;
});
const jZ = (e, t, n)=>{
    var r = cX(e, t);
    if (r == null || typeof r.padding !== `string`) {
        return 0;
    }
    return AZ(e, `xAxis`, t, n, r.padding);
};
const MZ = (e, t, n)=>{
    var r = dX(e, t);
    if (r == null || typeof r.padding !== `string`) {
        return 0;
    }
    return AZ(e, `yAxis`, t, n, r.padding);
};
const NZ = $(cX, jZ, (e, t)=>{
    if (e == null) {
        return {
            left: 0,
            right: 0
        };
    }
    var e_padding = e.padding;
    if (typeof e_padding === `string`) {
        return {
            left: t,
            right: t
        };
    }
    return {
        left: (e_padding.left ?? 0) + t,
        right: (e_padding.right ?? 0) + t
    };
});
const PZ = $(dX, MZ, (e, t)=>{
    if (e == null) {
        return {
            top: 0,
            bottom: 0
        };
    }
    var e_padding = e.padding;
    if (typeof e_padding === `string`) {
        return {
            top: t,
            bottom: t
        };
    }
    return {
        top: (e_padding.top ?? 0) + t,
        bottom: (e_padding.bottom ?? 0) + t
    };
});
const FZ = $([
    _B,
    NZ,
    CB,
    SB,
    (e, t, n)=>n
], (e, t, n, r, i)=>{
    var r_padding = r.padding;
    if (i) {
        return [
            r_padding.left,
            n.width - r_padding.right
        ];
    }
    return [
        e.left + t.left,
        e.left + e.width - t.right
    ];
});
const IZ = $([
    _B,
    tV,
    PZ,
    CB,
    SB,
    (e, t, n)=>n
], (e, t, n, r, i, a)=>{
    var i_padding = i.padding;
    if (a) {
        return [
            r.height - i_padding.bottom,
            i_padding.top
        ];
    }
    if (t === `horizontal`) {
        return [
            e.top + e.height - n.bottom,
            e.top + n.top
        ];
    }
    return [
        e.top + n.top,
        e.top + e.height - n.bottom
    ];
});
const LZ = (e, t, n, r)=>{
    switch(t){
        case `xAxis`:
            return FZ(e, n, r);
        case `yAxis`:
            return IZ(e, n, r);
        case `zAxis`:
            return pX(e, n)?.range;
        case `angleAxis`:
            return iU(e);
        case `radiusAxis`:
            return aU(e, n);
        default:
            return;
    }
};
const RZ = $([
    mX,
    LZ
], KH);
const zZ = $([
    mX,
    TZ,
    $([
        TZ,
        kZ
    ], vU),
    RZ
], VY);
const BZ = (e, t, n, r)=>{
    if (n != null && n.dataKey != null) {
        var i = n.type;
        var a = n.scale;
        if (Lz(e, r) && (i === `number` || a !== `auto`)) {
            return t.map((e)=>e.value);
        }
    }
};
const VZ = $([
    tV,
    NX,
    gX,
    sU
], BZ);
const HZ = $([
    zZ
], _U);
$([
    zZ
], qY);
$([
    zZ,
    RX
], KY);
$([
    SX,
    QX,
    sU
], $X);
function UZ(e, t) {
    if (e.id < t.id) {
        return -1;
    }
    return +(e.id > t.id);
}
const WZ = (e, t)=>t;
const GZ = (e, t, n)=>n;
const KZ = $(iB, WZ, GZ, (e, t, n)=>e.filter((e)=>e.orientation === t).filter((e)=>e.mirror === n).sort(UZ));
const qZ = $(aB, WZ, GZ, (e, t, n)=>e.filter((e)=>e.orientation === t).filter((e)=>e.mirror === n).sort(UZ));
const JZ = (e, t)=>{
    var n = typeof t.height === `number` ? t.height : 30;
    return {
        width: e.width,
        height: n
    };
};
const YZ = (e, t)=>({
        width: typeof t.width === `number` ? t.width : 60,
        height: e.height
    });
const XZ = $(_B, cX, JZ);
const ZZ = (e, t, n)=>{
    switch(t){
        case `top`:
            return e.top;
        case `bottom`:
            return n - e.bottom;
        default:
            return 0;
    }
};
const QZ = (e, t, n)=>{
    switch(t){
        case `left`:
            return e.left;
        case `right`:
            return n - e.right;
        default:
            return 0;
    }
};
const $Z = $(tB, _B, KZ, WZ, GZ, (e, t, n, r, i)=>{
    var a = {};
    var o;
    n.forEach((n)=>{
        var s = JZ(t, n);
        o ??= ZZ(t, r, e);
        var c = r === `top` && !i || r === `bottom` && i;
        a[n.id] = o - Number(c) * s.height;
        o += (c ? -1 : 1) * s.height;
    });
    return a;
});
const eQ = $(eB, _B, qZ, WZ, GZ, (e, t, n, r, i)=>{
    var a = {};
    var o;
    n.forEach((n)=>{
        var s = YZ(t, n);
        o ??= QZ(t, r, e);
        var c = r === `left` && !i || r === `right` && i;
        a[n.id] = o - Number(c) * s.width;
        o += (c ? -1 : 1) * s.width;
    });
    return a;
});
const tQ = $([
    _B,
    cX,
    (e, t)=>{
        var n = cX(e, t);
        if (n != null) {
            return $Z(e, n.orientation, n.mirror);
        }
    },
    (e, t)=>t
], (e, t, n, r)=>{
    if (t != null) {
        var i = n?.[r];
        if (i == null) {
            return {
                x: e.left,
                y: 0
            };
        }
        return {
            x: e.left,
            y: i
        };
    }
});
const nQ = $([
    _B,
    dX,
    (e, t)=>{
        var n = dX(e, t);
        if (n != null) {
            return eQ(e, n.orientation, n.mirror);
        }
    },
    (e, t)=>t
], (e, t, n, r)=>{
    if (t != null) {
        var i = n?.[r];
        if (i == null) {
            return {
                x: 0,
                y: e.top
            };
        }
        return {
            x: i,
            y: e.top
        };
    }
});
const rQ = $(_B, dX, (e, t)=>({
        width: typeof t.width === `number` ? t.width : 60,
        height: e.height
    }));
const iQ = (e, t, n)=>{
    switch(t){
        case `xAxis`:
            return XZ(e, n).width;
        case `yAxis`:
            return rQ(e, n).height;
        default:
            return;
    }
};
const aQ = (e, t, n, r)=>{
    if (n != null) {
        var i = n.allowDuplicatedCategory;
        var a = n.type;
        var o = n.dataKey;
        var s = Lz(e, r);
        var c = t.map((e)=>e.value);
        var l = c.filter((e)=>e != null);
        if (o && s && a === `category` && i && PM(l)) {
            return c;
        }
    }
};
const oQ = $([
    tV,
    NX,
    mX,
    sU
], aQ);
$([
    tV,
    hX,
    TZ,
    HZ,
    oQ,
    VZ,
    LZ,
    DZ,
    sU
], (e, t, realScaleType, scale, duplicateDomain, categoricalDomain, range, niceTicks, c)=>{
    if (t != null) {
        var isCategorical = Lz(e, c);
        return {
            angle: t.angle,
            interval: t.interval,
            minTickGap: t.minTickGap,
            orientation: t.orientation,
            tick: t.tick,
            tickCount: t.tickCount,
            tickFormatter: t.tickFormatter,
            ticks: t.ticks,
            type: t.type,
            unit: t.unit,
            axisType: c,
            categoricalDomain,
            duplicateDomain,
            isCategorical,
            niceTicks,
            range,
            realScaleType,
            scale
        };
    }
});
const sQ = $([
    tV,
    gX,
    TZ,
    HZ,
    DZ,
    LZ,
    oQ,
    VZ,
    sU
], (e, t, n, r, i, a, o, s, c)=>{
    if (t != null && r != null) {
        var l = Lz(e, c);
        var u = t.type;
        var d = t.ticks;
        var f = t.tickCount;
        var p = n === `scaleBand` && typeof r.bandwidth === `function` ? r.bandwidth() / 2 : 2;
        var m = u === `category` && r.bandwidth ? r.bandwidth() / p : 0;
        m = c === `angleAxis` && a != null && a.length >= 2 ? DM(a[0] - a[1]) * 2 * m : m;
        var h = d || i;
        if (h) {
            return h.map((e, t)=>{
                var n = o ? o.indexOf(e) : e;
                var i = r.map(n);
                if (Oz(i)) {
                    return {
                        index: t,
                        coordinate: i + m,
                        value: e,
                        offset: m
                    };
                }
                return null;
            }).filter(RM);
        }
        if (l && s) {
            return s.map((e, t)=>{
                var n = r.map(e);
                if (Oz(n)) {
                    return {
                        coordinate: n + m,
                        value: e,
                        index: t,
                        offset: m
                    };
                }
                return null;
            }).filter(RM);
        }
        if (r.ticks) {
            return r.ticks(f).map((e, t)=>{
                var n = r.map(e);
                if (Oz(n)) {
                    return {
                        coordinate: n + m,
                        value: e,
                        index: t,
                        offset: m
                    };
                }
                return null;
            }).filter(RM);
        }
        return r.domain().map((e, t)=>{
            var n = r.map(e);
            if (Oz(n)) {
                return {
                    coordinate: n + m,
                    value: o ? o[e] : e,
                    index: t,
                    offset: m
                };
            }
            return null;
        }).filter(RM);
    }
});
const cQ = $([
    tV,
    gX,
    HZ,
    LZ,
    oQ,
    VZ,
    sU
], (e, t, n, r, i, a, o)=>{
    if (t != null && n != null && r != null && r[0] !== r[1]) {
        var s = Lz(e, o);
        var c = t.tickCount;
        var l = 0;
        l = o === `angleAxis` && r?.length >= 2 ? DM(r[0] - r[1]) * 2 * l : l;
        if (s && a) {
            return a.map((e, t)=>{
                var r = n.map(e);
                if (Oz(r)) {
                    return {
                        coordinate: r + l,
                        value: e,
                        index: t,
                        offset: l
                    };
                }
                return null;
            }).filter(RM);
        }
        if (n.ticks) {
            return n.ticks(c).map((e, t)=>{
                var r = n.map(e);
                if (Oz(r)) {
                    return {
                        coordinate: r + l,
                        value: e,
                        index: t,
                        offset: l
                    };
                }
                return null;
            }).filter(RM);
        }
        return n.domain().map((e, t)=>{
            var r = n.map(e);
            if (Oz(r)) {
                return {
                    coordinate: r + l,
                    value: i ? i[e] : e,
                    index: t,
                    offset: l
                };
            }
            return null;
        }).filter(RM);
    }
});
const lQ = $(mX, HZ, (e, t)=>{
    if (e != null && t != null) {
        return {
            ...e,
            scale: t
        };
    }
});
$((e, t, n)=>pX(e, n), $([
    $([
        mX,
        TZ,
        wZ,
        RZ
    ], VY)
], _U), (e, t)=>{
    if (e != null && t != null) {
        return {
            ...e,
            scale: t
        };
    }
});
const uQ = $([
    tV,
    iB,
    aB
], (e, t, n)=>{
    switch(e){
        case `horizontal`:
            if (t.some((e)=>e.reversed)) {
                return `right-to-left`;
            }
            return `left-to-right`;
        case `vertical`:
            if (n.some((e)=>e.reversed)) {
                return `bottom-to-top`;
            }
            return `top-to-bottom`;
        case `centric`:
        case `radial`:
            return `left-to-right`;
        default:
            return;
    }
});
$([
    (e, t, n)=>e.renderedTicks[t]?.[n]
], (e)=>{
    if (e && e.length !== 0) {
        return (t)=>{
            var n = Infinity;
            var r = e[0];
            for (var i of e){
                var a = Math.abs(i.coordinate - t);
                if (a < n) {
                    n = a;
                    r = i;
                }
            }
            return r?.value;
        };
    }
});
const dQ = (e)=>e.options.defaultTooltipEventType;
const fQ = (e)=>e.options.validateTooltipEventTypes;
function pQ(e, t, n) {
    if (e == null) {
        return t;
    }
    const r = e ? `axis` : `item`;
    if (n == null) {
        return t;
    }
    if (n.includes(r)) {
        return r;
    }
    return t;
}
function mQ(e, t) {
    return pQ(t, dQ(e), fQ(e));
}
function hQ(shared) {
    return useWF((t)=>mQ(t, shared));
}
const gQ = (e, t)=>{
    var r = Number(t);
    if (!(OM(r) || t == null)) {
        if (r >= 0) {
            return e?.[r]?.value;
        }
        return undefined;
    }
};
const _Q = (e)=>e.tooltip.settings;
const vQ = {
    active: false,
    index: null,
    dataKey: undefined,
    graphicalItemId: undefined,
    coordinate: undefined
};
const yQ = MR({
    name: `tooltip`,
    initialState: {
        itemInteraction: {
            click: vQ,
            hover: vQ
        },
        axisInteraction: {
            click: vQ,
            hover: vQ
        },
        keyboardInteraction: vQ,
        syncInteraction: {
            active: false,
            index: null,
            dataKey: undefined,
            label: undefined,
            coordinate: undefined,
            sourceViewBox: undefined,
            graphicalItemId: undefined
        },
        tooltipItemPayloads: [],
        settings: {
            shared: undefined,
            trigger: `hover`,
            axisId: 0,
            active: false,
            defaultIndex: undefined
        }
    },
    reducers: {
        addTooltipEntrySettings: {
            reducer (e, t) {
                e.tooltipItemPayloads.push(aR(t.payload));
            },
            prepare: _R()
        },
        replaceTooltipEntrySettings: {
            reducer (e, { payload }) {
                const { prev, next } = payload;
                const a = nR(e).tooltipItemPayloads.indexOf(aR(prev));
                if (a > -1) {
                    e.tooltipItemPayloads[a] = aR(next);
                }
            },
            prepare: _R()
        },
        removeTooltipEntrySettings: {
            reducer (e, t) {
                const n = nR(e).tooltipItemPayloads.indexOf(aR(t.payload));
                if (n > -1) {
                    e.tooltipItemPayloads.splice(n, 1);
                }
            },
            prepare: _R()
        },
        setTooltipSettingsState (e, t) {
            e.settings = t.payload;
        },
        setActiveMouseOverItemIndex (e, t) {
            e.syncInteraction.active = false;
            e.syncInteraction.sourceViewBox = undefined;
            e.keyboardInteraction.active = false;
            e.itemInteraction.hover.active = true;
            e.itemInteraction.hover.index = t.payload.activeIndex;
            e.itemInteraction.hover.dataKey = t.payload.activeDataKey;
            e.itemInteraction.hover.graphicalItemId = t.payload.activeGraphicalItemId;
            e.itemInteraction.hover.coordinate = t.payload.activeCoordinate;
        },
        mouseLeaveChart (e) {
            e.itemInteraction.hover.active = false;
            e.axisInteraction.hover.active = false;
        },
        mouseLeaveItem (e) {
            e.itemInteraction.hover.active = false;
        },
        setActiveClickItemIndex (e, t) {
            e.syncInteraction.active = false;
            e.syncInteraction.sourceViewBox = undefined;
            e.itemInteraction.click.active = true;
            e.keyboardInteraction.active = false;
            e.itemInteraction.click.index = t.payload.activeIndex;
            e.itemInteraction.click.dataKey = t.payload.activeDataKey;
            e.itemInteraction.click.graphicalItemId = t.payload.activeGraphicalItemId;
            e.itemInteraction.click.coordinate = t.payload.activeCoordinate;
        },
        setMouseOverAxisIndex (e, t) {
            e.syncInteraction.active = false;
            e.syncInteraction.sourceViewBox = undefined;
            e.axisInteraction.hover.active = true;
            e.keyboardInteraction.active = false;
            e.axisInteraction.hover.index = t.payload.activeIndex;
            e.axisInteraction.hover.dataKey = t.payload.activeDataKey;
            e.axisInteraction.hover.coordinate = t.payload.activeCoordinate;
        },
        setMouseClickAxisIndex (e, t) {
            e.syncInteraction.active = false;
            e.syncInteraction.sourceViewBox = undefined;
            e.keyboardInteraction.active = false;
            e.axisInteraction.click.active = true;
            e.axisInteraction.click.index = t.payload.activeIndex;
            e.axisInteraction.click.dataKey = t.payload.activeDataKey;
            e.axisInteraction.click.coordinate = t.payload.activeCoordinate;
        },
        setSyncInteraction (e, t) {
            e.syncInteraction = t.payload;
        },
        setKeyboardInteraction (e, t) {
            e.keyboardInteraction.active = t.payload.active;
            e.keyboardInteraction.index = t.payload.activeIndex;
            e.keyboardInteraction.coordinate = t.payload.activeCoordinate;
        }
    }
});
const yQ_actions = yQ.actions;
const { addTooltipEntrySettings, replaceTooltipEntrySettings, removeTooltipEntrySettings, setTooltipSettingsState, setActiveMouseOverItemIndex, mouseLeaveItem, mouseLeaveChart, setActiveClickItemIndex, setMouseOverAxisIndex, setMouseClickAxisIndex, setSyncInteraction, setKeyboardInteraction } = yQ_actions;
const yQ_reducer = yQ.reducer;
function zQ(e, t, n) {
    if (t === `axis`) {
        if (n === `click`) {
            return e.axisInteraction.click;
        }
        return e.axisInteraction.hover;
    }
    if (n === `click`) {
        return e.itemInteraction.click;
    }
    return e.itemInteraction.hover;
}
function BQ(e) {
    return e.index != null;
}
const VQ = (e, t, n, r)=>{
    if (t == null) {
        return vQ;
    }
    var i = zQ(e, t, n);
    if (i == null) {
        return vQ;
    }
    if (i.active) {
        return i;
    }
    if (e.keyboardInteraction.active) {
        return e.keyboardInteraction;
    }
    if (e.syncInteraction.active && e.syncInteraction.index != null) {
        return e.syncInteraction;
    }
    var a = e.settings.active === true;
    if (BQ(i)) {
        if (a) {
            return {
                ...i,
                active: true
            };
        }
    } else if (r != null) {
        return {
            active: true,
            coordinate: undefined,
            dataKey: undefined,
            index: r,
            graphicalItemId: undefined
        };
    }
    return {
        ...vQ,
        coordinate: i.coordinate
    };
};
function HQ(e) {
    if (typeof e === `number`) {
        if (Number.isFinite(e)) {
            return e;
        }
        return undefined;
    }
    if (e instanceof Date) {
        const t = e.valueOf();
        if (Number.isFinite(t)) {
            return t;
        }
        return undefined;
    }
    const n = Number(e);
    if (Number.isFinite(n)) {
        return n;
    }
}
function UQ(e, t) {
    const n = HQ(e);
    const r = t[0];
    const i = t[1];
    return n !== undefined && n >= Math.min(r, i) && n <= Math.max(r, i);
}
function WQ(e, t, n) {
    if (n == null || t == null) {
        return true;
    }
    const r = Fz(e, t);
    return r == null || !xH(n) || UQ(r, n);
}
const GQ = (e, t, n, r)=>{
    var i = e?.index;
    if (i == null) {
        return null;
    }
    var a = Number(i);
    if (!Oz(a)) {
        return i;
    }
    var o = 0;
    var s = Infinity;
    if (t.length > 0) {
        s = t.length - 1;
    }
    var c = Math.max(o, Math.min(a, s));
    var l = t[c];
    if (l == null || WQ(l, n, r)) {
        return String(c);
    }
    return null;
};
const KQ = (e, t, n, r, i, a, o)=>{
    if (a != null) {
        var s = o[0]?.getPosition(a);
        if (s != null) {
            return s;
        }
        var c = i?.[Number(a)];
        if (c) {
            switch(n){
                case `horizontal`:
                    return {
                        x: c.coordinate,
                        y: (r.top + t) / 2
                    };
                default:
                    return {
                        x: (r.left + e) / 2,
                        y: c.coordinate
                    };
            }
        }
    }
};
const qQ = (e, t, n, r)=>{
    if (t === `axis`) {
        return e.tooltipItemPayloads;
    }
    if (e.tooltipItemPayloads.length === 0) {
        return [];
    }
    var i = n === `hover` ? e.itemInteraction.hover.graphicalItemId : e.itemInteraction.click.graphicalItemId;
    if (e.syncInteraction.active && i == null) {
        return e.tooltipItemPayloads;
    }
    if (i == null && (r != null || e.keyboardInteraction.active)) {
        var a = e.tooltipItemPayloads[0];
        if (a == null) {
            return [];
        }
        return [
            a
        ];
    }
    return e.tooltipItemPayloads.filter((e)=>e.settings?.graphicalItemId === i);
};
const JQ = (e)=>e.options.tooltipPayloadSearcher;
const YQ = (e)=>e.tooltip;
function t$(name) {
    if (typeof name === `string` || typeof name === `number`) {
        return name;
    }
}
function n$(unit) {
    if (typeof unit === `string` || typeof unit === `number` || typeof unit === `boolean`) {
        return unit;
    }
}
function r$(dataKey) {
    if (typeof dataKey === `string` || typeof dataKey === `number`) {
        return dataKey;
    }
    if (typeof dataKey === `function`) {
        return (t)=>dataKey(t);
    }
}
function i$(e) {
    if (typeof e === `string`) {
        return e;
    }
}
function a$(e) {
    if (typeof e === `object` && e) {
        return {
            name: `name` in e ? t$(e.name) : undefined,
            unit: `unit` in e ? n$(e.unit) : undefined,
            dataKey: `dataKey` in e ? r$(e.dataKey) : undefined,
            payload: `payload` in e ? e.payload : undefined,
            color: `color` in e ? i$(e.color) : undefined,
            fill: `fill` in e ? i$(e.fill) : undefined
        };
    }
}
function o$(e, t) {
    return e ?? t;
}
const s$ = (e, t, n, r, i, a, o)=>{
    if (t != null && a != null) {
        var s = n.chartData;
        var c = n.computedData;
        var l = n.dataStartIndex;
        var u = n.dataEndIndex;
        return e.reduce((acc, item)=>{
            var n_dataDefinedOnItem = item.dataDefinedOnItem;
            var n_settings = item.settings;
            var p = o$(n_dataDefinedOnItem, s);
            var m = Array.isArray(p) ? Dz(p, l, u) : p;
            var h = n_settings?.dataKey ?? r;
            var g = n_settings?.nameKey;
            var _;
            if (r && Array.isArray(m) && !Array.isArray(m[0]) && o === `axis`) {
                _ = ene(m, r, i);
                _ ??= a(m, t, c, g);
            } else {
                _ = a(m, t, c, g);
            }
            if (Array.isArray(_)) {
                _.forEach((t)=>{
                    var n = a$(t);
                    var r = n?.name;
                    var i = n?.dataKey;
                    var a = n?.payload;
                    var o = {
                        ...n_settings,
                        name: r,
                        unit: n?.unit,
                        color: n?.color ?? n_settings?.color,
                        fill: n?.fill ?? n_settings?.fill
                    };
                    acc.push(Xz({
                        tooltipEntrySettings: o,
                        dataKey: i,
                        payload: a,
                        value: Fz(a, i),
                        name: r == null ? undefined : String(r)
                    }));
                });
            } else {
                acc.push(Xz({
                    tooltipEntrySettings: n_settings,
                    dataKey: h,
                    payload: _,
                    value: Fz(_, h),
                    name: Fz(_, g) ?? n_settings?.name
                }));
            }
            return acc;
        }, []);
    }
};
const c$ = $([
    VX,
    _X,
    zH
], WY);
const l$ = $([
    $([
        (e)=>e.graphicalItems.cartesianItems,
        (e)=>e.graphicalItems.polarItems
    ], (e, t)=>[
            ...e,
            ...t
        ]),
    VX,
    $([
        hU,
        gU
    ], vX)
], xX, {
    memoizeOptions: {
        resultEqualityCheck: pU
    }
});
const u$ = $([
    l$
], (e)=>e.filter(dU));
const d$ = $([
    l$
], EX, {
    memoizeOptions: {
        resultEqualityCheck: pU
    }
});
const f$ = $([
    l$
], (e)=>e.some((e)=>!e.data));
const p$ = $([
    d$,
    gH
], kX);
const m$ = $([
    u$,
    gH,
    VX
], uU);
const h$ = $([
    p$,
    VX,
    l$,
    gH,
    f$,
    d$
], MX);
const g$ = $([
    VX
], JX);
const _$ = $([
    g$,
    $([
        VX
    ], (e)=>e.allowDataOverflow)
], CH);
const v$ = $([
    $([
        m$,
        $([
            l$
        ], (e)=>e.filter(dU)),
        LH,
        RH
    ], WX),
    gH,
    hU,
    _$
], KX);
const y$ = $([
    p$,
    VX,
    $([
        l$
    ], wX),
    QX,
    hU,
    Fie
], tZ, {
    memoizeOptions: {
        resultEqualityCheck: fU
    }
});
const b$ = $([
    $([
        aZ,
        hU,
        gU
    ], oZ),
    hU
], fZ);
const x$ = $([
    $([
        cZ,
        hU,
        gU
    ], oZ),
    hU
], mZ);
const S$ = $([
    VX,
    tV,
    p$,
    h$,
    LH,
    hU,
    $([
        VX,
        g$,
        _$,
        v$,
        y$,
        $([
            b$,
            $([
                $([
                    uZ,
                    hU,
                    gU
                ], oZ),
                hU
            ], vZ),
            x$
        ], eZ),
        tV,
        hU
    ], bZ)
], CZ);
const C$ = $([
    VX,
    S$,
    $([
        S$,
        VX,
        c$
    ], EZ),
    hU
], OZ);
const w$ = (e)=>LZ(e, hU(e), gU(e), false);
const T$ = $([
    VX,
    w$
], KH);
const E$ = $([
    $([
        VX,
        c$,
        C$,
        T$
    ], VY)
], _U);
const D$ = $([
    tV,
    VX,
    c$,
    E$,
    w$,
    $([
        tV,
        h$,
        VX,
        hU
    ], aQ),
    $([
        tV,
        h$,
        VX,
        hU
    ], BZ),
    hU
], (e, t, n, r, i, a, o, s)=>{
    if (t) {
        var c = t.type;
        var l = Lz(e, s);
        if (r) {
            var u = n === `scaleBand` && r.bandwidth ? r.bandwidth() / 2 : 2;
            var d = c === `category` && r.bandwidth ? r.bandwidth() / u : 0;
            d = s === `angleAxis` && i != null && i?.length >= 2 ? DM(i[0] - i[1]) * 2 * d : d;
            if (l && o) {
                return o.map((e, t)=>{
                    var n = r.map(e);
                    if (Oz(n)) {
                        return {
                            coordinate: n + d,
                            value: e,
                            index: t,
                            offset: d
                        };
                    }
                    return null;
                }).filter(RM);
            }
            return r.domain().map((e, t)=>{
                var n = r.map(e);
                if (Oz(n)) {
                    return {
                        coordinate: n + d,
                        value: a ? a[e] : e,
                        index: t,
                        offset: d
                    };
                }
                return null;
            }).filter(RM);
        }
    }
});
const O$ = $([
    dQ,
    fQ,
    _Q
], (e, t, n)=>pQ(n.shared, e, t));
const k$ = (e)=>e.tooltip.settings.trigger;
const A$ = (e)=>e.tooltip.settings.defaultIndex;
const j$ = $([
    YQ,
    O$,
    k$,
    A$
], VQ);
const M$ = $([
    j$,
    p$,
    HX,
    S$
], GQ);
const N$ = $([
    D$,
    M$
], gQ);
const P$ = $([
    j$
], (e)=>{
    if (e) {
        return e.dataKey;
    }
});
const F$ = $([
    j$
], (e)=>{
    if (e) {
        return e.graphicalItemId;
    }
});
const I$ = $([
    YQ,
    O$,
    k$,
    A$
], qQ);
const L$ = $([
    j$,
    $([
        eB,
        tB,
        tV,
        _B,
        D$,
        A$,
        I$
    ], KQ)
], (e, t)=>{
    if (e != null && e.coordinate) {
        return e.coordinate;
    }
    return t;
});
const R$ = $([
    j$
], (e)=>e?.active ?? false);
$([
    $([
        I$,
        M$,
        gH,
        HX,
        N$,
        JQ,
        O$
    ], s$)
], (e)=>{
    if (e != null) {
        var t = e.map((e)=>e.payload).filter((e)=>e != null);
        return Array.from(new Set(t));
    }
});
const W$ = ()=>useWF(VX);
const G$ = ()=>{
    var e = W$();
    var t = useWF(D$);
    var n = useWF(E$);
    return Yz(!e || !n ? undefined : {
        ...e,
        scale: n
    }, t);
};
const Z$ = (e, t, n, r)=>{
    var i = t.find((e)=>e && e.index === n);
    if (i) {
        if (e === `horizontal`) {
            return {
                x: i.coordinate,
                y: r.relativeY
            };
        }
        if (e === `vertical`) {
            return {
                x: r.relativeX,
                y: i.coordinate
            };
        }
    }
    return {
        x: 0,
        y: 0
    };
};
const Q$ = (e, t, n, r)=>{
    var i = t.find((e)=>e && e.index === n);
    if (i) {
        if (e === `centric`) {
            var a = i.coordinate;
            var o = r.radius;
            return {
                ...r,
                ...cH(r.cx, r.cy, o, a),
                angle: a,
                radius: o
            };
        }
        var s = i.coordinate;
        var c = r.angle;
        return {
            ...r,
            ...cH(r.cx, r.cy, s, c),
            angle: c,
            radius: s
        };
    }
    return {
        angle: 0,
        clockWise: false,
        cx: 0,
        cy: 0,
        endAngle: 0,
        innerRadius: 0,
        outerRadius: 0,
        radius: 0,
        startAngle: 0,
        x: 0,
        y: 0
    };
};
function $$({ relativeX, relativeY }, t) {
    return relativeX >= t.left && relativeX <= t.left + t.width && relativeY >= t.top && relativeY <= t.top + t.height;
}
const e1 = (e, t, n, r, i)=>{
    var a = t?.length ?? 0;
    if (a <= 1 || e == null) {
        return 0;
    }
    if (r === `angleAxis` && i != null && Math.abs(Math.abs(i[1] - i[0]) - 360) <= 0.000001) {
        var o = i[1] - i[0];
        var s = (t, n, r)=>[
                e,
                e + o,
                e - o
            ].some((e)=>(r ? e >= t : e > t) && e <= n);
        for(var c = 0; c < a; c++){
            var l = c > 0 ? n[c - 1]?.coordinate : n[a - 1]?.coordinate;
            var u = n[c]?.coordinate;
            var d = c >= a - 1 ? n[0]?.coordinate : n[c + 1]?.coordinate;
            var f = undefined;
            if (l != null && u != null && d != null) {
                if (DM(u - l) !== DM(d - u)) {
                    var p = [];
                    if (DM(d - u) === DM(i[1] - i[0])) {
                        f = d;
                        var m = u + i[1] - i[0];
                        p[0] = Math.min(m, (m + l) / 2);
                        p[1] = Math.max(m, (m + l) / 2);
                    } else {
                        f = l;
                        var h = d + i[1] - i[0];
                        p[0] = Math.min(u, (h + u) / 2);
                        p[1] = Math.max(u, (h + u) / 2);
                    }
                    var g = [
                        Math.min(u, (f + u) / 2),
                        Math.max(u, (f + u) / 2)
                    ];
                    if (s(g[0], g[1], false) || s(p[0], p[1], true)) {
                        return n[c]?.index;
                    }
                } else {
                    var _ = Math.min(l, d);
                    var v = Math.max(l, d);
                    if (s((_ + u) / 2, (v + u) / 2, false)) {
                        return n[c]?.index;
                    }
                }
            }
        }
    } else if (t) {
        for(var y = 0; y < a; y++){
            var b = t[y];
            if (b != null) {
                var x = t[y + 1];
                var S = t[y - 1];
                if (y === 0 && x != null && e <= (b.coordinate + x.coordinate) / 2 || y === a - 1 && S != null && e > (b.coordinate + S.coordinate) / 2 || y > 0 && y < a - 1 && S != null && x != null && e > (b.coordinate + S.coordinate) / 2 && e <= (b.coordinate + x.coordinate) / 2) {
                    return b.index;
                }
            }
        }
    }
    return -1;
};
const t1 = ()=>useWF(zH);
const n1 = (e, t)=>t;
const r1 = (e, t, n)=>n;
const i1 = (e, t, n, r)=>r;
const a1 = $(D$, (e)=>pI(e, (e)=>e.coordinate));
const o1 = $([
    YQ,
    n1,
    r1,
    i1
], VQ);
const s1 = $([
    o1,
    p$,
    HX,
    S$
], GQ);
const c1 = (e, t, n)=>{
    if (t != null) {
        var r = YQ(e);
        if (t === `axis`) {
            if (n === `hover`) {
                return r.axisInteraction.hover.dataKey;
            }
            return r.axisInteraction.click.dataKey;
        }
        if (n === `hover`) {
            return r.itemInteraction.hover.dataKey;
        }
        return r.itemInteraction.click.dataKey;
    }
};
const l1 = $([
    YQ,
    n1,
    r1,
    i1
], qQ);
const u1 = $([
    eB,
    tB,
    tV,
    _B,
    D$,
    i1,
    l1
], KQ);
const d1 = $([
    o1,
    u1
], (e, t)=>e.coordinate ?? t);
const f1 = $([
    D$,
    s1
], gQ);
const p1 = $([
    l1,
    s1,
    gH,
    HX,
    f1,
    JQ,
    n1
], s$);
const m1 = $([
    o1,
    s1
], (e, t)=>({
        isActive: e.active && t != null,
        activeIndex: t
    }));
const h1 = (e, t, n, r, i, a, o)=>{
    if (e && n && r && i && $$(e, o)) {
        var s = e1(Qz(e, t), a, i, n, r);
        var c = Z$(t, i, s, e);
        return {
            activeIndex: String(s),
            activeCoordinate: c
        };
    }
};
const g1 = (e, t, n, r, i, a, o)=>{
    if (e && r && i && a && n) {
        var s = yie(e, n);
        if (s) {
            var c = e1($z(s, t), o, a, r, i);
            var l = Q$(t, a, c, s);
            return {
                activeIndex: String(c),
                activeCoordinate: l
            };
        }
    }
};
const _1 = (e, t, n, r, i, a, o, s)=>{
    if (e && t && r && i && a) {
        if (t === `horizontal` || t === `vertical`) {
            return h1(e, t, r, i, a, o, s);
        }
        return g1(e, t, n, r, i, a, o);
    }
};
const v1 = $((e)=>e.zIndex.zIndexMap, (e, t)=>t, (e, t, n)=>n, (e, t, n)=>{
    if (t != null) {
        var r = e[t];
        if (r != null) {
            if (n) {
                return r.panoramaElement;
            }
            return r.element;
        }
    }
});
const y1 = $((e)=>e.zIndex.zIndexMap, (e)=>{
    var t = Object.keys(e).map((e)=>parseInt(e, 10)).concat(Object.values(UH));
    return Array.from(new Set(t)).sort((e, t)=>e - t);
}, {
    memoizeOptions: {
        resultEqualityCheck: mU
    }
});
const initialState = {
    zIndexMap: Object.values(UH).reduce((acc, item)=>({
            ...acc,
            [item]: {
                element: undefined,
                panoramaElement: undefined,
                consumers: 0
            }
        }), {})
};
const E1 = new Set(Object.values(UH));
function D1(zIndex) {
    return E1.has(zIndex);
}
const O1 = MR({
    name: `zIndex`,
    initialState,
    reducers: {
        registerZIndexPortal: {
            reducer: (e, t)=>{
                var zIndex = t.payload.zIndex;
                if (e.zIndexMap[zIndex]) {
                    e.zIndexMap[zIndex].consumers += 1;
                } else {
                    e.zIndexMap[zIndex] = {
                        consumers: 1,
                        element: undefined,
                        panoramaElement: undefined
                    };
                }
            },
            prepare: _R()
        },
        unregisterZIndexPortal: {
            reducer: (e, t)=>{
                var zIndex = t.payload.zIndex;
                if (e.zIndexMap[zIndex]) {
                    --e.zIndexMap[zIndex].consumers;
                    if (e.zIndexMap[zIndex].consumers <= 0 && !D1(zIndex)) {
                        delete e.zIndexMap[zIndex];
                    }
                }
            },
            prepare: _R()
        },
        registerZIndexPortalElement: {
            reducer: (e, t)=>{
                var t_payload = t.payload;
                var n_zIndex = t_payload.zIndex;
                var n_element = t_payload.element;
                var n_isPanorama = t_payload.isPanorama;
                if (e.zIndexMap[n_zIndex]) {
                    if (n_isPanorama) {
                        e.zIndexMap[n_zIndex].panoramaElement = aR(n_element);
                    } else {
                        e.zIndexMap[n_zIndex].element = aR(n_element);
                    }
                } else {
                    e.zIndexMap[n_zIndex] = {
                        consumers: 0,
                        element: n_isPanorama ? undefined : aR(n_element),
                        panoramaElement: n_isPanorama ? aR(n_element) : undefined
                    };
                }
            },
            prepare: _R()
        },
        unregisterZIndexPortalElement: {
            reducer: (e, t)=>{
                var zIndex = t.payload.zIndex;
                if (e.zIndexMap[zIndex]) {
                    if (t.payload.isPanorama) {
                        e.zIndexMap[zIndex].panoramaElement = undefined;
                    } else {
                        e.zIndexMap[zIndex].element = undefined;
                    }
                }
            },
            prepare: _R()
        }
    }
});
const O1_actions = O1.actions;
const { registerZIndexPortal, unregisterZIndexPortal, registerZIndexPortalElement, unregisterZIndexPortalElement } = O1_actions;
const O1_reducer = O1.reducer;
function F1Component({ zIndex, children }) {
    const r = cne() && zIndex !== undefined && zIndex !== 0;
    const i = useXB();
    const aRef = _.useRef(undefined);
    const oRef = _.useRef(new Set);
    const s = useBF();
    const c = useWF((e)=>v1(e, zIndex, i));
    _.useLayoutEffect(()=>{
        if (!r) {
            var e = oRef.current;
            e.forEach((e)=>{
                s(unregisterZIndexPortal({
                    zIndex: e
                }));
            });
            e.clear();
            aRef.current = undefined;
        } else {
            if (!oRef.current.has(zIndex)) {
                s(registerZIndexPortal({
                    zIndex
                }));
                oRef.current.add(zIndex);
            }
            if (c) {
                aRef.current = c;
                var n = oRef.current;
                n.forEach((e)=>{
                    if (e !== zIndex) {
                        s(unregisterZIndexPortal({
                            zIndex: e
                        }));
                        n.delete(e);
                    }
                });
            }
        }
    }, [
        s,
        zIndex,
        r,
        c
    ]);
    _.useLayoutEffect(()=>{
        var oRef_current = oRef.current;
        return ()=>{
            oRef_current.forEach((e)=>{
                s(unregisterZIndexPortal({
                    zIndex: e
                }));
            });
            oRef_current.clear();
        };
    }, [
        s
    ]);
    if (!r) {
        return children;
    }
    const l = c ?? aRef.current;
    if (l) {
        return vi.createPortal(children, l);
    }
    return null;
}
function H1({ cursor, cursorComp, cursorProps }) {
    if (_.isValidElement(cursor)) {
        return _.cloneElement(cursor, cursorProps);
    }
    return _.createElement(cursorComp, cursorProps);
}
function U1Component(e) {
    const { coordinate, payload, index, offset, tooltipAxisBandSize, layout, cursor, tooltipEventType, chartName } = e;
    const u = coordinate;
    const d = payload;
    const payloadIndex = index;
    if (!cursor || !u || chartName !== `ScatterChart` && tooltipEventType !== `axis`) {
        return null;
    }
    let p;
    let cursorComp;
    let h;
    if (chartName === `ScatterChart`) {
        p = u;
        cursorComp = yre;
        h = UH.cursorLine;
    } else if (chartName === `BarChart`) {
        p = bre(layout, u, offset, tooltipAxisBandSize);
        cursorComp = IHComponent;
        h = UH.cursorRectangle;
    } else if (layout === `radial` && hP(u)) {
        const g = lH(u);
        const { cx, cy, radius } = g;
        p = {
            cx,
            cy,
            startAngle: g.startAngle,
            endAngle: g.endAngle,
            innerRadius: radius,
            outerRadius: radius
        };
        cursorComp = Aie;
        h = UH.cursorLine;
    } else {
        p = {
            points: jie(layout, u, offset)
        };
        cursorComp = ure;
        h = UH.cursorLine;
    }
    const x = typeof cursor === `object` && `className` in cursor ? cursor.className : undefined;
    const cursorProps = {
        stroke: `#ccc`,
        pointerEvents: `none`,
        ...offset,
        ...p,
        ...dM(cursor),
        payload: d,
        payloadIndex,
        className: ne(`recharts-tooltip-cursor`, x)
    };
    return <F1Component zIndex={e.zIndex ?? h}><H1 cursor={cursor} cursorComp={cursorComp} cursorProps={cursorProps}/></F1Component>;
}
function W1Component(e) {
    const tooltipAxisBandSize = G$();
    const n = ane();
    const r = nV();
    const chartName = t1();
    if (tooltipAxisBandSize == null || n == null || r == null || chartName == null) {
        return null;
    }
    return <U1Component {...e} offset={n} layout={r} tooltipAxisBandSize={tooltipAxisBandSize} chartName={chartName}/>;
}
const G1Context = _.createContext(null);
const useK1 = ()=>_.useContext(G1Context);
const q1 = l(o((e, t)=>{
    var hasOwnProperty = Object.prototype.hasOwnProperty;
    var r = `~`;
    function i() {}
    if (Object.create) {
        i.prototype = Object.create(null);
        if (!new i().__proto__) {
            r = false;
        }
    }
    function a(e, t, n) {
        this.fn = e;
        this.context = t;
        this.once = n || false;
    }
    function o(e, t, n, i, o) {
        if (typeof n !== `function`) {
            throw TypeError(`The listener must be a function`);
        }
        const s = new a(n, i || e, o);
        const c = r ? r + t : t;
        if (e._events[c]) {
            if (e._events[c].fn) {
                e._events[c] = [
                    e._events[c],
                    s
                ];
            } else {
                e._events[c].push(s);
            }
        } else {
            e._events[c] = s;
            e._eventsCount++;
        }
        return e;
    }
    function s(e, t) {
        if (--e._eventsCount === 0) {
            e._events = new i;
        } else {
            delete e._events[t];
        }
    }
    class c {
        constructor(){
            this._events = new i;
            this._eventsCount = 0;
        }
        eventNames() {
            const e = [];
            let t;
            let i;
            if (this._eventsCount === 0) {
                return e;
            }
            for(i in t = this._events){
                if (hasOwnProperty.call(t, i)) {
                    e.push(r ? i.slice(1) : i);
                }
            }
            if (Object.getOwnPropertySymbols) {
                return e.concat(Object.getOwnPropertySymbols(t));
            }
            return e;
        }
        listeners(e) {
            const t = r ? r + e : e;
            const n = this._events[t];
            if (!n) {
                return [];
            }
            if (n.fn) {
                return [
                    n.fn
                ];
            }
            for(var i = 0, a = n.length, o = Array(a); i < a; i++){
                o[i] = n[i].fn;
            }
            return o;
        }
        listenerCount(e) {
            const t = r ? r + e : e;
            const n = this._events[t];
            if (n) {
                if (n.fn) {
                    return 1;
                }
                return n.length;
            }
            return 0;
        }
        emit(e, t, n, i, a, o) {
            const s = r ? r + e : e;
            if (!this._events[s]) {
                return false;
            }
            const c = this._events[s];
            const arguments_length = arguments.length;
            let u;
            let d;
            if (c.fn) {
                if (c.once) {
                    this.removeListener(e, c.fn, undefined, true);
                }
                switch(arguments_length){
                    case 1:
                        c.fn.call(c.context);
                        return true;
                    case 2:
                        c.fn.call(c.context, t);
                        return true;
                    case 3:
                        c.fn.call(c.context, t, n);
                        return true;
                    case 4:
                        c.fn.call(c.context, t, n, i);
                        return true;
                    case 5:
                        c.fn.call(c.context, t, n, i, a);
                        return true;
                    case 6:
                        c.fn.call(c.context, t, n, i, a, o);
                        return true;
                }
                d = 1;
                for(u = Array(arguments_length - 1); d < arguments_length; d++){
                    u[d - 1] = arguments[d];
                }
                c.fn.apply(c.context, u);
            } else {
                const f = c.length;
                let p;
                for(d = 0; d < f; d++){
                    if (c[d].once) {
                        this.removeListener(e, c[d].fn, undefined, true);
                    }
                    switch(arguments_length){
                        case 1:
                            c[d].fn.call(c[d].context);
                            break;
                        case 2:
                            c[d].fn.call(c[d].context, t);
                            break;
                        case 3:
                            c[d].fn.call(c[d].context, t, n);
                            break;
                        case 4:
                            c[d].fn.call(c[d].context, t, n, i);
                            break;
                        default:
                            if (!u) {
                                p = 1;
                                for(u = Array(arguments_length - 1); p < arguments_length; p++){
                                    u[p - 1] = arguments[p];
                                }
                            }
                            c[d].fn.apply(c[d].context, u);
                    }
                }
            }
            return true;
        }
        on(e, t, n) {
            return o(this, e, t, n, false);
        }
        once(e, t, n) {
            return o(this, e, t, n, true);
        }
        removeListener(e, t, n, i) {
            const a = r ? r + e : e;
            if (!this._events[a]) {
                return this;
            }
            if (!t) {
                s(this, a);
                return this;
            }
            const o = this._events[a];
            if (o.fn) {
                if (!(o.fn !== t || i && !o.once || n && o.context !== n)) {
                    s(this, a);
                }
            } else {
                const l = [];
                for(let c = 0, u = o.length; c < u; c++){
                    if (o[c].fn !== t || i && !o[c].once || n && o[c].context !== n) {
                        l.push(o[c]);
                    }
                }
                if (l.length) {
                    this._events[a] = l.length === 1 ? l[0] : l;
                } else {
                    s(this, a);
                }
            }
            return this;
        }
        removeAllListeners(e) {
            let t;
            if (e) {
                t = r ? r + e : e;
                if (this._events[t]) {
                    s(this, t);
                }
            } else {
                this._events = new i;
                this._eventsCount = 0;
            }
            return this;
        }
    }
    c.prototype.off = c.prototype.removeListener;
    c.prototype.addListener = c.prototype.on;
    c.prefixed = r;
    c.EventEmitter = c;
    if (t !== undefined) {
        t.exports = c;
    }
})(), 1).default;
const J1 = new q1;
const Y1 = `recharts.syncEvent.tooltip`;
const X1 = `recharts.syncEvent.brush`;
const tooltipPayloadSearcher = (e, t)=>{
    if (t && Array.isArray(e)) {
        var n = Number.parseInt(t, 10);
        if (!OM(n)) {
            return e[n];
        }
    }
};
const Q1 = MR({
    name: `options`,
    initialState: {
        chartName: ``,
        tooltipPayloadSearcher: ()=>undefined,
        eventEmitter: undefined,
        defaultTooltipEventType: `axis`
    },
    reducers: {
        createEventEmitter: (e)=>{
            e.eventEmitter ??= Symbol(`rechartsEventEmitter`);
        }
    }
});
const Q1_reducer = Q1.reducer;
const createEventEmitter = Q1.actions.createEventEmitter;
function t0(e) {
    return e.tooltip.syncInteraction;
}
const n0 = MR({
    name: `chartData`,
    initialState: {
        chartData: undefined,
        computedData: undefined,
        dataStartIndex: 0,
        dataEndIndex: 0
    },
    reducers: {
        setChartData (e, t) {
            e.chartData = aR(t.payload);
            if (t.payload == null) {
                e.dataStartIndex = 0;
                e.dataEndIndex = 0;
            } else if (t.payload.length > 0 && e.dataEndIndex !== t.payload.length - 1) {
                e.dataEndIndex = t.payload.length - 1;
            }
        },
        setComputedData (e, t) {
            e.computedData = t.payload;
        },
        setDataStartEndIndexes (e, { payload }) {
            const { startIndex, endIndex } = payload;
            if (startIndex != null) {
                e.dataStartIndex = startIndex;
            }
            if (endIndex != null) {
                e.dataEndIndex = endIndex;
            }
        }
    }
});
const n0_actions = n0.actions;
const { setChartData, setDataStartEndIndexes } = n0_actions;
n0_actions.setComputedData;
const n0_reducer = n0.reducer;
function useH0() {
    const e = useWF(BH);
    const t = useWF(HH);
    const n = useBF();
    const r = useWF(VH);
    const i = useWF(D$);
    const a = nV();
    const o = eV();
    const s = useWF((e)=>e.rootProps.className);
    _.useEffect(()=>{
        if (e == null) {
            return zM;
        }
        var s = (s, c, l)=>{
            if (t !== l && e === s) {
                if (c.payload.active === false) {
                    n(setSyncInteraction({
                        active: false,
                        coordinate: undefined,
                        dataKey: undefined,
                        index: null,
                        label: undefined,
                        sourceViewBox: undefined,
                        graphicalItemId: undefined
                    }));
                } else if (r === `index`) {
                    if (o && c?.payload?.coordinate && c.payload.sourceViewBox) {
                        var d = c.payload.coordinate;
                        var { x: x_1, y: y_1, ...rest } = d;
                        var h = c.payload.sourceViewBox;
                        var g = h.x;
                        var _ = h.y;
                        var v = h.width;
                        var y = h.height;
                        var b = {
                            ...rest,
                            x: o.x + (v ? (x_1 - g) / v : 0) * o.width,
                            y: o.y + (y ? (y_1 - _) / y : 0) * o.height
                        };
                        n({
                            ...c,
                            payload: {
                                ...c.payload,
                                coordinate: b
                            }
                        });
                    } else {
                        n(c);
                    }
                } else if (i != null) {
                    var x;
                    if (typeof r === `function`) {
                        x = i[r(i, {
                            activeTooltipIndex: c.payload.index == null ? undefined : Number(c.payload.index),
                            isTooltipActive: c.payload.active,
                            activeIndex: c.payload.index == null ? undefined : Number(c.payload.index),
                            activeLabel: c.payload.label,
                            activeDataKey: c.payload.dataKey,
                            activeCoordinate: c.payload.coordinate
                        })];
                    } else if (r === `value`) {
                        x = i.find((e)=>String(e.value) === c.payload.label);
                    }
                    var S = c.payload.coordinate;
                    if (S == null || o == null) {
                        n(setSyncInteraction({
                            active: false,
                            coordinate: undefined,
                            dataKey: undefined,
                            index: null,
                            label: undefined,
                            sourceViewBox: undefined,
                            graphicalItemId: undefined
                        }));
                    } else if (x == null) {
                        n(setSyncInteraction({
                            active: false,
                            coordinate: undefined,
                            dataKey: undefined,
                            index: null,
                            label: undefined,
                            sourceViewBox: c.payload.sourceViewBox,
                            graphicalItemId: undefined
                        }));
                    } else {
                        var C = S.x;
                        var w = S.y;
                        var T = Math.min(C, o.x + o.width);
                        var E = Math.min(w, o.y + o.height);
                        var D = {
                            x: a === `horizontal` ? x.coordinate : T,
                            y: a === `horizontal` ? E : x.coordinate
                        };
                        n(setSyncInteraction({
                            active: c.payload.active,
                            coordinate: D,
                            dataKey: c.payload.dataKey,
                            index: String(x.index),
                            label: c.payload.label,
                            sourceViewBox: c.payload.sourceViewBox,
                            graphicalItemId: c.payload.graphicalItemId
                        }));
                    }
                }
            }
        };
        J1.on(Y1, s);
        return ()=>{
            J1.off(Y1, s);
        };
    }, [
        s,
        n,
        t,
        e,
        r,
        i,
        a,
        o
    ]);
}
function useG0() {
    const e = useWF(BH);
    const t = useWF(HH);
    const n = useBF();
    _.useEffect(()=>{
        if (e == null) {
            return zM;
        }
        var r = (r, i, a)=>{
            if (t !== a && e === r) {
                n(setDataStartEndIndexes(i));
            }
        };
        J1.on(X1, r);
        return ()=>{
            J1.off(X1, r);
        };
    }, [
        n,
        t,
        e
    ]);
}
function useUse0() {
    const e = useBF();
    _.useEffect(()=>{
        e(createEventEmitter());
    }, [
        e
    ]);
    useH0();
    useG0();
}
function useV0(tooltipEventType, trigger, n, r, activeIndex, a) {
    const o = useWF((n)=>c1(n, tooltipEventType, trigger));
    const graphicalItemId = useWF(F$);
    const c = useWF(HH);
    const l = useWF(BH);
    const u = useWF(VH);
    const d = useWF(t0)?.sourceViewBox != null;
    const sourceViewBox = eV();
    _.useEffect(()=>{
        if (!d && l != null && c != null) {
            var e = setSyncInteraction({
                active: a,
                coordinate: n,
                dataKey: o,
                index: activeIndex,
                label: typeof r === `number` ? String(r) : r,
                sourceViewBox,
                graphicalItemId
            });
            J1.emit(Y1, l, e, c);
        }
    }, [
        d,
        n,
        o,
        graphicalItemId,
        activeIndex,
        r,
        c,
        l,
        u,
        a,
        sourceViewBox
    ]);
}
function A0(e) {
    return e.dataKey;
}
function J0Component(content, t) {
    if (_.isValidElement(content)) {
        return _.cloneElement(content, t);
    }
    if (typeof content === `function`) {
        return _.createElement(content, t);
    }
    return <Rne {...t}/>;
}
const M0 = [];
const N0 = {
    allowEscapeViewBox: {
        x: false,
        y: false
    },
    animationDuration: 400,
    animationEasing: `ease`,
    axisId: 0,
    contentStyle: {},
    cursor: true,
    filterNull: true,
    includeHidden: false,
    isAnimationActive: `auto`,
    itemSorter: `name`,
    itemStyle: {},
    labelStyle: {},
    offset: 10,
    reverseDirection: {
        x: false,
        y: false
    },
    separator: ` : `,
    trigger: `hover`,
    useTranslate3d: false,
    wrapperStyle: {}
};
function P0Component(e) {
    const t = wP(e, N0);
    const { active, allowEscapeViewBox, animationDuration, animationEasing, content, filterNull, isAnimationActive, offset, payloadUniqBy, position, reverseDirection, useTranslate3d, wrapperStyle, cursor, shared, trigger, defaultIndex, portal, axisId } = t;
    const S = useBF();
    const defaultIndex_1 = typeof defaultIndex === `number` ? String(defaultIndex) : defaultIndex;
    _.useEffect(()=>{
        S(setTooltipSettingsState({
            shared,
            trigger,
            axisId,
            active,
            defaultIndex: defaultIndex_1
        }));
    }, [
        S,
        shared,
        trigger,
        axisId,
        active,
        defaultIndex_1
    ]);
    const w = eV();
    const accessibilityLayer = wV();
    const tooltipEventType = hQ(shared);
    const D = useWF((e)=>m1(e, tooltipEventType, trigger, defaultIndex_1)) ?? {};
    const { activeIndex, isActive } = D;
    const A = useWF((e)=>p1(e, tooltipEventType, trigger, defaultIndex_1));
    const j = useWF((e)=>f1(e, tooltipEventType, trigger, defaultIndex_1));
    const M = useWF((e)=>d1(e, tooltipEventType, trigger, defaultIndex_1));
    const N = A;
    const P = useK1();
    const F = active ?? isActive ?? false;
    const [lastBoundingBox, innerRef] = useTI([
        N,
        F
    ]);
    const B = tooltipEventType === `axis` ? j : undefined;
    useV0(tooltipEventType, trigger, M, B, activeIndex, F);
    const V = portal ?? P;
    if (V == null || w == null || tooltipEventType == null) {
        return null;
    }
    let H = N ?? M0;
    if (!F) {
        H = M0;
    }
    if (filterNull && H.length) {
        H = PF(H.filter((e)=>e.value != null && (e.hide !== true || t.includeHidden)), payloadUniqBy, A0);
    }
    const hasPayload = H.length > 0;
    const te = {
        ...t,
        payload: H,
        label: B,
        active: F,
        activeIndex,
        coordinate: M,
        accessibilityLayer
    };
    const ne = <Ire allowEscapeViewBox={allowEscapeViewBox} animationDuration={animationDuration} animationEasing={animationEasing} isAnimationActive={isAnimationActive} active={F} coordinate={M} hasPayload={hasPayload} offset={offset} position={position} reverseDirection={reverseDirection} useTranslate3d={useTranslate3d} viewBox={w} wrapperStyle={wrapperStyle} lastBoundingBox={lastBoundingBox} innerRef={innerRef} hasPortalFromProps={!!portal}>{J0Component(content, te)}</Ire>;
    return <>{vi.createPortal(ne, V)}{F && <W1Component cursor={cursor} tooltipEventType={tooltipEventType} coordinate={M} payload={H} index={activeIndex}/>}</>;
}
const Cell = (e)=>null;
Cell.displayName = `Cell`;
class z0 {
    constructor(e){
        this[`cache`] = new Map;
        this.maxSize = e;
    }
    get(e) {
        const t = this.cache.get(e);
        if (t !== undefined) {
            this.cache.delete(e);
            this.cache.set(e, t);
        }
        return t;
    }
    set(e, t) {
        if (this.cache.has(e)) {
            this.cache.delete(e);
        } else if (this.cache.size >= this.maxSize) {
            const n = this.cache.keys().next().value;
            if (n != null) {
                this.cache.delete(n);
            }
        }
        this.cache.set(e, t);
    }
    clear() {
        this.cache.clear();
    }
    size() {
        return this.cache.size;
    }
}
const G0 = {
    cacheSize: 2000,
    enableCache: true
};
const K0 = new z0(G0.cacheSize);
const q0 = {
    position: `absolute`,
    top: `-20000px`,
    left: 0,
    padding: 0,
    margin: 0,
    border: `none`,
    whiteSpace: `pre`
};
const J0 = `recharts_measurement_span`;
function Y0(e, t) {
    return `${e}|${t.fontSize || ``}|${t.fontFamily || ``}|${t.fontWeight || ``}|${t.fontStyle || ``}|${t.letterSpacing || ``}|${t.textTransform || ``}`;
}
const X0 = (e, t)=>{
    try {
        var n = document.getElementById(J0);
        if (!n) {
            n = document.createElement(`span`);
            n.setAttribute(`id`, J0);
            n.setAttribute(`aria-hidden`, `true`);
            document.body.appendChild(n);
        }
        Object.assign(n.style, q0, t);
        n.textContent = `${e}`;
        var r = n.getBoundingClientRect();
        return {
            width: r.width,
            height: r.height
        };
    } catch  {
        return {
            width: 0,
            height: 0
        };
    }
};
const Z0 = function(e, t = {}) {
    if (e == null || vV.isSsr) {
        return {
            width: 0,
            height: 0
        };
    }
    if (!G0.enableCache) {
        return X0(e, t);
    }
    const n = Y0(e, t);
    const r = K0.get(n);
    if (r) {
        return r;
    }
    const i = X0(e, t);
    K0.set(n, i);
    return i;
};
let Q0;
function $0(e, t) {
    return i2(e) || r2(e, t) || t2(e, t) || e2();
}
function e2() {
    throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function t2(e, t) {
    if (e) {
        if (typeof e === `string`) {
            return n2(e, t);
        }
        let n = Object.prototype.toString.call(e).slice(8, -1);
        if (n === `Object` && e.constructor) {
            n = e.constructor.name;
        }
        if (n === `Map` || n === `Set`) {
            return Array.from(e);
        }
        if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
            return n2(e, t);
        }
        return undefined;
    }
}
function n2(e, t) {
    if (t == null || t > e.length) {
        t = e.length;
    }
    for(var n = 0, r = Array(t); n < t; n++){
        r[n] = e[n];
    }
    return r;
}
function r2(e, t) {
    let n = e == null ? null : typeof Symbol !== "undefined" && e[Symbol.iterator] || e[`@@iterator`];
    if (n != null) {
        let r;
        let i;
        let a;
        let o;
        const s = [];
        let c = true;
        let l = false;
        try {
            a = (n = n.call(e)).next;
            if (t === 0) {
                if (Object(n) !== n) {
                    return;
                }
                c = false;
            } else {
                for(; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
            }
        } catch (error) {
            l = true;
            i = error;
        } finally{
            try {
                if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
                    return;
                }
            } finally{
                if (l) {
                    throw i;
                }
            }
        }
        return s;
    }
}
function i2(e) {
    if (Array.isArray(e)) {
        return e;
    }
}
const c2 = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/;
const l2 = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/;
const u2 = /^(px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q)$/;
const d2 = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/;
const f2 = {
    cm: 96 / 2.54,
    mm: 96 / 25.4,
    pt: 96 / 72,
    pc: 16,
    in: 96,
    Q: 96 / 101.6,
    px: 1
};
const p2 = [
    `cm`,
    `mm`,
    `pt`,
    `pc`,
    `in`,
    `Q`,
    `px`
];
function m2(e) {
    return p2.includes(e);
}
const h2 = `NaN`;
function g2(e, t) {
    return e * f2[t];
}
const _2 = class e {
    static parse(t) {
        const n = $0(d2.exec(t) ?? [], 3);
        const r = n[1];
        const i = n[2];
        if (r == null) {
            return e.NaN;
        }
        return new e(parseFloat(r), i ?? ``);
    }
    constructor(e, t){
        this.num = e;
        this.unit = t;
        this.num = e;
        this.unit = t;
        if (OM(e)) {
            this.unit = ``;
        }
        if (t !== `` && !u2.test(t)) {
            this.num = NaN;
            this.unit = ``;
        }
        if (m2(t)) {
            this.num = g2(e, t);
            this.unit = `px`;
        }
    }
    add(t) {
        if (this.unit === t.unit) {
            return new e(this.num + t.num, this.unit);
        }
        return new e(NaN, ``);
    }
    subtract(t) {
        if (this.unit === t.unit) {
            return new e(this.num - t.num, this.unit);
        }
        return new e(NaN, ``);
    }
    multiply(t) {
        if (this.unit !== `` && t.unit !== `` && this.unit !== t.unit) {
            return new e(NaN, ``);
        }
        return new e(this.num * t.num, this.unit || t.unit);
    }
    divide(t) {
        if (this.unit !== `` && t.unit !== `` && this.unit !== t.unit) {
            return new e(NaN, ``);
        }
        return new e(this.num / t.num, this.unit || t.unit);
    }
    toString() {
        return `${this.num}${this.unit}`;
    }
    isNaN() {
        return OM(this.num);
    }
};
Q0 = _2;
_2[`NaN`] = new Q0(NaN, ``);
function v2(e) {
    if (e == null || e.includes(h2)) {
        return h2;
    }
    for(var t = e; t.includes(`*`) || t.includes(`/`);){
        const n = $0(c2.exec(t) ?? [], 4);
        const r = n[1];
        const i = n[2];
        const a = n[3];
        const o = _2.parse(r ?? ``);
        const s = _2.parse(a ?? ``);
        const c = i === `*` ? o.multiply(s) : o.divide(s);
        if (c.isNaN()) {
            return h2;
        }
        t = t.replace(c2, c.toString());
    }
    while(t.includes(`+`) || /.-\d+(?:\.\d+)?/.test(t)){
        const l = $0(l2.exec(t) ?? [], 4);
        const u = l[1];
        const d = l[2];
        const f = l[3];
        const p = _2.parse(u ?? ``);
        const m = _2.parse(f ?? ``);
        const h = d === `+` ? p.add(m) : p.subtract(m);
        if (h.isNaN()) {
            return h2;
        }
        t = t.replace(l2, h.toString());
    }
    return t;
}
const y2 = /\(([^()]*)\)/;
function b2(e) {
    let n;
    for(var t = e; (n = y2.exec(t)) != null;){
        const r = $0(n, 2)[1];
        t = t.replace(y2, v2(r));
    }
    return t;
}
function x2(e) {
    let t = e.replace(/\s+/g, ``);
    t = b2(t);
    t = v2(t);
    return t;
}
function S2(e) {
    try {
        return x2(e);
    } catch  {
        return h2;
    }
}
function C2(e) {
    const t = S2(e.slice(5, -1));
    if (t === h2) {
        return ``;
    }
    return t;
}
function k2(e, t) {
    return P2(e) || N2(e, t) || j2(e, t) || A2();
}
function A2() {
    throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function j2(e, t) {
    if (e) {
        if (typeof e === `string`) {
            return M2(e, t);
        }
        let n = Object.prototype.toString.call(e).slice(8, -1);
        if (n === `Object` && e.constructor) {
            n = e.constructor.name;
        }
        if (n === `Map` || n === `Set`) {
            return Array.from(e);
        }
        if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
            return M2(e, t);
        }
        return undefined;
    }
}
function M2(e, t) {
    if (t == null || t > e.length) {
        t = e.length;
    }
    for(var n = 0, r = Array(t); n < t; n++){
        r[n] = e[n];
    }
    return r;
}
function N2(e, t) {
    let n = e == null ? null : typeof Symbol !== "undefined" && e[Symbol.iterator] || e[`@@iterator`];
    if (n != null) {
        let r;
        let i;
        let a;
        let o;
        const s = [];
        let c = true;
        let l = false;
        try {
            a = (n = n.call(e)).next;
            if (t === 0) {
                if (Object(n) !== n) {
                    return;
                }
                c = false;
            } else {
                for(; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
            }
        } catch (error) {
            l = true;
            i = error;
        } finally{
            try {
                if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
                    return;
                }
            } finally{
                if (l) {
                    throw i;
                }
            }
        }
        return s;
    }
}
function P2(e) {
    if (Array.isArray(e)) {
        return e;
    }
}
const F2 = /[ \f\n\r\t\v\u2028\u2029]+/;
const I2 = (e)=>{
    var e_children = e.children;
    var e_breakAll = e.breakAll;
    var e_style = e.style;
    try {
        var i = [];
        if (!IM(e_children)) {
            i = e_breakAll ? e_children.toString().split(``) : e_children.toString().split(F2);
        }
        return {
            wordsWithComputedWidth: i.map((word)=>({
                    word,
                    width: Z0(word, e_style).width
                })),
            spaceWidth: e_breakAll ? 0 : Z0(`\xA0`, e_style).width
        };
    } catch  {
        return null;
    }
};
function L2(textAnchor) {
    return textAnchor === `start` || textAnchor === `middle` || textAnchor === `end` || textAnchor === `inherit`;
}
function R2(e) {
    return IM(e) || typeof e === `string` || typeof e === `number` || typeof e === `boolean`;
}
const z2 = (e, t, n, r)=>e.reduce((acc, item)=>{
        var i_word = item.word;
        var i_width = item.width;
        var s = acc[acc.length - 1];
        if (s && i_width != null && (t == null || r || s.width + i_width + n < Number(t))) {
            s.words.push(i_word);
            s.width += i_width + n;
        } else {
            var c = {
                words: [
                    i_word
                ],
                width: i_width
            };
            acc.push(c);
        }
        return acc;
    }, []);
const B2 = (e)=>e.reduce((acc, item)=>{
        if (acc.width > item.width) {
            return acc;
        }
        return item;
    });
const V2 = `…`;
const H2 = (e, t, breakAll, r, i, a, o, s)=>{
    var c = I2({
        breakAll,
        style: r,
        children: e.slice(0, t) + V2
    });
    if (!c) {
        return [
            false,
            []
        ];
    }
    var l = z2(c.wordsWithComputedWidth, a, o, s);
    return [
        l.length > i || B2(l).width > Number(a),
        l
    ];
};
const U2 = (e, t, n, r, i)=>{
    var e_maxLines = e.maxLines;
    var e_children = e.children;
    var e_style = e.style;
    var e_breakAll = e.breakAll;
    var l = AM(e_maxLines);
    var u = String(e_children);
    var d = z2(t, r, n, i);
    if (!l || i || !(d.length > e_maxLines || B2(d).width > Number(r))) {
        return d;
    }
    var h;
    for(var f = 0, p = u.length - 1, m = 0; f <= p && m <= u.length - 1;){
        var g = Math.floor((f + p) / 2);
        var [v, y] = H2(u, g - 1, e_breakAll, e_style, e_maxLines, r, n, i);
        var b = k2(H2(u, g, e_breakAll, e_style, e_maxLines, r, n, i), 1)[0];
        if (!v && !b) {
            f = g + 1;
        }
        if (v && b) {
            p = g - 1;
        }
        if (!v && b) {
            h = y;
            break;
        }
        m++;
    }
    return h || d;
};
const W2 = (e)=>[
        {
            words: IM(e) ? [] : e.toString().split(F2),
            width: undefined
        }
    ];
const G2 = (e)=>{
    var e_width = e.width;
    var e_scaleToFit = e.scaleToFit;
    var e_children = e.children;
    var e_style = e.style;
    var e_breakAll = e.breakAll;
    var e_maxLines = e.maxLines;
    if ((e_width || e_scaleToFit) && !vV.isSsr) {
        var s;
        var c;
        var l = I2({
            breakAll: e_breakAll,
            children: e_children,
            style: e_style
        });
        if (l) {
            var u = l.wordsWithComputedWidth;
            var d = l.spaceWidth;
            s = u;
            c = d;
        } else {
            return W2(e_children);
        }
        return U2({
            breakAll: e_breakAll,
            children: e_children,
            maxLines: e_maxLines,
            style: e_style
        }, s, c, e_width, !!e_scaleToFit);
    }
    return W2(e_children);
};
const fill_1 = `#808080`;
const q2 = {
    angle: 0,
    breakAll: false,
    capHeight: `0.71em`,
    fill: fill_1,
    lineHeight: `1em`,
    scaleToFit: false,
    textAnchor: `start`,
    verticalAnchor: `end`,
    x: 0,
    y: 0
};
const Text = _.forwardRef((e, t)=>{
    var n = wP(e, q2);
    var { x: x_1, y: y_1, lineHeight, capHeight, fill, scaleToFit, textAnchor, verticalAnchor, ...rest } = n;
    var f = _.useMemo(()=>G2({
            breakAll: rest.breakAll,
            children: rest.children,
            maxLines: rest.maxLines,
            scaleToFit,
            style: rest.style,
            width: rest.width
        }), [
        rest.breakAll,
        rest.children,
        rest.maxLines,
        scaleToFit,
        rest.style,
        rest.width
    ]);
    var { dx, dy, angle, className, breakAll, ...rest_1 } = rest;
    if (!jM(x_1) || !jM(y_1) || f.length === 0) {
        return null;
    }
    var b = Number(x_1) + (AM(dx) ? dx : 0);
    var x = Number(y_1) + (AM(dy) ? dy : 0);
    if (!Oz(b) || !Oz(x)) {
        return null;
    }
    var S;
    switch(verticalAnchor){
        case `start`:
            S = C2(`calc(${capHeight})`);
            break;
        case `middle`:
            S = C2(`calc(${(f.length - 1) / 2} * -${lineHeight} + (${capHeight} / 2))`);
            break;
        default:
            S = C2(`calc(${f.length - 1} * -${lineHeight})`);
    }
    var C = [];
    var w = f[0];
    if (scaleToFit && w != null) {
        var T = w.width;
        var E = rest.width;
        C.push(`scale(${AM(E) && AM(T) ? E / T : 1})`);
    }
    if (angle) {
        C.push(`rotate(${angle}, ${b}, ${x})`);
    }
    if (C.length) {
        rest_1.transform = C.join(` `);
    }
    return <text {...fM(rest_1)} ref={t} x={b} y={x} className={ne(`recharts-text`, className)} textAnchor={textAnchor} fill={fill.includes(`url`) ? fill_1 : fill}>{f.map((e, t)=>{
        var n = e.words.join(breakAll ? `` : ` `);
        return <tspan x={b} dy={t === 0 ? S : lineHeight} key={`${n}-${t}`}>{n}</tspan>;
    })}</text>;
});
Text.displayName = `Text`;
const A4Context = _.createContext(null);
const O4Component = (e)=>{
    var t = e.x;
    var n = e.y;
    var e_upperWidth = e.upperWidth;
    var e_lowerWidth = e.lowerWidth;
    var e_width = e.width;
    var e_height = e.height;
    var e_children = e.children;
    var c = _.useMemo(()=>({
            x: t,
            y: n,
            upperWidth: e_upperWidth,
            lowerWidth: e_lowerWidth,
            width: e_width,
            height: e_height
        }), [
        t,
        n,
        e_upperWidth,
        e_lowerWidth,
        e_width,
        e_height
    ]);
    return <A4Context.Provider value={c}>{e_children}</A4Context.Provider>;
};
const useS4 = ()=>{
    var e = _.useContext(A4Context);
    var t = eV();
    return e || (t ? BM(t) : undefined);
};
const C4Context = _.createContext(null);
const useL4 = ()=>{
    var e = _.useContext(C4Context);
    var t = useWF(oU);
    return e || t;
};
const u4 = (e)=>{
    var e_value = e.value;
    var e_formatter = e.formatter;
    var r = IM(e.children) ? e_value : e.children;
    if (typeof e_formatter === `function`) {
        return e_formatter(r);
    }
    return r;
};
const d4 = (e)=>e != null && typeof e === `function`;
const f4 = (e, t)=>DM(t - e) * Math.min(Math.abs(t - e), 360);
const P4Component = (e, position, n, r, i)=>{
    var e_offset = e.offset;
    var e_className = e.className;
    var s = i.cx;
    var c = i.cy;
    var i_innerRadius = i.innerRadius;
    var i_outerRadius = i.outerRadius;
    var i_startAngle = i.startAngle;
    var i_endAngle = i.endAngle;
    var i_clockWise = i.clockWise;
    var m = (i_innerRadius + i_outerRadius) / 2;
    var h = f4(i_startAngle, i_endAngle);
    var g = h >= 0 ? 1 : -1;
    var v;
    var y;
    switch(position){
        case `insideStart`:
            v = i_startAngle + g * e_offset;
            y = i_clockWise;
            break;
        case `insideEnd`:
            v = i_endAngle - g * e_offset;
            y = !i_clockWise;
            break;
        case `end`:
            v = i_endAngle + g * e_offset;
            y = i_clockWise;
            break;
        default:
            throw Error(`Unsupported position ${position}`);
    }
    y = h <= 0 ? y : !y;
    var b = cH(s, c, m, v);
    var x = cH(s, c, m, v + (y ? 1 : -1) * 359);
    var S = `M${b.x},${b.y}
    A${m},${m},0,1,${+!y},
    ${x.x},${x.y}`;
    var C = IM(e.id) ? MM(`recharts-radial-line-`) : e.id;
    return <text {...r} dominantBaseline={`central`} className={ne(`recharts-radial-bar-label`, e_className)}><defs><path id={C} d={S}/></defs><textPath xlinkHref={`#${C}`}>{n}</textPath></text>;
};
const m4 = (e, offset, position)=>{
    var r = e.cx;
    var i = e.cy;
    var e_innerRadius = e.innerRadius;
    var e_outerRadius = e.outerRadius;
    var s = (e.startAngle + e.endAngle) / 2;
    if (position === `outside`) {
        var c = cH(r, i, e_outerRadius + offset, s);
        var l = c.x;
        return {
            x: l,
            y: c.y,
            textAnchor: l >= r ? `start` : `end`,
            verticalAnchor: `middle`
        };
    }
    if (position === `center`) {
        return {
            x: r,
            y: i,
            textAnchor: `middle`,
            verticalAnchor: `middle`
        };
    }
    if (position === `centerTop`) {
        return {
            x: r,
            y: i,
            textAnchor: `middle`,
            verticalAnchor: `start`
        };
    }
    if (position === `centerBottom`) {
        return {
            x: r,
            y: i,
            textAnchor: `middle`,
            verticalAnchor: `end`
        };
    }
    var u = cH(r, i, (e_innerRadius + e_outerRadius) / 2, s);
    return {
        x: u.x,
        y: u.y,
        textAnchor: `middle`,
        verticalAnchor: `middle`
    };
};
const h4 = (e)=>e != null && `cx` in e && AM(e.cx);
const g4 = {
    angle: 0,
    offset: 5,
    zIndex: UH.label,
    position: `middle`,
    textBreakAll: false
};
function _4(e) {
    if (!h4(e)) {
        return e;
    }
    const { cx, cy, outerRadius } = e;
    const i = outerRadius * 2;
    return {
        x: cx - outerRadius,
        y: cy - outerRadius,
        width: i,
        upperWidth: i,
        lowerWidth: i,
        height: i
    };
}
function Label(e) {
    const t = wP(e, g4);
    const { viewBox, parentViewBox, position, value, children, content: Content, className } = t;
    const l = className === undefined ? `` : className;
    const { textBreakAll, labelRef } = t;
    const f = useL4();
    const p = useS4();
    const m = viewBox == null ? position === `center` ? p : f ?? p : h4(viewBox) ? viewBox : BM(viewBox);
    let h;
    let g;
    const v = _4(m);
    if (!m || IM(value) && IM(children) && !_.isValidElement(Content) && typeof Content !== `function`) {
        return null;
    }
    const y = h4(m) && (position === `insideStart` || position === `insideEnd` || position === `end`);
    if (h4(m)) {
        if (!y) {
            g = m4(m, t.offset, t.position);
        }
    } else if (v) {
        const b = KM({
            viewBox: v,
            position,
            offset: t.offset,
            parentViewBox: h4(parentViewBox) ? undefined : parentViewBox,
            clamp: true
        });
        g = {
            x: b.x,
            y: b.y,
            textAnchor: b.horizontalAnchor,
            verticalAnchor: b.verticalAnchor,
            ...!(b.width === undefined) ? {
                width: b.width
            } : {},
            ...!(b.height === undefined) ? {
                height: b.height
            } : {}
        };
    }
    const x = {
        ...!(g?.x === undefined) ? {
            x: g.x
        } : {},
        ...!(g?.y === undefined) ? {
            y: g.y
        } : {},
        ...t,
        viewBox: m
    };
    if (_.isValidElement(Content)) {
        const { labelRef: _labelRef, ...rest } = x;
        return _.cloneElement(Content, rest);
    }
    if (typeof Content === `function`) {
        const { content: _content, ...rest } = x;
        h = <Content {...rest}/>;
        if (_.isValidElement(h)) {
            return h;
        }
    } else {
        h = u4(t);
    }
    const w = fM(t);
    if (y && h4(m)) {
        return P4Component(t, position, h, w, m);
    }
    if (g == null) {
        return null;
    }
    return <F1Component zIndex={t.zIndex}><Text ref={labelRef} className={ne(`recharts-label`, l)} {...w} {...g} textAnchor={L2(w.textAnchor) ? w.textAnchor : g.textAnchor} breakAll={textBreakAll}>{h}</Text></F1Component>;
}
Label.displayName = `Label`;
const Y4Component = (label, t, labelRef)=>{
    if (!label) {
        return null;
    }
    var r = {
        viewBox: t,
        labelRef
    };
    if (label === true) {
        return <Label key={`label-implicit`} {...r}/>;
    }
    if (jM(label)) {
        return <Label key={`label-implicit`} value={label} {...r}/>;
    }
    if (_.isValidElement(label)) {
        if (label.type === Label) {
            return _.cloneElement(label, {
                key: `label-implicit`,
                ...r
            });
        }
        return <Label key={`label-implicit`} content={label} {...r}/>;
    }
    if (d4(label)) {
        return <Label key={`label-implicit`} content={label} {...r}/>;
    }
    if (label && typeof label === `object`) {
        return <Label {...label} key={`label-implicit`} {...r}/>;
    }
    return null;
};
function B41({ label, labelRef }) {
    return Y4Component(label, useS4(), labelRef) || null;
}
const E4 = (e)=>{
    var t = Array.isArray(e.value) ? e.value[e.value.length - 1] : e.value;
    if (R2(t)) {
        return t;
    }
};
const D4Context = _.createContext(undefined);
const D4Context_Provider = D4Context.Provider;
const K4Context = _.createContext(undefined);
K4Context.Provider;
function useA4() {
    return _.useContext(D4Context);
}
function useJ4() {
    return _.useContext(K4Context);
}
function LabelList({ valueAccessor = E4, ...rest }) {
    const { dataKey, clockWise: _clockWise, id, textBreakAll, zIndex, ...rest_1 } = rest;
    const l = useA4();
    const u = useJ4();
    const d = l || u;
    if (!d || !d.length) {
        return null;
    }
    return <F1Component zIndex={zIndex ?? UH.label}>{<GM className={`recharts-label-list`}>{d.map((e, t)=>{
        var s = IM(dataKey) ? valueAccessor(e, t) : Fz(e.payload, dataKey);
        var l = IM(id) ? {} : {
            id: `${id}-${t}`
        };
        return <Label key={`label-${t}`} {...fM(e)} {...rest_1} {...l} fill={rest.fill ?? e.fill} parentViewBox={e.parentViewBox} value={s} textBreakAll={textBreakAll} viewBox={e.viewBox} index={t} zIndex={0}/>;
    })}</GM>}</F1Component>;
}
LabelList.displayName = `LabelList`;
function N4Component({ label }) {
    if (label) {
        if (label === true) {
            return <LabelList key={`labelList-implicit`}/>;
        }
        if (_.isValidElement(label) || d4(label)) {
            return <LabelList key={`labelList-implicit`} content={label}/>;
        }
        if (typeof label === `object`) {
            return <LabelList key={`labelList-implicit`} {...label} type={String(label.type)}/>;
        }
        return null;
    }
    return null;
}
const P4 = MR({
    name: `polarAxis`,
    initialState: {
        radiusAxis: {},
        angleAxis: {}
    },
    reducers: {
        addRadiusAxis (e, t) {
            e.radiusAxis[t.payload.id] = aR(t.payload);
        },
        removeRadiusAxis (e, t) {
            delete e.radiusAxis[t.payload.id];
        },
        addAngleAxis (e, t) {
            e.angleAxis[t.payload.id] = aR(t.payload);
        },
        removeAngleAxis (e, t) {
            delete e.angleAxis[t.payload.id];
        }
    }
});
const P4_actions = P4.actions;
P4_actions.addRadiusAxis;
P4_actions.removeRadiusAxis;
P4_actions.addAngleAxis;
P4_actions.removeAngleAxis;
const P4_reducer = P4.reducer;
function L4(option) {
    if (option && typeof option === `object` && `className` in option && typeof option.className === `string`) {
        return option.className;
    }
    return ``;
}
const R4 = o((e)=>{
    var t = Symbol.for(`react.transitional.element`);
    var n = Symbol.for(`react.portal`);
    var r = Symbol.for(`react.fragment`);
    var i = Symbol.for(`react.strict_mode`);
    var a = Symbol.for(`react.profiler`);
    var o = Symbol.for(`react.consumer`);
    var s = Symbol.for(`react.context`);
    var c = Symbol.for(`react.forward_ref`);
    var l = Symbol.for(`react.suspense`);
    var u = Symbol.for(`react.suspense_list`);
    var d = Symbol.for(`react.memo`);
    var f = Symbol.for(`react.lazy`);
    var p = Symbol.for(`react.view_transition`);
    function m(e) {
        if (typeof e === `object` && e) {
            const m = e.$$typeof;
            switch(m){
                case t:
                    e = e.type;
                    switch(e){
                        case r:
                        case a:
                        case i:
                        case l:
                        case u:
                        case p:
                            return e;
                        default:
                            e &&= e.$$typeof;
                            switch(e){
                                case s:
                                case c:
                                case f:
                                case d:
                                    return e;
                                case o:
                                    return e;
                                default:
                                    return m;
                            }
                    }
                case n:
                    return m;
            }
        }
    }
    e.isFragment = function(e) {
        return m(e) === r;
    };
});
const z4 = o((e, t)=>{
    t.exports = R4();
})();
const B4 = (e)=>{
    if (typeof e === `string`) {
        return e;
    }
    if (e) {
        return e.displayName || e.name || `Component`;
    }
    return ``;
};
let V4 = null;
let H4 = null;
const U4 = (e)=>{
    if (e === V4 && Array.isArray(H4)) {
        return H4;
    }
    var t = [];
    _.Children.forEach(e, (e)=>{
        if (!IM(e)) {
            if (z4.isFragment(e)) {
                t = t.concat(U4(e.props.children));
            } else {
                t.push(e);
            }
        }
    });
    H4 = t;
    V4 = e;
    return t;
};
function W4(children, Cell) {
    const n = [];
    let r = [];
    r = Array.isArray(Cell) ? Cell.map((e)=>B4(e)) : [
        B4(Cell)
    ];
    U4(children).forEach((e)=>{
        var t = wM(e, `type.displayName`) || wM(e, `type.name`);
        if (t && r.indexOf(t) !== -1) {
            n.push(e);
        }
    });
    return n;
}
function Y4(e, t) {
    return {
        ...t,
        ...e
    };
}
function X4(e) {
    if (_.isValidElement(e)) {
        return e.props;
    }
    return e;
}
function Z4(option, shapeProps) {
    return _.cloneElement(option, Y4(X4(option), shapeProps));
}
function Q4(shapeProps) {
    if (`index` in shapeProps) {
        const t = shapeProps.index;
        if (typeof t === `number` || typeof t === `string`) {
            return t;
        }
        return undefined;
    }
}
function $4(shapeProps) {
    return `isActive` in shapeProps && shapeProps.isActive === true;
}
function E3Component({ option, DefaultShape, shapeProps, activeClassName = `recharts-active-shape`, inActiveClassName = `recharts-shape` }) {
    const c = Q4(shapeProps);
    const l = _.isValidElement(option) ? Z4(option, shapeProps) : option === DefaultShape ? <DefaultShape {...shapeProps}/> : typeof option === `function` ? option(shapeProps, c) : typeof option === `object` ? <DefaultShape {...Y4(option, shapeProps)}/> : <DefaultShape {...shapeProps}/>;
    if ($4(shapeProps)) {
        return <GM className={activeClassName}>{l}</GM>;
    }
    return <GM className={inActiveClassName}>{l}</GM>;
}
const t3 = (onMouseEnter, dataKey, n)=>{
    var r = useBF();
    return (i, a)=>(o)=>{
            onMouseEnter?.(i, a, o);
            r(setActiveMouseOverItemIndex({
                activeIndex: String(a),
                activeDataKey: dataKey,
                activeCoordinate: i.tooltipPosition,
                activeGraphicalItemId: n
            }));
        };
};
const n3 = (onMouseLeave)=>{
    var t = useBF();
    return (n, r)=>(i)=>{
            onMouseLeave?.(n, r, i);
            t(mouseLeaveItem());
        };
};
const r3 = (onClick, dataKey, n)=>{
    var r = useBF();
    return (i, a)=>(o)=>{
            onClick?.(i, a, o);
            r(setActiveClickItemIndex({
                activeIndex: String(a),
                activeDataKey: dataKey,
                activeCoordinate: i.tooltipPosition,
                activeGraphicalItemId: n
            }));
        };
};
function I31({ tooltipEntrySettings }) {
    const n = useBF();
    const r = useXB();
    const iRef = _.useRef(null);
    _.useLayoutEffect(()=>{
        if (!r) {
            if (iRef.current === null) {
                n(addTooltipEntrySettings(tooltipEntrySettings));
            } else if (iRef.current !== tooltipEntrySettings) {
                n(replaceTooltipEntrySettings({
                    prev: iRef.current,
                    next: tooltipEntrySettings
                }));
            }
            iRef.current = tooltipEntrySettings;
        }
    }, [
        tooltipEntrySettings,
        n,
        r
    ]);
    _.useLayoutEffect(()=>()=>{
            iRef.current &&= (n(removeTooltipEntrySettings(iRef.current)), null);
        }, [
        n
    ]);
    return null;
}
function A31({ legendPayload }) {
    const n = useBF();
    const r = useXB();
    const iRef = _.useRef(null);
    _.useLayoutEffect(()=>{
        if (!r) {
            if (iRef.current === null) {
                n(lne(legendPayload));
            } else if (iRef.current !== legendPayload) {
                n(une({
                    prev: iRef.current,
                    next: legendPayload
                }));
            }
            iRef.current = legendPayload;
        }
    }, [
        n,
        r,
        legendPayload
    ]);
    _.useLayoutEffect(()=>()=>{
            iRef.current &&= (n(dne(iRef.current)), null);
        }, [
        n
    ]);
    return null;
}
const f3 = `index`;
const animationMatchBy = `append`;
function m3(e, t, n = []) {
    const r = [];
    for (const prev of n){
        r.push({
            status: `removed`,
            prev
        });
    }
    for(let a = 0; a < t.length; a++){
        const o = e[a];
        const s = t[a];
        if (o == null) {
            r.push({
                status: `added`,
                next: s
            });
        } else {
            r.push({
                status: `matched`,
                prev: o,
                next: s
            });
        }
    }
    return r;
}
function h3(e, t) {
    const n = e.length / t.length;
    return m3(t.map((t, r)=>e[Math.floor(r * n)]), t);
}
function g3(e, t) {
    return m3(t.map((t, n)=>e[n]), t);
}
function _3(e, t) {
    const map = new Map;
    for(let r = 0; r < e.length; r++){
        const i = e[r];
        if (i != null) {
            const a = t(i, r);
            if (a != null && !map.has(a)) {
                map.set(a, i);
            }
        }
    }
    return map;
}
function v3(e, t, n) {
    const r = _3(e, n);
    const set = new Set;
    const a = t.map((e, t)=>{
        var a = n(e, t);
        if (a != null) {
            var o = r.get(a);
            if (o !== undefined) {
                set.add(a);
                return o;
            }
        }
    });
    const o = [];
    for (const s of r){
        const [l, u] = s;
        if (!set.has(l)) {
            o.push(u);
        }
    }
    return m3(a, t, o);
}
function y3(e, items, n) {
    if (items == null) {
        return null;
    }
    if (e == null) {
        return items.map((e)=>({
                status: `added`,
                next: e
            }));
    }
    if (n === `index`) {
        return h3(e, items);
    }
    if (n === `append`) {
        return g3(e, items);
    }
    return v3(e, items, n);
}
function useB3(e, previousItemsRef) {
    const nRef = _.useRef(e);
    const rRef = _.useRef(previousItemsRef.current);
    const iRef = _.useRef(true);
    if (nRef.current !== e) {
        nRef.current = e;
        rRef.current = previousItemsRef.current;
        iRef.current = false;
    }
    const syncStepValue = _.useCallback(function(e, n, a = true) {
        if (n === 0) {
            iRef.current = true;
        } else {
            if (n === 1) {
                rRef.current = e;
            }
            if (n > 0 && iRef.current && a) {
                previousItemsRef.current = e;
            }
        }
    }, [
        previousItemsRef
    ]);
    return {
        startValue: rRef.current,
        syncStepValue
    };
}
function useD3(onAnimationStart, onAnimationEnd) {
    const [isAnimating, setIsAnimating] = _.useState(false);
    return {
        isAnimating,
        handleAnimationStart: _.useCallback(()=>{
            if (typeof onAnimationStart === `function`) {
                onAnimationStart();
            }
            setIsAnimating(true);
        }, [
            onAnimationStart
        ]),
        handleAnimationEnd: _.useCallback(()=>{
            if (typeof onAnimationEnd === `function`) {
                onAnimationEnd();
            }
            setIsAnimating(false);
        }, [
            onAnimationEnd
        ])
    };
}
function O3Component({ animationInput, animationIdPrefix, items, previousItemsRef, isAnimationActive, animationBegin, animationDuration, animationEasing, onAnimationStart, onAnimationEnd, animationInterpolateFn, animationMatchBy, shouldUpdatePreviousRef, children, layout }) {
    const g = useYV(animationInput, animationIdPrefix);
    const v = useB3(g, previousItemsRef);
    const y = v.startValue ?? null;
    const b = y3(y, items, animationMatchBy ?? f3);
    return <JVComponent animationId={g} begin={animationBegin} duration={animationDuration} isActive={isAnimationActive} easing={animationEasing} onAnimationEnd={onAnimationEnd} onAnimationStart={onAnimationStart} key={g}>{(e)=>{
        var t = y == null;
        var n = items == null ? items : animationInterpolateFn(b, e, layout);
        var i = shouldUpdatePreviousRef ? shouldUpdatePreviousRef(e) : e > 0;
        v.syncStepValue(n, e, i);
        if (n == null) {
            return null;
        }
        return children(n, e, t);
    }}</JVComponent>;
}
function k3(e, t) {
    return P3(e) || N3(e, t) || j3(e, t) || A3();
}
function A3() {
    throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function j3(e, t) {
    if (e) {
        if (typeof e === `string`) {
            return M3(e, t);
        }
        let n = Object.prototype.toString.call(e).slice(8, -1);
        if (n === `Object` && e.constructor) {
            n = e.constructor.name;
        }
        if (n === `Map` || n === `Set`) {
            return Array.from(e);
        }
        if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
            return M3(e, t);
        }
        return undefined;
    }
}
function M3(e, t) {
    if (t == null || t > e.length) {
        t = e.length;
    }
    for(var n = 0, r = Array(t); n < t; n++){
        r[n] = e[n];
    }
    return r;
}
function N3(e, t) {
    let n = e == null ? null : typeof Symbol !== "undefined" && e[Symbol.iterator] || e[`@@iterator`];
    if (n != null) {
        let r;
        let i;
        let a;
        let o;
        const s = [];
        let c = true;
        let l = false;
        try {
            a = (n = n.call(e)).next;
            if (t === 0) {
                if (Object(n) !== n) {
                    return;
                }
                c = false;
            } else {
                for(; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
            }
        } catch (error) {
            l = true;
            i = error;
        } finally{
            try {
                if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
                    return;
                }
            } finally{
                if (l) {
                    throw i;
                }
            }
        }
        return s;
    }
}
function P3(e) {
    if (Array.isArray(e)) {
        return e;
    }
}
const F3 = _.useId ?? (()=>k3(_.useState(()=>MM(`uid-`)), 1)[0]);
function I3(e, t) {
    const n = F3();
    return t || (e ? `${e}-${n}` : n);
}
const L3Context = _.createContext(undefined);
const R3Component = (e)=>{
    var t = e.id;
    var e_type = e.type;
    var e_children = e.children;
    var i = I3(`recharts-${e_type}`, t);
    return <L3Context.Provider value={i}>{e_children(i)}</L3Context.Provider>;
};
const z3 = MR({
    name: `graphicalItems`,
    initialState: {
        cartesianItems: [],
        polarItems: []
    },
    reducers: {
        addCartesianGraphicalItem: {
            reducer (e, t) {
                e.cartesianItems.push(aR(t.payload));
            },
            prepare: _R()
        },
        replaceCartesianGraphicalItem: {
            reducer (e, { payload }) {
                const { prev, next } = payload;
                const a = nR(e).cartesianItems.indexOf(aR(prev));
                if (a > -1) {
                    e.cartesianItems[a] = aR(next);
                }
            },
            prepare: _R()
        },
        removeCartesianGraphicalItem: {
            reducer (e, t) {
                const n = nR(e).cartesianItems.indexOf(aR(t.payload));
                if (n > -1) {
                    e.cartesianItems.splice(n, 1);
                }
            },
            prepare: _R()
        },
        addPolarGraphicalItem: {
            reducer (e, t) {
                e.polarItems.push(aR(t.payload));
            },
            prepare: _R()
        },
        removePolarGraphicalItem: {
            reducer (e, t) {
                const n = nR(e).polarItems.indexOf(aR(t.payload));
                if (n > -1) {
                    e.polarItems.splice(n, 1);
                }
            },
            prepare: _R()
        },
        replacePolarGraphicalItem: {
            reducer (e, { payload }) {
                const { prev, next } = payload;
                const a = nR(e).polarItems.indexOf(aR(prev));
                if (a > -1) {
                    e.polarItems[a] = aR(next);
                }
            },
            prepare: _R()
        }
    }
});
const z3_actions = z3.actions;
const { addCartesianGraphicalItem, replaceCartesianGraphicalItem, removeCartesianGraphicalItem } = z3_actions;
z3_actions.addPolarGraphicalItem;
z3_actions.removePolarGraphicalItem;
z3_actions.replacePolarGraphicalItem;
const z3_reducer = z3.reducer;
const G3 = _.memo((e)=>{
    var t = useBF();
    var nRef = _.useRef(null);
    _.useLayoutEffect(()=>{
        if (nRef.current === null) {
            t(addCartesianGraphicalItem(e));
        } else if (nRef.current !== e) {
            t(replaceCartesianGraphicalItem({
                prev: nRef.current,
                next: e
            }));
        }
        nRef.current = e;
    }, [
        t,
        e
    ]);
    _.useLayoutEffect(()=>()=>{
            nRef.current &&= (t(removeCartesianGraphicalItem(nRef.current)), null);
        }, [
        t
    ]);
    return null;
});
const Z3 = MR({
    name: `cartesianAxis`,
    initialState: {
        xAxis: {},
        yAxis: {},
        zAxis: {}
    },
    reducers: {
        addXAxis: {
            reducer (e, t) {
                e.xAxis[t.payload.id] = aR(t.payload);
            },
            prepare: _R()
        },
        replaceXAxis: {
            reducer (e, { payload }) {
                const { prev, next } = payload;
                if (e.xAxis[prev.id] !== undefined) {
                    if (prev.id !== next.id) {
                        delete e.xAxis[prev.id];
                    }
                    e.xAxis[next.id] = aR(next);
                }
            },
            prepare: _R()
        },
        removeXAxis: {
            reducer (e, t) {
                delete e.xAxis[t.payload.id];
            },
            prepare: _R()
        },
        addYAxis: {
            reducer (e, t) {
                e.yAxis[t.payload.id] = aR(t.payload);
            },
            prepare: _R()
        },
        replaceYAxis: {
            reducer (e, { payload }) {
                const { prev, next } = payload;
                if (e.yAxis[prev.id] !== undefined) {
                    if (prev.id !== next.id) {
                        delete e.yAxis[prev.id];
                    }
                    e.yAxis[next.id] = aR(next);
                }
            },
            prepare: _R()
        },
        removeYAxis: {
            reducer (e, t) {
                delete e.yAxis[t.payload.id];
            },
            prepare: _R()
        },
        addZAxis: {
            reducer (e, t) {
                e.zAxis[t.payload.id] = aR(t.payload);
            },
            prepare: _R()
        },
        replaceZAxis: {
            reducer (e, { payload }) {
                const { prev, next } = payload;
                if (e.zAxis[prev.id] !== undefined) {
                    if (prev.id !== next.id) {
                        delete e.zAxis[prev.id];
                    }
                    e.zAxis[next.id] = aR(next);
                }
            },
            prepare: _R()
        },
        removeZAxis: {
            reducer (e, t) {
                delete e.zAxis[t.payload.id];
            },
            prepare: _R()
        },
        updateYAxisWidth (e, { payload }) {
            const { id, width } = payload;
            const a = e.yAxis[id];
            if (a) {
                const o = a.widthHistory || [];
                if (o.length === 3 && o[0] === o[2] && width === o[1] && width !== a.width && Math.abs(width - (o[0] ?? 0)) <= 1) {
                    return;
                }
                const widthHistory = [
                    ...o,
                    width
                ].slice(-3);
                e.yAxis[id] = {
                    ...a,
                    width,
                    widthHistory
                };
            }
        },
        updateXAxisHeight (e, { payload }) {
            const { id, height } = payload;
            const a = e.xAxis[id];
            if (a) {
                const o = a.heightHistory || [];
                if (o.length === 3 && o[0] === o[2] && height === o[1] && height !== a.height && Math.abs(height - (o[0] ?? 0)) <= 1) {
                    return;
                }
                const heightHistory = [
                    ...o,
                    height
                ].slice(-3);
                e.xAxis[id] = {
                    ...a,
                    height,
                    heightHistory
                };
            }
        }
    }
});
const Z3_actions = Z3.actions;
const { addXAxis, replaceXAxis, removeXAxis, addYAxis, replaceYAxis: Qie, removeYAxis } = Z3_actions;
Z3_actions.addZAxis;
Z3_actions.replaceZAxis;
Z3_actions.removeZAxis;
const { updateYAxisWidth: eae, updateXAxisHeight: tae } = Z3_actions;
const nae = Z3.reducer;
const rae = $([
    $([
        _B
    ], (e)=>({
            top: e.top,
            bottom: e.bottom,
            left: e.left,
            right: e.right
        })),
    eB,
    tB
], (e, t, n)=>{
    if (e && t != null && n != null) {
        return {
            x: e.left,
            y: e.top,
            width: Math.max(0, t - e.left - e.right),
            height: Math.max(0, n - e.top - e.bottom)
        };
    }
});
const r6 = ()=>useWF(rae);
const a6 = (e, t, n)=>{
    var r = n ?? e;
    if (!IM(r)) {
        return NM(r, t, 0);
    }
};
const lae = (e, t, n)=>{
    var r = {};
    var i = e.filter(dU);
    var a = e.filter((e)=>e.stackId == null);
    var o = i.reduce((acc, item)=>{
        var n = acc[item.stackId];
        n ??= [];
        n.push(item);
        acc[item.stackId] = n;
        return acc;
    }, r);
    var s = Object.entries(o).map(([i, a])=>({
            stackId: i,
            dataKeys: a.map((e)=>e.dataKey),
            barSize: a6(t, n, a[0]?.barSize)
        }));
    var c = a.map((e)=>({
            stackId: undefined,
            dataKeys: [
                e.dataKey
            ].filter((e)=>e != null),
            barSize: a6(t, n, e.barSize)
        }));
    return [
        ...s,
        ...c
    ];
};
function pae(e, t, n, r, i) {
    const r_length = r.length;
    if (!(r_length < 1)) {
        let o = NM(e, n, 0, true);
        let s;
        const c = [];
        if (Oz(r[0]?.barSize)) {
            let l = false;
            let u = n / r_length;
            let d = r.reduce((acc, item)=>acc + (item.barSize || 0), 0);
            d += (r_length - 1) * o;
            if (d >= n) {
                d -= (r_length - 1) * o;
                o = 0;
            }
            if (d >= n && u > 0) {
                l = true;
                u *= 0.9;
                d = r_length * u;
            }
            let f = {
                offset: Math.round((n - d) / 2) - o,
                size: 0
            };
            s = r.reduce((acc, item)=>{
                var n = {
                    stackId: item.stackId,
                    dataKeys: item.dataKeys,
                    position: {
                        offset: f.offset + f.size + o,
                        size: l ? u : item.barSize ?? 0
                    }
                };
                var r = [
                    ...acc,
                    n
                ];
                f = n.position;
                return r;
            }, c);
        } else {
            const p = NM(t, n, 0, true);
            if (n - 2 * p - (r_length - 1) * o <= 0) {
                o = 0;
            }
            let m = (n - 2 * p - (r_length - 1) * o) / r_length;
            if (m > 1) {
                m = Math.round(m);
            }
            const size = Oz(i) ? Math.min(m, i) : m;
            s = r.reduce((acc, item, index)=>[
                    ...acc,
                    {
                        stackId: item.stackId,
                        dataKeys: item.dataKeys,
                        position: {
                            offset: p + r_length * (m - size) / 2 + (size + o) * index,
                            size
                        }
                    }
                ], c);
        }
        return s;
    }
}
const mae = (e, t, n, r, i, a, o)=>{
    var s = IM(o) ? t : o;
    var c = pae(n, r, i === a ? a : i, e, s);
    if (i !== a && c != null) {
        c = c.map((e)=>({
                ...e,
                position: {
                    ...e.position,
                    offset: e.position.offset - i / 2
                }
            }));
    }
    return c;
};
const hae = (e, t)=>{
    var n = lU(t);
    if (e && n != null && t != null) {
        var r = t.stackId;
        if (r != null) {
            var i = e[r];
            if (i) {
                var a = i.stackedData;
                if (a) {
                    return a.find((e)=>e.key === n);
                }
            }
        }
    }
};
const gae = (e, t)=>{
    if (e != null && t != null) {
        var n = e.find((e)=>e.stackId === t.stackId && t.dataKey != null && e.dataKeys.includes(t.dataKey));
        if (n != null) {
            return n.position;
        }
    }
};
function _ae(background, barBackground) {
    if (background && typeof background === `object` && `zIndex` in background && typeof background.zIndex === `number` && Oz(background.zIndex)) {
        return background.zIndex;
    }
    return barBackground;
}
const Vae1Component = (e)=>{
    var e_chartData = e.chartData;
    var n = useBF();
    var r = useXB();
    _.useEffect(()=>{
        if (r) {
            return ()=>{};
        }
        n(setChartData(e_chartData));
        return ()=>{
            n(setChartData(undefined));
        };
    }, [
        e_chartData,
        n,
        r
    ]);
    return null;
};
const c6 = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    padding: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
    }
};
const l6 = MR({
    name: `brush`,
    initialState: c6,
    reducers: {
        setBrushSettings (e, t) {
            return t.payload ?? c6;
        }
    }
});
l6.actions.setBrushSettings;
const yae = l6.reducer;
function bae(_param) {
    return (_param % 180 + 180) % 180;
}
const xae = function({ width, height }, _param_1 = 0) {
    const r = bae(_param_1) * Math.PI / 180;
    const i = Math.atan(height / width);
    const a = r > i && r < Math.PI - i ? height / Math.sin(r) : width / Math.cos(r);
    return Math.abs(a);
};
const u6 = MR({
    name: `referenceElements`,
    initialState: {
        dots: [],
        areas: [],
        lines: []
    },
    reducers: {
        addDot: (e, t)=>{
            e.dots.push(t.payload);
        },
        removeDot: (e, t)=>{
            var n = nR(e).dots.findIndex((e)=>e === t.payload);
            if (n !== -1) {
                e.dots.splice(n, 1);
            }
        },
        addArea: (e, t)=>{
            e.areas.push(t.payload);
        },
        removeArea: (e, t)=>{
            var n = nR(e).areas.findIndex((e)=>e === t.payload);
            if (n !== -1) {
                e.areas.splice(n, 1);
            }
        },
        addLine: (e, t)=>{
            e.lines.push(aR(t.payload));
        },
        removeLine: (e, t)=>{
            var n = nR(e).lines.findIndex((e)=>e === t.payload);
            if (n !== -1) {
                e.lines.splice(n, 1);
            }
        }
    }
});
const u6_actions = u6.actions;
u6_actions.addDot;
u6_actions.removeDot;
u6_actions.addArea;
u6_actions.removeArea;
u6_actions.addLine;
u6_actions.removeLine;
const Sae = u6.reducer;
function Cae(e, t) {
    return Dae(e) || Eae(e, t) || Tae(e, t) || wae();
}
function wae() {
    throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Tae(e, t) {
    if (e) {
        if (typeof e === `string`) {
            return f6(e, t);
        }
        let n = Object.prototype.toString.call(e).slice(8, -1);
        if (n === `Object` && e.constructor) {
            n = e.constructor.name;
        }
        if (n === `Map` || n === `Set`) {
            return Array.from(e);
        }
        if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
            return f6(e, t);
        }
        return undefined;
    }
}
function f6(e, t) {
    if (t == null || t > e.length) {
        t = e.length;
    }
    for(var n = 0, r = Array(t); n < t; n++){
        r[n] = e[n];
    }
    return r;
}
function Eae(e, t) {
    let n = e == null ? null : typeof Symbol !== "undefined" && e[Symbol.iterator] || e[`@@iterator`];
    if (n != null) {
        let r;
        let i;
        let a;
        let o;
        const s = [];
        let c = true;
        let l = false;
        try {
            a = (n = n.call(e)).next;
            if (t === 0) {
                if (Object(n) !== n) {
                    return;
                }
                c = false;
            } else {
                for(; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
            }
        } catch (error) {
            l = true;
            i = error;
        } finally{
            try {
                if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
                    return;
                }
            } finally{
                if (l) {
                    throw i;
                }
            }
        }
        return s;
    }
}
function Dae(e) {
    if (Array.isArray(e)) {
        return e;
    }
}
const Oae = _.createContext(undefined);
const Kae1Component = (e)=>{
    var e_children = e.children;
    var n = Cae(_.useState(`${MM(`recharts`)}-clip`), 1)[0];
    var r = r6();
    if (r == null) {
        return null;
    }
    var i = r.x;
    var a = r.y;
    var r_width = r.width;
    var r_height = r.height;
    return <Oae.Provider value={n}><defs><clipPath id={n}><rect x={i} y={a} height={r_height} width={r_width}/></clipPath></defs>{e_children}</Oae.Provider>;
};
function Aae() {}
function p6(e) {
    if (!e || typeof e !== `object`) {
        return false;
    }
    let t = Object.getPrototypeOf(e);
    if (t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null) {
        return false;
    }
    return Object.prototype.toString.call(e) === `[object Object]`;
}
function jae(e, t, Aae) {
    return m6(e, t, undefined, undefined, undefined, undefined, Aae);
}
function m6(e, t, n, r, i, a, o) {
    let s = o(e, t, n, r, i, a);
    if (s !== undefined) {
        return s;
    }
    if (typeof e == typeof t) {
        switch(typeof e){
            case `bigint`:
            case `string`:
            case `boolean`:
            case `symbol`:
            case `undefined`:
                return e === t;
            case `number`:
                return e === t || Object.is(e, t);
            case `function`:
                return e === t;
            case `object`:
                return h6(e, t, a, o);
        }
    }
    return h6(e, t, a, o);
}
function h6(e, t, n, r) {
    if (Object.is(e, t)) {
        return true;
    }
    let i = MP(e);
    let a = MP(t);
    if (i === `[object Arguments]`) {
        i = GP;
    }
    if (a === `[object Arguments]`) {
        a = GP;
    }
    if (i !== a) {
        return false;
    }
    switch(i){
        case PP:
            return e.toString() === t.toString();
        case FP:
            return aF(e.valueOf(), t.valueOf());
        case IP:
        case zP:
        case RP:
            return Object.is(e.valueOf(), t.valueOf());
        case NP:
            return e.source === t.source && e.flags === t.flags;
        case UP:
            return e === t;
    }
    n ??= new Map;
    let o = n.get(e);
    let s = n.get(t);
    if (o != null && s != null) {
        return o === t;
    }
    n.set(e, t);
    n.set(t, e);
    try {
        switch(i){
            case BP:
                if (e.size !== t.size) {
                    return false;
                }
                for (let [i, a] of e.entries()){
                    if (!t.has(i) || !m6(a, t.get(i), i, e, t, n, r)) {
                        return false;
                    }
                }
                return true;
            case VP:
                {
                    if (e.size !== t.size) {
                        return false;
                    }
                    let i = Array.from(e.values());
                    let a = Array.from(t.values());
                    for (const s of i){
                        let c = a.findIndex((i)=>m6(s, i, undefined, e, t, n, r));
                        if (c === -1) {
                            return false;
                        }
                        a.splice(c, 1);
                    }
                    return true;
                }
            case HP:
            case JP:
            case YP:
            case XP:
            case ZP:
            case QP:
            case $P:
            case eF:
            case tF:
            case nF:
            case rF:
            case iF:
                if (gF(e) !== gF(t) || e.length !== t.length) {
                    return false;
                }
                for(let i = 0; i < e.length; i++){
                    if (!m6(e[i], t[i], i, e, t, n, r)) {
                        return false;
                    }
                }
                return true;
            case WP:
                return e.byteLength === t.byteLength && h6(new Uint8Array(e), new Uint8Array(t), n, r);
            case qP:
                if (e.byteLength !== t.byteLength || e.byteOffset !== t.byteOffset) {
                    return false;
                }
                return h6(new Uint8Array(e), new Uint8Array(t), n, r);
            case KP:
                return e.name === t.name && e.message === t.message;
            case GP:
                {
                    if (!(h6(e.constructor, t.constructor, n, r) || p6(e) && p6(t))) {
                        return false;
                    }
                    let i = [
                        ...Object.keys(e),
                        ...mF(e)
                    ];
                    let a = [
                        ...Object.keys(t),
                        ...mF(t)
                    ];
                    if (i.length !== a.length) {
                        return false;
                    }
                    for (const o of i){
                        let s = e[o];
                        if (!vM(t, o)) {
                            return false;
                        }
                        let c = t[o];
                        if (!m6(s, c, o, e, t, n, r)) {
                            return false;
                        }
                    }
                    return true;
                }
            default:
                return false;
        }
    } finally{
        n.delete(e);
        n.delete(t);
    }
}
function Mae(ticks, t) {
    return jae(ticks, t, Aae);
}
function g6(e, t) {
    if (t < 1) {
        return [];
    }
    if (t === 1) {
        return e;
    }
    const n = [];
    for(let r = 0; r < e.length; r += t){
        const i = e[r];
        if (i !== undefined) {
            n.push(i);
        }
    }
    return n;
}
function Nae(e, t, angle) {
    return xae({
        width: e.width + t.width,
        height: e.height + t.height
    }, angle);
}
function Pae(viewBox, t, n) {
    const r = n === `width`;
    const { x, y, width, height } = viewBox;
    if (t === 1) {
        return {
            start: r ? x : y,
            end: r ? x + width : y + height
        };
    }
    return {
        start: r ? x + width : y + height,
        end: r ? x : y
    };
}
function _6(e, t, n, r, i) {
    if (e * t < e * r || e * t > e * i) {
        return false;
    }
    const a = n();
    return e * (t - e * a / 2 - r) >= 0 && e * (t + e * a / 2 - i) <= 0;
}
function Fae(ticks, t) {
    return g6(ticks, t + 1);
}
function Iae(e, t, n, ticks, minTickGap) {
    let f;
    for(var a = (ticks || []).slice(), o = t.start, s = t.end, c = 0, l = 1, u = o, d = ()=>{
        const t = ticks?.[c];
        if (t === undefined) {
            return {
                v: g6(ticks, l)
            };
        }
        const a = c;
        let d;
        const f = ()=>{
            if (d === undefined) {
                d = n(t, a);
            }
            return d;
        };
        const t_coordinate = t.coordinate;
        const m = c === 0 || _6(e, t_coordinate, f, u, s);
        if (!m) {
            c = 0;
            u = o;
            l += 1;
        }
        if (m) {
            u = t_coordinate + e * (f() / 2 + minTickGap);
            c += l;
        }
    }; l <= a.length;){
        f = d();
        if (f) {
            return f.v;
        }
    }
    return [];
}
function Lae(e, t, n, ticks, minTickGap) {
    const length = (ticks || []).slice().length;
    if (length === 0) {
        return [];
    }
    const { start, end } = t;
    for(let c = 1; c <= length; c++){
        var l = (length - 1) % c;
        var u = start;
        var d = true;
        for(var f = ()=>{
            const t = ticks[m];
            if (t == null) {
                return 0;
            }
            const a = m;
            let o;
            const c = ()=>{
                if (o === undefined) {
                    o = n(t, a);
                }
                return o;
            };
            const t_coordinate = t.coordinate;
            const p = m === l || _6(e, t_coordinate, c, u, end);
            if (!p) {
                d = false;
                return 1;
            }
            if (p) {
                u = t_coordinate + e * (c() / 2 + minTickGap);
            }
        }, p, m = l; m < length && (p = f(), p === 0 || p !== 1); m += c);
        if (d) {
            const h = [];
            for(let g = l; g < length; g += c){
                const _ = ticks[g];
                if (_ != null) {
                    h.push(_);
                }
            }
            return h;
        }
    }
    return [];
}
function Vae(e, t, n, ticks, minTickGap) {
    const a = (ticks || []).slice();
    const a_length = a.length;
    const t_start = t.start;
    let t_end = t.end;
    const l = (t)=>{
        const r = a[t];
        if (r == null) {
            return 1;
        }
        let l = r;
        let u;
        const d = ()=>{
            if (u === undefined) {
                u = n(r, t);
            }
            return u;
        };
        if (t === a_length - 1) {
            const f = e * (l.coordinate + e * d() / 2 - t_end);
            a[t] = l = {
                ...l,
                tickCoord: f > 0 ? l.coordinate - f * e : l.coordinate
            };
        } else {
            a[t] = l = {
                ...l,
                tickCoord: l.coordinate
            };
        }
        if (l.tickCoord != null && _6(e, l.tickCoord, d, t_start, t_end)) {
            t_end = l.tickCoord - e * (d() / 2 + minTickGap);
            a[t] = {
                ...l,
                isShow: true
            };
        }
    };
    for(let u = a_length - 1; u >= 0; u--){
        if (l(u)) {
            continue;
        }
    }
    return a;
}
function Hae(e, t, n, ticks, minTickGap, a) {
    const o = (ticks || []).slice();
    const o_length = o.length;
    let t_start = t.start;
    let t_end = t.end;
    if (a) {
        let u = ticks[o_length - 1];
        if (u != null) {
            const d = n(u, o_length - 1);
            const f = e * (u.coordinate + e * d / 2 - t_end);
            o[o_length - 1] = u = {
                ...u,
                tickCoord: f > 0 ? u.coordinate - f * e : u.coordinate
            };
            if (u.tickCoord != null && _6(e, u.tickCoord, ()=>d, t_start, t_end)) {
                t_end = u.tickCoord - e * (d / 2 + minTickGap);
                o[o_length - 1] = {
                    ...u,
                    isShow: true
                };
            }
        }
    }
    for(let p = a ? o_length - 1 : o_length, m = (t)=>{
        const r = o[t];
        if (r == null) {
            return 1;
        }
        let a = r;
        let s;
        const u = ()=>{
            if (s === undefined) {
                s = n(r, t);
            }
            return s;
        };
        if (t === 0) {
            const d = e * (a.coordinate - e * u() / 2 - t_start);
            o[t] = a = {
                ...a,
                tickCoord: d < 0 ? a.coordinate - d * e : a.coordinate
            };
        } else {
            o[t] = a = {
                ...a,
                tickCoord: a.coordinate
            };
        }
        if (a.tickCoord != null && _6(e, a.tickCoord, u, t_start, t_end)) {
            t_start = a.tickCoord + e * (u() / 2 + minTickGap);
            o[t] = {
                ...a,
                isShow: true
            };
        }
    }, h = 0; h < p; h++){
        if (m(h)) {
            continue;
        }
    }
    return o;
}
function Uae({ tick, ticks, viewBox, minTickGap, orientation, interval, tickFormatter, unit, angle }, fontSize, letterSpacing) {
    if (!ticks || !ticks.length || !tick) {
        return [];
    }
    if (AM(interval) || vV.isSsr) {
        return Fae(ticks, AM(interval) ? interval : 0) ?? [];
    }
    let f = [];
    const p = orientation === `top` || orientation === `bottom` ? `width` : `height`;
    const m = unit && p === `width` ? Z0(unit, {
        fontSize,
        letterSpacing
    }) : {
        width: 0,
        height: 0
    };
    const h = (e, r)=>{
        var i = typeof tickFormatter === `function` ? tickFormatter(e.value, r) : e.value;
        if (p === `width`) {
            return Nae(Z0(i, {
                fontSize,
                letterSpacing
            }), m, angle);
        }
        return Z0(i, {
            fontSize,
            letterSpacing
        })[p];
    };
    const g = ticks[0];
    const _ = ticks[1];
    const v = ticks.length >= 2 && g != null && _ != null ? DM(_.coordinate - g.coordinate) : 1;
    const y = Pae(viewBox, v, p);
    if (interval === `equidistantPreserveStart`) {
        return Iae(v, y, h, ticks, minTickGap);
    }
    if (interval === `equidistantPreserveEnd`) {
        return Lae(v, y, h, ticks, minTickGap);
    }
    f = interval === `preserveStart` || interval === `preserveStartEnd` ? Hae(v, y, h, ticks, minTickGap, interval === `preserveStartEnd`) : Vae(v, y, h, ticks, minTickGap);
    return f.filter((e)=>e.isShow);
}
const Wae = (e)=>{
    var e_ticks = e.ticks;
    var e_label = e.label;
    var e_labelGapWithTick = e.labelGapWithTick;
    var i = e_labelGapWithTick === undefined ? 5 : e_labelGapWithTick;
    var e_tickSize = e.tickSize;
    var o = e_tickSize === undefined ? 0 : e_tickSize;
    var e_tickMargin = e.tickMargin;
    var c = e_tickMargin === undefined ? 0 : e_tickMargin;
    var l = 0;
    if (e_ticks) {
        Array.from(e_ticks).forEach((e)=>{
            if (e) {
                var t = e.getBoundingClientRect();
                if (t.width > l) {
                    l = t.width;
                }
            }
        });
        var u = e_label ? e_label.getBoundingClientRect().width : 0;
        var d = o + c;
        var f = l + d + u + (e_label ? i : 0);
        return Math.round(f);
    }
    return 0;
};
const Gae = (e)=>{
    var e_ticks = e.ticks;
    var e_label = e.label;
    var e_labelGapWithTick = e.labelGapWithTick;
    var i = e_labelGapWithTick === undefined ? 5 : e_labelGapWithTick;
    var e_tickSize = e.tickSize;
    var o = e_tickSize === undefined ? 0 : e_tickSize;
    var e_tickMargin = e.tickMargin;
    var c = e_tickMargin === undefined ? 0 : e_tickMargin;
    var l = 0;
    if (e_ticks) {
        Array.from(e_ticks).forEach((e)=>{
            if (e) {
                var t = e.getBoundingClientRect();
                if (t.height > l) {
                    l = t.height;
                }
            }
        });
        var u = e_label ? e_label.getBoundingClientRect().height : 0;
        var d = o + c;
        var f = l + d + u + (e_label ? i : 0);
        return Math.round(f);
    }
    return 0;
};
const b6 = MR({
    name: `renderedTicks`,
    initialState: {
        xAxis: {},
        yAxis: {}
    },
    reducers: {
        setRenderedTicks: (e, t)=>{
            var t_payload = t.payload;
            var n_axisType = t_payload.axisType;
            var n_axisId = t_payload.axisId;
            var n_ticks = t_payload.ticks;
            e[n_axisType][n_axisId] = aR(n_ticks);
        },
        removeRenderedTicks: (e, t)=>{
            var t_payload = t.payload;
            var n_axisType = t_payload.axisType;
            var n_axisId = t_payload.axisId;
            delete e[n_axisType][n_axisId];
        }
    }
});
const b6_actions = b6.actions;
const { setRenderedTicks: Kae, removeRenderedTicks: qae } = b6_actions;
const Jae = b6.reducer;
const D6 = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    viewBox: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
    },
    orientation: `bottom`,
    ticks: [],
    stroke: `#666`,
    tickLine: true,
    axisLine: true,
    tick: true,
    mirror: false,
    minTickGap: 5,
    tickSize: 6,
    tickMargin: 2,
    interval: `preserveEnd`,
    zIndex: UH.axis
};
function Aoe1Component({ x, y, width, height, orientation, mirror, axisLine, otherSvgProps }) {
    if (!axisLine) {
        return null;
    }
    let l = {
        ...otherSvgProps,
        ...uM(axisLine),
        fill: `none`
    };
    if (orientation === `top` || orientation === `bottom`) {
        const u = +(orientation === `top` && !mirror || orientation === `bottom` && mirror);
        l = {
            ...l,
            x1: x,
            y1: y + u * height,
            x2: x + width,
            y2: y + u * height
        };
    } else {
        const d = +(orientation === `left` && !mirror || orientation === `right` && mirror);
        l = {
            ...l,
            x1: x + d * width,
            y1: y,
            x2: x + d * width,
            y2: y + height
        };
    }
    return <line {...l} className={ne(`recharts-cartesian-axis-line`, wM(axisLine, `className`))}/>;
}
function ooe(e, t, n, r, i, a, o, s, c) {
    let x1;
    let x2_1;
    let y1_1;
    let y2_1;
    let p;
    let m;
    const h = s ? -1 : 1;
    const g = e.tickSize || o;
    const _ = AM(e.tickCoord) ? e.tickCoord : e.coordinate;
    switch(a){
        case `top`:
            x1 = x2_1 = e.coordinate;
            y2_1 = n + +!s * i;
            y1_1 = y2_1 - h * g;
            m = y1_1 - h * c;
            p = _;
            break;
        case `left`:
            y1_1 = y2_1 = e.coordinate;
            x2_1 = t + +!s * r;
            x1 = x2_1 - h * g;
            p = x1 - h * c;
            m = _;
            break;
        case `right`:
            y1_1 = y2_1 = e.coordinate;
            x2_1 = t + +s * r;
            x1 = x2_1 + h * g;
            p = x1 + h * c;
            m = _;
            break;
        default:
            x1 = x2_1 = e.coordinate;
            y2_1 = n + +s * i;
            y1_1 = y2_1 + h * g;
            m = y1_1 + h * c;
            p = _;
    }
    return {
        line: {
            x1,
            y1: y1_1,
            x2: x2_1,
            y2: y2_1
        },
        tick: {
            x: p,
            y: m
        }
    };
}
function soe(e, t) {
    switch(e){
        case `left`:
            if (t) {
                return `start`;
            }
            return `end`;
        case `right`:
            if (t) {
                return `end`;
            }
            return `start`;
        default:
            return `middle`;
    }
}
function coe(e, t) {
    switch(e){
        case `left`:
        case `right`:
            return `middle`;
        case `top`:
            if (t) {
                return `start`;
            }
            return `end`;
        default:
            if (t) {
                return `end`;
            }
            return `start`;
    }
}
function Loe1Component({ option, tickProps, value }) {
    let i;
    const a = ne(tickProps.className, `recharts-cartesian-axis-tick-value`);
    if (_.isValidElement(option)) {
        i = _.cloneElement(option, {
            ...tickProps,
            className: a
        });
    } else if (typeof option === `function`) {
        i = option({
            ...tickProps,
            className: a
        });
    } else {
        let o = `recharts-cartesian-axis-tick-value`;
        if (typeof option !== `boolean`) {
            o = ne(o, L4(option));
        }
        i = <Text {...tickProps} className={o}>{value}</Text>;
    }
    return i;
}
function Uoe({ ticks, axisType, axisId }) {
    const i = useBF();
    const aRef = _.useRef(null);
    _.useEffect(()=>{
        if (axisId != null && axisType != null) {
            var e = ticks.map((e)=>({
                    value: e.value,
                    coordinate: e.coordinate,
                    offset: e.offset,
                    index: e.index
                }));
            var o = aRef.current;
            if (!(o != null && o.axisId === axisId && o.axisType === axisType && Mae(o.ticks, e))) {
                aRef.current = {
                    ticks: e,
                    axisId,
                    axisType
                };
                i(Kae({
                    ticks: e,
                    axisId,
                    axisType
                }));
            }
        }
    }, [
        i,
        ticks,
        axisId,
        axisType
    ]);
    _.useEffect(()=>{
        if (axisId == null || axisType == null) {
            return zM;
        }
        return ()=>{
            i(qae({
                axisId,
                axisType
            }));
        };
    }, [
        i,
        axisId,
        axisType
    ]);
    return null;
}
const Doe1 = _.forwardRef((e, t)=>{
    var e_ticks = e.ticks;
    var r = e_ticks === undefined ? [] : e_ticks;
    var e_tick = e.tick;
    var e_tickLine = e.tickLine;
    var e_stroke = e.stroke;
    var e_tickFormatter = e.tickFormatter;
    var e_unit = e.unit;
    var e_padding = e.padding;
    var e_tickTextProps = e.tickTextProps;
    var e_orientation = e.orientation;
    var e_mirror = e.mirror;
    var p = e.x;
    var m = e.y;
    var e_width = e.width;
    var e_height = e.height;
    var e_tickSize = e.tickSize;
    var e_tickMargin = e.tickMargin;
    var e_fontSize = e.fontSize;
    var e_letterSpacing = e.letterSpacing;
    var e_getTicksConfig = e.getTicksConfig;
    var e_events = e.events;
    var e_axisType = e.axisType;
    var e_axisId = e.axisId;
    var E = Uae({
        ...e_getTicksConfig,
        ticks: r
    }, e_fontSize, e_letterSpacing);
    var D = uM(e_getTicksConfig);
    var O = dM(e_tick);
    var textAnchor = L2(D.textAnchor) ? D.textAnchor : soe(e_orientation, e_mirror);
    var A = coe(e_orientation, e_mirror);
    var j = {};
    if (typeof e_tickLine === `object`) {
        j = e_tickLine;
    }
    var M = {
        ...D,
        fill: `none`,
        ...j
    };
    var N = E.map((e)=>({
            entry: e,
            ...ooe(e, p, m, e_width, e_height, e_orientation, e_tickSize, e_mirror, e_tickMargin)
        }));
    var P = N.map((e)=>{
        var e_entry = e.entry;
        var e_line = e.line;
        return <GM className={`recharts-cartesian-axis-tick`} key={`tick-${e_entry.value}-${e_entry.coordinate}-${e_entry.tickCoord}`}>{e_tickLine && <line {...M} {...e_line} className={ne(`recharts-cartesian-axis-tick-line`, wM(e_tickLine, `className`))}/>}</GM>;
    });
    var F = N.map((e, t)=>{
        var e_entry = e.entry;
        var e_tick_1 = e.tick;
        var tickProps = {
            verticalAnchor: A,
            ...D,
            textAnchor,
            stroke: `none`,
            fill: e_stroke,
            ...e_tick_1,
            index: t,
            payload: e_entry,
            visibleTicksCount: E.length,
            tickFormatter: e_tickFormatter,
            padding: e_padding,
            ...e_tickTextProps,
            angle: e_tickTextProps?.angle ?? D.angle ?? 0,
            ...O
        };
        return <GM className={`recharts-cartesian-axis-tick-label`} key={`tick-label-${e_entry.value}-${e_entry.coordinate}-${e_entry.tickCoord}`} {...vP(e_events, e_entry, t)}>{e_tick && <Loe1Component option={e_tick} tickProps={tickProps} value={`${typeof e_tickFormatter === `function` ? e_tickFormatter(e_entry.value, t) : e_entry.value}${e_unit || ``}`}/>}</GM>;
    });
    return <g className={`recharts-cartesian-axis-ticks recharts-${e_axisType}-ticks`}><Uoe ticks={E} axisId={e_axisId} axisType={e_axisType}/>{F.length > 0 && <F1Component zIndex={UH.label}><g className={`recharts-cartesian-axis-tick-labels recharts-${e_axisType}-tick-labels`} ref={t}>{F}</g></F1Component>}{P.length > 0 && <g className={`recharts-cartesian-axis-tick-lines recharts-${e_axisType}-tick-lines`}>{P}</g>}</g>;
});
const Foe = _.forwardRef((getTicksConfig, t)=>{
    var { axisLine, width, height, className, hide, ticks, axisType, axisId, ...rest } = getTicksConfig;
    var [f, setF] = _.useState(``);
    var [h, setH] = _.useState(``);
    var vRef = _.useRef(null);
    _.useImperativeHandle(t, ()=>({
            getCalculatedWidth: ()=>Wae({
                    ticks: vRef.current,
                    label: getTicksConfig.labelRef?.current,
                    labelGapWithTick: 5,
                    tickSize: getTicksConfig.tickSize,
                    tickMargin: getTicksConfig.tickMargin
                }),
            getCalculatedHeight: ()=>Gae({
                    ticks: vRef.current,
                    label: getTicksConfig.labelRef?.current,
                    labelGapWithTick: 5,
                    tickSize: getTicksConfig.tickSize,
                    tickMargin: getTicksConfig.tickMargin
                })
        }));
    var y = _.useCallback((e)=>{
        if (e) {
            var t = e.getElementsByClassName(`recharts-cartesian-axis-tick-value`);
            vRef.current = t;
            var n = t[0];
            if (n) {
                var r = window.getComputedStyle(n);
                var i = r.fontSize;
                var a = r.letterSpacing;
                if (i !== f || a !== h) {
                    setF(i);
                    setH(a);
                }
            }
        }
    }, [
        f,
        h
    ]);
    if (hide || width != null && width <= 0 || height != null && height <= 0) {
        return null;
    }
    return <F1Component zIndex={getTicksConfig.zIndex}>{<GM className={ne(`recharts-cartesian-axis`, className)}><Aoe1Component x={getTicksConfig.x} y={getTicksConfig.y} width={width} height={height} orientation={getTicksConfig.orientation} mirror={getTicksConfig.mirror} axisLine={axisLine} otherSvgProps={uM(getTicksConfig)}/><Doe1 ref={y} axisType={axisType} events={rest} fontSize={f} getTicksConfig={getTicksConfig} height={getTicksConfig.height} letterSpacing={h} mirror={getTicksConfig.mirror} orientation={getTicksConfig.orientation} padding={getTicksConfig.padding} stroke={getTicksConfig.stroke} tick={getTicksConfig.tick} tickFormatter={getTicksConfig.tickFormatter} tickLine={getTicksConfig.tickLine} tickMargin={getTicksConfig.tickMargin} tickSize={getTicksConfig.tickSize} tickTextProps={getTicksConfig.tickTextProps} ticks={ticks} unit={getTicksConfig.unit} width={getTicksConfig.width} x={getTicksConfig.x} y={getTicksConfig.y} axisId={axisId}/><O4Component x={getTicksConfig.x} y={getTicksConfig.y} width={getTicksConfig.width} height={getTicksConfig.height} lowerWidth={getTicksConfig.width} upperWidth={getTicksConfig.width}><B41 label={getTicksConfig.label} labelRef={getTicksConfig.labelRef}/>{getTicksConfig.children}</O4Component></GM>}</F1Component>;
});
const CartesianAxis = _.forwardRef((e, t)=>{
    var n = wP(e, D6);
    return <Foe {...n} ref={t}/>;
});
CartesianAxis.displayName = `CartesianAxis`;
const k6 = MR({
    name: `errorBars`,
    initialState: {},
    reducers: {
        addErrorBar: (e, t)=>{
            var t_payload = t.payload;
            var n_itemId = t_payload.itemId;
            var n_errorBar = t_payload.errorBar;
            if (!e[n_itemId]) {
                e[n_itemId] = [];
            }
            e[n_itemId].push(n_errorBar);
        },
        replaceErrorBar: (e, t)=>{
            var t_payload = t.payload;
            var n_itemId = t_payload.itemId;
            var n_prev = t_payload.prev;
            var n_next = t_payload.next;
            if (e[n_itemId]) {
                e[n_itemId] = e[n_itemId].map((e)=>{
                    if (e.dataKey === n_prev.dataKey && e.direction === n_prev.direction) {
                        return n_next;
                    }
                    return e;
                });
            }
        },
        removeErrorBar: (e, t)=>{
            var t_payload = t.payload;
            var n_itemId = t_payload.itemId;
            var n_errorBar = t_payload.errorBar;
            if (e[n_itemId]) {
                e[n_itemId] = e[n_itemId].filter((e)=>e.dataKey !== n_errorBar.dataKey || e.direction !== n_errorBar.direction);
            }
        }
    }
});
const k6_actions = k6.actions;
k6_actions.addErrorBar;
k6_actions.replaceErrorBar;
k6_actions.removeErrorBar;
const poe = k6.reducer;
const _oeContext = _.createContext({
    data: [],
    xAxisId: `xAxis-0`,
    yAxisId: `yAxis-0`,
    dataPointFormatter: ()=>({
            x: 0,
            y: 0,
            value: 0
        }),
    errorBarOffset: 0
});
function Voe({ children, ...rest }) {
    return <_oeContext.Provider value={rest}>{children}</_oeContext.Provider>;
}
function j6(xAxisId, yAxisId) {
    const n = useWF((t)=>cX(t, xAxisId));
    const r = useWF((e)=>dX(e, yAxisId));
    const needClipX = n?.allowDataOverflow ?? oX.allowDataOverflow;
    const needClipY = r?.allowDataOverflow ?? lX.allowDataOverflow;
    return {
        needClip: needClipX || needClipY,
        needClipX,
        needClipY
    };
}
function Yoe({ xAxisId, yAxisId, clipPathId }) {
    const i = r6();
    const a = j6(xAxisId, yAxisId);
    const { needClipX, needClipY, needClip } = a;
    const l = useWF((e)=>FZ(e, xAxisId, false));
    const u = useWF((e)=>IZ(e, yAxisId, false));
    if (!needClip || !i) {
        return null;
    }
    const { x, y: y_1, width, height } = i;
    const h = needClipX && l ? Math.min(l[0], l[1]) : x - width / 2;
    const g = needClipY && u ? Math.min(u[0], u[1]) : y_1 - height / 2;
    const v = needClipX && l ? Math.abs(l[1] - l[0]) : width * 2;
    const y = needClipY && u ? Math.abs(u[1] - u[0]) : height * 2;
    return <clipPath id={`clipPath-${clipPathId}`}><rect x={h} y={g} width={v} height={y}/></clipPath>;
}
function M6(e, t) {
    return e.graphicalItems.cartesianItems.find((e)=>e.id === t)?.xAxisId ?? 0;
}
function N6(e, t) {
    return e.graphicalItems.cartesianItems.find((e)=>e.id === t)?.yAxisId ?? 0;
}
const boe = `Invariant failed`;
function xoe(e, t) {
    if (!e) {
        throw Error(boe);
    }
}
const P6 = IHComponent;
function F6Component({ option, ...rest }) {
    return <E3Component option={option} DefaultShape={P6} shapeProps={rest} activeClassName={`recharts-active-bar`} inActiveClassName={`recharts-inactive-bar`}/>;
}
const Toe = function(minPointSize, t = 0) {
    return (n, r)=>{
        if (AM(minPointSize)) {
            return minPointSize;
        }
        var i = AM(n) || IM(n);
        if (i) {
            return minPointSize(n, r);
        }
        if (!i) {
            xoe(false, `minPointSize callback function received a value with type of ${typeof n}. Currently only numbers or null/undefined are supported.`);
        }
        return t;
    };
};
const Eoe = (e, t, n)=>n;
const I6 = $([
    yX,
    (e, t)=>t
], (e, t)=>e.filter((e)=>e.type === `bar`).find((e)=>e.id === t));
const Doe = $([
    I6
], (e)=>e?.maxBarSize);
const Ooe = (e, t, n, r)=>r;
const koe = $([
    tV,
    yX,
    M6,
    N6,
    Eoe
], (e, t, n, r, i)=>t.filter((t)=>{
        if (e === `horizontal`) {
            return t.xAxisId === n;
        }
        return t.yAxisId === r;
    }).filter((e)=>e.isPanorama === i).filter((e)=>e.hide === false).filter((e)=>e.type === `bar`));
const Aoe = (e, t, n)=>{
    var r = tV(e);
    var i = M6(e, t);
    var a = N6(e, t);
    if (i != null && a != null) {
        if (r === `horizontal`) {
            return GX(e, `yAxis`, a, n);
        }
        return GX(e, `xAxis`, i, n);
    }
};
const joe = $([
    koe,
    qie,
    (e, t)=>{
        var n = tV(e);
        var r = M6(e, t);
        var i = N6(e, t);
        if (r != null && i != null) {
            if (n === `horizontal`) {
                return iQ(e, `xAxis`, r);
            }
            return iQ(e, `yAxis`, i);
        }
    }
], lae);
const Moe = (e, t, n)=>{
    var r = I6(e, t);
    if (r == null) {
        return 0;
    }
    var i = M6(e, t);
    var a = N6(e, t);
    if (i == null || a == null) {
        return 0;
    }
    var o = tV(e);
    var s = FH(e);
    var r_maxBarSize = r.maxBarSize;
    var l = IM(r_maxBarSize) ? s : r_maxBarSize;
    var u;
    var d;
    if (o === `horizontal`) {
        u = lQ(e, `xAxis`, i, n);
        d = cQ(e, `xAxis`, i, n);
    } else {
        u = lQ(e, `yAxis`, a, n);
        d = cQ(e, `yAxis`, a, n);
    }
    return Yz(u, d, true) ?? l ?? 0;
};
const L6 = (e, t, n)=>{
    var r = tV(e);
    var i = M6(e, t);
    var a = N6(e, t);
    if (i != null && a != null) {
        var o;
        var s;
        if (r === `horizontal`) {
            o = lQ(e, `xAxis`, i, n);
            s = cQ(e, `xAxis`, i, n);
        } else {
            o = lQ(e, `yAxis`, a, n);
            s = cQ(e, `yAxis`, a, n);
        }
        return Yz(o, s);
    }
};
const Noe = $([
    _B,
    yB,
    (e, t, n)=>{
        var r = M6(e, t);
        if (r != null) {
            return lQ(e, `xAxis`, r, n);
        }
    },
    (e, t, n)=>{
        var r = N6(e, t);
        if (r != null) {
            return lQ(e, `yAxis`, r, n);
        }
    },
    (e, t, n)=>{
        var r = M6(e, t);
        if (r != null) {
            return cQ(e, `xAxis`, r, n);
        }
    },
    (e, t, n)=>{
        var r = N6(e, t);
        if (r != null) {
            return cQ(e, `yAxis`, r, n);
        }
    },
    $([
        $([
            joe,
            FH,
            Kie,
            IH,
            Moe,
            L6,
            Doe
        ], mae),
        I6
    ], gae),
    tV,
    Nie,
    L6,
    $([
        Aoe,
        I6
    ], hae),
    I6,
    Ooe
], (offset, parentViewBox, xAxis, yAxis, xAxisTicks, yAxisTicks, pos, s, c, bandSize, stackedData, barSettings, cells)=>{
    var c_chartData = c.chartData;
    var c_dataStartIndex = c.dataStartIndex;
    var c_dataEndIndex = c.dataEndIndex;
    if (!(barSettings == null || pos == null || parentViewBox == null || s !== `horizontal` && s !== `vertical` || xAxis == null || yAxis == null || xAxisTicks == null || yAxisTicks == null || bandSize == null)) {
        var g = barSettings.data;
        var displayedData = g != null && g.length > 0 ? g : c_chartData?.slice(c_dataStartIndex, c_dataEndIndex + 1);
        if (displayedData != null) {
            return fse({
                layout: s,
                barSettings,
                pos,
                parentViewBox,
                bandSize,
                xAxis,
                yAxis,
                xAxisTicks,
                yAxisTicks,
                stackedData,
                displayedData,
                offset,
                cells,
                dataStartIndex: c_dataStartIndex
            });
        }
    }
});
const Z6Context = _.createContext(undefined);
const Loe = (stackId)=>{
    var t = _.useContext(Z6Context);
    if (t != null) {
        return t.stackId;
    }
    if (stackId != null) {
        return Vz(stackId);
    }
};
const Roe = (e, t)=>`recharts-bar-stack-clip-path-${e}-${t}`;
const zoe = (index)=>{
    var t = _.useContext(Z6Context);
    if (t != null) {
        var n = t.stackId;
        return `url(#${Roe(n, index)})`;
    }
};
const B6Component = ({ index, ...rest })=>{
    var clipPath = zoe(index);
    return <GM className={`recharts-bar-stack-layer`} clipPath={clipPath} {...rest}/>;
};
const Qoe = (e)=>{
    var e_dataKey = e.dataKey;
    var e_name = e.name;
    var e_fill = e.fill;
    var e_legendType = e.legendType;
    return [
        {
            inactive: e.hide,
            dataKey: e_dataKey,
            type: e_legendType,
            color: e_fill,
            value: Zz(e_name, e_dataKey),
            payload: e
        }
    ];
};
const $oe = _.memo((e)=>{
    var e_dataKey = e.dataKey;
    var e_stroke = e.stroke;
    var e_strokeWidth = e.strokeWidth;
    var e_fill = e.fill;
    var e_name = e.name;
    var e_hide = e.hide;
    var e_unit = e.unit;
    var e_formatter = e.formatter;
    var e_tooltipType = e.tooltipType;
    var graphicalItemId = e.id;
    var d = {
        dataDefinedOnItem: undefined,
        getPosition: zM,
        settings: {
            stroke: e_stroke,
            strokeWidth: e_strokeWidth,
            fill: e_fill,
            dataKey: e_dataKey,
            nameKey: undefined,
            name: Zz(e_name, e_dataKey),
            hide: e_hide,
            type: e_tooltipType,
            color: e_fill,
            unit: e_unit,
            formatter: e_formatter,
            graphicalItemId
        }
    };
    return <I31 tooltipEntrySettings={d}/>;
});
function Ese1Component(e) {
    const t = useWF(M$);
    const { data, dataKey, background, allOtherBarProps } = e;
    const { onMouseEnter, onMouseLeave, onClick, ...rest } = allOtherBarProps;
    const u = t3(onMouseEnter, dataKey, allOtherBarProps.id);
    const d = n3(onMouseLeave);
    const f = r3(onClick, dataKey, allOtherBarProps.id);
    if (!background || data == null) {
        return null;
    }
    const p = dM(background);
    return <F1Component zIndex={_ae(background, UH.barBackground)}>{data.map((e, n)=>{
        var { value: _value, background: background_1, tooltipPosition: _tooltipPosition, ...rest_1 } = e;
        if (!background_1) {
            return null;
        }
        var s = u(e, e.originalDataIndex);
        var c = d(e, e.originalDataIndex);
        var m = f(e, e.originalDataIndex);
        var h = {
            option: background,
            isActive: String(e.originalDataIndex) === t,
            ...rest_1,
            fill: `#eee`,
            ...background_1,
            ...p,
            ...vP(rest, e, n),
            onMouseEnter: s,
            onMouseLeave: c,
            onClick: m,
            dataKey,
            index: n,
            className: `recharts-bar-background-rectangle`
        };
        return <F6Component key={`background-bar-${n}`} {...h}/>;
    })}</F1Component>;
}
function Tse1Component(e) {
    const { showLabels, children } = e;
    const r = e.rects?.map((e)=>{
        var t = {
            x: e.x,
            y: e.y,
            width: e.width,
            lowerWidth: e.width,
            upperWidth: e.width,
            height: e.height
        };
        return {
            ...t,
            value: e.value,
            payload: e.payload,
            parentViewBox: e.parentViewBox,
            viewBox: t,
            fill: e.fill
        };
    });
    return <D4Context_Provider value={showLabels ? r : undefined}>{children}</D4Context_Provider>;
}
function Nse(e) {
    const { shape, activeBar, baseProps, entry, index, dataKey } = e;
    const s = useWF(M$);
    const c = useWF(P$);
    const l = activeBar && String(entry.originalDataIndex) === s && (c == null || dataKey === c);
    const u = s != null && (String(entry.originalDataIndex) !== s || c != null && dataKey !== c);
    const [f, setF] = _.useState(false);
    const [h, setH] = _.useState(false);
    _.useEffect(()=>{
        var e;
        if (l) {
            setF(true);
            e = requestAnimationFrame(()=>{
                setH(true);
            });
        } else {
            setH(false);
            if (u) {
                setF(false);
            }
        }
        return ()=>{
            cancelAnimationFrame(e);
        };
    }, [
        l,
        u
    ]);
    const onTransitionEnd = _.useCallback(()=>{
        if (!l) {
            setF(false);
        }
    }, [
        l
    ]);
    const isActive = l && h;
    const b = l || f;
    const option = l ? activeBar === true ? shape : activeBar : shape;
    const S = <F6Component {...baseProps} name={String(baseProps.name)} {...entry} isActive={isActive} option={option} index={index} dataKey={dataKey} animationElapsedTime={e.animationElapsedTime} isAnimating={e.isAnimating} isEntrance={e.isEntrance} onTransitionEnd={onTransitionEnd}/>;
    if (b) {
        return <F1Component zIndex={UH.activeBar}><B6Component index={entry.originalDataIndex}>{S}</B6Component></F1Component>;
    }
    return S;
}
function Rse1Component(e) {
    const { shape, baseProps, entry, index, dataKey } = e;
    return <F6Component {...baseProps} name={String(baseProps.name)} {...entry} isActive={false} option={shape} index={index} dataKey={dataKey} animationElapsedTime={e.animationElapsedTime} isAnimating={e.isAnimating} isEntrance={e.isEntrance}/>;
}
function Ise1Component({ data, props, animationElapsedTime, isAnimating, isEntrance }) {
    const o = uM(props) ?? {};
    const { id, ...rest } = o;
    const { shape, dataKey, activeBar } = props;
    const { onMouseEnter, onClick, onMouseLeave, ...rest_1 } = props;
    const g = t3(onMouseEnter, dataKey, id);
    const v = n3(onMouseLeave);
    const y = r3(onClick, dataKey, id);
    if (data) {
        return <>{data.map((e, t)=><B6Component index={e.originalDataIndex} key={`rectangle-${e?.x}-${e?.y}-${e?.value}-${t}`} className={`recharts-bar-rectangle`} {...vP(rest_1, e, t)} onMouseEnter={g(e, e.originalDataIndex)} onMouseLeave={v(e, e.originalDataIndex)} onClick={y(e, e.originalDataIndex)}>{activeBar ? <Nse shape={shape} activeBar={activeBar} baseProps={rest} entry={e} index={t} dataKey={dataKey} animationElapsedTime={animationElapsedTime} isAnimating={isAnimating} isEntrance={isEntrance}/> : <Rse1Component shape={shape} baseProps={rest} entry={e} index={t} dataKey={dataKey} animationElapsedTime={animationElapsedTime} isAnimating={isAnimating} isEntrance={isEntrance}/>}</B6Component>)}</>;
    }
    return null;
}
const ase = (e, t, n)=>{
    if (e == null) {
        return [];
    }
    if (t === 1) {
        return e.flatMap((e)=>{
            if (e.status === `removed`) {
                return [];
            }
            return [
                e.next
            ];
        });
    }
    return e.flatMap((e)=>{
        if (e.status === `removed`) {
            if (n === `horizontal`) {
                return [
                    {
                        ...e.prev,
                        height: FM(e.prev.height, 0, t),
                        y: FM(e.prev.y, e.prev.y + e.prev.height, t)
                    }
                ];
            }
            return [
                {
                    ...e.prev,
                    width: FM(e.prev.width, 0, t)
                }
            ];
        }
        if (e.status === `matched`) {
            return [
                {
                    ...e.next,
                    x: FM(e.prev.x, e.next.x, t),
                    y: FM(e.prev.y, e.next.y, t),
                    width: FM(e.prev.width, e.next.width, t),
                    height: FM(e.prev.height, e.next.height, t)
                }
            ];
        }
        var e_next = e.next;
        if (n === `horizontal`) {
            return [
                {
                    ...e_next,
                    height: FM(0, e_next.height, t),
                    y: FM(e_next.stackedBarStart, e_next.y, t)
                }
            ];
        }
        return [
            {
                ...e_next,
                width: FM(0, e_next.width, t),
                x: FM(e_next.stackedBarStart, e_next.x, t)
            }
        ];
    });
};
function Ose({ props, previousRectanglesRef }) {
    const { data, isAnimationActive, animationBegin, animationDuration, animationEasing, animationInterpolateFn, layout } = props;
    const u = useD3(props.onAnimationStart, props.onAnimationEnd);
    const { isAnimating, handleAnimationStart, handleAnimationEnd } = u;
    return <Tse1Component showLabels={!isAnimating} rects={data}><O3Component animationInput={data} animationIdPrefix={`recharts-bar-`} items={data} previousItemsRef={previousRectanglesRef} isAnimationActive={isAnimationActive} animationBegin={animationBegin} animationDuration={animationDuration} animationEasing={animationEasing} onAnimationStart={handleAnimationStart} onAnimationEnd={handleAnimationEnd} animationInterpolateFn={animationInterpolateFn} animationMatchBy={props.animationMatchBy} layout={layout}>{(data_1, animationElapsedTime, isEntrance)=><GM><Ise1Component props={props} data={data_1} animationElapsedTime={animationElapsedTime} isAnimating={isAnimating || animationElapsedTime < 1} isEntrance={isEntrance}/></GM>}</O3Component><N4Component label={props.label}/>{props.children}</Tse1Component>;
}
function Sse(props) {
    const tRef = _.useRef(null);
    return <Ose previousRectanglesRef={tRef} props={props}/>;
}
var minPointSize_1 = 0;
const cse = (e, t)=>{
    var n = Array.isArray(e.value) ? e.value[1] : e.value;
    return {
        x: e.x,
        y: e.y,
        value: n,
        errorVal: Fz(e, t)
    };
};
class Lse1 extends _.PureComponent {
    render() {
        const props = this.props;
        const { hide, data, dataKey, className, xAxisId, yAxisId, needClip, background, id } = props;
        if (hide || data == null) {
            return null;
        }
        const u = ne(`recharts-bar`, className);
        const clipPathId = id;
        return <GM className={u} id={id}>{needClip && <defs><Yoe clipPathId={clipPathId} xAxisId={xAxisId} yAxisId={yAxisId}/></defs>}<GM className={`recharts-bar-rectangles`} clipPath={needClip ? `url(#clipPath-${clipPathId})` : undefined}><Ese1Component data={data} dataKey={dataKey} background={background} allOtherBarProps={this.props}/><Sse {...this.props}/></GM></GM>;
    }
}
const use = {
    activeBar: false,
    animationBegin: 0,
    animationDuration: 400,
    animationEasing: `ease`,
    animationInterpolateFn: ase,
    animationMatchBy,
    background: false,
    hide: false,
    isAnimationActive: `auto`,
    label: false,
    legendType: `rect`,
    minPointSize: minPointSize_1,
    shape: P6,
    xAxisId: 0,
    yAxisId: 0,
    zIndex: UH.bar
};
function Dse(e) {
    const { xAxisId, yAxisId, hide, legendType, minPointSize, activeBar, animationBegin, animationDuration, animationEasing, isAnimationActive } = e;
    const needClip = j6(xAxisId, yAxisId).needClip;
    const f = nV();
    const p = useXB();
    const m = W4(e.children, Cell);
    const h = useWF((t)=>Noe(t, e.id, p, m));
    if (f !== `vertical` && f !== `horizontal`) {
        return null;
    }
    let errorBarOffset;
    const v = h?.[0];
    errorBarOffset = v == null || v.height == null || v.width == null ? 0 : f === `vertical` ? v.height / 2 : v.width / 2;
    return <Voe xAxisId={xAxisId} yAxisId={yAxisId} data={h} dataPointFormatter={cse} errorBarOffset={errorBarOffset}>{<Lse1 {...e} layout={f} needClip={needClip} data={h} xAxisId={xAxisId} yAxisId={yAxisId} hide={hide} legendType={legendType} minPointSize={minPointSize} activeBar={activeBar} animationBegin={animationBegin} animationDuration={animationDuration} animationEasing={animationEasing} isAnimationActive={isAnimationActive}/>}</Voe>;
}
function fse(e) {
    const { layout, barSettings } = e;
    const { dataKey, minPointSize, hasCustomShape } = barSettings;
    const { pos, bandSize, xAxis, yAxis, xAxisTicks, yAxisTicks, stackedData, displayedData, offset, cells, parentViewBox, dataStartIndex } = e;
    const numericAxis = layout === `horizontal` ? yAxis : xAxis;
    const y = stackedData ? numericAxis.scale.domain() : null;
    const b = Uz({
        numericAxis
    });
    const stackedBarStart = numericAxis.scale.map(b);
    return displayedData.map((e, n)=>{
        var p;
        var v;
        var S;
        var C;
        var w;
        var background;
        if (stackedData) {
            var E = stackedData[n + dataStartIndex];
            if (E == null) {
                return null;
            }
            p = Rz(E, y);
        } else {
            p = Fz(e, dataKey);
            if (!Array.isArray(p)) {
                p = [
                    b,
                    p
                ];
            }
        }
        var D = Toe(minPointSize, minPointSize_1)(p[1], n);
        if (layout === `horizontal`) {
            var O = yAxis.scale.map(p[0]);
            var k = yAxis.scale.map(p[1]);
            if (O == null || k == null) {
                return null;
            }
            v = Hz({
                axis: xAxis,
                ticks: xAxisTicks,
                bandSize,
                offset: pos.offset,
                entry: e,
                index: n
            });
            S = k ?? O ?? undefined;
            C = pos.size;
            var A = O - k;
            w = OM(A) ? 0 : A;
            background = {
                x: v,
                y: offset.top,
                width: C,
                height: offset.height
            };
            if (Math.abs(D) > 0 && Math.abs(w) < Math.abs(D)) {
                var j = DM(w || D) * (Math.abs(D) - Math.abs(w));
                S -= j;
                w += j;
            }
        } else {
            var M = xAxis.scale.map(p[0]);
            var N = xAxis.scale.map(p[1]);
            if (M == null || N == null) {
                return null;
            }
            v = M;
            S = Hz({
                axis: yAxis,
                ticks: yAxisTicks,
                bandSize,
                offset: pos.offset,
                entry: e,
                index: n
            });
            C = N - M;
            w = pos.size;
            background = {
                x: offset.left,
                y: S,
                width: offset.width,
                height: w
            };
            if (Math.abs(D) > 0 && Math.abs(C) < Math.abs(D)) {
                var P = DM(C || D) * (Math.abs(D) - Math.abs(C));
                C += P;
            }
        }
        if (v == null || S == null || C == null || w == null || !hasCustomShape && (C === 0 || w === 0)) {
            return null;
        }
        return {
            ...e,
            stackedBarStart,
            x: v,
            y: S,
            width: C,
            height: w,
            value: stackedData ? p : p[1],
            payload: e,
            background,
            tooltipPosition: {
                x: v + C / 2,
                y: S + w / 2
            },
            parentViewBox,
            originalDataIndex: n,
            ...cells && cells[n] && cells[n].props
        };
    }).filter(Boolean);
}
function pse(e) {
    const t = wP(e, use);
    const n = Loe(t.stackId);
    const isPanorama = useXB();
    return <R3Component id={t.id} type={`bar`}>{(e)=><><A31 legendPayload={Qoe(t)}/><$oe dataKey={t.dataKey} stroke={t.stroke} strokeWidth={t.strokeWidth} fill={t.fill} name={t.name} hide={t.hide} unit={t.unit} formatter={t.formatter} tooltipType={t.tooltipType} id={e}/><G3 type={`bar`} id={e} data={undefined} xAxisId={t.xAxisId} yAxisId={t.yAxisId} zAxisId={0} dataKey={t.dataKey} stackId={n} hide={t.hide} barSize={t.barSize} minPointSize={t.minPointSize} maxBarSize={t.maxBarSize} isPanorama={isPanorama} hasCustomShape={t.shape != null && t.shape !== P6}/><F1Component zIndex={t.zIndex}><Dse {...t} id={e}/></F1Component></>}</R3Component>;
}
const Bar = _.memo(pse, uV);
Bar.displayName = `Bar`;
function X6(e, t) {
    if (e === t) {
        return true;
    }
    if (Array.isArray(e) && e.length === 2 && Array.isArray(t) && t.length === 2) {
        return e[0] === t[0] && e[1] === t[1];
    }
    return false;
}
function Z6(e, t) {
    if (e === t) {
        return true;
    }
    const { domain, range, ...rest } = e;
    const { domain: domain_1, range: range_1, ...rest_1 } = t;
    if (!X6(domain, domain_1) || !X6(range, range_1)) {
        return false;
    }
    return uV(rest, rest_1);
}
function Wse1Component(e) {
    const t = useBF();
    const nRef = _.useRef(null);
    const r = rV();
    const { type, ...rest } = e;
    const o = qH(r, `xAxis`, type);
    const s = _.useMemo(()=>{
        if (o != null) {
            return {
                ...rest,
                type: o
            };
        }
    }, [
        rest,
        o
    ]);
    _.useLayoutEffect(()=>{
        if (s != null) {
            if (nRef.current === null) {
                t(addXAxis(s));
            } else if (nRef.current !== s) {
                t(replaceXAxis({
                    prev: nRef.current,
                    next: s
                }));
            }
            nRef.current = s;
        }
    }, [
        s,
        t
    ]);
    _.useLayoutEffect(()=>()=>{
            nRef.current &&= (t(removeXAxis(nRef.current)), null);
        }, [
        t
    ]);
    return null;
}
const Tse = (e)=>{
    var e_xAxisId = e.xAxisId;
    var e_className = e.className;
    var e_height = e.height;
    var e_label = e.label;
    var aRef = _.useRef(null);
    var oRef = _.useRef(null);
    var s = useWF(yB);
    var c = useXB();
    var l = useBF();
    var u = `xAxis`;
    var d = useWF((e)=>sQ(e, u, e_xAxisId, c));
    var f = useWF((e)=>XZ(e, e_xAxisId));
    var p = useWF((e)=>tQ(e, e_xAxisId));
    var m = useWF((e)=>sX(e, e_xAxisId));
    _.useLayoutEffect(()=>{
        if (!(e_height !== `auto` || !f || d4(e_label) || _.isValidElement(e_label) || m == null)) {
            var e = aRef.current;
            if (e) {
                var n = e.getCalculatedHeight();
                if (Math.round(f.height) !== Math.round(n)) {
                    l(tae({
                        id: e_xAxisId,
                        height: n
                    }));
                }
            }
        }
    }, [
        d,
        f,
        l,
        e_label,
        e_xAxisId,
        e_height,
        m
    ]);
    if (f == null || p == null || m == null) {
        return null;
    }
    var { dangerouslySetInnerHTML: _dangerouslySetInnerHTML, ticks: _ticks, scale: _scale, ...rest } = e;
    var { id, scale: _scale_1, ...rest_1 } = m;
    return <CartesianAxis {...rest} {...rest_1} ref={aRef} labelRef={oRef} x={p.x} y={p.y} width={f.width} height={f.height} className={ne(`recharts-${u} ${u}`, e_className)} viewBox={s} ticks={d} axisType={u} axisId={e_xAxisId}/>;
};
const Ese = {
    allowDataOverflow: oX.allowDataOverflow,
    allowDecimals: oX.allowDecimals,
    allowDuplicatedCategory: oX.allowDuplicatedCategory,
    angle: oX.angle,
    axisLine: D6.axisLine,
    height: oX.height,
    hide: false,
    includeHidden: oX.includeHidden,
    interval: oX.interval,
    label: false,
    minTickGap: oX.minTickGap,
    mirror: oX.mirror,
    orientation: oX.orientation,
    padding: oX.padding,
    reversed: oX.reversed,
    scale: oX.scale,
    tick: oX.tick,
    tickCount: oX.tickCount,
    tickLine: D6.tickLine,
    tickSize: D6.tickSize,
    type: oX.type,
    niceTicks: oX.niceTicks,
    xAxisId: 0
};
const XAxis = _.memo((e)=>{
    var t = wP(e, Ese);
    return <><Wse1Component allowDataOverflow={t.allowDataOverflow} allowDecimals={t.allowDecimals} allowDuplicatedCategory={t.allowDuplicatedCategory} angle={t.angle} dataKey={t.dataKey} domain={t.domain} height={t.height} hide={t.hide} id={t.xAxisId} includeHidden={t.includeHidden} interval={t.interval} minTickGap={t.minTickGap} mirror={t.mirror} name={t.name} orientation={t.orientation} padding={t.padding} reversed={t.reversed} scale={t.scale} tick={t.tick} tickCount={t.tickCount} tickFormatter={t.tickFormatter} ticks={t.ticks} type={t.type} unit={t.unit} niceTicks={t.niceTicks}/><Tse {...t}/></>;
}, Z6);
XAxis.displayName = `XAxis`;
function Pse(e) {
    const t = useBF();
    const nRef = _.useRef(null);
    const r = rV();
    const { type, ...rest } = e;
    const o = qH(r, `yAxis`, type);
    const s = _.useMemo(()=>{
        if (o != null) {
            return {
                ...rest,
                type: o
            };
        }
    }, [
        o,
        rest
    ]);
    _.useLayoutEffect(()=>{
        if (s != null) {
            if (nRef.current === null) {
                t(addYAxis(s));
            } else if (nRef.current !== s) {
                t(Qie({
                    prev: nRef.current,
                    next: s
                }));
            }
            nRef.current = s;
        }
    }, [
        s,
        t
    ]);
    _.useLayoutEffect(()=>()=>{
            nRef.current &&= (t(removeYAxis(nRef.current)), null);
        }, [
        t
    ]);
    return null;
}
function Fse(e) {
    const { yAxisId, className, width, label } = e;
    const aRef = _.useRef(null);
    const oRef = _.useRef(null);
    const s = useWF(yB);
    const c = useXB();
    const l = useBF();
    const u = `yAxis`;
    const d = useWF((e)=>rQ(e, yAxisId));
    const f = useWF((e)=>nQ(e, yAxisId));
    const p = useWF((e)=>sQ(e, u, yAxisId, c));
    const m = useWF((e)=>uX(e, yAxisId));
    _.useLayoutEffect(()=>{
        if (!(width !== `auto` || !d || d4(label) || _.isValidElement(label) || m == null)) {
            var e = aRef.current;
            if (e) {
                var n = e.getCalculatedWidth();
                if (Math.round(d.width) !== Math.round(n)) {
                    l(eae({
                        id: yAxisId,
                        width: n
                    }));
                }
            }
        }
    }, [
        p,
        d,
        l,
        label,
        yAxisId,
        width,
        m
    ]);
    if (d == null || f == null || m == null) {
        return null;
    }
    const { dangerouslySetInnerHTML: _dangerouslySetInnerHTML, ticks: _ticks, scale: _scale, ...rest } = e;
    const { id, scale: _scale_1, ...rest_1 } = m;
    return <CartesianAxis {...rest} {...rest_1} ref={aRef} labelRef={oRef} x={f.x} y={f.y} tickTextProps={width === `auto` ? {
        width: undefined
    } : {
        width
    }} width={d.width} height={d.height} className={ne(`recharts-${u} ${u}`, className)} viewBox={s} ticks={p} axisType={u} axisId={yAxisId}/>;
}
const Ise = {
    allowDataOverflow: lX.allowDataOverflow,
    allowDecimals: lX.allowDecimals,
    allowDuplicatedCategory: lX.allowDuplicatedCategory,
    angle: lX.angle,
    axisLine: D6.axisLine,
    hide: false,
    includeHidden: lX.includeHidden,
    interval: lX.interval,
    label: false,
    minTickGap: lX.minTickGap,
    mirror: lX.mirror,
    orientation: lX.orientation,
    padding: lX.padding,
    reversed: lX.reversed,
    scale: lX.scale,
    tick: lX.tick,
    tickCount: lX.tickCount,
    tickLine: D6.tickLine,
    tickSize: D6.tickSize,
    type: lX.type,
    niceTicks: lX.niceTicks,
    width: lX.width,
    yAxisId: 0
};
const YAxis = _.memo((e)=>{
    var t = wP(e, Ise);
    return <><Pse interval={t.interval} id={t.yAxisId} scale={t.scale} type={t.type} domain={t.domain} allowDataOverflow={t.allowDataOverflow} dataKey={t.dataKey} allowDuplicatedCategory={t.allowDuplicatedCategory} allowDecimals={t.allowDecimals} tickCount={t.tickCount} padding={t.padding} includeHidden={t.includeHidden} reversed={t.reversed} ticks={t.ticks} width={t.width} orientation={t.orientation} mirror={t.mirror} hide={t.hide} unit={t.unit} name={t.name} angle={t.angle} minTickGap={t.minTickGap} tick={t.tick} tickFormatter={t.tickFormatter} niceTicks={t.niceTicks}/><Fse {...t}/></>;
}, Z6);
YAxis.displayName = `YAxis`;
const c8 = $([
    (e, t)=>t,
    tV,
    oU,
    hU,
    T$,
    D$,
    a1,
    _B
], _1);
function Lse(e) {
    return `getBBox` in e.currentTarget && typeof e.currentTarget.getBBox === `function`;
}
function l8(e) {
    const t = e.currentTarget.getBoundingClientRect();
    let n;
    let r;
    if (Lse(e)) {
        const i = e.currentTarget.getBBox();
        n = i.width > 0 ? t.width / i.width : 1;
        r = i.height > 0 ? t.height / i.height : 1;
    } else {
        const a = e.currentTarget;
        n = a.offsetWidth > 0 ? t.width / a.offsetWidth : 1;
        r = a.offsetHeight > 0 ? t.height / a.offsetHeight : 1;
    }
    const o = (clientX, clientY)=>({
            relativeX: Math.round((clientX - t.left) / n),
            relativeY: Math.round((clientY - t.top) / r)
        });
    if (`touches` in e) {
        return Array.from(e.touches).map((e)=>o(e.clientX, e.clientY));
    }
    return o(e.clientX, e.clientY);
}
const u8 = uR(`mouseClick`);
const d8 = vz();
d8.startListening({
    actionCreator: u8,
    effect: (e, t)=>{
        var e_payload = e.payload;
        var r = c8(t.getState(), l8(e_payload));
        if (r?.activeIndex != null) {
            t.dispatch(setMouseClickAxisIndex({
                activeIndex: r.activeIndex,
                activeDataKey: undefined,
                activeCoordinate: r.activeCoordinate
            }));
        }
    }
});
const f8 = uR(`mouseMove`);
const p8 = vz();
let m8 = null;
let h8 = null;
let g8 = null;
p8.startListening({
    actionCreator: f8,
    effect: (e, t)=>{
        var e_payload = e.payload;
        var eventSettings = t.getState().eventSettings;
        var r_throttleDelay = eventSettings.throttleDelay;
        var r_throttledEvents = eventSettings.throttledEvents;
        var o = r_throttledEvents === `all` || r_throttledEvents?.includes(`mousemove`);
        if (m8 !== null) {
            cancelAnimationFrame(m8);
            m8 = null;
        }
        if (!(h8 === null || typeof r_throttleDelay === `number` && o)) {
            clearTimeout(h8);
            h8 = null;
        }
        g8 = l8(e_payload);
        var s = ()=>{
            var e = t.getState();
            var n = mQ(e, e.tooltip.settings.shared);
            if (!g8) {
                m8 = null;
                h8 = null;
            } else {
                if (n === `axis`) {
                    var r = c8(e, g8);
                    if (r?.activeIndex == null) {
                        t.dispatch(mouseLeaveChart());
                    } else {
                        t.dispatch(setMouseOverAxisIndex({
                            activeIndex: r.activeIndex,
                            activeDataKey: undefined,
                            activeCoordinate: r.activeCoordinate
                        }));
                    }
                }
                m8 = null;
                h8 = null;
            }
        };
        if (o) {
            if (r_throttleDelay === `raf`) {
                m8 = requestAnimationFrame(s);
            } else if (typeof r_throttleDelay === `number` && h8 === null) {
                h8 = setTimeout(s, r_throttleDelay);
            }
        } else {
            s();
        }
    }
});
function Rse(e, t) {
    if (t instanceof HTMLElement) {
        return `HTMLElement <${t.tagName} class="${t.className}">`;
    }
    if (t === window) {
        return `global.window`;
    }
    if (e === `children` && typeof t === `object` && t) {
        return `<<CHILDREN>>`;
    }
    return t;
}
const _8 = {
    accessibilityLayer: true,
    barCategoryGap: `10%`,
    barGap: 4,
    barSize: undefined,
    className: undefined,
    maxBarSize: undefined,
    stackOffset: `none`,
    syncId: undefined,
    syncMethod: `index`,
    baseValue: undefined,
    reverseStackOrder: false
};
const v8 = MR({
    name: `rootProps`,
    initialState: _8,
    reducers: {
        updateOptions: (e, t)=>{
            e.accessibilityLayer = t.payload.accessibilityLayer;
            e.barCategoryGap = t.payload.barCategoryGap;
            e.barGap = t.payload.barGap ?? _8.barGap;
            e.barSize = t.payload.barSize;
            e.maxBarSize = t.payload.maxBarSize;
            e.stackOffset = t.payload.stackOffset;
            e.syncId = t.payload.syncId;
            e.syncMethod = t.payload.syncMethod;
            e.className = t.payload.className;
            e.baseValue = t.payload.baseValue;
            e.reverseStackOrder = t.payload.reverseStackOrder;
        }
    }
});
const zse = v8.reducer;
const Bse = v8.actions.updateOptions;
const y8 = MR({
    name: `polarOptions`,
    initialState: null,
    reducers: {
        updatePolarOptions: (e, t)=>{
            if (e === null) {
                return t.payload;
            }
            e.startAngle = t.payload.startAngle;
            e.endAngle = t.payload.endAngle;
            e.cx = t.payload.cx;
            e.cy = t.payload.cy;
            e.innerRadius = t.payload.innerRadius;
            e.outerRadius = t.payload.outerRadius;
            return e;
        }
    }
});
y8.actions.updatePolarOptions;
const Vse = y8.reducer;
const b8 = uR(`keyDown`);
const x8 = uR(`focus`);
const S8 = uR(`blur`);
const C8 = vz();
let w8 = null;
let T8 = null;
let E8 = null;
C8.startListening({
    actionCreator: b8,
    effect: (e, t)=>{
        E8 = e.payload;
        if (w8 !== null) {
            cancelAnimationFrame(w8);
            w8 = null;
        }
        var eventSettings = t.getState().eventSettings;
        var n_throttleDelay = eventSettings.throttleDelay;
        var n_throttledEvents = eventSettings.throttledEvents;
        var a = n_throttledEvents === `all` || n_throttledEvents.includes(`keydown`);
        if (!(T8 === null || typeof n_throttleDelay === `number` && a)) {
            clearTimeout(T8);
            T8 = null;
        }
        var o = ()=>{
            try {
                var e = t.getState();
                if (e.rootProps.accessibilityLayer === false) {
                    return;
                }
                var n = e.tooltip.keyboardInteraction;
                var r = E8;
                if (r !== `ArrowRight` && r !== `ArrowLeft` && r !== `Enter`) {
                    return;
                }
                var i = GQ(n, p$(e), HX(e), S$(e));
                var a = i == null ? -1 : Number(i);
                var o = !Number.isFinite(a) || a < 0;
                var s = D$(e);
                var c = p$(e);
                var l = mQ(e, e.tooltip.settings.shared);
                if (r === `Enter`) {
                    if (o) {
                        return;
                    }
                    var u = u1(e, l, `hover`, String(n.index));
                    t.dispatch(setKeyboardInteraction({
                        active: !n.active,
                        activeIndex: n.index,
                        activeCoordinate: u
                    }));
                    return;
                }
                var d = uQ(e) === `left-to-right` ? 1 : -1;
                var f = r === `ArrowRight` ? 1 : -1;
                var p;
                if (o) {
                    var m = HX(e);
                    var h = S$(e);
                    var g = f * d;
                    var _ = (e)=>({
                            active: false,
                            index: String(e),
                            dataKey: undefined,
                            graphicalItemId: undefined,
                            coordinate: undefined
                        });
                    p = -1;
                    if (g > 0) {
                        for(var v = 0; v < c.length; v++){
                            if (GQ(_(v), c, m, h) != null) {
                                p = v;
                                break;
                            }
                        }
                    } else {
                        for(var y = c.length - 1; y >= 0; y--){
                            if (GQ(_(y), c, m, h) != null) {
                                p = y;
                                break;
                            }
                        }
                    }
                    if (p < 0) {
                        return;
                    }
                } else {
                    p = a + f * d;
                    var b = s?.length || c.length;
                    if (b === 0 || p >= b || p < 0) {
                        return;
                    }
                }
                var x = u1(e, l, `hover`, String(p));
                t.dispatch(setKeyboardInteraction({
                    active: true,
                    activeIndex: p.toString(),
                    activeCoordinate: x
                }));
            } finally{
                w8 = null;
                T8 = null;
            }
        };
        if (a) {
            if (n_throttleDelay === `raf`) {
                w8 = requestAnimationFrame(o);
            } else if (typeof n_throttleDelay === `number` && T8 === null) {
                o();
                E8 = null;
                T8 = setTimeout(()=>{
                    if (E8) {
                        o();
                    } else {
                        T8 = null;
                        w8 = null;
                    }
                }, n_throttleDelay);
            }
        } else {
            o();
        }
    }
});
C8.startListening({
    actionCreator: x8,
    effect: (e, t)=>{
        var n = t.getState();
        if (n.rootProps.accessibilityLayer !== false) {
            var r = n.tooltip.keyboardInteraction;
            if (!r.active && r.index == null) {
                var i = `0`;
                var a = u1(n, mQ(n, n.tooltip.settings.shared), `hover`, String(i));
                t.dispatch(setKeyboardInteraction({
                    active: true,
                    activeIndex: i,
                    activeCoordinate: a
                }));
            }
        }
    }
});
C8.startListening({
    actionCreator: S8,
    effect: (e, t)=>{
        var n = t.getState();
        if (n.rootProps.accessibilityLayer !== false) {
            var r = n.tooltip.keyboardInteraction;
            if (r.active) {
                t.dispatch(setKeyboardInteraction({
                    active: false,
                    activeIndex: r.index,
                    activeCoordinate: r.coordinate
                }));
            }
        }
    }
});
function D8(e) {
    e.persist();
    const e_currentTarget = e.currentTarget;
    return new Proxy(e, {
        get: (e, n)=>{
            if (n === `currentTarget`) {
                return e_currentTarget;
            }
            var r = Reflect.get(e, n);
            if (typeof r === `function`) {
                return r.bind(e);
            }
            return r;
        }
    });
}
const O8 = uR(`externalEvent`);
const k8 = vz();
const map_17 = new Map;
const map_18 = new Map;
const map_19 = new Map;
k8.startListening({
    actionCreator: O8,
    effect: (e, t)=>{
        var e_payload = e.payload;
        var n_handler = e_payload.handler;
        var n_reactEvent = e_payload.reactEvent;
        if (n_handler != null) {
            var a = n_reactEvent.type;
            var o = D8(n_reactEvent);
            map_19.set(a, {
                handler: n_handler,
                reactEvent: o
            });
            var s = map_17.get(a);
            if (s !== undefined) {
                cancelAnimationFrame(s);
                map_17.delete(a);
            }
            var c = t.getState().eventSettings;
            var l = c.throttleDelay;
            var u = c.throttledEvents;
            var d = u === `all` || u?.includes(a);
            var f = map_18.get(a);
            if (!(f === undefined || typeof l === `number` && d)) {
                clearTimeout(f);
                map_18.delete(a);
            }
            var p = ()=>{
                var e = map_19.get(a);
                try {
                    if (!e) {
                        return;
                    }
                    var n = e.handler;
                    var r = e.reactEvent;
                    var i = t.getState();
                    var o = {
                        activeCoordinate: L$(i),
                        activeDataKey: P$(i),
                        activeIndex: M$(i),
                        activeLabel: N$(i),
                        activeTooltipIndex: M$(i),
                        isTooltipActive: R$(i)
                    };
                    if (n) {
                        n(o, r);
                    }
                } finally{
                    map_17.delete(a);
                    map_18.delete(a);
                    map_19.delete(a);
                }
            };
            if (!d) {
                p();
            } else if (l === `raf`) {
                var m = requestAnimationFrame(p);
                map_17.set(a, m);
            } else if (typeof l === `number`) {
                if (!map_18.has(a)) {
                    p();
                    var h = setTimeout(p, l);
                    map_18.set(a, h);
                }
            } else {
                p();
            }
        }
    }
});
const Hse = $([
    $([
        YQ
    ], (e)=>e.tooltipItemPayloads),
    (e, t)=>t,
    (e, t, n)=>n
], (e, t, n)=>{
    if (t != null) {
        var r = e.find((e)=>e.settings.graphicalItemId === n);
        if (r != null) {
            var i = r.getPosition;
            if (i != null) {
                return i(t);
            }
        }
    }
});
const N8 = uR(`touchMove`);
const P8 = vz();
let F8 = null;
let I8 = null;
let L8 = null;
let R8 = null;
P8.startListening({
    actionCreator: N8,
    effect: (e, t)=>{
        var e_payload = e.payload;
        if (e_payload.touches != null && e_payload.touches.length !== 0) {
            R8 = D8(e_payload);
            var r = t.getState().eventSettings;
            var i = r.throttleDelay;
            var a = r.throttledEvents;
            var o = a === `all` || a.includes(`touchmove`);
            if (F8 !== null) {
                cancelAnimationFrame(F8);
                F8 = null;
            }
            if (!(I8 === null || typeof i === `number` && o)) {
                clearTimeout(I8);
                I8 = null;
            }
            L8 = Array.from(e_payload.touches).map((e)=>l8({
                    clientX: e.clientX,
                    clientY: e.clientY,
                    currentTarget: e_payload.currentTarget
                }));
            var s = ()=>{
                if (R8 != null) {
                    var e = t.getState();
                    var n = mQ(e, e.tooltip.settings.shared);
                    if (n === `axis`) {
                        var r = L8?.[0];
                        if (r == null) {
                            F8 = null;
                            I8 = null;
                            return;
                        }
                        var i = c8(e, r);
                        if (i?.activeIndex != null) {
                            t.dispatch(setMouseOverAxisIndex({
                                activeIndex: i.activeIndex,
                                activeDataKey: undefined,
                                activeCoordinate: i.activeCoordinate
                            }));
                        }
                    } else if (n === `item`) {
                        var a = R8.touches[0];
                        if (document.elementFromPoint == null || a == null) {
                            return;
                        }
                        var o = document.elementFromPoint(a.clientX, a.clientY);
                        if (!o || !o.getAttribute) {
                            return;
                        }
                        var s = o.getAttribute(oB);
                        var c = o.getAttribute(`data-recharts-item-id`) ?? undefined;
                        var l = l$(e).find((e)=>e.id === c);
                        if (s == null || l == null || c == null) {
                            return;
                        }
                        var activeDataKey = l.dataKey;
                        var d = Hse(e, s, c);
                        t.dispatch(setActiveMouseOverItemIndex({
                            activeDataKey,
                            activeIndex: s,
                            activeCoordinate: d,
                            activeGraphicalItemId: c
                        }));
                    }
                    F8 = null;
                    I8 = null;
                }
            };
            if (o) {
                if (i === `raf`) {
                    F8 = requestAnimationFrame(s);
                } else if (typeof i === `number` && I8 === null) {
                    s();
                    R8 = null;
                    I8 = setTimeout(()=>{
                        if (R8) {
                            s();
                        } else {
                            I8 = null;
                            F8 = null;
                        }
                    }, i);
                }
            } else {
                s();
            }
        }
    }
});
const z8 = {
    throttleDelay: `raf`,
    throttledEvents: [
        `mousemove`,
        `touchmove`,
        `pointermove`,
        `scroll`,
        `wheel`
    ]
};
const B8 = MR({
    name: `eventSettings`,
    initialState: z8,
    reducers: {
        setEventSettings: (e, t)=>{
            if (t.payload.throttleDelay != null) {
                e.throttleDelay = t.payload.throttleDelay;
            }
            if (t.payload.throttledEvents != null) {
                e.throttledEvents = aR(t.payload.throttledEvents);
            }
        }
    }
});
const Use = B8.actions.setEventSettings;
const Wse = B8.reducer;
const Gse = NI({
    brush: yae,
    cartesianAxis: nae,
    chartData: n0_reducer,
    errorBars: poe,
    eventSettings: Wse,
    graphicalItems: z3_reducer,
    layout: bz_reducer,
    legend: fne,
    options: Q1_reducer,
    polarAxis: P4_reducer,
    polarOptions: Vse,
    referenceElements: Sae,
    renderedTicks: Jae,
    rootProps: zse,
    tooltip: yQ_reducer,
    zIndex: O1_reducer
});
const Kse = function(preloadedState, t = `Chart`) {
    return SR({
        reducer: Gse,
        preloadedState,
        middleware: (e)=>e({
                serializableCheck: false,
                immutableCheck: ![
                    `commonjs`,
                    `es6`,
                    `production`
                ].includes(`es6`)
            }).concat([
                d8.middleware,
                p8.middleware,
                C8.middleware,
                k8.middleware,
                P8.middleware
            ]),
        enhancers: (e)=>{
            var t = e;
            if (typeof e === `function`) {
                t = e();
            }
            return t.concat(bR({
                type: `raf`
            }));
        },
        devTools: vV.devToolsEnabled && {
            serialize: {
                replacer: Rse
            },
            name: `recharts-${t}`
        }
    });
};
function Qse({ preloadedState, children, reduxStoreName }) {
    const i = useXB();
    const aRef = _.useRef(null);
    if (i) {
        return children;
    }
    aRef.current ??= Kse(preloadedState, reduxStoreName);
    const context = LFContext;
    return <Tne context={context} store={aRef.current}>{children}</Tne>;
}
function Jse({ layout, margin }) {
    const r = useBF();
    const i = useXB();
    _.useEffect(()=>{
        if (!i) {
            r(setLayout(layout));
            r(setMargin(margin));
        }
    }, [
        r,
        i,
        layout,
        margin
    ]);
    return null;
}
const Yse = _.memo(Jse, uV);
function Xse(e) {
    const t = useBF();
    _.useEffect(()=>{
        t(Bse(e));
    }, [
        t,
        e
    ]);
    return null;
}
const Zse = _.memo((e)=>{
    var t = useBF();
    _.useEffect(()=>{
        t(Use(e));
    }, [
        t,
        e
    ]);
    return null;
}, uV);
function V8Component({ zIndex, isPanorama }) {
    const rRef = _.useRef(null);
    const i = useBF();
    _.useLayoutEffect(()=>{
        if (rRef.current) {
            i(registerZIndexPortalElement({
                zIndex,
                element: rRef.current,
                isPanorama
            }));
        }
        return ()=>{
            i(unregisterZIndexPortalElement({
                zIndex,
                isPanorama
            }));
        };
    }, [
        i,
        zIndex,
        isPanorama
    ]);
    return <g tabIndex={-1} ref={rRef} className={`recharts-zIndex-layer_${zIndex}`}/>;
}
function H8Component({ children, isPanorama }) {
    const r = useWF(y1);
    if (!r || r.length === 0) {
        return children;
    }
    const i = r.filter((e)=>e < 0);
    const a = r.filter((e)=>e > 0);
    return <>{i.map((e)=><V8Component key={e} zIndex={e} isPanorama={isPanorama}/>)}{children}{a.map((e)=><V8Component key={e} zIndex={e} isPanorama={isPanorama}/>)}</>;
}
const tce = {
    width: `100%`,
    height: `100%`,
    display: `block`
};
const Nce1 = _.forwardRef((e, t)=>{
    var n = one();
    var r = sne();
    var i = wV();
    if (!kz(n) || !kz(r)) {
        return null;
    }
    var e_children = e.children;
    var e_otherAttributes = e.otherAttributes;
    var e_title = e.title;
    var e_desc = e.desc;
    var l;
    var u;
    if (e_otherAttributes != null) {
        l = typeof e_otherAttributes.tabIndex === `number` ? e_otherAttributes.tabIndex : i ? 0 : undefined;
        u = typeof e_otherAttributes.role === `string` ? e_otherAttributes.role : i ? `application` : undefined;
    }
    return <MM1 {...e_otherAttributes} title={e_title} desc={e_desc} role={u} tabIndex={l} width={n} height={r} style={tce} ref={t}>{e_children}</MM1>;
});
const Rce1Component = (e)=>{
    var e_children = e.children;
    var n = useWF(CB);
    if (!n) {
        return null;
    }
    var n_width = n.width;
    var n_height = n.height;
    var a = n.y;
    var o = n.x;
    return <MM1 width={n_width} height={n_height} x={o} y={a}>{e_children}</MM1>;
};
const W8 = _.forwardRef(({ children, ...rest }, t)=>{
    if (useXB()) {
        return <Rce1Component><H8Component isPanorama>{children}</H8Component></Rce1Component>;
    }
    return <Nce1 ref={t} {...rest}><H8Component isPanorama={false}>{children}</H8Component></Nce1>;
});
function lce() {
    const e = useBF();
    const [n, setN] = _.useState(null);
    const i = useWF(nB);
    _.useEffect(()=>{
        if (n != null) {
            var t = n.getBoundingClientRect().width / n.offsetWidth;
            if (Oz(t) && t !== i) {
                e(setScale(t));
            }
        }
    }, [
        n,
        e,
        i
    ]);
    return setN;
}
const Vce1 = ()=>{
    useUse0();
    return null;
};
function X8(e) {
    if (typeof e === `number`) {
        return e;
    }
    if (typeof e === `string`) {
        const t = parseFloat(e);
        if (!Number.isNaN(t)) {
            return t;
        }
    }
    return 0;
}
const yce = _.forwardRef((e, t)=>{
    var nRef = _.useRef(null);
    var [i, setI] = _.useState({
        containerWidth: X8(e.style?.width),
        containerHeight: X8(e.style?.height)
    });
    var o = _.useCallback((e, t)=>{
        setI((n)=>{
            var r = Math.round(e);
            var i = Math.round(t);
            if (n.containerWidth === r && n.containerHeight === i) {
                return n;
            }
            return {
                containerWidth: r,
                containerHeight: i
            };
        });
    }, []);
    var s = _.useCallback((e)=>{
        if (typeof t === `function`) {
            t(e);
        }
        if (nRef.current != null) {
            nRef.current.disconnect();
            nRef.current = null;
        }
        if (e != null && typeof ResizeObserver !== "undefined") {
            var r = e.getBoundingClientRect();
            var i = r.width;
            var a = r.height;
            o(i, a);
            var s = new ResizeObserver((e)=>{
                var t = e[0];
                if (t != null) {
                    var n = t.contentRect;
                    var r = n.width;
                    var i = n.height;
                    o(r, i);
                }
            });
            s.observe(e);
            nRef.current = s;
        }
    }, [
        t,
        o
    ]);
    _.useEffect(()=>()=>{
            nRef.current?.disconnect();
        }, [
        o
    ]);
    return <>{<AVComponent width={i.containerWidth} height={i.containerHeight}/>}<div ref={s} {...e}/></>;
});
const Bce1 = _.forwardRef((e, t)=>{
    var e_width = e.width;
    var e_height = e.height;
    var [a, setA] = _.useState({
        containerWidth: X8(e_width),
        containerHeight: X8(e_height)
    });
    var s = _.useCallback((e, t)=>{
        setA((n)=>{
            var r = Math.round(e);
            var i = Math.round(t);
            if (n.containerWidth === r && n.containerHeight === i) {
                return n;
            }
            return {
                containerWidth: r,
                containerHeight: i
            };
        });
    }, []);
    var c = _.useCallback((e)=>{
        if (typeof t === `function`) {
            t(e);
        }
        if (e != null) {
            var n = e.getBoundingClientRect();
            var r = n.width;
            var i = n.height;
            s(r, i);
        }
    }, [
        t,
        s
    ]);
    return <>{<AVComponent width={a.containerWidth} height={a.containerHeight}/>}<div ref={c} {...e}/></>;
});
const Xce1 = _.forwardRef((e, t)=>{
    var e_width = e.width;
    var e_height = e.height;
    return <>{<AVComponent width={e_width} height={e_height}/>}<div ref={t} {...e}/></>;
});
const Sce = _.forwardRef((e, t)=>{
    var e_width = e.width;
    var e_height = e.height;
    if (typeof e_width === `string` || typeof e_height === `string`) {
        return <Bce1 {...e} ref={t}/>;
    }
    if (typeof e_width === `number` && typeof e_height === `number`) {
        return <Xce1 {...e} width={e_width} height={e_height} ref={t}/>;
    }
    return <>{<AVComponent width={e_width} height={e_height}/>}<div ref={t} {...e}/></>;
});
function Cce(e) {
    if (e) {
        return yce;
    }
    return Sce;
}
const Wce1 = _.forwardRef((e, t)=>{
    var e_children = e.children;
    var e_className = e.className;
    var e_height = e.height;
    var e_onClick = e.onClick;
    var e_onContextMenu = e.onContextMenu;
    var e_onDoubleClick = e.onDoubleClick;
    var e_onMouseDown = e.onMouseDown;
    var e_onMouseEnter = e.onMouseEnter;
    var e_onMouseLeave = e.onMouseLeave;
    var e_onMouseMove = e.onMouseMove;
    var e_onMouseUp = e.onMouseUp;
    var e_onTouchEnd = e.onTouchEnd;
    var e_onTouchMove = e.onTouchMove;
    var e_onTouchStart = e.onTouchStart;
    var e_style = e.style;
    var e_width = e.width;
    var e_responsive = e.responsive;
    var e_dispatchTouchEvents = e.dispatchTouchEvents;
    var x = e_dispatchTouchEvents === undefined || e_dispatchTouchEvents;
    var SRef = _.useRef(null);
    var C = useBF();
    var [T, setT] = _.useState(null);
    var [O, setO] = _.useState(null);
    var A = lce();
    var j = useB();
    var M = j?.width > 0 ? j.width : e_width;
    var N = j?.height > 0 ? j.height : e_height;
    var P = _.useCallback((e)=>{
        A(e);
        if (typeof t === `function`) {
            t(e);
        }
        setT(e);
        setO(e);
        if (e != null) {
            SRef.current = e;
        }
    }, [
        A,
        t,
        setT,
        setO
    ]);
    var F = _.useCallback((e)=>{
        C(u8(e));
        C(O8({
            handler: e_onClick,
            reactEvent: e
        }));
    }, [
        C,
        e_onClick
    ]);
    var I = _.useCallback((e)=>{
        C(f8(e));
        C(O8({
            handler: e_onMouseEnter,
            reactEvent: e
        }));
    }, [
        C,
        e_onMouseEnter
    ]);
    var R = _.useCallback((e)=>{
        C(mouseLeaveChart());
        C(O8({
            handler: e_onMouseLeave,
            reactEvent: e
        }));
    }, [
        C,
        e_onMouseLeave
    ]);
    var onMouseMove = _.useCallback((e)=>{
        C(f8(e));
        C(O8({
            handler: e_onMouseMove,
            reactEvent: e
        }));
    }, [
        C,
        e_onMouseMove
    ]);
    var B = _.useCallback(()=>{
        C(x8());
    }, [
        C
    ]);
    var V = _.useCallback(()=>{
        C(S8());
    }, [
        C
    ]);
    var H = _.useCallback((e)=>{
        C(b8(e.key));
    }, [
        C
    ]);
    var onContextMenu = _.useCallback((e)=>{
        C(O8({
            handler: e_onContextMenu,
            reactEvent: e
        }));
    }, [
        C,
        e_onContextMenu
    ]);
    var te = _.useCallback((e)=>{
        C(O8({
            handler: e_onDoubleClick,
            reactEvent: e
        }));
    }, [
        C,
        e_onDoubleClick
    ]);
    var onMouseDown = _.useCallback((e)=>{
        C(O8({
            handler: e_onMouseDown,
            reactEvent: e
        }));
    }, [
        C,
        e_onMouseDown
    ]);
    var onMouseUp = _.useCallback((e)=>{
        C(O8({
            handler: e_onMouseUp,
            reactEvent: e
        }));
    }, [
        C,
        e_onMouseUp
    ]);
    var onTouchStart = _.useCallback((e)=>{
        C(O8({
            handler: e_onTouchStart,
            reactEvent: e
        }));
    }, [
        C,
        e_onTouchStart
    ]);
    var onTouchMove = _.useCallback((e)=>{
        if (x) {
            C(N8(e));
        }
        C(O8({
            handler: e_onTouchMove,
            reactEvent: e
        }));
    }, [
        C,
        x,
        e_onTouchMove
    ]);
    var onTouchEnd = _.useCallback((e)=>{
        C(O8({
            handler: e_onTouchEnd,
            reactEvent: e
        }));
    }, [
        C,
        e_onTouchEnd
    ]);
    var oe = Cce(e_responsive);
    return <G1Context.Provider value={T}><YMContext.Provider value={O}>{_.createElement(oe, {
        width: M ?? e_style?.width,
        height: N ?? e_style?.height,
        className: ne(`recharts-wrapper`, e_className),
        style: {
            position: `relative`,
            cursor: `default`,
            width: M,
            height: N,
            ...e_style
        },
        onClick: F,
        onContextMenu,
        onDoubleClick: te,
        onFocus: B,
        onBlur: V,
        onKeyDown: H,
        onMouseDown,
        onMouseEnter: I,
        onMouseLeave: R,
        onMouseMove,
        onMouseUp,
        onTouchEnd,
        onTouchMove,
        onTouchStart,
        ref: P
    }, <Vce1/>, e_children)}</YMContext.Provider></G1Context.Provider>;
});
const Tce = [
    `width`,
    `height`,
    `responsive`,
    `children`,
    `className`,
    `style`,
    `compact`,
    `title`,
    `desc`
];
function Ece(e, Tce) {
    if (e == null) {
        return {};
    }
    let n;
    let r;
    const i = Dce(e, Tce);
    if (Object.getOwnPropertySymbols) {
        const a = Object.getOwnPropertySymbols(e);
        for(r = 0; r < a.length; r++){
            n = a[r];
            if (Tce.indexOf(n) === -1 && Object.prototype.propertyIsEnumerable.call(e, n)) {
                i[n] = e[n];
            }
        }
    }
    return i;
}
function Dce(e, t) {
    if (e == null) {
        return {};
    }
    const n = {};
    for(const r in e){
        if (Object.prototype.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1) {
                continue;
            }
            n[r] = e[r];
        }
    }
    return n;
}
const Oce = _.forwardRef((e, t)=>{
    var e_width = e.width;
    var e_height = e.height;
    var e_responsive = e.responsive;
    var e_children = e.children;
    var e_className = e.className;
    var e_style = e.style;
    var e_compact = e.compact;
    var e_title = e.title;
    var e_desc = e.desc;
    var otherAttributes = uM(Ece(e, Tce));
    if (e_compact) {
        return <>{<AVComponent width={e_width} height={e_height}/>}<W8 otherAttributes={otherAttributes} title={e_title} desc={e_desc}>{e_children}</W8></>;
    }
    return <Wce1 className={e_className} style={e_style} width={e_width} height={e_height} responsive={e_responsive ?? false} onClick={e.onClick} onMouseLeave={e.onMouseLeave} onMouseEnter={e.onMouseEnter} onMouseMove={e.onMouseMove} onMouseDown={e.onMouseDown} onMouseUp={e.onMouseUp} onContextMenu={e.onContextMenu} onDoubleClick={e.onDoubleClick} onTouchStart={e.onTouchStart} onTouchMove={e.onTouchMove} onTouchEnd={e.onTouchEnd}><W8 otherAttributes={otherAttributes} title={e_title} desc={e_desc} ref={t}>{<Kae1Component>{e_children}</Kae1Component>}</W8></Wce1>;
});
const Nce = {
    accessibilityLayer: true,
    barCategoryGap: `10%`,
    barGap: 4,
    layout: `horizontal`,
    margin: {
        top: 5,
        right: 5,
        bottom: 5,
        left: 5
    },
    responsive: false,
    reverseStackOrder: false,
    stackOffset: `none`,
    syncMethod: `index`,
    ...z8
};
const Pce = _.forwardRef(function(e, t) {
    const n = wP(e.categoricalChartProps, Nce);
    const { chartName, defaultTooltipEventType, validateTooltipEventTypes, tooltipPayloadSearcher, categoricalChartProps } = e;
    const options = {
        chartName,
        defaultTooltipEventType,
        validateTooltipEventTypes,
        tooltipPayloadSearcher,
        eventEmitter: undefined
    };
    return <Qse preloadedState={{
        options
    }} reduxStoreName={categoricalChartProps.id ?? chartName}>{<Vae1Component chartData={categoricalChartProps.data}/>}<Yse layout={n.layout} margin={n.margin}/><Zse throttleDelay={n.throttleDelay} throttledEvents={n.throttledEvents}/><Xse baseValue={n.baseValue} accessibilityLayer={n.accessibilityLayer} barCategoryGap={n.barCategoryGap} maxBarSize={n.maxBarSize} stackOffset={n.stackOffset} barGap={n.barGap} barSize={n.barSize} syncId={n.syncId} syncMethod={n.syncMethod} className={n.className} reverseStackOrder={n.reverseStackOrder}/><Oce {...n} ref={t}/></Qse>;
});
const Fce = [
    `axis`,
    `item`
];
const Ice = _.forwardRef((categoricalChartProps, t)=><Pce chartName={`BarChart`} defaultTooltipEventType={`axis`} validateTooltipEventTypes={Fce} tooltipPayloadSearcher={tooltipPayloadSearcher} categoricalChartProps={categoricalChartProps} ref={t}/>);
