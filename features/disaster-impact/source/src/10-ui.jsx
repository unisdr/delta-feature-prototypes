const Z = o((e, t)=>{
    t.exports = yA();
})();
const bA = (...e)=>e.filter(Boolean).join(` `);
function QComponent({ variant = `secondary`, className, ...rest }) {
    return <Y {...rest} className={bA(`btn`, `btn-${variant}`, className)}/>;
}
function XA1Component({ tone = `neutral`, children }) {
    return <span className={`badge badge-${tone}`}>{children}</span>;
}
function SAComponent({ items, selectedKey, onAction }) {
    return <W6 className={`menu-list`} aria-label={`Menu`} onAction={onAction} selectionMode={selectedKey === undefined ? `none` : `single`} selectedKeys={selectedKey === undefined ? undefined : [
        selectedKey
    ]}>{items.map((e)=>{
        if (e.separator) {
            return <Sp1 key={e.id} className={`menu-sep`}/>;
        }
        return <K3 key={e.id} id={e.id} textValue={e.label} className={`menu-item`} data-current={e.current ? `` : undefined}><span><span className={`menu-label`}>{e.label}</span>{e.desc && <span className={`menu-desc`}>{e.desc}</span>}</span>{selectedKey !== undefined && e.id === selectedKey && <Ek className={`i`} aria-hidden={`true`}/>}</K3>;
    })}</W6>;
}
function CAComponent({ id, label, current, items, openId, setOpenId, align = `start`, onAction }) {
    let c = openId === id;
    let lRef = _.useRef({});
    let uRef = _.useRef(false);
    let dRef = _.useRef(false);
    let fRef = _.useRef(null);
    let p = ()=>{
        clearTimeout(lRef.current.o);
        clearTimeout(lRef.current.c);
    };
    _.useEffect(()=>{
        if (!c) {
            return;
        }
        let t = (t)=>{
            if (!(fRef.current && fRef.current.contains(t.target) || t.target.closest && t.target.closest(`[data-nav-pop]`))) {
                setOpenId((t)=>{
                    if (t === id) {
                        return null;
                    }
                    return t;
                });
            }
        };
        document.addEventListener(`pointerdown`, t);
        return ()=>document.removeEventListener(`pointerdown`, t);
    }, [
        c,
        id,
        setOpenId
    ]);
    return <div ref={fRef} className={`relative flex`} onPointerEnter={(t)=>{
        if (t.pointerType === `mouse`) {
            p();
            lRef.current.o = setTimeout(()=>{
                uRef.current = true;
                setOpenId(id);
            }, 80);
        }
    }} onPointerLeave={(t)=>{
        if (t.pointerType === `mouse`) {
            p();
            lRef.current.c = setTimeout(()=>setOpenId((t)=>{
                    if (t === id) {
                        return null;
                    }
                    return t;
                }), 200);
        }
    }} onPointerDownCapture={()=>{
        dRef.current = true;
        setTimeout(()=>{
            dRef.current = false;
        }, 0);
    }}><SComponent isOpen={c} onOpenChange={(t)=>{
        if (!(!t && dRef.current && uRef.current)) {
            if (!t) {
                uRef.current = false;
            }
            setOpenId(t ? id : (t)=>{
                if (t === id) {
                    return null;
                }
                return t;
            });
        }
    }}><Y className={`nav-trigger`} data-current={current ? `` : undefined}>{label}<Ok className={`i chev`} aria-hidden={`true`}/></Y><Dg className={`pop`} placement={align === `end` ? `bottom end` : `bottom start`} offset={0} isNonModal><div className={`pop-gap`} data-nav-pop><div className={`pop-card`}><SAComponent items={items} onAction={onAction}/></div></div></Dg></SComponent></div>;
}
function WA1Component({ trigger, items, selectedKey, onAction, placement = `bottom start` }) {
    return <SComponent>{trigger}<Dg className={`pop`} placement={placement} offset={4}><div className={`pop-card`}><SAComponent items={items} selectedKey={selectedKey} onAction={onAction}/></div></Dg></SComponent>;
}
function TAComponent({ name }) {
    return <Y className={`site-btn`} aria-label={`Site ${name}, switch site`}><span><span className={`t-overline hidden md:block text-fg-2`}>{`Site`}</span>{` `}<span className={`block`} style={{
        fontWeight: `var(--fw-ui)`,
        lineHeight: 1.25
    }}>{name}</span></span><Pk className={`i chev text-fg-2`} aria-hidden={`true`}/></Y>;
}
function EAComponent({ label, allLabel, options, value, onChange, name }) {
    let o = (e)=>{
        if (e === `All`) {
            return allLabel;
        }
        return e;
    };
    return <VC aria-label={label} selectedKey={value} onSelectionChange={onChange}><Y className={`select-trigger`} data-active={value === `All` ? undefined : ``}><GC className={`sel-value`}>{({ selectedText })=>{
        if (name) {
            if (value === `All`) {
                return name;
            }
            return `${name}: ${selectedText}`;
        }
        return selectedText;
    }}</GC><Ok className={`i chev`} aria-hidden={`true`}/></Y><Dg className={`pop`} offset={4}><div className={`pop-card`} style={{
        minWidth: `var(--trigger-width)`
    }}><Om className={`menu-list`} aria-label={label}>{options.map((e)=><Mm key={e} id={e} textValue={o(e)} className={`menu-item`}>{({ isSelected })=><><span className={`option-label`}>{o(e)}</span>{isSelected && <Ek className={`i`} aria-hidden={`true`}/>}</>}</Mm>)}</Om></div></Dg></VC>;
}
function DAComponent({ id, children, ...rest }) {
    return <KT1 id={id} allowsSorting className={`t-th t-th-sort`} {...rest}>{({ sortDirection })=><span className={`inline-flex items-center gap-1`}>{children}{sortDirection === `ascending` ? <Sk className={`i-sm`} aria-hidden={`true`}/> : sortDirection === `descending` ? <Vk1 className={`i-sm`} aria-hidden={`true`}/> : <Pk className={`i-sm sort-idle`} aria-hidden={`true`}/>}</span>}</KT1>;
}
function OA(e, t, n) {
    if (!t) {
        return e;
    }
    let r = t.direction === `descending` ? -1 : 1;
    return [
        ...e
    ].sort((e, i)=>{
        let a = n(e, t.column);
        let o = n(i, t.column);
        return (typeof a === `number` && typeof o === `number` ? a - o : String(a).localeCompare(String(o))) * r;
    });
}
const kA = [
    25,
    50,
    100
];
function AAComponent({ total, page, pageSize, onPage, onPageSize, noun }) {
    let o = Math.max(1, Math.ceil(total / pageSize));
    let s = Math.min(page, o);
    let c = total ? (s - 1) * pageSize + 1 : 0;
    let l = Math.min(s * pageSize, total);
    return <div className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border px-4 py-3 text-fg-2`}><span>{`Showing `}{c}{`-`}{l}{` of `}{total}{` `}{noun}</span><span className={`flex flex-wrap items-center gap-x-6 gap-y-3`}><VC selectedKey={pageSize} onSelectionChange={(e)=>onPageSize(Number(e))} className={`flex items-center gap-2`}><Oa>{`Rows per page`}</Oa><Y className={`select-trigger`} style={{
        minWidth: 72
    }}><GC className={`sel-value tnum`}/><Ok className={`i chev`} aria-hidden={`true`}/></Y><Dg className={`pop`} offset={4}><div className={`pop-card`} style={{
        minWidth: `var(--trigger-width)`
    }}><Om className={`menu-list`}>{kA.map((e)=><Mm key={e} id={e} textValue={String(e)} className={`menu-item`}>{({ isSelected })=><><span className={`option-label tnum`}>{e}</span>{isSelected && <Ek className={`i`} aria-hidden={`true`}/>}</>}</Mm>)}</Om></div></Dg></VC><span className={`flex items-center gap-2`}><Y className={`icon-btn`} aria-label={`Previous page`} isDisabled={s <= 1} onPress={()=>onPage(s - 1)}><Ak className={`i`} aria-hidden={`true`}/></Y><span>{`Page `}{s}{` of `}{o}</span><Y className={`icon-btn`} aria-label={`Next page`} isDisabled={s >= o} onPress={()=>onPage(s + 1)}><Mk className={`i`} aria-hidden={`true`}/></Y></span></span></div>;
}
const jA = (...e)=>e.filter(Boolean).join(` `);
const MA = `transition-colors duration-[var(--dur-fast)] ease-[var(--ease)]`;
const NA = jA(`w-full rounded-md border border-control bg-surface px-3 text-body font-regular text-fg outline-none`, `placeholder:text-fg-2`, MA, `data-[hovered]:border-fg-2`, `data-[focused]:border-accent data-[focused]:shadow-[inset_0_0_0_1px_var(--accent)]`, `data-[focus-within]:border-accent data-[focus-within]:shadow-[inset_0_0_0_1px_var(--accent)]`, `data-[invalid]:border-crit data-[disabled]:bg-inset data-[disabled]:text-fg-2 data-[disabled]:cursor-not-allowed data-[disabled]:border-control`);
const PA = `flex flex-col gap-[6px]`;
const FA = `text-body font-regular text-fg`;
const IA = {
    primary: `bg-accent text-fg-inverse border border-transparent data-[hovered]:bg-accent-hover data-[pressed]:bg-accent-active data-[disabled]:bg-accent-disabled`,
    secondary: `bg-surface text-fg border border-control data-[hovered]:border-fg-2 data-[pressed]:bg-inset data-[disabled]:text-fg-3 data-[disabled]:border-border`,
    ghost: `bg-transparent text-fg border border-transparent data-[hovered]:bg-inset data-[pressed]:bg-inset data-[disabled]:text-fg-3`,
    destructive: `bg-crit text-fg-inverse border border-transparent data-[hovered]:bg-crit-hover data-[disabled]:bg-accent-disabled`
};
function LAComponent({ variant = `secondary`, className, ...rest }) {
    return <Y {...rest} className={jA(`inline-flex h-8 items-center justify-center gap-2 rounded-md px-3 pb-[2px] text-body font-regular outline-none cursor-default`, MA, IA[variant], `data-[disabled]:cursor-not-allowed`, className)}/>;
}
function RAComponent({ label, help, error, placeholder, ...rest }) {
    let [a, setA] = _.useState(false);
    return <PE {...rest} type={a ? `text` : `password`} isInvalid={rest.isInvalid || !!error} className={jA(PA, rest.className)}><Oa className={FA}>{label}</Oa><Ed className={jA(NA, `flex h-8 items-center gap-2 pr-1`)}><Od placeholder={placeholder} className={`h-full min-w-0 flex-1 bg-transparent text-body outline-none placeholder:text-fg-2 disabled:cursor-not-allowed`}/><Y aria-label={a ? `Hide password` : `Show password`} onPress={()=>setA((e)=>!e)} className={jA(`inline-flex size-6 items-center justify-center rounded-md text-fg-2 outline-none`, MA, `data-[hovered]:bg-inset`)}>{a ? <Hk className={`size-4`} aria-hidden={`true`}/> : <Wk className={`size-4`} aria-hidden={`true`}/>}</Y></Ed>{help && !error && <So1 slot={`description`} className={`text-label text-fg-2`}>{help}</So1>}{error && <Gu className={`text-label text-crit`}>{error}</Gu>}</PE>;
}
function ZA1Component({ label, items, onRemove }) {
    return <TE aria-label={label} onRemove={onRemove}><DE items={items} className={`flex flex-wrap gap-2`}>{(e)=><KE1 id={e.id} textValue={e.name} className={`inline-flex h-6 items-center gap-1 rounded-sm bg-inset px-2 text-label font-regular text-fg outline-none cursor-default`}>{({ allowsRemoving })=><>{e.name}{allowsRemoving && <Y slot={`remove`} className={jA(`inline-flex size-4 items-center justify-center rounded-sm text-fg-2 outline-none`, `transition-colors duration-[var(--dur-fast)] ease-[var(--ease)]`, `data-[hovered]:text-fg`)}><VA1 className={`size-3`} aria-hidden={`true`}/></Y>}</>}</KE1>}</DE></TE>;
}
function BAComponent({ label, options, noun = `selected`, placeholder = `Select`, value, onChange }) {
    let [o, setO] = _.useState([]);
    let c = value ?? o;
    return <VC aria-label={label} selectionMode={`multiple`} value={c} onChange={(e)=>{
        let t = Array.from(e);
        setO(t);
        onChange?.(t);
    }} placeholder={placeholder}><Y className={jA(NA, `flex h-8 w-full items-center justify-between gap-2 data-[pressed]:bg-inset`)}><GC className={`truncate`}>{()=>{
        if (c.length === 0) {
            return placeholder;
        }
        return `${c.length} ${noun}`;
    }}</GC><Ok className={`size-4 shrink-0 text-fg-2`} aria-hidden={`true`}/></Y><Dg offset={4} className={`rounded-xl border border-border bg-surface p-2 shadow-md data-[entering]:opacity-0 data-[exiting]:opacity-0 transition-opacity duration-[var(--dur-normal)] ease-[var(--ease)]`}><Om className={`max-h-[320px] min-w-[var(--trigger-width)] overflow-auto outline-none`}>{options.map((e)=><Mm key={e} id={e} textValue={e} className={jA(`flex h-8 items-center justify-between gap-2 rounded-md px-3 text-body outline-none cursor-default`, MA, `data-[hovered]:bg-inset data-[focused]:bg-inset`)}>{({ isSelected })=><><span>{e}</span>{isSelected && <Ek className={`size-4`} aria-hidden={`true`}/>}</>}</Mm>)}</Om></Dg></VC>;
}
function VAComponent({ hint, isDisabled, onFiles }) {
    return <Vx1 isDisabled={isDisabled} aria-label={`Upload files`} onDrop={async (e)=>{
        let t = await Promise.all(e.items.filter((e)=>e.kind === `file`).map((e)=>e.getFile()));
        onFiles?.(t);
    }} className={jA(`flex min-h-[160px] flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border-strong bg-transparent p-4 text-center outline-none`, MA, `data-[drop-target]:border-accent data-[drop-target]:bg-accent-100`, `data-[disabled]:bg-inset data-[disabled]:text-fg-3 data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-[var(--focus-ring)]`)}>{({ isDropTarget })=><><GA1 className={jA(`size-[20px]`, isDisabled ? `text-fg-3` : `text-fg-2`)} aria-hidden={`true`}/><So1 slot={`label`} className={jA(`text-body`, isDisabled ? `text-fg-3` : `text-fg`)}>{isDropTarget ? `Drop files to upload` : `Drag files here, or choose from your computer`}</So1>{!isDropTarget && <Yx1 allowsMultiple onSelect={(e)=>onFiles?.(e ? Array.from(e) : [])}><LAComponent variant={`secondary`} isDisabled={isDisabled}>{`Choose files`}</LAComponent></Yx1>}<span aria-disabled={isDisabled || undefined} className={jA(`text-caption`, isDisabled ? `text-fg-3` : `text-fg-2`)}>{hint}</span></>}</Vx1>;
}
const HA = {
    info: {
        box: `bg-info-bg border-info-border`,
        icon: `text-info`,
        Icon: Jk
    },
    success: {
        box: `bg-good-bg border-good-border`,
        icon: `text-good`,
        Icon: Ek
    },
    warning: {
        box: `bg-warn-bg border-warn-border`,
        icon: `text-warn`,
        Icon: fA
    },
    error: {
        box: `bg-crit-bg border-crit-border`,
        icon: `text-crit`,
        Icon: VA1
    }
};
function UAComponent({ tone, title, children }) {
    let r = HA[tone];
    return <div role={tone === `error` ? `alert` : `status`} className={jA(`flex items-start gap-3 rounded-lg border px-4 py-3`, r.box)}><r.Icon className={jA(`mt-[2px] size-4 shrink-0`, r.icon)} aria-hidden={`true`}/><div className={`flex min-w-0 flex-col gap-[2px]`}><p className={`text-body font-medium text-fg`}>{title}</p>{children && <p className={`text-body text-fg-2`}>{children}</p>}</div></div>;
}
function WAComponent({ text, children }) {
    return <NO1Component delay={300} closeDelay={0}>{children}<RO1 offset={4} className={`rounded-md bg-toast px-2 py-1 text-label font-regular text-fg-inverse transition-opacity duration-[var(--dur-fast)] ease-[var(--ease)] data-[entering]:opacity-0 data-[exiting]:opacity-0`}>{text}</RO1></NO1Component>;
}
function GAComponent({ label, steps, current }) {
    return <ol aria-label={label} className={`flex items-center gap-3`}>{steps.map((e, r)=>{
        let i = r < current ? `complete` : r === current ? `current` : `upcoming`;
        return <li key={e} aria-current={i === `current` ? `step` : undefined} className={`flex items-center gap-3`}><span className={`flex items-center gap-2`}><span aria-hidden={`true`} className={jA(`flex size-6 items-center justify-center rounded-full text-label`, i === `complete` && `bg-accent text-fg-inverse`, i === `current` && `border-2 border-accent bg-surface font-medium text-accent`, i === `upcoming` && `border border-control bg-surface text-fg-2`)}>{i === `complete` ? <Ek className={`size-3`}/> : r + 1}</span><span className={jA(`text-body`, i === `current` ? `font-medium text-fg` : i === `upcoming` ? `text-fg-2` : `text-fg`)}>{e}<span className={`sr-only`}>{i === `complete` ? ` (completed)` : i === `upcoming` ? ` (not started)` : ` (current step)`}</span></span></span>{r < steps.length - 1 && <span aria-hidden={`true`} className={jA(`h-px w-12`, r < current ? `bg-accent` : `bg-border`)}/>}</li>;
    })}</ol>;
}
function KAComponent({ orientation = `horizontal` }) {
    return <Sp1 orientation={orientation} className={orientation === `vertical` ? `w-px self-stretch border-0 bg-border` : `h-px w-full border-0 bg-border`}/>;
}
const qA = [
    {
        id: `Data viewer`,
        desc: `view data and use analytics.`
    },
    {
        id: `Data collector`,
        desc: `add, edit and import data.`
    },
    {
        id: `Data validator`,
        desc: `add, edit, import and validate data.`
    },
    {
        id: `Admin`,
        desc: `do everything, including managing access and country settings.`
    }
];
const JA = [
    `DGPC Haiti`,
    `UNDRR Bangkok`,
    `Ministry of Interior`,
    `Red Cross Haiti`,
    `Statistics Office`
];
const YA = [
    {
        id: 1,
        first: `Marie`,
        last: `Joseph`,
        email: `marie.joseph@dgpc.gouv.ht`,
        org: `DGPC Haiti`,
        role: `Admin`,
        added: `2026-09-14`,
        active: true
    },
    {
        id: 2,
        first: `Jean`,
        last: `Baptiste`,
        email: `jean.baptiste@dgpc.gouv.ht`,
        org: `DGPC Haiti`,
        role: `Data collector`,
        added: `2026-09-02`,
        active: true
    },
    {
        id: 3,
        first: `Claire`,
        last: `Dubois`,
        email: `claire.dubois@redcross.ht`,
        org: `Red Cross Haiti`,
        role: `Data viewer`,
        added: `2026-08-28`,
        active: false
    },
    {
        id: 4,
        first: `Pierre`,
        last: `Louis`,
        email: `pierre.louis@mci.gouv.ht`,
        org: `Ministry of Interior`,
        role: `Data validator`,
        added: `2026-08-19`,
        active: true
    },
    {
        id: 5,
        first: `Anna`,
        last: `Charles`,
        email: `anna.charles@ihsi.ht`,
        org: `Statistics Office`,
        role: `Data collector`,
        added: `2026-08-11`,
        active: true
    },
    {
        id: 6,
        first: `Samuel`,
        last: `Noel`,
        email: `samuel.noel@dgpc.gouv.ht`,
        org: `DGPC Haiti`,
        role: `Data viewer`,
        added: `2026-07-30`,
        active: false
    },
    {
        id: 7,
        first: `Nadia`,
        last: `Pierre`,
        email: `nadia.pierre@undrr.org`,
        org: `UNDRR Bangkok`,
        role: `Admin`,
        added: `2026-07-21`,
        active: true
    },
    {
        id: 8,
        first: `Louis`,
        last: `Gabriel`,
        email: `louis.gabriel@redcross.ht`,
        org: `Red Cross Haiti`,
        role: `Data collector`,
        added: `2026-07-09`,
        active: true
    },
    {
        id: 9,
        first: `Rose`,
        last: `Antoine`,
        email: `rose.antoine@mci.gouv.ht`,
        org: `Ministry of Interior`,
        role: `Data viewer`,
        added: `2026-06-24`,
        active: true
    },
    {
        id: 10,
        first: `David`,
        last: `Etienne`,
        email: `david.etienne@ihsi.ht`,
        org: `Statistics Office`,
        role: `Data validator`,
        added: `2026-06-03`,
        active: true
    }
];
const XA = [
    `Esther`,
    `Marc`,
    `Josette`,
    `Emmanuel`,
    `Fabiola`,
    `Wilson`,
    `Guerline`,
    `Patrick`,
    `Mirlande`,
    `Stanley`,
    `Roseline`,
    `Kervens`
];
const ZA = [
    `Jean-Louis`,
    `Saint-Fleur`,
    `Desir`,
    `Augustin`,
    `Michel`,
    `Toussaint`,
    `Lafleur`,
    `Paul`,
    `Vincent`
];
const QA = {
    "DGPC Haiti": `dgpc.gouv.ht`,
    "Ministry of Interior": `mci.gouv.ht`,
    "Red Cross Haiti": `redcross.ht`,
    "Statistics Office": `ihsi.ht`,
    "UNDRR Bangkok": `undrr.org`
};
const $A = [
    `Data collector`,
    `Data viewer`,
    `Data collector`,
    `Data validator`,
    `Data viewer`,
    `Admin`
];
for(let e = 0; e < 54; e++){
    let first = XA[e % XA.length];
    let n = ZA[(e * 5 + (e / 12 | 0)) % ZA.length];
    let r = [
        JA[0],
        JA[2],
        JA[3],
        JA[4]
    ][e % 4];
    let i = new Date(Date.UTC(2026, 4, 28) - e * 86400000 * 3);
    YA.push({
        id: 11 + e,
        first,
        last: n,
        email: `${`${first}.${n}`.toLowerCase()}@${QA[r]}`,
        org: r,
        role: $A[e % $A.length],
        added: i.toISOString().slice(0, 10),
        active: e % 9 != 4
    });
}
const ej = (added)=>new Date(added).toLocaleDateString(`en-GB`, {
        day: `2-digit`,
        month: `short`,
        year: `numeric`
    });
function Tj1Component({ w, children }) {
    let n = _.Children.toArray(children).join(``);
    return <span className={`block truncate`} style={{
        maxWidth: w
    }} title={n}>{children}</span>;
}
function Nj1Component({ label, items, value, onChange, placeholder, error, required = true, noneLabel, onAdd, addLabel }) {
    return <VC className={`field`} selectedKey={value} onSelectionChange={(e)=>e === `__add` ? onAdd() : onChange(noneLabel && e === noneLabel ? null : e)} isInvalid={!!error} isRequired={required}><Oa className={`field-label`}>{label}{required && <>{` `}<span className={`text-fg-2`}>{`(required)`}</span></>}</Oa><Y className={`select-trigger`}><GC className={`sel-value`}>{({ selectedText })=>selectedText || <span className={`text-fg-2`}>{placeholder}</span>}</GC><Ok className={`i chev`} aria-hidden={`true`}/></Y>{error && <So1 slot={`errorMessage`} className={`field-error`}>{error}</So1>}<Dg className={`pop`} offset={4}><div className={`pop-card`} style={{
        minWidth: `var(--trigger-width)`
    }}><Om className={`menu-list`} aria-label={label}>{(noneLabel ? [
        noneLabel,
        ...items
    ] : items).map((e)=><Mm key={e} id={e} textValue={e} className={`menu-item`}>{({ isSelected })=><><span className={`option-label`}>{e}</span>{isSelected && <Ek className={`i`} aria-hidden={`true`}/>}</>}</Mm>)}{onAdd && <Mm id={`__add`} textValue={addLabel} className={`menu-item border-t border-border-subtle`}><span className={`option-label inline-flex items-center gap-2`}><OA1 className={`i`} aria-hidden={`true`}/>{addLabel}</span></Mm>}</Om></div></Dg></VC>;
}
function Rj1Component({ isOpen, onClose, onInvite, user }) {
    let i = !!user;
    let [a, setA] = _.useState(user?.email ?? ``);
    let [s, setS] = _.useState(user?.org ?? null);
    let [l, setL] = _.useState(user?.role ?? null);
    let [d, setD] = _.useState({});
    let [orgs, setOrgs] = _.useState(JA);
    let [addOrg, setAddOrg] = _.useState(false);
    let [newOrg, setNewOrg] = _.useState(``);
    let [newOrgErr, setNewOrgErr] = _.useState(``);
    let p = (e)=>setD((t)=>({
                ...t,
                [e]: undefined
            }));
    let m = ()=>{
        setA(user?.email ?? ``);
        setS(user?.org ?? null);
        setL(user?.role ?? null);
        setD({});
    };
    let h = (e)=>{
        e.preventDefault();
        let t = {};
        if (a) {
            if (!/^\S+@\S+\.\S+$/.test(a)) {
                t.email = `Enter an email address, for example name@organization.org.`;
            }
        } else {
            t.email = `Enter an email address.`;
        }
        if (!s) {
            t.org = `Select an organization.`;
        }
        if (!l) {
            t.role = `Select a role.`;
        }
        setD(t);
        if (!Object.keys(t).length) {
            onInvite({
                email: a,
                org: s,
                role: l
            });
            m();
        }
    };
    let g = qA.find((e)=>e.id === l)?.desc;
    return <><OS className={`scrim`} isDismissable={false} isOpen={isOpen} onOpenChange={(e)=>{
        if (!e) {
            m();
            onClose();
        }
    }}><ES className={`modal`}><P_ className={`modal-dialog`}>{({ close })=><form onSubmit={h} noValidate><div className={`modal-head`}><Ao1 slot={`title`} className={`t-section`}>{i ? `Edit user` : `Invite user`}</Ao1><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body flex flex-col gap-6`}>{i && <dl className={`grid gap-2 text-body`} style={{
            gridTemplateColumns: `max-content 1fr`,
            columnGap: 24
        }}><dt className={`text-fg-2`}>{`Status`}</dt><dd><XA1Component tone={user.active ? `positive` : `warning`}>{user.active ? `Active` : `Invitation pending`}</XA1Component></dd><dt className={`text-fg-2`}>{`Date added`}</dt><dd className={`tnum`}>{ej(user.added)}</dd><dt className={`text-fg-2`}>{`Added by`}</dt><dd>{user.by ?? (user.id % 3 == 0 ? `System admin` : `Marie Joseph`)}</dd></dl>}<PE className={`field`} type={`email`} value={a} onChange={(e)=>{
            setA(e);
            p(`email`);
        }} isInvalid={!!d.email} isRequired><Oa className={`field-label`}>{`Email address `}<span className={`text-fg-2`}>{`(required)`}</span></Oa><Od className={`input w-full`} placeholder={`name@organization.org`}/>{i && <p className={`field-help`}>{`Only the main admin can change the email address.`}</p>}<Gu className={`field-error`}>{d.email}</Gu></PE><Nj1Component label={`Organization`} items={[...orgs, `Other`]} value={s} onChange={(e)=>{
            setS(e);
            p(`org`);
        }} placeholder={`Select an organization`} error={d.org} onAdd={()=>setAddOrg(true)} addLabel={`Add organization`}/><div className={`flex flex-col gap-2`}><Nj1Component label={`Role`} items={qA.map((e)=>e.id)} value={l} onChange={(e)=>{
            setL(e);
            p(`role`);
        }} placeholder={`Select a role`} error={d.role}/>{g && <p className={`field-help`} aria-live={`polite`}>{/^[aeiou]/i.test(l) ? `An ` : `A `}{l.toLowerCase()}{` can `}{g}</p>}</div></div><div className={`modal-foot`}><QComponent variant={`secondary`} onPress={close}>{`Cancel`}</QComponent><QComponent variant={`primary`} type={`submit`}>{i ? `Save changes` : `Send invitation`}</QComponent></div></form>}</P_></ES></OS>{addOrg && <S9 title={`Add organization`} submitLabel={`Add organization`} onClose={()=>{ setAddOrg(false); setNewOrg(``); setNewOrgErr(``); }} onSubmit={()=>{
        const n = newOrg.trim();
        if (!n) { setNewOrgErr(`Enter a name.`); return; }
        if ([...orgs, `Other`].some((o)=>o.toLowerCase() === n.toLowerCase())) { setNewOrgErr(`${n} is already in the list.`); return; }
        JA.push(n); setOrgs([...JA]); setS(n); p(`org`); setAddOrg(false); setNewOrg(``); setNewOrgErr(``);
    }}><C9Component label={`Name`} value={newOrg} onChange={(v)=>{ setNewOrg(v); setNewOrgErr(``); }} error={newOrgErr} autoFocus help={`It is also added to Organization management.`}/></S9>}</>;
}
function Ij1Component({ notify }) {
    let [t, setT] = _.useState(YA);
    let [r, setR] = _.useState(``);
    let [a, setA] = _.useState(`All`);
    let [s, setS] = _.useState(1);
    let [l, setL] = _.useState(false);
    let [d, setD] = _.useState(null);
    let [p, setP] = _.useState(null);
    let [h, setH] = _.useState({
        column: `added`,
        direction: `descending`
    });
    let v = OA(t.filter((e)=>(a === `All` || e.role === a) && `${e.first} ${e.last} ${e.email} ${e.org ?? ``}`.toLowerCase().includes(r.toLowerCase())), h, (e, t)=>{
        if (t === `name`) {
            return `${e.first} ${e.last}`;
        }
        if (t === `status`) {
            if (e.active) {
                return `Active`;
            }
            return `Invited`;
        }
        return e[t];
    });
    let [y, setY] = _.useState(25);
    let x = Math.max(1, Math.ceil(v.length / y));
    let S = Math.min(s, x);
    let C = v.slice((S - 1) * y, S * y);
    return <><div className={`flex flex-wrap items-start justify-between gap-4 pt-8 pb-6`}><div><h1 className={`t-page-title`}>{`Access management`}</h1><p className={`mt-1 text-fg-2`}>{`Invite people and set what they can do on this site.`}</p></div><QComponent variant={`primary`} onPress={()=>setL(true)}><OA1 className={`i`} aria-hidden={`true`}/>{`Invite user`}</QComponent></div><div className={`flex flex-wrap items-center gap-2 pb-4`} role={`search`}><JC1 style={{
        width: 340
    }} aria-label={`Search by name, email or organization`} value={r} onChange={(e)=>{
        setR(e);
        setS(1);
    }}><Od className={`input w-full`} placeholder={`Search by name, email or organization`}/></JC1><EAComponent label={`Role`} allLabel={`All roles`} value={a} onChange={(e)=>{
        setA(e);
        setS(1);
    }} options={[
        `All`,
        ...qA.map((e)=>e.id)
    ]}/><span className={`flex-1`}/><QComponent variant={`ghost`} onPress={()=>{
        setR(``);
        setA(`All`);
        setS(1);
    }}>{`Clear filters`}</QComponent></div>{a !== `All` && <p className={`pb-4 text-fg-2`}>{a}{`: `}{qA.find((e)=>e.id === a).desc}</p>}<section className={`card overflow-hidden`} aria-label={`Users`}><div className={`overflow-x-auto`}><VT1 aria-label={`Users`} className={`dtable dtable-static`} sortDescriptor={h} onSortChange={(e)=>{
        setH(e);
        setS(1);
    }}><TT><DAComponent id={`name`} isRowHeader>{`Name`}</DAComponent><DAComponent id={`status`}>{`Status`}</DAComponent><KT1 className={`t-th`}>{`Email`}</KT1><DAComponent id={`org`}>{`Organization`}</DAComponent><DAComponent id={`role`}>{`Role`}</DAComponent><DAComponent id={`added`}>{`Date added`}</DAComponent><KT1 className={`t-th`}><span className={`sr-only`}>{`Actions`}</span></KT1></TT><JT1 items={C} renderEmptyState={()=><div className={`p-6 text-fg-2`}>{`No users match these filters.`}</div>}>{(t)=><PT id={t.id}><IT><Tj1Component w={200}>{t.first}{` `}{t.last}</Tj1Component></IT><IT><XA1Component tone={t.active ? `positive` : `warning`}>{t.active ? `Active` : `Invitation pending`}</XA1Component></IT><IT><Tj1Component w={260}>{t.email}</Tj1Component></IT><IT><Tj1Component w={180}>{t.org || `-`}</Tj1Component></IT><IT>{t.role}</IT><IT className={`tnum`}>{ej(t.added)}</IT><IT className={`num`}><span className={`inline-flex gap-1`}>{t.active ? <span className={`w-8`} aria-hidden={`true`}/> : <WAComponent text={`Resend invitation`}><Y className={`icon-btn`} aria-label={`Resend invitation to ${t.first} ${t.last}`} onPress={()=>notify(`Invitation sent again to ${t.email}.`)}><CA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent>}<WAComponent text={`Edit user`}><Y className={`icon-btn`} aria-label={`Edit ${t.first} ${t.last}`} onPress={()=>setP(t)}><NA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent><WAComponent text={`Delete user`}><Y className={`icon-btn`} aria-label={`Delete ${t.first} ${t.last}`} onPress={()=>setD(t)}><UA1 className={`i`} aria-hidden={`true`}/></Y></WAComponent></span></IT></PT>}</JT1></VT1></div><AAComponent total={v.length} page={S} pageSize={y} onPage={setS} onPageSize={(e)=>{
        setY(e);
        setS(1);
    }} noun={`users`}/></section><div className={`h-16`}/><Rj1Component isOpen={l} onClose={()=>setL(false)} onInvite={({ email, org, role })=>{
        let a = email.split(`@`)[0].split(`.`);
        let o = (e)=>{
            if (e) {
                return e[0].toUpperCase() + e.slice(1);
            }
            return ``;
        };
        setT((e)=>[
                {
                    id: Date.now(),
                    first: o(a[0]),
                    last: o(a[1] || ``),
                    email,
                    org,
                    role,
                    added: `2026-11-11`,
                    by: `Marie Joseph`,
                    active: false
                },
                ...e
            ]);
        setL(false);
        notify(`Invitation sent to ${email}.`);
    }}/>{p && <Rj1Component key={p.id} user={p} isOpen onClose={()=>setP(null)} onInvite={({ email, org, role })=>{
        setT((e)=>e.map((e)=>{
                if (e.id === p.id) {
                    return {
                        ...e,
                        email,
                        org,
                        role
                    };
                }
                return e;
            }));
        notify(`Changes saved for ${p.first} ${p.last}.`);
        setP(null);
    }}/>}<OS className={`scrim`} isOpen={!!d} onOpenChange={(e)=>{
        if (!e) {
            setD(null);
        }
    }}><ES className={`modal`}><P_ className={`modal-dialog`} role={`alertdialog`}>{({ close })=><><div className={`modal-head`}><Ao1 slot={`title`} className={`t-section`}>{`Delete user`}</Ao1><Y className={`icon-btn`} aria-label={`Close`} onPress={close}><VA1 className={`i`} aria-hidden={`true`}/></Y></div><div className={`modal-body`}><strong>{d?.first}{` `}{d?.last}</strong>{` will lose access to DELTA. This cannot be undone.`}</div><div className={`modal-foot`}><QComponent variant={`secondary`} onPress={close}>{`Cancel`}</QComponent><QComponent variant={`destructive`} onPress={()=>{
            setT((e)=>e.filter((e)=>e.id !== d.id));
            notify(`${d.first} ${d.last} was deleted.`);
            close();
        }}>{`Delete user`}</QComponent></div></>}</P_></ES></OS></>;
}
