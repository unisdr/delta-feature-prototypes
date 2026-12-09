const Lce = [
    `Jan`,
    `Feb`,
    `Mar`,
    `Apr`,
    `May`,
    `Jun`,
    `Jul`,
    `Aug`,
    `Sep`,
    `Oct`
];
[
    6,
    9,
    7,
    11,
    14,
    18,
    22,
    27,
    19,
    12
].map((e, t)=>({
        m: Lce[t],
        v: e
    }));
function Rce({ active, payload, label, unit }) {
    if (!active || !payload?.length) {
        return null;
    }
    return <div className={`chart-tip`}><div className={`text-fg-2`}>{label ?? payload[0].payload.h}</div><div className={`tnum`}>{payload[0].value}{` `}{unit}</div></div>;
}
const $8 = `Red Cross Haiti`;
const e5 = [
    `DGPC Haiti`,
    `Ministry of Interior`,
    `Red Cross Haiti`,
    `Ministry of Agriculture`,
    `Statistics Office`
];
const t5 = [
    {
        id: `Draft`,
        tone: `neutral`
    },
    {
        id: `Waiting for validation`,
        tone: `warning`
    },
    {
        id: `Needs revision`,
        tone: `critical`
    },
    {
        id: `Validated`,
        tone: `info`
    },
    {
        id: `Published`,
        tone: `positive`
    }
];
const n5 = Object.fromEntries(t5.map((e)=>[
        e.id,
        e.tone
    ]));
const r5 = [
    {
        id: `damages`,
        label: `Damages`,
        ready: true,
        text: `Physical destruction of assets such as buildings, roads and equipment.`
    },
    {
        id: `losses`,
        label: `Losses`,
        ready: true,
        text: `Economic losses such as lost income and production, and higher costs.`
    },
    {
        id: `human`,
        label: `Human effects`,
        ready: true,
        text: `Deaths, injuries, missing and displaced people, and others affected.`
    },
    {
        id: `disruptions`,
        label: `Disruptions`,
        ready: true,
        text: `Interruptions to services such as water, power, schools and transport.`
    },
    {
        id: `noneco`,
        label: `Non-economic losses`,
        ready: true,
        text: `Losses that cannot be given a market price, such as cultural sites.`
    }
];
const i5 = Object.fromEntries(r5.map((e)=>[
        e.id,
        e.label
    ]));
const zce = (e)=>{
    let t = 1016754642 + e * 2654435761;
    let n = (e)=>{
        t = Math.imul(t ^ t >>> 15, 2246822519) + e >>> 0;
        return t.toString(16).padStart(8, `0`);
    };
    let r = n(1) + n(2) + n(3) + n(4);
    return `${r.slice(0, 8)}-${r.slice(8, 12)}-4${r.slice(13, 16)}-${`89ab`[parseInt(r[16], 16) % 4]}${r.slice(17, 20)}-${r.slice(20, 32)}`;
};
const a5 = [
    [
        `damages`,
        `Les Cayes`,
        2,
        2,
        `2023-06-04`,
        `2023-06-06`,
        `Published`,
        540000
    ],
    [
        `damages`,
        `Sud`,
        2,
        1,
        `2023-06-05`,
        `2023-06-07`,
        `Validated`,
        1280000
    ],
    [
        `damages`,
        `Jacmel`,
        3,
        2,
        `2025-07-30`,
        `2025-08-01`,
        `Waiting for validation`,
        null
    ],
    [
        `damages`,
        `Petion-Ville`,
        -1,
        0,
        `2024-05-19`,
        `2024-05-19`,
        `Draft`,
        null
    ],
    [
        `damages`,
        `Nippes`,
        4,
        1,
        `2021-08-16`,
        `2021-08-20`,
        `Published`,
        2310000
    ],
    [
        `damages`,
        `Cavaillon`,
        0,
        2,
        `2016-10-04`,
        `2016-10-09`,
        `Needs revision`,
        760000
    ],
    [
        `losses`,
        `Cavaillon`,
        2,
        3,
        `2023-06-10`,
        `2023-06-30`,
        `Validated`,
        410000
    ],
    [
        `losses`,
        `Artibonite`,
        0,
        3,
        `2016-10-04`,
        `2016-11-15`,
        `Published`,
        3950000
    ],
    [
        `losses`,
        `Ouest`,
        1,
        4,
        `2021-08-14`,
        `2021-09-14`,
        `Waiting for validation`,
        880000
    ],
    [
        `losses`,
        `Gonaives`,
        -1,
        2,
        `2024-09-01`,
        `2024-09-30`,
        `Draft`,
        null
    ],
    [
        `human`,
        `Les Cayes`,
        2,
        2,
        `2023-06-04`,
        `2023-06-04`,
        `Published`,
        null
    ],
    [
        `human`,
        `Aquin`,
        2,
        2,
        `2023-06-04`,
        `2023-06-05`,
        `Validated`,
        null
    ],
    [
        `human`,
        `Sud`,
        1,
        1,
        `2021-08-14`,
        `2021-08-16`,
        `Published`,
        null
    ],
    [
        `human`,
        `Jacmel`,
        3,
        0,
        `2025-07-30`,
        `2025-07-31`,
        `Needs revision`,
        null
    ],
    [
        `human`,
        `Nord`,
        -1,
        2,
        `2025-05-14`,
        `2025-05-14`,
        `Draft`,
        null
    ],
    [
        `disruptions`,
        `Les Cayes`,
        2,
        2,
        `2023-06-04`,
        `2023-06-12`,
        `Validated`,
        null
    ],
    [
        `disruptions`,
        `Sud`,
        2,
        0,
        `2023-06-06`,
        `2023-06-20`,
        `Published`,
        null
    ],
    [
        `disruptions`,
        `Cap-Haitien`,
        -1,
        1,
        `2025-05-14`,
        `2025-05-16`,
        `Waiting for validation`,
        null
    ],
    [
        `disruptions`,
        `Ouest`,
        1,
        4,
        `2021-08-14`,
        `2021-08-28`,
        `Published`,
        null
    ],
    [
        `noneco`,
        `Jacmel`,
        3,
        2,
        `2023-06-12`,
        `2023-06-12`,
        `Validated`,
        null
    ],
    [
        `noneco`,
        `Sud`,
        0,
        0,
        `2016-10-04`,
        `2016-10-06`,
        `Published`,
        null
    ],
    [
        `noneco`,
        `Gonaives`,
        -1,
        2,
        `2018-11-06`,
        `2018-11-07`,
        `Draft`,
        null
    ]
];
const Bce = a5.map((e, t)=>({
        id: t + 1,
        type: e[0],
        location: e[1],
        event: e[2] >= 0 ? Sj[e[2]].name : ``,
        org: e5[e[3]],
        start: e[4],
        end: e[5],
        status: e[6],
        value: e[7],
        uuid: zce(t)
    }));
