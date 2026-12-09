const m9 = (e)=>/^\d{6}$/.test(e.replace(/\s/g, ``));
const h9 = `JBSW Y3DP EHPK 3PXP`;
function G91({ title, onClose, onSubmit, submitLabel, destructive, children, wide }) {
    return <OS className={`scrim`} isOpen onOpenChange={(e)=>{
        if (!e) {
            onClose();
        }
    }}><ES className={`modal`} style={wide ? {
        width: 520
    } : undefined}><P_ className={`modal-dialog`}>{({ close })=><form onSubmit={(e)=>{
            e.preventDefault();
            onSubmit();
        }} noValidate><div className={`modal-head`}><Ao1 slot={`title`} className={`t-section`}>{title}</Ao1><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body flex flex-col gap-6`}>{children}</div><div className={`modal-foot`}><QComponent variant={`secondary`} onPress={close}>{`Cancel`}</QComponent><QComponent variant={destructive ? `destructive` : `primary`} type={`submit`}>{submitLabel}</QComponent></div></form>}</P_></ES></OS>;
}
function _9({ label, value, onChange, error, ...rest }) {
    return <PE className={`field`} value={value} onChange={onChange} isInvalid={!!error} {...rest}><Oa className={`field-label`}>{label}</Oa><Od className={`input w-full`}/><Gu className={`field-error`}>{error}</Gu></PE>;
}
function Zle1Component({ me, onClose, onSave }) {
    let [r, setR] = _.useState(me.first);
    let [a, setA] = _.useState(me.last);
    let [s, setS] = _.useState({});
    return <G91 title={`Edit name`} onClose={onClose} submitLabel={`Save`} onSubmit={()=>{
        let e = {};
        if (!r.trim()) {
            e.f = `Enter your first name.`;
        }
        if (!a.trim()) {
            e.l = `Enter your last name.`;
        }
        setS(e);
        if (!Object.keys(e).length) {
            onSave(r.trim(), a.trim());
        }
    }}><_9 label={`First name`} value={r} onChange={(e)=>{
        setR(e);
        setS((e)=>({
                ...e,
                f: undefined
            }));
    }} error={s.f} autoComplete={`given-name`}/><_9 label={`Last name`} value={a} onChange={(e)=>{
        setA(e);
        setS((e)=>({
                ...e,
                l: undefined
            }));
    }} error={s.l} autoComplete={`family-name`}/></G91>;
}
function Ble({ onClose, onSave }) {
    let [n, setN] = _.useState(``);
    let [i, setI] = _.useState(``);
    let [o, setO] = _.useState(``);
    let [c, setC] = _.useState({});
    let u = (e)=>setC((t)=>({
                ...t,
                [e]: undefined
            }));
    return <G91 title={`Change password`} onClose={onClose} submitLabel={`Change password`} onSubmit={()=>{
        let e = {};
        if (n) {
            if (n === `wrong`) {
                e.c = `The current password is not correct.`;
            }
        } else {
            e.c = `Enter your current password.`;
        }
        if (i.length < 12) {
            e.a = `Use at least 12 characters.`;
        }
        if (o !== i) {
            e.b = `The passwords do not match.`;
        }
        setC(e);
        if (!Object.keys(e).length) {
            onSave();
        }
    }}><RAComponent label={`Current password`} value={n} onChange={(e)=>{
        setN(e);
        u(`c`);
    }} error={c.c} autoComplete={`current-password`}/><RAComponent label={`New password`} value={i} onChange={(e)=>{
        setI(e);
        u(`a`);
    }} error={c.a} autoComplete={`new-password`} help={`At least 12 characters, with two of: uppercase, lowercase, numbers, special characters.`}/><RAComponent label={`Confirm new password`} value={o} onChange={(e)=>{
        setO(e);
        u(`b`);
    }} error={c.b} autoComplete={`new-password`}/></G91>;
}
function Vle() {
    let e = Array.from({
        length: 441
    }, (e, t)=>{
        let n = t % 21;
        let r = t / 21 | 0;
        if (n < 7 && r < 7 || n > 13 && r < 7 || n < 7 && r > 13) {
            return n % 6 == 0 || r % 6 == 0 || n % 6 == 6 || n % 7 > 1 && n % 7 < 5 && r % 7 > 1 && r % 7 < 5;
        }
        return (n * 7 + r * 13 + n * r) % 3 == 0;
    });
    return <svg viewBox={`0 0 21 21`} width={`136`} height={`136`} role={`img`} aria-label={`QR code for the authenticator app`} className={`rounded-md border border-border bg-white p-2`} shapeRendering={`crispEdges`}>{e.map((e, t)=>e && <rect key={t} x={t % 21} y={t / 21 | 0} width={`1`} height={`1`} fill={`#1A1714`}/>)}</svg>;
}
function Hle({ onClose, onDone }) {
    let [n, setN] = _.useState(``);
    let [i, setI] = _.useState(``);
    return <G91 wide title={`Turn on two-step verification`} onClose={onClose} submitLabel={`Turn on`} onSubmit={()=>{
        if (m9(n)) {
            onDone();
        } else {
            setI(`Enter the 6-digit code from your app.`);
        }
    }}><ol className={`flex list-decimal flex-col gap-1 pl-5`}><li>{`Install an authenticator app on your phone, for example Google Authenticator or Microsoft Authenticator.`}</li><li>{`Scan the QR code below to add your account.`}</li><li>{`Enter the 6-digit code from the app to confirm.`}</li></ol><div className={`flex flex-wrap items-center gap-6`}><Vle/><div className={`flex min-w-0 flex-col gap-2`}><p>{`Cannot scan the code? Use this setup key:`}</p><p className={`tnum break-all font-medium text-fg`}>{h9}</p><div><QComponent variant={`ghost`} onPress={()=>{
        try {
            navigator.clipboard.writeText(h9.replace(/ /g, ``));
        } catch  {}
    }}><Rk className={`i`} aria-hidden={`true`}/>{`Copy key`}</QComponent></div></div></div><_9 label={`6-digit code`} value={n} onChange={(e)=>{
        setN(e);
        setI(``);
    }} error={i} inputMode={`numeric`} autoComplete={`one-time-code`}/></G91>;
}
function Ule({ onClose, onDone }) {
    let [n, setN] = _.useState(``);
    let [i, setI] = _.useState(``);
    return <G91 destructive title={`Turn off two-step verification`} onClose={onClose} submitLabel={`Turn off`} onSubmit={()=>{
        if (m9(n)) {
            onDone();
        } else {
            setI(`Enter the 6-digit code from your app.`);
        }
    }}><p>{`Your account will be protected by your password only. Enter a code from your authenticator app to confirm.`}</p><_9 label={`6-digit code`} value={n} onChange={(e)=>{
        setN(e);
        setI(``);
    }} error={i} inputMode={`numeric`} autoComplete={`one-time-code`}/></G91>;
}
function V91({ title, help, action, children }) {
    return <div className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-border px-6 py-4 last:border-b-0`}><div className={`min-w-0`}><p className={`text-label text-fg-2`}>{title}</p><div className={`flex flex-wrap items-center gap-2 text-fg`}>{children}</div>{help && <p className={`mt-1 text-label text-fg-2`}>{help}</p>}</div>{action}</div>;
}
function Wle({ notify }) {
    let [t, setT] = _.useState({
        first: `Marie`,
        last: `Joseph`,
        email: `marie.joseph@dgpc.gouv.ht`,
        org: `DGPC Haiti`,
        role: `Admin`,
        verified: true,
        totp: false
    });
    let [r, setR] = _.useState(null);
    let a = ()=>setR(null);
    return <><div className={`pt-8 pb-6`}><h1 className={`t-page-title`}>{`Profile`}</h1><p className={`mt-1 text-fg-2`}>{`Your details and how you sign in.`}</p></div><h2 className={`t-section pb-2`}>{`Your details`}</h2><section className={`card mb-8 overflow-hidden`} aria-label={`Your details`}><V91 title={`Name`} action=<QComponent variant={`secondary`} onPress={()=>setR(`name`)}>{`Edit name`}</QComponent>>{t.first}{` `}{t.last}</V91><V91 title={`Email`} help={`To change your email address, ask an administrator.`}>{t.email}<XA1Component tone={t.verified ? `positive` : `warning`}>{t.verified ? `Verified` : `Not verified`}</XA1Component></V91><V91 title={`Organization`}>{t.org}</V91><V91 title={`Role`} help={`Only an administrator can change your role.`}>{t.role}</V91></section><h2 className={`t-section pb-2`}>{`Sign in and security`}</h2><section className={`card overflow-hidden`} aria-label={`Sign in and security`}><V91 title={`Password`} action=<QComponent variant={`secondary`} onPress={()=>setR(`pw`)}>{`Change password`}</QComponent>>{`••••••••••••`}</V91><V91 title={`Two-step verification`} help={`Ask for a code from your authenticator app when you sign in.`} action={t.totp ? <QComponent variant={`secondary`} onPress={()=>setR(`off`)}>{`Turn off`}</QComponent> : <QComponent variant={`primary`} onPress={()=>setR(`on`)}>{`Turn on`}</QComponent>}><XA1Component tone={t.totp ? `positive` : `neutral`}>{t.totp ? `On` : `Off`}</XA1Component></V91></section><div className={`h-16`}/>{r === `name` && <Zle1Component me={t} onClose={a} onSave={(first, last)=>{
        setT((e)=>({
                ...e,
                first,
                last
            }));
        notify(`Your name was updated.`);
        a();
    }}/>}{r === `pw` && <Ble onClose={a} onSave={()=>{
        notify(`Your password was changed.`);
        a();
    }}/>}{r === `on` && <Hle onClose={a} onDone={()=>{
        setT((e)=>({
                ...e,
                totp: true
            }));
        notify(`Two-step verification is on.`);
        a();
    }}/>}{r === `off` && <Ule onClose={a} onDone={()=>{
        setT((e)=>({
                ...e,
                totp: false
            }));
        notify(`Two-step verification is off.`);
        a();
    }}/>}</>;
}
const y9 = [
    {
        id: 1,
        name: `DGPC Haiti`,
        users: 4
    },
    {
        id: 2,
        name: `Ministry of Interior`,
        users: 2
    },
    {
        id: 3,
        name: `Red Cross Haiti`,
        users: 2
    },
    {
        id: 4,
        name: `Statistics Office`,
        users: 2
    },
    {
        id: 5,
        name: `UNDRR Bangkok`,
        users: 1
    },
    {
        id: 6,
        name: `Ministry of Public Health and Population`,
        users: 0
    },
    {
        id: 7,
        name: `Ministry of Agriculture, Natural Resources and Rural Development`,
        users: 0
    },
    {
        id: 8,
        name: `National Centre for Geospatial Information`,
        users: 3
    },
    {
        id: 9,
        name: `Hydrometeorological Unit of Haiti`,
        users: 1
    },
    {
        id: 10,
        name: `Ministry of Public Works, Transport and Communications`,
        users: 0
    },
    {
        id: 11,
        name: `Civil Protection Committee, Ouest`,
        users: 0
    }
];
[
    `Artibonite`,
    `Centre`,
    `Grand'Anse`,
    `Nippes`,
    `Nord`,
    `Nord-Est`,
    `Nord-Ouest`,
    `Sud`,
    `Sud-Est`
].forEach((e, t)=>{
    y9.push({
        id: 20 + t,
        name: `Civil Protection Committee, ${e}`,
        users: t * 3 % 5
    });
    y9.push({
        id: 40 + t,
        name: `Departmental Health Directorate, ${e}`,
        users: +(t % 3 == 0)
    });
});
const Gle = (e)=>`${e} ${e === 1 ? `user` : `users`}`;
function Kle({ w, children }) {
    return <span className={`block truncate`} style={{
        maxWidth: w
    }} title={children}>{children}</span>;
}
function B91({ org, names, onClose, onSave }) {
    let i = !!org;
    let [a, setA] = _.useState(org?.name ?? ``);
    let [s, setS] = _.useState(``);
    let l = (n)=>{
        n.preventDefault();
        let i = a.trim();
        if (i) {
            if (names.some((t)=>t.toLowerCase() === i.toLowerCase() && t !== org?.name)) {
                setS(`An organization with this name already exists.`);
            } else {
                onSave(i);
            }
        } else {
            setS(`Enter a name.`);
        }
    };
    return <OS className={`scrim`} isOpen onOpenChange={(e)=>{
        if (!e) {
            onClose();
        }
    }}><ES className={`modal`}><P_ className={`modal-dialog`}>{({ close })=><form onSubmit={l} noValidate><div className={`modal-head`}><Ao1 slot={`title`} className={`t-section`}>{i ? `Edit organization` : `Add organization`}</Ao1><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body`}><PE className={`field`} value={a} onChange={(e)=>{
            setA(e);
            setS(``);
        }} isInvalid={!!s} autoFocus><Oa className={`field-label`}>{`Name`}</Oa><Od className={`input w-full`}/><Gu className={`field-error`}>{s}</Gu></PE></div><div className={`modal-foot`}><QComponent variant={`secondary`} onPress={close}>{`Cancel`}</QComponent><QComponent variant={`primary`} type={`submit`}>{i ? `Save changes` : `Add organization`}</QComponent></div></form>}</P_></ES></OS>;
}
function Qle1Component({ notify }) {
    let [t, setT] = _.useState(y9);
    let [r, setR] = _.useState(``);
    let [a, setA] = _.useState(1);
    let [s, setS] = _.useState(false);
    let [l, setL] = _.useState(null);
    let [d, setD] = _.useState(null);
    let [p, setP] = _.useState({
        column: `name`,
        direction: `ascending`
    });
    let h = OA(t.filter((e)=>e.name.toLowerCase().includes(r.toLowerCase())), p, (e, t)=>e[t]);
    let [g, setG] = _.useState(25);
    let y = Math.max(1, Math.ceil(h.length / g));
    let b = Math.min(a, y);
    let x = h.slice((b - 1) * g, b * g);
    let S = t.map((e)=>e.name);
    let C = d && d.users > 0;
    return <><div className={`flex flex-wrap items-start justify-between gap-4 pt-8 pb-6`}><div><h1 className={`t-page-title`}>{`Organizations`}</h1><p className={`mt-1 text-fg-2`}>{`The organizations people on this site belong to.`}</p></div><QComponent variant={`primary`} onPress={()=>setS(true)}><OA1 className={`i`} aria-hidden={`true`}/>{`Add organization`}</QComponent></div><div className={`flex flex-wrap items-center gap-2 pb-4`} role={`search`}><JC1 style={{
        width: 340,
        maxWidth: `100%`
    }} aria-label={`Search by name`} value={r} onChange={(e)=>{
        setR(e);
        setA(1);
    }}><Od className={`input w-full`} placeholder={`Search by name`}/></JC1></div><section className={`card overflow-hidden`} aria-label={`Organizations`}><div className={`overflow-x-auto`}><VT1 aria-label={`Organizations`} className={`dtable dtable-static`} sortDescriptor={p} onSortChange={(e)=>{
        setP(e);
        setA(1);
    }}><TT><DAComponent id={`name`} isRowHeader>{`Name`}</DAComponent><DAComponent id={`users`}>{`Users`}</DAComponent><KT1 className={`t-th`}><span className={`sr-only`}>{`Actions`}</span></KT1></TT><JT1 items={x} renderEmptyState={()=><div className={`flex flex-col items-start gap-3 p-6 text-fg-2`}>{r ? <>{`No organizations match "`}{r}{`".`}<QComponent variant={`secondary`} onPress={()=>setR(``)}>{`Clear search`}</QComponent></> : `No organizations yet.`}</div>}>{(e)=><PT id={e.id}><IT><Kle w={560}>{e.name}</Kle></IT><IT className={`tnum`}>{e.users}</IT><IT className={`num`}><span className={`inline-flex gap-1`}><WAComponent text={`Edit organization`}><Y className={`icon-btn`} aria-label={`Edit ${e.name}`} onPress={()=>setL(e)}><NA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent><WAComponent text={`Delete organization`}><Y className={`icon-btn`} aria-label={`Delete ${e.name}`} onPress={()=>setD(e)}><UA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent></span></IT></PT>}</JT1></VT1></div><AAComponent total={h.length} page={b} pageSize={g} onPage={setA} onPageSize={(e)=>{
        setG(e);
        setA(1);
    }} noun={`organizations`}/></section><div className={`h-16`}/>{s && <B91 names={S} onClose={()=>setS(false)} onSave={(t)=>{
        setT((e)=>[
                ...e,
                {
                    id: Date.now(),
                    name: t,
                    users: 0
                }
            ]);
        setS(false);
        notify(`${t} was added.`);
    }}/>}{l && <B91 key={l.id} org={l} names={S} onClose={()=>setL(null)} onSave={(t)=>{
        setT((e)=>e.map((e)=>{
                if (e.id === l.id) {
                    return {
                        ...e,
                        name: t
                    };
                }
                return e;
            }));
        setL(null);
        notify(`Changes saved.`);
    }}/>}<OS className={`scrim`} isOpen={!!d} onOpenChange={(e)=>{
        if (!e) {
            setD(null);
        }
    }}><ES className={`modal`}><P_ className={`modal-dialog`} role={`alertdialog`}>{({ close })=><><div className={`modal-head`}><Ao1 slot={`title`} className={`t-section`}>{C ? `This organization is in use` : `Delete organization`}</Ao1><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body`}>{C ? <><strong>{d?.name}</strong>{` has `}{Gle(d?.users)}{`. Move them to another organization in Access management, then delete it.`}</> : <><strong>{d?.name}</strong>{` will be deleted. This cannot be undone.`}</>}</div><div className={`modal-foot`}>{C ? <QComponent variant={`primary`} onPress={close}>{`Close`}</QComponent> : <><QComponent variant={`secondary`} onPress={close}>{`Cancel`}</QComponent><QComponent variant={`destructive`} onPress={()=>{
            setT((e)=>e.filter((e)=>e.id !== d.id));
            notify(`${d.name} was deleted.`);
            close();
        }}>{`Delete organization`}</QComponent></>}</div></>}</P_></ES></OS></>;
}
function X91({ w, children }) {
    return <span className={`block truncate`} style={{
        maxWidth: w
    }} title={typeof children === `string` ? children : undefined}>{children}</span>;
}
function S9({ title, onClose, onSubmit, submitLabel, destructive, alert, wide, closeLabel = `Close`, children }) {
    return <OS className={`scrim`} isOpen onOpenChange={(e)=>{
        if (!e) {
            onClose();
        }
    }}><ES className={`modal`} style={wide ? {
        width: 560
    } : undefined}><P_ className={`modal-dialog`} role={alert ? `alertdialog` : `dialog`}>{({ close })=><form onSubmit={(e)=>{
            e.preventDefault();
            onSubmit?.();
        }} noValidate><div className={`modal-head`}><Ao1 slot={`title`} className={`t-section`}>{title}</Ao1><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body flex flex-col gap-6`}>{children}</div><div className={`modal-foot`}>{onSubmit ? <><QComponent variant={`secondary`} onPress={close}>{`Cancel`}</QComponent><QComponent variant={destructive ? `destructive` : `primary`} type={`submit`}>{submitLabel}</QComponent></> : <QComponent variant={`primary`} onPress={close}>{closeLabel}</QComponent>}</div></form>}</P_></ES></OS>;
}
function C9Component({ label, value, onChange, error, help, optional, multiline, ...rest }) {
    return <PE className={`field`} value={value} onChange={onChange} isInvalid={!!error} {...rest}><Oa className={`field-label`}>{label}{optional && <span className={`font-normal text-fg-2`}>{` (optional)`}</span>}</Oa>{multiline ? <ME className={`input w-full`} rows={3} style={{
        height: `auto`,
        paddingTop: 6,
        paddingBottom: 6,
        resize: `vertical`
    }}/> : <Od className={`input w-full`}/>}{help && !error && <So1 slot={`description`} className={`field-help`}>{help}</So1>}<Gu className={`field-error`}>{error}</Gu></PE>;
}
function W91({ label, items, value, onChange, placeholder = `Select`, error, help }) {
    return <VC className={`field`} selectedKey={value} onSelectionChange={onChange} isInvalid={!!error}><Oa className={`field-label`}>{label}</Oa><Y className={`select-trigger`}><GC className={`sel-value`}>{({ selectedText })=>selectedText || <span className={`text-fg-2`}>{placeholder}</span>}</GC><Ok className={`i chev`} aria-hidden={`true`}/></Y>{help && !error && <So1 slot={`description`} className={`field-help`}>{help}</So1>}{error && <So1 slot={`errorMessage`} className={`field-error`}>{error}</So1>}<Dg className={`pop`} offset={4}><div className={`pop-card`} style={{
        minWidth: `var(--trigger-width)`,
        maxHeight: 320,
        overflow: `auto`
    }}><Om className={`menu-list`} aria-label={label}>{items.map((e)=><Mm key={e.id} id={e.id} textValue={e.label} className={`menu-item`}>{({ isSelected })=><><span className={`option-label`} style={{
                paddingInlineStart: (e.depth || 0) * 16
            }}>{e.label}</span>{isSelected && <Ek className={`i`} aria-hidden={`true`}/>}</>}</Mm>)}</Om></div></Dg></VC>;
}
function T9Component({ n: n_1, toggle, renderMain, renderActions }) {
    let i = !!n_1.children?.length;
    return <ZO id={n_1.id} textValue={n_1.name} className={`tl-item`} onAction={i ? ()=>toggle(n_1.id) : undefined}><YO>{({ hasChildItems, isExpanded, level })=><div className={`tl-row`} data-branch={hasChildItems ? `` : undefined} style={{
            paddingInlineStart: 8 + (level - 1) * 24
        }}>{hasChildItems ? <Y slot={`chevron`} className={`tl-chev`}><Mk className={`i`} style={{
            transform: isExpanded ? `rotate(90deg)` : `none`,
            transition: `transform var(--dur-fast) var(--ease)`
        }} aria-hidden={`true`}/></Y> : <span className={`tl-chev`} aria-hidden={`true`}/>}{renderMain(n_1, level)}{renderActions && <span className={`flex flex-none gap-1`}>{renderActions(n_1, level)}</span>}</div>}</YO>{n_1.children?.map((e)=><T9Component key={e.id} n={e} toggle={toggle} renderMain={renderMain} renderActions={renderActions}/>)}</ZO>;
}
function E9Component({ label, nodes, expanded, onExpandedChange, renderMain, renderActions, empty }) {
    let s = (e)=>{
        let t = new Set(expanded);
        if (t.has(e)) {
            t.delete(e);
        } else {
            t.add(e);
        }
        onExpandedChange(t);
    };
    return <KO aria-label={label} selectionMode={`none`} expandedKeys={expanded} onExpandedChange={onExpandedChange} className={`tl outline-none`} renderEmptyState={()=><div className={`p-6 text-fg-2`}>{empty}</div>}>{nodes.map((e)=><T9Component key={e.id} n={e} toggle={s} renderMain={renderMain} renderActions={renderActions}/>)}</KO>;
}
const D9 = (e, t = [])=>{
    e.forEach((e)=>{
        if (e.children?.length) {
            t.push(e.id);
            D9(e.children, t);
        }
    });
    return t;
};
function O9(e, t) {
    if (!t.trim()) {
        return e;
    }
    let n = t.toLowerCase();
    return e.reduce((acc, item)=>{
        let i = O9(item.children || [], t);
        if (item.name.toLowerCase().includes(n) || i.length) {
            acc.push({
                ...item,
                children: item.name.toLowerCase().includes(n) && !i.length ? item.children : i
            });
        }
        return acc;
    }, []);
}
const k9 = [
    {
        id: `en`,
        label: `English`
    },
    {
        id: `fr`,
        label: `French`
    },
    {
        id: `es`,
        label: `Spanish`
    },
    {
        id: `ar`,
        label: `Arabic`
    },
    {
        id: `ru`,
        label: `Russian`
    },
    {
        id: `zh`,
        label: `Chinese`
    }
];
function A9Component({ title, note, action, children }) {
    return <><div className={`flex flex-wrap items-end justify-between gap-2 pb-2`}><div><h2 className={`t-section`}>{title}</h2>{note && <p className={`mt-1 text-label text-fg-2`}>{note}</p>}</div>{action}</div><section className={`card mb-8 overflow-hidden`} aria-label={title}><dl>{children}</dl></section></>;
}
function J91({ label, children }) {
    return <div className={`grid grid-cols-1 gap-x-6 gap-y-1 border-b border-border px-6 py-3 last:border-b-0 md:grid-cols-[220px_minmax(0,1fr)]`}><dt className={`text-fg-2`}>{label}</dt><dd className={`min-w-0 break-words text-fg`}>{children}</dd></div>;
}
function M9Component({ s: s_1, onClose, onSave }) {
    let [r, setR] = _.useState(s_1.name);
    let [a, setA] = _.useState(s_1.lang);
    let [s, setS] = _.useState(``);
    return <S9 title={`Edit instance settings`} onClose={onClose} submitLabel={`Save changes`} onSubmit={()=>{
        if (r.trim()) {
            onSave({
                name: r.trim(),
                lang: a
            });
        } else {
            setS(`Enter an instance name.`);
        }
    }}><C9Component label={`Instance name`} value={r} onChange={(e)=>{
        setR(e);
        setS(``);
    }} error={s} help={`Shown in the site selector and in emails.`}/><W91 label={`Language`} items={k9} value={a} onChange={setA} help={`The default language for everyone on this instance.`}/><p className={`text-label`}>{`Changes apply the next time you sign in.`}</p></S9>;
}
function Jle({ notify }) {
    let [t, setT] = _.useState({
        name: `DGPC Haiti`,
        lang: `fr`
    });
    let [r, setR] = _.useState(false);
    return <><div className={`pt-8 pb-6`}><h1 className={`t-page-title`}>{`System settings`}</h1><p className={`mt-1 text-fg-2`}>{`How this instance of DELTA Resilience is set up.`}</p></div><A9Component title={`Instance`} action=<QComponent variant={`secondary`} onPress={()=>setR(true)}><NA1 className={`i`} aria-hidden={`true`}/>{`Edit`}</QComponent>><J91 label={`Instance name`}>{t.name}</J91><J91 label={`Language`}>{k9.find((e)=>e.id === t.lang).label}</J91><J91 label={`Application URL`}>{`https://delta.undrr.org/haiti`}</J91><J91 label={`Name shown in authenticator apps`}>{`DELTA Resilience Haiti`}</J91></A9Component><A9Component title={`Country`} note={`Set when the instance was created. Contact UNDRR to change it.`}><J91 label={`Country`}>{`Haiti`}</J91><J91 label={`Type`}>{`Official`}</J91><J91 label={`Currency`}>{`HTG, Haitian gourde`}</J91></A9Component><A9Component title={`Email`} note={`Set on the server. How DELTA sends invitations and password emails.`}><J91 label={`Transport`}>{`SMTP`}</J91><J91 label={`Host`}>{`smtp.undrr.org`}</J91><J91 label={`Port`}><span className={`tnum`}>{`587`}</span></J91><J91 label={`Secure connection`}>{`Yes`}</J91></A9Component><A9Component title={`Software`}><J91 label={`DELTA Resilience version`}><span className={`tnum`}>{`1.4.2`}</span></J91></A9Component><div className={`h-8`}/>{r && <M9Component s={t} onClose={()=>setR(false)} onSave={(t)=>{
        setT(t);
        setR(false);
        notify(`Settings saved. They apply the next time you sign in.`);
    }}/>}</>;
}
const N9 = (e, t, fr_1, r, i, a)=>({
        id: e,
        name: t,
        names: {
            en: t,
            fr: fr_1
        },
        nationalId: r,
        children: i,
        ...a
    });
