const vle = [
    `Female`,
    `Male`,
    `Other/non-binary`,
    `Sex not known`
];
const yle = [
    `0-14`,
    `15-64`,
    `65+`,
    `Age not known`
];
const _7 = [
    `Physical: dwarfism`,
    `Physical: body functioning`,
    `Physical: body structures`,
    `Physical: other`,
    `Visual: blindness`,
    `Visual: partial sight loss`,
    `Visual: colour blindness`,
    `Hearing: deaf or hard of hearing`,
    `Hearing: other`,
    `Other sensory`,
    `Psychosocial`,
    `Intellectual or cognitive`,
    `Multiple: deaf-blindness`,
    `Multiple: other`,
    `Other`
];
const ble = [
    `With disability`,
    `No disability`,
    `Disability not known`
];
const v7 = [].map((e)=>({
        ...e,
        values: [
            ...e.groups,
            `${e.name} not known`
        ],
        custom: true
    }));
const y7 = [
    {
        id: `sex`,
        name: `Sex`,
        values: vle
    },
    {
        id: `age`,
        name: `Age`,
        values: yle
    },
    {
        id: `dis`,
        name: `Disability`,
        values: ble
    },
    ...v7
];
const b7 = (e)=>y7.find((t)=>t.id === e);
const x7 = (e)=>b7(e).values.slice(0, -1);
const S7 = (e)=>b7(e).values.at(-1);
const C7 = {
    timing: {
        name: `Timing`,
        values: [
            `Pre-emptive`,
            `Reactive`
        ],
        help: `Pre-emptive: left before the hazard struck, for example after an evacuation order. Reactive: left during or after it.`
    },
    duration: {
        name: `How long or outcome`,
        help: `Permanently relocated: people who will not return to their homes.`,
        values: [
            `First 10 days`,
            `10-30 days`,
            `30-90 days`,
            `More than 90 days`,
            `Permanently relocated`
        ]
    },
    assisted: {
        name: `Assistance`,
        values: [
            `Assisted`,
            `Not assisted`
        ]
    }
};
const w7 = [
    {
        id: `deaths`,
        name: `Deaths`,
        noun: `deaths`,
        help: `People who died as a result of the disaster.`
    },
    {
        id: `injured`,
        name: `Injured or ill`,
        noun: `injured or ill people`,
        help: `People with a new or worse physical or mental harm, trauma or illness caused by the disaster.`
    },
    {
        id: `missing`,
        name: `Missing`,
        noun: `missing people`,
        help: `People whose whereabouts have been unknown since the disaster. Add one entry per date.`,
        multi: true,
        asOf: `required`
    },
    {
        id: `direct`,
        name: `Directly affected`,
        noun: `directly affected people`,
        help: `People injured or made ill, evacuated, displaced or relocated, or whose home, belongings or livelihood were damaged or destroyed.`
    },
    {
        id: `indirect`,
        name: `Indirectly affected`,
        noun: `indirectly affected people`,
        help: `People not harmed themselves, nor their property, but affected by knock-on effects, for example lost income because a market closed or services stopped.`
    },
    {
        id: `displaced`,
        name: `Displaced`,
        noun: `displaced people`,
        help: `People forced to leave their homes because of the disaster. Add one entry per situation (timing, how long or outcome, assistance).`,
        multi: true,
        asOf: `optional`,
        disp: true
    }
];
const T7 = [
    `Basic information`,
    `Human effects`,
    `Review and save`
];
const xle = {
    the: `the effects on people`,
    these: `these effects`,
    Plural: `Human effects`
};
const E7 = (e)=>w7.find((t)=>t.id === e);
const Sle = ()=>({
        ...Nj,
        day: new Date().toISOString().slice(0, 10)
    });
const D7 = (cat)=>({
        id: `h${Date.now()}${Math.floor(Math.random() * 1000)}`,
        cat,
        total: ``,
        totalUnknown: false,
        dims: [
            `sex`,
            `age`,
            `dis`,
            ...v7.map((e)=>e.id)
        ].map((e)=>O7(e)),
        combine: true,
        grid: {},
        unk: {},
        disPer: false,
        disGrid: {},
        npl: ``,
        gpl: ``,
        nplPer: false,
        gplPer: false,
        nplGrid: {},
        gplGrid: {},
        cPer: {},
        rowLines: {},
        asOf: E7(cat).asOf === `required` ? Sle() : Nj,
        timing: ``,
        duration: ``,
        assisted: ``
    });
var O7 = (e)=>({
        id: e,
        nums: {},
        unk: {},
        types: {},
        ticks: []
    });
const k7 = (e)=>{
    if (e === `` || e == null) {
        return 0;
    }
    return Number(e);
};
const A7 = (e)=>[
        ...e
    ].sort((e, t)=>{
        if (E7(e.cat).asOf === `required`) {
            return (Pj(e.asOf) || ``).localeCompare(Pj(t.asOf) || ``);
        }
        return 0;
    });
const j7 = (e)=>Object.values(e || {}).reduce((acc, item)=>acc + k7(item), 0);
const Cle = (e)=>e.reduce((acc, item)=>acc.flatMap((e)=>item.map((t)=>[
                    ...e,
                    t
                ])), [
        []
    ]);
const M7 = (e, t)=>e.map((e, n)=>`${e.id}=${t[n]}`).join(`|`);
const N7 = (e)=>e.dims.filter((e)=>e.ticks.length > 0);
const P7 = (e)=>{
    if (N7(e).length) {
        return Cle(N7(e).map((e)=>e.ticks));
    }
    return [];
};
const F7 = (e)=>P7(e).reduce((acc, item)=>acc + k7(e.grid[M7(N7(e), item)]), 0);
const I7 = (e)=>{
    if (e.totalUnknown) {
        return null;
    }
    if (e.total === ``) {
        if (F7(e) > 0) {
            return F7(e);
        }
        return null;
    }
    return Number(e.total);
};
const L7 = (e, t)=>{
    if (!e.combine || !t.ticks.length) {
        return {
            nums: t.nums,
            unk: t.unk
        };
    }
    let n = N7(e);
    let r = n.findIndex((e)=>e.id === t.id);
    let i = {};
    let unk = {};
    if (!(r < 0)) {
        P7(e).forEach((t)=>{
            let o = M7(n, t);
            if ((e.grid[o] ?? ``) !== ``) {
                i[t[r]] = k7(i[t[r]]) + k7(e.grid[o]);
            }
            if (e.unk[o]) {
                unk[t[r]] = true;
            }
        });
    }
    return {
        nums: i,
        unk
    };
};
const wle = (e, t)=>x7(t.id).reduce((acc, item)=>acc + k7(L7(e, t).nums[item]), 0) + (e.combine ? k7(L7(e, t).nums[S7(t.id)]) : 0);
const Tle = (e)=>{
    let t = I7(e);
    if (t != null) {
        return `${A5(t)} people`;
    }
    let n = Math.max(0, ...e.dims.map((t)=>wle(e, t)));
    if (n > 0) {
        return `At least ${A5(n)} people`;
    }
    return `Number not known yet`;
};
const R7 = (e)=>{
    let t = E7(e.cat);
    if (t.disp) {
        return [
            e.timing,
            e.duration,
            e.assisted
        ].filter(Boolean).join(`, `) || `Situation not set`;
    }
    if (t.asOf) {
        if (Fj(e.asOf)) {
            return `As of ${Jj(e.asOf)}`;
        }
        return `No date`;
    }
    return `Figures`;
};
function Z71({ label, value, onChange, isInvalid }) {
    return <PE aria-label={label} value={value === `` || value == null ? `` : Number(value).toLocaleString(`en-GB`)} onChange={(e)=>onChange(E5(e))} isInvalid={isInvalid}><Od className={`input w-full tnum text-right`} inputMode={`numeric`} style={{
        minWidth: 72
    }}/></PE>;
}
function B7Component({ label, on, set }) {
    return <Cd className={`check he-unk`} isSelected={on} aria-label={`${label}: mentioned, no number`} onChange={set}><span className={`box`}><Ek className={`i`} aria-hidden={`true`}/></span></Cd>;
}
function V7Component({ e, d: d_1, upd, total }) {
    let i = x7(d_1.id);
    let a = i.reduce((acc, item)=>acc + k7(d_1.nums[item]), 0);
    let o = total != null && a > total;
    let s = total != null && !o ? total - a : null;
    let c = i.some((e)=>d_1.unk[e]);
    let l = k7(d_1.nums[`With disability`]);
    let u = j7(d_1.types);
    let d = d_1.id === `dis` && u > l && l > 0;
    let [f, setF] = _.useState(j7(d_1.types) > 0);
    return <div className={`flex flex-col gap-2`}><div className={`he-grid-wrap rounded-md border border-border bg-surface`}><table className={`he-grid he-stack`}><caption className={`sr-only`}>{b7(d_1.id).name}</caption><thead><tr><th scope={`col`} className={`he-rowhead`}>{`Group`}</th><th scope={`col`}>{`People`}</th><th scope={`col`} className={`he-some`}>{`Mentioned, no number`}</th></tr></thead><tbody>{i.map((e)=><_.Fragment key={e}><tr><th scope={`row`}>{e}</th><td data-label={`People`}><div className={`he-cell`}>{d_1.unk[e] ? <PE isDisabled aria-label={`${e}: no number`} value={``}><Od className={`input w-full`}/></PE> : <Z71 label={`${b7(d_1.id).name}: ${e}`} value={d_1.nums[e] ?? ``} isInvalid={o} onChange={(r)=>upd({
                nums: {
                    ...d_1.nums,
                    [e]: r
                }
            })}/>}</div></td><td className={`he-some`} data-label={`Mentioned, no number`}><B7Component label={`${b7(d_1.id).name}: ${e}`} on={!!d_1.unk[e]} set={(r)=>{
            let i = {
                ...d_1.nums
            };
            if (r) {
                delete i[e];
            }
            upd({
                nums: i,
                unk: {
                    ...d_1.unk,
                    [e]: r
                }
            });
        }}/></td></tr>{e === `With disability` && <tr className={`he-typesrow`}><td colSpan={3}><Y className={`he-disclosure he-disclosure-sm`} aria-expanded={f} onPress={()=>setF((e)=>!e)}>{f ? <Ok className={`i`} aria-hidden={`true`}/> : <Mk className={`i`} aria-hidden={`true`}/>}{`Types of disability (optional)`}</Y></td></tr>}{e === `With disability` && f && _7.map((e)=><tr key={e}><th scope={`row`} className={`he-sub`}>{e}</th><td data-label={`People`}><div className={`he-cell`}><Z71 label={`Type of disability: ${e}`} value={d_1.types[e] ?? ``} isInvalid={d} onChange={(r)=>upd({
                    types: {
                        ...d_1.types,
                        [e]: r
                    }
                })}/></div></td><td/></tr>)}</_.Fragment>)}<tr className={`he-rest`}><th scope={`row`}>{S7(d_1.id)}<span className={`block text-xs text-fg-2`}>{c ? `The rest of the total, including the groups with no number` : `The rest of the total`}</span></th><td className={`tnum`} data-label={`People`}>{s == null ? `-` : c ? `Up to ${A5(s)}` : A5(s)}</td><td/></tr></tbody></table></div>{o && <p className={`field-error`} role={`alert`}>{`Adds up to `}{A5(a)}{`, more than the total of `}{A5(total)}{`.`}</p>}{d && <p className={`field-error`} role={`alert`}>{`The types add up to `}{A5(u)}{`, more than the `}{A5(l)}{` with a disability.`}</p>}</div>;
}
const H7 = [
    {
        id: `dis`,
        per: `disPer`,
        g: `disGrid`,
        name: `With disability`,
        head: `Of these, with a disability`,
        switchName: `With disability`
    },
    {
        id: `npl`,
        per: `nplPer`,
        g: `nplGrid`,
        name: `Below the national poverty line`,
        head: `Of these, below the national poverty line`,
        switchName: `Below the national poverty line`
    },
    {
        id: `gpl`,
        per: `gplPer`,
        g: `gplGrid`,
        name: `Below the international poverty line`,
        head: `Of these, below the international poverty line`,
        switchName: `Below the international poverty line`
    }
];
const U7 = (e)=>H7.filter((t)=>e[t.per]);
const W7 = (e)=>[
        e.disPer && {
            id: `dtype`,
            name: `Type of disability`,
            values: _7,
            cap: `disGrid`
        },
        ...v7.filter((t)=>e.cPer?.[t.id]).map((e)=>({
                id: e.id,
                name: e.name,
                values: e.groups,
                cap: null
            }))
    ].filter(Boolean);
