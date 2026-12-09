const notify = (e)=>{
    queue.visibleToasts.forEach((e)=>queue.close(e.key));
    return queue.add({
        title: e
    }, {
        timeout: 4000
    });
};
const Q9 = `impact`;
const $9 = {
    system: `ss`,
    access: `am`,
    orgs: `om`,
    geo: `gl`,
    sectors: `sc`,
    apikeys: `ak`,
    assets: `as`
};
function pue(e) {
    if (e === `events`) {
        return <Zte1Component notify={notify}/>;
    }
    if (e === `impact`) {
        return <Qce1Component notify={notify}/>;
    }
    if (e === `access`) {
        return <Ij1Component notify={notify}/>;
    }
    if (e === `profile`) {
        return <Wle notify={notify}/>;
    }
    if (e === `orgs`) {
        return <Qle1Component notify={notify}/>;
    }
    if (e === `system`) {
        return <Jle notify={notify}/>;
    }
    if (e === `geo`) {
        return <$le notify={notify}/>;
    }
    if (e === `sectors`) {
        return <Nue/>;
    }
    if (e === `apikeys`) {
        return <Oue notify={notify}/>;
    }
    if (e === `assets`) {
        return <Uue notify={notify}/>;
    }
    return null;
}
function Mue() {
    let [openId, setOpenId] = _.useState(null);
    let [n, setN] = _.useState(false);
    let [i, setI] = _.useState(`haiti`);
    return <div><header className={`topnav`}><div className={`wrap flex h-12 items-center justify-between gap-4`}><div className={`flex items-center gap-4 min-w-0`}><img src={due} alt={`DELTA Resilience`} style={{
        height: 32,
        width: `auto`
    }}/><span className={`hidden md:block h-6 w-px bg-border`} aria-hidden={`true`}/><WA1Component trigger=<TAComponent name={Y9.find((e)=>e.id === i).label}/> items={Y9} selectedKey={i} onAction={setI}/></div><div className={`flex items-center gap-4`}><nav className={`hidden md:flex gap-1`} aria-label={`Main`}>{J9.map((n)=>{
        let r = n.id === `data` ? {
            ...n,
            current: true,
            items: n.items.map((e)=>({
                    ...e,
                    current: e.id === `rec`
                }))
        } : n.id === `settings` && $9[Q9] ? {
            ...n,
            current: true,
            items: n.items.map((e)=>({
                    ...e,
                    current: e.id === $9[Q9]
                }))
        } : n;
        return <CAComponent key={r.id} {...r} openId={openId} setOpenId={setOpenId} onAction={()=>setOpenId(null)}/>;
    })}</nav><WA1Component placement={`bottom end`} trigger=<Y className={`avatar`} aria-label={`SR, account menu`}>{`SR`}</Y> items={fue}/><Y className={`icon-btn md:hidden`} aria-label={`Navigation`} aria-expanded={n} onPress={()=>setN((e)=>!e)}>{n ? <VA1 className={`i`} aria-hidden={`true`}/> : <Qk className={`i`} aria-hidden={`true`}/>}</Y></div></div>{n && <nav className={`mnav md:hidden absolute left-0 right-0 top-12`} aria-label={`Main (mobile)`}>{J9.map((e)=><div key={e.id}><h3 className={`t-th`}>{e.label}</h3>{e.items.map((e)=><Ea key={e.id} href={`#`}>{e.label}</Ea>)}</div>)}</nav>}</header><main className={`wrap`}>{pue(Q9)}</main><JD1 queue={queue} className={`toasts`}>{({ toast })=><ND toast={toast} className={`toast`}><Ik className={`i`} aria-hidden={`true`}/><FD><So1 slot={`title`}>{toast.content.title}</So1></FD></ND>}</JD1></div>;
}
v.createRoot(document.getElementById(`root`)).render(<Mue/>);