const Yle = [
    N9(`HT`, `Haiti`, `Haïti`, `HT`, [
        N9(`HT01`, `Ouest`, `Ouest`, `HT01`, [
            N9(`HT011`, `Port-au-Prince`, `Port-au-Prince`, `HT011`, [
                N9(`HT0111`, `Port-au-Prince`, `Port-au-Prince`, `HT0111`, undefined, {
                    linked: true,
                    geometry: true
                }),
                N9(`HT0112`, `Delmas`, `Delmas`, `HT0112`, undefined, {
                    linked: true,
                    geometry: true
                }),
                N9(`HT0113`, `Carrefour`, `Carrefour`, `HT0113`, undefined, {
                    geometry: true
                }),
                N9(`HT0114`, `Pétion-Ville`, `Pétion-Ville`, `HT0114`, undefined, {
                    geometry: true
                }),
                N9(`HT0115`, `Kenscoff`, `Kenscoff`, `HT0115`)
            ], {
                geometry: true
            }),
            N9(`HT012`, `Léogâne`, `Léogâne`, `HT012`, [
                N9(`HT0121`, `Léogâne`, `Léogâne`, `HT0121`, undefined, {
                    linked: true
                }),
                N9(`HT0122`, `Petit-Goâve`, `Petit-Goâve`, `HT0122`),
                N9(`HT0123`, `Grand-Goâve`, `Grand-Goâve`, `HT0123`)
            ]),
            N9(`HT013`, `Croix-des-Bouquets`, `Croix-des-Bouquets`, `HT013`)
        ], {
            geometry: true
        }),
        N9(`HT02`, `South-East`, `Sud-Est`, `HT02`, [
            N9(`HT021`, `Jacmel`, `Jacmel`, `HT021`),
            N9(`HT022`, `Bainet`, `Bainet`, `HT022`),
            N9(`HT023`, `Belle-Anse`, `Belle-Anse`, `HT023`)
        ], {
            geometry: true
        }),
        N9(`HT03`, `North`, `Nord`, `HT03`, [
            N9(`HT031`, `Cap-Haïtien`, `Cap-Haïtien`, `HT031`, [
                N9(`HT0311`, `Cap-Haïtien`, `Cap-Haïtien`, `HT0311`),
                N9(`HT0312`, `Quartier-Morin`, `Quartier-Morin`, `HT0312`),
                N9(`HT0313`, `Limonade`, `Limonade`, `HT0313`)
            ]),
            N9(`HT032`, `Acul-du-Nord`, `Acul-du-Nord`, `HT032`)
        ], {
            geometry: true
        }),
        N9(`HT04`, `North-East`, `Nord-Est`, `HT04`, undefined, {
            geometry: true
        }),
        N9(`HT05`, `Artibonite`, `Artibonite`, `HT05`, [
            N9(`HT051`, `Gonaïves`, `Gonaïves`, `HT051`),
            N9(`HT052`, `Saint-Marc`, `Saint-Marc`, `HT052`),
            N9(`HT053`, `Dessalines`, `Dessalines`, `HT053`)
        ], {
            geometry: true
        }),
        N9(`HT06`, `Centre`, `Centre`, `HT06`, undefined, {
            geometry: true
        }),
        N9(`HT07`, `South`, `Sud`, `HT07`, [
            N9(`HT071`, `Les Cayes`, `Les Cayes`, `HT071`, undefined, {
                linked: true
            }),
            N9(`HT072`, `Port-Salut`, `Port-Salut`, `HT072`)
        ], {
            geometry: true
        }),
        N9(`HT08`, `Grand'Anse`, `Grand'Anse`, `HT08`, [
            N9(`HT081`, `Jérémie`, `Jérémie`, `HT081`, undefined, {
                linked: true
            })
        ], {
            geometry: true
        }),
        N9(`HT09`, `North-West`, `Nord-Ouest`, `HT09`, undefined, {
            geometry: true
        }),
        N9(`HT10`, `Nippes`, `Nippes`, `HT10`, undefined, {
            geometry: true
        })
    ], {
        geometry: true,
        country: true
    })
];
const P9 = (e)=>e.reduce((acc, item)=>acc + 1 + P9(item.children || []), 0);
const F9 = (e, t)=>{
    for (let n of e){
        if (n.id === t) {
            return n;
        }
        let e = n.children && F9(n.children, t);
        if (e) {
            return e;
        }
    }
    return null;
};
const I9 = (e, t, n = null)=>{
    for (let r of e){
        if (r.id === t) {
            return n;
        }
        let e = r.children && I9(r.children, t, r);
        if (e !== undefined) {
            return e;
        }
    }
};
const L9 = (e, depth = 0, n, r = [])=>{
    e.forEach((e)=>{
        if (e.id !== n) {
            r.push({
                id: e.id,
                label: e.name,
                depth
            });
            L9(e.children || [], depth + 1, n, r);
        }
    });
    return r;
};
const R9 = (e, t)=>e.map((e)=>t({
            ...e,
            children: e.children ? R9(e.children, t) : undefined
        }));
