function Q5Component({ onClose, onSave, notify, org, batch, admin, reopen }) {
    let [s] = _.useState(()=>reopen?.uuid || crypto.randomUUID());
    let [c, setC] = _.useState(batch?.saved?.step ?? reopen?.step ?? 0);
    let [u, setU] = _.useState(batch?.saved?.f ?? reopen?.f ?? {
        ...U5,
        ...batch?.base || {},
        losses: [
            Z5()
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
        u.losses.forEach((n, r)=>{
            let i = {};
            if (!n.cat) {
                i.cat = `Select a category.`;
            } else {
                let e = u.losses.findIndex((e)=>e.cat === n.cat);
                if (e < r) {
                    i.cat = `Loss ${e + 1} already uses this category. Add this description to loss ${e + 1}, or choose another category.`;
                }
            }
            if (!n.text.trim()) {
                i.text = `Describe what was lost.`;
            }
            if (Object.keys(i).length) {
                e[n.id] = i;
                t ||= i.cat ? `cat-${n.id}` : `text-${n.id}`;
            }
        });
        setM(e);
        if (t) {
            setTimeout(()=>document.getElementById(t)?.querySelector(`button, textarea`)?.focus(), 0);
        }
        return Object.keys(e).length === 0;
    };
    let F = (e)=>{
        if (e === 0) {
            return N();
        }
        return e !== 1 || P();
    };
    let I = X5.length - 1;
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
            te(`Draft`, `The non-economic losses record was saved as a draft. Record ID ${s.slice(0, 5)}.`);
        } else {
            setC(0);
            N();
        }
    };
    return <Er1Component locale={`en-CA`}><div className={`mx-auto w-full`} style={{
        maxWidth: 760
    }}><div className={`pt-8 pb-6`}><h1 className={`t-page-title`}>{batch ? `Record ${batch.i + 1} of ${batch.n}: Non-economic losses` : reopen ? reopen.title : `Add non-economic losses`}</h1><p className={`mt-1 text-fg-2`}>{`Step `}{c + 1}{` of `}{X5.length}{`: `}{X5[c]}{` (`}{ale[c].toLowerCase()}{`)`}</p><p className={`mt-1 text-fg-2`}>{`Recording organization: `}<span className={`text-fg`}>{org}</span></p></div>{batch && <G5Component batch={batch} f={u} step={c} rec={ee}/>}<div className={`form-stepper pb-8`}><GAComponent label={`Add non-economic losses steps`} steps={X5} current={c}/></div><div className={`flex flex-col gap-8`}>{c === 0 && <B5Component f={u} set={j} errs={f} setErrs={setF} evt={M} what={ole} onEvent={()=>setG(true)} onAreas={()=>setY(true)} onFootprint={(e)=>setX(e || true)}/>}{c === 1 && <Kj1Component title={`Non-economic losses`} help={`Losses that cannot be given a market price, such as lives, sacred sites, traditions or habitats. Add one for each category, and describe what was lost.`}><div className={`flex flex-col gap-4`}>{u.losses.map((l_1, t)=><Sle1Component key={l_1.id} l={l_1} n={t + 1} total={u.losses.length} errs={m[l_1.id] || {}} onChange={(t)=>{
            j({
                losses: u.losses.map((n)=>{
                    if (n.id === l_1.id) {
                        return t;
                    }
                    return n;
                })
            });
            setM((t)=>({
                    ...t,
                    [l_1.id]: undefined
                }));
        }} onRemove={()=>{
            if (l_1.cat || l_1.text.trim()) {
                setK(l_1.id);
            } else {
                j({
                    losses: u.losses.filter((t)=>t.id !== l_1.id)
                });
            }
        }}/>)}</div><div><QComponent variant={`secondary`} onPress={()=>j({
            losses: [
                ...u.losses,
                Z5()
            ]
        })}><OA1 className={`i`} aria-hidden={`true`}/>{`Add another loss`}</QComponent></div></Kj1Component>}{c === 1 && <KAComponent/>}{c === 1 && <Kj1Component title={`Attachments (optional)`} help={`Photos and documents that show or support these losses, for example photos of a damaged heritage site.`}><VjComponent hideLabel files={u.files} onChange={(e)=>j({
            files: e
        })}/></Kj1Component>}{c === 2 && <><WjComponent title={`Basic information`} onEdit={()=>H(0)}><HjComponent items={H5(u, M, org)}/></WjComponent><KAComponent/><WjComponent title={`Non-economic losses`} onEdit={()=>H(1)}><div className={`flex flex-col gap-3`}>{u.losses.map((e, t)=><div key={e.id} className={`rounded-md border border-border bg-surface px-4 py-3 flex flex-col gap-1`}><span className={`text-fg-2 text-xs`}>{`Loss `}{t + 1}</span><span className={`text-fg`} style={{
            overflowWrap: `anywhere`
        }}>{e.cat ? J5.get(e.cat).name : `No category`}</span>{e.cat && <span className={`text-fg-2 text-xs`} style={{
            overflowWrap: `anywhere`
        }}>{Y5(e.cat).join(` > `)}</span>}<span className={`text-fg-2`} style={{
            overflowWrap: `anywhere`,
            whiteSpace: `pre-wrap`
        }}>{e.text}</span></div>)}</div></WjComponent><KAComponent/><WjComponent title={u.files.length ? `Attachments (${u.files.length})` : `Attachments`} onEdit={()=>H(1)}><UjComponent files={u.files}/></WjComponent></>}</div><div className={`form-actions flex flex-wrap items-center justify-between gap-3 pt-8 pb-16`}><QComponent variant={`secondary`} onPress={()=>{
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
        })}/><EM1Component isOpen={T} admin={admin} noun={`record`} many={batch?.n} org={org} noDraft={reopen?.published} onClose={()=>setT(false)} onConfirm={(e, t)=>te(e === `draft` ? `Draft` : e === `submit` ? `Waiting for validation` : /publish/i.test(t) ? `Published` : `Validated`, `The non-economic losses record was ${e === `draft` ? `saved as a draft` : e === `submit` ? `submitted for validation` : /publish/i.test(t) ? `validated and published` : `validated`}. Record ID ${s.slice(0, 5)}.`)}/><$5 isOpen={!!k} title={`Remove this loss?`} body={`The category and description you entered for it are lost.`} keep={`Keep loss`} act={`Remove loss`} onClose={()=>setK(null)} onConfirm={()=>j({
            losses: u.losses.filter((e)=>e.id !== k)
        })}/><$5 isOpen={C} title={batch ? `Discard these records?` : reopen ? `Discard your changes?` : `Discard this record?`} body={batch ? `None of the records are saved unless you save them as drafts.` : reopen ? `The record stays as it was.` : `Your changes are lost unless you save them as a draft.`} keep={`Keep editing`} act={reopen ? `Discard changes` : `Discard and exit`} extra={!reopen && <QComponent variant={`secondary`} onPress={()=>{
        setC_1(false);
        ne();
    }}>{`Save as draft`}</QComponent>} onClose={()=>setC_1(false)} onConfirm={onClose}/></Er1Component>;
}
function $5({ isOpen, title, body, keep, act, extra, onClose, onConfirm }) {
    return <OS className={`scrim`} isOpen={isOpen} onOpenChange={(e)=>{
        if (!e) {
            onClose();
        }
    }} isDismissable={false}><ES className={`modal`}><P_ className={`modal-dialog`} role={`alertdialog`}>{({ close })=><><div className={`modal-head`}><Ao1 slot={`title`} className={`t-section`}>{title}</Ao1><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body`}>{body}</div><div className={`modal-foot`}><QComponent variant={`secondary`} onPress={close}>{keep}</QComponent>{extra}<QComponent variant={`destructive`} onPress={()=>{
            close();
            onConfirm();
        }}>{act}</QComponent></div></>}</P_></ES></OS>;
}
const e7 = [
    `Basic information`,
    `Disruptions`,
    `Review and save`
];
const cle = [
    `Required`,
    `Required`,
    `Required`
];
const lle = {
    the: `the disruption`,
    these: `these disruptions`,
    Plural: `Disruptions`
};
const t7 = ()=>({
        id: `d${Date.now()}${Math.floor(Math.random() * 1000)}`,
        sector: null,
        note: ``,
        days: ``,
        hours: ``,
        users: ``,
        people: ``,
        response: ``,
        cost: ``,
        currency: w5[0]
    });
const n7 = (e, t)=>`${A5(e)} ${e === 1 ? t : `${t}s`}`;
const ule = (e)=>[
        e.days && n7(Number(e.days), `day`),
        e.hours && Number(e.hours) ? n7(Number(e.hours), `hour`) : ``
    ].filter(Boolean).join(` and `) || (e.days || e.hours ? `0 hours` : ``);
const r7 = (e)=>e.users !== `` && e.people !== `` && Number(e.users) > Number(e.people);
function Dle1Component({ d, n: n_1, total, errs, onChange, onRemove }) {
    let [o, setO] = _.useState(false);
    let c = (t)=>onChange({
            ...d,
            ...t
        });
    let l = d.currency.split(` - `)[0];
    let u = d.hours !== `` && Number(d.hours) > 23 ? `Enter 23 hours or less. Put whole days under Days.` : errs.hours;
    return <section className={`rounded-md border border-border bg-surface p-4 flex flex-col gap-5`} aria-labelledby={`dis-${d.id}`}><div className={`flex items-center justify-between gap-3`}><h3 id={`dis-${d.id}`} className={`font-medium min-w-0 truncate`}>{`Disruption `}{n_1}{d.sector == null ? `` : `: ${Lj[d.sector].name}`}</h3>{total > 1 && <QComponent variant={`secondary`} onPress={onRemove} aria-label={`Remove disruption ${n_1}`}><UA1 className={`i`} aria-hidden={`true`}/>{`Remove`}</QComponent>}</div><R5Component id={`dsector-${d.id}`} label={`Sector`} required empty={`No sector selected yet.`} name={d.sector == null ? `` : Lj[d.sector].name} path={d.sector == null ? `` : k5(d.sector).slice(0, -1).join(` > `)} button={d.sector == null ? `Select sector` : `Change sector`} onPress={()=>setO(true)} onClear={()=>c({
            sector: null
        })} error={errs.sector}/><PE className={`field`} value={d.note} onChange={(e)=>c({
            note: e
        })}><Oa className={`field-label`}>{`Description`}</Oa><So1 slot={`description`} className={`field-help`}>{`Which service stopped, and where.`}</So1><ME className={`input w-full`} rows={3} style={{
        height: `auto`,
        paddingBlock: 8
    }} placeholder={`For example: the water supply to the northern districts was cut off`}/></PE><fieldset className={`flex flex-col gap-3`} style={{
        border: 0,
        padding: 0,
        margin: 0
    }}><legend className={`field-label font-medium float-left w-full`}>{`How long did it last?`}</legend><p className={`field-help clear-left -mt-1.5`}>{`For example, 2 days and 6 hours.`}</p><div className={`flex flex-wrap gap-4`}><div className={`flex-1`} style={{
        minWidth: 160
    }}><Z51 label={`Days`} unit={`days`} value={d.days} onChange={(e)=>c({
            days: E5(e)
        })}/></div><div className={`flex-1`} style={{
        minWidth: 160
    }} id={`dhours-${d.id}`}><Z51 label={`Hours`} unit={`hours`} value={d.hours} onChange={(e)=>c({
            hours: E5(e).slice(0, 3)
        })} isInvalid={!!u} error={u} help={u ? null : `0 to 23.`}/></div></div></fieldset><fieldset className={`flex flex-col gap-3`} style={{
        border: 0,
        padding: 0,
        margin: 0
    }}><legend className={`field-label font-medium float-left w-full`}>{`How many people were affected?`}</legend><div className={`flex flex-wrap gap-4 clear-left`}><div className={`flex-1`} style={{
        minWidth: 200
    }}><Z51 label={`People without the service`} unit={`people`} value={d.users} onChange={(e)=>c({
            users: E5(e)
        })} help={`For example, people left without water.`}/></div><div className={`flex-1`} style={{
        minWidth: 200
    }}><Z51 label={`Total people affected`} unit={`people`} value={d.people} onChange={(e)=>c({
            people: E5(e)
        })} help={`Everyone affected, including the people without the service.`}/></div></div>{r7(d) && <p className={`field-help text-warn`} role={`status`}>{`People without the service is higher than total people affected, which should include them. Check the numbers. You can still save.`}</p>}</fieldset><fieldset className={`flex flex-col gap-3`} style={{
        border: 0,
        padding: 0,
        margin: 0
    }}><legend className={`field-label font-medium float-left w-full`}>{`Response`}</legend><p className={`field-help clear-left -mt-1.5`}>{`What was done to restore the service, and what it cost.`}</p><PE className={`field`} value={d.response} onChange={(response)=>c({
            response
        })}><Oa className={`field-label`}>{`Actions taken`}</Oa><ME className={`input w-full`} rows={3} style={{
        height: `auto`,
        paddingBlock: 8
    }} placeholder={`For example: water trucks supplied the northern districts for 5 days`}/></PE><div className={`flex flex-wrap items-start gap-4`}><div className={`flex-1`} style={{
        minWidth: 200
    }}><Z51 label={`Response cost`} unit={l} value={d.cost} onChange={(e)=>c({
            cost: E5(e)
        })}/></div><div className={`flex-1`} style={{
        minWidth: 200
    }}><TjComponent label={`Currency`} items={w5} value={d.currency} onChange={(e)=>c({
            currency: e
        })}/></div></div></fieldset><L5Component isOpen={o} title={`Select sector`} noun={`sector`} placeholder={`Search sectors, for example water supply`} nodes={Lj} canPickBranch value={d.sector} intro={`Choose the sector of the service that was disrupted. Use the arrow to see the levels below. If you're not sure, choose the higher level, for example Water.`} onClose={()=>setO(false)} onApply={(sector)=>c({
            sector
        })}/></section>;
}