const o5 = (e)=>e.replace(/ /g, `\xA0`);
const s5 = (e)=>{
    if (e.start) {
        if (e.start === e.end || !e.end) {
            return o5(wj(e.start));
        }
        return `${o5(wj(e.start))}\u00A0to\u00A0${o5(wj(e.end))}`;
    }
    return `Not given`;
};
function Vce({ isOpen, initial, onClose, onContinue }) {
    let [i, setI] = _.useState([
        `damages`
    ]);
    _.useEffect(()=>{
        if (isOpen) {
            setI([]);
        }
    }, [
        isOpen
    ]);
    return <OS className={`scrim`} isOpen={isOpen} onOpenChange={(e)=>{
        if (!e) {
            onClose();
        }
    }} isDismissable={false}><ES className={`modal`} style={{
        width: `min(560px, 100%)`
    }}><P_ className={`modal-dialog`}>{({ close })=><><div className={`modal-head`}><div><Ao1 slot={`title`} className={`t-section`}>{`Add impact record`}</Ao1><p className={`mt-1 text-fg-2`}>{`Select one or more. Each type is saved as its own record.`}</p></div><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body`} style={{
            maxHeight: `min(560px, 70vh)`,
            overflow: `auto`
        }}><Bd1 aria-label={`Types of impact`} value={i} onChange={setI} className={`flex flex-col gap-2`}>{r5.map((e)=><div key={e.id} className={`rounded-md border bg-surface ${i.includes(e.id) ? `border-accent` : `border-border`}`}><Cd value={e.id} isDisabled={!e.ready} className={`check type-card items-start p-4 rounded-md`}><span className={`box mt-0.5 shrink-0`}><Ek className={`i`} aria-hidden={`true`}/></span><span className={`flex flex-col`}><span className={`font-medium`}>{e.label}</span><span className={`text-fg-2`}>{e.text}{!e.ready && ` Not in this prototype yet.`}</span></span></Cd></div>)}</Bd1></div><div className={`modal-foot`}><QComponent variant={`secondary`} onPress={close}>{`Cancel`}</QComponent><QComponent variant={`primary`} isDisabled={!i.length} onPress={()=>{
            onContinue(r5.filter((e)=>i.includes(e.id)).map((e)=>e.id));
            close();
        }}>{`Continue`}</QComponent></div></>}</P_></ES></OS>;
}
const Hce = `h-8 inline-flex shrink-0 items-center gap-1.5 px-3 pb-[2px] whitespace-nowrap bg-surface text-body text-fg outline-none cursor-default border-l border-control first:border-l-0 data-[hovered]:bg-inset data-[selected]:bg-inset data-[selected]:shadow-[inset_0_-2px_0_var(--accent)] data-[focus-visible]:outline-2 data-[focus-visible]:-outline-offset-2 data-[focus-visible]:outline-[var(--focus-ring)]`;
function C51({ label, placeholder, items, noMatch, width, onPick }) {
    let [o, setO] = _.useState(``);
    let [c, setC] = _.useState(false);
    let { contains } = F_({
        sensitivity: `base`
    });
    let dRef = _.useRef(null);
    _.useEffect(()=>{
        let e = (e)=>{
            if (dRef.current && !dRef.current.contains(e.target)) {
                setC(false);
            }
        };
        document.addEventListener(`mousedown`, e);
        return ()=>document.removeEventListener(`mousedown`, e);
    }, []);
    return <div ref={dRef} className={`relative`} style={{
        width
    }} onBlur={(e)=>{
        if (!e.currentTarget.contains(e.relatedTarget)) {
            setC(false);
        }
    }}><TrComponent inputValue={o} onInputChange={(e)=>{
        setO(e);
        setC(e !== ``);
    }} filter={contains}><JC1 aria-label={label} onClear={()=>setC(false)} onKeyDown={(e)=>{
        if (e.key === `Escape`) {
            setC(false);
        }
    }}><Od className={`input w-full`} placeholder={placeholder}/></JC1>{c && <div className={`pop-card absolute left-0 z-20 mt-1`} style={{
        minWidth: `100%`
    }}><Om aria-label={`Suggestions: ${label}`} className={`menu-list`} items={items.map((e)=>({
            id: e
        }))} onAction={(e)=>{
        onPick(String(e));
        setO(``);
        setC(false);
    }} renderEmptyState={()=><span className={`block p-2 text-fg-2`}>{noMatch}</span>}>{(e)=><Mm id={e.id} textValue={e.id} className={`menu-item`}><span className={`option-label`}>{e.id}</span></Mm>}</Om></div>}</TrComponent></div>;
}
function Uce({ value, onChange, count }) {
    let r = [
        {
            id: `all`,
            label: `All`
        },
        ...r5
    ];
    return <VC aria-label={`Type of impact`} selectedKey={value} onSelectionChange={(e)=>onChange(String(e))} className={`w-full`}><Y className={`select-trigger w-full`} data-active={value === `all` ? undefined : ``}><GC className={`sel-value`}>{()=>`Type of impact: ${r.find((t)=>t.id === value).label} (${count(value)})`}</GC><Ok className={`i chev`} aria-hidden={`true`}/></Y><Dg className={`pop`} offset={4}><div className={`pop-card`} style={{
        minWidth: `var(--trigger-width)`
    }}><Om className={`menu-list`} aria-label={`Type of impact`} items={r}>{(e)=><Mm id={e.id} textValue={e.label} className={`menu-item`}>{({ isSelected })=><><span className={`option-label`}>{e.label}{` `}<span className={`text-fg-2 tnum`}>{count(e.id)}</span></span>{isSelected && <Ek className={`i`} aria-hidden={`true`}/>}</>}</Mm>}</Om></div></Dg></VC>;
}
const l5 = `h-8 inline-flex items-center gap-1.5 px-3 pb-[2px] rounded-md border border-control bg-surface text-body text-fg cursor-default data-[hovered]:border-fg-2 data-[selected]:bg-inset focus-ring`;
function U51({ label, value, options, onChange, className = `` }) {
    return <VC aria-label={label} selectedKey={value} onSelectionChange={(e)=>onChange(String(e))} className={className}><Y className={`select-trigger w-full`}><GC className={`sel-value`}>{()=>`${label}: ${options.find((e)=>e.id === value).label}`}</GC><Ok className={`i chev`} aria-hidden={`true`}/></Y><Dg className={`pop`} offset={4}><div className={`pop-card`} style={{
        minWidth: `var(--trigger-width)`
    }}><Om className={`menu-list`} aria-label={label} items={options}>{(e)=><Mm id={e.id} textValue={e.label} className={`menu-item`}>{({ isSelected })=><><span className={`option-label`}>{e.label}</span>{isSelected && <Ek className={`i`} aria-hidden={`true`}/>}</>}</Mm>}</Om></div></Dg></VC>;
}
const Wce = [
    {
        id: `collector`,
        label: `Data collector`
    },
    {
        id: `validator`,
        label: `Data validator`
    },
    {
        id: `admin`,
        label: `Admin`
    },
    {
        id: `viewer`,
        label: `Data viewer`
    }
];
const d5 = {
    collector: (e)=>e.org === $8 && e.status === `Needs revision`,
    validator: (e)=>e.org === $8 && e.status === `Waiting for validation`,
    admin: (e)=>e.status === `Waiting for validation` || e.status === `Needs revision`,
    viewer: ()=>false
};
const f5 = {
    collector: `Data collector`,
    validator: `Data validator`,
    admin: `Admin`,
    viewer: `Data viewer`
};
const p5 = ()=>new Date().toISOString().slice(0, 10);
const m5 = (e, t)=>{
    let n = new Date(`${e}T00:00:00`);
    n.setDate(n.getDate() + t);
    return n.toISOString().slice(0, 10);
};
const h5 = {
    Draft: `Saved as a draft`,
    "Waiting for validation": `Submitted for validation`,
    Validated: `Validated`,
    Published: `Published`,
    "Needs revision": `Returned for revision`
};
function g5(e) {
    if (e.history) {
        return e.history;
    }
    let at_1 = e.end || e.start;
    if (!at_1) {
        return [];
    }
    let n = [
        {
            at: at_1,
            who: `Data collector, ${e.org}`,
            action: `Created`
        }
    ];
    if (e.status !== `Draft`) {
        n.push({
            at: m5(at_1, 2),
            who: `Data collector, ${e.org}`,
            action: `Submitted for validation`
        });
    }
    if (e.status === `Needs revision`) {
        n.push({
            at: m5(at_1, 5),
            who: `Data validator`,
            action: `Returned for revision`,
            note: `Please add the primary data source and check the totals against the report.`
        });
    }
    if ([
        `Validated`,
        `Published`
    ].includes(e.status)) {
        n.push({
            at: m5(at_1, 5),
            who: `Data validator`,
            action: `Validated`
        });
    }
    if (e.status === `Published`) {
        n.push({
            at: m5(at_1, 6),
            who: `Admin`,
            action: `Published`
        });
    }
    return n;
}
const _5 = (e, t)=>e === `admin` || e === `collector` && t.org === $8 && [
        `Draft`,
        `Needs revision`
    ].includes(t.status) || e === `validator` && t.org === $8 && [
        `Draft`,
        `Needs revision`,
        `Waiting for validation`
    ].includes(t.status);
const Gce = (e, t)=>e === `admin` || (e === `collector` || e === `validator`) && t.org === $8 && t.status === `Draft`;
const Kce = [
    {
        id: `none`,
        label: `None`
    },
    {
        id: `event`,
        label: `Disaster event`
    },
    {
        id: `type`,
        label: `Type of impact`
    },
    {
        id: `status`,
        label: `Status`
    }
];
const v5 = {
    status: 190,
    event: 250,
    location: 130,
    type: 170,
    start: 230,
    uuid: 110,
    actions: 136
};
function Qce1Component({ notify }) {
    let [t, setT] = _.useState(Bce);
    let [r, setR] = _.useState(`all`);
    let [a, setA] = _.useState([]);
    let [s, setS] = _.useState(``);
    let [l, setL] = _.useState(`All`);
    let [d, setD] = _.useState(``);
    let [p, setP] = _.useState(1);
    let [h, setH] = _.useState(25);
    let [v, setV] = _.useState({
        column: `start`,
        direction: `descending`
    });
    let [b, setB] = _.useState(null);
    let [S, setS_1] = _.useState(false);
    let [w, setW] = _.useState(null);
    let [E, setE] = _.useState(null);
    let [O, setO] = _.useState(null);
    _.useEffect(()=>{
        if (!O) {
            return;
        }
        let e = setTimeout(()=>{
            let e = document.querySelector(`main h1`);
            if (e) {
                e.tabIndex = -1;
                e.focus();
            }
        }, 0);
        return ()=>clearTimeout(e);
    }, [
        O
    ]);
    let [A, setA_1] = _.useState({});
    let MRef = _.useRef(null);
    let [N, setN] = _.useState(null);
    let [F, setF] = _.useState(`admin`);
    let [R, setR_1] = _.useState(()=>{
        try {
            return localStorage.getItem(`delta-impact-group`) || `none`;
        } catch  {
            return `none`;
        }
    });
    let B = (e)=>{
        setR_1(e);
        try {
            localStorage.setItem(`delta-impact-group`, e);
        } catch  {}
    };
    let V = F === `viewer`;
    let H = ()=>setP(1);
    let ee = V ? t.filter((e)=>e.status === `Published`) : t;
    let count = (e)=>ee.filter((t)=>e === `all` || t.type === e).length;
    let length = ee.filter(d5[F]).length;
    let U = OA(ee.filter((e)=>(r === `all` || e.type === r) && (!a.includes(`mine`) || e.org === $8) && (!a.includes(`pending`) || d5[F](e)) && (!s || e.event === s) && (l === `All` || e.status === l) && (!d || e.org === d)), v, (e, t)=>{
        if (t === `start` && !e.start) {
            return `9999`;
        }
        return e[t];
    });
    let re = Math.max(1, Math.ceil(U.length / h));
    let ie = Math.min(p, re);
    let ae = U.slice((ie - 1) * h, ie * h);
    let W = [
        s && {
            id: `ev`,
            name: `Disaster event: ${s}`
        },
        l !== `All` && {
            id: `status`,
            name: `Status: ${l}`
        },
        d && {
            id: `org`,
            name: `Organization: ${d}`
        }
    ].filter(Boolean);
    let oe = (e)=>{
        if (e === `ev`) {
            setS(``);
        }
        if (e === `status`) {
            setL(`All`);
        }
        if (e === `org`) {
            setD(``);
        }
        H();
    };
    let se = ()=>{
        setS(``);
        setL(`All`);
        setD(``);
        setA([]);
        H();
    };
    let ce = async (t)=>{
        try {
            await navigator.clipboard.writeText(t.uuid);
        } catch  {}
        notify(`UUID ${t.uuid} copied.`);
    };
    if (O) {
        let r = t.find((e)=>e.id === O.id);
        let i = r && ({
            damages: K5Component,
            human: $7,
            losses: G71,
            disruptions: I71,
            noneco: Q5Component
        })[r.type];
        if (i) {
            return Z.jsx(i, {
                org: r.org,
                admin: F === `admin` || F === `validator`,
                notify,
                reopen: {
                    uuid: r.uuid,
                    f: Rle(r),
                    step: r.type === `damages` ? 3 : 2,
                    published: r.status === `Published`,
                    title: `Edit ${i5[r.type].toLowerCase()} in ${r.location}`
                },
                onClose: ()=>{
                    setO(null);
                    if (!O.fromView) {
                        setE(null);
                    }
                },
                onSave: (e)=>setT((t)=>t.map((t)=>{
                            if (t.id === r.id) {
                                return {
                                    ...t,
                                    ...e,
                                    id: r.id,
                                    type: r.type,
                                    history: [
                                        ...g5(t),
                                        {
                                            at: p5(),
                                            who: `You (${f5[F]})`,
                                            action: e.status === t.status && e.status !== `Waiting for validation` ? `Edited` : `Edited and ${h5[e.status].charAt(0).toLowerCase()}${h5[e.status].slice(1)}`
                                        }
                                    ]
                                };
                            }
                            return t;
                        }))
            }, `edit-${r.id}`);
        }
    }
    if (E) {
        let r = t.find((e)=>e.id === E);
        if (r) {
            return <Ple r={r} role={F} onBack={()=>setE(null)} notify={notify} onEdit={()=>setO({
                    id: r.id,
                    fromView: true
                })} onDecide={(t, i, a)=>{
                setT((e)=>e.map((e)=>{
                        if (e.id === r.id) {
                            return {
                                ...e,
                                status: t,
                                history: [
                                    ...g5(e),
                                    {
                                        at: p5(),
                                        who: `You (${f5[F]})`,
                                        action: h5[t],
                                        ...a ? {
                                            note: a
                                        } : {}
                                    }
                                ]
                            };
                        }
                        return e;
                    }));
                notify(i);
            }}/>;
        }
    }
    let le = (e, t)=>{
        let r = e.map((e, n)=>({
                id: Date.now() + n,
                type: e.type,
                ...e.rec,
                uuid: t?.uuids?.[e.type] || e.rec.uuid || crypto.randomUUID(),
                ...t ? {
                    setId: t.setId,
                    setPos: t.types.indexOf(e.type),
                    setN: t.types.length
                } : {}
            }));
        setT((e)=>[
                ...r,
                ...e.filter((e)=>!t || e.setId !== t.setId)
            ]);
        setR(e.length > 1 ? `all` : e[0].type);
        return Object.fromEntries(r.map((e)=>[
                e.type,
                e.uuid
            ]));
    };
    if (w) {
        let t = w.types[w.i];
        let r = {
            damages: K5Component,
            human: $7,
            losses: G71,
            disruptions: I71,
            noneco: Q5Component
        }[t];
        let i = w.types.length;
        let isLast = w.i === i - 1;
        let o = (e, t)=>({
                ...e.saved,
                [e.i]: t
            });
        let batch = {
            i: w.i,
            n: i,
            reached: w.reached,
            names: w.types.map((e)=>i5[e]),
            base: w.base,
            saved: w.saved[w.i],
            isLast,
            nextName: isLast ? `` : i5[w.types[w.i + 1]],
            next: (e, base, n)=>setW((r)=>({
                        ...r,
                        i: r.i + 1,
                        reached: Math.max(r.reached, r.i + 2),
                        base,
                        saved: o(r, n),
                        recs: {
                            ...r.recs,
                            [r.i]: e
                        }
                    })),
            keep: (e)=>{
                MRef.current = e;
            },
            go: (e, t, n)=>{
                setW((r)=>({
                        ...r,
                        i: e,
                        saved: o(r, t),
                        recs: {
                            ...r.recs,
                            [r.i]: n
                        }
                    }));
                window.scrollTo(0, 0);
            }
        };
        let c = Object.entries(w.recs).filter(([e])=>Number(e) !== w.i && Number(e) < w.reached).map(([e, rec])=>({
                type: w.types[e],
                rec
            }));
        let l = w.types.slice(w.reached).map((e)=>i5[e]);
        let u = c.length + 1;
        let d = (e)=>{
            if (e.length > 1) {
                return `${e.slice(0, -1).join(`, `)} and ${e[e.length - 1]}`;
            }
            return e[0];
        };
        let f = [
            ...c.map((e)=>i5[e.type]),
            i5[t]
        ];
        return Z.jsx(r, {
            org: $8,
            admin: F === `admin` || F === `validator`,
            batch,
            notify: (t)=>{
                let n = (t.match(/record was (.*?)\./) || [])[1] || `saved`;
                let r = /draft/.test(n);
                if (u > 1) {
                    n = n.replace(`as a draft`, `as drafts`);
                }
                notify(`${u > 1 ? `${u} records were` : `1 record was`} ${n}: ${d(f)}.${l.length ? r ? ` ${d(l)} ${l.length > 1 ? `stay` : `stays`} in the set to fill in later.` : ` ${d(l)} ${l.length > 1 ? `were` : `was`} not started and not saved.` : ``}`);
            },
            onClose: ()=>setW(null),
            onSave: (e)=>{
                let r = [
                    ...c.map((t)=>({
                            type: t.type,
                            rec: {
                                ...t.rec,
                                status: e.status
                            }
                        })),
                    {
                        type: t,
                        rec: e
                    }
                ];
                if (e.status === `Draft`) {
                    let t = {
                        ...w,
                        saved: {
                            ...w.saved,
                            [w.i]: MRef.current
                        },
                        recs: {
                            ...w.recs,
                            [w.i]: e
                        }
                    };
                    let n = le(r, t);
                    setA_1((e)=>({
                            ...e,
                            [w.setId]: {
                                ...t,
                                uuids: {
                                    ...w.uuids,
                                    ...n
                                }
                            }
                        }));
                } else {
                    le(r, {
                        ...w,
                        setN: 0
                    });
                    setT((e)=>e.map((e)=>{
                            if (e.setId === w.setId) {
                                return {
                                    ...e,
                                    setId: undefined
                                };
                            }
                            return e;
                        }));
                    setA_1((e)=>{
                        let t = {
                            ...e
                        };
                        delete t[w.setId];
                        return t;
                    });
                }
            }
        }, w.i);
    }
    if (N === `damages`) {
        return <K5Component org={$8} admin={F === `admin` || F === `validator`} notify={notify} onClose={()=>setN(null)} onSave={(e)=>{
            setT((t)=>[
                    {
                        id: Date.now(),
                        uuid: crypto.randomUUID(),
                        type: `damages`,
                        ...e
                    },
                    ...t
                ]);
            setR(`damages`);
        }}/>;
    }
    if (N === `human`) {
        return <$7 org={$8} admin={F === `admin` || F === `validator`} notify={notify} onClose={()=>setN(null)} onSave={(e)=>{
            setT((t)=>[
                    {
                        id: Date.now(),
                        uuid: crypto.randomUUID(),
                        type: `human`,
                        ...e
                    },
                    ...t
                ]);
            setR(`human`);
        }}/>;
    }
    if (N === `losses`) {
        return <G71 org={$8} admin={F === `admin` || F === `validator`} notify={notify} onClose={()=>setN(null)} onSave={(e)=>{
            setT((t)=>[
                    {
                        id: Date.now(),
                        uuid: crypto.randomUUID(),
                        type: `losses`,
                        ...e
                    },
                    ...t
                ]);
            setR(`losses`);
        }}/>;
    }
    if (N === `disruptions`) {
        return <I71 org={$8} admin={F === `admin` || F === `validator`} notify={notify} onClose={()=>setN(null)} onSave={(e)=>{
            setT((t)=>[
                    {
                        id: Date.now(),
                        uuid: crypto.randomUUID(),
                        type: `disruptions`,
                        ...e
                    },
                    ...t
                ]);
            setR(`disruptions`);
        }}/>;
    }
    if (N === `noneco`) {
        return <Q5Component org={$8} admin={F === `admin` || F === `validator`} notify={notify} onClose={()=>setN(null)} onSave={(e)=>{
            setT((t)=>[
                    {
                        id: Date.now(),
                        uuid: crypto.randomUUID(),
                        type: `noneco`,
                        ...e
                    },
                    ...t
                ]);
            setR(`noneco`);
        }}/>;
    }
    let ue = r === `all`;
    let de = (()=>{
        if (R === `event`) {
            let e = new Map;
            U.forEach((t)=>{
                let n = t.event || ``;
                if (!e.has(n)) {
                    e.set(n, []);
                }
                e.get(n).push(t);
            });
            let t = (e)=>e.reduce((acc, item)=>{
                    if (item.start > acc) {
                        return item.start;
                    }
                    return acc;
                }, ``);
            return [
                ...e.entries()
            ].sort(([e, n], [r, i])=>{
                if (e) {
                    if (r) {
                        return t(i).localeCompare(t(n));
                    }
                    return -1;
                }
                return 1;
            }).map(([e, rows], n)=>({
                    id: `e${n}`,
                    event: e,
                    title: e || `Not linked to a disaster event`,
                    rows
                }));
        }
        if (R === `type`) {
            return r5.map((e)=>({
                    id: e.id,
                    title: e.label,
                    rows: U.filter((t)=>t.type === e.id)
                })).filter((e)=>e.rows.length);
        }
        if (R === `status`) {
            return t5.map((e, t)=>({
                    id: `s${t}`,
                    title: e.id,
                    rows: U.filter((t)=>t.status === e.id)
                })).filter((e)=>e.rows.length);
        }
        return [];
    })();
    let G = <span className={`inline-block h-8 w-8`} aria-hidden={`true`}/>;
    let FeComponent = (group)=><div className={`flex flex-wrap items-baseline gap-x-4 gap-y-1 py-1`}><span className={`font-medium`}>{R === `event` && group.event ? <QComponent variant={`link`} className={`-ml-2 font-medium`} onPress={()=>notify(`The disaster event ${group.event} opens here.`)}>{group.title}</QComponent> : R === `status` ? <XA1Component tone={n5[group.title]}>{group.title}</XA1Component> : group.title}</span><span className={`text-fg-2`}>{group.rows.length}{` `}{group.rows.length === 1 ? `record` : `records`}</span>{R === `event` && r === `all` && <span className={`flex flex-wrap gap-x-3 gap-y-1 text-fg-2`}>{r5.map((e)=>{
            let length = group.rows.filter((t)=>t.type === e.id).length;
            return <span key={e.id}>{e.label}{` `}<span className={`tnum ${length ? `text-fg font-medium` : ``}`}>{length}</span></span>;
        })}</span>}</div>;
    let PeComponent = (t, n, { hideEvent, hideType, hideStatus, fixed })=>{
        let c = {
            status: !hideStatus && !V,
            event: !hideEvent,
            type: ue && !hideType
        };
        let l = 4 + +!!c.status + +!!c.event + +!!c.type;
        let minWidth = v5.location + v5.start + v5.uuid + v5.actions + (c.status ? v5.status : 0) + (c.event ? v5.event : 0) + (c.type ? v5.type : 0);
        return <div className={`overflow-x-auto relative`}><VT1 key={JSON.stringify(c)} aria-label={n} className={`dtable dtable-static dtable-quiet imp-table`} sortDescriptor={v} onSortChange={(e)=>{
            setV(e);
            H();
        }} style={fixed ? {
            tableLayout: `fixed`,
            width: `100%`,
            minWidth
        } : undefined}><TT>{c.status && <DAComponent id={`status`} style={{
            width: v5.status
        }}>{`Status`}</DAComponent>}{c.event && <DAComponent id={`event`} style={{
            width: v5.event
        }}>{`Disaster event`}</DAComponent>}<DAComponent id={`location`} isRowHeader style={{
            width: v5.location
        }}>{`Location`}</DAComponent>{c.type && <DAComponent id={`type`} style={{
            width: v5.type
        }}>{`Type of impact`}</DAComponent>}<DAComponent id={`start`} style={{
            width: v5.start
        }}>{`Period`}</DAComponent><KT1 className={`t-th`} style={{
            width: v5.uuid
        }}>{`UUID`}</KT1><KT1 className={`t-th md:sticky md:right-0 bg-surface`} style={{
            width: v5.actions
        }}><span className={`sr-only`}>{`Actions`}</span></KT1></TT><JT1 items={t} dependencies={[
            F,
            R,
            r
        ]} renderEmptyState={()=><div className={`flex flex-col items-start gap-3 p-6 text-fg-2`}><span>{`No impact records match these filters.`}</span><QComponent variant={`secondary`} onPress={se}>{`Clear all filters`}</QComponent></div>}>{(t)=>{
            if (t.group) {
                return <PT id={t.id} className={`grp-row`}><IT colSpan={l} className={`bg-inset`}>{FeComponent(t.group)}</IT></PT>;
            }
            return <PT id={t.id}>{c.status && <IT data-label={`Status`}><XA1Component tone={n5[t.status]}>{t.status}</XA1Component></IT>}{c.event && <IT data-label={`Disaster event`}>{t.event ? <QComponent variant={`link`} className={`-ml-2`} onPress={()=>notify(`The disaster event ${t.event} opens here.`)}><span className={`block truncate`} style={{
                maxWidth: 240
            }} title={t.event}>{t.event}</span></QComponent> : <span className={`text-fg-2`}>{`Not linked`}</span>}</IT>}<IT data-label={`Location`} className={`imp-loc`}>{t.location}</IT>{c.type && <IT data-label={`Type of impact`}>{i5[t.type]}{t.setId && t.status === `Draft` && <span className={`block text-xs text-fg-2`}>{t.setPos + 1}{` of `}{t.setN}{` in a set`}</span>}</IT>}<IT data-label={`Period`} className={`tnum`}>{s5(t)}</IT><IT data-label={`UUID`}><span className={`inline-flex items-center gap-1`}><span className={`tnum`} style={{
                fontFamily: `var(--font-mono, monospace)`
            }}>{t.uuid.slice(0, 5)}</span>{!c.type && t.setId && t.status === `Draft` && <span className={`text-xs text-fg-2 ml-1`}>{t.setPos + 1}{` of `}{t.setN}{` in a set`}</span>}<WAComponent text={`Copy UUID`}><Y className={`icon-btn`} aria-label={`Copy UUID of the ${i5[t.type].toLowerCase()} record in ${t.location}`} onPress={()=>ce(t)}><Rk className={`i`} aria-hidden={`true`}/></Y></WAComponent></span></IT><IT className={`num md:sticky md:right-0 bg-surface`}><span className={`inline-flex gap-1`}><WAComponent text={`View record`}><Y className={`icon-btn`} aria-label={`View ${i5[t.type].toLowerCase()} record in ${t.location}`} onPress={()=>{
                setE(t.id);
                window.scrollTo(0, 0);
            }}><Wk className={`i`} aria-hidden={`true`}/></Y></WAComponent>{_5(F, t) ? <WAComponent text={`Edit record`}><Y className={`icon-btn`} aria-label={`Edit ${i5[t.type].toLowerCase()} record in ${t.location}`} onPress={()=>{
                if (t.setId && t.status === `Draft` && A[t.setId]) {
                    return setW({
                        ...A[t.setId],
                        i: t.setPos
                    });
                }
                return setO({
                    id: t.id
                });
            }}><NA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent> : G}{Gce(F, t) ? <WAComponent text={`Delete record`}><Y className={`icon-btn`} aria-label={`Delete ${i5[t.type].toLowerCase()} record in ${t.location}`} onPress={()=>setB(t)}><UA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent> : G}</span></IT></PT>;
        }}</JT1></VT1></div>;
    };
    let me = r === `all` ? `impact records` : `${i5[r].toLowerCase()} records`;
    return <><div className={`mt-6 flex flex-wrap items-center gap-3 rounded-md border border-dashed border-border px-3 py-2 text-fg-2`}><span>{`Prototype only. Show the page as:`}</span><U51 label={`Role`} value={F} options={Wce} onChange={(e)=>{
        setF(e);
        setA([]);
        setL(`All`);
        H();
    }}/></div><div className={`flex flex-wrap items-start justify-between gap-4 pt-6 pb-6`}><div className={`min-w-0 max-w-[640px] flex-1 basis-[320px]`}><h1 className={`t-page-title`}>{`Disaster impact`}</h1><p className={`mt-1 text-fg-2`}>{U.length === count(r) ? `${count(r)} ${me} in Haiti.` : `Showing ${U.length} of ${count(r)} ${me} in Haiti.`}</p></div>{!V && <QComponent variant={`primary`} onPress={()=>setS_1(true)}><OA1 className={`i`} aria-hidden={`true`}/>{`Add impact record`}</QComponent>}</div><div className={`flex flex-wrap items-center gap-3 pb-3`}><div className={`w-full md:hidden`}><Uce value={r} count={count} onChange={(e)=>{
        setR(e);
        H();
    }}/></div><UD aria-label={`Type of impact`} selectionMode={`single`} disallowEmptySelection selectedKeys={[
        r
    ]} onSelectionChange={(e)=>{
        setR([
            ...e
        ][0]);
        H();
    }} className={`hidden md:inline-flex max-w-full overflow-x-auto rounded-md border border-control`}>{[
        {
            id: `all`,
            label: `All`
        },
        ...r5
    ].map((e)=><GD key={e.id} id={e.id} className={Hce}>{e.label}{` `}<span className={`text-fg-2 tnum`}>{count(e.id)}</span></GD>)}</UD>{!V && <UD aria-label={`Show only`} selectionMode={`multiple`} selectedKeys={a} onSelectionChange={(e)=>{
        setA(Array.from(e));
        H();
    }} className={`inline-flex gap-2 lg:ml-auto`}><GD id={`mine`} className={l5}>{({ isSelected })=><>{isSelected && <Ek className={`i`} aria-hidden={`true`}/>}{`My records`}</>}</GD><GD id={`pending`} className={l5}>{({ isSelected })=><>{isSelected && <Ek className={`i`} aria-hidden={`true`}/>}{`Pending my action `}<span className={`text-fg-2 tnum`}>{length}</span></>}</GD></UD>}</div><div className={`flex flex-wrap items-center gap-2 pb-3`}><div className={`flex flex-wrap items-center gap-2`} role={`search`} aria-label={`Filter impact records`}><C51 label={`Filter by disaster event`} placeholder={`Search disaster event`} width={200} noMatch={`No disaster event matches.`} items={Sj.map((e)=>e.name)} onPick={(e)=>{
        setS(e);
        H();
    }}/>{!V && <EAComponent name={`Status`} label={`Status`} allLabel={`All statuses`} value={l} onChange={(e)=>{
        setL(e);
        H();
    }} options={[
        `All`,
        ...t5.map((e)=>e.id)
    ]}/>}<C51 label={`Filter by recording organization`} placeholder={`Search organization`} width={200} noMatch={`No organization matches.`} items={e5} onPick={(e)=>{
        setD(e);
        H();
    }}/></div><U51 label={`Group by`} value={R} options={Kce} onChange={(e)=>{
        B(e);
        H();
    }} className={`md:ml-auto`}/></div>{W.length > 0 && <div className={`flex flex-wrap items-center gap-2 pb-3`} role={`group`} aria-label={`Active filters`}><ZA1Component label={`Active filters`} items={W} onRemove={(e)=>e.forEach(oe)}/><QComponent variant={`ghost`} onPress={se}>{`Clear all`}</QComponent></div>}<div className={`h-1`}/>{R === `none` ? <section className={`card overflow-hidden`} aria-label={`Disaster impact records`}>{PeComponent(ae, `Disaster impact records`, {})}{U.length > 0 && <AAComponent total={U.length} page={ie} pageSize={h} onPage={setP} onPageSize={(e)=>{
        setH(e);
        H();
    }} noun={`records`}/>}</section> : <section className={`card overflow-hidden`} aria-label={`Disaster impact records`}>{PeComponent(de.flatMap((group)=>[
            {
                id: `grp-${group.id}`,
                group
            },
            ...group.rows
        ]), `Disaster impact records`, {
        hideEvent: R === `event`,
        hideType: R === `type`,
        hideStatus: R === `status`
    })}</section>}<div className={`h-16`}/><Vce isOpen={S} initial={r5.find((e)=>e.id === r && e.ready) ? r : `damages`} onClose={()=>setS_1(false)} onContinue={(e)=>{
        if (e.length > 1) {
            return setW({
                setId: crypto.randomUUID(),
                types: e,
                i: 0,
                reached: 1,
                base: null,
                saved: {},
                recs: {},
                uuids: {}
            });
        }
        return setN(e[0]);
    }}/><OS className={`scrim`} isOpen={!!b} onOpenChange={(e)=>{
        if (!e) {
            setB(null);
        }
    }}><ES className={`modal`}><P_ className={`modal-dialog`} role={`alertdialog`}>{({ close })=><><div className={`modal-head`}><Ao1 slot={`title`} className={`t-section`}>{`Delete impact record`}</Ao1><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body`}>{`The `}<strong>{b && i5[b.type].toLowerCase()}</strong>{` record for `}<strong>{b?.location}</strong>{` will be deleted. This cannot be undone.`}</div><div className={`modal-foot`}><QComponent variant={`secondary`} onPress={close}>{`Cancel`}</QComponent><QComponent variant={`destructive`} onPress={()=>{
            setT((e)=>e.filter((e)=>e.id !== b.id));
            notify(`The impact record was deleted.`);
            close();
        }}>{`Delete record`}</QComponent></div></>}</P_></ES></OS></>;
}
const y5 = [
    `Basic information`,
    `Observed damage`,
    `Value`,
    `Review and save`
];
const Jce = [
    `Required`,
    `Required`,
    `Optional`,
    `Required`
];
const Yce = {
    "Education facilities": 10,
    "Health facilities": 9,
    Dwellings: 11,
    "Roads and bridges": 13,
    "Water supply": 16,
    Electricity: 14,
    Networks: 15,
    "Farm infrastructure": 4,
    "Vessels and gear": 28,
    "Trade facilities": 7,
    Accommodation: 6,
    "Public buildings": 18,
    "Industrial buildings": 5,
    Offices: 8,
    "Heritage sites": 12,
    "Sanitation facilities": 17,
    "Natural areas": 19,
    "Government buildings": 21,
    "Emergency facilities": 23
};
const b5 = [
    [
        `Primary school`,
        `Education facilities`,
        `U`,
        30000000
    ],
    [
        `Secondary school`,
        `Education facilities`,
        `U`,
        45000000
    ],
    [
        `Hospital`,
        `Health facilities`,
        `U`,
        400000000
    ],
    [
        `Health centre`,
        `Health facilities`,
        `U`,
        25000000
    ],
    [
        `Dwelling, permanent materials`,
        `Dwellings`,
        `U`,
        3500000
    ],
    [
        `Dwelling, light materials`,
        `Dwellings`,
        `U`,
        900000
    ],
    [
        `Paved road`,
        `Roads and bridges`,
        `Kilometres (km)`,
        120000000
    ],
    [
        `Unpaved road`,
        `Roads and bridges`,
        `Kilometres (km)`,
        30000000
    ],
    [
        `Bridge`,
        `Roads and bridges`,
        `U`,
        200000000
    ],
    [
        `Water treatment plant`,
        `Water supply`,
        `U`,
        150000000
    ],
    [
        `Water distribution network`,
        `Water supply`,
        `Kilometres (km)`,
        8000000
    ],
    [
        `Power substation`,
        `Electricity`,
        `U`,
        90000000
    ],
    [
        `Distribution line`,
        `Electricity`,
        `Kilometres (km)`,
        6000000
    ],
    [
        `Mobile network tower`,
        `Networks`,
        `U`,
        20000000
    ],
    [
        `Irrigation canal`,
        `Farm infrastructure`,
        `Kilometres (km)`,
        15000000
    ],
    [
        `Grain storage facility`,
        `Farm infrastructure`,
        `U`,
        12000000
    ],
    [
        `Fishing boat`,
        `Vessels and gear`,
        `U`,
        1500000
    ],
    [
        `Market building`,
        `Trade facilities`,
        `Square metres (m²)`,
        45000
    ],
    [
        `Hotel`,
        `Accommodation`,
        `U`,
        250000000
    ],
    [
        `Community cyclone shelter`,
        `Public buildings`,
        `U`,
        40000000
    ],
    [
        `Factory`,
        `Industrial buildings`,
        `Square metres (m²)`,
        60000
    ],
    [
        `Warehouse`,
        `Industrial buildings`,
        `Square metres (m²)`,
        35000
    ],
    [
        `Office building`,
        `Offices`,
        `Square metres (m²)`,
        55000
    ],
    [
        `Historic building`,
        `Heritage sites`,
        `U`,
        null
    ],
    [
        `Museum`,
        `Heritage sites`,
        `U`,
        null
    ],
    [
        `Sewage treatment plant`,
        `Sanitation facilities`,
        `U`,
        180000000
    ],
    [
        `Public latrine`,
        `Sanitation facilities`,
        `U`,
        400000
    ],
    [
        `Mangrove forest`,
        `Natural areas`,
        `Hectares`,
        null
    ],
    [
        `Town hall`,
        `Government buildings`,
        `U`,
        35000000
    ],
    [
        `Early warning siren`,
        `Emergency facilities`,
        `U`,
        1200000
    ],
    [
        `Emergency operations centre`,
        `Emergency facilities`,
        `U`,
        60000000
    ]
].map(([e, t, n, cost], i)=>({
        id: `a${i}`,
        name: e,
        category: t,
        sector: Yce[t],
        unit: n === `U` ? `Number of units` : n,
        cost
    }));