const z9 = (e, t)=>e.filter((e)=>e.id !== t).map((e)=>({
            ...e,
            children: e.children ? z9(e.children, t) : undefined
        }));
const B9 = (e, parent, n)=>{
    if (parent === `none`) {
        return [
            ...e,
            n
        ];
    }
    return R9(e, (e)=>{
        if (e.id === parent) {
            return {
                ...e,
                children: [
                    ...e.children || [],
                    n
                ]
            };
        }
        return e;
    });
};
function Xle({ id, name }) {
    let n = 0;
    for (let t of id){
        n = (n * 31 + t.charCodeAt(0)) % 997;
    }
    let points = Array.from({
        length: 11
    }, (e, t)=>{
        let r = t / 11 * Math.PI * 2;
        let i = 44 + n * (t + 3) * 7 % 22;
        return `${(160 + Math.cos(r) * i * 1.9).toFixed(1)},${(70 + Math.sin(r) * i * 0.95).toFixed(1)}`;
    }).join(` `);
    return <svg viewBox={`0 0 320 140`} role={`img`} aria-label={`Boundary of ${name} on a map`} className={`block h-[140px] w-full rounded-lg border border-border bg-inset`}><polygon points={points} fill={`var(--accent-100)`} stroke={`var(--accent)`} strokeWidth={`1.5`} strokeLinejoin={`round`}/></svg>;
}
function Zle({ tree, item, parentId, onClose, onSave }) {
    let [a, setA] = _.useState({
        parent: item ? I9(tree, item.id)?.id ?? `none` : parentId ?? `none`,
        en: item?.names.en ?? ``,
        fr: item?.names.fr ?? ``,
        nationalId: item?.nationalId ?? ``,
        geometry: !!item?.geometry,
        file: null,
        country: !!item?.country
    });
    let [s, setS] = _.useState({});
    let l = (e)=>(t)=>{
            setA((n)=>({
                    ...n,
                    [e]: t
                }));
            setS((t)=>({
                    ...t,
                    [e]: undefined
                }));
        };
    let u = [
        {
            id: `none`,
            label: `None (top level)`
        },
        ...L9(tree, 0, item?.id)
    ];
    return <S9 wide title={item ? `Edit division` : `Add division`} onClose={onClose} submitLabel={item ? `Save changes` : `Add division`} onSubmit={()=>{
        let n = {};
        if (!a.en.trim()) {
            n.en = `Enter the name in English.`;
        }
        if (a.nationalId.trim()) {
            if (L9(tree).some((n)=>n.id !== item?.id && F9(tree, n.id).nationalId === a.nationalId.trim())) {
                n.nationalId = `Another division already uses this ID.`;
            }
        } else {
            n.nationalId = `Enter the national ID.`;
        }
        setS(n);
        if (!Object.keys(n).length) {
            onSave(a);
        }
    }}><W91 label={`Belongs to`} items={u} value={a.parent} onChange={l(`parent`)} help={`The division one level up.`}/><div className={`grid grid-cols-1 gap-6 md:grid-cols-2`}><C9Component label={`Name (English)`} value={a.en} onChange={l(`en`)} error={s.en}/><C9Component label={`Name (French)`} optional value={a.fr} onChange={l(`fr`)}/></div><C9Component label={`National ID`} value={a.nationalId} onChange={l(`nationalId`)} error={s.nationalId} help={`The code your country uses for this division, for example HT0112.`}/><div className={`field`}><span className={`field-label`}>{`Boundary `}<span className={`font-normal text-fg-2`}>{`(optional)`}</span></span>{item?.geometry && !a.file && <Xle id={item.id} name={item.name}/>}<div className={`flex flex-wrap items-center gap-2`}><span className={`text-fg`}>{a.file ? a.file : a.geometry ? `Boundary file uploaded` : `No boundary file`}</span><Yx1 acceptedFileTypes={[
        `.geojson`,
        `.json`
    ]} onSelect={(e)=>{
        if (e && e[0]) {
            setA((t)=>({
                    ...t,
                    file: e[0].name,
                    geometry: true
                }));
        }
    }}><QComponent variant={`secondary`}><GA1 className={`i`} aria-hidden={`true`}/>{a.geometry ? `Replace file` : `Upload file`}</QComponent></Yx1>{item?.geometry && !a.file && <QComponent variant={`ghost`}><Bk className={`i`} aria-hidden={`true`}/>{`Download`}</QComponent>}</div><span className={`field-help`}>{`A GeoJSON file with the outline of this division. It is used to show the division on maps.`}</span></div>{item && tree.length === 1 && tree[0].id === item.id && a.parent === `none` && <div className={`field`}><Cd className={`check`} isSelected={a.country} onChange={l(`country`)}><span className={`box`}><Ek className={`i`} aria-hidden={`true`}/></span>{`This is the whole country (level 0)`}</Cd><span className={`field-help`}>{`Its boundary is used as the country outline. The divisions inside it start at level 1.`}</span></div>}</S9>;
}
function Qle({ onClose, onDone }) {
    let [n, setN] = _.useState([]);
    let [i, setI] = _.useState(``);
    let [o, setO] = _.useState(false);
    if (o) {
        return <S9 wide title={`Upload finished`} onClose={onClose}><UAComponent tone={`warning`} title={`142 divisions imported, 2 failed`}>{`Fix the rows below in your file and upload it again. Divisions that were imported are not added twice.`}</UAComponent><div className={`overflow-x-auto rounded-lg border border-border`}><table className={`dtable dtable-static`} style={{
            minWidth: 0
        }}><thead><tr><th className={`t-th`} scope={`col`}>{`ID in file`}</th><th className={`t-th`} scope={`col`}>{`Problem`}</th></tr></thead><tbody><tr><td className={`tnum`}>{`HT0634`}</td><td style={{
            whiteSpace: `normal`
        }}>{`The parent HT063 is not in the file.`}</td></tr><tr><td className={`tnum`}>{`HT0915`}</td><td style={{
            whiteSpace: `normal`
        }}>{`The boundary file HT0915.geojson is missing from the ZIP.`}</td></tr></tbody></table></div></S9>;
    }
    return <S9 wide title={`Upload divisions`} onClose={onClose} submitLabel={`Upload and import`} onSubmit={()=>{
        if (n.length) {
            setO(true);
            onDone();
        } else {
            setI(`Choose a ZIP file to upload.`);
        }
    }}><p>{`Upload one ZIP file with a CSV list of your divisions and a GeoJSON boundary file for each one. Existing divisions with the same ID are updated.`}</p><div className={`flex flex-col gap-2`}><VAComponent hint={`One ZIP file, up to 200 MB`} onFiles={(e)=>{
        setN(e.slice(0, 1));
        setI(``);
    }}/>{n.length > 0 && <p className={`text-fg`} role={`status`}>{`Selected file: `}{n[0].name}</p>}{i && <p className={`field-error`} role={`alert`}>{i}</p>}</div><div><QComponent variant={`ghost`}><Bk className={`i`} aria-hidden={`true`}/>{`Download an example ZIP`}</QComponent></div></S9>;
}
function $le({ notify }) {
    let [t, setT] = _.useState(Yle);
    let [r, setR] = _.useState(``);
    let [a, setA] = _.useState(new Set([
        `HT`,
        `HT01`
    ]));
    let [s, setS] = _.useState(null);
    let l = _.useMemo(()=>O9(t, r), [
        t,
        r
    ]);
    let u = r.trim() ? new Set(D9(l)) : a;
    let d = P9(l);
    let f = t.length === 1 && !!t[0].country;
    let p = (e)=>{
        if (f) {
            if (e === 1) {
                return `Country`;
            }
            return `Level ${e - 1}`;
        }
        return `Level ${e}`;
    };
    let m = ()=>setS(null);
    let h = s?.kind === `delete` ? P9(s.item.children || []) : 0;
    return <><div className={`flex flex-wrap items-start justify-between gap-4 pt-8 pb-6`}><div className={`min-w-0 max-w-[640px] flex-1 basis-[320px]`}><h1 className={`t-page-title`}>{`Geographic levels`}</h1><p className={`mt-1 text-fg-2`}>{`The administrative divisions of the country, used to say where an event happened.`}</p></div><div className={`flex flex-wrap gap-2`}><QComponent variant={`secondary`} onPress={()=>setS({
            kind: `upload`
        })}><GA1 className={`i`} aria-hidden={`true`}/>{`Upload ZIP`}</QComponent><QComponent variant={`secondary`} onPress={()=>notify(`${P9(t)} divisions exported to CSV.`)}><Bk className={`i`} aria-hidden={`true`}/>{`Export CSV`}</QComponent><QComponent variant={`primary`} onPress={()=>setS({
            kind: `add`
        })}><OA1 className={`i`} aria-hidden={`true`}/>{`Add division`}</QComponent></div></div><div className={`flex flex-wrap items-center gap-2 pb-4`}><JC1 style={{
        width: 340,
        maxWidth: `100%`
    }} aria-label={`Search divisions`} value={r} onChange={setR}><Od className={`input w-full`} placeholder={`Search divisions`}/></JC1><span className={`ml-auto flex gap-2`}><QComponent variant={`ghost`} isDisabled={!!r.trim()} onPress={()=>setA(new Set(D9(t)))}>{`Expand all`}</QComponent><QComponent variant={`ghost`} isDisabled={!!r.trim()} onPress={()=>setA(new Set)}>{`Collapse all`}</QComponent></span></div><section className={`card overflow-hidden`} aria-label={`Divisions`}><div className={`tl-head`} aria-hidden={`true`}><span className={`min-w-0 flex-1`}>{`Name`}</span><span className={`tl-col hidden w-[96px] md:block`}>{`Level`}</span><span className={`tl-col hidden w-[120px] md:block`}>{`National ID`}</span><span className={`tl-col hidden w-[96px] lg:block`}>{`Boundary`}</span><span className={`w-[104px] flex-none`}/></div><E9Component label={`Divisions`} nodes={l} expanded={u} onExpandedChange={(e)=>{
        if (!r.trim()) {
            setA(new Set(e));
        }
    }} empty={r.trim() ? `No divisions match "${r}".` : `No divisions yet. Upload a ZIP file with your divisions, or add them one by one.`} renderMain={(e, t)=><><span className={`min-w-0 flex-1 truncate text-fg`} title={e.name}>{e.name}</span><span className={`tl-col hidden w-[96px] md:block`}>{p(t)}</span><span className={`tl-col hidden w-[120px] md:block`} style={{
            fontFamily: `var(--font-mono)`
        }}>{e.nationalId || `-`}</span><span className={`tl-col hidden w-[96px] lg:block`}>{e.geometry ? <span className={`inline-flex items-center gap-1`}><Ek className={`i`} aria-hidden={`true`}/>{`Uploaded`}</span> : `None`}</span></>} renderActions={(e)=><><WAComponent text={`Add a division inside`}><Y className={`icon-btn`} aria-label={`Add a division inside ${e.name}`} onPress={()=>setS({
                kind: `add`,
                parentId: e.id
            })}><OA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent><WAComponent text={`Edit division`}><Y className={`icon-btn`} aria-label={`Edit ${e.name}`} onPress={()=>setS({
                kind: `edit`,
                item: e
            })}><NA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent><WAComponent text={`Delete division`}><Y className={`icon-btn`} aria-label={`Delete ${e.name}`} onPress={()=>setS({
                kind: `delete`,
                item: e
            })}><UA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent></>}/><div className={`border-t border-border px-4 py-3 text-fg-2`}>{d}{` `}{d === 1 ? `division` : `divisions`}{r.trim() ? ` match your search` : ``}</div></section><div className={`h-16`}/>{(s?.kind === `add` || s?.kind === `edit`) && <Zle key={s.item?.id ?? s.parentId ?? `new`} tree={t} item={s.item} parentId={s.parentId} onClose={m} onSave={(r)=>{
        let i = {
            en: r.en.trim(),
            fr: r.fr.trim()
        };
        if (s.kind === `add`) {
            let a = {
                id: `n${Date.now()}`,
                name: i.en,
                names: i,
                nationalId: r.nationalId.trim(),
                geometry: r.geometry
            };
            setT((e)=>B9(e, r.parent, a));
            if (r.parent !== `none`) {
                setA((e)=>new Set([
                        ...e,
                        r.parent,
                        ...function e(n, r = []) {
                            let i = I9(t, n);
                            if (i) {
                                return e(i.id, [
                                    ...r,
                                    i.id
                                ]);
                            }
                            return r;
                        }(r.parent)
                    ]));
            }
            notify(`${i.en} was added.`);
        } else {
            let a = I9(t, s.item.id)?.id ?? `none`;
            let c = {
                ...s.item,
                name: i.en,
                names: i,
                nationalId: r.nationalId.trim(),
                geometry: r.geometry,
                country: r.country
            };
            setT((e)=>{
                if (a === r.parent) {
                    return R9(e, (e)=>{
                        if (e.id === c.id) {
                            return {
                                ...c,
                                children: e.children
                            };
                        }
                        return e;
                    });
                }
                return B9(z9(e, c.id), r.parent, c);
            });
            if (a !== r.parent && r.parent !== `none`) {
                setA((e)=>new Set([
                        ...e,
                        r.parent
                    ]));
            }
            notify(a === r.parent ? `Changes saved.` : `${i.en} was moved.`);
        }
        m();
    }}/>}{s?.kind === `upload` && <Qle onClose={m} onDone={()=>{}}/>}{s?.kind === `delete` && (h > 0 ? <S9 alert title={`This division has divisions inside it`} onClose={m}><p><strong>{s.item.name}</strong>{` has `}{h}{` `}{h === 1 ? `division` : `divisions`}{` inside it. Delete or move them first.`}</p></S9> : s.item.linked ? <S9 alert title={`This division is in use`} onClose={m}><p><strong>{s.item.name}</strong>{` is used by recorded events, so it cannot be deleted. You can still rename it.`}</p></S9> : <S9 alert destructive title={`Delete division`} onClose={m} submitLabel={`Delete division`} onSubmit={()=>{
        setT((e)=>z9(e, s.item.id));
        notify(`${s.item.name} was deleted.`);
        m();
    }}><p><strong>{s.item.name}</strong>{` will be deleted. This cannot be undone.`}</p></S9>)}</>;
}
const eue = [
    `Type`,
    `Sector`,
    `Sub-sector`,
    `Category`
];
let tue = 0;
const V9 = (e, description, n)=>({
        id: `s${++tue}`,
        name: e,
        description,
        children: n
    });
