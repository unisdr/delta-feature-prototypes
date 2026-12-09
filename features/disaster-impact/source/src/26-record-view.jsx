function Ple({ r: r_1, role, onBack, onEdit, onDecide, notify }) {
    let o = r_1.data || f9(r_1.id);
    if (o && !r_1.data) {
        r_1 = {
            ...r_1,
            data: o
        };
    }
    let s = jle(r_1).filter((e)=>e.value != null || e.note);
    let c = Mle(r_1);
    let l = r_1.type === `human` ? Nle(r_1) : null;
    let u = (role === `admin` || role === `validator`) && r_1.status === `Waiting for validation`;
    let d = _5(role, r_1);
    let f = o?.areas || [];
    let p = f.length ? f.map((e)=>e.split(` > `).pop()).join(`, `) : r_1.location;
    let m = [
        [
            `Disaster event`,
            r_1.event || `Not linked`
        ],
        [
            `Period`,
            n9(s5(r_1))
        ],
        [
            `Recording organization`,
            r_1.org
        ],
        [
            `Primary data source`,
            o?.source || `Not given`
        ]
    ];
    let hRef = _.useRef(null);
    _.useEffect(()=>{
        hRef.current?.focus();
    }, []);
    let [g, setG] = _.useState(false);
    let [y, setY] = _.useState(``);
    let [x, setX] = _.useState(false);
    let [C, setC] = _.useState(false);
    let T = g5(r_1);
    let E = r_1.status === `Needs revision` ? [
        ...T
    ].reverse().find((e)=>e.action === `Returned for revision`) : null;
    let D = (...e)=>{
        onDecide(...e);
        setTimeout(()=>hRef.current?.focus(), 0);
    };
    let O = ()=>{
        if (y.trim()) {
            setG(false);
            D(`Needs revision`, `The record was returned for revision. The recording organization gets an email with your note.`, y.trim());
            setY(``);
            setX(false);
        } else {
            setX(true);
        }
    };
    let [k, setK] = _.useState(false);
    let j = a9(o?.areas || [], r_1.location).length > 0;
    return <div className={`rv`}><div className={`pt-6`}><QComponent variant={`link`} className={`-ml-2`} onPress={onBack}><Bk1 className={`i`} aria-hidden={`true`}/>{`Disaster impact`}</QComponent></div><header className={`rv-head`}><div className={`flex flex-col gap-2`}><h1 ref={hRef} tabIndex={-1} className={`t-page-title outline-none`}>{p && p !== `Not set` ? `${i5[r_1.type]} in ${p}` : i5[r_1.type]}</h1><div className={`flex flex-wrap items-center gap-3 text-fg-2`}><XA1Component tone={n5[r_1.status]}>{r_1.status}</XA1Component><span>{`UUID `}<span className={`tnum`}>{r_1.uuid.slice(0, 5)}</span></span></div></div>{(d || u) && <div className={`flex flex-wrap gap-2`}>{d && <QComponent variant={[
        `Draft`,
        `Needs revision`
    ].includes(r_1.status) && !u ? `primary` : `secondary`} onPress={onEdit}>{r_1.status === `Draft` ? `Continue editing` : `Edit`}</QComponent>}{u && <QComponent variant={`secondary`} onPress={()=>setG(true)}>{`Return for revision`}</QComponent>}{u && <QComponent variant={`primary`} onPress={()=>D(`Validated`, `The record was validated.`)}>{`Validate`}</QComponent>}</div>}</header>{role === `collector` && !d && [
        `Draft`,
        `Needs revision`
    ].includes(r_1.status) && <p className={`rv-gapnote`}>{`Only `}{r_1.org}{` can edit this record.`}</p>}<OS className={`scrim`} isOpen={g} onOpenChange={(e)=>{
        if (!e) {
            setG(false);
            setX(false);
        }
    }} isDismissable><ES className={`modal`}><P_ className={`modal-dialog`}>{({ close })=><><div className={`modal-head`}><Ao1 slot={`title`} className={`t-section`}>{`Return for revision`}</Ao1><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body flex flex-col gap-2`}><PE value={y} onChange={(e)=>{
            setY(e);
            if (e.trim()) {
                setX(false);
            }
        }} isInvalid={x} className={`field`}><Oa className={`field-label`}>{`What needs changing? (required)`}</Oa><So1 slot={`description`} className={`field-help`}>{r_1.org}{` sees this note on the record and in the email.`}</So1><ME className={`input w-full`} rows={4} style={{
            height: `auto`,
            paddingBlock: 8
        }} placeholder={`For example: the totals do not match the report on page 4`}/>{x && <span className={`field-error`}>{`Write what needs changing.`}</span>}</PE></div><div className={`modal-foot`}><QComponent variant={`secondary`} onPress={close}>{`Cancel`}</QComponent><QComponent variant={`primary`} onPress={O}>{`Return for revision`}</QComponent></div></>}</P_></ES></OS><dl className={`rv-facts`}>{m.map(([e, t])=><div key={e}><dt>{e}</dt><dd>{t}</dd></div>)}</dl>{E && <div className={`rv-return`} role={`note`}><p className={`font-medium text-fg`}>{`Returned for revision by `}{E.who}{` on `}{n9(Jj(c9(E.at)))}</p>{E.note && <p>{E.note}</p>}</div>}{c.length > 0 && <p className={`rv-gapnote`}><span className={`font-medium text-fg`}>{`Not given:`}</span>{` `}{c.join(`, `)}{`.`}{d && <>{` `}<QComponent variant={`link`} className={`rv-inline-link`} onPress={onEdit}>{`Add the missing details`}</QComponent></>}</p>}{(j || s.length > 0) && <section className={`rv-sec`} aria-labelledby={`rv-sum`}><h2 id={`rv-sum`} className={`rv-h2`}>{`Overview`}</h2><div className={j ? `rv-loc` : `rv-loc rv-loc-one`}>{j && <div className={`rv-mapbox`}><R91 areas={f} location={r_1.location}/><QComponent variant={`secondary`} className={`rv-mapbtn`} onPress={()=>setK(true)}>{`View full map`}</QComponent></div>}<div className={`rv-card`}><dl className={`rv-kv rv-sum`}>{s.map((e)=><div key={e.label}><dt>{e.label}{e.value != null && e.note && <span className={`block text-sm`}>{n9(e.note)}</span>}</dt><dd className={`rv-num tnum`}>{e.value == null ? e.note || `Not given` : `${A5(e.value)}${e.unit ? ` ${e.unit}` : ``}`}</dd></div>)}{[
        ...new Set(f.map((e)=>e.split(` > `)[0]))
    ].filter((e)=>f.some((e)=>e.includes(` > `))).map((e)=><div key={`c-${e}`}><dt>{`Country`}</dt><dd>{e}</dd></div>)}{(f.length ? f.map((e)=>e.split(` > `).pop()) : r_1.location && r_1.location !== `Not set` ? [
        r_1.location
    ] : []).map((e, t, n)=><div key={`a-${e}`}><dt>{t ? `` : n.length > 1 ? `Areas` : `Area`}</dt><dd>{e}</dd></div>)}</dl></div></div><OS className={`scrim`} isOpen={k} onOpenChange={setK} isDismissable><ES className={`modal rv-mapmodal`}><P_ className={`modal-dialog rv-mapdialog`} aria-label={`Map of ${i9(f, r_1.location)}`}>{({ close })=><><div className={`flex items-center justify-between gap-4`}><Ao1 slot={`title`} className={`t-section`}>{i9(f, r_1.location)}</Ao1><QComponent variant={`secondary`} onPress={close}>{`Close`}</QComponent></div><R91 areas={f} location={r_1.location} full/></>}</P_></ES></OS></section>}{(r_1.type === `human` ? o?.entries?.length > 0 : !!o) && <section className={`rv-sec`} aria-labelledby={`rv-what`}><h2 id={`rv-what`} className={`rv-h2`}>{`What was recorded`}</h2>{r_1.type === `human` ? <div className={`rv-cards`} style={{
        "--rv-cols": Math.min(3, Math.max(1, w7.filter((e)=>o.entries.some((t)=>t.cat === e.id)).length - +!!l))
    }}>{w7.filter((e)=>o.entries.some((t)=>t.cat === e.id)).map((e)=>{
        let es_1 = A7(o.entries.filter((t)=>t.cat === e.id));
        return <Fle key={e.id} c={e} es={es_1} extra={e.id === `deaths` && l ? <div className={`rv-sub`}><h4 className={`font-medium`}>{`By sex`}</h4><div style={{
            height: 40 * l.length
        }} role={`img`} aria-label={`Bar chart of deaths by sex: ${l.map((e)=>`${e.k} ${e.v}`).join(`, `)}`}><Rne1 width={`100%`} height={`100%`}><Ice data={l} layout={`vertical`} margin={{
            top: 0,
            right: 48,
            bottom: 0,
            left: 0
        }}><XAxis type={`number`} hide/><YAxis type={`category`} dataKey={`k`} tickLine={false} axisLine={false} width={112} tick={({ y, payload })=><text x={0} y={y} dy={5} textAnchor={`start`} fill={`var(--fg)`} fontSize={14}>{payload.value}</text>}/><P0Component content=<Rce unit={`deaths`}/> cursor={{
            fill: `var(--inset)`
        }}/><Bar dataKey={`v`} isAnimationActive={false} radius={[
            0,
            4,
            4,
            0
        ]} barSize={12}>{l.map((e)=><Cell key={e.k} fill={e.muted ? `var(--border-strong)` : `var(--accent)`}/>)}<LabelList dataKey={`v`} position={`right`} fill={`var(--fg-2)`} fontSize={12}/></Bar></Ice></Rne1></div><p className={`text-sm text-fg-2`}>{`Shown when the sex of most people is known.`}</p></div> : null}/>;
    })}</div> : <Ile type={r_1.type} d={o}/>}</section>}{role !== `viewer` && T.length > 0 && <section className={`rv-sec`} aria-labelledby={`rv-hist`}><div className={`flex items-baseline justify-between gap-4`}><h2 id={`rv-hist`} className={`rv-h3`}>{`History`}</h2>{T.length > 1 && <QComponent variant={`link`} className={`-mr-2`} aria-expanded={C} aria-controls={`rv-hist-list`} onPress={()=>setC((e)=>!e)}>{C ? `Show latest only` : `Show all ${T.length}`}</QComponent>}</div><ol id={`rv-hist-list`} className={`rv-hist`}>{(C ? [
        ...T
    ].reverse() : [
        T[T.length - 1]
    ]).map((e, t)=><li key={t}><span className={`tnum text-fg-2`}>{n9(Jj(c9(e.at)))}</span><span><span className={`text-fg`}>{e.action}</span>{` `}<span className={`text-fg-2`}>{`by `}{e.who}</span>{e.note && <span className={`block text-fg-2`}>{`"`}{e.note}{`"`}</span>}</span></li>)}</ol></section>}</div>;
}
function Fle({ c, es, extra }) {
    es.length === 1 && es[0];
    let r = es[es.length - 1]?.id;
    let i = (e)=>[
            [
                `Timing`,
                e.timing
            ],
            [
                `How long or outcome`,
                e.duration
            ],
            [
                `Assistance`,
                e.assisted
            ],
            [
                `As of`,
                Fj(e.asOf) ? n9(Jj(e.asOf)) : ``
            ]
        ].filter(([, e])=>e);
    let AComponent = (e)=>{
        let t = I7(e);
        if (t == null) {
            return <span className={`text-fg-2`}>{`Not given`}</span>;
        }
        return A5(t);
    };
    let o;
    o = c.disp ? es.map((e, n)=><dl key={e.id} className={`rv-kv${n ? ` mt-4` : ``}`}><div className={`rv-kv-total`}><dt>{es.length > 1 ? `Situation ${n + 1}` : `Total`}</dt><dd className={`tnum`}>{AComponent(e)}</dd></div>{i(e).map(([e, t])=><div key={e}><dt>{e}</dt><dd>{t}</dd></div>)}</dl>) : c.multi ? <dl className={`rv-kv`}>{[
        ...es
    ].reverse().map((e)=><div key={e.id} className={e.id === r ? `rv-kv-total` : ``}><dt>{n9(R7(e).replace(/^As of /, ``))}{e.id === r ? ` (latest)` : ``}</dt><dd className={`tnum`}>{AComponent(e)}</dd></div>)}</dl> : <X7Component c={c} entries={es} readOnly/>;
    return <div className={extra ? `rv-card rv-card-wide` : `rv-card`}><h3 className={`rv-h3`}>{c.name}</h3>{extra ? <div className={`rv-split`}><div>{o}</div>{extra}</div> : o}<p className={`rv-def`}>{c.help.replace(/ Add one entry per [^.]*\./, ``)}</p></div>;
}
const o9 = (sector)=>{
    if (sector == null) {
        return `Sector not given`;
    }
    return k5(sector).slice(-1)[0];
};
const S9Component = (e, t)=>{
    if (e === `` || e == null) {
        return <span className={`text-fg-2`}>{`Not given`}</span>;
    }
    return `${A5(Number(e))}${t ? ` ${t}` : ``}`;
};
function Ile({ type, d }) {
    let n = {
        damages: {
            title: `Damaged assets`,
            cols: [
                `Sector`,
                `Partly damaged`,
                `Destroyed`,
                `Cost`
            ],
            rows: (d.obs || []).map((e)=>[
                    o9(e.sector),
                    S9Component(e.pd),
                    S9Component(e.td),
                    S9Component((Number(e.pdc?.total) || 0) + (Number(e.tdc?.total) || 0) || ``, d.currency || `HTG`)
                ])
        },
        losses: {
            title: `Losses`,
            text: 2,
            cols: [
                `Sector`,
                `What happened`,
                `Public`,
                `Private`
            ],
            rows: (d.items || []).map((e)=>[
                    o9(e.sector),
                    e.what || `Not given`,
                    S9Component(e.pub?.total, e.currency),
                    S9Component(e.priv?.total, e.currency)
                ])
        },
        disruptions: {
            title: `Disruptions`,
            cols: [
                `Sector`,
                `Duration`,
                `People affected`,
                `Users affected`
            ],
            rows: (d.items || []).map((e)=>[
                    o9(e.sector),
                    S9Component(e.days, Number(e.days) === 1 ? `day` : `days`),
                    S9Component(e.people),
                    S9Component(e.users)
                ])
        },
        noneco: {
            title: `Losses`,
            cols: [
                `Category`,
                `What was lost`
            ],
            rows: (d.losses || []).map((e)=>[
                    e.cat ? J5.get(e.cat)?.name : `Not given`,
                    e.text || <span className={`text-fg-2`}>{`Not given`}</span>
                ])
        }
    }[type];
    if (!n || !n.rows.length) {
        return null;
    }
    let r = (e)=>{
        let t = e.map((e)=>Number(e)).filter((e)=>!Number.isNaN(e) && e);
        if (t.length) {
            return t.reduce((acc, item)=>acc + item, 0);
        }
        return ``;
    };
    let i = {
        damages: ()=>[
                `Total`,
                S9Component(r((d.obs || []).map((e)=>e.pd))),
                S9Component(r((d.obs || []).map((e)=>e.td))),
                S9Component(r((d.obs || []).map((e)=>(Number(e.pdc?.total) || 0) + (Number(e.tdc?.total) || 0))), d.currency || `HTG`)
            ],
        losses: ()=>[
                `Total`,
                ``,
                S9Component(r((d.items || []).map((e)=>e.pub?.total)), `USD`),
                S9Component(r((d.items || []).map((e)=>e.priv?.total)), `USD`)
            ],
        disruptions: ()=>[
                `Total`,
                ``,
                S9Component(r((d.items || []).map((e)=>e.people))),
                S9Component(r((d.items || []).map((e)=>e.users)))
            ]
    }[type];
    let a = n.rows.length > 1 && i ? i() : null;
    let o = a && a.slice(1).some((e)=>e && e.type !== `span`) ? a : null;
    return <div className={`rv-card`}><div className={`flex items-baseline justify-between gap-4`}><h3 className={`rv-h3`}>{n.title}</h3>{(type === `damages` || type === `losses`) && <span className={`text-sm text-fg-2`}>{n.rows.length}{` `}{n.rows.length === 1 ? `item` : `items`}</span>}</div><div className={`overflow-x-auto rv-tablewrap`} tabIndex={0} role={`region`} aria-label={n.title}><table className={`mini-table rv-table`}><thead><tr>{n.cols.map((e, t)=><th key={e} className={`t-th${t >= (n.text || 1) && n.cols.length > 2 ? ` text-right` : ``}`}>{e}</th>)}</tr></thead><tbody>{n.rows.map((e, t)=><tr key={t}>{e.map((e, t)=><td key={t} className={t >= (n.text || 1) && n.cols.length > 2 ? `tnum text-right` : ``}>{e}</td>)}</tr>)}</tbody>{o && <tfoot><tr className={`rv-total`}>{o.map((e, t)=>{
        if (t) {
            return <td key={t} className={t >= (n.text || 1) ? `tnum text-right` : ``}>{e}</td>;
        }
        return <th key={t} scope={`row`}>{e}</th>;
    })}</tr></tfoot>}</table></div><ul className={`rv-stack`} aria-label={n.title}>{n.rows.map((e, t)=><li key={t}><p className={`font-medium text-fg`}>{e[0]}</p><dl className={`rv-kv`}>{e.slice(1).map((e, t)=><div key={t}><dt>{n.cols[t + 1]}</dt><dd className={`tnum`}>{e}</dd></div>)}</dl></li>)}{o && <li><dl className={`rv-kv`}>{o.slice(1).map((e, t)=>{
        if (e) {
            return <div key={t} className={`rv-kv-total`}><dt>{`Total `}{n.cols[t + 1].toLowerCase()}</dt><dd className={`tnum`}>{e}</dd></div>;
        }
        return null;
    })}</dl></li>}</ul></div>;
}
var c9 = (day)=>({
        ...Nj,
        day
    });
const l9 = (e, t, n = {})=>({
        ...D7(e),
        total: String(t),
        ...n
    });
const Lle = (e, t, n)=>(r)=>{
        r.dims = r.dims.map((n)=>{
            if (n.id === `sex`) {
                return {
                    ...n,
                    ticks: e
                };
            }
            if (n.id === `age`) {
                return {
                    ...n,
                    ticks: t
                };
            }
            return n;
        });
        r.grid = n;
        return r;
    };
const u9 = (e)=>q5.find((t)=>t.name === e)?.id;
let d9 = null;
function f9(e) {
    if (!d9) {
        d9 = {};
        let e = [
            `DGPC situation report 3`,
            `Ministry of Public Works, rapid assessment`,
            `Chamber of agriculture, field survey`,
            `EDH and DINEPA reports`,
            `Ministry of Culture`,
            `Red Cross field team`
        ];
        a5.forEach(([r, i, , , a, , , o], n)=>{
            let s = n + 1;
            let c = (e, t)=>e + (s * 7919 + e * 31 + t * 17) % (t - e + 1);
            let l = {
                source: e[s % e.length],
                areas: [
                    `Haiti > ${i}`
                ],
                currency: `USD`
            };
            if (r === `damages`) {
                let e = o ? Math.round(o * 0.62) : null;
                let t = o ? o - e : null;
                d9[s] = {
                    ...l,
                    obs: [
                        {
                            sector: 219,
                            pd: String(c(4, 15)),
                            td: String(c(1, 4)),
                            pdc: {
                                mode: `total`,
                                total: e ? String(e) : ``
                            },
                            tdc: {
                                mode: `total`,
                                total: ``
                            }
                        },
                        {
                            sector: 53,
                            pd: String(c(20, 90)),
                            td: String(c(2, 12)),
                            pdc: {
                                mode: `total`,
                                total: t ? String(t) : ``
                            },
                            tdc: {
                                mode: `total`,
                                total: ``
                            }
                        }
                    ]
                };
            } else if (r === `losses`) {
                let e = o ? Math.round(o * 0.78) : ``;
                let t = o ? o - e : ``;
                d9[s] = {
                    ...l,
                    items: [
                        {
                            sector: 24,
                            what: `Production outputs`,
                            currency: `USD`,
                            pub: {
                                total: ``
                            },
                            priv: {
                                total: String(e)
                            }
                        },
                        {
                            sector: 141,
                            what: `Decrease in revenues`,
                            currency: `USD`,
                            pub: {
                                total: ``
                            },
                            priv: {
                                total: String(t)
                            }
                        }
                    ]
                };
            } else if (r === `human`) {
                let e = c(6, 40);
                let t = Math.floor(e * 0.15);
                let n = Math.floor(e * 0.3);
                let r = Math.floor(e * 0.1);
                let i = Math.floor(e * 0.35);
                let o = Lle([
                    `Female`,
                    `Male`
                ], [
                    `0-14`,
                    `15-64`
                ], {
                    "sex=Female|age=0-14": String(t),
                    "sex=Female|age=15-64": String(n),
                    "sex=Male|age=0-14": String(r),
                    "sex=Male|age=15-64": String(i)
                })(l9(`deaths`, e));
                let u = (e)=>{
                    let t = new Date(a);
                    t.setDate(t.getDate() + e);
                    return c9(t.toISOString().slice(0, 10));
                };
                d9[s] = {
                    ...l,
                    entries: [
                        o,
                        l9(`injured`, c(20, 140)),
                        l9(`missing`, c(10, 25), {
                            asOf: u(1)
                        }),
                        l9(`missing`, c(2, 9), {
                            asOf: u(5)
                        }),
                        l9(`displaced`, c(300, 2500), {
                            timing: `Reactive`,
                            duration: `First 10 days`,
                            assisted: `Assisted`,
                            asOf: u(2)
                        })
                    ]
                };
            } else {
                if (r === `disruptions`) {
                    d9[s] = {
                        ...l,
                        items: [
                            {
                                sector: 62,
                                days: String(c(2, 9)),
                                people: String(c(8, 40) * 1000),
                                users: String(c(10, 60) * 100)
                            },
                            {
                                sector: 305,
                                days: String(c(1, 5)),
                                people: String(c(5, 25) * 1000),
                                users: ``
                            }
                        ]
                    };
                } else if (r === `noneco`) {
                    d9[s] = {
                        ...l,
                        losses: [
                            {
                                cat: u9(`Historical monuments`),
                                text: `A historic church was partly damaged.`
                            },
                            {
                                cat: u9(`Artefacts`),
                                text: `Two community archives were lost.`
                            }
                        ]
                    };
                }
            }
        });
    }
    return d9[e] || null;
}
const p9 = (e, t)=>(e || []).map((e)=>({
            ...t(),
            ...e
        }));
function Rle(e) {
    if (e.data) {
        return e.data;
    }
    let t = f9(e.id) || {};
    let n = Sj.find((t)=>t.name === e.event);
    let r = {
        ...U5,
        ...t,
        event: n ? [
            n.id
        ] : [],
        start: e.start ? c9(e.start) : Nj,
        end: e.end ? c9(e.end) : Nj,
        files: []
    };
    if (e.type === `damages`) {
        return {
            ...r,
            obs: p9(t.obs, j5),
            noValue: false,
            currency: t.currency || w5[0],
            rate: `131.50`,
            response: [],
            assessment: [],
            declaration: []
        };
    }
    if (e.type === `losses`) {
        return {
            ...r,
            items: (t.items || []).map((e)=>{
                let t = c7(e.sector).find((t)=>t.items.some((t)=>t[0] === e.what))?.k || null;
                let n = (e)=>({
                        ...d7(),
                        ...e,
                        override: !!e?.total
                    });
                let r = e.pub?.total && e.priv?.total ? `both` : e.pub?.total ? `public` : e.priv?.total ? `private` : null;
                return {
                    ...f7(),
                    ...e,
                    kind: t,
                    who: r,
                    pub: n(e.pub),
                    priv: n(e.priv)
                };
            })
        };
    }
    if (e.type === `disruptions`) {
        return {
            ...r,
            items: p9(t.items, t7)
        };
    }
    if (e.type === `noneco`) {
        return {
            ...r,
            losses: p9(t.losses, Z5)
        };
    }
    return {
        ...r,
        entries: t.entries || []
    };
}
