function G71({ onClose, onSave, notify, org, batch, admin, reopen }) {
    let [s] = _.useState(()=>reopen?.uuid || crypto.randomUUID());
    let [c, setC] = _.useState(batch?.saved?.step ?? reopen?.step ?? 0);
    let [u, setU] = _.useState(batch?.saved?.f ?? reopen?.f ?? {
        ...U5,
        ...batch?.base || {},
        items: [
            f7()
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
            if (n.kind) {
                if (!n.what) {
                    r.what = `Select what happened.`;
                }
            } else {
                r.kind = `Select the kind of loss.`;
            }
            if (!n.who) {
                r.who = `Select who carried the loss.`;
            }
            if (Object.keys(r).length) {
                e[n.id] = r;
                t ||= r.sector ? `losector-${n.id}` : `lokind-${n.id}`;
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
    let I = u7.length - 1;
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
            te(`Draft`, `The losses record was saved as a draft. Record ID ${s.slice(0, 5)}.`);
        } else {
            setC(0);
            N();
        }
    };
    let U = (e)=>e.sector != null || e.kind || e.note.trim() || e.who;
    return <Er1Component locale={`en-CA`}><div className={`mx-auto w-full`} style={{
        maxWidth: 760
    }}><div className={`pt-8 pb-6`}><h1 className={`t-page-title`}>{batch ? `Record ${batch.i + 1} of ${batch.n}: Losses` : reopen ? reopen.title : `Add losses`}</h1><p className={`mt-1 text-fg-2`}>{`Step `}{c + 1}{` of `}{u7.length}{`: `}{u7[c]}{` (required)`}</p><p className={`mt-1 text-fg-2`}>{`Recording organization: `}<span className={`text-fg`}>{org}</span></p></div>{batch && <G5Component batch={batch} f={u} step={c} rec={ee}/>}<div className={`form-stepper pb-8`}><GAComponent label={`Add losses steps`} steps={u7} current={c}/></div><div className={`flex flex-col gap-8`}>{c === 0 && <B5Component f={u} set={j} errs={f} setErrs={setF} evt={M} what={mle} onEvent={()=>setG(true)} onAreas={()=>setY(true)} onFootprint={(e)=>setX(e || true)}/>}{c === 1 && <Kj1Component title={`Losses`} help={`Income lost, production lost and extra costs caused by the disaster. Add one for each sector and kind of loss. Description and costs are optional.`}><div className={`flex flex-col gap-4`}>{u.items.map((e, t)=><LeComponent key={e.id} e={e} n={t + 1} total={u.items.length} errs={m[e.id] || {}} onChange={(t)=>{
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
                f7()
            ]
        })}><OA1 className={`i`} aria-hidden={`true`}/>{`Add another loss`}</QComponent></div></Kj1Component>}{c === 1 && <KAComponent/>}{c === 1 && <Kj1Component title={`Attachments (optional)`} help={`Photos and documents that support these losses, for example a sales report.`}><VjComponent hideLabel files={u.files} onChange={(e)=>j({
            files: e
        })}/></Kj1Component>}{c === 2 && <><WjComponent title={`Basic information`} onEdit={()=>H(0)}><HjComponent items={H5(u, M, org)}/></WjComponent><KAComponent/><WjComponent title={`Losses`} onEdit={()=>H(1)}><div className={`flex flex-col gap-3`}>{u.items.map((e, t)=>{
        let n = e.currency.split(` - `)[0];
        return <div key={e.id} className={`rounded-md border border-border bg-surface px-4 py-3 flex flex-col gap-2`}><h3 className={`font-medium`}>{`Loss `}{t + 1}</h3><HjComponent compact items={[
            [
                `Sector`,
                e.sector != null && <span className={`flex flex-col gap-0.5`}><span className={`text-fg-2 text-xs`}>{k5(e.sector).slice(0, -1).join(` > `)}</span><span style={{
                    overflowWrap: `anywhere`
                }}>{Lj[e.sector].name}</span></span>
            ],
            [
                `Kind of loss`,
                a7.find((t)=>t.k === e.kind)?.name
            ],
            [
                `What happened`,
                e.what
            ],
            [
                `Description`,
                e.note.trim() && <span style={{
                    overflowWrap: `anywhere`,
                    whiteSpace: `pre-wrap`
                }}>{e.note}</span>
            ],
            ...m7(e).map((t)=>{
                let r = e[t];
                let i = p7(r);
                let a = !o7[e.what] && r.units ? `${A5(Number(r.units))} ${C5(r.unit, Number(r.units))}` : ``;
                return [
                    h7[t],
                    i == null ? <span className={`text-fg-2`}>{a ? `${a}, cost not entered yet` : `Not entered yet`}</span> : [
                        a,
                        `${A5(i)} ${n}`
                    ].filter(Boolean).join(`, `)
                ];
            })
        ]}/></div>;
    })}</div></WjComponent><KAComponent/><WjComponent title={u.files.length ? `Attachments (${u.files.length})` : `Attachments`} onEdit={()=>H(1)}><UjComponent files={u.files}/></WjComponent></>}</div><div className={`form-actions flex flex-wrap items-center justify-between gap-3 pt-8 pb-16`}><QComponent variant={`secondary`} onPress={()=>{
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
        })}>{`Next: `}{batch.nextName}</QComponent> : <QComponent variant={`primary`} onPress={()=>setT(true)}>{batch ? `Save or submit all` : `Save or submit`}</QComponent>}</div></div></div><Jj1Component single noMatch={`No event matches. You can save without one and link it later.`} isOpen={g} title={`Select disaster event`} help={`Choose the event these losses belong to.`} sources={[
        {
            items: Sj,
            groupLabel: `Disaster events`,
            addLabel: `Select disaster event`
        }
    ]} value={u.event} onClose={()=>setG(false)} onApply={(e)=>j({
            event: e.slice(0, 1)
        })}/><AjComponent isOpen={y} value={u.areas} help={`Choose the areas where the losses happened.`} onClose={()=>setY(false)} onApply={(e)=>j({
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
        })}/><EM1Component isOpen={T} admin={admin} noun={`record`} many={batch?.n} org={org} noDraft={reopen?.published} onClose={()=>setT(false)} onConfirm={(e, t)=>te(e === `draft` ? `Draft` : e === `submit` ? `Waiting for validation` : /publish/i.test(t) ? `Published` : `Validated`, `The losses record was ${e === `draft` ? `saved as a draft` : e === `submit` ? `submitted for validation` : /publish/i.test(t) ? `validated and published` : `validated`}. Record ID ${s.slice(0, 5)}.`)}/><$5 isOpen={!!k} title={`Remove this loss?`} body={`What you entered for it is lost.`} keep={`Keep loss`} act={`Remove loss`} onClose={()=>setK(null)} onConfirm={()=>j({
            items: u.items.filter((e)=>e.id !== k)
        })}/><$5 isOpen={C} title={batch ? `Discard these records?` : reopen ? `Discard your changes?` : `Discard this record?`} body={batch ? `None of the records are saved unless you save them as drafts.` : reopen ? `The record stays as it was.` : `Your changes are lost unless you save them as a draft.`} keep={`Keep editing`} act={reopen ? `Discard changes` : `Discard and exit`} extra={!reopen && <QComponent variant={`secondary`} onPress={()=>{
        setC_1(false);
        ne();
    }}>{`Save as draft`}</QComponent>} onClose={()=>setC_1(false)} onConfirm={onClose}/></Er1Component>;
}