const H9 = [
    V9(`Social`, `Services and assets that support people's living conditions.`, [
        V9(`Housing`, `Dwellings and household goods.`, [
            V9(`Urban housing`, `Dwellings in towns and cities.`),
            V9(`Rural housing`, `Dwellings outside towns and cities.`)
        ]),
        V9(`Education`, `Schools, universities and training centres.`, [
            V9(`Pre-primary and primary`, `Education up to the end of primary school.`),
            V9(`Secondary`, `Lower and upper secondary education.`),
            V9(`Tertiary and vocational`, `Universities and vocational training.`)
        ]),
        V9(`Health`, `Hospitals, health centres and public health services.`, [
            V9(`Hospitals`, `Facilities with inpatient care.`),
            V9(`Primary health care`, `Health centres, clinics and dispensaries.`)
        ]),
        V9(`Culture`, `Heritage sites, museums, libraries and cultural practice.`)
    ]),
    V9(`Productive`, `Sectors that produce goods and services for sale.`, [
        V9(`Agriculture`, `Crops, livestock, fisheries and forestry.`, [
            V9(`Crops`, `Annual and permanent crops.`, [
                V9(`Cereals`, `Maize, rice, sorghum and other cereals.`),
                V9(`Roots and tubers`, `Cassava, yam, sweet potato and other roots.`),
                V9(`Fruit and vegetables`, `Fruit trees and vegetable growing.`)
            ]),
            V9(`Livestock`, `Cattle, goats, pigs, poultry and their housing.`),
            V9(`Fisheries and aquaculture`, `Fishing boats, gear, landing sites and fish farms.`),
            V9(`Forestry`, `Natural and planted forest.`)
        ]),
        V9(`Industry`, `Manufacturing, mining and construction.`),
        V9(`Commerce`, `Wholesale and retail trade, markets.`),
        V9(`Tourism`, `Hotels, restaurants and tourist sites.`)
    ]),
    V9(`Infrastructure`, `Networks and facilities that other sectors depend on.`, [
        V9(`Transport`, `Roads, bridges, ports and airports.`, [
            V9(`Roads and bridges`, `National, departmental and local roads.`),
            V9(`Ports`, `Sea ports and landing stages.`),
            V9(`Airports`, `Runways and terminals.`)
        ]),
        V9(`Energy`, `Electricity generation, transmission and distribution, and fuel supply.`),
        V9(`Water and sanitation`, `Water supply, sewerage and solid waste.`, [
            V9(`Water supply`, `Treatment plants, networks and wells.`),
            V9(`Sanitation`, `Sewerage, latrines and waste.`)
        ]),
        V9(`Telecommunications`, `Mobile, fixed and broadcast networks.`)
    ]),
    V9(`Cross-cutting`, `Themes that cut across the other sectors.`, [
        V9(`Environment`, `Ecosystems, protected areas and environmental services.`),
        V9(`Governance`, `Public administration buildings and services.`),
        V9(`Disaster risk reduction`, `Early warning systems, shelters and emergency services.`)
    ])
];
const U9 = (e)=>e.reduce((acc, item)=>acc + 1 + U9(item.children || []), 0);
function Nue() {
    let [e, setE] = _.useState(``);
    let [n, setN] = _.useState(new Set(H9.map((e)=>e.id)));
    let i = _.useMemo(()=>O9(H9, e), [
        e
    ]);
    let a = e.trim() ? new Set(D9(i)) : n;
    let o = U9(i);
    return <><div className={`pt-8 pb-6`}><h1 className={`t-page-title`}>{`Sectors`}</h1><p className={`mt-1 text-fg-2`}>{`The sectors used to classify losses and damages. The list is the same for every country and cannot be changed here.`}</p></div><div className={`flex flex-wrap items-center gap-2 pb-4`}><JC1 style={{
        width: 340,
        maxWidth: `100%`
    }} aria-label={`Search sectors`} value={e} onChange={setE}><Od className={`input w-full`} placeholder={`Search sectors`}/></JC1><span className={`ml-auto flex gap-2`}><QComponent variant={`ghost`} isDisabled={!!e.trim()} onPress={()=>setN(new Set(D9(H9)))}>{`Expand all`}</QComponent><QComponent variant={`ghost`} isDisabled={!!e.trim()} onPress={()=>setN(new Set)}>{`Collapse all`}</QComponent></span></div><section className={`card overflow-hidden`} aria-label={`Sectors`}><div className={`tl-head`} aria-hidden={`true`}><span className={`min-w-0 flex-1`}>{`Name`}</span><span className={`tl-col w-[96px]`}>{`Level`}</span><span className={`tl-col hidden w-[440px] lg:block`}>{`Description`}</span></div><E9Component label={`Sectors`} nodes={i} expanded={a} onExpandedChange={(t)=>{
        if (!e.trim()) {
            setN(new Set(t));
        }
    }} empty={`No sectors match "${e}".`} renderMain={(e, t)=><><span className={`min-w-0 flex-1 truncate text-fg`} title={e.name}>{e.name}</span><span className={`tl-col w-[96px]`}>{eue[t - 1]}</span><span className={`tl-col hidden w-[440px] lg:block`} title={e.description}>{e.description}</span></>}/><div className={`border-t border-border px-4 py-3 text-fg-2`}>{o}{` `}{o === 1 ? `sector` : `sectors`}{e.trim() ? ` match your search` : ``}</div></section><div className={`h-16`}/></>;
}
const rue = [
    {
        id: 1,
        name: `National statistics sync`,
        by: `anna.charles@ihsi.ht`,
        secret: `dk_7f3a9c2e41b84d06a5e2c97b10f3d8aa`,
        created: `2026-09-18`
    },
    {
        id: 2,
        name: `Early warning dashboard`,
        by: `marie.joseph@dgpc.gouv.ht`,
        secret: `dk_b21e0d7c9a4f4c1e8d3360f5a7b942c1`,
        created: `2026-08-04`
    },
    {
        id: 3,
        name: `Red Cross field app`,
        by: `louis.gabriel@redcross.ht`,
        secret: `dk_04c8e6a1f7d24b93b0a5d1e86c7f3920`,
        created: `2026-06-22`
    }
];
const iue = (created)=>new Date(created).toLocaleDateString(`en-GB`, {
        day: `2-digit`,
        month: `short`,
        year: `numeric`
    });
