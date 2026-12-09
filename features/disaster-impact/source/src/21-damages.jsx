function K5Component({ onClose, onSave, notify, org, batch, admin, reopen }) {
    let [s] = _.useState(()=>reopen?.uuid || crypto.randomUUID());
    let [c, setC] = _.useState(batch?.saved?.step ?? reopen?.step ?? 0);
    let [u, setU] = _.useState(batch?.saved?.f ?? reopen?.f ?? {
        ...U5,
        ...batch?.base || {},
        obs: [
            j5()
        ],
        noValue: false,
        currency: w5[0],
        rate: `131.50`,
        response: [],
        assessment: [],
        declaration: [],
        files: []
    });
    let [f, setF] = _.useState({});
    let [m, setM] = _.useState({});
    let [g, setG] = _.useState(false);
    let [y, setY] = _.useState(false);
    let [x, setX] = _.useState(false);
    let [C, setC_1] = _.useState(false);
    let [T, setT] = _.useState(false);
    let [D, setD] = _.useState({
        cat: null,
        item: null
    });
    let [k, setK] = _.useState(false);
    let [j, setJ] = _.useState(false);
    let [N, setN] = _.useState(null);
    let F = (e)=>setU((t)=>({
                ...t,
                ...e
            }));
    let I = ()=>{
        if (D.cat) {
            setK(true);
            return true;
        }
        return false;
    };
    _.useEffect(()=>{
        setK(false);
    }, [
        D.cat,
        c
    ]);
    let cur = u.currency.slice(0, 3);
    let z = Sj.find((e)=>e.id === u.event[0]);
    let B = u.obs.map((e)=>Qce(e, cur));
    let V = !u.noValue && B.some((e)=>e != null);
    let H = B.filter((e)=>e != null).reduce((acc, item)=>acc + item, 0);
    let ee = T5(u.rate);
    let te = ()=>{
        let e = V5(u);
        setF(e);
        if (e.source) {
            setTimeout(()=>document.getElementById(`source-field`)?.querySelector(`input`)?.focus(), 0);
        }
        return Object.keys(e).length === 0;
    };
    let ne = ()=>{
        let e = {};
        let t = null;
        u.obs.forEach((n)=>{
            let r = {};
            n.sector ?? (r.sector = `Select a sector.`);
            if (!n.asset) {
                r.asset = `Select an asset.`;
            }
            if (!T5(n.pd) && !T5(n.td)) {
                r.units = `Enter how many were partially damaged or totally destroyed.`;
            }
            if (Object.keys(r).length) {
                e[n.id] = r;
                t ||= `${r.sector ? `sector` : r.asset ? `asset` : `units`}-${n.id}`;
            }
        });
        setM(e);
        if (t) {
            setTimeout(()=>document.getElementById(t)?.querySelector(`button, input`)?.focus(), 0);
        }
        return Object.keys(e).length === 0;
    };
    let U = (e)=>{
        if (e === 0) {
            return te();
        }
        return e !== 1 || ne();
    };
    let re = y5.length - 1;
    let ie = (e)=>{
        setC(e);
        if (e === re) {
            setJ(false);
        }
        window.scrollTo(0, 0);
    };
    let ae = ()=>{
        if (!I() && U(c)) {
            ie(Math.min(re, c + 1));
        }
    };
    let W = ()=>{
        if (!I()) {
            ie(Math.max(0, c - 1));
        }
    };
    let oe = ()=>{
        if (!I() && U(c)) {
            ie(re);
        }
    };
    let se = (e)=>{
        setJ(true);
        ie(e);
    };
    if (!u.obs.some((e)=>e.sector != null || e.asset || T5(e.pd) || T5(e.td))) {
        u.source.trim();
    }
    let ce = ()=>({
            location: u.areas.length ? u.areas[0].split(` > `).pop() : `Not set`,
            event: z ? z.name : ``,
            org,
            start: Pj(u.start) || ``,
            end: Pj(u.end) || ``,
            value: V ? H : null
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
    return <Er1Component locale={`en-CA`}><div className={`mx-auto w-full`} style={{
        maxWidth: 760
    }}><div className={`pt-8 pb-6`}><h1 className={`t-page-title`}>{batch ? `Record ${batch.i + 1} of ${batch.n}: Damages` : reopen ? reopen.title : `Add damages`}</h1><p className={`mt-1 text-fg-2`}>{`Step `}{c + 1}{` of `}{y5.length}{`: `}{y5[c]}{` (`}{Jce[c].toLowerCase()}{`)`}</p><p className={`mt-1 text-fg-2`}>{`Recording organization: `}<span className={`text-fg`}>{org}</span></p></div>{batch && <G5Component batch={batch} f={u} step={c} rec={ce}/>}<div className={`form-stepper pb-8`}><GAComponent label={`Add damages steps`} steps={y5} current={c}/></div><div className={`flex flex-col gap-8`}>{c === 0 && <B5Component f={u} set={F} errs={f} setErrs={setF} evt={z} what={rle} onEvent={()=>setG(true)} onAreas={()=>setY(true)} onFootprint={(e)=>setX(e || true)}/>}{c === 1 && <><Kj1Component title={`Observed damage`} help={`Describe what was damaged and how much, in physical terms. Add one observation for each kind of asset. Only the description is optional. Costs come in the next step.`}><div className={`flex flex-col gap-4`}>{u.obs.map((e, t)=><Tle1Component key={e.id} o={e} n={t + 1} total={u.obs.length} errs={m[e.id] || {}} onChange={(t)=>{
            F({
                obs: u.obs.map((n)=>{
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
            if (e.sector != null || e.asset || T5(e.pd) || T5(e.td)) {
                setN(e.id);
            } else {
                F({
                    obs: u.obs.filter((t)=>t.id !== e.id)
                });
            }
        }}/>)}</div><div><QComponent variant={`secondary`} onPress={()=>F({
            obs: [
                ...u.obs,
                j5()
            ]
        })}><OA1 className={`i`} aria-hidden={`true`}/>{`Add another observation`}</QComponent></div></Kj1Component><KAComponent/><Kj1Component title={`Attachments (optional)`} help={`Photos, documents and files that show or support this damage, for example photos of a damaged school. Responses, assessments and official declarations are added on the disaster event.`}><VjComponent hideLabel files={u.files} onChange={(e)=>F({
            files: e
        })}/></Kj1Component></>}{c === 2 && <><Kj1Component title={`Value of the damage`} help={`Repair costs are your estimate. Replacement costs come from the asset where it has one. You can enter a different total for any level.`}><Cd className={`check`} isSelected={u.noValue} onChange={(noValue)=>F({
            noValue
        })}><span className={`box`}><Ek className={`i`} aria-hidden={`true`}/></span>{`The costs are not available yet`}</Cd>{u.noValue && <p className={`text-fg-2`}>{`The record is saved with the physical damage only, and marked as having no value yet. You can add the costs later.`}</p>}</Kj1Component>{!u.noValue && <><div className={`flex flex-wrap gap-4`}><div style={{
        width: 260
    }}><TjComponent label={`Currency`} items={w5} value={u.currency} onChange={(e)=>F({
            currency: e
        })}/></div>{cur !== `USD` && <div style={{
        width: 240
    }}><EjComponent label={`Exchange rate (${cur} per 1 USD)`} value={u.rate} onChange={(e)=>F({
            rate: D5(e)
        })} inputMode={`decimal`} help={`Used for the USD equivalent.`}/></div>}</div><div className={`flex flex-col gap-4`}>{u.obs.map((e, t)=><section key={e.id} className={`rounded-md border border-border bg-surface p-4 flex flex-col gap-4`} aria-labelledby={`val-${e.id}`}><div><h3 id={`val-${e.id}`} className={`font-medium`}>{`Observation `}{t + 1}</h3><p className={`text-fg-2`} style={{
            overflowWrap: `anywhere`
        }}>{I5(e)}</p></div>{Zce.filter((t)=>T5(e[t.k]) > 0).map((lv_1)=><Nle1Component key={lv_1.k} o={e} lv={lv_1} cur={cur} onChange={(t)=>F({
                    obs: u.obs.map((n)=>{
                        if (n.id === e.id) {
                            return t;
                        }
                        return n;
                    })
                })}/>)}<p className={`tnum border-t border-border-subtle pt-3`}><span className={`text-fg-2`}>{`Total for this observation: `}</span><strong>{B[t] == null ? `Not entered yet` : `${A5(B[t])} ${cur}`}</strong></p></section>)}</div><section className={`rounded-md border border-border bg-inset p-4 flex flex-col gap-1`} aria-label={`Total damage`} aria-live={`polite`}><span className={`text-fg-2`}>{`Total damage`}</span><span className={`t-page-title tnum`}>{V ? `${A5(H)} ${cur}` : `Not entered yet`}</span>{V && cur !== `USD` && ee > 0 && <span className={`text-fg-2 tnum`}>{`About `}{A5(H / ee)}{` USD at `}{u.rate}{` `}{cur}{` per USD`}</span>}</section></>}</>}{c === 3 && <><WjComponent title={`Basic information`} onEdit={()=>se(0)}><HjComponent items={H5(u, z, org)}/></WjComponent><KAComponent/><WjComponent title={`Observed damage`} onEdit={()=>se(1)}><div className={`flex flex-col gap-3`}>{u.obs.map((e, t)=><div key={e.id} className={`rounded-md border border-border bg-surface px-4 py-3 flex flex-col gap-1`}><span className={`text-fg-2 text-xs`}>{`Observation `}{t + 1}</span><span className={`text-fg`} style={{
            overflowWrap: `anywhere`
        }}>{e.sector == null ? `No sector` : k5(e.sector).join(` > `)}</span><span style={{
            overflowWrap: `anywhere`
        }}>{e.asset ? b5.find((t)=>t.id === e.asset).name : `No asset`}</span><span className={`text-fg-2`}>{[
            T5(e.pd) > 0 && `${T5(e.pd).toLocaleString(`en-GB`)} ${C5(e.unit, T5(e.pd))} partially damaged`,
            T5(e.td) > 0 && `${T5(e.td).toLocaleString(`en-GB`)} ${C5(e.unit, T5(e.td))} totally destroyed`
        ].filter(Boolean).join(`, `)}{`.`}</span>{e.note && <span className={`text-fg-2`} style={{
            overflowWrap: `anywhere`
        }}>{e.note}</span>}</div>)}</div></WjComponent><KAComponent/><WjComponent title={`Value`} onEdit={()=>se(2)}><HjComponent items={[
        [
            `Total damage`,
            V ? `${A5(H)} ${cur}` : `Not entered yet. The record is saved with the physical damage only.`
        ],
        [
            `USD equivalent`,
            V && cur !== `USD` && ee > 0 ? `About ${A5(H / ee)} USD at ${u.rate} ${cur} per USD` : ``
        ]
    ]}/></WjComponent><KAComponent/><WjComponent title={u.files.length ? `Attachments (${u.files.length})` : `Attachments`} onEdit={()=>se(1)}><UjComponent files={u.files}/></WjComponent></>}</div><div className={`form-actions flex flex-wrap items-center justify-between gap-3 pt-8 pb-16`}><QComponent variant={`secondary`} onPress={()=>{
        if (reopen && JSON.stringify(u) === JSON.stringify(reopen.f)) {
            return onClose();
        }
        return setC_1(true);
    }}>{`Cancel`}</QComponent><div className={`flex flex-wrap items-center gap-2`}>{(c < re || batch && !batch.isLast) && <QComponent variant={`secondary`} onPress={()=>{
        if (!I()) {
            if (!u.source.trim() && c === 0) {
                te();
            } else {
                le(`Draft`, `The damages record was saved as a draft. Record ID ${s.slice(0, 5)}.`);
            }
        }
    }}>{batch ? `Save as drafts` : `Save as draft`}</QComponent>}{c > 0 ? <QComponent variant={`secondary`} onPress={W}>{`Back`}</QComponent> : batch?.i > 0 && <QComponent variant={`secondary`} onPress={()=>batch.go(batch.i - 1, {
            f: u,
            step: c
        }, ce())}>{`Back to `}{batch.names[batch.i - 1].toLowerCase()}</QComponent>}{c < re ? j ? <><QComponent variant={`secondary`} onPress={ae}>{`Next`}</QComponent><QComponent variant={`primary`} onPress={oe}>{`Back to review`}</QComponent></> : <QComponent variant={`primary`} onPress={ae}>{`Next`}</QComponent> : batch && !batch.isLast ? <QComponent variant={`primary`} onPress={()=>batch.next({
            ...ce()
        }, W5(u), {
            f: u,
            step: c
        })}>{`Next: `}{batch.nextName}</QComponent> : <QComponent variant={`primary`} onPress={()=>setT(true)}>{batch ? `Save or submit all` : `Save or submit`}</QComponent>}</div></div></div><Jj1Component single noMatch={`No event matches. You can save without one and link it later.`} isOpen={g} title={`Select disaster event`} help={`Choose the event this damage belongs to.`} sources={[
        {
            items: Sj,
            groupLabel: `Disaster events`,
            addLabel: `Select disaster event`
        }
    ]} value={u.event} onClose={()=>setG(false)} onApply={(e)=>F({
            event: e.slice(0, 1)
        })}/><AjComponent isOpen={y} value={u.areas} help={`Choose the areas where the damage happened.`} onClose={()=>setY(false)} onApply={(e)=>F({
            areas: e
        })}/><Mj1Component areas={u.areas} isOpen={!!x} initial={x === true ? null : x} onClose={()=>setX(false)} onAdd={(e)=>F({
            footprints: u.footprints.some((t)=>t.id === e.id) ? u.footprints.map((t)=>{
                if (t.id === e.id) {
                    return e;
                }
                return t;
            }) : [
                ...u.footprints,
                e
            ]
        })}/><EM1Component isOpen={T} admin={admin} noun={`record`} many={batch?.n} org={org} noDraft={reopen?.published} onClose={()=>setT(false)} onConfirm={(e, t)=>le(e === `draft` ? `Draft` : e === `submit` ? `Waiting for validation` : /publish/i.test(t) ? `Published` : `Validated`, `The damages record was ${e === `draft` ? `saved as a draft` : e === `submit` ? `submitted for validation` : /publish/i.test(t) ? `validated and published` : `validated`}. Record ID ${s.slice(0, 5)}.`)}/><OS className={`scrim`} isOpen={!!N} onOpenChange={(e)=>{
        if (!e) {
            setN(null);
        }
    }} isDismissable={false}><ES className={`modal`}><P_ className={`modal-dialog`} role={`alertdialog`}>{({ close })=><><div className={`modal-head`}><Ao1 slot={`title`} className={`t-section`}>{`Remove this observation?`}</Ao1><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body`}>{`The sector, asset and damage numbers you entered for it are lost.`}</div><div className={`modal-foot`}><QComponent variant={`secondary`} onPress={close}>{`Keep observation`}</QComponent><QComponent variant={`destructive`} onPress={()=>{
            F({
                obs: u.obs.filter((e)=>e.id !== N)
            });
            close();
        }}>{`Remove observation`}</QComponent></div></>}</P_></ES></OS><OS className={`scrim`} isOpen={C} onOpenChange={(e)=>{
        if (!e) {
            setC_1(false);
        }
    }} isDismissable={false}><ES className={`modal`}><P_ className={`modal-dialog`} role={`alertdialog`}>{({ close })=><><div className={`modal-head`}><Ao1 slot={`title`} className={`t-section`}>{batch ? `Discard these records?` : reopen ? `Discard your changes?` : `Discard this record?`}</Ao1><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body`}>{reopen ? `The record stays as it was.` : `Your changes are lost unless you save them as a draft.`}</div><div className={`modal-foot`}><QComponent variant={`secondary`} onPress={close}>{`Keep editing`}</QComponent>{!reopen && <QComponent variant={`secondary`} onPress={()=>{
            close();
            if (u.source.trim()) {
                le(`Draft`, `The damages record was saved as a draft. Record ID ${s.slice(0, 5)}.`);
            } else {
                setC(0);
                te();
            }
        }}>{`Save as draft`}</QComponent>}<QComponent variant={`destructive`} onPress={()=>{
            close();
            onClose();
        }}>{reopen ? `Discard changes` : `Discard and exit`}</QComponent></div></>}</P_></ES></OS></Er1Component>;
}
const ile = [
    [
        `Human Life - health and livelihoods`,
        [
            `Lives`,
            `Health`,
            `Wellbeing`,
            `Livelihoods`,
            `Food security`
        ]
    ],
    [
        `Meaningful Places`,
        [
            `Territory`,
            `Homes - sense of place`,
            `Places`,
            `Sacred sites`
        ]
    ],
    [
        `Cultural heritage`,
        [
            `Heritage`,
            `Historical monuments`,
            `Artefacts`,
            `Rituals`,
            `Traditions - ways of life`,
            `Customs`,
            `Culture`,
            `Language`,
            `Indigenous knowledge`
        ]
    ],
    [
        `Social and Intrinsic values`,
        [
            `Dignity`,
            `Agency`,
            `Identity`,
            `Security`,
            `Social cohesion`,
            `Social capital`,
            `Social fabric`,
            `Community (sense of)`,
            `Sovereignty`,
            `Education`,
            `(Human) Mobility`
        ]
    ],
    [
        `Biodiversity`,
        [
            `Genetic diversity`,
            `Species diversity`,
            `Ecosystems diversity`,
            `Habitats`,
            `Landscapes`
        ]
    ],
    [
        `Ecosystem services`,
        [
            `Regulation and maintenance services`,
            `Provisioning services`,
            `Cultural services`
        ].map((e)=>[
                e,
                [
                    `Biotic (living components of an ecosystem)`,
                    `Abiotic (non-living physical and chemical components of an ecosystem)`
                ]
            ])
    ]
];
const q5 = (()=>{
    let e = [];
    let t = (n, r, i)=>{
        let a = `c${e.length}`;
        let o = {
            id: a,
            parent: r,
            name: n,
            kids: []
        };
        e.push(o);
        (i || []).forEach((e)=>{
            let [n, r] = Array.isArray(e) ? e : [
                e,
                null
            ];
            o.kids.push(t(n, a, r));
        });
        return a;
    };
    ile.forEach(([e, n])=>t(e, -1, n));
    return e;
})();
const J5 = new Map(q5.map((e)=>[
        e.id,
        e
    ]));
const Y5 = (cat)=>{
    let t = [];
    let n = J5.get(cat)?.parent;
    while(n != null && n !== -1){
        t.unshift(J5.get(n).name);
        n = J5.get(n).parent;
    }
    return t;
};
const X5 = [
    `Basic information`,
    `Non-economic losses`,
    `Review and save`
];
const ale = [
    `Required`,
    `Required`,
    `Required`
];
const ole = {
    the: `the loss`,
    these: `these losses`,
    Plural: `Losses`
};
const Z5 = ()=>({
        id: `l${Date.now()}${Math.floor(Math.random() * 1000)}`,
        cat: null,
        text: ``
    });
function Sle1Component({ l: l_1, n: n_1, total, errs, onChange, onRemove }) {
    let [o, setO] = _.useState(false);
    let c = (t)=>onChange({
            ...l_1,
            ...t
        });
    let l = l_1.cat ? J5.get(l_1.cat) : null;
    return <section className={`rounded-md border border-border bg-surface p-4 flex flex-col gap-4`} aria-labelledby={`loss-${l_1.id}`}><div className={`flex items-center justify-between gap-3`}><h3 id={`loss-${l_1.id}`} className={`font-medium min-w-0 truncate`}>{`Loss `}{n_1}{l_1.cat ? `: ${J5.get(l_1.cat).name}` : ``}</h3>{total > 1 && <QComponent variant={`secondary`} onPress={onRemove} aria-label={`Remove loss ${n_1}`}><UA1 className={`i`} aria-hidden={`true`}/>{`Remove`}</QComponent>}</div><R5Component id={`cat-${l_1.id}`} label={`Category`} required empty={`No category selected yet.`} name={l ? l.name : ``} path={l ? Y5(l_1.cat).join(` > `) : ``} button={l ? `Change category` : `Select category`} onPress={()=>setO(true)} onClear={()=>c({
            cat: null
        })} error={errs.cat}/><PE className={`field`} id={`text-${l_1.id}`} value={l_1.text} onChange={(e)=>c({
            text: e
        })} isInvalid={!!errs.text}><Oa className={`field-label`}>{`Description `}<span className={`text-fg-2`}>{`(required)`}</span></Oa><So1 slot={`description`} className={`field-help`}>{`What was lost, and what it meant to the people or the place.`}</So1><ME className={`input w-full`} rows={4} style={{
        height: `auto`,
        paddingBlock: 8
    }} placeholder={`For example: the old market square, where the community met every week, was destroyed`}/>{errs.text && <p className={`field-error`} role={`alert`}>{errs.text}</p>}</PE><L5Component isOpen={o} title={`Select category`} noun={`category`} placeholder={`Search categories, for example sacred sites`} nodes={q5} value={l_1.cat} intro={`Choose the category that fits this loss best. Use the arrow to see the categories below.`} onClose={()=>setO(false)} onApply={(cat)=>c({
            cat
        })}/></section>;
}