const G7 = (e, t, n)=>e.rowLines?.[t]?.[n] || [];
const K7 = (e, t, n)=>G7(e, t.id, n).reduce((acc, item)=>acc + k7(item.n), 0);
const q7 = (e, t, n)=>{
    let r = (e.grid[n] ?? ``) === `` ? Infinity : k7(e.grid[n]);
    if (t.cap) {
        return Math.min(k7(e[t.cap][n]), r);
    }
    return r;
};
const J7 = (e, t, n)=>K7(e, t, n) > q7(e, t, n);
const Y7 = (e, t)=>{
    let n = {};
    Object.values(e.rowLines?.[t] || {}).flat().forEach((e)=>{
        if (e.v && e.n !== ``) {
            n[e.v] = String(k7(n[e.v]) + k7(e.n));
        }
    });
    return n;
};
const Ele = (e)=>P7(e).some((t)=>{
        let n = M7(N7(e), t);
        return (e.grid[n] ?? ``) !== `` && U7(e).some((t)=>k7(e[t.g][n]) > k7(e.grid[n])) || W7(e).some((t)=>J7(e, t, n));
    });
function Dle({ e, set, k, rowLabel, a: a_1, flagEmpty }) {
    let o = G7(e, a_1.id, k);
    let s = (r)=>set({
            rowLines: {
                ...e.rowLines,
                [a_1.id]: {
                    ...e.rowLines?.[a_1.id] || {},
                    [k]: r
                }
            }
        });
    let c = o.map((e)=>e.v);
    let l = J7(e, a_1, k);
    return <div className={`he-lines flex flex-col gap-2`}>{o.map((e, t)=><div key={e.id} className={`flex flex-wrap items-end gap-2`}><div className={`flex flex-col gap-1`}>{t === 0 && <span className={`text-xs text-fg-2`} aria-hidden={`true`}>{a_1.name}</span>}<TjComponent hideLabel label={`${a_1.name} ${t + 1} for ${rowLabel}`} items={a_1.values.filter((t)=>t === e.v || !c.includes(t))} value={e.v} placeholder={`Choose ${a_1.name.toLowerCase()}`} width={260} onChange={(t)=>s(o.map((n)=>{
                if (n.id === e.id) {
                    return {
                        ...n,
                        v: t
                    };
                }
                return n;
            }))}/></div><div className={`flex flex-col gap-1`} style={{
            width: 120
        }}>{t === 0 && <span className={`text-xs text-fg-2`} aria-hidden={`true`}>{`People`}</span>}<Z71 label={`People with ${e.v || `${a_1.name.toLowerCase()} ${t + 1}`}, ${rowLabel}`} value={e.n} isInvalid={l || flagEmpty && (!e.v || e.n === ``)} onChange={(n_1)=>s(o.map((n)=>{
                if (n.id === e.id) {
                    return {
                        ...n,
                        n: n_1
                    };
                }
                return n;
            }))}/></div><Y className={`icon-btn`} aria-label={`Remove ${a_1.name.toLowerCase()} ${t + 1} for ${rowLabel}`} onPress={()=>s(o.filter((t)=>t.id !== e.id))}><VA1 className={`i`} aria-hidden={`true`}/></Y></div>)}{o.length > 0 && c.length < a_1.values.length && <div><QComponent variant={`link`} onPress={()=>s([
            ...o,
            {
                id: `l${Date.now()}${Math.floor(Math.random() * 1000)}`,
                v: null,
                n: ``
            }
        ])} aria-label={`Add another ${a_1.name.toLowerCase()} for ${rowLabel}`}><OA1 className={`i`} aria-hidden={`true`}/>{`Add another `}{a_1.name.toLowerCase()}</QComponent></div>}{l && <p className={`field-error`} role={`alert`}>{a_1.cap && (e[a_1.cap][k] ?? ``) === `` ? `Enter how many in ${rowLabel} had a disability first. The types add up to ${A5(K7(e, a_1, k))}.` : a_1.cap && k7(e[a_1.cap][k]) <= q7(e, a_1, k) ? `The types add up to ${A5(K7(e, a_1, k))}, more than the ${A5(q7(e, a_1, k))} with a disability in this row.` : a_1.cap ? `The types add up to ${A5(K7(e, a_1, k))}, more than the ${A5(q7(e, a_1, k))} people in this row.` : `Adds up to ${A5(K7(e, a_1, k))}, more than the ${A5(q7(e, a_1, k))} people in this row.`}</p>}</div>;
}
function Ole({ e, set, flagEmpty }) {
    let r = N7(e);
    let i = P7(e);
    let a = U7(e);
    let o = W7(e);
    let s = (e)=>e.join(`, `);
    let c = F7(e);
    let l = e.total !== `` && !e.totalUnknown ? Number(e.total) : null;
    let u = l != null && c <= l ? l - c : 0;
    let d = 3 + a.length;
    let f = (t)=>o.filter((n)=>G7(e, n.id, t).length > 0);
    let p = (n, r)=>set({
            rowLines: {
                ...e.rowLines,
                [n]: {
                    ...e.rowLines?.[n] || {},
                    [r]: [
                        ...G7(e, n, r),
                        {
                            id: `l${Date.now()}${Math.floor(Math.random() * 1000)}`,
                            v: null,
                            n: ``
                        }
                    ]
                }
            }
        });
    return <div className={`flex flex-col gap-2`}><div className={`he-grid-wrap rounded-md border border-border bg-surface`}><table className={`he-grid he-combo${a.length ? ` he-compact` : ``}`}><caption className={`sr-only`}>{`Sex and age combinations`}</caption><thead><tr><th scope={`col`} className={`he-rowhead`}>{`Group`}</th><th scope={`col`}>{`People`}</th><th scope={`col`} className={`he-some`}>{`Mentioned, no number`}</th>{a.map((e)=><th key={e.g} scope={`col`} className={`he-extra`}>{e.head}</th>)}</tr></thead><tbody>{i.map((i)=>{
        let c = M7(r, i);
        return <_.Fragment key={c}><tr className={f(c).length ? `he-has-lines` : ``}><th scope={`row`} className={`he-rowhead`}>{s(i)}</th><td data-label={`People`}><div className={`he-cell`}>{e.unk[c] ? <PE isDisabled aria-label={`${s(i)}: no number`} value={``}><Od className={`input w-full`}/></PE> : <Z71 label={`People: ${s(i)}`} value={e.grid[c] ?? ``} onChange={(n)=>set({
                grid: {
                    ...e.grid,
                    [c]: n
                }
            })}/>}{o.filter((t)=>t.id !== `dtype` && !G7(e, t.id, c).length).map((e)=><QComponent key={e.id} variant={`link`} className={`he-addtype`} onPress={()=>p(e.id, c)} aria-label={`Add ${e.name.toLowerCase()} for ${s(i)}`}><OA1 className={`i`} aria-hidden={`true`}/>{`Add `}{e.name.toLowerCase()}</QComponent>)}</div></td><td className={`he-some`} data-label={`Mentioned, no number`}><B7Component label={s(i)} on={!!e.unk[c]} set={(n)=>{
            let grid = {
                ...e.grid
            };
            if (n) {
                delete grid[c];
            }
            set({
                grid,
                unk: {
                    ...e.unk,
                    [c]: n
                }
            });
        }}/></td>{a.map((n)=><td key={n.g} data-label={n.name}><div className={`he-cell`}><Z71 label={`${n.name}: ${s(i)}`} value={e[n.g][c] ?? ``} isInvalid={(e.grid[c] ?? ``) !== `` && k7(e[n.g][c]) > k7(e.grid[c])} onChange={(r)=>set({
                    [n.g]: {
                        ...e[n.g],
                        [c]: r
                    }
                })}/>{n.id === `dis` && !G7(e, `dtype`, c).length && <QComponent variant={`link`} className={`he-addtype`} isDisabled={!(k7(e.disGrid[c]) > 0)} onPress={()=>p(`dtype`, c)} aria-label={`Add disability types for ${s(i)}`}><OA1 className={`i`} aria-hidden={`true`}/>{`Add disability types`}</QComponent>}</div></td>)}</tr>{f(c).length > 0 && <tr className={`he-linerow`}><td colSpan={d} className={`he-linecell`}><div className={`flex flex-col gap-3`}>{f(c).map((r)=><Dle key={r.id} e={e} set={set} k={c} rowLabel={s(i)} a={r} flagEmpty={flagEmpty}/>)}</div></td></tr>}</_.Fragment>;
    })}</tbody><tfoot>{u > 0 && <tr className={`he-restrow`}><th scope={`row`}>{`Sex and age not known`}<span className={`block text-xs text-fg-2 font-normal`}>{`The rest of the total`}</span></th><td className={`tnum`} data-label={`People`}><div className={`he-cell he-footnum`}>{A5(u)}</div></td><td className={`he-empty`}/>{a.map((e)=><td key={e.g} className={`he-empty`}/>)}</tr>}<tr><th scope={`row`}>{u > 0 ? `Total` : `Sum`}</th><td className={`tnum`} data-label={`People`}><div className={`he-cell he-footnum`}><strong>{A5(u > 0 ? l : c)}</strong></div></td><td className={`he-empty`}/>{a.map((t)=><td key={t.g} className={`tnum`} data-label={t.name}><div className={`he-cell he-footnum`}>{A5(j7(e[t.g]))}</div></td>)}</tr></tfoot></table></div></div>;
}
/* Geographic levels for the "By geographic level" split: the ticked levels, without a parent whose child is also ticked (so nobody counts twice). */
const lowestAreas = (areas = [])=>areas.filter((a)=>!areas.some((b)=>b !== a && b.startsWith(`${a} > `)));
const areaName = (a)=>a.split(` > `).pop();
function Kle1Component({ e0, start, prevs = [], others = [], areas = [], onSave, onCancel }) {
    let [o, setO] = _.useState(e0);
    let [c, setC] = _.useState({});
    let [u, setU] = _.useState(null);
    let [f, setF] = _.useState(``);
    let [flagEmpty, setFlagEmpty] = _.useState(false);
    let [g, setG] = _.useState(e0.disPer || e0.nplPer || e0.gplPer || !!(e0.npl || e0.gpl) || !!(e0.dims.find((e)=>e.id === `dis`) && (j7(e0.dims.find((e)=>e.id === `dis`).nums) || Object.values(e0.dims.find((e)=>e.id === `dis`).unk).some(Boolean))));
    let y = (e)=>{
        setO((t)=>({
                ...t,
                ...e
            }));
        setC({});
    };
    let b = E7(o.cat);
    let total = I7(o);
    let geo = lowestAreas(areas);
    let byArea = o.byArea || {};
    let areaSum = geo.reduce((acc, a)=>acc + k7(byArea[a]), 0);
    let areaOver = total != null && areaSum > total;
    let S = (e)=>o.dims.find((t)=>t.id === e);
    let C = (e, t)=>y({
            dims: o.dims.map((n)=>{
                if (n.id === e) {
                    return {
                        ...n,
                        ...t
                    };
                }
                return n;
            })
        });
    let w = (e)=>e && (j7(e.nums) || j7(e.types) || Object.values(e.unk).some(Boolean));
    let T = (e, t, n)=>Object.fromEntries(Object.entries(e || {}).filter(([e])=>!e.split(`|`).includes(`${t}=${n}`)));
    let E = (e, t)=>Object.fromEntries(Object.entries(o.rowLines || {}).map(([n, r])=>[
                n,
                T(r, e, t)
            ]));
    let D = (e, t)=>{
        let n = S(e);
        let r = n.ticks.includes(t);
        let i = ()=>y({
                ...r ? {
                    grid: T(o.grid, e, t),
                    unk: T(o.unk, e, t),
                    disGrid: T(o.disGrid, e, t),
                    nplGrid: T(o.nplGrid, e, t),
                    gplGrid: T(o.gplGrid, e, t),
                    rowLines: E(e, t)
                } : {},
                dims: o.dims.map((n)=>{
                    if (n.id === e) {
                        return {
                            ...n,
                            ticks: r ? n.ticks.filter((e)=>e !== t) : b7(e).values.filter((e)=>e === t || n.ticks.includes(e))
                        };
                    }
                    return n;
                })
            });
        let a = r && Object.keys({
            ...o.grid,
            ...o.unk
        }).some((n)=>n.split(`|`).includes(`${e}=${t}`) && ((o.grid[n] ?? ``) !== `` || o.unk[n]));
        if (!r && n.ticks.length === 0 && (F7(o) > 0 || Object.values(o.unk).some(Boolean))) {
            let n = S7(e);
            let r = (e, t)=>o.dims.findIndex((t)=>t.id === e.split(`=`)[0]) - o.dims.findIndex((e)=>e.id === t.split(`=`)[0]);
            let i = (t)=>Object.fromEntries(Object.entries(t || {}).map(([t, i])=>[
                        [
                            ...t.split(`|`),
                            `${e}=${n}`
                        ].sort(r).join(`|`),
                        i
                    ]));
            y({
                grid: i(o.grid),
                unk: i(o.unk),
                disGrid: i(o.disGrid),
                nplGrid: i(o.nplGrid),
                gplGrid: i(o.gplGrid),
                rowLines: Object.fromEntries(Object.entries(o.rowLines || {}).map(([e, t])=>[
                        e,
                        i(t)
                    ])),
                dims: o.dims.map((r)=>{
                    if (r.id === e) {
                        return {
                            ...r,
                            ticks: b7(e).values.filter((e)=>e === t || e === n)
                        };
                    }
                    return r;
                })
            });
            setF(e === `age` ? `Your figures moved to the ${n} rows. Example: if 18 of 40 women were aged 0-14, enter 18 in "Female, 0-14" and change "Female, ${n}" to 22.` : `Your figures moved to the ${n} rows. Example: if 18 of 40 children aged 0-14 were girls, enter 18 in "Female, 0-14" and change "${n}, 0-14" to 22.`);
        } else {
            if (a) {
                setU({
                    go: i,
                    msg: {
                        title: `Untick ${t}?`,
                        act: `Untick and clear its rows`,
                        body: `The figures in the rows for ${t} are cleared.`
                    }
                });
            } else {
                i();
            }
        }
    };
    let O = [
        ...H7.map((e)=>({
                key: e.id,
                name: e.switchName,
                on: !!o[e.per],
                toRow: ()=>({
                        [e.per]: true,
                        ...e.id === `dis` ? {
                            dims: o.dims.map((e)=>{
                                if (e.id === `dis`) {
                                    return O7(`dis`);
                                }
                                return e;
                            })
                        } : {
                            [e.id]: ``
                        }
                    }),
                wholeHas: ()=>{
                    if (e.id === `dis`) {
                        return w(S(`dis`));
                    }
                    return !!o[e.id];
                },
                toWhole: ()=>({
                        [e.per]: false,
                        [e.g]: {},
                        ...e.id === `dis` ? {
                            rowLines: {
                                ...o.rowLines,
                                dtype: {}
                            }
                        } : {}
                    }),
                rowHas: ()=>j7(o[e.g]) > 0 || e.id === `dis` && Object.values(o.rowLines?.dtype || {}).some((e)=>e.length)
            })),
        ...v7.map((e)=>({
                key: e.id,
                name: e.name,
                custom: true,
                on: !!o.cPer?.[e.id],
                toRow: ()=>({
                        cPer: {
                            ...o.cPer,
                            [e.id]: true
                        },
                        dims: o.dims.map((t)=>{
                            if (t.id === e.id) {
                                return O7(e.id);
                            }
                            return t;
                        })
                    }),
                wholeHas: ()=>w(S(e.id)),
                toWhole: ()=>({
                        cPer: {
                            ...o.cPer,
                            [e.id]: false
                        },
                        rowLines: {
                            ...o.rowLines,
                            [e.id]: {}
                        }
                    }),
                rowHas: ()=>Object.values(o.rowLines?.[e.id] || {}).some((e)=>e.length)
            }))
    ];
    let k = (e, t)=>{
        if (t) {
            let t = ()=>y(e.toRow());
            if (e.wholeHas()) {
                setU({
                    go: t,
                    msg: {
                        title: `Give ${e.name.toLowerCase()} per row?`,
                        act: `Give per row`,
                        body: `The figures for the whole entry are cleared.`
                    }
                });
            } else {
                t();
            }
            return;
        }
        let n = ()=>y(e.toWhole());
        if (e.rowHas()) {
            setU({
                go: n,
                msg: {
                    title: `Give ${e.name.toLowerCase()} for the whole entry?`,
                    act: `Give for the whole entry`,
                    body: `The figures in the rows are cleared.`
                }
            });
        } else {
            n();
        }
    };
    _.useEffect(()=>{
        if (!P7(o).length && O.some((e)=>e.on)) {
            y({
                disPer: false,
                nplPer: false,
                gplPer: false,
                cPer: {},
                disGrid: {},
                nplGrid: {},
                gplGrid: {},
                rowLines: {}
            });
        }
    }, [
        P7(o).length
    ]);
    let A = ()=>{
        let e = ()=>y({
                sepMode: false,
                dims: o.dims.map((e)=>{
                    if (e.id === `sex` || e.id === `age`) {
                        return O7(e.id);
                    }
                    return e;
                })
            });
        if ([
            `sex`,
            `age`
        ].some((e)=>w(S(e)))) {
            setU({
                go: e,
                msg: {
                    title: `Enter sex and age together?`,
                    act: `Enter together`,
                    body: `The two lists are cleared: they cannot be turned into rows.`
                }
            });
        } else {
            e();
        }
    };
    let j = ()=>{
        if (JSON.stringify(o) === JSON.stringify(e0)) {
            onCancel();
        } else {
            setU({
                go: onCancel,
                msg: {
                    title: `Discard these figures?`,
                    act: `Discard`,
                    body: `What you entered here is not saved.`
                }
            });
        }
    };
    let M = (e)=>y({
            dims: o.dims.map((t)=>{
                let n = e.dims.find((e)=>e.id === t.id);
                if (n && n.ticks.length) {
                    return {
                        ...O7(t.id),
                        ticks: [
                            ...n.ticks
                        ]
                    };
                }
                return t;
            }),
            disPer: !!e.disPer,
            nplPer: !!e.nplPer,
            gplPer: !!e.gplPer,
            cPer: {
                ...e.cPer || {}
            }
        });
    let N = Pj(start);
    let P = Pj(o.asOf);
    let F = b.asOf && P && N && P < N.slice(0, P.length);
    let I = o.total !== `` && !o.totalUnknown ? Number(o.total) : null;
    let R = I != null && F7(o) > I;
    let z = Ele(o);
    let B = P7(o).some((e)=>{
        let t = M7(N7(o), e);
        return (o.grid[t] ?? ``) !== `` && U7(o).some((e)=>k7(o[e.g][t]) > k7(o.grid[t]));
    });
    let V = others.find((e)=>b.asOf === `required` && Fj(o.asOf) && Pj(e.asOf) === Pj(o.asOf) || b.disp && o.timing && e.timing === o.timing && e.duration === o.duration && e.assisted === o.assisted);
    let H = V && (b.disp ? `There is already an entry for ${R7(V)}. Edit it instead.` : `There is already an entry for ${Jj(V.asOf)}. Edit it instead.`);
    let ee = (e)=>{
        if (!o[`${e}Per`] && o[e] !== `` && total != null && k7(o[e]) > total) {
            return `More than the ${A5(total)} people in this entry.`;
        }
        return null;
    };
    let te = [
        ...o.sepMode ? [
            `sex`,
            `age`
        ] : [],
        !o.disPer && `dis`,
        ...v7.filter((e)=>!o.cPer?.[e.id]).map((e)=>e.id)
    ].filter(Boolean);
    let ne = ()=>{
        let e = {};
        if (b.asOf === `required` && !Fj(o.asOf)) {
            e.asOf = `Enter the date of this figure.`;
        }
        if (b.disp) {
            [
                `timing`,
                `duration`,
                `assisted`
            ].forEach((t)=>{
                if (!o[t]) {
                    e[t] = `Select ${C7[t].name.toLowerCase()}.`;
                }
            });
        }
        if (o.sepMode && !o.totalUnknown && o.total === ``) {
            e.total = `Type the total from your source, or tick Number not known yet.`;
        } else if (!(o.totalUnknown || o.total !== `` || F7(o) > 0 || Object.values(o.unk).some(Boolean))) {
            e.total = `Enter the total, fill in the rows, or tick Number not known yet.`;
        }
        if (V) {
            e.dup = H;
        }
        if (geo.length > 1 && areaOver) {
            e.byArea = `More than the ${A5(total)} people in this entry.`;
        }
        let n = total != null && te.some((e)=>x7(e).reduce((acc, item)=>acc + k7(S(e).nums[item]), 0) > total);
        let r = !o.disPer && k7(S(`dis`).nums[`With disability`]) > 0 && j7(S(`dis`).types) > k7(S(`dis`).nums[`With disability`]);
        if (ee(`npl`) || ee(`gpl`) || n || r || R || z) {
            e.dims = true;
        }
        if (W7(o).some((e)=>Object.values(o.rowLines?.[e.id] || {}).flat().some((e)=>!e.v || e.n === ``))) {
            e.lines = `Each type you added needs a type and a number of people. Fill them in or remove the line.`;
        }
        setC(e);
        setFlagEmpty(true);
        if (Object.keys(e).length) {
            setTimeout(()=>document.querySelector(`#he-editor [aria-invalid="true"], #he-editor .field-error`)?.scrollIntoView({
                    block: `center`
                }), 0);
            return;
        }
        let a = {
            ...o,
            total: o.totalUnknown ? `` : o.total
        };
        if (o.disPer) {
            a.dims = a.dims.map((e)=>{
                if (e.id === `dis`) {
                    return {
                        ...e,
                        nums: {
                            "With disability": String(j7(o.disGrid))
                        },
                        types: Y7(o, `dtype`)
                    };
                }
                return e;
            });
        }
        if (o.nplPer) {
            a.npl = j7(o.nplGrid) ? String(j7(o.nplGrid)) : ``;
        }
        if (o.gplPer) {
            a.gpl = j7(o.gplGrid) ? String(j7(o.gplGrid)) : ``;
        }
        v7.filter((e)=>o.cPer?.[e.id]).forEach((e)=>{
            a.dims = a.dims.map((t)=>{
                if (t.id === e.id) {
                    return {
                        ...t,
                        nums: Y7(o, e.id)
                    };
                }
                return t;
            });
        });
        if (F) {
            setU({
                go: ()=>onSave(a),
                msg: {
                    title: `Save a date before the event started?`,
                    act: `Save anyway`,
                    body: `${Jj(o.asOf)} is before the start date in step 1 (${Jj(start)}). Check the date in your source.`
                }
            });
        } else {
            onSave(a);
        }
    };
    let UComponent = (e)=><legend className={`field-label font-medium float-left w-full`}>{e}</legend>;
    let re = v7.filter((e)=>!o.cPer?.[e.id]);
    let [ie, setIe] = _.useState(re.some((t)=>w(e0.dims.find((e)=>e.id === t.id))));
    return <section id={`he-editor`} className={`rounded-md border-2 border-accent bg-surface p-4 flex flex-col gap-6`} aria-labelledby={`he-ed-h`}><div className={`flex items-start justify-between gap-3`}><div><h3 id={`he-ed-h`} tabIndex={-1} className={`t-section outline-none`}>{e0._new ? `Add ${b.name.toLowerCase()}` : `Edit ${b.name.toLowerCase()}`}</h3><p className={`text-fg-2 mt-1`}>{b.help}</p></div><Y className={`icon-btn he-close`} aria-label={`Close without saving`} onPress={j}><VA1 className={`i`} aria-hidden={`true`}/></Y></div>{e0._new && prevs.length > 0 && <div className={`flex flex-wrap items-center gap-2`} role={`group`} aria-label={`Copy the setup`}><span className={`text-fg-2`}>{`Use the same groups as:`}</span>{prevs.map((e)=><QComponent key={e.id} variant={`secondary`} onPress={()=>M(e)}><Rk className={`i`} aria-hidden={`true`}/>{E7(e.cat).name}{E7(e.cat).multi ? `, ${R7(e).replace(/^As of /, ``)}` : ``}</QComponent>)}</div>}{b.asOf === `required` && <div className={`flex flex-col gap-2`} style={{
        maxWidth: 420
    }}><OjComponent noTime label={b.asOf === `required` ? `As of (required)` : `As of (optional)`} value={o.asOf} onChange={(e)=>y({
            asOf: e
        })} error={c.asOf}/>{b.asOf === `required` && <p className={`field-help`}>{`The date the figure is from. Today is filled in; change it if the source is older.`}</p>}{F && <p className={`he-warn`} role={`status`}>{`This is before the start date in step 1 (`}{Jj(start)}{`). Check the date.`}</p>}{V && !b.disp && <p className={`field-error`} role={`alert`}>{H}</p>}</div>}{b.disp && [
        `timing`,
        `duration`,
        `assisted`
    ].map((e)=><fieldset key={e} className={`flex flex-col gap-2`} style={{
            border: 0,
            padding: 0,
            margin: 0
        }}>{UComponent(`${C7[e].name} (required)`)}{C7[e].help && <p className={`field-help clear-left -mt-1`}>{C7[e].help}</p>}<VS aria-label={C7[e].name} value={o[e] || null} onChange={(t)=>y({
                [e]: t
            })} orientation={`horizontal`} className={`flex flex-wrap gap-x-6 gap-y-2 clear-left`} isInvalid={!!c[e]}>{C7[e].values.map((e)=><HS key={e} value={e} className={`check`}><span className={`dot`} aria-hidden={`true`}/>{e}</HS>)}</VS>{c[e] && <p className={`field-error`} role={`alert`}>{c[e]}</p>}</fieldset>)}{b.disp && <div style={{
        maxWidth: 420
    }}><OjComponent noTime label={`As of (optional)`} value={o.asOf} onChange={(e)=>y({
            asOf: e
        })} error={c.asOf}/>{F && <p className={`he-warn mt-2`} role={`status`}>{`This is before the start date in step 1 (`}{Jj(start)}{`). Check the date.`}</p>}</div>}{b.disp && V && <p className={`field-error`} role={`alert`}>{H}</p>}<div className={`flex flex-col gap-2`}><div style={{
        width: 240
    }}><Z51 label={`Total ${b.noun}`} unit={`people`} value={o.total} isDisabled={o.totalUnknown} onChange={(e)=>y({
            total: E5(e)
        })} isInvalid={!!c.total || R} error={c.total} describedBy={R ? `he-over` : undefined}/></div><Cd className={`check`} isSelected={o.totalUnknown} onChange={(totalUnknown)=>y({
            totalUnknown
        })}><span className={`box`}><Ek className={`i`} aria-hidden={`true`}/></span>{`Number not known yet`}</Cd>{o.total === `` && !o.totalUnknown && F7(o) > 0 && <p className={`tnum`} aria-live={`polite`}><span className={`text-fg-2`}>{`Sum of the rows: `}</span><strong>{A5(F7(o))}</strong></p>}<p className={`field-help`}>{o.sepMode ? `Type the total from your source.` : `Leave empty to use the sum of the rows.`}</p></div><div className={`flex flex-col gap-5`}><div><h4 className={`font-medium`}>{`Disaggregation (optional)`}</h4><p className={`field-help mt-1`}>{o.sepMode ? `Fill in each list on its own. The same people are in both lists.` : `Tick the groups your source uses. Each combination gets a row.`}</p></div>{o.sepMode ? <>{[
        `sex`,
        `age`
    ].map((e)=><div key={e} className={`flex flex-col gap-2`} role={`group`} aria-label={b7(e).name}><span className={`font-medium`}>{b7(e).name}</span><V7Component e={o} d={S(e)} total={total} upd={(t)=>C(e, t)}/></div>)}<div><QComponent variant={`link`} onPress={A}>{`My source gives sex and age together, for example women aged 0-14`}</QComponent></div></> : <>{[
        `sex`,
        `age`
    ].map((e)=>{
        let t = S(e);
        return <div key={e} className={`flex flex-col gap-2`} role={`group`} aria-label={`${b7(e).name} groups`}><span className={`field-label`}>{b7(e).name}</span><p className={`field-help`}>{e === `sex` ? `Sex not known: people your source gives no sex for.` : `Age not known: people your source gives no age for.`}</p><div className={`flex flex-wrap gap-x-6 gap-y-2`}>{b7(e).values.map((n)=><Cd key={n} className={`check`} isSelected={t.ticks.includes(n)} onChange={()=>D(e, n)}><span className={`box`}><Ek className={`i`} aria-hidden={`true`}/></span>{n}</Cd>)}</div></div>;
    })}{f && <p className={`he-warn`} role={`status`}>{f}</p>}<div className={`he-cols flex flex-col gap-2`} role={`group`} aria-label={`Does your source give these for each row?`}><span className={`field-label`}>{`Does your source give these for each row?`}</span><p className={`field-help`}>{`Ticked: a figure per row. Unticked: one figure for everyone, below the table.`}</p><div className={`flex flex-wrap gap-x-6 gap-y-2`}>{O.map((e)=><Cd key={e.key} className={`check`} isDisabled={!P7(o).length} isSelected={e.on} onChange={(t)=>k(e, t)}><span className={`box`}><Ek className={`i`} aria-hidden={`true`}/></span>{e.name}{e.custom && <span className={`text-fg-2 text-xs ml-1`}>{`(set up by your country, example)`}</span>}</Cd>)}</div>{!P7(o).length && <p className={`field-help`}>{`Tick sex or age first.`}</p>}</div>{P7(o).length > 0 ? <>{P7(o).length > 1 && <p className={`field-help`}>{`Leave a row empty if your source has no figure for it.`}</p>}<Ole e={o} set={y} flagEmpty={flagEmpty}/>{R && <p id={`he-over`} className={`field-error`} role={`alert`}>{`The rows add up to `}{A5(F7(o))}{`, more than the total of `}{A5(I)}{`.`}</p>}{B && <p className={`field-error`} role={`alert`}>{`A figure in a column is higher than the people in its row.`}</p>}{c.lines && <p className={`field-error`} role={`alert`}>{c.lines}</p>}</> : <p className={`text-fg-2`}>{`Tick at least one group to get rows to fill in.`}</p>}</>}{(!o.disPer || !o.nplPer || !o.gplPer) && <div className={`rounded-md border border-border`}><Y className={`he-disclosure`} aria-expanded={g} onPress={()=>setG((e)=>!e)}>{g ? <Ok className={`i`} aria-hidden={`true`}/> : <Mk className={`i`} aria-hidden={`true`}/>}{`Disability and poverty, for everyone in this entry (optional)`}</Y>{g && <div className={`flex flex-col gap-5 px-4 pb-4 pt-1`}>{!o.disPer && <div className={`flex flex-col gap-2`} role={`group`} aria-label={`Disability`}><span className={`font-medium`}>{`Disability`}</span><p className={`field-help`}>{`How many of the `}{total == null ? `` : A5(total)}{` people had a disability, if your source says.`}</p><V7Component e={o} d={S(`dis`)} total={total} upd={(e)=>C(`dis`, e)}/></div>}{(!o.nplPer || !o.gplPer) && <div className={`flex flex-col gap-2`} role={`group`} aria-label={`Poverty`}><span className={`font-medium`}>{`Poverty`}</span><p className={`field-help`}>{`Only the people in this entry. The same people can be below both lines; they are not added together. Leave empty if your source does not say.`}</p><div className={`flex flex-wrap gap-4`}>{!o.nplPer && <div style={{
        width: 280
    }}><Z51 label={`Below the national poverty line`} unit={`people`} value={o.npl} onChange={(e)=>y({
            npl: E5(e)
        })} isInvalid={!!ee(`npl`)} error={ee(`npl`)}/></div>}{!o.gplPer && <div style={{
        width: 280
    }}><Z51 label={`Below the international poverty line`} unit={`people`} value={o.gpl} onChange={(e)=>y({
            gpl: E5(e)
        })} isInvalid={!!ee(`gpl`)} error={ee(`gpl`)} help={`World Bank line, 2.15 US dollars a day.`}/></div>}</div></div>}</div>}</div>}{geo.length > 1 && <div className={`flex flex-col gap-2`} role={`group`} aria-labelledby={`he-geo-h`}><div><h4 id={`he-geo-h`} className={`font-medium`}>{`By geographic level (optional)`}</h4><p className={`field-help mt-1`}>{`Split the total by geographic level if your source does. People your source gives no geographic level for stay under Geographic level not known.`}</p></div><table className={`he-geo w-full`} style={{ maxWidth: 480 }}><tbody>{geo.map((a)=><tr key={a}><th scope={`row`} className={`text-left font-normal py-1 pr-4`} title={a}>{areaName(a)}</th><td className={`py-1`} style={{ width: 140 }}><Z71 label={`${areaName(a)}, number of people`} value={byArea[a] ?? ``} isInvalid={areaOver} onChange={(v)=>y({ byArea: { ...byArea, [a]: v } })}/></td></tr>)}<tr className={`he-rest`}><th scope={`row`} className={`text-left font-normal text-fg-2 py-1 pr-4`}>{`Geographic level not known`}</th><td className={`tnum text-right text-fg-2 py-1 px-3`} aria-live={`polite`}>{total == null ? `-` : areaOver ? `-` : A5(total - areaSum)}</td></tr></tbody></table>{areaOver && <p className={`field-error`} role={`alert`}>{`More than the ${A5(total)} people in this entry.`}</p>}</div>}{re.length > 0 && <div className={`rounded-md border border-border`}><Y className={`he-disclosure`} aria-expanded={ie} onPress={()=>setIe((e)=>!e)}>{ie ? <Ok className={`i`} aria-hidden={`true`}/> : <Mk className={`i`} aria-hidden={`true`}/>}{`Additional breakdown (optional)`}</Y>{ie && <div className={`flex flex-col gap-4 px-4 pb-4 pt-1`}><p className={`field-help`}>{`Set up by your country in Settings. For the whole entry; tick it above the table to enter it per row instead.`}</p>{re.map((e)=><div key={e.id} className={`flex flex-col gap-2`} role={`group`} aria-label={e.name}><div><span className={`font-medium`}>{e.name}</span><span className={`text-fg-2 text-xs ml-2`}>{`Example`}</span>{e.desc && <p className={`field-help`}>{e.desc}</p>}</div><V7Component e={o} d={S(e.id)} total={total} upd={(t)=>C(e.id, t)}/></div>)}</div>}</div>}</div><div className={`flex flex-wrap items-center justify-end gap-2 border-t border-border-subtle pt-4`}>{Object.keys(c).length > 0 && <p className={`field-error mr-auto`} role={`alert`}>{c.dup || `Some figures need fixing. They are marked in red above.`}</p>}<QComponent variant={`secondary`} onPress={j}>{`Cancel`}</QComponent><QComponent variant={`primary`} onPress={ne}>{e0._new ? `Add ${b.name.toLowerCase()}` : `Save changes`}</QComponent></div><$5 isOpen={!!u} title={u?.msg?.title || ``} body={u?.msg?.body || `The figures you entered are cleared.`} keep={`Cancel`} act={u?.msg?.act || `Continue`} onClose={()=>setU(null)} onConfirm={()=>u.go()}/></section>;
}
const Ale = ()=>{
    let e = typeof window !== "undefined" && window.matchMedia ? window.matchMedia(`(max-width: 640px)`) : null;
    let [t, setT] = _.useState(!!e?.matches);
    _.useEffect(()=>{
        if (!e) {
            return;
        }
        let t = ()=>setT(e.matches);
        e.addEventListener(`change`, t);
        return ()=>e.removeEventListener(`change`, t);
    }, []);
    return t;
};
function X7Component({ c: c_1, entries, onEdit, onRemove, readOnly, single }) {
    let o = Ale();
    let s = c_1.asOf === `required` && entries.length > 1 ? entries[entries.length - 1].id : null;
    if (o && !single && entries.length > 1) {
        let a = s ? [
            ...entries
        ].reverse() : entries;
        return <div className={`flex flex-col gap-3`}>{a.map((t)=><X7Component key={t.id} c={c_1} entries={[
                t
            ]} onEdit={onEdit} onRemove={onRemove} readOnly={readOnly} single/>)}{Q7Component(c_1, entries)}</div>;
    }
    let c = (e, t)=>{
        let n = L7(e, t);
        return x7(t.id).some((e)=>(n.nums[e] ?? ``) !== `` || n.unk[e]) || j7(t.types) > 0;
    };
    let l = y7.map((e)=>e.id).filter((e)=>e !== `sex` && e !== `age` && entries.some((t)=>!(e === `dis` && t.disPer) && !t.cPer?.[e] && t.dims.some((n)=>n.id === e && c(t, n))));
    let u = [
        `sex`,
        `age`
    ].filter((e)=>entries.some((t)=>t.sepMode && t.dims.some((n)=>n.id === e && c(t, n))));
    let d = (e, t)=>{
        let n = P7(e).find((e)=>e.join(`, `) === t);
        if (!n) {
            return {};
        }
        let r = M7(N7(e), n);
        let i = {};
        H7.filter((t)=>e[t.per] && (e[t.g][r] ?? ``) !== ``).forEach((t)=>{
            i[t.name] = A5(k7(e[t.g][r]));
        });
        Object.entries(e.rowLines || {}).forEach(([, e])=>(e[r] || []).forEach((e)=>{
                if (e.v && e.n !== ``) {
                    i[e.v] = A5(k7(e.n));
                }
            }));
        return i;
    };
    let f = entries.map((e)=>{
        let t = {};
        P7(e).forEach((n)=>{
            let r = M7(N7(e), n);
            let i = e.grid[r] ?? ``;
            let a = Object.keys(d(e, n.join(`, `))).length > 0;
            if (i !== `` || e.unk[r] || a) {
                t[n.join(`, `)] = e.unk[r] && i === `` ? `Mentioned, no number` : i === `` ? `` : A5(k7(i));
            }
        });
        return t;
    });
    let p = [
        ...new Set(f.flatMap((e)=>Object.keys(e)))
    ];
    let m = (e)=>[
            ...new Set(entries.flatMap((t)=>Object.keys(d(t, e))))
        ];
    let h = (e)=>{
        let t = I7(e);
        let n = t == null ? 0 : t - F7(e);
        if (P7(e).length && F7(e) > 0 && n > 0) {
            return A5(n);
        }
        return ``;
    };
    let g = (e, t, n, r)=>{
        let i = e.dims.find((e)=>e.id === t);
        if (!i || (t === `sex` || t === `age`) && !e.sepMode || t === `dis` && e.disPer || e.cPer?.[t]) {
            return ``;
        }
        if (r) {
            if (i.types[n] && !e.disPer) {
                return A5(k7(i.types[n]));
            }
            return ``;
        }
        if (n === S7(t)) {
            let r = I7(e);
            let a = L7(e, i);
            let o = e.combine ? k7(a.nums[n]) : 0;
            if (r == null) {
                if (o) {
                    return A5(o);
                }
                return ``;
            }
            let s = Math.max(0, r - x7(t).reduce((acc, item)=>acc + k7(a.nums[item]), 0));
            if (s === 0) {
                return ``;
            }
            if (x7(t).some((e)=>a.unk[e])) {
                return `Up to ${A5(s)}`;
            }
            return A5(s);
        }
        let a = L7(e, i);
        if (a.unk[n] && !a.nums[n]) {
            return `Mentioned, no number`;
        }
        if ((a.nums[n] ?? ``) === ``) {
            return ``;
        }
        return `${A5(k7(a.nums[n]))}${a.unk[n] ? `+` : ``}`;
    };
    let c_1_multi = c_1.multi;
    let y = <div className={`he-grid-wrap rounded-md border border-border bg-surface`}><table className={`he-grid he-effect`}><caption className={`sr-only`}>{c_1.name}</caption><thead>{c_1_multi && <tr><td/>{entries.map((e)=><th key={e.id} scope={`col`} className={`he-colhead`}>{(c_1.disp ? [
            e.timing,
            e.duration,
            e.assisted
        ].filter(Boolean) : [
            R7(e)
        ]).map((e)=><span key={e} className={`block`}>{e}</span>)}{c_1.disp && Fj(e.asOf) && <span className={`block font-normal text-fg-2`}>{`As of `}{Jj(e.asOf)}</span>}{e.id === s && <span className={`block font-normal text-fg-2`}>{`Latest`}</span>}{!readOnly && <span className={`flex justify-end gap-1 mt-2`}><Z7Component c={c_1} e={e} onEdit={onEdit} onRemove={onRemove}/></span>}</th>)}</tr>}</thead><tbody><tr className={`he-total`}><th scope={`row`}>{`Total`}</th>{entries.map((e)=><td key={e.id} className={`tnum`}><strong>{Tle(e).replace(` people`, ``)}</strong></td>)}</tr>{(()=>{ const ks = [...new Set(entries.flatMap((e)=>Object.keys(e.byArea || {}).filter((k)=>e.byArea[k] !== `` && e.byArea[k] != null)))]; if (!ks.length) return null; return <><tr className={`he-group`}><th scope={`rowgroup`} colSpan={entries.length + 1}>{`By geographic level`}</th></tr>{ks.map((k)=><tr key={k}><th scope={`row`} title={k}>{areaName(k)}</th>{entries.map((t)=><td key={t.id} className={`tnum`}>{t.byArea?.[k] === `` || t.byArea?.[k] == null ? `` : A5(k7(t.byArea[k]))}</td>)}</tr>)}<tr className={`he-rest`}><th scope={`row`}>{`Geographic level not known`}</th>{entries.map((t)=>{ const tot = I7(t); const sum = Object.values(t.byArea || {}).reduce((acc, v)=>acc + k7(v), 0); return <td key={t.id} className={`tnum`}>{tot == null || !sum ? `` : A5(tot - sum)}</td>; })}</tr></>; })()}{u.map((e)=><_.Fragment key={e}><tr className={`he-group`}><th scope={`rowgroup`} colSpan={entries.length + 1}>{b7(e).name}</th></tr>{b7(e).values.filter((n)=>entries.some((t)=>g(t, e, n) !== ``)).map((n)=><tr key={n}><th scope={`row`}>{n}</th>{entries.map((t)=><td key={t.id} className={`tnum`}>{g(t, e, n)}</td>)}</tr>)}</_.Fragment>)}{p.length > 0 && <><tr className={`he-group`}><th scope={`rowgroup`} colSpan={entries.length + 1}>{`Sex and age`}</th></tr>{p.map((e)=><_.Fragment key={e}><tr><th scope={`row`}>{e}</th>{entries.map((t, n)=><td key={t.id} className={`tnum`}>{f[n][e] || ``}</td>)}</tr>{m(e).map((n)=><tr key={n}><th scope={`row`} className={`he-sub`}>{n}</th>{entries.map((t)=><td key={t.id} className={`tnum`}>{d(t, e)[n] || ``}</td>)}</tr>)}</_.Fragment>)}{entries.some((e)=>h(e)) && <tr className={`he-rest`}><th scope={`row`}>{`Sex and age not known`}</th>{entries.map((e)=><td key={e.id} className={`tnum`}>{h(e)}</td>)}</tr>}</>}{l.filter((e)=>e === `dis`).map((e)=><_.Fragment key={e}><tr className={`he-group`}><th scope={`rowgroup`} colSpan={entries.length + 1}>{b7(e).name}</th></tr>{b7(e).values.filter((n)=>entries.some((t)=>g(t, e, n) !== ``)).map((n)=><tr key={n}><th scope={`row`}>{n}</th>{entries.map((t)=><td key={t.id} className={`tnum`}>{g(t, e, n)}</td>)}</tr>)}{e === `dis` && _7.filter((e)=>entries.some((t)=>t.dims.some((t)=>t.id === `dis` && t.types[e]))).map((n)=><tr key={n}><th scope={`row`} className={`he-sub`}>{n}</th>{entries.map((t)=><td key={t.id} className={`tnum`}>{g(t, e, n, true)}</td>)}</tr>)}</_.Fragment>)}{entries.some((e)=>e.npl && !e.nplPer || e.gpl && !e.gplPer) && <><tr className={`he-group`}><th scope={`rowgroup`} colSpan={entries.length + 1}>{`Poverty`}</th></tr>{[
        [
            `npl`,
            `Below the national poverty line`
        ],
        [
            `gpl`,
            `Below the international poverty line`
        ]
    ].filter(([e])=>entries.some((t)=>t[e] && !t[`${e}Per`])).map(([e, n])=><tr key={e}><th scope={`row`}>{n}</th>{entries.map((t)=><td key={t.id} className={`tnum`}>{t[e] && !t[`${e}Per`] ? A5(k7(t[e])) : ``}</td>)}</tr>)}</>}{l.filter((e)=>e !== `dis`).map((e)=><_.Fragment key={e}><tr className={`he-group`}><th scope={`rowgroup`} colSpan={entries.length + 1}>{b7(e).name}</th></tr>{b7(e).values.filter((n)=>entries.some((t)=>g(t, e, n) !== ``)).map((n)=><tr key={n}><th scope={`row`}>{n}</th>{entries.map((t)=><td key={t.id} className={`tnum`}>{g(t, e, n)}</td>)}</tr>)}{e === `dis` && _7.filter((e)=>entries.some((t)=>t.dims.some((t)=>t.id === `dis` && t.types[e]))).map((n)=><tr key={n}><th scope={`row`} className={`he-sub`}>{n}</th>{entries.map((t)=><td key={t.id} className={`tnum`}>{g(t, e, n, true)}</td>)}</tr>)}</_.Fragment>)}</tbody></table></div>;
    if (single) {
        return y;
    }
    return <div className={`flex flex-col gap-2`}>{y}{Q7Component(c_1, entries)}</div>;
}
function Z7Component({ c, e: e_1, onEdit, onRemove }) {
    let i = `${c.name.toLowerCase()}${c.multi ? `: ${R7(e_1)}` : ``}`;
    return <><QComponent variant={`secondary`} onPress={()=>onEdit(e_1)} aria-label={`Edit ${i}`}>{`Edit`}</QComponent><QComponent variant={`secondary`} onPress={()=>onRemove(e_1)} aria-label={`Remove ${i}`}>{`Remove`}</QComponent></>;
}
function Q7Component(e, entries) {
    let n = entries.some((e)=>e.dims.some((e)=>e.id === `dis` && (j7(e.nums) || Object.values(e.unk).some(Boolean)))) && entries.some((e)=>e.npl || e.gpl);
    let r = [
        e.disp && entries.length > 1 && `Each column is a separate situation. The same people can be in more than one, so do not add the totals.`,
        n && `Disability and poverty are counted separately: they can be the same people, or not.`
    ].filter(Boolean);
    if (r.length) {
        return <div className={`flex flex-col gap-1`}>{r.map((e)=><p key={e} className={`field-help`}>{e}</p>)}</div>;
    }
    return null;
}
function $7({ onClose, onSave, notify, org, batch, admin, reopen }) {
    let [s] = _.useState(()=>reopen?.uuid || crypto.randomUUID());
    let [c, setC] = _.useState(batch?.saved?.step ?? reopen?.step ?? 0);
    let [u, setU] = _.useState(batch?.saved?.f ?? reopen?.f ?? {
        ...U5,
        ...batch?.base || {},
        entries: [],
        files: []
    });
    let [f, setF] = _.useState({});
    let [m, setM] = _.useState(``);
    let [g, setG] = _.useState(null);
    let [y, setY] = _.useState(false);
    let [x, setX] = _.useState(false);
    let [C, setC_1] = _.useState(false);
    let [T, setT] = _.useState(false);
    let [D, setD] = _.useState(false);
    let [k, setK] = _.useState(false);
    let [j, setJ] = _.useState(null);
    let N = u.entries.find((e)=>e.id === j);
    let [P, setP] = _.useState(false);
    let I = (e)=>setU((t)=>({
                ...t,
                ...e
            }));
    let R = Sj.find((e)=>e.id === u.event[0]);
    let z = (e)=>u.entries.some((t)=>t.cat === e);
    let B = (e)=>{
        setM(``);
        setG({
            ...D7(e),
            _new: true
        });
        V(()=>document.getElementById(`he-ed-h`));
    };
    let V = (e)=>setTimeout(()=>{
            e()?.focus({
                preventScroll: false
            });
        }, 50);
    let H = (e)=>V(()=>document.getElementById(`he-sec-${e}`) || document.querySelector(`[aria-label="Add an effect"] button:not([disabled])`));
    let onSave_1 = (e)=>{
        let { _new, ...rest } = e;
        I({
            entries: _new ? [
                ...u.entries,
                rest
            ] : u.entries.map((e)=>{
                if (e.id === rest.id) {
                    return rest;
                }
                return e;
            })
        });
        setG(null);
        H(e.cat);
    };
    let te = ()=>{
        let e = V5(u);
        setF(e);
        if (e.source) {
            setTimeout(()=>document.getElementById(`source-field`)?.querySelector(`input`)?.focus(), 0);
        }
        return Object.keys(e).length === 0;
    };
    let ne = ()=>{
        if (g) {
            setM(`Add or cancel the entry you are working on first.`);
            setTimeout(()=>document.getElementById(`he-editor`)?.scrollIntoView({
                    block: `center`
                }), 0);
            return false;
        }
        if (u.entries.length) {
            setM(``);
            return true;
        }
        setM(`Add at least one effect.`);
        return false;
    };
    let U = (e)=>{
        if (e === 0) {
            return te();
        }
        return e !== 1 || ne();
    };
    let re = T7.length - 1;
    let ie = (e)=>{
        setC(e);
        if (e === re) {
            setK(false);
        }
        window.scrollTo(0, 0);
    };
    let ae = ()=>{
        if (U(c)) {
            ie(Math.min(re, c + 1));
        }
    };
    let W = ()=>ie(Math.max(0, c - 1));
    let oe = ()=>{
        if (U(c)) {
            ie(re);
        }
    };
    let se = (e)=>{
        setK(true);
        ie(e);
    };
    let ce = ()=>({
            location: u.areas.length ? u.areas[0].split(` > `).pop() : `Not set`,
            event: R ? R.name : ``,
            org,
            start: Pj(u.start) || ``,
            end: Pj(u.end) || ``,
            value: null
        });
    let le = (r, a)=>{
        batch?.keep?.({
            f: u,
            step: c
        });
        onSave?.({
            ...ce(),
            status: r,
            uuid: s,
            data: {
                ...u
            }
        });
        notify(a);
        onClose();
        window.scrollTo(0, 0);
    };
    let ue = ()=>{
        if (u.source.trim()) {
            le(`Draft`, `The human effects record was saved as a draft. Record ID ${s.slice(0, 5)}.`);
        } else {
            setC(0);
            te();
        }
    };
    let de = w7.filter((e)=>z(e.id));
    return <Er1Component locale={`en-CA`}><div className={`mx-auto w-full`} style={{
        maxWidth: 760
    }}><div className={`pt-8 pb-6`}><h1 className={`t-page-title`}>{batch ? `Record ${batch.i + 1} of ${batch.n}: Human effects` : reopen ? reopen.title : `Add human effects`}</h1><p className={`mt-1 text-fg-2`}>{`Step `}{c + 1}{` of `}{T7.length}{`: `}{T7[c]}{` (required)`}</p><p className={`mt-1 text-fg-2`}>{`Recording organization: `}<span className={`text-fg`}>{org}</span></p></div>{batch && <G5Component batch={batch} f={u} step={c} rec={ce}/>}<div className={`form-stepper pb-8`}><GAComponent label={`Add human effects steps`} steps={T7} current={c}/></div><div className={`flex flex-col gap-8`}>{c === 0 && <B5Component f={u} set={I} errs={f} setErrs={setF} evt={R} what={xle} onEvent={()=>setY(true)} onAreas={()=>setX(true)} onFootprint={(e)=>setC_1(e || true)}/>}{c === 1 && <><Kj1Component title={`Effects on people`} help={`Add what your source has figures for. Missing and Displaced can have several entries, for example one per date.`}><div className={`flex flex-wrap gap-2`} role={`group`} aria-label={`Add an effect`}>{w7.filter((e)=>e.multi || !z(e.id)).map((e)=><QComponent key={e.id} variant={`secondary`} isDisabled={!!g} onPress={()=>B(e.id)}><OA1 className={`i`} aria-hidden={`true`}/>{e.name}</QComponent>)}</div>{m && <p className={`field-error`} role={`alert`}>{m}</p>}{g && <Kle1Component key={g.id} e0={g} start={u.start} areas={u.areas} others={u.entries.filter((e)=>e.cat === g.cat && e.id !== g.id)} prevs={u.entries.filter((e)=>e.id !== g.id && e.dims.some((e)=>e.ticks.length))} onSave={onSave_1} onCancel={()=>{
        let g_cat = g.cat;
        setG(null);
        H(g_cat);
    }}/>}{de.length === 0 && !g && <p className={`text-fg-2`}>{`Nothing added yet.`}</p>}{de.map((e)=><div key={e.id} className={`flex flex-col gap-2`}>{(()=>{
            let t = A7(u.entries.filter((t)=>t.cat === e.id));
            let onEdit = (e)=>{
                setM(``);
                setG({
                    ...e
                });
                V(()=>document.getElementById(`he-ed-h`));
            };
            return <><div className={`flex items-start justify-between gap-3`}><div><h3 id={`he-sec-${e.id}`} tabIndex={-1} className={`font-medium outline-none`}>{e.name}</h3><p className={`field-help`}>{e.help}</p></div>{!e.multi && <div className={`flex gap-1 shrink-0`}><Z7Component c={e} e={t[0]} onEdit={onEdit} onRemove={(e)=>setJ(e.id)}/></div>}</div><X7Component c={e} entries={t} readOnly={!e.multi} onEdit={onEdit} onRemove={(e)=>setJ(e.id)}/></>;
        })()}</div>)}{u.entries.length > 0 && <div className={`flex flex-wrap items-center gap-3`}><QComponent variant={`secondary`} onPress={()=>setP(true)}>{`Import from spreadsheet`}</QComponent><span className={`text-fg-2`}>{`Quicker for large tables you already have in a spreadsheet.`}</span></div>}</Kj1Component><KAComponent/><Kj1Component title={`Attachments (optional)`} help={`Photos and documents that support these figures, for example a situation report.`}><VjComponent hideLabel files={u.files} onChange={(e)=>I({
            files: e
        })}/></Kj1Component></>}{c === 2 && <><WjComponent title={`Basic information`} onEdit={()=>se(0)}><HjComponent items={H5(u, R, org)}/></WjComponent><KAComponent/><WjComponent title={`Effects on people`} onEdit={()=>se(1)}><div className={`flex flex-col gap-4`}>{de.map((e)=><div key={e.id} className={`flex flex-col gap-2`}><div><h3 className={`font-medium`}>{e.name}</h3><p className={`field-help`}>{e.help}</p></div><X7Component c={e} entries={A7(u.entries.filter((t)=>t.cat === e.id))} readOnly/></div>)}</div></WjComponent><KAComponent/><WjComponent title={u.files.length ? `Attachments (${u.files.length})` : `Attachments`} onEdit={()=>se(1)}><UjComponent files={u.files}/></WjComponent></>}</div><div className={`form-actions flex flex-wrap items-center justify-between gap-3 pt-8 pb-16`}><QComponent variant={`secondary`} onPress={()=>{
        if (reopen && JSON.stringify(u) === JSON.stringify(reopen.f)) {
            return onClose();
        }
        return setT(true);
    }}>{`Cancel`}</QComponent><div className={`flex flex-wrap items-center gap-2`}>{(c < re || batch && !batch.isLast) && <QComponent variant={`secondary`} onPress={ue}>{batch ? `Save as drafts` : `Save as draft`}</QComponent>}{c > 0 ? <QComponent variant={`secondary`} onPress={W}>{`Back`}</QComponent> : batch?.i > 0 && <QComponent variant={`secondary`} onPress={()=>batch.go(batch.i - 1, {
            f: u,
            step: c
        }, ce())}>{`Back to `}{batch.names[batch.i - 1].toLowerCase()}</QComponent>}{c < re ? k ? <><QComponent variant={`secondary`} onPress={ae}>{`Next`}</QComponent><QComponent variant={`primary`} onPress={oe}>{`Back to review`}</QComponent></> : <QComponent variant={`primary`} onPress={ae}>{`Next`}</QComponent> : batch && !batch.isLast ? <QComponent variant={`primary`} onPress={()=>batch.next({
            ...ce()
        }, W5(u), {
            f: u,
            step: c
        })}>{`Next: `}{batch.nextName}</QComponent> : <QComponent variant={`primary`} onPress={()=>setD(true)}>{batch ? `Save or submit all` : `Save or submit`}</QComponent>}</div></div></div><Jj1Component single noMatch={`No event matches. You can save without one and link it later.`} isOpen={y} title={`Select disaster event`} help={`Choose the event these figures belong to.`} sources={[
        {
            items: Sj,
            groupLabel: `Disaster events`,
            addLabel: `Select disaster event`
        }
    ]} value={u.event} onClose={()=>setY(false)} onApply={(e)=>I({
            event: e.slice(0, 1)
        })}/><AjComponent isOpen={x} value={u.areas} help={`Choose the areas the figures cover.`} onClose={()=>setX(false)} onApply={(e)=>I({
            areas: e
        })}/><Mj1Component areas={u.areas} isOpen={!!C} initial={C === true ? null : C} onClose={()=>setC_1(false)} onAdd={(e)=>I({
            footprints: u.footprints.some((t)=>t.id === e.id) ? u.footprints.map((t)=>{
                if (t.id === e.id) {
                    return e;
                }
                return t;
            }) : [
                ...u.footprints,
                e
            ]
        })}/><EM1Component isOpen={D} admin={admin} noun={`record`} many={batch?.n} org={org} noDraft={reopen?.published} onClose={()=>setD(false)} onConfirm={(e, t)=>le(e === `draft` ? `Draft` : e === `submit` ? `Waiting for validation` : /publish/i.test(t) ? `Published` : `Validated`, `The human effects record was ${e === `draft` ? `saved as a draft` : e === `submit` ? `submitted for validation` : /publish/i.test(t) ? `validated and published` : `validated`}. Record ID ${s.slice(0, 5)}.`)}/><$5 isOpen={!!j} title={N ? `Remove ${E7(N.cat).name.toLowerCase()}${E7(N.cat).multi ? `, ${R7(N).replace(/^As of /, `as of `)}` : ``}?` : ``} body={`Its figures are removed from this record.`} keep={`Cancel`} act={`Remove`} onClose={()=>setJ(null)} onConfirm={()=>I({
            entries: u.entries.filter((e)=>e.id !== j)
        })}/><$5 isOpen={P} title={`Import from spreadsheet`} body={`Prototype only. As in the current system: download the template, fill in one row per combination, then upload it. The figures appear here so you can check them.`} keep={`Close`} act={`Download template`} onClose={()=>setP(false)} onConfirm={()=>notify(`Prototype only: the template would download here.`)}/><$5 isOpen={T} title={batch ? `Discard these records?` : reopen ? `Discard your changes?` : `Discard this record?`} body={batch ? `None of the records are saved unless you save them as drafts.` : reopen ? `The record stays as it was.` : `Your changes are lost unless you save them as a draft.`} keep={`Keep editing`} act={reopen ? `Discard changes` : `Discard and exit`} extra={!reopen && <QComponent variant={`secondary`} onPress={()=>{
        setT(false);
        ue();
    }}>{`Save as draft`}</QComponent>} onClose={()=>setT(false)} onConfirm={onClose}/></Er1Component>;
}
const e9 = {
    damages: `Total damage`,
    losses: `Total loss`
};
const t9 = (e)=>{
    if (e === `` || e == null) {
        return 0;
    }
    return Number(e);
};
function jle(e) {
    let e_data = e.data;
    if (e.type === `human` && e_data?.entries?.length) {
        return w7.flatMap((e)=>{
            let n = A7(e_data.entries.filter((t)=>t.cat === e.id));
            if (!n.length) {
                return [];
            }
            if (e.id === `displaced`) {
                return [
                    {
                        label: `Displaced`,
                        value: n.length === 1 ? I7(n[0]) : null,
                        note: n.length > 1 ? `${n.length} situations` : ``
                    }
                ];
            }
            let r = n[n.length - 1];
            return [
                {
                    label: e.id === `missing` ? `Missing, latest` : e.name,
                    value: I7(r),
                    note: e.id === `missing` && r.asOf ? `As of ${Jj(r.asOf)}` : ``
                }
            ];
        });
    }
    if (e9[e.type]) {
        return [
            {
                label: e9[e.type],
                value: e.value,
                unit: `USD`
            }
        ];
    }
    if (e.type === `disruptions` && e_data?.items?.length) {
        let e = e_data.items.reduce((acc, item)=>acc + t9(item.people), 0);
        return [
            {
                label: `Disruptions`,
                value: e_data.items.length
            },
            ...e ? [
                {
                    label: `People affected`,
                    value: e
                }
            ] : []
        ];
    }
    if (e.type === `noneco` && e_data?.losses?.length) {
        return [
            {
                label: `Losses recorded`,
                value: e_data.losses.length
            }
        ];
    }
    return [];
}
function Mle(e) {
    let t = e.data || {};
    let n = [];
    if (!e.event) {
        n.push(`Disaster event`);
    }
    if (!e.start) {
        n.push(`Period`);
    }
    if (!(t.areas?.length || e.location && e.location !== `Not set`)) {
        n.push(`Area`);
    }
    if (t.source === `Not stated in the report`) {
        n.push(`Source (not stated in the report)`);
    }
    if (e9[e.type] && e.value == null) {
        n.push(`Value`);
    }
    return n;
}
const n9 = (e)=>String(e || ``).replace(/\b0(\d)\b/g, `$1`);
function R91({ areas, location, full }) {
    let rRef = _.useRef(null);
    let iRef = _.useRef(null);
    let a = a9(areas, location);
    _.useEffect(()=>{
        if (!rRef.current || !a.length) {
            return;
        }
        let e = aj.default.map(rRef.current, {
            scrollWheelZoom: !!full,
            attributionControl: true
        });
        iRef.current = e;
        aj.default.tileLayer(`https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}`, {
            maxZoom: 16,
            attribution: `Tiles &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors`
        }).addTo(e);
        let fillColor = getComputedStyle(document.documentElement).getPropertyValue(`--accent`).trim() || `#2D6FA3`;
        a.forEach((n)=>aj.default.circleMarker(n, {
                radius: 8,
                color: `#fff`,
                weight: 2,
                fillColor,
                fillOpacity: 1
            }).addTo(e));
        e.fitBounds(aj.default.latLngBounds(a).pad(0.8), {
            maxZoom: full ? 11 : 9
        });
        let o = setTimeout(()=>{
            e.invalidateSize();
            e.fitBounds(aj.default.latLngBounds(a).pad(0.8), {
                maxZoom: full ? 11 : 9
            });
        }, 80);
        return ()=>{
            clearTimeout(o);
            e.remove();
        };
    }, [
        JSON.stringify(a)
    ]);
    let o = i9(areas, location);
    return <div role={`region`} aria-label={`Map of ${o}`} className={full ? `rv-map rv-map-full` : `rv-map`}><div ref={rRef} className={`h-full w-full`}/></div>;
}
var i9 = (e, location)=>{
    if (e?.length) {
        return e.map((e)=>e.split(` > `).pop()).join(`, `);
    }
    return location;
};
var a9 = (e, location)=>(e?.length ? lj(e) : oj[location] ? [
        oj[location]
    ] : (sj[location] || []).map((e)=>oj[e])).filter(Boolean);
function Nle(e) {
    let t = e.data?.entries?.find((e)=>e.cat === `deaths`);
    let n = t ? I7(t) : null;
    if (!t || !n) {
        return null;
    }
    let r = {};
    Object.entries(t.sepMode ? {} : t.grid || {}).forEach(([e, t])=>{
        let n = e.match(/sex=([^|]+)/);
        if (n && n[1] !== `Sex not known`) {
            r[n[1]] = (r[n[1]] || 0) + t9(t);
        }
    });
    if (t.sepMode) {
        let e = t.dims.find((e)=>e.id === `sex`);
        Object.entries(e?.nums || {}).forEach(([e, t])=>{
            if (e !== `Sex not known`) {
                r[e] = t9(t);
            }
        });
    }
    let i = Object.values(r).reduce((acc, item)=>acc + item, 0);
    if (!i || i / n < 0.5) {
        return null;
    }
    return [
        ...Object.entries(r).map(([k_1, t])=>({
                k: k_1,
                v: t
            })),
        ...n - i > 0 ? [
            {
                k: `Sex not known`,
                v: n - i,
                muted: true
            }
        ] : []
    ];
}