const aue = ()=>`dk_${Array.from({
        length: 32
    }, ()=>`0123456789abcdef`[Math.floor(Math.random() * 16)]).join(``)}`;
const W9 = (secret)=>{
    try {
        navigator.clipboard.writeText(secret).catch(()=>{});
    } catch  {}
};
function G9Component({ item, names, onClose, onSave }) {
    let [i, setI] = _.useState(item?.name ?? ``);
    let [o, setO] = _.useState(``);
    return <S9 title={item ? `Rename API key` : `Add API key`} onClose={onClose} submitLabel={item ? `Save changes` : `Create key`} onSubmit={()=>{
        let n = i.trim();
        if (n) {
            if (names.some((t)=>t.toLowerCase() === n.toLowerCase() && t !== item?.name)) {
                setO(`A key with this name already exists.`);
            } else {
                onSave(n);
            }
        } else {
            setO(`Enter a name.`);
        }
    }}><C9Component label={`Name`} value={i} onChange={(e)=>{
        setI(e);
        setO(``);
    }} error={o} autoFocus help={`Name the key after the application that will use it.`}/></S9>;
}
function Oue({ notify }) {
    let [t, setT] = _.useState(rue);
    let [r, setR] = _.useState({
        column: `created`,
        direction: `descending`
    });
    let [a, setA] = _.useState(1);
    let [s, setS] = _.useState(25);
    let [l, setL] = _.useState(false);
    let [d, setD] = _.useState(null);
    let [p, setP] = _.useState(null);
    let [h, setH] = _.useState(null);
    let v = OA(t, r, (e, t)=>e[t]);
    let y = Math.min(a, Math.max(1, Math.ceil(v.length / s)));
    let b = v.slice((y - 1) * s, y * s);
    let x = t.map((e)=>e.name);
    return <><div className={`flex flex-wrap items-start justify-between gap-4 pt-8 pb-6`}><div><h1 className={`t-page-title`}>{`API keys`}</h1><p className={`mt-1 text-fg-2`}>{`Keys that let other applications read and send data for this site.`}</p></div><QComponent variant={`primary`} onPress={()=>setL(true)}><OA1 className={`i`} aria-hidden={`true`}/>{`Add API key`}</QComponent></div><section className={`card overflow-hidden`} aria-label={`API keys`}><div className={`overflow-x-auto`}><VT1 aria-label={`API keys`} className={`dtable dtable-static`} sortDescriptor={r} onSortChange={(e)=>{
        setR(e);
        setA(1);
    }}><TT><DAComponent id={`name`} isRowHeader>{`Name`}</DAComponent><KT1 className={`t-th`}>{`Key`}</KT1><DAComponent id={`by`}>{`Managed by`}</DAComponent><DAComponent id={`created`}>{`Created`}</DAComponent><KT1 className={`t-th`}><span className={`sr-only`}>{`Actions`}</span></KT1></TT><JT1 items={b} renderEmptyState={()=><div className={`flex flex-col items-start gap-3 p-6 text-fg-2`}>{`No API keys yet. Add one when another application needs access to this site's data.`}<QComponent variant={`secondary`} onPress={()=>setL(true)}>{`Add API key`}</QComponent></div>}>{(t)=><PT id={t.id}><IT><X91 w={320}>{t.name}</X91></IT><IT><span className={`inline-flex items-center gap-1`}><span style={{
            fontFamily: `var(--font-mono)`
        }}>{t.secret.slice(0, 5)}{`…`}</span><WAComponent text={`Copy key`}><Y className={`icon-btn`} aria-label={`Copy key for ${t.name}`} onPress={()=>{
            W9(t.secret);
            notify(`Key copied.`);
        }}><Rk className={`i`} aria-hidden={`true`}/></Y></WAComponent></span></IT><IT><X91 w={260}>{t.by}</X91></IT><IT className={`tnum`}>{iue(t.created)}</IT><IT className={`num`}><span className={`inline-flex gap-1`}><WAComponent text={`Rename key`}><Y className={`icon-btn`} aria-label={`Rename ${t.name}`} onPress={()=>setD(t)}><NA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent><WAComponent text={`Delete key`}><Y className={`icon-btn`} aria-label={`Delete ${t.name}`} onPress={()=>setP(t)}><UA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent></span></IT></PT>}</JT1></VT1></div><AAComponent total={v.length} page={y} pageSize={s} onPage={setA} onPageSize={(e)=>{
        setS(e);
        setA(1);
    }} noun={`keys`}/></section><div className={`h-16`}/>{l && <G9Component names={x} onClose={()=>setL(false)} onSave={(e)=>{
        let t = {
            id: Date.now(),
            name: e,
            by: `user@example.org`,
            secret: aue(),
            created: new Date().toISOString().slice(0, 10)
        };
        setT((e)=>[
                t,
                ...e
            ]);
        setL(false);
        setH(t);
    }}/>}{d && <G9Component key={d.id} item={d} names={x} onClose={()=>setD(null)} onSave={(t)=>{
        setT((e)=>e.map((e)=>{
                if (e.id === d.id) {
                    return {
                        ...e,
                        name: t
                    };
                }
                return e;
            }));
        setD(null);
        notify(`Changes saved.`);
    }}/>}{h && <S9 wide title={`API key created`} onClose={()=>setH(null)} closeLabel={`Done`}><UAComponent tone={`success`} title={`${h.name} is ready to use`}>{`Copy the key and add it to the application that needs it.`}</UAComponent><div className={`flex items-end gap-2`}><PE className={`field min-w-0 flex-1`} value={h.secret} isReadOnly><Oa className={`field-label`}>{`Key`}</Oa><Od className={`input w-full`} style={{
        fontFamily: `var(--font-mono)`
    }} onFocus={(e)=>e.target.select()}/></PE><QComponent variant={`secondary`} onPress={()=>{
        W9(h.secret);
        notify(`Key copied.`);
    }}><Rk className={`i`} aria-hidden={`true`}/>{`Copy key`}</QComponent></div></S9>}{p && <S9 alert destructive title={`Delete API key`} onClose={()=>setP(null)} submitLabel={`Delete key`} onSubmit={()=>{
        setT((e)=>e.filter((e)=>e.id !== p.id));
        notify(`${p.name} was deleted.`);
        setP(null);
    }}><p><strong>{p.name}</strong>{` will be deleted. Applications that use this key will stop working straight away. This cannot be undone.`}</p></S9>}</>;
}
const sue = [
    `Agriculture`,
    `Commerce`,
    `Education`,
    `Energy`,
    `Fisheries`,
    `Health`,
    `Housing`,
    `Telecommunications`,
    `Tourism`,
    `Transport`,
    `Water and sanitation`
];
const K9 = (e, t, category, r, notes = ``)=>({
        id: e,
        name: t,
        category,
        sectors: r,
        notes,
        nationalId: ``,
        builtIn: true
    });