const x5 = `HTG`;
const S5 = `Number of units`;
const Xce = [
    S5,
    `Square metres (m²)`,
    `Square kilometres (km²)`,
    `Hectares`,
    `Metres (m)`,
    `Kilometres (km)`,
    `Litres (L)`,
    `Cubic metres (m³)`,
    `Square feet (ft²)`,
    `Acres`,
    `Miles (mi)`
];
const C5 = (unit, t)=>{
    if (unit === S5) {
        if (t === 1) {
            return `unit`;
        }
        return `units`;
    }
    return unit.replace(/^.*\(/, ``).replace(`)`, ``) || unit;
};
const w5 = [
    `HTG - Haitian gourde`,
    `USD - United States dollar`,
    `EUR - Euro`
];
const Zce = [
    {
        k: `pd`,
        name: `Partially damaged`,
        cost: `repair cost`,
        costLabel: `Repair`
    },
    {
        k: `td`,
        name: `Totally destroyed`,
        cost: `replacement cost`,
        costLabel: `Replacement`
    }
];
const T5 = (e)=>{
    if (e === `` || e == null) {
        return 0;
    }
    return Number(e);
};
const E5 = (e)=>e.replace(/\D/g, ``).slice(0, 9);
const D5 = (e)=>{
    let [t, ...n] = e.replace(/[^\d.]/g, ``).split(`.`);
    return (n.length ? `${t}.${n.join(``).slice(0, 2)}` : t).slice(0, 14);
};
const O5 = (e)=>{
    if (e == null) {
        return [];
    }
    return b5.filter((t)=>t.sector === e || zj(e).includes(t.sector) || Rj(e).includes(t.sector));
};
const k5 = (e)=>[
        ...zj(e).reverse(),
        e
    ].map((e)=>Lj[e].name);
const A5 = (e)=>{
    if (Math.round(e * 100) / 100 === Math.round(e)) {
        return Math.round(e).toLocaleString(`en-GB`);
    }
    return e.toLocaleString(`en-GB`, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
};
const j5 = ()=>({
        id: `o${Date.now()}${Math.floor(Math.random() * 1000)}`,
        sector: null,
        asset: null,
        unit: S5,
        pd: ``,
        td: ``,
        note: ``,
        pdc: {
            mode: `unit`,
            unit: null,
            total: ``
        },
        tdc: {
            mode: `unit`,
            unit: null,
            total: ``
        }
    });
const M5 = (e)=>{
    if (e.asset) {
        return b5.find((t)=>t.id === e.asset);
    }
    return null;
};
const N5 = (e, t)=>{
    let n = M5(e);
    if (n && n.cost != null && t === x5) {
        return n.cost;
    }
    return null;
};
const P5 = (e, t, n)=>{
    let r = e[`${t}c`];
    if (r.unit === null) {
        if (t === `td`) {
            return N5(e, n);
        }
        return null;
    }
    if (r.unit === ``) {
        return null;
    }
    return T5(r.unit);
};
const F5 = (e, t, n)=>{
    let r = T5(e[t]);
    if (!r) {
        return null;
    }
    let i = e[`${t}c`];
    if (i.mode === `total`) {
        if (i.total === ``) {
            return null;
        }
        return T5(i.total);
    }
    let a = P5(e, t, n);
    if (a == null) {
        return null;
    }
    return r * a;
};
const Qce = (e, t)=>{
    let n = [
        `pd`,
        `td`
    ].map((n)=>F5(e, n, t)).filter((e)=>e != null);
    if (n.length) {
        return n.reduce((acc, item)=>acc + item, 0);
    }
    return null;
};
const I5 = (e)=>[
        e.sector == null ? `No sector` : Lj[e.sector].name,
        e.asset ? b5.find((t)=>t.id === e.asset).name : ``
    ].filter(Boolean).join(` - `);
const $ce = {
    power: [
        `electricity`
    ],
    electric: [
        `electricity`
    ],
    "electricity cut": [
        `electricity`
    ],
    energy: [
        `electricity`
    ],
    "water supply": [
        `water distribution`,
        `water`
    ],
    "drinking water": [
        `water distribution`
    ],
    maize: [
        `crops`
    ],
    rice: [
        `crops`
    ],
    corn: [
        `crops`
    ],
    cereal: [
        `crops`
    ],
    harvest: [
        `crops`
    ],
    farm: [
        `crops`,
        `agriculture`
    ],
    farming: [
        `crops`,
        `agriculture`
    ],
    school: [
        `education`
    ],
    schools: [
        `education`
    ],
    hotel: [
        `accommodation`
    ],
    hotels: [
        `accommodation`
    ],
    road: [
        `road transport`
    ],
    roads: [
        `road transport`
    ],
    hospital: [
        `health care`
    ],
    clinic: [
        `health care`
    ],
    fish: [
        `fishing`
    ],
    phone: [
        `telecommunication`
    ],
    internet: [
        `telecommunication`
    ]
};
function L5Component({ isOpen, title, intro, noun, placeholder, nodes, canPickBranch, value, empty, onClose, onApply }) {
    let d = _.useMemo(()=>new Map(nodes.map((e)=>[
                e.id,
                e
            ])), [
        nodes
    ]);
    let f = (e)=>{
        let t = [];
        let n = d.get(e)?.parent;
        while(n != null && n !== -1){
            t.unshift(n);
            n = d.get(n).parent;
        }
        return t;
    };
    let p = (e)=>d.get(e).kids.flatMap((e)=>[
                e,
                ...p(e)
            ]);
    let [m, setM] = _.useState(``);
    let [g, setG] = _.useState(null);
    let [y, setY] = _.useState(()=>new Set);
    _.useEffect(()=>{
        if (isOpen) {
            setM(``);
            setG(value ?? null);
            setY(new Set(value != null && d.get(value) ? f(value) : []));
        }
    }, [
        isOpen
    ]);
    let x = _.useMemo(()=>{
        let e = m.toLowerCase().trim();
        return [
            e,
            ...$ce[e] || []
        ].filter(Boolean);
    }, [
        m
    ]);
    let S = (e)=>{
        let t = d.get(e).name.toLowerCase();
        return x.some((e)=>e.split(/\s+/).every((e)=>t.includes(e)));
    };
    let C = (e)=>!m || S(e) || p(e).some(S);
    let w = (e)=>canPickBranch || !e.kids.length;
    let T = (e)=>setY((t)=>{
            let n = new Set(t);
            if (n.has(e)) {
                n.delete(e);
            } else {
                n.add(e);
            }
            return n;
        });
    let E = nodes.filter((e)=>e.parent === -1 && C(e.id));
    let D = (e, t)=>{
        if (!C(e)) {
            return null;
        }
        let n = d.get(e);
        let r = m ? true : y.has(e);
        return <li key={e}><div className={`flex items-center gap-1`} style={{
            minHeight: 32
        }}>{n.kids.length > 0 ? <Y className={`icon-btn`} style={{
            width: 28,
            height: 28
        }} aria-label={`${r ? `Hide` : `Show`} the levels in ${n.name}`} aria-expanded={r} onPress={()=>T(e)}>{r ? <Ok className={`i`} aria-hidden={`true`}/> : <Mk className={`i`} aria-hidden={`true`}/>}</Y> : <span style={{
            width: 28
        }}/>}{w(n) ? <HS value={String(e)} className={`check py-1`}><span className={`dot`} aria-hidden={`true`}/><span className={t < 2 && n.kids.length ? `font-medium` : ``} style={{
            overflowWrap: `anywhere`
        }}>{n.name}</span></HS> : <span className={`text-fg-2 ${t < 2 && n.kids.length ? `font-medium` : ``}`} style={{
            overflowWrap: `anywhere`
        }}>{n.name}</span>}</div>{r && n.kids.length > 0 && <ul className={`list-none tree-kids`}>{n.kids.map((e)=>D(e, t + 1))}</ul>}</li>;
    };
    return <OS className={`scrim`} isOpen={isOpen} onOpenChange={(e)=>{
        if (!e) {
            onClose();
        }
    }} isDismissable={false}><ES className={`modal`} style={{
        width: `min(560px, 100%)`
    }}><P_ className={`modal-dialog`}>{({ close })=><><div className={`modal-head`}><div><Ao1 slot={`title`} className={`t-section`}>{title}</Ao1><p className={`mt-1 text-fg-2`}>{intro}</p></div><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body flex flex-col gap-3`}><JC1 aria-label={`Search ${noun}s`} value={m} onChange={setM} onClear={()=>setM(``)} autoFocus><Od className={`input w-full`} placeholder={placeholder}/></JC1><VS aria-label={title} value={g == null ? null : String(g)} onChange={(e)=>setG(d.has(e) ? e : Number(e))}><ul className={`list-none rounded-md border border-border bg-surface px-2 py-1`} style={{
            maxHeight: `min(360px, 45vh)`,
            overflow: `auto`
        }}>{E.length ? E.map((e)=>D(e.id, 0)) : <li className={`p-2 text-fg-2`}>{m ? `No ${noun} matches.` : empty || `No ${noun}s here yet.`}</li>}</ul></VS></div><div className={`modal-foot flex-wrap items-center`}><span className={`mr-auto text-fg-2`} aria-live={`polite`}>{g != null && d.get(g) ? <>{`Chosen: `}<span className={`text-fg`}>{d.get(g).name}{nodes.filter((e)=>e.name === d.get(g).name).length > 1 && d.get(d.get(g).parent) ? `, in ${d.get(d.get(g).parent).name}` : ``}</span></> : `No ${noun} chosen yet.`}</span><QComponent variant={`secondary`} onPress={close}>{`Cancel`}</QComponent><QComponent variant={`primary`} isDisabled={g == null} onPress={()=>{
            onApply(g);
            close();
        }}>{`Done`}</QComponent></div></>}</P_></ES></OS>;
}
const ele = (sector)=>{
    let t = O5(sector);
    let n = [
        ...new Set(t.map((e)=>e.category))
    ];
    if (n.length === 1) {
        return t.map((e)=>({
                id: e.id,
                parent: -1,
                name: e.name,
                kids: []
            }));
    }
    return [
        ...n.map((e)=>({
                id: `cat:${e}`,
                parent: -1,
                name: e,
                kids: t.filter((t)=>t.category === e).map((e)=>e.id)
            })),
        ...t.map((e)=>({
                id: e.id,
                parent: `cat:${e.category}`,
                name: e.name,
                kids: []
            }))
    ];
};
function R5Component({ id, label, hideLabel, required, help, name, path, empty, button, onPress, onClear, isDisabled, hint, error }) {
    return <div className={`flex flex-col gap-2`} id={id}><span className={hideLabel ? `sr-only` : `field-label`}>{label}{required && <>{` `}<span className={`text-fg-2`}>{`(required)`}</span></>}</span>{help && <p className={`field-help`}>{help}</p>}{name ? <ul className={`flex flex-col rounded-md border border-border bg-surface`} aria-label={label}><li className={`flex items-center justify-between gap-3 px-4 py-3`}><span className={`flex flex-col gap-1 min-w-0`}>{path && <span className={`text-fg-2 text-xs`} style={{
        overflowWrap: `anywhere`
    }}>{path}</span>}<span className={`text-fg`} style={{
        overflowWrap: `anywhere`
    }}>{name}</span></span><Y className={`icon-btn`} aria-label={`Remove ${name}`} onPress={onClear}><VA1 className={`i`} aria-hidden={`true`}/></Y></li></ul> : null}<div className={`flex flex-wrap items-center gap-3`}><QComponent variant={`secondary`} onPress={onPress} isDisabled={isDisabled} aria-describedby={isDisabled ? `${id}-hint` : undefined}>{!name && <OA1 className={`i`} aria-hidden={`true`}/>}{button}</QComponent>{isDisabled && hint && <span id={`${id}-hint`} className={`text-fg-2`}>{hint}</span>}</div>{error && <p className={`field-error`} role={`alert`}>{error}</p>}</div>;
}
function Z51({ label, unit, value, onChange, help, isDisabled, placeholder, isInvalid, error, describedBy }) {
    return <PE aria-describedby={describedBy} className={`field`} value={value === `` || value == null ? `` : Number(value).toLocaleString(`en-GB`)} onChange={onChange} isDisabled={isDisabled} isInvalid={isInvalid}><Oa className={`field-label`}>{label}</Oa><div className={`relative`}><Od className={`input w-full tnum`} inputMode={`numeric`} placeholder={placeholder} style={{
        paddingRight: 96
    }}/><span className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-fg-2`} aria-hidden={`true`}>{unit}</span></div>{help && <So1 slot={`description`} className={`field-help`}>{help}</So1>}{error && <Gu className={`field-error`}>{error}</Gu>}</PE>;
}
function Tle1Component({ o: o_1, n: n_1, total, errs, onChange, onRemove }) {
    let [o, setO] = _.useState(false);
    let [c, setC] = _.useState(false);
    let u = (t)=>onChange({
            ...o_1,
            ...t
        });
    let d = M5(o_1);
    return <section className={`rounded-md border border-border bg-surface p-4 flex flex-col gap-4`} aria-labelledby={`obs-${o_1.id}`}><div className={`flex items-center justify-between gap-3`}><h3 id={`obs-${o_1.id}`} className={`font-medium min-w-0 truncate`}>{`Observation `}{n_1}{o_1.sector == null ? `` : `: ${I5(o_1)}`}</h3>{total > 1 && <QComponent variant={`secondary`} onPress={onRemove} aria-label={`Remove observation ${n_1}`}><UA1 className={`i`} aria-hidden={`true`}/>{`Remove`}</QComponent>}</div><R5Component id={`sector-${o_1.id}`} label={`Sector`} required empty={`No sector selected yet.`} name={o_1.sector == null ? `` : Lj[o_1.sector].name} path={o_1.sector == null ? `` : k5(o_1.sector).slice(0, -1).join(` > `)} button={o_1.sector == null ? `Select sector` : `Change sector`} onPress={()=>setO(true)} onClear={()=>u({
            sector: null,
            asset: null
        })} error={errs.sector}/><R5Component id={`asset-${o_1.id}`} label={`Asset`} required empty={`No asset selected yet.`} name={d ? d.name : ``} path={d ? d.category : ``} hint={o_1.sector == null ? `Select a sector first.` : null} button={d ? `Change asset` : `Select asset`} onPress={()=>setC(true)} onClear={()=>u({
            asset: null
        })} isDisabled={o_1.sector == null} error={errs.asset}/><fieldset className={`flex flex-col gap-3`} style={{
        border: 0,
        padding: 0,
        margin: 0
    }} disabled={!d}><legend className={`field-label font-medium float-left w-full`}>{o_1.unit === S5 ? `How many were damaged?` : `How much was damaged?`}</legend><p className={`field-help clear-left -mt-1.5`}>{o_1.unit === S5 ? `Enter the total for this asset. For example, if 50 tractors were partially damaged, enter 50 under Partially damaged. Fill in at least one.` : `Enter the total for this asset in ${C5(o_1.unit, 2)}. Fill in at least one.`}{d ? `` : ` Select an asset first.`}</p><div className={`flex flex-wrap gap-4`} id={`units-${o_1.id}`}><div className={`flex-1`} style={{
        minWidth: 200
    }}><Z51 label={`Partially damaged`} unit={C5(o_1.unit, 2)} value={o_1.pd} onChange={(e)=>u({
            pd: E5(e)
        })} help={`Can be repaired.`} isDisabled={!d}/></div><div className={`flex-1`} style={{
        minWidth: 200
    }}><Z51 label={`Totally destroyed`} unit={C5(o_1.unit, 2)} value={o_1.td} onChange={(e)=>u({
            td: E5(e)
        })} help={`Must be replaced.`} isDisabled={!d}/></div></div>{errs.units && <p className={`field-error`} role={`alert`}>{errs.units}</p>}</fieldset><PE className={`field`} value={o_1.note} onChange={(e)=>u({
            note: e
        })}><Oa className={`field-label`}>{`Description`}</Oa><ME className={`input w-full`} rows={3} style={{
        height: `auto`,
        paddingBlock: 8
    }} placeholder={`For example the name of a bridge, or what the damage looks like`}/></PE><L5Component isOpen={o} title={`Select sector`} noun={`sector`} placeholder={`Search sectors, for example housing`} nodes={Lj} canPickBranch value={o_1.sector} intro={`Choose the sector of the asset that was damaged. Use the arrow to see the levels below. If you're not sure, choose the higher level, for example Water.`} onClose={()=>setO(false)} onApply={(t)=>u({
            sector: t,
            asset: o_1.asset && O5(t).some((t)=>t.id === o_1.asset) ? o_1.asset : null
        })}/><L5Component isOpen={c} title={`Select asset`} noun={`asset`} placeholder={`Search assets, for example primary school`} nodes={ele(o_1.sector)} value={o_1.asset} intro={`Assets used in ${o_1.sector == null ? `this sector` : Lj[o_1.sector].name}. Missing from the list? An administrator can add it under Settings, Assets.`} empty={`No assets for ${o_1.sector == null ? `this sector` : Lj[o_1.sector].name} yet.`} onClose={()=>setC(false)} onApply={(asset)=>u({
            asset,
            unit: b5.find((t)=>t.id === asset).unit
        })}/></section>;
}
function Nle1Component({ o: o_1, lv, cur, onChange }) {
    let i = o_1[`${lv.k}c`];
    let a = T5(o_1[lv.k]);
    let o = F5(o_1, lv.k, cur);
    let s = P5(o_1, lv.k, cur);
    let c = lv.k === `td` && i.unit === null && N5(o_1, cur) != null;
    let l = (n)=>onChange({
            ...o_1,
            [`${lv.k}c`]: {
                ...i,
                ...n
            }
        });
    let u = C5(o_1.unit, 1);
    let d = M5(o_1);
    return <div className={`flex flex-col gap-3 border-t border-border-subtle pt-4`}><h4 className={`font-medium`}>{lv.name}{`: `}{a.toLocaleString(`en-GB`)}{` `}{C5(o_1.unit, a)}</h4>{i.mode === `unit` ? c ? <><p><span className={`text-fg-2`}>{`Replacement cost per `}{u}{`: `}</span><span className={`tnum`}>{A5(s)}{` `}{cur}</span></p><p className={`field-help`}>{`This is the standard cost set on the asset, not a figure from your source. If your source gives a cost, enter it.`}</p><div className={`flex flex-wrap items-center gap-x-4 gap-y-1`}><QComponent variant={`link`} className={`-ml-2`} onPress={()=>l({
            unit: ``
        })}>{`Enter your own cost per `}{u}</QComponent><QComponent variant={`link`} className={`-ml-2`} onPress={()=>l({
            mode: `total`,
            total: o == null ? `` : String(o)
        })}>{`Enter the total instead`}</QComponent></div></> : <><div style={{
        maxWidth: 280
    }}><EjComponent label={lv.k === `pd` ? `Estimated repair cost per ${u} (${cur})` : `Replacement cost per ${u} (${cur})`} value={i.unit ?? ``} onChange={(e)=>l({
            unit: D5(e)
        })} inputMode={`decimal`} help={lv.k === `pd` ? `Your estimate of the repair cost per ${u}.` : d && d.cost == null ? `This asset has no replacement cost yet.` : d && cur !== x5 ? `The asset cost is in ${x5}. Enter it in ${cur}.` : null}/></div><div className={`flex flex-wrap items-center gap-x-4 gap-y-1`}>{lv.k === `td` && i.unit !== null && N5(o_1, cur) != null && <QComponent variant={`link`} className={`-ml-2`} onPress={()=>l({
            unit: null
        })}>{`Use the cost set on the asset`}</QComponent>}<QComponent variant={`link`} className={`-ml-2`} onPress={()=>l({
            mode: `total`,
            total: o == null ? `` : String(o)
        })}>{`Enter the total instead`}</QComponent></div></> : <><div style={{
        maxWidth: 280
    }}><EjComponent label={`Total ${lv.cost} (${cur})`} value={i.total} onChange={(e)=>l({
            total: D5(e)
        })} inputMode={`decimal`}/></div><div><QComponent variant={`link`} className={`-ml-2`} onPress={()=>l({
            mode: `unit`
        })}>{lv.k === `td` && N5(o_1, cur) != null ? `Use the cost set on the asset` : `Use the cost per ${u} instead`}</QComponent></div></>}<p className={`tnum`} aria-live={`polite`}><span className={`text-fg-2`}>{`Subtotal: `}</span><strong>{o == null ? `Not entered yet` : `${A5(o)} ${cur}`}</strong>{i.mode === `unit` && o != null && <span className={`text-fg-2`}>{` (`}{a.toLocaleString(`en-GB`)}{` × `}{A5(s)}{`)`}</span>}</p></div>;
}
function B5Component({ f, set, errs, setErrs, evt, what, onEvent, onAreas, onFootprint }) {
    return <><Kj1Component title={`Disaster event`} help={`The event ${what.these} belong to. ${what.Plural} linked to an event count towards its totals.`}><R5Component id={`event-field`} label={`Disaster event`} hideLabel empty={`Not linked to an event yet.`} name={evt ? evt.name : ``} path={evt ? xj(evt) : ``} button={evt ? `Change disaster event` : `Select disaster event`} onPress={onEvent} onClear={()=>set({
            event: []
        })}/></Kj1Component><KAComponent/><Kj1Component title={`Dates and source`} help={`When ${what.the} happened and where the information comes from.`}><div className={`grid gap-6 md:grid-cols-2`}><OjComponent noTime label={`Start date`} value={f.start} onChange={(e)=>{
        set({
            start: e
        });
        setErrs((e)=>({
                ...e,
                start: undefined
            }));
    }} error={errs.start}/><OjComponent noTime label={`End date`} value={f.end} onChange={(e)=>{
        set({
            end: e
        });
        setErrs((e)=>({
                ...e,
                end: undefined
            }));
    }} error={errs.end}/></div><div id={`source-field`}><EjComponent label={`Primary data source`} required value={f.source} onChange={(source)=>{
        set({
            source
        });
        setErrs((e)=>({
                ...e,
                source: undefined
            }));
    }} placeholder={`For example: field survey by the civil protection office`} error={errs.source}/>{f.source !== `Not stated in the report` && <QComponent variant={`link`} className={`-ml-2`} onPress={()=>{
        set({
            source: `Not stated in the report`
        });
        setErrs((e)=>({
                ...e,
                source: undefined
            }));
    }}>{`My report does not name a source`}</QComponent>}</div></Kj1Component><KAComponent/><Kj1Component title={`Location`} help={`Where ${what.the} happened.`}><div className={`flex flex-col gap-2`}><span className={`field-label`}>{`Geographic levels`}</span><p className={`field-help`}>{`The areas affected, for example a district.`}</p>{f.areas.length > 0 && <ul className={`flex flex-col rounded-md border border-border bg-surface`} aria-label={`Selected geographic levels`}>{f.areas.map((n, r)=>{
        let i = n.split(` > `);
        return <li key={n} className={`flex items-center justify-between gap-3 px-4 py-3 ${r ? `border-t border-border-subtle` : ``}`}><span className={`flex flex-col gap-1 min-w-0`}><span className={`text-fg`} style={{
            overflowWrap: `anywhere`
        }}>{i[i.length - 1]}</span>{i.length > 1 && <span className={`text-fg-2 text-xs`} style={{
            overflowWrap: `anywhere`
        }}>{i.slice(0, -1).join(` > `)}</span>}</span><Y className={`icon-btn`} aria-label={`Remove ${n}`} onPress={()=>set({
                areas: f.areas.filter((e)=>e !== n)
            })}><VA1 className={`i`} aria-hidden={`true`}/></Y></li>;
    })}</ul>}<div><QComponent variant={`secondary`} onPress={onAreas}>{!f.areas.length && <OA1 className={`i`} aria-hidden={`true`}/>}{f.areas.length ? `Change geographic levels` : `Select geographic levels`}</QComponent></div></div><div className={`flex flex-col gap-2`}><span className={`field-label`}>{`Spatial footprint`}</span><p className={`field-help`}>{`The exact area affected, drawn on a map. Only if you have one.`}</p>{f.footprints.length > 0 && <ul className={`flex flex-col rounded-md border border-border bg-surface`} aria-label={`Spatial footprints`}>{f.footprints.map((n, r)=><li key={n.id} className={`flex items-center justify-between gap-3 px-4 py-3 ${r ? `border-t border-border-subtle` : ``}`}><span className={`flex flex-col gap-1 min-w-0`}><span className={`truncate`}>{n.title}</span>{n.summary && <span className={`text-fg-2 text-xs`}>{n.summary}</span>}</span><span className={`flex items-center gap-1 shrink-0`}><QComponent variant={`secondary`} aria-label={`Edit ${n.title}`} onPress={()=>onFootprint(n)}>{`Edit`}</QComponent><Y className={`icon-btn`} aria-label={`Remove ${n.title}`} onPress={()=>set({
                footprints: f.footprints.filter((e)=>e.id !== n.id)
            })}><VA1 className={`i`} aria-hidden={`true`}/></Y></span></li>)}</ul>}<div><QComponent variant={`secondary`} onPress={()=>onFootprint(null)}><OA1 className={`i`} aria-hidden={`true`}/>{f.footprints.length ? `Add another spatial footprint` : `Add spatial footprint`}</QComponent></div></div></Kj1Component></>;
}
const V5 = (e)=>{
    let t = {};
    if (!e.source.trim()) {
        t.source = `Enter the primary data source.`;
    }
    if (Fj(e.end) && !Fj(e.start)) {
        t.start = `Enter a start date when the end date has a value.`;
    }
    if (Fj(e.start) && Fj(e.end) && e.start.prec === e.end.prec && Pj(e.end) < Pj(e.start)) {
        t.end = `The end date cannot be before the start date.`;
    }
    [
        [
            `start`,
            e.start
        ],
        [
            `end`,
            e.end
        ]
    ].forEach(([e, n])=>{
        if (n.prec === `month` && n.year && !n.month) {
            t[e] = t[e] || `Select a month.`;
        }
        if (n.prec === `month` && n.month && !n.year) {
            t[e] = t[e] || `Enter a year.`;
        }
    });
    return t;
};
const H5 = (e, t, org)=>[
        [
            `Disaster event`,
            t && t.name || `Not linked`
        ],
        [
            `Start date`,
            Jj(e.start)
        ],
        [
            `End date`,
            Jj(e.end)
        ],
        [
            `Recording organization`,
            org
        ],
        [
            `Primary data source`,
            e.source
        ],
        [
            `Geographic levels`,
            e.areas.join(`, `)
        ],
        [
            `Spatial footprint`,
            e.footprints.map((e)=>e.title).join(`, `)
        ]
    ];
const U5 = {
    event: [],
    start: Nj,
    end: Nj,
    source: ``,
    areas: [],
    footprints: []
};
const W5 = (e)=>Object.fromEntries(Object.keys(U5).map((t)=>[
            t,
            e[t]
        ]));
function G5Component({ batch, f, step, rec }) {
    return <div className={`pb-4 text-fg-2`}><p className={`batch-line`}>{`Records in this set:`}{` `}{batch.names.map((i, a)=><span key={i}>{a > 0 && `, `}{a === batch.i ? <span className={`font-medium text-fg`}>{i}</span> : a < batch.reached ? <QComponent variant={`link`} onPress={()=>batch.go(a, {
                f,
                step
            }, rec())} aria-label={`Go to ${i.toLowerCase()}`}>{i}{a < batch.i ? ` (done)` : ``}</QComponent> : <span>{i}</span>}</span>)}</p>{batch.i > 0 && step === 0 && <p className={`text-xs mt-1`}>{`Basic information is copied from the previous record. Change it if this one differs, for example a larger area.`}</p>}{batch.isLast && step > 0 && batch.i > 0 && <p className={`text-xs mt-1`}>{`All records in this set are saved together. Select one above to check it first.`}</p>}</div>;
}
const rle = {
    the: `the damage`,
    these: `these damages`,
    Plural: `Damages`
};
