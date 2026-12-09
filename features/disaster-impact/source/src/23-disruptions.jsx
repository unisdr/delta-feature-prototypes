function I71({ onClose, onSave, notify, org, batch, admin, reopen }) {
    let [s] = _.useState(()=>reopen?.uuid || crypto.randomUUID());
    let [c, setC] = _.useState(batch?.saved?.step ?? reopen?.step ?? 0);
    let [u, setU] = _.useState(batch?.saved?.f ?? reopen?.f ?? {
        ...U5,
        ...batch?.base || {},
        items: [
            t7()
        ],
        files: []
    });
    let [f, setF] = _.useState({});
    let [m, setM] = _.useState({});
    let [g, setG] = _.useState(false);
    let [y, setY] = _.useState(false);
    let [x, setX] = _.useState(false);
    let [C, setC_1] = _.useState(false);
    let [T, setT] = _.useState(false);
    let [D, setD] = _.useState(false);
    let [k, setK] = _.useState(null);
    let j = (e)=>setU((t)=>({
                ...t,
                ...e
            }));
    let M = Sj.find((e)=>e.id === u.event[0]);
    let N = ()=>{
        let e = V5(u);
        setF(e);
        if (e.source) {
            setTimeout(()=>document.getElementById(`source-field`)?.querySelector(`input`)?.focus(), 0);
        }
        return Object.keys(e).length === 0;
    };
    let P = ()=>{
        let e = {};
        let t = null;
        u.items.forEach((n)=>{
            let r = {};
            n.sector ?? (r.sector = `Select a sector.`);
            if (n.hours !== `` && Number(n.hours) > 23) {
                r.hours = `Enter 23 hours or less. Put whole days under Days.`;
            }
            if (Object.keys(r).length) {
                e[n.id] = r;
                t ||= r.sector ? `dsector-${n.id}` : `dhours-${n.id}`;
            }
        });
        setM(e);
        if (t) {
            setTimeout(()=>document.getElementById(t)?.querySelector(`button, input`)?.focus(), 0);
        }
        return Object.keys(e).length === 0;
    };
    let F = (e)=>{
        if (e === 0) {
            return N();
        }
        return e !== 1 || P();
    };
    let I = e7.length - 1;
    let R = (e)=>{
        setC(e);
        if (e === I) {
            setD(false);
        }
        window.scrollTo(0, 0);
    };
    let z = ()=>{
        if (F(c)) {
            R(Math.min(I, c + 1));
        }
    };
    let B = ()=>R(Math.max(0, c - 1));
    let V = ()=>{
        if (F(c)) {
            R(I);
        }
    };
    let H = (e)=>{
        setD(true);
        R(e);
    };
    let ee = ()=>({
            location: u.areas.length ? u.areas[0].split(` > `).pop() : `Not set`,
            event: M ? M.name : ``,
            org,
            start: Pj(u.start) || ``,
            end: Pj(u.end) || ``,
            value: null
        });
    let te = (r, a)=>{
        batch?.keep?.({
            f: u,
            step: c
        });
        onSave?.({
            ...ee(),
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
    let ne = ()=>{
        if (u.source.trim()) {
            te(`Draft`, `The disruptions record was saved as a draft. Record ID ${s.slice(0, 5)}.`);
        } else {
            setC(0);
            N();
        }
    };
    let U = (e)=>e.sector != null || e.note.trim() || e.days || e.hours || e.users || e.people || e.response.trim() || e.cost;
    return <Er1Component locale={`en-CA`}><div className={`mx-auto w-full`} style={{
        maxWidth: 760
    }}><div className={`pt-8 pb-6`}><h1 className={`t-page-title`}>{batch ? `Record ${batch.i + 1} of ${batch.n}: Disruptions` : reopen ? reopen.title : `Add disruptions`}</h1><p className={`mt-1 text-fg-2`}>{`Step `}{c + 1}{` of `}{e7.length}{`: `}{e7[c]}{` (`}{cle[c].toLowerCase()}{`)`}</p><p className={`mt-1 text-fg-2`}>{`Recording organization: `}<span className={`text-fg`}>{org}</span></p></div>{batch && <G5Component batch={batch} f={u} step={c} rec={ee}/>}<div className={`form-stepper pb-8`}><GAComponent label={`Add disruptions steps`} steps={e7} current={c}/></div><div className={`flex flex-col gap-8`}>{c === 0 && <B5Component f={u} set={j} errs={f} setErrs={setF} evt={M} what={lle} onEvent={()=>setG(true)} onAreas={()=>setY(true)} onFootprint={(e)=>setX(e || true)}/>}{c === 1 && <Kj1Component title={`Disruptions`} help={`Services that stopped working, such as water, power, schools or roads. Add one for each service. Only the sector is required.`}><div className={`flex flex-col gap-4`}>{u.items.map((e, t)=><Dle1Component key={e.id} d={e} n={t + 1} total={u.items.length} errs={m[e.id] || {}} onChange={(t)=>{
            j({
                items: u.items.map((n)=>{
                    if (n.id === e.id) {
                        return t;
                    }
                    return n;
                })
            });
            setM((t)=>({
                    ...t,
                    [e.id]: undefined
                }));
        }} onRemove={()=>{
            if (U(e)) {
                setK(e.id);
            } else {
                j({
                    items: u.items.filter((t)=>t.id !== e.id)
                });
            }
        }}/>)}</div><div><QComponent variant={`secondary`} onPress={()=>j({
            items: [
                ...u.items,
                t7()
            ]
        })}><OA1 className={`i`} aria-hidden={`true`}/>{`Add another disruption`}</QComponent></div></Kj1Component>}{c === 1 && <KAComponent/>}{c === 1 && <Kj1Component title={`Attachments (optional)`} help={`Photos and documents that show or support these disruptions, for example a report from the water utility.`}><VjComponent hideLabel files={u.files} onChange={(e)=>j({
            files: e
        })}/></Kj1Component>}{c === 2 && <><WjComponent title={`Basic information`} onEdit={()=>H(0)}><HjComponent items={H5(u, M, org)}/></WjComponent><KAComponent/><WjComponent title={`Disruptions`} onEdit={()=>H(1)}><div className={`flex flex-col gap-3`}>{u.items.map((e, t)=><div key={e.id} className={`rounded-md border border-border bg-surface px-4 py-3 flex flex-col gap-2`}><div className={`flex flex-col`}><span className={`text-fg-2 text-xs`}>{`Disruption `}{t + 1}</span><span className={`text-fg`}>{e.sector == null ? `No sector` : Lj[e.sector].name}</span>{e.note.trim() && <span className={`text-fg-2`} style={{
            overflowWrap: `anywhere`,
            whiteSpace: `pre-wrap`
        }}>{e.note}</span>}</div>{r7(e) && <p className={`field-help text-warn`}>{`People without the service is higher than total people affected, which should include them. Check the numbers. You can still save.`}</p>}<HjComponent items={[
            [
                `How long`,
                ule(e)
            ],
            [
                `People without the service`,
                e.users && `${A5(Number(e.users))} people`
            ],
            [
                `Total people affected`,
                e.people && `${A5(Number(e.people))} people`
            ],
            [
                `Actions taken`,
                e.response.trim()
            ],
            [
                `Response cost`,
                e.cost && `${A5(Number(e.cost))} ${e.currency.split(` - `)[0]}`
            ]
        ]}/></div>)}</div></WjComponent><KAComponent/><WjComponent title={u.files.length ? `Attachments (${u.files.length})` : `Attachments`} onEdit={()=>H(1)}><UjComponent files={u.files}/></WjComponent></>}</div><div className={`form-actions flex flex-wrap items-center justify-between gap-3 pt-8 pb-16`}><QComponent variant={`secondary`} onPress={()=>{
        if (reopen && JSON.stringify(u) === JSON.stringify(reopen.f)) {
            return onClose();
        }
        return setC_1(true);
    }}>{`Cancel`}</QComponent><div className={`flex flex-wrap items-center gap-2`}>{(c < I || batch && !batch.isLast) && <QComponent variant={`secondary`} onPress={ne}>{batch ? `Save as drafts` : `Save as draft`}</QComponent>}{c > 0 ? <QComponent variant={`secondary`} onPress={B}>{`Back`}</QComponent> : batch?.i > 0 && <QComponent variant={`secondary`} onPress={()=>batch.go(batch.i - 1, {
            f: u,
            step: c
        }, ee())}>{`Back to `}{batch.names[batch.i - 1].toLowerCase()}</QComponent>}{c < I ? D ? <><QComponent variant={`secondary`} onPress={z}>{`Next`}</QComponent><QComponent variant={`primary`} onPress={V}>{`Back to review`}</QComponent></> : <QComponent variant={`primary`} onPress={z}>{`Next`}</QComponent> : batch && !batch.isLast ? <QComponent variant={`primary`} onPress={()=>batch.next({
            ...ee()
        }, W5(u), {
            f: u,
            step: c
        })}>{`Next: `}{batch.nextName}</QComponent> : <QComponent variant={`primary`} onPress={()=>setT(true)}>{batch ? `Save or submit all` : `Save or submit`}</QComponent>}</div></div></div><Jj1Component single noMatch={`No event matches. You can save without one and link it later.`} isOpen={g} title={`Select disaster event`} help={`Choose the event these disruptions belong to.`} sources={[
        {
            items: Sj,
            groupLabel: `Disaster events`,
            addLabel: `Select disaster event`
        }
    ]} value={u.event} onClose={()=>setG(false)} onApply={(e)=>j({
            event: e.slice(0, 1)
        })}/><AjComponent isOpen={y} value={u.areas} help={`Choose the areas where the services were disrupted.`} onClose={()=>setY(false)} onApply={(e)=>j({
            areas: e
        })}/><Mj1Component areas={u.areas} isOpen={!!x} initial={x === true ? null : x} onClose={()=>setX(false)} onAdd={(e)=>j({
            footprints: u.footprints.some((t)=>t.id === e.id) ? u.footprints.map((t)=>{
                if (t.id === e.id) {
                    return e;
                }
                return t;
            }) : [
                ...u.footprints,
                e
            ]
        })}/><EM1Component isOpen={T} admin={admin} noun={`record`} many={batch?.n} org={org} noDraft={reopen?.published} onClose={()=>setT(false)} onConfirm={(e, t)=>te(e === `draft` ? `Draft` : e === `submit` ? `Waiting for validation` : /publish/i.test(t) ? `Published` : `Validated`, `The disruptions record was ${e === `draft` ? `saved as a draft` : e === `submit` ? `submitted for validation` : /publish/i.test(t) ? `validated and published` : `validated`}. Record ID ${s.slice(0, 5)}.`)}/><$5 isOpen={!!k} title={`Remove this disruption?`} body={`What you entered for it is lost.`} keep={`Keep disruption`} act={`Remove disruption`} onClose={()=>setK(null)} onConfirm={()=>j({
            items: u.items.filter((e)=>e.id !== k)
        })}/><$5 isOpen={C} title={batch ? `Discard these records?` : reopen ? `Discard your changes?` : `Discard this record?`} body={batch ? `None of the records are saved unless you save them as drafts.` : reopen ? `The record stays as it was.` : `Your changes are lost unless you save them as a draft.`} keep={`Keep editing`} act={reopen ? `Discard changes` : `Discard and exit`} extra={!reopen && <QComponent variant={`secondary`} onPress={()=>{
        setC_1(false);
        ne();
    }}>{`Save as draft`}</QComponent>} onClose={()=>setC_1(false)} onConfirm={onClose}/></Er1Component>;
}
const a7 = [
    {
        k: `infrastructure_temporary`,
        name: `Temporary measures to keep services or production going`,
        desc: `Extra costs or lost income from temporary solutions that keep a service or business running, for example a generator or a temporary bridge.`,
        items: [
            [
                `Increase in expenditure`
            ],
            [
                `Decrease in revenues`
            ],
            [
                `Cost incurred but not assessed`
            ]
        ]
    },
    {
        k: `production_losses`,
        name: `Production losses`,
        desc: `Lost harvest, livestock or catch, and lost inputs such as seed or feed.`,
        agri: true,
        items: [
            [
                `Production inputs`
            ],
            [
                `Production outputs`
            ]
        ]
    },
    {
        k: `production_service_delivery_and_availability`,
        name: `Production, service delivery and access to goods and services`,
        desc: `Lost sales, lower output or higher running costs of businesses and services.`,
        items: [
            [
                `Increase in expenditure`
            ],
            [
                `Decrease in revenues`
            ],
            [
                `Access made more difficult`
            ],
            [
                `Availability decreased`
            ]
        ]
    },
    {
        k: `governance_and_decision_making`,
        name: `Governance and decision-making`,
        desc: `Extra costs or lost income of government bodies, or government work held up.`,
        items: [
            [
                `Increase in expenditure`
            ],
            [
                `Decrease in revenues`
            ],
            [
                `Governance processes made more difficult`
            ]
        ]
    },
    {
        k: `risk_and_vulnerabilities`,
        name: `Risks and vulnerabilities`,
        desc: `Costs to reduce new risks after the disaster, or lost income from protection such as insurance.`,
        items: [
            [
                `Increase in expenditure to address risks`
            ],
            [
                `Decrease in revenue from risk protection`
            ],
            [
                `Risks and vulnerabilities increased`
            ]
        ]
    },
    {
        k: `employment_and_livelihoods_losses`,
        name: `Employment and livelihoods`,
        desc: `Work days, jobs and livelihoods lost.`,
        items: [
            [
                `Work days lost`,
                `Days`
            ],
            [
                `Workers who lost their jobs`,
                S5
            ],
            [
                `Workers who lost their jobs permanently`,
                S5,
                true
            ],
            [
                `People whose livelihoods in the sector were lost`,
                S5
            ]
        ]
    },
    {
        k: `other_losses`,
        name: `Other losses`,
        desc: `Losses that fit none of the above.`,
        items: [
            [
                `Increase in expenditure`
            ],
            [
                `Decrease in revenues`
            ],
            [
                `Not quantified`
            ]
        ]
    }
];
const fle = [
    S5,
    `Days`,
    `Hours`,
    `Tonnes (t)`,
    `Kilograms (kg)`,
    ...Xce.slice(1)
];
const o7 = {
    "Increase in expenditure": `cost`,
    "Decrease in revenues": `revenue`,
    "Cost incurred but not assessed": `cost`,
    "Increase in expenditure to address risks": `cost`,
    "Decrease in revenue from risk protection": `revenue`
};
const ple = Object.fromEntries(a7.map((e)=>[
        e.name,
        e.desc
    ]));
const s7 = (e)=>e != null && k5(e).includes(`Agriculture`);
const c7 = (e)=>a7.filter((t)=>!t.agri || s7(e));
const l7 = (e, t)=>(a7.find((t)=>t.k === e)?.items || []).filter((e)=>!e[2] || s7(t));
const u7 = [
    `Basic information`,
    `Losses`,
    `Review and save`
];
const mle = {
    the: `the loss`,
    these: `these losses`,
    Plural: `Losses`
};
const d7 = ()=>({
        unit: S5,
        units: ``,
        cost: ``,
        total: ``,
        override: false
    });
const f7 = ()=>({
        id: `e${Date.now()}${Math.floor(Math.random() * 1000)}`,
        sector: null,
        kind: null,
        what: null,
        note: ``,
        who: null,
        currency: w5[0],
        pub: d7(),
        priv: d7()
    });
const p7 = (e)=>{
    if (e.override) {
        if (e.total === ``) {
            return null;
        }
        return Number(e.total);
    }
    if (e.units !== `` && e.cost !== ``) {
        return Number(e.units) * Number(e.cost);
    }
    return null;
};
const hle = [
    [
        `public`,
        `Public`
    ],
    [
        `private`,
        `Private`
    ],
    [
        `both`,
        `Both`
    ]
];
const m7 = (e)=>{
    if (e.who === `both`) {
        return [
            `pub`,
            `priv`
        ];
    }
    if (e.who === `public`) {
        return [
            `pub`
        ];
    }
    if (e.who === `private`) {
        return [
            `priv`
        ];
    }
    return [];
};
const h7 = {
    pub: `Public`,
    priv: `Private`
};
function Gle1Component({ side, x, cur, money, onChange }) {
    let a = (e)=>onChange({
            ...x,
            ...e
        });
    let o = p7(x);
    let s = C5(x.unit, 1);
    if (money) {
        return <div className={`flex flex-col gap-3 border-t border-border-subtle pt-4`}><h4 className={`font-medium`}>{h7[side]}</h4><div style={{
            maxWidth: 300
        }}><EjComponent label={`${money === `revenue` ? `Revenue lost` : `Extra cost`} (${cur})`} value={x.total} onChange={(e)=>a({
                total: D5(e),
                override: true
            })} inputMode={`decimal`} help={money === `revenue` ? `The drop compared with a normal period, not the total revenue.` : `The extra cost compared with a normal period.`}/></div></div>;
    }
    return <div className={`flex flex-col gap-3 border-t border-border-subtle pt-4`}><h4 className={`font-medium`}>{h7[side]}</h4><div className={`flex flex-wrap items-start gap-4`}><div className={`flex-1`} style={{
        minWidth: 200
    }}><TjComponent label={`Unit`} items={fle} value={x.unit} onChange={(e)=>a({
            unit: e
        })}/></div><div className={`flex-1`} style={{
        minWidth: 200
    }}><Z51 label={`Amount`} unit={C5(x.unit, 2)} value={x.units} onChange={(e)=>a({
            units: E5(e)
        })}/></div></div>{x.override ? <><div style={{
        maxWidth: 300
    }}><EjComponent label={`Total (${cur})`} value={x.total} onChange={(e)=>a({
            total: D5(e)
        })} inputMode={`decimal`}/></div><div><QComponent variant={`link`} className={`-ml-2`} onPress={()=>a({
            override: false
        })}>{`Use the cost per `}{s}{` instead`}</QComponent></div></> : <><div style={{
        maxWidth: 300
    }}><EjComponent label={`Cost per ${s} (${cur})`} value={x.cost} onChange={(e)=>a({
            cost: D5(e)
        })} inputMode={`decimal`}/></div><div><QComponent variant={`link`} className={`-ml-2`} onPress={()=>a({
            override: true,
            total: o == null ? `` : String(o)
        })}>{`Enter a different total`}</QComponent></div></>}<p className={`tnum`} aria-live={`polite`}><span className={`text-fg-2`}>{`Total: `}</span><strong>{o == null ? `Not entered yet` : `${A5(o)} ${cur}`}</strong>{!x.override && o != null && <span className={`text-fg-2`}>{` (`}{A5(Number(x.units))}{` × `}{A5(Number(x.cost))}{`)`}</span>}</p></div>;
}
function LeComponent({ e, n: n_1, total, errs, onChange, onRemove }) {
    let [o, setO] = _.useState(false);
    let c = (t)=>onChange({
            ...e,
            ...t
        });
    let cur = e.currency.split(` - `)[0];
    let u = c7(e.sector);
    let d = l7(e.kind, e.sector);
    return <section className={`rounded-md border border-border bg-surface p-4 flex flex-col gap-5`} aria-labelledby={`lo-${e.id}`}><div className={`flex items-center justify-between gap-3`}><h3 id={`lo-${e.id}`} className={`font-medium min-w-0 truncate`}>{`Loss `}{n_1}{e.sector == null ? `` : `: ${Lj[e.sector].name}`}</h3>{total > 1 && <QComponent variant={`secondary`} onPress={onRemove} aria-label={`Remove loss ${n_1}`}><UA1 className={`i`} aria-hidden={`true`}/>{`Remove`}</QComponent>}</div><R5Component id={`losector-${e.id}`} label={`Sector`} required name={e.sector == null ? `` : Lj[e.sector].name} path={e.sector == null ? `` : k5(e.sector).slice(0, -1).join(` > `)} button={e.sector == null ? `Select sector` : `Change sector`} onPress={()=>setO(true)} onClear={()=>c({
            sector: null
        })} error={errs.sector}/><div id={`lokind-${e.id}`} className={`flex flex-wrap items-start gap-4`}><div className={`flex-1`} style={{
        minWidth: 240
    }}><TjComponent label={`Kind of loss (required)`} items={u.map((e)=>e.name)} descs={ple} help={u.find((t)=>t.k === e.kind)?.desc} value={u.find((t)=>t.k === e.kind)?.name || ``} placeholder={`Select kind of loss`} onChange={(e)=>{
        let t = a7.find((t)=>t.name === e).k;
        c({
            kind: t,
            what: null
        });
    }} error={errs.kind}/></div><div className={`flex-1`} style={{
        minWidth: 240
    }}><TjComponent label={`What happened (required)`} items={d.map((e)=>e[0])} value={e.what || ``} placeholder={e.kind ? `Select what happened` : `Select the kind of loss first`} disabled={!e.kind} onChange={(what)=>{
        let n = d.find((e)=>e[0] === what);
        let r = n && n[1];
        let override = !!o7[what];
        c({
            what,
            pub: {
                ...e.pub,
                ...r ? {
                    unit: r
                } : {},
                override
            },
            priv: {
                ...e.priv,
                ...r ? {
                    unit: r
                } : {},
                override
            }
        });
    }} error={errs.what}/></div></div><PE className={`field`} value={e.note} onChange={(e)=>c({
            note: e
        })}><Oa className={`field-label`}>{`Description`}</Oa><So1 slot={`description`} className={`field-help`}>{`What was lost and why.`}</So1><ME className={`input w-full`} rows={3} style={{
        height: `auto`,
        paddingBlock: 8
    }} placeholder={`For example: the fish market in Les Cayes closed for 3 weeks, so sales were lost`}/></PE><fieldset className={`flex flex-col gap-3`} style={{
        border: 0,
        padding: 0,
        margin: 0
    }}><legend className={`field-label font-medium float-left w-full`}>{`Who carried the loss?`}</legend><p className={`field-help clear-left -mt-1.5`}>{`Public: the government or public services. Private: businesses and households. Choose one to enter the cost.`}</p><VS aria-label={`Who carried the loss?`} value={e.who} onChange={(e)=>c({
            who: e
        })} orientation={`horizontal`} className={`flex flex-wrap gap-x-6 gap-y-2`} isInvalid={!!errs.who}>{hle.map(([e, t])=><HS key={e} value={e} className={`check`}><span className={`dot`} aria-hidden={`true`}/>{t}</HS>)}</VS>{errs.who && <p className={`field-error`} role={`alert`}>{errs.who}</p>}</fieldset>{m7(e).length > 0 && <><div style={{
        maxWidth: 300
    }}><TjComponent label={`Currency`} items={w5} value={e.currency} onChange={(e)=>c({
            currency: e
        })}/></div>{m7(e).map((t)=><Gle1Component key={t} side={t} x={e[t]} cur={cur} money={o7[e.what]} onChange={(e)=>c({
                [t]: e
            })}/>)}</>}<L5Component isOpen={o} title={`Select sector`} noun={`sector`} placeholder={`Search sectors, for example fisheries`} nodes={Lj} canPickBranch value={e.sector} intro={`Choose the sector where the loss happened. Use the arrow to see the levels below. If you're not sure, choose the higher level, for example Agriculture.`} onClose={()=>setO(false)} onApply={(t)=>{
        let n = c7(t).some((t)=>t.k === e.kind) ? e.kind : null;
        let what = n && l7(n, t).some((t)=>t[0] === e.what) ? e.what : null;
        c({
            sector: t,
            kind: n,
            what
        });
    }}/></section>;
}