const cue = [
    {
        id: 101,
        name: `Community cyclone shelter`,
        category: `Public buildings`,
        sectors: [
            `Housing`,
            `Education`
        ],
        notes: `Shelters built under the 2019 national programme. Often shared with a school.`,
        nationalId: `HT-ABR`,
        builtIn: false
    },
    {
        id: 102,
        name: `Tap-tap station`,
        category: `Transport facilities`,
        sectors: [
            `Transport`
        ],
        notes: ``,
        nationalId: `HT-TTS`,
        builtIn: false
    },
    {
        id: 103,
        name: `Lakou (shared family compound)`,
        category: `Dwellings`,
        sectors: [
            `Housing`
        ],
        notes: `Counted as one asset per compound, not per house.`,
        nationalId: ``,
        builtIn: false
    },
    K9(1, `Primary school`, `Education facilities`, [
        `Education`
    ], `Includes classrooms, furniture and teaching materials.`),
    K9(2, `Secondary school`, `Education facilities`, [
        `Education`
    ]),
    K9(3, `Hospital`, `Health facilities`, [
        `Health`
    ], `Facilities with inpatient care.`),
    K9(4, `Health centre`, `Health facilities`, [
        `Health`
    ]),
    K9(5, `Dwelling, permanent materials`, `Dwellings`, [
        `Housing`
    ]),
    K9(6, `Dwelling, light materials`, `Dwellings`, [
        `Housing`
    ]),
    K9(7, `Paved road`, `Roads and bridges`, [
        `Transport`
    ], `Measured in kilometres.`),
    K9(8, `Unpaved road`, `Roads and bridges`, [
        `Transport`
    ]),
    K9(9, `Bridge`, `Roads and bridges`, [
        `Transport`
    ]),
    K9(10, `Water treatment plant`, `Water supply`, [
        `Water and sanitation`
    ]),
    K9(11, `Water distribution network`, `Water supply`, [
        `Water and sanitation`
    ]),
    K9(12, `Power substation`, `Electricity`, [
        `Energy`
    ]),
    K9(13, `Distribution line`, `Electricity`, [
        `Energy`
    ]),
    K9(14, `Mobile network tower`, `Networks`, [
        `Telecommunications`
    ]),
    K9(15, `Irrigation canal`, `Farm infrastructure`, [
        `Agriculture`,
        `Water and sanitation`
    ]),
    K9(16, `Grain storage facility`, `Farm infrastructure`, [
        `Agriculture`
    ]),
    K9(17, `Fishing boat`, `Vessels and gear`, [
        `Fisheries`
    ]),
    K9(18, `Market building`, `Trade facilities`, [
        `Commerce`
    ]),
    K9(19, `Hotel`, `Accommodation`, [
        `Tourism`
    ]),
    K9(20, `Port facility`, `Ports and airports`, [
        `Transport`,
        `Commerce`,
        `Fisheries`
    ]),
    K9(21, `Airport runway`, `Ports and airports`, [
        `Transport`
    ]),
    K9(22, `Solar mini-grid`, `Electricity`, [
        `Energy`
    ]),
    K9(23, `Livestock shelter`, `Farm infrastructure`, [
        `Agriculture`
    ]),
    K9(24, `Cold storage room`, `Trade facilities`, [
        `Commerce`,
        `Fisheries`,
        `Agriculture`
    ]),
    K9(25, `University building`, `Education facilities`, [
        `Education`
    ]),
    K9(26, `Sewage treatment plant`, `Sanitation`, [
        `Water and sanitation`
    ]),
    K9(27, `Guest house`, `Accommodation`, [
        `Tourism`
    ])
];
function Lue({ list }) {
    if (!list.length) {
        return <span className={`text-fg-2`}>{`None`}</span>;
    }
    let t = list.slice(0, 2).join(`, `);
    return <span title={list.join(`, `)}>{t}{list.length > 2 && <span className={`text-fg-2`}>{` +`}{list.length - 2}</span>}</span>;
}
function Q91({ item, onClose, onSave }) {
    let [r, setR] = _.useState({
        name: item?.name ?? ``,
        category: item?.category ?? ``,
        nationalId: item?.nationalId ?? ``,
        notes: item?.notes ?? ``,
        sectors: item?.sectors ?? []
    });
    let [a, setA] = _.useState(``);
    let s = (e)=>(t)=>{
            setR((n)=>({
                    ...n,
                    [e]: t
                }));
            if (e === `name`) {
                setA(``);
            }
        };
    return <S9 wide title={item ? `Edit asset` : `Add asset`} onClose={onClose} submitLabel={item ? `Save changes` : `Add asset`} onSubmit={()=>{
        if (r.name.trim()) {
            onSave({
                ...r,
                name: r.name.trim()
            });
        } else {
            setA(`Enter a name.`);
        }
    }}><C9Component label={`Name`} value={r.name} onChange={s(`name`)} error={a} autoFocus/><div className={`grid grid-cols-1 gap-6 md:grid-cols-2`}><C9Component label={`Category`} optional value={r.category} onChange={s(`category`)}/><C9Component label={`National ID`} optional value={r.nationalId} onChange={s(`nationalId`)} help={`The code your country uses for this asset.`}/></div><div className={`field`}><span className={`field-label`} id={`asset-sectors`}>{`Sectors `}<span className={`font-normal text-fg-2`}>{`(optional)`}</span></span><BAComponent label={`Sectors`} options={sue} noun={r.sectors.length === 1 ? `sector` : `sectors`} placeholder={`Select sectors`} value={r.sectors} onChange={s(`sectors`)}/></div><C9Component label={`Notes`} optional multiline value={r.notes} onChange={s(`notes`)}/></S9>;
}
function Uue({ notify }) {
    let [t, setT] = _.useState(cue);
    let [r, setR] = _.useState(``);
    let [a, setA] = _.useState(`All`);
    let [s, setS] = _.useState({
        column: `name`,
        direction: `ascending`
    });
    let [l, setL] = _.useState(1);
    let [d, setD] = _.useState(25);
    let [p, setP] = _.useState(null);
    let [h, setH] = _.useState([]);
    let [v, setV] = _.useState(``);
    let b = OA(t.filter((e)=>(a === `All` || a === `Custom` == !e.builtIn) && `${e.name} ${e.category} ${e.nationalId}`.toLowerCase().includes(r.toLowerCase())), s, (e, t)=>{
        if (t === `type`) {
            if (e.builtIn) {
                return `Built-in`;
            }
            return `Custom`;
        }
        return e[t];
    });
    let x = Math.min(l, Math.max(1, Math.ceil(b.length / d)));
    let S = b.slice((x - 1) * d, x * d);
    let C = r || a !== `All`;
    let w = ()=>{
        setP(null);
        setH([]);
        setV(``);
    };
    return <><div className={`flex flex-wrap items-start justify-between gap-4 pt-8 pb-6`}><div className={`min-w-0 max-w-[640px] flex-1 basis-[320px]`}><h1 className={`t-page-title`}>{`Assets`}</h1><p className={`mt-1 text-fg-2`}>{`The types of asset that can be recorded as damaged or destroyed. Built-in assets come with DELTA. Custom assets are your own.`}</p></div><div className={`flex flex-wrap gap-2`}><QComponent variant={`secondary`} onPress={()=>setP({
            kind: `import`
        })}><GA1 className={`i`} aria-hidden={`true`}/>{`Import CSV`}</QComponent><QComponent variant={`secondary`} onPress={()=>notify(`${b.length} assets exported to CSV.`)}><Bk className={`i`} aria-hidden={`true`}/>{`Export CSV`}</QComponent><QComponent variant={`primary`} onPress={()=>setP({
            kind: `add`
        })}><OA1 className={`i`} aria-hidden={`true`}/>{`Add asset`}</QComponent></div></div><div className={`flex flex-wrap items-center gap-2 pb-4`} role={`search`}><JC1 style={{
        width: 340,
        maxWidth: `100%`
    }} aria-label={`Search by name, category or national ID`} value={r} onChange={(e)=>{
        setR(e);
        setL(1);
    }}><Od className={`input w-full`} placeholder={`Search by name, category or national ID`}/></JC1><EAComponent label={`Type`} allLabel={`All types`} options={[
        `All`,
        `Custom`,
        `Built-in`
    ]} value={a} onChange={(e)=>{
        setA(e);
        setL(1);
    }}/>{C && <QComponent variant={`ghost`} className={`ml-auto`} onPress={()=>{
        setR(``);
        setA(`All`);
        setL(1);
    }}>{`Clear filters`}</QComponent>}</div><section className={`card overflow-hidden`} aria-label={`Assets`}><div className={`overflow-x-auto`}><VT1 aria-label={`Assets`} className={`dtable dtable-static`} sortDescriptor={s} onSortChange={(e)=>{
        setS(e);
        setL(1);
    }}><TT><DAComponent id={`name`} isRowHeader>{`Name`}</DAComponent><DAComponent id={`category`}>{`Category`}</DAComponent><KT1 className={`t-th`}>{`Sectors`}</KT1><DAComponent id={`type`}>{`Type`}</DAComponent><KT1 className={`t-th`}><span className={`sr-only`}>{`Actions`}</span></KT1></TT><JT1 items={S} renderEmptyState={()=><div className={`p-6 text-fg-2`}>{`No assets match these filters.`}</div>}>{(e)=><PT id={e.id}><IT><X91 w={340}>{e.name}</X91></IT><IT><X91 w={220}>{e.category || `-`}</X91></IT><IT><Lue list={e.sectors}/></IT><IT>{e.builtIn ? <span className={`text-fg-2`}>{`Built-in`}</span> : `Custom`}</IT><IT className={`num`}><span className={`inline-flex gap-1`}>{e.builtIn ? <WAComponent text={`View asset`}><Y className={`icon-btn`} aria-label={`View ${e.name}`} onPress={()=>setP({
                kind: `view`,
                item: e
            })}><Wk className={`i`} aria-hidden={`true`}/></Y></WAComponent> : <><WAComponent text={`Edit asset`}><Y className={`icon-btn`} aria-label={`Edit ${e.name}`} onPress={()=>setP({
                kind: `edit`,
                item: e
            })}><NA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent><WAComponent text={`Delete asset`}><Y className={`icon-btn`} aria-label={`Delete ${e.name}`} onPress={()=>setP({
                kind: `delete`,
                item: e
            })}><UA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent></>}</span></IT></PT>}</JT1></VT1></div><AAComponent total={b.length} page={x} pageSize={d} onPage={setL} onPageSize={(e)=>{
        setD(e);
        setL(1);
    }} noun={`assets`}/></section><div className={`h-16`}/>{p?.kind === `add` && <Q91 onClose={w} onSave={(t)=>{
        setT((e)=>[
                {
                    id: Date.now(),
                    builtIn: false,
                    ...t
                },
                ...e
            ]);
        w();
        notify(`${t.name} was added.`);
    }}/>}{p?.kind === `edit` && <Q91 key={p.item.id} item={p.item} onClose={w} onSave={(t)=>{
        setT((e)=>e.map((e)=>{
                if (e.id === p.item.id) {
                    return {
                        ...e,
                        ...t
                    };
                }
                return e;
            }));
        w();
        notify(`Changes saved.`);
    }}/>}{p?.kind === `view` && <S9 title={p.item.name} onClose={w}><dl className={`grid grid-cols-[120px_minmax(0,1fr)] gap-x-4 gap-y-3`}><dt>{`Type`}</dt><dd className={`text-fg`}>{`Built-in. It comes with DELTA and cannot be changed.`}</dd><dt>{`Category`}</dt><dd className={`text-fg`}>{p.item.category || `-`}</dd><dt>{`Sectors`}</dt><dd className={`text-fg`}>{p.item.sectors.join(`, `) || `-`}</dd><dt>{`Notes`}</dt><dd className={`text-fg`}>{p.item.notes || `-`}</dd></dl></S9>}{p?.kind === `delete` && <S9 alert destructive title={`Delete asset`} onClose={w} submitLabel={`Delete asset`} onSubmit={()=>{
        setT((e)=>e.filter((e)=>e.id !== p.item.id));
        notify(`${p.item.name} was deleted.`);
        w();
    }}><p><strong>{p.item.name}</strong>{` will be deleted. This cannot be undone.`}</p></S9>}{p?.kind === `import` && <S9 wide title={`Import assets from CSV`} onClose={w} submitLabel={`Import`} onSubmit={()=>{
        if (h.length) {
            w();
            notify(`12 assets imported.`);
        } else {
            setV(`Choose a CSV file to import.`);
        }
    }}><p>{`Each row in the file becomes a custom asset. Use the columns name, category, national ID, sectors and notes.`}</p><div className={`flex flex-col gap-2`}><VAComponent hint={`One CSV file, up to 10 MB`} onFiles={(e)=>{
        setH(e.slice(0, 1));
        setV(``);
    }}/>{h.length > 0 && <p className={`text-fg`} role={`status`}>{`Selected file: `}{h[0].name}</p>}{v && <p className={`field-error`} role={`alert`}>{v}</p>}</div></S9>}</>;
}
jA(`rounded-sm text-body text-accent outline-none underline-offset-2 data-[hovered]:underline cursor-default`, MA);
const due = `data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20id='Layer_3'%20data-name='Layer%203'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20484.48%20185.96'%3e%3cdefs%3e%3cstyle%3e%20.cls-1%20{%20fill:%20%23004f91;%20}%20%3c/style%3e%3c/defs%3e%3cg%3e%3cpath%20class='cls-1'%20d='M164.29,93.01v-34.12h10.99c3.02,0,5.73.68,8.13,2.05s4.29,3.3,5.64,5.79,2.04,5.29,2.05,8.38v1.57c0,3.12-.66,5.93-1.98,8.4s-3.18,4.41-5.58,5.81-5.07,2.11-8.03,2.12h-11.23ZM172.52,65.23v21.45h2.86c2.36,0,4.17-.84,5.44-2.52s1.9-4.18,1.9-7.49v-1.48c0-3.3-.63-5.78-1.9-7.45s-3.11-2.51-5.53-2.51h-2.77Z'/%3e%3cpath%20class='cls-1'%20d='M216.48,78.52h-12.94v8.16h15.28v6.33h-23.51v-34.12h23.55v6.35h-15.33v7.2h12.94v6.09Z'/%3e%3cpath%20class='cls-1'%20d='M230.41,86.68h14.32v6.33h-22.55v-34.12h8.23v27.8Z'/%3e%3cpath%20class='cls-1'%20d='M270.18,65.23h-10.24v27.77h-8.23v-27.77h-10.05v-6.35h28.52v6.35Z'/%3e%3cpath%20class='cls-1'%20d='M290.22,86.63h-11.27l-1.97,6.38h-8.79l12.52-34.12h7.73l12.61,34.12h-8.84l-1.99-6.38ZM280.91,80.28h7.34l-3.68-11.84-3.66,11.84Z'/%3e%3cpath%20class='cls-1'%20d='M176.01,123.69h-4.17v11.32h-7.71v-31.99h12.59c3.79,0,6.76.84,8.9,2.52s3.21,4.06,3.21,7.13c0,2.22-.45,4.07-1.35,5.53-.9,1.46-2.31,2.65-4.23,3.56l6.68,12.92v.33h-8.26l-5.65-11.32ZM171.84,117.76h4.88c1.46,0,2.57-.39,3.31-1.16.74-.77,1.11-1.85,1.11-3.23s-.37-2.46-1.12-3.25c-.75-.79-1.85-1.18-3.3-1.18h-4.88v8.81Z'/%3e%3cpath%20class='cls-1'%20d='M213.32,121.43h-12.13v7.65h14.33v5.93h-22.04v-31.99h22.08v5.96h-14.37v6.75h12.13v5.71Z'/%3e%3cpath%20class='cls-1'%20d='M235.16,126.5c0-1.13-.4-2.01-1.2-2.64-.8-.63-2.2-1.28-4.21-1.96s-3.65-1.33-4.92-1.96c-4.15-2.04-6.22-4.83-6.22-8.39,0-1.77.52-3.34,1.55-4.69,1.03-1.35,2.49-2.41,4.38-3.16,1.89-.75,4.01-1.13,6.37-1.13s4.36.41,6.19,1.23c1.82.82,3.24,1.99,4.25,3.5,1.01,1.52,1.52,3.25,1.52,5.2h-7.69c0-1.3-.4-2.31-1.2-3.03-.8-.72-1.88-1.08-3.24-1.08s-2.46.3-3.26.91c-.8.61-1.2,1.38-1.2,2.32,0,.82.44,1.56,1.32,2.23.88.67,2.42,1.36,4.64,2.07,2.21.71,4.03,1.48,5.45,2.3,3.46,1.99,5.19,4.74,5.19,8.24,0,2.8-1.05,5-3.16,6.59s-5,2.39-8.68,2.39c-2.59,0-4.94-.46-7.04-1.4-2.1-.93-3.68-2.2-4.75-3.82-1.06-1.62-1.59-3.48-1.59-5.59h7.73c0,1.71.44,2.98,1.33,3.79.89.81,2.33,1.22,4.32,1.22,1.27,0,2.28-.27,3.02-.82.74-.55,1.11-1.32,1.11-2.32Z'/%3e%3cpath%20class='cls-1'%20d='M255.05,135.01h-7.69v-31.99h7.69v31.99Z'/%3e%3cpath%20class='cls-1'%20d='M268.12,129.08h13.43v5.93h-21.14v-31.99h7.71v26.06Z'/%3e%3cpath%20class='cls-1'%20d='M293.02,135.01h-7.69v-31.99h7.69v31.99Z'/%3e%3cpath%20class='cls-1'%20d='M318.22,121.43h-12.13v7.65h14.33v5.93h-22.04v-31.99h22.08v5.96h-14.37v6.75h12.13v5.71Z'/%3e%3cpath%20class='cls-1'%20d='M350.28,135.01h-7.67l-11.34-19.91v19.91h-7.71v-31.99h7.71l11.32,19.91v-19.91h7.69v31.99Z'/%3e%3cpath%20class='cls-1'%20d='M381.04,124.18c-.1,2.23-.7,4.19-1.8,5.9-1.1,1.71-2.64,3.03-4.62,3.97-1.99.94-4.25,1.41-6.8,1.41-4.2,0-7.51-1.37-9.93-4.11s-3.63-6.61-3.63-11.6v-1.58c0-3.13.55-5.88,1.64-8.23,1.09-2.35,2.66-4.17,4.71-5.45,2.05-1.28,4.42-1.92,7.12-1.92,3.88,0,7,1.02,9.36,3.06,2.36,2.04,3.7,4.86,4.02,8.45h-7.69c-.06-1.95-.55-3.35-1.47-4.2s-2.33-1.27-4.22-1.27-3.33.72-4.22,2.15-1.36,3.73-1.41,6.88v2.26c0,3.41.43,5.85,1.29,7.32.86,1.46,2.33,2.2,4.43,2.2,1.77,0,3.13-.42,4.06-1.25s1.44-2.16,1.49-3.98h7.67Z'/%3e%3cpath%20class='cls-1'%20d='M404.53,121.43h-12.13v7.65h14.33v5.93h-22.04v-31.99h22.08v5.96h-14.37v6.75h12.13v5.71Z'/%3e%3c/g%3e%3cg%3e%3cpath%20class='cls-1'%20d='M140.49,70.16c-.79-1.01-1.63-2.01-2.51-2.95-5.68-6.14-13.1-10.7-21.64-12.82-2.89-.72-5.86-1.15-8.85-1.27-12.53-.52-24.08,4.27-32.47,12.36-.04-.03-.09-.06-.13-.1-.93.9-1.83,1.83-2.69,2.8.04.04.09.07.14.1-.04.05-.08.09-.12.14-6.27,7.27-10.24,16.63-10.67,26.96-.45,10.78,3.03,20.83,9.15,28.77.79,1.03,1.63,2.01,2.5,2.95,7.65,8.31,18.47,13.71,30.62,14.22.63.02,1.26.03,1.88.03,11.09,0,21.62-4.1,29.84-11.66.77-.71,1.51-1.43,2.23-2.18.89-.96,1.75-1.94,2.56-2.96,2.16-2.71,3.97-5.64,5.4-8.75,2.4-5.19,3.79-10.86,4.03-16.74.45-10.7-3.04-20.86-9.27-28.9ZM144.6,95.56h-13.59c.04-6.88-.83-13.38-2.46-19.12,2.71-.9,5.25-2.01,7.54-3.27.05-.02.09-.05.13-.08,4.98,6.31,8.02,14.12,8.38,22.46ZM123.9,116.29c-2.49-.74-5.11-1.34-7.85-1.8-2.55-.42-5.18-.71-7.81-.84v-12.94h18.68c-.43,5.62-1.49,10.89-3.02,15.57ZM108.67,136.08c-.14.02-.29.03-.43.02v-18.45c2.42.13,4.83.39,7.16.77,2.48.41,4.85.95,7.11,1.61-3.35,8.17-8.28,14.05-13.84,16.05ZM89.65,125.02c-.83-1.62-1.57-3.35-2.2-5.17,4.72-1.37,10.02-2.17,15.64-2.29v18.56c-1.2-.08-2.38-.21-3.55-.4-3.76-1.7-7.18-5.37-9.89-10.7ZM84.19,100.71h18.89v12.85c-6.01.12-11.69,1.01-16.8,2.52-1.29-4.73-1.99-9.94-2.09-15.38ZM102.78,58.35c.11-.01.21-.02.31-.02v17.02s-.04,0-.06,0c-4.79-.39-9.32-1.28-13.46-2.54.74-1.63,1.57-3.17,2.45-4.61,3.14-5.09,6.86-8.46,10.76-9.84ZM123.57,73.71s.02.06.03.08c-.03,0-.05.01-.08.02-4.67,1.15-9.84,1.78-15.28,1.75v-17.24c1.17.08,2.34.2,3.49.39,4.99,2.25,9.12,7.69,11.84,15ZM88.01,76.56s.03-.07.04-.1c4.59,1.47,9.64,2.47,14.95,2.89.03,0,.06,0,.09,0v16.21h-18.8c.35-6.82,1.63-13.31,3.73-19ZM108.24,95.56v-15.99c5.85.03,11.43-.68,16.48-1.98.03,0,.07-.02.1-.03,1.53,5.39,2.36,11.53,2.31,18h-18.89ZM133.52,70s.06.07.1.1c-.04.02-.08.05-.12.07-1.88.97-3.94,1.82-6.15,2.54-.01-.03-.02-.07-.04-.1-1.59-4.35-3.67-8.15-6.13-11.17,4.7,2.04,8.87,4.97,12.34,8.55ZM88.72,66.15c-1.04,1.67-1.98,3.48-2.82,5.37-.03-.01-.06-.02-.09-.03-2.31-.89-4.44-1.91-6.4-3.05,3.95-3.61,8.63-6.41,13.79-8.15-1.59,1.65-3.09,3.62-4.47,5.86ZM76.48,71.41s.08-.08.12-.12c2.33,1.43,4.93,2.72,7.72,3.83.04.01.07.03.11.04-.01.04-.03.08-.05.12-2.24,6.1-3.6,13.03-3.96,20.28h-13.7c.4-9.28,4.02-17.69,9.77-24.15ZM66.83,100.71h13.49c.1,5.86.88,11.5,2.28,16.62-2.82,1.06-5.41,2.34-7.74,3.77-4.46-5.75-7.35-12.79-8.03-20.39ZM77.45,124.08c1.91-1.14,4.02-2.15,6.33-3.01.71,2.01,1.51,3.91,2.42,5.71,1.2,2.36,2.55,4.44,3.99,6.23-4.85-2.11-9.17-5.17-12.74-8.93ZM132.06,125.91c-4.07,3.75-8.78,6.52-13.87,8.23,1.57-1.62,3.03-3.53,4.36-5.67,1.36-2.18,2.59-4.6,3.65-7.23,2.61.96,5.03,2.07,7.21,3.34-.44.46-.89.89-1.36,1.32ZM136.09,121.61c-2.56-1.57-5.41-2.94-8.52-4.09,1.68-5.06,2.8-10.74,3.23-16.81h13.67c-.67,7.72-3.58,14.92-8.38,20.9Z'/%3e%3cpath%20class='cls-1'%20d='M65.14,72.03c1.31-2.37,1.61-5.09.87-7.68-.29-.98-.71-1.88-1.23-2.69.24-.26.5-.53.74-.78.94-.98,1.91-1.92,2.92-2.82,6.26-5.6,13.91-9.74,22.47-11.84l-.62-2.51-.61-2.5c-8.53,2.08-16.22,6.02-22.7,11.33,0-.06-.02-.12-.02-.19-1.22.97-2.39,2.01-3.53,3.08.02.06.04.12.05.19-.04.04-.08.08-.12.11-.83.8-1.62,1.62-2.39,2.46h-.01c-1.42-.74-3.02-1.15-4.66-1.15-.93,0-1.86.13-2.8.4-5.35,1.54-8.44,7.15-6.9,12.51.61,2.08,1.83,3.89,3.52,5.17-3.13,7.49-4.72,15.72-4.4,24.21.14,3.88.68,7.77,1.61,11.56l2.5-.61h.01l2.5-.62c-.85-3.46-1.34-7-1.48-10.54-.29-7.72,1.15-15.19,3.99-21.99.47.08.95.11,1.43.11.94,0,1.88-.14,2.81-.41,2.59-.75,4.74-2.46,6.04-4.82ZM60.63,69.52c-.64,1.16-1.7,1.99-2.96,2.36-.11.03-.21.06-.32.08-.96.21-1.94.13-2.84-.22-.2-.08-.4-.17-.6-.28-.57-.32-1.07-.74-1.47-1.25-.4-.5-.71-1.08-.89-1.71-.75-2.61.76-5.36,3.38-6.12.86-.24,1.74-.25,2.55-.04.85.21,1.62.64,2.25,1.23.61.58,1.07,1.32,1.32,2.19.03.1.06.2.08.3.26,1.18.09,2.39-.5,3.45Z'/%3e%3c/g%3e%3c/svg%3e`;
const J9 = [
    {
        id: `data`,
        label: `Data`,
        items: [
            {
                id: `haz`,
                label: `Hazardous events`,
                desc: `Monitor hazardous situations`
            },
            {
                id: `ev`,
                label: `Disaster events`,
                desc: `View all events`
            },
            {
                id: `rec`,
                label: `Disaster impact`,
                desc: `Complete disaster documentations`
            }
        ]
    },
    {
        id: `analysis`,
        label: `Analysis`,
        items: [
            {
                id: `sec`,
                label: `Sectors`,
                desc: `Analyze data by sectors`
            },
            {
                id: `hz`,
                label: `Hazards`,
                desc: `Analyze data by hazards`
            },
            {
                id: `evs`,
                label: `Disaster events`,
                desc: `Analyze data by disaster events`
            }
        ]
    },
    {
        id: `about`,
        label: `About`,
        items: [
            {
                id: `sys`,
                label: `About the system`,
                desc: `System information`
            },
            {
                id: `tech`,
                label: `Technical specifications`
            },
            {
                id: `part`,
                label: `Partners`
            },
            {
                id: `meth`,
                label: `Methodologies`
            },
            {
                id: `sup`,
                label: `Support`
            },
            {
                id: `faq`,
                label: `FAQ`
            }
        ]
    },
    {
        id: `settings`,
        label: `Settings`,
        align: `end`,
        items: [
            {
                id: `ss`,
                label: `System settings`,
                desc: `Configure system preferences`
            },
            {
                id: `am`,
                label: `Access management`,
                desc: `Manage user permissions`
            },
            {
                id: `om`,
                label: `Organization management`,
                desc: `Manage organizations`
            },
            {
                id: `gl`,
                label: `Geographic levels`
            },
            {
                id: `sc`,
                label: `Sectors`
            },
            {
                id: `ak`,
                label: `API keys`
            },
            {
                id: `as`,
                label: `Assets`
            }
        ]
    }
];
const fue = [
    {
        id: `profile`,
        label: `Profile`
    },
    {
        id: `sep`,
        separator: true
    },
    {
        id: `out`,
        label: `Sign out`
    }
];
const Y9 = [
    {
        id: `haiti`,
        label: `DGPC Haiti`,
        desc: `Official`
    },
    {
        id: `training`,
        label: `DGPC Haiti Training`,
        desc: `Training`
    }
];
const queue = new OD({
    maxVisibleToasts: 3
});
